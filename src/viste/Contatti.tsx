import type { Metadata } from "next";
import Link from "next/link";
import { Freccia, IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { metaPagina } from "@/lib/seo";
import { pagine, sito, social, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    metaTitolo: "Contatti",
    metaDescrizione: "Contatta Giovanni Mannara di Ingeimaks: email per domande sui progetti, segnalazioni e proposte di collaborazione.",
    etichetta: "Contatti",
    titolo: "Scrivimi.",
    intro: "Il modo più diretto è l'email. Di solito rispondo entro un paio di giorni.",
    domanda: {
      titolo: "Hai una domanda su un progetto",
      testo: "Scrivimi indicando l'articolo o il video: rispondo appena posso. Per le domande veloci funzionano bene anche i commenti su YouTube.",
      oggetto: "Domanda su un progetto",
      label: "Scrivi una email",
    },
    collaborazione: {
      titolo: "Vuoi proporre una collaborazione",
      testo: "Formati, numeri e linea editoriale sono nella pagina dedicata alle aziende e nel media kit.",
      label: "Vai a Collaborazioni",
    },
    errore: {
      titolo: "Hai trovato un errore nel sito",
      testo: "Un link che non funziona o un passaggio poco chiaro: segnalamelo, lo sistemo volentieri.",
      oggetto: "Segnalazione sul sito",
      label: "Segnala un problema",
    },
    social: "Oppure sui social",
  },
  en: {
    metaTitolo: "Contact",
    metaDescrizione: "Contact Giovanni Mannara of Ingeimaks: email for questions about projects, reports and collaboration proposals.",
    etichetta: "Contact",
    titolo: "Get in touch.",
    intro: "Email is the most direct way. I usually reply within a couple of days.",
    domanda: {
      titolo: "You have a question about a project",
      testo: "Email me and mention the article or video: I will reply as soon as I can. For quick questions, YouTube comments work well too.",
      oggetto: "Question about a project",
      label: "Send an email",
    },
    collaborazione: {
      titolo: "You want to propose a collaboration",
      testo: "Formats, figures and editorial policy are on the page for companies and in the media kit.",
      label: "Go to Collaborations",
    },
    errore: {
      titolo: "You found an error on the site",
      testo: "A broken link or an unclear step: let me know and I will gladly fix it.",
      oggetto: "Website report",
      label: "Report a problem",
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
      titolo: t.domanda.titolo,
      testo: t.domanda.testo,
      link: { href: `mailto:${sito.email}?subject=${encodeURIComponent(t.domanda.oggetto)}`, label: t.domanda.label },
    },
    {
      titolo: t.collaborazione.titolo,
      testo: t.collaborazione.testo,
      link: { href: pagine.collaborazioni[lingua], label: t.collaborazione.label, interno: true },
    },
    {
      titolo: t.errore.titolo,
      testo: t.errore.testo,
      link: { href: `mailto:${sito.email}?subject=${encodeURIComponent(t.errore.oggetto)}`, label: t.errore.label },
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
                <a href={m.link.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs uppercase tracking-[0.12em] underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                  {m.link.label} <Freccia />
                </a>
              )}
            </div>
          ))}
        </div>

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
