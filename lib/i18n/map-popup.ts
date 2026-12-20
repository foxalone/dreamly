import type { Locale } from "./config";

type Copy = {
  analyzeDream: string;
  buildKingdom: string;
  dreamMeaning: string;
  dreamsWithIcon: string;
  filters: {
    all: string;
    dreams: string;
    stories: string;
    kingdoms: string;
  };
};

export const mapPopupMessages: Record<Locale, Copy> = {
  ja: {
    analyzeDream: "自分の夢も読み解いてみる",
    buildKingdom: "自分の王国をつくる",
    dreamMeaning: "夢の意味",
    dreamsWithIcon: "このアイコンの夢",
    filters: { all: "すべて", dreams: "夢", stories: "ストーリー", kingdoms: "夢の王国" },
  },
  en: {
    analyzeDream: "Analyze your own dream!",
    buildKingdom: "Build your own kingdom",
    dreamMeaning: "Dream meaning",
    dreamsWithIcon: "Dreams with this icon",
    filters: { all: "All", dreams: "Dreams", stories: "Stories", kingdoms: "Kingdoms" },
  },
  es: {
    analyzeDream: "¡Analiza tu propio sueño!",
    buildKingdom: "Construye tu propio reino",
    dreamMeaning: "Significado del sueño",
    dreamsWithIcon: "Sueños con este icono",
    filters: { all: "Todo", dreams: "Sueños", stories: "Historias", kingdoms: "Reinos" },
  },
  ar: {
    analyzeDream: "حلّل حلمك!",
    buildKingdom: "ابنِ مملكتك الخاصة",
    dreamMeaning: "تفسير الحلم",
    dreamsWithIcon: "أحلام بهذا الرمز",
    filters: { all: "الكل", dreams: "الأحلام", stories: "القصص", kingdoms: "الممالك" },
  },
  pt: {
    analyzeDream: "Analise seu próprio sonho!",
    buildKingdom: "Construa seu próprio reino",
    dreamMeaning: "Significado do sonho",
    dreamsWithIcon: "Sonhos com este ícone",
    filters: { all: "Tudo", dreams: "Sonhos", stories: "Histórias", kingdoms: "Reinos" },
  },
  de: {
    analyzeDream: "Lass deinen eigenen Traum deuten!",
    buildKingdom: "Baue dein eigenes Königreich",
    dreamMeaning: "Traumdeutung",
    dreamsWithIcon: "Träume mit diesem Symbol",
    filters: { all: "Alle", dreams: "Träume", stories: "Geschichten", kingdoms: "Königreiche" },
  },
  ru: {
    analyzeDream: "Проанализируйте свой сон!",
    buildKingdom: "Постройте своё королевство",
    dreamMeaning: "Значение сна",
    dreamsWithIcon: "Сны с этим символом",
    filters: { all: "Все", dreams: "Сны", stories: "Истории", kingdoms: "Королевства" },
  },
  fr: {
    analyzeDream: "Analysez votre propre rêve !",
    buildKingdom: "Construisez votre propre royaume",
    dreamMeaning: "Signification du rêve",
    dreamsWithIcon: "Rêves avec cette icône",
    filters: { all: "Tout", dreams: "Rêves", stories: "Histoires", kingdoms: "Royaumes" },
  },
  it: {
    analyzeDream: "Analizza il tuo sogno!",
    buildKingdom: "Costruisci il tuo regno",
    dreamMeaning: "Significato del sogno",
    dreamsWithIcon: "Sogni con questa icona",
    filters: { all: "Tutto", dreams: "Sogni", stories: "Storie", kingdoms: "Regni" },
  },
};
