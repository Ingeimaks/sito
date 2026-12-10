---
titolo: "Rotary encoders vs potentiometers: let's clear things up"
titoloSeo: "Difference between rotary encoders and potentiometers"
slug: "rotary-encoders-vs-potentiometers"
descrizione: "What a rotary encoder is, how it works and how it differs from a potentiometer, with the wiring diagram to connect it to Arduino."
---

Hi everyone, makers, today we'll see what a **rotary encoder** is and how it differs from a **potentiometer**.

A rotary encoder is a type of **position sensor** that converts the angular position (rotation) of a knob into an output signal that is used to determine the **direction in which the knob is being turned.**

## Rotary encoders vs potentiometers

The difference is that a potentiometer outputs **analog signals** while an encoder provides **digital signals (0-1);**

When we turn a potentiometer we increase **or decrease a value**, so inside it there is a **resistor**. Encoders, on the other hand, don't detect position directly: they send pulses. One fundamental difference is in the rotation: **standard potentiometers are limited**, meaning we can turn them up to a certain point and no further, while an encoder can be **turned endlessly.**

If you want to **buy them, here is the Amazon link** for both potentiometers and encoders.

## How rotary encoders work

Inside the encoder there is a slotted disc connected to the common GND pin C, and two contact pins A and B, as shown below.

![rotary encoder structure](/wp-content/uploads/2023/03/rotary-encoder-internal-structure.png)

When you turn the knob clockwise, pin A connects first, followed by pin B. When you turn the knob counterclockwise, pin B connects first, followed by pin A.

By tracking when each pin connects to and disconnects from **GND**, we can use these signal changes to determine which direction the knob is being turned. You can do this simply by looking at the state of B when A changes state.

**if B != A, the knob was turned clockwise.**

![Rotary encoder output two Arduino Uno](/wp-content/uploads/2023/03/encoder-vs-potenziometro-uno.png)

**if B = A, the knob was turned counterclockwise.**

![Rotary encoder output](/wp-content/uploads/2023/03/encoder-vs-potenziometro-due.png)

## Wiring: connecting the rotary encoder to Arduino

![Rotary encoder Arduino](/wp-content/uploads/2023/03/Rotary-encoder-arduino-1024x783.png)

## Download

[Arduino files](https://www.mediafire.com/file/xgo13shdqpgwuih/Encoder.rar/file)

@[youtube](aKcsAv0pgSI)
