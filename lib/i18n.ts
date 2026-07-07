import en from "@/messages/en.json";
import ur from "@/messages/ur.json";
import { useLanguageStore } from "@/store/language-store";

const MESSAGES = { en, ur } as const;

/** Reaches into a nested object using a dot path, e.g. "tracking.status.ON_WAY". */
function resolvePath(source: Record<string, unknown>, path: string): string {
  const value = path
    .split(".")
    .reduce<unknown>(
      (acc, key) =>
        typeof acc === "object" && acc !== null
          ? (acc as Record<string, unknown>)[key]
          : undefined,
      source,
    );

  return typeof value === "string" ? value : path;
}

/**
 * Static-UI-text translation hook (buttons, labels, headings). Dynamic content
 * (menu item names, branch names) is translated separately via `pickLocalized`
 * below, since that data has its own `xxx` / `xxxUr` fields per FR-C5.
 */
export function useTranslation() {
  const language = useLanguageStore((state) => state.language);

  const t = (path: string): string => resolvePath(MESSAGES[language], path);

  return { t, language };
}

/** Picks the correct bilingual field off a data object, e.g. a MenuItem or Branch. */
export function pickLocalized<T extends string>(
  language: "en" | "ur",
  english: T,
  urdu: T,
): T {
  return language === "ur" ? urdu : english;
}
