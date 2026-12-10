---
titolo: "Come costruire un inseguitore solare con Arduino Uno fai da te"
titoloSeo: "Come costruire un inseguitore Solare con Arduino uno fai-da-te"
data: "2019-03-13T10:05:00"
aggiornato: "2023-03-26T18:46:40"
categorie: ["progetti-arduino"]
descrizione: "Realizzazione di un inseguitore solare controllato da Arduino: scopri come costruire il tuo progetto fai-da-te per ottimizzare l'efficienza"
copertina: "/wp-content/uploads/2023/03/inseguitore-solare-arduino-ita.png"
serve: [["Arduino Uno",""],["4 fotoresistenze","sugli ingressi analogici da A0 ad A3"],["4 resistenze da 220 Ω",""],["2 servomotori","verticale sul pin 9, orizzontale sul pin 10"],["Pannello solare","piccolo"],["Breadboard e cavetti",""],["Struttura stampata in 3D","file STL nel link in fondo"]]
---

Inseguitore Solare Arduino, un progetto rapido ed efficiente per la salvaguardia dell’ambiente.**Solar tracker non solo è facile da usare ma è anche poco costoso.**

Ciao a tutti, in questo nuovo articolo andremo a realizzare un **Solar Tracker** (“Inseguitore solare”) utilizzando Arduino. Gli inseguitori solari sono **dispositivi mobili** sui quali sono montati i **moduli fotovoltaici**, questi ultimi permettono di **inseguire il sole** durante tutto il suo percorso nell’arco dell’intera giornata.

Il solar tacker è un vero e proprio impianto fotovoltaico che permette di **produrre energia elettrica** da **fonti rinnovabili** nella propria abitazione ma senza pannelli solari installati sul tetto della vostra casa.

![Inseguitore solare 2](/wp-content/uploads/2023/03/inseguitore-solare-arduino-progetti-fai-da-te-2-jpg.webp)

## Perchè monitorare il sole?

Sembra che in questi giorni non si possa camminare per strada senza imbattersi in un pannello solare. Ogni pannello solare che vedi nella tua vita quotidiana è in una posizione fissa; ma il modo più semplice per ottenere più energia da un pannello solare è far sì che segua il sole.

> Infatti i pannelli solari che tracciano il sole generano circa il 35-40% di energia in più al giorno rispetto a un pannello fisso.

Gli inseguitori solari sono **molto diffusi**, nonostante ciò pochi comprendono i benefici completi e i potenziali svantaggi del sistema.

### Vantaggi

Scegliere un inseguitore solare per la produzione di energia elettrica da fonti rinnovabili nella propria casa presenta **numerosi vantaggi**:

- il solar tacker consente di abbattere il consumo di energia a pagamento e di conseguenza di ridurre drasticamente i costi sulla bolletta elettrica;
- ottima funzionalità;
- riduzione degli studi per il posizionamento;
- perfetta integrazione ed eleganza dello stesso impianto nella vostra casa;
- nel periodo della primavera ed estate, compreso fra i due equinozi, il sole sorge variabilmente da Est a Nord-Est e tramonta da Ovest a Nord-Ovest. Conseguentemente un impianto fisso perderebbe significative ore di produzione.

### Svantaggi

- l’ammontare totale di radiazione solare captabile da un sistema fotovoltaico potrebbe essere ridotta anche a causa degli ombreggiamenti dovuti alle caratteristiche del terreno su cui il sistema stesso è installato.

## Perchè scegliere un inseguitore solare?

- installazione del solar tracker in qualsiasi contesto urbano, senza sfruttare il tetto della vostra casa;
- dimensioni ridotte e adattabili ad ogni contesto di installazione.

## Utilizziamolo nelle nostre case!

Per la maggior parte delle applicazioni e l’uso domestico, il tracciamento è eccessivo.Questo non significa che non **puoi creare la tua versione a casa.**

## Vediamo come si costruisce

### Per realizzare questo progetto abbiamo bisogno dei seguenti materiali:

- Arduino UNO;
- 4 Resistenze da 220 Ω;
- 4 Fotoresistenze;
- 2 Servomotori;
- Breadboard;
- Pannello Solare;

### Collegamento

Prima di effettuare il collegamento bisogna realizzare la struttura del nostro Solar Tracker. Per la progettazione vado ad utilizzare Autocad, poi mando tutto in stampa.

![inseguitore-solare-arduino-progetti-fai-da-te](/wp-content/uploads/2019/03/inseguitore-solare-arduino-progetti-fai-da-te-1-1024x576.webp)

### Codice e download

[File STL](https://www.thingiverse.com/thing:3484738)

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Solar_Tracker_Arduino.ino**

```cpp
//Ingeimaks
#include <Servo.h>
//definiamo i servomotori orizzontale e verticale
Servo servohori;
int servoh = 0;
int servohLimitHigh = 160;
int servohLimitLow = 60;

Servo servoverti;
int servov = 0;
int servovLimitHigh = 160;
int servovLimitLow = 60;
//Pin fotoresistenze
int ldrtopl = 2; //top left
int ldrtopr = 1; //top right
int ldrbotl = 3; // bottom left
int ldrbotr = 0; // bottom right

 void setup ()
 {
  servohori.attach(10);
  servohori.write(60);
  servoverti.attach(9);
  servoverti.write(60);
  Serial.begin(9600);
  delay(500);

 }

void loop()
{
  servoh = servohori.read();
  servov = servoverti.read();
  //Valore Analogico delle fotoresistenza
  int topl = analogRead(ldrtopl);
  int topr = analogRead(ldrtopr);
  int botl = analogRead(ldrbotl);
  int botr = analogRead(ldrbotr);
  // Calcoliamo una Media
  int avgtop = (topl + topr) ; //average of top
  int avgbot = (botl + botr) ; //average of bottom
  int avgleft = (topl + botl) ; //average of left
  int avgright = (topr + botr) ; //average of right

  if (avgtop < avgbot)
  {
    servoverti.write(servov +1);
    if (servov > servovLimitHigh)
     {
      servov = servovLimitHigh;
     }
    delay(10);
  }
  else if (avgbot < avgtop)
  {
    servoverti.write(servov -1);
    if (servov < servovLimitLow)
  {
    servov = servovLimitLow;
  }
    delay(10);
  }
  else
  {
    servoverti.write(servov);
  }

  if (avgleft > avgright)
  {
    servohori.write(servoh +1);
    if (servoh > servohLimitHigh)
    {
    servoh = servohLimitHigh;
    }
    delay(10);
  }
  else if (avgright > avgleft)
  {
    servohori.write(servoh -1);
    if (servoh < servohLimitLow)
     {
     servoh = servohLimitLow;
     }
    delay(10);
  }
  else
  {
    servohori.write(servoh);
  }
  delay(50);
}
```

@[youtube](2d-zdPHADgQ)
