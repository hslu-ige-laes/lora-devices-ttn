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

1. On the device, go to `Device Settings / 3. Communication / 4. Lora USC` and set it to `868100000 Hz`
    - you can enter the `Device Settings` by pressing the button with the three lines on the device
2. Set the sampling rate (uplink interval) in `Device Settings / 3. Communication / 9. Up Link Time` to **900 s (15 min) or longer**
3. Make shure, that in ttn `Device Class C` is configured under `Network layer`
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

## Payload Decoder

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
    uplink["energy_kWh_inc@heating"] = readUInt32(13,bytes) /100;
    uplink["energy_kWh_inc@cooling"] = readUInt32(19,bytes) / 100;
    uplink["temperature_degrC_abs@return"] = readUInt16(11,bytes) / 100;
    uplink["temperature_degrC_abs@flow"] = readUInt16(17,bytes) / 100;
    uplink["velocity_mpers_abs"] = readUInt16(8, bytes) / 100;
    uplink["signalQuality_perc_abs"] = readUInt8(10, bytes);

    return uplink;
}

// helper functions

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
