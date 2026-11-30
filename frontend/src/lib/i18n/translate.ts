import { ar } from './dictionary';

export type Locale = 'ar' | 'en';

export const LOCALE_STORAGE_KEY = 'GA_language';
export const DEFAULT_LOCALE: Locale = 'ar';

let currentLocale: Locale = DEFAULT_LOCALE;

export function getLocale(): Locale {
  return currentLocale;
}

export function readStoredLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === 'ar' || stored === 'en' ? stored : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

export function applyDocumentLocale(locale: Locale): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('data-locale', locale);
}

export function setLocale(locale: Locale): void {
  currentLocale = locale;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      /* storage can be unavailable in private mode */
    }
    applyDocumentLocale(locale);
  }
}

export function isRtl(locale: Locale = currentLocale): boolean {
  return locale === 'ar';
}

/**
 * Translate an English UI string into the active language.
 * English is the source language and doubles as the lookup key, so any string
 * that has no translation yet falls back to the original text instead of breaking.
 */
export function t(text: string): string {
  if (currentLocale !== 'ar') return text;
  const key = text.trim();
  const direct = ar[key];
  if (direct) return direct;

  for (const [pattern, replace] of AR_PATTERNS) {
    if (pattern.test(key)) return key.replace(pattern, replace);
  }

  return text;
}

/** Dynamic strings that carry values, matched in order. */
export const AR_PATTERNS: Array<[RegExp, string]> = [
  [/^Showing (\d+) of (\d+)$/, 'عرض $1 من $2'],
  [/^Page (\d+) of (\d+)$/, 'صفحة $1 من $2'],
  [/(\d+) of (\d+) doctors/, '$1 من $2 طبيب'],
  [/^(\d+) of (\d+)$/, '$1 من $2'],
];
