"use client";

import Link from "@/components/LocaleLink";
import JsonLd from "@/components/JsonLd";
import { useLanguage } from "@/context/LanguageContext";
import { BENEFITS_FAQ, BENEFITS_SECTIONS } from "@/lib/benefits";

const bodyClass = "font-body text-[0.9375rem] leading-relaxed text-bark/70 dark:text-cream/60";
const linkClass = "text-secondary underline underline-offset-2 hover:text-bark dark:hover:text-cream";

/** Practical text and FAQ under the three cards on /benefits. */
export default function BenefitsGuide() {
  const { lang } = useLanguage();

  return (
    <section className="bg-cream pb-24 dark:bg-night lg:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: lang,
          mainEntity: BENEFITS_FAQ[lang].map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {BENEFITS_SECTIONS[lang].map((s) => (
          <section key={s.heading} className="mb-12">
            <h2 className="font-heading text-xl font-bold text-bark dark:text-cream sm:text-2xl">{s.heading}</h2>
            <div className="mt-3 h-px w-8 bg-secondary/50" />
            {s.paragraphs.map((p) => (
              <p key={p} className={`mt-4 ${bodyClass}`}>{p}</p>
            ))}
          </section>
        ))}

        <h2 className="font-heading text-xl font-bold text-bark dark:text-cream sm:text-2xl">
          {lang === "el" ? "Συχνές ερωτήσεις" : "Frequently asked questions"}
        </h2>
        <div className="mt-3 h-px w-8 bg-secondary/50" />
        <div className="mt-6 flex flex-col gap-6">
          {BENEFITS_FAQ[lang].map((f) => (
            <div key={f.q}>
              <h3 className="font-body text-[0.9375rem] font-semibold text-bark/85 dark:text-cream/80">{f.q}</h3>
              <p className={`mt-1.5 ${bodyClass}`}>{f.a}</p>
            </div>
          ))}
        </div>

        <p className={`mt-12 border-t border-light pt-8 dark:border-white/10 ${bodyClass}`}>
          {lang === "el" ? (
            <>Δες <Link href="/shop" className={linkClass}>το ελαιόλαδό μας</Link> ή διάβασε <Link href="/guide/lianolia" className={linkClass}>τι είναι η Λιανολιά</Link>.</>
          ) : (
            <>See <Link href="/shop" className={linkClass}>our olive oil</Link> or read <Link href="/guide/lianolia" className={linkClass}>what Lianolia is</Link>.</>
          )}
        </p>
      </div>
    </section>
  );
}
