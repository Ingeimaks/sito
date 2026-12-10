---
titolo: "How to control a Nema23 with the TB6600 HY-DIV268N-5A using Arduino Uno"
titoloSeo: "Control a Nema23 with TB6600 HY-DIV268N-5A and Arduino"
slug: "nema23-tb6600-hy-div268n-5a-arduino"
descrizione: "Control a Nema23 stepper motor using the TB6600 HY-DIV268N-5A driver with Arduino. Detailed step-by-step guide with wiring diagram."
serve: [["Arduino Uno",""],["TB6600 HY-DIV268N-5A driver","DIR on pin 3, STEP on pin 4, EN on pin 5"],["NEMA 23 stepper motor","2-phase bipolar"],["DC power supply","12 to 42 V, sized for the motor current"],["Jumper wires",""]]
---

Hi everyone, today we'll see how to control a **Nema23** with the **TB6600 HY-DIV268N-5A** driver using our beloved **Arduino Uno**.

## What is the TB6600 HY-DIV268N-5A?

The HY-DIV268N-5A is a PWM-type single-chip bipolar sinusoidal stepper motor driver. A 2-phase bipolar stepper motor can be driven with just a clock signal, with low vibration

This driver uses current-loop microstepping control: the motor's torque ripple is very small and low-speed operation is very smooth. Torque at high speed is much higher than with other two-phase drives, and positioning accuracy is high. It is widely used in engraving machines, CNC machine tools, packaging machines and other equipment that requires high resolution. NEMA17, NEMA23, NEMA24 and NEMA34 stepper motors work perfectly with this HY-DIV268N-5A stepper driver

## Technical specifications

- Single-chip PWM constant-current bipolar sinusoidal stepper motor driver
- Selectable excitation mode (1/1, 1/2, 1/4, 1/8 and 1/16 step)
- Single power supply. Average current control (in 8 steps from 0.2 A to 5 A), two-phase sinusoidal current drive output
- DC 12 ~ 42V
- Single power supply operation
- Optically isolated inputs
- Overvoltage, undervoltage, overcurrent and short-circuit protection
- High starting speed
- High torque at high speed
- Sturdy black plastic case and large black aluminum heat sink
- Mounting holes on the heat sink for fitting the unit into machine panels
- Input voltage DC 8 ~ 50V input (Operating voltage: 12V – 42V)
- Input current from 1 to 5 amps
- Output current: IOUT = 5.0 A (absolute maximum ratings, peak, within 100 ms)
    IOUT = 4.5 A (operating range, maximum value)
- Operating temperature: -10 to 45 ℃
- Storage temperature: -40 ℃ to 70 ℃
- Weight 200 grams

## PINOUT

![MOTOR PINS](/wp-content/uploads/2023/03/PIN.png)

## Useful documents and links

- [TB6600HG datasheet](http://www.kosmodrom.com.ua/pdf/TB6600HG.pdf)
- [GRBL, free CNC control software for Arduino](https://github.com/grbl/grbl)

## Code

The code is below: copy it and paste it into the Arduino IDE.

**Nema23Driver.ino**

```cpp
// defines pins numbers
const int dirPin  = 3;
const int stepPin = 4;
const int enPin   = 5;

void setup() {

  // Sets the two pins as Outputs
  pinMode(stepPin,OUTPUT);
  pinMode(dirPin,OUTPUT);

  pinMode(enPin,OUTPUT);
  digitalWrite(enPin,LOW);

}
void loop() {

  digitalWrite(dirPin,HIGH); // Enables the motor to move in a particular direction
  // Makes 200 pulses for making one full cycle rotation
  for(int x = 0; x < 1600; x++) {
    digitalWrite(stepPin,HIGH);
    delayMicroseconds(500);
    digitalWrite(stepPin,LOW);
    delayMicroseconds(500);
  }
  delay(1000); // One second delay

  digitalWrite(dirPin,LOW); //Changes the rotations direction
  // Makes 400 pulses for making two full cycle rotation
  for(int x = 0; x < 1600; x++) {
    digitalWrite(stepPin,HIGH);
    delayMicroseconds(1000);
    digitalWrite(stepPin,LOW);
    delayMicroseconds(1000);
  }
  delay(1000);

}
```

@[youtube](HbKDtPwZBa8)
