import type { Metadata } from "next";
import B2B from "@/components/B2B";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Τυποποίηση & Εμφιάλωση Ελαιολάδου για Παραγωγούς | Ellaina",
  absoluteTitle: true,
  description: "Έχετε δικό σας ελαιόλαδο; Η Ellaina αναλαμβάνει αναλύσεις, τυποποίηση, συσκευασία και μεταφορά, για να φτάσει έτοιμο στον πελάτη σας.",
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