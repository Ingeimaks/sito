// Tutto ciò che serve ai motori di ricerca e alle anteprime sui social, in un posto solo:
// titoli e descrizioni, indirizzo canonico, versioni nelle due lingue (hreflang),
// Open Graph e dati strutturati (JSON-LD).

import type { Metadata } from "next";
import { anteprima, pagine, sito, social, type Lingua, type Pagina } from "@/lib/sito";

const OG_LOCALE: Record<Lingua, string> = { it: "it_IT", en: "en_GB" };

// Immagine mostrata quando una pagina viene condivisa (generata da scripts/genera-file-seo.mjs).
export const immagineSocial = { url: "/brand/og.jpg", width: 1200, height: 630 };

const titoloSito: Record<Lingua, string> = {
  it: "Ingeimaks — Elettronica, IoT e stampa 3D con progetti veri",
  en: "Ingeimaks — Electronics, IoT and 3D printing through real projects",
};

// Metadati comuni a tutte le pagine di una lingua: vanno nel layout principale.
export function metaBase(lingua: Lingua): Metadata {
  return {
    metadataBase: new URL(sito.url),
    title: { default: titoloSito[lingua], template: "%s | Ingeimaks" },
    description: sito.descrizione[lingua],
    authors: [{ name: sito.autore, url: `${sito.url}${pagine.chiSono[lingua]}` }],
    // L'anteprima non deve finire su Google al posto del sito vero.
    robots: anteprima
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    // Stessa verifica di Search Console del vecchio sito.
    verification: { google: "314kL_gFh4yDYljWXYP4Ln6a8gOXh5vj-WmHGBvEsvE" },
    alternates: { types: { "application/rss+xml": lingua === "it" ? "/feed.xml" : "/en/feed.xml" } },
  };
}

type OpzioniMeta = {
  lingua: Lingua;
  percorso: string; // indirizzo di questa pagina, es. "/progetti/"
  altraLingua: string | null; // indirizzo della stessa pagina nell'altra lingua
  titolo: string;
  titoloAssoluto?: boolean; // true: il titolo va usato così com'è, senza " | Ingeimaks"
  descrizione: string;
  immagine?: { url: string; width?: number; height?: number };
  articolo?: { pubblicato: string; aggiornato: string };
  titoloSocial?: string;
};

// Metadati di una singola pagina.
export function meta(o: OpzioniMeta): Metadata {
  const it = o.lingua === "it" ? o.percorso : o.altraLingua;
  const en = o.lingua === "en" ? o.percorso : o.altraLingua;
  return {
    title: o.titoloAssoluto ? { absolute: o.titolo } : o.titolo,
    description: o.descrizione,
    alternates: {
      canonical: o.percorso,
      languages: it && en ? { it, en, "x-default": it } : undefined,
      types: { "application/rss+xml": o.lingua === "it" ? "/feed.xml" : "/en/feed.xml" },
    },
    openGraph: {
      type: o.articolo ? "article" : "website",
      siteName: sito.nome,
      locale: OG_LOCALE[o.lingua],
      url: o.percorso,
      title: o.titoloSocial ?? o.titolo,
      description: o.descrizione,
      images: [o.immagine ?? immagineSocial],
      ...(o.articolo ? { publishedTime: o.articolo.pubblicato, modifiedTime: o.articolo.aggiornato, authors: [sito.autore] } : {}),
    },
    twitter: { card: "summary_large_image" },
  };
}

// Scorciatoia per le pagine fisse (Progetti, Collaborazioni, App, ...).
export function metaPagina(lingua: Lingua, pagina: Pagina, titolo: string, descrizione: string): Metadata {
  const altra: Lingua = lingua === "it" ? "en" : "it";
  return meta({ lingua, percorso: pagine[pagina][lingua], altraLingua: pagine[pagina][altra], titolo, descrizione });
}

// ---------- Dati strutturati ----------

const ID = {
  sito: `${sito.url}/#website`,
  organizzazione: `${sito.url}/#organization`,
  persona: `${sito.url}/#giovanni`,
};

export const riferimenti = {
  sito: { "@id": ID.sito },
  organizzazione: { "@id": ID.organizzazione },
  persona: { "@id": ID.persona },
};

// Chi è il sito, chi lo pubblica e chi lo scrive: va su tutte le pagine.
export function grafoSito(lingua: Lingua) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ID.sito,
        url: `${sito.url}/`,
        name: sito.nome,
        description: sito.descrizione[lingua],
        inLanguage: ["it", "en"],
        publisher: riferimenti.organizzazione,
      },
      {
        "@type": "Organization",
        "@id": ID.organizzazione,
        name: sito.nome,
        url: `${sito.url}/`,
        logo: { "@type": "ImageObject", url: `${sito.url}/brand/logo.png`, width: 200, height: 200 },
        founder: riferimenti.persona,
        sameAs: [...social.map((s) => s.url), "https://www.patreon.com/Ingeimaks", "https://github.com/Ingeimaks"],
      },
      {
        "@type": "Person",
        "@id": ID.persona,
        name: sito.autore,
        alternateName: sito.nome,
        url: `${sito.url}${pagine.chiSono[lingua]}`,
        image: `${sito.url}/brand/giovanni.jpg`,
        jobTitle: lingua === "it" ? "Ingegnere informatico e creator" : "Computer engineer and creator",
        sameAs: ["https://www.youtube.com/@ingeimaks", "https://instagram.com/ingeimaks", "https://github.com/Ingeimaks", "https://www.patreon.com/Ingeimaks"],
      },
    ],
  };
}

// Percorso "a briciole di pane": [["Progetti", "/progetti/"], ["ESP32", "/category/progetti-esp32/"], ...]
export function briciole(voci: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: voci.map(([name, percorso], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${sito.url}${percorso}`,
    })),
  };
}

// Comodo per inserire un blocco JSON-LD in pagina.
export function jsonLd(dati: unknown) {
  return { __html: JSON.stringify(dati).replace(/</g, "\\u003c") };
}
