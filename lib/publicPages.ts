import { ALL_DREAM_ENTRIES, DREAM_CATEGORIES, type DreamCategory } from "@/lib/dream-dictionary";
import { SIGNS } from "@/lib/horoscope/model";
import { LOCALES } from "@/lib/i18n/config";
import { getEntryOverride } from "@/lib/i18n/entry-overrides";
import { localeAvailableForPath, localePath } from "@/lib/i18n/path";
import { getJapaneseDreamUpdatedAt, JAPANESE_DICTIONARY_UPDATED_AT } from "@/lib/jaPilotPaths";
import { MAJOR_ARCANA } from "@/lib/tarot/deck";

export const SITE_ORIGIN = "https://dreamly.art";

/** Bump when the homepage content materially changes. */
export const HOME_UPDATED_AT = "2026-11-06";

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

function localizedUrls(path: string): string[] {
  return LOCALES.filter((locale) => localeAvailableForPath(path, locale)).map((locale) => `${SITE_ORIGIN}${localePath(path, locale)}`);
}

export function dictionaryUpdatedAt(): string {
  return ALL_DREAM_ENTRIES.reduce((latest, entry) => (entry.updatedAt > latest ? entry.updatedAt : latest), "");
}

/** Public, indexable pages — same inventory as sitemap.xml (without images). */
export function listPublicPages(): PublicPage[] {
  const dictionaryDate = dictionaryUpdatedAt();
  const japaneseDictionaryDate = ALL_DREAM_ENTRIES.reduce((latest, entry) => {
    const revision = getEntryOverride("ja", entry.canonicalSlug)?.updatedAt;
    return revision && revision > latest ? revision : latest;
  }, JAPANESE_DICTIONARY_UPDATED_AT);
  const categoryPaths = (Object.keys(DREAM_CATEGORIES) as DreamCategory[]).map(
    (category) => `/dreams/categories/${category}`,
  );

  const core: PublicPage[] = [
    ...localizedUrls("/").map((url) => ({
      url,
      lastModified: HOME_UPDATED_AT,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    })),
    ...localizedUrls("/dreams").map((url) => ({
      url,
      lastModified: url === `${SITE_ORIGIN}/ja/dreams` ? japaneseDictionaryDate : dictionaryDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...localizedUrls("/gallery").map((url) => ({
      url,
      lastModified: dictionaryDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...localizedUrls("/love-compatibility").map((url) => ({
      url,
      lastModified: "2026-11-06",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // The only public page under /app (homepage feature, no sign-in); see app/app/map/mapSeo.tsx.
    ...localizedUrls("/app/map").map((url) => ({
      url,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...localizedUrls("/privacy").map((url) => ({
      url,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...localizedUrls("/terms").map((url) => ({
      url,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...localizedUrls("/refund").map((url) => ({
      url,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...localizedUrls("/pricing").map((url) => ({
      url,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];

  const hubs: PublicPage[] = [...HUB_PATHS, ...categoryPaths].flatMap((path) =>
    localizedUrls(path).map((url) => ({
      url,
      lastModified: dictionaryDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  );

  const dictionary: PublicPage[] = ALL_DREAM_ENTRIES.flatMap((entry) =>
    localizedUrls(`/dreams/${entry.canonicalSlug}`).map((url) => ({
      url,
      lastModified: url.startsWith(`${SITE_ORIGIN}/ja/`)
        ? (getEntryOverride("ja", entry.canonicalSlug)?.updatedAt ?? getJapaneseDreamUpdatedAt(entry.canonicalSlug) ?? entry.updatedAt)
        : url.startsWith(`${SITE_ORIGIN}/it/`)
          ? (getEntryOverride("it", entry.canonicalSlug)?.updatedAt ?? entry.updatedAt)
        : url.startsWith(`${SITE_ORIGIN}/fr/`)
          ? (getEntryOverride("fr", entry.canonicalSlug)?.updatedAt ?? entry.updatedAt)
          : url.startsWith(`${SITE_ORIGIN}/ru/`)
            ? (getEntryOverride("ru", entry.canonicalSlug)?.updatedAt ?? entry.updatedAt)
            : url.startsWith(`${SITE_ORIGIN}/es/`)
              ? (getEntryOverride("es", entry.canonicalSlug)?.updatedAt ?? entry.updatedAt)
              : entry.updatedAt,
      changeFrequency: "monthly" as const,
      priority: entry.parentSlug ? 0.7 : 0.8,
      slug: entry.slug,
      canonicalSlug: entry.canonicalSlug,
    })),
  );

  const horoscopes: PublicPage[] = ["/horoscope", ...SIGNS.map(sign => `/horoscope/${sign}`)].flatMap(path =>
    localizedUrls(path).map(url => ({ url, changeFrequency: "daily" as const, priority: 0.7 })),
  );
  const tarot: PublicPage[] = ["/tarot", ...MAJOR_ARCANA.map(card => `/tarot/cards/${card.id}`)].flatMap((path, index) =>
    localizedUrls(path).map(url => ({ url, lastModified: "2026-11-06", changeFrequency: "monthly" as const, priority: index === 0 ? 0.8 : 0.65 })),
  );
  return [...core, ...hubs, ...dictionary, ...horoscopes, ...tarot];
}
