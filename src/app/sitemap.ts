import type { MetadataRoute } from "next";
import { getAllArticles } from "@/services/articles";

export const dynamic = "force-dynamic";

const baseUrl = "https://gleamsystem.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles();

  const staticRoutes: MetadataRoute.Sitemap = ["", "/articles", "/about", "/contact"].map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
    })
  );

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: article.publishedDate ?? new Date(),
  }));

  return [...staticRoutes, ...articleRoutes];
}
