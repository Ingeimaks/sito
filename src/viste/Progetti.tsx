import type { Metadata } from "next";
import { CercaGuide, type Guida } from "@/components/CercaGuide";
import { TabellaArgomenti } from "@/components/TabellaArgomenti";
import { Testata } from "@/components/Testata";
import { nomeCategoria, tuttiGliArticoli, type Articolo } from "@/lib/articoli";
import { normalizza } from "@/lib/cerca";
import { jsonLd, metaPagina } from "@/lib/seo";
import { file, pagine, sito, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    metaTitolo: "Progetti e tutorial di elettronica",
    metaDescrizione:
      "Tutte le guide di Ingeimaks: progetti con ESP32, ESP8266, Arduino e Raspberry Pi, stampa 3D e recensioni, con schema, codice e video.",
    etichetta: "Progetti e tutorial",
    titolo: "Impara costruendo",
    intro: (n: number) => `${n} guide scritte con schema, codice e video. Scegli un argomento oppure scorri l'elenco completo, dal più recente.`,
    tabella: "Tabella 1 — Argomenti e numero di guide",
    tutte: "Tutte le guide",
  },
  en: {
    metaTitolo: "Electronics projects and tutorials",
    metaDescrizione:
      "All the Ingeimaks guides: projects with ESP32, ESP8266, Arduino and Raspberry Pi, 3D printing and reviews, with schematic, code and video.",
    etichetta: "Projects and tutorials",
    titolo: "Learn by building",
    intro: (n: number) => `${n} written guides with schematic, code and video. Pick a topic or scroll the full list, newest first.`,
    tabella: "Table 1 — Topics and number of guides",
    tutte: "All guides",
  },
};

// La ricerca guarda tutto il testo della guida, i componenti di "Cosa serve" e i nomi dei file di codice.
// Il codice vero e proprio resta fuori; ogni parola è tenuta una volta sola, così l'elenco resta leggero.
function perRicerca(a: Articolo): Guida {
  const categorie = a.categorie.map((c) => nomeCategoria(c, a.lingua)).join(" · ");
  const testo = a.html.replace(/<pre>[\s\S]*?<\/pre>/g, " ").replace(/<[^>]+>/g, " ");
  const serve = a.serve.map(([nome, nota]) => `${nome} ${nota}`).join(" ");
  const parole = new Set(
    normalizza([a.titolo, a.titoloSeo, a.descrizione, categorie, serve, testo].join(" "))
      .split(" ")
      .filter(Boolean),
  );
  return {
    href: a.href,
    titolo: a.titolo,
    copertina: a.copertina ? file(a.copertina) : null,
    categorie,
    anno: new Date(a.data).getFullYear(),
    testo: " " + [...parole].join(" ") + " " + normalizza(a.titolo) + " ",
  };
}

export function metadati(lingua: Lingua): Metadata {
  const t = testi[lingua];
  return metaPagina(lingua, "progetti", t.metaTitolo, t.metaDescrizione);
}

export default function Progetti({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];
  const articoli = tuttiGliArticoli(lingua);

  const datiStrutturati = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.metaTitolo,
    url: `${sito.url}${pagine.progetti[lingua]}`,
    inLanguage: lingua,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articoli.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${sito.url}${a.href}`, name: a.titolo })),
    },
  };

  return (
    <>
      <Testata etichetta={t.etichetta} titolo={t.titolo}>
        <p>{t.intro(articoli.length)}</p>
      </Testata>

      <section className="section !pb-4 !pt-12">
        <TabellaArgomenti didascalia={t.tabella} lingua={lingua} />
      </section>

      <section className="section !pt-8">
        <h2 className="titolo border-t-2 border-ink pt-5 text-3xl sm:text-4xl">{t.tutte}</h2>
        <div id="cerca-guide" className="mt-8 scroll-mt-24">
          <CercaGuide guide={articoli.map(perRicerca)} lingua={lingua} />
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(datiStrutturati)} />
    </>
  );
}
