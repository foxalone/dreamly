import { ALL_DREAM_ENTRIES, PARENT_DREAMS, POPULAR_DREAM_SLUGS, getDreamEntry, type DreamEntry } from "@/lib/dream-dictionary";
import { findDreamEntryFromSubject } from "@/lib/dreamImageTarget";
import { dictionarySlugFor } from "@/lib/gscVideoMatch";

export const AUTO_USED_SLUGS_COLLECTION = "adminUsedDictionarySlugs";
export const AUTO_CONTENT_CREATED_BY = "auto-dictionary";
export const AUTO_TOPIC_LOOKBACK = 7;

export function videoTopicForEntry(entry: DreamEntry) {
  return entry.title;
}

export function imageSubjectForEntry(entry: DreamEntry) {
  return entry.name;
}

export function collectUsedSlugs(inputs: {
  topics?: Array<string | null | undefined>;
  subjects?: Array<string | null | undefined>;
  slugs?: Array<string | null | undefined>;
}) {
  const used = new Set<string>();
  for (const slug of inputs.slugs ?? []) {
    const cleaned = String(slug || "").trim();
    if (cleaned) used.add(cleaned);
  }
  for (const topic of inputs.topics ?? []) {
    const slug = dictionarySlugFor(String(topic || ""));
    if (slug) used.add(slug);
  }
  for (const subject of inputs.subjects ?? []) {
    const text = String(subject || "").trim();
    if (!text) continue;
    const fromSubject = findDreamEntryFromSubject(text);
    if (fromSubject) used.add(fromSubject.slug);
    const fromMatch = dictionarySlugFor(text);
    if (fromMatch) used.add(fromMatch);
  }
  return used;
}

function videoTopicFamilies(entry: DreamEntry) {
  // Both reptiles have dictionary pages and variants, but make very similar videos.
  return (entry.comboOf ?? [entry.parentSlug ?? entry.slug])
    .map((slug) => slug === "alligator" ? "crocodile" : slug);
}

/** Recent automatic selections are passed in newest-first order. */
export function pickUnusedDictionaryEntry(usedSlugs: Iterable<string>, recentSlugs: readonly string[] = []): DreamEntry {
  const used = new Set([...usedSlugs, ...recentSlugs]);
  const popular = new Set<string>(POPULAR_DREAM_SLUGS);
  const bySlug = (left: DreamEntry, right: DreamEntry) => left.slug.localeCompare(right.slug);
  const unused = [
    ...POPULAR_DREAM_SLUGS.map(getDreamEntry).filter((entry): entry is DreamEntry => !!entry && !entry.parentSlug),
    ...PARENT_DREAMS.filter((entry) => !popular.has(entry.slug)).sort(bySlug),
    ...ALL_DREAM_ENTRIES.filter((entry) => entry.parentSlug).sort(bySlug),
  ].filter((entry) => !used.has(entry.slug));
  if (unused.length === 0) throw new Error("NO_UNUSED_DICTIONARY_ENTRY");

  const recent = recentSlugs.map(getDreamEntry).filter((entry): entry is DreamEntry => Boolean(entry?.slug))
    .slice(0, AUTO_TOPIC_LOOKBACK);
  if (recent.length === 0) return unused[0];

  const recentFamilies = new Set(recent.flatMap(videoTopicFamilies));
  const previousFamilies = new Set(videoTopicFamilies(recent[0]));
  const fresh = unused.filter((entry) => videoTopicFamilies(entry).every((family) => !recentFamilies.has(family)));
  const different = fresh.length ? fresh : unused.filter((entry) =>
    videoTopicFamilies(entry).every((family) => !previousFamilies.has(family)));
  const candidates = different.length ? different : unused;

  const categoryAge = (entry: DreamEntry) => {
    const index = recent.findIndex((previous) => previous.category === entry.category);
    return index < 0 ? recent.length : index;
  };
  // Sorting is stable, so category ties keep the existing popular/parent priority.
  return candidates.sort((left, right) => categoryAge(right) - categoryAge(left))[0];
}

export function autoContentPreview(entry: DreamEntry) {
  return {
    slug: entry.slug,
    title: entry.title,
    topic: videoTopicForEntry(entry),
    subject: imageSubjectForEntry(entry),
    pagePath: `/dreams/${entry.slug}`,
  };
}
