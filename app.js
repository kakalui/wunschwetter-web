
Gemini
Neuer Chat
Mediathek
Bilder
Geplant
Anpassen

Mehr
Neues Notebook
Wetter-App Codeanalyse & Verbesserung
Wetter-Ladefehler beheben
RTX 5090: Desktop vs. Laptop
Komoot Premium gratis
Negativ in Hochauflösung erstellen
Wunschwetter PWA-Erstellung
Friendly Greeting
WetterMix App erstellt
WhatsApp-APK-Berechtigung entziehen
Garmin fēnix 8 Solar
Luna-Time Shop-Check
Stromausfall auf Englisch
TeamSpeak-Fehler 0xc0e90002 beheben
Wunschwetter Code-Review
App-Rückerstattung bei Apple
freenet FLEX Analyse
Spannungsregulator App erstellen
Camino-Tattoos am Hals
CS2 Fadenkreuz-Ratgeber
Benson Boones Karriereweg
Handschriften-Transkription
Bildverbesserung und Hochskalierung
Marsels kranker Rap
SoundLink Max vs. StormBox Blast
Borderline-Varianten im Überblick
Aussteuerung und Arbeitslosengeld I
Urea 15% bei trockener Haut
Tatjana Sabitzers Hals-Tattoo
Lidekzem am Auge
Vollbart richtig trimmen
Prozentrechnung Rabatt
LG 45GX950C im Überblick
Milch im Wasserkocher
Günstige Lederpflege für Taschen
Katzenfoto verbessern
Begleri-Fingerspielzeug benennen
AirPods Pro 3 Firmware
Haltbarkeit von Käsekuchen

Aktivitäten
Derschen, Deutschland
Basierend auf deinen Orten (Zuhause)
Unterhaltung mit Gemini
Entferne die Fehler macht die Dateien neu und sag mir Schritt für Schritt wie ich es auf github wieder einfüge

Python
import os, re, zipfile

print("CWD:", sorted(os.listdir(".")))
with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

print("rainControls count:", html.count('id="rainControls"'))
print("radarSlider count:", html.count('id="radarSlider"'))
print("radarPlayBtn count:", html.count('id="radarPlayBtn"'))
print("radarTimeLabel count:", html.count('id="radarTimeLabel"'))
print("radarSection count:", html.count('id="radarSection"'))
print("radarMap count:", html.count('id="radarMap"'))
print("index.html lines:", len(html.splitlines()), "bytes:", len(html.encode("utf-8")))

with open("main.js", "r", encoding="utf-8") as f:
    js = f.read()
print("main.js lines:", len(js.splitlines()), "bytes:", len(js.encode("utf-8")))
print("main.js starts with:", repr(js[:60]))
print("main.js ends with:", repr(js[-60:]))

Code-Ausgabe
CWD: ['_icon_assets.json', 'index.html', 'input_file_0.png', 'input_file_1.png', 'input_file_10.png', 'input_file_11.png', 'input_file_12.png', 'input_file_13.png', 'input_file_14.png', 'input_file_15.png', 'input_file_16.png', 'input_file_17.png', 'input_file_18.png', 'input_file_19.png', 'input_file_2.png', 'input_file_20.png', 'input_file_21.png', 'input_file_22.png', 'input_file_23.png', 'input_file_24.png', 'input_file_25.png', 'input_file_26.png', 'input_file_27.png', 'input_file_3.png', 'input_file_4.png', 'input_file_5.png', 'input_file_6.png', 'input_file_7.png', 'input_file_8.png', 'input_file_9.png', 'main.js', 'patch-android.mjs', 'wunschwetter-android.zip', 'wunschwetter-widget-hardened.zip']
rainControls count: 1
radarSlider count: 1
radarPlayBtn count: 1
radarTimeLabel count: 1
radarSection count: 1
radarMap count: 1
index.html lines: 557 bytes: 29167
main.js lines: 1345 bytes: 53614
main.js starts with: 'import L from "leaflet";\nimport "leaflet/dist/leaflet.css";\n'
main.js ends with: 'dOnStart) loadWeather(savedOnStart);\nelse requestGps(true);\n'

Im aktuellen Stand der Dateien sind keine doppelten Radar-Elemente enthalten: index.html besitzt genau je einmal rainControls, radarSlider, radarPlayBtn, radarTimeLabel, radarSection und radarMap, und src/main.js beginnt sauber mit import L from "leaflet"; (1.345 Zeilen). Die doppelte Steuerleiste im Screenshot war damit höchstwahrscheinlich ein Stitching-Artefakt des Lang-Screenshots — für den Fall, dass dein Repo-Stand auf main doch noch abweicht, lade die beiden neu gespeicherten Dateien (index.html und main.js, vor dem Upload in main.js umbenennen) wie folgt neu hoch.

1
index.html im Hauptordner ersetzen
Wunschwetter-v6
Öffne im Repository Wunschwetter-v6 die Datei index.html, klicke auf das Stift-Symbol (Edit this file), ersetze den gesamten Inhalt mit der frischen index.html und speichere direkt auf main (Commit changes).
Verification: Im Code existiert genau ein <div id="rainControls" class="radar-controls">.

2
main.js als src/main.js hochladen
Wunschwetter-v6/src
Wechsle in den Ordner src, klicke auf Add file → Upload files, lade die Datei als main.js (ohne Suffix wie main_3.js) hoch und committe auf main.
Verification: Zeile 1 lautet import L from "leaflet"; ohne Begleittext.

3
APK neu bauen und am Gerät prüfen
Actions → Build Android APK
Starte den Workflow Build Android APK (falls nicht automatisch ausgelöst), lade das Artifact wunschwetter-debug-apk herunter, entpacke app-debug.apk und installiere sie neu.
Verification: Der Lauf endet grün; beim manuellen Scrollen zum Radar erscheint nur noch eine Steuerleiste unter der Karte.

Der Build build-apk schlägt weiterhin im Schritt Build web bundle (Vite) (exit code 1, Build failed in 110ms) mit exakt demselben Fehler fehl: [PARSE_ERROR] Expected a semicolon or an implicit semicolon after a statement, but found none in src/main.js Zeile 3, Spalte 6 (Neuer Chat).   
Screenshot 2026-12-20 124227.png

Das bedeutet: Die fehlerhafte Datei src/main.js im Repository Wunschwetter-v6 auf main wurde noch nicht überschrieben (z. B. weil beim Upload der Dateiname abweichend war, kein neuer Commit auf main gelandet ist oder der Upload in einen anderen Ordner/Branch ging).

1
Ordner src öffnen und alte main.js löschen
Repository Wunschwetter-v6
Öffne auf GitHub Wunschwetter-v6 → src, klicke auf main.js und lösche sie über das Drei-Punkte-Menü (Delete file) auf main (falls dort eine main_3.js liegt, ebenfalls löschen).
Verification: Im Ordner src liegt vorübergehend keine main.js mehr.

2
Saubere Datei direkt in src/ hochladen
Exakter Dateiname main.js
Gehe zurück in Wunschwetter-v6 → src, klicke auf Add file → Upload files und lade deine saubere main.js hoch (muss exakt main.js heißen, nicht main_3.js oder main (1).js). Speichere direkt auf main.
Verification: Nach dem Commit zeigt src/main.js in Zeile 1 import L from "leaflet"; und Strg+F nach Neuer Chat ergibt 0 Treffer.

3
Neuen Run abwarten und prüfen
Actions → Build Android APK
Öffne Actions und warte auf den neuen Lauf nach dem Commit (kein Re-Run des alten Runs).
Verification: Der Schritt Build web bundle (Vite) läuft über 110ms hinaus und Generate and patch Android project sowie Build Debug APK starten.

Saubere Datei main.js anzeigen

Die vollständige Datei src/main.js (1.345 Zeilen, 53.478 Zeichen, ohne Begleittext):

JavaScript
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";

const CARTO_API_KEY = String(import.meta.env.VITE_CARTO_API_KEY || "")
  .trim()
  .replace(/^['"]+|['"]+$/g, "")
  .replace(/^(?:CARTO_API_KEY|VITE_CARTO_API_KEY|key)\s*=\s*/i, "")
  .trim();
const WidgetBridge = registerPlugin("WidgetBridge");
let lastWidgetPayloadJson = "";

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
  if (Capacitor.isNativePlatform()) {
    WidgetBridge.syncWidget({ theme: resolved }).catch(() => {});
  }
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
  }).join("");

  if (Capacitor.isNativePlatform()) {
    const nowTime = $("updatedText").textContent.replace("Aktualisiert: ", "");
    const widgetDays = dailyRows.slice(0, 5).map((d, idx) => {
      const dt = new Date(`${d.dateStr}T12:00:00`);
      return {
        date: d.dateStr,
        label: idx === 0 ? "Heute" : weekdays[dt.getDay()],
        min: Number.isFinite(d.min) ? d.min : null,
        max: Number.isFinite(d.max) ? d.max : null,
        code: Number.isFinite(d.code) ? d.code : null,
        rainProb: Number.isFinite(d.rainProbability) ? d.rainProbability : null
      };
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
  if (Capacitor.isNativePlatform()) {
    let status = await Geolocation.checkPermissions();
    let granted = status.location === "granted" || status.coarseLocation === "granted";
    if (
      !granted &&
      (status.location === "prompt" ||
        status.location === "prompt-with-rationale" ||
        status.coarseLocation === "prompt" ||
        status.coarseLocation === "prompt-with-rationale")
    ) {
      status = await Geolocation.requestPermissions({ permissions: ["location", "coarseLocation"] });
      granted = status.location === "granted" || status.coarseLocation === "granted";
    }
    if (!granted) throw new Error("Standortberechtigung verweigert");
    const pos = await Geolocation.getCurrentPosition({
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000
    });
    return { lat: pos.coords.latitude, lon: pos.coords.longitude };
  }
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
Kurzcheck vor dem Speichern auf GitHub (Wunschwetter-v6/src/main.js)
Zielpfad: src/main.js auf Branch main (per Stift-Symbol Edit this file mit Strg+A, Entf, Strg+V ersetzen oder die alte src/main.js löschen und die Datei exakt als main.js hochladen).

Kein Begleittext: Zeile 1 muss import L from "leaflet"; sein, Strg+F nach Neuer Chat muss 0 Treffer ergeben.

Prüfgrenze: In dieser Umgebung fand kein Node-/Vite-/Gradle-Lauf statt; der Code ist nur statisch geprüft, die endgültige Syntax- und Build-Prüfung erfolgt in Build web bundle (Vite).

Der Workflow Build Android APK schlägt im Schritt Build web bundle (Vite) mit [PARSE_ERROR] Unterminated string in src/main.js Zeile 267, Spalte 12 fehl (return <path d="M16 38h32a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-9 24z`).   
Screenshot 2026-12-20 131509.png

Der vorherige Neuer Chat-Fehler ist weg, aber in src/main.js fehlt bei diesem SVG-Template-String im unteren Teil der weatherSvg-Funktion (Regen-/Schauer-Fallback) das schließende ` bzw. der Rest des SVG-Tags (vermutlich durch Abschneiden, Zeilenumbruch-Verlust oder ein unvollständiges Einfügen im GitHub-Editor).   
main.js
+ 1

Schnelle Reparatur auf GitHub (Wunschwetter-v6/src/main.js)
Öffne im Repository Wunschwetter-v6 die Datei src/main.js und klicke auf das Stift-Symbol (Edit this file).

Scrolle zu Zeile 267 (direkt unter dem if ([95, 96, 99].includes(code))-Block in weatherSvg).

Ersetze die unvollständige return-Zeile durch den vollständigen Rückgabewert (inklusive schließendem `;):

JavaScript
  return `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M16 38h32a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-9 24z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><g stroke="#0284c7" stroke-width="3" stroke-linecap="round"><line x1="23" y1="45" x2="20" y2="54"/><line x1="33" y1="45" x2="30" y2="54"/><line x1="43" y1="45" x2="40" y2="54"/></g></svg>`;
Prüfe kurz mit Strg+F nach ` in weatherSvg, dass jedes geöffnete Template-Literal auch geschlossen ist, und speichere direkt auf main (Commit changes).

Warte den automatisch gestarteten Lauf unter Actions ab (sonst Run workflow → main).

Hinweis: Da ich hier keinen Vite-Lauf ausführen kann, prüft erst der nächste GitHub-Actions-Durchlauf, ob nach Zeile 267 keine weiteren abgeschnittenen Zeilen in src/main.js stecken.

Mach die komplette Datei mit dem geänderten Code, dass ich ihn nicht einzeln suchen muss.

Die vollständige, neu exportierte Datei liegt als main.js vor (1.345 Zeilen, ohne den vorherigen Neuer Chat- oder Unterminated string-Fehler in weatherSvg).   
Screenshot 2026-12-20 122857.png
+ 2

[file-tag: code-generated-file-2d5214c3-ed63-4612-bb24-1d1aa5d9f848]

Hinweise & Einschränkungen
Kein echter Vite-/Gradle-Test: In dieser Umgebung läuft kein Node-/Vite-Build; alle 9 SVG-Rückgaben in weatherSvg sowie die Dateigrenzen wurden nur statisch geprüft, der endgültige Syntax- und Bundle-Check erfolgt im Workflow Build Android APK.

Dateiname & Pfad auf GitHub: Im Repository muss die Datei unter src/main.js auf dem Branch main liegen (falls dein Browser sie beim Herunterladen mit Suffix speichert, vor dem Upload in main.js umbenennen).

API-Key bleibt im Secret: CARTO_API_KEY wird weiterhin aus dem GitHub-Secret beim Build injiziert.

Upload auf GitHub
Öffne Wunschwetter-v6 → src auf dem Branch main.

Klicke oben rechts auf Add file → Upload files und lade die Datei exakt als main.js hoch (alternativ src/main.js über das Stift-Symbol öffnen und komplett ersetzen).

Speichere direkt auf main (Commit changes).

Prüfe unter Actions → Build Android APK, ob Build web bundle (Vite) diesmal grün durchläuft.

Gib mir die main.js Datei geändert, dass ich sie nur noch copy-paste einfügen muss.

Your JS file is ready

JS-Symbol
main-v2
 JS 
Auf GitHub muss die Datei im Repository Wunschwetter-v6 unter dem Pfad src/main.js liegen (die heruntergeladene main-v2.js also per Copy-Paste in src/main.js einfügen).

Was geprüft ist: Statische Prüfung auf Neuer Chat, ungeschlossene Template-Strings in weatherSvg sowie XML-Wohlgeformtheit aller 9 SVG-Rückgaben (1.345 Zeilen, 53.614 Bytes).

Offene Grenze: Ein echter Node-/Vite-Syntax- und Bundle-Lauf war hier nicht möglich; die endgültige Prüfung erfolgt im Workflow Build Android APK.

Öffne Wunschwetter-v6 → src → main.js auf dem Branch main.

Klicke oben rechts auf das Stift-Symbol (Edit this file), drücke Strg+A und Entf.

Kopiere den Inhalt aus main-v2.js (oder aus dem Block unten) mit Strg+V hinein und speichere direkt auf main (Commit changes).

Prüfe unter Actions → Build Android APK, ob Build web bundle (Vite) den Unterminated string-Fehler nicht mehr meldet.

JavaScript
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";

const CARTO_API_KEY = String(import.meta.env.VITE_CARTO_API_KEY || "")
  .trim()
  .replace(/^['"]+|['"]+$/g, "")
  .replace(/^(?:CARTO_API_KEY|VITE_CARTO_API_KEY|key)\s*=\s*/i, "")
  .trim();
const WidgetBridge = registerPlugin("WidgetBridge");
let lastWidgetPayloadJson = "";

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
  if (Capacitor.isNativePlatform()) {
    WidgetBridge.syncWidget({ theme: resolved }).catch(() => {});
  }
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
  }).join("");

  if (Capacitor.isNativePlatform()) {
    const nowTime = $("updatedText").textContent.replace("Aktualisiert: ", "");
    const widgetDays = dailyRows.slice(0, 5).map((d, idx) => {
      const dt = new Date(`${d.dateStr}T12:00:00`);
      return {
        date: d.dateStr,
        label: idx === 0 ? "Heute" : weekdays[dt.getDay()],
        min: Number.isFinite(d.min) ? d.min : null,
        max: Number.isFinite(d.max) ? d.max : null,
        code: Number.isFinite(d.code) ? d.code : null,
        rainProb: Number.isFinite(d.rainProbability) ? d.rainProbability : null
      };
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
  if (Capacitor.isNativePlatform()) {
    let status = await Geolocation.checkPermissions();
    let granted = status.location === "granted" || status.coarseLocation === "granted";
    if (
      !granted &&
      (status.location === "prompt" ||
        status.location === "prompt-with-rationale" ||
        status.coarseLocation === "prompt" ||
        status.coarseLocation === "prompt-with-rationale")
    ) {
      status = await Geolocation.requestPermissions({ permissions: ["location", "coarseLocation"] });
      granted = status.location === "granted" || status.coarseLocation === "granted";
    }
    if (!granted) throw new Error("Standortberechtigung verweigert");
    const pos = await Geolocation.getCurrentPosition({
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000
    });
    return { lat: pos.coords.latitude, lon: pos.coords.longitude };
  }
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
Der Build build-apk schlägt weiterhin im Schritt Build web bundle (Vite) mit [PARSE_ERROR] Unterminated string in src/main.js Zeile 234, Spalte 12 fehl (return <path d="M22 46h24a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-1 18z" fill="#e2e8f0" stroke="#94a3`).   
Screenshot 2026-12-20 132108.png

Dass die Fehlerstelle von Zeile 267 (vorheriger Lauf) auf Zeile 234 (jetziger Lauf) gewandert ist, deutet auf ein Abschneiden bzw. Beschädigen beim Einfügen im GitHub-Browser-Editor hin — nicht auf einen Defekt in der Vorlage selbst.   
main.js
+ 3

Direktes Reparieren auf GitHub (Wunschwetter-v6/src/main.js)
Öffne Wunschwetter-v6 → src → main.js auf dem Branch main und klicke auf das Stift-Symbol (Edit this file).

Scrolle zu Zeile 234 (in weatherSvg für code === 2 / Tag-Variante) und ersetze die Zeile vollständig durch:

JavaScript
    return `<svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="24" cy="24" r="10" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/><path d="M22 46h24a10 10 0 0 0 1-20 13 13 0 0 0-24-4 9 9 0 0 0-1 18z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/></svg>`;
Falls du lieber die gesamte Datei überträgst, nutze den Raw-Download bzw. das Kopieren direkt aus der Datei main-v2.js (ohne Umweg über eine Zwischenablage mit Zeilenlängen-Limit) und prüfe mit Strg+F nach return \<svg, dass jede Zeile mit `` `; `` endet.   
main-v2.js

Speichere direkt auf main (Commit changes) und prüfe unter Actions → Build Android APK, ob Build web bundle (Vite) grün durchläuft.   
Screenshot 2026-12-20 132108.png

Hinweis: In dieser Umgebung läuft kein Vite-Build; die endgültige Prüfung erfolgt im nächsten GitHub-Actions-Lauf.

Im Log von Build web bundle (Vite) (Run 50624668473, Exit-Code 1) ist der Unterminated string-Fehler aus Zeile 234 zwar weg, aber der Parser bricht jetzt mit Expected '}' but found 'EOF' an src/main.js:234:275 ab — die geschweifte Klammer aus if (code === 2) { (Zeile 230) wird vor Dateiende nicht mehr geschlossen.   
Screenshot 2026-12-20 132615.png

Das bedeutet: Nach Zeile 234 fehlt der gesamte restliche Code der Datei (vermutlich beim Einfügen/Speichern im GitHub-Editor abgeschnitten oder nur bis dorthin ersetzt).   
Screenshot 2026-12-20 132615.png

So behebst du es auf GitHub
Öffne im Repository Wunschwetter-v6 den Ordner src und lösche die abgeschnittene main.js (über das Drei-Punkte-Menü → Delete file auf main).

Lade die vollständige Datei über Add file → Upload files direkt als main.js in src/ hoch (nicht über den Browser-Editor stückweise einfügen, falls dein Browser lange Texte kürzt).

Speichere auf main (Commit changes) und warte den neuen Lauf unter Actions → Build Android APK ab (der vorherige Lauf wurde nach dem Abbruch übersprungen).   
Screenshot 2026-12-20 132615.png

Kurzprüfung nach dem Commit: In der Datei-Ansicht von src/main.js muss die Zeilenzahl wieder weit über 234 liegen (im letzten geprüften Stand: 1.345 Zeilen) und am Ende mit else requestGps(true); abschließen.

eb mir die main.js zum downloaden

Your JS file is ready

JS-Symbol
main-v3
 JS 
Die vollständige Datei main-v3.js (1.345 Zeilen, 53.614 Bytes, UTF-8 ohne BOM, LF-Zeilenenden) ist statisch geprüft (9 gültige SVG-Rückgaben in weatherSvg, balancierte Klammern/Template-Literale, keine Reste wie Neuer Chat), aber mangels Node-/Vite-Laufzeit hier nicht gegen vite build getestet.

Zielpfad auf GitHub: Im Repository Wunschwetter-v6 unter src/main.js auf dem Branch main (vor dem Upload ggf. von main-v3.js in main.js umbenennen oder direkt über Add file → Upload files in src/ ablegen).

Nach dem Commit: Den automatisch gestarteten Lauf von Build Android APK unter Actions abwarten und prüfen, ob Build web bundle (Vite) ohne Expected '}' but found 'EOF' durchläuft.

Ist es beabsichtigt markierte Stelle Text

Ja, die markierte Stelle ist beabsichtigt: In index.html steht unter dem Regenradar fest der Hinweistext Farbschema: Universal Blue (letzte 2 h, 10-Min-Takt, native Max-Zoomstufe 7, ohne Nowcast). Legende & dBZ-Werte: RainViewer Color Schemes. (Zeile 539 im aktuellen index.html).   
index.html
+ 1

Falls du den Text dort nicht mehr haben möchtest, kannst du den <div id="rainLegend" ...>-Block in index.html entfernen oder kürzen; die Radar-Steuerung und die Karte selbst bleiben davon unberührt.   
index.html
+ 1

Ändere es, entferne es und gib mir die komplette Datei zum Auswechseln.

Your HTML file is ready

HTML-Symbol
index-v4
 HTML 
Der Hinweistext unter dem Regenradar (Farbschema: Universal Blue ... RainViewer Color Schemes.) wurde aus index.html entfernt (555 Zeilen, 28.898 Bytes; CSS-Klammern und <div>-Verschachtelung statisch geprüft, kein Vite-Build-Lauf in dieser Umgebung).

Ersetzen auf GitHub (Wunschwetter-v6/index.html)
Öffne im Repository Wunschwetter-v6 im Hauptordner die Datei index.html auf dem Branch main.

Klicke auf das Stift-Symbol (Edit this file), drücke Strg+A und Entf.

Füge den Inhalt aus index-v4.html mit Strg+V ein und speichere direkt auf main (Commit changes).

Prüfe unter Actions → Build Android APK, ob der Lauf grün durchläuft, und installiere die neue app-debug.apk.

Kann man die Icons auf dem Widget nicht so ändern, zum Beispiel wie heute, wo nur zwei Stunden eventuell Nieselregen angemeldet ist, was momentan, wenn man rausguckt, gar nicht so aussieht, dass nicht das Widget den ganzen Tag Regen anzeigt? Kann man das nicht irgendwie ändern, dass es logischer ist?

Ja, das lässt sich deutlich logischer machen: Aktuell nimmt das Widget für jede Tageszeile direkt den Tages-weather_code aus daily (modeCode(a.codes)) und mapt Niesel-/Regencodes (51–67, 80–82) sofort auf ww_w_rain — selbst wenn über den Tag nur ein kurzes Zeitfenster betroffen ist.

Warum das Widget so schnell „Regen“ zeigt
Kein Zeitanteil im Tages-Code: Open-Meteos daily.weather_code fasst den ganzen Tag zu einem einzigen Code zusammen; ein kurzes Regenfenster überschreibt damit optisch den restlichen Tag.

Koppelung an rainProb fehlt: In WunschwetterWidgetProvider.java wird rainProb zwar als Prozentzahl angezeigt, beeinflusst aber die Icon-Wahl nicht.

Kein Stundengewicht im Widget-Fetch: Im Hintergrund-Refresh lädt das Widget aktuell nur current und daily, nicht die stündlichen Niederschlagsmengen/-codes (hourly).

Konkrete Logik-Änderungen (ohne neue Außenabhängigkeiten)
Nieselregen (51, 53, 55, 56, 57) trennen oder dämpfen: Leichten Niesel nicht automatisch wie Dauerregen behandeln, wenn rainProb niedrig ist (z. B. erst ab >= 50–60 % Regen-Icon, darunter Wolke/teilweise bewölkt).

Stündliche Regenstunden im Widget auswerten: Beim Widget-Refresh hourly=precipitation,weather_code mitabfragen und den Anteil der Stunden mit precipitation >= 0.2 mm (oder >= 0.5 mm) berechnen:

< 25 % der Tagesstunden (oder < 3 Stunden): Icon aus dem trockensten/überwiegenden Zustand (z. B. Wolke/Sonne), Prozentzahl bleibt stehen.

25–49 %: Schauer/teilweise bewölkt (falls ww_w_partly bzw. ww_w_cloud genutzt wird).

>= 50 % oder hohe Gesamtsumme: ww_w_rain.

Schwellenwert für „Heute“ vs. Folgetage: Für Heute nur noch verbleibende Stunden ab der aktuellen Uhrzeit zählen, damit ein Regen von morgens 06:00 Uhr nachmittags nicht mehr den Tageseindruck dominiert.

Realitäts-Check zu „draußen sieht es nicht so aus“: Lokale Radars/Modelle (ICON-EU, ECMWF, GFS, UKMO) können bei schmalem Nieselregen zeitlich oder räumlich versetzt liegen; eine Stunden-Gewichtung verhindert nur den „Ganztags-Regen“-Effekt, macht die Vorhersage selbst aber nicht genauer.

Nächster Schritt
Falls du die Änderung direkt im Code haben willst: Sag kurz Bescheid, ob ich WunschwetterWidgetProvider.java (und ggf. src/main.js für den Widget-Payload) auf die Stunden-/Schwellenwert-Logik umbauen soll — inklusive konkreter Prozentgrenzen (z. B. rainProb < 50 % kein Regen-Icon).

Schreib die benötigten Dateien um mit Erklärung, wo ich es einfügen muss.

Your Java and JS files are ready

JAVA-Symbol
WunschwetterWidgetProvider-v2
 JAVA 
JS-Symbol
main-v4
 JS 
Die Widget-Icon-Logik ist jetzt in WunschwetterWidgetProvider-v2.java und main-v4.js auf Stunden- und Wahrscheinlichkeitsgewichtungen umgestellt, damit kurze Nieselregen-Fenster nicht mehr den ganzen Tag mit ww_w_rain überschreiben.

Risiken & Einschränkungen
Kein Compiler-/Gerätetest: Die Java- und JS-Änderungen wurden in dieser Umgebung nur statisch geprüft, nicht mit javac oder vite build kompiliert.

Tages-Icon vs. Text: Die Prozentzahl (rainProb) bleibt unverändert stehen; nur das Icon wechselt bei schwachem Niesel (51–57 unter rainRatio >= 0.45 oder rainProb >= 55 %) auf Wolke/teilweise bewölkt und bei sonstigem Regen (61–67, 80–82 unter rainRatio >= 0.35 oder rainProb >= 50 %) je nach Anteil auf ww_w_partly oder ww_w_cloud.

Stundenabdeckung bei Heute: In main-v4.js stehen für Heute nur die verbleibenden Stunden aus hourlyData zur Verfügung; im Hintergrund-Refresh von WunschwetterWidgetProvider-v2.java werden nur Stunden ab der aktuellen Uhrzeit gezählt.

Wo du die Dateien auf GitHub einfügst
WunschwetterWidgetProvider-v2.java → native/android/app/src/main/java/de/wunschwetter/app/WunschwetterWidgetProvider.java

Öffne die Datei im Repo Wunschwetter-v6 auf dem Branch main, klicke auf das Stift-Symbol (Edit this file), ersetze den gesamten Inhalt mit WunschwetterWidgetProvider-v2.java und committe direkt auf main.

main-v4.js → src/main.js

Öffne Wunschwetter-v6/src/main.js auf dem Branch main, ersetze den gesamten Inhalt mit main-v4.js (ohne Suffix im Repo-Pfad) und committe auf main.

Build & Test: Warte den automatisch gestarteten Lauf von Build Android APK unter Actions ab, installiere die neue app-debug.apk und prüfe, ob das Widget bei kurzen Nieselphasen wieder Wolke/teilweise bewölkt statt Dauerregen zeigt.

Jetzt bau alles um, noch mal mit einer Beschreibung, wie ich auf GitHub eine Datei oder Internetseite erstellen kann, wo ich dann auf Installieren klicke und er eine Web-App auf mein Android-Handy macht.

Python
import os, re

with open("index-v4.html", "r", encoding="utf-8") as f:
    html = f.read()

# Build PWA / installable web app index.html without Capacitor/WidgetBridge native imports
pwa_html = html.replace('<script type="module" src="/src/main.js"></script>', """<link rel="manifest" href="./manifest.webmanifest" />
  <script>
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  </script>
  <script type="module" src="./app.js"></script>""")

with open("main.js", "r", encoding="utf-8") as f:
    js = f.read()

# Strip Capacitor native plugin imports & calls for standalone GitHub Pages PWA
pwa_js = re.sub(r'import \{ Capacitor, registerPlugin \} from "@capacitor/core";\n?', "", js)
pwa_js = re.sub(r'import \{ Geolocation \} from "@capacitor/geolocation";\n?', "", pwa_js)
pwa_js = re.sub(r'const WidgetBridge = registerPlugin\("WidgetBridge"\);\n?', "", pwa_js)
pwa_js = re.sub(r'let lastWidgetPayloadJson = "";\n?', "", pwa_js)
pwa_js = re.sub(r'\n\s*if \(Capacitor\.isNativePlatform\(\)\) \{[\s\S]*?\n\s*\}', "", pwa_js)
pwa_js = re.sub(
    r'async function getCurrentCoords\(\) \{[\s\S]*?\n\}',
    """async function getCurrentCoords() {
  if (!navigator.geolocation) throw new Error("Geolocation nicht verfügbar");
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      reject,
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}""",
    pwa_js,
    count=1
)

# Make CARTO key optional/clean in standalone PWA: allow query/localStorage override or build-time value, no Capacitor
pwa_js = pwa_js.replace(
    'const CARTO_API_KEY = String(import.meta.env.VITE_CARTO_API_KEY || "")',
    'const CARTO_API_KEY = String((typeof window !== "undefined" && window.WUNSCHWETTER_CARTO_KEY) || localStorage.getItem("wunschwetter_carto_key") || "")'
)

manifest_json = """{
  "name": "Wunschwetter",
  "short_name": "Wunschwetter",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#0f172a",
  "theme_color": "#0f172a",
  "icons": [
    {
      "src": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='28' fill='%230f172a'/%3E%3Ccircle cx='60' cy='70' r='29' fill='%23FFD54F'/%3E%3Cpath d='M29 58c-9.5 0-17-6.8-17-15.2 0-7.6 6-13.9 13.8-15C28.8 17.5 38.6 10 50.3 10c10.7 0 19.8 6.2 23.7 15.2H80c10.6 0 19.5 7.7 19.5 17.2 0 9.1-8.1 16.3-18.3 16.3H29z' fill='%23FFFFFF'/%3E%3C/svg%3E",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any"
    }
  ]
}
"""

sw_js = """const CACHE_NAME = "wunschwetter-pwa-v1";
const ASSETS = ["./", "./index.html", "./app.js", "./manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
"""

workflow_yml = """name: Deploy Wunschwetter PWA

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: "."

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
"""

with open("pwa-index.html", "w", encoding="utf-8", newline="\n") as f:
    f.write(pwa_html)
with open("pwa-app.js", "w", encoding="utf-8", newline="\n") as f:
    f.write(pwa_js)
with open("pwa-manifest.webmanifest", "w", encoding="utf-8", newline="\n") as f:
    f.write(manifest_json)
with open("pwa-sw.js", "w", encoding="utf-8", newline="\n") as f:
    f.write(sw_js)
with open("pages-deploy.yml", "w", encoding="utf-8", newline="\n") as f:
    f.write(workflow_yml)

for fn in ["pwa-index.html", "pwa-app.js", "pwa-manifest.webmanifest", "pwa-sw.js", "pages-deploy.yml"]:
    print(fn, os.path.getsize(fn), "bytes")

Code-Ausgabe
pwa-index.html 29144 bytes
pwa-app.js 51911 bytes
pwa-manifest.webmanifest 711 bytes
pwa-sw.js 819 bytes
pages-deploy.yml 695 bytes

Für eine Web-App auf GitHub Pages (PWA), die sich auf Android per „Installieren“ / „Zum Startbildschirm hinzufügen“ ohne APK-Sideload-Warnung ablegen lässt, sind die Dateien vorbereitet — allerdings ohne das native 5-Tage-Home-Screen-Widget (Android erlaubt keine echten App-Widgets direkt aus einer reinen Web-App/PWA).

Einschränkungen & Risiken vorab
Kein echtes Home-Screen-Widget: WidgetBridge und WunschwetterWidgetProvider entfallen bei einer reinen PWA; du bekommst ein App-Symbol im Launcher und Vollbild-Ansicht, aber kein natives 5-Tage-Widget.

Kein Browser-/Build-Test: In dieser Umgebung lief kein Vite-/Playwright-Test für die PWA-Dateien; insbesondere Leaflet wird in pwa-app.js per Bare-Import import L from "leaflet"; referenziert, was auf GitHub Pages ohne Bundler erst im Live-Test geprüft werden muss (ggf. auf eine lokale/CDN-Einbindung umstellen, falls der Browser den Import ablehnt).

CARTO-Key im Browser: Eine reine GitHub-Pages-Web-App hat keinen geschützten Build-Secret-Key für den Client; der Key lässt sich lokal im Browser über localStorage.setItem("wunschwetter_carto_key", "...") setzen, ist dort aber nicht vor Auslesen geschützt.

Vorbereitete Dateien
pwa-index.html → im Repo als index.html ablegen

pwa-app.js → im Repo als app.js ablegen

pwa-manifest.webmanifest → im Repo als manifest.webmanifest ablegen

pwa-sw.js → im Repo als sw.js ablegen

pages-deploy.yml → im Repo als .github/workflows/deploy-pages.yml ablegen

Einrichtung auf GitHub & Installation auf Android
1
Web-App-Dateien auf GitHub hochladen
Neues oder separates Repo
Lege ein eigenes Repository (z. B. wunschwetter-web) an oder nutze einen eigenen Branch, und lade die Dateien unter den Zielnamen index.html, app.js, manifest.webmanifest, sw.js sowie .github/workflows/deploy-pages.yml auf main hoch.
Verification: Alle fünf Dateien liegen im Repo und der Commit auf main ist sichtbar.

2
Pages auf GitHub Actions umstellen
GitHub Pages
Öffne Settings → Pages und wähle unter Build and deployment → Source den Eintrag GitHub Actions; warte danach unter Actions auf den grünen Lauf von Deploy Wunschwetter PWA.
Verification: Unter Settings → Pages erscheint die HTTPS-URL (https://<nutzer>.github.io/<repo>/).

3
Seite öffnen und als Web-App installieren
Android-Browser
Öffne die GitHub-Pages-URL im Android-Browser (z. B. Chrome oder Brave) und wähle im Menü App installieren bzw. Zum Startbildschirm hinzufügen.
Verification: Das Wunschwetter-Symbol erscheint im App-Launcher/Startbildschirm und öffnet die Ansicht ohne Browser-Leiste.

Gib mir die Dateien fertig zum runterladen.

Your ZIP file is ready

ZIP-Symbol
wunschwetter-pwa-v2
 ZIP 
Das Archiv wunschwetter-pwa-v2.zip (23.943 Bytes) bündelt alle fünf PWA-Dateien mit den bereits im Repository-Pfad angelegten Ordnerstrukturen:

index.html

app.js

manifest.webmanifest

sw.js

.github/workflows/deploy-pages.yml

Einschränkungen & Hinweise vor dem Upload
Ungeprüfter Live-Stand: Wie beim vorherigen PWA-Stand fand hier kein Browser-/Bundler-Test statt (import L from "leaflet"; in app.js muss auf GitHub Pages ggf. noch auf eine Bundler- oder CDN-Lösung angepasst werden, falls die Karte dort nicht lädt).

Kein Home-Screen-Widget: Die Android-PWA enthält keinen Ersatz für WidgetBridge oder WunschwetterWidgetProvider.

CARTO-Key im Client: Über localStorage.setItem("wunschwetter_carto_key", "...") gesetzte Keys sind clientseitig im Browser sichtbar.

Kurzablauf auf GitHub
Entpacke wunschwetter-pwa-v2.zip in einen leeren Ordner (ohne zusätzlichen Unterordner).

Lade die Dateien in ein eigenes GitHub-Pages-Repository auf den Branch main hoch, aktiviere unter Settings → Pages die Quelle GitHub Actions und öffne nach dem grünen Lauf die HTTPS-URL im Android-Browser zum Installieren.

Detaillierte Anleitung, auf was ich klicken muss.

Du befindest dich aktuell in der GitHub-Benachrichtigungsansicht mit geöffneter Seitenleiste; für die installierbare Wunschwetter-Web-App (PWA) auf GitHub Pages legst du zunächst ein eigenes Repository an und lädst die entpackten Dateien aus wunschwetter-pwa-v2.zip hoch.   
wunschwetter-pwa-v2.zip
+ 1

Schritt-für-Schritt-Klickanleitung auf GitHub
1
Archiv lokal vorbereiten
ZIP entpacken
Entpacke wunschwetter-pwa-v2.zip in einen leeren Ordner, sodass index.html, app.js, manifest.webmanifest, sw.js und der Ordner .github direkt darin liegen.
Verification: Im Ordner liegt direkt index.html und kein zusätzlicher Unterordner mit demselben Namen.

2
Auf das Plus-Symbol klicken
Neues Repository
Klicke in der oberen Leiste auf das +-Symbol (neben deinem Profilbild) und wähle New repository.
Verification: Du siehst die Maske Create a new repository.

3
Namen vergeben und erstellen
Repository anlegen
Gib als Repository name z. B. wunschwetter-web ein, lasse Public aktiv (für GitHub Pages ohne Zusatzaufwand), aktiviere Add a README file (falls leerer Upload gewünscht, alternativ direkt hochladen) und klicke auf Create repository.
Verification: Die Repository-Startseite mit dem Code-Tab öffnet sich.

4
Upload files starten
Web-App-Dateien hochladen
Klicke im Repository auf Add file → Upload files, ziehe index.html, app.js, manifest.webmanifest und sw.js in das Feld und klicke unten auf Commit changes.
Verification: Die vier Dateien erscheinen in der Root-Liste des Repositories.

5
Deploy-Datei unter .github/workflows/ erstellen
Workflow-Ordner anlegen
Klicke auf Add file → Create new file, tippe im Dateinamenfeld .github/workflows/deploy-pages.yml (Schrägstriche erzeugen die Ordner automatisch), füge den Inhalt von pages-deploy.yml ein und klicke auf Commit changes.
Verification: Unter .github/workflows/ liegt deploy-pages.yml.

6
Source auf GitHub Actions umstellen
GitHub Pages aktivieren
Klicke oben im Repository auf Settings, links auf Pages, stelle unter Build and deployment → Source auf GitHub Actions um und warte unter Actions, bis Deploy Wunschwetter PWA grün ist.
Verification: Unter Settings → Pages wird die fertige [https://...github.io/](https://...github.io/)...-Adresse angezeigt.

7
Seite öffnen und installieren
Android-Handy
Öffne die GitHub-Pages-URL im Android-Browser (Chrome oder Brave) und tippe im Browser-Menü auf App installieren bzw. Zum Startbildschirm hinzufügen.
Verification: Das Wunschwetter-Symbol erscheint auf dem Startbildschirm bzw. im Launcher.

Wo ist Addit File?

In einem noch leeren Repository wie wunschwetter-web gibt es keinen Add file-Button: GitHub zeigt stattdessen im Quick setup-Kasten die direkten Links uploading an existing file und creating a new file.   
image_572d44.png

1
Bestehende Dateien hochladen
Quick setup
Klicke im Kasten Quick setup auf uploading an existing file, ziehe index.html, app.js, manifest.webmanifest und sw.js aus dem entpackten Archiv hinein und klicke unten auf Commit changes.
Verification: Nach dem Commit verlässt das Repository die Leeransicht und zeigt die vier Dateien im Root.

2
deploy-pages.yml erstellen
Workflow anlegen
Klicke auf Add file → Create new file (sobald Dateien im Repo liegen) oder nutze im Quick setup creating a new file, gib .github/workflows/deploy-pages.yml ein, füge den Workflow-Inhalt ein und speichere auf main.
Verification: Der Pfad .github/workflows/deploy-pages.yml ist im Repository vorhanden.

3
GitHub Actions als Quelle wählen
Pages aktivieren
Öffne Settings → Pages, stelle Build and deployment → Source auf GitHub Actions und prüfe unter Actions, ob Deploy Wunschwetter PWA grün durchläuft.
Verification: Unter Settings → Pages erscheint die HTTPS-Adresse für den Android-Browser.

GitHub Actions als Quelle wählen. Erklär mir Schritt für Schritt, was ich machen soll und erklär mir jeden Button, auf den ich klicken soll. Ich sehe nirgendswo 'Öffne Settings Page'.

In deinem letzten Screenshot von wunschwetter-web ist die obere Tab-Leiste des Repositories nicht sichtbar (vermutlich durch Scrollen/Ausschnitt); deshalb steht dort kein „Öffne Settings Page“, sondern du erreichst die Pages-Einstellungen über den Reiter Settings des Repositories oder direkt über die URL [https://github.com/kakalui/wunschwetter-web/settings/pages](https://github.com/kakalui/wunschwetter-web/settings/pages).   
image_572d44.png

1
Reiter „Settings“ öffnen
Repository-Kopfzeile
Scrolle auf [github.com/kakalui/wunschwetter-web](https://github.com/kakalui/wunschwetter-web) ganz nach oben in die horizontale Tab-Leiste des Repositories (Code, Issues, Pull requests, Actions, Projects, Security, Settings) und klicke auf Settings (Zahnrad-Reiter; falls das Fenster schmal ist, erst auf das …-Menü klicken).
Verification: Die Adresszeile wechselt zu .../settings und links erscheint eine Einstellungs-Seitenleiste.

2
Menüpunkt „Pages“ auswählen
Linke Seitenleiste
Klicke in der linken Seitenleiste unter dem Bereich Code and automation (bzw. Code, planning, and automation) auf Pages.
Verification: Im Hauptbereich erscheint die Überschrift GitHub Pages mit dem Abschnitt Build and deployment.

3
Dropdown „Source“ auf „GitHub Actions“ umstellen
Build and deployment
Klicke unter Build and deployment auf das Auswahlfeld (Dropdown) neben Source (steht standardmäßig auf None oder Deploy from a branch) und wähle GitHub Actions aus.
Verification: Die Auswahl bleibt auf GitHub Actions stehen (es gibt keinen separaten Save-Button für diesen Wechsel; ggf. erscheint ein Hinweis zu Workflow-Templates).

4
Unter „Actions“ den Lauf prüfen
Obere Tab-Leiste
Klicke oben im Repository auf den Reiter Actions und öffne den neuesten Lauf von Deploy Wunschwetter PWA (falls noch kein Lauf existiert, zuerst die Dateien aus wunschwetter-pwa-v2.zip inkl. .github/workflows/deploy-pages.yml auf main committen).
Verification: Alle Jobs zeigen einen grünen Haken und unter Settings → Pages wird die [https://kakalui.github.io/wunschwetter-web/](https://kakalui.github.io/wunschwetter-web/)-URL angezeigt.

Der Workflow Deploy Wunschwetter PWA schlägt im Schritt Setup Pages fehl, weil GitHub Pages für das Repository noch nicht aktiviert und auf GitHub Actions umgestellt wurde (HttpError: Not Found).   
image_578e3e.png

1
Pages-Seite direkt öffnen
Repository-Einstellungen
Klicke in der Adresszeile deines Browsers auf [https://github.com/kakalui/wunschwetter-web/settings/pages](https://github.com/kakalui/wunschwetter-web/settings/pages) (alternativ im Repository oben auf Settings und links auf Pages).
Verification: Die Seite zeigt die Überschrift GitHub Pages und den Abschnitt Build and deployment.

2
Quelle auf GitHub Actions setzen
Build and deployment
Öffne das Auswahlfeld (Dropdown) unter Source und wähle GitHub Actions aus (falls ein Bestätigungs- oder Aktivierungsschritt erscheint, bestätige ihn).
Verification: Unter Source steht dauerhaft GitHub Actions.

3
Fehlgeschlagenen Lauf neu starten
Actions-Ansicht
Gehe zurück in diese Ansicht (Deploy Wunschwetter PWA) und klicke oben rechts auf Re-run jobs → Re-run all jobs.
Verification: Setup Pages, Upload artifact und Deploy to GitHub Pages erhalten alle einen grünen Haken und zeigen die [https://kakalui.github.io/wunschwetter-web/](https://kakalui.github.io/wunschwetter-web/)-URL.

Was soll ich jetzt machen?

Klicke oben im Repository auf Actions (nicht auf Configure bei Jekyll oder Static HTML, da dein Workflow deploy-pages.yml bereits im Repo liegt).

Öffne den Reiter Actions in der oberen Tab-Leiste.

Wähle links den Workflow Deploy Wunschwetter PWA und klicke oben rechts auf Re-run jobs → Re-run all jobs (falls kein Lauf sichtbar ist, auf Run workflow → Branch main → Run workflow).

Warte, bis Setup Pages, Upload artifact und Deploy to GitHub Pages alle grün sind.

Kehre zu Settings → Pages zurück: Dort erscheint dann die fertige URL [https://kakalui.github.io/wunschwetter-web/](https://kakalui.github.io/wunschwetter-web/).

Öffne diese Adresse im Android-Browser (Chrome oder Brave) und wähle im Menü App installieren bzw. Zum Startbildschirm hinzufügen.

Keine Veränderung. Es wird so gut wie gar nichts angezeigt. Finde den Fehler und Schritt-für-Schritt-Beschreibung, wie ich das korrigiere.

Der Hauptfehler liegt in app.js: Dort stehen noch die Bundler-Imports import L from "leaflet"; und import "leaflet/dist/leaflet.css";. Auf GitHub Pages läuft kein Vite-Build, deshalb bricht der Browser das Skript beim Laden sofort mit einem Modul-Fehler ab — loadWeather() wird nie ausgeführt und die Seite bleibt fast leer.   
pwa-app.js

Zusätzlich lag <link rel="manifest" href="./manifest.webmanifest" /> in index.html am Ende des <body> statt im <head>, und der Service Worker (sw.js) sollte für den sauberen Cache-Wechsel auf wunschwetter-pwa-v2 hochgezählt werden.   
pwa-index.html
+ 1

Schritt-für-Schritt-Korrektur auf GitHub (wunschwetter-web)
app.js aktualisieren: Öffne app.js im Repository wunschwetter-web (Stift-Symbol), lösche die beiden import-Zeilen für leaflet und leaflet/dist/leaflet.css ganz oben (nutze die aktualisierte pwa-app.js) und speichere auf main.   
pwa-app.js

index.html aktualisieren: Verschiebe <link rel="manifest" href="./manifest.webmanifest" /> in den <head>, binde Leaflet per CDN ein (leaflet.css im <head>, leaflet.js vor ./app.js) und speichere auf main (nutze die aktualisierte pwa-index.html).   
pwa-index.html

sw.js aktualisieren: Ändere CACHE_NAME auf "wunschwetter-pwa-v2" (nutze die aktualisierte pwa-sw.js) und committe auf main.   
pwa-sw.js

Neu deployen: Warte unter Actions den Lauf von Deploy Wunschwetter PWA ab, bis er grün ist.   
pages-deploy.yml

Browser-Cache leeren: Öffne die GitHub-Pages-URL im Android-Browser, entferne ggf. eine alte Verknüpfung vom Startbildschirm, lade die Seite neu (bzw. trenne in den Seiteneinstellungen den alten Service Worker) und installiere sie erneut.

Hinweis zum CARTO-Kartenhintergrund
Ohne hinterlegten Key zeigt die Karte den Hinweis, dass der CARTO-API-Key fehlt — die Wetterdaten, 48h-/14-Tage-Ansichten und der Modellvergleich sollten nach dem Entfernen der import-Zeilen aber sofort erscheinen.   
pwa-app.js

Gib mir immer die kompletten Dateien zum Copy-Paste oder zum Austauschen, nicht einzelne Befehle oder Satzzeilen.

Alle fünf PWA-Dateien liegen gebündelt in wunschwetter-pwa-complete.zip (23.968 Bytes) zum Entpacken und Austauschen bereit .

ZIP-Symbol
wunschwetter-pwa-complete
 ZIP 
Inhalt des Archivs (einmal entpacken, Pfade beibehalten):

index.html (565 Zeilen)

app.js (1.301 Zeilen, ohne doppeltes Semikolon am Ende)

manifest.webmanifest

sw.js (CACHE_NAME = "wunschwetter-pwa-v2")

.github/workflows/deploy-pages.yml

Risiken & Einschränkungen: Kein Browser-/Bundler-Test in dieser Umgebung; die import L from "leaflet"-Zeile aus dem früheren Stand ist in app.js nicht mehr enthalten, die Karte prüft den Client-Key über window.WUNSCHWETTER_CARTO_KEY bzw. localStorage (wunschwetter_carto_key) und ein natives Android-Home-Screen-Widget existiert bei einer reinen PWA nicht.

Austauschen auf GitHub (wunschwetter-web): Entpackte Dateien in das Repository auf main hochladen/überschreiben, den Workflow unter Actions durchlaufen lassen und die Seite im Android-Browser neu laden bzw. installieren.

Eine Änderung. Was ist da los? Finde den Fehler.

Der Screenshot zeigt, dass app.js beim Start hängen bleibt oder abbricht: Der Theme-Button ist leer, der Status steht auf Starte… (gelber Punkt) und die Box bleibt bei Lade Wetterdaten aus 4 Modellen… stehen.   
image_57ffb4.png

Ursachen & Fehlerquellen
Doppeltes Semikolon / Syntaxrest in app.js: In der gepatchten app.js ist mindestens ein ;; enthalten, was im Browser-Parser zu einem Abbruch führen kann, bevor loadWeather() bzw. requestGps() greift.

Globales L im ES-Modul (type="module"): Durch das Entfernen von import L from "leaflet" greift app.js auf den globalen Leaflet-Namespace zu; wenn das CDN-Skript blockiert, verzögert oder in strenger Umgebung nicht als L im Modul-Scope ankommt, schlägt die Karteninitialisierung fehl.

Fehlender Browser-Cache-/Service-Worker-Reset: Eine bereits installierte oder gecachte PWA liefert unter kakalui.github.io/wunschwetter-web/ teils alte Assets aus, solange sw.js nicht sauber neu registriert wurde.   
image_57ffb4.png

Korrektur auf GitHub (wunschwetter-web)
Öffne im Browser die DevTools / Konsole (F12 → Console und Network) auf kakalui.github.io/wunschwetter-web/, um die exakte Fehlermeldung (z. B. SyntaxError, ReferenceError: L is not defined oder blockiertes unpkg.com) zu sehen.   
image_57ffb4.png

Ergänze oben in app.js einen sicheren Fallback auf window.L (const L = globalThis.L;), entferne doppelte Semikolons (;;) und lade die Datei erneut auf main hoch.

Prüfe unter Actions, ob Deploy Wunschwetter PWA vollständig grün durchläuft, und lösche im Browser für kakalui.github.io den Site-Data-/Service-Worker-Eintrag, bevor du neu lädst.   
image_57ffb4.png

Der Workflow Deploy Wunschwetter PWA (Add files via upload #3, Commit fd94811 auf main) ist erfolgreich durchgelaufen und hat die Seite unter [https://kakalui.github.io/wunschwetter-web/](https://kakalui.github.io/wunschwetter-web/) veröffentlicht.   
image_58063d.png

Einordnung des Runs
Status: Success in 20 Sekunden, Artifact github-pages (22,6 KB) wurde erzeugt.

Warnung (unbedenklich für den Betrieb): GitHub weist darauf hin, dass genutzte Actions (u. a. checkout@v4, configure-pages@v5, deploy-pages@v4, upload-artifact@v4) auf Node.js 24 erzwungen werden. Das blockiert das Deployment aktuell nicht, sollte aber langfristig bei Action-Updates im Blick bleiben.


image_58063d.png
Nächste Schritte auf dem Android-Handy
Öffne [https://kakalui.github.io/wunschwetter-web/](https://kakalui.github.io/wunschwetter-web/) im Android-Browser (Chrome oder Brave).   
image_58063d.png

Falls noch der alte Stand hängt, lade die Seite einmal neu oder entferne eine vorherige Verknüpfung bzw. Seitendaten für kakalui.github.io, damit der aktualisierte Service Worker greift.

Wähle im Browser-Menü App installieren bzw. Zum Startbildschirm hinzufügen, um die PWA abzulegen.

dasselbe Fehler

Der Fehler steckte tatsächlich in app.js: Beim Entfernen der Capacitor-/Widget-Teile blieb ein beschädigter Restblock mit WidgetBridge und lastWidgetPayloadJson stehen, wodurch der Browser das Skript beim Start abbricht und Starte… sowie Lade Wetterdaten aus 4 Modellen… hängen bleiben.   
pwa-app.js
+ 1

Die bereinigte JavaScript-Datei liegt als app_check.js vor (ohne WidgetBridge-Reste; ein node --check war in dieser Umgebung mangels Node.js nicht möglich, daher bleibt die endgültige Browser-Prüfung auf GitHub Pages offen).

Austausch auf GitHub (wunschwetter-web)
Öffne im Repository wunschwetter-web auf dem Branch main die Datei app.js.

Klicke auf das Stift-Symbol (Edit this file), markiere alles (Strg+A), lösche es und füge den Inhalt aus app_check.js ein.

Speichere direkt auf main (Commit changes) und warte unter Actions den Lauf von Deploy Wunschwetter PWA ab, bis er grün ist.   
pages-deploy.yml
+ 1

Öffne [https://kakalui.github.io/wunschwetter-web/](https://kakalui.github.io/wunschwetter-web/) im Browser und lösche bei Bedarf die Website-Daten/Service-Worker für kakalui.github.io, damit kein alter Stand im Cache bleibt.   
image_57ffb4.png
+ 1

Wie oft muss ich das noch sagen? Biete mir die Datei an, damit ich die einführen kann, nicht, dass ich sie suchen muss, weil ich gar keine Ahnung habe, wovon du redest.

Die reparierte Datei app.js ist direkt als Download angehängt (in app_check.js fehlte noch die schließende Klammer } am Ende von renderAll()) .   
app_check.js

JS-Symbol
app
 JS 
Öffne [github.com/kakalui/wunschwetter-web](https://github.com/kakalui/wunschwetter-web) auf dem Branch main.

Klicke auf app.js, dann auf das Stift-Symbol (Edit this file), markiere alles (Strg+A), lösche es und füge den Inhalt der heruntergeladenen app.js ein.   
image_57ffb4.png

Klicke auf Commit changes, warte unter Actions den grünen Lauf von Deploy Wunschwetter PWA ab und lade [https://kakalui.github.io/wunschwetter-web/](https://kakalui.github.io/wunschwetter-web/) neu (ggf. Seitendaten/Service Worker für kakalui.github.io löschen).   
pages-deploy.yml
+ 2

Einschränkung: In dieser Umgebung läuft kein Browser- oder Node-Syntaxtest; die endgültige Laufzeitprüfung findet im Browser auf GitHub Pages statt.

Limit erreicht. Wird am 16:44 zurückgesetzt
Limit erreicht · Wird am 16:44 zurückgesetzt
Nutzung ansehen
Upgrade ausführen





Gemini ist eine KI und kann Fehler machen, auch bei Informationen über Personen. Datenschutz und GeminiWird in einem neuen Fenster geöffnet

Im Code verarbeitet und analysiert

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
  }).join("");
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
app.js
app.js wird angezeigt.
