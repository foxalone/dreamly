import type { DreamEntry } from "@/lib/dream-dictionary";
import { dictionarySnippetForLens, parseDreamLens, type DreamLens } from "@/lib/dream-lenses";
import { countWords, QUICK_SYMBOL_MAX_WORDS } from "@/lib/quickSymbolLimits";
import {
  normalizeMatchText,
  prepareSearchCandidate,
  scorePreparedSearchCandidate,
  scoreSearchCandidate,
} from "@/lib/searchMatching";
import type { DictionaryLocale, Locale } from "@/lib/i18n/config";
import { getLocalizedEntries, getLocalizedEntry } from "@/lib/i18n/localize-dictionary";
import { getJapaneseDreamArticle } from "@/lib/jaDreamArticles";
import { searchJapaneseDreams } from "@/lib/jaDreamCatalog";

export { countWords, QUICK_SYMBOL_MAX_WORDS };

export type QuickSymbolMatch = {
  slug: string;
  title: string;
  icon: string;
  shortMeaning: string;
  snippet: string;
  score: number;
};

export function normalizeQuickQuery(text: string) {
  return normalizeMatchText(text);
}

/** Score >= 2 = strong match (exact/prefix/alias) — free path. */
export function scoreDreamEntry(query: string, entry: DreamEntry): number {
  return scoreSearchCandidate(query, entry);
}

const indexes = new Map<DictionaryLocale, { entry: DreamEntry; candidate: ReturnType<typeof prepareSearchCandidate> }[]>();

function bestEntry(q: string, locale: DictionaryLocale) {
  let index = indexes.get(locale);
  if (!index) {
    index = getLocalizedEntries(locale).map((entry) => ({ entry, candidate: prepareSearchCandidate(entry) }));
    indexes.set(locale, index);
  }
  let best: { slug: string; score: number } | null = null;
  for (const { entry, candidate } of index) {
    const score = scorePreparedSearchCandidate(q, candidate);
    if (score >= 2 && (!best || score > best.score)) {
      best = { slug: entry.slug, score };
      if (score === 4) break;
    }
  }
  return best;
}

/** Server-side lookup. English aliases remain free in every locale. */
export function findBestDreamMatch(query: string, lens?: DreamLens, locale: Locale = "en"): QuickSymbolMatch | null {
  const q = normalizeMatchText(query);
  if (!q) return null;
  const dictLocale = locale === "ja" ? "en" : locale;
  let best: { slug: string; score: number } | null = null;
  if (locale === "ja" && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(query) && q !== "夢") {
    const slug = searchJapaneseDreams(query)[0];
    if (slug) best = { slug, score: 4 };
  }
  best ??= bestEntry(q, dictLocale);
  if (dictLocale !== "en" && (!best || best.score < 4)) {
    const english = bestEntry(q, "en");
    if (english && (!best || english.score > best.score)) best = english;
  }
  if (!best) return null;
  if (locale === "ja") {
    const article = getJapaneseDreamArticle(best.slug);
    if (article) {
      return {
        slug: article.slug, title: article.name, icon: article.icon,
        shortMeaning: article.summary, snippet: article.summary, score: best.score,
      };
    }
  }
  const entry = getLocalizedEntry(best.slug, dictLocale);
  if (!entry) return null;

  return {
    slug: entry.slug,
    title: entry.title,
    icon: entry.icon,
    shortMeaning: entry.shortMeaning,
    snippet: dictionarySnippetForLens(entry, parseDreamLens(lens)).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").slice(0, 420),
    score: best.score,
  };
}
