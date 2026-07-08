"use client";

import { useLanguageStore } from "@/store/language-store";

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguageStore();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="shrink-0 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-semibold text-accent transition hover:bg-accent/10 active:scale-95"
      aria-label="Toggle language"
    >
      {language === "en" ? <span className="font-nastaliq">اردو</span> : "EN"}
    </button>
  );
}
