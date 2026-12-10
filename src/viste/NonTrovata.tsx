import Link from "next/link";
import { Freccia } from "@/components/Icone";
import { categorie, pagine } from "@/lib/sito";

// Pagina mostrata quando un indirizzo non esiste (anche per i vecchi articoli non migrati).
// È una sola per tutto il sito, quindi è in italiano con un richiamo in inglese.
export default function NonTrovata() {
  return (
    <section className="relative">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="section relative text-center md:!py-28">
        <p className="eyebrow">Errore 404</p>
        <h1 className="titolo mx-auto mt-5 max-w-3xl text-balance text-4xl sm:text-6xl">Questa pagina non c&apos;è più.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">
          Il sito è stato rinnovato e alcuni vecchi articoli sono stati tolti. Prova a ripartire da qui.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={pagine.progetti.it} className="btn btn-primary">
            Tutti i progetti <Freccia />
          </Link>
          <Link href={pagine.home.it} className="btn btn-ghost">
            Pagina iniziale
          </Link>
        </div>
        <ul className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-2">
          {categorie.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/category/${c.slug}/`}
                className="border border-ink px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em] hover:bg-ink hover:text-paper"
              >
                {c.nome}
              </Link>
            </li>
          ))}
        </ul>
        <p lang="en" className="mx-auto mt-10 max-w-md text-sm text-muted-foreground">
          This page no longer exists.{" "}
          <Link href={pagine.home.en} className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
            Go to the English home page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
