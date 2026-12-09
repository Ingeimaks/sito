// Controllo finale del sito generato (cartella "out"):
// ogni link interno e ogni immagine devono puntare a un file che esiste davvero.
// Uso: npm run build && node scripts/controlla-sito.mjs

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(radice, "out");
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function pagine(cartella) {
  return readdirSync(cartella).flatMap((nome) => {
    const percorso = path.join(cartella, nome);
    if (statSync(percorso).isDirectory()) return nome === "_next" ? [] : pagine(percorso);
    return nome.endsWith(".html") ? [percorso] : [];
  });
}

function esiste(url) {
  let percorso = decodeURIComponent(url.split(/[?#]/)[0]);
  if (base && percorso.startsWith(base)) percorso = percorso.slice(base.length);
  const file = path.join(out, percorso);
  if (percorso.endsWith("/")) return existsSync(path.join(file, "index.html"));
  return existsSync(file) || existsSync(`${file}.html`) || existsSync(path.join(file, "index.html"));
}

let errori = 0;
const elenco = pagine(out);
for (const pagina of elenco) {
  const html = readFileSync(pagina, "utf8");
  const nome = path.relative(out, pagina);
  for (const [, attributo, url] of html.matchAll(/\s(href|src)="(\/[^"/][^"]*|\/)"/g)) {
    if (url.startsWith("/_next/") || url.startsWith(`${base}/_next/`)) continue;
    if (!esiste(url)) {
      errori += 1;
      console.log(`ROTTO  ${nome}  ${attributo}="${url}"`);
    }
  }
  if (!/<title>[^<]+<\/title>/.test(html)) {
    errori += 1;
    console.log(`SENZA TITOLO  ${nome}`);
  }
  if (!nome.startsWith("404") && !nome.startsWith("_not-found") && !/<link rel="canonical"/.test(html)) {
    errori += 1;
    console.log(`SENZA CANONICAL  ${nome}`);
  }
}

console.log(`${elenco.length} pagine controllate, ${errori} problemi.`);
process.exit(errori ? 1 : 0);
