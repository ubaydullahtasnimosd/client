import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import { FiCheck, FiShare2 } from "react-icons/fi";
import { HiChevronDown } from "react-icons/hi";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { baseUrl } from "../../constants/env.constants";
import { stripLocalePrefix, useTranslation } from "../../locales/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
const logoImg = "/logo.webp";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const getNavItems = (t) => [
  { path: "/", label: t("home", "হোম") },
  { path: "/about", label: t("about", "পরিচয়") },
  { path: "/articles", label: t("articles", "প্রবন্ধ-নিবন্ধ") },
  {
    key: "islam",
    label: t("islam", "ইসলাম"),
    children: [
      {
        path: "/islam/quran-life-lessons",
        label: t("quranLessons", "কুরআন থেকে জীবনের পাঠ"),
      },
      {
        path: "/islam/hadith-life-lessons",
        label: t("hadithLessons", "হাদিস থেকে জীবনের পাঠ"),
      },
      {
        path: "/islam/life-lessons",
        label: t("lifeLessons", "জীবন থেকে নেওয়া শিক্ষা"),
      },
    ],
  },
  {
    key: "miscellaneous",
    label: t("miscellaneous", "জীবন ও জগৎ"),
    children: [
      { path: "/miscellaneous/video", label: t("video", "ভিডিও") },
      { path: "/miscellaneous/culture", label: t("culture", "কালচার, সংস্কৃতি") },
      { path: "/miscellaneous/travel", label: t("travel", "ভ্রমণ") },
      { path: "/miscellaneous/history", label: t("history", "ইতিহাস") },
      { path: "/miscellaneous/politics", label: t("politics", "রাজনীতি") },
      { path: "/miscellaneous/worldview", label: t("worldview", "বিশ্ব-দর্শন") },
    ],
  },
  { path: "/books", label: t("books", "বই পরিচিতি") },
  {
    key: "readers",
    label: t("reviews", "পাঠক রিভিউ"),
    children: [
      { path: "/UserReview", label: t("reviews", "পাঠক রিভিউ") },
      { path: "/readers-love", label: t("readersLove", "পাঠকের ভালোবাসা") },
    ],
  },
];

export const Header = () => {
  const { t, localePath } = useTranslation("navbar");
  const { t: tc } = useTranslation("common");
  const navItems = getNavItems(t);
  const [showSearch, setShowSearch] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShareOrCopy = async () => {
    const shareUrl = "https://ubaydullah-tasnim.vercel.app/";
    const shareTitle = "উবায়দুল্লাহ তাসনিম";
    const shareText = "উবায়দুল্লাহ তাসনিম এর অফিশিয়াল ওয়েবসাইট। লেখক ও অনুবাদক।";

    // 1. Copy to clipboard
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = shareUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Clipboard error:", err);
    }

    // 2. Open native Web Share on mobile if supported
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Share error:", err);
        }
      }
    }
  };

  const location = useLocation();
  const navigate = useNavigate();

  const searchWrapRef = useRef(null);
  const desktopNavRef = useRef(null);
  const dropdownTimeoutRef = useRef({});

  const handleDropdownEnter = (key) => {
    if (dropdownTimeoutRef.current[key]) {
      clearTimeout(dropdownTimeoutRef.current[key]);
    }
    setOpenDropdown(key);
  };

  const handleDropdownLeave = (key) => {
    dropdownTimeoutRef.current[key] = setTimeout(() => {
      setOpenDropdown((current) => (current === key ? null : current));
    }, 180);
  };

  useEffect(() => {
    return () => {
      Object.values(dropdownTimeoutRef.current).forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setShowSearch(false);
        setOpenDropdown(null);
        setSearchResults([]);
        setNoResults(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close floating menus when clicking outside
  useEffect(() => {
    const onDown = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchResults([]);
        setNoResults(false);
      }

      const isOutsideDesktopNav = desktopNavRef.current && !desktopNavRef.current.contains(e.target);

      if (isOutsideDesktopNav) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const toggleSearch = () => {
    setShowSearch((prev) => !prev);
    setOpenDropdown(null);
    setSearchQuery("");
    setSearchResults([]);
    setNoResults(false);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const normalizedQuery = searchQuery.trim();
    if (!normalizedQuery) return;

    setIsSearching(true);
    setNoResults(false);

    try {
      const response = await axios.get(`${baseUrl}/book/`, {
        params: { search: normalizedQuery },
      });
      if (response.data.length === 0) {
        setSearchResults([]);
        setNoResults(true);
      } else {
        setSearchResults(response.data);
        setNoResults(false);
      }
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
      setNoResults(true);
    } finally {
      setIsSearching(false);
    }
  };

  const handleBookSelect = (bookId) => {
    navigate(localePath(`/books/${bookId}`));
    setSearchQuery("");
    setSearchResults([]);
    setShowSearch(false);
    setNoResults(false);
  };

  const navLinkClass = ({ isActive }) =>
    cx(
      "relative inline-flex items-center whitespace-nowrap px-1 py-2 text-sm font-medium transition",
      "text-slate-700 hover:text-slate-900",
      " ",
      isActive &&
      cx(
        "text-slate-900 ",
        "after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:",
        "after:bg-[#E5A93C]"
      )
    );

  const dropdownButtonClass = (isActive) =>
    cx(
      "relative inline-flex items-center gap-1 whitespace-nowrap px-1 py-2 text-sm font-medium transition",
      "text-slate-700 hover:text-slate-900",
      " ",
      isActive &&
        cx(
          "text-slate-900 ",
          "after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:",
          "after:bg-[#E5A93C]"
        )
    );

  const isItemActive = useCallback((item) => {
    const cleanPath = stripLocalePrefix(location.pathname);
    const matchesPath = (path) =>
      cleanPath === path ||
      (path !== "/" && cleanPath.startsWith(`${path}/`));

    if (item.path && matchesPath(item.path)) return true;
    return item.children?.some((child) => matchesPath(child.path)) ?? false;
  }, [location.pathname]);


  return (
    <header
      className={cx(
        "sticky top-0 z-50 w-full",
        "border-b border-slate-200/80 bg-white shadow-xs",
        "  "
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 sm:h-24 items-center justify-between">
          {/* Left: Prominent Logo */}
          <NavLink to={localePath("/")} className="flex items-center shrink-0" aria-label={tc("brandName", "উবায়দুল্লাহ তাসনিম")}>
            <span className="flex h-13 w-13 sm:h-16 sm:w-16 shrink-0 items-center justify-center overflow-hidden  bg-[#0f1117] border border-stone-200/80 shadow-xs ">
              <img
                src={logoImg}
                alt={tc("brandName", "উবায়দুল্লাহ তাসনিম")}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </span>
          </NavLink>

          {/* Center nav */}
          <nav ref={desktopNavRef} className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => {
              const itemKey = item.key || item.path;
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === itemKey;

              if (hasChildren) {
                return (
                  <div
                    key={itemKey}
                    className="relative py-2"
                    onMouseEnter={() => handleDropdownEnter(itemKey)}
                    onMouseLeave={() => handleDropdownLeave(itemKey)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((current) =>
                          current === itemKey ? null : itemKey
                        )
                      }
                      className={dropdownButtonClass(isItemActive(item))}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                    >
                      <span>{item.label}</span>
                      <HiChevronDown
                        className={cx(
                          "h-4 w-4 transition-transform duration-300",
                          isOpen && "rotate-180 text-[#E5A93C]"
                        )}
                      />
                    </button>

                    {/* Smooth Animated Desktop Dropdown */}
                    <div
                      className={cx(
                        "absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 overflow-hidden  border py-2 shadow-xl",
                        "border-slate-200/90 bg-white/98 backdrop-blur-md",
                        " ",
                        "before:absolute before:-top-3 before:left-0 before:right-0 before:h-3",
                        "transition-all duration-200 ease-out origin-top",
                        isOpen
                          ? "opacity-100 translate-y-1 pointer-events-auto visible scale-100"
                          : "opacity-0 translate-y-2 pointer-events-none invisible scale-95"
                      )}
                    >
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={localePath(child.path)}
                          onClick={() => setOpenDropdown(null)}
                          className={({ isActive }) =>
                            cx(
                              "block px-4 py-2.5 text-sm font-medium transition-all duration-150",
                              "text-slate-700 hover:bg-[#fcf8f0] hover:text-[#d6982b] hover:translate-x-1",
                              "  ",
                              isActive &&
                                "bg-[#fcf8f0] text-[#d6982b] font-semibold  "
                            )
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <NavLink key={item.path} to={localePath(item.path)} end={item.path === "/"} className={navLinkClass}>
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden lg:block">
              <div ref={searchWrapRef} className="relative w-44 xl:w-56">
                <form onSubmit={handleSearch} className="relative" role="search" aria-label="বই অনুসন্ধান">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <AiOutlineSearch className="h-4 w-4 text-slate-400 " />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    name="book-search"
                    autoComplete="off"
                    className={cx(
                      "h-11 w-full  border pl-10 pr-10 text-sm shadow-sm transition",
                      "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
                      "focus:outline-none focus:ring-2 focus:ring-[#CCA764]/30 focus:border-[#CCA764]/50",
                      "   "
                    )}
                    placeholder={tc("searchBooksPlaceholder", "বইয়ের নাম সার্চ করুন")}
                    aria-label={tc("searchBooksAria", "বইয়ের নাম দিয়ে অনুসন্ধান করুন")}
                  />
                  {isSearching && (
                    <div
                      className="absolute bottom-0 left-0 right-0 h-0.5 skeleton-shimmer"
                      role="status"
                      aria-label="অনুসন্ধান করা হচ্ছে"
                    />
                  )}
                </form>
                {(isSearching || searchResults.length > 0 || noResults) && (
                  <div className={cx(
                    "absolute z-50 mt-2 w-full overflow-hidden  border shadow-lg",
                    "border-slate-200 bg-white  "
                  )}>
                    {isSearching && searchResults.length === 0 ? (
                      <div className="p-3 space-y-2.5" role="status" aria-label="অনুসন্ধানের ফলাফল লোড হচ্ছে">
                        <div className="h-4 w-3/4 skeleton-shimmer" />
                        <div className="h-4 w-1/2 skeleton-shimmer" />
                      </div>
                    ) : searchResults.length > 0 ? (
                      <ul className="max-h-72 overflow-auto py-1" aria-label="অনুসন্ধানের ফলাফল">
                        {searchResults.map((book) => (
                          <li key={book.id}>
                            <button
                              type="button"
                              className={cx(
                                "w-full px-4 py-3 text-left transition",
                                "hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none",
                                " "
                              )}
                              onClick={() => handleBookSelect(book.sku)}
                            >
                              <span className="block text-sm font-semibold text-slate-900 ">{book.bookTitle}</span>
                              <span className="mt-0.5 block text-xs text-slate-500 ">{book.author}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="px-4 py-3 text-sm text-slate-600 " role="status" aria-live="polite">
                        {tc("noBooksFound", "কোনো বই পাওয়া যায়নি")}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <LanguageSwitcher />

            {/* Mobile Share / Copy Link Button - Mobile ONLY (lg:hidden) */}
            <button
              onClick={handleShareOrCopy}
              className={cx(
                "lg:hidden inline-flex h-10 w-10 items-center justify-center  transition",
                copied
                  ? "bg-emerald-50 text-emerald-600  "
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900   "
              )}
              aria-label="ওয়েবসাইট লিংক কপি বা শেয়ার করুন"
              title="ওয়েবসাইট লিংক কপি করুন"
            >
              {copied ? (
                <FiCheck className="h-5 w-5 text-emerald-600 " />
              ) : (
                <FiShare2 className="h-5 w-5" />
              )}
            </button>

            <button
              onClick={toggleSearch}
              className={cx(
                "lg:hidden inline-flex h-10 w-10 items-center justify-center  transition",
                "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                "  "
              )}
              aria-label={showSearch ? "অনুসন্ধান বন্ধ করুন" : "বই অনুসন্ধান করুন"}
              aria-expanded={showSearch}
              aria-controls="mobile-book-search"
            >
              <AiOutlineSearch className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile search area */}
        {showSearch && (
          <div id="mobile-book-search" className="pb-4 lg:hidden">
            <div ref={searchWrapRef} className="relative w-full max-w-md">
              <form onSubmit={handleSearch} className="relative" role="search" aria-label="বই অনুসন্ধান">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <AiOutlineSearch className="h-4 w-4 text-slate-400 " />
                </div>
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  name="book-search"
                  autoComplete="off"
                  className={cx(
                    "h-11 w-full  border pl-10 pr-10 text-sm shadow-sm transition",
                    "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
                    "focus:outline-none focus:ring-2 focus:ring-[#CCA764]/30 focus:border-[#CCA764]/50",
                    "   "
                  )}
                  placeholder={tc("searchBooksPlaceholder", "বইয়ের নাম সার্চ করুন")}
                  aria-label={tc("searchBooksAria", "বইয়ের নাম দিয়ে অনুসন্ধান করুন")}
                />
                {isSearching && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 skeleton-shimmer"
                    role="status"
                    aria-label="অনুসন্ধান করা হচ্ছে"
                  />
                )}
              </form>
              {(isSearching || searchResults.length > 0 || noResults) && (
                <div className={cx(
                  "absolute z-50 mt-2 w-full overflow-hidden  border shadow-lg",
                  "border-slate-200 bg-white  "
                )}>
                  {isSearching && searchResults.length === 0 ? (
                    <div className="p-3 space-y-2.5" role="status" aria-label="অনুসন্ধানের ফলাফল লোড হচ্ছে">
                      <div className="h-4 w-3/4 skeleton-shimmer" />
                      <div className="h-4 w-1/2 skeleton-shimmer" />
                    </div>
                  ) : searchResults.length > 0 ? (
                    <ul className="max-h-72 overflow-auto py-1" aria-label="অনুসন্ধানের ফলাফল">
                      {searchResults.map((book) => (
                        <li key={book.id}>
                          <button
                            type="button"
                            className={cx(
                              "w-full px-4 py-3 text-left transition",
                              "hover:bg-slate-50 "
                            )}
                            onClick={() => handleBookSelect(book.sku)}
                          >
                            <span className="block text-sm font-semibold text-slate-900 ">{book.bookTitle}</span>
                            <span className="mt-0.5 block text-xs text-slate-500 ">{book.author}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-3 text-sm text-slate-600 " role="status" aria-live="polite">
                      {tc("noBooksFound", "কোনো বই পাওয়া যায়নি")}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Floating notification for mobile link copy */}
      {copied && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] lg:hidden flex items-center gap-2 px-4 py-2.5  bg-slate-900/95 text-white text-xs sm:text-sm font-medium shadow-2xl backdrop-blur border border-slate-700/60 animate-bounce">
          <FiCheck className="h-4 w-4 text-emerald-400" />
          <span>{tc("linkCopied", "ওয়েবসাইট লিংক কপি হয়েছে!")}</span>
        </div>
      )}
    </header>
  );
};
