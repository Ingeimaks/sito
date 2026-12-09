---
titolo: "Come creare un impianto di videosorveglianza con Raspberry Pi Zero"
titoloSeo: "Creare un impianto di videosorveglianza con Raspberry Pi Zero"
data: "2019-03-13T08:07:56"
aggiornato: "2023-03-26T17:14:12"
categorie: ["progetti-raspberry-pi"]
descrizione: "Realizza il tuo sistema di videosorveglianza con Raspberry Pi Zero e una Pi camera: guida passo passo per principianti."
copertina: "/wp-content/uploads/2019/03/copertina-raspberry-pi-zero-camera.png"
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
- FASE 6: Apri qualsiasi browser e inserisci l’URL per accedere al sito Web della videocamera.” http: // ipAddress: port / subfolder ”. **Se volete fare una foto invece aprite il terminale e scrivete = raspistill -o “”NOMEDELLAFOTO””.jpg**

@[youtube](zveXD3jraTM)
