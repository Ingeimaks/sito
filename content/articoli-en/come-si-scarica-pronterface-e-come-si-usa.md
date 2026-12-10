---
titolo: "How to download Pronterface and use it on Windows"
titoloSeo: "How to download Pronterface and use it on Windows"
slug: "pronterface-download-and-use-windows"
descrizione: "Pronterface is open-source software for controlling a 3D printer through a graphical interface. Here is how to use it with Arduino and stepper motors."
serve: [["Arduino Uno","or a similar board"],["Stepper motor driver module","for example A4988 or DRV8825"],["One or more stepper motors",""],["Power supply","for the board and for the driver"],["Computer with Pronterface",""]]
---

Hi everyone, **Pronterface** is **open-source software** that lets you control and manage a 3D printer through a graphical interface. However, **Pronterface** can also be used to control stepper motors connected to an **Arduino board**, for example to build **a robot or a motion control device.**

In this article, we'll explain how to use **Pronterface with Arduino to control stepper motors.**

To use Pronterface with Arduino, we'll need a few **electronic components**:

- an Arduino Uno board (or similar);
- a stepper motor driver module (for example, the A4988 module or the DRV8825 module);
- one or more stepper motors;
- a power supply for the Arduino board and the driver module.

Once we have the **components**, we follow these steps:

1. Connect the driver module to the stepper motor following the module's wiring diagram (available online).
2. Connect the driver module to the Arduino board as follows:
    -   The driver module's IN1 pin to pin 8 on the Arduino board;
    -   The driver module's IN2 pin to pin 9 on the Arduino board;
    -   The driver module's IN3 pin to pin 10 on the Arduino board;
    -   The driver module's IN4 pin to pin 11 on the Arduino board;
    -   The driver module's EN pin to pin 7 on the Arduino board;
    -   The driver module's VCC pin to the power supply;
    -   The driver module's GND pin to the Arduino board's GND and to the power supply.
3. Connect the power supply to the Arduino board and the driver module.
4. Load the sketch (code) into the Arduino IDE software. A simple sketch that makes the stepper motor move back and forth is the following:

const int stepPin = 8;
const int dirPin = 9;
const int stepsPerRevolution = 200;  // Numero di passi per una rivoluzione completa del motore

void setup() {
  pinMode(stepPin, OUTPUT);
  pinMode(dirPin, OUTPUT);
}

void loop() {
  digitalWrite(dirPin, HIGH);  // Impostare la direzione del motore (in avanti o indietro)
  for(int i = 0; i < stepsPerRevolution; i++) {
    digitalWrite(stepPin, HIGH);
    delayMicroseconds(500);
    digitalWrite(stepPin, LOW);
    delayMicroseconds(500);
  }
  delay(1000);  // Attendi un secondo
  digitalWrite(dirPin, LOW);  // Inverti la direzione del motore
  for(int i = 0; i < stepsPerRevolution; i++) {
    digitalWrite(stepPin, HIGH);
    delayMicroseconds(500);
    digitalWrite(stepPin, LOW);
    delayMicroseconds(500);
  }
  delay(1000);  // Attendi un secondo
}

5. Upload the sketch to the Arduino board using the Arduino IDE software.
6. Open Pronterface on your computer and connect the Arduino board through the correct serial port.
7. Once connected, the Pronterface prompt will ask us to enter some commands. In our case, we want to make the stepper motor move. So we enter the following commands:
    -   `M17`: enables the motors
    -   `M106 S255`: turns the motor on at full speed
    -   `M106 S0`: turns the motor off
8. Pronterface will give us a prompt where we can enter these commands. We enter the first command (`M17`) to enable the motors, then we enter the commands to make the motor move back and forth, as in the following example:
9. The stepper motor should move back and forth as expected. You can change the motor's speed and direction by changing the command parameters.

In conclusion, using **Pronterface with Arduino** to control stepper motors may seem complex, but with the right attention to detail it's fairly simple. By following the **steps** described above and using the right sketch, **you'll be able to get your stepper motor moving in a few minutes.**

@[youtube](stJ-pjg3NqI)
