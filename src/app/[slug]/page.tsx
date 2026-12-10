import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
import { ArticoloCard } from "@/components/ArticoloCard";
import { AttivaVideo } from "@/components/AttivaVideo";
import { IconaYoutube } from "@/components/Icone";
import { articolo, correlati, nomeCategoria, tuttiGliArticoli } from "@/lib/articoli";
import { adsense, file, formattaData, sito } from "@/lib/sito";

// Ogni articolo vive allo stesso indirizzo del vecchio sito: /nome-articolo/
export function generateStaticParams() {
  return tuttiGliArticoli().map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articolo(slug);
  if (!a) return {};
  return {
    // Titolo e descrizione sono quelli che Google conosceva sul vecchio sito.
    title: { absolute: a.titoloSeo },
    description: a.descrizione,
    alternates: { canonical: `/${a.slug}/` },
    openGraph: {
      type: "article",
      title: a.titolo,
      description: a.descrizione,
      url: `/${a.slug}/`,
      publishedTime: a.data,
      modifiedTime: a.aggiornato,
      images: a.copertina ? [{ url: a.copertina }] : undefined,
    },
  };
}

export default async function PaginaArticolo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articolo(slug);
  if (!a) notFound();

  const anno = new Date(a.data).getFullYear();
  const datato = new Date().getFullYear() - anno >= 4;
  const categoria = a.categorie[0];

  const datiStrutturati = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: a.titolo,
    description: a.descrizione,
    datePublished: a.data,
    dateModified: a.aggiornato,
    inLanguage: "it-IT",
    mainEntityOfPage: `${sito.url}/${a.slug}/`,
    image: a.copertina ? `${sito.url}${a.copertina}` : undefined,
    author: { "@type": "Person", name: sito.autore, url: `${sito.url}/chi-sono/` },
    publisher: { "@type": "Organization", name: sito.nome, url: sito.url },
  };

  return (
    <>
      <article>
        <header className="relative border-b border-ink">
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6 md:pt-14">
            <nav aria-label="Percorso" className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              <Link href="/progetti/" className="hover:text-ink">
                Progetti
              </Link>
              {categoria && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={`/category/${categoria}/`} className="text-accent hover:underline">
                    {nomeCategoria(categoria)}
                  </Link>
                </>
              )}
            </nav>
            <h1 className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] sm:text-[2.75rem]">{a.titolo}</h1>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span>
                Di <Link href="/chi-sono/" className="text-foreground hover:text-primary">{sito.autore}</Link>
              </span>
              <time dateTime={a.data} className="before:mr-3 before:content-['·']">
                {formattaData(a.data)}
              </time>
              <span className="before:mr-3 before:content-['·']">{a.minuti} min di lettura</span>
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          {a.copertina && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={file(a.copertina)}
              alt=""
              className="mb-10 aspect-[16/9] w-full border border-ink object-cover"
            />
          )}

          {datato && (
            <p className="mb-8 border-l-[3px] border-accent bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              <strong className="font-semibold text-foreground">Guida del {anno}.</strong> I concetti restano validi, ma
              versioni di software, librerie e prezzi possono essere cambiati.
            </p>
          )}

          <div className="prosa" dangerouslySetInnerHTML={{ __html: a.html }} />

          <aside className="mt-14 flex flex-col items-start gap-5 border-[1.5px] border-ink bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-bold">Ti è stata utile questa guida?</p>
              <p className="mt-1 text-sm text-muted-foreground">Sul canale trovi il video completo e i progetti più recenti.</p>
            </div>
            <a href={sito.iscriviti} rel="noopener" className="btn btn-coral shrink-0">
              <IconaYoutube />
              Iscriviti al canale
            </a>
          </aside>
        </div>
      </article>

      <section className="border-t border-ink bg-paper-2">
        <div className="section !py-14">
          <h2 className="titolo text-3xl sm:text-4xl">Altri progetti</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {correlati(a).map((b) => (
              <ArticoloCard key={b.slug} articolo={b} />
            ))}
          </div>
        </div>
      </section>

      <AttivaVideo />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datiStrutturati) }} />
      {/* Pubblicità: solo negli articoli e solo sul dominio vero (annunci automatici di AdSense). */}
      {adsense && (
        <Script
          id="adsense"
          async
          strategy="afterInteractive"
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense}`}
        />
      )}
    </>
  );
}
