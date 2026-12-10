import Link from "next/link";
import { Freccia } from "@/components/Icone";
import { nomeCategoria, type Articolo } from "@/lib/articoli";
import { file } from "@/lib/sito";

export function ArticoloCard({ articolo }: { articolo: Articolo }) {
  return (
    <Link
      href={articolo.href}
      className="group flex flex-col border border-ink bg-card transition-colors hover:bg-white"
    >
      <div className="aspect-[16/9] overflow-hidden border-b border-ink bg-paper-2">
        {articolo.copertina && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={file(articolo.copertina)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center justify-between gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em]">
          <span className="text-accent">{articolo.categorie.map((c) => nomeCategoria(c, articolo.lingua)).join(" · ")}</span>
          <span className="text-muted-foreground">{new Date(articolo.data).getFullYear()}</span>
        </p>
        <h3 className="mt-2.5 text-lg leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
          {articolo.titolo}
        </h3>
        <p className="mt-auto flex items-center gap-1.5 pt-5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground group-hover:text-ink">
          {articolo.lingua === "it" ? "Leggi la guida" : "Read the guide"} <Freccia />
        </p>
      </div>
    </Link>
  );
}
