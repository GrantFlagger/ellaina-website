import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/shop/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Buy Greek Extra Virgin Olive Oil",
  description: "Order Ellaina in 500 ml, 750 ml or 5 L. Koroneiki variety, cold pressed, with a full chemical analysis and nutrition information for every bottle.",
  path: "/shop",
});
