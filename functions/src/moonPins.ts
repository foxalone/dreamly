import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { FieldValue, getFirestore, type DocumentData } from "firebase-admin/firestore";
import { onDocumentWritten } from "firebase-functions/v2/firestore";

function source(data?: DocumentData) {
  if (!data || data.deleted === true || data.sourceType === "story" || data.ownerStoryId ||
      typeof data.text !== "string" || !data.text.trim()) return null;
  const owner = data.ownerUid || (data.ownerGuestId && typeof data.ownerGuestId === "string"
    ? `guest-${createHash("sha256").update(data.ownerGuestId).digest("hex")}` : null);
  if (typeof owner !== "string" || !owner || owner.includes("/") || owner === "." || owner === ".." || Buffer.byteLength(owner) > 1500) return null;
  // Text is read live. Likes, translations and edits to non-empty text do not change the summary.
  return { owner, dream: data.ownerDreamId, shared: data.sharedAtMs, emojis: data.emojis };
}

export function affectedResidents(before?: DocumentData, after?: DocumentData) {
  const a = source(before), b = source(after);
  if (isDeepStrictEqual(a, b)) return [];
  return [...new Set([a, b].flatMap(value => value ? [value.owner] : []))];
}

export const invalidateMoonPin = onDocumentWritten(
  { document: "shared_dreams/{dreamId}", region: "us-central1", retry: true },
  async event => {
    const owners = affectedResidents(event.data?.before.data(), event.data?.after.data());
    await Promise.all(owners.map(async id => {
      try {
        // Never create membership for non-residents. Repeated invalidations are safe.
        await getFirestore().collection("moon_residents").doc(id).update({ pinV1: FieldValue.delete() });
      } catch (error) {
        if ((error as { code?: number }).code !== 5) throw error;
      }
    }));
  },
);
