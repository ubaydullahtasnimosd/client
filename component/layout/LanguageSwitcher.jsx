import { useEffect, useRef, useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import { useLanguage } from "../../locales/i18n";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const BdFlag = () => (
  <svg
    className="h-3.5 w-5 rounded-[2px] shrink-0 shadow-xs"
    viewBox="0 0 20 14"
    aria-hidden="true"
  >
    <rect width="20" height="14" fill="#006A4E" />
    <circle cx="9" cy="7" r="4" fill="#F42A41" />
  </svg>
);

const UkFlag = () => (
  <svg
    className="h-3.5 w-5 rounded-[2px] shrink-0 shadow-xs"
    viewBox="0 0 60 30"
    aria-hidden="true"
  >
    <clipPath id="uk-clip">
      <path d="M0,0 v30 h60 v-30 z" />
    </clipPath>
    <g clipPath="url(#uk-clip)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </g>
  </svg>
);

const LANGUAGES = [
  { code: "bn", label: "BAN", flag: <BdFlag /> },
  { code: "en", label: "ENG", flag: <UkFlag /> },
];

export const LanguageSwitcher = ({ className = "" }) => {
  const { lang, switchLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={wrapRef} className={cx("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="ভাষা পরিবর্তন করুন / Change language"
        className={cx(
          "inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border transition cursor-pointer",
          "border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50 text-xs sm:text-sm font-semibold"
        )}
      >
        {current.flag}
        <span>{current.label}</span>
        <HiChevronDown
          className={cx(
            "h-3.5 w-3.5 text-slate-500 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          className="absolute right-0 mt-2 w-32 rounded-xl border border-slate-200 bg-white shadow-xl py-1 z-50 overflow-hidden"
        >
          {LANGUAGES.map(({ code, label, flag }) => {
            const isActive = code === lang;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  setOpen(false);
                  if (code !== lang) switchLanguage(code);
                }}
                className={cx(
                  "w-full flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer",
                  isActive
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <span className="flex items-center gap-2">
                  {flag}
                  <span>{label}</span>
                </span>
                {isActive && (
                  <span className="h-2 w-2 rounded-full bg-emerald-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
