---
titolo: "How to build a video surveillance system with a Raspberry Pi Zero"
titoloSeo: "Build a video surveillance system with Raspberry Pi Zero"
slug: "raspberry-pi-zero-video-surveillance-system"
descrizione: "Build your own video surveillance system with a Raspberry Pi Zero and a Pi Camera: a step-by-step guide for beginners with Cam Web Interface."
serve: [["Raspberry Pi Zero W","the version with Wi-Fi"],["Raspberry Pi Camera module","with the ribbon cable that fits the Pi Zero"],["microSD card","with Raspbian installed"],["Micro USB power supply","5 V"],["Wi-Fi network","the same one as the computer or phone you watch from"]]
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
- STEP 6: Open any browser and enter the URL to reach the camera's web page: `http://ipAddress:port/subfolder`. **If you want to take a photo instead, open the terminal and type = raspistill -o "PHOTO_NAME".jpg**

## The steps in detail

**Enabling the camera (step 3).** In the terminal open `sudo raspi-config`, go to *Interface Options*, choose *Camera* and confirm. Then reboot.

**During installation (step 5).** The `install.sh` script asks a few things: the subfolder (usually `html`), the port (usually `80`) and, if you want, a user name and password. I recommend setting them: without a password anyone on your network can see the camera.

**Finding the address (step 6).** On the Raspberry type `hostname -I`: the number that appears is the IP address. If you kept the suggested values, open `http://IP-ADDRESS/html` in the browser.

## What you can do from the interface

- watch the live video;
- take photos and record videos, which are saved on the microSD;
- turn on motion detection, which records only when something happens;
- change resolution, brightness and the other image settings.

## A note on recent versions

This guide was written for Raspbian. In more recent versions of Raspberry Pi OS the camera system has changed and the `raspistill` command is gone: to use Cam Web Interface you need to enable "legacy" camera support, or use a version of the system from that period.

If you want to watch the camera from outside your home, do not open the port on the router without protection: use a VPN.

@[youtube](zveXD3jraTM)
