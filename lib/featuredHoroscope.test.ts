import assert from "node:assert/strict";
import test from "node:test";
import { earliestWorldDay, weekKey, validateFeatured } from "./featuredHoroscope";
import sample from "./featured-horoscope-sample.json";

test("the first calendar day starts at 10:00 UTC in UTC+14", () => {
  assert.equal(earliestWorldDay(Date.parse("2026-11-04T09:59:59Z")), "2026-11-04");
  assert.equal(earliestWorldDay(Date.parse("2026-11-04T10:00:00Z")), "2026-11-05");
});

test("weekly free access resets on Monday in the featured calendar", () => {
  assert.equal(weekKey("2026-11-08"), "2026-11-02");
  assert.equal(weekKey("2026-11-09"), "2026-11-09");
});

test("the model-generated sample has every section", () => {
  const item = validateFeatured(sample);
  assert.equal(item.day, "2026-11-05");
  assert.notEqual(item.model, "sample");
});

test("the Japanese public edition covers every archived day without including gated prose", async () => {
  const { default: archive } = await import("./featured-horoscope-ja-public.json");
  const { isJapanesePreview, publicFeatured } = await import("./featuredHoroscope");
  const start = Date.parse("2026-11-05T00:00:00Z");
  assert.equal(Object.keys(archive).length, 36);
  for (let offset = 0; offset < 36; offset++) {
    const day = new Date(start + offset * 86_400_000).toISOString().slice(0, 10);
    const archived = archive[day as keyof typeof archive];
    assert.deepEqual(Object.keys(archived).sort(), ["headline", "teaser"]);
    assert.ok(isJapanesePreview(archived));
    const english = { ...validateFeatured(sample), day };
    const japanese = publicFeatured(english, "ja");
    assert.deepEqual(japanese, { ...archived, day, sign: english.sign, publishedAtMs: english.publishedAtMs, language: "ja" });
    assert.equal(publicFeatured(english).teaser, english.teaser);
  }
});

test("new forecasts generate Japanese public previews in the original request", async () => {
  const { generateFeatured } = await import("./featuredHoroscopeGenerate");
  const { publicFeatured } = await import("./featuredHoroscope");
  const japanesePreview = { headline: "問いを見直す日", teaser: "予定を決める前に、相手の話に耳を傾けてみましょう。" };
  let calls = 0;
  const fakeClient = {
    responses: { create: async (params: { text: { format: { schema: {required: string[]} } } }) => {
      assert.ok(params.text.format.schema.required.includes("japanesePreview"));
      calls++;
      return { status: "completed", output_text: JSON.stringify({ ...sample, japanesePreview }) };
    } },
  };
  const day = "2026-12-11";
  const forecast = await generateFeatured(day, "aries", fakeClient as unknown as import("openai").default);
  assert.equal(calls, 1);
  assert.equal(publicFeatured(forecast, "ja").teaser, japanesePreview.teaser);
  assert.equal(publicFeatured(forecast, "en").teaser, sample.teaser);
});
