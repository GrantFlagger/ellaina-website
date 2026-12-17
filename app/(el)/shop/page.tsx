import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import ShopProduct   from "@/components/ShopProduct";
import ShopGuide     from "@/components/ShopGuide";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Εξαιρετικό Παρθένο Ελαιόλαδο Κορωνέικης | Ellaina",
  absoluteTitle: true,
  description:
    "Δες το ελαιόλαδο Ellaina σε 500 ml, 750 ml και 5 L. Κορωνέικη ποικιλία, ψυχρή έκθλιψη, με πλήρη χημική ανάλυση και διατροφικές πληροφορίες.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <PageTransition>
      <main className="bg-cream dark:bg-night pt-20">
        <ShopProduct />
        <ShopGuide />
      </main>
    </PageTransition>
  );
}
