import Script from "next/script";
import { adsense, analytics } from "@/lib/sito";

// Statistiche (Google Analytics 4) e riquadro del consenso di Google.
// Tutto resta spento finché non vengono accesi gli interruttori in src/lib/sito.ts,
// cioè solo nella pubblicazione sul dominio vero.
//
// Come funziona il consenso:
//  1. all'apertura della pagina statistiche e pubblicità partono "negate";
//  2. il riquadro di Google (configurato in AdSense > Privacy e messaggi) chiede il consenso;
//  3. se il visitatore accetta, Google aggiorna da solo i permessi.
export function Misure() {
  if (!analytics && !adsense) return null;
  const editore = adsense?.replace("ca-", "");

  return (
    <>
      {/* Script semplice (non next/script): deve girare prima di tutti gli altri. */}
      <script
        id="consenso-predefinito"
        dangerouslySetInnerHTML={{
          __html:
            "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
            "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});",
        }}
      />

      {editore && (
        <>
          <Script id="consenso-google" async strategy="afterInteractive" src={`https://fundingchoicesmessages.google.com/i/${editore}?ers=1`} />
          <Script id="consenso-google-presente" strategy="afterInteractive">
            {`(function(){function segnala(){if(!window.frames['googlefcPresent']){if(document.body){var f=document.createElement('iframe');f.style='width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;';f.style.display='none';f.name='googlefcPresent';document.body.appendChild(f);}else{setTimeout(segnala,0);}}}segnala();})();`}
          </Script>
        </>
      )}

      {analytics && (
        <>
          <Script id="analytics" async strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${analytics}`} />
          <Script id="analytics-avvio" strategy="afterInteractive">
            {`gtag('js', new Date());
gtag('config', '${analytics}');`}
          </Script>
        </>
      )}
    </>
  );
}
