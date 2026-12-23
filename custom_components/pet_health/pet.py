"""The health record of a pet: its lines, kept on the disk, and what is due."""

from __future__ import annotations

from collections.abc import Callable
from datetime import date, timedelta
from typing import Any
from uuid import uuid4

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import CONF_TREATMENT, CONF_WEIGH_DAYS, DOMAIN, KINDS, PARASITES, USUAL_DAYS, VACCINE, WEIGHT

type PetConfigEntry = ConfigEntry[Pet]
type Record = dict[str, Any]


def store(hass: HomeAssistant, entry: ConfigEntry) -> Store[dict[str, list[Record]]]:
    """Where the record of a pet is kept."""
    return Store(hass, 1, f"{DOMAIN}.{entry.entry_id}")


class Pet:
    """A pet and its record."""

    def __init__(self, hass: HomeAssistant, entry: PetConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.settings: dict[str, Any] = dict(entry.options or entry.data)
        self.records: list[Record] = []
        self._store = store(hass, entry)
        self._listeners: list[Callable[[], None]] = []

    async def async_load(self) -> None:
        """Reads the record, and follows the day and the treatment reminder."""
        self.records = (await self._store.async_load() or {}).get("records", [])
        self.entry.async_on_unload(async_track_time_change(self.hass, self._changed, hour=0, minute=0, second=5))
        if treatment := self.settings.get(CONF_TREATMENT):
            self.entry.async_on_unload(async_track_state_change_event(self.hass, treatment, self._changed))

    @callback
    def async_listen(self, listener: Callable[[], None]) -> Callable[[], None]:
        """Calls `listener` at each change; returns how to stop."""
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)

    @callback
    def _changed(self, _event: object = None) -> None:
        for listener in list(self._listeners):
            listener()

    def of(self, kind: str) -> list[Record]:
        """The lines of a kind, the oldest first."""
        return sorted((record for record in self.records if record["kind"] == kind), key=lambda record: record["date"])

    async def async_log(
        self, kind: str, day: date, weight: float | None, name: str, note: str, following: date | None
    ) -> None:
        """Writes a line."""
        if kind == WEIGHT and not weight:
            raise ServiceValidationError("A weight needs its number of kilograms")
        if kind == VACCINE and not name:
            raise ServiceValidationError("A vaccine needs its name")
        if day > dt_util.now().date():
            raise ServiceValidationError("The date is in the future")
        if following and following <= day:
            raise ServiceValidationError("The next time has to come after the date")
        record: Record = {"id": uuid4().hex[:8], "kind": kind, "date": day.isoformat()}
        if kind == WEIGHT:
            record["value"] = weight
        else:
            record["name"] = name
            if following is None and kind in USUAL_DAYS:
                following = day + self._interval(kind, name)
            if following:
                record["next"] = following.isoformat()
        if note:
            record["note"] = note
        self.records.append(record)
        await self._async_save()

    def _interval(self, kind: str, name: str) -> timedelta:
        """The time between the last one and its next one, or the usual one."""
        for record in reversed(self.of(kind)):
            same = kind == PARASITES or record["name"].casefold() == name.casefold()
            if same and record.get("next"):
                return date.fromisoformat(record["next"]) - date.fromisoformat(record["date"])
        return timedelta(days=USUAL_DAYS[kind])

    async def async_remove(self, record_id: str) -> None:
        """Removes a line."""
        kept = [record for record in self.records if record["id"] != record_id]
        if len(kept) == len(self.records):
            raise ServiceValidationError(f"No line {record_id} in this health record")
        self.records = kept
        await self._async_save()

    async def _async_save(self) -> None:
        await self._store.async_save({"records": self.records})
        self._changed()

    def _treatment_day(self) -> str | None:
        """The day given by the treatment reminder, in the time zone of the home."""
        state = self.hass.states.get(self.settings[CONF_TREATMENT])
        if state is None:
            return None
        if when := dt_util.parse_datetime(state.state):
            return dt_util.as_local(when).date().isoformat()
        day = dt_util.parse_date(state.state)
        return day.isoformat() if day else None

    def dues(self) -> list[dict[str, str]]:
        """What comes next, the soonest first: what is overdue stays there until it is done."""
        # The last line of each vaccine, of the treatments, of the visits.
        latest: dict[tuple[str, str], Record] = {}
        for kind in KINDS:
            for record in self.of(kind):
                latest[(kind, record["name"].casefold() if kind == VACCINE else "")] = record
        found = []
        for (kind, _), record in latest.items():
            following, name = record.get("next"), record.get("name", "")
            if kind == PARASITES and self.settings.get(CONF_TREATMENT):
                continue
            if kind == WEIGHT and (days := self.settings.get(CONF_WEIGH_DAYS)):
                following = (date.fromisoformat(record["date"]) + timedelta(days=int(days))).isoformat()
            if following:
                found.append({"kind": kind, "name": name, "date": following})
        if self.settings.get(CONF_TREATMENT) and (day := self._treatment_day()):
            found.append({"kind": PARASITES, "name": "", "date": day})
        return sorted(found, key=lambda due: due["date"])
