"use client";

import AdWaitBar from "@/app/components/AdWaitBar";
import YourFitPromo from "@/app/components/YourFitPromo";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getAdditionalUserInfo, onAuthStateChanged, type User } from "firebase/auth";
import { Loader2, LogIn } from "lucide-react";

import { auth } from "@/lib/firebase";
import { AD_FALLBACK_PARAM, analysisAdReturnPath, analysisPromoUrl, YOURFIT_AD_PARAM, clearAdUnlockPending, markAdUnlockReady, clearOfferwallEntitlement, safeNext, peekAdUnlockPending } from "@/lib/adUnlock";
import { readHomeDreamQueue, writeHomeDreamPending } from "@/lib/homeDreamPending";
import { trackAuth, trackEvent } from "@/lib/analytics";
import { ensureUserProfileOnSignIn } from "@/lib/auth/ensureUserProfile";
import { signInWithOptions } from "@/lib/auth/signInWithOptions";
import { isDreamlyAndroidApp } from "@/lib/auth/isDreamlyAndroidApp";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/config";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { browserLocale } from "@/lib/i18n/browser-language";
import { getMessages } from "@/lib/i18n/messages";
import { localeFromPathname } from "@/lib/i18n/path";
import type { PaywallKind } from "@/lib/paywall";
import { analysisAttemptReporter, pendingAnalysisAttemptId } from "@/lib/reportAnalysisAttempt";
import { hasNewOfferwallEntitlement, offerwallEntitlement, recoverOfferwallSession, startOfferwallSession, updateOfferwallSession } from "@/lib/offerwallSession";
import { ANALYSIS_OFFERWALL_START_TIMEOUT_MS, OFFERWALL_PLAYBACK_TIMEOUT_MS, analysisOfferwallUnavailable, analysisOfferwallVisible, offerwallPlayerVisible, offerwallVisible } from "@/lib/offerwallVisibility";
import { markLoveMatchAdReady } from "@/lib/loveMatchAd";
import PlansModal from "@/app/components/PlansModal";
import type { OneTimePurchase } from "@/app/components/OneTimePurchaseButton";
import { actionPurchaseCopy } from "@/lib/i18n/action-purchase";
import { isJaDreamFormPath } from "@/lib/jaPilotPaths";
import { yourfitDailyLimitCopy, yourfitPromoCopy } from "@/lib/i18n/yourfitPromo";
import AnalysisPromoVideo from "./AnalysisPromoVideo";
import FeaturedAyetFallback, { type FeaturedFallbackOutcome } from "./FeaturedAyetFallback";

type Phase = "waiting" | "showing" | "checking" | "house-ad" | "subscription" | "granting" | "done" | "unavailable" | "failed";

// How long Google gets to render the Offerwall before we give up.
const APPEAR_TIMEOUT_MS = 12_000;
const FEATURED_AYET_APPEAR_TIMEOUT_MS = 6_000;
const CHOICE_TIMEOUT_MS = 18_000;
const ENTITLEMENT_WAIT_MS = 5_000;
const POLL_MS = 300;
const GOOGLE_RETURN_KEY = "dreamly:adGoogleReturn";
const japaneseAdCopy = {
  title: "広告を見て夢を読み解く",
  waiting: "広告を読み込んでいます…",
  watching: "広告が終わると元のページに戻ります。",
  stalled: "広告の読み込みに時間がかかっています。",
  done: "元のページに戻っています…",
  none: "現在表示できる広告がありません。時間をおいて、もう一度お試しください。",
  dailyLimit: "本日の広告視聴の上限に達しました。",
  failed: "広告での利用を確認できませんでした。もう一度お試しください。",
  back: "夢の入力に戻る",
};

function kindFrom(value: string | null): PaywallKind | "horoscope" | "featured" | "tarot" | "love-match" {
  if (value === "horoscope") return "horoscope";
  if (value === "featured") return "featured";
  if (value === "tarot") return "tarot";
  if (value === "love-match") return "love-match";
  if (value === "save" || value === "translate" || value === "reading") return value;
  return "analysis";
}

/**
 * Waits for a verified AdSense entitlement, books the selected action and returns to it.
 */
export default function AdUnlockClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const kind = kindFrom(sp.get("kind"));
  const requestedNext = safeNext(sp.get("next"));
  const localeParam = sp.get("locale");
  const locale = isLocale(localeParam) ? localeParam : localeFromPathname(requestedNext);
  const next = kind === "analysis" ? analysisAdReturnPath(requestedNext, locale) : requestedNext;
  const japanese = kind === "analysis" && isJaDreamFormPath(next);
  const back = kind === "tarot" ? safeNext(sp.get("back")) : next;
  const t = getMessages(locale);
  const fallbackOnly = sp.get(AD_FALLBACK_PARAM) === "1";
  const [phase, setPhase] = useState<Phase>(fallbackOnly && kind !== "analysis"
    ? kind === "translate" || kind === "reading" ? "checking" : "unavailable"
    : "waiting");
  const [houseEligible, setHouseEligible] = useState(false);
  const [houseBusy, setHouseBusy] = useState(false);
  const [houseError, setHouseError] = useState(false);
  const houseRequestInFlight = useRef(false);
  const [adDailyLimit, setAdDailyLimit] = useState(false);
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [signInBusy, setSignInBusy] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  const [showPaidChoices, setShowPaidChoices] = useState(true);
  const [featuredFallbackFinished, setFeaturedFallbackFinished] = useState(false);
  const featuredFallbackChallenge = kind === "featured" && sp.get("ayet") === "1" ? sp.get("challenge") : null;
  const showFeaturedFallback = phase === "unavailable" && user === null && featuredFallbackChallenge && !featuredFallbackFinished;
  const useYourfit = kind === "analysis" && sp.get(YOURFIT_AD_PARAM) === "1";
  const watchGoogle = !useYourfit && !fallbackOnly && (phase === "waiting" || phase === "showing" || (phase === "unavailable" && !!featuredFallbackChallenge));
  const handleFeaturedFallback = useCallback((outcome: FeaturedFallbackOutcome) => {
    setFeaturedFallbackFinished(true);
    if (outcome === "google-shown") setPhase("showing");
    if (outcome === "google-complete") setPhase("granting");
    if (outcome === "unlocked") {
      setPhase("done");
      router.replace(next);
    }
  }, [next, router]);
  const report = useRef<ReturnType<typeof analysisAttemptReporter> | null>(null);
  const reportedPromo = useRef(false);
  const openingFallback = useRef(false);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  useEffect(() => {
    if (kind !== "analysis" || report.current) return;
    report.current = analysisAttemptReporter(undefined, async () => {
      await auth.authStateReady();
      return auth.currentUser?.getIdToken();
    });
    report.current("ad_page_opened");
  }, [kind]);
  useEffect(() => {
    if (kind !== "analysis") return;
    const leave = () => {
      const saved = recoverOfferwallSession(document.cookie);
      if (saved?.status === "completed") report.current?.("ad_overlay_closed");
      if (!openingFallback.current && phaseRef.current !== "done") report.current?.("ad_page_left");
    };
    window.addEventListener("pagehide", leave);
    return () => window.removeEventListener("pagehide", leave);
  }, [kind]);
  useEffect(() => {
    if ((phase !== "granting" && phase !== "checking") || user !== undefined) return;
    const timer = setTimeout(() => {
      report.current?.("ad_auth_timeout");
      setPhase("failed");
    }, 20_000);
    return () => clearTimeout(timer);
  }, [phase, user]);
  useEffect(() => {
    if (!japanese && kind === "analysis" && user === null && (phase === "unavailable" || phase === "failed")) report.current?.("ad_signin_available");
  }, [japanese, kind, user, phase]);
  const rewardId = useRef<string>("");
  const pending = useRef<ReturnType<typeof peekAdUnlockPending> | undefined>(undefined);
  if (pending.current === undefined) pending.current = kind === "analysis" || kind === "translate" || kind === "reading" ? peekAdUnlockPending(kind) : null;
  if (!rewardId.current) rewardId.current = crypto.randomUUID();

  useEffect(() => {
    // A refresh after the X/grant response resumes access without another ad.
    if (pending.current?.ready && (pending.current.yourfitPromo || useYourfit)) {
      setPhase("done");
      router.replace(next);
    }
  }, [next, router, useYourfit]);

  useEffect(() => {
    if (!useYourfit || pending.current?.ready) return;
    const session = startOfferwallSession(next, rewardId.current, document.cookie);
    if (session) rewardId.current = session.rewardId;
    const recovered = recoverOfferwallSession(document.cookie);
    if (recovered?.status === "granted") {
      markAdUnlockReady();
      setPhase("done");
      router.replace(recovered.next);
    } else if (recovered?.status === "completed") {
      setPhase("granting");
    } else {
      // An entitlement arriving after this point cannot schedule a second reward.
      updateOfferwallSession({ status: "yourfit" });
      setPhase("checking");
    }
  }, [next, router, useYourfit]);

  useEffect(() => onAuthStateChanged(auth, (u) => setUser(u)), []);

  useEffect(() => { if (kind !== "tarot") router.prefetch(next); }, [kind, next, router]);

  // Android's Google flow reloads this page. Resume the same destination after
  // authentication instead of starting another ad or showing another sign-in.
  useEffect(() => {
    if (!user) return;
    try {
      const raw = sessionStorage.getItem(GOOGLE_RETURN_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as { next: string; atMs: number };
      sessionStorage.removeItem(GOOGLE_RETURN_KEY);
      if (saved.next !== back || Date.now() - saved.atMs > 10 * 60_000) return;
      report.current?.("auth_succeeded");
      void ensureUserProfileOnSignIn(user).then(() => {
        if (kind === "translate" || kind === "reading") markAdUnlockReady(kind);
        router.replace(back);
      });
    } catch {
      // A normal popup sign-in does not need session storage.
    }
  }, [user, back, kind, router]);

  // Watch the DOM for the Offerwall overlay.
  useEffect(() => {
    if (!watchGoogle) return;
    const isAnalysis = kind === "analysis";
    const saved = isAnalysis ? startOfferwallSession(next, rewardId.current, document.cookie) : null;
    if (saved) rewardId.current = saved.rewardId;
    const initialEntitlement = saved?.initialEntitlement ?? offerwallEntitlement(document.cookie);
    // A remembered appearance disables fallback after a reload. A new
    // entitlement is still required to resume analysis.
    let seen = phase === "showing" || saved?.shown === true;
    let timedOut = phase === "unavailable";
    let overlayClosedAt: number | null = null;
    let shownAt = Date.now();
    let interactedAt: number | null = null;
    let playerShown = false;
    const noGoogleAd = () => {
      if (openingFallback.current) return;
      // The featured forecast's signed fallback can still yield to a late Google ad.
      if (featuredFallbackChallenge || (kind === "analysis" && !pending.current)) {
        setPhase("unavailable");
        return;
      }
      openingFallback.current = true;
      const url = new URL(window.location.href);
      if (isAnalysis) {
        updateOfferwallSession({ status: "yourfit" });
        window.location.replace(analysisPromoUrl(url.pathname + url.search));
      } else {
        url.searchParams.set(AD_FALLBACK_PARAM, "1");
        window.location.replace(url.pathname + url.search);
      }
    };
    const markInteraction = (event: MouseEvent) => {
      if (seen && interactedAt === null && event.target instanceof Element &&
          event.target.closest('[class*="fc-"], [id^="fc-"]')) interactedAt = Date.now();
    };
    const appearTimeoutMs = featuredFallbackChallenge ? FEATURED_AYET_APPEAR_TIMEOUT_MS : APPEAR_TIMEOUT_MS;
    const started = Date.now();
    const tick = () => {
      if (openingFallback.current) return;
      const now = Date.now();
      const cookie = document.cookie;
      const recovered = isAnalysis ? recoverOfferwallSession(cookie) : null;
      if (recovered?.status === "granted") {
        markAdUnlockReady();
        setPhase("done");
        router.replace(recovered.next);
        return;
      }
      const playerVisible = isAnalysis && offerwallPlayerVisible();
      const visible = isAnalysis ? playerVisible || analysisOfferwallVisible() : offerwallVisible();
      if (recovered?.status === "completed" && !visible) {
        setPhase("granting");
        return;
      }
      if (!seen) {
        if (visible) {
          seen = true;
          shownAt = now;
          if (isAnalysis) updateOfferwallSession({ shown: true });
          trackEvent("offerwall_shown", { kind });
          report.current?.("ad_shown");
          setPhase("showing");
        } else if (!isAnalysis && !timedOut && now - started >= appearTimeoutMs) {
          timedOut = true;
          trackEvent("offerwall_unavailable", { kind });
          report.current?.("ad_unavailable");
          noGoogleAd();
        }
      }
      if (playerVisible && !playerShown) {
        playerShown = true;
        report.current?.("ad_player_opened");
      }
      const hasReceipt = hasNewOfferwallEntitlement(cookie, initialEntitlement);
      if (isAnalysis && !timedOut && !hasReceipt && !document.hidden && analysisOfferwallUnavailable(now, started, seen)) {
        timedOut = true;
        trackEvent("offerwall_unavailable", { kind });
        report.current?.("ad_unavailable");
        noGoogleAd();
        return;
      }
      if (!seen) return;
      if (visible) {
        overlayClosedAt = null;
        if (!isAnalysis && !hasReceipt && !document.hidden) {
          const googleFrameFocused = document.activeElement?.closest('iframe[class*="fc-"], iframe[id^="fc-"], [class*="fc-"] iframe, [id^="fc-"] iframe');
          if (googleFrameFocused || document.fullscreenElement) interactedAt ??= now;
          const stalled = interactedAt === null ? now - shownAt >= CHOICE_TIMEOUT_MS : now - interactedAt >= OFFERWALL_PLAYBACK_TIMEOUT_MS;
          if (stalled) {
            report.current?.("ad_stalled");
            noGoogleAd();
          }
        }
        return;
      }
      if (!hasReceipt) {
        if (isAnalysis) return;
        // The choice can close before the player opens or the entitlement
        // arrives. Allow that transition without granting on close alone.
        overlayClosedAt ??= now;
        if (now - overlayClosedAt >= ENTITLEMENT_WAIT_MS) {
          report.current?.("ad_reward_failed");
          noGoogleAd();
        }
        return;
      }
      if (isAnalysis) updateOfferwallSession({ status: "completed" });
      report.current?.("ad_overlay_closed");
      setPhase("granting");
    };
    // React as soon as Google inserts or changes its overlay. Polling remains
    // as a fallback for visibility changes that don't mutate the DOM.
    // Do not defer this to requestAnimationFrame: Google may navigate/restore
    // the source page as it removes the overlay, before another frame runs.
    const observer = new MutationObserver(tick);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden", "aria-hidden", "data-slotcar-rewarded"] });
    if (isAnalysis) document.addEventListener("visibilitychange", tick);
    else document.addEventListener("click", markInteraction, true);
    tick();
    const startTimeout = isAnalysis ? setTimeout(tick, ANALYSIS_OFFERWALL_START_TIMEOUT_MS) : undefined;
    const id = setInterval(tick, POLL_MS);
    return () => {
      observer.disconnect();
      if (isAnalysis) document.removeEventListener("visibilitychange", tick);
      else document.removeEventListener("click", markInteraction, true);
      clearTimeout(startTimeout);
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchGoogle, featuredFallbackChallenge]);

  // Book the selected action once the Offerwall closed (and auth state is known).
  useEffect(() => {
    if (phase !== "granting" || user === undefined) return;
    const translation = kind === "translate" && pending.current?.dreamId && pending.current?.targetLang
      ? { sharedDreamId: pending.current.dreamId, targetLang: pending.current.targetLang }
      : kind === "translate" && sp.get("sharedDreamId") && sp.get("targetLang")
        ? { sharedDreamId: sp.get("sharedDreamId")!, targetLang: sp.get("targetLang")! }
        : null;
    if (kind === "translate" && !translation) { setPhase("failed"); return; }
    const readingId = kind === "reading" ? (pending.current?.dreamId || sp.get("sharedDreamId") || "") : "";
    if (kind === "reading" && !readingId) { setPhase("failed"); return; }
    let cancelled = false;
    const controller = new AbortController();
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
      report.current?.("ad_grant_timeout");
      if (!cancelled) setPhase("failed");
    }, 20_000);
    report.current?.("ad_grant_started");
    (async () => {
      try {
        let res: Response;
        if (kind === "horoscope" || kind === "featured" || kind === "tarot" || kind === "love-match") {
          const headers: Record<string,string> = {"Content-Type":"application/json",[kind === "tarot" ? "x-tarot-request" : "x-horoscope-request"]:"1"};
          if (kind === "love-match") {
            delete headers["x-horoscope-request"];
            headers["x-love-match-request"] = "1";
          }
          if(user) headers.Authorization = `Bearer ${await user.getIdToken()}`;
          res = await fetch(kind === "horoscope" ? "/api/horoscope/ad" : kind === "featured" ? "/api/featured-horoscope/ad" : kind === "tarot" ? "/api/tarot/ad" : "/api/love-compatibility/ad", {method:"POST",headers,body:JSON.stringify({action:"complete",challenge:sp.get("challenge")})});
        } else if (user) {
          const idToken = await user.getIdToken();
          res = await fetch("/api/dreams/ad-reward", {
            method: "POST",
            keepalive: true,
            signal: controller.signal,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken, kind, rewardId: rewardId.current, attemptId: kind === "analysis" ? pendingAnalysisAttemptId() : undefined, ...translation, ...(readingId ? { sharedDreamId: readingId } : {}) }),
          });
        } else {
          res = await fetch("/api/dreams/guest-ad-reward", {
            method: "POST",
            credentials: "same-origin",
            keepalive: true,
            signal: controller.signal,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ kind, rewardId: rewardId.current, attemptId: kind === "analysis" ? pendingAnalysisAttemptId() : undefined, ...translation, ...(readingId ? { sharedDreamId: readingId } : {}) }),
          });
        }
        if (cancelled) return;
        if (!res.ok) {
          const error = await res.json().catch(() => ({}));
          setAdDailyLimit(res.status === 429 && error.code === "AD_DAILY_LIMIT");
          report.current?.("ad_grant_rejected", { httpStatus: res.status });
          trackEvent("offerwall_grant_failed", { kind, status: res.status });
          setPhase("failed");
          return;
        }
        if(kind === "horoscope") {
          const grant = await res.json();
          await fetch("/api/horoscope/request",{method:"POST",headers:{"Content-Type":"application/json","x-horoscope-request":"1"},body:JSON.stringify({sign:grant.sign,locale})});
        }
        if (kind === "love-match" && !markLoveMatchAdReady(sp.get("challenge") || "")) {
          setPhase("failed");
          return;
        }
        report.current?.("ad_reward_confirmed");
        trackEvent("rewarded_ad_granted", { source: `offerwall_${kind}` });
        if (kind === "analysis") {
          updateOfferwallSession({ status: "granted" });
        }
        if (kind === "analysis" || kind === "translate" || kind === "reading" || kind === "save") markAdUnlockReady(kind);
        clearOfferwallEntitlement();
        setPhase("done");
        report.current?.("ad_resume_started");
        if (kind === "tarot") window.location.replace(next);
        else router.replace(next);
      } catch {
        if (!timedOut) report.current?.("ad_grant_network_failed");
        if (!cancelled) setPhase("failed");
      } finally {
        clearTimeout(timeout);
      }
    })();
    return () => {
      cancelled = true;
      // A pending grant may still succeed after navigation; do not abort it.
    };
  }, [phase, user, kind, next, router, sp, locale]);

  // Analysis has its own video reward. Other actions use their existing fallback.
  useEffect(() => {
    if (phase !== "checking" || user === undefined) return;
    if (kind === "analysis") { setPhase(pending.current ? "house-ad" : "unavailable"); return; }
    if (kind !== "translate" && kind !== "reading") { setPhase("unavailable"); return; }
    let cancelled = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);
    void (async () => {
      const idToken = user ? await user.getIdToken() : undefined;
      return fetch(user ? "/api/dreams/ad-reward" : "/api/dreams/guest-ad-reward", {
        method: "POST",
        credentials: "same-origin",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, noAdAvailable: true, checkOnly: true, idToken,
          sharedDreamId: pending.current?.dreamId || sp.get("sharedDreamId"),
          targetLang: pending.current?.targetLang || sp.get("targetLang"),
        }),
      });
    })().then(async (res) => {
      const data = res.ok ? await res.json() : null;
      if (cancelled) return;
      const eligible = data?.yourfitPromo === true;
      setHouseEligible(eligible);
      if (eligible) {
        trackEvent("yourfit_promo_eligible", { campaign: `first_${kind}_no_ad`, placement: `${user ? "account" : "guest"}_${kind}_result`, language: locale });
      }
      setPhase(eligible ? "house-ad" : "unavailable");
    }).catch(() => {
      if (!cancelled) setPhase("failed");
    }).finally(() => clearTimeout(timeout));
    return () => { cancelled = true; controller.abort(); clearTimeout(timeout); };
  }, [phase, user, kind, next, router, locale, sp]);

  async function closeHouseAd() {
    if (phase !== "house-ad" || houseRequestInFlight.current || user === undefined) return;
    if (kind !== "translate" && kind !== "reading") return;
    if (!houseEligible) {
      setPhase("unavailable");
      return;
    }
    houseRequestInFlight.current = true;
    setHouseBusy(true);
    setHouseError(false);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);
    try {
      const idToken = user ? await user.getIdToken() : undefined;
      const res = await fetch(user ? "/api/dreams/ad-reward" : "/api/dreams/guest-ad-reward", {
        method: "POST", credentials: "same-origin", signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, noAdAvailable: true, idToken,
          sharedDreamId: pending.current?.dreamId || sp.get("sharedDreamId"),
          targetLang: pending.current?.targetLang || sp.get("targetLang"),
        }),
      });
      if (res.status === 403 || res.status === 429) { setPhase("unavailable"); return; }
      const data = res.ok ? await res.json() : null;
      if (data?.yourfitPromo !== true) throw new Error("HOUSE_AD_GRANT_FAILED");
      trackEvent("yourfit_promo_closed", { campaign: `first_${kind}_no_ad`, placement: `${user ? "account" : "guest"}_${kind}_result`, language: locale, format: "interstitial", visible_seconds: 5 });
      markAdUnlockReady(kind, true);
      setPhase("done");
      report.current?.("ad_resume_started");
      router.replace(next);
    } catch {
      // Retry X after a network failure without making the viewer wait again.
      setHouseError(true);
    } finally {
      clearTimeout(timeout);
      houseRequestInFlight.current = false;
      setHouseBusy(false);
    }
  }

  async function signIn() {
    if (signInBusy) return;
    setSignInBusy(true);
    setSignInError(null);
    const action = kind === "analysis" ? peekAdUnlockPending("analysis") : null;
    if (action?.dreamText) {
      const dream = readHomeDreamQueue().find((item) => item.text === action.dreamText);
      if (dream && !dream.analysis) writeHomeDreamPending(dream.text, { resumeAnalysis: true });
      // Sign-in resumes via the journal import; no ad reward was granted.
      clearAdUnlockPending();
    }
    try {
      const credential = await signInWithOptions({ beforeGoogle: () => {
        if (!isDreamlyAndroidApp()) return;
        try {
          sessionStorage.setItem(GOOGLE_RETURN_KEY, JSON.stringify({ next: back, atMs: Date.now() }));
        } catch {
          // Google authentication can still proceed without storage.
        }
      }, onAuthEvent: (event) => report.current?.(event) });
      if (!credential) return;
      await ensureUserProfileOnSignIn(credential.user);
      trackAuth(!!getAdditionalUserInfo(credential)?.isNewUser);
      if (kind === "translate" || kind === "reading") markAdUnlockReady(kind);
      router.replace(back);
    } catch (error) {
      if ((error as { code?: string }).code === "auth/popup-closed-by-user") return;
      try { sessionStorage.removeItem(GOOGLE_RETURN_KEY); } catch { /* ignore */ }
      setSignInError(error instanceof Error ? error.message : t.game.error);
    } finally {
      setSignInBusy(false);
    }
  }

  const m = japanese ? japaneseAdCopy : t.adUnlock;
  const oneTime: OneTimePurchase = {
    kind,
    challenge: sp.get("challenge") ?? undefined,
    sharedDreamId: kind === "analysis" ? undefined : sp.get("sharedDreamId") ?? pending.current?.dreamId ?? undefined,
    targetLang: sp.get("targetLang") ?? pending.current?.targetLang ?? undefined,
    next,
  };
  const text =
    phase === "done"
      ? m.done
      : phase === "unavailable"
        ? showFeaturedFallback ? m.waiting : m.none
        : phase === "failed"
          ? adDailyLimit ? m.dailyLimit : japanese ? japaneseAdCopy.failed : t.plansModal.adFailed
          : phase === "showing"
            ? m.watching
            : m.waiting;

  const promoLocale = typeof navigator === "undefined"
    ? DEFAULT_LOCALE
    : browserLocale(navigator.languages?.length ? navigator.languages : [navigator.language]) ?? DEFAULT_LOCALE;
  const handlePromoEarned = useCallback(() => {
    if (reportedPromo.current) {
      trackEvent("yourfit_promo_completed", { campaign: "analysis_no_ad", placement: `${user ? "account" : "guest"}_dream_result`, language: promoLocale, format: "video" });
    }
    markAdUnlockReady("analysis", true);
  }, [promoLocale, user]);
  const continueAfterPromo = useCallback(() => {
    setPhase("done");
    report.current?.("ad_resume_started");
    router.replace(next);
  }, [next, router]);
  const reportPromoFailure = useCallback((httpStatus: number) => {
    report.current?.("ad_grant_rejected", { httpStatus });
  }, []);
  const reportPromoCloseClick = useCallback(() => report.current?.("yourfit_close_clicked"), []);
  const reportPromoLeftWithoutClick = useCallback(() => report.current?.("yourfit_left_without_click"), []);
  const showSubscription = useCallback(() => {
    report.current?.("yourfit_daily_limit", { httpStatus: 429 });
    setPhase("subscription");
  }, []);
  const closeAnalysisFallback = () => {
    report.current?.("back");
    clearAdUnlockPending("analysis");
    router.replace(back);
  };

  if (phase === "subscription") return (
    <LocaleProvider locale={locale} messages={t}>
      <PlansModal
        open
        onClose={closeAnalysisFallback}
        onPlanSelected={() => clearAdUnlockPending("analysis")}
        source="yourfit_daily_limit"
        title={t.plansModal.saveTitle}
        body={yourfitDailyLimitCopy[locale]}
      />
    </LocaleProvider>
  );

  if (phase === "house-ad" && kind === "analysis" && user !== undefined) {
    const promoMessages = getMessages(promoLocale);
    return <AnalysisPromoVideo user={user} sessionId={rewardId.current} attemptId={pendingAnalysisAttemptId()} locale={promoLocale}
      close={yourfitPromoCopy[promoLocale].close} watch={promoMessages.plansModal.watchAd}
      retry={yourfitPromoCopy[promoLocale].retry}
      back={promoLocale === "ja" ? japaneseAdCopy.back : promoMessages.adUnlock.back}
      error={promoLocale === "ja" ? japaneseAdCopy.failed : promoMessages.plansModal.adFailed}
      waiting={promoLocale === "ja" ? japaneseAdCopy.waiting : promoMessages.adUnlock.waiting}
      onPlay={() => {
        if (reportedPromo.current) return;
        reportedPromo.current = true;
        report.current?.("yourfit_promo_impression");
        trackEvent("yourfit_promo_impression", { campaign: "analysis_no_ad", placement: `${user ? "account" : "guest"}_dream_result`, language: promoLocale, format: "video" });
      }}
      onEarned={handlePromoEarned}
      onContinue={continueAfterPromo}
      onDailyLimit={showSubscription}
      onCancel={closeAnalysisFallback}
      onCloseClick={reportPromoCloseClick}
      onLeaveWithoutClick={reportPromoLeftWithoutClick}
      onFailure={reportPromoFailure} />;
  }

  if (phase === "house-ad" && (kind === "translate" || kind === "reading")) {
    return <main className="min-h-screen bg-[var(--bg)]">
      <YourFitPromo kind={kind} locale={locale} audience={user ? "account" : "guest"}
        targetKey={`${pending.current?.dreamId ?? sp.get("sharedDreamId") ?? ""}:${pending.current?.targetLang ?? sp.get("targetLang") ?? ""}`}
        busy={houseBusy} error={houseError ? (japanese ? japaneseAdCopy.failed : t.plansModal.adFailed) : undefined} onClose={() => { void closeHouseAd(); }} />
    </main>;
  }

  return (
    <main lang={japanese ? "ja" : undefined} className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-center">
        <h1 className="text-lg font-semibold">{m.title}</h1>
        <p role="status" className="mt-3 text-sm text-[var(--muted)]">
          {text}
        </p>
        {showFeaturedFallback ? <FeaturedAyetFallback challenge={featuredFallbackChallenge} locale={locale} title={m.title} cancelLabel={t.plansModal.notNow} onOutcome={handleFeaturedFallback} /> : null}
        {phase === "waiting" || phase === "checking" || phase === "granting" ? (
          <div className="mt-5"><AdWaitBar label={text} /></div>
        ) : null}
        {!showFeaturedFallback && (phase === "unavailable" || phase === "failed") ? (
          <>
            <button type="button" disabled={signInBusy} className="dream-primary-btn mt-5 flex h-12 w-full items-center justify-center gap-3 disabled:opacity-60" onClick={() => {
              if (kind === "analysis") report.current?.("back");
              // Keep the journal draft, but discard actions that would auto-retry.
              if (kind === "analysis" || kind === "translate" || kind === "reading") clearAdUnlockPending(kind);
              router.replace(back);
            }}>
              {m.back}
            </button>
            {!japanese && user === null ? (
              <button
                type="button"
                disabled={signInBusy}
                className="dream-primary-btn mt-3 flex h-12 w-full items-center justify-center gap-3 disabled:opacity-60"
                onClick={signIn}
              >
                {signInBusy ? <Loader2 size={20} className="animate-spin" aria-hidden="true" /> : <LogIn size={20} aria-hidden="true" />}
                <span>{t.common.signIn}</span>
              </button>
            ) : null}
            {kind !== "analysis" && !japanese && phase === "unavailable" && !showPaidChoices ? (
              <button type="button" className="dream-btn dream-btn--neutral mt-3 w-full" onClick={() => setShowPaidChoices(true)}>{actionPurchaseCopy[locale].title} · $0.99</button>
            ) : null}
          </>
        ) : null}
        {signInError ? <p role="alert" className="mt-3 text-sm text-red-500">{signInError}</p> : null}
      </div>
      <LocaleProvider locale={locale} messages={t}>
        <PlansModal
          open={kind !== "analysis" && !japanese && !showFeaturedFallback && phase === "unavailable" && showPaidChoices}
          onClose={() => setShowPaidChoices(false)}
          source={`ad_unavailable_${kind}`}
          title={kind === "translate" ? t.plansModal.translateTitle : kind === "reading" ? t.plansModal.readingTitle : kind === "save" ? t.plansModal.savesLimitTitle : m.title}
          body={actionPurchaseCopy[locale].unavailable}
          oneTime={oneTime}
        />
      </LocaleProvider>
    </main>
  );
}
