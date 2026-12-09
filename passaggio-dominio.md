# Passaggio del dominio ingeimaks.it al nuovo sito

Stato: **proposta da approvare**. Finché non dai l'ok, DNS, hosting Aruba e WordPress restano come sono e il sito vecchio resta online.

## In breve

- Il nuovo sito sta su GitHub Pages (gratis). Dominio e posta restano su Aruba.
- Su Aruba si cambiano **solo i record che dicono dove sta il sito**. I record della posta non si toccano.
- Il passaggio si può annullare in pochi minuti rimettendo i valori di oggi (sono scritti qui sotto).
- Tempo richiesto: circa 30 minuti di lavoro, poi fino a qualche ora perché il cambio arrivi a tutti.

## Situazione di oggi (rilevata il 9 dicembre 2026)

| Record | Valore attuale | Cosa farne |
|---|---|---|
| A `ingeimaks.it` | `89.46.107.242` (Aruba) | Da cambiare |
| AAAA `ingeimaks.it` | `2a00:6d40:4:1::c260:242` (Aruba) | Da cambiare |
| A / AAAA `www` | stessi valori | Da cambiare |
| MX | `mx.ingeimaks.it` | **Non toccare** (posta) |
| TXT SPF | `v=spf1 include:aruba.it ~all` | **Non toccare** (posta) |
| TXT `google-site-verification=...` | presente | **Non toccare** (Search Console) |
| Nameserver | Aruba (`technorail` / `arubadns`) | **Non toccare** |

Qualsiasi altro record presente nel pannello (mail, mx, pop3, imap, smtp, webmail, ftp, autodiscover) **non va toccato**.

## Decisioni da prendere prima

1. **Articoli in dubbio** (4) e pagina "Da Napoli a Roma in bici": tenerli o no, guardando le visite su Google Analytics. Vedi [inventario-articoli.md](inventario-articoli.md).
2. **Lista d'attesa dell'app**: oggi è un'email già compilata. Se vuoi un modulo vero serve un servizio esterno (ad esempio Brevo o MailerLite, piani gratuiti).
3. **Testi di Chi sono e Privacy**: li ho scritti io sui dati che avevo, vanno riletti da te. La pagina Privacy non sostituisce il parere di un consulente.
4. **Foto**: quella attuale è del sito vecchio (640 px).

## Prima del passaggio (nessun effetto sul sito online)

1. **Backup di WordPress**. Dal pannello Aruba scarica il backup completo (file e database). In WordPress: Strumenti → Esporta → Tutti i contenuti. Conserva tutto sul computer.
2. **Fotografa il pannello DNS di Aruba** così com'è, per poter tornare indietro.
3. **Verifica con Aruba cosa include il tuo piano**. Se la posta `info@ingeimaks.it` è compresa nel piano hosting, il piano non va disdetto: va tenuto o cambiato in un piano "dominio + email". Chiedilo all'assistenza prima di toccare qualsiasi rinnovo.
4. **AdSense: messaggio di consenso**. In AdSense → Privacy e messaggi → Regolamenti europei, crea e pubblica il messaggio per `ingeimaks.it`. Senza questo, in Europa gli annunci personalizzati non partono.
5. **Approva l'anteprima** pagina per pagina: home, un paio di articoli, Collaborazioni, App, Chi sono, Contatti, da computer e da telefono.

## Il passaggio (in un momento di poco traffico, ad esempio la sera)

1. **GitHub, verifica del dominio** (consigliata). Nel tuo profilo GitHub: Settings → Pages → Add a domain → `ingeimaks.it`. GitHub ti dà un record TXT da aggiungere su Aruba. È un record in più, non modifica nulla di esistente.
2. **GitHub, accendi il sito vero**. Nel repository: Settings → Secrets and variables → Actions → Variables → nuova variabile `DOMINIO_ATTIVO` con valore `si`. Poi Actions → "Pubblica il sito" → Run workflow. Da questo momento l'anteprima su `github.io` non si vede più bene: è normale.
3. **GitHub, imposta il dominio**. Nel repository: Settings → Pages → Custom domain → `www.ingeimaks.it` → Save.
4. **Aruba, cambia i record del sito** (pannello → Gestione DNS):

   | Record | Nuovo valore |
   |---|---|
   | A `ingeimaks.it` | `185.199.108.153` |
   | A `ingeimaks.it` | `185.199.109.153` |
   | A `ingeimaks.it` | `185.199.110.153` |
   | A `ingeimaks.it` | `185.199.111.153` |
   | AAAA `ingeimaks.it` | eliminare quello di Aruba (oppure sostituirlo con `2606:50c0:8000::153`) |
   | `www` | eliminare A e AAAA di Aruba e creare un CNAME verso `ingeimaks.github.io.` |

   Se resta il vecchio AAAA, chi naviga in IPv6 continua a vedere il sito vecchio: va tolto.
5. **Aspetta e controlla**. Dopo 15–60 minuti apri `https://www.ingeimaks.it` in una finestra anonima. Su GitHub, in Settings → Pages, quando compare la spunta verde attiva **Enforce HTTPS**. Finché il certificato non è pronto (di solito pochi minuti, al massimo 24 ore) il browser può mostrare un avviso di sicurezza.
6. **Prova la posta**: manda una email a `info@ingeimaks.it` da un altro indirizzo e rispondi.

## Subito dopo

1. **Search Console**: invia di nuovo la sitemap `https://www.ingeimaks.it/sitemap.xml` e controlla con "Controllo URL" due o tre articoli.
2. **AdSense**: verifica che `https://www.ingeimaks.it/ads.txt` risulti "Autorizzato" e che gli annunci compaiano negli articoli. Se non vuoi annunci su home, Collaborazioni e App, escludi quelle pagine in AdSense → Annunci → Esclusioni di pagina.
3. **Analytics**: apri il sito e controlla che la visita compaia in "Tempo reale".
4. Per due o tre settimane guarda in Search Console le pagine "Non trovate (404)".

## Come tornare indietro

Su Aruba rimetti i valori della tabella "Situazione di oggi" (A `89.46.107.242`, AAAA `2a00:6d40:4:1::c260:242`, anche per `www`) e togli il CNAME. Il sito WordPress torna visibile entro un'ora circa. Per questo **WordPress non va cancellato** finché il nuovo sito non è stabile: consiglio di tenerlo almeno 30 giorni.

## Cosa cambia per Google

**Restano identici** (stesso indirizzo, stesso titolo, stessa descrizione, stesse immagini):

- i 39 articoli migrati;
- le 6 categorie (`/category/progetti-esp32/` e le altre);
- `/chi-sono/` e `/contattami/`;
- `/sitemap.xml` e `/ads.txt`.

**Spariranno** (daranno "pagina non trovata", con link per ripartire):

- 10 articoli scartati: Arduino Day 2023, T-Rex di Chrome, Kali Linux, Il futuro di WhatsApp, Hack Fortnite, Simplify 3D + Patch, caricabatterie ZXINWEI, Mystery Box, Fortnite in VR, Presentazione canale;
- 4 articoli in dubbio, se non decidi di tenerli: stufa a bioetanolo, trapano a colonna, gioco con Arduino, Blynk con sonda pH;
- pagine "Altri argomenti", "Member Directory" e, se non la teniamo, "Da Napoli a Roma in bici";
- categorie eliminate (News, Linux, Cose varie, Altri argomenti, About me, Fai Da Te), pagine dei tag e degli autori, feed RSS, commenti.

GitHub Pages non permette reindirizzamenti dal server. Per gli articoli migrati non servono, perché l'indirizzo non cambia. Se da Analytics risultasse che uno degli scartati porta molto traffico, la soluzione giusta è migrarlo, non reindirizzarlo.

## Dopo 30 giorni

- Se tutto è stabile, decidi con Aruba se ridurre il piano a "dominio + email".
- Tieni il backup di WordPress in un posto sicuro.
