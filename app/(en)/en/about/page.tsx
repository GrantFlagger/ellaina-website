import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/about/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Our Story & Values",
  description: "Olive oil from all over Greece — and our own Lianolia production in Preveza. Discover the story of Ellaina and the values we work by.",
  path: "/about",
});
