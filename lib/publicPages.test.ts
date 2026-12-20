import { getLocalizedEntries } from "./i18n/localize-dictionary";
import assert from "node:assert/strict";
import test from "node:test";
import { LOCALES } from "./i18n/config";
import { getEntryOverride } from "./i18n/entry-overrides";
import { stripLocalePrefix } from "./i18n/path";
import { localeMetadata } from "./i18n/page-locale";
import { listPublicPages, SITE_ORIGIN } from "./publicPages";

const pages = listPublicPages();
test("each sitemap URL has reciprocal hreflang, self canonical and English fallback", () => {
  const urls = new Set(pages.map(p => p.url));
  assert.equal(urls.size, pages.length);
  for (const { url } of pages) {
    const { locale, path } = stripLocalePrefix(new URL(url).pathname);
    const { canonical, languages } = localeMetadata(path, locale).alternates;
    assert.equal(SITE_ORIGIN + canonical, url);
    assert.equal(languages[locale], url);
    assert.equal(languages["x-default"], SITE_ORIGIN + path);
    assert.equal(Object.keys(languages).length, LOCALES.length + 1);
    for (const lang of LOCALES) {
      const expected = SITE_ORIGIN + (lang === "en" ? path : "/" + lang + (path === "/" ? "" : path));
      assert.equal(languages[lang], expected);
      assert.ok(urls.has(expected), expected);
    }
  }
});

test("translated article dates match their own revisions and dictionary indexes", () => {
  const dates = new Map(pages.map(p => [p.url, p.lastModified]));
  for (const { url, canonicalSlug, lastModified } of pages) {
    const { locale } = stripLocalePrefix(new URL(url).pathname);
    if (!canonicalSlug || locale === "en") continue;
    const revision = getEntryOverride(locale, canonicalSlug)?.updatedAt;
    if (revision) assert.equal(lastModified, revision, url);
    assert.ok(dates.get(SITE_ORIGIN + "/" + locale + "/dreams")! >= lastModified!, url);
  }
});

test("Japanese dictionary sitemap dates honor explicit Japanese revisions", () => {
  const pages = new Map(listPublicPages().map(page => [page.url, page.lastModified]));
  for (const entry of getLocalizedEntries("ja")) {
    const url = `${SITE_ORIGIN}/ja/dreams/${entry.canonicalSlug}`;
    assert.ok(pages.has(url), url);
    const revision = getEntryOverride("ja", entry.slug)?.updatedAt;
    if (revision) assert.equal(pages.get(url), revision, url);
  }
});

test("Russian dictionary sitemap dates honor explicit Russian revisions", () => {
  const pages = new Map(listPublicPages().map(page => [page.url, page.lastModified]));
  for (const entry of getLocalizedEntries("ru")) {
    const url = `${SITE_ORIGIN}/ru/dreams/${entry.canonicalSlug}`;
    assert.ok(pages.has(url), url);
    const revision = getEntryOverride("ru", entry.slug)?.updatedAt;
    if (revision) assert.equal(pages.get(url), revision, url);
  }
});

test("Spanish dictionary sitemap dates honor explicit Spanish revisions", () => {
  const pages = new Map(listPublicPages().map(page => [page.url, page.lastModified]));
  for (const entry of getLocalizedEntries("es")) {
    const url = `${SITE_ORIGIN}/es/dreams/${entry.canonicalSlug}`;
    assert.ok(pages.has(url), url);
    const revision = getEntryOverride("es", entry.slug)?.updatedAt;
    if (revision) assert.equal(pages.get(url), revision, url);
  }
});
