---
titolo: "Come creare una pedaliera joystick con Arduino Uno + Cambio sequenziale (Library UnoJoy)"
titoloSeo: "Come creare una pedaliera joystick con Arduino Uno"
data: "2019-09-19T10:16:00"
aggiornato: "2023-03-26T18:39:27"
categorie: ["progetti-arduino"]
descrizione: "Realizza una pedaliera joystick personalizzata con Arduino Uno grazie alla guida passo-passo di questo tutorial:"
copertina: "/wp-content/uploads/2023/03/copertina-pedaliera-joystick-arduino-diy-fai-da-te.png"
serve: [["Arduino Uno","originale o compatibile con il chip USB riprogrammabile"],["Potenziometri da 10 kΩ","uno per ogni pedale, sugli ingressi analogici"],["Pulsanti","per il cambio sequenziale, sugli ingressi digitali"],["Cavo USB",""],["PC con Windows","con UnoJoy, Atmel FLIP e x360ce"]]
---

Ciao a tutti, in questo articolo andremo a realizzare e costruire una pedaliera e un cambio sequenziale con Arduino uno, rendendolo un joystick.

> Il progetto del cambio sequenziale è possibile trovarlo su [Patreon](https://bit.ly/2kpQjiJ), questo è un contenuto speciale per ringraziare tutte le persone che mi supportano

Andremo a costruire un **controller** che è possibile utilizzare **su Steam.**

Steam è una piattaforma sviluppata da Valve che si occupa di distribuzione digitale, di gestione dei diritti digitali, di modalità di gioco multi giocatore e di comunicazione.

>
> Puoi anche trovare sulla mia [pagina](/come-creare-un-volante-joystick-con-arduino-uno-library-unojoy/) un **simulatore di guida costruito con Arduino Uno**. Non perdere l’occasione di scoprire questa interessante **progettazione!**

Ho deciso di realizzare questo progetto perché sono un appassionato di corse.

Poiché **giocare con la tastiera** oppure con un joystick diventava sempre più **noioso,** ho cercato su amazon per compare un simulatore di guida però i **prezzi erano un po’ alti.**

Per qualche giorno ho pensato come **realizzare un simulatore** di guida con **costi minori** e girovagando su internet mi è venuta un’idea.

Adesso sono qui per esporvela, spero vi piaccia.

> Se avete dei consigli su come migliorare questo progetto non esitate a contattarmi

## Come trasformare Arduino in un Controller?

L’articolo prevede di flashare il chip di comunicazione di Arduino per renderlo riconoscibile come un gamepad USB. La **procedura è sicura e reversibile**; tuttavia io non mi assumo alcuna responsabilità in caso di problemi o malfunzionamenti.

Come prima cosa **scaricate l’ultima versione di UnoJoy**, una libreria che grazie ad un apposito firmware trasformerà Arduino in un dispositivo rilevabile come un joystick USB. Per **utilizzare UnoJoy** occorre come prima cosa **installare gli appositi driver** eseguendo il file **InstallUnoJoyDrivers.bat** che trovate nella cartella precedentemente scaricata.

Bisogna anche installare **l’ATmel FLIP tool** che servirà alla nostra libreria “UnoJoy” per poter flashare il firmware sul chip di comunicazione di Arduino.

## Come caricare il firmware su Arduino?

Come prima cosa occorre mettere **Arduino in modalità DFU** (Device Firmware Update) facendo un **contatto tra i due pin** più a sinistra del gruppo di sei pin sporgenti che si trovano accanto alla presa USB ( potete vedere i due pin in figura ) in questo modo abbiamo **flashato il firmware su Arduino.**

Facendo un contatto tra questi due pin i vari led di Arduino si illumineranno per una breve durata di tempo. Adesso bisogna eseguire il file di UnoJoy **TurnIntoAJoystick.bat**, e dopo aver disconnesso e riconnesso Arduino a computer, questo verrà **rilevato come JoyStick** invece che come Arduino. Per tornare ad avere un Arduino standard la procedura è identica, ma il file da eseguire questa volta è TurnIntoAnArduino.bat.

![DFU ARDUINO](/wp-content/uploads/2023/03/dfu-1024x765.webp)

## Costruiamo un semplice controller

Per **costruire un controller**, andremo a costruire un **volante**, ci servirà un potenziometro da 10K ohm collegato sul pin A0 (vedi figura in basso). Invece come codice dobbiamo utilizzare la libreria UnoJoy quindi occorre copiare **il file UnoJoy.h** nella cartella dove andrete a salvare lo sketch [**(Vedere il video su YouTube).**](https://www.youtube.com/embed/nCQKoZ5gcmk)

![potenziometro arduino](/wp-content/uploads/2023/03/potenziometro-jpg.webp)

## Come giocare su Steam?

La maggior parte dei giochi su Steam riconosce come **gamepad** quello di **XBOX360**, esiste un programma capace di mappare un qualunque controller USB su un gamepad per XBOX360 virtuale: **x360ce.** Scaricate la versione a **64bit o a 32bit** a seconda del vostro gioco.

Una volta estratto, copiate il file x360ce.exe nella cartella contenente l’eseguibile del gioco, fate partire **x360ce.exe** che avete appena copiato e questo riconoscerà la presenza di un JoyStick USB.

![X360](/wp-content/uploads/2023/03/x360.ce_.png)

> Se volete costruire anche un volante controller ho realizzato un video tutorial sul [**mio canale YouTube.**](https://www.youtube.com/embed/nCQKoZ5gcmk)

## Codice e download

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Ingeimaks_Arduino_Joystick.ino**

```cpp
/* Arduino USB Joystick HID demo */

/* Author: Darran Hunt
  Released into the public domain.
  Update by RICLAMER in 25/03/2014 to use Analog ports and digital ports
  This code is to be used with Arduino UNO (6 axis and 13 Button )
  This code is compatible with Arduino Mega.
*/

/* INSTALATION
 Just install POT in each analog port. Using the _Grnd _Analog _5V Arduino.
 Like this image: http://arduino.cc/en/uploads/Tutorial/joy_sch_480.jpg
 To setup the buttons, just install you prefered button switch under GND and Port Digital 02~13.
 Use Flip to erease and burn this firmware DFU: https://github.com/harlequin-tech/arduino-usb/blob/master/firmwares/Arduino-big-joystick.hex
 I used Arduino R3 with Atmega 16U2.
*/

#undef DEBUG

#define NUM_BUTTONS  40             // you don't need to change this value
#define NUM_AXES  8        // 6 axes to UNO, and 8 to MEGA. If you are using UNO, don't need to change this value.

typedef struct joyReport_t {
 int16_t axis[NUM_AXES];
 uint8_t button[(NUM_BUTTONS + 7) / 8]; // 8 buttons per byte
} joyReport_t;

joyReport_t joyReport;

uint8_t btn[12];
int fulloff = 0;
void setup(void);
void loop(void);
void setButton(joyReport_t *joy, uint8_t button);
void clearButton(joyReport_t *joy, uint8_t button);
void sendJoyReport(joyReport_t *report);

void setup()
{
 //set pin to input Button
 for ( int portId = 02; portId < 13; portId ++ )
 {
   pinMode( portId, INPUT_PULLUP);
 }
 Serial.begin(115200);
 delay(200);

 for (uint8_t ind = 0; ind < 8; ind++) {
   joyReport.axis[ind] = ind * 1000;
 }
 for (uint8_t ind = 0; ind < sizeof(joyReport.button); ind++) {
   joyReport.button[ind] = 0;
 }
}

// Send an HID report to the USB interface
void sendJoyReport(struct joyReport_t *report)
{
#ifndef DEBUG
 Serial.write((uint8_t *)report, sizeof(joyReport_t));
#else
 // dump human readable output for debugging
 for (uint8_t ind = 0; ind < NUM_AXES; ind++) {
   Serial.print("axis[");
   Serial.print(ind);
   Serial.print("]= ");
   Serial.print(report->axis[ind]);
   Serial.print(" ");
 }
 Serial.println();
 for (uint8_t ind = 0; ind < NUM_BUTTONS / 8; ind++) {
   Serial.print("button[");
   Serial.print(ind);
   Serial.print("]= ");
   Serial.print(report->button[ind], HEX);
   Serial.print(" ");
 }
 Serial.println();
#endif
}

// turn a button on
void setButton(joyReport_t *joy, uint8_t button)
{
 uint8_t index = button / 8;
 uint8_t bit = button - 8 * index;

 joy->button[index] |= 1 << bit;
}

// turn a button off
void clearButton(joyReport_t *joy, uint8_t button)
{
 uint8_t index = button / 8;
 uint8_t bit = button - 8 * index;

 joy->button[index] &= ~(1 << bit);
}

/*
  Read Digital port for Button
  Read Analog port for axis
*/
void loop()
{

 /* Move all of the Analogic axis */
 /* Arduino UNO have only 6 port. Will be necessary set to 0; the not used port */
 /* In this example, i will use just 3 axis. X, Y, Z */
 /* if you will use all 6 analog ports, set axis < 3, to axis < 5 */

 for (uint8_t axis = 1; axis < 3; axis++) // 2 - A1 = Gas Pedal
 {

   joyReport.axis[axis] = map(analogRead(axis), -180, 180, -32768, 32767 );

 }

 //Set to 0; the not used analog port.
 //if you will use all 6 analog ports, exclude the lines, axis[3] at axis [5] */
 //Report.axis[3] = 0;

// You need to ground A1 pin, because its the Y axis and if you dont use it, need to ground.

 joyReport.axis[5] = A1;
 joyReport.axis[7] = 0;
 joyReport.axis[8] = 0;

 //Send Data to HID
 sendJoyReport(&joyReport);

 delay(35);
 fulloff = 0;
}
```

[Libreria UnoJoy](https://www.mediafire.com/file/3xexhd3qns7633q/unojoy.rar/file)

[X360ce 32Bit](https://www.mediafire.com/file/mhgjvadjyri7ysp/x360ce32bit.zip/file)

[X360ce](https://www.mediafire.com/file/7p7zoy5c77jod9n/x360ce.rar/file)

[Atmel FLIP](https://www.mediafire.com/file/35vyh7fhjwvv4kg/JRE+-+Flip+Installer+-+3.4.7.112.rar)

[Cambio Sequenziale Fai Da Te](https://www.patreon.com/posts/video-come-un-30082348)

@[youtube](35LdbbH0AKI)
