# Pet Health Integration — Agent Context

## Purpose
Keeps the health record of the pets of the home, and ships its own Lovelace cards.

## Architecture

```
custom_components/pet_health/
├── __init__.py       # The health record of the pets of the home: vaccines, weight, parasite treatments, visits to the vet
├── binary_sensor.py  # Binary sensor: whether something is overdue
├── config_flow.py    # Config flow and options: who the pet is, and the sensors that follow it
├── const.py          # Constants for the Pet Health integration
├── diagnostics.py    # Diagnostics: the settings and the record, without what the owner wrote
├── entity.py         # Base entity: one device per pet
├── frontend.py       # Serve the Pet Health card and load it on every dashboard
├── pet.py            # The health record of a pet: its lines, kept on the disk, and what is due
├── sensor.py         # Sensors: the last weight, with the whole record for the card, and the next care
├── icons.json / strings.json / translations/*.json / brand/
└── frontend/pet-health-card.js   # Vanilla JS cards, one classic script, no build
```

## Rules
- Never invent a medical schedule: the next date is the user's, or the interval of last time, or the default documented in the README.
- A line is known by its `id`; removing one needs a second tap in the card.
- Texts written by the user go to the card escaped.
- The card finds the entities by `translation_key` in the entity registry: a renamed key breaks it.
- The data and its traps are in « Data sources » of the repository's `CLAUDE.md`.

## Release
The version is in `manifest.json`, `const.py` and the card; see `CLAUDE.md`.
