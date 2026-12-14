import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {LanguageCode, TRANSLATIONS, TranslationDictionary} from './translations';
import {loadLanguagePreference, saveLanguagePreference} from '../services/storage';

interface I18nContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
}

const I18nContext = createContext<I18nContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: TRANSLATIONS.en,
});

export function I18nProvider({children}: {children: React.ReactNode}): React.JSX.Element {
  const [language, setLanguageState] = useState<LanguageCode>('en');

  useEffect(() => {
    let mounted = true;
    loadLanguagePreference()
      .then(saved => {
        if (mounted && saved) {
          setLanguageState(saved);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    saveLanguagePreference(lang).catch(() => {});
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      t: TRANSLATIONS[language],
    }),
    [language, setLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
