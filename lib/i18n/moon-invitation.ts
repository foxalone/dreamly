import type { Locale } from "./config";

export type MoonInvitationLocale = Locale | "ja";

type Copy = {
  title: string;
  published: (count: number, formatted: string) => string;
  place: string;
  siren: string;
  back: string;
};

export const moonInvitationMessages: Record<MoonInvitationLocale, Copy> = {
  en: {
    title: "The Moon is calling",
    published: (_, count) => `You’ve already shared ${count} dreams.`,
    place: "There’s a place for your character on the Moon.",
    siren: "There’s a place for your Siren on the Moon.",
    back: "Back to my analysis",
  },
  es: {
    title: "La Luna te llama",
    published: (_, count) => `Ya compartiste ${count} sueños.`,
    place: "Tu personaje tiene un lugar en la Luna.",
    siren: "Tu sirena tiene un lugar en la Luna.",
    back: "Volver a mi análisis",
  },
  ar: {
    title: "القمر يناديك",
    published: (_, count) => `وصل عدد أحلامك المنشورة إلى ${count}.`,
    place: "هناك مكان لشخصيتك على القمر.",
    siren: "هناك مكان لحورية البحر الخاصة بك على القمر.",
    back: "العودة إلى تحليل حلمي",
  },
  pt: {
    title: "A Lua está te chamando",
    published: (_, count) => `Você já compartilhou ${count} sonhos.`,
    place: "Tem um lugar para seu personagem na Lua.",
    siren: "Tem um lugar para sua sereia na Lua.",
    back: "Voltar à minha análise",
  },
  de: {
    title: "Der Mond ruft dich",
    published: (_, count) => `Du hast schon ${count} Träume geteilt.`,
    place: "Auf dem Mond wartet ein Platz auf deine Figur.",
    siren: "Auf dem Mond wartet ein Platz auf deine Sirene.",
    back: "Zurück zu meiner Deutung",
  },
  ru: {
    title: "Луна зовёт тебя",
    published: (count, formatted) => {
      const plural = new Intl.PluralRules("ru").select(count);
      const dreams = plural === "one" ? "твой сон" : plural === "few" ? "твоих сна" : "твоих снов";
      return `В ленте уже ${formatted} ${dreams}.`;
    },
    place: "На Луне тебя ждёт место для твоего персонажа.",
    siren: "На Луне тебя ждёт место для твоей Сирены.",
    back: "Вернуться к анализу",
  },
  ja: {
    title: "月があなたを呼んでいます",
    published: (_, count) => `これまでに夢を${count}件シェアしました。`,
    place: "月には、あなたのキャラクターの居場所があります。",
    siren: "月には、あなたのセイレーンの居場所があります。",
    back: "夢の分析に戻る",
  },
  fr: {
    title: "La Lune vous appelle",
    published: (_, count) => `Vous avez déjà partagé ${count} rêves.`,
    place: "Une place attend votre personnage sur la Lune.",
    siren: "Une place attend votre Sirène sur la Lune.",
    back: "Retour à mon analyse",
  },
  it: {
    title: "La Luna ti chiama",
    published: (_, count) => `Hai già condiviso ${count} sogni.`,
    place: "C’è un posto per il tuo personaggio sulla Luna.",
    siren: "C’è un posto per la tua Sirena sulla Luna.",
    back: "Torna alla mia analisi",
  },
};

export const japaneseMoonInvitationActions = {
  enter: "月へ行く",
  loading: "月への扉を開いています…",
  error: "月へ移動できませんでした。もう一度お試しください。",
};
