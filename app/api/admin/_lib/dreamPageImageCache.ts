import { FieldValue, type Firestore } from "firebase-admin/firestore";
import { revalidatePath, revalidateTag } from "next/cache";
import { adminDb } from "./firebaseAdmin";
import { getDreamEntry } from "@/lib/dream-dictionary";
import { changedDreamPageImages, dreamPageImageFingerprint, dreamPageImagePaths } from "@/lib/dreamPageImageCache";
import { notifyIndexNow } from "@/lib/indexnow";
import { DREAM_PAGE_IMAGE_COLLECTION } from "@/lib/dreamPageImage";
import { DREAM_PAGE_IMAGE_STATE } from "@/lib/dreamPageImageStore.mjs";
import { DREAM_PAGE_IMAGE_CATALOG_TAG } from "@/lib/getDreamPageImage";

type RefreshState = {
  hashes?: Record<string, string | null>;
  pending?: Record<string, string>;
  checkedHour?: number;
};

export async function refreshDreamPageImageCache(
  slugs?: string[],
  dependencies: {
    db: Firestore;
    invalidate: (path: string) => void;
    invalidateCatalog?: () => void;
    /** IndexNow ping for the public pages that just changed. Secondary: must never throw into the caller. */
    notify?: (paths: string[]) => Promise<unknown>;
    now?: () => number;
  } = {
    db: adminDb(),
    invalidate: revalidatePath,
    invalidateCatalog: () => revalidateTag(DREAM_PAGE_IMAGE_CATALOG_TAG, { expire: 0 }),
  },
) {
  const { db, invalidate, invalidateCatalog, notify = (paths) => notifyIndexNow(paths, { reason: "page-image" }), now = Date.now } = dependencies;
  const stateRef = db.doc(DREAM_PAGE_IMAGE_STATE);
  const state = (await stateRef.get()).data() as RefreshState | undefined;
  const previous = state?.hashes ?? {};
  const pending = state?.pending ?? {};
  const hour = Math.floor(now() / 3_600_000);
  const fullCheck = !slugs && (state?.checkedHour ?? -1) < hour;
  const requested = [...new Set(slugs ?? Object.keys(pending))];
  const valid = requested.filter((slug) => !!getDreamEntry(slug));
  if (!fullCheck && !requested.length) return { changed: 0, paths: 0 };

  const current: Record<string, string | null> = {};
  const images = db.collection(DREAM_PAGE_IMAGE_COLLECTION);
  if (fullCheck) {
    // Reconcile console edits and older workers even when no change was queued.
    const source = await images.select("imageUrl", "imageJobId", "subject", "assignedAt").get();
    for (const doc of source.docs) {
      if (getDreamEntry(doc.id)) current[doc.id] = dreamPageImageFingerprint(doc.data());
    }
    for (const slug of Object.keys(previous)) {
      if (!(slug in current)) current[slug] = null;
    }
  } else {
    await Promise.all(valid.map(async (slug) => {
      const source = await images.doc(slug).get();
      current[slug] = dreamPageImageFingerprint(source.data());
    }));
  }

  const changed = fullCheck ? [...new Set([
    ...valid,
    ...changedDreamPageImages(previous, current).filter((slug) => !!getDreamEntry(slug)),
  ])] : valid;
  const paths = dreamPageImagePaths(changed);
  if (changed.length) invalidateCatalog?.();
  for (const path of paths) invalidate(path);

  // An overlapping write must retain its own queue entry, even if one of the
  // refreshes has already acknowledged the previous version.
  await db.runTransaction(async (transaction) => {
    const latest = (await transaction.get(stateRef)).data() as RefreshState | undefined;
    const hashes: Record<string, string | null> = {};
    const acknowledged: Record<string, FieldValue> = {};
    for (const slug of changed) {
      if (latest?.pending?.[slug] !== pending[slug]) continue;
      if ((latest?.hashes?.[slug] ?? null) !== (previous[slug] ?? null)) continue;
      hashes[slug] = current[slug] ?? null;
    }
    for (const slug of requested) {
      if (pending[slug] && latest?.pending?.[slug] === pending[slug]) {
        acknowledged[slug] = FieldValue.delete();
      }
    }
    const updates: Record<string, unknown> = {};
    if (Object.keys(hashes).length) updates.hashes = hashes;
    if (Object.keys(acknowledged).length) updates.pending = acknowledged;
    if (fullCheck && (latest?.checkedHour ?? -1) < hour) updates.checkedHour = hour;
    if (Object.keys(updates).length) transaction.set(stateRef, updates, { merge: true });
  });

  if (changed.length) {
    try {
      await notify(paths);
    } catch (error) {
      console.warn("[indexnow:page-image] notification failed", error instanceof Error ? error.message : error);
    }
  }
  return { changed: changed.length, paths: paths.length };
}
