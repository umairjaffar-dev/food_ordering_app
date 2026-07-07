"use client";

import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useLanguageStore } from "@/store/language-store";

/**
 * Keeps <html lang="..." dir="..."> in sync with the Zustand language store.
 * This has to run as a client-side effect because the root layout that owns
 * the <html> tag is a Server Component and can't react to client state — but
 * once mounted, this component can imperatively flip the two attributes that
 * control the whole page's text direction (NFR: Localization).
 */
function LanguageSync() {
  const language = useLanguageStore((state) => state.language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
  }, [language]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  // useState (not a module-level constant) ensures each user session gets its
  // own QueryClient instance, which matters once this app is server-rendered.
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageSync />
      {children}
    </QueryClientProvider>
  );
}
