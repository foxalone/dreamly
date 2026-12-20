import type { Locale } from "./config";

export const yourfitPromoCopy: Record<Locale, { label: string; body: string; cta: string; close: string; retry: string; countdown: string }> = {
  ja: { retry: "再試行", close: "広告を閉じる", countdown: "あと{seconds}秒で閉じられます", label: "広告", body: "トレーニングを記録して、成長を確認しましょう。", cta: "YourFitを開く" },
  en: { retry: "Try again", close: "Close advertisement", countdown: "Close in {seconds} seconds", label: "Promotion", body: "Track your workouts and see your progress.", cta: "Open YourFit" },
  es: { retry: "Reintentar", close: "Cerrar anuncio", countdown: "Cerrar en {seconds} segundos", label: "Promoción", body: "Registra tus entrenamientos y sigue tu progreso.", cta: "Abrir YourFit" },
  ar: { retry: "إعادة المحاولة", close: "إغلاق الإعلان", countdown: "يمكن الإغلاق بعد {seconds} ثوانٍ", label: "إعلان", body: "سجّل تمارينك وتابع تقدّمك.", cta: "افتح YourFit" },
  pt: { retry: "Tentar novamente", close: "Fechar anúncio", countdown: "Fechar em {seconds} segundos", label: "Publicidade", body: "Registre seus treinos e acompanhe seu progresso.", cta: "Abrir YourFit" },
  de: { retry: "Erneut versuchen", close: "Werbung schließen", countdown: "Schließen in {seconds} Sekunden", label: "Werbung", body: "Halte dein Training fest und verfolge deine Fortschritte.", cta: "YourFit öffnen" },
  ru: { retry: "Повторить", close: "Закрыть рекламу", countdown: "Закрыть через {seconds} с", label: "Промо", body: "Записывайте тренировки и следите за прогрессом.", cta: "Открыть YourFit" },
  fr: { retry: "Réessayer", close: "Fermer la publicité", countdown: "Fermer dans {seconds} secondes", label: "Promotion", body: "Suivez vos entraînements et observez vos progrès.", cta: "Ouvrir YourFit" },
  it: { retry: "Riprova", close: "Chiudi pubblicità", countdown: "Chiudi tra {seconds} secondi", label: "Promozione", body: "Tieni traccia dei tuoi allenamenti e osserva i tuoi progressi.", cta: "Apri YourFit" },
};

export const yourfitDailyLimitCopy: Record<Locale, string> = {
  ja: "現在Googleの広告はなく、本日のYourFit広告はすでに表示されています。",
  en: "No Google ad is available right now, and YourFit has already been shown today.",
  es: "Ahora no hay anuncios de Google disponibles y hoy ya se mostró el anuncio de YourFit.",
  ar: "لا تتوفر إعلانات Google حاليًا، وقد ظهر إعلان YourFit اليوم بالفعل.",
  pt: "Não há anúncios do Google disponíveis agora, e o anúncio da YourFit já foi exibido hoje.",
  de: "Derzeit ist keine Google-Anzeige verfügbar. Die YourFit-Werbung wurde heute bereits gezeigt.",
  ru: "Сейчас Google не показал рекламу, а реклама YourFit сегодня уже была показана.",
  fr: "Aucune annonce Google n'est disponible pour le moment, et YourFit a déjà été affiché aujourd'hui.",
  it: "Nessun annuncio Google disponibile al momento e YourFit è già stato mostrato oggi.",
};

export const yourfitEventCopy: Record<Locale, Record<"yourfit_analysis_ready" | "yourfit_promo_impression" | "yourfit_promo_click", string>> = {
  ja: { yourfit_analysis_ready: "広告がない場合の初回解釈とYourFit紹介を準備", yourfit_promo_impression: "YourFitカードをブラウザーに表示", yourfit_promo_click: "YourFitリンクをクリック" },
  en: { yourfit_analysis_ready: "First no-ad interpretation prepared with YourFit promotion", yourfit_promo_impression: "YourFit card visible in the browser", yourfit_promo_click: "YourFit link clicked" },
  es: { yourfit_analysis_ready: "Primera interpretación sin anuncio preparada con promoción de YourFit", yourfit_promo_impression: "Tarjeta de YourFit visible en el navegador", yourfit_promo_click: "Clic en el enlace de YourFit" },
  ar: { yourfit_analysis_ready: "أُعدّ التفسير الأول عند تعذّر الإعلان مع ترويج YourFit", yourfit_promo_impression: "ظهرت بطاقة YourFit في المتصفح", yourfit_promo_click: "نُقر رابط YourFit" },
  pt: { yourfit_analysis_ready: "Primeira interpretação sem anúncio preparada com promoção do YourFit", yourfit_promo_impression: "Cartão do YourFit visível no navegador", yourfit_promo_click: "Clique no link do YourFit" },
  de: { yourfit_analysis_ready: "Erste Deutung bei fehlender Anzeige mit YourFit-Werbung erstellt", yourfit_promo_impression: "YourFit-Karte im Browser sichtbar", yourfit_promo_click: "YourFit-Link angeklickt" },
  ru: { yourfit_analysis_ready: "Первое толкование при отсутствии рекламы подготовлено с промо YourFit", yourfit_promo_impression: "Карточка YourFit показана в браузере", yourfit_promo_click: "Нажатие на ссылку YourFit" },
  fr: { yourfit_analysis_ready: "Première interprétation sans annonce préparée avec la promotion YourFit", yourfit_promo_impression: "Carte YourFit visible dans le navigateur", yourfit_promo_click: "Lien YourFit cliqué" },
  it: { yourfit_analysis_ready: "Prima interpretazione senza annuncio preparata con la promozione YourFit", yourfit_promo_impression: "Scheda YourFit visibile nel browser", yourfit_promo_click: "Link YourFit cliccato" },
};
