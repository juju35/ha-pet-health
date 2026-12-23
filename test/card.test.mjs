// Card tests: the card file runs in a VM with minimal DOM stand-ins, then its rendered HTML is checked.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url);
const SOURCE = readFileSync(new URL('custom_components/pet_health/frontend/pet-health-card.js', ROOT), 'utf8');
const MANIFEST = JSON.parse(readFileSync(new URL('custom_components/pet_health/manifest.json', ROOT), 'utf8'));

function load() {
  const registry = new Map();
  class HTMLElement {
    attachShadow() {
      this.shadowRoot = { innerHTML: '', querySelector: () => null, querySelectorAll: () => [] };
      return this.shadowRoot;
    }
    dispatchEvent() {}
  }
  const context = {
    HTMLElement,
    CustomEvent: class {},
    customElements: { define: (name, cls) => registry.set(name, cls), get: (name) => registry.get(name) },
    document: { addEventListener() {}, removeEventListener() {}, createElement: () => ({ addEventListener() {} }) },
    console: { info() {} },
    getComputedStyle: () => ({}),
    Intl,
    Date,
    setInterval: () => 0,
    clearInterval() {},
    CSS: { escape: (s) => s },
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(SOURCE, context);
  return { context, registry };
}

const iso = (days) => new Date(Date.parse(new Date().toISOString().slice(0, 10)) + days * 86400000).toISOString().slice(0, 10);
const DOG = {
  pet: { name: 'Oslo', species: 'dog', breed: 'Labrador', birth: iso(-365 * 4 - 40), ideal_min: 27, ideal_max: 30, activity: 'sensor.outside', activity_goal: 75 },
  dues: [{ kind: 'vaccine', name: 'Rabies', date: iso(9) }, { kind: 'visit', name: 'Check-up', date: iso(100) }],
  records: [
    { id: 'w1', kind: 'weight', date: iso(-60), value: 29.4 },
    { id: 'w2', kind: 'weight', date: iso(-2), value: 30.6 },
    { id: 'v1', kind: 'vaccine', date: iso(-356), name: 'Rabies', next: iso(9) },
    { id: 'v0', kind: 'vaccine', date: iso(-800), name: 'rabies', next: iso(-435) },
    { id: 'p1', kind: 'parasites', date: iso(-5), name: 'Tablet', next: iso(25) },
    { id: 't1', kind: 'visit', date: iso(-70), name: 'Check-up', note: 'Ear treated', next: iso(100) },
  ],
};
const CAT = { pet: { name: 'Mina', species: 'cat' }, dues: [], records: [] };

function hass(pets = {}, { language = 'en', dark = false, fail } = {}) {
  const all = { oslo: DOG, mina: CAT, ...pets };
  const states = { 'sensor.outside': { state: '48', attributes: {} } };
  const entities = {};
  for (const [id, attributes] of Object.entries(all)) {
    if (!attributes) continue;
    states[`sensor.${id}`] = { state: '1', attributes };
    entities[`sensor.${id}`] = { entity_id: `sensor.${id}`, platform: 'pet_health', translation_key: 'weight', device_id: id };
  }
  return {
    locale: { language },
    config: { time_zone: 'UTC' },
    themes: { darkMode: dark },
    devices: {},
    entities,
    states,
    calls: [],
    async callService(...args) {
      if (fail) throw new Error(fail);
      this.calls.push(JSON.parse(JSON.stringify(args)));
    },
  };
}

function render(h, { type = 'pet-health-card', config = {} } = {}) {
  const card = new (load().registry.get(type))();
  card.setConfig(config);
  card.hass = h;
  return card;
}
const html = (card) => card.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, '');

test('version matches the manifest', () => {
  assert.ok(SOURCE.includes(`CARD_VERSION = '${MANIFEST.version}'`));
});

test('every language has every string, with the same placeholders', () => {
  const strings = vm.runInContext('STRINGS', load().context);
  const keys = Object.keys(strings.en).sort();
  for (const lang of ['fr', 'de', 'es', 'it', 'nl', 'pt', 'pt-BR', 'pl', 'sr', 'sr-Latn', 'ro', 'da', 'sv', 'bg', 'ru', 'uk', 'hu', 'sk', 'cs', 'sl', 'lv', 'el']) {
    assert.deepEqual(Object.keys(strings[lang]).sort(), keys, lang);
    for (const key of keys) {
      assert.ok(strings[lang][key].trim(), `${lang}.${key}`);
      assert.deepEqual((strings[lang][key].match(/\{\w+\}/g) || []).sort(), (strings.en[key].match(/\{\w+\}/g) || []).sort(), `${lang}.${key}`);
    }
  }
});

test('both cards are offered in the card picker, with a preview', () => {
  const { context } = load();
  assert.deepEqual(JSON.parse(JSON.stringify(context.customCards.map((card) => [card.type, card.preview]))), [['pet-health-card', true], ['pet-health-mini-card', true]]);
});

test('charter: no filled button', () => {
  const styles = vm.runInContext('STYLES', load().context);
  for (const [, selector, body] of styles.matchAll(/([^{}]*\.bt[^{}]*)\{([^}]*)\}/g)) if (!/:hover/.test(selector)) assert.doesNotMatch(body, /background(-color)?:(?!\s*(none|transparent))/, selector);
});

test('no entity yet, a title of your own, night with a dark theme or forced', () => {
  assert.match(html(render({ states: {}, entities: {} })), /class="hint"/);
  assert.match(html(render(hass(), { config: { title: '<b>Mine</b>' } })), /&lt;b&gt;Mine/);
  assert.match(html(render(hass({}, { dark: true }))), /class="banner [^"]*night/);
  assert.doesNotMatch(html(render(hass({}, { dark: true }), { config: { illustration_theme: 'day' } })), /class="banner [^"]*night/);
});

test('mini card: zoomed it is the full card, folded again by a click elsewhere', () => {
  const card = render(hass(), { type: 'pet-health-mini-card' });
  assert.doesNotMatch(html(card), /class="(?:bod|list)"/);
  card._zoomed = true;
  card._show({});
  assert.match(html(card), /class="(?:bod|list)"/);
  card._onOutside({ composedPath: () => [] });
  assert.doesNotMatch(html(card), /class="(?:bod|list)"/);
});

test('another entity of the home does not redraw the card, one of its own does', () => {
  const first = hass();
  const card = render(first);
  card._sig = 'kept';
  card.hass = { ...first, states: { ...first.states, 'light.kitchen': { state: 'on', attributes: {} } } };
  assert.equal(card._sig, 'kept');
  const id = Object.keys(first.states)[0];
  card.hass = { ...first, states: { ...first.states, [id]: { ...first.states[id] } } };
  assert.notEqual(card._sig, 'kept');
});

test('the editor names every field, and keeps the YAML minimal', () => {
  const { context, registry } = load();
  const strings = vm.runInContext('STRINGS', context);
  const editor = new (registry.get('pet-health-card-editor'))();
  let form;
  context.document.createElement = () => (form = { listeners: {}, addEventListener(type, handler) { this.listeners[type] = handler; } });
  editor.appendChild = () => {};
  let sent;
  context.CustomEvent = class { constructor(_type, init) { sent = init.detail.config; } };
  editor.setConfig({ type: 'custom:pet-health-card' });
  editor.hass = hass();
  const names = (schema) => schema.flatMap((field) => (field.schema ? names(field.schema) : [field.name]));
  for (const name of names(form.schema)) assert.ok(strings.en[`ed_${name}`], name);
  form.listeners['value-changed']({ detail: { value: { ...form.data, title: '' } } });
  assert.deepEqual(JSON.parse(JSON.stringify(sent)), { type: 'custom:pet-health-card' });
});

test('each pet at a glance, then what comes next', () => {
  const h = html(render(hass()));
  assert.match(h, /banner wa f-dog f-cat/);
  assert.match(h, /Rabies in 9 days/);
  assert.match(h, /Mina, Oslo · to come: 1/);
  assert.match(h, /Oslo.*Labrador · 4 years · 30\.6 kg.*Vaccines.*in 9 days.*Weight.*\+0\.6 kg.*Outings.*48 min/s);
  assert.match(h, /Coming up.*today.*Oslo · Rabies.*Oslo · Check-up/s);
});

test('the level: overdue, only the weight, all is well', () => {
  const late = { ...DOG, dues: [{ kind: 'vaccine', name: 'Rabies', date: iso(-3) }] };
  assert.match(html(render(hass({ oslo: late }))), /banner al.*Rabies 3 days ago.*Oslo · Rabies.*today/s);
  assert.match(html(render(hass({ oslo: { ...DOG, dues: [] } }))), /banner wa.*Oslo \+0\.6 kg/s);
  assert.match(html(render(hass({ oslo: null }))), /banner ok f-cat f-wag.*Up to date/s);
  const thin = { ...DOG, dues: [], pet: { ...DOG.pet, ideal_min: 31, ideal_max: 33 } };
  assert.match(html(render(hass({ oslo: thin }))), /Oslo −0\.4 kg/);
});

test('a monthly treatment is orange for the last week only', () => {
  const due = (days) => html(render(hass({ oslo: { ...CAT, pet: { ...CAT.pet, name: 'Oslo' }, dues: [{ kind: 'parasites', name: 'Tablet', date: iso(days) }] } })));
  assert.match(due(12), /banner ok/);
  assert.match(due(7), /banner wa/);
});

test('the record of a pet', () => {
  const card = render(hass());
  card._act('open', 'oslo');
  const h = html(card);
  assert.match(h, /All the pets.*Rabies.*in 9 days.*Done.*30\.6 kg.*ideal 27 to 30 kg.*out, of 75 min.*Vet.*Seen on.*Parasites.*Tablet/s);
  // One line per vaccine, whatever its capitals.
  assert.equal(h.match(/class="vr"/g).length, 1);
  assert.doesNotMatch(h, /NaN|undefined|null/);
  card._act('pick', 'mina');
  assert.match(html(card), /nothing written/);
  assert.doesNotMatch(html(card), /NaN|undefined|null/);
});

test('« Done » writes a vaccine, opens the form for a visit', async () => {
  const h = hass();
  const card = render(h);
  card._act('open', 'oslo');
  await card._act('done', 'vaccine|Rabies');
  assert.deepEqual(h.calls, [['pet_health', 'log', { pet: 'oslo', kind: 'vaccine', name: 'Rabies' }]]);
  card._act('done', 'visit|Check-up');
  assert.match(html(card), /<form[^>]*data-form="visit"/);
});

test('the form: the pet is asked for only when it is not known', () => {
  const card = render(hass());
  card._act('add', 'weight');
  assert.match(html(card), /<select[^>]*name="pet"|name="pet"/);
  assert.match(html(card), /name="weight" [^>]*type="number"/);
  assert.match(html(card), new RegExp(`name="date" [^>]*max="${iso(0)}"`));
  card._act('cancel');
  assert.doesNotMatch(html(card), /<form/);
  card._act('open', 'oslo');
  card._act('add', 'vaccine');
  assert.doesNotMatch(html(card), /name="pet"/);
  assert.match(html(card), /<option value="Rabies">/);
});

test('what is refused is said, in the form or above the record', async () => {
  const card = render(hass({}, { fail: 'The date is in the <future>' }));
  const refused = async () => {
    card._act('done', 'vaccine|Rabies');
    await new Promise(setImmediate);
    return html(card).match(/role="alert">([^<]*)</)[1];
  };
  card._act('open', 'oslo');
  assert.equal(await refused(), 'The date is in the &lt;future&gt;');
  card._act('add', 'vaccine');
  assert.equal(await refused(), 'The date is in the &lt;future&gt;');
});

test('removing a line needs a second tap', async () => {
  const h = hass();
  const card = render(h);
  card._act('open', 'oslo');
  card._act('log');
  assert.match(html(card), /Ear treated/);
  card._act('ask', 't1');
  assert.equal(h.calls.length, 0);
  assert.match(html(card), /data-act="remove" data-arg="t1"/);
  await card._act('remove', 't1');
  assert.deepEqual(h.calls, [['pet_health', 'remove', { pet: 'oslo', id: 't1' }]]);
});

test('a treatment reminder replaces the button', () => {
  const pet = { ...DOG.pet, treatment: 'sensor.dose' };
  const h = hass({ oslo: { ...DOG, pet, dues: [{ kind: 'parasites', name: '', date: iso(3) }] } });
  h.states['sensor.dose'] = { state: iso(3), attributes: { friendly_name: 'Pill box' } };
  const card = render(h);
  card._act('open', 'oslo');
  assert.match(html(card), /Followed by Pill box/);
  assert.doesNotMatch(html(card), /data-act="done"/);
});

test('only the pets chosen, in their order', () => {
  assert.match(html(render(hass(), { config: { pets: ['oslo', 'mina'] } })), /Oslo, Mina/);
  assert.doesNotMatch(html(render(hass(), { config: { pets: 'mina' } })), /Oslo/);
});

test('what the owner writes is not trusted', () => {
  const pet = { ...DOG.pet, name: '<img src=x>', breed: '<b>x' };
  const card = render(hass({ oslo: { ...DOG, pet, records: [{ id: '"><i>', kind: 'visit', date: iso(-1), name: '<script>', note: '<u>' }] } }));
  assert.doesNotMatch(html(card), /<img src=x|<b>x/);
  card._act('open', 'oslo');
  card._act('log');
  assert.doesNotMatch(html(card), /<img src=x|<script>|<u>|"><i>/);
});

test('mini card: what each pet needs next', () => {
  assert.match(html(render(hass(), { type: 'pet-health-mini-card' })), /class="mi.*Mina.*Up to date.*Oslo.*Rabies in 9 days/s);
});
