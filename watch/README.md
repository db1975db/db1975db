# Pool auf der Apple Watch Ultra

Apple lässt keine selbstgebauten Zifferblätter zu. Der Weg: Ein **Ultra-Zifferblatt**
(z. B. *Modular Ultra* oder *Wayfinder*) mit **Home-Assistant-Komplikationen**
zeigt Uhrzeit und Pooldaten zusammen an. Die Komplikationen kommen aus der
**Home Assistant Companion App** (iPhone + Watch-App).

Vorschau im Browser: `www/watch_ultra_preview.html`

```
 ┌──────────────────────────┐
 │ 17°  ◔          Do 17   │  ← Ecken: Pooltemp. (Gauge) · Datum
 │                          │
 │        14:32             │  ← Uhrzeit (Modular Ultra)
 │                          │
 │ ┌──────────────────────┐ │
 │ │ POOL       17.0 °C   │ │  ← Rechteck-Komplikation
 │ │ Pumpe aus · Licht aus│ │
 │ │ pH 7.2 · 745 mV      │ │
 │ └──────────────────────┘ │
 │  💧        ⏱        💡  │  ← unten: Kreis-Komplikationen
 └──────────────────────────┘
```

---

## 1. Voraussetzungen

- Home Assistant Companion App auf dem iPhone, angemeldet an deinem HA
- HA-App auf der Apple Watch installiert (Watch-App auf dem iPhone → *Verfügbare Apps*)

## 2. Komplikationen anlegen

iPhone: **HA-App → Einstellungen → Companion App → Apple Watch → Komplikationen → Hinzufügen**

Für jede Komplikation die **Familie** wählen, dann die **Vorlage** (Template),
und in die Textfelder die Templates unten einfügen. Die Vorschau in der App zeigt
sofort das Ergebnis.

### A) Pooltemperatur mit Ring — *Graphic Circular → Open Gauge Simple Text*
(passt in die Ecken/Kreise von Modular Ultra und Wayfinder)

| Feld | Template |
|---|---|
| Center Text | `{% set t = states('sensor.pooltemperatur') %}{{ (t|float)|round(0)|int ~ '°' if is_number(t) else '--' }}` |
| Bottom Text | `POOL` |
| Gauge (0–1) | `{{ [0, [((states('sensor.pooltemperatur')|float(15)) - 15) / 20, 1]|min]|max|round(2) }}` |
| Gauge Farbe | Blau (`#2196F3`) |

Der Ring geht von 15 °C (leer) bis 35 °C (voll).

### B) Pool-Übersicht — *Graphic Rectangular → Standard Body*
(das große Feld in der Mitte von Modular Ultra)

| Feld | Template |
|---|---|
| Header | `{% set t = states('sensor.pooltemperatur') %}POOL  {{ (t|float)|round(1) ~ ' °C' if is_number(t) else '-- °C' }}` |
| Body 1 | `Pumpe {{ 'EIN' if is_state('switch.shelly_plug_m_gen3_2','on') else 'aus' }} · Licht {{ 'EIN' if is_state('switch.shelly_plug_m_gen3_4','on') else 'aus' }}{{ ' · heizt' if states('climate.warmepumpe_pool_warmepumpe') not in ['off','unavailable','unknown'] else '' }}` |
| Body 2 | `{% set p = states('sensor.pool_ph') %}{% set r = states('sensor.pool_redox') %}pH {{ (p|float)|round(1) if is_number(p) else '–' }} · {{ (r|float)|round(0)|int if is_number(r) else '–' }} mV` |

Header-Farbe z. B. Cyan, damit die Zeile im Nachtmodus der Ultra (rot) gut lesbar bleibt.

### C) Pumpe — *Graphic Circular → Closed Gauge Text*

| Feld | Template |
|---|---|
| Center Text | `{{ 'EIN' if is_state('switch.shelly_plug_m_gen3_2','on') else 'AUS' }}` |
| Gauge (0–1) | `{{ 1 if is_state('switch.shelly_plug_m_gen3_2','on') else 0 }}` |
| Gauge Farbe | Grün |

### D) Ecke — *Graphic Corner → Text Image* (Wayfinder-Ecken)

| Feld | Template |
|---|---|
| Outer Text | `{% set t = states('sensor.pooltemperatur') %}POOL {{ (t|float)|round(1) ~ '°' if is_number(t) else '--' }}` |
| Bild | Icon `mdi:pool` |

> Alle Templates sind gegen „unknown/unavailable“ abgesichert (z. B. im Winter,
> wenn die Shelly-Stecker aus sind) und wurden gegen dein HA getestet.

## 3. Zifferblatt einrichten

1. Auf der Watch lange aufs Zifferblatt drücken → **+** → **Modular Ultra**
   (oder **Wayfinder**) wählen.
2. **Bearbeiten** → zu den Komplikationen wischen.
3. Feld antippen → **Home Assistant** → gewünschte Komplikation (A–D) wählen.
4. Empfehlung *Modular Ultra*:
   - Mitte (groß): **B Pool-Übersicht**
   - Ecke oben links: **A Pooltemperatur**
   - unten links: **C Pumpe**, unten rechts: Wetter oder Timer
   - Rand (Bezel): Sekunden oder Höhe – Geschmackssache

## 4. Pumpe/Licht direkt von der Uhr schalten

Die Watch-App kann **Skripte** ausführen:

1. In HA zwei Skripte anlegen (Einstellungen → Automationen & Szenen → Skripte),
   jeweils mit einer Aktion *Schalter: Umschalten*:
   - **Pool Pumpe umschalten** → `switch.shelly_plug_m_gen3_2`
   - **Pool Licht umschalten** → `switch.shelly_plug_m_gen3_4`
2. iPhone: **HA-App → Einstellungen → Apple Watch** → Skripte hinzufügen,
   Icon (`mdi:pump`, `mdi:lightbulb`) und Farbe wählen.
3. Auf der Watch: Komplikation antippen → HA-App öffnet sich → Button tippen.

## Aktualisierung

watchOS begrenzt, wie oft Komplikationen neu laden (typisch alle 15–30 Min).
Für sofort aktuelle Werte: HA-App auf der Watch kurz öffnen – dann werden die
Komplikationen neu geladen.
