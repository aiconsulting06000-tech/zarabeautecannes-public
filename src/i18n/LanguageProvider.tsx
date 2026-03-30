import { useState, useEffect, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LocaleContext, getTranslations, getDir, useLocale } from "./index";
import type { Locale } from "./types";
import { parseLocalePath, localePath } from "./useLocalePath";

export { useLocale };

const VALID_LOCALES: Locale[] = ["fr", "en", "it", "ar", "ru", "zh"];

/** Map browser language codes to our supported locales */
const detectBrowserLocale = (): Locale | null => {
  const langs = navigator.languages ?? [navigator.language];
  for (const lang of langs) {
    const code = lang.toLowerCase().split("-")[0];
    if (VALID_LOCALES.includes(code as Locale)) {
      return code as Locale;
    }
  }
  return null;
};

const LOCALE_STORAGE_KEY = "zzb-locale-chosen";

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Derive locale from URL path
  const { locale: urlLocale, path: cleanPath } = parseLocalePath(location.pathname);

  const [locale, setLocaleState] = useState<Locale>(urlLocale);
  const [autoDetectDone, setAutoDetectDone] = useState(false);

  // Auto-detect language on first visit (root path, no locale prefix, no prior choice)
  useEffect(() => {
    if (autoDetectDone) return;
    setAutoDetectDone(true);

    // Only auto-detect if user is on the root path (no locale prefix in URL)
    // and hasn't manually chosen a language before
    const hasChosen = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (hasChosen) return;

    const { locale: pathLocale } = parseLocalePath(location.pathname);
    if (pathLocale !== "fr") return; // URL already has a locale prefix, respect it

    const detected = detectBrowserLocale();
    if (detected && detected !== "fr") {
      const newPath = localePath(cleanPath, detected);
      navigate(newPath + location.search + location.hash, { replace: true });
    }
  }, []);

  // Sync locale when URL changes (e.g. browser back/forward)
  useEffect(() => {
    const { locale: newLocale } = parseLocalePath(location.pathname);
    if (newLocale !== locale) {
      setLocaleState(newLocale);
    }
  }, [location.pathname]);

  const setLocale = (newLocale: Locale) => {
    if (!VALID_LOCALES.includes(newLocale)) return;
    setLocaleState(newLocale);
    // Remember the user's manual choice
    localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    // Navigate to the same page but with the new locale prefix
    const { path } = parseLocalePath(location.pathname);
    const newPath = localePath(path, newLocale);
    navigate(newPath + location.search + location.hash);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = getDir(locale);
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: getTranslations(locale), dir: getDir(locale) }}>
      {children}
    </LocaleContext.Provider>
  );
};
