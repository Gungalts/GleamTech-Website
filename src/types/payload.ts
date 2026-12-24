// Hand-written to match the Articles/Media collections in src/payload/collections.
// `payload generate:types` can't run in this environment (tsx + undici + Node 26 conflict),
// so these are kept in sync with the collection configs by hand instead.

export type Media = {
  id: number;
  alt?: string | null;
  url?: string | null;
  width?: number | null;
  height?: number | null;
};

export type Article = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author?: string | null;
  coverImage?: (number | null) | Media;
  content: object;
  publishedDate: string;
  createdAt: string;
  updatedAt: string;
};
