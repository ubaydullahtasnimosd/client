const cx = (...classes) => classes.filter(Boolean).join(" ");

/**
 * Base shimmer skeleton block.
 */
export const SkeletonBlock = ({ className = "" }) => (
  <div
    className={cx("skeleton-shimmer", className)}
    aria-hidden="true"
  />
);

/**
 * Shared centered section header skeleton.
 */
const SectionHeaderSkeleton = ({ align = "center" }) => (
  <div
    className={cx(
      "mb-10 sm:mb-12 flex flex-col",
      align === "center" ? "items-center text-center" : "items-start text-left"
    )}
  >
    <SkeletonBlock className="h-5 w-24 mb-3" />
    <SkeletonBlock className="h-8 sm:h-10 w-64 sm:w-80 mb-3" />
    <SkeletonBlock className="h-4 w-full max-w-md mb-1.5" />
    <SkeletonBlock className="h-4 w-3/4 max-w-sm" />
  </div>
);

/**
 * Default Loading component — renders a pure shimmer Skeleton Screen (no spinner/text).
 */
export const Loading = ({ size = "large", fullScreen = false, className = "" }) => {
  if (size === "small") {
    return (
      <div
        className={cx("w-full space-y-2.5", className)}
        role="status"
        aria-live="polite"
        aria-label="কনটেন্ট লোড হচ্ছে"
      >
        <SkeletonBlock className="h-4 w-3/4" />
        <SkeletonBlock className="h-3.5 w-1/2" />
      </div>
    );
  }

  return (
    <div
      className={cx(
        "w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
        fullScreen ? "min-h-[70vh] py-16 sm:py-20" : "py-8 sm:py-12",
        className
      )}
      role="status"
      aria-live="polite"
      aria-label="কনটেন্ট লোড হচ্ছে"
    >
      <SectionHeaderSkeleton align="center" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="border border-stone-200/80 bg-white overflow-hidden shadow-xs"
          >
            <SkeletonBlock className="w-full aspect-[16/10]" />
            <div className="p-5 space-y-3">
              <SkeletonBlock className="h-5 w-4/5" />
              <SkeletonBlock className="h-3.5 w-full" />
              <SkeletonBlock className="h-3.5 w-2/3" />
              <div className="pt-2 flex items-center justify-between">
                <SkeletonBlock className="h-3 w-20" />
                <SkeletonBlock className="h-4 w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const LoadingSpinner = Loading;

/**
 * Card grid skeleton for list pages (Books, Articles, Life Lessons, ReadersLove, etc.).
 */
export const CardGridSkeleton = ({
  columns = 3,
  count = 6,
  showHeader = true,
  showFilterBar = false,
  aspectClass = "aspect-[16/10]",
  compact = false,
}) => {
  const gridCols =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
      : columns === 2
      ? "grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
      : "grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div
      className="w-full"
      role="status"
      aria-live="polite"
      aria-label="কনটেন্ট লোড হচ্ছে"
    >
      {showHeader && <SectionHeaderSkeleton align="center" />}

      {showFilterBar && (
        <div className="mb-8 sm:mb-12 border border-stone-200/80 bg-white p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            <SkeletonBlock className="h-11 flex-1" />
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <SkeletonBlock className="h-11 w-36" />
              <SkeletonBlock className="h-11 w-24" />
            </div>
          </div>
        </div>
      )}

      <div className={cx("grid w-full", gridCols)}>
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className="flex flex-col overflow-hidden border border-stone-200/80 bg-white shadow-xs"
          >
            <SkeletonBlock className={cx("w-full border-b border-stone-200/60", aspectClass)} />
            {compact ? (
              <div className="p-3.5 sm:p-4 flex items-center justify-between">
                <SkeletonBlock className="h-3.5 w-24" />
                <SkeletonBlock className="h-4 w-4" />
              </div>
            ) : (
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2.5">
                  <SkeletonBlock className="h-3 w-24" />
                  <SkeletonBlock className="h-5 w-4/5" />
                  <SkeletonBlock className="h-3.5 w-full" />
                  <SkeletonBlock className="h-3.5 w-5/6" />
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <SkeletonBlock className="h-3.5 w-20" />
                  <SkeletonBlock className="h-4 w-20" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Video gallery skeleton for Miscellaneous page (2-column 16:9 cards).
 */
export const VideoGridSkeleton = ({ count = 4 }) => (
  <div
    className="w-full"
    role="status"
    aria-live="polite"
    aria-label="ভিডিও লোড হচ্ছে"
  >
    <SectionHeaderSkeleton align="center" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="border border-stone-200/80 bg-white overflow-hidden shadow-xs"
        >
          <SkeletonBlock className="w-full aspect-video" />
          <div className="p-5 space-y-2.5">
            <SkeletonBlock className="h-5 w-3/4" />
            <SkeletonBlock className="h-3.5 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Detail page skeleton for BookDetails, ArticlesDetails, LifeLessonsDetails, etc.
 */
export const DetailPageSkeleton = () => (
  <div
    className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full"
    role="status"
    aria-live="polite"
    aria-label="বিস্তারিত তথ্য লোড হচ্ছে"
  >
    {/* Breadcrumb */}
    <div className="mb-6 sm:mb-8 flex items-center gap-2">
      <SkeletonBlock className="h-4 w-28" />
      <SkeletonBlock className="h-4 w-3" />
      <SkeletonBlock className="h-4 w-44" />
    </div>

    {/* Main Detail Card */}
    <div className="border border-stone-200/80 bg-white shadow-xs p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-10">
        {/* Left Image Box */}
        <div className="w-full sm:w-[340px] lg:w-[380px] xl:w-[420px] shrink-0 border border-stone-200/80 bg-stone-50 p-3 sm:p-4">
          <SkeletonBlock className="w-full aspect-[3/4] max-h-[420px]" />
        </div>

        {/* Right Title, Meta & Action Buttons */}
        <div className="flex-1 w-full space-y-5">
          <SkeletonBlock className="h-8 sm:h-10 w-4/5" />
          <div className="flex flex-wrap gap-3">
            <SkeletonBlock className="h-5 w-32" />
            <SkeletonBlock className="h-5 w-28" />
            <SkeletonBlock className="h-5 w-24" />
          </div>
          <div className="space-y-2.5 pt-2">
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-4 w-11/12" />
            <SkeletonBlock className="h-4 w-4/5" />
          </div>
          <div className="pt-4 flex flex-wrap gap-3">
            <SkeletonBlock className="h-11 w-36" />
            <SkeletonBlock className="h-11 w-36" />
            <SkeletonBlock className="h-11 w-28" />
          </div>
        </div>
      </div>

      {/* Body Paragraphs */}
      <div className="mt-10 pt-8 border-t border-stone-200/70 space-y-3">
        <SkeletonBlock className="h-5 w-40 mb-4" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-10/12" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-3/4" />
      </div>
    </div>
  </div>
);

/**
 * Horizontal book showcase skeleton for Home.jsx.
 */
export const BookShowcaseSkeleton = () => (
  <div
    className="px-9 sm:px-14 w-full"
    role="status"
    aria-live="polite"
    aria-label="বইসমূহ লোড হচ্ছে"
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className={cx(
            "flex flex-col border border-stone-200/80 bg-white p-4 shadow-xs",
            idx >= 1 ? "hidden sm:flex" : "",
            idx >= 2 ? "sm:hidden lg:flex" : ""
          )}
        >
          <SkeletonBlock className="w-full aspect-[3/4] mb-4" />
          <SkeletonBlock className="h-5 w-4/5 mb-2" />
          <SkeletonBlock className="h-3.5 w-1/2 mb-3" />
          <SkeletonBlock className="h-9 w-full mt-auto" />
        </div>
      ))}
    </div>
  </div>
);

/**
 * Biography section skeleton for AboutAuthor.jsx.
 */
export const BiographySkeleton = () => (
  <div
    className="w-full"
    role="status"
    aria-live="polite"
    aria-label="লেখক পরিচিতি লোড হচ্ছে"
  >
    <SectionHeaderSkeleton align="left" />
    <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
      <div className="w-full lg:w-4/12 flex flex-col items-center lg:items-start">
        <SkeletonBlock className="h-48 w-48 sm:h-60 sm:w-60 md:h-64 md:w-64 lg:h-72 lg:w-72 border-2 border-[#E5A93C]/40" />
        <div className="mt-6 flex flex-wrap gap-2">
          <SkeletonBlock className="h-8 w-20" />
          <SkeletonBlock className="h-8 w-24" />
          <SkeletonBlock className="h-8 w-20" />
        </div>
      </div>
      <div className="w-full lg:w-8/12 bg-white border border-stone-200/80 p-6 sm:p-8 space-y-3">
        <SkeletonBlock className="h-6 w-48 mb-4" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-11/12" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-4/5" />
        <div className="pt-4 space-y-2.5">
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-5/6" />
        </div>
      </div>
    </div>
  </div>
);

/**
 * Reviews grid skeleton for UserReview.jsx.
 */
export const ReviewsGridSkeleton = ({ count = 4 }) => (
  <div
    className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 w-full"
    role="status"
    aria-live="polite"
    aria-label="রিভিউ লোড হচ্ছে"
  >
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="border border-stone-200/80 bg-white p-6 sm:p-8 shadow-xs space-y-5"
      >
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-10 w-10 sm:h-11 sm:w-11 shrink-0" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-4 w-32" />
              <SkeletonBlock className="h-3 w-24" />
            </div>
          </div>
          <SkeletonBlock className="h-6 w-24" />
        </div>
        <div className="space-y-2.5">
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-3/4" />
        </div>
      </div>
    ))}
  </div>
);

/**
 * Comments list skeleton for CommentsList.jsx.
 */
export const CommentsSkeleton = ({ count = 3 }) => (
  <div
    className="space-y-4 w-full"
    role="status"
    aria-live="polite"
    aria-label="মন্তব্য লোড হচ্ছে"
  >
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="border border-stone-200/80 bg-white p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-9 w-9 shrink-0" />
          <div className="space-y-1.5">
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-3 w-20" />
          </div>
        </div>
        <div className="space-y-2 pl-12">
          <SkeletonBlock className="h-3.5 w-full" />
          <SkeletonBlock className="h-3.5 w-4/5" />
        </div>
      </div>
    ))}
  </div>
);

/**
 * Visit count stats card skeleton for VisitCount.jsx.
 */
export const VisitCountSkeleton = () => (
  <div
    className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10"
    role="status"
    aria-live="polite"
    aria-label="পরিসংখ্যান লোড হচ্ছে"
  >
    <div className="border border-slate-200/70 bg-white p-6 md:p-8 shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <SkeletonBlock className="h-6 w-44" />
          <SkeletonBlock className="h-4 w-64" />
        </div>
        <SkeletonBlock className="h-12 w-12" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SkeletonBlock className="h-24 w-full" />
        <SkeletonBlock className="h-24 w-full" />
        <SkeletonBlock className="h-24 w-full" />
      </div>
    </div>
  </div>
);
