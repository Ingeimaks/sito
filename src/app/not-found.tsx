import Link from "next/link";
import { Freccia } from "@/components/Icone";
import { categorie } from "@/lib/sito";

// Pagina mostrata quando un indirizzo non esiste (anche per i vecchi articoli non migrati).
export default function NonTrovata() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />
      <div className="section relative text-center md:!py-28">
        <p className="eyebrow">Errore 404</p>
        <h1 className="mx-auto mt-5 max-w-2xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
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
                className="rounded-full border border-border-strong px-3.5 py-1.5 text-sm text-muted-foreground hover:border-primary hover:text-primary"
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
