import assert from "node:assert/strict";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import { GET as indexRequest } from "../app/api/dictionary/v2/[lang]/route";
import { GET as articleRequest } from "../app/api/dictionary/v2/[lang]/[slug]/route";
import { LOCALES } from "./i18n/config";
import { getMobileDictionary } from "./mobileDictionary";

const request = new Request("https://dreamly.art");

test("the mobile search index remains complete and exposes no article sections", async () => {
  for (const lang of LOCALES) {
    const route = { params: Promise.resolve({ lang }) };
    const response = await indexRequest(request, route);
    assert.equal(response.status, 200);
    const index = JSON.parse(gunzipSync(Buffer.from(await response.arrayBuffer())).toString("utf8"));
    const { entries, ...metadata } = getMobileDictionary(lang).catalog;
    assert.deepEqual(index, JSON.parse(JSON.stringify({
      ...metadata,
      entries: entries.map(({ sections: _sections, ...entry }) => entry),
    })));
    const etag = response.headers.get("etag");
    assert.ok(etag);
    const conditional = await indexRequest(new Request(request.url, { headers: { "If-None-Match": etag } }), route);
    assert.equal(conditional.status, 304);
  }
});

test("the per-article route exposes the sections of exactly one public entry", async () => {
  for (const [lang, slug] of [["ja", "friendly-elephant"], ["fr", "crocodile"], ["it", "snake"]] as const) {
    const response = await articleRequest(request, { params: Promise.resolve({ lang, slug }) });
    const article = getMobileDictionary(lang).bySlug.get(slug);
    assert.ok(article);
    assert.deepEqual(await response.json(), { locale: lang, slug, sections: article.sections });
  }
  for (const [lang, slug] of [["fr", "*"], ["fr", "snake,crocodile"], ["zz", "snake"], ["fr", "not-an-entry"]]) {
    const response = await articleRequest(request, { params: Promise.resolve({ lang, slug }) });
    assert.equal(response.status, 404);
    assert.equal(await response.text(), "");
  }
});

test("the legacy dictionary endpoint cannot return a complete catalog", async () => {
  const { GET } = await import("../app/api/dictionary/v1/[lang]/route");
  const response = GET();
  assert.equal(response.status, 410);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(await response.text(), "");
});
