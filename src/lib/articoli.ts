// Legge gli articoli dalla cartella content/articoli (file Markdown) e li prepara per le pagine.
// Per aggiungere un articolo basta creare un nuovo file .md con la stessa intestazione degli altri.

import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { basePath, categorie } from "@/lib/sito";

export type Articolo = {
  slug: string;
  titolo: string;
  titoloSeo: string;
  data: string;
  aggiornato: string;
  categorie: string[];
  descrizione: string;
  copertina: string | null;
  html: string;
  minuti: number;
};

const cartella = path.join(process.cwd(), "content", "articoli");

// Link di affiliazione o abbreviati: vanno dichiarati a Google come sponsorizzati.
const sponsorizzati = /amzn\.to|amazon\.|bit\.ly|aliexpress|laserbuying|banggood|geekbuying/i;

function leggiIntestazione(blocco: string) {
  const dati: Record<string, unknown> = {};
  for (const riga of blocco.split("\n")) {
    const i = riga.indexOf(":");
    if (i === -1) continue;
    dati[riga.slice(0, i).trim()] = JSON.parse(riga.slice(i + 1).trim());
  }
  return dati;
}

function videoYoutube(id: string) {
  return (
    `<div class="video-yt"><a href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" rel="noopener">` +
    `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="Guarda il video su YouTube" loading="lazy" width="480" height="360">` +
    `<span class="video-yt-play" aria-hidden="true"></span></a></div>`
  );
}

function inHtml(markdown: string, slugValidi: Set<string>) {
  // Le righe "@[youtube](ID)" diventano un riquadro video leggero.
  const sorgente = markdown.replace(/^@\[youtube\]\(([\w-]{11})\)\s*$/gm, (_riga, id: string) => `\n${videoYoutube(id)}\n`);

  let html = marked.parse(sorgente, { gfm: true, breaks: true, async: false });

  // Link interni: se puntano a una pagina che non esiste più, resta solo il testo.
  html = html.replace(/<a href="(\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (tutto, href: string, _resto: string, testo: string) => {
    if (href.startsWith("/wp-content/")) return `<a href="${basePath}${href}">${testo}</a>`;
    const slug = href.replace(/^\/|\/$/g, "").split(/[?#]/)[0];
    if (!slugValidi.has(slug)) return testo;
    return `<a href="${basePath}/${slug}/">${testo}</a>`;
  });

  // Link esterni: si aprono in una nuova scheda; quelli di affiliazione sono marcati "sponsored".
  html = html.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*data-yt)/g, (_tutto, href: string) => {
    const rel = sponsorizzati.test(href) ? "sponsored nofollow noopener" : "noopener";
    return `<a href="${href}" target="_blank" rel="${rel}"`;
  });

  // Immagini: percorso corretto anche in anteprima e caricamento pigro.
  html = html.replace(/<img src="(\/[^"]+)"/g, (_tutto, src: string) => `<img loading="lazy" decoding="async" src="${basePath}${src}"`);

  // Tabelle larghe: scorrono in orizzontale su telefono.
  html = html.replace(/<table>/g, '<div class="tabella"><table>').replace(/<\/table>/g, "</table></div>");

  return html;
}

let cache: Articolo[] | null = null;

export function tuttiGliArticoli(): Articolo[] {
  if (cache) return cache;

  const file = fs.readdirSync(cartella).filter((f) => f.endsWith(".md"));
  const slugValidi = new Set(file.map((f) => f.replace(/\.md$/, "")));
  slugValidi.add("chi-sono").add("contattami").add("progetti").add("collaborazioni").add("app");

  const articoli = file.map((nome) => {
    const testo = fs.readFileSync(path.join(cartella, nome), "utf8").replace(/\r\n/g, "\n");
    const fine = testo.indexOf("\n---\n", 4);
    const dati = leggiIntestazione(testo.slice(4, fine));
    const corpo = testo.slice(fine + 5).trim();
    const parole = corpo.split(/\s+/).length;
    const validi = new Set<string>(categorie.map((c) => c.slug));

    return {
      slug: nome.replace(/\.md$/, ""),
      titolo: String(dati.titolo),
      titoloSeo: String(dati.titoloSeo ?? dati.titolo),
      data: String(dati.data),
      aggiornato: String(dati.aggiornato ?? dati.data),
      categorie: (dati.categorie as string[]).filter((c) => validi.has(c)),
      descrizione: String(dati.descrizione ?? ""),
      copertina: (dati.copertina as string | null) ?? null,
      html: inHtml(corpo, slugValidi),
      minuti: Math.max(1, Math.round(parole / 200)),
    } satisfies Articolo;
  });

  cache = articoli.sort((a, b) => b.data.localeCompare(a.data));
  return cache;
}

export function articolo(slug: string) {
  return tuttiGliArticoli().find((a) => a.slug === slug) ?? null;
}

export function articoliDi(categoria: string) {
  return tuttiGliArticoli().filter((a) => a.categorie.includes(categoria));
}

export function nomeCategoria(slug: string) {
  return categorie.find((c) => c.slug === slug)?.nome ?? slug;
}

// Articoli vicini per argomento, da proporre in fondo alla pagina.
export function correlati(a: Articolo, quanti = 3) {
  const stessa = tuttiGliArticoli().filter((b) => b.slug !== a.slug && b.categorie.some((c) => a.categorie.includes(c)));
  const altri = tuttiGliArticoli().filter((b) => b.slug !== a.slug && !stessa.includes(b));
  return [...stessa, ...altri].slice(0, quanti);
}
