import type { MetadataRoute } from "next";
import { SITE_URL, languageAlternates } from "@/lib/seo";
import { PRODUCT_SIZES } from "@/lib/products";
import { RECIPES } from "@/lib/recipes";
import { GUIDES } from "@/lib/guides";

// Indexable routes only — noindexed pages (auth, checkout, profile) are left out.
const STATIC_ROUTES = [
  "",
  "/shop",
  "/about",
  "/benefits",
  "/cookbook",
  "/sustainability",
  "/b2b",
  "/b2b/wholesale",
  "/b2b/restaurants",
  "/contact",
  "/guide",
  "/shipping",
  "/privacy",
  "/terms",
];

// Date of the last real content change. Bump it when page content changes, so
// Google keeps trusting lastmod (a build-time `new Date()` changes on every deploy).
const CONTENT_UPDATED = new Date("2026-12-14");

// Static pages changed after CONTENT_UPDATED.
const ROUTE_UPDATED: Record<string, string> = {
  "": "2026-12-18",
  "/about": "2026-12-18",
  "/shop": "2026-12-18",
  "/benefits": "2026-12-15",
  "/cookbook": "2026-12-15",
  "/b2b": "2026-12-18",
  "/b2b/wholesale": "2026-12-18",
  "/b2b/restaurants": "2026-12-18",
};

type Entry = { path: string; lastModified: Date };

// Each page is listed in both languages (Greek at the root, English under /en),
// and every entry carries the hreflang alternates of the pair.
const withLanguages = ({ path, lastModified }: Entry): MetadataRoute.Sitemap => {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path || "/")).map(([k, v]) => [k, `${SITE_URL}${v === "/" ? "" : v}`]),
  );
  return [languages.el, languages.en].map((url) => ({ url, lastModified, alternates: { languages } }));
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  const entries: Entry[] = [
    ...STATIC_ROUTES.map((path) => ({
      path,
      lastModified: ROUTE_UPDATED[path] ? new Date(ROUTE_UPDATED[path]) : lastModified,
    })),
    // Product pages change together with the shop page.
    ...PRODUCT_SIZES.map((p) => ({ path: `/shop/${p.id}`, lastModified: new Date(ROUTE_UPDATED["/shop"]) })),
    ...RECIPES.map((r) => ({ path: `/cookbook/${r.id}`, lastModified: r.updated ? new Date(r.updated) : lastModified })),
    ...GUIDES.map((g) => ({ path: `/guide/${g.id}`, lastModified: new Date(g.updated) })),
  ];
  return entries.flatMap(withLanguages);
}
