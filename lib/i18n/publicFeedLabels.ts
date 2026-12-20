import type { Locale } from "./config";

export const publicFeedLabels: Record<Locale, { dream: string; story: string }> = {
  en: { dream: "Dream", story: "Story" },
  es: { dream: "Sueño", story: "Historia" },
  ar: { dream: "حلم", story: "قصة" },
  pt: { dream: "Sonho", story: "História" },
  de: { dream: "Traum", story: "Geschichte" },
  ru: { dream: "Сон", story: "История" },
  ja: { dream: "夢", story: "ストーリー" },
  fr: { dream: "Rêve", story: "Histoire" },
  it: { dream: "Sogno", story: "Storia" },
};
