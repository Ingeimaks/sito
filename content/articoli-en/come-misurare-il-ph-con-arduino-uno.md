---
titolo: "How to measure pH with Arduino Uno"
titoloSeo: "How to measure pH with Arduino UNO: calibration guide"
slug: "measure-ph-arduino-uno"
descrizione: "Learn how to measure pH using an analog pH sensor and Arduino UNO. This tutorial will guide you through the process step by step."
serve: [["Arduino Uno",""],["pH probe with BNC connector",""],["Interface module for the probe","analog output on pin A0"],["Buffer solutions","pH 7 and pH 4, for calibration"],["Distilled water","to rinse the probe between measurements"],["Jumper wires",""]]
---

> Hi everyone, Makers, today we'll see how to use **a pH probe** with Arduino UNO.
>
> This is an **analog pH meter,** specially designed for **Arduino** controllers, with a simple, convenient and practical connection.
>
> To use it, just connect the pH sensor to the **BNC connector and plug the PH2.0 interface** into the analog input port of any Arduino controller.
>
> **Warning:** to ensure the accuracy of the **pH** probe, you need to calibrate it regularly with the standard solution. In general, the interval is about a year and a half. If you measure dirty solutions, **you need to calibrate more often.**

## Technical specifications

- Module power: 5.00 V;
- Module size: 43mm × 32mm;
- Measuring range: 0-14PH;
- Measuring temperature: 0-60 ℃;
- Accuracy: ± 0.1pH (25 ℃);
- Response time: ≤ 1min;
- pH sensor with BNC connector;
- Power indicator LED;
- Cable length from sensor to BNC connector: 660 mm;

**If you want to buy one, here is the link:**

## Wiring diagram

![pH sensor Arduino UNO](/wp-content/uploads/2023/03/Sensore_PH-1024x762.png)

## Precautions

- The electrode plug must be kept clean and dry.
- The electrode reference **solution** is the **3NKCL** solution.
- The electrode must not be **left immersed in hydrochloric acid solution for a long time.**

## How the code works

The probe alone produces a tiny voltage: the module turns it into a signal that Arduino reads on pin **A0**. The sketch does four things:

1. it reads **10 values** in a row, one every 10 milliseconds;
2. it sorts them from smallest to largest;
3. it drops the two lowest and the two highest and takes the **average of the 6 in the middle**, so a single glitch does not spoil the measurement;
4. it turns the average into a voltage (`× 5.0 / 1024`) and the voltage into pH by multiplying it by **4.5**.

The result appears on the serial monitor at 9600 baud, about once a second.

## Calibration

The number `4.5` in the code is not the same for everyone: it depends on the module and on the individual probe. That is why you need to calibrate.

1. Rinse the probe with distilled water and dab it dry, without rubbing.
2. Dip it in the **pH 7** buffer solution and wait about a minute for the reading to settle.
3. If the value is not 7, adjust the coefficient in the code (or the trimmer on the module, if there is one) until it is.
4. Rinse again and repeat with the **pH 4** solution to check that the reading is right there too.

Keep the response time in mind: after moving the probe from one liquid to another, always wait before reading.

## Code

The code is below: copy it and paste it into the Arduino IDE.

**Sonda_PH.ino**

```cpp
#define SensorPin 0          // the pH meter Analog output is connected with the Arduino’s Analog
unsigned long int avgValue;  //Store the average value of the sensor feedback
float b;
int buf[10],temp;

void setup()
{
  Serial.begin(9600);
  Serial.println("Ready");    //Test the serial monitor
}
void loop()
{
  for(int i=0;i<10;i++)       //Get 10 sample value from the sensor for smooth the value
  {
    buf[i]=analogRead(SensorPin);
    delay(10);
  }
  for(int i=0;i<9;i++)        //sort the analog from small to large
  {
    for(int j=i+1;j<10;j++)
    {
      if(buf[i]>buf[j])
      {
        temp=buf[i];
        buf[i]=buf[j];
        buf[j]=temp;
      }
    }
  }
  avgValue=0;
  for(int i=2;i<8;i++)                      //take the average value of 6 center sample
    avgValue+=buf[i];
  float phValue=(float)avgValue*5.0/1024/6; //convert the analog into millivolt
  phValue = 4.5 *phValue;                   //convert the millivolt into pH value
  Serial.print("    pH:");
  Serial.print(phValue,2);
  Serial.println(" ");
 delay(800);

}
```

@[youtube](APodVx3OuvM)
