---
titolo: "Come installare Debian su Raspberry Pi Zero"
titoloSeo: "Come installare Debian su Raspberry Pi Zero"
data: "2017-09-05T09:15:18"
aggiornato: "2023-03-17T11:44:39"
categorie: ["progetti-raspberry-pi"]
descrizione: "Tutorial come installare Debian su Raspberry Pi Zero. Come scaricare l'immagine del sistema operativo, come preparare la scheda SD."
copertina: "/wp-content/uploads/2017/09/setup-debian-raspberry-pi-zero.jpg"
serve: [["Raspberry Pi Zero W",""],["Scheda microSD","almeno 8 GB, meglio se classe 10"],["Lettore di schede SD","per scrivere la microSD dal computer"],["Alimentatore micro USB","5 V"],["Computer con Windows","con SD Formatter e Win32 Disk Imager"],["Adattatore mini HDMI e cavo USB OTG","solo se colleghi schermo e tastiera"]]
---

Il Raspberry Pi è un single-board computer sviluppato nel Regno Unito dalla Raspberry Pi Foundation. La presentazione al pubblico è avvenuta il 29 febbraio 2012. La scheda è stata progettata per ospitare sistemi operativi basati sul kernel Linux o RISC OS.

La Raspberry Pi Foundation diffonde ufficialmente sistemi operativi basati su GNU/Linux, fra cui NOOBS e Raspbian, ambedue basate su Debian GNU/Linux. NOOBS contiene un installer semplificato mentre Raspbian propone un procedimento di installazione testuale come Debian. Esistono distribuzioni per l’utilizzo del Raspberry Pi come Media Center basate su Kodi: OpenELEC, XBian e OSMC.

## Che cos’è Debian?

Debian è un’organizzazione di volontari dedita allo sviluppo di software libero e alla promozione degli ideali della comunità del Free Software. Il progetto Debian è iniziato nel 1993, quando Ian Murdock pubblicò un invito agli sviluppatori di software a contribuire a una distribuzione completa e coerente basata sul relativamente nuovo kernel Linux. Quella banda relativamente piccola di entusiasti specializzati, originariamente finanziata dalla Free Software Foundation e influenzata dalla filosofia GNU, è cresciuta negli anni in una organizzazione di circa 1062 sviluppatori Debian.

## Scheda Tecnica

- 802.11 b / g / n LAN wireless;
- Bluetooth 4.1;
- Bluetooth Low Energy (BLE);
- 1GHz, CPU single-core;
- 512 MB di RAM;
- Porte mini HDMI e USB On-The-Go;
- Alimentazione Micro USB;

## I passaggi, uno per uno

1. **Scarica l'immagine del sistema** dal sito ufficiale di Raspberry Pi. È un file `.img`, di solito compresso in uno `.zip` da estrarre.
2. **Formatta la microSD** con SD Formatter: scegli la lettera giusta dell'unità, perché tutto quello che c'è sopra viene cancellato.
3. **Scrivi l'immagine** con Win32 Disk Imager: seleziona il file `.img`, seleziona la microSD e premi *Write*. Ci vogliono alcuni minuti.
4. **Inserisci la microSD** nel Raspberry Pi Zero e collega l'alimentazione alla porta micro USB con la scritta **PWR**, non a quella dei dati.
5. **Aspetta il primo avvio**: è più lento dei successivi perché il sistema allarga lo spazio a tutta la scheda.

## Usarlo senza schermo e tastiera

Il Pi Zero ha una sola porta USB per i dati e un'uscita mini HDMI, quindi spesso è più comodo collegarsi dalla rete:

- per attivare **SSH**, crea un file vuoto chiamato `ssh` (senza estensione) nella partizione `boot` della microSD, prima del primo avvio;
- dal computer ti colleghi poi con `ssh` seguito da nome utente e indirizzo IP del Raspberry.

## Dopo il primo avvio

Aggiorna subito il sistema:

```bash
sudo apt-get update
sudo apt-get upgrade
```

Con `sudo raspi-config` puoi cambiare password, lingua, fuso orario e attivare videocamera, SSH e le altre interfacce.

Oggi esiste anche **Raspberry Pi Imager**, il programma ufficiale che scarica il sistema, scrive la microSD e imposta Wi-Fi e SSH in un solo passaggio. Il metodo di questa guida funziona ancora, ma con Imager si fa prima.

### Download

[Win32 Disk](https://win32diskimager.org/)

[SdFormatter](https://www.sdcard.org/downloads/formatter/)

@[youtube](AWzJ5Mr3q48)
