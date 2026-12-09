import type { Metadata } from "next";
import { IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { file, sito } from "@/lib/sito";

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
        <div>
          <p className="eyebrow">Come funziona la lista</p>
          <ol className="mt-6 space-y-6">
            {passi.map((p, i) => (
              <li key={p.titolo} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-sm text-primary">
                  {i + 1}
                </span>
                <div>
                  <h2 className="font-semibold">{p.titolo}</h2>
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

        {/* Telefono stilizzato: volutamente astratto, l'app non è ancora pubblica. */}
        <div className="justify-self-center" aria-hidden="true">
          <div className="relative h-[22rem] w-[11.25rem] rotate-3 rounded-[2rem] border-2 border-border-strong bg-background p-2.5 shadow-2xl shadow-black/60">
            <div className="absolute left-1/2 top-3 h-1.5 w-12 -translate-x-1/2 rounded-full bg-muted" />
            <div className="flex h-full flex-col items-center justify-center gap-5 rounded-[1.5rem] bg-gradient-to-b from-card to-background px-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file("/brand/logo.png")} alt="" width={64} height={64} className="h-16 w-16" />
              <div className="w-full space-y-2.5">
                <div className="h-1.5 w-full rounded-full bg-muted" />
                <div className="h-1.5 w-4/5 rounded-full bg-muted" />
                <div className="h-1.5 w-3/5 rounded-full bg-coral/60" />
              </div>
              <span className="rounded-full border border-coral/40 px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-coral">
                Beta · Feb 2027
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
