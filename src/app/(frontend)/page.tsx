import Link from "next/link";
import Image from "next/image";
import { Database, ChartLineUp, MapPin, Storefront } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { ArticleCard } from "@/components/ArticleCard";
import { Reveal } from "@/components/Reveal";
import { getAllArticles } from "@/services/articles";

export const dynamic = "force-dynamic";

const principles = [
  {
    icon: Database,
    title: "Operasional dalam satu sistem",
    description:
      "Penjualan, pembelian, persediaan, pelanggan, hingga laporan keuangan saling terhubung sehingga data selalu konsisten dan mudah dipantau.",
  },
  {
    icon: ChartLineUp,
    title: "AI yang membantu mengambil keputusan",
    description:
      "AI menganalisis pola penjualan, membantu memprediksi kebutuhan stok, dan memberikan rekomendasi berdasarkan data bisnis Anda.",
  },
  {
    icon: MapPin,
    title: "Dibangun untuk bisnis di Indonesia",
    description:
      "Setiap fitur dikembangkan dengan memahami bagaimana toko retail, grosir, distributor, bengkel, toko bangunan, dan apotek benar-benar beroperasi setiap hari.",
  },
];

export default async function HomePage() {
  const articles = (await getAllArticles(3)).slice(0, 3);

  return (
    <>
      <section className="border-b border-border-color">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div className="animate-fade-up flex flex-col items-start gap-6">
            <span className="rounded-full border border-border-color bg-surface px-4 py-1.5 text-xs font-medium text-muted-foreground">
              Gleam Tech &middot; Pre-launch
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-4xl xl:text-5xl">
              ERP dan AI untuk bisnis yang ingin tumbuh, bukan sekadar bertahan.
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Kami membangun ERP dan AI yang dirancang khusus untuk UMKM, retail, grosir,
              distributor, toko bangunan, bengkel, dan apotek di Indonesia.
            </p>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground/80">
              Sambil menyempurnakan produk, kami membagikan artikel, riset, dan wawasan
              praktis seputar operasional bisnis, manajemen, dan pemanfaatan AI agar bisnis
              dapat mengambil keputusan berdasarkan data, bukan perkiraan.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/articles"
                className="group inline-flex items-center gap-3 rounded-lg bg-accent py-1.5 pl-5 pr-1.5 text-sm font-medium text-accent-foreground transition-all duration-300 ease-fluid hover:bg-accent-hover active:scale-[0.98]"
              >
                Baca Artikel
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 ease-fluid group-hover:translate-x-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-border-color px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-300 ease-fluid hover:bg-surface active:scale-[0.98]"
              >
                Ikuti Perkembangan Produk
              </Link>
            </div>
          </div>

          <div className="relative rounded-[1.75rem] border border-border-color bg-surface p-2 shadow-soft">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] lg:aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1770013413878-2530e2c3d82b?auto=format&fit=crop&w=960&h=1200&q=80"
                alt="Pemilik usaha memeriksa stok dan pesanan menggunakan ponsel"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-border-color bg-background px-4 py-3 shadow-soft sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Storefront size={20} weight="light" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Dibangun untuk</p>
                <p className="text-sm font-semibold text-foreground">UMKM &amp; Retail Indonesia</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Teknologi yang mengikuti cara bisnis Anda bekerja
              </h2>
              <p className="mt-3 text-muted-foreground">
                Kami percaya software bisnis seharusnya menyesuaikan proses kerja di
                lapangan, bukan memaksa bisnis mengikuti software.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="rounded-xl border border-border-color p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <item.icon size={20} weight="light" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border-color bg-surface py-20 sm:py-24">
        <Container>
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Artikel Terbaru
            </h2>
            <Link
              href="/articles"
              className="group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              Lihat semua artikel
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 transition-all duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:bg-accent/20">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, i) => (
              <Reveal key={article.slug} delay={Math.min(i, 5) * 80}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
