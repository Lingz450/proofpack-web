/**
 * Application constants
 */

export const APP_NAME = "ProofPack";
export const APP_DESCRIPTION = "Your evidence locker for real life";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

/**
 * File upload limits
 */
export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
export const MAX_FILES_PER_UPLOAD = 10;
export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

/**
 * Rate limits
 */
export const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
export const MAX_UPLOADS_PER_WINDOW = 50;

/**
 * Pagination
 */
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

/**
 * Share settings
 */
export const DEFAULT_SHARE_EXPIRY_DAYS = 7;
export const MAX_SHARE_EXPIRY_DAYS = 365;
export const MAX_DOWNLOADS = 100;

/**
 * Notification settings
 */
export const DEFAULT_REMINDER_DAYS = 7;
export const DIGEST_DAY = 0; // Sunday

/**
 * Document categories icons mapping
 */
export const CATEGORY_ICONS: Record<string, string> = {
  BANK_STATEMENT: "💰",
  PAYSLIP: "💵",
  EMPLOYMENT_LETTER: "💼",
  TAX_DOCUMENT: "📊",
  SCHOOL_CERTIFICATE: "🎓",
  IDENTITY_DOCUMENT: "🪪",
  UTILITY_BILL: "📄",
  BUSINESS_REGISTRATION: "🏢",
  REFERENCE_LETTER: "✉️",
  RECEIPT: "🧾",
  OTHER: "📎",
};

/**
 * Status badges colors
 */
export const STATUS_COLORS = {
  DRAFT: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  READY_TO_SUBMIT: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  SUBMITTED: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  APPROVED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-400 border-red-500/20",
};

/**
 * Keyboard shortcuts
 */
export const KEYBOARD_SHORTCUTS = {
  SHOW_SHORTCUTS: "?",
  SEARCH: "/",
  NEW_DOCUMENT: "n",
  NEW_PACK: "p",
  GO_DASHBOARD: "g d",
  ESCAPE: "Escape",
};

/**
 * Local storage keys
 */
export const STORAGE_KEYS = {
  THEME: "proofpack_theme",
  LAST_VISITED: "proofpack_last_visited",
  PREFERENCES: "proofpack_preferences",
};

/**
 * API routes
 */
export const API_ROUTES = {
  INGEST_EMAIL: "/api/ingest/email",
  INGEST_WHATSAPP: "/api/ingest/whatsapp",
  REMINDERS: "/api/jobs/reminders",
};

/**
 * External links
 */
export const EXTERNAL_LINKS = {
  GITHUB: "https://github.com/your-org/proofpack",
  DOCS: "https://docs.proofpack.local",
  SUPPORT: "mailto:support@proofpack.local",
};

