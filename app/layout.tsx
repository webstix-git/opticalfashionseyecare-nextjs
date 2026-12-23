import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import AccessibilityMenu from "@/components/AccessibilityMenu";
import BackToTop from "@/components/BackToTop";
import GoogleTag from "@/components/GoogleTag";
import GtmEventTracker from "@/components/GtmEventTracker";
import JsonLd from "@/components/JsonLd";
import PromoPopup from "@/components/PromoPopup";
import { a11yInitScript } from "@/lib/a11y-init";
import { contact } from "@/lib/content";
import { siteGraph } from "@/lib/schema";
import { seo, shareImage, siteUrl } from "@/lib/seo";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/Manrope-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-manrope",
});

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-latin.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: contact.businessName,
  title: seo.home.title,
  description: seo.home.description,
  openGraph: { siteName: contact.businessName, locale: "en_US", type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
  verification: { google: "_tBKypA8c73kcwqSk135quefs2YtL6NS3mZX3C96L20" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <GoogleTag />
        <script dangerouslySetInnerHTML={{ __html: a11yInitScript }} />
        <script
          defer
          data-site="fdd2427d24ed47ac"
          data-endpoint="https://c--35090d08-71c8-4bb1-86cf-86e94c6a308a-prod.lovable.cloud/functions/v1/track-event"
          src="https://midwestfamilyportal.com/track.js"
        />
      </head>
      <body>
        <GtmEventTracker />
        <JsonLd graph={siteGraph} />
        {children}
        <BackToTop />
        <AccessibilityMenu />
        <PromoPopup />
      </body>
    </html>
  );
}
