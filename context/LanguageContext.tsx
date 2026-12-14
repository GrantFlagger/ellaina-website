"use client";

import { createContext, useContext, type ReactNode } from "react";
import { type Lang } from "@/lib/translations";
import { localePath } from "@/lib/i18n";

type LanguageContextType = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "el",
  setLang: () => {},
});

/*
 * The language comes from the URL (/en/... = English, everything else Greek),
 * passed in by the root layout of each language, so the server renders the
 * right language and Google indexes both. Switching language navigates to the
 * same page in the other language (a full load: each language has its own
 * root layout with its own <html lang>).
 */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const setLang = (next: Lang) => {
    if (next === lang) return;
    const { pathname, search, hash } = window.location;
    window.location.assign(localePath(pathname, next) + search + hash);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** Prefixes internal paths for the current language, e.g. for router.push. */
export function useLocalePath() {
  const { lang } = useLanguage();
  return (href: string) => localePath(href, lang);
}
