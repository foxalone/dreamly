import { cache } from "react";
import { unstable_cache } from "next/cache";
import { optionalPageData } from "@/lib/optionalPageData";
import type { Firestore } from "firebase-admin/firestore";
import { adminDb } from "@/app/api/admin/_lib/firebaseAdmin";
import { getDreamEntry } from "@/lib/dream-dictionary";
import {
  DREAM_PAGE_IMAGE_COLLECTION,
  dreamPageImageAlt,
  type DreamPageImageAssignment,
} from "@/lib/dreamPageImage";

type StoredAssignment = {
  imageUrl?: string;
  subject?: string;
  imageJobId?: string;
  assignedAt?: { toDate?: () => Date } | string | null;
};

function assignedAtIso(value: StoredAssignment["assignedAt"]) {
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? new Date(parsed).toISOString() : "";
  }
  const date = value?.toDate?.();
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : "";
}

function assignmentFromData(slug: string, data: StoredAssignment | undefined): DreamPageImageAssignment | null {
  const imageUrl = String(data?.imageUrl || "");
  if (!imageUrl) return null;
  const entry = getDreamEntry(slug);
  return {
    slug,
    imageJobId: String(data?.imageJobId || ""),
    imageUrl,
    subject: String(data?.subject || ""),
    alt: dreamPageImageAlt(entry?.name || data?.subject || ""),
    assignedAt: assignedAtIso(data?.assignedAt),
  };
}

export async function readDreamPageImageAssignment(
  slug: string, db?: Firestore,
): Promise<DreamPageImageAssignment | null> {
  const cleaned = slug.trim();
  if (!cleaned || !getDreamEntry(cleaned)) return null;
  try {
    const snapshot = await (db ?? adminDb()).collection(DREAM_PAGE_IMAGE_COLLECTION).doc(cleaned).get();
    if (!snapshot.exists) return null;
    return assignmentFromData(cleaned, snapshot.data() as StoredAssignment | undefined);
  } catch (error) {
    console.error("[dreamPageImage]", error);
    // A failed read is not a removed image. API/admin callers need the error;
    // the public-page wrapper below serves an uncached fallback and retries.
    throw error;
  }
}

export const DREAM_PAGE_IMAGE_CATALOG_TAG = "dream-page-image-catalog";

const readCatalog = unstable_cache(async () => {
  const snapshot = await adminDb().collection(DREAM_PAGE_IMAGE_COLLECTION)
    .select("imageUrl", "imageJobId", "subject", "assignedAt").get();
  return snapshot.docs.flatMap((doc) => {
    const image = assignmentFromData(doc.id, doc.data());
    return image ? [image] : [];
  });
}, [DREAM_PAGE_IMAGE_CATALOG_TAG], { tags: [DREAM_PAGE_IMAGE_CATALOG_TAG], revalidate: 86400 });

export const getDreamPageImage = cache(async (slug: string) =>
  optionalPageData("image", async () => {
    const cleaned = slug.trim();
    if (!cleaned || !getDreamEntry(cleaned)) return null;
    return (await readCatalog()).find((image) => image.slug === cleaned) ?? null;
  }, null),
);

export async function listDreamPageImageUrls(): Promise<Map<string, string>> {
  return new Map((await listDreamPageImages()).map(({ slug, imageUrl }) => [slug, imageUrl]));
}

export const listDreamPageImages = cache((strict = false) =>
  strict ? readCatalog() : optionalPageData("image catalog", readCatalog, []),
);
