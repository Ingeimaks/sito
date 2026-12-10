---
titolo: "How to upload your first program to Arduino"
titoloSeo: "How to upload your first program to Arduino"
slug: "upload-first-program-arduino"
descrizione: "In this tutorial I'll show you how to upload your first program to Arduino, with detailed instructions and a practical Blink example."
serve: [["Arduino Uno",""],["USB cable","the one that fits the board"],["Arduino IDE","on your computer, to upload the sketch"]]
---

Hi everyone, I'm an electronics enthusiast and I decided to write this article to help anyone who is just getting started with Arduino upload their first program.

Before we begin, it's important to understand that Arduino is a programmable electronic board based on a microcontroller. With Arduino you can build all kinds of projects, from controlling LED lights to automating more complex systems.

The first step to using Arduino is to download the IDE, that is, the integrated development environment, from the official website. Once the IDE is downloaded and installed, we can move on to creating our first program.

To upload the program, connect the USB cable to the Arduino board and to the computer. Once the computer recognizes the board, you can go ahead and write the code. The code is written in the Arduino IDE and can be run directly on the board.

The first example program I recommend uploading is “Blink”. This program makes the LED built into the board blink at one-second intervals. The code for the program is the following:

```
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}
```

After writing the code, it's important to check that there are no errors. To do that, just click the “Verify” button in the IDE. If there are no errors, we can go ahead and upload the program to the board.

To upload the program, just click the “Upload” button in the IDE. After a few moments the program will be uploaded to the board and the LED will start blinking at one-second intervals.

That's it! We've uploaded our first program to Arduino. Of course, this is only the beginning and there are many other things you can do with Arduino. I hope this article was useful and helped you understand how to upload your first program.

Below you'll find my video tutorial on how to upload your first program to Arduino:

> Have fun with Arduino!

@[youtube](luhfh_0leOc)
