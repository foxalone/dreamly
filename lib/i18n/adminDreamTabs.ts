import type { Locale } from "./config";

const adminEnglish = { label: "Dream management", dreams: "Dream list", comments: "Comments" };

export const ADMIN_DREAM_TABS_COPY: Record<Locale, { label: string; dreams: string; comments: string }> = {
  en: adminEnglish,
  ja: adminEnglish,
  es: { label: "Gestión de sueños", dreams: "Lista de sueños", comments: "Comentarios" },
  ar: { label: "إدارة الأحلام", dreams: "قائمة الأحلام", comments: "التعليقات" },
  pt: { label: "Gerenciamento de sonhos", dreams: "Lista de sonhos", comments: "Comentários" },
  de: { label: "Traumverwaltung", dreams: "Traumliste", comments: "Kommentare" },
  ru: { label: "Управление снами", dreams: "Список снов", comments: "Комментарии" },
  fr: { label: "Gestion des rêves", dreams: "Liste des rêves", comments: "Commentaires" },
  it: { label: "Gestione sogni", dreams: "Elenco sogni", comments: "Commenti" },
};
