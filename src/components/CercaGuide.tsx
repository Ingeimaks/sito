"use client";

// Ricerca tra le guide, tutta nel browser: il sito è statico, quindi l'elenco arriva già nella pagina
// e qui viene solo filtrato. Senza JavaScript resta visibile l'elenco completo.

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Freccia } from "@/components/Icone";
import { normalizza } from "@/lib/cerca";
import type { Lingua } from "@/lib/sito";

export type Guida = {
  href: string;
  titolo: string;
  copertina: string | null; // percorso già completo
  categorie: string; // nomi leggibili, separati da " · "
  anno: number;
  testo: string; // parole su cui cercare, già normalizzate
};

const testi = {
  it: {
    etichetta: "Cerca tra le guide",
    segnaposto: "Es. ESP32 Bluetooth, servo, stampante 3D…",
    pulisci: "Cancella",
    risultati: (n: number, q: string) => (n === 1 ? `1 guida per «${q}»` : `${n} guide per «${q}»`),
    nessuno: (q: string) => `Nessuna guida per «${q}». Prova con una parola sola, per esempio il nome della scheda o del sensore.`,
    leggi: "Leggi la guida",
  },
  en: {
    etichetta: "Search the guides",
    segnaposto: "E.g. ESP32 Bluetooth, servo, 3D printer…",
    pulisci: "Clear",
    risultati: (n: number, q: string) => (n === 1 ? `1 guide for “${q}”` : `${n} guides for “${q}”`),
    nessuno: (q: string) => `No guides for “${q}”. Try a single word, for example the name of the board or sensor.`,
    leggi: "Read the guide",
  },
};

export function CercaGuide({ guide, lingua }: { guide: Guida[]; lingua: Lingua }) {
  const t = testi[lingua];
  const [q, setQ] = useState("");
  const campo = useRef<HTMLInputElement>(null);

  // "?q=..." nell'indirizzo riempie il campo; "#cerca" (pulsante nel menu) lo seleziona.
  useEffect(() => {
    const iniziale = new URLSearchParams(location.search).get("q");
    // La ricerca arriva dall'indirizzo solo nel browser: va letta dopo il primo disegno della pagina.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (iniziale) setQ(iniziale);
    if (location.hash === "#cerca" || iniziale) campo.current?.focus();
  }, []);

  // L'indirizzo segue la ricerca, così si può condividere o tornare indietro.
  useEffect(() => {
    const url = new URL(location.href);
    if (q.trim()) url.searchParams.set("q", q.trim());
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);
  }, [q]);

  const chiave = normalizza(q);
  const parole = chiave.split(" ").filter(Boolean);
  const trovate = useMemo(() => {
    const p = chiave.split(" ").filter(Boolean);
    return p.length ? guide.filter((g) => p.every((x) => g.testo.includes(x))) : guide;
  }, [chiave, guide]);

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="border-[1.5px] border-ink bg-card">
        <label htmlFor="cerca" className="etichetta block border-b border-ink px-4 pb-2 pt-3">
          {t.etichetta}
        </label>
        <div className="flex items-center gap-3 px-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="shrink-0">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" strokeLinecap="square" />
          </svg>
          <input
            ref={campo}
            id="cerca"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.segnaposto}
            autoComplete="off"
            enterKeyHint="search"
            className="min-w-0 flex-1 bg-transparent py-4 text-lg outline-none placeholder:text-muted-foreground"
          />
          {q && (
            <button type="button" onClick={() => { setQ(""); campo.current?.focus(); }} className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              {t.pulisci}
            </button>
          )}
        </div>
      </form>

      <p aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm text-muted-foreground">
        {parole.length > 0 && (trovate.length ? t.risultati(trovate.length, q.trim()) : t.nessuno(q.trim()))}
      </p>

      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trovate.map((g) => (
          <Link key={g.href} href={g.href} className="group flex flex-col border border-ink bg-card transition-colors hover:bg-white">
            <div className="aspect-[16/9] overflow-hidden border-b border-ink bg-paper-2">
              {g.copertina && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={g.copertina} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              )}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="flex items-center justify-between gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em]">
                <span className="text-accent">{g.categorie}</span>
                <span className="text-muted-foreground">{g.anno}</span>
              </p>
              <h3 className="mt-2.5 text-lg leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">{g.titolo}</h3>
              <p className="mt-auto flex items-center gap-1.5 pt-5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground group-hover:text-ink">
                {t.leggi} <Freccia />
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
