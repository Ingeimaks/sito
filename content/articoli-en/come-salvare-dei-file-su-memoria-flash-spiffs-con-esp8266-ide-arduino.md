---
titolo: "How to save files to SPIFFS flash memory with ESP8266 and the Arduino IDE"
titoloSeo: "How to save files to SPIFFS flash memory with ESP8266"
slug: "esp8266-spiffs-save-files-flash-memory"
descrizione: "How to upload files to the ESP8266 filesystem using an Arduino IDE plugin. SPIFFS lets you access the chip's flash memory like a normal filesystem."
serve: [["ESP8266 board","for example a NodeMCU or WeMos D1 mini"],["Micro USB cable",""],["Arduino IDE","with ESP8266 board support installed"],["ESP8266 filesystem uploader plugin","to copy into the IDE Tools folder"]]
---

Hi everyone, **Makers**, today we'll see how to upload files to the **ESP8266 filesystem** using a plugin for the **Arduino IDE**.

**SPIFFS** lets you access the **flash chip** memory as you would a normal **filesystem** on your computer, but simpler and more limited. You can read, write, close and delete files. **SPIFFS** does not support **directories**, so everything is saved in a flat structure.

## Installing SPIFFS

![Esp8266-SPIFFS](/wp-content/uploads/2023/03/esp8266-SPIFFS-file-system-jpg.webp)

- Go to the [page](https://github.com/esp8266/arduino-esp8266fs-plugin/releases) and click on the ESP8266FS-X.zip file to download it.
- Go to the Arduino IDE directory and open the Tools folder.
- Unzip the downloaded .zip folder into the Tools folder.
- Finally, restart the Arduino IDE.

Storage space on a microcontroller like **the ESP8266** is often limited, and the **SPIFFS** file system can be useful for storing files such as HTML pages, images and other data on part of the microcontroller's flash memory.

> **SPIFFS (Serial Peripheral Interface Flash File System)** is a library that provides a file system on the ESP8266's flash chip. It lets you access the chip's flash memory like an ordinary file system, but with some limitations.

If you're trying to maximize the energy efficiency of your ESP8266 project, don't miss the article explaining how to use [Deep Sleep mode to save power.](/come-utilizzare-esp8266-in-deep-sleep-per-il-risparmio-energetico/)

One of the most important limitations of **SPIFFS** is that it does not support directories. Everything is saved in a flat structure. This means every file must have a unique name and cannot be organized into folders or subfolders. In addition, **the maximum file size is limited to 1/3 of the available flash memory.**

To use **SPIFFS**, you need to install the "**ESP8266 filesystem uploader**" plugin for the Arduino IDE. Once it's installed, you can upload files to the SPIFFS file system using the Arduino IDE.

Here are the steps to upload files to **SPIFFS**:

1. Open your project in the **Arduino IDE** and select the **ESP8266** board.
2. Select the sketch you want to upload to **SPIFFS**.
3. Create a folder called "data" inside your project folder.
4. Add the files you want to upload to SPIFFS to the "data" folder.
5. Select the sketch and open the "Tools" menu.
6. Select **"ESP8266 Sketch Data Upload**" from the tools menu.
7. The Arduino IDE will upload the files to the microcontroller's flash memory.

Once the files are uploaded to **SPIFFS**, you can access them from your sketch code. For example, you could use the "**SPIFFS.open()**" function to open a file and read its contents.

In short, **SPIFFS** is a useful tool for saving files to the flash memory **of the ESP8266**. However, because of its limitations, you need to plan carefully how files are managed and organized. The **"ESP8266 filesystem uploader"** library simplifies the process of uploading files to **SPIFFS**, making file system management more accessible even to those with little experience.

## Code

The code is below: copy it and paste it into the Arduino IDE.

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
