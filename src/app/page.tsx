import type { Metadata } from "next";
import Link from "next/link";
import { ArticoloCard } from "@/components/ArticoloCard";
import { Freccia, IconaCategoria, IconaYoutube } from "@/components/Icone";
import { Tracce } from "@/components/Tracce";
import { ShortCard, VideoCard, VideoCopertina, type Video } from "@/components/VideoCard";
import datiVideo from "@/data/video.json";
import numeri from "@/data/numeri.json";
import { articoliDi, tuttiGliArticoli } from "@/lib/articoli";
import { categorie, file, formattaNumero, sito } from "@/lib/sito";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const lunghi = datiVideo.lunghi as Video[];
const short = datiVideo.short as Video[];

const piattaforme = [
  { nome: "YouTube", valore: numeri.youtube.iscritti, colore: "#ff0033", url: "https://www.youtube.com/@ingeimaks" },
  { nome: "Instagram", valore: numeri.instagram, colore: "#e1306c", url: "https://instagram.com/ingeimaks" },
  { nome: "Facebook", valore: numeri.facebook, colore: "#1877f2", url: "https://facebook.com/ingeimaks" },
  { nome: "TikTok", valore: numeri.tiktok, colore: "#ecf3f8", url: "https://tiktok.com/@ingeimaks" },
  { nome: "Telegram", valore: numeri.telegram, colore: "#229ed9", url: "https://t.me/ingeimaks" },
];

const follower = piattaforme.reduce((somma, p) => somma + p.valore, 0);

const kpi = [
  { valore: formattaNumero(follower), etichetta: "follower su 5 piattaforme" },
  { valore: formattaNumero(numeri.youtube.iscritti), etichetta: "iscritti su YouTube" },
  { valore: formattaNumero(numeri.youtube.visualizzazioni), etichetta: "visualizzazioni" },
  { valore: `${numeri.youtube.video}`, etichetta: "video pubblicati" },
];

const principi = [
  { titolo: "Progetti veri", testo: "Schema, codice e video: tutto quello che serve per rifarlo a casa." },
  { titolo: "Prodotti in azione", testo: "Quello che recensisco lo metto al lavoro, non lo spacchetto soltanto." },
  { titolo: "Opinioni oneste", testo: "Pregi e difetti come li trovo, anche quando c'è uno sponsor." },
];

const partner = [
  { nome: "Samsung", file: "samsung.png" },
  { nome: "Qualcomm", file: "qualcomm.png" },
  { nome: "Arduino", file: "arduino.png" },
  { nome: "Raspberry Pi", file: "raspberry.svg" },
  { nome: "FNIRSI", file: "fnirsi.png" },
  { nome: "Elegoo", file: "elegoo.png" },
  { nome: "PCBWay", file: "pcbway.png" },
  { nome: "Flashforge", file: "flashforge.png" },
  { nome: "Anycubic", file: "anycubic.png" },
  { nome: "Snapmaker", file: "snapmaker.svg" },
  { nome: "BIGTREETECH", file: "bigtreetech.png" },
  { nome: "LaserPecker", file: "laserpecker.png" },
  { nome: "Orange Pi", file: "orange.png" },
  { nome: "Zima", file: "zima.webp" },
];

export default function Home() {
  const [ultimo, primo, ...altri] = lunghi;
  const inEvidenza = tuttiGliArticoli().slice(0, 3);

  return (
    <>
      {/* ---------- Apertura ---------- */}
      <section className="relative overflow-hidden border-b">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />
        <div className="absolute -right-32 -top-48 h-[36rem] w-[36rem] rounded-full bg-primary/15 blur-[110px]" aria-hidden="true" />
        <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-coral/10 blur-[100px]" aria-hidden="true" />
        <Tracce className="absolute inset-y-0 right-0 hidden h-full w-[62%] [mask-image:linear-gradient(to_left,black_55%,transparent)] md:block" />

        <div className="section relative grid items-center gap-12 !pb-14 !pt-12 md:grid-cols-[1.02fr_1fr] md:gap-10 md:!pt-20 lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="led" aria-hidden="true" />
              Elettronica · IoT · Edge AI · Stampa 3D
            </p>
            <h1 className="mt-6 text-balance text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-5xl md:text-[2.75rem] lg:text-6xl">
              Elettronica e IoT, <span className="text-gradient">spiegati con progetti veri.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Sono Giovanni Mannara, ingegnere e creator di Ingeimaks. Costruisco e spiego progetti con ESP32, Arduino
              e Raspberry Pi, e provo sul campo gli strumenti che uso.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={sito.iscriviti} rel="noopener" className="btn btn-primary">
                <IconaYoutube />
                Iscriviti al canale
              </a>
              <Link href="/progetti/" className="btn btn-ghost">
                Sfoglia i progetti
                <Freccia />
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2.5">
              {piattaforme.map((p) => (
                <li key={p.nome}>
                  <a href={p.url} rel="noopener" className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.colore }} aria-hidden="true" />
                    {p.nome}
                    <span className="font-mono text-xs text-foreground">{formattaNumero(p.valore)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Il video in evidenza è disegnato come un integrato sulla scheda. */}
          {ultimo && (
            <div className="relative md:px-3.5">
              <div className="mb-3 flex items-center justify-between">
                <p className="serigrafia">U1 · Ultimo video</p>
                <p className="serigrafia hidden text-primary/70 sm:block">youtube/@ingeimaks</p>
              </div>
              <div className="relative">
                <div className="piedini piedini-sx" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i} />
                  ))}
                </div>
                <div className="piedini piedini-dx" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i} />
                  ))}
                </div>
                <VideoCopertina video={ultimo} priorita className="shadow-2xl shadow-primary/10" />
              </div>
            </div>
          )}
        </div>

        {/* Numeri del canale */}
        <div className="relative border-t bg-background/70 backdrop-blur-sm">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
            {kpi.map((k, i) => (
              <div
                key={k.etichetta}
                className={`flex flex-col-reverse gap-1 py-6 ${i % 2 === 1 ? "border-l pl-5" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i > 0 ? "md:border-l md:pl-6" : ""}`}
              >
                <dt className="text-sm text-muted-foreground">{k.etichetta}</dt>
                <dd className="text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">{k.valore}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Ultimi video ---------- */}
      <section className="section">
        <Intestazione
          numero="01"
          eyebrow="Dal canale"
          titolo="Ultimi video"
          link={{ href: sito.youtube, label: "Tutti i video", esterno: true }}
        />
        <div className="compare mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {primo && <VideoCopertina video={primo} className="sm:col-span-2 md:row-span-2" />}
          {altri.slice(0, 5).map((v, i) => (
            <div key={v.id} className={i >= 3 ? "hidden sm:block" : ""}>
              <VideoCard video={v} />
            </div>
          ))}
        </div>

        {short.length > 0 && (
          <div className="compare mt-14">
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-xl font-bold tracking-tight">Ultimi Short</h3>
              <a href={`${sito.youtube}/shorts`} rel="noopener" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                Tutti gli Short <Freccia />
              </a>
            </div>
            <div className="riga-scorrevole mt-5">
              {short.slice(0, 6).map((v) => (
                <ShortCard key={v.id} video={v} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ---------- Chi sono ---------- */}
      <section className="border-y bg-card/40">
        <div className="section compare grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <div className="relative mx-auto w-56 md:mx-0 md:w-64">
            <div className="absolute -inset-3 rounded-[1.75rem] border border-dashed border-primary/25" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={file("/brand/giovanni.jpg")}
              alt="Giovanni Mannara"
              width={640}
              height={640}
              loading="lazy"
              className="relative aspect-square w-full rounded-2xl border border-border-strong object-cover"
            />
            <p className="serigrafia absolute -bottom-3 left-4 bg-background px-2 !text-primary">Su YouTube dal 2016</p>
          </div>

          <div>
            <p className="eyebrow">
              <span className="text-muted-foreground">02</span> Chi sono
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Ciao, sono Giovanni.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Sono un ingegnere informatico e dal 2016 racconto l&apos;elettronica con il canale Ingeimaks. Parto sempre
              da un progetto da costruire: è il modo più rapido per capire come funziona una tecnologia.
            </p>
            <dl className="mt-7 grid gap-5 sm:grid-cols-3">
              {principi.map((p) => (
                <div key={p.titolo} className="border-l-2 border-primary/50 pl-4">
                  <dt className="font-semibold">{p.titolo}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.testo}</dd>
                </div>
              ))}
            </dl>
            <Link href="/chi-sono/" className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              La mia storia <Freccia />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Progetti e tutorial ---------- */}
      <section className="section">
        <Intestazione
          numero="03"
          eyebrow="Progetti e tutorial"
          titolo="Impara costruendo"
          sottotitolo="Guide scritte con schema, codice e video. Scegli da dove partire."
          link={{ href: "/progetti/", label: "Tutti i progetti" }}
        />

        <div className="compare mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {categorie.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}/`}
              className="group surface relative flex gap-4 overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card-hover"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <IconaCategoria slug={c.slug} />
              </span>
              <div className="min-w-0">
                <h3 className="flex items-baseline justify-between gap-3 font-semibold">
                  {c.nome}
                  <span className="font-mono text-xs font-normal text-muted-foreground">{articoliDi(c.slug).length} guide</span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.descrizione}</p>
              </div>
            </Link>
          ))}
        </div>

        <h3 className="mt-12 text-xl font-bold tracking-tight">Le più recenti</h3>
        <div className="compare mt-5 grid gap-5 sm:grid-cols-3">
          {inEvidenza.map((a) => (
            <ArticoloCard key={a.slug} articolo={a} />
          ))}
        </div>
      </section>

      {/* ---------- App ---------- */}
      <section className="section !pt-0">
        <div className="compare surface relative overflow-hidden border-coral/25 bg-gradient-to-br from-card via-card to-[#1a1016]">
          <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,black,transparent_70%)]" aria-hidden="true" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-coral/15 blur-[90px]" aria-hidden="true" />

          <div className="relative grid items-center gap-8 p-7 sm:p-10 md:grid-cols-[1.35fr_1fr] md:gap-6 md:p-12">
            <div>
              <p className="eyebrow !text-coral">
                <span className="led" aria-hidden="true" />
                In arrivo · Beta a febbraio 2027
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Un&apos;app per imparare l&apos;elettronica
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
                Sto lavorando a un&apos;app che ti accompagna dalle basi ai primi progetti. Chi entra in lista
                d&apos;attesa la prova per primo.
              </p>
              <Link href="/app/" className="btn btn-coral mt-7">
                Entra in lista d&apos;attesa
                <Freccia />
              </Link>
            </div>

            {/* Telefono stilizzato: volutamente astratto, l'app non è ancora pubblica. */}
            <div className="hidden justify-self-center md:block" aria-hidden="true">
              <div className="relative h-[19rem] w-[9.75rem] rotate-6 rounded-[1.75rem] border-2 border-border-strong bg-background p-2 shadow-2xl shadow-black/60">
                <div className="absolute left-1/2 top-2.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-muted" />
                <div className="flex h-full flex-col items-center justify-center gap-4 rounded-[1.25rem] bg-gradient-to-b from-card to-background px-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={file("/brand/logo.png")} alt="" width={56} height={56} className="h-14 w-14" />
                  <div className="w-full space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-muted" />
                    <div className="h-1.5 w-4/5 rounded-full bg-muted" />
                    <div className="h-1.5 w-3/5 rounded-full bg-coral/60" />
                  </div>
                  <span className="rounded-full border border-coral/40 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-coral">
                    Beta · Feb 2027
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Collaborazioni ---------- */}
      <section className="border-t bg-card/40">
        <div className="section compare !pb-10">
          <div className="grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="eyebrow">
                <span className="text-muted-foreground">04</span> Per le aziende
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Collaborazioni</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
                Recensioni e progetti con prodotti provati davvero, per un pubblico tecnico italiano. Numeri, formati e
                linea editoriale sono nel media kit.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/collaborazioni/" className="btn btn-primary">
                  Lavora con me
                </Link>
                <a href={sito.mediakit} rel="noopener" className="btn btn-ghost">
                  Apri il media kit
                  <Freccia />
                </a>
              </div>
            </div>
            {/* Dati del pubblico: stessi del media kit (fonte YouTube Studio). */}
            <dl className="grid grid-cols-2 gap-4">
              <div className="surface p-5">
                <dd className="text-3xl font-bold tabular-nums text-primary">92%</dd>
                <dt className="mt-1 text-sm text-muted-foreground">pubblico in Italia</dt>
              </div>
              <div className="surface p-5">
                <dd className="text-3xl font-bold tabular-nums text-primary">65%</dd>
                <dt className="mt-1 text-sm text-muted-foreground">tra 18 e 34 anni</dt>
              </div>
            </dl>
          </div>
        </div>

        <p className="serigrafia mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">Hanno lavorato con me</p>
        <div className="mt-4 pb-16">
          <div className="fascia">
          {[0, 1].map((copia) => (
            <ul key={copia} className="fascia-binario" aria-hidden={copia === 1}>
              {partner.map((p) => (
                <li key={p.nome} className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl bg-[#ecf3f8] px-3.5 py-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={file(`/brands/${p.file}`)} alt={copia === 0 ? p.nome : ""} loading="lazy" className="max-h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>
          ))}
          </div>
        </div>
      </section>

      {/* ---------- Chiusura ---------- */}
      <section className="relative overflow-hidden border-t">
        <Tracce className="absolute inset-0 h-full w-full opacity-70 [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]" />
        <div className="section relative text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Il prossimo progetto esce <span className="text-gradient">sul canale.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            Iscriviti per non perderlo, oppure ricevi ogni nuovo video su Telegram.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={sito.iscriviti} rel="noopener" className="btn btn-primary">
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

function Intestazione({
  numero,
  eyebrow,
  titolo,
  sottotitolo,
  link,
}: {
  numero: string;
  eyebrow: string;
  titolo: string;
  sottotitolo?: string;
  link?: { href: string; label: string; esterno?: boolean };
}) {
  const classiLink = "inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline";
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">
          <span className="text-muted-foreground">{numero}</span> {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{titolo}</h2>
        {sottotitolo && <p className="mt-3 max-w-xl text-muted-foreground">{sottotitolo}</p>}
      </div>
      {link &&
        (link.esterno ? (
          <a href={link.href} rel="noopener" className={classiLink}>
            {link.label} <Freccia />
          </a>
        ) : (
          <Link href={link.href} className={classiLink}>
            {link.label} <Freccia />
          </Link>
        ))}
    </div>
  );
}
