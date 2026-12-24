import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticles } from "@/services/articles";

export const metadata: Metadata = {
  title: "Artikel",
  description:
    "Wawasan praktis seputar ERP, AI, dan pengelolaan bisnis untuk UMKM, retail, grosir, distributor, toko bangunan, bengkel, dan apotek di Indonesia.",
};

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <Container className="py-16 sm:py-20">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Artikel
        </h1>
        <p className="mt-3 text-muted-foreground">
          Tulisan edukatif seputar pengelolaan bisnis, inventori, dan penerapan AI untuk
          usaha kecil dan menengah di Indonesia.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </Container>
  );
}
