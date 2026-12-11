import type { Metadata } from "next";
import Link from "next/link";
import { Freccia, IconaYoutube } from "@/components/Icone";
import Scheda3DLazy from "@/components/Scheda3DLazy";
import { TabellaArgomenti } from "@/components/TabellaArgomenti";
import { ShortCard, VideoGrande, VideoRiga, type Video } from "@/components/VideoCard";
import datiVideo from "@/data/video.json";
import numeri from "@/data/numeri.json";
import { nomeCategoria, tuttiGliArticoli } from "@/lib/articoli";
import { meta } from "@/lib/seo";
import { file, formattaData, meseAnno, pagine, sito, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    metaTitolo: "Ingeimaks — Elettronica, IoT e stampa 3D con progetti veri",
    intestazione: "Scheda tecnica",
    argomenti: "Elettronica · IoT · Edge AI · Stampa 3D",
    titolo: ["Elettronica spiegata con ", "progetti veri."],
    presentazione:
      "Sono Giovanni Mannara, ingegnere e creator di Ingeimaks. Costruisco e spiego progetti con ESP32, Arduino e Raspberry Pi, e provo sul campo gli strumenti che uso.",
    iscriviti: "Iscriviti al canale",
    sfoglia: "Sfoglia i progetti",
    caratteristiche: "Caratteristiche",
    elenco: [
      "Progetti completi: schema, codice e video",
      "ESP32, ESP8266, Arduino e Raspberry Pi",
      "Stampa 3D, laser e strumenti da laboratorio",
      "Prodotti provati sul campo, pregi e difetti",
    ],
    figura3d: "Scheda di sviluppo ESP32 in tre dimensioni",
    fig1: "Fig. 1 — Scheda di sviluppo ESP32",
    trascina: "Trascina per ruotare",
    sez: "Sez.",
    s1: "Caratteristiche del canale",
    numeri: "I numeri",
    numeriTesto: "Una community su cinque piattaforme, cresciuta un progetto alla volta dal 2016.",
    tabellaNumeri: "Numeri del canale Ingeimaks",
    parametro: "Parametro",
    condizioni: "Condizioni",
    valore: "Valore",
    unita: "Unità",
    cosa: { iscritti: "iscritti", follower: "follower", membri: "membri" },
    totale: "Totale",
    piattaforme: "5 piattaforme",
    visualizzazioni: "Visualizzazioni",
    ytTotali: "YouTube, totali",
    video: "Video pubblicati",
    tab1: "Tabella 1 — Dati pubblici aggiornati al",
    s2: "Applicazioni tipiche",
    tuttiVideo: "Tutti i video",
    ultimiVideo: "Ultimi video",
    tuttiShort: "Tutti gli Short",
    s3: "Descrizione generale",
    fig2: "Fig. 2 — Giovanni Mannara",
    ciao: "Ciao, sono Giovanni.",
    bio: "Sono un ingegnere informatico e dal 2016 racconto l'elettronica con il canale Ingeimaks. Parto sempre da un progetto da costruire: è il modo più rapido per capire come funziona una tecnologia.",
    principi: [
      ["Progetti veri", "Schema, codice e video: tutto quello che serve per rifarlo a casa."],
      ["Prodotti in azione", "Quello che recensisco lo metto al lavoro, non lo spacchetto soltanto."],
      ["Opinioni oneste", "Pregi e difetti come li trovo, anche quando c'è uno sponsor."],
    ],
    storia: "La mia storia",
    s4: "Documentazione",
    impara: "Impara costruendo",
    imparaTesto: "Guide scritte con schema, codice e video. Scegli un argomento oppure parti dalle ultime pubblicate.",
    tutteGuide: "Tutte le guide",
    tab2: "Tabella 2 — Argomenti e numero di guide",
    ultime: "Ultime pubblicate",
    s5: "In arrivo · Gioco per Android",
    app: "Voltvale: l'elettronica si impara giocando",
    appTesto: "È il gioco per Android che sto costruendo per chi parte da zero: lezioni brevi di elettronica e Arduino, si comincia accendendo un LED. Il test sta per partire.",
    lista: "Vai a voltvale.app",
    appSotto: "Android · voltvale.app",
    appUrl: "https://voltvale.app",
    timbro: "In arrivo",
    s6: "Informazioni per i partner",
    collab: ["Collabo", "razioni"],
    collabTesto: "Recensioni e progetti con prodotti provati davvero, per un pubblico tecnico italiano.",
    lavora: "Lavora con me",
    italia: "del pubblico è in Italia",
    eta: "ha tra 18 e 34 anni",
    partner: "Hanno lavorato con me",
    chiusura: ["Il prossimo progetto esce ", "sul canale."],
    iscrivitiYt: "Iscriviti su YouTube",
    telegram: "Canale Telegram",
  },
  en: {
    metaTitolo: "Ingeimaks — Electronics, IoT and 3D printing through real projects",
    intestazione: "Datasheet",
    argomenti: "Electronics · IoT · Edge AI · 3D printing",
    titolo: ["Electronics explained through ", "real projects."],
    presentazione:
      "I'm Giovanni Mannara, engineer and creator of Ingeimaks. I build and explain projects with ESP32, Arduino and Raspberry Pi, and I test the tools I use in the field.",
    iscriviti: "Subscribe to the channel",
    sfoglia: "Browse the projects",
    caratteristiche: "Features",
    elenco: [
      "Complete projects: schematic, code and video",
      "ESP32, ESP8266, Arduino and Raspberry Pi",
      "3D printing, lasers and lab equipment",
      "Products tested in the field, pros and cons",
    ],
    figura3d: "ESP32 development board in three dimensions",
    fig1: "Fig. 1 — ESP32 development board",
    trascina: "Drag to rotate",
    sez: "Sec.",
    s1: "Channel characteristics",
    numeri: "The numbers",
    numeriTesto: "A community across five platforms, grown one project at a time since 2016.",
    tabellaNumeri: "Ingeimaks channel numbers",
    parametro: "Parameter",
    condizioni: "Conditions",
    valore: "Value",
    unita: "Unit",
    cosa: { iscritti: "subscribers", follower: "followers", membri: "members" },
    totale: "Total",
    piattaforme: "5 platforms",
    visualizzazioni: "Views",
    ytTotali: "YouTube, lifetime",
    video: "Videos published",
    tab1: "Table 1 — Public data updated on",
    s2: "Typical applications",
    tuttiVideo: "All videos",
    ultimiVideo: "Latest videos",
    tuttiShort: "All Shorts",
    s3: "General description",
    fig2: "Fig. 2 — Giovanni Mannara",
    ciao: "Hi, I'm Giovanni.",
    bio: "I'm a computer engineer and since 2016 I have been explaining electronics on the Ingeimaks channel. I always start from something to build: it is the quickest way to understand how a technology works.",
    principi: [
      ["Real projects", "Schematic, code and video: everything you need to build it at home."],
      ["Products at work", "What I review gets put to work on a project, not just unboxed."],
      ["Honest opinions", "Pros and cons as I find them, even when there is a sponsor."],
    ],
    storia: "My story",
    s4: "Documentation",
    impara: "Learn by building",
    imparaTesto: "Written guides with schematic, code and video. Pick a topic or start from the latest ones.",
    tutteGuide: "All guides",
    tab2: "Table 2 — Topics and number of guides",
    ultime: "Latest guides",
    s5: "Coming soon · Android game",
    app: "Voltvale: learn electronics by playing",
    appTesto: "It is the Android game I am building for people starting from zero: short lessons on electronics and Arduino, starting with lighting an LED. The test is about to begin.",
    lista: "Go to voltvale.app",
    appSotto: "Android · voltvale.app",
    appUrl: "https://voltvale.app/en",
    timbro: "Coming soon",
    s6: "Information for partners",
    collab: ["Work ", "with me"],
    collabTesto: "Reviews and projects with products that are actually tested, for a technical Italian audience.",
    lavora: "Work with me",
    italia: "of the audience is in Italy",
    eta: "is aged 18 to 34",
    partner: "They have worked with me",
    chiusura: ["The next project comes out ", "on the channel."],
    iscrivitiYt: "Subscribe on YouTube",
    telegram: "Telegram channel",
  },
};

export function metadati(lingua: Lingua): Metadata {
  const altra: Lingua = lingua === "it" ? "en" : "it";
  return meta({
    lingua,
    percorso: pagine.home[lingua],
    altraLingua: pagine.home[altra],
    titolo: testi[lingua].metaTitolo,
    titoloAssoluto: true,
    descrizione: sito.descrizione[lingua],
  });
}

const lunghi = datiVideo.lunghi as Video[];
const short = datiVideo.short as Video[];

const piattaforme = [
  { nome: "YouTube", cosa: "iscritti", valore: numeri.youtube.iscritti, url: "https://www.youtube.com/@ingeimaks" },
  { nome: "Instagram", cosa: "follower", valore: numeri.instagram, url: "https://instagram.com/ingeimaks" },
  { nome: "Facebook", cosa: "follower", valore: numeri.facebook, url: "https://facebook.com/ingeimaks" },
  { nome: "TikTok", cosa: "follower", valore: numeri.tiktok, url: "https://tiktok.com/@ingeimaks" },
  { nome: "Telegram", cosa: "membri", valore: numeri.telegram, url: "https://t.me/ingeimaks" },
] as const;
const totale = piattaforme.reduce((somma, p) => somma + p.valore, 0);

// "34.900" diventa ["34,9", "k"]: valore e unità stanno in due colonne, come in una scheda tecnica.
function misura(n: number, lingua: Lingua): [string, string] {
  const locale = lingua === "it" ? "it-IT" : "en-GB";
  if (n >= 1_000_000) return [(n / 1_000_000).toLocaleString(locale, { maximumFractionDigits: 1 }), "M"];
  if (n >= 1_000) return [(n / 1_000).toLocaleString(locale, { maximumFractionDigits: 1 }), "k"];
  return [n.toLocaleString(locale), ""];
}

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

export default function Home({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];
  const [ultimo, ...altri] = lunghi;
  const recenti = tuttiGliArticoli(lingua).slice(0, 5);
  const [anno, mese] = numeri.aggiornato.split("-");
  const visualizzazioni = misura(numeri.youtube.visualizzazioni, lingua);
  const totaleMisura = misura(totale, lingua);

  // Riga che apre ogni sezione, come nelle schede tecniche: numero e nome della sezione.
  const sezione = (n: string, voce: string) => (
    <p className="etichetta flex w-full border-t-2 border-ink pt-3">
      <span className="text-ink">
        {t.sez} {n}
      </span>
      <span aria-hidden="true">—</span>
      <span>{voce}</span>
    </p>
  );

  return (
    <>
      {/* ---------- Frontespizio ---------- */}
      <section className="relative border-b border-ink">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-[76rem] px-5 sm:px-8">
          {/* Intestazione da scheda tecnica */}
          <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b py-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
            <span>Ingeimaks · {t.intestazione}</span>
            <span className="hidden md:inline">{t.argomenti}</span>
            <span>
              Rev. {mese}.{anno}
            </span>
          </p>

          <div className="grid items-center gap-10 py-12 md:grid-cols-[1.08fr_1fr] md:gap-6 md:py-16 lg:gap-12">
            <div>
              <h1 className="titolo text-[2.05rem] min-[420px]:text-[2.4rem] sm:text-[3.3rem] md:text-[2.5rem] lg:text-[3.35rem] xl:text-[3.6rem]">
                {t.titolo[0]}
                <span className="evidenzia">{t.titolo[1]}</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.presentazione}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={sito.iscriviti} rel="noopener" className="btn btn-coral">
                  <IconaYoutube />
                  {t.iscriviti}
                </a>
                <Link href={pagine.progetti[lingua]} className="btn btn-ghost">
                  {t.sfoglia}
                  <Freccia />
                </Link>
              </div>

              <div className="mt-10 border-t border-ink pt-4">
                <h2 className="etichetta">{t.caratteristiche}</h2>
                <ul className="mt-3 grid gap-x-8 gap-y-2 text-[0.9375rem] sm:grid-cols-2">
                  {t.elenco.map((c) => (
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
                <Scheda3DLazy etichetta={t.figura3d} anno={anno} />
              </div>
              <figcaption className="mt-5 flex items-baseline justify-between gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
                <span>{t.fig1}</span>
                <span className="hidden sm:inline">{t.trascina}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- 1 · I numeri ---------- */}
      <section className="section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {sezione("1", t.s1)}
          <h2 className="titolo mt-5 text-4xl lg:text-[1.9rem] xl:text-[2.35rem]">{t.numeri}</h2>
          <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">{t.numeriTesto}</p>
        </div>

        <div className="lg:col-span-8">
          <table className="tabella-dati">
            <caption className="sr-only">{t.tabellaNumeri}</caption>
            <thead>
              <tr>
                <th scope="col">{t.parametro}</th>
                <th scope="col" className="hidden sm:table-cell">
                  {t.condizioni}
                </th>
                <th scope="col" className="!pr-0 !text-right">
                  {t.valore}
                </th>
                <th scope="col" className="w-10 !pl-2 !pr-0">
                  {t.unita}
                </th>
              </tr>
            </thead>
            <tbody>
              {piattaforme.map((p) => {
                const [valore, unita] = misura(p.valore, lingua);
                return (
                  <tr key={p.nome}>
                    <td>
                      <a href={p.url} rel="noopener" className="font-medium decoration-accent decoration-2 underline-offset-4 hover:underline">
                        {p.nome}
                      </a>
                    </td>
                    <td className="hidden text-sm text-muted-foreground sm:table-cell">{t.cosa[p.cosa]}</td>
                    <td className="num !pr-0 text-2xl">{valore}</td>
                    <td className="!pl-2 !pr-0 font-mono text-sm text-muted-foreground">{unita}</td>
                  </tr>
                );
              })}
              <tr className="bg-paper-2">
                <td className="!pl-3 font-semibold">{t.totale}</td>
                <td className="hidden text-sm text-muted-foreground sm:table-cell">{t.piattaforme}</td>
                <td className="num !pr-0 text-3xl text-accent">{totaleMisura[0]}</td>
                <td className="!pl-2 !pr-2 font-mono text-sm text-muted-foreground">{totaleMisura[1]}</td>
              </tr>
              <tr>
                <td className="font-medium">{t.visualizzazioni}</td>
                <td className="hidden text-sm text-muted-foreground sm:table-cell">{t.ytTotali}</td>
                <td className="num !pr-0 text-2xl">{visualizzazioni[0]}</td>
                <td className="!pl-2 !pr-0 font-mono text-sm text-muted-foreground">{visualizzazioni[1]}</td>
              </tr>
              <tr>
                <td className="font-medium">{t.video}</td>
                <td className="hidden text-sm text-muted-foreground sm:table-cell">YouTube</td>
                <td className="num !pr-0 text-2xl">{numeri.youtube.video}</td>
                <td className="!pl-2 !pr-0 font-mono text-sm text-muted-foreground" />
              </tr>
            </tbody>
          </table>
          <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
            {t.tab1} {formattaData(numeri.aggiornato, lingua)}
          </p>
        </div>
      </section>

      {/* ---------- 2 · Ultimi video (fascia scura) ---------- */}
      <section className="bg-night text-paper">
        <div className="section">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-paper pt-3">
            <p className="etichetta !text-paper/60">
              {t.sez} 2 — {t.s2}
            </p>
            <a href={sito.youtube} rel="noopener" className="etichetta !text-paper hover:!text-accent">
              {t.tuttiVideo} <Freccia />
            </a>
          </div>
          <h2 className="titolo mt-5 text-4xl sm:text-5xl">{t.ultimiVideo}</h2>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            {ultimo && <VideoGrande video={ultimo} lingua={lingua} />}
            <div>
              {altri.slice(0, 4).map((v, i) => (
                <VideoRiga key={v.id} video={v} numero={i + 2} lingua={lingua} />
              ))}
            </div>
          </div>

          {short.length > 0 && (
            <div className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-paper/30 pt-3">
                <h3 className="font-display text-xl font-extrabold uppercase [font-stretch:125%]">Short</h3>
                <a href={`${sito.youtube}/shorts`} rel="noopener" className="etichetta !text-paper hover:!text-accent">
                  {t.tuttiShort} <Freccia />
                </a>
              </div>
              <div className="riga-scorrevole mt-6">
                {short.slice(0, 6).map((v) => (
                  <ShortCard key={v.id} video={v} lingua={lingua} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- 3 · Chi sono ---------- */}
      <section className="section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {sezione("3", t.s3)}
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
            <figcaption className="mt-5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">{t.fig2}</figcaption>
          </figure>
        </div>

        <div className="lg:col-span-8">
          <h2 className="titolo text-4xl sm:text-5xl">{t.ciao}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{t.bio}</p>
          <dl className="mt-9 grid border-t border-ink sm:grid-cols-3">
            {t.principi.map(([titolo, testo], i) => (
              <div key={titolo} className={`border-b py-5 sm:border-b-0 sm:pr-6 ${i > 0 ? "sm:border-l sm:pl-6" : ""}`}>
                <dt className="font-display text-lg font-bold">{titolo}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{testo}</dd>
              </div>
            ))}
          </dl>
          <Link href={pagine.chiSono[lingua]} className="btn btn-ghost mt-8">
            {t.storia} <Freccia />
          </Link>
        </div>
      </section>

      {/* ---------- 4 · Guide ---------- */}
      <section className="border-y border-ink bg-paper-2">
        <div className="section grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {sezione("4", t.s4)}
            <h2 className="titolo mt-5 text-4xl lg:text-[1.9rem] xl:text-[2.35rem]">{t.impara}</h2>
            <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">{t.imparaTesto}</p>
            <Link href={pagine.progetti[lingua]} className="btn btn-primary mt-7">
              {t.tutteGuide} <Freccia />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <TabellaArgomenti didascalia={t.tab2} lingua={lingua} />

            <h3 className="mt-12 font-display text-xl font-extrabold uppercase [font-stretch:125%]">{t.ultime}</h3>
            <ul className="mt-4 border-t border-ink">
              {recenti.map((a) => (
                <li key={a.slug} className="border-b">
                  <Link href={a.href} className="group grid gap-x-5 gap-y-1 py-4 sm:grid-cols-[6.5rem_1fr_auto] sm:items-baseline">
                    <time dateTime={a.data} className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                      {meseAnno(a.data, lingua)}
                    </time>
                    <span className="font-semibold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                      {a.titolo}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent">{nomeCategoria(a.categorie[0], lingua)}</span>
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
            <p className="etichetta !text-white/80">
              {t.sez} 5 — {t.s5}
            </p>
            <h2 className="titolo mt-5 text-[1.85rem] min-[420px]:text-4xl sm:text-5xl lg:text-6xl">{t.app}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">{t.appTesto}</p>
            <a href={t.appUrl} rel="noopener" className="btn btn-chiaro mt-8 hover:!border-ink hover:!bg-ink hover:!text-paper">
              {t.lista}
              <Freccia />
            </a>
          </div>
          <div className="hidden justify-self-center md:block" aria-hidden="true">
            <p className="timbro text-2xl lg:text-3xl xl:text-4xl">
              {t.timbro}
              <span className="mt-1 block font-mono text-xs font-medium tracking-[0.2em] [font-stretch:100%]">{t.appSotto}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 6 · Collaborazioni ---------- */}
      <section className="section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {sezione("6", t.s6)}
          {/* "Collaborazioni" è una parola sola e lunga: ha misure sue, così sta sempre su una riga senza trattino. */}
          <h2
            className={
              lingua === "it"
                ? "titolo mt-5 text-[1.5rem] min-[420px]:text-[2rem] sm:text-4xl lg:text-[1.5rem] xl:text-[1.85rem]"
                : "titolo mt-5 text-4xl lg:text-[1.9rem] xl:text-[2.35rem]"
            }
          >
            {t.collab[0]}
            {t.collab[1]}
          </h2>
          <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">{t.collabTesto}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={pagine.collaborazioni[lingua]} className="btn btn-primary">
              {t.lavora}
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
              <dt className="mt-2 text-sm text-muted-foreground">{t.italia}</dt>
            </div>
            <div className="border-l py-5 pl-6">
              <dd className="font-display text-5xl font-extrabold tabular-nums [font-stretch:125%] sm:text-6xl">65%</dd>
              <dt className="mt-2 text-sm text-muted-foreground">{t.eta}</dt>
            </div>
          </dl>

          <h3 className="etichetta mt-10">{t.partner}</h3>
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
          <h2 className="titolo max-w-3xl text-4xl sm:text-5xl md:text-4xl lg:text-6xl">
            {t.chiusura[0]}
            <span className="evidenzia">{t.chiusura[1]}</span>
          </h2>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={sito.iscriviti} rel="noopener" className="btn btn-coral">
              <IconaYoutube />
              {t.iscrivitiYt}
            </a>
            <a href="https://t.me/ingeimaks" rel="noopener" className="btn btn-ghost">
              {t.telegram}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
