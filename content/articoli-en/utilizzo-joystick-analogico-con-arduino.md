---
titolo: "Guide to using an analog joystick with Arduino: projects and applications"
titoloSeo: "Guide to using an analog joystick with Arduino Uno"
slug: "analog-joystick-arduino-guide"
descrizione: "How to use an analog joystick with Arduino Uno. A complete guide with practical examples, sample code, wiring diagram and video tutorial."
serve: [["Arduino Uno",""],["Analog joystick module","X axis on A0, Y axis on A1, button on pin 2"],["5 jumper wires","5V, GND and the three signals"]]
---

**Arduino** is an open-source prototyping platform that offers **many possibilities for electronic design**, making it possible to build **control devices of all kinds**. One of the most widely used **sensors** is the **analog joystick**, which can provide a variety of information depending on the kind of **project it's used in.**

In this article, we'll see how to use an **analog joystick with Arduino**, and in particular how to **read the analog information the sensor provides.**

The **analog joystick** is an input device that uses two potentiometers to measure the position of the X axis and the Y axis. Depending on the position of the **potentiometers**, the joystick outputs two analog signals that Arduino can read. In addition, **the joystick can be pressed like a button to provide a third, digital signal.**

To get started, we need an **analog joystick, an Arduino** and a few jumper wires. Once the joystick is connected to the Arduino, **we can move on to reading the analog values.**

The following code shows how to read the **X and Y axis values of the analog joystick:**

const int xPin = A0; // definisce la porta analogica per l'asse X
const int yPin = A1; // definisce la porta analogica per l'asse Y

void setup() {
  Serial.begin(9600); // inizializza la comunicazione seriale
}

void loop() {
  int xVal = analogRead(xPin); // legge il valore analogico dell'asse X
  int yVal = analogRead(yPin); // legge il valore analogico dell'asse Y

  Serial.print("x = ");
  Serial.print(xVal);
  Serial.print(", y = ");
  Serial.println(yVal);

  delay(100); // ritarda di 100 millisecondi
}

In this code, we use the **`analogRead()`** function to read the analog values **of the X and Y axes.** We then send these values to the serial monitor using the **`Serial.print()`** function.

After uploading the code **to the Arduino**, we open the serial monitor from the **Tools menu of the Arduino IDE**. Here we should see **the X and Y axis values** changing according to the position of the joystick.

![Analog joystick](/wp-content/uploads/2023/03/joystick-analogico-jpg.webp)

## Wiring

![Arduino joystick wiring](/wp-content/uploads/2023/03/arduino-joystick-collegamento-1024x683.webp)

### Code

The code is below: copy it and paste it into the Arduino IDE.

**JoystickArduino.ino**

```cpp
// Arduino Pin
const int SW_pin = 2; // Pulsante
const int X_pin = 0; // analog pin X output
const int Y_pin = 1; // analog pin Y output

void setup() {
  pinMode(SW_pin, INPUT);
  digitalWrite(SW_pin, HIGH);
  Serial.begin(115200);
}

void loop() {
  Serial.print("Switch:  ");
  Serial.print(digitalRead(SW_pin));
  Serial.print("\n");
  Serial.print("X-axis: ");
  Serial.print(analogRead(X_pin));
  Serial.print("\n");
  Serial.print("Y-axis: ");
  Serial.println(analogRead(Y_pin));
  Serial.print("\n\n");
  delay(500);
}
```

@[youtube](RVleUL6_Q5c)
