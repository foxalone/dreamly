"use client";
import AnalysisDisplay from "@/app/components/AnalysisDisplay";
import { markFreshMoonAnalysis } from "@/lib/moon/freshAnalysis";
import AnalysisExcerpt from "@/app/components/AnalysisExcerpt";
import DreamAnalysisProgress from "@/app/components/DreamAnalysisProgress";
import DreamImageButton from "@/app/components/DreamImageButton";
import { reportAnalysisAttempt } from "@/lib/reportAnalysisAttempt";
import { cleanAnalysis } from "@/lib/publicDreamAnalysis";

import { useEffect, useMemo, useRef, useState } from "react";
import { analyzeDreamMessages, firstDreamMessages } from "@/lib/i18n/first-dream";
import DreamComposerForm from "@/app/components/DreamComposerForm";
import GuestDreamJournal from "@/app/components/GuestDreamJournal";
import AdIncompleteModal from "@/app/components/AdIncompleteModal";
import DiaryTabs from "@/app/components/DiaryTabs";
import DiaryCalendar, { localDateKey } from "@/app/components/DiaryCalendar";
import { Check, Keyboard, LoaderCircle, MapPin, Mic, MoonStar, Share2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { hasJapaneseKana } from "@/lib/i18n/jaLanguage";
import { useLocale, useMessages } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { dreamAnalysisErrorMessage } from "@/lib/i18n/dreamAnalysisErrors";
import { localePath } from "@/lib/i18n/path";

import { pickDreamIconsEn, DREAM_ICONS_EN } from "@/lib/dream-icons/dreamIcons.en";
import { ingestDreamForMap } from "@/lib/map/ingestDreamForMap";

import { getDatabase, ref as rtdbRef, onValue, off } from "firebase/database";
import { onAuthStateChanged } from "firebase/auth";

import { ensureUserProfileOnSignIn } from "@/lib/auth/ensureUserProfile";
import { passwordNeedsEmailVerification } from "@/lib/auth/emailVerification";
import { auth, firestore } from "@/lib/firebase";
import { countMySharedDreams } from "@/lib/mySharedDreamsCount";
import { trackEvent } from "@/lib/analytics";
import { DreamSymbolIcons } from "@/app/components/DreamSymbolIcons";
import { needsImportedVisualRepair } from "@/lib/importedDreamRoots";
import { importHomeDreamPending } from "@/lib/homeDreamImport";
import { importGuestNotes } from "@/lib/guestNotesImport";
import { DREAM_MAX_CHARS, DREAM_MAX_WORDS, JOURNAL_LIMITS, JOURNAL_MAX_CHARS, JOURNAL_MAX_WORDS, clampDreamText, clampText, isDreamTooLong, isTextTooLong } from "@/lib/dreamLength";
import DreamWordCounter from "@/app/components/DreamWordCounter";
import EscapeNote from "@/app/components/EscapeNote";
import AnalysisActions from "@/app/components/AnalysisActions";
import { normalizeEscapeNoteCopy, type EscapeNoteCopy } from "@/lib/escapeNote";
import { writeEscapePending } from "@/lib/game/escape";
import {
  hasPaidAccess,
  remainingDreamsToday,
  type UserBillingFields,
} from "@/lib/subscriptions/status";
import { formatMessage } from "@/lib/i18n/messages";
import { useDreamLens } from "@/app/components/DreamLensChips";
import { openPaywall } from "@/lib/paywall";
import { peekAdUnlockPending, setAdUnlockPending, takeAdUnlockPending } from "@/lib/adUnlock";
import { analysisRequiresAd, openAnalysisAd, takeUnconfirmedOfferwallNotice } from "@/lib/offerwallSession";
import { type DreamLens } from "@/lib/dream-lenses";
import { requestSharedDreamLang } from "@/lib/requestSharedDreamLang";
import {
  collection,
  getDocs,
  startAfter,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";
import { publicAnalysisFields, analysisPreview } from "@/lib/analysisPreview";
import { nextShareBadge, shareBadgeFor, shareBadgeLevelUp, type ShareBadge } from "@/lib/shareBadges";
import { shareBadgeLabel } from "@/lib/shareBadgeLabel";


import data from "@emoji-mart/data";
import { init, SearchIndex } from "emoji-mart";
import { hasEnoughDreamEmojis, type DreamEmojiEntry } from "@/lib/dreamEmojiResolve";
import { countWords, desiredCountsFromText, normalizeForIconsEn } from "@/lib/dreamVisuals";

// ------------------------
// types
// ------------------------
type DreamIconKey = keyof typeof DREAM_ICONS_EN;

type DreamEmoji = {
  native: string;
  name?: string;
  id?: string;
};

type Dream = {
  id: string;
  text?: string;
  title?: string;
  createdAtMs?: number;
  dateKey?: string;
  timeKey?: string;
  wordCount?: number;
  charCount?: number;
  source?: "manual" | "voice" | "dreamer";
  platform?: import("@/lib/dreamPlatform").DreamPlatform;
  summary?: string;
  shared?: boolean;
  sharedAtMs?: number;
  emojis?: DreamEmoji[];
  deleted?: boolean;
  deletedAtMs?: number;

  fromHomeAsk?: boolean;
  rootsVersion?: number;
  visualsVersion?: number;
  rootsEn?: string[];
  roots?: string[];
  rootsTop?: { w: string; c: number }[];
  rootsLang?: string;
  rootsUpdatedAt?: any;

  analysisText?: string;
  analysisLang?: string;
  analysisAttemptId?: string;
  yourfitPromo?: boolean;
  analysisAtMs?: number;
  analysisModel?: string;
  analysisLens?: string;

  iconsEn?: DreamIconKey[];
  sourceType?: ContentType;
  dreamImageReady?: boolean;
  city?: string;
  cityId?: string;
  country?: string;
  admin1?: string;
};

function dreamCityLabel(item: Pick<Dream, "city" | "cityId">) {
  const city = String(item.city ?? "").trim();
  if (city) return city;
  const parts = String(item.cityId ?? "")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
  return parts[parts.length - 1] || "";
}

type ContentType = "dream" | "story" | "journal";
type Tab = "DREAMS" | "STORIES" | "JOURNAL" | "SHARED";
type RecStatus = "idle" | "listening" | "paused" | "error";

function getCollectionNameByType(type: ContentType) {
  // Journal notes live in `stories` so the signed-in client can read them
  // with the existing rules. `sourceType: "journal"` keeps them off Stories.
  return type === "dream" ? "dreams" : "stories";
}

function getDisplayPrefix(type: ContentType) {
  if (type === "journal") return "Diary";
  return type === "story" ? "Story" : "Dream";
}

function getSharedDocId(uid: string, type: ContentType, itemId: string) {
  if (type === "dream") return `${uid}_${itemId}`;
  return `${uid}_${type}_${itemId}`;
}

// ------------------------
// utils (твои же)
// ------------------------
function pad2(n: number) {
  return String(n).padStart(2, "0");
}
function toDateKeyLocal(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function toTimeKeyLocal(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function norm(s: any) {
  return String(s ?? "").toLowerCase().trim();
}
function toNative(r: any) {
  return r?.skins?.[0]?.native || r?.native || "";
}
function guessLang(text: string): "ru" | "en" | "he" | "unknown" {
  const t = text ?? "";
  const hasHe = /[\u0590-\u05FF]/.test(t);
  const hasCy = /[\u0400-\u04FF]/.test(t);
  const hasLat = /[A-Za-z]/.test(t);
  if (hasHe && !hasCy && !hasLat) return "he";
  if (hasCy && !hasHe) return "ru";
  if (hasLat && !hasHe && !hasCy) return "en";
  return "unknown";
}
type RecLang = "ru-RU" | "en-US" | "he-IL" | "ja-JP" | "fr-FR" | "it-IT" | "es-ES" | "ar-SA" | "pt-BR" | "de-DE";

const LOCALE_TO_REC_LANG: Record<Locale, RecLang> = {
  en: "en-US",
  fr: "fr-FR",
  it: "it-IT",
  ja: "ja-JP",
  es: "es-ES",
  ar: "ar-SA",
  pt: "pt-BR",
  de: "de-DE",
  ru: "ru-RU",
};

const VALID_REC_LANGS = new Set<string>(Object.values(LOCALE_TO_REC_LANG).concat("he-IL"));

function detectRecLangFromText(t: string, latinFallback: RecLang = "en-US"): RecLang | null {
  if (hasJapaneseKana(t ?? "")) return "ja-JP";
  const s = t ?? "";
  const hasHe = /[\u0590-\u05FF]/.test(s);
  const hasAr = /[\u0600-\u06FF]/.test(s);
  const hasCy = /[\u0400-\u04FF]/.test(s);
  const hasLat = /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(s);

  if (hasHe && !hasCy && !hasLat) return "he-IL";
  if (hasAr && !hasCy && !hasLat) return "ar-SA";
  if (hasCy && !hasHe) return "ru-RU";
  if (hasLat && !hasHe && !hasCy && !hasAr) return latinFallback;
  return null;
}

type DreamsUiCopy = {
  recUnsupported: string;
  recError: string;
  recStartFailed: string;
  iphoneDictationTip: string;
  loadDreamsFailed: string;
  loadStoriesFailed: string;
  noRootsFound: string;
  extractRootsFailed: string;
  signInRequired: string;
  analyzeApiFailed: string;
  emptyAnalysis: string;
  analyzeDreamFailed: string;
  close: string;
  cancel: string;
  dreamPrefix: string;
  storyPrefix: string;
  newDream: string;
  newStory: string;
  quickSymbolTitle: string;
  quickSymbol: string;
  recorded: string;
  storyPlaceholder: string;
  dreamPlaceholder: string;
  listening: string;
  recNotSupportedBtn: string;
  pause: string;
  stop: string;
  resume: string;
  start: string;
};

const DREAMS_UI_COPY: Record<Locale, DreamsUiCopy> = {
  en: {
    recUnsupported: "Speech recognition is not supported on this device/browser.",
    recError: "Speech recognition error",
    recStartFailed: "Failed to start recording",
    iphoneDictationTip: "Tip: on iPhone use the 🎤 button on the keyboard for dictation.",
    loadDreamsFailed: "Failed to load dreams.",
    loadStoriesFailed: "Failed to load stories.",
    noRootsFound: "No roots found. Try writing a bit more details.",
    extractRootsFailed: "Failed to extract roots.",
    signInRequired: "Sign in required.",
    analyzeApiFailed: "Analyze API failed",
    emptyAnalysis: "Empty analysis from AI",
    analyzeDreamFailed: "Failed to analyze dream.",
    close: "Close",
    cancel: "Cancel",
    dreamPrefix: "Dream",
    storyPrefix: "Story",
    newDream: "New Dream",
    newStory: "New Story",
    quickSymbolTitle: "From Quick symbol",
    quickSymbol: "Quick symbol",
    recorded: "Recorded",
    storyPlaceholder: "Record or type your story. Save it to generate roots and icons.",
    dreamPlaceholder: "Record or type your dream. Save it, then analyze it with AI.",
    listening: "Listening…",
    recNotSupportedBtn: "🎙 Record (not supported)",
    pause: "⏸ Pause",
    stop: "⏹ Stop",
    resume: "▶ Resume",
    start: "🎙 Start",
  },
  fr: {
    recUnsupported: "La reconnaissance vocale n’est pas prise en charge sur cet appareil ou ce navigateur.",
    recError: "Erreur de reconnaissance vocale",
    recStartFailed: "Impossible de démarrer l’enregistrement",
    iphoneDictationTip: "Astuce : sur iPhone, utilisez le bouton 🎤 du clavier pour la dictée vocale.",
    loadDreamsFailed: "Impossible de charger vos rêves.",
    loadStoriesFailed: "Impossible de charger vos histoires.",
    noRootsFound: "Aucun symbole trouvé. Essayez d’ajouter un peu plus de détails.",
    extractRootsFailed: "Impossible d’extraire les symboles.",
    signInRequired: "Connexion requise.",
    analyzeApiFailed: "L’analyse a échoué.",
    emptyAnalysis: "Aucune interprétation reçue. Veuillez réessayer.",
    analyzeDreamFailed: "Impossible d’analyser le rêve.",
    close: "Fermer",
    cancel: "Annuler",
    dreamPrefix: "Rêve",
    storyPrefix: "Histoire",
    newDream: "Nouveau rêve",
    newStory: "Nouvelle histoire",
    quickSymbolTitle: "Depuis la recherche rapide",
    quickSymbol: "Symbole rapide",
    recorded: "Dicté",
    storyPlaceholder: "Dictez ou écrivez votre histoire. Enregistrez-la pour générer les symboles et icônes.",
    dreamPlaceholder: "Dictez ou écrivez votre rêve. Enregistrez-le puis analysez-le avec l’IA.",
    listening: "Écoute en cours…",
    recNotSupportedBtn: "🎙 Dictée (non prise en charge)",
    pause: "⏸ Pause",
    stop: "⏹ Arrêter",
    resume: "▶ Reprendre",
    start: "🎙 Démarrer",
  },
  it: {
    recUnsupported: "Il riconoscimento vocale non è supportato su questo dispositivo o browser.",
    recError: "Errore di riconoscimento vocale",
    recStartFailed: "Impossibile avviare la registrazione",
    iphoneDictationTip: "Consiglio: su iPhone usa il pulsante 🎤 sulla tastiera per la dettatura vocale.",
    loadDreamsFailed: "Impossibile caricare i tuoi sogni.",
    loadStoriesFailed: "Impossibile caricare le tue storie.",
    noRootsFound: "Nessun simbolo trovato. Prova ad aggiungere qualche dettaglio in più.",
    extractRootsFailed: "Impossibile estrarre i simboli.",
    signInRequired: "Accesso richiesto.",
    analyzeApiFailed: "L’analisi non è riuscita.",
    emptyAnalysis: "Nessuna interpretazione ricevuta. Riprova.",
    analyzeDreamFailed: "Impossibile analizzare il sogno.",
    close: "Chiudi",
    cancel: "Annulla",
    dreamPrefix: "Sogno",
    storyPrefix: "Storia",
    newDream: "Nuovo sogno",
    newStory: "Nuova storia",
    quickSymbolTitle: "Da Simbolo rapido",
    quickSymbol: "Simbolo rapido",
    recorded: "Registrato",
    storyPlaceholder: "Registra o scrivi la tua storia. Salvala per generare simboli e icone.",
    dreamPlaceholder: "Registra o scrivi il tuo sogno. Salvalo e poi analizzalo con l’IA.",
    listening: "In ascolto…",
    recNotSupportedBtn: "🎙 Registrazione (non supportata)",
    pause: "⏸ Pausa",
    stop: "⏹ Ferma",
    resume: "▶ Riprendi",
    start: "🎙 Avvia",
  },
  ja: {
    recUnsupported: "この端末またはブラウザは音声入力に対応していません。",
    recError: "音声を聞き取れませんでした。",
    recStartFailed: "音声入力を開始できませんでした。",
    iphoneDictationTip: "iPhoneで音声入力するには、キーボードのマイクボタンを押してください。",
    loadDreamsFailed: "夢を読み込めませんでした。",
    loadStoriesFailed: "ストーリーを読み込めませんでした。",
    noRootsFound: "モチーフが見つかりませんでした。場面をもう少し詳しく書いてみてください。",
    extractRootsFailed: "モチーフを見つけられませんでした。",
    signInRequired: "ログインが必要です。",
    analyzeApiFailed: "夢を読み解けませんでした。",
    emptyAnalysis: "読み解きが届きませんでした。もう一度お試しください。",
    analyzeDreamFailed: "夢を読み解けませんでした。",
    close: "閉じる",
    cancel: "キャンセル",
    dreamPrefix: "夢",
    storyPrefix: "ストーリー",
    newDream: "夢を記録",
    newStory: "新しいストーリー",
    quickSymbolTitle: "モチーフ検索から",
    quickSymbol: "モチーフ検索",
    recorded: "音声入力",
    storyPlaceholder: "音声か文字でストーリーを書きましょう。保存すると、その内容に合ったモチーフと絵文字が付きます。",
    dreamPlaceholder: "音声か文字で夢を記録しましょう。保存した夢はAIで読み解けます。",
    listening: "聞き取っています…",
    recNotSupportedBtn: "🎙 音声入力に対応していません",
    pause: "⏸ 一時停止",
    stop: "⏹ 終了",
    resume: "▶ 再開",
    start: "🎙 音声入力を開始",
  },
  es: {
    recUnsupported: "El reconocimiento de voz no es compatible con este dispositivo o navegador.",
    recError: "Error de reconocimiento de voz",
    recStartFailed: "No se pudo iniciar la grabación",
    iphoneDictationTip: "Consejo: en iPhone usa el botón 🎤 del teclado para dictar.",
    loadDreamsFailed: "No se pudieron cargar los sueños.",
    loadStoriesFailed: "No se pudieron cargar las historias.",
    noRootsFound: "No se encontraron símbolos. Intenta escribir un poco más de detalle.",
    extractRootsFailed: "No se pudieron extraer los símbolos.",
    signInRequired: "Es necesario iniciar sesión.",
    analyzeApiFailed: "Error al analizar el sueño.",
    emptyAnalysis: "No se recibió interpretación. Inténtalo de nuevo.",
    analyzeDreamFailed: "No se pudo analizar el sueño.",
    close: "Cerrar",
    cancel: "Cancelar",
    dreamPrefix: "Sueño",
    storyPrefix: "Historia",
    newDream: "Nuevo sueño",
    newStory: "Nueva historia",
    quickSymbolTitle: "Desde símbolo rápido",
    quickSymbol: "Símbolo rápido",
    recorded: "Grabado",
    storyPlaceholder: "Graba o escribe tu historia. Guárdala para generar símbolos e iconos.",
    dreamPlaceholder: "Graba o escribe tu sueño. Guárdalo y analízalo con IA.",
    listening: "Escuchando…",
    recNotSupportedBtn: "🎙 Grabar (no compatible)",
    pause: "⏸ Pausa",
    stop: "⏹ Detener",
    resume: "▶ Reanudar",
    start: "🎙 Iniciar",
  },
  ar: {
    recUnsupported: "التعرف على الصوت غير مدعوم على هذا الجهاز أو المتصفح.",
    recError: "خطأ في التعرف على الصوت",
    recStartFailed: "تعذّر بدء التسجيل",
    iphoneDictationTip: "نصيحة: على iPhone استخدم زر 🎤 في لوحة المفاتيح للإملاء الصوتي.",
    loadDreamsFailed: "تعذّر تحميل الأحلام.",
    loadStoriesFailed: "تعذّر تحميل القصص.",
    noRootsFound: "لم يتم العثور على رموز. جرّب كتابة تفاصيل أكثر قليلًا.",
    extractRootsFailed: "تعذّر استخراج الرموز.",
    signInRequired: "يلزم تسجيل الدخول.",
    analyzeApiFailed: "تعذّر تحليل الحلم.",
    emptyAnalysis: "لم يصل تفسير. حاول مجددًا.",
    analyzeDreamFailed: "تعذّر تحليل الحلم.",
    close: "إغلاق",
    cancel: "إلغاء",
    dreamPrefix: "حلم",
    storyPrefix: "قصة",
    newDream: "حلم جديد",
    newStory: "قصة جديدة",
    quickSymbolTitle: "من الرمز السريع",
    quickSymbol: "رمز سريع",
    recorded: "مسجّل صوتيًا",
    storyPlaceholder: "سجّل قصتك أو اكتبها. احفظها لإنشاء الرموز والأيقونات.",
    dreamPlaceholder: "سجّل حلمك أو اكتبه. احفظه ثم حلّله بالذكاء الاصطناعي.",
    listening: "جارٍ الاستماع…",
    recNotSupportedBtn: "🎙 تسجيل (غير مدعوم)",
    pause: "⏸ إيقاف مؤقت",
    stop: "⏹ إيقاف",
    resume: "▶ متابعة",
    start: "🎙 بدء",
  },
  pt: {
    recUnsupported: "O reconhecimento de voz não é compatível com este dispositivo ou navegador.",
    recError: "Erro no reconhecimento de voz",
    recStartFailed: "Não foi possível iniciar a gravação",
    iphoneDictationTip: "Dica: no iPhone, use o botão 🎤 no teclado para ditar.",
    loadDreamsFailed: "Não foi possível carregar os sonhos.",
    loadStoriesFailed: "Não foi possível carregar as histórias.",
    noRootsFound: "Nenhum símbolo encontrado. Tente escrever um pouco mais de detalhes.",
    extractRootsFailed: "Não foi possível extrair os símbolos.",
    signInRequired: "É necessário fazer login.",
    analyzeApiFailed: "Falha ao analisar o sonho.",
    emptyAnalysis: "Nenhuma interpretação recebida. Tente novamente.",
    analyzeDreamFailed: "Não foi possível analisar o sonho.",
    close: "Fechar",
    cancel: "Cancelar",
    dreamPrefix: "Sonho",
    storyPrefix: "História",
    newDream: "Novo sonho",
    newStory: "Nova história",
    quickSymbolTitle: "Do símbolo rápido",
    quickSymbol: "Símbolo rápido",
    recorded: "Gravado",
    storyPlaceholder: "Grave ou escreva sua história. Salve para gerar símbolos e ícones.",
    dreamPlaceholder: "Grave ou escreva seu sonho. Salve e analise com IA.",
    listening: "Ouvindo…",
    recNotSupportedBtn: "🎙 Gravar (não suportado)",
    pause: "⏸ Pausar",
    stop: "⏹ Parar",
    resume: "▶ Retomar",
    start: "🎙 Iniciar",
  },
  de: {
    recUnsupported: "Spracherkennung wird auf diesem Gerät oder Browser nicht unterstützt.",
    recError: "Fehler bei der Spracherkennung",
    recStartFailed: "Aufnahme konnte nicht gestartet werden",
    iphoneDictationTip: "Tipp: Nutze auf dem iPhone die 🎤-Taste auf der Tastatur zum Diktieren.",
    loadDreamsFailed: "Träume konnten nicht geladen werden.",
    loadStoriesFailed: "Geschichten konnten nicht geladen werden.",
    noRootsFound: "Keine Symbole gefunden. Schreib gern etwas mehr Details.",
    extractRootsFailed: "Symbole konnten nicht erkannt werden.",
    signInRequired: "Anmeldung erforderlich.",
    analyzeApiFailed: "Traumdeutung fehlgeschlagen.",
    emptyAnalysis: "Keine Deutung erhalten. Bitte versuche es erneut.",
    analyzeDreamFailed: "Traum konnte nicht gedeutet werden.",
    close: "Schließen",
    cancel: "Abbrechen",
    dreamPrefix: "Traum",
    storyPrefix: "Geschichte",
    newDream: "Neuer Traum",
    newStory: "Neue Geschichte",
    quickSymbolTitle: "Aus der Schnellsuche",
    quickSymbol: "Schnellsymbol",
    recorded: "Gesprochen",
    storyPlaceholder: "Sprich oder schreibe deine Geschichte. Speichere sie für Symbole und Icons.",
    dreamPlaceholder: "Sprich oder schreibe deinen Traum. Speichere ihn und deute ihn mit KI.",
    listening: "Hört zu…",
    recNotSupportedBtn: "🎙 Aufnahme (nicht unterstützt)",
    pause: "⏸ Pause",
    stop: "⏹ Stopp",
    resume: "▶ Weiter",
    start: "🎙 Start",
  },
  ru: {
    recUnsupported: "Голосовой ввод не поддерживается на этом устройстве или в этом браузере.",
    recError: "Ошибка распознавания речи",
    recStartFailed: "Не удалось начать запись",
    iphoneDictationTip: "Совет: на iPhone используйте кнопку 🎤 на клавиатуре для диктовки.",
    loadDreamsFailed: "Не удалось загрузить сны.",
    loadStoriesFailed: "Не удалось загрузить истории.",
    noRootsFound: "Символы не найдены. Попробуйте описать сон чуть подробнее.",
    extractRootsFailed: "Не удалось выделить символы.",
    signInRequired: "Требуется вход в аккаунт.",
    analyzeApiFailed: "Ошибка анализа сна.",
    emptyAnalysis: "Пустой ответ от ИИ. Попробуйте ещё раз.",
    analyzeDreamFailed: "Не удалось проанализировать сон.",
    close: "Закрыть",
    cancel: "Отмена",
    dreamPrefix: "Сон",
    storyPrefix: "История",
    newDream: "Новый сон",
    newStory: "Новая история",
    quickSymbolTitle: "Из быстрого поиска",
    quickSymbol: "Быстрый символ",
    recorded: "Голосовой",
    storyPlaceholder: "Продиктуйте или напишите историю. Сохраните, чтобы подобрать символы и иконки.",
    dreamPlaceholder: "Продиктуйте или напишите сон. Сохраните, а затем разберите с ИИ.",
    listening: "Слушаю…",
    recNotSupportedBtn: "🎙 Запись (не поддерживается)",
    pause: "⏸ Пауза",
    stop: "⏹ Стоп",
    resume: "▶ Продолжить",
    start: "🎙 Начать",
  },
};

function textForIconPicker(text: string, lang?: string) {
  const t = (text ?? "").toLowerCase();

  if (lang === "ru") {
    return t
      .replaceAll("лес", "forest")
      .replaceAll("дерев", "tree")
      .replaceAll("колокол", "bell")
      .replaceAll("ветер", "wind")
      .replaceAll("музык", "music")
      .replaceAll("мелоди", "music")
      .replaceAll("свет", "sun")
      .replaceAll("солнц", "sun")
      .replaceAll("тишин", "silence")
      .replaceAll("звук", "sound");
  }

  return t;
}

// ------------------------
// Emoji overrides (RTDB)
// ------------------------
type EmojiOverride = { name?: string; keywords?: string[] };
type OverridesMap = Record<string, EmojiOverride>;
let EMOJI_OVERRIDES: OverridesMap = {};

function effectiveName(id?: string, libName?: string) {
  const key = String(id ?? "").trim();
  if (!key) return libName || "";
  return EMOJI_OVERRIDES?.[key]?.name || libName || "";
}
function effectiveKeywords(id?: string, libKeywords?: string[]) {
  const base = Array.isArray(libKeywords) ? libKeywords : [];
  const key = String(id ?? "").trim();
  if (!key) return base;
  const ov = EMOJI_OVERRIDES?.[key];
  if (ov?.keywords?.length) return ov.keywords;
  return base;
}

// ------------------------
// emoji scoring (NO ID SEARCH)
// ------------------------
function hasWord(hay: string, word: string) {
  const h = String(hay ?? "").toLowerCase();
  const w = String(word ?? "").toLowerCase();
  if (!w) return false;
  return new RegExp(`(^|[\\s_-])${w}($|[\\s_-])`, "i").test(h);
}

function looksLikeBadPhraseEmoji(_id: string, name: string) {
  const s = String(name ?? "").toLowerCase();
  if (/\bon ground\b/.test(s)) return true;
  if (s.includes("umbrella on ground")) return true;
  return false;
}

function isGarbageEmoji(r: any) {
  const id = norm(r?.id);
  const name = norm(r?.name);

  if (id.startsWith("flag-") || name.includes("flag")) return true;
  if (id.includes("skin-tone")) return true;
  if (id.startsWith("keycap_") || name.includes("keycap")) return true;
  if (name.includes("regional indicator")) return true;

  if (looksLikeBadPhraseEmoji(id, name)) return true;

  return false;
}

function scoreCandidateForToken(token: string, r: any, allTokens: string[]) {
  const t = norm(token);
  if (!t) return 0;

  const nameEff = effectiveName(r?.id, r?.name);
  const kwsEff = effectiveKeywords(r?.id, Array.isArray(r?.keywords) ? r.keywords : []);
  const name = norm(nameEff);
  const kws: string[] = Array.isArray(kwsEff) ? kwsEff.map(norm) : [];

  if (looksLikeBadPhraseEmoji(r?.id ?? "", name)) return -100;

  const hay = `${name} ${kws.join(" ")}`.trim();

  let s = 0;
  if (name === t) s = Math.max(s, 170);
  if (kws.includes(t)) s = Math.max(s, 150);

  if (hasWord(hay, t)) s = Math.max(s, 120);
  if (hay.includes(t)) s = Math.max(s, 55);

  let hits = 0;
  for (const tok of allTokens) {
    const tt = norm(tok);
    if (!tt) continue;
    if (hasWord(hay, tt)) hits++;
  }
  if (hits >= 2) s += 25 + hits * 6;

  if (t === "thing" || t === "stuff" || t === "object") s -= 40;

  return s;
}


const STOP = new Set([
  "i",
  "me",
  "my",
  "we",
  "you",
  "he",
  "she",
  "it",
  "they",
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "was",
  "were",
  "am",
  "is",
  "are",
  "be",
  "been",
  "to",
  "of",
  "in",
  "on",
  "at",
  "for",
  "with",
  "from",
  "into",
  "over",
  "under",
  "that",
  "this",
  "there",
  "here",
  "then",
  "dream",
  "dreamed",
  "dreaming",
]);

function tokenizeEn(s: string) {
  return (s ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter((w) => w.length >= 3 && !STOP.has(w))
    .slice(0, 20);
}

type EmojiCandidate = {
  native: string;
  id?: string;
  name?: string;
  keywords?: string[];
  score: number;
};

let EMOJI_READY: Promise<void> | null = null;
function ensureEmojiIndex() {
  if (!EMOJI_READY) EMOJI_READY = init({ data });
  return EMOJI_READY;
}

function uniqByNativeKeepBest(cands: EmojiCandidate[]) {
  const best = new Map<string, EmojiCandidate>();
  for (const c of cands) {
    const prev = best.get(c.native);
    if (!prev || c.score > prev.score) best.set(c.native, c);
  }
  return Array.from(best.values()).sort((a, b) => b.score - a.score);
}

async function pickEmojiForOneRoot_AI(root: string, lang?: string): Promise<DreamEmoji | null> {
  await ensureEmojiIndex();

  const q = (root ?? "").trim();
  if (!q) return null;

  const tokens = lang === "en" ? tokenizeEn(q) : q.split(/\s+/).filter(Boolean).slice(0, 6);
  if (tokens.length === 0) return null;

  const localHits: EmojiCandidate[] = [];

  for (const t of tokens) {
    // @ts-ignore
    const res: any[] = await (SearchIndex as any).search(t);

    for (const r of (res ?? []).slice(0, 80)) {
      if (!r) continue;
      if (isGarbageEmoji(r)) continue;

      const native = toNative(r);
      if (!native) continue;

      const sc = scoreCandidateForToken(t, r, tokens);
      if (sc <= 0) continue;

      const id = r?.id;
      const nameEff = effectiveName(id, r?.name);
      const kwsEff = effectiveKeywords(id, Array.isArray(r?.keywords) ? r.keywords : []);

      localHits.push({
        native,
        id,
        name: nameEff,
        keywords: Array.isArray(kwsEff) ? kwsEff.slice(0, 24) : [],
        score: sc,
      });
    }
  }

  const uniq = uniqByNativeKeepBest(localHits);
  const candidates = uniq.slice(0, 20);
  if (candidates.length === 0) return null;

  // Local emoji match only — AI /api/dreams/emoji-pick costs 1 credit per call.
  const top = candidates[0];
  return top ? { native: top.native, id: top.id, name: top.name } : null;
}

// ------------------------
// Page
// ------------------------
export default function DreamsPage() {
  const router = useRouter();
  const locale = useLocale();
  const uiCopy = DREAMS_UI_COPY[locale] ?? DREAMS_UI_COPY.en;
  const defaultRecLang = locale === "fr" || locale === "ja" || locale === "it" ? LOCALE_TO_REC_LANG[locale] : "en-US";
  const t = useMessages();
  const [lens, setLens] = useDreamLens();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [recording, setRecording] = useState(false);
  // stays true if voice was used in this composer session (even after stop)
  const [usedVoice, setUsedVoice] = useState(false);

  const [saving, setSaving] = useState(false);
  const [resumeAdSave, setResumeAdSave] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const pending = peekAdUnlockPending("save");
    if (!pending?.draft) return;
    takeAdUnlockPending("save");
    setText(pending.draft.text);
    setTab(pending.draft.tab);
    setUsedVoice(pending.draft.usedVoice);
    setOpen(true);
    setResumeAdSave(pending.ready === true);
  }, []);

  const [resumeAnalysis, setResumeAnalysis] = useState<{ id: string; lens?: DreamLens; attemptId?: string } | null>(null);
  const resumedAnalyses = useRef(new Set<string>());
  const repairedRoots = useRef(new Set<string>());
  const [dreams, setDreams] = useState<Dream[]>([]);
  const [dreamHistoryUid, setDreamHistoryUid] = useState<string | null>(null);
  const [stories, setStories] = useState<Dream[]>([]);
  const [uid, setUid] = useState<string | null>(null);
  const [billing, setBilling] = useState<UserBillingFields | null>(null);
  const [billingLoading, setBillingLoading] = useState(true);

  const [tab, setTab] = useState<Tab>("DREAMS");
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("tab")?.toUpperCase();
    if (selected === "JOURNAL" || selected === "STORIES") setTab(selected);
  }, []);
  const [composerType, setComposerType] = useState<ContentType>("dream");

  const [sharingId, setSharingId] = useState<string | null>(null);
  // "You're now a 🧙 Wizard!" after a share that reached a new level
  const [levelUp, setLevelUp] = useState<ShareBadge | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [rootsBusyId, setRootsBusyId] = useState<string | null>(null);

  const [publicReactions, setPublicReactions] = useState<
    Record<string, { heart: number; like: number; star: number }>
  >({});

  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const [recSupported, setRecSupported] = useState(false);
  const [recStatus, setRecStatus] = useState<RecStatus>("idle");
  const [recInterim, setRecInterim] = useState("");
  const [recErr, setRecErr] = useState<string | null>(null);

  const recRef = useRef<any>(null);
  const baseTextRef = useRef<string>("");
  const finalRef = useRef<string>("");
  const shouldRestartRef = useRef<boolean>(false);

  const [recLang, setRecLang] = useState<RecLang>(defaultRecLang);
  const isStartingFreshRef = useRef(true);
  const lastFinalChunkRef = useRef<string>("");

  const [analysisBusyId, setAnalysisBusyId] = useState<string | null>(null);
  const [incompleteAd, setIncompleteAd] = useState<{ uid: string; dreamId: string } | null>(null);
  const [expandedAnalysis, setExpandedAnalysis] = useState<Set<string>>(() => new Set());
  /** Dream whose fresh reading made creatures escape into the catcher. */
  const [escapedFor, setEscapedFor] = useState<{ id: string; emojis: string[]; copy: EscapeNoteCopy | null } | null>(null);

  const hintsRef = useRef<Record<string, string>>({});

  const MAX_DREAM_CHARS = DREAM_MAX_CHARS;
  const subscriptionRequiredCopy = t.app.subscriptionRequired;
  const dailyLimitCopy = t.app.dailyLimitReached;

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (passwordNeedsEmailVerification(user)) {
        setUid(null);
        return;
      }
      setUid(user?.uid ?? null);
      if (!user) return;
      ensureUserProfileOnSignIn(user);
      const runImport = () => void importHomeDreamPending(user).then(async (results) => {
        for (const result of results) {
          if (result.status === "save_limit") {
            openPaywall({ kind: "save", source: "home_ask_import", retry: runImport });
            return;
          }
          if (result.status === "imported") {
            if (result.shared && typeof result.shareCount === "number") {
              const up = shareBadgeLevelUp(result.shareCount - 1, result.shareCount);
              if (up) setLevelUp(up);
            }
            if (result.analysis) setExpandedAnalysis(new Set([result.dreamId]));
            if (result.analysis || result.resumeAnalysis) setTab("DREAMS");
            else if (result.shared) setTab("SHARED");
            if (result.resumeAnalysis) setResumeAnalysis({ id: result.dreamId, lens: result.lens });
            continue;
          }
          if (result.status === "failed" && result.pendingText) {
            setText(result.pendingText);
            setOpen(true);
          }
        }
        const notes = await importGuestNotes(user);
        if (notes === "save_limit") {
          openPaywall({ kind: "save", source: "guest_notes_import", retry: runImport });
        }
      });
      runImport();
    });

    return () => unsub();
  }, []);

  // ✅ RTDB emojiHints
  useEffect(() => {
    const db = getDatabase();
    const p = rtdbRef(db, "/app_config/dreamly/emojiHints/en");

    const cb = (snap: any) => {
      const v = snap.val();
      if (v && typeof v === "object") {
        const next: Record<string, string> = {};
        for (const [k, val] of Object.entries(v)) {
          const kk = String(k || "").toLowerCase().trim();
          const vv = String(val || "").toLowerCase().trim();
          if (kk && vv) next[kk] = vv;
        }
        if (Object.keys(next).length > 0) hintsRef.current = next;
      }
    };

    onValue(p, cb, (err: any) => console.warn("RTDB emojiHints load failed:", err));
    return () => off(p, "value", cb);
  }, []);

  // ✅ RTDB emojiOverrides
  useEffect(() => {
    const db = getDatabase();
    const p = rtdbRef(db, "/app_config/dreamly/emojiOverrides/en");

    const cb = (snap: any) => {
      const v = snap.val();
      const obj: OverridesMap = v && typeof v === "object" && !Array.isArray(v) ? v : {};
      EMOJI_OVERRIDES = obj;
    };

    onValue(p, cb, (err: any) => console.warn("RTDB emojiOverrides load failed:", err));
    return () => off(p, "value", cb);
  }, []);

  function openAnalysis(itemId: string) {
    setExpandedAnalysis((prev) => {
      if (prev.has(itemId)) return prev;
      const next = new Set(prev);
      next.add(itemId);
      return next;
    });
  }

  useEffect(() => {
    if (!levelUp) return;
    const id = setTimeout(() => setLevelUp(null), 7000);
    return () => clearTimeout(id);
  }, [levelUp]);

  // init recLang
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (locale === "fr" || locale === "ja" || locale === "it") {
      setRecLang(defaultRecLang);
      return;
    }
    const saved = localStorage.getItem("recLang");
    if (saved && VALID_REC_LANGS.has(saved)) {
      setRecLang(saved as RecLang);
      return;
    }

    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("he")) setRecLang("he-IL");
    else if (nav.startsWith("ru")) setRecLang("ru-RU");
    else if (nav.startsWith("ja")) setRecLang("ja-JP");
    else if (nav.startsWith("fr")) setRecLang("fr-FR");
    else if (nav.startsWith("it")) setRecLang("it-IT");
    else if (nav.startsWith("es")) setRecLang("es-ES");
    else if (nav.startsWith("ar")) setRecLang("ar-SA");
    else if (nav.startsWith("pt")) setRecLang("pt-BR");
    else if (nav.startsWith("de")) setRecLang("de-DE");
    else setRecLang("en-US");
  }, [defaultRecLang, locale]);

  // persist recLang
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("recLang", recLang);
  }, [recLang]);

  // apply new language during active recording
  useEffect(() => {
    if (recStatus !== "listening") return;
    try {
      recRef.current?.stop?.();
    } catch {}
  }, [recLang, recStatus]);

  // SpeechRecognition support
  useEffect(() => {
    if (typeof window === "undefined") return;
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setRecSupported(!!SR);
  }, []);

  function getSpeechRecognitionCtor() {
    if (typeof window === "undefined") return null;
    return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
  }

  function buildText(base: string, finals: string, interim: string) {
    const a = (base ?? "").trim();
    const b = (finals ?? "").trim();
    const c = (interim ?? "").trim();
    const parts = [a, b, c].filter(Boolean);
    return parts.join(a && (b || c) ? "\n" : " ");
  }

  function startRecording() {
    setRecErr(null);

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setRecErr(uiCopy.recUnsupported);
      setRecStatus("error");
      return;
    }

    try {
      recRef.current?.stop?.();
    } catch {}

    const rec = new Ctor();
    recRef.current = rec;

    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.lang = recLang;

    if (isStartingFreshRef.current) {
      lastFinalChunkRef.current = "";
      baseTextRef.current = text.trim();
      finalRef.current = "";
      setRecInterim("");
    }

    shouldRestartRef.current = true;

    rec.onstart = () => {
      setRecording(true);
      setUsedVoice(true);
      setRecStatus("listening");
    };

    rec.onerror = (e: any) => {
      setRecErr(e?.error ? String(e.error) : uiCopy.recError);
      setRecStatus("error");
      setRecording(false);
      shouldRestartRef.current = false;
    };

    rec.onend = () => {
      if (recRef.current !== rec) return;

      if (shouldRestartRef.current) {
        setTimeout(() => {
          isStartingFreshRef.current = false;
          try {
            rec.start();
          } catch {}
        }, 150);
        return;
      }

      setRecording(false);
      setRecStatus("idle");
    };

    rec.onresult = (event: any) => {
      let interim = "";
      let finalsChunk = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const transcript = String(res?.[0]?.transcript ?? "").trim();
        if (!transcript) continue;

        if (res.isFinal) finalsChunk += transcript + " ";
        else interim += transcript + " ";
      }

      const finalsAdd = finalsChunk.trim();
      const interimNow = interim.trim();

      if (finalsAdd) {
        if (finalsAdd !== lastFinalChunkRef.current) {
          finalRef.current = `${finalRef.current} ${finalsAdd}`.trim();
          lastFinalChunkRef.current = finalsAdd;
        }
      }

      setRecInterim(interimNow);
      setText(buildText(baseTextRef.current, finalRef.current, interimNow));
    };

    try {
      rec.start();
    } catch (e: any) {
      setRecErr(e?.message ?? uiCopy.recStartFailed);
      setRecStatus("error");
      setRecording(false);
      shouldRestartRef.current = false;
    }
  }

  function stopRecording() {
    shouldRestartRef.current = false;
    setRecInterim("");
    setRecStatus("idle");
    setRecording(false);

    try {
      recRef.current?.stop?.();
    } catch {}
    recRef.current = null;
  }

  function pauseRecording() {
    shouldRestartRef.current = false;
    setRecStatus("paused");
    setRecording(false);

    try {
      recRef.current?.stop?.();
    } catch {}
    recRef.current = null;
  }

  function resumeRecording() {
    baseTextRef.current = buildText(baseTextRef.current, finalRef.current, "");
    finalRef.current = "";
    setRecInterim("");
    shouldRestartRef.current = true;

    isStartingFreshRef.current = true;
    startRecording();
  }

  const [journalKey, setJournalKey] = useState("");
  const [journalCounts, setJournalCounts] = useState<Record<Tab, number> | null>(null);
  const [pageStatus, setPageStatus] = useState<"loading" | "more" | "done" | "failed">("loading");
  const pageEnd = useRef<HTMLDivElement>(null);
  const nextPage = useRef<() => void>(() => {});
  const [reloadPage, setReloadPage] = useState(0);

  function adjustCount(section: Tab, delta: number) {
    setJournalCounts(current => current && ({ ...current, [section]: Math.max(0, current[section] + delta) }));
  }

  useEffect(() => {
    setJournalCounts(null);
    setPublicReactions({});
  }, [uid]);

  useEffect(() => {
    setDreams([]);
    setStories([]);
    setDreamHistoryUid(null);
    setJournalKey(uid ? uid + ":" + tab : "");
    setPageStatus("loading");
    if (!uid) return;
    const controller = new AbortController();
    const current = () => !controller.signal.aborted && auth.currentUser?.uid === uid;
    let loading = false;
    let cursor: string | null = null;
    const apply = (items: Dream[]) => {
      if (!current()) return;
      const merge = (old: Dream[], incoming: Dream[]) => {
        const map = new Map(old.map(row => [row.id, row]));
        for (const row of incoming) {
          const kept = map.get(row.id);
          map.set(row.id, kept?.analysisText && !row.analysisText && !row.deleted ? {
            ...row, analysisText: kept.analysisText, analysisAttemptId: kept.analysisAttemptId,
            analysisAtMs: kept.analysisAtMs, analysisModel: kept.analysisModel, analysisLens: kept.analysisLens,
            yourfitPromo: kept.yourfitPromo,
          } : row);
        }
        return [...map.values()].sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0) || b.id.localeCompare(a.id));
      };
      const incomingDreams = items.filter(row => row.sourceType === "dream");
      const incomingStories = items.filter(row => row.sourceType !== "dream");
      if (incomingDreams.length) setDreams(old => merge(old, incomingDreams));
      if (incomingStories.length) setStories(old => merge(old, incomingStories));
    };
    const load = async (totalsOnly = false) => {
      if (!current() || loading) return;
      loading = true;
      if (!totalsOnly) setPageStatus("loading");
      try {
        const token = await auth.currentUser!.getIdToken();
        const response = await fetch("/api/dreams/journal", {
          method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify({ section: tab.toLowerCase(), cursor, totalsOnly }),
          signal: controller.signal, cache: "no-store",
        });
        if (!response.ok) throw new Error("JOURNAL_UNAVAILABLE");
        const result = await response.json();
        if (!current()) return;
        if (result.totals) {
          const { dreams, stories, journal, shared } = result.totals;
          setJournalCounts({ DREAMS: dreams, STORIES: stories, JOURNAL: journal, SHARED: shared });
        }
        if (totalsOnly) return;
        apply(result.items);
        cursor = result.next;
        setPageStatus(cursor ? "more" : "done");
      } catch {
        if (current() && !totalsOnly) setPageStatus("failed");
      } finally { loading = false; }
    };
    if (tab !== "DREAMS") {
      nextPage.current = () => void load();
      void load();
      return () => controller.abort();
    }

    // Only the newest page is live. Keep its original boundary when a new dream pushes an older one out.
    void load(true);
    const base = query(collection(firestore, "users", uid, "dreams"), orderBy("createdAtMs", "desc"));
    let last: import("firebase/firestore").QueryDocumentSnapshot | undefined;
    let reading = false;
    let initialized = false;
    nextPage.current = async () => {
      if (!last || reading || !current()) return;
      reading = true;
      setPageStatus("loading");
      try {
        const snap = await getDocs(query(base, startAfter(last), limit(20)));
        if (!current()) return;
        apply(snap.docs.map(d => ({ ...d.data(), id: d.id, sourceType: "dream" })));
        last = snap.docs.at(-1);
        setPageStatus(snap.size === 20 ? "more" : "done");
      } catch { if (current()) setPageStatus("failed"); }
      finally { reading = false; }
    };
    const unsub = onSnapshot(query(base, limit(20)), { includeMetadataChanges: true }, snap => {
      if (!current()) return;
      if (snap.metadata.fromCache && !initialized && navigator.onLine) {
        // A cached subset is not a safe cursor. Wait for a confirmed boundary.
        return;
      }
      if (!initialized || snap.docChanges().length) {
        apply(snap.docs.map(d => ({ ...d.data(), id: d.id, sourceType: "dream" })));
      }
      if (!initialized || (!last && snap.size === 20)) {
        last = snap.docs.at(-1);
        setPageStatus(snap.size === 20 ? "more" : "done");
        initialized = true;
      }
      setDreamHistoryUid(uid);
    }, () => { if (current()) setPageStatus("failed"); });
    return () => { controller.abort(); unsub(); };
  }, [uid, tab, reloadPage]);

  useEffect(() => {
    const node = pageEnd.current;
    if (!node || !uid || journalKey !== uid + ":" + tab || pageStatus !== "more") return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) nextPage.current();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [uid, tab, pageStatus, journalKey]);

  useEffect(() => {
    if (!uid) {
      setBilling(null);
      setBillingLoading(false);
      return;
    }

    setBillingLoading(true);
    const userRef = doc(firestore, "users", uid);
    const unsub = onSnapshot(
      userRef,
      (snap) => {
        setBilling(snap.exists() ? (snap.data() as UserBillingFields) : {});
        setBillingLoading(false);
      },
      (err) => {
        console.error("billing snapshot error:", err);
        setBilling(null);
        setBillingLoading(false);
      }
    );

    return () => unsub();
  }, [uid]);

  useEffect(() => {
    const root = document.documentElement;
    if (open) root.classList.add("modal-open");
    else root.classList.remove("modal-open");
    return () => root.classList.remove("modal-open");
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      stopRecording();
      setSaving(false);
      setUsedVoice(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    if (saving) return;
    setOpen(false);
  }

  async function extractRootsForItem(itemId: string, type: ContentType, opts: { auto?: boolean } = {}) {
    const u = auth.currentUser;
    if (!u) return;

    const uid2 = u.uid;
    if (!uid2) return;
    if (rootsBusyId || deletingId || sharingId) return;

    const list = type === "dream" ? dreams : stories;
    let item = list.find((d) => d.id === itemId) as any;
    if (!item) {
      const snap = await getDoc(doc(firestore, "users", uid2, getCollectionNameByType(type), itemId));
      if (!snap.exists()) return;
      item = { id: itemId, ...(snap.data() as any) };
    }

    const t = String(item?.text ?? "").trim();
    if (!t) return;

    const hasRoots =
      (Array.isArray(item?.roots) && item.roots.length > 0) ||
      (Array.isArray(item?.rootsEn) && item.rootsEn.length > 0);

    const hasVisuals =
      (Array.isArray(item?.emojis) && item.emojis.length > 0) ||
      (Array.isArray(item?.iconsEn) && item.iconsEn.length > 0);

    if (hasRoots && hasVisuals) return;

    setError(null);
    setRootsBusyId(itemId);

    try {
      const idToken = await u.getIdToken();
      const res = await fetch("/api/dreams/rootwords", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: t, idToken }),
      });

      const data2 = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data2?.code === "SUBSCRIPTION_REQUIRED" || data2?.code === "DAILY_LIMIT" || res.status === 402) {
          throw new Error(data2?.code === "DAILY_LIMIT" ? "DAILY_LIMIT" : "SUBSCRIPTION_REQUIRED");
        }
        throw new Error(data2?.error ?? "API failed");
      }

      const rootsArr = Array.isArray(data2?.roots) ? data2.roots : [];
      const rootsEnArr = Array.isArray(data2?.rootsEn) ? data2.rootsEn : rootsArr;

      const counts = desiredCountsFromText(t);
      const rootsMajor = rootsArr.slice(0, counts.roots);
      const rootsEnMajor = rootsEnArr.slice(0, counts.roots);

      if (!rootsMajor.length || !rootsEnMajor.length) {
        throw new Error(uiCopy.noRootsFound);
      }

      const normalizedEn = normalizeForIconsEn(rootsEnMajor.join(" "));
      const iconsEnRaw = pickDreamIconsEn(normalizedEn, counts.icons) as DreamIconKey[];
      const iconsEn = filterIconsEn(iconsEnRaw, counts.icons);

      // Server-side AI pick (validated against emoji-mart) wins; the per-root
      // emoji-mart lookup stays as the fallback when the pick is missing/short.
      let emojis: DreamEmoji[];
      if (hasEnoughDreamEmojis(data2?.emojis)) {
        emojis = data2.emojis
          .map((e: DreamEmojiEntry) => ({ native: e.native, id: e.id, name: e.name }))
          .slice(0, Math.max(counts.emojis, 2));
      } else {
        const picked = await Promise.all(
          rootsEnMajor.map((r: string) => pickEmojiForOneRoot_AI(normalizeRootForEmojiLive(r, "en"), "en"))
        );
        emojis = (picked.filter(Boolean) as DreamEmoji[]).slice(0, counts.emojis);
      }

      await updateDoc(doc(firestore, "users", uid2, getCollectionNameByType(type), itemId), {
        roots: rootsMajor,
        rootsEn: rootsEnMajor,
        rootsLang: data2?.lang ?? null,
        rootsTop: [],
        iconsEn,
        emojis,
        rootsUpdatedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      try {
        if (type !== "journal") {
          await ingestDreamForMap({
            uid: uid2,
            dreamId: itemId,
            sourceType: type,
          });
        }
      } catch (e) {
        console.warn("map ingest failed", e);
      }

      const apply = (x: Dream) =>
        x.id === itemId
          ? {
              ...x,
              roots: rootsMajor,
              rootsEn: rootsEnMajor,
              rootsLang: data2?.lang ?? null,
              rootsTop: [],
              iconsEn,
              emojis,
            }
          : x;

      if (type === "dream") setDreams((prev) => prev.map(apply));
      else setStories((prev) => prev.map(apply));
    } catch (e: any) {
      if (e?.message === "SUBSCRIPTION_REQUIRED" || e?.message === "DAILY_LIMIT") {
        // Automatic top-up after a homepage import: never bounce the user to
        // /app/upgrade for something they did not ask for.
        if (opts.auto) return;
        setError(e.message === "DAILY_LIMIT" ? dailyLimitCopy : subscriptionRequiredCopy);
        router.push(localePath("/app/upgrade", locale));
      } else {
        setError(e?.message ?? uiCopy.extractRootsFailed);
      }
    } finally {
      setRootsBusyId(null);
    }
  }

  const saveRef = useRef<() => Promise<void>>(async () => {});
  const analyzeRef = useRef<(id: string, opts?: { lens?: DreamLens; attemptId?: string }) => Promise<void>>(async () => {});
  const freshDreamText = useRef(new Map<string, string>());
  const seededDreams = useRef(new Map<string, Dream>());
  const autoSharedIds = useRef(new Set<string>());
  const [composerAnalyzing, setComposerAnalyzing] = useState(false);
  const [shareToFeed, setShareToFeed] = useState(true);

  async function save(): Promise<string | null> {
    const v = text.trim();
    const type: ContentType = tab === "STORIES" ? "story" : tab === "JOURNAL" ? "journal" : "dream";
    const journal = type === "journal";
    if (journal ? isTextTooLong(v, JOURNAL_LIMITS) : isDreamTooLong(v)) {
      setError(formatMessage(t.app.dreamTooLong, { n: journal ? JOURNAL_MAX_WORDS : DREAM_MAX_WORDS }));
      return null;
    }

    if (!v || saving) return null;

    setError(null);

    const u = auth.currentUser;
    if (!u) return null;
    // Saving: subscribers unlimited; others 5 a day per network, then one
    // rewarded ad per save — enforced on the server (consumeSaveAccess).

    const now = new Date();
    const source = usedVoice || recording ? ("voice" as const) : ("manual" as const);

    setSaving(true);
    try {
      // The server takes the slot, writes the item and then fills in roots,
      // emojis, icons and the city by itself (also for the free first save).
      // The new item and its visuals arrive through the onSnapshot listener.
      const idToken = await u.getIdToken();
      const res = await fetch("/api/dreams/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idToken,
          text: v,
          type,
          source,
          dateKey: toDateKeyLocal(now),
          timeKey: toTimeKeyLocal(now),
          tzOffsetMin: now.getTimezoneOffset(),
        }),
      });
      const saved = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (saved?.code === "SAVE_IP_LIMIT") throw new Error("SAVE_IP_LIMIT");
        if (saved?.code === "TOO_LONG") throw new Error(formatMessage(t.app.dreamTooLong, { n: journal ? JOURNAL_MAX_WORDS : DREAM_MAX_WORDS }));
        throw new Error(saved?.error ?? `Failed to save ${type}.`);
      }

      trackEvent("journal_entry_saved", {
        content_type: type,
        input_method: source,
        word_count: countWords(v),
      });

      setOpen(false);
      setSaving(false);
      setText("");
      setUsedVoice(false);
      if (!saved?.id) return null;
      const id = String(saved.id);
      adjustCount(type === "journal" ? "JOURNAL" : type === "story" ? "STORIES" : "DREAMS", 1);
      if (type !== "journal") freshDreamText.current.set(id, v);
      const seeded: Dream = {
        id,
        platform: "web",
        text: v,
        createdAtMs: now.getTime(),
        dateKey: toDateKeyLocal(now),
        timeKey: toTimeKeyLocal(now),
        source,
        wordCount: countWords(v),
        charCount: v.length,
        shared: false,
        sourceType: type,
      };
      if (type !== "journal") seededDreams.current.set(id, seeded);
      if (type === "dream") setDreams((prev) => prev.some((item) => item.id === id) ? prev : [seeded, ...prev]);
      else setStories((prev) => prev.some((item) => item.id === id) ? prev : [seeded, ...prev]);
      return type === "journal" ? null : id;
    } catch (e: any) {
      if (e?.message === "SAVE_IP_LIMIT") {
        // Keep the exact draft through the Offerwall navigation.
        setSaving(false);
        setAdUnlockPending({
          kind: "save",
          draft: {
            text: v,
            tab: tab === "STORIES" ? "STORIES" : tab === "JOURNAL" ? "JOURNAL" : "DREAMS",
            usedVoice,
          },
        });
        openPaywall({ kind: "save", source: "diary_save", retry: () => void saveRef.current() });
        return null;
      }
      setError(e?.message ?? `Failed to save ${type}.`);
      setSaving(false);
      return null;
    }
  }

  async function shareItem(itemId: string, type: ContentType, opts?: { stay?: boolean }) {
    const u = auth.currentUser;
    if (!u) return;

    const uid2 = u.uid;
    if (!uid2) return;
    if (sharingId || deletingId) return;

    setError(null);
    setSharingId(itemId);

    if (type === "journal") {
      setSharingId(null);
      return;
    }

    const list = type === "dream" ? dreams : stories;
    const item = list.find((x) => x.id === itemId) ?? seededDreams.current.get(itemId);
    if (!item) {
      setError(`${getDisplayPrefix(type)} not found in local state.`);
      setSharingId(null);
      return;
    }

    const optimistic = (d: Dream) => (d.id === itemId ? { ...d, shared: true, sharedAtMs: Date.now() } : d);
    if (type === "dream") setDreams((prev) => prev.map(optimistic));
    else setStories((prev) => prev.map(optimistic));

    try {
      const sharedBefore = await countMySharedDreams(uid2);
      if (sharedBefore === null || auth.currentUser?.uid !== uid2) {
        throw new Error(t.shareBadges.failed);
      }
      const nowMs = Date.now();

      await updateDoc(doc(firestore, "users", uid2, getCollectionNameByType(type), itemId), {
        shared: true,
        sharedAtMs: nowMs,
        sharedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const sharedId = getSharedDocId(uid2, type, itemId);

      await setDoc(doc(firestore, "shared_dreams", sharedId), {
        ownerUid: uid2,
        ownerDreamId: type === "dream" ? itemId : null,
        ownerStoryId: type === "story" ? itemId : null,
        sourceType: type,

        // Anonymous: no email, name or initials in the public doc (every field is
        // world-readable). The feed shows the creature level instead.
        authorName: null,
        authorEmail: null,
        authorInitials: null,
        shareBadge: shareBadgeFor(sharedBefore + 1).id,

        title: item.title ?? "",
        text: item.text ?? "",

        dateKey: item.dateKey ?? null,
        timeKey: item.timeKey ?? null,
        createdAtMs: item.createdAtMs ?? null,

        wordCount: item.wordCount ?? null,
        charCount: item.charCount ?? null,
        langGuess: (item as any).langGuess ?? null,
        source: item.source === "voice" ? "voice" : "manual",
        ...(item.platform ? { platform: item.platform } : {}),

        iconsEn: (item as any).iconsEn ?? [],
        emojis: (item as any).emojis ?? [],

        sharedAtMs: nowMs,
        sharedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),

        deleted: false,
        ...publicAnalysisFields(item.analysisText),

        reactions: { heart: 0, like: 0, star: 0 },

        ...((item as any).cityId
          ? {
              cityId: (item as any).cityId,
              city: (item as any).city ?? null,
              country: (item as any).country ?? null,
              admin1: (item as any).admin1 ?? null,
              citySource: (item as any).citySource ?? "ip",
            }
          : {}),
      });

      // Saving enriches the private entry in the background. If it finished
      // while this share was being created, carry its new visuals into the feed.
      if (!(item as any).emojis?.length || !(item as any).iconsEn?.length) {
        try {
          const latest = (await getDoc(doc(firestore, "users", uid2, getCollectionNameByType(type), itemId))).data();
          const visualPatch: { emojis?: DreamEmoji[]; iconsEn?: string[] } = {};
          if (!(item as any).emojis?.length && Array.isArray(latest?.emojis) && latest.emojis.some((e: DreamEmoji) => e?.native)) {
            visualPatch.emojis = latest.emojis;
          }
          if (!(item as any).iconsEn?.length && Array.isArray(latest?.iconsEn) && latest.iconsEn.length) {
            visualPatch.iconsEn = latest.iconsEn;
          }
          if (Object.keys(visualPatch).length) {
            await updateDoc(doc(firestore, "shared_dreams", sharedId), visualPatch);
          }
        } catch (error) {
          console.warn("shared dream visuals sync failed", error);
        }
      }

      // Detect + store the dream's language for the feed (one tiny model call, no credits).
      requestSharedDreamLang(u, sharedId);

      // Bing/Yandex: ping IndexNow about the new public page /dream/<id>
      // (fire-and-forget; Google finds it through the sitemap).
      void fetch("/api/dreams/ping-indexnow", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dreamId: sharedId }),
      }).catch(() => {});

      if (Array.isArray((item as any).emojis) && (item as any).emojis.some((em: { native?: string }) => em?.native)) {
        try {
          await ingestDreamForMap({
            uid: uid2,
            dreamId: itemId,
            sourceType: type,
          });
        } catch (e) {
          console.warn("map ingest failed", e);
        }
      }

      trackEvent("share", {
        method: "dreamly_feed",
        content_type: type,
      });

      adjustCount("SHARED", 1);
      const up = shareBadgeLevelUp(sharedBefore, sharedBefore + 1);
      if (up) setLevelUp(up);
      if (opts?.stay) autoSharedIds.current.add(itemId);
      else setTab("SHARED");
    } catch (e: any) {
      const rollback = (d: Dream) => (d.id === itemId ? { ...d, shared: false } : d);
      if (type === "dream") setDreams((prev) => prev.map(rollback));
      else setStories((prev) => prev.map(rollback));
      setError(e?.message ?? `Failed to share ${type}.`);
    } finally {
      setSharingId(null);
    }
  }

  async function analyzeDream(dreamId: string, opts: { lens?: DreamLens; attemptId?: string } = {}) {
    const analysisLens = opts.lens ?? lens;
    const u = auth.currentUser;
    if (!u) return;

    const uid2 = u.uid;
    if (!uid2) return;
    if (analysisBusyId || deletingId || sharingId || rootsBusyId) return;

    const dream = dreams.find((d) => d.id === dreamId);
    const t = (freshDreamText.current.get(dreamId) ?? dream?.text ?? "").trim();
    if (!t) return;

    if ((dream?.analysisText ?? "").trim()) {
      freshDreamText.current.delete(dreamId);
      openAnalysis(dreamId);
      return;
    }

    if (hasPaidAccess(billing) && remainingDreamsToday(billing) < 1) {
      setError(dailyLimitCopy);
      return;
    }

    setError(null);
    setAnalysisBusyId(dreamId);

    let requestAttemptId = opts.attemptId ?? dream?.analysisAttemptId;
    let requestToken: string | undefined;
    let requestRejected = false;
    try {
      const idToken = await u.getIdToken();
      requestToken = idToken;
      const res = await fetch("/api/dreams/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: t,
          source: "journal",
          attemptId: requestAttemptId,
          dreamId,
          lang: locale !== "en" ? locale : ((dream as any)?.langGuess ?? guessLang(t)),
          lens: analysisLens,
          // The escape must be exactly this dream's icons, not a fresh pick.
          ...(Array.isArray((dream as any)?.emojis) && (dream as any).emojis.length
            ? { escapeEmojis: ((dream as any).emojis as Array<{ native?: string }>).map((e) => ({ native: e?.native })) }
            : {}),
          idToken,
        }),
      });

      requestRejected = !res.ok;
      requestAttemptId = res.headers.get("X-Dreamly-Attempt") ?? requestAttemptId;
      const data2 = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data2?.code === "DAILY_LIMIT") {
          throw new Error("DAILY_LIMIT");
        }
        if (analysisRequiresAd(data2?.code, res.status)) {
          const journalPath = localePath("/app/dreams", locale);
          if (uid2 === auth.currentUser?.uid && journalPath === window.location.pathname.replace(/\/$/, "")) {
            openAnalysisAd(journalPath, { dreamId, attemptId: requestAttemptId, analysisLens });
          }
          return;
        }
        if (data2?.code === "AUTH_REQUIRED" || res.status === 401) {
          throw new Error(uiCopy.signInRequired);
        }
        throw new Error(dreamAnalysisErrorMessage(data2?.code, locale) ?? data2?.error ?? uiCopy.analyzeApiFailed);
      }

      const analysisText = String(data2?.analysis ?? "").trim();
      if (!analysisText) throw new Error(uiCopy.emptyAnalysis);

      const nowMs = Date.now();

      await updateDoc(doc(firestore, "users", uid2, "dreams", dreamId), {
        analysisText,
        ...(typeof data2.analysisLang === "string" ? { analysisLang: data2.analysisLang } : {}),
        ...(requestAttemptId ? { analysisAttemptId: requestAttemptId } : {}),
        yourfitPromo: data2.yourfitPromo === true,
        analysisAtMs: nowMs,
        analysisModel: data2?.model ?? null,
        analysisLens: data2?.lens ?? analysisLens,
        updatedAt: serverTimestamp(),
      });

      freshDreamText.current.delete(dreamId);
      markFreshMoonAnalysis(res.headers.get("X-Dreamly-Attempt") ?? undefined);
      setDreams((prev) => {
        const row = {
          analysisText,
          analysisLang: typeof data2.analysisLang === "string" ? data2.analysisLang : undefined,
          analysisAttemptId: requestAttemptId,
          yourfitPromo: data2.yourfitPromo === true,
          analysisAtMs: nowMs,
          analysisModel: data2?.model ?? undefined,
          analysisLens: data2?.lens ?? analysisLens,
        };
        if (!prev.some((item) => item.id === dreamId)) {
          return [{ id: dreamId, text: t, shared: autoSharedIds.current.has(dreamId), sourceType: "dream" as const, ...row }, ...prev];
        }
        return prev.map((item) => item.id === dreamId ? { ...item, ...row } : item);
      });

      if (dream?.shared || autoSharedIds.current.has(dreamId)) {
        autoSharedIds.current.delete(dreamId);
        await updateDoc(doc(firestore, "shared_dreams", getSharedDocId(uid2, "dream", dreamId)), {
          ...publicAnalysisFields(analysisText),
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }

      if (data2.yourfitPromo === true) {
        let firstReady = true;
        try {
          const key = `dreamly:yourfit-ready:${requestAttemptId ?? dreamId}`;
          firstReady = !localStorage.getItem(key);
          localStorage.setItem(key, "1");
        } catch { /* Metrics never block the result. */ }
        if (firstReady) trackEvent("yourfit_analysis_ready", { campaign: "first_analysis_no_ad", placement: "account_dream_result", language: locale });
      }
      trackEvent("dream_analysis_completed", {
        input_language: (dream as any)?.langGuess ?? guessLang(t),
        word_count: countWords(t),
        credits_used: 0,
        lens: analysisLens,
      });
      // Dream Kingdoms: daily free/plan grant or a grant for every ad-paid analysis.
      if (Number(data2?.escape?.granted ?? 0) > 0) {
        const fromApi = Array.isArray(data2?.emojis)
          ? (data2.emojis as Array<{ native?: string }>).map((e) => (typeof e?.native === "string" ? e.native : "")).filter(Boolean)
          : [];
        const fromItem = Array.isArray((dream as any)?.emojis)
          ? ((dream as any).emojis as Array<{ native?: string }>).map((e) => (typeof e?.native === "string" ? e.native : "")).filter(Boolean)
          : [];
        // The dream's own icons first — they are what escaped (see escapeEmojis above).
        const natives = Array.isArray(data2.escape.grantedEmojis)
          ? data2.escape.grantedEmojis
          : (fromItem.length ? fromItem : fromApi).slice(0, Number(data2.escape.granted));
        if (natives.length) {
          const waiting = Array.isArray(data2.escape.emojis) ? data2.escape.emojis : natives;
          writeEscapePending({ emojis: waiting, latestEmojis: natives, at: Date.now(), key: t });
          setEscapedFor({ id: dreamId, emojis: natives, copy: normalizeEscapeNoteCopy(data2.escapeNote) });
        }
      }
      openAnalysis(dreamId);
    } catch (e: any) {
      if (requestAttemptId && !requestRejected) reportAnalysisAttempt("analysis_client_failed", undefined, requestAttemptId, requestToken);
      if (e?.message === "DAILY_LIMIT") {
        setError(dailyLimitCopy);
      } else {
        setError(e?.message ?? uiCopy.analyzeDreamFailed);
      }
    } finally {
      setAnalysisBusyId(null);
    }
  }

  analyzeRef.current = analyzeDream;

  async function submitComposer() {
    if (tab === "JOURNAL") {
      await save();
      return;
    }
    if (tab === "STORIES") {
      const id = await save();
      if (id && shareToFeed) await shareItem(id, "story", { stay: true });
      return;
    }
    setComposerAnalyzing(true);
    try {
      const id = await save();
      if (id && shareToFeed) await shareItem(id, "dream", { stay: true });
      if (id) await analyzeDream(id);
    } finally {
      setComposerAnalyzing(false);
    }
  }

  saveRef.current = submitComposer;

  useEffect(() => {
    if (!uid || !resumeAdSave) return;
    setResumeAdSave(false);
    void saveRef.current();
  }, [resumeAdSave, uid]);

  // A reward can return to an older dream outside the live page.
  useEffect(() => {
    if (!uid || tab !== "DREAMS" || dreamHistoryUid !== uid) return;
    const id = resumeAnalysis?.id ?? peekAdUnlockPending("analysis")?.dreamId;
    if (!id || id.includes("/") || dreams.some(d => d.id === id)) return;
    let cancelled = false;
    void getDoc(doc(firestore, "users", uid, "dreams", id)).then(snapshot => {
      if (cancelled || auth.currentUser?.uid !== uid || !snapshot.exists() || snapshot.get("deleted")) return;
      setDreams(old => old.some(row => row.id === id) ? old : [...old, { ...snapshot.data(), id, sourceType: "dream" }]);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [uid, tab, dreamHistoryUid, resumeAnalysis, dreams]);

  useEffect(() => {
    if (!uid || billingLoading) return;
    const resumeAd = () => {
      const pending = peekAdUnlockPending("analysis");
      if (!pending?.dreamId || auth.currentUser?.uid !== uid) return;
      const dream = dreams.find((item) => item.id === pending.dreamId);
      if (!dream) return;
      if (!pending.ready) {
        if (!dream.deleted && !dream.analysisText?.trim() && !analysisBusyId &&
            !resumeAnalysis && takeUnconfirmedOfferwallNotice({ dreamId: dream.id }, document.cookie)) {
          setIncompleteAd({ uid, dreamId: dream.id });
        }
        return;
      }
      if (!takeAdUnlockPending("analysis")) return;
      setIncompleteAd(null);
      // A previous queued run may have opened the paywall for this same dream.
      resumedAnalyses.current.delete(`${uid}:${pending.dreamId}`);
      setResumeAnalysis({ id: pending.dreamId, lens: pending.analysisLens, attemptId: pending.attemptId });
    };
    resumeAd();
    window.addEventListener("pageshow", resumeAd);
    const poll = window.setInterval(resumeAd, 1000);
    return () => { window.removeEventListener("pageshow", resumeAd); window.clearInterval(poll); };
  }, [uid, billingLoading, dreams, analysisBusyId, resumeAnalysis]);

  useEffect(() => {
    if (!resumeAnalysis || billingLoading || analysisBusyId || deletingId || sharingId || rootsBusyId) return;
    if (!dreams.some((dream) => dream.id === resumeAnalysis.id)) return;
    const key = `${uid}:${resumeAnalysis.id}`;
    if (resumedAnalyses.current.has(key)) return;
    resumedAnalyses.current.add(key);
    setResumeAnalysis(null);
    void analyzeRef.current(resumeAnalysis.id, resumeAnalysis);
  }, [uid, resumeAnalysis, billingLoading, dreams, analysisBusyId, deletingId, sharingId, rootsBusyId]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user || user.uid !== uid) return;
    for (const dream of dreams) {
      const key = `${user.uid}:${dream.id}`;
      if (dream.deleted || !needsImportedVisualRepair(dream) || repairedRoots.current.has(key)) continue;
      repairedRoots.current.add(key);
      void user.getIdToken().then((idToken) => fetch("/api/dreams/fill-roots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken, dreamId: dream.id }),
      })).catch(() => {});
    }
  }, [uid, dreams]);

  async function deleteItem(itemId: string, type: ContentType) {
    const u = auth.currentUser;
    if (!u) return;

    const uid2 = u.uid;
    if (!uid2) return;
    if (deletingId || sharingId) return;

    setError(null);
    setDeletingId(itemId);

    const optimistic = (d: Dream) => (d.id === itemId ? { ...d, deleted: true } : d);
    if (type === "dream") setDreams((prev) => prev.map(optimistic));
    else setStories((prev) => prev.map(optimistic));

    try {
      const nowMs = Date.now();

      await updateDoc(doc(firestore, "users", uid2, getCollectionNameByType(type), itemId), {
        deleted: true,
        deletedAtMs: nowMs,
        deletedBy: "user",
        deletedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const sharedId = getSharedDocId(uid2, type, itemId);
      // The public copy loses everything that is the dream itself (text,
      // title, author) and drops out of the feed. Emojis / iconsEn / city stay:
      // they don't identify the user and keep feeding the map and symbol stats.
      // The full dream stays in users/{uid}/... (soft delete) for the admin.
      await updateDoc(doc(firestore, "shared_dreams", sharedId), {
        deleted: true,
        deletedAtMs: nowMs,
        deletedBy: "user",
        title: "",
        text: "",
        wordCount: null,
        charCount: null,
        authorName: null,
        authorEmail: null,
        analysisText: "",
        analysisHasMore: false,
        analysisIsPreview: true,
        updatedAt: serverTimestamp(),
      }).catch(() => {});
      adjustCount(type === "dream" ? "DREAMS" : type === "story" ? "STORIES" : "JOURNAL", -1);
      if ((type === "dream" ? dreams : stories).find(row => row.id === itemId)?.shared) adjustCount("SHARED", -1);
    } catch (e: any) {
      const rollback = (d: Dream) => (d.id === itemId ? { ...d, deleted: false } : d);
      if (type === "dream") setDreams((prev) => prev.map(rollback));
      else setStories((prev) => prev.map(rollback));
      setError(e?.message ?? `Failed to delete ${type}.`);
    } finally {
      setDeletingId(null);
    }
  }

  function normalizeRootForEmojiLive(root: string, lang?: string) {
    const s = (root ?? "").trim();
    if (!s) return "";
    const lower = s.toLowerCase().trim();

    const hints = hintsRef.current || {};
    const mapped = hints[lower];
    if (mapped) return mapped;

    return textForIconPicker(s, lang);
  }

  function filterIconsEn(keys: DreamIconKey[], max: number) {
    const out: DreamIconKey[] = [];
    for (const k of keys) {
      const icon = (DREAM_ICONS_EN as any)?.[k];
      const glyph = icon?.emoji ?? icon?.native;
      if (!glyph && !icon?.Icon) continue;
      out.push(k);
      if (out.length >= max) break;
    }
    return out;
  }

  const canAccess = hasPaidAccess(billing);
  const canSave = useMemo(
    () => !!text.trim() && !saving,
    [text, saving, canAccess, billing]
  );

  const aliveDreams = useMemo(
    () => dreams.filter((d) => (d as any).deleted !== true).map((d) => ({ ...d, sourceType: "dream" as const })),
    [dreams]
  );
  const aliveStories = useMemo(
    () =>
      stories
        .filter((d) => (d as any).deleted !== true && (d.sourceType ?? "story") !== "journal")
        .map((d) => ({ ...d, sourceType: "story" as const })),
    [stories]
  );
  const aliveJournal = useMemo(
    () =>
      stories
        .filter((d) => (d as any).deleted !== true && d.sourceType === "journal")
        .map((d) => ({ ...d, sourceType: "journal" as const })),
    [stories]
  );
  const sharedItems = useMemo(
    () => [...aliveDreams, ...aliveStories].filter((d) => d.shared === true),
    [aliveDreams, aliveStories]
  );
  const visibleItems = journalKey !== uid + ":" + tab ? [] :
    tab === "SHARED" ? sharedItems : tab === "STORIES" ? aliveStories : tab === "JOURNAL" ? aliveJournal : aliveDreams;

  useEffect(() => {
    if (!uid) return;
    if (tab !== "SHARED" || journalKey !== uid + ":" + tab) return;

    let cancelled = false;

    (async () => {
      const shared = sharedItems.filter(row => !publicReactions[row.id]);

      const pairs = await Promise.all(
        shared.map(async (d) => {
          const sourceType = d.sourceType ?? "dream";
          const sharedId = getSharedDocId(uid, sourceType, d.id);
          const snap = await getDoc(doc(firestore, "shared_dreams", sharedId));
          const data2 = snap.exists() ? (snap.data() as any) : {};
          const r = data2.reactions ?? {};
          return [
            d.id,
            {
              heart: Number(r.heart ?? 0),
              like: Number(r.like ?? 0),
              star: Number(r.star ?? 0),
            },
          ] as const;
        })
      );

      if (cancelled) return;

      const map: Record<string, { heart: number; like: number; star: number }> = {};
      for (const [itemId, r] of pairs) map[itemId] = r;

      setPublicReactions(old => ({ ...old, ...map }));
    })().catch((e) => console.error(e));

    return () => {
      cancelled = true;
    };
  }, [uid, tab, sharedItems, journalKey]);

  if (!uid) {
    return <GuestDreamJournal />;
  }

  return (
    <main className="relative min-h-screen px-5 sm:px-6 pt-4 pb-8 sm:pt-5 sm:pb-10 max-w-3xl mx-auto">
      <DreamAnalysisProgress active={analysisBusyId !== null} />
      {incompleteAd?.uid === uid && !analysisBusyId &&
        dreams.some((dream) => dream.id === incompleteAd.dreamId && !dream.deleted && !dream.analysisText?.trim()) && (
          <AdIncompleteModal
            onClose={() => setIncompleteAd(null)}
            onRetry={() => {
              if (auth.currentUser?.uid === incompleteAd.uid) void analyzeRef.current(incompleteAd.dreamId);
            }}
          />
        )}
      <div>
      {/* Header */}
      <div>
        <h1 className="sr-only">Your Diary</h1>
        <DiaryTabs
          tab={tab}
          onTab={setTab}
          counts={journalCounts ?? { DREAMS: aliveDreams.length, STORIES: aliveStories.length, JOURNAL: aliveJournal.length, SHARED: sharedItems.length }}
          extra={canAccess ? (
            <button
              onClick={() => router.push(localePath("/app/upgrade", locale))}
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-[var(--muted)] transition hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)] sm:px-4"
              title={t.profile.subscribe}
            >
              {formatMessage(t.profile.remainingToday, { n: billingLoading ? "…" : remainingDreamsToday(billing) })}
            </button>
          ) : null}
        />

        {uid ? (() => {
          // Creature level from shared (not deleted) dreams — lib/shareBadges.ts
          const n = journalCounts?.SHARED ?? sharedItems.length;
          const badge = shareBadgeFor(n);
          const next = nextShareBadge(n);
          return (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-semibold text-[var(--text)]">
                {formatMessage(t.shareBadges.yourLevel, { badge: shareBadgeLabel(t, badge) })}
              </span>
              <span className="text-xs text-[var(--muted)]">
                {next
                  ? formatMessage(t.shareBadges.progress, {
                      n,
                      left: next.remaining,
                      next: shareBadgeLabel(t, next.badge),
                    })
                  : formatMessage(t.shareBadges.maxLevel, { n })}
              </span>
            </div>
          );
        })() : null}

        {levelUp ? (
          <div
            role="status"
            className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-purple-400/40 bg-purple-500/10 px-4 py-3 text-sm font-semibold text-[var(--text)]"
          >
            <span>
              <span className="mr-2 text-xl" aria-hidden>
                {levelUp.emoji}
              </span>
              {formatMessage(t.shareBadges.levelUp, { badge: shareBadgeLabel(t, levelUp) })}
            </span>
            <button
              type="button"
              onClick={() => setLevelUp(null)}
              className="text-[var(--muted)] hover:text-[var(--text)]"
              aria-label={uiCopy.close}
            >
              ×
            </button>
          </div>
        ) : null}

        <div className={tab === "JOURNAL" ? "mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch" : "mt-5"}>
          <DreamComposerForm
            className={tab === "JOURNAL" ? "min-w-0 flex-1" : ""}
          text={text}
          onTextChange={(raw) => {
            const nextText = tab === "JOURNAL" ? clampText(raw, JOURNAL_LIMITS) : clampDreamText(raw);
            setText(nextText);
            const nextLang = detectRecLangFromText(nextText);
            if (nextLang) setRecLang(nextLang);
          }}
          onSubmit={(event) => { event.preventDefault(); void submitComposer(); }}
          lens={lens} onLensChange={setLens}
          showLens={tab !== "STORIES" && tab !== "JOURNAL"} lensDisabled={!!analysisBusyId}
          placeholder={tab === "STORIES" ? t.app.writeStory : tab === "JOURNAL" ? t.app.writeJournal : dreamHistoryUid === uid && dreams.length === 0 ? firstDreamMessages[locale] : t.app.writeDream}
          maxChars={tab === "JOURNAL" ? JOURNAL_MAX_CHARS : MAX_DREAM_CHARS}
          maxWords={tab === "JOURNAL" ? JOURNAL_MAX_WORDS : undefined}
          showToday={tab === "JOURNAL"}
          busy={saving || (tab !== "STORIES" && tab !== "JOURNAL" && composerAnalyzing)} submitDisabled={!canSave}
          submitLabel={tab === "STORIES" || tab === "JOURNAL" ? t.app.save : analyzeDreamMessages[locale]}
          busyLabel={tab === "STORIES" || tab === "JOURNAL" ? t.app.saving : t.app.analyzing}
          share={tab === "JOURNAL" ? undefined : { checked: shareToFeed, onChange: setShareToFeed }}
          />
          {tab === "JOURNAL" ? (
            <DiaryCalendar
              markedDays={aliveJournal.map((item) => item.dateKey || (item.createdAtMs ? localDateKey(item.createdAtMs) : "")).filter(Boolean)}
            />
          ) : null}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-5 text-sm text-red-200 bg-red-600/15 border border-red-500/30 rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {/* List */}
      {!uid || (!visibleItems.length && pageStatus !== "done") ? null : visibleItems.length === 0 ? (
        <div className="mt-8 p-5 rounded-2xl bg-[var(--card)] text-[var(--muted)] border border-[var(--border)]">
          {tab === "JOURNAL" ? t.app.noJournal : tab === "SHARED" || tab === "STORIES" ? t.app.noStories : t.app.noDreams}
        </div>
      ) : (
        <div className="mt-8 space-y-3">
          {visibleItems.map((d, index) => {
            const isShared = d.shared === true;
            const isSharing = sharingId === d.id;
            const isDeleting = deletingId === d.id;
            const isRootsBusy = rootsBusyId === d.id;

            const hasRoots =
              (Array.isArray(d.roots) && d.roots.length > 0) ||
              (Array.isArray(d.rootsEn) && d.rootsEn.length > 0);

            const hasVisuals =
              (Array.isArray(d.emojis) && d.emojis.length > 0) ||
              (Array.isArray(d.iconsEn) && d.iconsEn.length > 0);

            const itemNum = Math.max(visibleItems.length, journalCounts?.[tab] ?? 0) - index;

            return (
              <div key={d.id} className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <div className="text-base font-semibold">{(d.sourceType === "journal" ? t.app.tabJournal : d.sourceType === "story" ? uiCopy.storyPrefix : uiCopy.dreamPrefix)} #{itemNum}</div>

                      {isRootsBusy && !(hasRoots && hasVisuals) && (
                        <span className="text-xs text-[var(--muted)]">Generating…</span>
                      )}

                      {Array.isArray(d.emojis) && d.emojis.length > 0 && (
                        <span className="inline-flex items-baseline gap-2 text-[18px] leading-none">
                          {d.emojis.slice(0, 7).map((em, i) => (
                            <span
                              key={`${d.id}:${em.native}:${i}`}
                              title={em.name || em.id || "emoji"}
                              className="cursor-help"
                            >
                              {em.native}
                            </span>
                          ))}
                        </span>
                      )}

                      {Array.isArray(d.iconsEn) && d.iconsEn.length > 0 && (
                        <DreamSymbolIcons keys={d.iconsEn} />
                      )}
                    </div>
                  </div>

                  {(d.sourceType ?? "dream") === "dream" && d.source !== "dreamer" && !(d.analysisText ?? "").trim() && (() => {
                    const isAnalyzing = analysisBusyId === d.id;
                    const pulse = !isAnalyzing && !isDeleting && !isSharing && !isRootsBusy;

                    return (
                      <button
                        onClick={() => analyzeDream(d.id)}
                        disabled={isDeleting || isSharing || isRootsBusy || isAnalyzing}
                        className={[
                          "dream-btn",
                          "dream-btn--neutral",
                          pulse ? "dream-btn--pulse" : "",
                          isAnalyzing ? "opacity-80 cursor-wait" : "",
                          isDeleting || isSharing || isRootsBusy ? "opacity-60 cursor-not-allowed" : "",
                        ].join(" ")}
                        title={t.app.analyze}
                      >
                        {isAnalyzing ? t.app.analyzing : t.app.analyze}
                      </button>
                    );
                  })()}
                </div>

                <div className="mt-2 text-[var(--text)] whitespace-pre-wrap break-words">{d.text}</div>
                {(d.sourceType ?? "dream") === "dream" && d.source !== "dreamer" && (d.analysisText ?? "").trim() ? (() => {
                  const full = cleanAnalysis(d.analysisText);
                  const view = analysisPreview(full);
                  if (expandedAnalysis.has(d.id)) {
                    return (
                      <AnalysisDisplay attemptId={d.analysisAttemptId} yourfitPromo={d.yourfitPromo} audience="account">
                        <div className="mt-3">
                          {escapedFor && escapedFor.id === d.id ? <EscapeNote emojis={escapedFor.emojis} copy={escapedFor.copy} dreamText={d.text} /> : null}
                          <span className="inline-flex items-center rounded-full border border-purple-400/50 bg-purple-500/15 px-2 py-0 text-xs font-semibold leading-5 text-purple-500">
                            {t.app.analysis}
                          </span>
                          <div dir="auto" className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-[var(--text)]">{full}</div>
                          <AnalysisActions dreamText={d.text ?? ""} language={d.analysisLang} onCompose={(selected) => { setTab(selected); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
                        </div>
                      </AnalysisDisplay>
                    );
                  }
                  return (
                    <AnalysisExcerpt
                      text={view.preview}
                      label={t.app.analysis}
                      more={view.hasMore ? t.dreamPage.more : undefined}
                      moreTitle={t.dreamPage.analysisMore}
                      onMore={() => openAnalysis(d.id)}
                    />
                  );
                })() : null}
                {d.source === "dreamer" && (d.summary || d.analysisText) ? (
                  <div className="mt-3 rounded-xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] px-3 py-2.5 text-sm text-[var(--muted)] whitespace-pre-wrap break-words">
                    {(d.summary || d.analysisText || "").trim()}
                  </div>
                ) : null}

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <div className="flex items-center gap-2">
                      {(d.sourceType ?? "dream") === "dream" && !!d.text?.trim() && (
                        <DreamImageButton key={`${uid}:${d.id}`} dreamId={d.id}
                          ready={d.dreamImageReady === true} disabled={isDeleting} />
                      )}
                      {(d.sourceType ?? "dream") !== "journal" && d.source !== "dreamer" ? (
                        <button
                          type="button"
                          onClick={() => shareItem(d.id, (d.sourceType ?? "dream") as ContentType)}
                          disabled={isShared || isSharing || isDeleting}
                          className={`dream-btn dream-btn--icon ${isShared ? "dream-btn--shared" : "dream-btn--neutral"} ${isSharing ? "cursor-wait opacity-70" : ""} ${isDeleting ? "cursor-not-allowed opacity-60" : ""}`}
                          aria-label={isShared ? t.app.shared : isSharing ? t.app.sharing : t.app.share}
                          title={isShared ? t.app.shared : isSharing ? t.app.sharing : t.app.share}
                        >
                          {isSharing ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : (
                            <span className="relative inline-flex">
                              <Share2 size={16} strokeWidth={1.8} aria-hidden />
                              {isShared ? <Check size={10} strokeWidth={3} className="absolute -bottom-1 -right-1 rounded-full bg-[var(--card)]" aria-hidden /> : null}
                            </span>
                          )}
                        </button>
                      ) : null}
                      {d.source === "dreamer" ? (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--muted)]"
                          title={uiCopy.quickSymbolTitle}
                        >
                          <MoonStar size={12} aria-hidden />
                          Quick
                        </span>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(t.app.deleteConfirm)) deleteItem(d.id, (d.sourceType ?? "dream") as ContentType);
                        }}
                        disabled={isDeleting || isSharing}
                        className={`dream-btn dream-btn--icon dream-btn--danger ${isDeleting ? "cursor-wait opacity-70" : ""} ${isSharing ? "cursor-not-allowed opacity-60" : ""}`}
                        aria-label={t.app.delete}
                        title={t.app.delete}
                      >
                        {isDeleting ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : <Trash2 size={16} strokeWidth={1.8} aria-hidden />}
                      </button>
                    </div>
                    <div className="ml-auto flex items-center gap-2 text-xs text-[var(--muted)]">
                      <span
                        className="opacity-70 inline-flex items-center"
                        title={
                          d.source === "dreamer"
                            ? uiCopy.quickSymbol
                            : d.source === "voice"
                              ? uiCopy.recorded
                              : "Typed"
                        }
                        aria-label={
                          d.source === "dreamer"
                            ? uiCopy.quickSymbol
                            : d.source === "voice"
                              ? uiCopy.recorded
                              : "Typed"
                        }
                      >
                        {d.source === "dreamer" ? (
                          <MoonStar size={14} strokeWidth={1.8} aria-hidden />
                        ) : d.source === "voice" ? (
                          <Mic size={14} strokeWidth={1.8} aria-hidden />
                        ) : (
                          <Keyboard size={14} strokeWidth={1.8} aria-hidden />
                        )}
                      </span>
                      {(() => {
                        const city = dreamCityLabel(d);
                        return (
                          <div className="opacity-70 inline-flex items-center gap-1.5 whitespace-nowrap">
                            <span>{(d.dateKey ?? "") + (d.timeKey ? ` ${d.timeKey}` : "")}</span>
                            {city ? (
                              <>
                                <span aria-hidden="true">·</span>
                                <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                                <span>{city}</span>
                              </>
                            ) : null}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                {tab === "SHARED" &&
                  (() => {
                    const r = publicReactions[d.id] ?? { heart: 0, like: 0, star: 0 };
                    const total = r.heart + r.like + r.star;
                    if (total === 0) return null;

                    return (
                      <div className="mt-3 text-xs text-[var(--muted)] flex gap-3 flex-wrap items-center">
                        {r.heart > 0 && <span>❤️ {r.heart}</span>}
                        {r.like > 0 && <span>👍 {r.like}</span>}
                        {r.star > 0 && <span>⭐ {r.star}</span>}
                      </div>
                    );
                  })()}
              </div>
            );
          })}
        </div>
      )}

      <div ref={pageEnd} className="h-2" />
      {pageStatus === "loading" && <LoaderCircle aria-hidden className="mx-auto my-3 animate-spin" />}
      {pageStatus === "failed" && <button className="dream-btn dream-btn--neutral" onClick={() => setReloadPage(n => n + 1)}>
        {{ en: "Retry", es: "Reintentar", pt: "Tentar novamente", de: "Erneut versuchen", ar: "إعادة المحاولة", ru: "Повторить", ja: "再試行", fr: "Réessayer", it: "Riprova" }[locale]}
      </button>}

      {/* Bottom sheet modal */}
      <div className={["fixed inset-0 z-50 transition", open ? "pointer-events-auto" : "pointer-events-none"].join(" ")}>
        <div
          onClick={close}
          className={["absolute inset-0 transition-opacity", open ? "opacity-100" : "opacity-0", "bg-black/40"].join(" ")}
        />

        <div
          className={[
            "absolute left-0 right-0 bottom-0",
            "mx-auto w-full max-w-3xl",
            "transition-transform duration-300 ease-out",
            open ? "translate-y-0" : "translate-y-full",
          ].join(" ")}
        >
          <div
            className="rounded-t-3xl border border-[var(--border)] bg-[var(--bg)] shadow-2xl"
            style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))" }}
          >
            <div className="flex justify-center pt-3">
              <div className="h-1.5 w-12 rounded-full bg-[color-mix(in_srgb,var(--text)_18%,transparent)]" />
            </div>

            <div className="px-5 sm:px-6 pt-4 pb-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{composerType === "story" ? uiCopy.newStory : uiCopy.newDream}</h2>

                <button
                  onClick={close}
                  disabled={saving}
                  className={["dream-btn", "dream-btn--neutral", saving ? "opacity-60 cursor-not-allowed" : ""].join(" ")}
                >
                  {uiCopy.close}</button>
              </div>

              <div className="mt-4">
               <textarea
  ref={inputRef}
  value={text}
  onChange={(e) => {
    const raw = e.target.value ?? "";
    const v = clampDreamText(raw);

    setText(v);

    const next = detectRecLangFromText(v, defaultRecLang);
    if (next) setRecLang(next);
  }}
  maxLength={MAX_DREAM_CHARS}
  placeholder={
    composerType === "story"
      ? uiCopy.storyPlaceholder
      : uiCopy.dreamPlaceholder
  }
  rows={5}
  disabled={saving}
  className="w-full resize-none rounded-2xl p-4
             bg-[var(--card)] text-[var(--text)]
             border border-[var(--border)] outline-none
             focus:border-[color-mix(in_srgb,var(--text)_22%,var(--border))]
             disabled:opacity-60"
/>

<div className="mt-2 flex items-center justify-between text-xs text-[var(--muted)]">
  <span />
  <DreamWordCounter text={text} fullClassName="text-red-400" />
</div>
              </div>

              {recInterim ? (
                <div className="mt-2 text-xs text-[var(--muted)]">
                  <span className="opacity-70">{uiCopy.listening}</span> <span className="italic">{recInterim}</span>
                </div>
              ) : null}

              {recErr ? (
                <div className="mt-2 text-xs text-red-200 bg-red-600/15 border border-red-500/30 rounded-xl px-3 py-2">
                  {recErr}
                </div>
              ) : null}

              <div className="mt-5 flex items-center justify-between gap-3 flex-wrap">
                {!recSupported ? (
                  <button
                    onClick={() => setRecErr(uiCopy.iphoneDictationTip)}
                    className={["dream-btn", "dream-btn--neutral"].join(" ")}
                    type="button"
                  >
                    {uiCopy.recNotSupportedBtn}</button>
                ) : recStatus === "listening" ? (
                  <div className="flex gap-2 flex-wrap">
                    <button onClick={pauseRecording} className={["dream-btn", "dream-btn--neutral"].join(" ")} type="button">
                      {uiCopy.pause}</button>
                    <button onClick={stopRecording} className={["dream-btn", "dream-btn--danger"].join(" ")} type="button">
                      {uiCopy.stop}</button>
                  </div>
                ) : recStatus === "paused" ? (
                  <div className="flex gap-2 flex-wrap">
                    <button onClick={resumeRecording} className={["dream-btn", "dream-btn--recording"].join(" ")} type="button">
                      {uiCopy.resume}</button>
                    <button onClick={stopRecording} className={["dream-btn", "dream-btn--danger"].join(" ")} type="button">
                      {uiCopy.stop}</button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      isStartingFreshRef.current = true;
                      startRecording();
                    }}
                    disabled={saving}
                    className={["dream-btn", "dream-btn--recording", saving ? "opacity-60 cursor-not-allowed" : ""].join(" ")}
                    type="button"
                  >
                    {uiCopy.start}</button>
                )}

                <div className="flex gap-2 flex-wrap justify-end">
                  <button
                    onClick={close}
                    disabled={saving}
                    className={["dream-btn", "dream-btn--neutral", saving ? "opacity-60 cursor-not-allowed" : ""].join(" ")}
                  >
                    {uiCopy.cancel}</button>

                  <button
                    onClick={() => void submitComposer()}
                    disabled={!canSave}
                    className={["dream-primary-btn", !canSave ? "opacity-60 cursor-not-allowed" : ""].join(" ")}
                  >
                    {saving || composerAnalyzing
                      ? (composerType === "story" ? t.app.saving : t.app.analyzing)
                      : composerType === "story" ? t.app.save : analyzeDreamMessages[locale]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

    </main>
  );
}
