---
titolo: "Assembling a 3D printer: the complete guide to building your own DIY printer"
titoloSeo: "Assembling a 3D printer: the complete guide"
slug: "3d-printer-electronics-assembly"
descrizione: "How to assemble a 3D printer with this detailed guide. Learn the essential steps for wiring the electronics and building your own 3D printer."
serve: [["RUMBA board","with the Marlin firmware already loaded"],["Stepper motor drivers","A4988 or DRV8825"],["Power supply","12 to 35 V"],["RepRap LCD display","mind the connectors that need swapping"],["Multimeter","to set the VREF on the drivers"]]
---

Hi everyone! I'm starting to publish a series of articles on building a DIY 3D printer. In these articles I'll talk about building a printer, from making the frame to assembly, programming, cost …

Here you can find the previous articles:

[1) How to build a cheap 3D printer \[ Introduction \]](/come-costruire-una-stampante-3d-fai-da-te/)
[2) Assembling the Z axis](/assembliamo-asse-z/)
[3) Mounting the 3D PRINTER HEATED BED](https://www.youtube.com/watch?v=IfElhqdxppU)
[4) Assembling the XY axes](/assembliamo-assi-x-y/)
[5) Configuring Marlin 1.1.9 GUIDE](/configurazione-marlin-1-1-9-firmware/)

> If you have any problems or doubts, you can contact me on Facebook or Instagram.

> If you haven't read the previous article, you can find it [HERE](/configurazione-marlin-1-1-9-firmware/)

## Why did I decide to write these articles?

I decided to write these articles to help people who intend to build a 3D printer with their own hands. Since it isn't such a simple project to pull off, I decided to help other people. But above all, so that they don't make all the mistakes I made. You can think of these articles as a guideline for building a 3D printer, because everyone chooses the design they like best … I hope you like mine 😉.

## Electronics

To assemble all the electronics we have to start from the fact that every board has its own datasheet. In my case we're going to use the [RUMBA](https://reprap.org/wiki/RUMBA); if you haven't uploaded the firmware to the board yet, you can check this [guide](/configurazione-marlin-1-1-9-firmware/).

Once the firmware is uploaded, let's move on to assembling the electronics:

![Rumba 3D printer electronics](/wp-content/uploads/2023/03/rumba-collegamento.png)

The Rumba has many **advantages**, for example:

- It has an ATmega2560;
- Six motor outputs driven by Pololu pin-compatible stepper drivers;
- Extract the ZIP file and open the Marlin.ino file;
- It accepts any 12V-35V power supply;
- Touchscreen controller (TFT);
- 3 extruders;
- 2 motors for the Z axis.

## Pinout

A very important point is that when we fit a **Reprap LCD** we have to reverse the pins (watch the video to understand this better);

We also have to check the **VREF on the drivers**. VREF, short for Voltage Reference, is a value that always stays the same once it has been set, and it is used precisely as a reference. The stepper motors in our **3D printers** use the VREF to regulate the amount of current supplied to the motor: a VREF that is too high supplies too much current and makes the motor overheat. There is a simple formula to work out the correct VREF:

### **Vref = I x 8 x R**

Where I is the current required by the motor and R is the resistor on the driver.
As for R, its value is 0.05 for the A4988 driver, while it is 0.10 for the DRV8825 driver

## Download

**You can find the .dxf files of the frame on Patreon. There you'll also find special content reserved for patrons only.**

My goal is to create a community of Makers who are passionate about 3D printing, electronics and computing

[.DXF files](https://www.patreon.com/posts/tutti-i-pezzi-la-29479319)

@[youtube](W5cOXbIIX6U)
