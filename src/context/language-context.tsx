"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Language } from '@/lib/types';
import { useDynamicTranslation } from '@/lib/dynamic-translator';

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
  translateAsync: (text: string) => Promise<string>;
  translateBatchAsync: (texts: string[]) => Promise<string[]>;
  isTranslating: boolean;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('BG');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedLanguage = sessionStorage.getItem('language') as Language | null;
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    }
    setIsLoaded(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    sessionStorage.setItem('language', lang);
  };

  const { t, translate, translateBatch, isTranslating } = useDynamicTranslation(language);

  if (!isLoaded) {
    return null; // Or a loading spinner
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        translateAsync: translate,
        translateBatchAsync: translateBatch,
        isTranslating,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
