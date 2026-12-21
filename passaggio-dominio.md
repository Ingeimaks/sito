# Passaggio del dominio ingeimaks.it al nuovo sito

Stato: **passaggio avviato il 10 dicembre 2026**, su richiesta di Giovanni. Fatto: variabile `DOMINIO_ATTIVO = si` e dominio `www.ingeimaks.it` impostati su GitHub; su Aruba cambiati i 4 record del sito (A `@` verso i quattro indirizzi di GitHub, AAAA `@` eliminato, A e AAAA `www` eliminati, CNAME `www` verso `ingeimaks.github.io`). Aggiunti anche quattro record AAAA `@` verso gli indirizzi IPv6 di GitHub (`2606:50c0:8000::153`, `8001`, `8002`, `8003`), perché i server di Aruba continuavano a distribuire il vecchio AAAA anche dopo la cancellazione e questo bloccava il certificato. I record della posta non sono stati toccati. Dalle 14:07 il controllo DNS di GitHub è superato; alle 14:09 il certificato era pronto ed è stato attivato "Enforce HTTPS". Il sito nuovo risponde su `https://www.ingeimaks.it` (65 indirizzi provati, nessun problema; `ingeimaks.it` rimanda a `www`). Ancora da fare: Giovanni prova la posta su `info@ingeimaks.it`, poi la richiesta ad Aruba per "Dominio con Email" (la conferma lui), poi i controlli su Search Console e AdSense. WordPress è ancora intatto su Aruba.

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
| Database MySQL `Sql1451285` (1 GB) | non è legato a nessun dominio; anche questo serviva a WordPress (confermato da Giovanni) | 29/06/2027 | da verificare al rinnovo |
| PEC | posta certificata, servizio separato | non letta | non toccare |

La posta `@ingeimaks.it` fa parte del piano Hosting Easy Linux (si gestisce dall'utente `postmaster@ingeimaks.it`).

**Quanto costa oggi** (dallo storico ordini degli ultimi 12 mesi): 73,19 € e 12,20 € pagati il 15/05/2026 per hosting e domini, più 6,10 € il 26/12/2025 per la PEC. Quindi circa 85 € l'anno per sito e database, non al mese.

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

1. **Backup di WordPress**. I contenuti sono già salvati in `D:\Documenti\Backup WordPress Ingeimaks\contenuti-dal-sito`. Manca il backup completo di Aruba, da scaricare tu: Sicurezza → Backup Hosting, oppure File Manager per i file; Database → phpMyAdmin → Esporta.
2. **DNS attuali**: già salvati in `D:\Documenti\Backup WordPress Ingeimaks\contenuti-dal-sito\dns-aruba-2026-12-10.txt`. È la fotografia per tornare indietro.
3. **Search Console**: esporta Rendimento → Pagine (16 mesi) e il rapporto Link. Se uno dei 14 articoli non migrati ha clic o link esterni, lo migriamo prima del passaggio.
4. **AdSense: messaggio di consenso**. In AdSense → Privacy e messaggi → Regolamenti europei, crea e pubblica il messaggio per `ingeimaks.it`. Senza questo, in Europa gli annunci personalizzati non partono.
5. **Approva l'anteprima** pagina per pagina, in italiano e in inglese, da computer e da telefono.

## Il passaggio (in un momento di poco traffico, ad esempio la sera)

1. **GitHub, verifica del dominio** (consigliata). Nel tuo profilo GitHub: Settings → Pages → Add a domain → `ingeimaks.it`. GitHub ti dà un record TXT da aggiungere su Aruba. È un record in più, non modifica nulla di esistente.
2. **GitHub, accendi il sito vero**. Nel repository `Ingeimaks/sito`: Settings → Secrets and variables → Actions → Variables → nuova variabile `DOMINIO_ATTIVO` con valore `si`. Poi Actions → "Pubblica il sito" → Run workflow. Da questo momento l'anteprima su `github.io` non si vede più bene: è normale.
3. **GitHub, imposta il dominio**. Nel repository: Settings → Pages → Custom domain → `www.ingeimaks.it` → Save.
4. **Aruba, cambia i 4 record** della tabella sopra (Pannello di controllo → Dominio → Gestione DNS e Name Server).
5. **Aspetta e controlla**. Dopo 15–60 minuti apri `https://www.ingeimaks.it` in una finestra anonima. Su GitHub, in Settings → Pages, quando compare la spunta verde attiva **Enforce HTTPS**. Finché il certificato non è pronto (di solito pochi minuti, al massimo 24 ore) il browser può mostrare un avviso di sicurezza.
6. **Prova la posta**: manda una email a `info@ingeimaks.it` da un altro indirizzo e rispondi. **Fatto il 10/12/2026: Giovanni conferma che le email arrivano.**

## Subito dopo

1. **Search Console**: controlla che la proprietà sia ancora verificata (il sito nuovo ha lo stesso codice di verifica del vecchio). Togli le vecchie sitemap di WordPress e invia `https://www.ingeimaks.it/sitemap.xml`. Con "Controllo URL" chiedi l'indicizzazione di home, `/progetti/`, le 6 categorie e i 10 articoli con più clic.
2. **Bing Webmaster Tools**: importa il sito da Search Console e invia la sitemap.
3. **AdSense**: verifica che `https://www.ingeimaks.it/ads.txt` risulti "Autorizzato" e che gli annunci compaiano negli articoli. Se non vuoi annunci su home, Collaborazioni e App, escludi quelle pagine in AdSense → Annunci → Esclusioni di pagina.
4. **Analytics**: apri il sito e controlla che la visita compaia in "Tempo reale".
5. **YouTube**: in YouTube Studio associa `www.ingeimaks.it` al canale e mettilo tra i link del canale; nella descrizione di ogni video metti il link all'articolo corrispondente.
6. Per quattro settimane guarda in Search Console il rapporto Pagine (404, "Scansionata ma non indicizzata") e i clic per pagina. Un 404 con traffico si recupera dal backup di WordPress.

## Come tornare indietro

Su Aruba rimetti i valori attuali della tabella (A `89.46.107.242`, AAAA `2a00:6d40:4:1::c260:242`, per `@` e per `www`) e togli il CNAME; oppure usa "Ripristina" nel pannello DNS. Il sito WordPress torna visibile entro un'ora circa. Per questo **WordPress non va cancellato** finché il nuovo sito non è stabile.

## Aruba: passare subito a "Dominio con Email"

Obiettivo: tenere solo dominio ed email, da subito e non dal rinnovo di maggio.

**Stato: FATTO l'11/12/2026.** Pagati 12,20 € dall'area clienti (Gestisci → modifica servizio → "Passare a Dominio con Email"); il cambio è diventato attivo in circa 40 minuti. I 52 record DNS sono rimasti invariati su tutti e quattro i name server, il sito non è mai andato giù e i record della posta sono gli stessi. Elenco dei record salvato in `D:\Documenti\Backup WordPress Ingeimaks\dns-aruba-2026-12-11-prima-del-cambio-piano.txt`. Il rinnovo automatico del dominio è **attivo** (riacceso da Giovanni l'11/12/2026): il 22/05/2027 si rinnova da solo il piano "Dominio con Email". I database non hanno rinnovo automatico: basta non rinnovarli.

Storico: richiesta inviata il 10/12/2026 da Giovanni, ID `19326504A`. Aruba fa le prime verifiche e scrive a `ingeimaks@hotmail.com` prima di procedere. Costo indicato dal pannello: 10 € + IVA per la modifica durante l'annualità, più eventuale differenza tra i due servizi. Prima di accettare: farsi confermare che caselle e messaggi restano e che la gestione DNS (record A, AAAA, CNAME) resta disponibile.

**L'ordine conta.** Quando Aruba toglie l'hosting, il vecchio WordPress sparisce. Quindi:

1. copia di sicurezza di WordPress (vedi sotto);
2. dominio collegato al sito nuovo e verificato (sezione "Il passaggio");
3. solo a quel punto, la richiesta ad Aruba.

**Come si fa la richiesta.** Non è un'email: nell'area clienti, sul servizio `ingeimaks.it`, Gestisci → modifica servizio → elenco "Modifica servizio tramite assistenza" → "Passare a Dominio con Email". In autonomia Aruba permette solo di salire di piano. Testo da usare se viene chiesto un messaggio:

> Buongiorno, per il dominio ingeimaks.it (Hosting Easy Linux, scadenza 22/05/2027) chiedo di passare subito al servizio "Dominio con Email". Il sito è ora ospitato altrove: mi servono solo il dominio, la gestione DNS e le caselle email esistenti. Vi chiedo di confermare prima di procedere: 1) che le caselle e i messaggi restano invariati; 2) che la gestione DNS (record A e CNAME personalizzati) resta disponibile; 3) costo del cambio e nuova scadenza. Chiedo inoltre di non rinnovare i database MySQL Sql1219696 (con Backup) e Sql1451285. Grazie.

**Da sapere prima di confermare:**

- Hai già pagato l'hosting fino al 22/05/2027 (73,19 € + 12,20 € a maggio 2026). Passando ora è probabile che la parte non usata non venga rimborsata e che il cambio abbia un costo: lo dice l'assistenza, nel pannello non c'è scritto.
- Il punto 2 della richiesta è decisivo: il sito nuovo funziona solo se dal pannello si possono ancora modificare i record DNS. Se con "Dominio con Email" non fosse possibile, non si procede.
- Tolto l'hosting non si torna più al vecchio WordPress: per questo la richiesta va mandata solo dopo aver visto il sito nuovo funzionare sul dominio per qualche giorno.

**Copia di sicurezza.**

- Già fatta il 10 dicembre 2026: cartella `D:\Documenti\Backup WordPress Ingeimaks\contenuti-dal-sito` sul computer con i 55 articoli e le 6 pagine in HTML, i dati completi in JSON, 126 immagini originali e l'elenco completo dei DNS (`dns-aruba-2026-12-10.txt`).
- **Backup completo fatto il 10/12/2026.** File: `D:\\Documenti\\Backup WordPress Ingeimaks\\file-del-sito\\ingeimaks.it_Backup_Giornaliero` (copia automatica di Aruba del sito intero: 19.304 file, 985 MB, con `wp-config.php`, tema, plugin, immagini, `wp-admin` e `wp-includes`). Database: cartella `database` (`Sql1219696`, 60 tabelle; WordPress sta in `Sql1219696_5`; `Sql1451285` è vuoto). Lo scarico si è interrotto al riavvio del PC durante la copia settimanale, che quindi è incompleta e non serve; la cartella `www.ingeimaks.it` non è stata scaricata, ma è lo stesso sito della copia giornaliera. Per scaricare è stato aggiunto l'IP 93.149.240.197 a "Limita accesso FTP" su Aruba.

**Database.** Tutti e due servivano a WordPress. Dopo il passaggio non servono più: basta non rinnovarli (scadono il 22/05/2027 e il 29/06/2027) oppure chiederne la chiusura nella stessa richiesta.

**PEC.** È un servizio separato dal sito, resta com'è.

**Sicurezza dell'account.** La verifica in 2 passaggi di Aruba risulta non attiva. Conviene attivarla, soprattutto ora che il pannello controlla i DNS del sito.

## Cosa cambia per Google

**Restano identici** (stesso indirizzo, stessa descrizione, stesse immagini; verificato sugli articoli migrati):

- 42 articoli: i 39 della prima migrazione più i 3 che erano in dubbio (stufa a bioetanolo, trapano a colonna, gioco con Arduino), recuperati per non perdere la loro indicizzazione. Il titolo per Google è lo stesso tranne in un caso (quello sull'auto guidata col pensiero, che era tutto in maiuscolo);
- le 6 categorie (`/category/progetti-esp32/` e le altre);
- `/chi-sono/` e `/contattami/`;
- `/sitemap.xml` e `/ads.txt`.

**In più rispetto a prima**: versione inglese sotto `/en/` collegata a quella italiana, dati strutturati per sito, autore, articoli e categorie, feed RSS, immagine per le condivisioni sui social.

**Portano alla pagina nuova più vicina** (38 vecchi indirizzi, elenco completo in `scripts/genera-file-seo.mjs`):

- i 10 articoli non migrati: Arduino Day 2023 e Hack Fortnite verso Arduino, Simplify 3D verso Stampa 3D, il caricabatterie verso Recensioni, Presentazione canale verso Chi sono, gli altri (T-Rex, Kali Linux, WhatsApp, Mystery Box, Fortnite VR) verso Progetti;
- l'articolo su Blynk e sonda pH verso quello sul pH;
- tutte le categorie eliminate, tutti i tag, la pagina autore, le pagine "Altri argomenti", "Member Directory" e "Da Napoli a Roma in bici", il vecchio feed.

Due limiti da sapere:

- GitHub Pages non permette reindirizzamenti dal server: questi rimandi sono paginette che portano subito alla pagina nuova. Google di norma le tratta come un reindirizzamento.
- Un rimando conserva il posizionamento solo se la pagina di arrivo parla della stessa cosa. Per gli articoli fuori tema (WhatsApp, Fortnite, Mystery Box...) il posizionamento su quelle ricerche si perde comunque: il rimando serve a non lasciare a piedi chi arriva da un vecchio link.

**Restano "non trovati"**: solo indirizzi tecnici di WordPress (archivi per data, pagine successive degli elenchi, vecchie sitemap, commenti).

## La leva più grande dopo il passaggio

L'analisi SEO segnala che 22 articoli su 39 hanno meno di 340 parole e quasi tutto il codice sta su MediaFire o Patreon invece che nella pagina. Portare il codice dentro gli articoli (a partire dai 10 più corti) e scrivere un articolo per ogni video lungo è ciò che può far crescere di più il sito.

## Posta: firma DKIM e regola DMARC

Serve a impedire che qualcuno spedisca email fingendosi `@ingeimaks.it`.

1. **Firma DKIM: record aggiunto il 21/12/2026.** Nel pannello DNS di Aruba c'è ora il record TXT `a1._domainkey` con la chiave pubblica indicata nella guida ufficiale Aruba (la stessa pubblicata su `a1._domainkey.aruba.it`). Aruba firma da sola le email in uscita.
2. **Verifica, da fare dopo qualche giorno:** mandare una email da `info@ingeimaks.it` a un indirizzo Gmail, aprire "Mostra originale" e controllare che compaia `DKIM: PASS` con dominio `ingeimaks.it`.
3. **Regola DMARC, solo dopo il punto 2:** nel record TXT `_dmarc` cambiare `p=none` in `p=quarantine`. Valore attuale: `v=DMARC1; p=none; adkim=r; aspf=r;`. Per tornare indietro basta rimettere `p=none`.

Per `voltvale.app` la regola è già su `quarantine` dal 10/12/2026 (DNS su Cloudflare).
