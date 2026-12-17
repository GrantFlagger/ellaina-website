"use client";

import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { useLanguage } from "@/context/LanguageContext";
import { PRODUCT_PURCHASES_ENABLED } from "@/lib/availability";
import { PRODUCT_SIZES, type ProductSize } from "@/lib/products";
import { SHOP_GUIDE } from "@/lib/shopGuide";

const headingClass = "font-heading text-xl font-bold text-bark dark:text-cream sm:text-2xl";
const bodyClass = "font-body text-[0.9375rem] leading-relaxed text-bark/70 dark:text-cream/60";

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
      <JsonLd data={faqJsonLd(faq, lang)} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {PRODUCT_SIZES.length > 1 && <section className="mb-12">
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
        </section>}

        <section className="mb-12">
          <h2 className={headingClass}>{t.oilHeading}</h2>
          <div className="mt-3 h-px w-8 bg-secondary/50" />
          <p className={`mt-4 ${bodyClass}`}>{t.oil}</p>
        </section>

        <Faq heading={t.faqHeading} items={faq} />
      </div>
    </section>
  );
}
