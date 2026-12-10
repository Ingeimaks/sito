// Dati fissi del sito: indirizzi, lingue, menu e categorie in un unico posto.

// Durante l'anteprima su GitHub Pages il sito vive in una sottocartella
// (es. ingeimaks.github.io/sito). Con il dominio vero la variabile resta vuota.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Interruttori: si accendono solo nella pubblicazione sul dominio vero (vedi .github/workflows).
// In anteprima niente pubblicità, niente statistiche e la pagina chiede a Google di non indicizzarla.
export const anteprima = process.env.NEXT_PUBLIC_ANTEPRIMA === "1";
export const adsense = process.env.NEXT_PUBLIC_ADSENSE === "1" ? "ca-pub-9837830946662963" : null;
export const analytics = process.env.NEXT_PUBLIC_GA_ID || null;

// Il sito è in due lingue: l'italiano agli indirizzi di sempre, l'inglese sotto /en/.
export type Lingua = "it" | "en";
export const lingue: Lingua[] = ["it", "en"];
const LOCALE: Record<Lingua, string> = { it: "it-IT", en: "en-GB" };

export const sito = {
  nome: "Ingeimaks",
  autore: "Giovanni Mannara",
  url: "https://www.ingeimaks.it",
  email: "info@ingeimaks.it",
  descrizione: {
    it: "Progetti di elettronica con ESP32, Arduino e Raspberry Pi, IoT, edge AI e stampa 3D. Il sito di Giovanni Mannara, ingegnere e creator del canale Ingeimaks.",
    en: "Electronics projects with ESP32, Arduino and Raspberry Pi, IoT, edge AI and 3D printing. The website of Giovanni Mannara, engineer and creator of the Ingeimaks channel.",
  },
  mediakit: "https://ingeimaks.github.io/mediakit/",
  youtube: "https://www.youtube.com/@ingeimaks",
  iscriviti: "https://www.youtube.com/@ingeimaks?sub_confirmation=1",
};

// Indirizzi delle pagine fisse nelle due lingue. Quelli italiani sono gli stessi del vecchio sito.
export const pagine = {
  home: { it: "/", en: "/en/" },
  progetti: { it: "/progetti/", en: "/en/projects/" },
  collaborazioni: { it: "/collaborazioni/", en: "/en/collaborations/" },
  app: { it: "/app/", en: "/en/app/" },
  chiSono: { it: "/chi-sono/", en: "/en/about/" },
  contatti: { it: "/contattami/", en: "/en/contact/" },
  privacy: { it: "/privacy/", en: "/en/privacy/" },
} as const;

export type Pagina = keyof typeof pagine;

const vociMenu: { pagina: Pagina; it: string; en: string }[] = [
  { pagina: "progetti", it: "Progetti", en: "Projects" },
  { pagina: "collaborazioni", it: "Collaborazioni", en: "Work with me" },
  { pagina: "app", it: "App", en: "App" },
  { pagina: "chiSono", it: "Chi sono", en: "About" },
];

export function menuDi(lingua: Lingua) {
  return vociMenu.map((v) => ({ href: pagine[v.pagina][lingua], label: v[lingua] }));
}

export const social = [
  { chiave: "youtube", label: "YouTube", url: "https://www.youtube.com/@ingeimaks" },
  { chiave: "instagram", label: "Instagram", url: "https://instagram.com/ingeimaks" },
  { chiave: "facebook", label: "Facebook", url: "https://facebook.com/ingeimaks" },
  { chiave: "tiktok", label: "TikTok", url: "https://tiktok.com/@ingeimaks" },
  { chiave: "telegram", label: "Telegram", url: "https://t.me/ingeimaks" },
] as const;

// Gli "slug" italiani sono quelli del vecchio WordPress: gli indirizzi restano identici.
export const categorie = [
  {
    slug: "progetti-esp32",
    nome: "ESP32",
    descrizione: "Wi-Fi, Bluetooth e intelligenza artificiale su microcontrollore.",
    en: { slug: "esp32", nome: "ESP32", descrizione: "Wi-Fi, Bluetooth and AI on a microcontroller." },
  },
  {
    slug: "progetti-esp8266",
    nome: "ESP8266",
    descrizione: "Web server, access point e risparmio energetico.",
    en: { slug: "esp8266", nome: "ESP8266", descrizione: "Web servers, access points and power saving." },
  },
  {
    slug: "progetti-arduino",
    nome: "Arduino",
    descrizione: "Dalle basi ai progetti completi con sensori e motori.",
    en: { slug: "arduino", nome: "Arduino", descrizione: "From the basics to complete builds with sensors and motors." },
  },
  {
    slug: "progetti-raspberry-pi",
    nome: "Raspberry Pi",
    descrizione: "Linux, videosorveglianza e mini server.",
    en: { slug: "raspberry-pi", nome: "Raspberry Pi", descrizione: "Linux, video surveillance and mini servers." },
  },
  {
    slug: "progetti-stampa-3d",
    nome: "Stampa 3D",
    descrizione: "Costruire, configurare e usare una stampante 3D.",
    en: { slug: "3d-printing", nome: "3D printing", descrizione: "Building, configuring and using a 3D printer." },
  },
  {
    slug: "recensioni",
    nome: "Recensioni",
    descrizione: "Prodotti provati su progetti veri, pregi e difetti.",
    en: { slug: "reviews", nome: "Reviews", descrizione: "Products tested on real projects, pros and cons." },
  },
] as const;

export type Categoria = (typeof categorie)[number];

// Nome, descrizione e indirizzo di una categoria nella lingua richiesta.
export function categoriaIn(c: Categoria, lingua: Lingua) {
  return lingua === "it"
    ? { nome: c.nome, descrizione: c.descrizione, href: `/category/${c.slug}/` }
    : { nome: c.en.nome, descrizione: c.en.descrizione, href: `/en/category/${c.en.slug}/` };
}

// Aggiunge il prefisso dell'anteprima ai file statici (immagini in /public).
export function file(percorso: string) {
  return `${basePath}${percorso}`;
}

export function formattaNumero(n: number, lingua: Lingua = "it") {
  const locale = LOCALE[lingua];
  if (n >= 1_000_000) return `${(n / 1_000_000).toLocaleString(locale, { maximumFractionDigits: 1 })}M`;
  if (n >= 1_000) return `${(n / 1_000).toLocaleString(locale, { maximumFractionDigits: 1 })}k`;
  return n.toLocaleString(locale);
}

export function formattaData(iso: string, lingua: Lingua = "it") {
  return new Date(iso).toLocaleDateString(LOCALE[lingua], { day: "numeric", month: "long", year: "numeric" });
}

export function meseAnno(iso: string, lingua: Lingua = "it") {
  return new Date(iso).toLocaleDateString(LOCALE[lingua], { month: "short", year: "numeric" });
}

// Indirizzi delle due versioni di una pagina, per dire a Google che sono la stessa pagina in due lingue.
export function lingueAlternative(it: string, en: string | null) {
  return en ? { "it-IT": it, en, "x-default": it } : undefined;
}
