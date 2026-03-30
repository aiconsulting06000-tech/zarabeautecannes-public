import { useCallback } from "react";
import { useLocale } from "./index";
import type { Locale } from "./types";

/** Returns the path with the current locale prefix. French has no prefix. */
export const localePath = (path: string, locale: Locale): string => {
  if (locale === "fr") return path;
  // Ensure single leading slash
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
};

/** Hook that returns a function to prefix any path with the current locale. */
export const useLocalePath = () => {
  const { locale } = useLocale();
  return useCallback((path: string) => localePath(path, locale), [locale]);
};

/** Extract locale and clean path from a full pathname. */
export const parseLocalePath = (
  pathname: string
): { locale: Locale; path: string } => {
  const locales: Locale[] = ["en", "it", "ar", "ru", "zh"];
  for (const l of locales) {
    if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) {
      const path = pathname.slice(l.length + 1) || "/";
      return { locale: l, path };
    }
  }
  return { locale: "fr", path: pathname };
};
