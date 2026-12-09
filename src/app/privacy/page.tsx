import type { Metadata } from "next";
import { Testata } from "@/components/Testata";
import { formattaData, sito } from "@/lib/sito";

export const metadata: Metadata = {
  title: "Privacy e cookie",
  description: "Informativa su privacy e cookie del sito ingeimaks.it: quali dati vengono trattati, da chi e come gestire il consenso.",
  alternates: { canonical: "/privacy/" },
};

// Aggiornare questa data quando cambia il testo.
const aggiornata = "2026-12-09";

export default function Privacy() {
  return (
    <>
      <Testata etichetta="Informativa" titolo="Privacy e cookie">
        <p>Ultimo aggiornamento: {formattaData(aggiornata)}.</p>
      </Testata>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="prosa">
          <h2>Chi tratta i dati</h2>
          <p>
            Il titolare del trattamento è Giovanni Mannara (Ingeimaks). Per qualsiasi richiesta sui tuoi dati puoi
            scrivere a <a href={`mailto:${sito.email}`}>{sito.email}</a>.
          </p>

          <h2>Cosa fa questo sito</h2>
          <p>
            Il sito è composto da pagine statiche: non ha aree riservate, non ha commenti e non richiede registrazione.
            Non salva dati personali su propri database.
          </p>

          <h2>Statistiche di visita</h2>
          <p>
            Per capire quali pagine vengono lette uso Google Analytics 4. Lo strumento raccoglie dati aggregati sulla
            navigazione (pagine visitate, provenienza, tipo di dispositivo). I cookie di statistica vengono attivati
            solo se dai il consenso nel riquadro che compare alla prima visita.
          </p>

          <h2>Pubblicità</h2>
          <p>
            Negli articoli possono comparire annunci di Google AdSense. Google e i suoi partner possono usare cookie
            per mostrare annunci personalizzati in base alle visite a questo e ad altri siti. Gli annunci personalizzati
            vengono attivati solo con il tuo consenso: senza consenso vedi annunci non personalizzati. Puoi approfondire
            su{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">
              come Google utilizza i dati dei siti partner
            </a>
            .
          </p>

          <h2>Gestire il consenso</h2>
          <p>
            Alla prima visita un riquadro di Google ti chiede se accettare o rifiutare cookie di statistica e
            pubblicità. Puoi cambiare idea in qualsiasi momento dal link per la gestione delle preferenze che trovi in
            fondo alle pagine con annunci, oppure cancellando i cookie del sito dal browser.
          </p>

          <h2>Video di YouTube</h2>
          <p>
            Le miniature dei video sono immagini caricate dai server di YouTube. Il player viene caricato solo quando
            fai clic su un video, dal dominio youtube-nocookie.com. Da quel momento vale anche l&apos;informativa di
            YouTube (Google).
          </p>

          <h2>Email e lista d&apos;attesa dell&apos;app</h2>
          <p>
            Se mi scrivi, uso il tuo indirizzo e il contenuto del messaggio solo per risponderti. Se chiedi di entrare
            nella lista d&apos;attesa dell&apos;app, conservo il tuo indirizzo solo per avvisarti dell&apos;apertura
            della beta; puoi chiedere di essere cancellato in qualsiasi momento rispondendo alla stessa email.
          </p>

          <h2>Dove si trovano i file del sito</h2>
          <p>
            Le pagine sono ospitate su GitHub Pages (GitHub, Inc.), che per motivi tecnici e di sicurezza registra
            l&apos;indirizzo IP di chi visita il sito.
          </p>

          <h2>Link esterni e affiliazioni</h2>
          <p>
            Alcuni articoli contengono link a negozi online: se acquisti da quei link posso ricevere una commissione,
            senza costi aggiuntivi per te. I file scaricabili sono ospitati su servizi esterni (ad esempio MediaFire o
            Patreon), ognuno con la propria informativa.
          </p>

          <h2>I tuoi diritti</h2>
          <p>
            Puoi chiedere in ogni momento di accedere ai tuoi dati, correggerli o farli cancellare scrivendo a{" "}
            <a href={`mailto:${sito.email}`}>{sito.email}</a>. Hai anche il diritto di presentare un reclamo al Garante
            per la protezione dei dati personali.
          </p>
        </div>
      </section>
    </>
  );
}
