// Aggiorna i dati che il sito mostra in automatico:
//  - ultimi video e ultimi Short, dal feed pubblico di YouTube (nessuna chiave API)
//  - numeri del canale e dei social, dagli stessi file che usa il media kit
// Gira da solo prima di ogni build ("npm run build") e si può lanciare a mano con
// "npm run dati". Se una fonte non risponde, restano i dati salvati l'ultima volta.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fileVideo = path.join(radice, "src", "data", "video.json");
const fileNumeri = path.join(radice, "src", "data", "numeri.json");

const CANALE = "UCjsi-hdm0Tpt57xXyFvvVDw";
const SUFFISSO = CANALE.slice(2);
// Playlist automatiche di YouTube: "UULF" = solo video lunghi, "UUSH" = solo Short.
const FEED_LUNGHI = `https://www.youtube.com/feeds/videos.xml?playlist_id=UULF${SUFFISSO}`;
const FEED_SHORT = `https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${SUFFISSO}`;
const MEDIAKIT = "https://raw.githubusercontent.com/Ingeimaks/mediakit/master/src/data";

async function scarica(url) {
  const risposta = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!risposta.ok) throw new Error(`${url} ha risposto ${risposta.status}`);
  return risposta.text();
}

function decodifica(testo) {
  return testo
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function leggiFeed(xml) {
  const video = [];
  for (const [, voce] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = voce.match(/<yt:videoId>([^<]+)</)?.[1];
    const titolo = voce.match(/<title>([^<]*)</)?.[1];
    const data = voce.match(/<published>([^<]+)</)?.[1];
    const viste = voce.match(/<media:statistics views="(\d+)"/)?.[1];
    if (!id || !titolo || !data) continue;
    video.push({
      id,
      titolo: decodifica(titolo).trim(),
      data,
      visualizzazioni: viste ? Number(viste) : null,
    });
  }
  return video;
}

async function leggiJson(file, predefinito) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    return predefinito;
  }
}

async function aggiornaVideo() {
  const attuale = await leggiJson(fileVideo, { lunghi: [], short: [] });
  const nuovo = { ...attuale };
  for (const [chiave, url] of [["lunghi", FEED_LUNGHI], ["short", FEED_SHORT]]) {
    try {
      const video = leggiFeed(await scarica(url));
      if (video.length > 0) nuovo[chiave] = video.slice(0, 12);
    } catch (errore) {
      console.warn(`[dati] feed ${chiave} non disponibile, tengo i dati salvati: ${errore.message}`);
    }
  }
  nuovo.aggiornato = new Date().toISOString();
  await writeFile(fileVideo, JSON.stringify(nuovo, null, 2) + "\n");
  console.log(`[dati] video: ${nuovo.lunghi.length} lunghi, ${nuovo.short.length} Short`);
}

function numero(testo, chiave) {
  const trovato = testo.match(new RegExp(`"${chiave}":\\s*([\\d.]+)`));
  return trovato ? Number(trovato[1]) : null;
}

async function aggiornaNumeri() {
  const attuale = await leggiJson(fileNumeri, null);
  try {
    const [stats, social] = await Promise.all([
      scarica(`${MEDIAKIT}/stats.ts`),
      scarica(`${MEDIAKIT}/socials.ts`),
    ]);
    const blocco = (nome) => social.match(new RegExp(`"${nome}":\\s*\\{([\\s\\S]*?)\\}`))?.[1] ?? "";
    const conta = (nome) => numero(blocco(nome), "followers") ?? numero(blocco(nome), "subscribers");
    const numeri = {
      aggiornato: stats.match(/"updatedAt":\s*"([^"]+)"/)?.[1] ?? null,
      youtube: {
        iscritti: numero(stats, "subscribers"),
        visualizzazioni: numero(stats, "totalViews"),
        video: numero(stats, "videoCount"),
      },
      instagram: conta("instagram"),
      facebook: conta("facebook"),
      tiktok: conta("tiktok"),
      telegram: conta("telegram"),
    };
    const completi =
      numeri.youtube.iscritti && numeri.youtube.visualizzazioni && numeri.youtube.video &&
      numeri.instagram && numeri.facebook && numeri.tiktok && numeri.telegram;
    if (!completi) throw new Error("numeri incompleti nei file del media kit");
    // Se i numeri salvati sono più recenti di quelli del media kit (aggiornati a mano), restano quelli.
    if (attuale?.aggiornato && numeri.aggiornato && attuale.aggiornato > numeri.aggiornato) {
      console.log(`[dati] numeri salvati (${attuale.aggiornato}) più recenti del media kit (${numeri.aggiornato}): li tengo`);
      return;
    }
    await writeFile(fileNumeri, JSON.stringify(numeri, null, 2) + "\n");
    console.log(`[dati] numeri aggiornati al ${numeri.aggiornato}`);
  } catch (errore) {
    if (!attuale) throw new Error(`Numeri non disponibili e nessun dato salvato: ${errore.message}`);
    console.warn(`[dati] numeri non aggiornati, tengo quelli salvati: ${errore.message}`);
  }
}

await aggiornaVideo();
await aggiornaNumeri();
