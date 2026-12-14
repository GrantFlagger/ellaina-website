import type { Metadata } from "next";

export const SITE_URL = "https://www.ellainaoliveoil.com";
export const SITE_NAME = "Ellaina Olive Oil";
export const DEFAULT_OG_IMAGE = "/og/default.jpg";

type PageMetaInput = {
  title: string;
  description: string;
  /** Route path, e.g. "/shop". Used for the canonical URL and og:url. */
  path: string;
  /** 1200×630 image path under /public. Defaults to the brand OG image. */
  image?: string;
  imageAlt?: string;
  /** Set true to use `title` verbatim instead of the "%s | Ellaina Olive Oil" template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  /** Language of this page. `path` stays language-neutral ("/shop"); English is served under /en. */
  lang?: "el" | "en";
};

const enPath = (path: string) => (path === "/" ? "/en" : `/en${path}`);

/** hreflang alternates for a language-neutral path: Greek at the root, English under /en. */
export function languageAlternates(path: string) {
  // x-default = English: visitors whose language is neither Greek nor English
  // (e.g. a German importer) are better served by the English page.
  return { el: path, en: enPath(path), "x-default": enPath(path) };
}

/*
 * Builds a complete per-page Metadata object.
 *
 * Next.js merges metadata shallowly: a page that sets `openGraph` replaces the
 * root layout's `openGraph` entirely. So every indexable page gets the full
 * canonical + OG + Twitter set from here instead of relying on inheritance.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = SITE_NAME,
  absoluteTitle = false,
  type = "website",
  lang = "el",
}: PageMetaInput): Metadata {
  const url = lang === "en" ? enPath(path) : path;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      locale: lang === "en" ? "en_US" : "el_GR",
      alternateLocale: lang === "en" ? "el_GR" : "en_US",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/** Metadata for utility pages that must stay out of the index (auth, checkout, account). */
export function noindexMetadata(title: string): Metadata {
  return {
    title,
    robots: { index: false, follow: true },
  };
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;
