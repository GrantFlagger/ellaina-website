import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import type { Lang } from "@/lib/translations";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, absoluteUrl } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import "@/app/globals.css";

/*
 * Shared <html> shell for the two root layouts: app/(el)/layout.tsx (Greek, at
 * the site root) and app/(en)/layout.tsx (English, under /en). Two root layouts
 * give each language its own static <html lang>.
 */

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-inter",
  display: "swap",
});

const DEFAULTS = {
  el: {
    title: "Ellaina — Ελληνικό Εξαιρετικό Παρθένο Ελαιόλαδο",
    description:
      "Εξαιρετικό παρθένο ελαιόλαδο Κορωνέικης, ψυχρής έκθλιψης, οξύτητα 0,24%, πιστοποιημένο από διαπιστευμένο εργαστήριο. Διαθέσιμο σε 500 ml, 750 ml, 5 L.",
    locale: "el_GR",
  },
  en: {
    title: "Ellaina — Greek Extra Virgin Olive Oil",
    description:
      "Koroneiki extra virgin olive oil, cold pressed, acidity 0.24%, certified by an accredited laboratory. Available in 500 ml, 750 ml and 5 L bottles.",
    locale: "en_US",
  },
} as const;

export function rootMetadata(lang: Lang): Metadata {
  const d = DEFAULTS[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d.title, template: `%s | ${SITE_NAME}` },
    description: d.description,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    // Carried over from the old Wix site so Search Console ownership survives.
    verification: { google: "-3S7tlqdI1lJdY5_W1pvwrIugvg3-WgxocjZY_OKud0" },
    openGraph: {
      type: "website",
      locale: d.locale,
      siteName: SITE_NAME,
      title: d.title,
      description: d.description,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.title,
      description: d.description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: { index: true, follow: true },
  };
}

function organizationJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "Ellaina",
        url: SITE_URL,
        logo: absoluteUrl("/images/logo.png"),
        email: "info@ellainaoliveoil.com",
        telephone: "+306987657362",
        address: {
          "@type": "PostalAddress",
          streetAddress: lang === "el" ? "Φρύνης 21" : "Frynis 21",
          addressLocality: lang === "el" ? "Αθήνα" : "Athens",
          addressRegion: lang === "el" ? "Αττική" : "Attica",
          addressCountry: "GR",
        },
        sameAs: ["https://www.instagram.com/ellaina_olive.oil/"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}${localePath("/", lang) === "/" ? "" : "/en"}/#website`,
        url: absoluteUrl(localePath("/", lang)),
        name: SITE_NAME,
        alternateName: "Ellaina",
        inLanguage: lang,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export default function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning className={`dark ${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <JsonLd data={organizationJsonLd(lang)} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-secondary focus:px-5 focus:py-2.5 focus:font-body focus:text-sm focus:font-semibold focus:text-bark"
        >
          {lang === "el" ? "Μετάβαση στο περιεχόμενο" : "Skip to content"}
        </a>
        <Providers lang={lang}>
          <Navbar />
          <div id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
