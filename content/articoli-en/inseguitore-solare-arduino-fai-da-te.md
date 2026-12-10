---
titolo: "How to build a DIY solar tracker with Arduino Uno"
titoloSeo: "How to build a DIY solar tracker with Arduino Uno"
slug: "diy-arduino-solar-tracker"
descrizione: "Build a solar tracker controlled by Arduino: find out how to make your own DIY project and optimize the efficiency of a solar panel."
serve: [["Arduino Uno",""],["4 photoresistors","on analog inputs A0 to A3"],["4 × 220 Ω resistors",""],["2 servo motors","vertical on pin 9, horizontal on pin 10"],["Solar panel","a small one"],["Breadboard and jumper wires",""],["3D-printed frame","STL files in the link at the bottom"]]
---

An Arduino solar tracker: a quick, efficient project that helps protect the environment. **A solar tracker is not only easy to use, it's also inexpensive.**

Hi everyone, in this new article we're going to build a **solar tracker** using Arduino. Solar trackers are **moving devices** that carry **photovoltaic modules** and let them **follow the sun** along its whole path throughout the day.

A solar tracker is a proper photovoltaic system that lets you **generate electricity** from **renewable sources** at home, but without solar panels installed on the roof of your house.

![Solar tracker 2](/wp-content/uploads/2023/03/inseguitore-solare-arduino-progetti-fai-da-te-2-jpg.webp)

## Why track the sun?

These days it seems you can't walk down the street without coming across a solar panel. Every solar panel you see in your everyday life is in a fixed position; but the easiest way to get more energy out of a solar panel is to make it follow the sun.

> In fact, solar panels that track the sun generate about 35-40% more energy per day than a fixed panel.

Solar trackers are **very common**, yet few people understand the full benefits and the potential drawbacks of the system.

### Advantages

Choosing a solar tracker to generate electricity from renewable sources at home has **many advantages**:

- a solar tracker lets you cut the amount of energy you have to pay for and, as a result, drastically reduce your electricity bill;
- excellent functionality;
- less study needed to work out the positioning;
- the system integrates perfectly and elegantly into your home;
- in spring and summer, between the two equinoxes, the sun rises anywhere from east to north-east and sets anywhere from west to north-west. As a result, a fixed system would lose significant hours of production.

### Disadvantages

- the total amount of solar radiation a photovoltaic system can capture may also be reduced by shading caused by the features of the terrain where the system is installed.

## Why choose a solar tracker?

- a solar tracker can be installed in any urban setting, without using the roof of your house;
- small size, adaptable to any installation setting.

## Let's use it in our homes!

For most applications and for home use, tracking is overkill. That doesn't mean **you can't build your own version at home.**

## Let's see how to build it

### To build this project we need the following materials:

- Arduino UNO;
- 4 x 220 Ω resistors;
- 4 photoresistors;
- 2 servo motors;
- Breadboard;
- Solar panel;

### Wiring

Before wiring everything up, we need to build the structure of our solar tracker. I use AutoCAD for the design, then send everything to the printer.

![DIY Arduino solar tracker project](/wp-content/uploads/2019/03/inseguitore-solare-arduino-progetti-fai-da-te-1-1024x576.webp)

### Code and downloads

[STL file](https://www.thingiverse.com/thing:3484738)

The code is below: copy it and paste it into the Arduino IDE.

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
