import { randomUUID } from "node:crypto";

export const DREAM_PAGE_IMAGE_STATE = "cache_revalidation/dreamPageImages";

function queueRefresh(db, transaction, slug) {
  transaction.set(db.doc(DREAM_PAGE_IMAGE_STATE), {
    pending: { [slug]: randomUUID() },
  }, { merge: true });
}

/** Shared by Next.js and the standalone image worker. Keep assignment time stable on retries. */
export async function saveDreamPageImage(db, slug, assignment, assignedAt) {
  const ref = db.collection("dreamPageImages").doc(slug);
  return db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(ref);
    const previous = snapshot.data();
    if (previous && ["imageJobId", "imageUrl", "subject"].every(
      (key) => String(previous[key] || "") === String(assignment[key] || ""),
    )) return false;
    transaction.set(ref, { ...assignment, slug, assignedAt }, { merge: true });
    queueRefresh(db, transaction, slug);
    return true;
  });
}

export async function removeDreamPageImage(db, slug) {
  const ref = db.collection("dreamPageImages").doc(slug);
  return db.runTransaction(async (transaction) => {
    if (!(await transaction.get(ref)).exists) return false;
    transaction.delete(ref);
    queueRefresh(db, transaction, slug);
    return true;
  });
}
