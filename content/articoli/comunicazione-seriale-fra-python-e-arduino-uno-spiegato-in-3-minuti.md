---
titolo: "Comunicazione seriale fra Python e Arduino Uno, spiegata in 3 minuti"
titoloSeo: "Comunicazione Seriale fra Python e Arduino UNO"
data: "2019-12-18T10:27:00"
aggiornato: "2023-03-26T18:36:20"
categorie: ["progetti-arduino"]
descrizione: "Come creare una comunicazione seriale tra Python e Arduino UNO. Guida completa con esempi pratici e codici sorgente per controllare i tuoi ..."
copertina: "/wp-content/uploads/2023/03/Copertina_comunicazione_python_arduino.png"
---

Ciao a tutti in questo nuovo articolo parleremo di **PYTHON** che comunica con Arduino UNO

Ecco un esempio che chiarirà molti dubbi **sulla comunicazione seriale.**Python è un linguaggio di programmazione ad alto livello, supporta diversi paradigmi di programmazione, come quello object-oriented (con supporto all’ereditarietà multipla). **Python** è un linguaggio pseudocompilato: un interprete si occupa di analizzare il codice sorgente (semplici file testuali con estensione .py) e, se sintatticamente corretto, di eseguirlo. In Python, non esiste una fase di compilazione separata (come avviene in C, per esempio) che generi un file eseguibile partendo dal sorgente.

## Comunicazione Seriale

**La trasmissione seriale è una modalità di comunicazione** tra dispositivi digitali nella quale i bit sono trasferiti lungo un canale di **comunicazione** uno di seguito all’altro e giungono sequenzialmente al ricevente nello stesso ordine in cui li ha trasmessi il mittente. Per avvenire questa **comunicazione** scaricate tutti i file in basso.
Adesso dovete caricare su **Arduino lo sketch** che invia un valore sulla serial, e su python scrivete uno sketch che legge questi valori!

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
