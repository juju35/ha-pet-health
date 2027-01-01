# ha-pet-health

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-pet-health/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-pet-health/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-pet-health/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-pet-health/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-pet-health/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-pet-health/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-pet-health)](https://github.com/juju35/ha-pet-health/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-pet-health/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/custom_components/pet_health/brand/icon.png" alt="Pet Health" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-pet-health">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Home Assistant integration that keeps the **health record of your pets**: vaccines, weight, parasite treatments, visits to the vet, and what comes next. With a **Lovelace card** to read it and to write in it.

Everything stays in Home Assistant. It is a memo: it does not replace your vet, nor the official passport or booklet.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pet-health&category=integration)

| Card | Type | What it shows |
|---|---|---|
| [Pet Health](#pet-health) | `custom:pet-health-card` | Each pet with its vaccines, weight, parasites and outings at a glance, then what comes next for all of them. A tap opens the record of a pet. |
| [Pet Health mini](#pet-health-mini) | `custom:pet-health-mini-card` | Each pet with what it needs next under the banner, with a zoom to the full card. |

| Card | Mini card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/card.png" alt="Two pets and what comes next" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/mini.png" alt="Mini card" width="400"> |

## Features

- **Vaccines, parasite treatments, visits**: the last one, the next one, and a reminder before it is due
- **Your sensors**, optional: minutes outside from a tracker, visits to the litter box, next dose from a medication reminder
- Dogs, cats, rabbits, birds, horses and others; one entry per pet
- Set up from the interface, 22 languages, no account and no service

### Pet Health

- Every pet at a glance, then what comes next for all of them
- **« Done »** in one tap: written today, with the same interval as last time
- A tap opens the record of a pet, with its **weight curve** over a year, its ideal range, and a reminder to weigh it if you want one
- **Write from the card**: a weight, a visit, a vaccine, a treatment; a line written by mistake is removed there too
- Illustrated header, by day or by night with a dark theme; `prefers-reduced-motion` honoured

### Pet Health mini

- Each pet with what it needs next, under the same banner
- A button opens the full card

## Prerequisites

- Home Assistant 2025.8 or later

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pet-health&category=integration)

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-pet-health` — Type: **Integration**
3. Open **Pet Health** and click **Install**
4. Restart Home Assistant

### Manual

1. Download `pet_health.zip` from the [latest release](https://github.com/juju35/ha-pet-health/releases/latest)
2. Extract it to `/config/custom_components/pet_health/`
3. Restart Home Assistant and add the **Pet Health** integration
<!-- ha-marketplace:exclude-end -->

## Configuration

[![Add integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pet_health)

**Settings → Devices & services → Add integration → Pet Health**, once per pet. Everything can be changed later with **Configure**.

| Option | Description |
|---|---|
| Name | The only one required |
| Species, breed, date of birth, sex | Shown in the record |
| Ideal weight | From and to, in kg: the band of the curve, and the warning when the weight is out of it |
| Weigh every | Days between two reminders to weigh; empty: none |
| Activity of the day, activity goal | A sensor in minutes, and how many are enough |
| Visits to the litter box | A sensor that counts them |
| Treatment reminder | A sensor whose state is the date of the next parasite treatment: it replaces the one of the record |

### Entities

| Entity | State | Attributes |
|---|---|---|
| Weight | kg, the last one written | `pet`, `dues`, `records`: for the card, not recorded in the database |
| Next care | date | `kind`, `name` |
| Care overdue | on / off (`problem`) | |

### Actions

| Action | Description |
|---|---|
| `pet_health.log` | Writes a line: `pet` (its device), `kind` (`weight`, `visit`, `vaccine`, `parasites`), and `date`, `weight`, `name`, `note`, `next` |
| `pet_health.remove` | Removes a line by its `id` |

### Automation

```yaml
triggers:
  - trigger: time
    at: "09:00:00"
conditions:
  - "{{ states('sensor.oslo_next_care') == (now().date() + timedelta(days=7)) | string }}"
actions:
  - action: notify.notify
    data:
      message: "Oslo, in a week: {{ state_attr('sensor.oslo_next_care', 'name') }}"
```

### Card

The integration serves the card and adds it to **Settings → Dashboards → Resources** (`/pet_health/pet-health-card.js`); with dashboard resources in YAML mode it is loaded on every page instead. There is nothing to copy to `/local/community/`.

#### Card types

| Card | Type |
|---|---|
| Pet Health | `custom:pet-health-card` |
| Pet Health mini | `custom:pet-health-mini-card` |

#### Visual editor

Edit a dashboard, click **Add card** and search for **Pet Health**. Every option is there, for both cards.

#### Minimal

```yaml
type: custom:pet-health-card
```

```yaml
type: custom:pet-health-mini-card
```

#### Options reference

| Option | Card | Type | Default | Description |
|---|---|---|---|---|
| `pets` | both | list | all | The pets to show, by their device |
| `title` | both | string | `Pet Health`, translated | Title of the header |
| `illustration_theme` | both | string | `auto` | `auto` (night with a dark theme), `day` or `night` |
| `animations` | both | boolean | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |

"Both": the mini card uses the option in its opened view, and its visual editor offers it too.

### Diagnostics

To report a problem, download the diagnostics from **Settings → Devices & services → Pet Health → ⋮ → Download diagnostics** and attach them to the issue (they are cleared of what is private).

## Screenshots

Two pets and what comes next:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/card.png" alt="Two pets and what comes next" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/card-dark.png" alt="Two pets and what comes next, dark" width="400"> |

The record of a pet:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/pet.png" alt="The record of a pet" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/pet-dark.png" alt="The record of a pet, dark" width="400"> |

Writing a weight:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/add-weight.png" alt="Writing a weight" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/add-weight-dark.png" alt="Writing a weight, dark" width="400"> |

A vaccine that is overdue:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/late.png" alt="A vaccine that is overdue" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/late-dark.png" alt="A vaccine that is overdue, dark" width="400"> |

On a narrow column:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/narrow.png" alt="On a narrow column" width="280"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/narrow-dark.png" alt="On a narrow column, dark" width="280"> |

### Mini card

Mini card:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/mini.png" alt="Mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/mini-dark.png" alt="Mini card, dark" width="400"> |

### Animations

The dog of the header wags its tail when everything is up to date:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/wag.gif" alt="The dog of the header wags its tail when everything is up to date" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pet-health/main/screenshots/wag-dark.gif" alt="The dog of the header wags its tail when everything is up to date, dark" width="400"> |

With `prefers-reduced-motion`, everything stays still.

## How it works

- **What is due** comes from what you wrote: the next date of the last vaccine of each name, of the last treatment and of the last visit. Without a next date, the interval of last time is used, otherwise a year for a vaccine and 30 days for a parasite treatment: check it with what your vet wrote
- **Orange** within two weeks (one for a parasite treatment) or when the weight is out of the ideal range, **red** once the date is past
- The records are kept in `.storage`, included in the backups of Home Assistant, and deleted with the pet's entry
- The pets of the screenshots are fictional.

To debug:

```yaml
logger:
  logs:
    custom_components.pet_health: debug
```

## Development

```bash
pip install -r requirements_test.txt && pytest
node --test test/*.test.mjs
python scripts/screenshots.py   # README captures (Playwright + ffmpeg)
```

The card is one classic script, `custom_components/pet_health/frontend/pet-health-card.js`, without a build. The screenshots are rendered by the **Screenshots** workflow on each pull request and committed to its branch by the screenshots bot.

### Releasing

1. Bump the version in `custom_components/pet_health/manifest.json`, `const.py` and `PET_HEALTH_CARD_VERSION` in the card
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-pet-health/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it creates the tag and the GitHub release with the changelog sections as notes

## Translations

The integration and the card follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português | `pt` |
| Português (Brasil) | `pt-BR` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-pet-health/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
