import type { Metadata } from "next";
import { ArticoloCard } from "@/components/ArticoloCard";
import { TabellaArgomenti } from "@/components/TabellaArgomenti";
import { Testata } from "@/components/Testata";
import { tuttiGliArticoli } from "@/lib/articoli";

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

      <section className="section !pb-4 !pt-12">
        <TabellaArgomenti didascalia="Tabella 1 — Argomenti e numero di guide" />
      </section>

      <section className="section !pt-8">
        <h2 className="titolo border-t-2 border-ink pt-5 text-3xl sm:text-4xl">Tutte le guide</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articoli.map((a) => (
            <ArticoloCard key={a.slug} articolo={a} />
          ))}
        </div>
      </section>
    </>
  );
}
