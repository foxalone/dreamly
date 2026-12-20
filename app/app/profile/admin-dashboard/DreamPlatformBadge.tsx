import { Apple, Compass, Bot, Globe2, CircleHelp } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { DreamPlatform } from "@/lib/dreamPlatform";

const adminEnglish = { web: "Web", unknown: "Platform unknown" };

const copy: Record<Locale, { web: string; unknown: string }> = {
  en: adminEnglish,
  ja: adminEnglish,
  es: { web: "Web", unknown: "Plataforma desconocida" },
  ar: { web: "الويب", unknown: "المنصة غير معروفة" },
  pt: { web: "Web", unknown: "Plataforma desconhecida" },
  de: { web: "Web", unknown: "Plattform unbekannt" },
  ru: { web: "Веб", unknown: "Платформа неизвестна" },
  fr: { web: "Web", unknown: "Plateforme inconnue" },
  it: { web: "Web", unknown: "Piattaforma sconosciuta" },
};

export default function DreamPlatformBadge({ platform, locale }: { platform?: DreamPlatform; locale: Locale }) {
  const label = platform === "dreamguide" ? "Dream Guide" : platform === "android" ? "Android" : platform === "ios" ? "iOS" : copy[locale][platform ?? "unknown"];
  const Icon = platform === "dreamguide" ? Compass : platform === "android" ? Bot : platform === "ios" ? Apple : platform === "web" ? Globe2 : CircleHelp;
  const color = platform === "android" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
    : platform === "dreamguide" ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
    : platform === "ios" ? "bg-violet-500/15 text-violet-700 dark:text-violet-300"
    : platform === "web" ? "bg-sky-500/15 text-sky-700 dark:text-sky-300" : "bg-neutral-500/15";
  return (
    <span className={`inline-flex items-center gap-1 rounded px-1.5 font-semibold ${color}`} title={label}>
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}
