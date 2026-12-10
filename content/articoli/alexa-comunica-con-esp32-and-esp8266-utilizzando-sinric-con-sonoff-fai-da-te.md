---
titolo: "Alexa comunica con ESP32 ed ESP8266 utilizzando Sinric con Sonoff"
titoloSeo: "Alexa comunica con ESP32 and ESP8266 utilizzando SINRIC"
data: "2019-12-06T10:25:00"
aggiornato: "2023-03-12T18:40:19"
categorie: ["progetti-esp32","progetti-esp8266"]
descrizione: "Controlla i tuoi dispositivi ESP32 e ESP8266 con l'aiuto di Alexa utilizzando SINRIC e Sonoff. Scopri come farlo in questo tutorial ..."
copertina: "/wp-content/uploads/2023/03/alexa-comunica-con-esp32-esp8266-sinric.png"
serve: [["ESP32 oppure ESP8266","per esempio NodeMCU o WeMos D1 mini"],["Modulo relè","per simulare un Sonoff"],["Dispositivo Alexa","un Echo oppure l'app Alexa sul telefono"],["Account Sinric","gratuito, serve per la API key"],["Rete Wi-Fi a 2,4 GHz","le schede ESP non usano i 5 GHz"],["Arduino IDE","sul computer, per caricare lo sketch"]]
---

Ciao a tutti, in questo articolo andremo a realizzare una comunicazione tra **Alexa e ESP32-ESP8266** andando a simulare un sonoff con relay.

> Il progetto è totalmente gratuito se volete supportare la mia crescita su YOUTUBE ho aperto un [Patreon](https://www.patreon.com/Ingeimaks), dove pubblico contenuti speciale ed escusivi! Se non avete visto il video su come caricare il primo programma su ESP32 lo potete trovare [QUI](/esp32-ide-arduino-introduzione/)

## Come avviene la comunicazione tra Alexa e ESP32-ESP8266?

La **comunicazione** avviene grazie a Sinric, è possibile connettere le schede di sviluppo **WeMos** mini D1, ESP8266, ESP32 o **Arduino con Alexa**.
Procedura da effettuare:

- Vai sul SITO [sinric.com](https://www.sinric.com/);
- Effettuare la registrazione;
- Clicchiamo sul tasto ADD per aggiungere un dispositivo;
- Aggiungiamo descrizione, nome ed il tipo;
- Copiamo API KEY per connetterci con la scheda;
- Scaricare il file in basso alla pagina;
- Estrai il file Zip;
- Apri un file di Arduino;
- Sostituisci “Place your API key here”;
- “your wifi ssid”;
- “your wifi password”;
- Attiva la skill “Sinric” dalla sezione “Skill”;
- Accedi con le credenziali che hai utilizzato prima;
- Chiedi ad Alexa: “Alexa, trova i dispositivi”

> Spero vivamente che questa guida sia stata molto chiara e diretta, se è stato così allora vi invito ad iscrivervi al mio canale [CLICCANDO QUI](https://bit.ly/2Chdph2) per avere in esclusiva articoli di questo genere.

> Se avete dei consigli su come migliorare questo progetto non esitate a contattarmi

## Collegare il relè

Il modulo relè ha tre fili verso la scheda: alimentazione, GND e il segnale **IN**, che va su un pin digitale della ESP. È lo stesso pin che trovi indicato nello sketch: se ne usi un altro, cambialo anche nel codice.

> Dall'altra parte del relè può passare la tensione di rete a 230 V. Se non hai esperienza con gli impianti elettrici, fai le prove con un carico a bassa tensione, per esempio una striscia LED a 12 V.

## Se Alexa non trova il dispositivo

- Controlla che la rete Wi-Fi sia a **2,4 GHz**: ESP32 ed ESP8266 non si collegano a quelle a 5 GHz.
- Verifica di aver copiato la **API key** per intero, senza spazi prima o dopo.
- La skill Sinric deve essere attivata con **lo stesso account** usato sul sito.
- Apri il monitor seriale dell'IDE: se la scheda non si collega al Wi-Fi lo vedi subito da lì.
- Dopo ogni modifica chiedi di nuovo: "Alexa, trova i dispositivi".

Oggi esiste anche **Sinric Pro**, la versione più recente del servizio. Il principio è lo stesso, ma libreria e chiavi sono diverse da quelle di questa guida.

## Download

[Codice Arduino](https://www.mediafire.com/file/bb2poubzlgk4eze/Ingeimaks_ALEXA_ESP32_ESP8266_Sinric.rar/file)

@[youtube](nYen86CvUzg)
