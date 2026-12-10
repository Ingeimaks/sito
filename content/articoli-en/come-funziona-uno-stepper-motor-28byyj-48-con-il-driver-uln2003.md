---
titolo: "How a 28BYJ-48 stepper motor works with the ULN2003 driver"
titoloSeo: "How to use the 28BYJ-48 stepper motor with the ULN2003"
slug: "28byj-48-stepper-motor-uln2003-driver"
descrizione: "Find out how the 28BYJ-48 stepper motor works together with the ULN2003 driver and learn how to control its movement precisely with Arduino."
serve: [["Arduino Uno",""],["28BYJ-48 stepper motor","5 V version"],["ULN2003 driver board","IN1–IN4 on pins 8, 9, 10 and 11"],["Jumper wires",""]]
---

Hi Makers, today we'll see how to control a **28BYJ-48 stepper motor** with the **ULN2003 driver board and Arduino**.
The 28BYJ-48 is one of the cheapest stepper motors you can find. Although it isn't super accurate or powerful, it's a great motor to use for smaller projects or if you just want to learn about stepper motors.

The popular control modes for a stepper motor are full step and half step. Full step can be divided into 2 types: one-phase and two-phase.

**Half-step mode** is a combination of the two full-step modes (one-phase and two-phase). This mode increases accuracy by dividing each step by 2. Its power requirement sits between the one-phase and two-phase modes, and the torque is in between as well.

> Build a complete automation system! If you're using the 28BYJ-48 stepper motor with the ULN2003 driver, you might also be interested in finding out how to use Arduino Uno in Deep Sleep mode to save power. [Read our guide and find out how to optimize the energy efficiency of your next automation project.](/come-creare-una-pedaliera-joystick-con-arduino-uno-cambio-sequenziale-library-unojoy/)

A unipolar stepper motor usually has 5 wires: one for the motor power supply and the others for the coils. This motor has 4 coils.

There are 4 coils: A, B, C and D. These coils have a common point, labeled Motor Supply in the figure, which is connected to the positive terminal of the power source. The other coil terminals are connected to a motor driver. Here is the **link** to buy it =

A unipolar stepper motor can be driven with the **L293D** motor driver or the ULN2003A Darlington transistor array IC. In this example I'll use the **ULN2003A** chip (or ULN2004).

In full-step control mode, two windings are always energized at the same time according to the following table, where 1 means the coil is energized and 0 means it is not energized (both directions are shown):

## Wiring diagram

![stepper motor wiring](/wp-content/uploads/2023/03/cablaggio-jpg.webp)

## Code

The code is below: copy it and paste it into the Arduino IDE.

**Stepper_Arduino_Ingeimaks.ino**

```cpp
#include <Stepper.h>
Stepper myStepper(2048, 11, 9, 10, 8);
void setup() {
myStepper.setSpeed(10);
}
void loop() {
float gradi = 20;
gradi = map(gradi, 0, 360, 0, 2048);
myStepper.step(gradi);
delay(1000);
myStepper.step(-gradi);
delay(1000);
}
```

@[youtube](OsAIcfPWjlg)
