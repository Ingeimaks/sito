---
titolo: "ESP32 Bluetooth Classic con Arduino IDE: comunicazione seriale"
titoloSeo: "ESP32 Bluetooth Classic con Arduino IDE"
data: "2019-09-05T10:15:00"
aggiornato: "2023-03-12T19:43:14"
categorie: ["progetti-esp32"]
descrizione: "Impara a utilizzare la connessione Bluetooth Classic dell'ESP32 con Arduino IDE: una guida completa con esempi pratici ..."
copertina: "/wp-content/uploads/2023/03/esp32-blueooth-comunicazione-seriale-android-ide-arduino.png"
---

Ciao a tutti in questo nuovo articolo parleremo del **Bluetooth** integrato del ESP32.

**ESP32** è dotato di Wi-Fi, Bluetooth Low Energy e Bluetooth Classic.In questo tutorial imparerai come utilizzare **ESP32 Bluetooth** Classic con Arduino IDE per scambiare dati tra un ESP32 e uno smartphone Android.

## Bluetooth Low Energy?

**Bluetooth Low Energy**, in breve BLE, è una variante di **Bluetooth** a risparmio energetico. L’applicazione principale di BLE è la trasmissione a breve distanza di piccole quantità di dati (larghezza di banda ridotta). A differenza del **Bluetooth** sempre attivo, **BLE** rimane costantemente in modalità sospensione, tranne quando viene avviata una connessione. Questo lo fa consumare una potenza molto bassa. B**LE consuma circa 100 volte meno energia del Bluetooth (a seconda del caso d’uso).**

## Documenti e link utili

- [ESP32 Dettagli](https://www.espressif.com/en/products/hardware/esp32/resources)
- [ESP32 Forum](https://www.esp32.com/)
- [ESP32 Datasheet](https://cdn-shop.adafruit.com/product-files/3269/esp32_datasheet_en_0.pdf)
- [Serial Bluetooth Terminal – ANDROID](https://play.google.com/store/apps/details?id=de.kai_morich.serial_bluetooth_terminal&hl=en)

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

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
