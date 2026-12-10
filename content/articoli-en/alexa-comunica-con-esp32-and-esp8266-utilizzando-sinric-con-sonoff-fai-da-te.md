---
titolo: "Alexa talks to ESP32 and ESP8266 using Sinric with a DIY Sonoff"
titoloSeo: "Alexa with ESP32 and ESP8266 using Sinric and a DIY Sonoff"
slug: "alexa-esp32-esp8266-sinric-diy-sonoff"
descrizione: "Control your ESP32 and ESP8266 boards with Alexa using Sinric and a DIY Sonoff-style relay. Find out how to set it up in this tutorial."
serve: [["ESP32 or ESP8266","for example a NodeMCU or WeMos D1 mini"],["Relay module","to simulate a Sonoff"],["Alexa device","an Echo or the Alexa app on your phone"],["Sinric account","free, needed for the API key"],["2.4 GHz Wi-Fi network","ESP boards do not use 5 GHz"],["Arduino IDE","on your computer, to upload the sketch"]]
---

Hi everyone, in this article we're going to set up communication between **Alexa and an ESP32-ESP8266** by simulating a Sonoff with a relay.

> The project is completely free. If you'd like to support my growth on YOUTUBE, I've opened a [Patreon](https://www.patreon.com/Ingeimaks), where I publish special and exclusive content! If you haven't seen the video on how to upload your first program to an ESP32, you can find it [HERE](/esp32-ide-arduino-introduzione/)

## How does the communication between Alexa and the ESP32-ESP8266 work?

The **communication** happens through Sinric, which lets you connect **WeMos** D1 mini, ESP8266 and ESP32 development boards, or an **Arduino, to Alexa**.
Here is the procedure to follow:

- Go to the [sinric.com](https://www.sinric.com/) WEBSITE;
- Sign up;
- Click the ADD button to add a device;
- Add a description, a name and the type;
- Copy the API KEY to connect to the board;
- Download the file at the bottom of the page;
- Extract the ZIP file;
- Open an Arduino file;
- Replace “Place your API key here”;
- “your wifi ssid”;
- “your wifi password”;
- Enable the “Sinric” skill from the “Skills” section;
- Log in with the credentials you used earlier;
- Ask Alexa: “Alexa, discover devices”

> I really hope this guide was clear and to the point. If it was, I invite you to subscribe to my channel by [CLICKING HERE](https://bit.ly/2Chdph2) to get exclusive articles like this one.

> If you have any tips on how to improve this project, don't hesitate to contact me

## Wiring the relay

The relay module has three wires going to the board: power, GND and the **IN** signal, which goes to a digital pin on the ESP. It is the same pin you find in the sketch: if you use a different one, change it in the code too.

> The other side of the relay can carry 230 V mains voltage. If you have no experience with electrical wiring, test with a low-voltage load, for example a 12 V LED strip.

## If Alexa cannot find the device

- Check that the Wi-Fi network is **2.4 GHz**: ESP32 and ESP8266 do not connect to 5 GHz networks.
- Make sure you copied the whole **API key**, with no spaces before or after it.
- The Sinric skill must be enabled with **the same account** you used on the website.
- Open the IDE serial monitor: if the board cannot join the Wi-Fi you will see it there straight away.
- After every change, ask again: "Alexa, discover devices".

There is now also **Sinric Pro**, the newer version of the service. The idea is the same, but the library and the keys are different from the ones in this guide.

## Download

[Arduino code](https://www.mediafire.com/file/bb2poubzlgk4eze/Ingeimaks_ALEXA_ESP32_ESP8266_Sinric.rar/file)

@[youtube](nYen86CvUzg)
