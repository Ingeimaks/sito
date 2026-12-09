import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Misure } from "@/components/Misure";
import { anteprima, sito } from "@/lib/sito";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(sito.url),
  title: {
    default: "Ingeimaks — Elettronica, IoT e stampa 3D con progetti veri",
    template: "%s | Ingeimaks",
  },
  description: sito.descrizione,
  authors: [{ name: sito.autore }],
  // L'anteprima non deve finire su Google al posto del sito vero.
  robots: anteprima ? { index: false, follow: false } : undefined,
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: sito.nome,
    url: sito.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#050b16",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Vai al contenuto
        </a>
        <Header />
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <Footer />
        <Misure />
      </body>
    </html>
  );
}
