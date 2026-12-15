import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageTransition from "@/components/PageTransition";
import RecipeDetail from "@/components/RecipeDetail";
import JsonLd from "@/components/JsonLd";
import { RECIPES, getRecipeById } from "@/lib/recipes";
import type { Lang } from "@/lib/translations";
import { localePath } from "@/lib/i18n";
import { SITE_NAME, absoluteUrl, pageMetadata } from "@/lib/seo";

// Shared by app/(el)/cookbook/[slug] and app/(en)/en/cookbook/[slug].
export const recipeStaticParams = () => RECIPES.map((r) => ({ slug: r.id }));

export function recipeMetadata(slug: string, lang: Lang): Metadata {
  const recipe = getRecipeById(slug);
  if (!recipe) return {};
  return pageMetadata({
    lang,
    title: recipe.seoTitle?.[lang] ?? `${recipe.title[lang]} — ${lang === "el" ? "Συνταγή" : "Recipe"}`,
    absoluteTitle: Boolean(recipe.seoTitle),
    description: recipe.metaDescription?.[lang] ?? recipe.lede[lang],
    path: `/cookbook/${recipe.id}`,
    image: `/og/recipes/${recipe.id}.jpg`,
    imageAlt: recipe.title[lang],
    type: "article",
  });
}

// Recipe times are stored as e.g. "60'" (minutes) → ISO 8601 "PT60M".
const toIsoDuration = (time: string) => {
  const minutes = parseInt(time, 10);
  return Number.isNaN(minutes) ? undefined : `PT${minutes}M`;
};

export default function RecipePage({ slug, lang }: { slug: string; lang: Lang }) {
  const recipe = getRecipeById(slug);
  if (!recipe) notFound();

  const url = absoluteUrl(localePath(`/cookbook/${recipe.id}`, lang));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Recipe",
      name: recipe.title[lang],
      description: recipe.metaDescription?.[lang] ?? recipe.lede[lang],
      image: [absoluteUrl(recipe.image), absoluteUrl(`/og/recipes/${recipe.id}.jpg`)],
      author: { "@type": "Organization", name: SITE_NAME },
      inLanguage: lang,
      recipeCategory: recipe.tag[lang],
      recipeCuisine: lang === "el" ? "Ελληνική" : "Greek",
      recipeYield: recipe.servings[lang],
      totalTime: recipe.totalMinutes ? `PT${recipe.totalMinutes}M` : toIsoDuration(recipe.time),
      recipeIngredient: recipe.ingredients.map((i) => `${i.q[lang]} ${i[lang]}`),
      recipeInstructions: recipe.steps.map((step, i) => ({
        "@type": "HowToStep",
        name: step.name[lang],
        text: step[lang],
        // Anchor rendered by RecipeDetail.
        url: `${url}#step-${i + 1}`,
      })),
      keywords: recipe.keywords[lang].join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "el" ? "Αρχική" : "Home", item: absoluteUrl(localePath("/", lang)) },
        { "@type": "ListItem", position: 2, name: lang === "el" ? "Συνταγές" : "Recipes", item: absoluteUrl(localePath("/cookbook", lang)) },
        { "@type": "ListItem", position: 3, name: recipe.title[lang], item: url },
      ],
    },
  ];

  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <main className="bg-cream dark:bg-night">
        <RecipeDetail recipe={recipe} />
      </main>
    </PageTransition>
  );
}
