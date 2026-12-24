import type { Article } from "@/types/payload";
import { getPayloadClient } from "./payload";

export async function getAllArticles(limit = 200): Promise<Article[]> {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "articles",
    limit,
    sort: "-publishedDate",
    depth: 1,
    overrideAccess: false,
  });
  return docs as unknown as Article[];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "articles",
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    overrideAccess: false,
  });
  return (docs[0] as unknown as Article) ?? null;
}
