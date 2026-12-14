import type { Metadata } from "next";
import B2B from "@/components/B2B";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "B2B & Χονδρική Ελαιολάδου",
  description: "Χονδρική ελαιολάδου από την Ελλάδα: η Ellaina συνεργάζεται με εισαγωγείς, καταστήματα και επιχειρήσεις. Γνήσιο ελληνικό εξαιρετικό παρθένο.",
  path: "/b2b",
});

export default function B2BPage() {
  return (
    <>
      <div className="h-20 w-full bg-cream dark:bg-night md:h-24" aria-hidden />
      <main className="bg-cream dark:bg-night">
        <B2B />
      </main>
    </>
  );
}