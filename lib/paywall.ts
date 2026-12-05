import { adUnlockUrl, navigateToAd } from "./adUnlock";
import { trackEvent } from "./analytics";

/**
 * Open the Google Offerwall for a locked action with a known target.
 * PaywallHost handles requests that do not specify a target for the ad.
 *
 * kinds:
 *  - "analysis"  — AI interpretation (diary, homepage Ask, inline prompts, quick symbol)
 *  - "save"      — saving a dream to the journal
 *  - "translate" — feed translation
 *  - "reading"  — the full analysis under a public dream
 */
export type PaywallKind = "analysis" | "save" | "translate" | "reading";

export type PaywallRequest = {
  kind: PaywallKind;
  /** The one feed translation paid for by a rewarded ad. */
  translation?: { sharedDreamId: string; targetLang: string };
  /** The one public dream whose analysis a rewarded ad opens. */
  reading?: { sharedDreamId: string };
  /**
   * Guest choice: sign in (Google) or earn the action through a rewarded ad.
   * "guest_limit" / "ip_limit" are the analysis quotas; "translate" is a feed
   * translation (guests have no free one — ad or sign-in).
   */
  guest?: { reason: "guest_limit" | "ip_limit" | "translate" | "reading"; signIn: () => void };
  /** analysis only: "daily" = today's free one is used, "limit" = all free ones are used. */
  reason?: "limit" | "daily";
  /** GA4 upgrade_prompt source. */
  source: string;
  /** Full-dream guest interpretation to resume in the journal after the ad. */
  analysisDreamText?: string;
  analysisDreamId?: string;
  analysisQuickSymbol?: { query: string; lens: import("@/lib/dream-lenses").DreamLens };
  /** Re-run the blocked action after the ad credit was granted. */
  retry?: () => void;
};

let listener: ((req: PaywallRequest) => void) | null = null;

export function openPaywall(req: PaywallRequest) {
  if (typeof window !== "undefined" && (req.kind === "save" || req.translation || req.reading)) {
    trackEvent("rewarded_ad_open", { source: req.source, kind: req.kind });
    navigateToAd(adUnlockUrl(req.kind, undefined, req.translation, req.reading));
    return;
  }
  if (listener) listener(req);
  else if (typeof window !== "undefined") window.location.href = "/app/upgrade";
}

export function subscribePaywall(fn: (req: PaywallRequest) => void) {
  listener = fn;
  return () => {
    if (listener === fn) listener = null;
  };
}
