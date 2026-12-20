import { createHash } from "node:crypto";
import type { DocumentSnapshot, Firestore, Transaction } from "firebase-admin/firestore";
import { MOON_THRESHOLD } from "@/lib/moon/model";
import { lunarPublicDreams, lunarDreamSummary, type PublicDreamRow } from "@/lib/moon/publicDreams";
import { shareBadgeFor } from "@/lib/shareBadges";
import { moonPublications, moonPublicationRows, type MoonVisitor } from "./visitor";

export const publicResidentId = (id: string) => createHash("sha256").update(`moon:${id}`).digest("hex").slice(0, 24);

export function ownerOf(doc: DocumentSnapshot): MoonVisitor {
  const guestId = doc.get("guestId");
  return { id: doc.id, guestId: typeof guestId === "string" ? guestId : undefined };
}

export async function publications(db: Firestore, owner: MoonVisitor, tx?: Transaction) {
  const query = moonPublications(db, owner);
  return moonPublicationRows((tx ? await tx.get(query) : await query.get()).docs, owner);
}

// Cache only derived public metadata. Text and access are always verified live.
export function summarize(rows: PublicDreamRow[]) {
  const dreams = lunarPublicDreams(rows);
  return {
    count: dreams.length, topEmojis: lunarDreamSummary(dreams).topEmojis,
    ids: dreams.slice(0, MOON_THRESHOLD).map(d => d.id), builtAt: Date.now(),
  };
}
type Summary = ReturnType<typeof summarize>;

export function cached(doc: DocumentSnapshot): Summary | null {
  const summary = doc.get("pinV1") as Summary | undefined;
  return summary && summary.builtAt > Date.now() - 86400000 ? summary : null;
}

export function verifiedRows(docs: DocumentSnapshot[], owner: MoonVisitor) {
  return docs.flatMap(doc => {
    const data = doc.data();
    if (!data || (owner.guestId ? data.ownerGuestId !== owner.guestId || data.ownerUid : data.ownerUid !== owner.id)) return [];
    return [{ id: doc.id, data }];
  });
}

const fields = ["ownerUid", "ownerGuestId", "ownerDreamId", "ownerStoryId", "text", "deleted", "sourceType"];
export async function verifyAccess(db: Firestore, owner: MoonVisitor, summary: Summary) {
  if (summary.ids.length !== MOON_THRESHOLD) return null;
  const docs = await db.getAll(...summary.ids.map(id => db.collection("shared_dreams").doc(id)), { fieldMask: fields });
  const rows = verifiedRows(docs, owner);
  return lunarPublicDreams(rows).length === MOON_THRESHOLD ? rows : null;
}

export async function mapPins(db: Firestore, visitor: MoonVisitor, own: Summary, ownRows: PublicDreamRow[]) {
  const residents = await db.collection("moon_residents")
    .select("lng", "lat", "guestId", "joinedAtMs", "pinV1").get();
  const pins = [];
  for (let offset = 0; offset < residents.size; offset += 12) {
    const batch = residents.docs.slice(offset, offset + 12);
    const results = await Promise.all(batch.map(async doc => {
      if (doc.id === visitor.id) return { summary: own, rows: ownRows };
      const summary = cached(doc);
      if (summary) return { summary, rows: null };
      // An invalidation or concurrent rebuild must not be overwritten by an older snapshot.
      return db.runTransaction(async tx => {
        const current = await tx.get(doc.ref);
        if (!current.exists) return null;
        const fresh = cached(current);
        if (fresh) return { summary: fresh, rows: null };
        const rows = await publications(db, ownerOf(current), tx);
        const rebuilt = summarize(rows);
        tx.update(doc.ref, { pinV1: rebuilt, publicId: publicResidentId(doc.id) });
        return { summary: rebuilt, rows };
      });
    }));
    const ids = results.flatMap(r => r && !r.rows && r.summary.ids.length ? [r.summary.ids[0]] : []);
    const latest = ids.length ? await db.getAll(...[...new Set(ids)].map(id => db.collection("shared_dreams").doc(id)), { fieldMask: fields }) : [];
    for (const [i, doc] of batch.entries()) {
      const result = results[i];
      if (!result) continue;
      const { summary, rows } = result;
      const source = rows ?? verifiedRows(latest.filter(d => d.id === summary.ids[0]), ownerOf(doc));
      const first = source.find(row => row.id === summary.ids[0]);
      pins.push({
        id: publicResidentId(doc.id), mine: doc.id === visitor.id,
        joinedAtMs: Number(doc.get("joinedAtMs")) || 0, lng: Number(doc.get("lng")), lat: Number(doc.get("lat")),
        character: shareBadgeFor(summary.count).id, dreams: summary.count, topEmojis: summary.topEmojis,
        latest: first ? lunarDreamSummary(lunarPublicDreams([first])).latest : null,
      });
    }
  }
  return pins;
}
