import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import { Container } from "@/components/Container";
import { ArticleCard } from "@/components/ArticleCard";
import { RichText } from "@/components/RichText";
import { getAllArticles, getArticleBySlug } from "@/services/articles";
import { estimateReadingMinutes } from "@/utils/lexical";
import { formatDateID } from "@/utils/date";
import { getCoverImage } from "@/utils/media";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const cover = getCoverImage(article, { w: 1200, h: 630 });
  const previousImages = (await parent).openGraph?.images ?? [];
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [cover.url, ...previousImages],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = (await getAllArticles())
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const cover = getCoverImage(article, { w: 1600, h: 900 });

  return (
    <article className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <Link
            href="/articles"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface transition-all duration-300 ease-fluid group-hover:-translate-x-0.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Kembali ke Artikel
          </Link>

          <span className="mt-6 block w-fit rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {article.category}
          </span>

          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {article.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <span>{article.author}</span>
            <span aria-hidden>&middot;</span>
            <span>{formatDateID(article.publishedDate)}</span>
            <span aria-hidden>&middot;</span>
            <span>{estimateReadingMinutes(article.content)} menit baca</span>
          </div>
        </div>

        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-3xl overflow-hidden rounded-2xl">
          <Image
            src={cover.url}
            alt={cover.alt || article.title}
            fill
            preload
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-10">
          <RichText content={article.content} />
        </div>
      </Container>

      {related.length > 0 && (
        <div className="mt-20 border-t border-border-color bg-surface py-16">
          <Container>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Artikel Lainnya
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </Container>
        </div>
      )}
    </article>
  );
}
