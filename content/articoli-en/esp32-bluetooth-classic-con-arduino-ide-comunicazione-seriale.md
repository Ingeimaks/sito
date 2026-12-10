---
titolo: "ESP32 Bluetooth Classic with Arduino IDE: serial communication"
titoloSeo: "ESP32 Bluetooth Classic with Arduino IDE"
slug: "esp32-bluetooth-classic-arduino-ide"
descrizione: "Learn how to use ESP32 Bluetooth Classic with Arduino IDE to exchange data between an ESP32 and an Android smartphone over a serial connection."
serve: [["ESP32 board","the classic model: the S2, S3 and C3 variants have no Bluetooth Classic"],["Micro USB cable",""],["Android phone","with the Serial Bluetooth Terminal app"],["Arduino IDE","with ESP32 board support installed"]]
---

Hi everyone, in this new article we'll talk about the ESP32's built-in **Bluetooth**.

The **ESP32** comes with Wi-Fi, Bluetooth Low Energy and Bluetooth Classic. In this tutorial you'll learn how to use **ESP32 Bluetooth** Classic with Arduino IDE to exchange data between an ESP32 and an Android smartphone.

## Bluetooth Low Energy?

**Bluetooth Low Energy**, BLE for short, is a power-saving variant of **Bluetooth**. The main application of BLE is short-range transmission of small amounts of data (low bandwidth). Unlike **Bluetooth**, which is always on, **BLE** stays in sleep mode all the time, except when a connection is started. This makes it draw very little power. **BLE uses about 100 times less power than Bluetooth (depending on the use case).**

## Useful documents and links

- [ESP32 Details](https://www.espressif.com/en/products/hardware/esp32/resources)
- [ESP32 Forum](https://www.esp32.com/)
- [ESP32 Datasheet](https://cdn-shop.adafruit.com/product-files/3269/esp32_datasheet_en_0.pdf)
- [Serial Bluetooth Terminal – ANDROID](https://play.google.com/store/apps/details?id=de.kai_morich.serial_bluetooth_terminal&hl=en)

## How to try it, step by step

1. Upload the sketch to the ESP32. On the serial monitor, at **115200 baud**, you see the text "The device started, now you can pair it with bluetooth!".
2. On your phone open the Bluetooth settings and pair the device called **ESP32**.
3. Open the **Serial Bluetooth Terminal** app, go to *Devices*, choose ESP32 and press the connect symbol.
4. Type `led_on` and send: the LED on the board turns on. With `led_off` it turns off.

Everything you send from the phone also appears on the computer's serial monitor.

## How the code works

- `SerialBT.begin("ESP32")` turns Bluetooth on and sets the name the board shows up with. You can change it to whatever you like.
- `SerialBT.available()` and `SerialBT.read()` work like the ones of the normal serial port: they read one character at a time.
- The characters are appended to the `message` variable until a new line arrives, which empties it. If in the meantime the message equals `led_on` or `led_off`, the LED changes state.

## Things to know

- **Android only.** iPhones do not support the Bluetooth Classic serial profile: with iOS you need Bluetooth Low Energy, which is programmed differently.
- **The LED.** The sketch uses `LED_BUILTIN`, the LED soldered on the board. On some ESP32 boards that word is not defined and the build stops: in that case replace it with the pin number, often `2`.
- **Uploading.** If the upload does not start, hold down the *BOOT* button on the board when the IDE prints "Connecting…".

## Code

The code is below: copy it and paste it into the Arduino IDE.

**ESP32_Bluetooth_LED.ino**

```cpp
//This example code is in the Public Domain (or CC0 licensed, at your option.)
//By Evandro Copercini - 2018
//
//This example creates a bridge between Serial and Classical Bluetooth (SPP)
//and also demonstrate that SerialBT have the same functionalities of a normal Serial

#include "BluetoothSerial.h"

#if !defined(CONFIG_BT_ENABLED) || !defined(CONFIG_BLUEDROID_ENABLED)
#error Bluetooth is not enabled! Please run `make menuconfig` to and enable it
#endif

String message = "";
char incomingChar;

BluetoothSerial SerialBT;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(115200);
  // Bluetooth device name
  SerialBT.begin("ESP32");
  Serial.println("The device started, now you can pair it with bluetooth!");
}

void loop() {

  if (SerialBT.available())
  {
    char incomingChar = SerialBT.read();
    if (incomingChar != '\n'){
      message += String(incomingChar);
    }
    else{
      message = "";
    }
    Serial.write(incomingChar);
  }

 if (message =="led_on")
  {
    digitalWrite(LED_BUILTIN, HIGH);
  }
  else if (message =="led_off")
  {
    digitalWrite(LED_BUILTIN, LOW);
  }

  delay(20);

}
```

@[youtube](cvDDRkehVls)
