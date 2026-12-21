import Script from "next/script";
import { adsense, analytics } from "@/lib/sito";

// Statistiche (Google Analytics 4) e riquadro del consenso di Google.
// Tutto resta spento finché non vengono accesi gli interruttori in src/lib/sito.ts,
// cioè solo nella pubblicazione sul dominio vero.
//
// Come funziona il consenso:
//  1. all'apertura della pagina statistiche e pubblicità partono "negate";
//  2. il riquadro di Google (configurato in AdSense > Privacy e messaggi) chiede il consenso;
//  3. se il visitatore accetta, Google aggiorna da solo i permessi della pubblicità;
//  4. quelli delle statistiche li aggiorna lo script "consenso-statistiche" qui sotto: il riquadro di Google
//     non lo fa da solo, e senza questo passaggio Analytics non registra nessuna visita;
//  5. fuori dall'Europa il riquadro non compare e il consenso non è richiesto: lì i permessi vengono accesi.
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

      {/* Collega la scelta fatta nel riquadro di Google (standard TCF) al consenso delle statistiche. */}
      {editore && (
        <Script id="consenso-statistiche" strategy="afterInteractive">
          {`(function(){var prove=0;function collega(){if(typeof window.__tcfapi!=="function"){if(prove++<40)setTimeout(collega,250);return;}window.__tcfapi("addEventListener",2,function(d,ok){if(!ok||!d)return;if(d.gdprApplies===false){gtag("consent","update",{ad_storage:"granted",ad_user_data:"granted",ad_personalization:"granted",analytics_storage:"granted"});return;}if(d.eventStatus!=="tcloaded"&&d.eventStatus!=="useractioncomplete")return;var si=!!(d.purpose&&d.purpose.consents&&d.purpose.consents[1])&&!!(d.vendor&&d.vendor.consents&&d.vendor.consents[755]);gtag("consent","update",{analytics_storage:si?"granted":"denied"});});}collega();})();`}
        </Script>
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
