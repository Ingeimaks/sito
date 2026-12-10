---
titolo: "Come creare un impianto di videosorveglianza con Raspberry Pi Zero"
titoloSeo: "Creare un impianto di videosorveglianza con Raspberry Pi Zero"
data: "2019-03-13T08:07:56"
aggiornato: "2023-03-26T17:14:12"
categorie: ["progetti-raspberry-pi"]
descrizione: "Realizza il tuo sistema di videosorveglianza con Raspberry Pi Zero e una Pi camera: guida passo passo per principianti."
copertina: "/wp-content/uploads/2019/03/copertina-raspberry-pi-zero-camera.png"
serve: [["Raspberry Pi Zero W","la versione con il Wi-Fi"],["Modulo Raspberry Pi Camera","con il cavo piatto adatto al Pi Zero"],["Scheda microSD","con Raspbian installato"],["Alimentatore micro USB","5 V"],["Rete Wi-Fi","la stessa del computer o del telefono da cui guardi"]]
---

Ciao a tutti, in questo articolo andremo ad installare Cam Web Interface su Raspberry Pi zero. Cam Web Interface è un’interfaccia web per il modulo Raspberry Pi Camera.È facilmente configurabile e può essere esteso con l’uso di script macro. Può essere aperto su qualsiasi browser.

> questa è solo per la fotocamera Raspberry Pi. NON supporta le telecamere USB.

## Collegamento

![](/wp-content/uploads/2023/03/camera-raspberry-jpg.webp)

## Installazione

Per installare Cam Web Interface ci sono 6 FASI:

- FASE 1: Installa Raspbian sul tuo RPi;
- FASE 2: Collega la videocamera al Raspberry Pi Zero;
- FASE 3: Abilita il supporto della videocamera;
- FASE 4: Aggiorna il tuo Raspberry con i seguenti comandi:

    `sudo apt-get update   sudo apt-get dist-upgrade   sudo rpi-update`

- FASE 5: Clona il codice da github e abilitiamolo:

    `git clone https://github.com/silvanmelchior/RPi_Cam_Web_Interface.git   cd RPi_Cam_Web_Interface   ./install.sh`
- FASE 6: Apri qualsiasi browser e inserisci l’URL per accedere al sito Web della videocamera: `http://ipAddress:port/subfolder`. **Se volete fare una foto invece aprite il terminale e scrivete = raspistill -o “”NOMEDELLAFOTO””.jpg**

## I passaggi nel dettaglio

**Abilitare la videocamera (fase 3).** Dal terminale apri `sudo raspi-config`, entra in *Interface Options*, scegli *Camera* e conferma. Poi riavvia.

**Durante l'installazione (fase 5).** Lo script `install.sh` chiede alcune cose: la sottocartella (di solito `html`), la porta (di solito `80`) e, se vuoi, un nome utente e una password. Ti consiglio di impostarli: senza password chiunque sia sulla tua rete può vedere la videocamera.

**Trovare l'indirizzo (fase 6).** Sul Raspberry scrivi `hostname -I`: il numero che compare è l'indirizzo IP. Se hai lasciato i valori proposti, dal browser apri `http://INDIRIZZO-IP/html`.

## Cosa puoi fare dall'interfaccia

- vedere il video in diretta;
- scattare foto e registrare video, che restano salvati sulla microSD;
- attivare il rilevamento del movimento, che registra solo quando succede qualcosa;
- cambiare risoluzione, luminosità e gli altri parametri dell'immagine.

## Una nota sulle versioni recenti

Questa guida è nata con Raspbian. Nelle versioni più recenti di Raspberry Pi OS il sistema della videocamera è cambiato e il comando `raspistill` non c'è più: per usare Cam Web Interface va attivato il supporto "legacy" della videocamera oppure va usata una versione del sistema dell'epoca.

Se vuoi guardare la videocamera anche da fuori casa, non aprire la porta sul router senza protezione: usa una VPN.

@[youtube](zveXD3jraTM)
