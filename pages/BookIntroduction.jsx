import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useMemo, useState } from "react";
import { FiArrowRight, FiRotateCcw, FiSearch } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import { ErrorMessage } from "../component/layout/ErrorMessage";
import { CardGridSkeleton } from "../component/layout/Loading";
import { Pagination } from "../component/layout/Pagination";
import { baseUrl } from "../constants/env.constants";
import { useTranslation } from "../locales/i18n";
import Time from "../utils/banglaDateFormatter";
import Title from "../utils/pageTitle";

const API_URL = `${baseUrl}/book/`;
const Logo = "/logo.webp";

const fetchBooks = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

const cx = (...classes) => classes.filter(Boolean).join(" ");

// Unified Section Container matching Home.jsx with strictly White & #f5f5f5 backgrounds
const SectionShell = ({ children, className = "", id }) => (
  <section id={id} className={cx("py-16 sm:py-20 lg:py-24", className)}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
      {children}
    </div>
  </section>
);

// Consistent Section Header matching Home.jsx
const SectionHeader = ({ badge, title, subtitle, align = "center" }) => (
  <div
    className={cx(
      "mb-10 sm:mb-14",
      align === "center"
        ? "text-center max-w-2xl mx-auto"
        : "text-left max-w-2xl",
    )}
  >
    {badge && (
      <span className="inline-block text-xs sm:text-sm font-semibold tracking-widest text-[#E5A93C] uppercase mb-2">
        {badge}
      </span>
    )}
    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900  font-['Noto_Serif_Bengali',_serif]">
      {title}
    </h1>
    <div
      className={cx(
        "mt-3 h-0.5 w-16 bg-[#E5A93C]",
        align === "center" && "mx-auto",
      )}
    />
    {subtitle && (
      <p className="mt-3.5 text-sm sm:text-base text-slate-600 ">
        {subtitle}
      </p>
    )}
  </div>
);

const BookCard = ({ book, localePath, readFullText }) => {
  const { bookImage, bookTitle, bookCreatedAt, bookDescription } = book;

  return (
    <article
      className={cx(
        "group flex h-full flex-col overflow-hidden  border",
        "border-stone-200/80 bg-white shadow-xs transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-md hover:border-[#E5A93C]/60",
        " ",
      )}
    >
      {/* Book Cover Image - Unobstructed, clear and full width */}
      <Link
        to={localePath(`/books/${book.sku}`)}
        className="relative block w-full aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-stone-100  border-b border-stone-200/60 "
        aria-label={`${bookTitle} সম্পর্কে পড়ুন`}
      >
        <img
          src={bookImage || Logo}
          alt={bookTitle}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = Logo;
          }}
        />
      </Link>

      {/* Book Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Link
          to={localePath(`/books/${book.sku}`)}
          className="text-lg sm:text-xl font-bold tracking-tight text-slate-900  font-['Noto_Serif_Bengali',_serif] line-clamp-2 leading-snug group-hover:text-[#E5A93C] transition-colors"
        >
          {bookTitle}
        </Link>

        <p className="mt-2 text-xs sm:text-sm text-stone-500  flex items-center gap-1.5">
          <span className="font-medium text-stone-700 ">
            {book.author || "উবায়দুল্লাহ তাসনিম"}
          </span>
          <span>•</span>
          <span>{Time(bookCreatedAt)}</span>
        </p>

        {/* Description Excerpt */}
        <p className="mt-3 text-sm leading-relaxed text-slate-600  text-justify line-clamp-3">
          {bookDescription?.slice(0, 120)}.....
        </p>

        {/* CTA Button */}
        <div className="mt-auto pt-5">
          <Link
            to={localePath(`/books/${book.sku}`)}
            className="inline-flex w-full items-center justify-center gap-2  bg-[#E5A93C] px-5 py-2.5 text-sm font-semibold text-stone-950 shadow-xs transition-all duration-200 hover:bg-[#d6982b] hover:shadow-md cursor-pointer"
          >
            <span>{readFullText}</span>
            <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export const BookIntroduction = () => {
  const { t, localePath } = useTranslation("books");
  const { t: tc } = useTranslation("common");
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = parseInt(searchParams.get("page") || "1", 10);
  const currentPage = !isNaN(pageParam) && pageParam >= 1 ? pageParam : 1;
  const PAGE_SIZE = 9;

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("latest"); // "latest", "oldest", "title"

  const { data: books, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["books"],
    queryFn: fetchBooks,
  });

  // Filtered and sorted books
  const filteredBooks = useMemo(() => {
    if (!books) return [];
    let list = [...books];

    // Live search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (b) =>
          b.bookTitle?.toLowerCase().includes(q) ||
          b.bookDescription?.toLowerCase().includes(q) ||
          b.author?.toLowerCase().includes(q) ||
          b.bookPublication?.toLowerCase().includes(q),
      );
    }

    // Sort filter
    if (sortBy === "latest") {
      list.sort((a, b) => new Date(b.bookCreatedAt || 0) - new Date(a.bookCreatedAt || 0));
    } else if (sortBy === "oldest") {
      list.sort((a, b) => new Date(a.bookCreatedAt || 0) - new Date(b.bookCreatedAt || 0));
    } else if (sortBy === "title") {
      list.sort((a, b) => (a.bookTitle || "").localeCompare(b.bookTitle || "", "bn"));
    }

    return list;
  }, [books, searchQuery, sortBy]);

  // Paginated books for current page (9 items per page)
  const paginatedBooks = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filteredBooks.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredBooks, currentPage]);

  const isFiltering = searchQuery.trim().length > 0 || sortBy !== "latest";

  const setCurrentPage = (page) => {
    if (currentPage === page) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (page <= 1) {
          next.delete("page");
        } else {
          next.set("page", page.toString());
        }
        return next;
      },
      { replace: true },
    );
  };

  const handleReset = () => {
    setSearchQuery("");
    setSortBy("latest");
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", page.toString());
      return next;
    });
    const el = document.getElementById("books");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#f5f5f5] overflow-x-hidden">
        <SectionShell id="books" className="bg-[#f5f5f5]">
          <CardGridSkeleton showFilterBar aspectClass="aspect-[3/4]" />
        </SectionShell>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-[#f5f5f5]  py-24">
        <div className="max-w-xl mx-auto px-4">
          <ErrorMessage message={error?.message} onRetry={refetch} />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f5]  text-slate-900  overflow-x-hidden">
      <Title key="BookIntroduction" title={t("pageTitle", "বই পরিচিতি — উবায়দুল্লাহ তাসনিম")} />

      {/* SECTION: BOOKS SHOWCASE WITH UNIFIED SECTION SHELL & HEADER */}
      <SectionShell id="books" className="bg-[#f5f5f5] ">
        <SectionHeader
          badge={t("badge", "বই পরিচিতি")}
          title={t("title", "উবায়দুল্লাহ তাসনিম এর সমস্ত বই")}
          subtitle={t("subtitle", "লেখকের প্রকাশিত বইগুলোর সংক্ষিপ্ত পরিচিতি ও বিস্তারিত তথ্য এখানে পাবেন।")}
          align="center"
        />

        {/* FILTERING & SEARCH CONTROLS BAR */}
        <div className="mb-8 sm:mb-12  border border-stone-200/80 bg-white p-4 sm:p-5 shadow-xs  ">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            {/* Search Input Box */}
            <div className="relative flex-1">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={t("searchPlaceholder", "বইয়ের শিরোনাম, বিবরণ বা প্রকাশনী দিয়ে খুঁজুন...")}
                className={cx(
                  "h-11 w-full  border pl-10 pr-4 text-xs sm:text-sm shadow-xs transition",
                  "border-stone-200 bg-stone-50/50 text-stone-900 placeholder:text-stone-400",
                  "focus:border-[#E5A93C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E5A93C]/30",
                  "   ",
                )}
              />
            </div>

            {/* Sort Dropdown & Reset */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-stone-500 ">
                <span className="hidden sm:inline">{tc("sortLabel", "সাজান:")}</span>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={cx(
                    "h-11  border px-3 text-xs sm:text-sm font-medium shadow-xs transition cursor-pointer",
                    "border-stone-200 bg-stone-50/50 text-stone-800",
                    "focus:border-[#E5A93C] focus:outline-none focus:ring-2 focus:ring-[#E5A93C]/30",
                    "  ",
                  )}
                >
                  <option value="latest">{tc("sortNewest", "সর্বশেষ প্রকাশিত")}</option>
                  <option value="oldest">{tc("sortOldest", "পুরাতন থেকে নতুন")}</option>
                  <option value="title">{tc("sortTitleAsc", "শিরোনাম অনুসারে (ক-হ)")}</option>
                </select>
              </div>

              {isFiltering && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-11 items-center gap-1.5  border border-stone-200 bg-stone-100 px-3.5 text-xs sm:text-sm font-medium text-stone-700 transition hover:border-[#E5A93C] hover:text-[#E5A93C]    cursor-pointer"
                  title={tc("resetFilters", "ফিল্টার রিসেট করুন")}
                >
                  <FiRotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{tc("resetFilters", "রিসেট")}</span>
                </button>
              )}
            </div>
          </div>

          {/* Results Counter */}
          <div className="mt-3 flex items-center justify-between text-xs text-stone-500  pt-3 border-t border-stone-100 ">
            <span>
              {tc("totalLabel", "মোট")} <strong className="font-semibold text-stone-800 ">{filteredBooks.length}</strong> {t("unit", "টি বই")}
              {filteredBooks.length >= 10 && (
                <span className="text-[#E5A93C] font-medium ml-1.5">
                  ({tc("pageLabel", "পৃষ্ঠা")} {currentPage} / {Math.ceil(filteredBooks.length / PAGE_SIZE)})
                </span>
              )}
              {books?.length && filteredBooks.length !== books.length ? ` • ${tc("ofTotalPrefix", "সর্বমোট")} ${books.length}` : ""}
            </span>

            {searchQuery && (
              <span className="text-[#E5A93C] truncate max-w-[200px] sm:max-w-xs">
                {tc("searchQueryLabel", "অনুসন্ধান:")} "{searchQuery}"
              </span>
            )}
          </div>
        </div>

        {/* BOOKS GRID OR EMPTY RESULT */}
        {!filteredBooks.length ? (
          <div className="mt-8  border border-stone-200/80 bg-white p-10 text-center shadow-xs  ">
            <p className="text-base text-stone-600 ">
              {searchQuery ? `${t("noMatch", "কোনো বই খুঁজে পাওয়া যায়নি।")} ("${searchQuery}")` : t("empty", "এখনও কোনো বইয়ের পরিচিতি প্রকাশ করা হয়নি।")}
            </p>
            {isFiltering && (
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 inline-flex items-center gap-1.5  bg-[#E5A93C] px-5 py-2.5 text-xs sm:text-sm font-semibold text-stone-950 shadow-xs hover:bg-[#d6982b] transition cursor-pointer"
              >
                <FiRotateCcw className="h-3.5 w-3.5" />
                <span>{tc("resetAllFilters", "সকল ফিল্টার রিসেট করুন")}</span>
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  localePath={localePath}
                  readFullText={tc("readMore", "পুরোটা পড়ুন")}
                />
              ))}
            </div>

            {/* Pagination aligned to the right side (automatically disabled/hidden if <= 9 items) */}
            <Pagination
              currentPage={currentPage}
              totalItems={filteredBooks.length}
              pageSize={PAGE_SIZE}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </SectionShell>
    </main>
  );
};
