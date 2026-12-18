DHT22 Monitoring Project (No HX711 / No Mass Loss)
==================================================

Package Contents:
1) esp32_dht22_monitor/esp32_dht22_monitor.ino
   - Streamlined ESP32 (Arduino C++) firmware with no HX711 or mass_loss logic.
   - Connects to Wi-Fi network "Night" and reports real sensor readings only
     (outputs null in JSON and NO_DATA on Serial if a sensor is disconnected or fails).
   - Starts a local HTTP server exposing JSON at: http://<ESP32-IP>/data

2) website/index.html
   - Dashboard markup (HTML, LTR English).

3) website/style.css
   - Responsive dark-theme styling (CSS).

4) website/script.js
   - Polls the ESP32 local endpoint (or Firebase RTDB .json URL) every 2 seconds
     and updates readings and fault-state badges (JavaScript).

Pinout:
- SMART DHT22 : GPIO 4
- CTRL DHT22  : GPIO 18
- Relay       : GPIO 26
- Status LED  : GPIO 2

Setup Instructions:
1) In Arduino IDE, install "DHT sensor library" (by Adafruit) along with
   "Adafruit Unified Sensor".
2) Open esp32_dht22_monitor/esp32_dht22_monitor.ino and upload it to your ESP32.
3) Open the Serial Monitor at 115200 baud and copy the IP address printed after "IP:".
4) Open website/script.js and replace "ESP32_IP" in DATA_URL with your board's IP
   (example: "http://192.168.1.50/data"), or paste a Firebase RTDB URL ending in .json.
5) Open website/index.html in a browser while connected to the same Wi-Fi network ("Night").

Notes:
- If your relay module is Active-LOW, swap HIGH and LOW on the digitalWrite(RELAY_PIN, ...) lines.
- ESP32 supports 2.4 GHz Wi-Fi only (not 5 GHz).
- Remove your Wi-Fi password before pushing to GitHub or sharing the code publicly,
  and consider changing your router password after the presentation.
