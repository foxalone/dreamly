import type { Metadata } from "next";
import { chatInviteUid } from "@/lib/chatInviteUid";
import { chatInviteCopy } from "@/lib/i18n/chat-invite";
import { LOCALE_META, type Locale } from "@/lib/i18n/config";
import { localeMetadata, localeOpenGraph } from "@/lib/i18n/page-locale";
import InviteClient from "./InviteClient";

export type InviteSearchParams = Promise<{ from?: string | string[] }>;

export function inviteMetadata(locale: Locale): Metadata {
  const { title, description } = chatInviteCopy[locale];
  return {
    title, description,
    ...localeMetadata("/invite", locale),
    openGraph: { ...localeOpenGraph("/invite", locale, title, description), locale: LOCALE_META[locale].ogLocale, siteName: "Dreamly" },
    robots: { index: false, follow: false },
    referrer: "same-origin",
  };
}

export default async function InviteView({ locale, searchParams }: { locale: Locale; searchParams: InviteSearchParams }) {
  const uid = chatInviteUid((await searchParams).from);
  const copy = chatInviteCopy[locale];
  return (
    <main lang={locale} dir={LOCALE_META[locale].dir} className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <p
          className="text-4xl sm:text-6xl font-semibold tracking-wide mb-8 bg-clip-text text-transparent"
          style={{ backgroundImage: "linear-gradient(90deg, #ff4d6d 0%, #ff9e00 18%, #ffd60a 36%, #38d39f 54%, #4dabf7 72%, #9775fa 100%)" }}
        >Dreamly</p>
        <h1 className="text-xl sm:text-2xl font-medium">{copy.title}</h1>
        {uid
          ? <InviteClient key={uid} locale={locale} inviterUid={uid} copy={copy} />
          : <p className="mt-6 text-neutral-400 text-base sm:text-lg">{copy.invalid}</p>}
      </div>
    </main>
  );
}
