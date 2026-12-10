---
titolo: "How to build joystick pedals with Arduino Uno + sequential shifter (UnoJoy library)"
titoloSeo: "How to build joystick pedals with Arduino Uno"
slug: "arduino-uno-joystick-pedals-sequential-shifter"
descrizione: "Build your own custom joystick pedals with Arduino Uno and the UnoJoy library by following the step-by-step guide in this tutorial."
serve: [["Arduino Uno","original, or a compatible with a reprogrammable USB chip"],["10 kΩ potentiometers","one for each pedal, on the analog inputs"],["Push buttons","for the sequential shifter, on the digital inputs"],["USB cable",""],["Windows PC","with UnoJoy, Atmel FLIP and x360ce"]]
---

Hi everyone, in this article we're going to design and build a set of pedals and a sequential shifter with Arduino Uno, turning it into a joystick.

> The sequential shifter project is available on [Patreon](https://bit.ly/2kpQjiJ); it's special content to thank all the people who support me

We're going to build a **controller** that you can use **on Steam.**

Steam is a platform developed by Valve that handles digital distribution, digital rights management, multiplayer gaming and communication.

>
> On my [page](/come-creare-un-volante-joystick-con-arduino-uno-library-unojoy/) you can also find a **driving simulator built with Arduino Uno**. Don't miss the chance to check out this interesting **design!**

I decided to make this project because I'm a racing fan.

Since **playing with the keyboard** or with a joystick was getting more and more **boring,** I looked on Amazon to buy a driving simulator, but the **prices were a bit high.**

For a few days I thought about how to **build a driving simulator** at a **lower cost**, and while browsing the internet I had an idea.

Now I'm here to share it with you; I hope you like it.

> If you have any tips on how to improve this project, don't hesitate to contact me

## How do you turn an Arduino into a controller?

This article involves flashing the Arduino's communication chip so that it is recognized as a USB gamepad. The **procedure is safe and reversible**; however, I take no responsibility for any problems or malfunctions.

First of all, **download the latest version of UnoJoy**, a library that, thanks to a dedicated firmware, turns the Arduino into a device detected as a USB joystick. To **use UnoJoy** you first need to **install the required drivers** by running the **InstallUnoJoyDrivers.bat** file that you'll find in the folder you just downloaded.

You also need to install the **ATmel FLIP tool**, which our “UnoJoy” library needs in order to flash the firmware onto the Arduino's communication chip.

## How do you upload the firmware to the Arduino?

First of all you need to put the **Arduino in DFU mode** (Device Firmware Update) by **shorting the two leftmost pins** of the group of six header pins next to the USB socket (you can see the two pins in the picture); this is how we get to **flash the firmware onto the Arduino.**

When you short these two pins, the Arduino's LEDs will light up for a brief moment. Now you need to run the UnoJoy file **TurnIntoAJoystick.bat**, and after disconnecting and reconnecting the Arduino to the computer, it will be **detected as a joystick** instead of as an Arduino. To go back to a standard Arduino the procedure is identical, but this time the file to run is TurnIntoAnArduino.bat.

![ARDUINO DFU](/wp-content/uploads/2023/03/dfu-1024x765.webp)

## Let's build a simple controller

To **build a controller**, we're going to make a **steering wheel**: we'll need a 10K ohm potentiometer connected to pin A0 (see the picture below). As for the code, we have to use the UnoJoy library, so you need to copy **the UnoJoy.h file** into the folder where you're going to save the sketch [**(See the video on YouTube).**](https://www.youtube.com/embed/nCQKoZ5gcmk)

![Arduino potentiometer](/wp-content/uploads/2023/03/potenziometro-jpg.webp)

## How do you play on Steam?

Most games on Steam recognize the **XBOX360** pad as their **gamepad**, and there is a program that can map any USB controller onto a virtual XBOX360 gamepad: **x360ce.** Download the **64-bit or 32-bit** version depending on your game.

Once it's extracted, copy the x360ce.exe file into the folder that contains the game's executable, launch the **x360ce.exe** you just copied and it will detect the USB joystick.

![X360](/wp-content/uploads/2023/03/x360.ce_.png)

> If you also want to build a steering wheel controller, I made a video tutorial on [**my YouTube channel.**](https://www.youtube.com/embed/nCQKoZ5gcmk)

## Code and downloads

The code is below: copy it and paste it into the Arduino IDE.

**Ingeimaks_Arduino_Joystick.ino**

```cpp
/* Arduino USB Joystick HID demo */

/* Author: Darran Hunt
  Released into the public domain.
  Update by RICLAMER in 25/03/2014 to use Analog ports and digital ports
  This code is to be used with Arduino UNO (6 axis and 13 Button )
  This code is compatible with Arduino Mega.
*/

/* INSTALATION
 Just install POT in each analog port. Using the _Grnd _Analog _5V Arduino.
 Like this image: http://arduino.cc/en/uploads/Tutorial/joy_sch_480.jpg
 To setup the buttons, just install you prefered button switch under GND and Port Digital 02~13.
 Use Flip to erease and burn this firmware DFU: https://github.com/harlequin-tech/arduino-usb/blob/master/firmwares/Arduino-big-joystick.hex
 I used Arduino R3 with Atmega 16U2.
*/

#undef DEBUG

#define NUM_BUTTONS  40             // you don't need to change this value
#define NUM_AXES  8        // 6 axes to UNO, and 8 to MEGA. If you are using UNO, don't need to change this value.

typedef struct joyReport_t {
 int16_t axis[NUM_AXES];
 uint8_t button[(NUM_BUTTONS + 7) / 8]; // 8 buttons per byte
} joyReport_t;

joyReport_t joyReport;

uint8_t btn[12];
int fulloff = 0;
void setup(void);
void loop(void);
void setButton(joyReport_t *joy, uint8_t button);
void clearButton(joyReport_t *joy, uint8_t button);
void sendJoyReport(joyReport_t *report);

void setup()
{
 //set pin to input Button
 for ( int portId = 02; portId < 13; portId ++ )
 {
   pinMode( portId, INPUT_PULLUP);
 }
 Serial.begin(115200);
 delay(200);

 for (uint8_t ind = 0; ind < 8; ind++) {
   joyReport.axis[ind] = ind * 1000;
 }
 for (uint8_t ind = 0; ind < sizeof(joyReport.button); ind++) {
   joyReport.button[ind] = 0;
 }
}

// Send an HID report to the USB interface
void sendJoyReport(struct joyReport_t *report)
{
#ifndef DEBUG
 Serial.write((uint8_t *)report, sizeof(joyReport_t));
#else
 // dump human readable output for debugging
 for (uint8_t ind = 0; ind < NUM_AXES; ind++) {
   Serial.print("axis[");
   Serial.print(ind);
   Serial.print("]= ");
   Serial.print(report->axis[ind]);
   Serial.print(" ");
 }
 Serial.println();
 for (uint8_t ind = 0; ind < NUM_BUTTONS / 8; ind++) {
   Serial.print("button[");
   Serial.print(ind);
   Serial.print("]= ");
   Serial.print(report->button[ind], HEX);
   Serial.print(" ");
 }
 Serial.println();
#endif
}

// turn a button on
void setButton(joyReport_t *joy, uint8_t button)
{
 uint8_t index = button / 8;
 uint8_t bit = button - 8 * index;

 joy->button[index] |= 1 << bit;
}

// turn a button off
void clearButton(joyReport_t *joy, uint8_t button)
{
 uint8_t index = button / 8;
 uint8_t bit = button - 8 * index;

 joy->button[index] &= ~(1 << bit);
}

/*
  Read Digital port for Button
  Read Analog port for axis
*/
void loop()
{

 /* Move all of the Analogic axis */
 /* Arduino UNO have only 6 port. Will be necessary set to 0; the not used port */
 /* In this example, i will use just 3 axis. X, Y, Z */
 /* if you will use all 6 analog ports, set axis < 3, to axis < 5 */

 for (uint8_t axis = 1; axis < 3; axis++) // 2 - A1 = Gas Pedal
 {

   joyReport.axis[axis] = map(analogRead(axis), -180, 180, -32768, 32767 );

 }

 //Set to 0; the not used analog port.
 //if you will use all 6 analog ports, exclude the lines, axis[3] at axis [5] */
 //Report.axis[3] = 0;

// You need to ground A1 pin, because its the Y axis and if you dont use it, need to ground.

 joyReport.axis[5] = A1;
 joyReport.axis[7] = 0;
 joyReport.axis[8] = 0;

 //Send Data to HID
 sendJoyReport(&joyReport);

 delay(35);
 fulloff = 0;
}
```

[UnoJoy library](https://www.mediafire.com/file/3xexhd3qns7633q/unojoy.rar/file)

[X360ce 32Bit](https://www.mediafire.com/file/mhgjvadjyri7ysp/x360ce32bit.zip/file)

[X360ce](https://www.mediafire.com/file/7p7zoy5c77jod9n/x360ce.rar/file)

[Atmel FLIP](https://www.mediafire.com/file/35vyh7fhjwvv4kg/JRE+-+Flip+Installer+-+3.4.7.112.rar)

[DIY sequential shifter](https://www.patreon.com/posts/video-come-un-30082348)

@[youtube](35LdbbH0AKI)
