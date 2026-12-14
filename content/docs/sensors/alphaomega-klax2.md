---
title: Alpha Omega Technology - Klax 2.0
---

# Alpha Omega Technology - Klax 2.0

<div class="page-intro" markdown>
<div class="page-intro__text" markdown>

- Manufacturer: <a href="https://alpha-omega-technology.de/" target="_blank">Alpha Omega Technology</a>
- Product: <a href="https://alpha-omega-technology.de/klax-der-lorawan-faehige-optokopf" target="_blank">Klax 2.0</a>

The Klax 2.0 is a LoRaWAN indoor opto head that reads the optical interface (IEC 62056-21) of modern electricity meters and some heat meters

</div>
<div class="page-intro__media" markdown>

![Alpha Omega Technology - Klax 2.0](alphaomega-klax2_01.png){ loading="lazy" }

</div>
</div>

## Specifications

- indoor device
- Price ca. EUR 178.- incl. 19% VAT (14.12.2026)
- Variants: SML (standard) or Modbus firmware, not both at the same time
- **IR Interface Protocols**
	- IEC 62056-21 B & C
	- SML 1.04
	- Logarex 
- Battery
    - 1 x AA Lithium 3.0 Volt, 1500 mAh
    - Expected life time: depending on usage, 3.5 years with a 15min sampling and 1h transmission
- LoRaWAN
    - Version: 1.0.x
    - Device class: A
- Protection: [IP20](https://en.wikipedia.org/wiki/IP_Code) according to the manual, IP21 according to the shop and the TTN device repository
- Operating Temperature: 0 ... +60 °C
- Size: 96 × 35 × 40 mm

## Documents/Links
- [SML manual V2.0.0 with payload description (2023-08-22, still current on 2026-12-14)](alphaomega-klax2_02.pdf)
- [Payload decoder from the manufacturer (GitHub, last update 2021)](https://github.com/Alpha-Omega-Technology/ttn-klax)
- [TTN device repository entry with codec and example payload](https://www.thethingsnetwork.org/device-repository/devices/alpha-omega-technology/klax/)

## Ordering Info
- SML 1.04, Model Klax 2.0
- [Ordering Link](https://iot-shop.de/en/shop/klax-2-0-4365)

## Compatibility of Meters

Alpha-Omega Tech has tested the Klax with the following meters. The [list of the manufacturer](https://alpha-omega-technology.de/klax-der-lorawan-faehige-optokopf) is unchanged since 2023-08-22 (checked 2026-12-14).

**Electricity meters**

- Holley DTZ541-ZEBA
- Holley DTZ541-ZDBA
- Logarex LK13BE803039, LK13BE803049
- Itron 3.HZ-AC-H4-A1, Itron 3.HZ-AC-D4-A1
- efr SGM-C4-2A920L, SGM-C4-2A92TL
- EMH eHZ-HW8E2A5L0EL1P, eHZ-GW8E2A500AX1
- Norax 1APA0194540255
- Landis+Gyr E320-AM1D.A1A.A0-S1B-S1
- Landis+Gyr E350, ZMD120AP, ZMD120AR, ZMB120, ZMD410
- ISKRA MT 681-D4A51-K0p
- FTL Tritschler VC2, VC3, TC2
- Elster AS3000
- eBZ DD3 BZ06 ETA - ODZ1
- DZG DVS74, DVS76, WS74

**Heat meters**

- UltraHeat 50 (Landis+Gyr, Siemens & neovac): ultrasonic heat meter, read via its optical interface (IEC 62056-21)

**Note**

- The Klax does not work with meters in Austria, because there the optical interface sends encrypted data

## Device specific Information

### LED States

| Blink code       | Meaning                               |
|------------------|---------------------------------------|
| 1 x 1s           | Initialisation completed              |
| 500ms (flashing) | Startup test running                  |
| 1 x 2s           | Startup test result IR & LoRa OK      |
| 2 x 200ms        | Startup test result IR OK, LoRa error |
| 3 x 200ms        | Startup test result IR error, LoRa OK |
| 4 x 200ms        | Startup test result IR & LoRa error   |

**Note**<br>

- If the start-up test fails, the blink code is repeated every 3 seconds for 30 seconds before the start-up test is repeated. This is repeated a maximum of 5 times before the sensor switches off.
- To restart the sensor afterwards, the battery must be removed for at least 2 minutes.

## Adding the Device to TTN
- Before a device can communicate via "The Things Network" we have to add it to an application.<br>

1. [Create a new application](../getting_started.md#create-a-new-application)
2. Under `Overview` click `(+) Register device`
3. Under `Input method` select `Select the end device in the LoRaWAN Device Repository`
4. Enter the following device information
    - `End device brand` select `Alpha-Omega Technology...`
    - `Model` select `KLAX`
    - `Hardware Ver.` select `2.0`
    - `Firmware` select `2.0`
	 - `Profile (Region)` select `EU_863_870`
5. **Important**: Under `Frequency plan` select `Europe 863-870 Mhz (SF12 for RX2)`
6. Under `JoinEUI` enter the `App EUI` from the App
7. Enter as well the `DevEUI` and the `AppKey` from the sticker
8. Set an end-device name
9. Press `Register end device`
10. Put in the battery
11. Place the KLAX without the cover on the electricity meter so that the LED display is visible (see [LED States table above](alphaomega-klax2.md#led-states))
12. After a successful test ( 1 x 2s flashing) you can put on the cover

- Now the device should be joined to the network and you can see the incoming telegrams in the `Live data` section
- The first data packets should now arrive here
- The data packets with port 3 are the data packets which show the power consumption
- With the payload formatter below, the decoded payload contains the meter readings (e.g. `energy_kWh_inc@import`) and the battery level (`battery_perc_abs`), see [Example payload](#example-payload)
- In the default configuration, the values are read out every 15 minutes and transmitted after 4 intervals (register filter 1 = 1.8.0, filter 2 = 2.8.0)
- The first reading values are available after about one hour
- The payload formatter should already be preset. If not, you can copy/paste it from below

## Payload formatter

Based on the decoder from the manufacturer, adapted to the TTN v3 function `decodeUplink` (warnings are returned to TTN, strict mode errors fixed). The output is flattened for the InfluxDB: one entry per measuring interval with `offset_milliseconds`, like the Avelon Wisely sensors.

Adjust the settings at the beginning of the HSLU section to the configuration of the device:

| Setting | Default | Meaning |
|---|---|---|
| `MEASURE_INTERVAL_MIN` | `15` | Measuring interval in minutes, used for `offset_milliseconds` |
| `FILTER_TAGS` | `["import", "export", "channel3", "channel4"]` | Channel per register filter 1 to 4 (default: filter 1 = OBIS 1.8.0, filter 2 = OBIS 2.8.0) |
| `RAW_OUTPUT` | `false` | `true` returns the original nested output of the manufacturer decoder |

Field names per unit of the register: Wh → `energy_kWh_inc`, varh → `reactiveEnergy_kvarh_inc`, VAh → `apparentEnergy_kVAh_inc` (all converted to k...), W → `power_W_abs`, var → `reactivePower_var_abs`, VA → `apparentPower_VA_abs`, V → `voltage_volt_abs`, A → `current_ampere_abs`, Hz → `frequency_Hz_abs`. Uplinks without meter values (config, info, register search) return `message_type`, `battery_perc_abs` and the decoded content as text in `details`.

```javascript
'use strict';

/*
  TTN decoder for KLAX LoRaWAN electricity meter sensors
  © Tobias Schramm 2020 (tobias.schramm@t-sys.eu) (licensed under CC BY-NC-SA 4.0)
*/

// Dump raw regsiter contents without decoding
var REGISTER_RAW = false;
// Enable debug console.log
var DEBUG = true;
// Use legacy output format, enables old output format for more modern Klax
var LEGACY_FORMAT = false;

function debug(msg) {
  if(DEBUG) {
    console.log('[DEBUG] ' + msg);
  }
}

var WARNINGS = [];

function warning(msg) {
  WARNINGS.push(msg);
  console.log('[WARNING] ' + msg);
}

function error(msg) {
  console.log('[ERROR] ' + msg);
}

var SML_KLAX = "SML Klax";
var MODBUS_KLAX = "MODBUS Klax";

var KLAX_TYPES = [
  SML_KLAX,
  MODBUS_KLAX,
];

var METER_TYPES = [
  'SML',
  'IEC 62056-21 Mode B',
  'IEC 62056-21 Mode C',
  'Logarex',
  'eBZ',
  'Tritschler VC3',
];

var MODBUS_MODES = [
  'MODBUS RTU',
  'MODBUS ASCII',
  'MODBUS RTU INTERDELAY',
];

function parseHeader(data) {
  var version = (data[0] & 0xfc) >> 2;
  var deviceType = KLAX_TYPES[data[0] & 0x3];
  if (version > 0) {
    var batteryPerc = (data[1] & 0x7) * 20;
    var readMode = (data[1] & 0x38) >> 3;
  } else {
    var batteryPerc = (data[1] & 0xf) * 10;
    var readMode = (data[1] & 0x30) >> 4;
  }
  if (deviceType == SML_KLAX) {
    var meterType = METER_TYPES[readMode];
  } else {
    var meterType = MODBUS_MODES[readMode];
  }
  var configured = (data[1] & 0x40) > 0;
  var connTest = (data[1] & 0x80) > 0;
  return { 'version': version, 'deviceType': deviceType, 'batteryPerc': batteryPerc, 'meterType': meterType, 'configured': configured, 'connTest': connTest };
}

var REGISTER_UNITS = [
  'NDEF',
  'Wh',
  'W',
  'V',
  'A',
  'Hz',
  'varh',
  'var',
  'VAh',
  'VA',
];

function pow2(power) {
  return Math.pow(2, power);
}

function decodeUintN(data, bits, be) {
  var val = 0;
  var bytes = bits / 8;
  for(var i = 0; i < bytes; i++) {
    val += data[be ? bytes - 1 - i : i] * pow2(i * 8);
  }
  return val;
}

function decodeUint16BE(data) {
  return decodeUintN(data, 16, true);
}

function decodeUint32BE(data) {
  return decodeUintN(data, 32, true);
}

function decodeIntN(data, bits, be) {
  var val = 0;
  var bytes = bits / 8;
  for(var i = 0; i < bytes; i++) {
    val += data[i] << ((be ? (bytes - 1 - i) : i) * 8);
  }
  return val;
}

function decodeInt16BE(data) {
  return decodeIntN(data, 16, true);
}

function decodeInt32BE(data) {
  return decodeIntN(data, 32, true);
}

var IEE754_FLOAT_MANTISSA_BITS = 23
var IEE754_FLOAT_EXPONENT_BITS = 8

function decodeIEE754FloatBE(data) {
  var mantissa = data[3] | (data[2] << 8) | ((data[1] & 0x7f) << 16);
  var exponent = ((data[1] & 0x80) >> 7) | ((data[0] & 0x7f) << 1);
  var sign = Math.pow(-1, (data[0] & 0x80) >> 7);
  var exception = exponent == pow2(IEE754_FLOAT_EXPONENT_BITS) - 1;
  if (exception) {
    if (mantissa > 0) {
      return NaN;
    } else {
      return sign * Infinity;
    }
  }

  var normalized = exponent > 0;
  if (normalized) {
    // Remove exponent bias
    exponent -= pow2(IEE754_FLOAT_EXPONENT_BITS - 1) - 1;
    return sign * (pow2(exponent) + mantissa * pow2(exponent - IEE754_FLOAT_MANTISSA_BITS));
  } else {
    exponent = -(pow2(IEE754_FLOAT_EXPONENT_BITS - 1) - 2);
    return sign * (mantissa * pow2(exponent - IEE754_FLOAT_MANTISSA_BITS));
  }
}

var IEE754_DOUBLE_MANTISSA_BITS = 52
var IEE754_DOUBLE_EXPONENT_BITS = 11

function decodeIEE754DoubleBE(data) {
  var mantissa = data[7] | (data[6] << 8) | (data[5] << 16) | (data[4] << 24);
  // Bitops are 32 bit in js, use arithmetics for more than 32 bits
  mantissa += (data[3] | (data[2] << 8) | ((data[1] & 0xf) << 16)) * pow2(32);
  var exponent = ((data[1] & 0xf0) >> 4) | ((data[0] & 0x7f) << 4);
  var sign = Math.pow(-1, (data[0] & 0x80) >> 7);
  var exception = exponent == pow2(IEE754_DOUBLE_EXPONENT_BITS) - 1;
  if (exception) {
    if (mantissa > 0) {
      return NaN;
    } else {
      return sign * Infinity;
    }
  }

  var normalized = exponent > 0;
  if (normalized) {
    // Remove exponent bias
    exponent -= pow2(IEE754_DOUBLE_EXPONENT_BITS - 1) - 1;
    return sign * (pow2(exponent) + mantissa * pow2(exponent - IEE754_DOUBLE_MANTISSA_BITS));
  } else {
    exponent = -(pow2(IEE754_DOUBLE_EXPONENT_BITS - 1) - 2);
    return sign * (mantissa * pow2(exponent - IEE754_DOUBLE_MANTISSA_BITS));
  }
}

function mkRegister(data, lastValid, unitId, valueDecoder) {
  var unit = unitId < REGISTER_UNITS.length ? REGISTER_UNITS[unitId] : null;
  var dataValid = false;
  var values = [ ];
  while(data.length >= 4) {
    if(REGISTER_RAW) {
      var raw = data.slice(0, 4);
      var bytes = [ ];
      for(var i = 0; i < raw.length; i++) {
        var val = raw[i];
        if(val != 0) {
          dataValid = true;
        }
        bytes.push(parseInt(val));
      }
      values.push(bytes);
    } else {
      var val = valueDecoder(data);
      if(val != 0) {
        dataValid = true;
      }
      values.push(val);
    }
    data = data.slice(4);
  }
  dataValid = dataValid || lastValid;
  return { 'data_valid': dataValid, 'dataValid': dataValid, 'unit': unit, 'values': values };
}

function decodeHistoric(data) {
  var regmask = data[0];
  var reg1Active = (regmask & 0x01) > 0;
  var reg1Filter = (regmask & 0x06) >> 1;
  var reg1Valid = (regmask & 0x08) > 0;
  var reg2Active = (regmask & 0x10) > 0;
  var reg2Filter = (regmask & 0x60) >> 5;
  var reg2Valid = (regmask & 0x80) > 0;
  var units = data[1];
  var reg1Unit = units & 0x0f;
  var reg2Unit = (units & 0xf0) >> 4;
  data = data.slice(2);
  var registers = [ ];
  if(reg1Active) {
    var reg = mkRegister(data.slice(0, 16), reg1Valid, reg1Unit, decodeInt32BE);
    reg.filterId = reg1Filter;
    registers.push(reg);
  }
  data = data.slice(16);
  if(reg2Active) {
    var reg = mkRegister(data.slice(0, 16), reg2Valid, reg2Unit, decodeInt32BE);
    reg.filterId = reg2Filter;
    registers.push(reg);
  }
  return { 'type': 'historic', 'registers': registers };
}

function decodeFilter(data) {
  var filterActive = (data[0] & 0x1) > 0;
  var filterId = (data[0] & 0x6) >> 1;
  var unitId = (data[0] & 0xf0) >> 4;
  var dataValid = (data[1] & 0xf);
  data = data.slice(2);
  var values = [ ];
  if (LEGACY_FORMAT) {
    var registers = [ mkRegister(data, dataValid > 0, unitId, decodeIEE754FloatBE) ];
    return { 'type': 'historic', 'registers': registers };
  } else {
    var filterUnit = REGISTER_UNITS[unitId];
    for (var i = 0; i < 4; i++) {
      var value = decodeIEE754FloatBE(data);
      var valid = (dataValid & (1 << i)) > 0;
      values.push({ 'value': value, 'valid': valid });
      data = data.slice(4);
    }
    return { 'type': 'filter', 'register': { 'filterActive': filterActive, 'filterId': filterId, 'unit': filterUnit, 'values': values } };
  }
}

function decodeNow(data, valueDecoder) {
  var registers = [ ];
  for(var i = 0; i < 4; i++) {
    var filterSet = (data[0] & (1<<i)) > 0;
    var filterValid = (data[0] & (1<<(i + 4))) > 0;
    var unitReg = data[i >= 2 ? 2 : 1];
    var unitId = (unitReg & (i % 2 == 0 ? 0x0f : 0xf0)) >> ((i % 2) * 4);
    var reg = mkRegister(data.slice(3 + (4 * i), 3 + (4 * (i + 1))), filterValid, unitId, valueDecoder);
    reg.filterSet = filterSet;
    reg.filterValid = filterValid;
    registers.push(reg);
  }
  return { 'type': 'now', 'registers': registers };
}

function decodeNowInt32(data) {
  return decodeNow(data, decodeInt32BE);
}

function decodeNowFloat(data) {
  return decodeNow(data, decodeIEE754FloatBE);
}

function uint8ToHex(val) {
  var hex = val.toString(16);
  if(hex.length < 2) {
    hex = '0' + hex;
  }
  return hex;
}

function decodeServerID(data) {
  var id = '';
  for(var i = 0; i < data.length; i++) {
    id = id + uint8ToHex(data[i]);
  }
  return { 'type': 'serverID', 'id': id };
}

var MODBUS_FILTER_TYPES = [
  { 'name': "DOUBLE", 'decode': decodeIEE754DoubleBE },
  { 'name': "INT16", 'decode': decodeInt16BE },
  { 'name': "UINT16", 'decode': decodeUint16BE },
  { 'name': "INT32", 'decode': decodeInt32BE },
  { 'name': "UINT32", 'decode': decodeUint32BE },
  { 'name': "FLOAT", 'decode': decodeIEE754FloatBE },
];

function decodeModbusFilter(data, len) {
  var filterActive = (data[0] & 0x1) > 0;
  var filterId = (data[0] & 0x6) >> 1;
  var filterType = MODBUS_FILTER_TYPES[(data[0] & 0xf0) >> 4];
  var registerValid = (data[1] & 0xf);
  data = data.slice(2);
  var values = [ ];
  var i = 0;
  while (data.length >= len) {
    values.push({ 'valid': (registerValid & (1 << i)) > 0, 'value': filterType.decode(data) });
    data = data.slice(len);
    i++;
  }

  return { 'type': 'registerFilter', 'register': { 'filterId': filterId, 'filterActive': filterActive, 'filterType': filterType.name, 'values': values } };
}

function decodeModbusFilter2Byte(data) {
  return decodeModbusFilter(data, 2);
}

function decodeModbusFilter4Byte(data) {
  return decodeModbusFilter(data, 4);
}

function decodeModbusFilter8Byte(data) {
  return decodeModbusFilter(data, 8);
}

function decodeDeviceID(data) {
  var id = decodeUint32BE(data);
  return { 'type': 'deviceID', 'id': id };
}

function decodeModbusRegisterStatus(data) {
  var status = data[0];
  var filters = [];
  for (var i = 0; i < 4; i++) {
    filters.push({ 'set': (status & (1 << i)) > 0, 'valid': (status & (1 << (4 + i))) > 0 });
  }
  return { 'type': 'modbusRegisterStatus', 'filters': filters };
}

var PAYLOAD_HANDLERS = [
  { 'id': 1, 'len': 34, 'decode': decodeHistoric, 'version': 0 },
  { 'id': 1, 'len': 18, 'decode': decodeFilter },
  { 'id': 2, 'len': 19, 'decode': decodeNowInt32, 'version': 0 },
  { 'id': 2, 'len': 19, 'decode': decodeNowFloat },
  { 'id': 3, 'len': 10, 'decode': decodeServerID },
  { 'id': 4, 'len': 10, 'decode': decodeModbusFilter2Byte },
  { 'id': 5, 'len': 18, 'decode': decodeModbusFilter4Byte },
  { 'id': 6, 'len': 34, 'decode': decodeModbusFilter8Byte },
  { 'id': 7, 'len': 1, 'decode': decodeModbusRegisterStatus },
  { 'id': 8, 'len': 4, 'decode': decodeDeviceID },
];

function getHandler(data, version) {
  var id = data[0];
  for(var i = 0; i < PAYLOAD_HANDLERS.length; i++) {
    var handler = PAYLOAD_HANDLERS[i];
    if(handler.id == id && (handler['version'] == undefined || handler.version == version)) {
      return handler;
    }
  }
  return null;
}

function parsePayload(handler, data) {
  return handler.decode(data.slice(0, handler.len));
}

function parseMsgInfo(data) {
  var msgIdx = data[0];
  var msgCnt = data[1] & 0x0f;
  var msgNum = (data[1] & 0xf0) >> 4;
  return { 'msgIdx': msgIdx, 'msgCnt': msgCnt, 'msgNum': msgNum };
}

function parseApp(data) {
  var header = parseHeader(data);
  data = data.slice(2);
  var msgInfo = parseMsgInfo(data);
  data = data.slice(2);
  debug('Got ' + data.length + ' bytes of payload');
  var payloads = [ ];
  while(data.length > 0) {
    var handler = getHandler(data, header.version);
    if(!handler) {
      debug('Encountered unknown payload type ' + data[0])
      break;
    }
    data = data.slice(1);
    debug('Found payload type ' + handler.id + ' with length of ' + handler.len + ' bytes');
    payloads.push(parsePayload(handler, data));
    data = data.slice(handler.len);
  }
  var appData = { 'type': 'app', 'header': header, 'msgInfo': msgInfo, 'payloads': payloads };
  return appData;
}

function parseConfig(data) {
  var header = parseHeader(data);
  data = data.slice(2);
  var measureInterval = decodeUint16BE(data);
  return { 'type': 'config', 'header': header, 'measureIntervalMin': measureInterval };
}

function parseInfo(data) {
  var header = parseHeader(data);
  data = data.slice(2);
  var appMajorVersion = data[0];
  var appMinorVersion = data[1];
  return { 'type': 'info', 'header': header, 'appMajorVersion': appMajorVersion, 'appMinorVersion': appMinorVersion };
}

function parseRegisterDefs(data) {
  var registers = [ ];
  while(data.length >= 3) {
    var main = data[0];
    var major = data[1];
    var minor = data[2];
    registers.push({ 'main': main, 'major': major, 'minor': minor });
    data = data.slice(3);
  }
  return registers;
}

var MODBUS_READ_FUNCTION_CODES = [
  'Read Coils',
  'Read Discrete Inputs',
  'Read Holding Registers',
  'Read Input Registers',
];

function parseRegisterDefsModbus(data) {
  var registers = [ ];
  while(data.length >= 3) {
    var registerAddress = decodeUint16BE(data)
    var functionCode = MODBUS_READ_FUNCTION_CODES[data[2] & 0x3];
    var filterType = MODBUS_FILTER_TYPES[(data[2] & 0xf0) >> 4];
    registers.push({ 'registerAddress': registerAddress, 'functionCode': functionCode, 'variableType': filterType.name });
    data = data.slice(3);
  }
  return registers;
}

function parseRegisterSearch(data) {
  var header = parseHeader(data);
  data = data.slice(2);
  var msgInfo = parseMsgInfo(data);
  data = data.slice(2);
  return { 'type': 'registerSearch', 'header': header, 'msgInfo': msgInfo, 'registerDefs': parseRegisterDefs(data) };
}

function parseRegisterSet(data) {
  var header = parseHeader(data);
  data = data.slice(2);
  var activeFilters = data[0] & 0x0f;
  data = data.slice(1);
  var filters = parseRegisterDefs(data.slice(0, 12));
  for(var i = 0; i < filters.length; i++) {
    filters[i].active = ((activeFilters & (1<<i)) >> i) > 0;
  }
  return { 'type': 'registerSet', 'header': header, 'filters': filters };
}

var MODBUS_PARITIES = [
  'NONE',
  'ODD',
  'EVEN',
  'NONE SPECIAL',
];

function parseModbusSet(data) {
  var header = parseHeader(data);
  if (header.deviceType != MODBUS_KLAX) {
    error("Invalid payload, modbusSet can only be used with MODBUS Klax");
    return null;
  }
  data = data.slice(2);
  var modbusAddr = data[0];
  data = data.slice(1);
  var modbusBaud = decodeUint16BE(data);
  data = data.slice(2);
  var modbusMode = MODBUS_MODES[data[0] & 0x3];
  var modbusParity = MODBUS_PARITIES[(data[0] & 0x30) >> 4];
  data = data.slice(1);
  var modbusReadRetries = data[0] & 0xf;
  var modbusReadTimeoutMilliseconds = ((data[0] & 0xf0) >> 4) * 100;
  data = data.slice(1);
  var modbusWriteBeforeRead = (data[0] & 0x1) > 0;
  var modbusWaitBeforeReadMilliseconds = ((data[0] & 0xf0) >> 4) * 100;
  data = data.slice(1);
  var modbusWriteAddr = decodeUint16BE(data);
  data = data.slice(2);
  var modbusWriteData = decodeUint16BE(data);
  data = data.slice(2);
  var activeFilters = data[0] & 0x0f;
  data = data.slice(1);
  var filters = parseRegisterDefsModbus(data.slice(0, 12));
  for(var i = 0; i < filters.length; i++) {
    filters[i].active = ((activeFilters & (1<<i)) >> i) > 0;
  }
  return { 'type': 'modbusSet', 'header': header, 'modbus': { 'address': modbusAddr, 'baud': modbusBaud, 'mode': modbusMode,
           'parity': modbusParity, 'readRetries': modbusReadRetries, 'readTimeoutMilliseconds': modbusReadTimeoutMilliseconds,
           'writeBeforeRead': modbusWriteBeforeRead, 'waitBeforeReadMilliseconds': modbusWaitBeforeReadMilliseconds,
           'writeAddress': modbusWriteAddr, 'writeData': modbusWriteData }, 'filters': filters };
}

var DECODERS = [
  { 'port': 3,   minLen:  4, name: 'app',            'decode': parseApp },
  { 'port': 100, minLen:  4, name: 'config',         'decode': parseConfig },
  { 'port': 101, minLen:  4, name: 'info',           'decode': parseInfo },
  { 'port': 103, minLen:  4, name: 'registerSearch', 'decode': parseRegisterSearch },
  { 'port': 104, minLen: 15, name: 'registerSet',    'decode': parseRegisterSet },
  { 'port': 105, minLen: 25, name: 'modbusSet',      'decode': parseModbusSet },
];

function getDecoder(port) {
  for(var i = 0; i < DECODERS.length; i++) {
    var decoder = DECODERS[i];
    if(decoder.port == port) {
      return decoder;
    }
  }
  return null;
}

function decodeKlax(bytes, port) {
  var decoder = getDecoder(port);
  if(!decoder) {
    warning('No decoder for port ' + port + ' found');
    return { 'port': port, 'rawData': bytes };
  }
  if(bytes.length < decoder.minLen) {
    warning('Message too short for decoder "' + decoder.name + '", got ' + bytes.length + ' bytes need at least ' + decoder.minLen + ' bytes');
    return { 'port': port, 'rawData': bytes };
  }
  return decoder.decode(bytes);
}

// ===== HSLU flat output for InfluxDB =====
// Adjust to the device configuration:
// Measuring interval in minutes (default 15, the device sends every 4th interval)
var MEASURE_INTERVAL_MIN = 15;
// Tag per register filter (filter 1..4), default config: filter 1 = OBIS 1.8.0, filter 2 = OBIS 2.8.0
var FILTER_TAGS = ["import", "export", "channel3", "channel4"];
// true: return the original nested structure of the manufacturer decoder (debugging only)
var RAW_OUTPUT = false;

// Klax unit -> [field name, factor]
var UNIT_FIELDS = {
  'Wh':   ["energy_kWh_inc", 0.001],
  'varh': ["reactiveEnergy_kvarh_inc", 0.001],
  'VAh':  ["apparentEnergy_kVAh_inc", 0.001],
  'W':    ["power_W_abs", 1],
  'var':  ["reactivePower_var_abs", 1],
  'VA':   ["apparentPower_VA_abs", 1],
  'V':    ["voltage_volt_abs", 1],
  'A':    ["current_ampere_abs", 1],
  'Hz':   ["frequency_Hz_abs", 1]
};

function addValue(readings, age, filterId, unit, value) {
  var map = UNIT_FIELDS[unit];
  if (!map || typeof value !== "number" || !isFinite(value)) return;
  var key = map[0] + "@" + (FILTER_TAGS[filterId] || ("filter" + (filterId + 1)));
  if (!readings[age]) {
    readings[age] = { offset_milliseconds: -age * MEASURE_INTERVAL_MIN * 60000 };
  }
  readings[age][key] = Math.round(value * map[1] * 1000) / 1000;
}

function flatten(decoded) {
  var readings = [];
  var payloads = decoded.payloads || [];
  for (var p = 0; p < payloads.length; p++) {
    var pl = payloads[p];
    if (pl.type === "filter") {
      // values[0] = now, values[i] = now - i * measuring interval
      var reg = pl.register;
      if (!reg.filterActive) continue;
      for (var i = 0; i < reg.values.length; i++) {
        if (reg.values[i].valid) addValue(readings, i, reg.filterId, reg.unit, reg.values[i].value);
      }
    } else if (pl.type === "historic") {
      // payload version 0 (int32 values)
      for (var r = 0; r < pl.registers.length; r++) {
        var hr = pl.registers[r];
        if (!hr.dataValid) continue;
        for (var j = 0; j < hr.values.length; j++) addValue(readings, j, hr.filterId, hr.unit, hr.values[j]);
      }
    } else if (pl.type === "now") {
      // connection test: current value per filter (registers[k] = filter k+1)
      for (var k = 0; k < pl.registers.length; k++) {
        var nr = pl.registers[k];
        if (nr.filterSet && nr.filterValid) addValue(readings, 0, k, nr.unit, nr.values[0]);
      }
    }
  }
  var battery = decoded.header ? decoded.header.batteryPerc : undefined;
  if (battery !== undefined && readings.length > 0 && !readings[0]) {
    readings[0] = { offset_milliseconds: 0 };
  }
  // remove gaps (filters without valid values)
  var out = [];
  for (var a = 0; a < readings.length; a++) {
    if (readings[a]) out.push(readings[a]);
  }
  if (out.length === 0) {
    // no meter values (e.g. config/info uplink): flat object, details as text for the TTN console
    var flat = { message_type: decoded.type || "unknown", details: JSON.stringify(decoded) };
    if (battery !== undefined) flat.battery_perc_abs = battery;
    return flat;
  }
  if (battery !== undefined) out[0].battery_perc_abs = battery;
  return out;
}

// TTN v3 entry point
function decodeUplink(input) {
  WARNINGS = [];
  var data;
  try {
    data = decodeKlax(input.bytes, input.fPort);
    if (!RAW_OUTPUT) data = flatten(data);
  } catch (e) {
    return { errors: ["Decoding failed: " + e.message] };
  }
  var out = { data: data };
  if (WARNINGS.length > 0) out.warnings = WARNINGS;
  return out;
}
```

### Example payload

Example from the SML manual (fPort `3`, 4 register filters set, one message):

```
04 45 BD 11 03 0A 01 4C 47 5A 00 02 81 31 F7 01 11 0F 46 A4 10 00 46 A4 10 00 46 A4 10 00 46 A4 10 00 01 13 0F 46 A4 10 00 46 A4 10 00 46 A4 10 00 46 A4 10 00 01 15 0F 46 A4 10 00 46 A4 10 00 46 A4 10 00 46 A4 10 00 01 17 0F 46 A4 10 00 46 A4 10 00 46 A4 10 00 46 A4 10 00
```

- `04`: payload version 1, SML Klax
- `45`: connection test false, registers configured, SML mode, battery 100 %
- `BD 11`: message index 189, message 1 of 1
- `03 ...`: server ID `0a014c475a00028131f7`
- `01 ...` (4 x): register filter 1 to 4, unit Wh, 4 values each (one per measuring interval), here 21000 Wh

Decoded (shortened, the entries for 30 and 45 minutes ago follow the same pattern):

```json
[
  {
    "offset_milliseconds": 0,
    "energy_kWh_inc@import": 21,
    "energy_kWh_inc@export": 21,
    "energy_kWh_inc@channel3": 21,
    "energy_kWh_inc@channel4": 21,
    "battery_perc_abs": 100
  },
  {
    "offset_milliseconds": -900000,
    "energy_kWh_inc@import": 21,
    "energy_kWh_inc@export": 21,
    "energy_kWh_inc@channel3": 21,
    "energy_kWh_inc@channel4": 21
  }
]
```

- Only valid values are returned, inactive filters are omitted (default configuration: only `@import` and `@export`)
- With SF10 or slower the same data is split into several messages (`msgCnt` > 1), each message is decoded on its own
- A connection test uplink contains payload ID `02` (registers NOW) with only the current value per filter
