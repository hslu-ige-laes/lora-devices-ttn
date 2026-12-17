---
title: RAKwireless - Qingping CO2 T/H
---

# RAKwireless - Qingping CO2 T/H

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.qingping.co/" target="_blank">Qingping</a>, sold by <a href="https://www.rakwireless.com/" target="_blank">RAKwireless</a>
- Product: <a href="https://store.rakwireless.com/products/qingping-lorawan-co2-monitoring-sensor" target="_blank">Qingping CO2 & Temperature & Humidity Monitor for LoRaWAN</a>

The Qingping CO2 & Temp & RH Monitor is a LoRaWAN indoor room sensor with display to measure CO<sub>2</sub>, temperature and relative humidity.

</div>
<div class="page-intro__media" markdown>

![RAKwireless - Qingping CO2 T/H](rakwireless-qingping-co2-t-h_01.jpg){ loading="lazy" }

</div>
</div>

## Specifications

- indoor device
- Price ca. CHF 59.90 (17.12.2026)
- **CO<sub>2</sub>** (NDIR), 400 ... 9999 [ppm], ± 15 % of reading
    - the datasheet also states ± 50 ppm or ± 5 %
    - automatic calibration, can be disabled, see [CO<sub>2</sub> calibration](#co2-calibration)
- **Temperature**, -20 ... +50 [°C], ± 0.5 °C (0 ... 50 °C), resolution 0.1 °C
- **Relative Humidity**, 0 ... 99.9 [%rH] (non-condensing), ± 5 %rH (10 ... 90 %rH)
- Display with CO<sub>2</sub> color indicator (green / yellow / red) and buzzer
- Power Supply: built-in Li-ion battery, 2600 mAh, rechargeable via USB-C (5 V, 1 A)
    - Expected life time: up to 99 days per charge, depending on the intervals
- LoRaWAN version: 1.0.3
- LoRaWAN Regional Parameters: RP001-1.0.3-RevA
- LoRaWAN device class: A
- Protection: none
- Configuration via Bluetooth ([Qingping IoT App](#qingping-iot-app)) or LoRaWAN downlink
- Size: 77 × 77 × 28 mm
- Weight: 129 g

## Documents/Links
- [Datasheet from rakwireless.com (2023-09-04)](rakwireless-qingping-co2-t-h_02.pdf)
- [User Manual from rakwireless.com, with payload description](rakwireless-qingping-co2-t-h_03.pdf)
- [TTN Device Repository](https://www.thethingsnetwork.org/device-repository/devices/rakwireless/qingping-co2-t-h/)

## Ordering Info
- Part Number: B05002 (RAKwireless), CGP22CLH (Qingping)
- [Ordering Link](https://www.bastelgarage.ch/qingping-lorawan-co2-temperatur-und-feuchtigkeitsanzeige)

## Button Actions and Display

| Device is | Button                                             | Result                                        |
|-----------|----------------------------------------------------|-----------------------------------------------|
| off       | Long press                                         | Switches on (if not, charge the device first) |
| off       | Keep pressed until it switches on **and** off again | Factory reset                                |
| on        | Short press                                        | Shows the LoRa signal                         |
| on        | Press **2 s**, then release                        | Bluetooth on, the Bluetooth icon flashes      |
| on        | Press **6 s**                                      | Switches off                                  |

| Error code | Meaning                                                   |
|------------|-----------------------------------------------------------|
| `E1`       | Reading is out of the measuring range                     |
| `E2`       | Sensor fault                                              |
| `E4`       | No connection to the network, check the LoRa settings     |

- The device warms up while charging. Wait 30 minutes after charging for a correct temperature.

## Qingping IoT App

The device is configured via Bluetooth with the app **Qingping IoT**.

- Download: <a href="https://play.google.com/store/apps/details?id=com.cleargrass.app.iot" target="_blank">Google Play</a> / <a href="https://apps.apple.com/ch/app/id1478087738" target="_blank">App Store</a> (Swiss App Store: `青萍物联`)
- An account is required
- Android: allow `Nearby devices` (older than Android 12: `Location`), otherwise the device is not found

### Connect the app with the device

1. Open the app, log in and go to `More > Advanced Options > Configure LoRa Product`
2. Select `CO2 & Temp & RH Monitor`
3. Press the button on the device for 2 s, until the Bluetooth icon flashes
4. Change the settings
    - `Basic Settings`: intervals and calibration, see [Change settings with the app](#change-settings-with-the-app)
    - `LoRa Settings`: keys and region, see [Adding the Device to TTN](#adding-the-device-to-ttn)
5. Press `Finish`. The device joins the network

## Adding the Device to TTN

### Read out DevEUI, JoinEUI and AppKey with the app

1. [Connect the app with the device](#connect-the-app-with-the-device)
2. Check in the tab `LoRa Settings`
    - `Activation Mode`: `OTAA`
    - `Region`: `EU868`
    - `Adaptive Data Rate`: on
3. Copy the `Device EUI`, the `Application EUI` (= `JoinEUI`) and the `Application Key` (= `AppKey`)

### Register the Device
Before a device can communicate via "The Things Network" we have to add it to an application.

1. [Create a new application](../getting_started.md#create-a-new-application)
2. Under `End devices` in the application click `(+) Register end device`
3. Under `Input method` select `Enter end device specifics manually`
4. Under `Frequency plan` select `Europe 863-870 Mhz (SF9 for RX2 - recommended)`
5. Under `LoRaWAN version` select `1.0.3`
6. Under `JoinEUI` enter the `Application EUI` from the app and press `Confirm`
7. Enter as well the `DevEUI` and the `AppKey` from the app
8. Set an end-device name
9. Press `Register end device`
10. Add the payload formatter from below, either to the device itself or if all devices in the app are from the same type, to the application
11. Press `Finish` in the app. The device joins the network

The telegrams are now visible in the `Live data` section.

!!! warning "Do not use the payload formatter from the TTN Device Repository"
    It fails with every uplink (`data is not defined`, as of 17.12.2026). Use the [payload decoder](#payload-decoder) from below.

## Optional Settings

### Change settings with the app
[Connect the app with the device](#connect-the-app-with-the-device) and change to the tab `Basic Settings`:

| Setting                             | Range             | Meaning                                                              |
|-------------------------------------|-------------------|----------------------------------------------------------------------|
| `Interval of Recording`             | 1 ... 60 min      | Interval at which the measurements are stored                        |
| `Interval of Uploading`             | 10 min ... 24 h   | Uplink interval                                                      |
| `CO2 Detection While Using Battery` | -                 | CO<sub>2</sub> measuring interval in battery operation               |
| `Auto-off While Using Battery`      | -                 | Set to `Never`                                                       |
| `CO2 Rating Colors`                 | -                 | Thresholds of the color indicator (green / yellow / red)             |
| `CO2 Calibration`                   | -                 | Automatic and manual calibration                                     |
| `Offset the Readings`               | -                 | Offset correction of the measured values                             |

- Short intervals reduce the battery life

### Change settings over Downlink messages

!!! warning "Not tested"
    The downlinks are based on the example in the [User Manual](rakwireless-qingping-co2-t-h_03.pdf). The `FPort` is not documented, try the one of the uplinks. If possible, use the app.

    Each downlink overwrites **all** settings, see [Content of the downlink](#content-of-the-downlink).

1. In the TTN Console on the device view, select the device and change to the tab `Messaging`, select `Downlink`
2. Set the `FPort`
3. Copy/paste the payload from one of the tables below into the `Payload` field
4. Press `Send`
5. The device receives the downlink after its next uplink

Interval: uplink, recording and CO<sub>2</sub> measuring interval. 5 minutes is **not supported**, the minimum is 10 minutes.

#### 1. Automatic calibration on (default)

The sensor corrects itself regularly.

| Interval | Payload |
|----------|---------|
| 10 min | `014709000A02580000000000000000000000000000000000000A03E805780000000100C311` |
| 15 min | `014709000F03840000000000000000000000000000000000000F03E80578000000010002D6` |
| 30 min | `014709001E07080000000000000000000000000000000000001E03E805780000000100C566` |
| 60 min | `014709003C0E100000000000000000000000000000000000003C03E8057800000001004A97` |

#### 2. Automatic calibration off

The sensor no longer corrects itself. The last calibration should remain (not documented). The value can drift over time, calibrate manually from time to time.

| Interval | Payload |
|----------|---------|
| 10 min | `014709000A02580000000000000000000000000000000000000A03E805780000000000C281` |
| 15 min | `014709000F03840000000000000000000000000000000000000F03E8057800000000000346` |
| 30 min | `014709001E07080000000000000000000000000000000000001E03E805780000000000C4F6` |
| 60 min | `014709003C0E100000000000000000000000000000000000003C03E8057800000000004B07` |

#### 3. Start manual calibration, then automatic calibration on

The automatic calibration continues afterwards and can change the value again.

| Interval | Payload |
|----------|---------|
| 10 min | `014709000A02580000000000000000000000000000000000000A03E80578000000010102D1` |
| 15 min | `014709000F03840000000000000000000000000000000000000F03E805780000000101C316` |
| 30 min | `014709001E07080000000000000000000000000000000000001E03E80578000000010104A6` |
| 60 min | `014709003C0E100000000000000000000000000000000000003C03E8057800000001018B57` |

#### 4. Start manual calibration, then automatic calibration off

The manual calibration should remain until the next one (not documented).

| Interval | Payload |
|----------|---------|
| 10 min | `014709000A02580000000000000000000000000000000000000A03E8057800000000010341` |
| 15 min | `014709000F03840000000000000000000000000000000000000F03E805780000000001C286` |
| 30 min | `014709001E07080000000000000000000000000000000000001E03E8057800000000010536` |
| 60 min | `014709003C0E100000000000000000000000000000000000003C03E8057800000000018AC7` |

#### Content of the downlink

| Byte      | Setting                                   | Value in the payloads above                              |
|-----------|-------------------------------------------|----------------------------------------------------------|
| 1 ... 3   | Header                                    | `014709`, as in the manual                               |
| 4 - 5     | **Uplink interval** in minutes            | 10 / 15 / 30 / 60, e.g. `000F` = 15                      |
| 6 - 7     | **Recording interval** in seconds         | same as the uplink interval, e.g. `0384` = 900 s         |
| 8 - 11    | Bluetooth and notification interval       | `00000000`, unused                                       |
| 12        | Temperature unit                          | `00`, as in the manual                                   |
| 13 - 18   | Offsets temperature, humidity, CO<sub>2</sub> (2 bytes each)            | 0, no correction           |
| 19 - 24   | Percentage correction temperature, humidity, CO<sub>2</sub> (2 bytes each) | 0, no correction        |
| 25 - 26   | **CO<sub>2</sub> measuring interval** in minutes | same as the uplink interval, e.g. `000F` = 15     |
| 27 - 28   | Display threshold green / yellow          | `03E8` = 1000 ppm                                        |
| 29 - 30   | Display threshold yellow / red            | `0578` = 1400 ppm                                        |
| 31 - 32   | Auto-off in minutes                       | 0, never                                                 |
| 33        | Clock format                              | `00` = 24 h, `01` = 12 h (not documented)                |
| 34        | **Automatic CO<sub>2</sub> calibration**  | `01` = on, `00` = off                                    |
| 35        | **Start manual CO<sub>2</sub> calibration** | `00` = no, `01` = start                                |
| 36 - 37   | Checksum                                  | CRC-16/Modbus over bytes 1 ... 35, low byte first        |

### CO<sub>2</sub> calibration
The automatic calibration is enabled by default. Details are not documented. Usually the lowest value of several days is taken as fresh air (400 ppm).

- Rooms with regular fresh air (e.g. offices): leave it enabled
- Rooms without fresh air (e.g. greenhouses, always occupied rooms): disable it and calibrate manually

Change it in the app (`Basic Settings > CO2 Calibration`) or with a [downlink](#change-settings-over-downlink-messages).

Manual calibration with a downlink:

1. Place the device outside and wait several minutes
2. Send the payload with your interval from [table 3](#3-start-manual-calibration-then-automatic-calibration-on) (automatic on) or [table 4](#4-start-manual-calibration-then-automatic-calibration-off) (automatic off)
3. Wait for the next uplink, the device then receives the downlink

## Payload Decoder

Based on the [User Manual](rakwireless-qingping-co2-t-h_03.pdf), with HSLU field names.

| Function code | Message                | Output                                                                                              |
|---------------|------------------------|-----------------------------------------------------------------------------------------------------|
| `41`, type `01` | current measurement  | one object with the measured values and the `firmware_version`                                      |
| `41`, type `00` | stored measurements  | one entry per stored measurement (up to 5) with the device `timestamp`                              |
| `44`          | alarm                  | measured values with `alarm_state_abs = 1`, `alarm_type` and `alarm_threshold`                      |
| `42`, `43`, `47` | configuration       | payload as text in `details`                                                                        |

- `timestamp`: time of the measurement (Unix time in seconds)
- Payloads with additional AES encryption are not supported

```javascript
// RAKwireless / Qingping CO2 & Temp & RH Monitor - HSLU payload decoder (TTN v3)
// Based on the protocol description in the RAKwireless user manual "Indoor CO2 Monitoring Solution"

var ALARM_TYPES = {
  0x07: "temperature high", 0x08: "temperature low",
  0x0A: "humidity high",    0x0B: "humidity low",
  0x39: "co2 high",         0x3A: "co2 low"
};

function uint16(bytes, i) {
  return (bytes[i] << 8) | bytes[i + 1];
}

function uint32(bytes, i) {
  return ((bytes[i] << 24) | (bytes[i + 1] << 16) | (bytes[i + 2] << 8) | bytes[i + 3]) >>> 0;
}

// raw temperature: 0.1 degC with an offset of 500
function toTemperature(raw) {
  return (raw - 500) / 10;
}

function toHex(bytes) {
  var hex = [];
  for (var i = 0; i < bytes.length; i++) {
    hex.push(("0" + bytes[i].toString(16)).slice(-2).toUpperCase());
  }
  return hex.join(" ");
}

// CRC-16/Modbus over all bytes except the last two, transmitted low byte first
function crcValid(bytes) {
  var crc = 0xFFFF;
  for (var i = 0; i < bytes.length - 2; i++) {
    crc ^= bytes[i];
    for (var j = 0; j < 8; j++) {
      crc = (crc & 1) ? (crc >> 1) ^ 0xA001 : crc >> 1;
    }
  }
  return bytes[bytes.length - 2] === (crc & 0xFF) && bytes[bytes.length - 1] === (crc >> 8);
}

// 6 bytes: temperature (12 bit), humidity (12 bit), CO2 (16 bit), battery (8 bit)
function readSensorData(bytes, i, timestamp) {
  return {
    temperature_degrC_abs: toTemperature((bytes[i] << 4) | (bytes[i + 1] >> 4)),
    humidity_perc_abs: (((bytes[i + 1] & 0x0F) << 8) | bytes[i + 2]) / 10,
    co2_ppm_abs: uint16(bytes, i + 3),
    battery_perc_abs: bytes[i + 5],
    timestamp: timestamp
  };
}

function decodeUplink(input) {
  var bytes = input.bytes;
  var len = bytes.length;
  var cmd = bytes[1];
  var data = null;

  if (cmd === 0x41 && bytes[3] === 0x01 && len >= 16) {
    // current measurement, followed by the firmware version as text
    data = readSensorData(bytes, 8, uint32(bytes, 4));
    if (len > 16) {
      data.firmware_version = String.fromCharCode.apply(null, bytes.slice(14, len - 2));
    }
  } else if (cmd === 0x41 && bytes[3] === 0x00 && len >= 18 && (len - 12) % 6 === 0) {
    // stored measurements: timestamp of the first one and storage interval in seconds
    var start = uint32(bytes, 4);
    var interval = uint16(bytes, 8);
    data = [];
    for (var i = 10, n = 0; i < len - 2; i += 6, n++) {
      data.push(readSensorData(bytes, i, start + n * interval));
    }
  } else if (cmd === 0x44 && len === 18) {
    // alarm
    var type = bytes[3];
    var threshold = uint16(bytes, 14);
    data = readSensorData(bytes, 8, uint32(bytes, 4));
    data.alarm_state_abs = 1;
    data.alarm_type = ALARM_TYPES[type] || "unknown (0x" + type.toString(16) + ")";
    if (type === 0x07 || type === 0x08) {
      data.alarm_threshold = toTemperature(threshold);
    } else if (type === 0x0A || type === 0x0B) {
      data.alarm_threshold = threshold / 10;
    } else {
      data.alarm_threshold = threshold;
    }
  } else if (cmd === 0x42 || cmd === 0x43 || cmd === 0x47) {
    data = { message_type: "configuration", details: toHex(bytes) };
  }

  if (data === null) {
    return {
      errors: ["Unsupported payload (fPort " + input.fPort + ", length " + len + ")"]
    };
  }
  if (!crcValid(bytes)) {
    return { data: data, warnings: ["Checksum of the payload is not correct"] };
  }
  return { data: data };
}
```

### Example payload

Example from the User Manual:

1. In the TTN Console on the device view, select the tab `Payload formatters > Uplink` and press `Test`
2. Set `FPort` to `1` and copy/paste the following test payload into the field `Payload`
```
01 41 15 01 5C 77 88 B6 2F C2 9A 01 AA 4E 31 2E 30 2E 30 43 FE
```

3. You should see the following result
```json
{
  "temperature_degrC_abs": 26.4,
  "humidity_perc_abs": 66.6,
  "co2_ppm_abs": 426,
  "battery_perc_abs": 78,
  "timestamp": 1551337654,
  "firmware_version": "1.0.0"
}
```

- `01`: device address
- `41`, `15`, `01`: function code, length, data type (current measurement)
- `5C7788B6`: timestamp 1551337654 (28.02.2019 07:07:34 UTC)
- `2FC`: temperature (764 - 500) / 10 = 26.4 °C
- `29A`: humidity 666 / 10 = 66.6 %rH
- `01AA`: CO<sub>2</sub> 426 ppm
- `4E`: battery 78 %
- `312E302E30`: firmware version 1.0.0 (ASCII)
- `43FE`: checksum
