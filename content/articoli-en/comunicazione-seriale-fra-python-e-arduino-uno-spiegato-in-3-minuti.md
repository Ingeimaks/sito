---
titolo: "Serial communication between Python and Arduino Uno, explained in 3 minutes"
titoloSeo: "Serial communication between Python and Arduino UNO"
slug: "python-arduino-uno-serial-communication"
descrizione: "How to set up serial communication between Python and Arduino UNO. A complete guide with practical examples and source code."
serve: [["Arduino Uno",""],["USB cable",""],["Computer with Python",""],["pyserial library","installed with pip"],["Arduino IDE","on your computer, to upload the sketch"]]
---

Hi everyone, in this new article we'll talk about **PYTHON** communicating with Arduino UNO

Here is an example that will clear up many doubts **about serial communication.** Python is a high-level programming language that supports several programming paradigms, such as object-oriented programming (with support for multiple inheritance). **Python** is a pseudo-compiled language: an interpreter analyzes the source code (plain text files with the .py extension) and, if it is syntactically correct, runs it. In Python there is no separate compilation step (as there is in C, for example) that generates an executable file from the source.

## Serial communication

**Serial transmission is a method of communication** between digital devices in which bits are transferred along a **communication** channel one after another and reach the receiver sequentially, in the same order in which the sender transmitted them. To set up this **communication**, download all the files below.
Now you need to upload to **Arduino the sketch** that sends a value over serial, and in Python write a script that reads these values!

## How the two programs work

**Arduino side.** `Serial.begin(9600)` opens the serial port at 9600 baud. In `loop()` the board writes `1` followed by a new line, once a second.

**Python side.** `serial.Serial("COM7", 9600)` opens the same port from the computer, at the same speed. `readline()` waits until a whole line arrives and returns it.

The two speeds must be **identical**: if one side is at 9600 and the other at 115200, you only get meaningless characters.

## Before you try

1. Install the library with `pip install pyserial`. The package is called *pyserial*, even though in the code you write `import serial`.
2. Change `COM7` to your Arduino's port: you can read it in the IDE, under Tools → Port. On Linux it has a name like `/dev/ttyACM0`, on a Mac like `/dev/cu.usbmodem…`.
3. **Close the IDE serial monitor**: the port can be used by only one program at a time, and if it is open there Python raises an error.

## The Python 3 version

The script below is written for Python 2, where `print` is used without brackets. With Python 3 it should be written like this:

```python
import serial
import time

arduino = serial.Serial("COM7", 9600)
time.sleep(2)  # the Arduino restarts when the port opens: give it time

while True:
    line = arduino.readline().decode().strip()
    print(line)
```

`decode()` turns the received bytes into text and `strip()` removes the trailing new line.

## And the other way round?

To send data from Python to Arduino use `arduino.write(b"1")`. On the Arduino side you read it with `Serial.available()` and `Serial.read()`: it is the simplest way to turn on an LED or move a motor from a program on your computer.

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
