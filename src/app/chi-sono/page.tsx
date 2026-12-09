import type { Metadata } from "next";
import Link from "next/link";
import { Freccia, IconaMail, IconaYoutube } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import numeri from "@/data/numeri.json";
import { file, formattaNumero, sito, social } from "@/lib/sito";

export const metadata: Metadata = {
  title: "Chi sono: Giovanni Mannara",
  description:
    "Giovanni Mannara, ingegnere informatico e creator del canale Ingeimaks: dal 2016 racconta elettronica, IoT, edge AI e stampa 3D con progetti reali.",
  alternates: { canonical: "/chi-sono/" },
};

const tappe = [
  { anno: "2016", testo: "Apro il canale YouTube Ingeimaks e pubblico i primi tutorial su Arduino." },
  { anno: "2019", testo: "Arrivano ESP32, ESP8266 e la serie sulla stampante 3D costruita da zero." },
  { anno: "Oggi", testo: `${numeri.youtube.video} video pubblicati e una community su cinque piattaforme.` },
];

const argomenti = [
  "Microcontrollori: ESP32, ESP8266, Arduino",
  "Raspberry Pi e mini server",
  "IoT e domotica",
  "Intelligenza artificiale su dispositivi embedded",
  "Stampa 3D, laser e strumenti da laboratorio",
];

export default function ChiSono() {
  return (
    <>
      <Testata etichetta="Chi sono" titolo="Ciao, sono Giovanni Mannara.">
        <p>Ingegnere informatico e creator di Ingeimaks. Dal 2016 racconto l&apos;elettronica partendo sempre da un progetto da costruire.</p>
      </Testata>

      <section className="section grid gap-12 md:grid-cols-[auto_1fr] md:gap-16">
        <div className="relative mx-auto w-60 md:mx-0 md:w-72">
          <div className="absolute -inset-3 rounded-[1.75rem] border border-dashed border-primary/25" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={file("/brand/giovanni.jpg")}
            alt="Giovanni Mannara"
            width={640}
            height={640}
            className="relative aspect-square w-full rounded-2xl border border-border-strong object-cover"
          />
        </div>

        <div className="prosa max-w-2xl">
          <p>
            Sono nato a Salerno e la passione per la programmazione è arrivata con una scheda: Arduino. Da lì ho capito
            che il modo più rapido per imparare una tecnologia è costruirci qualcosa, e che raccontarlo aiuta anche chi
            sta partendo.
          </p>
          <p>
            Con questa idea è nato <strong>Ingeimaks</strong>: un canale YouTube e un sito dove ogni argomento passa da
            un progetto reale, con schema, codice e video. Oggi il canale conta{" "}
            {formattaNumero(numeri.youtube.iscritti)} iscritti e oltre {formattaNumero(numeri.youtube.visualizzazioni)}{" "}
            visualizzazioni.
          </p>
          <p>
            Provo anche i prodotti che uso: schede di sviluppo, stampanti 3D, strumenti di misura. Li metto al lavoro
            in un progetto e racconto pregi e difetti come li trovo, anche quando il contenuto è sponsorizzato.
          </p>
          <p>
            L&apos;obiettivo è lo stesso del primo giorno: una community di persone con la stessa passione, che si
            scambiano idee e progetti.
          </p>

          <h2>Di cosa parlo</h2>
          <ul>
            {argomenti.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y bg-card/40">
        <div className="section">
          <p className="eyebrow">Il percorso</p>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {tappe.map((t) => (
              <li key={t.anno} className="border-l-2 border-primary/50 pl-5">
                <p className="font-mono text-2xl font-semibold text-primary">{t.anno}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t.testo}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="surface p-7">
            <h2 className="text-xl font-bold tracking-tight">Seguimi</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {social.map((s) => (
                <li key={s.chiave}>
                  <a href={s.url} rel="noopener" className="btn btn-ghost !py-2 text-sm">
                    {s.chiave === "youtube" && <IconaYoutube />}
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="surface p-7">
            <h2 className="text-xl font-bold tracking-tight">Contatti</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Per domande, segnalazioni o proposte di collaborazione scrivimi una email.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a href={`mailto:${sito.email}`} className="btn btn-primary !py-2 text-sm">
                <IconaMail />
                {sito.email}
              </a>
              <Link href="/collaborazioni/" className="btn btn-ghost !py-2 text-sm">
                Per le aziende <Freccia />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
