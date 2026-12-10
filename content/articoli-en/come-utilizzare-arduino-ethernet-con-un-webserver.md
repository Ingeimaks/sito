---
titolo: "How to use Arduino Ethernet with a web server"
titoloSeo: "How to use Arduino Ethernet with a web server"
slug: "arduino-ethernet-shield-web-server"
descrizione: "Find out how to use the Ethernet Shield with Arduino Uno and connect your project to the internet. Connection speed up to 10/100 Mb."
serve: [["Arduino Uno",""],["Ethernet Shield","it plugs on top of the Arduino"],["Ethernet cable","to your home router"],["LED with a 220 Ω resistor","on pin 7"],["USB cable","to upload the sketch and read the serial monitor"]]
---

Hi everyone, Makers, today we'll explore how to use **the Ethernet Shield** with **Arduino Uno** in a detailed and professional way. **The Ethernet Shield** is a device that lets **Arduino** connect to the Internet easily, so it can send and receive data from anywhere in the world through **an Internet connection.**

> This board is based on the **W5100 chip**, which has a 16 KB internal buffer and a **connection speed of up to 10/100 Mb.**

One of the key features **of the Ethernet Shield** is its built-in **micro SD slot**, which lets you store a large amount of data and serve **entire websites** using just an Arduino. However, using this feature requires an **external SD library**, which is not bundled with the software.

> If you're into IoT projects with Arduino, we recommend you also take a look at [our article on how to use the ESP8266 as an Access Point to control an LED from a smartphone!](/usare-esp8266-in-access-point-e-controllare-un-led-da-smartphone/)

In the article that follows, we'll explore the details of the Ethernet Shield, from the wiring process to using it with an **external SD library**. We'll guide you through the process step by step, giving you a complete understanding of this important expansion board for **Arduino**.

If you're interested in using **the Ethernet Shield** for your next **IoT application or for controlling remote devices over the Internet,** keep reading our detailed and professional article.

**If you want to buy one, here is the link:** [https://amzn.to/3JAr2Le](https://amzn.to/3JAr2Le)

## Wiring diagram

![Arduino Ethernet](/wp-content/uploads/2023/03/Arduino_ethernet-jpg.webp)

## How the code works

1. **MAC address.** The lines with `byte mac[]` give the board a network address. If you use two Arduinos with an Ethernet Shield on the same network, they must have two different MACs.
2. **IP address.** `Ethernet.begin(mac)` asks the router for an address, so you do not have to type it by hand. The sketch prints it on the serial monitor (9600 baud) after the text "server is at".
3. **The page.** Type that address in the browser of a computer or phone connected to the same network: the "Webserver Arduino Ingeimaks" page appears with an icon.
4. **The command.** A click on the icon reloads the page with `?on` or `?off` at the end of the address. Arduino reads that word and changes the state of **pin 7**.

In the sketch `?on` drives the pin LOW and `?off` drives it HIGH. That is the right logic for many relay modules and for an LED wired to 5 V. If your LED is wired between pin 7 and GND and you see it doing the opposite, swap `LOW` and `HIGH` in those two lines.

## Pins to keep free

The Ethernet Shield talks to Arduino over the SPI port: on an Arduino Uno it uses pins **10, 11, 12 and 13**, plus **pin 4** for the microSD card. Use the others for LEDs, sensors and relays.

## If the page does not open

- The serial monitor shows `0.0.0.0`: the router did not assign an address. Check the cable and that the lights on the Ethernet socket are on.
- The computer or phone must be on the **same network** as the Arduino.
- After plugging in the cable, press the reset button on the board so the address request starts again.

## Code

The code is below: copy it and paste it into the Arduino IDE.

**WebServer_LED.ino**

```cpp
#include <SPI.h>
#include <Ethernet.h>

int pinLED = 7; // pin a cui è connesso il LED
boolean acceso = false;
// Mac Address di Arduino
byte mac[] = {
  0xDE, 0xAD, 0xBE, 0xEF, 0xFE, 0xED
};

// Viene inizializzata la libreria Ethernet di Arduino e il webserver gira sulla porta 80
EthernetServer server(80);

void setup() {
  pinMode(pinLED,OUTPUT);
  digitalWrite(pinLED,LOW);
  Serial.begin(9600);
  // Viene inilizzato il webserver e la connessione di rete
  Ethernet.begin(mac);
  server.begin();
  Serial.print("server is at ");
  Serial.println(Ethernet.localIP());
}

void loop() {
  // Vengono ascoltati nuovi client
  EthernetClient client = server.available();
  if (client) {
    Serial.println("new client");
    // Finisce una richiesta HTTP
    boolean currentLineIsBlank = true;
    String postText ="";
    while (client.connected()) {
      if (client.available()) {
        char c = client.read();
        if(postText.length()<10){
          postText +=c;
        }
        // Se viene completato l'invio della richiesta HTTP, allora il server invia la risposta
        if (c == '\n' && currentLineIsBlank) {
          // Viene fatta una risposta HTTP, in pratica viene creata una pagina WEB in HTML
          client.println("HTTP/1.1 200 OK");
          client.println("Content-Type: text/html");
          client.println("Connection: close");  // Dopo la risposta la connessione si interrompe
          client.println();
          client.println("<meta charset=UTF-8>"); // serve per inserire i caretteri speciali
          client.println("<!DOCTYPE HTML>");
          client.println("<html>");
          client.println("<head> <TITLE>WEB SERVER</TITLE> </head>"); // Viene creato il Titolo
          client.println("<body> <h1>Webserver Arduino Ingeimaks</h1>"); // Viene inserito del testo
          client.println("<h3> Attraverso questa pagina è possibile accendere e spegnere un LED </h3>");
          client.println("</body>");
          client.println("</html>");
          break;
        }
        if (c == '\n') {
          currentLineIsBlank = true;
        }
        else if (c != '\r') {
          currentLineIsBlank = false;
        }
      }
    }
    // Se l'utente ha premuto l'icona per accendere il LED
    if(postText.indexOf("?on") >0){
          digitalWrite(pinLED,LOW);
          Serial.println("Accendi");
          acceso = true;
        }
     // Se l'utente ha premuto l'icona per spegnere il LED
     if(postText.indexOf("?off") >0 ){
       digitalWrite(pinLED,HIGH);
        Serial.println("Spegni");
        acceso = false;
       }
      // Viene cambiata la pagina WEB a seconda che il LED sia spento, oppure acceso
      if(acceso){
          client.println("<a href=\"./?off\"> <img src = \"http://ismanettoneblog.altervista.org/blog/wp-content/uploads/2014/03/led-red.png\"alt = \"Spegni\" ></a>");
          client.println("<h3> Il LED è acceso </h3>");
        }else{
          client.println("<a href=\"./?on\"> <img src = \"http://ismanettoneblog.altervista.org/blog/wp-content/uploads/2014/03/led-green.png\"alt = \"Accendi\" ></a>");
          client.println("<h3> Il LED è spento </h3>");
          }
    delay(1);
    // Viene chiusta la connessione
    client.stop();
    Serial.println("client disconnected");
  }
}
```

@[youtube](h3IM7x1CWgs)
