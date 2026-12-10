---
titolo: "Come realizzare un gioco con Arduino fai da te"
titoloSeo: "Come realizzare un gioco con Arduino FAI DA TE"
data: "2020-02-22T10:30:00"
aggiornato: "2023-03-12T18:34:50"
categorie: ["progetti-arduino"]
descrizione: "Realizza un divertente gioco con Arduino utilizzando un buzzer wire. Segui il tutorial per scoprire come creare il tuo gioco personalizzato"
copertina: "/wp-content/uploads/2023/03/il-miglior-gioco-con-arduino.png"
serve: [["Arduino Nano",""],["Display LCD 16×2","sui pin 7, 6, 5, 4, 3 e 2"],["Filo di alluminio","per il percorso e per l'asta"],["Pulsante","sul pin 10"],["Piezo","il cicalino"],["2 LED",""],["Resistenze da 220 Ω e da 10 kΩ",""],["Breadboard e cavetti","maschio-maschio e maschio-femmina"],["Pinze","per piegare il filo"]]
---

Ciao a tutti oggi realizziamo il gioco chiamato **Buzz wire with score counter** con Arduino NANO

La struttura ed i file STL li potete scaricare [QUI](https://bit.ly/2HNceZ2).Questo gioco a filo di ronzio consente all’utente di sfidare la propria mano ferma. L’obiettivo è quello di portare la maniglia di gioco da un lato all’altro del labirinto senza toccarlo.

## Materiali

- Arduino Nano;
- Breadboard;
- Piezo;
- Filo di alluminio;
- Pinze;
- 2 LED;
- Fili M-M;
- Fili M-F;
- LCD;
- Button;
- Resistenze 220 Ohm – 10K;

## Come funziona il gioco

Il percorso in filo di alluminio e l'asta con l'anello formano un interruttore: quando l'anello tocca il filo il circuito si chiude e Arduino lo legge sul **pin 9**. Il pulsante sul **pin 10** serve a iniziare la partita e a segnalare che hai finito il percorso.

Lo sketch segue questi passi:

1. all'accensione il display mostra "START GAME !" e poi "PREMI IL BOTTONE PER INIZIARE";
2. premuto il pulsante parte la partita e sulla seconda riga compare il conto degli errori;
3. ogni volta che l'anello tocca il filo il conto sale di uno, poi il gioco aspetta un secondo: così un solo tocco non viene contato più volte;
4. al **terzo errore** compare "GAME OVER !";
5. se premi il pulsante prima del terzo errore compare "HAI VINTO !" e il conto riparte da zero.

## Collegamenti

| Componente | Pin di Arduino Nano |
| --- | --- |
| Display LCD (RS, E, D4, D5, D6, D7) | 7, 6, 5, 4, 3, 2 |
| Asta con anello | 9 |
| Pulsante | 10 |

L'asta e il pulsante sono letti come ingressi semplici: le resistenze da **10 kΩ** vanno tra ciascun pin e GND, così il valore resta a zero quando non c'è contatto. Senza, il gioco conta errori a caso.

## Consigli per la costruzione

- Piega il filo con le pinze senza fare curve troppo strette, altrimenti è impossibile passarci.
- L'anello dell'asta deve essere poco più largo del filo: più è stretto, più il gioco è difficile.
- Isola con del nastro l'inizio e la fine del percorso, dove l'asta si appoggia a riposo.

## Codice e download

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**CodeGame.ino**

```cpp
#include <LiquidCrystal.h>
LiquidCrystal lcd(7, 6, 5, 4, 3, 2);

int Stato_Bottone = 0;
int Pin_Bottone = 10;
int errori = 0;
int Pin_Asta = 9;
int Stato_Asta = 0;

void setup()
{

  pinMode(Pin_Asta, INPUT);
  pinMode(Pin_Bottone, INPUT);

  Serial.begin(9600);

  lcd.begin(16, 2);
  lcd.setCursor(0, 0);
  lcd.print("START GAME !");
  delay(3000);
  lcd.clear();

  do{

  lcd.setCursor(0, 0);
  lcd.print("PREMI IL BOTTONE");
  lcd.setCursor(0, 1);
  lcd.print("PER INIZIARE");
  Stato_Bottone = digitalRead(Pin_Bottone);
  Serial.println(Stato_Bottone);

  }while(Stato_Bottone == 0);

  Stato_Bottone = 0;

  delay(1500);
}

void loop()
{

  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("START !");
  lcd.setCursor(0, 1);
  lcd.print("ERRORI = ");
  lcd.setCursor(9, 1);
  lcd.print(errori);

  do{

  Stato_Asta = digitalRead(Pin_Asta);

  if(Stato_Asta == 1){
  errori=errori+1;
  lcd.setCursor(9, 1);
  lcd.print(errori);
  delay(1000);
  Stato_Asta=0;
  }

  Stato_Bottone = digitalRead(Pin_Bottone);

  if(Stato_Bottone == 1){
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("HAI VINTO !");
  errori = 0;
  delay(3000);
  loop();
  }

  }while(errori < 3);

  lcd.clear();

  lcd.setCursor(0, 0);
  lcd.print("GAME OVER !");
  Stato_Bottone = 0;
  errori = 0;

 delay(2000);

}
```

[Gli altri file del progetto](https://www.mediafire.com/file/thv9eilnqm99flq/FILE_GAME_BUZZ_WIRE_INGEIMAKS.rar/file)

@[youtube](wuyhGDj4yaY)
