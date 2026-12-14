import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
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

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  return [
    ...STATIC_ROUTES.map((path) => ({ url: `${SITE_URL}${path}`, lastModified })),
    ...PRODUCT_SIZES.map((p) => ({ url: `${SITE_URL}/shop/${p.id}`, lastModified })),
    ...RECIPES.map((r) => ({ url: `${SITE_URL}/cookbook/${r.id}`, lastModified })),
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/guide/${g.id}`, lastModified: new Date(g.updated) })),
  ];
}
