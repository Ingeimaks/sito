---
titolo: "Tutorial mini CNC Arduino Uno: guida passo passo"
titoloSeo: "Tutorial Mini Cnc Arduino Uno : Guida passo passo"
data: "2022-10-26T21:56:00"
aggiornato: "2023-03-20T12:16:27"
categorie: ["progetti-arduino"]
descrizione: "In questo tutorial passo-passo, imparerai come creare una mini CNC utilizzando Arduino Uno. Realizza il tuo progetto in pochi semplici ..."
copertina: "/wp-content/uploads/2023/03/tutorial-mini-cnc-arduino-italia.png"
serve: [["Arduino Uno",""],["2 unità DVD da recuperare","se ne usano i motori passo-passo con le slitte"],["2 driver L293D","asse X sui pin 8–11, asse Y sui pin 2–5"],["Servomotore","alza e abbassa la penna, sul pin 6"],["Breadboard e cavetti",""],["Pronterface e Inkscape","sul computer"]]
---

Ciao a tutti, in questo articolo andremo a realizzare un progetto con Arduino. Nello specifico realizzeremo una Mini Cnc.

## Che cos’è una Cnc?

Le macchine CNC sono macchine utensili i cui movimenti vengono controllati da un dispositivo elettronico integrato nella macchina detto controllo numerico. I movimenti e le funzioni di queste macchine sono prestabiliti, ovvero vengono pre-impostati a tavolino attraverso dei software specifici. Queste caratteristiche le rendono ottime per svolgere lavorazioni ad alta precisione che richiedono lunghi tempi di lavorazione, ma impediscono alla macchina di interagire con l’ambiente esterno autonomamente in caso di collisioni o imprevisti. Per questo motivo devono essere controllate da un operatore, il quale ha il compito di impostare il programma, preparare i grezzi da lavorare e intervenire in caso di problemi o correzioni nella lavorazione.

![Cnc](/wp-content/uploads/2023/03/cnc-jpg.webp)

## Cosa significa Cnc?

Ti sarai sicuramente chiesto cosa voglia dire CNC… L’acronimo sta per “Computer Numerical Control” e significa che un dispositivo elettronico interno, si occupa di comandare i movimenti e le funzioni della macchina durante la lavorazione, tutto questo a seconda di un ben definito programma di lavoro. Attenzione a non confondere le CNC con i robot, quest’ultimi hanno una tecnologia diversa, e sono in grado di adattarsi alle variazioni dell’ambiente e agli ostacoli improvvisi.

Proviamo ora a capire come fanno le macchine utensili ad eseguire questi movimenti in modo corretto.

![X-Y-Z](/wp-content/uploads/2023/03/xyz.png)

I numeri generati sono convertiti in coordinate di un grafico a 3 dimensioni XYZ che vengono inviate alla macchina, ed è grazie a queste che la macchina riesce a capire dove posizionarsi esattamente, muovendo i suoi assi con movimenti precisi, e replicando il disegno o il percorso importato.

## I Software da abbinare alle macchine Cnc

L’universo delle macchine a controllo numerico non è composto solamente da macchinari, tecnologie e componenti meccaniche, ma anche da un componenti software, ovvero: i software CAM e i software CAD. I software CAD (Computer Aided Design) sono programmi che si utilizzano per eseguire disegni tecnici direttamente a computer. Questi software hanno gradualmente sostituito il disegno manuale e permettono di generare il progetto che dovrà essere realizzato dalla macchina CNC.

Nel nostro caso utilizzeremo Pronterface, ho già realizzato una guida approfondita su come si usa e come si installa.

## Occorrente per la Mini Cnc

Per realizzare la Mini Cnc abbiamo bisogno di vari componenti sia lato “software” che “harware”.

#### Software:

- IDE Arduino;
- Pronterface;
- Programma che andremo a caricare su Arduino;
- Inkscape;

#### Hardware:

- Arduino Uno;
- Breadboard;
- 1x Servo Motor;
- 2x Driver L293D;
- Cavi M-M, M-F, F-F;
- 2x Unità DVD;

> Ecco i 3 tutorial che ho realizzato per la realizzazione della Mini Cnc con Arduino, se avete domande non esitate a contattare, oppure potete commentare sotto al video… Spero vi piacciano !!

## Codice e download

Il codice è qui sotto: copialo e incollalo nell'IDE di Arduino.

**Mini_Cnc_Ingeimaks.ino**

```cpp
//Mini Cnc Ingeimaks

#include <Servo.h>
#include <Stepper.h>

#define LINE_BUFFER_LENGTH 512

// Servo gradi
const int penZUp = 80;
const int penZDown = 40;
const int penServoPin = 6;
const int stepsPerRevolution = 20;
Servo penServo;
Stepper myStepperY(stepsPerRevolution, 2,3,4,5);
Stepper myStepperX(stepsPerRevolution, 8,9,10,11);

struct point {
  float x;
  float y;
  float z;
};

struct point actuatorPos;

float StepInc = 1;
int StepDelay = 0;
int LineDelay = 50;
int penDelay = 50;

float StepsPerMillimeterX = 6.0;
float StepsPerMillimeterY = 6.0;

float Xmin = 0;
float Xmax = 40;
float Ymin = 0;
float Ymax = 40;
float Zmin = 0;
float Zmax = 1;

float Xpos = Xmin;
float Ypos = Ymin;
float Zpos = Zmax;

boolean verbose = false;

void setup() {

  Serial.begin( 9600 );

  penServo.attach(penServoPin);
  penServo.write(penZUp);
  delay(200);

  myStepperX.setSpeed(250);
  myStepperY.setSpeed(250);

  Serial.println("Mini CNC Plotter alive and kicking!");
  Serial.print("X range is from ");
  Serial.print(Xmin);
  Serial.print(" to ");
  Serial.print(Xmax);
  Serial.println(" mm.");
  Serial.print("Y range is from ");
  Serial.print(Ymin);
  Serial.print(" to ");
  Serial.print(Ymax);
  Serial.println(" mm.");
}

void loop()
{
  delay(200);
  char line[ LINE_BUFFER_LENGTH ];
  char c;
  int lineIndex;
  bool lineIsComment, lineSemiColon;

  lineIndex = 0;
  lineSemiColon = false;
  lineIsComment = false;

  while (1) {

    while ( Serial.available()>0 ) {
      c = Serial.read();
      if (( c == '\n') || (c == '\r') ) {
        if ( lineIndex > 0 ) {
          line[ lineIndex ] = '\0';
          if (verbose) {
            Serial.print( "Received : ");
            Serial.println( line );
          }
          processIncomingLine( line, lineIndex );
          lineIndex = 0;
        }
        else {

        }
        lineIsComment = false;
        lineSemiColon = false;
        Serial.println("ok");
      }
      else {
        if ( (lineIsComment) || (lineSemiColon) ) {
          if ( c == ')' )  lineIsComment = false;
        }
        else {
          if ( c <= ' ' ) {
          }
          else if ( c == '/' ) {
          }
          else if ( c == '(' ) {
            lineIsComment = true;
          }
          else if ( c == ';' ) {
            lineSemiColon = true;
          }
          else if ( lineIndex >= LINE_BUFFER_LENGTH-1 ) {
            Serial.println( "ERROR - lineBuffer overflow" );
            lineIsComment = false;
            lineSemiColon = false;
          }
          else if ( c >= 'a' && c <= 'z' ) {
            line[ lineIndex++ ] = c-'a'+'A';
          }
          else {
            line[ lineIndex++ ] = c;
          }
        }
      }
    }
  }
}

void processIncomingLine( char* line, int charNB ) {
  int currentIndex = 0;
  char buffer[ 64 ];
  struct point newPos;

  newPos.x = 0.0;
  newPos.y = 0.0;

  while( currentIndex < charNB ) {
    switch ( line[ currentIndex++ ] ) {
    case 'U':
      penUp();
      break;
    case 'D':
      penDown();
      break;
    case 'G':
      buffer[0] = line[ currentIndex++ ];

      buffer[1] = '\0';

      switch ( atoi( buffer ) ){
      case 0:
      case 1:

        char* indexX = strchr( line+currentIndex, 'X' );
        char* indexY = strchr( line+currentIndex, 'Y' );
        if ( indexY <= 0 ) {
          newPos.x = atof( indexX + 1);
          newPos.y = actuatorPos.y;
        }
        else if ( indexX <= 0 ) {
          newPos.y = atof( indexY + 1);
          newPos.x = actuatorPos.x;
        }
        else {
          newPos.y = atof( indexY + 1);
          indexY = '\0';
          newPos.x = atof( indexX + 1);
        }
        drawLine(newPos.x, newPos.y );

        actuatorPos.x = newPos.x;
        actuatorPos.y = newPos.y;
        break;
      }
      break;
    case 'M':
      buffer[0] = line[ currentIndex++ ];
      buffer[1] = line[ currentIndex++ ];
      buffer[2] = line[ currentIndex++ ];
      buffer[3] = '\0';
      switch ( atoi( buffer ) ){
      case 300:
        {
          char* indexS = strchr( line+currentIndex, 'S' );
          float Spos = atof( indexS + 1);
          //          Serial.println("ok");
          if (Spos == 30) {
            penDown();
          }
          if (Spos == 50) {
            penUp();
          }
          break;
        }
      case 114:
        Serial.print( "Absolute position : X = " );
        Serial.print( actuatorPos.x );
        Serial.print( "  -  Y = " );
        Serial.println( actuatorPos.y );
        break;
      default:
        Serial.print( "Command not recognized : M");
        Serial.println( buffer );
      }
    }
  }

}

void drawLine(float x1, float y1) {

  if (verbose)
  {
    Serial.print("fx1, fy1: ");
    Serial.print(x1);
    Serial.print(",");
    Serial.print(y1);
    Serial.println("");
  }

  if (x1 >= Xmax) {
    x1 = Xmax;
  }
  if (x1 <= Xmin) {
    x1 = Xmin;
  }
  if (y1 >= Ymax) {
    y1 = Ymax;
  }
  if (y1 <= Ymin) {
    y1 = Ymin;
  }

  if (verbose)
  {
    Serial.print("Xpos, Ypos: ");
    Serial.print(Xpos);
    Serial.print(",");
    Serial.print(Ypos);
    Serial.println("");
  }

  if (verbose)
  {
    Serial.print("x1, y1: ");
    Serial.print(x1);
    Serial.print(",");
    Serial.print(y1);
    Serial.println("");
  }

  x1 = (int)(x1*StepsPerMillimeterX);
  y1 = (int)(y1*StepsPerMillimeterY);
  float x0 = Xpos;
  float y0 = Ypos;

  long dx = abs(x1-x0);
  long dy = abs(y1-y0);
  int sx = x0<x1 ? StepInc : -StepInc;
  int sy = y0<y1 ? StepInc : -StepInc;

  long i;
  long over = 0;

  if (dx > dy) {
    for (i=0; i<dx; ++i) {
      myStepperX.step(sx);
      over+=dy;
      if (over>=dx) {
        over-=dx;
        myStepperY.step(sy);
      }
      delay(StepDelay);
    }
  }
  else {
    for (i=0; i<dy; ++i) {
      myStepperY.step(sy);
      over+=dx;
      if (over>=dy) {
        over-=dy;
        myStepperX.step(sx);
      }
      delay(StepDelay);
    }
  }

  if (verbose)
  {
    Serial.print("dx, dy:");
    Serial.print(dx);
    Serial.print(",");
    Serial.print(dy);
    Serial.println("");
  }

  if (verbose)
  {
    Serial.print("Going to (");
    Serial.print(x0);
    Serial.print(",");
    Serial.print(y0);
    Serial.println(")");
  }

  delay(LineDelay);

  Xpos = x1;
  Ypos = y1;
}

void penUp() {
  penServo.write(penZUp);
  delay(LineDelay);
  Zpos=Zmax;
  if (verbose) {
    Serial.println("Pen up!");
  }
}

void penDown() {
  penServo.write(penZDown);
  delay(LineDelay);
  Zpos=Zmin;
  if (verbose) {
    Serial.println("Pen down.");
  }
}
```

[Pronterface](https://www.mediafire.com/file/7ol2hajujo4cg0j/Printrun-Win-Slic3r-03Feb2015.zip/file)

@[youtube](Isy266J1SaE)

@[youtube](niudJfMbjBg)

@[youtube](0WEKSzJnhtY)
