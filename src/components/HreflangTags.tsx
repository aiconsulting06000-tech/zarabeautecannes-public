import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE_URL } from "@/lib/constants";
import { parseLocalePath, localePath } from "@/i18n/useLocalePath";
import type { Locale } from "@/i18n/types";

const LOCALES: Locale[] = ["fr", "en", "it", "ar", "ru", "zh"];

const HREFLANG_MAP: Record<Locale, string> = {
  fr: "fr",
  en: "en",
  it: "it",
  ar: "ar",
  ru: "ru",
  zh: "zh",
};

const HreflangTags = () => {
  const { pathname } = useLocation();
  const { path } = parseLocalePath(pathname);

  return (
    <Helmet>
      {LOCALES.map((l) => (
        <link
          key={l}
          rel="alternate"
          hrefLang={HREFLANG_MAP[l]}
          href={`${SITE_URL}${localePath(path, l)}`}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={`${SITE_URL}${path}`}
      />
    </Helmet>
  );
};

export default HreflangTags;
