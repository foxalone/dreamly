import type { MetadataRoute } from "next";
import { listDreamPageImageUrls } from "@/lib/getDreamPageImage";
import { listPublicPages, SITE_ORIGIN } from "@/lib/publicPages";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { LOCALES } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { earliestWorldDay, validateFeatured } from "@/lib/featuredHoroscope";
import featuredSample from "@/lib/featured-horoscope-sample.json";

/** Next.js writes image:loc as raw text; unescaped `&` in Storage URLs makes the XML invalid for GSC. */
function xmlSafeImageUrl(url: string): string {
  return url.replace(/&/g, "&amp;");
}

export const revalidate = 3600;

/**
 * Public dream pages (/dream/<id>) — every shared, not-deleted dream has a
 * permanent id and its own indexable page. Locale copies canonicalize to this
 * URL and are not listed. Newest 1000 keep the sitemap small; older dreams
 * stay indexed through the pages Google already crawled.
 */
async function sharedDreamPages(): Promise<MetadataRoute.Sitemap> {
  try {
    const snap = await adminFirestore()
      .collection("shared_dreams")
      .orderBy("sharedAtMs", "desc")
      .limit(1000)
      .select("deleted", "text", "sharedAtMs")
      .get();

    return snap.docs.flatMap((doc) => {
      const { deleted, text, sharedAtMs } = doc.data();
      if (deleted === true || !String(text ?? "").trim()) return [];
      const ms = Number(sharedAtMs);
      return [{
        url: `${SITE_ORIGIN}/dream/${doc.id}`,
        ...(Number.isFinite(ms) && ms > 0 ? { lastModified: new Date(ms) } : {}),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      }];
    });
  } catch (e) {
    // no admin credentials (local build) or a Firestore hiccup — the static
    // pages still make a valid sitemap
    console.error("sitemap: shared dream pages failed:", e);
    return [];
  }
}

async function featuredHoroscopePages(): Promise<MetadataRoute.Sitemap> {
  const days = new Set<string>();
  const today = earliestWorldDay();
  if (featuredSample.day <= today) days.add(featuredSample.day);
  try {
    const snap = await adminFirestore().collection("featured_horoscopes")
      .orderBy("day", "desc").limit(60)
      .select("day", "sign", "headline", "teaser", "opening", "relationships", "work", "wellbeing", "takeaway", "model", "publishedAtMs")
      .get();
    for (const doc of snap.docs) {
      try { const item = validateFeatured(doc.data()); if (item.day <= today) days.add(item.day); } catch { /* Skip invalid drafts. */ }
    }
  } catch (error) { console.error("sitemap: featured horoscope pages failed:", error); }
  return [...days].flatMap(day => LOCALES.map(locale => ({
    url: `${SITE_ORIGIN}${localePath(`/horoscope/daily/${day}`, locale)}`,
    lastModified: new Date(`${day}T10:00:00Z`),
    changeFrequency: "never" as const,
    priority: 0.45,
  })));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [imageBySlug, dreamPages, featuredPages] = await Promise.all([
    listDreamPageImageUrls(),
    sharedDreamPages(),
    featuredHoroscopePages(),
  ]);

  const staticPages = listPublicPages().map((page) => {
    const imageUrl =
      (page.slug && imageBySlug.get(page.slug)) ||
      (page.canonicalSlug && imageBySlug.get(page.canonicalSlug)) ||
      undefined;
    return {
      url: page.url,
      lastModified: page.lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      ...(imageUrl ? { images: [xmlSafeImageUrl(imageUrl)] } : {}),
    };
  });

  return [...staticPages, ...dreamPages, ...featuredPages];
}
