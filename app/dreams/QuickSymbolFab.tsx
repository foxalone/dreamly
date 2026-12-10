"use client";

import { useLocale, useMessages } from "@/lib/i18n/LocaleProvider";
import { formatMessage } from "@/lib/i18n/messages";
import { quickSymbolCopy } from "@/lib/i18n/quick-symbol";
import { localePath } from "@/lib/i18n/path";
import { peekAdUnlockPending, setAdUnlockPending, takeAdUnlockPending, type AdUnlockPending } from "@/lib/adUnlock";
import { queueDreamAnalysis } from "@/lib/dreamAnalysisHandoff";
import { writeHomeDreamPending } from "@/lib/homeDreamPending";
import { analysisRequiresAd, openAnalysisAd } from "@/lib/offerwallSession";
import { openPaywall } from "@/lib/paywall";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, X } from "lucide-react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { auth, firestore } from "@/lib/firebase";
import { ensureUserProfileOnSignIn } from "@/lib/auth/ensureUserProfile";
import { QUICK_SYMBOL_MAX_WORDS, countWords } from "@/lib/quickSymbolLimits";
import { trackEvent } from "@/lib/analytics";
import { QUICK_SYMBOL_OPEN_EVENT, type QuickSymbolOpenDetail } from "./quickSymbolEvents";
import DreamLensChips, { useDreamLens } from "@/app/components/DreamLensChips";
import { parseDreamLens, type DreamLens } from "@/lib/dream-lenses";
import { QUICK_SYMBOL_MODEL } from "@/lib/aiModels";

const PENDING_KEY = "dreamly:quickSymbolPending";

type QuickResult = {
  query: string;
  lens: DreamLens;
  matched: boolean;
  cost: number;
  answer: string;
  href: string | null;
  match?: {
    slug: string;
    title: string;
    icon: string;
    shortMeaning: string;
  } | null;
};

type PendingPayload = {
  query: string;
  lens?: DreamLens;
};

function toDateKeyLocal(d: Date) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function toTimeKeyLocal(d: Date) {
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mi}`;
}

function makeTitle(text: string) {
  const t = text.trim().replace(/\s+/g, " ");
  if (t.length <= 48) return t;
  return `${t.slice(0, 45).trim()}…`;
}

function readPending(): PendingPayload | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingPayload;
    const q = String(parsed?.query ?? "").trim();
    return q ? { query: q, lens: parsed.lens ? parseDreamLens(parsed.lens) : undefined } : null;
  } catch {
    return null;
  }
}

function writePending(query: string, lens?: DreamLens) {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ query, lens }));
  } catch {
    // ignore
  }
}

function clearPending() {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    // ignore
  }
}

export default function QuickSymbolFab() {
  const router = useRouter();
  const locale = useLocale();
  const t = useMessages();
  const copy = quickSymbolCopy[locale];
  const limitHint = formatMessage(copy.limit, { max: QUICK_SYMBOL_MAX_WORDS });
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QuickResult | null>(null);
  const [resultIsGuest, setResultIsGuest] = useState(false);
  const [savedToDiary, setSavedToDiary] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const resumeStarted = useRef(false);
  const [lens, setLens] = useDreamLens();

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      if (u) ensureUserProfileOnSignIn(u);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<QuickSymbolOpenDetail>).detail;
      const nextQuery = detail?.query?.trim();
      if (nextQuery) setQuery(nextQuery);
      if (detail?.lens) setLens(detail.lens);
      setError(null);
      setResult(null);
      setOpen(true);
    };

    window.addEventListener(QUICK_SYMBOL_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(QUICK_SYMBOL_OPEN_EVENT, onOpen);
  }, []);

  async function saveToDiary(params: NonNullable<AdUnlockPending["quickSymbolSave"]>) {
    const u = auth.currentUser;
    if (!u) return false;

    // Same save rule as the journal (5 free a day per network, then an ad).
    const slot = await fetch("/api/dreams/consume-slot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: await u.getIdToken() }),
    });
    if (!slot.ok) {
      const data = await slot.json().catch(() => ({}));
      if (data?.code === "SAVE_IP_LIMIT") {
        setAdUnlockPending({ kind: "save", quickSymbolSave: params });
        openPaywall({ kind: "save", source: "quick_symbol_save" });
        return false;
      }
      throw new Error(String(data?.error ?? "save slot failed"));
    }

    const now = new Date();
    await addDoc(collection(firestore, "users", u.uid, "dreams"), {
      uid: u.uid,
      text: params.query,
      title: makeTitle(params.query),
      summary: params.answer,
      analysisText: params.answer,
      analysisAtMs: Date.now(),
      analysisModel: params.matched ? "dictionary" : QUICK_SYMBOL_MODEL,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdAtMs: Date.now(),
      dateKey: toDateKeyLocal(now),
      timeKey: toTimeKeyLocal(now),
      tzOffsetMin: now.getTimezoneOffset(),
      wordCount: countWords(params.query),
      charCount: params.query.length,
      tags: [],
      source: "dreamer",
      sourceType: "dream",
      deleted: false,
      emojis: [{ native: "🌙", name: "dreamer", id: "dreamer" }],
      iconsEn: [],
      shared: false,
      sharedAtMs: null,
      roots: [],
      rootsEn: [],
      rootsTop: [],
      rootsLang: null,
      quickSymbolMatched: params.matched,
      quickSymbolSlug: params.slug,
      quickSymbolCost: params.cost,
      analysisLens: params.lens,
      ownerUid: u.uid,
      authorName: (u.displayName ?? "").trim() || null,
      authorEmail: (u.email ?? "").trim() || null,
    });
    return true;
  }

  async function runLookup(rawQuery: string, currentUser: User | null, nextLens = lens) {
    const q = rawQuery.trim();
    setError(null);
    setResult(null);
    setSavedToDiary(false);

    if (!q) {
      setError(copy.invalid);
      return;
    }
    if (countWords(q) > QUICK_SYMBOL_MAX_WORDS) {
      setError(limitHint);
      return;
    }

    setBusy(true);
    try {
      const idToken = currentUser ? await currentUser.getIdToken() : null;
      const res = await fetch("/api/dreams/quick-symbol", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ query: q, lens: nextLens, lang: locale, ...(idToken ? { idToken } : {}) }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (analysisRequiresAd(data?.code, res.status)) {
          const attemptId = res.headers.get("X-Dreamly-Attempt") ?? undefined;
          writeHomeDreamPending(q, { analysis: "", resumeAnalysis: false, lang: locale, lens: nextLens, shareToFeed: false, analysisAttemptId: attemptId });
          openAnalysisAd(localePath("/app/dreams", locale), { dreamText: q, analysisLens: nextLens, attemptId });
          return;
        }
        if (data?.code === "AUTH_REQUIRED") {
          router.push(queueDreamAnalysis(q, locale, nextLens, false));
          return;
        }
        setError(copy.unavailable);
        return;
      }

      const next: QuickResult = {
        query: q,
        lens: nextLens,
        matched: !!data.matched,
        cost: Number(data.cost ?? 0) || 0,
        answer: String(data.answer ?? "").trim(),
        href: data.href ? String(data.href) : null,
        match: data.match ?? null,
      };
      if (!next.matched) {
        writeHomeDreamPending(q, { analysis: next.answer, resumeAnalysis: false, lang: locale, lens: nextLens, shareToFeed: false });
        router.push(localePath("/app/dreams", locale));
        return;
      }
      setResult(next);
      setResultIsGuest(!currentUser);
      trackEvent("quick_symbol_completed", {
        matched_dictionary: next.matched,
        word_count: countWords(q),
        credits_used: next.cost,
        guest: !currentUser,
        lens: nextLens,
      });

      try {
        const saved = await saveToDiary({
          query: q,
          answer: next.answer,
          matched: next.matched,
          slug: next.match?.slug ?? null,
          cost: next.cost,
          lens: nextLens,
        });
        setSavedToDiary(saved);
      } catch (err) {
        console.warn("quick symbol diary save failed", err);
        setError(copy.saveFailed);
      }
    } catch {
      setError(copy.unavailable);
    } finally {
      setBusy(false);
    }
  }

  function goToSignIn(resultToSave: QuickResult) {
    writePending(resultToSave.query, resultToSave.lens);
    const returnTo = `${pathname || "/dreams"}${typeof window !== "undefined" ? window.location.search : ""}`;
    router.push(`${localePath("/signin", locale)}?next=${encodeURIComponent(returnTo)}`);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;

    await runLookup(query, user);
  }

  // After sign-in or ad return: restore the exact query and lens.
  useEffect(() => {
    if (!authReady || resumeStarted.current) return;
    const pendingSave = peekAdUnlockPending("save");
    if (user && pendingSave?.ready && pendingSave.quickSymbolSave && takeAdUnlockPending("save")) {
      resumeStarted.current = true;
      const saved = pendingSave.quickSymbolSave;
      setQuery(saved.query);
      setLens(saved.lens);
      setResult({ query: saved.query, lens: saved.lens, matched: saved.matched, cost: saved.cost, answer: saved.answer, href: saved.slug ? localePath(`/dreams/${saved.slug}`, locale) : null });
      setOpen(true);
      void saveToDiary(saved).then(setSavedToDiary).catch(() => setError(copy.saveFailed));
      return;
    }
    const action = peekAdUnlockPending("analysis");
    // Keep an interrupted ad pending until recovery has booked its credit.
    if (action && !action.ready) return;
    const adPending = action?.quickSymbol;
    if (!user && !adPending) return;
    const pending = adPending ?? readPending();
    if (!pending) return;

    resumeStarted.current = true;
    if (adPending) {
      takeAdUnlockPending("analysis");
      clearPending();
      router.push(queueDreamAnalysis(pending.query, locale, pending.lens ?? lens, false));
      return;
    }
    clearPending();
    setOpen(true);
    setQuery(pending.query);
    if (pending.lens) setLens(pending.lens);
    void runLookup(pending.query, user, pending.lens);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once after auth resume
  }, [authReady, user]);

  return (
    <>
      {portalReady && open
        ? createPortal(
            <div
              className="dream-dictionary fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
              onClick={() => !busy && setOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="quick-symbol-title"
            >
              <div
                className="max-h-[min(90dvh,40rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-[var(--dd-border)] bg-[var(--dd-surface)] p-5 shadow-2xl"
                onClick={(ev) => ev.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2
                      id="quick-symbol-title"
                      className="text-lg font-semibold text-[var(--dd-text)]"
                    >
                      {copy.title}
                    </h2>
                    <p id="quick-symbol-hint" className="mt-1 text-xs text-[var(--dd-muted)]">
                      {limitHint} {copy.dictionary} {user ? copy.member : null}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => !busy && setOpen(false)}
                    className="grid size-8 place-items-center rounded-full text-[var(--dd-subtle)] hover:bg-[var(--dd-surface-hover)]"
                    aria-label={t.symbolPrompt.close}
                  >
                    <X size={16} />
                  </button>
                </div>

                <form onSubmit={onSubmit} className="mt-4 space-y-3">
                  <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    rows={3}
                    maxLength={120}
                    placeholder={copy.placeholder}
                    aria-label={copy.title}
                    aria-describedby="quick-symbol-hint"
                    className="w-full resize-none rounded-xl border border-[var(--dd-border)] bg-[var(--dd-bg)] px-3 py-2.5 text-sm text-[var(--dd-text)] outline-none focus:border-violet-400/40"
                    disabled={busy}
                    autoFocus
                  />
                  <DreamLensChips value={lens} onChange={setLens} disabled={busy} tone="onDictionary" />
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--dd-subtle)]">
                    <span>
                      {formatMessage(copy.words, { count: countWords(query), max: QUICK_SYMBOL_MAX_WORDS })}
                    </span>
                    {user ? (
                      <span className="truncate max-w-[180px]">{user.email}</span>
                    ) : (
                      <span>{copy.guest}</span>
                    )}
                  </div>

                  {error ? (
                    <div role="alert" className="rounded-xl border border-red-500/30 bg-red-600/10 px-3 py-2 text-xs text-red-200">
                      {error}
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={busy || !query.trim()}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--dd-text)] px-4 py-2.5 text-sm font-semibold text-[var(--dd-bg)] disabled:opacity-50"
                  >
                    {busy ? (
                      <>
                        <Loader2 className="animate-spin" size={16} />
                        {copy.looking}
                      </>
                    ) : (
                      copy.lookup
                    )}
                  </button>
                </form>

                {result ? (
                  <div aria-live="polite" className="mt-4 rounded-xl border border-[var(--dd-border)] bg-[var(--dd-bg)] p-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--dd-subtle)]">
                      <span>
                        {result.matched
                          ? `${result.match?.icon ?? "🌙"} ${result.match?.title ?? copy.match}`
                          : copy.ai}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--dd-text)] whitespace-pre-wrap">
                      {result.answer}
                    </p>
                    {result.href ? (
                      <Link
                        href={result.href}
                        onClick={() => setOpen(false)}
                        className="mt-3 inline-flex text-sm font-semibold text-[var(--dd-accent-text)] hover:underline"
                      >
                        {copy.open} <span aria-hidden="true" className="ms-1">{locale === "ar" ? "←" : "→"}</span>
                      </Link>
                    ) : null}
                    {resultIsGuest ? (
                      <div className="mt-3 border-t border-[var(--dd-border)] pt-3">
                        <p className="text-xs text-[var(--dd-muted)]">
                          {result.matched
                            ? copy.saveMatch
                            : copy.saveAI}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            trackEvent("upgrade_prompt", { source: "quick_symbol_guest" });
                            goToSignIn(result);
                          }}
                          className="mt-2 inline-flex items-center rounded-full bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-violet-400"
                        >
                          {copy.signIn}
                        </button>
                      </div>
                    ) : savedToDiary ? (
                      <p role="status" className="mt-2 text-xs text-[var(--dd-subtle)]">
                        {copy.saved}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
