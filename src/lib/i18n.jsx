import { createContext, useContext, useEffect, useMemo, useState } from "react";
import fr from "@/content/fr";
import en from "@/content/en";
import ar from "@/content/ar";

const dictionaries = { fr, en, ar };

export const LANGUAGES = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "ar", label: "AR", name: "العربية" },
];

const STORAGE_KEY = "ss-lang";
const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState("fr");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && dictionaries[stored]) setLangState(stored);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dictionaries[lang].dir;
  }, [lang]);

  const value = useMemo(() => {
    const setLang = (next) => {
      if (!dictionaries[next]) return;
      setLangState(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable */
      }
    };
    return {
      lang,
      setLang,
      dir: dictionaries[lang].dir,
      content: dictionaries[lang],
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

export function useContent() {
  return useI18n().content;
}