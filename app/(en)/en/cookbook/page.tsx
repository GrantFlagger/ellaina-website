import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/cookbook/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Recipes with Olive Oil",
  description: "Mediterranean recipes with olive oil: Preveza olive oil cake, briam, Greek salad, dakos, hummus and more. Cook with Ellaina and taste Greece.",
  path: "/cookbook",
});
