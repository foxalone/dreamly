import type { Metadata } from "next";
import HomeView, { homeMetadata } from "../HomeView";
import { localeFromParams, localeMetadata, localeOpenGraph } from "@/lib/i18n/page-locale";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const home = homeMetadata(locale);
  return { ...home, ...localeMetadata("/", locale), openGraph: localeOpenGraph("/", locale, home.title, home.description) };
}

export default async function LocaleHomePage({ params }: Props) {
  const locale = await localeFromParams(params);
  return <HomeView locale={locale} />;
}
