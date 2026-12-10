---
titolo: "Uso dei primi materiali elettronici con Arduino Uno"
titoloSeo: "Uso dei primi materiali elettronici con Arduino Uno"
data: "2016-10-24T21:45:00"
aggiornato: "2023-03-26T18:58:15"
categorie: ["progetti-arduino"]
descrizione: "Come utilizzare i primi materiali elettronici con Arduino Uno in questo tutorial passo-passo. Impara a utilizzare LED, resistenze e sensori"
copertina: "/wp-content/uploads/2023/03/tutorial-arduino-3.png"
serve: [["Arduino Uno",""],["LED",""],["Resistenza da 220 Ω",""],["Breadboard",""],["Cavetti maschio-maschio",""],["Cavo USB",""]]
---

Ciao a tutti, accendere un LED con Arduino è uno dei primi progetti che molti appassionati di elettronica e programmazione sperimentano. In questo articolo, spiegheremo come fare per accendere un LED utilizzando Arduino Uno.

Arduino Uno è una scheda microcontrollore open-source molto popolare tra i maker e gli appassionati di elettronica. Una delle sue caratteristiche principali è quella di poter controllare dispositivi elettronici come LED, motori e sensori.

Per accendere un LED con Arduino, avremo bisogno di pochi componenti elettronici:

- una scheda Arduino Uno;
- un LED;
- una resistenza da 220 Ohm;
- un breadboard (o una basetta sperimentale);
- dei cavetti jumper maschio-maschio.

Una volta raccolti i componenti, seguiamo i seguenti passaggi:

1. Connettere l’Anodo del LED (il pin più lungo) alla colonna 13 della scheda Arduino.
2. Connettere il Catodo del LED (il pin più corto) alla resistenza da 220 Ohm.
3. Connettere l’altra estremità della resistenza alla GND della scheda Arduino.
4. Collegare la scheda Arduino al computer utilizzando un cavo USB.
5. Aprire l’IDE di Arduino sul computer e selezionare il modello di scheda e la porta corretti dalle opzioni del menu Strumenti.
6. Scrivere il seguente codice nello sketch:

void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(1000);
  digitalWrite(13, LOW);
  delay(1000);
}

7. Premere il pulsante di caricamento (Upload) per caricare il codice sulla scheda Arduino.
8. L’LED dovrebbe ora lampeggiare con un intervallo di un secondo.

Il codice funziona in questo modo: la funzione `setup()` imposta il pin 13 come uscita (OUTPUT), mentre la funzione `loop()` alterna l’accensione e lo spegnimento del LED utilizzando le funzioni `digitalWrite()` e `delay()`. La funzione `digitalWrite()` impostata su HIGH accende il LED, mentre la funzione impostata su LOW lo spegne.

In sintesi, accendere un LED con Arduino è un progetto semplice e divertente per iniziare a sperimentare con l’elettronica e la programmazione. Con pochi componenti e un po’ di codice, è possibile creare un circuito che controlla l’accensione e lo spegnimento di un LED.

Ecco un video che mostra il processo di accensione di un LED con Arduino:

@[youtube](ZNuj17aEBls)
