import { randomInt, createHash } from "node:crypto";
import type { Transaction } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { analyzedDreamCount, lunarPoint, MOON_THRESHOLD, publishedDreamCount } from "@/lib/moon/model";
import { lunarPublicDreams, lunarDreamSummary } from "@/lib/moon/publicDreams";
import { shareBadgeFor } from "@/lib/shareBadges";
import { moonPublications, moonPublicationRows, moonVisitor, type MoonVisitor } from "./_lib/visitor";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };
const publicResidentId = (id: string) => createHash("sha256").update(`moon:${id}`).digest("hex").slice(0, 24);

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
    const readPublications = async (owner: MoonVisitor, transaction?: Transaction) => {
      const query = moonPublications(db, owner);
      const snapshot = transaction ? await transaction.get(query) : await query.get();
      return moonPublicationRows(snapshot.docs, owner);
    };

    // Check the publication threshold in the same transaction as first entry.
    const ref = db.collection("moon_residents").doc(visitor.id);
    const readAccess = async (transaction?: Transaction) => {
      const shares = await readPublications(visitor, transaction);
      const count = publishedDreamCount(shares);
      if (count < MOON_THRESHOLD) return { shares, count, point: null };

      const membership = transaction ? await transaction.get(ref) : await ref.get();
      if (membership.exists) {
        const point = { lng: Number(membership.get("lng")), lat: Number(membership.get("lat")) };
        return { shares, count, point };
      }
      if (!transaction) return { shares, count, point: null };

      const point = lunarPoint(randomInt(0, 1_000_000) / 1_000_000, randomInt(0, 1_000_000) / 1_000_000);
      transaction.create(ref, { ...point, joinedAtMs: Date.now(), version: 1, ...(visitor.guestId ? { guestId: visitor.guestId } : {}) });
      return { shares, count, point };
    };
    const { shares, count, point } = body.join === true && !residentRequest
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
    const residents = await db.collection("moon_residents").get();
    const publicationsByResident = (resident: typeof residents.docs[number]) => {
      if (resident.id === visitor.id) return shares;
      const guestId = resident.get("guestId");
      return readPublications({ id: resident.id, guestId: typeof guestId === "string" ? guestId : undefined });
    };
    if (residentRequest) {
      const resident = residents.docs.find(doc => publicResidentId(doc.id) === body.resident);
      if (!resident) return NextResponse.json({ error: "RESIDENT_NOT_FOUND" }, { status: 404, headers });
      const published = await publicationsByResident(resident);
      return NextResponse.json({ dreams: lunarPublicDreams(published) }, { headers });
    }
    const pins = [];
    // One current sharing-level character per resident. Never read private diaries.
    for (let offset = 0; offset < residents.docs.length; offset += 6) {
      const batch = await Promise.all(residents.docs.slice(offset, offset + 6).map(async resident => {
        const published = await publicationsByResident(resident);
        const sharedCount = publishedDreamCount(published);
        const summary = lunarDreamSummary(lunarPublicDreams(published));
        return {
          ...summary,
          joinedAtMs: Number(resident.get("joinedAtMs")) || 0,
          id: publicResidentId(resident.id),
          lng: Number(resident.get("lng")), lat: Number(resident.get("lat")),
          character: shareBadgeFor(sharedCount).id, dreams: sharedCount, mine: resident.id === visitor.id,
        };
      }));
      pins.push(...batch);
    }
    return NextResponse.json({ eligible: true, count, joined: true, point, pins }, { headers });
  } catch (error) {
    console.error("Moon access failed", error);
    return NextResponse.json({ error: "MOON_UNAVAILABLE" }, { status: 503, headers });
  }
}
