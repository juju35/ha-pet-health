"""Config flow and options: who the pet is, and the sensors that follow it."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.const import CONF_NAME
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    DateSelector,
    EntitySelector,
    EntitySelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    TextSelector,
)

from .const import (
    CONF_ACTIVITY,
    CONF_ACTIVITY_GOAL,
    CONF_BIRTH,
    CONF_BREED,
    CONF_IDEAL_MAX,
    CONF_IDEAL_MIN,
    CONF_LITTER,
    CONF_SEX,
    CONF_SPECIES,
    CONF_TREATMENT,
    CONF_WEIGH_DAYS,
    DOMAIN,
    SEXES,
    SPECIES,
)


def _number(high: float, step: float, unit: str) -> NumberSelector:
    config = NumberSelectorConfig(min=0, max=high, step=step, unit_of_measurement=unit, mode=NumberSelectorMode.BOX)
    return NumberSelector(config)


def _choice(options: tuple[str, ...], key: str) -> SelectSelector:
    return SelectSelector(SelectSelectorConfig(options=list(options), translation_key=key))


SENSOR = EntitySelector(EntitySelectorConfig(domain=["sensor", "input_number", "counter"]))
SCHEMA = vol.Schema(
    {
        vol.Required(CONF_NAME): TextSelector(),
        vol.Required(CONF_SPECIES, default="dog"): _choice(SPECIES, "species"),
        vol.Optional(CONF_BREED): TextSelector(),
        vol.Optional(CONF_BIRTH): DateSelector(),
        vol.Optional(CONF_SEX): _choice(SEXES, "sex"),
        vol.Optional(CONF_IDEAL_MIN): _number(2000, 0.01, "kg"),
        vol.Optional(CONF_IDEAL_MAX): _number(2000, 0.01, "kg"),
        vol.Optional(CONF_WEIGH_DAYS): _number(365, 1, "d"),
        vol.Optional(CONF_ACTIVITY): SENSOR,
        vol.Optional(CONF_ACTIVITY_GOAL): _number(1440, 1, "min"),
        vol.Optional(CONF_LITTER): SENSOR,
        vol.Optional(CONF_TREATMENT): EntitySelector(EntitySelectorConfig(domain=["sensor", "input_datetime"])),
    }
)


def _errors(settings: dict[str, Any]) -> dict[str, str]:
    low, high = settings.get(CONF_IDEAL_MIN), settings.get(CONF_IDEAL_MAX)
    return {"base": "ideal_range"} if low and high and low > high else {}


class PetHealthConfigFlow(ConfigFlow, domain=DOMAIN):
    """One entry per pet."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors = _errors(user_input or {})
        if user_input is not None and not errors:
            return self.async_create_entry(title=user_input[CONF_NAME], data=user_input)
        schema = self.add_suggested_values_to_schema(SCHEMA, user_input)
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return PetHealthOptionsFlow()


class PetHealthOptionsFlow(OptionsFlow):
    """The same choices; what is emptied is forgotten."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors = _errors(user_input or {})
        entry = self.config_entry
        if user_input is not None and not errors:
            self.hass.config_entries.async_update_entry(entry, title=user_input[CONF_NAME])
            return self.async_create_entry(data=user_input)
        schema = self.add_suggested_values_to_schema(SCHEMA, user_input or entry.options or entry.data)
        return self.async_show_form(step_id="init", data_schema=schema, errors=errors)
