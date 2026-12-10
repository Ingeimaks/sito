---
titolo: "How to make a DIY game with Arduino"
titoloSeo: "How to make a DIY Arduino buzz wire game"
slug: "diy-arduino-buzz-wire-game"
descrizione: "Make a fun DIY game with Arduino Nano using a buzz wire. Follow the tutorial to find out how to create your own custom game."
serve: [["Arduino Nano",""],["16×2 LCD display","on pins 7, 6, 5, 4, 3 and 2"],["Aluminium wire","for the track and the wand"],["Push button","on pin 10"],["Piezo","the buzzer"],["2 LEDs",""],["220 Ω and 10 kΩ resistors",""],["Breadboard and jumper wires","male-male and male-female"],["Pliers","to bend the wire"]]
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

## How the game works

The aluminium wire track and the wand with the loop form a switch: when the loop touches the wire the circuit closes and Arduino reads it on **pin 9**. The button on **pin 10** starts the game and signals that you reached the end of the track.

The sketch follows these steps:

1. at power-on the display shows "START GAME !" and then "PREMI IL BOTTONE PER INIZIARE" (press the button to start);
2. once the button is pressed the game starts and the error count appears on the second row;
3. every time the loop touches the wire the count goes up by one, then the game waits a second: this way a single touch is not counted several times;
4. at the **third error** "GAME OVER !" appears;
5. if you press the button before the third error, "HAI VINTO !" (you won) appears and the count starts again from zero.

## Wiring

| Part | Arduino Nano pin |
| --- | --- |
| LCD display (RS, E, D4, D5, D6, D7) | 7, 6, 5, 4, 3, 2 |
| Wand with loop | 9 |
| Push button | 10 |

The wand and the button are read as plain inputs: the **10 kΩ** resistors go between each pin and GND, so the value stays at zero when there is no contact. Without them the game counts random errors.

## Building tips

- Bend the wire with the pliers without making the curves too tight, otherwise it is impossible to get through.
- The loop on the wand should be only slightly wider than the wire: the tighter it is, the harder the game.
- Insulate the start and the end of the track with tape, where the wand rests.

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
