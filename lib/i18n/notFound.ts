import type { Locale } from "./config";

type NotFoundCopy = {
  eyebrow: string;
  title: string;
  description: string;
  next: string;
  home: string;
  homeDetail: string;
  feed: string;
  feedDetail: string;
  horoscope: string;
  horoscopeDetail: string;
};

export const notFoundCopy: Record<Locale, NotFoundCopy> = {
  ja: { eyebrow: "404 · 宇宙で迷子", title: "ページが見つかりませんでした", description: "このアドレスにはページがありません。下のリンクからDreamlyに戻れます。", next: "次はどこに行きますか？", home: "Dreamlyのホーム", homeDetail: "夢を読み解くページへ", feed: "みんなの夢", feedDetail: "誰かが見た夢を読む", horoscope: "星座占い", horoscopeDetail: "今日の運勢を見る" },
  en: {
    eyebrow: "404 · Lost in the cosmos", title: "This page escaped to the Moon.",
    description: "We couldn't find it at this address. Choose a path and we'll bring you back among the stars.",
    next: "Choose your next stop",
    home: "Dreamly home", homeDetail: "Start again from the beginning",
    feed: "Dream feed", feedDetail: "See what others are dreaming",
    horoscope: "Horoscope", horoscopeDetail: "Explore your stars today",
  },
  es: {
    eyebrow: "404 · Perdida en el cosmos", title: "Esta página se escapó a la Luna.",
    description: "No la encontramos en esta dirección. Elige un camino para volver a las estrellas.",
    next: "Elige tu próxima parada",
    home: "Inicio de Dreamly", homeDetail: "Vuelve a empezar",
    feed: "Feed de sueños", feedDetail: "Descubre los sueños de otros",
    horoscope: "Horóscopo", horoscopeDetail: "Explora tus estrellas de hoy",
  },
  ar: {
    eyebrow: "404 · تائهة بين النجوم", title: "هربت هذه الصفحة إلى القمر.",
    description: "لم نجدها في هذا العنوان. اختر طريقًا يعيدك إلى عالم الأحلام.",
    next: "اختر وجهتك التالية",
    home: "الصفحة الرئيسية", homeDetail: "ابدأ رحلتك من جديد",
    feed: "منشورات الأحلام", feedDetail: "اكتشف ما يحلم به الآخرون",
    horoscope: "الأبراج", horoscopeDetail: "اكتشف توقعات برجك اليوم",
  },
  pt: {
    eyebrow: "404 · Perdida no cosmos", title: "Esta página fugiu para a Lua.",
    description: "Não a encontramos neste endereço. Escolha um caminho para voltar às estrelas.",
    next: "Escolha sua próxima parada",
    home: "Início do Dreamly", homeDetail: "Recomece sua jornada",
    feed: "Feed de sonhos", feedDetail: "Veja os sonhos de outras pessoas",
    horoscope: "Horóscopo", horoscopeDetail: "Explore seus astros hoje",
  },
  de: {
    eyebrow: "404 · Im All verloren", title: "Diese Seite ist zum Mond geflogen.",
    description: "Unter dieser Adresse finden wir sie nicht. Wähle einen Weg zurück zu den Sternen.",
    next: "Wähle dein nächstes Ziel",
    home: "Dreamly-Startseite", homeDetail: "Beginne deine Reise von vorn",
    feed: "Traum-Feed", feedDetail: "Entdecke die Träume anderer",
    horoscope: "Horoskop", horoscopeDetail: "Entdecke heute deine Sterne",
  },
  ru: {
    eyebrow: "404 · Затерялась среди звёзд", title: "Эта страница улетела на Луну.",
    description: "По этому адресу её не найти. Выберите путь обратно в мир снов.",
    next: "Выберите, куда отправиться",
    home: "Главная Dreamly", homeDetail: "Начните путешествие заново",
    feed: "Лента снов", feedDetail: "Узнайте, что снится другим",
    horoscope: "Гороскоп", horoscopeDetail: "Узнайте, что говорят звёзды сегодня",
  },
  fr: {
    eyebrow: "404 · Perdue dans le cosmos", title: "Cette page s'est échappée vers la Lune.",
    description: "Nous ne l'avons pas trouvée à cette adresse. Choisissez un chemin et nous vous ramènerons parmi les étoiles.",
    next: "Choisissez votre prochaine étape",
    home: "Accueil Dreamly", homeDetail: "Repartir depuis le début",
    feed: "Fil des rêves", feedDetail: "Découvrir ce dont rêvent les autres",
    horoscope: "Horoscope", horoscopeDetail: "Explorer vos étoiles aujourd'hui",
  },
  it: {
    eyebrow: "404 · Persa nel cosmo", title: "Questa pagina è fuggita sulla Luna.",
    description: "Non l'abbiamo trovata a questo indirizzo. Scegli un percorso e ti riporteremo tra le stelle.",
    next: "Scegli la tua prossima tappa",
    home: "Home di Dreamly", homeDetail: "Ricomincia dall'inizio",
    feed: "Feed dei sogni", feedDetail: "Scopri cosa sognano gli altri",
    horoscope: "Oroscopo", horoscopeDetail: "Esplora le tue stelle oggi",
  },
};
