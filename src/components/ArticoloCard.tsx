import Link from "next/link";
import { Freccia } from "@/components/Icone";
import { nomeCategoria, type Articolo } from "@/lib/articoli";
import { file } from "@/lib/sito";

export function ArticoloCard({ articolo }: { articolo: Articolo }) {
  return (
    <Link
      href={`/${articolo.slug}/`}
      className="group surface flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card-hover"
    >
      <div className="aspect-[16/9] overflow-hidden bg-muted">
        {articolo.copertina && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={file(articolo.copertina)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
          {articolo.categorie.map(nomeCategoria).join(" · ")}
        </p>
        <h3 className="mt-2 font-semibold leading-snug">{articolo.titolo}</h3>
        <p className="mt-auto flex items-center gap-1.5 pt-4 text-sm text-muted-foreground transition-colors group-hover:text-primary">
          Leggi la guida <Freccia />
        </p>
      </div>
    </Link>
  );
}
