"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { trackEvent } from "@/lib/analytics";
import { trackEarthClick } from "@/lib/trackEarthClick";
import { GAME_ENTRY_KEY } from "@/app/components/DreamCatcherFab";
import { readEscapePending, writeEscapePending } from "@/lib/game/escape";
import LocaleLink from "@/lib/i18n/LocaleLink";
import { useMessages } from "@/lib/i18n/LocaleProvider";
import { formatMessage } from "@/lib/i18n/messages";
import { BUILDINGS, shortNumber } from "@/lib/game/buildings";
import BuildingUnlockFlight from "./BuildingUnlockFlight";
import { celebrateBuildingPlacement } from "@/lib/game/buildingPlacementEffect";
import { androidGameRequest } from "./androidGame";
import { CHAPTER1_LAST_TIER, CREATURE_TIERS, chapterOneDone, creatureWeight, nextTier, openTier } from "@/lib/game/creatureTiers";
import {
  MAX_TAPS_PER_SEC,
  PER_TAP_GUEST,
  PER_TAP_SIGNED_IN,
  SYNC_INTERVAL_MS,
  STORAGE_MINUTES,
  buildingStorage,
  nextCost,
} from "@/lib/game/economy";

/**
 * Dream Kingdoms — phase 1.
 * Tap the dream catcher → random creatures fly out (guest 3 / signed-in 5 per tap).
 * The server owns the balance (/api/game/state, /api/game/action): taps are sent in batches,
 * buildings are bought and placed on the map (/api/game/buildings), they fill an 8-hour
 * storage that the player collects. Guest progress moves into the account on sign-in.
 * Rules: Admin → Game (app/app/profile/admin-dashboard/DreamKingdomsDoc.tsx).
 */

export type Creature = { emoji: string; slug: string; name: string; meaning: string; tier: number };

const FLIGHT_MS = 950;
/** Old browser-only save (before the server kept balances) — imported once, then removed. */
const LEGACY_KEY = "dreamly_game_v1";
/** Taps not yet confirmed by the server survive a reload here. */
const PENDING_KEY = "dreamly_game_pending_v2";
/** Read by the floating dream catcher (DreamCatcherFab) to show a dot when storage is full. */
export const HINT_KEY = "dreamly_game_hint";
/** While the page is open, live buildings' production is banked on the server this often. */
const LIVE_COLLECT_MS = 30_000;
/** Set once the player has seen the "How to play" window on this device. */
const RULES_SEEN_KEY = "dreamly_game_rules_seen";

/** Server state of the player (see app/api/game/_lib/player.ts → PlayerState). */
type ServerState = {
  creatures: number;
  lifetime: number;
  caught: Record<string, number>;
  recent: string[];
  placed: Record<string, string>;
  rate: number;
  lastCollectAt: number | null;
  collectedAt: Record<string, number>;
  owned: Record<string, number>;
  storage: { amount: number; full: boolean; by: Record<string, { amount: number; full: boolean }> };
  serverNow: number;
  signedIn: boolean;
  importedLocal: boolean;
  /** Creatures that escaped from analyzed dreams, waiting to be caught on open. */
  escaped: { total: number; emojis: string[] } | null;
};

/** Taps made on this device that the server has not confirmed yet. */
type Batch = { taps: number; n: number; catches: Record<string, number> };
const EMPTY_BATCH: Batch = { taps: 0, n: 0, catches: {} };

type Rank = { rank: number; total: number; city: string };

function mergeBatch(a: Batch, b: Batch): Batch {
  const catches = { ...a.catches };
  for (const [k, v] of Object.entries(b.catches)) catches[k] = (catches[k] ?? 0) + v;
  return { taps: a.taps + b.taps, n: a.n + b.n, catches };
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

type Flying = {
  id: number;
  creature: Creature;
  dx: number;
  dy: number;
  rot: number;
  delay: number;
};

/** Space reserved at the top (title, counter, progress) and bottom (found line) of the stage. */
const TOP_RESERVE = 92;
const BOTTOM_RESERVE = 76;

type Box = { w: number; h: number };
type Spot = { x: number; y: number };
type Layout = {
  /** Creature chip size: smaller on phones so a full collection still fits. */
  chip: number;
  catcherH: number;
  cx: number;
  cy: number;
  /** Center of the web, where creatures fly out from. */
  originY: number;
  spots: Spot[];
};

/** Halton low-discrepancy sequence: spread-out positions that look random but are stable. */
function halton(i: number, base: number): number {
  let f = 1;
  let r = 0;
  while (i > 0) {
    f /= base;
    r += f * (i % base);
    i = Math.floor(i / base);
  }
  return r;
}

/**
 * Where each creature (by discovery index) sits around the dream catcher.
 * Stable for a given stage size, keeps clear of the catcher and of each other.
 */
function computeLayout(n: number, box: Box): Layout {
  // Chips shrink when the collection grows past chapter 1, so everything still fits around the catcher.
  const CHIP = n > 70 ? (box.w < 520 ? 28 : 34) : box.w < 520 ? 36 : 42;
  const avail = Math.max(200, box.h - TOP_RESERVE - BOTTOM_RESERVE);
  const catcherH = Math.round(Math.min(440, avail * 0.82, box.w * 0.5 * 1.5));
  const catcherW = (catcherH * 600) / 900;
  const cx = box.w / 2;
  const cy = TOP_RESERVE + avail / 2;
  const rx = catcherW * 0.42 + CHIP * 0.6;
  const ry = catcherH * 0.46 + CHIP * 0.4;
  const pad = CHIP / 2 + 6;
  const spots: Spot[] = [];
  for (let minDist = CHIP + 12; spots.length < n && minDist >= CHIP * 0.7; minDist -= 6) {
    spots.length = 0;
    for (let i = 1; i < 5000 && spots.length < n; i++) {
      const x = pad + halton(i, 2) * (box.w - pad * 2);
      const y = TOP_RESERVE + pad + halton(i, 3) * (avail - pad * 2);
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) continue;
      if (spots.some((p) => (p.x - x) ** 2 + (p.y - y) ** 2 < minDist * minDist)) continue;
      spots.push({ x, y });
    }
  }
  return { chip: CHIP, catcherH, cx, cy, originY: cy - catcherH * 0.2, spots };
}

/** Random creature from the open tiers, by rarity; the newest open tier is weighted up so new kinds appear soon. */
function pickCreature(available: Creature[], newestTier: number): Creature {
  const w = (c: Creature) => creatureWeight(c.slug, newestTier);
  let total = 0;
  for (const c of available) total += w(c);
  let r = Math.random() * total;
  for (const c of available) {
    r -= w(c);
    if (r < 0) return c;
  }
  return available[available.length - 1];
}

/** Thin bar under a building: how much of its cost the player already has. */
function MiniBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <span className="mt-1 block h-1 w-full min-w-[28px] overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--text)_12%,transparent)]">
      <span
        className={`block h-full rounded-full transition-[width] duration-500 ${pct >= 100 ? "bg-amber-400" : "bg-purple-500"}`}
        style={{ width: `${pct}%` }}
      />
    </span>
  );
}

/** A number that counts up (or down) to its new value instead of jumping. */
function TweenNumber({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);
  useEffect(() => {
    const from = shownRef.current;
    if (from === value) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const dur = reduced ? 1 : Math.min(900, 250 + Math.abs(value - from) * 25);
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - (1 - k) ** 3;
      const v = Math.round(from + (value - from) * eased);
      shownRef.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{shown.toLocaleString()}</>;
}

/** A building's storage: how many creatures are waiting inside; amber and ringing when full. */
function Cube({ amount, full, title }: { amount: number; full: boolean; title?: string }) {
  return (
    <span
      title={title}
      className={`mt-1 inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
        full
          ? "border-amber-400 bg-amber-400 text-black"
          : amount > 0
            ? "border-amber-400/60 bg-[color-mix(in_srgb,#f59e0b_14%,var(--card))]"
            : "border-[var(--border)] text-[var(--muted)]"
      }`}
    >
      🧺 {shortNumber(amount)}
    </span>
  );
}

export default function GameClient({ pool, android = false }: { pool: Creature[]; android?: boolean }) {
  const t = useMessages().game;
  const [user, setUser] = useState<User | null>(null);
  const [nativePlayer, setNativePlayer] = useState<string | null>(null);
  const waitingForFirstTap = useRef(false);
  const playerKey = nativePlayer ?? user?.uid ?? "guest";
  const signedIn = android ? nativePlayer !== null : user !== null;
  const pendingKey = useRef(PENDING_KEY);
  const [authReady, setAuthReady] = useState(false);
  const [server, setServer] = useState<ServerState | null>(null);
  /** Taps waiting to be sent, and the batch currently on its way to the server. */
  const [pending, setPending] = useState<Batch>(EMPTY_BATCH);
  const [inflight, setInflight] = useState<Batch>(EMPTY_BATCH);
  const pendingRef = useRef<Batch>(EMPTY_BATCH);
  const syncingRef = useRef(false);
  const userRef = useRef<User | null>(null);
  const serverRef = useRef<ServerState | null>(null);
  /** serverNow − Date.now() at load, so the storage counter runs on server time. */
  const [skew, setSkew] = useState(0);
  const [now, setNow] = useState(0);
  const loaded = server !== null;

  const [flying, setFlying] = useState<Flying[]>([]);
  /** Creatures still in the air, per slug — subtracted from the shown count until they land. */
  const [inFlight, setInFlight] = useState<Record<string, number>>({});
  /** Bumped per slug on landing to replay the badge "pop" animation. */
  const [landTick, setLandTick] = useState<Record<string, number>>({});
  const [plus, setPlus] = useState<Array<{ id: number; n: number; x: number }>>([]);
  const [card, setCard] = useState<Creature | null>(null);
  const buildOffer = useRef<HTMLDialogElement>(null);
  const [showCollection, setShowCollection] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [signInOfferDismissed, setSignInOfferDismissed] = useState(false);
  /** Tier just unlocked — shows the "new creatures" banner for a few seconds. */
  const [unlocked, setUnlocked] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [placing, setPlacing] = useState<string | null>(null);
  const [collecting, setCollecting] = useState(false);
  /** "While you were away" screen. */
  const [away, setAway] = useState<{ amount: number; full: boolean } | null>(null);
  /**
   * Buildings whose cube filled while the player was away: they wait, full, for a tap.
   * All other buildings are "live": while the page is open their production flows straight
   * into the counters and is banked on the server in the background.
   */
  const [awayIds, setAwayIds] = useState<Set<string>>(new Set());
  const awayIdsRef = useRef<Set<string>>(new Set());
  const liveCollectingRef = useRef(false);
  const [rank, setRank] = useState<Rank | null>(null);
  const [overtaken, setOvertaken] = useState<Rank | null>(null);

  const catcherRef = useRef<HTMLImageElement | null>(null);
  const placementAnimation = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    placementAnimation.current = controller;
    return () => controller.abort();
  }, []);
  const mainRef = useRef<HTMLElement | null>(null);
  const [box, setBox] = useState<Box>({ w: 0, h: 0 });
  const [mainTop, setMainTop] = useState(0);
  const tapTimes = useRef<number[]>([]);
  const nextId = useRef(1);

  function showToast(text: string, ms = 2800) {
    setToast(text);
    window.setTimeout(() => setToast((x) => (x === text ? null : x)), ms);
  }

  async function authHeaders(u: User | null): Promise<Record<string, string>> {
    const token = u ? await u.getIdToken().catch(() => "") : "";
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  function acceptServer(state: ServerState) {
    serverRef.current = state;
    setServer(state);
    setSkew(state.serverNow - Date.now());
    setNow(Date.now());
    // When the first building's cube will be full (server time) — for the floating catcher's dot.
    const starts = Object.keys(state.placed).map((id) => state.collectedAt?.[id] ?? state.lastCollectAt ?? 0).filter(Boolean);
    writeJson(HINT_KEY, {
      fullAt: starts.length ? Math.min(...starts) + STORAGE_MINUTES * 60_000 : null,
      skew: state.serverNow - Date.now(),
    });
  }

  async function postAction(body: object): Promise<{ ok?: boolean; delta?: number; state?: ServerState } | null> {
    try {
      const res = android ? await androidGameRequest("action", body) : await fetch("/api/game/action", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(await authHeaders(userRef.current)) },
        body: JSON.stringify(body),
        keepalive: true,
      });
      return res.ok ? await res.json() : null;
    } catch {
      return null;
    }
  }

  /** Send the waiting taps. On failure they go back into the queue. */
  async function flush(): Promise<boolean> {
    if (syncingRef.current) return false;
    const batch = pendingRef.current;
    if (!batch.taps) return true;
    syncingRef.current = true;
    pendingRef.current = EMPTY_BATCH;
    setPending(EMPTY_BATCH);
    setInflight(batch);
    const res = await postAction({ type: "sync", taps: batch.taps, catches: batch.catches });
    if (res?.ok && res.state) {
      if (android) waitingForFirstTap.current = false;
      acceptServer(res.state);
      // The first taps may have adopted creatures that escaped from this player's dreams
      // before the player existed (kingdom_escapes): catch them with the usual ceremony.
      if (res.state.escaped?.total) {
        const emojis = res.state.escaped.emojis;
        window.setTimeout(() => void collectEscapedRef.current(emojis), 400);
      }
    } else {
      pendingRef.current = mergeBatch(batch, pendingRef.current);
      setPending(pendingRef.current);
    }
    setInflight(EMPTY_BATCH);
    syncingRef.current = false;
    if (android) writeJson(pendingKey.current, pendingRef.current.taps ? pendingRef.current : null);
    return !!(res?.ok && res.state);
  }

  function nativeNavigation(event: React.MouseEvent, destination: "signIn" | "map") {
    if (!android) return;
    event.preventDefault();
    void (async () => {
      try {
        if (destination === "signIn" && !await flush()) { showToast(t.offline); return; }
        await androidGameRequest(destination);
      } catch { showToast(t.offline); }
    })();
  }

  async function loadState(u: User | null) {
    try {
      const res = android ? await androidGameRequest("state") : await fetch("/api/game/state", { headers: await authHeaders(u), cache: "no-store" });
      if (!res.ok) throw new Error("Game unavailable");
      const data = (await res.json()) as {
        state: ServerState;
        merged?: number;
        rank?: Rank | null;
        overtaken?: boolean;
        waitingForFirstTap?: boolean;
        playerKey?: string | null;
      };
      let state = data.state;
      if (android) {
        setNativePlayer(data.playerKey ?? null);
        setAuthReady(true);
        waitingForFirstTap.current = !!data.waitingForFirstTap;
        pendingKey.current = `${PENDING_KEY}:android:${data.playerKey ?? "guest"}`;
      }

      // One-time import of the old browser-only save.
      const legacy = android ? null : readJson<{ creatures?: number; caught?: Record<string, number>; recent?: string[] }>(LEGACY_KEY);
      if (legacy && !state.importedLocal && (legacy.creatures ?? 0) > 0) {
        const imp = await postAction({ type: "import", local: legacy });
        if (imp?.state) state = imp.state;
      }
      if (legacy) writeJson(LEGACY_KEY, null);

      acceptServer(state);
      setRank(data.rank ?? null);
      if (data.overtaken && data.rank) setOvertaken(data.rank);
      if (data.merged) showToast(t.merged, 4000);
      // Creatures that escaped from the player's dream readings: catch them with a
      // little ceremony — they fly out of the catcher and the balance updates.
      if (state.escaped?.total) {
        const emojis = state.escaped.emojis;
        window.setTimeout(() => void collectEscapedRef.current(emojis), 500);
      }
      // Cubes holding at least ~10 minutes of production were filled while the player was away:
      // they stay full until tapped. The rest start "live" right away.
      const awaySet = new Set<string>();
      for (const [id, c] of Object.entries(state.storage.by ?? {})) {
        const b = BUILDINGS.find((x) => x.id === id);
        const perMin = (b?.perMin ?? 0) * Math.max(1, state.owned?.[id] ?? 1);
        if (c.amount > 0 && c.amount >= perMin * 10) awaySet.add(id);
      }
      awayIdsRef.current = awaySet;
      setAwayIds(awaySet);
      const awayTotal = [...awaySet].reduce((n, id) => n + (state.storage.by?.[id]?.amount ?? 0), 0);
      if (awayTotal > 0) setAway({ amount: awayTotal, full: state.storage.full });

      // Taps left from the last visit (not confirmed before the tab closed).
      const left = readJson<Batch>(pendingKey.current);
      if (left?.taps) {
        pendingRef.current = mergeBatch(left, pendingRef.current);
        setPending(pendingRef.current);
        void flush();
      }
    } catch {
      showToast(t.offline);
    }
  }

  /** Collect the escaped creatures (once per load; the ref keeps loadState's closure fresh). */
  const escapedBusy = useRef(false);
  async function collectEscaped(emojis: string[]) {
    if (escapedBusy.current) return;
    escapedBusy.current = true;
    try {
      const res = await postAction({ type: "catch_escaped" });
      if (!res?.ok) return;
      if (res.state) acceptServer(res.state);
      writeEscapePending(null); // the FAB badge goes out
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (!reduced && emojis.length) {
        const strip = (x: string) => x.replace(/\uFE0F/g, "");
        const born: Flying[] = emojis.map((e, i) => {
          const creature =
            pool.find((c) => strip(c.emoji) === strip(e)) ?? ({ emoji: e, slug: `esc_${i}`, name: "", meaning: "", tier: 1 } as Creature);
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
          return {
            id: nextId.current++,
            creature,
            dx: Math.cos(angle) * 180,
            dy: Math.sin(angle) * 180,
            rot: (Math.random() - 0.5) * 60,
            delay: 200 + i * 180,
          };
        });
        setFlying((f) => [...f, ...born]);
        window.setTimeout(() => {
          const ids = new Set(born.map((b) => b.id));
          setFlying((f) => f.filter((x) => !ids.has(x.id)));
        }, FLIGHT_MS + 200 + emojis.length * 180 + 100);
      }
      showToast(formatMessage(t.escapeCaught, { emojis: emojis.join(" ") }), 5000);
    } finally {
      escapedBusy.current = false;
    }
  }
  const collectEscapedRef = useRef(collectEscaped);
  collectEscapedRef.current = collectEscaped;

  useEffect(() => {
    if (android) {
      void loadState(null);
      return;
    }
    return onAuthStateChanged(auth, (u) => {
      userRef.current = u;
      setUser(u);
      setAuthReady(true);
      void loadState(u);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- subscribe once
  }, [android]);

  // `game_open` once per visit, after auth is known: via "fab" (dream-catcher widget, see
  // DreamCatcherFab → GAME_ENTRY_KEY) or "direct" (URL, nav, back button).
  const openTracked = useRef(false);
  useEffect(() => {
    if (!authReady || openTracked.current) return;
    openTracked.current = true;
    let via = android ? "fab" : "direct";
    let page = android ? "map" : "";
    try {
      const raw = sessionStorage.getItem(GAME_ENTRY_KEY);
      if (raw) {
        const entry = JSON.parse(raw) as { via?: string; page?: string; at?: number };
        if (entry?.via && Date.now() - (entry.at ?? 0) < 60_000) {
          via = entry.via;
          page = entry.page ?? "";
        }
        sessionStorage.removeItem(GAME_ENTRY_KEY);
      }
    } catch {}
    if (android) trackEvent("game_fab_click", { page: "map", platform: "android" });
    trackEvent("game_open", { via, from_page: page, guest: !signedIn });
  }, [android, authReady, signedIn]);

  // First tap of this visit → did they actually play after opening?
  const tapTracked = useRef(false);

  // Keep unsent taps across reloads.
  useEffect(() => {
    if (android) return;
    writeJson(PENDING_KEY, pending.taps ? pending : null);
  }, [android, pending]);

  // Send taps in batches, and when the tab is hidden; tick the storage counter.
  useEffect(() => {
    const sync = window.setInterval(() => void flush(), SYNC_INTERVAL_MS);
    const tick = window.setInterval(() => setNow(Date.now()), 1_000);
    const live = window.setInterval(() => void collectLive(), LIVE_COLLECT_MS);
    const onHide = () => {
      if (document.visibilityState === "hidden") {
        void flush();
        void collectLive();
      }
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.clearInterval(sync);
      window.clearInterval(tick);
      window.clearInterval(live);
      document.removeEventListener("visibilitychange", onHide);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- flush reads refs
  }, []);

  // The game is one screen: no page scroll, the stage fills the space under the sticky header.
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    window.scrollTo(0, 0);
    const el = mainRef.current;
    const ro = new ResizeObserver(() => {
      if (!el) return;
      setMainTop(el.getBoundingClientRect().top + window.scrollY);
      setBox({ w: el.clientWidth, h: el.clientHeight });
    });
    if (el) ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (!showRules) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRules();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showRules]);

  // First visit on this device (nothing caught yet): show the rules once.
  useEffect(() => {
    if (!loaded || (server?.lifetime ?? 0) > 0) return;
    let seen = false;
    try {
      seen = localStorage.getItem(RULES_SEEN_KEY) === "1";
    } catch {
      /* storage unavailable */
    }
    if (seen) return;
    const t0 = window.setTimeout(() => setShowRules(true), 400);
    return () => window.clearTimeout(t0);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, after the first state load
  }, [loaded]);

  function closeRules() {
    setShowRules(false);
    try {
      localStorage.setItem(RULES_SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    if (!showCollection) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowCollection(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showCollection]);

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCard(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card]);

  const perTap = signedIn ? PER_TAP_SIGNED_IN : PER_TAP_GUEST;

  // What the player sees = server state + taps on their way + taps waiting.
  const local = mergeBatch(inflight, pending);
  const creatures = (server?.creatures ?? 0) + local.n;
  const lifetime = (server?.lifetime ?? 0) + local.n;
  const caught: Record<string, number> = { ...(server?.caught ?? {}) };
  for (const [k, v] of Object.entries(local.catches)) caught[k] = (caught[k] ?? 0) + v;
  const recent = [...(server?.recent ?? [])];
  for (const k of Object.keys(local.catches)) if (!recent.includes(k)) recent.push(k);
  const placed = server?.placed ?? {};
  // Each building's cube keeps filling on the client between server updates.
  const cubes = server
    ? buildingStorage(Object.keys(server.placed), server.collectedAt, server.lastCollectAt, (now || server.serverNow - skew) + skew, server.owned).by
    : {};
  // Live buildings (not waiting for a tap) count straight into what the player sees.
  let liveFlow = 0;
  for (const [id, c] of Object.entries(cubes)) if (!awayIds.has(id)) liveFlow += c.amount;
  const creaturesShown = creatures + liveFlow;
  const lifetimeShown = lifetime + liveFlow;

  /** Release a full cube (one building, or all of them) into the balance; the building goes live. */
  async function collect(buildingId?: string) {
    if (collecting) return;
    setCollecting(true);
    await flush();
    const res = await postAction({ type: "collect", buildingId });
    if (res?.ok && res.state) {
      acceptServer(res.state);
      if (res.delta) showToast(formatMessage(t.collected, { n: res.delta.toLocaleString() }));
      const next = new Set(awayIdsRef.current);
      if (buildingId) next.delete(buildingId);
      else next.clear();
      awayIdsRef.current = next;
      setAwayIds(next);
    } else {
      showToast(t.error);
    }
    setAway(null);
    setCollecting(false);
  }

  /** Quietly bank what live buildings produced while the page was open. */
  async function collectLive() {
    const st = serverRef.current;
    if (!st || liveCollectingRef.current) return;
    const ids = Object.keys(st.placed).filter((id) => !awayIdsRef.current.has(id));
    if (!ids.length) return;
    liveCollectingRef.current = true;
    try {
      const res = await postAction({ type: "collect", buildingIds: ids });
      if (res?.ok && res.state) acceptServer(res.state);
    } finally {
      liveCollectingRef.current = false;
    }
  }

  /** Build = pay the cost on the server and put the building on the map in the player's city. */
  /** Copies of a building the player owns (0 = not built yet). */
  const ownedOf = (id: string) => (placed[id] === undefined ? 0 : Math.max(1, server?.owned?.[id] ?? 1));

  /** Build the first copy (placed on the map) or buy one more copy of a building that already stands. */
  async function placeBuilding(b: (typeof BUILDINGS)[number]) {
    const owned = ownedOf(b.id);
    if (placing || creaturesShown < nextCost(b.cost, owned)) return;
    if (!signedIn && (b.id !== "hut" || owned > 0)) {
      buildOffer.current?.showModal();
      return;
    }
    setPlacing(b.id);
    try {
      await flush();
      await collectLive(); // bank the live flow so the server sees the balance the player sees
      const res = android ? await androidGameRequest("buildings", { buildingId: b.id }) : await fetch("/api/game/buildings", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(await authHeaders(userRef.current)) },
        body: JSON.stringify({ buildingId: b.id }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; city?: string; copies?: number; state?: ServerState };
      const name = t.buildingNames[b.id as keyof typeof t.buildingNames] ?? b.name;
      if (data.ok) {
        if (mainRef.current && placementAnimation.current) {
          void celebrateBuildingPlacement(mainRef.current, b, placementAnimation.current.signal);
        }
        if (data.state) acceptServer(data.state);
        showToast(
          (data.copies ?? 1) > 1
            ? formatMessage(t.copyToast, { emoji: b.emoji, name, n: data.copies ?? 2 })
            : formatMessage(data.city ? t.placedToastCity : t.placedToast, { emoji: b.emoji, name, city: data.city ?? "" }),
          3500
        );
      } else if (data.code === "AUTH_REQUIRED") {
        buildOffer.current?.showModal();
      } else if (data.code === "NO_CITY") {
        showToast(t.noCity, 3500);
      } else if (data.code === "NOT_ENOUGH") {
        showToast(t.notEnough);
      } else {
        showToast(t.error);
      }
    } catch {
      showToast(t.offline);
    } finally {
      setPlacing(null);
    }
  }

  const showProgressOffer = authReady && !signedIn && !signInOfferDismissed && loaded && (creaturesShown >= 200 || placed.hut !== undefined);
  const chapter1Done = chapterOneDone(caught);
  const tierNow = openTier(lifetime, chapter1Done);
  const upcoming = nextTier(lifetime, chapter1Done);
  /** What the player can see: chapter 2 stays a secret until chapter 1 is complete. */
  const visiblePool = useMemo(
    () => (chapter1Done ? pool : pool.filter((c) => c.tier <= CHAPTER1_LAST_TIER)),
    [pool, chapter1Done]
  );
  /** Right-hand column with the buildings: full cards on wide screens, icons only on narrow ones. */
  const colW = box.w >= 900 ? 220 : box.w >= 520 ? 68 : 56;
  const wideCol = colW > 100;
  const stageW = Math.max(0, box.w - colW);
  const layout = useMemo(() => computeLayout(visiblePool.length, { w: stageW, h: box.h }), [visiblePool.length, stageW, box.h]);

  // Chapter 1 just completed → the puzzle grows and chapter 2 starts coming out.
  const wasDone = useRef<boolean | null>(null);
  useEffect(() => {
    if (!loaded) return;
    const before = wasDone.current;
    wasDone.current = chapter1Done;
    if (before === false && chapter1Done) {
      const t1 = window.setTimeout(() => {
        setUnlocked(CHAPTER1_LAST_TIER + 1);
        showToast(t.puzzleGrew, 7000);
      }, 0);
      const t2 = window.setTimeout(() => setUnlocked((x) => (x === CHAPTER1_LAST_TIER + 1 ? null : x)), 7000);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire only on the false → true flip
  }, [chapter1Done, loaded]);

  const tap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const available = pool.filter((c) => c.tier <= tierNow);
    if (!available.length || !loaded) return;
    const stamp = e.timeStamp;
    tapTimes.current = tapTimes.current.filter((x) => stamp - x < 1000);
    if (tapTimes.current.length >= MAX_TAPS_PER_SEC) return;
    tapTimes.current.push(stamp);
    if (!tapTracked.current) {
      tapTracked.current = true;
      trackEvent("game_first_tap", { guest: !signedIn });
    }

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // Dream catcher reaction: a quick squeeze + flash.
    catcherRef.current?.animate(
      [
        { transform: "scale(1)", filter: "brightness(1)" },
        { transform: "scale(0.93) rotate(-2deg)", filter: "brightness(1.45)" },
        { transform: "scale(1.04) rotate(1deg)", filter: "brightness(1.2)" },
        { transform: "scale(1)", filter: "brightness(1)" },
      ],
      { duration: reduced ? 1 : 320, easing: "ease-out" }
    );

    // Each creature flies from the web center to its own place around the catcher.
    const order = [...recent];
    const born: Flying[] = Array.from({ length: perTap }, (_, i) => {
      const creature = pickCreature(available, tierNow);
      if (!order.includes(creature.slug)) order.push(creature.slug);
      const spot = layout.spots[order.indexOf(creature.slug)];
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
      return {
        id: nextId.current++,
        creature,
        dx: spot ? spot.x - layout.cx : Math.cos(angle) * 160,
        dy: spot ? spot.y - layout.originY : Math.sin(angle) * 160,
        rot: (Math.random() - 0.5) * 50,
        delay: i * 50,
      };
    });

    const plusId = nextId.current++;
    setPlus((p) => [...p, { id: plusId, n: perTap, x: (Math.random() - 0.5) * 60 }]);
    setFlying((f) => [...f, ...born]);
    const add: Record<string, number> = {};
    for (const b of born) add[b.creature.slug] = (add[b.creature.slug] ?? 0) + 1;
    setInFlight((m) => {
      const n = { ...m };
      for (const [k, c] of Object.entries(add)) n[k] = (n[k] ?? 0) + c;
      return n;
    });
    pendingRef.current = mergeBatch(pendingRef.current, { taps: 1, n: perTap, catches: add });
    setPending(pendingRef.current);
    if (android) writeJson(pendingKey.current, pendingRef.current);

    // A brand-new player's very first tap while dream creatures wait in the catcher:
    // sync right away so they land now, not a batch interval later.
    if ((serverRef.current?.lifetime ?? 0) === 0 && pendingRef.current.taps === 1 &&
        (android ? waitingForFirstTap.current : readEscapePending())) {
      window.setTimeout(() => void flush(), 700);
    }

    window.setTimeout(() => {
      const ids = new Set(born.map((b) => b.id));
      setFlying((f) => f.filter((x) => !ids.has(x.id)));
      setInFlight((m) => {
        const n = { ...m };
        for (const [k, c] of Object.entries(add)) {
          n[k] = (n[k] ?? 0) - c;
          if (n[k] <= 0) delete n[k];
        }
        return n;
      });
      setLandTick((tk) => {
        const n = { ...tk };
        for (const k of Object.keys(add)) n[k] = (n[k] ?? 0) + 1;
        return n;
      });
    }, FLIGHT_MS + perTap * 40);
    window.setTimeout(() => setPlus((p) => p.filter((x) => x.id !== plusId)), 900);

    const tierAfter = openTier(lifetime + perTap, chapter1Done);
    if (tierAfter > tierNow) {
      setUnlocked(tierAfter);
      window.setTimeout(() => setUnlocked((x) => (x === tierAfter ? null : x)), 5000);
    }
  };

  const bySlug = useMemo(() => new Map(pool.map((c) => [c.slug, c])), [pool]);
  /** Pieces of the collection puzzle in a random-looking order that stays the same between visits. */
  const puzzleOrder = useMemo(() => {
    const h = (str: string) => {
      let x = 2166136261;
      for (let i = 0; i < str.length; i++) x = Math.imul(x ^ str.charCodeAt(i), 16777619);
      return x >>> 0;
    };
    return [...visiblePool].sort((a, b) => h(a.slug) - h(b.slug));
  }, [visiblePool]);
  const foundCount = visiblePool.reduce((n, c) => n + ((caught[c.slug] ?? 0) > 0 ? 1 : 0), 0);
  const collection = recent
    .map((slug) => ({ creature: bySlug.get(slug), count: (caught[slug] ?? 0) - (inFlight[slug] ?? 0) }))
    .filter((x): x is { creature: Creature; count: number } => !!x.creature && x.count > 0);

  return (
    <main
      ref={mainRef}
      className="relative mx-auto w-full max-w-5xl overflow-hidden select-none"
      style={{ height: `calc(100dvh - ${mainTop}px)` }}
    >
      <style>{CSS}</style>
      {loaded && authReady && box.w > 0 ? <BuildingUnlockFlight
        key={playerKey}
        playerKey={playerKey}
        root={mainRef}
        catcher={catcherRef}
        balance={creaturesShown}
        placed={placed}
      /> : null}

      {/* Top: title, counter, progress to the next tier */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 px-4 pt-3" style={{ right: colW }}>
        {/* Title, fairy-tale lettering, top-left. Right padding keeps it clear of the "?" button. */}
        <h1
          className="dk-title pr-14 text-left text-lg leading-tight min-[400px]:text-xl sm:pr-16 sm:text-3xl"
          style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontWeight: 700 }}
        >
          {t.title}
        </h1>
        <span className="sr-only" aria-live="polite">
          {creatures}
        </span>
        {loaded && upcoming ? (
          <div className="pointer-events-auto mt-2 w-full max-w-[min(100%,26rem)] cursor-default pr-10 sm:pr-12" title={t.progressHint}>
            {/* Just the bar: progress to the next tier, no numbers or labels. Right padding keeps it clear of the "?". */}
            <div className="h-2 overflow-hidden sm:h-3 rounded-full bg-[color-mix(in_srgb,var(--text)_10%,transparent)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400 transition-[width] duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    ((lifetime - (CREATURE_TIERS[upcoming.tier - 2]?.unlockAt ?? 0)) /
                      (upcoming.unlockAt - (CREATURE_TIERS[upcoming.tier - 2]?.unlockAt ?? 0))) *
                      100
                  )}%`,
                }}
              />
            </div>
          </div>
        ) : null}
        {rank ? (
          <div className="mt-1.5 text-xs font-semibold text-[var(--muted)]">
            {formatMessage(t.rank, { rank: rank.rank, city: rank.city })}
          </div>
        ) : null}
        {overtaken ? (
          <button
            type="button"
            onClick={() => setOvertaken(null)}
            className="dk-card pointer-events-auto mt-2 block max-w-sm rounded-2xl border border-rose-400/50 bg-[color-mix(in_srgb,#f43f5e_10%,var(--card))] px-3 py-2 text-left text-sm font-semibold"
          >
            {formatMessage(t.overtaken, { city: overtaken.city, rank: overtaken.rank })}
          </button>
        ) : null}
        {unlocked ? (
          <div className="dk-card mx-auto mt-2 max-w-sm rounded-2xl border border-amber-400/50 bg-[color-mix(in_srgb,#f59e0b_12%,var(--card))] px-4 py-2 text-sm">
            <div className="font-semibold">{t.newCreatures}</div>
            <div className="mt-1 text-2xl tracking-wide">
              {pool.filter((c) => c.tier === unlocked).map((c) => c.emoji).join(" ")}
            </div>
          </div>
        ) : null}
      </div>

      {box.w > 0 ? (
        <>
          {/* Dream catcher */}
          <button
            type="button"
            onClick={tap}
            aria-label={formatMessage(t.tapAria, { n: perTap })}
            title={formatMessage(t.tapAria, { n: perTap })}
            className="dk-sway absolute cursor-pointer border-0 bg-transparent p-0 outline-none"
            style={{
              left: layout.cx,
              top: layout.cy,
              height: layout.catcherH,
              marginLeft: -(layout.catcherH * 600) / 900 / 2,
              marginTop: -layout.catcherH / 2,
              WebkitTapHighlightColor: "transparent",
              touchAction: "manipulation",
            }}
          >
            <span className="dk-halo" aria-hidden style={{ width: layout.catcherH * 0.55, height: layout.catcherH * 0.55 }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={catcherRef}
              src="/game/dreamcatcher.webp"
              alt=""
              width={600}
              height={900}
              draggable={false}
              className="dk-catcher relative w-auto"
              style={{ height: layout.catcherH }}
            />
          </button>

          {/* Caught creatures, scattered around the catcher (one per kind, with a counter). */}
          {collection.map(({ creature, count }, i) => {
            const spot = layout.spots[recent.indexOf(creature.slug)];
            if (!spot) return null;
            return (
              <button
                key={creature.slug}
                type="button"
                onClick={() => setCard(creature)}
                className="dk-land absolute z-[5] flex items-center justify-center rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--card)_88%,transparent)] text-xl shadow-sm transition hover:scale-110"
                style={{
                  left: spot.x - layout.chip / 2,
                  top: spot.y - layout.chip / 2,
                  width: layout.chip,
                  height: layout.chip,
                }}
                aria-label={`${creature.name}: ${count}`}
                title={creature.name}
              >
                <span className="dk-float" style={{ animationDelay: `${-(i * 0.37) % 3}s` }}>
                  {creature.emoji}
                </span>
                <span
                  key={landTick[creature.slug] ?? 0}
                  className="dk-bump absolute -right-1.5 -top-1.5 min-w-[20px] rounded-full bg-purple-500 px-1 text-center text-[10px] font-bold leading-[18px] text-white shadow"
                >
                  {count > 999 ? `${Math.floor(count / 1000)}k` : count}
                </span>
              </button>
            );
          })}

          {/* Flights start at the center of the web. */}
          <div
            className="pointer-events-none absolute z-20"
            style={{ left: layout.cx, top: layout.originY }}
            aria-hidden
          >
            {flying.map((f) => (
              <span
                key={f.id}
                className="dk-fly absolute text-3xl"
                style={
                  {
                    "--dx": `${f.dx}px`,
                    "--dy": `${f.dy}px`,
                    "--rot": `${f.rot}deg`,
                    animationDuration: `${FLIGHT_MS}ms`,
                    animationDelay: `${f.delay}ms`,
                  } as React.CSSProperties
                }
              >
                {f.creature.emoji}
              </span>
            ))}
            {plus.map((p) => (
              <span
                key={p.id}
                className="dk-plus absolute -translate-x-1/2 text-lg font-bold text-amber-400"
                style={{ left: p.x }}
              >
                +{p.n}
              </span>
            ))}
          </div>
        </>
      ) : null}

      {/* Buildings column (right). Grey = not affordable yet; lit = enough creatures to build it. */}
      {box.w > 0 ? (
        <aside
          data-building-panel
          className="dk-scroll absolute bottom-0 right-0 top-0 z-10 flex flex-col justify-start gap-1.5 overflow-y-auto overscroll-contain border-l border-[var(--border)] bg-[color-mix(in_srgb,var(--card)_60%,transparent)] px-1.5 py-3"
          style={{ width: colW }}
          aria-label={t.buildings}
        >
          {wideCol ? (
            <div className="mb-1 px-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{t.buildings}</div>
          ) : null}
          {BUILDINGS.map((b) => {
            const bName = t.buildingNames[b.id as keyof typeof t.buildingNames] ?? b.name;
            const isPlaced = placed[b.id] !== undefined;
            const isAway = isPlaced && awayIds.has(b.id);
            const cube = isAway ? cubes[b.id] : undefined;
            const ready = !isPlaced && creaturesShown >= b.cost;
            const busy = placing === b.id;
            const cls = [
              "relative flex items-center gap-2 rounded-xl border text-left transition",
              wideCol ? "px-2 py-1.5" : "justify-center py-1.5",
              isPlaced
                ? cube?.full
                  ? "dk-ring border-amber-400 bg-[color-mix(in_srgb,#f59e0b_18%,var(--card))] shadow-[0_0_14px_rgba(245,158,11,.45)]"
                  : "border-emerald-400/60 bg-[color-mix(in_srgb,#10b981_10%,var(--card))] hover:scale-[1.02]"
                : ready
                  ? "dk-ring border-amber-400/70 bg-[color-mix(in_srgb,#f59e0b_14%,var(--card))] shadow-[0_0_14px_rgba(245,158,11,.35)]"
                  : "cursor-not-allowed border-transparent [&_.bdim]:opacity-40 [&_.bdim]:grayscale",
            ].join(" ");
            const inner = (
              <>
                <span className="flex flex-col items-center gap-1">
                  <span className="bdim relative text-2xl leading-none">
                    {b.emoji}
                    {isPlaced ? (
                      <span className="absolute -bottom-1 -right-2 text-sm" aria-hidden title={placed[b.id] ? t.onMap : t.awaitingCity}>
                        🌍
                      </span>
                    ) : null}
                    {/* Narrow column (phone) has no name line, so the copy count sits on the icon. */}
                    {!wideCol && isPlaced && ownedOf(b.id) > 1 ? (
                      <span className="absolute -left-2 -top-1.5 rounded-full bg-amber-500 px-1 text-[10px] font-bold leading-[14px] text-white tabular-nums shadow">
                        ×{ownedOf(b.id)}
                      </span>
                    ) : null}
                  </span>
                  {!wideCol && !isPlaced ? <MiniBar value={creaturesShown / b.cost} /> : null}
                  {!wideCol && cube ? <Cube amount={cube.amount} full={cube.full} title={formatMessage(t.collect, { n: cube.amount.toLocaleString() })} /> : null}
                </span>
                {wideCol ? (
                  <span className="min-w-0 flex-1">
                    <span className="bdim block truncate text-sm font-semibold">
                      {bName}
                      {isPlaced && ownedOf(b.id) > 1 ? <span className="ml-1 text-amber-500">×{ownedOf(b.id)}</span> : null}
                    </span>
                    {isPlaced ? (
                      <>
                        <span className="block truncate text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          {placed[b.id] ? `${t.onMap} · ${placed[b.id]}` : t.awaitingCity}
                        </span>
                        {cube ? (
                          <Cube amount={cube.amount} full={cube.full} title={formatMessage(t.collect, { n: cube.amount.toLocaleString() })} />
                        ) : (
                          <span title={t.liveHint} className="dk-live mt-1 inline-block text-[11px] font-semibold tabular-nums text-amber-500">
                            ✨ {formatMessage(t.perMin, { n: b.perMin * ownedOf(b.id) })}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span className="bdim flex justify-between text-[11px] text-[var(--muted)]">
                          <span className="tabular-nums">{busy ? t.placing : ready ? t.tapToBuild : shortNumber(b.cost)}</span>
                          <span className="tabular-nums">{formatMessage(t.perMin, { n: b.perMin })}</span>
                        </span>
                        <MiniBar value={creaturesShown / b.cost} />
                      </>
                    )}
                  </span>
                ) : null}
              </>
            );
            const title = `${bName} · ${b.cost.toLocaleString()} · ${formatMessage(t.perMin, { n: b.perMin })}`;
            // A built building is its own "cube": it keeps filling with creatures; a tap releases them.
            return isPlaced ? (
              <div key={b.id} data-building-id={b.id} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    if (!collecting && cube?.amount) void collect(b.id);
                  }}
                  aria-disabled={collecting || !cube?.amount}
                  className={`${cls} w-full`}
                  title={
                    cube?.amount
                      ? `${bName} · ${formatMessage(t.collect, { n: cube.amount.toLocaleString() })}`
                      : `${bName} · ${t.liveHint} · ${formatMessage(t.perMin, { n: b.perMin * ownedOf(b.id) })}`
                  }
                >
                  {inner}
                </button>
                {/* One more copy: the price grows 15% per copy, the cube fills faster. */}
                {(() => {
                  const price = nextCost(b.cost, ownedOf(b.id));
                      const can = creaturesShown >= price && signedIn;
                  return (
                    <button
                      type="button"
                      onClick={() => {
                        if (!signedIn) buildOffer.current?.showModal();
                        else if (can && !busy) void placeBuilding(b);
                      }}
                      aria-disabled={signedIn && (!can || busy)}
                      aria-label={!signedIn ? t.signInToBuildMore : undefined}
                      title={signedIn ? `${t.buyMore} · ${price.toLocaleString()}` : t.signInToBuildMore}
                      className={`mt-1 flex w-full items-center gap-2 rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition ${
                        can
                          ? "border-amber-400/70 bg-[color-mix(in_srgb,#f59e0b_12%,var(--card))] hover:scale-[1.02]"
                          : "cursor-not-allowed border-[var(--border)] text-[var(--muted)]"
                      }`}
                    >
                      {wideCol ? (
                        <>
                          <span className="whitespace-nowrap">{busy ? t.placing : t.buyMore}</span>
                          <span className="ml-auto tabular-nums">{shortNumber(price)}</span>
                        </>
                      ) : (
                        <span className="mx-auto">+</span>
                      )}
                    </button>
                  );
                })()}
                {wideCol && placed[b.id] ? (
                  <LocaleLink
                    href="/app/map?layer=kingdoms"
                    className="absolute right-2 top-1.5 text-xs opacity-60 hover:opacity-100"
                    title={t.onMap}
                    aria-label={t.onMap}
                    onClick={(event) => { nativeNavigation(event, "map"); void trackEarthClick("game"); }}
                  >
                    🗺️
                  </LocaleLink>
                ) : null}
              </div>
            ) : (
              <button
                key={b.id}
                data-unlock-building={b.id}
                data-building-id={b.id}
                type="button"
                aria-disabled={!ready || busy}
                onClick={() => {
                  if (ready && !busy) void placeBuilding(b);
                }}
                title={title}
                className={cls}
              >
                {inner}
              </button>
            );
          })}
        </aside>
      ) : null}

      {toast ? (
        <div
          className="dk-card absolute bottom-10 z-30 -translate-x-1/2 rounded-full bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--bg)] shadow-lg"
          style={{ left: stageW / 2 }}
        >
          {toast}
        </div>
      ) : null}

      {/* All-time catch counter (Cookie Clicker's "baked all time"), bottom-left, fairy-tale numerals. */}
      {loaded ? (
        <LocaleLink href="/app/map?layer=kingdoms" data-game-earth className="dk-earth absolute bottom-16 left-4 z-20 block h-12 w-12 rounded-full sm:h-16 sm:w-16" title={t.onMap} aria-label={t.onMap} onClick={(event) => { nativeNavigation(event, "map"); void trackEarthClick("game"); }}>
          <span className="dk-earth-sphere" aria-hidden="true"><span className="dk-earth-surface" /></span>
        </LocaleLink>
      ) : null}
      {loaded ? (
        <div className="group pointer-events-auto absolute bottom-3 left-4 z-10 cursor-default select-none" aria-live="polite" title={t.lifetimeLabel}>
          <div
            key={Math.floor(lifetimeShown / 1000)}
            className="dk-lifetime dk-title text-3xl leading-none tabular-nums sm:text-4xl"
            style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontWeight: 700 }}
          >
            <TweenNumber value={lifetimeShown} />
          </div>
          {/* The label shows only on hover, so the number stands alone. */}
          <div className="pointer-events-none absolute bottom-full left-0 mb-1 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            ✦ {t.lifetimeLabel} ✦
          </div>
        </div>
      ) : null}

      {/* Bottom line: first hint, and for guests the sign-in offer (stronger once there is something to lose). */}
      <div className={showProgressOffer ? "dk-progress-position" : "absolute bottom-24 left-0 z-10 pl-20 pr-3 pb-3 text-center text-xs text-[var(--muted)] sm:bottom-0 sm:pl-56 sm:pr-20"} style={{ right: colW }}>
        {showProgressOffer ? (
          <div className="dk-card dk-progress">
            <button type="button" aria-label={t.close} onClick={() => setSignInOfferDismissed(true)} className="dk-build-close">
              <X size={18} aria-hidden="true" />
            </button>
            <svg aria-hidden="true" width="126" height="30" viewBox="0 0 126 30" fill="#ffe59a">
              <path d="M1 16h34m56 0h34" stroke="#ffd488" opacity=".5"/>
              <path d="M38 16l4-1 1-5 1 5 4 1-4 1-1 5-1-5zm40 0 4-1 1-5 1 5 4 1-4 1-1 5-1-5z"/>
              <path d="M51 10l7 5 5-10 5 10 7-5-3 11H54zM54 23h18v2H54z"/>
              <circle cx="51" cy="9" r="1.6"/><circle cx="75" cy="9" r="1.6"/><circle cx="63" cy="4" r="2"/>
              <path fill="#933de0" d="M63 13l2 3-2 3-2-3z"/>
            </svg>
            <p>{formatMessage(t.keepProgress, { n: creatures.toLocaleString(), u: PER_TAP_SIGNED_IN, g: PER_TAP_GUEST })}</p>
            <LocaleLink href="/signin?next=/app/game" prefetch={false} onClick={(event) => nativeNavigation(event, "signIn")}>
              {t.signIn}
            </LocaleLink>
          </div>
        ) : (
          <>
            {collection.length ? null : <span>{t.tapHint}</span>}
            {authReady && !signedIn && !signInOfferDismissed ? (
              <span>
                {collection.length ? "" : " · "}
                {formatMessage(t.guestLine, { g: PER_TAP_GUEST, u: PER_TAP_SIGNED_IN })} ·{" "}
                <LocaleLink href="/signin?next=/app/game" onClick={(event) => nativeNavigation(event, "signIn")} className="font-semibold text-purple-400 underline underline-offset-2">
                  {t.signIn}
                </LocaleLink>
              </span>
            ) : null}
          </>
        )}
      </div>

      {/* Rules: a fairy-tale "?" at the top-right of the stage. */}
      {loaded && box.w > 0 ? (
        <button
          type="button"
          onClick={() => setShowRules(true)}
          aria-label={t.rulesOpen}
          title={t.rulesTitle}
          className="dk-puzzle absolute top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-110 sm:h-12 sm:w-12"
          style={{ right: colW + (wideCol ? 12 : 8) }}
        >
          <span
            className="dk-title text-lg leading-none sm:text-2xl"
            style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontWeight: 700 }}
            aria-hidden
          >
            ?
          </span>
        </button>
      ) : null}

      {showRules ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={closeRules}
          role="dialog"
          aria-modal="true"
          aria-label={t.rulesTitle}
        >
          <div
            className="dk-card max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-amber-400/40 bg-[var(--card)] p-6 text-[var(--text)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              className="dk-title text-2xl leading-tight"
              style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontWeight: 700 }}
            >
              {t.rulesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed">
              {t.rules.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={closeRules}
              className="mt-5 w-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400 px-4 py-2.5 text-sm font-bold text-white shadow"
            >
              {t.rulesOk}
            </button>
          </div>
        </div>
      ) : null}

      {/* Collection puzzle: small 3×3 at the bottom-right of the stage, lit in proportion to what is collected. */}
      {loaded && box.w > 0 ? (
        <button
          type="button"
          onClick={() => setShowCollection(true)}
          aria-label={t.collectionOpen}
          title={t.collectionTitle}
          className="dk-puzzle absolute bottom-3 z-20 rounded-xl p-1.5 transition hover:scale-110"
          style={{ right: colW + 12 }}
        >
          <span className="grid grid-cols-3 gap-[3px]">
            {Array.from({ length: 9 }, (_, i) => {
              const lit = i < Math.round((foundCount / Math.max(1, visiblePool.length)) * 9) || (i === 0 && foundCount > 0);
              return (
                <span
                  key={i}
                  className={`block h-3.5 w-3.5 rounded-[4px] ${lit ? "dk-piece-lit" : "bg-[color-mix(in_srgb,var(--text)_14%,transparent)]"}`}
                />
              );
            })}
          </span>
        </button>
      ) : null}

      {showCollection ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowCollection(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.collectionTitle}
        >
          <div
            className="dk-card max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl border border-amber-400/40 bg-[var(--card)] p-5 text-[var(--text)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2
                className="dk-title text-2xl leading-tight"
                style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontWeight: 700 }}
              >
                {t.collectionTitle}
              </h2>
              <div className="flex items-center gap-3">
                <div
                  className="dk-title text-2xl tabular-nums"
                  style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontWeight: 700 }}
                >
                  {foundCount}/{visiblePool.length}
                </div>
                {/* Fairy-tale close: the same golden ring as the "?" button. */}
                <button
                  type="button"
                  onClick={() => setShowCollection(false)}
                  aria-label={t.close}
                  title={t.close}
                  className="dk-puzzle flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:rotate-90 hover:scale-110"
                >
                  <span
                    className="dk-title text-xl leading-none"
                    style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontWeight: 700 }}
                    aria-hidden
                  >
                    ✕
                  </span>
                </button>
              </div>
            </div>
            {/* The big puzzle: one piece per creature, scattered in a stable random order. */}
            <div className="mt-4 grid grid-cols-6 gap-1.5 rounded-2xl border border-amber-400/30 bg-[color-mix(in_srgb,#f59e0b_6%,transparent)] p-2 sm:grid-cols-8">
              {puzzleOrder.map((c) => {
                const have = (caught[c.slug] ?? 0) > 0;
                const locked = !have && c.tier > tierNow;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    aria-disabled={!have}
                    onClick={() => {
                      if (!have) return;
                      setShowCollection(false);
                      setCard(c);
                    }}
                    title={have ? c.name : locked ? t.collectionLocked : t.notCaughtYet}
                    className={`relative flex aspect-square items-center justify-center rounded-lg text-2xl transition ${
                      have
                        ? "dk-piece-have hover:scale-110"
                        : "cursor-default bg-[color-mix(in_srgb,var(--text)_8%,transparent)]"
                    }`}
                  >
                    <span className={have ? "" : "opacity-25 grayscale"}>{c.emoji}</span>
                    {locked ? <span className="absolute bottom-0.5 right-1 text-[9px] opacity-60">🔒</span> : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      {/* "While you were away" */}
      {away && !card ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
          <div className="dk-card w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-center text-[var(--text)] shadow-2xl">
            <div className="text-4xl">🌙</div>
            <div className="mt-2 text-lg font-semibold">{t.awayTitle}</div>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {formatMessage(t.awayBody, { n: away.amount.toLocaleString() })}
              {away.full ? <span className="mt-1 block font-semibold text-amber-500">{t.storageFull}</span> : null}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => void collect()}
                disabled={collecting}
                className="flex-1 rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-black"
              >
                🧺 {formatMessage(t.collect, { n: shortNumber(away.amount) })}
              </button>
              <button
                type="button"
                onClick={() => setAway(null)}
                className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold"
              >
                {t.later}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Symbol card */}
      {card ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
          onClick={() => setCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={card.name}
        >
          <div
            className="dk-card w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 text-[var(--text)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-5xl">{card.emoji}</span>
              <div>
                <div className="text-xs uppercase tracking-wide text-[var(--muted)]">{t.dreamSymbol}</div>
                <div className="text-xl font-semibold capitalize">{card.name}</div>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {card.meaning}
            </p>
            <div className="mt-4 flex gap-2">
              <LocaleLink
                href={`/dreams/${card.slug}`}
                className="flex-1 rounded-full bg-[var(--text)] px-4 py-2 text-center text-sm font-semibold text-[var(--bg)]"
              >
                {t.fullMeaning}
              </LocaleLink>
              <button
                type="button"
                onClick={() => setCard(null)}
                className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      <dialog
        ref={buildOffer}
        className="dk-build"
        aria-labelledby="dk-build-title"
        aria-describedby="dk-build-detail"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        <div>
          <button className="dk-build-close" type="button" aria-label={t.close} onClick={() => buildOffer.current?.close()}>
            <svg width="20" height="20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
          <svg aria-hidden="true" viewBox="0 0 320 144" width="100%" fill="none">
            <defs>
              <linearGradient id="dk-stone" x2="0" y2="1">
                <stop stopColor="#fff6e2"/><stop offset="1" stopColor="#b599fc"/>
              </linearGradient>
              <linearGradient id="dk-roof" x2="1" y2=".6">
                <stop stopColor="#fe9bdc"/><stop offset=".55" stopColor="#ad56ed"/><stop offset="1" stopColor="#6623b6"/>
              </linearGradient>
              <g id="dk-tower">
                <path d="M-14 0h28v48h-28z" fill="url(#dk-stone)"/>
                <path d="M6 0h8v48H6z" fill="#5940aa" opacity=".28"/>
                <path d="M-4 24V13q4-8 8 0v11z" fill="#ffdf81" stroke="#9260bf" strokeWidth="2"/>
                <path d="M-19 0Q-5-18 0-39Q6-16 19 0Z" fill="url(#dk-roof)" stroke="#ffcb91" strokeLinejoin="round"/>
                <circle cy="-39" r="2.5" fill="#ffe898"/>
              </g>
              <path id="dk-glint" d="M0-7 1.7-1.7 7 0 1.7 1.7 0 7-1.7 1.7-7 0-1.7-1.7Z"/>
            </defs>
            <path d="M104 29a19 19 0 1 0 21 26 20 20 0 0 1-21-26" fill="#ffe69c"/>
            <g fill="#ffecad">
              <use href="#dk-glint" x="68" y="68"/><use href="#dk-glint" x="220" y="39"/>
              <use href="#dk-glint" x="250" y="83"/><use href="#dk-glint" x="136" y="22"/>
              <circle cx="44" cy="46" r="1.3"/><circle cx="86" cy="88" r="1.6"/><circle cx="187" cy="42" r="1.6"/>
              <circle cx="201" cy="16" r="1"/><circle cx="77" cy="20" r="1"/><circle cx="235" cy="57" r="1"/>
            </g>
            <path d="M160 29V9l22 5-22 6" stroke="#ffda7d" fill="#ff9573"/>
            <use href="#dk-tower" transform="translate(160 69) scale(1.14)"/>
            <path d="M124 121V86h72v35" fill="url(#dk-stone)"/>
            <use href="#dk-tower" transform="translate(130 87) scale(.78)"/>
            <use href="#dk-tower" transform="translate(190 87) scale(.78)"/>
            <path d="M150 122v-15q10-18 20 0v15" fill="#ffe79e" stroke="#8f55ca" strokeWidth="3"/>
            <path d="M54 130q18-16 35-10 10-23 39-5 30 13 58 0 26-15 45 5 22-4 35 10Q160 150 54 130" fill="#9774fa" opacity=".64"/>
            <path d="M73 134q22-19 47-8 14-11 41 0 30-13 47 1 15-7 39 7-87 14-174 0" fill="#dbbfff" opacity=".8"/>
          </svg>
          <h2 id="dk-build-title">{t.title}</h2>
          <p id="dk-build-detail">{t.guestOnlyHut}</p>
          <LocaleLink href="/signin?next=/app/game" prefetch={false} onClick={(event) => {
            buildOffer.current?.close();
            nativeNavigation(event, "signIn");
          }}>{t.signIn}</LocaleLink>
        </div>
      </dialog>
    </main>
  );
}

const CSS = `
dialog.dk-build {
  position:fixed; inset:0; margin:auto; padding:0; width:min(340px,calc(100vw - 32px));
  max-width:none; max-height:88dvh; overflow:auto; overscroll-behavior:contain;
  border:1px solid #efc284; border-radius:28px; color:#fff; text-align:center;
  background:radial-gradient(ellipse at 50% 28%,#8955d9 0%,#452483 38%,#211344 78%);
  box-shadow:0 24px 64px #14042e66,inset 0 0 0 4px #ffffff0c;
}
.dk-build::backdrop { background:#12082d99; backdrop-filter:blur(4px); }
.dk-build > div { position:relative; padding:0 0 24px; }
.dk-build-close {
  position:absolute; top:7px; inset-inline-end:7px; width:44px; height:44px;
  display:grid; place-items:center; color:white; border:0; border-radius:50%; cursor:pointer;
  background:radial-gradient(circle,#ffffff1f 52%,transparent 54%);
}
.dk-build h2 { font:bold 1.5rem/1.2 Georgia,serif; color:#ffe3a6; margin:6px 20px 10px; }
.dk-build p { margin:0 22px 21px; font:500 1rem/1.45 system-ui,sans-serif; text-wrap:balance; }
.dk-progress-position {
  position:absolute; left:0; bottom:96px; z-index:25; padding:0 10px; pointer-events:none;
}
.dk-progress {
  pointer-events:auto; position:relative; margin:auto; width:min(100%,340px);
  max-height:55dvh; overflow:auto; overscroll-behavior:contain; text-align:center;
  padding:7px 14px 15px; border:1px solid #ffcf84; border-radius:24px; color:white;
  background:radial-gradient(ellipse at 50% 0%,#7543c4,#412179 54%,#211344);
  box-shadow:0 8px 24px #26094c45,inset 0 0 0 3px #ffffff0d;
}
.dk-progress > svg { display:block; margin:0 auto 4px; }
.dk-progress p { font:500 .925rem/1.35 system-ui,sans-serif; text-wrap:balance; margin:8px 0 12px; }
.dk-progress .dk-build-close { top:2px; inset-inline-end:3px; }
.dk-progress :focus-visible { outline:2px solid white; outline-offset:1px; }
@media (max-height:500px) { .dk-progress-position { bottom:58px; } }
.dk-build a, .dk-progress a {
  display:block; margin:0 22px; padding:13px; border-radius:18px; color:#44205e;
  font:bold 1.05rem/1.3 system-ui,sans-serif; text-decoration:none;
  background:linear-gradient(#ffefb1,#ffbf60); box-shadow:0 3px #c77a3f,0 6px 22px #ffb34033;
}
.dk-progress a { margin:0 auto; width:85%; padding:11px; min-height:44px; }
.dk-build a:active, .dk-progress a:active { transform:translateY(2px); }
.dk-build :focus-visible { outline:2px solid white; outline-offset:2px; }
@media (prefers-reduced-motion:no-preference) {
  .dk-build[open] { animation:dk-rise .24s ease-out; }
  @keyframes dk-rise { from { opacity:0; transform:translateY(12px) scale(.94); } }
}
@media (max-height:480px) { .dk-build > div > svg { height:72px; } }
.dk-earth { box-shadow: 0 0 18px #38bdf84d; transition: box-shadow .2s; }
.dk-earth:hover { box-shadow: 0 0 26px #38bdf88c; }
.dk-earth:focus-visible { outline: 2px solid #fbbf24; outline-offset: 5px; }
.dk-earth-sphere { position: absolute; inset: 0; overflow: hidden; border-radius: 50%; background: #176cbb; border: 1px solid #9de4ff99; }
.dk-earth-surface { position: absolute; inset: 0; background: url('/game/earth-surface.svg') repeat-x 0 center / 200% 100%; animation: dk-earth-spin 24s linear infinite; }
.dk-earth-sphere::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(circle at 28% 25%, #c8f6ff55, transparent 40%, #010b3280 75%, #01051be6); box-shadow: inset 2px 1px 5px #bcf0ff66; }
@keyframes dk-earth-spin { to { background-position: -200% center; } }
/* Keep the German compound together inside the mobile back/help controls. */
html:lang(de) h1.dk-title.native-game-title {
  font-size:clamp(13px, 4.1vw, 21px) !important;
  hyphens:auto;
}
.dk-title { background: linear-gradient(90deg, #7c3aed, #c026d3 45%, #f59e0b); -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 1px 6px rgba(168,85,247,.25)); letter-spacing: .02em; }
.dk-ring { animation: dk-ring 2.4s ease-in-out infinite; transform-origin: 50% 20%; }
@keyframes dk-ring { 0%, 70%, 100% { rotate: 0deg; } 74% { rotate: -4deg; } 78% { rotate: 4deg; } 82% { rotate: -3deg; } 86% { rotate: 3deg; } 90% { rotate: -1deg; } 94% { rotate: 1deg; } }
.dk-lifetime { animation: dk-lifetime .6s ease-out both; text-shadow: none; filter: drop-shadow(0 0 10px rgba(245,158,11,.35)) drop-shadow(0 1px 6px rgba(168,85,247,.3)); }
@keyframes dk-lifetime { 0% { transform: scale(1); } 35% { transform: scale(1.08); } 100% { transform: scale(1); } }
.dk-puzzle { background: color-mix(in srgb, var(--card) 80%, transparent); border: 1px solid rgba(245,158,11,.45);
  box-shadow: 0 0 14px rgba(245,158,11,.25), 0 0 22px rgba(168,85,247,.18); animation: dk-puzzle 3.2s ease-in-out infinite; }
@keyframes dk-puzzle { 0%,100% { box-shadow: 0 0 10px rgba(245,158,11,.2), 0 0 18px rgba(168,85,247,.12); } 50% { box-shadow: 0 0 18px rgba(245,158,11,.45), 0 0 28px rgba(168,85,247,.3); } }
.dk-piece-lit { background: linear-gradient(135deg, #a855f7, #f59e0b); box-shadow: 0 0 6px rgba(245,158,11,.6); }
.dk-piece-have { background: radial-gradient(circle at 30% 25%, color-mix(in srgb, #f59e0b 22%, var(--card)), color-mix(in srgb, #a855f7 16%, var(--card)));
  border: 1px solid rgba(245,158,11,.55); box-shadow: inset 0 0 8px rgba(245,158,11,.2); }
.dk-scroll { scrollbar-width: thin; scrollbar-color: rgba(245,158,11,.45) transparent; }
.dk-scroll::-webkit-scrollbar { width: 6px; }
.dk-scroll::-webkit-scrollbar-thumb { background: rgba(245,158,11,.45); border-radius: 9999px; }
.dk-live { animation: dk-live 2s ease-in-out infinite; }
@keyframes dk-live { 0%,100% { opacity: .65; } 50% { opacity: 1; } }
.dk-sway { transform-origin: 50% 0%; animation: dk-sway 5s ease-in-out infinite; }
@keyframes dk-sway { 0%,100% { transform: rotate(-1.6deg); } 50% { transform: rotate(1.6deg); } }
.dk-catcher { animation: dk-pulse 2.6s ease-in-out infinite; filter: drop-shadow(0 0 0 transparent); }
@keyframes dk-pulse { 0%,100% { scale: 1; } 50% { scale: 1.025; } }
.dk-halo { position:absolute; left:50%; top:30%; translate:-50% -50%; border-radius:9999px;
  background: radial-gradient(circle, rgba(251,191,36,.35), rgba(168,85,247,.18) 45%, transparent 70%);
  animation: dk-halo 2.6s ease-in-out infinite; pointer-events:none; }
@keyframes dk-halo { 0%,100% { opacity:.55; scale:.95; } 50% { opacity:1; scale:1.08; } }
.dk-fly { animation-name: dk-fly; animation-timing-function: cubic-bezier(.3,.6,.35,1); animation-fill-mode: both; }
@keyframes dk-fly {
  0%   { opacity:0; transform: translate(-50%,-50%) scale(.2) rotate(0deg); }
  12%  { opacity:1; transform: translate(-50%,-50%) scale(1.25) rotate(0deg); }
  55%  { opacity:1; transform: translate(calc(-50% + var(--dx) * .55), calc(-50% + var(--dy) * .55 - 50px)) scale(1.1) rotate(var(--rot)); }
  100% { opacity:.9; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.75) rotate(0deg); }
}
.dk-float { display:inline-block; animation: dk-float 3s ease-in-out infinite; }
@keyframes dk-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.dk-plus { top:-10px; animation: dk-plus .9s ease-out both; text-shadow: 0 0 10px rgba(251,191,36,.7); }
@keyframes dk-plus { from { opacity:1; transform: translate(-50%,0); } to { opacity:0; transform: translate(-50%,-70px); } }
.dk-land { animation: dk-land .35s ease-out both; }
@keyframes dk-land { from { opacity:0; transform: scale(.4); } to { opacity:1; transform: scale(1); } }
.dk-bump { animation: dk-bump .35s ease-out both; }
@keyframes dk-bump { 0% { transform: scale(1); } 40% { transform: scale(1.45); background:#f59e0b; } 100% { transform: scale(1); } }
.dk-card { animation: dk-land .2s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .dk-sway, .dk-catcher, .dk-halo, .dk-float, .dk-ring, .dk-puzzle, .dk-earth-surface { animation: none; }
  .dk-fly { animation-duration: 1ms !important; }
}
`;
