import { getDreamEntry } from "./dream-dictionary";
import type { DreamCategory } from "./dream-categories";
import { JA_WEB_DREAM_ARTICLES } from "./jaDreamArticles";
import { JA_WEB_DREAM_SLUGS, type JaWebDreamSlug } from "./jaPilotPaths";

function searchText(value: string) {
  return value.normalize("NFKC").toLowerCase()
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replaceAll("ねこ", "猫").replaceAll("いぬ", "犬").replaceAll("へび", "蛇");
}

const topics = JA_WEB_DREAM_SLUGS.map((slug) => {
  const entry = getDreamEntry(slug)!;
  const { name, icon } = JA_WEB_DREAM_ARTICLES[slug];
  return { slug, category: entry.category, words: searchText([name, icon, slug, ...entry.aliases].join(" ")) };
});

export function searchJapaneseDreams(query: string): JaWebDreamSlug[] {
  const words = searchText(query).trim().split(/\s+/).filter(Boolean);
  return topics.filter((topic) => words.every((word) => topic.words.includes(word))).map((topic) => topic.slug);
}

export const japaneseDreamCategories = new Map<DreamCategory, JaWebDreamSlug[]>();
for (const { category, slug } of topics) {
  if (!japaneseDreamCategories.has(category)) japaneseDreamCategories.set(category, []);
  japaneseDreamCategories.get(category)!.push(slug);
}
