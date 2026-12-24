import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border-color bg-surface">
      <Container className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Logo mono />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Navigasi</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><Link href="/" className="hover:text-foreground">Beranda</Link></li>
                <li><Link href="/articles" className="hover:text-foreground">Artikel</Link></li>
                <li><Link href="/about" className="hover:text-foreground">Tentang Kami</Link></li>
                <li><Link href="/contact" className="hover:text-foreground">Kontak</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">Kontak</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>gleampathcompany@gmail.com</li>
                <li>Bali, Indonesia</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">Sosial Media</h3>
              <SocialLinks className="mt-3" />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border-color pt-6 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Gleam Tech. Seluruh hak cipta dilindungi.</p>
        </div>
      </Container>
    </footer>
  );
}
