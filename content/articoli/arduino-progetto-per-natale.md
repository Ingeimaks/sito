---
titolo: "Arduino progetto per Natale"
titoloSeo: "Arduino progetto per Natale"
data: "2016-12-03T09:17:00"
aggiornato: "2023-03-26T18:56:33"
categorie: ["progetti-arduino"]
descrizione: "il Natale è una delle festività più attese dell'anno, e con essa arrivano tante idee per creare regali e decorazioni fai da te con Arduino UNO"
copertina: "/wp-content/uploads/2023/03/arduino-natale.jpg"
serve: [["Arduino Uno",""],["4 LED di colori diversi","sui pin 5, 6, 7 e 8"],["4 resistenze da 220 Ω","una per ogni LED, consigliate"],["Potenziometro","per scegliere la canzone, su un ingresso analogico"],["Pulsante","per confermare, sul pin 3"],["Cassa o altoparlante","sul pin 4"],["Breadboard e cavetti",""]]
---

Ciao a tutti il **Natale** è una delle festività più attese dell’anno, e con essa arrivano tante idee per creare regali e decorazioni fai da te. Se sei un appassionato di tecnologia e vuoi rendere la tua casa ancora più festosa, potresti utilizzare **Arduino** per creare delle **decorazioni luminose personalizzate.**

Arduino è una **piattaforma open source** che permette di creare progetti elettronici e interattivi. Con un po’ di creatività e conoscenze di base di elettronica, è possibile creare dei progetti sorprendenti.

Il **progetto** prevede la creazione di un dispositivo che suona quattro canzoni natalizie, con un LED illuminato per ogni **canzone**. Per selezionare la canzone, viene utilizzato un potenziometro e per confermare la selezione, un pulsante. **Il suono è riprodotto tramite una cassa.**

Il cuore del progetto è costituito da un’Arduino Uno, che viene utilizzato per controllare il sistema audio e **l’illuminazione LED**. Il potenziometro viene collegato ad una delle porte analogiche di Arduino, mentre il pulsante viene collegato ad una porta digitale.

Per quanto riguarda la parte di illuminazione, vengono utilizzati **quattro LED** di diversi colori, collegati ad altrettante porte digitali di **Arduino**. Quando viene selezionata una canzone, il LED corrispondente si illumina per indicare la scelta.

**Tutti i componenti vengono collegati ad una breadboard**, che permette di creare un sistema prototipo senza saldature. In questo modo, è possibile testare il funzionamento del **progetto** prima di assemblarlo in modo definitivo.

Il progetto è molto versatile e **personalizzabile**: è possibile scegliere le canzoni da riprodurre, **sostituire i LED** con altri colori o sostituire il pulsante con un sensore tattile, ad esempio. Inoltre, l’Arduino Uno è solo uno dei tanti modelli disponibili: a seconda delle esigenze, è possibile utilizzare modelli più potenti o con funzionalità diverse.

> Se sei interessato a questo progetto e vuoi realizzarlo da solo, qui di seguito troverai un video tutorial che mostra passo passo come assemblare il circuito e programmare Arduino per la riproduzione delle canzoni.

**Buon divertimento e buone feste con il tuo nuovo progetto di Natale con Arduino!**

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Arduino_Natale.ino**

```cpp
int speakerPin = 4;
int pulsante = 3;
int led1 = 7;
int led2 = 6;
int led3 = 5;
int led4 = 8;
int const potPin=A0;
int potVal;

int switchState = LOW;
boolean buttonClear = true;
int songChoice;
int ledPattern = true;

const int beatLength = 50;

void playTone(int tone, int duration) {
for (long i = 0; i < duration * 1000L; i += tone * 2) {
digitalWrite(speakerPin, HIGH);
delayMicroseconds(tone);
digitalWrite(speakerPin, LOW);
delayMicroseconds(tone);
}
}

void playNote(char note, int duration, boolean sharp) {
char names[] = { 'c', 'd', 'e', 'f', 'g', 'a', 'b', 'C', 'D', 'E', 'F', 'G', 'A', 'B' };
int tones[] = { 1915, 1700, 1519, 1432, 1275, 1136, 1014, 956, 851, 758, 716, 636, 568, 506 };

char names_sharp[] = { 'c', 'd', 'f', 'g', 'a', 'C', 'D', 'F', 'G', 'A' };
int tones_sharp[] = { 1804, 1607, 1351, 1204, 1073, 902, 804, 676, 602, 536 };

if (sharp == false) {
for (int i = 0; i < 14; i++) {
if (names[i] == note) {
playTone(tones[i], duration);
}
}
} else {
for (int i = 0; i < 10; i++) {
if (names_sharp[i] == note) {
playTone(tones_sharp[i], duration);
}
}
}
}

//Introdurre un pulsante
void updateSwitchState() {
int val = digitalRead(pulsante);
if (val == HIGH) {
buttonClear = true;
} else {
if (buttonClear == true) {
if (switchState == LOW) {
switchState = HIGH;
} else {
switchState = LOW;
}
buttonClear = false;
}
}
}

// Far ballare i led a ritmo di musica
void alternateLeds() {
if (ledPattern == true) {
digitalWrite(led1, LOW);
digitalWrite(led2, HIGH);
digitalWrite(led3, LOW);
digitalWrite(led4, HIGH);
ledPattern = false;
} else {
digitalWrite(led1, HIGH);
digitalWrite(led2, LOW);
digitalWrite(led3, HIGH);
digitalWrite(led4, LOW);
ledPattern = true;
}
}

void parseTune(char notes[], int beatLength, boolean loopSong) {
boolean play = true;

for (int i = 0; notes[i] != '.' && play == true; i++) {
updateSwitchState();
if (switchState == LOW) {
play = false;
} else {
if (notes[i] == ',') {

char len[3];
int count = 0;
while (notes[i+1] >= '0' && notes[i+1] <= '9' && count < 2) {
len[count] = notes[i+1];
count++;
i++;
}
len[count] = '\0';
int duration = atoi(len);

delay(duration * beatLength);
} else {
alternateLeds();
char note = notes[i];
boolean sharp;

if (notes[i+1] == '#') {
i++;
sharp = true;
} else {
sharp = false;
}

char len[3];
int count = 0;
while (notes[i+1] >= '0' && notes[i+1] <= '9' && count < 2) {
len[count] = notes[i+1];
count++;
i++;
}
len[count] = '\0';
int duration = atoi(len);

playNote(note, duration * beatLength, sharp);
}

delay(beatLength / 2);
}
}

if (loopSong == false) {
switchState = LOW;
}
}

void playTune (int tune) {
if (tune == 1) { // Jingle Bells
char notes[] = "b4b4b8b4b4b8b4D4g6a2b12,4C4C4C6C2C4b4b4b2b2b4a4a4b4a8D8b4b4b8b4b4b8b4D4g6a2b12,4,C4C4C6C2C4b4b4b2b2D4D4C4a4g12,8.";
parseTune(notes, beatLength, false);
} else if (tune == 2) { // The Holly and the Ivy
char notes[] = "g4g2g2g4E4D4b6g2g2g2g4E4D8D2C2b2a2g4b2b2e2e2d4g2a2b2C2b4a4g8,8.";
parseTune(notes, beatLength * 1.50, false);
} else if (tune == 3) { // we wish you a merry christmas
char notes[] = "d4g4g2a2g2f#2e4c4e4a4a2b2a2g2f#4d4f#4b4b2C2b2a2g4e4d2d2e4a4f#4g8,8.";
parseTune(notes, beatLength * 1.25, false);
} else if (tune == 4) { // Deck the Halls
char notes[] = "D6C2b4a4g4a4b4g4a2b2C2a2b6a2g4f#4g6,2D6C2b4a4g4a4b4g4a2b2C2a2b6a2g4f#4g6,2a6b2C4a4b6C2D4a4b2C#2D4E2F#2G4F#4E4D6,2D6C2b4a4g4a4b4g4E2E2E2E2D6C2b4a4g8,8.";
parseTune(notes, beatLength, false);
}
}

void setup() {
pinMode(speakerPin, OUTPUT);
pinMode(pulsante, INPUT);
pinMode(led1, OUTPUT);
pinMode(led2, OUTPUT);
pinMode(led3, OUTPUT);
pinMode(led4, OUTPUT);
Serial.begin(9600);

}

void loop() {

//Qui scegliamo gli intervalli dei valori che ci fornirà il potenziometro
potVal=analogRead(potPin);
  Serial.print("potVal:");
  Serial.print(potVal);
if (potVal < 388) {
songChoice = 1;
digitalWrite(led1, HIGH);
digitalWrite(led2, LOW);
digitalWrite(led3, LOW);
digitalWrite(led4, LOW);
} else if (potVal < 512) {
songChoice = 2;
digitalWrite(led1, LOW);
digitalWrite(led2, HIGH);
digitalWrite(led3, LOW);
digitalWrite(led4, LOW);
} else if (potVal < 645) {
songChoice = 3;
digitalWrite(led1, LOW);
digitalWrite(led2, LOW);
digitalWrite(led3, HIGH);
digitalWrite(led4, LOW);
} else {
songChoice = 4;
digitalWrite(led1, LOW);
digitalWrite(led2, LOW);
digitalWrite(led3, LOW);
digitalWrite(led4, HIGH);
}

updateSwitchState();
if (switchState == HIGH) {
playTune(songChoice);
}
}
```

@[youtube](uNRA7UORbLk)
