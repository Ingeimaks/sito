import type { Metadata } from "next";
import Link from "next/link";
import { Freccia, IconaYoutube } from "@/components/Icone";
import Scheda3DLazy from "@/components/Scheda3DLazy";
import { TabellaArgomenti } from "@/components/TabellaArgomenti";
import { ShortCard, VideoGrande, VideoRiga, type Video } from "@/components/VideoCard";
import datiVideo from "@/data/video.json";
import numeri from "@/data/numeri.json";
import { nomeCategoria, tuttiGliArticoli } from "@/lib/articoli";
import { file, formattaData, sito } from "@/lib/sito";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const lunghi = datiVideo.lunghi as Video[];
const short = datiVideo.short as Video[];

const piattaforme = [
  { nome: "YouTube", cosa: "iscritti", valore: numeri.youtube.iscritti, url: "https://www.youtube.com/@ingeimaks" },
  { nome: "Instagram", cosa: "follower", valore: numeri.instagram, url: "https://instagram.com/ingeimaks" },
  { nome: "Facebook", cosa: "follower", valore: numeri.facebook, url: "https://facebook.com/ingeimaks" },
  { nome: "TikTok", cosa: "follower", valore: numeri.tiktok, url: "https://tiktok.com/@ingeimaks" },
  { nome: "Telegram", cosa: "membri", valore: numeri.telegram, url: "https://t.me/ingeimaks" },
];
const totale = piattaforme.reduce((somma, p) => somma + p.valore, 0);

// "34.900" diventa ["34,9", "k"]: valore e unità stanno in due colonne, come in una scheda tecnica.
function misura(n: number): [string, string] {
  if (n >= 1_000_000) return [(n / 1_000_000).toLocaleString("it-IT", { maximumFractionDigits: 1 }), "M"];
  if (n >= 1_000) return [(n / 1_000).toLocaleString("it-IT", { maximumFractionDigits: 1 }), "k"];
  return [n.toLocaleString("it-IT"), ""];
}

const caratteristiche = [
  "Progetti completi: schema, codice e video",
  "ESP32, ESP8266, Arduino e Raspberry Pi",
  "Stampa 3D, laser e strumenti da laboratorio",
  "Prodotti provati sul campo, pregi e difetti",
];

const principi = [
  { titolo: "Progetti veri", testo: "Schema, codice e video: tutto quello che serve per rifarlo a casa." },
  { titolo: "Prodotti in azione", testo: "Quello che recensisco lo metto al lavoro, non lo spacchetto soltanto." },
  { titolo: "Opinioni oneste", testo: "Pregi e difetti come li trovo, anche quando c'è uno sponsor." },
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
  ["Zima", "zima.webp"],
];

export default function Home() {
  const [ultimo, ...altri] = lunghi;
  const recenti = tuttiGliArticoli().slice(0, 5);
  const [anno, mese] = numeri.aggiornato.split("-");

  return (
    <>
      {/* ---------- Frontespizio ---------- */}
      <section className="relative border-b border-ink">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-[76rem] px-5 sm:px-8">
          {/* Intestazione da scheda tecnica */}
          <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b py-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
            <span>Ingeimaks · Scheda tecnica</span>
            <span className="hidden md:inline">Elettronica · IoT · Edge AI · Stampa 3D</span>
            <span>
              Rev. {mese}.{anno}
            </span>
          </p>

          <div className="grid items-center gap-10 py-12 md:grid-cols-[1.08fr_1fr] md:gap-6 md:py-16 lg:gap-12">
            <div>
              <h1 className="titolo text-[2.05rem] min-[420px]:text-[2.4rem] sm:text-[3.4rem] md:text-[2.5rem] lg:text-[3.35rem] xl:text-[3.6rem]">
                Elettronica spiegata con <span className="evidenzia">progetti veri.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Sono Giovanni Mannara, ingegnere e creator di Ingeimaks. Costruisco e spiego progetti con ESP32, Arduino
                e Raspberry Pi, e provo sul campo gli strumenti che uso.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={sito.iscriviti} rel="noopener" className="btn btn-coral">
                  <IconaYoutube />
                  Iscriviti al canale
                </a>
                <Link href="/progetti/" className="btn btn-ghost">
                  Sfoglia i progetti
                  <Freccia />
                </Link>
              </div>

              <div className="mt-10 border-t border-ink pt-4">
                <h2 className="etichetta">Caratteristiche</h2>
                <ul className="mt-3 grid gap-x-8 gap-y-2 text-[0.9375rem] sm:grid-cols-2">
                  {caratteristiche.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Figura 1: la scheda in 3D */}
            <figure className="mx-auto w-full max-w-[34rem]">
              <div className="rifili relative aspect-square">
                <Scheda3DLazy etichetta="Scheda di sviluppo ESP32 in tre dimensioni" anno={anno} />
              </div>
              <figcaption className="mt-5 flex items-baseline justify-between gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
                <span>Fig. 1 — Scheda di sviluppo ESP32</span>
                <span className="hidden sm:inline">Trascina per ruotare</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- 1 · I numeri ---------- */}
      <section className="section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Sezione n="1" voce="Caratteristiche del canale" />
          <h2 className="titolo mt-5 text-4xl lg:text-[2.1rem] xl:text-[2.6rem]">I numeri</h2>
          <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">
            Una community su cinque piattaforme, cresciuta un progetto alla volta dal 2016.
          </p>
        </div>

        <div className="lg:col-span-8">
          <table className="tabella-dati">
            <caption className="sr-only">Numeri del canale Ingeimaks</caption>
            <thead>
              <tr>
                <th scope="col">Parametro</th>
                <th scope="col" className="hidden sm:table-cell">
                  Condizioni
                </th>
                <th scope="col" className="!pr-0 !text-right">
                  Valore
                </th>
                <th scope="col" className="w-10 !pl-2 !pr-0">
                  Unità
                </th>
              </tr>
            </thead>
            <tbody>
              {piattaforme.map((p) => {
                const [valore, unita] = misura(p.valore);
                return (
                  <tr key={p.nome}>
                    <td>
                      <a href={p.url} rel="noopener" className="font-medium decoration-accent decoration-2 underline-offset-4 hover:underline">
                        {p.nome}
                      </a>
                    </td>
                    <td className="hidden text-sm text-muted-foreground sm:table-cell">{p.cosa}</td>
                    <td className="num !pr-0 text-2xl">{valore}</td>
                    <td className="!pl-2 !pr-0 font-mono text-sm text-muted-foreground">{unita}</td>
                  </tr>
                );
              })}
              <tr className="bg-paper-2">
                <td className="!pl-3 font-semibold">Totale</td>
                <td className="hidden text-sm text-muted-foreground sm:table-cell">5 piattaforme</td>
                <td className="num !pr-0 text-3xl text-accent">{misura(totale)[0]}</td>
                <td className="!pl-2 !pr-2 font-mono text-sm text-muted-foreground">{misura(totale)[1]}</td>
              </tr>
              <tr>
                <td className="font-medium">Visualizzazioni</td>
                <td className="hidden text-sm text-muted-foreground sm:table-cell">YouTube, totali</td>
                <td className="num !pr-0 text-2xl">{misura(numeri.youtube.visualizzazioni)[0]}</td>
                <td className="!pl-2 !pr-0 font-mono text-sm text-muted-foreground">{misura(numeri.youtube.visualizzazioni)[1]}</td>
              </tr>
              <tr>
                <td className="font-medium">Video pubblicati</td>
                <td className="hidden text-sm text-muted-foreground sm:table-cell">YouTube</td>
                <td className="num !pr-0 text-2xl">{numeri.youtube.video}</td>
                <td className="!pl-2 !pr-0 font-mono text-sm text-muted-foreground" />
              </tr>
            </tbody>
          </table>
          <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
            Tabella 1 — Dati pubblici aggiornati al {formattaData(numeri.aggiornato)}
          </p>
        </div>
      </section>

      {/* ---------- 2 · Ultimi video (fascia scura) ---------- */}
      <section className="bg-night text-paper">
        <div className="section">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-paper pt-3">
            <p className="etichetta !text-paper/60">Sez. 2 — Applicazioni tipiche</p>
            <a href={sito.youtube} rel="noopener" className="etichetta !text-paper hover:!text-accent">
              Tutti i video <Freccia />
            </a>
          </div>
          <h2 className="titolo mt-5 text-4xl lg:text-[2.1rem] xl:text-[2.6rem]">Ultimi video</h2>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            {ultimo && <VideoGrande video={ultimo} />}
            <div>
              {altri.slice(0, 4).map((v, i) => (
                <VideoRiga key={v.id} video={v} numero={i + 2} />
              ))}
            </div>
          </div>

          {short.length > 0 && (
            <div className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-paper/30 pt-3">
                <h3 className="font-display text-xl font-extrabold uppercase [font-stretch:125%]">Short</h3>
                <a href={`${sito.youtube}/shorts`} rel="noopener" className="etichetta !text-paper hover:!text-accent">
                  Tutti gli Short <Freccia />
                </a>
              </div>
              <div className="riga-scorrevole mt-6">
                {short.slice(0, 6).map((v) => (
                  <ShortCard key={v.id} video={v} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- 3 · Chi sono ---------- */}
      <section className="section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Sezione n="3" voce="Descrizione generale" />
          <figure className="mt-8 max-w-[17rem]">
            <div className="rifili">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={file("/brand/giovanni.jpg")}
                alt="Giovanni Mannara"
                width={640}
                height={640}
                loading="lazy"
                className="aspect-square w-full border border-ink object-cover"
              />
            </div>
            <figcaption className="mt-5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
              Fig. 2 — Giovanni Mannara
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-8">
          <h2 className="titolo text-4xl sm:text-5xl">Ciao, sono Giovanni.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">
            Sono un ingegnere informatico e dal 2016 racconto l&apos;elettronica con il canale Ingeimaks. Parto sempre da
            un progetto da costruire: è il modo più rapido per capire come funziona una tecnologia.
          </p>
          <dl className="mt-9 grid border-t border-ink sm:grid-cols-3">
            {principi.map((p, i) => (
              <div key={p.titolo} className={`border-b py-5 sm:border-b-0 sm:pr-6 ${i > 0 ? "sm:border-l sm:pl-6" : ""}`}>
                <dt className="font-display text-lg font-bold">{p.titolo}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.testo}</dd>
              </div>
            ))}
          </dl>
          <Link href="/chi-sono/" className="btn btn-ghost mt-8">
            La mia storia <Freccia />
          </Link>
        </div>
      </section>

      {/* ---------- 4 · Guide ---------- */}
      <section className="border-y border-ink bg-paper-2">
        <div className="section grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Sezione n="4" voce="Documentazione" />
            <h2 className="titolo mt-5 text-4xl lg:text-[2.1rem] xl:text-[2.6rem]">Impara costruendo</h2>
            <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">
              Guide scritte con schema, codice e video. Scegli un argomento oppure parti dalle ultime pubblicate.
            </p>
            <Link href="/progetti/" className="btn btn-primary mt-7">
              Tutte le guide <Freccia />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <TabellaArgomenti didascalia="Tabella 2 — Argomenti e numero di guide" />

            <h3 className="mt-12 font-display text-xl font-extrabold uppercase [font-stretch:125%]">Ultime pubblicate</h3>
            <ul className="mt-4 border-t border-ink">
              {recenti.map((a) => (
                <li key={a.slug} className="border-b">
                  <Link href={`/${a.slug}/`} className="group grid gap-x-5 gap-y-1 py-4 sm:grid-cols-[6.5rem_1fr_auto] sm:items-baseline">
                    <time dateTime={a.data} className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                      {new Date(a.data).toLocaleDateString("it-IT", { month: "short", year: "numeric" })}
                    </time>
                    <span className="font-semibold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                      {a.titolo}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent">{nomeCategoria(a.categorie[0])}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- 5 · App ---------- */}
      <section className="overflow-hidden bg-accent text-white">
        <div className="section grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="etichetta !text-white/80">Sez. 5 — In sviluppo · Beta a febbraio 2027</p>
            <h2 className="titolo mt-5 text-[1.85rem] min-[420px]:text-4xl sm:text-5xl lg:text-6xl">Un&apos;app per imparare l&apos;elettronica</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
              Sto lavorando a un&apos;app che ti accompagna dalle basi ai primi progetti. Chi entra in lista
              d&apos;attesa la prova per primo.
            </p>
            <Link href="/app/" className="btn btn-chiaro mt-8 hover:!border-ink hover:!bg-ink hover:!text-paper">
              Entra in lista d&apos;attesa
              <Freccia />
            </Link>
          </div>
          <div className="hidden justify-self-center md:block" aria-hidden="true">
            <p className="timbro text-2xl lg:text-3xl xl:text-4xl">
              Preliminare
              <span className="mt-1 block font-mono text-xs font-medium tracking-[0.2em] [font-stretch:100%]">Beta · 02.2027</span>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 6 · Collaborazioni ---------- */}
      <section className="section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Sezione n="6" voce="Informazioni per i partner" />
          <h2 className="titolo mt-5 text-4xl lg:text-[2.1rem] xl:text-[2.6rem]">Collabo&shy;razioni</h2>
          <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">
            Recensioni e progetti con prodotti provati davvero, per un pubblico tecnico italiano.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/collaborazioni/" className="btn btn-primary">
              Lavora con me
            </Link>
            <a href={sito.mediakit} rel="noopener" className="btn btn-ghost">
              Media kit <Freccia />
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          {/* Dati del pubblico: fonte YouTube Studio, gli stessi del media kit. */}
          <dl className="grid grid-cols-2 border-y-2 border-ink">
            <div className="py-5 pr-6">
              <dd className="font-display text-5xl font-extrabold tabular-nums [font-stretch:125%] sm:text-6xl">92%</dd>
              <dt className="mt-2 text-sm text-muted-foreground">del pubblico è in Italia</dt>
            </div>
            <div className="border-l py-5 pl-6">
              <dd className="font-display text-5xl font-extrabold tabular-nums [font-stretch:125%] sm:text-6xl">65%</dd>
              <dt className="mt-2 text-sm text-muted-foreground">ha tra 18 e 34 anni</dt>
            </div>
          </dl>

          <h3 className="etichetta mt-10">Hanno lavorato con me</h3>
          <ul className="mt-4 grid grid-cols-3 border-l border-t sm:grid-cols-4 lg:grid-cols-6">
            {partner.map(([nome, immagine]) => (
              <li key={nome} className="flex h-20 items-center justify-center border-b border-r p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={file(`/brands/${immagine}`)}
                  alt={nome}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain mix-blend-multiply grayscale transition-[filter] duration-300 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Chiusura ---------- */}
      <section className="border-t border-ink bg-paper-2">
        <div className="section flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="titolo max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            Il prossimo progetto esce <span className="evidenzia">sul canale.</span>
          </h2>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={sito.iscriviti} rel="noopener" className="btn btn-coral">
              <IconaYoutube />
              Iscriviti su YouTube
            </a>
            <a href="https://t.me/ingeimaks" rel="noopener" className="btn btn-ghost">
              Canale Telegram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

// Riga che apre ogni sezione, come nelle schede tecniche: numero e nome della sezione.
function Sezione({ n, voce }: { n: string; voce: string }) {
  return (
    <p className="etichetta flex w-full border-t-2 border-ink pt-3">
      <span className="text-ink">Sez. {n}</span>
      <span aria-hidden="true">—</span>
      <span>{voce}</span>
    </p>
  );
}
