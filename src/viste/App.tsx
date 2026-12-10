import type { Metadata } from "next";
import { Freccia } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { metaPagina } from "@/lib/seo";
import type { Lingua } from "@/lib/sito";

// Voltvale ha un sito suo: questa pagina lo presenta e manda lì chi vuole provarlo.
const VOLTVALE = { it: "https://voltvale.app", en: "https://voltvale.app/en" };

const testi = {
  it: {
    metaTitolo: "Voltvale, il gioco per imparare l'elettronica e Arduino",
    metaDescrizione:
      "Voltvale è il gioco per Android che sto costruendo per imparare l'elettronica da zero: circuiti da toccare, legge di Ohm e un corso Arduino in 15 lezioni brevi.",
    etichetta: "In arrivo · Gioco per Android",
    titolo: "Voltvale: l'elettronica si impara giocando.",
    intro:
      "Voltvale è il gioco che sto costruendo per chi parte da zero. Lezioni brevi di elettronica e Arduino dentro un villaggio costruito sopra una scheda elettronica: si comincia accendendo un LED, la teoria arriva quando serve.",
    pulsante: "Vai a voltvale.app",
    listaTitolo: "Cosa c'è dentro",
    passi: [
      { titolo: "Circuiti che rispondono", testo: "Apri, chiudi, cambi i valori: il circuito reagisce subito e te ne accorgi dal LED." },
      { titolo: "5 laboratori, 15 lezioni", testo: "Dal primo circuito alla legge di Ohm, fino a un corso Arduino per principianti. La lezione iniziale dura circa due minuti." },
      { titolo: "Il tuo primo programma", testo: "Completi Blink pezzo per pezzo, con codice vero: setup, loop, digitalWrite, delay." },
    ],
    nota: "Il test su Android sta per partire. Per entrare usa il pulsante «Diventa tester» su voltvale.app: lì trovi anche una prova da fare subito nel browser.",
    timbro: "Preliminare",
    timbroSotto: "Android · Test in arrivo",
  },
  en: {
    metaTitolo: "Voltvale, the game for learning electronics and Arduino",
    metaDescrizione:
      "Voltvale is the Android game I am building for learning electronics from scratch: circuits you can touch, Ohm's law and an Arduino course in 15 short lessons.",
    etichetta: "Coming soon · Android game",
    titolo: "Voltvale: learn electronics by playing.",
    intro:
      "Voltvale is the game I am building for people starting from zero. Short lessons on electronics and Arduino inside a village built on top of a circuit board: you start by lighting an LED, and the theory comes when you need it.",
    pulsante: "Go to voltvale.app",
    listaTitolo: "What is inside",
    passi: [
      { titolo: "Circuits that respond", testo: "Open, close, change the values: the circuit reacts straight away and the LED shows it." },
      { titolo: "5 labs, 15 lessons", testo: "From the first circuit to Ohm's law, up to an Arduino course for beginners. The first lesson takes about two minutes." },
      { titolo: "Your first program", testo: "You complete Blink piece by piece, with real code: setup, loop, digitalWrite, delay." },
    ],
    nota: "The Android test is about to start. To join, use the tester button on voltvale.app: there is also a demo you can try right away in the browser.",
    timbro: "Preliminary",
    timbroSotto: "Android · Test coming",
  },
};

export function metadati(lingua: Lingua): Metadata {
  const t = testi[lingua];
  return metaPagina(lingua, "app", t.metaTitolo, t.metaDescrizione);
}

export default function App({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];

  return (
    <>
      <Testata etichetta={t.etichetta} titolo={t.titolo}>
        <p>{t.intro}</p>
        <div className="mt-8 text-base">
          <a href={VOLTVALE[lingua]} rel="noopener" className="btn btn-coral">
            {t.pulsante}
            <Freccia />
          </a>
        </div>
      </Testata>

      <section className="section grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0">
          <p className="etichetta flex w-full border-t-2 border-ink pt-3">{t.listaTitolo}</p>
          <ol className="mt-6 space-y-6">
            {t.passi.map((p, i) => (
              <li key={p.titolo} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border-[1.5px] border-ink font-mono text-sm">
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-lg">{p.titolo}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.testo}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">{t.nota}</p>
        </div>

        {/* Timbro "preliminare", come sulle schede tecniche dei prodotti non ancora usciti. */}
        <div className="max-w-full justify-self-center overflow-hidden px-4 py-8 text-accent" aria-hidden="true">
          <p className="timbro text-xl min-[420px]:text-3xl sm:text-4xl">
            {t.timbro}
            <span className="mt-1 block font-mono text-xs font-medium tracking-[0.2em] [font-stretch:100%]">{t.timbroSotto}</span>
          </p>
        </div>
      </section>
    </>
  );
}
