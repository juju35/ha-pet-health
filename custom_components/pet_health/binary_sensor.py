"""Binary sensor: whether something is overdue."""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from .entity import PetEntity
from .pet import PetConfigEntry


async def async_setup_entry(
    hass: HomeAssistant, entry: PetConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([OverdueSensor(entry.runtime_data, "overdue")])


class OverdueSensor(PetEntity, BinarySensorEntity):
    """On from the day after the one that was planned."""

    _attr_device_class = BinarySensorDeviceClass.PROBLEM

    @property
    def is_on(self) -> bool:
        dues = self.pet.dues()
        return bool(dues) and dues[0]["date"] < dt_util.now().date().isoformat()
