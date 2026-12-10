# Passaggio del dominio ingeimaks.it al nuovo sito

Stato: **proposta da approvare**. Finché non dai l'ok, DNS, hosting Aruba e WordPress restano come sono e il sito vecchio resta online.

## In breve

- Il nuovo sito sta su GitHub Pages (gratis). Dominio e posta restano su Aruba.
- Su Aruba si cambiano **solo 4 record**: quelli che dicono dove sta il sito. I record della posta sono bloccati da Aruba e non si possono nemmeno toccare per sbaglio.
- Il passaggio si può annullare in pochi minuti rimettendo i valori di oggi (sono scritti qui sotto).
- Tempo richiesto: circa 30 minuti di lavoro, poi fino a un'ora perché il cambio arrivi a tutti.

## Cosa c'è oggi su Aruba (letto dal pannello il 10 dicembre 2026, senza modificare nulla)

| Servizio | Cosa include | Scadenza | Rinnovo automatico |
|---|---|---|---|
| `ingeimaks.it` — Hosting Easy Linux | dominio, spazio web (0,99 GB usati), PHP, caselle email | 22/05/2027 | attivo |
| Database MySQL `Sql1219696` (1 GB) + Backup | il database di WordPress, legato a `ingeimaks.it` | 22/05/2027 | da verificare al rinnovo |
| Database MySQL `Sql1451285` (1 GB) | non è legato a nessun dominio: **da capire a cosa serve** | 29/06/2027 | da verificare al rinnovo |
| PEC | posta certificata, servizio separato | non letta | non toccare |

La posta `@ingeimaks.it` fa parte del piano Hosting Easy Linux (si gestisce dall'utente `postmaster@ingeimaks.it`).

## Record DNS: quali si toccano e quali no

Su 47 record, quelli da cambiare sono 4:

| Record | Valore attuale | Nuovo valore |
|---|---|---|
| A `@` | `89.46.107.242` | quattro record A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA `@` | `2a00:6d40:4:1::c260:242` | eliminare (oppure `2606:50c0:8000::153`) |
| A `www` | `89.46.107.242` | eliminare e creare un CNAME `www` verso `ingeimaks.github.io.` |
| AAAA `www` | `2a00:6d40:4:1::c260:242` | eliminare |

Da **non** toccare: tutti i record `mail`, `mx`, `pop3`, `smtp`, `webmail`, `imap` (bloccati da Aruba), `autoconfig`, `_autodiscover`, `ftp`, i tre record TXT (`v=spf1...`, `google-site-verification=...`, `_dmarc`) e i name server.

Se resta il vecchio AAAA, chi naviga in IPv6 continua a vedere il sito vecchio: va tolto.

## Prima del passaggio (nessun effetto sul sito online)

1. **Backup di WordPress**. Dal pannello Aruba: Sicurezza → Backup Hosting, oppure File Manager per scaricare i file; Database → phpMyAdmin → Esporta. In WordPress: Strumenti → Esporta → Tutti i contenuti. Conserva tutto sul computer.
2. **Esporta i DNS attuali**: nel pannello "Gestione DNS" c'è il pulsante **Esporta**. È la fotografia per tornare indietro.
3. **Search Console**: esporta Rendimento → Pagine (16 mesi) e il rapporto Link. Se uno dei 14 articoli non migrati ha clic o link esterni, lo migriamo prima del passaggio.
4. **AdSense: messaggio di consenso**. In AdSense → Privacy e messaggi → Regolamenti europei, crea e pubblica il messaggio per `ingeimaks.it`. Senza questo, in Europa gli annunci personalizzati non partono.
5. **Approva l'anteprima** pagina per pagina, in italiano e in inglese, da computer e da telefono.

## Il passaggio (in un momento di poco traffico, ad esempio la sera)

1. **GitHub, verifica del dominio** (consigliata). Nel tuo profilo GitHub: Settings → Pages → Add a domain → `ingeimaks.it`. GitHub ti dà un record TXT da aggiungere su Aruba. È un record in più, non modifica nulla di esistente.
2. **GitHub, accendi il sito vero**. Nel repository `Ingeimaks/sito`: Settings → Secrets and variables → Actions → Variables → nuova variabile `DOMINIO_ATTIVO` con valore `si`. Poi Actions → "Pubblica il sito" → Run workflow. Da questo momento l'anteprima su `github.io` non si vede più bene: è normale.
3. **GitHub, imposta il dominio**. Nel repository: Settings → Pages → Custom domain → `www.ingeimaks.it` → Save.
4. **Aruba, cambia i 4 record** della tabella sopra (Pannello di controllo → Dominio → Gestione DNS e Name Server).
5. **Aspetta e controlla**. Dopo 15–60 minuti apri `https://www.ingeimaks.it` in una finestra anonima. Su GitHub, in Settings → Pages, quando compare la spunta verde attiva **Enforce HTTPS**. Finché il certificato non è pronto (di solito pochi minuti, al massimo 24 ore) il browser può mostrare un avviso di sicurezza.
6. **Prova la posta**: manda una email a `info@ingeimaks.it` da un altro indirizzo e rispondi.

## Subito dopo

1. **Search Console**: controlla che la proprietà sia ancora verificata (il sito nuovo ha lo stesso codice di verifica del vecchio). Togli le vecchie sitemap di WordPress e invia `https://www.ingeimaks.it/sitemap.xml`. Con "Controllo URL" chiedi l'indicizzazione di home, `/progetti/`, le 6 categorie e i 10 articoli con più clic.
2. **Bing Webmaster Tools**: importa il sito da Search Console e invia la sitemap.
3. **AdSense**: verifica che `https://www.ingeimaks.it/ads.txt` risulti "Autorizzato" e che gli annunci compaiano negli articoli. Se non vuoi annunci su home, Collaborazioni e App, escludi quelle pagine in AdSense → Annunci → Esclusioni di pagina.
4. **Analytics**: apri il sito e controlla che la visita compaia in "Tempo reale".
5. **YouTube**: in YouTube Studio associa `www.ingeimaks.it` al canale e mettilo tra i link del canale; nella descrizione di ogni video metti il link all'articolo corrispondente.
6. Per quattro settimane guarda in Search Console il rapporto Pagine (404, "Scansionata ma non indicizzata") e i clic per pagina. Un 404 con traffico si recupera dal backup di WordPress.

## Come tornare indietro

Su Aruba rimetti i valori attuali della tabella (A `89.46.107.242`, AAAA `2a00:6d40:4:1::c260:242`, per `@` e per `www`) e togli il CNAME; oppure usa "Ripristina" nel pannello DNS. Il sito WordPress torna visibile entro un'ora circa. Per questo **WordPress non va cancellato** finché il nuovo sito non è stabile.

## Aruba: cosa non rinnovare a maggio 2027

Obiettivo: tenere solo dominio ed email.

1. **Non disattivare il rinnovo automatico di "Hosting Easy Linux" e basta.** Dominio ed email sono dentro quel piano: se scade senza un sostituto, il 22/05/2027 si perdono anche loro.
2. **Cambio di piano a "Dominio con Email"**. Nel pannello (Gestisci → modifica servizio) il passaggio in autonomia è previsto solo verso piani superiori; "Passare a Dominio con Email" è nell'elenco "Modifica servizio tramite assistenza". Va quindi aperta una richiesta all'assistenza Aruba, chiedendo che il cambio valga dal rinnovo del 22/05/2027 e quanto costa. Testo suggerito:

   > Buongiorno, per il dominio ingeimaks.it (Hosting Easy Linux, scadenza 22/05/2027) vorrei passare al servizio "Dominio con Email" a partire dal prossimo rinnovo, mantenendo le caselle email esistenti. Potete indicarmi costo, tempi e se le caselle e i messaggi restano invariati? Chiedo anche di non rinnovare i database MySQL Sql1219696 (con Backup) e Sql1451285. Grazie.

   Da chiedere esplicitamente: che le caselle e i messaggi non vengano azzerati nel cambio, e quando sparisce lo spazio web (così WordPress resta disponibile fino a quel momento per tornare indietro).
3. **Database**. `Sql1219696` e il suo Backup servono solo a WordPress: dopo il passaggio non servono più. `Sql1451285` non è legato al dominio: prima di non rinnovarlo va capito se lo usa qualcos'altro (un'app, un altro progetto).
4. **PEC**: è un servizio separato dal sito, resta com'è.
5. **Sicurezza dell'account**: la verifica in 2 passaggi di Aruba risulta non attiva. Conviene attivarla, soprattutto ora che il pannello controlla i DNS del sito.

## Cosa cambia per Google

**Restano identici** (stesso indirizzo, stessa descrizione, stesse immagini; verificato su tutti i 39 articoli):

- i 39 articoli migrati, con lo stesso titolo per Google tranne uno (quello sull'auto guidata col pensiero, che era tutto in maiuscolo);
- le 6 categorie (`/category/progetti-esp32/` e le altre);
- `/chi-sono/` e `/contattami/`;
- `/sitemap.xml` e `/ads.txt`.

**In più rispetto a prima**: versione inglese sotto `/en/` (39 articoli tradotti) collegata a quella italiana, dati strutturati per sito, autore, articoli e categorie, feed RSS, immagine per le condivisioni sui social.

**Portano alla pagina nuova equivalente** (19 vecchi indirizzi): i tag principali verso la categoria giusta, la pagina autore verso Chi sono, l'articolo su Blynk e sonda pH verso quello sul pH, il vecchio feed verso il nuovo.

**Spariranno** (daranno "pagina non trovata", con link per ripartire):

- 10 articoli scartati: Arduino Day 2023, T-Rex di Chrome, Kali Linux, Il futuro di WhatsApp, Hack Fortnite, Simplify 3D + Patch, caricabatterie ZXINWEI, Mystery Box, Fortnite in VR, Presentazione canale;
- 3 articoli in dubbio, se non decidi di tenerli: stufa a bioetanolo, trapano a colonna, gioco con Arduino;
- pagine "Member Directory" e, se non la teniamo, "Da Napoli a Roma in bici";
- categorie News, Linux e Cose varie, gli altri tag, i commenti.

## La leva più grande dopo il passaggio

L'analisi SEO segnala che 22 articoli su 39 hanno meno di 340 parole e quasi tutto il codice sta su MediaFire o Patreon invece che nella pagina. Portare il codice dentro gli articoli (a partire dai 10 più corti) e scrivere un articolo per ogni video lungo è ciò che può far crescere di più il sito.
