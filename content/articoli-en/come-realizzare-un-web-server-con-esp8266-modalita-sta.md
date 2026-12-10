---
titolo: "How to build a web server with the ESP8266 in STA mode"
titoloSeo: "How to build a web server with ESP8266 in STA mode"
slug: "esp8266-web-server-sta-mode"
descrizione: "How to create a web server with the ESP8266 in STA mode and control your devices remotely, explained in this detailed tutorial."
serve: [["ESP8266 board","for example a NodeMCU or WeMos D1 mini"],["Micro USB cable",""],["2.4 GHz Wi-Fi network","with its name and password at hand"],["Arduino IDE","with ESP8266 board support installed"]]
---

Hi everyone, makers, today we're building a **web server** with the ESP8266 in STA mode, and we'll use the Arduino IDE to program the ESP.

Before the tutorial starts, here's a short introduction to what a web server is. The tutorial **you'll see on YouTube is in STA mode**, and I'll also make a video on AP mode! A web server is a software application that can **handle requests to transfer** web pages from a client, typically a web browser. Communication between server and client happens through the **HTTP protocol**, which uses TCP port 80 (or 8080); if we use HTTPS instead, the port is 443.

## ESP8266 features

One of the best features the ESP8266 offers is that it can not only connect to an existing WiFi network and act as a web server, but also create its own network, letting other devices connect directly to it and access the web pages. This is possible because the ESP8266 can operate in three different modes: **STA mode, AP mode and both.**

## STA mode

An ESP8266 that **connects to an existing WiFi network** (the one created by the wireless router) is in STA mode. In STA mode the ESP8266 gets its IP from the wireless router it is connected to. With this IP address, **it can set up a web server** and deliver web pages to all the devices connected to the existing WiFi network.

![STA ESP8266](/wp-content/uploads/2023/03/STA-1024x576.png)

## AP mode

An ESP8266 that creates its **own WiFi network and acts as a hub** (just like a WiFi router) for one or more stations is called an **Access Point (AP)**. Unlike a WiFi router, it has no interface to a wired network. This mode of operation is therefore called Soft Access Point (soft-AP). The maximum number of stations that can connect **is also limited to five**. In AP mode the ESP8266 creates a new WiFi network and **sets the SSID** (network name) and the IP address on it. With this IP address, it can serve web pages to all the devices connected to its own network.

![AP ESP8266](/wp-content/uploads/2023/03/AP-1024x576.png)

## Download

File

@[youtube](faGMK3F-OVo)
