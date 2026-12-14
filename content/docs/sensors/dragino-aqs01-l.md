---
title: Dragino - AQS01-L
---

# Dragino - AQS01-L

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.dragino.com/" target="_blank">Dragino</a>
- Product: <a href="https://www.dragino.com/products/water-air-quality-sensor/item/325-aqs01-l.html" target="_blank">AQS01-L</a>

The AQS01-L is a LoRaWAN Indoor Air Quality Sensor for CO<sub>2</sub>, temperature, relative humidity and air pressure.

</div>
<div class="page-intro__media" markdown>

![Dragino - AQS01-L](dragino-aqs01-l_01.png){ loading="lazy" }

</div>
</div>

## Specifications

- indoor device
- Price ca. CHF 83.90 (14.12.2026)
- **CO<sub>2</sub>**, Senseair Sunrise (NDIR)
    - 400 ... 5000 [ppm] (extended range up to 10000 ppm)
    - ± (50 ppm + 3 % of reading) according to the datasheet
    - Automatic Baseline Correction (ABC) enabled by default (period 180 h)
- **Temperature**
    - hardware v1.2 and later (SHT41): -40 ... +125 [°C], ± 0.2 °C, resolution 0.01 °C
    - before hardware v1.2 (BME280): -20 ... +65 [°C], ± 1.0 °C
- **Relative Humidity**
    - hardware v1.2 and later (SHT41): 0 ... 99.9 [%rH], ± 1.8 %rH
    - before hardware v1.2 (BME280): 0 ... 99.9 [%rH], ± 3 %rH (20 ... 80 %rH)
- **Air Pressure** (BME280), 300 ... 1100 [hPa], ± 1.0 hPa
- Power Supply: 1 x ER18505 Li-SOCl2 battery, 4000 mAh (replaceable)
    - Expected life time: 2 ... 8 years with 20 minutes uplink interval, depending on signal environment
    - CO<sub>2</sub> alarms reduce the battery life considerably
- LoRaWAN version: 1.0.3
- LoRaWAN device class: A
- Configuration via BLE or LoRaWAN downlink
- Operating Temperature: -20 ... +65 °C
- Size: 110 × 70 × 30 mm
- Weight: 130 g

## Documents/Links
- [Datasheet from dragino.com (2024-01-24)](dragino-aqs01-l_02.pdf)
- [EU Declaration of Conformity (2024-12-03)](dragino-aqs01-l_03.pdf)
- [User Manual (online)](https://wiki.dragino.com/docs/LoRaWAN-End-Node/air-quality-water-quality-environmental/aqs01-l/)
- [Payload decoder from Dragino (GitHub)](https://github.com/dragino/dragino-end-node-decoder/tree/main/AQS01-L)

## Ordering Info
- Part Number: AQS01-L-EU868
- [Ordering Link](https://www.bastelgarage.ch/aqs01-l-lorawan-co2-sensor-node-868mhz-1-3469)

## Button Actions and LED States

| Action                                  | Description                                                              | LED Status                                                            |
|-----------------------------------------|--------------------------------------------------------------------------|-----------------------------------------------------------------------|
| Press and hold **5s**                   | Activates the device and starts the join procedure. BLE is active.       | **Green LED blinks fast 5 times**, then **solid green for 5 seconds** after join |
| Fast press **5 times**                  | Puts the device to sleep (first step of the CO<sub>2</sub> calibration)  | **Red LED solid on for 5 seconds**                                    |
| Fast press **3 times** (in sleep mode)  | Background calibration of the CO<sub>2</sub> sensor (fresh air, 400 ppm) | **Blue LED solid on for 5 seconds**                                   |
| Press and hold until green LED flashes  | Reset, the device joins again                                            | **Green LED flashes**                                                 |

## Adding the Device to TTN
- The `DevEUI` is printed on the sticker on the device, the `JoinEUI`/`App EUI`, `DevEUI` and `AppKey` should be on a sticker on the cardboard box.
- Before a device can communicate via "The Things Network" we have to add it to an application.<br>

1. [Create a new application](../getting_started.md#create-a-new-application)
2. Under `End devices` in the application click `(+) Register end device`
3. Under `Input method` select `Enter end device specifics manually`
4. Under `Frequency plan` select `Europe 863-870 Mhz (SF9 for RX2 - recommended)`
5. Under `LoRaWAN version` select `1.0.3`
6. Under `JoinEUI` enter the `App EUI` and press `Confirm`
7. Enter as well the `DevEUI` and the `AppKey`
8. Set an end-device name
9. Press `Register end device`
10. Add the payload formatter from below, either to the device itself or if all devices in the app are from the same type, to the application
11. Switch on the device, see above table

- After Configuration, the device restarts automatically and tries to join the network
- Now the device should join the network and you can see the incoming telegrams in the `Live data` section

## Optional Settings

### Change sampling interval
To change the sampling interval, you have to send the device configuration telegrams (Downlink-Messages).
The default interval is 20 minutes.

1. In the TTN Console on the device view, select the device and change to the tab `Messaging`, select `Downlink`
2. Change the `FPort to 2`
3. Copy/paste the payload, e.g. `01000258` into the `Payload` field to set interval to 10 minutes
4. Press `Send`
5. In the `Data` tab you should now see the scheduled telegram. The device only receives downlink data after a transmission.

#### Examples
'01' is an identifier, the rest represents the sampling interval in seconds (3 bytes hex)

-	5 Minutes Interval:  '0100**012C**' (300s in hex are '012C')
-	10 Minutes Interval:  '0100**0258**' (600s in hex are '0258')
-	15 Minutes Interval: '0100**0384**' (900s in hex are '0384')
-	60 Minutes Interval: '0100**0E10**' (3600s in hex are '0E10')

### CO<sub>2</sub> calibration
The Automatic Baseline Correction (ABC) takes the lowest CO<sub>2</sub> value within 180 h as fresh air (400 ppm). This works in rooms which are regularly ventilated or unoccupied (e.g. offices at the weekend). In rooms which never reach fresh air level (e.g. greenhouses, permanently occupied rooms), Dragino recommends to disable ABC and to calibrate manually.

| Downlink   | Meaning                                                             |
|------------|---------------------------------------------------------------------|
| `0E01`     | Enable ABC calibration (default)                                    |
| `0E00`     | Disable ABC calibration                                             |
| `0F00`     | Restore factory calibration                                         |
| `0F01`     | Forced ABC calibration                                              |
| `0F020190` | Target calibration to a known concentration, here 400 ppm (0x0190) |
| `0F03`     | Background calibration (sensor in fresh outdoor air, 400 ppm)       |
| `0F04`     | Zero calibration (nitrogen environment)                             |

The background calibration can also be done with the button, see [Button Actions and LED States](#button-actions-and-led-states): take the device outside (no people, no combustion sources nearby), press the button 5 times fast, wait several minutes and press it 3 times fast.

### Alarms
The device can send additional uplinks if thresholds are exceeded. Alarms reduce the battery life considerably.

!!! tip "Save battery"
    To save battery, disable both the temperature and the CO<sub>2</sub> alarm, either via the Bluetooth app (BLE configuration, see [User Manual](https://wiki.dragino.com/docs/LoRaWAN-End-Node/air-quality-water-quality-environmental/aqs01-l/)) or via downlink:

    | Alarm       | Downlink (FPort 2) | AT command (Bluetooth)  |
    |-------------|--------------------|-------------------------|
    | Temperature | `0C016464`         | `AT+TEMPALARM=100,100`  |
    | CO2         | `0C0200000000`     | `AT+CO2ALARM=0,0`       |

- Temperature alarm: `0C01` + min + max (1 byte each, °C, `64` = not set), e.g. `0C01641E` alarm above 30 °C
- CO<sub>2</sub> alarm: `0C02` + min + max (2 bytes each, ppm, `0000` = not set), e.g. `0C0200000578` alarm above 1400 ppm
- Alarm check interval: `0D` + minutes, e.g. `0D14` = 20 minutes

The payload decoder below returns `alarm_state_abs = 1` if one of the thresholds is exceeded.

## Payload Decoder

Based on the Dragino decoder v1.3, with HSLU field names. Supports both hardware versions (temperature resolution 0.1 °C with BME280, 0.01 °C with SHT41, detected by the flag in the payload).

- fPort `2`: periodic sensor data
- fPort `3`: datalog (only on request), one entry per stored measurement with the device `timestamp`
- fPort `5`: device status (model, firmware, frequency band, battery)

```javascript
// Dragino AQS01-L - HSLU payload decoder (TTN v3)
// Based on the Dragino decoder v1.3 (github.com/dragino/dragino-end-node-decoder)

function mapBatteryVoltageAbs(voltage) {
  if (voltage < 3.35) {
    return 0; // Critical
  } else if (voltage < 3.45) {
    return 1; // Warning
  } else if (voltage < 3.55) {
    return 2; // Good
  } else {
    return 3; // Very Good
  }
}

function int16(hi, lo) {
  return (hi << 24 >> 16) | lo;
}

function uint16(hi, lo) {
  return (hi << 8) | lo;
}

// hardware >= v1.2 (SHT41): resolution 0.01 degC, older (BME280): 0.1 degC
function toTemperature(hi, lo, sht41) {
  return int16(hi, lo) / (sht41 ? 100 : 10);
}

var FREQUENCY_BANDS = {
  0x01: "EU868", 0x02: "US915", 0x03: "IN865", 0x04: "AU915", 0x05: "KZ865",
  0x06: "RU864", 0x07: "AS923", 0x08: "AS923_1", 0x09: "AS923_2", 0x0A: "AS923_3",
  0x0B: "CN470", 0x0C: "EU433", 0x0D: "KR920", 0x0E: "MA869", 0x0F: "AS923_4"
};

function decodeUplink(input) {
  var bytes = input.bytes;
  var port = input.fPort;
  var data = {};

  // fPort 2: periodic sensor data (11 bytes)
  if (port === 2 && bytes.length === 11) {
    var flags = bytes[10];
    data.battery_volt_abs = uint16(bytes[0], bytes[1]) / 1000;
    data.battery_state_abs = mapBatteryVoltageAbs(data.battery_volt_abs);
    data.temperature_degrC_abs = toTemperature(bytes[2], bytes[3], (flags & 0x10) !== 0);
    data.humidity_perc_abs = uint16(bytes[4], bytes[5]) / 10;
    data.pressure_hPa_abs = uint16(bytes[6], bytes[7]) / 10;
    data.co2_ppm_abs = uint16(bytes[8], bytes[9]);
    // 1 if one of the configured alarm thresholds is exceeded (temperature low/high, CO2 low/high)
    data.alarm_state_abs = (flags & 0x0F) ? 1 : 0;
    return { data: data };
  }

  // fPort 3: datalog (11 bytes per entry, only on request), one reading per entry with device timestamp
  if (port === 3 && bytes.length > 0 && bytes.length % 11 === 0) {
    var readings = [];
    for (var i = 0; i < bytes.length; i += 11) {
      readings.push({
        co2_ppm_abs: uint16(bytes[i], bytes[i + 1]),
        humidity_perc_abs: uint16(bytes[i + 2], bytes[i + 3]) / 10,
        temperature_degrC_abs: toTemperature(bytes[i + 4], bytes[i + 5], (bytes[i + 6] & 0x01) !== 0),
        timestamp: ((bytes[i + 7] << 24) | (bytes[i + 8] << 16) | (bytes[i + 9] << 8) | bytes[i + 10]) >>> 0
      });
    }
    return { data: readings };
  }

  // fPort 5: device status (after join or on downlink 26 01)
  if (port === 5 && bytes.length >= 7) {
    data.sensor_model = (bytes[0] === 0x37) ? "AQS01-L" : "unknown (0x" + bytes[0].toString(16) + ")";
    data.firmware_version = (bytes[1] & 0x0f) + "." + (bytes[2] >> 4 & 0x0f) + "." + (bytes[2] & 0x0f);
    data.frequency_band = FREQUENCY_BANDS[bytes[3]] || "unknown";
    data.sub_band = (bytes[4] === 0xff) ? "NULL" : String(bytes[4]);
    data.battery_volt_abs = uint16(bytes[5], bytes[6]) / 1000;
    data.battery_state_abs = mapBatteryVoltageAbs(data.battery_volt_abs);
    return { data: data };
  }

  return {
    errors: ["Unsupported payload (fPort " + port + ", length " + bytes.length + ")"]
  };
}
```

### Example payload

1. In the TTN Console on the device view, select the tab `Payload formatters > Uplink` and press `Test`
2. Set `FPort` to `2` and copy/paste the following test payload into the field `Payload`
```
0B 45 0A 32 01 8F 27 9B 01 FD 10
```

3. You should see the following result
```json
{
  "battery_volt_abs": 2.885,
  "battery_state_abs": 0,
  "temperature_degrC_abs": 26.1,
  "humidity_perc_abs": 39.9,
  "pressure_hPa_abs": 1013.9,
  "co2_ppm_abs": 509,
  "alarm_state_abs": 0
}
```

- `0B45`: battery 2885 mV
- `0A32`: temperature 2610 / 100 = 26.10 °C (SHT41, see flag)
- `018F`: humidity 399 / 10 = 39.9 %rH
- `279B`: air pressure 10139 / 10 = 1013.9 hPa
- `01FD`: CO<sub>2</sub> 509 ppm
- `10`: flags, bit 4 = SHT41 sensor (hardware v1.2 and later), bits 0 ... 3 = alarm flags (CO<sub>2</sub> high, CO<sub>2</sub> low, temperature high, temperature low)
