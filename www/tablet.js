// The kitchen display's pages (overlook-show with `tablet: true`, 1280x800).
//
// Home is quick actions: a dinner card, what's on the TV, the shopping list, a row of
// favourite actions and the week's calendar. Then Rooms (a room's lights, scenes and plugs as
// 2x squares), Climate (outside, the heat pump and each room's air), Media (what's playing,
// big, with its controls underneath) and Recipes (the week's dinners from Norish's planner
// over one shelf of favourites, recent recipes or cookbooks). Photos is the dock's last button.
//
// Each page is a function of the card `c`, so they can use its helpers (_lightTile, _popPlayer,
// _recipeCard ...). Page-local state lives on the card under `_t*` and is redrawn with
// c.requestUpdate(). Two files Home Assistant keeps current feed it: /local/norish/plan.json
// (tools/ha/norish_plan.py, which also writes the planner) and /local/nowplaying/index.json
// (tools/ha/plex_art.py: Plex's background and logo for what the Apple TV is playing).
import { html, svg, css, nothing } from "./lit-all.min.js";

// The playback bar: what has played is a sine wave that drifts while the track plays and holds
// still when paused, an upright line marks where it's up to, and what is left is a plain line.
// The wave is <meridian-wave>, an SVG line redrawn each frame while playing; it eases flat over
// half a wavelength at both ends, so its round start stays put on the centre line and it meets
// the playhead in the middle. CSS for .wv is in overlook-show.js.
export function wave(frac, playing, cls = "") {
  const pct = Math.max(0, Math.min(1, frac || 0)) * 100;
  return html`<div class="wv ${playing ? "on" : ""} ${cls}" style="--f:${pct}%"><meridian-wave .on=${playing}></meridian-wave><s></s><b></b></div>`;
}

const WAVES = new Set();
let waveRaf = 0;
const waveLoop = (t) => {
  waveRaf = 0;
  let any = false;
  for (const w of WAVES) if (w._on) { w._draw(t); any = true; }
  if (any) waveRaf = requestAnimationFrame(waveLoop);
};
class MeridianWave extends HTMLElement {
  connectedCallback() {
    if (!this._path) {
      const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
      svg.setAttribute("aria-hidden", "true");
      this._path = svg.appendChild(document.createElementNS(NS, "path"));
      this.appendChild(svg);
      this._ph = 0;
    }
    this._ro = new ResizeObserver(() => { this._lw = 0; this._draw(); });
    this._ro.observe(this);
    WAVES.add(this);
    this._kick();
  }
  disconnectedCallback() { WAVES.delete(this); if (this._ro) this._ro.disconnect(); }
  set on(v) {
    const on = !!v && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (on !== this._on) { this._on = on; this._last = null; }
    this._kick();
  }
  get on() { return !!this._on; }
  _kick() { if (!this.isConnected) return; this._draw(); if (this._on && !waveRaf) waveRaf = requestAnimationFrame(waveLoop); }
  _draw(t) {
    const w = this.clientWidth, h = this.clientHeight;
    if (!h || !this._path) return;
    // one wavelength every 2 s; the phase only moves while playing, so a pause freezes the shape
    if (this._on && t != null) { if (this._last != null) this._ph += ((t - this._last) / 2000) * Math.PI * 2; this._last = t; }
    if (!this._lw) this._lw = parseFloat(getComputedStyle(this._path).strokeWidth) || 4;
    const lw = this._lw, len = h * 2.5, A = h * 0.183, mid = h / 2;
    const x0 = lw / 2, x1 = Math.max(x0, w - lw / 2), ease = len / 2;
    const sm = (v) => { const k = Math.max(0, Math.min(1, v / ease)); return k * k * (3 - 2 * k); };
    let d = `M${x0.toFixed(1)} ${mid.toFixed(1)}`;
    for (let x = x0 + 2; x < x1 + 2; x += 2) {
      const xx = Math.min(x, x1);
      const y = mid + A * sm(xx - x0) * sm(x1 - xx) * Math.sin(((xx - x0) / len) * Math.PI * 2 - this._ph);
      d += ` L${xx.toFixed(1)} ${y.toFixed(1)}`;
    }
    if (x1 === x0) d += ` L${x0.toFixed(1)} ${mid.toFixed(1)}`;
    this._path.setAttribute("d", d);
  }
}
if (!customElements.get("meridian-wave")) customElements.define("meridian-wave", MeridianWave);

// A number that counts to its new value (0.5 s, easing out) instead of jumping: temperatures,
// the heat pump setpoint, air readings (not volume: it just changes, 0.50.3). count(v, dp) rounds to dp decimals the way the
// plain text did (19.5, 19, not 19.0); the first value shows at once.
class MeridianNum extends HTMLElement {
  set value(v) {
    const to = Number(v), from = this._shown;
    cancelAnimationFrame(this._raf);
    if (from == null || !isFinite(from) || !isFinite(to) || from === to || !this.isConnected
        || matchMedia("(prefers-reduced-motion: reduce)").matches) { this._put(to); return; }
    const t0 = performance.now(), D = 500;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3);
      this._put(k < 1 ? from + (to - from) * e : to);
      if (k < 1) this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }
  _put(v) {
    this._shown = v;
    const p = 10 ** (this.dp || 0);
    this.textContent = isFinite(v) ? String(Math.round(v * p) / p) : "–";
  }
}
if (!customElements.get("meridian-num")) customElements.define("meridian-num", MeridianNum);
// unit (°, %) goes inside the same span, so a flex or grid parent keeps it beside the number
export const count = (v, dp = 0, unit = "") => (v == null || !isFinite(Number(v)) ? "–"
  : html`<span class="cnt"><meridian-num .dp=${dp} .value=${Number(v)}></meridian-num>${unit}</span>`);

export const TABLET_PAGES = [
  ["home", "Home", "mdi:home-variant-outline"],
  ["rooms", "Rooms", "mdi:sofa-outline"],
  ["climate", "Climate", "mdi:thermometer"],
  ["media", "Media", "mdi:music"],
  ["recipes", "Recipes", "mdi:silverware-fork-knife"],
];

// the Echo's air tiles: short name, colour, icon, unit and a one-word verdict
const AIRC = {
  temperature: ["Temperature", "#e0a63c", "mdi:thermometer", "°", (v) => v < 17 ? "Cool" : v > 25 ? "Warm" : "Comfortable"],
  humidity: ["Humidity", "#5a7ea8", "mdi:water-percent", "%", (v) => v < 35 ? "Dry" : v > 60 ? "Humid" : "Comfortable"],
  pm2_5: ["PM2.5", "#3f8f63", "mdi:blur", "", (v) => v <= 12 ? "Good" : v <= 35 ? "Moderate" : "Poor"],
  voc: ["VOC", "#3f8f8a", "mdi:air-filter", "", (v) => v <= 150 ? "Good" : v <= 250 ? "Moderate" : "Poor"],
};
const EV_COLOURS = ["#9bd54a", "#2bb5e8", "#f08a3c", "#8e6cf0", "#e5484d"];
const TIMER_MINUTES = [1, 5, 10, 30, 45, 60];
const TIMER_MAX = 180;   // the custom timer's slider, in minutes

const cap = (s) => s ? s[0].toUpperCase() + s.slice(1) : "";
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const norm = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const redraw = (c, patch) => { Object.assign(c, patch); c.requestUpdate(); };
// close a sheet: on these screens it shrinks back into the tile it came from (c._closeSheet)
const shut = (c, patch) => c._closeSheet(() => Object.assign(c, patch));
const num = (c, id, attr) => {
  const e = c._st(id);
  if (!e) return null;
  const v = Number(attr ? e.attributes[attr] : e.state);
  return isNaN(v) || (!attr && e.state === "") ? null : v;
};

// the two files HA keeps current, polled once a minute
function ensureFeeds(c) {
  if (c._tFeeds) return;
  c._tFeeds = true;
  c._tPlan = {};
  c._tArt = {};
  const get = (path, key) => fetch(`${path}?t=${Date.now()}`).then((r) => r.ok ? r.json() : null)
    .then((j) => { if (j) redraw(c, { [key]: j }); }).catch(() => {});
  c._tLoadPlan = () => get("/local/norish/plan.json", "_tPlan");
  const all = () => { c._tLoadPlan(); get("/local/nowplaying/index.json", "_tArt"); };
  all();
  setInterval(all, 60 * 1000);
}

// a day's dinner: shown at once, written to Norish, then re-read so the row matches what Norish holds
function setDinner(c, day, id) {
  const p = Object.assign({}, c._tPlan);
  if (id) p[day] = id; else delete p[day];
  redraw(c, { _tPlan: p });
  c.hass.callService("shell_command", "norish_plan", { date: day, recipe: id || "clear" })
    .then(c._tLoadPlan, c._tLoadPlan);
}

// ---------------------------------------------------------------- shared pieces

function airTile(c, x) {
  const key = Object.keys(AIRC).find((k) => (x.attr || x.entity).includes(k)) || "temperature";
  const [name, colour, icon, unit, verdict] = AIRC[key];
  const v = num(c, x.entity, x.attr);
  return html`
    <button class="card air-tile" style="--c:${colour}" @click=${() => c._open(x.entity)}>
      <span class="air-ico"><ha-icon icon=${icon}></ha-icon></span>
      <span class="air-val">${count(v, key === "temperature" ? 1 : 0)}<small>${unit}</small></span>
      <span class="air-name">${name}<span class="air-q">${v == null ? "No reading" : verdict(v)}</span></span>
    </button>`;
}

// a room's air readings: its own sensors, or the heat pump's for a room that only has that
function roomAir(r) {
  if (r.sensors && r.sensors.length) return r.sensors.map((s) => ({ entity: s.entity }));
  if (r.climate) return [{ entity: r.climate, attr: "current_temperature" }, { entity: r.climate, attr: "current_humidity" }];
  return [];
}
const realRooms = (c) => (c._config.rooms || []).filter((r) => !r.music);

function players(c) { return (c._config.tablet_players || []).filter((p) => c._st(p.entity)); }
// volume of a player; the Apple TV's sound is the amp's
const volEntity = (c, id) => (players(c).find((p) => p.entity === id) || {}).volume || id;

// really playing something, not just "on": the amp on its TV input follows the Apple TV
function live(c, id) {
  const e = c._st(id);
  if (!e || e.state !== "playing") return false;
  const p = players(c).find((x) => x.entity === id) || {};
  if (p.follows && /tv/i.test(e.attributes.source || e.attributes.media_title || "")) return live(c, p.follows);
  return !!(e.attributes.media_title || e.attributes.media_artist);
}
const bars = () => html`<span class="eqb"><i></i><i></i><i></i></span>`;

// Plex art for what the Apple TV reports. Infuse names TV "Show - S8 ∙ E2 - Episode", or "Show - E7 - Episode"
// for a one-season show (a miniseries), with no season at all.
function video(c, a) {
  const t = a.media_title || "";
  const m = t.match(/^(.+?)\s+-\s+(?:S(\d+)\s*\W\s*)?E(\d+)\s+-\s+(.+)$/);
  const hit = (c._tArt || {})[norm(m ? m[1] : a.media_series_title || t)];
  return hit ? Object.assign({ ep: m ? { s: m[2] ? +m[2] : null, e: +m[3], t: m[4] } : null }, hit) : null;
}

function popPlayer(c) {
  if (!c._tPop) return nothing;
  return html`
    <div class="scrim" @click=${() => shut(c, { _tPop: null })}>
      <div class="sheet card t-pop" @click=${(ev) => ev.stopPropagation()}>${c._popPlayer(c._tPop)}</div>
    </div>`;
}

// ---------------------------------------------------------------- Home

// A game being played, from `tablet_games`: [{name, entity, bg?, logo?}]. `entity` is a console's
// media_player (PlayStation Network: playing, media_title, entity_picture = the game's art) or a
// "Now playing" sensor whose state is the title (Steam, for the Bazzite PC). `bg` and `logo` are
// image entities for wide art and a transparent logo (Steam's Library hero and Library logo).
const OFF = ["off", "standby", "idle", "unknown", "unavailable", "none", "None", ""];
function game(c) {
  for (const g of c._config.tablet_games || []) {
    const e = c._st(g.entity);
    if (!e || OFF.includes(e.state)) continue;
    const title = e.entity_id.startsWith("media_player.") ? e.attributes.media_title : e.state;
    if (!title) continue;
    const pic = (id) => { const i = id && c._st(id); return i && !OFF.includes(i.state) ? i.attributes.entity_picture : null; };
    return { name: g.name, title, bg: pic(g.bg) || e.attributes.entity_picture || null, logo: pic(g.logo) };
  }
  return null;
}
function shoppingTile(c) {
  const items = c._todo || [];
  return html`
    <div class="card rm-card shop2"><div class="card-title sh2-head">Shopping list
        ${items.length ? html`<span class="rm-count">${items.length}</span>` : nothing}
        ${c._adding ? nothing : html`<button class="sh2-plus" title="Add an item" @click=${() => c._startAdd()}><ha-icon icon="mdi:plus"></ha-icon></button>`}</div>
      ${items.length ? html`<div class="sh2-list">${items.map((i) => c._tEdit === i.uid ? editRow(c, i) : html`
          <div class="sh2-i">
            <button class="box" title="Tick off" @click=${() => c._call("todo", "update_item", { entity_id: c._config.todo, item: i.uid, status: "completed" })}></button>
            <button class="sh2-name" @click=${() => editItem(c, i)}>${i.summary}</button></div>`)}</div>`
        : html`<div class="sh2-empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon>All done</div>`}
      ${c._adding ? html`
        <form class="sh2-form" @submit=${(ev) => c._addItem(ev)}>
          <input id="add-item" placeholder="Add an item" autocomplete="off" enterkeyhint="done"
                 @blur=${(ev) => { if (!ev.target.value.trim()) c._adding = false; }}>
          <button class="add-go" type="submit">Add</button></form>`
        : nothing}
    </div>`;
}

// an item being edited: its text in a box, Save (Enter) and Delete
async function editItem(c, i) {
  redraw(c, { _tEdit: i.uid, _adding: false });
  await c.updateComplete;
  const f = c.shadowRoot.getElementById("edit-item");
  if (f) { f.focus(); f.select(); }
}
function editRow(c, i) {
  const todo = c._config.todo, done = () => redraw(c, { _tEdit: null });
  const save = (ev) => {
    ev.preventDefault();
    const v = c.shadowRoot.getElementById("edit-item").value.trim();
    if (!v) c._call("todo", "remove_item", { entity_id: todo, item: i.uid });
    else if (v !== i.summary) c._call("todo", "update_item", { entity_id: todo, item: i.uid, rename: v });
    done();
  };
  return html`
    <form class="sh2-edit" @submit=${save}>
      <input id="edit-item" .value=${i.summary} autocomplete="off" enterkeyhint="done">
      <button type="submit" class="add-go" title="Save"><ha-icon icon="mdi:check"></ha-icon></button>
      <button type="button" class="sh2-del" title="Delete" @click=${() => { c._call("todo", "remove_item", { entity_id: todo, item: i.uid }); done(); }}>
        <ha-icon icon="mdi:trash-can-outline"></ha-icon></button>
      <button type="button" class="sh2-x" title="Cancel" @click=${done}><ha-icon icon="mdi:close"></ha-icon></button>
    </form>`;
}

// the scenes and scripts from `tablet_quick`, as Rooms-style tiles
function sceneTiles(c) {
  return (c._config.tablet_quick || []).filter((q) => q.entity && /^(scene|script)\./.test(q.entity) && c._st(q.entity))
    .map((q) => x2(c._sceneBtn(q, true)));
}

// the kitchen timer's presets, beside the shopping list. With `ks_timers` (a Kiosk Satellite's
// ESPHome node, e.g. ks_kitchen_display) they start the kiosk's own timers, which show and ring on
// the kiosk; otherwise timer.<clock>_timer, and the full-screen timer (the clock layer in
// overlook-show.js) takes over until it is stopped, so this only ever shows idle.
function startTimer(c, m) {
  const ks = c._config.ks_timers;
  if (ks) return c._call("esphome", `${ks}_vs_start_timer`, { name: "", hours: Math.floor(m / 60), minutes: m % 60, seconds: 0 });
  // the length helper is what the full-screen timer's "of" and Reset use, as the voice timers set it
  c._call("input_number", "set_value", { entity_id: `input_number.${c._config.clock}_timer_length`, value: m * 60 });
  c._call("timer", "start", { entity_id: `timer.${c._config.clock}_timer`,
    duration: `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}:00` });
}

// 1, 5 and 10 min on the top row, 30, 45 min and 1 hour on the second, and a full-width
// "Choose" that opens the slider sheet (timerPick)
function timerCard(c) {
  const id = c._config.clock && `timer.${c._config.clock}_timer`;
  if (!c._config.ks_timers && (!id || !c._st(id))) return nothing;
  return html`
    <div class="card rm-card hm-timer"><div class="card-title">Timer</div>
      <div class="tm-grid">${TIMER_MINUTES.map((m) => html`
        <button class="tm-btn" @click=${() => startTimer(c, m)}><b>${m < 60 ? m : 1}</b><span>${m < 60 ? "min" : "hour"}</span></button>`)}
        <button class="tm-btn tm-own" @click=${() => redraw(c, { _tTimerPick: c._tTimerLast || 20 })}>
          <ha-icon icon="mdi:timer-cog-outline"></ha-icon><b>Choose</b></button></div>
    </div>`;
}

const tmLabel = (m) => m < 60 ? [m, m === 1 ? "minute" : "minutes"]
  : m % 60 ? [`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`, "hours"] : [m / 60, m === 60 ? "hour" : "hours"];

// the custom timer: a slider from 1 minute to 3 hours (1-minute steps to an hour, then 5), −/+ for
// one step, Start. Remembers the last length.
function timerPick(c) {
  const m = c._tTimerPick;
  if (!m) return nothing;
  const step = (v) => v < 60 ? 1 : 5;
  const set = (v) => redraw(c, { _tTimerPick: Math.max(1, Math.min(TIMER_MAX, v)) });
  const close = () => shut(c, { _tTimerPick: null });
  const [n, u] = tmLabel(m);
  return html`
    <div class="scrim" @click=${close}>
      <div class="sheet card tm-pick" @click=${(ev) => ev.stopPropagation()}>
        <div class="card-title">Timer</div>
        <div class="tm-read"><b>${n}</b><span>${u}</span></div>
        <div class="tm-slide">
          <button class="tm-step" aria-label="Less" @click=${() => set(m - step(m - 1))}><ha-icon icon="mdi:minus"></ha-icon></button>
          <input type="range" min="1" max=${TIMER_MAX} step="1" .value=${String(m)}
            style="--p:${((m - 1) / (TIMER_MAX - 1)) * 100}%"
            @input=${(ev) => { const v = +ev.target.value; set(v < 60 ? v : Math.round(v / 5) * 5); }}>
          <button class="tm-step" aria-label="More" @click=${() => set(m + step(m))}><ha-icon icon="mdi:plus"></ha-icon></button>
        </div>
        <div class="tm-ticks"><span>1 min</span><span>1 h</span><span>2 h</span><span>3 h</span></div>
        <div class="tm-acts">
          <button class="tm-cancel" @click=${close}>Cancel</button>
          <button class="tm-go" @click=${() => { startTimer(c, m); shut(c, { _tTimerPick: null, _tTimerLast: m }); }}>
            <ha-icon icon="mdi:play"></ha-icon>Start</button>
        </div>
      </div>
    </div>`;
}

// The Security pill (`status` entry with `security:`): always shown. Its entity is the doors-and-windows
// group; green while everything is shut and inspection mode is off, orange (warn) otherwise, with the
// number open beside the name. Its pop-up is built here: inspection mode while on, the cameras, what is open.
const SECURITY = { cameras: ["camera.kitchen_display", "camera.bedroom_echo"], mode: "input_boolean.inspection_mode" };
export const securityOf = (x) => Object.assign({}, SECURITY, x.security === true ? {} : x.security);
export const secOpen = (c, entity) => (((c._st(entity) || {}).attributes || {}).entity_id || [])
  .filter((id) => (c._st(id) || {}).state === "on");
export const securityPopup = (x) => ({ title: x.name || "Security", icon: x.icon || "mdi:shield-home",
  sections: [{ type: "security", entity: x.entity, security: securityOf(x) }] });
export function secPill(c, x) {
  const n = secOpen(c, x.entity).length, insp = (c._st(securityOf(x).mode) || {}).state === "on";
  return html`<button class="tab st sec ${n || insp ? "warn" : "ok"}" @click=${() => c._open(x.entity)}>
    <ha-icon icon=${x.icon || "mdi:shield-home"}></ha-icon><span>${x.name || "Security"}</span>${n
      ? html`<small>${n} open</small>` : insp ? html`<small>Inspection</small>` : nothing}</button>`;
}
// one camera's live feed (HA's MJPEG proxy), or why there is none
// tap: what tapping the feed does (the Security pop-up opens that camera on its own)
function secCam(c, id, insp, tap) {
  const e = c._st(id);
  const name = e ? e.attributes.friendly_name || id : id;
  const tok = e && e.attributes.access_token;
  const live = tok && !insp && !["unavailable", "unknown"].includes(e.state);
  return html`<div class="sec-cam ${tap ? "tap" : ""}" data-cam=${id} @click=${tap || nothing}>${live
    ? html`<img src=${`/api/camera_proxy_stream/${id}?token=${tok}`} alt=${name}>`
    : html`<div class="sec-off"><ha-icon icon="mdi:cctv-off"></ha-icon>${insp ? "Off for the inspection" : "Camera offline"}</div>`}
    <span class="sec-name">${name}</span></div>`;
}
// "Master Bedroom Left Window Sensor" -> "Bedroom Left Window", "Guest Bedroom Window" -> "Guest Window"
const secName = (c, id) => (((c._st(id) || {}).attributes || {}).friendly_name || id)
  .replace(/ sensor$/i, "").replace(/^master bedroom /i, "Bedroom ").replace(/^guest bedroom /i, "Guest ");
// the pop-up's one section: c is the card, s the section built by securityPopup
export function secSection(c, s) {
  const sec = s.security, insp = (c._st(sec.mode) || {}).state === "on";
  const open = secOpen(c, s.entity);
  const nice = (id) => secName(c, id);
  const cam = (id) => secCam(c, id, insp, (ev) => openCam(c, id, ev.currentTarget));
  // doors and windows first, then inspection mode while it is on, then the cameras side by side
  return html`
    <div class="pop-sub">${open.length ? `Open now (${open.length})` : "Doors & windows"}</div>
    ${open.length ? html`<div class="pop-grid">${open.map((id) => c._popTile({ entity: id, name: nice(id),
      icon: /door/i.test(id) ? "mdi:door-open" : "mdi:window-open-variant" }))}</div>`
      : html`<div class="sec-none"><ha-icon icon="mdi:check-circle-outline"></ha-icon>All shut</div>`}
    ${insp ? html`<div class="pop-grid">${c._popTile({ entity: sec.mode, name: "Inspection mode", icon: "mdi:shield-lock" })}</div>` : nothing}
    <div class="pop-sub">Cameras</div>
    <div class="sec-cams">${sec.cameras.map(cam)}</div>`;
}

// Main's header bubbles, in the room chips' shape: where each of us is, then only when needed the
// washing machine, the lowest battery (while "Battery low" is on) and the other `status` alerts
function homeBubbles(c) {
  const st = c._config.status || [];
  const people = st.filter((x) => x.person).map((x) => {
    const e = c._st(x.entity);
    if (!e) return nothing;
    const home = e.state === "home", where = e.state === "not_home" ? "Away" : e.state;
    return html`<button class="tab st ${home ? "st-home" : "st-away"}" @click=${() => c._open(x.entity)}>
      <ha-icon icon=${home ? "mdi:home-account" : "mdi:account-arrow-right-outline"}></ha-icon>
      <span>${x.name}</span><small>${home ? "Home" : where}</small></button>`;
  });
  // the washer only while it runs or is done, as everywhere else
  const washer = c._washer();
  // batteries only while "Battery low" is on, naming the lowest of the ones the Batteries pop-up lists
  const low = st.find((x) => /battery/.test(x.entity));
  const lowOn = low && (c._st(low.entity) || {}).state === (low.when || "on");
  const bats = lowOn ? (((c._config.popups || {}).battery || {}).sections || []).flatMap((s) => s.items || [])
    .map((t) => ({ name: t.name, v: num(c, t.entity) })).filter((t) => t.v != null).sort((a, b) => a.v - b.v) : [];
  const battery = !lowOn ? nothing : html`<button class="tab st bad" @click=${() => c._open(low.entity)}>
      <ha-icon icon=${low.icon}></ha-icon>${bats.length ? html`<span>${Math.round(bats[0].v)}%</span><small>${bats[0].name}</small>` : html`<span>${low.name}</span>`}</button>`;
  const alerts = st.filter((x) => !x.person && !x.weather && x !== low).map((x) => {
    if (x.security) return secPill(c, x);
    const e = c._st(x.entity);
    if (!e || e.state !== (x.when || "on")) return nothing;
    const tap = x.toggle ? () => c._call("homeassistant", "toggle", { entity_id: x.entity }) : () => c._open(x.entity);
    return html`<button class="tab st ${x.tone || "warn"}" @click=${tap}><ha-icon icon=${x.icon}></ha-icon><span>${x.name}</span></button>`;
  });
  return html`<div class="status hm-bub">${people}${washer}${battery}${alerts}</div>`;
}

// the next week, grouped by day
// what's on over the next week, a heading per day: the kitchen's calendar list and the room screen's agenda
function agendaItems(c) {
  const n = new Date();
  const tom = new Date(n); tom.setDate(n.getDate() + 1);
  // every day gets its weekday and date; today and tomorrow say so first
  const dayName = (d) => { const full = d.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "short" });
    return d.toDateString() === n.toDateString() ? `Today · ${full}` : d.toDateString() === tom.toDateString() ? `Tomorrow · ${full}` : full; };
  const out = [];
  let last = null, k = 0;
  for (const e of (c._events || []).filter((x) => c._d(x.end) > n).slice(0, 9)) {
    const s = c._d(e.start), dn = dayName(s < n ? n : s);
    if (dn !== last) { out.push(html`<div class="cl-day">${dn}</div>`); last = dn; }
    const time = e.start.dateTime ? `${c._ampm(s)} – ${c._ampm(c._d(e.end))}` : "All day";
    out.push(html`<div class="td-ev" style="--c:${e.colour || EV_COLOURS[k++ % EV_COLOURS.length]}"><small>${time}</small><b>${e.summary}</b></div>`);
  }
  return out.length ? out : html`<div class="muted">Nothing in the next week.</div>`;
}

function calendar(c) {
  const n = new Date(), DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const out = agendaItems(c);
  return html`
    <div class="card rm-card hm-cal">
      <div class="td-date"><div class="td-dm">${DAYS[n.getDay()]} <span>${MON[n.getMonth()]}</span></div><div class="td-n">${n.getDate()}</div></div>
      <div class="cl-list">${out}</div>
    </div>`;
}

// Beside the heat pump's name: outside (the weather), and humidity and air from the room's monitor
// (the heat pump's own room, else the first room that has one: the kitchen, same open-plan space).
function hpPills(c, hp) {
  const rooms = realRooms(c), has = (r) => r.sensors && r.sensors.length;
  const room = rooms.find((r) => r.climate === hp && has(r)) || rooms.find(has);
  const by = (dc) => room && (room.sensors.find((s) => ((c._st(s.entity) || {}).attributes || {}).device_class === dc) || {}).entity;
  const out = num(c, c._config.weather, "temperature"), hum = num(c, by("humidity")), pm = num(c, by("pm25"));
  const pill = (icon, label, value) => html`<span class="hp-pill"><ha-icon icon=${icon}></ha-icon>${label ? html`<em>${label}</em>` : nothing}${value}</span>`;
  return html`<div class="hp-pills">
    ${out != null ? pill("mdi:white-balance-sunny", "Outside", `${out.toFixed(1)}°`) : nothing}
    ${hum != null ? pill("mdi:water-outline", "", `${Math.round(hum)}%`) : nothing}
    ${pm != null ? pill("mdi:weather-windy", "Air", AIRC.pm2_5[4](pm)) : nothing}</div>`;
}

// the room's temperature since midnight as a thin line, the setpoint dashed across it. History
// comes once every ten minutes; the live reading ends the line.
function hpTrend(c, hp) {
  const e = c._st(hp);
  if (!e) return nothing;
  const d0 = new Date(); d0.setHours(0, 0, 0, 0);
  const h = c._hpHist;
  if (!c._hpBusy && (!h || h.day !== +d0 || Date.now() - h.at > 600000)) {
    c._hpBusy = true;
    c.hass.callWS({ type: "history/history_during_period", start_time: d0.toISOString(), entity_ids: [hp],
      minimal_response: false, no_attributes: false, significant_changes_only: false })
      .then((r) => {
        const pts = (r[hp] || []).map((x) => [(x.lu || x.lc) * 1000, (x.a || {}).current_temperature])
          .filter(([t, v]) => typeof v === "number" && t >= +d0);
        c._hpHist = { day: +d0, at: Date.now(), pts };
      })
      .catch(() => { c._hpHist = { day: +d0, at: Date.now(), pts: [] }; })
      .finally(() => { c._hpBusy = false; c.requestUpdate(); });
  }
  const now = Date.now(), cur = e.attributes.current_temperature, set = e.attributes.temperature;
  const pts = ((h && h.day === +d0 && h.pts) || []).concat(typeof cur === "number" ? [[now, cur]] : []);
  if (pts.length < 2) return html`<div class="hp-trend"></div>`;
  const vals = pts.map((p) => p[1]).concat(typeof set === "number" ? [set] : []);
  const lo = Math.min(...vals) - 0.4, hi = Math.max(...vals) + 0.4;
  const X = (t) => ((t - +d0) / (now - +d0) * 1000).toFixed(1), Y = (v) => ((hi - v) / (hi - lo) * 100).toFixed(1);
  const line = "M" + pts.map(([t, v]) => `${X(t)},${Y(v)}`).join(" L");
  return html`<div class="hp-trend">
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
      <path class="ar" d="${line} L1000,100 L${X(pts[0][0])},100 Z"></path>
      ${typeof set === "number" ? svg`<line x1="0" x2="1000" y1=${Y(set)} y2=${Y(set)}></line>` : nothing}
      <path class="ln" d=${line}></path></svg>
    <i class="dot" style="top:${Y(pts[pts.length - 1][1])}%"></i></div>`;
}

// Main: the Rooms pieces split down the middle. Calendar, shopping list and timer on the left; the heat
// pump (the phone's tile, as tall as the calendar) and, beside the shopping list and timer, Scenes over
// each room's light group.
function homePage(c) {
  const n = new Date(), h = n.getHours();
  const greet = h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  // one tile per room: its light group, or its only light when it has no group (the guest room)
  const groups = realRooms(c).map((r) => { const one = (r.lights || []).length === 1 ? r.lights[0].entity : null;
    return r.group || one ? { entity: r.group || one, name: r.name, icon: r.icon } : null; }).filter(Boolean);
  const on = groups.filter((l) => (c._st(l.entity) || {}).state === "on").length;
  const hp = c._config.climate;
  return html`
    <div class="m-rooms m-home">
      <div class="rm-chips hm-top"><div class="pg-hi">${greet}</div>${homeBubbles(c)}</div>
      <div class="rm-body">
        <div class="rm-side">${calendar(c)}<div class="hm-pair">${shoppingTile(c)}${timerCard(c)}</div></div>
        <div class="rm-main">
          ${hp && c._st(hp) ? html`<div class="card ph-hp hm-hp">${c._thermostat(hp, { head: hpPills(c, hp), mid: hpTrend(c, hp) })}</div>` : nothing}
          <div class="hm-tiles">
            ${sec("Scenes", nothing, sceneTiles(c), "sm")}
            ${sec("Lights", html`<span class="rm-count">${on} on</span>
                <button class="rm-off" @click=${() => c._call("light", "turn_off", { entity_id: groups.map((l) => l.entity) })}>All off</button>`,
              groups.map((l) => x2(c._lightTile(l))))}</div>
        </div>
      </div>
    </div>
    ${c._config.swipe ? nothing : popPlayer(c)}`;
}

// ---------------------------------------------------------------- Rooms

const x2 = (t) => html`<div class="piece rt"><div class="ph-grid one x2">${t}</div></div>`;
// a titled block of square tiles; "row" keeps them on one line that scrolls sideways
const sec = (title, extra, tiles, kind = "") => tiles.length ? html`
  <div class="rm-sec"><div class="rm-h">${title}${extra}</div><div class="rm-grid ${kind}">${tiles}</div></div>` : nothing;

function roomHeatPump(c, id) {
  const e = c._st(id);
  if (!e) return nothing;
  const a = e.attributes;
  const setT = (d) => c._call("climate", "set_temperature", { entity_id: id,
    temperature: Math.min(a.max_temp || 30, Math.max(a.min_temp || 16, (Number(a.temperature) || 21) + d)) });
  return html`
    <div class="rm-hp"><div><b>Heat pump</b><span>${cap(e.state)} · ${a.current_temperature}° now</span></div>
      <button class="round small" @click=${() => setT(-0.5)}><ha-icon icon="mdi:minus"></ha-icon></button>
      <b class="rm-hp-t">${a.temperature}°</b>
      <button class="round small" @click=${() => setT(0.5)}><ha-icon icon="mdi:plus"></ha-icon></button></div>`;
}

// one squircle "now playing" tile for the room: whichever of its speakers is playing, else the
// first with something queued, else the first
// the Nest Hub "plays" this dashboard while it shows it; that isn't music
const castSelf = (e) => e.attributes.app_name === "Home Assistant Lovelace" || /^Kitchen Show/.test(e.attributes.media_title || "");
const quiet = (e) => castSelf(e) ? { ...e, state: "idle", attributes: { ...e.attributes, media_title: null, entity_picture: null } } : e;

// one squircle "now playing" row: art, title, where it's playing, play/pause
function npRow(c, m, e, opts = {}) {
  const a = e.attributes, pic = a.entity_picture, playing = e.state === "playing";
  // Infuse sends "Show - S5 - E3 - Episode": show the show, with the episode underneath
  const ep = (a.media_title || "").match(/^(.+?)\s+-\s+(?:S\d+\s*\W\s*)?E\d+\s+-\s+(.+)$/);
  const title = ep ? ep[1] : c._title(a), sub = ep ? ep[2] : "";
  const off = ["off", "standby", "unavailable"].includes(e.state);
  return html`
    <div class="rm-np ${playing ? "on" : ""} ${opts.sel ? "sel" : ""}" @click=${opts.pick || null}>
      ${pic ? html`<span class="rm-np-art" style="background-image:url('${pic}')"></span>`
        : html`<span class="rm-np-art ico"><ha-icon icon=${m.icon || "mdi:speaker"}></ha-icon></span>`}
      <span class="rm-np-t"><b>${opts.name ? m.name : title || "Nothing playing"}</b>
        <span>${(opts.name ? [title || (off ? "Off" : "Nothing playing"), sub] : [m.name, sub]).concat(title && !playing ? ["Paused"] : []).filter(Boolean).join(" · ")}</span></span>
      ${opts.name && playing ? bars() : nothing}
      <button class="round small" @click=${(ev) => { ev.stopPropagation(); c._call("media_player", "media_play_pause", { entity_id: m.entity }); }}>
        <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon></button>
    </div>`;
}

// the room's tile: whichever of its speakers is playing, else the first with something queued, else the first
function roomNow(c, media) {
  const ps = media.map((m) => ({ m, e: c._st(m.entity) })).filter((x) => x.e).map((x) => ({ m: x.m, e: quiet(x.e) }));
  const p = ps.find((x) => x.e.state === "playing") || ps.find((x) => c._title(x.e.attributes)) || ps[0];
  return p ? npRow(c, p.m, p.e) : nothing;
}

// the Rooms page's last chip: every door and window as scene-sized squares, then each camera as a
// light-sized square with its live picture; tapping a camera opens it big in a pop-up
function securityRoom(c, x) {
  const cfg = securityOf(x), insp = (c._st(cfg.mode) || {}).state === "on";
  const all = ((c._st(x.entity) || {}).attributes || {}).entity_id || [];
  const open = all.filter((id) => (c._st(id) || {}).state === "on").length;
  const dw = (id) => {
    const on = (c._st(id) || {}).state === "on", door = /door/i.test(id);
    const icon = door ? (on ? "mdi:door-open" : "mdi:door-closed") : (on ? "mdi:window-open-variant" : "mdi:window-closed-variant");
    return x2(html`<button class="card tile sec-dw ${on ? "open" : ""}" @click=${(ev) => c._openDetail({ entity: id, name: secName(c, id), icon }, ev.currentTarget)}>
      <span class="tile-ico"><ha-icon icon=${icon}></ha-icon></span>
      <span class="tile-text"><span class="tile-name">${secName(c, id)}</span><span class="muted">${on ? "Open" : "Shut"}</span></span></button>`);
  };
  const cam = (id) => x2(html`<button class="card tile sec-camtile" @click=${() => openCam(c, id)}>${secCam(c, id, insp)}</button>`);
  return html`
    <div class="rm-body sec-room">
      <div class="rm-main">
        ${sec("Doors & windows", html`<span class="rm-count ${open ? "warn" : ""}">${open ? `${open} open` : "All shut"}</span>`, all.map(dw), "sm")}
        ${sec("Cameras", insp ? html`<span class="rm-count warn">Inspection mode</span>` : nothing, cfg.cameras.map(cam))}
      </div>
    </div>`;
}

// one camera big, in the same pop-up sheet as everything else
// one camera big in its own pop-up; opened from the Security pop-up (from = the tapped tile) the
// sheet morphs into it (c._morph), and closing it goes back there
function openCam(c, id, from) {
  const e = c._st(id);
  c._popBack = c._pop && c._pop !== "__camera" ? c._pop : null;
  c._popReturn = `.sec-cam.tap[data-cam="${id}"]`;
  const show = () => {
    c._config = Object.assign({}, c._config, { popups: Object.assign({}, c._config.popups, {
      __camera: { title: (e && e.attributes.friendly_name) || id, icon: "mdi:cctv", sections: [{ type: "camera", entity: id }] } }) });
    c._pop = "__camera";
  };
  if (from && c._morph) c._morph(from, show, ".sec-cams.one .sec-cam");
  else { show(); c.requestUpdate(); }
}
export const camSection = (c, s) => {
  const insp = (c._st(SECURITY.mode) || {}).state === "on";
  return html`<div class="sec-cams one">${secCam(c, s.entity, insp)}</div>`;
};

// switching rooms slides the new one in from the side of the chip that was tapped (the sheets' curve)
function pickRoom(c, name, order) {
  const cur = c._tRoom || order[0];
  if (name === cur) return;
  const dir = order.indexOf(name) > order.indexOf(cur) ? 1 : -1;
  redraw(c, { _tRoom: name });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  c.updateComplete.then(() => {
    const el = c.renderRoot.querySelector(".m-rooms .rm-body");
    if (el && el.animate) el.animate([{ transform: `translateX(${dir * 56}px)`, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 380, easing: "cubic-bezier(0.32, 0.72, 0, 1)" });
  });
}

function roomsPage(c) {
  const rooms = realRooms(c);
  const secX = (c._config.status || []).find((x) => x.security);
  const order = [...rooms.map((x) => x.name), "__security"];
  const chips = html`<div class="rm-chips">${rooms.map((x) => html`
        <button class="tab ${x.name === c._tRoom || (!c._tRoom && x === rooms[0]) ? "on" : ""}" @click=${() => pickRoom(c, x.name, order)}>
          <ha-icon icon=${x.icon}></ha-icon><span>${x.name}</span></button>`)}${secX ? html`
        <button class="tab ${c._tRoom === "__security" ? "on" : ""}" @click=${() => pickRoom(c, "__security", order)}>
          <ha-icon icon=${secX.icon || "mdi:shield-home"}></ha-icon><span>${secX.name || "Security"}</span></button>` : nothing}</div>`;
  if (secX && c._tRoom === "__security") return html`<div class="m-rooms">${chips}${securityRoom(c, secX)}</div>`;
  const r = rooms.find((x) => x.name === c._tRoom) || rooms[0];
  if (!r) return nothing;
  const lights = (r.group ? [{ entity: r.group, name: `All ${r.name}`, icon: "mdi:lightbulb-group" }] : []).concat(r.lights || []);
  const on = (r.lights || []).filter((l) => (c._st(l.entity) || {}).state === "on").length;
  const air = roomAir(r);
  const row = (t) => html`<div class="piece rw"><div class="ph-grid one">${t}</div></div>`;
  const plugs = [...(r.switches || []).map((s) => row(c._switchTile(s))), ...(r.plants || []).map((p) => row(c._plantTile(p)))];
  return html`
    <div class="m-rooms">
      ${chips}
      <div class="rm-body">
        <div class="rm-main">
          ${sec("Scenes", nothing, (r.scenes || []).map((s) => x2(c._sceneBtn(s, true))), "sm")}
          ${sec("Lights", html`<span class="rm-count">${on} on</span>
              <button class="rm-off" @click=${() => c._call("light", "turn_off", { entity_id: lights.map((l) => l.entity) })}>All off</button>`,
            lights.map((l) => x2(c._lightTile(l))))}
        </div>
        <div class="rm-side">
          ${(r.media || []).length ? roomNow(c, r.media) : nothing}
          ${r.climate || air.length ? html`<div class="card rm-card rm-clim"><div class="card-title">Climate</div>
            ${r.climate ? roomHeatPump(c, r.climate) : nothing}
            <div class="rm-air n${air.length}">${air.map((x) => airTile(c, x))}</div></div>` : nothing}
          ${plugs.length ? html`<div class="card rm-card"><div class="card-title">Plugs & plants</div>
            <div class="rm-plugs">${plugs}</div></div>` : nothing}
        </div>
      </div>
    </div>`;
}

// ---------------------------------------------------------------- Climate

function outside(c) {
  const w = c._st(c._config.weather);
  if (!w) return nothing;
  const a = w.attributes, cond = c._cond(w), f = c._forecast;
  const inside = (attr) => {
    const vals = realRooms(c).flatMap((r) => roomAir(r)).filter((x) => (x.attr || x.entity).includes(attr))
      .map((x) => num(c, x.entity, x.attr)).filter((v) => v != null);
    return vals.length ? `${Math.round(Math.min(...vals))}–${Math.round(Math.max(...vals))}` : "–";
  };
  return html`
    <div class="card out2" @click=${() => c._open(c._config.weather)}>
      <div class="out2-top"><div class="out2-ico">${c._wxIcon(w.state)}</div>
        <div><div class="out2-t">${c._deg(a.temperature)}</div><div class="out2-c">${cond[1]}</div></div></div>
      <div class="out2-chips">
        ${f ? html`<span><ha-icon icon="mdi:arrow-up"></ha-icon>${Math.round(f.temperature)}°</span>
          <span><ha-icon icon="mdi:arrow-down"></ha-icon>${Math.round(f.templow)}°</span>` : nothing}
        ${a.humidity != null ? html`<span><ha-icon icon="mdi:water-percent"></ha-icon>${a.humidity}%</span>` : nothing}
        ${a.wind_speed != null ? html`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${Math.round(a.wind_speed)} km/h</span>` : nothing}
      </div>
      <div class="out2-fc">${(c._daily || []).slice(1, 6).map((d) => html`
        <div><span>${new Date(d.datetime).toLocaleDateString("en-AU", { weekday: "short" })}</span>
          <div class="fc-ico">${c._wxIcon(d.condition)}</div><b>${Math.round(d.temperature)}°</b><small>${Math.round(d.templow)}°</small></div>`)}</div>
      <div class="out2-in"><span>Inside</span><b>${inside("temperature")}°</b><span>Humidity</span><b>${inside("humidity")}%</b></div>
    </div>`;
}

function heatPump(c) {
  const id = c._config.climate, e = id && c._st(id);
  if (!e) return nothing;
  const a = e.attributes;
  const setT = (d) => c._call("climate", "set_temperature", { entity_id: id,
    temperature: Math.min(a.max_temp || 30, Math.max(a.min_temp || 16, (Number(a.temperature) || 21) + d)) });
  const room = (realRooms(c).find((r) => r.climate === id) || {}).name || "";
  const modes = [["heat", "mdi:fire", "Heat"], ["cool", "mdi:snowflake", "Cool"], ["off", "mdi:power", "Off"]];
  return html`
    <div class="card hp2">
      <div class="hp2-top"><div><div class="hp2-lbl">Heat pump</div>
          <div class="hp2-sub">${room ? `${room} · ` : ""}Target <b class="hp2-tgt">${a.temperature}°</b></div></div>
        <span class="hp2-now">${a.current_temperature}°</span></div>
      <div class="hp2-set">
        <button class="sq" @click=${() => setT(-0.5)}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button class="sq" @click=${() => setT(0.5)}><ha-icon icon="mdi:plus"></ha-icon></button></div>
      <div class="hp2-modes">${modes.map(([m, i, n]) => html`
        <button class="chip ${e.state === m ? "on" : ""}" @click=${() => c._call("climate", "set_hvac_mode", { entity_id: id, hvac_mode: m })}>
          <ha-icon icon=${i}></ha-icon>${n}</button>`)}</div>
    </div>`;
}

function climatePage(c) {
  return html`
    <div class="m-cl2">
      <div class="m-col">${outside(c)}${heatPump(c)}</div>
      <div class="rooms2">${realRooms(c).slice(0, 4).map((r) => { const air = roomAir(r);
        return html`<div class="card rc2"><div class="rc2-head"><ha-icon icon=${r.icon}></ha-icon><span>${r.name}</span></div>
          <div class="rc2-grid n${air.length}">${air.map((x) => airTile(c, x))}</div></div>`; })}</div>
    </div>`;
}

// ---------------------------------------------------------------- Media

// what the chosen player is doing: art, title, progress, transport and volume in one card
function nowCard(c, p) {
  const e = c._st(p.entity), a = e.attributes, vid = volEntity(c, p.entity), va = (c._st(vid) || e).attributes;
  const v = p.entity === c._config.tablet_tv ? video(c, a) : null;
  const pic = (v && v.bg) || a.entity_picture, app = a.app_name || a.source || "";
  const mp = (svc) => c._call("media_player", svc, { entity_id: p.entity });
  // Music Assistant can only skip its own queue; anything else on the speaker (Spotify Connect,
  // AirPlay) is skipped through the speaker's own player (`native` in tablet_players)
  const skip = (svc) => c._call("media_player", svc, {
    entity_id: p.native && a.source !== "Music Assistant Queue" && c._st(p.native) ? p.native : p.entity });
  const step = (d) => c._call("media_player", "volume_set", { entity_id: vid,
    volume_level: Math.min(1, Math.max(0, Math.round(((va.volume_level || 0) + d) * 100) / 100)) });
  const dur = a.media_duration || 0;
  let pos = a.media_position || 0;
  if (e.state === "playing" && a.media_position_updated_at) pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
  pos = Math.max(0, dur ? Math.min(dur, pos) : pos);
  const t = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const title = v ? (v.ep ? v.ep.t : v.name) : c._title(a) || (["off", "standby"].includes(e.state) ? "Off" : "Nothing playing");
  const sub = v ? (v.ep ? `${v.name} · ${v.ep.s ? `Season ${v.ep.s}, ` : ""}Episode ${v.ep.e}` : "") : c._artist(a) || "";
  return html`
    <div class="card md-now ${v ? "vid" : ""}">
      <span class="md-art ${pic ? "" : "none"}" style=${pic ? `background-image:url('${pic}')` : ""}>
        ${v && v.logo ? html`<img class="md-logo" src=${v.logo} alt="">` : pic ? nothing : html`<ha-icon icon=${p.icon}></ha-icon>`}</span>
      <div class="md-info">
        <div class="md-tag"><ha-icon icon=${p.icon}></ha-icon>${p.name}${app ? ` · ${app}` : ""}${e.state === "playing" ? html`<span class="md-on">${bars()}Playing</span>` : nothing}</div>
        <div class="md-title">${title}</div>
        ${sub ? html`<div class="md-sub">${sub}</div>` : nothing}
        ${dur ? html`<div class="ctl2-prog"><span>${t(pos)}</span>${wave(pos / dur, e.state === "playing", "ctl2-track")}<span>${t(dur)}</span></div>` : nothing}
        <div class="md-row">
          <div class="pp-ctrl ctl2-mid">
            <button class="round small" @click=${() => skip("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
            <button class="round play" @click=${() => mp("media_play_pause")}><ha-icon icon=${e.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>
            <button class="round small" @click=${() => skip("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button></div>
          ${va.volume_level != null ? html`<div class="ctl2-vol">
            <button class="round small" @click=${() => step(-0.02)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <b>${Math.round(va.volume_level * 100)}%</b>
            <button class="round small" @click=${() => step(0.02)}><ha-icon icon="mdi:plus"></ha-icon></button></div>` : nothing}
        </div>
      </div>
    </div>`;
}

// Media: every speaker is a card. The Apple TV takes the left half (tap it for Plex On Deck); each
// other speaker with something on is a card with play/pause and volume (tap it for its pop-up); the
// idle ones share a card. More cards than fit scroll.
const PLAY_ON = ["playing", "paused"];
function mpos(e) {
  const a = e.attributes, dur = a.media_duration || 0;
  let pos = a.media_position || 0;
  if (e.state === "playing" && a.media_position_updated_at) pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
  return { pos: Math.max(0, dur ? Math.min(dur, pos) : pos), dur };
}
const mmss = (s) => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
function volCtl(c, p, cls = "") {
  const vid = volEntity(c, p.entity), va = ((c._st(vid) || c._st(p.entity)) || {}).attributes || {};
  if (va.volume_level == null) return nothing;
  const step = (d) => c._call("media_player", "volume_set", { entity_id: vid,
    volume_level: Math.min(1, Math.max(0, Math.round((va.volume_level + d) * 100) / 100)) });
  return html`<div class="mb-vol ${cls}">
    <button class="round small" title="Quieter" @click=${() => step(-0.02)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <b>${Math.round(va.volume_level * 100)}%</b>
    <button class="round small" title="Louder" @click=${() => step(0.02)}><ha-icon icon="mdi:plus"></ha-icon></button></div>`;
}
// Music Assistant only skips its own queue; Spotify Connect or AirPlay on the speaker skips through its own player
const skipOn = (c, p, e) => p.native && e.attributes.source !== "Music Assistant Queue" && c._st(p.native) ? p.native : p.entity;
const tvSound = (p, e) => !!p.follows && /tv/i.test(e.attributes.source || e.attributes.media_title || "");
const ppIcon = (e) => e.state === "playing" ? "mdi:pause" : "mdi:play";

function tvCard(c, p) {
  const e = quiet(c._st(p.entity)), a = e.attributes, on = PLAY_ON.includes(e.state);
  const v = video(c, a), pic = (v && v.bg) || a.entity_picture, app = a.app_name || a.source || "";
  const { pos, dur } = mpos(e);
  const title = v ? (v.ep ? v.name : v.name) : c._title(a) || (["off", "standby"].includes(e.state) ? "Off" : "Nothing playing");
  const sub = [app, v && v.ep ? `${v.ep.s ? `S${v.ep.s} ` : ""}E${v.ep.e} · ${v.ep.t}` : c._artist(a)].filter(Boolean).join(" · ");
  const mp = (svc) => c._call("media_player", svc, { entity_id: p.entity });
  return html`
    <div class="mb-tv ${pic ? "" : "none"} ${on ? "" : "idle"}" style=${pic ? `--art:url('${pic}')` : ""}>
      <button class="mb-hit" aria-label="Plex On Deck" @click=${() => openDeck(c)}></button>
      <div class="mb-tv-in">
        <div class="mb-tv-top"><span class="mb-chip"><ha-icon icon=${p.icon}></ha-icon>${p.name}</span>
          ${c._config.plex_deck ? html`<span class="mb-chip soft">Tap for On Deck</span>` : nothing}</div>
        <div class="mb-tv-foot">
          ${sub ? html`<div class="mb-kick">${sub}</div>` : nothing}
          <div class="mb-tv-title">${title}</div>
          ${dur ? html`<div class="ctl2-prog"><span>${mmss(pos)}</span>${wave(pos / dur, e.state === "playing", "ctl2-track")}<span>−${mmss(dur - pos)}</span></div>` : nothing}
          ${on ? html`<div class="mb-row">
            <button class="round" title="Previous" @click=${() => mp("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
            <button class="round play" @click=${() => mp("media_play_pause")}><ha-icon icon=${ppIcon(e)}></ha-icon></button>
            <button class="round" title="Next" @click=${() => mp("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>
            <span class="mb-gap"></span>${volCtl(c, p)}</div>` : nothing}
        </div>
      </div>
    </div>`;
}

function spkCard(c, p) {
  const e = quiet(c._st(p.entity)), a = e.attributes, tv = tvSound(p, e), pic = !tv && a.entity_picture;
  return html`
    <div class="card mb-spk ${e.state === "playing" ? "on" : "paused"}">
      <button class="mb-hit" aria-label=${p.name} @click=${() => tv ? openDeck(c) : openMusic(c, p.entity)}></button>
      <div class="mb-spk-in">
        <div class="mb-spk-top">
          <span class="mb-art" style=${pic ? `background-image:url('${pic}')` : ""}>${pic ? nothing : html`<ha-icon icon=${p.icon}></ha-icon>`}</span>
          <span class="mb-spk-t"><small>${p.name}</small><b>${tv ? "TV sound" : c._title(a)}</b><span>${tv ? "With the Apple TV" : c._artist(a)}</span></span>
        </div>
        <div class="mb-row">
          <button class="round" @click=${() => c._call("media_player", "media_play_pause", { entity_id: p.entity })}><ha-icon icon=${ppIcon(e)}></ha-icon></button>
          <span class="mb-gap"></span>${volCtl(c, p, "sm")}</div>
      </div>
    </div>`;
}

function gameCard(g) {
  return html`<div class="card mb-spk on game"><div class="mb-spk-in"><div class="mb-spk-top">
    <span class="mb-art" style=${g.bg ? `background-image:url('${g.bg}')` : ""}>${g.bg ? nothing : html`<ha-icon icon="mdi:controller"></ha-icon>`}</span>
    <span class="mb-spk-t"><small>${g.name}</small><b>${g.title}</b><span>Gaming</span></span></div></div></div>`;
}

function mediaPage(c) {
  const ps = players(c);
  if (!ps.length) return nothing;
  const tvp = ps.find((p) => p.entity === c._config.tablet_tv);
  const others = ps.filter((p) => p !== tvp);
  const has = (p) => { const e = quiet(c._st(p.entity)); return PLAY_ON.includes(e.state) && (c._title(e.attributes) || tvSound(p, e)); };
  const act = others.filter(has).sort((x, y) => (c._st(y.entity).state === "playing") - (c._st(x.entity).state === "playing"));
  const idle = others.filter((p) => !act.includes(p));
  const g = game(c), n = ps.filter((p) => live(c, p.entity)).length;
  const pauseAll = () => c._call("media_player", "media_pause", { entity_id: ps.filter((p) => c._st(p.entity).state === "playing").map((p) => p.entity) });
  return html`
    <div class="m-rooms m-media mb">
      <div class="rm-chips"><div class="pg-hi">Media${n ? html`<span class="rm-count">${n} playing</span>` : nothing}</div>
        ${n ? html`<button class="rm-off mb-all" @click=${pauseAll}>Pause all</button>` : nothing}</div>
      <div class="mb-grid">
        ${tvp ? tvCard(c, tvp) : nothing}
        ${g ? gameCard(g) : nothing}
        ${act.map((p) => spkCard(c, p))}
        ${idle.length ? html`<div class="mb-idle"><small>Idle</small>
          <div class="mb-idle-l">${idle.map((p) => html`<button class="chip" @click=${() => openMusic(c, p.entity)}><ha-icon icon=${p.icon}></ha-icon>${p.name}</button>`)}</div>
          <span class="mb-gap"></span><span class="mb-hint">Tap a speaker to start a playlist on it</span></div>` : nothing}
      </div>
    </div>`;
}

// a speaker's pop-up: what's on, its controls, what's next, the playlists to start on it, and the
// speakers to play the same on (Music Assistant groups them)
function openMusic(c, id) {
  redraw(c, { _tMusic: id, _tNext: null });
  c.hass.callWS({ type: "execute_script", sequence: [{ action: "music_assistant.get_queue", target: { entity_id: id }, response_variable: "q" }, { stop: "", response_variable: "q" }] })
    .then((r) => { const q = ((r.response || {})[id]) || {}; const it = q.next_item || {}; const m = it.media_item || it;
      if (c._tMusic === id) redraw(c, { _tNext: m.name ? { name: m.name, sub: (m.artists || []).map((x) => x.name).join(", ") || it.name } : null }); })
    .catch(() => {});
}
function musicSheet(c) {
  const id = c._tMusic, p = id && players(c).find((x) => x.entity === id);
  if (!p) return nothing;
  const e = quiet(c._st(id)), a = e.attributes, title = c._title(a), on = PLAY_ON.includes(e.state) && title;
  const { pos, dur } = mpos(e), pic = a.entity_picture;
  const lists = (((c._st(c._config.playlists) || {}).attributes || {}).items) || [];
  const members = a.group_members || [];
  const mates = players(c).filter((x) => x.entity !== id && x.entity !== c._config.tablet_tv && !x.follows);
  const call = (svc, extra = {}) => c._call("media_player", svc, { entity_id: id, ...extra });
  return html`
    <div class="scrim" @click=${() => shut(c, { _tMusic: null })}>
      <div class="sheet card mb-sheet" @click=${(ev) => ev.stopPropagation()}>
        <div class="mb-sh-main">
          <div class="mb-sh-head"><small>${p.name}</small><button class="round small" @click=${() => shut(c, { _tMusic: null })}><ha-icon icon="mdi:close"></ha-icon></button></div>
          ${on ? html`
            <div class="mb-sh-now"><span class="mb-art big" style=${pic ? `background-image:url('${pic}')` : ""}>${pic ? nothing : html`<ha-icon icon=${p.icon}></ha-icon>`}</span>
              <div class="mb-sh-t"><b>${title}</b><span>${[c._artist(a), a.media_album_name].filter(Boolean).join(" · ")}</span>
                ${dur ? html`<div class="ctl2-prog"><span>${mmss(pos)}</span>${wave(pos / dur, e.state === "playing", "ctl2-track")}<span>${mmss(dur)}</span></div>` : nothing}</div></div>
            <div class="mb-row">
              <button class="round" @click=${() => c._call("media_player", "media_previous_track", { entity_id: skipOn(c, p, e) })}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
              <button class="round play" @click=${() => call("media_play_pause")}><ha-icon icon=${ppIcon(e)}></ha-icon></button>
              <button class="round" @click=${() => c._call("media_player", "media_next_track", { entity_id: skipOn(c, p, e) })}><ha-icon icon="mdi:skip-next"></ha-icon></button>
              <span class="mb-gap"></span>${volCtl(c, p)}</div>
            ${c._tNext ? html`<div class="mb-next"><small>Up next</small><b>${c._tNext.name}</b><span>${c._tNext.sub}</span></div>` : nothing}`
          : html`<div class="mb-sh-empty"><b>Nothing playing on ${p.name}</b><span>Pick a playlist to start it here.</span></div>`}
        </div>
        <div class="mb-sh-side">
          <small>Play here</small>
          <div class="mb-pl">${lists.map((l) => html`
            <button class="mb-pl-i" @click=${() => { c._call("music_assistant", "play_media", { entity_id: id, media_id: l.uri, media_type: "playlist", enqueue: "replace" }); }}>
              <span class="mb-art sm" style=${l.image ? `background-image:url('${c._u(l.image)}')` : ""}></span><span>${l.name}</span><ha-icon icon="mdi:play"></ha-icon></button>`)}</div>
          ${on ? html`<small>Play the same on</small>
            <div class="mb-grp">${mates.map((x) => { const inn = members.includes(x.entity);
              return html`<button class="chip ${inn ? "on" : ""}" @click=${() => inn ? c._call("media_player", "unjoin", { entity_id: x.entity })
                : call("join", { group_members: [x.entity] })}>${x.name}</button>`; })}</div>` : nothing}
        </div>
      </div>
    </div>`;
}

// Plex On Deck and Recently Added (sensor `plex_deck`, tools/ha/plex_ondeck.py). A tap resumes it on the
// Apple TV through the Plex integration's client for it, which only exists while Plex is open there;
// otherwise the tap opens Plex on the Apple TV and says to tap again.
function openDeck(c) {
  if (!c._config.plex_deck) return;
  redraw(c, { _tDeck: true, _tDeckMsg: "" });
  c._call("homeassistant", "update_entity", { entity_id: c._config.plex_deck });
}
function plexClient(c) {
  const ok = (id) => { const e = c._st(id); return e && !["unavailable", "unknown"].includes(e.state); };
  if (c._config.plex_client && ok(c._config.plex_client)) return c._config.plex_client;
  return Object.keys(c.hass.states).find((id) => id.startsWith("media_player.plex_") && ok(id)
    && /apple tv|living/i.test(c.hass.states[id].attributes.friendly_name || id));
}
function deckSheet(c) {
  if (!c._tDeck) return nothing;
  const a = ((c._st(c._config.plex_deck) || {}).attributes) || {};
  const play = (x) => {
    const cl = plexClient(c);
    if (cl) {
      c._call("media_player", "play_media", { entity_id: cl, media_content_type: "video", media_content_id: `plex://${a.server}/${x.key}?resume=1` });
      shut(c, { _tDeck: null });
    } else {
      c._call("media_player", "select_source", { entity_id: c._config.tablet_tv, source: "Plex" });
      redraw(c, { _tDeckMsg: `Opening Plex on the Apple TV. Tap ${x.show} again once it's open.` });
    }
  };
  const left = (x) => x.pct ? `${x.ep} · ${mmss(x.left).replace(/:\d\d$/, "")} left` : x.ep;
  return html`
    <div class="scrim" @click=${() => shut(c, { _tDeck: null })}>
      <div class="sheet card mb-deck" @click=${(ev) => ev.stopPropagation()}>
        <div class="mb-sh-head"><b>On Deck</b><span class="mb-plex">Plex</span><span class="mb-hint">${c._tDeckMsg || "Tap to resume on the Apple TV"}</span>
          <span class="mb-gap"></span><button class="round small" @click=${() => shut(c, { _tDeck: null })}><ha-icon icon="mdi:close"></ha-icon></button></div>
        <div class="mb-posters">${(a.deck || []).map((x) => html`
          <button class="mb-poster" @click=${() => play(x)}>
            <span class="mb-pimg" style=${x.poster ? `background-image:url('${x.poster}')` : ""}>${x.pct ? html`<i style="--p:${x.pct}%"></i>` : nothing}</span>
            <b>${x.show}</b><span>${left(x)}</span></button>`)}</div>
        ${(a.recent || []).length ? html`<small>Recently added</small>
          <div class="mb-recent">${a.recent.map((x) => html`
            <button class="mb-rec" @click=${() => play(x)}><span class="mb-pimg sm" style=${x.poster ? `background-image:url('${x.poster}')` : ""}></span>
              <span class="mb-rec-t"><b>${x.show}</b><span>${x.ep}</span></span></button>`)}</div>` : nothing}
      </div>
    </div>`;
}

// ---------------------------------------------------------------- one room's screen (the bedroom Echo)

// `room: "Bedroom"` turns the strip into that room's own screen: Climate | Main | Media, built from
// the same pieces as the kitchen's pages. Main is the date (tap for what's on) beside the room's
// lights and `room_scenes`; Climate is the room's readings, its switches and the heat pump; Media is
// `room_player` with the playlists. The heat pump tile opens the kitchen's heat pump card as a sheet.
const myRoom = (c) => (c._config.rooms || []).find((r) => r.name === c._config.room) || {};

function hpTile(c) {
  const id = c._config.climate, e = id && c._st(id);
  if (!e) return nothing;
  const a = e.attributes, on = !["off", "unavailable"].includes(e.state);
  return html`
    <button class="card tile ${on ? "on" : ""}" @click=${() => redraw(c, { _tHp: true })}>
      <span class="tile-ico"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>
      <span class="tile-text"><span class="tile-name">Heat pump</span>
        <span class="muted">${cap(e.state === "heat_cool" ? "auto" : e.state)}${a.temperature != null ? ` · ${a.temperature}°` : ""}</span></span>
    </button>`;
}

// a room scene entry: a light, a switch, the heat pump ("climate"), or a script/scene/input_boolean
function roomTile(c, x) {
  const d = x.entity.split(".")[0];
  if (d === "climate") return hpTile(c);
  if (d === "light") return c._lightTile(x);
  if (d === "switch") return c._switchTile(x);
  return c._sceneBtn(x, true);
}

function bedMain(c) {
  const r = myRoom(c), n = new Date(), h = n.getHours();
  const greet = h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const lights = (r.group ? [{ entity: r.group, name: `All ${r.name}`, icon: "mdi:lightbulb-group" }] : []).concat(r.lights || []);
  const on = (r.lights || []).filter((l) => (c._st(l.entity) || {}).state === "on").length;
  const scenes = (c._config.room_scenes || []).filter((x) => c._st(x.entity));
  return html`
    <div class="m-rooms m-bed m-bmain">
      <div class="rm-chips"><div class="pg-hi">${greet}</div></div>
      <div class="rm-body">
        <button class="card rm-card bd-date" @click=${() => redraw(c, { _tAgenda: true })}>
          <span class="td-dm">${DAYS[n.getDay()]} <span>${MON[n.getMonth()]}</span></span><span class="td-n">${n.getDate()}</span></button>
        <div class="rm-main">
          ${sec("Lights", html`<span class="rm-count">${on} on</span>`, lights.map((l) => x2(c._lightTile(l))))}
          ${sec("Scenes", nothing, scenes.map((x) => x2(roomTile(c, x))))}
        </div>
      </div>
    </div>`;
}

function bedClimate(c) {
  const r = myRoom(c), air = roomAir(r);
  const row = (t) => html`<div class="piece rw"><div class="ph-grid one">${t}</div></div>`;
  const rows = [...(r.switches || []).map((s) => row(c._switchTile(s))), row(hpTile(c))];
  return html`
    <div class="m-rooms m-bed m-bclim">
      <div class="rm-chips"><div class="pg-hi">Climate</div></div>
      <div class="rm-body">
        <div class="rm-main">
          <div class="card rm-card rm-clim"><div class="rm-air n${air.length}">${air.map((x) => airTile(c, x))}</div></div>
          <div class="bd-rows">${rows}</div>
        </div>
      </div>
    </div>`;
}

function bedMedia(c) {
  const id = c._config.room_player, p = players(c).find((x) => x.entity === id) || players(c)[0];
  const pl = c._playlists();
  return html`
    <div class="m-rooms m-bed m-bmedia">
      <div class="rm-chips"><div class="pg-hi">${c._config.room} media</div></div>
      <div class="rm-body">
        <div class="rm-main">${p ? nowCard(c, p) : nothing}</div>
        <div class="rm-side">${pl === nothing ? nothing : html`<div class="rm-sec md-pl">${pl}</div>`}</div>
      </div>
    </div>`;
}

// the room screen's two sheets: the heat pump card, and what's on (the kitchen calendar's list)
function bedSheets(c) {
  if (!c._config.room) return nothing;
  const hp = c._config.climate;
  return html`
    ${c._tHp && c._st(hp) ? html`
      <div class="scrim" @click=${() => shut(c, { _tHp: null })}>
        <div class="sheet card bd-hp" @click=${(ev) => { ev.stopPropagation();
          // the reading's chevron opens fan speed and swing in place of this
          if (ev.target.closest && ev.target.closest(".hp-now.linked")) Object.assign(c, { _tHp: null }); }}>
          <div class="card ph-hp hm-hp">${c._thermostat(hp)}</div></div>
      </div>` : nothing}
    ${c._tAgenda ? html`
      <div class="scrim" @click=${() => shut(c, { _tAgenda: null })}>
        <div class="sheet card bd-agenda" @click=${(ev) => ev.stopPropagation()}>
          <div class="card-title">What's on<button class="round small" aria-label="Close" @click=${() => shut(c, { _tAgenda: null })}>
            <ha-icon icon="mdi:close"></ha-icon></button></div>
          <div class="cl-list">${agendaItems(c)}</div>
        </div>
      </div>` : nothing}`;
}

// ---------------------------------------------------------------- Recipes

// Norish imports some methods as "**Heading:** the same text again"; keep just the text
const cleanStep = (s) => {
  const m = String(s).match(/^\*\*(.+?):?\*\*\s*(.*)$/s);
  if (!m) return s;
  const head = m[1].replace(/[:.]+$/, "").trim(), rest = m[2].trim();
  return rest.toLowerCase().startsWith(head.toLowerCase()) ? rest : `${head}. ${rest}`;
};

function recipeSheet(c) {
  const d = c._recipe, L = c._lib, id = d.id, plan = c._tPlan || {}, r = L.recipes[id] || {};
  const meta = [];
  if (d.total || d.prep || d.cook) meta.push(`${d.total || (d.prep || 0) + (d.cook || 0)} min`);
  if (d.servings) meta.push(`Serves ${d.servings}`);
  const today = ymd(new Date());
  const planned = Object.keys(plan).filter((k) => plan[k] === id && k >= today).sort();
  const t0 = new Date(); t0.setHours(12, 0, 0, 0);
  const days = [];
  for (let i = 0; i < 14; i++) { const x = new Date(t0); x.setDate(t0.getDate() + i); days.push(x); }
  const sunday = (7 - t0.getDay()) % 7;   // the rest of this week, Mon-Sun like the planner row
  const row = (x, i) => { const k = ymd(x), cur = plan[k] && L.recipes[plan[k]], mine = plan[k] === id;
    return html`<button class="sheet-row ${mine ? "on" : ""}" @click=${() => { setDinner(c, k, mine ? null : id); shut(c, { _tAddDay: false }); }}>
      <ha-icon icon=${mine ? "mdi:check-circle" : cur ? "mdi:swap-horizontal" : "mdi:plus-circle-outline"}></ha-icon>
      <div class="sheet-text"><div class="sheet-name">${i === 0 ? "Tonight" : i === 1 ? "Tomorrow" : x.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "short" })}</div>
        <div class="muted">${mine ? "Planned · tap to remove" : cur ? `Replaces ${cur.n}` : "Nothing planned"}</div></div></button>`; };
  return html`
    <div class="recipe">
      <div class="recipe-side">
        <button class="back" @click=${() => redraw(c, { _recipe: null, _tAddDay: false })}><ha-icon icon="mdi:close"></ha-icon></button>
        <button class="heart plan-btn ${planned.length ? "on" : ""}" title="Add to a day" @click=${() => redraw(c, { _tAddDay: true })}>
          <ha-icon icon=${planned.length ? "mdi:calendar-check" : "mdi:plus"}></ha-icon></button>
        <button class="heart ${c._isFav(id) ? "on" : ""}" title="Favourite" @click=${() => c._toggleFav(id)}>
          <ha-icon icon=${c._isFav(id) ? "mdi:heart" : "mdi:heart-outline"}></ha-icon></button>
        <div class="recipe-photo" style=${r.img ? `background-image:url('${c._img(id)}')` : ""}></div>
        <h2>${d.name || r.n}</h2>
        ${meta.length || planned.length ? html`<div class="muted">${[...meta, ...planned.map((k) => `Planned ${new Date(`${k}T12:00`).toLocaleDateString("en-AU", { weekday: "short" })}`)].join(" · ")}</div>` : nothing}
        ${d.ingredients ? html`<div class="card-title">Ingredients</div><ul class="ings">${d.ingredients.map((i) => html`<li>${i}</li>`)}</ul>` : nothing}
      </div>
      <div class="recipe-main">
        ${d.loading ? html`<div class="muted">Loading…</div>` : d.error ? html`<div class="muted">Couldn't load this recipe.</div>` : html`
          <div class="card-title">Method</div><ol class="steps">${d.steps.map((s) => html`<li><span>${cleanStep(s)}</span></li>`)}</ol>`}
      </div>
    </div>
    ${c._tAddDay ? html`
      <div class="scrim" @click=${() => shut(c, { _tAddDay: false })}>
        <div class="sheet card addday" @click=${(ev) => ev.stopPropagation()}>
          <div class="card-title">Add to dinner</div>
          <div class="addday-body"><div class="pk-h">This week</div>${days.slice(0, sunday + 1).map((x, i) => row(x, i))}
            <div class="pk-h">Next week</div>${days.slice(sunday + 1, sunday + 8).map((x, i) => row(x, i + sunday + 1))}</div>
        </div>
      </div>` : nothing}`;
}

// choose a day's dinner: favourites first, then everything A-Z, with a search
function dayPicker(c, L) {
  const k = c._tDay, d = new Date(`${k}T12:00`), q = (c._tQ || "").toLowerCase(), plan = c._tPlan || {};
  const close = () => shut(c, { _tDay: null, _tQ: "" });
  const choose = (id) => { setDinner(c, k, id); close(); };
  const all = Object.keys(L.recipes).filter((id) => !L.favorites.includes(id)).sort((a, b) => L.recipes[a].n.localeCompare(L.recipes[b].n));
  const card = (id) => { const r = L.recipes[id];
    return r && (!q || r.n.toLowerCase().includes(q)) ? html`<button class="pk-card ${plan[k] === id ? "on" : ""}" @click=${() => choose(id)}>
      <span class="pk-img" style="background-image:url('${c._img(id)}')"></span><b>${r.n}</b><small>${r.t ? `${r.t} min` : ""}</small></button>` : nothing; };
  return html`
    <div class="scrim" @click=${close}>
      <div class="sheet card pk" @click=${(ev) => ev.stopPropagation()}>
        <div class="pk-head"><div class="card-title">Dinner · ${d.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" })}</div>
          <input class="pk-q" placeholder="Search recipes" .value=${c._tQ || ""} @input=${(ev) => redraw(c, { _tQ: ev.target.value })}>
          ${plan[k] ? html`<button class="pk-clear" @click=${() => { setDinner(c, k, null); close(); }}>Clear</button>` : nothing}</div>
        <div class="pk-body">${q ? nothing : html`<div class="pk-h">Favourites</div>`}<div class="pk-grid">${L.favorites.map(card)}</div>
          ${q ? nothing : html`<div class="pk-h">All recipes</div>`}<div class="pk-grid">${all.map(card)}</div></div>
      </div>
    </div>`;
}

function recipesPage(c) {
  c._loadLib();
  const L = c._lib;
  if (!L) return html`<div class="soon card"><div class="muted">Loading recipes…</div></div>`;
  if (L.error) return html`<div class="soon card"><ha-icon icon="mdi:cloud-off-outline"></ha-icon><div class="muted">Recipes haven't synced to Home Assistant yet.</div></div>`;
  if (c._recipe) return recipeSheet(c);
  const book = c._book && L.cookbooks.find((b) => b.id === c._book);
  if (book) {
    return html`<div class="m-rec"><div class="lib-head">
        <button class="back" @click=${() => { c._book = null; }}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h1>${book.title}</h1><span class="muted">${book.members.length} recipes</span></div>
      <div class="book-grid">${book.members.map((id) => c._recipeCard(id))}</div></div>`;
  }
  const plan = c._tPlan || {}, t0 = new Date(), today = ymd(t0);
  const mon = new Date(t0); mon.setDate(t0.getDate() - ((t0.getDay() + 6) % 7));
  const days = [];
  for (let i = 0; i < 7; i++) { const d = new Date(mon); d.setDate(mon.getDate() + i); days.push(d); }
  const day = (d) => { const k = ymd(d), id = plan[k], r = id && L.recipes[id], isT = k === today;
    return html`<button class="mp-day ${isT ? "today" : ""} ${c._tDay === k ? "sel" : ""} ${k < today ? "past" : ""}" @click=${() => redraw(c, { _tDay: k })}>
      <span class="mp-d">${isT ? "Tonight" : d.toLocaleDateString("en-AU", { weekday: "short" })}<small>${d.getDate()}</small></span>
      ${r ? html`<span class="mp-img" style="background-image:url('${c._img(id)}')"></span><span class="mp-n">${r.n}</span><span class="mp-m">Dinner${r.t ? ` · ${r.t} min` : ""}</span>`
        : html`<span class="mp-empty"><ha-icon icon="mdi:plus"></ha-icon><span>${isT ? "Pick dinner" : "Nothing planned"}</span></span>`}
    </button>`; };
  const tab = c._tShelf || "fav";
  const tabs = [["fav", "Favourites", "mdi:heart-outline", L.favorites.length], ["new", "Recently added", "mdi:clock-outline", L.recent.length],
                ["books", "Cookbooks", "mdi:book-open-variant", L.cookbooks.length]];
  const items = tab === "books" ? L.cookbooks.map((b) => c._bookCard(b)) : (tab === "new" ? L.recent : L.favorites).map((id) => c._recipeCard(id));
  const setTab = (id) => { redraw(c, { _tShelf: id }); const row = c.shadowRoot.querySelector(".rec-tabs .shelf-row"); if (row) row.scrollLeft = 0; };
  return html`
    <div class="m-rec">
      <div class="lib-head"><h1>Recipes</h1></div>
      <section class="shelf"><div class="card-title">This week's dinners <span class="muted mp-src">synced with Norish</span></div>
        <div class="mp-row">${days.map(day)}</div></section>
      <section class="shelf rec-tabs">
        <div class="rt-chips">${tabs.map(([id, name, icon, n]) => html`
          <button class="tab ${tab === id ? "on" : ""}" @click=${() => setTab(id)}><ha-icon icon=${icon}></ha-icon><span>${name}</span><small>${n}</small></button>`)}</div>
        <div class="shelf-row">${items}</div>
      </section>
      ${c._tDay && !c._config.swipe ? dayPicker(c, L) : nothing}
    </div>`;
}

// ---------------------------------------------------------------- entry

export function tabletPage(c, page = c._page) {
  ensureFeeds(c);
  if (c._config.room) return page === "climate" ? bedClimate(c) : page === "media" ? bedMedia(c) : bedMain(c);
  switch (page) {
    case "rooms": return roomsPage(c);
    case "climate": return climatePage(c);
    case "media": return mediaPage(c);
    case "recipes": return recipesPage(c);
    default: return homePage(c);
  }
}

// With `swipe`, every page is drawn side by side on a sliding strip, and a sheet drawn inside one
// would slide with it and cover the whole strip. So the pages leave their sheets out and the card
// draws them here, once, over the screen.
export function tabletSheets(c) {
  return html`${popPlayer(c)}${timerPick(c)}${bedSheets(c)}${musicSheet(c)}${deckSheet(c)}${c._tDay && c._lib && !c._lib.error ? dayPicker(c, c._lib) : nothing}`;
}

// everything under .tablet, so the other screens built from this card are untouched
export const TABLET_CSS = css`
  /* main: built from the rooms pieces below */
  .tablet .m-col { display:flex; flex-direction:column; gap:18px; min-height:0; min-width:0; }
  .tablet .pg-hi { display:flex; align-items:baseline; gap:12px; font-family:var(--display); font-weight:700; font-size:30px; letter-spacing:-0.02em; height:46px; }
  .tablet .pg-hi > span:not(.rm-count) { font-family:inherit; font-size:17px; font-weight:600; color:var(--muted); letter-spacing:0; }
  .tablet .pg-hi .rm-count { font-family:var(--font, inherit); align-self:center; letter-spacing:0; }
  .tablet .rm-grid.row { grid-template-columns:none; grid-auto-flow:column; grid-auto-columns:calc((100% - 48px) / 5); overflow-x:auto; scrollbar-width:none;
    overscroll-behavior-x:contain; scroll-snap-type:x mandatory; scroll-padding:0 8px; padding:12px 8px 36px; margin:-12px -8px -36px; }
  .tablet .rm-grid.row::-webkit-scrollbar { display:none; } .tablet .rm-grid.row > .rt { scroll-snap-align:start; }
  .tablet .rm-card.shop2 { flex:0 1 auto; min-height:150px; max-height:360px; overflow:hidden; gap:6px; }
  .tablet .sh2-list { flex:1; min-height:0; overflow-y:auto; scrollbar-width:none; display:flex; flex-direction:column; }
  /* a soft fade at the bottom while items are hidden below; none when the list fits or is scrolled to the end
     (a scroll timeline is inactive when nothing overflows, so the animation doesn't apply) */
  .tablet .sh2-list { animation:sh2-fade linear both; animation-timeline:scroll(self); }
  @keyframes sh2-fade { 0%, 96% { -webkit-mask-image:linear-gradient(#000 calc(100% - 44px), transparent); mask-image:linear-gradient(#000 calc(100% - 44px), transparent); }
    100% { -webkit-mask-image:none; mask-image:none; } }
  .tablet .sh2-i { display:flex; align-items:center; gap:4px; font-size:17px; }
  .tablet .sh2-i .box { width:22px; height:22px; border-radius:7px; border:2px solid var(--muted); background:none; flex:none; padding:0; margin:3px 8px 3px 0; }
  .tablet .sh2-name { flex:1; min-width:0; border:0; background:none; font:inherit; color:var(--ink); text-align:left; padding:2px 0; line-height:1.25;
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .sh2-edit { display:flex; gap:6px; padding:3px 0; }
  .tablet .sh2-edit input { flex:1; min-width:0; height:40px; border-radius:12px; border:2px solid var(--accent); background:var(--inset); color:var(--ink); font:inherit; padding:0 10px; }
  .tablet .sh2-edit button { border:0; border-radius:12px; width:40px; height:40px; display:grid; place-items:center; flex:none; padding:0; }
  .tablet .sh2-edit .add-go { color:#fff; background:var(--accent); } .tablet .sh2-del { color:#e5484d; background:var(--inset); }
  .tablet .sh2-x { color:var(--muted); background:var(--inset); }
  .tablet .sh2-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:var(--muted); font-weight:700; }
  .tablet .sh2-empty ha-icon { --mdc-icon-size:34px; color:#3f8f63; }
  .tablet .sh2-head { display:flex; align-items:center; gap:8px; }
  .tablet .sh2-plus { margin-left:auto; border:0; padding:0; width:36px; height:36px; border-radius:50%; display:grid; place-items:center; flex:none;
    color:var(--accent); background:var(--inset); --mdc-icon-size:22px; }
  .tablet .sh2-form { display:flex; gap:8px; flex:none; }
  .tablet .sh2-form input { flex:1; min-width:0; height:40px; border-radius:12px; border:0; background:var(--inset); color:var(--ink); font:inherit; padding:0 12px; }
  .tablet .sh2-form .add-go { border:0; border-radius:12px; padding:0 14px; font:inherit; font-weight:700; color:#fff; background:var(--accent); }
  .tablet .hm-top { align-items:center; gap:18px; margin-right:250px; min-width:0; }
  .tablet .hm-top .pg-hi { flex:none; }
  .tablet .hm-bub { flex:1; min-width:0; padding:8px 8px 14px; margin:-8px -8px -14px; }
  .tablet .hm-bub .tab small { font-weight:600; font-size:13px; color:var(--muted); }
  .tablet .hm-bub .wm { margin:0; height:46px; box-sizing:border-box; flex:none; }
  .tablet .rm-card.hm-cal { flex:1 1 0; min-height:150px; overflow:hidden; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:18px; align-items:stretch; }
  .tablet .td-date { align-self:center; text-align:center; }
  .tablet .td-dm { font-weight:800; font-size:32px; letter-spacing:0.04em; }
  .tablet .td-n { font-family:var(--display); font-weight:800; font-size:150px; line-height:0.95; letter-spacing:-0.04em; color:var(--accent); }
  .tablet .hm-cal .cl-list { padding:4px 0 24px; -webkit-mask-image:linear-gradient(to bottom, #000 calc(100% - 40px), transparent); mask-image:linear-gradient(to bottom, #000 calc(100% - 40px), transparent); }
  .tablet .m-home .rm-body { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
  .tablet .m-home .rm-grid { grid-template-columns:repeat(4, minmax(0,1fr)); }
  /* scene tiles, a size down from the lights: the same ~113px squares on Main and Rooms */
  .tablet .rm-grid.sm { grid-template-columns:repeat(7, minmax(0,1fr)); gap:10px; }
  .tablet .rm-body.sec-room { grid-template-columns:minmax(0,1fr); }
  .tablet .sec-dw.open { background:color-mix(in srgb, var(--warm) 18%, var(--card)); }
  .tablet .sec-dw.open .tile-ico { color:color-mix(in srgb, var(--warm) 80%, var(--ink)); }
  .tablet .rm-count.warn { background:color-mix(in srgb, var(--warm) 18%, var(--card)); color:color-mix(in srgb, var(--warm) 75%, var(--ink)); }
  .tablet .sec-camtile { padding:0; overflow:hidden; position:relative; }
  .tablet .sec-camtile .sec-cam { position:absolute; inset:0; aspect-ratio:auto; border-radius:0; }
  .tablet .sec-camtile .sec-cam img { object-fit:cover; }
  .tablet .m-home .rm-grid.sm { grid-template-columns:repeat(5, minmax(0,1fr)); }
  .tablet .rm-grid.sm .tile .tile-name { font-size:14px; line-height:1.2; white-space:normal; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
  .tablet .rm-grid.sm .tile .muted { display:none; }
  .tablet .hm-hp { flex:none; padding:18px 20px; }
  .tablet .hm-hp .thermo { gap:14px 12px; }
  .tablet .hm-hp .pill-head { display:block; grid-area:head; } .tablet .hm-hp .thermo { grid-template-areas:"head head" "now target" "modes modes"; }
  .tablet .hm-hp .pill-name { font-weight:700; font-size:17px; }
  .tablet .hm-hp .hp-temp { font-size:52px; } .tablet .hm-hp .hp-mode { font-size:17px; }
  .tablet .hm-hp .hp-step { width:56px; height:56px; border-radius:18px; } .tablet .hm-hp .hp-set { font-size:28px; min-width:72px; }
  .tablet .hm-hp .modes { height:56px; } .tablet .hm-hp .mode { font-size:15px; border-radius:16px; }
  .tablet .cl-list { display:flex; flex-direction:column; gap:8px; min-height:0; min-width:0; overflow-y:auto; scrollbar-width:none; }
  .tablet .cl-day { font-size:13px; font-weight:800; color:var(--muted); text-transform:uppercase; letter-spacing:0.06em; margin-top:4px; }
  .tablet .td-ev { border-left:4px solid var(--c); padding-left:12px; min-width:0; }
  .tablet .td-ev small { display:block; font-size:12px; color:var(--c); font-weight:700; }
  .tablet .td-ev b { display:block; font-size:16px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .sheet.t-pop { width:min(560px, 90vw); }
  .tablet .hm-pair { flex:none; height:350px; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:14px; }
  .tablet .hm-pair > .rm-card { min-height:0; max-height:none; }
  .tablet .m-home .rm-main > .hm-hp { flex:1 1 0; min-height:0; display:flex; flex-direction:column; }
  /* head, then the reading and setpoint centred in what's left, then the day's line over the modes */
  .tablet .m-home .rm-main > .hm-hp .thermo { flex:1; grid-template-rows:auto 1fr auto auto; gap:12px;
    grid-template-areas:"head head" "now target" "trend trend" "modes modes"; }
  .tablet .m-home .hm-hp .hp-now, .tablet .m-home .hm-hp .hp-target { align-self:center; margin-top:0; }
  .tablet .hm-hp .pill-head { display:flex; align-items:center; gap:8px; }
  .tablet .hm-hp .pill-head .pill-name { flex:1; }
  .tablet .hp-pills { display:flex; gap:6px; }
  .tablet .hp-pill { display:flex; align-items:center; gap:6px; height:32px; padding:0 12px; border-radius:999px; background:var(--inset);
    font-size:14px; font-weight:600; white-space:nowrap; --mdc-icon-size:17px; }
  .tablet .hp-pill em { font-style:normal; font-weight:500; color:var(--muted); }
  .tablet .hp-pill:nth-child(1) ha-icon { color:#e0862f; } .tablet .hp-pill:nth-child(2) ha-icon { color:#3f86f2; }
  .tablet .hp-pill:nth-child(3) ha-icon { color:#3f8f63; }
  .tablet .hp-trend { grid-area:trend; position:relative; height:38px; }
  .tablet .hp-trend svg { display:block; width:100%; height:100%; overflow:visible; }
  .tablet .hp-trend .ar { fill:var(--accent); opacity:0.09; }
  .tablet .hp-trend .ln { fill:none; stroke:var(--accent); stroke-width:2.5; stroke-linejoin:round; stroke-linecap:round; vector-effect:non-scaling-stroke; }
  .tablet .hp-trend line { stroke:var(--muted); stroke-width:1.5; stroke-dasharray:4 5; opacity:0.7; vector-effect:non-scaling-stroke; }
  .tablet .hp-trend .dot { position:absolute; right:-6px; width:9px; height:9px; border-radius:50%; background:var(--accent);
    border:2px solid #fff; transform:translateY(-50%); }
  .tablet .hm-tiles { flex:none; height:350px; display:flex; flex-direction:column; justify-content:space-between; }
  .tablet .hm-timer { overflow:hidden; }
  .tablet .tm-grid { flex:1; display:grid; grid-template-columns:repeat(3, 1fr); grid-auto-rows:1fr; gap:8px; min-height:0; }
  .tablet .tm-grid > .tm-own { grid-column:1 / -1; flex-direction:row; gap:10px; }
  .tablet .hm-timer .tm-own b { font-size:18px; } .tablet .tm-own ha-icon { --mdc-icon-size:24px; color:var(--accent); }
  .tablet .sheet.tm-pick { width:min(560px, 90vw); gap:14px; padding:24px 26px; }
  .tablet .tm-read { display:flex; align-items:baseline; justify-content:center; gap:12px; }
  .tablet .tm-read b { font-family:var(--display); font-size:84px; font-weight:800; line-height:1; letter-spacing:-0.03em; font-variant-numeric:tabular-nums; }
  .tablet .tm-read span { font-size:22px; font-weight:700; color:var(--muted); }
  .tablet .tm-slide { display:flex; align-items:center; gap:14px; }
  .tablet .tm-step { flex:none; width:56px; height:56px; border-radius:50%; border:0; background:var(--inset); color:var(--ink); display:grid; place-items:center; }
  .tablet .tm-step ha-icon { --mdc-icon-size:28px; }
  .tablet .tm-slide input { flex:1; min-width:0; height:56px; margin:0; background:none; -webkit-appearance:none; appearance:none; touch-action:none; }
  .tablet .tm-slide input::-webkit-slider-runnable-track { height:14px; border-radius:7px;
    background:linear-gradient(90deg, var(--accent) var(--p), var(--inset) var(--p)); }
  .tablet .tm-slide input::-webkit-slider-thumb { -webkit-appearance:none; width:40px; height:40px; margin-top:-13px; border-radius:50%;
    background:#fff; box-shadow:0 2px 8px rgba(8, 14, 28, 0.3); border:3px solid var(--accent); }
  .tablet .tm-ticks { display:flex; justify-content:space-between; padding:0 70px; margin-top:-8px; font-size:13px; font-weight:700; color:var(--muted); }
  .tablet .tm-acts { display:grid; grid-template-columns:1fr 2fr; gap:12px; margin-top:4px; }
  .tablet .tm-acts button { height:64px; border:0; border-radius:20px; font:inherit; font-size:20px; font-weight:700; display:flex; align-items:center; justify-content:center; gap:8px; }
  .tablet .tm-cancel { background:var(--inset); color:var(--ink); }
  .tablet .tm-go { background:var(--accent); color:#fff; } .tablet .tm-go ha-icon { --mdc-icon-size:26px; }
  .tablet .hm-timer .tm-btn { height:auto; border-radius:14px; }
  .tablet .hm-timer .tm-btn b { font-size:22px; } .tablet .hm-timer .tm-btn span { font-size:11px; }
  .tablet .tm-btn { border:0; font:inherit; color:var(--ink); background:var(--inset); border-radius:20px; height:84px; display:flex; flex-direction:column; align-items:center; justify-content:center; }
  .tablet .tm-btn b { font-family:var(--display); font-size:30px; line-height:1; } .tablet .tm-btn span { color:var(--muted); font-size:13px; font-weight:700; }

  /* rooms: the chips sit up beside the clock */
  .tablet .m-rooms { height:100%; display:flex; flex-direction:column; gap:16px; min-height:0; margin-top:-58px; }
  .tablet .rm-chips { display:flex; gap:10px; }
  .tablet .rm-body { flex:1; min-height:0; display:grid; grid-template-columns:minmax(0,1fr) 350px; gap:18px; }
  /* the columns scroll, and a scroller clips its children's shadows at its edge: pad each column out
     into the gap (half each), the page margin and the space below, and pull the box back by the same */
  .tablet .rm-body > .rm-main, .tablet .rm-body > .rm-side { padding:9px 9px 36px; margin:-9px -9px -36px; }
  .tablet .rm-body > :first-child { padding-left:24px; margin-left:-24px; }
  .tablet .rm-body > :last-child { padding-right:24px; margin-right:-24px; }
  .tablet .rm-main { min-height:0; overflow-y:auto; scrollbar-width:none; display:flex; flex-direction:column; gap:14px; }
  .tablet .rm-h { display:flex; align-items:center; gap:10px; font-weight:700; font-size:17px; margin:0 2px 8px; }
  .tablet .rm-count { background:color-mix(in srgb, var(--accent) 14%, transparent); color:var(--accent); font-size:13px; padding:3px 9px; border-radius:999px; }
  .tablet .rm-off { margin-left:auto; border:0; font:inherit; font-weight:700; font-size:14px; color:var(--ink); background:var(--card); box-shadow:var(--shadow); padding:8px 16px; border-radius:999px; }
  .tablet .rm-grid { display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:12px; }
  .tablet .rt { aspect-ratio:1; min-width:0; } .tablet .rt .ph-grid { height:100%; } .tablet .rt .ph-grid > .tile { height:100%; box-sizing:border-box; }
  .tablet .rm-side { display:flex; flex-direction:column; gap:14px; min-height:0; overflow-y:auto; scrollbar-width:none; }
  .tablet .rm-card { padding:16px 18px; display:flex; flex-direction:column; gap:10px; flex:none; }
  .tablet .rm-clim { flex:1 0 auto; }
  .tablet .rm-plugs { display:flex; flex-direction:column; gap:8px; } .tablet .rm-plugs .rw { height:58px; }
  .tablet .rm-plugs .tile { box-shadow:none; background:var(--inset); border-radius:16px; }
  /* the room chips' look (card, shadow, accent when playing), with squircle corners */
  .tablet .rm-np { flex:none; display:flex; align-items:center; gap:12px; padding:10px 12px 10px 10px; border-radius:22px;
    background:var(--card); box-shadow:var(--shadow); color:var(--ink); }
  .tablet .rm-np.on { background:color-mix(in srgb, var(--accent) 14%, var(--card)); }
  .tablet .rm-np.sel { outline:3px solid var(--accent); outline-offset:-3px; }
  .tablet .rm-np .eqb { flex:none; }
  .tablet .rm-np-art { width:52px; height:52px; flex:none; border-radius:14px; background:var(--inset) center/cover; display:grid; place-items:center; color:var(--muted); }
  .tablet .rm-np-art.ico ha-icon { --mdc-icon-size:24px; }
  .tablet .rm-np.on .rm-np-art.ico { color:var(--accent); }
  .tablet .rm-np-t { flex:1; min-width:0; display:flex; flex-direction:column; gap:2px; }
  .tablet .rm-np-t b, .tablet .rm-np-t span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .rm-np-t b { font-size:16px; } .tablet .rm-np-t span { font-size:13px; color:var(--muted); font-weight:600; }
  .tablet .rm-np .round.small { width:44px; height:44px; flex:none; }
  .tablet .rm-air { flex:1; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-height:0; }
  .tablet .rm-air.n4 { grid-template-rows:1fr 1fr; }
  .tablet .rm-air .air-tile { padding:12px 14px; border-radius:18px; box-shadow:none; }
  .tablet .rm-air .air-ico { width:34px; height:34px; } .tablet .rm-air .air-ico ha-icon { --mdc-icon-size:18px; }
  .tablet .rm-air .air-val { font-size:32px; } .tablet .rm-air .air-name { font-size:14px; } .tablet .rm-air .air-q { font-size:13px; }
  .tablet .rm-hp { display:grid; grid-template-columns:1fr auto auto auto; align-items:center; gap:10px; background:var(--inset); border-radius:18px; padding:10px 12px; }
  .tablet .rm-hp div b { display:block; } .tablet .rm-hp div span { font-size:13px; color:var(--muted); }
  .tablet .rm-hp-t { font-size:22px; min-width:40px; text-align:center; }

  /* climate */
  .tablet .m-cl2 { display:grid; grid-template-columns:340px minmax(0,1fr); gap:18px; height:100%; min-height:0; }
  .tablet .rooms2 { display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:18px; min-height:0; }
  .tablet .rc2 { padding:16px; display:flex; flex-direction:column; gap:12px; min-height:0; }
  .tablet .rc2-head { display:flex; align-items:center; gap:10px; font-weight:700; font-size:18px; } .tablet .rc2-head ha-icon { color:var(--muted); --mdc-icon-size:22px; }
  .tablet .rc2-grid { flex:1; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-height:0; }
  .tablet .rc2-grid.n4 { grid-template-rows:1fr 1fr; } .tablet .rc2-grid.n2 { grid-template-rows:1fr; }
  .tablet .rc2 .air-tile { padding:12px 14px; border-radius:18px; box-shadow:none; }
  .tablet .rc2 .air-ico { width:34px; height:34px; } .tablet .rc2 .air-ico ha-icon { --mdc-icon-size:18px; }
  .tablet .rc2 .air-val { font-size:34px; } .tablet .rc2 .air-val small { font-size:13px; }
  .tablet .rc2 .air-name { font-size:14px; } .tablet .rc2 .air-q { font-size:13px; }
  .tablet .rc2-grid.n2 .air-val { font-size:40px; align-self:start; } .tablet .rc2-grid.n2 .air-ico { width:44px; height:44px; }
  .tablet .rc2-grid.n2 .air-name { font-size:17px; } .tablet .rc2-grid.n2 .air-q { font-size:15px; }
  .tablet .out2 { padding:20px 22px; display:flex; flex-direction:column; gap:14px; flex:1; min-height:0; }
  .tablet .out2-top { display:flex; align-items:center; gap:16px; } .tablet .out2-ico { width:72px; height:72px; }
  .tablet .out2-ico *, .tablet .fc-ico * { width:100% !important; height:100% !important; }
  .tablet .out2-t { font-family:var(--display); font-weight:700; font-size:56px; line-height:1; letter-spacing:-0.03em; }
  .tablet .out2-c { font-weight:700; color:var(--muted); margin-top:4px; }
  .tablet .out2-chips { display:flex; flex-wrap:wrap; gap:8px; }
  .tablet .out2-chips span { display:flex; align-items:center; gap:4px; background:var(--inset); border-radius:12px; padding:6px 10px; font-weight:700; font-size:14px; }
  .tablet .out2-chips ha-icon { --mdc-icon-size:16px; color:var(--muted); }
  .tablet .out2-fc { display:grid; grid-template-columns:repeat(5,1fr); gap:6px; text-align:center; font-size:13px; }
  .tablet .out2-fc span { color:var(--muted); font-weight:700; } .tablet .fc-ico { width:36px; height:36px; margin:6px auto; }
  .tablet .out2-fc b { display:block; font-size:16px; } .tablet .out2-fc small { color:var(--muted); }
  .tablet .out2-in { margin-top:auto; display:grid; grid-template-columns:auto 1fr; gap:4px 12px; padding-top:12px; border-top:1px solid var(--track); font-size:15px; }
  .tablet .out2-in span { color:var(--muted); } .tablet .out2-in b { text-align:right; }
  .tablet .hp2 { padding:18px 20px; display:flex; flex-direction:column; gap:14px; }
  .tablet .hp2-top { display:flex; align-items:flex-start; justify-content:space-between; } .tablet .hp2-lbl { font-weight:700; font-size:17px; }
  .tablet .hp2-sub { color:var(--muted); font-size:17px; margin-top:4px; } .tablet .hp2-tgt { color:var(--ink); }
  .tablet .hp2-now { font-family:var(--display); font-weight:700; font-size:40px; line-height:1; letter-spacing:-0.02em; }
  .tablet .hp2-set { display:flex; gap:12px; }
  .tablet .hp2-set .sq { flex:1; height:60px; border:0; border-radius:20px; background:var(--inset); color:var(--ink); display:grid; place-items:center; font:inherit; }
  .tablet .hp2-set .sq ha-icon { --mdc-icon-size:28px; } .tablet .hp2-set .sq:active { background:var(--track); }
  .tablet .hp2-modes { display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; }
  .tablet .chip { border:0; font:inherit; font-weight:700; font-size:13px; display:flex; align-items:center; justify-content:center; gap:6px; padding:0 6px; height:48px;
    border-radius:14px; background:var(--inset); color:var(--ink); } .tablet .chip ha-icon { --mdc-icon-size:18px; }
  .tablet .chip.on { background:var(--accent); color:#fff; }
  /* pop-ups open in the middle of the screen, not as a bottom sheet */
  .tablet .pop-scrim { display:grid !important; place-items:center !important; }
  .tablet .pop-scrim .sheet.pop { position:relative !important; inset:auto !important; width:760px !important; max-width:none !important;
    max-height:620px; border-radius:30px !important; margin:0 !important; }
  .tablet .pop-scrim .grabber { display:none; }

  /* media: one now-playing card, then the playlists; the speakers are rooms-style rows */
  .tablet .m-media .rm-side > .rm-h { margin:4px 2px 0; }
  /* Media: every speaker is a card (mediaPage) */
  .tablet .mb .rm-chips { margin-right:250px; display:flex; align-items:center; gap:12px; min-width:0; }
  .tablet .mb-all { margin-left:auto; }
  .tablet .mb-grid { flex:1; min-height:0; display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); grid-auto-rows:calc((100% - 16px) / 2);
    gap:16px; overflow-y:auto; scrollbar-width:none; padding:9px 24px 36px; margin:-9px -24px -36px; }
  .tablet .mb-hit { position:absolute; inset:0; border:0; padding:0; margin:0; background:none; border-radius:inherit; z-index:0; }
  .tablet .mb-tv-in, .tablet .mb-spk-in { position:absolute; inset:0; z-index:1; pointer-events:none; display:flex; flex-direction:column; }
  .tablet .mb-tv-in button, .tablet .mb-spk-in button { pointer-events:auto; }
  .tablet .mb-gap { flex:1; }
  .tablet .mb-row { display:flex; align-items:center; gap:12px; }
  .tablet .mb-vol { display:flex; align-items:center; gap:8px; }
  .tablet .mb-vol b { min-width:44px; text-align:center; font-size:16px; font-variant-numeric:tabular-nums; }
  .tablet .mb-vol.sm b { min-width:38px; font-size:14px; color:var(--accent); }
  .tablet .mb-vol .round.small { width:48px; height:48px; } .tablet .mb-vol.sm .round.small { width:44px; height:44px; }
  .tablet .mb-tv { grid-column:span 2; grid-row:span 2; position:relative; border-radius:28px; overflow:hidden; color:#fff;
    background:var(--art) center/cover no-repeat, linear-gradient(160deg, #2a3a5c, #111827); border:2px solid var(--accent); box-shadow:var(--shadow); }
  .tablet .mb-tv.idle { border-color:transparent; }
  .tablet .mb-tv-in { padding:22px 26px 24px; background:linear-gradient(180deg, rgba(8,12,20,0.4) 0%, rgba(8,12,20,0) 22%, rgba(8,12,20,0) 36%, rgba(8,12,20,0.92) 80%); }
  .tablet .mb-tv-top { display:flex; justify-content:space-between; gap:10px; }
  .tablet .mb-chip { display:flex; align-items:center; gap:8px; height:34px; padding:0 12px; border-radius:999px; background:rgba(8,12,20,0.55);
    font-size:14px; font-weight:700; --mdc-icon-size:17px; white-space:nowrap; }
  .tablet .mb-chip.soft { font-weight:600; color:#d2dae9; }
  .tablet .mb-tv-foot { margin-top:auto; display:flex; flex-direction:column; gap:8px; min-width:0; }
  .tablet .mb-kick { font-size:13px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#b9cdfa; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .mb-tv-title { font-family:var(--display); font-size:42px; font-weight:800; line-height:1.05; letter-spacing:-0.02em;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .tablet .mb-tv .ctl2-prog { color:#c9d3e6; margin-top:4px; }
  .tablet .mb-tv .round { background:rgba(255,255,255,0.14); color:#fff; } .tablet .mb-tv .mb-row > .round:not(.play) { width:56px; height:56px; }
  .tablet .mb-tv .round.play, .tablet .mb-sheet .round.play { background:var(--accent); color:#fff; width:72px; height:72px; }
  .tablet .mb-tv .round.play ha-icon, .tablet .mb-sheet .round.play ha-icon { --mdc-icon-size:32px; }
  .tablet .mb-spk { position:relative; border-radius:26px; padding:0; min-width:0; }
  .tablet .mb-spk.paused .mb-spk-top { opacity:0.6; }
  .tablet .mb-spk-in { padding:14px; gap:10px; }
  .tablet .mb-spk-in .mb-row { margin-top:auto; }
  .tablet .mb-spk-top { display:flex; gap:12px; align-items:center; min-width:0; }
  .tablet .mb-art { width:64px; height:64px; flex:none; border-radius:16px; background:var(--inset) center/cover no-repeat; display:grid; place-items:center;
    color:var(--muted); --mdc-icon-size:28px; }
  .tablet .mb-art.big { width:132px; height:132px; border-radius:20px; --mdc-icon-size:44px; } .tablet .mb-art.sm { width:44px; height:44px; border-radius:12px; }
  .tablet .mb-spk-t, .tablet .mb-rec-t, .tablet .mb-next { display:flex; flex-direction:column; min-width:0; }
  .tablet .mb small { font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--muted); }
  .tablet .mb-sheet small, .tablet .mb-deck small { font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--muted); }
  .tablet .mb-spk-t b, .tablet .mb-spk-t span, .tablet .mb-rec-t b, .tablet .mb-rec-t span, .tablet .mb-poster b, .tablet .mb-poster span,
  .tablet .mb-next b, .tablet .mb-next span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .mb-spk-t b { font-size:16px; } .tablet .mb-spk-t span, .tablet .mb-next span { font-size:13px; color:var(--muted); }
  .tablet .mb-spk .round { background:var(--inset); color:var(--ink); }
  .tablet .mb-spk-in > .mb-row > .round { width:52px; height:52px; }
  .tablet .mb-spk.game { pointer-events:none; }
  .tablet .mb-idle { border-radius:26px; border:1px dashed color-mix(in srgb, var(--muted) 40%, transparent); padding:14px; display:flex; flex-direction:column; gap:10px; min-width:0; }
  .tablet .mb-idle-l { display:flex; flex-wrap:wrap; gap:8px; } .tablet .mb-idle-l .chip { height:44px; padding:0 12px; border-radius:999px; }
  .tablet .mb-hint { font-size:13px; color:var(--muted); }
  .tablet .sheet.mb-sheet { width:min(1000px, 92vw); height:min(640px, 86vh); padding:0; display:grid; grid-template-columns:minmax(0,1fr) 340px; overflow:hidden; gap:0; }
  .tablet .mb-sh-main { padding:24px 26px; display:flex; flex-direction:column; gap:18px; min-width:0; }
  .tablet .mb-sh-head { display:flex; align-items:center; gap:10px; } .tablet .mb-sheet .mb-sh-head small { flex:1; }
  .tablet .mb-sh-head .round.small { width:44px; height:44px; background:var(--inset); }
  .tablet .mb-sh-now { display:flex; gap:20px; align-items:center; min-width:0; }
  .tablet .mb-sh-t { display:flex; flex-direction:column; gap:4px; min-width:0; flex:1; }
  .tablet .mb-sh-t b { font-family:var(--display); font-size:28px; font-weight:800; letter-spacing:-0.02em; }
  .tablet .mb-sh-t > span { color:var(--muted); font-size:15px; } .tablet .mb-sh-t .ctl2-prog { margin-top:10px; }
  .tablet .mb-sheet .mb-row .round:not(.play) { background:var(--inset); }
  .tablet .mb-next { border-top:1px solid color-mix(in srgb, var(--muted) 22%, transparent); padding-top:16px; gap:2px; } .tablet .mb-next b { font-size:17px; }
  .tablet .mb-sh-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:6px; color:var(--muted); }
  .tablet .mb-sh-empty b { font-size:22px; color:var(--ink); }
  .tablet .mb-sh-side { background:var(--inset); padding:24px 18px; display:flex; flex-direction:column; gap:10px; min-height:0; }
  .tablet .mb-pl { display:flex; flex-direction:column; gap:8px; overflow-y:auto; min-height:0; flex:1; scrollbar-width:none; }
  .tablet .mb-pl-i { display:flex; align-items:center; gap:12px; height:58px; flex:none; border:0; border-radius:16px; background:var(--card); color:var(--ink);
    font:inherit; font-weight:600; font-size:15px; padding:0 12px 0 8px; text-align:left; }
  .tablet .mb-pl-i > span:not(.mb-art) { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .tablet .mb-pl-i ha-icon { color:var(--muted); --mdc-icon-size:20px; }
  .tablet .mb-grp { display:flex; flex-wrap:wrap; gap:6px; } .tablet .mb-grp .chip { height:40px; padding:0 12px; border-radius:999px; background:var(--card); }
  .tablet .mb-grp .chip.on { background:var(--accent); color:#fff; }
  .tablet .sheet.mb-deck { width:min(1100px, 94vw); max-height:88vh; padding:24px 28px; gap:14px; }
  .tablet .mb-deck .mb-sh-head b { font-size:24px; font-weight:800; }
  .tablet .mb-plex { font-size:13px; font-weight:700; color:#c98a00; background:rgba(229,160,13,0.16); padding:4px 10px; border-radius:999px; }
  .tablet .mb-posters { display:grid; grid-auto-flow:column; grid-auto-columns:calc((100% - 64px) / 5); gap:16px; overflow-x:auto; scrollbar-width:none;
    scroll-snap-type:x mandatory; overscroll-behavior-x:contain; }
  .tablet .mb-poster { border:0; padding:0; background:none; color:var(--ink); font:inherit; text-align:left; display:flex; flex-direction:column; gap:4px; scroll-snap-align:start; min-width:0; }
  .tablet .mb-poster b { font-size:15px; margin-top:4px; } .tablet .mb-poster span { font-size:13px; color:var(--muted); }
  .tablet .mb-pimg { display:block; aspect-ratio:2 / 3; border-radius:16px; background:var(--inset) center/cover no-repeat; position:relative; overflow:hidden; }
  .tablet .mb-pimg i { position:absolute; left:10px; right:10px; bottom:10px; height:5px; border-radius:3px; background:rgba(255,255,255,0.35); }
  .tablet .mb-pimg i::after { content:""; display:block; height:100%; width:var(--p); border-radius:3px; background:#e5a00d; }
  .tablet .mb-pimg.sm { width:36px; flex:none; border-radius:8px; }
  .tablet .mb-recent { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:10px; }
  .tablet .mb-rec { display:flex; align-items:center; gap:10px; height:66px; border:0; border-radius:16px; background:var(--inset); color:var(--ink); font:inherit;
    padding:0 10px; text-align:left; min-width:0; }
  .tablet .mb-rec-t b { font-size:14px; } .tablet .mb-rec-t span { font-size:12px; color:var(--muted); }
  .tablet .m-media .rm-np { cursor:pointer; }
  .tablet .md-now { flex:none; display:grid; grid-template-columns:260px minmax(0,1fr); gap:24px; padding:18px; align-items:stretch; }
  .tablet .md-now.vid { grid-template-columns:400px minmax(0,1fr); }
  .tablet .md-art { position:relative; aspect-ratio:1; border-radius:22px; background:var(--inset) center/cover; display:flex; align-items:flex-end; overflow:hidden; color:var(--muted); }
  .tablet .md-now.vid .md-art { aspect-ratio:16 / 10; align-self:center; background-position:center top; }
  .tablet .md-art.none { justify-content:center; align-items:center; } .tablet .md-art.none ha-icon { --mdc-icon-size:72px; }
  .tablet .md-logo { max-width:60%; max-height:40%; object-fit:contain; object-position:left bottom; margin:0 0 14px 16px; filter:drop-shadow(0 2px 10px rgba(0,0,0,0.55)); }
  .tablet .md-info { min-width:0; display:flex; flex-direction:column; justify-content:center; gap:10px; }
  .tablet .md-tag { display:flex; align-items:center; gap:6px; font-weight:700; font-size:14px; color:var(--muted); } .tablet .md-tag ha-icon { --mdc-icon-size:18px; }
  .tablet .md-on { margin-left:auto; display:flex; align-items:center; gap:8px; color:var(--accent); }
  .tablet .md-title { font-family:var(--display); font-weight:700; font-size:34px; line-height:1.1; letter-spacing:-0.02em;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .tablet .md-sub { font-size:17px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:-4px; }
  .tablet .ctl2-prog { display:flex; align-items:center; gap:12px; font-size:13px; color:var(--muted); font-variant-numeric:tabular-nums; }
  .tablet .ctl2-track { flex:1; }
  .tablet .md-row { display:flex; align-items:center; justify-content:space-between; gap:14px; }
  .tablet .ctl2-mid { gap:16px !important; } .tablet .ctl2-mid .round.play { width:68px; height:68px; }
  .tablet .ctl2-mid .round.play ha-icon { --mdc-icon-size:32px; } .tablet .ctl2-mid .round.small { width:52px; height:52px; }
  .tablet .ctl2-vol { display:flex; align-items:center; gap:10px; }
  .tablet .ctl2-vol b { min-width:44px; text-align:center; color:var(--accent); } .tablet .ctl2-vol .round.small { width:52px; height:52px; }
  .tablet .md-pl { flex:1; min-height:0; display:flex; flex-direction:column; }
  .tablet .md-pl .pl-title { font-weight:700; font-size:17px; margin:0 2px 8px; }
  .tablet .md-pl .pl-row { height:auto; display:grid; grid-auto-flow:column; grid-auto-columns:calc((100% - 48px) / 5); gap:12px;
    margin:-12px -8px; padding:12px 8px; scroll-padding:0 8px; scroll-snap-type:x mandatory; }
  .tablet .md-pl .pl { height:auto; aspect-ratio:1; scroll-snap-align:start; border-radius:22px; }
  .tablet .md-pl .pl-name { font-size:17px; left:14px; top:12px; }
  .tablet .eqb { display:flex; align-items:flex-end; gap:3px; height:18px; }
  .tablet .eqb i { width:4px; border-radius:2px; background:var(--accent); height:100%; transform-origin:50% 100%; transform:scaleY(0.4); animation:eqb 1.6s ease-in-out infinite alternate; }
  .tablet .eqb i:nth-child(1) { animation-duration:1.5s; } .tablet .eqb i:nth-child(2) { animation-duration:1.15s; animation-delay:-0.6s; }
  .tablet .eqb i:nth-child(3) { animation-duration:1.8s; animation-delay:-1.1s; }
  @keyframes eqb { 0% { transform:scaleY(0.2); } 35% { transform:scaleY(0.9); } 60% { transform:scaleY(0.45); } 100% { transform:scaleY(0.75); } }   /* transform, not height: no layout per frame */

  /* recipes: one screen, no page scroll; the shelf below the planner swipes sideways */
  .tablet .m-rec { width:calc(100vw - 134px); min-width:0; height:100%; overflow:hidden; display:flex; flex-direction:column; gap:6px; padding-right:4px; }
  .tablet .m-rec > .shelf, .tablet .m-rec > .lib-head { flex:none; min-width:0; }
  .tablet .m-rec .lib-head h1 { margin:0 0 6px; }
  .tablet .mp-src { font-weight:400; font-size:13px; margin-left:8px; }
  .tablet .mp-row { width:100%; display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:12px; margin-top:10px; }
  .tablet .mp-day { border:0; font:inherit; color:var(--ink); background:var(--card); box-shadow:var(--shadow); border-radius:20px; padding:10px; text-align:left;
    display:flex; flex-direction:column; gap:6px; height:200px; min-width:0; cursor:pointer; }
  .tablet .mp-day.past { opacity:0.55; } .tablet .mp-day:focus { outline:none; } .tablet .mp-day.sel, .tablet .mp-day.sel:focus { outline:3px solid var(--accent); }
  .tablet .mp-d { font-weight:700; font-size:14px; display:flex; justify-content:space-between; padding:2px 4px 0; } .tablet .mp-d small { color:var(--muted); font-size:13px; }
  .tablet .mp-day.today .mp-d { color:var(--accent); }
  .tablet .mp-img { height:80px; border-radius:14px; background-size:cover; background-position:center; flex:none; }
  .tablet .mp-n { font-weight:700; font-size:13px; line-height:1.25; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; padding:0 4px; }
  .tablet .mp-m { color:var(--muted); font-size:12px; padding:0 4px; }
  .tablet .mp-empty { flex:1; border:2px dashed var(--track); border-radius:14px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;
    color:var(--muted); font-size:13px; text-align:center; }
  .tablet .mp-day.today .mp-empty { border-color:var(--accent); color:var(--accent); font-weight:700; }
  .tablet .m-rec > .shelf.rec-tabs { flex:1; min-height:0; display:flex; flex-direction:column; gap:12px; margin-top:8px; }
  .tablet .rec-tabs .shelf-row { flex:1; height:auto; min-height:0; padding-bottom:4px; }
  .tablet .rt-chips { display:flex; gap:10px; } .tablet .rt-chips .tab small { color:var(--muted); font-weight:700; margin-left:2px; }
  .tablet .rt-chips .tab.on small { color:inherit; opacity:0.7; }
  .tablet .heart.plan-btn { right:84px; } .tablet .heart.plan-btn.on { color:var(--accent); }
  .tablet .sheet.addday { width:min(560px, 90vw); max-height:86vh; display:flex; flex-direction:column; }
  .tablet .addday-body { min-height:0; overflow-y:auto; scrollbar-width:none; overscroll-behavior:contain; }
  .tablet .addday .sheet-row.on ha-icon { color:var(--accent); }
  .tablet .sheet.pk { width:min(1000px, 92vw); height:min(680px, 86vh); display:flex; flex-direction:column; gap:12px; }
  .tablet .pk-head { display:flex; align-items:center; gap:12px; } .tablet .pk-head .card-title { margin:0; flex:1; }
  .tablet .pk-q { width:280px; height:44px; border:0; border-radius:14px; background:var(--inset); color:var(--ink); font:inherit; padding:0 14px; }
  .tablet .pk-clear { border:0; height:44px; border-radius:14px; padding:0 16px; font:inherit; font-weight:700; color:var(--accent); background:var(--inset); }
  .tablet .pk-body { flex:1; min-height:0; overflow-y:auto; scrollbar-width:none; overscroll-behavior:contain; }
  .tablet .pk-h { font-size:13px; font-weight:800; color:var(--muted); text-transform:uppercase; letter-spacing:0.06em; margin:8px 0; }
  .tablet .pk-grid { display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:12px; }
  .tablet .pk-card { border:0; font:inherit; color:var(--ink); background:var(--inset); border-radius:18px; padding:8px; text-align:left; display:flex; flex-direction:column; gap:6px; min-width:0; }
  .tablet .pk-card.on { outline:3px solid var(--accent); }
  .tablet .pk-img { height:100px; border-radius:12px; background-size:cover; background-position:center; }
  .tablet .pk-card b { font-size:13px; line-height:1.25; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .tablet .pk-card small { color:var(--muted); font-size:12px; }

  /* the Nest Hub (1024x600, cast): the same pages, tighter */
  @media (max-height: 680px) {
    .tablet .m-cl2, .tablet .m-col, .tablet .rooms2 { gap:12px; }
    .tablet .sh2-i { font-size:15px; padding:4px 0; } .tablet .td-ev small { font-size:11px; } .tablet .td-ev b { font-size:14px; }
    .tablet .md-now { grid-template-columns:180px minmax(0,1fr); gap:16px; padding:12px; } .tablet .md-title { font-size:26px; }
    .tablet .m-rooms { gap:10px; } .tablet .rm-body { grid-template-columns:minmax(0,1fr) 300px; gap:12px; }
    .tablet .rm-grid { grid-template-columns:repeat(4, minmax(0,1fr)); gap:10px; }
    .tablet .out2 { padding:14px 16px; gap:8px; } .tablet .out2-ico { width:52px; height:52px; } .tablet .out2-t { font-size:40px; }
    .tablet .out2-chips span { padding:4px 8px; font-size:12px; } .tablet .fc-ico { width:26px; height:26px; margin:3px auto; }
    .tablet .out2-fc b { font-size:14px; } .tablet .out2-in { padding-top:8px; font-size:13px; }
    .tablet .hp2 { padding:12px 14px; gap:10px; } .tablet .hp2-sub { font-size:15px; } .tablet .hp2-now { font-size:32px; }
    .tablet .hp2-set .sq { height:48px; } .tablet .chip { height:40px; }
    .tablet .rc2 { padding:12px; gap:8px; } .tablet .rc2-head { font-size:16px; }
    .tablet .rc2 .air-tile, .tablet .rm-air .air-tile { padding:8px 10px; border-radius:14px; }
    .tablet .rc2 .air-ico, .tablet .rm-air .air-ico, .tablet .rc2-grid.n2 .air-ico { width:26px; height:26px; }
    .tablet .rc2 .air-val, .tablet .rm-air .air-val { font-size:24px; } .tablet .rc2-grid.n2 .air-val { font-size:30px; }
    .tablet .rc2 .air-name, .tablet .rm-air .air-name, .tablet .rc2-grid.n2 .air-name { font-size:12px; }
    .tablet .rc2 .air-q, .tablet .rm-air .air-q, .tablet .rc2-grid.n2 .air-q { font-size:11px; }
  }
  /* one room's screen (room: ...): the Echo's 788x394 */
  .tablet .m-bed { gap:10px; height:calc(100% + 58px); }
  .tablet .m-bed .pg-hi { height:40px; }
  .tablet .m-bmain .rm-body { grid-template-columns:240px minmax(0,1fr); }
  .tablet .bd-date { border:0; font:inherit; color:var(--ink); cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; min-height:0; }
  .tablet .bd-date .td-dm { font-size:28px; white-space:nowrap; } .tablet .bd-date .td-n { font-size:118px; }
  .tablet .m-bmain .rm-main { overflow:hidden; gap:10px; }
  .tablet .m-bmain .rm-sec { flex:1; min-height:0; display:flex; flex-direction:column; }
  .tablet .m-bmain .rm-h { min-height:27px; }
  .tablet .m-bmain .rm-grid { flex:1; min-height:0; grid-template-columns:repeat(4, minmax(0,1fr)); grid-auto-rows:1fr; }
  .tablet .m-bmain .rt { aspect-ratio:auto; height:100%; }
  .tablet .m-bed .tile-name { white-space:normal; line-height:1.15; }
  .tablet .m-bmain .piece .ph-grid.x2 .tile-name { font-size:14px; letter-spacing:-0.01em; }
  .tablet .m-bmain .piece .ph-grid.x2 > .tile { padding-left:12px; padding-right:12px; }
  .tablet .m-bclim .rm-body { grid-template-columns:minmax(0,1fr); }
  .tablet .m-bclim .rm-main { overflow:hidden; gap:10px; }
  .tablet .m-bclim .rm-clim { flex:1; min-height:0; }
  .tablet .m-bclim .rm-air { grid-template-columns:repeat(4, minmax(0,1fr)); grid-template-rows:1fr; }
  .tablet .m-bclim .air-val { font-size:40px; } .tablet .m-bclim .air-name { font-size:15px; } .tablet .m-bclim .air-q { font-size:14px; }
  .tablet .bd-rows { display:grid; grid-template-columns:1fr 1fr; gap:10px; } .tablet .bd-rows .rw { height:58px; }
  .tablet .m-bmedia .rm-body { grid-template-columns:minmax(0,1fr) 214px; }
  .tablet .m-bmedia .rm-main { overflow:hidden; }
  .tablet .m-bmedia .md-now { flex:1; min-height:0; grid-template-columns:108px minmax(0,1fr); gap:12px; padding:12px; align-items:center; }
  .tablet .m-bmedia .md-art { width:108px; height:108px; }
  .tablet .m-bmedia .md-title { font-size:26px; }
  .tablet .m-bmedia .md-row .round { border-radius:16px; } .tablet .m-bmedia .md-row .round:not(.play) { background:var(--inset); }
  .tablet .m-bmedia .md-row .round.play { border-radius:22px; }
  .tablet .m-bmedia .md-pl { flex:1; display:flex; flex-direction:column; gap:6px; min-height:0; }
  .tablet .m-bmedia .pl-row { flex:1; min-height:0; display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:10px; overflow:hidden; }
  .tablet .m-bmedia .pl { width:100%; height:auto; aspect-ratio:auto; min-height:0; }
  .tablet .m-bmedia .pl:nth-child(n+5) { display:none; }
  .tablet .sheet.bd-hp { width:min(560px, 92vw); padding:0; background:none; box-shadow:none; }
  .tablet .sheet.bd-agenda { width:min(560px, 92vw); max-height:86vh; display:flex; flex-direction:column; gap:8px; }
  .tablet .bd-agenda .card-title { display:flex; align-items:center; justify-content:space-between; }
  .tablet .bd-agenda .cl-list { overflow-y:auto; scrollbar-width:none; min-height:0; }

`;
