---
titolo: "How to make a DIY game with Arduino"
titoloSeo: "How to make a DIY Arduino buzz wire game"
slug: "diy-arduino-buzz-wire-game"
descrizione: "Make a fun DIY game with Arduino Nano using a buzz wire. Follow the tutorial to find out how to create your own custom game."
---

Hi everyone, today we're making the game called **Buzz wire with score counter** with Arduino NANO

You can download the structure and the STL files [HERE](https://bit.ly/2HNceZ2). This buzz wire game lets the player put their steady hand to the test. The aim is to take the game handle from one side of the maze to the other without touching it.

## Materials

- Arduino Nano;
- Breadboard;
- Piezo;
- Aluminium wire;
- Pliers;
- 2 LEDs;
- M-M jumper wires;
- M-F jumper wires;
- LCD;
- Button;
- 220 Ohm – 10K resistors;

## Code and downloads

The code is below: copy it and paste it into the Arduino IDE.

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

[The other project files](https://www.mediafire.com/file/thv9eilnqm99flq/FILE_GAME_BUZZ_WIRE_INGEIMAKS.rar/file)

@[youtube](wuyhGDj4yaY)
