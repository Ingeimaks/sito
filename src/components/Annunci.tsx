"use client";

// Due compiti, entrambi legati alla pubblicità (che sta SOLO negli articoli):
//
//  1. GuardiaAnnunci: la home e le altre pagine devono restare senza annunci. Lo script di AdSense,
//     una volta caricato in un articolo, resterebbe attivo anche passando alle altre pagine senza
//     ricaricare. Quindi: i link che escono da un articolo fanno un caricamento completo, e se si
//     torna indietro con il tasto del browser la pagina viene ricaricata pulita.
//
//  2. AvvisoBlocco: se il lettore di un articolo usa un blocco della pubblicità, compare un riquadro
//     che gli chiede di disattivarlo per questo sito. Si può chiudere e proseguire: il testo
//     dell'articolo resta sempre nella pagina. Viene mostrato una volta per sessione.
//
// Per vedere l'avviso senza avere un blocco attivo: aggiungi ?prova-blocco=1 all'indirizzo di un articolo.

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lingua } from "@/lib/sito";

const SCRIPT_ANNUNCI = 'script[src*="adsbygoogle.js"]';
const PAGINA_CON_ANNUNCI = "article[data-annunci]";

export function GuardiaAnnunci() {
  const percorso = usePathname();

  // Arrivo su una pagina senza annunci con lo script ancora caricato (per esempio con "indietro"): ricarico.
  useEffect(() => {
    if (document.querySelector(SCRIPT_ANNUNCI) && !document.querySelector(PAGINA_CON_ANNUNCI)) {
      window.location.reload();
    }
  }, [percorso]);

  // Clic su un link interno mentre sono in un articolo con annunci: navigazione completa.
  useEffect(() => {
    function alClic(evento: MouseEvent) {
      if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      if (!document.querySelector(SCRIPT_ANNUNCI) || !document.querySelector(PAGINA_CON_ANNUNCI)) return;
      const link = (evento.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download") || link.dataset.yt) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // ancore nella stessa pagina
      // Fermo l'evento prima che arrivi al router: il browser segue il link normalmente.
      evento.stopPropagation();
    }
    document.addEventListener("click", alClic, true);
    return () => document.removeEventListener("click", alClic, true);
  }, []);

  return null;
}

const testi = {
  it: {
    etichetta: "Avviso",
    titolo: "Stai usando un blocco della pubblicità",
    testo: "Questo sito è gratuito e si mantiene con gli annunci che trovi negli articoli. Se le guide ti sono utili, disattiva il blocco per ingeimaks.it e ricarica la pagina.",
    ricarica: "L'ho disattivato, ricarica",
    continua: "Continua a leggere",
  },
  en: {
    etichetta: "Notice",
    titolo: "You are using an ad blocker",
    testo: "This site is free and is supported by the ads you find in the articles. If the guides are useful to you, please turn the blocker off for ingeimaks.it and reload the page.",
    ricarica: "I turned it off, reload",
    continua: "Keep reading",
  },
};

const CHIAVE = "ingeimaks-avviso-blocco";

// true se la pubblicità risulta bloccata. Due prove: lo script di Google non si riesce a scaricare,
// oppure un elemento "esca" con nomi da annuncio viene nascosto dal blocco.
async function pubblicitaBloccata() {
  if (!navigator.onLine) return false;

  const esca = document.createElement("div");
  esca.className = "adsbox ad-banner ad-placement textads";
  esca.style.cssText = "position:absolute;left:-9999px;top:0;width:10px;height:10px;";
  esca.innerHTML = "&nbsp;";
  document.body.appendChild(esca);
  await new Promise((fatto) => setTimeout(fatto, 150));
  const nascosta = esca.offsetHeight === 0 || getComputedStyle(esca).display === "none";
  esca.remove();
  if (nascosta) return true;

  try {
    await fetch("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", { method: "HEAD", mode: "no-cors", cache: "no-store" });
    return false;
  } catch {
    // Se anche una richiesta qualsiasi fallisce è un problema di rete, non un blocco.
    return navigator.onLine;
  }
}

export function AvvisoBlocco({ lingua, attivo }: { lingua: Lingua; attivo: boolean }) {
  const [visibile, setVisibile] = useState(false);
  const bottone = useRef<HTMLButtonElement>(null);
  const t = testi[lingua];

  useEffect(() => {
    const prova = new URLSearchParams(window.location.search).has("prova-blocco");
    if (!attivo && !prova) return;
    let annullato = false;
    const attesa = setTimeout(async () => {
      let giaVisto = false;
      try {
        giaVisto = sessionStorage.getItem(CHIAVE) === "1";
      } catch {}
      if (giaVisto && !prova) return;
      const bloccata = prova || (await pubblicitaBloccata());
      if (!annullato && bloccata) setVisibile(true);
    }, 2500);
    return () => {
      annullato = true;
      clearTimeout(attesa);
    };
  }, [attivo]);

  // Finché l'avviso è aperto la pagina sotto non scorre; Esc lo chiude.
  useEffect(() => {
    if (!visibile) return;
    const prima = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    bottone.current?.focus();
    function alTasto(evento: KeyboardEvent) {
      if (evento.key === "Escape") chiudi();
    }
    document.addEventListener("keydown", alTasto);
    return () => {
      document.body.style.overflow = prima;
      document.removeEventListener("keydown", alTasto);
    };
  }, [visibile]);

  function chiudi() {
    try {
      sessionStorage.setItem(CHIAVE, "1");
    } catch {}
    setVisibile(false);
  }

  if (!visibile) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-4 sm:items-center" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="avviso-blocco-titolo"
        className="w-full max-w-lg border-[1.5px] border-ink bg-paper p-6 shadow-[6px_6px_0_0_var(--ink)] sm:p-8"
      >
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">{t.etichetta}</p>
        <h2 id="avviso-blocco-titolo" className="mt-3 font-display text-2xl font-extrabold leading-tight">
          {t.titolo}
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{t.testo}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button ref={bottone} type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            {t.ricarica}
          </button>
          <button type="button" className="btn btn-ghost" onClick={chiudi}>
            {t.continua}
          </button>
        </div>
      </div>
    </div>
  );
}
