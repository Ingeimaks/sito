// Crea i file che servono ai motori di ricerca e ad AdSense, dentro "public":
//  - sitemap.xml  elenco di tutte le pagine (stesso indirizzo del vecchio sito: /sitemap.xml)
//  - robots.txt   permessi per i motori di ricerca
//  - ads.txt      dichiarazione richiesta da AdSense (copiata dal vecchio sito)
// Gira da solo prima di ogni build.

import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITO = "https://www.ingeimaks.it";

const categorie = [
  "progetti-esp32",
  "progetti-esp8266",
  "progetti-arduino",
  "progetti-raspberry-pi",
  "progetti-stampa-3d",
  "recensioni",
];

const oggi = new Date().toISOString().slice(0, 10);
const pagine = [
  { percorso: "/", modifica: oggi },
  { percorso: "/progetti/", modifica: oggi },
  ...categorie.map((c) => ({ percorso: `/category/${c}/`, modifica: oggi })),
  { percorso: "/collaborazioni/", modifica: oggi },
  { percorso: "/app/", modifica: oggi },
  { percorso: "/chi-sono/", modifica: oggi },
  { percorso: "/contattami/", modifica: oggi },
  { percorso: "/privacy/", modifica: oggi },
];

const cartella = path.join(radice, "content", "articoli");
for (const nome of (await readdir(cartella)).filter((f) => f.endsWith(".md")).sort()) {
  const testo = await readFile(path.join(cartella, nome), "utf8");
  const aggiornato = testo.match(/^aggiornato:\s*"([^"]+)"/m)?.[1] ?? testo.match(/^data:\s*"([^"]+)"/m)?.[1];
  pagine.push({ percorso: `/${nome.replace(/\.md$/, "")}/`, modifica: (aggiornato ?? oggi).slice(0, 10) });
}

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pagine.map((p) => `  <url><loc>${SITO}${p.percorso}</loc><lastmod>${p.modifica}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;

await writeFile(path.join(radice, "public", "sitemap.xml"), sitemap);
await writeFile(path.join(radice, "public", "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITO}/sitemap.xml\n`);
await writeFile(path.join(radice, "public", "ads.txt"), "google.com, pub-9837830946662963, DIRECT, f08c47fec0942fa0\n");

console.log(`[seo] sitemap con ${pagine.length} pagine, robots.txt e ads.txt creati`);
