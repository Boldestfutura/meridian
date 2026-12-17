# The Show dashboards

Every dashboard here is the Show design: an Echo Show-style look drawn by one Lit card,
`www/overlook-show.js`. The classic button-card dashboards (ha-kitchen, ha-phone, ha-tablet,
ha-computer, ha-bedroom, ha-homey) were retired on 2026-11-08: removed from HA and from this
repo. Their code is in git history before that date if anything ever needs digging out.

<p>
  <img src="images/tablet-home.png" width="520" alt="Kitchen Show">
  <img src="images/phone-show.png" width="180" alt="Phone Show">
</p>

More screenshots in the [README](../README.md).

## What lives where

| file | what it is |
|---|---|
| `www/overlook-show.js` | the source: the Show card and the Meridian cards in one file |
| `www/tablet.js` | the Kitchen Show's pages (Home, Rooms, Climate, Media, Recipes) and their CSS, all under `.tablet`; imported by `overlook-show.js`. With `room: "Bedroom"` the same card is that one room's screen instead (the bedroom Echo): Climate \| Main \| Media (`bedClimate`, `bedMain`, `bedMedia`) |
| `www/weather.js` | the weather pop-up, imported by `overlook-show.js`: any tap on a `weather.*` entity without a pop-up of its own opens it (Kitchen Show Outside tile, Echo weather tiles; a status entry with `weather: true` makes a weather pill). Also the full-screen warning alert: room-screen option `warnings: true`, raised by `input_boolean.weather_warning_alert` (automation `weather_warning_notify`), Got it clears it everywhere, hidden in a dark room. And the morning forecast: option `morning: true`, raised by `input_boolean.morning_forecast` (automation `weather_morning_forecast`, 6 to 10 am while someone's home; `morning: {always: true}` shows it regardless and drops Close, used by the hidden `kitchen-weather/weather` and `echo-weather/weather` dashboards, the KS morning screensavers; `morning: {always: true, sky: true}` draws the animated sky behind it from `www/sky.js`, the `<meridian-sky>` element, picking sunny/partly/cloudy/rain/storm/fog/windy/cold/frost/heat/smoke from the BoM descriptor and temperatures): today's high and low, rain, UV, wind and the day's temperatures. Data: the BoM integration and `sensor.rain_next_hour` |
| `dist/meridian.js` | Meridian cards, built from the source by `deploy.py`; what HACS installs. Commit it |
| `www/lit-all.min.js` | Lit, vendored (no CDN) |
| `www/wx-openmeteo.js` | Open-Meteo dressed up as the BoM integration's entities (same entity ids, same forecast shape). Used by the weather page away from home, and by every weather view (`weather.js`: morning screen, weather sheet, pill, photo-clock line; `weather-page.js` at home) while `weather.outdoor_south_melbourne` is unavailable. Added 0.51.0 when the Bureau started 403ing the integration's legacy API (2026-12-09); since 0.51.3 (2026-12-18) BoM runs integration v2.0.3 and this is only the fallback if it goes down again |
| `www/weather-page.js` | `meridian-weather`, the full weather page on the Weather dashboard (`ha-weather`, in the sidebar; the iPhone weather widget opens it): next-hour rain, hourly with Conditions/Rain/Wind, 8 days, RainViewer radar over Esri's dark grey map, detail tiles. Away from home (the viewer's HA person more than 50 km from zone.home) it shows Open-Meteo for where they are, named from the phone's geocoded-location sensor. While the BoM integration is unavailable it shows Open-Meteo for home too, under home's name. Hides HA's header (back while editing) and has its own menu button. Imported by `overlook-show.js` |
| `www/weather/*.svg` | weather icons, drawn by `tools/weather_icons.py` (edit that, not the SVGs) |
| `www/fonts/ember.css` | `@font-face` rules for Amazon Ember. The font files live only on HA in `/config/www/fonts/amazon-ember/` (README, Fonts). The card loads the same faces itself (`FONT_FACES`) |
| `show.py` | Kitchen Show (`ha-show`) and, in `ECHO`, the bedroom Echo (`master-bedroom-echo-show`, `./deploy.py echo`): `VERSION`, and `CARD`: rooms, scenes, status pills, calendars, recipes, and the tablet's own keys (`tablet_tv`, `tablet_players`, `tablet_quick`, `scheme`) |
| `showphone.py` | the phone's data, no dashboard of its own: rooms and scenes (`ROOMS`, `SCENES`), the reading pills (`STATUS_AIR`), the pop-ups (`POPUPS`) and which tap opens which (`LINKS`). `show.py` reads it |
| `dashboards/*.json` | the Phone Show, Computer Show, Weather and Boox (plus a copy of the Echo's, which show.py writes), edited in HA's own editor, as HA holds them. Never edit these here: change HA, then pull |
| `tools/live_sync.py` | keeps the repo and HA in lock step (below) |
| `tools/norish_sync.py` | copies Norish recipes into HA every 30 min (systemd timer on luna) |
| `tools/ha/norish_fav.py` | the recipe heart button, runs on HA |
| `tools/ha/norish_plan.py` | writes the Norish meal plan to `/config/www/norish/plan.json` for the Home and Recipes pages; runs on HA |
| `tools/ha/plex_art.py` | fetches Plex's background and logo for what the Apple TV plays into `/config/www/nowplaying/` (`shell_command.plex_art`); runs on HA |
| `tools/docshots/shoot.py` | the README screenshots, from the live dashboards in headless Firefox; `scrub.js` swaps in a made-up household before the page draws. `HA_HOST=… python3 tools/docshots/shoot.py [kitchen echo computer phone]` |

The Show card has one full-screen layout, the Kitchen Show's pages in `www/tablet.js`. Every
other dashboard is built from Meridian cards in HA's editor, from the same JS file.

**Kitchen Show config keys** (`show.CARD`):
- `tablet_quick`: the Home page's Scenes, in order. Only `scene.` and `script.` entries show;
  each is `{entity, name, icon}`. The kitchen timer has its own card beside the shopping list.
- `tablet_players`: the Media page's speakers. Since 0.50.0 every playing speaker is its own card
  (play/pause, volume −/+) beside a big Apple TV card, and idle ones are chips in a dashed card;
  "Pause all" in the header pauses everything. Tapping a card's empty space opens its music sheet
  (now playing, Up next from `music_assistant.get_queue`, "Play here" playlists, and "Play the
  same on" join chips). `volume` sends volume to another entity (the Apple TV's goes to the amp);
  `follows` makes a player on its TV input count as playing only while the one it follows is, and
  tapping it opens On Deck instead.
- `tablet_tv`: the player whose Plex art and episode names the Media page's TV card uses. Tapping
  the TV card opens the Plex On Deck sheet.
- `plex_deck`: `sensor.plex_on_deck` (On Deck + Recently Added, posters in `/local/nowplaying/deck/`).
  A tap resumes with `plex://<server>/<key>?resume=1` on the Apple TV's Plex client
  (`plex_client`, or the first `media_player.plex_*` named like the Apple TV), which only exists
  while the Plex app is open; without it the tap opens the Plex app first.
- `climate`: the heat pump on the Home page. `rooms[].group` (or a room's only light) gives Home its
  light tiles; `status` people and alerts give the header bubbles.
- `scheme`: `sun.sun` switches light and dark with sunrise and sunset.
- `swipe`: a list of page ids (`["media", "home", "rooms", "recipes"]`) drops the dock. The
  pages sit side by side and a sideways drag moves between them, with dots along the bottom.
  A drag that starts on a row that scrolls sideways (the playlists, the recipe shelf) scrolls
  that row. A page that isn't in the list (a voice "show me the climate") opens the one that
  holds it: climate and controls go to Rooms, music to Media, anything else to Home.
  An up-and-down drag the browser doesn't scroll by itself (the tablet's WebView only did so
  from the gaps between tiles) is scrolled, and flung, by the card.
  Everything on a page is `touch-action: pan-y` except the sideways rows: touch-action only
  reaches down to the nearest scroll container, so without it a swipe starting on a column that
  scrolls (Rooms' lights) went to the browser, which cancelled it.
- Rooms with `swipe`: lights and scenes on the left; on the right, one now-playing tile (the
  room's playing speaker, else one with something queued; the Nest Hub showing this dashboard
  doesn't count), then Climate, then Plugs & plants as rows.
- `ks_timers` (a Kiosk Satellite ESPHome node, e.g. `ks_kitchen_display`): Main's timer presets start the kiosk's own timers instead of `timer.<clock>_timer`. The kitchen uses it.
- `photo_clock`: when idle, the slideshow at full brightness with the weather and clock in the top right corner, the day and date ("Friday 13") under them, then the next event
- `photo_screen`: the whole card is a photo screen, for a KS dashboard screensaver (the Echo's `echo-clock`): the `photos` album slideshow camera cross-fading full screen, a big centred clock, the short date with today's next event from `calendars` ("Tue 1 Dec 2026 – Dinner 7pm"), and a weather pill (now, conditions, high/low, chance of rain from the BoM sensors). `inspection: true` leaves the event out.
  (darkened). A new photo fades in over the last. A tap goes back to Home.
- `night` (an input_boolean; the kitchen uses `input_boolean.bedroom_night_mode`, 9pm-7:30am
  while someone's home): while it's on, idle shows the Echo's red clock on black instead. A tap
  goes to Home and it returns to the red clock after 30 seconds.

## Changing one

1. **Layout, entities, scenes, pills, pop-ups:** edit the dashboard's Python file.
   **How it looks or behaves:** edit `www/overlook-show.js`.
2. **Bump the version in both places**, to the same number:
   - `VERSION` in `show.py`
   - `const VERSION` near the top of `www/overlook-show.js`

   Skip this and browsers keep the old JS cached, so the change looks like it didn't work.
3. Deploy:
   ```sh
   ./deploy.py show
   ```
   This builds the Show card (and `dist/meridian.js` for HACS), copies the card and
   artwork to `/config/www` over SSH, points the resource at the new
   version and rewrites the Kitchen Show. ha-show holds no UI edits, so its config
   lives in the Python. Run `python3 tools/live_sync.py` first: if HA's ha-show has a change
   the Python lacks, deploy would undo it.
4. **Reload the devices that keep the page open.** Both screens run Kiosk Satellite: `button.kitchen_display_restart_app` and `button.bedroom_echo_restart_app` (or KS's `restartApp` command).
5. Check **every** dashboard, even if you only meant to change one. They share the file:
   - Kitchen Show `/ha-show/show` at 1280x800 and 1024x600 (the compact layout), every page
   - Master Bedroom Echo Show `/master-bedroom-echo-show/show` at 788x394: Climate, Main, Media, the date's What's on sheet and the heat pump sheet (the Show card with `room: Bedroom`, written by `./deploy.py echo` since 0.43.0)
   - Computer Show `/ha-show-computer/home` at 1920x1080, sidebar open (Meridian cards, edited in HA, not by deploy.py)
   - Phone Show `/ha-show-native/home` at 390 wide

## Phone Show: native HA cards

`ha-show-native` is the Phone Show built so HA's own editor works on it. Cameron signed it
off on 2026-11-04.

- **Home** is an HA sections view built from **Meridian cards**, installed from HACS
  (`dist/meridian.js`). Every tile is its own card: `meridian-tile` (an
  entity; it picks light / switch / speaker / heat pump / plant / reading / scene from
  the domain, or `kind:` says), `meridian-heading` (room name, icon, all-lights `group`),
  `meridian-scenes` (the scene row), `meridian-status` (the pills), `meridian-favourites`
  (a 4-wide grid of scene-sized squares filled from HA's `usage_prediction/common_control`,
  per signed-in user, re-asked every 10 minutes; on things first, order fixed between fetches so
  nothing jumps under a finger; `pinned` / `hidden` / `count`). They draw with the
  same markup and CSS as the Show card, so they look the same. The old `overlook-*` names
  still work as aliases.
- **One view, no tabs.** The last section is **`meridian-edit-button`**: it hides HA's header
  and puts an Edit dashboard button at the bottom; HA's header comes back with Done. While
  any of the cards above are on screen it also sets HA's grid to the design's sizes (62px
  rows, 10px gaps, 16px sides). A tile is one row, a player two.
- **`meridian-sidebar`** (the Computer Show) is a left nav rail in the HexOS layout. It hides HA's
  own sidebar while the dashboard is open and draws `meridian-rail-nav` on `<body>`; HA's sidebar
  comes back while editing, below 600px wide and on every other page. `items` lists
  `{ name, icon, path }` (`path: ""` is this dashboard), `{ section: "Manage" }` headings, and
  `badge: "updates"` counts the pending update entities. It has a Collapse button (an icon rail,
  remembered per browser).
- A heat pump `meridian-tile` with `size: 2x` is a square like a light's: the icon turns it on
  and off, a tap opens its pop-up with a `thermostat` section (−/+ and modes) on top.
- Light sheets and pop-ups open in one layer on `<body>` (`meridian-overlay`). Each card
  carries its own pop-up (`popup:` on a tile, on each status pill and reading), edited in
  HA's card editor: title, icon, then sections (player, tiles, choices, graph, graph of
  several). Tiles, Scenes and Status have full UI editors; no YAML needed.
- Its layout is edited in HA only; `dashboards/ha-show-native.json` is the repo's copy
  (see Lock step). The old generator, `shownative.py`, was retired on 2026-11-15.
- **Shipping a card change:** `deploy.py` rebuilds `dist/meridian.js`; commit and push it,
  then update Meridian cards in HACS. The Show screens' card goes straight to `/config/www`
  and never registers the Meridian cards, so the two can't clash.

## Boox dashboard

`boox-ink` is for the Boox Go 6 e-reader's HA app: plain HA button cards in 3-wide square
grids (Now, Scenes, then one section per room), no Meridian cards, because the e-ink screen
and its slow WebView want something light. Its view theme is **Meridian Ink**
(`themes/meridian-ink.yaml`): white ground, 2px black outlines, no shadows, on = black icon,
off = grey. Picking Meridian Ink as the profile theme on the Boox turns HA's header white too.
It signs in as the `boox` user, whose default dashboard (Profile → Appearance, stored per
account) is set to Boox; everyone else falls through to the system default, ha-show-native. Edited in HA's editor and pulled like the others.

## Lock step

The repo and the live HA are meant to match at all times:

```sh
python3 tools/live_sync.py          # check: lists every difference, exits 1 if any
python3 tools/live_sync.py pull     # copy HA-side edits into the repo, then check
```

It covers the HA-edited dashboards (`dashboards/`), the Kitchen Show against `show.py`, every
automation and script in `ha_config/` (scripts in `ha_config/scripts/`), the helpers
(`helpers.json`), the template helpers (`template_helpers.json`, Pip's in `pip/templates.py`),
`configuration.yaml` (ids masked), the Meridian themes, `tools/ha/*.py` against
`/config/scripts`, and the two card files (the `overlook-show.js` version and HACS's `meridian.js`).

Nothing else is installed for the screens: since 2026-11-15 HA loads only Meridian, the Show
card, the Ember stylesheet and album_slideshow's own card. The old HACS cards, card-mod,
button-card, stack-in-card, View Assist and the Mushroom and Google themes were removed
(backup on HA in `/config/cleanup-backup-2026-11-15`). After any
change in HA, pull and commit; after any change here, deploy, then check. Pull never writes
`show.py`: a live Kitchen Show change has to be put into the Python by hand.

## Adding things

- **A status pill:** add to `CARD["status"]` in `show.py`. Either
  `{entity, name, person}` or `{entity, name, icon, tone, when, toggle}`. `tone` is
  `warn` / `bad` / `cool` / `accent`. `when` = only show while in that state.
- **A phone pop-up:** add a sheet to `POPUPS` in `showphone.py`. Its sections are `tiles`,
  `choices`, `player`, `graph` (one entity) or `multigraph` (several `series`, each with its own
  colour, or one averaged line with `average: true`; `valid: [min, max]` drops impossible readings). Then add `LINKS[entity] = "<popup id>"` so tapping that
  entity opens it. Anything without a link still gets a Meridian pop-up, never HA's own dialog
  (`_fallbackOpen`): a light opens its sheet, a speaker a player, anything else the detail pop-up
  (www/detail.js). Only its "More in Home Assistant" button, and the light sheet's, go to HA.
  A person's or phone's Location detail draws its map in Meridian's colours (www/locationmap.js,
  MapLibre + OpenFreeMap vector tiles): that one spot as a blue dot with its GPS accuracy, home
  when in view. The grey Esri map inside it shows only if that can't load.
  The Boox dashboard is the one exception: plain HA buttons and more-info, for the e-ink screen.
- **A weather icon:** edit `tools/weather_icons.py`, run it, and bump the `?v=` on the icon
  URL in `_wxIcon` so screens fetch the new files.

## Using it

- **Lights:** tap = on/off. Hold a phone light tile, or tap ⋮ on a tablet light pill, and the
  light sheet opens: brightness pill, power, warm/cool white bar, 8 colour swatches (only on
  bulbs that do colour), and for groups each bulb with its own on/off. ⋯ in the corner opens
  HA's standard dialog.
- **Get back to normal HA (edit mode, sidebar):** hold the clock 1.5 s on the tablet.
- **Idle:** the Kitchen Display's idle is Kiosk Satellite's screensaver since 2026-11-21 (the `kitchen-weather` dashboard 5:30-8am, Immich photos to 9pm, then the clock, with split Now Playing; set in KS, not show.py). `idle`/`photos` still drive the Echo-style photo page on screens that set them. Not while a recipe is open: with swiping, idle brings the open recipe back instead, and swiping away keeps it open.
  A tap on the photos goes back to Home.
- **Phone haptics** come from the HA companion app (the `haptic` event), so they only work
  inside the app, not in Safari.

## Security pill

A `status` entry with `security: true` (the kitchen in `show.py`, the phone and computer Shows
in their live config) is always shown. Its entity is the `binary_sensor.doors_and_windows` group;
the pill is green while every member is shut and `input_boolean.inspection_mode` is off, and
orange otherwise, with "n open" (or "Inspection") beside the name. Its pop-up is built in
`www/tablet.js` (`securityPopup` / `secSection`), not stored in the config: inspection mode while
on, both Frigate camera feeds (`/api/camera_proxy_stream`), then what is open. Tapping a feed opens
that camera big in its own pop-up (`openCam`); closing it goes back to the Security pop-up
(`_camBack`).

## Detail pop-ups (tiles inside pop-ups)

A tile in any pop-up that isn't a toggle, button or number stepper opens its own pop-up instead of
HA's more-info: `_openDetail` builds `__detail` from `www/detail.js` (`detailPopup`, one `detail`
section) and morphs out of the tile into the `.dt-hero` block; closing morphs back into the tile
(`_popBack` / `_popReturn`, shared with the camera pop-up). What it shows follows the entity:

- **where** (person, device_tracker): a map built from Esri's plain grey canvas tiles (Light or Dark
  Gray Base with the theme, no key needed; the standard OSM style was too busy, CARTO now wants a
  key, and OSM's own server refuses HA's no-referrer pages), the place (zone, or the device's `_geocoded_location` sensor),
  since when, distance from home, battery and charging (from the same device in `hass.entities`),
  GPS accuracy and last update.
- **update**: installed → latest, what's new, release notes, and **Hold to install** (1.2 s hold,
  then `update.install`).
- **contact** (door/window): open or shut since when, a 24 h bar of when it was open, the last five
  changes and the sensor's battery.
- **battery**: level, charging state or roughly how long it lasts at this week's rate, battery type,
  graph.
- **climate**: the heat pump controls (`_thermostat`), humidity, temperature graph.
- **number** (air, plants): value, a one-word verdict, 24 h / 7 day graph with low, average and high.
- **switch** (plugs, `switch.*` / `input_boolean.*`): the top block is the on/off button, then a 24 h
  bar of when it was on, time on and how often it came on, power and energy (and a power graph) if
  the same device has `power` / `energy` sensors, and the last five changes.

Every one ends with **More in Home Assistant** (closes and opens HA's dialog).

A switch tile (`_switchTile`) works like a light tile: on the phone the icon toggles and the rest
of the tile opens the switch pop-up; elsewhere tap toggles and hold opens it. Any `_open` of a
switch with no pop-up of its own lands there too, instead of HA's more-info (phone pieces, the
Kitchen Display and the Echo's pieces through the shell).

## Sheet motion

Every phone sheet (pop-ups, light sheets, the speaker picker) rises from below the screen with no
fade (`sheet-up`, 0.42 s) while the scrim's shade fades in, and sinks back down on close: closers go
through `_closeSheet(apply, now)`, which puts `.closing` on the scrim for 260 ms before the sheet is
removed (`now` skips it after a swipe, which has already moved the sheet off). Opening a camera from
the Security pop-up morphs the sheet (`_morph`): its height eases to the new size and the feed grows
out of the tapped tile (FLIP), seeded with the tile's current frame so it isn't black while the new
stream connects; closing it runs the same trip backwards and fades the doors and windows back in.
All of it is skipped with reduced motion.

On the Kitchen Display and the Echo a sheet grows out of where it was tapped instead
(`_growSheets`, run from `updated()` once per new `.scrim > .sheet`): a capture-phase `pointerdown`
listener keeps the last tap (`LAST_TAP`), and a sheet that appears within 1.5 s of it starts at that
point at 20 % size and grows to its place (0.44 s) while the scrim's shade fades in; with no recent
tap it rises 40 px. `_closeSheet` there shrinks the top sheet back into the same point (0.26 s,
`_shrinkSheet`) before applying the close. That covers the pop-ups, light sheets and the speaker
picker, and the tablet's own sheets (player, timer picker, add to dinner, dinner picker), whose
closers go through `shut()` in `www/tablet.js`. The same curve (`cubic-bezier(0.32, 0.72, 0, 1)`) runs the page
swipe (`.sw-track`, 0.34 s), the Rooms page's chips (`pickRoom` slides the new room in from the
side of the chip that was tapped, 0.38 s) and the detail pop-ups' 24 hours / 7 days tabs
(`_zoomGraph`: the new graph starts stretched or squeezed so its last 24 hours sit where the old
one drew them, then eases to its own scale, 0.52 s; it waits for the history to load). Tiles,
scene squares, room light buttons and the Echo's control tiles fade their on/off colours over
0.25 s instead of flipping.

Numbers that change count to their new value over 0.5 s instead of jumping: `count(v, dp)` in
`www/tablet.js` renders `<meridian-num>` (heat pump reading and setpoint, air readings, the detail
pop-up's big number). The first value shows at once. Volume percentages just change (since
0.50.3, at Cameron's ask).

On the Kitchen Display and the Echo, the sunset and sunrise switch between light and dark is a
1.6 s cross-fade of the whole page (`fadeScheme`, the browser's View Transitions); the cards that
copy the Echo shell's scheme (`SCHEME_FOLLOWERS`) redraw inside the same fade. The first scheme
after loading lands without one, and a browser without View Transitions just switches. The tablet's centred pop-up CSS no longer pins
`transform: none !important`, which beat the animations (and a swipe-down now drags it first).

A new door or window
sensor only has to join the group. `security:` can also be an object that overrides `cameras` or
`mode`.

On the Kitchen Display the same entry adds a **Security** chip after the rooms on the Rooms page
(`securityRoom` in `www/tablet.js`): every door and window as scene-sized squares (orange when
open; tapping one opens its door/window detail pop-up), then each camera as a light-sized square
with its live picture; tapping a camera opens it big in a pop-up (`openCam`, pop-up section type
`camera`). Both grow out of the square that was tapped.

## Count pills

A `status` entry with `count: true` is always shown and drawn last, after the air readings: the
entity's number (hours as "53h 45m" when its unit is `h`), the name in small type, and the whole
pill tinted with `color`. The phone Show has one for GTA VI play time (`#f2549b`, the game's pink)
on `sensor.gta_vi_play_time`, a command_line sensor in `configuration.yaml` that runs
`tools/ha/psn_playtime.py` every 15 minutes. That script reads the PlayStation Network
integration's NPSSO from `core.config_entries` and asks Sony's played-games list, so a PSN re-auth
fixes it too. Sony only updates the time when a session ends.

Its pop-up is a `game` section (`_popGame`, `{"type": "game", "entity": ..., "color": ...}`):
cover art and total, this week (from Monday) against the total, when it was last played, a bar per
day for the last 7 days, and the game's trophies by grade with Sony's completion percentage. The
days come from the recorder's long-term statistics (`recorder/statistics_during_period`, period
hour, types change and state), so they only start from 2026-11-24, when the sensor was made; play
Sony added since the last compiled hour is counted into today. The script also
returns `image` (the game's art) and `trophies` (Sony's `/trophy/v1/users/me/trophyTitles`).

Sony can't tell a new playthrough from carrying on, so they are listed by hand:
`playthroughs: [{ "name", "start" (ISO time), "at" (total hours when it started), "color" }]` on
the section. The first playthrough runs from the start in the section's `color`. The pop-up opens
on the latest; swiping the cover tile (or tapping the dots under it) moves between them, and each
has its own hours, accent colour, this-week figure and bars (an hour counts for the playthrough
that had started by its end). Trophies stay account-wide. GTA VI's second playthrough started
2026-12-02 18:05 at 95.579 h, in sky blue `#4cc3f0`. The game's count pill and the pop-up's icon take the shown
playthrough's colour; the choice is kept per browser (`meridian-gm-pt` in localStorage).

## Playback bar

`wave()` in `www/tablet.js`: the played part is always a wave (it drifts while playing and holds
still when paused), an upright playhead line (`.wv s`, 4px, a little taller than the wave) marks
the position, then the plain track. The wave is `<meridian-wave>`, an SVG line with round caps
redrawn every frame while playing (one wavelength every 2 s; a single shared animation-frame
loop, stopped when nothing plays). It eases flat over half a wavelength at both ends, so its
round start sits still on the centre line and it meets the playhead mid-height. `--wv-h` sets
the height (wavelength 2.5×, amplitude 0.18×) and `--wv-line` the stroke.

On the Kitchen Display, next and back go to a player's `native` entity (`tablet_players` in
`show.py`) whenever its Music Assistant player isn't playing its own queue: MA can't skip a
Spotify Connect or AirPlay stream ("The command to the player failed").

## Traps

- HA's history API returns **one day** unless you pass `end_time`. Graphs that stop short are
  this, not the recorder.
- Lights and heat pump are in use at home: when testing, stub service calls
  (`card._call = ...`) instead of really tapping.
- **A cast loads the page from cast.home-assistant.io.** Any `/local/...` or `/api/...` path
  must go through `this._u()` (makes it absolute with `hass.hassUrl`), or it points at
  Google's server and the image comes up blank.
- Under 680px tall the compact layout kicks in; the heat pump card is the tightest fit.
- **The timer and alarm digits are sized from the font's widths** (`_ckFit`: Ember Display
  800 digits are 0.6em, colons 0.31em). Change the display font and those numbers must change.
- The amp's inputs (`INPUTS`) show an icon on a light accent tint instead of artwork.
- **Screenshots for this public repo use placeholders.** The calendar, shopping list and photo
  are faked in the page before capture, and HA's sidebar is cropped off (it shows the
  signed-in user's picture).

## The bedroom Echo (room screen)

Since 0.43.0 the Echo runs the kitchen's card as one room's screen: `ECHO` in `show.py`, saved by
`./deploy.py echo` to `master-bedroom-echo-show` (one panel view, `show`; Kiosk Satellite's start URL
points at it). `room: "Bedroom"` swaps the strip's pages for three built from the kitchen's pieces,
swiping Climate | Main | Media:

- **Main:** the date (tap: What's on, the kitchen calendar's list as a sheet) beside the room's
  lights (with the "n on" count; All Bedroom is the all-off) and `room_scenes`. Lights and Scenes
  stretch to the date card's height. A `room_scenes` entry can be a light, a switch, a
  script/scene/input_boolean, or a `climate.*`, which is the Heat pump tile.
- **Climate:** the room's four readings large (tap for the 24-hour graph), then its switches and the
  Heat pump tile.
- **Media:** `room_player` only, the kitchen's now playing card with squircle buttons, and the first
  four playlists (they play on the room's `speakers`).
- **Heat pump tile:** opens the kitchen's heat pump card as a sheet; its › opens fan speed and swing.

Idle, photos and the night clock are Kiosk Satellite's screensaver, and full-screen now playing is its
Sendspin player (`sendspin.fullscreen`, split with the queue), as on the kitchen. The native
Meridian Echo views this replaced are backed up in
`~/.config/ha/master-bedroom-echo-show.before-room-screen-2026-11-25.json`.
