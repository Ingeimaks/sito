import Link from "next/link";
import { Freccia } from "@/components/Icone";
import { categorie } from "@/lib/sito";

// Pagina mostrata quando un indirizzo non esiste (anche per i vecchi articoli non migrati).
export default function NonTrovata() {
  return (
    <section className="relative">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="section relative text-center md:!py-28">
        <p className="eyebrow">Errore 404</p>
        <h1 className="titolo mx-auto mt-5 max-w-3xl text-balance text-4xl sm:text-6xl">
          Questa pagina non c&apos;è più.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">
          Il sito è stato rinnovato e alcuni vecchi articoli sono stati tolti. Prova a ripartire da qui.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/progetti/" className="btn btn-primary">
            Tutti i progetti <Freccia />
          </Link>
          <Link href="/" className="btn btn-ghost">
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
      </div>
    </section>
  );
}
