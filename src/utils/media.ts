import type { Article } from "@/types/payload";

export function getCoverImage(
  article: Pick<Article, "coverImage" | "slug">,
  size: { w: number; h: number } = { w: 800, h: 500 },
) {
  const { coverImage, slug } = article;
  if (coverImage && typeof coverImage === "object" && coverImage.url) {
    return { url: coverImage.url, alt: coverImage.alt ?? "" };
  }
  return {
    url: `https://picsum.photos/seed/gleamtech-${slug}/${size.w}/${size.h}`,
    alt: "",
  };
}
