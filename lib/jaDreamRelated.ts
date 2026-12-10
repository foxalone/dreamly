import { getCombosForSymbol, getDreamEntry, getDreamVariations, getParentEntry, getRelatedDreams } from "./dream-dictionary";
import { getJapaneseDreamUpdatedAt, JA_WEB_DREAM_SLUGS, type JaWebDreamSlug } from "./jaPilotPaths";

const published = new Set<string>(JA_WEB_DREAM_SLUGS);
const articleLinkLimit = 6;

function isPublished(slug: string): slug is JaWebDreamSlug {
  return published.has(slug);
}

// Some closely related scenes are filed under different symbols in the source dictionary.
const relatedScenes: Partial<Record<JaWebDreamSlug, JaWebDreamSlug[]>> = {
  funeral: ["cemetery", "visiting-a-grave", "flowers-on-a-grave"],
  "dead-relative": ["deceased-mother", "deceased-father", "deceased-grandparent"],
  "dead-person": ["dead-relative", "deceased-grandparent", "visiting-a-grave"],
  "snake-and-water": ["snakes-in-water", "clear-water", "dirty-water"],
  "snakes-in-water": ["snake-and-water"],
  "car-accident": ["car-crash", "brake-failure"],
  "car-crash": ["car-accident", "brake-failure"],
  "car-in-water": ["falling-into-water", "water", "drowning"],
  "child-in-danger": ["lost-child", "lost-baby", "protecting-your-sister"],
  "lost-child": ["child-in-danger", "lost-baby"],
  "escaping-prison": ["breaking-out-of-prison", "locked-in-prison"],
  "breaking-out-of-prison": ["escaping-prison", "locked-in-prison"],
  "forest-animals": ["deer", "fox", "monkey"],
  "talking-owl": ["parrot"],
  parrot: ["talking-owl"],
  "flying-bird": ["eagle"],
  "black-owl": ["bat"],
  "white-bird": ["swan"],
  "white-horse": ["unicorn"],
  unicorn: ["white-horse"],
  wizard: ["fairy", "genie"],
  fairy: ["wizard", "unicorn"],
  "vegetable-garden": ["worm"],
};

// Prefer these connections over the generic related-symbol list inherited by every variation.
const relatedSymbols: Partial<Record<JaWebDreamSlug, JaWebDreamSlug[]>> = {
  death: ["cemetery", "visiting-a-grave", "deceased-mother", "deceased-father", "ghost"],
  child: ["baby", "mother", "father", "school", "pregnancy"],
  spider: ["insects", "scorpion", "crawling"],
  eating: ["cake", "teeth", "kitchen", "illness"],
  cake: ["wedding", "kitchen"],
};

function candidatesFor(slug: JaWebDreamSlug): JaWebDreamSlug[] {
  const entry = getDreamEntry(slug);
  if (!entry) return [];
  const parent = getParentEntry(entry);
  const variations = getDreamVariations(entry).sort((a, b) =>
    (getJapaneseDreamUpdatedAt(b.slug) ?? "").localeCompare(getJapaneseDreamUpdatedAt(a.slug) ?? ""),
  );
  const preferredSymbols = relatedSymbols[slug] ?? (isPublished(parent.slug) ? relatedSymbols[parent.slug] : undefined);
  const candidates = [
    parent.slug,
    ...(entry.comboOf ?? []),
    ...(relatedScenes[slug] ?? []),
    ...variations.map(item => item.slug),
    ...(preferredSymbols ?? getRelatedDreams(entry).map(item => item.slug)),
    ...getCombosForSymbol(slug).map(item => item.slug),
  ];
  return [...new Set(candidates)].filter(isPublished).filter(target => target !== slug);
}

function buildArticleLinks() {
  const candidates = new Map(JA_WEB_DREAM_SLUGS.map(slug => [slug, candidatesFor(slug)]));
  const links = new Map<JaWebDreamSlug, JaWebDreamSlug[]>();
  const incoming = new Map<JaWebDreamSlug, number>();
  const sources = new Map<JaWebDreamSlug, JaWebDreamSlug[]>();
  for (const [slug, topics] of candidates) {
    const selected = topics.slice(0, articleLinkLimit);
    links.set(slug, selected);
    for (const target of selected) incoming.set(target, (incoming.get(target) ?? 0) + 1);
    for (const target of topics) {
      const list = sources.get(target) ?? [];
      list.push(slug);
      sources.set(target, list);
    }
  }

  // A popular topic can have more translations than cards. Give each omitted article
  // a return link from a related page without taking another article's only link.
  for (const [slug, topics] of candidates) {
    if (incoming.has(slug)) continue;
    const eligibleSources = new Set([...topics, ...(sources.get(slug) ?? [])]);
    for (const source of eligibleSources) {
      const selected = links.get(source)!;
      if (selected.length === articleLinkLimit) {
        const last = selected[selected.length - 1];
        const count = incoming.get(last)!;
        if (count < 2) continue;
        selected.pop();
        incoming.set(last, count - 1);
      }
      selected.push(slug);
      incoming.set(slug, 1);
      break;
    }
  }
  return links;
}

let articleLinks: ReturnType<typeof buildArticleLinks> | undefined;

export function getRelatedJapaneseDreamSlugs(slug: JaWebDreamSlug, limit: number): JaWebDreamSlug[] {
  articleLinks ??= buildArticleLinks();
  return articleLinks.get(slug)?.slice(0, limit) ?? [];
}
