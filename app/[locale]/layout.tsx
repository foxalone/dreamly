import type { ReactNode } from "react";
import { localeFromParams } from "@/lib/i18n/page-locale";
import { LOCALE_META, PREFIX_LOCALES } from "@/lib/i18n/config";

export function generateStaticParams() {
  return PREFIX_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale?: string }> }) {
  const locale = await localeFromParams(params);
  return { openGraph: { siteName: "Dreamly", type: "website" as const, locale: LOCALE_META[locale].ogLocale } };
}

export default function LocaleLayout({ children }: { children: ReactNode }) {
  return children;
}
