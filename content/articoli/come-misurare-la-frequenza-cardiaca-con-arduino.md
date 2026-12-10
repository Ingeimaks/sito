---
titolo: "Come misurare la frequenza cardiaca con Arduino XD-58C"
titoloSeo: "Come misurare la frequenza cardiaca con Arduino XD-58C"
data: "2019-01-20T09:54:00"
aggiornato: "2023-03-26T19:18:09"
categorie: ["progetti-arduino"]
descrizione: "Misura la tua frequenza cardiaca con Arduino XD-58C! Scopri come realizzare un sistema di monitoraggio personalizzato con questa guida ..."
copertina: "/wp-content/uploads/2023/03/copertina_sensore_cuore.png"
serve: [["Arduino Uno",""],["Sensore di battito XD-58C","segnale sul pin A0"],["3 cavetti","GND, 5V e A0"],["LED","facoltativo, sul pin 13"],["Computer con Processing","per vedere il grafico del battito"]]
---

Ciao a tutti, in questo nuovo articolo andremo a realizzare un progetto con Arduino utilizzando il sensore XD-58C. Questo sensore non fa altro che misurare la frequenza cardiaca e quindi è adatto in tutti i progetti che richiedono dati sulla frequenza cardiaca.

( Si definisce frequenza cardiaca il numero di battiti che il cuore compie in un minuto )

> Infatti lo scopo di oggi è questo, misurare la frequenza cardiaca con il sensore XD-58C.

## Come misurare la frequenza cardiaca?

Normalmente, la frequenza cardiaca di una persona si misura in battiti al minuto (BPM). Puoi calcolare la tua frequenza cardiaca in vari modi come ti mostrerò in seguito. Quando calcoli la tua frequenza cardiaca, ricorda che questa può essere influenzata sia da fattori esterni, come l’attività fisica e la temperatura, sia da fattori interni, come lo stress emotivo.

### 1) Senti il battito con due dita

Con l’indice e il medio, applica una pressione delicata su uno dei punti indicati finché non sei in grado di percepire il tuo battito:

- La base del polso;
- Il lato del collo;
- Le tempie;
- La sommità e i lati del piede;
- Dietro le ginocchia;

![polso](/wp-content/uploads/2023/03/polso-radiale-jpg.webp)

Quando la lancetta dei secondi raggiunge lo zero, inizia a contare quante volte il cuore batte percependo le pulsazioni al collo o al polso. Continua a contare finché la lancetta non si trova sul numero di secondi che corrisponde all’intervallo che hai deciso di prendere in considerazione.

Annota il numero dei battiti che hai contato.
se hai contato 41 pulsazioni in 30 secondi, raddoppia i valori e ottieni una frequenza di 82 battiti al minuto;
se hai contato per 10 secondi, moltiplica per 6;
se hai contato per 15 secondi, moltiplica per 4.

### 2) Misurare con uno stetoscopio

Procurati uno stetoscopio e assicurati che il suo diaframma sia aperto. Con uno stetoscopio, è facile sentire i battiti cardiaci e calcolarne la frequenza.

![stetoscopio](/wp-content/uploads/2023/03/stetoscopio.png)

## Collegamento

Abbiamo bisogno di 3 fili. La connessione è: GND, 5V, A0.
(Possiamo anche utilizzare un led e posizionarlo sul pin 13).

![Arduino misurare battito cardiaco](/wp-content/uploads/2023/03/arduino-cuore.png)

## Dove acquistare il sensore?

Il sensore è possibile acquistarlo in ogni shop online, io vi lascio i link dove li ho acqiustati:

- **Amazon**: [https://amzn.to/2T1q2Dq](https://amzn.to/3yts1qe);

## Codice

Il codice sorgente per arduino è possibile trovarlo su [**Patreon**](https://www.patreon.com/posts/come-misurare-la-24080190), invece per il codice sorgente per Processing lo rimango in basso. Vi ringrazio in anticipo per il supporto che mi date.

## Download

[Processing Setup](https://www.mediafire.com/file/l7r07d77n4duob5/processing-3.0.1.rar/file)

[File Processing](https://www.mediafire.com/file/4acg6l2unol5sw6/Processing+Display.rar)

[Codice Arduino](https://www.patreon.com/posts/come-misurare-la-24080190)

@[youtube](9RcvUo09T2I)
