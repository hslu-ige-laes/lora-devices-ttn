---
title: Dragino - LPS8N
robots: noindex, nofollow
search:
  exclude: true
---

# Dragino - LPS8N

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.dragino.com/" target="_blank">Dragino</a>
- Product: <a href="https://www.dragino.com/products/lora-lorawan-gateway/item/200-lps8n.html" target="_blank">LPS8N Indoor LoRaWAN Gateway</a>

The LPS8N is an indoor LoRaWAN gateway with Ethernet and Wi-Fi. It is the successor of the LPS8. LTE is available as an option.

</div>
<div class="page-intro__media" markdown>

![Dragino - LPS8N](dragino-lps8n_01.jpg){ loading="lazy" }

</div>
</div>

## Specifications
- indoor device
- Price ca. CHF 139.-, with LTE ca. CHF 189.- (19.12.2026)
- Internet connection: Ethernet or Wi-Fi (2.4 GHz), LTE only in the 4G version (Micro SIM)
- LoRa: 8 channels, EU868, chip SX1302
- Power Supply: 5 VDC / 2 A, USB-C (power adapter included)
- Antenna: 1 x LoRa (external), 4G version with an additional LTE antenna
- Size: 120 x 120 x 30 mm
- Weight: 187 g

## LED Status

| LED | State | Meaning |
|---|---|---|
| Power | Solid red | Power OK |
| Wireless | Solid green | Wi-Fi access point is on |
| Wireless | Blinking green | LoRaWAN module starts or sends a packet (according to the manual v1.0) |
| SYS | Solid blue | OK, connected to the LoRaWAN server |
| SYS | Blinking blue | Internet OK, but no connection to the LoRaWAN server. Or the gateway is booting |
| SYS | Solid red | No internet connection |
| ETH | - | Shows the state of the Ethernet connection |

## Reset Button

| Action | Result |
|---|---|
| Press 4 - 5 s | Reloads the network and Wi-Fi settings, SYS blinks blue |
| Press longer than 30 s | Factory reset, **all settings are lost** |

## Documents/Links
- [User Manual v1.0](dragino-lps8n_02.pdf)
- [User Manual (online)](https://wiki.dragino.com/docs/LoRaWAN-Gateway/indoor-gateways/lps8n/)

## Ordering Info
- Part Number: LPS8N-868
- [Ordering Link](https://www.bastelgarage.ch/lps8n-indoor-multichannel-lorawan-gateway-1-2362)

## Access

| Connection | Address | PC settings |
|---|---|---|
| Wi-Fi `dragino-xxxxxx`, password `dragino+dragino` | `http://10.130.1.1` | automatic (DHCP) |
| Ethernet cable to the Ethernet port | `http://172.31.255.254:8000` | IP `172.31.255.253`, mask `255.255.255.252` |

- Default login: user `root`, password `dragino`

## Adding the Gateway to TTN
See [Gateway onboarding](onboarding.md).
