import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

// Taal van de site: Nederlands (standaard) of Engels.
// Te kiezen met de knop in de menubalk, of via de link met ?lang=en.
const STORE = "rf-lang";
const LangContext = createContext({ lang: "nl", setLang: () => {} });

const startLang = () => {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "en" || q === "nl") return q;
  try {
    const s = localStorage.getItem(STORE);
    if (s === "en" || s === "nl") return s;
  } catch (e) {}
  return "nl";
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(startLang);
  const setLang = useCallback((l) => {
    setLangState(l);
    try {
      localStorage.setItem(STORE, l);
    } catch (e) {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

// object in de gekozen taal: velden onder `en` vervangen de Nederlandse
export const inLang = (o, lang) => (o && lang !== "nl" && o[lang] ? { ...o, ...o[lang] } : o);

// kies tussen twee teksten: t(lang, "Nederlands", "English")
export const t = (lang, nl, en) => (lang === "en" ? en : nl);
