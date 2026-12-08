import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { bn } from "@/lib/bn";

export type Lang = "en" | "bn";
export const LANG_COOKIE = "dus_lang";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const bnDigits = (s: string) => s.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);

/** English text is the key. Text with no Bangla entry stays as is; plain numbers get Bangla digits. */
export function translate(lang: Lang, s: string): string {
  if (lang === "en") return s;
  const hit = bn[s];
  if (hit !== undefined) return hit;
  return /[A-Za-z]/.test(s) ? s : bnDigits(s);
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (s: string) => string };
const LangContext = createContext<Ctx>({ lang: "en", setLang() {}, tr: (s) => s });

export function LangProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const setLang = useCallback((l: Lang) => {
    // SameSite=None keeps the choice inside the embedded preview too.
    document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; SameSite=None; Secure`;
    setLangState(l);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const value = useMemo<Ctx>(() => ({ lang, setLang, tr: (s) => translate(lang, s) }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
/** Returns tr("English text") for the visitor's language. */
export const useT = () => useContext(LangContext).tr;
