import { ALL_DREAM_ENTRIES, DREAM_CATEGORIES, type DreamCategory } from "@/lib/dream-dictionary";
import { SIGNS } from "@/lib/horoscope/model";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { getEntryOverride } from "@/lib/i18n/entry-overrides";
import { localeAvailableForPath, localePath } from "@/lib/i18n/path";
import { getJapaneseDreamUpdatedAt, JAPANESE_DICTIONARY_UPDATED_AT } from "@/lib/jaPilotPaths";
import { MAJOR_ARCANA } from "@/lib/tarot/deck";

export const SITE_ORIGIN = "https://dreamly.art";

/** Bump when the homepage content materially changes. */
export const HOME_UPDATED_AT = "2026-12-10";

export const LEGAL_UPDATED_AT = "2026-09-06";

export const HUB_PATHS = [
  "/dreams/a-z",
  "/dreams/most-common",
  "/dreams/nightmares",
  "/dreams/why-we-dream",
  "/dreams/recurring-dreams",
  "/dreams/lucid-dreams",
  "/dreams/false-awakening",
  "/dreams/sleep-paralysis",
  "/dreams/types-of-dreams",
  "/dreams/prophetic-dreams",
  "/dreams/healing-dreams",
  "/dreams/remembering-dreams",
  "/dreams/children-and-dreams",
  "/dreams/dream-theorists",
  "/dreams/how-to-interpret-dreams",
  "/dreams/vivid-dreams",
  "/dreams/night-terrors",
  "/dreams/anxiety-dreams",
  "/dreams/visitation-dreams",
  "/dreams/shared-dreams",
  "/dreams/dream-incubation",
  "/dreams/how-to-stop-nightmares",
  "/dreams/hypnagogic-hallucinations",
  "/dreams/erotic-dreams",
  "/dreams/rem-sleep",
  "/dreams/dreaming-about-someone",
  "/dreams/dream-archetypes",
  "/dreams/do-animals-dream",
  "/dreams/daydreaming",
  "/dreams/dreaming-in-color",
  "/dreams/deja-vu-dreams",
  "/dreams/sleepwalking-and-sleep-talking",
  "/dreams/medication-and-dreams",
  "/dreams/dreams-and-creativity",
  "/dreams/biblical",
  "/dreams/islamic",
  "/dreams/spiritual",
] as const;

export type PublicPage = {
  url: string;
  lastModified?: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  /** English dictionary slugs used by sitemap image lookup. */
  slug?: string;
  canonicalSlug?: string;
};

function localizedUrls(path: string) {
  return LOCALES.filter(locale => localeAvailableForPath(path, locale)).map(locale => ({
    locale,
    url: SITE_ORIGIN + localePath(path, locale),
  }));
}

// A translated page cannot predate the launch of its language edition.
function publishedDate(locale: Locale, date: string) {
  const launch = locale === "it" ? "2026-12-20" : locale === "fr" ? "2026-12-10" : "";
  return launch > date ? launch : date;
}

function entryDate(locale: Locale, entry: (typeof ALL_DREAM_ENTRIES)[number]) {
  return getEntryOverride(locale, entry.canonicalSlug)?.updatedAt
    ?? (locale === "ja" ? getJapaneseDreamUpdatedAt(entry.canonicalSlug) : undefined)
    ?? entry.updatedAt;
}

export function dictionaryUpdatedAt(locale: Locale = "en"): string {
  return ALL_DREAM_ENTRIES.reduce((latest, entry) => {
    const date = entryDate(locale, entry);
    return date > latest ? date : latest;
  }, locale === "ja" ? JAPANESE_DICTIONARY_UPDATED_AT : "");
}

/** Public, indexable pages — same inventory as sitemap.xml (without images). */
export function listPublicPages(): PublicPage[] {
  const dates = new Map(LOCALES.map(locale => [locale, dictionaryUpdatedAt(locale)] as const));
  const categoryPaths = (Object.keys(DREAM_CATEGORIES) as DreamCategory[]).map(
    (category) => `/dreams/categories/${category}`,
  );

  const core: PublicPage[] = [
    ...localizedUrls("/").map(({ url, locale }) => ({
      url,
      lastModified: publishedDate(locale, HOME_UPDATED_AT),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    })),
    ...localizedUrls("/dreams").map(({ url, locale }) => ({
      url,
      lastModified: dates.get(locale),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...localizedUrls("/gallery").map(({ url, locale }) => ({
      url,
      lastModified: dates.get(locale),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...localizedUrls("/love-compatibility").map(({ url, locale }) => ({
      url,
      lastModified: publishedDate(locale, "2026-11-06"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // The only public page under /app (homepage feature, no sign-in); see app/app/map/mapSeo.tsx.
    ...localizedUrls("/app/map").map(({ url }) => ({
      url,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...localizedUrls("/privacy").map(({ url, locale }) => ({
      url,
      lastModified: publishedDate(locale, LEGAL_UPDATED_AT),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...localizedUrls("/terms").map(({ url, locale }) => ({
      url,
      lastModified: publishedDate(locale, LEGAL_UPDATED_AT),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...localizedUrls("/refund").map(({ url, locale }) => ({
      url,
      lastModified: publishedDate(locale, LEGAL_UPDATED_AT),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...localizedUrls("/pricing").map(({ url, locale }) => ({
      url,
      lastModified: publishedDate(locale, LEGAL_UPDATED_AT),
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];

  const hubs: PublicPage[] = [...HUB_PATHS, ...categoryPaths].flatMap((path) =>
    localizedUrls(path).map(({ url, locale }) => ({
      url,
      lastModified: dates.get(locale),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  );

  const dictionary: PublicPage[] = ALL_DREAM_ENTRIES.flatMap((entry) =>
    localizedUrls(`/dreams/${entry.canonicalSlug}`).map(({ url, locale }) => ({
      url,
      lastModified: entryDate(locale, entry),
      changeFrequency: "monthly" as const,
      priority: entry.parentSlug ? 0.7 : 0.8,
      slug: entry.slug,
      canonicalSlug: entry.canonicalSlug,
    })),
  );

  const horoscopes: PublicPage[] = ["/horoscope", ...SIGNS.map(sign => `/horoscope/${sign}`)].flatMap(path =>
    localizedUrls(path).map(({ url }) => ({ url, changeFrequency: "daily" as const, priority: 0.7 })),
  );
  const tarot: PublicPage[] = ["/tarot", ...MAJOR_ARCANA.map(card => `/tarot/cards/${card.id}`)].flatMap((path, index) =>
    localizedUrls(path).map(({ url, locale }) => ({ url, lastModified: publishedDate(locale, "2026-11-06"), changeFrequency: "monthly" as const, priority: index === 0 ? 0.8 : 0.65 })),
  );
  return [...core, ...hubs, ...dictionary, ...horoscopes, ...tarot];
}
