import { useTranslation } from "../../locales/i18n";

export const EmptyState = ({ title, message }) => {
  const { t } = useTranslation("common");
  const resolvedTitle = title || t("emptyTitle", "কোনো ডাটা পাওয়া যায়নি");
  const resolvedMessage = message || t("emptyMessage", "এই পেজের কনটেন্ট পরে যুক্ত করা হবে।");

  return (
    <div
      className="mx-auto flex max-w-xl flex-col items-center justify-center  border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center shadow-sm  "
      role="status"
      aria-live="polite"
    >
      <div
        className="flex h-14 w-14 items-center justify-center  bg-slate-100 text-2xl font-semibold text-slate-500  "
        aria-hidden="true"
      >
        !
      </div>

      <h2 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 ">
        {resolvedTitle}
      </h2>

      <p className="mt-2 text-sm leading-6 text-slate-600 ">
        {resolvedMessage}
      </p>
    </div>
  );
};
