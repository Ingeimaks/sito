---
titolo: "Come misurare il pH con Arduino Uno"
titoloSeo: "Come misurare il PH con Arduino UNO -Guida calibrazione"
data: "2022-04-16T11:07:00"
aggiornato: "2023-03-26T18:26:18"
categorie: ["progetti-arduino"]
descrizione: "Impara a misurare il PH utilizzando un sensore di pH e Arduino UNO. Il tutorial ti guiderà passo dopo passo."
copertina: "/wp-content/uploads/2023/03/Copertina_Sensore_PH.png"
---

> Ciao a tutti Maker, oggi vediamo come si utilizza **una sonda Ph** con Arduino UNO.
>
> Ecco un **pHmetro analogico,** appositamente progettato per i controller **Arduino** e ha una connessione semplice, conveniente e pratica.
>
> Per usarlo, basta collegare il sensore di pH con il **connettore BNC e collegare l’interfaccia PH2.0** alla porta di ingresso analogica di qualsiasi controller Arduino.
>
> **Attenzione:** per garantire l’accuratezza della sonda **pH**, è necessario utilizzare la soluzione standard per calibrarla regolarmente. In generale, il periodo è di circa un anno e mezzo. Se si misura soluzioni sporche, **è necessario aumentare la frequenza di calibrazione.**

## Specifiche Tecniche

- Potenza del modulo: 5,00 V;
- Dimensioni del modulo: 43mm × 32mm;
- Gamma di misurazione: 0-14PH;
- Temperatura di misurazione: 0-60 ℃;
- Precisione: ± 0.1pH (25 ℃);
- Tempo di risposta: ≤ 1min;
- Sensore pH con connettore BNC;
- LED indicatore di alimentazione;
- Lunghezza cavo dal sensore al connettore BNC: 660 mm;

**Se qualcuno lo vuole acquistare ecco il link :**

## Schema di collegamento

![Sensore Ph Arduino UNO](/wp-content/uploads/2023/03/Sensore_PH-1024x762.png)

## Precauzioni

- La spina dell’elettrodo deve essere mantenuta pulita e asciutta.
- La **soluzione** di riferimento dell’elettrodo è la soluzione **3NKCL**.
- L’elettrodo non deve essere **immerso a lungo nella soluzione di acido cloridrico.**

## Codice

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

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
