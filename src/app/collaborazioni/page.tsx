import type { Metadata } from "next";
import { Freccia, IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import numeri from "@/data/numeri.json";
import { file, formattaNumero, sito } from "@/lib/sito";

export const metadata: Metadata = {
  title: "Collaborazioni per brand e aziende",
  description:
    "Collabora con Ingeimaks: recensioni dedicate, integrazioni sponsorizzate e contenuti social per un pubblico tecnico italiano di maker e appassionati di elettronica.",
  alternates: { canonical: "/collaborazioni/" },
};

const follower = numeri.youtube.iscritti + numeri.instagram + numeri.facebook + numeri.tiktok + numeri.telegram;

// Dati del pubblico: gli stessi del media kit (fonte YouTube Studio).
const dati = [
  { valore: formattaNumero(follower), etichetta: "follower su 5 piattaforme" },
  { valore: formattaNumero(numeri.youtube.visualizzazioni), etichetta: "visualizzazioni su YouTube" },
  { valore: "92%", etichetta: "pubblico in Italia" },
  { valore: "65%", etichetta: "tra 18 e 34 anni" },
];

const formati = [
  {
    titolo: "Recensione dedicata",
    testo: "Un video interamente dedicato al prodotto: test reali, pro e contro, oppure un progetto pratico che lo mette al lavoro.",
    nota: "Il più completo",
  },
  {
    titolo: "Integrazione sponsorizzata",
    testo: "Uno spazio dentro un video del canale, con link in descrizione e commento fissato.",
  },
  {
    titolo: "Short, Reel e social",
    testo: "Contenuti verticali su YouTube, Instagram e TikTok, più un post sul canale Telegram.",
  },
];

const policy = [
  { titolo: "Sempre sincero", testo: "Pro e contro come li trovo. Niente di falso, nessun difetto nascosto." },
  {
    titolo: "Giudizio indipendente",
    testo: "Nessun brand detta o approva la mia opinione. Il compenso non dipende mai da una recensione positiva.",
  },
  { titolo: "Trasparenza", testo: "I contenuti sponsorizzati o in omaggio sono sempre dichiarati, secondo le norme italiane." },
];

const partner = [
  ["Samsung", "samsung.png"],
  ["Qualcomm", "qualcomm.png"],
  ["Arduino", "arduino.png"],
  ["Raspberry Pi", "raspberry.svg"],
  ["FNIRSI", "fnirsi.png"],
  ["Elegoo", "elegoo.png"],
  ["PCBWay", "pcbway.png"],
  ["Flashforge", "flashforge.png"],
  ["Anycubic", "anycubic.png"],
  ["Snapmaker", "snapmaker.svg"],
  ["BIGTREETECH", "bigtreetech.png"],
  ["LaserPecker", "laserpecker.png"],
  ["Orange Pi", "orange.png"],
  ["Zima", "zima.webp"],
  ["Imou", "imou.png"],
  ["Engwe", "engwe.png"],
  ["Banggood", "banggood.png"],
  ["Geekbuying", "geekbuying.png"],
];

const oggetto = encodeURIComponent("Collaborazione con Ingeimaks");

export default function Collaborazioni() {
  return (
    <>
      <Testata etichetta="Per le aziende" titolo="Il tuo prodotto, messo al lavoro in un progetto vero.">
        <p>
          Recensioni tecniche e progetti maker per un pubblico italiano che compra, monta e programma. Numeri completi,
          formati e linea editoriale sono nel media kit.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-base">
          <a href={`mailto:${sito.email}?subject=${oggetto}`} className="btn btn-primary">
            <IconaMail />
            Scrivimi
          </a>
          <a href={sito.mediakit} rel="noopener" className="btn btn-ghost">
            Apri il media kit
            <Freccia />
          </a>
        </div>
        <p className="mt-5 text-sm">
          <a href={sito.mediakit} rel="noopener" lang="en" className="text-primary hover:underline">
            Not an Italian speaker? The media kit is available in English.
          </a>
        </p>
      </Testata>

      <section className="border-b">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {dati.map((d, i) => (
            <div
              key={d.etichetta}
              className={`flex flex-col-reverse gap-1 py-6 ${i % 2 === 1 ? "border-l pl-5" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i > 0 ? "md:border-l md:pl-6" : ""}`}
            >
              <dt className="text-sm text-muted-foreground">{d.etichetta}</dt>
              <dd className="text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">{d.valore}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <p className="eyebrow">
          <span className="text-muted-foreground">01</span> Formati
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Come collaborare</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Ogni collaborazione è costruita sugli obiettivi del brand.</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {formati.map((f, i) => (
            <li key={f.titolo} className="surface relative p-6">
              <p className="font-mono text-sm text-primary">0{i + 1}</p>
              <h3 className="mt-3 text-lg font-semibold">{f.titolo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.testo}</p>
              {f.nota && (
                <span className="absolute right-5 top-5 rounded-full border border-coral/40 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-coral">
                  {f.nota}
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y bg-card/40">
        <div className="section">
          <p className="eyebrow">
            <span className="text-muted-foreground">02</span> Linea editoriale
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Sponsorizzato, mai pilotato</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">Una sponsorizzazione compra visibilità, non opinioni.</p>
          <dl className="mt-8 grid gap-6 md:grid-cols-3">
            {policy.map((p) => (
              <div key={p.titolo} className="border-l-2 border-primary/50 pl-4">
                <dt className="font-semibold">{p.titolo}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.testo}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-muted-foreground">Proporre una collaborazione significa accettare questa linea.</p>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">
          <span className="text-muted-foreground">03</span> Brand
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Hanno lavorato con me</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {partner.map(([nome, immagine]) => (
            <li key={nome} className="flex h-16 items-center justify-center rounded-xl bg-[#ecf3f8] px-3.5 py-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file(`/brands/${immagine}`)} alt={nome} loading="lazy" className="max-h-full max-w-full object-contain" />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">L&apos;elenco completo dei partner è nel media kit.</p>
      </section>

      <section className="section !pt-0">
        <div className="surface flex flex-col items-start gap-6 p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Lavoriamo insieme</h2>
            <p className="mt-2 max-w-lg text-muted-foreground">
              Raccontami il prodotto e l&apos;obiettivo: rispondo con idee, disponibilità e un preventivo.
            </p>
          </div>
          <a href={`mailto:${sito.email}?subject=${oggetto}`} className="btn btn-primary shrink-0">
            <IconaMail />
            {sito.email}
          </a>
        </div>
      </section>
    </>
  );
}
