import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/shipping/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Shipping & Returns",
  description: "How Ellaina Olive Oil ships orders, what the delivery times and shipping costs are, and how withdrawals, returns and refunds work.",
  path: "/shipping",
});
