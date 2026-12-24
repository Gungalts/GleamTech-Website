import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Gleam Tech untuk pertanyaan, masukan, atau informasi seputar peluncuran platform ERP & AI kami.",
};

export default function ContactPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Hubungi Kami
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Ada pertanyaan atau masukan? Kirim pesan, kami akan membalas secepatnya.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            <div>
              <p className="font-medium text-foreground">Email</p>
              <p className="text-muted-foreground">gleampathcompany@gmail.com</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Lokasi</p>
              <p className="text-muted-foreground">Bali, Indonesia</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Sosial Media</p>
              <SocialLinks className="mt-3" />
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </Container>
  );
}
