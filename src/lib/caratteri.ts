// Caratteri del sito, condivisi dalle due versioni (italiana e inglese):
// Archivo (largo, per i titoli), IBM Plex Sans (testo) e IBM Plex Mono (etichette e codice).

import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Il monospaziato serve solo per etichette piccole: non lo precarichiamo.
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
});

export const classiCaratteri = `${archivo.variable} ${plexSans.variable} ${plexMono.variable}`;
