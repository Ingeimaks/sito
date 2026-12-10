import type { Metadata } from "next";
import Link from "next/link";
import { Freccia, IconaMail, IconaYoutube } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import numeri from "@/data/numeri.json";
import { jsonLd, metaPagina, riferimenti } from "@/lib/seo";
import { file, formattaNumero, pagine, sito, social, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    metaTitolo: "Chi sono: Giovanni Mannara",
    metaDescrizione:
      "Giovanni Mannara, ingegnere informatico e creator del canale Ingeimaks: dal 2016 racconta elettronica, IoT, edge AI e stampa 3D con progetti reali.",
    etichetta: "Chi sono",
    titolo: "Ciao, sono Giovanni Mannara.",
    intro: "Ingegnere informatico e creator di Ingeimaks. Dal 2016 racconto l'elettronica partendo sempre da un progetto da costruire.",
    inizi:
      "Sono nato a Salerno e la passione per la programmazione è arrivata con una scheda: Arduino. Da lì ho capito che il modo più rapido per imparare una tecnologia è costruirci qualcosa, e che raccontarlo aiuta anche chi sta partendo.",
    canale: (iscritti: string, visualizzazioni: string) => (
      <>
        Con questa idea è nato <strong>Ingeimaks</strong>: un canale YouTube e un sito dove ogni argomento passa da un
        progetto reale, con schema, codice e video. Oggi il canale conta {iscritti} iscritti e oltre {visualizzazioni}{" "}
        visualizzazioni.
      </>
    ),
    prodotti:
      "Provo anche i prodotti che uso: schede di sviluppo, stampanti 3D, strumenti di misura. Li metto al lavoro in un progetto e racconto pregi e difetti come li trovo, anche quando il contenuto è sponsorizzato.",
    obiettivo:
      "L'obiettivo è lo stesso del primo giorno: una community di persone con la stessa passione, che si scambiano idee e progetti.",
    argomentiTitolo: "Di cosa parlo",
    argomenti: [
      "Microcontrollori: ESP32, ESP8266, Arduino",
      "Raspberry Pi e mini server",
      "IoT e domotica",
      "Intelligenza artificiale su dispositivi embedded",
      "Stampa 3D, laser e strumenti da laboratorio",
    ],
    percorso: "Il percorso",
    tappe: (video: number) => [
      { anno: "2016", testo: "Apro il canale YouTube Ingeimaks e pubblico i primi tutorial su Arduino." },
      { anno: "2019", testo: "Arrivano ESP32, ESP8266 e la serie sulla stampante 3D costruita da zero." },
      { anno: "Oggi", testo: `${video} video pubblicati e una community su cinque piattaforme.` },
    ],
    seguimi: "Seguimi",
    contatti: "Contatti",
    contattiTesto: "Per domande, segnalazioni o proposte di collaborazione scrivimi una email.",
    aziende: "Per le aziende",
  },
  en: {
    metaTitolo: "About Giovanni Mannara",
    metaDescrizione:
      "Giovanni Mannara, computer engineer and creator of the Ingeimaks channel: since 2016 he has covered electronics, IoT, edge AI and 3D printing through real projects.",
    etichetta: "About",
    titolo: "Hi, I'm Giovanni Mannara.",
    intro: "Computer engineer and creator of Ingeimaks. Since 2016 I have been explaining electronics, always starting from a project to build.",
    inizi:
      "I was born in Salerno, and my passion for programming arrived with a board: Arduino. From there I understood that the fastest way to learn a technology is to build something with it, and that explaining it also helps those who are just starting out.",
    canale: (iscritti: string, visualizzazioni: string) => (
      <>
        That idea became <strong>Ingeimaks</strong>: a YouTube channel and a website where every topic goes through a
        real project, with schematic, code and video. Today the channel has {iscritti} subscribers and more than{" "}
        {visualizzazioni} views.
      </>
    ),
    prodotti:
      "I also test the products I use: development boards, 3D printers, measuring instruments. I put them to work in a project and report strengths and weaknesses as I find them, even when the content is sponsored.",
    obiettivo:
      "The goal is the same as on day one: a community of people who share the same passion and exchange ideas and projects.",
    argomentiTitolo: "What I cover",
    argomenti: [
      "Microcontrollers: ESP32, ESP8266, Arduino",
      "Raspberry Pi and mini servers",
      "IoT and home automation",
      "Artificial intelligence on embedded devices",
      "3D printing, lasers and lab tools",
    ],
    percorso: "Timeline",
    tappe: (video: number) => [
      { anno: "2016", testo: "I start the Ingeimaks YouTube channel and publish the first Arduino tutorials." },
      { anno: "2019", testo: "ESP32 and ESP8266 arrive, along with the series on the 3D printer built from scratch." },
      { anno: "Today", testo: `${video} videos published and a community across five platforms.` },
    ],
    seguimi: "Follow me",
    contatti: "Contact",
    contattiTesto: "For questions, reports or collaboration proposals, send me an email.",
    aziende: "For companies",
  },
};

export function metadati(lingua: Lingua): Metadata {
  const t = testi[lingua];
  return metaPagina(lingua, "chiSono", t.metaTitolo, t.metaDescrizione);
}

// Nel riquadro "Seguimi": i social del sito più GitHub e Patreon.
const profili = [
  ...social,
  { chiave: "github", label: "GitHub", url: "https://github.com/Ingeimaks" },
  { chiave: "patreon", label: "Patreon", url: "https://www.patreon.com/Ingeimaks" },
];

export default function ChiSono({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];

  return (
    <>
      <Testata etichetta={t.etichetta} titolo={t.titolo}>
        <p>{t.intro}</p>
      </Testata>

      <section className="section grid gap-12 md:grid-cols-[auto_1fr] md:gap-16">
        <div className="rifili mx-auto h-fit w-60 md:mx-0 md:w-72">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={file("/brand/giovanni.jpg")}
            alt="Giovanni Mannara"
            width={640}
            height={640}
            className="aspect-square w-full border border-ink object-cover"
          />
        </div>

        <div className="prosa max-w-2xl">
          <p>{t.inizi}</p>
          <p>
            {t.canale(
              formattaNumero(numeri.youtube.iscritti, lingua),
              formattaNumero(numeri.youtube.visualizzazioni, lingua),
            )}
          </p>
          <p>{t.prodotti}</p>
          <p>{t.obiettivo}</p>

          <h2>{t.argomentiTitolo}</h2>
          <ul>
            {t.argomenti.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-ink bg-paper-2">
        <div className="section">
          <p className="etichetta flex w-full border-t-2 border-ink pt-3">{t.percorso}</p>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {t.tappe(numeri.youtube.video).map((tappa) => (
              <li key={tappa.anno}>
                <p className="font-display text-4xl font-extrabold text-accent [font-stretch:125%]">{tappa.anno}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{tappa.testo}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="border border-ink bg-card p-7">
            <h2 className="text-2xl">{t.seguimi}</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {profili.map((s) => (
                <li key={s.chiave}>
                  <a href={s.url} rel="noopener" className="btn btn-ghost !py-2 text-sm">
                    {s.chiave === "youtube" && <IconaYoutube />}
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-ink bg-card p-7">
            <h2 className="text-2xl">{t.contatti}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.contattiTesto}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a href={`mailto:${sito.email}`} className="btn btn-coral !py-2 text-sm">
                <IconaMail />
                {sito.email}
              </a>
              <Link href={pagine.collaborazioni[lingua]} className="btn btn-ghost !py-2 text-sm">
                {t.aziende} <Freccia />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dati strutturati: dice ai motori di ricerca che questa è la pagina profilo dell'autore. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: riferimenti.persona,
          inLanguage: lingua,
        })}
      />
    </>
  );
}
