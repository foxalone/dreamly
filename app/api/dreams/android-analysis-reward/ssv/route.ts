import { adMobTimestampMs, configuredAdMobUnit, matchesAdMobUnit, verifyAdMobCallback } from "@/lib/admobSsv";
import { iosTreasureChallenge, rewardSessions } from "@/app/api/android/treasure/reward/session";
import { validRewardId } from "@/lib/rewardedReceipt";
import { ANDROID_AD_REDEMPTION_MS } from "../../_lib/androidReward";
import { adminDb } from "../../../admin/_lib/firebaseAdmin";
import { recordAttemptAccess } from "../../_lib/analysisAttempts";
import { guestAdRewardForNetwork } from "../../_lib/guestQuota";
import { grantAdReward } from "../../_lib/subscription";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const androidUnit = configuredAdMobUnit();
  const iosUnit = configuredAdMobUnit("ios");
  if (!androidUnit && !iosUnit) return new Response(null, { status: 503 });
  try {
    const params = await verifyAdMobCallback(req.url);
    if (!params) return new Response(null, { status: 400 });
    const adUnit = params.get("ad_unit");
    const sessionId = params.get("custom_data");
    // The AdMob console signs its URL test with a placeholder unit and no reward session.
    if (adUnit === "1234567890" && sessionId === null && !params.has("user_id")) {
      return new Response(null, { status: 200 });
    }
    if (![androidUnit, iosUnit].some(unit => matchesAdMobUnit(adUnit, unit))) {
      return new Response(null, { status: 400 });
    }

    const challenge = iosTreasureChallenge(sessionId);
    if (challenge && (!iosUnit || !matchesAdMobUnit(adUnit, iosUnit))) return new Response(null, { status: 400 });
    if (!challenge && !validRewardId(sessionId)) return new Response(null, { status: 200 });
    const transactionId = params.get("transaction_id");
    const time = adMobTimestampMs(params.get("timestamp"));
    if (!transactionId || !/^[0-9a-f]{16,128}$/i.test(transactionId) ||
        !Number.isSafeInteger(time) || time > Date.now() + 5 * 60_000 || params.get("reward_amount") !== "1") {
      return new Response(null, { status: 400 });
    }

    const db = adminDb();
    if (challenge) {
      const ref = db.collection(rewardSessions).doc(challenge);
      await db.runTransaction(async transaction => {
        const session = (await transaction.get(ref)).data();
        const now = Date.now();
        if (!session || session.platform !== "ios" || session.unit !== iosUnit || session.state !== "pending" ||
            time < session.createdAtMs - 60_000 || time > session.deadlineMs || now > session.deadlineMs) return;
        transaction.update(ref, { state: "verified", transactionId, verifiedAtMs: now });
      });
      return new Response(null, { status: 200 });
    }

    if (!validRewardId(sessionId)) return new Response(null, { status: 200 });
    const ref = db.collection("androidAnalysisRewards").doc(sessionId);
    const session = (await ref.get()).data();
    const unit = session?.platform === "ios" ? iosUnit : androidUnit;
    if (!session || !unit || session.unit !== unit || !matchesAdMobUnit(adUnit, unit) ||
        session.state !== "pending" ||
        time < session.createdAtMs - 60_000 || time > session.adDeadlineMs ||
        Date.now() > session.expiresAt.toMillis()) {
      return new Response(null, { status: 200 });
    }

    if (session.rewardTarget) {
      await db.runTransaction(async (tx) => {
        if ((await tx.get(ref)).data()?.state !== "pending") return;
        const completedAtMs = Date.now();
        tx.update(ref, { state: "granted", transactionId, completedAtMs, redeemUntilMs: completedAtMs + ANDROID_AD_REDEMPTION_MS });
      });
      return new Response(null, { status: 200 });
    }

    const receiptId = `admob_${sessionId}`;
    let state: "granted" | "limit" | "ready";
    if (session.uid) {
      const grant = await grantAdReward(session.uid, session.translation ? "translate" : "analysis", receiptId, db, session.translation);
      if ("error" in grant) {
        const { code } = await grant.error.json();
        if (code === "AD_DAILY_LIMIT") state = "limit";
        else if (code === "AD_NOT_NEEDED") state = "ready";
        else return new Response(null, { status: 503 });
      } else {
        state = "granted";
      }
    } else {
      const grant = await guestAdRewardForNetwork(session.guestId, session.networkHash, true, receiptId, db,
        session.translation ? "translate" : "analysis", session.translation);
      state = grant.credits > 0 || grant.replayed ? "granted" : "limit";
    }
    const changed = await db.runTransaction(async (tx) => {
      if ((await tx.get(ref)).data()?.state !== "pending") return false;
      tx.update(ref, { state, transactionId, completedAtMs: Date.now() });
      return true;
    });
    if (changed && state === "granted" && !session.translation) {
      await recordAttemptAccess(session.attemptId, session.uid, session.guestId);
    }
    return new Response(null, { status: 200 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
