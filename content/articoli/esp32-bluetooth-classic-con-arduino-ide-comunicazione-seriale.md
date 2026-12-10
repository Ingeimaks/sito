---
titolo: "ESP32 Bluetooth Classic con Arduino IDE: comunicazione seriale"
titoloSeo: "ESP32 Bluetooth Classic con Arduino IDE"
data: "2019-09-05T10:15:00"
aggiornato: "2023-03-12T19:43:14"
categorie: ["progetti-esp32"]
descrizione: "Impara a utilizzare la connessione Bluetooth Classic dell'ESP32 con Arduino IDE: una guida completa con esempi pratici ..."
copertina: "/wp-content/uploads/2023/03/esp32-blueooth-comunicazione-seriale-android-ide-arduino.png"
serve: [["Scheda ESP32","il modello classico: le varianti S2, S3 e C3 non hanno il Bluetooth Classic"],["Cavo micro USB",""],["Smartphone Android","con l'app Serial Bluetooth Terminal"],["Arduino IDE","con il supporto per le schede ESP32 installato"]]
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

## Come provarlo, passo per passo

1. Carica lo sketch sulla ESP32. Sul monitor seriale, a **115200 baud**, compare la scritta "The device started, now you can pair it with bluetooth!".
2. Sul telefono apri le impostazioni Bluetooth e associa il dispositivo chiamato **ESP32**.
3. Apri l'app **Serial Bluetooth Terminal**, vai su *Devices*, scegli ESP32 e premi il simbolo della connessione.
4. Scrivi `led_on` e invia: il LED della scheda si accende. Con `led_off` si spegne.

Tutto quello che invii dal telefono compare anche sul monitor seriale del computer.

## Come funziona il codice

- `SerialBT.begin("ESP32")` accende il Bluetooth e decide il nome con cui la scheda si fa vedere. Puoi cambiarlo con quello che vuoi.
- `SerialBT.available()` e `SerialBT.read()` funzionano come quelli della seriale normale: leggono un carattere alla volta.
- I caratteri vengono accodati nella variabile `message` finché arriva il ritorno a capo, che la svuota. Se nel frattempo il messaggio è uguale a `led_on` o `led_off`, il LED cambia stato.

## Cose da sapere

- **Solo Android.** Gli iPhone non supportano il profilo seriale del Bluetooth Classic: con iOS serve il Bluetooth Low Energy, che si programma in un altro modo.
- **Il LED.** Lo sketch usa `LED_BUILTIN`, il LED saldato sulla scheda. Su alcune ESP32 quella parola non è definita e la compilazione si ferma: in quel caso sostituiscila con il numero del pin, spesso il `2`.
- **Caricamento.** Se il caricamento non parte, tieni premuto il pulsante *BOOT* della scheda quando l'IDE scrive "Connecting…".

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
