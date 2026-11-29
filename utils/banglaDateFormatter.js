import { getLangFromPathname } from "../locales/i18n";

const getValidDate = (dateString) => {
  const date = new Date(dateString);
  return Number.isNaN(date.getTime()) ? null : date;
};

const getActiveLang = (lang) => {
  if (lang) return lang;
  if (typeof window !== "undefined") {
    return getLangFromPathname(window.location.pathname);
  }
  return "bn";
};

export const shortFormatDate = (dateString, lang) => {
  const activeLang = getActiveLang(lang);
  const date = getValidDate(dateString);
  if (!date) {
    return activeLang === "en" ? "Date unavailable" : "তারিখ পাওয়া যায়নি";
  }
  return date.toLocaleDateString(activeLang === "en" ? "en-US" : "bn-BD");
};

export const longFormatDate = (dateString, lang) => {
  const activeLang = getActiveLang(lang);
  const date = getValidDate(dateString);

  if (!date) {
    return activeLang === "en" ? "Date unavailable" : "তারিখ পাওয়া যায়নি";
  }

  return date.toLocaleString(activeLang === "en" ? "en-US" : "bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    hour12: true,
  });
};

export default longFormatDate;
