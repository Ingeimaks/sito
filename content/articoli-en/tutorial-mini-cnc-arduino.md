---
titolo: "Arduino Uno mini CNC tutorial: step-by-step guide"
titoloSeo: "Arduino Uno mini CNC tutorial: step-by-step guide"
slug: "arduino-uno-mini-cnc-tutorial"
descrizione: "In this step-by-step tutorial you'll learn how to build a mini CNC machine using Arduino Uno, two DVD drives and a few simple components."
serve: [["Arduino Uno",""],["2 salvaged DVD drives","you use their stepper motors and sleds"],["2 L293D drivers","X axis on pins 8–11, Y axis on pins 2–5"],["Servo motor","it lifts and lowers the pen, on pin 6"],["Breadboard and jumper wires",""],["Pronterface and Inkscape","on your computer"]]
---

Hi everyone, in this article we're going to build a project with Arduino. Specifically, we'll build a mini CNC.

## What is a CNC machine?

CNC machines are machine tools whose movements are controlled by an electronic device built into the machine, called the numerical control. The movements and functions of these machines are predetermined, meaning they are set up in advance using dedicated software. These characteristics make them ideal for high-precision jobs with long machining times, but they prevent the machine from reacting to its surroundings on its own in the event of collisions or unexpected problems. For this reason they have to be supervised by an operator, whose job is to set up the program, prepare the blanks to be machined and step in if there are problems or the machining needs correcting.

![Cnc](/wp-content/uploads/2023/03/cnc-jpg.webp)

## What does CNC mean?

You've surely wondered what CNC means... The acronym stands for "Computer Numerical Control" and means that an internal electronic device controls the machine's movements and functions during machining, all according to a well-defined work program. Be careful not to confuse CNC machines with robots: robots use a different technology and can adapt to changes in their surroundings and to sudden obstacles.

Now let's try to understand how machine tools manage to carry out these movements correctly.

![X-Y-Z](/wp-content/uploads/2023/03/xyz.png)

The numbers generated are converted into coordinates on a three-dimensional XYZ graph and sent to the machine. Thanks to these, the machine knows exactly where to position itself, moving its axes with precise movements and reproducing the imported drawing or path.

## Software to use with CNC machines

The world of numerically controlled machines isn't made up only of machinery, technologies and mechanical components, but also of a software side, namely CAM software and CAD software. CAD (Computer Aided Design) software is used to produce technical drawings directly on a computer. These programs have gradually replaced manual drawing and let you create the design that the CNC machine will then have to make.

In our case we'll use Pronterface; I've already made an in-depth guide on how to use it and how to install it.

## What you need for the mini CNC

To build the mini CNC we need various components, on both the "software" and the "hardware" side.

#### Software:

- Arduino IDE;
- Pronterface;
- The program we'll upload to Arduino;
- Inkscape;

#### Hardware:

- Arduino Uno;
- Breadboard;
- 1x Servo Motor;
- 2x L293D drivers;
- M-M, M-F, F-F jumper wires;
- 2x DVD drives;

> Here are the 3 tutorials I made on building the mini CNC with Arduino. If you have any questions, don't hesitate to get in touch, or leave a comment under the video... I hope you like them!

## Code and downloads

The code is below: copy it and paste it into the Arduino IDE.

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
