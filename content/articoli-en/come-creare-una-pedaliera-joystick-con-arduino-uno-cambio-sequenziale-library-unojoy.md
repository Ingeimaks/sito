---
titolo: "How to build joystick pedals with Arduino Uno + sequential shifter (UnoJoy library)"
titoloSeo: "How to build joystick pedals with Arduino Uno"
slug: "arduino-uno-joystick-pedals-sequential-shifter"
descrizione: "Build your own custom joystick pedals with Arduino Uno and the UnoJoy library by following the step-by-step guide in this tutorial."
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

## Download

[Arduino](https://www.mediafire.com/file/yun26tyvz8n7adh/Ingeimaks_Arduino_Joystick.rar/file)

[UnoJoy library](https://www.mediafire.com/file/3xexhd3qns7633q/unojoy.rar/file)

[X360ce 32Bit](https://www.mediafire.com/file/mhgjvadjyri7ysp/x360ce32bit.zip/file)

[X360ce](https://www.mediafire.com/file/7p7zoy5c77jod9n/x360ce.rar/file)

[Atmel FLIP](https://www.mediafire.com/file/35vyh7fhjwvv4kg/JRE+-+Flip+Installer+-+3.4.7.112.rar)

[DIY sequential shifter](https://www.patreon.com/posts/video-come-un-30082348)

@[youtube](35LdbbH0AKI)
