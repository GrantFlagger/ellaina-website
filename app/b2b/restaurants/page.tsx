import type { Metadata } from "next";
import B2BRestaurants from "@/components/B2BRestaurants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Ελαιόλαδο για Εστιατόρια",
  description: "Χονδρική ελαιολάδου για εστιατόρια και HoReCa: private label, επαγγελματική συσκευασία και σταθερή ποιότητα από την Ellaina.",
  path: "/b2b/restaurants",
});

export default function B2BRestaurantsPage() {
  return (
    <>
      <div className="h-20 w-full bg-cream dark:bg-night md:h-24" aria-hidden />
      <main className="bg-cream dark:bg-night">
        <B2BRestaurants />
      </main>
    </>
  );
}