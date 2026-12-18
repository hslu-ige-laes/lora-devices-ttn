---
title: RAKwireless - RAK7268CV2
robots: noindex, nofollow
search:
  exclude: true
---

# RAKwireless - RAK7268CV2

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.rakwireless.com/" target="_blank">RAKwireless</a>
- Product: <a href="https://docs.rakwireless.com/product-categories/wisgate/rak7268v2/overview/" target="_blank">WisGate Edge Lite 2</a>

The RAK7268CV2 is an indoor LoRaWAN gateway with LTE, Ethernet and Wi-Fi. The `C` stands for cellular (LTE).

</div>
<div class="page-intro__media" markdown>

![RAKwireless - RAK7268CV2](rakwireless-rak7268cv2_01.jpg){ loading="lazy" }

</div>
</div>

## Specifications
- indoor device
- Price ca. CHF 239.- (19.12.2026)
- Internet connection: LTE (Nano SIM), Ethernet or Wi-Fi (2.4 GHz)
- LoRa: 8 channels, EU868, chip SX1302
- Firmware: WisGateOS 2
- Power Supply: 12 VDC / 1 A (power adapter included) or PoE (IEEE 802.3af)
    - some versions have a 9 - 24 VDC input, check the label on the device
- Power consumption: typically 3 W
- Antenna: 1 x LoRa (external, RP-SMA), LTE internal or external (depending on the version)
- Protection: IP30
- Operating temperature: -10 ... +55 °C
- Size: 166 x 127.5 x 36 mm (without antenna)
- Weight: 0.3 kg

## LED Status

| LED | State | Meaning |
|---|---|---|
| Breathing LED (top) | Slow blinking **blue** | OK, gateway is online |
| Breathing LED (top) | Slow blinking **green** | Booting |
| Breathing LED (top) | Fast blinking **red** | Error: no internet connection or the gateway process failed |
| PWR | On | Power OK |
| LoRa | On / Off | LoRa module active / inactive |
| LoRa | Flashing | Sending or receiving LoRa packets |
| WLAN | On / Off | Wi-Fi on / off |
| WLAN | Flashing | Sending or receiving data |
| LTE | Short flash every 2 s | Searching for the mobile network |
| LTE | Mostly on, short off every 2 s | Connected to the mobile network, idle |
| LTE | Fast flashing | Sending or receiving data |
| ETH | On / Off | Cable connected / not connected |
| ETH | Flashing | Sending or receiving data |

![Position of the LEDs and connectors](rakwireless-rak7268v2_02.jpg){ width="700" loading="lazy" }

## Reset Button

| Action | Result |
|---|---|
| Short press | Restart |
| Press 5 s or longer | Factory reset, **all settings are lost** |

## Documents/Links
- [Datasheet](https://docs.rakwireless.com/product-categories/wisgate/rak7268v2/datasheet/)
- [Quick Start Guide](https://docs.rakwireless.com/product-categories/wisgate/rak7268v2/quickstart/)
- [Installation Guide](https://docs.rakwireless.com/product-categories/wisgate/rak7268v2/installation-guide/)

## Ordering Info
- Part Number: RAK7268CV2, EU868
- [Ordering Link](https://www.bastelgarage.ch/wisgate-edge-lite-2-v2-lte-lorawan-multi-channel-gateway-1-3040)

## Access

| Connection | Address | PC settings |
|---|---|---|
| Wi-Fi `RAK7268CV2_XXXX`, no password | `https://192.168.230.1` | automatic (DHCP) |
| Ethernet cable, `ETH` set to LAN | `https://192.168.230.1` | IP `192.168.230.142`, mask `255.255.255.0` |
| Ethernet cable, `ETH` set to WAN (default) | `169.254.X.X`, from the last 4 digits of the MAC address,<br>e.g. `0F:01` = `169.254.15.1` | IP in the same range, e.g. `169.254.15.100` |

- User `root`. The password is set at the first login (min. 12 characters, with letter, number and special character)

## Adding the Gateway to TTN
See [Gateway onboarding](onboarding.md).
