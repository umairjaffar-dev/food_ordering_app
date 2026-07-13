import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { Providers } from "./providers";

// Display font for headings — see app/globals.css `--font-display`. Fraunces
// gives the warm, characterful look the design system calls for, instead of
// a generic geometric sans.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700"],
});

// Body font — see app/globals.css `--font-body`. Clean and highly readable
// at small sizes (menu descriptions, captions, form labels).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Urdu is written in the Nastaliq calligraphic style, not the more common
// Naskh style most "Arabic-script" fonts default to — Latin fonts don't cover
// Urdu's script at all. globals.css swaps the body to this font whenever
// <html lang="ur"> is set (see LanguageSync in providers.tsx).
const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  variable: "--font-noto-nastaliq",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Food Ordering App",
  description: "Multi-branch food ordering & delivery platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${notoNastaliqUrdu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
        <footer className="border-t border-border bg-background/95 px-4 py-3 sm:px-6">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
            <p className="text-xs text-foreground-muted">Role access</p>
            <nav className="flex items-center gap-2 text-sm">
              <Link
                href="/admin/login"
                className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold text-foreground transition hover:border-accent/40 hover:text-accent"
              >
                Admin
              </Link>
              <Link
                href="/super-admin/login"
                className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold text-foreground transition hover:border-accent/40 hover:text-accent"
              >
                Super Admin
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
