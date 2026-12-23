"""Fixtures: a pet, on a day that does not move."""

from __future__ import annotations

import pytest
from freezegun.api import FrozenDateTimeFactory
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.pet_health.const import DOMAIN


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Load custom_components/ in every test."""
    yield


@pytest.fixture(autouse=True)
def noon(freezer: FrozenDateTimeFactory) -> FrozenDateTimeFactory:
    freezer.move_to("2026-12-23T20:00:00+00:00")
    return freezer


@pytest.fixture
def entry() -> MockConfigEntry:
    data = {"name": "Oslo", "species": "dog", "ideal_min": 27, "ideal_max": 30}
    return MockConfigEntry(domain=DOMAIN, title="Oslo", data=data)
