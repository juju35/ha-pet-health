"""Sensors: the last weight, with the whole record for the card, and the next care."""

from __future__ import annotations

from datetime import date
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.const import UnitOfMass
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import MAX_WEIGHTS, WEIGHT
from .entity import PetEntity
from .pet import PetConfigEntry


async def async_setup_entry(
    hass: HomeAssistant, entry: PetConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([WeightSensor(entry.runtime_data, "weight"), NextDueSensor(entry.runtime_data, "next_due")])


class WeightSensor(PetEntity, SensorEntity):
    """The last weight; the record, for the card, is not recorded in the database."""

    _attr_device_class = SensorDeviceClass.WEIGHT
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_native_unit_of_measurement = UnitOfMass.KILOGRAMS
    _unrecorded_attributes = frozenset({"pet", "dues", "records"})

    @property
    def native_value(self) -> float | None:
        weights = self.pet.of(WEIGHT)
        return weights[-1]["value"] if weights else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        # Many weights never push a vaccine out of the record.
        others = [record for record in self.pet.records if record["kind"] != WEIGHT]
        records = sorted([*others, *self.pet.of(WEIGHT)[-MAX_WEIGHTS:]], key=lambda record: record["date"])
        return {"pet": self.pet.settings, "dues": self.pet.dues(), "records": records}


class NextDueSensor(PetEntity, SensorEntity):
    """The day of the next care."""

    _attr_device_class = SensorDeviceClass.DATE

    @property
    def native_value(self) -> date | None:
        dues = self.pet.dues()
        return date.fromisoformat(dues[0]["date"]) if dues else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        dues = self.pet.dues()
        return {"kind": dues[0]["kind"], "name": dues[0]["name"]} if dues else {}
