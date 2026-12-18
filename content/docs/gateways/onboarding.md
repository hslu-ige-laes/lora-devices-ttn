---
title: Gateway onboarding on TTN
robots: noindex, nofollow
search:
  exclude: true
---

# Gateway onboarding on TTN

How to configure a new gateway and add it to The Things Network (TTN).

**You need**

- Gateway with antenna and power supply. Connect the antenna **before** the power supply
- PC with Wi-Fi and Ethernet port, Ethernet cable
- LTE gateways: SIM card and its PIN
- Access to the gateway Excel, TTN and the mdb

## 1. Prepare the SIM Card
Only for LTE gateways.

1. Add the SIM card in the Digital Republic account and activate it
2. Insert the SIM card in a mobile phone and set a PIN

!!! warning "Some SIM cards have no active PIN"
    The gateway then does not connect. Set the PIN in the phone first, then it works.

## 2. Connect to the Gateway

1. Connect the gateway to the power supply and wait until its Wi-Fi is visible
2. Connect the PC to this Wi-Fi
3. Open the address in the browser

| | RAK | Dragino |
|---|---|---|
| Wi-Fi name | `RAK...._XXXX` | `dragino-xxxxxx` |
| Wi-Fi password | none | `dragino+dragino` |
| Address over Wi-Fi | `https://192.168.230.1` | `http://10.130.1.1` |
| Address over Ethernet cable | `https://192.168.230.1` (after [step 4](#4-change-from-wi-fi-to-ethernet-access)) | `http://172.31.255.254:8000` |
| User | `root` | `root` |
| Default password | WisGateOS 1: `root`<br>WisGateOS 2: set at the first login | `dragino` |

## 3. Basic Settings

1. Set a new password and enter it in the Excel
2. Set the country to `Switzerland` and the region to `EU868`
3. Set the work mode to `Packet forwarder` with these values:

| Setting | Value |
|---|---|
| Protocol | `Semtech UDP` |
| Server address | `eu1.cloud.thethings.network` |
| Port up / down | `1700` / `1700` |

| Gateway | Menu |
|---|---|
| RAK, WisGateOS 2 (RAK7268V2, RAK7268CV2) | `LoRa > Configuration` |
| RAK, WisGateOS 1 (RAK7268C, RAK7240) | `LoRa Network > Network Settings` |
| Dragino | `LoRa > LoRa` (region) and `LoRaWAN > LoRaWAN` (server: `The Things Network V3`) |

## 4. Change from Wi-Fi to Ethernet Access
So that the Wi-Fi of the gateway can be switched off.

!!! warning "RAK: only for gateways with LTE"
    Step 1 switches off the internet connection over the Ethernet cable (WAN). Skip it if the gateway gets its internet over Ethernet, e.g. the RAK7268V2.

1. RAK only: enable Ethernet under `Network > LAN`. WAN over Ethernet is then switched off
2. Connect the PC to the gateway with an Ethernet cable (LG308: port `LAN`)
3. Set a fixed IP address on the PC

    | | RAK | Dragino |
    |---|---|---|
    | IP address | `192.168.230.142` | `172.31.255.253` |
    | Network mask | `255.255.255.0` | `255.255.255.252` |

4. Switch off the Wi-Fi on the PC
5. Open the Ethernet address from [step 2](#2-connect-to-the-gateway) and reload the page with ++ctrl+r++
6. If the access works, switch off the Wi-Fi on the gateway

Afterwards set the PC back to an automatic IP address (DHCP).

## 5. Set up LTE
Only for LTE gateways.

1. Switch off the gateway, insert the SIM card and switch it on again
2. Open the cellular settings (RAK WisGateOS 2: `Network > WAN > Cellular`)
3. Enter the settings, leave the rest empty

| Setting | Value |
|---|---|
| APN | `internet` |
| PIN | PIN of the SIM card |

## 6. Name and Excel

1. Enter the gateway name in the settings, e.g. `gtw20`
2. Enter in the Excel, tab `Gateways`:
    - Gateway EUI
    - SIM card data from Digital Republic, with the phone number as soon as the SIM card is active

## 7. Add the Gateway to TTN

1. Open the <a href="https://eu1.cloud.thethings.network/console/gateways" target="_blank">TTN Console</a> and click `+ Register gateway`
2. Set the owner to **`hslu-ige`**
3. Enter the `Gateway EUI` and press `Confirm`
4. Enter the `Gateway ID` and the `Gateway name` from the Excel (columns E and F)
5. Under `Frequency plan` select `Europe 863-870 MHz (SF9 for RX2 - recommended)`
6. Leave the rest on default and click `Register gateway`

!!! danger "The owner must be `hslu-ige`"
    Not your personal account.

## 8. Check

1. Open the gateway in TTN and check in `Live data` if it is connected
    - If not, restart the gateway and wait a few minutes
    - Check the LEDs, see the page of the gateway model
2. In the mdb, open the page `Gateways` and click `Sync with TTN`. The new gateway appears in the list

## Documents/Links
- [TTN: Adding gateways](https://www.thethingsindustries.com/docs/hardware/gateways/concepts/adding-gateways/)
- [TTN: RAK gateways with packet forwarder](https://www.thethingsindustries.com/docs/hardware/gateways/models/rak-7240/pf/)
- [TTN: Dragino gateways with packet forwarder](https://www.thethingsindustries.com/docs/hardware/gateways/models/dragino-lps8/udp/)
