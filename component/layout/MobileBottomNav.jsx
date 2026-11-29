import { useEffect, useState } from "react";
import {
  FiBook,
  FiBookOpen,
  FiCompass,
  FiFileText,
  FiFilm,
  FiGlobe,
  FiGrid,
  FiHeart,
  FiHome,
  FiMapPin,
  FiMessageSquare,
  FiStar,
  FiSun,
  FiUser,
  FiX,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { stripLocalePrefix, useTranslation } from "../../locales/i18n";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const getPrimaryTabs = (t) => [
  { path: "/", label: t("home", "হোম"), icon: FiHome, exact: true },
  { path: "/books", label: t("booksShort", "বইসমূহ"), icon: FiBookOpen },
  { path: "/articles", label: t("articlesShort", "প্রবন্ধ"), icon: FiFileText },
  { path: "/about", label: t("about", "পরিচয়"), icon: FiUser },
];

const getAllSections = (t) => [
  { path: "/", label: t("home", "হোম"), icon: FiHome },
  { path: "/about", label: t("about", "লেখক পরিচিতি"), icon: FiUser },
  { path: "/books", label: t("books", "বই পরিচিতি"), icon: FiBookOpen },
  { path: "/articles", label: t("articles", "প্রবন্ধ-নিবন্ধ"), icon: FiFileText },
  { path: "/islam/quran-life-lessons", label: t("quranLessons", "কুরআন থেকে পাঠ"), icon: FiBook },
  { path: "/islam/hadith-life-lessons", label: t("hadithLessons", "হাদিস থেকে পাঠ"), icon: HiOutlineAcademicCap },
  { path: "/islam/life-lessons", label: t("lifeLessons", "জীবন থেকে শিক্ষা"), icon: FiSun },
  { path: "/miscellaneous/video", label: t("video", "ভিডিও গ্যালারি"), icon: FiFilm },
  { path: "/miscellaneous/culture", label: t("culture", "কালচার, সংস্কৃতি"), icon: FiCompass },
  { path: "/miscellaneous/travel", label: t("travel", "ভ্রমণ"), icon: FiMapPin },
  { path: "/miscellaneous/history", label: t("history", "ইতিহাস"), icon: FiStar },
  { path: "/miscellaneous/politics", label: t("politics", "রাজনীতি"), icon: FiGlobe },
  { path: "/miscellaneous/worldview", label: t("worldview", "বিশ্ব-দর্শন"), icon: FiGlobe },
  { path: "/UserReview", label: t("reviews", "পাঠক রিভিউ"), icon: FiMessageSquare },
  { path: "/readers-love", label: t("readersLove", "পাঠকের ভালোবাসা"), icon: FiHeart },
];

export const MobileBottomNav = () => {
  const { t, localePath } = useTranslation("navbar");
  const primaryTabs = getPrimaryTabs(t);
  const allSections = getAllSections(t);
  const [sheetOpen, setSheetOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const cleanPathname = stripLocalePrefix(location.pathname);

  // Close sheet on route change
  useEffect(() => {
    setSheetOpen(false);
  }, [location.pathname, location.search]);

  // Lock body scroll and handle ESC when sheet is open
  useEffect(() => {
    if (!sheetOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSheetOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetOpen]);

  const isMoreActive =
    sheetOpen ||
    cleanPathname.startsWith("/islam") ||
    cleanPathname.startsWith("/miscellaneous") ||
    cleanPathname === "/UserReview" ||
    cleanPathname === "/readers-love";

  const handleNavigate = (path) => {
    setSheetOpen(false);
    navigate(localePath(path));
  };

  return (
    <>
      {/* Fixed Bottom Navigation Bar (Mobile & Tablet only) */}
      <nav
        aria-label={t("mobileNavAria", "মোবাইল বটম নেভিগেশন")}
        className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-stone-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
          {primaryTabs.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={localePath(item.path)}
                end={item.exact}
                className={({ isActive }) =>
                  cx(
                    "flex flex-col items-center justify-center gap-1 text-[11px] transition-colors",
                    isActive
                      ? "text-stone-900 font-bold"
                      : "text-stone-500 hover:text-stone-800 font-medium"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cx(
                        "flex items-center justify-center w-11 h-7 rounded-full transition-colors",
                        isActive ? "bg-[#E5A93C]/20 text-[#b87f19]" : "bg-transparent"
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="truncate max-w-full px-1">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}

          {/* More ("আরও") Button */}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-expanded={sheetOpen}
            aria-controls="mobile-more-sheet"
            className={cx(
              "flex flex-col items-center justify-center gap-1 text-[11px] transition-colors cursor-pointer",
              isMoreActive
                ? "text-stone-900 font-bold"
                : "text-stone-500 hover:text-stone-800 font-medium"
            )}
          >
            <span
              className={cx(
                "flex items-center justify-center w-11 h-7 rounded-full transition-colors",
                isMoreActive ? "bg-[#E5A93C]/20 text-[#b87f19]" : "bg-transparent"
              )}
            >
              <FiGrid className="h-[18px] w-[18px]" />
            </span>
            <span className="truncate max-w-full px-1">{t("more", "আরও")}</span>
          </button>
        </div>
      </nav>

      {/* Bottom Sheet Modal for All Sections */}
      {sheetOpen && (
        <div
          id="mobile-more-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={t("allSectionsTitle", "সকল সেকশন ও বিভাগ")}
          className="fixed inset-0 z-50 lg:hidden flex items-end justify-center"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity"
            onClick={() => setSheetOpen(false)}
          />

          {/* Sheet Container */}
          <div className="relative w-full max-w-lg bg-white rounded-t-3xl shadow-2xl border-t border-stone-200/80 max-h-[82vh] flex flex-col overflow-hidden animate-[slideUp_0.22s_ease-out]">
            {/* Drag Handle */}
            <div className="pt-3 pb-1 flex justify-center shrink-0">
              <span className="h-1.5 w-12 rounded-full bg-stone-200" />
            </div>

            {/* Header */}
            <div className="px-5 pt-2 pb-4 flex items-start justify-between gap-3 border-b border-stone-100 shrink-0">
              <div>
                <h2 className="text-lg font-bold text-slate-900 font-['Noto_Serif_Bengali',_serif]">
                  {t("allSectionsTitle", "সকল সেকশন ও বিভাগ")}
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  {t("allSectionsSubtitle", "প্রয়োজনীয় পেজ দ্রুত ভিজিট করুন")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label={t("closeMenu", "মেনু বন্ধ করুন")}
                className="h-9 w-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            {/* 3-Column Grid */}
            <div className="p-4 sm:p-5 overflow-y-auto pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {allSections.map((section) => {
                  const Icon = section.icon;
                  const active =
                    section.path === "/"
                      ? cleanPathname === "/"
                      : cleanPathname === section.path ||
                        cleanPathname.startsWith(`${section.path}/`);

                  return (
                    <button
                      key={section.path}
                      type="button"
                      onClick={() => handleNavigate(section.path)}
                      className={cx(
                        "flex flex-col items-center justify-center text-center gap-2 p-3 rounded-xl border transition-all cursor-pointer",
                        active
                          ? "border-[#E5A93C] bg-[#E5A93C]/10 shadow-xs"
                          : "border-stone-200/80 bg-stone-50/50 hover:border-[#E5A93C]/60 hover:bg-[#E5A93C]/5"
                      )}
                    >
                      <span
                        className={cx(
                          "h-9 w-9 rounded-lg flex items-center justify-center border transition-colors",
                          active
                            ? "bg-[#E5A93C] text-stone-950 border-[#E5A93C]"
                            : "bg-white text-[#b87f19] border-stone-200/80"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span
                        className={cx(
                          "text-[11px] sm:text-xs leading-tight line-clamp-2",
                          active ? "font-bold text-stone-950" : "font-medium text-stone-700"
                        )}
                      >
                        {section.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
