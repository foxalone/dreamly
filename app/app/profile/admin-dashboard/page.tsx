"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  collectionGroup,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  getDocs,
  getCountFromServer,
  orderBy as fbOrderBy,
  limit as fbLimit,
  query as fbQuery,
  collection,
  where,
} from "firebase/firestore";

import {
  getDatabase,
  onValue,
    get, // ✅ добавили
  ref as rtdbRef,
  set as rtdbSet,
} from "firebase/database";

import { ensureUserProfileOnSignIn } from "@/lib/auth/ensureUserProfile";
import { auth, firestore } from "@/lib/firebase";
import ProDocs from "./ProDocs";
import DreamKingdomsDoc from "./DreamKingdomsDoc";
import GamePlayersPanel from "./GamePlayersPanel";
import DictionarySearchQueries from "./DictionarySearchQueries";
import MoonClicks from "./MoonClicks";
import MetricCharts from "./MetricCharts";
import TarotCardsPanel from "./TarotCardsPanel";
import DictionarySymbolClicks from "./DictionarySymbolClicks";
import EmojiDictionaryPanel from "./EmojiDictionaryPanel";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { emojiDictionaryCopy } from "@/lib/i18n/emojiDictionary";
import { adminChartsCopy } from "@/lib/i18n/adminCharts";
import { tarotCopy } from "@/lib/tarot/deck";
import SeoOpportunitiesPanel from "./SeoOpportunitiesPanel";
import GscQueriesPanel from "./GscQueriesPanel";
import IndexNowPanel from "./IndexNowPanel";
import QuickSymbolQueries from "./QuickSymbolQueries";
import VideoAdminPanel from "./VideoAdminPanel";
import AiVideoAdminPanel from "./AiVideoAdminPanel";
import VideoLibraryPanel from "./VideoLibraryPanel";
import AiImageAdminPanel from "./AiImageAdminPanel";
import ImageLibraryPanel from "./ImageLibraryPanel";
import SocialMapPanel from "./SocialMapPanel";
import DreamTranslationsInfo from "./DreamTranslationsInfo";
import DreamsTabs from "./DreamsTabs";
import DreamPlatformBadge from "./DreamPlatformBadge";
import { savedDreamPlatform, type DreamPlatform } from "@/lib/dreamPlatform";
import { shareBadgeFor } from "@/lib/shareBadges";
import { matchingGuestFeedEntries, type GuestSharedEntry } from "@/lib/adminGuestFeed";
import { EN_MESSAGES } from "@/lib/i18n/messages/en";

import data from "@emoji-mart/data";
import { init, SearchIndex } from "emoji-mart";

type DreamAdmin = {
  id: string;
  userId: string;

  // ✅ для shared_dreams
  dreamId?: string; // original dream id
  storyId?: string;
  sourceType?: "dream" | "story" | "guest";
  platform?: DreamPlatform;

  // AI interpretation: users/*/dreams store analysisText (+model/lens/at);
  // guest_dreams store `analysis` — normalised into `analysis` here.
  analysis?: string;
  analysisModel?: string | null;
  analysisLens?: string | null;
  analysisAtMs?: number;

  // guest_dreams only (homepage Ask without sign-in, pinned to the map)
  guestId?: string;
  /** shared_dreams doc id written back by share-guest onto the day's snapshot. */
  sharedId?: string;
  imported?: boolean;
  importedUid?: string | null;
  importedDreamId?: string | null;
  importedAtMs?: number;

  // users/*/dreams row that came from a homepage-Ask guest dream: the guest
  // snapshot is folded in here so the admin sees the dream once, with one history
  guestOrigin?: DreamAdmin;

  authorName?: string | null;
  authorEmail?: string | null;

  title?: string;
  text?: string;

  createdAtMs?: number;
  dateKey?: string;
  timeKey?: string;

  shared?: boolean;
  sharedAtMs?: number;

  deleted?: boolean;
  deletedAtMs?: number;
  deletedBy?: "user" | "admin" | null;

  emojis?: Array<{ id?: string; name?: string; native?: string }>;

  cityId?: string | null;
  city?: string | null;
  country?: string | null;
  admin1?: string | null;
  citySource?: string | null;

  // shared_dreams only — see app/api/dreams/_lib/translationLedger.ts
  translatedLangs?: string[];
  translationCount?: number;
  legacyTranslations?: Record<string, unknown> | null;
};

type DreamSearchMapCity = {
  cityId: string;
  city?: string;
  admin1?: string;
  country?: string;
  dreams: number;
  stories: number;
};

type DreamSearchResponse = {
  ok: boolean;
  mode: "emoji" | "text";
  tokens: string[];
  matches: DreamAdmin[];
  scanned: { dreams: number; stories: number; guests?: number };
  truncated: boolean;
  mapCities: DreamSearchMapCity[];
  error?: string;
};

/** Strip variation selectors / skin tones so a pasted 🚢️ matches a stored 🚢. */
function normEmoji(v: string) {
  return v.replace(/[\uFE0E\uFE0F]/g, "").replace(/[\u{1F3FB}-\u{1F3FF}]/gu, "");
}

function queryEmojis(q: string): string[] {
  const seg = (Intl as any).Segmenter
    ? new (Intl as any).Segmenter(undefined, { granularity: "grapheme" })
    : null;
  const parts: string[] = seg
    ? Array.from(seg.segment(q), (x: any) => String(x.segment))
    : Array.from(q);
  const out = new Set<string>();
  for (const part of parts) {
    if (/\p{Extended_Pictographic}/u.test(part) || /\p{Regional_Indicator}/u.test(part)) {
      const n = normEmoji(part);
      if (n) out.add(n);
    }
  }
  return Array.from(out);
}

/** Client-side match used on the already-loaded live rows (instant feedback). */
function dreamMatchesQuery(d: DreamAdmin, q: string): boolean {
  const emojis = queryEmojis(q);
  if (emojis.length) {
    const set = new Set(emojis);
    return (d.emojis ?? []).some((e) => set.has(normEmoji(String(e?.native ?? ""))));
  }
  const needle = q.toLowerCase();
  return [d.id, d.userId, d.title, d.text, d.analysis, d.cityId, d.city, d.country, d.authorEmail, d.authorName]
    .map((x) => String(x ?? "").toLowerCase())
    .some((x) => x.includes(needle));
}

const ADMIN_UIDS = new Set<string>(["sGbA77TlcsatEMrgEvCv7Shjrj32"]);

type AdminTab = "CHARTS" | "EMOJI_DICTIONARY" | "SEO_OPPORTUNITIES" | "DREAMS" | "TAROT" | "EMOJIS" | "CONFIG" | "USERS" | "QUERIES" | "SYMBOL_CLICKS" | "GSC" | "DOCS" | "GAME" | "FREE_VIDEOS" | "FREE_MIX_VIDEOS" | "STOCK_POOL_VIDEOS" | "STOCK_POOL_WIDE_VIDEOS" | "VEO_VIDEOS" | "VIDEO_LIBRARY" | "VEO_IMAGES" | "IMAGE_LIBRARY" | "CONNECTIONS" | "SOCIAL_MAP";

function safeDate(ms?: number) {
  if (!ms) return "";
  try {
    return new Date(ms).toLocaleString();
  } catch {
    return "";
  }
}

function pickUserIdFromPath(refPath: string) {
  // users/{uid}/dreams/{dreamId}
  const parts = refPath.split("/");
  const i = parts.indexOf("users");
  if (i >= 0 && parts[i + 1]) return parts[i + 1];
  return "unknown";
}

function isGuestRow(d: DreamAdmin) {
  return d.sourceType === "guest";
}

function guestRowFromDoc(id: string, data: any): DreamAdmin {
  const guestId = String(data?.guestId ?? "").trim();
  return {
    id,
    userId: guestId ? `guest:${guestId}` : "guest",
    sourceType: "guest",
    platform: savedDreamPlatform(data ?? {}, id),
    guestId,
    sharedId: String(data?.sharedId ?? "").trim() || undefined,
    text: data?.text,
    analysis: data?.analysis,
    analysisModel: data?.analysisModel ?? "home_ask",
    analysisLens: data?.lens ?? null,
    analysisAtMs: data?.analysisAtMs ?? data?.createdAtMs,
    createdAtMs: data?.createdAtMs,
    dateKey: data?.dateKey,
    shared: false,
    deleted: !!data?.deleted,
    deletedAtMs: data?.deletedAtMs,
    emojis: Array.isArray(data?.emojis) ? data.emojis : [],
    cityId: data?.cityId ?? null,
    city: data?.city ?? null,
    country: data?.country ?? null,
    admin1: data?.admin1 ?? null,
    citySource: data?.citySource ?? "ip",
    imported: !!data?.imported,
    importedUid: data?.importedUid ?? null,
    importedDreamId: data?.importedDreamId ?? null,
    importedAtMs: data?.importedAtMs ?? undefined,
  };
}

function sourceCollection(d: DreamAdmin) {
  return d.sourceType === "story" ? "stories" : "dreams";
}

function sourceDocId(d: DreamAdmin) {
  return d.sourceType === "story" ? d.storyId || d.id : d.dreamId || d.id;
}

function sharedDocIdFor(d: DreamAdmin, onlySharedFlag: boolean) {
  if (onlySharedFlag) return d.id;
  if (d.sourceType === "story") return `${d.userId}_story_${sourceDocId(d)}`;
  return `${d.userId}_${sourceDocId(d)}`;
}

// ✅ Added iconKey
type EmojiOverride = { name?: string; keywords?: string[]; iconKey?: string };
type OverridesMap = Record<string, EmojiOverride>;

function norm(s: any) {
  return String(s ?? "").toLowerCase().trim();
}

function toNative(r: any) {
  return r?.skins?.[0]?.native || r?.native || "";
}

function uniq(arr: string[]) {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const x of arr) {
    const v = norm(x);
    if (!v) continue;
    if (seen.has(v)) continue;
    seen.add(v);
    out.push(v);
  }
  return out;
}

type UserRow = {
  uid: string;
  email: string;
  lastLoginAtMs: number | null;
  city: string;
  cityId: string;
  dreamsCount: number;
  sharedCount: number;
  /** shared and not deleted → creature level (lib/shareBadges.ts) */
  liveSharedCount: number;
  topIcons: string[]; // ✅ emoji symbols
  upgradeVisits: number; // ✅ new
  packClicks: number; // ✅ new
};

function fmtUserCity(city: string, country: string, admin1: string) {
  const parts = [city, admin1, country].map((x) => String(x ?? "").trim()).filter(Boolean);
  return parts.length ? parts.join(", ") : "—";
}

/**
 * Fold imported guest rows into the users/{uid}/dreams row they became, so one
 * dream = one card. A guest row whose account copy is not in the list (older
 * than the page, or filtered out) stays on its own.
 */
function mergeGuestOrigins(rows: DreamAdmin[]): DreamAdmin[] {
  const byKey = new Map<string, number>();
  rows.forEach((r, i) => {
    if (!isGuestRow(r) && r.sourceType !== "story") byKey.set(`${r.userId}/${r.dreamId || r.id}`, i);
  });
  const out = rows.slice();
  const drop = new Set<number>();
  rows.forEach((g, i) => {
    if (!isGuestRow(g) || !g.imported || !g.importedUid || !g.importedDreamId) return;
    const j = byKey.get(`${g.importedUid}/${g.importedDreamId}`);
    if (j === undefined) return;
    out[j] = { ...out[j], guestOrigin: g };
    drop.add(i);
  });
  return out.filter((_, i) => !drop.has(i));
}

type DreamEvent = { atMs: number; label: string };

/** Everything that happened to one dream, newest first. */
function dreamEvents(d: DreamAdmin): DreamEvent[] {
  const ev: DreamEvent[] = [];
  const add = (atMs: number | undefined | null, label: string) => {
    if (atMs && Number.isFinite(atMs)) ev.push({ atMs, label });
  };
  const lens = (l?: string | null) => (l ? ` · ${l}` : "");
  const deletedLabel = (x: DreamAdmin) => `Deleted${x.deletedBy ? ` by ${x.deletedBy}` : ""}`;

  if (isGuestRow(d)) {
    add(d.createdAtMs, `Homepage Ask as guest — AI analysis${lens(d.analysisLens)}`);
    add(d.importedAtMs, `Signed up → imported to account ${d.importedUid ?? ""}`.trim());
    if (d.deleted) add(d.deletedAtMs, deletedLabel(d));
    return ev.sort((a, b) => b.atMs - a.atMs);
  }

  const g = d.guestOrigin;
  const fromHome = !!g || String(d.dreamId || d.id).startsWith("home_");
  add(d.createdAtMs, fromHome ? "Typed on homepage (Ask)" : d.sourceType === "story" ? "Story written" : "Written in journal");
  if (g) {
    add(g.createdAtMs, `AI analysis as guest${lens(g.analysisLens)}`);
    add(g.importedAtMs, "Signed up → imported to account");
  }
  if (d.analysis || d.analysisLens) {
    add(d.analysisAtMs, `AI analysis saved${lens(d.analysisLens)}${d.analysisModel ? ` · ${d.analysisModel}` : ""}`);
  }
  add(d.sharedAtMs, d.shared ? "Published to feed" : "Published to feed (since unpublished)");
  if (d.deleted) add(d.deletedAtMs, deletedLabel(d));
  return ev.sort((a, b) => b.atMs - a.atMs);
}

type GuestCity = Pick<DreamAdmin, "guestId" | "createdAtMs" | "city" | "admin1" | "country" | "deleted">;

function withLastKnownCity(d: DreamAdmin, history: GuestCity[]): DreamAdmin {
  if (!isGuestRow(d) || !d.guestId || d.city?.trim() || !d.createdAtMs) return d;
  const before = d.createdAtMs;
  const last = history.find(h => h.guestId === d.guestId && h.createdAtMs && h.createdAtMs < before);
  return last ? { ...d, city: last.city, admin1: last.admin1, country: last.country, citySource: "last known" } : d;
}

function dreamCityLabel(d: DreamAdmin) {
  const label = fmtUserCity(d.city ?? "", d.country ?? "", d.admin1 ?? "");
  return label === "—" ? "" : label;
}

function toMs(v: unknown): number | null {
  if (v == null) return null;
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string") {
    const n = Date.parse(v);
    return Number.isFinite(n) ? n : null;
  }
  // Firestore Timestamp
  if (typeof (v as any)?.toMillis === "function") {
    const n = (v as any).toMillis();
    return Number.isFinite(n) ? n : null;
  }
  if (typeof (v as any)?.seconds === "number") {
    return Math.round((v as any).seconds * 1000);
  }
  return null;
}

function fmtLastLogin(ms: number | null) {
  if (ms == null) return "—";
  try {
    return new Date(ms).toLocaleString();
  } catch {
    return "—";
  }
}

function bestEmailFromUserDoc(d: any) {
  const e =
    d?.email ??
    d?.authEmail ??
    d?.authorEmail ??
    d?.providerEmail ??
    d?.userEmail ??
    "";
  return String(e ?? "").trim();
}

function fmtTopIcons(xs: string[]) {
  return xs.length ? xs.join(" · ") : "—";
}

// простая “конкурентность”
async function mapLimit<T, R>(
  arr: T[],
  limitN: number,
  fn: (x: T, idx: number) => Promise<R>,
): Promise<R[]> {
  const out: R[] = [];
  let i = 0;

  const workers = new Array(Math.max(1, limitN)).fill(0).map(async () => {
    while (true) {
      const idx = i++;
      if (idx >= arr.length) return;
      out[idx] = await fn(arr[idx], idx);
    }
  });

  await Promise.all(workers);
  return out;
}

async function readRtdbNum(path: string): Promise<number> {
  try {
    const db = getDatabase();
    const snap = await get(rtdbRef(db, path));
    const v = snap.val();
    const n = Number(v ?? 0);
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

export default function AdminDashboardPage() {
  const locale = useLocale();
  const charts = adminChartsCopy[locale];
  const emojiCopy = emojiDictionaryCopy[locale];
  const tarot = tarotCopy[locale];
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [tab, setTab] = useState<AdminTab>("DREAMS");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("tab");
    if (
      requested === "CHARTS" ||
      requested === "DREAMS" ||
      requested === "TAROT" ||
      requested === "EMOJIS" ||
      requested === "CONFIG" ||
      requested === "USERS" ||
      requested === "QUERIES" ||
      requested === "SYMBOL_CLICKS" ||
      requested === "EMOJI_DICTIONARY" ||
      requested === "GSC" ||
      requested === "SEO_OPPORTUNITIES" ||
      requested === "DOCS" ||
      requested === "GAME" ||
      requested === "FREE_VIDEOS" ||
      requested === "FREE_MIX_VIDEOS" ||
      requested === "STOCK_POOL_VIDEOS" ||
      requested === "STOCK_POOL_WIDE_VIDEOS" ||
      requested === "VEO_VIDEOS" ||
      requested === "VIDEO_LIBRARY" ||
      requested === "VEO_IMAGES" ||
      requested === "IMAGE_LIBRARY" ||
      requested === "CONNECTIONS" ||
      requested === "SOCIAL_MAP"
    ) {
      setTab(requested);
    } else if (
      params.get("tiktok") ||
      params.get("meta") ||
      params.get("threads") ||
      params.get("youtube") ||
      params.get("pinterest") ||
      params.get("tumblr")
    ) {
      setTab("CONNECTIONS");
    }
  }, []);

  // DREAMS
  const [items, setItems] = useState<DreamAdmin[]>([]);
  const [guestItems, setGuestItems] = useState<DreamAdmin[]>([]);
  const [guestErr, setGuestErr] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [showDeleted, setShowDeleted] = useState(true);
  const [onlyShared, setOnlyShared] = useState(false);
  const [pageSize, setPageSize] = useState(50);
  const [csvLoading, setCsvLoading] = useState(false);
  const [csvErr, setCsvErr] = useState<string | null>(null);

  // DREAMS: search (paste an emoji or type text). The live list only holds the
  // newest `pageSize` docs from users/*/dreams, so a non-empty query also runs a
  // server-side scan over dreams + stories via /api/admin/dreams/search.
  const [dreamSearch, setDreamSearch] = useState("");
  const [dreamSearchRes, setDreamSearchRes] = useState<DreamSearchResponse | null>(null);
  const [dreamSearchLoading, setDreamSearchLoading] = useState(false);
  const [dreamSearchErr, setDreamSearchErr] = useState<string | null>(null);

  // CONFIG
  const [hintsPath, setHintsPath] = useState("/app_config/dreamly/emojiHints/en");
  const [hintsJson, setHintsJson] = useState<string>("{}");
  const [hintsErr, setHintsErr] = useState<string | null>(null);
  const [hintsSaving, setHintsSaving] = useState(false);

  // EMOJIS (overrides)
  const overridesPath = "/app_config/dreamly/emojiOverrides/en";
  const [overrides, setOverrides] = useState<OverridesMap>({});
  const overridesRef = useRef<OverridesMap>({});
  const [emojiReady, setEmojiReady] = useState(false);
  const [emojiQuery, setEmojiQuery] = useState("");
  const [emojiLimit, setEmojiLimit] = useState(60);
  const [emojiSavingId, setEmojiSavingId] = useState<string | null>(null);
  const [emojiSaveErr, setEmojiSaveErr] = useState<string | null>(null);

  // USERS TAB
  const [usersRows, setUsersRows] = useState<UserRow[]>([]);
  const [usersErr, setUsersErr] = useState<string | null>(null);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersLimit, setUsersLimit] = useState(100);
  const [usersSearch, setUsersSearch] = useState("");
  const [iconsSamplePerUser, setIconsSamplePerUser] = useState(200);
  const usersAbortRef = useRef<{ aborted: boolean }>({ aborted: false });

  // USERS TAB: emoji resolver (id -> native)
  const [usersEmojiReady, setUsersEmojiReady] = useState(false);
  const emojiNativeByIdRef = useRef<Record<string, string>>({});

  const isAdmin = !!user?.uid && ADMIN_UIDS.has(user.uid);

  // theme-aware styles via CSS vars
  const card = "rounded-2xl bg-[var(--card)] border border-[var(--border)]";
  const titleText = "text-[var(--text)]";
  const mutedText = "text-[var(--muted)]";

  const pillBase = "h-11 px-5 rounded-full font-semibold transition border";
  const pillSurface =
    "bg-[var(--card)] text-[var(--text)] border border-[var(--border)] hover:opacity-90";
  const pillDisabled = "disabled:opacity-50 disabled:cursor-not-allowed";

  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        if (!u) return;
        ensureUserProfileOnSignIn(u);
      }),
    [],
  );
  useEffect(() => setLoading(false), []);

  // ✅ Live dreams query
  useEffect(() => {
    setErr(null);

    if (!user || !isAdmin) {
      setItems([]);
      return;
    }

    const q = onlyShared
      ? query(
          collection(firestore, "shared_dreams"),
          orderBy("sharedAtMs", "desc"),
          limit(pageSize),
        )
      : query(
          collectionGroup(firestore, "dreams"),
          orderBy("createdAtMs", "desc"),
          limit(pageSize),
        );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const rows: DreamAdmin[] = snap.docs.map((d) => {
          const data = d.data() as any;

          if (onlyShared) {
            // shared_dreams docId legacy: "{uid}_{dreamId}", stories: "{uid}_story_{storyId}"
            const [uidPart, ...rest] = String(d.id).split("_");
            const tailId = rest.join("_");
            const sourceType = data.sourceType === "story" ? "story" : "dream";

            return {
              id: d.id,
              userId: data.ownerUid || uidPart || "unknown",
              dreamId: sourceType === "dream" ? data.ownerDreamId || tailId || "" : undefined,
              storyId: sourceType === "story" ? data.ownerStoryId || tailId || "" : undefined,
              sourceType,
              platform: savedDreamPlatform(data, sourceType === "story" ? data.ownerStoryId || tailId : data.ownerDreamId || tailId),

              title: data.title,
              text: data.text,

              createdAtMs: data.createdAtMs,
              shared: data.deleted !== true,
              sharedAtMs: data.sharedAtMs,

              deleted: !!data.deleted,
              deletedAtMs: data.deletedAtMs,
              deletedBy: data.deletedBy ?? null,

              emojis: Array.isArray(data.emojis) ? data.emojis : [],

              authorName: data.authorName ?? null,
              authorEmail: data.authorEmail ?? null,

              cityId: data.cityId ?? null,
              city: data.city ?? null,
              country: data.country ?? null,
              admin1: data.admin1 ?? null,
              citySource: data.citySource ?? null,

              translatedLangs: Array.isArray(data.translatedLangs) ? data.translatedLangs : [],
              translationCount:
                typeof data.translationCount === "number" ? data.translationCount : undefined,
              legacyTranslations: data.translations ?? null,
            };
          }

          // dreams from users/*/dreams/*
          const refPath = d.ref.path;
          const userId = pickUserIdFromPath(refPath);

          return {
            id: d.id,
            userId,
            platform: savedDreamPlatform(data, d.id),

            title: data.title,
            text: data.text,

            analysis: typeof data.analysisText === "string" ? data.analysisText : undefined,
            analysisModel: data.analysisModel ?? null,
            analysisLens: data.analysisLens ?? null,
            analysisAtMs: data.analysisAtMs,

            createdAtMs: data.createdAtMs,
            shared: !!data.shared,
            sharedAtMs: data.sharedAtMs,

            deleted: !!data.deleted,
            deletedAtMs: data.deletedAtMs,
            deletedBy: data.deletedBy ?? null,

            emojis: Array.isArray(data.emojis) ? data.emojis : [],

            cityId: data.cityId ?? null,
            city: data.city ?? null,
            country: data.country ?? null,
            admin1: data.admin1 ?? null,
            citySource: data.citySource ?? null,
          };
        });

        setItems(rows);
      },
      (e) => setErr(e?.message ?? "Failed to load"),
    );

    return () => unsub();
  }, [user?.uid, isAdmin, pageSize, onlyShared]);

  // ✅ Live guest pins (guest_dreams). Not part of collectionGroup("dreams"):
  // a guest has no users/{uid}, so the server stores the snapshot flat.
  useEffect(() => {
    setGuestErr(null);
    if (!user || !isAdmin || onlyShared) {
      setGuestItems([]);
      return;
    }
    const q = query(
      collection(firestore, "guest_dreams"),
      orderBy("createdAtMs", "desc"),
      limit(pageSize),
    );
    const unsub = onSnapshot(
      q,
      (snap) => setGuestItems(snap.docs.map((d) => guestRowFromDoc(d.id, d.data()))),
      (e) => setGuestErr(e?.message ?? "Failed to load guest_dreams"),
    );
    return () => unsub();
  }, [user?.uid, isAdmin, pageSize, onlyShared]);

  // ✅ Guest dreams CAN be in the public feed since share-guest
  // (shared_dreams/guest_{guestId}_{textHash}, app/api/dreams/share-guest —
  // a guest can have SEVERAL, plus a legacy guest_{guestId} doc). Track them
  // per guest, so guest rows show the real shared state and "Hide from
  // Shared" / deletes remove the matching feed copy.
  const [guestShared, setGuestShared] = useState<Map<string, GuestSharedEntry[]>>(() => new Map());
  useEffect(() => {
    if (!user || !isAdmin) {
      setGuestShared(new Map());
      return;
    }
    const q = query(collection(firestore, "shared_dreams"), where("fromGuest", "==", true));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const next = new Map<string, GuestSharedEntry[]>();
        snap.docs.forEach((d) => {
          // a share claimed into an account lives at {uid}_{dreamId} — that
          // copy belongs to the user's own row, not to the guest row
          if (!d.id.startsWith("guest_")) return;
          const data = d.data() as { ownerGuestId?: unknown; sharedAtMs?: unknown; text?: unknown; deleted?: unknown };
          const g = String(data?.ownerGuestId ?? "").trim();
          if (!g) return;
          const list = next.get(g) ?? [];
          list.push({ id: d.id, sharedAtMs: Number(data?.sharedAtMs ?? 0), text: String(data?.text ?? "").trim(), deleted: data?.deleted === true });
          next.set(g, list);
        });
        setGuestShared(next);
      },
      (e) => console.warn("guest shared_dreams onSnapshot error:", e?.message ?? e),
    );
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid, isAdmin]);

  /** The feed doc behind a guest row: by the snapshot's sharedId, else by text. */
  function guestSharedDocsFor(d: DreamAdmin): GuestSharedEntry[] {
    if (!d.guestId) return [];
    const list = guestShared.get(d.guestId) ?? [];
    return matchingGuestFeedEntries(d, list);
  }

  // ✅ RTDB: live load config JSON
  useEffect(() => {
    if (!user || !isAdmin) return;
    if (tab !== "CONFIG") return;

    const db = getDatabase();
    const p = rtdbRef(db, hintsPath);

    const unsub = onValue(
      p,
      (snap) => {
        const v = snap.val();
        setHintsJson(JSON.stringify(v ?? {}, null, 2));
        setHintsErr(null);
      },
      (e) => {
        console.warn("RTDB read failed:", e);
        setHintsErr((e as any)?.message ?? "Failed to read config");
      },
    );

    return () => unsub();
  }, [user?.uid, isAdmin, hintsPath, tab]);

  // ✅ RTDB: live load emoji overrides
  useEffect(() => {
    if (!user || !isAdmin) return;
    if (tab !== "EMOJIS") return;

    const db = getDatabase();
    const p = rtdbRef(db, overridesPath);

    const unsub = onValue(
      p,
      (snap) => {
        const v = snap.val();
        const obj: OverridesMap = v && typeof v === "object" && !Array.isArray(v) ? v : {};
        overridesRef.current = obj;
        setOverrides(obj);
        setEmojiSaveErr(null);
      },
      (e) => {
        console.warn("RTDB overrides read failed:", e);
        setEmojiSaveErr((e as any)?.message ?? "Failed to read overrides");
      },
    );

    return () => unsub();
  }, [user?.uid, isAdmin, tab]);

  // ✅ init emoji-mart index (client) for EMOJIS TAB search
  useEffect(() => {
    if (tab !== "EMOJIS") return;
    let alive = true;

    (async () => {
      try {
        await init({ data });
        if (!alive) return;
        setEmojiReady(true);
      } catch (e) {
        console.warn("emoji-mart init failed", e);
        if (!alive) return;
        setEmojiReady(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [tab]);

  // ✅ init emoji-mart map (id -> native) for USERS TAB
  useEffect(() => {
    if (tab !== "USERS") return;

    let alive = true;

    (async () => {
      try {
        await init({ data });
        if (!alive) return;

        const map: Record<string, string> = {};
        // emoji-mart data structure contains a huge emojis map
        // @ts-ignore
        const all = (data as any)?.emojis || {};
        for (const [id, v] of Object.entries(all)) {
          const native = (v as any)?.skins?.[0]?.native || "";
          if (native) map[String(id)] = native;
        }

        emojiNativeByIdRef.current = map;
        setUsersEmojiReady(true);
      } catch (e) {
        console.warn("users emoji init failed", e);
        if (!alive) return;
        emojiNativeByIdRef.current = {};
        setUsersEmojiReady(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [tab]);

  // ✅ server-side search over dreams + stories (debounced)
  // DREAMS: CSV export of everything from the last 7 days (server-side, not just the live page)
  async function downloadDreamsCsv() {
    setCsvErr(null);
    setCsvLoading(true);
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch("/api/admin/dreams/export?days=7", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j?.error ?? `HTTP ${res.status}`);
      }
      const blob = await res.blob();
      const cd = res.headers.get("content-disposition") ?? "";
      const name =
        /filename="([^"]+)"/.exec(cd)?.[1] ??
        `dreams-last-7d-${new Date().toISOString().slice(0, 10)}.csv`;
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
    } catch (e: any) {
      setCsvErr(e?.message ?? "CSV export failed");
    } finally {
      setCsvLoading(false);
    }
  }

  const dreamSearchQ = dreamSearch.trim();
  useEffect(() => {
    if (tab !== "DREAMS" || !user || !isAdmin) return;
    if (!dreamSearchQ) {
      setDreamSearchRes(null);
      setDreamSearchErr(null);
      setDreamSearchLoading(false);
      return;
    }
    // text needs 2+ chars; a single emoji is enough
    if (!queryEmojis(dreamSearchQ).length && dreamSearchQ.length < 2) return;

    let cancelled = false;
    const t = setTimeout(async () => {
      setDreamSearchLoading(true);
      setDreamSearchErr(null);
      try {
        const token = await auth.currentUser?.getIdToken();
        const res = await fetch(
          `/api/admin/dreams/search?q=${encodeURIComponent(dreamSearchQ)}&limit=200`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        const json = (await res.json().catch(() => ({}))) as DreamSearchResponse;
        if (cancelled) return;
        if (!res.ok || !json?.ok) throw new Error(json?.error ?? `HTTP ${res.status}`);
        setDreamSearchRes(json);
      } catch (e: any) {
        if (!cancelled) {
          setDreamSearchRes(null);
          setDreamSearchErr(e?.message ?? "Search failed");
        }
      } finally {
        if (!cancelled) setDreamSearchLoading(false);
      }
    }, 600);

    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [tab, user?.uid, isAdmin, dreamSearchQ]);

  const filtered = useMemo(() => {
    // while a search is active, prefer the server scan (whole collection groups);
    // fall back to filtering the live page until it arrives
    const live = guestItems.length
      ? [...items, ...guestItems].sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0))
      : items;
    let r: DreamAdmin[] = dreamSearchQ
      ? dreamSearchRes?.matches ?? live.filter((x) => dreamMatchesQuery(x, dreamSearchQ))
      : live;
    r = mergeGuestOrigins(r);
    // guestRowFromDoc cannot know about the feed copy — overlay the live map
    r = r.map((x) => {
      if (!isGuestRow(x) || !x.guestId) return x;
      const docs = guestSharedDocsFor(x);
      return { ...x, shared: docs.length > 0, sharedAtMs: docs[0]?.sharedAtMs || undefined };
    });
    if (!showDeleted) r = r.filter((x) => !x.deleted);
    if (onlyShared) r = r.filter((x) => !!x.shared);
    return r;
  }, [items, guestItems, guestShared, showDeleted, onlyShared, dreamSearchQ, dreamSearchRes]);

  const missingGuests = useMemo(() => JSON.stringify([...new Set(filtered.flatMap(d =>
    isGuestRow(d) && d.guestId && !d.city?.trim() && d.createdAtMs ? [d.guestId] : []
  ))].sort()), [filtered]);
  const [cityHistory, setCityHistory] = useState<GuestCity[]>([]);
  useEffect(() => {
    setCityHistory([]);
    if (!isAdmin || tab !== "DREAMS" || missingGuests === "[]") return;
    const controller = new AbortController();
    const { signal } = controller;
    const timer = setTimeout(async () => {
      try {
        const ids: string[] = JSON.parse(missingGuests);
        const token = await auth.currentUser?.getIdToken();
        if (!token) return;
        for (let i = 0; i < ids.length && !signal.aborted; i += 30) {
          const res = await fetch("/api/admin/dreams/guest-cities", {
            method: "POST", signal,
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify(ids.slice(i, i + 30)),
          });
          if (!res.ok) continue;
          const batch: GuestCity[] = await res.json();
          if (!signal.aborted) setCityHistory(prev => prev.concat(batch));
        }
      } catch {
        // The live list still provides local history when the lookup is unavailable.
      }
    }, 300);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [isAdmin, tab, missingGuests, guestItems]);

  const displayDreams = useMemo(() => {
    const history = [...guestItems, ...cityHistory].filter(d => !d.deleted && d.city?.trim())
      .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
    return filtered.map(d => withLastKnownCity(d, history));
  }, [filtered, guestItems, cityHistory]);

  async function hideFromShared(d: DreamAdmin) {
    if (!isAdmin) return;
    if (isGuestRow(d)) {
      // guest share lives at shared_dreams/guest_{guestId}_{textHash} (share-guest route)
      const docs = guestSharedDocsFor(d);
      if (!docs.length) return;
      if (!confirm("Hide this dream from Shared?")) return;
      await Promise.all(docs.map((x) => deleteDoc(doc(firestore, "shared_dreams", x.id))));
      return;
    }
    if (!confirm("Hide this dream from Shared?")) return;

    // 1) убрать флаг в оригинале
    if (d.userId && sourceDocId(d)) {
      const ref = doc(firestore, "users", d.userId, sourceCollection(d), sourceDocId(d));
      await updateDoc(ref, { shared: false, sharedAtMs: null });
    }

    // 2) удалить из shared_dreams
    const sharedDocId = sharedDocIdFor(d, onlyShared);
    await deleteDoc(doc(firestore, "shared_dreams", sharedDocId));
  }

  async function softDelete(d: DreamAdmin) {
    if (!isAdmin) return;
    if (!confirm("Soft delete this dream?")) return;

    if (isGuestRow(d)) {
      await updateDoc(doc(firestore, "guest_dreams", d.id), {
        deleted: true,
        deletedAtMs: Date.now(),
        deletedBy: "admin",
      });
      const sharedDocs = guestSharedDocsFor(d);
      if (sharedDocs.length) {
        await Promise.all(sharedDocs.map((x) => deleteDoc(doc(firestore, "shared_dreams", x.id))));
      }
      return;
    }

    const ref = doc(firestore, "users", d.userId, sourceCollection(d), sourceDocId(d));

    await updateDoc(ref, {
      deleted: true,
      deletedAtMs: Date.now(),
      deletedBy: "admin",
      shared: false,
      sharedAtMs: null,
    });

    await deleteDoc(doc(firestore, "shared_dreams", sharedDocIdFor(d, onlyShared)));
  }

  async function hardDelete(d: DreamAdmin) {
    if (!isAdmin) return;
    if (!confirm("HARD DELETE? Permanently remove document?")) return;

    if (isGuestRow(d)) {
      // note: city_emoji_stats counters are not decremented (same as for user dreams)
      await deleteDoc(doc(firestore, "guest_dreams", d.id));
      const sharedDocs = guestSharedDocsFor(d);
      if (sharedDocs.length) {
        await Promise.all(sharedDocs.map((x) => deleteDoc(doc(firestore, "shared_dreams", x.id))));
      }
      return;
    }

    const ref = doc(firestore, "users", d.userId, sourceCollection(d), sourceDocId(d));

    await deleteDoc(ref);
    await deleteDoc(doc(firestore, "shared_dreams", sharedDocIdFor(d, onlyShared)));
  }

  // ---- Pin city (admin) ----
  // For journal dreams that never got a city: item → user's profile city →
  // the user's other dreams; the server also counts it on the map.
  const [cityPin, setCityPin] = useState<Record<string, { loading?: boolean; msg?: string | null; ok?: boolean }>>({});

  async function pinCity(d: DreamAdmin) {
    if (!isAdmin || isGuestRow(d)) return;
    const key = `${d.userId}_${d.id}`;
    setCityPin((p) => ({ ...p, [key]: { loading: true, msg: null } }));
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch("/api/admin/dreams/pin-city", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          target: { uid: d.userId, itemId: sourceDocId(d), sourceType: d.sourceType === "story" ? "story" : "dream" },
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.ok) throw new Error(json?.error ?? `HTTP ${res.status}`);
      const c = json.city as { cityId: string; city: string; country: string; admin1: string; citySource: string } | null;
      if (c) {
        const patch = { cityId: c.cityId, city: c.city, country: c.country, admin1: c.admin1, citySource: c.citySource };
        setDreamSearchRes((prev) =>
          prev ? { ...prev, matches: prev.matches.map((m) => (`${m.userId}_${m.id}` === key ? { ...m, ...patch } : m)) } : prev
        );
        setCityPin((p) => ({
          ...p,
          [key]: { ok: true, msg: `City pinned: ${fmtUserCity(c.city, c.country, c.admin1)}` },
        }));
      } else {
        setCityPin((p) => ({ ...p, [key]: { ok: false, msg: "No city known for this user" } }));
      }
    } catch (e: any) {
      setCityPin((p) => ({ ...p, [key]: { ok: false, msg: e?.message ?? "Pin city failed" } }));
    }
  }

  // ---- Regenerate emojis (admin) ----
  // Preview from the AI picker, then apply everywhere the dream's emojis live
  // (journal doc, shared_dreams, linked guest snapshot, user/city counters).
  type EmojiRegenState = {
    loading?: boolean;
    applying?: boolean;
    proposed?: Array<{ native: string; id?: string; name?: string }>;
    model?: string | null;
    error?: string | null;
    applied?: boolean;
    /** City outcome of the apply for items that had never reached the map. */
    cityMsg?: string | null;
  };
  const [emojiRegen, setEmojiRegen] = useState<Record<string, EmojiRegenState>>({});

  function regenKey(d: DreamAdmin) {
    return `${d.userId}_${d.id}`;
  }

  function regenTarget(d: DreamAdmin) {
    if (isGuestRow(d)) return { kind: "guest", guestDreamId: d.id };
    return {
      kind: "user",
      uid: d.userId,
      itemId: sourceDocId(d),
      sourceType: d.sourceType === "story" ? "story" : "dream",
    };
  }

  function patchRegen(key: string, patch: EmojiRegenState) {
    setEmojiRegen((prev) => ({ ...prev, [key]: { ...(prev[key] ?? {}), ...patch } }));
  }

  async function regenerateEmojis(d: DreamAdmin) {
    if (!isAdmin) return;
    const key = regenKey(d);
    patchRegen(key, { loading: true, error: null, proposed: undefined, applied: false });
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch("/api/admin/dreams/emojis", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "preview", target: regenTarget(d) }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.ok) throw new Error(json?.error ?? `HTTP ${res.status}`);
      patchRegen(key, { loading: false, proposed: json.emojis ?? [], model: json.model ?? null });
    } catch (e: any) {
      patchRegen(key, { loading: false, error: e?.message ?? "Regenerate failed" });
    }
  }

  async function applyRegeneratedEmojis(d: DreamAdmin) {
    if (!isAdmin) return;
    const key = regenKey(d);
    const proposed = emojiRegen[key]?.proposed ?? [];
    if (!proposed.length) return;
    if (!confirm(`Replace emojis with ${proposed.map((e) => e.native).join(" ")} everywhere (journal, shared, map)?`)) return;
    patchRegen(key, { applying: true, error: null });
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch("/api/admin/dreams/emojis", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "apply",
          target: regenTarget(d),
          emojis: proposed.map((e) => e.native),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.ok) throw new Error(json?.error ?? `HTTP ${res.status}`);
      const applied = (json.emojis ?? proposed) as DreamAdmin["emojis"];
      // Live lists refresh via onSnapshot; server search results are patched here.
      const city = json.city as
        | { cityId: string; city: string; country: string; admin1: string; citySource: string }
        | null
        | undefined;
      const cityPatch = city
        ? { cityId: city.cityId, city: city.city, country: city.country, admin1: city.admin1, citySource: city.citySource }
        : {};
      setDreamSearchRes((prev) =>
        prev
          ? {
              ...prev,
              matches: prev.matches.map((m) => (regenKey(m) === key ? { ...m, emojis: applied, ...cityPatch } : m)),
            }
          : prev
      );
      const cityMsg = city
        ? `City pinned: ${fmtUserCity(city.city, city.country, city.admin1)} (${city.citySource}).`
        : json.cityNote === "no_city"
          ? "No city known for this user (no IP city on the profile, no other dream with a city) — left off the map."
          : null;
      patchRegen(key, { applying: false, applied: true, proposed: undefined, cityMsg });
    } catch (e: any) {
      patchRegen(key, { applying: false, error: e?.message ?? "Apply failed" });
    }
  }

  async function saveHints() {
    if (!isAdmin) return;

    setHintsErr(null);

    let obj: any;
    try {
      obj = JSON.parse(hintsJson || "{}");
    } catch {
      setHintsErr("Invalid JSON");
      return;
    }

    if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
      setHintsErr('Config must be a JSON object, e.g. { "floor": "ground" }');
      return;
    }

    const cleaned: Record<string, string> = {};
    for (const [k, v] of Object.entries(obj)) {
      const kk = String(k ?? "").toLowerCase().trim();
      const vv = String(v ?? "").toLowerCase().trim();
      if (!kk || !vv) continue;
      cleaned[kk] = vv;
    }

    setHintsSaving(true);
    try {
      const db = getDatabase();
      await rtdbSet(rtdbRef(db, hintsPath), cleaned);
    } catch (e: any) {
      setHintsErr(e?.message ?? "Failed to save");
    } finally {
      setHintsSaving(false);
    }
  }

  // ---- EMOJIS TAB logic ----
  const [emojiRows, setEmojiRows] = useState<any[]>([]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!emojiReady) return;
      const q = norm(emojiQuery);
      if (!q) {
        setEmojiRows([]);
        return;
      }

      try {
        // @ts-ignore
        const res = await (SearchIndex as any).search(q);
        if (cancelled) return;

        const rows = (res ?? []).filter(Boolean).slice(0, emojiLimit);
        setEmojiRows(rows);
      } catch (e) {
        console.warn("emoji search failed", e);
        if (!cancelled) setEmojiRows([]);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [emojiQuery, emojiLimit, emojiReady]);

  function effectiveName(id?: string, libName?: string) {
    if (!id) return libName || "";
    return overridesRef.current?.[id]?.name || libName || "";
  }

  function effectiveKeywords(id?: string, libKeywords?: string[]) {
    if (!id) return libKeywords ?? [];
    const ov = overridesRef.current?.[id];
    if (ov?.keywords?.length) return ov.keywords;
    return libKeywords ?? [];
  }

  function setOverrideField(id: string, patch: EmojiOverride) {
    setOverrides((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? {}),
        ...patch,
      },
    }));
  }

  async function saveOverride(id: string) {
    if (!isAdmin) return;

    setEmojiSaveErr(null);
    setEmojiSavingId(id);

    try {
      const cur = overridesRef.current?.[id] ?? overrides[id] ?? {};

      const name = String(cur.name ?? "").trim();
      const iconKey = String(cur.iconKey ?? "").trim().toLowerCase();

      const kws = uniq(Array.isArray(cur.keywords) ? cur.keywords : []).slice(0, 50);

      const empty = !name && !iconKey && kws.length === 0;

      const value: any = empty
        ? null
        : {
            name: name || null,
            keywords: kws,
            iconKey: iconKey || null,
          };

      const db = getDatabase();
      await rtdbSet(rtdbRef(db, `${overridesPath}/${id}`), value);

      setOverrides((prev) => {
        const next = { ...prev };
        if (value === null) delete next[id];
        else {
          next[id] = {
            name: value.name ?? "",
            keywords: Array.isArray(value.keywords) ? value.keywords : [],
            iconKey: value.iconKey ?? "",
          };
        }
        overridesRef.current = next;
        return next;
      });
    } catch (e: any) {
      setEmojiSaveErr(e?.message ?? "Failed to save override");
    } finally {
      setEmojiSavingId(null);
    }
  }

  function copy(text: string) {
    try {
      navigator.clipboard?.writeText(text);
    } catch {}
  }

  // ---------------------------
  // USERS TAB: load aggregated rows
  // ---------------------------
async function loadUsers() {
  if (!isAdmin) return;

  setUsersErr(null);
  setUsersLoading(true);

  const localAbort = { aborted: false };
  usersAbortRef.current = localAbort;

  try {
    const usersQ = fbQuery(collection(firestore, "users"), fbLimit(usersLimit));
    const usersSnap = await getDocs(usersQ);

    const base = usersSnap.docs.map((d) => {
      const data = d.data() as any;
      return {
        uid: d.id,
        email: bestEmailFromUserDoc(data),
        // Firestore fallback (synced from Auth on login)
        lastLoginAtMs:
          toMs(data?.authLastSignInTime) ?? toMs(data?.lastLoginAt) ?? null,
        city: String(data?.currentCity ?? "").trim(),
        country: String(data?.currentCountry ?? "").trim(),
        admin1: String(data?.currentAdmin1 ?? "").trim(),
        cityId: String(data?.currentCityId ?? "").trim(),
      };
    });

    // Prefer authoritative lastSignIn from Firebase Auth
    let authMeta: Record<
      string,
      { lastSignInAtMs: number | null; email: string | null }
    > = {};
    try {
      const token = await user?.getIdToken();
      if (token && base.length) {
        const res = await fetch("/api/admin/users/auth-meta", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ uids: base.map((x) => x.uid) }),
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json?.users && typeof json.users === "object") {
          authMeta = json.users;
        }
      }
    } catch (e) {
      console.warn("auth-meta fetch failed, using Firestore last login", e);
    }

    if (localAbort.aborted) throw new Error("aborted");

    const rows = await mapLimit(base, 8, async (u) => {
      if (localAbort.aborted) throw new Error("aborted");

      const meta = authMeta[u.uid];
      const lastLoginAtMs = meta?.lastSignInAtMs ?? u.lastLoginAtMs ?? null;
      const email = (meta?.email || u.email || "—").trim() || "—";

      // 1) count dreams
      const dreamsRef = collection(firestore, "users", u.uid, "dreams");
      const dreamsCountSnap = await getCountFromServer(dreamsRef);
      const dreamsCount = dreamsCountSnap.data().count ?? 0;

      // 2) count shared dreams (by ownerUid)
      const sharedQ = fbQuery(
        collection(firestore, "shared_dreams"),
        where("ownerUid", "==", u.uid),
      );
      const sharedCountSnap = await getCountFromServer(sharedQ as any);
      const sharedCount = sharedCountSnap.data().count ?? 0;
      const liveSharedCount = await getCountFromServer(
        fbQuery(collection(firestore, "shared_dreams"), where("ownerUid", "==", u.uid), where("deleted", "==", false)),
      )
        .then((snap) => snap.data().count ?? 0)
        .catch(() => sharedCount);

      // 3) most frequent icons (emoji symbols)
      const iconsMap = new Map<string, number>();

      const dreamsSampleQ = fbQuery(
        collection(firestore, "users", u.uid, "dreams"),
        fbOrderBy("createdAtMs", "desc"),
        fbLimit(Math.max(1, iconsSamplePerUser)),
      );
      const dreamsSampleSnap = await getDocs(dreamsSampleQ);

      dreamsSampleSnap.docs.forEach((dd) => {
        const data = dd.data() as any;
        const emojis = Array.isArray(data?.emojis) ? data.emojis : [];

        for (const e of emojis) {
          const native = String(e?.native ?? "").trim();
          const id = String(e?.id ?? "").trim();

          const resolved = native || (id ? emojiNativeByIdRef.current?.[id] : "") || "";
          if (!resolved) continue;

          iconsMap.set(resolved, (iconsMap.get(resolved) ?? 0) + 1);
        }
      });

      const topIcons = Array.from(iconsMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([k]) => k);

      // 4) RTDB analytics
      const [upgradeVisits, packClicks] = await Promise.all([
        readRtdbNum(`analytics/dreamly_upgrade/${u.uid}/visits`),
        readRtdbNum(`analytics/dreamly_upgrade/${u.uid}/packClicks`),
      ]);

      const row: UserRow = {
        uid: u.uid,
        email,
        lastLoginAtMs,
        city: fmtUserCity(u.city, u.country, u.admin1),
        cityId: u.cityId,
        dreamsCount,
        sharedCount,
        liveSharedCount,
        upgradeVisits,
        packClicks,
        topIcons,
      };

      return row;
    });

    // newest last login first
    rows.sort((a, b) => (b.lastLoginAtMs ?? 0) - (a.lastLoginAtMs ?? 0));

    if (!localAbort.aborted) setUsersRows(rows);
  } catch (e: any) {
    if (String(e?.message ?? "") !== "aborted") {
      setUsersErr(e?.message ?? "Failed to load users");
    }
  } finally {
    if (!localAbort.aborted) setUsersLoading(false);
  }
}
  useEffect(() => {
    if (!user || !isAdmin) return;
    if (tab !== "USERS") return;

    loadUsers();

    return () => {
      usersAbortRef.current.aborted = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, user?.uid, isAdmin, usersLimit, iconsSamplePerUser]);

  const usersFiltered = useMemo(() => {
    const q = norm(usersSearch);
    const list = !q
      ? usersRows
      : usersRows.filter((r) => {
          const hay =
            `${r.uid} ${r.email} ${r.city} ${r.cityId} ${r.topIcons.join(" ")}`.toLowerCase();
          return hay.includes(q);
        });

    // keep newest last login first (also after search)
    return [...list].sort(
      (a, b) => (b.lastLoginAtMs ?? 0) - (a.lastLoginAtMs ?? 0)
    );
  }, [usersRows, usersSearch]);

  if (!loading && !user) {
    return (
      <main className="px-6 py-10 max-w-5xl mx-auto">
        <h1 className={`text-3xl font-semibold ${titleText}`}>Admin dashboard</h1>
        <p className={`mt-3 ${mutedText}`}>Not signed in.</p>
      </main>
    );
  }

  if (!loading && user && !isAdmin) {
    return (
      <main className="px-6 py-10 max-w-5xl mx-auto">
        <h1 className={`text-3xl font-semibold ${titleText}`}>Admin dashboard</h1>
        <p className={`mt-3 ${mutedText}`}>Access denied.</p>
      </main>
    );
  }

  return (
    <main className={`px-6 py-10 mx-auto ${tab === "CHARTS" || tab === "VIDEO_LIBRARY" || tab === "IMAGE_LIBRARY" || tab === "SOCIAL_MAP" ? "max-w-6xl" : "max-w-5xl"}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className={`text-3xl font-semibold ${titleText}`}>Admin dashboard</h1>
          <div className={`mt-2 text-sm ${mutedText}`}>
            {tab === "CHARTS" ? (
              <>{charts.subtitle}</>
            ) : tab === "DREAMS" ? (
              <>
                All dreams (collectionGroup: <span className="font-mono">dreams</span> + guest pins:{" "}
                <span className="font-mono">guest_dreams</span>)
              </>
            ) : tab === "TAROT" ? (
              <>{tarot.preview}</>
            ) : tab === "EMOJIS" ? (
              <>
                Emoji overrides (RTDB: <span className="font-mono">{overridesPath}</span>)
              </>
            ) : tab === "CONFIG" ? (
              <>
                Realtime config (RTDB: <span className="font-mono">{hintsPath}</span>)
              </>
            ) : tab === "QUERIES" ? (
              <>
                Search logs (Firestore:{" "}
                <span className="font-mono">dictionary_search_queries</span> +{" "}
                <span className="font-mono">quick_symbol_queries</span>)
              </>
            ) : tab === "SYMBOL_CLICKS" ? (
              <>
                Symbol icon clicks (Firestore:{" "}
                <span className="font-mono">dictionary_symbol_clicks</span> +{" "}
                <span className="font-mono">dictionary_symbol_clicks_daily</span>)
              </>
            ) : tab === "EMOJI_DICTIONARY" ? (
              <>{emojiCopy.help}</>
            ) : tab === "GSC" ? (
              <>
                Google Search Console queries (Firestore:{" "}
                <span className="font-mono">gsc_snapshots</span>
                ) · IndexNow для Bing · last day of GSC data, not calendar
              </>
            ) : tab === "DOCS" ? (
              <>Внутренняя документация (Confluence-style)</>
            ) : tab === "GAME" ? (
              <>Dream Kingdoms · кликер + королевства на карте · дизайн-док и rules</>
            ) : tab === "FREE_VIDEOS" ? (
              <>Free Video · English Shorts · stock footage · YouTube package · Telegram</>
            ) : tab === "FREE_MIX_VIDEOS" ? (
              <>Free Mix · alternating Pexels + Pixabay footage · recent-repeat protection</>
            ) : tab === "STOCK_POOL_VIDEOS" ? (
              <>Stock Pool · Pexels + Pixabay + Coverr in one pool · AI picks the best clips for the script</>
            ) : tab === "STOCK_POOL_WIDE_VIDEOS" ? (
              <>YouTube 16:9 · horizontal video from Pexels + Pixabay + Coverr · AI picks the best clips · YouTube only</>
            ) : tab === "VEO_VIDEOS" ? (
              <>Video · Veo 3.1 Lite · four vertical Vertex AI scenes · English Shorts</>
            ) : tab === "VIDEO_LIBRARY" ? (
              <>All Videos · Instagram grid · Free · Veo</>
            ) : tab === "VEO_IMAGES" ? (
              <>Image · Veo · Gemini 3.1 Flash Image · same Vertex project as Veo</>
            ) : tab === "IMAGE_LIBRARY" ? (
              <>All Images · Veo · approx cost after generation</>
            ) : tab === "CONNECTIONS" ? (
              <>Social connections · TikTok · Meta · Threads · YouTube · Pinterest · Tumblr</>
            ) : tab === "SOCIAL_MAP" ? (
              <>Social map · live connection status · publishing path · destination account · remaining work</>
            ) : (
              <>
                Users analytics (Firestore: <span className="font-mono">users/*</span>)
              </>
            )}
          </div>
        </div>

     <div className="flex items-center gap-2">
  {tab === "CONFIG" ? (
    <button
      onClick={saveHints}
      disabled={hintsSaving}
      className={`${pillBase} ${pillSurface} ${pillDisabled}`}
    >
      {hintsSaving ? "Saving…" : "Save"}
    </button>
  ) : null}
</div>
      </div>

      {user && isAdmin ? <MoonClicks user={user} /> : null}

      {/* Tabs */}
      <div className="mt-5 flex w-fit flex-wrap rounded-3xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--card)_70%,transparent)] p-1">
        <button
          type="button"
          onClick={() => setTab("CHARTS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "CHARTS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          {charts.tab}
        </button>
        <button
          onClick={() => setTab("DREAMS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "DREAMS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Dreams
        </button>

        <button type="button" onClick={() => setTab("TAROT")} aria-pressed={tab === "TAROT"}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === "TAROT" ? "bg-[var(--text)] text-[var(--bg)]" : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]"}`}>
          {tarot.tab}
        </button>

        <button
          onClick={() => setTab("EMOJIS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "EMOJIS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Emojis
        </button>

        <button
          onClick={() => setTab("CONFIG")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "CONFIG"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Config
        </button>

        <button
          onClick={() => setTab("USERS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "USERS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Users
        </button>

        <button
          onClick={() => setTab("QUERIES")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "QUERIES"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Queries
        </button>

        <button
          onClick={() => setTab("SYMBOL_CLICKS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "SYMBOL_CLICKS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Icon clicks
        </button>

        <button
          type="button"
          onClick={() => setTab("EMOJI_DICTIONARY")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition ${tab === "EMOJI_DICTIONARY" ? "bg-[var(--text)] text-[var(--bg)]" : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]"}`}
        >
          {emojiCopy.tab}
        </button>

        <button
          onClick={() => setTab("GSC")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "GSC"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Search Console
        </button>

        <button onClick={() => setTab("SEO_OPPORTUNITIES")} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === "SEO_OPPORTUNITIES" ? "bg-[var(--text)] text-[var(--bg)]" : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]"}`}>🚀 SEO Возможности</button>
        <button
          onClick={() => setTab("DOCS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "DOCS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Docs
        </button>

        <button
          onClick={() => setTab("GAME")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "GAME"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Game
        </button>

        <button
          onClick={() => setTab("FREE_VIDEOS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "FREE_VIDEOS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Free Video
        </button>

        <button
          onClick={() => setTab("FREE_MIX_VIDEOS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "FREE_MIX_VIDEOS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Free Mix
        </button>

        <button
          onClick={() => setTab("STOCK_POOL_VIDEOS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "STOCK_POOL_VIDEOS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Stock Pool
        </button>

        <button
          onClick={() => setTab("STOCK_POOL_WIDE_VIDEOS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "STOCK_POOL_WIDE_VIDEOS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          YouTube 16:9
        </button>

        <button
          onClick={() => setTab("VEO_VIDEOS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "VEO_VIDEOS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Video · Veo
        </button>

        <button
          onClick={() => setTab("VIDEO_LIBRARY")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "VIDEO_LIBRARY"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          All Videos
        </button>

        <button
          onClick={() => setTab("VEO_IMAGES")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "VEO_IMAGES"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Image · Veo
        </button>

        <button
          onClick={() => setTab("IMAGE_LIBRARY")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "IMAGE_LIBRARY"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          All Images
        </button>

        <button
          onClick={() => setTab("CONNECTIONS")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "CONNECTIONS"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Connections
        </button>

        <button
          onClick={() => setTab("SOCIAL_MAP")}
          className={[
            "px-4 py-2 rounded-full text-sm font-semibold transition",
            tab === "SOCIAL_MAP"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)]",
          ].join(" ")}
        >
          Social Map
        </button>
      </div>

      {tab === "CHARTS" && user && isAdmin ? <MetricCharts user={user} /> : null}

      {/* DREAMS TAB */}
      {tab === "DREAMS" && (
        <DreamsTabs isAdmin={isAdmin}>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={() => setOnlyShared((v) => !v)} className={`${pillBase} ${pillSurface}`}>
              {onlyShared ? "Only Shared: ON" : "Only Shared: OFF"}
            </button>

            <button onClick={() => setShowDeleted((v) => !v)} className={`${pillBase} ${pillSurface}`}>
              {showDeleted ? "Show Deleted: ON" : "Show Deleted: OFF"}
            </button>

            <button
              onClick={() => setPageSize((s) => (s === 50 ? 100 : 50))}
              className={`${pillBase} ${pillSurface}`}
            >
              Page size: {pageSize}
            </button>

            <button
              onClick={downloadDreamsCsv}
              disabled={csvLoading}
              className={`${pillBase} ${pillSurface} ${pillDisabled}`}
              title="All dreams + guest dreams from the last 7 days (deleted included)"
            >
              {csvLoading ? "Preparing CSV…" : "Download CSV (7 days)"}
            </button>
            {csvErr ? <span className="text-sm text-red-500">{csvErr}</span> : null}
          </div>

          <div className="mt-4">
            <input
              value={dreamSearch}
              onChange={(e) => setDreamSearch(e.target.value)}
              placeholder="Search: paste an emoji (🚢) or type text / uid / id / city"
              className="w-full h-11 px-4 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--border)]"
            />
            {dreamSearchQ ? (
              <div className={`mt-2 text-xs ${mutedText} flex flex-wrap gap-x-3 gap-y-1`}>
                {dreamSearchLoading ? (
                  <span>Scanning all dreams + stories…</span>
                ) : dreamSearchRes ? (
                  <>
                    <span>
                      Server search ({dreamSearchRes.mode}): <b>{dreamSearchRes.matches.length}</b> found
                    </span>
                    <span>
                      scanned dreams: {dreamSearchRes.scanned.dreams}, stories: {dreamSearchRes.scanned.stories},
                      guests: {dreamSearchRes.scanned.guests ?? 0}
                      {dreamSearchRes.truncated ? " (truncated)" : ""}
                    </span>
                  </>
                ) : dreamSearchErr ? (
                  <span className="text-red-500">Server search failed: {dreamSearchErr}</span>
                ) : (
                  <span>Filtering the loaded page only.</span>
                )}
                <button onClick={() => setDreamSearch("")} className="underline">
                  clear
                </button>
              </div>
            ) : null}

            {dreamSearchRes?.mode === "emoji" ? (
              <div className={`${card} mt-3 p-3 text-xs`}>
                <div className={`font-semibold ${titleText}`}>
                  {dreamSearchRes.tokens.join(" ")} on the map (city_emoji_stats)
                </div>
                {dreamSearchRes.mapCities.length ? (
                  <ul className={`mt-1 space-y-0.5 ${mutedText}`}>
                    {dreamSearchRes.mapCities.slice(0, 30).map((c) => (
                      <li key={c.cityId} title={c.cityId}>
                        {[c.city, c.admin1, c.country].filter(Boolean).join(", ") || c.cityId}
                        {" — "}dreams: <b>{c.dreams}</b>, stories: <b>{c.stories}</b>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className={`mt-1 ${mutedText}`}>Not counted in any city.</div>
                )}
                <div className={`mt-2 ${mutedText}`}>
                  Guest dreams (homepage Ask without sign-in) appear here as <b>guest</b> rows
                  from guest_dreams. Pins made before that collection existed only incremented
                  the city counter and have no row. Counters are not decremented when a dream
                  is deleted.
                </div>
              </div>
            ) : null}
          </div>

          {err ? (
            <div className={`${card} mt-6 p-4`}>
              <div className={`font-semibold ${titleText}`}>Error</div>
              <div className={`mt-2 text-sm ${mutedText}`}>{err}</div>
            </div>
          ) : null}
          {guestErr ? (
            <div className={`${card} mt-6 p-4`}>
              <div className={`font-semibold ${titleText}`}>guest_dreams error</div>
              <div className={`mt-2 text-sm ${mutedText}`}>
                {guestErr} — deploy firestore.rules (./deploy-firestore-rules.sh) if this is a
                permission error.
              </div>
            </div>
          ) : null}

          <div className="mt-6 space-y-3">
            {displayDreams.map((d) => (
              <div key={`${d.userId}_${d.id}`} className={`${card} p-4`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className={`mt-1 text-xs ${mutedText} flex flex-wrap gap-x-3 gap-y-1`}>
                      <DreamPlatformBadge platform={d.platform ?? d.guestOrigin?.platform} locale={locale} />
                      <span>
                        user: <span className="font-mono">{d.userId}</span>
                      </span>
                      <span>
                        id: <span className="font-mono">{d.id}</span>
                      </span>
                      {d.sourceType === "story" ? (
                        <span className="px-1.5 rounded bg-[rgba(127,127,127,0.18)] font-semibold">story</span>
                      ) : null}
                      {isGuestRow(d) ? (
                        <span className="px-1.5 rounded bg-[rgba(234,179,8,0.25)] font-semibold">guest</span>
                      ) : null}
                      {d.guestOrigin ? (
                        <span
                          className="px-1.5 rounded bg-[rgba(234,179,8,0.25)] font-semibold"
                          title={`guest row ${d.guestOrigin.id}`}
                        >
                          from guest {d.guestOrigin.guestId?.slice(0, 8)}
                        </span>
                      ) : null}
                      {d.shared ? (
                        <span className="px-1.5 rounded bg-[rgba(16,185,129,0.22)] font-semibold">in feed</span>
                      ) : null}
                      {d.deleted ? (
                        <span className="px-1.5 rounded bg-[rgba(239,68,68,0.25)] font-semibold">deleted</span>
                      ) : null}
                      {dreamCityLabel(d) ? (
                        <span title={d.cityId ?? ""}>
                          city: <b>{dreamCityLabel(d)}</b>
                          {d.citySource ? ` (${d.citySource})` : ""}
                        </span>
                      ) : null}
                    </div>

                    {d.shared ? (
                      <DreamTranslationsInfo
                        sharedDreamId={sharedDocIdFor(d, onlyShared)}
                        // users/*/dreams rows don't carry the shared doc — the
                        // component fetches it lazily when this is undefined
                        translatedLangs={onlyShared ? d.translatedLangs : undefined}
                        translationCount={onlyShared ? d.translationCount : undefined}
                        legacyTranslations={onlyShared ? d.legacyTranslations : undefined}
                        mutedText={mutedText}
                      />
                    ) : null}

                    {d.emojis?.length ? (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {d.emojis.slice(0, 12).map((e, i) => (
                          <span
                            key={`${d.id}_e_${i}`}
                            className="text-xs px-2 py-1 rounded-full border border-[var(--border)] bg-[rgba(127,127,127,0.10)]"
                            title={e.name ?? e.id ?? ""}
                          >
                            {e.native ? e.native : e.name ?? e.id ?? "?"}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    {(() => {
                      const st = emojiRegen[regenKey(d)];
                      if (!st || (!st.loading && !st.proposed && !st.error && !st.applied)) return null;
                      return (
                        <div className={`mt-2 text-xs ${mutedText} flex flex-wrap items-center gap-2`}>
                          {st.loading ? <span>Picking emojis…</span> : null}
                          {st.error ? <span className="text-red-400">{st.error}</span> : null}
                          {st.applied ? <span className="text-emerald-400">Emojis replaced everywhere.</span> : null}
                          {st.applied && st.cityMsg ? <span className="text-amber-300">{st.cityMsg}</span> : null}
                          {st.proposed?.length ? (
                            <>
                              <span>
                                new{st.model ? ` (${st.model})` : ""}:
                              </span>
                              {st.proposed.map((e, i) => (
                                <span
                                  key={`${d.id}_p_${i}`}
                                  className="text-sm px-2 py-1 rounded-full border border-emerald-500/60 bg-emerald-500/10"
                                  title={e.name ?? e.id ?? ""}
                                >
                                  {e.native}
                                </span>
                              ))}
                              <button
                                onClick={() => applyRegeneratedEmojis(d)}
                                disabled={!!st.applying}
                                className="h-8 px-3 rounded-full font-semibold border border-transparent bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50"
                              >
                                {st.applying ? "Applying…" : "Apply everywhere"}
                              </button>
                              <button
                                onClick={() => patchRegen(regenKey(d), { proposed: undefined })}
                                disabled={!!st.applying}
                                className={`h-8 px-3 rounded-full font-semibold border ${pillSurface} disabled:opacity-50`}
                              >
                                Cancel
                              </button>
                            </>
                          ) : null}
                        </div>
                      );
                    })()}

                    {d.text ? (
                      <div className={`mt-3 text-sm ${mutedText} whitespace-pre-wrap break-words`}>
                        {d.text}
                      </div>
                    ) : null}

                    {d.analysis || d.guestOrigin?.analysis ? (
                      <details className={`mt-2 text-xs ${mutedText}`}>
                        <summary className="cursor-pointer">
                          AI analysis
                          {(d.analysisLens ?? d.guestOrigin?.analysisLens) ? ` · ${d.analysisLens ?? d.guestOrigin?.analysisLens}` : ""}
                        </summary>
                        <div className="mt-1 whitespace-pre-wrap break-words">{d.analysis || d.guestOrigin?.analysis}</div>
                      </details>
                    ) : !onlyShared ? (
                      <div className={`mt-2 text-xs ${mutedText} opacity-70`}>no AI analysis saved</div>
                    ) : null}

                    {(() => {
                      const ev = dreamEvents(d);
                      if (!ev.length) return null;
                      return (
                        <div className={`mt-3 border-t border-[var(--border)] pt-2 text-xs ${mutedText} space-y-0.5`}>
                          {ev.map((e, i) => (
                            <div key={`${d.id}_ev_${i}`} className="flex gap-3">
                              <span className="font-mono shrink-0 opacity-80">{safeDate(e.atMs)}</span>
                              <span className="break-words">{e.label}</span>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>

                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={() => regenerateEmojis(d)}
                      disabled={!d.text || !!emojiRegen[regenKey(d)]?.loading || !!emojiRegen[regenKey(d)]?.applying}
                      className={`${pillBase} ${pillSurface} ${pillDisabled}`}
                      title="Ask the AI picker for new emojis, then apply them to the journal, shared feed and map"
                    >
                      {emojiRegen[regenKey(d)]?.loading ? "Picking…" : "Regenerate emojis"}
                    </button>

                    {!isGuestRow(d) && !dreamCityLabel(d) ? (
                      <>
                        <button
                          onClick={() => pinCity(d)}
                          disabled={!!cityPin[`${d.userId}_${d.id}`]?.loading}
                          className={`${pillBase} ${pillSurface} ${pillDisabled}`}
                          title="Give this dream the user's city (profile city or another dream's) and count it on the map"
                        >
                          {cityPin[`${d.userId}_${d.id}`]?.loading ? "Pinning…" : "Pin city"}
                        </button>
                      </>
                    ) : null}
                    {cityPin[`${d.userId}_${d.id}`]?.msg ? (
                      <div
                        className={`max-w-[220px] text-xs ${
                          cityPin[`${d.userId}_${d.id}`]?.ok ? "text-emerald-400" : "text-amber-300"
                        }`}
                      >
                        {cityPin[`${d.userId}_${d.id}`]?.msg}
                      </div>
                    ) : null}

                    <button
                      onClick={() => hideFromShared(d)}
                      disabled={!d.shared}
                      className={`${pillBase} ${pillSurface} ${pillDisabled}`}
                    >
                      Hide from Shared
                    </button>

                    <button onClick={() => softDelete(d)} className={`${pillBase} ${pillSurface}`}>
                      Soft delete
                    </button>

                    <button
                      onClick={() => hardDelete(d)}
                      className={`${pillBase} bg-red-600 text-white border-transparent hover:bg-red-500`}
                    >
                      Hard delete
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {!filtered.length ? (
              <div className={`${card} p-6 text-center`}>
                <div className={`text-sm ${mutedText}`}>
                  {dreamSearchQ
                    ? dreamSearchLoading
                      ? "Searching…"
                      : "No dreams or stories match this search."
                    : "No dreams found for current filters."}
                </div>
              </div>
            ) : null}
          </div>

          {!dreamSearchQ ? (
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setPageSize((s) => Math.min(300, s + 50))}
                className={`${pillBase} ${pillSurface}`}
              >
                Load more
              </button>
            </div>
          ) : null}
        </DreamsTabs>
      )}

      {/* EMOJIS TAB */}
      {tab === "EMOJIS" && (
        <div className="mt-6 space-y-4">
          <div className={`${card} p-4`}>
            <div className={`font-semibold ${titleText}`}>Emoji library</div>
            <div className={`mt-1 text-sm ${mutedText}`}>
              Search by id, name, keyword, or the emoji itself. Override name/keywords (and iconKey)
              to control what the AI picks next time.
            </div>

            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <input
                value={emojiQuery}
                onChange={(e) => setEmojiQuery(e.target.value)}
                placeholder='Try: "umbrella" or "glass" or "mag"'
                className="flex-1 min-w-[240px] rounded-2xl px-4 py-3 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] outline-none"
              />

              <button
                onClick={() => setEmojiLimit((n) => (n === 60 ? 150 : 60))}
                className={`${pillBase} ${pillSurface}`}
              >
                Limit: {emojiLimit}
              </button>

              <div className={`text-sm ${mutedText}`}>
                {emojiReady ? `${emojiRows.length} results` : "Loading emoji index…"}
              </div>
            </div>

            {emojiSaveErr ? (
              <div className="mt-3 text-sm text-red-200 bg-red-600/15 border border-red-500/30 rounded-xl px-4 py-3">
                {emojiSaveErr}
              </div>
            ) : null}
          </div>

          {emojiQuery.trim() && (
            <div className={`${card} overflow-hidden`}>
              {emojiRows.map((r, idx) => {
                const id = String(r?.id ?? "");
                const libName = String(r?.name ?? "");
                const libKeywords: string[] = Array.isArray(r?.keywords) ? r.keywords : [];
                const native = toNative(r);

                const ov = overrides[id] ?? {};
                const ovName = String(ov.name ?? "");
                const ovKeywords = Array.isArray(ov.keywords) ? ov.keywords.join(", ") : "";
                const ovIconKey = String(ov.iconKey ?? "");

                const effName = effectiveName(id, libName);
                const effKeywords = effectiveKeywords(id, libKeywords);

                return (
                  <div
                    key={`${id}_${idx}`}
                    className="p-4 border-b border-[var(--border)] last:border-b-0"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl leading-none">{native}</div>
                          <div className="min-w-0">
                            <div className={`font-semibold ${titleText} truncate`}>
                              {effName || libName || id}
                            </div>
                            <div className={`text-xs ${mutedText} flex flex-wrap gap-x-3 gap-y-1`}>
                              <span className="font-mono">{id}</span>
                              {libName ? <span>lib: {libName}</span> : null}
                              {effKeywords?.length ? (
                                <span>
                                  keywords: {effKeywords.slice(0, 10).join(", ")}
                                  {effKeywords.length > 10 ? "…" : ""}
                                </span>
                              ) : null}
                              {ovIconKey ? (
                                <span>
                                  iconKey: <span className="font-mono">{ovIconKey}</span>
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 grid gap-2 sm:grid-cols-3">
                          <div>
                            <div className={`text-xs ${mutedText} mb-1`}>Override icon key (Dream icons)</div>
                            <input
                              value={ovIconKey}
                              onChange={(e) =>
                                setOverrideField(id, { iconKey: e.target.value.trim().toLowerCase() })
                              }
                              placeholder='e.g. "bell"'
                              className="w-full rounded-xl px-3 py-2 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] outline-none"
                            />
                          </div>

                          <div>
                            <div className={`text-xs ${mutedText} mb-1`}>Override name (optional)</div>
                            <input
                              value={ovName}
                              onChange={(e) => setOverrideField(id, { name: e.target.value })}
                              placeholder="e.g. Beach umbrella"
                              className="w-full rounded-xl px-3 py-2 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] outline-none"
                            />
                          </div>

                          <div>
                            <div className={`text-xs ${mutedText} mb-1`}>Override keywords (comma separated)</div>
                            <input
                              value={ovKeywords}
                              onChange={(e) =>
                                setOverrideField(id, {
                                  keywords: e.target.value
                                    .split(",")
                                    .map((x) => x.trim().toLowerCase())
                                    .filter(Boolean),
                                })
                              }
                              placeholder="e.g. beach, sun, shade, vacation"
                              className="w-full rounded-xl px-3 py-2 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] outline-none"
                            />
                          </div>
                        </div>

                        <div className={`mt-2 text-xs ${mutedText}`}>
                          Tip: to “remove” a wrong emoji from being chosen, delete any relevant keywords
                          (or replace with correct ones). You can also set iconKey if you want to map this
                          emoji concept to your Dream icons dictionary.
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <button onClick={() => copy(id)} className={`${pillBase} ${pillSurface}`}>
                          Copy id
                        </button>

                        <button
                          onClick={() => saveOverride(id)}
                          disabled={emojiSavingId === id}
                          className={`${pillBase} ${pillSurface} ${pillDisabled}`}
                        >
                          {emojiSavingId === id ? "Saving…" : "Save"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {!emojiRows.length ? (
                <div className="p-6 text-center">
                  <div className={`text-sm ${mutedText}`}>No results.</div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      )}

      {/* CONFIG TAB */}
      {tab === "CONFIG" && (
        <div className="mt-6 space-y-4">
          <div className={`${card} p-4`}>
            <div className={`font-semibold ${titleText}`}>Emoji hints (Realtime Database)</div>
            <div className={`mt-1 text-sm ${mutedText}`}>
              Edit mappings like <span className="font-mono">floor → ground</span>.
            </div>

            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className={`text-xs ${mutedText}`}>Path</span>
              <input
                value={hintsPath}
                onChange={(e) => setHintsPath(e.target.value)}
                className="flex-1 min-w-[240px] rounded-xl px-3 py-2 bg-[var(--card)] text-[var(--text)] border border-[var(--border)] outline-none"
              />
              <button
                onClick={saveHints}
                disabled={hintsSaving}
                className={`${pillBase} ${pillSurface} ${pillDisabled}`}
              >
                {hintsSaving ? "Saving…" : "Save"}
              </button>
            </div>

            {hintsErr ? (
              <div className="mt-3 text-sm text-red-200 bg-red-600/15 border border-red-500/30 rounded-xl px-4 py-3">
                {hintsErr}
              </div>
            ) : null}

            <textarea
              value={hintsJson}
              onChange={(e) => setHintsJson(e.target.value)}
              rows={14}
              spellCheck={false}
              className="mt-4 w-full font-mono text-xs rounded-2xl p-4 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] outline-none focus:border-[color-mix(in_srgb,var(--text)_22%,var(--border))]"
            />

            <div className={`mt-3 text-xs ${mutedText}`}>
              Example: <span className="font-mono">{`{ "floor": "ground", "wood": "tree" }`}</span>
            </div>
          </div>
        </div>
      )}

      {/* USERS TAB */}
      {tab === "USERS" && (
        <div className="mt-6 space-y-4">
          <div className={`${card} p-4`}>
            <div className={`font-semibold ${titleText}`}>Users table</div>
            <div className={`mt-1 text-sm ${mutedText}`}>
              uuid, email, dreams count, shared count, top emoji (from last {iconsSamplePerUser} dreams/user).
            </div>

            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <input
                value={usersSearch}
                onChange={(e) => setUsersSearch(e.target.value)}
                placeholder='Search: uid / email / emoji'
                className="flex-1 min-w-[240px] rounded-2xl px-4 py-3 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] outline-none"
              />

              <button
                onClick={() => setUsersLimit((n) => (n === 100 ? 200 : 100))}
                className={`${pillBase} ${pillSurface}`}
              >
                Limit: {usersLimit}
              </button>

              <button
                onClick={() => setIconsSamplePerUser((n) => (n === 200 ? 80 : 200))}
                className={`${pillBase} ${pillSurface}`}
                title="How many latest dreams to scan per user for top emoji"
              >
                Scan: {iconsSamplePerUser}
              </button>

              <button
                onClick={loadUsers}
                disabled={usersLoading}
                className={`${pillBase} ${pillSurface} ${pillDisabled}`}
              >
                {usersLoading ? "Loading…" : "Refresh"}
              </button>

              <div className={`text-sm ${mutedText}`}>
                {usersLoading ? "Computing…" : `${usersFiltered.length} rows`}
                {!usersEmojiReady ? " · emoji loading…" : ""}
              </div>
            </div>

            {usersErr ? (
              <div className="mt-3 text-sm text-red-200 bg-red-600/15 border border-red-500/30 rounded-xl px-4 py-3">
                {usersErr}
              </div>
            ) : null}
          </div>

          <div className={`${card} overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-[var(--border)]">
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">User UUID</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Email</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Last login</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">City</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Dreams</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Shared</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Creature</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Upgrade visits</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Pack clicks</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]">Most frequent icons</th>
                    <th className="p-3 text-xs font-semibold text-[var(--muted)]"></th>
                  </tr>
                </thead>
                <tbody>
                  {usersFiltered.map((r) => (
                    <tr key={r.uid} className="border-b border-[var(--border)] last:border-b-0">
                      <td className="p-3 font-mono text-xs text-[var(--text)]">{r.uid}</td>
                      <td className="p-3 text-[var(--text)]">{r.email || "—"}</td>
                      <td className="p-3 text-[var(--text)] whitespace-nowrap">
                        {fmtLastLogin(r.lastLoginAtMs)}
                      </td>
                      <td
                        className="p-3 text-[var(--text)] max-w-[180px] truncate"
                        title={r.cityId || r.city || undefined}
                      >
                        {r.city || "—"}
                      </td>
                      <td className="p-3 text-[var(--text)]">{r.dreamsCount}</td>
                      <td className="p-3 text-[var(--text)]">{r.sharedCount}</td>
                      <td className="p-3 text-[var(--text)] whitespace-nowrap">
                        {(() => {
                          const b = shareBadgeFor(r.liveSharedCount);
                          return (
                            <span title={`${r.liveSharedCount} live shares (deleted ones don't count)`}>
                              <span className="text-lg leading-none">{b.emoji}</span>{" "}
                              <span className="text-xs">{EN_MESSAGES.shareBadges.names[b.id]}</span>
                            </span>
                          );
                        })()}
                      </td>
                      <td className="p-3 text-[var(--text)]">{r.upgradeVisits}</td>
                      <td className="p-3 text-[var(--text)]">{r.packClicks}</td>
                      <td className="p-3 text-[var(--text)] text-lg leading-none">
                        {fmtTopIcons(r.topIcons)}
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => copy(r.uid)}
                          className="text-xs px-3 py-2 rounded-full border border-[var(--border)] bg-[rgba(127,127,127,0.10)] hover:opacity-90"
                        >
                          Copy uid
                        </button>
                      </td>
                    </tr>
                  ))}

                  {!usersFiltered.length && !usersLoading ? (
                    <tr>
                      <td colSpan={10} className="p-6 text-center">
                        <div className={`text-sm ${mutedText}`}>No users found.</div>
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>

          <div className={`text-xs ${mutedText}`}>
            Примечание: Shared count — из <span className="font-mono">shared_dreams.ownerUid</span>.
            Last login — Firebase Auth <span className="font-mono">lastSignInTime</span>.
            City — Firestore <span className="font-mono">currentCity / currentCountry / currentAdmin1</span>{" "}
            (по IP: Vercel geo headers → fallback ipwho.is). Таблица по last login (новые сверху).
          </div>
        </div>
      )}

      {tab === "QUERIES" && (
        <>
          <DictionarySearchQueries />
          <QuickSymbolQueries />
        </>
      )}

      {tab === "SYMBOL_CLICKS" && <DictionarySymbolClicks />}
      {tab === "TAROT" && <TarotCardsPanel />}
      {tab === "EMOJI_DICTIONARY" && <EmojiDictionaryPanel />}

      {tab === "SEO_OPPORTUNITIES" && <SeoOpportunitiesPanel />}

      {tab === "GSC" && (
        <>
          <IndexNowPanel />
          <GscQueriesPanel />
        </>
      )}

      {/* DOCS TAB — Confluence-style */}
      {tab === "DOCS" && <ProDocs />}

      {tab === "GAME" && user && <GamePlayersPanel />}

      {tab === "GAME" && <DreamKingdomsDoc />}

      {tab === "FREE_VIDEOS" && user && <VideoAdminPanel user={user} />}

      {tab === "FREE_MIX_VIDEOS" && user && <VideoAdminPanel user={user} studio="mixed" />}

      {tab === "STOCK_POOL_VIDEOS" && user && <VideoAdminPanel user={user} studio="pool" />}

      {tab === "STOCK_POOL_WIDE_VIDEOS" && user && <VideoAdminPanel user={user} studio="pool_wide" />}

      {tab === "VEO_VIDEOS" && user && <AiVideoAdminPanel user={user} studio="veo" />}

      {tab === "VIDEO_LIBRARY" && user && <VideoLibraryPanel user={user} />}

      {tab === "VEO_IMAGES" && user && <AiImageAdminPanel user={user} studio="veo" />}

      {tab === "IMAGE_LIBRARY" && user && <ImageLibraryPanel user={user} />}

      {tab === "CONNECTIONS" && user && <VideoLibraryPanel user={user} view="connections" />}

      {tab === "SOCIAL_MAP" && user && <SocialMapPanel user={user} />}
    </main>
  );
}
