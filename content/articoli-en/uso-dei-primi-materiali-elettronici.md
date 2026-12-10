---
titolo: "Using your first electronic components with Arduino Uno"
titoloSeo: "Using your first electronic components with Arduino Uno"
slug: "first-electronic-components-arduino-uno"
descrizione: "How to use your first electronic components with Arduino Uno in this step-by-step tutorial. Learn to use LEDs, resistors and sensors."
serve: [["Arduino Uno",""],["LED",""],["220 Ω resistor",""],["Breadboard",""],["Male-male jumper wires",""],["USB cable",""]]
---

Hi everyone, lighting up an LED with Arduino is one of the first projects many electronics and programming enthusiasts try. In this article, we'll explain how to light up an LED using Arduino Uno.

Arduino Uno is an open-source microcontroller board that's very popular with makers and electronics enthusiasts. One of its main features is that it can control electronic devices such as LEDs, motors and sensors.

To light up an LED with Arduino, we'll need just a few electronic components:

- an Arduino Uno board;
- an LED;
- a 220 Ohm resistor;
- a breadboard (or a prototyping board);
- some male-to-male jumper wires.

Once we've gathered the components, we follow these steps:

1. Connect the anode of the LED (the longer leg) to pin 13 of the Arduino board.
2. Connect the cathode of the LED (the shorter leg) to the 220 Ohm resistor.
3. Connect the other end of the resistor to GND on the Arduino board.
4. Connect the Arduino board to the computer using a USB cable.
5. Open the Arduino IDE on the computer and select the correct board model and port from the Tools menu options.
6. Write the following code in the sketch:

void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(1000);
  digitalWrite(13, LOW);
  delay(1000);
}

7. Press the Upload button to upload the code to the Arduino board.
8. The LED should now blink at one-second intervals.

The code works like this: the `setup()` function sets pin 13 as an output (OUTPUT), while the `loop()` function alternates turning the LED on and off using the `digitalWrite()` and `delay()` functions. The `digitalWrite()` function set to HIGH turns the LED on, while the function set to LOW turns it off.

In short, lighting up an LED with Arduino is a simple, fun project for starting to experiment with electronics and programming. With a few components and a bit of code, you can create a circuit that turns an LED on and off.

Here's a video showing the process of lighting up an LED with Arduino:

@[youtube](ZNuj17aEBls)
