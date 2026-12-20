import { NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { MOON_THRESHOLD, publishedDreamCount } from "@/lib/moon/model";
import { shareBadgeFor } from "@/lib/shareBadges";
import { moonPublications, moonPublicationRows, moonVisitor } from "../_lib/visitor";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const unlockNotice = body?.kind === "android_unlock";
  if ((!unlockNotice && !/^[a-f0-9]{64}$/.test(String(body?.attemptId ?? ""))) ||
      !/^[a-f0-9-]{36}$/.test(String(body?.deliveryId ?? ""))) {
    return NextResponse.json({ code: "INVALID_REQUEST" }, { status: 400, headers });
  }

  try {
    const identity = await moonVisitor(request, body.idToken);
    if ("error" in identity) return identity.error;
    const { visitor } = identity;
    if (!visitor) return NextResponse.json({ status: "ineligible" }, { headers });

    const db = adminFirestore();
    const receipt = db.collection(unlockNotice ? "moon_android_unlock_notices" : "moon_analysis_invitations").doc(visitor.id);
    const result = await db.runTransaction(async tx => {
      const previous = (await tx.get(receipt)).data();
      if (previous) {
        return previous.deliveryId === body.deliveryId
          ? { status: "show", count: previous.count, character: previous.character }
          : { status: "already_shown" };
      }
      if (!unlockNotice) {
        const completed = (await tx.get(db.collection("analysis_attempts").doc(body.attemptId))).data();
        const ownsAttempt = visitor.guestId
          ? !completed?.uid && completed?.guestId === visitor.guestId
          : completed?.uid === visitor.id;
        if (!ownsAttempt || completed?.status !== "succeeded") return { status: "ineligible" };
      }

      const shares = await tx.get(moonPublications(db, visitor).select("ownerUid", "ownerDreamId", "ownerStoryId", "text", "deleted", "sourceType"));
      const count = publishedDreamCount(moonPublicationRows(shares.docs, visitor));
      if (count < MOON_THRESHOLD) return { status: "ineligible" };

      const character = shareBadgeFor(count).id;
      tx.create(receipt, { deliveryId: body.deliveryId, count, character, claimedAtMs: Date.now() });
      return { status: "show", count, character };
    });
    return NextResponse.json(result, { headers });
  } catch (error) {
    console.error("Moon invitation failed", error);
    return NextResponse.json({ code: "MOON_UNAVAILABLE" }, { status: 503, headers });
  }
}
