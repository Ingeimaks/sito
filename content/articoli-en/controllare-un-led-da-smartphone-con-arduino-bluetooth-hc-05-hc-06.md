---
titolo: "Controlling an LED from a smartphone with Arduino and Bluetooth HC-05 / HC-06"
titoloSeo: "Control an LED with Arduino Bluetooth HC-05 and HC-06"
slug: "arduino-bluetooth-hc-05-hc-06-led"
descrizione: "A guide to using Arduino and the HC-05 and HC-06 Bluetooth modules to control an LED from a smartphone: projects and applications."
serve: [["Arduino Uno",""],["HC-06 Bluetooth module","an HC-05 also works"],["LED",""],["220 Ω resistor",""],["Android phone or tablet","with the app made in MIT App Inventor"],["Breadboard and jumper wires",""]]
---

Hi everyone, in this article we're going to set up a connection between **Arduino and an Android smartphone** using Bluetooth **(Hc-05, Hc-06)**, and we'll also build an app with **MITAppInventor2**.

## How does Bluetooth technology work?

A **Bluetooth** connection is a system that uses short-range radio waves. The **connection** system, which is used to link two devices, relies on short-range radio waves that consume very little power. **Bluetooth technology** uses the **2.45 gigahertz (GHz)** frequency band. With Bluetooth, **to give another example, you can connect your smartphone to a speaker and stream music.**

The signal usually doesn't reach beyond **10 meters**, although the latest devices can provide coverage of up to **50 meters**. The Bluetooth network is not subject to frequency interference. The **radio transmission** system uses a technique known as frequency hopping spread spectrum. In other words, the **band** is split into **79 channels, with 1600 transmission hops** per second.

The technology is built on the "**master-slave**" system: the first refers to the central device, the second to all the others connected to the "**master**". After this first contact, to pair two devices the connection asks the "slave" to enter the code that identifies the master. At this point a **Personal Area Network (PAN)** is created, the private network that will allow, going back to the earlier example, the two smartphones to exchange data.

## How does the connection work in the Arduino world?

As we've seen, a **Bluetooth** connection needs either a master or a slave Bluetooth module. In the Arduino world there are two Bluetooth modules, **HC-06 and HC-05**, one **slave** and the other **master** … but what are the differences?

### Differences between HC-05 and HC-06

The two devices are very similar. In most cases you can pick either one. The only differences worth noting are:

**The HC-05** can be set as master, **while the HC-06 is slave only**. This means both can receive connections but only **the HC-05 can start one.**

The HC-06 is always in **AT mode** when it isn't connected to another device, **while the HC-05** has to be switched into it **by sending 3.3 volts** to the special "key" pin **(breakout boards usually have a "Key" pin or a button to press)**.

The pinout is different (meaning the pinout of the module itself, of course, not of the breakout board).

### Power supply

The modules must be **powered at 3.3V**. The most common breakout boards also allow other supply voltages through a voltage regulator, but the logic levels are always **3.3V**.

### Hc-06 pins

The **HC-06 module** has six pins (KEY, RX, TX, VCC, GND, STATE):

- KEY: used to set the module up for communication via AT commands;
- RX and TX: the pins used for exchanging data;
- Vcc and GND: power pins of the HC-05 or HC-06 module, from 3.3 to 6 Volts;
- STATE: output pin that goes from LOW to HIGH when the module is connected.

> If we connect the Bluetooth module to the TX RX pins, we have to disconnect it when uploading the sketch, because those are the pins that carry the serial communication data, and they are the same ones used by the USB cable when we reprogram Arduino. One tip to get around this problem: you can emulate Arduino's TX RX on other pins, for example 3 and 4… to find out how, I recommend watching the video tutorial below or reading on.

## What you need

- Arduino Uno;
- HC-06 Bluetooth module, on Amazon if you want it quickly and don't mind spending a bit more. An HC-05 works too;
- An LED;
- A 220 Ω resistor;
- An Android smartphone or tablet;
- Breadboard;
- M-M F-F M-F jumper wires;

## Bluetooth wiring using TX RX

![Hc-06 TX RX](/wp-content/uploads/2023/03/arduino-collegamento-bluetooth-hc-06-hc-05.png)

![Arduino HC-05/06](/wp-content/uploads/2023/03/arduino-bluetooth-hc-06-hc-05-1024x640.png)

## Bluetooth wiring without TX RX

![Arduino rx tx HC 05/06](/wp-content/uploads/2023/03/arduino-collegamento-rx-tx-bluetooth.png)

![Arduino HC-05/06](/wp-content/uploads/2023/03/arduino-bluetooth-hc-05-hc-06.png)

## Code and downloads

The code is below: copy it and paste it into the Arduino IDE.

**Bluetooth_HC-06_Senza_Usare TXRX.ino**

```cpp
#include <SoftwareSerial.h>

int txPin = 3;
int rxPin = 2;
SoftwareSerial bluetooth(rxPin, txPin);

char data = 0;

void setup()
{
  Serial.begin(9600); //set baud rate
  bluetooth.begin(9600); //set baud rate
  pinMode(13, OUTPUT);   //Setta il pin del led ad output
}

void loop()
{
   if(bluetooth.available() > 0){
    data = bluetooth.read();        //Legge il dato in arrivo e lo mette in data
    Serial.println(data);          //Stampa il valore del dato nel Serial monitor (per vederlo ricordate di impostare il baund a 9600)

    if(data == 'O'){             //Se il dato ricevuto è 1, allora...
      digitalWrite(13, HIGH);       //...accendi il led
      Serial.println("LED Acceso");
    }
    else if(data == '0'){       // Altrimenti se è 0 ...
      digitalWrite(13, LOW);        //...spegni il led
      Serial.println("LED Spento");

    }
  }

}
```

**Bluetooth_HC-06_TXRX.ino**

```cpp
char data = 0;

void setup(){
  Serial.begin(9600);   //Setta il baund per la trasmissione seriale
  pinMode(13, OUTPUT);   //Setta il pin del led ad output
}

void loop(){

  if(Serial.available() > 0){
    data = Serial.read();        //Legge il dato in arrivo e lo mette in data
    Serial.println(data);          //Stampa il valore del dato nel Serial monitor (per vederlo ricordate di impostare il baund a 9600)

    if(data == '1'){             //Se il dato ricevuto è 1, allora...
      digitalWrite(13, HIGH);       //...accendi il led
      Serial.println("LED Acceso");
    }
    else if(data == '0'){       // Altrimenti se è 0 ...
      digitalWrite(13, LOW);        //...spegni il led
      Serial.println("LED Spento");

    }
  }

}
```

[App Inventor](https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=835377224499-p6kuf1tm823g8vmvkpl7urs5r0gfasns.apps.googleusercontent.com&scope=openid%20email&redirect_uri=https://login.appinventor.mit.edu/return&state=e6083ae5-0681-49f5-811e-c2cf9680a629&nonce=c115cc4b-5654-48da-9878-4f7c36e9ae34&)

[APK file](https://www.mediafire.com/file/4q4mglgq9pi1m12/Ingeimaks_Arduino.apk/file)

@[youtube](7nvKtCF8yic)
