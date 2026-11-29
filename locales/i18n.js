import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import aboutEn from "./en/about.json";
import articlesEn from "./en/articles.json";
import booksEn from "./en/books.json";
import commonEn from "./en/common.json";
import footerEn from "./en/footer.json";
import homeEn from "./en/home.json";
import islamEn from "./en/islam.json";
import miscellaneousEn from "./en/miscellaneous.json";
import navbarEn from "./en/navbar.json";
import reviewsEn from "./en/reviews.json";

const EN_RESOURCES = {
  about: aboutEn,
  articles: articlesEn,
  books: booksEn,
  common: commonEn,
  footer: footerEn,
  home: homeEn,
  islam: islamEn,
  miscellaneous: miscellaneousEn,
  navbar: navbarEn,
  reviews: reviewsEn,
};

const getNestedValue = (obj, key) => {
  if (!obj || !key) return undefined;
  return key.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
};

export const getLangFromPathname = (pathname = "/") =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn";

export const stripLocalePrefix = (pathname = "/") => {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname || "/";
};

export const withLocalePrefix = (path = "/", lang = "bn") => {
  const clean = stripLocalePrefix(path.startsWith("/") ? path : `/${path}`);
  if (lang === "en") {
    return clean === "/" ? "/en" : `/en${clean}`;
  }
  return clean;
};

/**
 * Returns current language ("bn" | "en") and helpers to build localized paths or switch language.
 */
export const useLanguage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = getLangFromPathname(location.pathname);
  const isEn = lang === "en";

  const localePath = useCallback(
    (path) => withLocalePrefix(path, lang),
    [lang]
  );

  const switchLanguage = useCallback(
    (targetLang) => {
      const targetPath = withLocalePrefix(location.pathname, targetLang);
      navigate(`${targetPath}${location.search}${location.hash}`);
    },
    [location.hash, location.pathname, location.search, navigate]
  );

  return { lang, isEn, localePath, switchLanguage };
};

/**
 * Translation hook.
 * - Default language is Bengali ("bn"): returns `bnFallback` directly without extra lookup.
 * - English ("en"): looks up `key` in `locales/en/<namespace>.json` and falls back to `bnFallback`.
 */
export const useTranslation = (namespace = "common") => {
  const { lang, isEn, localePath, switchLanguage } = useLanguage();

  const t = useCallback(
    (key, bnFallback = "") => {
      if (!isEn) return bnFallback;
      const nsObj = EN_RESOURCES[namespace];
      const translated = getNestedValue(nsObj, key);
      return translated !== undefined ? translated : bnFallback;
    },
    [isEn, namespace]
  );

  return { t, lang, isEn, localePath, switchLanguage };
};
