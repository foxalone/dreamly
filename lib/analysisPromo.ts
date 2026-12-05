import type { Locale } from "./i18n/config";

export function analysisPromoVideo(locale: Locale): string {
  return `/promos/yourfit/v1/yourfit-${locale}.mp4`;
}

// The localized web clips and the Google Play clip all run for 13 seconds.
export const ANALYSIS_PROMO_DURATION_MS = 13_000;
export const YOURFIT_CLOSE_LEAD_MS = 2_000;
export const ANALYSIS_PROMO_WATCH_MS = ANALYSIS_PROMO_DURATION_MS - YOURFIT_CLOSE_LEAD_MS;
