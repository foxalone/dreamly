import { randomInt } from "node:crypto";
import type { Transaction } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { analyzedDreamCount, lunarPoint, MOON_THRESHOLD } from "@/lib/moon/model";
import { lunarPublicDreams } from "@/lib/moon/publicDreams";
import { cached, mapPins, ownerOf, publications, publicResidentId, summarize, verifyAccess } from "./_lib/residents";
import { moonVisitor } from "./_lib/visitor";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) ?? {};
    const identity = await moonVisitor(req, body.idToken);
    if ("error" in identity) return identity.error;
    const { visitor } = identity;
    const residentRequest = typeof body.resident === "string";
    if (!visitor) {
      return NextResponse.json({ eligible: false, count: 0, joined: false }, { status: residentRequest ? 403 : 200, headers });
    }
    const db = adminFirestore();
    const ownRequest = residentRequest && body.resident === publicResidentId(visitor.id);
    const ref = db.collection("moon_residents").doc(visitor.id);
    const readAccess = async (transaction?: Transaction) => {
      const membership = transaction ? await transaction.get(ref) : await ref.get();
      const prior = membership.exists && !transaction && !ownRequest ? cached(membership) : null;
      const verified = prior ? await verifyAccess(db, visitor, prior) : null;
      const rows = verified ?? await publications(db, visitor, transaction);
      const summary = verified && prior ? prior : summarize(rows);
      const state = { rows, summary, count: summary.count };
      const patch = { publicId: publicResidentId(visitor.id), pinV1: summary };
      if (membership.exists && !verified && (!prior || prior.count !== summary.count || prior.count >= MOON_THRESHOLD)) {
        if (transaction) transaction.update(ref, patch);
        else await ref.update(patch, { lastUpdateTime: membership.updateTime! }).catch(error => {
          if (error.code !== 9 && error.code !== 5) throw error;
        });
      }
      if (summary.count < MOON_THRESHOLD) return { ...state, point: null };
      if (membership.exists) {
        return { ...state, point: { lng: Number(membership.get("lng")), lat: Number(membership.get("lat")) } };
      }
      if (!transaction) return { ...state, point: null };
      const point = lunarPoint(randomInt(0, 1_000_000) / 1_000_000, randomInt(0, 1_000_000) / 1_000_000);
      transaction.create(ref, { ...point, ...patch, joinedAtMs: Date.now(), version: 1, ...(visitor.guestId ? { guestId: visitor.guestId } : {}) });
      return { ...state, point };
    };
    const { rows, summary, count, point } = body.join === true && !residentRequest
      ? await db.runTransaction(readAccess)
      : await readAccess();
    const eligible = count >= MOON_THRESHOLD;
    const accessBeforeJoining = async () => {
      const access = { eligible, count, joined: false };
      if (body.progress !== true || visitor.guestId) return NextResponse.json(access, { headers });

      const dreams = await db.collection("users").doc(visitor.id).collection("dreams")
        .where("analysisText", ">", "").select("analysisText", "sourceType", "deleted").get();
      const analyzedCount = analyzedDreamCount(dreams.docs.map(doc => doc.data()));
      return NextResponse.json({ ...access, analyzedCount }, { headers });
    };

    if (!point) {
      if (residentRequest) return NextResponse.json({ eligible, count, joined: false }, { status: 403, headers });
      return await accessBeforeJoining();
    }
    if (body.pins !== true && !residentRequest) return NextResponse.json({ eligible: true, count, joined: true, point }, { headers });
    if (residentRequest) {
      if (ownRequest) return NextResponse.json({ dreams: lunarPublicDreams(rows) }, { headers });
      const resident = /^[a-f0-9]{24}$/.test(body.resident)
        ? (await db.collection("moon_residents").where("publicId", "==", body.resident).select("guestId").limit(1).get()).docs[0]
        : undefined;
      if (!resident || publicResidentId(resident.id) !== body.resident) {
        return NextResponse.json({ error: "RESIDENT_NOT_FOUND" }, { status: 404, headers });
      }
      const published = await publications(db, ownerOf(resident));
      return NextResponse.json({ dreams: lunarPublicDreams(published) }, { headers });
    }
    const pins = await mapPins(db, visitor, summary, rows);
    return NextResponse.json({ eligible: true, count, joined: true, point, pins }, { headers });
  } catch (error) {
    console.error("Moon access failed", error);
    return NextResponse.json({ error: "MOON_UNAVAILABLE" }, { status: 503, headers });
  }
}
