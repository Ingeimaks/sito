import Link from "next/link";
import { articoliDi } from "@/lib/articoli";
import { categoriaIn, categorie, type Lingua } from "@/lib/sito";

const testi = {
  it: { pin: "Pin", argomento: "Argomento", funzione: "Funzione", guide: "Guide" },
  en: { pin: "Pin", argomento: "Topic", funzione: "Function", guide: "Guides" },
};

// Gli argomenti del sito impaginati come la tabella della piedinatura di un integrato:
// numero del pin, nome, funzione e quante guide ci sono. Ogni riga è un link.
export function TabellaArgomenti({ didascalia, lingua }: { didascalia: string; lingua: Lingua }) {
  const t = testi[lingua];

  return (
    <>
      <div className="border-y-2 border-ink">
        <div className="hidden grid-cols-[3rem_9rem_1fr_4.5rem] gap-4 border-b border-ink py-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground sm:grid">
          <span>{t.pin}</span>
          <span>{t.argomento}</span>
          <span>{t.funzione}</span>
          <span className="text-right">{t.guide}</span>
        </div>
        {categorie.map((c, i) => {
          const cat = categoriaIn(c, lingua);
          return (
            <Link
              key={c.slug}
              href={cat.href}
              className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 border-b py-4 transition-colors last:border-b-0 hover:bg-card sm:grid-cols-[3rem_9rem_1fr_4.5rem]"
            >
              <span className="col-start-1 row-start-1 font-mono text-sm text-muted-foreground group-hover:text-accent">{i + 1}</span>
              <span className="col-start-2 row-start-1 font-display text-lg font-bold decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                {cat.nome}
              </span>
              <span className="col-span-2 col-start-2 row-start-2 text-sm text-muted-foreground sm:col-span-1 sm:col-start-3 sm:row-start-1">
                {cat.descrizione}
              </span>
              <span className="col-start-3 row-start-1 text-right font-display text-lg font-bold tabular-nums sm:col-start-4">
                {articoliDi(c.slug, lingua).length}
              </span>
            </Link>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">{didascalia}</p>
    </>
  );
}
