import type { Metadata } from "next";
import GuideIndex from "@/components/GuideIndex";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Οδηγοί Ελαιολάδου: Ποικιλίες & Περιοχές",
  description:
    "Οδηγοί της Ellaina για το ελληνικό ελαιόλαδο: ποικιλίες ελιάς, περιοχές παραγωγής και πρακτικές συμβουλές για να διαλέγεις και να φυλάς σωστά το λάδι σου.",
  path: "/guide",
});

export default function GuidesPage() {
  return (
    <>
      <div className="h-20 w-full bg-cream dark:bg-night md:h-24" aria-hidden />
      <main className="bg-cream dark:bg-night">
        <GuideIndex />
      </main>
    </>
  );
}
