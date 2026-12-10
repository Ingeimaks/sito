import type { Metadata } from "next";
import { IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { metaPagina } from "@/lib/seo";
import { sito, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    metaTitolo: "L'app di Ingeimaks per imparare l'elettronica",
    metaDescrizione:
      "Sto preparando un'app per imparare l'elettronica, dalle basi ai primi progetti. Beta prevista a febbraio 2027: entra in lista d'attesa.",
    etichetta: "In arrivo · Beta a febbraio 2027",
    titolo: "Un'app per imparare l'elettronica.",
    intro:
      "Sto lavorando a un'app che ti accompagna dalle basi ai primi progetti. I dettagli arriveranno più avanti: chi entra in lista d'attesa li riceve per primo e prova la beta in anteprima.",
    pulsante: "Entra in lista d'attesa",
    oggetto: "Lista d'attesa app Ingeimaks",
    corpo: "Ciao Giovanni,\nvorrei entrare nella lista d'attesa della beta.\n",
    listaTitolo: "Come funziona la lista",
    passi: [
      { titolo: "Scrivi una email", testo: "Basta il pulsante qui sopra: oggetto e testo sono già compilati." },
      { titolo: "Ti rispondo io", testo: "Ti confermo l'iscrizione alla lista. Nessuna newsletter, nessuno spam." },
      { titolo: "Provi la beta per primo", testo: "A febbraio 2027 chi è in lista riceve l'accesso prima di tutti." },
    ],
    nota: "Il tuo indirizzo viene usato solo per avvisarti della beta. Puoi chiedere di essere tolto dalla lista in qualsiasi momento rispondendo alla stessa email.",
    timbro: "Preliminare",
  },
  en: {
    metaTitolo: "The Ingeimaks app for learning electronics",
    metaDescrizione:
      "I am preparing an app for learning electronics, from the basics to your first projects. Beta planned for February 2027: join the waiting list.",
    etichetta: "Coming soon · Beta in February 2027",
    titolo: "An app for learning electronics.",
    intro:
      "I am working on an app that takes you from the basics to your first projects. Details will follow later: people on the waiting list receive them first and try the beta early.",
    pulsante: "Join the waiting list",
    oggetto: "Ingeimaks app waiting list",
    corpo: "Hi Giovanni,\nI would like to join the waiting list for the beta.\n",
    listaTitolo: "How the list works",
    passi: [
      { titolo: "Send an email", testo: "Just use the button above: subject and message are already filled in." },
      { titolo: "I reply personally", testo: "I confirm your place on the list. No newsletter, no spam." },
      { titolo: "You try the beta first", testo: "In February 2027 people on the list get access before everyone else." },
    ],
    nota: "Your address is used only to let you know about the beta. You can ask to be removed from the list at any time by replying to the same email.",
    timbro: "Preliminary",
  },
};

export function metadati(lingua: Lingua): Metadata {
  const t = testi[lingua];
  return metaPagina(lingua, "app", t.metaTitolo, t.metaDescrizione);
}

export default function App({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];

  // La lista d'attesa per ora passa da una email già compilata: nessun servizio esterno,
  // nessun dato salvato dal sito. Quando serve un modulo vero basta cambiare questo link.
  const iscrizione = `mailto:${sito.email}?subject=${encodeURIComponent(t.oggetto)}&body=${encodeURIComponent(t.corpo)}`;

  return (
    <>
      <Testata etichetta={t.etichetta} titolo={t.titolo}>
        <p>{t.intro}</p>
        <div className="mt-8 text-base">
          <a href={iscrizione} className="btn btn-coral">
            <IconaMail />
            {t.pulsante}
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
            <span className="mt-1 block font-mono text-xs font-medium tracking-[0.2em] [font-stretch:100%]">Beta · 02.2027</span>
          </p>
        </div>
      </section>
    </>
  );
}
