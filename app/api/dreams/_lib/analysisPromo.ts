import { Timestamp, type Firestore } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { ANALYSIS_PROMO_WATCH_MS } from "@/lib/analysisPromo";
import { ownsAnalysisAttempt } from "@/lib/analysisAttempts";
import { validRewardId } from "@/lib/rewardedReceipt";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { claimDailyWebAnalysisPromo, reserveFirstAnalysisPromo } from "./accountHouseAd";
import { ANDROID_AD_REDEMPTION_MS } from "./androidReward";
import { recordAttemptAccess } from "./analysisAttempts";
import { guestAdReward, newGuestId, readClientIp, readGuestId, setGuestCookie } from "./guestQuota";
import { requireSignedInUid } from "./requireUser";
import { grantAdReward } from "./subscription";

const WEB_SESSION_MS = 10 * 60_000;
const WEB_PROMO_STATE = "yourfitAnalysis";

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function webAnalysisPromo(
  request: Request, db: Firestore, sessionId: string, action: "start" | "shown" | "confirm", attemptId: unknown,
  uid: string | null, existingGuest: string | null, browserGuest: string | null,
) {
  const guestId = uid ? null : browserGuest;
  const ref = db.collection("androidAnalysisRewards").doc(sessionId);
  const result = await db.runTransaction(async tx => {
    const session = (await tx.get(ref)).data();
    const now = Date.now();
    if (!session && action === "start" && browserGuest && typeof attemptId === "string" && /^[a-f0-9]{64}$/.test(attemptId)) {
      const attemptRef = db.collection("analysis_attempts").doc(attemptId);
      const attempt = (await tx.get(attemptRef)).data();
      if (!attempt || !ownsAnalysisAttempt(attempt, uid, guestId) || attempt.status === "succeeded" ||
          ![401, 402].includes(attempt.httpStatus) || !Number.isInteger(attempt.requestCount) || attempt.requestCount < 1 ||
          typeof attempt.startedAtMs !== "number" || now - attempt.startedAtMs >= WEB_SESSION_MS) return { state: "denied" } as const;
      const daily = await claimDailyWebAnalysisPromo(db, tx, uid, browserGuest, sessionId, now, false);
      if (daily !== "ready") return { state: daily } as const;
      if (attempt.yourfitEligible !== true) tx.update(attemptRef, { yourfitEligible: true });
      tx.create(ref, {
        platform: "web", uid, guestId, promoGuestId: browserGuest, state: WEB_PROMO_STATE,
        analysisAttemptId: attemptId, requestCount: attempt.requestCount,
        adDeadlineMs: now + WEB_SESSION_MS,
        expiresAt: Timestamp.fromMillis(now + WEB_SESSION_MS),
      });
      return { state: "playing" } as const;
    }
    if (!session || session.platform !== "web" || session.uid !== uid || session.guestId !== guestId ||
        session.state !== WEB_PROMO_STATE || typeof session.adDeadlineMs !== "number" || now >= session.adDeadlineMs ||
        (session.analysisAttemptId && session.analysisAttemptId !== attemptId)) return { state: "denied" } as const;
    if (session.promoGrantBooked) return { state: "booked" } as const;
    if (action === "start") return { state: "playing" } as const;
    if (action === "shown") {
      // Older in-flight sessions already booked their view before deployment.
      if (!session.promoGuestId || typeof session.promoShownAtMs === "number") return { state: "playing" } as const;
      const attemptRef = typeof session.analysisAttemptId === "string" && /^[a-f0-9]{64}$/.test(session.analysisAttemptId)
        ? db.collection("analysis_attempts").doc(session.analysisAttemptId) : null;
      const attempt = attemptRef ? (await tx.get(attemptRef)).data() : undefined;
      const daily = await claimDailyWebAnalysisPromo(db, tx, uid, session.promoGuestId, sessionId, now, true);
      if (daily !== "ready") return { state: daily } as const;
      tx.update(ref, { promoShownAtMs: now });
      if (attemptRef && attempt && ownsAnalysisAttempt(attempt, uid, guestId) && attempt.requestCount === session.requestCount) {
        tx.update(attemptRef, { yourfitPlaybackStartedAtMs: now, updatedAtMs: now });
      }
      return { state: "playing" } as const;
    }
    if (typeof session.promoShownAtMs !== "number") return { state: "early", retryAfterMs: null } as const;
    const retryAfterMs = session.promoShownAtMs + ANALYSIS_PROMO_WATCH_MS - now;
    if (retryAfterMs > 0) return { state: "early", retryAfterMs } as const;
    return { state: "granted", attemptId: session.analysisAttemptId, requestCount: session.requestCount } as const;
  });
  if (result.state === "denied") return reply({ code: "AD_UNAVAILABLE" }, 403);
  if (result.state === "early") return reply({ code: "AD_CONFIRMATION_PENDING", retryAfterMs: result.retryAfterMs }, 409);
  if (result.state === "reserved") return reply({ code: "YOURFIT_START_PENDING" }, 409);
  if (result.state === "used-today") return reply({ code: "YOURFIT_DAILY_LIMIT" }, 429);
  if (result.state === "granted") {
    // Tabs and retries for the same blocked request redeem a single credit.
    const rewardId = result.attemptId ? `yourfit_${result.attemptId}_${result.requestCount}` : `yourfit_${sessionId}`;
    if (uid) {
      const grant = await grantAdReward(uid, "analysis", rewardId, db, undefined, "yourfit");
      if ("error" in grant && (await grant.error.clone().json()).code !== "AD_NOT_NEEDED") return grant.error;
    } else {
      await guestAdReward(guestId!, readClientIp(request), true, rewardId, db, "analysis", undefined, "yourfit");
    }
    await ref.update({ promoGrantBooked: true });
    await recordAttemptAccess(result.attemptId, uid, guestId, "ad_access_granted", undefined, db);
  }
  const response = reply({ state: result.state === "booked" ? "granted" : result.state });
  return browserGuest && !existingGuest ? setGuestCookie(response, browserGuest) : response;
}

/** Start playback's timer, then book one credit after the minimum viewing time. */
export async function analysisPromo(request: Request, iosRoute = false) {
  try {
    const body = await request.json().catch(() => null);
    const platform = iosRoute ? "ios" : body?.platform;
    const validAction = platform === "web" ? ["start", "shown", "confirm"].includes(body?.action) : ["start", "complete"].includes(body?.action);
    if (!validRewardId(body?.sessionId) || !validAction ||
        (platform !== "web" && platform !== "android" && !iosRoute)) {
      return reply({ code: "INVALID_REQUEST" }, 400);
    }
    const { sessionId, action } = body;
    const legacyAndroid = platform === "android" && body.purchaseFallback !== true;
    const auth = body.idToken == null ? null : await requireSignedInUid(body.idToken);
    if (auth && "error" in auth) return auth.error;
    const uid = auth?.uid ?? null;
    const existingGuest = readGuestId(request);
    const webStart = platform === "web" && action === "start";
    const browserGuest = existingGuest ?? ((webStart || (uid && action === "start")) ? newGuestId() : null);
    const guestId = uid ? null : browserGuest;
    if (!uid && !guestId) return reply({ code: "AD_REQUIRED" }, 402);

    const db = adminDb();
    if (platform === "web") return await webAnalysisPromo(request, db, sessionId, action, body.attemptId, uid, existingGuest, browserGuest);
    const ref = db.collection("androidAnalysisRewards").doc(sessionId);
    const state = await db.runTransaction(async (tx) => {
      const session = (await tx.get(ref)).data();
      const now = Date.now();
      if (!session || (session.platform ?? "android") !== platform || session.uid !== uid || session.guestId !== guestId) return "denied";
      if (session.rewardTarget?.action !== "analysis" ||
          (legacyAndroid && !String(session.unit ?? "").startsWith("ca-app-pub-"))) return "denied";
      if (["granted", "redeeming", "redeemed"].includes(session.state) && session.redeemUntilMs > now) return "granted";
      if (session.state !== "pending" || typeof session.adDeadlineMs !== "number" || now >= session.adDeadlineMs) return "denied";
      if (legacyAndroid && action === "start") {
        if (typeof session.promoReadyAtMs !== "number") tx.update(ref, { promoReadyAtMs: now + ANALYSIS_PROMO_WATCH_MS });
        return "playing";
      }
      if (action === "start") {
        if (!browserGuest) return "denied";
        if (session.promoGuestId === browserGuest && typeof session.promoReadyAtMs === "number") return "playing";
        if (session.promoGuestId) return "denied";
        const availability = await reserveFirstAnalysisPromo(db, tx, uid, browserGuest, now);
        if (availability !== "eligible") {
          if (body.purchaseFallback === true) tx.update(ref, { purchaseOfferedAtMs: now });
          return availability;
        }
        tx.update(ref, { promoGuestId: browserGuest, promoReadyAtMs: now + ANALYSIS_PROMO_WATCH_MS });
        return "playing";
      }
      if (typeof session.promoReadyAtMs !== "number" || (!legacyAndroid && (!browserGuest || session.promoGuestId !== browserGuest))) return "denied";
      if (now < session.promoReadyAtMs) return "early";
      tx.update(ref, { state: "granted", completedAtMs: now, redeemUntilMs: now + ANDROID_AD_REDEMPTION_MS, rewardSource: "yourfit" });
      return "granted";
    });
    if (state === "denied") return reply({ code: "AD_UNAVAILABLE" }, 403);
    if (state === "used" || state === "analyzed") {
      const code = body.purchaseFallback === true ? "ANALYSIS_PURCHASE_REQUIRED" : "AD_UNAVAILABLE";
      const response = reply({ code }, 403);
      return browserGuest && !existingGuest ? setGuestCookie(response, browserGuest) : response;
    }
    if (state === "early") return reply({ code: "AD_CONFIRMATION_PENDING" }, 409);
    const response = reply({ state });
    return browserGuest && !existingGuest ? setGuestCookie(response, browserGuest) : response;
  } catch {
    return reply({ code: "AD_REWARD_FAILED" }, 503);
  }
}
