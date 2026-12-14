"use client";

import Link from "@/components/LocaleLink";
import { useLanguage } from "@/context/LanguageContext";
import { GUIDES } from "@/lib/guides";

export default function GuideIndex() {
  const { lang } = useLanguage();
  const l = lang as "el" | "en";

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="font-body text-xs font-semibold uppercase tracking-[0.26em] text-secondary">
        {l === "el" ? "Μάθε για το ελαιόλαδο" : "Learn about olive oil"}
      </p>
      <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-bark dark:text-cream sm:text-4xl">
        {l === "el" ? "Οδηγοί ελαιολάδου" : "Olive oil guides"}
      </h1>
      <div className="mt-6 h-px w-12 bg-secondary" />
      <p className="mt-6 max-w-2xl font-body text-[0.9375rem] leading-relaxed text-bark/70 dark:text-cream/60">
        {l === "el"
          ? "Ποικιλίες, περιοχές και μικρά μυστικά για να διαλέγεις και να απολαμβάνεις ελληνικό ελαιόλαδο."
          : "Varieties, regions and small secrets for choosing and enjoying Greek olive oil."}
      </p>
      <ul className="mt-12 flex flex-col gap-6">
        {GUIDES.map((g) => (
          <li key={g.id} className="rounded-2xl border border-light/80 bg-cream/50 p-7 dark:border-white/8 dark:bg-night-subtle">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-secondary">{g.eyebrow[l]}</p>
            <h2 className="mt-2 font-heading text-xl font-bold text-bark dark:text-cream">
              <Link href={`/guide/${g.id}`} className="hover:text-secondary">{g.title[l]}</Link>
            </h2>
            <p className="mt-2 font-body text-sm leading-relaxed text-bark/65 dark:text-cream/55">{g.lede[l]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
