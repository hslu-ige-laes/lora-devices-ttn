<img src="https://hslu-ige-laes.github.io/lora-devices-ttn/docs/ttn-logo.svg" width="128" align="right" class="inline"/>

# LoRa Devices for TTN

> **See [https://hslu-ige-laes.github.io/lora-devices-ttn/](https://hslu-ige-laes.github.io/lora-devices-ttn/) for documentation**

- This documentation gives an overview of different LoRaWAN devices
- It includes
  - an overview of the most important specifications of the devices
  - important documents
  - ordering information
  - step by step integration into [The Things Network](https://www.thethingsnetwork.org/) version 3
  - payload codes
  - device configurations

<hr>

## Editing the website

The site is built with [Zensical](https://zensical.org/) and published to GitHub Pages by
`.github/workflows/docs.yml` on every push to `master`.

| What | Where |
|---|---|
| Pages, images, PDFs | `content/` (URLs stay as before, e.g. `content/docs/sensors/x.md` → `/docs/sensors/x/`) |
| Navigation, theme, extensions | `zensical.toml` |
| Device catalog (Sensors page) | `includes/device-catalog.html` (category cards on the home page: `content/index.md`) |
| Hero of the home page, footer | `overrides/` |
| Styles / catalog filter | `content/assets/stylesheets/extra.css`, `content/assets/javascripts/catalog.js` |

**Add a new device**

1. Create `content/docs/sensors/<vendor-model>.md` (copy an existing page; the product photo goes into the `page-intro__media` block).
2. Add the file to `nav` in `zensical.toml` (alphabetical).
3. Copy one `<a class="device-card">` block in `includes/device-catalog.html` and adapt link, image, text and `data-category`.

**Local preview**

```powershell
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\zensical serve      # http://localhost:8000/lora-devices-ttn/
```

Markdown notes: nested lists need **4 spaces** indentation, and a list needs a blank line before it.

<hr>

**Disclaimer**<br>
- This is an independent collection of devices that have already been used or tested by our institute for research projects.
- This website is not endorsed or sponsored by any manufacturer or supplier.
- All products listed were obtained and paid for through freely available channels at the normal price.
- The products were chosen either for their low price, quality, design or their functionalities.
- There are no affiliate links implemented on this website.
- Neither the Lucerne University of Applied Sciences and Arts, nor the Institute IGE nor any of its employees profit from the purchase of any of the listed products.
- The authors disclaim any liability or responsibility in connection with the published information.

&copy; Lucerne University of Sciences and Arts, [Institute of Building Technology and Energy](https://www.hslu.ch/laes)