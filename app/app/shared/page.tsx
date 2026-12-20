"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import DreamTranslationFeedback from "@/app/components/DreamTranslationFeedback";
import DreamImageButton from "@/app/components/DreamImageButton";
import { PRIMARY_ADMIN_UID } from "@/lib/auth/adminUid";
import AnalysisExcerpt from "@/app/components/AnalysisExcerpt";
import ArticleAdBanner from "@/app/components/ArticleAdBanner";
import { useRouter } from "next/navigation";
import { Keyboard, Mic } from "lucide-react";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

import { onAuthStateChanged } from "firebase/auth";

import { ensureUserProfileOnSignIn } from "@/lib/auth/ensureUserProfile";
import { signInWithOptions } from "@/lib/auth/signInWithOptions";
import { auth, firestore } from "@/lib/firebase";
import { peekAdUnlockPending, setAdUnlockPending, takeAdUnlockPending } from "@/lib/adUnlock";
import { openPaywall } from "@/lib/paywall";
import { hasJapaneseKana } from "@/lib/i18n/jaLanguage";
import { authMessages } from "@/lib/i18n/auth";
import { dreamTranslationFeedbackCopy } from "@/lib/i18n/dream-translation-feedback";
import { useLocale, useMessages } from "@/lib/i18n/LocaleProvider";
import { localePath } from "@/lib/i18n/path";
import { analysisPreview } from "@/lib/analysisPreview";
import { subscribePublicWindow } from "@/lib/publicFirestoreWindow";
import { PUBLIC_QUERY_LIMIT } from "@/lib/publicPageSize";
import { feedPaginationCopy } from "@/lib/i18n/feedPagination";
import { publicFeedLabels } from "@/lib/i18n/publicFeedLabels";
import { publicFeedKind } from "@/lib/publicFeedNumbers";
import { shareBadgeById, shareBadgeFor } from "@/lib/shareBadges";
import { shareBadgeLabel } from "@/lib/shareBadgeLabel";
import { reactionLabel } from "@/lib/i18n/reaction-copy";
import { type ReactionState } from "@/lib/guestReactions";

import { useTranslationLanguage } from "@/lib/useTranslationLanguage";
import { type TranslationLanguage } from "@/lib/translationLanguage";
import { formatMessage } from "@/lib/i18n/messages";
import { trackTranslationClick } from "@/lib/trackTranslationClick";
import LocaleLink from "@/lib/i18n/LocaleLink";
import FeaturedForecastCard, { type FeaturedForecastPreview } from "./FeaturedForecastCard";
import DreamOriginGlobe from "./DreamOriginGlobe";
import { featuredFeedSlot } from "@/lib/featuredFeedTime";

const FEED_PAGE_SIZE = 50;

type ReactionKey = "heart" | "like" | "star";

type DreamEmoji = {
  native: string;
  name?: string;
  id?: string;
};

type TargetLang = TranslationLanguage;

type SharedDream = {
  id: string;
  sourceType?: "dream" | "story";
  source?: "manual" | "voice";

  title?: string;
  text?: string;
  // ISO 639-1 code detected server-side at share time (see /api/dreams/detect-lang)
  lang?: string;

  dateKey?: string;
  timeKey?: string;
  sharedAtMs?: number;
  cityId?: string;
  city?: string;
  country?: string;

  ownerUid?: string;
  ownerDreamId?: string;
  adminFeedImageReady?: boolean;
  ownerStoryId?: string;

  // author fields (saved when sharing)
  authorName?: string | null;
  authorEmail?: string | null;
  authorInitials?: string | null;
  // creature level of the author at share time (lib/shareBadges.ts) — shown
  // instead of initials, so a share stays anonymous
  shareBadge?: string;
  fromGuest?: boolean;
  ownerGuestId?: string;

  emojis?: DreamEmoji[] | any;

  wordCount?: number;
  charCount?: number;
  langGuess?: string;

  // languages a paid translation exists for (text itself is private — see
  // app/api/dreams/_lib/translationLedger.ts)
  translatedLangs?: string[];
  translationCount?: number;

  // comments ("interpretations") under the public dream page /dream/<id>
  commentCount?: number;
  /** Public preview of the reading. The rest stays private until it is opened. */
  analysisText?: string;
  analysisHasMore?: boolean;

  reactions?: {
    heart?: number;
    like?: number;
    star?: number;
  };
};

type MyReactions = Record<ReactionKey, boolean>;

const REACTIONS: { key: ReactionKey; emoji: string }[] = [
  { key: "heart", emoji: "❤️" },
  { key: "like", emoji: "👍" },
  { key: "star", emoji: "⭐" },
];

function safeNum(n: any) {
  return Number.isFinite(Number(n)) ? Number(n) : 0;
}

function normalizeEmojis(v: any): DreamEmoji[] {
  if (!v) return [];

  if (Array.isArray(v)) {
    const out: DreamEmoji[] = [];
    for (const item of v) {
      if (!item) continue;

      if (typeof item === "string") {
        out.push({ native: item });
        continue;
      }

      if (typeof item === "object") {
        const native = String(
          item.native ?? item.emoji ?? item.icon ?? item.value ?? ""
        ).trim();
        if (!native) continue;

        out.push({
          native,
          name: item.name ? String(item.name) : undefined,
          id: item.id ? String(item.id) : undefined,
        });
      }
    }
    return out.slice(0, 8);
  }

  if (typeof v === "string") {
    return v
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 8)
      .map((x) => ({ native: x }));
  }

  return [];
}

// ✅ initials stored at share time; legacy docs fall back to email/name; NEVER use ownerUid/uuid
function authorLabel(d: SharedDream) {
  const initials = (d.authorInitials ?? "").trim();
  if (initials) return initials;

  const email = (d.authorEmail ?? "").trim();
  if (email) return email;

  const name = (d.authorName ?? "").trim();
  if (name) return name;

  return "U";
}

function initialsFromEmailOrText(s: string) {
  const src = (s ?? "").trim();
  if (!src) return "U";

  const left = src.includes("@") ? src.split("@")[0] : src; // email -> part before @
  const parts = left.split(/[\s._-]+/).filter(Boolean);

  const a = (parts[0]?.[0] ?? "U").toUpperCase();
  const b = (parts[1]?.[0] ?? parts[0]?.[1] ?? "").toUpperCase();
  return (a + b).slice(0, 2);
}

// The dream's own language: the server-detected `lang` when present, otherwise a
// script-based guess. Used to hide the translate button when it would only
// "translate" a text into the language it is already in (that call still costs
// the user's one free daily translation).
function dreamLang(d: SharedDream): string | null {
  const stored = (d.lang ?? "").trim().toLowerCase();
  if (stored) return stored;
  return detectLangByScript(d.text ?? "");
}

// Fallback for dreams shared before server-side detection existed.
// Returns null when the script is none of the three supported targets (Arabic,
// CJK, ...) — such a dream can always be translated.
function detectLangByScript(text: string): TargetLang | null {
  if (hasJapaneseKana(text)) return "ja";
  const s = text ?? "";
  const cyr = (s.match(/[\u0400-\u04FF]/g) ?? []).length;
  const heb = (s.match(/[\u0590-\u05FF]/g) ?? []).length;
  const lat = (s.match(/[A-Za-z]/g) ?? []).length;
  const other = (s.match(/\p{L}/gu) ?? []).length - cyr - heb - lat;
  const max = Math.max(cyr, heb, lat, other);
  if (max === 0) return null;
  if (max === cyr) return "ru";
  if (max === heb) return "he";
  if (max === lat) return "en";
  return null;
}

/** Google Translate–style icon (A + 文) */
function TranslateIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"
        fill="currentColor"
      />
    </svg>
  );
}

function shuffleFeedAds() {
  const order = [0, 1, 2];
  for (let index = order.length - 1; index > 0; index--) {
    const picked = Math.floor(Math.random() * (index + 1));
    [order[index], order[picked]] = [order[picked], order[index]];
  }
  return order;
}

export default function SharedPage() {
  const [feedAdOrder] = useState(shuffleFeedAds);
  const router = useRouter();
  const [uid, setUid] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [items, setItems] = useState<SharedDream[]>([]);
  const [feedLimit, setFeedLimit] = useState(FEED_PAGE_SIZE);
  const [feedLoading, setFeedLoading] = useState(true);
  const [feedHasMore, setFeedHasMore] = useState(false);
  const [feedFailed, setFeedFailed] = useState(false);
  const [feedNumbers, setFeedNumbers] = useState<Record<string, number>>({});
  const [featuredForecast, setFeaturedForecast] = useState<FeaturedForecastPreview | null>(null);
  const [featuredPublishAtMs, setFeaturedPublishAtMs] = useState<number | null>(null);
  const [attachedAnalysis, setAttachedAnalysis] = useState<Record<string, string>>({});
  const analysisAsked = useRef(new Set<string>());
  const [my, setMy] = useState<Record<string, MyReactions>>({});
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { targetLang, ready: languageReady } = useTranslationLanguage(uid);
  const translationContext = `${uid}:${targetLang}`;
  const translationContextRef = useRef(translationContext);
  translationContextRef.current = translationContext;
  // when set, show translated text for that dream id
  const [showingTranslation, setShowingTranslation] = useState<
    Record<string, string>
  >({});
  const [translateBusyId, setTranslateBusyId] = useState<string | null>(null);
  const [translationError, setTranslationError] = useState<string | null>(null);
  // dream ids + langs this user already paid for ("<dreamId>:<lang>") — the
  // cached text on shared_dreams is shared, but each user unlocks it once.
  const [unlocked, setUnlocked] = useState<Set<string>>(() => new Set());
  // translations fetched in this session ("<dreamId>:<lang>" → text) so a
  // second click doesn't hit the API again
  const [fetchedTranslations, setFetchedTranslations] = useState<Record<string, string>>({});
  // dreams this user explicitly switched back to the original — an unlocked
  // dream otherwise stays translated on every visit (persisted per uid+lang
  // in localStorage; best-effort only, the unlock itself lives in Firestore)
  const [showOriginal, setShowOriginal] = useState<Set<string>>(() => new Set());
  // unlocked dream+lang keys this page load already auto-translated (or tried
  // to) — keeps the auto-show effect from refetching a failing dream forever
  const autoShownRef = useRef(new Set<string>());
  // uid whose guest translation unlocks (cookie) were already handed over to
  // the account this page load — a pending translate waits for it, so the
  // account is never charged for a dream the guest already paid for.
  const [claimedUid, setClaimedUid] = useState<string | null>(null);
  // dream to translate as soon as the guest finished signing in from the modal
  const pendingAfterSignInRef = useRef<SharedDream | null>(null);
  const translateRef = useRef<(d: SharedDream, lang?: TargetLang) => Promise<void>>(async () => {});
  const t = useMessages();
  const locale = useLocale();
  const feedNumberFormat = useMemo(() => new Intl.NumberFormat(locale), [locale]);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    let requestId = 0;
    let displayedDay: string | null = null;
    const refresh = () => {
      clearTimeout(timer);
      const slot = featuredFeedSlot();
      const currentRequest = ++requestId;
      if (displayedDay !== slot.day) {
        displayedDay = null;
        setFeaturedForecast(null);
        setFeaturedPublishAtMs(null);
      }
      if (slot.day) {
        void fetch(`/api/featured-horoscope?day=${slot.day}${locale === "en" ? "" : `&locale=${locale}`}`, { cache: "no-store" })
          .then((response) => response.ok ? response.json() : null)
          .then((data) => {
            const forecast = data?.forecast;
            if (active && currentRequest === requestId && forecast?.day === slot.day &&
              Number.isFinite(forecast.publishedAtMs) && featuredFeedSlot().day === slot.day) {
              displayedDay = slot.day;
              setFeaturedForecast(forecast);
              setFeaturedPublishAtMs(slot.publishedAtMs);
            }
          })
          .catch(() => {});
      }
      timer = setTimeout(refresh, Math.max(1, slot.nextRefreshMs - Date.now()));
    };
    refresh();
    const onVisibilityChange = () => { if (!document.hidden) refresh(); };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => { active = false; ++requestId; clearTimeout(timer); document.removeEventListener("visibilitychange", onVisibilityChange); };
  }, [locale]);

  // The Offerwall does a full navigation. Reload enough of the feed to render
  // the card that opened it before consuming the pending translation.
  useEffect(() => {
    const saved = peekAdUnlockPending("translate")?.feedLimit;
    if (typeof saved === "number" && Number.isFinite(saved) && saved > FEED_PAGE_SIZE) {
      setFeedLimit(Math.min(5000, Math.ceil(saved / FEED_PAGE_SIZE) * FEED_PAGE_SIZE));
    }
  }, []);

  useEffect(() => {
    setShowingTranslation({});
    setFetchedTranslations({});
    autoShownRef.current = new Set();
    try {
      const raw = localStorage.getItem(`dreamly.showOriginal:${translationContext}`);
      setShowOriginal(new Set(raw ? (JSON.parse(raw) as string[]) : []));
    } catch {
      setShowOriginal(new Set());
    }
  }, [translationContext]);

  // Remember that this user flipped this dream to the original (or back).
  const rememberShowOriginal = (id: string, on: boolean) => {
    setShowOriginal((prev) => {
      if (prev.has(id) === on) return prev;
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      try {
        localStorage.setItem(`dreamly.showOriginal:${translationContextRef.current}`, JSON.stringify([...next]));
      } catch {
        /* private mode — the choice just won't survive a reload */
      }
      return next;
    });
  };

  // ✅ auth state only (no anonymous login). Guests are allowed to view.
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUid(u ? u.uid : null);
      setAuthReady(true);
      if (!u) return;
      ensureUserProfileOnSignIn(u);
    });
    return () => unsub();
  }, []);

  // ✅ guest → account: move translations unlocked with ads (see
  // /api/dreams/claim-guest-translations). Idempotent; cheap when nothing to move.
  useEffect(() => {
    if (!uid) {
      setClaimedUid(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const u = auth.currentUser;
        if (!u || u.uid !== uid) return;
        const idToken = await u.getIdToken();
        await fetch("/api/dreams/claim-guest-translations", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken }),
        });
      } catch (e) {
        console.warn("claim-guest-translations failed:", e);
      } finally {
        if (!cancelled) setClaimedUid(uid);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [uid]);

  // ✅ translate the dream the guest clicked, once signed in, claimed and the
  // account's language preference is known.
  useEffect(() => {
    const d = pendingAfterSignInRef.current;
    if (!d || !uid || claimedUid !== uid || !languageReady) return;
    pendingAfterSignInRef.current = null;
    void translateRef.current(d);
  }, [uid, claimedUid, languageReady]);

  // ✅ back from the Offerwall page (/ad/unlock): the ad credit is booked,
  // return to the card and re-run the translation the user asked for.
  const resumedRef = useRef(false);
  useEffect(() => {
    if (resumedRef.current || !authReady || !languageReady) return;
    if (uid && claimedUid !== uid) return;
    const pending = peekAdUnlockPending("translate");
    if (pending?.ready !== true || !pending.dreamId) {
      resumedRef.current = true;
      return;
    }
    // The initial 50-card snapshot can arrive before the larger saved window.
    if (typeof pending.feedLimit === "number" && Number.isFinite(pending.feedLimit)
      && feedLimit < Math.min(5000, pending.feedLimit)) return;
    const d = items.find((item) => item.id === pending.dreamId);
    if (!d) {
      if (feedLoading) return;
      if (feedHasMore) {
        setFeedLoading(true);
        setFeedLimit((value) => value + FEED_PAGE_SIZE);
        return;
      }
      // The share was removed while the ad was open.
      takeAdUnlockPending("translate");
      resumedRef.current = true;
      return;
    }
    takeAdUnlockPending("translate");
    resumedRef.current = true;
    window.requestAnimationFrame(() => {
      document.getElementById(`shared-${d.id}`)?.scrollIntoView({ behavior: "auto", block: "start" });
    });
    void translateRef.current(d, pending.targetLang as TargetLang | undefined);
  }, [items, feedLimit, feedLoading, feedHasMore, authReady, languageReady, uid, claimedUid]);

  // /app/shared?dream=<id> (map popup): scroll to that dream and flash it once.
  const highlightDone = useRef(false);
  useEffect(() => {
    if (highlightDone.current || !items.length) return;
    const id = new URLSearchParams(window.location.search).get("dream");
    highlightDone.current = true;
    if (!id) return;
    const el = document.getElementById(`shared-${id}`);
    if (!el) return; // older than the feed window — nothing to point at
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("ring-2", "ring-purple-400");
    window.setTimeout(() => el.classList.remove("ring-2", "ring-purple-400"), 4500);
  }, [items]);

  // Grow the live window in batches. One listener keeps every loaded card
  // current, including deletions/reactions, without overlapping page boundaries.
  useEffect(() => {
    setFeedLoading(true);
    setFeedFailed(false);
    const unsub = subscribePublicWindow(
      collection(firestore, "shared_dreams"), "sharedAtMs", "desc", feedLimit + 1,
      (rows) => {
        setFeedHasMore(rows.length > feedLimit);
        const next: SharedDream[] = rows.slice(0, feedLimit)
          .filter((d) => d.data()?.deleted !== true)
          .map((d) => ({ ...d.data(), id: d.id }));
        setItems(next);
        setFeedLoading(false);
        setFeedFailed(false);
      },
      (err) => {
        console.error("shared_dreams onSnapshot error:", err);
        setFeedFailed(true);
        setFeedLoading(false);
      }
    );

    return () => unsub();
  }, [feedLimit]);

  // Numbers are keyed by document ID across the full feed. A change in the
  // loaded window or in a reaction cannot shift the numbers of other cards.
  const feedMembership = JSON.stringify({ ids: items.map((item) => item.id) });
  useEffect(() => {
    let cancelled = false;
    let request = 0;
    const refreshNumbers = async () => {
      const currentRequest = ++request;
      try {
        const response = await fetch("/api/dreams/feed-count", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: feedMembership,
        });
        if (!response.ok) throw new Error("Feed count unavailable");
        const { numbers } = await response.json();
        if (!cancelled && currentRequest === request) {
          setFeedNumbers(numbers && typeof numbers === "object" ? numbers : {});
        }
      } catch (err) {
        console.warn("shared_dreams count error:", err);
      }
    };
    void refreshNumbers();
    const timer = window.setInterval(() => { if (!document.hidden) void refreshNumbers(); }, 60_000);
    window.addEventListener("focus", refreshNumbers);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshNumbers);
    };
  }, [feedMembership]);

  // Older shares kept the reading on the private dream. Ask the server to copy
  // that reading onto the public doc, then show it without waiting for the snapshot.
  useEffect(() => {
    const ids = items
      .filter((item) => !(item.analysisText ?? "").trim() && !analysisAsked.current.has(item.id))
      .map((item) => item.id)
      .slice(0, 50);
    if (!ids.length) return;
    ids.forEach((id) => analysisAsked.current.add(id));
    let cancelled = false;
    for (let start = 0; start < ids.length; start += PUBLIC_QUERY_LIMIT) {
      const page = ids.slice(start, start + PUBLIC_QUERY_LIMIT);
      void fetch("/api/dreams/public-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: page }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (cancelled || !data?.analyses || typeof data.analyses !== "object") return;
          setAttachedAnalysis((prev) => ({ ...prev, ...data.analyses }));
        })
        .catch(() => {
          if (!cancelled) page.forEach((id) => analysisAsked.current.delete(id));
        });
    }
    return () => {
      cancelled = true;
      ids.forEach((id) => analysisAsked.current.delete(id));
    };
    // Membership is the id set. Reaction updates must not cancel an in-flight copy.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedMembership]);

  // ✅ my translation unlocks (only when signed in). Read-only optimisation:
  // the server is the authority, so a rules error here just means one extra
  // API round-trip per click.
  useEffect(() => {
    if (!uid) {
      setUnlocked(new Set());
      return;
    }
    const unsub = onSnapshot(
      collection(firestore, "users", uid, "translationUnlocks"),
      (snap) => {
        const next = new Set<string>();
        snap.docs.forEach((d) => {
          const langs = (d.data() as any)?.langs;
          if (!langs || typeof langs !== "object") return;
          Object.keys(langs).forEach((l) => next.add(`${d.id}:${l}`));
        });
        setUnlocked(next);
      },
      (err) => console.warn("translationUnlocks onSnapshot error:", err?.message ?? err)
    );
    return () => unsub();
  }, [uid]);

  // ✅ once translated — stays translated (for this user): every dream already
  // unlocked in the viewer's language is shown translated on load. The text
  // comes from /api/dreams/translate, which serves an unlocked dream+lang for
  // free from the cache, so nothing is charged and no paywall can open here.
  // A dream the user flipped back to the original (showOriginal) is left alone.
  useEffect(() => {
    if (!uid || !languageReady || items.length === 0) return;
    if (claimedUid !== uid) return;
    const todo = items.filter((d) => {
      const key = `${d.id}:${targetLang}`;
      return (
        unlocked.has(key) &&
        !showOriginal.has(d.id) &&
        !showingTranslation[d.id] &&
        !autoShownRef.current.has(key) &&
        dreamLang(d) !== targetLang
      );
    });
    if (todo.length === 0) return;
    todo.forEach((d) => autoShownRef.current.add(`${d.id}:${targetLang}`));
    const requestContext = translationContext;
    void (async () => {
      const u = auth.currentUser;
      if (!u) return;
      let idToken: string;
      try {
        idToken = await u.getIdToken();
      } catch {
        return;
      }
      for (const d of todo) {
        const key = `${d.id}:${targetLang}`;
        let translation = fetchedTranslations[key] ?? "";
        if (!translation) {
          try {
            const res = await fetch("/api/dreams/translate", {
              method: "POST",
              credentials: "same-origin",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ sharedDreamId: d.id, text: (d.text ?? "").trim(), targetLang, idToken }),
            });
            if (!res.ok) continue;
            const data = await res.json().catch(() => ({}));
            translation = String(data?.translation ?? "").trim();
          } catch {
            continue;
          }
        }
        if (!translation) continue;
        if (translationContextRef.current !== requestContext) return;
        setFetchedTranslations((prev) => ({ ...prev, [key]: translation }));
        setShowingTranslation((prev) => (prev[d.id] ? prev : { ...prev, [d.id]: translation }));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, unlocked, showOriginal, uid, claimedUid, languageReady, targetLang]);

  // The guest cookie keeps reactions selected on this browser; accounts use
  // their existing Firestore reaction documents.
  useEffect(() => {
    if (!uid) {
      if (!authReady || items.length === 0) {
        setMy({});
        return;
      }
      let cancelled = false;
      const batches = Array.from({ length: Math.ceil(items.length / 50) }, (_, index) =>
        items.slice(index * 50, index * 50 + 50));
      void Promise.all(batches.map(async (batch) => {
        const params = new URLSearchParams(batch.map((item) => ["id", item.id]));
        const res = await fetch(`/api/dreams/reactions?${params}`, { credentials: "same-origin" });
        if (!res.ok) throw new Error(locale === "ja" ? "リアクションを読み込めませんでした。" : locale === "fr" ? "Impossible de charger les réactions." : locale === "it" ? "Impossibile caricare le reazioni." : "Failed to load reactions.");
        return (await res.json()) as { reactions?: Record<string, ReactionState> };
      }))
        .then((results) => {
          if (!cancelled) setMy(Object.assign({}, ...results.map((result) => result.reactions ?? {})));
        })
        .catch((error) => console.warn("Guest reactions load failed", error));
      return () => { cancelled = true; };
    }
    if (items.length === 0) return;

    let cancelled = false;

    (async () => {
      try {
        const user = auth.currentUser;
        if (user?.uid === uid) await ensureUserProfileOnSignIn(user);
        const pairs = await Promise.all(
          items.map(async (it) => {
            const rRef = doc(
              firestore,
              "shared_dreams",
              it.id,
              "reactions",
              uid
            );
            const rSnap = await getDoc(rRef);
            const data = rSnap.exists() ? (rSnap.data() as any) : {};
            const mr: MyReactions = {
              heart: !!data.heart,
              like: !!data.like,
              star: !!data.star,
            };
            return [it.id, mr] as const;
          })
        );

        if (cancelled) return;

        const map: Record<string, MyReactions> = {};
        for (const [id, mr] of pairs) map[id] = mr;
        setMy(map);
      } catch (e: any) {
        console.error(e);
        setError(e?.message ?? (locale === "ja" ? "リアクションを読み込めませんでした。" : locale === "fr" ? "Impossible de charger les réactions." : locale === "it" ? "Impossibile caricare le reazioni." : "Failed to load reactions."));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [uid, authReady, items, locale]);

  const list = useMemo(() => items, [items]);
  // The forecast shares the dreams' publication timeline. Wait for the next
  // page if every loaded dream is newer than the forecast.
  const featuredPosition = useMemo(() => {
    if (!featuredForecast || featuredPublishAtMs === null || (feedLoading && list.length === 0)) return null;
    const position = list.findIndex((dream) => (dream.sharedAtMs ?? 0) < featuredPublishAtMs);
    if (position !== -1) return position;
    return feedHasMore || feedLoading ? null : list.length;
  }, [featuredForecast, featuredPublishAtMs, list, feedHasMore, feedLoading]);

  async function toggleReaction(dreamId: string, key: ReactionKey) {
    if (!authReady) return;
    const lock = `${dreamId}:${key}`;
    if (busyKey) return;

    setError(null);
    setBusyKey(lock);

    // optimistic
    setMy((prev) => {
      const cur = prev[dreamId] ?? { heart: false, like: false, star: false };
      return { ...prev, [dreamId]: { ...cur, [key]: !cur[key] } };
    });

    try {
      if (!uid) {
        const res = await fetch("/api/dreams/reactions", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dreamId, key }),
        });
        if (!res.ok) throw new Error(locale === "ja" ? "リアクションを更新できませんでした。" : locale === "fr" ? "Impossible de mettre à jour la réaction." : locale === "it" ? "Impossibile aggiornare la reazione." : "Failed to react.");
        const data = await res.json() as { active: boolean };
        setMy((prev) => ({
          ...prev,
          [dreamId]: { ...(prev[dreamId] ?? { heart: false, like: false, star: false }), [key]: data.active },
        }));
        return;
      }
      const dreamRef = doc(firestore, "shared_dreams", dreamId);
      const reactRef = doc(
        firestore,
        "shared_dreams",
        dreamId,
        "reactions",
        uid
      );

      await runTransaction(firestore, async (tx) => {
        const [dreamSnap, reactSnap] = await Promise.all([
          tx.get(dreamRef),
          tx.get(reactRef),
        ]);
        if (!dreamSnap.exists()) return;

        const dreamData = dreamSnap.data() as any;
        const reactions = dreamData.reactions ?? {};
        const oldCount = safeNum(reactions[key]);

        const prevOn = reactSnap.exists()
          ? !!(reactSnap.data() as any)[key]
          : false;

        const nextOn = !prevOn;
        const nextCount = Math.max(0, oldCount + (nextOn ? 1 : -1));

        tx.update(dreamRef, {
          [`reactions.${key}`]: nextCount,
          updatedAt: serverTimestamp(),
        });

        tx.set(
          reactRef,
          { [key]: nextOn, updatedAt: serverTimestamp() },
          { merge: true }
        );
      });
    } catch (e: any) {
      // rollback
      setMy((prev) => {
        const cur = prev[dreamId] ?? { heart: false, like: false, star: false };
        return { ...prev, [dreamId]: { ...cur, [key]: !cur[key] } };
      });
      setError(e?.message ?? (locale === "ja" ? "リアクションを更新できませんでした。" : locale === "fr" ? "Impossible de mettre à jour la réaction." : locale === "it" ? "Impossibile aggiornare la reazione." : "Failed to react."));
    } finally {
      setBusyKey(null);
    }
  }

  async function translateDream(d: SharedDream, selectedLang?: TargetLang) {
    const original = (d.text ?? "").trim();
    if (!original) return;

    // toggle back to original if already showing translation
    if (showingTranslation[d.id]) {
      rememberShowOriginal(d.id, true);
      setShowingTranslation((prev) => {
        const next = { ...prev };
        delete next[d.id];
        return next;
      });
      return;
    }

    // Guests may translate too: the API identifies them by the dreamly_guest
    // cookie and charges an ad credit (402 GUEST_AD_REQUIRED → modal with
    // sign in / "watch an ad"). Their target language is the
    // browser's, since there is no profile preference yet.
    const u = auth.currentUser;

    if (!languageReady) return;
    const lang = selectedLang ?? targetLang;
    const requestContext = translationContext;

    // Same language as the viewer — never spend a translation on it.
    if (dreamLang(d) === lang) return;

    // The translated text is never in the public dream doc: it always comes
    // from the API, which serves it free to a user who already unlocked this
    // dream+lang, and otherwise spends the daily free slot / requires Pro
    // (reusing the cache instead of calling OpenAI when it exists).
    const key = `${d.id}:${lang}`;
    const already = fetchedTranslations[key];
    if (already) {
      rememberShowOriginal(d.id, false);
      setShowingTranslation((prev) => ({ ...prev, [d.id]: already }));
      return;
    }

    if (translateBusyId) return;

    setTranslationError(null);
    setTranslateBusyId(d.id);

    try {
      const idToken = u ? await u.getIdToken() : undefined;
      const res = await fetch("/api/dreams/translate", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sharedDreamId: d.id,
          text: original,
          targetLang: lang,
          ...(idToken ? { idToken } : {}),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (translationContextRef.current !== requestContext) return;
      if (!res.ok) {
        if (data?.code === "GUEST_AD_REQUIRED" || (!u && res.status === 402)) {
          // Guest: sign in (one free translation a day, and the
          // translations unlocked with ads move to the account) or watch an ad.
          setAdUnlockPending({ kind: "translate", dreamId: d.id, targetLang: lang, feedLimit });
          openPaywall({
            kind: "translate",
            translation: { sharedDreamId: d.id, targetLang: lang },
            source: "feed_translate_guest",
            guest: {
              reason: "translate",
              signIn: () => {
                pendingAfterSignInRef.current = d;
                signInWithOptions().catch((e) => {
                  pendingAfterSignInRef.current = null;
                  // popup closed by the user is not an error worth showing
                  if (e?.code !== "auth/popup-closed-by-user" && e?.code !== "auth/cancelled-popup-request") {
                    setTranslationError(authMessages[locale].failed);
                  }
                });
              },
            },
            retry: () => void translateRef.current(d, lang),
          });
          return;
        }
        if (data?.code === "SUBSCRIPTION_REQUIRED" || data?.code === "INSUFFICIENT_CREDITS" || res.status === 402) {
          // Daily free translation already used and no subscription:
          // the site-wide paywall (plans + "watch an ad" → one more translation).
          setAdUnlockPending({ kind: "translate", dreamId: d.id, targetLang: lang, feedLimit });
          openPaywall({ kind: "translate", translation: { sharedDreamId: d.id, targetLang: lang }, source: "feed_translate", retry: () => void translateRef.current(d, lang) });
          return;
        }
        throw new Error(data?.error ?? "Translate failed");
      }

      const translation = typeof data.translation === "string" ? data.translation.trim() : "";
      if (!translation) throw new Error("Empty translation");

      rememberShowOriginal(d.id, false);
      setShowingTranslation((prev) => ({ ...prev, [d.id]: translation }));
      setFetchedTranslations((prev) => ({ ...prev, [key]: translation }));
      setUnlocked((prev) => {
        const next = new Set(prev);
        next.add(key);
        return next;
      });
    } catch {
      if (translationContextRef.current === requestContext) setTranslationError(dreamTranslationFeedbackCopy[locale].tryAgain);
    } finally {
      setTranslateBusyId(null);
    }
  }

  translateRef.current = translateDream;

  return (
    <main className="relative min-h-screen px-6 pt-4 pb-10 max-w-3xl mx-auto">
      <DreamTranslationFeedback active={translateBusyId !== null} error={translationError} onClose={() => setTranslationError(null)} />
      <div>
        <h1 className="sr-only">{locale === "ja" ? "みんなの夢" : locale === "fr" ? "Fil des rêves" : locale === "it" ? "Feed dei sogni" : "Feed"}</h1>

        {error && (
          <div className="mt-5 text-sm text-red-200 bg-red-600/15 border border-red-500/30 rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        {list.length === 0 && featuredPosition === null && !feedLoading && !feedFailed ? (
          <div className="mt-2 p-5 rounded-2xl bg-[var(--card)] text-[var(--muted)] border border-white/10">
            {locale === "ja" ? "まだ投稿はありません。" : locale === "fr" ? "Aucun rêve partagé pour le moment." : locale === "it" ? "Nessun sogno condiviso al momento." : "No shared items yet."}</div>
        ) : (
          <div className="mt-2 space-y-3">
            {list.map((d, index) => {
              const myR = my[d.id] ?? { heart: false, like: false, star: false };
              const r = d.reactions ?? {};
              const emojis = normalizeEmojis(d.emojis);
              const sourceLabel = publicFeedLabels[locale][publicFeedKind(d)];
              const sourceNum = feedNumbers[d.id];
              const published = analysisPreview((d.analysisText ?? attachedAnalysis[d.id] ?? "").trim());
              const analysis = published.preview;
              const analysisHasMore = published.hasMore || d.analysisHasMore === true;

              // creature the author had at THIS share (stamped at share time), so
              // one person's older dreams can show a lower level than newer ones;
              // an unstamped guest share is always their first → 🦄
              const badge =
                shareBadgeById(d.shareBadge) ?? (d.fromGuest || d.ownerGuestId ? shareBadgeFor(1) : null);
              const aLabel = badge
                ? `${t.shareBadges.anonymous} · ${shareBadgeLabel(t, badge)}`
                : authorLabel(d); // legacy docs: initials
              const aInit = badge ? badge.emoji : initialsFromEmailOrText(aLabel);

              return (
                <Fragment key={d.id}>
                  {featuredPosition === index && featuredForecast ? (
                    <FeaturedForecastCard locale={locale} item={featuredForecast} />
                  ) : null}
                  <div
                    id={`shared-${d.id}`}
                    // ✅ the whole card opens the dream's public page; clicks on the
                    // buttons and links inside (reactions, translate, 💬, the text
                    // link) keep their own behaviour
                    onClick={(e) => {
                      if (!e.currentTarget.contains(e.target as Node) || (e.target as HTMLElement).closest("a, button")) return;
                      router.push(localePath(`/dream/${d.id}`, locale));
                    }}
                    className="p-5 rounded-2xl bg-[var(--card)] border border-white/10 scroll-mt-24 transition-shadow cursor-pointer"
                  >
                    {/* The globe sits opposite the author and symbols; the date stays below on phones. */}
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                      <div className="min-w-0 flex-1 flex items-center gap-3">
                        {/* ✅ author initials (email-based; never uuid) */}
                        <div
                          className={[
                            "shrink-0 rounded-full flex items-center justify-center",
                            badge
                              ? // the author's creature: bigger than the dream icons and in its own
                                // circle, so it never reads as one of them (light and dark theme)
                                "size-11 text-[26px] leading-none cursor-help bg-[color-mix(in_srgb,#a855f7_14%,var(--card))] ring-1 ring-purple-400/60"
                              : "w-7 h-7 border border-[var(--border)] text-[10px] text-[var(--muted)]",
                          ].join(" ")}
                          title={aLabel}
                          aria-label={aLabel}
                        >
                          {aInit}
                        </div>
                        {badge && emojis.length > 0 ? (
                          <span aria-hidden className="h-6 w-px shrink-0 bg-[var(--border)]" />
                        ) : null}

                        {/* icons */}
                        {emojis.length > 0 ? (
                          <span className="inline-flex items-baseline gap-2 text-[18px] leading-none select-none">
                            {emojis.slice(0, 5).map((em, i) => (
                              <span
                                key={`${d.id}:${em.native}:${i}`}
                                title={em.name || em.id || "emoji"}
                                className="cursor-help"
                              >
                                {em.native}
                              </span>
                            ))}
                          </span>
                        ) : null}
                      </div>

                      {d.sourceType !== "story" ? (
                        <DreamOriginGlobe cityId={d.cityId} city={d.city} country={d.country} mapLabel={t.nav.map} />
                      ) : null}

                      {/* input method + date */}
                      <div className="w-full text-xs text-[var(--muted)] whitespace-nowrap inline-flex items-center gap-2">
                        <span
                          className="opacity-70 inline-flex items-center"
                          title={
                            d.source === "voice"
                              ? (locale === "ja" ? "音声入力" : locale === "fr" ? "Enregistré" : locale === "it" ? "Registrato" : "Recorded")
                              : (locale === "ja" ? "テキスト入力" : locale === "fr" ? "Saisi" : locale === "it" ? "Scritto" : "Typed")
                          }
                          aria-label={
                            d.source === "voice"
                              ? (locale === "ja" ? "音声入力" : locale === "fr" ? "Enregistré" : locale === "it" ? "Registrato" : "Recorded")
                              : (locale === "ja" ? "テキスト入力" : locale === "fr" ? "Saisi" : locale === "it" ? "Scritto" : "Typed")
                          }
                        >
                          {d.source === "voice" ? (
                            <Mic size={14} strokeWidth={1.8} aria-hidden />
                          ) : (
                            <Keyboard size={14} strokeWidth={1.8} aria-hidden />
                          )}
                        </span>
                        <span className="opacity-70">
                          {(d.dateKey ?? "") + (d.timeKey ? ` ${d.timeKey}` : "")}
                        </span>
                      </div>
                    </div>

                    {/* ✅ the text opens the dream's permanent public page (/dream/<id>) */}
                    <LocaleLink
                      href={`/dream/${d.id}`}
                      title={t.dreamPage.openDream}
                      className="block mt-3 text-[var(--text)] whitespace-pre-wrap break-words hover:opacity-85 transition-opacity"
                    >
                      {showingTranslation[d.id] ?? d.text}
                    </LocaleLink>

                    {analysis ? (
                        <AnalysisExcerpt
                          text={analysis}
                          label={t.app.analysis}
                          more={analysisHasMore ? t.dreamPage.more : undefined}
                          moreTitle={t.dreamPage.analysisMore}
                          href={analysisHasMore ? `/dream/${d.id}#analysis` : undefined}
                        />
                    ) : null}

                    <div className="mt-2 text-xs text-[var(--muted)]">
                      {sourceLabel}{Number.isSafeInteger(sourceNum) && sourceNum > 0 ? <> <bdi>#{feedNumberFormat.format(sourceNum)}</bdi></> : null}
                    </div>

                    <div className="mt-4 w-full min-w-0 overflow-x-auto overscroll-x-contain">
                      <div className="flex w-max min-w-full flex-nowrap items-center gap-2">
                        {REACTIONS.map((x) => {
                          const active = !!myR[x.key];
                          const isBusy = busyKey === `${d.id}:${x.key}`;
                          const count = safeNum((r as any)[x.key]);

                          const cls = [
                            "react-btn shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition border inline-flex items-center gap-2",
                            active ? `react-btn--${x.key}` : "",
                            isBusy ? "opacity-70 cursor-wait" : "",
                          ]
                            .filter(Boolean)
                            .join(" ");

                          return (
                            <button
                              key={x.key}
                              onClick={() => toggleReaction(d.id, x.key)}
                              disabled={!authReady || isBusy}
                              className={cls}
                              title={reactionLabel(locale, x.key)}
                              aria-label={reactionLabel(locale, x.key)}
                              aria-pressed={active}
                            >
                              <span>{x.emoji}</span>
                              <span className="tabular-nums">{count}</span>
                            </button>
                          );
                        })}

                        {/* 💬 comment count — opens the dream page at the comments */}
                        <LocaleLink
                          href={`/dream/${d.id}#comments`}
                          className="react-btn shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition border inline-flex items-center gap-2"
                          title={t.dreamPage.commentsLabel}
                          aria-label={t.dreamPage.commentsLabel}
                        >
                          <span>💬</span>
                          <span className="tabular-nums">{safeNum(d.commentCount) + (analysis ? 1 : 0)}</span>
                        </LocaleLink>
                        {(() => {
                          const hasText = !!d.text?.trim();
                          const canTranslate = hasText && dreamLang(d) !== targetLang;
                          const showImageAction = hasText && uid === PRIMARY_ADMIN_UID && d.sourceType !== "story";
                          if (!canTranslate && !showImageAction) return null;

                          const isShowing = !!showingTranslation[d.id];
                          const isBusy = translateBusyId === d.id;
                          const hasMine = unlocked.has(`${d.id}:${targetLang}`);
                          const label = isBusy
                            ? t.profile.translating
                            : isShowing
                              ? t.profile.showOriginal
                              : formatMessage(t.profile.translateTo, { language: targetLang.toUpperCase() });
                          const title = isBusy || isShowing || hasMine
                            ? label
                            : `${label} (${uid ? t.profile.translationAllowance : t.profile.guestTranslationAllowance})`;

                          return (
                            <div className="ms-auto flex shrink-0 items-center gap-2">
                              {canTranslate && (
                                <button
                                  onClick={() => { void trackTranslationClick("feed"); void translateDream(d); }}
                                  disabled={isBusy || !languageReady}
                                  aria-label={label}
                                  className={[
                                    "react-btn react-btn--translate size-8 shrink-0 rounded-full text-xs font-semibold transition border inline-flex items-center justify-center",
                                    isShowing || hasMine ? "react-btn--translate-on" : "",
                                    isBusy ? "opacity-70 cursor-wait" : "",
                                  ].filter(Boolean).join(" ")}
                                  title={title}
                                >
                                  <TranslateIcon className={isBusy ? "animate-pulse" : undefined} />
                                </button>
                              )}
                              {showImageAction && <DreamImageButton dreamId={d.id} feed ready={d.adminFeedImageReady === true} />}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                  <ArticleAdBanner locale={locale} variant="feed" feedIndex={feedAdOrder[index % feedAdOrder.length]} />
                </Fragment>
              );
            })}
            {featuredPosition === list.length && featuredForecast ? (
              <FeaturedForecastCard locale={locale} item={featuredForecast} />
            ) : null}
          </div>
        )}
        <div className="mt-5 flex flex-col items-center gap-3" aria-live="polite">
          {feedFailed && (
            <p className="text-sm text-red-200">{feedPaginationCopy[locale].error}</p>
          )}
          {(feedLoading || feedHasMore || feedFailed) && (
            <button
              type="button"
              disabled={feedLoading}
              onClick={() => {
                setFeedLoading(true);
                setFeedLimit((value) => value + FEED_PAGE_SIZE);
              }}
              className="rounded-full border border-[var(--border)] px-5 py-3 text-sm text-[var(--text)] disabled:opacity-60 disabled:cursor-wait"
            >
              {feedLoading ? feedPaginationCopy[locale].loading : feedPaginationCopy[locale].loadMore}
            </button>
          )}
        </div>
      </div>

    </main>
  );
}
