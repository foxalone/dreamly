"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { LOCALE_META, type Locale } from "@/lib/i18n/config";

const copy = {
  en: { title: "Continue in the Dreamly app", body: "Video ads are unavailable right now. Download Dreamly to try analyzing your dream in the app.", close: "Close" },
  es: { title: "Continúa en la app de Dreamly", body: "Ahora mismo no hay anuncios de video disponibles. Descarga Dreamly para probar el análisis de tu sueño en la app.", close: "Cerrar" },
  ar: { title: "تابع في تطبيق Dreamly", body: "إعلانات الفيديو غير متاحة حاليًا. نزّل تطبيق Dreamly لتجربة تحليل حلمك فيه.", close: "إغلاق" },
  pt: { title: "Continue no app Dreamly", body: "Os anúncios em vídeo estão indisponíveis no momento. Baixe o Dreamly para tentar analisar seu sonho no app.", close: "Fechar" },
  de: { title: "In der Dreamly-App weitermachen", body: "Zurzeit sind keine Videoanzeigen verfügbar. Lade Dreamly herunter und versuche, deinen Traum in der App zu deuten.", close: "Schließen" },
  ru: { title: "Продолжите в приложении Dreamly", body: "Сейчас видеореклама недоступна. Скачайте Dreamly и попробуйте разобрать сон в приложении.", close: "Закрыть" },
  ja: { title: "Dreamlyアプリで続ける", body: "現在、動画広告をご利用いただけません。Dreamlyアプリをダウンロードして、夢の意味を読み解いてみましょう。", close: "閉じる" },
} satisfies Record<Locale, { title: string; body: string; close: string }>;

const stores = [
  { name: "App Store", href: "https://apps.apple.com/app/id6839565591", badge: "app-store.svg" },
  { name: "Google Play", href: "https://play.google.com/store/apps/details?id=art.dreamly.app", badge: "google-play.png" },
  { name: "Amazon Appstore", href: "https://www.amazon.com/dp/B0HS8YVW4L", badge: "amazon-appstore.png" },
  { name: "Huawei AppGallery", href: "https://appgallery.huawei.com/app/C119903781", badge: "appgallery.png" },
];

export default function DreamlyInstallDialog({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const m = copy[locale];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => { element.close(); };
  }, []);

  return (
    <dialog ref={dialog} lang={locale} dir={LOCALE_META[locale].dir}
      aria-labelledby="dreamly-install-title" aria-describedby="dreamly-install-description"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-3xl border border-[var(--border)] bg-[var(--card)] p-5 font-sans text-[var(--text)] shadow-2xl backdrop:bg-black/65 sm:p-7">
      <button type="button" aria-label={m.close} onClick={onClose}
        className="absolute end-2 top-2 grid size-11 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--bg)] focus-visible:outline-2">
        <X size={21} aria-hidden="true" />
      </button>
      <h1 id="dreamly-install-title" className="pe-10 text-xl font-semibold leading-snug sm:text-2xl">{m.title}</h1>
      <p id="dreamly-install-description" className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{m.body}</p>
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {stores.map(({ name, href, badge }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer"
            className="grid min-h-16 min-w-0 place-items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-2 py-2 hover:opacity-80 focus-visible:outline-2">
            <Image src={`/store-badges/${badge}`} alt={name} width={143} height={42} unoptimized
              className={`h-auto w-auto max-w-full object-contain ${badge === "google-play.png" ? "max-h-14" : "max-h-10"}`} />
          </a>
        ))}
      </div>
    </dialog>
  );
}
