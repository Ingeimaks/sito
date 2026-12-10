import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Misure } from "@/components/Misure";
import { anteprima, sito } from "@/lib/sito";
import "./globals.css";

// Caratteri: Archivo (largo, per i titoli), IBM Plex Sans (testo) e IBM Plex Mono (etichette e codice).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
  themeColor: "#f3efe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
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
