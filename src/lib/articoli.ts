// Legge gli articoli dalle cartelle content/articoli (italiano) e content/articoli-en (inglese)
// e li prepara per le pagine.
//
// Per aggiungere un articolo basta creare un nuovo file .md in content/articoli con la stessa
// intestazione degli altri. La traduzione, se c'è, sta in content/articoli-en con lo STESSO nome
// di file e ha solo: titolo, titoloSeo, slug (indirizzo inglese) e descrizione.

import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { basePath, categorie, type Lingua } from "@/lib/sito";

export type Articolo = {
  lingua: Lingua;
  slug: string; // indirizzo in questa lingua
  slugIt: string; // nome del file, cioè l'indirizzo italiano
  href: string; // percorso completo in questa lingua, es. "/en/esp32-arduino-ide-getting-started/"
  altraLingua: string | null; // percorso della stessa pagina nell'altra lingua
  titolo: string;
  titoloSeo: string;
  data: string;
  aggiornato: string;
  categorie: string[]; // slug italiani delle categorie
  descrizione: string;
  copertina: string | null;
  html: string;
  minuti: number;
  video: string[]; // id dei video YouTube incorporati
  serve: [string, string][]; // "Cosa serve": componente e nota
};

const cartelle: Record<Lingua, string> = {
  it: path.join(process.cwd(), "content", "articoli"),
  en: path.join(process.cwd(), "content", "articoli-en"),
};

// Link di affiliazione o abbreviati: vanno dichiarati a Google come sponsorizzati.
const sponsorizzati = /amzn\.to|amazon\.|bit\.ly|aliexpress|laserbuying|banggood|geekbuying/i;

const etichettaVideo: Record<Lingua, string> = {
  it: "Guarda il video su YouTube",
  en: "Watch the video on YouTube (in Italian)",
};

function leggi(file: string) {
  const testo = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const fine = testo.indexOf("\n---\n", 4);
  const dati: Record<string, unknown> = {};
  for (const riga of testo.slice(4, fine).split("\n")) {
    const i = riga.indexOf(":");
    if (i === -1) continue;
    dati[riga.slice(0, i).trim()] = JSON.parse(riga.slice(i + 1).trim());
  }
  return { dati, corpo: testo.slice(fine + 5).trim() };
}

function videoYoutube(id: string, lingua: Lingua) {
  return (
    `<div class="video-yt"><a href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" rel="noopener">` +
    `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="${etichettaVideo[lingua]}" loading="lazy" width="480" height="360">` +
    `<span class="video-yt-play" aria-hidden="true"></span></a></div>`
  );
}

// `interni` dice dove porta, in questa lingua, ogni indirizzo italiano conosciuto ("slug" -> "/percorso/").
function inHtml(markdown: string, lingua: Lingua, interni: Map<string, string>) {
  // Le righe "@[youtube](ID)" diventano un riquadro video leggero.
  const sorgente = markdown.replace(/^@\[youtube\]\(([\w-]{11})\)\s*$/gm, (_riga, id: string) => `\n${videoYoutube(id, lingua)}\n`);

  let html = marked.parse(sorgente, { gfm: true, breaks: true, async: false });

  // Link interni: se puntano a una pagina che non esiste più, resta solo il testo.
  html = html.replace(/<a href="(\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (_tutto, href: string, _resto: string, testo: string) => {
    if (href.startsWith("/wp-content/")) return `<a href="${basePath}${href}">${testo}</a>`;
    const slug = href.replace(/^\/|\/$/g, "").split(/[?#]/)[0];
    const destinazione = interni.get(slug);
    if (!destinazione) return testo;
    return `<a href="${basePath}${destinazione}">${testo}</a>`;
  });

  // Link esterni: si aprono in una nuova scheda; quelli di affiliazione sono marcati "sponsored".
  html = html.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*data-yt)/g, (_tutto, href: string) => {
    const rel = sponsorizzati.test(href) ? "sponsored nofollow noopener" : "noopener";
    return `<a href="${href}" target="_blank" rel="${rel}"`;
  });

  // Immagini: percorso corretto anche in anteprima e caricamento pigro.
  html = html.replace(/<img src="(\/[^"]+)"/g, (_tutto, src: string) => `<img loading="lazy" decoding="async" src="${basePath}${src}"`);

  // Blocchi di codice: pulsante per copiarlo (il clic è gestito da AttivaVideo).
  const copia = lingua === "it" ? { testo: "Copia", fatto: "Copiato" } : { testo: "Copy", fatto: "Copied" };
  html = html
    .replace(/<pre>/g, `<div class="codice"><button type="button" class="copia-codice" data-copia data-fatto="${copia.fatto}">${copia.testo}</button><pre>`)
    .replace(/<\/pre>/g, "</pre></div>");

  // Tabelle larghe: scorrono in orizzontale su telefono.
  html = html.replace(/<table>/g, '<div class="tabella"><table>').replace(/<\/table>/g, "</table></div>");

  return html;
}

let cache: Record<Lingua, Articolo[]> | null = null;

function carica(): Record<Lingua, Articolo[]> {
  if (cache) return cache;

  const validi = new Set<string>(categorie.map((c) => c.slug));
  const file = fs.readdirSync(cartelle.it).filter((f) => f.endsWith(".md"));

  // Primo giro: intestazioni, per sapere gli indirizzi di tutti nelle due lingue.
  const sorgenti = file.map((nome) => {
    const slugIt = nome.replace(/\.md$/, "");
    const it = leggi(path.join(cartelle.it, nome));
    const fileEn = path.join(cartelle.en, nome);
    const en = fs.existsSync(fileEn) ? leggi(fileEn) : null;
    return { slugIt, it, en, slugEn: en ? String(en.dati.slug) : null };
  });

  // Dove porta ogni indirizzo italiano, in ciascuna lingua (serve per i link dentro gli articoli).
  const fisse: [string, string, string][] = [
    ["chi-sono", "/chi-sono/", "/en/about/"],
    ["contattami", "/contattami/", "/en/contact/"],
    ["progetti", "/progetti/", "/en/projects/"],
    ["collaborazioni", "/collaborazioni/", "/en/collaborations/"],
    ["app", "/app/", "/en/app/"],
  ];
  const interni: Record<Lingua, Map<string, string>> = { it: new Map(), en: new Map() };
  for (const [slug, it, en] of fisse) {
    interni.it.set(slug, it);
    interni.en.set(slug, en);
  }
  for (const s of sorgenti) {
    interni.it.set(s.slugIt, `/${s.slugIt}/`);
    // Se un articolo non è tradotto, dalla versione inglese si va a quello italiano.
    interni.en.set(s.slugIt, s.slugEn ? `/en/${s.slugEn}/` : `/${s.slugIt}/`);
  }

  const elenco: Record<Lingua, Articolo[]> = { it: [], en: [] };
  for (const s of sorgenti) {
    const comuni = {
      slugIt: s.slugIt,
      data: String(s.it.dati.data),
      aggiornato: String(s.it.dati.aggiornato ?? s.it.dati.data),
      categorie: (s.it.dati.categorie as string[]).filter((c) => validi.has(c)),
      copertina: (s.it.dati.copertina as string | null) ?? null,
      video: [...s.it.corpo.matchAll(/^@\[youtube\]\(([\w-]{11})\)/gm)].map((m) => m[1]),
    };

    elenco.it.push({
      ...comuni,
      lingua: "it",
      slug: s.slugIt,
      href: `/${s.slugIt}/`,
      altraLingua: s.slugEn ? `/en/${s.slugEn}/` : null,
      titolo: String(s.it.dati.titolo),
      titoloSeo: String(s.it.dati.titoloSeo ?? s.it.dati.titolo),
      descrizione: String(s.it.dati.descrizione ?? ""),
      html: inHtml(s.it.corpo, "it", interni.it),
      serve: (s.it.dati.serve as [string, string][] | undefined) ?? [],
      minuti: Math.max(1, Math.round(s.it.corpo.split(/\s+/).length / 200)),
    });

    if (s.en && s.slugEn) {
      elenco.en.push({
        ...comuni,
        lingua: "en",
        slug: s.slugEn,
        href: `/en/${s.slugEn}/`,
        altraLingua: `/${s.slugIt}/`,
        titolo: String(s.en.dati.titolo),
        titoloSeo: String(s.en.dati.titoloSeo ?? s.en.dati.titolo),
        descrizione: String(s.en.dati.descrizione ?? ""),
        html: inHtml(s.en.corpo, "en", interni.en),
        serve: (s.en.dati.serve as [string, string][] | undefined) ?? [],
        minuti: Math.max(1, Math.round(s.en.corpo.split(/\s+/).length / 200)),
      });
    }
  }

  for (const lingua of ["it", "en"] as const) elenco[lingua].sort((a, b) => b.data.localeCompare(a.data));
  cache = elenco;
  return cache;
}

export function tuttiGliArticoli(lingua: Lingua = "it"): Articolo[] {
  return carica()[lingua];
}

export function articolo(slug: string, lingua: Lingua = "it") {
  return tuttiGliArticoli(lingua).find((a) => a.slug === slug) ?? null;
}

// `categoria` è sempre lo slug italiano (es. "progetti-esp32").
export function articoliDi(categoria: string, lingua: Lingua = "it") {
  return tuttiGliArticoli(lingua).filter((a) => a.categorie.includes(categoria));
}

export function nomeCategoria(slug: string, lingua: Lingua = "it") {
  const c = categorie.find((x) => x.slug === slug);
  if (!c) return slug;
  return lingua === "it" ? c.nome : c.en.nome;
}

// Articoli vicini per argomento, da proporre in fondo alla pagina: quelli della stessa
// categoria pubblicati subito prima e subito dopo, così ogni articolo ne propone di diversi.
export function correlati(a: Articolo, quanti = 3) {
  const tutti = tuttiGliArticoli(a.lingua);
  const stessa = tutti.filter((b) => b.slug === a.slug || b.categorie.some((c) => a.categorie.includes(c)));
  const qui = stessa.findIndex((b) => b.slug === a.slug);
  const vicini: Articolo[] = [];
  for (let passo = 1; vicini.length < quanti && passo < stessa.length; passo++) {
    for (const i of [qui + passo, qui - passo]) {
      if (stessa[i] && vicini.length < quanti) vicini.push(stessa[i]);
    }
  }
  const altri = tutti.filter((b) => b.slug !== a.slug && !vicini.includes(b));
  return [...vicini, ...altri].slice(0, quanti);
}

// Le date degli articoli sono in ora italiana senza fuso ("2026-05-04T19:29:11"):
// qui si aggiunge lo scarto giusto (+01:00 d'inverno, +02:00 d'estate) per Google.
export function conFuso(dataLocale: string) {
  if (/[zZ]|[+-]\d\d:\d\d$/.test(dataLocale)) return dataLocale;
  const istante = new Date(`${dataLocale}Z`);
  const parti = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", timeZoneName: "longOffset" }).formatToParts(istante);
  const scarto = parti.find((p) => p.type === "timeZoneName")?.value.replace("GMT", "") || "+01:00";
  return `${dataLocale}${scarto}`;
}

// Tutte le coppie di indirizzi italiano/inglese, per il selettore di lingua.
export function coppieArticoli(): [string, string][] {
  return tuttiGliArticoli("it")
    .filter((a) => a.altraLingua)
    .map((a) => [a.href, a.altraLingua as string]);
}
