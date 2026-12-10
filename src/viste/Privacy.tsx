import type { Metadata } from "next";
import { Fragment } from "react";
import { Testata } from "@/components/Testata";
import { metaPagina } from "@/lib/seo";
import { formattaData, sito, type Lingua } from "@/lib/sito";

// Aggiornare questa data quando cambia il testo.
const aggiornata = "2026-12-09";

// Link usati dentro i paragrafi dell'informativa.
const email = <a href={`mailto:${sito.email}`}>{sito.email}</a>;
const GOOGLE_PARTNER = "https://policies.google.com/technologies/partner-sites";

const testi = {
  it: {
    metaTitolo: "Privacy e cookie",
    metaDescrizione: "Informativa su privacy e cookie del sito ingeimaks.it: quali dati vengono trattati, da chi e come gestire il consenso.",
    etichetta: "Informativa",
    titolo: "Privacy e cookie",
    aggiornamento: "Ultimo aggiornamento:",
    sezioni: [
      {
        titolo: "Chi tratta i dati",
        testo: (
          <>
            Il titolare del trattamento è Giovanni Mannara (Ingeimaks). Per qualsiasi richiesta sui tuoi dati puoi
            scrivere a {email}.
          </>
        ),
      },
      {
        titolo: "Cosa fa questo sito",
        testo:
          "Il sito è composto da pagine statiche: non ha aree riservate, non ha commenti e non richiede registrazione. Non salva dati personali su propri database.",
      },
      {
        titolo: "Statistiche di visita",
        testo:
          "Per capire quali pagine vengono lette uso Google Analytics 4. Lo strumento raccoglie dati aggregati sulla navigazione (pagine visitate, provenienza, tipo di dispositivo). I cookie di statistica vengono attivati solo se dai il consenso nel riquadro che compare alla prima visita.",
      },
      {
        titolo: "Pubblicità",
        testo: (
          <>
            Negli articoli possono comparire annunci di Google AdSense. Google e i suoi partner possono usare cookie
            per mostrare annunci personalizzati in base alle visite a questo e ad altri siti. Gli annunci personalizzati
            vengono attivati solo con il tuo consenso: senza consenso vedi annunci non personalizzati. Puoi approfondire
            su{" "}
            <a href={GOOGLE_PARTNER} target="_blank" rel="noopener">
              come Google utilizza i dati dei siti partner
            </a>
            .
          </>
        ),
      },
      {
        titolo: "Gestire il consenso",
        testo:
          "Alla prima visita un riquadro di Google ti chiede se accettare o rifiutare cookie di statistica e pubblicità. Puoi cambiare idea in qualsiasi momento dal link per la gestione delle preferenze che trovi in fondo alle pagine con annunci, oppure cancellando i cookie del sito dal browser.",
      },
      {
        titolo: "Video di YouTube",
        testo:
          "Le miniature dei video sono immagini caricate dai server di YouTube. Il player viene caricato solo quando fai clic su un video, dal dominio youtube-nocookie.com. Da quel momento vale anche l'informativa di YouTube (Google).",
      },
      {
        titolo: "Email e Voltvale",
        testo:
          "Se mi scrivi, uso il tuo indirizzo e il contenuto del messaggio solo per risponderti. Se in passato hai chiesto da questo sito di entrare nella lista d'attesa dell'app, conservo il tuo indirizzo solo per avvisarti dell'apertura del test; puoi chiedere di essere cancellato in qualsiasi momento rispondendo alla stessa email. Il gioco Voltvale ha un sito suo, voltvale.app, con una propria informativa sulla privacy.",
      },
      {
        titolo: "Dove si trovano i file del sito",
        testo:
          "Le pagine sono ospitate su GitHub Pages (GitHub, Inc.), che per motivi tecnici e di sicurezza registra l'indirizzo IP di chi visita il sito.",
      },
      {
        titolo: "Link esterni e affiliazioni",
        testo:
          "Alcuni articoli contengono link a negozi online: se acquisti da quei link posso ricevere una commissione, senza costi aggiuntivi per te. I file scaricabili sono ospitati su servizi esterni (ad esempio MediaFire o Patreon), ognuno con la propria informativa.",
      },
      {
        titolo: "I tuoi diritti",
        testo: (
          <>
            Puoi chiedere in ogni momento di accedere ai tuoi dati, correggerli o farli cancellare scrivendo a {email}.
            Hai anche il diritto di presentare un reclamo al Garante per la protezione dei dati personali.
          </>
        ),
      },
    ],
  },
  en: {
    metaTitolo: "Privacy and cookies",
    metaDescrizione: "Privacy and cookie notice for the ingeimaks.it website: which data is processed, by whom, and how to manage consent.",
    etichetta: "Notice",
    titolo: "Privacy and cookies",
    aggiornamento: "Last updated:",
    sezioni: [
      {
        titolo: "Who processes the data",
        testo: (
          <>
            The data controller is Giovanni Mannara (Ingeimaks). For any request about your data you can write to{" "}
            {email}.
          </>
        ),
      },
      {
        titolo: "What this site does",
        testo:
          "The site is made of static pages: it has no restricted areas, no comments and requires no registration. It does not store personal data in databases of its own.",
      },
      {
        titolo: "Visit statistics",
        testo:
          "To understand which pages are read I use Google Analytics 4. The tool collects aggregate browsing data (pages visited, referral source, device type). Statistics cookies are activated only if you give consent in the banner shown on your first visit.",
      },
      {
        titolo: "Advertising",
        testo: (
          <>
            Articles may show Google AdSense ads. Google and its partners may use cookies to show personalised ads
            based on visits to this and other sites. Personalised ads are activated only with your consent: without
            consent you see non-personalised ads. You can read more about{" "}
            <a href={GOOGLE_PARTNER} target="_blank" rel="noopener">
              how Google uses data from partner sites
            </a>
            .
          </>
        ),
      },
      {
        titolo: "Managing consent",
        testo:
          "On your first visit a Google banner asks whether you accept or reject statistics and advertising cookies. You can change your mind at any time through the preferences link at the bottom of pages with ads, or by deleting the site's cookies from your browser.",
      },
      {
        titolo: "YouTube videos",
        testo:
          "Video thumbnails are images loaded from YouTube's servers. The player is loaded only when you click on a video, from the youtube-nocookie.com domain. From that moment the YouTube (Google) privacy policy also applies.",
      },
      {
        titolo: "Email and Voltvale",
        testo:
          "If you write to me, I use your address and the content of your message only to reply. If you previously asked through this site to join the app waiting list, I keep your address only to let you know when the test opens; you can ask to be removed at any time by replying to the same email. The Voltvale game has its own website, voltvale.app, with its own privacy policy.",
      },
      {
        titolo: "Where the site's files are hosted",
        testo:
          "The pages are hosted on GitHub Pages (GitHub, Inc.), which logs the IP address of visitors for technical and security reasons.",
      },
      {
        titolo: "External links and affiliate links",
        testo:
          "Some articles contain links to online shops: if you buy through those links I may receive a commission, at no extra cost to you. Downloadable files are hosted on external services (for example MediaFire or Patreon), each with its own privacy policy.",
      },
      {
        titolo: "Your rights",
        testo: (
          <>
            You can ask at any time to access your data, correct it or have it deleted by writing to {email}. You also
            have the right to lodge a complaint with the Italian Data Protection Authority (Garante per la protezione
            dei dati personali).
          </>
        ),
      },
    ],
  },
};

export function metadati(lingua: Lingua): Metadata {
  const t = testi[lingua];
  return metaPagina(lingua, "privacy", t.metaTitolo, t.metaDescrizione);
}

export default function Privacy({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];

  return (
    <>
      <Testata etichetta={t.etichetta} titolo={t.titolo}>
        <p>
          {t.aggiornamento} {formattaData(aggiornata, lingua)}.
        </p>
      </Testata>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="prosa">
          {t.sezioni.map((s) => (
            <Fragment key={s.titolo}>
              <h2>{s.titolo}</h2>
              <p>{s.testo}</p>
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
