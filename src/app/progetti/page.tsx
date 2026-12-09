import type { Metadata } from "next";
import Link from "next/link";
import { ArticoloCard } from "@/components/ArticoloCard";
import { IconaCategoria } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { articoliDi, tuttiGliArticoli } from "@/lib/articoli";
import { categorie } from "@/lib/sito";

export const metadata: Metadata = {
  title: "Progetti e tutorial di elettronica",
  description:
    "Tutte le guide di Ingeimaks: progetti con ESP32, ESP8266, Arduino e Raspberry Pi, stampa 3D e recensioni, con schema, codice e video.",
  alternates: { canonical: "/progetti/" },
};

export default function Progetti() {
  const articoli = tuttiGliArticoli();

  return (
    <>
      <Testata etichetta="Progetti e tutorial" titolo="Impara costruendo">
        <p>
          {articoli.length} guide scritte con schema, codice e video. Scegli un argomento oppure scorri l&apos;elenco
          completo, dal più recente.
        </p>
      </Testata>

      <section className="section !pb-6 !pt-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categorie.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}/`}
              className="group surface flex gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card-hover"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <IconaCategoria slug={c.slug} />
              </span>
              <div className="min-w-0">
                <h2 className="flex items-baseline justify-between gap-3 font-semibold">
                  {c.nome}
                  <span className="font-mono text-xs font-normal text-muted-foreground">{articoliDi(c.slug).length} guide</span>
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.descrizione}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section !pt-8">
        <h2 className="text-2xl font-bold tracking-tight">Tutte le guide</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articoli.map((a) => (
            <ArticoloCard key={a.slug} articolo={a} />
          ))}
        </div>
      </section>
    </>
  );
}
