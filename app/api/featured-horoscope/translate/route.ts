import { NextResponse } from "next/server";
import OpenAI from "openai";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { earliestWorldDay, readFeatured, featuredId } from "@/lib/featuredHoroscope";
import { canReadFeatured, authorizeFeaturedTranslation, FeaturedAccessError } from "@/lib/featuredHoroscopeAccess";
import { cachedFeaturedTranslation, isFeaturedTranslation, featuredTextFields as fields, type FeaturedText } from "@/lib/featuredTranslationCache";
import { FEATURED_MODEL } from "@/lib/featuredHoroscopeGenerate";
import { horoscopeActor, finishAccess } from "@/lib/horoscope/access-http";
import { getOneiroOpenAiApiKey } from "@/lib/openaiEnv";
import { translationMatchesTarget } from "@/lib/translationScript";
import { normalizeTranslationLanguage, TRANSLATION_LANGUAGE_LABELS } from "@/lib/translationLanguage";
import { HoroscopeAccessError } from "@/lib/horoscope/access";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 90;
const headers = { "Cache-Control": "private, no-store" };
const schema = { type: "object", additionalProperties: false, required: [...fields], properties: Object.fromEntries(fields.map(field => [field, { type: "string" }])) };

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 256) throw new FeaturedAccessError(400, "INVALID_REQUEST");
    const body = JSON.parse(raw) as { day?: unknown; lang?: unknown };
    const day = String(body.day ?? "");
    try { featuredId(day); } catch { throw new FeaturedAccessError(400, "INVALID_REQUEST"); }
    const lang = normalizeTranslationLanguage(body.lang);
    if (!lang || lang === "en") throw new FeaturedAccessError(400, "INVALID_LANGUAGE");
    if (day > earliestWorldDay()) throw new FeaturedAccessError(404, "NOT_FOUND");
    const { actor, newGuestId } = await horoscopeActor(request);
    const temporaryExpiry = await authorizeFeaturedTranslation(actor, day, lang, request);
    const cacheRef = adminFirestore().collection("featured_horoscopes").doc(day).collection("translations").doc(lang);
    const translation = await cachedFeaturedTranslation(cacheRef, lang, FEATURED_MODEL, async () => {
      const forecast = await readFeatured(day, undefined, lang === "it");
      if (!forecast) throw new FeaturedAccessError(404, "NOT_FOUND");
      if (lang === "it" && isFeaturedTranslation(forecast.italianEdition, lang)) return forecast.italianEdition;
    const apiKey = getOneiroOpenAiApiKey();
      if (!apiKey) throw new Error("OpenAI key is not configured");
      const response = await new OpenAI({ apiKey, timeout: 65_000, maxRetries: 0 }).responses.create({
        model: FEATURED_MODEL,
        reasoning: { effort: "low" },
        text: { format: { type: "json_schema", name: "featured_translation", strict: true, schema } },
        instructions: `Translate this daily horoscope naturally into ${TRANSLATION_LANGUAGE_LABELS[lang]}. Preserve every meaning, its warm literary voice and all seven fields. Do not invent new predictions or details. Return only the JSON fields.`,
        input: JSON.stringify(Object.fromEntries(fields.map(field => [field, forecast[field]]))),
      });
      if (response.status !== "completed" || !response.output_text) throw new Error("Incomplete translation");
      const translated = JSON.parse(response.output_text) as FeaturedText;
      if (fields.some(field => field !== "headline" && (typeof translated[field] !== "string" ||
        !translationMatchesTarget(translated[field], lang, forecast[field], "en")))) {
        throw new Error("Translation did not render the original in the requested language");
      }
      return translated;
    });
    if (temporaryExpiry && Date.now() >= temporaryExpiry && !await canReadFeatured(actor, day)) {
      throw new FeaturedAccessError(403, "READING_LOCKED");
    }
    return finishAccess(NextResponse.json({ translation }, { headers }), newGuestId);
  } catch (error) {
    const known = error instanceof FeaturedAccessError || error instanceof HoroscopeAccessError;
    const status = known ? error.status : error instanceof SyntaxError ? 400 : 503;
    return NextResponse.json({ code: known ? error.code : "UNAVAILABLE" }, { status, headers });
  }
}
