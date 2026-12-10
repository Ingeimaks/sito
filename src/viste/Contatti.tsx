import type { Metadata } from "next";
import Link from "next/link";
import { Freccia, IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { metaPagina } from "@/lib/seo";
import { pagine, sito, social, type Lingua } from "@/lib/sito";

const PATREON = "https://www.patreon.com/Ingeimaks";

const testi = {
  it: {
    metaTitolo: "Contatti",
    metaDescrizione: "Contatta Giovanni Mannara di Ingeimaks: email per collaborazioni con aziende e proposte di progetto, Patreon per ricevere supporto diretto.",
    etichetta: "Contatti",
    titolo: "Scrivimi.",
    intro: "L'email è dedicata alle collaborazioni e alle proposte di progetto. Per un aiuto sui tuoi lavori c'è Patreon.",
    collaborazione: {
      titolo: "Sei un'azienda o un brand",
      testo: "Formati, numeri e linea editoriale sono nella pagina dedicata e nel media kit. Poi scrivimi: rispondo di solito entro un paio di giorni.",
      label: "Vai a Collaborazioni",
    },
    aiuto: {
      titolo: "Vuoi una mano con il tuo progetto",
      testo: "Il supporto diretto lo riservo a chi sostiene il canale su Patreon: basta anche il primo livello. Lì rispondo alle domande e ti aiuto a far funzionare il circuito o il codice.",
      label: "Vai su Patreon",
    },
    progetto: {
      titolo: "Hai un progetto da affidarmi",
      testo: "Prototipi, dispositivi su misura e consulenze li seguo come incarichi professionali. Raccontami cosa ti serve e in che tempi: ti rispondo con una proposta.",
      oggetto: "Proposta di progetto",
      label: "Scrivi una email",
    },
    errore: {
      testo: "Hai trovato un link che non funziona o un passaggio poco chiaro?",
      oggetto: "Segnalazione sul sito",
      label: "Segnalalo qui",
    },
    social: "Oppure sui social",
  },
  en: {
    metaTitolo: "Contact",
    metaDescrizione: "Contact Giovanni Mannara of Ingeimaks: email for brand collaborations and project proposals, Patreon for direct support.",
    etichetta: "Contact",
    titolo: "Get in touch.",
    intro: "Email is for collaborations and project proposals. If you need help with your own build, Patreon is the place.",
    collaborazione: {
      titolo: "You are a company or a brand",
      testo: "Formats, figures and editorial policy are on the dedicated page and in the media kit. Then email me: I usually reply within a couple of days.",
      label: "Go to Collaborations",
    },
    aiuto: {
      titolo: "You want a hand with your project",
      testo: "Direct support is reserved for people who back the channel on Patreon: the first tier is enough. There I answer questions and help you get the circuit or the code working.",
      label: "Go to Patreon",
    },
    progetto: {
      titolo: "You have a project to commission",
      testo: "Prototypes, custom devices and consulting are handled as professional assignments. Tell me what you need and by when: I will reply with a proposal.",
      oggetto: "Project proposal",
      label: "Send an email",
    },
    errore: {
      testo: "Found a broken link or an unclear step?",
      oggetto: "Website report",
      label: "Report it here",
    },
    social: "Or on social media",
  },
};

export function metadati(lingua: Lingua): Metadata {
  const t = testi[lingua];
  return metaPagina(lingua, "contatti", t.metaTitolo, t.metaDescrizione);
}

type Motivo = { titolo: string; testo: string; link: { href: string; label: string; interno?: boolean } };

export default function Contatti({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];

  const motivi: Motivo[] = [
    {
      titolo: t.collaborazione.titolo,
      testo: t.collaborazione.testo,
      link: { href: pagine.collaborazioni[lingua], label: t.collaborazione.label, interno: true },
    },
    {
      titolo: t.aiuto.titolo,
      testo: t.aiuto.testo,
      link: { href: PATREON, label: t.aiuto.label },
    },
    {
      titolo: t.progetto.titolo,
      testo: t.progetto.testo,
      link: { href: `mailto:${sito.email}?subject=${encodeURIComponent(t.progetto.oggetto)}`, label: t.progetto.label },
    },
  ];

  return (
    <>
      <Testata etichetta={t.etichetta} titolo={t.titolo}>
        <p>{t.intro}</p>
        <div className="mt-8 text-base">
          <a href={`mailto:${sito.email}`} className="btn btn-coral">
            <IconaMail />
            {sito.email}
          </a>
        </div>
      </Testata>

      <section className="section">
        <div className="grid gap-4 md:grid-cols-3">
          {motivi.map((m) => (
            <div key={m.titolo} className="flex flex-col border border-ink bg-card p-6">
              <h2 className="text-xl leading-snug">{m.titolo}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.testo}</p>
              {m.link.interno ? (
                <Link href={m.link.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs uppercase tracking-[0.12em] underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                  {m.link.label} <Freccia />
                </Link>
              ) : (
                <a href={m.link.href} rel="noopener" className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs uppercase tracking-[0.12em] underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                  {m.link.label} <Freccia />
                </a>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          {t.errore.testo}{" "}
          <a href={`mailto:${sito.email}?subject=${encodeURIComponent(t.errore.oggetto)}`} className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
            {t.errore.label}
          </a>
          .
        </p>

        <h2 className="titolo mt-14 border-t-2 border-ink pt-5 text-2xl sm:text-3xl">{t.social}</h2>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {social.map((s) => (
            <li key={s.chiave}>
              <a href={s.url} rel="noopener" className="btn btn-ghost !py-2 text-sm">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
