// Crea i file che servono ai motori di ricerca, ai social e ad AdSense. Gira da solo prima di ogni build.
//
//  - public/sitemap.xml           elenco di tutte le pagine, in italiano e in inglese
//  - public/robots.txt            permessi per i motori di ricerca
//  - public/ads.txt               dichiarazione richiesta da AdSense (copiata dal vecchio sito)
//  - public/feed.xml              feed RSS italiano (public/en/feed.xml quello inglese)
//  - public/<vecchio indirizzo>/  paginette che portano dai vecchi indirizzi WordPress a quelli nuovi
//  - src/data/immagini.json       larghezza e altezza di ogni immagine (evita i "salti" mentre la pagina carica)
//  - public/brand/og.jpg          immagine mostrata quando si condivide il sito (creata solo se manca)
//  - src/app/icon.png e apple-icon.png   icone del sito (create solo se mancano)
//
// Lanciato due volte di seguito produce gli stessi identici file.

import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { setTimeout as pausa } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

// ---------- Impostazioni ----------

const SITO = "https://www.ingeimaks.it";

// In anteprima il sito vive in una sottocartella (es. /sito): serve per i link delle paginette di reindirizzamento.
const PREFISSO = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Data dell'ultima modifica vera a Collaborazioni, App, Chi sono, Contatti e Privacy.
// Va cambiata A MANO quando si ritocca una di queste pagine: mai la data di oggi,
// perché il sito viene ricostruito ogni giorno e Google capirebbe che la data è finta.
const PAGINE_FISSE_AGGIORNATE = "2026-12-10";

// Indirizzi delle pagine fisse nelle due lingue: devono restare uguali a "pagine" in src/lib/sito.ts.
const PAGINE = {
  home: { it: "/", en: "/en/" },
  progetti: { it: "/progetti/", en: "/en/projects/" },
  collaborazioni: { it: "/collaborazioni/", en: "/en/collaborations/" },
  app: { it: "/app/", en: "/en/app/" },
  chiSono: { it: "/chi-sono/", en: "/en/about/" },
  contatti: { it: "/contattami/", en: "/en/contact/" },
  privacy: { it: "/privacy/", en: "/en/privacy/" },
};

// Queste due cambiano quando esce un articolo nuovo: la loro data è quella dell'articolo più recente.
const PAGINE_CON_ELENCO_ARTICOLI = ["home", "progetti"];

// Categorie: devono restare uguali a "categorie" in src/lib/sito.ts.
const CATEGORIE = [
  { slug: "progetti-esp32", nome: "ESP32", en: { slug: "esp32", nome: "ESP32" } },
  { slug: "progetti-esp8266", nome: "ESP8266", en: { slug: "esp8266", nome: "ESP8266" } },
  { slug: "progetti-arduino", nome: "Arduino", en: { slug: "arduino", nome: "Arduino" } },
  { slug: "progetti-raspberry-pi", nome: "Raspberry Pi", en: { slug: "raspberry-pi", nome: "Raspberry Pi" } },
  { slug: "progetti-stampa-3d", nome: "Stampa 3D", en: { slug: "3d-printing", nome: "3D printing" } },
  { slug: "recensioni", nome: "Recensioni", en: { slug: "reviews", nome: "Reviews" } },
];

// Titolo e descrizione dei due feed (le descrizioni sono le stesse di src/lib/sito.ts).
const FEED = {
  it: {
    file: "feed.xml",
    lingua: "it-IT",
    home: PAGINE.home.it,
    titolo: "Ingeimaks",
    descrizione:
      "Progetti di elettronica con ESP32, Arduino e Raspberry Pi, IoT, edge AI e stampa 3D. Il sito di Giovanni Mannara, ingegnere e creator del canale Ingeimaks.",
  },
  en: {
    file: "en/feed.xml",
    lingua: "en",
    home: PAGINE.home.en,
    titolo: "Ingeimaks (English)",
    descrizione:
      "Electronics projects with ESP32, Arduino and Raspberry Pi, IoT, edge AI and 3D printing. The website of Giovanni Mannara, engineer and creator of the Ingeimaks channel.",
  },
};

// Vecchi indirizzi del sito WordPress che hanno un equivalente vero nel sito nuovo:
// a sinistra il vecchio indirizzo, a destra dove deve portare.
// Gli indirizzi che non compaiono qui (archivi per data, pagine di servizio di WordPress...) restano
// "non trovati". Nota: per Google un rimando vale davvero solo se la pagina di arrivo parla della
// stessa cosa; per gli articoli fuori tema serve soprattutto a non lasciare a piedi i lettori.
const VECCHI_INDIRIZZI = {
  "/tag/esp32/": "/category/progetti-esp32/",
  "/tag/esp8266/": "/category/progetti-esp8266/",
  "/tag/wifi/": "/category/progetti-esp8266/",
  "/tag/webserver/": "/category/progetti-esp8266/",
  "/tag/arduino/": "/category/progetti-arduino/",
  "/tag/stampa3d/": "/category/progetti-stampa-3d/",

  "/tag/project/": "/progetti/",
  "/tag/bigproject/": "/progetti/",
  "/tag/diy/": "/progetti/",
  "/tag/fai-da-te/": "/progetti/",
  "/tag/python/": "/progetti/",
  "/category/progetti-fai-da-te/": "/progetti/",
  "/category/altri-argomenti/": "/progetti/",
  "/altri-argomenti/": "/progetti/",

  "/tag/abotme/": "/chi-sono/",
  "/author/ingeimaks/": "/chi-sono/",
  "/category/about-me/": "/chi-sono/",

  "/come-funziona-blynk-con-esp8266-insieme-alla-sonda-ph/": "/come-misurare-il-ph-con-arduino-uno/",

  // Articoli, categorie, tag e pagine del vecchio sito che non esistono più: rimandano alla pagina
  // nuova più vicina per argomento, così chi arriva da un vecchio link trova comunque qualcosa di utile.
  "/tutto-quello-che-ce-da-sapere-sullarduino-day-2023/": "/category/progetti-arduino/",
  "/hack-fortnite-invisible-man-con-arduino/": "/category/progetti-arduino/",
  "/download-simplify-3d-patch/": "/category/progetti-stampa-3d/",
  "/recensione-zxinwei-caricabatterie-da-muro/": "/category/recensioni/",
  "/presentazione-canale/": "/chi-sono/",
  "/come-hackerare-il-t-rex-di-google-chrome-tutorial-ita/": "/progetti/",
  "/download-kali-linux-2-0-su-pen-drive/": "/progetti/",
  "/il-futuro-di-whatsapp/": "/progetti/",
  "/cosa-contengono-le-mystery-box/": "/progetti/",
  "/come-giocare-a-fortnite-in-realta-virtuale-vr/": "/progetti/",
  "/category/news/": "/progetti/",
  "/category/linux/": "/progetti/",
  "/category/cose-varie/": "/progetti/",
  "/tag/game/": "/progetti/",
  "/tag/kali-linux/": "/progetti/",
  "/tag/linux/": "/progetti/",
  "/tag/sistema-operativo/": "/progetti/",
  "/member-directory/": "/",
  "/avventura-su-due-ruote-napoli-roma/": "/",

  // Il vecchio feed di WordPress.
  "/feed/": "/feed.xml",
};

const ADS_TXT = "google.com, pub-9837830946662963, DIRECT, f08c47fec0942fa0\n";

// Colori dello stile "scheda tecnica".
const CARTA = "#f3efe6";
const NERO = "#14171a";
const GRIGIO = "#565c63";
const ROSSO = "#dc4530";

// ---------- Attrezzi ----------

const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pubblica = path.join(radice, "public");

// Scrive un file (creando le cartelle che mancano) solo se il contenuto è cambiato.
// Su Windows un file appena scritto può risultare "occupato" per un attimo (antivirus,
// anteprima del sito aperta): in quel caso si aspetta un momento e si riprova.
async function scrivi(file, contenuto) {
  for (let tentativo = 1; ; tentativo += 1) {
    try {
      const attuale = existsSync(file) ? await readFile(file, "utf8") : null;
      if (attuale === contenuto) return;
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, contenuto);
      return;
    } catch (errore) {
      if (tentativo === 5 || !["EBUSY", "EPERM"].includes(errore.code)) throw errore;
      await pausa(300 * tentativo);
    }
  }
}

// Rende un testo sicuro dentro XML e HTML: "Tom & Jerry" -> "Tom &amp; Jerry".
function xml(testo) {
  return String(testo)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Ordine alfabetico semplice, uguale su ogni computer.
function alfabetico(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

// Legge l'intestazione di un articolo (le righe tra i due "---": una chiave per riga, valore in JSON).
async function intestazione(file) {
  const testo = (await readFile(file, "utf8")).replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const fine = testo.indexOf("\n---\n", 4);
  const dati = {};
  for (const riga of testo.slice(4, fine).split("\n")) {
    const i = riga.indexOf(":");
    if (i !== -1) dati[riga.slice(0, i).trim()] = JSON.parse(riga.slice(i + 1).trim());
  }
  return dati;
}

// ---------- Date ----------

const GIORNI = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MESI = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Chiede a Node (che conosce il calendario dei fusi orari) se in un certo istante
// in Italia vale l'ora solare ("+01:00") o quella legale ("+02:00").
const orologioRoma = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Rome", timeZoneName: "longOffset" });
function fusoRoma(istante) {
  const nome = orologioRoma.formatToParts(istante).find((parte) => parte.type === "timeZoneName").value;
  return nome.replace("GMT", "") || "+00:00";
}

// Le date degli articoli sono ora italiana senza fuso ("2026-05-04T19:29:11").
// I feed vogliono il formato RFC 822 con il fuso: "Mon, 04 May 2026 19:29:11 +0200".
function dataRss(oraItaliana) {
  const [giornoMese, orario = "00:00:00"] = oraItaliana.split("T");
  const [anno, mese, giorno] = giornoMese.split("-").map(Number);
  const ore = orario.length === 5 ? `${orario}:00` : orario.slice(0, 8);
  // Si prova con l'ora solare: l'istante che ne esce dista al massimo un'ora da quello vero
  // e basta per sapere quale fuso valeva davvero in quel momento.
  const fuso = fusoRoma(new Date(`${giornoMese}T${ore}+01:00`));
  const giornoSettimana = GIORNI[new Date(Date.UTC(anno, mese - 1, giorno)).getUTCDay()];
  return `${giornoSettimana}, ${String(giorno).padStart(2, "0")} ${MESI[mese - 1]} ${anno} ${ore} ${fuso.replace(":", "")}`;
}

// La più recente di un elenco di date scritte come "2026-05-04T19:29:11".
function piuRecente(date) {
  return [...date].sort(alfabetico).at(-1);
}

// ---------- Articoli ----------

const cartellaIt = path.join(radice, "content", "articoli");
const cartellaEn = path.join(radice, "content", "articoli-en");

const articoli = [];
for (const nome of (await readdir(cartellaIt)).filter((f) => f.endsWith(".md")).sort(alfabetico)) {
  const it = await intestazione(path.join(cartellaIt, nome));
  const fileEn = path.join(cartellaEn, nome);
  const en = existsSync(fileEn) ? await intestazione(fileEn) : null;
  const slug = nome.replace(/\.md$/, "");
  if (!it.data) throw new Error(`[seo] content/articoli/${nome}: manca la riga "data" nell'intestazione`);
  if (en && !en.slug) throw new Error(`[seo] content/articoli-en/${nome}: manca la riga "slug" nell'intestazione`);
  articoli.push({
    it: `/${slug}/`,
    en: en ? `/en/${en.slug}/` : null,
    titolo: { it: it.titolo, en: en?.titolo },
    descrizione: { it: it.descrizione ?? "", en: en?.descrizione ?? "" },
    data: it.data,
    aggiornato: it.aggiornato ?? it.data,
    categorie: it.categorie ?? [],
  });
}

const ultimoAggiornamento = piuRecente(articoli.map((a) => a.aggiornato));

// ---------- Elenco di tutte le pagine ----------
// Ogni voce: indirizzo italiano, indirizzo inglese (null se la traduzione non c'è), data dell'ultima modifica.

const pagine = [];

for (const [chiave, indirizzi] of Object.entries(PAGINE)) {
  const conElenco = PAGINE_CON_ELENCO_ARTICOLI.includes(chiave);
  pagine.push({ ...indirizzi, modifica: (conElenco ? ultimoAggiornamento : PAGINE_FISSE_AGGIORNATE).slice(0, 10) });
}

for (const categoria of CATEGORIE) {
  // La pagina di una categoria cambia quando cambia uno dei suoi articoli.
  const suoi = articoli.filter((a) => a.categorie.includes(categoria.slug));
  pagine.push({
    it: `/category/${categoria.slug}/`,
    en: `/en/category/${categoria.en.slug}/`,
    modifica: (suoi.length ? piuRecente(suoi.map((a) => a.aggiornato)) : ultimoAggiornamento).slice(0, 10),
  });
}

for (const articolo of articoli) {
  pagine.push({ it: articolo.it, en: articolo.en, modifica: articolo.aggiornato.slice(0, 10) });
}

// ---------- sitemap.xml ----------

function voceSitemap(pagina, lingua) {
  const righe = [`    <loc>${SITO}${pagina[lingua]}</loc>`, `    <lastmod>${pagina.modifica}</lastmod>`];
  // Se la pagina esiste in tutte e due le lingue lo si dice a Google, in entrambe le voci.
  if (pagina.en) {
    righe.push(
      `    <xhtml:link rel="alternate" hreflang="it" href="${SITO}${pagina.it}"/>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${SITO}${pagina.en}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITO}${pagina.it}"/>`,
    );
  }
  return `  <url>\n${righe.join("\n")}\n  </url>`;
}

const vociSitemap = pagine.flatMap((p) => (p.en ? [voceSitemap(p, "it"), voceSitemap(p, "en")] : [voceSitemap(p, "it")]));

await scrivi(
  path.join(pubblica, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${vociSitemap.join("\n")}\n` +
    `</urlset>\n`,
);

// ---------- robots.txt e ads.txt ----------

await scrivi(path.join(pubblica, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITO}/sitemap.xml\n`);
await scrivi(path.join(pubblica, "ads.txt"), ADS_TXT);

// ---------- Feed RSS ----------

async function scriviFeed(lingua) {
  const feed = FEED[lingua];
  // Tutti gli articoli che esistono in questa lingua, dal più recente.
  const voci = articoli.filter((a) => a[lingua]).sort((a, b) => alfabetico(b.data, a.data));

  const elementi = voci.map((a) => {
    const indirizzo = `${SITO}${a[lingua]}`;
    const nomiCategorie = a.categorie
      .map((slug) => CATEGORIE.find((c) => c.slug === slug))
      .filter(Boolean)
      .map((c) => (lingua === "it" ? c.nome : c.en.nome));
    return [
      `    <item>`,
      `      <title>${xml(a.titolo[lingua])}</title>`,
      `      <link>${xml(indirizzo)}</link>`,
      `      <guid isPermaLink="true">${xml(indirizzo)}</guid>`,
      `      <pubDate>${dataRss(a.data)}</pubDate>`,
      `      <description>${xml(a.descrizione[lingua])}</description>`,
      ...nomiCategorie.map((nome) => `      <category>${xml(nome)}</category>`),
      `    </item>`,
    ].join("\n");
  });

  const dataFeed = voci.length ? [`    <lastBuildDate>${dataRss(piuRecente(voci.map((a) => a.aggiornato)))}</lastBuildDate>`] : [];

  await scrivi(
    path.join(pubblica, feed.file),
    [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
      `  <channel>`,
      `    <title>${xml(feed.titolo)}</title>`,
      `    <link>${SITO}${feed.home}</link>`,
      `    <description>${xml(feed.descrizione)}</description>`,
      `    <language>${feed.lingua}</language>`,
      ...dataFeed,
      `    <atom:link href="${SITO}/${feed.file}" rel="self" type="application/rss+xml"/>`,
      ...elementi,
      `  </channel>`,
      `</rss>`,
      ``,
    ].join("\n"),
  );
  return voci.length;
}

const vociFeed = { it: await scriviFeed("it"), en: await scriviFeed("en") };

// ---------- Paginette di reindirizzamento ----------
// GitHub Pages non sa "girare" un indirizzo a un altro: al posto del vecchio indirizzo si mette
// una pagina quasi vuota che porta subito a quello nuovo e dice a Google qual è la pagina giusta.

const indirizziVeri = new Set(pagine.map((p) => p.it));

for (const [vecchio, nuovo] of Object.entries(VECCHI_INDIRIZZI)) {
  if (indirizziVeri.has(vecchio)) {
    throw new Error(`[seo] VECCHI_INDIRIZZI: ${vecchio} è una pagina vera del sito, non può essere reindirizzata`);
  }
  if (!indirizziVeri.has(nuovo) && nuovo !== "/feed.xml") {
    throw new Error(`[seo] VECCHI_INDIRIZZI: ${vecchio} porta a ${nuovo}, che non esiste`);
  }
  const canonico = xml(`${SITO}${nuovo}`); // l'indirizzo "ufficiale", sempre sul dominio vero
  const destinazione = xml(`${PREFISSO}${nuovo}`); // dove andare davvero (funziona anche in anteprima)
  await scrivi(
    path.join(pubblica, vecchio, "index.html"),
    [
      `<!doctype html>`,
      `<html lang="it">`,
      `<meta charset="utf-8">`,
      `<title>Pagina spostata | Ingeimaks</title>`,
      `<link rel="canonical" href="${canonico}">`,
      `<meta http-equiv="refresh" content="0; url=${destinazione}">`,
      `<p>Questa pagina si è spostata: <a href="${destinazione}">vai alla nuova pagina</a>.</p>`,
      ``,
    ].join("\n"),
  );
}

// ---------- Immagine per i social (public/brand/og.jpg) ----------
// Creata solo se manca: così non cambia a ogni build. Per rifarla basta cancellare il file.

const logo = path.join(pubblica, "brand", "logo.png");
const immagineSocial = path.join(pubblica, "brand", "og.jpg");

if (!existsSync(immagineSocial)) {
  const mono = `font-family="Consolas, 'Courier New', monospace" font-size="20" letter-spacing="3" fill="${NERO}"`;
  const disegno = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <!-- carta millimetrata: quadretti da 20 px, con una riga più marcata ogni 100 px -->
    <pattern id="quadretti" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M20 0.5H0.5V20" fill="none" stroke="${NERO}" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
    <pattern id="quadri" width="100" height="100" patternUnits="userSpaceOnUse">
      <path d="M100 1H1V100" fill="none" stroke="${NERO}" stroke-opacity="0.05" stroke-width="2"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="${CARTA}"/>
  <rect width="1200" height="630" fill="url(#quadretti)"/>
  <rect width="1200" height="630" fill="url(#quadri)"/>

  <!-- riga in alto -->
  <text x="60" y="56" ${mono}>SCHEDA TECNICA</text>
  <text x="1140" y="56" text-anchor="end" ${mono}>www.ingeimaks.it</text>
  <rect x="60" y="72" width="1080" height="2" fill="${NERO}"/>

  <!-- scritta, sottolineatura rossa e argomenti -->
  <text x="53" y="394" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="166" fill="${NERO}">INGEIMAKS</text>
  <rect x="60" y="420" width="1080" height="16" fill="${ROSSO}"/>
  <text x="60" y="500" font-family="Arial, Helvetica, sans-serif" font-size="40" fill="${GRIGIO}">Elettronica · IoT · Edge AI · Stampa 3D</text>

  <!-- riga in basso -->
  <rect x="60" y="556" width="1080" height="2" fill="${NERO}"/>
  <text x="60" y="590" ${mono}>ESP32 · ARDUINO · RASPBERRY PI</text>
  <text x="1140" y="590" text-anchor="end" ${mono}>GIOVANNI MANNARA</text>
</svg>`;
  // Il logo (200x200, sfondo trasparente) va in alto a sinistra, a 120 px.
  const logoPiccolo = await sharp(logo).resize(120, 120).toBuffer();
  await sharp(Buffer.from(disegno))
    .composite([{ input: logoPiccolo, left: 60, top: 112 }])
    .flatten({ background: CARTA })
    .jpeg({ quality: 88 })
    .toFile(immagineSocial);
  console.log("[seo] creata public/brand/og.jpg");
}

// ---------- Icone del sito (src/app/icon.png e apple-icon.png) ----------
// Il logo ingrandito su fondo color carta. Anche queste si creano solo se mancano.

for (const [nome, lato] of [
  ["icon.png", 512],
  ["apple-icon.png", 180],
]) {
  const file = path.join(radice, "src", "app", nome);
  if (existsSync(file)) continue;
  const latoLogo = Math.round(lato * 0.78); // il logo occupa circa il 78% del lato
  const logoGrande = await sharp(logo).resize(latoLogo, latoLogo).toBuffer();
  await sharp({ create: { width: lato, height: lato, channels: 3, background: CARTA } })
    .composite([{ input: logoGrande, gravity: "centre" }])
    .removeAlpha() // l'icona finale non ha parti trasparenti
    .png()
    .toFile(file);
  console.log(`[seo] creata src/app/${nome}`);
}

// ---------- Dimensioni delle immagini (src/data/immagini.json) ----------
// Per ogni immagine: "/percorso/pubblico.png": [larghezza, altezza].

const CARTELLE_IMMAGINI = ["wp-content/uploads", "brand"];
const dimensioni = [];

for (const cartella of CARTELLE_IMMAGINI) {
  const elenco = await readdir(path.join(pubblica, cartella), { recursive: true });
  for (const relativo of elenco.filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f))) {
    const file = path.join(pubblica, cartella, relativo);
    const info = await sharp(file).metadata();
    // "autoOrient" tiene conto delle foto scattate col telefono in verticale.
    const larghezza = info.autoOrient?.width ?? info.width;
    const altezza = info.autoOrient?.height ?? info.height;
    // Il percorso come compare nelle pagine: sempre con le barre in avanti.
    const percorso = `/${cartella}/${relativo.split(path.sep).join("/")}`;
    dimensioni.push([percorso, larghezza, altezza]);
  }
}

dimensioni.sort((a, b) => alfabetico(a[0], b[0]));

await scrivi(
  path.join(radice, "src", "data", "immagini.json"),
  `{\n${dimensioni.map(([percorso, l, a]) => `  ${JSON.stringify(percorso)}: [${l}, ${a}]`).join(",\n")}\n}\n`,
);

// ---------- Riepilogo ----------

console.log(
  `[seo] sitemap: ${vociSitemap.length} indirizzi (${pagine.length} in italiano, ${pagine.filter((p) => p.en).length} in inglese) | ` +
    `feed: ${vociFeed.it} voci in italiano, ${vociFeed.en} in inglese | ` +
    `reindirizzamenti: ${Object.keys(VECCHI_INDIRIZZI).length} | immagini misurate: ${dimensioni.length}`,
);
