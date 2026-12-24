import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types/payload";
import { estimateReadingMinutes } from "@/utils/lexical";
import { formatDateID } from "@/utils/date";
import { getCoverImage } from "@/utils/media";

export function ArticleCard({ article }: { article: Article }) {
  const cover = getCoverImage(article);

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border-color bg-background transition-all duration-300 ease-fluid hover:-translate-y-0.5 hover:shadow-soft active:scale-[0.99]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
        <Image
          src={cover.url}
          alt={cover.alt || article.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground">
          {article.category}
        </span>
        <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground group-hover:text-accent">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
          <span>{formatDateID(article.publishedDate)}</span>
          <span aria-hidden>&middot;</span>
          <span>{estimateReadingMinutes(article.content)} menit baca</span>
        </div>
      </div>
    </Link>
  );
}
