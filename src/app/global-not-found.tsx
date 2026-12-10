import type { Metadata } from "next";
import { Radice } from "@/components/Radice";
import NonTrovata from "@/viste/NonTrovata";
import "./globals.css";

// Pagina "non trovata" unica per tutto il sito. Con due layout principali (italiano e inglese)
// Next.js non può comporla da solo, quindi qui si costruisce la pagina intera.
export const metadata: Metadata = {
  title: "Pagina non trovata | Ingeimaks",
  description: "L'indirizzo richiesto non esiste. Riparti dai progetti o dalla pagina iniziale.",
  robots: { index: false, follow: true },
};

export default function NonTrovataGlobale() {
  return (
    <Radice lingua="it">
      <NonTrovata />
    </Radice>
  );
}
