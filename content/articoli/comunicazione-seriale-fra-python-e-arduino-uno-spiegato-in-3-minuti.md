---
titolo: "Comunicazione seriale fra Python e Arduino Uno, spiegata in 3 minuti"
titoloSeo: "Comunicazione Seriale fra Python e Arduino UNO"
data: "2019-12-18T10:27:00"
aggiornato: "2023-03-26T18:36:20"
categorie: ["progetti-arduino"]
descrizione: "Come creare una comunicazione seriale tra Python e Arduino UNO. Guida completa con esempi pratici e codici sorgente per controllare i tuoi ..."
copertina: "/wp-content/uploads/2023/03/Copertina_comunicazione_python_arduino.png"
serve: [["Arduino Uno",""],["Cavo USB",""],["Computer con Python",""],["Libreria pyserial","si installa con pip"],["Arduino IDE","sul computer, per caricare lo sketch"]]
---

Ciao a tutti in questo nuovo articolo parleremo di **PYTHON** che comunica con Arduino UNO

Ecco un esempio che chiarirà molti dubbi **sulla comunicazione seriale.**Python è un linguaggio di programmazione ad alto livello, supporta diversi paradigmi di programmazione, come quello object-oriented (con supporto all’ereditarietà multipla). **Python** è un linguaggio pseudocompilato: un interprete si occupa di analizzare il codice sorgente (semplici file testuali con estensione .py) e, se sintatticamente corretto, di eseguirlo. In Python, non esiste una fase di compilazione separata (come avviene in C, per esempio) che generi un file eseguibile partendo dal sorgente.

## Comunicazione Seriale

**La trasmissione seriale è una modalità di comunicazione** tra dispositivi digitali nella quale i bit sono trasferiti lungo un canale di **comunicazione** uno di seguito all’altro e giungono sequenzialmente al ricevente nello stesso ordine in cui li ha trasmessi il mittente. Per avvenire questa **comunicazione** scaricate tutti i file in basso.
Adesso dovete caricare su **Arduino lo sketch** che invia un valore sulla serial, e su python scrivete uno sketch che legge questi valori!

## Come funzionano i due programmi

**Lato Arduino.** `Serial.begin(9600)` apre la porta seriale a 9600 baud. Nel `loop()` la scheda scrive `1` e va a capo, una volta al secondo.

**Lato Python.** `serial.Serial("COM7", 9600)` apre la stessa porta dal computer, alla stessa velocità. `readline()` aspetta finché arriva una riga intera e la restituisce.

Le due velocità devono essere **identiche**: se da una parte c'è 9600 e dall'altra 115200, arrivano solo caratteri senza senso.

## Prima di provare

1. Installa la libreria con `pip install pyserial`. Il pacchetto si chiama *pyserial*, anche se nel codice si scrive `import serial`.
2. Cambia `COM7` con la porta del tuo Arduino: la leggi nell'IDE, nel menu Strumenti → Porta. Su Linux ha un nome come `/dev/ttyACM0`, su Mac come `/dev/cu.usbmodem…`.
3. **Chiudi il monitor seriale** dell'IDE: la porta può essere usata da un solo programma alla volta, e se è aperta lì Python dà errore.

## La versione per Python 3

Lo script qui sotto è scritto per Python 2, dove `print` si usa senza parentesi. Con Python 3 va scritto così:

```python
import serial
import time

arduino = serial.Serial("COM7", 9600)
time.sleep(2)  # Arduino si riavvia quando si apre la porta: gli diamo il tempo

while True:
    riga = arduino.readline().decode().strip()
    print(riga)
```

`decode()` trasforma i byte ricevuti in testo e `strip()` toglie il ritorno a capo finale.

## E nell'altro verso?

Per mandare dati da Python ad Arduino si usa `arduino.write(b"1")`. Dal lato Arduino si legge con `Serial.available()` e `Serial.read()`: è il modo più semplice per accendere un LED o muovere un motore da un programma sul computer.

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Code_Arduino-Ingeimaks.ino**

```cpp
void setup() {
  // put your setup code here, to run once:
Serial.begin(9600);
}

void loop() {
  // put your main code here, to run repeatedly:
Serial.println("1");
delay(1000);
}
```

**Python-Arudino-Comunicazione.py**

```python
import serial
import time
arduino = serial.Serial("COM7",9600)
time.sleep(1)

while(True):
    print arduino.readline()
    time.sleep(1)
```

@[youtube](sDfXX4MXIEY)
