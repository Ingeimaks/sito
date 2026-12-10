---
titolo: "How to use the ESP8266 in deep sleep to save power"
titoloSeo: "How to use ESP8266 in deep sleep to save power"
slug: "esp8266-deep-sleep-power-saving"
descrizione: "Optimize the energy efficiency of your IoT project with the ESP8266 in Deep Sleep mode. Find out how by reading our guide."
serve: [["ESP8266 board","for example a NodeMCU"],["One jumper wire","between RST and D0 (GPIO 16), for the timer wake-up"],["Push button","between RST and GND, for the external wake-up"],["Micro USB cable",""]]
---

Hi everyone, Makers, today we'll see how to use an **ESP8266**
in **Deep Sleep mode.**
We'll cover deep sleep with timer wake-up and deep sleep with external wake-up using the **reset pin (RST).**

Putting the **ESP8266** into deep sleep mode reduces power consumption and makes the batteries last longer.

Having the **ESP8266** in deep sleep mode **means stopping the activities** that consume the most power during operation (such as Wi-Fi).

## Sleep types

There are three different types of sleep mode: **modem sleep, light sleep and deep sleep.**

![ESP8266 Deep Sleep diagram](/wp-content/uploads/2023/03/schema_deep_sleep.png)

In this article, we'll cover deep sleep mode. Everything is always off, except the **Real Time Clock (RTC)**, which is how the **ESP8266** keeps track of time.

After putting the ESP8266 into deep sleep mode, there are different ways to wake it up:

1) The **ESP8266** wakes up after a predefined period of time

2) The ESP8266 wakes up when you press the **RST button (the ESP8266 restarts)**

## 1) ESP8266 Deep Sleep with timer wake-up

To use timer wake-up with the **ESP8266**, you need to connect the RST pin to GPIO 16, which is labeled D0 on a **NodeMCU** board.

![enable deep sleep](/wp-content/uploads/2023/03/enable_deep_sleep_esp8266-1.png)

## 2) ESP8266 Deep Sleep with external wake-up

You can also wake the **ESP8266** with an external wake-up, such as pressing a **button** or a **reed** switch. Just put the ESP8266 into deep sleep mode for an indefinite period of time, then set the **RST pin to LOW to wake it up.**

To test this **setup**, connect a button to the **ESP8266** board as shown in the following schematic diagram. When you press the button, **the RST pin goes LOW.**

![Wake UP ESP8266](/wp-content/uploads/2023/03/esp8266-wake-up.png)

**NOTE: ESP.deepSleep(30e6);**

> **To put the ESP8266 into Deep Sleep mode, you use ESP.deepSleep(uS) and pass the sleep time in microseconds as the argument.
>
> In this case, 30e6 corresponds to 30000000 microseconds, which equals 30 seconds.**

## Code

The code is below: copy it and paste it into the Arduino IDE.

**1_Timer.ino**

```cpp
void setup() {
  Serial.begin(115200);
  Serial.setTimeout(2000);

  while(!Serial) { }

  Serial.println("Sono Sveglio");
  ESP.deepSleep(30e6);

}

void loop() {
}
```

**2_Button.ino**

```cpp
void setup() {
  Serial.begin(115200);
  Serial.setTimeout(2000);

  while(!Serial) { }

  Serial.println("Sono Sveglio");
  ESP.deepSleep(0);

}

void loop() {
}
```

@[youtube](ka1At93DedE)
