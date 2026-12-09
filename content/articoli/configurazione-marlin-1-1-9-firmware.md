---
titolo: "Configurazione del firmware Marlin 1.1.9 per la tua stampante 3D: guida dettagliata"
titoloSeo: "Configurazione del firmware Marlin 1.1.9 per la tua stampante 3D"
data: "2019-11-16T11:08:34"
aggiornato: "2023-03-26T17:22:41"
categorie: ["progetti-stampa-3d"]
descrizione: "Come configurare il firmware Marlin 1.1.9 per la tua stampante 3D con questa guida dettagliata. Imposta correttamente il firmware ..."
copertina: "/wp-content/uploads/2019/11/configurazione-marlin-upgrade-firmware.png"
---

Ciao a tutti ragazzi, oggi finalmente scrivo una guida su come programmare il Marlin cioè il firmware che sarà caricato sulla nostra scheda di controllo, tutte le configurazioni di questa guida le ho provate personalmente sulla mia Stampante 3D.

Qui potete trovare gli articoli precedenti:

[1) Come costruire una Stampante 3D economica \[ Introduzione \]](/come-costruire-una-stampante-3d-fai-da-te/)
[2) Assembliamo asse Z](/assembliamo-asse-z/)
[3) Montaggio PIATTO RISCALDATO STAMPANTE 3D](https://www.youtube.com/watch?v=IfElhqdxppU)
[4) Assembliamo asse XY](/assembliamo-assi-x-y/)
[5) Assemblaggio elettronica](/assemblaggio-elettronica-di-una-stampante-3d/)

> Per qualsiasi problema o dubbio è possibile contattarmi su Facebook oppure Instagram.

> Se non hai letto l’articolo precedente lo puoi trovare [QUI](/assembliamo-assi-x-y/)

## Perchè ho deciso di scrivere questi articoli?

Ho deciso di scrivere questi articoli per aiutare persone che hanno intensione di realizzare una stampante 3D con le loro mani. Dato chè non è un progetto così semplice da realizzare ho deciso di aiutare altra gente. Ma soprattutto perchè tutti gli errori che ho commesso non li commettano. Questi articoli possiamo considerarli come linea guida per la costruzione di una stampante 3D perchè ognuno sceglie il design che più gli piace … Spero il mio vi piaccia 😉.

## INIZIAMO SUBITO

Prima di iniziare la configurazione dobbiamo scaricare i file necessari:

- Scarica IDE Arduino dal [SITO UFFICIALE ;](https://www.arduino.cc/en/Main/Software)
- Scarica il Marlin da [QUI (cliccando su 1.1.X);](http://marlinfw.org/meta/download/)
- Estrarre il file ZIP ed aprire il File Marlin.ino;
- [Sito utile per il calcolo degli step ;](https://blog.prusaprinters.org/calculator/)
- Cliccare sulla scheda in alto “Configuration.h”;

![Configurazione Marlin](/wp-content/uploads/2023/03/configurazioneh.png)

### **Adesso inizia la vera configurazione del FIRMWARE !**

In elenco tutte le righe che dobbiamo cambiare:

- 84 – Cambiare nome autore della stampante (Ingeimaks, default config)
- 126 – Comunicazine Seriale
- 134 – Cambiare Motherboard (boards.h)
- 139 – Nome della Stamapante 3D
- 149 – Inserisci numeri estrusori
- 152 – Diametro filamento
- 318 – Cambiare TEMP\_SENSOR\_BED
- 358 – Cambiare BED\_MAXTEMP
- 383 – Cambiare valori
- 510 – Cartesiana
- 513 – Cambiare valore END-STOP
- 611 – Cambiare DEFAULT\_AXIS\_STEPS\_PER\_UNIT
- 848 – Direzioni stampante 3D
- 879 – Cambiare dimensioni Letto
- 883 – Estrusore posizione
- 1394 – Lingua
- 1427 – SD
- 1484 – Direzione encoder
- 1507 – Speaker
- 1530 – LCD

Ecco i parametri base da cambiare nel Marlin, poi ci sarebbe anche la scheda Configuration\_adv dove possiamo andare a cambiare i parametri di protezione!

### Se volete il Firmware che ho caricato per la mia stampante 3D lo potete trovare su Patreon, nel file zip ho caricato tutti i file necessari per configurare al meglio il MARLIN.

## Download

Ecco tutti i file necessari per la GUIDA.

[Simplify3D](https://www.simplify3d.com/)

[Firmware](https://www.patreon.com/posts/download-marlin-31608500)

@[youtube](MtBaeOVHzbQ)
