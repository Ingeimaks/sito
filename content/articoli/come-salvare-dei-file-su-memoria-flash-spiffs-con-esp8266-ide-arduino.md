---
titolo: "Come salvare dei file su memoria flash SPIFFS con ESP8266 e IDE Arduino"
titoloSeo: "Come salvare dei file su memoria flash spiffs con esp8266"
data: "2022-06-20T11:40:00"
aggiornato: "2023-03-26T18:11:40"
categorie: ["progetti-esp8266"]
descrizione: "Come scaricare i file nel filesystem ESP8266 usando un plugin per Arduino IDE.SPIFFS ti consente di accedere alla memoria del chip ..."
copertina: "/wp-content/uploads/2023/03/esp8266_spiffs.png"
serve: [["Scheda ESP8266","per esempio NodeMCU o WeMos D1 mini"],["Cavo micro USB",""],["Arduino IDE","con il supporto per le schede ESP8266 installato"],["Plugin ESP8266 filesystem uploader","da copiare nella cartella Strumenti dell'IDE"]]
---

Ciao a tutti **Maker**,oggi vediamo come scaricare i file nel **filesystem ESP8266** usando un plugin per **Arduino IDE**.

**SPIFFS** ti consente di accedere alla memoria del **chip flash** come faresti in un normale **filesystem** sul tuo computer, ma più semplice e più limitato. Puoi leggere, scrivere, chiudere ed eliminare file. **SPIFFS** non supporta le **directory**, quindi tutto viene salvato su una struttura piatta.

## Installazione di SPIFFS

![Esp8266-SPIFFS](/wp-content/uploads/2023/03/esp8266-SPIFFS-file-system-jpg.webp)

- Vai alla [pagina](https://github.com/esp8266/arduino-esp8266fs-plugin/releases) e fai clic sul file ESP8266FS-X.zip per il download.
- Vai alla directory IDE di Arduino e apri la cartella Strumenti.
- Decomprimere la cartella .zip scaricata nella cartella Strumenti.
- Infine, riavvia l’IDE di Arduino.

Lo spazio di archiviazione su un microcontrollore come **l’ESP8266** è spesso limitato e il sistema di file **SPIFFS** può essere utile per archiviare file come pagine HTML, immagini e altri dati su una parte della memoria flash del microcontrollore.

> **SPIFFS (Serial Peripheral Interface Flash File System)** è una libreria che fornisce un sistema di file sul chip flash dell’ESP8266. Questo permette di accedere alla memoria flash del chip come un file system ordinario, ma con alcune limitazioni.

Se stai cercando di massimizzare l’efficienza energetica del tuo progetto ESP8266, non perdere l’articolo che spiega come utilizzare [la modalità Deep Sleep per il risparmio energetico.](/come-utilizzare-esp8266-in-deep-sleep-per-il-risparmio-energetico/)“

Una delle limitazioni più importanti di **SPIFFS** è che non supporta le directory. Tutto viene salvato su una struttura piatta. Ciò significa che ogni file deve avere un nome univoco e non può essere organizzato in cartelle o sottocartelle. Inoltre, **la dimensione massima dei file è limitata al 1/3 della memoria flash disponibile.**

Per utilizzare **SPIFFS**, è necessario installare il plugin “**ESP8266 filesystem uploader**” per Arduino IDE. Una volta installato, è possibile caricare i file sul sistema di file SPIFFS usando l’IDE di Arduino.

Ecco i passaggi per caricare i file su **SPIFFS**:

1. Apri il tuo progetto **Arduino IDE** e seleziona la scheda **ESP8266**.
2. Seleziona lo sketch che vuoi caricare su **SPIFFS**.
3. Crea una cartella chiamata “data” nella cartella del tuo progetto.
4. Aggiungi i file che vuoi caricare su SPIFFS alla cartella “data”.
5. Seleziona lo sketch e apri il menu “Strumenti”.
6. Seleziona **“ESP8266 Sketch Data Upload**” dal menu degli strumenti.
7. L’IDE di Arduino caricherà i file nella memoria flash del microcontrollore.

Una volta caricati i file su **SPIFFS**, è possibile accedervi tramite il codice del proprio sketch. Per esempio, si potrebbe utilizzare la funzione “**SPIFFS.open()**” per aprire un file e leggerne il contenuto.

In sintesi, **SPIFFS** è uno strumento utile per salvare file sulla memoria flash **dell’ESP8266**. Tuttavia, a causa delle sue limitazioni, è necessario pianificare con cura la gestione dei file e la loro organizzazione. La libreria **“ESP8266 filesystem uploader”** semplifica il processo di caricamento dei file su **SPIFFS**, rendendo la gestione del sistema di file più accessibile anche a chi ha poca esperienza.

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Prova.ino**

```cpp
#include "FS.h"

void setup() {
  Serial.begin(115200);

  if(!SPIFFS.begin()){
    Serial.println("An Error has occurred while mounting SPIFFS");
    return;
  }

  File file = SPIFFS.open("/test.txt", "r");
  if(!file){
    Serial.println("Failed to open file for reading");
    return;
  }

  Serial.println();
  Serial.println("File Content:");
  while(file.available()){
    Serial.write(file.read());
  }
  file.close();
}

void loop() {

}
```

**data/test.txt**

```text
ISCRIVITI AL CANALE
```

@[youtube](wogDYo18QgA)
