import type { Locale } from "./config";

type Copy = {
  loadMore: string;
  loading: string;
  error: string;
};

export const feedPaginationCopy: Record<Locale, Copy> = {
  ja: { loadMore: "ほかの夢を読み込む", loading: "夢を読み込んでいます…", error: "夢を読み込めませんでした。もう一度お試しください。" },
  en: { loadMore: "Load more dreams", loading: "Loading dreams…", error: "Could not load dreams. Please try again." },
  es: { loadMore: "Cargar más sueños", loading: "Cargando sueños…", error: "No se pudieron cargar los sueños. Inténtalo de nuevo." },
  ar: { loadMore: "تحميل المزيد من الأحلام", loading: "جارٍ تحميل الأحلام…", error: "تعذّر تحميل الأحلام. يُرجى المحاولة مجددًا." },
  pt: { loadMore: "Carregar mais sonhos", loading: "Carregando sonhos…", error: "Não foi possível carregar os sonhos. Tente novamente." },
  de: { loadMore: "Weitere Träume laden", loading: "Träume werden geladen…", error: "Die Träume konnten nicht geladen werden. Bitte versuche es erneut." },
  ru: { loadMore: "Загрузить ещё сны", loading: "Загрузка снов…", error: "Не удалось загрузить сны. Попробуйте ещё раз." },
  fr: { loadMore: "Charger plus de rêves", loading: "Chargement des rêves…", error: "Impossible de charger les rêves. Veuillez réessayer." },
  it: { loadMore: "Carica altri sogni", loading: "Caricamento sogni…", error: "Impossibile caricare i sogni. Riprova." },
};
