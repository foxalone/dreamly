"use client";

import { analysisRequiresAd, openAnalysisAd } from "@/lib/offerwallSession";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { peekAdUnlockPending, takeAdUnlockPending } from "@/lib/adUnlock";
import { trackEvent } from "@/lib/analytics";
import { DREAM_MAX_CHARS, isDreamTooLong } from "@/lib/dreamLength";
import { auth } from "@/lib/firebase";
import type { HomeDreamPending } from "@/lib/homeDreamPending";
import { JA_MESSAGES } from "@/lib/i18n/messages/ja";
import { markFreshMoonAnalysis } from "@/lib/moon/freshAnalysis";
import AnalysisDisplay from "@/app/components/AnalysisDisplay";
import type { JaWebDreamSlug } from "@/lib/jaPilotPaths";
import styles from "../pilot.module.css";

type Feedback = { text: string };
type Reading = { text: string; lang?: string; attemptId?: string };
type AdDraft = { text: string; shareToFeed: boolean };
type AnalysisResponse = {
  analysis?: string;
  analysisLang?: string;
  code?: string;
  guest?: boolean;
  emojis?: HomeDreamPending["emojis"];
};

const lens = "psychological";
const requestFailed = "夢を読み解けませんでした。時間をおいて、もう一度お試しください。";
const { failed: shareFailed, rejected: shareRejected } = JA_MESSAGES.shareBadges;

function readAdDraft(storageKey: string): AdDraft | null {
  try {
    const stored = sessionStorage.getItem(storageKey);
    if (!stored) return null;
    try {
      const draft = JSON.parse(stored) as Partial<AdDraft> | null;
      if (typeof draft?.text === "string" && typeof draft.shareToFeed === "boolean") {
        return { text: draft.text, shareToFeed: draft.shareToFeed };
      }
    } catch { /* Older drafts were stored as plain text. */ }
    return { text: stored, shareToFeed: false };
  } catch {
    return null;
  }
}

async function shareGuestDream(dream: string, emojis: AnalysisResponse["emojis"]) {
  const response = await fetch("/api/dreams/share-guest", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: dream, lang: "ja", lens, emojis }),
    keepalive: true,
  });
  const result = await response.json();
  if (response.ok && result.ok === true) {
    trackEvent("share", { method: "guest_anonymous", content_type: "dream" });
    return null;
  }
  if (response.status === 409 && result.code === "ALREADY_SHARED") return null;
  return result.code === "REJECTED" ? shareRejected : shareFailed;
}

export default function JapaneseDreamForm({ returnTo, symbol }: { returnTo: string; symbol?: JaWebDreamSlug }) {
  const [text, setText] = useState("");
  const [shareToFeed, setShareToFeed] = useState(true);
  const [reading, setReading] = useState<Reading | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [busy, setBusy] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const active = useRef<AbortController | null>(null);
  const attempt = useRef<{ text: string; id?: string } | null>(null);
  const storageKey = `dreamly.jaDraft:${returnTo}`;
  const source = symbol ? "symbol_inline" : "home_ask";

  const analyze = useCallback(async (dream: string, publish: boolean, attemptId?: string) => {
    if (active.current) return;
    if (!dream) {
      setFeedback({ text: "覚えている夢の内容を入力してください。" });
      return;
    }
    if (isDreamTooLong(dream)) {
      setFeedback({ text: "夢の内容を短くしてから、もう一度お試しください。" });
      return;
    }

    const controller = new AbortController();
    active.current = controller;
    setBusy(true);
    setFeedback(null);
    setReading(null);
    try {
      await auth.authStateReady();
      const user = auth.currentUser;
      const idToken = await user?.getIdToken();
      if (controller.signal.aborted) return;
      const response = await fetch("/api/dreams/analyze", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ text: dream, lang: "ja", lens, source, attemptId, idToken }),
      });
      const data: AnalysisResponse = await response.json();
      if (controller.signal.aborted) return;
      attempt.current = { text: dream, id: response.headers.get("X-Dreamly-Attempt") ?? attemptId };

      if (response.ok && typeof data.analysis === "string" && data.analysis.trim()) {
        const freshAttempt = attempt.current.id;
        markFreshMoonAnalysis(freshAttempt);
        setReading({ text: data.analysis, lang: data.analysisLang, attemptId: freshAttempt });
        try { sessionStorage.removeItem(storageKey); } catch { /* Storage can be disabled. */ }
        trackEvent(symbol ? "symbol_dream_interpreted" : "home_dream_interpreted", {
          locale: "ja", source, guest: data.guest === true, share_to_feed: publish, ...(symbol ? { symbol } : {}),
        });
        if (publish) {
          try {
            let shareError: string | null = shareFailed;
            if (data.guest === true) {
              shareError = await shareGuestDream(dream, data.emojis);
            } else if (user && auth.currentUser?.uid === user.uid) {
              const { importAnalyzedDreamForFeed } = await import("@/lib/homeDreamImport");
              if (controller.signal.aborted) return;
              const result = await importAnalyzedDreamForFeed(user, {
                text: dream, lang: "ja", lens, analysis: data.analysis, analysisLang: data.analysisLang,
                analysisAttemptId: freshAttempt, emojis: data.emojis,
              });
              if (result.status === "imported" && result.shared) shareError = null;
            }
            if (shareError && !controller.signal.aborted) setFeedback({ text: shareError });
          } catch {
            if (!controller.signal.aborted) setFeedback({ text: shareFailed });
          }
        }
        return;
      }

      if (analysisRequiresAd(data.code, response.status)) {
        if (data.code === "GUEST_LIMIT_REACHED") trackEvent("guest_limit_reached", { locale: "ja", source });
        sessionStorage.setItem(storageKey, JSON.stringify({ text: dream, shareToFeed: publish } satisfies AdDraft));
        openAnalysisAd(returnTo, { dreamText: dream, returnTo, attemptId: attempt.current.id });
      } else {
        setFeedback({ text: requestFailed });
      }
    } catch {
      if (!controller.signal.aborted) setFeedback({ text: requestFailed });
    } finally {
      if (active.current === controller) {
        active.current = null;
        setBusy(false);
      }
    }
  }, [returnTo, source, storageKey, symbol]);

  useEffect(() => {
    if (reading) resultRef.current?.scrollIntoView({ block: "nearest" });
  }, [reading]);

  useEffect(() => {
    function restore() {
      if (active.current) return;
      const draft = readAdDraft(storageKey);
      const pending = peekAdUnlockPending("analysis");
      if (pending?.returnTo === returnTo && pending.dreamText &&
        takeAdUnlockPending("analysis", pending.dreamText, returnTo)) {
        const publish = draft?.text === pending.dreamText && draft.shareToFeed;
        setText(pending.dreamText);
        setShareToFeed(publish);
        void analyze(pending.dreamText, publish, pending.attemptId);
      } else if (draft) {
        setText((current) => current || draft.text);
        setShareToFeed(draft.shareToFeed);
      }
    }
    // Defer the initial check so a Strict Mode remount cannot consume and abort the same retry.
    const timer = window.setTimeout(restore, 0);
    window.addEventListener("pageshow", restore);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", restore);
      active.current?.abort();
      active.current = null;
    };
  }, [analyze, returnTo, storageKey]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dream = text.trim();
    trackEvent("ja_dream_analysis_started", { locale: "ja", source, ...(symbol ? { symbol } : {}) });
    void analyze(dream, shareToFeed, attempt.current?.text === dream ? attempt.current.id : undefined);
  }

  return (
    <section id="dream-form" className={styles.formCard} aria-labelledby="japanese-dream-form-title">
      <h2 id="japanese-dream-form-title">AIで夢を読み解く</h2>
      <form onSubmit={submit} aria-busy={busy}>
        <label htmlFor="japanese-dream-text">どんな夢を見ましたか？</label>
        <textarea
          id="japanese-dream-text"
          placeholder="例：夜の駅で電車を待っていたら、白い蛇が足元を通り過ぎた。不思議と怖くなかった。"
          required
          maxLength={DREAM_MAX_CHARS}
          readOnly={busy}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setFeedback(null);
            setReading(null);
          }}
          aria-describedby="japanese-dream-hint"
        />
        <label className={styles.shareChoice}>
          <input
            type="checkbox"
            checked={shareToFeed}
            disabled={busy}
            onChange={(event) => setShareToFeed(event.target.checked)}
          />
          {JA_MESSAGES.home.askShareFeed}
        </label>
        <div className={styles.formActions}>
          <button type="submit" disabled={busy}>
            {busy ? "夢を読み解いています…" : "夢を読み解く"} <ArrowRight size={17} aria-hidden="true" />
          </button>
          <p id="japanese-dream-hint" className={styles.hint}>登録不要。短い広告が表示される場合があります。</p>
        </div>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {busy ? <p className="sr-only">夢を読み解いています。</p> : null}
        {feedback ? <p className={styles.feedback}>{feedback.text}</p> : null}
        {reading ? (
          <div ref={resultRef} className={styles.result}>
            <h3>あなたの夢の読み解き</h3>
            <AnalysisDisplay attemptId={reading.attemptId} moonLocale="ja">
              <p lang={reading.lang}>{reading.text}</p>
            </AnalysisDisplay>
          </div>
        ) : null}
      </div>
    </section>
  );
}
