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

test("the public archive contains translated headlines and teasers for every expected edition", async () => {
  const { PREFIX_LOCALES } = await import("./i18n/config");
  const { isLocalizedPreview, publicFeatured } = await import("./featuredHoroscope");
  const start = Date.parse("2026-11-05T00:00:00Z");
  for (const lang of PREFIX_LOCALES) {
    const { default: archive } = await import(`./featured-horoscope-${lang}-public.json`);
    const editions = lang === "fr" || lang === "ja" || lang === "it" ? 37 : 36;
    assert.equal(Object.keys(archive).length, editions, lang);
    for (let offset = 0; offset < editions; offset++) {
      const day = new Date(start + offset * 86_400_000).toISOString().slice(0, 10);
      const copy = archive[day];
      assert.deepEqual(Object.keys(copy).sort(), ["headline", "teaser"]);
      assert.ok(isLocalizedPreview(copy, lang), `${day} ${lang}`);
      const original = { ...validateFeatured(sample), day };
      assert.deepEqual(publicFeatured(original, lang), { ...copy, day, sign: original.sign, publishedAtMs: original.publishedAtMs, language: lang });
      assert.equal(publicFeatured(original).teaser, original.teaser);
    }
  }
});

test("new forecasts generate all previews in the original request and preserve legacy Japanese documents", async () => {
  const { generateFeatured } = await import("./featuredHoroscopeGenerate");
  const { publicFeatured } = await import("./featuredHoroscope");
  const { PREFIX_LOCALES } = await import("./i18n/config");
  const localizedPreviews = {
    ar: { headline: "خطوة صغيرة", teaser: "فكّر في خطة اليوم قبل أن تعطي جوابك." },
    de: { headline: "Erst einmal zuhören", teaser: "Nimm dir Zeit für eine offene Frage." },
    es: { headline: "Escucha antes de decidir", teaser: "Haz una pregunta antes de decidir qué hacer." },
    fr: { headline: "Écouter avant de décider", teaser: "Prenez un moment pour poser une question ouverte." },
    it: { headline: "Ascoltare prima di decidere", teaser: "Prenditi un momento per fare una domanda aperta." },
    ja: { headline: "問いを見直す日", teaser: "予定を決める前に、相手の話に耳を傾けてみましょう。" },
    pt: { headline: "Uma pausa para ouvir", teaser: "Faça uma pergunta antes de decidir o próximo passo." },
    ru: { headline: "Время задать вопрос", teaser: "Перед разговором уточните, что вы хотите спросить." },
  };
  const italianEdition = {
    ...localizedPreviews.it,
    opening: "Prima di rispondere, ascolta quello che la persona ha da dirti.",
    relationships: "Prova a trovare un momento tranquillo per parlare con chi ti sta vicino.",
    work: "Chiedi quali sono le priorità prima di promettere una consegna.",
    wellbeing: "Concediti una passeggiata breve tra un impegno e quello successivo.",
    takeaway: "Una domanda sincera può cambiare il tono della giornata.",
  };
  let calls = 0;
  const fakeClient = {
    responses: { create: async (params: { text: { format: { schema: { properties: { localizedPreviews: { required: string[] } } } } } }) => {
      assert.deepEqual(params.text.format.schema.properties.localizedPreviews.required, PREFIX_LOCALES.filter(locale => locale !== "it"));
      calls++;
      return { status: "completed", output_text: JSON.stringify({ ...sample, localizedPreviews, italianEdition }) };
    } },
  };
  const day = "2026-12-11";
  const forecast = await generateFeatured(day, "aries", fakeClient as unknown as import("openai").default);
  assert.equal(calls, 1);
  assert.deepEqual(forecast.italianEdition, italianEdition);
  for (const lang of PREFIX_LOCALES) assert.equal(publicFeatured(forecast, lang).teaser, localizedPreviews[lang].teaser);
  assert.equal(publicFeatured(forecast).teaser, sample.teaser);
  const legacy = { ...validateFeatured(sample), day, japanesePreview: localizedPreviews.ja };
  assert.equal(publicFeatured(legacy, "ja").teaser, localizedPreviews.ja.teaser);
  assert.equal(publicFeatured(legacy, "es").language, "en");
});
