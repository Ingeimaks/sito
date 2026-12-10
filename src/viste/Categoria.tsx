import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticoloCard } from "@/components/ArticoloCard";
import { Testata } from "@/components/Testata";
import { articoliDi } from "@/lib/articoli";
import { briciole, jsonLd, meta } from "@/lib/seo";
import { categoriaIn, categorie, pagine, sito, type Categoria as Cat, type Lingua } from "@/lib/sito";

// Titolo per i motori di ricerca e due righe di presentazione per ogni categoria.
const schede: Record<string, Record<Lingua, { titolo: string; intro: string }>> = {
  "progetti-esp32": {
    it: {
      titolo: "Progetti ESP32: guide e tutorial in italiano",
      intro: "Dalla prima configurazione con l'IDE Arduino al Bluetooth, fino ai progetti con Alexa e sensori EEG: le guide per usare ESP32 nei tuoi progetti.",
    },
    en: {
      titolo: "ESP32 projects: guides and tutorials",
      intro: "From the first setup with the Arduino IDE to Bluetooth, up to projects with Alexa and EEG sensors: guides for using the ESP32 in your builds.",
    },
  },
  "progetti-esp8266": {
    it: {
      titolo: "Progetti ESP8266: guide e tutorial in italiano",
      intro: "Web server in modalità STA e Access Point, memoria SPIFFS e deep sleep: come sfruttare ESP8266 per progetti connessi a basso consumo.",
    },
    en: {
      titolo: "ESP8266 projects: guides and tutorials",
      intro: "Web servers in STA and Access Point mode, SPIFFS storage and deep sleep: how to use the ESP8266 for connected, low-power projects.",
    },
  },
  "progetti-arduino": {
    it: {
      titolo: "Progetti Arduino: guide e tutorial in italiano",
      intro: "Dal primo programma ai motori passo-passo, dai display ai sensori: guide passo passo per imparare Arduino costruendo progetti completi.",
    },
    en: {
      titolo: "Arduino projects: guides and tutorials",
      intro: "From the first sketch to stepper motors, from displays to sensors: step-by-step guides to learn Arduino by building complete projects.",
    },
  },
  "progetti-raspberry-pi": {
    it: {
      titolo: "Progetti Raspberry Pi: guide e tutorial in italiano",
      intro: "Installazione del sistema, videosorveglianza con Pi Zero e prove sul campo: le guide per mettere al lavoro un Raspberry Pi.",
    },
    en: {
      titolo: "Raspberry Pi projects: guides and tutorials",
      intro: "System installation, video surveillance with a Pi Zero and hands-on tests: guides to put a Raspberry Pi to work.",
    },
  },
  "progetti-stampa-3d": {
    it: {
      titolo: "Stampa 3D: guide per costruire e configurare la stampante",
      intro: "Costruire una stampante 3D da zero, assemblare assi ed elettronica, configurare Marlin e stampare litofanie: la serie completa.",
    },
    en: {
      titolo: "3D printing: guides to build and configure a printer",
      intro: "Building a 3D printer from scratch, assembling axes and electronics, configuring Marlin and printing lithophanes: the full series.",
    },
  },
  recensioni: {
    it: {
      titolo: "Recensioni di schede, mini server e strumenti per maker",
      intro: "Prodotti provati su progetti veri, con pregi e difetti: schede di sviluppo, mini server e incisori laser.",
    },
    en: {
      titolo: "Reviews of boards, mini servers and maker tools",
      intro: "Products tested on real projects, with pros and cons: development boards, mini servers and laser engravers.",
    },
  },
};

const testi = {
  it: { guide: "guide", tutti: "Tutti", argomenti: "Argomenti", progetti: "Progetti" },
  en: { guide: "guides", tutti: "All", argomenti: "Topics", progetti: "Projects" },
};

function trova(lingua: Lingua, slug: string): Cat | undefined {
  return categorie.find((c) => (lingua === "it" ? c.slug : c.en.slug) === slug);
}

// Italiano: stessi indirizzi delle categorie del vecchio sito (/category/progetti-esp32/ ecc.).
export function parametri(lingua: Lingua) {
  return categorie.map((c) => ({ slug: lingua === "it" ? c.slug : c.en.slug }));
}

export function metadati(lingua: Lingua, slug: string): Metadata {
  const categoria = trova(lingua, slug);
  if (!categoria) return {};
  const altra: Lingua = lingua === "it" ? "en" : "it";
  return meta({
    lingua,
    percorso: categoriaIn(categoria, lingua).href,
    altraLingua: categoriaIn(categoria, altra).href,
    titolo: schede[categoria.slug][lingua].titolo,
    descrizione: schede[categoria.slug][lingua].intro,
  });
}

export default function Categoria({ lingua, slug }: { lingua: Lingua; slug: string }) {
  const categoria = trova(lingua, slug);
  if (!categoria) notFound();

  const t = testi[lingua];
  const cat = categoriaIn(categoria, lingua);
  const articoli = articoliDi(categoria.slug, lingua);
  const chip = "border border-ink px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em]";

  const datiStrutturati = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: schede[categoria.slug][lingua].titolo,
    url: `${sito.url}${cat.href}`,
    inLanguage: lingua,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articoli.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${sito.url}${a.href}`, name: a.titolo })),
    },
  };

  return (
    <>
      <Testata etichetta={`${articoli.length} ${t.guide}`} titolo={cat.nome}>
        <p>{schede[categoria.slug][lingua].intro}</p>
      </Testata>

      <section className="section !pt-10">
        <nav aria-label={t.argomenti} className="flex flex-wrap gap-2">
          <Link href={pagine.progetti[lingua]} className={`${chip} hover:bg-ink hover:text-paper`}>
            {t.tutti}
          </Link>
          {categorie.map((c) => {
            const voce = categoriaIn(c, lingua);
            const attiva = c.slug === categoria.slug;
            return (
              <Link
                key={c.slug}
                href={voce.href}
                aria-current={attiva ? "page" : undefined}
                className={attiva ? `${chip} bg-ink text-paper` : `${chip} hover:bg-ink hover:text-paper`}
              >
                {voce.nome}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articoli.map((a) => (
            <ArticoloCard key={a.slug} articolo={a} />
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(datiStrutturati)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          briciole([
            [t.progetti, pagine.progetti[lingua]],
            [cat.nome, cat.href],
          ]),
        )}
      />
    </>
  );
}
