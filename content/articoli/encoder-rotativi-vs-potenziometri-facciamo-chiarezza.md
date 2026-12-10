---
titolo: "Encoder rotativi vs potenziometri: facciamo chiarezza"
titoloSeo: "Differenza tra ENCODER ROTATIVI e POTENZIOMETRI"
data: "2022-03-28T11:05:00"
aggiornato: "2023-03-26T18:29:56"
categorie: ["progetti-arduino"]
descrizione: "Che cos'è un encoder rotativo, come funziona e in cosa è diverso da un potenziometro, con lo schema per collegarlo ad Arduino."
copertina: "/wp-content/uploads/2023/03/Copertina_Encoder_potenziometro.png"
serve: [["Arduino Uno",""],["Encoder rotativo","uscita A sul pin 2, uscita B sul pin 3"],["Potenziometro","per fare il confronto"],["Cavetti",""]]
---

Ciao a tutti maker, oggi vediamo che cos’è un **encoder rotativo** e vedremo anche la differenza con un **potenziometro**.

Un codificatore rotante è un tipo di **sensore di posizione** che converte la posizione angolare (rotazione) di una manopola in un segnale di uscita che viene utilizzato per determinare la **direzione in cui viene ruotata la manopola.**

## Encoder rotativi vs Potenziometri

La differenza è che il potenziometro emette **segnali analogici** mentre l’encoder fornisce **segnali digitali (0-1);**

Quando noi giriamo il potenziometro andiamo ad incrementare un **valore oppure a decrementarlo** quindi al suo interno abbiamo una **resistenza**. Invece encoder non rilevano direttamente la posizione, ma inviano impulsi. Una differenza radicale sta nella rotazione infatti i **potenziometri standar sono limitatati** cioè li possiamo giare fino ad un certo punto e non possiamo andare oltre, invece l’encoder lo possiamo **ruotare all’infinito .**

Se vuoi **acquistarli ecco il link di Amazon** sia dei potenziometri sia degli encoder.

## Come funzionano gli encoder rotativi

All’interno dell’encoder è presente un disco scanalato collegato al pin GND comune C e due pin di contatto A e B, come illustrato di seguito.

![encoder rotativi Struttura](/wp-content/uploads/2023/03/rotary-encoder-internal-structure.png)

Quando si gira la manopola in senso orario, il pin A si collega per primo, seguito dal pin B. Quando si gira la manopola in senso antiorario, il pin B si collega per primo, seguito dal pin A.

Tracciando quando ogni pin si collega e si disconnette da **GND**, possiamo usare questi cambiamenti di segnale per determinare in quale direzione viene ruotata la manopola. Puoi farlo semplicemente osservando lo stato di B quando A cambia stato.

**se B! = A, la manopola è stata ruotata in senso orario.**

![Encoder rotativo output due Arduino uno](/wp-content/uploads/2023/03/encoder-vs-potenziometro-uno.png)

**se B = A, la manopola è stata ruotata in senso antiorario.**

![Encoder rotativo output](/wp-content/uploads/2023/03/encoder-vs-potenziometro-due.png)

## Cablaggio: collegamento dell’encoder rotativo ad Arduino

![Encoder Rotativo Arduino](/wp-content/uploads/2023/03/Rotary-encoder-arduino-1024x783.png)

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Encoder.ino**

```cpp
#define outputA 2
#define outputB 3
 int counter = 0;
 int aState;
 int aLastState;
 void setup() {
   pinMode (outputA,INPUT);
   pinMode (outputB,INPUT);

   Serial.begin (9600);
   // Reads the initial state of the outputA
   aLastState = digitalRead(outputA);
 }
 void loop() {
   aState = digitalRead(outputA); // Reads the "current" state of the outputA
   // If the previous and the current state of the outputA are different, that means a Pulse has occured
   if (aState != aLastState){
     // If the outputB state is different to the outputA state, that means the encoder is rotating clockwise
     if (digitalRead(outputB) != aState) {
       counter ++;
     } else {
       counter --;
     }
     Serial.print("Position: ");
     Serial.println(counter);
   }
   aLastState = aState; // Updates the previous state of the outputA with the current state
 }
```

@[youtube](aKcsAv0pgSI)
