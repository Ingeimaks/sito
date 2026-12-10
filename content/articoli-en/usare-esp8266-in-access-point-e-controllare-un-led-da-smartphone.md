---
titolo: "Using the ESP8266 as an access point and controlling an LED from a smartphone"
titoloSeo: "ESP8266 access point mode: control an LED from your phone"
slug: "esp8266-access-point-control-led"
descrizione: "Find out how to use the ESP8266 in access point mode and control an LED straight from your smartphone with this Arduino IDE web server tutorial."
---

Hi makers, today we're building a **web server** with the ESP8266 in AP mode, and we'll use the Arduino IDE to program the ESP.

I decided to make this tutorial because we makers love tinkering with everything, and discovering new technologies can make our projects a whole lot better.

In the previous article we saw what a web server is and, above all, how to use the ESP8266 in STA mode; if you missed it, you can find it [HERE.](/come-realizzare-un-web-server-con-esp8266-modalita-sta/) The tutorial **you'll see on YOUTUBE is in AP mode**; I've also made a video [in STA mode!](https://youtu.be/faGMK3F-OVo)

## What is an access point?

In general, an access point is simply a network device that provides a WiFi network you can connect to in order to reach the local network and the internet.

## ESP8266 features

One of the best features of the ESP8266 is that it can not only connect to an existing WiFi network and act as a web server, but can also create a network of its own, letting other devices connect directly to it and access web pages. This is possible because the ESP8266 can operate in three different modes: **STA mode, AP mode, and both.**

## STA mode

The ESP8266 **connects to an existing WiFi network** (the one created by the wireless router). In STA mode the ESP8266 gets its IP from the wireless router it's connected to. With this IP address, **it can set up a web server** and serve web pages to all the devices connected to the existing WiFi network.

![ESP8266 STA mode](/wp-content/uploads/2023/03/STA-1024x576.png)

## AP mode

An ESP8266 that creates its **own WiFi network and acts as a hub** (just like a WiFi router) for one or more stations is called an **Access Point (AP)**. Unlike a WiFi router, it has no interface to a wired network. This operating mode is therefore called Soft Access Point (soft-AP). The maximum number of stations that can connect **is also limited to five**. In AP mode the ESP8266 creates a new WiFi network and **sets the SSID** (network name) and the IP address for it. With this IP address, it can serve web pages to all the devices connected to its own network.

![ESP8266 AP mode](/wp-content/uploads/2023/03/AP-1024x576.png)

## Code explanation

### softAP

To set up a password-protected network or to configure additional network parameters, use the following code:
**WiFi.softAP(ssid, password, channel, hidden, max\_connection)**
The first parameter of this function is required; the other four are optional.

### softAPConfig

Configure the access point's network interface
**softAPConfig (local\_ip, gateway, subnet)**

local\_ip – IP address of the soft access point
gateway – gateway IP address
subnet – subnet mask

### softAPgetStationNum

Get the number of stations connected to the soft-AP interface.
**WiFi.softAPgetStationNum()**

### softAPdisconnect

Disconnect stations from the network set up by the soft-AP.
**WiFi.softAPdisconnect(wifioff)**

## Example code:

```
IPAddress local_IP(192,168,4,22);
IPAddress gateway(192,168,4,9);
IPAddress subnet(255,255,255,0);

void setup()
{
Serial.begin(115200);
Serial.println();

Serial.print("Setting soft-AP configuration ... ");
Serial.println(WiFi.softAPConfig(local_IP, gateway, subnet) ? "Ready" : "Failed!");

Serial.print("Setting soft-AP ... ");
Serial.println(WiFi.softAP("ESPsoftAP_01") ? "Ready" : "Failed!");

Serial.print("Soft-AP IP address = ");
Serial.println(WiFi.softAPIP());
}

void loop() {}
```

## Download

[File](https://www.mediafire.com/file/t18stne5nnn8yae/ESP8266_AP_INGEIMAKS.rar)

@[youtube](dl6Ff2mdGHA)
