---
title: RAKwireless - RAK7268C
robots: noindex, nofollow
search:
  exclude: true
---

# RAKwireless - RAK7268C

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.rakwireless.com/" target="_blank">RAKwireless</a>
- Product: <a href="https://docs.rakwireless.com/product-categories/wisgate/rak7268/overview/" target="_blank">WisGate Edge Lite 2</a>

The RAK7268C is an indoor LoRaWAN gateway with LTE, Ethernet and Wi-Fi. The `C` stands for cellular (LTE). It is the first version of the [RAK7268CV2](rakwireless-rak7268cv2.md).

</div>
<div class="page-intro__media" markdown>

![RAKwireless - RAK7268C](rakwireless-rak7268c_01.jpg){ loading="lazy" }

</div>
</div>

## Specifications
- indoor device
- Price: not found in Swiss shops anymore. Newer model [RAK7268CV2](rakwireless-rak7268cv2.md) ca. CHF 239.- (19.12.2026)
- Internet connection: LTE (Nano SIM), Ethernet or Wi-Fi (2.4 GHz)
- LoRa: 8 channels, EU868, chip SX1302
- Firmware: WisGateOS 1
- Power Supply: 12 VDC / 1 A (power adapter included) or PoE (IEEE 802.3af)
- Antenna: 1 x LoRa (external, RP-SMA), LTE internal
- Protection: IP30
- Operating temperature: -10 ... +55 °C
- Size: 166 x 127 x 36 mm (without antenna)
- Weight: 0.3 kg

## LED Status

| LED | State | Meaning |
|---|---|---|
| Breathing LED (top) | Slow blinking | Gateway is running |
| PWR | On | Power OK |
| LoRa | On / Off | LoRa module active / inactive |
| LoRa | Flashing | Sending or receiving LoRa packets |
| WLAN | On / Off | Wi-Fi access point on / off |
| WLAN | Slow flashing (1 x per second) | Wi-Fi client: not connected |
| WLAN | Flashing | Sending or receiving data |
| LTE | Short flash every 2 s | Searching for the mobile network |
| LTE | Mostly on, short off every 2 s | Connected to the mobile network, idle |
| LTE | Fast flashing | Sending or receiving data |
| ETH | On / Off | Cable connected / not connected |
| ETH | Flashing | Sending or receiving data |

!!! info "LTE LED"
    The datasheet of the RAK7268C describes the two slow flashing states the other way round. The table follows the datasheets of the RAK7268CV2 and RAK7240. Not tested.

## Reset Button

| Action | Result |
|---|---|
| Short press | Restart |
| Press 5 s or longer | Factory reset, **all settings are lost** |

## Documents/Links
- [Datasheet](rakwireless-rak7268c_02.pdf)
- [Quick Start Guide](https://docs.rakwireless.com/product-categories/wisgate/rak7268/quickstart/)

## Ordering Info
- Part Number: RAK7268C, EU868
- Replacement: [RAK7268CV2](rakwireless-rak7268cv2.md)

## Access

| Connection | Address | PC settings |
|---|---|---|
| Wi-Fi `RAK7268_XXXX`, no password | `https://192.168.230.1` | automatic (DHCP) |
| Ethernet cable, `ETH` set to LAN | `https://192.168.230.1` | IP `192.168.230.142`, mask `255.255.255.0` |
| Ethernet cable, `ETH` set to WAN (default) | `169.254.X.X`, from the last 4 digits of the MAC address,<br>e.g. `0F:01` = `169.254.15.1` | IP in the same range, e.g. `169.254.15.100` |

- Default login: user `root`, password `root`

## Adding the Gateway to TTN
See [Gateway onboarding](onboarding.md).
