import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Language = "en" | "ur";

interface LanguageState {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
}

/**
 * `persist` wraps the store so its value survives page reloads/tab reopens by
 * mirroring it into localStorage under the given `name` key. This is what
 * gives us the language preference sticking around, and it's the exact same
 * pattern we reuse for cart-store and branch-store below.
 */
export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "en",
      toggleLanguage: () =>
        set((state) => ({ language: state.language === "en" ? "ur" : "en" })),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "sjf-language",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
