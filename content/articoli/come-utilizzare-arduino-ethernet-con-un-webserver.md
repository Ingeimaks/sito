---
titolo: "Come utilizzare Arduino Ethernet con un web server"
titoloSeo: "Come utilizzare Arduino Ethernet con un WebServer"
data: "2020-05-09T11:28:00"
aggiornato: "2023-03-26T18:33:36"
categorie: ["progetti-arduino"]
descrizione: "Scopri come utilizzare l'Ethernet Shield con Arduino Uno e connettere il tuo progetto ad internet. Velocità di connessione fino a 10/100Mb"
copertina: "/wp-content/uploads/2023/03/Copertina_arduino_ethernet.png"
---

Ciao a tutti Maker, oggi esploreremo come utilizzare **l’Ethernet Shield** con **Arduino Uno** in modo dettagliato e professionale. **L’Ethernet Shield** è un dispositivo che consente ad **Arduino** di connettersi facilmente a Internet, permettendogli di inviare e ricevere dati da qualsiasi parte del mondo attraverso **una connessione Internet.**

> Questa scheda si basa sul **chip W51000**, che ha un buffer interno da 16 KB e una velocità di **connessione fino a 10/100 Mb.**

Una delle caratteristiche chiave **dell’Ethernet Shield** è la presenza di uno **slot micro SD** integrato, che consente di archiviare un gran numero di dati e di servire **interi siti Web** utilizzando solo Arduino. Tuttavia, l’uso di questa funzionalità richiede l’utilizzo di una **libreria SD esterna**, che non viene fornita in bundle con il software.

> Se sei appassionato di progetti IoT con Arduino, ti consigliamo di dare un’occhiata anche [al nostro articolo su come utilizzare ESP8266 in Access Point per controllare un LED da smartphone!](/usare-esp8266-in-access-point-e-controllare-un-led-da-smartphone/)

Nell’articolo che segue, esploreremo i dettagli dell’Ethernet Shield, dal processo di collegamento al suo utilizzo con una **libreria SD esterna**. Ti guideremo attraverso il processo passo passo, offrendoti una comprensione completa di questa importante scheda di espansione per **Arduino**.

Se sei interessato ad utilizzare **l’Ethernet Shield** per la tua prossima applicazione **IoT o per il controllo di dispositivi remoti attraverso Internet,** continua a leggere il nostro articolo dettagliato e professionale.

**Se qualcuno lo volesse acquistarla ecco il link :** [https://amzn.to/3JAr2Le](https://amzn.to/3JAr2Le)

## Schema di collegamento

![Arduinio ethernet ](/wp-content/uploads/2023/03/Arduino_ethernet-jpg.webp)

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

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
