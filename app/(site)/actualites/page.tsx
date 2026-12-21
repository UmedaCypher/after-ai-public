import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import { getArticles, getUne } from "@/lib/content";
import { Prisme } from "./Prisme";
import "./prisme.css";

export const metadata: Metadata = pageMeta({
  title: "Actualités : l’IA au travail",
  description:
    "Le magazine de l’IA au travail : actualité, IA en entreprise, automatisations, témoignages, études sur les métiers et nouveaux modèles.",
  path: "/actualites/",
});

export default function Actualites() {
  const articles = getArticles().map(
    ({
      slug,
      title,
      rubrique,
      date,
      description,
      readingTime,
      sources,
      une,
      exemple,
    }) => ({
      slug,
      title,
      rubrique,
      date,
      description,
      readingTime,
      count: sources?.length ?? 0,
      une,
      exemple,
    }),
  );
  return <Prisme articles={articles} leadSlug={getUne()[0]?.slug} />;
}
