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
    try {
      const savedLanguage = (localStorage.getItem('language') || sessionStorage.getItem('language')) as Language | null;
      if (savedLanguage && (savedLanguage === 'BG' || savedLanguage === 'EN' || savedLanguage === 'NL')) {
        setLanguageState(savedLanguage);
      }
    } catch (e) {
      console.warn('Could not read saved language from storage', e);
    }
    setIsLoaded(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('language', lang);
      sessionStorage.setItem('language', lang);
    } catch (e) {
      console.warn('Could not persist language to storage', e);
    }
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
