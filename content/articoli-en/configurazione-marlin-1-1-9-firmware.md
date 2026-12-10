---
titolo: "Configuring Marlin 1.1.9 firmware for your 3D printer: a detailed guide"
titoloSeo: "Configuring Marlin 1.1.9 firmware for your 3D printer"
slug: "marlin-1-1-9-firmware-configuration"
descrizione: "How to configure the Marlin 1.1.9 firmware for your 3D printer with this detailed guide. See which lines to change to set it up correctly."
---

Hi everyone, today I'm finally writing a guide on how to program Marlin, the firmware that will be loaded onto our control board. I have personally tested every setting in this guide on my own 3D printer.

Here you can find the previous articles:

[1) How to build a cheap 3D printer \[ Introduction \]](/come-costruire-una-stampante-3d-fai-da-te/)
[2) Assembling the Z axis](/assembliamo-asse-z/)
[3) Mounting the 3D PRINTER HEATED BED](https://www.youtube.com/watch?v=IfElhqdxppU)
[4) Assembling the XY axes](/assembliamo-assi-x-y/)
[5) Assembling the electronics](/assemblaggio-elettronica-di-una-stampante-3d/)

> If you have any problems or questions, you can contact me on Facebook or Instagram.

> If you haven't read the previous article, you can find it [HERE](/assembliamo-assi-x-y/)

## Why did I decide to write these articles?

I decided to write these articles to help people who intend to build a 3D printer with their own hands. Since it's not such an easy project to build, I decided to help other people. But above all, so that they don't make all the mistakes I made. We can think of these articles as a guideline for building a 3D printer, because everyone chooses the design they like best … I hope you like mine 😉.

## LET'S GET STARTED

Before starting the configuration we need to download the necessary files:

- Download the Arduino IDE from the [OFFICIAL SITE;](https://www.arduino.cc/en/Main/Software)
- Download Marlin from [HERE (by clicking on 1.1.X);](http://marlinfw.org/meta/download/)
- Extract the ZIP file and open the Marlin.ino file;
- [Useful site for calculating the steps;](https://blog.prusaprinters.org/calculator/)
- Click on the "Configuration.h" tab at the top;

![Marlin configuration](/wp-content/uploads/2023/03/configurazioneh.png)

### **Now the real FIRMWARE configuration begins!**

Here is the list of all the lines we need to change:

- 84 – Change the printer author name (Ingeimaks, default config)
- 126 – Serial communication
- 134 – Change the Motherboard (boards.h)
- 139 – 3D printer name
- 149 – Enter the number of extruders
- 152 – Filament diameter
- 318 – Change TEMP\_SENSOR\_BED
- 358 – Change BED\_MAXTEMP
- 383 – Change the values
- 510 – Cartesian
- 513 – Change the END-STOP value
- 611 – Change DEFAULT\_AXIS\_STEPS\_PER\_UNIT
- 848 – 3D printer directions
- 879 – Change the bed size
- 883 – Extruder position
- 1394 – Language
- 1427 – SD
- 1484 – Encoder direction
- 1507 – Speaker
- 1530 – LCD

These are the basic parameters to change in Marlin; then there is also the Configuration\_adv tab, where we can change the protection parameters!

### If you want the firmware I loaded on my 3D printer, you can find it on Patreon; in the zip file I've included all the files needed to configure MARLIN properly.

## Download

Here are all the files needed for the GUIDE.

[Simplify3D](https://www.simplify3d.com/)

[Firmware](https://www.patreon.com/posts/download-marlin-31608500)

@[youtube](MtBaeOVHzbQ)
