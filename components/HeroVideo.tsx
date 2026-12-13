"use client";

/*
 * HeroVideo — a simple full-viewport video-background hero.
 *
 * Drop-in alternative to <HeroJourney /> for A/B comparison. It plays
 * /videos/hero.mp4 behind the same hero text + CTAs used by the original
 * <Hero />, so the only thing that changes between options is the backdrop.
 */

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { useChristmasSeason } from "@/lib/useChristmasSeason";

// Toggle to "left" to compare the drop sitting beside the wordmark
// instead of above it — quick to flip while we decide which reads better.
const DROP_POSITION: "top" | "left" = "top";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.35,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

/*
 * Christmas 2026 only (rendered when useChristmasSeason() is true).
 * Santa hat sits on the top tip of the script "E" — the wordmark's highest
 * point, ~46% across the logo image — tilted -15deg.
 */
function SantaHat() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 40"
      className="pointer-events-none absolute"
      style={{
        height: "clamp(26px, 5vmin, 36px)",
        width: "auto",
        left: "46%",
        top: 0,
        transform: "translate(-50%, -62%) rotate(-15deg)",
        transformOrigin: "50% 100%",
        filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.35))",
      }}
    >
      {/* red cone, tip bending to the left */}
      <path d="M8 31 C10 20 13 11 6 7 C16 5 27 13 33 31 Z" fill="#CC2200" />
      {/* white fur band */}
      <rect x="4" y="29" width="32" height="7" rx="3.5" fill="#FFFFFF" />
      {/* pompom */}
      <circle cx="6" cy="7" r="4" fill="#FFFFFF" />
    </svg>
  );
}

// Fixed per-flake settings (no Math.random, so renders are stable).
const SNOWFLAKES = [
  { left: 4, size: 4, duration: 11, delay: 0, opacity: 0.5 },
  { left: 11, size: 3, duration: 13, delay: 4, opacity: 0.45 },
  { left: 18, size: 5, duration: 9, delay: 7, opacity: 0.55 },
  { left: 25, size: 3, duration: 12, delay: 2, opacity: 0.4 },
  { left: 32, size: 4, duration: 14, delay: 9, opacity: 0.5 },
  { left: 39, size: 3, duration: 10, delay: 5, opacity: 0.45 },
  { left: 46, size: 5, duration: 13, delay: 1, opacity: 0.6 },
  { left: 53, size: 3, duration: 8, delay: 6, opacity: 0.4 },
  { left: 60, size: 4, duration: 12, delay: 10, opacity: 0.5 },
  { left: 67, size: 3, duration: 14, delay: 3, opacity: 0.45 },
  { left: 74, size: 5, duration: 10, delay: 8, opacity: 0.55 },
  { left: 81, size: 4, duration: 11, delay: 0.5, opacity: 0.5 },
  { left: 88, size: 3, duration: 9, delay: 4.5, opacity: 0.4 },
  { left: 94, size: 4, duration: 13, delay: 7.5, opacity: 0.5 },
  { left: 14, size: 3, duration: 12, delay: 11, opacity: 0.45 },
  { left: 71, size: 4, duration: 10, delay: 12, opacity: 0.5 },
];

function SnowLayer() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {SNOWFLAKES.map((f, i) => (
        <span
          key={i}
          className="hero-snowflake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--flake-opacity": f.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function HeroVideo() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;
  const festive = useChristmasSeason();

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* background video */}
      {/* scale-[1.15] zooms past the baked-in black letterbox bars in the
          source footage — object-cover alone can't crop those out since
          they're part of the actual video frame, not empty container space. */}
      <video
        className="absolute inset-0 h-full w-full scale-[1.15] object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero-poster.jpg"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* readability gradient — matches the original Hero */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/55 to-primary/85 pointer-events-none"
      />

      {/* Christmas 2026 snow: CSS-only, below the hero text (z-10). */}
      {festive && <SnowLayer />}

      <motion.div
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6"
        variants={container}
        initial="hidden"
        animate="visible"
      >
               {/* Brand mark — drop + wordmark, replacing the old eyebrow/heading copy.
            Sized with clamp()/vmin (smaller of viewport width/height) instead
            of fixed Tailwind h-* breakpoints, so it scales smoothly on short
            laptop screens instead of jumping between fixed sizes. */}
        <motion.div
          variants={fadeUp}
          className={
            DROP_POSITION === "left"
              ? "flex flex-row items-center gap-5 sm:gap-6"
              : "flex flex-col items-center gap-5 sm:gap-7"
          }
        >
          <Image
            src="/images/logo-drop.png"
            alt=""
            width={70}
            height={90}
            priority
            style={{ height: "clamp(72px, 12vmin, 170px)", width: "auto" }}
            className="object-contain brightness-0 invert opacity-90"
            aria-hidden
          />
          {/* The wordmark is the page's H1; the sr-only text gives it keywords. */}
          <h1>
            <span className="relative inline-block overflow-visible align-top">
              <Image
                src="/images/logo.png"
                alt="Ellaina"
                width={640}
                height={230}
                priority
                style={{ height: "clamp(170px, 28vmin, 480px)", width: "auto" }}
                className="block object-contain brightness-0 invert"
              />
              {festive && <SantaHat />}
            </span>
            <span className="sr-only">
              {lang === "el"
                ? " — Εξαιρετικό Παρθένο Ελαιόλαδο από την Ελλάδα"
                : " — Greek Extra Virgin Olive Oil from Preveza"}
            </span>
          </h1>
        </motion.div>

        {/* Seasonal line (Christmas 2026 only, see lib/seasonal.ts). Gold, not
            olive-green: it sits on the dark green video overlay. */}
        {festive && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="mt-4 font-heading text-sm italic tracking-wide text-secondary-200 sm:mt-5 sm:text-base"
          >
            {translations[lang].seasonal.heroLine}
          </motion.p>
        )}

        <motion.div
          variants={fadeUp}
          className="my-7 h-px w-16 bg-secondary/60 sm:my-8"
        />

        <motion.p
          variants={fadeUp}
          className="max-w-md font-body text-base leading-relaxed text-white/75 sm:text-lg sm:max-w-lg"
        >
          {t.subheading}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            href="/shop"
            className={`w-full rounded-full bg-secondary px-8 py-3.5 text-sm font-semibold tracking-wide text-bark shadow-lg transition-all duration-200 hover:bg-secondary-600 hover:text-white hover:shadow-xl active:scale-[0.97] sm:w-auto${festive ? " ring-2 ring-red-700/60 shadow-[0_0_18px_rgba(204,34,0,0.35)]" : ""}`}
          >
            {t.shopNow}
          </Link>
          {/* <Link
            href="#our-story"
            className="w-full rounded-full border border-white/55 px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-200 hover:border-white hover:bg-white/10 active:scale-[0.97] sm:w-auto"
          >
            {t.ourValues}
          </Link> */}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.7 }}
        aria-hidden
      >
        <span className="font-body text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
          {t.scroll}
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-white/45" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}