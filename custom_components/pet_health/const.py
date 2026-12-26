"""Constants for the Pet Health integration."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "pet_health"
VERSION: Final = "1.0.1"

# The Lovelace card served by the integration.
CARD_URL: Final = f"/{DOMAIN}/pet-health-card.js"
CARD_FILE: Final = "pet-health-card.js"

CONF_SPECIES: Final = "species"
CONF_BREED: Final = "breed"
CONF_BIRTH: Final = "birth"
CONF_SEX: Final = "sex"
CONF_IDEAL_MIN: Final = "ideal_min"
CONF_IDEAL_MAX: Final = "ideal_max"
CONF_WEIGH_DAYS: Final = "weigh_days"
CONF_ACTIVITY: Final = "activity"
CONF_ACTIVITY_GOAL: Final = "activity_goal"
CONF_LITTER: Final = "litter"
CONF_TREATMENT: Final = "treatment"

SPECIES: Final = ("dog", "cat", "rabbit", "bird", "horse", "other")
SEXES: Final = ("male", "female")

WEIGHT: Final = "weight"
VISIT: Final = "visit"
VACCINE: Final = "vaccine"
PARASITES: Final = "parasites"
KINDS: Final = (WEIGHT, VISIT, VACCINE, PARASITES)

# Days until the next time when nothing says it; a visit has none.
USUAL_DAYS: Final = {VACCINE: 365, PARASITES: 30}
# Weights given to the card, the latest ones: more than one a day over the year of its curve.
MAX_WEIGHTS: Final = 400
