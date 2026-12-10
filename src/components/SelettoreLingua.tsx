"use client";

// Selettore IT / EN nell'intestazione. Porta alla STESSA pagina nell'altra lingua
// (non alla home), usando l'elenco delle coppie di indirizzi preparato dal server.

import { usePathname } from "next/navigation";
import { basePath, type Lingua } from "@/lib/sito";

const pulisci = (p: string) => (p.replace(/\/+$/, "") || "/");

export function SelettoreLingua({
  lingua,
  coppie,
  className = "",
}: {
  lingua: Lingua;
  coppie: [string, string][]; // [indirizzo italiano, indirizzo inglese]
  className?: string;
}) {
  const percorso = pulisci(usePathname() ?? "/");
  const coppia = coppie.find(([it, en]) => pulisci(lingua === "it" ? it : en) === percorso);
  const destinazioni: Record<Lingua, string> = {
    it: coppia ? coppia[0] : "/",
    en: coppia ? coppia[1] : "/en/",
  };

  const voce = (l: Lingua, etichetta: string, nome: string) =>
    l === lingua ? (
      <span aria-current="true" className="bg-ink px-2 py-1 text-paper">
        {etichetta}
      </span>
    ) : (
      <a href={`${basePath}${destinazioni[l]}`} hrefLang={l} lang={l} aria-label={nome} className="px-2 py-1 hover:bg-paper-2">
        {etichetta}
      </a>
    );

  return (
    <div
      role="group"
      aria-label={lingua === "it" ? "Lingua del sito" : "Site language"}
      className={`flex items-center border-[1.5px] border-ink font-mono text-xs font-medium uppercase tracking-[0.1em] ${className}`}
    >
      {voce("it", "IT", "Italiano")}
      {voce("en", "EN", "English")}
    </div>
  );
}
