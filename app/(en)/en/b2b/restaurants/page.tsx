import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/b2b/restaurants/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Olive Oil for Restaurants",
  description: "Olive oil for restaurants: elegant table bottles with your restaurant's name or logo. Ellaina takes care of lab analysis, bottling and delivery.",
  path: "/b2b/restaurants",
});
