import type { Article } from "@/types/payload";

export function getCoverImage(
  article: Pick<Article, "coverImage" | "slug">,
  size: { w: number; h: number } = { w: 800, h: 500 },
) {
  const { coverImage, slug } = article;
  if (coverImage && typeof coverImage === "object" && coverImage.url) {
    // Payload's serverURL makes this an absolute URL (https://gleamsystem.com/api/media/...).
    // Strip the origin so next/image treats it as a local path and skips remotePatterns checks.
    const url = coverImage.url.replace(/^https?:\/\/[^/]+/, "");
    return { url, alt: coverImage.alt ?? "" };
  }
  return {
    url: `https://picsum.photos/seed/gleamtech-${slug}/${size.w}/${size.h}`,
    alt: "",
  };
}
