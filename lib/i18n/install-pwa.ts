import type { Locale } from "./config";

type InstallPwaCopy = { title: string; android: string; ios: string; install: string; later: string };

export const installPwaCopy: Record<Locale, InstallPwaCopy> = {
  en: { title: "Install App", android: "Add Dreamly to your home screen for quick access.", ios: "Tap Share, then Add to Home Screen.", install: "Install", later: "Later" },
  es: { title: "Instalar la aplicación", android: "Añade Dreamly a tu pantalla de inicio para abrirlo más rápido.", ios: "Toca Compartir y luego Agregar a inicio.", install: "Instalar", later: "Más tarde" },
  ar: { title: "تثبيت التطبيق", android: "أضف Dreamly إلى شاشتك الرئيسية لفتحه بسرعة.", ios: "اضغط على «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».", install: "تثبيت", later: "لاحقًا" },
  pt: { title: "Instalar o app", android: "Adicione o Dreamly à tela inicial para acessá-lo mais rápido.", ios: "Toque em Compartilhar e depois em Adicionar à Tela de Início.", install: "Instalar", later: "Mais tarde" },
  de: { title: "App installieren", android: "Füge Dreamly zum Startbildschirm hinzu, um die App schneller zu öffnen.", ios: "Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“.", install: "Installieren", later: "Später" },
  ru: { title: "Установить приложение", android: "Добавьте Dreamly на главный экран, чтобы быстрее его открывать.", ios: "Нажмите «Поделиться», затем «На экран Домой».", install: "Установить", later: "Позже" },
  ja: { title: "アプリとして使う", android: "ホーム画面に追加すると、Dreamlyをすぐに開けます。", ios: "共有ボタンを押し、「ホーム画面に追加」を選んでください。", install: "インストール", later: "あとで" },
  fr: { title: "Installer l'application", android: "Ajoutez Dreamly à votre écran d'accueil pour y accéder rapidement.", ios: "Appuyez sur Partager, puis sur Sur l'écran d'accueil.", install: "Installer", later: "Plus tard" },
  it: { title: "Installa l'app", android: "Aggiungi Dreamly alla schermata Home per accedervi rapidamente.", ios: "Tocca Condividi, poi Aggiungi alla schermata Home.", install: "Installa", later: "Più tardi" },
};
