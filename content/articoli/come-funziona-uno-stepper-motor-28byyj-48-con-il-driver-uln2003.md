---
titolo: "Come funziona uno stepper motor 28BYJ-48 con il driver ULN2003"
titoloSeo: "Come utilizzare il motore passo-passo 28BYJ-48 con ULN2003"
data: "2020-05-30T11:33:00"
aggiornato: "2023-03-26T18:32:55"
categorie: ["progetti-arduino"]
descrizione: "Come funziona il motore passo-passo 28BYJ-48 con il driver ULN2003 e come controllarne con precisione il movimento con Arduino."
copertina: "/wp-content/uploads/2023/03/StepperMotor.png"
serve: [["Arduino Uno",""],["Motore passo-passo 28BYJ-48","versione a 5 V"],["Scheda driver ULN2003","IN1–IN4 sui pin 8, 9, 10 e 11"],["Cavetti",""]]
---

Ciao a tutti Maker, oggi vediamo come controllare un motore **passo-passo 28BYJ-48** con la scheda driver **ULN2003 e Arduino**.
Il 28BYJ-48 è uno dei motori passo-passo più economici che puoi trovare. Sebbene non sia super preciso o potente, è un ottimo motore da utilizzare per progetti più piccoli o se vuoi solo conoscere i motori passo-passo.

Le popolari modalità di controllo del motore passo-passo sono: passo completo e mezzo passo. L’intero passaggio può essere diviso in 2 tipi: monofase e bifase.

**La modalità Half** step è una combinazione delle due modalità full step (monofase e bifase). Questa modalità aumenta la precisione dividendo ogni passaggio per 2. richiede potenza tra le modalità monofase e bifase, anche la coppia è nel mezzo.

> Crea un sistema di automazione completo! Se stai utilizzando il motore passo-passo 28BYJ-48 con il driver ULN2003, potresti essere anche interessato a scoprire come utilizzare Arduino Uno in modalità Deep Sleep per il risparmio energetico. [Leggi la nostra guida e scopri come ottimizzare l’efficienza energetica del tuo prossimo progetto di automazione.](/come-creare-una-pedaliera-joystick-con-arduino-uno-cambio-sequenziale-library-unojoy/)

Di solito il motore passo-passo unipolare ha 5 fili uno per l’alimentazione del motore e l’altro per le bobine. Questo motore ha 4 bobine.

Ci sono 4 bobine: A, B, C e D. Queste bobine hanno un punto comune indicato nella figura Alimentazione motore che è collegata al terminale positivo della fonte di alimentazione. Altri terminali della bobina sono collegati a un driver del motore.Ecco il **link** per comprarlo =

Il motore passo-passo unipolare può essere guidato con **L293D** driver del motore o ULN2003A Darlington matrice transistor IC. In questo esempio userò il chip **ULN2003A** (o ULN2004).

Nella modalità di controllo passo-passo sempre due avvolgimenti vengono eccitati contemporaneamente secondo la seguente tabella in cui 1 indica che la bobina è eccitata e 0 significa non eccitata (sono mostrate entrambe le direzioni):

## Schema collegamenti

![cablaggio stepper motor](/wp-content/uploads/2023/03/cablaggio-jpg.webp)

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Stepper_Arduino_Ingeimaks.ino**

```cpp
#include <Stepper.h>
Stepper myStepper(2048, 11, 9, 10, 8);
void setup() {
myStepper.setSpeed(10);
}
void loop() {
float gradi = 20;
gradi = map(gradi, 0, 360, 0, 2048);
myStepper.step(gradi);
delay(1000);
myStepper.step(-gradi);
delay(1000);
}
```

@[youtube](OsAIcfPWjlg)
