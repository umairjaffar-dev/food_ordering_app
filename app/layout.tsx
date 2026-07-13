import type { Metadata } from "next";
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
      </body>
    </html>
  );
}
