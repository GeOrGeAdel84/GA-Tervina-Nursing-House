'use client';

import { Fragment, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_LOCALE,
  type Locale,
  applyDocumentLocale,
  getLocale,
  readStoredLocale,
  setLocale,
} from './translate';

interface LanguageContextValue {
  language: Locale;
  dir: 'rtl' | 'ltr';
  isRtl: boolean;
  setLanguage: (locale: Locale) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Locale>(DEFAULT_LOCALE);

  // The stored preference is only readable on the client, so it is applied after mount.
  useEffect(() => {
    const stored = readStoredLocale();
    setLocale(stored);
    applyDocumentLocale(stored);
    setLanguageState(stored);
  }, []);

  const setLanguage = useCallback((locale: Locale) => {
    setLocale(locale);
    setLanguageState(locale);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(getLocale() === 'ar' ? 'en' : 'ar');
  }, [setLanguage]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir: language === 'ar' ? 'rtl' : 'ltr',
      isRtl: language === 'ar',
      setLanguage,
      toggleLanguage,
    }),
    [language, setLanguage, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {/* Remount on language change so every t() call in the tree re-evaluates. */}
      <Fragment key={language}>{children}</Fragment>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside a LanguageProvider');
  }
  return context;
}
