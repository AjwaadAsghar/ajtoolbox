import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Nanum_Pen_Script } from "next/font/google";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { Analytics } from "@/components/analytics/Analytics";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { Background } from "@/components/layout/Background";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd, organizationJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

// next/font self-hosts, preloads and size-adjusts fallbacks, so no layout shift on swap.
// One family at two widths: expanded and heavy for headlines, normal for reading.
const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
// The teacher's red pen. Only for short handwritten corrections.
const pen = Nanum_Pen_Script({ subsets: ["latin"], weight: "400", variable: "--font-pen", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: Your Academy's Own LMS`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  // Google Search Console and Bing Webmaster Tools: set the tokens as env vars in Vercel.
  verification: {
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#f4f5f7",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${pen.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <JsonLd data={organizationJsonLd()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Background />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <SmoothScroll />
        <WhatsAppFloat />
        <Analytics />

        {/* ===== COOKIE CONSENT (CMP) GOES HERE, must load before ads. See ConsentBanner.tsx ===== */}
        <ConsentBanner />
        <AdSenseScript />
      </body>
    </html>
  );
}
