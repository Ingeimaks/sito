---
titolo: "Arduino Uno mini CNC tutorial: step-by-step guide"
titoloSeo: "Arduino Uno mini CNC tutorial: step-by-step guide"
slug: "arduino-uno-mini-cnc-tutorial"
descrizione: "In this step-by-step tutorial you'll learn how to build a mini CNC machine using Arduino Uno, two DVD drives and a few simple components."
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

## Download

[Arduino file](https://www.mediafire.com/file/vc90jx7ja47rtnk/Mini_Cnc_Ingeimaks.ino/file)

[Pronterface](https://www.mediafire.com/file/7ol2hajujo4cg0j/Printrun-Win-Slic3r-03Feb2015.zip/file)

@[youtube](Isy266J1SaE)

@[youtube](niudJfMbjBg)

@[youtube](0WEKSzJnhtY)
