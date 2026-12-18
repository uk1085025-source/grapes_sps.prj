// Set this to your ESP32 IP from the Serial Monitor (e.g. "http://192.168.1.50/data")
// or your Firebase Realtime Database URL ending in .json
const DATA_URL = "http://ESP32_IP/data";
const REFRESH_MS = 2000;

const isValidNum = (v) =>
  v !== null &&
  v !== undefined &&
  typeof v !== "boolean" &&
  v !== "" &&
  v !== "NO_DATA" &&
  Number.isFinite(Number(v));

function setBadge(id, text, cls) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "badge " + cls;
}

function updateSensor(prefix, temp, hum) {
  const ok = isValidNum(temp) && isValidNum(hum);
  document.getElementById(prefix + "Temp").textContent = isValidNum(temp)
    ? Number(temp).toFixed(1) + " °C"
    : "NO_DATA";
  document.getElementById(prefix + "Hum").textContent = isValidNum(hum)
    ? Number(hum).toFixed(1) + " %"
    : "NO_DATA";
  setBadge(prefix + "Status", ok ? "ONLINE" : "NO_DATA", ok ? "ok" : "warn");
}

function updateToggle(id, val) {
  if (val === true || val === 1 || val === "ON" || val === "HIGH") {
    setBadge(id, "ON", "ok");
  } else if (val === false || val === 0 || val === "OFF" || val === "LOW") {
    setBadge(id, "OFF", "off");
  } else {
    setBadge(id, "NO_DATA", "off");
  }
}

async function fetchReadings() {
  if (DATA_URL.includes("ESP32_IP") || DATA_URL.includes("YOUR-PROJECT-ID")) {
    setBadge("connBadge", "Setup required", "warn");
    document.getElementById("note").textContent =
      "Update DATA_URL in script.js with your ESP32 URL (e.g. http://192.168.1.50/data) or Firebase .json URL.";
    return;
  }

  try {
    const res = await fetch(DATA_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data) throw new Error("Empty response");

    updateSensor("smart", data.smart_temp, data.smart_hum);
    updateSensor("ctrl", data.ctrl_temp, data.ctrl_hum);
    updateToggle("relayState", data.relay);
    updateToggle("ledState", data.led);

    document.getElementById("lastUpdate").textContent =
      new Date().toLocaleTimeString("en-US");
    setBadge("connBadge", "Connected", "ok");
    document.getElementById("note").textContent = "Auto-refreshing every 2 seconds";
  } catch (err) {
    setBadge("connBadge", "Disconnected", "err");
    document.getElementById("note").textContent = "Failed to fetch data: " + err.message;
  }
}

fetchReadings();
setInterval(fetchReadings, REFRESH_MS);
