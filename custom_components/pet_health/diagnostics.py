"""Diagnostics: the settings and the record, without what the owner wrote."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from .pet import PetConfigEntry

TO_REDACT = {"name", "note", "breed", "birth"}


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: PetConfigEntry) -> dict[str, Any]:
    """Return diagnostics for a config entry."""
    pet = entry.runtime_data
    found = {"settings": pet.settings, "dues": pet.dues(), "records": pet.records}
    return async_redact_data(found, TO_REDACT)
