import type { Locale } from "./config";

export const adMessages: Record<Locale, { label: string; preview: string }> = {
  ja: { label: "広告", preview: "広告のプレビュー" },
  en: { label: "Advertisement", preview: "Ad preview" },
  es: { label: "Publicidad", preview: "Vista previa del anuncio" },
  ar: { label: "إعلان", preview: "معاينة الإعلان" },
  pt: { label: "Publicidade", preview: "Prévia do anúncio" },
  de: { label: "Werbung", preview: "Anzeigenvorschau" },
  ru: { label: "Реклама", preview: "Предпросмотр рекламы" },
  fr: { label: "Publicité", preview: "Aperçu de l’annonce" },
  it: { label: "Pubblicità", preview: "Anteprima annuncio" },
};

export const feedAdMessages: Record<Locale, { yourFit: string; currencyHub: string; lottoData: string }> = {
  en: { yourFit: "Log workouts and track progress", currencyHub: "Organize your coin collection", lottoData: "Lottery results and statistics" },
  es: { yourFit: "Registra tus entrenamientos", currencyHub: "Organiza tu colección de monedas", lottoData: "Resultados y estadísticas de lotería" },
  ar: { yourFit: "سجّل تمارينك وتابع تقدمك", currencyHub: "نظّم مجموعتك من العملات", lottoData: "نتائج السحب وإحصاءات اليانصيب" },
  pt: { yourFit: "Registre seus treinos", currencyHub: "Organize sua coleção de moedas", lottoData: "Resultados e estatísticas de loterias" },
  de: { yourFit: "Training und Fortschritt erfassen", currencyHub: "Deine Münzsammlung verwalten", lottoData: "Lottozahlen und Statistiken" },
  ru: { yourFit: "Дневник тренировок и прогресса", currencyHub: "Управляйте коллекцией монет", lottoData: "Результаты и статистика лотерей" },
  ja: { yourFit: "トレーニングを記録して進捗を確認", currencyHub: "コインコレクションを整理", lottoData: "宝くじの抽せん結果と統計" },
  fr: { yourFit: "Notez vos séances et suivez vos progrès", currencyHub: "Gérez votre collection de pièces", lottoData: "Résultats et statistiques des loteries" },
  it: { yourFit: "Registra gli allenamenti e segui i progressi", currencyHub: "Organizza la tua collezione di monete", lottoData: "Risultati e statistiche delle lotterie" },
};
