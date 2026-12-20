"use client";

import { localePath } from "@/lib/i18n/path";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, type User } from "firebase/auth";

import { auth } from "@/lib/firebase";
import { InviteActionButton } from "../components/InviteActionButton";
import {
  copyInviteLink,
  getChatInviteUrl,
  getInviteMessage,
  getSmsShareUrl,
  getTelegramShareUrl,
  getWhatsAppShareUrl,
} from "../lib/invite";

const ADD_FRIEND_COPY: Record<
  Locale,
  {
    inviteMessage: string;
    emailSubject: string;
    shareTitle: string;
    back: string;
    heading: string;
    intro: string;
    inviteLinkLabel: string;
    signInRequired: string;
    loading: string;
    copied: string;
    copy: string;
    whatsappTitle: string;
    whatsappSubtitle: string;
    telegramTitle: string;
    telegramSubtitle: string;
    emailTitle: string;
    emailSubtitle: string;
    smsTitle: string;
    smsSubtitle: string;
    copyLinkTitle: string;
    copyLinkSubtitle: string;
    sharing: string;
    nativeShareTitle: string;
    nativeShareSubtitle: string;
  }
> = {
  en: {
    inviteMessage: getInviteMessage(),
    emailSubject: "Join me on Dreamly Chat",
    shareTitle: "Dreamly Chat",
    back: "← Back",
    heading: "Add friend",
    intro: "Invite a friend to chat about dreams and stories.",
    inviteLinkLabel: "Invite link",
    signInRequired: "Sign in required to create invite link",
    loading: "Loading...",
    copied: "Copied",
    copy: "Copy",
    whatsappTitle: "Share via WhatsApp",
    whatsappSubtitle: "Open WhatsApp with your invite prefilled",
    telegramTitle: "Share via Telegram",
    telegramSubtitle: "Open Telegram share composer",
    emailTitle: "Share via Gmail",
    emailSubtitle: "Send invite via email",
    smsTitle: "Share via SMS",
    smsSubtitle: "Send invite message with your default SMS app",
    copyLinkTitle: "Copy link",
    copyLinkSubtitle: "Copy invite URL to clipboard",
    sharing: "Sharing...",
    nativeShareTitle: "Native Share",
    nativeShareSubtitle: "Use your device share sheet",
  },
  fr: {
    inviteMessage: "Rejoins-moi sur Dreamly pour discuter de nos rêves et histoires !",
    emailSubject: "Rejoins-moi sur le chat Dreamly",
    shareTitle: "Chat Dreamly",
    back: "← Retour",
    heading: "Ajouter un ami",
    intro: "Invitez un ami à discuter de vos rêves et histoires.",
    inviteLinkLabel: "Lien d’invitation",
    signInRequired: "Connectez-vous pour créer un lien d’invitation",
    loading: "Chargement…",
    copied: "Copié",
    copy: "Copier",
    whatsappTitle: "Partager sur WhatsApp",
    whatsappSubtitle: "Ouvrir WhatsApp avec votre invitation préremplie",
    telegramTitle: "Partager sur Telegram",
    telegramSubtitle: "Ouvrir le partage Telegram",
    emailTitle: "Partager par e-mail",
    emailSubtitle: "Envoyer l’invitation par e-mail",
    smsTitle: "Partager par SMS",
    smsSubtitle: "Envoyer l’invitation avec votre appli SMS",
    copyLinkTitle: "Copier le lien",
    copyLinkSubtitle: "Copier le lien d’invitation dans le presse-papiers",
    sharing: "Partage…",
    nativeShareTitle: "Partager",
    nativeShareSubtitle: "Utiliser le menu de partage de votre appareil",
  },
  it: {
    inviteMessage: "Unisciti a me su Dreamly per parlare di sogni e storie!",
    emailSubject: "Unisciti a me sulla chat di Dreamly",
    shareTitle: "Chat Dreamly",
    back: "← Indietro",
    heading: "Aggiungi amico",
    intro: "Invita un amico a chattare di sogni e storie.",
    inviteLinkLabel: "Link di invito",
    signInRequired: "Accedi per creare un link di invito",
    loading: "Caricamento…",
    copied: "Copiato",
    copy: "Copia",
    whatsappTitle: "Condividi su WhatsApp",
    whatsappSubtitle: "Apri WhatsApp con il tuo invito già pronto",
    telegramTitle: "Condividi su Telegram",
    telegramSubtitle: "Apri la condivisione di Telegram",
    emailTitle: "Condividi via e-mail",
    emailSubtitle: "Invia l’invito tramite e-mail",
    smsTitle: "Condividi via SMS",
    smsSubtitle: "Invia l’invito con la tua app SMS",
    copyLinkTitle: "Copia link",
    copyLinkSubtitle: "Copia il link di invito negli appunti",
    sharing: "Condivisione…",
    nativeShareTitle: "Condividi",
    nativeShareSubtitle: "Usa il menu di condivisione del tuo dispositivo",
  },
  ja: {
    inviteMessage: "Dreamlyで、見た夢や日々の出来事について話しませんか？",
    emailSubject: "Dreamlyチャットへの招待",
    shareTitle: "Dreamlyチャット",
    back: "← 戻る",
    heading: "友だちを招待",
    intro: "友だちを招待して、見た夢や日々の出来事について話しましょう。",
    inviteLinkLabel: "招待リンク",
    signInRequired: "招待リンクを作成するにはログインが必要です",
    loading: "読み込んでいます…",
    copied: "コピーしました",
    copy: "コピー",
    whatsappTitle: "WhatsAppで共有",
    whatsappSubtitle: "招待文を入力した状態でWhatsAppを開きます",
    telegramTitle: "Telegramで共有",
    telegramSubtitle: "Telegramの共有画面を開きます",
    emailTitle: "メールで共有",
    emailSubtitle: "メールで招待を送ります",
    smsTitle: "SMSで共有",
    smsSubtitle: "既定のSMSアプリで招待を送ります",
    copyLinkTitle: "リンクをコピー",
    copyLinkSubtitle: "招待リンクをクリップボードにコピーします",
    sharing: "共有しています…",
    nativeShareTitle: "共有メニューを開く",
    nativeShareSubtitle: "端末の共有メニューを使います",
  },
  es: {
    inviteMessage: "¡Únete a mí en Dreamly para hablar de sueños e historias!",
    emailSubject: "Únete a mí en el chat de Dreamly",
    shareTitle: "Chat de Dreamly",
    back: "← Atrás",
    heading: "Añadir amigo",
    intro: "Invita a un amigo a charlar sobre sueños e historias.",
    inviteLinkLabel: "Enlace de invitación",
    signInRequired: "Inicia sesión para crear un enlace de invitación",
    loading: "Cargando…",
    copied: "Copiado",
    copy: "Copiar",
    whatsappTitle: "Compartir por WhatsApp",
    whatsappSubtitle: "Abrir WhatsApp con la invitación lista",
    telegramTitle: "Compartir por Telegram",
    telegramSubtitle: "Abrir el selector de Telegram",
    emailTitle: "Compartir por correo",
    emailSubtitle: "Enviar invitación por correo electrónico",
    smsTitle: "Compartir por SMS",
    smsSubtitle: "Enviar invitación con tu app de SMS",
    copyLinkTitle: "Copiar enlace",
    copyLinkSubtitle: "Copiar la URL de invitación al portapapeles",
    sharing: "Compartiendo…",
    nativeShareTitle: "Compartir",
    nativeShareSubtitle: "Usar el menú de compartir del dispositivo",
  },
  ar: {
    inviteMessage: "انضم إليّ على Dreamly لنتحدث عن الأحلام والقصص!",
    emailSubject: "انضم إليّ في دردشة Dreamly",
    shareTitle: "دردشة Dreamly",
    back: "← رجوع",
    heading: "إضافة صديق",
    intro: "ادعُ صديقًا للدردشة حول الأحلام والقصص.",
    inviteLinkLabel: "رابط الدعوة",
    signInRequired: "يلزم تسجيل الدخول لإنشاء رابط دعوة",
    loading: "جارٍ التحميل…",
    copied: "تم النسخ",
    copy: "نسخ",
    whatsappTitle: "المشاركة عبر واتساب",
    whatsappSubtitle: "فتح واتساب مع رسالة الدعوة الجاهزة",
    telegramTitle: "المشاركة عبر تيليجرام",
    telegramSubtitle: "فتح نافذة المشاركة في تيليجرام",
    emailTitle: "المشاركة عبر البريد",
    emailSubtitle: "إرسال الدعوة عبر البريد الإلكتروني",
    smsTitle: "المشاركة عبر SMS",
    smsSubtitle: "إرسال الدعوة عبر تطبيق الرسائل الافتراضي",
    copyLinkTitle: "نسخ الرابط",
    copyLinkSubtitle: "نسخ رابط الدعوة إلى الحافظة",
    sharing: "جارٍ المشاركة…",
    nativeShareTitle: "مشاركة",
    nativeShareSubtitle: "استخدام قائمة المشاركة في جهازك",
  },
  pt: {
    inviteMessage: "Junte-se a mim no Dreamly para conversar sobre sonhos e histórias!",
    emailSubject: "Junte-se a mim no chat do Dreamly",
    shareTitle: "Chat Dreamly",
    back: "← Voltar",
    heading: "Adicionar amigo",
    intro: "Convide um amigo para conversar sobre sonhos e histórias.",
    inviteLinkLabel: "Link de convite",
    signInRequired: "Faça login para criar um link de convite",
    loading: "Carregando…",
    copied: "Copiado",
    copy: "Copiar",
    whatsappTitle: "Compartilhar no WhatsApp",
    whatsappSubtitle: "Abrir o WhatsApp com o convite preenchido",
    telegramTitle: "Compartilhar no Telegram",
    telegramSubtitle: "Abrir o compartilhamento do Telegram",
    emailTitle: "Compartilhar por e-mail",
    emailSubtitle: "Enviar convite por e-mail",
    smsTitle: "Compartilhar por SMS",
    smsSubtitle: "Enviar convite com seu app de SMS padrão",
    copyLinkTitle: "Copiar link",
    copyLinkSubtitle: "Copiar URL do convite para a área de transferência",
    sharing: "Compartilhando…",
    nativeShareTitle: "Compartilhar",
    nativeShareSubtitle: "Usar o menu de compartilhamento do dispositivo",
  },
  de: {
    inviteMessage: "Komm zu mir auf Dreamly, um über Träume und Geschichten zu chatten!",
    emailSubject: "Komm in den Dreamly-Chat",
    shareTitle: "Dreamly-Chat",
    back: "← Zurück",
    heading: "Freund hinzufügen",
    intro: "Lade einen Freund ein, über Träume und Geschichten zu chatten.",
    inviteLinkLabel: "Einladungslink",
    signInRequired: "Anmeldung erforderlich, um einen Einladungslink zu erstellen",
    loading: "Wird geladen…",
    copied: "Kopiert",
    copy: "Kopieren",
    whatsappTitle: "Per WhatsApp teilen",
    whatsappSubtitle: "WhatsApp mit vorausgefüllter Einladung öffnen",
    telegramTitle: "Per Telegram teilen",
    telegramSubtitle: "Telegram-Teilen öffnen",
    emailTitle: "Per E-Mail teilen",
    emailSubtitle: "Einladung per E-Mail senden",
    smsTitle: "Per SMS teilen",
    smsSubtitle: "Einladung mit deiner Standard-SMS-App senden",
    copyLinkTitle: "Link kopieren",
    copyLinkSubtitle: "Einladungs-URL in die Zwischenablage kopieren",
    sharing: "Wird geteilt…",
    nativeShareTitle: "Teilen",
    nativeShareSubtitle: "Teilen-Menü deines Geräts nutzen",
  },
  ru: {
    inviteMessage: "Присоединяйся ко мне в Dreamly, чтобы обсуждать сны и истории!",
    emailSubject: "Присоединяйся к чату Dreamly",
    shareTitle: "Чат Dreamly",
    back: "← Назад",
    heading: "Добавить друга",
    intro: "Пригласите друга обсудить сны и истории.",
    inviteLinkLabel: "Ссылка-приглашение",
    signInRequired: "Войдите, чтобы создать ссылку-приглашение",
    loading: "Загрузка…",
    copied: "Скопировано",
    copy: "Копировать",
    whatsappTitle: "Поделиться в WhatsApp",
    whatsappSubtitle: "Открыть WhatsApp с готовым приглашением",
    telegramTitle: "Поделиться в Telegram",
    telegramSubtitle: "Открыть отправку в Telegram",
    emailTitle: "Поделиться по почте",
    emailSubtitle: "Отправить приглашение по электронной почте",
    smsTitle: "Поделиться по SMS",
    smsSubtitle: "Отправить приглашение через приложение SMS",
    copyLinkTitle: "Копировать ссылку",
    copyLinkSubtitle: "Скопировать ссылку-приглашение в буфер обмена",
    sharing: "Отправка…",
    nativeShareTitle: "Поделиться",
    nativeShareSubtitle: "Использовать системное меню устройства",
  },
};

export default function AddFriendPage() {
  const locale = useLocale();
  const copy = ADD_FRIEND_COPY[locale] ?? ADD_FRIEND_COPY.en;
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    setCanNativeShare(
      typeof navigator !== "undefined" &&
        typeof navigator.share === "function"
    );
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(timer);
  }, [copied]);

  const inviteUrl = useMemo(() => {
    if (typeof window === "undefined" || !user?.uid) return "";
    const link = new URL(getChatInviteUrl(window.location.origin, user.uid));
    link.pathname = localePath(link.pathname, locale);
    return link.toString();
  }, [locale, user?.uid]);

  const inviteMessage = copy.inviteMessage;

  const actionsDisabled = !authReady || !user?.uid || !inviteUrl;

  const onCopy = async () => {
    if (actionsDisabled) return;
    const ok = await copyInviteLink(inviteUrl);
    if (ok) setCopied(true);
  };

  const onWhatsApp = () => {
    if (actionsDisabled) return;
    window.open(
      getWhatsAppShareUrl(inviteUrl, inviteMessage),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const onTelegram = () => {
    if (actionsDisabled) return;
    window.open(
      getTelegramShareUrl(inviteUrl, inviteMessage),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const onGmail = () => {
  if (actionsDisabled) return;

  const subject = encodeURIComponent(copy.emailSubject);
  const body = encodeURIComponent(`${inviteMessage}\n\n${inviteUrl}`);

  window.location.href = `mailto:?subject=${subject}&body=${body}`;
};

  const onSms = () => {
    if (actionsDisabled) return;
    window.location.href = getSmsShareUrl(inviteUrl, inviteMessage);
  };

  const onNativeShare = async () => {
    if (!canNativeShare || sharing || actionsDisabled) return;

    setSharing(true);
    try {
      await navigator.share({
        title: copy.shareTitle,
        text: inviteMessage,
        url: inviteUrl,
      });
    } catch {
      // silent fail
    } finally {
      setSharing(false);
    }
  };

  return (
    <main className="mx-auto min-h-[calc(100dvh-var(--app-nav-height,4rem))] w-full max-w-3xl px-4 py-4 sm:px-6 sm:py-6">
      <section
        className="mx-auto flex w-full flex-col gap-4 rounded-3xl border p-4 sm:gap-5 sm:p-5"
        style={{
          borderColor: "var(--border)",
          background: "color-mix(in srgb, var(--card) 94%, transparent)",
        }}
      >
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push(localePath("/app/chat", locale))}
            className="rounded-full border px-3 py-1.5 text-xs font-medium transition"
            style={{
              borderColor: "var(--border)",
              background: "color-mix(in srgb, var(--text) 4%, transparent)",
              color: "var(--text)",
            }}
          >
            {copy.back}</button>

          <h1
            className="text-xl font-semibold sm:text-2xl"
            style={{ color: "var(--text)" }}
          >
            {copy.heading}</h1>
        </header>

        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {copy.intro}</p>

        <div
          className="rounded-2xl border p-3 sm:p-4"
          style={{
            borderColor: "var(--border)",
            background: "color-mix(in srgb, var(--text) 4%, var(--card))",
          }}
        >
          <label
            className="mb-2 block text-xs font-medium"
            style={{ color: "var(--muted)" }}
          >
            {copy.inviteLinkLabel}</label>

          <div className="flex gap-2">
            <input
              readOnly
              value={
                inviteUrl ||
                (authReady ? copy.signInRequired : copy.loading)
              }
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
              style={{
                borderColor: "var(--border)",
                background: "color-mix(in srgb, var(--bg) 82%, var(--card))",
                color: inviteUrl ? "var(--text)" : "var(--muted)",
              }}
            />

            <button
              type="button"
              onClick={() => void onCopy()}
              disabled={actionsDisabled}
              className="rounded-xl border px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                borderColor: "color-mix(in srgb, #22d3ee 40%, var(--border))",
                background: "color-mix(in srgb, #22d3ee 12%, var(--card))",
                color: "color-mix(in srgb, #22d3ee 78%, var(--text))",
              }}
            >
              {copied ? copy.copied : copy.copy}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <InviteActionButton
            title={copy.whatsappTitle}
            subtitle={copy.whatsappSubtitle}
            onClick={onWhatsApp}
            icon={<span className="text-lg leading-none">🟢</span>}
            disabled={actionsDisabled}
          />

          <InviteActionButton
            title={copy.telegramTitle}
            subtitle={copy.telegramSubtitle}
            onClick={onTelegram}
            icon={<span className="text-lg leading-none">✈️</span>}
            disabled={actionsDisabled}
          />

<InviteActionButton
  title={copy.emailTitle}
  subtitle={copy.emailSubtitle}
  onClick={onGmail}
  icon={<span className="text-lg leading-none">📧</span>}
  disabled={actionsDisabled}
/>

          <InviteActionButton
            title={copy.smsTitle}
            subtitle={copy.smsSubtitle}
            onClick={onSms}
            icon={<span className="text-lg leading-none">💬</span>}
            disabled={actionsDisabled}
          />

          <InviteActionButton
            title={copied ? copy.copied : copy.copyLinkTitle}
            subtitle={copy.copyLinkSubtitle}
            onClick={() => void onCopy()}
            icon={<span className="text-lg leading-none">📋</span>}
            disabled={actionsDisabled}
          />

          {canNativeShare ? (
            <InviteActionButton
              title={sharing ? copy.sharing : copy.nativeShareTitle}
              subtitle={copy.nativeShareSubtitle}
              onClick={() => void onNativeShare()}
              icon={<span className="text-lg leading-none">📤</span>}
              disabled={actionsDisabled || sharing}
            />
          ) : null}
        </div>
      </section>
    </main>
  );
}