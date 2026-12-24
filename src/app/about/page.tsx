import type { Metadata } from "next";
import { Sparkle, MapPin, Eye } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Gleam Tech membangun platform ERP bertenaga AI untuk UMKM dan bisnis skala kecil-menengah di Indonesia.",
};

const values = [
  {
    icon: Sparkle,
    title: "Mulai dari kesederhanaan",
    description:
      "Teknologi seharusnya mempermudah pekerjaan, bukan menambah kerumitan. Setiap fitur harus memiliki manfaat yang nyata bagi operasional bisnis.",
  },
  {
    icon: MapPin,
    title: "Dibangun dari pengalaman lapangan",
    description:
      "Kami mengembangkan produk berdasarkan diskusi dan observasi langsung terhadap pemilik toko, distributor, grosir, bengkel, dan pelaku usaha lainnya. Produk terbaik lahir dari masalah nyata, bukan asumsi.",
  },
  {
    icon: Eye,
    title: "Transparan dalam setiap langkah",
    description:
      "Kami masih berada pada tahap pre-launch, dan kami terbuka mengenai proses tersebut. Fokus kami saat ini adalah memahami kebutuhan pengguna, membangun produk yang tepat, dan berbagi wawasan melalui konten yang bermanfaat.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Container className="py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-color bg-surface px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkle size={12} weight="fill" className="text-accent" />
            Tentang Gleam Tech
          </span>
          <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            Kami membangun ERP dan AI untuk bisnis yang selama ini kurang mendapat perhatian
            teknologi.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Sebagian besar ERP dibuat untuk perusahaan besar dengan proses yang kompleks dan
            biaya yang tinggi. Sementara itu, jutaan bisnis seperti toko retail, grosir,
            distributor, toko bangunan, bengkel, dan apotek masih mengandalkan pencatatan
            manual atau sistem yang tidak saling terhubung.
          </p>
          <p className="mt-6 text-xl font-semibold tracking-tight text-foreground">
            Gleam Tech dibangun untuk mengubah itu.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Kami mengembangkan ERP dan AI yang dirancang khusus untuk kebutuhan operasional
            bisnis di Indonesia, agar pemilik usaha dapat mengambil keputusan lebih cepat,
            mengelola operasional dengan lebih rapi, dan bertumbuh tanpa harus menggunakan
            sistem yang rumit.
          </p>
        </Reveal>
      </Container>

      <section className="border-y border-border-color bg-surface py-16">
        <Container>
          <Reveal className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Mengapa kami memulai
            </h2>
            <p className="mt-4 text-lg font-medium leading-relaxed text-foreground">
              Kami melihat satu pola yang terus berulang.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Banyak pemilik usaha menghabiskan waktu untuk mencocokkan stok, mengecek laporan
              secara manual, atau mengambil keputusan berdasarkan perkiraan karena data yang
              mereka miliki tidak lengkap atau sulit diakses.
            </p>
            <div className="mt-6 border-l-2 border-accent/30 pl-5">
              <p className="text-lg font-medium text-foreground">
                Masalahnya bukan karena mereka kurang mampu.
              </p>
              <p className="mt-1 text-lg font-medium text-foreground">
                Masalahnya adalah sebagian besar software bisnis tidak pernah benar-benar
                dirancang untuk cara kerja mereka.
              </p>
            </div>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Karena itu, kami membangun Gleam Tech dengan tujuan sederhana: menghadirkan
              sistem yang kuat, mudah digunakan, dan relevan bagi bisnis yang menjalankan roda
              ekonomi setiap hari.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Nilai yang kami pegang
            </h2>
          </Reveal>
          <div className="mt-8 divide-y divide-border-color border-t border-border-color">
            {values.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 80}
                className="grid gap-4 py-8 sm:grid-cols-[2.75rem_1fr] sm:gap-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <item.icon size={20} weight="light" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border-color bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Di mana posisi kami sekarang
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Gleam Tech saat ini masih dalam tahap{" "}
              <span className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-0.5 text-sm font-medium text-accent">
                pre-launch
              </span>
              .
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Sambil menyempurnakan produk, kami aktif menerbitkan artikel, riset, dan
              wawasan seputar operasional bisnis, manajemen, ERP, AI, serta transformasi
              digital bagi UMKM.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Ketika produk siap diluncurkan, informasi terbaru akan diumumkan melalui
              halaman kontak dan kanal resmi Gleam Tech.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
