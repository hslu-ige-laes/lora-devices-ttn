---
title: Dragino - LHT65N-E5
---

# Dragino - LHT65N-E5

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://www.dragino.com/" target="_blank">Dragino</a>
- Product: <a href="https://www.dragino.com/products/temperature-humidity-sensor/item/246-lht65n-e5-lorawan-temperature-humidity-illuminance-sensor.html" target="_blank">LHT65N-E5</a>

The LHT65N-E5 includes a built-in SHT20 temperature/humidity sensor and a jack to connect an external sensor e.g. a BH1750 based brightness/illumination sensor.

</div>
<div class="page-intro__media" markdown>

![Dragino - LHT65N-E5](dragino-lht65n-e5_01.jpg){ loading="lazy" }

</div>
</div>

## Specifications
- indoor device (external sensor placement possible)
- Price ca. CHF 50.- (27.09.2024)
- Built-in sensors
    - <b>Temperature</b>, -40 ... +80 [°C], ± 0.3 °C
    - <b>relative Humidity</b>, 0 ... 99.9 [%rH], ± 3 %rH
- External sensor
    - <b>Brightness</b>, 0 ... 65'535 [lux], ± 1 lux
- Power Supply: 1 battery, 3.0 V, 2400 mAh (CR17450), Li-MnO₂
    - Expected life time: 8 ... 10 years at roomtemperature
- Min voltage: 2.45 V
- Size: 43 × 93 × 28 mm
- Weight: 105 g

## Documents
- [Payload description v1.7 (2020-07-15)](https://www.dragino.com/downloads/downloads/LHT65/payload_decode/ttn_payload_decode_v1.7.txt)
- [Datasheet from dragino.com (2024-09-27)](dragino-lht65n-e5_02.pdf)
- [User manual from dragino.com (2024-09-27)](dragino-lht65n-e5_03.pdf)

## Ordering Info
- Part Number: LHT65N-XXX-YY
    - XXX is frequency band
    - YY is external sensor
- Version with external brightness sensor: <b>LHT65N-EU868-E5</b>
- [Ordering Link](https://www.bastelgarage.ch/lht65n-e5-lorawan-temperatur-und-humidity-sensor-mit-lichtfuhler?search=lht65n)

## Button Actions, Modes and LED States

The LHT65N-E5 has two operating modes:

- In **Deep Sleep Mode**, which is the default mode used for storage and shipping, the device does not perform any LoRaWAN activity to conserve battery life.
- In **Working Mode**, the device joins a LoRaWAN network and sends sensor data to the server.
- Between each sampling, transmission, and reception cycle, it enters **STOP mode** (also known as IDLE mode), which consumes the same low power as Deep Sleep Mode.

The ACT button on the device is used to switch between the above mentioned modes.

| Action                          | Description                                                                                                       | LED Status                                                                                      |
|---------------------------------|-------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| Press and hold **between 1–3s** | Test uplink status <br>Sends an uplink if already joined                                                      | - **Blue LED blinks once** → external sensor connected<br>- **Red LED blinks once** → no external sensor |
| Press and hold **> 3s**         | Activate device <br>Starts join procedure to LoRaWAN network                                                     | - **Green LED blinks fast 5 times** (activation)<br>- Then **solid green for 5 seconds** after join |
| Fast press **5 times**          | Deactivate device <br>Put into Deep Sleep Mode                                                                    | - **Red LED solid on for 5 seconds**                                                           |

## Adding the Device to TTN
- The `JoinEUI`, `App EUI` and the `DevEUI` should be on a sticker on the cardboard box.
- Before a device can communicate via "The Things Network" we have to add it to an application.<br>

1. [Create a new application](../getting_started.md#create-a-new-application)
2. Under `End devices` in the application click `(+) Register end device`
3. Under `Input method` select `Enter end device specifics manually`
4. Under `Frequency plan` select `Europe 863-870 Mhz (SF9 for RX2 - recommended)`
5. Under `LoRaWAN version` select `1.0.3`
5. Under `JoinEUI` enter the `App EUI` from the App and press `Confirm`
6. Enter as well the `DevEUI` and the `AppKey` from the App
7. Set an end-device name
8. Press `Register end device`
9. Add the payload formatter from below, either to the device itself or if all devices in the app are from the same type, to the application
10. [Switch on the device](#button-actions-modes-and-led-states)

- After Configuration, the device restarts automatically and tries to join the network
- Now the device should join the network and you can see the incoming telegrams in the `Live data` section

## Optional Settings

### Change sampling interval
To change the sampling interval, you have to send the device configuration telegrams (Downlink-Messages)
The time interval in minutes at which the sensor queries the current values.

1. In the TTN Console on the device view, select the device and change to the tab `Messaging`, select `Downlink`
2. Change the `FPort to 2`
3. Copy/paste the payload, e.g. `01000258` into the `Payload` field to set interval to 10 minutes
4. Press `Send`
5. In the `Data` tab you should now see the scheduled telegram. The device only receives downlink data after a transmission. Therefore start a transmission by pressing the button on the back of the sensor (push once short, green led will illuminate)

#### Example configurations
'0100' is an identifier, the rest represents the sampling interval in hex

-	5 Minutes Interval:  '0100**012C**' (300s in hex are '012C')
-	10 Minutes Interval:  '0100**0258**' (600s in hex are '0258')
-	15 Minutes Interval: '0100**0384**' (900s in hex are '0384')
-	60 Minutes Interval: '0100**0E10**' (3600s in hex are '0E10')

## Payload Decoder
- Now you can see the incoming telegrams in the tab Data, but their content, the payload, is cryptic...!<br>
- We need to tell the "The Things Network" where to find e.g. the temperature etc. in these cryptic numbers and letters. We can do that with configuring a "Payload Decoder Function".

1. [Log in](https://eu1.cloud.thethings.network/console/) and open the `application` or the `end device`
2. Select `Payload formatters > Uplink`, choose `Formatter type: Custom Javascript formatter` and copy/paste the following code:

```javascript
function str1(str2) {
    let str3 = "";
    for (let i = 0; i < str2.length; i++) {
        if (str2[i] <= 0x0F) {
            str2[i] = "0" + str2[i].toString(16);
        }
        str3 += str2[i].toString(16);
    }
    return str3;
}

function strPad(byte) {
    const zero = '00';
    const hex = byte.toString(16);
    const tmp = 2 - hex.length;
    return zero.substr(0, tmp) + hex + " ";
}

function dataLog(i, bytes) {
    let ext = bytes[6] & 0x0F;
    let bb;
    if (ext === 1 || ext === 9 || ext === 2 || ext === 11) {
        bb = parseFloat(((bytes[0 + i] << 24 >> 16 | bytes[1 + i]) / 100).toFixed(2));
    } else if (ext === 4) {
        let extiPinLevel = bytes[0 + i] ? "High" : "Low";
        let extiStatus = bytes[1 + i] ? "True" : "False";
        bb = extiPinLevel + extiStatus;
    } else if (ext === 5 || ext === 7 || ext === 8 || ext === 14) {
        bb = bytes[0 + i] << 8 | bytes[1 + i];
    } else if (ext === 6) {
        bb = (bytes[0 + i] << 8 | bytes[1 + i]) / 1000;
    }
    let cc = parseFloat(((bytes[2 + i] << 24 >> 16 | bytes[3 + i]) / 100).toFixed(2));
    let dd = parseFloat((((bytes[4 + i] << 8 | bytes[5 + i]) & 0xFFF) / 10).toFixed(1));
    let ee = getMyDate((bytes[7 + i] << 24 | bytes[8 + i] << 16 | bytes[9 + i] << 8 | bytes[10 + i]).toString(10));
    let string = '[' + bb + ',' + cc + ',' + dd + ',' + ee + ']' + ',';
    return string;
}

function getzf(num) {
    if (parseInt(num) < 10) {
        num = '0' + num;
    }
    return num;
}

function getMyDate(str) {
    let date;
    if (str > 9999999999) {
        date = new Date(parseInt(str));
    } else {
        date = new Date(parseInt(str) * 1000);
    }
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    let hour = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();
    return year + '-' + getzf(month) + '-' + getzf(day) + ' ' + getzf(hour) + ':' + getzf(min) + ':' + getzf(sec);
}

function decodeLht65n(bytes, port) {
    let ext = bytes[6] & 0x0F;
    let pollMessageStatus = (bytes[6] >> 6) & 0x01;
    let retransmissionStatus = (bytes[6] >> 7) & 0x01;
    let connect = (bytes[6] & 0x80) >> 7;
    let decode = {};
    let data = {};
    if (port === 3 && (bytes[2] === 0x01 || bytes[2] === 0x02 || bytes[2] === 0x03 || bytes[2] === 0x04)) {
        let array1 = [];
        let bytes1 = "0x";
        let hexStr = str1(bytes);
        let str2 = hexStr.substring(0, 6);
        let str3 = hexStr.substring(6);
        let reg = /.{4}/g;
        let rs = str3.match(reg);
        rs.push(str3.substring(rs.join('').length));
        rs.pop();
        let newArr = [...rs];
        let data1 = newArr;
        decode.bat = parseInt(bytes1 + str2.substring(0, 4) & 0x3FFF);
        switch (parseInt(bytes1 + str2.substring(4))) {
            case 1:
                decode.sensor = "ds18b20";
                break;
            case 2:
                decode.sensor = "tmp117";
                break;
            case 3:
                decode.sensor = "gxht30";
                break;
            case 4:
                decode.sensor = "sht31";
                break;
        }
        for (let i = 0; i < data1.length; i++) {
            let temp = (parseInt(bytes1 + data1[i].substring(0, 4))) / 100;
            array1[i] = temp;
        }
        decode.Temp = array1;
        return decode;
    } else if (port === 5) {
        let sensor;
        switch (bytes[0]) {
            case 0x0B:
                sensor = "LHT65N";
                break;
            case 0x1A:
                sensor = "LHT65N-PIR";
                break;
        }
        let subBand = bytes[4] === 0xff ? "NULL" : bytes[4];
        let freqBand;
        switch (bytes[3]) {
            case 0x01:
                freqBand = "EU868";
                break;
            case 0x02:
                freqBand = "US915";
                break;
            // Add cases for other frequency bands as necessary
        }
        let firmVer = (bytes[1] & 0x0f) + '.' + (bytes[2] >> 4 & 0x0f) + '.' + (bytes[2] & 0x0f);
        let bat = (bytes[5] << 8 | bytes[6]) / 1000;
        return {
            SENSOR_MODEL: sensor,
            FIRMWARE_VERSION: firmVer,
            BAT: bat,
        };
    }
    if (retransmissionStatus === 0) {
        switch (pollMessageStatus) {
            case 0:
                if (ext === 0x09) {
                    decode["temperature_degrC_abs@external"] = parseFloat(((bytes[0] << 24 >> 16 | bytes[1]) / 100).toFixed(2));
                    decode.battery_state_abs = bytes[4] >> 6;
                } else {
                    decode.battery_volt_abs = ((bytes[0] << 8 | bytes[1]) & 0x3FFF) / 1000;
                    decode.battery_state_abs = bytes[0] >> 6;
                }
                if (ext !== 0x0f) {
                    decode["temperature_degrC_abs@internal"] = parseFloat(((bytes[2] << 24 >> 16 | bytes[3]) / 100).toFixed(2));
                    decode["humidity_perc_abs@internal"] = parseFloat((((bytes[4] << 8 | bytes[5]) & 0xFFF) / 10).toFixed(1));
                }
                if (ext === 1 || ext === 2) {
									if ((bytes[7] !== 0xFF) && (bytes[8] !== 0xFF)) {
										let value = parseFloat(((bytes[7] << 24 >> 16 | bytes[8]) / 100).toFixed(2));
                    decode["temperature_degrC_abs@external"] = value;
									}
                } else if (ext === 5) {	
									if ((bytes[7] !== 0xFF) && (bytes[8] !== 0xFF)) {
										let value = bytes[7] << 8 | bytes[8];
									  decode["brightness_lux_abs@external"] = value;
									}
                } else if (ext === 11) {
                    decode["temperature_degrC_abs@external"] = parseFloat(((bytes[7] << 24 >> 16 | bytes[8]) / 100).toFixed(2));
                    decode["humidity_perc_abs@external"] = parseFloat((((bytes[9] << 8 | bytes[10]) & 0xFFF) / 10).toFixed(1));
                }
                if ((bytes.length === 11) || (bytes.length === 15)) {
                    return decode;
                }
                break;
            default:
                return {
                    errors: ["unknown"]
                };
        }
    } else {
        switch (retransmissionStatus) {
            case 1:
                for (let i = 0; i < bytes.length; i = i + 11) {
                    let da = dataLog(i, bytes);
                    if (i === 0)
                        data.retransmission_message = da;
                    else
                        data.retransmission_message += da;
                }
                return data;
            default:
                return {
                    errors: ["unknown"]
                };
        }
    }
}

// TTN v3 entry point
function decodeUplink(input) {
    var result = decodeLht65n(input.bytes, input.fPort);
    if (!result) {
        return { errors: ["Unsupported payload (fPort " + input.fPort + ", length " + input.bytes.length + ")"] };
    }
    if (result.errors) {
        return { errors: result.errors };
    }
    return { data: result };
}
```

3. Copy/Paste the following test payload into the field `Payload` and press `Test`
```
CC 15 09 8C 02 7B 05 00 06 7F FF
```

4. You should see the following result
```json
{
  "battery_volt_abs": 3.093,
  "battery_state_abs": 3,
  "temperature_degrC_abs@internal": 24.44,
  "humidity_perc_abs@internal": 63.5,
  "brightness_lux_abs@external": 6
}
```

- <b>BatV</b> -> battery voltage [V]<br>
- <b>Ext_sensor</b> -> connected external sensor<br>
- <b>Hum_SHT</b> -> Humidity internal sensor [%rH]<br>
- <b>TempC_DS</b> -> Temperature external sensor [°C]<br>
- <b>TempC_SHT</b> -> Temperature internal sensor [°C]<br>

5. Press `save payload functions`

- Now you should be able to see the decoded data of your sensor in the tab `Data`.<br>
- Trigger a new telegram by pressing the ACT-button on the dragino LHT65 for a short time (> 1s and < 3s).<br><br>
