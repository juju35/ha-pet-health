"""The integration: the record, what is due, the actions, the settings."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

import pytest
from homeassistant.config_entries import SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import device_registry as dr
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from custom_components.pet_health.const import DOMAIN
from custom_components.pet_health.diagnostics import async_get_config_entry_diagnostics


async def _setup(hass: HomeAssistant, entry: MockConfigEntry) -> str:
    """Sets a pet up; its device."""
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return dr.async_entries_for_config_entry(dr.async_get(hass), entry.entry_id)[0].id


async def _log(hass: HomeAssistant, pet: str, kind: str, **data: Any) -> None:
    await hass.services.async_call(DOMAIN, "log", {"pet": pet, "kind": kind, **data}, blocking=True)


def _dues(hass: HomeAssistant) -> list[tuple[str, str, str]]:
    dues = hass.states.get("sensor.oslo_weight").attributes["dues"]
    return [(due["kind"], due["name"], due["date"]) for due in dues]


def _state(hass: HomeAssistant, entity: str) -> str:
    return hass.states.get(entity).state


async def test_nothing_written(hass: HomeAssistant, entry) -> None:
    await _setup(hass, entry)
    assert _state(hass, "sensor.oslo_weight") == "unknown"
    assert _state(hass, "sensor.oslo_next_care") == "unknown"
    assert _state(hass, "binary_sensor.oslo_care_overdue") == "off"


async def test_weights_in_any_order(hass: HomeAssistant, entry) -> None:
    pet = await _setup(hass, entry)
    await _log(hass, pet, "weight", weight=30.6)
    await _log(hass, pet, "weight", weight=29.4, date="2026-08-15")
    assert _state(hass, "sensor.oslo_weight") == "30.6"
    records = hass.states.get("sensor.oslo_weight").attributes["records"]
    assert [(r["date"], r["value"]) for r in records] == [("2026-08-15", 29.4), ("2026-12-23", 30.6)]
    assert _dues(hass) == []


async def test_many_weights_do_not_hide_a_vaccine(hass: HomeAssistant, entry) -> None:
    pet = await _setup(hass, entry)
    await _log(hass, pet, "vaccine", name="Rabies", date="2024-01-10", next="2027-01-10")
    day = dt_util.now().date()
    entry.runtime_data.records += [
        {"id": f"w{i}", "kind": "weight", "date": (day - timedelta(days=i)).isoformat(), "value": 30.0}
        for i in range(500)
    ]
    await _log(hass, pet, "weight", weight=31)
    records = hass.states.get("sensor.oslo_weight").attributes["records"]
    assert records[0]["name"] == "Rabies"
    assert (len(records), records[-1]["value"]) == (401, 31)


async def test_next_time(hass: HomeAssistant, entry) -> None:
    pet = await _setup(hass, entry)
    # Nothing known: a year, 30 days, none for a visit.
    await _log(hass, pet, "vaccine", name="Rabies", date="2025-12-20")
    await _log(hass, pet, "parasites", date="2026-12-01")
    await _log(hass, pet, "visit", name="Check-up")
    assert _dues(hass) == [("vaccine", "Rabies", "2026-12-20"), ("parasites", "", "2026-12-31")]
    assert _state(hass, "sensor.oslo_next_care") == "2026-12-20"
    assert hass.states.get("sensor.oslo_next_care").attributes["name"] == "Rabies"
    assert _state(hass, "binary_sensor.oslo_care_overdue") == "on"
    # Another date is written, then its interval is kept.
    await _log(hass, pet, "vaccine", name="RABIES", next="2029-12-23")
    await _log(hass, pet, "parasites", name="Tablet", date="2026-12-02", next="2027-03-02")
    await _log(hass, pet, "parasites", name="Drops")
    assert _dues(hass) == [("parasites", "Drops", "2027-03-23"), ("vaccine", "RABIES", "2029-12-23")]
    assert _state(hass, "binary_sensor.oslo_care_overdue") == "off"


async def test_a_visit_replaces_the_planned_one(hass: HomeAssistant, entry) -> None:
    pet = await _setup(hass, entry)
    await _log(hass, pet, "visit", name="Ear", date="2026-10-12", next="2027-04-12", note="Come back")
    assert _dues(hass) == [("visit", "Ear", "2027-04-12")]
    await _log(hass, pet, "visit", name="Check-up")
    assert _dues(hass) == []


@pytest.mark.parametrize(
    "data",
    [
        {"kind": "weight"},
        {"kind": "vaccine", "name": "  "},
        {"kind": "visit", "date": "2026-12-24"},
        {"kind": "vaccine", "name": "Rabies", "next": "2026-12-23"},
    ],
)
async def test_refused_lines(hass: HomeAssistant, entry, data) -> None:
    pet = await _setup(hass, entry)
    with pytest.raises(ServiceValidationError):
        await _log(hass, pet, **data)
    assert entry.runtime_data.records == []


async def test_kept_removed_and_forgotten(hass: HomeAssistant, entry, hass_storage) -> None:
    pet = await _setup(hass, entry)
    await _log(hass, pet, "weight", weight=30)
    await _log(hass, pet, "weight", weight=300)
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert _state(hass, "sensor.oslo_weight") == "300.0"
    wrong = entry.runtime_data.records[1]["id"]
    await hass.services.async_call(DOMAIN, "remove", {"pet": pet, "id": wrong}, blocking=True)
    assert _state(hass, "sensor.oslo_weight") == "30.0"
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "remove", {"pet": pet, "id": wrong}, blocking=True)
    key = f"{DOMAIN}.{entry.entry_id}"
    assert len(hass_storage[key]["data"]["records"]) == 1
    await hass.config_entries.async_remove(entry.entry_id)
    assert key not in hass_storage


async def test_only_a_pet(hass: HomeAssistant, entry) -> None:
    await _setup(hass, entry)
    home = MockConfigEntry(domain="test")
    home.add_to_hass(hass)
    other = dr.async_get(hass).async_get_or_create(config_entry_id=home.entry_id, identifiers={("test", "a")})
    for device in (other.id, "nothing"):
        with pytest.raises(ServiceValidationError):
            await _log(hass, device, "visit")


async def test_two_pets_do_not_mix(hass: HomeAssistant, entry) -> None:
    await _setup(hass, entry)
    cat = await _setup(hass, MockConfigEntry(domain=DOMAIN, title="Mina", data={"name": "Mina", "species": "cat"}))
    await _log(hass, cat, "weight", weight=4.2)
    assert _state(hass, "sensor.mina_weight") == "4.2"
    assert _state(hass, "sensor.oslo_weight") == "unknown"


async def test_overdue_at_midnight(hass: HomeAssistant, entry, freezer) -> None:
    pet = await _setup(hass, entry)
    await _log(hass, pet, "visit", date="2026-12-01", next=dt_util.now().date().isoformat())
    assert _state(hass, "binary_sensor.oslo_care_overdue") == "off"
    tomorrow = dt_util.start_of_local_day().replace(second=6) + (dt_util.parse_duration("1 00:00:00"))
    freezer.move_to(tomorrow)
    async_fire_time_changed(hass, tomorrow)
    await hass.async_block_till_done()
    assert _state(hass, "binary_sensor.oslo_care_overdue") == "on"


async def test_weigh_reminder(hass: HomeAssistant) -> None:
    data = {"name": "Oslo", "species": "dog", "weigh_days": 60.0}
    pet = await _setup(hass, MockConfigEntry(domain=DOMAIN, title="Oslo", data=data))
    assert _dues(hass) == []
    await _log(hass, pet, "weight", weight=4.2, date="2026-11-19")
    assert _dues(hass) == [("weight", "", "2027-01-18")]


async def test_treatment_reminder(hass: HomeAssistant) -> None:
    data = {"name": "Oslo", "species": "dog", "treatment": "sensor.next_dose"}
    pet = await _setup(hass, MockConfigEntry(domain=DOMAIN, title="Oslo", data=data))
    await _log(hass, pet, "parasites", name="Tablet")
    assert _dues(hass) == []
    for state, day in (("2027-01-04", "2027-01-04"), ("2027-01-05T12:00:00+00:00", "2027-01-05")):
        hass.states.async_set("sensor.next_dose", state)
        await hass.async_block_till_done()
        assert _dues(hass) == [("parasites", "", day)]
    hass.states.async_set("sensor.next_dose", "unavailable")
    await hass.async_block_till_done()
    assert _dues(hass) == []


async def test_config_and_options(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    wrong = {"name": "Mina", "species": "cat", "ideal_min": 5, "ideal_max": 4}
    result = await hass.config_entries.flow.async_configure(result["flow_id"], wrong)
    assert result["errors"] == {"base": "ideal_range"}
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {**wrong, "ideal_min": 3})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Mina"
    await hass.async_block_till_done()
    entry = result["result"]
    options = await hass.config_entries.options.async_init(entry.entry_id)
    options = await hass.config_entries.options.async_configure(options["flow_id"], wrong)
    assert options["errors"] == {"base": "ideal_range"}
    # What is emptied is forgotten.
    await hass.config_entries.options.async_configure(options["flow_id"], {"name": "Minette", "species": "cat"})
    await hass.async_block_till_done()
    assert entry.title == "Minette"
    assert entry.runtime_data.settings == {"name": "Minette", "species": "cat"}


async def test_diagnostics_without_what_was_written(hass: HomeAssistant, entry) -> None:
    pet = await _setup(hass, entry)
    await _log(hass, pet, "visit", name="Private", note="Secret", next="2027-01-01")
    text = str(await async_get_config_entry_diagnostics(hass, entry))
    assert "2027-01-01" in text
    assert not any(word in text for word in ("Oslo", "Private", "Secret"))
