---
titolo: "How to measure pH with Arduino Uno"
titoloSeo: "How to measure pH with Arduino UNO: calibration guide"
slug: "measure-ph-arduino-uno"
descrizione: "Learn how to measure pH using an analog pH sensor and Arduino UNO. This tutorial will guide you through the process step by step."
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
