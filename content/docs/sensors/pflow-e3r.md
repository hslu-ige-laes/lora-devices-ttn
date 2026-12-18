---
title: pFlow - E3R
---

# pFlow - E3R

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.pflowmeters.com/" target="_blank">pFlow</a>
- Product: <a href="https://www.pflowmeters.com/industries-of-ultrasonic-flowmeter/thermal-power-metering-flowmeter/e3r-heat-flow-meter-lora.html" target="_blank">E3R</a>

The E3R is a LoRaWAN Ultrasonic Heat Flow Meter.

We use the **stainless steel variant**, which is suitable for pipes made of stainless steel, carbon steel and PVC.

</div>
<div class="page-intro__media" markdown>

![pFlow - E3R](pflow-e3r_01.jpg){ loading="lazy" }

</div>
</div>

!!! danger "WARNING – Select the device by the pipe outer diameter in mm, not by the DN size"
    The DN size marked on the device does **not** match the pipe dimension for all pipe types.
    Measure the **outer diameter of the pipe in mm** and select the device according to the table [Pipe Diameters](#pipe-diameters).

## Specifications
- indoor device
- Price ca. CHF 350.- (03.06.2025)
- Built-in sensors
    - <b>Water Flow</b>, [m3/h]
- Variant: stainless steel (pipe materials: stainless steel, carbon steel, PVC)
- Pipe size range: DN20,DN25,DN32,DN40,DN50,DN65,DN80 (see [Pipe Diameters](#pipe-diameters))
- Power Supply: 10-36 VDC/500mA
- LoRaWAN version: 1.0.2
- LoRaWAN device class: C
- Modbus as well available

### Pipe Diameters
Valid for the stainless steel variant (pipe materials: stainless steel, carbon steel, PVC).

| Device label | Pipe outer diameter<br>total range [mm] | Pipe outer diameter<br>without rubber [mm] | Pipe outer diameter<br>with rubber [mm] | Measurable flow range<br>(0.03 - 5 m/s) [m3/h] |
|---|---|---|---|---|
| DN20 | 21 - 29 | 25 - 29 | 21 - 25 | 0.04 - 6 |
| DN25 | 28 - 36 | 32 - 36 | 28 - 32 | 0.05 - 9 |
| DN32 | 35 - 43 | 39 - 43 | 35 - 39 | 0.09 - 15 |
| DN40 | 46 - 54 | 50 - 54 | 46 - 50 | 0.13 - 23 |
| DN50 | 59 - 67 | 63 - 67 | 59 - 63 | 0.20 - 35 |
| DN65 | 72 - 80 | 76 - 80 | 72 - 76 | 0.35 - 60 |
| DN80 | 83 - 91 | 87 - 91 | 83 - 87 | 0.55 - 90 |

With rubber: stick the attached rubber pads on both sides of the inner wall of the pipe clamp.

## Documents
- tbd

## Ordering Info
- tbd

## Settings (mandatory!)

!!! danger "WARNING – Never set the uplink interval below 15 min"

    The device always sends with **SF9** (fixed), one telegram takes 0.288 s of airtime. The TTN fair use policy allows max. 30 s of uplink airtime per device and day:

    - 15 min interval: 96 telegrams/day x 0.288 s = 27.6 s/day (ok)
    - 10 min interval: 144 telegrams/day x 0.288 s = 41.5 s/day (**not allowed**)

!!! info "Settings can not be changed? The device is locked"

    If a password has been set for the LoRa Switch, the system is locked. To unlock it, go to `Menu 3-11 (LoRa Switch)`.

1. On the device, go to `Device Settings / 3. Communication / 4. Lora USC` and set it to `868100000 Hz`
    - you can enter the `Device Settings` by pressing the button with the three lines on the device
2. Set the sampling rate (uplink interval) in `Device Settings / 3. Communication / 9. Up Link Time` to **900 s (15 min) or longer**
3. Make sure that in TTN `Device Class C` is **enabled** under `Network layer`
4. Reset Lora (in `Device Settings / 3. Communication / 8. Reset Lora`) 
5. Mount the device on the pipe
    - use a lot of ultrasonic contact gel on the ultrasonic contacts
    - mount as well the temperature sensors with thermal paste
6. Set the pipe Diameter, Wall Thickness and Pipe Material (in `Device Settings / 1. Pipe Parameter`)
    - the thickness could also be measured with a separate ultrasonic thickness sensor
7. Stop the water flow in the hydraulic circuit and make a zero set (in `Device Settings / 5. Select Setting / 4. Reset Zero`)
8. Start the water flow, done
9. If possible (recommended):
    - Make a paralell measurement with a high quality ultrasonic flow meter
    - Calculate the correction factor and set it in the device (in `Device Settings / 6. Calibration / 1. Scale Factor`)

## Change Settings over Downlink messages

!!! danger "WARNING – Do not use `Confirmed downlink`"
    TTN repeats it every 5 min until the next uplink, and the device may stop sending. Send each downlink only once and wait one full uplink interval.

!!! info "Tested: uplink interval 15 min and 30 min, LoRa reconnect time"
    The other commands are not tested. They are based on the instruction set of the manufacturer.

1. In the TTN Console on the device view, select the device and change to the tab `Messaging`, select `Downlink`
2. Change the `FPort` to `85`
3. Copy/paste the payload from one of the tables below into the `Payload` field
4. Press `Send`
5. The device receives the downlink immediately (class C). Then check the value on the device.

!!! info "Downlink does not arrive?"
    Check that `Device Class C` is **enabled** in TTN under `Network layer`. After a change, reset LoRa on the device (`Device Settings / 3. Communication / 8. Reset Lora`) and wait for the first uplink.

### Uplink Interval
Value in seconds. Never below 15 min, see [Settings](#settings-mandatory).

| Interval | Payload |
|----------|---------|
| 15 min | `01 01 03 84` |
| 30 min | `01 01 07 08` |
| 60 min | `01 01 0E 10` |

### Pipe and Measurement

| Setting | Command | Value | Example |
|---------|---------|-------|---------|
| Pipe material | `01 02` | 1 byte: `00` carbon steel, `01` stainless steel, `04` copper, `05` PVC | `01 02 01` = stainless steel |
| Pipe outer diameter | `01 03` | 2 bytes, mm x 100 | `01 03 0F A0` = 40 mm |
| Pipe wall thickness | `01 04` | 2 bytes, mm x 100 | `01 04 00 A0` = 1.6 mm |
| K factor | `01 06` | 2 bytes, factor x 1000 | `01 06 03 F2` = 1.01 |
| Low flow cutoff | `01 07` | 2 bytes, m/s x 10000 | `01 07 03 F2` = 0.101 m/s |

### System

| Action | Payload |
|--------|---------|
| Set zero (only when the water flow is stopped) | `00 01` |
| Clear the cumulative values (**deletes the meter readings**) | `00 02` |
| LoRa reconnect time, 2 bytes in **days** | `00 05 00 07` = 7 days (default, recommended)<br>`00 05 00 01` = 1 day |
| Reset LoRa | `00 06` |
| Set the time, 4 bytes Unix timestamp | `01 00 68 5C CA B4` = 26.06.2025 04:21:08 UTC |

LoRa reconnect time: the manufacturer specifies seconds, but the device shows the value in days (`00 05 02 58` = 600 d).

## Payload Decoder

The device sends the energy in **GJ x 100**. The decoder converts it to kWh: `raw / 0.36` (1 kWh = 0.0036 GJ). One step is 0.01 GJ = 2.78 kWh.

!!! warning "Decoder changed on 18.12.2026"
    Older versions showed GJ as kWh. Update the decoder in TTN and multiply old energy values by 277.78.

```javascript
function decodeUplink(input) {
    // Uplink payload decoding (values directly under data, no nesting)
    return {
        data: readUplinkInfo(input.bytes)
    };
}

function readUplinkInfo(bytes) {
    var uplink = {};
    
    uplink["volumeFlow_m3perh_abs"] = readUInt32(0, bytes) / 100;
    uplink["volume_m3_inc"] = readUInt32(4, bytes) / 100;
    uplink["energy_kWh_inc@heating"] = gjToKwh(readUInt32(13, bytes));
    uplink["energy_kWh_inc@cooling"] = gjToKwh(readUInt32(19, bytes));
    uplink["temperature_degrC_abs@return"] = readUInt16(11,bytes) / 100;
    uplink["temperature_degrC_abs@flow"] = readUInt16(17,bytes) / 100;
    uplink["velocity_mpers_abs"] = readUInt16(8, bytes) / 100;
    uplink["signalQuality_perc_abs"] = readUInt8(10, bytes);

    return uplink;
}

// helper functions

// raw value is GJ * 100, 1 kWh = 0.0036 GJ -> raw / 100 / 0.0036 = raw / 0.36
function gjToKwh(raw) {
    return Math.round(raw / 0.36 * 100) / 100;
}

function readUInt32(index, bytes) {
    var value = (bytes[index] << 24 & 0xff000000) | (bytes[index + 1] << 16 & 0x00ff0000)  | (bytes[index + 2] << 8 & 0x0000ff00) | (bytes[index + 3] & 0x000000ff);
    return value & 0xffffffff;
}

function readUInt16(index, bytes) {
    var value = ((bytes[index] << 8) & 0xff00) | ((bytes[index + 1]) & 0x00ff);
    return value & 0xffff;
}

function readUInt8(index, bytes) {
    var value = ((bytes[index]) & 0xff);
    return value & 0xff;
}
```
