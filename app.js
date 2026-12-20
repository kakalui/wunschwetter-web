import L from "leaflet";
import "leaflet/dist/leaflet.css";

const CARTO_API_KEY = String((typeof window !== "undefined" && window.WUNSCHWETTER_CARTO_KEY) || localStorage.getItem("wunschwetter_carto_key") || "")
  .trim()
  .replace(/^['"]+|['"]+$/g, "")
  .replace(/^(?:CARTO_API_KEY|VITE_CARTO_API_KEY|key)\s*=\s*/i, "")
  .trim();

const MODELS = [
  { id: "icon_eu", label: "DWD ICON-EU", color: "#005eb8" },
  { id: "ecmwf_ifs025", label: "ECMWF 0.25°", color: "#0f766e" },
  { id: "gfs_seamless", label: "NOAA GFS", color: "#ea580c" },
  { id: "ukmo_seamless", label: "UKMO", color: "#7c3aed" }
];

const STORAGE_KEY = "wunschwetter_last_location_v2";
const THEME_KEY = "wunschwetter_theme_v2";
const REV_CACHE_KEY = "wunschwetter_revgeo_cache_v1";
const TEMP_CACHE_TTL_MS = 20 * 60 * 1000;
const REV_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const DEFAULT_LOCATION = { name: "Frankfurt am Main", lat: 50.1109, lon: 8.6821 };

const state = {
  location: loadSavedLocation() || { ...DEFAULT_LOCATION },
  activeModels: new Set(MODELS.map((m) => m.id)),
  modelData: {},
  metaData: null,
  rawLoaded: false,
  requestId: 0
};

const radar = {
  map: null,
  baseLayer: null,
  marker: null,
  mode: "rain",
  host: "https://tilecache.rainviewer.com",
  frames: [],
  layers: [],
  activeLayer: null,
  currentIndex: 0,
  playTimer: null,
  isPlaying: false,
  tempOverlay: null,
  tempMarkers: null,
  tempCache: new Map(),
  rainRequestId: 0,
  tempRequestId: 0
};

let weatherController = null;
let searchController = null;
let rainController = null;
let tempController = null;
let lastNominatimTs = 0;
let lastChartData = [];

const $ = (id) => document.getElementById(id);

const ICON_MOON = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const ICON_SUN = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

function isValidCoord(lat, lon) {
  return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}

function validNumbers(values) {
  return values.filter((v) => typeof v === "number" && Number.isFinite(v));
}

function avg(arr) {
  const v = validNumbers(arr);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
}

function minOrNull(arr) {
  const v = validNumbers(arr);
  return v.length ? Math.min(...v) : null;
}

function maxOrNull(arr) {
  const v = validNumbers(arr);
  return v.length ? Math.max(...v) : null;
}

function fmtNum(val, decimals = 1) {
  return Number.isFinite(val) ? val.toFixed(decimals).replace(".", ",") : "–";
}

function fmtRound(val, unit = "") {
  return Number.isFinite(val) ? `${Math.round(val)}${unit}` : "–";
}

function loadSavedLocation() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (p && isValidCoord(Number(p.lat), Number(p.lon)) && typeof p.name === "string" && p.name.trim()) {
      return { name: p.name.trim(), lat: Number(p.lat), lon: Number(p.lon) };
    }
    localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
  return null;
}

function saveLocation(loc) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(loc)); } catch (_) {}
}

function showBanner(type, msg) {
  const el = type === "error" ? $("errorBanner") : $("noticeBanner");
  if (!msg) {
    el.className = "banner " + (type === "error" ? "error" : "warn");
    el.textContent = "";
    return;
  }
  el.className = `banner ${type} show`;
  el.textContent = msg;
}

function clearBanners() {
  showBanner("warn", "");
  showBanner("error", "");
}

function getBaseTileUrl(theme) {
  if (!CARTO_API_KEY) return null;
  const style = theme === "dark" ? "dark_all" : "light_all";
  return `https://basemaps.cartocdn.com/rastertiles/${style}/{z}/{x}/{y}.png?key=${encodeURIComponent(CARTO_API_KEY)}`;
}

function updateBaseMapLayer(theme) {
  if (!radar.map) return;
  const url = getBaseTileUrl(theme);
  if (!url) {
    $("radarStatusPill").textContent = "CARTO-API-Key fehlt (Build-Secret setzen)";
    return;
  }
  if (radar.baseLayer && radar.map.hasLayer(radar.baseLayer)) {
    radar.map.removeLayer(radar.baseLayer);
  }
  radar.baseLayer = L.tileLayer(url, {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap contributors, &copy; CARTO"
  }).addTo(radar.map);
  radar.baseLayer.bringToBack();
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  const resolved = isDark ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", resolved);
  $("themeBtn").innerHTML = isDark ? ICON_SUN : ICON_MOON;
  $("themeBtn").title = isDark ? "Light Mode aktivieren" : "Dark Mode aktivieren";
  $("metaThemeColor").setAttribute("content", isDark ? "#0f172a" : "#0052A5");
  updateBaseMapLayer(resolved);
  try { localStorage.setItem(THEME_KEY, resolved); } catch (_) {}
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
  applyTheme(saved === "light" ? "light" : "dark");
}

$("themeBtn").onclick = () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
};

initTheme();

function weatherGroup(code) {
  if (!Number.isFinite(code)) return null;
  if (code === 0 || code === 1) return { key: "clear", sev: 1 };
  if (code === 2) return { key: "partly", sev: 2 };
  if (code === 3) return { key: "cloudy", sev: 3 };
  if (code === 45 || code === 48) return { key: "fog", sev: 4 };
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { key: "rain", sev: 5 };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { key: "snow", sev: 6 };
  if ([95, 96, 99].includes(code)) return { key: "thunder", sev: 7 };
  return { key: "other", sev: 3 };
}

function modeCode(arr) {
  const valid = validNumbers(arr);
  if (!valid.length) return null;
  const groups = new Map();
  for (const code of valid) {
    const g = weatherGroup(code);
    if (!g) continue;
    const entry = groups.get(g.key) || { count: 0, sev: g.sev, codes: new Map() };
    entry.count++;
    entry.codes.set(code, (entry.codes.get(code) || 0) + 1);
    groups.set(g.key, entry);
  }
  let bestGroup = null;
  for (const g of groups.values()) {
    if (!bestGroup || g.count > bestGroup.count || (g.count === bestGroup.count && g.sev > bestGroup.sev)) {
      bestGroup = g;
    }
  }
  if (!bestGroup) return null;
  let bestCode = null;
  let bestCodeCount = -1;
  for (const [code, cnt] of bestGroup.codes.entries()) {
    if (cnt > bestCodeCount || (cnt === bestCodeCount && code > bestCode)) {
      bestCode = code;
      bestCodeCount = cnt;
    }
  }
  return bestCode;
}

function weatherText(code) {
  if (!Number.isFinite(code)) return "Keine Daten";
  if (code === 0) return "Klar";
  if (code === 1) return "Überwiegend klar";
  if (code === 2) return "Teilweise bewölkt";
  if (code === 3) return "Bedeckt";
  if (code === 45 || code === 48) return "Nebel";
  if ([51, 53, 55, 56, 57].includes(code)) return "Nieselregen";
  if ([61, 63, 65, 66, 67].includes(code)) return "Regen";
  if ([71, 73, 75, 77].includes(code)) return "Schnee";
  if ([80, 81, 82].includes(code)) return "Regenschauer";
  if ([85, 86].includes(code)) return "Schneeschauer";
  if ([95, 96, 99].includes(code)) return "Gewitter";
  return "Wechselhaft";
}

function weatherSvg(code, isDay = true) {
  const night = isDay === 0 || isDay === false;
  if (!Number.isFinite(code)) {
    return `<svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="32" cy="32" r="18" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 5"/><line x1="22" y1="32" x2="42" y2="32" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/></svg>`;
  }
  if (code === 0 || code === 1) {
    if (night) {
      return `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M39 14a18 18 0 1 0 11 32 14 14 0 1 1-11-32z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="18" r="2" fill="#e2e8f0"/><circle cx="51" cy="28" r="1.4" fill="#cbd5e1"/></svg>`;
    }
    return `<svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="32" cy="32" r="14" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/><g stroke="#f59e0b" stroke-width="3" stroke-linecap="round"><line x1="32" y1="6" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="58"/><line x1="6" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="58" y2="32"/><line x1="13" y1="13" x2="18" y2="18"/><line x1="46" y1="46" x2="51" y2="51"/><line x1="51" y1="13" x2="46" y2="18"/><line x1="18" y1="46" x2="13" y2="51"/></g></svg>`;
  }
  if (code === 2) {
    if (night) {
      return `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M29 12a11 11 0 1 0 7 19 9 9 0 1 1-7-19z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.8" stroke-linejoin="round"/><path d="M22 46h24a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-1 18z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/></svg>`;
    }
    return `<svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="24" cy="24" r="10" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/><path d="M22 46h24a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-1 18z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/></svg>`;
  }
  if (code === 3 || code === 45 || code === 48) {
    return `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M16 44h32a11 11 0 0 0 1-22 14 14 0 0 0-26-5 10 10 0 0 0-7 27z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/></svg>`;
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M16 38h32a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-9 24z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><g fill="#38bdf8"><circle cx="24" cy="48" r="2.8"/><circle cx="34" cy="52" r="2.8"/><circle cx="43" cy="47" r="2.8"/></g></svg>`;
  }
  if ([95, 96, 99].includes(code)) {
    return `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M16 36h32a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-9 24z" fill="#94a3b8" stroke="#475569" stroke-width="2"/><polygon points="34,36 24,50 32,50 28,60 42,44 34,44" fill="#f59e0b"/></svg>`;
  }
  return `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M16 38h32a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-9 24z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><g stroke="#0284c7" stroke-width="3" stroke-linecap="round"><line x1="23" y1="45" x2="20" y2="54"/><line x1="33" y1="45" x2="30" y2="54"/><line x1="43" y1="45" x2="40" y2="54"/></g></svg>`;
}

function initRadarMap(loc) {
  if (!radar.map) {
    radar.map = L.map("radarMap", {
      center: [loc.lat, loc.lon],
      zoom: 7,
      minZoom: 4,
      maxZoom: 12,
      zoomControl: true
    });
    updateBaseMapLayer(document.documentElement.getAttribute("data-theme") || "dark");
    radar.tempMarkers = L.layerGroup().addTo(radar.map);
  } else {
    radar.map.setView([loc.lat, loc.lon], radar.map.getZoom(), { animate: true });
  }
  if (radar.marker) {
    radar.marker.setLatLng([loc.lat, loc.lon]).bindPopup(`<strong>${escapeHtml(loc.name)}</strong>`);
  } else {
    radar.marker = L.circleMarker([loc.lat, loc.lon], {
      radius: 7, fillColor: "#3b82f6", color: "#ffffff", weight: 2.5, opacity: 1, fillOpacity: 1
    }).addTo(radar.map).bindPopup(`<strong>${escapeHtml(loc.name)}</strong>`);
  }
  setTimeout(() => { if (radar.map) radar.map.invalidateSize(); }, 200);
}

function stopRadarAnimation() {
  if (radar.playTimer) {
    clearInterval(radar.playTimer);
    radar.playTimer = null;
  }
  radar.isPlaying = false;
  $("radarPlayBtn").textContent = "▶";
}

function clearRainLayers() {
  if (!radar.map) return;
  if (radar.activeLayer && radar.map.hasLayer(radar.activeLayer)) {
    radar.map.removeLayer(radar.activeLayer);
  }
  radar.activeLayer = null;
}

function clearTempLayers() {
  if (!radar.map) return;
  if (radar.tempOverlay && radar.map.hasLayer(radar.tempOverlay)) {
    radar.map.removeLayer(radar.tempOverlay);
  }
  radar.tempOverlay = null;
  if (radar.tempMarkers) radar.tempMarkers.clearLayers();
}

function formatRadarTime(unixSec) {
  const dt = new Date(unixSec * 1000);
  return `${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")} Uhr`;
}

function showRadarFrame(index) {
  if (!radar.frames.length || !radar.map) return;
  radar.currentIndex = Math.max(0, Math.min(index, radar.frames.length - 1));
  $("radarSlider").value = String(radar.currentIndex);
  const frame = radar.frames[radar.currentIndex];
  $("radarTimeLabel").textContent = formatRadarTime(frame.time);
  if (CARTO_API_KEY) {
    $("radarStatusPill").textContent = `Regenradar • ${formatRadarTime(frame.time)}`;
  }
  const nextLayer = radar.layers[radar.currentIndex];
  if (radar.activeLayer && radar.activeLayer !== nextLayer && radar.map.hasLayer(radar.activeLayer)) {
    radar.map.removeLayer(radar.activeLayer);
  }
  if (!radar.map.hasLayer(nextLayer)) {
    nextLayer.addTo(radar.map);
  }
  radar.activeLayer = nextLayer;
}

async function loadRainRadar() {
  if (!radar.map) return;
  if (rainController) rainController.abort();
  rainController = new AbortController();
  const reqId = ++radar.rainRequestId;
  if (radar.mode === "rain" && CARTO_API_KEY) $("radarStatusPill").textContent = "Lade Regenradar…";

  try {
    const res = await fetch("https://api.rainviewer.com/public/weather-maps.json", {
      cache: "no-store",
      signal: rainController.signal
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (reqId !== radar.rainRequestId) return;
    const past = Array.isArray(data?.radar?.past) ? data.radar.past : [];
    if (!past.length) throw new Error("Keine Radarbilder");
    clearRainLayers();
    radar.host = data.host || "https://tilecache.rainviewer.com";
    radar.frames = past;
    radar.layers = past.map((f) =>
      L.tileLayer(`${radar.host}${f.path}/256/{z}/{x}/{y}/2/1_1.png`, {
        tileSize: 256,
        opacity: 0.72,
        maxNativeZoom: 7,
        maxZoom: 12,
        zIndex: 10
      })
    );
    const slider = $("radarSlider");
    slider.min = "0";
    slider.max = String(past.length - 1);
    radar.currentIndex = past.length - 1;
    if (radar.mode === "rain") showRadarFrame(radar.currentIndex);
  } catch (err) {
    if (err?.name === "AbortError" || reqId !== radar.rainRequestId) return;
    if (radar.mode === "rain" && CARTO_API_KEY) $("radarStatusPill").textContent = "Regenradar nicht erreichbar";
  }
}

function tempToRgb(t) {
  const stops = [
    { t: -10, r: 29, g: 78, b: 216 },
    { t: 0, r: 56, g: 189, b: 248 },
    { t: 10, r: 34, g: 197, b: 94 },
    { t: 18, r: 250, g: 204, b: 21 },
    { t: 25, r: 249, g: 115, b: 22 },
    { t: 35, r: 220, g: 38, b: 38 }
  ];
  if (t <= stops[0].t) return [stops[0].r, stops[0].g, stops[0].b];
  if (t >= stops[stops.length - 1].t) {
    const l = stops[stops.length - 1];
    return [l.r, l.g, l.b];
  }
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (t >= a.t && t <= b.t) {
      const f = (t - a.t) / (b.t - a.t);
      return [
        Math.round(a.r + (b.r - a.r) * f),
        Math.round(a.g + (b.g - a.g) * f),
        Math.round(a.b + (b.b - a.b) * f)
      ];
    }
  }
  return [34, 197, 94];
}

function contrastText(r, g, b) {
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.58 ? "#0f172a" : "#ffffff";
}

function buildHeatmapDataUrl(grid, rows, cols) {
  const W = 120;
  const H = 120;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    const gy = (y / (H - 1)) * (rows - 1);
    const y0 = Math.floor(gy);
    const y1 = Math.min(rows - 1, y0 + 1);
    const fy = gy - y0;
    for (let x = 0; x < W; x++) {
      const gx = (x / (W - 1)) * (cols - 1);
      const x0 = Math.floor(gx);
      const x1 = Math.min(cols - 1, x0 + 1);
      const fx = gx - x0;
      const samples = [grid[y0][x0], grid[y0][x1], grid[y1][x0], grid[y1][x1]];
      const idx = (y * W + x) * 4;
      if (samples.some((v) => !Number.isFinite(v))) {
        img.data[idx + 3] = 0;
        continue;
      }
      const top = grid[y0][x0] + (grid[y0][x1] - grid[y0][x0]) * fx;
      const bot = grid[y1][x0] + (grid[y1][x1] - grid[y1][x0]) * fx;
      const [r, g, b] = tempToRgb(top + (bot - top) * fy);
      img.data[idx] = r;
      img.data[idx + 1] = g;
      img.data[idx + 2] = b;
      img.data[idx + 3] = 128;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

function renderTempOverlay(entry) {
  clearTempLayers();
  radar.tempOverlay = L.imageOverlay(entry.dataUrl, entry.bounds, {
    opacity: 0.78,
    interactive: false
  }).addTo(radar.map);
  for (const m of entry.markers) {
    const [red, grn, blu] = tempToRgb(m.temp);
    const fg = contrastText(red, grn, blu);
    const icon = L.divIcon({
      className: "",
      html: `<div class="temp-pin-badge" style="background:rgb(${red},${grn},${blu});color:${fg};">${Math.round(m.temp)}°</div>`,
      iconSize: [38, 22],
      iconAnchor: [19, 11]
    });
    L.marker([m.lat, m.lon], { icon, interactive: false }).addTo(radar.tempMarkers);
  }
  if (CARTO_API_KEY) {
    const ageMin = Math.max(0, Math.round((Date.now() - entry.ts) / 60000));
    $("radarStatusPill").textContent = ageMin === 0 ? "Temperaturkarte • Live" : `Temperaturkarte • vor ${ageMin} Min.`;
  }
}

async function loadTemperatureRadar(loc, force = false) {
  if (!radar.map) return;
  const key = `${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}`;
  const cached = radar.tempCache.get(key);
  if (!force && cached && Date.now() - cached.ts < TEMP_CACHE_TTL_MS) {
    if (radar.mode === "temp") renderTempOverlay(cached);
    return;
  }
  clearTempLayers();
  if (tempController) tempController.abort();
  tempController = new AbortController();
  const reqId = ++radar.tempRequestId;
  if (radar.mode === "temp" && CARTO_API_KEY) $("radarStatusPill").textContent = "Lade Temperaturraster…";

  const rows = 5;
  const cols = 5;
  const latSpan = 2.0;
  const lonSpan = 3.0;
  const lats = [];
  const lons = [];
  const points = [];
  for (let r = 0; r < rows; r++) {
    const lat = loc.lat + latSpan - (r / (rows - 1)) * (latSpan * 2);
    for (let c = 0; c < cols; c++) {
      const lon = loc.lon - lonSpan + (c / (cols - 1)) * (lonSpan * 2);
      lats.push(lat.toFixed(4));
      lons.push(lon.toFixed(4));
      points.push({ r, c, lat, lon });
    }
  }
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats.join(",")}&longitude=${lons.join(",")}&current=temperature_2m&timezone=auto`;
    const res = await fetch(url, { signal: tempController.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (reqId !== radar.tempRequestId) return;
    const arr = Array.isArray(data) ? data : [data];
    const grid = Array.from({ length: rows }, () => Array(cols).fill(null));
    points.forEach((p, idx) => {
      const val = arr[idx]?.current?.temperature_2m;
      grid[p.r][p.c] = Number.isFinite(val) ? val : null;
    });
    const markers = [];
    for (let r = 0; r < rows; r += 2) {
      for (let c = 0; c < cols; c += 2) {
        const p = points[r * cols + c];
        const temp = grid[r][c];
        if (Number.isFinite(temp)) markers.push({ lat: p.lat, lon: p.lon, temp });
      }
    }
    const entry = {
      dataUrl: buildHeatmapDataUrl(grid, rows, cols),
      bounds: [
        [loc.lat - latSpan, loc.lon - lonSpan],
        [loc.lat + latSpan, loc.lon + lonSpan]
      ],
      markers,
      ts: Date.now()
    };
    radar.tempCache.set(key, entry);
    if (radar.mode === "temp") renderTempOverlay(entry);
  } catch (err) {
    if (err?.name === "AbortError" || reqId !== radar.tempRequestId) return;
    if (radar.mode === "temp" && CARTO_API_KEY) $("radarStatusPill").textContent = "Temperaturkarte nicht erreichbar";
  }
}

function setRadarMode(mode) {
  radar.mode = mode;
  $("tabRain").classList.toggle("active", mode === "rain");
  $("tabTemp").classList.toggle("active", mode === "temp");
  $("rainControls").style.display = mode === "rain" ? "flex" : "none";
  $("rainLegend").style.display = mode === "rain" ? "block" : "none";
  $("tempLegend").style.display = mode === "temp" ? "block" : "none";
  $("radarSub").textContent = mode === "rain" ? "Regenradar (2h)" : "Temperatur-Heatmap";
  if (mode === "rain") {
    clearTempLayers();
    if (radar.frames.length) showRadarFrame(radar.currentIndex);
    else loadRainRadar();
  } else {
    stopRadarAnimation();
    clearRainLayers();
    loadTemperatureRadar(state.location);
  }
}

$("tabRain").onclick = () => setRadarMode("rain");
$("tabTemp").onclick = () => setRadarMode("temp");
$("radarSlider").addEventListener("input", (e) => {
  stopRadarAnimation();
  showRadarFrame(parseInt(e.target.value, 10));
});
$("radarPlayBtn").onclick = () => {
  if (!radar.frames.length) return;
  if (radar.isPlaying) {
    stopRadarAnimation();
    return;
  }
  radar.isPlaying = true;
  $("radarPlayBtn").textContent = "❚❚";
  radar.playTimer = setInterval(() => {
    showRadarFrame((radar.currentIndex + 1) % radar.frames.length);
  }, 650);
};

async function fetchWithTimeout(url, parentSignal, ms = 12000) {
  const controller = new AbortController();
  const onParentAbort = () => controller.abort();
  if (parentSignal) {
    if (parentSignal.aborted) controller.abort();
    else parentSignal.addEventListener("abort", onParentAbort, { once: true });
  }
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
    if (parentSignal) parentSignal.removeEventListener("abort", onParentAbort);
  }
}

function isValidModelPayload(data) {
  return Boolean(
    data &&
    typeof data.current === "object" &&
    Array.isArray(data.hourly?.time) &&
    Array.isArray(data.daily?.time)
  );
}

async function fetchSingleModel(lat, lon, modelId, parentSignal) {
  const current = "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m";
  const hourly = "temperature_2m,precipitation,weather_code";
  const daily = "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum";
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=${current}&hourly=${hourly}&daily=${daily}&timezone=auto&forecast_days=14&models=${encodeURIComponent(modelId)}`;
  return fetchWithTimeout(url, parentSignal);
}

async function fetchMetaForecast(lat, lon, parentSignal) {
  const current = "is_day";
  const hourly = "precipitation_probability,is_day";
  const daily = "precipitation_probability_max,uv_index_max,sunrise,sunset";
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=${current}&hourly=${hourly}&daily=${daily}&timezone=auto&forecast_days=14`;
  return fetchWithTimeout(url, parentSignal);
}

async function loadWeather(loc) {
  if (!loc || !isValidCoord(Number(loc.lat), Number(loc.lon))) {
    showBanner("error", "Ungültige Koordinaten. Bitte wähle einen Ort über die Suche.");
    return;
  }
  if (weatherController) weatherController.abort();
  weatherController = new AbortController();
  const requestId = ++state.requestId;

  loc = { name: String(loc.name || "Unbekannter Ort").trim(), lat: Number(loc.lat), lon: Number(loc.lon) };
  state.location = loc;
  saveLocation(loc);
  $("searchInput").value = loc.name;
  $("refreshIcon").classList.add("spin");
  $("liveDot").className = "live-dot";
  $("statusText").textContent = "Lade Modelle…";
  showBanner("error", "");
  if (!state.rawLoaded) {
    $("loadingBox").style.display = "block";
    $("content").style.display = "none";
  }

  const [results, metaResult] = await Promise.all([
    Promise.allSettled(MODELS.map((m) => fetchSingleModel(loc.lat, loc.lon, m.id, weatherController.signal))),
    fetchMetaForecast(loc.lat, loc.lon, weatherController.signal)
      .then((value) => ({ status: "fulfilled", value }))
      .catch((reason) => ({ status: "rejected", reason }))
  ]);

  if (requestId !== state.requestId) return;

  const newModelData = {};
  const failedLabels = [];
  let lastErr = "";
  results.forEach((r, idx) => {
    const m = MODELS[idx];
    if (r.status === "fulfilled" && isValidModelPayload(r.value)) {
      newModelData[m.id] = r.value;
    } else {
      failedLabels.push(m.label);
      if (r.status === "rejected" && r.reason?.name !== "AbortError") {
        lastErr = r.reason?.message || "Unbekannter Fehler";
      }
    }
  });

  $("refreshIcon").classList.remove("spin");
  const okCount = Object.keys(newModelData).length;
  if (okCount === 0) {
    $("liveDot").className = "live-dot err";
    $("statusText").textContent = "Offline / API-Fehler";
    $("loadingBox").style.display = "none";
    showBanner("error", `Wetterdaten konnten nicht geladen werden (${lastErr || "Netzwerkfehler"}).${state.rawLoaded ? " Letzter Stand bleibt sichtbar." : ""}`);
    return;
  }

  state.modelData = newModelData;
  state.metaData = metaResult.status === "fulfilled" ? metaResult.value : null;
  state.rawLoaded = true;

  const warnings = [];
  if (failedLabels.length) warnings.push(`Nicht verfügbar: ${failedLabels.join(", ")}.`);
  const activeAvailable = MODELS.filter((m) => state.activeModels.has(m.id) && state.modelData[m.id]);
  if (!activeAvailable.length) {
    state.activeModels = new Set(Object.keys(newModelData));
    warnings.push("Deine bisherige Modellauswahl ist an diesem Ort nicht verfügbar – alle verfügbaren Modelle wurden aktiviert.");
  }
  if (!state.metaData) {
    warnings.push("Regenwahrscheinlichkeit / UV / Sonnenzeiten (Best Match) konnten nicht geladen werden.");
  }
  showBanner("warn", warnings.join(" "));

  $("liveDot").className = "live-dot ok";
  $("statusText").textContent = `Modellabfrage (${okCount}/${MODELS.length})`;
  const now = new Date();
  $("updatedText").textContent = `Aktualisiert: ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} Uhr`;
  $("loadingBox").style.display = "none";
  $("content").style.display = "flex";

  renderAll();
  initRadarMap(loc);
  clearTempLayers();
  if (radar.mode === "rain") loadRainRadar();
  else loadTemperatureRadar(loc, false);
}

function getActiveDataList() {
  return MODELS.filter((m) => state.activeModels.has(m.id) && state.modelData[m.id]).map((m) => ({
    meta: m,
    data: state.modelData[m.id]
  }));
}

function buildHourlyIndex(modelData) {
  const map = new Map();
  const h = modelData.hourly;
  if (!h || !Array.isArray(h.time)) return map;
  for (let i = 0; i < h.time.length; i++) {
    map.set(h.time[i], {
      temp: h.temperature_2m?.[i],
      rain: h.precipitation?.[i],
      code: h.weather_code?.[i]
    });
  }
  return map;
}

function buildDailyIndex(modelData) {
  const map = new Map();
  const d = modelData.daily;
  if (!d || !Array.isArray(d.time)) return map;
  for (let i = 0; i < d.time.length; i++) {
    map.set(d.time[i], {
      min: d.temperature_2m_min?.[i],
      max: d.temperature_2m_max?.[i],
      rain: d.precipitation_sum?.[i],
      code: d.weather_code?.[i]
    });
  }
  return map;
}

function buildMetaHourlyMap(metaData) {
  const map = new Map();
  const t = metaData?.hourly?.time;
  const p = metaData?.hourly?.precipitation_probability;
  if (!Array.isArray(t) || !Array.isArray(p)) return map;
  for (let i = 0; i < t.length; i++) {
    if (Number.isFinite(p[i])) map.set(t[i], p[i]);
  }
  return map;
}

function buildMetaIsDayMap(metaData) {
  const map = new Map();
  const t = metaData?.hourly?.time;
  const d = metaData?.hourly?.is_day;
  if (!Array.isArray(t) || !Array.isArray(d)) return map;
  for (let i = 0; i < t.length; i++) {
    if (d[i] === 0 || d[i] === 1) map.set(t[i], d[i]);
  }
  return map;
}

function buildMetaDailyMap(metaData) {
  const map = new Map();
  const d = metaData?.daily;
  if (!Array.isArray(d?.time)) return map;
  for (let i = 0; i < d.time.length; i++) {
    map.set(d.time[i], {
      prob: Number.isFinite(d.precipitation_probability_max?.[i]) ? d.precipitation_probability_max[i] : null,
      uv: Number.isFinite(d.uv_index_max?.[i]) ? d.uv_index_max[i] : null,
      sunrise: typeof d.sunrise?.[i] === "string" ? d.sunrise[i] : null,
      sunset: typeof d.sunset?.[i] === "string" ? d.sunset[i] : null
    });
  }
  return map;
}

function getLocalFallbackIsoHour() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}`;
}

function renderAll() {
  const list = getActiveDataList();
  if (!list.length) return;

  const temps = validNumbers(list.map((x) => x.data.current.temperature_2m));
  const precips = validNumbers(list.map((x) => x.data.current.precipitation));
  const winds = validNumbers(list.map((x) => x.data.current.wind_speed_10m));
  const feels = validNumbers(list.map((x) => x.data.current.apparent_temperature));
  const hums = validNumbers(list.map((x) => x.data.current.relative_humidity_2m));
  const codes = validNumbers(list.map((x) => x.data.current.weather_code));

  const tAvg = avg(temps);
  const tMin = minOrNull(temps);
  const tMax = maxOrNull(temps);
  const fullSpread = tMin === null || tMax === null ? null : tMax - tMin;
  const halfSpread = fullSpread === null ? null : fullSpread / 2;
  const pMin = minOrNull(precips);
  const pMax = maxOrNull(precips);
  const pSpread = pMin === null || pMax === null ? 0 : pMax - pMin;
  const wMin = minOrNull(winds);
  const wMax = maxOrNull(winds);
  const wSpread = wMin === null || wMax === null ? 0 : wMax - wMin;
  const cMode = modeCode(codes);

  $("heroIcon").innerHTML = weatherSvg(cMode, state.metaData?.current?.is_day);
  $("heroTemp").textContent = tAvg === null ? "–°" : `${Math.round(tAvg)}°`;
  $("heroCond").textContent = weatherText(cMode);
  $("activeCountPill").textContent = `Ø aus ${list.length} ${list.length === 1 ? "Modell" : "Modellen"}`;
  $("spreadPill").textContent = tMin === null ? "Spanne: –" : `Spanne: ${fmtNum(tMin)}° – ${fmtNum(tMax)}°`;
  $("statPrecip").textContent = precips.length ? `${fmtNum(avg(precips))} mm` : "– mm";
  $("statWind").textContent = fmtRound(avg(winds), " km/h");
  $("statFeels").textContent = fmtRound(avg(feels), " °C");
  $("statHum").textContent = fmtRound(avg(hums), " %");

  const badge = $("agreementBadge");
  if (list.length < 2) {
    badge.className = "agreement-badge neutral";
    badge.textContent = "Einzelmodell aktiv";
    $("deviationText").textContent = "Kein Modellvergleich";
  } else if (halfSpread === null) {
    badge.className = "agreement-badge neutral";
    badge.textContent = "Übereinstimmung: Keine Daten";
    $("deviationText").textContent = "–";
  } else if (halfSpread > 1.6 || pSpread >= 3.0 || wSpread >= 20) {
    badge.className = "agreement-badge low";
    badge.textContent = "Übereinstimmung: Gering";
    $("deviationText").textContent = `Volle Spanne: ${fmtNum(fullSpread)} °C (±${fmtNum(halfSpread)}) • ΔRegen ${fmtNum(pSpread)} mm`;
  } else if (halfSpread > 0.7 || pSpread >= 0.8 || wSpread >= 10) {
    badge.className = "agreement-badge mid";
    badge.textContent = "Übereinstimmung: Mittel";
    $("deviationText").textContent = `Volle Spanne: ${fmtNum(fullSpread)} °C (±${fmtNum(halfSpread)})`;
  } else {
    badge.className = "agreement-badge high";
    badge.textContent = "Übereinstimmung: Hoch";
    $("deviationText").textContent = `Volle Spanne: ${fmtNum(fullSpread)} °C (±${fmtNum(halfSpread)})`;
  }

  const grid = $("modelGrid");
  grid.innerHTML = "";
  MODELS.forEach((m) => {
    const available = Boolean(state.modelData[m.id]);
    const active = state.activeModels.has(m.id) && available;
    const t = available ? state.modelData[m.id].current.temperature_2m : null;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "model-chip" + (active ? " active" : "");
    btn.disabled = !available;
    btn.innerHTML = `<span class="model-name-wrap"><span class="model-dot" style="background:${m.color}"></span><span>${escapeHtml(m.label)}</span></span><span class="model-temp">${Number.isFinite(t) ? `${fmtNum(t)}°` : "–"}</span>`;
    btn.onclick = () => {
      if (!available) return;
      if (state.activeModels.has(m.id)) {
        const activeCount = MODELS.filter((x) => state.activeModels.has(x.id) && state.modelData[x.id]).length;
        if (activeCount <= 1) return;
        state.activeModels.delete(m.id);
      } else {
        state.activeModels.add(m.id);
      }
      renderAll();
    };
    grid.appendChild(btn);
  });

  const hourlyMaps = list.map((x) => ({ meta: x.meta, map: buildHourlyIndex(x.data) }));
  const dailyMaps = list.map((x) => ({ meta: x.meta, map: buildDailyIndex(x.data) }));
  const metaHourlyMap = buildMetaHourlyMap(state.metaData);
  const metaIsDayMap = buildMetaIsDayMap(state.metaData);
  const metaDailyMap = buildMetaDailyMap(state.metaData);

  const allHourSet = new Set();
  hourlyMaps.forEach((hm) => hm.map.forEach((_, time) => allHourSet.add(time)));
  const currentTimeCandidates = list
    .map((x) => (typeof x.data.current?.time === "string" ? x.data.current.time.slice(0, 13) : null))
    .filter(Boolean)
    .sort();
  const nowPrefix = currentTimeCandidates[0] || getLocalFallbackIsoHour();
  const sortedHours = [...allHourSet].sort().filter((t) => t.slice(0, 13) >= nowPrefix).slice(0, 48);

  const weekdays = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  const hourlyData = [];
  for (const time of sortedHours) {
    const hTemps = [];
    const hPrec = [];
    const hCodes = [];
    for (const hm of hourlyMaps) {
      const p = hm.map.get(time);
      if (!p) continue;
      if (Number.isFinite(p.temp)) hTemps.push(p.temp);
      if (Number.isFinite(p.rain)) hPrec.push(p.rain);
      if (Number.isFinite(p.code)) hCodes.push(p.code);
    }
    if (!hTemps.length) continue;
    const ms = Date.parse(`${time}:00Z`);
    hourlyData.push({
      time,
      ms: Number.isFinite(ms) ? ms : null,
      avg: avg(hTemps),
      min: minOrNull(hTemps),
      max: maxOrNull(hTemps),
      rain: hPrec.length ? avg(hPrec) : null,
      probability: metaHourlyMap.has(time) ? metaHourlyMap.get(time) : null,
      code: modeCode(hCodes),
      isDay: metaIsDayMap.has(time) ? metaIsDayMap.get(time) : 1,
      isNow: hourlyData.length === 0
    });
  }

  let prevDate = "";
  $("hourlyScroll").innerHTML = hourlyData.map((h) => {
    const datePart = h.time.slice(0, 10);
    const isNewDay = prevDate !== "" && datePart !== prevDate;
    let dayLabel = "";
    if (h.isNow) {
      dayLabel = "Heute";
    } else if (isNewDay) {
      const dt = new Date(`${datePart}T12:00:00`);
      dayLabel = `${weekdays[dt.getDay()]} ${String(dt.getDate()).padStart(2, "0")}.`;
    }
    prevDate = datePart;
    const hh = `${h.time.slice(11, 13)}h`;
    return `<div class="hourly-item${h.isNow ? " now" : ""}${isNewDay ? " new-day" : ""}">
      <div class="h-day">${escapeHtml(dayLabel)}</div>
      <div class="h-time">${h.isNow ? "Jetzt" : hh}</div>
      <div class="h-icon">${weatherSvg(h.code, h.isDay)}</div>
      <div class="h-temp">${Math.round(h.avg)}°</div>
      <div class="h-range">${fmtNum(h.min, 0)}–${fmtNum(h.max, 0)}°</div>
      <div class="h-rain">${Number.isFinite(h.probability) ? `${Math.round(h.probability)}%` : "–"}</div>
      <div class="h-range">${Number.isFinite(h.rain) ? `${fmtNum(h.rain)} mm` : "–"}</div>
    </div>`;
  }).join("");

  lastChartData = hourlyData.slice(0, 24);
  renderChart(lastChartData);

  const allDateSet = new Set();
  dailyMaps.forEach((dm) => dm.map.forEach((_, dateStr) => allDateSet.add(dateStr)));
  const sortedDates = [...allDateSet].sort().slice(0, 14);

  const allMins = [];
  const allMaxs = [];
  const dailyRows = sortedDates.map((dateStr) => {
    const mins = [];
    const maxs = [];
    const rains = [];
    const dCodes = [];
    const perModel = [];
    for (const dm of dailyMaps) {
      const d = dm.map.get(dateStr);
      if (!d) continue;
      if (Number.isFinite(d.min)) mins.push(d.min);
      if (Number.isFinite(d.max)) maxs.push(d.max);
      if (Number.isFinite(d.rain)) rains.push(d.rain);
      if (Number.isFinite(d.code)) dCodes.push(d.code);
      perModel.push({ label: dm.meta.label, min: d.min, max: d.max });
    }
    const mn = mins.length ? avg(mins) : null;
    const mx = maxs.length ? avg(maxs) : null;
    if (mn !== null) allMins.push(mn);
    if (mx !== null) allMaxs.push(mx);
    const meta = metaDailyMap.get(dateStr) || { prob: null, uv: null, sunrise: null, sunset: null };
    return {
      dateStr,
      min: mn,
      max: mx,
      rain: rains.length ? avg(rains) : null,
      rainProbability: meta.prob,
      uv: meta.uv,
      sunrise: meta.sunrise,
      sunset: meta.sunset,
      code: modeCode(dCodes),
      modelCount: perModel.length,
      perModel
    };
  });

  const globalMin = allMins.length ? Math.min(...allMins) : 0;
  const globalMax = allMaxs.length ? Math.max(...allMaxs) : 1;
  const span = Math.max(1, globalMax - globalMin);

  const daypartDefs = [
    { label: "Nacht (00–05)", start: 0, end: 5 },
    { label: "Morgens (06–11)", start: 6, end: 11 },
    { label: "Mittags (12–17)", start: 12, end: 17 },
    { label: "Abends (18–23)", start: 18, end: 23 }
  ];

  function buildDayparts(dateStr) {
    return daypartDefs.map((dp) => {
      const modelTemps = [];
      const modelSums = [];
      const allCodes = [];
      let wetModels = 0;
      for (const hm of hourlyMaps) {
        let sumPrec = 0;
        let hasPrec = false;
        const mTemps = [];
        for (let hh = dp.start; hh <= dp.end; hh++) {
          const p = hm.map.get(`${dateStr}T${String(hh).padStart(2, "0")}:00`);
          if (!p) continue;
          if (Number.isFinite(p.rain)) { sumPrec += p.rain; hasPrec = true; }
          if (Number.isFinite(p.temp)) mTemps.push(p.temp);
          if (Number.isFinite(p.code)) allCodes.push(p.code);
        }
        if (hasPrec) {
          modelSums.push(sumPrec);
          if (sumPrec >= 0.2) wetModels++;
        }
        if (mTemps.length) modelTemps.push(avg(mTemps));
      }
      const total = modelSums.length;
      const ratio = total ? wetModels / total : 0;
      const boxCls = total === 0 ? "" : ratio >= 0.5 ? "wet" : wetModels > 0 ? "risk" : "dry";
      const statusText =
        total === 0 ? "Keine Daten" :
        ratio >= 0.5 ? `Regen (${wetModels}/${total})` :
        wetModels > 0 ? `Risiko (${wetModels}/${total})` :
        "Trocken";
      const avgSum = avg(modelSums);
      const maxSum = maxOrNull(modelSums);
      const metaText =
        total === 0 ? "–" :
        wetModels > 0 ? `Ø ${fmtNum(avgSum)} / bis ${fmtNum(maxSum)} mm` :
        "0,0 mm";
      const tAvg = avg(modelTemps);
      const iconCode = ratio >= 0.5 ? 61 : modeCode(allCodes);
      return `<div class="daypart-box ${boxCls}">
        <div class="dp-title">${dp.label}</div>
        <div class="dp-icon">${weatherSvg(iconCode, dp.start === 0 ? 0 : 1)}</div>
        <div class="dp-temp">${tAvg === null ? "–°" : `${Math.round(tAvg)}°`}</div>
        <div class="dp-status">${statusText}</div>
        <div class="dp-meta">${metaText}</div>
      </div>`;
    }).join("");
  }

  const dList = $("dailyList");
  dList.innerHTML = "";
  dailyRows.forEach((d, idx) => {
    const dt = new Date(`${d.dateStr}T12:00:00`);
    const dayLabel = idx === 0 ? "Heute" : idx === 1 ? "Morgen" : weekdays[dt.getDay()];
    const dateLabel = `${String(dt.getDate()).padStart(2, "0")}.${String(dt.getMonth() + 1).padStart(2, "0")}. • ${d.modelCount}/${list.length}`;
    const leftPct = d.min === null ? 0 : ((d.min - globalMin) / span) * 100;
    const widthPct = d.min === null || d.max === null ? 0 : Math.max(8, ((d.max - d.min) / span) * 100);
    const row = document.createElement("div");
    row.className = "daily-row";
    row.innerHTML = `
      <button class="daily-main" type="button">
        <div><span class="d-day">${dayLabel}</span><span class="d-date">${dateLabel}</span></div>
        <div style="width:28px;height:28px;">${weatherSvg(d.code)}</div>
        <div class="d-bar-wrap">
          <div class="d-bar-bg"><div class="d-bar-fill" style="left:${leftPct}%;width:${widthPct}%;"></div></div>
        </div>
        <div class="d-temps"><span class="d-min">${d.min === null ? "–" : `${Math.round(d.min)}°`}</span>${d.max === null ? "–" : `${Math.round(d.max)}°`}</div>
        <div class="d-chevron">▾</div>
      </button>
      <div class="daily-details">
        <div class="daypart-grid">${buildDayparts(d.dateStr)}</div>
        <div style="margin-bottom:5px;">Tagesregen (Ø): <strong>${d.rain === null ? "–" : `${fmtNum(d.rain)} mm`}</strong> • Regenwahrsch. (Best Match): <strong>${d.rainProbability === null ? "–" : `${Math.round(d.rainProbability)}%`}</strong> • UV (Best Match): <strong>${d.uv === null ? "–" : fmtNum(d.uv, 0)}</strong></div>
        <div style="margin-bottom:7px;">Sonnenaufgang: <strong>${d.sunrise ? `${d.sunrise.slice(11, 16)} Uhr` : "–"}</strong> • Sonnenuntergang: <strong>${d.sunset ? `${d.sunset.slice(11, 16)} Uhr` : "–"}</strong></div>
        <div class="detail-grid">
          ${d.perModel.map((pm) => `<div><strong>${escapeHtml(pm.label)}:</strong> ${Number.isFinite(pm.min) ? `${fmtNum(pm.min, 0)}°` : "–"} / ${Number.isFinite(pm.max) ? `${fmtNum(pm.max, 0)}°` : "–"}</div>`).join("")}
        </div>
      </div>`;
    row.querySelector(".daily-main").onclick = () => row.classList.toggle("open");
    dList.appendChild(row);
  });

  $("compBody").innerHTML = MODELS.filter((m) => state.modelData[m.id]).map((m) => {
    const c = state.modelData[m.id].current;
    return `<tr>
      <td><span class="model-dot" style="display:inline-block;margin-right:6px;background:${m.color};vertical-align:middle;"></span><strong>${escapeHtml(m.label)}</strong></td>
      <td>${Number.isFinite(c.temperature_2m) ? `${fmtNum(c.temperature_2m)}°` : "–"}</td>
      <td>${Number.isFinite(c.precipitation) ? `${fmtNum(c.precipitation)} mm` : "–"}</td>
      <td>${fmtRound(c.wind_speed_10m, " km/h")}</td>
      <td>${fmtRound(c.relative_humidity_2m, " %")}</td>
    </tr>`;
  }).join("");;
    });
    const payload = {
      currentTemp: Number.isFinite(tAvg) ? tAvg : null,
      currentCode: Number.isFinite(cMode) ? cMode : null,
      currentCond: weatherText(cMode),
      metaLabel: `${nowTime} • ${list.length}/${MODELS.length} Mod.`,
      days: widgetDays
    };
    lastWidgetPayloadJson = JSON.stringify(payload);
    WidgetBridge.syncWidget({
      name: state.location.name,
      lat: state.location.lat,
      lon: state.location.lon,
      theme: document.documentElement.getAttribute("data-theme") || "dark",
      activeModels: list.map((x) => x.meta.id).join(","),
      payloadJson: lastWidgetPayloadJson
    }).catch(() => {});
  }
}

function renderChart(hourlyData) {
  const svg = $("tempChart");
  if (!hourlyData.length) {
    svg.innerHTML = "";
    return;
  }
  const rectW = svg.parentElement?.clientWidth || 360;
  const W = Math.max(260, Math.round(rectW));
  const H = 180;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  const padL = 32;
  const padR = 12;
  const padT = 16;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const validPoints = hourlyData.filter((d) => Number.isFinite(d.min) && Number.isFinite(d.max) && Number.isFinite(d.avg));
  if (!validPoints.length) {
    svg.innerHTML = "";
    return;
  }
  const minVal = Math.floor(Math.min(...validPoints.map((d) => d.min)) - 1);
  const maxVal = Math.ceil(Math.max(...validPoints.map((d) => d.max)) + 1);
  const range = Math.max(2, maxVal - minVal);

  const hasMs = validPoints.every((d) => Number.isFinite(d.ms));
  const msStart = hasMs ? validPoints[0].ms : 0;
  const msSpan = hasMs ? Math.max(3600000, validPoints[validPoints.length - 1].ms - msStart) : 1;

  const x = (d, i) =>
    hasMs
      ? padL + ((d.ms - msStart) / msSpan) * plotW
      : padL + (i / Math.max(1, validPoints.length - 1)) * plotW;
  const y = (v) => padT + ((maxVal - v) / range) * plotH;

  let grid = "";
  for (let s = 0; s <= 4; s++) {
    const val = minVal + (range * s) / 4;
    const yy = y(val);
    grid += `<line class="grid-line" x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="#e2e8f0" stroke-width="1"/>`;
    grid += `<text x="${padL - 5}" y="${yy + 3.5}" text-anchor="end" font-size="10" fill="#64748b">${Math.round(val)}°</text>`;
  }

  let labels = "";
  const labelStep = Math.max(1, Math.round(validPoints.length / 6));
  for (let i = 0; i < validPoints.length; i += labelStep) {
    const d = validPoints[i];
    const lbl = i === 0 ? "Jetzt" : `${d.time.slice(11, 13)}h`;
    labels += `<text x="${x(d, i)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="#64748b">${lbl}</text>`;
  }

  const upper = validPoints.map((d, i) => `${i === 0 ? "M" : "L"}${x(d, i).toFixed(1)},${y(d.max).toFixed(1)}`).join(" ");
  const lower = [...validPoints].reverse().map((d, idx) => {
    const orig = validPoints.length - 1 - idx;
    return `L${x(d, orig).toFixed(1)},${y(d.min).toFixed(1)}`;
  }).join(" ");
  const linePath = validPoints.map((d, i) => `${i === 0 ? "M" : "L"}${x(d, i).toFixed(1)},${y(d.avg).toFixed(1)}`).join(" ");

  svg.innerHTML = `${grid}<path d="${upper} ${lower} Z" fill="rgba(59, 130, 246, 0.22)" /><path d="${linePath}" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />${labels}`;
}

if (typeof ResizeObserver !== "undefined") {
  const ro = new ResizeObserver(() => {
    if (lastChartData.length && $("content").style.display !== "none") {
      renderChart(lastChartData);
    }
  });
  ro.observe($("tempChart").parentElement);
}

function loadRevCache() {
  try {
    const raw = localStorage.getItem(REV_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}

function saveRevCache(cache) {
  try { localStorage.setItem(REV_CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
}

async function reverseCityName(lat, lon) {
  const key = `${lat.toFixed(3)},${lon.toFixed(3)}`;
  const cache = loadRevCache();
  const cached = cache[key];
  if (cached && Date.now() - cached.ts < REV_CACHE_TTL_MS && typeof cached.name === "string") {
    return cached.name;
  }
  const wait = 1100 - (Date.now() - lastNominatimTs);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastNominatimTs = Date.now();
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&accept-language=de`);
    if (res.ok) {
      const data = await res.json();
      const a = data.address || {};
      const name = a.city || a.town || a.village || a.municipality || "Mein Standort";
      cache[key] = { name, ts: Date.now() };
      saveRevCache(cache);
      return name;
    }
  } catch (_) {}
  return "Mein Standort";
}

async function getCurrentCoords() {
  if (!navigator.geolocation) throw new Error("Geolocation nicht verfügbar");
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      reject,
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}

async function requestGps(silentFallback = false) {
  $("searchInput").value = "Suche GPS…";
  try {
    const coords = await getCurrentCoords();
    showBanner("warn", "");
    const name = await reverseCityName(coords.lat, coords.lon);
    loadWeather({ name, lat: coords.lat, lon: coords.lon });
  } catch (_) {
    if (silentFallback) {
      showBanner("info", "GPS nicht freigegeben – nutze Standardort. Du kannst jederzeit einen Ort suchen.");
      loadWeather({ ...DEFAULT_LOCATION });
    } else {
      showBanner("warn", "GPS-Standort konnte nicht ermittelt werden. Bitte Standortfreigabe in den App-Einstellungen prüfen oder Ortssuche nutzen.");
      $("searchInput").value = state.location.name;
    }
  }
}

let searchTimer = null;
$("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.trim();
  clearTimeout(searchTimer);
  if (q.length < 2) {
    if (searchController) searchController.abort();
    $("searchResults").classList.remove("open");
    return;
  }
  searchTimer = setTimeout(async () => {
    if (searchController) searchController.abort();
    searchController = new AbortController();
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=de&format=json`,
        { signal: searchController.signal }
      );
      if (!res.ok) return;
      const data = await res.json();
      const box = $("searchResults");
      if (!Array.isArray(data.results) || !data.results.length) {
        box.innerHTML = `<div class="search-result-item"><span>Kein Ort gefunden</span></div>`;
        box.classList.add("open");
        return;
      }
      box.innerHTML = data.results.map((r) => {
        const sub = [r.admin1, r.country].filter(Boolean).join(", ");
        return `<div class="search-result-item" data-lat="${Number(r.latitude)}" data-lon="${Number(r.longitude)}" data-name="${escapeHtml(r.name)}">
          <strong>${escapeHtml(r.name)}</strong>
          <span class="search-result-sub">${escapeHtml(sub)}</span>
        </div>`;
      }).join("");
      box.classList.add("open");
      box.querySelectorAll(".search-result-item[data-lat]").forEach((item) => {
        item.onclick = () => {
          box.classList.remove("open");
          clearBanners();
          loadWeather({
            name: item.getAttribute("data-name"),
            lat: parseFloat(item.getAttribute("data-lat")),
            lon: parseFloat(item.getAttribute("data-lon"))
          });
        };
      });
    } catch (err) {
      if (err?.name !== "AbortError") {
        $("searchResults").classList.remove("open");
      }
    }
  }, 280);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-input-wrap")) $("searchResults").classList.remove("open");
});

$("gpsBtn").onclick = () => requestGps(false);
$("refreshBtn").onclick = () => loadWeather(state.location);

const savedOnStart = loadSavedLocation();
if (savedOnStart) loadWeather(savedOnStart);
else requestGps(true);
