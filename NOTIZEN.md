# Notizen — Pool-Dashboard

Stand: 04.12.2026

## Aktueller Stand

- `dashboards/pool.yaml` ist inzwischen **eine einzelne `custom:button-card`**
  (seit Commit `52388ac`), die den Pool komplett als SVG zeichnet.
  Einfügen über *Dashboard → Karte hinzufügen → Manuell*.
- Kartengröße wird über `height` in `styles.card` gesteuert
  (`40vh` klein / `60vh` mittel / `85vh` groß).
- Klick-Aktionen auf der Karte sind deaktiviert (`tap/hold/double_tap: none`)
  — die Karte zeigt nur an, sie schaltet nichts.
- `www/pool_preview.html` = Browser-Vorschau ohne Home Assistant.

## Verwendete Entities

| Funktion | Entity |
|---|---|
| Filterpumpe | `switch.shelly_plug_m_gen3_2` |
| Wärmepumpe | `climate.warmepumpe_pool_warmepumpe` |
| Licht | `switch.shelly_plug_m_gen3_4` |
| Elektrolyse | `switch.shelly_plug_m_gen3_3` |
| Wassertemperatur | `sensor.pooltemperatur` |
| pH-Wert | `sensor.pool_ph` |
| Redox | `sensor.pool_redox` |

Fallbacks im Code, falls ein Sensor fehlt: pH `7.2`, Redox `745`.
Achtung: Die Fallbacks sehen aus wie echte Werte — fehlende Sensoren fallen so nicht auf.

## README ist veraltet

Die `README.md` beschreibt noch die alte Version:

- Dummy-IDs (`switch.pool_pump`, `light.pool_light`, …) statt der echten Shelly-Entities
- Gegenstromanlage statt Elektrolyse
- Chips, ApexCharts-Graph und 2×2-Buttons — gibt es seit der Vereinfachung nicht mehr
- „Lovelace YAML-Modus / neues Dashboard" statt „Karte manuell einfügen"
- `www/pool.svg` wird von der Karte nicht mehr genutzt (SVG steckt inline in der YAML)

Benötigt wird nur noch **button-card** aus HACS (Mushroom/ApexCharts nicht mehr).

## Offene Punkte / Ideen

- [ ] README an den aktuellen Stand anpassen
- [ ] Fallback-Werte für pH/Redox durch `--` ersetzen
- [ ] Optional: Tippen auf Pumpe/Licht/Elektrolyse zum Umschalten
- [ ] Prüfen, ob `www/pool.svg` noch gebraucht wird oder weg kann
