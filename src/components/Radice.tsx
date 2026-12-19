import { GuardiaAnnunci } from "@/components/Annunci";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Misure } from "@/components/Misure";
import { classiCaratteri } from "@/lib/caratteri";
import { grafoSito, jsonLd } from "@/lib/seo";
import type { Lingua } from "@/lib/sito";

// Struttura comune a tutte le pagine di una lingua: intestazione, contenuto, piè di pagina.
// La usano i due layout principali, quello italiano e quello inglese.
export function Radice({ lingua, children }: { lingua: Lingua; children: React.ReactNode }) {
  return (
    <html lang={lingua} className={`${classiCaratteri} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {lingua === "it" ? "Vai al contenuto" : "Skip to content"}
        </a>
        <Header lingua={lingua} />
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <Footer lingua={lingua} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(grafoSito(lingua))} />
        <Misure />
        <GuardiaAnnunci />
      </body>
    </html>
  );
}
