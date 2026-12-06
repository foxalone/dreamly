import { createHash, randomUUID } from "node:crypto";
import { type Firestore, FieldValue } from "firebase-admin/firestore";
import type { NextResponse } from "next/server";

import { AD_READING_REWARDS_PER_DAY, AD_TRANSLATE_REWARDS_PER_DAY } from "@/lib/subscriptions/plans";
import { guestAnalysisAccess } from "@/lib/guestAnalysisAccess";
export { GUEST_FREE_ASKS } from "@/lib/guestAnalysisAccess";

import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { matchingReadingAdGrant, READING_AD_GRANT_MS } from "@/lib/readingAdGrant";
import { matchingTranslationAdGrant, TRANSLATION_AD_GRANT_MS, type TranslationAdTarget } from "@/lib/translationAdGrant";

/** Name of the anonymous-visitor cookie. */
export const GUEST_COOKIE = "dreamly_guest";

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

export type GuestConsumeResult =
  | { ok: true; used: number; charge: "free" | "ad"; dayKey: string }
  | { ok: false; reason: "guest_limit" | "ip_limit" | "first_ad" };

function utcDayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

export function hashIp(ip: string) {
  const salt = process.env.GUEST_IP_SALT?.trim() || "dreamly-guest";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

/** Best-effort client IP behind Vercel's proxy. */
export function readClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for") ?? "";
  const first = forwarded.split(",")[0]?.trim();
  if (first) return first;
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export function readGuestId(req: Request): string | null {
  const raw = req.headers.get("cookie") ?? "";
  if (!raw) return null;

  for (const part of raw.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name !== GUEST_COOKIE) continue;
    const value = decodeURIComponent(rest.join("=")).trim();
    // Only ever accept ids we could have issued ourselves.
    if (/^[0-9a-f-]{8,64}$/i.test(value)) return value;
    return null;
  }
  return null;
}

export function newGuestId() {
  return randomUUID();
}

export function setGuestCookie<T extends NextResponse>(res: T, guestId: string): T {
  res.cookies.set(GUEST_COOKIE, guestId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
  });
  return res;
}

/**
 * Books one anonymous AI lookup. AppGallery includes a first analysis.
 * Read both counters before writing them in the same transaction.
 */
export async function consumeGuestAsk(
  guestId: string,
  ip: string,
  appGalleryFirstAnalysis = false,
): Promise<GuestConsumeResult> {
  const db = adminDb();
  const dayKey = utcDayKey();
  const guestRef = db.collection("guestQuickSymbol").doc(guestId);
  const ipRef = db.collection("guestQuickSymbolIp").doc(`${hashIp(ip)}_${dayKey}`);

  try {
    return await db.runTransaction(async (tx) => {
      const guestSnap = await tx.get(guestRef);
      const ipSnap = await tx.get(ipRef);

      const used = Number(guestSnap.data()?.used ?? 0);
      const ipUsed = Number(ipSnap.data()?.used ?? 0);

      const guest = guestSnap.data();
      const firstAnalysisWithoutAd = appGalleryFirstAnalysis && (guest?.firstAnalysisNoAd === true || !guest?.yourfitAnalysisAccount);
      const access = guestAnalysisAccess(used, ipUsed, Number(guest?.adAnalysisCredits ?? 0), firstAnalysisWithoutAd);
      if (access === "ip_limit" || access === "guest_limit" || access === "first_ad") return { ok: false as const, reason: access };

      tx.set(
        guestRef,
        {
          used: FieldValue.increment(1),
          ...(access === "ad" ? { adAnalysisCredits: FieldValue.increment(-1) } : {}),
          lastAt: FieldValue.serverTimestamp(),
          ...(guestSnap.exists ? {} : { firstAt: FieldValue.serverTimestamp() }),
        },
        { merge: true }
      );

      tx.set(
        ipRef,
        {
          used: FieldValue.increment(1),
          dayKey,
          lastAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

      return { ok: true as const, used: used + 1, charge: access, dayKey };
    });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "";
    if (message === "GUEST_LIMIT") return { ok: false, reason: "guest_limit" };
    if (message === "IP_LIMIT") return { ok: false, reason: "ip_limit" };
    throw e;
  }
}

/** Refund exactly the balance and UTC day charged by this request. */
export async function refundGuestAsk(
  guestId: string,
  ip: string,
  booking: Extract<GuestConsumeResult, { ok: true }>
) {
  try {
    const db = adminDb();
    const batch = db.batch();
    const guestRef = db.collection("guestQuickSymbol").doc(guestId);
    if (booking.charge === "ad") {
      batch.set(guestRef, { adAnalysisCredits: FieldValue.increment(1) }, { merge: true });
    }
    batch.set(guestRef, { used: FieldValue.increment(-1) }, { merge: true });
    batch.set(
      db.collection("guestQuickSymbolIp").doc(`${hashIp(ip)}_${booking.dayKey}`),
      { used: FieldValue.increment(-1) },
      { merge: true }
    );
    await batch.commit();
  } catch (e) {
    console.warn("refundGuestAsk failed:", e);
  }
}

/**
 * What a guest can earn by watching a rewarded ad. "analysis" is the original
 * flow (one more AI interpretation); "translate" is a feed translation —
 * guests have no free daily translation. A watched ad opens only the selected
 * dream and language; no translation credits can accumulate. The daily caps
 * still apply to the guest and network.
 */
export type GuestAdKind = "analysis" | "translate";

const GUEST_AD_FIELDS = {
  analysis: {
    credits: "adAnalysisCredits",
    dayKey: "adRewardsDayKey",
    today: "adRewardsTodayCount",
    perDay: null,
  },
  translate: {
    credits: "adTranslateCredits",
    dayKey: "adTranslateRewardsDayKey",
    today: "adTranslateRewardsTodayCount",
    perDay: AD_TRANSLATE_REWARDS_PER_DAY,
  },
} as const;

export function normalizeGuestAdKind(value: unknown): GuestAdKind {
  return value === "translate" ? "translate" : "analysis";
}

/** Same browser-reported reward model as signed-in ads; cap both guest and IP. */
export async function guestAdReward(
  guestId: string,
  ip: string,
  grant = false,
  rewardId?: string,
  database?: Firestore,
  kind: GuestAdKind = "analysis",
  target?: TranslationAdTarget,
  source?: "offerwall" | "yourfit",
) {
  return guestAdRewardForNetwork(guestId, hashIp(ip), grant, rewardId, database, kind, target, source);
}

/** AdMob callbacks arrive from Google, so use the guest's network hash captured before showing the ad. */
export async function guestAdRewardForNetwork(
  guestId: string,
  networkHash: string,
  grant = false,
  rewardId?: string,
  database?: Firestore,
  kind: GuestAdKind = "analysis",
  target?: TranslationAdTarget,
  source?: "offerwall" | "yourfit",
) {
  const db = database ?? adminDb();
  const dayKey = utcDayKey();
  const f = GUEST_AD_FIELDS[kind];
  const guestRef = db.collection("guestQuickSymbol").doc(guestId);
  const ipRef = db.collection("guestQuickSymbolIp").doc(`${networkHash}_${dayKey}`);
  return db.runTransaction(async (tx) => {
    const receiptRef = grant && rewardId ? guestRef.collection("adRewardReceipts").doc(rewardId) : null;
    const webTranslation = source === "offerwall" && kind === "translate" ? target : undefined;
    const unlockRef = webTranslation ? guestRef.collection("translationUnlocks").doc(webTranslation.sharedDreamId) : null;
    const unlocked = unlockRef ? await tx.get(unlockRef) : null;
    const receipt = receiptRef ? await tx.get(receiptRef) : null;
    const guest = (await tx.get(guestRef)).data() ?? {};
    const network = (await tx.get(ipRef)).data() ?? {};
    const today = guest[f.dayKey] === dayKey ? Number(guest[f.today] ?? 0) : 0;
    const ipToday = Number(network[f.today] ?? 0);
    const leftToday = source === "offerwall" || f.perDay === null ? null : Math.max(0, f.perDay - Math.max(today, ipToday));
    const credits = kind === "translate"
      ? Number(webTranslation ? !!unlocked?.data()?.langs?.[webTranslation.targetLang] : !!target && matchingTranslationAdGrant(guest.translationAdGrant, target))
      : Math.max(0, Number(guest[f.credits] ?? 0));
    if (receipt?.exists) {
      if ((receipt.data()?.kind ?? "analysis") !== kind) throw new Error("REWARD_KIND_MISMATCH");
      if (kind === "translate" && (receipt.data()?.sharedDreamId !== target?.sharedDreamId || receipt.data()?.targetLang !== target?.targetLang)) throw new Error("REWARD_TARGET_MISMATCH");
      return { credits, leftToday, replayed: true };
    }
    if (grant && !receiptRef) throw new Error("INVALID_REWARD_ID");
    if (grant && kind === "translate" && !target) throw new Error("TRANSLATION_TARGET_REQUIRED");
    if (kind === "translate") {
      if (!grant || leftToday === 0) return { credits, leftToday };
      tx.create(receiptRef!, { kind, ...target, createdAt: FieldValue.serverTimestamp() });
      if (webTranslation && unlockRef && !credits) {
        const now = Date.now();
        tx.set(unlockRef, {
          sharedDreamId: webTranslation.sharedDreamId, updatedAtMs: now,
          langs: { [webTranslation.targetLang]: { atMs: now, source: "rewarded_ad", paid: false } },
        }, { merge: true });
      }
      tx.set(guestRef, {
        ...(webTranslation ? {} : { translationAdGrant: { ...target, expiresAtMs: Date.now() + TRANSLATION_AD_GRANT_MS } }),
        adTranslateCredits: 0,
        [f.dayKey]: dayKey,
        [f.today]: today + 1,
      }, { merge: true });
      tx.set(ipRef, { [f.today]: ipToday + 1 }, { merge: true });
      return { credits: 1, leftToday: leftToday === null ? null : leftToday - 1 };
    }
    if (!grant) return { credits, leftToday };
    const nextCredits = source === "yourfit" && credits > 0 ? credits : credits + 1;
    tx.create(receiptRef!, { kind, createdAt: FieldValue.serverTimestamp() });
    tx.set(guestRef, {
      [f.credits]: nextCredits,
      [f.dayKey]: dayKey,
      [f.today]: today + 1,
    }, { merge: true });
    tx.set(ipRef, { [f.today]: ipToday + 1 }, { merge: true });
    return { credits: nextCredits, leftToday };
  });
}

/** Guest ad for one public dream's reading. No banked credits: the pass names that dream. */
export async function guestReadingAd(
  guestId: string,
  ip: string,
  grant: boolean,
  rewardId: string | undefined,
  sharedDreamId: string,
  database?: Firestore,
  source?: "offerwall",
) {
  const db = database ?? adminDb();
  const dayKey = utcDayKey();
  const guestRef = db.collection("guestQuickSymbol").doc(guestId);
  const ipRef = db.collection("guestQuickSymbolIp").doc(`${hashIp(ip)}_${dayKey}`);
  return db.runTransaction(async (tx) => {
    const receiptRef = grant && rewardId ? guestRef.collection("adRewardReceipts").doc(rewardId) : null;
    const unlockRef = source === "offerwall" && sharedDreamId ? guestRef.collection("readingUnlocks").doc(sharedDreamId) : null;
    const unlocked = unlockRef ? await tx.get(unlockRef) : null;
    const receipt = receiptRef ? await tx.get(receiptRef) : null;
    const guest = (await tx.get(guestRef)).data() ?? {};
    const network = (await tx.get(ipRef)).data() ?? {};
    const today = guest.adReadingRewardsDayKey === dayKey ? Number(guest.adReadingRewardsTodayCount ?? 0) : 0;
    const ipToday = Number(network.adReadingRewardsTodayCount ?? 0);
    const leftToday = source === "offerwall" ? null : Math.max(0, AD_READING_REWARDS_PER_DAY - Math.max(today, ipToday));
    const credits = Number(unlockRef ? !!unlocked?.exists : matchingReadingAdGrant(guest.readingAdGrant, sharedDreamId));
    if (receipt?.exists) {
      if (receipt.data()?.kind !== "reading" || receipt.data()?.sharedDreamId !== sharedDreamId) throw new Error("REWARD_TARGET_MISMATCH");
      return { credits, leftToday, replayed: true };
    }
    if (!grant || leftToday === 0) return { credits, leftToday };
    if (!receiptRef) throw new Error("INVALID_REWARD_ID");
    tx.create(receiptRef, { kind: "reading", sharedDreamId, createdAt: FieldValue.serverTimestamp() });
    if (unlockRef && !unlocked?.exists) tx.create(unlockRef, { sharedDreamId, atMs: Date.now(), source: "rewarded_ad" });
    tx.set(guestRef, {
      ...(unlockRef ? {} : { readingAdGrant: { sharedDreamId, expiresAtMs: Date.now() + READING_AD_GRANT_MS } }),
      adReadingRewardsDayKey: dayKey,
      adReadingRewardsTodayCount: today + 1,
    }, { merge: true });
    tx.set(ipRef, { adReadingRewardsTodayCount: ipToday + 1 }, { merge: true });
    return { credits: 1, leftToday: leftToday === null ? null : leftToday - 1 };
  });
}

/**
 * Feed translation for a guest: spends the ad pass for this exact target. There
 * is no free slot for guests (sign in for the daily free one), and a dream+lang
 * the guest already unlocked is served free by the translate route before this
 * is called (see translationLedger.ts, guest owner).
 */
export async function consumeGuestTranslation(guestId: string, target: TranslationAdTarget, database?: Firestore): Promise<boolean> {
  const db = database ?? adminDb();
  const guestRef = db.collection("guestQuickSymbol").doc(guestId);
  return db.runTransaction(async (tx) => {
    const guest = (await tx.get(guestRef)).data() ?? {};
    if (!matchingTranslationAdGrant(guest.translationAdGrant, target)) return false;
    tx.set(guestRef, { translationAdGrant: FieldValue.delete() }, { merge: true });
    return true;
  });
}

/** Restore this target's pass when the translation itself failed. */
export async function refundGuestTranslation(guestId: string, target: TranslationAdTarget, database?: Firestore) {
  try {
    const db = database ?? adminDb();
    const ref = db.collection("guestQuickSymbol").doc(guestId);
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (Number(snap.data()?.translationAdGrant?.expiresAtMs ?? 0) > Date.now()) return;
      tx.set(ref, { translationAdGrant: { ...target, expiresAtMs: Date.now() + TRANSLATION_AD_GRANT_MS } }, { merge: true });
    });
  } catch (e) {
    console.warn("refundGuestTranslation failed:", e);
  }
}
