---
titolo: "How to use Arduino Uno in deep sleep"
titoloSeo: "Arduino Uno in deep sleep: a guide to saving power"
slug: "arduino-uno-deep-sleep"
descrizione: "How to make the most of Arduino Uno's Deep Sleep mode to reduce the microcontroller's power consumption. Read the full guide."
serve: [["Arduino Uno","a Nano or Pro Mini also works, same microcontroller"],["Push button","on an external interrupt pin, to wake it up"],["Breadboard and jumper wires",""]]
---

Hi everyone, Makers, today we'll see how to use Arduino Uno in **Deep Sleep.**
When working with **Arduino Uno**, power consumption is always an issue to keep in mind, especially if you're using batteries or other **limited power sources**. Fortunately, there is a solution that can help greatly reduce the power consumption of **Arduino Uno**: sleep mode, or "**Deep Sleep**".

Sleep mode lets you **stop or switch off the unused modules** in the microcontroller, significantly reducing power consumption. In this mode, all unnecessary components such as sensors or actuators are turned off, and the MCU (microcontroller unit) **enters a low-power state**.

One of the main characteristics of **Deep Sleep** mode is that the only way to wake **the Arduino** is through an external trigger, such as pressing a button. This means that, unlike the other **sleep modes**, in which the Arduino can be woken by a timer or an interrupt, in **Deep Sleep mode the Arduino** cannot be woken except by an external trigger.

**The Arduino Uno**, like other boards such as **the Arduino Nano or Pro-Mini**, has an ATmega328P microcontroller that supports Deep Sleep mode. **In addition, the ATmega328P has a Brown-out Detector (BOD) that monitors the supply voltage during sleep mode.** This way, if the supply voltage drops below the set threshold, the ATmega328P goes into reset, **preventing damage to the microcontroller**.

> If you're interested in saving power with Arduino Uno, you might also be curious to learn more about building a [joystick pedal set with a sequential shifter.](/come-creare-una-pedaliera-joystick-con-arduino-uno-cambio-sequenziale-library-unojoy/) Read our article on how to use the UnoJoy library and find out how to build this exciting project for your driving simulator!

To use **Deep Sleep mode on Arduino Uno**, you need to follow these steps:

1. **Disable** all unused modules: before putting **Arduino into Deep Sleep mode**, you need to disable all unused modules, such as sensors or actuators, to reduce power consumption.
2. **Configure** the external interrupt pin: the external interrupt pin is the pin that is monitored to wake **Arduino from Deep Sleep mode.** This pin must be configured as an input, and the interrupt trigger mode must be set **(for example LOW, HIGH or CHANGE).**
3. Configure the interrupt timer: if you want **the Arduino** to wake up automatically after a certain amount of time, you can use the interrupt timer to set the waiting time before entering **Deep Sleep** mode.
4. Put the Arduino into **Deep Sleep mode:** finally, you can put the Arduino into Deep Sleep mode using the **sleep\_mode() function**, which puts the microcontroller to sleep. **The Arduino will stay in this mode until the external interrupt pin is triggered.**

## Wiring diagram

![Arduino Uno Deep Sleep](/wp-content/uploads/2023/03/arduino_uno-1024x558.png)

## Download

[Arduino files](https://www.mediafire.com/file/mx1jbmiuyhzhhya/Arduino_Deep_Sleep.rar/file)

@[youtube](Z3ieA2V75tM)
