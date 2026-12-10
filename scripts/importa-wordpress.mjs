// Importa gli articoli dal vecchio WordPress (una tantum).
// Legge gli articoli pubblici dalla REST API, tiene solo quelli elencati in
// scripts/articoli-da-migrare.json, converte il testo in Markdown e scarica le
// immagini negli stessi percorsi di oggi (/wp-content/uploads/...), così anche
// gli indirizzi delle immagini restano validi per Google.
//
// Uso: node scripts/importa-wordpress.mjs [nome-articolo ...]
// Non modifica nulla sul sito WordPress: legge soltanto.

import { mkdir, readFile, readdir, writeFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cartellaArticoli = path.join(radice, "content", "articoli");
const cartellaPubblica = path.join(radice, "public");
const ORIGINE = "https://www.ingeimaks.it";
const UA = "Mozilla/5.0 (migrazione sito Ingeimaks)";

const daMigrare = JSON.parse(await readFile(path.join(radice, "scripts", "articoli-da-migrare.json"), "utf8"));

// Senza argomenti importa tutto l'elenco (ATTENZIONE: riscrive gli articoli, perdendo i ritocchi fatti a mano).
// Con argomenti importa solo quegli articoli: node scripts/importa-wordpress.mjs nome-articolo altro-articolo
const soloQuesti = process.argv.slice(2);

async function api(percorso) {
  const risposta = await fetch(`${ORIGINE}/wp-json/wp/v2/${percorso}`, { headers: { "User-Agent": UA } });
  if (!risposta.ok) throw new Error(`${percorso}: ${risposta.status}`);
  return risposta.json();
}

function decodifica(testo) {
  return testo
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&hellip;/g, "…");
}

function soloTesto(html) {
  return decodifica(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function idYoutube(url) {
  return url.match(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/)?.[1] ?? null;
}

const immaginiDaScaricare = new Set();
// originale -> versione ridotta usata nell'articolo (ripiego se l'originale non esiste più)
const ripieghi = new Map();

// Porta gli indirizzi interni in forma relativa e segna le immagini da scaricare.
function sistemaUrl(url) {
  if (!url) return url;
  const interno = url.match(/^https?:\/\/(?:www\.)?ingeimaks\.it(\/.*)?$/);
  if (!interno) return url;
  const percorso = interno[1] ?? "/";
  if (percorso.startsWith("/wp-content/uploads/")) immaginiDaScaricare.add(percorso);
  return percorso;
}

const turndown = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
  emDelimiter: "*",
});
turndown.use(gfm);

// Video YouTube incorporati: diventano una riga "@[youtube](ID)" che il sito
// trasforma in un riquadro leggero (il player si carica solo al clic).
turndown.addRule("youtube", {
  filter: (nodo) =>
    (nodo.nodeName === "IFRAME" && !!idYoutube(nodo.getAttribute("src") ?? "")) ||
    (nodo.nodeName === "FIGURE" && /wp-block-embed/.test(nodo.getAttribute("class") ?? "")),
  replacement: (_contenuto, nodo) => {
    const html = nodo.outerHTML ?? "";
    const id = idYoutube(html);
    return id ? `\n\n@[youtube](${id})\n\n` : "\n\n";
  },
});

turndown.addRule("immagine", {
  filter: "img",
  replacement: (_contenuto, nodo) => {
    const usato = nodo.getAttribute("src") ?? "";
    // Teniamo esattamente l'immagine mostrata nel vecchio articolo (di solito larga 1024 px):
    // è più leggera dell'originale e il suo indirizzo è quello che Google conosce.
    const src = sistemaUrl(usato);
    if (!src) return "";
    const alt = (nodo.getAttribute("alt") ?? "").replace(/[\[\]]/g, "");
    return `![${alt}](${src})`;
  },
});

turndown.addRule("link", {
  filter: (nodo) => nodo.nodeName === "A" && !!nodo.getAttribute("href"),
  replacement: (contenuto, nodo) => {
    const href = sistemaUrl(nodo.getAttribute("href"));
    const testo = contenuto.trim();
    if (!testo) return "";
    return `[${testo}](${href})`;
  },
});

// Script, annunci e stili incollati nel testo non servono.
turndown.remove(["script", "style", "ins", "noscript", "form"]);

async function esiste(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function scaricaImmagine(percorso) {
  const destinazione = path.join(cartellaPubblica, decodeURIComponent(percorso));
  if (await esiste(destinazione)) return true;
  const risposta = await fetch(`${ORIGINE}${percorso}`, { headers: { "User-Agent": UA } });
  if (!risposta.ok) {
    console.warn(`  immagine non trovata (${risposta.status}): ${percorso}`);
    return false;
  }
  await mkdir(path.dirname(destinazione), { recursive: true });
  await writeFile(destinazione, Buffer.from(await risposta.arrayBuffer()));
  return true;
}

function frontmatter(dati) {
  const righe = Object.entries(dati).map(([chiave, valore]) => `${chiave}: ${JSON.stringify(valore)}`);
  return `---\n${righe.join("\n")}\n---\n`;
}

const categorieWp = Object.fromEntries((await api("categories?per_page=100&_fields=id,slug")).map((c) => [c.id, c.slug]));
const media = [
  ...(await api("media?per_page=100&page=1&_fields=id,source_url,alt_text")),
  ...(await api("media?per_page=100&page=2&_fields=id,source_url,alt_text").catch(() => [])),
];
const mediaPerId = Object.fromEntries(media.map((m) => [m.id, m]));
const articoli = await api(
  "posts?per_page=100&_fields=id,date,modified,slug,title,content,excerpt,featured_media,categories,yoast_head_json.title,yoast_head_json.description",
);
const categorieValide = new Set([
  "progetti-esp32",
  "progetti-esp8266",
  "progetti-arduino",
  "progetti-raspberry-pi",
  "progetti-stampa-3d",
  "recensioni",
]);

await mkdir(cartellaArticoli, { recursive: true });
let importati = 0;

for (const articolo of articoli) {
  const scelta = daMigrare[articolo.slug];
  if (!scelta) continue;
  if (soloQuesti.length > 0 && !soloQuesti.includes(articolo.slug)) continue;

  const corpo = turndown
    .turndown(articolo.content.rendered)
    .replace(/ /g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const copertina = mediaPerId[articolo.featured_media];
  const titoloOriginale = decodifica(articolo.title.rendered).trim();
  const seo = articolo.yoast_head_json ?? {};
  const dati = {
    titolo: scelta.titolo ?? titoloOriginale,
    // Il titolo che Google conosce resta quello del vecchio sito.
    titoloSeo: decodifica(seo.title ?? titoloOriginale).trim(),
    data: articolo.date,
    aggiornato: articolo.modified,
    categorie: (scelta.categorie ?? articolo.categories.map((id) => categorieWp[id])).filter((c) => categorieValide.has(c)),
    descrizione: seo.description
      ? decodifica(seo.description).trim()
      : soloTesto(articolo.excerpt.rendered).replace(/\s*\[…\]$/, "…"),
    copertina: copertina ? sistemaUrl(copertina.source_url) : null,
  };

  await writeFile(path.join(cartellaArticoli, `${articolo.slug}.md`), `${frontmatter(dati)}\n${corpo}\n`);
  importati += 1;
  console.log(`importato: ${articolo.slug}`);
}

console.log(`\n${importati} articoli importati. Scarico ${immaginiDaScaricare.size} immagini...`);
let scaricate = 0;
for (const percorso of immaginiDaScaricare) {
  if (await scaricaImmagine(percorso)) {
    scaricate += 1;
    continue;
  }
  // L'originale non c'è: provo la versione ridotta e correggo gli articoli.
  const ripiego = ripieghi.get(percorso);
  if (ripiego && (await scaricaImmagine(ripiego))) {
    scaricate += 1;
    for (const nome of await readdir(cartellaArticoli)) {
      const file = path.join(cartellaArticoli, nome);
      const testo = await readFile(file, "utf8");
      if (testo.includes(percorso)) await writeFile(file, testo.replaceAll(percorso, ripiego));
    }
    console.log(`  uso la versione ridotta: ${ripiego}`);
  }
}
console.log(`${scaricate} immagini pronte in public/wp-content/uploads.`);
