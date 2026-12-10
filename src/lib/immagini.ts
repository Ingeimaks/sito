// Larghezza e altezza delle immagini del sito, misurate da scripts/genera-file-seo.mjs
// e salvate in src/data/immagini.json. Servono al browser per riservare lo spazio giusto
// prima che l'immagine arrivi (niente "salti" della pagina).

import fs from "node:fs";
import path from "node:path";

let misure: Record<string, [number, number]> | null = null;

export function dimensioni(percorso: string): [number, number] | null {
  if (!misure) {
    try {
      misure = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src", "data", "immagini.json"), "utf8"));
    } catch {
      misure = {};
    }
  }
  return misure?.[decodeURIComponent(percorso)] ?? null;
}
