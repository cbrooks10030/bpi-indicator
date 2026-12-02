import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config";
import { siteUrl, siteVariant } from "@/lib/site";
import "./globals.css";

const meta =
  siteVariant === "seo"
    ? {
        title: "BPI Fractal Indicator — Fractal Model & ICT Indicator for TradingView",
        description:
          "The BPI Fractal Indicator is a non-repainting fractal model indicator for TradingView. An ICT indicator that maps smart money concepts — C1–C4 stages, CISD and HTF candles — on any chart.",
        keywords: [
          "BPI Fractal Indicator",
          "fractal model indicator",
          "ICT indicator",
          "smart money concepts TradingView",
          "CISD indicator",
          "TradingView indicator",
        ],
        image: siteConfig.ogImages.seo,
        siteName: siteConfig.productName,
      }
    : {
        title: "BPI Trades — BPI Fractal Indicator for TradingView",
        description:
          "Professional TradingView indicator built for the Fractal Model & ATM model. Non-repainting structure, ticker-aware alerts, works on every TradingView plan.",
        keywords: ["BPI Trades", "BPI Fractal Indicator", "Fractal Model", "ATM model", "ICT", "TradingView indicator"],
        image: siteConfig.ogImages.main,
        siteName: siteConfig.brand,
      };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: meta.title, template: `%s | ${meta.siteName}` },
  description: meta.description,
  keywords: meta.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: meta.siteName,
    title: meta.title,
    description: meta.description,
    images: [{ url: meta.image, width: 1200, height: 630, alt: meta.title }],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.social.x.handle,
    title: meta.title,
    description: meta.description,
    images: [meta.image],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#070b14", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-text">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
