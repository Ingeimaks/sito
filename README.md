# Sito Ingeimaks

Il nuovo sito di [ingeimaks.it](https://www.ingeimaks.it): pagine statiche (Next.js), stesso stile del media kit, pubblicate gratis su GitHub Pages.

## Vederlo sul proprio computer

```powershell
npm install
```

```powershell
npm run dev
```

Poi aprire `http://localhost:3000`.

## Come è organizzato

| Cartella o file | Cosa contiene |
|---|---|
| `content/articoli/` | Gli articoli in italiano, un file `.md` per ognuno. Il nome del file è l'indirizzo della pagina. |
| `content/articoli-en/` | Le traduzioni in inglese: stesso nome di file dell'articolo italiano. |
| `public/wp-content/uploads/` | Le immagini degli articoli, negli stessi percorsi del vecchio sito. |
| `src/viste/` | Le pagine (home, Progetti, Collaborazioni, App, Chi sono, Contatti, Privacy), ognuna con i testi in italiano e in inglese. |
| `src/app/` | Gli indirizzi: `(it)` per l'italiano, `(en)/en` per l'inglese. |
| `src/lib/sito.ts` | Dati fissi: email, link social, menu, categorie, indirizzi nelle due lingue. |
| `src/data/` | Ultimi video e numeri del canale. Si aggiornano da soli a ogni pubblicazione. |
| `scripts/` | Piccoli programmi di servizio (aggiornamento dati, sitemap e feed, controllo link). |

## Aggiungere un articolo

1. Copiare un file di `content/articoli/` e rinominarlo, ad esempio `nuovo-progetto-esp32.md`. La pagina sarà `ingeimaks.it/nuovo-progetto-esp32/`.
2. Cambiare l'intestazione in cima (titolo, data, categorie, descrizione, copertina).
3. Scrivere il testo in Markdown. Per inserire un video: una riga con `@[youtube](ID_DEL_VIDEO)`.
4. Mettere le immagini in `public/` e richiamarle con il percorso che parte da `/`.
5. Per la versione inglese: creare in `content/articoli-en/` un file con lo stesso nome e, in cima, solo `titolo`, `titoloSeo`, `slug` (l'indirizzo inglese) e `descrizione`; sotto, il testo tradotto. Senza questo file l'articolo esiste solo in italiano.

Categorie disponibili: `progetti-esp32`, `progetti-esp8266`, `progetti-arduino`, `progetti-raspberry-pi`, `progetti-stampa-3d`, `recensioni`.

## Pubblicare

Ogni modifica inviata al ramo `main` viene pubblicata da sola in un paio di minuti (scheda **Actions** del repository). Il sito si ripubblica anche ogni mattina per aggiornare ultimi video e numeri.

Prima di inviare, per controllare che sia tutto a posto:

```powershell
npm run build
```

```powershell
node scripts/controlla-sito.mjs
```

## Anteprima e dominio vero

Finché nel repository la variabile `DOMINIO_ATTIVO` non vale `si`, il sito è un'anteprima: niente pubblicità, niente statistiche, non indicizzabile da Google. I passi per passare al dominio sono in [passaggio-dominio.md](passaggio-dominio.md).
