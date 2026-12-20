# RGB Light Controller

Control one light or a roomful of lights and switches in one [Home Assistant](https://www.home-assistant.io/) dashboard card. Tap a tile to open its controls, then tap it again to collapse them. The power button in the panel controls only the selected device.

[![GitHub Release][releases-shield]][releases]
[![License][license-shield]](LICENSE)
![Project Maintenance][maintenance-shield]
[![HACS][hacs-shield]][hacs]

[Install](#installation) · [Set up four lights](#one-card-for-several-lights) · [Choose a layout](#tile-layouts) · [Troubleshooting](#availability-and-errors) · [Инструкция на русском](README.ru.md)

<p align="center">
  <img src="images/full-lamp-set.png" alt="RGB Light Controller card" width="400" />
</p>

## Features

**Color control**
- HS color wheel for precise color picking
- 8 preset color dots (red, orange, yellow, green, cyan, blue, purple, pink)
- Toggle between preset dots and color wheel views
- Saturation slider

**White / color temperature**
- Color temperature slider labelled in Kelvin
- Configurable min/max Kelvin range
- White channel and warm white channel sliders (RGBW / RGBWW)
- Fixed white mode option

<p align="center">
  <img src="images/rgb-mode-colour-picker.png" alt="Color wheel mode" width="300" />
  <img src="images/rgb-mode-fixed-colours.png" alt="Preset colors mode" width="300" />
</p>

**RGB / White mode switching**
- One-tap toggle between RGB and White modes
- Restores the last color and temperature seen by the open card. Each lamp keeps its own brightness when changing modes.
- For the `ha_ledvance_lights` integration the card sends white temperature before brightness to avoid a return to RGB. If platform metadata is unavailable, list those lights under `ledvance_entities` in YAML. Device rounding may affect the reported level by one step.

**Sliders & effects**
- Brightness, speed, and intensity sliders with optional percentage labels
- Effects list from custom entries, an `input_select` entity, or the light's built-in effects

**Layout & UI**
- Adjustable grid with live brightness, color, temperature, effect and availability
- One shared panel with independent mode and palette settings for each light
- Visual editor for adding, naming and reordering devices
- Full-width sliders option
- Customizable header, icons, and per-slider visibility
- Child card mode (nested inside other cards)
- English and Russian labels, with colors inherited from the dashboard theme

## Installation

1. In HACS, search for **RGB Light Controller**. If it is missing, open **⋮ → [Custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/)**, enter `https://github.com/Antonio112009/rgb-light-control`, choose **Dashboard** and select **Add**.
2. Open the card in HACS, select **Download** and reload your browser. For an existing installation, install the update and reload the dashboard.
3. Edit your dashboard and choose **Add card → RGB Light Controller**. Select your first light in the editor. To paste a YAML example, choose **Manual** and replace the example IDs with your own.

<details>
<summary>Manual installation without HACS</summary>

Download [rgb-light-controller.js from the latest release](https://github.com/Antonio112009/rgb-light-control/releases/latest/download/rgb-light-controller.js) into the `www` folder next to `configuration.yaml`. Restart Home Assistant if you just created that folder. Under **Settings → Dashboards → ⋮ → Resources**, register `/local/rgb-light-controller.js` as a **JavaScript module**. Reload the page. See [Home Assistant's resource guide](https://contributors.home-assistant.io/frontend/custom-ui/resources/) for YAML-managed dashboards.

</details>

## Quick start

```yaml
type: custom:rgb-light-controller
entity: light.living_room
```

### One card for several lights

Use **Add a light or switch** for each additional device. Edit the name above an entity ID to give it a label just for this card. The arrows change the order. For a room with four corner lights, choose **Layout → Compact**, two columns and **Show names**. Keep **Power on tiles** hidden to open the controls with a tap.

<p align="center">
  <img src="images/compact.png" alt="Four compact light tiles with one power button in the header" width="400" />
</p>

```yaml
type: custom:rgb-light-controller
header: Living room
entities:
  - entity: light.light_front_left
    name: Front left
  - entity: light.light_front_right
    name: Front right
  - light.light_rear_left
  - light.light_rear_right
columns: 2
header_power: icon
tile_power: hidden
tile_layout: compact
expanded: false
persist_features: true
show_slider_percent: true
full_width_sliders: true
```

**All lights** opens shared controls when the card shows at least two light entities. Opening the panel leaves the lights unchanged. Tap a tile to return to individual control.

- Tap **White** to restore each lamp's previous temperature. Tap **Colors** or **Wheel** to restore its hue and saturation. Mode switches apply immediately to compatible lamps that are already on. Moving between the two RGB views keeps the color.
- Power buttons leave color, temperature and brightness to Home Assistant and the device. Each open card follows live lamp reports. Only explicit mode switches use the last RGB or white value seen by that card. Reloading clears this temporary context. With no previous RGB reading, the first switch to RGB uses red.

- Setting a slider, swatch or wheel position applies it to every compatible light, **including lights that are off**. Those lights turn on. Switches, missing devices and unavailable lights receive no adjustments.
- A range such as `38–75%` shows different levels across the lights. A count such as `2/4` tells you how many lamps support that control and are available.
- Choose a preset or use the wheel to match colors. Adjusting only saturation keeps each lamp's hue. The temperature slider uses the shared Kelvin range when possible and respects each device's limits.

### Tile layouts

| Layout | On the tile | YAML value |
| --- | --- | --- |
| Standard | A large icon above the name and status | `standard` |
| Compact | A smaller icon beside the name and status when space allows | `compact` |
| Bulbs | A colored bulb, with the status in the panel | `icons` |

For four bulbs in one row, set these options in the example above. Toggle **Show names** in any layout. Tapping a bulb always identifies the selected device in the panel.

```yaml
tile_layout: icons
columns: 4
show_names: false
```

<p align="center">
  <img src="images/icons.png" alt="Four bulbs in one row with names hidden" width="400" />
</p>

### Availability and errors

An unlit bulb means **Off**, a crossed-out bulb means **Unavailable**, and a question mark means **Unknown**. Tap a warning icon in a grid to see the name, status and entity ID. Group commands skip unavailable and unknown devices. Controls return when Home Assistant reports a usable state.

If Home Assistant rejects a command, the card displays **Command failed** with the target names and any message it receives. Dismiss the message or repeat the action after checking the device. A successful retry clears the warning. For a local test, use the [device simulator](#development).

### Power controls

By default, the top-right power button turns off every light and switch that is on. Once all are off, it turns them on together. **Layout** lets you hide this button or replace it with a labeled button or switch. **All lights** opens shared adjustments without sending a power command.

#### Control a separate relay

Under **Layout → Power button controls**, choose the entity that supplies power to the lamps. Pick **Switch** for **Group power** to see the relay state. To use YAML, change the header settings of the multi-light example and substitute your relay ID.

```yaml
header_power: switch
header_power_entity: switch.studio_power
```

![Independent relay switch beside All lights](images/relay.png)

The header follows the relay even when every bulb is offline. The relay does not need a tile. Individual controls and **All lights** still address the listed devices. If the relay itself becomes unavailable, its button is disabled. Select **Devices on this card** or remove `header_power_entity` to restore the default.

#### Shortcuts on tiles

Tiles open the individual panel without changing power. For quick access, choose an icon or switch under **Layout → Power on tiles**. Under **Advanced → Power on individual tiles**, you can override that choice for each device in an explicit list. This example gives just the reading lamp a shortcut.

```yaml
type: custom:rgb-light-controller
header_power: icon
tile_power: hidden
entities:
  - entity: light.reading_lamp
    tile_power: switch
  - light.ceiling
```

For an existing Home Assistant group, set `entity` to the group ID. The card expands its members automatically. Set `consolidate_entities: true` to control the group as one device. An explicit `entities` list keeps the targets in the order you specify, including any groups.

## Configuration examples

**Custom effects list**

```yaml
type: custom:rgb-light-controller
entity: light.downstairs
effects_list:
  - effect1
  - effect2
```

**Effects from an input_select**

```yaml
type: custom:rgb-light-controller
entity: light.downstairs
effects_list: input_select.custom_effect_list
```

**Compact grouped card**

```yaml
type: custom:rgb-light-controller
entity: light.downstairs
tile_layout: compact
consolidate_entities: true
```

**Full-width sliders with percentages**

```yaml
type: custom:rgb-light-controller
entity: light.strip
full_width_sliders: true
show_slider_percent: true
```

## Studio controls

Add these options to a multi-light card to open **All lights** on load. You can still select one tile, adjust it independently and return to the group. Opening the card sends no light commands.

```yaml
expanded: all
quick_presets: true
show_power_history: true
service_debounce_ms: 80
```

**Warm** (2700 K), **Studio** (4000 K), **Daylight** (5600 K) and **Dusk** (violet) leave brightness unchanged. Each preset uses compatible lights and can turn them on. The temperature respects individual limits. A count indicates partial availability.

With a separate `header_power_entity` configured, the open group panel can show the relay's recent sessions and reported on-time over the last 24 hours while all lights are unavailable. Tap the timeline to see the relay in Home Assistant. [History](https://contributors.home-assistant.io/core/internals/rest-api/#history-and-logbook) is optional. The card only requests the configured entity and can still show live power without recorded events.

The wheel and sliders preview changes locally while you drag. After release, the card keeps the new value until each lamp reports it. A failed command restores the reported state immediately. A missing confirmation expires after 2.5 seconds plus any configured transition.

## Options

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | string | **required** | `custom:rgb-light-controller` |
| `entity` | string | one of `entity` or `entities` | Light, switch or group entity ID |
| `entities` | list | one of `entity` or `entities` | IDs or objects with `entity`, optional `name` and optional `tile_power` |
| `header_power` | string | `icon` for several devices, `switch` for one | Header control style. Choose `icon`, `label`, `switch` or `hidden`. A standalone light with hidden header power keeps its power button in the expanded panel |
| `header_power_entity` | string | Devices on this card | Direct the header control to one `switch`, `light`, `input_boolean` or `group`. The switch follows that entity's state |
| `tile_power` | string | `hidden` | Optional power shortcuts in a multi-device grid. Choose `hidden`, `icon` or `switch` |
| `tile_layout` | string | `standard` | Choose `standard`, `compact` or `icons` |
| `show_names` | boolean | On except in `icons` | Show device names on the tiles. Hidden names remain available in the panel and to screen readers |
| `columns` | number | `2` | 1 to 4 columns, limited by device count. Cards at most 248 px wide use fewer columns to keep targets tappable |
| `expanded` | boolean or `all` | auto | `true` opens the first device, `false` shows tiles only, `all` opens group controls for two or more lights. Defaults to open for one device and closed for multiple devices |
| `quick_presets` | boolean | `false` | Show one-tap white and color presets in the group panel |
| `show_power_history` | boolean | `false` | Show 24-hour header power history in the open group panel when every lamp is unavailable. Requires `header_power_entity` |
| `header` | string | entity name or Lights | Custom card title |
| `hide_header` | boolean | `false` | Hide the header and its power control. A single light keeps its controls open |
| `show_header_icon` | boolean | `false` | Show an icon in single mode and use custom device icons on tiles |
| `child_card` | boolean | `false` | Remove padding for nesting inside another card |
| `shorten_cards` | boolean | `false` | Legacy compact layout option. An explicit `tile_layout` takes precedence |
| `consolidate_entities` | boolean | `false` | Merge a group entity into one card |
| `persist_features` | boolean | `false` | Always show controls even when the light is off |
| `force_features` | boolean | `false` | Force-show all available controls |
| `brightness` | boolean | `true` | Show brightness slider |
| `color_temp` | boolean | `true` | Show color temperature slider (Kelvin) |
| `white_value` | boolean | `true` | Show white channel slider |
| `warm_white_value` | boolean | `true` | Show warm white channel slider |
| `color_picker` | boolean | `true` | Enable the color wheel alongside the preset colors |
| `effects_list` | list/string/bool | `false` | Custom effects list, `input_select` entity, or `true` for built-in |
| `speed` | boolean | `true` | Show speed slider |
| `intensity` | boolean | `true` | Show intensity slider |
| `fixed_white` | boolean | `false` | White mode shows only brightness (no color temp) |
| `full_width_sliders` | boolean | `false` | Sliders span the full card width |
| `show_slider_percent` | boolean | `false` | Show percentage labels next to sliders |
| `min_color_temp_kelvin` | number | auto | Override minimum Kelvin for color temp slider |
| `max_color_temp_kelvin` | number | auto | Override maximum Kelvin for color temp slider |
| `transition` | number | `0` | Transition duration in seconds |
| `service_debounce_ms` | number | `80` | Delay for repeated slider and color changes. Set to `0` to send on release. Power and effect commands are immediate |
| `brightness_icon` | string | `weather-sunny` | Brightness slider icon |
| `white_icon` | string | `file-word-box` | White channel slider icon |
| `warm_white_icon` | string | `weather-sunset` | Warm white channel slider icon |
| `temperature_icon` | string | `thermometer` | Color temperature slider icon |
| `speed_icon` | string | `speedometer` | Speed slider icon |
| `intensity_icon` | string | `transit-connection-horizontal` | Intensity slider icon |

## Development

```bash
npm install
npm run start
```

The local preview uses simulated devices. Expand **Card YAML** to copy the configuration. Append `?compact` or `?icons` to the preview URL to try the two smaller layouts. Use `?relay` to try a separate header switch.

- In **Device simulator**, choose a device and set **State** to **Unavailable** or **Unknown**. Set it back to **On** or **Off** to restore controls. Try `?compact&offline` or `?icons&unknown` to start with a warning.
- Set **Next command** to **Fail** on an available device, then adjust its brightness or power. The simulator rejects that command once. Try `?compact&error` to start with the first lamp ready for this test.

<p align="center">
  <img src="images/dev-preview.png" alt="Development preview" width="700" />
</p>

Run the configuration tests, lint checks and production build with

```bash
node --test
npm run lint
npm run build
```

The bundled output is written to `dist/rgb-light-controller.js`.

---

Enjoy the card? Help me out for a couple of :beers: or a :coffee:!

[![coffee](https://www.buymeacoffee.com/assets/img/custom_images/black_img.png)](https://www.buymeacoffee.com/JMISm06AD)

[releases-shield]: https://img.shields.io/github/release/Antonio112009/rgb-light-control.svg?style=for-the-badge
[releases]: https://github.com/Antonio112009/rgb-light-control/releases
[license-shield]: https://img.shields.io/github/license/Antonio112009/rgb-light-control.svg?style=for-the-badge
[maintenance-shield]: https://img.shields.io/badge/maintainer-%40Antonio112009-blue.svg?style=for-the-badge
[hacs-shield]: https://img.shields.io/badge/HACS-Default-orange.svg?style=for-the-badge
[hacs]: https://github.com/hacs/integration
