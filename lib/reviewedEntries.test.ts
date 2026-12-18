import { EDITED_EN } from "./i18n/entry-overrides/legacy-en";
import { EDITED_ES } from "./i18n/entry-overrides/legacy-es";
import { EDITED_AR } from "./i18n/entry-overrides/legacy-ar";
import { EDITED_PT } from "./i18n/entry-overrides/legacy-pt";
import { EDITED_DE } from "./i18n/entry-overrides/legacy-de";
import { EDITED_RU } from "./i18n/entry-overrides/legacy-ru";
import { EDITED_FR } from "./i18n/entry-overrides/legacy-fr";
import assert from "node:assert/strict";
import test from "node:test";
import { REVIEWED_SLUGS, type ReviewedArticles } from "./dreams/reviewed-content/article";
import { REVIEWED_EN } from "./dreams/reviewed-content/en";
import { REVIEWED_ES } from "./dreams/reviewed-content/es";
import { REVIEWED_AR } from "./dreams/reviewed-content/ar";
import { REVIEWED_PT } from "./dreams/reviewed-content/pt";
import { REVIEWED_DE } from "./dreams/reviewed-content/de";
import { REVIEWED_RU } from "./dreams/reviewed-content/ru";
import { REVIEWED_FR } from "./dreams/reviewed-content/fr";
import { getLocalizedEntry } from "./i18n/localize-dictionary";

const REVIEWED_LOCALES = ["en", "es", "ar", "pt", "de", "ru", "fr"] as const;
type ReviewedLocale = (typeof REVIEWED_LOCALES)[number];

const copy: Record<ReviewedLocale, ReviewedArticles> = {
  en: REVIEWED_EN, es: REVIEWED_ES, ar: REVIEWED_AR,
  pt: REVIEWED_PT, de: REVIEWED_DE, ru: REVIEWED_RU, fr: REVIEWED_FR,
};

const revisions = { en: EDITED_EN, es: EDITED_ES, ar: EDITED_AR, pt: EDITED_PT, de: EDITED_DE, ru: EDITED_RU, fr: EDITED_FR };

test("reviewed articles replace the hero, every section, and revision date in all reviewed locales", () => {
  for (const locale of REVIEWED_LOCALES) {
    for (const slug of REVIEWED_SLUGS) {
      const entry = getLocalizedEntry(slug, locale)!;
      const authored = { ...copy[locale][slug], ...revisions[locale][slug] };
      assert.equal(entry.shortMeaning, authored.shortMeaning, `${locale}/${slug}: stale seed in hero`);
      assert.deepEqual(entry.sections, authored.sections, `${locale}/${slug}: template fallback`);
      assert.equal(entry.updatedAt, authored.updatedAt, `${locale}/${slug}: stale sitemap/article date`);
      assert.equal(entry.canonicalSlug, slug, `${locale}/${slug}: URL must remain stable`);
    }
  }
});

test("authored metadata survives English normalization and localized template clipping", () => {
  for (const locale of REVIEWED_LOCALES) {
    for (const slug of REVIEWED_SLUGS) {
      const entry = getLocalizedEntry(slug, locale)!;
      const authored = { ...copy[locale][slug], ...revisions[locale][slug] };
      assert.equal(entry.seoTitle, authored.seoTitle, `${locale}/${slug}: changed title`);
      assert.equal(entry.seoDescription, authored.seoDescription, `${locale}/${slug}: changed description`);
      assert.ok(entry.seoTitle.length <= 70, `${locale}/${slug}: title too long`);
      assert.ok(entry.seoDescription.length <= 170, `${locale}/${slug}: description too long`);
      assert.doesNotMatch(entry.seoDescription, /(?:…|\.\.\.)$/, `${locale}/${slug}: clipped sentence`);
    }
  }
});
