import type { Lang } from "@/lib/translations";

/*
 * URL scheme: Greek lives at the root (/shop), English under /en (/en/shop).
 * Every indexable Greek route has an English twin; hreflang links them.
 */
export const LOCALES: Lang[] = ["el", "en"];

const isLocalizable = (href: string) =>
  href.startsWith("/") &&
  !href.startsWith("//") &&
  !href.startsWith("/api") &&
  !/^\/[^?#]*\.[a-z0-9]+([?#].*)?$/i.test(href); // static files (/images/x.png)

const hasEnPrefix = (path: string) => path === "/en" || /^\/en[/?#]/.test(path);

/** "/en/shop" → "/shop", "/en" → "/". */
export function stripLocale(path: string): string {
  if (!hasEnPrefix(path)) return path;
  const rest = path.slice(3);
  return rest === "" || rest.startsWith("?") || rest.startsWith("#") ? `/${rest}` : rest;
}

/** Language-neutral internal path → the path for `lang`. External hrefs pass through. */
export function localePath(href: string, lang: Lang): string {
  if (!isLocalizable(href)) return href;
  const neutral = stripLocale(href);
  if (lang === "el") return neutral;
  if (neutral === "/") return "/en";
  if (neutral.startsWith("/?") || neutral.startsWith("/#")) return `/en${neutral.slice(1)}`;
  return `/en${neutral}`;
}
