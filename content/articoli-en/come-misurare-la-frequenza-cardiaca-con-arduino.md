---
titolo: "How to measure heart rate with Arduino and the XD-58C sensor"
titoloSeo: "How to measure heart rate with Arduino and the XD-58C"
slug: "measure-heart-rate-arduino-xd-58c"
descrizione: "Measure your heart rate with Arduino and the XD-58C sensor. Find out how to build your own custom monitoring system with this guide."
serve: [["Arduino Uno",""],["XD-58C pulse sensor","signal on pin A0"],["3 jumper wires","GND, 5V and A0"],["LED","optional, on pin 13"],["Computer with Processing","to see the heartbeat graph"]]
---

Hi everyone, in this new article we're going to build an Arduino project using the XD-58C sensor. All this sensor does is measure heart rate, so it's a good fit for any project that needs heart rate data.

( Heart rate is defined as the number of times the heart beats in one minute )

> That is exactly today's goal: measuring heart rate with the XD-58C sensor.

## How do you measure heart rate?

A person's heart rate is normally measured in beats per minute (BPM). You can work out your heart rate in several ways, as I'll show you below. When you calculate your heart rate, remember that it can be affected both by external factors, such as physical activity and temperature, and by internal factors, such as emotional stress.

### 1) Feel the pulse with two fingers

With your index and middle fingers, press gently on one of the points listed below until you can feel your pulse:

- The base of the wrist;
- The side of the neck;
- The temples;
- The top and sides of the foot;
- Behind the knees;

![wrist](/wp-content/uploads/2023/03/polso-radiale-jpg.webp)

When the second hand reaches zero, start counting how many times your heart beats by feeling the pulse at your neck or wrist. Keep counting until the second hand reaches the number of seconds matching the interval you decided to use.

Write down the number of beats you counted.
if you counted 41 beats in 30 seconds, double the value and you get a rate of 82 beats per minute;
if you counted for 10 seconds, multiply by 6;
if you counted for 15 seconds, multiply by 4.

### 2) Measuring with a stethoscope

Get a stethoscope and make sure its diaphragm is open. With a stethoscope it's easy to hear the heartbeats and work out the rate.

![stethoscope](/wp-content/uploads/2023/03/stetoscopio.png)

## Wiring

We need 3 wires. The connections are: GND, 5V, A0.
(We can also use an LED and put it on pin 13).

![Arduino measuring heartbeat](/wp-content/uploads/2023/03/arduino-cuore.png)

## Where to buy the sensor?

You can buy the sensor in any online shop; here are the links to where I bought mine:

- **Amazon**: [https://amzn.to/2T1q2Dq](https://amzn.to/3yts1qe);

## Code

The Arduino source code is available on [**Patreon**](https://www.patreon.com/posts/come-misurare-la-24080190), while I'll leave the Processing source code below. Thank you in advance for your support.

## Download

[Processing Setup](https://www.mediafire.com/file/l7r07d77n4duob5/processing-3.0.1.rar/file)

[Processing files](https://www.mediafire.com/file/4acg6l2unol5sw6/Processing+Display.rar)

[Arduino code](https://www.patreon.com/posts/come-misurare-la-24080190)

@[youtube](9RcvUo09T2I)
