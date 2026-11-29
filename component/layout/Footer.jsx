import { useEffect, useState } from "react";
import {
    FaArrowUp,
    FaFacebookF,
    FaInstagram,
    FaTelegramPlane,
    FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "../../locales/i18n";
const logoImg = "/logo.webp";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const getIslamLinks = (tn) => [
  {
    label: tn("quranLessons", "কুরআন থেকে জীবনের পাঠ"),
    path: "/islam/quran-life-lessons",
  },
  {
    label: tn("hadithLessons", "হাদিস থেকে জীবনের পাঠ"),
    path: "/islam/hadith-life-lessons",
  },
  {
    label: tn("lifeLessons", "জীবন থেকে নেওয়া শিক্ষা"),
    path: "/islam/life-lessons",
  },
];

const getExploreLinks = (tn) => [
  { label: tn("articles", "প্রবন্ধ-নিবন্ধ"), path: "/articles" },
  { label: tn("books", "বই পরিচিতি"), path: "/books" },
  { label: tn("culture", "কালচার ও সংস্কৃতি"), path: "/miscellaneous/culture" },
  { label: tn("travel", "ভ্রমণ"), path: "/miscellaneous/travel" },
  { label: tn("history", "ইতিহাস"), path: "/miscellaneous/history" },
  { label: tn("worldview", "বিশ্ব-দর্শন"), path: "/miscellaneous/worldview" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100094697794310",
    icon: <FaFacebookF className="h-4 w-4" aria-hidden="true" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ubaydullahtasnim",
    icon: <FaInstagram className="h-4 w-4" aria-hidden="true" />,
  },
  {
    label: "Telegram",
    href: "https://t.me/ubaydullahtasnim",
    icon: <FaTelegramPlane className="h-4 w-4" aria-hidden="true" />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Ubaydullah12",
    icon: <FaYoutube className="h-4 w-4" aria-hidden="true" />,
  },
];

const FooterLink = ({ path, children }) => (
  <li>
    <Link
      to={path}
      className={cx(
        "inline-flex py-1 text-sm leading-6 transition-colors",
        "text-slate-600 hover:text-[#d6982b]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]/40",
        " ",
      )}
    >
      {children}
    </Link>
  </li>
);

export const Footer = () => {
  const { t, localePath } = useTranslation("footer");
  const { t: tn } = useTranslation("navbar");
  const islamLinks = getIslamLinks(tn);
  const exploreLinks = getExploreLinks(tn);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollButton(window.scrollY > 500);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className={cx(
        "relative border-t",
        "border-slate-200 bg-white",
        " ",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-12">
          {/* Brand & Socials - Left Aligned to Header Logo */}
          <div className="w-full lg:max-w-sm">
            <Link
              to={localePath("/")}
              className="inline-flex items-center gap-3  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]/40"
              aria-label={t("homeAria", "উবায়দুল্লাহ তাসনিম হোম")}
            >
              <img
                src={logoImg}
                alt={t("brandName", "উবায়দুল্লাহ তাসনিম")}
                className="h-14 w-14  object-cover ring-1 ring-slate-900/10 "
                loading="lazy"
              />
              <span className="text-lg font-bold text-slate-900  font-['Noto_Serif_Bengali',_serif]">
                {t("brandName", "উবায়দুল্লাহ তাসনিম")}
              </span>
            </Link>

            <p className="mt-4 text-sm leading-7 text-slate-600 ">
              {t(
                "tagline",
                "ইসলাম, জীবন, ইতিহাস, সংস্কৃতি ও সমকালীন বিশ্ব নিয়ে চিন্তাশীল লেখা, পাঠ এবং বই পরিচিতির একটি ব্যক্তিগত জ্ঞানভিত্তিক আয়োজন。"
              )}
            </p>

            <div
              className="mt-6 flex flex-wrap gap-2.5"
              aria-label={t("socialsAria", "সামাজিক যোগাযোগমাধ্যম")}
            >
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label}-এ উবায়দুল্লাহ তাসনিম`}
                  title={label}
                  className={cx(
                    "inline-flex h-10 w-10 items-center justify-center  border transition-all duration-200",
                    "border-slate-200 text-slate-600 hover:border-[#E5A93C] hover:bg-[#E5A93C]/10 hover:text-[#d6982b] hover:-translate-y-0.5",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]/40",
                    "    ",
                  )}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns - Spanning up to the Right Margin (Aligned with Search Bar) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 lg:gap-14 w-full lg:w-auto lg:min-w-[55%]">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 ">
                {t("islamicLessons", "ইসলামী জীবনপাঠ")}
              </h2>
              <div className="mt-2 h-0.5 w-8 bg-[#E5A93C]" />
              <ul className="mt-4 space-y-2">
                {islamLinks.map((item) => (
                  <FooterLink key={item.path} path={localePath(item.path)}>
                    {item.label}
                  </FooterLink>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 ">
                {t("explore", "ঘুরে দেখুন")}
              </h2>
              <div className="mt-2 h-0.5 w-8 bg-[#E5A93C]" />
              <ul className="mt-4 space-y-2">
                {exploreLinks.slice(0, 3).map((item) => (
                  <FooterLink key={item.path} path={localePath(item.path)}>
                    {item.label}
                  </FooterLink>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 ">
                {t("moreTopics", "আরও বিষয়")}
              </h2>
              <div className="mt-2 h-0.5 w-8 bg-[#E5A93C]" />
              <ul className="mt-4 space-y-2">
                {exploreLinks.slice(3).map((item) => (
                  <FooterLink key={item.path} path={localePath(item.path)}>
                    {item.label}
                  </FooterLink>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 ">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left lg:px-8">
          <p className="text-xs leading-5 text-slate-500 ">
            &copy; {new Date().getFullYear()} {t("copyright", "উবায়দুল্লাহ তাসনিম। সর্বস্বত্ব সংরক্ষিত।")}
          </p>
          <div className="flex items-center justify-center gap-4 sm:justify-end">
            <Link
              to={localePath("/about")}
              className="text-xs text-slate-500 transition hover:text-[#d6982b]  "
            >
              {t("about", "পরিচয়")}
            </Link>
            <Link
              to={localePath("/UserReview")}
              className="text-xs text-slate-500 transition hover:text-[#d6982b]  "
            >
              {t("reviews", "পাঠক রিভিউ")}
            </Link>
            <Link
              to={localePath("/readers-love")}
              className="text-xs text-slate-500 transition hover:text-[#d6982b]  "
            >
              {t("readersLove", "পাঠকের ভালোবাসা")}
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label={t("scrollTop", "পাতার শুরুতে ফিরুন")}
        title={t("scrollTop", "পাতার শুরুতে ফিরুন")}
        className={cx(
          "fixed bottom-20 lg:bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center ",
          "bg-white text-slate-700 shadow-lg ring-1 ring-slate-900/10",
          "transition duration-200 hover:-translate-y-0.5 hover:text-[#d6982b] hover:shadow-xl",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]/40",
          "   ",
          showScrollButton
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <FaArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </footer>
  );
};
