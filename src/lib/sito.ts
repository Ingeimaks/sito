// Dati fissi del sito: indirizzi, menu e categorie in un unico posto.

// Durante l'anteprima su GitHub Pages il sito vive in una sottocartella
// (es. ingeimaks.github.io/sito). Con il dominio vero la variabile resta vuota.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Interruttori: si accendono solo nella pubblicazione sul dominio vero (vedi .github/workflows).
// In anteprima niente pubblicità, niente statistiche e la pagina chiede a Google di non indicizzarla.
export const anteprima = process.env.NEXT_PUBLIC_ANTEPRIMA === "1";
export const adsense = process.env.NEXT_PUBLIC_ADSENSE === "1" ? "ca-pub-9837830946662963" : null;
export const analytics = process.env.NEXT_PUBLIC_GA_ID || null;

export const sito = {
  nome: "Ingeimaks",
  autore: "Giovanni Mannara",
  url: "https://www.ingeimaks.it",
  email: "info@ingeimaks.it",
  descrizione:
    "Progetti di elettronica con ESP32, Arduino e Raspberry Pi, IoT, edge AI e stampa 3D. Il sito di Giovanni Mannara, ingegnere e creator del canale Ingeimaks.",
  mediakit: "https://ingeimaks.github.io/mediakit/",
  youtube: "https://www.youtube.com/@ingeimaks",
  iscriviti: "https://www.youtube.com/@ingeimaks?sub_confirmation=1",
};

export const menu = [
  { href: "/progetti/", label: "Progetti" },
  { href: "/collaborazioni/", label: "Collaborazioni" },
  { href: "/app/", label: "App" },
  { href: "/chi-sono/", label: "Chi sono" },
];

export const social = [
  { chiave: "youtube", label: "YouTube", url: "https://www.youtube.com/@ingeimaks" },
  { chiave: "instagram", label: "Instagram", url: "https://instagram.com/ingeimaks" },
  { chiave: "facebook", label: "Facebook", url: "https://facebook.com/ingeimaks" },
  { chiave: "tiktok", label: "TikTok", url: "https://tiktok.com/@ingeimaks" },
  { chiave: "telegram", label: "Telegram", url: "https://t.me/ingeimaks" },
] as const;

// Gli "slug" sono quelli del vecchio WordPress: gli indirizzi restano identici.
export const categorie = [
  { slug: "progetti-esp32", nome: "ESP32", descrizione: "Wi-Fi, Bluetooth e intelligenza artificiale su microcontrollore." },
  { slug: "progetti-esp8266", nome: "ESP8266", descrizione: "Web server, access point e risparmio energetico." },
  { slug: "progetti-arduino", nome: "Arduino", descrizione: "Dalle basi ai progetti completi con sensori e motori." },
  { slug: "progetti-raspberry-pi", nome: "Raspberry Pi", descrizione: "Linux, videosorveglianza e mini server." },
  { slug: "progetti-stampa-3d", nome: "Stampa 3D", descrizione: "Costruire, configurare e usare una stampante 3D." },
  { slug: "recensioni", nome: "Recensioni", descrizione: "Prodotti provati su progetti veri, pregi e difetti." },
] as const;

// Aggiunge il prefisso dell'anteprima ai file statici (immagini in /public).
export function file(percorso: string) {
  return `${basePath}${percorso}`;
}

export function formattaNumero(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toLocaleString("it-IT", { maximumFractionDigits: 1 })}M`;
  if (n >= 1_000) return `${(n / 1_000).toLocaleString("it-IT", { maximumFractionDigits: 1 })}k`;
  return n.toLocaleString("it-IT");
}

export function formattaData(iso: string) {
  return new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
}
