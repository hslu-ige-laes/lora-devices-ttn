---
title: RAKwireless - RAK7240
robots: noindex, nofollow
search:
  exclude: true
---

# RAKwireless - RAK7240

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.rakwireless.com/" target="_blank">RAKwireless</a>
- Product: <a href="https://docs.rakwireless.com/product-categories/wisgate/rak7240/overview/" target="_blank">WisGate Edge Prime</a>

The RAK7240 is an outdoor LoRaWAN gateway with Ethernet (PoE), Wi-Fi and GPS. LTE is available as an option.

</div>
<div class="page-intro__media" markdown>

![RAKwireless - RAK7240](rakwireless-rak7240_01.jpg){ loading="lazy" }

</div>
</div>

!!! warning "Connect all antennas before you power on the gateway"
    An open antenna port can damage the gateway. Close unused ports with a 50 Ohm load.

## Specifications
- outdoor device
- Price: not found in Swiss shops anymore. Newer model RAK7240CV2 (LTE) ca. CHF 409.- without LoRa antenna (19.12.2026)
- Internet connection: Ethernet or Wi-Fi (2.4 GHz), LTE depending on the version (Nano SIM)
- LoRa: 8 channels (optional 16), EU868, chip SX1301
- Firmware: WisGateOS 1
- Power Supply: **only PoE** (IEEE 802.3af, 42 - 57 VDC), PoE injector included
- Antennas: 5 x N-Type (LoRa, LTE main, LTE div / LoRa 2, Wi-Fi, GPS)
- Protection: IP65
- Operating temperature: -30 ... +55 °C
- Size: 224 x 121 x 42 mm (without antennas)
- Weight: 1.3 kg
- Mounting: wall or pole

## LED Status

| LED | State | Meaning |
|---|---|---|
| PWR | On | Power OK |
| ETH | On / Off | Cable connected / not connected |
| ETH | Flashing | Sending or receiving data |
| LoRa | On / Off | LoRa module 1 active / inactive |
| LoRa | Flashing | Sending or receiving LoRa packets |
| ACT (LTE) | Short flash every 2 s | Searching for the mobile network |
| ACT (LTE) | Mostly on, short off every 2 s | Connected to the mobile network, idle |
| ACT (LTE) | Fast flashing | Sending or receiving data |
| STAT | On / Off / Flashing | LoRa module 2, same as LoRa (only 16 channel version) |
| WLAN | On | Wi-Fi access point on, or Wi-Fi client connected |
| WLAN | Slow flashing (1 x per second) | Wi-Fi client: not connected |
| WLAN | Flashing | Sending or receiving data |

![Position of the LEDs and connectors](rakwireless-rak7240_02.jpg){ width="600" loading="lazy" }

## Documents/Links
- [Datasheet](https://docs.rakwireless.com/product-categories/wisgate/rak7240/datasheet/)
- [Quick Start Guide](https://docs.rakwireless.com/product-categories/wisgate/rak7240/quickstart/)

## Ordering Info
- Part Number: RAK7240, EU868
- Replacement: RAK7240CV2, [Ordering Link](https://www.bastelgarage.ch/wisgate-edge-prime-rak7240cv2-8-kanal-lora-lte-outdoor-gateway) (order the LoRa antenna separately)

## Access

| Connection | Address | PC settings |
|---|---|---|
| Wi-Fi `RAK7240_XXXX`, no password | `https://192.168.230.1` | automatic (DHCP) |
| Ethernet cable to the LAN port of the PoE injector, `ETH` set to LAN | `https://192.168.230.1` | IP `192.168.230.142`, mask `255.255.255.0` |
| Ethernet cable to the LAN port of the PoE injector, `ETH` set to WAN (default) | `169.254.X.X`, from the last 4 digits of the MAC address,<br>e.g. `0F:01` = `169.254.15.1` | IP in the same range, e.g. `169.254.15.100` |

- Default login: user `root`, password `root`

## Adding the Gateway to TTN
See [Gateway onboarding](onboarding.md).
