import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/benefits/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Olive Oil Benefits: Uses, Storage & Diet | Ellaina",
  absoluteTitle: true,
  description:
    "Olive oil benefits in plain words: what extra virgin means, whether to use it raw or for cooking, how to store it, and answers to common questions.",
  path: "/benefits",
});
