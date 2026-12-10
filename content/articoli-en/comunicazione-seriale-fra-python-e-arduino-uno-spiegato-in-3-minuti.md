---
titolo: "Serial communication between Python and Arduino Uno, explained in 3 minutes"
titoloSeo: "Serial communication between Python and Arduino UNO"
slug: "python-arduino-uno-serial-communication"
descrizione: "How to set up serial communication between Python and Arduino UNO. A complete guide with practical examples and source code."
---

Hi everyone, in this new article we'll talk about **PYTHON** communicating with Arduino UNO

Here is an example that will clear up many doubts **about serial communication.** Python is a high-level programming language that supports several programming paradigms, such as object-oriented programming (with support for multiple inheritance). **Python** is a pseudo-compiled language: an interpreter analyzes the source code (plain text files with the .py extension) and, if it is syntactically correct, runs it. In Python there is no separate compilation step (as there is in C, for example) that generates an executable file from the source.

## Serial communication

**Serial transmission is a method of communication** between digital devices in which bits are transferred along a **communication** channel one after another and reach the receiver sequentially, in the same order in which the sender transmitted them. To set up this **communication**, download all the files below.
Now you need to upload to **Arduino the sketch** that sends a value over serial, and in Python write a script that reads these values!

## Code

The code is below: copy it and paste it into the Arduino IDE.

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
