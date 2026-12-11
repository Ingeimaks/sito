import type { Metadata } from "next";
import { Freccia, IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import numeri from "@/data/numeri.json";
import { metaPagina } from "@/lib/seo";
import { file, formattaNumero, sito, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    metaTitolo: "Collaborazioni per brand e aziende",
    metaDescrizione:
      "Collabora con Ingeimaks: recensioni dedicate, integrazioni sponsorizzate e contenuti social per un pubblico tecnico italiano di maker e appassionati di elettronica.",
    etichetta: "Per le aziende",
    titolo: "Il tuo prodotto, messo al lavoro in un progetto vero.",
    intro:
      "Recensioni tecniche e progetti maker per un pubblico italiano che compra, monta e programma. Numeri completi, formati e linea editoriale sono nel media kit.",
    scrivimi: "Scrivimi",
    mediakit: "Apri il media kit",
    oggetto: "Collaborazione con Ingeimaks",
    dati: {
      follower: "follower su 5 piattaforme",
      visualizzazioni: "visualizzazioni su YouTube",
      italia: "pubblico in Italia",
      eta: "tra 18 e 34 anni",
    },
    sez: "Sez.",
    formatiEtichetta: "Formati",
    formatiTitolo: "Come collaborare",
    formatiIntro: "Ogni collaborazione è costruita sugli obiettivi del brand.",
    formato: "Formato",
    formati: [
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
    ],
    lineaEtichetta: "Linea editoriale",
    lineaTitolo: "Sponsorizzato, mai pilotato",
    lineaIntro: "Una sponsorizzazione compra visibilità, non opinioni.",
    policy: [
      { titolo: "Sempre sincero", testo: "Pro e contro come li trovo. Niente di falso, nessun difetto nascosto." },
      {
        titolo: "Giudizio indipendente",
        testo: "Nessun brand detta o approva la mia opinione. Il compenso non dipende mai da una recensione positiva.",
      },
      { titolo: "Trasparenza", testo: "I contenuti sponsorizzati o in omaggio sono sempre dichiarati, secondo le norme italiane." },
    ],
    lineaNota: "Proporre una collaborazione significa accettare questa linea.",
    brandEtichetta: "Brand",
    brandTitolo: "Hanno lavorato con me",
    brandNota: "L'elenco completo dei partner è nel media kit.",
    invitoTitolo: "Lavoriamo insieme",
    invitoTesto: "Raccontami il prodotto e l'obiettivo: rispondo con idee, disponibilità e un preventivo.",
  },
  en: {
    metaTitolo: "Collaborations for brands and companies",
    metaDescrizione:
      "Work with Ingeimaks: dedicated reviews, sponsored integrations and social content for a technical Italian audience of makers and electronics enthusiasts.",
    etichetta: "For companies",
    titolo: "Your product, put to work in a real project.",
    intro:
      "Technical reviews and maker projects for an Italian audience that buys, builds and programs. Full figures, formats and editorial policy are in the media kit.",
    scrivimi: "Email me",
    mediakit: "Open the media kit",
    oggetto: "Collaboration with Ingeimaks",
    dati: {
      follower: "followers across 5 platforms",
      visualizzazioni: "views on YouTube",
      italia: "audience in Italy",
      eta: "aged 18 to 34",
    },
    sez: "Sec.",
    formatiEtichetta: "Formats",
    formatiTitolo: "Ways to collaborate",
    formatiIntro: "Every collaboration is built around the brand's goals.",
    formato: "Format",
    formati: [
      {
        titolo: "Dedicated review",
        testo: "A video entirely about the product: real tests, pros and cons, or a hands-on project that puts it to work.",
        nota: "Most complete",
      },
      {
        titolo: "Sponsored integration",
        testo: "A segment inside one of the channel's videos, with a link in the description and a pinned comment.",
      },
      {
        titolo: "Shorts, Reels and social",
        testo: "Vertical content on YouTube, Instagram and TikTok, plus a post on the Telegram channel.",
      },
    ],
    lineaEtichetta: "Editorial policy",
    lineaTitolo: "Sponsored, never steered",
    lineaIntro: "A sponsorship buys visibility, not opinions.",
    policy: [
      { titolo: "Always honest", testo: "Pros and cons as I find them. Nothing false, no hidden flaws." },
      {
        titolo: "Independent opinion",
        testo: "No brand dictates or approves my opinion. Payment never depends on a positive review.",
      },
      { titolo: "Transparency", testo: "Sponsored content and gifted products are always disclosed, in line with Italian regulations." },
    ],
    lineaNota: "Proposing a collaboration means accepting this policy.",
    brandEtichetta: "Brands",
    brandTitolo: "Brands I have worked with",
    brandNota: "The full list of partners is in the media kit.",
    invitoTitolo: "Let's work together",
    invitoTesto: "Tell me about the product and the goal: I will reply with ideas, availability and a quote.",
  },
};

export function metadati(lingua: Lingua): Metadata {
  const t = testi[lingua];
  return metaPagina(lingua, "collaborazioni", t.metaTitolo, t.metaDescrizione);
}

const follower = numeri.youtube.iscritti + numeri.instagram + numeri.facebook + numeri.tiktok + numeri.telegram;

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

export default function Collaborazioni({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];
  const oggetto = encodeURIComponent(t.oggetto);

  // Dati del pubblico: gli stessi del media kit (fonte YouTube Studio).
  const dati = [
    { valore: formattaNumero(follower, lingua), etichetta: t.dati.follower },
    { valore: formattaNumero(numeri.youtube.visualizzazioni, lingua), etichetta: t.dati.visualizzazioni },
    { valore: "92%", etichetta: t.dati.italia },
    { valore: "65%", etichetta: t.dati.eta },
  ];

  return (
    <>
      <Testata etichetta={t.etichetta} titolo={t.titolo}>
        <p>{t.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3 text-base">
          <a href={`mailto:${sito.email}?subject=${oggetto}`} className="btn btn-coral">
            <IconaMail />
            {t.scrivimi}
          </a>
          <a href={sito.mediakit} rel="noopener" className="btn btn-ghost">
            {t.mediakit}
            <Freccia />
          </a>
        </div>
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
          <span className="text-ink">{t.sez} 1</span>
          <span aria-hidden="true">—</span>
          <span>{t.formatiEtichetta}</span>
        </p>
        <h2 className="titolo mt-5 text-[1.45rem] min-[400px]:text-3xl sm:text-5xl">{t.formatiTitolo}</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">{t.formatiIntro}</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {t.formati.map((f, i) => (
            <li key={f.titolo} className="relative border border-ink bg-card p-6">
              <p className="font-mono text-sm text-accent">
                {t.formato} {i + 1}
              </p>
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
            <span className="text-ink">{t.sez} 2</span>
            <span aria-hidden="true">—</span>
            <span>{t.lineaEtichetta}</span>
          </p>
          <h2 className="titolo mt-5 text-[1.45rem] min-[400px]:text-3xl sm:text-5xl">{t.lineaTitolo}</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">{t.lineaIntro}</p>
          <dl className="mt-8 grid gap-6 md:grid-cols-3">
            {t.policy.map((p) => (
              <div key={p.titolo} className="border-t border-ink pt-4">
                <dt className="font-display text-lg font-bold">{p.titolo}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.testo}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-muted-foreground">{t.lineaNota}</p>
        </div>
      </section>

      <section className="section">
        <p className="etichetta flex w-full border-t-2 border-ink pt-3">
          <span className="text-ink">{t.sez} 3</span>
          <span aria-hidden="true">—</span>
          <span>{t.brandEtichetta}</span>
        </p>
        <h2 className="titolo mt-5 text-[1.45rem] min-[400px]:text-3xl sm:text-5xl">{t.brandTitolo}</h2>
        <ul className="mt-8 grid grid-cols-3 border-l border-t sm:grid-cols-4 md:grid-cols-6">
          {partner.map(([nome, immagine]) => (
            <li key={nome} className="flex h-20 items-center justify-center border-b border-r p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file(`/brands/${immagine}`)} alt={nome} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply grayscale transition-[filter] duration-300 hover:grayscale-0" />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{t.brandNota}</p>
      </section>

      <section className="section !pt-0">
        <div className="flex flex-col items-start gap-6 bg-night p-7 text-paper sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="titolo text-3xl sm:text-4xl">{t.invitoTitolo}</h2>
            <p className="mt-3 max-w-lg text-paper/70">{t.invitoTesto}</p>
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
