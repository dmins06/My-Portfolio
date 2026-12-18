import React, { createContext, useContext, useEffect, useState } from 'react';

export type Locale = 'en' | 'vi';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  setLocale: () => {},
  toggleLocale: () => {},
});

const STORAGE_KEY = 'diminn-locale';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'vi') return saved;
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === 'vi'
        ? 'Diminn | Định hướng Kỹ sư Dữ liệu & Lập trình AI'
        : 'Diminn | Aspiring Data Engineer & AI Developer';
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () => setLocaleState((prev) => (prev === 'en' ? 'vi' : 'en'));

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export const CountryFlag: React.FC<{ locale: Locale; className?: string }> = ({
  locale,
  className = 'w-4 h-3 shrink-0',
}) => {
  if (locale === 'vi') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`${className} border border-black/15`}
        role="img"
        aria-label="Vietnam flag"
      >
        <rect width="30" height="20" fill="#DA251D" />
        <polygon
          fill="#FFFF00"
          points="15,4 16.76,9.42 22.46,9.42 17.85,12.77 19.61,18.19 15,14.84 10.39,18.19 12.15,12.77 7.54,9.42 13.24,9.42"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 30 20"
      className={`${className} border border-black/15`}
      role="img"
      aria-label="United Kingdom flag"
    >
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="2" />
      <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.5" />
    </svg>
  );
};
