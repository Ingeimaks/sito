import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticoloCard } from "@/components/ArticoloCard";
import { Testata } from "@/components/Testata";
import { articoliDi } from "@/lib/articoli";
import { categorie } from "@/lib/sito";

// Stessi indirizzi delle categorie del vecchio sito: /category/progetti-esp32/ ecc.
export function generateStaticParams() {
  return categorie.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const categoria = categorie.find((c) => c.slug === slug);
  if (!categoria) return {};
  return {
    title: `${categoria.nome}: progetti e tutorial`,
    description: `Guide e progetti su ${categoria.nome} di Ingeimaks. ${categoria.descrizione}`,
    alternates: { canonical: `/category/${categoria.slug}/` },
  };
}

export default async function PaginaCategoria({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoria = categorie.find((c) => c.slug === slug);
  if (!categoria) notFound();
  const articoli = articoliDi(categoria.slug);

  return (
    <>
      <Testata etichetta={`${articoli.length} guide`} titolo={categoria.nome}>
        <p>{categoria.descrizione}</p>
      </Testata>

      <section className="section !pt-10">
        <nav aria-label="Argomenti" className="flex flex-wrap gap-2">
          <Link href="/progetti/" className="rounded-full border border-border-strong px-3.5 py-1.5 text-sm text-muted-foreground hover:border-primary hover:text-primary">
            Tutti
          </Link>
          {categorie.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}/`}
              aria-current={c.slug === categoria.slug ? "page" : undefined}
              className={
                c.slug === categoria.slug
                  ? "rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-foreground"
                  : "rounded-full border border-border-strong px-3.5 py-1.5 text-sm text-muted-foreground hover:border-primary hover:text-primary"
              }
            >
              {c.nome}
            </Link>
          ))}
        </nav>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articoli.map((a) => (
            <ArticoloCard key={a.slug} articolo={a} />
          ))}
        </div>
      </section>
    </>
  );
}
