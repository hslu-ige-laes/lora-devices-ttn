---
title: Dragino - LPS8
robots: noindex, nofollow
search:
  exclude: true
---

# Dragino - LPS8

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.dragino.com/" target="_blank">Dragino</a>
- Product: <a href="https://www.dragino.com/products/lora-lorawan-gateway/item/148-lps8.html" target="_blank">LPS8 LoRaWAN Pico Station</a>

The LPS8 is an indoor LoRaWAN gateway with Ethernet and Wi-Fi. It has no LTE.

</div>
<div class="page-intro__media" markdown>

![Dragino - LPS8](dragino-lps8_01.jpg){ loading="lazy" }

</div>
</div>

## Specifications
- indoor device
- Price: not found in Swiss shops anymore. Newer model [LPS8N](dragino-lps8n.md) ca. CHF 139.- (19.12.2026)
- Internet connection: Ethernet or Wi-Fi (2.4 GHz)
- LoRa: 8 channels, EU868, chip SX1308
- Power Supply: 5 VDC / 2 A, USB-C
- Antenna: 1 x LoRa (external)
- Size: 120 x 120 x 30 mm
- Weight: 187 g

## LED Status

| LED | State | Meaning |
|---|---|---|
| Power | Solid red | Power OK |
| LoRa | Blinking green | LoRaWAN module starts or sends a packet |
| SYS | Solid blue | OK, connected to the LoRaWAN server |
| SYS | Blinking blue | Internet OK, but no connection to the LoRaWAN server. Or the gateway is booting |
| SYS | Solid red | No internet connection |
| ETH | - | Shows the state of the Ethernet connection |

While booting, SYS blinks blue for several seconds, then red and blue are on together.

## Documents/Links
- [Datasheet](dragino-lps8_02.pdf)
- [User Manual v1.3.2](dragino-lps8_03.pdf)

## Ordering Info
- Part Number: LPS8-868
- Replacement: [LPS8N](dragino-lps8n.md)

## Access

| Connection | Address | PC settings |
|---|---|---|
| Wi-Fi `dragino-xxxxxx`, password `dragino+dragino` | `http://10.130.1.1` | automatic (DHCP) |
| Ethernet cable to the Ethernet port | `http://172.31.255.254:8000` | IP `172.31.255.253`, mask `255.255.255.252` |

- Default login: user `root`, password `dragino`

## Adding the Gateway to TTN
See [Gateway onboarding](onboarding.md).
