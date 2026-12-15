"use client";

import Link from "@/components/LocaleLink";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { RECIPES, type Recipe } from "@/lib/recipes";
import { translations } from "@/lib/translations";
import { useChristmasSeason } from "@/lib/useChristmasSeason";
import Image from "next/image";

const headerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const gridContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const GRID = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8";

export default function Cookbook({ headingLevel = "h1" }: { headingLevel?: "h1" | "h2" } = {}) {
  // Rendered on more than one page: the page decides whether this is its H1.
  const Heading = headingLevel === "h1" ? motion.h1 : motion.h2;

  const { lang } = useLanguage();
  const festive = useChristmasSeason();
  const seasonal = translations[lang].seasonal;

  const copy =
    lang === "el"
      ? {
          label: "Από την κουζίνα της Ellaina",
          heading: "Το βιβλίο συνταγών",
          sub: "Συνταγές που αφήνουν το λάδι να μιλήσει — απλά, ωμά, γενναιόδωρα. Πάτησε σε μια συνταγή για την πλήρη εκτέλεση.",
        }
      : {
          label: "From the Ellaina kitchen",
          heading: "The cookbook",
          sub: "Recipes that let the oil speak — simple, raw, generous. Tap a recipe for the full method.",
        };

  const christmas = RECIPES.filter((r) => r.christmas);
  const everyday = RECIPES.filter((r) => !r.christmas);

  const renderCard = (recipe: Recipe) => (
    <motion.div key={recipe.id} variants={cardVariant}>
      <Link
        href={`/cookbook/${recipe.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-light/80 dark:border-white/8 bg-white dark:bg-night-subtle shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_52px_-8px_rgba(61,43,31,0.16)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-cream dark:bg-night">
          <Image
            src={recipe.image}
            alt={recipe.title[lang as "el" | "en"] ?? recipe.title.el}
            fill
            style={{ objectPosition: recipe.imagePosition ?? "center" }}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-night/60 px-3 py-1.5 backdrop-blur-sm">
            <Clock className="h-3.5 w-3.5 text-secondary" strokeWidth={2} />
            <span className="font-body text-xs font-semibold text-cream">{recipe.time}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <span className="font-body text-[0.6875rem] font-semibold uppercase tracking-widest text-secondary">
            {recipe.tag[lang as "el" | "en"] ?? recipe.tag.el}
          </span>
          <h3 className="mt-1.5 font-heading text-[1.15rem] font-semibold leading-snug text-bark dark:text-cream">
            {recipe.title[lang as "el" | "en"] ?? recipe.title.el}
          </h3>
          <p className="mt-2 font-body text-xs leading-relaxed text-bark/55 dark:text-cream/50 line-clamp-2">
            {recipe.lede[lang as "el" | "en"] ?? recipe.lede.el}
          </p>

          <span className="mt-4 inline-flex w-fit items-center gap-1.5 font-body text-xs font-semibold text-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {lang === "el" ? "Δες την εκτέλεση" : "See the method"}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </Link>
    </motion.div>
  );

  return (
    <section className="bg-cream dark:bg-night py-24 lg:py-32" aria-label="Cookbook">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-14 flex flex-col items-center text-center lg:mb-20"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.26em] text-secondary"
          >
            {copy.label}
          </motion.p>
          <Heading
            variants={fadeUp}
            className="font-heading text-balance text-3xl font-bold leading-tight tracking-tight text-bark dark:text-cream sm:text-4xl lg:text-[2.75rem]"
          >
            {copy.heading}
          </Heading>
          <motion.div variants={fadeUp} className="mt-6 h-px w-12 bg-secondary" />
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg font-body text-[0.9375rem] leading-relaxed text-bark/60 dark:text-cream/55"
          >
            {copy.sub}
          </motion.p>
        </motion.div>

        {/* Seasonal ribbon above the grid (Christmas 2026 only, see lib/seasonal.ts).
            Rendered as a plain <p>, not a heading, so the page outline stays
            H1 > recipe H3s exactly as before. */}
        {festive && (
          <motion.div
            className="mb-10 flex flex-col items-center text-center lg:mb-12"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex w-full max-w-md items-center gap-3 sm:gap-4">
              <span aria-hidden className="h-px flex-1 bg-secondary/50" />
              <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-[#8b1a1a]/80" />
              <p className="font-heading text-lg italic text-[#2d5016] dark:text-secondary-200 sm:text-xl">
                {seasonal.cookbookHeading}
              </p>
              <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-[#8b1a1a]/80" />
              <span aria-hidden className="h-px flex-1 bg-secondary/50" />
            </div>
            <p className="mt-3 max-w-sm font-body text-xs leading-relaxed text-bark/55 dark:text-cream/50">
              {seasonal.cookbookNote}
            </p>
          </motion.div>
        )}

        {festive && (
          <>
            <motion.div
              className={christmas.length === 1 ? "mx-auto grid max-w-md grid-cols-1" : GRID}
              variants={gridContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              {christmas.map(renderCard)}
            </motion.div>
            <p className="mb-10 mt-16 text-center font-heading text-lg italic text-[#2d5016] dark:text-secondary-200 sm:text-xl lg:mb-12">
              {lang === "el" ? "Και για κάθε μέρα" : "And for every day"}
            </p>
          </>
        )}

        <motion.div
          className={GRID}
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {(festive ? everyday : [...everyday, ...christmas]).map(renderCard)}
        </motion.div>
      </div>
    </section>
  );
}