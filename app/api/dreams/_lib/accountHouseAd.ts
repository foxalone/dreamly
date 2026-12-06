import { createHash } from "node:crypto";
import type { DocumentData, Firestore, Transaction } from "firebase-admin/firestore";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { hasPaidAccess, utcDayKey } from "@/lib/subscriptions/status";
import { readingDreamId, READING_AD_GRANT_MS } from "@/lib/readingAdGrant";
import { translationAdTarget, TRANSLATION_AD_GRANT_MS } from "@/lib/translationAdGrant";

const textHash = (text: string) => createHash("sha256").update(text.trim()).digest("hex");
export type HouseAnalysisTarget = { dreamId: string; text: string; lang: string; lens: string };
function hasUsedAnalysis(user: DocumentData) {
  return Number(user.freeAnalysesUsed ?? 0) > 0 || Number(user.dreamsTodayCount ?? 0) > 0;
}

const requestKey = (target: HouseAnalysisTarget) => textHash(JSON.stringify([target.text.trim(), target.lang, target.lens]));

/** Server-private receipts survive logout, cookie changes and the daily quota reset. */
export async function grantAccountHouseAd(
  uid: string, guestId: string | null, kind: "analysis" | "translate" | "reading",
  dreamId: unknown, targetLang?: unknown, database?: Firestore, analysisText?: unknown, checkOnly = false,
): Promise<boolean> {
  const id = readingDreamId(dreamId);
  const suppliedText = typeof analysisText === "string" ? analysisText.trim() : "";
  const textTarget = !id && suppliedText && suppliedText.length <= 20_000 ? { sharedDreamId: `text_${textHash(suppliedText)}` } : null;
  const target = kind === "translate" ? translationAdTarget(dreamId, targetLang) : id ? { sharedDreamId: id } : kind === "analysis" ? textTarget : null;
  if (!target) return false;
  const db = database ?? adminDb();
  const userRef = db.collection("users").doc(uid);
  const receiptRef = userRef.collection("houseAdGrants").doc(kind);
  const grantRef = kind === "analysis" ? null : userRef.collection(kind === "translate" ? "translationUnlocks" : "readingUnlocks").doc("__adGrant");
  const guestField = kind === "analysis" ? "yourfitAnalysisAccount" : kind === "translate" ? "yourfitTranslation" : "yourfitReading";
  return db.runTransaction(async tx => {
    const user = (await tx.get(userRef)).data();
    const receipt = (await tx.get(receiptRef)).data();
    const guestRef = guestId ? db.collection("guestQuickSymbol").doc(guestId) : null;
    const guest = guestRef ? (await tx.get(guestRef)).data() : null;
    const current = grantRef ? (await tx.get(grantRef)).data() : null;
    const dream = kind === "analysis" ? (id ? (await tx.get(userRef.collection("dreams").doc(id))).data() : { text: suppliedText, deleted: false }) : null;
    if (!user || hasPaidAccess(user)) return false;
    if (kind === "analysis" && (hasUsedAnalysis(user) || Number(guest?.used ?? 0) > 0)) return false;
    if (kind === "analysis" && (!dream || dream.deleted || typeof dream.text !== "string" || !dream.text.trim())) return false;
    if (receipt) {
      if (kind === "analysis") return !receipt.blocked && receipt.available === true && receipt.textHash === textHash(dream!.text);
      if (receipt.blocked || receipt.sharedDreamId !== target.sharedDreamId || receipt.targetLang !== ("targetLang" in target ? target.targetLang : undefined)) return false;
    } else if (guest?.[guestField] || (kind === "analysis" && guest?.firstAnalysisNoAd === true)) {
      // Persist the inherited limit so dropping the guest cookie cannot reset it.
      if (!checkOnly) tx.set(receiptRef, { blocked: true, source: "guest", atMs: Date.now() });
      return false;
    }
    if (current && current.expiresAtMs > Date.now() && (current.source !== "yourfit" || current.sharedDreamId !== target.sharedDreamId || current.targetLang !== ("targetLang" in target ? target.targetLang : undefined))) return false;
    if (checkOnly) return true;
    if (!receipt) tx.set(receiptRef, { ...target, source: "yourfit", atMs: Date.now(),
      ...(kind === "analysis" ? { textHash: textHash(dream!.text), available: true } : {}) });
    if (guestRef && !receipt) tx.set(guestRef, { [guestField]: { ...target, source: "account", uid } }, { merge: true });
    if (grantRef) tx.set(grantRef, { ...target, source: "yourfit", expiresAtMs: Date.now() + (kind === "translate" ? TRANSLATION_AD_GRANT_MS : READING_AD_GRANT_MS) });
    return true;
  });
}

export async function consumeAccountHouseAnalysis(uid: string, target: HouseAnalysisTarget, database?: Firestore) {
  const db = database ?? adminDb();
  const userRef = db.collection("users").doc(uid);
  const ref = userRef.collection("houseAdGrants").doc("analysis");
  return db.runTransaction(async tx => {
    const grant = (await tx.get(ref)).data();
    if (!grant?.available || grant.textHash !== textHash(target.text)) return false;
    const user = (await tx.get(userRef)).data();
    if (!user || hasUsedAnalysis(user)) return false;
    tx.set(ref, { available: false, requestKey: requestKey(target) }, { merge: true });
    return true;
  });
}

export async function finishAccountHouseAnalysis(uid: string, result: Record<string, unknown> | null, attemptId: string | null, database?: Firestore) {
  const db = database ?? adminDb();
  const ref = db.collection("users").doc(uid).collection("houseAdGrants").doc("analysis");
  await db.runTransaction(async tx => {
    const grant = (await tx.get(ref)).data();
    if (!grant || grant.result) return;
    tx.set(ref, result ? { result, attemptId, available: false } : { available: true }, { merge: true });
  });
}

export async function recoverAccountHouseAnalysis(uid: string, target: HouseAnalysisTarget, database?: Firestore) {
  const db = database ?? adminDb();
  const ref = db.collection("users").doc(uid).collection("houseAdGrants").doc("analysis");
  return db.runTransaction(async tx => {
    const grant = (await tx.get(ref)).data();
    return grant?.requestKey === requestKey(target) && grant.result ? { result: grant.result, attemptId: grant.attemptId } : null;
  });
}


export const WEB_ANALYSIS_VIDEO_RECEIPT = "webAnalysisVideo";

export function webAnalysisVideoShown(guest: DocumentData | undefined): boolean {
  return typeof guest?.webYourfitAnalysisShownAtMs === "number" ||
    (guest?.yourfitAnalysisAccount?.source === "account" && typeof guest.yourfitAnalysisAccount.sharedDreamId === "string");
}

const WEB_YOURFIT_RESERVATION_MS = 30_000;

function latestWebVideoShownAt(guest: DocumentData | undefined, account: DocumentData | undefined): number {
  const guestTime = guest?.webYourfitDailyShownAtMs ?? guest?.webYourfitAnalysisShownAtMs;
  const accountTime = account?.webYourfitDailyShownAtMs ?? account?.shownAtMs;
  return Math.max(typeof guestTime === "number" ? guestTime : 0, typeof accountTime === "number" ? accountTime : 0);
}

/** Only the reserved tab can start a daily promo. A failed load can be retried. */
export async function claimDailyWebAnalysisPromo(
  db: Firestore, tx: Transaction, uid: string | null, guestId: string, sessionId: string, now: number, shown: boolean,
): Promise<"ready" | "used-today" | "reserved"> {
  const guestRef = db.collection("guestQuickSymbol").doc(guestId);
  const receiptRef = uid ? db.collection("users").doc(uid).collection("houseAdGrants").doc(WEB_ANALYSIS_VIDEO_RECEIPT) : null;
  const [guest, receipt] = await Promise.all([tx.get(guestRef), receiptRef ? tx.get(receiptRef) : null]);
  const guestData = guest.data();
  const receiptData = receipt?.data();
  if (utcDayKey(new Date(latestWebVideoShownAt(guestData, receiptData))) === utcDayKey(new Date(now))) return "used-today";
  if ([guestData, receiptData].some(data => data?.webYourfitReservation?.sessionId !== sessionId &&
      Number(data?.webYourfitReservation?.expiresAtMs ?? 0) > now)) return "reserved";
  const fields = shown
    ? { webYourfitDailyShownAtMs: now, webYourfitReservation: null }
    : { webYourfitReservation: { sessionId, expiresAtMs: now + WEB_YOURFIT_RESERVATION_MS } };
  tx.set(guestRef, {
    ...fields,
    ...(shown && !webAnalysisVideoShown(guestData) ? { webYourfitAnalysisShownAtMs: now } : {}),
  }, { merge: true });
  if (receiptRef) tx.set(receiptRef, {
    ...fields,
    ...(shown && typeof receiptData?.shownAtMs !== "number" ? { shownAtMs: now } : {}),
  }, { merge: true });
  return "ready";
}

/** One YourFit video across web and mobile, and only before the viewer's first analysis. */
export async function reserveFirstAnalysisPromo(db: Firestore, tx: Transaction, uid: string | null, browserGuest: string, now: number) {
  const guestRef = db.collection("guestQuickSymbol").doc(browserGuest);
  const userRef = uid ? db.collection("users").doc(uid) : null;
  const grants = userRef?.collection("houseAdGrants");
  const receiptRef = grants?.doc(WEB_ANALYSIS_VIDEO_RECEIPT);
  const [guest, receipt, legacy, iosReceipt] = await Promise.all([
    tx.get(guestRef), receiptRef && tx.get(receiptRef),
    grants && tx.get(grants.doc("analysis")), grants && tx.get(grants.doc("iosAnalysis")),
  ]);
  const guestData = guest.data();
  const browserSawVideo = webAnalysisVideoShown(guestData) || guestData?.iosAnalysisPromoUsed === true;
  const accountSawVideo = typeof receipt?.data()?.shownAtMs === "number" || legacy?.data()?.source === "yourfit" || iosReceipt?.data()?.iosAnalysisPromoUsed === true;
  if (!browserSawVideo && !accountSawVideo) {
    if (Number(guestData?.used ?? 0) > 0 || guestData?.firstAnalysisNoAd === true || legacy?.data()?.blocked === true) return "analyzed";
    const attempts = db.collection("analysis_attempts");
    const guestReading = attempts.where("guestId", "==", browserGuest).where("status", "==", "succeeded").select().limit(1);
    if (!(await tx.get(guestReading)).empty) return "analyzed";
    const guestSnapshot = db.collection("guest_dreams").where("guestId", "==", browserGuest).select().limit(1);
    if (!(await tx.get(guestSnapshot)).empty) return "analyzed";
    if (uid && userRef) {
      const accountReading = attempts.where("uid", "==", uid).where("status", "==", "succeeded").select().limit(1);
      const olderReading = userRef.collection("dreams").where("analysisAtMs", ">", 0).select().limit(1);
      if (!(await tx.get(accountReading)).empty || !(await tx.get(olderReading)).empty) return "analyzed";
    }
  }
  if (!webAnalysisVideoShown(guestData)) tx.set(guestRef, { webYourfitAnalysisShownAtMs: now }, { merge: true });
  if (receiptRef && typeof receipt?.data()?.shownAtMs !== "number") tx.set(receiptRef, { shownAtMs: now }, { merge: true });
  return browserSawVideo || accountSawVideo ? "used" : "eligible";
}

/** Carry used trials across sign-in, and prevent logout from granting a new trial. */
export async function inheritGuestHouseAds(uid: string, guestId: string, database?: Firestore) {
  const db = database ?? adminDb();
  const guestRef = db.collection("guestQuickSymbol").doc(guestId);
  const kinds = ["analysis", "translate", "reading"] as const;
  const fields = ["yourfitAnalysisAccount", "yourfitTranslation", "yourfitReading"] as const;
  await db.runTransaction(async tx => {
    const guest = (await tx.get(guestRef)).data() ?? {};
    const grants = db.collection("users").doc(uid).collection("houseAdGrants");
    const refs = kinds.map(kind => grants.doc(kind));
    const videoRef = grants.doc(WEB_ANALYSIS_VIDEO_RECEIPT);
    const [receipts, video, ios] = await Promise.all([
      Promise.all(refs.map(ref => tx.get(ref))), tx.get(videoRef), tx.get(grants.doc("iosAnalysis")),
    ]);
    const guestSawVideo = webAnalysisVideoShown(guest) || guest.iosAnalysisPromoUsed === true;
    const videoData = video.data();
    const accountSawVideo = typeof videoData?.shownAtMs === "number" || receipts[0].data()?.source === "yourfit" || ios.data()?.iosAnalysisPromoUsed === true;
    const latestShownAtMs = latestWebVideoShownAt(guest, videoData);
    if (guestSawVideo || accountSawVideo) {
      const now = Date.now();
      if (typeof videoData?.shownAtMs !== "number" || (latestShownAtMs && videoData?.webYourfitDailyShownAtMs !== latestShownAtMs)) {
        tx.set(videoRef, { shownAtMs: videoData?.shownAtMs ?? now, ...(latestShownAtMs ? { webYourfitDailyShownAtMs: latestShownAtMs } : {}) }, { merge: true });
      }
      if (!guestSawVideo || (latestShownAtMs && guest.webYourfitDailyShownAtMs !== latestShownAtMs)) {
        tx.set(guestRef, {
          ...(!guestSawVideo ? { webYourfitAnalysisShownAtMs: now } : {}),
          ...(latestShownAtMs ? { webYourfitDailyShownAtMs: latestShownAtMs } : {}),
        }, { merge: true });
      }
    }
    kinds.forEach((kind, index) => {
      const usedByGuest = guest[fields[index]] || (kind === "analysis" && (guest.firstAnalysisNoAd === true || Number(guest.used ?? 0) > 0));
      if (usedByGuest && !receipts[index].exists) tx.set(refs[index], { blocked: true, source: "guest", atMs: Date.now() });
      if (receipts[index].exists && !usedByGuest) tx.set(guestRef, { [fields[index]]: { source: "account", uid } }, { merge: true });
    });
  });
}
