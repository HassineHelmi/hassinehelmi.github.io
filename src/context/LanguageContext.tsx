'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import en from '../common/en.json';
import fr from '../common/fr.json';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  /** A string, or the array/object at that path (lists of projects, services…). */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: (key: string) => any;
}

const translations = { en, fr };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'en' || saved === 'fr') {
      setLanguageState(saved);
    } else {
      setLanguageState(navigator.language.startsWith('fr') ? 'fr' : 'en');
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('portfolio-lang', lang);
  }, []);

  const t = useCallback(
    (path: string) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let current: any = translations[language];
      for (const key of path.split('.')) {
        if (current?.[key] === undefined) {
          if (process.env.NODE_ENV !== 'production') console.warn(`Translation key not found: ${path}`);
          return path;
        }
        current = current[key];
      }
      return current;
    },
    [language],
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
