---
title: Dragino - LG308
robots: noindex, nofollow
search:
  exclude: true
---

# Dragino - LG308

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.dragino.com/" target="_blank">Dragino</a>
- Product: <a href="https://www.dragino.com/products/lora-lorawan-gateway/item/140-lg308.html" target="_blank">LG308 Indoor LoRaWAN Gateway</a>

The LG308 is an indoor LoRaWAN gateway with two Ethernet ports and Wi-Fi. LTE is available as an option.

</div>
<div class="page-intro__media" markdown>

![Dragino - LG308](dragino-lg308_01.jpg){ loading="lazy" }

</div>
</div>

## Specifications
- indoor device
- Price ca. EUR 231.- without VAT (19.12.2026)
- Internet connection: Ethernet or Wi-Fi (2.4 GHz), LTE only in the version LG308-868-EC25
- LoRa: 8 channels, EU868, chip SX1301
- Power Supply: 12 VDC / 1 A (power adapter included)
- Antenna: LoRa (external)
- Size: 120 x 85 x 30 mm
- Weight: 150 g

## LED Status

| LED | State | Meaning |
|---|---|---|
| Power | On | Power OK |
| Heart | - | No function |
| SYS | On | OK, connected to the LoRaWAN server |
| SYS | Blinking | Internet OK, but no connection to the LoRaWAN server. Or the gateway is booting |
| SYS | Off | No internet connection |
| ETH (2 LEDs) | - | Show the state of the two Ethernet connections |
| WiFi | - | Shows the state of the Wi-Fi connection |

## Documents/Links
- [Datasheet](dragino-lg308_02.pdf)
- [User Manual v1.4.2](dragino-lg308_03.pdf)

## Ordering Info
- Part Number: LG308-868
- [Ordering Link](https://industry-electronics.com/dragino/lg308-868-gateway-lora-indoor-lieske_1020920.htm) (business customers only, not in stock on 19.12.2026)

## Access

| Connection | Address | PC settings |
|---|---|---|
| Wi-Fi `dragino-xxxxxx`, password `dragino+dragino` | `http://10.130.1.1` | automatic (DHCP) |
| Ethernet cable to the **LAN** port | `http://172.31.255.254:8000` | IP `172.31.255.253`, mask `255.255.255.252` |

- Default login: user `root`, password `dragino`

## Adding the Gateway to TTN
See [Gateway onboarding](onboarding.md).
