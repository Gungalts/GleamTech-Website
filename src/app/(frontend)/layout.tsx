import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gleamsystem.com"),
  title: {
    default: "Gleam Tech - ERP & AI untuk Bisnis Indonesia",
    template: "%s | Gleam Tech",
  },
  description:
    "Gleam Tech membagikan wawasan praktis tentang ERP dan AI untuk UMKM, toko retail, grosir, distributor, toko bangunan, bengkel, dan apotek di Indonesia.",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    type: "website",
    siteName: "Gleam Tech",
    title: "Gleam Tech - ERP & AI untuk Bisnis Indonesia",
    description:
      "Wawasan praktis tentang ERP dan AI untuk bisnis kecil dan menengah di Indonesia.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
