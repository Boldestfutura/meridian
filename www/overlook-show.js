// overlook-show: a full-screen kitchen display in the Echo Show 16 layout.
//
// One custom card that owns the whole screen: a dock of pages on the left, the
// weather and clock top right, and the pages themselves. It starts on the photo
// slideshow and drifts back to it after `idle` seconds without a touch.
//
// `phone: true` lays the same pieces out for a phone: one scrolling column, a
// floating tab bar along the bottom, and no photos.
//
// Why a card and not button-card: the vertical light slider, the
// speaker picker and the idle return all need pointer handling and
// local state, which button-card templates can't hold.
import { LitElement, html, css, svg, nothing, keyed } from "./lit-all.min.js";
import { TABLET_PAGES, tabletPage, tabletSheets, TABLET_CSS, wave, count, secPill, secSection, securityPopup, camSection } from "./tablet.js";
import { createPip, shakeDetector } from "./pip.js";
import { weatherPopup, wxSection, wxPill, wxAlert, wxMorning, wxBrief, WX_CSS } from "./weather.js";
import { detailPopup, detailSection, DETAIL_CSS } from "./detail.js";
import { MeridianWeather } from "./weather-page.js";

const VERSION = "0.52.0";
// Two builds come out of this one file (deploy.py): the room screens' full-screen card
// (overlook-show) and the HACS phone cards (dist/meridian.js, meridian-*). esbuild sets
// MERIDIAN_BUILD to "show" or "phone"; served as it is, the file registers everything.
// MERIDIAN_ALIASES (default on) also registers each phone card under its old overlook-* name.
const BUILD = typeof MERIDIAN_BUILD === "undefined" ? "all" : MERIDIAN_BUILD;
const ALIASES = typeof MERIDIAN_ALIASES === "undefined" ? true : MERIDIAN_ALIASES;
const define = (tag, cls) => { if (!customElements.get(tag)) customElements.define(tag, cls); };
const definePhone = (name, cls) => {
  if (BUILD === "show") return;
  define(`meridian-${name}`, cls);
  if (ALIASES) define(`overlook-${name}`, class extends cls {});
};
// Which playthrough each game's pop-up shows (the latest unless swiped), shared by the pop-up and
// the game's pill and remembered per browser. Keyed by the playthrough's start ("" is the first),
// so adding a playthrough later moves everything on to it. "meridian-gm" tells the pills to redraw.
const GM_PICK = (() => { try { return JSON.parse(localStorage.getItem("meridian-gm-pt") || "{}"); } catch (e) { return {}; } })();
const gmKeys = (s) => ["", ...(s.playthroughs || []).map((p) => p.start).sort((a, b) => new Date(a) - new Date(b))];
function gmPick(s) {
  const keys = gmKeys(s), i = keys.indexOf(GM_PICK[s.entity]);
  return i < 0 ? keys.length - 1 : i;
}
function gmSetPick(s, i) {
  GM_PICK[s.entity] = gmKeys(s)[i];
  try { localStorage.setItem("meridian-gm-pt", JSON.stringify(GM_PICK)); } catch (e) { /* private window */ }
  window.dispatchEvent(new CustomEvent("meridian-gm"));
}
// a game section's colour now: its shown playthrough's, else its own
function gmColor(s) {
  const pts = (s.playthroughs || []).slice().sort((a, b) => new Date(a.start) - new Date(b.start));
  const p = [{ color: s.color }, ...pts][gmPick(s)];
  return (p && p.color) || s.color;
}
// artwork for local files that carry none, keyed by the title Music Assistant reports
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, c = max - min;
  if (!c) return [0, 0, l];
  const s = c / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / c + 6) % 6 : max === g ? (b - r) / c + 2 : (r - g) / c + 4;
  return [h * 60, s, l];
}
const TRACK_ART = { "Stream Sounds": "/local/sounds/stream.svg?v=2" };
// the amp's inputs get their own icon and names in place of album art
const INPUTS = {
  "TV": { icon: "mdi:television", title: "TV", sub: "TV audio" },
  "Line-in": { icon: "mdi:record-player", title: "Phono", sub: "Turntable" },
};
// phone tiles with play/pause and power, always, instead of volume
const POWER_TILES = ["media_player.living_room"];
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const DAYS_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const LONG_MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

const WEATHER = {
  "sunny": ["mdi:weather-sunny", "Sunny", "#f2a93b"],
  "clear-night": ["mdi:weather-night", "Clear", "#7c83d6"],
  "partlycloudy": ["mdi:weather-partly-cloudy", "Partly cloudy", "#f2a93b"],
  "cloudy": ["mdi:weather-cloudy", "Cloudy", "#8a97ad"],
  "fog": ["mdi:weather-fog", "Fog", "#8a97ad"],
  "rainy": ["mdi:weather-rainy", "Rain", "#4d8df0"],
  "pouring": ["mdi:weather-pouring", "Heavy rain", "#3a73d6"],
  "lightning": ["mdi:weather-lightning", "Storms", "#8f6ad8"],
  "lightning-rainy": ["mdi:weather-lightning-rainy", "Storms", "#8f6ad8"],
  "windy": ["mdi:weather-windy", "Windy", "#5aa7a0"],
  "windy-variant": ["mdi:weather-windy-variant", "Windy", "#5aa7a0"],
  "snowy": ["mdi:weather-snowy", "Snow", "#8fb6e8"],
  "snowy-rainy": ["mdi:weather-snowy-rainy", "Sleet", "#8fb6e8"],
  "hail": ["mdi:weather-hail", "Hail", "#8fb6e8"],
  "exceptional": ["mdi:alert-circle-outline", "Warning", "#e2574c"],
};

// the air monitor's readings: long name, colour and a one-word verdict (as on the old room screens)
const AIR = {
  temperature: ["Temperature", "#e0a63c", (v) => v < 17 ? "Cool" : v > 25 ? "Warm" : "Comfortable"],
  humidity: ["Humidity", "#5a7ea8", (v) => v < 35 ? "Dry" : v > 60 ? "Humid" : "Comfortable"],
  pm2_5: ["Fine dust (PM2.5)", "#3f8f63", (v) => v <= 12 ? "Good" : v <= 35 ? "Moderate" : "Poor"],
  voc: ["Air quality (VOC)", "#3f8f8a", (v) => v <= 150 ? "Good" : v <= 250 ? "Moderate" : "Poor"],
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// every volume -/+ button moves this much
const VOL_STEP = 0.03;
// HA's companion app turns a window "haptic" event into a real tap on the phone (iPhones
// have no navigator.vibrate); this is the same event button-card fires
// colour presets for the light sheet: hue, saturation, name
const SWATCHES = [[0, 90, "Red"], [25, 95, "Orange"], [45, 90, "Yellow"], [120, 70, "Green"],
  [180, 70, "Cyan"], [220, 85, "Blue"], [270, 75, "Purple"], [320, 70, "Pink"]];

// the Overlook tile card: what an entity becomes, and the icons it falls back to
const DOMAIN_TYPE = {
  light: "light", media_player: "media", climate: "climate", switch: "switch", input_boolean: "switch",
  fan: "switch", cover: "switch", sensor: "sensor", binary_sensor: "sensor", lock: "sensor",
  scene: "scene", script: "scene",
};
const DOMAIN_ICON = {
  light: "mdi:lightbulb", media_player: "mdi:speaker", climate: "mdi:thermostat", switch: "mdi:toggle-switch-outline",
  input_boolean: "mdi:toggle-switch-outline", fan: "mdi:fan", cover: "mdi:window-shutter", sensor: "mdi:eye-outline",
  binary_sensor: "mdi:checkbox-blank-circle-outline", lock: "mdi:lock", scene: "mdi:palette", script: "mdi:script-text-outline",
};
const CLASS_ICON = {
  temperature: "mdi:thermometer", humidity: "mdi:water-percent", moisture: "mdi:water", battery: "mdi:battery",
  power: "mdi:flash", energy: "mdi:lightning-bolt", illuminance: "mdi:brightness-5", pm25: "mdi:blur",
  door: "mdi:door", window: "mdi:window-closed-variant", motion: "mdi:motion-sensor", occupancy: "mdi:home-account",
  carbon_dioxide: "mdi:molecule-co2", volatile_organic_compounds_parts: "mdi:air-filter", aqi: "mdi:air-filter",
};
const TYPE_ICON = { light: "mdi:lightbulb", media: "mdi:speaker", climate: "mdi:thermostat", plant: "mdi:sprout",
                    switch: "mdi:toggle-switch-outline", sensor: "mdi:eye-outline", scene: "mdi:palette" };

// Amazon Ember, served by HA from /config/www/fonts/amazon-ember (not in this repo: the README
// says where to get it). Without the files everything falls back to the system font.
// The URLs go through hassUrl so a cast (cast.home-assistant.io) fetches them from HA.
const FONT_DIR = "/local/fonts/amazon-ember/";
const FONT_FACES = [
  ["Amazon Ember", "AmazonEmber_W_Rg.woff2", 400], ["Amazon Ember", "AmazonEmber_Md.ttf", 500],
  ["Amazon Ember", "AmazonEmber_W_SBd.woff2", 600], ["Amazon Ember", "AmazonEmber_W_Bd.woff2", 700],
  ["Amazon Ember", "AmazonEmber_W_He.woff2", 800],
  ["Amazon Ember Display", "AmazonEmberDisplay_W_Rg.woff2", 400], ["Amazon Ember Display", "AmazonEmberDisplay_W_Md.woff2", 500],
  ["Amazon Ember Display", "AmazonEmberDisplay_W_Bd.woff2", 700], ["Amazon Ember Display", "AmazonEmberDisplay_W_He.woff2", 800],
];
const loadFonts = (hass) => {
  if (document.getElementById("overlook-show-fonts")) return;
  const base = hass && hass.hassUrl ? hass.hassUrl(FONT_DIR) : FONT_DIR;
  const st = document.createElement("style");
  st.id = "overlook-show-fonts";
  st.textContent = FONT_FACES.map(([fam, file, w]) =>
    `@font-face { font-family: "${fam}"; src: url("${base}${file}"); font-weight: ${w}; font-display: swap; }`).join("\n");
  document.head.appendChild(st);
};

const fireHaptic = (type = "light") => {
  window.dispatchEvent(new CustomEvent("haptic", { detail: type, bubbles: true, composed: true }));
};

// One looping sound for the `sound` pills, kept outside the cards so changing page doesn't stop it.
// It is a plain <audio> element because iOS suspends Web Audio when the phone locks. It starts from
// the URL, inside the tap, then swaps to a downloaded copy so a night of looping costs one download.
class PillSound extends EventTarget {
  playing(x) { return this.src === x.sound && !this._el.paused; }

  toggle(x, url) {
    const was = this.playing(x);
    this.stop();
    if (was) return;
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (_) { /* older iOS */ }
    const el = this._el = new Audio(), run = this._run = {};
    this.src = x.sound;
    el.loop = true;
    // a call or the lock screen can pause it: the pill shows what is really playing
    for (const t of ["play", "pause"]) el.addEventListener(t, () => this._changed());
    if (navigator.mediaSession) {
      if (window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: x.name, artist: "Home Assistant" });
      navigator.mediaSession.setActionHandler("play", () => el.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => el.pause());
    }
    el.src = url;
    // the swap waits for the first play to settle: changing src under it would cancel it
    el.play().then(() => this._keep(el, url, run)).catch(() => { if (this._run === run) this.stop(); });
  }

  async _keep(el, url, run) {
    let blob;
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      blob = await res.blob();
    } catch (_) { return; }   // no copy: it goes on looping from the URL
    if (this._run !== run || el.paused) return;
    const at = el.currentTime;
    this._blob = URL.createObjectURL(blob);
    try {
      el.src = this._blob;
      el.currentTime = at;
      await el.play();
    } catch (_) {
      if (this._run !== run) return;
      el.src = url;
      el.play().catch(() => { if (this._run === run) this.stop(); });
    }
  }

  stop() {
    this._run = this.src = null;
    if (this._el) { this._el.pause(); this._el.removeAttribute("src"); this._el.load(); }
    if (this._blob) { URL.revokeObjectURL(this._blob); this._blob = null; }
    if (navigator.mediaSession) navigator.mediaSession.metadata = null;
    this._changed();
  }

  _changed() { this.dispatchEvent(new Event("change")); }
}
const pillSound = new PillSound();

// The washing machine, wherever it shows (bubble, status pill): one built-in pop-up.
// Entities default to the house's own; a card's `washer:` option overrides any of them.
const WASHER = { entity: "input_select.washing_machine", started: "input_datetime.washing_machine_started",
                 alert: "input_boolean.washing_machine_alert", power: "sensor.washing_machine_power",
                 hung_out: "script.washing_hung_out" };
const washerOf = (c) => Object.assign({}, WASHER, (c && c.washer) || {});
const washerPopup = (w) => ({ title: "Washing machine", icon: "mdi:washing-machine", washer: true,
  sections: [{ type: "washer", washer: w }, { type: "graph", entity: w.power, name: "Power", hours: 3 }] });

// where the last finger or click came down, so a big screen's sheet can grow out of it
let LAST_TAP = null;
window.addEventListener("pointerdown", (ev) => { LAST_TAP = { x: ev.clientX, y: ev.clientY, t: performance.now() }; }, true);
const REDUCED = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// cards that copy the Echo shell's light/dark (OverlookPiece, EchoPiece), so a switch can redraw
// them inside the same fade
const SCHEME_FOLLOWERS = new Set();
// light <-> dark as a cross-fade of the whole page (View Transitions), 1.6 s; screens whose
// browser lacks it just switch
function fadeScheme(apply) {
  if (!document.startViewTransition || REDUCED()) { apply(); return; }
  if (!document.getElementById("meridian-scheme-fade")) {
    const st = document.createElement("style");
    st.id = "meridian-scheme-fade";
    st.textContent = "html.meridian-scheme-fade::view-transition-old(root), html.meridian-scheme-fade::view-transition-new(root)"
      + " { animation-duration: 1.6s; animation-timing-function: ease-in-out; }";
    document.head.appendChild(st);
  }
  const root = document.documentElement, mine = (fadeScheme.n = (fadeScheme.n || 0) + 1);
  root.classList.add("meridian-scheme-fade");
  try {
    const vt = document.startViewTransition(async () => {
      apply();
      const live = [...SCHEME_FOLLOWERS].filter((f) => f.isConnected);
      live.forEach((f) => f.requestUpdate());
      await Promise.all(live.map((f) => f.updateComplete));
    });
    // only the latest fade takes the class off (a quick second switch skips the first one)
    vt.finished.finally(() => { if (fadeScheme.n === mine) root.classList.remove("meridian-scheme-fade"); });
  } catch (e) { root.classList.remove("meridian-scheme-fade"); apply(); }
}

class OverlookShow extends LitElement {
  static properties = {
    hass: { attribute: false },
    _page: { state: true },
    _drag: { state: true },
    _picker: { state: true },
    _scenes: { state: true },
    _todo: { state: true },
    _events: { state: true },
    _cal: { state: true },
    _month: { state: true },
    _sel: { state: true },
    _dayOpen: { state: true },
    _fit: { state: true },
    _room: { state: true },
    _forecast: { state: true },
    _now: { state: true },
    _uncovered: { state: true },
    _adding: { state: true },
    _speaker: { state: true },
    _lib: { state: true },
    _book: { state: true },
    _recipe: { state: true },
    _pop: { state: true },
    _light: { state: true },
    _ct: { state: true },
    _hist: { state: true },
    _wx: { state: true },
    _daily: { state: true },
    _hourly: { state: true },
    _chance: { state: true },
    _ckNow: { state: true },
    _ckShow: { state: true },
    _npHidden: { state: true },
    _npNow: { state: true },
  };

  setConfig(config) {
    this._config = Object.assign({
      idle: 300, photos: null, weather: "weather.forecast_home",
      lights: [], climate: null, speakers: [], calendars: [], todo: null, sensors: [], rooms: [], scenes: [],
      phone: false, status: [], status_air: [], phone_rooms: [], popups: {}, links: {},
    }, config);
    if (this._config.phone) this._config.photos = null;
    this._page = this._config.page || (this._config.photos ? "photos" : "home");
    if (this._page === "calendar") { this._page = null; this._go("calendar"); }
    this._drag = null;
    this._picker = false;
    this._todo = [];
    this._events = null;
    this._forecast = null;
    this._now = new Date();
    this._uncovered = false;
    try { this._speaker = localStorage.getItem(this._spKey()); } catch (e) {}
  }

  getCardSize() { return 12; }
  // the picked speaker is remembered per screen kind, so the bedside doesn't inherit the kitchen's
  _spKey() { return this._config && this._config.bedside ? "overlook-show-speaker-bed" : "overlook-show-speaker"; }

  connectedCallback() {
    super.connectedCallback();
    this._clock = setInterval(() => { this._now = new Date(); }, 15000);
    this._touch = () => { this._touchedAt = Date.now(); this._poke(); };
    window.addEventListener("pointerdown", this._touch, true);
    window.addEventListener("keydown", this._touch, true);
    this._poke();
    if (this.hass) loadFonts(this.hass);
  }

  disconnectedCallback() {
    SCHEME_FOLLOWERS.delete(this);
    super.disconnectedCallback();
    clearInterval(this._clock);
    clearTimeout(this._idleTimer);
    clearTimeout(this._wxTimer);
    clearInterval(this._ckTick); this._ckTick = null;
    clearTimeout(this._ckShowTimer);
    clearInterval(this._npTick); this._npTick = null;
    clearTimeout(this._npPause);
    window.removeEventListener("pointerdown", this._touch, true);
    window.removeEventListener("keydown", this._touch, true);
    this._unsub();
  }

  // bedside night mode: `night` is an input_boolean the bedroom automation turns on 9pm-7:30am
  _night() { const e = this._st(this._config && this._config.night); return !!e && e.state === "on"; }

  _poke() {
    clearTimeout(this._idleTimer);
    if (!this._config || !this._config.photos) return;
    // at night a woken screen goes back to the red clock after 30s, not five minutes; music
    // closed with the chevron comes back after `nowplaying_return` seconds while it still plays
    const e = this._npEnt(), npBack = this._npHidden && e && e.state === "playing";
    const wait = this._night() ? 30 : (npBack && this._config.nowplaying_return) || this._config.idle;
    this._idleTimer = setTimeout(() => {
      // never leave a recipe mid-cook; swiping, idle brings its page back
      if (this._recipe) { if (this._swipePages() && this._page !== "recipes") this._page = "recipes"; this._poke(); return; }
      this._picker = false;
      this._scenes = false;
      this._pop = null;
      this._light = null;
      this._page = "photos";
      this._npHidden = false;   // music still on: back to the now-playing screen
    }, wait * 1000);
  }

  // HA sends a new hass for every sensor tick, and a full redraw of the strip costs the tablet a
  // few frames. While a finger is down, the strip is settling or a list is scrolling, hold those
  // back and catch up once it's still. Anything else (a page change, a sheet) draws at once.
  shouldUpdate(changed) {
    if (changed.size === 1 && changed.has("hass") && this._busy()) {
      if (!this._held) { this._held = true; this._heldOld = changed.get("hass"); this._catchUp(); }
      return false;
    }
    return true;
  }
  _busy() { return !!this._pg || performance.now() < (this._busyUntil || 0); }
  _catchUp() {
    const tick = () => {
      if (this._busy()) { setTimeout(tick, 120); return; }
      this._held = false;
      this.requestUpdate("hass", this._heldOld);
    };
    setTimeout(tick, 120);
  }
  firstUpdated() {
    // native scrolling (the pages' columns, the shelves) runs off the main thread; keep it there
    this.shadowRoot.addEventListener("scroll", () => { this._busyUntil = performance.now() + 250; }, { capture: true, passive: true });
  }

  // --- subscriptions: shopping list, forecast, calendar --------------------
  updated(changed) {
    this._growSheets();
    this._zoomGraph();
    if (changed.has("hass") && this._drag) this._settle();
    // night mode switching on sends the screen home, where it shows the red clock
    if (changed.has("hass") && this._config.night) {
      const n = this._night();
      if (n && this._wasNight === false && !this._recipe) { this._go("photos"); this._poke(); }
      this._wasNight = n;
    }
    // voice: the Assist weather automations write {area, action, range, dates} to
    // input_text.overlook_voice (a state, so non-admin screen users can see it; custom
    // events need admin); only the screen whose `voice` is that area reacts
    if (changed.has("hass") && this._config.voice) {
      const v = this._st("input_text.overlook_voice");
      if (v && v.last_changed !== this._voiceSeen) {
        const first = this._voiceSeen === undefined;
        this._voiceSeen = v.last_changed;
        if (!first) { try { this._onVoice(JSON.parse(v.state)); } catch (e) {} }
      }
    }
    if (changed.has("hass") && this._config.scheme) {
      const e = this._st(this._config.scheme);
      const dark = e ? ["below_horizon", "on", "dark"].includes(e.state) : null;
      const want = dark === null ? null : dark ? "dark" : "light";
      const apply = () => { if (want === null) this.removeAttribute("scheme"); else this.setAttribute("scheme", want); };
      // the first value lands as it is; a change after that (sunset, sunrise) fades across
      if (want !== this.getAttribute("scheme")) { if (this._schemeSeen) fadeScheme(apply); else apply(); }
      this._schemeSeen = true;
    }
    if (changed.has("hass") && this._config.clock) this._ckWatch();
    if (changed.has("hass") && this._config.nowplaying) this._npWatch();
    if (this._config.nowplaying) this._marquee();
    if (changed.has("hass") && this.hass && !this._subscribed) {
      this._subscribed = true;
      loadFonts(this.hass);
      this._subscribe();
    }
    if (this._page === "calendar" && !this._config.phone) this._fitChips();
  }

  // how many event chips fit in a day cell at this screen size
  _fitChips() {
    const d = this.shadowRoot.querySelector(".day");
    if (!d) return;
    const cs = getComputedStyle(d);
    const room = d.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      - d.querySelector(".dnum").offsetHeight;
    const chip = d.querySelector(".chip");
    const each = (chip ? chip.offsetHeight : 19) + 3;
    const n = Math.max(1, Math.floor(room / each));
    if (n !== this._fit) this._fit = n;
  }

  async _subscribe() {
    const c = this._config;
    this._subs = [];
    const conn = this.hass.connection;
    if (c.todo) {
      try {
        this._subs.push(await conn.subscribeMessage(
          (m) => { this._todo = (m.items || []).filter((i) => i.status === "needs_action"); },
          { type: "todo/item/subscribe", entity_id: c.todo }));
      } catch (e) { console.warn("overlook-show: todo", e); }
    }
    if (c.weather) {
      try {
        this._subs.push(await conn.subscribeMessage(
          (m) => { this._daily = m.forecast || []; this._forecast = this._daily[0] || null; },
          { type: "weather/subscribe_forecast", entity_id: c.weather, forecast_type: "daily" }));
      } catch (e) { console.warn("overlook-show: forecast", e); }
    }
    // voice: the hourly forecast, for the weather page a voice question opens
    if (c.voice) {
      if (c.weather) {
        try {
          this._subs.push(await conn.subscribeMessage(
            (m) => { this._hourly = m.forecast || []; },
            { type: "weather/subscribe_forecast", entity_id: c.weather, forecast_type: "hourly" }));
        } catch (e) { console.warn("overlook-show: hourly", e); }
      }
    }
    this._loadEvents();
    this._eventTimer = setInterval(() => this._loadEvents(), 10 * 60 * 1000);
  }

  _unsub() {
    (this._subs || []).forEach((u) => { try { u(); } catch (e) {} });
    this._subs = [];
    clearInterval(this._eventTimer);
    this._subscribed = false;
  }

  async _fetchEvents(start, end) {
    const all = [];
    for (const cal of this._config.calendars || []) {
      const id = typeof cal === "string" ? cal : cal.entity;
      const colour = (typeof cal === "object" && cal.color) || "var(--accent)";
      try {
        const r = await this.hass.callApi("GET",
          `calendars/${id}?start=${start.toISOString()}&end=${end.toISOString()}`);
        r.forEach((e) => all.push(Object.assign(e, { colour })));
      } catch (e) { console.warn("overlook-show: calendar", id, e); }
    }
    return all.sort((a, b) => this._d(a.start) - this._d(b.start));
  }

  async _loadEvents() {
    if (!(this._config.calendars || []).length) { this._events = null; return; }
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const end = new Date(start); end.setDate(end.getDate() + (this._config.tablet ? 8 : 2));
    this._events = await this._fetchEvents(start, end);
    if (this._page === "calendar") this._loadMonth();
  }

  // the month grid plus the 8 days from the selected one, in one fetch
  async _loadMonth() {
    if (!(this._config.calendars || []).length) return;
    const gs = this._gridStart(this._month);
    const ge = new Date(gs); ge.setDate(ge.getDate() + 42);
    const sel = this._day(this._sel);
    const le = new Date(sel); le.setDate(le.getDate() + 8);
    const start = sel < gs ? sel : gs, end = le > ge ? le : ge;
    const key = this._ymd(start) + this._ymd(end);
    this._calKey = key;
    const ev = await this._fetchEvents(start, end);
    if (this._calKey === key) this._cal = ev;
  }

  _onVoice(d) {
    if (d.area !== this._config.voice) return;
    clearTimeout(this._wxTimer);
    // "what's the temp in here" or a climate alert: the Climate page for a minute, then home
    // unless someone has touched the screen since
    if (d.action === "climate") {
      this._wx = null;
      const at = Date.now();
      this._go("climate");
      this._poke();
      this._wxTimer = setTimeout(() => {
        if (this._page === "climate" && !(this._touchedAt > at)) this._go("photos");
      }, 60 * 1000);
      return;
    }
    // "show me the calendar / photos / controls / music": that page for a minute, then home
    if (d.action === "page" && d.page) {
      this._wx = null;
      const at = Date.now(), page = d.page;
      this._go(page);
      this._poke();
      if (page !== "photos") {
        this._wxTimer = setTimeout(() => {
          if (this._page === page && !(this._touchedAt > at)) this._go("photos");
        }, 60 * 1000);
      }
      return;
    }
    if (d.action !== "weather") { this._wx = null; return; }
    const week = d.range === "week";
    this._wx = { week, dates: d.dates || [] };
    this._loadChance();
    this._poke();
    this._wxTimer = setTimeout(() => { this._wx = null; }, (week ? 60 : 40) * 1000);
  }

  // chance of rain: met.no gives millimetres only, so ask Open-Meteo (free, no key, CORS)
  // for the percentages at HA's home location; kept for 30 minutes
  async _loadChance() {
    if (this._chance && Date.now() - this._chance.at < 30 * 60 * 1000) return;
    const { latitude, longitude } = this.hass.config;
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}`
        + "&daily=precipitation_probability_max&hourly=precipitation_probability&timezone=auto&forecast_days=7");
      const j = await r.json(), daily = {}, hourly = {};
      j.daily.time.forEach((t, i) => { daily[t] = j.daily.precipitation_probability_max[i]; });
      j.hourly.time.forEach((t, i) => { hourly[t.slice(0, 13)] = j.hourly.precipitation_probability[i]; });
      this._chance = { at: Date.now(), daily, hourly };
    } catch (e) { console.warn("overlook-show: rain chance", e); }
  }

  // --- helpers --------------------------------------------------------------
  _st(id) { return id && this.hass ? this.hass.states[id] : undefined; }
  // weather: met.no goes unavailable for hours at a time; say so instead of "NaN°" and a guessed "Cloudy"
  _cond(w) {
    if (!w || w.state === "unavailable" || w.state === "unknown") return ["mdi:cloud-off-outline", "No forecast", "var(--muted)"];
    return WEATHER[w.state] || WEATHER.cloudy;
  }
  // weather icon: our own artwork (www/weather, drawn by tools/weather_icons.py); the plain glyph
  // when there is no forecast, or in one colour (the red night page)
  _wxIcon(state, cls = "", mono = "") {
    const off = !state || state === "unavailable" || state === "unknown";
    const key = off ? null : (WEATHER[state] ? state : "cloudy");
    if (!key || mono) {
      const c = key ? WEATHER[key] : ["mdi:cloud-off-outline", "", "var(--muted)"];
      return html`<ha-icon class=${cls} icon=${c[0]} style="color:${mono || c[2]}"></ha-icon>`;
    }
    return html`<img class="wxi ${cls}" src=${this._u(`/local/weather/${key}.svg?v=1`)} alt="" draggable="false">`;
  }
  _deg(t) { return typeof t === "number" && isFinite(t) ? `${Math.round(t)}°` : "–"; }
  _links() { return this._config.links || {}; }
  _call(domain, service, data) {
    fireHaptic();
    return this.hass.callService(domain, service, data);
  }
  _go(page) {
    // anything else sending the screen somewhere overrides a swipe that is still settling
    clearTimeout(this._goT);
    this._goNext = null;
    // swiping: a page that isn't on the strip (a voice "show me the climate") opens the one that
    // holds it instead
    const sw = this._swipePages();
    if (sw && page !== "photos" && !sw.includes(page)) {
      page = { climate: "rooms", controls: "rooms", music: "media" }[page] || "home";
      if (!sw.includes(page)) page = sw.includes("home") ? "home" : sw[0];
    }
    this._picker = false;
    this._scenes = false;
    this._pop = null;
    this._light = null;
    // swiping keeps an open recipe on the Recipes page; only its close button shuts it
    if (!sw) this._recipe = null;
    if (page !== this._page) this._book = null;
    if (page === "calendar" && page !== this._page) this._toToday();
    this._page = page;
  }
  // an event's start/end -> Date; all-day dates are local midnight, not UTC
  _d(x) {
    if (x.dateTime) return new Date(x.dateTime);
    return this._day(x.date);
  }
  _day(ymd) { const [y, m, d] = ymd.split("-").map(Number); return new Date(y, m - 1, d); }
  _ymd(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  _ampm(d) {
    const m = d.getMinutes();
    return `${d.getHours() % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}${d.getHours() < 12 ? "am" : "pm"}`;
  }
  _time(d) {
    const h = d.getHours() % 12 || 12;
    return `${h}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  // --- swiping between the tablet's pages ------------------------------------
  // `swipe: true` (or a list of page ids) drops the dock: the pages sit side by side on a strip,
  // a sideways drag moves it with the finger and settles on a page, and dots along the bottom show
  // where you are. A drag that starts on a row that scrolls sideways (the recipe shelf, the quick
  // actions) scrolls that row; an up-and-down drag is left to the page.
  _swipePages() {
    const s = this._config && this._config.swipe;
    if (!s || this._config.phone || this._config.bedside) return null;
    return Array.isArray(s) ? s : ["media", "home", "rooms", "recipes"];
  }
  _pgPos(dx = 0, page = this._page) {
    const pages = this._swipePages(), i = Math.max(0, pages.indexOf(page));
    return `translateX(calc(${(-i * 100 / pages.length).toFixed(4)}% + ${dx}px))`;
  }
  _pgDown(e) {
    if (e.button > 0) return;
    // a page still settling from the last swipe: make it the current one before this drag starts
    if (this._goNext) this._go(this._goNext);
    const row = e.composedPath().find((n) => n instanceof HTMLElement && n.scrollWidth > n.clientWidth + 1
      && /(auto|scroll)/.test(getComputedStyle(n).overflowX));
    this._pg = { x: e.clientX, y: e.clientY, dx: 0, on: false, dead: false, row, left: row ? row.scrollLeft : 0,
      w: e.currentTarget.parentElement.clientWidth, track: e.currentTarget };
  }
  _pgMove(e) {
    const s = this._pg;
    if (!s) return;
    let dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (s.dead) {
      // A vertical drag. The browser should be scrolling the column and cancel this pointer; if
      // moves keep arriving it isn't (the kitchen display's WebView only scrolled from the gaps
      // between tiles), so scroll the column by hand and fling it on release
      if (!s.col) return;
      const t = performance.now();
      s.vy = (e.clientY - s.ly) / Math.max(1, t - s.lt); s.ly = e.clientY; s.lt = t;
      s.col.scrollTop = s.top - dy; s.moved = true;
      return;
    }
    if (!s.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        s.dead = true;
        s.col = e.composedPath().find((n) => n instanceof HTMLElement && n.scrollHeight > n.clientHeight + 1
          && /(auto|scroll)/.test(getComputedStyle(n).overflowY));
        if (s.col) { s.top = s.col.scrollTop + dy; s.ly = e.clientY; s.lt = performance.now(); s.vy = 0; }
        return;
      }
      if (Math.abs(dx) < 10) return;
      s.on = true;
      s.track.classList.add("dragging");
      if (s.row) s.row.style.scrollSnapType = "none";
    }
    s.dx = dx;
    if (s.row) {
      // the row scrolls under the finger; once it runs out, the rest of the drag turns the page
      const max = s.row.scrollWidth - s.row.clientWidth, want = s.left - dx, t = performance.now();
      s.vx = (e.clientX - (s.lx ?? s.x)) / Math.max(1, t - (s.ltx ?? t - 16)); s.lx = e.clientX; s.ltx = t;
      s.row.scrollLeft = Math.max(0, Math.min(max, want));
      const over = want < 0 ? -want : want > max ? max - want : 0;
      if (!over) { if (s.pdx) { s.pdx = 0; s.track.style.transform = this._pgPos(0); } return; }
      s.pdx = dx = over;
    }
    const pages = this._swipePages(), i = pages.indexOf(this._page);
    const edge = (i === 0 && dx > 0) || (i === pages.length - 1 && dx < 0);
    s.track.style.transform = this._pgPos(edge ? dx / 3 : dx);       // rubber band at the ends
  }
  _pgUp(cancel) {
    const s = this._pg;
    this._pg = null;
    if (!s) return;
    const scrolled = s.moved;
    if (!s.on && !scrolled) return;
    // the drag ends with a click on whatever is under the finger; it shouldn't press it
    const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
    this.shadowRoot.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => this.shadowRoot.removeEventListener("click", swallow, true), 60);
    if (scrolled) {
      if (cancel || performance.now() - s.lt > 80) return;
      let v = -s.vy * 16, col = s.col;                                 // px per frame
      const step = () => { if (Math.abs(v) < 0.5 || this._pg) return; col.scrollTop += v; v *= 0.95; requestAnimationFrame(step); };
      requestAnimationFrame(step);
      return;
    }
    s.track.classList.remove("dragging");
    if (s.row) {
      // let the row coast and settle on its snap points
      s.row.style.scrollSnapType = "";
      if (!s.pdx) {
        if (!cancel && performance.now() - s.ltx < 80) s.row.scrollBy({ left: -s.vx * 220, behavior: "smooth" });
        else s.row.scrollBy({ left: 0, behavior: "smooth" });
        return;
      }
    }
    const dx = s.row ? s.pdx : s.dx;
    const pages = this._swipePages(), i = pages.indexOf(this._page);
    const to = dx < -Math.min(70, s.w / 8) ? i + 1 : dx > Math.min(70, s.w / 8) ? i - 1 : i;
    const next = pages[Math.max(0, Math.min(pages.length - 1, to))];
    // slide first and switch pages after: the switch redraws all four pages, which on the
    // tablet takes 20-120 ms and would stall the slide at its start
    s.track.style.transform = this._pgPos(0, next);
    this._busyUntil = performance.now() + 380;
    if (next !== this._page) {
      fireHaptic("light");
      this._goNext = next;
      clearTimeout(this._goT);
      this._goT = setTimeout(() => { if (this._goNext === next) this._go(next); }, 340);
    }
  }
  _pgStrip(pages) {
    return html`
      <div class="sw-track" style="width:${pages.length * 100}%;transform:${this._pgPos()}"
           @pointerdown=${(e) => this._pgDown(e)} @pointermove=${(e) => this._pgMove(e)}
           @pointerup=${() => this._pgUp()} @pointercancel=${() => { if (this._pg && this._pg.on) this._pg.dx = this._pg.pdx = 0; this._pgUp(true); }}
           @dragstart=${(e) => e.preventDefault()}>
        ${pages.map((p) => html`<main class="page sw-page" style="width:${(100 / pages.length).toFixed(4)}%"
          aria-hidden=${p === this._page ? "false" : "true"}>${tabletPage(this, p)}</main>`)}
      </div>
      <div class="sw-dots">${pages.map((p) => {
        const t = TABLET_PAGES.find(([id]) => id === p);
        return html`<button class="sw-dot ${p === this._page ? "on" : ""}" title=${t ? t[1] : p}
          aria-label=${`${t ? t[1] : p} page`} @click=${() => this._go(p)}></button>`;
      })}</div>
      ${tabletSheets(this)}`;
  }

  // --- the photo clock ------------------------------------------------------
  // `photo_clock: true`: when the screen goes idle it shows the slideshow at full brightness with
  // the weather and time in the top right corner, the day and date under them, then what's next.
  // Each new photo fades in over the last and drifts slowly. A tap goes back to the pages.
  _photoClock() {
    const cam = this._st(this._config.photos);
    const pic = cam && cam.attributes.entity_picture;
    // the photo's own address, without the access token that changes every few minutes
    const key = pic ? pic.replace(/token=[^&]*&?/, "") : "";
    if (key !== this._pcKey) { this._pcPrev = this._pcPic; this._pcKey = key; }
    this._pcPic = pic;
    const n = this._now, [h, mm] = this._time(n).split(":");
    const w = this._st(this._config.weather), cond = w ? this._cond(w) : null;
    const next = (this._events || []).find((e) => this._d(e.end) > n);
    let when = "";
    if (next) {
      const s = this._d(next.start), t = new Date(n); t.setDate(t.getDate() + 1);
      const day = s.toDateString() === n.toDateString() ? "Today" : s.toDateString() === t.toDateString() ? "Tomorrow" : DAYS_LONG[s.getDay()];
      when = next.start.dateTime ? `${day} ${this._ampm(s)}` : day;
    }
    const [down, up] = this._holdToUncover();
    return html`
      <div class="pclock" @click=${() => this._go("home")}>
        <div class="pc-photos">
          ${this._pcPrev ? html`<img class="pc-ph prev" src=${this._u(this._pcPrev)} alt="">` : nothing}
          ${pic ? keyed(key, html`<img class="pc-ph" src=${this._u(pic)} alt="">`) : nothing}
        </div>
        <div class="pc-scrim"></div>
        <div class="pc-face">
          <div class="pc-top">
            ${this._washer()}
            ${cond ? html`${this._wxIcon(w.state, "pc-ico")}<span class="pc-temp">${this._deg(w.attributes.temperature)}</span>` : nothing}
            <span class="pc-time" @pointerdown=${down} @pointerup=${up} @pointerleave=${up}>${h}:${mm}</span>
          </div>
          <div class="pc-date">${DAYS_LONG[n.getDay()]} ${n.getDate()}</div>
          ${next ? html`<div class="pc-ev"><ha-icon icon="mdi:calendar-blank-outline"></ha-icon>${when} · ${next.summary}</div>` : nothing}
          ${this._npLine()}
        </div>
      </div>`;
  }

  // --- the photo screen -----------------------------------------------------
  // `photo_screen: true`: the Echo's daytime screensaver (hidden dashboard echo-clock). The album
  // fills the screen; a big clock sits in the middle with the date and today's next event under
  // it, then a weather pill. `inspection: true` drops the event, for the realtor's visit. Shares
  // the photo clock's cross-fade (`photos`: an album_slideshow camera).
  _photoScreen() {
    const cam = this._st(this._config.photos);
    const pic = cam && cam.attributes.entity_picture;
    const key = pic ? pic.replace(/token=[^&]*&?/, "") + "#" + (cam.attributes.current_index ?? "") : "";
    if (key !== this._pcKey) { this._pcPrev = this._pcPic; this._pcKey = key; }
    this._pcPic = pic;
    const n = this._now;
    const day = `${n.toLocaleDateString("en-AU", { weekday: "short" })} ${n.getDate()} ${n.toLocaleDateString("en-AU", { month: "short" })} ${n.getFullYear()}`;
    // today's next event that hasn't finished; an all-day one has no time
    const next = this._config.inspection ? null : (this._events || []).find((e) => {
      const s = this._d(e.start);
      return this._d(e.end) > n && s.toDateString() === n.toDateString() || (!e.start.dateTime && s <= n && this._d(e.end) > n);
    });
    const ev = next ? `${next.summary}${next.start.dateTime ? " " + this._ampm(this._d(next.start)) : ""}` : "";
    const w = wxBrief(this);
    const src = (p) => this._u(p) + (p.includes("?") ? "&" : "?") + "i=" + encodeURIComponent(key.split("#")[1] || "");
    return html`
      <div class="pclock pscreen">
        <div class="pc-photos">
          ${this._pcPrev ? html`<img class="pc-ph prev" src=${src(this._pcPrev)} alt="">` : nothing}
          ${pic ? keyed(key, html`<img class="pc-ph" src=${src(pic)} alt="">`) : nothing}
        </div>
        <div class="ps-scrim"></div>
        <div class="ps-face">
          <div class="ps-time">${this._time(n)}</div>
          <div class="ps-date">${day}${ev ? html`<span class="ps-ev">${ev}</span>` : nothing}</div>
          <div class="ps-wx">
            <img src=${this._u(w.icon)} alt="">
            <b>${w.now}°</b><span>${w.text}</span>
            ${w.hi != null || w.lo != null || w.rain != null ? html`<i></i>` : nothing}
            ${w.hi != null && w.lo != null ? html`<span>H ${w.hi}° · L ${w.lo}°</span>` : nothing}
            ${w.rain != null ? html`<span class="ps-rain"><ha-icon icon="mdi:water"></ha-icon>${w.rain}%</span>` : nothing}
          </div>
        </div>
      </div>`;
  }

  // --- render -------------------------------------------------------------
  // the voice glow sits over whatever screen is showing
  render() {
    return html`${this._screen()}${this._npLayer()}${wxMorning(this, this._config && this._config.morning)}${this._washLayer()}${wxAlert(this, this._config && this._config.warnings)}${this._clockLayer()}${this._glow()}`;
  }

  // --- voice clock: timer and alarm screens --------------------------------
  // option `clock`: an area id whose helpers the "Voice Timers and Alarms" automations drive:
  // timer.<a>_timer, input_number.<a>_timer_length (seconds, for Reset), input_datetime.<a>_alarm_time,
  // input_boolean.<a>_alarm (set) and input_select.<a>_ringing (Off / Timer / Alarm).
  // A running or ringing timer and a ringing alarm take the whole screen until they're done;
  // a newly set alarm shows for 8 seconds and goes.
  _ck() {
    const a = this._config && this._config.clock;
    if (!a) return null;
    const s = (d, n) => this._st(`${d}.${a}_${n}`);
    const ring = s("input_select", "ringing");
    return { a, timer: s("timer", "timer"), len: s("input_number", "timer_length"), at: s("input_datetime", "alarm_time"),
             armed: s("input_boolean", "alarm"), ring: ring ? ring.state : "Off" };
  }

  _ckWatch() {
    const c = this._ck();
    if (!c) return;
    const t = c.timer && c.timer.state;
    const live = t === "active" || c.ring !== "Off";
    if (live && !this._ckTick) { this._ckNow = Date.now(); this._ckTick = setInterval(() => { this._ckNow = Date.now(); }, 1000); }
    if (!live && this._ckTick) { clearInterval(this._ckTick); this._ckTick = null; }
    if (c.ring === "Alarm") this._ckRangAt = Date.now();
    // an alarm being set (or moved) while this screen is up shows it for 8 seconds
    const key = c.armed && c.armed.state === "on" && c.at ? `${c.at.state}|${c.armed.last_changed}` : null;
    if (key !== this._ckSeen) {
      const first = this._ckSeen === undefined;
      this._ckSeen = key;
      if (!first && key && c.ring === "Off") {
        this._ckShow = { snoozed: Date.now() - (this._ckRangAt || 0) < 5000 };
        clearTimeout(this._ckShowTimer);
        this._ckShowTimer = setTimeout(() => { this._ckShow = null; }, 8000);
      } else if (!key) { this._ckShow = null; }
    }
  }

  _ckDur(s) {
    s = Math.max(0, Math.round(s));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`;
  }
  // digits as big as the screen allows: Amazon Ember Display 800 digits are 0.6em wide, colons 0.31em
  _ckFit(text, extra = 0) {
    const s = String(text);
    const em = [...s].reduce((w, ch) => w + (ch === ":" ? 0.34 : 0.62), 0) + extra;
    return `font-size:min(44vh, ${(58 / em).toFixed(2)}vw)`;
  }
  _ckSecs(hms) {
    const p = String(hms || "0:0:0").split(":").map(Number);
    return (p[0] || 0) * 3600 + (p[1] || 0) * 60 + (p[2] || 0);
  }

  _clockLayer() {
    const c = this._ck();
    if (!c || !this.hass) return nothing;
    const tm = c.timer, ts = tm ? tm.state : "idle";
    // a running or paused timer knows its own length; once it has rung, HA resets that, so the
    // length helper (written by whatever started it) is the fallback for "Time's up" and Reset
    const length = c.len ? Number(c.len.state) || 0 : 0;
    const own = tm && (tm.state === "active" || tm.state === "paused") ? this._ckSecs(tm.attributes.duration) : 0;
    const total = own || length;
    const ringing = c.ring !== "Off";
    // a dark bedroom keeps the night clock's red; a ringing screen is bright to wake you
    const dark = this._night() && !ringing;
    const cls = `screen ck ${dark ? "ck-night" : ""}`;
    const now = this._ckNow || Date.now();
    const stop = (e) => {
      e.stopPropagation();
      if (ringing) this._call("input_select", "select_option", { entity_id: `input_select.${c.a}_ringing`, option: "Off" });
      else this._call("timer", "cancel", { entity_id: `timer.${c.a}_timer` });
    };
    const reset = (e) => {
      e.stopPropagation();
      if (!total) return;
      if (ringing) this._call("input_select", "select_option", { entity_id: `input_select.${c.a}_ringing`, option: "Off" });
      this._call("timer", "start", { entity_id: `timer.${c.a}_timer`, duration: total });
    };
    const btn = (label, icon, fn, main) => html`
      <button class="ck-btn ${main ? "main" : ""}" @click=${fn}><ha-icon icon=${icon}></ha-icon>${label}</button>`;

    if (c.ring === "Alarm") {
      const d = new Date(now);
      const [h, mm] = this._time(d).split(":");
      return html`
        <div class=${cls}>
          <div class="ck-top">
            <div class="ck-label"><ha-icon icon="mdi:alarm"></ha-icon>Alarm</div>
            <div class="ck-digits ring" style=${this._ckFit(h + ":" + mm)}>${h}<span class="ck-colon">:</span>${mm}</div>
          </div>
          <div class="ck-btns">
            ${btn("Stop", "mdi:stop", stop)}
            ${btn("Snooze", "mdi:alarm-snooze", (e) => { e.stopPropagation();
              this._call("script", "voice_clock_snooze", { area: c.a }); }, true)}
          </div>
        </div>`;
    }

    if (c.ring === "Timer" || ts === "active" || ts === "paused") {
      const left = c.ring === "Timer" ? 0
        : ts === "paused" ? this._ckSecs(tm.attributes.remaining)
        : (new Date(tm.attributes.finishes_at).getTime() - now) / 1000;
      const txt = this._ckDur(Math.ceil(left - 0.05));
      const pct = total ? Math.max(0, Math.min(100, (left / total) * 100)) : 0;
      const label = c.ring === "Timer" ? "Time's up" : ts === "paused" ? "Paused" : "Timer";
      const toggle = (e) => {
        e.stopPropagation();
        if (ts === "active") this._call("timer", "pause", { entity_id: `timer.${c.a}_timer` });
        else if (ts === "paused") this._call("timer", "start", { entity_id: `timer.${c.a}_timer` });
      };
      // the time left fills the screen from the left as a panel that shrinks as it runs
      // (StandBy-style), under the usual label, digits and Reset / Stop
      return html`
        <div class="${cls} ck-fillmode">
          <div class="ck-fill" style="width:${pct}%"></div>
          <div class="ck-top">
            <div class="ck-label"><ha-icon icon=${c.ring === "Timer" ? "mdi:bell-ring" : "mdi:timer-outline"}></ha-icon>${label}
              ${total && c.ring !== "Timer" ? html`<span class="ck-of">of ${this._ckDur(total)}</span>` : nothing}</div>
            <div class="ck-digits ${c.ring === "Timer" ? "ring" : ""} ${ts === "paused" ? "paused" : ""}"
                 style=${this._ckFit(txt)} @click=${toggle}>${txt}</div>
          </div>
          <div class="ck-btns">
            ${btn("Reset", "mdi:restore", reset)}
            ${btn("Stop", "mdi:stop", stop, true)}
          </div>
        </div>`;
    }

    if (this._ckShow && c.at && c.armed && c.armed.state === "on") {
      const at = new Date(c.at.state.replace(" ", "T"));
      const [h, mm] = this._time(at).split(":");
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const days = Math.round((new Date(at.getFullYear(), at.getMonth(), at.getDate()) - today) / 864e5);
      const day = days === 0 ? "Today" : days === 1 ? "Tomorrow" : at.toLocaleDateString("en-AU", { weekday: "long" });
      const mins = Math.max(0, Math.round((at - Date.now()) / 6e4));
      const inTxt = mins < 60 ? `in ${mins} min` : `in ${Math.floor(mins / 60)} h${mins % 60 ? ` ${mins % 60} min` : ""}`;
      return html`
        <div class=${cls} @click=${() => { clearTimeout(this._ckShowTimer); this._ckShow = null; }}>
          <div class="ck-top">
            <div class="ck-label"><ha-icon icon=${this._ckShow.snoozed ? "mdi:alarm-snooze" : "mdi:alarm-check"}></ha-icon>
              ${this._ckShow.snoozed ? "Snoozed" : "Alarm set"}</div>
            <div class="ck-digits" style=${this._ckFit(h + ":" + mm, 0.5)}>${h}<span class="ck-colon">:</span>${mm}<span class="ck-ampm">${at.getHours() < 12 ? "am" : "pm"}</span></div>
          </div>
          <div class="ck-when">${day}<span>${inTxt}</span></div>
        </div>`;
    }
    return nothing;
  }

  // option `nowplaying`: the screen's own speaker. Music on it (cast from Spotify or started
  // anywhere) takes the whole screen like the timer, and stays until it stops or is closed
  // with the chevron; the idle return (`nowplaying_return` s, else `idle`) brings it back while it's still playing, and a pause
  // lets it go after `idle`. Sleep Sounds and a dark room never show it.
  _npEnt() {
    const id = this._config && this._config.nowplaying;
    const e = id && this._st(id);
    if (!e || !["playing", "paused"].includes(e.state)) return null;
    const a = e.attributes;
    if (!a.media_title || TRACK_ART[a.media_title] || String(a.media_content_id || "").includes("/local/sounds/")) return null;
    return e;
  }

  _npWatch() {
    const e = this._npEnt(), st = e ? e.state : "off";
    if (st === "playing" && this._npWas !== "playing") this._npHidden = false;
    if (st === "paused" && this._npWas === "playing") {
      clearTimeout(this._npPause);
      this._npPause = setTimeout(() => {
        const x = this._npEnt();
        if (!x || x.state !== "playing") this._npHidden = true;
      }, this._config.idle * 1000);
    }
    this._npWas = st;
    const live = st === "playing" && !this._npHidden;
    if (live && !this._npTick) { this._npNow = Date.now(); this._npTick = setInterval(() => { this._npNow = Date.now(); }, 1000); }
    if (!live && this._npTick) { clearInterval(this._npTick); this._npTick = null; }
  }

  // .mq text wider than its box scrolls to the end and back, at about 40px a second
  _marquee() {
    const els = this.renderRoot && this.renderRoot.querySelectorAll(".mq");
    if (!els || !els.length) return;
    requestAnimationFrame(() => els.forEach((el) => {
      const dx = Math.max(0, el.firstElementChild.scrollWidth - el.clientWidth);
      const key = dx > 2 ? String(Math.round(dx)) : "";
      if (el.dataset.dx === key) return;
      el.dataset.dx = key;
      el.classList.toggle("run", !!key);
      el.style.setProperty("--dx", `-${Math.round(dx)}px`);
      el.style.setProperty("--t", `${Math.max(6, dx / 40 / 0.64 + 2).toFixed(1)}s`);
    }));
  }

  // the music screen's accent: the album art's strongest colour, lifted to read on the dark
  // ground (orange until it loads, and for grey or unreadable art)
  _npAccent(pic) {
    if (!pic) return null;
    if (this._npPic === pic) return this._npCol;
    this._npPic = pic;
    this._npCol = null;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (this._npPic !== pic) return;
      try {
        // 64px with no smoothing: a scaled-down cover blends thin colour (lines, type) into the ground
        const n = 64, cv = document.createElement("canvas");
        cv.width = cv.height = n;
        const cx = cv.getContext("2d");
        cx.imageSmoothingEnabled = false;
        cx.drawImage(img, 0, 0, n, n);
        const d = cx.getImageData(0, 0, n, n).data, bins = {};
        for (let i = 0; i < d.length; i += 4) {
          const [h, sat, l] = rgbToHsl(d[i], d[i + 1], d[i + 2]);
          if (l < 0.12 || l > 0.92 || sat < 0.25) continue;
          const k = Math.round(h / 20) % 18, w = sat * sat * (1 - Math.abs(l - 0.5));
          const b = bins[k] || (bins[k] = { w: 0, x: 0, y: 0, s: 0 });
          const rad = h * Math.PI / 180;   // hue is circular: average it as a vector so 355 and 5 make 0
          b.w += w; b.x += Math.cos(rad) * w; b.y += Math.sin(rad) * w; b.s += sat * w;
        }
        const best = Object.values(bins).sort((x, y) => y.w - x.w)[0];
        if (!best || best.w < n * n * 0.01) return;
        const h = (Math.atan2(best.y, best.x) * 180 / Math.PI + 360) % 360, sat = Math.max(0.55, best.s / best.w);
        this._npCol = { hot: `hsl(${h.toFixed(0)} ${(sat * 100).toFixed(0)}% 64%)`, on: "#120d08" };
        this.requestUpdate();
      } catch (e) { /* cross-origin art: keep orange */ }
    };
    img.src = pic;
    return null;
  }

  _npLayer() {
    if (this._npHidden || this._wx || !this.hass || this._night()) return nothing;
    const e = this._npEnt();
    if (!e) return nothing;
    const a = e.attributes, id = e.entity_id, playing = e.state === "playing";
    const pic = this._pic(a);
    const col = this._npAccent(pic);
    const dur = a.media_duration || 0;
    let pos = a.media_position || 0;
    if (playing && a.media_position_updated_at) pos += ((this._npNow || Date.now()) - new Date(a.media_position_updated_at).getTime()) / 1000;
    pos = Math.max(0, dur ? Math.min(dur, pos) : pos);
    const src = String(a.app_name || a.source || "").replace(/\s*\(.*\)$/, "").replace(/ Connect$/, "");
    const call = (svc, d = {}) => (ev) => { ev.stopPropagation(); this._call("media_player", svc, Object.assign({ entity_id: id }, d)); };
    const b = (icon, fn, cls = "") => html`<button class="np-btn ${cls}" @click=${fn}><ha-icon icon=${icon}></ha-icon></button>`;
    return html`
      <div class="screen np" style=${col ? `--np-hot:${col.hot};--np-on:${col.on}` : ""}>
        ${pic ? html`<div class="np-blur" style="background-image:url('${pic}')"></div>` : nothing}
        <div class="np-art" style=${pic ? `background-image:url('${pic}')` : ""}>
          ${pic ? nothing : html`<ha-icon icon="mdi:music-note"></ha-icon>`}</div>
        <div class="np-side">
          <div class="np-head">
            <div class="np-src"><ha-icon icon=${playing ? "mdi:music" : "mdi:pause"}></ha-icon>${playing ? (src || "Now playing") : "Paused"}</div>
            ${b("mdi:chevron-down", (ev) => { ev.stopPropagation(); this._npHidden = true; this._poke(); }, "x")}
          </div>
          <div class="np-title mq"><span>${a.media_title}</span></div>
          <div class="np-artist mq"><span>${a.media_artist || ""}</span></div>
          ${dur ? html`
            ${wave(pos / dur, playing, "np-track")}
            <div class="np-times"><span>${this._ckDur(pos)}</span><span>-${this._ckDur(dur - pos)}</span></div>` : nothing}
          <div class="np-ctl">
            ${b("mdi:skip-previous", call("media_previous_track"))}
            ${b(playing ? "mdi:pause" : "mdi:play", call("media_play_pause"), "main")}
            ${b("mdi:skip-next", call("media_next_track"))}
          </div>
        </div>
      </div>`;
  }

  // voice: a blue glow round the screen edge while the Assist satellite (`voice_satellite`)
  // is listening, processing or answering, like the light ring on an Echo
  _glow() {
    const id = this._config && this._config.voice_satellite;
    // a Cast receiver (the Nest Hub showing the same dashboard) has no microphone of its own, so it
    // never glows for the screen whose satellite this is
    if (!id || /CrKey/.test(navigator.userAgent)) return nothing;
    const e = this._st(id);
    const st = e && ["listening", "processing", "responding"].includes(e.state) ? e.state : null;
    return st ? html`<div class="va-glow ${st}"></div>` : nothing;
  }

  _screen() {
    if (!this.hass || !this._config) return nothing;
    if (this._uncovered) {
      return html`<button class="restore" @click=${() => { this._uncovered = false; }}>
        <ha-icon icon="mdi:fullscreen"></ha-icon></button>`;
    }
    if (this._wx) return this._wxPage();
    if (this._config.photo_screen) return html`<div class="screen tablet on-photo">${this._photoScreen()}</div>`;
    const photos = this._page === "photos";
    if (photos && this._night()) return this._nightClock();
    if (photos && this._config.photo_clock && this._config.photos) {
      return html`<div class="screen tablet on-photo">${this._photoClock()}</div>`;
    }
    const sw = this._swipePages();
    if (sw) {
      return html`
        <div class="screen tablet swipe">
          ${this._pgStrip(sw)}
          ${this._topRight(false)}
          ${this._pop ? this._popSheet() : nothing}
          ${this._light ? this._lightSheet() : nothing}
        </div>`;
    }
    return html`
      <div class="screen tablet ${photos ? "on-photo" : ""}">
        ${photos ? this._photos() : nothing}
        ${this._dock()}
        ${photos ? nothing : html`<main class="page">${tabletPage(this)}</main>`}
        ${this._topRight(photos)}
        ${this._pop ? this._popSheet() : nothing}
        ${this._light ? this._lightSheet() : nothing}
      </div>`;
  }

  // the bedside at night: a big red clock on black, nothing else; a tap wakes the dock on Lights.
  // It drifts a few pixels each minute so nothing sits on the same pixels all night.
  _nightClock() {
    const d = this._now, m = d.getMinutes();
    const [h, mm] = this._time(d).split(":");
    const date = d.toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
    return html`
      <div class="screen night" @click=${() => this._go(this._swipePages() ? "home" : "controls")}>
        <div class="night-face" style="transform:translate(${(m * 7) % 25 - 12}px, ${(m * 5) % 17 - 8}px)">
          <div class="night-time">${h}<span class="night-colon">:</span>${mm}</div>
          <div class="night-date">${date}</div>
        </div>
      </div>`;
  }

  // the full-screen forecast a voice question opens: one day (with its hours when the
  // hourly forecast reaches it) or the days asked for side by side. A tap closes it.
  _wxPage() {
    const ymd = (x) => this._ymd(new Date(x.datetime));
    const today = this._ymd(new Date()), tmrw = this._ymd(new Date(Date.now() + 864e5));
    const daily = this._daily || [];
    const want = this._wx.dates.length ? this._wx.dates : [today];
    const days = daily.filter((f) => want.includes(ymd(f)));
    const label = (f, short) => {
      const k = ymd(f), d = new Date(f.datetime);
      if (k === today) return "Today";
      if (k === tmrw && !short) return "Tomorrow";
      return d.toLocaleDateString("en-AU", short ? { weekday: "short" } : { weekday: "long", day: "numeric", month: "short" });
    };
    const icon = (c) => (WEATHER[c] || WEATHER.cloudy);
    const night = this._night() ? "#a8231b" : "";   // the red night page keeps one-colour glyphs
    const rain = (f) => (f.precipitation >= 0.2 ? `${f.precipitation < 1 ? "<1" : Math.round(f.precipitation)} mm` : "");
    const close = () => { clearTimeout(this._wxTimer); this._wx = null; };
    let body;
    if (!days.length) {
      body = html`<div class="wx-none">No forecast</div>`;
    } else if (!this._wx.week || days.length === 1) {
      const f = days[0], k = ymd(f), [ic, name, col] = icon(f.condition);
      const now = Date.now() - 36e5;
      const hours = (this._hourly || []).filter((h) => ymd(h) === k && new Date(h.datetime) >= now)
        .filter((h, i) => i % 3 === 0).slice(0, 6);
      const ch = this._chance, pct = ch && ch.daily[k];
      const hpct = (h) => { const d = new Date(h.datetime); return ch && ch.hourly[`${this._ymd(d)}T${String(d.getHours()).padStart(2, "0")}`]; };
      body = html`
        <div class="wx-day">
          <div class="wx-main">
            <div class="wx-label">${label(f)}</div>
            ${this._wxIcon(f.condition, "wx-big", night)}
            <div class="wx-name">${name}</div>
          </div>
          <div class="wx-side">
            <div class="wx-temps"><span class="wx-hi">${this._deg(f.temperature)}</span>
              <span class="wx-lo">${this._deg(f.templow)}</span></div>
            <div class="wx-facts">
              ${typeof pct === "number" ? html`<span><ha-icon icon="mdi:umbrella"></ha-icon>${pct}% chance</span>` : nothing}
              ${rain(f) ? html`<span><ha-icon icon="mdi:water"></ha-icon>${rain(f)}</span>` : html`<span><ha-icon icon="mdi:water-off"></ha-icon>Dry</span>`}
              ${typeof f.wind_speed === "number" ? html`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${Math.round(f.wind_speed)} km/h</span>` : nothing}
              ${typeof f.uv_index === "number" ? html`<span><ha-icon icon="mdi:sun-wireless"></ha-icon>UV ${Math.round(f.uv_index)}</span>` : nothing}
            </div>
            ${hours.length > 1 ? html`
              <div class="wx-hours">${hours.map((h) => html`
                <div class="wx-hour">
                  <span>${this._ampm(new Date(h.datetime))}</span>
                  ${this._wxIcon(h.condition, "", night)}
                  <b>${this._deg(h.temperature)}</b>
                  ${typeof hpct(h) === "number" ? html`<i class="wx-pct">${hpct(h)}%</i>` : nothing}
                </div>`)}</div>` : nothing}
          </div>
        </div>`;
    } else {
      body = html`
        <div class="wx-week" style="grid-template-columns:repeat(${days.length}, minmax(0, 1fr))">
          ${days.map((f) => { const [ic, name, col] = icon(f.condition); return html`
            <div class="wx-col">
              <span class="wx-dow">${label(f, true)}</span>
              ${this._wxIcon(f.condition, "", night)}
              <span class="wx-cname">${name}</span>
              <b class="wx-chi">${this._deg(f.temperature)}</b>
              <span class="wx-clo">${this._deg(f.templow)}</span>
              <span class="wx-crain">${rain(f) || "\u00a0"}</span>
            </div>`; })}
        </div>`;
    }
    return html`<div class="screen wx-screen ${this._night() ? "wx-night" : ""}" @click=${close}>${body}</div>`;
  }

  _topRight(onPhoto) {
    const w = this._st(this._config.weather);
    const cond = w ? this._cond(w) : null;
    const t = w && w.attributes.temperature;
    const [down, up] = this._holdToUncover();
    return html`
      <div class="topright ${onPhoto ? "on-photo" : ""}"
           @pointerdown=${down} @pointerup=${up} @pointerleave=${up}>
        ${this._page === "home" && this._swipePages() ? nothing : this._washer()}
        ${cond ? html`${this._wxIcon(w.state, "wx")}
          <span class="temp">${this._deg(t)}</span>` : nothing}
        <span class="clock">${this._time(this._now)}</span>
      </div>
      ${onPhoto ? this._npLine() : nothing}`;
  }

  // the washing machine bubble, beside the clock: `washer: {entity, started}`. The entity is an
  // input_select (idle/running/done) kept by the washing machine automation; the bubble shows
  // only while it's running (drum turning, minutes since `started`) or done (pulsing until the door opens).
  _washer() {
    const w = this._config.washer;
    const e = w && this._st(w.entity);
    if (!e || !["running", "done"].includes(e.state)) return nothing;
    const run = e.state === "running";
    let label = "Washing done";
    if (run) {
      const s = w.started && this._st(w.started);
      const t0 = s ? new Date(s.state.replace(" ", "T")) : null;
      const min = t0 && !isNaN(t0) ? Math.max(0, Math.floor((this._now - t0) / 60000)) : null;
      label = min == null ? "Washing" : min < 60 ? `Washing · ${min} min` : `Washing · ${Math.floor(min / 60)} h ${min % 60} min`;
    }
    const icon = svg`<svg class="wm-ico" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="2" width="18" height="20" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.7"></rect>
        <line x1="3" y1="7" x2="21" y2="7" stroke="currentColor" stroke-width="1.4"></line>
        <circle cx="6.6" cy="4.6" r="0.9" fill="currentColor"></circle><circle cx="9.4" cy="4.6" r="0.9" fill="currentColor"></circle>
        <circle cx="12" cy="14.5" r="5.4" fill="none" stroke="currentColor" stroke-width="1.6"></circle>
        <g class="wm-drum">
          <path d="M8.2 15.4 Q10 13.4 12 15.2 T15.8 15.1 L15.6 16.6 Q13.6 18.6 10.8 18.1 Q8.9 17.6 8.2 15.4 Z" fill="currentColor" opacity="0.55"></path>
          <circle cx="10.4" cy="12.4" r="0.9" fill="currentColor" opacity="0.8"></circle>
          <circle cx="14.2" cy="12.9" r="0.7" fill="currentColor" opacity="0.8"></circle>
        </g>
        ${run ? nothing : svg`<path d="M9.6 14.6 l1.7 1.7 l3.3 -3.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>`}
      </svg>`;
    return html`<button class="wm ${run ? "wm-run" : "wm-done"}" @pointerdown=${(ev) => ev.stopPropagation()}
        @click=${(ev) => { ev.stopPropagation(); this._open(w.entity); }}>${icon}<span>${label}</span></button>`;
  }

  // the forgotten-washing alert: `washer.alert` (an input_boolean the automation switches on at
  // each reminder, and off when the door opens or a new cycle starts) takes the whole screen in a
  // pulsing orange-to-red glow until someone taps Got it. Over music; under a timer or alarm.
  // Never in a dark room (the night clock stays).
  _washLayer() {
    const w = this._config && this._config.washer;
    const a = w && w.alert && this._st(w.alert);
    if (!a || a.state !== "on" || !this.hass || this._night()) return nothing;
    const e = this._st(w.entity);
    const since = e && e.state === "done" ? new Date(e.last_changed) : null;
    const min = since ? Math.max(0, Math.floor((this._now - since) / 60000)) : null;
    const ago = min == null ? "" : min < 60 ? `Finished ${min} min ago`
      : `Finished ${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""} ago`;
    const dismiss = (ev) => {
      ev.stopPropagation();
      this._call("input_boolean", "turn_off", { entity_id: w.alert });
    };
    const icon = svg`<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="2" width="18" height="20" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
        <line x1="3" y1="7" x2="21" y2="7" stroke="currentColor" stroke-width="1.2"></line>
        <circle cx="6.6" cy="4.6" r="0.85" fill="currentColor"></circle><circle cx="9.4" cy="4.6" r="0.85" fill="currentColor"></circle>
        <circle cx="12" cy="14.5" r="5.4" fill="none" stroke="currentColor" stroke-width="1.4"></circle>
        <g class="wa-drum">
          <path d="M8.2 15.4 Q10 13.4 12 15.2 T15.8 15.1 L15.6 16.6 Q13.6 18.6 10.8 18.1 Q8.9 17.6 8.2 15.4 Z" fill="currentColor" opacity="0.6"></path>
          <circle cx="10.4" cy="12.4" r="0.8" fill="currentColor" opacity="0.85"></circle>
          <circle cx="14.2" cy="12.9" r="0.65" fill="currentColor" opacity="0.85"></circle>
        </g>
      </svg>`;
    return html`
      <div class="screen wa" @pointerdown=${(ev) => ev.stopPropagation()}>
        <div class="wa-top">
          <div class="wa-label"><ha-icon icon="mdi:washing-machine-alert"></ha-icon>Washing machine</div>
          ${icon}
        </div>
        <div class="wa-text">
          <div class="wa-title">The washing's still in there</div>
          ${ago ? html`<div class="wa-sub">${ago}</div>` : nothing}
        </div>
        <button class="wa-btn" @click=${dismiss}><ha-icon icon="mdi:check"></ha-icon>Got it</button>
      </div>`;
  }

  // under the clock on photos: what the `nowplaying` speaker is playing; a tap opens it full screen
  _npLine() {
    const e = this._npEnt();
    if (!e) return nothing;
    const a = e.attributes;
    return html`
      <button class="np-line" @click=${(ev) => { ev.stopPropagation(); this._npHidden = false; }}>
        <ha-icon icon=${e.state === "playing" ? "mdi:music" : "mdi:pause"}></ha-icon>
        <span class="np-line-text"><b class="mq"><span>${a.media_title}</span></b>${a.media_artist ? html`<span class="mq"><span>${a.media_artist}</span></span>` : nothing}</span>
      </button>`;
  }

  // holding for 1.5s uncovers HA underneath, for edit mode
  _holdToUncover() {
    let hold;
    return [() => { hold = setTimeout(() => { fireHaptic("medium"); this._uncovered = true; }, 1500); }, () => clearTimeout(hold)];
  }

  // --- status pills: who's home, then anything that needs a look ---------------
  // People are always shown; the rest appear only while their entity is in `when` (default "on").
  _status() {
    const pills = (this._config.status || []).map((x) => {
      if (x.sound) return nothing;   // drawn after the readings, below
      if (x.weather) return wxPill(this, x);   // always shown: temperature and condition, or the warning
      const e = this._st(x.entity);
      if (!e) return nothing;
      if (x.person) {
        const home = e.state === "home";
        return html`
          <button class="tab st ${home ? "st-home" : "st-away"}" @click=${() => this._open(x.entity)}>
            <ha-icon icon=${home ? "mdi:home-account" : "mdi:account-arrow-right-outline"}></ha-icon>
            <span>${home ? x.name : `${x.name} away`}</span></button>`;
      }
      if (x.security) return secPill(this, x);
      if (x.count) return nothing;   // drawn after the readings, below
      if (e.state !== (x.when || "on")) return nothing;
      const tap = x.toggle ? () => this._call("homeassistant", "toggle", { entity_id: x.entity })
        : () => this._open(x.entity);
      return html`
        <button class="tab st ${x.tone || "warn"}" @click=${tap}>
          <ha-icon icon=${x.icon}></ha-icon><span>${x.name}</span></button>`;
    });
    // each reading covers the whole house: every room's sensor, shown low–high like Apple Home
    const air = (this._config.status_air || []).map((x) => {
      const e = this._st(x.entity);
      if (!e) return nothing;
      const vals = (x.sources || [{ entity: x.entity }]).map((src) => {
        const s = this._st(src.entity);
        return s ? Number(src.attr ? s.attributes[src.attr] : s.state) : NaN;
      }).filter((v) => isFinite(v)).map((v) => Math.round(v));
      if (!vals.length) return nothing;
      const lo = Math.min(...vals), hi = Math.max(...vals);
      return html`
        <button class="tab st reading" @click=${() => this._open(x.entity)}>
          <ha-icon icon=${x.icon} style="color:${x.color || "var(--accent)"}"></ha-icon>
          <span>${lo === hi ? lo : `${lo}–${hi}`}${x.unit != null ? x.unit : (e.attributes.unit_of_measurement || "")}</span>
          <small>${x.name}</small></button>`;
    });
    // `count` pills come last and are always shown: a number in its own colour (GTA VI play time),
    // or the colour of the playthrough its game pop-up shows
    const pillColor = (x) => {
      const g = ((x.popup && x.popup.sections) || []).find((s) => s.type === "game" && s.playthroughs);
      return (g && gmColor(g)) || x.color || "var(--accent)";
    };
    const counts = (this._config.status || []).filter((x) => x.count).map((x) => {
      const e = this._st(x.entity);
      const v = e ? Number(e.state) + this._gameLive(x, e).h : NaN;
      if (!isFinite(v)) return nothing;
      const text = e.attributes.unit_of_measurement === "h"
        ? `${Math.floor(v)}h${Math.round((v % 1) * 60) ? ` ${Math.round((v % 1) * 60)}m` : ""}` : `${Math.round(v)}`;
      return html`
        <button class="tab st count" style="--pill:${pillColor(x)}" @click=${() => this._open(x.entity)}>
          <ha-icon icon=${x.icon || e.attributes.icon}></ha-icon><span>${text}</span><small>${x.name}</small></button>`;
    });
    // `sound` pills play a file on the device showing the dashboard, not on a speaker in the house
    const sounds = (this._config.status || []).filter((x) => x.sound).map((x) => {
      const on = pillSound.playing(x);
      return html`
        <button class="tab st sound ${on ? "accent" : ""}" aria-pressed=${on ? "true" : "false"} @click=${() => pillSound.toggle(x, this._u(x.sound))}>
          <ha-icon icon=${on ? "mdi:stop" : x.icon || "mdi:volume-high"}></ha-icon><span>${x.name}</span></button>`;
    });
    return html`<div class="status">${pills}${air}${sounds}${counts}</div>`;
  }

  // tap does onTap, a still 500ms hold does onHold (see _lightTile for why it's this careful)
  _tapHold(key, onTap, onHold) {
    const P = () => this._press || {};
    const up = () => clearTimeout(P().timer);
    const down = (ev) => {
      up();
      // a touch that stops a scroll is just stopping it: no sheet, no toggle
      const scrolling = performance.now() - (this._scrolledAt || 0) < 250;
      const p = this._press = { id: key, held: scrolling, x0: ev.clientX, y0: ev.clientY };
      if (scrolling) return;
      p.timer = setTimeout(() => {
        if (performance.now() - (this._scrolledAt || 0) < 500) return;
        p.held = true; fireHaptic("medium"); onHold();
      }, 500);
    };
    const move = (ev) => { const p = P(); if (Math.abs(ev.clientX - p.x0) > 8 || Math.abs(ev.clientY - p.y0) > 8) up(); };
    const click = () => { const p = P(); if (p.id === key && p.held) return; onTap(); };
    return { down, move, up, click };
  }

  // a small light tile: tap toggles, hold for the full controls
  _lightTile(l) {
    const e = this._st(l.entity);
    if (!e) return nothing;
    const on = e.state === "on";
    const pct = on ? Math.round((e.attributes.brightness || 255) / 2.55) : 0;
    const toggle = () => this._call("light", "toggle", { entity_id: l.entity });
    const label = html`<span class="tile-text"><span class="tile-name">${l.name || e.attributes.friendly_name}</span>
          <span class="muted">${on ? (pct >= 100 ? "On" : `On · ${pct}%`) : e.state === "unavailable" ? "Unavailable" : "Off"}</span></span>`;
    // the phone's native tiles work like HA's own tile card: the icon toggles, the rest opens the sheet
    if (this._iconToggles) {
      return html`
        <button class="card tile light-tile ${on ? "on" : ""}" @click=${() => this._openLight(l.entity)}>
          <span class="tile-ico tap" role="button" title=${on ? "Turn off" : "Turn on"}
                @click=${(ev) => { ev.stopPropagation(); fireHaptic("light"); toggle(); }}><ha-icon icon=${l.icon || "mdi:lightbulb"}></ha-icon></span>
          ${label}
        </button>`;
    }
    // Everywhere else: tap toggles, hold opens the sheet. A hold only counts if the finger stays put. Scrolling over a tile used to
    // open its sheet: iOS doesn't always send pointercancel when a scroll takes
    // over, and a finger that stops momentum scrolling lands as a fresh press.
    // Press state lives on the card, not in this render: HA re-renders on every
    // state change, and a fresh closure mid-press forgot the hold and toggled anyway.
    const { down, move, up, click } = this._tapHold(l.entity, toggle, () => this._openLight(l.entity));
    return html`
      <button class="card tile light-tile ${on ? "on" : ""}" @pointerdown=${down} @pointermove=${move}
              @pointerup=${up} @pointerleave=${up} @pointercancel=${up}
              @click=${click}>
        <span class="tile-ico"><ha-icon icon=${l.icon || "mdi:lightbulb"}></ha-icon></span>
        ${label}
      </button>`;
  }

  // --- pop-ups: ha-phone's Bubble Card pop-ups as sheets in this look ------------
  // config.popups[id] = {title, icon, sections}; config.links[entity] = id says which
  // tap opens which sheet. Anything without a link falls back to HA's more-info.
  _open(entityId) {
    const w = washerOf(this._config);
    if (entityId === w.entity) {
      fireHaptic("light");
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __washer: washerPopup(w) }) });
      this._pop = "__washer";
      this._loadHistory(this._config.popups.__washer);
      return;
    }
    const sec = (this._config.status || []).find((x) => x.security && x.entity === entityId);
    if (sec) {
      fireHaptic("light");
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __security: securityPopup(sec) }) });
      this._pop = "__security";
      return;
    }
    const id = this._links()[entityId];
    if (String(entityId).startsWith("weather.") && !(id && this._config.popups[id])) {
      fireHaptic("light");
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __weather: weatherPopup() }) });
      this._pop = "__weather";
      return;
    }
    if (!id || !this._config.popups[id]) { this._fallbackOpen({ entity: entityId }); return; }
    fireHaptic("light");
    this._pop = id;
    this._loadHistory(this._config.popups[id]);
  }

  async _loadHistory(p) {
    p.sections.filter((s) => s.type === "game").forEach((s) => this._loadGame(s.entity));
    const graphs = p.sections.filter((s) => s.type === "graph" || s.type === "multigraph");
    if (!graphs.length) return;
    // a multigraph line can be an attribute (the heat pump's own reading); those need attributes in the history
    const series = graphs.flatMap((s) => s.series || [{ entity: s.entity }]);
    const plain = [...new Set(series.filter((x) => !x.attr).map((x) => x.entity))];
    const withAttr = [...new Set(series.filter((x) => x.attr).map((x) => x.entity))];
    const hours = Math.max(...graphs.map((s) => s.hours || 168));
    const start = new Date(Date.now() - hours * 3600 * 1000).toISOString();
    // without end_time HA returns only the first day after start
    const q = (ids, extra) => this.hass.callApi("GET", `history/period/${start}?filter_entity_id=${ids.join(",")}`
      + `&end_time=${new Date().toISOString()}${extra}`);
    try {
      const [r1, r2] = await Promise.all([plain.length ? q(plain, "&minimal_response&no_attributes") : [],
        withAttr.length ? q(withAttr, "&significant_changes_only=0") : []]);
      const hist = Object.assign({}, this._hist);
      r1.forEach((list) => {
        if (!list.length) return;
        hist[list[0].entity_id] = list.map((x) => [new Date(x.last_changed).getTime(), Number(x.state)])
          .filter((x) => !isNaN(x[1]));
      });
      r2.forEach((list) => {
        if (!list.length) return;
        const id = list[0].entity_id;
        series.filter((x) => x.entity === id && x.attr).forEach((x) => {
          hist[`${id}|${x.attr}`] = list.map((h) => [new Date(h.last_updated || h.last_changed).getTime(),
            Number((h.attributes || {})[x.attr])]).filter((h) => !isNaN(h[1]));
        });
      });
      this._hist = hist;
    } catch (e) { console.warn("overlook-show: history", e); }
  }

  _popSheet() {
    const p = this._config.popups[this._pop];
    if (!p) return nothing;
    // a camera or a tile's details, opened from another pop-up, close back to it, shrinking into the tile;
    // anything else slides away (now: the sheet has already been swiped off)
    const close = (now) => {
      const sub = this._pop === "__camera" || this._pop === "__detail";
      const back = sub && this._popBack, ret = this._popReturn;
      this._popBack = this._popReturn = null;
      if (!back) { this._closeSheet(() => { this._pop = null; }, now); return; }
      const sheet = this.renderRoot.querySelector(".pop");
      if (now && sheet) {
        // swiped off: put the sheet back and slide the Security pop-up up again
        sheet.style.transition = sheet.style.transform = "";
        if (sheet.parentElement) sheet.parentElement.style.opacity = "";
        this._pop = back;
        this.updateComplete.then(() => this._sheetIn(sheet));
        return;
      }
      this._morph(sheet && sheet.querySelector(".sec-cams.one .sec-cam, .dt-hero"), () => { this._pop = back; }, ret, true);
    };
    return html`
      <div class="scrim pop-scrim ${this._closing ? "closing" : ""}" @click=${() => close()} @touchmove=${(ev) => { if (ev.target === ev.currentTarget) ev.preventDefault(); }}>
        <div class="sheet pop" @click=${(ev) => ev.stopPropagation()}
             @touchstart=${(ev) => this._swStart(ev, close)} @touchmove=${(ev) => this._swMove(ev)} @touchend=${() => this._swEnd()} @touchcancel=${() => this._swEnd(true)}>
          <div class="grabber"></div>
          <div class="pop-head">
            <span class="pop-ico" style=${(() => { const g = p.sections.find((s) => s.type === "game"); const c = g && (gmColor(g) || g.color);
              return c ? `background:color-mix(in srgb, ${c} 18%, transparent);color:${c}` : ""; })()}><ha-icon icon=${p.icon}></ha-icon></span>
            <span class="pop-title">${p.title}</span>
            <button class="round small" title="Close" @click=${() => close()}><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="pop-body">${p.sections.map((s) => this._popSection(s))}</div>
        </div>
      </div>`;
  }

  // --- swipe a sheet down to close it ----------------------------------------
  // Any vertical drag on a sheet that isn't on a control moves the sheet with the finger;
  // let go past 90px (or flick) and it slides away. preventDefault on touchmove is what
  // stops the HA app's pull-to-refresh, which used to reload the dashboard behind the sheet.
  // The scrolling body still scrolls: a drag only becomes a dismiss when it starts with
  // the body at the top and moves down.
  _swStart(ev, close) {
    const t = ev.touches[0];
    if (ev.touches.length > 1 || (ev.target.closest && ev.target.closest(".split, .ctbar, .pl-row, input"))) {
      this._sw = null;
      return;
    }
    const sheet = ev.currentTarget;
    const body = ev.target.closest && ev.target.closest(".pop-body");
    this._sw = { sheet, close, body, y0: t.clientY, x0: t.clientX, y: t.clientY, t: performance.now(), v: 0, mode: null };
  }

  _swMove(ev) {
    const w = this._sw;
    if (!w) return;
    const t = ev.touches[0], dy = t.clientY - w.y0;
    if (!w.mode) {
      if (Math.abs(dy) < 6 && Math.abs(t.clientX - w.x0) < 6) return;
      // down with nothing scrolled = dismiss; anything else is the body's own scroll
      w.mode = dy > 0 && Math.abs(dy) > Math.abs(t.clientX - w.x0) && (!w.body || w.body.scrollTop <= 0) ? "drag" : "pass";
      if (w.mode === "drag") w.sheet.style.transition = "none";
    }
    if (w.mode !== "drag") return;
    ev.preventDefault();
    const now = performance.now();
    w.v = (t.clientY - w.y) / Math.max(1, now - w.t);
    w.y = t.clientY;
    w.t = now;
    w.sheet.style.transform = `translateY(${Math.max(0, dy)}px)`;
  }

  _swEnd(cancel = false) {
    const w = this._sw;
    this._sw = null;
    if (!w || w.mode !== "drag") return;
    const dy = w.y - w.y0;
    w.sheet.style.transition = "transform 0.22s ease-out";
    if (!cancel && (dy > 90 || (dy > 30 && w.v > 0.6))) {
      w.sheet.style.transform = "translateY(110%)";
      const scrim = w.sheet.parentElement;
      if (scrim) { scrim.style.transition = "opacity 0.22s"; scrim.style.opacity = "0"; }
      setTimeout(() => w.close(true), 200);
    } else {
      w.sheet.style.transform = "";
    }
  }

  // Phone sheets slide down off the screen before they go (.closing on the scrim, 260 ms);
  // elsewhere, with reduced motion, or after a swipe (now), they go at once.
  _closeSheet(apply, now) {
    if (!this._config.phone && !now && !REDUCED()) { this._shrinkSheet(apply); return; }
    const still = !this._config.phone || now || REDUCED();
    if (still) { this._closing = false; apply(); this.requestUpdate(); return; }
    if (this._closing) return;
    this._closing = true;
    this.requestUpdate();
    setTimeout(() => { this._closing = false; apply(); this.requestUpdate(); }, 260);
  }

  // Kitchen display and Echo: a new sheet grows out of the spot that was tapped (the tile) and
  // the scrim's shade fades in; closing shrinks it back into the same spot. Runs from updated(),
  // once per sheet element (a sheet that stays up and changes content is left alone).
  _growSheets() {
    if (!this._config || this._config.phone || !this.renderRoot || REDUCED()) return;
    for (const sh of this.renderRoot.querySelectorAll(".scrim > .sheet")) {
      if (sh._grown || !sh.animate) continue;
      sh._grown = true;
      const r = sh.getBoundingClientRect();
      const tap = LAST_TAP && performance.now() - LAST_TAP.t < 1500 ? LAST_TAP : null;
      const o = sh._origin = tap ? { x: tap.x - (r.left + r.width / 2), y: tap.y - (r.top + r.height / 2) } : { x: 0, y: 40 };
      sh.animate([{ transform: `translate(${o.x}px, ${o.y}px) scale(0.2)`, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }],
        { duration: 440, easing: "cubic-bezier(0.32, 0.72, 0, 1)" });
      sh.parentElement.animate([{ backgroundColor: "transparent" }, {}], { duration: 300, easing: "ease-out" });
    }
  }
  // detail pop-ups' 24 hours / 7 days tabs: the new graph starts stretched or squeezed so its last
  // 24 hours sit where the old graph drew them (the right edge), then eases to its own scale
  _zoomGraph() {
    const z = this._dZoom;
    if (!z || !this.renderRoot) return;
    const g = this.renderRoot.querySelector(".dt-graph svg");
    if (!g || Number(g.dataset.h) !== z.to) return;   // still loading: wait for it
    this._dZoom = null;
    if (REDUCED() || !g.animate) return;
    g.style.transformOrigin = "100% 50%";
    g.animate([{ transform: `scaleX(${z.to / z.from})`, opacity: 0.4 }, { transform: "none", opacity: 1 }],
      { duration: 520, easing: "cubic-bezier(0.32, 0.72, 0, 1)" });
  }
  _shrinkSheet(apply) {
    const all = this.renderRoot ? this.renderRoot.querySelectorAll(".scrim > .sheet") : [];
    const sh = all[all.length - 1];
    const done = () => { this._closing = false; apply(); this.requestUpdate(); };
    if (!sh || !sh.animate) { done(); return; }
    if (this._closing) return;
    this._closing = true;
    const o = sh._origin || { x: 0, y: 40 }, scrim = sh.parentElement;
    scrim.style.pointerEvents = "none";
    const a = [
      sh.animate([{ transform: "none", opacity: 1 }, { opacity: 1, offset: 0.55 }, { transform: `translate(${o.x}px, ${o.y}px) scale(0.2)`, opacity: 0 }],
        { duration: 260, easing: "cubic-bezier(0.4, 0, 0.8, 0.5)", fill: "forwards" }),
      scrim.animate([{}, { backgroundColor: "transparent" }], { duration: 260, easing: "ease-in", fill: "forwards" }),
    ];
    setTimeout(() => {
      done();
      // if the same sheet stays up (a swap rather than a close), put it back
      this.updateComplete.then(() => { a.forEach((x) => x.cancel()); scrim.style.pointerEvents = ""; });
    }, 250);
  }

  // nothing set up for this entity: still a Meridian pop-up (a light's sheet, a player, or the
  // detail pop-up with its "More in Home Assistant" link), never HA's own more-info dialog
  _fallbackOpen(x) {
    const id = x.entity, dom = id.split(".")[0];
    if (dom === "light") { this._openLight(id); return; }
    if (dom === "media_player") {
      const e = this._st(id);
      fireHaptic("light");
      const p = { title: x.name || (e && e.attributes.friendly_name) || id, icon: x.icon || "mdi:speaker",
                  sections: [{ type: "player", entity: id }] };
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __player: p }) });
      this._light = null;
      this._pop = "__player";
      return;
    }
    this._openDetail(x);
  }

  // a tile's own pop-up (www/detail.js), morphing out of the tile; closing goes back into it
  _openDetail(x, from) {
    fireHaptic("light");
    this._popBack = this._pop && this._pop !== "__detail" ? this._pop : null;
    this._popReturn = `.ptile[data-ent="${x.entity}"]`;
    this._dRange = 24;
    this._dreq = {};
    const show = () => {
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __detail: detailPopup(this, x) }) });
      this._pop = "__detail";
    };
    if (from && from.closest(".pop")) this._morph(from, show, ".dt-hero");
    else { show(); this.requestUpdate(); }
  }

  // slide a sheet up from below the screen again (the CSS animation only runs when it's created)
  _sheetIn(sheet) {
    if (!sheet || !sheet.animate || REDUCED()) return;
    if (!this._config.phone) {
      const o = sheet._origin || { x: 0, y: 40 };
      sheet.animate([{ transform: `translate(${o.x}px, ${o.y}px) scale(0.2)`, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }],
        { duration: 440, easing: "cubic-bezier(0.32, 0.72, 0, 1)" });
      return;
    }
    sheet.animate([{ transform: "translateY(calc(100% + 40px))" }, { transform: "none" }],
      { duration: 420, easing: "cubic-bezier(0.32, 0.72, 0, 1)" });
  }

  // The pop-up morphs into its next shape: apply() swaps what it shows, the sheet's height eases
  // from the old size to the new, and the picture grows out of (or back into) the tile that was
  // tapped (FLIP: laid out at the end, transformed back to the start, then let go). back = the
  // reverse trip, where the rest of the old view fades in around the tile.
  async _morph(fromEl, apply, toSel, back = false) {
    const sheet = fromEl && fromEl.closest(".pop");
    if (!sheet || !sheet.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(); this.requestUpdate(); return;
    }
    const s0 = sheet.getBoundingClientRect(), f0 = fromEl.getBoundingClientRect();
    // the current frame of the live picture, so the new one isn't black while its stream connects
    let still = null;
    try {
      const img = fromEl.querySelector("img");
      if (img && img.naturalWidth) {
        const cv = document.createElement("canvas");
        cv.width = img.naturalWidth; cv.height = img.naturalHeight;
        cv.getContext("2d").drawImage(img, 0, 0);
        still = cv.toDataURL("image/jpeg", 0.8);
      }
    } catch (e) { /* a tainted canvas: no still, just black */ }
    apply();
    this.requestUpdate();
    await this.updateComplete;
    const to = sheet.querySelector(toSel);
    const s1 = sheet.getBoundingClientRect();
    const opt = { duration: 440, easing: "cubic-bezier(0.32, 0.72, 0, 1)" };
    sheet.style.overflow = "hidden";
    const grow = sheet.animate([{ height: `${s0.height}px` }, { height: `${s1.height}px` }], opt);
    grow.finished.then(() => { sheet.style.overflow = ""; }, () => { sheet.style.overflow = ""; });
    if (!to) return;
    const t1 = to.getBoundingClientRect();
    const toImg = to.querySelector("img");
    if (still && toImg) {
      toImg.style.background = `#000 url(${still}) center / contain no-repeat`;
      toImg.addEventListener("load", () => { toImg.style.background = ""; }, { once: true });
      setTimeout(() => { toImg.style.background = ""; }, 3000);
    }
    // the tile rides on the sheet's top edge while the height eases, so measure from it
    const dx = f0.left - t1.left, dy = (f0.top - s0.top) - (t1.top - s1.top);
    to.style.zIndex = "2";
    if (!to.classList.contains("sec-cam"))
      [...to.children].forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }],
        { duration: 220, delay: 200, easing: "ease-out", fill: "backwards" }));
    to.animate([{ transformOrigin: "0 0", transform: `translate(${dx}px, ${dy}px) scale(${f0.width / t1.width}, ${f0.height / t1.height})` },
      { transformOrigin: "0 0", transform: "none" }], opt).finished.then(() => { to.style.zIndex = ""; }, () => {});
    // everything around the picture or card fades in as it settles (the header a little sooner)
    const fade = (el, delay) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay, easing: "ease-out", fill: "backwards" });
    sheet.querySelectorAll(".pop-head").forEach((el) => fade(el, 80));
    sheet.querySelectorAll(".pop-body > *, .dt > *, .sec-cams > *, .pop-grid > *").forEach((el) => {
      if (el !== to && !el.contains(to) && !to.contains(el)) fade(el, back ? 140 : 160);
    });
  }

  _popSection(s) {
    if (s.when) {
      const w = this._st(s.when.entity);
      if (!w || w.state !== s.when.state) return nothing;
    }
    if (String(s.type).startsWith("wx-")) return wxSection(this, s);   // the weather sheet (www/weather.js)
    const head = s.title ? html`<div class="pop-sub">${s.title}</div>` : nothing;
    switch (s.type) {
      case "player": return html`${head}${this._popPlayer(s.entity)}`;
      case "washer": return this._popWasher(s.washer);
      case "security": return secSection(this, s);
      case "camera": return camSection(this, s);
      case "game": return this._popGame(s);
      case "detail": return detailSection(this, s);
      case "graph": return html`${head}${this._popGraph(s)}`;
      case "multigraph": return html`${head}${this._popMultiGraph(s)}`;
      case "choices": return html`${head}${this._popChoices(s)}`;
      case "thermostat": return html`${head}<div class="card ph-hp">${this._thermostat(s.entity)}</div>`;
      default: return html`${head}<div class="pop-grid">${(s.items || []).map((x) => this._popTile(x))}</div>`;
    }
  }

  // play time per day for the last seven days, from the recorder's long-term statistics (the
  // sensor is total_increasing, so a day's "change" is the hours played that day)
  // Sony's played time only moves after a session ends. While the console plays this game, add
  // the session so far (session_start, stamped by the "GTA VI session times" automation); after it
  // ends, keep adding it until Sony's figure changes, so the total never dips in between.
  // Returns { h: hours to add, playing }.
  _gameLive(cfg, e) {
    const none = { h: 0, playing: false };
    if (!cfg || !e || !cfg.console || !cfg.session_start) return none;
    const ts = (id) => { const s = this._st(id); return s && s.attributes.timestamp ? s.attributes.timestamp * 1000 : null; };
    const start = ts(cfg.session_start), end = cfg.session_end ? ts(cfg.session_end) : null;
    if (!start) return none;
    const ps = this._st(cfg.console), now = (this._now || new Date()).getTime();
    const playing = !!ps && ps.state === "playing" && ps.attributes.media_title === e.attributes.title;
    if (playing) return { h: Math.max(0, now - start) / 3600000, playing };
    const synced = new Date(e.last_changed).getTime();
    if (end && end > start && synced < end) return { h: (end - start) / 3600000, playing };
    return none;
  }

  // hourly, so a playthrough that starts part way through a day splits that day
  async _loadGame(id) {
    const d0 = new Date(); d0.setHours(0, 0, 0, 0); d0.setDate(d0.getDate() - 6);
    try {
      const r = await this.hass.callWS({ type: "recorder/statistics_during_period", start_time: d0.toISOString(),
        statistic_ids: [id], period: "hour", types: ["change", "state"] });
      const rows = r[id] || [];
      const hours = rows.map((x) => ({ t: new Date(x.start), h: Math.max(0, x.change || 0) }));
      // the total at the end of the last compiled hour: anything since is not in the rows yet
      const last = rows.length ? rows[rows.length - 1].state : null;
      this._game = Object.assign({}, this._game, { [id]: { d0, hours, last } });
      this.requestUpdate();
    } catch (e) { console.warn("overlook-show: game stats", e); }
  }

  // A game's playthroughs, oldest first. `playthroughs` on the section lists the later ones as
  // { name, start (ISO time), at (total hours when it started), color }; the first runs from the
  // beginning in the section's own colour. Each gets its hours and its last-7-days bars.
  _gamePts(s, total, live) {
    const extra = (s.playthroughs || []).map((p) => ({ ...p, from: new Date(p.start) })).sort((a, b) => a.from - b.from);
    const pts = [{ name: "Playthrough 1", from: null, at: 0, color: s.color }, ...extra];
    const g = (this._game || {})[s.entity];
    return pts.map((p, i) => {
      const next = pts[i + 1], cur = !next;
      const hours = Math.max(0, (next ? next.at : total) - (p.at || 0));
      // an hour belongs to the playthrough that had started by its end
      const mine = (t) => { const end = t.getTime() + 3600000; return (!p.from || end > p.from) && (!next || end <= next.from); };
      const days = g ? Array.from({ length: 7 }, (_, k) => {
        const d = new Date(g.d0); d.setDate(g.d0.getDate() + k);
        const h = g.hours.filter((x) => x.t.toDateString() === d.toDateString() && mine(x.t)).reduce((n, x) => n + x.h, 0);
        // today also takes what Sony added since the last compiled hour, and the live session
        const pending = g.last != null ? Math.max(0, total - live.h - g.last) : 0;
        return { d, h: h + (cur && k === 6 ? pending + live.h : 0) };
      }) : [];
      return { ...p, name: p.name || `Playthrough ${i + 1}`, color: p.color || s.color || "var(--accent)", hours, days, cur };
    });
  }

  // swipe the hero left or right to change playthrough
  _gmSwipe(s, n, ev) {
    if (ev.type === "pointerdown") { this._gmX = ev.clientX; return; }
    if (this._gmX == null) return;
    const dx = ev.clientX - this._gmX; this._gmX = null;
    if (Math.abs(dx) < 40) return;
    const cur = gmPick(s), to = Math.max(0, Math.min(n - 1, cur + (dx < 0 ? 1 : -1)));
    if (to !== cur) this._gmShow(s, to);
  }
  _gmShow(s, i) {
    fireHaptic("light");
    gmSetPick(s, i);
    this.requestUpdate();
  }

  // A game's pop-up (the GTA VI pill): cover art and total played, this week against the total,
  // when it was last played, a bar per day for the last week, and the game's trophies
  _popGame(s) {
    const e = this._st(s.entity);
    if (!e) return nothing;
    const a = e.attributes;
    const hm = (h) => { const m = Math.round(h * 60); return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}`; };
    const live = this._gameLive(s, e);
    const total = (Number(e.state) || 0) + live.h;
    // the shown playthrough (the latest unless swiped); today's bar takes the live session too
    const pts = this._gamePts(s, total, live), many = pts.length > 1;
    const pt = pts[Math.min(pts.length - 1, gmPick(s))];
    const col = pt.color, days = pt.days, played = pt.hours;
    // Monday starts the week
    const mon = new Date(); mon.setHours(0, 0, 0, 0); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
    const week = days.filter((x) => x.d >= mon).reduce((n, x) => n + x.h, 0);
    const last = a.last_played ? new Date(a.last_played) : null;
    const lastTxt = (() => {
      if (live.playing) return "now";
      if (!last || isNaN(last)) return "Not played yet";
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const ago = Math.round((today - new Date(last).setHours(0, 0, 0, 0)) / 86400000);
      const day = ago === 0 ? "Today" : ago === 1 ? "Yesterday" : ago < 7
        ? last.toLocaleDateString(undefined, { weekday: "long" }) : last.toLocaleDateString(undefined, { day: "numeric", month: "short" });
      return `${day}, ${this._ampm(last)}`;
    })();
    const max = Math.max(1, ...days.map((x) => x.h));
    const tr = a.trophies, grades = [["platinum", "#8fa8c8"], ["gold", "#d9a521"], ["silver", "#a7adb7"], ["bronze", "#c27a4a"]];
    const got = tr ? grades.reduce((n, [g]) => n + ((tr.earned || {})[g] || 0), 0) : 0;
    const all = tr ? grades.reduce((n, [g]) => n + ((tr.defined || {})[g] || 0), 0) : 0;
    return html`
      <div class="gm" style="--gm:${col}">
        <div class="gm-hero ${many ? "swipe" : ""}" @pointerdown=${(ev) => many && this._gmSwipe(s, pts.length, ev)}
             @pointerup=${(ev) => many && this._gmSwipe(s, pts.length, ev)} @pointercancel=${() => { this._gmX = null; }}>
          ${a.image ? html`<img class="gm-art" src=${a.image} alt="" draggable="false">` : nothing}
          <div class="gm-total"><b>${hm(played)}</b>
            <span>${many ? `${pt.name}${pt.from ? ` · from ${pt.from.toLocaleDateString(undefined, { day: "numeric", month: "short" })}` : ""}` : "played in total"}</span>
            <small>${many ? `${hm(total)} in total · ` : ""}${pt.cur ? (live.playing ? "Playing now" : `Last played ${lastTxt}`) : "Finished"}</small></div>
        </div>
        ${many ? html`<div class="gm-dots">${pts.map((p, i) => html`<button aria-label=${p.name} style="--gm:${p.color}"
            class=${p === pt ? "on" : ""} @click=${() => this._gmShow(s, i)}></button>`)}</div>` : nothing}
        <div class="gm-stats">
          <div><small>This week</small><b>${hm(week)}</b><span>of ${hm(played)}</span></div>
          ${tr ? html`<div><small>Trophies</small><b>${got}<i> of ${all}</i></b><span>${tr.progress ?? 0}% complete</span></div>` : nothing}
        </div>
        ${days.length ? html`
          <div class="pop-sub">Last 7 days</div>
          <div class="gm-bars">${days.map((x) => html`
            <div class="gm-day"><em>${x.h ? hm(x.h) : ""}</em><span><i style="height:${(x.h / max) * 100}%"></i></span>
              <small>${x.d.toLocaleDateString(undefined, { weekday: "narrow" })}</small></div>`)}</div>` : nothing}
        ${tr ? html`
          <div class="pop-sub">Trophies</div>
          <div class="gm-prog"><i style="width:${tr.progress || 0}%"></i></div>
          <div class="gm-trophies">${grades.map(([g, c]) => html`
            <div><p><ha-icon icon="mdi:trophy" style="color:${c}"></ha-icon><b>${(tr.earned || {})[g] || 0}</b><span>/${(tr.defined || {})[g] || 0}</span></p>
              <small>${g[0].toUpperCase() + g.slice(1)}</small></div>`)}</div>` : nothing}
      </div>`;
  }

  // the washer pop-up: what it's doing now, how long, and Hung it out once it's done
  _popWasher(w) {
    const e = this._st(w.entity);
    if (!e) return nothing;
    const now = this._now || new Date(), st = e.state;
    const dur = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`);
    const mins = (a, b) => Math.max(0, Math.round((b - a) / 60000));
    const s = this._st(w.started), t0 = s ? new Date(s.state.replace(" ", "T")) : null;
    const hasT0 = t0 && !isNaN(t0);
    const p = this._st(w.power), watts = p ? Number(p.state) : NaN;
    const phase = isNaN(watts) ? "" : watts > 1000 ? "Heating the water" : watts > 300 ? "Spinning"
      : watts > 40 ? "Washing" : watts > 5 ? "Filling or resting" : "Quiet";
    // done is set 2 minutes after the power drops, so the real finish is 2 minutes earlier
    const fin = new Date(new Date(e.last_changed).getTime() - 2 * 60000);
    let chip, big, sub;
    if (st === "running") {
      chip = "Running";
      big = hasT0 ? dur(mins(t0, now)) : "Running";
      sub = [hasT0 ? `Started ${this._ampm(t0)}` : "", phase].filter(Boolean).join(" · ");
    } else if (st === "done") {
      chip = "Ready to hang out";
      big = `Finished ${dur(mins(fin, now))} ago`;
      sub = [`Done at ${this._ampm(fin)}`, hasT0 ? `${dur(mins(t0, fin))} cycle` : ""].filter(Boolean).join(" · ");
    } else {
      chip = "Empty";
      big = "Nothing in the wash";
      sub = hasT0 ? `Last wash started ${this._ampm(t0)}${t0.toDateString() === now.toDateString() ? " today" : ""}` : "";
    }
    const hung = (ev) => {
      ev.stopPropagation();
      fireHaptic("success");
      this._call("script", "turn_on", { entity_id: w.hung_out });
    };
    return html`
      <div class="wpop wpop-${st}">
        <span class="wpop-chip">${chip}</span>
        <div class="wpop-big">${big}</div>
        ${sub ? html`<div class="wpop-sub muted">${sub}</div>` : nothing}
        ${st === "running" && !isNaN(watts) ? html`<div class="wpop-watts"><ha-icon icon="mdi:flash"></ha-icon>${Math.round(watts).toLocaleString()} W now</div>` : nothing}
        ${st === "done" ? html`<button class="wpop-btn" @click=${hung}><ha-icon icon="mdi:tshirt-crew"></ha-icon>Hung it out</button>` : nothing}
      </div>`;
  }

  // a value the way ha-phone words it: Open/Closed, Home/Away, Low/OK, 90%, 4:30pm
  _fmt(e, x = {}) {
    if (!e) return "–";
    const a = e.attributes, dc = a.device_class || "", dom = e.entity_id.split(".")[0];
    if (x.attr) {
      const v = a[x.attr];
      return v == null ? "–" : `${typeof v === "number" ? Math.round(v * 10) / 10 : v}${x.unit || ""}`;
    }
    const s = e.state;
    if (s === "unavailable") return "Unavailable";
    if (dom === "button") return "Press";   // a button's state is only when it was last pressed
    if (s === "unknown") return "–";
    if (dom === "person" || dom === "device_tracker") return s === "home" ? "Home" : s === "not_home" ? "Away" : s;
    if (dom === "update") return s === "on" ? `${a.latest_version} available` : `Up to date · ${a.installed_version}`;
    if (dom === "binary_sensor") {
      if (["opening", "door", "window", "garage_door"].includes(dc)) return s === "on" ? "Open" : "Closed";
      if (dc === "battery") return s === "on" ? "Low" : "OK";
      if (dc === "problem") return s === "on" ? "Needs attention" : "OK";
      if (dc === "moisture") return s === "on" ? "Wet" : "Dry";
      return s === "on" ? "Yes" : "No";
    }
    if (dc === "timestamp") {
      const d = new Date(s);
      if (isNaN(d)) return s;
      const day = d.toDateString() === new Date().toDateString() ? "" : `${DAYS[d.getDay()][0]}${DAYS[d.getDay()].slice(1).toLowerCase()} `;
      return day + this._ampm(d);
    }
    if (dom === "climate") return s === "off" ? "Off" : s;
    if (["switch", "automation", "input_boolean", "light", "fan"].includes(dom)) return s === "on" ? "On" : "Off";
    const n = Number(s), u = a.unit_of_measurement;
    if (!isNaN(n) && s !== "") {
      const v = Math.round(n * 10) / 10;
      return u ? `${v}${u === "%" || u === "°C" ? (u === "°C" ? "°" : "%") : " " + u}` : `${v}`;
    }
    return s[0].toUpperCase() + s.slice(1);
  }

  // one tile in a sheet: switches toggle, buttons press, numbers step, the rest open more-info
  _popTile(x) {
    if (!x.name) {
      const e0 = this._st(x.entity);
      x = { ...x, name: (e0 && e0.attributes.friendly_name) || x.entity };
    }
    if (x.when) {
      const w = this._st(x.when.entity);
      if (!w || w.state !== x.when.state) return nothing;
    }
    const e = this._st(x.entity);
    if (!e) return nothing;
    const dom = x.entity.split(".")[0];
    const val = this._fmt(e, x);
    if (dom === "number" && !x.attr) {
      const a = e.attributes, v = Number(e.state), step = a.step || 1;
      const set = (d) => this._call("number", "set_value", { entity_id: x.entity, value: clamp(v + d, a.min, a.max) });
      return html`
        <div class="ptile stepper">
          <span class="tile-ico"><ha-icon icon=${x.icon}></ha-icon></span>
          <span class="tile-text"><span class="tile-name">${x.name}</span><span class="muted">${val}</span></span>
          <span class="steps-btns">
            <button class="round small" @click=${() => set(-step)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <button class="round small" @click=${() => set(step)}><ha-icon icon="mdi:plus"></ha-icon></button>
          </span>
        </div>`;
    }
    const toggles = ["switch", "automation", "input_boolean", "light", "fan"].includes(dom) && !x.attr;
    const on = toggles && e.state === "on";
    const alert = (dom === "binary_sensor" && e.state === "on" && !x.attr)
      || (dom === "update" && e.state === "on")
      || (e.attributes.device_class === "battery" && Number(e.state) < 10);   // same 10% as the alert
    const tap = toggles ? () => this._call("homeassistant", "toggle", { entity_id: x.entity })
      : dom === "button" ? () => this._call("button", "press", { entity_id: x.entity })
      : (ev) => this._openDetail(x, ev.currentTarget);
    return html`
      <button class="ptile ${on ? "on" : ""} ${alert ? "alert" : ""} ${x.wide ? "wide" : ""}" data-ent=${x.entity} @click=${tap}>
        <span class="tile-ico"><ha-icon icon=${x.icon || e.attributes.icon || "mdi:information-outline"}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x.name}</span><span class="muted">${val}</span></span>
      </button>`;
  }

  // a row of options for one attribute: fan speed, swing, a source, an Apple TV app
  _popChoices(s) {
    const e = this._st(s.entity);
    if (!e) return nothing;
    const now = e.attributes[s.attr];
    const [dom, svc] = s.service.split(".");
    return html`
      <div class="choices ${s.compact ? "compact" : ""}">
        ${(s.options || []).map((o) => (Array.isArray(o) ? o : [o.value, o.name || o.value, o.icon || "mdi:circle-medium"])).map(([v, name, icon]) => html`
          <button class="choice ${now === v ? "on" : ""}"
                  @click=${() => this._call(dom, svc, { entity_id: s.entity, [s.field]: v })}>
            <ha-icon icon=${icon}></ha-icon><span>${name}</span></button>`)}
      </div>`;
  }

  _popPlayer(id, card = false) {
    const e = this._st(id);
    if (!e) return nothing;
    const a = e.attributes, playing = e.state === "playing", off = ["off", "standby"].includes(e.state);
    const vol = a.volume_level, muted = a.is_volume_muted;
    const mp = (svc, data = {}) => this._call("media_player", svc, Object.assign({ entity_id: id }, data));
    const step = (d) => () => mp("volume_set", { volume_level: clamp(Math.round((vol + d) * 100) / 100, 0, 1) });
    // where the track is, ticking once a second while this pop-up is open
    const dur = a.media_duration || 0;
    let pos = a.media_position || 0;
    if (playing && a.media_position_updated_at) pos += ((this._npNow || Date.now()) - new Date(a.media_position_updated_at).getTime()) / 1000;
    pos = Math.max(0, dur ? Math.min(dur, pos) : pos);
    if (playing && dur && !this._ppTick) {
      this._ppTick = setInterval(() => {
        if (!this._pop) { clearInterval(this._ppTick); this._ppTick = null; return; }
        this._npNow = Date.now(); this.requestUpdate();
      }, 1000);
    }
    return html`
      <div class="pplayer ${muted ? "muted-vol" : ""}">
        <div class="pp-top">
          ${this._art(a)}
          <div class="media-text">
            ${this._src(a) ? html`<div class="media-src">${this._src(a)}</div>` : nothing}
            <div class="media-title">${this._title(a) || (off ? "Off" : "Nothing playing")}</div>
            ${this._artist(a) ? html`<div class="media-artist">${this._artist(a)}</div>` : nothing}
          </div>
          ${card ? (vol != null ? html`<span class="where-vol">${Math.round(vol * 100)}%</span>` : nothing)
            : e.attributes.supported_features & 128 ? html`
            <button class="round small ${off ? "" : "power-on"}" title="Power" @click=${() => mp(off ? "turn_on" : "turn_off")}>
              <ha-icon icon="mdi:power"></ha-icon></button>` : nothing}
        </div>
        <div class="pp-ctrl">
          <button class="round small" @click=${() => mp("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
          <button class="round play" @click=${() => mp("media_play_pause")}>
            <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon></button>
          <button class="round small" @click=${() => mp("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>
        </div>
        ${dur ? html`
          <div class="pp-prog">
            ${wave(pos / dur, playing, "pp-track")}
            <div class="pp-times"><span>${this._ckDur(pos)}</span><span>-${this._ckDur(dur - pos)}</span></div>
          </div>` : nothing}
        ${vol != null ? html`
          <div class="pp-vol">
            <button class="round small" title="Volume down" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <button class="round small" title="Volume up" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
            <button class="round small ${muted ? "is-muted" : ""}" title="Mute" @click=${() => mp("volume_mute", { is_volume_muted: !muted })}>
              <ha-icon icon=${muted ? "mdi:volume-off" : "mdi:volume-high"}></ha-icon></button>
          </div>` : nothing}
      </div>`;
  }

  // a week of one sensor as a filled line, like the mini-graph-card on ha-phone
  _popGraph(s) {
    const e = this._st(s.entity);
    let pts = (this._hist || {})[s.entity];
    // history only records changes, so the line is finished off with the value right now
    if (pts && e && !isNaN(Number(e.state))) pts = [...pts, [Date.now(), Number(e.state)]];
    const now = e ? this._fmt(e) : "–";
    if (!pts || pts.length < 2) {
      return html`<div class="graph"><div class="graph-head"><span>${s.name}</span><b>${now}</b></div>
        <div class="graph-empty muted">${pts ? "Not enough history yet" : "Loading…"}</div></div>`;
    }
    const W = 320, H = 90;
    const t0 = pts[0][0], t1 = Date.now();
    let lo = Math.min(...pts.map((p) => p[1])), hi = Math.max(...pts.map((p) => p[1]));
    if (hi - lo < 1) { hi += 0.5; lo -= 0.5; }
    const X = (t) => ((t - t0) / (t1 - t0)) * W, Y = (v) => H - 6 - ((v - lo) / (hi - lo)) * (H - 12);
    // steps, not slopes: a reading holds until the next one arrives
    let d = `M0 ${Y(pts[0][1]).toFixed(1)}`;
    pts.forEach((p, i) => {
      if (i) d += ` L${X(p[0]).toFixed(1)} ${Y(pts[i - 1][1]).toFixed(1)}`;
      d += ` L${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`;
    });
    const c = s.color || "var(--accent)";
    return html`
      <div class="graph">
        <div class="graph-head"><span>${s.name}</span><b>${now}</b></div>
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
          ${svg`<path d="${d} L${W} ${H} L0 ${H} Z" fill=${c} opacity="0.14"></path>
                <path d=${d} fill="none" stroke=${c} stroke-width="2" vector-effect="non-scaling-stroke"
                      stroke-linejoin="round" stroke-linecap="round"></path>`}
        </svg>
        <div class="graph-foot muted"><span>${Math.round(lo)}–${Math.round(hi)}${((u) => (u === "%" ? "%" : u === "W" ? " W" : "°"))(e && e.attributes.unit_of_measurement)} ${(s.hours || 168) >= 168 ? "this week" : (s.hours || 168) <= 6 ? "lately" : "today"}</span>
          <span>${(s.hours || 168) >= 48 ? `${(s.hours || 168) / 24} days` : `${s.hours} hours`}</span></div>
      </div>`;
  }

  // one reading per room, each its own colour (or, with average: true, one line for their mean)
  _popMultiGraph(s) {
    const hours = s.hours || 24, t1 = Date.now(), t0 = t1 - hours * 3600 * 1000;
    const cur = (x) => {
      const e = this._st(x.entity);
      const v = e ? Number(x.attr ? e.attributes[x.attr] : e.state) : NaN;
      return isNaN(v) ? null : v;
    };
    // each series: its readings, finished off with the value right now
    const lines = s.series.map((x) => {
      // s.valid = [min, max]: a sensor glitch (a 0 from a test, say) would flatten every other line
      const ok = (v) => !s.valid || (v >= s.valid[0] && v <= s.valid[1]);
      let pts = ((this._hist || {})[x.attr ? `${x.entity}|${x.attr}` : x.entity] || []).filter((p) => ok(p[1]));
      let c = cur(x);
      if (c !== null && !ok(c)) c = null;
      if (c !== null) pts.push([t1, c]);
      return { ...x, pts, now: c };
    });
    const unit = s.unit != null ? s.unit : "°";
    const fmtv = (v) => (v === null || v === undefined ? "–" : unit === "%" ? `${Math.round(v)}%`
      : unit === "°" ? `${v.toFixed(1)}°` : `${Math.round(v)}${unit}`);
    // value of a stepped series at time t: the last reading at or before t
    const at = (pts, t) => {
      let v = null;
      for (const p of pts) { if (p[0] <= t) v = p[1]; else break; }
      return v;
    };
    // every line on a 15-minute grid, then a one-hour rolling average: raw readings come in coarse
    // steps (0.5° or 1%), which drew as a staircase
    const N = Math.round(hours * 4), grid = [];
    for (let i = 0; i <= N; i++) grid.push(t0 + ((t1 - t0) * i) / N);
    const smooth = (vals) => vals.map((v, i) => {
      if (v === null) return null;
      const w = vals.slice(Math.max(0, i - 2), i + 3).filter((x) => x !== null);
      return w.reduce((a, b) => a + b, 0) / w.length;
    });
    const onGrid = (vals) => smooth(vals).map((v, i) => [grid[i], v]).filter((p) => p[1] !== null);
    let plot = lines.map((l) => ({ ...l, pts: onGrid(grid.map((t) => at(l.pts, t))) }));
    if (s.average) {
      const mean = grid.map((t) => {
        const vals = lines.map((l) => at(l.pts, t)).filter((v) => v !== null);
        return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
      });
      const nows = lines.map((l) => l.now).filter((v) => v !== null);
      plot = [{ name: s.name, color: s.color || "var(--accent)", pts: onGrid(mean),
        now: nows.length ? nows.reduce((a, b) => a + b, 0) / nows.length : null }];
    }
    const all = plot.flatMap((l) => l.pts.filter((p) => p[0] >= t0).map((p) => p[1]));
    if (all.length < 2) {
      return html`<div class="graph"><div class="graph-head"><span>${s.name}</span></div>
        <div class="graph-empty muted">${this._hist ? "Not enough history yet" : "Loading…"}</div></div>`;
    }
    let lo = Math.min(...all), hi = Math.max(...all);
    if (hi - lo < 2) { const m = (hi + lo) / 2; lo = m - 1; hi = m + 1; }
    const W = 320, H = 110;
    const X = (t) => ((Math.max(t, t0) - t0) / (t1 - t0)) * W, Y = (v) => H - 6 - ((v - lo) / (hi - lo)) * (H - 12);
    // a curve through the midpoints between grid points: smooth, and never past the real values
    const path = (pts) => {
      const q = pts.map((p) => [X(p[0]), Y(p[1])]);
      if (!q.length) return "";
      const f = (n) => n.toFixed(1);
      let d = `M${f(q[0][0])} ${f(q[0][1])}`;
      for (let i = 1; i < q.length - 1; i++) {
        d += ` Q${f(q[i][0])} ${f(q[i][1])} ${f((q[i][0] + q[i + 1][0]) / 2)} ${f((q[i][1] + q[i + 1][1]) / 2)}`;
      }
      if (q.length > 1) d += ` L${f(q[q.length - 1][0])} ${f(q[q.length - 1][1])}`;
      return d;
    };
    const one = plot.length === 1;
    return html`
      <div class="graph mgraph">
        <div class="graph-head"><span>${s.name}</span>${one ? html`<b>${fmtv(plot[0].now)}</b>` : nothing}</div>
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
          ${plot.map((l) => {
            const d = path(l.pts);
            return svg`${one ? svg`<path d="${d} L${W} ${H} L0 ${H} Z" fill=${l.color} opacity="0.14"></path>` : nothing}
              <path d=${d} fill="none" stroke=${l.color} stroke-width=${one ? 2.5 : 2} vector-effect="non-scaling-stroke"
                    stroke-linejoin="round" stroke-linecap="round"></path>`;
          })}
        </svg>
        ${one ? nothing : html`<div class="mg-legend">${plot.map((l) => html`
          <span><i style="background:${l.color}"></i>${l.name}<b>${fmtv(l.now)}</b></span>`)}</div>`}
        <div class="graph-foot muted"><span>${fmtv(lo)}–${fmtv(hi)}</span>
          <span>${hours >= 48 ? `${hours / 24} days` : `${hours} hours`}</span></div>
      </div>`;
  }

  _dock() {
    return html`
      <nav class="dock">
        <div class="dock-pill">
          ${TABLET_PAGES.map(([id, name, icon]) => html`
            <button class="dock-btn ${this._page === id ? "on" : ""}" title=${name}
                    @click=${() => this._go(id)}>
              <ha-icon icon=${icon}></ha-icon>
            </button>`)}
        </div>
        ${this._config.photos ? html`
          <button class="dock-btn photo-btn" title="Photos" @click=${() => this._go("photos")}>
            <ha-icon icon="mdi:image-multiple-outline"></ha-icon>
          </button>` : nothing}
      </nav>`;
  }

  // a room's lights on the desk: its name and All on/off, then its pills
  _deskLights(r) {
    const lights = r.lights;
    const lit = lights.filter((l) => { const e = this._st(l.entity); return e && e.state === "on"; }).length;
    return html`
      <div class="card desk-card">
        <div class="card-title"><ha-icon class="desk-ico" icon=${r.icon}></ha-icon>${r.name}
          ${lit ? html`<span class="count">${lit} on</span>` : nothing}
          ${r.group && this._st(r.group) ? html`
            <button class="all-btn" @click=${() => this._call("light", lit ? "turn_off" : "turn_on", { entity_id: r.group })}>
              ${lit ? "All off" : "All on"}</button>` : nothing}
        </div>
        <div class="desk-favs" style="--n:${Math.max(3, lights.length)}">${lights.map((l) => this._pill(l))}</div>
      </div>`;
  }

  _player(m) {
    const id = m.entity;
    const e = this._st(id);
    if (!e) return nothing;
    const a = e.attributes;
    const active = ["playing", "paused"].includes(e.state) && a.media_title;
    const state = e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused"
      : e.state === "unavailable" ? "Unavailable" : e.state[0].toUpperCase() + e.state.slice(1);
    const vol = a.volume_level;
    // the phone keeps the icon and puts the artwork behind the whole tile
    const phone = this._config.phone;
    const pic = active ? this._pic(a) : null;
    const powerTile = phone && POWER_TILES.includes(id);
    // volume: no bar anywhere. The phone puts - and + side by side (as the Apple TV tile's
    // play and power) with the % in the tile's top right; the big screens put the % pill
    // between - and +, since their play button sits top right
    const showVol = !powerTile && vol != null && e.state !== "off";
    const pct = showVol ? Math.round(vol * 100) : null;
    const step = (d) => () => this._call("media_player", "volume_set", { entity_id: id, volume_level: clamp(Math.round((vol + d) * 100) / 100, 0, 1) });
    return html`
      <div class="card player ${phone && pic ? "has-art" : ""} ${phone && showVol ? "has-vol" : ""}" style=${phone && pic ? `--art:url('${pic}')` : ""}>
        ${phone && showVol ? html`<span class="ph-vol">${pct}%</span>` : nothing}
        <div class="player-row" @click=${() => { if (this._links()[id]) this._open(id); }}>
          ${!phone && active && this._input(a) ? this._art(a, "small") : html`
          <div class="art small" style=${!phone && pic ? `background-image:url('${pic}')` : ""}>
            ${!phone && pic ? nothing : html`<ha-icon icon=${m.icon || "mdi:speaker"}></ha-icon>`}
          </div>`}
          <div class="media-text">
            <div class="media-src">${m.name || a.friendly_name}</div>
            <div class="player-title">${active ? this._title(a) : state}</div>
            ${active && (this._artist(a) || a.app_name) ? html`<div class="media-artist">${this._artist(a) || a.app_name}</div>` : nothing}
          </div>
          ${active ? html`
            <button class="round play" @click=${() => this._call("media_player", "media_play_pause", { entity_id: id })}>
              <ha-icon icon=${e.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>` : nothing}
        </div>
        ${showVol && phone ? html`
          <div class="transport power-pair">
            <button class="round small" title="Volume down" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <button class="round small" title="Volume up" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>` : nothing}
        ${showVol && !phone ? html`
          <div class="vol vol-pair vol-pct">
            <button class="round small" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="where-vol">${pct}%</span>
            <button class="round small" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>` : nothing}
        ${powerTile ? html`
          <div class="transport power-pair">
            <button class="round small" title="Play/pause" @click=${() => this._call("media_player", "media_play_pause", { entity_id: id })}>
              <ha-icon icon=${e.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>
            <button class="round small" title="Power" @click=${() => this._call("media_player", e.state === "off" ? "turn_on" : "turn_off", { entity_id: id })}>
              <ha-icon icon="mdi:power"></ha-icon></button>
          </div>` : nothing}
        ${phone && !powerTile && vol == null && ["playing", "paused"].includes(e.state) ? html`
          <div class="transport">
            <button class="round small" @click=${() => this._call("media_player", "media_play_pause", { entity_id: id })}>
              <ha-icon icon=${e.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>
          </div>` : nothing}
      </div>`;
  }

  // a plug or switch: like a light tile, the toggle is the quick control and its own pop-up
  // (www/detail.js) is the rest (phone: the icon toggles, the tile opens; elsewhere tap and hold)
  _switchTile(x) {
    const e = this._st(x.entity);
    if (!e) return nothing;
    const on = e.state === "on";
    const toggle = () => this._call("homeassistant", "toggle", { entity_id: x.entity });
    const label = html`<span class="tile-text"><span class="tile-name">${x.name}</span>
          <span class="muted">${on ? "On" : e.state === "unavailable" ? "Unavailable" : "Off"}</span></span>`;
    if (this._iconToggles) {
      return html`
        <button class="card tile ${on ? "on" : ""}" @click=${() => this._open(x.entity)}>
          <span class="tile-ico tap" role="button" title=${on ? "Turn off" : "Turn on"}
                @click=${(ev) => { ev.stopPropagation(); fireHaptic("light"); toggle(); }}><ha-icon icon=${x.icon}></ha-icon></span>
          ${label}
        </button>`;
    }
    const { down, move, up, click } = this._tapHold(x.entity, toggle, () => this._open(x.entity));
    return html`
      <button class="card tile ${on ? "on" : ""}" @pointerdown=${down} @pointermove=${move}
              @pointerup=${up} @pointerleave=${up} @pointercancel=${up} @click=${click}>
        <span class="tile-ico"><ha-icon icon=${x.icon}></ha-icon></span>
        ${label}
      </button>`;
  }

  // any other reading: its state as HA formats it; tap for the pop-up or HA's dialog
  _sensorTile(x, big = false) {
    const e = this._st(x.entity);
    if (!e) return nothing;
    const n = Number(e.state);
    if (big && e.state !== "" && !isNaN(n)) {
      const dc = e.attributes.device_class, unit = e.attributes.unit_of_measurement || "";
      // the number as HA shows it (its display precision), without the unit
      const shown = this.hass.formatEntityState ? this.hass.formatEntityState(e).replace(unit, "").trim() : String(Math.round(n * 10) / 10);
      return html`
        <button class="card tile" @click=${() => this._open(x.entity)}>
          <span class="tile-ico"><ha-icon icon=${x.icon || e.attributes.icon || "mdi:eye-outline"}></ha-icon></span>
          <span class="tile-text"><span class="tile-name">${x.name || e.attributes.friendly_name}</span>
            <span class="muted">${dc ? dc[0].toUpperCase() + dc.slice(1).replace(/_/g, " ") : "Reading"}</span></span>
          <span class="tile-val">${shown}<small>${unit}</small></span>
        </button>`;
    }
    const val = this.hass.formatEntityState ? this.hass.formatEntityState(e)
      : `${e.state}${e.attributes.unit_of_measurement ? " " + e.attributes.unit_of_measurement : ""}`;
    return html`
      <button class="card tile" @click=${() => this._open(x.entity)}>
        <span class="tile-ico"><ha-icon icon=${x.icon || e.attributes.icon || "mdi:eye-outline"}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x.name || e.attributes.friendly_name}</span>
          <span class="muted">${val}</span></span>
      </button>`;
  }

  _plantTile(x) {
    const e = this._st(x.entity);
    if (!e) return nothing;
    const v = Number(e.state);
    return html`
      <button class="card tile plant" @click=${() => this._open(x.entity)}>
        <span class="tile-ico"><ha-icon icon="mdi:sprout"></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x.name}</span>
          <span class="muted">Soil moisture</span></span>
        <span class="tile-val">${isNaN(v) ? "–" : Math.round(v)}<small>%</small></span>
      </button>`;
  }

  _sceneBtn(x, tile = false) {
    const [domain] = x.entity.split(".");
    const e = this._st(x.entity);
    const on = domain === "input_boolean" && e && e.state === "on";
    const go = () => domain === "input_boolean" ? this._call("input_boolean", "toggle", { entity_id: x.entity })
      : this._call(domain, "turn_on", { entity_id: x.entity });
    if (tile) {
      return html`
        <button class="card tile ${on ? "on" : ""}" @click=${go}>
          <span class="tile-ico"><ha-icon icon=${x.icon}></ha-icon></span>
          <span class="tile-text"><span class="tile-name">${x.name}</span>
            <span class="muted">${domain === "input_boolean" ? (on ? "On" : "Off") : "Tap to run"}</span></span>
        </button>`;
    }
    return html`
      <button class="card scene ${on ? "on" : ""}" @click=${go}>
        <ha-icon icon=${x.icon}></ha-icon><span>${x.name}</span></button>`;
  }

  _miniScene(x) {
    const [domain] = x.entity.split(".");
    const e = this._st(x.entity);
    const on = domain === "input_boolean" && e && e.state === "on";
    const go = () => domain === "input_boolean" ? this._call("input_boolean", "toggle", { entity_id: x.entity })
      : this._call(domain, "turn_on", { entity_id: x.entity });
    return html`
      <button class="mini-scene ${on ? "on" : ""}" @click=${go}>
        <ha-icon icon=${x.icon}></ha-icon>
        <span class="ms-name">${x.name}</span></button>`;
  }

  // --- calendar: month grid + what's on --------------------------------------
  _gridStart(first) {
    const d = new Date(first);
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);      // back to Monday
    return d;
  }
  _toToday() {
    const t = new Date();
    this._month = new Date(t.getFullYear(), t.getMonth(), 1);
    this._sel = this._ymd(t);
    this._loadMonth();
  }
  _shiftMonth(n) {
    const m = new Date(this._month.getFullYear(), this._month.getMonth() + n, 1);
    this._month = m;
    this._sel = this._ymd(m.getMonth() === new Date().getMonth() && m.getFullYear() === new Date().getFullYear() ? new Date() : m);
    this._loadMonth();
  }
  _pick(ymd) {
    this._sel = ymd;
    if (!this._config.phone) this._dayOpen = ymd;
    const d = this._day(ymd);
    if (d.getMonth() !== this._month.getMonth()) this._month = new Date(d.getFullYear(), d.getMonth(), 1);
    this._loadMonth();
  }
  // each event listed under every day it covers (all-day ends are exclusive)
  _byDay(events) {
    const out = {};
    for (const e of events) {
      const s = this._d(e.start), end = this._d(e.end);
      const d = new Date(s); d.setHours(0, 0, 0, 0);
      for (let i = 0; i < 62 && (i === 0 || d < end); i++) {
        (out[this._ymd(d)] = out[this._ymd(d)] || []).push(e);
        d.setDate(d.getDate() + 1);
      }
    }
    return out;
  }

  _calendar() {
    if (!(this._config.calendars || []).length) {
      return html`<div class="soon card"><ha-icon icon="mdi:calendar-month-outline"></ha-icon>
        <div class="soon-title">Calendar</div><div class="muted">No calendars set up.</div></div>`;
    }
    const m = this._month, today = this._ymd(new Date());
    const gs = this._gridStart(m);
    const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    const weeks = Math.ceil(((m.getDay() + 6) % 7 + days) / 7);
    const byDay = this._byDay(this._cal || []);
    const cells = Array.from({ length: weeks * 7 }, (_, i) => {
      const d = new Date(gs); d.setDate(d.getDate() + i); return d;
    });
    const thisMonth = m.getMonth() === new Date().getMonth() && m.getFullYear() === new Date().getFullYear();
    // the bedside: today's date on its own, beside the agenda
    if (this._config.bedside) {
      return html`<div class="bed-two bed-cal">${this._dateCard(false)}${this._whatsOn(byDay, today)}</div>`;
    }
    if (!this._config.phone) {
      return html`
        <div class="calendar big">
          <div class="month">
            <div class="month-head">
              <button class="nav-btn" title="Previous month" @click=${() => this._shiftMonth(-1)}>
                <ha-icon icon="mdi:chevron-left"></ha-icon></button>
              <button class="nav-btn" title="Next month" @click=${() => this._shiftMonth(1)}>
                <ha-icon icon="mdi:chevron-right"></ha-icon></button>
              <h1><span class="mon">${MONTHS[m.getMonth()]}</span> <span class="yr">${m.getFullYear()}</span></h1>
              <button class="today-btn" ?disabled=${thisMonth} @click=${() => this._toToday()}>Today</button>
            </div>
            <div class="dow">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => html`<span>${d}</span>`)}</div>
            <div class="mgrid" style="--weeks:${weeks}">
              ${cells.map((d) => {
                const k = this._ymd(d), ev = byDay[k] || [];
                const fit = this._fit || 2;
                const shown = ev.length <= fit ? ev : ev.slice(0, fit - 1);
                return html`
                  <button class="day ${d.getMonth() !== m.getMonth() ? "out" : ""} ${k === today ? "today" : ""}"
                          @click=${() => this._pick(k)}>
                    <span class="dnum">${d.getDate()}</span>
                    ${shown.map((e) => html`<span class="chip" style="--c:${e.colour}"><i></i>
                      <b>${this._when(e, d) === "Ongoing" ? "" : this._when(e, d)}</b><span>${e.summary}</span></span>`)}
                    ${ev.length > shown.length ? html`<span class="more">+${ev.length - shown.length} more</span>` : nothing}
                  </button>`;
              })}
            </div>
          </div>
        </div>`;
    }
    return html`
      <div class="calendar">
        <div class="card month">
          <div class="month-head">
            <h1>${LONG_MONTHS[m.getMonth()]} <span class="muted">${m.getFullYear()}</span></h1>
            ${thisMonth && this._sel === today ? nothing
              : html`<button class="today-btn" @click=${() => this._toToday()}>Today</button>`}
            <button class="nav-btn" title="Previous month" @click=${() => this._shiftMonth(-1)}>
              <ha-icon icon="mdi:chevron-left"></ha-icon></button>
            <button class="nav-btn" title="Next month" @click=${() => this._shiftMonth(1)}>
              <ha-icon icon="mdi:chevron-right"></ha-icon></button>
          </div>
          <div class="dow">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => html`<span>${d}</span>`)}</div>
          <div class="mgrid" style="--weeks:${weeks}">
            ${cells.map((d) => {
              const k = this._ymd(d), ev = byDay[k] || [];
              const fit = this._fit || 2;
              const shown = ev.length <= fit ? ev : ev.slice(0, fit - 1);
              return html`
                <button class="day ${d.getMonth() !== m.getMonth() ? "out" : ""} ${k === today ? "today" : ""} ${k === this._sel ? "sel" : ""}"
                        @click=${() => this._pick(k)}>
                  <span class="dnum">${d.getDate()}</span>
                  ${this._config.phone ? html`<span class="ev-dots">${ev.slice(0, 3).map((e) => html`<i style="background:${e.colour}"></i>`)}</span>` : html`
                    ${shown.map((e) => html`<span class="chip" style="--c:${e.colour}">${e.summary}</span>`)}
                    ${ev.length > shown.length ? html`<span class="more">+${ev.length - shown.length} more</span>` : nothing}`}
                </button>`;
            })}
          </div>
        </div>
        ${this._whatsOn(byDay, today)}
      </div>`;
  }

  _when(e, d) {
    if (!e.start.dateTime) return "All day";
    const s = this._d(e.start);
    return s.toDateString() === d.toDateString() ? this._ampm(s) : "Ongoing";
  }

  _whatsOn(byDay, today) {
    const sel = this._day(this._sel);
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    const groups = [];
    for (let i = 0; i < 8; i++) {
      const d = new Date(sel); d.setDate(d.getDate() + i);
      const k = this._ymd(d), ev = byDay[k] || [];
      if (!ev.length && i > 0) continue;
      const label = k === today ? "Today" : k === this._ymd(tomorrow) ? "Tomorrow"
        : `${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()]} ${d.getDate()} ${LONG_MONTHS[d.getMonth()]}`;
      groups.push({ k, d, label, ev });
    }
    const when = (e, d) => this._when(e, d);
    return html`
      <div class="card whatson">
        <div class="card-title">What's on</div>
        <div class="wo-list">
          ${this._cal == null ? html`<div class="empty muted">Loading…</div>` : groups.map((g) => html`
            <div class="wo-day ${g.k === today ? "is-today" : ""}">${g.label}</div>
            ${g.ev.length ? g.ev.map((e) => html`
              <div class="wo-ev">
                <span class="wo-time">${when(e, g.d)}</span>
                <span class="bar" style="background:${e.colour}"></span>
                <div class="wo-text">
                  <div class="ev-name">${e.summary}</div>
                  ${e.location ? html`<div class="wo-loc muted">${e.location.split(",")[0]}</div>` : nothing}
                </div>
              </div>`) : html`<div class="empty muted">Nothing on.</div>`}`)}
          ${this._cal != null && groups.length === 1 && !groups[0].ev.length
            ? html`<div class="empty muted">Nothing in the week after, either.</div>` : nothing}
        </div>
      </div>`;
  }

  // --- recipes: a static copy of Norish, synced to /local/norish ---------------
  async _loadLib() {
    if (this._lib && Date.now() - this._libAt < 10 * 60 * 1000) return;
    try {
      const r = await fetch(this._u(`${this._config.recipes}/index.json?t=${Date.now()}`), { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      this._lib = await r.json();
      this._libAt = Date.now();
    } catch (e) {
      console.warn("overlook-show: recipes", e);
      if (!this._lib) this._lib = { error: true };
    }
  }

  _img(id) { return this._u(`${this._config.recipes}/img/${id}.jpg?v=${(this._lib.recipes[id] || {}).v || 0}`); }

  // A cast runs the dashboard from cast.home-assistant.io, so a bare "/local/..." or
  // "/api/..." path would point at Google's server. hassUrl() makes it absolute.
  _input(a) { return INPUTS[a.source] || null; }
  _pic(a) { return this._input(a) ? null : this._u(a.entity_picture || TRACK_ART[a.media_title]); }
  // the square beside a title: the artwork, or the input's icon on a tint, or a music note
  _art(a, cls = "") {
    const pic = this._pic(a), i = this._input(a);
    return html`<div class="art ${cls} ${i ? "input-art" : ""}" style=${pic ? `background-image:url('${pic}')` : ""}>
      ${pic ? nothing : html`<ha-icon icon=${(i && i.icon) || "mdi:music-note"}></ha-icon>`}</div>`;
  }
  _title(a) { const i = this._input(a); return i ? i.title : a.media_title; }
  _artist(a) { const i = this._input(a); return i ? i.sub : (a.media_artist || ""); }
  _src(a) { return this._input(a) ? "Input" : (a.app_name || a.source); }
  _u(p) { return p && p[0] === "/" && p[1] !== "/" && this.hass && this.hass.hassUrl ? this.hass.hassUrl(p) : p; }

  _recipeCard(id) {
    const r = this._lib.recipes[id];
    if (!r) return nothing;
    return html`
      <button class="rc" @click=${() => this._openRecipe(id)}>
        <span class="rc-img" style=${r.img ? `background-image:url('${this._img(id)}')` : ""}>
          ${r.img ? nothing : html`<ha-icon icon="mdi:silverware-fork-knife"></ha-icon>`}</span>
        <span class="rc-name">${r.n}</span>
        ${r.t ? html`<span class="rc-meta muted">${r.t} min</span>` : nothing}
      </button>`;
  }

  _bookCard(b) {
    const covers = b.members.filter((id) => (this._lib.recipes[id] || {}).img).slice(0, 4);
    return html`
      <button class="bk" @click=${() => { this._book = b.id; }}>
        <span class="bk-cover n${covers.length}">
          ${covers.map((id) => html`<span style="background-image:url('${this._img(id)}')"></span>`)}
        </span>
        <span class="rc-name">${b.title}</span>
        <span class="rc-meta muted">${b.members.length} recipes</span>
      </button>`;
  }

  _recipes() {
    this._loadLib();
    const L = this._lib;
    if (!L) return html`<div class="soon card"><div class="muted">Loading recipes…</div></div>`;
    if (L.error) return html`<div class="soon card"><ha-icon icon="mdi:cloud-off-outline"></ha-icon>
      <div class="muted">Recipes haven't synced to Home Assistant yet.</div></div>`;
    const book = this._book && L.cookbooks.find((b) => b.id === this._book);
    return html`
      ${this._recipe ? this._recipeSheet() : html`
      <div class="recipes">
        ${book ? html`
          <div class="lib-head">
            <button class="back" @click=${() => { this._book = null; }}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
            <h1>${book.title}</h1><span class="muted">${book.members.length} recipes</span>
          </div>
          <div class="book-grid">${book.members.map((id) => this._recipeCard(id))}</div>` : html`
          <div class="lib-head"><h1>Recipes</h1></div>
          <section class="shelf">
            <div class="card-title">Favourites</div>
            <div class="shelf-row">
              ${L.favorites.length ? L.favorites.map((id) => this._recipeCard(id))
                : html`<div class="empty muted">Heart a recipe in Norish and it shows here.</div>`}
            </div>
          </section>
          <section class="shelf">
            <div class="card-title">Recently added</div>
            <div class="shelf-row">${L.recent.map((id) => this._recipeCard(id))}</div>
          </section>
          <section class="shelf">
            <div class="card-title">Cookbooks</div>
            <div class="shelf-row">${L.cookbooks.map((b) => this._bookCard(b))}</div>
          </section>`}
      </div>`}`;
  }

  _isFav(id) { return !!(this._lib && this._lib.favorites && this._lib.favorites.includes(id)); }

  // HA signs in to Norish and toggles it (shell_command.norish_favourite); the heart
  // changes at once and the index is re-read once HA is done
  async _toggleFav(id) {
    const want = !this._isFav(id);
    const before = this._lib.favorites;
    this._lib = Object.assign({}, this._lib, {
      favorites: want ? [id, ...before] : before.filter((x) => x !== id) });
    try {
      await this._call("shell_command", "norish_favourite", { recipe: id, favourite: want ? "true" : "false" });
      this._libAt = 0;
      this._loadLib();
    } catch (e) {
      console.warn("overlook-show: favourite", e);
      this._lib = Object.assign({}, this._lib, { favorites: before });
    }
  }

  async _openRecipe(id) {
    this._recipe = { id, loading: true };
    try {
      const r = await fetch(this._u(`${this._config.recipes}/r/${id}.json?v=${(this._lib.recipes[id] || {}).v || 0}`));
      const d = await r.json();
      if (this._recipe && this._recipe.id === id) this._recipe = d;
    } catch (e) {
      this._recipe = { id, error: true };
    }
  }

  _recipeSheet() {
    const d = this._recipe;
    const meta = [];
    if (d.total || d.prep || d.cook) meta.push(`${d.total || (d.prep || 0) + (d.cook || 0)} min`);
    if (d.servings) meta.push(`Serves ${d.servings}`);
    return html`
      <div class="recipe">
        <div class="recipe-side">
          <button class="back" @click=${() => { this._recipe = null; }}><ha-icon icon="mdi:close"></ha-icon></button>
          <button class="heart ${this._isFav(d.id) ? "on" : ""}" title="Favourite" @click=${() => this._toggleFav(d.id)}>
            <ha-icon icon=${this._isFav(d.id) ? "mdi:heart" : "mdi:heart-outline"}></ha-icon></button>
          <div class="recipe-photo" style=${(this._lib.recipes[d.id] || {}).img ? `background-image:url('${this._img(d.id)}')` : ""}></div>
          <h2>${d.name || (this._lib.recipes[d.id] || {}).n}</h2>
          ${meta.length ? html`<div class="muted">${meta.join(" · ")}</div>` : nothing}
          ${d.ingredients ? html`
            <div class="card-title">Ingredients</div>
            <ul class="ings">${d.ingredients.map((i) => html`<li>${i}</li>`)}</ul>` : nothing}
        </div>
        <div class="recipe-main">
          ${d.loading ? html`<div class="muted">Loading…</div>` : d.error ? html`<div class="muted">Couldn't load this recipe.</div>` : html`
            <div class="card-title">Method</div>
            <ol class="steps">${d.steps.map((s) => html`<li><span>${s}</span></li>`)}</ol>`}
        </div>
      </div>`;
  }

  // --- photos -------------------------------------------------------------
  // a tap on the slideshow: the kitchen goes Home; the old bedside layout kept its dock over the photos
  _photoTap() { if (!this._config.bedside) this._go("home"); }

  _photos() {
    const cam = this._st(this._config.photos);
    const pic = cam && cam.attributes.entity_picture;
    const when = cam && cam.attributes.captured_at_primary;
    const d = when ? new Date(when) : null;
    const album = cam && cam.attributes.album_title;
    return html`
      <div class="photo" @click=${() => this._photoTap()}>
        ${pic ? html`<img src=${this._u(pic)} alt="">` : nothing}
        <div class="photo-shade"></div>
        <div class="photo-cap">
          ${album ? html`<div class="cap-small">${album}</div>` : nothing}
          ${d ? html`<div class="cap-big">${d.getDate()} ${LONG_MONTHS[d.getMonth()]} ${d.getFullYear()}</div>` : nothing}
        </div>
      </div>`;
  }

  _dateCard(weather = true) {
    const n = this._now;
    const w = weather && this._st(this._config.weather);
    const cond = w ? this._cond(w) : null;
    const f = this._forecast;
    return html`
      <div class="card date-card">
        <div class="date-top">${DAYS[n.getDay()]} ${MONTHS[n.getMonth()]}</div>
        <div class="date-num">${n.getDate()}</div>
        ${w ? html`
          <div class="wx-card">
            ${this._wxIcon(w.state)}
            <span class="wx-temp">${this._deg(w.attributes.temperature)}</span>
            <div class="wx-side">
              <div class="wx-cond">${cond[1]}</div>
              ${f && w.state !== "unavailable" ? html`<div class="wx-hl">H ${Math.round(f.temperature)}°&nbsp;&nbsp;L ${Math.round(f.templow)}°</div>` : nothing}
            </div>
          </div>` : nothing}
      </div>`;
  }

  // the speaker whose card is showing: whatever is playing, else the last one picked
  _speakers() {
    return this._config.speakers.map((s) => {
      const ents = s.entities.map((e) => this._st(e)).filter(Boolean);
      const playing = ents.find((e) => e.state === "playing");
      const paused = ents.find((e) => e.state === "paused" && e.attributes.media_title);
      const shown = playing || paused || ents.find((e) => e.attributes.media_title) || ents[0];
      return Object.assign({}, s, { shown, playing: !!playing });
    });
  }

  _activeSpeaker() {
    const all = this._speakers();
    return all.find((s) => s.name === this._speaker && s.playing)
      || all.find((s) => s.playing && s.auto !== false)
      || all.find((s) => s.name === this._speaker)
      || all[0];
  }

  _mediaCard() {
    const sp = this._activeSpeaker();
    if (!sp || !sp.shown) return nothing;
    const e = sp.shown, a = e.attributes;
    const playing = e.state === "playing";
    const vol = a.volume_level != null ? a.volume_level : null;
    const title = this._title(a) || "Nothing playing";
    const sub = this._artist(a) || (a.media_title ? "" : "Pick a speaker or start something in Spotify");
    // every big screen: the % pill already shows the level, so no bar,
    // just - and + sharing the row as squircles
    const pair = !this._config.phone;
    return html`
      <div class="card media-card">
        <div class="card-title">Active Media</div>
        <div class="media-row">
          ${this._art(a)}
          <div class="media-text">
            ${this._src(a) ? html`<div class="media-src">${this._src(a)}</div>` : nothing}
            <div class="media-title">${title}</div>
            <div class="media-artist">${sub}</div>
          </div>
          ${a.media_title ? html`
            <button class="round play" @click=${() => this._call("media_player", "media_play_pause", { entity_id: e.entity_id })}>
              <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon>
            </button>` : nothing}
        </div>
        <div class="where-row">
          <button class="where" @click=${() => { this._picker = true; }}>
            <ha-icon icon=${sp.icon || "mdi:speaker"}></ha-icon>
            <span>${sp.name}</span>
            <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
          </button>
          ${vol != null ? html`<span class="where-vol">${Math.round(vol * 100)}%</span>` : nothing}
        </div>
        ${vol != null ? html`
          <div class="vol ${pair ? "vol-pair" : ""}">
            <button class="round small" @click=${() => this._call("media_player", "volume_set", { entity_id: e.entity_id, volume_level: clamp(Math.round((vol - VOL_STEP) * 100) / 100, 0, 1) })}>
              <ha-icon icon="mdi:minus"></ha-icon></button>
            ${pair ? nothing : html`<div class="vol-bar"><div style="width:${Math.round(vol * 100)}%"></div></div>`}
            <button class="round small" @click=${() => this._call("media_player", "volume_set", { entity_id: e.entity_id, volume_level: clamp(Math.round((vol + VOL_STEP) * 100) / 100, 0, 1) })}>
              <ha-icon icon="mdi:plus"></ha-icon></button>
          </div>` : nothing}
      </div>`;
  }

  _speakerSheet() {
    const active = this._activeSpeaker();
    return html`
      <div class="scrim ${this._closing ? "closing" : ""}" @click=${() => this._closeSheet(() => { this._picker = false; })} @touchmove=${(ev) => { if (ev.target === ev.currentTarget) ev.preventDefault(); }}>
        <div class="sheet card" @click=${(ev) => ev.stopPropagation()}
             @touchstart=${(ev) => this._swStart(ev, (now) => this._closeSheet(() => { this._picker = false; }, now))} @touchmove=${(ev) => this._swMove(ev)} @touchend=${() => this._swEnd()} @touchcancel=${() => this._swEnd(true)}>
          <div class="card-title">Play on</div>
          ${this._speakers().map((s) => {
            const a = s.shown ? s.shown.attributes : {};
            const on = active && s.name === active.name;
            return html`
              <button class="sheet-row ${on ? "on" : ""}" @click=${() => this._pickSpeaker(s, active)}>
                <ha-icon icon=${s.icon || "mdi:speaker"}></ha-icon>
                <div class="sheet-text">
                  <div class="sheet-name">${s.name}</div>
                  <div class="muted">${s.playing ? `Playing ${a.media_title || ""}` : (s.shown ? s.shown.state.replace("_", " ") : "unavailable")}</div>
                </div>
                ${on ? html`<ha-icon class="tick" icon="mdi:check"></ha-icon>` : nothing}
              </button>`;
          })}
          <div class="sheet-hint muted">Moving music works for Music Assistant playback. Spotify started from your phone stays where it is.</div>
        </div>
      </div>`;
  }

  async _pickSpeaker(target, active) {
    this._picker = false;
    this._speaker = target.name;
    try { localStorage.setItem(this._spKey(), target.name); } catch (e) {}
    if (!active || active.name === target.name || !active.playing) return;
    if (!active.ma || !target.ma) return;
    const src = this._st(active.ma);
    if (!src || src.state !== "playing") return;
    try {
      await this._call("music_assistant", "transfer_queue",
        { entity_id: target.ma, source_player: active.ma, auto_play: true });
    } catch (e) { console.warn("overlook-show: transfer", e); }
  }

  // --- light pill: tap toggles, drag sets brightness -----------------------
  _pill(l) {
    const e = this._st(l.entity);
    if (!e) return nothing;
    const on = e.state === "on";
    const real = on ? Math.round((e.attributes.brightness || 255) / 2.55) : 0;
    const drag = this._dragPct(l.entity);
    this._last = this._last || {};
    if (on) this._last[l.entity] = real;
    const pct = drag != null ? drag : real;
    const lit = drag != null ? drag > 0 : on;
    // the split sits at the brightness; an off light keeps it where it was last
    const at = clamp(lit ? pct : (this._last[l.entity] || 50), 22, 88);
    const rgb = e.attributes.rgb_color;
    return html`
      <div class="pill-wrap">
        <div class="pill-head">
          <div>
            <div class="pill-name">${l.name || e.attributes.friendly_name}</div>
            <div class="pill-state ${lit ? "lit" : ""}"><span class="txt">${lit ? (pct >= 100 ? "On" : `On · ${pct}%`) : "Off"}</span><span class="livetxt"></span></div>
          </div>
          <button class="dots" @click=${() => this._openLight(l.entity)}>
            <ha-icon icon="mdi:dots-vertical"></ha-icon></button>
        </div>
        ${this._split(l.entity, l.icon, lit, pct, at)}
        ${lit && rgb ? html`<button class="swatch" style="background:rgb(${rgb.join(",")})"
            @click=${() => this._openLight(l.entity)}></button>` : nothing}
      </div>`;
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  // the split pill itself: drag to dim, tap = that brightness, tap the bulb = on/off
  _split(id, icon, lit, pct, at, cls = "", style = "") {
    return html`
      <div class="split ${lit ? "lit" : ""} ${cls} ${this._press && this._press.id === id && this._press.moved ? "dragging" : ""}"
           style="--ov-at:${at};${style}" data-lo=${cls === "big" ? 8 : 22} data-hi=${cls === "big" ? 96 : 88}
           @pointerdown=${(ev) => this._pillDown(ev, id, pct)}
           @pointermove=${(ev) => this._pillMove(ev)}
           @pointerup=${(ev) => this._pillUp(ev)}
           @pointercancel=${() => this._pillCancel()}
           @touchmove=${(ev) => ev.preventDefault()}>
        <div class="seg seg-top"></div>
        <div class="seg seg-bot">
          <span class="seg-ico"><ha-icon icon=${icon || "mdi:lightbulb-outline"}></ha-icon></span>
        </div>
      </div>`;
  }

  // --- light sheet: HA's light dialog laid out the same way, in this look --------
  // brightness pill, power, warm/cool white, colour swatches, then the group's bulbs.
  // The corner button still opens HA's own dialog for settings, history and effects.
  _openLight(id) {
    if (!this._st(id)) return;
    fireHaptic("light");
    this._pop = null;
    this._light = id;
    this._lightAt = performance.now();
  }

  _lightSheet() {
    const id = this._light, e = this._st(id);
    if (!e) return nothing;
    const a = e.attributes, on = e.state === "on";
    const modes = a.supported_color_modes || [];
    const dims = modes.some((m) => m !== "onoff");
    const hasCt = modes.includes("color_temp");
    const hasCol = modes.some((m) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(m));
    const real = on ? Math.round((a.brightness || 255) / 2.55) : 0;
    const drag = this._dragPct(id);
    const pct = drag != null ? drag : real;
    const lit = drag != null ? drag > 0 : on;
    this._last = this._last || {};
    if (on) this._last[id] = real;
    const at = clamp(lit ? pct : (this._last[id] || 50), 8, 96);
    const rgb = a.rgb_color;
    const members = Array.isArray(a.entity_id) ? a.entity_id.filter((m) => this._st(m)) : [];
    const close = (now) => this._closeSheet(() => { this._light = null; }, now);
    // the lift that ends the hold arrives as a click on the scrim: don't let it close the sheet it opened
    const scrimClose = () => { if (performance.now() - (this._lightAt || 0) > 700) close(); };
    const full = () => { close(); this._moreInfo(id); };
    const room = !!this._lightRoom;   // a room heading's hold: just the one slider and power
    const state = e.state === "unavailable" ? "Unavailable" : lit ? (dims ? `${pct}%` : "On") : "Off";
    return html`
      <div class="scrim pop-scrim ${this._closing ? "closing" : ""}" @click=${scrimClose} @touchmove=${(ev) => { if (ev.target === ev.currentTarget) ev.preventDefault(); }}>
        <div class="sheet pop lsheet ${this._config.phone || room ? "" : "two"} ${room ? "room" : ""}" @click=${(ev) => ev.stopPropagation()}
             @touchstart=${(ev) => this._swStart(ev, close)} @touchmove=${(ev) => this._swMove(ev)} @touchend=${() => this._swEnd()} @touchcancel=${() => this._swEnd(true)}>
          <div class="grabber"></div>
          <div class="pop-head">
            <span class="pop-ico ${lit ? "lit" : ""}"><ha-icon icon=${a.icon || "mdi:lightbulb"}></ha-icon></span>
            <span class="pop-title">${this._lightName(id)}<span class="lsheet-state ${lit ? "lit" : ""}"><span class="txt">${state}</span><span class="livetxt"></span></span></span>
            ${room ? nothing : html`<button class="round small" title="More settings" @click=${full}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}
            <button class="round small" title="Close" @click=${() => close()}><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="pop-body lsheet-body">
            <div class="lsheet-main">
              ${dims ? this._split(id, a.icon, lit, pct, at, "big", rgb && lit ? `--lit-c:rgb(${rgb.join(",")})` : "")
                : html`<button class="lsheet-onoff ${lit ? "lit" : ""}" @click=${() => this._call("light", "toggle", { entity_id: id })}>
                    <ha-icon icon=${a.icon || "mdi:lightbulb"}></ha-icon></button>`}
              <button class="lsheet-power ${on ? "on" : ""}" title=${on ? "Turn off" : "Turn on"}
                      @click=${() => this._call("light", "toggle", { entity_id: id })}>
                <ha-icon icon="mdi:power"></ha-icon></button>
            </div>
            ${room ? nothing : html`<div class="lsheet-side">
              ${hasCt ? this._ctBar(id, a) : nothing}
              ${hasCol ? this._swatches(id, a) : nothing}
              ${members.length ? html`
                <div class="pop-sub">Lights in this group</div>
                <div class="pop-grid">${members.map((m) => this._memberTile(m))}</div>` : nothing}
            </div>`}
          </div>
        </div>
      </div>`;
  }

  _lightName(id) {
    const l = [...(this._config.lights || []), ...(this._config.phone_rooms || []).flatMap((r) => r.items || [])]
      .find((x) => x.entity === id && x.name) || { name: (this._names || {})[id] };
    const e = this._st(id);
    return (l && l.name) || (e && e.attributes.friendly_name) || id;
  }

  // warm on the left, cool on the right, like HA's own slider
  _ctBar(id, a) {
    const lo = a.min_color_temp_kelvin || 2000, hi = a.max_color_temp_kelvin || 6500;
    const pend = this._ct && this._ct.id === id ? this._ct.k : null;
    const cur = pend != null ? pend : (a.color_mode === "color_temp" && a.color_temp_kelvin) || null;
    const pos = cur != null ? clamp((cur - lo) / (hi - lo) * 100, 0, 100) : null;
    const k = (ev, r) => Math.round(lo + clamp((ev.clientX - r.left) / r.width, 0, 1) * (hi - lo));
    const down = (ev) => {
      ev.currentTarget.setPointerCapture(ev.pointerId);
      const r = ev.currentTarget.getBoundingClientRect();
      this._ctPress = r;
      this._ct = { id, k: k(ev, r) };
    };
    const move = (ev) => { if (this._ctPress) this._ct = { id, k: k(ev, this._ctPress) }; };
    const up = () => {
      if (!this._ctPress || !this._ct) return;
      this._ctPress = null;
      const val = this._ct.k;
      this._call("light", "turn_on", { entity_id: id, color_temp_kelvin: val });
      setTimeout(() => { if (this._ct && this._ct.k === val) this._ct = null; }, 1500);
    };
    return html`
      <div class="pop-sub">White</div>
      <div class="ctbar" @pointerdown=${down} @pointermove=${move} @pointerup=${up} @touchmove=${(ev) => ev.preventDefault()}
           @pointercancel=${() => { this._ctPress = null; this._ct = null; }}>
        <span class="ct-end"><ha-icon icon="mdi:weather-sunset"></ha-icon></span>
        <span class="ct-end cool"><ha-icon icon="mdi:snowflake-variant"></ha-icon></span>
        ${pos != null ? html`<span class="ct-thumb" style="left:${pos}%"></span>` : nothing}
      </div>`;
  }

  _swatches(id, a) {
    const hs = a.color_mode !== "color_temp" && a.hs_color;
    return html`
      <div class="pop-sub">Colour</div>
      <div class="swatches">
        ${SWATCHES.map(([h, sat, label]) => {
          const near = hs && hs[1] > 40 && Math.min(Math.abs(hs[0] - h), 360 - Math.abs(hs[0] - h)) < 16;
          return html`<button class="sw ${near ? "on" : ""}" title=${label} style="--c:hsl(${h} ${sat}% 58%)"
            @click=${() => this._call("light", "turn_on", { entity_id: id, hs_color: [h, sat] })}></button>`;
        })}
      </div>`;
  }

  _memberTile(m) {
    const e = this._st(m), on = e.state === "on";
    const pct = on && e.attributes.brightness ? Math.round(e.attributes.brightness / 2.55) : null;
    return html`
      <button class="ptile ${on ? "on" : ""}" @click=${() => this._call("light", "toggle", { entity_id: m })}>
        <span class="tile-ico"><ha-icon icon=${e.attributes.icon || "mdi:lightbulb"}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${this._lightName(m)}</span>
          <span class="muted">${e.state === "unavailable" ? "Unavailable" : on ? (pct != null && pct < 100 ? `On · ${pct}%` : "On") : "Off"}</span></span>
      </button>`;
  }

  // --- playlists: cover tiles, tap plays on the Active Media speaker ---------
  _playlists() {
    const e = this._st(this._config.playlists);
    const items = (e && e.attributes.items) || [];
    if (!items.length) return nothing;
    return html`
      <div class="card-title pl-title">Playlists</div>
      <div class="pl-row">
        ${items.map((p) => html`
          <button class="pl" style=${p.image ? `background-image:url('${this._u(p.image)}')` : ""}
                  @click=${() => this._playList(p)}>
            <span class="pl-shade"></span>
            <span class="pl-name">${p.name}</span>
          </button>`)}
      </div>`;
  }

  _playList(p) {
    const sp = this._activeSpeaker();
    if (!sp || !sp.ma) return;
    this._speaker = sp.name;
    try { localStorage.setItem(this._spKey(), sp.name); } catch (e) {}
    this._call("music_assistant", "play_media",
      { entity_id: sp.ma, media_id: p.uri, media_type: "playlist", enqueue: "replace" });
  }

  _pillDown(ev, id, pct) {
    const el = ev.currentTarget;
    el.setPointerCapture(ev.pointerId);
    // a tap on the bulb icon toggles; a tap anywhere else on the pill means "this bright"
    const box = el.closest(".pill-wrap, .lsheet");
    this._press = { id, el, box, labels: box ? [...box.querySelectorAll(".pill-state, .lsheet-state")] : [], y: ev.clientY, rect: el.getBoundingClientRect(),
                    moved: false, start: pct, pct, lo: Number(el.dataset.lo) || 22, hi: Number(el.dataset.hi) || 88,
                    icon: !!(ev.target.closest && ev.target.closest(".seg-ico")) };
  }

  // While a finger is down nothing re-renders. Once per animation frame the pill gets one
  // CSS variable (--ov-at, read by the two clip-paths) and the label's plain-text twin is
  // rewritten. Clip-path changes repaint the pill only: no layout, no Lit, so it keeps up
  // with the display (60/120 Hz) even on the Nest Hub.
  _pillMove(ev) {
    const p = this._press;
    if (!p) return;
    if (!p.moved && Math.abs(ev.clientY - p.y) < 4) return;
    if (!p.moved) {
      p.moved = true;
      p.el.classList.add("dragging");
      if (p.box) p.box.classList.add("live");
    }
    p.pct = clamp(Math.round((p.rect.bottom - ev.clientY) / p.rect.height * 100), 0, 100);
    if (!p.raf) p.raf = requestAnimationFrame(() => this._paint(p));
  }

  _paint(p) {
    p.raf = 0;
    p.el.style.setProperty("--ov-at", clamp(p.pct, p.lo, p.hi));
    p.el.classList.toggle("lit", p.pct > 0);
    // the text changes width, which costs a layout, so it updates at ~20 Hz; the fill every frame
    const now = performance.now();
    if (now - (p.textAt || 0) >= 50 || p.pct === 0) {
      p.textAt = now;
      // .livetxt has no Lit bindings inside it, so writing its text directly is safe
      for (const l of p.labels) {
        l.lastElementChild.textContent = p.pct === 0 ? "Off"
          : l.classList.contains("pill-state") ? `On · ${p.pct}%` : `${p.pct}%`;
        l.classList.toggle("zero", p.pct === 0);
      }
    }
  }

  _endLive(p) {
    if (p.raf) cancelAnimationFrame(p.raf);
    p.el.classList.remove("dragging");
    // keep the CSS text up until Lit has drawn the real one, so it never flashes stale
    if (p.box) this.updateComplete.then(() => {
      p.box.classList.remove("live");
      for (const l of p.labels) l.classList.remove("zero");
    });
  }

  _pillCancel() {
    if (this._press) this._endLive(this._press);
    this._press = null;
    this._drag = null;
  }

  // the value to draw for a light: the finger while dragging, then what was sent until HA agrees
  _dragPct(id) {
    const p = this._press;
    if (p && p.id === id && p.moved) return p.pct;
    return this._drag && this._drag.id === id && "pct" in this._drag ? this._drag.pct : null;
  }

  _pillUp() {
    const p = this._press;
    this._press = null;
    if (!p) return;
    this._endLive(p);
    if (!p.moved && p.icon) {
      this._call("light", "toggle", { entity_id: p.id });
      return;
    }
    const pct = p.moved ? p.pct : clamp(Math.round((p.rect.bottom - p.y) / p.rect.height * 100), 1, 100);
    // hold what was sent until HA reports it (see updated()), so the fill never jumps back
    this._drag = { id: p.id, pct, until: Date.now() + 6000 };
    setTimeout(() => this._settle(true), 6100);
    if (pct <= 1) this._call("light", "turn_off", { entity_id: p.id });
    else this._call("light", "turn_on", { entity_id: p.id, brightness_pct: pct });
  }

  // drop the held brightness once HA's state matches it (or after 6 s, whatever HA says)
  _settle(timeout = false) {
    const d = this._drag;
    if (!d || !("pct" in d)) return;
    const e = this._st(d.id);
    const real = e && e.state === "on" ? Math.round((e.attributes.brightness || 255) / 2.55) : 0;
    const done = d.pct <= 1 ? real === 0 : Math.abs(real - d.pct) <= 2;
    if (done || (timeout && Date.now() >= d.until)) this._drag = null;
  }

  // --- heat pump: actual temperature, -/+ for the target, a button per mode ----
  // `extra.head` sits beside the name, `extra.mid` above the mode buttons (the kitchen's Main page)
  _thermostat(id = this._config.climate, extra = {}) {
    const e = this._st(id);
    if (!e) return nothing;
    const a = e.attributes, mode = e.state, step = a.target_temp_step || 0.5;
    const pending = this._drag && this._drag.id === e.entity_id ? this._drag.temp : null;
    const target = pending != null ? pending : a.temperature;
    const label = mode === "off" ? "Off" : mode === "heat_cool" ? "Auto"
      : mode[0].toUpperCase() + mode.slice(1).replace("_", " ");
    const modes = [["heat", "Heat", "mdi:fire"], ["cool", "Cool", "mdi:snowflake"], ["off", "Off", "mdi:power"]]
      .filter(([m]) => (a.hvac_modes || []).includes(m));
    return html`
      <div class="thermo">
        <div class="pill-head"><div class="pill-name">Heat pump</div>${extra.head || nothing}</div>
        <div class="hp-now ${this._links()[id] ? "linked" : ""}" @click=${() => { if (this._links()[id]) this._open(id); }}>
          <span class="hp-temp">${count(a.current_temperature, 1, "°")}</span>
          <span class="hp-mode ${mode}">${label}</span>
          ${this._links()[id] ? html`<ha-icon class="hp-more" icon="mdi:chevron-right"></ha-icon>` : nothing}
        </div>
        <div class="hp-target">
          <button class="hp-step" title="Cooler" @click=${() => this._nudge(e, -step)}>
            <ha-icon icon="mdi:minus"></ha-icon></button>
          <div class="hp-set">${target == null ? "–" : count(Math.round(target / step) * step, step < 1 ? 1 : 0, "°")}</div>
          <button class="hp-step" title="Warmer" @click=${() => this._nudge(e, step)}>
            <ha-icon icon="mdi:plus"></ha-icon></button>
        </div>
        ${extra.mid || nothing}
        <div class="modes">
          ${modes.map(([m, name, icon]) => html`
            <button class="mode ${mode === m ? "on " + m : ""}"
                    @click=${() => this._call("climate", "set_hvac_mode", { entity_id: e.entity_id, hvac_mode: m })}>
              <ha-icon icon=${icon}></ha-icon><span>${name}</span></button>`)}
        </div>
      </div>`;
  }

  // taps add up locally and go to HA once they stop, so three quick taps are one call
  _nudge(e, delta) {
    const a = e.attributes;
    const from = this._drag && this._drag.id === e.entity_id ? this._drag.temp : a.temperature;
    const temp = clamp(from + delta, a.min_temp, a.max_temp);
    this._drag = { id: e.entity_id, temp };
    fireHaptic();
    clearTimeout(this._nudgeTimer);
    this._nudgeTimer = setTimeout(() => {
      this._call("climate", "set_temperature", { entity_id: e.entity_id, temperature: temp });
      setTimeout(() => { if (this._drag && this._drag.id === e.entity_id && this._drag.temp === temp) this._drag = null; }, 2500);
    }, 700);
  }

  _shopping() {
    if (!this._config.todo) return nothing;
    const items = this._todo || [];
    return html`
      <div class="card shopping">
        <div class="card-title">Shopping list <span class="count">${items.length || ""}</span>
          <button class="add" title="Add an item" @click=${() => this._startAdd()}>
            <ha-icon icon="mdi:plus"></ha-icon></button></div>
        ${this._adding ? html`
          <form class="add-row" @submit=${(ev) => this._addItem(ev)}>
            <input id="add-item" placeholder="Add an item" autocomplete="off" enterkeyhint="done"
                   @blur=${(ev) => { if (!ev.target.value.trim()) this._adding = false; }}>
            <button class="add-go" type="submit">Add</button>
          </form>` : nothing}
        <div class="items">
          ${items.length ? items.map((i) => html`
            <button class="item" @click=${() => this._call("todo", "update_item",
              { entity_id: this._config.todo, item: i.uid, status: "completed" })}>
              <span class="box"></span><span>${i.summary}</span>
            </button>`) : html`<div class="empty muted">All done.</div>`}
        </div>
      </div>`;
  }

  async _startAdd() {
    this._adding = true;
    await this.updateComplete;
    const i = this.shadowRoot.getElementById("add-item");
    if (i) i.focus();
  }

  _addItem(ev) {
    ev.preventDefault();
    const input = this.shadowRoot.getElementById("add-item");
    const text = input.value.trim();
    if (!text) { this._adding = false; return; }
    this._call("todo", "add_item", { entity_id: this._config.todo, item: text });
    input.value = "";          // stays open for the next item; tap away to close
    input.focus();
  }

  static styles = [WX_CSS, DETAIL_CSS, css`
    :host {
      --bg: linear-gradient(165deg, #f4f7fd 0%, #e4ecf9 100%);
      --card: rgba(255, 255, 255, 0.78);
      --bar: rgba(255, 255, 255, 0.55);
      --card-edge: rgba(255, 255, 255, 0.95);
      --inset: #eef3fb;
      --sheet: rgba(255, 255, 255, 0.96);
      --pop: rgba(255, 255, 255, 0.94);
      --grid-line: rgba(22, 42, 84, 0.08);
      --ink: #142038;
      --muted: #6c7891;
      --accent: #1d5cf0;
      --accent-soft: rgba(29, 92, 240, 0.12);
      --warm: #f39a43;
      --cool: #3f86f2;
      --track: #dbe5f5;
      --track-strong: #b9c6db;
      --shadow: 0 1px 2px rgba(22, 42, 84, 0.04), 0 10px 30px rgba(22, 42, 84, 0.07);
      --display: "Amazon Ember Display", "Amazon Ember", system-ui, sans-serif;
      --body: "Amazon Ember", system-ui, sans-serif;
      display: block;
    }
    @media (prefers-color-scheme: dark) {
      :host(:not([scheme="light"])) {
        --bg: linear-gradient(165deg, #0b0f18 0%, #121827 100%);
        --card: rgba(29, 35, 50, 0.82);
        --bar: rgba(29, 35, 50, 0.55);
        --card-edge: rgba(255, 255, 255, 0.05);
        --inset: rgba(255, 255, 255, 0.05);
        --sheet: rgba(29, 35, 50, 0.82);
        --pop: rgba(29, 35, 50, 0.82);
        --grid-line: rgba(255, 255, 255, 0.07);
        --ink: #eef2fb;
        --muted: #8e99b0;
        --accent: #6b9bff;
        --accent-soft: rgba(107, 155, 255, 0.16);
        --track: rgba(255, 255, 255, 0.1);
        --track-strong: rgba(255, 255, 255, 0.22);
        --shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
      }
    }
    /* option scheme: an entity that picks the look instead of the device (sun.sun: dark below the horizon) */
    :host([scheme="dark"]) {
        --bg: linear-gradient(165deg, #0b0f18 0%, #121827 100%);
        --card: rgba(29, 35, 50, 0.82);
        --bar: rgba(29, 35, 50, 0.55);
        --card-edge: rgba(255, 255, 255, 0.05);
        --inset: rgba(255, 255, 255, 0.05);
        --sheet: rgba(29, 35, 50, 0.82);
        --pop: rgba(29, 35, 50, 0.82);
        --grid-line: rgba(255, 255, 255, 0.07);
        --ink: #eef2fb;
        --muted: #8e99b0;
        --accent: #6b9bff;
        --accent-soft: rgba(107, 155, 255, 0.16);
        --track: rgba(255, 255, 255, 0.1);
        --track-strong: rgba(255, 255, 255, 0.22);
        --shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
      }
    * { box-sizing: border-box; }
    button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer;
             -webkit-tap-highlight-color: transparent; }
    .screen {
      position: fixed; inset: 0; z-index: 10; overflow: hidden;
      background: var(--bg); color: var(--ink); font-family: var(--body);
      display: grid; grid-template-columns: 88px 1fr;
      padding-top: env(safe-area-inset-top, 0px);
      user-select: none; -webkit-user-select: none;
    }

    .restore { position: fixed; right: 16px; bottom: 16px; z-index: 10; width: 48px; height: 48px;
               border-radius: 50%; background: #1d5cf0; color: #fff; display: grid; place-items: center; }
    .muted { color: var(--muted); }
    .card {
      background: var(--card); border: 1px solid var(--card-edge); border-radius: 30px;
      box-shadow: var(--shadow); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    }
    .card-title { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; color: var(--ink);
                  display: flex; align-items: center; gap: 8px; }
    .count { font-size: 13px; font-weight: 700; color: var(--accent); background: var(--accent-soft);
             border-radius: 999px; padding: 1px 8px; }
    .count:empty { display: none; }

    /* top right: weather and clock, as on the Show */
    .topright { position: absolute; top: calc(env(safe-area-inset-top, 0px) + 18px); right: 30px;
                display: flex; align-items: center; gap: 10px; z-index: 3;
                font-family: var(--body); font-weight: 500; }
    .topright .wx { --mdc-icon-size: 26px; }
    .topright .temp { font-size: 26px; }
    .topright .clock { font-size: 34px; font-weight: 500; letter-spacing: -0.01em; margin-left: 8px;
                       font-variant-numeric: tabular-nums; }
    .topright.on-photo { color: #fff; text-shadow: 0 1px 12px rgba(0, 0, 0, 0.45); }
    .topright.on-photo .clock { font-size: 62px; }
    .topright.on-photo .temp { font-size: 40px; font-weight: 600; }
    .topright.on-photo .wx { --mdc-icon-size: 38px; }
    /* the washing machine bubble */
    .wm { border: 0; font: inherit; font-size: 16px; font-weight: 700; display: flex; align-items: center; gap: 8px;
          padding: 7px 14px 7px 9px; margin-right: 6px; border-radius: 999px; text-shadow: none;
          color: var(--accent); background: color-mix(in srgb, var(--accent) 14%, var(--card)); }
    .wm .wm-ico { width: 26px; height: 26px; flex: none; }
    .wm-run .wm-drum { transform-box: view-box; transform-origin: 12px 14.5px; animation: wm-spin 1.6s linear infinite; }
    .wm-done { color: #fff; background: var(--accent); animation: wm-pulse 2.4s ease-in-out infinite; }
    .on-photo .wm { background: rgba(0, 0, 0, 0.32); color: #fff; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
    .on-photo .wm-done { background: var(--accent); }
    @keyframes wm-spin { 0% { transform: rotate(0deg); } 45% { transform: rotate(200deg); } 55% { transform: rotate(160deg); } 100% { transform: rotate(360deg); } }
    @keyframes wm-pulse { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent) 45%, transparent); }
                          50% { box-shadow: 0 0 0 8px color-mix(in srgb, var(--accent) 0%, transparent); } }
    @media (prefers-reduced-motion: reduce) { .wm-run .wm-drum, .wm-done { animation: none; } }
    /* the forgotten-washing alert: the whole screen glowing light orange to red and back */
    .screen.wa { z-index: 880; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr auto auto; gap: 3.5vh;
          padding: 6vh 5.5vw 6vh; color: #2a0a03; background: #ff8a3d; isolation: isolate; }
    .wa::before { content: ""; position: absolute; inset: -20%; z-index: -1;
                  background: radial-gradient(ellipse at 50% 55%, #ffc27a 0%, #ff8a3d 38%, #e8432c 72%, #b81e1e 100%);
                  animation: wa-breathe 2.6s ease-in-out infinite; }
    .wa::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
                 box-shadow: inset 0 0 6vh 1vh rgba(190, 20, 20, 0.85); animation: wa-edge 2.6s ease-in-out infinite; }
    @keyframes wa-breathe { 0%, 100% { filter: hue-rotate(0deg) saturate(1); transform: scale(1); }
                            50% { filter: hue-rotate(-18deg) saturate(1.25) brightness(0.92); transform: scale(1.08); } }
    @keyframes wa-edge { 0%, 100% { box-shadow: inset 0 0 4vh 0.5vh rgba(200, 30, 20, 0.55); }
                         50% { box-shadow: inset 0 0 14vh 4vh rgba(180, 10, 10, 0.95); } }
    .wa-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 3vw; min-height: 0; }
    .wa-label { display: flex; align-items: center; gap: 1.4vw; font-family: var(--display); font-weight: 700;
                font-size: 6.5vh; white-space: nowrap; padding-top: 1vh; }
    .wa-label ha-icon { --mdc-icon-size: 7.5vh; }
    .wa-ico { height: 34vh; width: auto; flex: none; }
    .wa-drum { transform-box: view-box; transform-origin: 12px 14.5px; animation: wa-rock 2.6s ease-in-out infinite; }
    @keyframes wa-rock { 0%, 100% { transform: rotate(-14deg); } 50% { transform: rotate(14deg); } }
    .wa-text { min-width: 0; }
    .wa-title { font-family: var(--display); font-weight: 800; font-size: min(15vh, 8.2vw); line-height: 0.95;
                letter-spacing: -0.02em; text-wrap: balance; }
    .wa-sub { margin-top: 1.6vh; font-family: var(--display); font-weight: 700; font-size: 6vh; opacity: 0.75; }
    .wa-btn { height: 20vh; border: 0; border-radius: 7vh; background: rgba(42, 10, 3, 0.86); color: #ffd9b0;
              display: flex; align-items: center; justify-content: center; gap: 1.6vw; font-family: var(--display);
              font-weight: 700; font-size: 7vh; transition: transform 0.12s; }
    .wa-btn ha-icon { --mdc-icon-size: 8vh; }
    .wa-btn:active { transform: scale(0.97); }
    @media (prefers-reduced-motion: reduce) { .wa::before, .wa::after, .wa-drum { animation: none; } }
    .np-line { position: absolute; top: calc(env(safe-area-inset-top, 0px) + 112px); right: 30px; z-index: 3;
               max-width: 46%; display: flex; align-items: center; gap: 10px; padding: 8px 16px 8px 12px;
               border-radius: 999px; background: rgba(0, 0, 0, 0.32); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
               color: #fff; font-family: var(--body); text-align: left; }
    .np-line ha-icon { --mdc-icon-size: 22px; color: var(--warm); flex: none; }
    .np-line-text { display: flex; flex-direction: column; min-width: 0; line-height: 1.2; }
    .np-line-text b { font-size: 18px; font-weight: 700; }
    .np-line-text > span { font-size: 15px; font-weight: 500; opacity: 0.8; }

    /* dock */
    .dock { display: flex; flex-direction: column; align-items: center; justify-content: center;
            gap: 14px; padding: 76px 0 24px 16px; }
    .dock-pill { display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 28px;
                 background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow); }
    .dock-btn { width: 52px; height: 52px; border-radius: 18px; display: grid; place-items: center;
                color: var(--muted); transition: background 0.2s, color 0.2s, transform 0.1s; }
    .dock-btn ha-icon { --mdc-icon-size: 26px; }
    .dock-btn.on { background: var(--accent-soft); color: var(--accent); }
    .dock-btn:active { transform: scale(0.94); }
    .photo-btn { background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow);
                 border-radius: 20px; }

    .page { padding: 76px 28px 24px 18px; min-height: 0; height: 100%; }

    /* kitchen: three columns */

    
    .desk-card { padding: 18px 18px 18px; flex: none; }
    .desk-card .card-title { display: flex; align-items: center; gap: 8px; }
    .desk-ico { --mdc-icon-size: 20px; color: var(--muted); }
    .desk-card .wx-card { margin-top: 10px; padding: 0; background: none; border-radius: 0; cursor: pointer; }
    .desk-card .wx-card ha-icon, .desk-card .wx-card .wxi { --mdc-icon-size: 40px; }
    .desk-card .wx-temp { font-family: var(--display); font-size: 40px; font-weight: 700; letter-spacing: -0.02em; }
    .desk-favs { display: grid; grid-template-columns: repeat(var(--n, 1), minmax(0, 1fr)); gap: 10px;
                 height: 250px; margin-top: 12px; }

    

    /* narrow pills (a laptop with the sidebar open): the dots go above the name, which
       then gets the pill's whole width and only breaks a word with a hyphen */
    .desk-favs { container: favs / inline-size; }

    .date-card { flex: 1.15; padding: 22px 22px 18px; display: flex; flex-direction: column;
                 align-items: center; min-height: 0; }
    .date-top { font-family: var(--display); font-weight: 700; font-size: 22px; letter-spacing: 0.02em;
                color: var(--accent); opacity: 0.75; margin-top: 4px; }
    .date-num { font-family: var(--display); font-weight: 800; font-size: clamp(90px, 19vh, 160px);
                line-height: 1; color: var(--accent); letter-spacing: -0.02em; margin: 2px 0 14px; flex: 1; display: flex; align-items: center; }
    .wx-card { margin-top: auto; width: 100%; background: var(--inset); border-radius: 22px;
               padding: 14px 16px; display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: 10px; }
    .wx-card ha-icon, .wx-card .wxi { --mdc-icon-size: 30px; }
    .wx-temp { font-size: 30px; font-weight: 600; }
    .wx-side { text-align: right; }
    .wx-cond { font-size: 14px; font-weight: 600; }
    .wx-hl { font-size: 13px; color: var(--muted); margin-top: 2px; white-space: nowrap; }

    .media-card { flex: 1; padding: 18px 20px; display: flex; flex-direction: column; gap: 12px; justify-content: space-between; min-height: 0; }
    .media-row { display: grid; grid-template-columns: 76px 1fr auto; gap: 12px; align-items: center; }
    .art { width: 76px; height: 76px; border-radius: 16px; background: var(--inset) center / cover;
           display: grid; place-items: center; color: var(--muted); }
    .art.input-art { background: color-mix(in srgb, var(--accent) 16%, var(--card)); color: var(--accent); }
    .art.input-art ha-icon { --mdc-icon-size: 38px; }
    .art.small.input-art ha-icon { --mdc-icon-size: 26px; }
    .media-text { min-width: 0; }
    .media-src { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
    .media-title { font-size: 17px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .media-artist { font-size: 14px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .round { width: 46px; height: 46px; border-radius: 50%; background: var(--accent-soft); color: var(--accent);
             display: grid; place-items: center; transition: transform 0.1s; }
    .round:active { transform: scale(0.92); }
    .round.small { width: 38px; height: 38px; background: var(--inset); color: var(--ink); }
    .round.small ha-icon { --mdc-icon-size: 20px; }
    .where { display: flex; align-items: center; justify-content: center; gap: 8px; height: 44px; border-radius: 999px;
             background: var(--accent-soft); color: var(--accent); font-weight: 600; font-size: 15px; }
    .where ha-icon { --mdc-icon-size: 20px; }
    .where-row { display: flex; gap: 6px; }
    .where-row .where { flex: 1; min-width: 0; }
    .where-row .where span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .where-vol { flex: none; min-width: 66px; height: 44px; padding: 0 14px; border-radius: 999px; display: grid; place-items: center;
                 background: var(--accent-soft); color: var(--accent); font-weight: 600; font-size: 15px; font-variant-numeric: tabular-nums; }
    .where .chev { --mdc-icon-size: 18px; opacity: 0.7; }
    .vol { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px; }
    .vol-bar { height: 8px; border-radius: 999px; background: var(--track); overflow: hidden; }
    .vol-bar div { height: 100%; background: var(--accent); border-radius: 999px; transition: width 0.25s; }

    .fav-scenes { flex: none; display: flex; gap: 10px; margin-top: 12px; }
    .mini-scene { flex: 1 1 0; min-width: 0; height: 96px; padding: 10px 6px; border-radius: 18px; background: var(--inset);
                  display: flex; flex-direction: column; justify-content: flex-start; align-items: center; gap: 6px;
                  text-align: center; }
    .mini-scene ha-icon { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center;
                          background: var(--card); }
    .mini-scene.on { background: var(--accent); color: #fff; }
    .mini-scene.on ha-icon { background: rgba(255, 255, 255, 0.2); color: #fff; }
    .ms-name { font-weight: 600; font-size: 12px; line-height: 1.15; text-wrap: balance; max-width: 100%; }
    .mini-scene ha-icon { color: var(--accent); }
    .mini-scene:active { transform: scale(0.97); }
    .pill-wrap, .thermo { background: var(--inset); border-radius: 24px; padding: 14px; display: flex;
                          flex-direction: column; min-height: 0; }
    .pill-head { min-height: 40px; display: flex; justify-content: space-between; align-items: flex-start; gap: 6px; }
    .dots { width: 30px; height: 30px; margin: -4px -6px 0 0; border-radius: 50%; display: grid; place-items: center;
            color: var(--muted); }
    .dots ha-icon { --mdc-icon-size: 20px; }
    /* two full-size layers, each cut by a clip-path at --ov-at (0-100), 3px apart. Moving the split
       is a repaint of this one element: no layout. --ov-at is registered (see the bottom of the
       file) so it can transition when HA changes the light; the transition is off while dragging. */
    .split { --w: 72px; --r: calc(var(--w) / 2); flex: 1; min-height: 0; width: var(--w); margin: 12px auto 4px;
             position: relative; touch-action: none; cursor: pointer; contain: strict; will-change: transform;
             transition: --ov-at 0.18s ease-out; }
    .split.dragging { transition: none; }
    .seg { position: absolute; inset: 0; background: var(--track); transition: background 0.2s; }
    .seg-top { clip-path: inset(0 0 calc(var(--ov-at) * 1% + 1.5px) 0 round var(--r) var(--r) 6px 6px); }
    .seg-bot { clip-path: inset(calc((100 - var(--ov-at)) * 1% + 1.5px) 0 0 0 round 6px 6px var(--r) var(--r));
               display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; color: var(--muted); }
    .livetxt, .live .txt { display: none; }
    .live .livetxt { display: inline; }
    .live .pill-state, .live .lsheet-state { color: var(--warm); }
    /* fixed height + strict containment: a changing % re-lays out the label only, not the page */
    .pill-state, .lsheet-state { height: 18px; line-height: 18px; contain: strict; white-space: nowrap; }
    .live .pill-state { font-weight: 600; }
    .live .pill-state.zero, .live .lsheet-state.zero { color: var(--muted); }
    .seg-ico { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; }
    .seg-bot ha-icon { --mdc-icon-size: 30px; opacity: 0.7; }
    .split.lit .seg-bot { background: var(--warm); color: #fff; }
    .split.lit .seg-bot ha-icon { opacity: 1; }
    .swatch { position: absolute; right: 14px; bottom: 14px; width: 20px; height: 20px; border-radius: 50%;
              box-shadow: 0 0 0 3px var(--card), 0 1px 4px rgba(0, 0, 0, 0.25); }
    .pill-wrap { position: relative; }
    .pl-title { margin-top: 14px; }
    .pl-row { flex: none; height: clamp(100px, 13.5vh, 120px); margin: 12px -22px -22px; padding: 0 22px 22px; display: flex; gap: 12px;
              overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 22px; scrollbar-width: none; }
    .pl-row::-webkit-scrollbar { display: none; }
    .pl { position: relative; flex: none; height: 100%; aspect-ratio: 1; border-radius: 20px; overflow: hidden;
          background: var(--inset) center / cover; scroll-snap-align: start; text-align: left; }
    .pl:active { transform: scale(0.97); }
    .pl-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 55%); }
    .pl-name { position: absolute; left: 12px; right: 12px; top: 10px; color: #fff; font-weight: 600; font-size: 15px;
               line-height: 1.2; text-shadow: 0 1px 6px rgba(0,0,0,.35); display: -webkit-box; -webkit-line-clamp: 2;
               -webkit-box-orient: vertical; overflow: hidden; }
    .pill-name { font-size: 15px; font-weight: 600; line-height: 1.15; }
    .pill-state { font-size: 13px; color: var(--muted); margin-top: 2px; }
    .pill-state.lit { color: var(--warm); font-weight: 600; }

    /* heat pump: rows spread down the tile, the mode buttons take what is left */
    .thermo { gap: 12px; }
    .hp-now { display: flex; align-items: baseline; gap: 10px; }
    .hp-temp { font-family: var(--display); font-weight: 700; font-size: clamp(30px, 6vh, 48px); line-height: 1;
               letter-spacing: -0.02em; }
    .hp-mode { font-size: 16px; font-weight: 600; color: var(--muted); }
    .hp-mode.heat { color: var(--warm); }
    .hp-mode.cool { color: var(--cool); }
    .hp-target { margin-top: 32px; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 8px; }
    .hp-step { width: 60px; height: 60px; border-radius: 18px; background: var(--card); display: grid; place-items: center; }
    .hp-step:active { transform: scale(0.94); }
    .hp-step ha-icon { --mdc-icon-size: 28px; }
    .hp-set { display: flex; flex-direction: column; align-items: center; font-size: 26px; font-weight: 700; line-height: 1.1; }
    /* short buttons sat at the foot of the tile, the free space opens above them */
    .modes { flex: none; height: 64px; margin-top: auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .mode { border-radius: 18px; background: var(--card); display: flex; align-items: center;
            justify-content: center; gap: 6px; font-weight: 600; font-size: 14px; color: var(--ink); }
    .mode ha-icon { --mdc-icon-size: 24px; color: var(--muted); }
    .mode:active { transform: scale(0.96); }
    .mode.on.heat { background: var(--warm); color: #fff; }
    .mode.on.cool { background: var(--cool); color: #fff; }
    .mode.on.off { background: var(--ink); color: var(--card); }
    .mode.on ha-icon { color: inherit; }

    /* right column */
    .shopping { padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; min-height: 0; }

    .shopping { flex: 1.1; }
    .empty { font-size: 14px; line-height: 1.4; }

    
    .ev-name { font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .add { margin-left: auto; width: 34px; height: 34px; border-radius: 50%; background: var(--accent-soft);
           color: var(--accent); display: grid; place-items: center; }
    .add ha-icon { --mdc-icon-size: 20px; }
    .add-row { display: flex; gap: 8px; }
    .add-row input { flex: 1; min-width: 0; height: 40px; border-radius: 12px; border: 1.5px solid var(--track-strong);
                     background: var(--inset); color: var(--ink); font: inherit; font-size: 16px; padding: 0 12px;
                     outline: none; user-select: text; -webkit-user-select: text; }
    .add-row input:focus { border-color: var(--accent); }
    .add-go { height: 40px; padding: 0 16px; border-radius: 12px; background: var(--accent); color: #fff; font-weight: 600; }
    .items { display: flex; flex-direction: column; gap: 2px; overflow: auto; min-height: 0; }
    .item { display: flex; align-items: center; gap: 12px; text-align: left; font-size: 16px; padding: 7px 0; }
    .box { width: 22px; height: 22px; border-radius: 7px; border: 2px solid var(--track-strong); flex: none; }
    .item:active .box { background: var(--accent); border-color: var(--accent); }

    

    /* recipes */
    .recipes { height: 100%; display: flex; flex-direction: column; gap: 14px; min-height: 0; }
    .lib-head { display: flex; align-items: center; gap: 12px; min-height: 44px; }
    .lib-head h1 { font-family: var(--display); font-weight: 700; font-size: 28px; margin: 0; letter-spacing: -0.01em; }
    .back { width: 44px; height: 44px; border-radius: 50%; background: var(--card); box-shadow: var(--shadow);
            display: grid; place-items: center; flex: none; }
    .shelf { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px; }
    .shelf-row { flex: 1; min-height: 0; display: flex; gap: 14px; overflow-x: auto; scrollbar-width: none;
                 margin: 0 -28px 0 -4px; padding: 2px 28px 6px 4px; scroll-snap-type: x proximity; }
    .shelf-row::-webkit-scrollbar { display: none; }
    .shelf-row .empty { align-self: center; }
    .rc, .bk { flex: none; height: 100%; aspect-ratio: 0.92; display: flex; flex-direction: column; gap: 6px;
               padding: 8px 8px 10px; border-radius: 22px; background: var(--card); border: 1px solid var(--card-edge);
               box-shadow: var(--shadow); text-align: left; scroll-snap-align: start; min-height: 0; }
    .rc:active, .bk:active { transform: scale(0.97); }
    .rc-img, .bk-cover { flex: 1; min-height: 0; border-radius: 15px; background: var(--inset) center / cover;
                         display: grid; place-items: center; color: var(--muted); overflow: hidden; }
    .bk-cover { display: grid; gap: 2px; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; place-items: stretch; }
    .bk-cover span { background: var(--inset) center / cover; }
    .bk-cover.n1 span, .bk-cover.n2 span, .bk-cover.n3 span:first-child { grid-row: span 2; }
    .bk-cover.n1 span { grid-column: span 2; }
    .rc-name { font-size: 14px; font-weight: 600; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2;
               -webkit-box-orient: vertical; overflow: hidden; flex: none; padding: 0 2px; }
    .rc-meta { font-size: 12px; flex: none; padding: 0 2px; margin-top: -3px; }
    .book-grid { flex: 1; min-height: 0; overflow-y: auto; display: grid; gap: 14px; align-content: start;
                 grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); padding: 2px 4px 20px; }
    .book-grid { grid-auto-rows: max-content; }
    .book-grid .rc { height: auto; aspect-ratio: auto; min-height: auto; }
    .book-grid .rc-img { flex: none; aspect-ratio: 4 / 3; }
    .book-grid .rc-name { min-height: 2.4em; }

    .recipe { height: 100%; min-height: 0;
              display: grid; grid-template-columns: minmax(260px, 0.8fr) 1.2fr; gap: 18px; }
    .recipe-side, .recipe-main { background: var(--card); border: 1px solid var(--card-edge); border-radius: 30px;
                                 box-shadow: var(--shadow); padding: 18px 20px; overflow-y: auto; min-height: 0;
                                 backdrop-filter: blur(30px); -webkit-backdrop-filter: blur(30px); }
    .recipe-side { position: relative; display: flex; flex-direction: column; gap: 8px; }
    .recipe-side .back { position: absolute; top: 26px; left: 28px; z-index: 1; }
    .heart { position: absolute; top: 26px; right: 28px; z-index: 1; width: 44px; height: 44px; border-radius: 50%;
             background: var(--card); box-shadow: var(--shadow); display: grid; place-items: center; color: var(--muted); }
    .heart.on { color: #e5484d; }
    .heart:active { transform: scale(0.9); }
    .recipe-photo { flex: none; aspect-ratio: 4 / 3; border-radius: 20px; background: var(--inset) center / cover; }
    .recipe h2 { font-size: 20px; line-height: 1.2; margin: 6px 0 0; }
    .recipe .card-title { margin-top: 10px; }
    .ings { margin: 0; padding: 0; list-style: none; font-size: 15px; line-height: 1.35; }
    .ings li { padding: 7px 0; border-bottom: 1px solid var(--track); }
    .steps { margin: 10px 0 0; padding: 0; list-style: none; counter-reset: s; display: flex; flex-direction: column; gap: 14px; }
    .steps li { counter-increment: s; display: grid; grid-template-columns: 34px 1fr; gap: 12px; font-size: 17px; line-height: 1.45; }
    .steps li::before { content: counter(s); width: 30px; height: 30px; border-radius: 50%; background: var(--accent-soft);
                        color: var(--accent); font-weight: 700; font-size: 14px; display: grid; place-items: center; margin-top: 1px; }

    /* placeholder pages */
    /* home: room tabs */

    

    .tab { display: flex; align-items: center; gap: 8px; height: 46px; padding: 0 18px; border-radius: 999px; flex: none;
           background: var(--card); box-shadow: var(--shadow); font-weight: 600; font-size: 15px; color: var(--muted); }
    .tab ha-icon { --mdc-icon-size: 20px; }
    .tab.on { background: var(--accent); color: #fff; }
    /* status pills: the room-tab shape; people always, alerts only while on */
    .status { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
    .status::-webkit-scrollbar { display: none; }
    .screen > .status { position: absolute; z-index: 2; top: calc(env(safe-area-inset-top, 0px) + 10px); left: 98px;
                        right: 250px; padding: 8px 8px 24px; pointer-events: none; }
    .screen > .status .tab { pointer-events: auto; }
    .st { color: var(--ink); }
    .st-home ha-icon { color: #3f8f63; }
    .st-away { color: var(--muted); }
    .st-away ha-icon { color: #7b63b8; }
    .st.warn { background: color-mix(in srgb, var(--warm) 18%, var(--card)); color: color-mix(in srgb, var(--warm) 75%, var(--ink)); }
    .st.bad { background: color-mix(in srgb, #e5484d 16%, var(--card)); color: color-mix(in srgb, #e5484d 80%, var(--ink)); }
    .st.cool { background: color-mix(in srgb, var(--cool) 16%, var(--card)); color: color-mix(in srgb, var(--cool) 80%, var(--ink)); }
    .st.accent { background: var(--accent-soft); color: var(--accent); }
    .st.ok { background: color-mix(in srgb, #3f8f63 16%, var(--card)); color: color-mix(in srgb, #3f8f63 80%, var(--ink)); }
    .st.sec small { font-size: 12px; font-weight: 600; opacity: 0.8; }
    .st.count { background: color-mix(in srgb, var(--pill) 18%, var(--card)); color: color-mix(in srgb, var(--pill) 80%, var(--ink)); }
    .st.count small { font-size: 12px; font-weight: 600; opacity: 0.8; }
    .sec-cams { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .sec-cams.one { grid-template-columns: 1fr; }
    .sec-cams.one .sec-cam { aspect-ratio: 16 / 9; }
    .sec-cams.one .sec-name { display: none; }
    .sec-cam { position: relative; aspect-ratio: 4 / 3; max-width: 100%; border-radius: 18px; overflow: hidden;
               background: #000; }
    .sec-cam.tap { cursor: pointer; }
    .sec-cam img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .sec-off { height: 100%; background: color-mix(in srgb, var(--ink) 8%, var(--card)); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
               color: var(--muted); font-size: 13px; font-weight: 600; }
    .sec-name { position: absolute; left: 10px; bottom: 10px; padding: 4px 10px; border-radius: 999px; font-size: 12px;
                font-weight: 700; color: #fff; background: rgba(0, 0, 0, 0.45); }
    .sec-none { display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-radius: 16px; font-weight: 600;
                color: #3f8f63; background: color-mix(in srgb, #3f8f63 12%, var(--card)); }
    .st.reading small { font-size: 12px; font-weight: 500; color: var(--muted); }
    /* the Nest Hub and the tablet: people, alerts and the four readings fit beside the clock without labels */
    .room { flex: 1; min-height: 0; display: grid; grid-template-columns: auto minmax(340px, 1fr); grid-template-rows: 1fr auto; gap: 16px; }
    .all-btn { margin-left: auto; height: 36px; padding: 0 16px; border-radius: 999px; background: var(--inset);
               font-size: 14px; font-weight: 600; }
    .player { padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; flex: none; }
    .player-row { display: grid; grid-template-columns: 52px 1fr auto; gap: 12px; align-items: center; }
    .art.small { width: 52px; height: 52px; border-radius: 12px; }
    .player-title { font-size: 16px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tile { display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; align-items: center; padding: 12px 16px;
            text-align: left; flex: none; }
    .tile-ico { width: 44px; height: 44px; border-radius: 50%; background: var(--inset); display: grid; place-items: center; color: var(--muted); }
    .tile.on .tile-ico { background: var(--warm); color: #fff; }
    .tile.on:not(.light-tile) .tile-ico { background: var(--accent); }
    .plant .tile-ico { background: rgba(63, 143, 99, 0.14); color: #3f8f63; }
    /* ha-icon is a line box (22.4px tall for a 20px glyph), which drops the glyph 1.4px below centre */
    .tile-ico ha-icon { display: flex; }
    /* mdi:air-humidifier is drawn 1px low (y 4-22 of 24) with its weight on the left */
    ha-icon[icon="mdi:air-humidifier"] { translate: 0.5px -0.8px; }
    .tile-text { display: flex; flex-direction: column; min-width: 0; }
    .tile-name { font-weight: 600; font-size: 15px; }
    .tile-text .muted { font-size: 13px; }
    .tile-val { font-size: 24px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .tile-val small { font-size: 14px; color: var(--muted); margin-left: 1px; }

    
    .scene { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start;
             height: 120px; min-width: 150px; padding: 16px 18px; border-radius: 24px; text-align: left;
             font-weight: 600; font-size: 16px; flex: none; }
    .scene ha-icon { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
                     background: var(--accent-soft); color: var(--accent); }
    .scene.on { background: var(--accent); color: #fff; }
    .scene.on ha-icon { background: rgba(255, 255, 255, 0.2); color: #fff; }
    .scene:active, .tile:active { transform: scale(0.98); }
    /* on/off: colours fade over a quarter second instead of flipping (the press shrink stays quick) */
    .tile, .mini-scene, .ph-group, .air-tile.control-tile {
      transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease, transform 0.12s; }
    .tile-ico, .mini-scene ha-icon, .air-tile.control-tile .air-ico, .control-tile .air-q, .tile .muted {
      transition: background-color 0.25s ease, color 0.25s ease; }

    

    

    

    /* calendar */
    .calendar { display: grid; grid-template-columns: 2.7fr 1fr; gap: 18px; height: 100%; min-height: 0; }
    .month { padding: 20px 20px 16px; display: flex; flex-direction: column; min-height: 0; }
    .month-head { display: flex; align-items: center; gap: 10px; padding: 0 4px 12px; }
    .month-head h1 { font-family: var(--display); font-weight: 700; font-size: 28px; margin: 0 auto 0 0;
                     letter-spacing: -0.01em; }
    .month-head h1 .muted { font-weight: 500; }
    .nav-btn { width: 44px; height: 44px; border-radius: 50%; background: var(--inset); display: grid; place-items: center; }
    .today-btn { height: 44px; padding: 0 18px; border-radius: 999px; background: var(--accent-soft);
                 color: var(--accent); font-weight: 600; font-size: 15px; }
    .dow { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; padding: 0 0 6px; }
    .dow span { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
                color: var(--muted); padding-left: 10px; }
    .mgrid { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(7, 1fr);
             grid-template-rows: repeat(var(--weeks), 1fr); gap: 6px; }
    .day { min-width: 0; min-height: 0; overflow: hidden; border-radius: 16px; background: var(--inset);
           padding: 6px 6px 6px; display: flex; flex-direction: column; align-items: stretch; gap: 3px; text-align: left; }
    .day.out { background: transparent; }
    .day.out .dnum { color: var(--muted); opacity: 0.6; }
    .day.sel { box-shadow: inset 0 0 0 2px var(--accent); }
    .dnum { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; flex: none;
            font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .day.today .dnum { background: var(--accent); color: #fff; }
    .chip { font-size: 12px; font-weight: 600; line-height: 1.25; padding: 2px 6px; border-radius: 6px;
            background: color-mix(in srgb, var(--c) 16%, transparent); border-left: 3px solid var(--c);
            white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: none; }
    .more { font-size: 11px; font-weight: 600; line-height: 16px; color: var(--muted); padding-left: 6px; flex: none; }
    /* the big screen's month: a full-width grid of lines, chips with a colour bar and the time */
    .calendar.big { display: flex; flex-direction: column; }
    .big .month { flex: 1; padding: 0; background: none; box-shadow: none; border: 0; }
    .big .month-head { gap: 8px; padding: 2px 0 16px; }
    .big .month-head h1 { font-size: 30px; margin: 0 auto 0 8px; }
    .big .month-head .mon { color: var(--accent); font-weight: 800; text-transform: uppercase; }
    .big .month-head .yr { color: var(--accent); opacity: 0.55; font-weight: 500; }
    .big .nav-btn { width: 40px; height: 40px; background: var(--card); box-shadow: var(--shadow); }
    .big .today-btn { height: 40px; background: var(--card); color: var(--ink); box-shadow: var(--shadow); font-size: 14px; }
    .big .today-btn:disabled { opacity: 0.45; box-shadow: none; }
    .big .dow { gap: 0; padding: 0 0 8px; }
    .big .dow span { text-align: center; padding: 0; font-size: 15px; font-weight: 700; color: var(--ink);
                     text-transform: none; letter-spacing: 0; }
    .big .mgrid { gap: 0; border-top: 1px solid var(--grid-line); border-left: 1px solid var(--grid-line); }
    .big .day { border-radius: 0; background: none; border-right: 1px solid var(--grid-line);
                border-bottom: 1px solid var(--grid-line); padding: 6px 6px 6px; gap: 4px; }
    .big .day.out > * { opacity: 0.4; }
    .big .day.today { box-shadow: inset 0 0 0 2px var(--accent); border-radius: 14px; }
    .big .dnum { align-self: center; width: auto; height: 22px; font-size: 14px; font-weight: 600; }
    .big .day.today .dnum { background: none; color: var(--accent); font-weight: 800; }
    .big .chip { display: flex; align-items: center; gap: 5px; border: 0; border-radius: 7px; padding: 3px 6px;
                 background: var(--card); box-shadow: 0 1px 2px rgba(22, 42, 84, 0.06); font-weight: 500; }
    .big .chip i { flex: none; width: 4px; height: 13px; border-radius: 2px; background: var(--c); }
    .big .chip b { flex: none; font-weight: 700; }
    .big .chip b:empty { display: none; }
    .big .chip span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
    .big .more { align-self: stretch; text-align: center; padding: 2px 0; border-radius: 7px; background: var(--card); }
    .whatson { padding: 20px 20px 8px; display: flex; flex-direction: column; min-height: 0; }
    .wo-list { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; margin-top: 4px; padding-bottom: 12px; }
    .wo-list::-webkit-scrollbar { display: none; }
    .wo-day { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
              color: var(--muted); margin: 14px 0 8px; }
    .wo-day.is-today { color: var(--accent); }
    .wo-ev { display: grid; grid-template-columns: 56px 4px 1fr; gap: 10px; align-items: stretch;
             padding: 8px 0; }
    .wo-time { font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; padding-top: 1px; }
    .wo-ev .bar { border-radius: 4px; }
    .wo-text { min-width: 0; }
    .wo-text .ev-name { font-size: 16px; white-space: normal; }
    .wo-loc { font-size: 13px; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .soon { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
    .soon ha-icon { --mdc-icon-size: 48px; color: var(--accent); }
    .soon-title { font-family: var(--display); font-size: 28px; font-weight: 700; }

    /* speaker sheet */
    .scrim { position: absolute; inset: 0; background: rgba(8, 14, 28, 0.35); display: grid; place-items: center; z-index: 5; }
    .sheet { width: min(440px, 90vw); padding: 20px; display: flex; flex-direction: column; gap: 6px; background: var(--sheet);
             backdrop-filter: blur(30px); }
    .sheet .card-title { margin-bottom: 6px; }
    .sheet-row { display: grid; grid-template-columns: 28px 1fr auto; align-items: center; gap: 12px; text-align: left;
                 padding: 12px 14px; border-radius: 18px; }
    .sheet-row.on { background: var(--accent-soft); }
    .sheet-row .tick { color: var(--accent); }
    .sheet-name { font-weight: 600; font-size: 16px; }
    .sheet-row .muted { font-size: 13px; text-transform: none; }
    .sheet-hint { font-size: 12px; margin-top: 6px; line-height: 1.4; }

    /* photos */
    .photo { position: absolute; inset: 0; }
    .photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .photo-shade { position: absolute; inset: 0; pointer-events: none;
                   background: linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,.5) 100%); }
    .photo-cap { position: absolute; left: 40px; bottom: 36px; color: #fff; text-shadow: 0 1px 10px rgba(0,0,0,.4); }
    .cap-small { font-size: 14px; font-weight: 500; opacity: 0.85; }
    .cap-big { font-size: 20px; font-weight: 600; letter-spacing: -0.01em; margin-top: 2px; }

    /* compact: an 8-inch tablet may only be ~600px tall in CSS pixels */
    @media (max-height: 680px) {
      .screen { grid-template-columns: 76px 1fr; }
      .dock { padding: 60px 0 16px 12px; }
      .dock-btn { width: 46px; height: 46px; border-radius: 15px; }
      .dock-btn ha-icon { --mdc-icon-size: 23px; }
      .page { padding: 62px 18px 14px 12px; }
      .topright { top: calc(env(safe-area-inset-top, 0px) + 12px); right: 22px; }
      .topright .clock { font-size: 28px; }
      .topright .temp { font-size: 22px; }
      .calendar { gap: 12px; }
      .month { padding: 14px 14px 12px; }
      .month-head { padding-bottom: 8px; }
      .month-head h1 { font-size: 22px; }
      .nav-btn, .today-btn { height: 38px; }
      .nav-btn { width: 38px; }
      .mgrid, .dow { gap: 4px; }
      .day { border-radius: 12px; padding: 4px; }
      .dnum { width: 24px; height: 24px; font-size: 13px; }
      .chip { font-size: 11px; }
      .whatson { padding: 14px 14px 6px; }
      .card { border-radius: 24px; }
      .card-title { font-size: 15px; }
      .date-card { padding: 14px 14px 12px; }
      .date-top { font-size: 17px; }
      .date-num { margin: 0 0 8px; }
      .wx-card { padding: 8px 12px; border-radius: 16px; gap: 6px; }
      .wx-card ha-icon, .wx-card .wxi { --mdc-icon-size: 24px; }
      .wx-temp { font-size: 22px; }
      .wx-cond { font-size: 12px; }
      .wx-hl { font-size: 11px; }
      .media-card { padding: 12px 14px; gap: 8px; }
      .media-row { grid-template-columns: 52px 1fr auto; gap: 10px; }
      .art { width: 52px; height: 52px; border-radius: 12px; }
      .media-title { font-size: 15px; }
      .media-artist { font-size: 13px; }
      .round { width: 40px; height: 40px; }
      .round.small { width: 32px; height: 32px; }
      .where, .where-vol { height: 36px; font-size: 14px; }

      .pill-wrap, .thermo { padding: 10px 12px; border-radius: 18px; }
      .pill-head { min-height: 34px; }
      .pill-name { font-size: 14px; }
      .pill-state { font-size: 12px; }
      .split { --w: 56px; margin-top: 8px; }
      .seg-bot { padding-bottom: 4px; }
      .seg-ico { width: 44px; height: 44px; }
      .seg-bot ha-icon { --mdc-icon-size: 24px; }
      .swatch { right: 10px; bottom: 10px; width: 16px; height: 16px; }
      .thermo { gap: 5px; }
      .hp-step { width: 42px; height: 40px; border-radius: 13px; }
      .hp-set { font-size: 21px; }
      .modes { height: 42px; gap: 6px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .fav-scenes { margin-top: 8px; gap: 8px; }
      .mini-scene { height: 68px; padding: 7px 4px; gap: 4px; border-radius: 14px; }
      .mini-scene ha-icon { width: 28px; height: 28px; --mdc-icon-size: 18px; }
      .ms-name { font-size: 11px; }
      .hp-target { margin-top: 14px; }
      .hp-now { gap: 6px; }
      .hp-temp { font-size: 32px; }
      .mode { border-radius: 14px; font-size: 12px; gap: 3px; padding: 0 4px; min-width: 0; }
      .mode ha-icon { --mdc-icon-size: 20px; }
      .pl-title { margin-top: 12px; }
      .pl-row { height: 96px; margin: 8px -16px -16px; padding: 0 16px 16px; gap: 10px; scroll-padding: 0 16px; }
      .pl { border-radius: 16px; }
      .pl-name { font-size: 13px; left: 9px; top: 8px; }
      .shopping { padding: 12px 14px; gap: 6px; }
      .item { font-size: 15px; padding: 5px 0; }
      .add { width: 30px; height: 30px; }

      
      .recipe { gap: 12px; }
      .lib-head h1 { font-size: 22px; }
      .rc-name { font-size: 13px; }
    }

    /* phone: one scrolling column, a floating tab bar, every card at its natural height */
    .screen.phone { display: block; padding-top: 0; }
    .phone .page { height: 100%; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
                   padding: calc(env(safe-area-inset-top, 0px) + 14px) 16px calc(env(safe-area-inset-bottom, 0px) + 104px); }
    .phone .card { border-radius: 26px; }
    .screen.phone::after { content: ""; position: absolute; z-index: 3; left: 0; right: 0; bottom: 0; pointer-events: none;
                           height: calc(env(safe-area-inset-bottom, 0px) + 120px);
                           backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
                           -webkit-mask-image: linear-gradient(to bottom, transparent, #000 55%);
                           mask-image: linear-gradient(to bottom, transparent, #000 55%); }
    .ph-sec { display: flex; align-items: center; gap: 9px; padding: 0 4px; min-height: 40px; font-size: 17px; font-weight: 700;
              letter-spacing: -0.01em; }
    .ph-sec ha-icon { --mdc-icon-size: 20px; color: var(--muted); }
    .ph-group { margin-left: auto; width: 40px; height: 40px; border-radius: 50%; background: var(--card);
                box-shadow: var(--shadow); display: grid; place-items: center; color: var(--muted); }
    .ph-group ha-icon { --mdc-icon-size: 20px; color: inherit; }
    .ph-group.on { background: var(--warm); color: #fff; }
    /* players take two rows with the small tiles stacked beside them, as on ha-phone */
    .ph-grid { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: minmax(62px, auto); grid-auto-flow: dense; gap: 10px; }
    .ph-grid .player { grid-row: span 2; justify-content: space-between; }
    .ph-grid .plant .tile-text .muted { display: none; }
    .ph-grid .player, .ph-grid .tile { min-width: 0; }
    .ph-grid .tile { grid-template-columns: 38px 1fr auto; gap: 10px; padding: 10px 12px; border-radius: 20px; min-height: 62px; }
    .ph-grid .tile-ico { width: 38px; height: 38px; }
    .ph-grid .tile-ico ha-icon { --mdc-icon-size: 20px; }
    .ph-grid .tile-name { font-size: 14px; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2;
                          -webkit-box-orient: vertical; overflow: hidden; }
    .ph-grid .tile-text .muted { font-size: 12px; }
    .ph-grid .tile-val { font-size: 18px; }
    .tile-ico.tap { cursor: pointer; transition: transform 0.12s, background-color 0.25s ease, color 0.25s ease; }
    .tile-ico.tap:active { transform: scale(0.9); }
    .light-tile.on { background: color-mix(in srgb, var(--warm) 14%, var(--card)); }
    /* plugs, switches and toggles fill like a lit light, in their own accent */
    .tile.on:not(.light-tile) { background: color-mix(in srgb, var(--accent) 14%, var(--card)); }
    .ph-grid .player { padding: 12px; gap: 10px; border-radius: 20px; }
    .ph-grid .player-row { grid-template-columns: 40px 1fr; gap: 10px; }
    .ph-grid .player-row .round.play { position: absolute; width: 0; height: 0; overflow: hidden; }
    .ph-grid .art.small { width: 40px; height: 40px; border-radius: 10px; }
    .ph-grid .player-title { font-size: 14px; }
    .ph-grid .media-artist { font-size: 12px; }
    .ph-grid .vol { gap: 6px; }
    .ph-grid .player .round.small { border-radius: 13px; }
    .ph-grid .transport { display: flex; justify-content: center; }
    .ph-grid .transport.power-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .ph-grid .power-pair .round.small { width: 100%; }
    .ph-grid .player { position: relative; }
    .ph-vol { position: absolute; top: 12px; right: 12px; font-size: 13px; font-weight: 700;
              font-variant-numeric: tabular-nums; color: var(--muted); }
    .ph-grid .has-vol .media-text { padding-right: 34px; }
    .ph-grid .has-art .ph-vol { color: rgba(255, 255, 255, 0.85); }
    .ph-grid .player.has-art { color: #fff; position: relative; isolation: isolate; overflow: hidden; background: #171b27; }
    .ph-grid .player.has-art::before { content: ""; position: absolute; inset: 0; z-index: -1;
      background: linear-gradient(rgba(14, 18, 30, 0.55), rgba(14, 18, 30, 0.72)), var(--art) center / cover;
      filter: saturate(0.5); }
    .ph-grid .has-art .media-src, .ph-grid .has-art .media-artist { color: rgba(255, 255, 255, 0.82); }
    .ph-grid .has-art .art.small { background: rgba(255, 255, 255, 0.2); color: #fff; }
    .ph-grid .has-art .round.small { background: rgba(255, 255, 255, 0.22); color: #fff; }
    .ph-grid .has-art .vol-bar { background: rgba(255, 255, 255, 0.28); }
    .ph-grid .has-art .vol-bar div { background: #fff; }
    .ph-hp { grid-column: 1 / -1; padding: 14px; border-radius: 22px; }
    .ph-hp .thermo { background: none; padding: 0; display: grid; gap: 12px 10px; grid-template-columns: 1fr auto;
                     grid-template-areas: "now target" "modes modes"; }
    .ph-hp .pill-head { display: none; }
    .ph-hp .hp-now { grid-area: now; align-self: center; }
    .ph-hp .hp-temp { font-size: 30px; }
    .ph-hp .hp-mode { font-size: 14px; }
    .ph-hp .hp-target { grid-area: target; margin: 0; }
    .ph-hp .hp-step { width: 42px; height: 42px; border-radius: 14px; background: var(--inset); }
    .ph-hp .hp-set { font-size: 20px; min-width: 52px; }
    .ph-hp .modes { grid-area: modes; height: 46px; margin: 0; gap: 8px; }
    .ph-hp .mode { background: var(--inset); border-radius: 14px; font-size: 13px; }
    .ph-hp .mode ha-icon { --mdc-icon-size: 19px; }
    /* a sideways scroller clips at its padding box, so it reserves the card shadow's full reach
       (0 10px 30px: 20px up, 40px down) or the shadow ends in a hard line */
    .phone .fav-scenes { margin: -20px -16px -38px; padding: 20px 16px 42px; overflow-x: auto; scrollbar-width: none;
                         scroll-snap-type: x proximity; scroll-padding: 0 16px; }
    .phone .fav-scenes::-webkit-scrollbar { display: none; }
    .phone .mini-scene { flex: none; width: 84px; height: 84px; padding: 9px 4px; scroll-snap-align: start;
                         background: var(--card); box-shadow: var(--shadow); }
    .phone .mini-scene ha-icon { background: var(--accent-soft); }
    .phone .mini-scene.on { background: var(--accent); }
    .phone .mini-scene.on ha-icon { background: rgba(255, 255, 255, 0.2); }
    /* favourites: on is the tiles' warm orange, not the scenes' blue */
    .phone .fav-sq.lit { background: color-mix(in srgb, var(--warm) 14%, var(--card)); }
    .phone .fav-sq.lit ha-icon { background: var(--warm); color: #fff; }
    .phone .fav-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; padding-bottom: 6px; }
    .phone .fav-grid .fav-sq { width: auto; height: auto; aspect-ratio: 1; min-width: 0; }
    .phone .status { margin: -20px -16px -40px; padding: 20px 16px 42px; }
    .phone .tab { height: 40px; padding: 0 14px; font-size: 14px; gap: 6px; }

    /* phone calendar: dots in the grid, the list underneath does the talking */
    .phone .calendar { display: flex; flex-direction: column; gap: 14px; height: auto; }
    .phone .month { padding: 16px 12px 12px; }
    .phone .month-head { padding: 0 4px 10px; gap: 8px; }
    .phone .month-head h1 { font-size: 22px; }
    .phone .nav-btn { width: 40px; height: 40px; }
    .phone .today-btn { height: 40px; padding: 0 14px; font-size: 14px; }
    .phone .dow, .phone .mgrid { gap: 4px; }
    .phone .dow span { padding: 0; text-align: center; font-size: 11px; letter-spacing: 0.02em; }
    .phone .mgrid { flex: none; grid-template-rows: repeat(var(--weeks), 50px); }
    .phone .day { border-radius: 12px; padding: 4px 2px; align-items: center; gap: 4px; }
    .phone .dnum { width: 26px; height: 26px; font-size: 14px; }
    .ev-dots { display: flex; gap: 3px; }
    .ev-dots i { width: 6px; height: 6px; border-radius: 50%; }
    .phone .whatson { padding: 18px 18px 6px; }
    .phone .wo-list { overflow: visible; }

    /* phone recipes */
    .phone .recipes { height: auto; gap: 16px; }
    .phone .lib-head h1 { font-size: 24px; }
    .phone .shelf { flex: none; }
    .phone .shelf-row { flex: none; height: 200px; margin: 0 -16px; padding: 2px 16px 8px; scroll-padding: 0 16px; }
    .phone .book-grid { overflow: visible; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 2px 0 0; }
    .phone .recipe { display: flex; flex-direction: column; gap: 14px; height: auto; }
    .phone .recipe-side, .phone .recipe-main { overflow: visible; border-radius: 26px; padding: 14px 16px 18px; }
    .phone .recipe-side .back { top: 22px; left: 24px; }
    .phone .heart { top: 22px; right: 24px; }
    .phone .steps li { font-size: 16px; }

    /* phone speaker picker: a sheet from the bottom */
    .phone .scrim { position: fixed; place-items: end stretch; padding: 0 10px calc(env(safe-area-inset-bottom, 0px) + 10px); }
    .phone .sheet { width: 100%; border-radius: 28px; }
    /* pop-up sheets */
    .pop-scrim { position: fixed; z-index: 6; display: flex; align-items: flex-end; justify-content: center;
                 padding: 0 8px calc(env(safe-area-inset-bottom, 0px) + 8px); }
    .pop { width: min(560px, 100%); max-height: 86vh; display: flex; flex-direction: column; gap: 0; padding: 8px 16px 16px;
           border-radius: 30px; background: var(--pop); backdrop-filter: blur(30px) saturate(1.4);
           -webkit-backdrop-filter: blur(30px) saturate(1.4); }
    /* phone: every sheet rises from below the screen, solid the whole way, and sinks back down
       when it closes (_closeSheet puts .closing on the scrim); the scrim's shade fades in and out */
    .phone .scrim { animation: scrim-in 0.3s ease-out; }
    .phone .scrim > .sheet { animation: sheet-up 0.42s cubic-bezier(0.32, 0.72, 0, 1); }
    .phone .scrim.closing { animation: scrim-out 0.26s ease-in forwards; pointer-events: none; }
    .phone .scrim.closing > .sheet { animation: sheet-down 0.26s cubic-bezier(0.55, 0, 0.9, 0.4) forwards; }
    @keyframes sheet-up { from { transform: translateY(calc(100% + 40px)); } }
    @keyframes sheet-down { to { transform: translateY(calc(100% + 40px)); } }
    @keyframes scrim-in { from { background-color: transparent; } }
    @keyframes scrim-out { to { background-color: transparent; } }
    @media (prefers-reduced-motion: reduce) { .phone .scrim, .phone .scrim > .sheet { animation: none; } }
    /* bedside night clock: fixed dark red on black in either theme, dim enough for a dark room */
    /* now playing: the speaker's music over the whole screen, same dark ground as the timer */
    .np { --np-hot: var(--warm); --np-on: #1d1206; z-index: 800; background: linear-gradient(165deg, #0b0f18 0%, #121827 100%); color: #f4f6fb;
          display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: minmax(0, 1fr);
          align-items: center; gap: 4vw; padding: 6vh 5vw; overflow: hidden; }
    .np-blur { position: absolute; inset: -15%; background: center / cover; filter: blur(60px) saturate(1.4) brightness(0.5); opacity: 0.45; }
    .np-art { position: relative; height: 84vh; aspect-ratio: 1; max-width: 44vw; border-radius: 5vh;
              background: rgba(255, 255, 255, 0.08) center / cover; box-shadow: 0 2vh 6vh rgba(0, 0, 0, 0.45);
              display: grid; place-items: center; }
    .np-art ha-icon { --mdc-icon-size: 20vh; color: #8e99b0; }
    .np-side { position: relative; height: 84vh; min-width: 0; display: flex; flex-direction: column; }
    .np-head { display: flex; justify-content: space-between; align-items: center; gap: 2vw; }
    .np-src { display: flex; align-items: center; gap: 1.2vw; font-family: var(--display); font-weight: 700;
              font-size: 5vh; color: var(--np-hot); white-space: nowrap; overflow: hidden; transition: color 0.6s; }
    .np-src ha-icon { --mdc-icon-size: 6vh; flex: none; }
    .np-title { margin-top: auto; font-family: var(--display); font-weight: 700; font-size: 11vh; line-height: 1.2; }
    .np-artist { margin-top: 1.5vh; font-family: var(--body); font-weight: 600; font-size: 7.5vh; color: #b4bdd0; }
    .wv.np-track { margin-top: 3.5vh; flex: none; --wv-h: 3.2vh; --wv-line: max(6px, 1.6vh); --wv-c: var(--np-hot); --wv-t: rgba(255, 255, 255, 0.14); }
    .np-times { display: flex; justify-content: space-between; margin-top: 1.4vh; font-family: var(--body); font-weight: 600;
                font-size: 5.5vh; color: #8e99b0; font-variant-numeric: tabular-nums; }
    /* the timer's squircle buttons: three across, play/pause in the warm accent */
    .np-ctl { margin-top: auto; flex: none; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2vw; }
    .np-btn { height: 22vh; border-radius: 7vh; background: rgba(255, 255, 255, 0.1); color: #f4f6fb;
              display: grid; place-items: center; transition: transform 0.12s; }
    .np-btn ha-icon { --mdc-icon-size: 11vh; }
    .np-btn.main { background: var(--np-hot); color: var(--np-on); transition: transform 0.12s, background 0.6s; }
    .np-btn.x { width: 11vh; height: 11vh; border-radius: 50%; }
    .np-btn.x ha-icon { --mdc-icon-size: 6.5vh; }
    .np-btn:active { transform: scale(0.97); }
    /* text that doesn't fit scrolls to its end and back (_marquee sets --dx and --t) */
    .mq { display: block; white-space: nowrap; overflow: hidden; min-width: 0; }
    .mq > span { display: inline-block; width: max-content; }
    .mq.run > span { animation: mq var(--t, 8s) ease-in-out infinite alternate; }
    @keyframes mq { 0%, 18% { transform: translateX(0); } 82%, 100% { transform: translateX(var(--dx)); } }
    /* voice clock: timer and alarm screens, always dark like the night clock (StandBy-style) */
    .ck { --ck-bg: linear-gradient(165deg, #0b0f18 0%, #121827 100%); --ck-ink: #f4f6fb; --ck-dim: #8e99b0;
          --ck-hot: var(--warm); --ck-on-hot: #1d1206; --ck-btn: rgba(255, 255, 255, 0.1);
          z-index: 900; background: var(--ck-bg); color: var(--ck-ink); grid-template-columns: minmax(0, 1fr);
          grid-template-rows: 1fr auto auto; padding: 6vh 5.5vw 6vh; gap: 4.5vh; }
    .ck-night { --ck-bg: #000; --ck-ink: #a8231b; --ck-dim: #6e1812; --ck-hot: #a8231b; --ck-on-hot: #000; --ck-btn: #160403; }
    .ck-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 3vw; min-height: 0; min-width: 0; }
    .ck-label { display: flex; align-items: center; gap: 1.4vw; font-family: var(--display); font-weight: 700;
                font-size: 7.5vh; color: var(--ck-hot); white-space: nowrap; padding-top: 2vh; }
    .ck-label ha-icon { --mdc-icon-size: 8.5vh; }
    .ck-of { font-family: var(--body); font-weight: 600; font-size: 5vh; color: var(--ck-dim); margin-left: 0.6vw; }
    .ck-digits { font-family: var(--display); font-weight: 800; font-size: min(44vh, 21vw); line-height: 0.86;
                 letter-spacing: -0.03em; font-variant-numeric: tabular-nums; text-align: right; cursor: pointer; }
    .ck-digits.paused { opacity: 0.45; }
    .ck-digits.ring { animation: ck-blink 1s steps(1) infinite; }
    @keyframes ck-blink { 50% { opacity: 0.35; } }
    .ck-colon { opacity: 0.5; margin: 0 0.02em; position: relative; top: -0.05em; }
    .ck-ampm { font-size: 0.24em; font-weight: 700; margin-left: 0.12em; color: var(--ck-dim); letter-spacing: 0; }
    .ck-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 2.4vw; }
    .ck-btn { height: 24vh; border-radius: 7vh; background: var(--ck-btn); color: var(--ck-ink); display: flex;
              align-items: center; justify-content: center; gap: 1.6vw; font-family: var(--display); font-weight: 700;
              font-size: 7.5vh; transition: transform 0.12s; }
    .ck-btn ha-icon { --mdc-icon-size: 8.5vh; }
    .ck-btn.main { background: var(--ck-hot); color: var(--ck-on-hot); }
    .ck-btn:active { transform: scale(0.97); }
    /* timer: the time left as a panel filling the screen from the left; the content sits over it */
    .ck-fillmode { grid-template-rows: 1fr auto; }
    .ck-fillmode > :not(.ck-fill) { position: relative; z-index: 1; }
    .ck-fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--ck-hot); }
    .ck-fillmode .ck-label { color: var(--ck-ink); }
    .ck-fillmode .ck-of { color: inherit; opacity: 0.7; }
    /* smoked glass: dark, blurred, readable over the orange and over the black */
    .ck-fillmode .ck-btn { background: rgba(0, 0, 0, 0.42); color: var(--ck-ink);
                           backdrop-filter: blur(18px) brightness(0.75); -webkit-backdrop-filter: blur(18px) brightness(0.75); }
    .ck-fillmode .ck-btn.main { background: rgba(0, 0, 0, 0.62); color: var(--ck-hot); }
    .ck-night.ck-fillmode { --ck-hot: #2b0705; }
    .ck-night.ck-fillmode .ck-btn { background: rgba(168, 35, 27, 0.16); }
    .ck-night.ck-fillmode .ck-btn.main { background: rgba(0, 0, 0, 0.62); color: #a8231b; }
    .ck-when { display: flex; align-items: baseline; gap: 2vw; font-family: var(--display); font-weight: 700;
               font-size: 9vh; grid-row: 3; }
    .ck-when span { font-family: var(--body); font-weight: 600; font-size: 6vh; color: var(--ck-dim); }
    .va-glow { position: fixed; inset: 0; z-index: 1000; pointer-events: none; border-radius: 0;
               box-shadow: inset 0 0 0 6px rgba(110, 190, 255, 1), inset 0 0 26px 14px rgba(30, 140, 255, 0.95),
                           inset 0 0 80px 34px rgba(30, 140, 255, 0.5);
               animation: va-in 0.25s ease-out, va-pulse 1.6s ease-in-out 0.25s infinite; }
    .va-glow.processing { animation: va-in 0.25s ease-out, va-pulse 0.7s ease-in-out infinite; }
    .va-glow.responding { opacity: 0.7; animation: va-pulse-soft 2.4s ease-in-out infinite; }
    @keyframes va-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes va-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
    @keyframes va-pulse-soft { 0%, 100% { opacity: 0.75; } 50% { opacity: 0.45; } }
    .wx-screen { grid-template-columns: 1fr; place-items: center; padding: 4vh 5vw; cursor: pointer; }
    .wx-none { font-family: var(--display); font-size: 6vh; color: var(--muted); }
    .wx-day { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 5vw; align-items: center; width: 100%; }
    .wx-main { display: grid; justify-items: center; gap: 1vh; text-align: center; }
    .wx-label { font-family: var(--display); font-weight: 700; font-size: 6.5vh; }
    .wx-big { --mdc-icon-size: 27vh; width: 27vh; height: 27vh; }
    /* the artwork fills less of its box than an mdi glyph, so it draws a little larger */
    img.wxi { width: calc(var(--mdc-icon-size, 24px) * 1.2); height: calc(var(--mdc-icon-size, 24px) * 1.2);
              margin: calc(var(--mdc-icon-size, 24px) * -0.1); flex: none; display: block; object-fit: contain;
              -webkit-user-drag: none; user-select: none; pointer-events: none; }
    .wx-name { font-weight: 600; font-size: 6vh; color: var(--ink); opacity: 0.8; }
    .wx-side { display: grid; gap: 3vh; }
    .wx-temps { display: flex; align-items: baseline; gap: 2vw; font-family: var(--display); }
    .wx-hi { font-weight: 800; font-size: 17vh; line-height: 0.9; }
    .wx-lo { font-weight: 600; font-size: 9vh; color: var(--ink); opacity: 0.7; }
    .wx-facts { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 1.4vh 3vw;
                font-weight: 600; font-size: 5vh; }
    .wx-facts span { display: inline-flex; align-items: center; gap: 0.8vw; white-space: nowrap; }
    .wx-facts ha-icon { --mdc-icon-size: 5.4vh; color: var(--ink); opacity: 0.75; }
    .wx-hours { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 1vw;
                background: var(--card); border-radius: 3vh; padding: 2vh 1vw; }
    .wx-hour { display: grid; justify-items: center; gap: 0.6vh; font-size: 4.6vh; font-weight: 600; color: var(--ink); }
    .wx-hour > span { opacity: 0.75; }
    .wx-hour ha-icon, .wx-hour .wxi { --mdc-icon-size: 6.5vh; }
    .wx-hour b { font-size: 5.4vh; }
    .wx-pct { font-style: normal; font-weight: 700; font-size: 4.4vh; color: var(--cool); }
    .wx-week { display: grid; gap: 1.4vw; width: 100%; }
    .wx-col { display: grid; justify-items: center; gap: 1.2vh; background: var(--card); border-radius: 3vh;
              padding: 3.5vh 0.6vw; text-align: center; min-width: 0; }
    .wx-dow { font-family: var(--display); font-weight: 700; font-size: 5.4vh; }
    .wx-col ha-icon { --mdc-icon-size: 12vh; width: 12vh; height: 12vh; }
    .wx-col .wxi { --mdc-icon-size: 12vh; }
    .wx-cname { font-size: 4.2vh; font-weight: 600; line-height: 1.1; color: var(--ink); opacity: 0.8; min-height: 2.2em;
                display: flex; align-items: center; }
    .wx-chi { font-family: var(--display); font-weight: 800; font-size: 8.5vh; line-height: 1; }
    .wx-clo { font-family: var(--display); font-weight: 600; font-size: 6vh; color: var(--ink); opacity: 0.7; }
    .wx-crain { font-weight: 700; font-size: 4.6vh; color: var(--cool); }
    .wx-night { background: #000; color: #a8231b; --muted: #8a1d16; --ink: #a8231b; --card: #0d0303; --cool: #a8231b; }
    .wx-night ha-icon { color: #a8231b !important; }
    .night { background: #000; color: #a8231b; grid-template-columns: 1fr; place-items: center; cursor: pointer; }
    .night-face { display: flex; flex-direction: column; align-items: center; gap: 2vh; transition: transform 1s ease; }
    .night-time { font-family: var(--display); font-weight: 800; font-size: min(54vh, 26vw); line-height: 0.9;
                  letter-spacing: -0.03em; font-variant-numeric: tabular-nums; opacity: 0.8; }
    .night-colon { opacity: 0.45; margin: 0 0.02em; position: relative; top: -0.06em; }
    .night-date { font-family: var(--body); font-weight: 600; font-size: min(5.5vh, 26px); letter-spacing: 0.14em;
                  text-transform: uppercase; opacity: 0.5; }
    /* bedside (Echo Show 5, 960x480): the kitchen's dock on the left; photos are home, with the dock over them */
    .bedside .dock { position: relative; padding: 12px 0 12px 12px; gap: 10px; z-index: 1; }
    .bedside .dock-pill { gap: 4px; padding: 6px; border-radius: 24px; }
    .bedside .dock-btn { width: min(58px, 14.5vh); height: min(58px, 14.5vh); border-radius: 18px; }
    .bedside .dock-btn ha-icon { --mdc-icon-size: 30px; }
    .bedside .page { padding: 14px; min-width: 0; }
    .on-photo .dock-pill, .on-photo .photo-btn { background: rgba(14, 18, 28, 0.5); border-color: rgba(255, 255, 255, 0.08);
                                                 backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
    .on-photo .dock-btn { color: rgba(255, 255, 255, 0.78); }
    .on-photo .dock-btn.on { background: rgba(255, 255, 255, 0.18); color: #fff; }
    /* photos keep the dock over them on every screen; the caption sits bottom right */
    .on-photo .dock { position: relative; z-index: 1; }
    .on-photo .photo-cap { left: auto; right: 40px; text-align: right; }
    .bedside .photo-cap { left: auto; right: 22px; bottom: 20px; text-align: right; }
    .bedside .cap-big { font-size: 17px; }
    .bedside .topright { right: 22px; }
    /* the Hub is read from across the kitchen: clock and weather bigger again over photos */

    

    

    
    .bedside .topright.on-photo .clock { font-size: 76px; }
    .bedside .topright.on-photo .temp { font-size: 42px; }
    .bedside .topright.on-photo .wx { --mdc-icon-size: 40px; }
    .bed-card { padding: 16px 18px; min-height: 0; }
    .bed-card .card-title { display: flex; align-items: center; gap: 8px; }
    .bed-two { height: 100%; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; min-height: 0; }
    .bedside .media-card { flex: none; height: 100%; }
    /* the bedside and Hub media card: no bar, just - and + sharing the row as squircles,
       and a bigger speaker pill and % so they read from across the room */
    .vol.vol-pair { grid-template-columns: 1fr 1fr; gap: 12px; }
    .screen:not(.phone) .where-row .where { height: 52px; font-size: 18px; gap: 10px; }
    .screen:not(.phone) .where-row .where ha-icon { --mdc-icon-size: 24px; }
    .screen:not(.phone) .where-row .where .chev { --mdc-icon-size: 22px; }
    .screen:not(.phone) .where-vol { height: 52px; min-width: 84px; font-size: 19px; }
    .screen:not(.phone) .where-row { gap: 8px; }
    /* speaker tiles on the big screens: - [ % ] + */
    .vol.vol-pair.vol-pct { grid-template-columns: 1fr auto 1fr; gap: 8px; }
    .player .vol-pair .round.small { height: 46px; border-radius: 15px; }
    .player .vol-pair .round.small ha-icon { --mdc-icon-size: 24px; }
    .screen:not(.phone) .player .vol-pct .where-vol { height: 46px; min-width: 76px; font-size: 18px; }
    .vol-pair .round.small { width: 100%; height: 56px; border-radius: 18px; }
    .vol-pair .round.small ha-icon { --mdc-icon-size: 28px; }
    /* the Hub's dock: bigger targets than the tablet's compact one */

    

    
    .hub-out { display: flex; flex-direction: column; justify-content: space-between; padding: 18px 20px; text-align: left; color: var(--ink); }
    .hub-out-row { display: flex; align-items: center; gap: 16px; }
    .hub-out-row ha-icon, .hub-out-row .wxi { --mdc-icon-size: 52px; }
    .hub-out-temp { font-family: var(--display); font-weight: 700; font-size: 58px; line-height: 1; letter-spacing: -0.02em; }

    

    .bed-pl { display: flex; flex-direction: column; overflow: hidden; }
    .bed-pl .pl-title { margin: 0; }
    .bed-pl .pl-row { flex: 1; height: auto; margin: 10px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr);
                      grid-auto-rows: min-content; gap: 10px; overflow-y: auto; }
    .bed-pl .pl { width: 100%; height: auto; border-radius: 16px; }
    .air-tile.control-tile { grid-template-columns: auto; background: var(--card); border-color: var(--card-edge); }
    .air-tile.control-tile.on { background: color-mix(in srgb, var(--c) 14%, var(--card)); border-color: transparent; }
    .air-tile.control-tile .air-ico { width: 76px; height: 76px; background: var(--inset); color: var(--muted); }
    .control-tile .air-ico ha-icon { --mdc-icon-size: 36px; }
    .air-tile.control-tile.on .air-ico { background: color-mix(in srgb, var(--c) 22%, transparent); color: var(--c); }
    .control-tile .air-q { color: var(--muted); }
    .control-tile.on .air-q { color: var(--c); }
    .air-tile { min-width: 0; min-height: 0; padding: 16px 18px; display: grid; grid-template-columns: auto 1fr;
                grid-template-rows: 1fr auto; text-align: left; color: var(--ink);
                background: color-mix(in srgb, var(--c) 14%, var(--card)); border-color: transparent; }
    .air-ico { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center;
               background: color-mix(in srgb, var(--c) 22%, transparent); color: var(--c); }
    .air-ico ha-icon { --mdc-icon-size: 22px; }
    .air-val { justify-self: end; font-family: var(--display); font-weight: 700; font-size: min(58px, 12vh); line-height: 1;
               letter-spacing: -0.03em; }
    meridian-num { font-variant-numeric: tabular-nums; }
    .cnt { white-space: nowrap; }
    .air-val small { font-family: var(--body); font-size: 16px; font-weight: 600; color: var(--muted); margin-left: 2px; }
    .air-name { grid-column: 1 / -1; align-self: end; display: flex; flex-direction: column; gap: 2px; font-size: 20px; font-weight: 600; }
    .air-q { font-size: 18px; font-weight: 500; color: var(--c); }
    .bed-cal .date-card { padding: 22px; justify-content: center; }
    .bed-cal .date-top { font-size: 26px; }
    .bed-cal .date-num { flex: none; font-size: min(190px, 36vh); margin: 6px 0 0; }
    .bedside .whatson { padding: 14px 16px 4px; }
    .bedside .whatson .card-title { font-size: 20px; }
    .bedside .wo-day { font-size: 16px; }
    .bedside .wo-ev { grid-template-columns: 66px 4px 1fr; }
    .bedside .wo-time { font-size: 17px; }
    .bedside .wo-text .ev-name { font-size: 20px; }
    .bedside .wo-loc { font-size: 16px; }
    /* on the kitchen display and the computer a pop-up is a centred dialog, not a sheet from the bottom */
    .screen:not(.phone) .pop-scrim { align-items: center; padding: 24px; }
    /* it grows out of the tapped tile instead of fading up (_growSheets) */
    .screen:not(.phone) .pop { padding-top: 18px; animation: none; }
    .screen:not(.phone) .grabber { display: none; }
    .grabber { width: 40px; height: 5px; border-radius: 3px; background: var(--track-strong); margin: 0 auto 8px; flex: none; }
    .pop-head { display: flex; align-items: center; gap: 12px; padding: 2px 2px 12px; flex: none; }
    .pop-ico { width: 40px; height: 40px; border-radius: 50%; background: var(--accent-soft); color: var(--accent);
               display: grid; place-items: center; }
    .pop-ico ha-icon { --mdc-icon-size: 22px; }
    .pop-title { flex: 1; min-width: 0; font-family: var(--display); font-weight: 700; font-size: 18px; letter-spacing: -0.01em;
                 white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pop-body { overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 10px;
                margin: 0 -16px; padding: 0 16px 4px; }
    .pop-sub { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted);
               margin: 8px 4px 0; }
    .pop-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    /* a game's pop-up (_popGame): --gm is the pill's colour */
    .gm { display: flex; flex-direction: column; gap: 12px; }
    .gm-hero { display: flex; gap: 14px; align-items: center; padding: 12px; border-radius: 22px;
               background: color-mix(in srgb, var(--gm) 14%, var(--card)); }
    .gm-art { width: 92px; height: 92px; border-radius: 18px; object-fit: cover; flex: none; }
    .gm-hero.swipe { touch-action: pan-y; user-select: none; -webkit-user-select: none; cursor: grab; }
    .gm-hero, .gm-total b { transition: background 0.25s, color 0.25s; }
    .gm-dots { display: flex; justify-content: center; gap: 8px; margin-top: -4px; }
    .gm-dots button { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 4px; cursor: pointer;
                      background: color-mix(in srgb, var(--muted) 45%, transparent); transition: width 0.2s, background 0.2s; }
    .gm-dots button.on { width: 22px; background: var(--gm); }
    .gm-total { display: flex; flex-direction: column; min-width: 0; }
    .gm-total b { font-size: 34px; line-height: 1.05; font-weight: 700; color: color-mix(in srgb, var(--gm) 85%, var(--ink)); }
    .gm-total span { font-size: 14px; font-weight: 600; color: var(--muted); }
    .gm-total small { margin-top: 6px; font-size: 13px; color: var(--muted); }
    .gm-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .gm-stats > div { display: flex; flex-direction: column; padding: 12px 14px; border-radius: 18px; background: var(--card); }
    .gm-stats small { font-size: 12px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
    .gm-stats b { font-size: 24px; font-weight: 700; margin-top: 2px; }
    .gm-stats b i { font-style: normal; font-size: 15px; font-weight: 600; color: var(--muted); }
    .gm-stats span { font-size: 13px; color: var(--muted); }
    .gm-bars { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; padding: 12px; border-radius: 18px; background: var(--card); }
    .gm-day { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }
    .gm-day em { font-style: normal; font-size: 10px; font-weight: 600; color: var(--muted); height: 13px; white-space: nowrap; }
    .gm-day span { width: 100%; max-width: 26px; height: 80px; border-radius: 8px; background: var(--track);
                   display: flex; align-items: flex-end; overflow: hidden; }
    .gm-day span i { width: 100%; border-radius: 8px; background: var(--gm); min-height: 0; }
    .gm-day small { font-size: 12px; font-weight: 600; color: var(--muted); }
    .gm-prog { height: 10px; border-radius: 999px; background: var(--track); overflow: hidden; }
    .gm-prog i { display: block; height: 100%; border-radius: 999px; background: var(--gm); }
    .gm-trophies { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .gm-trophies > div { display: flex; flex-direction: column; gap: 4px; padding: 10px; border-radius: 16px; background: var(--card); min-width: 0; }
    .gm-trophies p { margin: 0; display: flex; align-items: center; gap: 3px; white-space: nowrap; }
    .gm-trophies ha-icon { --mdc-icon-size: 18px; flex: none; }
    .gm-trophies b { font-size: 18px; margin-left: 2px; } .gm-trophies span { font-size: 12px; font-weight: 600; color: var(--muted); }
    .gm-trophies small { font-size: 11px; font-weight: 600; color: var(--muted); }
    .wpop { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 14px 16px 16px;
            border-radius: 22px; background: var(--inset); }
    .wpop-chip { font-size: 12px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; padding: 4px 10px;
                 border-radius: 999px; color: var(--accent); background: var(--accent-soft); }
    .wpop-done .wpop-chip { color: #fff; background: var(--accent); }
    .wpop-big { font-family: var(--display); font-weight: 800; font-size: 30px; line-height: 1.1; letter-spacing: -0.01em; }
    .wpop-sub { font-size: 14px; font-weight: 600; }
    .wpop-watts { display: flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 700; color: var(--accent); }
    .wpop-watts ha-icon { --mdc-icon-size: 18px; }
    .wpop-btn { align-self: stretch; margin-top: 8px; height: 56px; border: 0; border-radius: 18px; display: flex;
                align-items: center; justify-content: center; gap: 8px; font: inherit; font-size: 17px; font-weight: 700;
                color: #fff; background: var(--accent); cursor: pointer; }
    .wpop-btn ha-icon { --mdc-icon-size: 22px; }
    .wpop-btn:active { transform: scale(0.98); }
    .ptile { display: grid; grid-template-columns: 38px 1fr; gap: 10px; align-items: center; padding: 10px 12px; min-height: 62px;
             border-radius: 20px; background: var(--inset); text-align: left; min-width: 0; }
    .ptile.wide { grid-column: 1 / -1; }
    .ptile .tile-ico { width: 38px; height: 38px; background: var(--card); }
    .ptile .tile-ico ha-icon { --mdc-icon-size: 20px; }
    .ptile .tile-name { font-size: 14px; line-height: 1.2; }
    .ptile .muted { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ptile.on .tile-ico { background: var(--warm); color: #fff; }
    .ptile.on { background: color-mix(in srgb, var(--warm) 14%, var(--inset)); }
    .ptile.alert { background: color-mix(in srgb, var(--warm) 16%, var(--inset)); }
    .ptile.alert .tile-ico { color: var(--warm); }
    .ptile:active { transform: scale(0.98); }
    /* half width: name and value on top, - and + squircles sharing the row underneath */
    .ptile.stepper { grid-column: auto; grid-template-columns: 38px 1fr; }
    .ptile.stepper .steps-btns { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .ptile.stepper .steps-btns .round.small { width: 100%; height: 40px; border-radius: 13px; }
    /* light sheet */
    .lsheet-state { display: block; font-family: var(--body); font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0; }
    .lsheet-state.lit { color: var(--warm); }
    .pop-ico.lit { background: color-mix(in srgb, var(--warm) 20%, transparent); color: var(--warm); }
    .lsheet-body { gap: 4px; }
    .lsheet-main { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 4px 0 6px; }
    .split.big { --w: 104px; flex: none; height: min(250px, 31vh); margin: 0 auto; }
    .split.big .seg-ico { width: 64px; height: 64px; }
    .split.big .seg-bot ha-icon { --mdc-icon-size: 34px; }
    .split.big.lit .seg-bot { background: var(--lit-c, var(--warm)); }
    .lsheet-onoff { width: 112px; height: min(220px, 30vh); border-radius: 56px; background: var(--track); display: grid; place-items: center; }
    .lsheet-onoff ha-icon { --mdc-icon-size: 40px; opacity: 0.7; }
    .lsheet-onoff.lit { background: var(--warm); color: #fff; }
    .lsheet-onoff.lit ha-icon { opacity: 1; }
    .lsheet-power { width: 56px; height: 56px; border-radius: 50%; background: var(--inset); display: grid; place-items: center; flex: none; }
    .lsheet-power ha-icon { --mdc-icon-size: 26px; }
    .lsheet-power.on { background: var(--ink); color: var(--card); }
    .lsheet-power:active, .sw:active { transform: scale(0.94); }
    .ctbar { position: relative; height: 52px; border-radius: 18px; touch-action: none; cursor: pointer; flex: none;
             background: linear-gradient(90deg, #ffa95a, #ffd9a8 35%, #f4f1ea 60%, #cfe2ff); }
    .ct-end { position: absolute; top: 0; bottom: 0; left: 14px; display: grid; place-items: center; color: rgba(60, 40, 10, 0.55); pointer-events: none; }
    .ct-end.cool { left: auto; right: 14px; color: rgba(20, 50, 100, 0.5); }
    .ct-end ha-icon { --mdc-icon-size: 20px; }
    .ct-thumb { position: absolute; top: 6px; bottom: 6px; width: 8px; margin-left: -4px; border-radius: 4px; background: #fff;
                box-shadow: 0 0 0 2px rgba(16, 25, 46, 0.55), 0 2px 6px rgba(0, 0, 0, 0.2); pointer-events: none; }
    .swatches { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
    .sw { aspect-ratio: 1; width: 100%; max-width: 52px; justify-self: center; border-radius: 50%; background: var(--c);
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08); }
    .sw.on { box-shadow: 0 0 0 3px var(--card), 0 0 0 5px var(--c); }
    .lsheet-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
    /* tablet: the pill on the left, everything else beside it */
    .lsheet.two { width: min(760px, 100%); }
    .lsheet.two .lsheet-body { display: grid; grid-template-columns: 200px 1fr; gap: 20px; align-items: start; }
    .lsheet.two .split.big { height: min(340px, 52vh); }
    .lsheet.two .lsheet-side .pop-sub:first-child { margin-top: 0; }
    .steps-btns { display: flex; gap: 8px; }
    .steps-btns .round.small { background: var(--card); }
    .choices { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .choices.compact { grid-template-columns: repeat(4, 1fr); }
    .choice { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 66px;
              padding: 8px 4px; border-radius: 18px; background: var(--inset); font-size: 12px; font-weight: 600; text-align: center;
              line-height: 1.15; min-width: 0; }
    .choice ha-icon { --mdc-icon-size: 22px; color: var(--accent); }
    .choice.on { background: var(--accent); color: #fff; }
    .choice.on ha-icon { color: #fff; }
    .choice:active { transform: scale(0.96); }
    .pplayer { display: flex; flex-direction: column; gap: 14px; padding: 14px; border-radius: 22px; background: var(--inset); }
    .pplayer.muted-vol { background: color-mix(in srgb, #e5484d 12%, var(--inset)); }
    .pp-top { display: grid; grid-template-columns: 64px 1fr auto; gap: 12px; align-items: center; }
    .pp-top .art { width: 64px; height: 64px; background-color: var(--card); }
    .pp-top .art.input-art { background-color: color-mix(in srgb, var(--accent) 16%, var(--card)); }
    .pp-top .art.input-art ha-icon { --mdc-icon-size: 32px; }
    .pp-ctrl { display: flex; justify-content: center; align-items: center; gap: 22px; }
    .pp-ctrl .round.play { width: 56px; height: 56px; background: var(--accent); color: #fff; }
    .pp-ctrl .round.small, .pp-top .round.small { background: var(--card); }
    /* volume: - and + share 80% of the row as squircles, mute takes the other 20% */
    .pp-vol { display: grid; grid-template-columns: 2fr 2fr 1fr; gap: 10px; }
    .pp-vol .round.small { width: 100%; height: 52px; border-radius: 16px; background: var(--card); }
    .pp-vol .round.small ha-icon { --mdc-icon-size: 24px; }
    .pp-prog { display: flex; flex-direction: column; gap: 6px; }
    /* the wavy playback bar (wave() in tablet.js). The played part is always a wave, drawn by
       <meridian-wave> as an SVG line: it drifts while playing, holds still when paused, and eases
       flat at both ends so its round start never moves and it meets the playhead mid-height. */
    .wv { --wv-h: 14px; --wv-line: 5px;
          position: relative; display: flex; align-items: center; height: var(--wv-h); }
    .wv meridian-wave { flex: none; display: block; width: max(0px, var(--f)); height: 100%; }
    .wv meridian-wave svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .wv meridian-wave path { fill: none; stroke: var(--wv-c, var(--accent)); stroke-width: var(--wv-line);
                             stroke-linecap: round; stroke-linejoin: round; }
    /* the playhead: an upright line where the wave meets the track, a little taller than the wave */
    .wv s { flex: none; width: 4px; height: calc(var(--wv-h) + 6px); margin: -3px 5px -3px 0; border-radius: 999px;
            background: var(--wv-c, var(--accent)); }
    .wv b { flex: 1; min-width: 0; height: var(--wv-line); border-radius: 999px; background: var(--wv-t, var(--track)); }
    .pp-times { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600;
                font-variant-numeric: tabular-nums; color: var(--muted); }
    .round.small.power-on { color: var(--accent); }
    .round.small.is-muted { color: #e5484d; }
    .graph { padding: 14px 14px 10px; border-radius: 22px; background: var(--inset); }
    .graph-head { display: flex; justify-content: space-between; font-size: 14px; font-weight: 600; }
    .graph-head b { font-size: 18px; }
    .graph svg { display: block; width: 100%; height: 90px; margin-top: 8px; }
    .graph-foot { display: flex; justify-content: space-between; font-size: 12px; margin-top: 6px; }
    .graph-empty { height: 90px; display: grid; place-items: center; font-size: 13px; }
    .mgraph svg { height: 110px; }
    .mg-legend { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; margin-top: 8px; font-size: 13px; }
    .mg-legend span { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .mg-legend i { width: 10px; height: 10px; border-radius: 50%; flex: none; }
    .mg-legend b { margin-left: auto; font-weight: 600; }
    .hp-now.linked { cursor: pointer; }
    .hp-more { --mdc-icon-size: 20px; color: var(--muted); align-self: center; }
    .player-row { cursor: pointer; }

    /* native cards: each one draws a piece of the phone home in the same CSS as .ph */
    .piece { height: 100%; color: var(--ink); font-family: var(--body); user-select: none; -webkit-user-select: none; }
    .piece .ph-grid.one { display: block; height: 100%; }
    .piece .ph-grid.one > * { height: 100%; width: 100%; }
    .piece .ph-sec { height: 100%; }
    /* a card is exactly its grid cell: text stays on one line and fades out at the edge */
    .piece .tile { min-height: 0; overflow: hidden; }
    /* 2x: the same tile two rows high; the icon up top, name and state at the foot, a value in the corner */
    .piece .ph-grid.x2 > .tile { grid-template-columns: 1fr auto; grid-template-rows: auto 1fr; align-items: start;
                                 row-gap: 0; padding: 12px 14px; }
    .piece .ph-grid.x2 .tile-ico { grid-column: 1; grid-row: 1; width: 44px; height: 44px; }
    .piece .ph-grid.x2 .tile-ico ha-icon { --mdc-icon-size: 23px; }
    .piece .ph-grid.x2 .tile-text { grid-column: 1 / -1; grid-row: 2; align-self: end; }
    .piece .ph-grid.x2 .tile-name { font-size: 15px; }
    .piece .ph-grid.x2 .tile-val { grid-column: 2; grid-row: 1; font-size: 26px; line-height: 1; margin-top: 4px; }
    .piece .ph-grid.x2 .plant .tile-text .muted { display: block; }
    .piece .player { overflow: hidden; }
    .piece .tile-name, .piece .tile-text .muted, .piece .media-src, .piece .player-title, .piece .media-artist {
      display: block; white-space: nowrap; overflow: hidden; text-overflow: clip; }
    .piece .cut { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 18px), transparent);
                  mask-image: linear-gradient(to right, #000 calc(100% - 18px), transparent); }
    .piece .missing { display: flex; align-items: center; gap: 8px; height: 100%; min-height: 62px; padding: 0 14px;
                      font-size: 13px; color: var(--muted); }
    .screen.overlay { background: none; pointer-events: none; z-index: 20; }
    .screen.overlay::after { display: none; }
    .screen.overlay > * { pointer-events: auto; }
  `, TABLET_CSS, css`
    /* swipe: no dock, the pages side by side on a strip, dots along the bottom */
    .screen.swipe { grid-template-columns: minmax(0, 1fr); }
    /* touch-action only reaches down to the nearest scroll container. Rooms' lights column scrolls,
       so a sideways drag that starts on it went to the browser, which cancelled the swipe: only the
       chips and the corners turned the page. pan-y all the way down. :where() keeps it below any element's own touch-action */
    :where(.sw-page, .sw-page *) { touch-action: pan-y; }
    /* the rows that scroll sideways (quick actions, the recipe shelf) are pan-y too: the swipe code
       scrolls them itself, and hands the drag on to the page once a row reaches its end */
    .sw-track { display: flex; height: 100%; min-height: 0; touch-action: pan-y; will-change: transform;
                transition: transform 0.34s cubic-bezier(0.32, 0.72, 0, 1); }   /* the sheets' curve */
    .sw-track.dragging { transition: none; }
    .sw-page { flex: none; min-width: 0; padding: 76px 28px 34px; box-sizing: border-box; }
    /* no frosted glass on the sliding pages: the cards sit on a plain gradient, so the blur shows
       nothing, but re-blurring 20-odd cards every frame of a slide held the tablet to 60 fps */
    .sw-page, .sw-page * { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
    .tablet.swipe .m-rec { width: 100%; }
    .sw-dots { position: absolute; left: 0; right: 0; bottom: 6px; z-index: 2; display: flex; justify-content: center;
               gap: 2px; pointer-events: none; }
    .sw-dot { pointer-events: auto; width: 26px; height: 22px; display: grid; place-items: center; border: 0; padding: 0; background: none; }
    .sw-dot::after { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--muted); opacity: 0.45;
                     transition: opacity 0.2s, transform 0.2s; }
    .sw-dot.on::after { background: var(--ink); opacity: 1; transform: scale(1.1); }
    @media (max-height: 680px) { .sw-page { padding: 62px 18px 22px; } .sw-dots { bottom: 1px; } }

    /* the photo clock: the slideshow behind a big clock, darkened so the time reads first */
    .pclock { position: absolute; inset: 0; overflow: hidden; background: #06080d; color: #fff; }
    .pc-photos, .pc-scrim { position: absolute; inset: 0; pointer-events: none; }
    .pc-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
             animation: pc-in 1.6s ease both, pc-drift 30s linear both; }
    .pc-ph.prev { animation: none; transform: scale(1.06); }
    @keyframes pc-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes pc-drift { from { transform: scale(1); } to { transform: scale(1.06); } }
    @media (prefers-reduced-motion: reduce) { .pc-ph { animation: pc-in 1.6s ease both; } .pc-ph.prev { transform: none; } }
    /* no dimming: only a soft shade in the top right corner, behind the clock */
    .pc-scrim { background: radial-gradient(55% 60% at 100% 0%, rgba(5, 7, 12, 0.32) 0%, rgba(5, 7, 12, 0) 100%); }
    /* top right, right-aligned: weather and time, the day and date, then what's next */
    .pc-face { position: absolute; top: calc(env(safe-area-inset-top, 0px) + 22px); right: 34px; max-width: 60%;
               display: flex; flex-direction: column; align-items: flex-end; gap: 6px; text-align: right;
               text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5), 0 2px 18px rgba(0, 0, 0, 0.45); }
    .pc-top { display: flex; align-items: center; gap: 14px; }
    .pc-top .pc-ico { --mdc-icon-size: min(7vh, 52px); filter: drop-shadow(0 1px 6px rgba(0, 0, 0, 0.5)); }
    .pc-temp { font-size: min(6vh, 46px); font-weight: 600; }
    .pc-time { font-family: var(--display); font-weight: 700; font-size: min(14vh, 108px); line-height: 0.95; margin-left: 10px;
               letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .pc-date { font-weight: 700; font-size: min(4.6vh, 34px); }
    .pc-ev { display: flex; align-items: center; gap: 8px; max-width: 100%; font-size: min(3.8vh, 28px); font-weight: 700;
             white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #fff; }
    .pc-ev ha-icon { --mdc-icon-size: min(4vh, 30px); flex: none; filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.5)); }
    .pc-face .np-line { position: static; max-width: 100%; margin-top: 6px; }

    /* the photo screen (Echo daytime screensaver): centred clock, date + next event, weather pill */
    .ps-scrim { position: absolute; inset: 0; pointer-events: none; background:
      radial-gradient(ellipse 62% 70% at 50% 52%, rgba(0,0,0,.42), rgba(0,0,0,.12) 70%, rgba(0,0,0,0)),
      linear-gradient(to bottom, rgba(0,0,0,.08), rgba(0,0,0,.3)); }
    .ps-face { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; text-align: center;
               padding: 0 4vw; text-shadow: 0 .3vw 1.6vw rgba(0,0,0,.45); }
    .ps-time { font-family: var(--display); font-weight: 700; font-size: min(19.5vw, 39vh); line-height: .9;
               letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
    .ps-date { font-weight: 500; font-size: min(3.3vw, 6.6vh); margin-top: min(1.1vw, 2.2vh); max-width: 92vw;
               white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ps-ev { opacity: .85; }
    .ps-ev::before { content: " – "; opacity: .7; }
    .ps-wx { margin-top: min(2.6vw, 5.2vh); display: flex; align-items: center; gap: min(1.6vw, 3.2vh);
             padding: min(1.1vw, 2.2vh) min(2.4vw, 4.8vh) min(1.1vw, 2.2vh) min(1.6vw, 3.2vh); border-radius: 999px;
             background: rgba(120,128,138,.38); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14);
             text-shadow: 0 .2vw .8vw rgba(0,0,0,.3); font-size: min(2.6vw, 5.2vh); font-weight: 500; white-space: nowrap; }
    .ps-wx img { width: min(4.6vw, 9.2vh); height: min(4.6vw, 9.2vh); }
    .ps-wx b { font-size: min(4.2vw, 8.4vh); font-weight: 700; }
    .ps-wx i { width: 1px; align-self: stretch; background: rgba(255,255,255,.35); margin: min(.4vw, .8vh) 0; }
    .ps-rain { display: inline-flex; align-items: center; gap: min(.5vw, 1vh); }
    .ps-rain ha-icon { --mdc-icon-size: min(2.4vw, 4.8vh); color: #9fd3ff; }
  `];
}

// a typed --ov-at can transition; an untyped custom property would jump
try { CSS.registerProperty({ name: "--ov-at", syntax: "<number>", inherits: true, initialValue: "50" }); } catch (e) {}
if (BUILD === "show" || BUILD === "all") define("overlook-show", OverlookShow);

// --- native cards: the phone home as ordinary HA cards --------------------------------
// Each card draws one piece of the phone home with the same markup and CSS as the
// single-card version (.phone, .ph-grid, .ph-sec ...), so they look the same. HA's own
// editor arranges them: the edit-button card sets HA's grid to the design's sizes (62px
// rows, 10px gaps) and hides HA's header. Sheets open in one shared
// layer on <body>; each card carries its own pop-up in its config.

// last time anything on the page scrolled: a light under a scrolling finger is not a hold
let LAST_SCROLL = 0;
let PIECES = 0;   // native pieces on screen; the edit button sizes HA's grid while any are
let SCROLL_HOOKED = false;

// HA's view root (header, view container): the edit button styles it
function findHuiRoot() {
  const walk = (root, depth) => {
    if (!root || depth > 12) return null;
    const hit = root.querySelector("hui-root");
    if (hit) return hit;
    for (const el of root.querySelectorAll("*")) {
      if (el.shadowRoot) {
        const r = walk(el.shadowRoot, depth + 1);
        if (r) return r;
      }
    }
    return null;
  };
  const ha = document.querySelector("home-assistant");
  return ha ? walk(ha.shadowRoot, 0) : null;
}

let OVERLAY = null;
const overlay = (hass) => {
  if (!OVERLAY) {
    OVERLAY = document.createElement("meridian-overlay");
    document.body.appendChild(OVERLAY);
  }
  if (hass && OVERLAY.hass !== hass) OVERLAY.hass = hass;
  return OVERLAY;
};

class OverlookPiece extends OverlookShow {
  setConfig(config) {
    if (!config) throw new Error("No configuration");
    this._config = Object.assign({ phone: true, lights: [], popups: {}, links: {}, status: [], status_air: [],
                                   calendars: [], speakers: [], scenes: [], phone_rooms: [] }, config);
    this._drag = null;
  }

  get _scrolledAt() { return LAST_SCROLL; }
  get _iconToggles() { return true; }   // light tiles: icon toggles, body opens the sheet (HA's tile card)
  set _scrolledAt(v) { LAST_SCROLL = v; }

  connectedCallback() {
    LitElement.prototype.connectedCallback.call(this);
    loadFonts();
    this.style.height = "100%";   // fill the grid cell HA sizes for the card
    PIECES++;
    this._gmRedraw = this._gmRedraw || (() => this.requestUpdate());
    window.addEventListener("meridian-gm", this._gmRedraw);
    if (!SCROLL_HOOKED) {
      SCROLL_HOOKED = true;
      window.addEventListener("scroll", () => { LAST_SCROLL = performance.now(); }, { capture: true, passive: true });
    }
  }

  disconnectedCallback() {
    SCHEME_FOLLOWERS.delete(this);
    window.removeEventListener("meridian-gm", this._gmRedraw);
    LitElement.prototype.disconnectedCallback.call(this);
    PIECES--;
  }

  updated(changed) {
    this._markCut();
    // on a dock dashboard, follow the dock's light/dark (its `scheme` option) like the screen cards
    SCHEME_FOLLOWERS.add(this);
    const sh = ECHO_SHELL, sch = sh && sh.isConnected && sh.getAttribute("scheme");
    if (sch) { if (this.getAttribute("scheme") !== sch) this.setAttribute("scheme", sch); }
    else if (this.hasAttribute("scheme")) this.removeAttribute("scheme");
    if (!changed.has("hass") || !this.hass) return;
    if (this._drag) this._settle();
    overlay(this.hass);
  }

  // fade only the text that is actually cut off by the edge of its cell
  _markCut() {
    const r = this.shadowRoot;
    if (!r) return;
    for (const el of r.querySelectorAll(".tile-name, .tile-text .muted, .media-src, .player-title, .media-artist")) {
      el.classList.toggle("cut", el.scrollWidth > el.clientWidth + 1);
    }
  }

  firstUpdated() {
    // a cell changes width in edit mode or on rotating the phone
    this._ro = new ResizeObserver(() => this._markCut());
    this._ro.observe(this);
  }

  _openLight(id) { overlay(this.hass).openLight(id, this._config.name); }
  // the pop-ups this card carries: its own, or each pill's and reading's (status card)
  _ownPopups() {
    const c = this._config, m = {};
    const ok = (p) => p && Array.isArray(p.sections) && p.sections.length;   // an empty one: HA's details instead
    if (ok(c.popup) && c.entity) m[c.entity] = c.popup;
    for (const x of [...(c.status || []), ...(c.status_air || [])]) if (ok(x.popup) && x.entity) m[x.entity] = x.popup;
    return m;
  }
  _links() { return Object.fromEntries(Object.keys(this._ownPopups()).map((k) => [k, k])); }
  _open(id) {
    const w = washerOf(this._config);
    if (id === w.entity) { overlay(this.hass).openPopup(washerPopup(w)); return; }
    const sec = (this._config.status || []).find((x) => x.security && x.entity === id);
    if (sec) { overlay(this.hass).openPopup(securityPopup(sec)); return; }
    const p = this._ownPopups()[id] || (String(id).startsWith("weather.") ? weatherPopup() : null);
    if (p) { overlay(this.hass).openPopup(p); return; }
    const c = this._config.entity === id ? this._config : {};
    overlay(this.hass)._fallbackOpen({ entity: id, name: c.name, icon: c.icon });
  }
  getCardSize() { return 1; }
}

// the one layer every card's light sheet and pop-up opens in, above the whole app
class OverlookOverlay extends OverlookShow {
  constructor() {
    super();
    this.setConfig({ phone: true, weather: null });
    this._names = {};
  }

  // a card's own pop-up, handed over whole
  openPopup(p) {
    if (!p || !(p.sections || []).length) return;
    fireHaptic("light");
    this._config = Object.assign({}, this._config, { popups: { card: p } });
    this._pop = null;
    this._pop = "card";
    this._loadHistory(p);
  }

  connectedCallback() {
    LitElement.prototype.connectedCallback.call(this);
    loadFonts();
  }

  updated(changed) {
    this._zoomGraph();
    if (changed.has("hass") && this._drag) this._settle();
    this._lockPage(!!(this._pop || this._light));
  }

  // While a sheet is up the page behind it must not move. iOS hands any swipe the sheet
  // doesn't use to the document, so the dashboard scrolled under it. Pin the body where
  // it is (position: fixed at -scrollY) and put the scroll back when the sheet closes.
  _lockPage(on) {
    if (on === !!this._locked) return;
    const de = document.documentElement, b = document.body;
    if (on) {
      this._locked = { y: window.scrollY };
      de.style.overflow = "hidden";
      Object.assign(b.style, { position: "fixed", top: `-${this._locked.y}px`, left: "0", right: "0" });
    } else {
      const y = this._locked.y;
      this._locked = null;
      de.style.overflow = "";
      Object.assign(b.style, { position: "", top: "", left: "", right: "" });
      window.scrollTo(0, y);
    }
  }

  disconnectedCallback() { this._lockPage(false); LitElement.prototype.disconnectedCallback.call(this); }

  openLight(id, name, room = false) {
    if (name) this._names[id] = name;
    OverlookShow.prototype._openLight.call(this, id);
    this._lightRoom = room;
  }

  // HA listens for more-info on its own root, which this layer sits outside of
  _moreInfo(entityId) {
    const ha = document.querySelector("home-assistant");
    if (ha) ha.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  render() {
    if (!this.hass || !(this._pop || this._light)) return nothing;
    return html`
      <div class="screen phone overlay">
        ${this._pop ? this._popSheet() : nothing}
        ${this._light ? this._lightSheet() : nothing}
      </div>`;
  }
}
definePhone("overlay", OverlookOverlay);

// --- HA's view root: grid sizes and the hidden header -------------------------------
// While any native piece is on screen HA's grid takes the design's sizes.
const NATIVE_GRID = `
  :host {
    --ha-section-grid-row-height: 62px;
    --ha-section-grid-row-gap: 10px;
    --ha-section-grid-column-gap: 10px;
    --ha-view-sections-row-gap: 18px;
    --ha-view-sections-narrow-column-gap: 16px;
    --lovelace-background: linear-gradient(165deg, #f4f7fd 0%, #e4ecf9 100%);
  }
  @media (prefers-color-scheme: dark) {
    :host { --lovelace-background: linear-gradient(165deg, #0b0f18 0%, #121827 100%); }
  }`;
// What shows when you scroll past the end: the gradient's last colour. The HA app paints
// that area itself from --primary-background-color, read when the frontend sends it
// "theme-update", so set the variable (and the page under it) and send one.
const PAGE_GROUND = `
  html { --primary-background-color: #e4ecf9 !important; background-color: #e4ecf9 !important; }
  @media (prefers-color-scheme: dark) {
    html { --primary-background-color: #121827 !important; background-color: #121827 !important; }
  }`;
function stylePage(css) {
  let s = document.getElementById("overlook-native-page");
  if (!css && !s) return;
  if (s && s.textContent === css) return;
  if (!css) s.remove();
  else {
    if (!s) {
      s = document.createElement("style");
      s.id = "overlook-native-page";
      document.head.appendChild(s);
    }
    s.textContent = css;
  }
  const ha = document.querySelector("home-assistant");
  const ext = ha && ha.hass && ha.hass.auth && ha.hass.auth.external;
  if (ext) ext.fireMessage({ type: "theme-update" });
}

const HIDE_HEADER = `
  .header { display: none !important; }
  hui-view-container { padding-top: var(--safe-area-inset-top, 0px) !important; }`;
// one style element in HA's view root; css "" removes it
function styleHuiRoot(r, css) {
  if (!r || !r.shadowRoot) return;
  let s = r.shadowRoot.getElementById("overlook-native");
  if (!css) { if (s) s.remove(); return; }
  if (!s) {
    s = document.createElement("style");
    s.id = "overlook-native";
    r.shadowRoot.appendChild(s);
  }
  if (s.textContent !== css) s.textContent = css;
}

// Hides HA's header, and puts an "Edit dashboard" button where the card sits (the bottom
// of the page). The header comes back while editing. On a dashboard of native pieces
// (ha-show-native) it also gives HA's grid the design's sizes.
class OverlookEditButton extends LitElement {
  static get properties() { return { hass: { attribute: false }, editMode: { type: Boolean } }; }
  static getConfigForm() { return { schema: [] }; }
  static getStubConfig() { return {}; }
  setConfig() {}
  getCardSize() { return 1; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  connectedCallback() {
    super.connectedCallback();
    this._tick = setInterval(() => this._sync(), 400);
    this._sync();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._tick);
    styleHuiRoot(this._root, "");
    stylePage("");
  }

  _sync() {
    const r = this._root && this._root.isConnected ? this._root : findHuiRoot();
    if (r !== this._root) { styleHuiRoot(this._root, ""); this._root = r; }
    const edit = !!(r && r.lovelace && r.lovelace.editMode);
    styleHuiRoot(r, (PIECES ? NATIVE_GRID : "") + (edit ? "" : HIDE_HEADER));
    stylePage(PIECES ? PAGE_GROUND : "");
  }

  _edit() {
    const lv = this._root && this._root.lovelace;
    if (!lv || !lv.setEditMode) return;
    fireHaptic("medium");
    lv.setEditMode(true);
  }

  render() {
    if (this.editMode) {
      return html`<div class="note"><ha-icon icon="mdi:pencil-off-outline"></ha-icon>
        Edit button: hides HA's header on this dashboard</div>`;
    }
    return html`<button @click=${() => this._edit()}><ha-icon icon="mdi:pencil-outline"></ha-icon>Edit dashboard</button>`;
  }

  static styles = css`
    :host { display: flex; justify-content: center; padding: 4px 0 calc(env(safe-area-inset-bottom, 0px) + 8px); }
    button { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border: 0; border-radius: 999px;
             font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; color: var(--secondary-text-color);
             background: var(--ha-card-background, var(--card-background-color));
             box-shadow: var(--ha-card-box-shadow, none); -webkit-tap-highlight-color: transparent; }
    button:active { transform: scale(0.97); }
    ha-icon { --mdc-icon-size: 18px; }
    .note { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--secondary-text-color); padding: 10px; }
  `;
}
definePhone("edit-button", OverlookEditButton);

// A left nav rail for a desktop dashboard (the Computer Show): it stands in for HA's own
// sidebar while the dashboard is open and deep-links into HA. HA's sidebar comes back while
// editing, on narrow screens and on every other page. `items` is a list of
// { name, icon, path } (path "" is this dashboard), { section: "Label" } or a divider
// { section: "" }; `badge: "updates"` on an item counts the pending update entities.
const RAIL_ITEMS = [
  { name: "Home", icon: "mdi:home-outline", path: "" },
  { section: "Manage" },
  { name: "Devices", icon: "mdi:devices", path: "/config/devices/dashboard" },
  { name: "Integrations", icon: "mdi:puzzle-outline", path: "/config/integrations/dashboard" },
  { name: "Settings", icon: "mdi:cog-outline", path: "/config/dashboard", badge: "updates" },
];
// below 870px HA folds its own sidebar away too, so the rail stays down to a small window
const RAIL_W = 236, RAIL_SLIM = 76, RAIL_MIN_SCREEN = 600;
function haMain() {
  const ha = document.querySelector("home-assistant");
  return ha && ha.shadowRoot && ha.shadowRoot.querySelector("home-assistant-main");
}
// a style element of ours in a shadow root; css "" removes it
function shadowStyle(root, css) {
  if (!root) return;
  let s = root.getElementById("meridian-rail");
  if (!css) { if (s) s.remove(); return; }
  if (!s) { s = document.createElement("style"); s.id = "meridian-rail"; root.appendChild(s); }
  if (s.textContent !== css) s.textContent = css;
}
// HA's drawer docks its sidebar on wide screens and turns modal below 870px, where the pages
// sit straight in a slot; so the room for the rail goes on the pages (partial-panel-resolver)
// and the docked drawer's own padding goes to 0. w 0 puts HA's layout back.
function styleDrawer(w) {
  const main = haMain(), drawer = main && main.shadowRoot && main.shadowRoot.querySelector("ha-drawer");
  shadowStyle(drawer && drawer.shadowRoot, w ? `.sidebar-shell { display: none !important; }
    .app-content { padding-inline-start: 0 !important; }` : "");
  shadowStyle(main && main.shadowRoot, w ? `partial-panel-resolver { display: block; box-sizing: border-box;
    padding-inline-start: ${w}px !important; transition: padding-inline-start var(--ha-animation-duration-normal, 0.25s) ease; }` : "");
}

// the rail itself lives on <body>, outside HA's view (whose containers would clip a fixed element)
class MeridianRailNav extends LitElement {
  static get properties() { return { hass: { attribute: false }, items: { attribute: false }, slim: { type: Boolean, reflect: true } }; }

  _go(path) {
    fireHaptic("light");
    const here = location.pathname.split("/").slice(0, 2).join("/");
    const to = path || here;
    if (to === location.pathname && !path) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    history.pushState(null, "", to);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  _badge(it) {
    if (it.badge !== "updates" || !this.hass) return 0;
    return Object.values(this.hass.states).filter((s) => s.entity_id.startsWith("update.") && s.state === "on").length;
  }

  _toggle() {
    this.slim = !this.slim;
    try { localStorage.setItem("meridian-rail-slim", this.slim ? "1" : ""); } catch (e) { /* private window */ }
    this.dispatchEvent(new CustomEvent("rail-width"));
  }

  render() {
    const h = this.hass, user = h && h.user ? h.user.name : "";
    return html`<nav aria-label="Main">
        ${(this.items || RAIL_ITEMS).map((it) => {
          if ("section" in it) return html`<div class="sep"></div>${it.section ? html`<div class="lbl">${it.section}</div>` : nothing}`;
          const n = this._badge(it), on = !it.path;
          return html`<button class="nv ${on ? "on" : ""}" title=${it.name} @click=${() => this._go(it.path)}>
            <ha-icon icon=${it.icon}></ha-icon><span class="txt">${it.name}</span>
            ${n ? html`<span class="badge" title="${n} update${n === 1 ? "" : "s"} available">${n}</span>` : nothing}</button>`;
        })}
      </nav>
      <div class="foot">
        ${h && h.config ? html`<div class="ver txt">Home Assistant ${h.config.version}</div>` : nothing}
        <button class="user" title="Profile" @click=${() => this._go("/profile")}>
          <span class="av">${(user || "?").slice(0, 1).toUpperCase()}</span><span class="txt">${user}</span>
          <ha-icon class="chev txt" icon="mdi:chevron-right"></ha-icon></button>
        <button class="coll" @click=${() => this._toggle()}>
          <ha-icon icon="mdi:dock-left"></ha-icon><span class="txt">${this.slim ? "Expand" : "Collapse"}</span></button>
      </div>`;
  }

  static styles = css`
    :host { position: fixed; inset: 0 auto 0 0; z-index: 1; width: ${RAIL_W}px; box-sizing: border-box;
            display: flex; flex-direction: column; gap: 18px; padding: 20px 14px calc(16px + env(safe-area-inset-bottom, 0px));
            background: var(--sidebar-background-color, var(--primary-background-color));
            border-inline-end: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
            color: var(--primary-text-color); font-family: "Amazon Ember", system-ui, sans-serif; font-size: 14px;
            overflow: hidden auto; transition: width var(--ha-animation-duration-normal, 0.25s) ease; }
    :host([slim]) { width: ${RAIL_SLIM}px; }
    :host([slim]) .txt, :host([slim]) .lbl { display: none; }
    :host([slim]) .nv, :host([slim]) .user, :host([slim]) .coll { justify-content: center; padding-inline: 0; }
    :host([slim]) .badge { position: absolute; top: 2px; right: 6px; min-width: 16px; height: 16px; font-size: 10px; padding: 0 4px; }
    :host([slim]) .coll ha-icon { transform: scaleX(-1); }
    button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; text-align: start;
             -webkit-tap-highlight-color: transparent; }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    ha-icon { --mdc-icon-size: 20px; flex: none; }
    nav { display: flex; flex-direction: column; gap: 4px; }
    .sep { height: 1px; background: var(--divider-color, rgba(0, 0, 0, 0.12)); margin: 8px; }
    nav > .sep:first-child { display: none; }
    .lbl { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
           color: var(--secondary-text-color); padding: 6px 12px 2px; white-space: nowrap; }
    .nv { position: relative; display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 12px;
          font-weight: 500; white-space: nowrap; }
    .nv:hover, .user:hover, .coll:hover { background: var(--secondary-background-color, rgba(127, 127, 127, 0.12)); }
    .nv.on, .nv.on:hover { background: var(--primary-text-color); color: var(--primary-background-color); }
    .badge { margin-inline-start: auto; min-width: 20px; height: 20px; border-radius: 10px; padding: 0 6px; box-sizing: border-box;
             display: grid; place-items: center; font-size: 11px; font-weight: 700; color: #fff; background: var(--primary-color); }
    .foot { margin-top: auto; display: flex; flex-direction: column; gap: 6px; }
    .ver { font-size: 11px; color: var(--secondary-text-color); padding: 0 12px; white-space: nowrap; }
    .user { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 12px; font-weight: 600; white-space: nowrap; }
    .av { width: 30px; height: 30px; border-radius: 50%; flex: none; display: grid; place-items: center; font-size: 13px; font-weight: 700;
          color: #fff; background: linear-gradient(135deg, #7c9bff, #a87cff); }
    .chev { margin-inline-start: auto; --mdc-icon-size: 18px; color: var(--secondary-text-color); }
    .coll { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 10px; font-size: 13px;
            color: var(--secondary-text-color); white-space: nowrap; }
    @media (prefers-reduced-motion: reduce) { :host { transition: none; } }
  `;
}
if (BUILD !== "show") define("meridian-rail-nav", MeridianRailNav);

// the card: invisible on the dashboard, it places the rail and hides HA's sidebar
class MeridianSidebar extends LitElement {
  static get properties() { return { hass: { attribute: false }, editMode: { type: Boolean } }; }
  static getStubConfig() { return {}; }
  setConfig(c) { this._config = c || {}; if (this._rail) this._rail.items = this._config.items; }
  getCardSize() { return 0; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  connectedCallback() {
    super.connectedCallback();
    this._tick = setInterval(() => this._sync(), 400);
    this._sync();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._tick);
    this._show(false);
  }

  updated(ch) { if (ch.has("hass") && this._rail) this._rail.hass = this.hass; }

  _sync() {
    const r = findHuiRoot();
    const edit = !!(r && r.lovelace && r.lovelace.editMode);
    this._show(!edit && innerWidth >= RAIL_MIN_SCREEN);
  }

  _show(on) {
    if (!on) {
      if (this._rail) { this._rail.remove(); this._rail = null; }
      styleDrawer(0);
      return;
    }
    if (!this._rail) {
      const rail = document.createElement("meridian-rail-nav");
      try { rail.slim = localStorage.getItem("meridian-rail-slim") === "1"; } catch (e) { /* private window */ }
      rail.items = this._config && this._config.items;
      rail.hass = this.hass;
      rail.addEventListener("rail-width", () => this._width());
      document.body.appendChild(rail);
      this._rail = rail;
      loadFonts(this.hass);
    }
    this._width();
  }

  _width() {
    const w = this._rail && this._rail.slim ? RAIL_SLIM : RAIL_W;
    styleDrawer(w);
  }

  render() {
    if (!this.editMode) return nothing;
    return html`<div class="note"><ha-icon icon="mdi:dock-left"></ha-icon>
      Sidebar: replaces HA's sidebar on this dashboard (HA's comes back while editing)</div>`;
  }

  static styles = css`
    :host { display: block; }
    .note { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--secondary-text-color); padding: 10px; }
    ha-icon { --mdc-icon-size: 18px; }
  `;
}
definePhone("sidebar", MeridianSidebar);

const TILE_KINDS = [["light", "Light"], ["switch", "Switch"], ["media", "Speaker / TV"], ["climate", "Heat pump"],
  ["plant", "Plant"], ["sensor", "Reading"], ["scene", "Scene / script"]];

// one entity, drawn the way its kind is drawn on the phone (picked from the domain)
class OverlookTile extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: {} } },
        { type: "grid", name: "", schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        ] },
        { name: "kind", selector: { select: { mode: "dropdown", options: TILE_KINDS.map(([value, label]) => ({ value, label })) } } },
        { name: "size", selector: { select: { mode: "dropdown", options: [{ value: "1x", label: "1x (one row)" }, { value: "2x", label: "2x (two rows high)" }] } } },
      ],
      computeLabel: (s) => ({ entity: "Entity", name: "Name", icon: "Icon", kind: "Show as (blank = from the entity)", size: "Size" })[s.name],
      computeHelper: (s) => (s.name === "size" ? "Lights, switches, plants, readings and scenes. Speakers and the heat pump keep their own size." : undefined),
    };
  }

  static getStubConfig(hass) {
    const id = Object.keys(hass.states).find((e) => e.startsWith("light.")) || Object.keys(hass.states)[0];
    return { entity: id };
  }

  _kind() {
    const c = this._config, e = this._st(c.entity);
    if (c.kind) return c.kind;
    const dom = (c.entity || "").split(".")[0];
    if (dom === "sensor" && e && e.attributes.device_class === "moisture") return "plant";
    return DOMAIN_TYPE[dom] || "sensor";
  }

  _item() {
    const c = this._config, e = this._st(c.entity);
    return { entity: c.entity, name: c.name || (e && e.attributes.friendly_name) || c.entity,
             icon: c.icon || (e && (e.attributes.icon || CLASS_ICON[e.attributes.device_class])) || TYPE_ICON[this._kind()] };
  }

  // the design's sizes: a tile is one 62px row, a player two, the heat pump the full width
  getGridOptions() {
    switch (this._kind()) {
      case "climate": return this._config.size === "2x" ? { columns: 6, rows: 2, min_columns: 3, min_rows: 2 }
        : { columns: 12, rows: "auto", min_columns: 12 };
      case "media": return { columns: 6, rows: 2, min_columns: 6, min_rows: 2 };
      default: return this._config.size === "2x" ? { columns: 6, rows: 2, min_columns: 3, min_rows: 2 }
        : { columns: 6, rows: 1, min_columns: 3, min_rows: 1 };
    }
  }

  // the heat pump as a square tile like a light's: tap opens the controls (and the pop-up's
  // own sections below them), the icon turns it on and off
  _climateTile(x) {
    const e = this._st(x.entity), a = e.attributes, on = !["off", "unavailable", "unknown"].includes(e.state);
    const cap = (s) => String(s || "").replace(/_/g, " ").replace(/^./, (m) => m.toUpperCase());
    const now = a.current_temperature != null ? `${Number(a.current_temperature).toFixed(1)}° now` : "";
    const sub = on ? [cap(a.hvac_action && a.hvac_action !== "idle" ? a.hvac_action : e.state),
                      a.temperature != null ? `${a.temperature}°` : "", now].filter(Boolean).join(" · ")
      : [e.state === "unavailable" ? "Unavailable" : "Off", now].filter(Boolean).join(" · ");
    const own = this._config.popup || {};
    const open = () => overlay(this.hass).openPopup({ title: own.title || x.name, icon: own.icon || x.icon,
      ...own, sections: [{ type: "thermostat", entity: x.entity }, ...(own.sections || [])] });
    const toggle = () => this._call("climate", on ? "turn_off" : "turn_on", { entity_id: x.entity });
    return html`
      <button class="card tile ${on ? "on" : ""}" @click=${open}>
        <span class="tile-ico tap" role="button" title=${on ? "Turn off" : "Turn on"}
              @click=${(ev) => { ev.stopPropagation(); fireHaptic("light"); toggle(); }}><ha-icon icon=${x.icon}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x.name}</span><span class="muted">${sub}</span></span>
      </button>`;
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const x = this._item();
    if (!this._st(x.entity)) {
      return html`<div class="phone piece"><div class="card missing"><ha-icon icon="mdi:help-circle-outline"></ha-icon>
        ${x.entity || "Pick an entity"} isn't there</div></div>`;
    }
    let body;
    switch (this._kind()) {
      case "climate": body = this._config.size === "2x" ? this._climateTile(x)
        : html`<div class="card ph-hp">${this._thermostat(x.entity)}</div>`; break;
      case "media": body = this._player(x); break;
      case "plant": body = this._plantTile(x); break;
      case "switch": body = this._switchTile(x); break;
      case "sensor": body = this._sensorTile(x, this._config.size === "2x"); break;
      case "scene": body = this._sceneBtn(x, true); break;
      default: body = this._lightTile(x);
    }
    const x2 = this._config.size === "2x" && this._kind() !== "media";
    return html`<div class="phone piece"><div class="ph-grid one ${x2 ? "x2" : ""}">${body}</div></div>`;
  }
}
definePhone("tile", OverlookTile);

// a room's heading, with its all-lights button
class OverlookHeading extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { type: "grid", name: "", schema: [
          { name: "name", required: true, selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ] },
        { name: "group", selector: { entity: { domain: "light" } } },
      ],
      computeLabel: (s) => ({ name: "Name", icon: "Icon", group: "All-lights button (a light group)" })[s.name],
    };
  }

  static getStubConfig() { return { name: "Room", icon: "mdi:sofa" }; }

  getGridOptions() { return { columns: "full", rows: "auto" }; }

  render() {
    if (!this.hass || !this._config) return nothing;
    const c = this._config, g = this._st(c.group), lit = g && g.state === "on";
    // tap: the room's lights on/off; hold: one brightness slider for the whole room
    const h = this._tapHold(`room:${c.group}`, () => this._call("light", lit ? "turn_off" : "turn_on", { entity_id: c.group }),
      () => overlay(this.hass).openLight(c.group, c.name, true));
    return html`
      <div class="phone piece"><div class="ph-sec">
        <ha-icon icon=${c.icon || "mdi:door"}></ha-icon><span>${c.name}</span>
        ${g ? html`<button class="ph-group ${lit ? "on" : ""}" title="All lights"
            @pointerdown=${h.down} @pointermove=${h.move} @pointerup=${h.up} @pointerleave=${h.up} @pointercancel=${h.up}
            @click=${h.click}>
            <ha-icon icon="mdi:lightbulb-group"></ha-icon></button>` : nothing}
      </div></div>`;
  }
}
definePhone("heading", OverlookHeading);

// the Scenes row: round-icon squares that scroll sideways
class OverlookScenes extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [{ name: "scenes", selector: { object: { multiple: true, label_field: "name", description_field: "entity", fields: {
        entity: { label: "Scene, script or switch", required: true, selector: { entity: {} } },
        name: { label: "Name", selector: { text: {} } }, icon: { label: "Icon", selector: { icon: {} } } } } } }],
      computeLabel: () => "Scenes",
    };
  }

  static getStubConfig(hass) {
    return { scenes: Object.keys(hass.states).filter((e) => e.startsWith("scene.")).slice(0, 4).map((entity) => ({ entity })) };
  }

  getGridOptions() { return { columns: "full", rows: "auto" }; }

  render() {
    if (!this.hass || !this._config) return nothing;
    const items = (this._config.scenes || []).map((x) => {
      const c = typeof x === "string" ? { entity: x } : x, e = this._st(c.entity);
      return { ...c, name: c.name || (e && e.attributes.friendly_name) || c.entity,
               icon: c.icon || (e && e.attributes.icon) || DOMAIN_ICON[(c.entity || "").split(".")[0]] || "mdi:palette" };
    });
    return html`<div class="phone piece"><div class="fav-scenes">${items.map((x) => this._miniScene(x))}</div></div>`;
  }
}
definePhone("scenes", OverlookScenes);

// who's home, what needs a look, and the house's readings (low-high across the rooms)
class OverlookStatus extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { name: "status", selector: { object: {} } },
        { name: "status_air", selector: { object: {} } },
      ],
      computeLabel: (s) => ({ status: "Pills (people always; the rest only while on)",
                              status_air: "Readings (each with its sources)" })[s.name],
    };
  }

  static getStubConfig() { return { status: [], status_air: [] }; }

  getGridOptions() { return { columns: "full", rows: "auto" }; }

  connectedCallback() {
    super.connectedCallback();
    this._soundChanged = () => this.requestUpdate("_config");
    pillSound.addEventListener("change", this._soundChanged);
  }

  disconnectedCallback() {
    pillSound.removeEventListener("change", this._soundChanged);
    super.disconnectedCallback();
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    return html`<div class="phone piece">${this._status()}</div>`;
  }
}
definePhone("status", OverlookStatus);

// Favourites: the controls this person uses most at this time of day, learned by HA itself
// (the usage_prediction integration, HA 2025.10+, the same list as HA's "Common controls").
// No setup: it asks HA as whoever is signed in, so each person gets their own. Pin and Hide
// correct it. Order is worked out when the list arrives (and every 10 minutes), never on a
// state change, so a tile never jumps out from under the finger that just tapped it.
const FAV_DOMAINS = new Set(["light", "switch", "fan", "input_boolean", "script", "scene", "media_player", "climate"]);
const FAV_EVERY = 10 * 60 * 1000;

class OverlookFavourites extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { name: "count", selector: { number: { min: 4, max: 16, step: 4, mode: "box" } } },
        { name: "pinned", selector: { entity: { multiple: true, filter: [...FAV_DOMAINS].map((domain) => ({ domain })) } } },
        { name: "hidden", selector: { entity: { multiple: true } } },
      ],
      computeLabel: (s) => ({ count: "How many tiles", pinned: "Always show", hidden: "Never show" })[s.name],
      computeHelper: (s) => (s.name === "count"
        ? "Home Assistant picks them from what you use most at this time of day. Things that are on go first." : undefined),
    };
  }

  static getStubConfig() { return { count: 8 }; }

  getGridOptions() { return { columns: "full", rows: "auto" }; }

  setConfig(config) {
    super.setConfig(config);
    if (this._predicted) this._order = this._rank();
  }

  connectedCallback() {
    super.connectedCallback();
    this._timer = setInterval(() => this._fetch(), FAV_EVERY);
    if (this.hass) this._fetch();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
  }

  updated(changed) {
    super.updated(changed);
    if (changed.has("hass") && this.hass && !this._asked) this._fetch();
  }

  async _fetch() {
    if (!this.hass) return;
    this._asked = true;
    try {
      const r = await this.hass.callWS({ type: "usage_prediction/common_control" });
      this._predicted = (r && r.entities) || [];
      this._err = null;
    } catch (e) {
      this._predicted = this._predicted || [];
      this._err = e && e.code === "unknown_command" ? "old" : "fail";
    }
    this._order = this._rank();
    this.requestUpdate();
  }

  _isOn(id) {
    const e = this._st(id);
    if (!e) return false;
    const dom = id.split(".")[0];
    if (dom === "media_player") return e.state === "playing";
    if (dom === "climate") return !["off", "unavailable", "unknown"].includes(e.state);
    return e.state === "on";
  }

  _rank() {
    const c = this._config, hide = new Set(c.hidden || []), seen = new Set();
    const reg = this.hass.entities || {};
    // not hidden in HA, not a config or diagnostic entity
    const plain = (id) => !(reg[id] && (reg[id].hidden || reg[id].entity_category));
    const ok = (id) => id && !hide.has(id) && !seen.has(id) && FAV_DOMAINS.has(id.split(".")[0]) && this._st(id) && plain(id);
    const pinned = (c.pinned || []).filter((id) => ok(id) && seen.add(id));
    const rest = (this._predicted || []).filter((id) => ok(id) && seen.add(id));
    const list = [...pinned, ...rest].slice(0, Math.max(pinned.length, c.count || 8));
    // rows of four: a short last row is topped up with lights or the heat pump that are on
    const lit = Object.keys(this.hass.states).filter((id) => ["light", "climate"].includes(id.split(".")[0]) && ok(id) && this._isOn(id));
    while (list.length % 4 && lit.length) { const id = lit.shift(); seen.add(id); list.push(id); }
    return [...list.filter((id) => this._isOn(id)), ...list.filter((id) => !this._isOn(id))];
  }

  // a favourite's pop-up is the one its own tile carries elsewhere on this dashboard
  _ownPopups() {
    const m = {};
    const root = findHuiRoot();
    const walk = (o) => {
      if (Array.isArray(o)) { o.forEach(walk); return; }
      if (!o || typeof o !== "object") return;
      if (o.entity && o.popup && Array.isArray(o.popup.sections) && o.popup.sections.length && !m[o.entity]) m[o.entity] = o.popup;
      for (const k of ["views", "sections", "cards", "status", "status_air"]) if (o[k]) walk(o[k]);
    };
    walk(root && root.lovelace && root.lovelace.config);
    return m;
  }

  // the Scenes row's square: tap is the quick control, hold opens it (light sheet, pop-up, or HA's dialog)
  _favSquare(id) {
    const e = this._st(id);
    if (!e) return nothing;
    const dom = id.split(".")[0], type = DOMAIN_TYPE[dom];
    const name = e.attributes.friendly_name || id;
    const icon = e.attributes.icon || CLASS_ICON[e.attributes.device_class] || DOMAIN_ICON[dom];
    const tap = () => {
      if (type === "media") return this._call("media_player", e.state === "off" ? "turn_on" : "media_play_pause", { entity_id: id });
      if (type === "climate") return this._call("climate", this._isOn(id) ? "turn_off" : "turn_on", { entity_id: id });
      if (dom === "script" || dom === "scene") return this._call(dom, "turn_on", { entity_id: id });
      return this._call("homeassistant", "toggle", { entity_id: id });
    };
    const hold = () => (type === "light" ? this._openLight(id) : this._open(id));
    const { down, move, up, click } = this._tapHold(id, tap, hold);
    return html`
      <button class="mini-scene fav-sq ${this._isOn(id) ? "lit" : ""}" title=${name}
              @pointerdown=${down} @pointermove=${move} @pointerup=${up} @pointerleave=${up} @pointercancel=${up}
              @click=${click}>
        <ha-icon icon=${icon}></ha-icon>
        <span class="ms-name">${name}</span></button>`;
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    if (!this._order) return html`<div class="phone piece"><div class="fav-grid"></div></div>`;
    if (!this._order.length) {
      const why = this._err === "old" ? "Favourites need Home Assistant 2025.10 or later."
        : this._err ? "Couldn't ask Home Assistant for your favourites."
        : "Nothing yet. Home Assistant learns your favourites as you use your dashboards.";
      return html`<div class="phone piece"><div class="card missing"><ha-icon icon="mdi:star-outline"></ha-icon>${why}</div></div>`;
    }
    return html`<div class="phone piece"><div class="fav-grid">${this._order.map((id) => this._favSquare(id))}</div></div>`;
  }
}
definePhone("favourites", OverlookFavourites);

// --- editors: each card's settings in HA's own form, pop-up included ------------------
const edFire = (el, type, detail) => el.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));

// HA builds its form controls on demand; a tile card's editor pulls in ha-form and every selector
async function loadHaForm() {
  if (customElements.get("ha-form") && customElements.get("ha-expansion-panel")) return;
  try {
    const helpers = await window.loadCardHelpers();
    const card = await helpers.createCardElement({ type: "tile", entity: "sun.sun" });
    if (card.constructor.getConfigElement) await card.constructor.getConfigElement();
  } catch (e) { console.warn("overlook: editor parts", e); }
  await customElements.whenDefined("ha-form");
}

// colours are hex in the config; HA's colour picker works in [r, g, b]
const toRgb = (h) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(h || "");
  if (!m) return h;
  const n = parseInt(m[1], 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
const toHex = (a) => (Array.isArray(a) ? "#" + a.map((v) => Number(v).toString(16).padStart(2, "0")).join("") : a);
const recolour = (v, f) => (Array.isArray(v) ? v.map((x) => recolour(x, f))
  : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "color" ? f(x) : recolour(x, f)]))
  : v);
// drop empty fields so the YAML stays as short as hand-written
const tidy = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== "" && v !== null
  && !(Array.isArray(v) && !v.length)));

const ED_LABELS = {
  entity: "Entity", name: "Name", icon: "Icon", title: "Heading", items: "Tiles", wide: "Full width",
  attr: "Show an attribute instead (e.g. current_temperature)", unit: "Unit", when: "Only while",
  state: "State", color: "Colour", hours: "Hours shown", series: "Lines", average: "One line: the average of all",
  valid_min: "Ignore readings below", valid_max: "Ignore readings above", options: "Options", value: "Value",
  compact: "Small buttons", choose: "What to choose", sources: "Sensors it covers (low–high)",
  tone: "Colour", person: "Person (always shown, home or away)", toggle: "Tap toggles it (no pop-up)",
  show_when: "Shown while the state is (blank = on)",
};
const edLabel = (s) => ED_LABELS[s.name] || s.name;

const TILE_FIELDS = {
  entity: { label: "Entity", required: true, selector: { entity: {} } },
  name: { label: "Name", selector: { text: {} } },
  icon: { label: "Icon", selector: { icon: {} } },
  wide: { label: "Full width", selector: { boolean: {} } },
  attr: { label: "Attribute instead of state", selector: { text: {} } },
  unit: { label: "Unit (with an attribute)", selector: { text: {} } },
  when: { label: "Only while", selector: { object: { fields: {
    entity: { label: "Entity", selector: { entity: {} } }, state: { label: "is", selector: { text: {} } } } } } },
};
const SERIES_FIELDS = {
  entity: { label: "Entity", required: true, selector: { entity: {} } },
  name: { label: "Name", selector: { text: {} } },
  color: { label: "Colour", selector: { color_rgb: {} } },
  attr: { label: "Attribute instead of state", selector: { text: {} } },
};
// what a Choices row picks, and the service that sets it
const CHOOSE = [["source", "Source / app"], ["sound_mode", "Sound mode"], ["fan_mode", "Fan speed"],
  ["swing_mode", "Swing"], ["preset_mode", "Preset"]];
const chooseList = (attr) => ({ source: "source_list", sound_mode: "sound_mode_list" })[attr] || `${attr}s`;
const chooseService = (entity, attr) => {
  const dom = (entity || "").split(".")[0] || "media_player";
  return attr === "source" || attr === "sound_mode" ? `${dom}.select_${attr}` : `${dom}.set_${attr}`;
};

const SECTION_KINDS = [["player", "Player", "mdi:play-circle-outline"], ["tiles", "Tiles", "mdi:view-grid-outline"],
  ["choices", "Choices", "mdi:format-list-bulleted-square"], ["graph", "Graph", "mdi:chart-line"],
  ["multigraph", "Graph of several", "mdi:chart-multiline"]];

const SECTION_SCHEMA = {
  player: [{ name: "entity", required: true, selector: { entity: { domain: "media_player" } } }],
  tiles: [{ name: "title", selector: { text: {} } },
    { name: "items", selector: { object: { multiple: true, label_field: "name", description_field: "entity", fields: TILE_FIELDS } } }],
  choices: [{ name: "title", selector: { text: {} } },
    { type: "grid", name: "", schema: [
      { name: "entity", required: true, selector: { entity: {} } },
      { name: "choose", required: true, selector: { select: { mode: "dropdown",
        options: CHOOSE.map(([value, label]) => ({ value, label })) } } }] },
    { name: "compact", selector: { boolean: {} } },
    { name: "options", selector: { object: { multiple: true, label_field: "name", description_field: "value", fields: {
      value: { label: "Value (as the entity names it)", required: true, selector: { text: {} } },
      name: { label: "Name", selector: { text: {} } }, icon: { label: "Icon", selector: { icon: {} } } } } } }],
  graph: [{ name: "title", selector: { text: {} } },
    { name: "entity", required: true, selector: { entity: {} } },
    { type: "grid", name: "", schema: [{ name: "name", selector: { text: {} } }, { name: "color", selector: { color_rgb: {} } }] },
    { name: "hours", selector: { number: { min: 1, max: 720, mode: "box", unit_of_measurement: "h" } } }],
  multigraph: [{ name: "title", selector: { text: {} } },
    { type: "grid", name: "", schema: [{ name: "name", selector: { text: {} } },
      { name: "hours", selector: { number: { min: 1, max: 720, mode: "box", unit_of_measurement: "h" } } },
      { name: "unit", selector: { text: {} } }, { name: "color", selector: { color_rgb: {} } },
      { name: "valid_min", selector: { number: { mode: "box" } } }, { name: "valid_max", selector: { number: { mode: "box" } } }] },
    { name: "average", selector: { boolean: {} } },
    { name: "series", selector: { object: { multiple: true, label_field: "name", description_field: "entity", fields: SERIES_FIELDS } } }],
};

// a section as the form edits it, and back
function sectionToForm(s) {
  const d = recolour({ ...s }, toRgb);
  if (s.type === "choices") {
    d.choose = s.attr;
    d.options = (s.options || []).map((o) => (Array.isArray(o) ? tidy({ value: o[0], name: o[1], icon: o[2] }) : o));
  }
  if (s.valid) { d.valid_min = s.valid[0]; d.valid_max = s.valid[1]; }
  delete d.valid; delete d.attr; delete d.service; delete d.field; delete d.type;
  if (s.type !== "choices") { if (s.attr) d.attr = s.attr; }
  return d;
}
function sectionFromForm(type, d) {
  const s = recolour({ type, ...d }, toHex);
  if (type === "choices") {
    const attr = d.choose || "source";
    Object.assign(s, { attr, field: attr, service: chooseService(d.entity, attr) });
    delete s.choose;
  }
  if (d.valid_min != null || d.valid_max != null) s.valid = [d.valid_min ?? -1e9, d.valid_max ?? 1e9];
  delete s.valid_min; delete s.valid_max;
  return tidy(s);
}

const sectionHeader = (s, hass) => {
  const kind = SECTION_KINDS.find((k) => k[0] === s.type) || SECTION_KINDS[1];
  const e = s.entity && hass && hass.states[s.entity];
  const what = s.title || s.name || (e && e.attributes.friendly_name) || s.entity
    || (s.items ? `${s.items.length} tile${s.items.length === 1 ? "" : "s"}` : "");
  return { label: kind[1], icon: kind[2], what };
};

// one list of panels: reorder, remove, open to edit
// `get` returns the list as it is now, read at each edit (not the copy from the last render)
const edList = (get, head, body, onChange) => {
  const items = get();
  const move = (i, d) => {
    const a = [...get()], j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    onChange(a);
  };
  const stop = (f) => (ev) => { ev.stopPropagation(); ev.preventDefault(); f(); };
  return html`<div class="ed-list">${items.map((x, i) => {
    const h = head(x);
    return html`
      <ha-expansion-panel outlined .header=${h.label} .secondary=${h.what || ""}>
        <ha-icon slot="leading-icon" icon=${h.icon}></ha-icon>
        <div slot="icons" class="ed-icons">
          <button class="ed-ib" title="Move up" ?disabled=${i === 0} @click=${stop(() => move(i, -1))}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
          <button class="ed-ib" title="Move down" ?disabled=${i === items.length - 1} @click=${stop(() => move(i, 1))}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          <button class="ed-ib" title="Remove" @click=${stop(() => onChange(get().filter((_, k) => k !== i)))}><ha-icon icon="mdi:delete-outline"></ha-icon></button>
        </div>
        <div class="ed-body">${body(x, (y) => onChange(get().map((z, k) => (k === i ? y : z))))}</div>
      </ha-expansion-panel>`;
  })}</div>`;
};

const ED_STYLES = css`
  :host { display: block; }
  .ed-group { margin-top: 24px; }
  .ed-group > h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 4px; font-size: 16px; font-weight: 500; }
  .ed-group > p { margin: 0 0 12px; color: var(--secondary-text-color); font-size: 13px; line-height: 1.4; }
  .ed-list { display: flex; flex-direction: column; gap: 8px; }
  ha-expansion-panel { --expansion-panel-summary-padding: 0 8px; --expansion-panel-content-padding: 0; }
  ha-expansion-panel ha-icon[slot="leading-icon"] { color: var(--secondary-text-color); margin-inline-end: 8px; }
  .ed-icons { display: flex; }
  .ed-ib { display: grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 50%;
           background: none; color: var(--secondary-text-color); cursor: pointer; }
  .ed-ib:hover { background: var(--secondary-background-color); }
  .ed-ib[disabled] { opacity: 0.3; cursor: default; background: none; }
  .ed-ib ha-icon { --mdc-icon-size: 20px; }
  .ed-body { padding: 12px; display: flex; flex-direction: column; gap: 12px; }
  .ed-add { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .ed-chip { display: inline-flex; align-items: center; gap: 6px; padding: 0 14px; height: 36px; border-radius: 18px;
             border: 1px solid var(--divider-color); background: none; color: var(--primary-color); font: inherit;
             font-size: 14px; font-weight: 500; cursor: pointer; }
  .ed-chip:hover { background: var(--secondary-background-color); }
  .ed-chip ha-icon { --mdc-icon-size: 18px; }
  .ed-chip.quiet { color: var(--secondary-text-color); }
  .ed-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
`;

// a pop-up: its title and icon, then its sections in order
class OverlookPopupEditor extends LitElement {
  static get properties() { return { hass: { attribute: false }, value: { attribute: false }, label: {} }; }
  static styles = ED_STYLES;

  // its own event name: HA's forms inside fire value-changed too, and those bubble out of
  // this element's shadow root looking just like it (a section's fields once replaced a pop-up)
  _set(v) { this.value = v; edFire(this, "popup-changed", { value: v }); }

  constructor() {
    super();
    this.addEventListener("value-changed", (ev) => ev.stopPropagation());
  }

  _fill(s, put) {
    // the options the entity itself offers, keeping any names and icons already set
    const e = this.hass.states[s.entity], attr = s.attr || "source";
    const list = e && e.attributes[chooseList(attr)];
    if (!Array.isArray(list)) return;
    const old = Object.fromEntries((s.options || []).map((o) => (Array.isArray(o) ? [o[0], { value: o[0], name: o[1], icon: o[2] }] : [o.value, o])));
    put({ ...s, options: list.map((v) => old[v] || { value: v }) });
  }

  render() {
    const p = this.value;
    if (!p) {
      return html`<div class="ed-group"><h3><ha-icon icon="mdi:card-text-outline"></ha-icon>Pop-up</h3>
        <p>${this.label || "Without one, a tap opens HA's own details for the entity."}</p>
        <div class="ed-add"><button class="ed-chip" @click=${() => this._set({ title: "", icon: "", sections: [] })}>
          <ha-icon icon="mdi:plus"></ha-icon>Add a pop-up</button></div></div>`;
    }
    const sections = p.sections || [];
    // always from this.value: two quick edits must not start from the same old copy
    const putSections = (a) => this._set({ ...this.value, sections: a });
    return html`
      <div class="ed-group">
        <div class="ed-row"><h3><ha-icon icon="mdi:card-text-outline"></ha-icon>Pop-up</h3>
          <button class="ed-chip quiet" @click=${() => this._set(undefined)}><ha-icon icon="mdi:close"></ha-icon>Remove pop-up</button></div>
        <ha-form .hass=${this.hass} .data=${{ title: p.title, icon: p.icon }} .computeLabel=${(s) => ({ title: "Pop-up title", icon: "Pop-up icon" })[s.name]}
          .schema=${[{ type: "grid", name: "", schema: [{ name: "title", selector: { text: {} } }, { name: "icon", selector: { icon: {} } }] }]}
          @value-changed=${(ev) => this._set(tidy({ ...this.value, title: ev.detail.value.title, icon: ev.detail.value.icon }))}></ha-form>
        <p style="margin-top:16px">Sections, top to bottom</p>
        ${edList(() => (this.value && this.value.sections) || [], (s) => sectionHeader(s, this.hass), (s, put) => html`
          <ha-form .hass=${this.hass} .data=${sectionToForm(s)} .schema=${SECTION_SCHEMA[s.type] || SECTION_SCHEMA.tiles}
            .computeLabel=${edLabel} @value-changed=${(ev) => put(sectionFromForm(s.type || "tiles", ev.detail.value))}></ha-form>
          ${s.type === "choices" ? html`<div><button class="ed-chip" @click=${() => this._fill(s, put)}>
            <ha-icon icon="mdi:auto-fix"></ha-icon>Fill options from the entity</button></div>` : nothing}`, putSections)}
        <div class="ed-add">${SECTION_KINDS.map(([type, label, icon]) => html`
          <button class="ed-chip" @click=${() => putSections([...sections, type === "tiles" ? { type, items: [] } : { type }])}>
            <ha-icon icon=${icon}></ha-icon>${label}</button>`)}</div>
      </div>`;
  }
}
definePhone("popup-editor", OverlookPopupEditor);

class OverlookEditorBase extends LitElement {
  static get properties() { return { hass: { attribute: false }, _config: { state: true }, _ready: { state: true } }; }
  static styles = ED_STYLES;
  setConfig(c) { this._config = c; }
  connectedCallback() {
    super.connectedCallback();
    loadHaForm().then(() => { this._ready = true; });
  }
  _patch(p) {
    const c = { ...this._config };
    for (const [k, v] of Object.entries(p)) {
      if (v === undefined || v === "" || v === null) delete c[k]; else c[k] = v;
    }
    this._config = c;
    edFire(this, "config-changed", { config: c });
  }
}

// a tile: the same fields as before, then its pop-up
class OverlookTileEditor extends OverlookEditorBase {
  render() {
    if (!this._ready || !this.hass || !this._config) return nothing;
    const form = OverlookTile.getConfigForm();
    const { popup, ...rest } = this._config;
    return html`
      <ha-form .hass=${this.hass} .data=${rest} .schema=${form.schema} .computeLabel=${form.computeLabel}
        @value-changed=${(ev) => this._patch({ ...ev.detail.value, type: this._config.type })}></ha-form>
      <meridian-popup-editor .hass=${this.hass} .value=${popup}
        @popup-changed=${(ev) => this._patch({ popup: ev.detail.value })}></meridian-popup-editor>`;
  }
}
definePhone("tile-editor", OverlookTileEditor);

const PILL_SCHEMA = [
  { name: "entity", required: true, selector: { entity: {} } },
  { type: "grid", name: "", schema: [{ name: "name", selector: { text: {} } }, { name: "icon", selector: { icon: {} } }] },
  { name: "tone", selector: { select: { mode: "dropdown", options: [
    { value: "warn", label: "Amber (warning)" }, { value: "bad", label: "Red (problem)" },
    { value: "cool", label: "Blue" }, { value: "accent", label: "Accent" }] } } },
  { name: "show_when", selector: { text: {} } },
  { name: "person", selector: { boolean: {} } },
  { name: "toggle", selector: { boolean: {} } },
];
const READING_SCHEMA = [
  { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
  { type: "grid", name: "", schema: [{ name: "name", selector: { text: {} } }, { name: "icon", selector: { icon: {} } },
    { name: "unit", selector: { text: {} } }, { name: "color", selector: { color_rgb: {} } }] },
  { name: "sources", selector: { object: { multiple: true, label_field: "entity", fields: {
    entity: { label: "Entity", required: true, selector: { entity: {} } },
    attr: { label: "Attribute instead of state", selector: { text: {} } } } } } },
];

// people and alerts, then the house readings; each can carry its own pop-up
class OverlookStatusEditor extends OverlookEditorBase {
  _items(key, schema, blank, toForm, fromForm, help) {
    return edList(() => this._config[key] || [], (x) => {
      const e = this.hass.states[x.entity];
      return { label: x.name || (e && e.attributes.friendly_name) || x.entity || "New", what: x.entity,
               icon: x.icon || (x.person ? "mdi:account" : key === "status_air" ? "mdi:thermometer" : "mdi:alert-circle-outline") };
    }, (x, put) => html`
      <ha-form .hass=${this.hass} .data=${toForm(x)} .schema=${schema} .computeLabel=${edLabel}
        @value-changed=${(ev) => put(tidy({ ...fromForm(ev.detail.value), popup: x.popup }))}></ha-form>
      <meridian-popup-editor .hass=${this.hass} .value=${x.popup} .label=${help}
        @popup-changed=${(ev) => put(tidy({ ...x, popup: ev.detail.value }))}></meridian-popup-editor>`,
    (a) => this._patch({ [key]: a.length ? a : undefined }));
  }

  render() {
    if (!this._ready || !this.hass || !this._config) return nothing;
    const pillTo = (x) => { const { popup, when, ...d } = x; return { ...d, show_when: when }; };
    const pillFrom = (d) => { const { show_when, ...x } = d; return tidy({ ...x, when: show_when }); };
    const readTo = (x) => { const { popup, ...d } = x; return recolour(d, toRgb); };
    const readFrom = (d) => tidy(recolour(d, toHex));
    return html`
      <div class="ed-group" style="margin-top:0"><h3><ha-icon icon="mdi:account-multiple"></ha-icon>People and alerts</h3>
        <p>People always show. Anything else shows only while it's on.</p>
        ${this._items("status", PILL_SCHEMA, {}, pillTo, pillFrom)}
        <div class="ed-add"><button class="ed-chip" @click=${() => this._patch({ status: [...(this._config.status || []), { entity: "" }] })}>
          <ha-icon icon="mdi:plus"></ha-icon>Add a pill</button></div></div>
      <div class="ed-group"><h3><ha-icon icon="mdi:thermometer"></ha-icon>Readings</h3>
        <p>Each shows the lowest and highest of its sensors.</p>
        ${this._items("status_air", READING_SCHEMA, {}, readTo, readFrom)}
        <div class="ed-add"><button class="ed-chip" @click=${() => this._patch({ status_air: [...(this._config.status_air || []), { entity: "" }] })}>
          <ha-icon icon="mdi:plus"></ha-icon>Add a reading</button></div></div>`;
  }
}
definePhone("status-editor", OverlookStatusEditor);

OverlookTile.getConfigElement = () => document.createElement("meridian-tile-editor");
OverlookStatus.getConfigElement = () => document.createElement("meridian-status-editor");

// --- Echo cards: the bedside Show split into native cards ---------------------------
// The same pieces the Bedroom Show draws (control squares, air tiles, the date, What's on,
// Active Media, Playlists), each as its own card in an HA sections view, one view per page.
// meridian-dock starts one shell on <body>: the Show's dock down the left edge (its buttons
// are the dashboard's views), the Echo-style pop-ups, and the full-screen layers (photos when
// idle, the red night clock, timers and alarms, now playing, the voice weather page).
const defineEcho = (name, cls) => { if (BUILD !== "show") define(`meridian-${name}`, cls); };

function lovelaceConfig() { const r = findHuiRoot(); return r && r.lovelace && r.lovelace.config; }
function allCards(cfg) {
  const out = [];
  for (const v of (cfg && cfg.views) || []) {
    for (const c of v.cards || []) out.push(c);
    for (const s of v.sections || []) for (const c of s.cards || []) out.push(c);
  }
  return out;
}
// the keys that are a card's own settings, not HA's (type, layout, visibility)
const ownKeys = (c) => Object.keys(c || {}).filter((k) => !["type", "grid_options", "visibility", "layout_options"].includes(k));

// the large sensor's colours: the swatches the editor offers
const SWATCH = { amber: "#e0a63c", blue: "#5a7ea8", green: "#3f8f63", teal: "#3f8f8a", red: "#c8553d", purple: "#7c6bb0", grey: "#7a8394" };

// the HA view on the Echo: no header, the dock's column kept clear, and a grid whose rows
// put two squares (3 rows each) or one tall card (6 rows) exactly in the screen's height:
// 14px above, between and below, as the Show lays out its pages
// n rows fill the screen: 14px padding top and bottom, 14px between rows
const ECHO_VIEW = (bg, n = 6) => `
  :host {
    --ha-section-grid-row-height: calc((100vh - ${28 + ECHO_DOTS + (n - 1) * 14}px) / ${n});
    --ha-section-grid-row-gap: 14px;
    --ha-section-grid-column-gap: 14px;
    --ha-view-sections-row-gap: 14px;
    --ha-view-sections-column-gap: 14px;
    --ha-view-sections-column-min-width: 200px;
    --ha-view-sections-column-max-width: 2000px;
    --lovelace-background: ${bg};
  }
  .header { display: none !important; }
  hui-view-container { padding-top: 0 !important; padding-left: 0 !important; touch-action: pan-y; }`;
// room for the page dots under the grid (the Echo swipes between views like the kitchen display)
const ECHO_DOTS = 14;
const ECHO_BG = { light: "linear-gradient(165deg, #f4f7fd 0%, #e4ecf9 100%)", dark: "linear-gradient(165deg, #0b0f18 0%, #121827 100%)" };

let ECHO_SHELL = null, ECHO_DOCKS = 0, ECHO_DROP = null;
const echoShell = () => {
  if (!ECHO_SHELL) {
    ECHO_SHELL = document.createElement("meridian-echo-shell");
    document.body.appendChild(ECHO_SHELL);
  }
  return ECHO_SHELL;
};

class MeridianEchoShell extends OverlookShow {
  static properties = { _editing: { state: true } };

  // config from a dock card; applied only when it changes
  useConfig(c) {
    const j = JSON.stringify(c);
    if (j === this._cj) return;
    this._cj = j;
    this.setConfig(Object.assign({}, c, { bedside: true, phone: false, windowed: false }));
    this._page = this._viewNow() || (this._views()[0] || [])[0] || "photos";
    this._poke();
  }

  connectedCallback() {
    super.connectedCallback();
    this._loc = () => { const v = this._viewNow(); if (v && this._page !== "photos") this._page = v; };
    window.addEventListener("location-changed", this._loc);
    window.addEventListener("popstate", this._loc);
    this._esDown = this._esDown.bind(this);
    this._esMove = this._esMove.bind(this);
    this._esUp = this._esUp.bind(this);
    window.addEventListener("pointerdown", this._esDown, true);
    window.addEventListener("pointermove", this._esMove, true);
    window.addEventListener("pointerup", this._esUp, true);
    window.addEventListener("pointercancel", this._esUp, true);
    this._tick = setInterval(() => this._sync(), 400);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("location-changed", this._loc);
    window.removeEventListener("popstate", this._loc);
    window.removeEventListener("pointerdown", this._esDown, true);
    window.removeEventListener("pointermove", this._esMove, true);
    window.removeEventListener("pointerup", this._esUp, true);
    window.removeEventListener("pointercancel", this._esUp, true);
    clearInterval(this._tick);
    styleHuiRoot(this._root, "");
    stylePage("");
  }

  // --- swiping between views, as on the kitchen display ---------------------------------
  // A sideways drag anywhere on a view moves HA's view with the finger; let go past an eighth of
  // the screen and it slides off and the next view slides in, otherwise it springs back. Drags
  // that start on a slider, an open sheet or a row that scrolls sideways are left alone.
  _esView() {
    const r = this._root && this._root.isConnected ? this._root : findHuiRoot();
    return r && r.shadowRoot && r.shadowRoot.querySelector("hui-view-container");
  }
  _esDown(e) {
    this._es = null;
    if (this._editing || this._page === "photos" || e.button > 0 || e.isPrimary === false) return;
    if (this._pop || this._picker || this._light || this._ct || this._wx) return;
    if (e.composedPath().some((n) => n instanceof HTMLElement
      && (n.matches("input,textarea,select,[role=slider],ha-control-slider,.vol,.sw-dots")
        || (n.scrollWidth > n.clientWidth + 1 && /(auto|scroll)/.test(getComputedStyle(n).overflowX))))) return;
    this._es = { x: e.clientX, y: e.clientY, dx: 0, on: false, el: this._esView() };
  }
  _esMove(e) {
    const s = this._es;
    if (!s || !s.el) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (!s.on) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { this._es = null; return; }
      if (Math.abs(dx) < 12) return;
      s.on = true;
      s.el.style.transition = "none";
    }
    const views = this._views(), i = views.findIndex(([p]) => p === this._page);
    const edge = (i <= 0 && dx > 0) || (i === views.length - 1 && dx < 0);
    s.dx = dx;
    s.el.style.transform = `translateX(${edge ? dx / 3 : dx}px)`;       // rubber band at the ends
  }
  _esUp(e) {
    const s = this._es;
    this._es = null;
    if (!s || !s.on) return;
    // the drag ends with a click on whatever is under the finger; it shouldn't press it
    const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
    window.addEventListener("click", swallow, true);
    setTimeout(() => window.removeEventListener("click", swallow, true), 250);
    const el = s.el, w = window.innerWidth;
    const views = this._views(), i = views.findIndex(([p]) => p === this._page);
    const far = Math.min(70, w / 8);
    const dir = e.type === "pointercancel" ? 0 : s.dx < -far ? 1 : s.dx > far ? -1 : 0;
    const next = dir ? views[i + dir] : null;
    if (!next) {
      el.style.transition = "transform 0.25s cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "";
      return;
    }
    fireHaptic("light");
    el.style.transition = "transform 0.16s ease-in";
    el.style.transform = `translateX(${-dir * w}px)`;
    setTimeout(() => {
      this._go(next[0]);
      // the new view comes in from the side the finger came from
      requestAnimationFrame(() => {
        const v = this._esView() || el;
        v.style.transition = "none";
        v.style.transform = `translateX(${dir * w * 0.35}px)`;
        v.style.opacity = "0";
        requestAnimationFrame(() => requestAnimationFrame(() => {
          v.style.transition = "transform 0.28s cubic-bezier(.2,.8,.2,1), opacity 0.2s ease-out";
          v.style.transform = "";
          v.style.opacity = "";
        }));
      });
    }, 160);
  }

  // HA's view: header hidden and the Echo grid while showing; HA's own while editing
  _sync() {
    const r = this._root && this._root.isConnected ? this._root : findHuiRoot();
    if (r !== this._root) { styleHuiRoot(this._root, ""); this._root = r; }
    const edit = !!(r && r.lovelace && r.lovelace.editMode);
    if (edit !== this._editing) this._editing = edit;
    const dark = this.getAttribute("scheme") ? this.getAttribute("scheme") === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const bg = ECHO_BG[dark ? "dark" : "light"];
    if (!edit) this._rows = Math.max(6, this._rowsUsed(r, this._rows || 6));
    styleHuiRoot(r, edit ? "" : ECHO_VIEW(bg, this._rows));
    // the Echo never scrolls: the dock's empty cell sits one gap below the screen
    stylePage(edit ? "" : `html, body { background: ${dark ? "#121827" : "#e4ecf9"} !important; overflow: hidden !important; }`);
  }

  // rows in the view's tallest column, measured at the current row height (n rows per screen),
  // so a bigger screen with more rows per column still fits without scrolling
  _rowsUsed(r, n) {
    const secs = [];
    const walk = (root, depth) => {
      if (!root || depth > 8) return;
      for (const el of root.querySelectorAll("*")) {
        if (el.tagName === "HUI-GRID-SECTION") secs.push(el);
        else if (el.shadowRoot) walk(el.shadowRoot, depth + 1);
      }
    };
    walk(r && r.shadowRoot, 0);
    const row = (window.innerHeight - 28 - ECHO_DOTS - (n - 1) * 14) / n;
    let most = 0;
    for (const sec of secs) {
      const c = (sec.shadowRoot && sec.shadowRoot.querySelector(".container")) || sec;
      const h = c.getBoundingClientRect().height;
      if (h > 0) most = Math.max(most, Math.round((h + 14) / (row + 14)));
    }
    return most || n;
  }

  // [path, title, icon] of the views the dock shows, in the dashboard's order
  _views() {
    const cfg = lovelaceConfig(), want = this._config && this._config.views;
    return ((cfg && cfg.views) || []).map((v, i) => [v.path || String(i), v.title || v.path || `View ${i + 1}`,
      v.icon || "mdi:view-dashboard-outline"]).filter(([p]) => !want || !want.length || want.includes(p));
  }

  _viewNow() {
    const seg = location.pathname.split("/").filter(Boolean);
    if (seg.length < 2) return null;
    const cfg = lovelaceConfig(), views = (cfg && cfg.views) || [];
    const v = views.find((x) => x.path === seg[1]) || views[Number(seg[1])];
    return v ? (v.path || String(views.indexOf(v))) : null;
  }

  // the Echo has no dock over the photos: a tap goes back to the view under them (or the first)
  _photoTap() { this._go(this._viewNow() || (this._views()[0] || [])[0]); }

  // pages are views: "photos" is the full-screen layer, anything else navigates HA
  _go(page) {
    const views = this._views();
    if (page !== "photos" && !views.some(([p]) => p === page)) page = (views[0] || [])[0] || "photos";
    super._go(page);
    if (page === "photos") return;
    const url = `/${location.pathname.split("/").filter(Boolean)[0]}/${page}`;
    if (location.pathname !== url) {
      history.pushState(null, "", url);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
  }

  // a card's own pop-up, handed over whole
  openPopup(p) {
    if (!p || !(p.sections || []).length) return;
    fireHaptic("light");
    this._config = Object.assign({}, this._config, { popups: { card: p } });
    this._light = null;
    this._pop = "card";
    this._loadHistory(p);
  }

  openPicker(speakers) {
    this._config = Object.assign({}, this._config, { speakers });
    this._picker = true;
  }

  async _pickSpeaker(target, active) {
    const r = super._pickSpeaker(target, active);
    window.dispatchEvent(new CustomEvent("meridian-echo-speaker", { detail: target.name }));
    return r;
  }

  // HA listens for more-info on its own root, which this layer sits outside of
  _moreInfo(entityId) {
    const ha = document.querySelector("home-assistant");
    if (ha) ha.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  // page dots along the bottom, as on the kitchen display; a dot also goes to its view
  _dock() {
    if (this._page === "photos") return nothing;
    return html`
      <div class="sw-dots">${this._views().map(([id, name]) => html`
        <button class="sw-dot ${this._page === id ? "on" : ""}" title=${name} @click=${() => this._go(id)}></button>`)}
      </div>`;
  }

  // the Show's screen, minus its pages: the HA view under it is the page
  _screen() {
    if (!this.hass || !this._config) return nothing;
    if (this._wx) return this._wxPage();
    const photos = this._page === "photos";
    if (photos && this._night()) return this._nightClock();
    return html`
      <div class="screen bedside echo-shell ${photos ? "on-photo" : "shell-only"}">
        ${photos ? this._photos() : nothing}
        ${this._dock()}
        ${photos ? this._topRight(true) : nothing}
        ${this._picker ? this._speakerSheet() : nothing}
        ${this._pop ? this._popSheet() : nothing}
        ${this._light ? this._lightSheet() : nothing}
      </div>`;
  }

  render() {
    if (this._editing || !this._config) return nothing;
    return super.render();
  }

  static styles = [OverlookShow.styles, css`
    .echo-shell.shell-only { background: none; pointer-events: none; }
    .echo-shell.shell-only > * { pointer-events: auto; }
    .echo-shell > .sw-dots { pointer-events: none; bottom: 0; }
    .echo-shell .sw-dot { height: 14px; }
  `];
}
defineEcho("echo-shell", MeridianEchoShell);

// the dock: nothing in the grid (put it last), the shell on <body>. A dock with no settings
// of its own uses the first set-up dock on the dashboard, so each view only needs a bare one.
class MeridianDock extends LitElement {
  static properties = { hass: { attribute: false }, editMode: { type: Boolean }, preview: { type: Boolean } };
  static getStubConfig() { return {}; }
  static getConfigForm() {
    return {
      schema: [
        { name: "photos", selector: { entity: { domain: "camera" } } },
        { name: "idle", selector: { number: { min: 30, max: 3600, step: 30, unit_of_measurement: "s", mode: "box" } } },
        { name: "night", selector: { entity: { domain: ["binary_sensor", "input_boolean"] } } },
        { name: "clock", selector: { area: {} } },
        { name: "nowplaying", selector: { entity: { domain: "media_player" } } },
        { name: "voice", selector: { area: {} } },
        { name: "weather", selector: { entity: { domain: "weather" } } },
      ],
      computeLabel: (s) => ({ photos: "Photos when idle (slideshow camera)", idle: "Go to photos after", night: "Red night clock when this is on",
        clock: "Timers and alarms for this area", nowplaying: "Now playing: this screen's speaker",
        voice: "Weather and pages by voice in this area", weather: "Weather" })[s.name],
      computeHelper: (s) => (s.name === "photos" ? "Leave this dock empty on every other view: it copies the first one that is set up." : undefined),
    };
  }
  setConfig(c) { this._config = c || {}; }
  getCardSize() { return 1; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  connectedCallback() {
    super.connectedCallback();
    ECHO_DOCKS++;
    clearTimeout(ECHO_DROP);
    this._push();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    ECHO_DOCKS--;
    // a view change swaps one dock for the next; only leaving the dashboard drops the shell
    if (!ECHO_DOCKS) ECHO_DROP = setTimeout(() => {
      if (ECHO_DOCKS || !ECHO_SHELL) return;
      ECHO_SHELL.remove();
      ECHO_SHELL = null;
    }, 1500);
  }

  updated() { this._push(); }

  _resolved() {
    if (ownKeys(this._config).length) return this._config;
    return allCards(lovelaceConfig()).find((c) => c.type === "custom:meridian-dock" && ownKeys(c).length) || this._config;
  }

  _push() {
    if (!this.hass || this.preview || !this.isConnected) return;
    const s = echoShell();
    s.hass = this.hass;
    s.useConfig(this._resolved());
  }

  render() {
    if (!this.editMode && !this.preview) return nothing;
    return html`<div class="note"><ha-icon icon="mdi:dock-left"></ha-icon>
      <span><b>Meridian dock</b><br>${ownKeys(this._config).length ? "Set up here" : "Copies the first dock on this dashboard"}</span></div>`;
  }

  static styles = css`
    :host { display: block; }
    .note { display: flex; align-items: center; gap: 10px; padding: 12px 14px; font-size: 13px; line-height: 1.3;
            border-radius: var(--ha-card-border-radius, 12px); background: var(--ha-card-background, var(--card-background-color));
            color: var(--secondary-text-color); }
    .note b { color: var(--primary-text-color); }
  `;
}
defineEcho("dock", MeridianDock);

// one piece of the bedside screen as a card: Show markup and CSS, pop-ups in the shell
class EchoPiece extends OverlookShow {
  setConfig(c) {
    if (!c) throw new Error("No configuration");
    super.setConfig(Object.assign({ weather: null }, this._defaults(c), c,
      { bedside: true, phone: false, photos: null, windowed: false, idle: 300 }));
    if (this._page !== "calendar") this._page = "piece";
  }
  _defaults() { return {}; }
  getCardSize() { return 3; }
  getGridOptions() { return { columns: 12, rows: 3, min_rows: 2 }; }

  connectedCallback() {
    super.connectedCallback();
    this._spSync = (e) => { this._speaker = e.detail; };
    window.addEventListener("meridian-echo-speaker", this._spSync);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("meridian-echo-speaker", this._spSync);
  }

  updated(changed) {
    super.updated(changed);
    SCHEME_FOLLOWERS.add(this);
    const s = ECHO_SHELL, sch = s && s.getAttribute("scheme");
    if (sch) { if (this.getAttribute("scheme") !== sch) this.setAttribute("scheme", sch); } else this.removeAttribute("scheme");
    if (this._picker) {
      this._picker = false;
      if (s) { s.hass = this.hass; s.openPicker(this._speakers().map(({ shown, playing, ...x }) => x)); }
    }
  }

  // a pop-up set on the card, else Meridian's fallback: in the shell on the Echo, in Meridian's
  // overlay anywhere else
  _open(id) {
    const own = this._config.popup, sh = ECHO_SHELL || overlay(this.hass);
    const p = own && (own.sections || []).length ? own : String(id).startsWith("weather.") ? weatherPopup() : null;
    sh.hass = this.hass;
    if (p) { sh.openPopup(p); return; }
    const c = this._config.entity === id ? this._config : {};
    sh._fallbackOpen({ entity: id, name: c.name, icon: c.icon });
  }
  _openLight(id) {
    const s = ECHO_SHELL;
    if (s) { s.hass = this.hass; s._openLight(id); } else overlay(this.hass).openLight(id, this._config.name);
  }

  _missing(what) {
    return html`<div class="card air-tile control-tile"><span class="air-name">${what}<span class="air-q">Not found</span></span></div>`;
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    return html`<div class="echo-cell screen bedside">${this._body()}</div>`;
  }

  static styles = [OverlookShow.styles, css`
    :host { display: block; height: 100%; }
    /* .screen so every big-screen rule (.screen:not(.phone) ...) applies, without its full-screen box */
    .echo-cell.screen { position: static; inset: auto; z-index: auto; display: block; height: 100%; padding: 0;
                        overflow: visible; background: none; }
    .echo-cell { height: 100%; font-family: var(--body); color: var(--ink); user-select: none; -webkit-user-select: none; }
    .echo-cell > * { height: 100%; width: 100%; }
    .echo-cell .air-tile { text-align: left; }
    .echo-one { display: grid; }
    .echo-recipes { height: 100%; min-height: 0; display: flex; flex-direction: column; }
    .echo-recipes > * { flex: 1; min-height: 0; }
    .echo-one > * { min-height: 0; }
  `];
}

// Controls: a square you tap to switch; hold for the light sheet or the card's pop-up
class MeridianLargeButton extends EchoPiece {
  static getStubConfig() { return { entity: "" }; }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: {} } },
        { type: "grid", name: "", schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        ] },
        { name: "popup_on_hold", selector: { boolean: {} } },
      ],
      computeLabel: (s) => ({ entity: "Entity", name: "Name", icon: "Icon", popup_on_hold: "Pop-up on hold" })[s.name],
      computeHelper: (s) => (s.name === "popup_on_hold" ? "Lights open the light sheet. Anything else opens its pop-up, or HA's details." : undefined),
    };
  }
  _body() {
    const c = this._config, id = c.entity, e = id && this._st(id);
    if (!e) return this._missing(c.name || id || "Pick an entity");
    const dom = id.split(".")[0], on = e.state === "on";
    const name = c.name || e.attributes.friendly_name || id;
    const icon = c.icon || e.attributes.icon || DOMAIN_ICON[dom] || "mdi:toggle-switch-outline";
    const colour = dom === "light" ? "var(--warm)" : "#3f86f2";
    const tap = () => {
      if (dom === "light") this._call("light", on ? "turn_off" : "turn_on", { entity_id: id });
      else if (dom === "script" || dom === "scene") this._call(dom, "turn_on", { entity_id: id });
      else this._call("homeassistant", "toggle", { entity_id: id });
    };
    const hold = () => {
      if (c.popup_on_hold === false) return;
      if (dom === "light") this._openLight(id); else this._open(id);
    };
    const h = this._tapHold(id, tap, hold);
    return html`
      <button class="card air-tile control-tile ${on ? "on" : ""}" style="--c:${colour}"
              @pointerdown=${h.down} @pointermove=${h.move} @pointerup=${h.up} @pointercancel=${h.up} @click=${h.click}
              @contextmenu=${(ev) => ev.preventDefault()}>
        <span class="air-ico"><ha-icon icon=${icon}></ha-icon></span>
        <span class="air-name">${name}<span class="air-q">${on ? "On" : e.state === "unavailable" ? "Unavailable" : "Off"}</span></span>
      </button>`;
  }
}
defineEcho("large-button", MeridianLargeButton);

// Climate: a reading, its verdict, tinted in its colour (auto from the sensor type, or a swatch)
class MeridianLargeSensor extends EchoPiece {
  static getStubConfig() { return { entity: "" }; }
  static getConfigElement() { return document.createElement("meridian-large-sensor-editor"); }
  _body() {
    const x = this._config, e = x.entity && this._st(x.entity);
    if (!e) return this._missing(x.name || x.entity || "Pick a sensor");
    const k = Object.keys(AIR).find((n) => x.entity.includes(n)), air = AIR[k];
    const label = x.name || (air && air[0]) || e.attributes.friendly_name || x.entity;
    const colour = x.color && x.color !== "auto" ? (SWATCH[x.color] || x.color) : air ? air[1] : SWATCH.grey;
    const verdict = air ? air[2] : () => "";
    const icon = x.icon || e.attributes.icon || CLASS_ICON[e.attributes.device_class] || "mdi:gauge";
    const raw = e.attributes.unit_of_measurement || "";
    const unit = x.unit != null ? x.unit : /^°[CF]$/.test(raw) ? "°" : raw;
    const v = Number(e.state), ok = !isNaN(v) && e.state !== "";
    return html`
      <button class="card air-tile" style="--c:${colour}" @click=${() => this._open(x.entity)}>
        <span class="air-ico"><ha-icon icon=${icon}></ha-icon></span>
        <span class="air-val">${ok ? count(v) : "–"}<small>${unit}</small></span>
        <span class="air-name">${label}<span class="air-q">${ok ? verdict(v) : "No reading"}</span></span>
      </button>`;
  }
}
defineEcho("large-sensor", MeridianLargeSensor);

class MeridianLargeSensorEditor extends LitElement {
  static properties = { hass: { attribute: false }, _c: { state: true } };
  setConfig(c) { this._c = c; }
  _put(c) {
    this._c = c;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true }));
  }
  _colour(k) {
    const c = Object.assign({}, this._c);
    if (k === "auto") delete c.color; else c.color = k;
    this._put(c);
  }
  render() {
    if (!this._c) return nothing;
    const schema = [
      { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
      { type: "grid", name: "", schema: [
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
      ] },
    ];
    const now = this._c.color || "auto";
    const auto = `conic-gradient(${SWATCH.amber} 0 25%, ${SWATCH.blue} 0 50%, ${SWATCH.green} 0 75%, ${SWATCH.teal} 0)`;
    return html`
      <ha-form .hass=${this.hass} .data=${this._c} .schema=${schema}
        .computeLabel=${(s) => ({ entity: "Entity", name: "Name", icon: "Icon" })[s.name]}
        @value-changed=${(ev) => this._put(ev.detail.value)}></ha-form>
      <div class="lbl">Colour</div>
      <div class="sws">
        ${[["auto", "Auto", auto], ...Object.entries(SWATCH).map(([k, v]) => [k, k[0].toUpperCase() + k.slice(1), v])].map(([k, l, bg]) => html`
          <button class="swc ${now === k ? "on" : ""}" @click=${() => this._colour(k)}>
            <i style="background:${bg}"></i>${l}</button>`)}
      </div>
      <div class="help">Auto picks the colour from the sensor type: amber for temperature, blue for humidity, green for PM2.5, teal for VOC, grey for anything else.</div>`;
  }
  static styles = css`
    .lbl { margin: 16px 0 8px; }
    .sws { display: flex; flex-wrap: wrap; gap: 8px; }
    .swc { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 48px; padding: 0; border: 0;
           background: none; font: inherit; font-size: 12px; color: var(--secondary-text-color); cursor: pointer; }
    .swc i { width: 34px; height: 34px; border-radius: 50%; display: block;
             box-shadow: 0 0 0 2px var(--card-background-color), 0 0 0 3px var(--divider-color); }
    .swc.on { color: var(--primary-text-color); font-weight: 600; }
    .swc.on i { box-shadow: 0 0 0 2px var(--card-background-color), 0 0 0 4px var(--primary-color); }
    .help { margin-top: 10px; font-size: 13px; color: var(--secondary-text-color); }
  `;
}
defineEcho("large-sensor-editor", MeridianLargeSensorEditor);

// Large tile: one card, "Show as" picks the piece. Outside weather (one square high), and
// two squares high: the heat pump, a speaker, one light's tall slider, or a room's lights
// (a light group: its bulbs side by side with All on/off).
const LARGE_KINDS = [["weather", "Weather"], ["climate", "Heat pump"], ["media", "Speaker / TV"],
  ["media_small", "Speaker / TV (one tile high)"],
  ["light", "Light (tall slider)"], ["room", "Room lights (a light group)"]];

class MeridianLargeTile extends EchoPiece {
  static getStubConfig(hass) {
    const id = Object.keys(hass.states).find((e) => e.startsWith("climate.")) || "";
    return { entity: id };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: { domain: ["weather", "climate", "media_player", "light"] } } },
        { type: "grid", name: "", schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        ] },
        { name: "kind", selector: { select: { mode: "dropdown", options: LARGE_KINDS.map(([value, label]) => ({ value, label })) } } },
      ],
      computeLabel: (s) => ({ entity: "Entity", name: "Name", icon: "Icon", kind: "Show as (blank = from the entity)" })[s.name],
      computeHelper: (s) => (s.name === "kind" ? "A light group shows as its room; any other light as one tall slider." : undefined),
    };
  }
  _defaults(c) { return this._kindOf(c) === "weather" ? { weather: c.entity } : {}; }
  _kindOf(c = this._config) {
    if (c.kind) return c.kind;
    const dom = (c.entity || "").split(".")[0], e = this.hass && this._st(c.entity);
    if (dom === "weather") return "weather";
    if (dom === "climate") return "climate";
    if (dom === "media_player") return "media";
    if (dom === "light" && e && Array.isArray(e.attributes.entity_id) && e.attributes.entity_id.length > 1) return "room";
    return "light";
  }
  // on the tile grid: weather one 2x tile high, a room three (its sliders need it), the rest two
  getCardSize() { return { weather: 2, media_small: 2, room: 6 }[this._kindOf()] || 4; }
  getGridOptions() {
    const rows = this.getCardSize();
    return { columns: 12, rows, min_columns: 6, min_rows: Math.min(rows, 4) };
  }

  // a speaker's playback bar ticks once a second while it plays
  connectedCallback() {
    super.connectedCallback();
    this._lgTick = setInterval(() => {
      const c = this._config, e = c && this.hass && this._st(c.entity);
      if (e && e.state === "playing" && this._kindOf().startsWith("media")) { this._npNow = Date.now(); this.requestUpdate(); }
    }, 1000);
  }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this._lgTick); }

  // on the Echo the shell has the light sheet and pop-ups; anywhere else, Meridian's overlay
  _openLight(id) {
    const s = ECHO_SHELL;
    if (s) { s.hass = this.hass; s._openLight(id); } else overlay(this.hass).openLight(id, this._config.name);
  }
  _open(id) {
    const p = this._config.popup;
    if (ECHO_SHELL || !(p && (p.sections || []).length)) { super._open(id); return; }
    overlay(this.hass).openPopup(p);
  }

  _body() {
    const c = this._config, e = c.entity && this._st(c.entity);
    if (!e) return this._missing(c.name || c.entity || "Pick an entity");
    const name = c.name || e.attributes.friendly_name || c.entity;
    switch (this._kindOf()) {
      case "weather": {
        const cond = this._cond(e), f = this._forecast;
        return html`
          <button class="card hub-out lg-wx" @click=${() => this._open(c.entity)}>
            <div class="card-title">${c.name || "Outside"}</div>
            <div class="hub-out-row">
              ${this._wxIcon(e.state)}
              <span class="hub-out-temp">${this._deg(e.attributes.temperature)}</span>
              <div class="wx-side">
                <div class="wx-cond">${cond[1]}</div>
                ${f && e.state !== "unavailable" ? html`<div class="wx-hl">H ${Math.round(f.temperature)}°&nbsp;&nbsp;L ${Math.round(f.templow)}°</div>` : nothing}
              </div>
            </div>
          </button>`;
      }
      case "climate": return html`<div class="card ph-hp lg-hp">${this._thermostat(c.entity)}</div>`;
      case "media": return html`<div class="lg-player">${this._popPlayer(c.entity, true)}</div>`;
      case "media_small": return this._miniPlayer(c.entity);
      case "room": {
        const ids = e.attributes.entity_id || [];
        const lights = ids.filter((id) => this._st(id)).map((id) => ({ entity: id,
          name: this._st(id).attributes.friendly_name, icon: this._st(id).attributes.icon || "mdi:lightbulb" }));
        return html`<div class="lg-room">${this._deskLights({ name, icon: c.icon || "mdi:lightbulb-group", group: c.entity, lights })}</div>`;
      }
      default: return html`<div class="lg-light">${this._pill({ entity: c.entity, name, icon: c.icon || e.attributes.icon || "mdi:lightbulb" })}</div>`;
    }
  }

  // the speaker card one tile high: what's on and the volume level, then the transport and volume
  _miniPlayer(id) {
    const e = this._st(id), a = e.attributes, playing = e.state === "playing", off = ["off", "standby"].includes(e.state);
    const vol = a.volume_level, muted = a.is_volume_muted;
    const mp = (svc, data = {}) => this._call("media_player", svc, Object.assign({ entity_id: id }, data));
    const step = (d) => () => mp("volume_set", { volume_level: clamp(Math.round((vol + d) * 100) / 100, 0, 1) });
    const dur = a.media_duration || 0;
    let pos = a.media_position || 0;
    if (playing && a.media_position_updated_at) pos += ((this._npNow || Date.now()) - new Date(a.media_position_updated_at).getTime()) / 1000;
    pos = Math.max(0, dur ? Math.min(dur, pos) : pos);
    return html`
      <div class="pplayer lg-mini ${muted ? "muted-vol" : ""}">
        <div class="pp-top">
          ${this._art(a)}
          <div class="media-text">
            <div class="media-title">${this._title(a) || (off ? "Off" : "Nothing playing")}</div>
            ${this._artist(a) || this._src(a) ? html`<div class="media-artist">${this._artist(a) || this._src(a)}</div>` : nothing}
          </div>
          ${vol != null ? html`<span class="where-vol">${Math.round(vol * 100)}%</span>` : nothing}
        </div>
        ${dur ? wave(pos / dur, playing, "mini-track") : html`<div class="mini-track"></div>`}
        <div class="mini-row">
          <div class="pp-ctrl">
            <button class="round small" @click=${() => mp("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
            <button class="round play" @click=${() => mp("media_play_pause")}>
              <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon></button>
            <button class="round small" @click=${() => mp("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>
          </div>
          ${vol != null ? html`
            <div class="mini-vol">
              <button class="round small" title="Volume down" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
              <button class="round small" title="Volume up" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
              <button class="round small ${muted ? "is-muted" : ""}" title="Mute" @click=${() => mp("volume_mute", { is_volume_muted: !muted })}>
                <ha-icon icon=${muted ? "mdi:volume-off" : "mdi:volume-high"}></ha-icon></button>
            </div>` : nothing}
        </div>
      </div>`;
  }

  static styles = [EchoPiece.styles, css`
    /* the speaker one tile high */
    .echo-cell.screen .lg-mini { box-sizing: border-box; height: 100%; justify-content: space-between; gap: 6px; padding: 10px 14px 12px;
                                 border-radius: 22px; background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow, none); }
    .echo-cell.screen .lg-mini.muted-vol { background: color-mix(in srgb, #e5484d 8%, var(--card)); }
    .echo-cell.screen .lg-mini .round.small { background: var(--inset); width: 36px; height: 36px; }
    .echo-cell.screen .lg-mini .round.small ha-icon { --mdc-icon-size: 20px; }
    .echo-cell.screen .lg-mini .pp-top { grid-template-columns: 40px minmax(0, 1fr) auto; gap: 10px; }
    .echo-cell.screen .lg-mini .pp-top .art { width: 40px; height: 40px; border-radius: 11px; background-color: var(--inset); }
    .echo-cell.screen .lg-mini .media-title { font-size: 15px; }
    .echo-cell.screen .lg-mini .media-artist { font-size: 12px; }
    .echo-cell.screen .lg-mini .where-vol { height: 30px; min-width: 0; padding: 0 10px; font-size: 14px; }
    .echo-cell.screen .lg-mini .mini-track { --wv-h: 9px; --wv-line: 3px; }
    .echo-cell.screen .lg-mini .mini-track:empty { visibility: hidden; height: 9px; }
    .echo-cell.screen .lg-mini .mini-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .echo-cell.screen .lg-mini .pp-ctrl { gap: 8px; }
    .echo-cell.screen .lg-mini .pp-ctrl .round.play { width: 40px; height: 40px; }
    .echo-cell.screen .lg-mini .pp-ctrl .round.play ha-icon { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-mini .mini-vol { display: flex; gap: 6px; }
    .echo-cell.screen .lg-mini .mini-vol .round.small { width: 44px; border-radius: 12px; }

    /* sized on the tile grid: weather is one 2x tile high (2 rows), the rest two (4 rows);
       the pieces spread out when a cell is taller (the Echo's rows are) */
    /* weather: the Hub Show's Outside card */
    .echo-cell.screen .lg-wx { height: 100%; padding: 14px 18px; gap: 6px; }
    .echo-cell.screen .lg-wx .card-title { font-size: 15px; margin: 0; }
    .echo-cell.screen .lg-wx .hub-out-row { gap: 12px; }
    .echo-cell.screen .lg-wx .hub-out-row > :first-child { width: 44px; height: 44px; flex: none; --mdc-icon-size: 40px; }
    .echo-cell.screen .lg-wx .hub-out-temp { font-size: 44px; letter-spacing: -0.03em; }
    .echo-cell.screen .lg-wx .wx-side { margin-left: auto; text-align: right; display: block; }   /* not the Show's vh gap */
    .echo-cell.screen .lg-wx .wx-cond { font-weight: 700; font-size: 15px; }
    .echo-cell.screen .lg-wx .wx-hl { color: var(--muted); margin-top: 4px; font-size: 12px; }

    /* heat pump: the phone's, made tall; the steps and modes on the off-white */
    .echo-cell.screen .lg-hp { height: 100%; display: flex; flex-direction: column; padding: 16px 18px; border-radius: 22px; }
    .echo-cell.screen .lg-hp .thermo { flex: 1; display: flex; flex-direction: column; gap: 0; background: none; padding: 0; }
    .echo-cell.screen .lg-hp .pill-head { display: block; }
    .echo-cell.screen .lg-hp .pill-name { font-size: 14px; }
    .echo-cell.screen .lg-hp .hp-now { margin-top: 4px; }
    .echo-cell.screen .lg-hp .hp-temp { font-size: 48px; }
    .echo-cell.screen .lg-hp .hp-mode { font-size: 16px; }
    .echo-cell.screen .lg-hp .hp-target { margin: auto 0 10px; display: grid; grid-template-columns: auto 1fr auto; }
    .echo-cell.screen .lg-hp .hp-step { width: 46px; height: 46px; border-radius: 15px; }
    .echo-cell.screen .lg-hp .hp-step ha-icon { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-hp .hp-set { font-size: 26px; }
    .echo-cell.screen .lg-hp .modes { height: 44px; gap: 8px; margin: 0; }
    .echo-cell.screen .lg-hp .mode { border-radius: 14px; font-size: 14px; }
    .echo-cell.screen .lg-hp .mode ha-icon { --mdc-icon-size: 20px; }

    /* speaker: the phone's speaker pop-up is the card */
    .echo-cell.screen .lg-player > .pplayer { box-sizing: border-box; height: 100%; justify-content: space-between; gap: 6px; padding: 14px 16px;
                            border-radius: 22px; background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow, none); }
    .echo-cell.screen .lg-player .pplayer.muted-vol { background: color-mix(in srgb, #e5484d 8%, var(--card)); }
    .echo-cell.screen .lg-player .round.small { background: var(--inset); }
    .echo-cell.screen .lg-player .pp-top { grid-template-columns: 52px minmax(0, 1fr) auto; gap: 12px; }
    .echo-cell.screen .lg-player .pp-top .art { width: 52px; height: 52px; border-radius: 14px; background-color: var(--inset); }
    .echo-cell.screen .lg-player .pp-top .media-src { font-size: 10px; }
    .echo-cell.screen .lg-player .pp-top .media-title { font-size: 16px; }
    .echo-cell.screen .lg-player .pp-top .media-artist { font-size: 13px; }
    .echo-cell.screen .lg-player .pp-ctrl { gap: 22px; }
    .echo-cell.screen .lg-player .pp-ctrl .round.play { width: 50px; height: 50px; }
    .echo-cell.screen .lg-player .pp-ctrl .round.play ha-icon { --mdc-icon-size: 26px; }
    .echo-cell.screen .lg-player .pp-ctrl .round.small { width: 42px; height: 42px; }
    .echo-cell.screen .lg-player .pp-prog { gap: 3px; }
    .echo-cell.screen .lg-player .pp-track { --wv-h: 12px; --wv-line: 4px; }
    .echo-cell.screen .lg-player .pp-times { font-size: 11px; }
    .echo-cell.screen .lg-player .pp-vol { grid-template-columns: 1fr 1fr 52px; gap: 8px; }
    .echo-cell.screen .lg-player .pp-vol .round.small { height: 42px; border-radius: 14px; }
    .echo-cell.screen .lg-player .pp-vol .round.small ha-icon { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-player .where-vol { height: 34px; min-width: 0; padding: 0 12px; font-size: 15px; }

    /* one light: nothing but the tall slider */
    .echo-cell.screen .lg-light > .pill-wrap { box-sizing: border-box; height: 100%; background: var(--card); border-radius: 22px;
                             padding: 14px 16px 16px; border: 1px solid var(--card-edge); box-shadow: var(--shadow, none); }
    .echo-cell.screen .lg-light .pill-name { font-size: 16px; }
    .echo-cell.screen .lg-light .pill-state { font-size: 14px; }
    .echo-cell.screen .lg-light .split { --w: 92px; margin: 10px auto 0; }
    .echo-cell.screen .lg-light .seg-ico { width: 56px; height: 56px; }
    .echo-cell.screen .lg-light .seg-bot ha-icon { --mdc-icon-size: 30px; }

    /* a room: the desk's room card, a slider per bulb on the off-white */
    .echo-cell.screen .lg-room > .desk-card { box-sizing: border-box; height: 100%; display: flex; flex-direction: column; padding: 14px 16px; border-radius: 22px; }
    .echo-cell.screen .lg-room .card-title { display: flex; align-items: center; gap: 10px; font-size: 16px; margin-bottom: 10px; }
    .echo-cell.screen .lg-room .desk-ico { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-room .desk-favs { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 12px; }
    .echo-cell.screen .lg-room .pill-wrap { height: 100%; box-sizing: border-box; min-width: 0; overflow: hidden; }
  `];
}
defineEcho("large-tile", MeridianLargeTile);

const CAL_VIEWS = [["date", "Date"], ["date_weather", "Date with weather"], ["whats_on", "What's on"], ["month", "Full calendar"]];

// Calendar: one card, four views
class MeridianCalendar extends EchoPiece {
  static getStubConfig() { return { view: "date", calendars: [] }; }
  static getConfigForm() {
    return {
      schema: [
        { name: "view", selector: { select: { mode: "box", options: CAL_VIEWS.map(([value, label]) => ({ value, label })) } } },
        { name: "calendars", selector: { entity: { domain: "calendar", multiple: true } } },
        { name: "weather", selector: { entity: { domain: "weather" } } },
      ],
      computeLabel: (s) => ({ view: "View", calendars: "Calendars", weather: "Weather (Date with weather)" })[s.name],
    };
  }
  getGridOptions() { return { columns: 12, rows: 6, min_rows: 3 }; }
  _defaults(c) {
    return { page: "calendar", weather: c.view === "date_weather" ? "weather.forecast_home" : null };
  }
  setConfig(c) {
    super.setConfig(c);
    if (this._config.view !== "date_weather") this._config.weather = null;
    // the bedside setting starts the Show on photos; this card is the calendar page
    this._page = null;
    this._go("calendar");
  }
  _body() {
    const v = this._config.view || "date";
    if (v === "date") return html`<div class="bed-cal echo-one">${this._dateCard(false)}</div>`;
    if (v === "date_weather") return html`<div class="echo-one">${this._dateCard(true)}</div>`;
    if (v === "whats_on") return html`<div class="echo-one">${this._whatsOn(this._byDay(this._cal || []), this._ymd(new Date()))}</div>`;
    this._config.bedside = false;
    const r = this._calendar();
    this._config.bedside = true;
    return r;
  }
}
defineEcho("calendar", MeridianCalendar);

// speakers as the Show takes them ({name, icon, entities, ma}), or plain media_player ids
function echoSpeakers(list, hass) {
  return (list || []).map((s, i) => {
    if (typeof s !== "string") return s;
    const e = hass && hass.states[s];
    return { name: (e && e.attributes.friendly_name) || s, icon: (e && e.attributes.icon) || "mdi:speaker",
             entities: [s], ma: s, auto: i === 0 };
  });
}

// Active Media: what's playing, the speaker pill (its list opens in the shell), - and +
class MeridianMedia extends EchoPiece {
  static getStubConfig() { return { speakers: [] }; }
  static getConfigForm() {
    return {
      schema: [{ name: "speakers", selector: { entity: { domain: "media_player", multiple: true } } }],
      computeLabel: () => "Speakers to choose from",
      computeHelper: () => "The first one is where it starts. Volume steps 3%.",
    };
  }
  getGridOptions() { return { columns: 12, rows: 6, min_rows: 4 }; }
  setConfig(c) { super.setConfig(c); this._raw = c.speakers; }
  updated(changed) {
    if (changed.has("hass") && this.hass) this._config.speakers = echoSpeakers(this._raw, this.hass);
    super.updated(changed);
  }
  _body() {
    this._config.speakers = echoSpeakers(this._raw, this.hass);
    const m = this._mediaCard();
    return m === nothing ? this._missing("Pick speakers") : m;
  }
}
defineEcho("media", MeridianMedia);

// Playlists: plays on the speaker the media card has picked
class MeridianPlaylists extends EchoPiece {
  static getStubConfig() { return { playlists: "sensor.tablet_playlists" }; }
  static getConfigForm() {
    return {
      schema: [{ name: "playlists", selector: { entity: { domain: "sensor" } } }],
      computeLabel: () => "Playlists sensor",
      computeHelper: () => "Plays on the speaker picked in the Meridian media card on this dashboard.",
    };
  }
  getGridOptions() { return { columns: 12, rows: 6, min_rows: 3 }; }
  _body() {
    if (!(this._config.speakers || []).length) {
      const m = allCards(lovelaceConfig()).find((c) => c.type === "custom:meridian-media");
      this._config.speakers = echoSpeakers(m && m.speakers, this.hass);
    }
    const pl = this._playlists();
    return pl === nothing ? this._missing("Playlists") : html`<div class="card bed-card bed-pl">${pl}</div>`;
  }
}
defineEcho("playlists", MeridianPlaylists);

// Shopping list: a to-do list's open items; tap one to tick it off, + to add
class MeridianShoppingList extends EchoPiece {
  static getStubConfig(hass) {
    const t = hass && Object.keys(hass.states).find((id) => id.startsWith("todo."));
    return { todo: t || "todo.shopping_list" };
  }
  static getConfigForm() {
    return {
      schema: [{ name: "todo", selector: { entity: { domain: "todo" } } }],
      computeLabel: () => "To-do list",
      computeHelper: () => "Tap an item to tick it off. + adds one.",
    };
  }
  getGridOptions() { return { columns: 12, rows: 6, min_rows: 3 }; }
  _body() {
    if (!this._config.todo || !this._st(this._config.todo)) return this._missing("Pick a to-do list");
    return html`<div class="echo-one">${this._shopping()}</div>`;
  }
}
defineEcho("shopping-list", MeridianShoppingList);

// Recipes: the Show's recipe library (Norish, synced to /local/norish by tools/norish_sync.py).
// Give it a whole view: favourites, recently added and cookbooks; a tap opens the recipe.
class MeridianRecipes extends EchoPiece {
  static getStubConfig() { return { recipes: "/local/norish" }; }
  static getConfigForm() {
    return {
      schema: [{ name: "recipes", selector: { text: {} } }],
      computeLabel: () => "Recipe library folder",
      computeHelper: () => "Where tools/norish_sync.py writes the library. Best on a view of its own.",
    };
  }
  _defaults() { return { recipes: "/local/norish" }; }
  getGridOptions() { return { columns: 12, rows: 10, min_rows: 6 }; }
  _body() { return html`<div class="echo-recipes">${this._recipes()}</div>`; }
}
defineEcho("recipes", MeridianRecipes);

if (BUILD !== "show") {
  window.customCards = window.customCards || [];
  window.customCards.push(
    { type: "meridian-dock", name: "Meridian dock", description: "The Show's dock down the left, one button per view, plus photos, night clock, timers and now playing" },
    { type: "meridian-large-button", name: "Meridian large button", description: "A big square you tap to switch, with an optional pop-up", preview: true },
    { type: "meridian-large-sensor", name: "Meridian large sensor", description: "A big reading with its verdict, tinted in its colour", preview: true },
    { type: "meridian-large-tile", name: "Meridian large tile", description: "Weather, heat pump, speaker, a light's tall slider or a room's lights, at large size", preview: true },
    { type: "meridian-calendar", name: "Meridian calendar", description: "Date, date with weather, what's on, or the full month", preview: true },
    { type: "meridian-media", name: "Meridian media", description: "What's playing, the speaker it's on, and volume" },
    { type: "meridian-playlists", name: "Meridian playlists", description: "Your playlists, played on the media card's speaker" },
    { type: "meridian-recipes", name: "Meridian recipes", description: "Your Norish recipes: favourites, recently added and cookbooks", preview: false },
    { type: "meridian-shopping-list", name: "Meridian shopping list", description: "A to-do list's open items: tap to tick off, + to add", preview: true },
  );
}

// --- Pip: the tamagotchi sprout, as a phone tile -------------------------------------------
// Reads the Pip template sensors (`<prefix>_mood`, _food, _fun, _water, _rest, _stage; prefix
// "pip"), which Home Assistant works out from the house and four input_datetimes. The tile shows
// Pip moving with its mood and stats; a tap opens the round screen full size on <body>, where
// every tap sends up a heart, three quick taps pet it (script.pip_pet) and Feed calls script.pip_feed.
const PIP_SAY = {
  idle: "Doing fine", happy: "Happy", hungry: "Hungry, feed me", thirsty: "A plant needs water",
  sleepy: "Getting sleepy", asleep: "Asleep", hot: "Too hot in here", cold: "Brr, it's cold",
  stuffy: "Stuffy air, open a window", rain: "Raining out", music: "Dancing", guests: "Guests!", tv: "Watching TV with you",
  sad: "Sad, give me a pet", angry: "Cross, nobody's been around", error: "Can't reach the house",
  listening: "Listening", thinking: "Thinking", speaking: "Talking",
};
let PIP_FONT = false;
class MeridianPip extends OverlookPiece {
  static getStubConfig() { return { prefix: "pip" }; }
  getGridOptions() { return { columns: 12, rows: 2, min_columns: 6, min_rows: 2 }; }
  getCardSize() { return 2; }

  connectedCallback() {
    super.connectedCallback();
    if (!PIP_FONT) {
      PIP_FONT = true;
      const l = document.createElement("link");
      l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Silkscreen&display=swap";
      document.head.appendChild(l);
    }
    this._pip = this._pip || createPip();
    this._t0 = this._t0 || performance.now();
    this._taps = [];
    const loop = (now) => {
      this._raf = requestAnimationFrame(loop);
      if (now - (this._last || 0) < (this._fullEl ? 50 : 100)) return;   // 20 fps full screen, 10 on the tile
      this._last = now;
      this._paint((now - this._t0) / 1000);
    };
    this._raf = requestAnimationFrame(loop);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    cancelAnimationFrame(this._raf);
    this._closeFull();
  }

  _ent(k) { return this._st(`sensor.${(this._config && this._config.prefix) || "pip"}_${k}`); }
  _mood() {
    const e = this._ent("mood");
    return !e || ["unavailable", "unknown"].includes(e.state) || !PIP_SAY[e.state] ? "error" : e.state;
  }
  // ["birthday", "Happy birthday, Cameron!"] from sensor.pip_occasion (birthday_cameron, christmas, ...)
  _occasion() {
    const v = ((this._ent("occasion") || {}).state || "").toLowerCase();
    if (v.startsWith("birthday")) {
      const who = v.split("_")[1];
      return ["birthday", who ? `Happy birthday, ${who[0].toUpperCase()}${who.slice(1)}!` : "Happy birthday!"];
    }
    return [v, { christmas: "Merry Christmas!", newyear: "Happy New Year!", halloween: "Happy Halloween!",
      valentines: "Happy Valentine's Day", easter: "Happy Easter!" }[v] || ""];
  }
  _stats() {
    return ["water", "food", "fun", "rest"].map((k) => {
      const v = Number((this._ent(k) || {}).state);
      return isFinite(v) ? Math.max(0, Math.min(1, v / 100)) : .5;
    });
  }

  _paint(t) {
    if (!this.hass || !this._pip) return;
    const p = this._pip, stage = Number((this._ent("stage") || {}).state);
    p.state = this._mood();
    p.stage = isFinite(stage) ? stage : 2;
    p.occasion = this._occasion()[0];
    const dpr = Math.min(2, window.devicePixelRatio || 1), stats = this._stats();
    for (const [cv, ring] of [[this.renderRoot && this.renderRoot.querySelector(".pip-tile canvas"), false],
                              [this._fullEl && this._fullEl.querySelector("canvas"), true]]) {
      if (!cv || !cv.clientWidth) continue;
      const W = Math.round(cv.clientWidth * dpr);
      if (cv.width !== W) cv.width = cv.height = W;
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, W, W);
      p.frame(ctx, 0, 0, W, t, { ring, stats });
    }
  }

  _now() { return (performance.now() - this._t0) / 1000; }
  _tap() {
    const t = this._now();
    this._pip.heart(t);
    fireHaptic("light");
    this._taps = this._taps.filter((x) => t - x < 3);
    this._taps.push(t);
    if (this._taps.length >= 3) { this._taps = []; this._pet(); }
  }
  _pet() {
    this._pip.pet(this._now());
    this.hass.callService("script", "turn_on", { entity_id: "script.pip_pet" });
  }
  _feed() {
    fireHaptic();
    this.hass.callService("script", "turn_on", { entity_id: "script.pip_feed" });
  }

  // the round screen, full size: built on <body> so no dashboard transform or overflow clips it
  _openFull() {
    if (this._fullEl) return;
    fireHaptic("light");
    const el = document.createElement("div");
    el.className = "meridian-pip-full";
    el.innerHTML = `<style>
      .meridian-pip-full { position: fixed; inset: 0; z-index: 9999; background: #000; color: #cfe6c2;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px;
        padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
        font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif); -webkit-tap-highlight-color: transparent; }
      .meridian-pip-full canvas { width: min(92vw, 62vh); aspect-ratio: 1; image-rendering: pixelated; touch-action: manipulation; cursor: pointer; }
      .meridian-pip-full .hint { font-size: 13px; opacity: .6; }
      .meridian-pip-full .acts { display: flex; gap: 12px; }
      .meridian-pip-full button { all: unset; display: flex; align-items: center; gap: 8px; padding: 12px 20px; border-radius: 999px;
        background: #1b2219; color: #cfe6c2; font-size: 16px; font-weight: 600; cursor: pointer; }
      .meridian-pip-full button:active { transform: scale(.97); }
      .meridian-pip-full ha-icon { --mdc-icon-size: 20px; }
    </style>
    <canvas aria-label="Pip. Tap three times to pet."></canvas>
    <div class="hint">Tap Pip three times to pet it. Shake your phone and it gets dizzy.</div>
    <div class="acts">
      <button data-a="pet"><ha-icon icon="mdi:hand-heart"></ha-icon>Pet</button>
      <button data-a="feed"><ha-icon icon="mdi:food-apple"></ha-icon>Feed</button>
      <button data-a="close"><ha-icon icon="mdi:close"></ha-icon>Close</button>
    </div>`;
    el.querySelector("canvas").addEventListener("click", (e) => { e.stopPropagation(); this._tap(); });
    el.querySelector(".acts").addEventListener("click", (e) => {
      const a = e.target.closest("button") && e.target.closest("button").dataset.a;
      if (a === "pet") { fireHaptic(); this._pet(); }
      if (a === "feed") this._feed();
      if (a === "close") this._closeFull();
    });
    this._esc = (e) => { if (e.key === "Escape") this._closeFull(); };
    window.addEventListener("keydown", this._esc);
    // shaking the phone makes Pip dizzy. iOS asks for motion access once; the tap that opened
    // this screen is the user gesture it needs
    try {
      if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().catch(() => {});
    } catch (e) { /* no motion sensor */ }
    this._motion = shakeDetector(() => { this._pip.shake(this._now()); fireHaptic("heavy"); });
    window.addEventListener("devicemotion", this._motion);
    document.body.appendChild(el);
    this._fullEl = el;
  }
  _closeFull() {
    if (!this._fullEl) return;
    this._fullEl.remove();
    this._fullEl = null;
    window.removeEventListener("keydown", this._esc);
    window.removeEventListener("devicemotion", this._motion);
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const m = this._mood(), S = this._pip && this._pip.STATES[m], s = this._stats();
    const cols = this._pip ? this._pip.STAT_COL : [];
    return html`<div class="phone piece">
      <button class="card pip-tile" @click=${() => this._openFull()}>
        <div class="pip-face"><canvas></canvas></div>
        <div class="pip-info">
          <div class="pip-name">Pip</div>
          <div class="pip-say" style="--hue:${S ? S.hue : "var(--muted)"}">${["idle", "happy"].includes(m) && this._occasion()[1] || PIP_SAY[m]}</div>
          <div class="pip-bars">${["Water", "Food", "Fun", "Rest"].map((n, i) => html`
            <div class="pip-bar" title="${n} ${Math.round(s[i] * 100)}%"><i style="width:${Math.round(s[i] * 100)}%;background:${cols[i]}"></i></div>`)}</div>
        </div>
      </button>
    </div>`;
  }

  static styles = [OverlookPiece.styles, css`
    .pip-tile { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 14px; width: 100%; height: 100%;
                padding: 10px 16px 10px 10px; cursor: pointer; background: var(--card); border: 1px solid var(--card-edge);
                border-radius: 30px; box-shadow: var(--shadow); color: var(--ink); -webkit-tap-highlight-color: transparent;
                backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
    .pip-tile:active { transform: scale(.985); }
    /* a fixed box: the canvas's pixel size follows its CSS size, so it must not size itself */
    .pip-face { position: relative; width: 104px; height: 104px; flex: none; border-radius: 22px; overflow: hidden; background: #000; }
    .pip-face canvas { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; }
    .pip-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
    .pip-name { font-family: var(--display); font-weight: 700; font-size: 18px; letter-spacing: -0.01em; }
    .pip-say { font-size: 14px; font-weight: 600; color: color-mix(in srgb, var(--hue) 62%, var(--ink));
               white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pip-bars { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 2px; }
    .pip-bar { height: 6px; border-radius: 3px; overflow: hidden; background: color-mix(in srgb, var(--ink) 10%, transparent); }
    .pip-bar i { display: block; height: 100%; border-radius: 3px; }
  `];
}
definePhone("pip", MeridianPip);

// a countdown to one moment: artwork on top, big gradient digits ticking every second underneath.
// config: target (ISO time with offset), image (url), when (caption under the digits), done (text once it's passed)
class MeridianCountdown extends LitElement {
  static get properties() { return { hass: { attribute: false }, _now: { state: true } }; }
  static getConfigForm() {
    return { schema: [
      { name: "target", required: true, selector: { text: {} } },
      { name: "image", selector: { text: {} } },
      { type: "grid", name: "", schema: [{ name: "when", selector: { text: {} } }, { name: "done", selector: { text: {} } }] },
    ], computeLabel: (s) => ({ target: "Counts down to (ISO time, e.g. 2026-11-19T00:00:00+11:00)", image: "Artwork URL", when: "Caption", done: "Text once it's here" })[s.name] };
  }
  static getStubConfig() { return { target: "2026-12-25T00:00:00+11:00", when: "Christmas Day" }; }
  setConfig(c) { if (!c || !c.target) throw new Error("target is required"); this._config = c; }
  getCardSize() { return 5; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }
  connectedCallback() { super.connectedCallback(); this._now = Date.now(); this._t = setInterval(() => { this._now = Date.now(); }, 1000); }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this._t); }
  render() {
    if (!this._config) return nothing;
    const c = this._config, left = Math.max(0, Math.floor((Date.parse(c.target) - (this._now || Date.now())) / 1000));
    const two = (n) => String(n).padStart(2, "0");
    const units = [[Math.floor(left / 86400), "Days"], [Math.floor(left % 86400 / 3600), "Hours"], [Math.floor(left % 3600 / 60), "Mins"], [left % 60, "Secs"]];
    return html`<ha-card>
      ${c.image ? html`<div class="art" style="background-image:url('${c.image}')"></div>` : nothing}
      <div class="band">
        ${left > 0 ? html`<div class="row">${units.map(([n, l], i) => html`${i ? html`<i>:</i>` : nothing}<div class="u"><b>${two(n)}</b><span>${l}</span></div>`)}</div>`
          : html`<div class="done">${c.done || "It's here"}</div>`}
        ${c.when ? html`<div class="when">${c.when}</div>` : nothing}
      </div></ha-card>`;
  }
  static styles = css`
    ha-card { overflow: hidden; border-radius: 26px; border: 0; background: #1b0f30; color: #fff; }
    .art { position: relative; aspect-ratio: 16 / 9; background: center top / cover no-repeat; }
    .art::after { content: ""; position: absolute; inset: auto 0 0 0; height: 45%; background: linear-gradient(to bottom, transparent, #2a1646); }
    .band { background: linear-gradient(to bottom, #2a1646, #1b0f30); padding: 2px 14px 16px; text-align: center; }
    .row { display: flex; justify-content: center; align-items: flex-start; gap: 4px; }
    .u { display: flex; flex-direction: column; align-items: center; min-width: 0; flex: 1; max-width: 92px; }
    b, i, .done { font-family: "Amazon Ember Display", "Amazon Ember", system-ui, sans-serif; font-weight: 800; font-style: normal;
      background: linear-gradient(to bottom, #ffd36b 0%, #ff8a3d 38%, #ff4f9a 72%, #b65cff 100%);
      -webkit-background-clip: text; background-clip: text; color: transparent; }
    b { font-size: clamp(36px, 13vw, 58px); line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    i { font-size: clamp(28px, 10vw, 44px); line-height: 1.1; opacity: 0.7; }
    .u span { margin-top: 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255, 255, 255, 0.72); }
    .done { font-size: clamp(36px, 12vw, 56px); line-height: 1.1; padding: 6px 0; }
    .when { margin-top: 12px; font-size: 13px; font-weight: 600; letter-spacing: 0.06em; color: rgba(255, 255, 255, 0.8); }
  `;
}
definePhone("countdown", MeridianCountdown);

// the weather page (www/weather-page.js, the Weather dashboard), with Meridian's fonts
// It hides HA's header like the Phone Show (back while editing), so it carries its own menu
// button for HA's sidebar.
definePhone("weather", class extends MeridianWeather {
  connectedCallback() {
    super.connectedCallback();
    loadFonts(this.hass);
    this._hdr = setInterval(() => this._header(), 400);
    this._header();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._hdr);
    styleHuiRoot(this._root, "");
  }
  _header() {
    const r = this._root && this._root.isConnected ? this._root : findHuiRoot();
    if (r !== this._root) { styleHuiRoot(this._root, ""); this._root = r; }
    this._editing = !!(r && r.lovelace && r.lovelace.editMode);
    styleHuiRoot(r, this._editing ? "" : HIDE_HEADER);
  }
  _menu() {
    if (this._editing) return nothing;
    return html`<button class="menu" aria-label="Menu" @click=${() => {
      fireHaptic("light");
      this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
    }}><ha-icon icon="mdi:menu"></ha-icon></button>`;
  }
  static styles = [MeridianWeather.styles, css`
    .menu { flex: 0 0 auto; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center;
            color: var(--muted); background: var(--card); box-shadow: var(--shadow); transition: transform 0.12s; }
    .menu ha-icon { --mdc-icon-size: 20px; }
    .menu:active { transform: scale(0.94); }`];
});

window.customCards = window.customCards || [];
if (BUILD === "phone" || BUILD === "all") window.customCards.push(
  { type: "meridian-tile", name: "Meridian tile", description: "A light, switch, speaker, heat pump, plant, sensor or scene, with its own pop-up", preview: true },
  { type: "meridian-heading", name: "Meridian room heading", description: "A room name with an all-lights button", preview: true },
  { type: "meridian-scenes", name: "Meridian scenes", description: "A row of scene buttons" },
  { type: "meridian-status", name: "Meridian status", description: "People, alerts and house readings as pills, each with a pop-up" },
  { type: "meridian-favourites", name: "Meridian favourites", description: "Your most-used controls for this time of day, picked by Home Assistant", preview: true },
  { type: "meridian-edit-button", name: "Meridian edit button", description: "Hides the dashboard header and puts an Edit dashboard button at the bottom" },
  { type: "meridian-sidebar", name: "Meridian sidebar", description: "A left nav rail with deep links into Home Assistant, in place of HA's own sidebar on this dashboard" },
  { type: "meridian-countdown", name: "Meridian countdown", description: "Counts down to a date and time, with artwork and big ticking digits" },
  { type: "meridian-weather", name: "Meridian weather", description: "A full weather page in the iOS Weather layout: warnings, next-hour rain, hourly, daily, radar and detail tiles" },
  { type: "meridian-pip", name: "Meridian Pip", description: "Pip the sprout: a tamagotchi pet that lives on the house's sensors. Tap to open, three taps to pet" },
);
if (BUILD === "show" || BUILD === "all") window.customCards.push({ type: "overlook-show", name: "Overlook Show", description: "Full-screen kitchen display" });
// the Echo's top button (its mute button) reaches the page as an unknown "Power" key, and the
// browser then draws a keyboard focus ring on whatever was last tapped; drop focus instead
window.addEventListener("keydown", (e) => {
  if (e.code !== "Power") return;
  let a = document.activeElement;
  while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
  if (a && a.blur) a.blur();
}, true);
// HA gives the page a thin grey scrollbar, and the iPhone app draws it over the cards' edge.
// Touch screens scroll with a finger anyway, so hide it there; a mouse keeps it.
if (!document.getElementById("meridian-no-scrollbar")) {
  const st = document.createElement("style");
  st.id = "meridian-no-scrollbar";
  st.textContent = "@media (pointer: coarse) { html, body { scrollbar-width: none; } "
    + "html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; } }";
  document.head.appendChild(st);
}

console.info(`%c ${BUILD === "phone" ? "meridian" : "overlook-show"} ${VERSION} `, "background:#1d5cf0;color:#fff;border-radius:4px");
