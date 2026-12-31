import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content/site";
import { siteUrl } from "@/content/url";
import "./globals.css";

const sans = localFont({ src: "./fonts/inter.woff2", weight: "400 600", variable: "--font-sans" });
const serif = localFont({
  src: "./fonts/instrument-serif.woff2",
  weight: "400",
  variable: "--font-serif",
  adjustFontFallback: "Times New Roman",
});
// Only used far down the page, so it is not preloaded.
const serifItalic = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-serif-italic",
  preload: false,
  adjustFontFallback: "Times New Roman",
});
// Handwriting. Subset to a-z, 0-9 and basic punctuation to keep it small.
const hand = localFont({ src: "./fonts/caveat.woff2", weight: "400 700", variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${serif.variable} ${serifItalic.variable} ${hand.variable}`}
    >
      <body>
        {children}
        <Suspense>
          <SmoothScroll />
        </Suspense>
      </body>
    </html>
  );
}
