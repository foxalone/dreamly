import type { StaticImageData } from "next/image";
import enBadge from "@/public/google-play/en.png";
import esBadge from "@/public/google-play/es-419.png";
import arBadge from "@/public/google-play/ar.png";
import ptBadge from "@/public/google-play/pt-br.png";
import deBadge from "@/public/google-play/de.png";
import ruBadge from "@/public/google-play/ru.png";
import jaBadge from "@/public/google-play/ja.png";
import frBadge from "@/public/google-play/fr.png";
import type { Locale } from "./config";

export type AndroidInstallCopy = {
  title: string;
  get: string;
  close: string;
  badge: StaticImageData;
};

export const androidInstallCopy: Record<Locale, AndroidInstallCopy> = {
  en: { title: "Dreamly is better on Android", get: "Get Dreamly on Google Play", close: "Close Android banner", badge: enBadge },
  es: { title: "Dreamly es mejor en Android", get: "Descarga Dreamly en Google Play", close: "Cerrar el aviso de Android", badge: esBadge },
  ar: { title: "تجربة Dreamly أفضل على Android", get: "حمّل Dreamly من Google Play", close: "إغلاق إعلان Android", badge: arBadge },
  pt: { title: "O Dreamly é melhor no Android", get: "Baixe o Dreamly no Google Play", close: "Fechar aviso do Android", badge: ptBadge },
  de: { title: "Dreamly ist auf Android besser", get: "Dreamly bei Google Play herunterladen", close: "Android-Hinweis schließen", badge: deBadge },
  ru: { title: "Dreamly лучше на Android", get: "Скачать Dreamly в Google Play", close: "Закрыть баннер Android", badge: ruBadge },
  ja: { title: "Android なら Dreamly をもっと楽しめます", get: "Google Play で Dreamly をダウンロード", close: "Android のお知らせを閉じる", badge: jaBadge },
  fr: { title: "Dreamly est encore mieux sur Android", get: "Télécharger Dreamly sur Google Play", close: "Fermer la bannière Android", badge: frBadge },
};
