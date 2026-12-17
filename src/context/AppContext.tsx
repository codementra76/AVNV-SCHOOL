import React, { createContext, useContext, useEffect, useState } from 'react';
import { getT } from '../data/translations';
import type { BilingualText, Language, ThemeMode } from '../types/school';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  presentationOpen: boolean;
  setPresentationOpen: (open: boolean) => void;
  t: ReturnType<typeof getT>;
  pick: (item: BilingualText) => string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('avn_lang');
    return saved === 'te' ? 'te' : 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('avn_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });

  const [presentationOpen, setPresentationOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('avn_lang', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('avn_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState((prev) => (prev === 'en' ? 'te' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const t = getT(language);
  const pick = (item: BilingualText) => item[language];

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        theme,
        toggleTheme,
        presentationOpen,
        setPresentationOpen,
        t,
        pick,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
