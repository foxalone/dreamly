import { randomUUID } from "node:crypto";
import { Timestamp } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { isNativePurchaseProof, nativeAnalysisProduct, nativePurchaseReceiptId, verifyNativeAnalysisPurchase } from "@/lib/nativeAnalysisPurchase";
import { validRewardId } from "@/lib/rewardedReceipt";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { readGuestId } from "../_lib/guestQuota";
import { requireSignedInUid } from "../_lib/requireUser";

export const runtime = "nodejs";
const PURCHASE_WINDOW_MS = 30 * 24 * 60 * 60_000;
const OFFER_WINDOW_MS = 15 * 60_000;

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const platform = body?.platform;
    if ((platform !== "android" && platform !== "ios") || !validRewardId(body?.sessionId) ||
        (body.action !== "prepare" && body.action !== "complete")) return reply({ code: "INVALID_REQUEST" }, 400);
    const auth = body.idToken == null ? null : await requireSignedInUid(body.idToken);
    if (auth && "error" in auth) return auth.error;
    const uid = auth?.uid ?? null;
    const guestId = uid ? null : readGuestId(request);
    if (!uid && !guestId) return reply({ code: "AD_REQUIRED" }, 402);

    const db = adminDb();
    const sessions = db.collection("androidAnalysisRewards");
    const ref = sessions.doc(body.sessionId);
    const owns = (session: FirebaseFirestore.DocumentData | undefined) =>
      session?.uid === uid && session.guestId === guestId && session.platform === platform &&
      session.rewardTarget?.action === "analysis";

    if (body.action === "prepare") {
      const productId = nativeAnalysisProduct(platform);
      if (!productId) return reply({ code: "PURCHASE_UNAVAILABLE" }, 503);
      const freshId = randomUUID();
      const purchase = await db.runTransaction(async tx => {
        const ad = (await tx.get(ref)).data();
        const now = Date.now();
        if (!ad || !owns(ad) || ad.state !== "pending" || typeof ad.purchaseOfferedAtMs !== "number" ||
            now - ad.purchaseOfferedAtMs > OFFER_WINDOW_MS) return null;
        if (validRewardId(ad.purchaseSessionId)) {
          const pending = (await tx.get(sessions.doc(ad.purchaseSessionId))).data();
          return pending && owns(pending) && pending.state === "purchasePending" && pending.purchaseExpiresAtMs > now
            ? { productId: pending.productId, sessionId: ad.purchaseSessionId } : null;
        }
        const expiresAtMs = now + PURCHASE_WINDOW_MS;
        tx.create(sessions.doc(freshId), {
          uid, guestId, platform, rewardTarget: ad.rewardTarget, productId, state: "purchasePending",
          purchaseExpiresAtMs: expiresAtMs, expiresAt: Timestamp.fromMillis(expiresAtMs),
        });
        tx.update(ref, { purchaseSessionId: freshId });
        return { productId, sessionId: freshId };
      });
      return purchase ? reply(purchase) : reply({ code: "PURCHASE_UNAVAILABLE" }, 409);
    }

    const proof = body.proof;
    if (!isNativePurchaseProof(platform, proof)) return reply({ code: "INVALID_REQUEST" }, 400);
    const receiptId = nativePurchaseReceiptId(platform, proof);
    const receiptRef = db.collection("nativeAnalysisPurchaseReceipts").doc(receiptId);
    const [candidate, receipt] = await Promise.all([ref.get(), receiptRef.get()]);
    const purchase = candidate.data();
    if (!purchase || !owns(purchase)) return reply({ code: "PURCHASE_UNVERIFIED" }, 403);
    if (receipt.exists) {
      return receipt.data()?.sessionId === ref.id && purchase.purchaseReceiptId === receiptId
        ? reply({ state: "granted" }) : reply({ code: "PURCHASE_UNVERIFIED" }, 403);
    }
    if (purchase.state !== "purchasePending" || purchase.purchaseExpiresAtMs <= Date.now() ||
        typeof purchase.productId !== "string") return reply({ code: "PURCHASE_UNVERIFIED" }, 403);
    if (!await verifyNativeAnalysisPurchase(platform, proof, purchase.productId, ref.id)) {
      return reply({ code: "PURCHASE_UNVERIFIED" }, 403);
    }
    const granted = await db.runTransaction(async tx => {
      const [current, existing] = await Promise.all([tx.get(ref), tx.get(receiptRef)]);
      const data = current.data();
      if (!data || !owns(data)) return false;
      if (existing.exists) return existing.data()?.sessionId === ref.id && data.purchaseReceiptId === receiptId;
      const now = Date.now();
      if (data.state !== "purchasePending" || data.purchaseExpiresAtMs <= now || data.productId !== purchase.productId) return false;
      const redeemUntilMs = now + PURCHASE_WINDOW_MS;
      tx.create(receiptRef, { platform, sessionId: ref.id, productId: data.productId, createdAtMs: now });
      tx.update(ref, { state: "granted", rewardSource: "purchase", purchaseReceiptId: receiptId,
        completedAtMs: now, redeemUntilMs, expiresAt: Timestamp.fromMillis(redeemUntilMs) });
      return true;
    });
    return granted ? reply({ state: "granted" }) : reply({ code: "PURCHASE_UNVERIFIED" }, 403);
  } catch {
    return reply({ code: "PURCHASE_UNAVAILABLE" }, 503);
  }
}
