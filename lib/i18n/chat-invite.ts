import type { Locale } from "./config";

export type ChatInviteCopy = {
  title: string;
  description: string;
  invalid: string;
  loading: string;
  notFound: string;
  unavailable: string;
  inviter: string;
  invitation: string;
  signIn: string;
  signInFailed: string;
  preparing: string;
  joining: string;
  joinFailed: string;
};

export const chatInviteCopy: Record<Locale, ChatInviteCopy> = {
  en: {
    title: "Dreamly Chat invitation",
    description: "Open a personal invitation to chat on Dreamly.",
    invalid: "This invitation link is incomplete or invalid. Ask the sender for a new link.",
    loading: "Opening invitation…", notFound: "The sender of this invitation could not be found.",
    unavailable: "The invitation could not be opened.", inviter: "A Dreamly user",
    invitation: "{name} invited you to chat about dreams and stories.",
    signIn: "Sign in for free", signInFailed: "Sign-in failed.",
    preparing: "Preparing chat…", joining: "Opening chat…", joinFailed: "The chat could not be opened.",
  },
  es: {
    title: "Invitación al chat de Dreamly",
    description: "Abre una invitación personal para conversar en Dreamly.",
    invalid: "El enlace de invitación está incompleto o no es válido. Pídele otro a quien te lo envió.",
    loading: "Abriendo la invitación…", notFound: "No encontramos a la persona que te invitó.",
    unavailable: "No se pudo abrir la invitación.", inviter: "Una persona en Dreamly",
    invitation: "{name} te invitó a conversar sobre sueños e historias.",
    signIn: "Iniciar sesión gratis", signInFailed: "No se pudo iniciar sesión.",
    preparing: "Preparando el chat…", joining: "Abriendo el chat…", joinFailed: "No se pudo abrir el chat.",
  },
  ar: {
    title: "دعوة إلى دردشة Dreamly",
    description: "افتح دعوتك الشخصية للدردشة على Dreamly.",
    invalid: "رابط الدعوة ناقص أو غير صالح. اطلب رابطًا جديدًا من المرسل.",
    loading: "جارٍ فتح الدعوة…", notFound: "تعذّر العثور على الشخص الذي أرسل الدعوة.",
    unavailable: "تعذّر فتح الدعوة.", inviter: "أحد مستخدمي Dreamly",
    invitation: "تلقيت دعوة من {name} للدردشة حول الأحلام وتبادل القصص.",
    signIn: "تسجيل الدخول مجانًا", signInFailed: "تعذّر تسجيل الدخول.",
    preparing: "جارٍ تجهيز الدردشة…", joining: "جارٍ فتح الدردشة…", joinFailed: "تعذّر فتح الدردشة.",
  },
  pt: {
    title: "Convite para o chat do Dreamly",
    description: "Abra um convite pessoal para conversar no Dreamly.",
    invalid: "O link do convite está incompleto ou é inválido. Peça um novo link a quem enviou o convite.",
    loading: "Abrindo o convite…", notFound: "Não encontramos quem enviou o convite.",
    unavailable: "Não foi possível abrir o convite.", inviter: "Uma pessoa no Dreamly",
    invitation: "{name} convidou você para conversar sobre sonhos e histórias.",
    signIn: "Entrar gratuitamente", signInFailed: "Não foi possível entrar.",
    preparing: "Preparando o chat…", joining: "Abrindo o chat…", joinFailed: "Não foi possível abrir o chat.",
  },
  de: {
    title: "Einladung zum Dreamly-Chat",
    description: "Öffne deine persönliche Einladung zu einem Chat auf Dreamly.",
    invalid: "Dieser Einladungslink ist unvollständig oder ungültig. Bitte um einen neuen Link.",
    loading: "Einladung wird geöffnet…", notFound: "Die Person, die dich eingeladen hat, wurde nicht gefunden.",
    unavailable: "Die Einladung konnte nicht geöffnet werden.", inviter: "Jemand auf Dreamly",
    invitation: "{name} hat dich zu einem Gespräch über Träume und Geschichten eingeladen.",
    signIn: "Kostenlos anmelden", signInFailed: "Die Anmeldung ist fehlgeschlagen.",
    preparing: "Chat wird vorbereitet…", joining: "Chat wird geöffnet…", joinFailed: "Der Chat konnte nicht geöffnet werden.",
  },
  ru: {
    title: "Приглашение в чат Dreamly",
    description: "Откройте личное приглашение в чат Dreamly.",
    invalid: "Ссылка на приглашение неполная или недействительная. Попросите отправителя прислать новую ссылку.",
    loading: "Открываем приглашение…", notFound: "Не удалось найти отправителя приглашения.",
    unavailable: "Не удалось открыть приглашение.", inviter: "Пользователь Dreamly",
    invitation: "{name} приглашает вас обсудить сны и поделиться историями.",
    signIn: "Войти бесплатно", signInFailed: "Не удалось войти.",
    preparing: "Готовим чат…", joining: "Открываем чат…", joinFailed: "Не удалось открыть чат.",
  },
  ja: {
    title: "Dreamlyチャットへの招待",
    description: "Dreamlyでチャットに参加するための招待を開きます。",
    invalid: "招待リンクが不完全か、無効です。招待した方に新しいリンクを送ってもらってください。",
    loading: "招待を開いています…", notFound: "招待した方が見つかりませんでした。",
    unavailable: "招待を開けませんでした。", inviter: "Dreamlyの利用者",
    invitation: "{name}さんから、夢や日々の出来事について話すチャットに招待されました。",
    signIn: "無料でログイン", signInFailed: "ログインできませんでした。",
    preparing: "チャットを準備しています…", joining: "チャットを開いています…", joinFailed: "チャットを開けませんでした。",
  },
  fr: {
    title: "Invitation au chat Dreamly",
    description: "Ouvrez une invitation personnelle pour discuter sur Dreamly.",
    invalid: "Ce lien d’invitation est incomplet ou invalide. Demandez un nouveau lien à la personne qui vous l’a envoyé.",
    loading: "Ouverture de l’invitation…", notFound: "Impossible de trouver la personne qui a envoyé cette invitation.",
    unavailable: "Impossible d’ouvrir l’invitation.", inviter: "Un membre de Dreamly",
    invitation: "{name} vous a invité à discuter de rêves et d’histoires.",
    signIn: "Se connecter gratuitement", signInFailed: "Échec de la connexion.",
    preparing: "Préparation du chat…", joining: "Ouverture du chat…", joinFailed: "Impossible d’ouvrir le chat.",
  },
  it: {
    title: "Invito alla chat di Dreamly",
    description: "Apri un invito personale per chattare su Dreamly.",
    invalid: "Questo link di invito è incompleto o non valido. Chiedi un nuovo link a chi te lo ha inviato.",
    loading: "Apertura invito…", notFound: "Impossibile trovare chi ha inviato questo invito.",
    unavailable: "Impossibile aprire l'invito.", inviter: "Un utente di Dreamly",
    invitation: "{name} ti ha invitato a chattare su sogni e storie.",
    signIn: "Accedi gratis", signInFailed: "Accesso non riuscito.",
    preparing: "Preparazione della chat…", joining: "Apertura della chat…", joinFailed: "Impossibile aprire la chat.",
  },
};
