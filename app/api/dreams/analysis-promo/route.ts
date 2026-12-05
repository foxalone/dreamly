import { Timestamp } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { ANALYSIS_PROMO_WATCH_MS } from "@/lib/analysisPromo";
import { validRewardId } from "@/lib/rewardedReceipt";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { WEB_ANALYSIS_VIDEO_RECEIPT, webAnalysisVideoShown } from "../_lib/accountHouseAd";
import { ANDROID_AD_REDEMPTION_MS } from "../_lib/androidReward";
import { markYourfitAttemptEligible, recordAttemptAccess } from "../_lib/analysisAttempts";
import { guestAdReward, newGuestId, readClientIp, readGuestId, setGuestCookie } from "../_lib/guestQuota";
import { requireSignedInUid } from "../_lib/requireUser";
import { grantAdReward } from "../_lib/subscription";

export const runtime = "nodejs";

const WEB_SESSION_MS = 10 * 60_000;
const WEB_PROMO_STATE = "yourfitAnalysis";

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Start playback's timer, then book one credit after the minimum viewing time. */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!validRewardId(body?.sessionId) || (body.action !== "start" && body.action !== "complete") ||
        (body.platform !== "web" && body.platform !== "android")) {
      return reply({ code: "INVALID_REQUEST" }, 400);
    }
    const { sessionId, action, platform } = body;
    const auth = body.idToken == null ? null : await requireSignedInUid(body.idToken);
    if (auth && "error" in auth) return auth.error;
    const uid = auth?.uid ?? null;
    const existingGuest = readGuestId(request);
    const webStart = platform === "web" && action === "start";
    const browserGuest = existingGuest ?? (webStart ? newGuestId() : null);
    const guestId = uid ? null : browserGuest;
    if (!uid && !guestId) return reply({ code: "AD_REQUIRED" }, 402);

    const db = adminDb();
    const ref = db.collection("androidAnalysisRewards").doc(sessionId);
    const state = await db.runTransaction(async (tx) => {
      const session = (await tx.get(ref)).data();
      const now = Date.now();
      if (!session && webStart) {
        const guestRef = db.collection("guestQuickSymbol").doc(browserGuest!);
        const grants = uid ? db.collection("users").doc(uid).collection("houseAdGrants") : null;
        const receiptRef = grants?.doc(WEB_ANALYSIS_VIDEO_RECEIPT);
        const [guest, receipt, legacy] = await Promise.all([
          tx.get(guestRef), receiptRef && tx.get(receiptRef), grants && tx.get(grants.doc("analysis")),
        ]);
        const browserSawVideo = webAnalysisVideoShown(guest.data());
        const accountSawVideo = !!receipt?.exists || legacy?.data()?.source === "yourfit";
        if (!browserSawVideo && !accountSawVideo) {
          if (Number(guest.data()?.used ?? 0) > 0 || guest.data()?.firstAnalysisNoAd === true || legacy?.data()?.blocked === true) {
            return "analyzed";
          }
          if (uid) {
            const attempts = db.collection("analysis_attempts").where("uid", "==", uid).where("status", "==", "succeeded").select().limit(1);
            if (!(await tx.get(attempts)).empty) return "analyzed";
            // Older journal readings predate the analysis-attempt log.
            const dreams = db.collection("users").doc(uid).collection("dreams").where("analysisAtMs", ">", 0).select().limit(1);
            if (!(await tx.get(dreams)).empty) return "analyzed";
          }
        }
        // Reserve the only viewing before the client loads the video.
        if (!browserSawVideo) tx.set(guestRef, { webYourfitAnalysisShownAtMs: now }, { merge: true });
        if (receiptRef && !receipt?.exists) tx.create(receiptRef, { shownAtMs: now });
        if (browserSawVideo || accountSawVideo) return "used";

        tx.create(ref, {
          platform, uid, guestId, state: WEB_PROMO_STATE,
          promoReadyAtMs: now + ANALYSIS_PROMO_WATCH_MS, adDeadlineMs: now + WEB_SESSION_MS,
          expiresAt: Timestamp.fromMillis(now + WEB_SESSION_MS),
        });
        return "playing";
      }
      if (!session || (session.platform ?? "android") !== platform || session.uid !== uid || session.guestId !== guestId) return "denied";
      if (platform === "android") {
        if (session.rewardTarget?.action !== "analysis" || !String(session.unit ?? "").startsWith("ca-app-pub-")) return "denied";
        if (["granted", "redeeming", "redeemed"].includes(session.state) && session.redeemUntilMs > now) return "granted";
        if (session.state !== "pending") return "denied";
      } else if (session.state !== WEB_PROMO_STATE) {
        return "denied";
      }
      if (typeof session.adDeadlineMs !== "number" || now >= session.adDeadlineMs) return webStart ? "used" : "denied";
      if (platform === "web" && session.promoGrantBooked) return "booked";
      if (webStart) return "used";
      if (action === "start") {
        if (typeof session.promoReadyAtMs !== "number") {
          tx.update(ref, { promoReadyAtMs: now + ANALYSIS_PROMO_WATCH_MS });
        }
        return "playing";
      }
      if (typeof session.promoReadyAtMs !== "number") return "denied";
      if (now < session.promoReadyAtMs) return "early";
      if (platform === "android") {
        tx.update(ref, { state: "granted", completedAtMs: now, redeemUntilMs: now + ANDROID_AD_REDEMPTION_MS, rewardSource: "yourfit" });
      }
      return "granted";
    });
    if (state === "denied") return reply({ code: "AD_UNAVAILABLE" }, 403);
    if (state === "used" || state === "analyzed") {
      const response = reply({ code: state === "used" ? "YOURFIT_ALREADY_SHOWN" : "ANALYSIS_ALREADY_USED" }, 403);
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
