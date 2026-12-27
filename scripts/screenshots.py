#!/usr/bin/env python3
"""Render the README captures of the Pet Health cards (light and dark, PNG and GIF).

The card file is loaded in a bare page with a mock `hass` (neutral, made-up data) and the Home Assistant theme
variables, then captured with Playwright. Animations are frozen for the stills and stepped frame by frame for the
GIF, so a render is byte-identical from one run to the next.

    python scripts/screenshots.py            # Chromium from `playwright install chromium`
    CHROME_PATH=/usr/bin/google-chrome python scripts/screenshots.py
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import Page, sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CARD = ROOT / "custom_components" / "pet_health" / "frontend" / "pet-health-card.js"
OUT = ROOT / "screenshots"

THEMES = {
    "light": {
        "page": "#f2f2f2",
        "vars": {
            "--card-background-color": "#ffffff",
            "--primary-text-color": "#212121",
            "--secondary-text-color": "#5e5e5e",
            "--secondary-background-color": "#f3f3f3",
            "--divider-color": "rgba(0, 0, 0, 0.12)",
        },
    },
    "dark": {
        "page": "#111111",
        "vars": {
            "--card-background-color": "#1c1c1c",
            "--primary-text-color": "#e1e1e1",
            "--secondary-text-color": "#9b9b9b",
            "--secondary-background-color": "#282828",
            "--divider-color": "rgba(225, 225, 225, 0.12)",
        },
    },
}

NOW = "2026-12-23T11:00:00+00:00"


WEIGHTS = [27.8, 28.1, 28.6, 29.0, 29.3, 29.1, 28.9, 29.4, 29.8, 30.2, 30.4, 30.6]


def record(key: str, kind: str, day: str, **more) -> dict:
    return {"id": key, "kind": kind, "date": day, **more}


DOG = {
    "pet": {
        "name": "Oslo",
        "species": "dog",
        "breed": "Labrador",
        "birth": "2022-05-03",
        "sex": "male",
        "ideal_min": 27,
        "ideal_max": 30,
        "activity": "sensor.oslo_outside",
        "activity_goal": 75,
    },
    "dues": [
        {"kind": "vaccine", "name": "Rabies", "date": "2027-01-01"},
        {"kind": "parasites", "name": "Tablet", "date": "2027-01-04"},
        {"kind": "visit", "name": "Check-up", "date": "2027-04-12"},
    ],
    "records": [
        *[record(f"w{i}", "weight", f"2026-{i + 1:02}-15", value=kg) for i, kg in enumerate(WEIGHTS)],
        record("v1", "vaccine", "2026-01-01", name="Rabies", next="2027-01-01"),
        record("v2", "vaccine", "2026-03-14", name="DHPPi", next="2027-03-14"),
        record("v3", "vaccine", "2026-02-09", name="Kennel cough", next="2027-02-09"),
        record("p1", "parasites", "2026-12-05", name="Tablet", next="2027-01-04"),
        record("t1", "visit", "2026-10-12", name="Check-up", note="Ear treated, all is well", next="2027-04-12"),
    ],
}
CAT = {
    "pet": {
        "name": "Mina",
        "species": "cat",
        "breed": "European",
        "birth": "2019-06-20",
        "sex": "female",
        "ideal_min": 3.8,
        "ideal_max": 4.6,
        "litter": "sensor.mina_visits",
    },
    "dues": [
        {"kind": "weight", "name": "", "date": "2027-01-18"},
        {"kind": "parasites", "name": "Drops", "date": "2027-01-20"},
        {"kind": "vaccine", "name": "Typhus", "date": "2027-06-15"},
    ],
    "records": [
        record("w1", "weight", "2026-11-18", value=4.2),
        record("v1", "vaccine", "2026-06-15", name="Typhus", next="2027-06-15"),
        record("p1", "parasites", "2026-12-20", name="Drops", next="2027-01-20"),
    ],
}


def hass_state(scene: str, dark: bool) -> dict:
    """A mock `hass` with two pets."""
    dog = DOG
    if scene == "late":
        dog = {**DOG, "dues": [{**DOG["dues"][0], "date": "2026-12-18"}, *DOG["dues"][1:]]}
    if scene == "fine":
        dog = {
            "pet": {**DOG["pet"], "ideal_max": 32},
            "dues": [{**DOG["dues"][0], "date": "2027-03-14"}, DOG["dues"][2]],
            "records": [{**r, "next": "2027-03-14"} if r["id"] in ("v1", "p1") else r for r in DOG["records"]],
        }
    pets = {"oslo": dog, "mina": CAT}
    states = {
        "sensor.oslo_outside": {"state": "48", "attributes": {"unit_of_measurement": "min"}},
        "sensor.mina_visits": {"state": "3", "attributes": {}},
    }
    entities = {}
    for key, data in pets.items():
        weights = [r["value"] for r in data["records"] if r["kind"] == "weight"]
        states[f"sensor.{key}_weight"] = {"state": str(weights[-1]), "attributes": data}
        entities[f"sensor.{key}_weight"] = {
            "entity_id": f"sensor.{key}_weight",
            "platform": "pet_health",
            "translation_key": "weight",
            "device_id": key,
        }
    return {
        "language": "en",
        "locale": {"language": "en"},
        "config": {"time_zone": "Europe/Paris"},
        "themes": {"darkMode": dark},
        "devices": {key: {"name": data["pet"]["name"]} for key, data in pets.items()},
        "entities": entities,
        "states": states,
    }


CONFIGS: dict[str, dict] = {}
# name -> (card type, scene, width, actions)
SCENES = {
    "card": ("pet-health-card", "soon", 440, []),
    "pet": ("pet-health-card", "soon", 440, ["[data-act=open][data-arg=oslo]"]),
    "add-weight": ("pet-health-card", "soon", 440, ["[data-act=add][data-arg=weight]"]),
    "late": ("pet-health-card", "late", 440, []),
    "narrow": ("pet-health-card", "soon", 300, []),
    "mini": ("pet-health-mini-card", "soon", 440, []),
}
GIFS = {"wag": ("pet-health-mini-card", "fine", 440, [])}

FREEZE = """(t) => {
  const roots = [document];
  const walk = (node) => {
    if (!node.shadowRoot) return;
    roots.push(node.shadowRoot);
    node.shadowRoot.querySelectorAll('*').forEach(walk);
  };
  document.querySelectorAll('*').forEach(walk);
  for (const root of roots) for (const a of root.getAnimations()) { a.pause(); a.currentTime = t; }
}"""


def ha_elements() -> str:
    """Stand-ins for <ha-card> and <ha-icon>, with the icons the card names."""
    icons = json.loads((ROOT / "scripts" / "icons.json").read_text(encoding="utf-8"))
    return (
        f"const ICONS = {json.dumps(icons)};"
        """
customElements.define('ha-card', class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML =
      '<style>:host{display:block;background:var(--card-background-color);border-radius:12px;' +
      'border:1px solid var(--divider-color);color:var(--primary-text-color);overflow:hidden}</style><slot></slot>';
  }
});
customElements.define('ha-icon', class extends HTMLElement {
  static get observedAttributes() { return ["icon"]; }
  attributeChangedCallback() { if (this.isConnected) this.connectedCallback(); }
  connectedCallback() {
    const path = ICONS[this.getAttribute('icon').slice(4)] || '';
    this.attachShadow({ mode: 'open' }).innerHTML =
      '<style>:host{display:inline-flex}</style><svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);' +
      'height:var(--mdc-icon-size,24px);fill:currentColor"><path d="' + path + '"/></svg>';
  }
});"""
    )


def page_html(theme: dict, width: int) -> str:
    scripts = f"<script>{ha_elements()}</script><script>{CARD.read_text(encoding='utf-8')}</script>"
    variables = "".join(f"{k}:{v};" for k, v in theme["vars"].items())
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;background:{theme["page"]};font-family:Roboto,sans-serif}}
#frame{{display:inline-block;padding:16px;background:{theme["page"]};{variables}}}
#frame>*{{display:block;width:{width}px}}
</style></head><body><div id="frame"></div>{scripts}</body></html>"""


def mount(page: Page, kind: str, scene: str, width: int, dark: bool) -> None:
    theme = THEMES["dark" if dark else "light"]
    # A new document each time: the card's script declares names that cannot be declared twice.
    page.goto("about:blank")
    page.set_content(page_html(theme, width))
    page.evaluate(
        """([kind, hass, config]) => {
          const card = document.createElement(kind);
          card.setConfig(config);
          document.getElementById('frame').appendChild(card);
          card.hass = hass;
        }""",
        [kind, hass_state(scene, dark), CONFIGS.get(scene, {})],
    )
    page.wait_for_timeout(50)


def act(page: Page, selectors: list[str]) -> None:
    for selector in selectors:
        page.locator(f"#frame > * >> {selector}").first.click()
        page.wait_for_timeout(50)


def stills(page: Page) -> list[str]:
    written = []
    for name, (kind, scene, width, actions) in SCENES.items():
        for dark in (False, True):
            mount(page, kind, scene, width, dark)
            act(page, actions)
            page.evaluate(FREEZE, 0)
            file = OUT / f"{name}{'-dark' if dark else ''}.png"
            page.locator("#frame").screenshot(path=str(file), animations="disabled")
            written.append(file.name)
    return written


def gifs(page: Page) -> list[str]:
    written = []
    frames, period = 40, 4000  # one loop of the animation, in ms
    for name, (kind, scene, width, actions) in GIFS.items():
        for dark in (False, True):
            mount(page, kind, scene, width, dark)
            act(page, actions)
            with tempfile.TemporaryDirectory() as tmp:
                for i in range(frames):
                    page.evaluate(FREEZE, i * period / frames)
                    page.locator("#frame").screenshot(path=f"{tmp}/f{i:03d}.png")
                file = OUT / f"{name}{'-dark' if dark else ''}.gif"
                fps = frames * 1000 / period
                palette = f"{tmp}/palette.png"
                subprocess.run(
                    [
                        "ffmpeg",
                        "-loglevel",
                        "error",
                        "-y",
                        "-framerate",
                        str(fps),
                        "-i",
                        f"{tmp}/f%03d.png",
                        "-vf",
                        "palettegen=stats_mode=diff",
                        palette,
                    ],
                    check=True,
                )
                subprocess.run(
                    [
                        "ffmpeg",
                        "-loglevel",
                        "error",
                        "-y",
                        "-framerate",
                        str(fps),
                        "-i",
                        f"{tmp}/f%03d.png",
                        "-i",
                        palette,
                        "-lavfi",
                        "paletteuse=dither=none",
                        "-loop",
                        "0",
                        "-fflags",
                        "+bitexact",
                        str(file),
                    ],
                    check=True,
                )
            written.append(file.name)
    return written


def main() -> int:
    if not shutil.which("ffmpeg"):
        print("ffmpeg is required for the GIF captures", file=sys.stderr)
        return 1
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROME_PATH") or None,
            args=["--disable-partial-raster", "--font-render-hinting=none", "--disable-lcd-text"],
        )
        page = browser.new_page(device_scale_factor=2, timezone_id="Europe/Paris", locale="en-US")
        page.clock.set_fixed_time(NOW)
        written = stills(page) + gifs(page)
        browser.close()
    expected = set(written)
    for stale in OUT.iterdir():
        if stale.name not in expected:
            stale.unlink()
    print(json.dumps(sorted(written)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
