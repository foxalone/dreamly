"use client";

import { useEffect, useId, useRef } from "react";
import { localeDir } from "@/lib/i18n/config";
import { useLocale, useMessages } from "@/lib/i18n/LocaleProvider";

export default function AdIncompleteModal({ onClose, onRetry }: {
  onClose: () => void;
  onRetry: () => void;
}) {
  const t = useMessages();
  const locale = useLocale();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const retryButton = useRef<HTMLButtonElement>(null);
  const copy = t.adUnlock.incomplete;
  const dismiss = t.plansModal.notNow;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    retryButton.current?.focus();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-body`}
      dir={localeDir(locale)}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black/60 p-4 text-[var(--text)] backdrop-blur-sm backdrop:bg-transparent open:grid open:place-items-center"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <h2 id={`${id}-title`} className="text-lg font-semibold">{copy.title}</h2>
          <button type="button" aria-label={dismiss} onClick={onClose}
            className="rounded-full px-2 text-lg leading-none text-[var(--muted)] hover:text-[var(--text)]">×</button>
        </div>
        <p id={`${id}-body`} className="mt-2 text-sm text-[var(--muted)]">{copy.body}</p>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="button" className="dream-btn dream-btn--neutral text-sm" onClick={onClose}>{dismiss}</button>
          <button ref={retryButton} type="button" className="dream-primary-btn" onClick={() => { onClose(); onRetry(); }}>
            {copy.retry}
          </button>
        </div>
      </div>
    </dialog>
  );
}
