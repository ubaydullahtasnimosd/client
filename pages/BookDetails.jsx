import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { FiArrowLeft, FiExternalLink, FiMessageSquare } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { ErrorMessage } from "../component/layout/ErrorMessage";
import { DetailPageSkeleton } from "../component/layout/Loading";
import { SocialMedia } from "../components/layout/SocialMedia";
import { baseUrl } from "../constants/env.constants";
import { useTranslation } from "../locales/i18n";
import { CommentModal } from "../pages/CommentModal";
import { CommentsList } from "../pages/CommentsList";
import Time from "../utils/banglaDateFormatter";
import Title from "../utils/pageTitle";

const logo = "/logo.webp";
const cx = (...classes) => classes.filter(Boolean).join(" ");

const fetchBookDetails = async (id) => {
  const { data } = await axios.get(`${baseUrl}/book/${id}/`);
  return data;
};

const fetchComments = async (content_type, object_id) => {
  const { data } = await axios.get(
    `${baseUrl}/comment/content/${content_type}/${object_id}/comments/`,
  );
  return data;
};

// Unified Section Container matching Home.jsx
const SectionShell = ({ children, className = "", id }) => (
  <section id={id} className={cx("py-12 sm:py-16 lg:py-20", className)}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
      {children}
    </div>
  </section>
);

export const BookDetails = () => {
  const { t, localePath } = useTranslation("books");
  const { t: tc } = useTranslation("common");
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: book,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["book", id],
    queryFn: () => fetchBookDetails(id),
  });

  const shareUrl = `${window.location.origin}/books/${book?.sku || id}`;

  const { data: comments = [] } = useQuery({
    queryKey: ["comments", "book", book?.id],
    queryFn: () => fetchComments("book", book?.id || id),
    enabled: Boolean(book?.id),
  });

  const commentCount = comments.length;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#f5f5f5] overflow-x-hidden">
        <DetailPageSkeleton />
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
      <Title
        key="BookDetails"
        title={`${book?.bookTitle || "বইয়ের বিস্তারিত"} — উবায়দুল্লাহ তাসনিম`}
        description={book?.bookDescription}
        image={book?.bookImage}
        url={shareUrl}
        type="book"
      />

      {/* SECTION: BOOK DETAILS WITH UNIFIED SECTION SHELL */}
      <SectionShell id="book-detail">
        <CommentModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          object_id={book?.id || id}
          content_type="book"
        />

        <div className="w-full">
          {/* Top Breadcrumb Navigation */}
          <nav
            className="mb-6 sm:mb-8 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-600 "
            aria-label="পেজের অবস্থান"
          >
            <Link
              to={localePath("/books")}
              className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-[#E5A93C]   transition-colors"
            >
              <FiArrowLeft className="h-4 w-4" />
              <span>{t("breadcrumb", "বই পরিচিতি")}</span>
            </Link>
            <span className="text-stone-300 ">/</span>
            <span className="truncate max-w-[240px] sm:max-w-md font-semibold text-stone-900 ">
              {book?.bookTitle}
            </span>
          </nav>

          {/* Main Book Card */}
          <article className="overflow-hidden  border border-stone-200/80 bg-white shadow-xs   p-6 sm:p-8 lg:p-10">
            {/* Top Showcase: Book Cover (Left) + Primary Details (Right) */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-10">
              {/* Left Column: 100% Uncropped Book Cover */}
              {book?.bookImage && (
                <div className="w-full sm:w-[340px] lg:w-[380px] xl:w-[420px] shrink-0  overflow-hidden bg-stone-50  border border-stone-200/80  shadow-sm flex items-center justify-center p-3 sm:p-4">
                  <img
                    src={book.bookImage}
                    alt={book?.bookTitle || "বইয়ের প্রচ্ছদ"}
                    className="w-full h-auto max-h-[460px] object-contain  drop-shadow-md"
                    loading="eager"
                    onError={(event) => {
                      event.currentTarget.src = logo;
                    }}
                  />
                </div>
              )}

              {/* Right Column: Title, Author, Publication & Purchase Link */}
              <div className="flex-1 flex flex-col justify-start w-full">
                {/* Title with Noto Serif Bengali */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900  font-['Noto_Serif_Bengali',_serif] leading-[1.28]">
                  {book?.bookTitle || "বইয়ের শিরোনাম"}
                </h1>

                {/* Gold Divider */}
                <div className="mt-4 h-0.5 w-16 bg-[#E5A93C]" />

                {/* Meta Row */}
                <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-stone-600 ">
                  <div className="flex items-center gap-2">
                    <img
                      className="h-8 w-8  object-cover border-2 border-[#E5A93C] shadow-xs bg-slate-950"
                      src={logo}
                      alt="লোগো"
                      loading="lazy"
                    />
                    <Link
                      to={localePath("/about")}
                      className="font-semibold text-slate-800 hover:text-[#E5A93C]   transition-colors"
                    >
                      {book?.author || "উবায়দুল্লাহ তাসনিম"}
                    </Link>
                  </div>

                  <span className="text-stone-300 ">•</span>
                  <span>{Time(book?.bookCreatedAt)}</span>

                  <span className="text-stone-300 ">•</span>
                  <span className="inline-flex items-center gap-1 font-medium text-stone-700 ">
                    <FiMessageSquare className="h-3.5 w-3.5 text-[#E5A93C]" />
                    <span>{commentCount} {tc("commentSingular", "মন্তব্য")}</span>
                  </span>
                </div>

                {/* Publication & Order Info */}
                <div className="mt-6 space-y-4">
                  {book?.bookPublication && (
                    <p className="text-sm sm:text-base text-stone-700 ">
                      <strong className="font-semibold text-stone-900 ">
                        {t("publisher", "প্রকাশনা :")}
                      </strong>{" "}
                      {book.bookPublication}
                    </p>
                  )}

                  {book?.bookPurchaseLink && (
                    <div className=" border border-[#E5A93C]/30 bg-[#fdfbf7]   p-4 sm:p-5 shadow-xs">
                      <p className="text-sm sm:text-base text-stone-800  leading-relaxed">
                        <strong className="font-semibold text-stone-900 ">
                          {t("orderOnlineLabel", "বইটি অনলাইন থেকে সংগ্রহ করতে :")}
                        </strong>{" "}
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#E5A93C] hover:underline break-all inline-flex items-center gap-1 mt-1 sm:mt-0"
                          href={book.bookPurchaseLink}
                        >
                          <span>{book.bookPurchaseLink}</span>
                          <FiExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </p>
                    </div>
                  )}
                </div>

                {/* Action Bar */}
                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    type="button"
                    className="inline-flex items-center justify-center gap-2  bg-[#E5A93C] px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-stone-950 shadow-md transition-all duration-200 hover:bg-[#d6982b] hover:shadow-lg cursor-pointer"
                  >
                    <FiMessageSquare className="h-4 w-4" />
                    <span>{tc("writeComment", "মন্তব্য করুন")}</span>
                  </button>

                  <SocialMedia title={book?.bookTitle} url={shareUrl} />

                  <Link
                    to={localePath("/books")}
                    className="inline-flex items-center justify-center gap-2  border border-stone-300 bg-white px-5 py-2.5 sm:py-3 text-sm font-medium text-stone-800 shadow-xs transition hover:border-[#E5A93C] hover:text-[#E5A93C]   "
                  >
                    <FiArrowLeft className="h-4 w-4" />
                    <span>{t("allBooksBtn", "সকল বইসমূহ")}</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-8 sm:mt-10 h-px w-full bg-stone-100 " />

            {/* Description Section */}
            <section className="mt-8">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900  font-['Noto_Serif_Bengali',_serif]">
                {t("aboutBook", "বই সম্পর্কে")}
              </h2>

              <div className="mt-4 text-slate-700  text-base sm:text-lg whitespace-pre-line leading-relaxed sm:leading-9 text-justify font-['Noto_Serif_Bengali',_serif]">
                {book?.bookDescription}

                {book?.bookPurchaseLink && (
                  <div className="mt-6  border border-stone-200/80 bg-stone-50 p-4   text-sm sm:text-base text-stone-700 ">
                    {t("pdfPrefix", "বইটি PDF আকারে দেখতে")}{" "}
                    <a
                      href={book.bookPurchaseLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#E5A93C] hover:underline"
                    >
                      {t("pdfLinkText", "এই লিংকে")}
                    </a>{" "}
                    {t("pdfSuffix", "ক্লিক করুন এবং `একটু পড়ে দেখুন` বাটনে ক্লিক করুন।")}
                  </div>
                )}
              </div>
            </section>
          </article>

          {/* Comments Section Card */}
          <div className="mt-10 sm:mt-14">
            <div className=" border border-stone-200/80 bg-white p-6 sm:p-8 md:p-10 shadow-xs  ">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900  font-['Noto_Serif_Bengali',_serif] flex items-center gap-2">
                <span>{tc("commentsTitle", "মন্তব্যসমূহ")}</span>
                <span className="text-sm font-normal text-[#E5A93C]">
                  ({commentCount})
                </span>
              </h2>
              <div className="mt-3 h-0.5 w-12 bg-[#E5A93C]" />

              <div className="mt-6 sm:mt-8">
                <CommentsList content_type="book" object_id={book?.id || id} />
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </main>
  );
};
