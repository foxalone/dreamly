import OpenAI from "openai";
import { randomUUID } from "node:crypto";
import type { DocumentReference } from "firebase-admin/firestore";
import { calculateSky } from "@/lib/horoscope/astronomy";
import type { Sign } from "@/lib/horoscope/model";
import { getOneiroOpenAiApiKey } from "@/lib/openaiEnv";
import { featuredTextFields as fields, isFeaturedTranslation } from "@/lib/featuredTranslationCache";
import { PREFIX_LOCALES } from "@/lib/i18n/config";
import { isLocalizedPreview, validateFeatured, type FeaturedForecast } from "@/lib/featuredHoroscope";

export const FEATURED_MODEL = "gpt-6.1-terra";

const previewLocales = PREFIX_LOCALES.filter(locale => locale !== "it");
const textProperties = Object.fromEntries(fields.map(field => [field, { type: "string" }]));
const previewSchema = {
  type: "object", additionalProperties: false, required: ["headline", "teaser"],
  properties: { headline: { type: "string" }, teaser: { type: "string" } },
};
const schema = {
  type: "object",
  additionalProperties: false,
  required: [...fields, "localizedPreviews", "italianEdition"],
  properties: {
    ...textProperties,
    italianEdition: { type: "object", additionalProperties: false, required: [...fields], properties: textProperties },
    localizedPreviews: {
      type: "object", additionalProperties: false, required: [...previewLocales],
      properties: Object.fromEntries(previewLocales.map(locale => [locale, previewSchema])),
    },
  },
};

export async function generateFeatured(day: string, sign: Sign, client?: OpenAI): Promise<FeaturedForecast> {
  const apiKey = getOneiroOpenAiApiKey();
  if (!apiKey && !client) throw new Error("OpenAI key is not configured");
  const openai = client ?? new OpenAI({ apiKey, timeout: 90_000, maxRetries: 1 });
  const sky = calculateSky(day);
  const response = await openai.responses.create({
    model: FEATURED_MODEL,
    reasoning: { effort: "low" },
    max_output_tokens: 5000,
    text: { format: { type: "json_schema", name: "featured_horoscope", strict: true, schema } },
    instructions: `You are Dreamly's thoughtful astrology editor. Write one original daily Sun-sign forecast in natural US English for the supplied date and sign. Use the supplied astronomical snapshot only as symbolic inspiration. Never invent a planetary position, transit or precise timing. This is reflective entertainment, not a factual prediction. Avoid guaranteed outcomes, fear, diagnosis, investment advice, generic flattery, mystical clichés and repeated templates. Be warm, specific and practical. Output seven plain-text fields: a vivid 5–10 word headline; a teaser of 28–45 words that stands alone in a feed; an opening of 80–110 words; relationships, work and wellbeing sections of 55–80 words each; a one-sentence takeaway. Each section should say something distinct. In localizedPreviews translate only the final public English headline and teaser into each of Latin American Spanish (es), Modern Standard Arabic (ar), Brazilian Portuguese (pt), German (de), Russian (ru), Japanese (ja), and French (fr). In italianEdition, write a second, original full forecast directly in natural Italian for readers in Italy. Start from the supplied date, sign and astronomical snapshot, with its own examples and structure. Follow the same seven field and length requirements. Do not translate or paraphrase the English forecast. Write idiomatically for each readership and use the conventional local zodiac name. Retain all concrete details and use an idiomatic headline (120 characters maximum) and teaser (360 characters maximum). No Markdown, links or emojis.`,
    input: JSON.stringify({ day, sign, sky }),
  });
  if (response.status !== "completed" || !response.output_text) throw new Error("Incomplete featured forecast");
  const prose = JSON.parse(response.output_text) as FeaturedForecast;
  const italian = prose.italianEdition;
  if (!isFeaturedTranslation(italian, "it") || !isLocalizedPreview(italian, "it")) {
    throw new Error("Invalid original Italian forecast");
  }
  prose.localizedPreviews = { ...prose.localizedPreviews, it: { headline: italian.headline, teaser: italian.teaser } };
  for (const locale of PREFIX_LOCALES) {
    const copy = prose.localizedPreviews?.[locale];
    if (!isLocalizedPreview(copy, locale) || copy.teaser.trim() === prose.teaser.trim()) {
      throw new Error(`Invalid ${locale} forecast preview`);
    }
  }
  return validateFeatured({ ...prose, day, sign, publishedAtMs: Date.now(), model: FEATURED_MODEL });
}

/** Concurrent cron deliveries must not pay to compose the same multilingual issue twice. */
export async function publishFeaturedOnce(ref: DocumentReference, generate: () => Promise<FeaturedForecast>) {
  const owner = randomUUID();
  const lease = ref.collection("jobs").doc("generate");
  const db = ref.firestore;
  const status = await db.runTransaction(async tx => {
    const [article, lock] = await tx.getAll(ref, lease, { fieldMask: ["expiresAtMs"] });
    if (article.exists) return "exists" as const;
    if (Number(lock.get("expiresAtMs")) > Date.now()) return "generating" as const;
    tx.set(lease, { owner, expiresAtMs: Date.now() + 150_000 });
    return "claimed" as const;
  });
  if (status !== "claimed") return { status };

  try {
    const forecast = await generate();
    return await db.runTransaction(async tx => {
      const [article, lock] = await tx.getAll(ref, lease, { fieldMask: ["owner"] });
      if (lock.get("owner") !== owner) return { status: article.exists ? "exists" : "generating" };
      tx.delete(lease);
      if (article.exists) return { status: "exists" };
      tx.create(ref, forecast);
      return { status: "published", sign: forecast.sign };
    });
  } catch (error) {
    await db.runTransaction(async tx => {
      if ((await tx.get(lease)).get("owner") === owner) tx.delete(lease);
    });
    throw error;
  }
}
