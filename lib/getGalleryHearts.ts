import { FieldPath, type Firestore } from "firebase-admin/firestore";
import { galleryHeartCollection, isValidGalleryHeartSlugFormat, safeHeartCount, USER_GALLERY_HEARTS_COLLECTION } from "./galleryHearts";

export const HEART_BATCH = 24;

export function galleryIds(values: string[]) {
  if (values.length > HEART_BATCH || !values.every(isValidGalleryHeartSlugFormat)) return null;
  return [...new Set(values)];
}

export async function readGalleryHearts(db: Firestore, ids: string[], uid: string | null, guest: string | null) {
  const counts: Record<string, number> = Object.create(null);
  const liked: Record<string, boolean> = Object.create(null);
  if (!ids.length) return { counts, liked };
  if (!galleryIds(ids)) throw new Error("INVALID_GALLERY_IDS");
  const viewer = uid ? db.doc(`users/${uid}`) : guest ? db.doc(`guestQuickSymbol/${guest}`) : null;
  const groups = new Set(ids.map(galleryHeartCollection));
  // Query matching documents only. Missing count/like documents are common.
  await Promise.all([
    ...Array.from(groups, async group => {
      const keys = ids.filter(id => galleryHeartCollection(id) === group);
      const result = await db.collection(group).where(FieldPath.documentId(), "in", keys).select("count").get();
      for (const doc of result.docs) counts[doc.id] = safeHeartCount(doc.get("count"));
    }),
    viewer?.collection(USER_GALLERY_HEARTS_COLLECTION).where(FieldPath.documentId(), "in", ids).select().get()
      .then(result => { for (const doc of result.docs) liked[doc.id] = true; }),
  ]);
  return { counts, liked };
}
