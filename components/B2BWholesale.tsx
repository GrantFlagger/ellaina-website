"use client";

import { ArrowRight } from "lucide-react";
import B2BInquiryForm from "@/components/B2BInquiryForm";
import Faq, { faqJsonLd, withLinks } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";
import { WHOLESALE } from "@/lib/wholesale";

const headingClass = "font-heading text-xl font-bold text-bark dark:text-cream sm:text-2xl";
const bodyClass = "font-body text-[0.9375rem] leading-relaxed text-bark/70 dark:text-cream/60";
const eyebrowClass = "font-body text-xs font-semibold uppercase tracking-[0.26em] text-secondary";

export default function B2BWholesale() {
  const { lang } = useLanguage();
  const t = WHOLESALE[lang];

  const breadcrumbs = [
    { name: lang === "el" ? "Αρχική" : "Home", path: "/" },
    { name: "B2B", path: "/b2b" },
    { name: t.eyebrow, path: "/b2b/wholesale" },
  ];

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(t.faq, lang),
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map((b, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: b.name,
              item: absoluteUrl(localePath(b.path, lang)),
            })),
          },
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <header>
          <p className={eyebrowClass}>{t.eyebrow}</p>
          <h1 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-bark dark:text-cream sm:text-4xl">
            {t.heading}
          </h1>
          <div className="mt-6 h-px w-12 bg-secondary" />
          <p className="mt-6 font-body text-base leading-relaxed text-bark/80 dark:text-cream/70">{t.intro}</p>
          <a
            href="#wholesale-form"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-body text-sm font-semibold text-bark transition-colors hover:bg-secondary-600 hover:text-white"
          >
            {t.cta}
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </header>

        <section className="mt-16">
          <h2 className={headingClass}>{t.audienceHeading}</h2>
          <div className="mt-3 h-px w-8 bg-secondary/50" />
          <ul className={`mt-4 flex list-disc flex-col gap-2 pl-5 ${bodyClass}`}>
            {t.audience.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.text}
              </li>
            ))}
          </ul>
          <p className={`mt-4 ${bodyClass}`}>{withLinks(t.restaurants)}</p>
        </section>

        <section className="mt-12">
          <h2 className={headingClass}>{t.oilHeading}</h2>
          <div className="mt-3 h-px w-8 bg-secondary/50" />
          {t.oil.map((p) => (
            <p key={p} className={`mt-4 ${bodyClass}`}>{withLinks(p)}</p>
          ))}
        </section>

        <section className="mt-12">
          <h2 className={headingClass}>{t.stepsHeading}</h2>
          <div className="mt-3 h-px w-8 bg-secondary/50" />
          <ol className={`mt-4 flex list-decimal flex-col gap-2 pl-5 ${bodyClass}`}>
            {t.steps.map((step) => (
              <li key={step.lead}>
                <strong>{step.lead}</strong> {step.text}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <Faq heading={t.faqHeading} items={t.faq} />
        </section>
      </div>

      {/* scroll-mt adds to the global scroll-padding so the fixed navbar clears the section */}
      <section id="wholesale-form" className="scroll-mt-4 bg-white py-20 dark:bg-night-surface lg:py-28">
        <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className={eyebrowClass}>{t.formLabel}</p>
            <h2 className="mt-3 font-heading text-xl font-bold text-bark dark:text-cream sm:text-2xl">{t.formHeading}</h2>
          </div>
          <div className="mt-8 rounded-2xl border border-light/80 bg-cream/40 p-6 dark:border-white/8 dark:bg-night sm:p-7">
            <B2BInquiryForm audience="buyers" />
          </div>
        </div>
      </section>
    </>
  );
}
