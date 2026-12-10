---
titolo: "How to control a 20x4 I2C LCD display with Arduino Uno"
titoloSeo: "How to control a 20x4 I2C LCD display with Arduino Uno"
slug: "arduino-uno-20x4-i2c-lcd-display"
descrizione: "Controlling a 20x4 I2C LCD display with Arduino Uno is easy and convenient. Read this article to find out how to wire it and adjust the contrast."
serve: [["Arduino Uno",""],["20×4 LCD display with I2C module","the module with the PCF8574 chip soldered on the back"],["4 jumper wires","power, GND, SDA and SCL"],["LiquidCrystal_I2C library","to install in the Arduino IDE"],["Small screwdriver","to adjust the contrast"]]
---

Hi Makers, today we'll see how to use a **20×4 I2C LCD display.**

This type of LCD is ideal for displaying text and numbers, hence the name “character LCD”. The I2C LCDs I'm using in this tutorial come with a **small extra circuit mounted on the back of the module.** This module has a PCF8574 chip (for I2C communication) and a potentiometer to adjust the LED backlight. The advantage of an I2C LCD is that **the wiring is very simple.** You only need two data pins to control the LCD display.

This way we **save pins** on our Arduino Uno.

## Adjusting the contrast

After connecting the LCD display, you'll need to adjust its contrast. On the I2C module you'll find a potentiometer that you can turn with a small screwdriver.

Plug in the **Arduino's USB** connector to power the LCD. You should see the backlight come on. Now turn the potentiometer until you can read the characters. **If anyone wants to buy one, here is the link:**

## Wiring diagram

![LCD ARDUINO UNO](/wp-content/uploads/2023/03/lcd20x4-i2c-arduino-uno.png)

## Pin-by-pin wiring

| I2C module | Arduino Uno |
| --- | --- |
| GND | GND |
| VCC | 5V |
| SDA | A4 |
| SCL | A5 |

## How the code works

The line `LiquidCrystal_I2C(0x27, 20, 4)` says three things: the I2C address of the module (`0x27`), the number of columns (20) and the number of rows (4). For a 16×2 display just write `(0x27, 16, 2)`.

`lcd.setCursor(column, row)` moves the writing position. Columns and rows are counted **from zero**: `setCursor(3, 1)` is the fourth column of the second row. `lcd.print()` writes the text from that position.

## If the display stays blank

- **Backlight on but no characters**: it is almost always the contrast. Slowly turn the potentiometer on the back.
- **Rows of solid squares**: the display is powered but receives no data. Check SDA and SCL, which often get swapped.
- **Different address**: some modules use `0x3F` instead of `0x27`. The "I2C scanner" example sketch in the IDE prints the right address on the serial monitor.
- **Compile error**: the LiquidCrystal_I2C library is missing. Install it from Sketch → Include Library → Manage Libraries.

## Code

The code is below: copy it and paste it into the Arduino IDE.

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
