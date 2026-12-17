import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/shop/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Greek Koroneiki Extra Virgin Olive Oil | Ellaina",
  absoluteTitle: true,
  description:
    "Discover Ellaina in 500 ml, 750 ml and 5 L. Koroneiki variety, cold pressed, with a full chemical analysis and nutrition information for every size.",
  path: "/shop",
});
