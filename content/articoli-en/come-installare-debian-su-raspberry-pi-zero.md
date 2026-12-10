---
titolo: "How to install Debian on a Raspberry Pi Zero"
titoloSeo: "How to install Debian on a Raspberry Pi Zero"
slug: "install-debian-raspberry-pi-zero"
descrizione: "Tutorial on installing Debian on a Raspberry Pi Zero: how to download the operating system image and how to prepare the SD card."
serve: [["Raspberry Pi Zero W",""],["microSD card","at least 8 GB, class 10 if possible"],["SD card reader","to write the microSD from your computer"],["Micro USB power supply","5 V"],["Windows computer","with SD Formatter and Win32 Disk Imager"],["Mini HDMI adapter and USB OTG cable","only if you connect a screen and keyboard"]]
---

The Raspberry Pi is a single-board computer developed in the United Kingdom by the Raspberry Pi Foundation. It was presented to the public on 29 February 2012. The board was designed to run operating systems based on the Linux kernel or RISC OS.

The Raspberry Pi Foundation officially distributes GNU/Linux-based operating systems, including NOOBS and Raspbian, both based on Debian GNU/Linux. NOOBS contains a simplified installer, while Raspbian offers a text-based installation procedure like Debian. There are also distributions for using the Raspberry Pi as a media center based on Kodi: OpenELEC, XBian and OSMC.

## What is Debian?

Debian is an organization of volunteers dedicated to developing free software and promoting the ideals of the Free Software community. The Debian project began in 1993, when Ian Murdock issued an invitation to software developers to contribute to a complete and coherent distribution based on the then relatively new Linux kernel. That relatively small band of dedicated enthusiasts, originally funded by the Free Software Foundation and influenced by the GNU philosophy, has grown over the years into an organization of around 1062 Debian developers.

## Technical specifications

- 802.11 b / g / n wireless LAN;
- Bluetooth 4.1;
- Bluetooth Low Energy (BLE);
- 1GHz single-core CPU;
- 512 MB of RAM;
- Mini HDMI and USB On-The-Go ports;
- Micro USB power;

## The steps, one by one

1. **Download the system image** from the official Raspberry Pi website. It is an `.img` file, usually compressed in a `.zip` that you need to extract.
2. **Format the microSD** with SD Formatter: pick the right drive letter, because everything on it gets erased.
3. **Write the image** with Win32 Disk Imager: select the `.img` file, select the microSD and press *Write*. It takes a few minutes.
4. **Insert the microSD** into the Raspberry Pi Zero and connect the power to the micro USB port marked **PWR**, not the data one.
5. **Wait for the first boot**: it is slower than the following ones because the system expands to fill the whole card.

## Using it without a screen and keyboard

The Pi Zero has a single USB data port and a mini HDMI output, so it is often easier to connect over the network:

- to enable **SSH**, create an empty file called `ssh` (no extension) in the `boot` partition of the microSD, before the first boot;
- from your computer you then connect with `ssh` followed by the user name and the Raspberry's IP address.

## After the first boot

Update the system straight away:

```bash
sudo apt-get update
sudo apt-get upgrade
```

With `sudo raspi-config` you can change the password, language and time zone and enable the camera, SSH and the other interfaces.

There is now also **Raspberry Pi Imager**, the official program that downloads the system, writes the microSD and sets up Wi-Fi and SSH in a single step. The method in this guide still works, but Imager is quicker.

### Download

[Win32 Disk](https://win32diskimager.org/)

[SdFormatter](https://www.sdcard.org/downloads/formatter/)

@[youtube](AWzJ5Mr3q48)
