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
          <a href={`mailto:${sito.email}?subject=${oggetto}`} className="btn btn-coral">
            <IconaMail />
            Scrivimi
          </a>
          <a href={sito.mediakit} rel="noopener" className="btn btn-ghost">
            Apri il media kit
            <Freccia />
          </a>
        </div>
        <p className="mt-5 text-sm">
          <a href={sito.mediakit} rel="noopener" lang="en" className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
            Not an Italian speaker? The media kit is available in English.
          </a>
        </p>
      </Testata>

      <section className="border-b border-ink">
        <dl className="mx-auto grid max-w-[76rem] grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
          {dati.map((d, i) => (
            <div
              key={d.etichetta}
              className={`flex flex-col-reverse gap-1 py-6 ${i % 2 === 1 ? "border-l pl-5" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i > 0 ? "md:border-l md:pl-6" : ""}`}
            >
              <dt className="text-sm text-muted-foreground">{d.etichetta}</dt>
              <dd className="font-display text-3xl font-extrabold tabular-nums [font-stretch:125%] sm:text-4xl">{d.valore}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <p className="etichetta flex w-full border-t-2 border-ink pt-3">
          <span className="text-ink">Sez. 1</span>
          <span aria-hidden="true">—</span>
          <span>Formati</span>
        </p>
        <h2 className="titolo mt-5 text-3xl sm:text-5xl">Come collaborare</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Ogni collaborazione è costruita sugli obiettivi del brand.</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {formati.map((f, i) => (
            <li key={f.titolo} className="relative border border-ink bg-card p-6">
              <p className="font-mono text-sm text-accent">Formato {i + 1}</p>
              <h3 className="mt-3 text-xl">{f.titolo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.testo}</p>
              {f.nota && (
                <span className="absolute right-0 top-0 bg-accent px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white">
                  {f.nota}
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-ink bg-paper-2">
        <div className="section">
          <p className="etichetta flex w-full border-t-2 border-ink pt-3">
            <span className="text-ink">Sez. 2</span>
            <span aria-hidden="true">—</span>
            <span>Linea editoriale</span>
          </p>
          <h2 className="titolo mt-5 text-3xl sm:text-5xl">Sponsorizzato, mai pilotato</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">Una sponsorizzazione compra visibilità, non opinioni.</p>
          <dl className="mt-8 grid gap-6 md:grid-cols-3">
            {policy.map((p) => (
              <div key={p.titolo} className="border-t border-ink pt-4">
                <dt className="font-display text-lg font-bold">{p.titolo}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.testo}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-muted-foreground">Proporre una collaborazione significa accettare questa linea.</p>
        </div>
      </section>

      <section className="section">
        <p className="etichetta flex w-full border-t-2 border-ink pt-3">
          <span className="text-ink">Sez. 3</span>
          <span aria-hidden="true">—</span>
          <span>Brand</span>
        </p>
        <h2 className="titolo mt-5 text-3xl sm:text-5xl">Hanno lavorato con me</h2>
        <ul className="mt-8 grid grid-cols-3 border-l border-t sm:grid-cols-4 md:grid-cols-6">
          {partner.map(([nome, immagine]) => (
            <li key={nome} className="flex h-20 items-center justify-center border-b border-r p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file(`/brands/${immagine}`)} alt={nome} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply grayscale transition-[filter] duration-300 hover:grayscale-0" />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">L&apos;elenco completo dei partner è nel media kit.</p>
      </section>

      <section className="section !pt-0">
        <div className="flex flex-col items-start gap-6 bg-night p-7 text-paper sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="titolo text-3xl sm:text-4xl">Lavoriamo insieme</h2>
            <p className="mt-3 max-w-lg text-paper/70">
              Raccontami il prodotto e l&apos;obiettivo: rispondo con idee, disponibilità e un preventivo.
            </p>
          </div>
          <a href={`mailto:${sito.email}?subject=${oggetto}`} className="btn btn-chiaro shrink-0">
            <IconaMail />
            {sito.email}
          </a>
        </div>
      </section>
    </>
  );
}
