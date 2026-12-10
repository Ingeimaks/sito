import type { Metadata } from "next";
import Link from "next/link";
import { Freccia, IconaMail } from "@/components/Icone";
import { Testata } from "@/components/Testata";
import { sito, social } from "@/lib/sito";

export const metadata: Metadata = {
  title: "Contatti",
  description: "Contatta Giovanni Mannara di Ingeimaks: email per domande sui progetti, segnalazioni e proposte di collaborazione.",
  alternates: { canonical: "/contattami/" },
};

const motivi = [
  {
    titolo: "Hai una domanda su un progetto",
    testo: "Scrivimi indicando l'articolo o il video: rispondo appena posso. Per le domande veloci funzionano bene anche i commenti su YouTube.",
    link: { href: `mailto:${sito.email}?subject=${encodeURIComponent("Domanda su un progetto")}`, label: "Scrivi una email" },
  },
  {
    titolo: "Vuoi proporre una collaborazione",
    testo: "Formati, numeri e linea editoriale sono nella pagina dedicata alle aziende e nel media kit.",
    link: { href: "/collaborazioni/", label: "Vai a Collaborazioni", interno: true },
  },
  {
    titolo: "Hai trovato un errore nel sito",
    testo: "Un link che non funziona o un passaggio poco chiaro: segnalamelo, lo sistemo volentieri.",
    link: { href: `mailto:${sito.email}?subject=${encodeURIComponent("Segnalazione sul sito")}`, label: "Segnala un problema" },
  },
];

export default function Contatti() {
  return (
    <>
      <Testata etichetta="Contatti" titolo="Scrivimi.">
        <p>Il modo più diretto è l&apos;email. Di solito rispondo entro un paio di giorni.</p>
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

        <h2 className="titolo mt-14 border-t-2 border-ink pt-5 text-2xl sm:text-3xl">Oppure sui social</h2>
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
