import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import WebVitals from "@/components/WebVitals";
import Script from "next/script";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import LeadTracking from "@/components/LeadTracking";
import AttributionScript from "@/components/AttributionScript";

// Headline accent face (own accent family, vault ops/font-registry.md).
// Fonts are self-hosted with next/font/local (exact latin woff2 files Google Fonts serves, same families,
// weights, styles, display and CSS variables) so builds never fetch fonts.googleapis.com: next/font/google
// randomly failed builds (vercel/next.js#99114). Google's size-adjusted fallback faces live in the global CSS.
const accent = localFont({
  src: [{ path: "./fonts/brygada-1918-600-italic-latin.woff2", weight: "600", style: "italic" }],
  declarations: [{ prop: "font-family", value: "'Brygada 1918'" }, { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-accent", display: "swap", adjustFontFallback: false, fallback: ["Brygada_1918 Fallback"],
});

// Self-hosted with size-adjusted fallbacks (next/font): the Google Fonts
// stylesheet swapped faces ~600 ms after paint and shifted the hero (CLS 0.10).
const display = localFont({
  src: [{ path: "./fonts/rubik-900-latin.woff2", weight: "900", style: "normal" }],
  declarations: [{ prop: "font-family", value: "'Rubik'" }, { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-rubik", display: "swap", adjustFontFallback: false, fallback: ["Rubik Fallback"],
});
const body = localFont({
  src: [
    { path: "./fonts/manrope-latin.woff2", weight: "300", style: "normal" },
    { path: "./fonts/manrope-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/manrope-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/manrope-latin.woff2", weight: "600", style: "normal" },
    { path: "./fonts/manrope-latin.woff2", weight: "700", style: "normal" },
    { path: "./fonts/manrope-latin.woff2", weight: "800", style: "normal" },
  ],
  declarations: [{ prop: "font-family", value: "'Manrope'" }, { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-manrope", display: "swap", adjustFontFallback: false, fallback: ["Manrope Fallback"],
});
const mono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-latin.woff2", weight: "500", style: "normal" },
  ],
  declarations: [{ prop: "font-family", value: "'JetBrains Mono'" }, { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-jetbrains", display: "swap", adjustFontFallback: false, fallback: ["JetBrains Mono Fallback"],
});

const SITE_URL = "https://www.poweredbymicah.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Powered Up LLC | Licensed Electrician | Taunton, MA | Owner-Operated",
    template: "%s | Powered Up LLC",
  },
  description:
    "Licensed, owner-operated electrical contractor serving Taunton, Brockton, Plymouth and the South Shore. New construction, remodels, panel upgrades, EV chargers. Free estimates. Call Micah directly.",
  authors: [{ name: "Powered Up LLC" }],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-32.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Powered Up LLC | Licensed Electrician | Taunton, MA",
    description:
      "Owner-operated electrical contractor — Taunton to Plymouth. Free estimates within 24 hours. When you call, you get Micah.",
    type: "website",
    url: SITE_URL,
    siteName: "Powered Up LLC",
    locale: "en_US",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Powered Up LLC | Licensed Electrician | Taunton, MA",
    description:
      "Owner-operated electrical contractor — Taunton to Plymouth. Free estimates within 24 hours. When you call, you get Micah.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "US-MA",
    "geo.placename": "Taunton, Massachusetts",
    "geo.position": "41.9001;-71.0898",
    ICBM: "41.9001, -71.0898",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F1A2E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${accent.variable} ${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        {/* The hero preload that lived here pointed at the video poster, which
            was only reachable via a CSS background and so invisible to the
            preload scanner. The hero is now a real <img fetchPriority="high">
            in the homepage markup, which the scanner finds on its own — and
            this tag sat in the root layout, so it was fetching a homepage-only
            image on every page of the site. */}
      </head>
      <body>
        <AttributionScript />
        <LeadTracking />
        <WebVitals />
        <GoogleAnalytics />
        <TopBar />
        <Nav />
        {children}
        <Footer />
        <Script src="https://signal.cjp-enterprises.com/signal-tag.js" data-slug="powered-up-llc" strategy="afterInteractive" />
      </body>
    </html>
  );
}
