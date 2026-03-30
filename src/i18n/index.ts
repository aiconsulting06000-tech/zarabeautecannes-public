import { createContext, useContext } from "react";
import type { Locale, Translations } from "./types";
import fr from "./locales/fr";
import en from "./locales/en";
import it from "./locales/it";
import ar from "./locales/ar";
import ru from "./locales/ru";
import zh from "./locales/zh";

export { type Locale, type Translations, RTL_LOCALES, LOCALE_NAMES, LOCALE_FLAGS } from "./types";

const translations: Record<Locale, Translations> = { fr, en, it, ar, ru, zh };

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
  dir: "ltr" | "rtl";
}

export const LocaleContext = createContext<LocaleContextValue>({
  locale: "fr",
  setLocale: () => {},
  t: fr,
  dir: "ltr",
});

export const useLocale = () => useContext(LocaleContext);

export const getTranslations = (locale: Locale): Translations => translations[locale];

export const getDir = (locale: Locale): "ltr" | "rtl" =>
  locale === "ar" ? "rtl" : "ltr";
