import React, { createContext, useContext, useEffect } from 'react';
import { HTML_LANG_BY_LANGUAGE, type Language } from '../config/siteConfig';

interface LanguageContextValue {
  language: Language;
  htmlLang: 'fr-CH' | 'de-CH' | 'en-CH';
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'fr',
  htmlLang: 'fr-CH',
});

/** La langue vient toujours de l'URL (voir parseLocalizedPath) : rien n'est mémorisé ici. */
export function LanguageProvider({
  children,
  language,
}: {
  children: React.ReactNode;
  language: Language;
}) {
  useEffect(() => {
    document.documentElement.lang = HTML_LANG_BY_LANGUAGE[language];
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, htmlLang: HTML_LANG_BY_LANGUAGE[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
