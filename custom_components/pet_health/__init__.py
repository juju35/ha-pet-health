"""The health record of the pets of the home: vaccines, weight, parasite treatments, visits to the vet."""

from __future__ import annotations

import voluptuous as vol
from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import Platform
from homeassistant.core import CoreState, HomeAssistant, ServiceCall
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.typing import ConfigType
from homeassistant.util import dt as dt_util

from .const import DOMAIN, KINDS
from .frontend import async_register_resource, async_remove_resource, async_setup_frontend
from .pet import Pet, PetConfigEntry, store

PLATFORMS: list[Platform] = [Platform.BINARY_SENSOR, Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
TEXT = vol.All(cv.string, vol.Strip)
LOG_SCHEMA = vol.Schema(
    {
        vol.Required("pet"): cv.string,
        vol.Required("kind"): vol.In(KINDS),
        vol.Optional("date"): cv.date,
        vol.Optional("weight"): vol.All(vol.Coerce(float), vol.Range(min=0.01, max=2000)),
        vol.Optional("name", default=""): TEXT,
        vol.Optional("note", default=""): TEXT,
        vol.Optional("next"): cv.date,
    }
)
REMOVE_SCHEMA = vol.Schema({vol.Required("pet"): cv.string, vol.Required("id"): cv.string})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Serve the card, load it on every dashboard and register the actions."""
    await async_setup_frontend(hass)

    def _pet(call: ServiceCall) -> Pet:
        device = dr.async_get(hass).async_get(call.data["pet"])
        for entry_id in device.config_entries if device else ():
            entry = hass.config_entries.async_get_entry(entry_id)
            if entry and entry.domain == DOMAIN and entry.state is ConfigEntryState.LOADED:
                return entry.runtime_data
        raise ServiceValidationError("This device is not a pet")

    async def _log(call: ServiceCall) -> None:
        data = call.data
        day = data.get("date") or dt_util.now().date()
        await _pet(call).async_log(data["kind"], day, data.get("weight"), data["name"], data["note"], data.get("next"))

    async def _remove(call: ServiceCall) -> None:
        await _pet(call).async_remove(call.data["id"])

    hass.services.async_register(DOMAIN, "log", _log, LOG_SCHEMA)
    hass.services.async_register(DOMAIN, "remove", _remove, REMOVE_SCHEMA)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: PetConfigEntry) -> bool:
    """Set up a pet."""
    if hass.state is CoreState.running:
        # async_setup runs once per start: when the last entry was removed (which drops the card resource) and one is
        # added again, the resource has to come back without a restart.
        await async_register_resource(hass)
    pet = Pet(hass, entry)
    await pet.async_load()
    entry.runtime_data = pet
    entry.async_on_unload(entry.add_update_listener(_options_updated))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def _options_updated(hass: HomeAssistant, entry: PetConfigEntry) -> None:
    hass.config_entries.async_schedule_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: PetConfigEntry) -> bool:
    """Unload a pet."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(hass: HomeAssistant, entry: PetConfigEntry) -> None:
    """Forget the record of the pet, and drop the card resource with the last one."""
    await store(hass, entry).async_remove()
    if not [other for other in hass.config_entries.async_entries(DOMAIN) if other.entry_id != entry.entry_id]:
        await async_remove_resource(hass)
