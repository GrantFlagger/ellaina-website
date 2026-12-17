import type { Metadata } from "next";
import B2BWholesale from "@/components/B2BWholesale";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Χονδρική Ελαιολάδου για Καταστήματα & Ξενοδοχεία | Ellaina",
  absoluteTitle: true,
  description: "Χονδρική ελαιολάδου από την Ελλάδα για καταστήματα, ξενοδοχεία και εισαγωγείς. Εξαιρετικό παρθένο με εργαστηριακή ανάλυση. Ζητήστε προσφορά.",
  path: "/b2b/wholesale",
});

export default function B2BWholesalePage() {
  return (
    <>
      <div className="h-20 w-full bg-cream dark:bg-night md:h-24" aria-hidden />
      <main className="bg-cream dark:bg-night">
        <B2BWholesale />
      </main>
    </>
  );
}
