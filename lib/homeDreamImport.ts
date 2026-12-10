import { getDoc, doc, serverTimestamp, setDoc, updateDoc, writeBatch } from "firebase/firestore";
import type { User } from "firebase/auth";
import { firestore } from "@/lib/firebase";
import { trackEvent } from "@/lib/analytics";
import { bindAdUnlockDream } from "@/lib/adUnlock";
import { pickDreamMapVisuals, type DreamMapVisuals } from "@/lib/dream-map/pickDreamMapVisuals";
import { ingestDreamForMap } from "@/lib/map/ingestDreamForMap";
import { requestSharedDreamLang } from "@/lib/requestSharedDreamLang";
import { clampDreamText } from "@/lib/dreamLength";
import { countMySharedDreams } from "@/lib/mySharedDreamsCount";
import { publicAnalysisFields } from "@/lib/analysisPreview";
import { shareBadgeFor } from "@/lib/shareBadges";
import {
  readHomeDreamQueue,
  removeHomeDreamPending,
  type HomeDreamCity,
  type HomeDreamPending,
} from "@/lib/homeDreamPending";

export type HomeDreamImportResult =
  | { status: "empty" }
  | {
      status: "imported";
      dreamId: string;
      shared: boolean;
      analysis?: string;
      resumeAnalysis?: boolean;
      lens?: HomeDreamPending["lens"];
      /** Shared dreams the account has after this import (null = unknown), for the level-up toast. */
      shareCount?: number | null;
    }
  | { status: "failed"; pendingText: string; error: unknown }
  /** Free saves for today are used up — the cache is kept, show the paywall. */
  | { status: "save_limit" };

let inFlight: Promise<HomeDreamImportResult[]> | null = null;

function makeTitle(text: string) {
  const t = text.trim().replace(/\s+/g, " ");
  if (!t) return "";
  return t.length <= 60 ? t : `${t.slice(0, 60)}…`;
}

function guessLang(text: string): "ru" | "en" | "he" | "unknown" {
  const hasHe = /[\u0590-\u05FF]/.test(text);
  const hasCy = /[\u0400-\u04FF]/.test(text);
  const hasLat = /[A-Za-z]/.test(text);
  if (hasHe && !hasCy && !hasLat) return "he";
  if (hasCy && !hasHe) return "ru";
  if (hasLat && !hasHe && !hasCy) return "en";
  return "unknown";
}

function countWords(text: string) {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/\s+/).filter(Boolean).length;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function toDateKeyLocal(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function toTimeKeyLocal(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function visualsFromPending(pending: HomeDreamPending): DreamMapVisuals {
  return {
    emojis: Array.isArray(pending.emojis) ? pending.emojis.filter((item) => item?.native) : [],
    iconsEn: Array.isArray(pending.iconsEn) ? pending.iconsEn.map(String).filter(Boolean) : [],
    rootsEn: Array.isArray(pending.rootsEn) ? pending.rootsEn.map(String).filter(Boolean) : [],
  };
}

async function resolveImportCity(pending: HomeDreamPending): Promise<HomeDreamCity | undefined> {
  if (pending.city?.cityId) return pending.city;
  try {
    const res = await fetch("/api/geo/ip-city", {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.ok) return undefined;
    const cityId = String(data?.cityId ?? "").trim();
    const city = String(data?.city ?? "").trim();
    const country = String(data?.country ?? "").trim();
    const admin1 = String(data?.admin1 ?? "").trim();
    if (!cityId || !city || !country) return undefined;
    return { cityId, city, country, admin1 };
  } catch {
    return undefined;
  }
}

async function resolveVisuals(pending: HomeDreamPending): Promise<DreamMapVisuals> {
  const cached = visualsFromPending(pending);
  if (cached.emojis.length > 0) return cached;
  return pickDreamMapVisuals(pending.text).catch(() => cached);
}

async function shareImportedDream(
  user: User,
  dreamId: string,
  pending: HomeDreamPending,
  visuals: DreamMapVisuals
): Promise<number | null> {
  const before = await countMySharedDreams(user.uid);
  const nowMs = Date.now();
  const sharedId = `${user.uid}_${dreamId}`;
  const text = pending.text;

  const batch = writeBatch(firestore);
  batch.update(doc(firestore, "users", user.uid, "dreams", dreamId), {
    shared: true,
    sharedAtMs: nowMs,
    sharedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(doc(firestore, "shared_dreams", sharedId), {
    ownerUid: user.uid,
    ownerDreamId: dreamId,
    ownerStoryId: null,
    sourceType: "dream",
    authorName: null,
    authorEmail: null,
    title: makeTitle(text),
    text,
    dateKey: toDateKeyLocal(new Date()),
    timeKey: toTimeKeyLocal(new Date()),
    createdAtMs: pending.createdAtMs ?? nowMs,
    wordCount: countWords(text),
    charCount: text.length,
    langGuess: pending.lang || guessLang(text),
    source: "manual",
    iconsEn: visuals.iconsEn,
    emojis: visuals.emojis,
    sharedAtMs: nowMs,
    sharedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    deleted: false,
    reactions: { heart: 0, like: 0, star: 0 },
    ...publicAnalysisFields(pending.analysis),
    fromHomeAsk: true,
    ...(before !== null ? { shareBadge: shareBadgeFor(before + 1).id } : {}),
    ...(pending.city?.cityId
      ? {
          cityId: pending.city.cityId,
          city: pending.city.city,
          country: pending.city.country,
          admin1: pending.city.admin1 || null,
          citySource: "ip",
        }
      : {}),
  });
  await batch.commit();

  // The journal can finish its background visual repair while this share is
  // being created. Re-read the saved dream after publishing so the public copy
  // does not keep the empty visuals from the earlier local cache.
  if (!visuals.emojis.length || !visuals.iconsEn.length) {
    try {
      const latest = (await getDoc(doc(firestore, "users", user.uid, "dreams", dreamId))).data();
      const patch: { emojis?: DreamMapVisuals["emojis"]; iconsEn?: string[] } = {};
      if (!visuals.emojis.length && Array.isArray(latest?.emojis) && latest.emojis.some((e: { native?: string }) => e?.native)) {
        patch.emojis = latest.emojis;
      }
      if (!visuals.iconsEn.length && Array.isArray(latest?.iconsEn) && latest.iconsEn.length) {
        patch.iconsEn = latest.iconsEn;
      }
      if (Object.keys(patch).length) await updateDoc(doc(firestore, "shared_dreams", sharedId), patch);
    } catch (error) {
      console.warn("home dream share visuals sync failed", error);
    }
  }

  requestSharedDreamLang(user, sharedId);

  trackEvent("share", { method: "home_ask_map", content_type: "dream" });
  return before === null ? null : before + 1;
}

/**
 * The guest already shared this dream anonymously (shared_dreams doc in
 * `guestSharedId`). Move that doc to the account instead of publishing a
 * second copy. Returns the account's shared count, or false when there was
 * nothing to claim (other browser, already claimed) and the caller should
 * share normally.
 */
async function claimGuestShare(user: User, dreamId: string, guestSharedId: string): Promise<number | null | false> {
  const idToken = await user.getIdToken();
  const res = await fetch("/api/dreams/claim-guest-share", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken, dreamId, sharedId: guestSharedId }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.ok !== true) return false;

  const sharedAtMs = Number(data.sharedAtMs) || Date.now();
  await updateDoc(doc(firestore, "users", user.uid, "dreams", dreamId), {
    shared: true,
    sharedAtMs,
    sharedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  trackEvent("share", { method: "guest_claimed", content_type: "dream" });
  const count = Number(data.count);
  return Number.isFinite(count) ? count : null;
}

async function importDream(user: User, pending?: HomeDreamPending, fromQueue = true): Promise<HomeDreamImportResult> {
  const text = pending?.text.trim() ?? "";
  if (!pending || !text) return { status: "empty" };

  const now = new Date(pending.createdAtMs || Date.now());
  const analysis = pending.analysis?.trim() || "";
  const nowMs = Date.now();
  const createdAtMs = pending.createdAtMs || nowMs;
  // Deterministic id: re-running the import overwrites the same dream instead of
  // adding another one.
  const dreamId = !fromQueue && pending.analysisAttemptId
    ? `home_analysis_${pending.analysisAttemptId}`
    : `home_${createdAtMs}`;
  // A completed anonymous share can be claimed even if the checkbox was later cleared.
  const wantsShare = pending.shareToFeed !== false || !!pending.guestSharedId;
  // Every dream goes on the map (anonymously, emojis only); the feed share is the visitor's choice.
  // Same save rule as the journal (5 free a day per network, then an ad):
  // take the slot on the server before writing.
  try {
    // A reload after the remote save must not consume another slot or overwrite it.
    const existing = await getDoc(doc(firestore, "users", user.uid, "dreams", dreamId));
    if (existing.exists()) {
      const saved = existing.data();
      let shared = saved.shared === true;
      let shareCount: number | null | undefined;
      if (fromQueue) {
        bindAdUnlockDream(text, dreamId);
        removeHomeDreamPending(pending);
      } else if (wantsShare && !shared && saved.deleted !== true) {
        const [visuals, city] = await Promise.all([resolveVisuals(pending), resolveImportCity(pending)]);
        shareCount = await shareImportedDream(user, dreamId, { ...pending, city }, visuals);
        shared = true;
      }
      return {
        status: "imported", dreamId, shared,
        analysis: saved.analysisText || undefined,
        resumeAnalysis: pending.resumeAnalysis === true && !saved.analysisText,
        lens: pending.lens, shareCount,
      };
    }
    const idToken = await user.getIdToken();
    const slot = await fetch("/api/dreams/consume-slot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    });
    if (!slot.ok) {
      const data = await slot.json().catch(() => ({}));
      if (data?.code === "SAVE_IP_LIMIT") return { status: "save_limit" };
      return { status: "failed", pendingText: text, error: new Error(String(data?.error ?? "save slot failed")) };
    }
  } catch (error) {
    return { status: "failed", pendingText: text, error };
  }

  try {
    const visuals = await resolveVisuals(pending);
    const city = await resolveImportCity(pending);
    await setDoc(doc(firestore, "users", user.uid, "dreams", dreamId), {
      uid: user.uid,
      text: clampDreamText(text).trim(),
      title: makeTitle(text),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdAtMs,
      dateKey: toDateKeyLocal(now),
      timeKey: toTimeKeyLocal(now),
      tzOffsetMin: now.getTimezoneOffset(),
      wordCount: countWords(text),
      charCount: text.length,
      ...(pending.analysisAttemptId ? { analysisAttemptId: pending.analysisAttemptId } : {}),
      langGuess: pending.lang || guessLang(text),
      tags: [] as string[],
      summary: "",
      source: "manual" as const,
      deleted: false,
      emojis: visuals.emojis,
      iconsEn: visuals.iconsEn,
      shared: false,
      sharedAtMs: null,
      sharedAt: null,
      roots: [],
      rootsTop: [] as { w: string; c: number }[],
      rootsEn: [],
      rootsLang: pending.lang || null,
      rootsUpdatedAt: null,
      sourceType: "dream",
      ownerUid: user.uid,
      authorName: (user.displayName ?? "").trim() || null,
      authorEmail: (user.email ?? "").trim() || null,
      fromHomeAsk: true,
      ...(city
        ? {
            cityId: city.cityId,
            city: city.city,
            country: city.country,
            admin1: city.admin1 || null,
            citySource: "ip",
          }
        : {}),
      ...(analysis
        ? {
            analysisText: analysis,
            analysisAtMs: nowMs,
            analysisModel: "home_ask",
            analysisLens: pending.lens || null,
            ...(pending.analysisLang ? { analysisLang: pending.analysisLang } : {}),
          }
        : {}),
    });

    if (fromQueue) {
      bindAdUnlockDream(text, dreamId);
      removeHomeDreamPending(pending);
    }

    let shared = false;
    let shareCount: number | null | undefined;
    if (wantsShare) {
      try {
        const claimed = pending.guestSharedId
          ? await claimGuestShare(user, dreamId, pending.guestSharedId).catch(() => false as const)
          : false;
        shareCount =
          claimed !== false
            ? claimed
            : await shareImportedDream(user, dreamId, { ...pending, city: city ?? pending.city }, visuals);
        shared = true;
      } catch (e) {
        console.warn("home dream map share failed", e);
      }
    }
    if (fromQueue && visuals.emojis.length > 0) {
      try {
        await ingestDreamForMap({
          uid: user.uid,
          dreamId,
          sourceType: "dream",
          skipCity: pending.guestMapIngested === true,
        });
      } catch (e) {
        console.warn("home dream map ingest failed", e);
      }
    }

    trackEvent("journal_entry_saved", {
      content_type: "dream",
      input_method: "home_ask",
      word_count: countWords(text),
      shared_to_map: fromQueue,
      shared_to_feed: shared,
    });

    return {
      status: "imported",
      dreamId,
      shared,
      analysis: analysis || undefined,
      resumeAnalysis: pending.resumeAnalysis === true && !analysis,
      lens: pending.lens,
      shareCount,
    };
  } catch (error) {
    // Unsaved entries stay in the queue for the next retry.
    return { status: "failed", pendingText: text, error };
  }
}

/** Save and publish one completed reading with no journal queue side effects. */
export async function importAnalyzedDreamForFeed(user: User, dream: HomeDreamPending): Promise<HomeDreamImportResult> {
  const publish = () => importDream(user, { ...dream, shareToFeed: true }, false);
  if (typeof navigator !== "undefined" && navigator.locks && dream.analysisAttemptId) {
    return await navigator.locks.request(`dreamly:share-analysis:${dream.analysisAttemptId}`, publish);
  }
  return publish();
}

export function importHomeDreamPending(user: User): Promise<HomeDreamImportResult[]> {
  if (inFlight) return inFlight;
  const drain = async () => {
    const results: HomeDreamImportResult[] = [];
    while (true) {
      const result = await importDream(user, readHomeDreamQueue()[0]);
      results.push(result);
      if (result.status !== "imported") return results;
    }
  };
  // Serialize imports across tabs. Deterministic IDs also make reloads safe.
  inFlight = (async () => {
    if (typeof navigator !== "undefined" && navigator.locks) {
      return await navigator.locks.request("dreamly:guest-dream-import", drain);
    }
    return drain();
  })().finally(() => { inFlight = null; });
  return inFlight;
}
