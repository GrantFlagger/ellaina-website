"use client";

import Link from "@/components/LocaleLink";
import JsonLd from "@/components/JsonLd";
import { useLanguage } from "@/context/LanguageContext";
import { PRODUCT_PURCHASES_ENABLED } from "@/lib/availability";
import { PRODUCT_SIZES, type ProductSize } from "@/lib/products";
import { SHOP_GUIDE } from "@/lib/shopGuide";

const headingClass = "font-heading text-xl font-bold text-bark dark:text-cream sm:text-2xl";
const bodyClass = "font-body text-[0.9375rem] leading-relaxed text-bark/70 dark:text-cream/60";
const linkClass = "text-secondary underline underline-offset-2 hover:text-bark dark:hover:text-cream";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

const plainText = (text: string) => text.replace(LINK_PATTERN, "$1");

// split() with two capture groups yields: text, label, href, text, …
function withLinks(text: string) {
  const parts = text.split(LINK_PATTERN);
  return parts.map((part, i) => {
    if (i % 3 === 1) return <Link key={i} href={parts[i + 1]} className={linkClass}>{part}</Link>;
    return i % 3 === 2 ? null : part;
  });
}

function pricePerLitre({ volume, priceNum }: ProductSize) {
  const litres = parseFloat(volume) / (volume.endsWith("ml") ? 1000 : 1);
  return `€${(priceNum / litres).toFixed(2)}`;
}

/** Size guide and FAQ under the cards on /shop. */
export default function ShopGuide() {
  const { lang } = useLanguage();
  const t = SHOP_GUIDE[lang];
  const faq = t.faq.filter((f) => !f.onlyWhile || (f.onlyWhile === "open") === PRODUCT_PURCHASES_ENABLED);

  return (
    <section className="bg-cream pb-24 dark:bg-night lg:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: lang,
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
          })),
        }}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <section className="mb-12">
          <h2 className={headingClass}>{t.sizesHeading}</h2>
          <div className="mt-3 h-px w-8 bg-secondary/50" />
          <ul className={`mt-4 flex list-disc flex-col gap-2 pl-5 ${bodyClass}`}>
            {PRODUCT_SIZES.map((size) => (
              <li key={size.id}>
                <strong>{size.volume}</strong>
                {PRODUCT_PURCHASES_ENABLED && ` (${size.price}, ${pricePerLitre(size)} ${t.perLitre})`}: {t.sizes[size.id]}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className={headingClass}>{t.oilHeading}</h2>
          <div className="mt-3 h-px w-8 bg-secondary/50" />
          <p className={`mt-4 ${bodyClass}`}>{t.oil}</p>
        </section>

        <h2 className={headingClass}>{t.faqHeading}</h2>
        <div className="mt-3 h-px w-8 bg-secondary/50" />
        <div className="mt-6 flex flex-col gap-6">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-body text-[0.9375rem] font-semibold text-bark/85 dark:text-cream/80">{f.q}</h3>
              <p className={`mt-1.5 ${bodyClass}`}>{withLinks(f.a)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
