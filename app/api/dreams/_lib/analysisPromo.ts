import { Timestamp } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { ANALYSIS_PROMO_WATCH_MS } from "@/lib/analysisPromo";
import { validRewardId } from "@/lib/rewardedReceipt";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { reserveFirstAnalysisPromo } from "./accountHouseAd";
import { ANDROID_AD_REDEMPTION_MS } from "./androidReward";
import { markYourfitAttemptEligible, recordAttemptAccess } from "./analysisAttempts";
import { guestAdReward, newGuestId, readClientIp, readGuestId, setGuestCookie } from "./guestQuota";
import { requireSignedInUid } from "./requireUser";
import { grantAdReward } from "./subscription";

const WEB_SESSION_MS = 10 * 60_000;
const WEB_PROMO_STATE = "yourfitAnalysis";

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Start playback's timer, then book one credit after the minimum viewing time. */
export async function analysisPromo(request: Request, iosRoute = false) {
  try {
    const body = await request.json().catch(() => null);
    const platform = iosRoute ? "ios" : body?.platform;
    if (!validRewardId(body?.sessionId) || (body.action !== "start" && body.action !== "complete") ||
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
    const ref = db.collection("androidAnalysisRewards").doc(sessionId);
    const state = await db.runTransaction(async (tx) => {
      const session = (await tx.get(ref)).data();
      const now = Date.now();
      if (!session && webStart) {
        const availability = await reserveFirstAnalysisPromo(db, tx, uid, browserGuest!, now);
        if (availability !== "eligible") return availability;
        tx.create(ref, {
          platform, uid, guestId, state: WEB_PROMO_STATE,
          promoReadyAtMs: now + ANALYSIS_PROMO_WATCH_MS, adDeadlineMs: now + WEB_SESSION_MS,
          expiresAt: Timestamp.fromMillis(now + WEB_SESSION_MS),
        });
        return "playing";
      }
      if (!session || (session.platform ?? "android") !== platform || session.uid !== uid || session.guestId !== guestId) return "denied";
      if (platform !== "web") {
        if (session.rewardTarget?.action !== "analysis" ||
            (legacyAndroid && !String(session.unit ?? "").startsWith("ca-app-pub-"))) return "denied";
        if (["granted", "redeeming", "redeemed"].includes(session.state) && session.redeemUntilMs > now) return "granted";
        if (session.state !== "pending") return "denied";
      } else if (session.state !== WEB_PROMO_STATE) {
        return "denied";
      }
      if (typeof session.adDeadlineMs !== "number" || now >= session.adDeadlineMs) return webStart ? "used" : "denied";
      if (platform === "web" && session.promoGrantBooked) return "booked";
      if (webStart) return "used";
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
      if (typeof session.promoReadyAtMs !== "number" ||
          (platform !== "web" && !legacyAndroid && (!browserGuest || session.promoGuestId !== browserGuest))) return "denied";
      if (now < session.promoReadyAtMs) return "early";
      if (platform !== "web") {
        tx.update(ref, { state: "granted", completedAtMs: now, redeemUntilMs: now + ANDROID_AD_REDEMPTION_MS, rewardSource: "yourfit" });
      }
      return "granted";
    });
    if (state === "denied") return reply({ code: "AD_UNAVAILABLE" }, 403);
    if (state === "used" || state === "analyzed") {
      const code = platform === "web" ? (state === "used" ? "YOURFIT_ALREADY_SHOWN" : "ANALYSIS_ALREADY_USED")
        : body.purchaseFallback === true ? "ANALYSIS_PURCHASE_REQUIRED" : "AD_UNAVAILABLE";
      const response = reply({ code }, 403);
      return browserGuest && !existingGuest ? setGuestCookie(response, browserGuest) : response;
    }
    if (state === "early") return reply({ code: "AD_CONFIRMATION_PENDING" }, 409);
    if (platform === "web" && state === "playing") {
      await markYourfitAttemptEligible(body.attemptId, uid, guestId);
    }
    if (platform === "web" && state === "granted") {
      // A lost response or a second Complete request reuses the same credit.
      const rewardId = `yourfit_${sessionId}`;
      if (uid) {
        const grant = await grantAdReward(uid, "analysis", rewardId, db);
        if ("error" in grant && (await grant.error.clone().json()).code !== "AD_NOT_NEEDED") return grant.error;
      } else {
        await guestAdReward(guestId!, readClientIp(request), true, rewardId, db);
      }
      await ref.update({ promoGrantBooked: true });
      await recordAttemptAccess(body.attemptId, uid, guestId);
    }
    const response = reply({ state: state === "booked" ? "granted" : state });
    return browserGuest && !existingGuest ? setGuestCookie(response, browserGuest) : response;
  } catch {
    return reply({ code: "AD_REWARD_FAILED" }, 503);
  }
}
