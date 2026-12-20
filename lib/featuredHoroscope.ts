import type { Transaction } from "firebase-admin/firestore";
import { createHash } from "node:crypto";
import { translationMatchesTarget } from "@/lib/translationScript";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { SIGNS, isSign, type Sign } from "@/lib/horoscope/model";
import { isPrefixLocale, type Locale, type PrefixLocale } from "@/lib/i18n/config";
import frenchArchive from "@/lib/featured-horoscope-fr-public.json";
import germanArchive from "@/lib/featured-horoscope-de-public.json";
import spanishArchive from "@/lib/featured-horoscope-es-public.json";
import arabicArchive from "@/lib/featured-horoscope-ar-public.json";
import portugueseArchive from "@/lib/featured-horoscope-pt-public.json";
import russianArchive from "@/lib/featured-horoscope-ru-public.json";
import japaneseArchive from "@/lib/featured-horoscope-ja-public.json";
import italianArchive from "@/lib/featured-horoscope-it-public.json";
import sample from "@/lib/featured-horoscope-sample.json";

type PreviewCopy = { headline: string; teaser: string };

export type FeaturedForecast = {
  italianEdition?: Pick<FeaturedForecast, "headline" | "teaser" | "opening" | "relationships" | "work" | "wellbeing" | "takeaway">;
  japanesePreview?: PreviewCopy;
  localizedPreviews?: Partial<Record<PrefixLocale, PreviewCopy>>;
  day: string;
  sign: Sign;
  headline: string;
  teaser: string;
  opening: string;
  relationships: string;
  work: string;
  wellbeing: string;
  takeaway: string;
  publishedAtMs: number;
  model: string;
};

/** The new calendar day begins first at UTC+14 (Kiritimati). */
export function earliestWorldDay(now = Date.now()) {
  return new Date(now + 14 * 3_600_000).toISOString().slice(0, 10);
}

/** ISO week keyed by its Monday, using the featured article's calendar day. */
export function weekKey(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error("Invalid day");
  const date = new Date(`${day}T00:00:00Z`);
  if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== day) throw new Error("Invalid day");
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
}

export function featuredId(day: string) {
  weekKey(day);
  return day;
}

export function validateFeatured(value: unknown): FeaturedForecast {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid forecast");
  const data = value as Record<string, unknown>;
  featuredId(String(data.day ?? ""));
  if (!isSign(data.sign)) throw new Error("Invalid sign");
  for (const key of ["headline", "teaser", "opening", "relationships", "work", "wellbeing", "takeaway", "model"] as const) {
    if (typeof data[key] !== "string" || !data[key].trim()) throw new Error(`Invalid ${key}`);
  }
  if (String(data.headline).length > 120 || String(data.teaser).length > 360) throw new Error("Forecast copy too long");
  if (!Number.isFinite(Number(data.publishedAtMs))) throw new Error("Invalid publish time");
  return data as FeaturedForecast;
}

const archive: Record<PrefixLocale, Readonly<Record<string, PreviewCopy>>> = {
  ja: japaneseArchive, de: germanArchive, es: spanishArchive, ar: arabicArchive, pt: portugueseArchive, ru: russianArchive, fr: frenchArchive, it: italianArchive,
};
type PreviewFields = Pick<FeaturedForecast, "day" | "sign" | "headline" | "teaser" | "publishedAtMs" | "japanesePreview" | "localizedPreviews">;

export function isLocalizedPreview(value: unknown, locale: PrefixLocale): value is PreviewCopy {
  if (!value || typeof value !== "object") return false;
  return (["headline", "teaser"] as const).every(key => {
    const text = (value as Record<string, unknown>)[key];
    return typeof text === "string" && translationMatchesTarget(text, locale) && text.length <= (key === "headline" ? 120 : 360);
  });
}

export function publicFeatured(item: PreviewFields, locale: Locale = "en") {
  const { day, sign, headline, teaser, publishedAtMs } = item;
  let translated: PreviewCopy | undefined;
  if (isPrefixLocale(locale)) {
    const saved = item.localizedPreviews?.[locale];
    if (isLocalizedPreview(saved, locale)) translated = saved;
    else if (locale === "ja" && isLocalizedPreview(item.japanesePreview, locale)) translated = item.japanesePreview;
    else translated = archive[locale][day];
  }
  return {
    day, sign, publishedAtMs,
    headline: translated?.headline ?? headline,
    teaser: translated?.teaser ?? teaser,
    language: translated ? locale : "en" as const,
  };
}

/** Only public fields cross the database boundary when rendering a preview. */
export async function readPublicFeatured(day: string, locale: Locale = "en", tx?: Transaction) {
  featuredId(day);
  try {
    const db = adminFirestore();
    const [snapshot] = await (tx ?? db).getAll(db.collection("featured_horoscopes").doc(day), {
      fieldMask: ["day", "sign", "headline", "teaser", "publishedAtMs", ...(locale !== "en" ? [`localizedPreviews.${locale}`] : []), ...(locale === "ja" ? ["japanesePreview"] : [])],
    });
    if (snapshot.exists) {
      const data = snapshot.data();
      if (!data || data.day !== day || !isSign(data.sign) || typeof data.headline !== "string" ||
        typeof data.teaser !== "string" || !Number.isFinite(data.publishedAtMs)) throw new Error("Invalid forecast preview");
      return publicFeatured({ day, sign: data.sign, headline: data.headline, teaser: data.teaser,
        publishedAtMs: data.publishedAtMs, japanesePreview: data.japanesePreview, localizedPreviews: data.localizedPreviews }, locale);
    }
  } catch (error) {
    if (day !== sample.day) throw error;
    console.error("featured horoscope preview fallback", error);
  }
  return day === sample.day ? publicFeatured(validateFeatured(sample), locale) : null;
}

export function featuredSubject(actor: { uid: string } | { guestId: string }) {
  const value = "uid" in actor ? `user:${actor.uid}` : `guest:${actor.guestId}`;
  return createHash("sha256").update(value).digest("hex");
}

export async function readFeatured(day: string, tx?: Transaction, includeItalianEdition = false): Promise<FeaturedForecast | null> {
  featuredId(day);
  try {
    const db = adminFirestore();
    const [snap] = await (tx ?? db).getAll(db.collection("featured_horoscopes").doc(day), {
      fieldMask: ["day", "sign", "publishedAtMs", "model", "headline", "teaser", "opening", "relationships", "work", "wellbeing", "takeaway", ...(includeItalianEdition ? ["italianEdition"] : [])],
    });
    if (snap.exists) return validateFeatured(snap.data());
  } catch (error) {
    if (day !== sample.day) throw error;
    console.error("featured horoscope sample fallback", error);
  }
  return day === sample.day ? validateFeatured(sample) : null;
}

export function randomFeaturedSign(random = Math.random): Sign {
  return SIGNS[Math.floor(random() * SIGNS.length) % SIGNS.length];
}
