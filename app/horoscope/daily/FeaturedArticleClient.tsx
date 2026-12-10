"use client";

import AdWaitBar from "@/app/components/AdWaitBar";
import DreamTranslationFeedback from "@/app/components/DreamTranslationFeedback";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Heart, Languages, Leaf, MoonStar, Play, Sparkles } from "lucide-react";
import { auth } from "@/lib/firebase";
import { navigateToAd } from "@/lib/adUnlock";
import { localePath } from "@/lib/i18n/path";
import type { Locale } from "@/lib/i18n/config";
import { featuredCopy } from "@/lib/i18n/featured-horoscope";
import { dreamTranslationFeedbackCopy } from "@/lib/i18n/dream-translation-feedback";
import { horoscopeCopy } from "@/lib/i18n/horoscope";
import { type FeaturedForecast } from "@/lib/featuredHoroscope";
import type { FeaturedDreamRecommendation } from "@/lib/featuredDreamRecommendations";
import { SYMBOLS, SIGNS } from "@/lib/horoscope/model";
import { resolveTranslationLanguage, TRANSLATION_LANGUAGES } from "@/lib/translationLanguage";
import PlansModal from "@/app/components/PlansModal";
import { actionPurchaseCopy } from "@/lib/i18n/action-purchase";
import { trackEvent } from "@/lib/analytics";

type PublicForecast = Pick<FeaturedForecast, "day" | "sign" | "headline" | "teaser" | "publishedAtMs"> & { language: "en" | "ja" };
type Content = Pick<FeaturedForecast, "headline" | "teaser" | "opening" | "relationships" | "work" | "wellbeing" | "takeaway">;
type Locked = "read" | "translate" | null;

export default function FeaturedArticleClient({ forecast, locale, dreams = [] }: { forecast: PublicForecast; locale: Locale; dreams?: FeaturedDreamRecommendation[] }) {
  const t = featuredCopy[locale];
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [reading, setReading] = useState<{ original?: Content } | null>(null);
  const [translated, setTranslated] = useState<Content | null>(null);
  const [targetLang, setTargetLang] = useState<keyof typeof TRANSLATION_LANGUAGES>(locale === "ja" ? "ja" : "en");
  const [locked, setLocked] = useState<Locked>(null);
  const [busy, setBusy] = useState(false);
  const [translationBusy, setTranslationBusy] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [preparingAd, setPreparingAd] = useState(false);
  const [error, setError] = useState(false);
  const [purchasePurpose, setPurchasePurpose] = useState<"read" | "translate" | null>(null);
  const [rewardDeadline, setRewardDeadline] = useState<number | null>(null);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  useEffect(() => {
    if (locale === "ja") return;
    const update = () => setTargetLang(resolveTranslationLanguage(null, navigator.languages?.length ? navigator.languages : [navigator.language]));
    update(); window.addEventListener("languagechange", update);
    return () => window.removeEventListener("languagechange", update);
  }, [locale]);

  const headersFor = useCallback(async (account: User | null) => ({
    "Content-Type": "application/json",
    ...(account ? { Authorization: `Bearer ${await account.getIdToken()}` } : {}),
  }), []);

  const translate = useCallback(async (account: User | null, lang: typeof targetLang, signal?: AbortSignal) => {
    if (lang === "en") return;
    setTranslationBusy(true);
    setTranslationError(null);
    try {
      const response = await fetch("/api/featured-horoscope/translate", { method: "POST", headers: await headersFor(account), signal, body: JSON.stringify({ day: forecast.day, lang }) });
      if (signal?.aborted) return;
      if (response.status === 402) { setLocked("translate"); return "ad-required"; }
      if (!response.ok) throw new Error("Translation failed");
      const data = await response.json() as { translation?: Content };
      if (!data.translation?.opening?.trim()) throw new Error("Empty translation");
      if (!signal?.aborted) { setTranslated(data.translation); setLocked(null); }
    } catch {
      if (!signal?.aborted) setTranslationError(dreamTranslationFeedbackCopy[locale].tryAgain);
    } finally {
      if (!signal?.aborted) setTranslationBusy(false);
    }
  }, [forecast.day, headersFor, locale]);

  const readForecast = useCallback(async (account: User | null, signal: AbortSignal) => {
    setBusy(true); setError(false); setReading(null); setTranslated(null); setTranslationBusy(false); setLocked(null);
    try {
      const response = await fetch("/api/featured-horoscope", {
        method: "POST", headers: await headersFor(account), body: JSON.stringify({ day: forecast.day, accessOnly: locale === "ja" }), signal,
      });
      if (!response.ok && response.status !== 402) throw new Error("Forecast failed");
      const data = await response.json() as { readingAccess?: boolean; forecast?: FeaturedForecast; rewardRemainingMs?: number };
      if (signal.aborted) return false;
      const granted = data.readingAccess === true || Boolean(data.forecast);
      setReading(granted ? { original: data.forecast } : null);
      setRewardDeadline(data.rewardRemainingMs ? Date.now() + data.rewardRemainingMs : null);
      setLocked(response.status === 402 ? "read" : null);
      const requested = new URLSearchParams(window.location.search).get("translate");
      if (granted && !data.rewardRemainingMs && (locale === "ja" || (requested === targetLang && targetLang !== "en"))) {
        void translate(account, targetLang, signal);
      }
      return granted;
    } catch {
      if (!signal.aborted) setError(true);
      return false;
    } finally {
      if (!signal.aborted) setBusy(false);
    }
  }, [forecast.day, headersFor, locale, targetLang, translate]);

  useEffect(() => {
    if (user === undefined) return;
    const controller = new AbortController();
    void readForecast(user, controller.signal);
    return () => controller.abort();
  }, [user, readForecast]);

  useEffect(() => {
    if (rewardDeadline === null || user !== null) return;
    const controller = new AbortController();
    let expired = false;
    let timer: ReturnType<typeof setTimeout>;
    function checkExpiry() {
      if (expired) return;
      clearTimeout(timer);
      const remaining = rewardDeadline! - Date.now();
      if (remaining > 0) {
        timer = setTimeout(checkExpiry, remaining);
        return;
      }
      expired = true;
      setReading(null); setTranslated(null);
      void readForecast(null, controller.signal);
    }
    checkExpiry();
    document.addEventListener("visibilitychange", checkExpiry);
    window.addEventListener("pageshow", checkExpiry);
    return () => {
      clearTimeout(timer);
      controller.abort();
      document.removeEventListener("visibilitychange", checkExpiry);
      window.removeEventListener("pageshow", checkExpiry);
    };
  }, [rewardDeadline, user, readForecast]);

  const actionBusy = busy || translationBusy;

  async function watchAd(purpose: "read" | "translate") {
    if (actionBusy) return;
    setPreparingAd(true);
    if (purpose === "read" && user === null) trackEvent("rewarded_video_click", { feature: "featured_forecast", provider: "google", locale });
    setBusy(true); setError(false);
    try {
      const response = await fetch("/api/featured-horoscope/ad", {
        method: "POST", headers: await headersFor(user ?? null),
        body: JSON.stringify({ action: "start", day: forecast.day, purpose, ...(purpose === "translate" ? { lang: targetLang } : {}) }),
      });
      if (!response.ok) throw new Error("Ad unavailable");
      const { challenge, ayetFallback } = await response.json() as { challenge: string; ayetFallback?: boolean };
      const next = localePath(`/horoscope/daily/${forecast.day}`, locale) + (purpose === "translate" ? `?translate=${targetLang}` : "");
      const params = new URLSearchParams({ kind: "featured", challenge, next, locale });
      if (ayetFallback) params.set("ayet", "1");
      navigateToAd(`/ad/unlock?${params}`, () => { setBusy(false); });
    } catch { setBusy(false); setError(true); setPurchasePurpose(purpose); }
    finally { setPreparingAd(false); }
  }

  async function requestTranslation() {
    if (translated) { setTranslated(null); return; }
    if (await translate(user ?? null, targetLang) === "ad-required") await watchAd("translate");
  }

  const name = horoscopeCopy[locale].signs[forecast.sign];
  const symbol = SYMBOLS[SIGNS.indexOf(forecast.sign)];
  const date = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${forecast.day}T12:00:00Z`));
  const content = translated ?? reading?.original;
  const visiblePreview = locale === "ja" ? forecast : content ?? forecast;
  const previewLang = locale === "ja" || !translated ? forecast.language : targetLang;
  return (
    <main className="min-h-screen bg-[#090714] text-white">
      <DreamTranslationFeedback active={translationBusy} error={translationError} onClose={() => setTranslationError(null)} />
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-8">
        <Link href={localePath("/app/shared", locale)} className="inline-flex items-center gap-2 text-sm text-violet-200 hover:text-white"><ArrowLeft size={16} aria-hidden />{t.feedTag}</Link>
        <div className="relative mt-7 overflow-hidden rounded-[2rem] border border-violet-300/20 bg-[radial-gradient(circle_at_80%_8%,rgba(159,111,255,.35),transparent_35%),linear-gradient(145deg,#21143d,#100d22_62%,#171026)] p-7 shadow-[0_25px_80px_rgba(60,30,110,.35)] sm:p-12">
          <div className="pointer-events-none absolute -right-8 top-4 select-none text-[12rem] leading-none text-violet-100/10 sm:text-[18rem]" aria-hidden>{symbol}</div>
          <p className="relative text-xs font-semibold uppercase tracking-[.24em] text-violet-200">✦ Dreamly · {t.title}</p>
          <p className="relative mt-5 text-sm text-violet-100/75"><time dateTime={forecast.day}>{date}</time></p>
          <h1 className="relative mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">{name}<span className="ms-3 text-violet-300" aria-hidden>{symbol}</span></h1>
          <h2 className="relative mt-5 max-w-2xl text-2xl font-medium leading-snug text-white/90 sm:text-3xl" lang={previewLang}>{visiblePreview.headline}</h2>
          <p className="relative mt-6 max-w-2xl border-s-2 border-violet-300/70 ps-5 text-lg leading-8 text-violet-50/85" lang={previewLang}>{visiblePreview.teaser}</p>
        </div>

        {error ? <p role="alert" className="mt-5 rounded-2xl border border-rose-300/30 bg-rose-900/20 p-4 text-rose-100">{t.error}</p> : null}
        {preparingAd && <AdWaitBar label={t.loading} />}
        {busy && !reading ? <p role="status" className="mt-8 text-center text-violet-200">{t.loading}</p> : null}
        {locked === "read" ? (
          <div className="mt-8 rounded-3xl border border-violet-300/25 bg-[#18122d] p-6 text-center sm:p-9">
            <Sparkles className="mx-auto text-violet-300" size={28} aria-hidden />
            <p className="mt-4 text-lg font-medium">{t.locked}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" disabled={actionBusy} onClick={() => void watchAd("read")} className="inline-flex items-center gap-2 rounded-full bg-violet-400 px-5 py-3 font-semibold text-[#120c24] disabled:opacity-60"><Play size={17} aria-hidden />{t.watchAd}</button>
              <Link href={localePath("/app/upgrade", locale)} onClick={() => trackEvent("rewarded_purchase_click", { feature: "featured_forecast", locale })} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-semibold text-white">{t.subscribe}<ArrowUpRight size={17} aria-hidden /></Link>
            </div>
          </div>
        ) : null}

        {reading ? <>
          {locale !== "ja" && targetLang !== "en" && rewardDeadline === null ? <div className="mt-8 flex justify-end"><button type="button" disabled={actionBusy} aria-busy={translationBusy} onClick={() => void requestTranslation()} className="inline-flex items-center gap-2 rounded-full border border-violet-300/35 bg-violet-300/10 px-4 py-2 text-sm font-semibold text-violet-100 disabled:opacity-60"><Languages size={16} aria-hidden />{translated ? t.showEnglish : t.translate.replace("{language}", TRANSLATION_LANGUAGES[targetLang])}</button></div> : null}
          {locked === "translate" ? <div className="mt-4 rounded-2xl border border-violet-300/25 bg-[#18122d] p-5"><p>{t.translateLocked}</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" disabled={actionBusy} onClick={() => void watchAd("translate")} className="rounded-full bg-violet-400 px-4 py-2 font-semibold text-[#120c24]">{t.watchAd}</button><Link href={localePath("/app/upgrade", locale)} className="rounded-full border border-white/25 px-4 py-2 font-semibold">{t.subscribe}</Link></div></div> : null}
          {locale === "ja" && <>
            <Link href={`/horoscope/daily/${forecast.day}`} hrefLang="en" className="mt-5 inline-block text-sm text-violet-200 underline">{t.showEnglish}</Link>
            {!content && !locked && !translationBusy && rewardDeadline === null && <button type="button" disabled={actionBusy} onClick={() => void requestTranslation()} className="ms-4 text-sm text-violet-200 underline">{t.translate.replace("{language}", TRANSLATION_LANGUAGES.ja)}</button>}
          </>}
          {content && <article className="mt-5 space-y-5" lang={translated ? targetLang : "en"} dir={translated && (targetLang === "ar" || targetLang === "he") ? "rtl" : "ltr"}>
            <section className="rounded-3xl border border-white/10 bg-white/[.045] p-6 text-lg leading-8 text-white/85 sm:p-9"><p>{content?.opening}</p></section>
            <div className="grid gap-5 md:grid-cols-3">
              {([{ key: "relationships", label: t.relationships, Icon: Heart }, { key: "work", label: t.work, Icon: BriefcaseBusiness }, { key: "wellbeing", label: t.wellbeing, Icon: Leaf }] as const).map(({ key, label, Icon }) => <section key={key} className="rounded-3xl border border-white/10 bg-white/[.045] p-6"><div className="flex items-center gap-3"><Icon className="shrink-0 text-violet-300" size={22} aria-hidden /><h3 className="whitespace-nowrap text-lg font-semibold">{label}</h3></div><p className="mt-4 leading-7 text-white/75">{content?.[key]}</p></section>)}
            </div>
            <section className="rounded-3xl border border-violet-300/25 bg-violet-300/10 p-6 sm:p-8"><p className="text-sm font-semibold uppercase tracking-[.18em] text-violet-200">{t.takeaway}</p><p className="mt-3 text-xl leading-8">{content?.takeaway}</p></section>
          </article>}
        </> : null}
        <section className="mt-12 overflow-hidden rounded-3xl border border-violet-300/25 bg-[radial-gradient(circle_at_100%_0%,rgba(145,94,245,.28),transparent_45%),linear-gradient(135deg,#211638,#141122)] p-6 shadow-[0_18px_55px_rgba(38,21,75,.2)] sm:p-8">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-violet-200"><Sparkles size={16} aria-hidden />{t.personalEyebrow}</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{t.personalTitle}</h2>
          <p className="mt-3 max-w-xl leading-7 text-white/70">{t.personalDescription}</p>
          <Link href={localePath("/horoscope", locale)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-300 px-5 py-3 font-semibold text-[#160e2b] transition hover:bg-violet-200">{t.personalAction}<ArrowUpRight size={18} aria-hidden /></Link>
        </section>

        {dreams.length > 0 ? <section className="mt-12" aria-labelledby="featured-more-dreams">
          <h2 id="featured-more-dreams" className="text-2xl font-semibold tracking-tight">{t.discoverDreams}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {dreams.map(dream => <Link key={dream.id} href={localePath(`/dream/${dream.id}`, locale)} className="group flex min-h-44 flex-col rounded-3xl border border-white/10 bg-white/[.045] p-5 transition hover:border-violet-300/45 hover:bg-violet-300/[.08]">
              <span className="flex items-center justify-between text-violet-200"><MoonStar size={20} aria-hidden /><ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
              <span className="mt-5 line-clamp-3 flex-1 break-words leading-6 text-white/80" lang={dream.lang ?? undefined} dir="auto">{dream.excerpt}</span>
              <span className="mt-5 text-sm font-semibold text-violet-200">{t.openDream}</span>
            </Link>)}
          </div>
        </section> : null}
      </div>
      <PlansModal open={purchasePurpose !== null} onClose={() => setPurchasePurpose(null)} source="featured_ad_unavailable" title={t.title} body={actionPurchaseCopy[locale].unavailable} oneTime={purchasePurpose ? { kind: "featured", day: forecast.day, purpose: purchasePurpose, lang: purchasePurpose === "translate" ? targetLang : undefined, next: localePath(`/horoscope/daily/${forecast.day}`, locale) + (purchasePurpose === "translate" ? `?translate=${targetLang}` : "") } : null} />
    </main>
  );
}
