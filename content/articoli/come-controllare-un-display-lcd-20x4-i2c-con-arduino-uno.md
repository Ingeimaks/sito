---
titolo: "Come controllare un display LCD 20x4 I2C con Arduino Uno"
titoloSeo: "Come controllare un display LCD 20x4 I2c con Arduino Uno"
data: "2020-04-22T11:15:00"
aggiornato: "2023-03-26T18:34:43"
categorie: ["progetti-arduino"]
descrizione: "Controllare un display LCD 20x4 I2c con Arduino Uno è facile e conveniente. Leggi il nostro articolo per scoprire come farlo"
copertina: "/wp-content/uploads/2023/03/Copertina_LCD_20x4.png"
serve: [["Arduino Uno",""],["Display LCD 20×4 con modulo I2C","il modulo con chip PCF8574 saldato sul retro"],["4 cavetti","alimentazione, GND, SDA e SCL"],["Libreria LiquidCrystal_I2C","da installare nell'IDE di Arduino"],["Cacciavite piccolo","per regolare il contrasto"]]
---

Ciao a tutti Maker, oggi vediamo come si utilizza un **display LCD 20×4 i2c .**

Questo tipo di LCD è ideale per la visualizzazione di testo e numeri, da cui il nome “LCD caratteri”. Gli LCD I2C che sto usando in questo tutorial sono dotati di un **piccolo circuito aggiuntivo montato sul retro del modulo.** Questo modulo presenta un chip PCF8574 (per la comunicazione I2C) e un potenziometro per regolare la retroilluminazione a LED. Il vantaggio di un LCD I2C è che **il cablaggio è molto semplice.** Per controllare il display LCD sono necessari solo due pin dati.

In questo modo andiamo a **risparmiare pin** sul nostro Arduino uno.

## Regolazione del contrasto

Dopo aver collegato il display LCD, sarà necessario regolare il contrasto del display. Sul modulo I2C troverai un potenziometro che puoi ruotare con un piccolo cacciavite.

Collegare il connettore **USB di Arduino** per alimentare l’LCD. Dovresti vedere la retroilluminazione accesa. Ora ruota il potenziometro fino a quando non vedi che i caratteri si leggono.**Se qualcuno lo vuole acquistare ecco il link :**

## Schema di collegamento

![LCD ARDUINO UNO](/wp-content/uploads/2023/03/lcd20x4-i2c-arduino-uno.png)

## Collegamenti pin per pin

| Modulo I2C | Arduino Uno |
| --- | --- |
| GND | GND |
| VCC | 5V |
| SDA | A4 |
| SCL | A5 |

## Come funziona il codice

La riga `LiquidCrystal_I2C(0x27, 20, 4)` dice tre cose: l'indirizzo I2C del modulo (`0x27`), il numero di colonne (20) e il numero di righe (4). Per un display 16×2 basta scrivere `(0x27, 16, 2)`.

`lcd.setCursor(colonna, riga)` sposta il punto di scrittura. Colonne e righe si contano **da zero**: `setCursor(3, 1)` è la quarta colonna della seconda riga. `lcd.print()` scrive il testo da quel punto.

## Se il display resta vuoto

- **Retroilluminazione accesa ma nessun carattere**: quasi sempre è il contrasto. Gira piano il potenziometro sul retro.
- **Righe di quadratini pieni**: il display è alimentato ma non riceve dati. Controlla SDA e SCL, che spesso vengono scambiati.
- **Indirizzo diverso**: alcuni moduli usano `0x3F` al posto di `0x27`. Lo sketch di esempio "I2C scanner" dell'IDE ti dice l'indirizzo giusto sul monitor seriale.
- **Errore in compilazione**: manca la libreria LiquidCrystal_I2C. Si installa da Sketch → Includi libreria → Gestione librerie.

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**LCD_20x4.ino**

```cpp
// Include the libraries:
// LiquidCrystal_I2C.h: https://github.com/johnrickman/LiquidCrystal_I2C
#include <Wire.h> // Library for I2C communication
#include <LiquidCrystal_I2C.h> // Library for LCD
// Wiring: SDA pin is connected to A4 and SCL pin to A5.
// Connect to LCD via I2C, default address 0x27 (A0-A2 not jumpered)
LiquidCrystal_I2C lcd = LiquidCrystal_I2C(0x27, 20, 4); // Change to (0x27,16,2) for 16x2 LCD.
void setup() {
  // Initiate the LCD:
  lcd.init();
  lcd.backlight();
  //lcd.clear();
}
void loop() {

  lcd.setCursor(3, 1);
  lcd.print("Hello YouTube!");
  lcd.setCursor(0, 2);
  lcd.print("ISCRIVITI AL CANALE!");
}
```

@[youtube](32QWGn3wr0o)
