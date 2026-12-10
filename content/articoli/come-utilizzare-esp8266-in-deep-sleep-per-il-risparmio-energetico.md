---
titolo: "Come utilizzare ESP8266 in deep sleep per il risparmio energetico"
titoloSeo: "Come utilizzare ESP8266 in Deep Sleep per il risparmio energetico"
data: "2020-05-16T11:30:00"
aggiornato: "2023-03-26T18:21:54"
categorie: ["progetti-esp8266"]
descrizione: "Ottimizza l'efficienza energetica del tuo progetto IoT con ESP8266 in modalità Deep Sleep. Scopri come leggendo la nostra guida."
copertina: "/wp-content/uploads/2023/03/Copertina_ESP8266_deep_sleep.png"
serve: [["Scheda ESP8266","per esempio NodeMCU"],["Un cavetto","tra RST e D0 (GPIO 16), per il risveglio a tempo"],["Pulsante","tra RST e GND, per il risveglio esterno"],["Cavo micro USB",""]]
---

Ciao a tutti Maker, oggi vediamo come si utilizza un **ESP8266**
in **modalità Deep Sleep.**
Tratteremo il sonno profondo con la sveglia con timer e il sonno profondo con sveglia esterna usando il **pin di ripristino (RST).**

Se si mette **ESP8266** in modalità di sospensione profonda, riduce il consumo energetico e le batterie durano più a lungo.

Avere **ESP8266** in modalità di sospensione profonda **significa interrompere le attività** che consumano più energia durante il funzionamento (come il Wi-Fi).

## Tipi di sonno

Esistono tre diversi tipi di modalità di sospensione: **modem sleep, light sleep e deep sleep.**

![Schema Deep Sleep ESP8266](/wp-content/uploads/2023/03/schema_deep_sleep.png)

In questo articolo, tratteremo la modalità di sospensione profonda. Tutto è sempre spento, tranne il **Real Time Clock (RTC)**, che è il modo in cui **ESP8266** tiene traccia del tempo.

Dopo aver messo ESP8266 in modalità di sospensione profonda, ci sono diversi modi per riattivarlo:

1) **ESP8266** si sveglia dopo un periodo di tempo predefinito

2) l’ESP8266 si sveglia quando si preme il pulsante **RST (l’ESP8266 si riavvia)**

## 1) ESP8266 Deep Sleep con sveglia al timer

Per utilizzare la sveglia con timer con **ESP8266**, è necessario collegare il pin RST a GPIO 16 che è etichettato come D0, in una scheda **NodeMCU**.

![enable deep sleep](/wp-content/uploads/2023/03/enable_deep_sleep_esp8266-1.png)

## 2) ESP8266 Deep Sleep con sveglia esterna

È inoltre possibile riattivare **ESP8266** con un risveglio esterno, come la pressione di un **pulsante** o un interruttore **reed**. È sufficiente mettere ESP8266 in modalità di sospensione profonda per un periodo di tempo indefinito, quindi impostare il pin **RST su LOW per riattivarlo.**

Per testare questa **configurazione**, collegare un pulsante alla scheda **ESP8266** come mostrato nel seguente diagramma schematico. Quando si preme il pulsante, **il pin RST diventa BASSO.**

![Wake UP ESP8266](/wp-content/uploads/2023/03/esp8266-wake-up.png)

**NOTA: ESP.deepSleep(30e6);**

> **Per mettere ESP8266 in modalità Deep Sleep, si utilizza ESP.deepsleep (US) e passa come argomento il tempo di inattività in microsecondi.
>
> In questo caso, 30e6 corrisponde a 30000000 microsecondi, che equivale a 30 secondi.**

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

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
