import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { earliestWorldDay, readPublicFeatured } from "@/lib/featuredHoroscope";
import { featuredCopy } from "@/lib/i18n/featured-horoscope";
import { horoscopeCopy } from "@/lib/i18n/horoscope";
import { localeMetadata, localeOpenGraph } from "@/lib/i18n/page-locale";
import { LOCALE_META, type Locale } from "@/lib/i18n/config";
import { randomPublicDreams } from "@/lib/featuredDreamRecommendations";
import FeaturedArticleClient from "../FeaturedArticleClient";

export const dynamic = "force-dynamic";
const previewForPage = cache(readPublicFeatured);

type Props = { params: Promise<{ day: string }> };

export async function featuredMetadata(locale: Locale, day: string): Promise<Metadata> {
  const item = day <= earliestWorldDay() ? await previewForPage(day, locale).catch(() => null) : null;
  if (!item) return { title: featuredCopy[locale].title };
  const path = `/horoscope/daily/${day}`;
  const sign = horoscopeCopy[locale].signs[item.sign];
  const title = locale === "ja" ? `${item.headline}｜${sign}・${day}｜Dreamly` : `${item.headline} · ${sign} · ${day} | Dreamly`;
  return {
    title,
    description: item.teaser,
    openGraph: { ...localeOpenGraph(path, locale, title, item.teaser, "article"), locale: LOCALE_META[locale].ogLocale },
    ...localeMetadata(path, locale),
  };
}

export async function FeaturedPage({ locale, day }: { locale: Locale; day: string }) {
  const item = day <= earliestWorldDay() ? await previewForPage(day, locale).catch(() => null) : null;
  if (!item) notFound();
  const dreams = await randomPublicDreams();
  return <FeaturedArticleClient key={`${locale}:${day}`} locale={locale} forecast={item} dreams={dreams} />;
}

export async function generateMetadata({ params }: Props) { return featuredMetadata("en", (await params).day); }
export default async function Page({ params }: Props) { return <FeaturedPage locale="en" day={(await params).day} />; }
