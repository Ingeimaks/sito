---
titolo: "Getting started with ESP32 and Arduino IDE: everything you need to know"
titoloSeo: "Getting started with ESP32 and Arduino IDE: complete guide"
slug: "esp32-arduino-ide-getting-started"
descrizione: "How to use the ESP32 with the Arduino IDE to build advanced IoT projects with WiFi, Bluetooth and much more. A complete getting-started guide."
serve: [["ESP32 board",""],["Micro USB cable","one that carries data, not charge-only"],["Arduino IDE","with ESP32 board support installed"]]
---

ESP32, the new chip designed for makers' IoT projects.

Hi everyone, in this new article we'll talk about the **ESP32**. The ESP32 chip comes with Bluetooth, more SRAM, a faster clock, more I/O ports, touch sensors, A/D and D/A converters and more. Many companies now work with this chip, making boards with extra features such as a USB-to-UART bridge or a voltage regulator.

## Why use the ESP32 instead of Arduino?

The answer is very simple: the ESP32 already has WiFi and a Bluetooth module built in, whereas with Arduino you need two separate modules.

## Technical specifications

- **CPU and memory**

– Xtensa® dual-core 32-bit LX6 microprocessor(s), up to 600 DMIPS
– 520 kB SRAM
– power supply: 3.6V to 5V (VIN) or via the micro USB connector

- **Wi-Fi**

– Frequency range: 2.4 GHz – 2.5 GHz
– 802.11 b/g/n HT40 Wi-Fi transceiver, baseband, stack and LwIP
– Sniffer / Station / SoftAP and Wi-Fi Direct modes
– Maximum data rate 150 Mbps@11n HT40, 72 Mbps@11n HT20, 54 Mbps@11g and 11 Mbps@11b
– Maximum transmit power 19.5 dBm@11b, 16.5 dBm@11g, 15.5 dBm@11n
– Minimum receiver sensitivity -97 dBm
– Supported security modes: WEP, WPA/WPA2 PSK/Enterprise
– Hardware-accelerated encryption: AES / SHA2 / ECC / RSA-4096

- **Bluetooth**

– Compliant with Bluetooth v4.2 BR/EDR and BLE specifications
– NZIF receiver with -97dBm sensitivity
– Class 1, class 2 and class 3 transmitter
– +12dBm transmit power
– NZIF receiver with -97dBm sensitivity
– Bluetooth and BLE multi-connections

- **Clocks and Timers:**

– Internal 8 MHz oscillator with calibration
– Internal RC oscillator with calibration
– External 2 MHz to 40 MHz oscillator
– External 32 kHz oscillator for RTC with calibration
– Two timer groups, including 2 x 64-bit timers and 1 x main watchdog in each group
– RTC watchdog

- **Peripheral interface (34 GPIO):**

– 12-bit SAR ADC, up to 18 channels
– 2 x 8-bit A/D converters
– 10 touch sensors
– Temperature sensor
– 3 x SPI, 2 x I2S, 2 x I2C, 2 x DAC, 3 x UART
– 1 host (SD / eMMC / SDIO), 1 slave (SDIO / SPI)
– Ethernet MAC interface with dedicated DMA and IEEE 1588 support
– CAN 2.0
– IR (TX / RX)
– Motor PWM, LED PWM up to 16 channels
– Hall sensor
– Ultra-low-power analog pre-amplifier

- **Security:**

– IEEE 802.11 standard security features supported, including WFA, WPA / WPA2 and WAPI
– Secure boot
– Flash encryption
– 1024-bit OTP, up to 768 bits for customers
– Cryptographic hardware acceleration: AES-HASH(SHA-2) library-RSA-ECC-Random Number Generator (RNG)

- **Programming:**

– Press the "boot" button while programming.

## ESP32 PINOUT

![ESP32 pinout](/wp-content/uploads/2023/03/PINOUT-jpg.webp)

## Useful documents and links

- [ESP32 Details](https://www.espressif.com/en/products/hardware/esp32/resources)
- [ESP32 Forum](https://www.esp32.com/)
- [ESP32 Datasheet](https://cdn-shop.adafruit.com/product-files/3269/esp32_datasheet_en_0.pdf)

## Code

The code is below: copy it and paste it into the Arduino IDE.

**ESP32_Wifi_Scan.ino**

```cpp
/*
 *  This sketch demonstrates how to scan WiFi networks.
 *  The API is almost the same as with the WiFi Shield library,
 *  the most obvious difference being the different file you need to include:
 */
#include "WiFi.h"

void setup()
{
    Serial.begin(9600);

    // Set WiFi to station mode and disconnect from an AP if it was previously connected
    WiFi.mode(WIFI_STA);
    WiFi.disconnect();
    delay(100);

    Serial.println("Setup done");
}

void loop()
{
    Serial.println("scan start");

    // WiFi.scanNetworks will return the number of networks found
    int n = WiFi.scanNetworks();
    Serial.println("scan done");
    if (n == 0) {
        Serial.println("no networks found");
    } else {
        Serial.print(n);
        Serial.println(" networks found");
        for (int i = 0; i < n; ++i) {
            // Print SSID and RSSI for each network found
            Serial.print(i + 1);
            Serial.print(": ");
            Serial.print(WiFi.SSID(i));
            Serial.print(" (");
            Serial.print(WiFi.RSSI(i));
            Serial.print(")");
            Serial.println((WiFi.encryptionType(i) == WIFI_AUTH_OPEN)?" ":"*");
            delay(10);
        }
    }
    Serial.println("");

    // Wait a bit before scanning again
    delay(5000);
}
```

@[youtube](f9kUCWa9NdY)
