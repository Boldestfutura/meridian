// Open-Meteo dressed up as the BoM integration's entities, so code that reads the BoM sensors keeps
// working without them. Two users:
//   - the weather page away from home (www/weather-page.js), for wherever the viewer's phone is
//   - every weather view while BoM is unavailable (www/weather.js and the weather page at home).
//     Since 2026-12-09 the Bureau 403s the integration's legacy API (bremor/bureau_of_meteorology #385).
// openMeteo(lat, lon, cfg) resolves to { states, hourly, daily }: `states` keyed by the same entity
// ids the BoM integration uses (cfg.weather, sensor.<cfg.observations>_<kind>,
// sensor.<cfg.forecast>_<kind>_0), and hourly/daily in HA's weather/subscribe_forecast shape.
// No warnings, no fire danger, no "rain since 9 am" (Open-Meteo has today's total instead).

// Open-Meteo's WMO weather codes as HA conditions
export const WMO = (c) => c === 0 ? "sunny" : c <= 2 ? "partlycloudy" : c === 3 ? "cloudy" : c <= 48 ? "fog"
  : [65, 82].includes(c) ? "pouring" : [66, 67].includes(c) ? "snowy-rainy" : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snowy"
  : c >= 95 ? "lightning-rainy" : c >= 51 ? "rainy" : "cloudy";
// ...and as BoM icon descriptors, which the morning screen's sky and labels are keyed on
const DESC = { sunny: "sunny", partlycloudy: "partly_cloudy", cloudy: "cloudy", fog: "fog", rainy: "shower", pouring: "rain",
  "lightning-rainy": "storm", snowy: "snow", "snowy-rainy": "snow" };
const SHORT = { sunny: "Sunny", partlycloudy: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", rainy: "Showers", pouring: "Rain",
  "lightning-rainy": "Storms", snowy: "Snow", "snowy-rainy": "Sleet" };
export const uvWord = (u) => u == null ? "" : u < 3 ? "Low" : u < 6 ? "Moderate" : u < 8 ? "High" : u < 11 ? "Very High" : "Extreme";
const POINTS16 = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

export async function openMeteo(lat, lon, cfg) {
  const q = new URLSearchParams({ latitude: (+lat).toFixed(3), longitude: (+lon).toFixed(3), timezone: "auto", forecast_days: 8, wind_speed_unit: "kmh",
    current: "uv_index,temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure,precipitation",
    hourly: "temperature_2m,weather_code,precipitation_probability,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m,uv_index",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,sunrise,sunset,uv_index_max" });
  const res = await fetch("https://api.open-meteo.com/v1/forecast?" + q);
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const r = await res.json();
  const c = r.current, H = r.hourly, D = r.daily;
  // Open-Meteo's times are local wall-clock without an offset; turn them into real instants
  const off = (r.utc_offset_seconds || 0) * 1000;
  const iso = (t) => new Date(Date.parse(t + "Z") - off).toISOString();
  const st = (state, attributes = {}) => ({ state: state == null ? "unknown" : String(state), attributes });
  const obs = (k, v) => [`sensor.${cfg.observations}_${k}`, st(v)];
  const fc = (k, v) => [`sensor.${cfg.forecast}_${k}_0`, st(v)];
  // Open-Meteo calls a day with a trace of drizzle "rainy" even at a 0% chance; BoM wouldn't
  const dry = (cond, p) => ["rainy", "pouring"].includes(cond) && p != null && p < 20 ? "cloudy" : cond;
  const cond0 = dry(WMO(D.weather_code[0]), D.precipitation_probability_max[0]), uv = D.uv_index_max[0];
  // UV cover-up window: today's hours at UV 3 or more, as BoM gives it
  const today = D.time[0], uvHours = H.time.map((t, i) => [t, H.uv_index[i]]).filter(([t, u]) => t.startsWith(today) && u >= 3);
  const uvS = uvHours.length ? iso(uvHours[0][0]) : null;
  const uvE = uvHours.length ? new Date(Date.parse(iso(uvHours[uvHours.length - 1][0])) + 3600e3).toISOString() : null;
  const mm = D.precipitation_sum[0];
  const states = Object.fromEntries([
    [cfg.weather, st(WMO(c.weather_code), { temperature: c.temperature_2m })],
    cfg.hourly ? [cfg.hourly, st(WMO(c.weather_code), { temperature: c.temperature_2m })] : null,
    cfg.detail ? [cfg.detail, st("", { pressure: c.surface_pressure })] : null,
    obs("temp", c.temperature_2m), obs("temp_feels_like", c.apparent_temperature), obs("humidity", c.relative_humidity_2m),
    obs("dew_point", c.dew_point_2m), obs("wind_speed_kilometre", c.wind_speed_10m), obs("gust_speed_kilometre", c.wind_gusts_10m),
    [`sensor.${cfg.observations}_wind_direction`, st(POINTS16[Math.round(c.wind_direction_10m / 22.5) % 16])],
    fc("astronomical_sunrise_time", iso(D.sunrise[0])), fc("astronomical_sunset_time", iso(D.sunset[0])),
    fc("temp_max", D.temperature_2m_max[0]), fc("temp_min", D.temperature_2m_min[0]),
    fc("icon_descriptor", DESC[cond0] || "cloudy"), fc("short_text", SHORT[cond0] || "Cloudy"),
    fc("uv_max_index", uv == null ? null : Math.round(uv)), fc("uv_category", uvWord(uv)),
    fc("uv_start_time", uvS), fc("uv_end_time", uvE),
    fc("uv_now", c.uv_index == null ? null : Math.round(c.uv_index)),        // not a BoM sensor: BoM has no live UV
    fc("rain_chance", D.precipitation_probability_max[0]),
    fc("rain_amount_range", mm == null ? null : mm < 0.5 ? "0" : String(Math.round(mm))),
    obs("rain_since_9am", mm),
  ].filter(Boolean));
  return { states,
    hourly: H.time.map((t, i) => ({ datetime: iso(t), condition: WMO(H.weather_code[i]), temperature: H.temperature_2m[i],
      precipitation_probability: H.precipitation_probability[i], precipitation: H.precipitation[i],
      wind_speed: H.wind_speed_10m[i], wind_gust_speed: H.wind_gusts_10m[i], wind_bearing: H.wind_direction_10m[i] })),
    daily: D.time.map((t, i) => ({ datetime: iso(t + "T00:00"), condition: WMO(D.weather_code[i]), temperature: D.temperature_2m_max[i],
      templow: D.temperature_2m_min[i], precipitation_probability: D.precipitation_probability_max[i], precipitation: D.precipitation_sum[i] })) };
}

// Is the BoM integration down? Its weather entity is the canary: missing or unavailable.
export const bomDown = (hass, entity) => { const w = hass && hass.states[entity]; return !w || w.state === "unavailable"; };
