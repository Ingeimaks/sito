import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
import { ArticoloCard } from "@/components/ArticoloCard";
import { AvvisoBlocco } from "@/components/Annunci";
import { AttivaVideo } from "@/components/AttivaVideo";
import { IconaYoutube } from "@/components/Icone";
import { articolo, conFuso, correlati, nomeCategoria, tuttiGliArticoli } from "@/lib/articoli";
import { dimensioni } from "@/lib/immagini";
import { briciole, jsonLd, meta, riferimenti } from "@/lib/seo";
import { adsense, categoriaIn, categorie, file, formattaData, pagine, sito, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    percorso: "Percorso",
    progetti: "Progetti",
    di: "Di",
    lettura: "min di lettura",
    datata: (anno: number) => [`Guida del ${anno}.`, "I concetti restano validi, ma versioni di software, librerie e prezzi possono essere cambiati."],
    tradotta: null as string[] | null,
    utile: "Ti è stata utile questa guida?",
    utileTesto: "Sul canale trovi il video completo e i progetti più recenti.",
    iscriviti: "Iscriviti al canale",
    altri: "Altri progetti",
    serve: "Cosa serve",
    componente: "Componente",
    note: "Note",
  },
  en: {
    percorso: "Breadcrumb",
    progetti: "Projects",
    di: "By",
    lettura: "min read",
    datata: (anno: number) => [`Guide from ${anno}.`, "The concepts still apply, but software versions, libraries and prices may have changed."],
    tradotta: ["Translated from Italian.", "The videos in this guide are in Italian."],
    utile: "Was this guide useful?",
    utileTesto: "The channel has the full video and the most recent projects (in Italian).",
    iscriviti: "Subscribe to the channel",
    altri: "More projects",
    serve: "What you need",
    componente: "Part",
    note: "Notes",
  },
};

// Ogni articolo italiano vive allo stesso indirizzo del vecchio sito: /nome-articolo/
export function parametri(lingua: Lingua) {
  return tuttiGliArticoli(lingua).map((a) => ({ slug: a.slug }));
}

export function metadati(lingua: Lingua, slug: string): Metadata {
  const a = articolo(slug, lingua);
  if (!a) return {};
  const misure = a.copertina ? dimensioni(a.copertina) : null;
  return meta({
    lingua,
    percorso: a.href,
    altraLingua: a.altraLingua,
    // Titolo e descrizione italiani sono quelli che Google conosceva sul vecchio sito.
    titolo: a.titoloSeo,
    titoloAssoluto: true,
    titoloSocial: a.titolo,
    descrizione: a.descrizione,
    immagine: a.copertina ? { url: a.copertina, ...(misure ? { width: misure[0], height: misure[1] } : {}) } : undefined,
    articolo: { pubblicato: conFuso(a.data), aggiornato: conFuso(a.aggiornato) },
  });
}

export default function Articolo({ lingua, slug }: { lingua: Lingua; slug: string }) {
  const a = articolo(slug, lingua);
  if (!a) notFound();

  const t = testi[lingua];
  const anno = new Date(a.data).getFullYear();
  const datato = new Date().getFullYear() - anno >= 4;
  const categoria = categorie.find((c) => c.slug === a.categorie[0]);
  const cat = categoria ? categoriaIn(categoria, lingua) : null;
  const misure = a.copertina ? dimensioni(a.copertina) : null;
  const parole = a.html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

  const datiStrutturati = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${sito.url}${a.href}#article`,
    headline: a.titolo,
    description: a.descrizione,
    datePublished: conFuso(a.data),
    dateModified: conFuso(a.aggiornato),
    inLanguage: lingua,
    mainEntityOfPage: `${sito.url}${a.href}`,
    image: a.copertina ? [`${sito.url}${a.copertina}`] : undefined,
    articleSection: a.categorie.map((c) => nomeCategoria(c, lingua)),
    wordCount: parole,
    author: riferimenti.persona,
    publisher: riferimenti.organizzazione,
    isPartOf: riferimenti.sito,
  };

  const percorso: [string, string][] = [[t.progetti, pagine.progetti[lingua]]];
  if (cat) percorso.push([cat.nome, cat.href]);
  percorso.push([a.titolo, a.href]);

  return (
    <>
      <article data-annunci>
        <header className="relative border-b border-ink">
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6 md:pt-14">
            <nav aria-label={t.percorso} className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              <Link href={pagine.progetti[lingua]} className="hover:text-ink">
                {t.progetti}
              </Link>
              {cat && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={cat.href} className="text-accent hover:underline">
                    {cat.nome}
                  </Link>
                </>
              )}
            </nav>
            <h1 className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] sm:text-[2.75rem]">{a.titolo}</h1>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span>
                {t.di}{" "}
                <Link href={pagine.chiSono[lingua]} className="text-foreground hover:text-primary">
                  {sito.autore}
                </Link>
              </span>
              <time dateTime={conFuso(a.data)} className="before:mr-3 before:content-['·']">
                {formattaData(a.data, lingua)}
              </time>
              <span className="before:mr-3 before:content-['·']">
                {a.minuti} {t.lettura}
              </span>
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          {a.copertina && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={file(a.copertina)}
              alt={a.titolo}
              width={misure?.[0]}
              height={misure?.[1]}
              fetchPriority="high"
              className="mb-10 aspect-[16/9] h-auto w-full border border-ink object-cover"
            />
          )}

          {(datato || t.tradotta) && (
            <p className="mb-8 border-l-[3px] border-accent bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              {t.tradotta && (
                <>
                  <strong className="font-semibold text-foreground">{t.tradotta[0]}</strong> {t.tradotta[1]}{" "}
                </>
              )}
              {datato && (
                <>
                  <strong className="font-semibold text-foreground">{t.datata(anno)[0]}</strong> {t.datata(anno)[1]}
                </>
              )}
            </p>
          )}

          {a.serve.length > 0 && (
            <section aria-labelledby="cosa-serve" className="mb-10 border-[1.5px] border-ink bg-card px-5 pb-2 pt-5">
              <h2 id="cosa-serve" className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
                {t.serve}
              </h2>
              <table className="tabella-dati mt-4 text-[0.9375rem]">
                <thead>
                  <tr>
                    <th scope="col">{t.componente}</th>
                    <th scope="col">{t.note}</th>
                  </tr>
                </thead>
                <tbody>
                  {a.serve.map(([nome, nota]) => (
                    <tr key={nome}>
                      <td className="w-[45%] font-semibold">{nome}</td>
                      <td className="text-muted-foreground">{nota}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          <div className="prosa" dangerouslySetInnerHTML={{ __html: a.html }} />

          <aside className="mt-14 flex flex-col items-start gap-5 border-[1.5px] border-ink bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-bold">{t.utile}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.utileTesto}</p>
            </div>
            <a href={sito.iscriviti} rel="noopener" className="btn btn-coral shrink-0">
              <IconaYoutube />
              {t.iscriviti}
            </a>
          </aside>
        </div>
      </article>

      <section className="border-t border-ink bg-paper-2">
        <div className="section !py-14">
          <h2 className="titolo text-3xl sm:text-4xl">{t.altri}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {correlati(a).map((b) => (
              <ArticoloCard key={b.slug} articolo={b} />
            ))}
          </div>
        </div>
      </section>

      <AttivaVideo />
      <AvvisoBlocco lingua={lingua} attivo={Boolean(adsense)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(datiStrutturati)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(briciole(percorso))} />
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
