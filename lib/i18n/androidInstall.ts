import type { StaticImageData } from "next/image";
import enBadge from "@/public/google-play/en.png";
import esBadge from "@/public/google-play/es-419.png";
import arBadge from "@/public/google-play/ar.png";
import ptBadge from "@/public/google-play/pt-br.png";
import deBadge from "@/public/google-play/de.png";
import ruBadge from "@/public/google-play/ru.png";
import jaBadge from "@/public/google-play/ja.png";
import itBadge from "@/public/google-play/it.png";
import frBadge from "@/public/google-play/fr.png";
import type { Locale } from "./config";

export type AndroidInstallCopy = {
  title: string;
  get: string;
  getOnAppStore: string;
  close: string;
  badge: StaticImageData;
};

export const androidInstallCopy: Record<Locale, AndroidInstallCopy> = {
  en: { title: "Get the Dreamly app", get: "Get Dreamly on Google Play", getOnAppStore: "Download Dreamly on the App Store", close: "Close app install banner", badge: enBadge },
  es: { title: "Descarga la app de Dreamly", get: "Descarga Dreamly en Google Play", getOnAppStore: "Descarga Dreamly en el App Store", close: "Cerrar el aviso de descarga", badge: esBadge },
  ar: { title: "حمّل تطبيق Dreamly", get: "حمّل Dreamly من Google Play", getOnAppStore: "حمّل Dreamly من App Store", close: "إغلاق إشعار تنزيل التطبيق", badge: arBadge },
  pt: { title: "Baixe o app Dreamly", get: "Baixe o Dreamly no Google Play", getOnAppStore: "Baixe o Dreamly na App Store", close: "Fechar aviso de download", badge: ptBadge },
  de: { title: "Hol dir die Dreamly-App", get: "Dreamly bei Google Play herunterladen", getOnAppStore: "Dreamly im App Store herunterladen", close: "Download-Hinweis schließen", badge: deBadge },
  ru: { title: "Скачайте приложение Dreamly", get: "Скачать Dreamly в Google Play", getOnAppStore: "Скачать Dreamly в App Store", close: "Закрыть баннер установки", badge: ruBadge },
  ja: { title: "Dreamly アプリをダウンロード", get: "Google Play で Dreamly をダウンロード", getOnAppStore: "App Store で Dreamly をダウンロード", close: "アプリのダウンロード案内を閉じる", badge: jaBadge },
  fr: { title: "Téléchargez l’application Dreamly", get: "Télécharger Dreamly sur Google Play", getOnAppStore: "Télécharger Dreamly sur l’App Store", close: "Fermer la bannière de téléchargement", badge: frBadge },
  it: { title: "Scarica l’app Dreamly", get: "Scarica Dreamly su Google Play", getOnAppStore: "Scarica Dreamly sull’App Store", close: "Chiudi il banner di download", badge: itBadge },
};
