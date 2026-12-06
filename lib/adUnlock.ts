/**
 * Rewarded ad via the AdSense Offerwall ("View a short ad").
 *
 * Google Ad Manager's own rewarded slot (lib/rewardedAd.ts) is only filled by
 * line items / Ad Exchange, which this network does not have, so GPT answers
 * "no fill". The AdSense Offerwall, on the other hand, is filled by Google
 * itself — but it cannot be opened from JavaScript: it renders on page load,
 * on the pages included in its AdSense configuration. Dreamly therefore uses
 * a dedicated page, /ad/unlock, where the Offerwall is configured to appear at
 * once ("Show after 0 page views"). The page waits for the Offerwall to be shown
 * and closed, books the selected action with the same /ad-reward routes, and returns
 * to `next`.
 *
 * The action to resume is kept in sessionStorage (the paywall's retry closure
 * cannot survive the navigation).
 */
import type { PaywallKind } from "@/lib/paywall";
import { localePath, localeFromPathname } from "@/lib/i18n/path";
import { isJaDreamFormPath } from "./jaPilotPaths";

export const AD_UNLOCK_PATH = "/ad/unlock";
export const YOURFIT_AD_PARAM = "yourfit";
export const AD_FALLBACK_PARAM = "fallback";

export function analysisPromoUrl(adUrl: string) {
  const params = new URLSearchParams(adUrl.split("?")[1]);
  params.set("kind", "analysis");
  params.set(YOURFIT_AD_PARAM, "1");
  return `${AD_UNLOCK_PATH}?${params}`;
}

const PENDING_KEY = "dreamly.adUnlock";

export type AdUnlockPending = {
  kind: PaywallKind;
  /** Full guest dream: only its journal card may consume the analysis retry. */
  dreamText?: string;
  /** The Japanese form owns its own ad return and its server attempt. */
  returnTo?: string;
  attemptId?: string;
  analysisLens?: import("@/lib/dream-lenses").DreamLens;
  quickSymbol?: { query: string; lens: import("@/lib/dream-lenses").DreamLens };
  /** feed translation: the shared dream to translate when back */
  dreamId?: string;
  /** Comment translation to resume after the Offerwall navigation. */
  commentId?: string;
  targetLang?: string;
  /** Restore the full analysis after an ad for its translation. */
  analysisFull?: boolean;
  /** Number of feed entries loaded when the translation ad was opened. */
  feedLimit?: number;
  /** Keep an unsaved journal entry across the Offerwall's full navigation. */
  draft?: { text: string; tab: "DREAMS" | "STORIES" | "JOURNAL"; usedVoice: boolean };
  quickSymbolSave?: { query: string; answer: string; matched: boolean; slug: string | null; cost: number; lens: import("@/lib/dream-lenses").DreamLens };
  /** Set only after the server confirms ad access or the first-free fallback. */
  ready?: boolean;
  yourfitPromo?: boolean;
  googleOfferwallShown?: boolean;
  atMs: number;
};

/** Keep feedback visible while the browser waits for the Offerwall document. */
export function navigateToAd(url: string, onLeave?: () => void) {
  clearOfferwallEntitlement();
  const notice = document.getElementById("ad-navigation-notice");
  if (notice) notice.hidden = false;
  const hide = () => { if (notice) notice.hidden = true; };
  const leave = () => {
    hide();
    window.removeEventListener("keydown", escape);
    onLeave?.();
  };
  const escape = (event: KeyboardEvent) => { if (event.key === "Escape") hide(); };
  window.addEventListener("pagehide", leave, { once: true });
  window.addEventListener("keydown", escape);
  try {
    window.location.assign(url);
  } catch (error) {
    window.removeEventListener("pagehide", leave);
    leave();
    throw error;
  }
}

export function adUnlockUrl(
  kind: PaywallKind,
  next?: string,
  translation?: { sharedDreamId: string; targetLang: string },
  reading?: { sharedDreamId: string },
) {
  const params = new URLSearchParams({ kind });
  if (kind === "translate" && translation) {
    params.set("sharedDreamId", translation.sharedDreamId);
    params.set("targetLang", translation.targetLang);
  }
  if (kind === "reading" && reading?.sharedDreamId) {
    params.set("sharedDreamId", reading.sharedDreamId);
  }
  const target = next ?? (typeof window !== "undefined" ? window.location.pathname + window.location.search : "/");
  const locale = localeFromPathname(typeof window !== "undefined" ? window.location.pathname : target);
  params.set("next", kind === "analysis" ? analysisAdReturnPath(target, locale) : safeNext(target));
  if (typeof window !== "undefined") params.set("locale", locale);
  return `${AD_UNLOCK_PATH}?${params.toString()}`;
}

/** Only same-origin paths are followed back. */
export function safeNext(value: unknown): string {
  const s = typeof value === "string" ? value.trim() : "";
  if (!s.startsWith("/") || s.startsWith("//") || s.startsWith(AD_UNLOCK_PATH)) return "/";
  return s;
}

export function analysisAdReturnPath(next: string, locale = localeFromPathname(safeNext(next))): string {
  return isJaDreamFormPath(next) ? next : localePath("/app/dreams", locale);
}

export function setAdUnlockPending(p: Omit<AdUnlockPending, "atMs">) {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...p, atMs: Date.now() }));
  } catch {
    /* private mode etc. — other actions still work; a translation needs its target */
  }
}

export function clearAdUnlockPending(kind?: PaywallKind) {
  try {
    if (kind && !peekAdUnlockPending(kind)) return;
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    /* ignore */
  }
}

/** Keep an ad retry attached when a cached dream becomes an account document. */
export function bindAdUnlockDream(text: string, dreamId: string) {
  try {
    const pending = peekAdUnlockPending("analysis");
    if (pending?.dreamText !== text || pending.quickSymbol) return;
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...pending, dreamId, dreamText: undefined }));
  } catch { /* The saved dream remains available for a manual retry. */ }
}

/** A navigation back is not a grant. Keep the action until access is confirmed. */
export function markAdUnlockReady(kind?: PaywallKind, yourfitPromo = false) {
  try {
    const pending = peekAdUnlockPending(kind);
    if (pending) sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...pending, ready: true, yourfitPromo }));
  } catch { /* Storage may be unavailable. */ }
}

export function keepPendingAnalysisForGoogle() {
  try {
    const pending = peekAdUnlockPending("analysis");
    if (pending) sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...pending, googleOfferwallShown: true }));
  } catch { /* Storage may be unavailable. */ }
}

function pendingIsCurrent(pending: AdUnlockPending) {
  return typeof pending.atMs === "number" && (Date.now() - pending.atMs <= 10 * 60_000 ||
    (pending.kind === "analysis" && pending.googleOfferwallShown === true));
}

/** Consume a confirmed retry or restore an unsaved journal draft. */
export function takeAdUnlockPending(kind?: PaywallKind, dreamText?: string, returnTo?: string): AdUnlockPending | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as AdUnlockPending;
    if (kind && p.kind !== kind) return null;
    if (p.returnTo !== returnTo) return null;
    if (dreamText !== undefined && (p.quickSymbol || (p.dreamId && !p.dreamText))) return null;
    if (dreamText !== undefined && p.dreamText && p.dreamText !== dreamText) return null;
    if (p?.kind !== "save" && p?.ready !== true) return null;
    sessionStorage.removeItem(PENDING_KEY);
    if (!p || !pendingIsCurrent(p)) return null;
    return p;
  } catch {
    return null;
  }
}

/** Read the selected action on the Offerwall page without consuming its return-to-feed retry. */
export function peekAdUnlockPending(kind?: PaywallKind): AdUnlockPending | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as AdUnlockPending;
    return p && (!kind || p.kind === kind) && pendingIsCurrent(p) ? p : null;
  } catch {
    return null;
  }
}

/**
 * Elements the AdSense Offerwall (Funding Choices) adds to the page. Class
 * and id names are prefixed "fc-"; the dialog itself is a fixed overlay.
 */
export function isOfferwallElement(el: Element): boolean {
  const cls = typeof el.className === "string" ? el.className : "";
  const id = el.id ?? "";
  return /(^|\s)fc-/.test(cls) || id.startsWith("fc-") || /(^|\s)fc-/.test(el.getAttribute("class") ?? "");
}

/**
 * The Offerwall grants an entitlement after the ad (configured as "1 page
 * view") and keeps it in the first-party cookie FCOEC. That page view would be
 * the NEXT visit to /ad/unlock, so the Offerwall would only render every other
 * time. The action is already booked on our server by then, so once it is,
 * the entitlement is dropped and the next unlock shows an ad again.
 */
export function clearOfferwallEntitlement() {
  try {
    const host = window.location.hostname;
    for (const domain of ["", host, `.${host}`]) {
      document.cookie = `FCOEC=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  } catch {
    /* ignore */
  }
}
