import { useMemo } from "react";
import { type Lang, useLanguage } from "../../i18n/LanguageContext";
import { MEXICAN_HERB_BASE, MEXICAN_HERB_IDS, MEXICAN_HERB_TEXT, type MexicanHerb } from "./data";

/** Mexican herbs in the given language. */
export function getMexicanHerbs(lang: Lang): MexicanHerb[] {
  return MEXICAN_HERB_IDS.map((id) => ({ id, ...MEXICAN_HERB_BASE[id], ...MEXICAN_HERB_TEXT[lang][id] }));
}

export function useMexicanHerbs() {
  const { lang } = useLanguage();
  return useMemo(() => {
    const herbs = getMexicanHerbs(lang);
    return { herbs, getHerb: (id: string | undefined) => herbs.find((h) => h.id === id) };
  }, [lang]);
}
