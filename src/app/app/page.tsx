import type { Metadata } from "next";
import { IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { sito } from "@/lib/sito";

export const metadata: Metadata = {
  title: "L'app di Ingeimaks per imparare l'elettronica",
  description:
    "Sto preparando un'app per imparare l'elettronica, dalle basi ai primi progetti. Beta prevista a febbraio 2027: entra in lista d'attesa.",
  alternates: { canonical: "/app/" },
};

// La lista d'attesa per ora passa da una email già compilata: nessun servizio esterno,
// nessun dato salvato dal sito. Quando serve un modulo vero basta cambiare questo link.
const oggetto = encodeURIComponent("Lista d'attesa app Ingeimaks");
const corpo = encodeURIComponent("Ciao Giovanni,\nvorrei entrare nella lista d'attesa della beta.\n");
const iscrizione = `mailto:${sito.email}?subject=${oggetto}&body=${corpo}`;

const passi = [
  { titolo: "Scrivi una email", testo: "Basta il pulsante qui sopra: oggetto e testo sono già compilati." },
  { titolo: "Ti rispondo io", testo: "Ti confermo l'iscrizione alla lista. Nessuna newsletter, nessuno spam." },
  { titolo: "Provi la beta per primo", testo: "A febbraio 2027 chi è in lista riceve l'accesso prima di tutti." },
];

export default function App() {
  return (
    <>
      <Testata etichetta="In arrivo · Beta a febbraio 2027" titolo="Un'app per imparare l'elettronica.">
        <p>
          Sto lavorando a un&apos;app che ti accompagna dalle basi ai primi progetti. I dettagli arriveranno più avanti:
          chi entra in lista d&apos;attesa li riceve per primo e prova la beta in anteprima.
        </p>
        <div className="mt-8 text-base">
          <a href={iscrizione} className="btn btn-coral">
            <IconaMail />
            Entra in lista d&apos;attesa
          </a>
        </div>
      </Testata>

      <section className="section grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0">
          <p className="etichetta flex w-full border-t-2 border-ink pt-3">Come funziona la lista</p>
          <ol className="mt-6 space-y-6">
            {passi.map((p, i) => (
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
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Il tuo indirizzo viene usato solo per avvisarti della beta. Puoi chiedere di essere tolto dalla lista in
            qualsiasi momento rispondendo alla stessa email.
          </p>
        </div>

        {/* Timbro "preliminare", come sulle schede tecniche dei prodotti non ancora usciti. */}
        <div className="max-w-full justify-self-center overflow-hidden px-4 py-8 text-accent" aria-hidden="true">
          <p className="timbro text-xl min-[420px]:text-3xl sm:text-4xl">
            Preliminare
            <span className="mt-1 block font-mono text-xs font-medium tracking-[0.2em] [font-stretch:100%]">Beta · 02.2027</span>
          </p>
        </div>
      </section>
    </>
  );
}
