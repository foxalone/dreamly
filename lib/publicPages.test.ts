import { getEntryOverride } from "./i18n/entry-overrides";
import assert from "node:assert/strict";
import test from "node:test";
import { getLocalizedEntries } from "./i18n/localize-dictionary";
import { listPublicPages, SITE_ORIGIN } from "./publicPages";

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
