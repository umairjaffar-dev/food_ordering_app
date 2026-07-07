"use client";

import { useLanguageStore } from "@/store/language-store";

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguageStore();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 active:scale-95 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 dark:hover:bg-emerald-900"
      aria-label="Toggle language"
    >
      {language === "en" ? <span className="font-nastaliq">اردو</span> : "EN"}
    </button>
  );
}
