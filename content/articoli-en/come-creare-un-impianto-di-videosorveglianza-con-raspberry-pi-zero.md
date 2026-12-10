---
titolo: "How to build a video surveillance system with a Raspberry Pi Zero"
titoloSeo: "Build a video surveillance system with Raspberry Pi Zero"
slug: "raspberry-pi-zero-video-surveillance-system"
descrizione: "Build your own video surveillance system with a Raspberry Pi Zero and a Pi Camera: a step-by-step guide for beginners with Cam Web Interface."
---

Hi everyone, in this article we're going to install Cam Web Interface on a Raspberry Pi Zero. Cam Web Interface is a web interface for the Raspberry Pi Camera module. It is easy to configure and can be extended with macro scripts. It can be opened in any browser.

> This is only for the Raspberry Pi camera. It does NOT support USB cameras.

## Connection

![](/wp-content/uploads/2023/03/camera-raspberry-jpg.webp)

## Installation

There are 6 STEPS to install Cam Web Interface:

- STEP 1: Install Raspbian on your RPi;
- STEP 2: Connect the camera to the Raspberry Pi Zero;
- STEP 3: Enable camera support;
- STEP 4: Update your Raspberry with the following commands:

    `sudo apt-get update   sudo apt-get dist-upgrade   sudo rpi-update`

- STEP 5: Clone the code from GitHub and enable it:

    `git clone https://github.com/silvanmelchior/RPi_Cam_Web_Interface.git   cd RPi_Cam_Web_Interface   ./install.sh`
- STEP 6: Open any browser and enter the URL to reach the camera's web page: “http://ipAddress:port/subfolder”. **If you want to take a photo instead, open the terminal and type = raspistill -o "PHOTO_NAME".jpg**

@[youtube](zveXD3jraTM)
