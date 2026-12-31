# Arbeitsstand Home-Assistant-Dashboards

Übergabe für den nächsten Chat. Stand: 25.11.2026.

## Was in Home Assistant eingerichtet ist

### Dashboard „Wetterstation“ (`/wetter-station`)
- **Tab „Wetter“:** eigene Karte `custom:wetterstation-garten-card` (Datei `www/wetterstation-garten-card.js`, v1.3; optional `back`, `back_label`, `base_path`, `inset` – genutzt in „Zuhause (neu)“).
  Animierter Himmel, Kompass, Windrose (24 h / 3 / 7 / 10 Tage mit Windstärke-Klassen, Monat / Jahr / Gesamt aus der Langzeitstatistik),
  „Das Jahr in Farben“, Monatsvergleich, Monatsbilanz, Rekorde. Die Sensornamen stehen fest im Code (`DEF` oben in der Datei),
  sie lassen sich über `entities:` in der Karten-Konfiguration überschreiben.
- **Tab „Klassisch“:** ältere Fassung mit apexcharts-card, button-card, weather-radar-card und card-mod.
- **Ressource:** inline (data-URI), Resource-ID `d6dca6d9c2c94d5c8e247bf886d99447`.

### 16 Windrosen-Sensoren
- `sensor.windrose_n`, `_nno`, `_no`, `_ono`, `_o`, `_oso`, `_so`, `_sso`, `_s`, `_ssw`, `_sw`, `_wsw`, `_w`, `_wnw`, `_nw`, `_nnw`
- Template-Helfer: 100 %, wenn der Wind aus diesem Sektor kommt und mindestens 1 km/h hat, sonst 0. `state_class: measurement`, damit dauerhaft Stundenwerte gespeichert werden.
- Datenbasis: `sensor.garden_wetterstation_richtung` und `sensor.garden_wetterstation_geschwindigkeit`. Aufzeichnung seit 24.11.2026.
- Hintergrund: Die Recorder-Datenbank ist bei 10 Tagen Speicherdauer schon etwa 3,7 GB groß. Deshalb wurde die Speicherdauer bewusst **nicht** erhöht.

### Dashboard „Wohnzimmer“ (`/dashboard-wohnzimmer`)
- Eine Panel-Ansicht mit eigener Karte `custom:raum-card` (Datei `www/raum-card.js`, v1.16.2; neu: Ein/Aus über turn_on/turn_off statt toggle (Samsung kann kein toggle), Symbole in runden Knöpfen mittig, Fernbedienung bricht am Handy um, Leertitel wie „no name“ werden durch den Sendernamen ersetzt; Senderbild (Farbe + Name), wenn kein Cover kommt; optional `image` je Sender; `stations:` an Medien mit `style: player` (Name + Stream-URL, abgespielt über `music_assistant.play_media`) – HomePod Wohnzimmer über `media_player.wohnzimmer_4`; `sky_remote:` (Sky-Q-Fernbedienung über `remote.192_168_178_63`: Steuerkreuz, P+/P−, TV Guide, Info; Lautstärke weiter am Fernseher) – Wohnzimmer; `style: tv` auch ohne Receiver (eigene Senderanzeige mit Fortschritt) und `remote:` (Steuerkreuz, Zurück/Home/Guide/Optionen, Lauter/Leiser, P+/P−, Taste TV) – Küchen-TV; `purifier:` (Luftreiniger-Bereich mit SwitchBot-Tisch-Bild, Luftqualität, Stufen, Licht/Kindersicherung/Laden, Filter mit `filter_max_h`, Standard 4380 h – Wert noch mit Dennis klären) – Küche; Medien mit `style: tv` + `sky:` (Fernseher mit Sky-Q-Sendungsbild, Sender, Live, Steuerung, Lautstärke, App-Knöpfe) – Wohnzimmer; Samsung meldet keine aktive App; Medien mit `style: player` („Jetzt läuft“: Cover, Titel, Fortschritt, Steuerung, Lautstärke, Favoriten aus `source_list` bzw. `sources[]`) – Sonos Küche; `cover_style: scene` (Rollläden als Bild mit Tag/Nacht nach `sun.sun`, Ziehen auf dem Fenster, Schnellwahl Auf/Halb/Schlitze 20 %/Zu; `kind: door|window` optional, sonst aus dem Namen „Tür“) – in allen Räumen aktiv; Rollläden ohne Positionsangabe (Treppe, Flur oben, Eingang „Alle (Zentral)“) zeigen nur hoch/runter/stopp; `type: lantern` (Laterne, optional `socket` – ist die Steckdose aus, schaltet jeder Tipp erst die Steckdose ein); Farbtupfer unter jedem Leuchtenbild (Weißtöne + Farben, wirken auf die ganze Gruppe), langes Drücken auf eine einzelne Lampe im Bild öffnet deren Farbdialog; `fixtures[]`, `locks[]` mit `entity`, `name`, `battery` – Abschließen/Aufschließen/Öffnen, Aufschließen und Öffnen mit Rückfrage). Der frühere Tab „Klassisch“ wurde auf Wunsch entfernt.
- Konfiguration: `dashboards/wohnzimmer.yaml`.
- Bereiche: Lichtstimmung mit Thermostat-Regler, Licht, Steckdosen, Lichtszenen (Hue-Szenen über `select.wohnzimmer_wohnzimmer_scenen_szene`), Rollläden, Medien, Strom, Raumklima über 24 h, Status.
- Laterne = Gruppe `light.laterne` (ShellyVintage 1–3). Diese Lampen hängen an der Steckdose `switch.shellyplusplugs_e465b893b740`. Ist die Steckdose aus, schaltet ein Tipp auf die Kachel die Steckdose ein.
- Steckdosen: Stern, Laterne, TV. „Alles aus“ schaltet nur die Lichter aus.
- **Ressource:** inline, Resource-ID `1bc3365d5d504c3c9d14d27f5598de9a` (seit 25.11.2026 v1.2, gilt für Wohnzimmer und Küche).

### Dashboard „Küche“ (`/dashboard-kuche`)
- Eine Panel-Ansicht mit `custom:raum-card`, Konfiguration: `dashboards/kueche.yaml`. Angelegt am 25.11.2026.
- Licht: Deckenspots (`light.aqara_led_deckenspots`), Küchentisch (`light.aqara_kuchentisch`), Kleiner Flur (`light.aqara_led_decke`).
- Klima: BTHome-Sensor 28a8 + Thermostat `climate.shellywalldisplay_000822de33c9`.
- Rollläden: Fenster und Terrassentür. Medien: Sonos Era 100 (Quellen = Sonos-Favoriten), Fernseher Bravia.
- Bereich „Geräte“: Luftreiniger (`fan.switchbot_air_purifier`). Kühlschrank und iPad-Ladung bewusst nur in der Stromübersicht, nicht schaltbar (Automationen steuern die iPad-Ladung).
- Keine Hue-Szenen-Auswahl für die Küche vorhanden, deshalb kein Bereich „Lichtszenen“.

### Dashboard „Zuhause (neu)“ (`/dashboard-haus`) – im Aufbau
- Ziel: EIN Dashboard mit mehreren Ansichten statt vieler einzelner Dashboards. Schritt für Schritt, Dennis will jede Ansicht vorher als Vorschau sehen und gibt dann sein Ok.
- Steht vorläufig als **„Zuhause (neu)“** in der Seitenleiste (Symbol Haus mit Herz), damit es nicht mit dem alten „Zuhause“ (`/dashboard-g1`) verwechselt wird.
- Komplette Konfiguration: `dashboards/haus.yaml` (wird aus `haus-start.yaml`, `wohnzimmer.yaml`, `kueche.yaml` erzeugt).
- Ansichten (alle als Unteransichten außer `start`): `wetter`, `erdgeschoss`, `obergeschoss`, `garten`,
  Räume `wohnzimmer`, `kueche`, `eingang`, `flur-unten`, `wc`, `hwr`, `speisekammer`, `schlafzimmer`, `kinderzimmer`, `buero`, `badezimmer`, `flur-oben`, `terrasse`, `carport`,
  dazu `pool` und `bewaesserung` (beide als Raum-Karte). Raum-Konfigurationen: `dashboards/raeume.yaml` (Erstentwurf aus den HA-Bereichen, 25.11.2026).
- Mähroboter: Kachel im Garten verweist vorerst auf das alte Dashboard `/dashboard-mahroboter/robi` (die Dreame-Entitäten `lawn_mower.robi` usw. gibt es derzeit nicht).
- Startseite (`custom:haus-card`, `www/haus-card.js`, v0.8; Energiebereich dunkel mit Tagesverlauf aus der 5-Minuten-Statistik, Batterie-Hinweise aus: `hint_batteries: false`, keine „Alles in Ordnung“-Zeile: `hints_ok: false`): Wetter, Personen mit Fotos, Hinweise, 4 Kacheln ohne Raumliste (`tile_rooms: false`), Energiefluss (`sections: flow`) mit Autarkie-Ring. Im Querformat bis 860 px Höhe kompakt (4 Kacheln nebeneinander), damit das iPad mini (1133×744) nicht scrollen muss.
- Etagen-Ansicht: `haus-card` mit `sections: [header, rooms]` und `floor: …`; Kopf mit „‹ Übersicht“, „Alle Lichter aus“ und Lichtschalter auf jeder Raum-Kachel.
- Raum-Ansichten: `raum-card` mit `back`, `back_label`, `base_path` (Zurück-Knopf, ab raum-card v1.3).
- `inset: ipad` (haus-card ab v0.6, raum-card ab v1.4): Rand für die abgerundeten iPad-Ecken in allen Unteransichten.
- **kiosk-mode** (v16) im Dashboard: `hide_header: '{{ "iPad" in user_agent }}'` → nur auf dem iPad keine Kopfzeile.
  Der ☰-Knopf auf der Startseite ist auf Wunsch entfernt (`menu_button: false`); das randlose Layout ohne Scrollen kommt jetzt über `kiosk: ipad` (haus-card v0.8.2). Die Personen sitzen oben rechts in der Ecke. Seitenleiste auf dem iPad nur noch über den Notausgang: `?disable_km` an die Adresse hängen (oder `menu_button: ipad` wieder setzen).
- iPad mini Küche: browser_mod-Browser „iPad mini“, angemeldet als Dennis (wie das iPhone) – deshalb Unterscheidung über die Browserkennung, nicht über den Benutzer.
- **Ressourcen:** haus-card inline `0e363120356147f5a4a40e85bcafc8be`; raum-card `1bc3365d5d504c3c9d14d27f5598de9a` (beide exakt = Repo, per SHA-256 geprüft).
- Hausbatterie `sensor.varta_battery_power_signed`: negativ = lädt, positiv = entlädt (aus dem Verlauf geprüft). Abends leer, nachts 0 % ist normal.
- Nach jeder Karten-Änderung auf iPhone/iPad: Companion App → Debugging → Frontend-Cache zurücksetzen, App neu starten.
- Später: Einzel-Dashboards (Wohnzimmer, Küche, Wetterstation, Mähroboter, Hunter-Bewässerung) erst löschen, wenn Dennis das will.

### Dashboard „Zuhause (iPhone)“ (`/dashboard-handy`) – im Aufbau, seit 27.11.2026
- Eigenes iPhone-Dashboard mit kleineren Kacheln (Dennis' Wunsch). Bisher nur die Startseite: `custom:handy-card` und `custom:handy-floor` (`www/handy-card.js`, v0.34), Konfiguration `dashboards/handy.yaml`.
- **Ressource:** inline, Resource-ID `661a62894e9e4e4381ed12b1ca498677` (Hash 45420d33… = Repo).
- Bereiche: Begrüßung, Personen mit Fotos (entity_picture), Wetter (animiertes Symbol, Windkompass mit Richtung/Geschwindigkeit/Böen der Gartenstation, Regenbeginn aus DWD-Stundenvorhersage `weather.lebus_3` mit 12-Std.-Balken, kurze DWD-Warnzeile), Energie als Szene mit der eigenen Stadtvilla von vorne (symmetrisch, graue Betondachsteine, 9 PV-Module mittig 4+5, Varta Element backup 6,5 kWh hinter dem HWR-Fenster rechts unten), Haustür (Aqara U200), Müll mit den Bildern `/local/muell/*.png`.
- Das ältere Dashboard `dashboard-iphone` bleibt vorerst unverändert.
- Ansichten: `start`, `erdgeschoss`, `obergeschoss`, `garten` mit Leiste unten (`nav`). Etagen = `handy-floor` (Kopf mit Lichtern/„Alle aus“/offenen Fenstern/Heizen, kleine Raumkacheln mit Lichtknopf; Garten zusätzlich Mähroboter, Bewässerung, Pool). Raumkacheln öffnen vorerst die Raumansichten in `/dashboard-haus` (`room_base`).
- Nächster Schritt: kompakte Raumansichten fürs iPhone im eigenen Dashboard.

## Die Raum-Karte für weitere Räume
`raum-card` ist allgemein gebaut. Alle Bereiche sind optional:
`name`, `floor`, `icon`, `temperature`, `humidity`, `climate`, `lights[]` (`entity`, `name`, `icon`, optional `socket`),
`switches[]`, `locks[]`, `fixtures[]` (ab v1.7: Leuchten als Bild – `type: globes` mit `entity` + `bulbs[]`, `type: bar` mit `entity`, `up`, `down`; `type: spots` (Einbaustrahler) und `type: pendants` (Pendel an Deckenschiene) mit `entity` + `bulbs[]`, ab v1.7.2; diese Lampen fallen aus den Licht-Kacheln heraus), `sockets[]` (`entity`, `name`, `icon`, `power`; Überschrift über `sockets_title`/`sockets_icon`, ab v1.2), `scene_select`, `scene_favorites[]`, `covers[]`,
`media[]` (`entity`, `name`, `icon`, `sources`, `play`, `power`, `chip`), `power[]`, `windows[]`, `batteries[]`.

## Offene Punkte
- **Stand 26.11. nachmittags:** In HA eingespielt sind raum-card v1.21.1 (Ressource 1bc3365d…, Hash f9e2d4e9…; Leuchtenbild `door` mit `socket`; Leuchtenbilder `panel` (auch `shape: square`) und `mirror`, Regler nur bei dimmbaren Lampen; Kopfzeile zählt Lichtschalter mit; Samsung-Fernbedienung `remote_type: samsung`, App-Knöpfe `apps: [{name, id}]` über `media_player.play_media` mit `media_content_type: app`) und haus-card v0.8.5 (Ressource 0e363120…). Repo und HA stimmen überein. Getestet und ok: Fernseher Küche (Bravia) und Wohnzimmer (Samsung + Sky Q inkl. Fernbedienung, Wake-on-LAN), HomePod Wohnzimmer mit 4 Sendern, Luftreiniger-Stufen über Matter. Noch ohne Rückmeldung: langes Drücken (Farbrad), Ziehen am Rollladen-Bild, Sonos-Cover Küche, Luftreiniger Licht/Kindersicherung/Laden (Bluetooth). Ideen: Sonos Küche ebenfalls mit `stations`, MA-App-Update (vorher Sicherung).
- **Stand 27.11.:** Zurück-Knopf aus dem iPhone-Dashboard: handy-card v0.13 (Ressource 661a6289…, Hash cf566b8e…) hängt bei Sprüngen in andere Dashboards (Raumkacheln, Garten-Kacheln, Wetter) `?from=<aktuelle Seite>` an. raum-card v1.21.2 (Hash a18b4291…) und wetterstation-garten-card v1.3.1 (Hash 0444b2ae…) springen beim Zurück-Knopf zu `from`, falls vorhanden, sonst wie bisher zu `back`. iPad-Verhalten unverändert. Repo und HA stimmen überein.
- **Stand 27.11. später:** raum-card v1.22 (Hash 02849e95…) eingespielt: unter 500 px Breite (iPhone) kompakte Darstellung per `@media (max-width:500px)` – Thermostat neben dem Raumnamen, Leuchtenbilder und Rollläden zu zweit, Steckdosen zu dritt, kleinere Knöpfe. Keine eigenen iPhone-Raumansichten nötig; iPad unverändert. Wohnzimmer ca. ⅓ kürzer.
- **Stand 27.11. abends:** handy-card v0.14 (Hash e27aa645…) eingespielt: Wetter im Stationsstil – Windtext neben dem Kompass, Messwert-Kacheln (`humidity`, `pressure` + `pressure_trend`, `dew_point`, optional `uv`, `rain_day`; max. 4), Regenbalken nur wenn Regen/Schnee kommt, sonst eine schmale Zeile. iPhone-Dashboard: `kiosk_mode: hide_header: true` (obere HA-Leiste weg); stattdessen Menü-Knopf ☰ neben der Begrüßung (öffnet die HA-Seitenleiste per `hass-toggle-menu`), HA rückt den Inhalt bei ausgeblendeter Kopfleiste schon selbst unter die Statusleiste – daher kein eigenes safe-area-inset-top (v0.14.1, Hash d80497c6…; Drucktendenz als mdi-Symbol statt ↗, weil iOS das als Emoji zeigt). Dashboard-Hash 39cec5aad8a1a6ef.
- **Zurück-Knopf, 2. Runde:** Auf dem iPhone zeigte „Zuhause (neu)“ noch die HA-Kopfleiste mit eigenem Zurück-Pfeil (folgt `back_path` → Zuhause neu). Jetzt `kiosk_mode.hide_header: '{{ "iPad" in user_agent or "iPhone" in user_agent }}'` (Dashboard-Hash 70f22c6718c15e95), es bleibt nur der Zurück-Knopf der Karte. Zusätzlich merkt handy-card v0.14.2 (Hash e3007888…) die Herkunft in `sessionStorage['nav-from']` ({to, from}); raum-card v1.22.1 (Hash c00211b7…) und wetterstation-garten-card v1.3.2 (Hash 92aa46ab…) nutzen das, falls `?from=` fehlt.
- **Stand 28.11.:** handy-card v0.16 (Hash 1e802f5a…) eingespielt. Wetter-Messwerte: Symbol + Bezeichnung in einer Kopfzeile, Wert darunter (wie Autark/Heute/Strompreis), „Regen heute“ → „Regen“. Energie: `energy.layout` wählt die Darstellung von Netz/Haus/Akku – `ring` (gewählt: drei Kreise unter dem Haus, laufende Punkte zeigen die Flussrichtung, Ring ums Haus = % autark, Ring um Varta = Ladestand), außerdem `scene` (alt, Schilder auf der Wiese), `tiles`, `flow`, `pins`, `line` (nur Vorschläge). Dashboard-Hash f509da417a49e6ca. Danach v0.16.1 (Hash c8244f98…): Netz-Kreis mit Pfeil (↓ rot = Bezug, ↑ grün = Einspeisung) statt Strommast, Haus-Kreis ohne Autarkie, Strommast samt Leitung im Hausbild entfernt (nur noch bei `scene`/`pins`). v0.16.2 (Hash 0458263c…): Symbole in den Kreisen als HTML über dem SVG – `foreignObject` zeichnet Safari/iOS an falscher Stelle (Symbol landete links oben). Merke: auf dem iPhone kein `foreignObject` verwenden. v0.16.3 (Hash 28b60756…): Netz-Kreis zeigt immer „Netzbezug“ (↓) oder „Einspeisung“ (↑), auch bei wenigen Watt; unter 15 W grau ohne laufende Punkte. v0.16.4 (Hash bf6b2007…): DWD-Warnzeile fasst gleiche Warnungen zusammen und zeigt das späteste Ende („Frost bis morgen 12:00“), „(+n)“ nur für andere Warnarten. Sensoren am 28.11. geprüft: Energiebilanz geht auf (PV + Netz + Akku = Haus), Varta-Vorzeichen stimmt (+ = entlädt); Varta meldet nutzbar 5,87 kWh (`sensor.mb_varta_capacity`), Karte nimmt 6,5 kWh fest (nur in nicht genutzten Layouts sichtbar). v0.17 (Hash 2bbd848b…): HWR-Fenster im Hausbild leuchtet grün, wenn der Varta lädt, rot, wenn er entlädt (ab 15 W; farbiger Rahmen + weicher Schein, pulsiert).
- **Umbau der iPhone-Startseite (ab 28.11.), Schritt für Schritt:** Vorher gesichert in `sicherung/` (handy-card v0.17 + Dashboard). handy-card v0.18 (Hash 66dddd52…) enthält alle neuen Bereiche, jeder nur aktiv, wenn in der Konfiguration eingeschaltet: `hints` (Hinweise: niemand da + Tür/Alarm, Fenster + Regen in 3 h, Lichter an wenn niemand da/nachts, Batterien < `battery_limit`), `quick` (Schnellaktionen Alles aus / Gute Nacht / Verlassen – schalten nur die Liste `lights`, `P_PROTECT` sperrt light/switch.hwr_steckdose = FRITZ!Box fest), `security: true` (Haustür + Alarm in einer Kachel; „entriegelt“ grau, wenn jemand da und nicht Nacht), `persons_style: compact`, `waste_style: compact` (Vortag groß), `camera`, `car`, `garden_status` + `garden_path`, `weather.merge_rows`. Geplante Gesamtkonfiguration: `dashboards/handy-umbau-geplant.yaml`. **Eingeschaltet bisher:** `persons_style: compact`; `security: true` mit `security_cams` (G410 Haustür am Kabel → Standbild alle 10 s nur bei offener Seite; Reolink Auffahrt auf Akku → `snapshot: false`, nur Akkustand + Live per Tippen) und `door.bell: binary_sensor.turklingel_belegung` („Es klingelt!“ / „Zuletzt geklingelt“). handy-card v0.19 (Hash 8c3d0c05…), Dashboard-Hash 734b341b70c521ee. Auto: `charging` darf eine Liste sein (Cupra + evcc). v0.20 (Hash 24627324…, Dashboard 53e81071f56ce43b): Klingel-Kamera mit `live: webrtc` – Tippen öffnet ein Live-Fenster mit `custom:webrtc-camera` (mode webrtc, muted, ui; wie in den anderen Dashboards), der HA-Stream lief nicht sauber. Fenster schließt über ✕ oder Tippen daneben; ohne WebRTC-Karte Rückfall auf das HA-Fenster. v0.21 (Hash f7950cdc…, Dashboard 5b6dd5fc48cd5e29): Standbild der G410 lief fehlerhaft (verschmiert) → stattdessen `live_cam` = dauerhaft eingebettete WebRTC-Karte über der Sicherheits-Kachel (eigener Bereich, Stream startet bei anderen Änderungen nicht neu). `security_cams` und die Reolink-Auffahrt entfernt. v0.22 (Hash f129d622…): Livebild wieder klein (4:3) oben links in der Sicherheits-Kachel, rechts daneben das Schloss als kompaktes Feld (Zustand, Akku, Ab-/Aufschließen, Öffnen). Das WebRTC-Element wird bei Neuaufbau der Kachel nur wieder eingehängt, nicht neu erzeugt. v0.23 (Hash 8584dde4…): Livebild ohne Beschriftung und ohne WebRTC-Bedienleiste/„RTC“ (`ui: false`, `style` blendet .header/.mode/.controls … aus); per `live_cam.ui`/`live_cam.style` überschreibbar. v0.24 (Hash a4ac91c8…, Dashboard bfcff15729cf7340): Wetter kompakt (`weather.compact: true`, ca. 30 % flacher, alle Funktionen) + `merge_rows: true` (trocken: „12 h kein Regen“ und Warnung in einer Zeile). v0.25 (Hash 80ca06cd…, Dashboard 1b02d7fce09d7ab6): Reihenfolge per `order` (Schlüssel hints, quick, weather, persons, security, energy, camera, car, waste); eingestellt: Wetter direkt unter den Personen (Dashboard-Hash 9e5be7eead3cbbe8). Danach `waste_style: compact` eingeschaltet (Dashboard-Hash 0edc91537aeec50a). Dann Schnellaktionen `quick` (Alles aus / Gute Nacht / Verlassen) mit `lights` = 26 Einträge eingeschaltet (Dashboard-Hash 64af6babf00558d0): WZ Sofa, Esstisch oben/unten, Laterne, Stern; Küche Deckenspots, Küchentisch, Kleiner Flur; Flur unten LED 1–4; Speisekammer; HWR-Deckenlicht (switch.shelly1pmmini_…); SZ Nachttische, Hue Go, Deckenlicht; KZ Decke; Büro Ambiente; Bad Ambiente, Hue Sauna, Spiegel (light.badezimmer_aqara_taster_badezimmer); Flur oben 3×. Nicht: Außen, Aqara-Taster WZ/Küche, Steckdosen (FRITZ!Box gesperrt), Ambilight, Wärmelampe, Luftreiniger, Bildschirme. v0.26 (Hash 2672da27…, Dashboard e072543274e8f682): `quick_in_security: true` – die drei Schnellaktionen sitzen jetzt als flache Zeile unten in der Sicherheits-Kachel (unter der Alarmanlage), nicht mehr einzeln oben. v0.27 (Hash 45e9fe95…, Dashboard 1dadc53a8d16efbf): Hausbild – Fenster leuchten nur bei Licht im Raum (`energy.windows`, Nummern: 1+2 Flur oben, 3+4 Bad, 5+8 (Haustür-Glas) Flur unten, 6 WC = switch.shellyplus1pm_d4d4da7cb368, 7 HWR); LED-Schlauch am Dachkasten leuchtet, wenn die Sonne unten ist (keine Entität in HA; optional `energy.eave_led`). v0.28 (Hash 72d1e0fc…, Dashboard c5e71d9bc75791ee): Auto + Garten eingeschaltet – Cupra (Akku %, km elektr., Reichweite, „lädt“ über Cupra-Sensor oder evcc, „Stand hh:mm“ der Daten), Garten (Pooltemperatur; Wärmepumpe nur wenn erreichbar; Tippen → Garten-Seite). Damit ist der Umbau der Startseite bis auf die Hinweise (`hints`) umgesetzt. Garten-Kachel wieder entfernt (Dashboard-Hash 75b28ae35d5833a7); Cupra steht allein. Hinweise vorerst nicht gewünscht. v0.29 (Hash 7e24ff82…, Dashboard ddcdff10c6e61a14): Wallbox-Kachel (evcc) rechts neben dem Cupra – Status lädt/wartet/verbunden/kein Auto, Ladeplan Start–Ende → Ziel-%, Ladevorgang kWh/€/Solar-%, Modus-Knöpfe Aus/Smart/Sofort (select.evcc_carport_mode_2 per select.select_option). v0.30 (Hash 0269fbc8…, Dashboard d259193df6b7ea1a): Hinweise eingeschaltet als Glocke neben ☰ (`hints_style: bell`) – Zahl grau (nur Info) / orange wackelnd (zu tun) / rot (Tür offen); Antippen klappt die Liste unter der Begrüßung auf. Damit ist der Umbau der iPhone-Startseite komplett. v0.31 (Hash 04f81b76…, Dashboard 6b340e89b630b078): schwache Batterien einzeln in der Glocke („Batterie 4 % – Klimasensor HWR“), schwächste zuerst, Namen über `hints.battery_names`. Versuch „Cupra, Zaptec Go und Kamera an der Hausecke“ (gezeichnet und als freigestelltes Foto) am 29.11. auf Wunsch verworfen – nicht eingespielt, Karte zurück auf v0.31. v0.32 (Hash 22fe4eb2…, Dashboard fae6980ab31c3902): Strompreis-Kachel unter Energie (`price_chart`, Ordnungsschlüssel `price`) aus Tibber `outlook_hours` – Balken je Stunde (grün→orange relativ zum Tag, vergangene blass, jetzt umrandet), ★ günstigste Stunde ab jetzt, günstigster 3-Std.-Block (`block`) grün hinterlegt, teuerste Stunde, Umschalter Heute/Morgen sobald Tibber morgen liefert. v0.33 (Hash fe7cfa14…, Dashboard 5cfc7a758e65d14d): in der Energie-Kachel statt „Strompreis“ jetzt „Morgen“ = Solcast-Prognose morgen (`energy.forecast_tomorrow`); „Heute“ zeigt Ertrag / Prognose heute (`energy.forecast_today`), Balken relativ zur Prognose. v0.34 (Hash c04b71dd…, Dashboard a2f5ecb54bf1d4f9): Notfälle – Rauch (4 Rauchmelder) und Wasser (HWR) zeigen einen roten pulsierenden Balken unter der Begrüßung mit Knopf „Alarm quittieren“ (script.rauchalarm_und_alarm_stop, mit Rückfrage) und rote Glocke; Hardwarefehler/Lebensende der Rauchmelder als orange Zeile in der Glocke (`hints.smoke`, `hints.water`, `hints.smoke_faults`, `hints.alarm_stop`). Hinweis: `lawn_mower.robi` gibt es in HA zurzeit nicht.
- **Alarmanlage (nur iPhone):** handy-card v0.15 (Hash ab234eb5…) mit Bereich `alarm: {entity, name}` für Alarmo (`alarm_control_panel.alarmo`, supported_features 15: zu Hause/abwesend/Nacht/Auslösen; kein Code nötig). Unter der Haustür: Schild mit Zustand + „seit … · wer“, Knöpfe Aus/Zuhause/Abwesend/Nacht (Aus mit Rückfrage; Code-Abfrage, falls Alarmo einen verlangt), Verzögerung als Balken (`delay` + `last_changed`), offene Sensoren aus `open_sensors`, bei `pending`/`triggered` großer Knopf „Alarm aus“ und rot blinkende Kachel. Dashboard-Hash da3ebbe7cb699b6d. Nebenbei: Druck/Taupunkt/UV jetzt auch im Render-Schlüssel (aktualisieren sich live).
  - **Abwesend getestet und ok (27.11., 15:57).** Hinweise an Dennis (in Alarmo selbst einzustellen): Abwesend hat keine Verlassens-/Eintrittsverzögerung (sofort scharf → Haustür löst aus); im Modus Zuhause löst die Terrassentür WZ (`binary_sensor.multi_state_sensor_p100_tur_3`) aus (2× um 14:50); der Erschütterungssensor `binary_sensor.multi_state_sensor_p100_belegung_4` kann das Scharfschalten blockieren.
  - Vorher: Alarmo verweigerte „Abwesend“, weil in Alarmo noch der Sensor `binary_sensor.presence_multi_sensor_fp300_belegung_3` eingetragen ist – den gibt es nicht mehr (umbenannt). Fehlende Sensoren zählen für Alarmo als offen. Muss in Alarmo → Sensoren entfernt bzw. durch den richtigen FP300 ersetzt werden (Kandidaten: WC, Bad, Flur unten, Küche). handy-card v0.15.1 (Hash 61ef2045…) zeigt so etwas jetzt als „Nicht umgeschaltet – offen: Sensor fehlt (…)“.
- Arbeitsweise mit Dennis: Änderungen erst als Vorschau zeigen, dann auf „ja, spiel es ein“ einspielen. Nach Kartenänderungen Hinweis auf „Frontend-Cache zurücksetzen“ in der Companion App.
- Rollläden Treppe, Flur oben und Eingang „Alle (Zentral)“ melden keine Position – Shellys in der Shelly-App kalibrieren, dann gehen Ziehen und Schnellwahl automatisch.
- Luftreiniger Küche: Steuerung über Matter (`fan.switchbot_air_purifier`, Stufen niedrig/mittel/hoch/auto). Der Bluetooth-Eintrag `fan.luftreiniger_2` (mit Schlaf/Haustier) reagierte nicht (Signal −78 dBm). Licht, Kindersicherung, Laden und die Sensoren laufen weiter über Bluetooth – prüfen, ob sie schalten.
- Küchen-TV (Sony Bravia, `media_player.bravia_kdl_32w706b`, 192.168.178.103): Einbindung hing tagelang auf „aus“, nach Neuladen am 26.11. ok. Fernstart am TV eingeschaltet – Einschalten aus dem Standby klappt, dauert aber etwa eine halbe Minute. Fernbedienungstasten der Kachel von Dennis am 26.11. getestet: alle funktionieren.
- Music Assistant: keine Musikanbieter eingerichtet (Suche findet nichts). Sender laufen daher per Stream-URL. Fritz, rbb24 Inforadio (Adresse …/rbb/inforadio/…), BB Radio und Chillout Lounge (Epic Lounge) getestet. Neue Sender findet man über das HA-Radioverzeichnis: ws `media_source/browse_media` auf `media-source://radio_browser/country/DE`, dann `media_source/resolve_media` für die Stream-URL. Stream-Adressen für 70/80/90 Oldies, Chillout Lounge, Radio 80 fehlen – vom Sonos auslesen, wenn sie dort laufen. MA-App-Update (2.10.12 →) offen.
- Samsung-TV Wohnzimmer: Einschalten über Automation `automation.fernseher_wohnzimmer_einschalten_per_wake_on_lan` (Trigger `samsungtv.turn_on`, Wake-on-LAN an 28:39:5e:04:55:9b und a4:30:7a:f9:0f:62). Seitdem meldet `media_player.samsung` auch „Einschalten“. Von Dennis am 26.11. getestet: Aus- und Einschalten über die Kachel funktioniert.
- Leuchten als Bild: Wohnzimmer, Küche und seit 26.11. Schlafzimmer (`type: nightstands` = zwei Rattan-Nachttischlampen ohne Gruppen-Entität – Schalten/Helligkeit/Farbe wirken auf beide; `type: go` = Hue Go mittig hinter dem TV, `side: left|right` möglich; `type: ceiling` = flache Rattan-Deckenleuchte von unten gesehen mit Strahlenmuster an der Decke, am Shelly-Schalter mit Leistung). Nachttische von Dennis getestet: ok. Hue-Go-Mitte und Deckenlampe (v1.18.1) eingespielt, Rückmeldung offen. Bad seit 26.11.: `mirror` (Spiegelschrank, Aqara-Taster, nur an/aus) und `panel` (Hue Surimu); Büro: `panel` mit `shape: square` (Hue Aurelle, nur Weißtöne). Eingang seit 26.11.: `door` (Govee-Wandlampen `light.eingang_links_2`/`_rechts_2`, Gruppe `light.wandlampen_eingang`), Strom über Shelly „Außenbeleuchtung“ (`switch.shelly1pmmini_348518df06e4`) als `socket`; „Govee rechts“ (`light.eingang_rechts`, Doppel-Eintrag über gv2mqtt) bewusst weggelassen. Flur unten: `spots` mit den 4 Aqara-LEDs (Gruppe `light.spots_flur_eingang` – steht in HA im Bereich Eingang, soll laut Dennis so bleiben). Weitere Räume nach Fotos von Dennis.
- Laterne Wohnzimmer: Die Shelly-Vintage-Birnen melden in HA nur Helligkeit (kein Kalt-/Warmweiß), daher keine Farbtupfer.
- Esstisch (Hue Ensis): laut Gerätemodell ist `light.tisch` das Uplight und `light.tisch_2` das Downlight – die Namen in HA sagen das Gegenteil. In der Karte gilt vorerst `up: light.tisch_2`; mit Dennis prüfen.
- Räume sind ein Erstentwurf – mit Dennis durchgehen, was raus/rein soll (Batterien stehen je Raum unter „Status“).
- Pool: Wärmepumpe `climate.pool_warmepumpe`, Pumpe/Elektrolyse und Poollicht sind derzeit nicht erreichbar (Winter?). Das alte Pool-Dashboard nutzt teils Entitäten, die es nicht mehr gibt.
- Haus-Karte (Übersicht/Etagen) zählt nur, was unter `lights:` des Raums steht. Schlafzimmer seit 26.11. korrigiert (Nachttische, Hue Go, Deckenlampe-Shelly). In anderen Räumen fehlen die Shelly-Lichtschalter noch (Eingang, Flur unten, WC, HWR, Kinderzimmer, Büro, Flur oben, Terrasse, Carport) – Dennis will das vorerst nicht; bei „Taster“-Schaltern klären, ob sie direkt Licht schalten. Sauna nicht als Licht zählen.
- Schlafzimmer-TV (Samsung GU43AU7179, `media_player.samsung_2`, Fernbedienung `remote.samsung_2`): seit 26.11. `style: tv` mit Fernbedienung, Quellen TV/HDMI und App-Knöpfen. Der TV meldet keine App-Liste, deshalb Apps über bekannte Samsung-App-IDs (Netflix 3201907018807, Prime Video 3201910019365, Disney+ 3201901017640, YouTube 111299001912, Spotify 3201606009684) – Test durch Dennis offen. Einschalten über Wake-on-LAN-Automation.
- Soundbar (Samsung HW-Q80R, `media_player.av_samsung_soundbar_q80r` über DLNA, dazu Music-Assistant-Player `_3`): am 26.11. in HA (Geräte-Bereich) und in „Zuhause (neu)“ vom Kinderzimmer ins Wohnzimmer verschoben. Gerät in HA am 26.11. in „Soundbar“ umbenannt (Entity-ID unverändert). Im alten iPad-mini-Dashboard (`ipad-mini`, Ansicht 13) steht noch eine Soundbar-Kachel.
- **Wichtig – FRITZ!Box:** Die Aqara-H2-Steckdose im HWR (`switch.hwr_steckdose`, dazu die versteckte Entität `light.hwr_steckdose`) versorgt die FRITZ!Box. Sie darf nirgends als Licht oder schaltbare Kachel stehen. Seit 26.11.: Die Haus-Karte zählt im HWR nur noch das Shelly-Licht (`switch.shelly1pmmini_348518e06610`), die Steckdosen-Kachel ist aus der HWR-Ansicht entfernt, die Leistung steht weiter unter „Strom“. Am 26.11. Freigabe für Alexa, Google und Assist bei `switch.hwr_steckdose` und `light.hwr_steckdose` entfernt; keine Automationen/Skripte/Szenen schalten sie. Einschaltverhalten nach Stromausfall (`select.hwr_steckdose_einschaltverhalten`) am 26.11. auf „on“ gesetzt – die Steckdose geht nach einem Stromausfall immer wieder an.
- Flur oben hat keinen Temperatursensor (große Temperatur zeigt „–“).
- Mähroboter-Ansicht im neuen Stil bauen, sobald die Dreame-Integration wieder Entitäten liefert.
- Später: „Zuhause (neu)“ umbenennen/als Standard setzen, alte Einzel-Dashboards löschen – nur nach Rückfrage.
- Name bzw. Gerät für „Aqara Taster“ in der Stromübersicht klären (`sensor.wohnzimmer_aqara_taster_wohnzimmer_leistung`).
- Küche: Gerät hinter `sensor.kuche_aqara_taster_kuche_leistung` klären (in der Karte vorläufig „Deckenlicht (Aqara Taster)“).
- Küche: Terrassentür-Sensor `binary_sensor.bthome_sensor_d867_window` ist nicht erreichbar, deshalb noch nicht in der Karte.
- Ab 2027: Vorjahresvergleich in der Wetterkarte.

## Hinweise für Änderungen
- Nach jeder Änderung an einer Karte muss der Browser komplett neu laden (Strg+Umschalt+R). In der App: Frontend-Cache zurücksetzen, danach die App neu starten.
- Karten-Code ändern: Die Datei hier ändern, testen und dann die Inline-Ressource in Home Assistant mit derselben Resource-ID aktualisieren.

### 2026-11-30 – Terrasse: Govee raus, Lichterkette rein
- `light.terrasse_links` / `light.terrasse_rechts` (Govee) aus dashboard-haus (haus-card Räume, raum-card Terrasse) und dashboard-handy (Garten → Terrasse) entfernt.
- `switch.shellyplus1_a8032ab921fc` (Shelly Plus 1) als „Lichterkette“ eingebaut; in HA umbenannt: Anzeigename „Lichterkette“ (Gerätename), Icon mdi:string-lights, Alias „Lichterkette“ (vorher „Fritz-Repeater“): raum-card unter `switches`, Raumlisten unter `lights`.
- Geprüft: Der Shelly versorgt den Fritz!Repeater 1600 Outdoor NICHT – Schalter war 10 Tage aus, Repeater lief durchgehend (Betriebszeit seit 10.11.).
- tablet-zuhause (alt) unverändert.

### 2026-11-30 – Bewässerung: Brunnenpumpe
- raum-card Bewässerung: `switch.shelly_1pm_gen4` „Brunnenpumpe“ als erste Kachel bei den Zonen (Titel jetzt „Brunnenpumpe & Zonen – von Hand starten“), mit Leistung; zusätzlich Leistungsblock Brunnenpumpe und Batterie „Taster Brunnenpumpe“.
- Bleibt auch im HWR. Steckdosen-Kacheln werden von „Alles aus“ nicht geschaltet.

### 2026-11-30 – raum-card v1.22.2: kein „Lüften empfohlen“ draußen
- Chip „Lüften empfohlen“ (Feuchte ≥ 65 %) erscheint nicht mehr bei `floor: Garten` (Terrasse, Carport, Pool, Bewässerung). Per `outdoor: true/false` übersteuerbar.
- HA-Hash: dc7c5e95…

### 2026-11-30 – raum-card v1.23.0: Mähroboter-Ansicht (eingespielt)
- Neuer Block `mower:` (Mähroboter): Status/Akku/Fortschritt mit Grafik, Start/Pause/Zur Station/Laden & später weiter, Mähwetter (DWD-Wahrscheinlichkeit vs. Schwelle, Nowcast, Wetterstation), Zeitplan (Automatik, Mähtage, Saison-Startzeiten, Ende = Sonnenuntergang wie Automation), Wartung als Restlebensdauer „noch xx %“ mit Reset (dreame_mower.reset_consumable), Einstellungs-Schalter.
- Neue Option `history: false` blendet den 24-h-Verlauf aus.
- Wartungswerte sind Restlebensdauer (Statistik: fallen von 100, springen nach Reset auf 100) – alte Ansicht hatte das umgedreht.
- HA-Hash: b9d5dd38…
- dashboard-haus: neue Subview `mahroboter` (nach Bewässerung) mit raum-card `mower:`; Mäher-Kachel auf Start/Garten → `mahroboter`, dashboard-handy Garten → `/dashboard-haus/mahroboter`. Altes Dashboard `dashboard-mahroboter` (Dreame Mover) unverändert, aber nicht mehr verlinkt (außer ipad-mini).
- Integration dreame_mower ist z. Z. vom Nutzer deaktiviert (Winterpause) → Ansicht zeigt „Nicht verbunden“.

### 2026-11-30 – Kinderzimmer: Beleuchtung aufgeräumt
- raum-card Kinderzimmer: `switch.shellyplus1pm_d4d4da097f98` (Taster-Beleuchtung) aus „Licht“ entfernt.
- LED (`switch.shellyplusplugs_80646fd676ec_led`) und Dartscheibe (`switch.dartscheibe`) von Steckdosen nach `switches` (Licht) verschoben – zählen jetzt als Licht und gehen bei „Alle aus“ der Raumkarte mit aus.
- Nachtrag: LED und Dartscheibe zählen jetzt auch in den Etagen-Raumlisten (haus-card Start/EG/OG/Garten, handy-floor Obergeschoss) als Licht des Kinderzimmers; der Licht-Knopf der Raumkachel schaltet sie mit.

### 2026-11-30 – raum-card v1.24.0: Kinderzimmer-Leuchten (eingespielt)
- Neue Leuchten-Typen: `spotbar` (Deckenschiene mit schwenkbaren Köpfen, `bulbs`, optional `angles`), `dart` (Dartscheibe mit Wandstrahler, switch/light), `ledframe` (LED-Streifen um Türrahmen + Fußleiste, switch/light).
- Kinderzimmer: fixtures Decke (spotbar, light.kinderzimmer_licht + LED 1–3, mit Farbtupfern), Dartscheibe (dart), LED (ledframe).
- HA-Hash: 0d555695…
- ACHTUNG Größe: Inline-Ressourcen max. 128 000 Bytes. v1.24.0 mit Kommentaren wäre 129,9 KB gewesen → alle Zeilenkommentare entfernt und nach `www/raum-card-kommentare.md` ausgelagert; jetzt 126,6 KB. Für weitere Erweiterungen: Einrückung halbieren (spart ~4 KB, braucht einmal Voll-Upload per content=) oder Karte aufteilen.

### 2026-11-30 – raum-card v2.0.0 + raum-leuchten.js v1.0.0: Flur oben (eingespielt)
- Neue Leuchten: `slats` (Holzlamellen-Pendel), `sconce` (Wandlampe mit Holzrosette, `side: right` spiegelt), `stairs` (Treppe mit Wand-Stufenlichtern, switch/light).
- Geplant Flur oben: Deckenlampe (slats, light.wohnzimmer_aqara_sofa_1), Wandlampe 1/2 (sconce, _sofa_2/_sofa_3), Treppenlicht (stairs, switch.shelly1pmg3_dcda0ce02460).
- 128-KB-Grenze gelöst (Nutzer-OK „1“): Leuchten-Zeichnungen in neue Inline-Ressource `www/raum-leuchten.js` ausgelagert (HA-Ressource 6cc2a86c2a644329b1f9edcab52deead, 33,2 KB, Hash c8808e74…). raum-card v2.0.0 jetzt 98,6 KB (Hash dc08a795…), ruft `window.RaumLeuchten.draw()` auf und zeichnet bei spätem Laden nach Event `raum-leuchten` neu.
- Neue Leuchten künftig nur in `raum-leuchten.js` ergänzen.

### 2026-11-30 – handy-card v0.35: Termine (eingespielt)
- iCloud per CalDAV eingerichtet (Nutzer): calendar.privat, familie, arbeit, buro, kalender, calendar, winworker_kalender – alle supported_features 1 (= Termine anlegen möglich).
- Neuer Abschnitt `calendar` (in `order`): `calendar: {days, max, default, entities: [{entity, name, color, write:false}]}`; lädt Termine per REST `calendars/<id>` alle 10 min, gruppiert nach Tagen, Farbstreifen je Kalender.
- „+ Termin“: Formular (Titel, Kalender, ganztägig, Datum/bis Datum, von/bis) → `calendar.create_event`, danach neu laden.
- Eingespielt (Nutzerwunsch): nur Privat (blau, Standard für neue Termine), Arbeit (rot), Familie (grün); 14 Tage, max. 6 Termine; Platz direkt unter Wetter.
- HA-Hash handy-card: 8c4baf4e… (120,3 KB – noch 7,7 KB bis zur 128-KB-Grenze!)

### 2026-11-30 – handy-card v0.36: Monatskalender (eingespielt)
- Kalender-Symbol oben neben der Glocke (nur wenn `calendar` gesetzt), blaue Zahl = Termine heute.
- Antippen öffnet Monatsansicht: ‹ Monat ›, Raster Mo–So, farbige Punkte je Kalender, heute blau, gewählter Tag gefüllt; darunter Termine des Tages und „+ Termin“ (Datum vorbelegt).
- Platz: Zeilenkommentare aus handy-card entfernt (−4,5 KB) → 121,3 KB. HA-Hash a944c7f0….
- Termine-Kachel auf Wunsch entfernt (`calendar` aus `order` raus); `calendar:`-Konfiguration bleibt, weil Symbol und Monatsansicht sie nutzen.

### 2026-11-30 – Ideenliste bereinigt
- NICHT gewünscht (nicht mehr vorschlagen): Einkaufsliste, zusätzliche Hinweise in der Glocke (Poolthermometer-Batterie, Zigbee2MQTT-Update), CUPRA-Kalender, WinWorker-/Schulferien-Kalender.
- Offen: Heizung (Vorschläge gemacht), Medien, Rollläden in Schnellaktionen, Aufräumen (Dreame-Mover-Link ipad-mini, Govee in tablet-zuhause).

### 2026-11-30 – handy-card v0.37 + handy-energie.js v1.0.0: Heizung (Variante C, eingespielt)
- Flammen-Symbol oben links neben Kalender (orange Zahl = Räume, die gerade heizen; ohne Heizen Heizkörper-Symbol).
- Antippen: Übersicht aller 8 Shelly-Wanddisplays (Ist, Soll mit −/+ in 0,5er-Schritten, „heizt“ orange / „Fenster offen“ blau / „Temperatur erreicht“), Raumname führt in die Raumansicht.
- „Alle −1 °C“: speichert vorher per `scene.create` (scene.heizung_vorher, snapshot_entities) und senkt dann ab; „Alle zurück“ = `scene.turn_on scene.heizung_vorher`.
- Config: `heating: {eco: 1, step: 0.5, rooms: [{name, entity, path, windows: [...]}]}`.
- Platz (Nutzer-OK „1.“): Energie-Szene in neue Inline-Ressource `www/handy-energie.js` ausgelagert (HA-Ressource 0a61917d12a74f9a95a1f5e64d06e94b, 22,3 KB, Hash 8a1e76e2…), `window.HandyEnergie.call(card, P_fmt, P_icon)`; Karte zeichnet bei spätem Laden nach Event `handy-energie` neu. handy-card jetzt 105,2 KB (Hash 7b13e4d2…).
- Kopfzeile mit 4 Knöpfen unverändert gelassen (Gruß darf umbrechen).

### 2026-11-30 – handy-card v0.38: Rollläden (Variante B, eingespielt)
- Nutzer wählt Variante B: eigenes Rollladen-Symbol oben (gelbe Zahl = offene Rollläden, Kopfknöpfe dann 34 px), öffnet eigenes Blatt „Rollläden“ (keine Reiter). Rollläden nach Etagen, je Zeile Status/Position mit Balken und ↑ ■ ↓; oben „Alle auf“, „Alle zu“, „Terrasse auf/zu“ (Wohnzimmer groß + Küche Terrassentür, wie Taster-Automation).
- Shelly „Zentral“ (cover.shellyplus2pm_d48afc423e9c) auf Nutzerwunsch NICHT verwendet; „Alle“ schickt die Liste der 16 Einzel-Rollläden.
- Schnellaktion kann `covers: 'close'` (schließt alle offenen Rollläden), ist aber in Variante B NICHT konfiguriert.
- Erster Einspiel-Versuch (Reiter-Variante) vom Nutzer abgelehnt; Variante B dann eingespielt. HA-Hash 1c2dbccf… (109,2 KB).
- Hinweis: Fahren übers Dashboard zählt für die Override-Automation als manuelle Bedienung.
- Config: `covers: {terrace: [...], groups: [{name, items: [{name, entity}]}]}`.

### 2026-12-01 – handy-card v0.39: iPad-Querformat, „Zuhause (neu)“ umgebaut
- Wunsch: „Zuhause (neu)“ (dashboard-haus) soll genauso aussehen/funktionieren wie das iPhone-Dashboard, nur fürs iPad mini quer angepasst.
- Ab 1000 px Breite: Startseite als 3 Spalten (Kopfzeile über alle), Etagenseiten mit 4 Raumkacheln je Reihe, max. 1240 px breit. iPhone unverändert.
- Plan: in dashboard-haus Start/Erdgeschoss/Obergeschoss/Garten durch handy-card/handy-floor (Konfig wie dashboard-handy, base_path /dashboard-haus) ersetzen; Raumansichten (raum-card), Wetter, Bewässerung, Mähroboter bleiben. Reihenfolge iPad: hints, persons, weather, waste, security, camera, energy, car, price.
- EINGESPIELT (2026-12-01): handy-card v0.39 (HA-Hash 4ac4b52d…). dashboard-haus: Start = handy-card, Erdgeschoss/Obergeschoss/Garten = handy-floor (Konfig wie dashboard-handy, base_path /dashboard-haus, iPad-Reihenfolge). Alte Haus-Startseite/Etagen (haus-card) gesichert in `sicherung/haus-dashboard-2026-12-01.yaml` (Rückweg: Views start/erdgeschoss/obergeschoss/garten daraus zurückspielen). haus.yaml ohne YAML-Anker neu geschrieben.
- Hinweis: Änderungen an der iPhone-Startseite (dashboard-handy) künftig auch in dashboard-haus nachziehen.

### 2026-12-01 – handy-card v0.40 (in v0.41 eingespielt): feste iPad-Spalten
- Rückmeldung iPad: Spalten-Automatik schnitt Energie unten ab. Neu: Option `wide_columns` (nur ≥1000 px) mit fester Aufteilung, z. B. [{items:[persons,weather,waste],w:1.05},{items:[security,car],w:1},{items:[energy,price],w:0.85}]; Spalten sind 2er-Grids wie am iPhone; Leiste unten auf dem iPad flacher (Symbol + Text in einer Zeile).
- Gemessen bei 1133×744: Spalten enden bei 647/630/655 px, Leiste ab 692 px → alles ohne Scrollen sichtbar.
- Kacheln werden nur umgehängt, wenn die Reihenfolge nicht stimmt (sonst würde der Live-Stream neu starten).

### 2026-12-01 – handy-card v0.41 (EINGESPIELT): Cupra-&-Wallbox-Karte, iPad-Aufteilung
- `car_style: card`: gemeinsame Karte (Kopf mit Status geparkt/angesteckt/lädt + Stand), Ringe Akku (+ km elektr.) und Tank (+ km), Gesamtreichweite groß, Chips verriegelt/Tür-Fenster offen (nur wenn offen)/km-Stand/Service in x Tagen, darunter Wallbox (Status, letzte Ladung, Modus Aus/Smart/Sofort aus den select-Optionen).
- Neue car-Keys: fuel_level, fuel_range, odometer, service_days, locked (binary_sensor …_turen_verriegelt, device_class lock: off = verriegelt), doors_open, windows_open, plug, updated.
- iPad-Spalten: Spalten füllen die Höhe (letzte Kachel streckt sich), Aufteilung [persons, weather, waste] w1.08 | [security, car] w1 | [energy, price] w0.85. Gemessen 1133×744: natürliche Höhen 581/602/588 von 615 px.
- EINGESPIELT (2026-12-01): handy-card v0.41 (HA-Hash 709f10e6…). dashboard-haus: wide_columns + car_style card + neue car-Keys (name „Cupra Formentor“); Kamera steht auf dem iPad in keiner Spalte und entfällt dort. dashboard-handy: ebenfalls car_style card + neue car-Keys (Wunsch: Cupra-Karte auch aufs iPhone).

### 2026-12-01 – handy-card v0.42 (EINGESPIELT): iPad passt sich an
- Foto vom iPad: Mitte (Cupra) und rechts (Strompreis) unten abgeschnitten, Müllabfuhr links riesig/leer. Ursache: Kacheln haben overflow:hidden → Spalten wurden still gestaucht statt sichtbar zu passen; echte Höhen hängen vom Zustand ab (Regenkurve, „Morgen: Tonne“, Alarmtext).
- Neu `wideFit()`: misst je Spalte die natürliche Höhe und verkleinert nur bei Bedarf die ganze Spalte per CSS-zoom (min. 75 %). `.wc3` mit grid-template-rows:minmax(0,1fr), `.wcol` min-height:0.
- Neue Aufteilung für dashboard-haus: [persons, weather, car] w1.08 | [security, waste] w1 | [energy, price] w0.85.
- EINGESPIELT (2026-12-01): handy-card v0.42 (HA-Hash df811f19…), dashboard-haus wide_columns neu.

### 2026-12-01 – handy-card v0.43 (EINGESPIELT): große Mülltonnen auf dem iPad
- Wunsch: Tonnen größer; nur wenn eine dran ist (heute/morgen) dürfen sie klein sein. Kompakt-Müll bekommt Klasse `big`, wenn nichts fällig ist; nur ≥1000 px: 2×2-Kacheln füllen die Kachel, Tonne 36×44, Name 15 px, Datum darunter.
- Datum der Tonnen jetzt mit Monat („Do 3.12.“), auch auf dem iPhone. EINGESPIELT (2026-12-01), HA-Hash 08f4441c…

### 2026-12-01 – handy-card v0.44 (EINGESPIELT): Begrüßung „Familie“
- Neue Option `greeting_name` (statt Vorname des HA-Benutzers). dashboard-haus: `greeting_name: Familie` ; iPhone bleibt persönlich.
- EINGESPIELT (2026-12-01): HA-Hash 936ece5c…, dashboard-haus greeting_name gesetzt.

### 2026-12-01 – handy-card v0.45 (EINGESPIELT): Bildschirmschoner (Variante A)
- Option `screensaver: {timeout: 120}` (Sekunden ohne Berührung). Vollbild: große Uhr, Datum, Wetter (Symbol, Temperatur, Zustand), darunter nur Wichtiges: Tonne heute/morgen, Alarmanlage scharf, Fenster/Tür/Schloss- und Rauch/Wasser-Hinweise (max. 3).
- Nach Sonnenuntergang schwarz und stark gedimmt; Inhalt verschiebt sich bei jedem Neuzeichnen leicht.
- Tippen beendet ihn (der Tipp löst nichts dahinter aus). Klingel (door.bell), Rauch/Wasser (hints.smoke/water) oder Alarm ausgelöst → sofort Startseite. Startet nicht, solange ein Fenster/Sheet offen ist; nur auf der Startseite (Karte muss sichtbar sein).
- Größe ~125 KB (Limit 128 KB) – künftige Erweiterungen auslagern.
- EINGESPIELT (2026-12-01): HA-Hash 87c8e44a…, dashboard-haus `screensaver: {timeout: 120}`.

### 2026-12-01 – raum-card v2.1.0 (EINGESPIELT): Räume auf dem iPad kompakter
- Wunsch: Räume auf dem iPad zu groß, zu viel Scrollen. Neu nur bei `(min-width:1000px) and (max-height:900px)` (iPad quer): die kompakten iPhone-Regeln (Hero, Kacheln, Rollläden, Medien, Status) gelten auch dort; Leuchten-Kacheln bis 4 pro Reihe (Bild 112 px), TV-Bild 110 px.
- Halbe Blöcke (Rollläden, Medien, Strom, Raumklima, Status, …) liegen in `.hc3` mit 3 Spalten; `hLay()` verteilt sie jeweils in die kürzeste Spalte (sonst `display:contents` → normales Raster). Status ist jetzt ein halber Block.
- Gemessen 1133 px breit (Mock): Wohnzimmer 2543 → 1533 px, Küche 2419 → 1170, Schlafzimmer 2278 → 1425, Kinderzimmer 1930 → 1166, Büro 1845 → 1264, Eingang 1635 → 965.
- EINGESPIELT (2026-12-01): HA-Hash e40c7977… (Ressource 1bc3365d…). Hinweis: lovelace-wallpanel ist als HACS-Ressource installiert, wird aber nicht genutzt (Bildschirmschoner ist eigener Teil der handy-card).

### 2026-12-01 – raum-card v2.2.0 (EINGESPIELT): Steckdosen in die Spalten, Medien kompakter
- iPad quer: Steckdosen-Block (Klasse `sk`) kommt mit in die 3 Spalten (nur wenn beim Aufbau die iPad-Abfrage greift, sonst bleibt die Reihenfolge am iPhone gleich); Steckdosen dort 3 pro Reihe.
- Player (HomePod) kompakter: Cover 54 px, kleinere Tasten/Titel, engere Lautstärke- und Senderzeile; Soundbar-Zeile flacher.
- Wohnzimmer (Mock) 1533 → 1319 px.

### 2026-12-01 – raum-leuchten v1.1.0 (EINGESPIELT): Stern im Wohnzimmer
- Neuer Leuchten-Typ `star` (Papierstern, 8 Zacken mit Sternchen-Löchern, an einer Schnur; an = warm leuchtend, aus = grau).
- Wohnzimmer : fixture `star` für `switch.wohnzimmer_stern` (+ power), Stern unter `switches` (zählt bei „x von y Lichtern an“ und „Alles aus“), aus `sockets` entfernt.
- EINGESPIELT (2026-12-01): raum-card v2.2.0 (HA-Hash 1691c1c2…), raum-leuchten v1.1.0 (0385adc6…); dashboard-haus Wohnzimmer (Stern als Leuchte, aus Steckdosen raus) und Erdgeschoss-Übersicht; dashboard-handy Erdgeschoss-Übersicht: Stern zählt bei den Wohnzimmer-Lichtern. Die Raumseite selbst ist auf iPhone und iPad dieselbe (room_base /dashboard-haus).

### 2026-12-01 – raum-card v2.3.0 (EINGESPIELT): Wall Display statt Thermostat-Ring
- Im Kopf jedes Raums mit `climate.shellywalldisplay_*` wird statt des Rings das Shelly Wall Display gezeichnet (weißer Rahmen, Kamera-Punkt, dunkler Bildschirm): Uhrzeit (läuft mit), Datum, „heizt · Soll x°“ bzw. „Heizung aus“, unten Ist-Temperatur und Feuchte. Tipp aufs Display = Thermostat-Details; −/Heizen/+ bleiben darunter.
- Abschaltbar je Raum mit `climate_style: dial` (oder erzwingen mit `climate_style: walldisplay`).
- Nachbesserung: Mit Wall Display entfällt links die Zeile „Feuchte · Soll“ (steht ja im Display); Rahmen rundum gleich breit (Bildschirm 154×154 mittig, Kamera-Punkt im linken Rand).
- Auch der Chip „heizt“ entfällt bei Wall Display (steht orange im Display).
- EINGESPIELT (2026-12-01): raum-card v2.3.0, HA-Hash d40aa9ca…

### 2026-12-01 – raum-card v2.3.1 (Fehlerbehebung, direkt eingespielt): Wall Display aus HTML
- Rückmeldung: Plus/Minus regeln zwar (HA-Verlauf: Soll 22 → 22,5 → 23 → 23,5), aber die Soll-Zahl im gezeichneten Display änderte sich auf dem Gerät nicht. Im Chromium-Test ok → vermutlich Safari/WebKit zeichnet SVG-Text nicht neu.
- Display jetzt aus HTML (div/span, Schrift in cqw per container-type), Größen über eigene `.dial .wdf`-Regeln (200/170/118/112 px). HA-Hash a6bda06d…
- 2026-12-01: Wohnzimmer → Steckdosen-Block: Ambilight (`light.neo_3`, „Ambilight TV“, Govee) als Kachel ergänzt (an/aus per Tipp). Direkt eingespielt auf Wunsch.

### 2026-12-04 – raum-card v2.5.0 (EINGESPIELT, mit OK): Räume auf dem Tablet als Bedienfeld
- Nur Tablets quer (min-width 1000px und max-height 900px), nicht bei `mower` und nicht mit `tablet: classic`. iPhone unverändert.
- Links die Raumtafel: Name, Temperatur, Hinweise, darunter oben das Wall Display (bis 236 px) mit den Heiz-Knöpfen.
- Rechts ein einziges Bedienfeld: Licht als gleich große Kacheln (Leuchten mit Bild, Farbe der Lampe als Hintergrund, Helligkeit unten), Szenen in einer wischbaren Zeile, Rollläden mit Fensterbild und ▲■▼ (bei Platz auch Auf/Halb/Schlitze/Zu), Medien als kompakte Kacheln (`mini()`).
- `fit()` wählt Spaltenzahl (Licht möglichst in vollen Reihen) und Kachelhöhe so, dass nichts scrollt; übriger Platz geht an die Rollläden.
- Weggelassen auf dem Tablet: Farbknöpfe (langes Drücken auf das Bild öffnet die Lampe), Strom-Karte (Summe als Hinweis), Verlauf; Fenster/Batterie nur wenn offen/leer.
- Fehlerbehebung für alle: kein „unknown“-Szenenhinweis mehr.
- HA-Hash e6b18409…, 118.810 Byte. Rückweg: Inhalt von Commit 3429c98~1 (v2.3.1, Hash a6bda06d…).

### 2026-12-05 – raum-card v2.8.3 (EINGESPIELT, mit OK): TV und HomePod füllen ihre Kacheln, Vorschaubild ganz
- Rückmeldung (Foto iPad mini): Fernseher und HomePod passten nicht – TV-Bild winzig, unten Lücke, Sender abgeschnitten.
- Ursache: der unscharfe Hintergrund `.pbg` (inset −30 px) zählte in `fit()` als Überlauf → Karte immer in kleinster Stufe. Jetzt werden nur die Kinder der Kacheln gemessen (absolut positionierte nicht).
- Sender/Quellen brechen um (`pw`), wenn Platz ist; sonst wischbare Reihe. HomePod-Cover 96 px (kompakt 72 px), Inhalt gleichmäßig verteilt.
- TV-Vorschaubild auf dem Tablet `object-fit:contain` (ganz sichtbar), Ränder mit unscharfer Kopie (`.tvbg`) gefüllt; mind. 110 px hoch, dafür werden zuerst die Leuchten-Bilder kleiner. Titel liegt unten links über dem Bild.
- Geprüft: alle Räume aus/an, vier Tablet-Größen – nichts abgeschnitten; iPhone unverändert.
- HA-Hash 147bd204…, 123.882 Byte. Rückweg: Inhalt von Commit 893c283 (v2.8.2, Hash a016acae…).

### 2026-12-05 – raum-card v2.8.2 (EINGESPIELT, mit OK): Wall Display quadratisch
- Rückmeldung (Foto iPad mini, Wohnzimmer): Wall Display wirkte hochkant statt quadratisch. Sonst alles sichtbar (TV mit Quellen, HomePod, Rollläden mit Schlitze).
- Ursache: nur die Breite war gesetzt, die Höhe kam über `aspect-ratio:1` – Safari zieht das Display trotzdem in die Höhe (in Chromium nicht sichtbar).
- Jetzt Breite und Höhe ausdrücklich gleich (`--wd`, normal 150 × 150 px), Inhalt wird abgeschnitten statt das Display zu vergrößern.
- HA-Hash a016acae…, 122.245 Byte. Rückweg: Inhalt von Commit a6e1fde (v2.8.1, Hash 2dab604e…).

### 2026-12-04 – raum-card v2.8.1 (EINGESPIELT, mit OK): nichts mehr abgeschnitten
- Rückmeldung zu v2.8.0 (Foto Wohnzimmer): unten alles abgeschnitten; Rollläden lieber als normale Rollläden-Bilder; Schlitze vermisst; Soundbar weg; Luftreiniger-Kachel anpassen.
- Rollläden auf dem Tablet immer im Standard-Stil (auch bei `cover_style: scene`), ▲ ■ ▼ und Schlitze (20 %, leuchtet weiß) in einer Reihe. iPhone unverändert.
- Medien: `fit()` erkennt jetzt auch abgeschnittene Inhalte in den Karten und rechnet nach jedem Medien-Update neu. Reihenfolge bei Platzmangel: Leuchten-Bilder bis 116 px → TV kompakt (`tk`) und Leuchten bis 60 px → Karte scrollt (`tks`, sollte nie nötig sein). Laufender TV bekommt die breitere Spalte.
- Raster bleibt im Bildschirm (`grid-template-rows:minmax(0,1fr)`), Wall Display bis 100 px.
- Luftreiniger auf dem Tablet hochkant: Name, Luftqualität und Ein/Aus oben, großes Bild, Stufen 2×2.
- Neu: `tablet: false` an einem Medien-Eintrag blendet ihn nur auf dem Tablet aus. Gesetzt bei der Soundbar im Wohnzimmer (dashboard-haus, View wohnzimmer).
- Geprüft mit Testskript (alle 16 Räume, aus/an, 1097×686 bis 1366×768): nichts abgeschnitten.
- HA-Hash 2dab604e…, 122.018 Byte. Rückweg: Inhalt von Commit f9f24e7 (v2.8.0, Hash 88ec1c82…); Soundbar: `tablet: false` wieder entfernen.

### 2026-12-04 – raum-card v2.8.0 (EINGESPIELT, mit OK): Licht-Leiste oben, Rollläden groß
- Rückmeldung zu v2.7.0 (Foto Küche): Proportionen passten nicht – Wall Display zu groß, Rollläden zu klein, unten rechts leer.
- Links: Wall Display höchstens 150 px (bis 120 px), Rollläden füllen den Rest (Kachel 64–132 px hoch, großes Fensterbild, Name oben, ▲■▼ mit 40 px darunter).
- Rechts oben die Licht-Leiste: Leuchten nebeneinander (bis 4 in einer Reihe, Bildhöhe `--fh` 176 → 90 px), darunter kleine Lampen-/Steckdosen-Kacheln und Szenen.
- Rechts unten Musik, TV und Luftreiniger nebeneinander (`--mc` Spalten, höchstens 3), füllen die ganze Höhe; TV-Bild wächst mit.
- HA-Hash 88ec1c82…, 118.515 Byte. Rückweg: Inhalt von Commit 361cc30 (v2.7.0, Hash 5a6dfe65…).

### 2026-12-04 – raum-card v2.7.0 (EINGESPIELT, mit OK): Klima-Kachel, große Leuchten, volle Medien-Steuerung
- Nur Tablets quer, iPhone unverändert.
- Links: Wall Display oben, darunter die Klima-Kachel mit den Rollläden aller Räume (auch Küche), Kopfzeile „Rollläden“ mit Alle auf/zu. `fit()` verkleinert das Wall Display (236 → 150 px), bis die Rollläden darunter passen.
- Rechts zwei Spalten: Licht (große Leuchten-Kacheln mit Bild zum Antippen oben/unten, Bildhöhe `--fh` 240 → 96 px; Lampen und Steckdosen als kleine Kacheln; Szenen) und „Musik & TV“ (volle Player- und TV-Steuerung, TV-Bild `--tvh`; Luftreiniger kompakt darunter).
- `mini()` entfernt. Passt nichts, scrollt die Licht-Spalte statt zu quetschen.
- HA-Hash 5a6dfe65…, 117.548 Byte. Rückweg: Inhalt von Commit 0d5271e (v2.5.0, Hash e6b18409…).

### 2026-12-01 – handy-card v0.46 (EINGESPIELT): Akkustand an der Wallbox von evcc
- Problem: `sensor.carport_cupra_formentor_akkustand` springt (heute 1 → 19 → 1 → 5 → 15 → 17 → 1 %), meldet oft 1 % / 0 km. evcc 11 %, Tibber 10 %, CUPRA-App 15 %.
- Neu: car-Keys `soc_alt` / `range_electric_alt`. Ist das Auto angesteckt (car.plug oder wallbox.connected), nimmt die Karte diese Werte (geplant: `sensor.evcc_carport_vehicle_soc_2`, `sensor.evcc_carport_vehicle_range_2`), sonst die CUPRA-Werte. Tipp auf den Akku-Ring öffnet dann den evcc-Sensor.
- EINGESPIELT (2026-12-01): handy-card v0.46 (HA-Hash c92849dc…), soc_alt/range_electric_alt in dashboard-haus und dashboard-handy.

### 2026-12-01 – handy-card v0.47 (Fehlerbehebung, direkt eingespielt): Ladestatus an der Wallbox
- Karte zeigte „lädt“, obwohl evcc seit 20:12 nicht mehr lud (Smart, Plan ab ~23:45): `binary_sensor.carport_cupra_formentor_laden` stand noch auf on (CUPRA meldet sich selten, zuletzt 19:40).
- Jetzt: Ist `wallbox.connected` an, zählt für „lädt“ nur `wallbox.charging` (evcc); sonst wie bisher alle `car.charging`-Sensoren. HA-Hash 596d72e8…

### 2026-12-02 – handy-card v0.48 (EINGESPIELT): Tonne im Bildschirmschoner mit Bild
- Fällige Tonne (heute/morgen) im Bildschirmschoner nicht mehr als kleiner Chip, sondern als eigene Kachel mit Tonnenbild (92 px hoch, `waste[].image`), „Morgen: Gelbe Tonne“ groß und „heute Abend rausstellen“ darunter; mehrere Tonnen nebeneinander.
- Größe handy-card jetzt ~126 KB (Limit 128 KB) – nächste größere Erweiterung muss in eine eigene Datei.
- EINGESPIELT (2026-12-02): handy-card v0.48, HA-Hash c0e2a381…

### 2026-12-02 – handy-card v0.49 (EINGESPIELT): Bildschirmschoner nachts heller
- iPad hängt im kleinen Flur vor der Küche; Schoner war nachts zu dunkel (Inhalt 38 % Deckkraft). Neu Standard 80 %, einstellbar mit `screensaver: {night: 0.6}` usw. Tagsüber unverändert.
- EINGESPIELT (2026-12-02): handy-card v0.49, HA-Hash 41cde2c5…

### 2026-12-03 – handy-card v0.50 (EINGESPIELT): Rückfrage bei der Alarmanlage
- Wunsch: beim Scrollen versehentlich Alarm-Modus umgestellt. Jetzt fragt jede Umstellung (Aus/Zuhause/Abwesend/Nacht, auch „Alarm aus“) in einem Fenster unten nach: „Alarmanlage auf „Abwesend“?“ → Abbrechen / Scharf schalten (blau), bzw. „Alarmanlage ausschalten?“ → Ausschalten (rot). Tipp daneben = Abbrechen. Ersetzt das alte Browser-confirm beim Ausschalten. Code-Abfrage danach wie bisher.
- Getestet nur in der Vorschau (Mock), Alarmo selbst nicht geschaltet.
- Größe handy-card jetzt 127.075 Bytes (Limit 128.000) – keine weiteren Funktionen mehr ohne Auslagern!
- EINGESPIELT (2026-12-03): HA-Hash 242fbf47…
- ACHTUNG Fremdänderung gefunden: Zwischen v0.49 und v0.50 hat jemand anderes (nicht diese Sitzung) in HA die Zeile `${window.HandySchonerExtras ? window.HandySchonerExtras(this, P_fmt, P_icon, P_WX) : ''}` in `ssDraw()` ergänzt und eine neue Ressource „Handy-Schoner Extras“ v1.1.0 angelegt (id 59a5a9f4…, Hash 552c2450…, 6,2 KB): Bildschirmschoner zeigt zusätzlich 24-h-Wetter, 3-Tage-Vorschau, Wetterwarnung, Energie, Cupra-Stand, nächste Tonne und rbb24-Nachrichten (`input_text.rbb_nachricht_1..3`). Beides übernommen: Zeile in www/handy-card.js, Datei als www/handy-schoner-extras.js. Vor dem nächsten Einspielen immer den HA-Hash prüfen!

### 2026-12-03 – Auslagerung: handy-blaetter.js v1.0.0 + handy-card v0.51 (EINGESPIELT)
- Grund: handy-card war bei 127 KB (Limit 128 KB).
- Neue Ressource „Handy-Blätter“ (id cb37bfa4…, Hash 63a76587…, 17 KB): Fenster Termin anlegen (calForm), Monatskalender (month/monthDraw), Heizung (heat/heatDraw/tabs) und Rollläden (covDraw) samt CSS (.mo/.ht/.cfm-Formularfelder; CSS wird beim Öffnen per `blCss()` in den Shadow-Root gehängt).
- Mechanik: `window.HandyBlaetter({ P_esc, P_icon })` liefert die Methoden, handy-card mischt sie per `Object.assign(HandyCard.prototype, …)` ein (`P_mix`, auch auf Event `handy-blaetter`). Bis dahin Platzhalter, die nichts tun.
- handy-card jetzt 111 KB (HA-Hash 3382e4a2…) → ~17 KB Luft.
- Getestet (Chromium, Mock): Heizung, Rollläden, Monatskalender, Termin-Formular, Startseite iPhone/iPad und Alarm-Rückfrage pixelgleich zu vorher (Abweichungen nur Animationen).

### 2026-12-03 – „Haus heute“ (EINGESPIELT): handy-blaetter v1.1.0 + handy-card v0.52
- Neuer Schnellstart-Knopf (quick-Eintrag mit `report: true`) öffnet das Fenster „Haus heute“ (Code in handy-blaetter.js: report/reportDraw, aktualisiert alle 20 s):
  - Fazit-Text (Sonne bisher, Anteil eigene Energie, Netzkosten heute, Preisniveau, Überschuss jetzt).
  - „Waschen?“-Empfehlung: Überschuss > 1200 W oder Einspeisung > 800 W → „Ja – jetzt“; sonst günstigstes 2-Stunden-Fenster der nächsten 26 h aus `outlook_hours` des Strompreis-Sensors (≥ 15 % billiger → „Besser ab HH:MM“, mit Kosten pro Waschgang ~1 kWh); Tipp bei sonnigem Morgen (≥ 8 kWh Prognose).
  - Kacheln Jetzt (Haus, Solar/Überschuss, Netz, Akku, Preis, Bestpreis), Heute bisher (Verbrauch, Solar+Prognose, Kosten+Ø ct, Netzbezug, Einspeisung, Autarkie), Morgen (Sonne), Rund ums Haus (Alarm, Haustür, Fenster, Lichter, Heizung, draußen, Tonne, Auto, wer zu Hause).
- Neue Konfig `report:` consumption_today: sensor.hausverbrauch_tag, import_today: sensor.netzbezug_tag, export_today: sensor.netzeinspeisung_tag, cost_today: sensor.tibber_pulse_stadtvilla_kumulierte_kosten (optional wash_kwh, wash_hours, surplus_w, sunny_kwh).
- Schnellstart-Leiste: ab 4 Knöpfen 2×2-Raster (sonst zu breit).
- Änderung auf Wunsch: „Rund ums Haus“ entfernt. Neu ganz oben „Stromkosten“: Heute bisher (`report.cost_today` = sensor.stromkosten_haus_tag, darunter „gestern“ aus last_period), Monat bisher (`report.cost_month` = sensor.stromkosten_haus_monat, darunter kWh vom Netz aus `report.consumption_month` = sensor.stadtvilla_monatlicher_nettoverbrauch), Hochrechnung für den ganzen Monat (bisher ÷ vergangene Tage × Monatstage) mit Vormonat aus last_period. In „Heute bisher“ statt Kosten jetzt „Ø Preis“ je kWh vom Netz.
- Erweiterung (Wunsch 1–5, nicht 6/7 = keine Top-Verbraucher, keine Push): handy-blaetter v1.2.0 / handy-card v0.52
  1. „Gespart heute/Monat“ = eigener Strom (Verbrauch − Netzbezug) × Ø Netzpreis (Kosten ÷ Netzbezug). Monat aus Recorder-Statistik (`recorder/statistics_during_period`, period day, change) + heute.
  2. „Letzte 7 Tage“: Balken der Tageskosten (Statistik-change von report.cost_today, heute = aktueller Wert).
  3. Budget-Balken (`report.budget`, Vorschlag 200 €): verbraucht (kräftig) + Hochrechnung (blass), grün/orange/rot.
  4. „Davon Auto“ (`report.car_cost` = sensor.evcc_cstotal_cupra_formentor_charging_sessions_vehicle_cost, steigt nur): heute = jetzt − Tages-max gestern, Monat = jetzt − max am Vormonatsende.
  5. Knopf zeigt „Haus heute · 11 €“ (Kosten heute; report.cost_today ist in keys()).
- Statistik wird alle 10 min neu geladen.
- Budget nicht gewünscht → `report.budget` wird nicht gesetzt (Code bleibt optional drin).
- EINGESPIELT (2026-12-03): handy-blaetter v1.2.0 (HA-Hash 6c6f2adb…), handy-card v0.52 (da985be0…); in dashboard-haus und dashboard-handy Schnellstart-Knopf „Haus heute“ + `report:`-Konfig (ohne Budget).
- 2026-12-03 Korrektur (VORSCHAU v0.53): „Schnellstart“ meinte die Knopfleiste oben (neben Heizung/Rollläden/Kalender/Glocke), nicht die Leiste in der Alarm-Kachel. Neu: Knopf `rpb` (Symbol mdi:home-analytics, Zahl = Kosten heute) ganz links oben, sobald `report:` konfiguriert ist; data-act="report". Auf dem iPhone (≤500 px) steht die Knopfleiste dann unter der Begrüßung (sonst 3-zeilige Begrüßung). Der quick-Eintrag „Haus heute“ soll beim Einspielen wieder aus beiden Dashboards raus (Alarm-Kachel wieder 3 Knöpfe).
- EINGESPIELT (2026-12-03): handy-card v0.53 (HA-Hash dab6799e…): „Haus heute“ oben in der Kopfleiste; quick-Eintrag aus beiden Dashboards entfernt (Alarm-Kachel wieder 3 Knöpfe). Der Knopf erscheint automatisch, sobald `report:` konfiguriert ist.

### 2026-12-03 – Neu gestaltet (VORSCHAU, noch nicht in HA): Kopfzeile + „Haus heute“ (handy-card v0.54, handy-blaetter v1.3.0) – EINGESPIELT
- Rückmeldung: Ansichten nicht schön, Waschen um 3 Uhr unsinnig → „Größere Verbraucher“, Kopfzeile funktionaler.
- Kopfzeile (`header_style: tiles`): Begrüßung + Menü oben, darunter beschriftete Kacheln mit Wert: Strom heute (€) · Heizung (x an/aus) · Rollläden (x offen/alle zu) · Termine (x heute/keine) · Hinweise (Anzahl, Farbe nach Stufe). Aktive Kacheln farbig. iPhone 3+2, iPad alles in einer Zeile rechts neben der Begrüßung. Ohne header_style bleibt die alte Kopfzeile.
- „Haus heute“ neu: Hero „Strom heute“ groß mit ▲/▼ zu gestern + 7-Tage-Minibalken, darunter Monat/Hochrechnung/Vormonat; „Woher kommt der Strom heute“ (Balken Sonne/Akku vs. Netz + Verbrauch/Solar); Gespart | Auto laden (heute · Monat); „Größere Verbraucher“: Empfehlung nur 7–22 Uhr (`report.hours`), heute ab jetzt sonst morgen, mit Preisbalken des Zeitfensters (bestes 2-h-Fenster farbig, jetzt umrandet); „Jetzt“ (Haus/Solar/Netz/Preis) + Sonnenprognose morgen.
- Heizung auf Wunsch aus der Kachel-Kopfzeile entfernt (4 Kacheln: Strom heute, Rollläden, Termine, Hinweise; iPhone 2×2). Das Heizungs-Fenster ist damit von der Startseite aus nicht mehr direkt erreichbar (Räume haben ihr Wall Display/Thermostat).
- EINGESPIELT (2026-12-03): handy-card v0.54 (HA-Hash 209268d4…), handy-blaetter v1.3.0 (9bf4f921…), `header_style: tiles` in dashboard-haus und dashboard-handy.

### 2026-12-03 – Einspeisevergütung
- Laut Nutzer 9 ct/kWh. Energie-Dashboard (Netz-Quelle, number_energy_price_export) von 0,08 auf 0,09 €/kWh geändert; evcc hatte schon 0,09.
- Nebenbefund Energie-Dashboard: Geräteverbrauch `sensor.schlafzimmer_tv_steckdose_energie` existiert nicht (Validierungsfehler, war schon vorher so, nicht angefasst).
- Energie-Dashboard: veralteten Geräteeintrag `sensor.schlafzimmer_tv_steckdose_energie` (keine Werte seit Aug 2026, Sensor existiert nicht mehr) auf Wunsch entfernt. Validierung jetzt fehlerfrei. Geräte: Kühlschrank, TV Wohnzimmer, iPad-mini.

### 2026-12-03 – „Haus heute“ im Bildschirmschoner (VORSCHAU, noch nicht in HA): handy-blaetter v1.4.0 + handy-card v0.55
- Berechnung aus reportDraw in `repCalc()` ausgelagert (gemeinsam für Fenster und Schoner). Neu `reportMini()`: Strom heute (▲/▼ zu gestern), Monat bisher (+ Hochrechnung), Gespart (+ Monat) und Zeile „Größere Verbraucher: …“. ssDraw ruft `this.reportMini()` direkt nach den Schoner-Extras auf (nur wenn `report:` konfiguriert und handy-blaetter geladen).
- Statistik-Antwort zeichnet je nach Kontext Fenster oder Schoner neu.

### Bildschirmschoner als ruhiges Raster (handy-card v0.56, EINGESPIELT 03.12.)
- Die Zwei-Spalten-Variante (v0.55) gefiel nicht, weil rechts wieder alles gestapelt war.
- Neu im Querformat (≥ 900 px breit, also das iPad):
  - Oben: große Uhr und Datum links, Wetter rechts (Temperatur, Höchst-/Tiefstwert, 3 Tage, Warnung).
  - Mitte: 4 gleich große Kacheln: Strom heute, Monat bisher, Gespart, Sonne gerade.
  - Unten: was gerade zählt: Tonne (heute/morgen mit Bild, sonst die nächste), Tipp für größere Verbraucher, Alarm und wichtige Hinweise.
- Nachtrag (Wunsch: alle wichtigen Infos): Live-Leiste mit Sonne, Haus, Netzbezug/Einspeisung, Batterie und Strompreis ist wieder drin, ebenso Cupra.
- Neu: Kamerabild der Türklingel (`live_cam`, Standbild alle 20 s neu, anderes per `screensaver.camera`) mit Schloss-Status darauf: abgeschlossen (grün), nicht abgeschlossen (gelb), offen/blockiert/nicht erreichbar (rot).
- Hochformat (iPhone) bleibt wie bisher einspaltig.
- Eingespielt am 03.12.: handy-card v0.56 (HA-Hash cb4d327c) und handy-blaetter v1.4.0 (HA-Hash d860e25d).

### Bildschirmschoner neu im Sperrbildschirm-Stil (handy-card v0.57, EINGESPIELT 03.12., HA-Hash bb91662b)
- Raster mit Kamerabild (v0.56, eingespielt) gefiel nicht → Kamera raus, alles neu.
- Querformat (iPad): oben Uhr | Datum, Wetter, 3 Tage, Warnung. Darunter runde Anzeigen wie Sperrbildschirm-Widgets:
  Haustür (grün zu / gelb aufgeschlossen / rot offen), Alarm, Tonne (mit Bild), Cupra (Ring = Akku), Hausakku (Ring), Strompreis (Farbe nach Tibber-Stufe).
- Darunter Strom heute | Monat bisher | Gespart als große Zahlen ohne Kästen, eine Zeile Sonne/Haus/Netz, Tipp für größere Verbraucher und Hinweise als Pillen.
- iPhone (Hochformat) unverändert.
- Fix 03.12.: Strompreis-Ring im Schoner nutzt feste Grenzen statt der Tibber-Stufe (die ist nur relativ zum Tag, 60 ct zeigte „normal“). Bis 20 ct sehr günstig, 25 günstig, 30 normal, 40 teuer, darüber sehr teuer. Anpassbar per `screensaver.price_steps: [20, 25, 30, 40]`. Eingespielt, HA-Hash fc4d4b2c.
- v0.58 (EINGESPIELT 03.12., HA-Hash e1d94251): Schoner im Querformat vergrößert sich automatisch so weit, wie Platz ist (max. 1,35×, 90 % Höhe / 95 % Breite), damit er im Flur besser lesbar ist.

### Personen: Ort unterwegs (handy-card v0.59, EINGESPIELT 03.12., HA-Hash 40235fc7)
- Unterwegs steht statt „unterwegs“ die Stadt aus dem Companion-App-Sensor `sensor.<gerät>_geocoded_location` (Gerät = `source` der Person, anders per `location:` an der Person). Klammerzusatz weg („Frankfurt (Oder)“ → „Frankfurt“). Fehlt der Sensor → wie bisher „unterwegs“.
- Bereinigt 03.12. (mit OK): `person.smattex` (Dennis) hatte auch die iPhones von Ricarda und Carlo als Tracker → jetzt nur noch `device_tracker.iphone_von_dennis` + `device_tracker.apple_watch`. Ricarda/Carlo unverändert. Geprüft: Automationen (Haustür morgens, Schlafzimmerlicht, Außenbeleuchtung) prüfen die Personen einzeln, brauchten das nicht.
- Aktualisierung iOS-Companion-App: bei Zonenwechsel (Zuhause) sofort, sonst bei „wesentlicher Ortsänderung“ (ca. 500 m, iOS entscheidet, meist alle paar Minuten in Bewegung), im Stillstand evtl. stundenlang nicht.

### Preis beim günstigsten Zeitpunkt (handy-card v0.60, handy-blaetter v1.5.0, EINGESPIELT 04.12.)
- Zeile „Größere Verbraucher“ im Bildschirmschoner (iPad und iPhone) zeigt jetzt den Preis: „Heute ab 13:00 am günstigsten · ca. 24,3 ct statt jetzt 31,2 ct“ bzw. „Jetzt ist ein guter Zeitpunkt · jetzt 26,8 ct“. Bei Sonnenüberschuss („Jetzt einschalten“) kein Preis.
- Neues Feld `vp` aus `repCalc()`. HA-Hashes: handy-card 7a49db2a…, handy-blaetter d8e40f2e… (= Repo).
- Merke: Diese Sitzung startete auf einem alten Branch ohne diese Notizen – im neuen Chat auf allen Branches nach der neuesten NOTIZEN.md suchen.

### Tablet Schlafzimmer (04.12.)
- Android-Tablet T65 (browser_mod `c4e1880e_385027aa`), Seite meldet 1097 × 686 (Android vergrößert stärker als das iPad, obwohl das Tablet physisch größer ist). Zeigt normal das alte Dashboard `/ipad-mini/home`.
- `dashboard-handy` sieht dort unpassend aus (keine Spalten, Leiste über dem Kamerabild). Anzeigegröße am Tablet bleibt unverändert (Dennis' Wunsch).
- **Korrektur (gleicher Tag, mit OK): Tablet SZ zeigt jetzt doch „Zuhause (neu)“** (`/dashboard-haus/start`). Vorschau 1097 × 686 (Mock): passt, nur rechte Spalte auf 93 % verkleinert; Karte unverändert.
  - dashboard-haus `kiosk_mode.hide_header` zusätzlich `"T65" in user_agent` (sonst HA-Kopfzeile → nur 630 px, Spalten 84–90 %). Dashboard-Hash danach 935adc0e0b6e0742.
  - Automationen umgestellt von `/ipad-mini` bzw. `/ipad-mini/home` auf `/dashboard-haus/start`: Tablet SZ – Nachtmodus (7 Uhr + Alarm, auch command_webview), Taster SZ – Tablet an/aus (Aufwecken), Tablet SZ – Nach Neustart (erkennt jetzt auch `/dashboard-handy`), Tablet SZ – Aufwecken per Antippen (Trigger auch auf `/dashboard-haus`), Klingel-Automation „Aqara Klingel – Schnell + Bild“: **iPad mini Flur und Tablet SZ** springen beim Klingeln auf `/dashboard-haus/start` (vorher `/ipad-mini/home` → holte das iPad aus Zuhause (neu)).
  - Rückweg: in denselben Automationen den Pfad wieder auf `/ipad-mini` (bzw. `/ipad-mini/home` bei der Klingel) setzen.
  - Nachtmodus ab 21:30 (`/tablet-nacht/nacht`) unverändert. Tagsüber greift auf dem Tablet auch der Bildschirmschoner (120 s).

### browser_mod: Interaktions-Knopf global ausgeblendet (04.12., mit OK)
- Gelber Knopf „Browser Mod“ unten rechts (lag auf „Garten“ in der Leiste) global ausgeblendet: ws `browser_mod/settings` {key: hideInteractIcon, value: true} → gilt für alle Geräte, auch iPhone.
- Der Befehl antwortet nie (browser_mod schickt kein Ergebnis → Timeout), wirkt aber trotzdem. Pro Gerät geht es über die Schnittstelle nicht sauber (`browser_mod/register` würde die übrigen Geräte-Einstellungen ersetzen).
- Rückweg: derselbe Befehl mit `value: null`.

### Personen in die Kopfzeile (handy-card v0.61, EINGESPIELT 04.12., HA-Hash 12e719c6)
- Neue Option `header_persons: true` (nur mit `header_style: tiles`): Personen (kompakt, einzeln umrandet) stehen in der Kopfzeile neben der Begrüßung; die Kacheln Strom heute / Rollläden / Termine / Hinweise erscheinen dafür an der Stelle von `persons` (in „Zuhause (neu)“: links über dem Wetter, 2 × 2).
- Gesetzt in dashboard-haus (iPad Flur + Tablet SZ, Dashboard-Hash 537f26b4105727b0) und auf Wunsch auch in dashboard-handy (iPhone: Personen unter der Begrüßung, darunter die 4 Kacheln 2 × 2, Dashboard-Hash 4136523573950317).
- Vorschau 1097 × 686 und 1133 × 744: passt ohne Scrollen, linke Spalte ohne Verkleinerung.
- Rückweg: `header_persons` aus der Start-Ansicht von dashboard-haus bzw. dashboard-handy entfernen.

### Bildschirmschoner wackelt nicht mehr (handy-card v0.62, Fehlerbehebung, EINGESPIELT 04.12., HA-Hash b839bf50)
- Fehler: `ssDraw()` läuft bei jedem HA-Update (oft mehrmals pro Minute) und verschob den Inhalt jedes Mal zufällig um bis zu ±20/±15 px → sichtbares Hin- und Herspringen. Gedacht war ein seltenes Verschieben gegen Einbrennen.
- Auf Wunsch ganz entfernt (iPad und Tablet haben LCD, Einbrennen praktisch kein Thema). Gilt für iPad, Tablet SZ und iPhone.

### Kopfzeile neu: Klartext-Kacheln, Personen-Chips, rbb24-Laufband (handy-card v0.63 + handy-blaetter v1.6.0, EINGESPIELT 04.12., mit OK)
- HA-Hashes: handy-card 480b133a…, handy-blaetter 3c88535f…. Dashboard-Hashes danach: dashboard-haus a735aadf7f173cf1, dashboard-handy 0e7d92f124abe1b1.
- `tiles_text: true`: die 4 Kacheln einheitlich „Name oben, Wert, Zusatzzeile“: **Stromkosten heute** (€ + „gestern X €“ aus `last_period`), **Rollläden** (alle zu / alle offen / x von N offen), **Heute** (nächster Termin, ganztägig/Uhrzeit, „+n weitere“, sonst „keine Termine“), **Hinweise** (alles in Ordnung / n Hinweise + wichtigster Text). Einheitliche Farbe; nur Hinweise färbt sich orange (warn) bzw. rot (bad/alarm). Lange Texte mit „…“.
- `person_chips: true`: Personen als kleine Chips (Ring grün = zu Hause, „unterwegs“/Ort nur wenn weg).
- `news: [input_text.rbb_nachricht_1..3]` (+ optional `news_title`, Standard „rbb24“): Laufband rechts neben den Chips, **nur ab 1000 px Breite** (Tabletts). Nur in dashboard-haus gesetzt; iPhone (dashboard-handy) ohne Nachrichten, auf Wunsch.
- Laufband läuft über Neuzeichnen hinweg gleichmäßig weiter (`hSync`, Takt ab Seitenstart, ~55 px/s).
- Neue Logik steckt in handy-blaetter (`hTiles`, `hHead`, `hSync`); handy-card ruft sie nur auf, wenn vorhanden.
- Rückweg: `tiles_text`, `person_chips`, `news` aus der Start-Karte von dashboard-haus bzw. dashboard-handy entfernen (Kopfzeile ist dann wie v0.62).
- **Laufband wieder entfernt (04.12., Wunsch: gefällt nicht):** `news` aus dashboard-haus gelöscht (Dashboard-Hash danach bc2a52bd6037e277). Code bleibt in handy-blaetter, wirkt aber ohne `news` nicht. Die Personen-Chips wachsen mit dem Ortsnamen mit, rechts ist jetzt genug Platz für lange Orte.

### Größere Personen-Chips mit Ort und „seit“ (handy-blaetter v1.6.1, EINGESPIELT 04.12., mit OK, HA-Hash ec094da7)
- Chips größer (Foto 42 px, Name 14,5 px), drei Zeilen: Name · Ort · „seit HH:MM“ (vor heute: „seit gestern“ bzw. Wochentag).
- Ort immer sichtbar: „zu Hause“ (grün), Zonenname (Arbeit = Ricarda, Sportschule = Carlo, Sportplatz, Aldi), sonst Stadt aus `place()` oder „unterwegs“.
- iPhone (< 1000 px): Chips teilen sich die Breite gleichmäßig, zu lange Texte mit „…“. Tablet: Chips wachsen mit dem Text.
- Chips baut jetzt `hHead()` selbst (nicht mehr über `persons(1)` + Ersetzen). Rückweg: `person_chips` aus der Start-Karte entfernen (dann normale Personen-Kacheln) oder handy-blaetter auf v1.6.0 (Hash 3c88535f) zurücksetzen.

### Zonen vergrößert (04.12., mit OK)
- Anlass: Ricarda stand beim Aldi (ca. 25 m vom Zonenmittelpunkt), HA zeigte aber `not_home` (GPS-Genauigkeit 52 m > Radius 38 m; iOS erkennt kleine Zonen schlecht).
- Radius auf 100 m: Aldi (vorher 38), Arbeit/`arbeitsstelle_ricarda` (vorher 41), Sportschule/`schule_von_carlo` (vorher 55). Sportplatz bleibt 173 m.
- Rückweg: Radien wieder auf 38 / 41 / 55 setzen.

### Schmale Infozeile statt 4 Kacheln (handy-card v0.64 + handy-blaetter v1.7.0, EINGESPIELT 04.12., mit OK)
- Anlass: Dennis konnte sich an die 4 großen Kacheln (2 × 2) nicht gewöhnen. Gewählt: B (Tablet) + D (iPhone).
- Neue Option `info_bar: true` (mit `header_persons` + `tiles_text`): statt der Kacheln eine schmale Zeile unter Begrüßung/Personen (`hBar()`, Daten aus `hInfo()`).
  - Tablet (≥ 1000 px): 4 gleich breite Felder „Name **Wert** Zusatz“, Wert wird nicht gekürzt (max. 62 %), Zusatz zuerst mit „…“.
  - iPhone: wischbare Pillen nur mit Kurzwert (7,33 € · alle offen / 10/16 offen · 1 Hinweis / alles ok · Termin am Ende, max. 150 px).
  - Farbe nur bei Hinweisen (orange/rot). Antippen öffnet wie vorher das jeweilige Fenster.
- Gesetzt in dashboard-haus (Hash danach 28856d763ccc6aed) und dashboard-handy (1241f930759944d7).
- HA-Hashes: handy-card 70952767…, handy-blaetter 95b8b017….
- Nebenwirkung Tablet: linke Spalte hat mehr Höhe übrig, Cupra-Karte wird gestreckt (Lücke in der Mitte) – ggf. später nachbessern.
- Rückweg: `info_bar` aus der Start-Karte entfernen → wieder 4 Kacheln (2 × 2).

### Badges neben den Personen (handy-blaetter v1.8.0, EINGESPIELT 04.12., mit OK, HA-Hash 2a654b52)
- Infozeile (v1.7.0) gefiel nicht → `info_style: badges` (zusätzlich zu `info_bar: true`): 4 runde Badges **ohne Beschriftung**, nur Symbol im Farbkreis + kurzer Wert (Bezeichnung nur als Tooltip):
  - Strom heute (gelb, ⚡) „7,33 €“ · Rollläden (blau) „offen“/„zu“/„10/16“ · Termine heute (lila) Anzahl · Hinweise (grün) Anzahl; 0 → grüner Haken ohne Zahl; warn orange, bad/alarm rot.
- Tablet (≥ 1000 px): Badges in der ersten Zeile rechts neben den Personen (`hHead()` → `hBadges()`), Personen-Chips mind. 140 px breit; keine zweite Zeile mehr.
- iPhone: Badges als eine Reihe unter den Personen, Breite nach Inhalt, passt ohne Wischen.
- Dashboard-Hashes danach: dashboard-haus e5a4417c896651de, dashboard-handy 9ba229eea18b1ccd.
- Rückweg: `info_style` entfernen → Infozeile v1.7.0; zusätzlich `info_bar` entfernen → 4 Kacheln 2 × 2.

### Gezeichnete Badges (handy-blaetter v1.9.0, EINGESPIELT 04.12., mit OK, HA-Hash d3d4468a)
- Neue Option `info_look: real` (zu `info_style: badges`): Badges mit gezeichneten SVG-Symbolen im iPhone-App-Stil statt flacher Icons:
  - Strom: goldenes Symbol mit Blitz + Betrag.
  - Rollläden: Fenster mit Himmel/Sonne/Wiese, Rollladen fährt nach **Durchschnitts-Position aller Rollläden** herunter + „offen“/„zu“/„10/16“.
  - Kalender: Kalenderblatt (roter Kopf mit Wochentag, Tagesdatum), rote Blase = Termine heute (keine Blase bei 0). Nur Symbol, kein Text.
  - Hinweise: goldene Glocke, Blase rot (bzw. orange bei warn), bei 0 grüner Haken. Nur Symbol.
  - Tooltip (`title`) mit Klartext. Antippen öffnet wie vorher das Fenster.
- Die flache Variante bleibt als `hBadgesFlat()` (ohne `info_look`).
- Dashboard-Hashes danach: dashboard-haus 7209c7f42e865a5e, dashboard-handy 5077354fdf4a8e37.
- Rückweg: `info_look` entfernen → flache Badges (v1.8.0-Optik).

### iPhone: 6 Symbol-Badges + Licht-Fenster (handy-card v0.65 + handy-blaetter v1.10.0, EINGESPIELT 04.12., mit OK)
- HA-Hashes: handy-card 38fadc62…, handy-blaetter 45a45dc8…. Keine Dashboard-Änderung nötig (gilt automatisch mit `info_look: real` auf < 1000 px).
- iPhone: alle Badges nur Symbol (Strom/Rollläden ohne Wert). Neu, nur iPhone (`.rbd.mob`): **Licht** (Glühbirne grau/gelb, orange Blase = Anzahl an, aus `lights`) und **Heizung** (Heizkörper grau bzw. orange-rot mit Wärmewellen, Blase = Räume mit `hvac_action: heating`).
- Reihenfolge iPhone (per CSS `order`): Licht · Heizung · Rollläden · Strom · Kalender · Hinweise. Tablet unverändert (Strom € · Rollläden · Kalender · Hinweise, ohne Licht/Heizung).
- Licht-Badge öffnet neues **Licht-Fenster** (`heat('l')` → `lightDraw`): „x von N Lichtern an“, „Alle aus“, Liste An/Aus, einzeln umschalten (`homeassistant.toggle`). `hwr_steckdose` an drei Stellen fest herausgefiltert (FRITZ!Box-Sperre). Heizung-Badge öffnet das bekannte Heizungs-Fenster.
- Rückweg: handy-blaetter auf v1.9.0 (Hash d3d4468a) und handy-card auf v0.64 (Hash 70952767) zurücksetzen (Code aus Git-Commit 4d7efbd).

### Tablet: 6 Symbol-Badges, Familie links, eckige Chips (handy-card v0.66 + handy-blaetter v1.11.2, EINGESPIELT 04.12., mit OK)
- HA-Hashes: handy-card 29ce38b7…, handy-blaetter 14bfa9cd…. Keine Dashboard-Änderung nötig.
- Tablet (≥ 1000 px) zeigt jetzt dieselben 6 Symbol-Badges wie das iPhone (Licht · Heizung · Rollläden · Strom · Kalender · Hinweise), oben rechts neben der Begrüßung.
- Familie auf dem Tablet nicht mehr in der Kopfzeile, sondern als erste Zeile der linken Spalte über dem Wetter (`hChipsCol()`, aufgerufen in `S.persons` der handy-card). Die 3 Chips teilen sich die Breite. So gibt es keine Lücken und kaum Zoom.
- Chips (Tablet + iPhone) mit abgerundeten Ecken (Radius 16 px) statt Pillenform; Avatar bleibt rund.
- Rückweg: handy-blaetter v1.10.0 (Hash 45a45dc8) und handy-card v0.65 (Hash 38fadc62) aus Git-Commit f803d52.

### Tablet: 4-Tage-Vorschau in der Wetterkarte (handy-card v0.67 + handy-blaetter v1.12.0, EINGESPIELT 04.12., mit OK)
- HA-Hashes: handy-card 9abc5597…, handy-blaetter cc839d88…. Keine Dashboard-Änderung nötig.
- Anlass: CUPRA-Karte wurde auf die Spaltenhöhe gestreckt und hatte viel Leerraum.
- Neu: In der breiten Ansicht bekommt die Spalte mit `weather` den freien Platz: Zeile `1fr` für das Wetter, alle anderen Zeilen `auto`. Die CUPRA-Karte hat dadurch ihre natürliche Größe. Abweichung pro Spalte möglich mit `grow: <item>` in `wide_columns`.
- `wxMore()` (handy-blaetter) zeigt im freien Platz der Wetterkarte die 4-Tage-Vorschau. Daten kommen aus einem zusätzlichen Abo `weather/subscribe_forecast` daily. Pro Tag: Symbol, Tag, max/min, Regen-% (blau, erst ab 20 %).
- Der Bereich ist absolut positioniert und zählt deshalb nicht zur Höhe. Er löst also keinen Zoom aus; was nicht passt, wird abgeschnitten. Nur ≥ 1000 px; mit `weather.more: false` ausschaltbar.
- Verworfen: Sonnen-/Sichtzeile und Stundenreihe (gefiel nicht).
- Rückweg: handy-blaetter v1.11.2 (Hash 14bfa9cd) und handy-card v0.66 (Hash 29ce38b7) aus Git-Commit 5e7c482.

### Tablet: Familie mittig oben, Symbol-Karte über dem Wetter, 4-Tage-Zeile (handy-card v0.67 + handy-blaetter v1.13.0, EINGESPIELT 04.12., mit OK)
- HA-Hashes: handy-card 11d6b21a…, handy-blaetter 8ad6c23e…. Keine Dashboard-Änderung nötig.
- Ersetzt den Stand von v1.11.2/v1.12.0 (Familie in der linken Spalte, Badges in der Kopfzeile, gestrecktes Wetter).
- Kopfzeile Tablet: nur die Familien-Chips, genau mittig. Die Kopfzeile ist dafür ein Raster `1fr auto 1fr`, das Menü sitzt rechts. `hHead()` liefert auf breiten Bildschirmen mit `wide_columns` nur die Chips.
- Linke Spalte oben (`hChipsCol()` → `.qbg`): eine Karte mit den 6 gezeichneten Symbolen (Licht · Heizung · Rollläden · Strom · Kalender · Hinweise), ohne Text, gleichmäßig verteilt.
  - Antippen öffnet das jeweilige Fenster.
  - In jedem Badge steckt Klartext (`.rtx`), standardmäßig ausgeblendet; er wird zurzeit nirgends angezeigt.
- Wetterkarte: normale Höhe, keine gestreckte blaue Fläche. Die 4-Tage-Vorschau (`wxMore`) steht als letzte Zeile in der Karte, nur ≥ 1000 px; abschalten mit `weather.more: false`.
- Spaltenhöhe: wieder die letzte Karte (CUPRA) mit `1fr`; `grow: <item>` pro Spalte möglich. Kein Zoom bei 1097×686 und 1133×744.
- Verworfen: Badges mit Text als 2×3-Kacheln (gefiel nicht).
- Rückweg: handy-blaetter v1.12.0 (Hash cc839d88) und handy-card v0.67-alt (Hash 9abc5597) aus Git-Commit 576ad09.

### Bildschirmschoner Tablet: ohne „Sonne morgen“, größere PV-Zeile, Waschmaschinen-Symbol (handy-schoner-extras v1.3.1, EINGESPIELT 06.12., mit OK)
- HA-Hash handy-schoner-extras: 20e8b1d2… (vorher a1736ee3…). handy-card und handy-blaetter wurden nicht angefasst.
- Achtung, Repo hinkt hinterher: Live in HA laufen handy-card v0.72 (Hash 4bb8227b…, 127.563 Byte) und handy-blaetter (Hash bb47e7ae…). Im Repo liegen noch handy-card 11d6b21a… und handy-blaetter 8ad6c23e…. Den Live-Stand vor der nächsten Änderung an diesen Dateien erst ins Repo holen.
- handy-schoner-extras ist im Repo jetzt wieder gleich mit HA. Der Live-Stand v1.3.0 enthielt `_HandySchonerWxAlt`, `HandySchonerMorgen` und `HandySchonerWx`, die vorher im Repo fehlten.
- `HandySchonerMorgen`: Zeile „Sonne morgen … kWh“ entfernt. „Strom morgen am günstigsten …“ bleibt und erscheint, sobald die Preise für morgen da sind.
- Die CSS steht im Style von `HandySchonerWx`:
  - Jetzt-Zeile `.jz` (Sonne · Haus · Netz): Schrift 22 px, Werte 30 px fett und weiß, Symbole 30 px.
  - Hinweis „Größere Verbraucher“ (`.hp[style]`): Schrift 20/22 px. Das Waschmaschinen-Symbol (`mdi:washing-machine`) sitzt groß (30 px) in einem runden 46-px-Kreis mit Rand in der Hinweisfarbe.
- Rückweg: Hash a1736ee3… = `git show HEAD~1:www/handy-schoner-extras.js` plus die drei oben genannten Funktionen. Die Datei steht in diesem Commit; den Live-Stand v1.3.0 gibt es auch im Scratchpad als ext-live.js. Einfacher: die drei Edits rückwärts anwenden.

### Repo-Abgleich handy-card (06.12.)
- www/handy-card.js im Repo ist jetzt der Live-Stand v0.72 (Hash 4bb8227b…, 127.563 Byte), direkt aus HA übernommen.
- Alter Repo-Stand v0.67 (Hash 11d6b21a…) steht in Commit a2e7f9b.
- handy-blaetter: ebenfalls abgeglichen, siehe unten.

### Korrektur Bildschirmschoner: Waschmaschinen-Badge (handy-schoner-extras v1.3.2, EINGESPIELT 06.12., mit OK)
- HA-Hash: 43dc1d63… (vorher 20e8b1d2…).
- Fehler in v1.3.1: Die Regel `.hp[style]>ha-icon:first-child` griff nicht. In handy-card v0.72 sitzt das Symbol in `<i class="vb">` (gelbes rundes Badge). Dafür hat sie die Schrift von `.hp.vp` von 24 auf 20 px verkleinert.
- Jetzt:
  - `.hp.vp` hat wieder 24 px Schrift, ohne Umbruch.
  - Badge `.vb` 54 px (vorher 38) mit 3-px-Rand in der Hinweisfarbe.
  - Waschmaschine 34 px (vorher 24).
- Rückweg: Commit davor (v1.3.1) oder die 2 Edits rückwärts anwenden.

### Repo-Abgleich handy-blaetter (06.12.)
- www/handy-blaetter.js im Repo ist jetzt der Live-Stand v1.14.0 (Hash bb47e7ae…, 59.309 Byte), direkt aus HA übernommen.
- Alter Repo-Stand v1.13.0 (Hash 8ad6c23e…) steht in Commit 4d4263e.
- Stand 06.12.: Repo und HA stimmen überein bei raum-card, haus-card, raum-leuchten, handy-card, handy-blaetter, handy-energie und handy-schoner-extras.
- wetterstation-garten-card: ebenfalls abgeglichen, siehe unten. Damit stimmen alle eigenen Karten im Repo mit HA überein.

### Repo-Abgleich wetterstation-garten-card (06.12.)
- www/wetterstation-garten-card.js im Repo ist jetzt der Live-Stand v1.4.0 (Hash c1a42d2c…, 59.868 Byte), direkt aus HA übernommen.
- Alter Repo-Stand v1.3.2 (Hash 92aa46ab…) steht in Commit 88f0098.

### Strompreis-Diagramm füllt die Kartenbreite + größeres Waschmaschinen-Badge (handy-card v0.73, handy-schoner-extras v1.3.3, EINGESPIELT 06.12., mit OK)
- Achtung: Zwischen 08:30 und 16:00 wurden handy-card, handy-schoner-extras und handy-blaetter in HA von woanders geändert (nicht von dieser Sitzung).
  - Geändert wurden: P_fmt-Rundung, Regenrisiko-Text, Schoner-Zoom bis 0,44, 24-h-Temperaturkurve, DWD-Frost/Glätte im Schoner.
  - Mein Patch ging zuerst wegen Hash-Abweichung nicht durch und wurde dann auf dem neuen Stand eingespielt.
  - Alle drei Dateien sind jetzt im Repo = HA.
- Strompreis (handy-card `priceChart`):
  - Anlass: Auf dem SZ-Tablet (Android, 1097×686) war die Karte niedrig. Das SVG schrumpfte in der Höhe, behielt das Seitenverhältnis und wurde dadurch schmal und mittig.
  - Neu: `.pcg`-Container (flex 1, aspect-ratio 4.5, min. 44 px), darin das SVG absolut mit `preserveAspectRatio="none"`. Die Balken füllen also immer die Breite.
  - Stern (`.pcs`) und Uhrzeiten (`.pcx`, 4 Spalten) sind jetzt HTML statt SVG-Text, damit sie nicht verzerren.
- Größe: handy-card hat jetzt 127.985 Byte (Grenze 128.000).
  - Damit es passt, wurden 5 lange Kommentare gekürzt (Unterwegs-Ort, Ring-Anzeigen, wideFit, 2× Wallbox/evcc). Am Code selbst hat sich nichts geändert.
  - Weitere Erweiterungen der handy-card nur noch in einer eigenen Datei.
- Schoner-Badge `.hp.vp .vb`: 68 px (vorher 54) mit 4-px-Rand, Waschmaschine 44 px (vorher 34), Schrift 25 px.
- Hashes: handy-card ed122736… (vorher 5582d175…), handy-schoner-extras 29a69809… (vorher d34c9ce5…), handy-blaetter (Fremdänderung) 0b2ac30e….
- Rückweg: Edits rückwärts anwenden. Die Vorstände 5582d175/d34c9ce5 sind nicht im Repo, nur in HA-Fremdänderungen.

### iPhone: ein Rollladen über die volle Breite (raum-card v2.9.2, EINGESPIELT 06.12., mit OK)
- Basis war der Live-Stand v2.9.1 („Lüfterrad am Wall Display“, Hash 0c64b127…, 126.726 Byte). Diese Version wurde in HA von woanders eingespielt, nicht von dieser Sitzung. Sie steht jetzt im Repo, zusammen mit meiner Änderung.
- Neuer HA-Hash 4641f8ee…, 127.380 Byte (Grenze 128.000).
- Neuer CSS-Block `@media (max-width:500px)` mit `.covers>.cvs:only-child`:
  - Hat ein Raum nur einen Rollladen (Szenen-Stil), geht die Kachel über beide Spalten.
  - Links das Fenster (118 px, max. 150 px hoch), Mitte Name/Zustand und Auf/Halb/Schlitze/Zu als 2×2-Raster, rechts ▲ ■ ▼ übereinander (44 px).
- Betrifft Flur unten, WC, HWR, Speisekammer, Büro, Badezimmer und Flur oben. Räume mit 2 Rollläden und das Tablet sind unverändert.
- Rückweg: den CSS-Block vor `@media (max-width:500px){.mwg{` entfernen und Kopfzeile wieder auf v2.9.1 setzen.

## 2026-12-07 – SZ-Tablet morgens dunkel: Nachtmodus-Automation auf `parallel`
- **Problem:** `automation.tablet_sz_nachtmodus` hat um 07:00 die Aufweck-Sequenz („tag“) gestartet. Die Sequenz schaltet das Laden ein, dadurch kommt browser_mod wieder online. Das löste um 07:00:06 den Trigger „verbunden“ aus (`browser_visibility` wechselt von `unavailable`). Wegen `mode: restart` wurde der laufende Aufweck-Lauf abgebrochen. Der Zweig „verbunden“ prüft das Zeitfenster 21:30–07:00, die Prüfung schlug fehl, und `command_screen_on` wurde nie gesendet.
- **Lösung:** `mode: restart` → `mode: parallel` (config_hash danach 79dd5bb91353318c). Sonst nichts geändert.
- **Rückweg:** Mode wieder auf `restart` setzen.
- Tablet um 12:41 manuell geweckt (Laden an → screen_on → Auto-Helligkeit → navigate `/dashboard-haus/start`). Danach visible und auf der Startseite.

## 2026-12-07 – Dashboard „Wohnzimmer“ (`/dashboard-wohnzimmer`) gelöscht
- Auf Dennis' Wunsch entfernt. Es war doppelt: Das Wohnzimmer steckt als Ansicht in „Zuhause (neu)“ und im Dashboard „Tablets“.
- Vorher geprüft: Keine Automation, kein Skript, keine Szene, kein Helfer und keine Karte verweist auf `/dashboard-wohnzimmer`.
- Die Raum-Karte bleibt (wird weiter genutzt), ebenso `dashboards/wohnzimmer.yaml` (Quelle für `haus.yaml`).
- Sicherung des Live-Stands: `dashboards/wohnzimmer-dashboard-sicherung.yaml`. Wiederherstellen: neues Dashboard mit url_path `dashboard-wohnzimmer`, Titel „Wohnzimmer“, Symbol `mdi:sofa` anlegen und diese Konfiguration einspielen.

## 2026-12-07 – Dashboard „Küche“ (`/dashboard-kuche`) gelöscht
- Auf Dennis' Wunsch entfernt, aus demselben Grund wie das Wohnzimmer: Die Küche steckt als Ansicht in „Zuhause (neu)“ und im Dashboard „Tablets“.
- Vorher geprüft: Keine Automation, kein Skript, keine Szene, kein Helfer und keine Karte verweist auf `/dashboard-kuche`.
- `dashboards/kueche.yaml` bleibt (Quelle für `haus.yaml`). Sicherung des Live-Stands: `dashboards/kueche-dashboard-sicherung.yaml`. Wiederherstellen: url_path `dashboard-kuche`, Titel „Küche“, Symbol `mdi:silverware-fork-knife`.
- **Pool bleibt:** Das Dashboard „Pool“ (`/dashboard-pool`) will Dennis behalten, also nicht löschen. Es ist derzeit nicht in der Seitenleiste (`show_in_sidebar: false`).
- **Alle übrigen Dashboards bleiben** (Stand 07.12.2026, Dennis): Karte, Pool, Mähroboter, Hunter-Bewässerung, Tablets, Tablet Nacht, Wetterstation, Zuhause (neu), Zuhause (iPhone). Gelöscht wurden nur Wohnzimmer und Küche.

## 2026-12-07 – Dashboards umbenannt (nur Name und Symbol, Adressen unverändert)
| Adresse | vorher | jetzt | Symbol |
|---|---|---|---|
| `/dashboard-haus` | Zuhause (neu), `mdi:home-heart` | **Tablets** | `mdi:tablet-dashboard` |
| `/dashboard-handy` | Zuhause (iPhone), `mdi:cellphone` | **iPhone** | `mdi:cellphone-text` |
| `/ipad-mini` | Tablets, `mdi:tablet-dashboard` | **Tablets (alt)** | `mdi:tablet` |
- Ab jetzt in den Notizen mit „Tablets“ das Dashboard `/dashboard-haus` meinen, mit „Tablets (alt)“ `/ipad-mini`.
- Weck-Automation, browser_mod-Navigation und Links laufen über die Adressen und sind nicht betroffen.

## 2026-12-07 – SZ-Tablet: Nachtansicht führt jetzt auf „Tablets“
- Nachtansicht `/tablet-nacht`: Der unsichtbare Knopf führte beim Antippen auf `/ipad-mini` (Tablets alt). Jetzt führt er auf `/dashboard-haus/start` (config_hash danach 7821922857a914dc). Rückweg: Ziel wieder `/ipad-mini`.
- `automation.tablet_sz_nach_neustart_auf_ipad_mini` heißt jetzt „Tablet SZ - Nach Neustart auf Tablets“, die Beschreibung ist angepasst. Ablauf unverändert, die Entitäts-ID bleibt.
- „Tablet SZ - Aufwecken per Antippen“ erkennt beide Ziele und bleibt unverändert.
- Offen: Die Zurück-Knöpfe in Pool, Mähroboter und Hunter-Bewässerung führen noch auf `/ipad-mini/...`.

## 2026-12-07 – Zurück-Knöpfe in Pool, Mähroboter und Bewässerung
- Bisher führte der Knopf „zurück“ auf „Tablets (alt)“: Pool auf `/ipad-mini/pool`, Mähroboter und Hunter-Bewässerung auf `/ipad-mini/garten`.
- Jetzt gibt es je zwei gleich aussehende Shortcut-Badges mit `visibility: screen`. Sichtbar ist immer nur einer:
  - `(max-width: 767px)` (iPhone) → `/dashboard-handy/garten`
  - `(min-width: 768px)` (Tablet/iPad) → `/dashboard-haus/garten`
- Neue config_hashes: Pool 80fd38ffc671e6f6, Mähroboter 0c0f0af317d03fa6, Hunter-Bewässerung 043ffc96b96ac420. Das card_mod des Pool-Knopfs ist an beiden Badges übernommen.
- Geprüft: Außerhalb von `/ipad-mini` selbst verweist kein Dashboard mehr auf `/ipad-mini`.
- Offen (Idee): Im neuen „Tablets“ fehlt ein Weg zu den ausführlichen Dashboards Pool, Mähroboter und Bewässerung, sie sind derzeit nur über die Seitenleiste erreichbar.

## 2026-12-07 – Raum-Karte: Live-Stand v2.9.4 ins Repo geholt
- Die andere Sitzung hatte v2.9.3/v2.9.4 eingespielt: Fenster und Türen mit 1 oder 2 Flügeln (`panes`), Lüfterrad neben dem Wall Display, eine einzelne Leuchte am iPhone über die volle Breite.
- `www/raum-card.js` entspricht jetzt exakt dem Live-Stand: 127.942 Bytes, sha256 8b6d904c….
- Entwurf v2.10.0 mit optionalem `link`-Knopf neben „Zurück“ (für Pool, Mähroboter und Bewässerung) liegt zur Freigabe bei Dennis und ist noch nicht eingespielt.

## 2026-12-07 – Raum-Karte v2.10.0: Link zu den ausführlichen Garten-Dashboards
- Neue optionale Einstellung `link: {path, label, icon}`. Sie zeigt einen Knopf im Stil von „Zurück“ direkt daneben. Beide Knöpfe stehen in `.rbr` und brechen bei Platzmangel um.
- Die CSS-Klasse heißt `rlk`, weil `.lk` und `.lkb` in der Karte schon belegt sind.
- Beim Antippen wird per pushState zu `link.path` navigiert.
- Damit die Datei unter 128 KB bleibt, sind 8 Kommentare gekürzt. Jetzt 127.954 Bytes, sha256 ee8e4559…, live = Repo geprüft.
- In „Tablets“ (`/dashboard-haus`) eingetragen:
  - Pool → `/dashboard-pool` („Pool-Steuerung“)
  - Bewässerung → `/hunter-bewasserung` („Zeitpläne & Zonen“)
  - Mähroboter → `/dashboard-mahroboter` („Robi-Details“)
- `dashboards/haus.yaml` ist jetzt ein direkter Export des Live-Stands (config_hash 7d147cbf40d914e6). Der alte Erzeuger-Weg über `haus-start.yaml` und die übrigen Quelldateien war ohnehin nicht mehr aktuell. Künftig gilt: Live exportieren statt erzeugen.
- Wege jetzt: Garten → Raum-Seite → Link → ausführliches Dashboard → „zurück“ → Garten (iPhone bzw. Tablet je nach Breite).

## 2026-12-07 – Aufräumen Schritt 1: haus-card-Ressource entfernt
- Die Inline-Ressource `0e363120356147f5a4a40e85bcafc8be` (haus-card v0.8.5, 63.396 Bytes, sha256 44d8030a…) ist gelöscht.
- Vorher geprüft:
  - Keine Karte vom Typ `custom:haus-card` in irgendeinem Dashboard.
  - Keine andere eigene Karte greift auf die haus-card zu.
  - `www/haus-card.js` im Repo ist bytegleich mit dem Live-Stand.
- Wiederherstellen: `www/haus-card.js` als Inline-Ressource (module) neu anlegen.
- Jetzt 49 Ressourcen, 7 davon inline.
- Nächster Schritt (nur nach Freigabe): ungenutzte Fremdkarten im Marketplace deinstallieren, vorher Sicherung anlegen.

## 2026-12-07 – Aufräumen Schritt 2: 23 ungenutzte Marketplace-Karten deinstalliert
- Vorher Sicherung „Vor Karten-Aufräumen 2026-12-07“ angelegt (ID 4ab4dc06, ohne Datenbank, ca. 467 MB).
- Deinstalliert: swipe-card, universal-remote-card, room-summary-card, decluttering-card, power-flow-card-plus, Ultra-Card, layout-card, vehicle-status-card, search-card, vertical-stack-in-card, lovelace-html-card, calendar-card-pro, solar-bar-card, stack-in-card, card-tools, power-distribution-card, hass-evcc-card, lumina-energy-card, navbar-card, Bubble-Card, circle-sensor-card, weather-chart-card, simon42-dashboard-strategy.
- Behalten (15): Mushroom, button-card, card-mod, apexcharts, mini-graph, Kiosk Mode, WallPanel, Clock Weather, Helios, HTML Jinja2 Template card, Weather Radar, Weather Forecast, Advanced Camera, Hass Hue Icons, TrashCard (Müllkalender).
- Ressourcen: 49 → 26. Davon sind 7 inline; dazu kommen browser_mod, webrtc, zigbee2mqtt-manager und dreame-mower.
- Danach geprüft: Alle Kartentypen aller Dashboards gehören zu noch installierten Karten bzw. zu eigenen Karten. Auch die eigenen JS-Karten verweisen auf keine entfernte Karte.
- Zurückholen: einzelne Karte im Marketplace neu installieren oder die Sicherung 4ab4dc06 wiederherstellen.

## 2026-12-07 – Aufräumen Schritt 3d: 52 FRITZ!Box-Geister-Einträge gelöscht
- Vorher Sicherung „Vor FRITZ-Geister-Aufräumen 2026-12-07“ angelegt (ID 1e706470, ohne Datenbank).
- Gelöscht wurden Einträge, die HA nur noch wiederherstellt („restored“), ohne dass die Integration sie liefert. Jeder einzelne ist geprüft: keine Verwendung in Automationen, Skripten, Szenen oder Dashboards.
  - 8 abgeschaffte FRITZ!-Knöpfe (Firmware-Update/Aufräumen für 7590, 2400, 3000, 1750E) und „Externe IP“ des Repeaters 1600 Outdoor (upnp)
  - Doppelte Netzwerk-Technik: 3× fritz.repeater, 2× fritz.powerline, AVM1220E, AVM1220, fritz-repeater1600outdoor (je Tracker + Internetzugang)
  - Weg oder umbenannt: Küche (alt), TV-Schlafzimmer, Samsung SZ, Thermomix, PS5, DESKTOP-RVT1C05, ST-FF-NB082, PC-.152 (je Tracker + Internetzugang)
  - Alte Uhren und iPhones: 2× Watch, iphone_10, PC-.160, PC-7A-35-C0-FE-33-49, 2 einzelne iPhone-Internetzugang-Schalter
- Bewusst behalten:
  - Pool (Poolpumpe, Elektrolyse, Wärmepumpe/Steckdose-Stern)
  - esp_5804a4 = WLAN-Modul der Pool-Wärmepumpe (gleiche Kennung wie LocalTuya)
  - PC-.123 (Tuya, unklar)
  - Mova-Lidax-Ultra-1600 (Mähroboter im Winterschlaf)
- ⚠️ OFFEN: `device_tracker.iphone_2` (Dennis), `iphone_3` und `iphone_von_carlo` (Carlo) sind tot, wahrscheinlich wegen neuer privater WLAN-Adresse. Sie werden aber in zwei Automationen benutzt:
  - „Haustür – Abschließen wenn niemand zuhause v4“: Der Weg „alle weg“ verlangt iphone_2/iphone_3 = not_home für 3 Minuten und schließt daher nie ab. Es greift nur der Weg über die Präsenzmelder.
  - „Haustür – Abends abschließen“: Die WLAN-Absicherung wirkt nur noch für Ricarda (`device_tracker.iphone`).
  - Diese Einträge (plus Internetzugang-Schalter) bleiben, bis die Automationen repariert sind.
- Weitere Idee für schnelleren Start: die rund 100 aktiven „Internetzugang“-Schalter der FRITZ!Box deaktivieren (FRITZ!Box-Start 26 s).

## 2026-12-07 – Haustür-Automationen repariert (tote iPhone-Tracker)
- Vorher Sicherung „Vor Haustür-Reparatur 2026-12-07“ angelegt (ID 1252686a).
- Ursache: Die FRITZ!Box-Integration legt neue WLAN-Geräte inzwischen deaktiviert an („disabled_by: integration“). Die iPhones bekamen Anfang Dezember neue Adressen, die alten Tracker waren damit tot. Neue, deaktivierte Kandidaten: `iphone_5` (20:84:5F:27:D8:41), `iphone_6` (C2:65:A6:BE:A5:E3), `iphone_7` (2A:60:FE:DC:4F:5E).
- `device_tracker.iphone` (62:3B:C3:DE:94:39) ist in Wahrheit **Dennis' iPhone**, laut Screenshot mit privater Adresse „Statisch“. Es hieß fälschlich „iPhone von Ricarda“ und heißt jetzt „iPhone von Dennis (WLAN)“; die entity_id ist unverändert.
  - Achtung: Die FRITZ!Box meldet das iPhone im Ruhezustand oft als not_home. Als „ist zuhause“-Bestätigung taugt es nur bedingt.
- „Haustür – Abschließen wenn niemand zuhause v4“ (neuer Hash 95e46380bd48605f):
  - Die drei Bedingungen „iphone_2/iphone/iphone_3 not_home seit 3 Min“ sind ersetzt durch: `not` + state `home` mit `match: any` über iphone (Dennis WLAN), iphone_von_dennis, carlo_s_iphone und iphone_von_ricarda_bohme.
  - Tote Tracker oder Zonennamen (z. B. „Sportschule“) blockieren das Abschließen dadurch nicht mehr.
  - Getestet: Bei Dennis zuhause ergibt die Bedingung false, es wird also korrekt nicht abgeschlossen.
- „Haustür – Abends abschließen“ (neuer Hash 5533db3eb34541ae): Die WLAN-Absicherung prüft nur noch `device_tracker.iphone` (Dennis). Die Beschreibung ist angepasst.
- Gelöscht: `device_tracker.iphone_2`, `iphone_3`, `iphone_von_carlo` und `switch.iphone_internet_access_2/_3/_4`.
- Offen: WLAN-Adressen von Ricarda und Carlo (iPhone: Einstellungen → WLAN → (i) → „WLAN-Adresse“, dazu „Private WLAN-Adresse: Statisch“). Danach den passenden deaktivierten FRITZ-Tracker einschalten und in beide Automationen aufnehmen.

## 2026-12-07 – Carlos iPhone als WLAN-Absicherung ergänzt
- Carlos WLAN-Adresse 2A:60:FE:DC:4F:5E (laut Screenshot, „Statisch“) gehört zu `device_tracker.iphone_7`. Der Eintrag war von der Integration deaktiviert.
- Er ist jetzt eingeschaltet, heißt „iPhone von Carlo (WLAN)“ und hat die entity_id `device_tracker.iphone_carlo_wlan`. Er läuft (not_home, IP .133).
- „Haustür – Abschließen wenn niemand zuhause v4“ (Hash 100e680867537fc3): `iphone_carlo_wlan` ist in die „keiner ist home“-Liste aufgenommen.
- „Haustür – Abends abschließen“ (Hash 9042aca991150102): Die WLAN-Absicherung prüft jetzt iphone (Dennis) ODER iphone_carlo_wlan. Die Beschreibung ist angepasst.
- Offen:
  - Ricardas WLAN-Adresse.
  - Kosmetik: Die Geräte der FRITZ-Tracker heißen noch „iPhone von Ricarda“ (bei Dennis) bzw. „PC-2A-60-FE-DC-4F-5E“ (bei Carlo). Der angezeigte Name setzt sich daraus zusammen, z. B. „iPhone von Ricarda iPhone von Dennis (WLAN)“.

## 2026-12-07 – Outdoor-Repeater raus, Ricarda-WLAN-Tracker

- FRITZ!Repeater 1600 Outdoor (192.168.178.30) ausgesteckt; Config-Eintrag `01KXWMKB98TCY5EA34FGS495NM` in HA **deaktiviert** (nicht gelöscht – zum Reaktivieren: Eintrag aktivieren + Stecker rein).
  Grund: Der Outdoor-Eintrag "besaß" 16 Tracker und meldete Geräte im Haus als `not_home`.
- FRITZ!Box 7590 (`01KMAE8TTGEP51SAY9MCHDWDB0`) neu geladen → hat alle Tracker übernommen, alle melden `home`; entity_ids und Räume unverändert.
- Ricarda: `device_tracker.iphone_6` (MAC C2:65:A6:BE:A5:E3) aktiviert → `device_tracker.iphone_ricarda_wlan`.
- Namen: Geräte "iPhone von Dennis" (`device_tracker.iphone`), "iPhone von Carlo" (`device_tracker.iphone_carlo_wlan`), "iPhone von Ricarda" (`device_tracker.iphone_ricarda_wlan`); Entität jeweils "WLAN".
- Haustür-Automationen: Ricarda-WLAN in die `not`-Liste (abschließen wenn niemand da, Hash cd4b9f5afab96411) und in die OR-Liste (abends, Hash 71e81088ad4ca0f7) aufgenommen, Beschreibungen angepasst.
- Offen: 13 Tracker mit `restored` (u. a. Pool, saisonal) – bleiben.

## 2026-12-07 – FRITZ "Internetzugang"-Schalter deaktiviert

- 103 `switch.*_internet_access` / `*_internetzugang` der FRITZ!Box-Integration im Entity-Registry **deaktiviert** (nicht gelöscht). Das sind die Kindersicherungs-Schalter (Internet pro Gerät sperren) – nicht genutzt in Automationen, Skripten, Szenen oder Dashboards (geprüft).
- Ziel: weniger Abfragen der FRITZ!Box, schnellerer Start, kleinere Datenbank. Geräte bleiben online.
- Aktiv geblieben: WLAN 2,4 GHz, WLAN 5 GHz, Gast-WLAN.
- Wieder aktivieren: Einstellungen → Entitäten → Filter "deaktiviert" → Schalter wählen → aktivieren.
- iPhone-Tracker Dennis/Carlo/Ricarda danach weiterhin `home`.

## 2026-12-07 – Restliche tote Einträge aufgeräumt

- **Gelöscht (41):** 22 fremde iBeacons (smartVehicle195 ×4, DriveDot ×2, Leapmotor-Key, NIU KQi, CARe, RBTL20, Ooono – Tracker + "Geschätzte Entfernung"), 8 alte CUPRA-Sensoren (vag_connect/cupra_eu_data_act: 12V-Batterie, Ext. Stromversorgung, Letzte Abfrage ohne Daten, Reichweite kombiniert, Restladedauer, 12V-Spannung, Außentemperatur, Inspektionsdistanz), BTHome D867 "Küche Terrasse" (4), Browser Mod Tablet Schlafzimmer (2), Music Assistant `media_player.kuche_3` + Favoriten-Button, Tibber "Anzahl der Netzphasen", Reolink "Infrarotlicht im Nachtmodus" Garten + Holzregal.
- **Deaktiviert (2):** `switch.pc_192_168_178_183_internetzugang` (Mova), `switch.samsung_internet_access`.
- Verbleibend tot (bewusst): `device_tracker.pc_192_168_178_183` (Mova, Winterschlaf), `device_tracker.samsung` (Fernseher aus).
- **TODO vor Bewässerungssaison:** `script.bewasserung_sequenz` existiert nicht mehr, wird aber von `automation.bewasserung_sequenz_starten_2` aufgerufen. Dazu tot: `sensor.bewasserung_laufzeit_heute/_woche`.

## 2026-12-07 – UPnP/IGD deaktiviert

- Alle 4 UPnP-Config-Einträge **deaktiviert** (nicht gelöscht): FRITZ!Box 7590 doppelt (`01K83CMQHTYZKHWZK32A1Z6K66`, `01K83CNAS8F31WWYQV3XZMZWAF`), Outdoor-Repeater doppelt (`01KXKHETAS26NQNRX04VSYNRKJ`, `01KXKHFQYN21TTRZ1E6ZMYG2SG`).
- 14 Entitäten (WAN-Status, Externe IP, Down-/Upload) waren nirgends verwendet; FRITZ!Box Tools liefert das ebenfalls.
- Startzeit UPnP vorher 8,6 s. `binary_sensor.fritz_box_7590_verbindung` (FRITZ!Box Tools, genutzt von der Start-Reload-Automation) weiterhin `on`.
- UPnP auf der FRITZ!Box selbst bleibt an.

## 2026-12-07 – Datenbank-Stand

- SQLite 3,67 GB bei ~10 Tagen Verlauf (ältester Lauf 26.11.) → ~350 MB/Tag, deutlich zu viel.
- Analyse pro Entität über MCP bricht nach 60 s ab → Screenshot aus Einstellungen → System → Speicher abwarten, dann Recorder-Ausschlüsse vorschlagen.
- Startzeiten (vor Aufräumen): fritz 25,9 s, dwd_weather_warnings 24,0 s, reolink 12,0 s, kostal_plenticore 11,5 s, tibber 10,8 s, upnp 8,6 s.

## 2026-12-07 – Datenbank: Dauerschreiber deaktiviert

- Analyse (Einstellungen → System → Speicher, 20:05): 3,58 GB; state_attributes 1,57 GB, states 1,19 GB, statistics 412 MB, short_term 196 MB.
- Größte Entitäten: Govee-to-MQTT-Status-Sensoren `sensor.eingang_links_status` 264 MB, `terrasse_links_status` 207 MB, `terrasse_rechts_status` 206 MB, `eingang_rechts_status` 205 MB (~4,5 KB Attribute `platform_metadata` je Änderung, ~alle 15 s).
- **Deaktiviert (15):** 9 Govee-Status-Sensoren (scenic_dreamview1, wandlampen_terrasse, terrasse_links, terrasse_rechts, terrasse, eingang_rechts, eingang_links, wandlampen_eingang, eingang) + 6 BLE-Paket-ID-Sensoren (shelly_blu_h_t_6215, bthome_sensor_8649, shelly_blu_h_t_d061, motion_2, shelly_blu_motion_7400, sbws_90cm_c601_paket_id). Nirgends verwendet; Govee-Lampen (`light.*`) laufen weiter.
- Alte Daten verschwinden mit dem 10-Tage-Purge; Datei schrumpft erst nach Repack (`recorder.purge` mit `repack: true`) – noch offen.
- Weitere Kandidaten (noch nicht angefasst): Screensaver-Automationen (`automation.screensaver_daten_bundeln` 61k Zustände, `input_text.screensaver_daten`), `sensor.sbws_90cm_c601_signalstarke` (69k), `sensor.evcc_forecast_solar` (30 MB).

## 2026-12-07 – Datenbank-Komprimierung für heute Nacht geplant

- Neue einmalige Automation `automation.system_datenbank_einmalig_komprimieren` (Hash 4e802f9d5fe8ff21): 02:30 → Push an Dennis → `recorder.purge` (keep_days 10, repack true) → schaltet sich selbst ab.
- Zeit gewählt wegen: Recorder-Auto-Purge ~04:12, automatisches Backup täglich 04:45 (Dauer ~9 min, letzte Größe 1,75 GB).
- TODO 8.12.: DB-Größe prüfen (vorher 3,58 GB), Automation danach löschen.

## 2026-12-07 – Govee Wandlampen: WLAN-Aussetzer

- Govee H7075 (Wandlampe Eingang, MAC D0:C9:07:36:A5:F6, `device_tracker.d0c90736a5f6`, IP .195) heute 07:59–12:29 offline (`light.wandlampen_eingang` unavailable, FRITZ ebenfalls not_home) – vor dem Ausstecken des Outdoor-Repeaters.
- LAN-Steuerung ist an und wird von govee2mqtt genutzt ("LAN API"); LAN = lokales WLAN, kein Kabel.
- Alle 4 Govee (D0:C9:07:…: C2:25:96 .117, C1:83:BE .64, 36:A5:F6 .195, 3B:5D:B6 .196) hängen an einem FRITZ-Repeater (nicht Outdoor).
- Outdoor-Repeater bleibt im Winter aus (Dennis). Empfehlungen: fester 2,4-GHz-Kanal (1/6/11), feste IPs, Mesh-Ansicht prüfen.

## 2026-12-08 – Ergebnis Datenbank-Komprimierung

- Automation lief um 02:30, hat sich abgeschaltet; danach gelöscht.
- DB (geschätzt laut Recorder): 3670 MiB → 3202 MiB (−468 MiB, ~−13 %). Ältester Lauf jetzt 27.11.
- Backup 04:45: 1,75 GB → 1,56 GB. Belegter Speicher Pi: 35,6 → 35,1 GB.
- Die Govee-Status-Daten der letzten 9 Tage liegen noch drin und fallen bis ~17.12. durch den 10-Tage-Purge raus → erwartet danach deutlich unter 3 GB (grob 2,3–2,6 GB); Datei wird ab dann intern wiederverwendet, kein erneuter Repack nötig.

## 2026-12-08 – Handy-Karte v0.74: Wetterwarnung mit Beginnzeit

- Problem: Warnung (DWD Frost + Glätte, gültig 20:00–05:00) wurde schon nachmittags als "Frost bis morgen 05:00 (+1)" angezeigt → wirkte bei 6,2 °C/sonnig falsch.
- Fix: Beginnt die Warnung erst später, zeigt die Karte "Frost ab 20:00 (+1)" (ab morgen/Wochentag analog); läuft sie, weiter "bis …".
- Größe: 127.985 → 127.998 Bytes (Limit 128.000!). Platz geschaffen durch Kürzen von 3 Kommentarzeilen. **Für die nächste Änderung muss vorher Code ausgelagert/gekürzt werden.**
- Live-Hash vorher ed122736…, nachher 876081687fa07f9656014ae6b2e5c2877a73877dde6a0031260b27a8f05c6fae = lokale Datei.

## 2026-12-08 – Tablets nach HA-Neustart immer auf „Tablets“

- Anlass: HA-Neustart 11:46. iPad mini verband sich 11:47 neu und landete auf `/home/0` (Standard-Übersicht der App); `automation.tablets_seite_nach_ha_neustart_neu_laden` lädt nur neu (Pfad bleibt). Erst 14:51 manuell zurück.
- SZ-Tablet heute 07:01 korrekt geweckt und automatisch auf `/dashboard-haus/start` (Fix `parallel` vom 07.12. wirkt).
- **Neu:** `automation.tablet_ipad_mini_nach_neustart_auf_tablets` (Hash 5d9b8dd36d1e6c26): Trigger `sensor.ipad_mini_browser_visibility` from unavailable → `wait_template` (30 s) auf Pfad in [/, /home, /home/0, /lovelace, /lovelace/0, /dashboard-handy(/start), /dashboard-iphone/iphone, /dashboard-g1/home] → `browser_mod.navigate` „iPad mini“ → `/dashboard-haus/start`. Ganztägig. wait_template bewusst (Pfad kann schon gesetzt sein).
- **Geändert:** `automation.tablet_sz_nach_neustart_auf_ipad_mini` (Hash 09d999b36c01d0b5): Pfadliste um /, /home, /home/0, /lovelace, /lovelace/0 ergänzt.
- Korrektur 08.12.: Die WLAN-Tracker gingen um 11:47:12 alle gleichzeitig auf not_home wegen des HA-Neustarts, nicht weil alle zusammen losgefahren sind.

## 2026-12-08 – iPhone Dennis nach Neuverbinden auf iPhone-Dashboard

- Anlass: Nach HA-Neustart landete Dennis' iPhone auf der Übersicht. Dennis hat das iPhone heute 15:15 in Browser Mod registriert (`browser_id` „iPhone Dennis“, Sensoren `sensor.iphone_dennis_browser_*`).
- Wunsch Dennis: immer auf das neue Dashboard, auch von Raumseiten.
- **Neu:** `automation.iphone_dennis_nach_neuverbinden_auf_iphone_dashboard` (Hash 3605f031bbb3c45f, mode restart): Trigger `sensor.iphone_dennis_browser_visibility` from unavailable → 3 s → wenn Pfad nicht `/dashboard-handy…` und nicht Einstellungen (`/config`, `/browser-mod-config`, `/developer-tools`) → `browser_mod.navigate` → `/dashboard-handy/start`. Ganztägig. Template-Bedingung bewusst (Präfix-Vergleich).
- Getestet (Logik): /home/0, /dashboard-haus/start, /dashboard-haus/badezimmer → umleiten; /dashboard-handy/start, /config/…, /browser-mod-config → bleiben.
- Offen: Ricarda und Carlo sind nicht in Browser Mod registriert → bei Bedarf registrieren und Automation erweitern.
- Hinweis: Weiterer HA-Neustart heute 15:53; iPad mini landete korrekt auf Tablets.

## 2026-12-08 – Wohnzimmer-Farbszenen (getestet, verworfen)

- Zwei Runden per `scene.apply` live getestet, nichts gespeichert. Runde 1 (Kaminfeuer, Weihnachtszauber, Ostsee-Abend, Lounge, Kinoabend) „zu kitschig“, Runde 2 (Abendlicht, Bernstein, Sandstein, Essen, Film; warmweiß mit kleinen Akzenten) ebenfalls abgelehnt.
- Vorgaben für künftige Szenen: **Ambilight (`light.neo_3`) und Laterne (`light.wohnzimmer_shellyvintage_1-3` = `light.laterne`) nie einbeziehen.** Nur Sofa 1–3 (`light.hue_color_lamp_1-3`) und Esstisch oben/unten (`light.tisch_2`/`light.tisch`). Bestehende ~30 Hue-Szenen bleiben.

## 2026-12-08 – Walldisplay Wohnzimmer (Shelly Wall Display)

- Gerät: Shelly Wall Display WZ = `climate.shellywalldisplay_000822196d2a`, IP 192.168.178.191, FW 2.8.6, hängt am Repeater. Im Haus 8 Shelly Wall Displays (je ein Thermostat pro Raum).
- HA läuft dort im Shelly-**Dashboard-Modus** (eingebauter WebView, alt/schwach → ruckelt).
- Die URL `…:8123/dashboard-haus/start` wird vom Shelly nicht angenommen (404 / funktioniert nicht). Lösung: Shelly-URL `http://192.168.178.74:8123/` und im HA-Profil auf dem Display **Dashboard = Tablets** (gilt nur für diesen Browser). Landet jetzt auf `/dashboard-haus/start`.
- Browser Mod: Display registriert als `browser_mod_b748043d_f0958295`, Gerät „Walldisplay WZ“ (Bereich Wohnzimmer), **verbindet sich aber nie** (alle 13 Entitäten unavailable seit 20:06) → WebView unterstützt Browser Mod nicht. Kandidat zum Entfernen (nach Rückfrage).
- Beim Registrieren (Lock register aus/an) gingen 20:07:49 SZ-Tablet und iPad mini in Browser Mod auf unavailable → prüfen, ob sie sich beim Aufwachen wieder verbinden (SZ-Wecken 07:01!).
- Idee offen: schlanke Wohnzimmer-Ansicht ohne Blur/Animationen fürs Walldisplay.

## 2026-12-08 abends – Browser Mod hing (gelöst durch HA-Neustart)

- 20:07:49 gingen SZ-Tablet und iPad mini gleichzeitig (Server-seitig, ms-genau) in Browser Mod auf unavailable; keine Logeinträge. Zeitlich passend zum Wieder-Einschalten von „Lock register“ nach Registrierung des Walldisplays. Reload der Integration (`homeassistant.reload_config_entry` 01K984Y4SDFNC2DJKN6Q0XDN2C) half nicht; App-Neustart am iPad auch nicht.
- Dennis hat HA um ~20:38 neu gestartet → 20:39 SZ-Tablet, iPad mini **und Walldisplay WZ** wieder verbunden, alle auf `/dashboard-haus/start`. Walldisplay funktioniert also doch mit Browser Mod (Eintrag behalten, nicht löschen).
- „Lock register“ ist jetzt aus und bleibt vorerst aus (Verdacht Bug in 3.5.0).
- Am iPad mini Profil → Diese Mobile-App → „Hintergrund-Verbindungen aussetzen“ ausgeschaltet (schließt sonst die Verbindung nach 5 min im Hintergrund). Am SZ-Tablet noch offen.
- Backup-Restore wurde erwogen und verworfen (letztes Backup 04:45, Tagesänderungen wären verloren).

## 2026-12-08 – Walldisplay WZ: eigenes Dashboard „Wand“ + wand-card

- **Neu:** `www/wand-card.js` (14.392 B, sha256 4f697c30…b7b3) als Inline-Resource `4c527eff4d324cca88aaeba3943f1d31`. Custom Element `wand-card`: Thermostat-Bogen (15–28 °C, weißer Strich = Soll, −/+ mit 0,9 s Entprellung), Lichter (Tippen toggle, Halten 0,55 s = more-info; `bulbs` zeigt echte Hue-Farben als Punkte), Rollos (▲/▼, ■ während Fahrt, Füllung = Stellung). Rendert nur neu, wenn sich eine beobachtete Entität ändert. Ohne Blur.
- Bildschirmschoner in der Karte: nach `screensaver` Sek. (120) ohne Bedienung; große Uhr, Datum, Raumtemperatur → Soll (Bogen), unten Außentemperatur mit Wettersymbol; Nacht = Sternenhimmel, Tag = blauer Verlauf, 22–6 Uhr gedimmt. Antippen weckt.
- **Neu:** Dashboard `/dashboard-wand` („Wand“, Sidebar), `kiosk_mode.hide_header: true`, eine Panel-Ansicht `wohnzimmer` (Hash a83b13c998a16ba2). Entitäten: climate.shellywalldisplay_000822196d2a, sensor.garden_wetterstation_temperatur, sensor.bthome_sensor_86a9_luftfeuchtigkeit, weather.lebus_3, light.sofa (+hue_color_lamp_1-3), light.esstisch_lampen, light.laterne, switch.wohnzimmer_stern, beide WZ-Rollos.
- Walldisplay per `browser_mod.navigate` auf `/dashboard-wand/wohnzimmer` geschickt (20:57). Dauerhaft: am Display Profil → Dashboard = „Wand“.
- Tablets-Dashboard unverändert. Später weitere Räume als eigene Views im Wand-Dashboard möglich.

### 08.12.2026 – Wand-Karte v2 live (Walldisplay WZ)
- Ressource `4c527eff…` (inline, 21.798 Byte, Hash f9995e95…) = `www/wand-card.js` v2.
- Dashboard `dashboard-wand` (Hash af711e2f…): Rollläden entfernt, Leuchten mit `symbol` (pendant/lantern/star), neu `warning` (DWD MOL) und `weather_sensors` (Wind, Feuchte, Max/Min 24 h).
- Schoner = reine Wetterübersicht (keine Heizung): Szene nach Tageszeit (Sonne/Dämmerung/Mond+Sterne) und Wetter (Wolken, Regen, Schnee, Nebel); bei Frost funkelnde Sterne; 23–5 Uhr gedimmt.
- Vorschau: `vorschau/wand-wz-v2-*.png`.

### 08.12.2026 – Wand-Karte v2.1: Leuchten-Zeichnungen
- `wand-card.js` nutzt jetzt `window.RaumLeuchten.draw` (Ressource raum-leuchten, wird global geladen), wenn ein Licht `fixture:` hat; sonst Fallback auf `symbol`.
- Ressource `4c527eff…` = 23.508 Byte, Hash 539026a5…; Dashboard `dashboard-wand` Hash abde135c…
- Fixtures wie in der Raum-Karte WZ: Sofa globes (Hue 1–3), Esstisch bar (oben tisch_2 / unten tisch), Laterne lantern (ShellyVintage 1–3, Steckdose switch.shellyplusplugs_e465b893b740 – bei Steckdose aus schaltet Antippen die Steckdose), Stern star.

### 08.12.2026 – Wand-Karte v2.2
- Mond mit echter Phase aus `sensor.moon_phase` (Option `moon:`), Neumond = schwache Scheibe; Sterne nicht über Uhr/Temperatur/Mond; Nachthimmel dunkler (Display übersättigt Blau); „-0°“ → „0°“; Warnung 12 px tiefer.
- Ressource `4c527eff…` = 25.006 Byte, Hash 6c7cec51…; Dashboard `dashboard-wand` Hash df584a62…, Schoner nach 30 s (Dennis’ Wunsch).
- v2.3: Neumond als hauchdünne Sichel, dunkle Mondseite mit Erdschein (20 %). Ressource 25.062 Byte, Hash 648c4ea6….
- v2.6: Frostwarnung im Wand-Dashboard entfernt (Handy unverändert), stattdessen Windrose rechts (`ss_extra: rose`, weather_sensors wind_bearing = sensor.garden_wetterstation_richtung, gust = …_geschwindigkeit_2). Sonnenbogen/Temperaturkurve/Infochips verworfen und wieder entfernt. Ressource 28.900 Byte, Hash 88f29d48…; Dashboard Hash 160dab8e….
- v2.7: Vorschau unten 5 Tage mit eigenen farbigen Wettersymbolen (`wcWi`), Max/Min, Temperaturbalken (gemeinsame Skala) und Regenmenge; Windrose etwas kleiner/höher. Ressource 32.323 Byte, Hash 048c71a8….
- v2.8 (eingespielt, mit OK): Nebel als weiche 90-px-Bänder (nachts dunkler, Klasse `nt`), Nachtwolken dunkelgrau statt hell, bei Frost + klar bis 60 Sterne (sonst 26), jeder 2. funkelt, jeder 5. als Kreuz; sternfreie Zonen um Uhr/Text/Mond/Windrose. Ressource 32.596 Byte, Hash 11f9220c….

### 09.12.2026 – Walldisplay WZ lädt ständig neu: Ursache
- History `binary_sensor.browser_mod_b748043d_f0958295`: nachts exakt alle 30 min (xx:24 und xx:54) ~7 s `unavailable`, dann wieder da = kompletter Seiten-Neuladevorgang.
- In HA ruft zu diesen Zeiten nichts `browser_mod.refresh` auf (Logbuch Aktionen geprüft), wand-card.js enthält kein reload. Die Häufung 20:58–22:53 am 08.12. waren meine Deploys/Refreshes.
- → Ursache liegt im Gerät: Shelly-Wall-Display-Dashboard-Modus lädt die Seite periodisch neu (Einstellung am Display/in der Shelly-App).
- Nachtrag 09.12.: Gerät selbst bleibt online (Shelly-Entitäten ohne Ausfall), HA startet nicht neu, Takt bleibt trotz manueller Refreshes im festen 30-min-Raster (seit 08.12. 20:54). Display zeigt „Verbindung getrennt“, dann lädt die HA-Ansicht neu. Wahrscheinlich: Shelly-HA-Ansicht (FW 2.8.6) erneuert den 30-min-Zugangstoken per Neustart. Anzeigeeinstellungen: Bildschirm aus = Aus, dunkel nach 10 s, keine Reload-Option; kein HA unter „Erweiterungen“. **Entscheidung Dennis: so lassen.**

### 09.12.2026 – Wand-Karte v2.9 (EINGESPIELT, mit OK): Regen echt, Himmel grau
- Anlass: Foto 11:07 – Schoner zeigte „Nebel“ mit blauem Himmel, draußen regnete es. weather.lebus_3 meldete seit 08:40 `fog`, Wetterstation seit ~10:30 Regen (0,5 mm/h).
- Neu: `weather_sensors.rain_rate` = sensor.garden_wetterstation_niederschlag_pro_stunde, `weather_sensors.nowcast` = input_text.regen_nowcast_verlauf (Fallback, 1. Ziffer = mm/h×2). Ab 0,1 mm/h → Zustand `rainy` (≥ 4 → `pouring`, ≤ 0,5 °C → `snowy-rainy`), Regenmenge „x mm/h“ in der Zeile unter der Temperatur; Tropfenzahl 26/44/70 je Stärke.
- Tageshimmel grau statt blau bei bedeckt/Nebel/Regen (nur „teils bewölkt“ und klar bleiben blau), Tageswolken bei bedeckt/Nebel gedämpft grau (`.cl.g`).
- Ressource 33.514 Byte, Hash f4dbed1d…; Dashboard Hash 5a086577…. Rückweg: Inhalt von Commit fc742e5 (v2.8, Hash 11f9220c…), Dashboard-Keys rain_rate/nowcast entfernen.
- v2.10 (eingespielt, mit OK): Wolken als SVG-Haufenwolken (`wcCloud(seed, tone, w)`): 12 verschmolzene Kugeln mit gemeinsamem senkrechtem Verlauf (oben hell, unten Schatten) plus weichem Halo; Töne '' weiß (teils bewölkt), g grau (bedeckt/Nebel), d schiefer (Regen), n Nacht. Nachts „teils bewölkt“: Wolke tiefer, halb vor dem Mond. Ressource 35.189 Byte, Hash b379c132…. Rückweg: Inhalt von Commit c2892f2 (v2.9, Hash f4dbed1d…).
- v2.11 (eingespielt, mit OK) nach Display-Foto 11:42: Wolken-Halo schwächer (.16 ab 72 %, Faktor 1,16) – war als helle Kontur sichtbar; Grautöne von Himmel/Wolken/Tropfen leicht warm gemischt, weil das Display Blau verstärkt (am PC wirkt es bräunlich, gewollt); Regentropfen in `.rn` mit Maske: ab 270 px ausblenden, über den Vorschau-Kacheln weg; links (x < 250) hinter Text nur 45 %. Ressource 35.432 Byte, Hash 2cccb74f…. Rückweg: Commit 41b8214 (v2.10, Hash b379c132…).

### 09.12.2026 – Wand-Karte Küche + Raum-Leuchten v1.2.0 (EINGESPIELT, mit OK)
- Raum-Leuchten (Ressource `6cc2a86c…`): neuer Leuchtentyp `terrace` = Terrassenwand mit zwei eckigen Wandleuchten (dunkler Rahmen, Opalglas, Licht nach oben/unten) zwischen zwei großen Terrassentüren (links Drehtür, rechts Schiebetür); jede Leuchte einzeln antippbar. Nur Zusatz, alles andere unverändert. Ressource 42.519 Byte, Hash e8809f61….
- Achtung, gefunden: Der Server-Stand (v1.1.0, Hash 42a19235…) hatte schon Code, der im Repo fehlte (Typ `nyro` und der Nachtrag `customElements.whenDefined('raum-card')` mit Lüfter-mittig/Tablet-CSS/Rollladen-Szene). Repo-Datei `www/raum-leuchten.js` ist jetzt 1:1 der Server-Stand (Hash geprüft).
- Rückweg Leuchten: Typ-Block `terrace` per Edit entfernen (Rest identisch).
- Dashboard `dashboard-wand`: neue Ansicht `kueche` (panel, mdi:silverware-fork-knife), wand-card mit Klima `climate.shellywalldisplay_000822de33c9`, Feuchte `sensor.shellywalldisplay_000822de33c9_humidity`, Wetter/Schoner wie WZ. Leuchten: Küchentisch (pendants, Aqara 1–4), Sofa (globes, Hue 1–3), Esstisch (bar), Wandlampen Terrasse (terrace, terrasse_links_3/rechts_3). Kleiner Flur und Deckenspots bewusst nicht (gehen per Bewegung an). Dashboard Hash 471164bc….
- Küchen-Display hat kein browser_mod → URL `/dashboard-wand/kueche` muss Dennis am Display selbst eintragen.
- Vorschau: `vorschau/wand-kueche-v*.png`.
- v1.2.1 (eingespielt, mit OK) nach Display-Foto: Terrassentüren wieder schmal wie im ersten Entwurf und beide gleich (je 48 breit, ohne Mittelsteg, spiegelgleich am Rand: `door(-6, 48)` / `door(202, 48)`), Lampen weiter auseinander (X 84/160). Ressource 42.520 Byte, Hash 28124bd9…. Rückweg: Commit d118c8d (v1.2.0, Hash e8809f61…).
- Küchen-Display meldet sich doch bei browser_mod: `browser_mod_50994488_8ae4fbd2` (464×404, Shelly) → aus der Ferne navigierbar/refreshbar. Zeigte vorher `/dashboard-handy/start`.
- Reihenfolge Küche: oben Sofa, Esstisch; unten Küchentisch, Wandlampen Terrasse. Dashboard Hash 64bbf922….

### 09.12.2026 – Wand-Karte v2.12 (EINGESPIELT, mit OK): Sonne in der Ecke
- Sonne lag mit Strahlenkranz über der Windrose. Jetzt: Sonne 112 px oben rechts angeschnitten (right -14, top -24), Strahlen 232 px mit radialer Maske (enden vor der Windrose, y < 146). Gilt für sonnig und teils bewölkt; Mond/Wolken unverändert.
- Ressource `4c527eff…` 35.555 Byte, Hash bc8d143a…. Rückweg: Commit mit v2.11 (Hash 2cccb74f…) bzw. die zwei CSS-Regeln `.ss .sun`/`.ss .ray` zurücksetzen.
- Vorschau: `vorschau/schoner-sonne-ecke.png`, `schoner-teils-bewoelkt-ecke.png`.
- v2.13 (eingespielt, mit OK): Dämmerung bei Tag (Sonne über Horizont, Elevation < 4) und klar/teils bewölkt → tiefe orangerote Sonne (`.sun.lo`/`.ray.lo`) statt Mond+Sterne; nach Sonnenuntergang (Elevation −6…0) weiter Mond+Sterne. Ressource 35.894 Byte, Hash fef8c881…. Rückweg: v2.12 (Hash bc8d143a…). Vorschau `vorschau/schoner-daemmerung-*.png`. Idee offen: Wolken in der Dämmerung rosa-grau tönen.

### 09.12.2026 – Wand-Karte v2.14 (EINGESPIELT, mit OK): Eingang mit Klingel-Kamera
- Neue Optionen der wand-card:
  - `camera: {entity, name}` → große Kachel (volle Breite) mit Standbild (entity_picture, alle 10 s neu); Antippen = Live-Bild.
  - `doorbell: {sensor, camera, name, seconds}` → wechselt `sensor` auf `on`, ploppt das Live-Bild bildschirmfüllend auf (auch über dem Schoner): „🔔 Es klingelt · Haustür“, pulsierender oranger Rahmen, Knopf „Schließen“, schließt nach `seconds` (90) selbst; danach wieder Schoner-Timer. Kein Popup beim Seitenladen, nur bei Wechsel auf `on`.
  - Video über `webrtc-camera` (Modus webrtc,mse,hls,mjpeg, stumm), darunter sofort das Standbild; ohne webrtc-camera MJPEG-Fallback (`/api/camera_proxy_stream`). Element wird beim Schließen entfernt → Stream aus.
- Dashboard `dashboard-wand`: neue Ansicht `eingang` (mdi:door): Klima `climate.shellywalldisplay_000822e3235e`, Feuchte `sensor.shellywalldisplay_000822e3235e_humidity`, Schoner wie WZ, kein Licht, Kamera `camera.192_168_178_113_2`, Klingel `binary_sensor.turklingel_belegung`. **Popup nur am Eingang** (Dennis' Wunsch), WZ/Küche ohne `doorbell`. Dashboard Hash cb8aa4da….
- Ressource `4c527eff…` 40.645 Byte, Hash ca20810f…. Rückweg: v2.13 (Hash fef8c881…), Commit davor.
- Eingangs-Display = browser_mod `browser_mod_33979f25_acab86d5` (meldet sich nur, wenn die HA-Ansicht offen ist; zeigte vorher /dashboard-handy/start) → per browser_mod.navigate auf /dashboard-wand/eingang geschickt. Shelly-Bildschirm wird durch die Karte nicht aufgeweckt, falls er dunkel ist.
- Vorschau: `vorschau/wand-eingang-start.png`, `wand-eingang-klingel.png` (Kamerabild dort nur Platzhalter).
- v2.15 (eingespielt, mit OK): Eingang ohne Thermostat (climate/humidity aus der Ansicht entfernt). Ohne `climate` bekommt das Raster Klasse `full` → Kamerabild füllt den ganzen Bildschirm (464×404). Ressource 40.702 Byte, Hash 99ab1d55…; Dashboard Hash 4450dd21…. Rückweg: v2.14 (Hash ca20810f…), Dashboard climate `climate.shellywalldisplay_000822e3235e` / humidity `sensor.shellywalldisplay_000822e3235e_humidity` wieder eintragen.
- v2.16 (eingespielt, mit OK) nach Display-Foto 11:28: Klingel-Popup kam, aber WebRTC-Video blieb schwarz bei 0:00 (Android-7-WebView des Shelly spielt den Stream nicht ab; kein Fehler im HA-Log). Neu `doorbell.mode: proxy` → statt webrtc-camera HA-Kamera-Proxy `/api/camera_proxy_stream/…` (fortlaufende Einzelbilder, ~2 fps, kein Ton). Am Eingang gesetzt (auch für „▶ Live“). Außerdem bei webrtc-camera native Video-Steuerleiste ausgeblendet, Video-Hintergrund transparent (Standbild sichtbar bis Video läuft). Ressource 40.817 Byte, Hash e27bc18f…; Dashboard Hash 4948e89a…. Rückweg: v2.15 (Hash 99ab1d55…), `mode` aus doorbell entfernen.
- Eingang Kamera umgestellt (mit OK): Hauptbild `camera.192_168_178_113_2` liefert schon im Kamera-Standbild kaputte untere Hälfte (bunte Streifen) → Kachel und Klingel-Popup jetzt `camera.192_168_178_113_3` („Klingel standard“, Zweitbild, 4:3, sauber). Nur Dashboard, Karte unverändert. Dashboard Hash 2ab0d636…. Hinweis: Handy-/iPad-Karten nutzen weiter …113_2 per WebRTC (dort läuft es).
- v2.17 (eingespielt, mit OK) nach Display-Foto: Proxy-Stream zeigte auf dem Shelly nur ein Standbild (Uhrzeit im Bild lief nicht). Neu `doorbell.mode: snap` → Karte lädt Einzelbilder (`entity_picture` + `width=640`) nacheinander, jedes neue erst nach vollständigem Laden (kein Flackern), danach 250 ms Pause (`interval`), bei Fehler 1,5 s; Schleife endet beim Schließen. Bei `snap` wird webrtc-camera nicht benutzt (Nachbesserung). Am Eingang `mode: snap` gesetzt, Display neu geladen. Ressource 41.541 Byte, Hash 10e6f0f7…; Dashboard Hash 8bd10d56…. Rückweg: v2.16 (Hash e27bc18f…), `mode: proxy`.
- Befund v2.17 snap: Bild springt nur alle ~4 s. Ursache: Generic-Kamera „Klingel standard“ (Eintrag 01KCH0E8…) hat keine Standbild-URL (nur `rtsp://192.168.178.113:8554/ch3`) → HA schneidet Snapshots aus dem Stream, nur an Keyframes (~4 s). Kartenseitig nicht zu beheben.
- Test (mit OK): `doorbell.mode: mse` am Eingang (webrtc-camera nur MSE, ohne WebRTC). Dashboard Hash a59ac02e…. Nächste Stufe falls schwarz: `hls`; sonst zurück auf `snap`. Karte unverändert (v2.17).
- MSE-Test: läuft nicht (Foto 12:39). Jetzt `doorbell.mode: mjpeg` (webrtc-camera holt fertige JPEG-Bilder von go2rtc über Websocket, kein Video-Element nötig). Dashboard Hash e14e7154…. Falls auch das nicht geht: zurück auf `snap` (Hash-Stand 8bd10d56…).
- MJPEG-Test: läuft auch nicht. Zurück auf `doorbell.mode: snap` (Dashboard Hash 8bd10d56…), Display neu geladen. Fazit: Shelly-WebView spielt weder WebRTC, MSE noch go2rtc-MJPEG; flüssiger nur mit eigener Standbild-URL der Kamera (Generic-Eintrag 01KCH0E8… → still_image_url) – Modell der Klingel bei Dennis erfragt. Klingel selbst kommt per Matter (`binary_sensor.turklingel_belegung`).
- Klingel = Aqara G400. Keine bekannte HTTP-Standbild-URL. ONVIF-Test (mit OK): Suche findet die G400 (…113) nicht (gefunden nur ReolinkHomeHub …157 und Aqara_IPC …59); manuell Ports 80/8000/8899 → keine Verbindung. Flow abgebrochen, nichts angelegt. Vermutung: ONVIF in der Aqara-Home-App bei der G400 ausgeschaltet → Dennis prüft dort.
- ONVIF 2. Versuch (Dennis hat ONVIF in Aqara-App eingeschaltet): G400 …113 weiter nicht in der Suche; Ports 80/8000/5000 abgewiesen. Aqara nutzt ONVIF-Port 5000 (so meldet sich das andere Aqara-Gerät …59; dort RTSP-Zugangsdaten → auth_failed, also eigenes Gerät/eigene Zugangsdaten). Nichts angelegt. Offen: Klingel neu starten, ONVIF-Port/-Zugangsdaten aus der App; welches Gerät ist …59?
- Aqara-App (Screenshot 12:46): G400 hat nur RTSP (ch1 1200p, ch2 960p, ch3 480p, Port 8554), **kein ONVIF**. → Dabei bleibt es: Eingang `mode: snap`, neues Bild alle ~4 s (Keyframe-Takt). Mehr nur mit Frigate o. Ä. (dauerhaftes Dekodieren auf dem Server) – nicht gewünscht/offen.
- Achtung laut App: Nach Stromausfall schaltet sich der RTSP-Dienst der G400 automatisch ab → dann zeigt die Eingang-Kachel kein Bild, RTSP in der Aqara-App wieder einschalten.

### 09.12.2026 – Frigate für die Klingel (mit OK „Probier Frigate“)
- App **Frigate 0.18.4** (`ccab4aaf_frigate`) installiert, Start bei Boot. Port 8555 belegt (WebRTC-Camera/go2rtc) → Frigate-WebRTC auf Host 28555/tcp + 28556/udp umgelegt (wird nicht gebraucht).
- Frigate-Konfig (über API `/api/config/set`): go2rtc-Stream `klingel` = RTSP ch3 der G400; Kamera `klingel` 640×480, 5 fps, **Erkennung/Aufnahme/Schnappschüsse/Audio aus** – Frigate dekodiert nur (≈4 fps, ~2 % CPU, ~860 MB RAM). MQTT aus. Frigate-Admin-Passwort steht im Frigate-Log (nicht hier).
- Neue Generic-Kamera `camera.ccab4aaf_frigate` (Eintrag 01M9DAEAZ…): Standbild `http://ccab4aaf-frigate:5000/api/klingel/latest.jpg`, 5 fps. Bild ~2 s aktuell, sauber.
- Dashboard Eingang: `camera.entity` + `doorbell.camera` = `camera.ccab4aaf_frigate`, `mode: snap`, `interval: 150`. Dashboard Hash ae97e114…. Display neu geladen.
- Rückweg: Kamera wieder `camera.192_168_178_113_3` (interval entfernen), Generic-Eintrag 01M9DAEAZ… löschen, App Frigate deinstallieren.
- ✅ Dennis bestätigt: Klingelbild am Eingang läuft jetzt flüssig (Frigate + snap, 150 ms). Hinweis: Supervisor meldet „kein aktuelles Backup“ – nach Frigate-Installation Backup sinnvoll.
- Eingang Schoner: 30 → **60 s** (`screensaver: 60`, nur Eingang). Dashboard Hash 5663e756…. Display neu geladen.
- **v2.18** (eingespielt, mit OK) nach Foto 12:57 („Warum muss ich immer auf Live drücken“): neue Option `camera.live: true` → Kachel lädt selbst fortlaufend Einzelbilder (wie snap: jedes erst nach vollständigem Laden zeigen, `camera.interval` 150 ms, `camera.width` 640), pausiert bei Schoner und Klingel-Fenster, startet nach Antippen/Schließen sofort wieder. „▶ Live“-Knopf entfällt bei live. Ohne `live` alles wie vorher (Standbild alle 10 s). Ressource 42.688 Byte, Hash d038a756…; Dashboard Eingang `camera.live: true`, Hash 9cbf2a9f…. Rückweg: v2.17 (Hash 10e6f0f7…), `live` entfernen. Test im Testaufbau: ~7 Bilder/s, 0 Anfragen während Schoner.
- ✅ v2.18 am Eingang bestätigt: Kachel läuft von selbst live.
- **v2.19** (eingespielt, mit OK, Variante 3 aus `vorschau/wand-eingang-kamera-gross.png`): neue camera-Optionen `name: false` (kein Name), `fit` (object-fit, z. B. cover/contain), `position` (object-position), `edge: true` (randlos: Karte ohne Innenabstand, Kachel ohne Rundung/Rand; nur ohne climate). Eingang: `name: false, fit: cover, position: 'left top', edge: true` → Bild füllt das ganze Display, links/oben bündig, Datum/Uhr vollständig, rechts ~14 % abgeschnitten. Ressource 43.031 Byte, Hash b71d4f66…; Dashboard Hash e7bd7a1c…. Rückweg: v2.18 (Hash d038a756…), die vier Optionen entfernen.
- ✅ v2.19 am Eingang bestätigt („Passt so“).
- Backup nach Frigate: Dennis „Heute Nacht reicht“ (nächtliches automatisches Backup). Morgen prüfen, ob es gelaufen ist und Frigate enthält.
- ✅ Klingel-Test 13:07 (Foto): Popup „🔔 Es klingelt · Haustür“ kommt mit Frigate-Bild, oranger Rahmen, Schließen. Bild im Popup noch mit Leisten oben/unten (object-fit contain).
- **v2.20** (eingespielt, mit OK; Vorschau `vorschau/wand-eingang-klingel-gross.png`): neue Option `doorbell.fill: true` → Klingelfenster bildschirmfüllend (cover, links oben bündig, Datum/Uhr frei), Schriftzug „🔔 Es klingelt · …“ unten links neben „Schließen“. Ressource 43.234 Byte, Hash 02a63a34…. Rückweg: v2.19 (Hash b71d4f66…), `fill` entfernen.
- **Klingel jetzt auch in der Küche** (Dennis' Wunsch, vorher „nur am Eingang“): Ansicht `kueche` bekommt `doorbell` (Sensor `binary_sensor.turklingel_belegung`, Kamera `camera.ccab4aaf_frigate`, snap 150 ms, 90 s, fill). Eingang `doorbell.fill: true`. Dashboard Hash f65caeda…. Beide Displays neu geladen. Wohnzimmer weiter ohne Klingel.
- ✅ Klingelbild in der Küche bestätigt.

### 09.12.2026 – Wand Kinderzimmer (mit OK)
- Neue Ansicht `kinderzimmer` (panel, mdi:teddy-bear) in `dashboard-wand`, Vorschau `vorschau/wand-kinderzimmer.png`. Thermostat `climate.shellywalldisplay_000822f97f83`, Feuchte `sensor.shelly_blu_h_t_7675_humidity` (Raumsensor), Wetter/Schoner wie Küche (30 s, rose).
- Leuchten: Decke `light.kinderzimmer_licht` (spotbar, LED 1–3), LED `switch.shellyplusplugs_80646fd676ec_led` (ledframe), Dartscheibe `switch.dartscheibe` (dart). Steckdosen/Rollläden bewusst weggelassen.
- Klingel wie Küche (Frigate, snap 150 ms, fill). Dashboard Hash 6e996577….
- Display KZ (Shelly 000822f97f83) ist noch nicht bei browser_mod angemeldet → Dennis muss dort einmal die HA-Seite öffnen, dann navigate auf /dashboard-wand/kinderzimmer.
- KZ-Display meldet sich nicht bei browser_mod (Diagnose: keine neue Browser-ID; f0982117 zuletzt 07:30 gesehen, offline; Navigate dorthin ohne Wirkung). Dennis soll Ansicht am Display selbst öffnen / Foto schicken.
- ✅ Dennis hat KZ-Ansicht am Display selbst geöffnet, funktioniert. (browser_mod-ID des KZ-Displays weiter unbekannt.)
- KZ-Display neu laden: per `button.shellywalldisplay_000822f97f83_reboot` (Dennis' Wahl, statt browser_mod).

### 09.12.2026 – wand-card v2.21: Display merkt sich seine Ansicht (mit OK)
- Anlass: KZ-Display zeigte wieder Wohnzimmer. Ursache: Shelly lädt `…:8123/` → Profil-Dashboard „Wand“ → erste Ansicht (WZ); die Displays laden etwa alle 30 min neu.
- Neu `wcView()` (in `set hass`): speichert die aktuelle `/dashboard-wand/<ansicht>` in localStorage `wand-view` (pro Display). Beim ersten Aufruf nach dem Laden der Seite → `history.replaceState` + `location-changed` auf die gemerkte Ansicht, aber **nur**, wenn die geladene Adresse keine konkrete Wand-Ansicht war (Navigation-Timing-URL, z. B. `/` oder `/dashboard-wand`). Direkte Adressen und browser_mod.navigate werden respektiert und neu gemerkt.
- Getestet (Mock-Server, t30.js): Start „/“ → gemerkte KZ; direkte WZ-Adresse bleibt WZ; andere Dashboards unberührt.
- Hash 40f9b748890059ffed8dd641600e6202a91d5c4900e1200c13c7f506b948603d (44.106 Bytes). WZ/Küche/Eingang per browser_mod.refresh, KZ per Neustart-Knopf neu geladen (12:59).
- Dennis muss am KZ-Display die Kinderzimmer-Ansicht einmal von Hand öffnen, danach bleibt sie.
- KZ-Display ist doch bei browser_mod: **`browser_mod_f5e39920_ca4fb62a`** (meldet sich nach Neustart). Neustart-Test 14:02: Karte holte KZ zurück (14:03:42), aber 9 s später landete das Display auf `/dashboard-handy/start` – Profil-Dashboard dieses Browsers ist nicht „Wand“ (keine Automation beteiligt). Per navigate wieder auf KZ gestellt. Lösung offen: Profil → Dashboard = Wand am KZ-Display oder Automation wie beim iPad.
- **Neu (mit OK, Dennis wählte Automation):** `automation.wand_kinderzimmer_immer_auf_kinderzimmer_ansicht` (Hash f9f940257502ed06, mode restart): Trigger Pfad-Sensor `sensor.browser_mod_f5e39920_ca4fb62a_browser_path` ändert sich, 5 s stabil → wenn nicht `/dashboard-wand…` und keine Einstellungen (`/config`, `/browser-mod-config`, `/developer-tools`), nicht unavailable/unknown → `browser_mod.navigate` auf `/dashboard-wand/kinderzimmer`. Template-Bedingung bewusst (Präfix-Vergleich).
- Test 14:05: navigate auf /dashboard-handy/start → 14:05:59 zurück auf Kinderzimmer ✅. Außerdem 14:04:10 gesehen: /dashboard-wand → wohnzimmer → nach 0,5 s kinderzimmer (wand-card v2.21 holt gemerkte Ansicht) ✅.
- ✅ Klingel-Test KZ 14:08 (mit OK, ohne echtes Klingeln): Hilfsschalter `input_boolean.klingel_test` angelegt, KZ-`doorbell.sensor` vorübergehend darauf (Dashboard-Hash a631b404…), eingeschaltet → Vollbild-Klingelbild am KZ-Display kam (Dennis bestätigt). Danach zurück auf `binary_sensor.turklingel_belegung` (Dashboard-Hash wieder 6e99657761aa36d9), Display neu geladen, Hilfsschalter gelöscht. Methode für künftige Tests wiederverwendbar.

### 09.12.2026 – Handy/iPad-Klingelbild über Frigate (mit OK)
- Frigate go2rtc: zweiter Stream `klingel_hd` = Klingel Kanal 1 (volle Auflösung), über `PUT /api/config/set` ergänzt, Frigate neu gestartet. `/api/go2rtc/streams` zeigt `klingel` (ch3) und `klingel_hd` (ch1). go2rtc verbindet `klingel_hd` nur bei Zuschauern.
- Generic-Kamera „Kamera Klingel“ (Eintrag 01KC27PHC04MGT0YT446H1W8DX = `camera.192_168_178_113_2`): `stream_source` von direkt Klingel `rtsp://192.168.178.113:8554/ch1` auf `rtsp://ccab4aaf-frigate:8554/klingel_hd`; zusätzlich `rtsp_transport: tcp` (ohne TCP war das Standbild unten verschmiert – vermutlich auch die Ursache des früheren „verschmierten Standbilds“). Zugangsdaten im Eintrag unverändert gelassen.
- Entität bleibt gleich → Dashboards Handy (`dashboard-handy`, live_cam), Tablets (`dashboard-haus`) und `ipad-mini` (webrtc-camera) unverändert.
- Standbild 14:51 sauber. Damit spricht nur noch Frigate mit der Klingel (max. ch3 dauernd + ch1 bei Bedarf).
- Rückweg: `stream_source` wieder `rtsp://192.168.178.113:8554/ch1`; `klingel_hd` in Frigate kann bleiben.
- ❌ Handy-Test 14:52 (Foto): Livebild schwarz. Frigate zeigte Abnehmer `go2rtc/ffmpeg` + `Lavf` an `klingel_hd` (Daten kamen bei HA an), im HA-Log keine neuen go2rtc-Fehler. Ursache unklar (WebRTC-Karte / HA-go2rtc mit Frigate-Restream).
- ✅ Nach Rückstellung läuft das Handy-Livebild wieder (Dennis). **Zurückgestellt 14:53:** `stream_source` wieder direkt `rtsp://192.168.178.113:8554/ch1`; `rtsp_transport: tcp` bleibt (saubereres Standbild). `klingel_hd` bleibt in Frigate (verbindet nur bei Zuschauern). Weiter offen: Ursache untersuchen, wenn Dennis will.
- 2. Versuch (15:00, Dennis wollte es nochmal): `stream_source` = `rtsp://172.30.33.10:8554/klingel_hd` (IP statt Name, Verdacht DNS) → Handy weiter schwarz. Frigate zeigt Abnehmer `go2rtc/ffmpeg` (HA-go2rtc holt Video+Audio, ffmpeg-Quelle) → Daten kommen bei HA an; Debug-Log webrtc/go2rtc zeigt nur „New client“, keine Fehler. Name/DNS also nicht die Ursache. Verdacht: H.264-Parameter (SPS/PPS) im Frigate-Restream fehlen fürs iPhone-WebRTC (direkt von der Klingel gab es früher schon „non-existing PPS 0“-Meldungen). Wieder direkt zurückgestellt, Debug-Log wieder aus.
- Möglicher nächster Versuch: in Frigate `klingel_hd` über ffmpeg aufbereiten (Video copy + Audio Opus) – braucht Frigate-Neustart.
- **Entscheidung Dennis (09.12.):** Handy/iPad bleiben beim direkten Weg zur Klingel (`rtsp://192.168.178.113:8554/ch1`, TCP). Kein weiterer Frigate-Versuch. `klingel_hd` bleibt ungenutzt in Frigate.
- ✅ 15:05 Handy-Livebild läuft wieder (nach Neuladen des Eintrags 01KC27PHC… und App-Neustart).
- Rest: In Frigate hängt seit 14:51 ein verwaister HA-Abnehmer (`Lavf`, 172.30.32.1:38224) an `klingel_hd` → hält dauerhaft eine ch1-Verbindung zur Klingel offen. Weg mit HA-Neustart oder `klingel_hd` aus Frigate entfernen (Frigate-Neustart). Dennis fragen.
- HA-Neustart (Dennis' Wahl, ~15:07): verwaister `Lavf`-Abnehmer weg, `klingel_hd` ohne Abnehmer. Alle vier Wanddisplays danach wieder auf ihrer Ansicht (WZ, Küche, Eingang, KZ). Neue, offline browser_mod-ID `69d3a740_d5e57b82` aufgetaucht (unbekannt, beobachten).
- Nach HA-Neustart war das Handy-Livebild erst schwarz; nach komplettem Schließen der App läuft es wieder (15:18). Regel: nach Kamera-/HA-Änderungen App ganz schließen.
- Korrektur: Standbild direkt von der Klingel ist auch mit `rtsp_transport: tcp` unten verschmiert (15:17). Sauber war es nur über Frigate. TCP-Einstellung bleibt, schadet nicht.
- **15:23 auf Dennis' Wunsch exakt wie heute Morgen:** „Kamera Klingel“ (01KC27PHC…) wieder mit den ursprünglichen Optionen: `stream_source` direkt `rtsp://192.168.178.113:8554/ch1`, `rtsp_transport` entfernt (Optionen identisch zum Stand vor heute Mittag geprüft). Anlass: Foto Tablet – Livebild klein mit schwarzem Rand. SZ-Tablet per browser_mod neu geladen. `klingel_hd` in Frigate bleibt ungenutzt stehen (keine Abnehmer).
- ✅ 15:25 Dennis: iPhone/Tablets laufen wieder wie morgens.
- 15:25 `klingel_hd` aus Frigate entfernt (config/set mit leerem Wert), Frigate neu gestartet. Nur noch Stream `klingel` (ch3) mit 1 Abnehmer; Frigate-Bild für die Wand aktuell (15:25:18). Frigate-Konfig wieder wie vor heute Mittag.

### 09.12.2026 – wand-card v2.22: natürlicher Himmel im Bildschirmschoner (mit OK)
- Grund: Dennis gefiel das Violett/Magenta der Dämmerung nicht („viel schöneres, was wie echt aussieht“). Fotos verworfen, Variante 3 gewählt: gezeichneter, natürlicher Himmel.
- Himmelsfarbe stufenlos aus Sonnenhöhe (`sun.sun` elevation, 2°-Stufen) und Bewölkung (klar 0 / teils 0,5 / sonst 1): Tag blau, Dämmerung tiefblau mit warmem Horizont, Nacht fast schwarz, bewölkt/Regen grau. Kein Violett mehr.
- Wolken als weiche Rauschtextur (SVG feTurbulence, Schatten + beleuchtete Oberseite), ziehen langsam; bedeckt mit zweiter Schicht. Sonne als weicher Lichtschein (tief und warm bei < 8°).
- Regen als dünne schräge Streifen (60/95/140 je nach Stärke), Nebel mit Dunst unten, Sterne/Mond nur bei Dunkelheit. Leichter Textschatten für Lesbarkeit.
- Vorschau: `vorschau/wand-schoner-natuerlich.jpg`. Eingespielt per Patch, Hash 3123d49c…, 47.320 Bytes; Displays WZ/Küche/Eingang/KZ per browser_mod.refresh neu geladen.
- Zurück: v2.21 liegt in der Git-Historie (Hash 40f9b748…).

### 09.12.2026 – Browser Mod: Wanddisplays benannt (mit OK)
- Gerätenamen (name_by_user) + Räume gesetzt, Browser-IDs/Entity-IDs unverändert:
  - b748043d_f0958295 → „Wanddisplay Wohnzimmer“ (Wohnzimmer)
  - 50994488_8ae4fbd2 → „Wanddisplay Küche“ (Küche)
  - 33979f25_acab86d5 → „Wanddisplay Eingang“ (Eingang)
  - f5e39920_ca4fb62a → „Wanddisplay Kinderzimmer“ (Kinderzimmer)
- Offline/unbekannt, unverändert gelassen: f0982117_7d3b95da, 69d3a740_d5e57b82 (vermutlich alte Sitzungen).
- Nachtrag (mit OK): die beiden alten Einträge f0982117_7d3b95da und 69d3a740_d5e57b82 per `browser_mod/unregister` gelöscht. Browser Mod hat jetzt 7 Geräte: 4 Wanddisplays, Tablet Schlafzimmer, iPhone Dennis, iPad mini.

### 09.12.2026 – Wanddisplays: Thermostat-Regler entfernt (wand-card v2.23, mit OK)
- Dennis: Heizung wird woanders gesteuert, Regler auf den Displays nicht nötig; auch die Beschriftung „Raum“ soll weg.
- Karte: neue Option `thermostat: false` → oben nur noch Raumtemperatur (ohne Ring, ohne Soll), Raumname, Außen + Luftfeuchte; keine −/+-Knöpfe, kein Heizungsstatus, Tippen öffnet kein Heizungsfenster.
- Dashboard `dashboard-wand`: `thermostat: false` bei Wohnzimmer, Küche, Kinderzimmer (Eingang hat keins). Hash 6e99657761aa36d9 → 497b21e6b6b044ae.
- Resource-Hash 88bc0c89…, 47.532 Bytes. Displays per browser_mod.refresh neu geladen. Vorschau: `vorschau/wand-ohne-thermostat.png`.
- Weiße/nicht erreichbare Displays WZ + Küche um ~17:50–18:10: gleichzeitig viele verspätete Shelly-Antworten im WLAN → vermutlich Netz. Dennis: neuen Himmel behalten und beobachten.
- Nachtrag 18:46 (mit OK): **WZ-Display hat neue browser_mod-ID `browser_mod_cea2e52e_0038b34f`** (nach dem weißen Bildschirm neu angemeldet). Alte ID b748043d_f0958295 per `browser_mod/unregister` gelöscht (von keiner Automation/keinem Skript benutzt), neue als „Wanddisplay Wohnzimmer“ (Raum Wohnzimmer) benannt. Für browser_mod.refresh künftig die neue ID verwenden.

### 09.12.2026 – wand-card v2.24 (mit OK): Schoner-Tipp schaltet nichts mehr, Schoner sofort nach Neuladen
- Fehler behoben: Tipp auf den Schoner beendete ihn und schaltete zugleich die Lampe darunter. Jetzt werden Klicks bis 800 ms nach dem Aufwecken ignoriert.
- 30-min-Neuladen der Shelly-App (nicht abstellbar, keine Einstellung am Display gefunden): Karte merkt sich die letzte Berührung in localStorage (`wand-touch`). Nach dem Laden: keine Berührung innerhalb der Schoner-Zeit → Schoner nach 1,5 s; sonst Restzeit.
- Resource-Hash 11fc8c88…, 48.221 Bytes; vier Displays per browser_mod.refresh neu geladen (WZ = cea2e52e_0038b34f). Lokal getestet (Playwright): alle 5 Fälle ok.

### 10.12.2026 – iPad mini nach HA-Neustart auf „Übersicht“
- HA-Neustart 05:50. iPad-App verband sich wieder (App 2026.12.0), aber Browser Mod meldete sich nicht an (Eintrag „iPad mini“ unavailable) → Rückhol-Automation konnte nicht greifen, iPad blieb auf der Standard-Übersicht.
- Vermutung: App hat ihren Speicher/Browser-ID verloren (Update?), Neuanmeldung gesperrt.
- Lösung (Dennis am iPad): Browser Mod → Registrieren an, Browser-ID `iPad mini`. 06:31 wieder verbunden; per browser_mod.navigate auf /dashboard-haus/start geholt (06:32).
- Tablet SZ (c4e1880e_385027aa) seit 05:51 ebenfalls unavailable – beobachten (nachts evtl. normal).

### 10.12.2026 – Wetterstation: Foreca als 4. Vorhersagequelle (mit OK)
- Foreca-Integration vorhanden: `weather.garten_lebus` („Lebus“, Bereich Garten), Tagesvorhersage 14 Tage inkl. Regenwahrscheinlichkeit.
- Dashboard `wetter-station`, Ansicht „Wetter“, Karte `wetterstation-garten-card`: `forecast_sources` gesetzt = DWD (`weather.lebus_3`, vorausgewählt) · Foreca · Pirate Weather · met.no. Karte selbst unverändert.
- Dashboard-Hash c063b32081dc2c8b → 42cbda44c2facef5. Rückweg: Key `forecast_sources` entfernen (Karte nutzt dann wieder ihre 3 Standardquellen).

### 10.12.2026 – DWD-Warnungen nur noch, wenn sie gelten (mit OK)
- Anlass: iPad-Schoner zeigte 17:06 bei 6,4 °C „DWD: Glätte · Frost“. Warnung war echt, galt aber erst 0–8 Uhr (Sensor „Aktuelle Warnstufe“ enthält auch künftige Warnungen).
- Neu `P_wact` (in handy-schoner-extras, als window.P_wact) bzw. `wcWact` (wand-card): filtert warning_N_* auf Beginn ≤ jetzt < Ende und nummeriert neu. Datumsformat „YYYY-MM-DD HH:MM:SS+00:00“ wird für Safari mit „T“ geparst.
- Eingespielt: handy-schoner-extras v1.1.1 (Hash 7e5f612f…, 25.301 B), handy-card v0.75 (Hash 10ec3001…, 127.966 B – zwei Kommentarzeilen entfernt, um unter 128.000 zu bleiben), wand-card v2.25 (Hash 682e171a…, 48.738 B). Alle Wanddisplays, iPad, Tablet SZ neu geladen.
- Eigener Hinweis „Nachtfrost bis x°“ aus der Vorhersage (hellblau) bleibt unverändert.

## 2026-12-10 – Foreca auf Wetterseite des Tablets-Dashboards
- `dashboard-haus` View `wetter` (views[1].cards[0], custom:wetterstation-garten-card): `forecast_sources` ergänzt → DWD (`weather.lebus_3`) · Foreca (`weather.garten_lebus`) · Pirate Weather (`weather.pirateweather`) · met.no (`weather.wetter_lebus_home`).
- Hash vorher `7d147cbf40d914e6`, nachher `7e58605a482a3759`.
- Rollback: Key `forecast_sources` an der Karte entfernen (Karte fällt dann auf die eingebauten Standardquellen ohne Foreca zurück).
- iPad mini und Tablet SZ per browser_mod.refresh neu geladen.

## 2026-12-10 – Cupra „Akku leer“ + Stundenkurve ohne Überlappung
- **handy-card v0.76** (Hash `8a65f43a…`, 127.986 Byte, vorher `10ec3001…`): Cupra mit ≤ 1 % und 0 km Reichweite zeigt jetzt „1 % · Akku leer“ (roter Ring) statt „kein aktueller Wert“. „kein aktueller Wert“ nur noch, wenn gar kein Akkustand da ist (PHEV fährt dann mit Benzin, das ist normal).
- **handy-schoner-extras v1.1.2** (Hash `ea3d0b8e…`, 25.369 Byte, vorher `7e5f612f…`): 24-h-Kurve im Schoner – Regen-% steht jetzt neben der Uhrzeit („01 Uhr · 49%“) statt über dem Balken, wo es mit den Temperaturzahlen kollidierte. Erste Beschriftung linksbündig, letzte rechtsbündig (vorher „16 Uh“ abgeschnitten).
- Vorschau: vorschau/schoner-stundenkurve-vorher-nachher.png
- Rollback: die drei Edits je Datei umkehren (alte Zeilen siehe Git-Historie).

## 2026-12-10 – Wanddisplays: 30-Min-Neuladen betrifft alle vier
- Auswertung `sensor.browser_mod_*_browser_path` (6 Std.): WZ, Küche, KZ je 13× um :03/:33 kurz `unavailable` (~7 s), Eingang 13× um :15/:45.
- Nur Seiten-Reload der Shelly-App (Token-Erneuerung), kein Geräteneustart → kein Verschleiß. wand-card v2.24 fängt es ab (Schoner sofort wieder an, kein Licht-Fehltipp).
- Beobachten: Tritt wieder ein weißes Display auf, Zeitpunkt mit :03/:33 (bzw. :15/:45 beim Eingang) abgleichen – Verdacht: Reload bei schlechtem WLAN bleibt hängen.

## 2026-12-10 – wand-card v2.26 (Schoner überarbeitet)
- Hash `89cdd99e…` (51.772 Byte), vorher v2.25 `682e171a…`. Resource `4c527eff4d324cca88aaeba3943f1d31`.
- Uhr 88 px/300 statt 68/200, Datum 20 px kräftiger, Temperaturblock 20 px tiefer.
- Abends (Sonne < −4°) warmer dunkler Schleier `.ss.ev::after` rgba(36,16,0,.3); 23–5 Uhr `.dim` .42 (gegen den Blaustich der Displays).
- Kompass kleiner (94 px), Nadel kürzer, N/O/S/W größer → Buchstaben nicht mehr verdeckt.
- Neue Hinweiszeile über den Kacheln (`hint()`, stündliche Vorhersage von `weather.lebus_3`, eigenes Abo): „Regen bis/ab …“, „Trocken bis …“, „Frost bis …° um …“ bzw. „Frost ab <Tag> · bis …°“ (Tagesvorhersage, ≤ −0,5°, 3 Tage).
- Tageskacheln: Tief – Temperaturbalken – Hoch in einer Zeile.
- Vorschau: vorschau/wand-v226-vorher-nachher.png
- Rollback: Edits aus scratchpad `edits226.json` umkehren bzw. v2.25 aus Git zurückspielen.

## 2026-12-10 – wand-card v2.27 + Wanddisplays auf Foreca
- Wunsch Dennis: weniger Infos; Temperatur und Wind von der eigenen Wetterstation, Wetterzustand + Vorhersage von Foreca.
- **wand-card v2.27** (Hash `72727161…`, 52.081 Byte, vorher v2.26 `89cdd99e…`): neue Option `ss_details: false` blendet die Zeile ↑/↓·Feuchte·mm/h und die Hinweiszeile aus (kein Stunden-Abo). Wind/Richtung/Böen fallen auf die Attribute der Wetter-Entität zurück, wenn keine Sensoren eingetragen sind. Ohne Regenmesser: „pouring“ = dichter Regen.
- **dashboard-wand** (Hash `497b21e6…` → `cdb035af…`), alle 4 Karten: `weather: weather.garten_lebus` (vorher `weather.lebus_3`/DWD), `ss_details: false`, `weather_sensors` nur noch wind, wind_bearing, gust, rain_rate (Station). Entfernt: humidity, max, min, nowcast. `outdoor` (Stationstemperatur) unverändert.
- Rollback Dashboard: weather zurück auf `weather.lebus_3`, `ss_details` entfernen, weather_sensors wieder ergänzen (humidity `sensor.garden_wetterstation_luftfeuchtigkeit`, max `sensor.garten_wetterstation_temperatur_max_24h`, min `sensor.garten_wetterstation_temperatur_min_24h`, nowcast `input_text.regen_nowcast_verlauf`).

## 2026-12-11 – Anwesenheit: WLAN-Tracker bei allen Personen, Home-Radius 100 m
- Anlass: Ricarda stand nach Rückkehr (08:58) weiter auf „nicht zu Hause“ – iPhone-App meldete um 08:57 am Haus noch not_home, danach keine Meldung mehr; Zone-Eintritt bei 52 m Radius nicht erkannt.
- Personen (`person/update`), jeweils FRITZ!Box-WLAN-Tracker ergänzt:
  - Ricarda: `device_tracker.iphone_von_ricarda_bohme` + **`device_tracker.iphone_ricarda_wlan`**
  - Dennis (`person.smattex`): `device_tracker.iphone_von_dennis`, `device_tracker.apple_watch` + **`device_tracker.iphone`** („iPhone von Dennis WLAN“)
  - Carlo: `device_tracker.carlo_s_iphone` + **`device_tracker.iphone_carlo_wlan`**
- HA-Logik: WLAN-Tracker zählt nur, wenn er „home“ meldet und neuer ist als GPS; „weg“ vom WLAN wird ignoriert → unterwegs gilt weiter GPS.
- `zone.home` Radius 52 → **100 m** (Mittelpunkt unverändert).
- Ergebnis sofort: Ricarda = home (Quelle WLAN), Dennis home, Carlo Sportschule.
- Rollback: WLAN-Tracker aus den drei Personen entfernen, Radius wieder 52.

## 11.12.2026 – Haus-Kosten: Strom, Gas, Wasser (handy-card v0.77, handy-blaetter v1.15.0)
- **Kachel `costs`** auf der Startseite (iPad/Tablet SZ rechte Spalte zwischen Energie und Strompreis, iPhone nach Energie): Summe heute, gestern, Farbbalken Strom/Gas/Wasser, grüner Punkt wenn Gas/Wasser gerade läuft, Warnungen. Tippen öffnet Fenster „Haus-Kosten“.
- **Fenster**: heute / Monat bisher / Hochrechnung, je Medium heute–gestern–Monat–live, 7-Tage-Stapelbalken (Recorder-Statistik `change`: Stromkosten_tag, Gas- und Wasserzähler × Preis), Abschlag-Vergleich.
- Farben (validiert, dunkel): Strom `#d28e05`, Gas `#e24d8b`, Wasser `#338ced`.
- Config `costs:` in dashboard-haus und dashboard-handy: `budget: {gas: 128, water: 68.5}` (Abschläge), `gas`/`water` mit cost, month, amount, meter, flow, price (Gas 0,987 €/m³, Wasser 7,62 €/m³), `water.running`. Strom kommt aus `report:` (kein Abschlag, Tibber).
- Code: handy-blaetter `hkCalc()`, `costs()`, `costWin()`, `hkDraw()`; handy-card nur Hooks (`S.costs`, Aktion `costs`). Dafür 2 Kommentarzeilen entfernt → 127.869 B.
- Neuer Helfer **`binary_sensor.hwr_wasser_lauft`** (Schwellenwert > 0 auf Wasserdurchfluss).
- Automationen: **„Wasser läuft lange – Push“** (45 Min. am Stück, time-sensitive) und **„Gas heute ungewöhnlich hoch – Push“** (21:37, heute > 1,8 × gestern, gestern ≥ 1,5 m³, heute > 3 m³). Pool wird mit Gartenwasser gefüllt → keine Ausnahme nötig.
- Datenfix: `sensor.hwr_wasser_wasserverbrauch_jahr` per `utility_meter.calibrate` von 50,25 auf 0,37 m³ (hatte den ganzen Zählerstand gezählt) → `hwr_wasser_kosten_jahr` jetzt 2,82 € statt 382,91 €.
- Offen: doppelte Gas-Kosten-Sensoren `sensor.gaskosten_*` (utility_meter) neben `hwr_gas_kosten_*` (Templates, werden genutzt) – bei Gelegenheit aufräumen. Vorjahresvergleich erst ab Dez. 2027.
- Repo-Abgleich: Server hatte neuere Stände von handy-blaetter (v1.14.1 light_names) und handy-schoner-extras (Foreca-Beschriftung) als das Repo → beide vom Server übernommen.
- Rückweg: Kachel aus `order`/`wide_columns` nehmen bzw. `costs:` löschen (ohne Config erscheint nichts).
- **Nachtrag (v1.15.1 / v0.78):** Der Blitz-Knopf oben in der Kopfzeile zeigt bei vorhandener `costs:`-Config die Haus-Kosten gesamt („Kosten heute“) und öffnet das Fenster „Haus-Kosten“. Das bisherige Strom-Fenster „Haus heute“ ist dort über „Strom-Details: Sonne, Ersparnis, Waschtipp ›“ in der Strom-Kachel erreichbar. Ohne `costs:` bleibt alles wie vorher.
- **Nachtrag:** Kachel `costs` wieder aus `order`/`wide_columns` beider Dashboards entfernt (auf Wunsch) – Haus-Kosten nur noch über den Blitz-Knopf. `costs:`-Config bleibt (wird vom Blitz-Knopf gebraucht). Zurück: `'costs'` wieder in `order` (und beim iPad in `wide_columns[2]` hinter `energy`) eintragen.
- **Rückbau 11.12. ~11:00:** Nach v1.15.1/v0.78 (Blitz-Knopf → Haus-Kosten) zeigten iPhone, iPad und Tablet SZ nur noch „Konfigurationsfehler“ ohne Details. Im Test (Chromium, auch als data:-Modul) nicht nachstellbar. Beide Dateien per Gegen-Edits exakt auf v1.15.0 / v0.77 zurückgesetzt (Hashes b4814e5d… / 0abeac32…). Ursache noch offen.
- **Zweiter Versuch (v1.15.2 / v0.78):** Blitz-Knopf → „Kosten heute“ + Fenster Haus-Kosten, jetzt abgesichert: Berechnung in try/catch, bei Fehler bleibt „Strom heute“ + altes Fenster; Fehler einmal pro Seite per `system_log.write` (Logger `handy_card.kosten`) ins HA-Log. Zuerst nur iPhone neu geladen.
- **Zweiter Rückbau ~11:10:** Auch v1.15.2/v0.78 (mit try/catch + Log) → iPhone „Konfigurationsfehler“, aber **nichts im Log** → Fehler entsteht nicht in hkCalc; vermutlich wirft der hass-Setter woanders (HA fängt das ab und zeigt Fehlerkarte ohne Details) oder das neue Modul lädt nicht. Wieder exakt v1.15.0 / v0.77. Nebenbefund: heatDraw wirft bei Resize, wenn `_hp` nie gesetzt wurde (Tablet SZ, 10:55).
- **Ursache gefunden + Lösung (handy-blaetter v1.15.4, handy-card bleibt v0.77):**
  - Tests: Karte nur Kommentar/Polster geändert → läuft; Blätter v1.15.2 allein → läuft; Weiche in den Blättern (v1.15.3, Karte unverändert) → Fehler. Die Vermutung „Base64 endet auf ein einzelnes =“ passte zwar auf alle Fehlversuche, war aber **falsch** (gepolsterte v1.15.3 brach ebenso).
  - Diagnose-Modul `www/handy-diag.js` (eigene Ressource, schreibt Fehler aus hass/render/setConfig der Karte und gefundene Fehlerkarten per `system_log.write`, Logger `handy_card.diag`) lieferte den Stack vom iPhone: `render → heatDraw → map` (Blätter Zeile 93).
  - **Ursache:** Kosten-Fenster (`costWin`/`hkDraw`) benutzte dasselbe Feld `this._ho` wie das Heizungs-Fenster. Die Karte ruft bei jedem Neuzeichnen `if (this._ho) this.heatDraw()` → bei offenem Kosten-Fenster lief heatDraw ohne `_hp` → TypeError im hass-Setter → HA zeigt „Konfigurationsfehler“. (Mit der alten Kachel latent genauso vorhanden; derselbe Fehler wie auf dem Android-Wandtablet.)
  - **Fix v1.15.4:** Kosten-Fenster eigenes Feld `this._hko`; `heatDraw` setzt `this._hp = this._hp || {}`; Blätter-`report()` leitet weiter: mit `costs:` → `hkOpen()` (Haus-Kosten), sonst `reportWin()` (altes „Haus heute“); Link „Strom-Details“ im Kosten-Fenster → `reportWin()`. Handy-Karte unverändert (kein Eingriff in die onClick-Weiche nötig).
  - Lehre: Fenster-Felder in den Blättern nie teilen (`_ho` Heizung/Rollläden/Licht, `_hko` Kosten, `_ro` Haus heute). Im Test immer auch „Fenster offen + Neuzeichnen“ prüfen.
  - iPhone 11.12. „Kein Fehler, läuft“; danach iPad mini und Tablet SZ neu geladen. iPad/Tablet SZ ohne Fehler → Diagnose-Ressource f24fda5b… gelöscht (Datei aus dem Repo entfernt, Code bei Bedarf in der Git-Historie, Commit f49d4fc).

## 11.12.2026 – Gas-Kosten-Sensoren aufgeräumt
- Befund: `sensor.gaskosten_tag/monat/jahr` (utility_meter auf `sensor.gas_7945801070_gasverbrauch_insgesamt_cost` aus dem Energie-Dashboard) sind **keine Doppel**, sondern die Quelle der Vorlagen `sensor.hwr_gas_kosten_*` (runden auf 2 Stellen, HWR-Gerät; genutzt von Haus-Kosten-Fenster und Gas-Push-Automation). Wasser hat keine Zwischenstufe (`hwr_wasser_kosten_*` sind direkt utility_meter).
- Gemacht: die drei `sensor.gaskosten_*` **ausgeblendet** und Anzeige auf 2 Nachkommastellen; nichts gelöscht/umbenannt. hwr_gas_kosten_* liefern weiter (3,06 / 4,04 / 4,04 €).
- Nicht gemacht (bewusst): Gas wie Wasser ohne Zwischenstufe umbauen – hätte Umbenennen/Löschen und Neustart der Gas-Kosten-Historie (seit 9.12.) bedeutet.
- Rückweg: Entitäten wieder einblenden (Einstellungen → Entitäten → Sichtbar).

## 11.12.2026 – Wanddisplays: Prüfung auf weiße Bildschirme (48 h)
- Ausgewertet: `sensor.browser_mod_*_browser_path` der vier Wanddisplays, 09.12. ~11:45 bis 11.12. ~11:00 (WZ erst ab 09.12. 18:11, neue ID cea2e52e_0038b34f).
- **Seit 09.12. abends kein Einzelausfall und kein weißes Display mehr.** Alle vier stehen auf ihrer Raumseite.
- 09.12. 11:45–18:30: lange Einzelausfälle bzw. falsche Seite (Küche 15/12 Min., Eingang 11/14 Min., KZ 11 Min., WZ 23 Min.) – fällt in die Umbauzeit der Displays und die WLAN-Störung am Abend.
- Gemeinsame Aussetzer aller vier in derselben Sekunde (= HA-seitig, Neustart/Neuladen): 10.12. 05:50, 10:10, 18:35; 11.12. 06:43 – je ~1–1,5 Min., danach von selbst zurück. Einzeln nur Küche 10.12. 06:57 (39 s).
- 30-Min-Neuladen der Shelly-App (:03/:33, Eingang :15/:45): regelmäßig, jeweils < 30 s, kein Hänger.
- Keine Frontend-Fehler von den Shelly-Displays im system_log (der Android-heatDraw-Fehler kam von der Handy-Karte, behoben in handy-blaetter v1.15.4).
- Grenze der Prüfung: „verbunden“ heißt nicht sicher „Bild ok“. Bei einem weiß gesehenen Display Uhrzeit notieren und mit :03/:33 bzw. :15/:45 abgleichen.

## 11.12.2026 – Fehlalarm „Wasser läuft seit 47 Min.“ behoben (mit OK)
- Anlass: Kosten-Fenster und Push (12:14) meldeten Dauerlauf, obwohl seit 11:30:19 Durchfluss 0 war (11:29 kurz ~10 l).
- Ursache (mein Einrichtungsfehler): Schwellenwert-Helfer `binary_sensor.hwr_wasser_lauft` mit Obergrenze **0** und Hysterese 0. Schaltet ein bei > 0, aber erst wieder aus bei < 0 – genau 0 ändert nichts → blieb nach jedem Wasserlauf an.
- Fix: Obergrenze **0,5 l/h** (Zähler meldet ganze l/h: ≥ 1 = läuft, 0 = steht). Helfer sofort „off“ (12:18:56).
- Automation „Wasser läuft lange – Push“ abgesichert: Bedingung Durchfluss > 0,5 l/h im Moment des Sendens (Gegenprüfung, falls der Helfer je wieder hängt); Text jetzt „Wasser läuft seit 45 Min. durchgehend · gerade X l/h. Leck oder Hahn offen?“. Hash e7a11da7… → 928e96cc….
- Echtes Leck/offener Hahn wird weiter gemeldet (Durchfluss bleibt dann durchgehend > 0).

## 12.12.2026 – Gas-Warnung gegen Fehlalarme abgesichert (mit OK)
- Prüfung: Push „Gas heute ungewöhnlich hoch“ verglich mit **gestern** (> 1,8 × gestern, gestern ≥ 1,5 m³). Am 11.12. 21:37 wäre fast ein Fehlalarm gekommen (heute ~5,5 m³ gegen Teil-Messtag 10.12. = 1,39 m³ – nur 0,11 m³ unter der Mindestmenge). Grundsätzlich schwankt Heizgas von Tag zu Tag um das Doppelte (Wetter) → Einzeltag-Vergleich zu wackelig. Bisher kein Fehlalarm gesendet (last_triggered leer).
- Neu: Statistik-Helfer **`sensor.hwr_gas_verbrauch_7_tage`** (entry 01M9MX34C7JK3AKNSR4FQSZVBE, Bereich HWR): `change` des Gaszählers über 7×24 h (sampling_size 6000, ~3.500 Werte/Woche). Tagesschnitt = Wert / (7 × `age_coverage_ratio`). Start 12.12.: 9,66 m³ über 1,9 Tage ≈ 5,1 m³/Tag.
- Automation neu: Push nur, wenn heute > 3 m³ **und** > 1,6 × Tagesschnitt 7 Tage **und** `age_coverage_ratio` ≥ 0,72 (≈ 5 Tage Daten, also frühestens ~15.12.). Text nennt heute und „sonst ca. X m³ am Tag (Schnitt 7 Tage)“. Hash 1209707b… → 0f4d7adb…. (Template-Bedingung bewusst: Verhältnis aus zwei Werten + Attribut, nativ nicht abbildbar.)
- Kosten-Fenster: **handy-blaetter v1.15.5** (Hash 0884e25f…, 77.301 B): Gas- und Strom-Warnung erst ab 3 vollen Vergleichstagen (`x.avgN`). Test: mit 1 Vergleichstag zeigte v1.15.4 „Gas heute deutlich höher“, v1.15.5 nicht. Karte bleibt v0.77.
- iPhone „Kein Fehler, läuft“; danach iPad mini und Tablet SZ neu geladen.
- Rückweg: Automation-Bedingung zurück auf den alten Vergleich, Helfer löschen; Blätter-Edits umkehren (Git-Historie).

## 14.12.2026 – iPad mini nach HA-Neustart auf „Übersicht“: Start-Dashboard am Gerät gesetzt
- HA-Neustart 07:48–07:49. Tablet SZ nach ~1,5 Min. wieder auf Tablets, iPad mini zeigte „Übersicht“ und war bei Browser Mod bis 07:54 `unavailable` (13.12. nach Neustart 15:28 sogar 12 Min.). Browser-ID war noch da (nicht wie am 10.12. verloren).
- Ursache: Die App lädt nach dem Neustart neu und öffnet ohne Vorgabe das Standard-Dashboard; die Rückhol-Automationen („Tablet iPad mini – Nach Neustart auf Tablets“, „Tablets – Seite nach HA-Neustart neu laden“) laufen über Browser Mod und greifen erst, wenn sich das iPad dort wieder anmeldet.
- Lösung (Dennis am iPad): Profil → Dashboard (Standard für dieses Gerät) = **Tablets**. Gilt nur für das iPad (gleicher Benutzer wie iPhone, daher kein Benutzer-/System-Standard). Die App öffnet nun auch ohne Browser Mod direkt dashboard-haus. 07:54 wieder verbunden auf /dashboard-haus/start.
- Falls die Einstellung je verloren geht (localStorage), am iPad wieder setzen.
- **iPhone geprüft (10.–14.12., Browser-Pfad):** nie auf „Übersicht“ (/home, /lovelace) gelandet. Beim Öffnen der App kurz „/“ → sofort /dashboard-handy/start (Start-Dashboard am iPhone ist schon dashboard-handy). Nach den HA-Neustarts 13.12. 15:28 und 14.12. 07:49 blieb die App auf der Einstellungsseite, auf der Dennis gerade war (/config/repairs bzw. /config/dashboard) – so gewollt (Ausnahme in „iPhone Dennis – Nach Neuverbinden auf iPhone-Dashboard“). Alle 5 letzten Läufe dieser Automation endeten an der Bedingung = nichts zu korrigieren. Keine Änderung nötig.

## 14.12.2026 – Küchen-Display: Schoner ohne Vorschau, mit Innentemperatur (wand-card v2.28, mit OK)
- Wunsch: Die 5-Tage-Vorschau unten im Bildschirmschoner soll weg, die Innentemperatur soll rein.
- Drei Entwürfe gezeigt (`vorschau/wand-kueche-innen-entwuerfe.png`). Dennis hat **A · Schlicht** gewählt (`vorschau/wand-kueche-innentemperatur-v228.png`): feine Linie, darunter „Drinnen 24,6°“ groß und dünn. Rechts die Luftfeuchte mit Bewertung (trocken < 35 %, gut, feucht > 65 %).
- wand-card v2.28 (Ressource `4c527eff…`, Hash `0266ae18…`, 53.853 B) hat zwei neue Kartenoptionen:
  - `ss_forecast: false` blendet die Vorschau aus.
  - `ss_indoor: true` zeigt die Innentemperatur (`climate.current_temperature` des Displays) und die Luftfeuchte (`humidity`).
  - Sind Vorschau und Innentemperatur beide an, steht die Innentemperatur nur als eine Zeile über der Vorschau.
- Gesetzt nur bei der Karte `dashboard-wand`/kueche. Wohnzimmer, Kinderzimmer und Eingang sind unverändert (Optionen nicht gesetzt).
- Das Küchen-Display wurde per browser_mod neu geladen. Die anderen Displays laden v2.28 beim nächsten Neuladen; für sie ändert sich nichts.

## 14.12.2026 – Küchen-Display: Ansicht ohne Kopf, Leuchten über den ganzen Bildschirm (wand-card v2.29, mit OK)
- Wunsch: Oben alles weg (Raumtemperatur, „Küche“, Außen/Luftfeuchte), die Leuchten sollen den ganzen Bildschirm füllen.
- wand-card v2.29 (Ressource `4c527eff…`, Hash `1b86edb1…`, 54.164 B), neue Kartenoption `header: false`:
  - Kein Kopf, Leuchten-Raster über die volle Höhe (Klasse `nh`: gleich hohe Reihen, nichts läuft über den Rand).
  - Statuszeile 14 px; Namen bleiben 16 px, damit „Wandlampen Terrasse“ ganz passt.
  - `climate`/`humidity` bleiben in der Konfiguration, weil der Schoner („Drinnen …“) sie weiter braucht.
- Gesetzt nur bei `dashboard-wand`/kueche (Dashboard-Hash `216a29a2…`), Küchen-Display neu geladen. Vorschau: `vorschau/wand-kueche-ohne-kopf-v229.png`.
- Rückweg: `header` bei der Küchen-Karte entfernen.

## 14.12.2026 – Wand-Karte v2.29.1: untere Reihe abgeschnitten behoben, Wohnzimmer + Kinderzimmer auch ohne Kopf (mit OK)
- Dennis' Foto der Küche (v2.29): Bei der unteren Reihe fehlten Statuszeile und Rand. Ursache: HA gibt der Karte im Panel auf dem Display ~30 px mehr Höhe als den Bildschirm (459 px, WebView Chrome 119). Mit Kopf fiel das nicht auf, weil das Raster auf `max-height:300px` begrenzt war.
- Fix `fitH()`: Ohne Kopf setzt die Karte ihre Höhe auf `innerHeight − Abstand oben` (auch bei Resize und nach 800 ms). Im Test (Wrapper +28 px, 10 px oben) nachgestellt: vorher abgeschnitten, nachher passt es (`vorschau/wand-kueche-abgeschnitten-fix-v2291.png`).
- Bei ungerader Kachelzahl geht die letzte Kachel über die volle Breite (Kinderzimmer: Dartscheibe).
- Ressource `4c527eff…` Hash `56547334…` (54.862 B).
- `header: false` jetzt auch bei Wohnzimmer und Kinderzimmer (Dashboard-Hash `52c22665…`). Eingang hat ohnehin keinen Kopf (Kamera). Alle drei Displays neu geladen. Schoner von WZ/KZ unverändert (Vorschau an, keine Innentemperatur).
- Vorschau: `vorschau/wand-wz-kz-ohne-kopf-v2291.png`.

## 14.12.2026 – Schoner auf allen Wand-Displays: ohne Vorschau, mit Innentemperatur (wand-card v2.29.2, mit OK)
- Wie in der Küche jetzt auch bei Wohnzimmer, Kinderzimmer und Eingang: `ss_forecast: false`, `ss_indoor: true` (Dashboard-Hash `9b8fa1fd…`).
- Eingang hat absichtlich kein `climate` (sonst Kopf über der Kamera, `edge` fällt weg). Neu in v2.29.2: `ss_climate` = Raumfühler nur für den Schoner, wird auch beobachtet (Neuzeichnen). Eingang: `ss_climate: climate.shellywalldisplay_000822e3235e`, `humidity: sensor.shellywalldisplay_000822e3235e_humidity` (im Hauptbild ohne Wirkung, weil ohne climate kein Kopf).
- Quellen: WZ climate …196d2a + bthome_sensor_86a9_luftfeuchtigkeit, KZ climate …f97f83 + shelly_blu_h_t_7675_humidity, Küche …de33c9 + eigener humidity-Sensor.
- Ressource `4c527eff…` Hash `57c88acf…` (54.981 B). WZ, KZ, Eingang neu geladen.
- Vorschau: `vorschau/wand-schoner-wz-kz-innen-v2292.png`, `vorschau/wand-schoner-eingang-innen-v2292.png`.

## 14.12.2026 – Schoner mit Farbakzenten auf allen Wand-Displays (wand-card v2.30, mit OK)
- Drei ganz andere, bunte Schoner-Entwürfe (Farbhimmel, Kalt|Warm, Ringe; `vorschau/wand-schoner-3-entwuerfe-abgelehnt.png`) waren Dennis „zu viel“. Er will das bewegte Wetter im Hintergrund behalten.
- Gewählt: **X · Farbakzente** (`vorschau/wand-schoner-farbakzente-v230.png`). Nur Schriftfarben, keine Flächen:
  - Linie über „Drinnen“ als Verlauf Eisblau → Orange.
  - Innentemperatur warm-orange (#ffd2a6), Luftfeuchte türkis (#9fe8ff), Außentemperatur leicht eisblau (#cfe6ff).
- Gilt für alle vier Displays (eine Karte). Ressource `4c527eff…` Hash `dbe34a54…` (55.299 B). Alle vier neu geladen.

## 14.12.2026 – Schoner: Außentemperatur und Windrose näher an die Linie (wand-card v2.30.1, mit OK)
- Wunsch: Außentemperatur und Windrose sollen mit demselben Abstand über der Linie stehen wie „Drinnen“ darunter (~15 px).
- `.now` mit `bottom:137px` statt `top:170px`, damit „Bewölkt · Frost“ bei 322 px endet und die Linie bei 336 px liegt. Rose `.ro` 148→184 px, `.rl` 248→284 px.
- Gilt nur, wenn die Innentemperatur-Zeile in voller Größe da ist und keine Wetterwarnung (`.wn`) angezeigt wird, per `:has()` (WebView Chrome 119 kann das). Bei einer Warnung bleibt alles an der alten Stelle.
- Ressource `4c527eff…` Hash `a94310bd…` (55.491 B), alle vier Displays neu geladen. Vorschau: `vorschau/wand-schoner-abstand-v2301.png`.
- **Nachtrag 16:39:** Das Küchen-Display stand nach dem gemeinsamen Neuladen auf `/dashboard-wand/wohnzimmer` und zeigte die HA-Kopfleiste (Kiosk-Modus nicht aktiv) mit „Konfigurationsfehler“. Das spricht für ein unvollständig geladenes Frontend, nicht für einen Kartenfehler: Der Server-Hash war identisch mit der getesteten Version, und die anderen drei Displays waren normal. Behoben mit `browser_mod.navigate` auf `/dashboard-wand/kueche` und `refresh`. Dennis: „Küche läuft wieder, die anderen sehen normal aus.“ Falls das häufiger auftritt, Displays nacheinander statt gleichzeitig neu laden.

### 14.12.2026 – Tablets (dashboard-haus) auf Konfigurationsfehler geprüft
- iPad mini und Tablet Schlafzimmer stehen beide auf `/dashboard-haus/start`.
- Kartentypen (raum-card ×17, handy-floor ×3, handy-card, wetterstation-garten-card) sind alle als Ressource geladen; keine Frontend-Fehler im Systemprotokoll.
- Repo an Server angeglichen: `www/wetterstation-garten-card.js` auf Server-Stand v1.5.0 (Repo hatte noch v1.4.0), `www/raum-leuchten.js` nur Leerzeile am Ende.
- Von 413 Entitäten fehlen nur die vom Nutzer deaktivierten: Dreame/Mova „Robi“ (Winterpause) und Shelly „Steckdose-Poolroboter“ (Eintrag seit 10.12. deaktiviert). Mähroboter-Ansicht zeigt dazu „Nicht verbunden“ – gewollt, kein Fehler.
- 19:26 Uhr: Küchendisplay „Webseite nicht verfügbar – net::ERR_ADDRESS_UNREACHABLE“ (kurzer WLAN-Abriss, WebView lädt nicht selbst nach; Shelly-Werte ab 19:32 wieder da). Mit OK über `button.shellywalldisplay_000822de33c9_reboot` neu gestartet. Danach landete es auf `/dashboard-handy/start` (Standard-Dashboard des Benutzers Dennis) → per `browser_mod.navigate` zurück auf `/dashboard-wand/kueche`. Offen: Standard-Dashboard je Browser festlegen, damit es nach Neustarts selbst richtig landet.
- Ursache für den Sprung aufs iPhone-Dashboard: browser_mod hat global `defaultPanel: dashboard-handy`. Mit OK jetzt je Wanddisplay eigenes `defaultPanel` (über `browser_mod/register`, übrige Browser-Daten unverändert): Küche `dashboard-wand/kueche`, Wohnzimmer `dashboard-wand/wohnzimmer`, Kinderzimmer `dashboard-wand/kinderzimmer`, Eingang `dashboard-wand/eingang`. iPhone, iPad mini und Tablet SZ unverändert. Displays nacheinander neu geladen; Küche-Test „/“ bleibt in der Küche. Eingang-Ansicht hat keine Lichter (wie vorgesehen).
- Firmware-Check Wanddisplays (14.12.): alle 8 Shelly Wall Displays auf 2.8.6 = neueste (Stable 2.8.6, Beta keine). Modell SAWD-0A1XX10EU1 = laut Shelly-Changelog „legacy“ (Android 7) → kein App Store, keine Fremd-Apps (Fully Kiosk/HA-App nicht möglich). Changelog nennt keine Änderung am 30-min-Neuladen der HA-Seite. Einzige HA-Option am Gerät: WebView-Cache leeren (Einstellungen → Home Assistant). Stand: 30-min-Neuladen bleibt, wand-card fängt es ab.

### 14.12.2026 abends – Speicher voll (OOM), Matter-Ausfall, Wanddisplays
- Ab ca. 19:45 Frigate aus, ab 20:11 Küche/Eingang-Display hängen, 20:14 und 20:18 alle Matter-Geräte weg (bis 572 Entitäten `unavailable`). Ursache **nicht WLAN**, sondern Arbeitsspeicher voll: Kernel-OOM-Killer beendet laufend Prozesse (Matter Server Exit 137 in Schleife, Frigate und Music Assistant „error“). Größter Verbraucher: `ffmpeg` im HA-Core-Container (oom_score_adj −300, ~1,3 GB RAM + ~2,1 GB Swap, Swap voll), daneben HA-Core selbst ~1,4 GB.
- Mit OK 20:22 HA Core neu gestartet → RAM 77 % → 43 %, Matter Server läuft, Matter-Geräte zurück. Frigate und Music Assistant noch „error“ (bewusst nicht neu gestartet, bis die ffmpeg-Quelle klar ist).
- **Offen:** herausfinden, welche Kamera/welcher Stream das ffmpeg im Core gestartet hat (Kandidaten: generic camera `ccab4aaf_frigate`, Stream/HLS der Klingel/G410, WebRTC-Fallback), danach Frigate/Music Assistant wieder starten. RAM beobachten.
- Displays nach HA-Neustart auf Fehlerseite (`ERR_CONNECTION_REFUSED`) → mit OK Küche, KZ, Eingang per Shelly-Reboot-Button neu gestartet. Nach dem Kaltstart landeten sie trotz browser_mod-`defaultPanel` auf `/dashboard-handy/start` (per-Browser-Startseite greift beim Kaltstart nicht zuverlässig).
- Mit OK drei Automationen nach dem Muster der KZ-Automation (seit 10.12.) angelegt: „Wand Küche - immer auf Küchen-Ansicht“, „Wand Wohnzimmer - immer auf Wohnzimmer-Ansicht“, „Wand Eingang - immer auf Eingang-Ansicht“ – steht das Display 5 s nicht auf `/dashboard-wand/…` (Einstellungsseiten ausgenommen) → `browser_mod.navigate` zurück. Alle vier an.
- Mit OK (Dennis: „brauche keinen Ton auf den Displays, mir reicht das Bild“): **handy-card v0.78** (Hash 3abc96d7…, 127.896 B) – Livebild `live_cam` fordert per `media: video` nur noch Bild an (überschreibbar mit `live_cam.media`). Damit startet HAs go2rtc kein ffmpeg mehr für die Ton-Umwandlung der Klingel (`ffmpeg:rtsp://…113:8554/ch1`, Hauptverdacht für das Speicherleck). iPad mini, Tablet SZ, iPhone nacheinander neu geladen.
- Eingang ohne Bild: Eingang-Kamera und alle Klingel-Popups laufen über `camera.ccab4aaf_frigate` → Frigate war seit ~19:45 aus (OOM-Opfer). Mit OK Frigate und Music Assistant wieder gestartet.
- `sensor.system_monitor_swap_auslastung` eingeschaltet (Swap beobachten). Morgen früh RAM/Swap prüfen.
- Offen (Dennis: „später“): Kamerabild im Küchen-Wanddisplay. Vorschau `vorschau/wand-kueche-kamera-vorschau.png` – Kamera `camera.ccab4aaf_frigate` (live, cover, left top, ohne Namen) oben volle Breite, Lampen 2×2 darunter. Braucht wand-card v2.30.2: `.g.nh .l:last-child:nth-child(odd)` → `.g.nh:not(:has(>.cam)) .l:last-child:nth-child(odd),.g.nh:has(>.cam) .l:last-child:nth-child(even)` (sonst letzte Lampe über volle Breite mit Lücke). Entwurf im Scratchpad, nicht eingespielt.

## 14.12. – Bad-Wanddisplay: Spiegel + Musik (wand-card v2.31.0)
- **wand-card v2.31.0** (Ressource `4c527eff…`, Hash `075e8ad2…`, 59.395 B, vorher v2.30.1 `a94310bd…`), mit OK eingespielt:
  - Neue Option `media: {entity, name, step}`: Musik-Kachel mit Cover (`entity_picture`), Titel/Interpret, Zurück/Play-Pause/Weiter, Lautstärke −/+ (Schritt `step`, Standard 0,05, über `volume_set`). Langes Drücken öffnet die More-Info des Players.
  - Neue Option `stack: true`: Kacheln untereinander (eine Spalte); die Musik-Kachel zeigt dann das Cover links (42 % Breite) und die Steuerung rechts. Ohne `aspect-ratio` (Android-7-WebView).
  - Die anderen Displays sind unverändert und wurden nacheinander neu geladen.
- **Dashboard `dashboard-wand`:** neue Ansicht `badezimmer` (views[4], panel, mdi:shower-head), Hash `a4adf250…`.
  - Klima `climate.shellywalldisplay_000822acf8f5`, Feuchte `sensor.shelly_blu_h_t_1eca_humidity`, Wetter/Schoner/Klingel wie Küche, `header: false`, `stack: true`.
  - Spiegel `light.badezimmer_aqara_taster_badezimmer` (mirror), Musik `media_player.bad_bad` (HomePod mini Bad, Apple-TV-Integration).
  - Radiosender gehen nicht: In Music Assistant gibt es keinen Player für das Bad.
- Bad-Display (Shelly 000822acf8f5) ist angemeldet: browser_mod `browser_mod_d37907d2_e200d2dd`, Gerät `138be353…` heißt jetzt „Wanddisplay Bad“ (Bereich Badezimmer). Die erste Anzeige war Wohnzimmer: Der Browser hatte noch das alte Dashboard ohne Bad-Ansicht im Speicher und fiel auf die erste Ansicht zurück. Nach `browser_mod.refresh` richtig, von Dennis bestätigt.
- Mit OK: defaultPanel `dashboard-wand/badezimmer` (browser_mod/register, per Diagnose geprüft), Automation `automation.wand_bad_immer_auf_bad_ansicht` (gleiches Muster wie Küche, an).
- Musik-Kachel am echten HomePod von Dennis am 14.12. getestet: funktioniert.
- Vorschau: `vorschau/wand-bad-vorschau.png`.
- **Radiosender Bad (14.12., Prüfung):** Music Assistant hat den HomePod Bad in 30 Tagen Protokoll nie gefunden: kein Eintrag „Bad“, kein AirPlay-Player, keine Bridge. Die anderen vier HomePods und der Sonos werden bei jedem MA-Start registriert. In HA ist er über Apple TV eingebunden (`media_player.bad_bad`, MAC 1E:0D:1B:EB:7D:D7, Software 27.2.1, kann play_media).
  - Möglich: In MA unter Einstellungen → Player ausgeblendet/deaktiviert, oder AirPlay-Zugriff am HomePod in der Home-App eingeschränkt. Von hier aus nicht einsehbar.
  - Wege: (a) Dennis schaut in der MA-Oberfläche nach; (b) Sender direkt über die Apple-TV-Integration abspielen (`media_player.play_media` mit Stream-URL) – erst testen.
- **Test 14.12. abends:**
  - rbb24 Inforadio direkt über die Apple-TV-Integration (`media_player.play_media` auf `media_player.bad_bad`, URL `https://dispatcher.rndfnk.com/rbb/inforadio/live/mp3/mid`, Typ music) läuft im Bad, von Dennis bestätigt.
  - Der Dienstaufruf kehrt nicht zurück (Timeout): HA streamt per AirPlay, solange der Sender läuft.
  - Last nach 3 min: RAM 61,5 % (vorher ~60 %), CPU 11 % (vorher ~10 %), Swap 18,8 % (unverändert). Langzeitwirkung bei der Morgenprüfung ansehen.
  - Klingelbild: Test per `browser_mod.popup` (picture-entity `camera.ccab4aaf_frigate`) auf dem Bad-Display, Bild kommt an (Dennis). Das echte Klingel-Overlay ist noch nicht durch Klingeln getestet.
- **Kamerabild Küche (14.12. abends):** Dennis wollte es erst einschalten, hat dann die Freigabe abgelehnt: „Lass so wie es ist.“ Küche bleibt ohne Kamera, wand-card bleibt v2.31.0 (`075e8ad2…`).
  - Entwurf v2.31.1 nur im Scratchpad: Kachelbreite per JS-Klasse `sp` statt `:has()` (Android-7-WebView), Hash `d518f46e…`, nicht eingespielt.
  - Vorschlag bei Bedarf: Kamera in der Küche mit `interval: 500` (statt Standard 150) wegen RAM.

## 14.12. – Küchen-Wanddisplay: zweite Seite mit Rollläden (wand-card v2.32.0)
- **wand-card v2.32.0** (Ressource `4c527eff…`, Hash `6af38444…`, 65.616 B, vorher v2.31.0 `075e8ad2…`), mit OK eingespielt.
  - Neue Option `covers: [{entity, name, kind}]`: Wischen nach links/rechts wechselt zwischen Seite 1 (Lichter usw.) und Seite 2 (Rollläden untereinander). Zwei Punkte unten zeigen die Seite.
  - Rollladen-Kachel: Bild mit Behang je Position (Himmel hell/dunkel nach `sun.sun`); `kind`: `double` (Doppeltür), `door`, `window`, `small` (kleines Fenster). Knöpfe Auf/Stopp/Zu, „Halb“ = 50 %, „Schlitze“ = 20 %. Fährt der Rollladen: Stopp orange, „fährt hoch/runter …“. Langes Drücken öffnet die More-Info.
  - Startet der Bildschirmschoner, springt die Karte auf Seite 1 zurück. Ein Wischen löst keinen Tipp aus (500 ms Sperre).
  - Kachelbreite ohne `:has()`: Bei ungerader Kachelzahl bekommt die letzte die Klasse `sp` (volle Breite), die Kamera zählt nicht mit (Android-7-WebView).
- **Dashboard `dashboard-wand`:** Küche (views[1]) hat `covers`: Terrassentür `cover.shellyplus2pm_e86beae5aaa4_grosser_rollladen` (double), Küche Fenster `cover.shellyplus2pm_a0a3b3ba2688_kleiner_rollladen` (small). Hash `c6b1d687…`.
- Alle fünf Wanddisplays nacheinander neu geladen. Vorschau: `vorschau/wand-kueche-rollladen-vorschau.png`.
- Getestet von Dennis am 14.12. um 21:18: Wischen zur Rollladen-Seite klappt, Terrassentür über ▼ heruntergefahren (Anzeige „fährt runter …“, Stopp orange), danach zu 0 %.
- **wand-card v2.32.1** (Hash `38912561…`, 66.715 B), mit OK eingespielt. Dennis fand das Wischen hakelig, deshalb:
  - Der Inhalt folgt dem Finger (60 % des Wegs, wird blasser). Schon 35 px wechseln die Seite (vorher 50 px), wenn die Bewegung waagerecht genug ist (|dx| > 1,2·|dy|, vorher 1,5).
  - Ein kurzer Wisch federt zurück (0,18 s), die neue Seite gleitet 70 px herein.
  - `touch-action:none` nur bei Karten mit `covers` (Klasse `sw`). `touchcancel` zählt als Ende der Geste.
  - Ab 10 px Bewegung lösen weder Tipp noch langes Drücken etwas aus.
  - Getestet mit Playwright, Maus und Touch: 25 px kein Wechsel, 40 px Wechsel, beim Wischen kein Schaltbefehl, ein normaler Tipp schaltet weiter.
- Alle fünf Displays nacheinander neu geladen. Dennis am Küchen-Display: „Wischen geht jetzt besser“.

## 15.12. früh – Küchen-Display fällt immer wieder aus
- **Aussetzer (Gerät komplett nicht erreichbar, alle Shelly- und browser_mod-Entitäten):**
  - 7 Tage: Küche 20× / 99 min; zum Vergleich Wohnzimmer 13× / 27 min, Eingang 10× / 22 min, Kinderzimmer 9× / 3 min, Bad 8× / 1 min.
  - Letzte Nacht: 00:42 (4 min), 01:59 (14), 05:49 (17), 06:35 (7), ab 07:01 wieder weg (um 07:09 noch weg).
  - Schon am 13.12. vorhanden, also nicht durch die Kartenänderungen vom 14.12.
- **Foto Dennis 07:06:** Das Display läuft (Schoner mit Uhr), die HA-Seite zeigt „Verbindung getrennt. Wird erneut verbunden …“. Das Gerät ist also nicht abgestürzt, die Netzverbindung zu HA hängt.
- **FRITZ!Box:** Das Küchen-Display ist die ganze Zeit angemeldet, über `fritz.repeater`, IP 192.168.178.126 (kein zweites Gerät mit dieser IP), Signal −52 dBm (gut). Kinderzimmer und Eingang hängen auch am Repeater, Wohnzimmer und Bad an der FRITZ!Box.
- **Mit OK eingeschaltet:** `sensor.shellywalldisplay_000822de33c9_rssi`, `sensor.shellywalldisplay_000822de33c9_uptime`, `sensor.kuche_thermostat_signalstarke` (FRITZ). Dadurch hat sich die FRITZ-Integration neu geladen, die Tracker waren kurz unavailable. RSSI und Laufzeit liefern erst Werte, wenn das Display wieder antwortet.
- Swap 07:05: 45,8 % (abends 18,8 %).
- 07:12: Dennis hat die Küche neu gestartet, sie läuft wieder (climate heat, Pfad /dashboard-wand/kueche, weiter über den Repeater, FRITZ-Signal −54 dBm). Shelly-RSSI und -Laufzeit melden noch nichts (beim Einschalten war das Gerät offline). Bei der Morgenprüfung nachsehen, sonst die Shelly-Einbindung der Küche neu laden.

## 15.12. Morgen-Check Speicher (geplante Prüfung)
- RAM über Nacht gleichbleibend: 61–62 % (20–04 Uhr), danach 59 %. Kein stetiges Wachstum.
- Swap: 20 % bis ca. 04 Uhr, dann in der Stunde 04–05 Uhr auf 44 % gesprungen, jetzt 47 %. Gleichzeitig ging der RAM um ca. 3 Punkte zurück, es wurde also einmalig ausgelagert. Das ist kein schleichendes Leck. Das Badradio war da schon aus.
- Keine OOM-Meldungen im Host-Log (11 h).
- Matter Server, Frigate und Music Assistant laufen (started). Frigate nutzt 9,8 % RAM, MA 5,8 %.
- Bewertung: Speicher ist stabil. Swap um 04 Uhr weiter beobachten (wiederholt sich das nachts?).

## 15.12. Küchen-Display: neue Sensoren liefern Werte
- Shelly-RSSI −55 dBm, FRITZ-Signal −54 dBm, also ordentlicher Empfang.
- Shelly-Uptime: Boot am 14.12. um 20:26 Uhr. Das Gerät ist trotz der Ausfälle in der Nacht nicht neu gestartet. Der Neustart um 07:12 war offenbar nur die App bzw. das Display.
- Folgerung: Bei den Ausfällen bricht die Verbindung zu HA ab, während Gerät und WLAN weiterlaufen. Beim nächsten Ausfall RSSI und Uptime vergleichen.

## 15.12. FRITZ!Box-Neustart (Dennis, 07:33)
- Um 07:36 war das Internet wieder da. Küche, Kinderzimmer, Eingang und Bad haben sich bis 07:49 von selbst wieder verbunden. Die Repeater sind nicht neu gestartet, die Küche ist nicht neu gebootet (Uptime seit 14.12. 20:26).
- Wohnzimmer: Das Shelly-Gerät war ab 07:35 wieder online (Temperatur und Thermostat aktiv), aber browser_mod blieb `unavailable`. Die Display-App hat sich also nicht wieder verbunden.
- Mit Dennis' OK das Gerät über `button.shellywalldisplay_000822196d2a_reboot` neu gestartet (07:56). Um 07:57 war es zurück auf /dashboard-wand/wohnzimmer.
- Erkenntnis: Nach einem Netzaussetzer laufen Gerät und WLAN weiter, nur die Anzeige verbindet sich manchmal nicht wieder. Wahrscheinlich ist das dieselbe Ursache wie bei den Küchen-Ausfällen.
- FRITZ!Box-CPU zeigte 80 °C, das ist warm.

## 15.12. Automation „Wanddisplays: Neustart bei hängender Anzeige“ (mit OK)
- `automation.wanddisplays_neustart_bei_hangender_anzeige`, Modus parallel.
- Auslöser: Der browser_mod-Sensor `browser_path` eines der 5 Displays ist 5 Minuten lang `unavailable` (Trigger-ID = Shelly-MAC).
- Bedingungen:
  - Das Gerät ist online (`climate.shellywalldisplay_<mac>` erreichbar).
  - Der letzte Druck auf `button.shellywalldisplay_<mac>_reboot` liegt mehr als 30 Minuten zurück.
- Aktion: Diese Neustart-Taste drücken.
- Templates bewusst gesetzt: ein Mechanismus für alle 5 Displays über die Trigger-ID. Mit Werten für alle 5 Displays geprüft: alle online, Tasten vorhanden, Sperre greift (Wohnzimmer gerade neu gestartet).
- Der 30-Minuten-Reload der App (ca. 8 s) löst sie nicht aus.
- Grenze: Bleibt die Anzeige nach dem Neustart weiter getrennt, gibt es keinen zweiten Versuch, weil der Zustand sich nicht ändert. Bei Bedarf nachrüsten.
- **Nachgerüstet (mit OK): weitere Versuche.** Die Aktion ist jetzt eine Schleife mit bis zu 3 Durchläufen:
  1. Prüfen, ob die Anzeige noch hängt und das Gerät erreichbar ist (sonst Stopp).
  2. Neustart-Taste drücken.
  3. Bis zu 30 Minuten auf die Wiederverbindung warten (`wait_template`, greift sofort, wenn schon verbunden).
  4. Verbunden: Stopp, sonst nächster Versuch.
  - Insgesamt höchstens 3 Neustarts im Abstand von 30 Minuten. Neuer config_hash `cf37bb69a120ce4e`, Automation aktiv.

## 15.12. Büro-Wanddisplay: Ansicht angelegt (mit OK)
- dashboard-wand views[5] `buero` (panel, mdi:desk), neuer Hash `e9fb345af6aa8dca`, nach dem Schreiben verifiziert.
- wand-card wie im Bad (`stack: true`, `header: false`, `thermostat: false`):
  - Licht: Ambiente `light.buro` (Hue-Aurelle, fixture `panel` mit `shape: square`).
  - Musik: `media_player.buro_buro` (HomePod Büro).
  - Klingelbild (Frigate snap, 90 s).
  - Klima `climate.shellywalldisplay_000822d8f919`, Feuchte `sensor.shelly_blu_h_t_6215_humidity`.
  - Wetter, Bildschirmschoner 30 s mit Windrose.
- Vorschau: `vorschau/wand-buero-vorschau.png`.
- Büro-Display verbunden: browser_mod `browser_mod_76ef0dfc_7b10c9bd`, Gerät `72dbf1b5…` heißt jetzt „Wanddisplay Büro“ (Raum Büro). Zuerst zeigte es Wohnzimmer, weil es die alte Konfiguration noch im Speicher hatte (wie im Bad). Nach `browser_mod.refresh` und navigate stand es auf /dashboard-wand/buero.
- defaultPanel `dashboard-wand/buero` gesetzt (browser_mod/register meldet Timeout, per Diagnose geprüft).
- Automation `automation.wand_buro_immer_auf_buro_ansicht` angelegt (gleiches Muster wie Bad).
- Neustart-Automation um Büro (Trigger-ID 000822d8f919) ergänzt, max 6, Hash `aa97f36d9e0fe0df`.
- Dennis bestätigt: Das Büro zeigt Ambiente und Musik.
- Klingelbild-Test im Büro (browser_mod.popup mit picture-entity `camera.ccab4aaf_frigate`, 30 s): Bild ist da, von Dennis bestätigt.

## 15.12. wand-card v2.33.0: Bildschirmschoner tagsüber besser lesbar (mit OK)
- Anlass: Dennis' Foto aus dem Büro um 09:59. Die hellen, dünnen Ziffern sind auf dem hellen bewölkten Himmel schlecht abzulesen.
- Nur tagsüber (`.ss:not(.nt)`), nachts unverändert:
  - `.wrap` bekommt einen dunklen Verlauf als `::before` hinter der Schrift (oben .46, Mitte .16–.22, unten .5).
  - Schatten unter der Schrift schärfer.
  - Uhr in Strichstärke 400, Außen- und Innentemperatur sowie Luftfeuchte in 300.
  - Farben etwas satter, Datum und Beschriftungen ohne Transparenz.
- Deploy per 2 Edits, Hash `f7a9c36d91e92f1a…`, 67.360 B. Die 6 Displays nacheinander neu geladen, alle zurück auf ihrer Ansicht.
- Vorschau: `vorschau/wand-schoner-tag-kontrast.png`.
- Dennis bestätigt: Die Zahlen sind jetzt gut lesbar.

## 15.12. WC-Wanddisplay: Nachrichten-Sensoren (mit OK)
- Ziel: Der Bildschirmschoner im WC zeigt zuerst das Wetter, dann im 25-s-Wechsel rbb24, tagesschau und Klo-Sprüche.
- Die Klo-Zeitung (Energie, Termine, Strompreis) hat Dennis abgelehnt. Gewünscht sind stattdessen Nachrichten und Sprüche.
- Neuer Scrape-Eintrag `01M9WGJFTPZAW35K7TTZ42HQ49` mit der Quelle `https://www.tagesschau.de/index~rss2.xml`:
  - `sensor.tagesschau_nachricht_platz_1..4`: `item title`, Index 0–3.
  - `sensor.tagesschau_text_platz_1..4`: `item description`, Index 0–3. Das Template entfernt HTML, fasst Leerzeichen zusammen und kürzt auf 250 Zeichen.
- rbb24 (Eintrag `01M125WMF5HQHQVH53B37SWRZ5`): neu ist `sensor.rbb24_nachricht_platz_4` (`item title`, Index 3).
  - Die drei bisherigen Sensoren und die beiden Automationen sind unverändert.
- Der rbb24-Feed hat keinen Anrisstext (pro Item nur Titel, Link und Datum). Ein Test-Subentry mit `item description` blieb leer und wurde wieder gelöscht. rbb24-Karten zeigen deshalb nur die Schlagzeile, groß und mittig.
- Auffälligkeiten im tagesschau-Feed:
  - Er enthält manchmal „Livestream: …“-Einträge. Die Karte überspringt sie (`skip`, Standard `^(Livestream|Liveblog|Live:)`).
  - Ist der Anrisstext gleich der Schlagzeile, wird er ausgeblendet.
- Entwurf wand-card v2.34.0 (`ss_news`: `sources`, `quotes`, `quote_every`, `interval`, `skip`) liegt im Scratchpad und ist noch nicht eingespielt.
- Vorschau mit echten Daten: `vorschau/wand-wc-nachrichten-echt.png`.

## 15.12. wand-card v2.34.0 und WC-Ansicht (mit OK)
- wand-card v2.34.0 per 5 Edits eingespielt, Hash `639989bc4b6d799e…`, 71.487 B.
- Neu ist die Option `ss_news`:
  - `sources` mit name, color und items (title, optional text).
  - `quotes`, `quote_every` (Standard 2), `interval` in Sekunden (Standard 20) und `skip` (Regex).
- Ablauf im Schoner:
  - Erst die Wetterseite, dann die Meldungen abwechselnd nach Quelle, nach jeder zweiten ein Spruch („Klo-Weisheit“). Die Sprüche wechseln jede Runde.
  - Seiten ohne Anrisstext zeigen die Schlagzeile groß und mittig. Punkte oben rechts zeigen die aktuelle Seite.
- Ohne `ss_news` verhält sich die Karte wie bisher (gleiches Intervall von 20 s, keine Punkte).
- Dashboard `dashboard-wand`, Hash `bb357cfa30ec2101`: neue View [6] `wc` (panel, mdi:toilet) mit wand-card:
  - Klima `climate.shellywalldisplay_000822b4ef43`, Feuchte `sensor.shelly_blu_h_t_51bb_humidity`, keine Lichter und keine Medien.
  - Klingelbild wie im Büro.
  - screensaver 10, ss_extra rose, ss_indoor true, ss_news mit rbb24 (4 Titel) und tagesschau (4 Titel und Texte), interval 25 und 14 Sprüche.
- Die 6 bestehenden Displays nacheinander neu geladen, alle zurück auf ihrer Ansicht.
- Offen: Das WC-Display auf `/dashboard-wand/wc` bringen, danach Browser-ID, defaultPanel, die Automation „immer auf WC-Ansicht“ und den Neustart-Trigger einrichten.

## 15.12. WC-Wanddisplay eingerichtet
- Das WC-Display zeigte das Wohnzimmer. Der Browser `browser_mod_1d3ba445_77290d30` war seit 10:11 angemeldet, aber nie verbunden (last_seen 0).
- defaultPanel per browser_mod/register auf `dashboard-wand/wc` gesetzt, per Diagnose bestätigt.
- WC-Display neu gestartet (mit OK). Danach hat sich der Browser verbunden, zuerst auf /dashboard-wand/wohnzimmer.
  - Um 10:38:07 sprang er kurz auf /dashboard-handy/start. Ursache unklar, die iPhone-Automation betrifft nur „iPhone Dennis“.
  - Per navigate auf /dashboard-wand/wc gebracht.
- Der Neustart hat das Radio Fritz auf `media_player.thermostat` beendet (lief seit 10:35).
- Gerät `cac9f84c0dd512092a6448773b19ec25` heißt jetzt „Wanddisplay WC“, Bereich `bad` (WC).
- Neue Automation `automation.wand_wc_immer_auf_wc_ansicht` (Hash `4c86f56e2caceeae`): Steht der Browser 5 s nicht auf /dashboard-wand/wc, geht er dorthin zurück. Einstellungsseiten bleiben stehen.
- Neustart-Automation: Trigger WC (id 000822b4ef43) ergänzt, max 7, Hash `b9dbf7f43ca13d1c`.
- Dennis bestätigt: Das WC zeigt Wetter und Nachrichten.

## 15.12. wand-card v2.35.0: Antippen blättert im WC weiter (mit OK)
- Anlass: Im WC beendete Antippen den Schoner und zeigte die leere Raumkarte (keine Lichter, keine Medien), also einen dunklen leeren Bildschirm. Außerdem sollten die Nachrichten schneller wechseln.
- Neue Option `ss_tap: 'next'`: Antippen blättert zur nächsten Seite, der Schoner bleibt an. Das Intervall startet nach dem Tippen neu (`ssNext()`). Das Klingelbild (`.db`, z-index 120) liegt weiterhin darüber.
  - Greift nur, wenn `ss_news` Seiten hat. Ohne die Option ist alles wie bisher.
- Deploy per 3 Edits, Hash `abed1c52ae4abfdf…`, 71.818 B.
- WC-View: `ss_news.interval` von 25 auf 15, `ss_tap: next`. Dashboard-Hash `52a9e42e3ad2ddf6`.
- Alle 7 Displays neu geladen, alle zurück auf ihrer Ansicht.
  - Versehentlich gleichzeitig statt nacheinander. Künftig wieder einzeln.
- Dennis bestätigt: Antippen am WC funktioniert.

## 15.12. wand-card v2.36.0: Doppeltipp im WC zurück zum Wetter (mit OK)
- Bei `ss_tap: next`: Kommt ein zweiter Tipp innerhalb von 450 ms, springt die Anzeige auf Seite 0 (Wetter), und das Intervall startet neu (`ssNext(home)`). Ein einzelner Tipp blättert weiterhin sofort weiter.
- Im Test geprüft: 3 einzelne Tipps ergeben Seite 3, ein Doppeltipp Seite 0, danach ein einzelner Tipp Seite 1.
- Deploy per 3 Edits, Hash `ef101ff245cd6af9…`, 71.950 B.
- Alle 7 Displays einzeln nacheinander neu geladen, jeweils geprüft, alle zurück auf ihrer Ansicht.
- Dennis bestätigt: Der Doppeltipp am WC funktioniert.

## 15.12. wand-card v2.37.0: Schoner im WC sofort und immer (mit OK)
- Anlass: Dennis' Foto vom WC. Nach dem Neuladen kommt erst ein blauer, leerer Bildschirm.
  - Laut Verlauf war 11:08 kein Geräteneustart, sondern das Neuladen der App (etwa alle 30 min). Die Anzeige war 7 s weg (11:08:11 bis 11:08:18), das Gerät durchgehend erreichbar.
  - Ich vermute, der blaue Bildschirm gehört zum Laden der Display-App, bevor HA etwas liefert. Das ist von HA aus nicht änderbar.
- Neue Option `ss_always: true`: `ssArm` mit Verzögerung 0, auch direkt nach dem Laden und unabhängig vom letzten Tipp (`wand-touch`). Die leere Raumkarte erscheint im WC nicht mehr. Das Klingelbild bleibt darüber.
- Im Test: Schoner nach 31 ms trotz frischem Tipp.
- Deploy per 2 Edits, Hash `26e36c8b7beac25d…`, 72.042 B. WC-View `ss_always: true`, Dashboard-Hash `a1b1743a535a59e7`.
- Alle 7 Displays einzeln nacheinander neu geladen und geprüft.

## 15.12. wand-card v2.38.0: Klingeln nach dem Laden nachholen (mit OK)
- Anlass: Im Büro kam um 11:16 kein Klingelbild.
  - Das Büro-Display hat um 11:16:22 von selbst neu geladen (Pfad zurück 11:16:29, visible 11:16:35).
  - Die Klingel war von 11:16:32,2 bis 11:16:33,1 on. Die Karte war noch nicht bereit und hat die Flanke verpasst.
- Fix: Beim ersten Zustand nach dem Laden (`_bellSt` undefined) zeigt die Karte das Klingelbild, wenn der Sensor on ist oder sein last_changed weniger als 60 s her ist.
  - Gesperrt, wenn `sun.sun` last_changed weniger als 3 min her ist, also direkt nach einem HA-Neustart (sonst falsches Klingelbild überall).
- Im Test geprüft: vor 5 s geklingelt ergibt ein Bild (vorher keins), vor 2 min kein Bild, Sensor on ein Bild.
- Deploy per 2 Edits, Hash `e25b38d951a3c732…`, 72.368 B. Alle 7 Displays einzeln nacheinander neu geladen und geprüft.
- Nebenbefund: Das Büro lädt auch von selbst neu (10:04, 10:16, 11:16), also nicht nur die Küche.

## 15.12. Küche „Konfigurationsfehler“ (13:20)
- Foto: Die Kopfleiste mit den Ansichten ist sichtbar, dazu „Konfigurationsfehler“. Die Ressourcen (wand-card, kiosk-mode) wurden beim Laden nicht geladen.
- Verlauf: App-Reload um 13:11:00, wieder verbunden um 13:11:09, dann nochmals 13:11:54 bis 13:11:55 (doppelt). Um 13:18:11 wurde auf die Wohnzimmer-Ansicht getippt.
- Die „immer auf Küche“-Automation greift dabei nicht, weil der Pfad mit /dashboard-wand beginnt.
- Behoben mit browser_mod.navigate auf /dashboard-wand/kueche und refresh. Um 13:23:10 zurück auf der Küche.
- Neue Automation `automation.wanddisplays_falsche_raum_ansicht_korrigieren` (mit OK, Hash `cde745e01d821217`):
  - Trigger: browser_path jedes der 7 Displays, 1 min unverändert. Trigger-ID = `Soll-Ansicht|Browser-ID`.
  - Bedingung: Pfad beginnt mit /dashboard-wand, ist aber nicht die eigene Ansicht. Einstellungsseiten und andere Dashboards bleiben unberührt.
  - Aktion: browser_mod.navigate auf die eigene Ansicht, 2 s warten, browser_mod.refresh (nur dieses Display). Mode parallel, max 7.
  - Bedingung getestet: wohnzimmer bei Soll kueche ergibt true; kueche, kueche/, /config, /lovelace ergeben false. Alle 7 Displays stehen auf ihrer Ansicht, die Automation ist an.

## 15.12. Firmware 2.8.7 auf Küche und Bad, HA-Neustart 16:35
- 2.8.7 laut Shelly-Changelog: Sicherheitsfix (Cloud-Key über lokale API lesbar), HA-Seite darf Mikrofon/Kamera nutzen (nur HTTPS), eigene Kachelfotos, Fixes u. a. für Taster bei offener Meldung. Nichts zum App-Reload alle 30 min.
- Küche hat 2.8.7 um 16:26 selbst installiert, Bad mit OK um 16:32. Beim ersten Start öffnete die Küche kurz /dashboard-handy, die „immer auf Küche“-Automation holte sie zurück.
- HA hat um 16:35 neu gestartet (Ursache unbekannt, kein Update). Danach „Client unable to keep up“ bei Küche und Büro. Die 2.8.6-Displays verbanden sich erst bei ihrem nächsten App-Reload wieder (WZ 16:57, Eingang 16:52).
- Küche und Bad (beide 2.8.7) blieben weiß, auch nach Geräteneustart (Bad 16:48, Küche 16:56, mit OK). HA sah keine Verbindungsversuche, keine Sperre. HA-Adresse in den Display-Einstellungen war korrekt (http://192.168.178.74:8123/).
- Lösung Küche: In den Display-Einstellungen > Home Assistant die Instanz „Home“ aus, Speichern, ein, Speichern. Um 17:14 wieder da.
- Lösung Bad: Dennis hat „Cache leeren“ gedrückt. Neue browser_mod-Kennung `browser_mod_09ae3497_86e8c0ba` (alt `browser_mod_d37907d2_e200d2dd`), seit 17:28 auf /dashboard-wand/badezimmer.
- Neue Bad-Kennung nachgezogen (mit OK, 17:37):
  - browser_mod defaultPanel `dashboard-wand/badezimmer` für `browser_mod_09ae3497_86e8c0ba` gesetzt (per Diagnose geprüft).
  - `automation.wand_bad_immer_auf_bad_ansicht` auf die neue Kennung umgestellt (Hash `664823af82d52ade`). Die alte Kennung steht nur noch als Hinweis in der Beschreibung.
  - `automation.wanddisplays_neustart_bei_hangender_anzeige`: Bad-Trigger auf den neuen Sensor (Hash `00a2dd1d5002ec56`).
  - `automation.wanddisplays_falsche_raum_ansicht_korrigieren`: Bad-Trigger und ID `badezimmer|browser_mod_09ae3497_86e8c0ba` (Hash `d2db647aa61a2c79`).
  - Das Bad steht auf /dashboard-wand/badezimmer, alle drei Automationen sind an. Die alte Kennung `browser_mod_d37907d2_e200d2dd` bleibt vorerst registriert und wird erst nach Rückfrage entfernt.
- Weitere Displays vorerst nicht auf 2.8.7.
- Lücke: Die Neustart-Automation hat nach dem HA-Neustart nicht ausgelöst.
- Neue Automation `automation.wanddisplays_prufung_nach_ha_start` (mit OK, Hash `ebe046c4ee404063`):
  - Grund: Die `for: 5 min` der Neustart-Automation geht bei einem HA-Neustart verloren. Displays, die danach getrennt bleiben, werden sonst nicht erfasst.
  - Ablauf: Trigger HA-Start, 10 min warten, dann alle 7 Displays einzeln nacheinander (repeat for_each). Neustart nur, wenn die Anzeige unavailable/unknown, das Thermostat online und der letzte Neustart über 30 min her ist (gleiche Sperre wie die Neustart-Automation). Nach jedem Neustart 2 min Pause. Ein Versuch pro Display, mode single.
  - Bedingung mit dem aktuellen Stand durchgerechnet: alle 7 verbunden, also kein Neustart. Die Automation ist an.
  - Grenze: Der weiße Bildschirm nach 2.8.7 (Küche, Bad) lässt sich so nicht lösen, nur am Gerät (HA-Instanz aus/ein bzw. Cache leeren).
- Die alte Bad-Kennung `browser_mod_d37907d2_e200d2dd` wurde per `browser_mod/unregister` entfernt (mit OK). Danach gibt es keine Entitäten mit d37907d2 mehr, und das Bad steht auf /dashboard-wand/badezimmer. Das neue browser_mod-Gerät `e89fa02e9edff1dc331509b325e43b4f` heißt jetzt „Wanddisplay Bad“ und liegt im Bereich `bad` (mit OK, wie beim WC). Die Entity-IDs bleiben unverändert.
- Bad und Küche laden auch mit 2.8.7 alle 30 min neu: Bad 17:28 → 17:58 (7 s weg), Küche 17:14 → 17:44 (5 s weg). Beide waren danach sofort wieder auf ihrer Ansicht.
- Entscheidung Dennis: Mit 2.8.7 für die übrigen Displays ein paar Tage warten. Küche und Bad bis dahin beobachten, besonders beim nächsten HA-Neustart. Danach einzeln aktualisieren, wenn Dennis zu Hause ist, das Eingangsdisplay zuletzt.
  - Stand 18:06: Wohnzimmer und Eingang bekommen 2.8.7 angeboten, KZ, Büro und WC noch nicht. Das achte Shelly-Display (000822ffbd78, kein Wanddisplay) hat schon 2.8.7.
  - Die Küche hat 2.8.7 um 16:26 installiert. Vermutlich hat Dennis das selbst gemacht (siehe 16.12.). Eine automatische Aktualisierung am Gerät ist nicht belegt.

## 15.12. Abend-Check Küche und Bad (21:07)
- Küche (2.8.7), Neuladen der App alle 30 min jeweils gegen :14/:15 und :44/:45, je 5 bis 10 s weg (17:44, 18:14, 18:44, 20:14, 20:44). Der Rhythmus ist derselbe wie mit 2.8.6.
- Kurze Wackler unter 3 s: 17:23, 17:34, 20:07.
- **Ausfall 19:14:29 bis 19:45:04 (gut 30 min):** Das ganze Gerät war von 19:14:29 bis 19:19:54 offline (Thermostat unavailable). Danach kam die Anzeige erst beim regulären Reload um 19:45 zurück.
  - Die Neustart-Automation hat nicht gegriffen: Ihr 5-min-Trigger lief um 19:19:29 ab, als das Gerät noch offline war, also war die Bedingung „Gerät online“ falsch. Als das Gerät 25 s später zurückkam, gab es keinen neuen Trigger. Das ist eine Lücke in der Automation.
  - Das Bad war zur selben Zeit kurz offline (19:14:35, 21 s). Vermutlich eine Netzwerkstörung um 19:14.
- Weiterer Ausfall der Küche 21:00:49 bis 21:02:16 (1,5 min), danach wieder auf der Küche.
- Bad (2.8.7): Neuladen genau alle 30 min um :28 und :58, je 7 bis 12 s weg. Zusätzlich 19:14, 19:17 und 20:50 jeweils etwa 10 s. Stand immer auf der Bad-Ansicht.
- 21:07: Alle 7 Displays stehen auf ihrer Ansicht.
- Firmware: Jetzt bekommen auch KZ, Büro und WC 2.8.7 angeboten. Installiert ist noch nichts (Entscheidung: ein paar Tage warten).
- Vorschlag an Dennis (nicht umgesetzt): Die Neustart-Automation soll, wenn das Gerät beim Ablauf offline ist, bis zu 10 min auf das Gerät warten und dann neu prüfen.
- 22:17 Status: HA hat um 22:10:36 bis 22:11:47 erneut neu gestartet (Ursache unbekannt). Diesmal waren alle 7 Displays innerhalb von etwa 1 min wieder verbunden und auf ihrer Ansicht, auch Küche und Bad mit 2.8.7 (Bad 22:11:53, Küche 22:12:12). Kein weißer Bildschirm. Die „Prüfung nach HA-Start“ (22:21:47) findet damit nichts zu tun.
- Küche sonst: reguläres Neuladen 21:14, 21:44, 22:14. Um 21:45/21:46 zwei Wackler, 22:07 ein kurzer Abbruch von 2 s.
- Neustart-Automation ergänzt (mit OK, Hash `e2d1a5b313ce0a1e`):
  - Bedingung „Gerät online“ aus den conditions entfernt. Geblieben ist nur die 30-min-Sperre.
  - Am Anfang der Aktionen: `war_offline` merken, dann `wait_template` bis zu 10 min auf das Gerät (Thermostat). Bei Timeout bricht die Automation ab. War das Gerät offline, danach 1 min warten.
  - Dann wie bisher: Stopp, wenn die Anzeige inzwischen verbunden ist, sonst bis zu 3 Neustarts im Abstand von 30 min.
  - Am 15.12. um 19:14 hätte die Küche damit gegen 19:21 einen Neustart bekommen (Gerät zurück 19:19:54, plus 1 min) statt erst um 19:45 zurückzukommen.
  - Validation ok, Konfiguration zurückgelesen.

## 16.12. Morgen-Status (07:18)
- Alle 7 Displays stehen auf ihrer Ansicht, alle Geräte sind online.
- **Alle Displays haben jetzt 2.8.7.** Dennis hat Büro, Eingang, WC, KZ und WZ am 15.12. zwischen 22:20 und 22:25 selbst aktualisiert, kurz nach dem HA-Neustart um 22:10. Die Entscheidung „ein paar Tage warten“ ist damit erledigt. Kein Display blieb weiß. (Korrektur: Ich hatte zuerst eine automatische Aktualisierung am Gerät vermutet, das war falsch.)
- „Prüfung nach HA-Start“ (22:21:47) hat das WC neu gestartet (Reboot 22:22). Das WC war da gerade in seinem Update-Neustart und hatte die Anzeige noch nicht wieder verbunden. Es war um 22:24 zurück, kurz auf /dashboard-handy, dann von der WC-Automation auf /dashboard-wand/wc geholt. Harmlos, aber unnötig. Die Prüfung erkennt laufende Updates nicht.
- **Wohnzimmer 03:54 bis 05:52: Wackel-Schleife.** Die Anzeige verband sich etwa jede Minute neu, war je etwa 45 s verbunden und dann wieder getrennt (über 100 Wechsel). Das Gerät blieb meist online.
  - Die Neustart-Automation startete einmal um 04:31 neu (04:26 bis 04:34 durchgehend getrennt). Danach ging das Wackeln weiter. Um 05:17 war das Gerät kurz offline, um 05:52 hörte es von selbst auf. Seitdem lädt das WZ wieder normal alle 30 min neu.
  - Ursache unbekannt. Im HA-Log steht nichts dazu. Die Neustart-Automation erkennt so ein Wackeln nicht, weil die Anzeige selten 5 min am Stück getrennt ist.
- Eingang 04:52:30 getrennt, das Gerät war online. Die Neustart-Automation startete es um 04:57 neu (letzter Lauf 04:57:30), um 04:59 war es zurück. Kurz /dashboard-handy, dann von der Eingang-Automation zurückgeholt. Die Automation hat gewirkt.
- „Falsche Raum-Ansicht korrigieren“ hat bisher nie ausgelöst.

## 16.12. Abend-Status (20:45)
- Alle 7 Displays auf ihrer Ansicht. Die Küche war um 20:44:58 im regulären Reload, danach wieder da.
- HA-Neustart um 15:09 (Ursache unbekannt). Die „Prüfung nach HA-Start“ lief 15:09 bis 15:19 und hat keinen Neustart gebraucht, alle Displays waren verbunden.
- **Küche und WZ 16:47 bis 17:19 komplett offline (Gerät, nicht nur Anzeige).** Die anderen 5 Displays waren durchgehend online. Beide Geräte kamen gleichzeitig um 17:19 zurück. Verdacht: Strom oder WLAN/Repeater in diesem Bereich (offen, Dennis fragen).
  - Die Neustart-Automation lief für beide um 16:52 an, wartete 10 min auf das Gerät und brach um 17:02 ab (wie vorgesehen).
  - Danach: Küche um 17:19:21 sofort wieder verbunden. WZ erst um 17:33 beim nächsten Reload, 14 min nach dem Gerät, weil kein neuer Trigger kam.
- **„Falsche Raum-Ansicht korrigieren“ hat zum ersten Mal gewirkt:** Die Küche sprang um 19:10:08 auf /dashboard-wand/wohnzimmer (über /dashboard-wand, vorher Wackler 19:06 bis 19:09). Um 19:11:08 korrigierte die Automation das, um 19:11:09 war sie wieder auf der Küche.

## 17.12. Bad weiß nach HA-Neustart, Prüfung auf Nur-Melden umgestellt

- 14:59:42 HA-Neustart (Auslöser unbekannt) → alle Displays kurz getrennt.
- 15:09 hat „Wanddisplays: Prüfung nach HA-Start“ das Bad neu gestartet (Seite noch getrennt). Gerät um 15:11 wieder online, HA-Seite blieb aber weiß (wie am 15.12.).
- Empfohlene Abhilfe am Display: Einstellungen → Home Assistant → Instanz „Home“ aus/Speichern/an/Speichern (nicht Cache leeren, sonst neue browser_mod-ID).
- Prüfung umgestellt (Hash 6c2dceb2532b69bb): wartet weiter 10 min nach HA-Start, startet aber **nichts mehr neu**. Sie meldet getrennte Displays (mit Hinweis Gerät online/offline) per `notify.mobile_app_iphone_von_dennis` und als HA-Benachrichtigung (`wanddisplays_pruefung`). Sind alle verbunden, kommt keine Meldung.
- Die Neustart-Automation (5 min getrennt) bleibt unverändert.
- 16:16 auf Wunsch von Dennis Bad-Display noch einmal neu gestartet (Reboot-Taste). Gerät 16:18 wieder online, HA-Seite um 16:23 weiterhin getrennt → Neustart hilft bei diesem Fehlerbild nicht. Nur Instanz aus/an am Display hilft.
- ~17:30 Dennis hat am Display die Instanz aus/an geschaltet → blieb weiß. Danach **Cache leeren** → HA-Seite wieder da.
- Neue Bad-Kennung: **browser_mod_7f09cd4e_a0d701d2** (Gerät `7ae6be39f024f80241a1161f02072baf`, Name „Wanddisplay Bad“, Bereich Bad). Alte `browser_mod_09ae3497_86e8c0ba` abgemeldet.
- Neu eingerichtet: defaultPanel `dashboard-wand/badezimmer`; neue ID in „Wand Bad - immer auf Bad-Ansicht“ (954438a4175bfc8c), „falsche Raum-Ansicht korrigieren“ (788509e47566ed63), „Neustart bei hängender Anzeige“ (429d2b72c21b4c52) und „Prüfung nach HA-Start“ (1070c4ee645ace18; Meldetext nennt jetzt auch Cache leeren als zweiten Schritt).
- 17:37:54 Bad verbunden (zuerst /dashboard-handy/start), 17:37:59 von „immer auf Bad-Ansicht“ umgeleitet, 17:38:21 auf /dashboard-wand/badezimmer.
- Erkenntnis: Instanz aus/an hilft nicht immer; bei hartnäckigem Weiß bleibt nur Cache leeren (dann neue ID einrichten).

| Display | Browser ID (Stand 17.12.) |
|---|---|
| Bad | browser_mod_7f09cd4e_a0d701d2 |

## 17.12. Abend: Wohnzimmer „streikt“ (19:44)

- HA sah das WZ als normal verbunden (/dashboard-wand/wohnzimmer seit 19:34, Gerät online, 30-min-Reloads regulär 17:33 … 19:33, um 19:34 ein Extra-Reload).
- Fehlerbild am Display nicht näher beschrieben. 19:44 auf Wunsch `browser_mod.refresh` für browser_mod_cea2e52e_0038b34f → 19:44:52 wieder verbunden, Dennis bestätigt: läuft wieder.
- Erkenntnis: Ist die Seite laut HA verbunden, das Display aber gestört, hilft ein Seiten-Neuladen per browser_mod (ohne Geräte-Neustart).

## 18.12. Küche und WZ wieder gleichzeitig offline (12:55–13:18)

- 12:55:38 WZ-Gerät, 12:56:29 Küchen-Gerät offline (Thermostat unavailable), die anderen 5 Displays liefen weiter. 13:18 beide Geräte wieder online, HA-Seiten blieben getrennt.
- Neustart-Automation lief ab 13:01, wartete 10 min auf das Gerät und gab wie vorgesehen auf (Geräte 22 min weg).
- 13:25 Küche per Reboot-Taste neu gestartet → 13:27:30 wieder auf /dashboard-wand/kueche. WZ kam um 13:26:37 von selbst zurück (vermutlich App-Reload), daher **nicht** neu gestartet.
- Zweites Mal (nach 16.12. 16:47–17:19), dass genau Küche + WZ gemeinsam ausfallen → Verdacht WLAN-Repeater/Access Point oder gemeinsame Stromversorgung. Bei Dennis nachgefragt.
- Nachprüfung: Nicht nur die Displays fielen aus. Im selben Fenster (12:55–13:18) waren im Erdgeschoss (Bereiche Küche, Wohnzimmer, Flur unten, Eingang) auch Rollladen (shellyplus2pm_e86beae58e64), light.licht, light.neo_3, shellyplusplugs_e465b893b740, shelly1pmmini_543204acd164 und kurz Lüfter/Stern mehrfach weg (5–6 Unterbrechungen je Gerät) → **WLAN-Störung im EG**, kein Stromausfall (sonst je ein durchgehender Ausfall). Obergeschoss-Displays (Bad, Büro, KZ, WC) liefen durch.
- Kein Repeater-Neustart heute (Repeater 3000: 14.12., 2400: 04.12., 1750E: 21.08.). FRITZ!Box-Neustart 15.12. 19:13 passt zum Küchen-Ausfall 15.12. 19:14–19:45.
- Alle Displays melden `connected_to: fritz.repeater` (kein eindeutiger Knotenname). Nächster Schritt: FRITZ!Box-Ereignisse (System → Ereignisse, Filter WLAN) für 18.12. 12:55 und 16.12. 16:47 ansehen.
- 13:30 auf Wunsch von Dennis FRITZ!Box per HA neu gestartet (Box wieder da 13:33:22). WZ, Eingang, KZ, Bad, Büro, WC bis 13:37 von selbst zurück. Küche: Gerät erst 13:39 wieder im WLAN, Seite 13:39:34 von selbst verbunden (Neustart-Automation lief ab 13:38:34 an, wartete auf das Gerät und brauchte keinen Neustart). Alle 7 Displays wieder auf ihrer Ansicht.
- Weiter beobachten, ob die gemeinsamen EG-Ausfälle (Küche + WZ + andere WLAN-Geräte) nach dem Box-Neustart wiederkommen.

## 18.12. Nacht: Darstellungsfehler nach HA-Neustart 22:58

- 22:58 HA-Neustart (kein Update; Auslöser vermutlich manuell). Alle Displays verbanden sich wieder, luden die Seite aber teils fehlerhaft: WZ mit weißen Balken oben und verrutschten Kacheln, Küche und Büro mit verrutschtem Bildschirmschoner (heller Streifen unten).
- 23:14–23:19 auf Wunsch alle 7 Seiten nacheinander per `browser_mod.refresh` neu geladen (Küche 23:14, WZ 23:16, Büro 23:17, Eingang 23:18, KZ 23:18, Bad 23:19, WC 23:19). Alle sofort wieder verbunden.
- Erkenntnis: Nach einem HA-Neustart können die Displays verbunden sein, aber kaputt aussehen. Abhilfe: alle Seiten nacheinander neu laden.

## 19.12. WZ: weißer Rand oben, Anzeige springt

- Foto von Dennis: Oben ein weißer Balken (Text „OPEN HOME FOUNDATION“) und ein kleiner weißer Kasten rechts, darunter Leuchten-Reihe und Teile des Bildschirmschoners (Regen-Hinweis, Wind, „Drinnen“). Die Anzeige springt hin und her.
- HA-Seite: WZ durchgehend verbunden auf /dashboard-wand/wohnzimmer, 30-min-Reloads regulär (zuletzt 06:09), keine Fehlnavigation. Fensterhöhe/-breite aller Displays 464×459, gleicher Benutzer. Ursache von hier aus nicht erkennbar.
- Abgleich: Auf dem Server lief **wand-card v2.38.4** (außerhalb dieser Sitzung geändert: Schoner-Hinweise `ss_hints`, tiefe Sonne, Abstände unten). Repo stand noch auf v2.38.0 → Server-Stand (72.901 Bytes) ins Repo übernommen, damit Repo = Server.
- Lokaler Nachbau (Playwright, 464×459, echte Konfiguration und Zustände, wand-card v2.38.4 + raum-leuchten): Lichter-Seite einwandfrei → Karte selbst in Ordnung.
- Vermutung: Grafikspeicher-Überlauf der Android-7-WebView (Bildrest „OPEN HOME FOUNDATION“ = HA-Logo, weiße Kästen genau an den leuchtenden Kacheln Sofa/Esstisch mit Glüh-Effekten). WZ seit 16.12. nicht neu gestartet; 30-min-Reload räumt den Grafikspeicher nicht.
- 06:17 auf Wunsch WZ-Display neu gestartet → Gerät 06:18:51 online, Seite 06:19:17 auf /dashboard-wand/wohnzimmer.
- Falls es wiederkommt: Option in wand-card, Glüh-Effekte leuchtender Kacheln nur fürs WZ abschwächen (erst Vorschau).
- Dennis bestätigt: Lichter-Seite im WZ nach dem Neustart wieder sauber (kein weißer Rand, kein Springen).

## 19.12. Bad wieder weiß (ab 06:18), Cache geleert, neue Kennung

- 06:18:37 Bad-Seite getrennt (vermutlich beim 30-min-Reload). Neustart-Automation ab 06:23 drei Neustarts im 30-min-Abstand (letzter 07:23), alle ohne Erfolg. Gerät ab 07:25 online, Seite weiß.
- Verbindungsstatistik 17.12. 18:00 bis 19.12. 08:00 (Trennungen gesamt / davon >2 min): Küche 180/14, WZ 165/8, Bad 110/1, KZ 95/0, Büro 91/0, Eingang 96/0, WC 98/0. → Lichtsteuerung ist nicht die Ursache (KZ und Büro mit Lichtern laufen sauber). Küche und WZ fallen meist gleichzeitig aus (EG-WLAN).
- WLAN: Repeater 2400 (in HA Bereich Wohnzimmer) war bei keinem Display-Ausfall selbst weg. Laut Dennis hängt nur WZ am 2400, die Küche am 3000er oben (Büro). Dennis tauscht den 2400 an den Platz des 1750E (Flur unten) und nimmt den 1750E weg. Danach beobachten; später ggf. 1750E aus HA entfernen und 2400 in Bereich Flur unten verschieben.
- ~08:33 Dennis hat im Bad den Cache geleert → neue Kennung **browser_mod_84c226f2_4e86e3a4** (Gerät d7e044308842cf76fded8660ab6d0908, „Wanddisplay Bad“, Bereich Bad). defaultPanel badezimmer gesetzt, neue ID in allen 4 Automationen (Bad-Ansicht e9529dac88936015, falsche Ansicht 9c3390669c133739, Neustart 84856a6be5e07ecb, Prüfung 017ba11d9c669356), alte 7f09cd4e_a0d701d2 abgemeldet.
- Nach dem Cache-Leeren zeigte das Bad kurz die Handy-Startseite, dann wieder weiß. Die Kennung 84c226f2 hat sich nie verbunden (Sensor seit 08:33:51 unavailable). Instanz „Home“ aus/an half nicht, Geräte-Neustart 08:42 (Gerät 08:44 wieder online) half auch nicht.
- Instanz „Home“ ließ sich in der Shelly-App nicht löschen. Dennis hat eine **zweite Instanz** angelegt (gleiche HA-Adresse, neu eingeloggt) → zeigte das Handy-Dashboard, neue Kennung **browser_mod_9240c3f3_9eb1e31b** (08:56, Gerät 28d68421a5e932ad55e66bff9d3ae816). Auch sie stand erst auf unavailable, obwohl die Seite sichtbar war.
- Neu eingerichtet: defaultPanel dashboard-wand/badezimmer (per Diagnose geprüft), neue ID in allen 4 Automationen (Bad-Ansicht ecdfb6b40349da5c, falsche Ansicht bfce920f4958e348, Neustart cf7c1bab86e4c045, Prüfung cfe08b45b01c86ce), Gerät „Wanddisplay Bad“ / Bereich Bad, 84c226f2 abgemeldet. Danach `browser_mod.refresh` → 09:02:32 verbunden auf /dashboard-wand/badezimmer.
- Erkenntnis: Wenn nach Cache-Leeren die Seite nicht hochkommt, hilft eine **neue zweite Instanz**. Nach dem Registrieren der neuen Kennung verbindet ein `browser_mod.refresh` die Seite.
- Nebenbei: HA erreicht den 1750E (192.168.178.108) seit ca. 08:20 nicht mehr; um 08:49 haben sich alle anderen Displays gleichzeitig neu verbunden → passt zum Repeater-Tausch (bei Dennis nachgefragt).

## 19.12. Repeater-Tausch erledigt

- Dennis bestätigt: 2400 sitzt jetzt am alten Platz des 1750E (Flur unten), der 1750E ist weg. In HA: 2400 letzter Neustart 08:31 (= umgesteckt) und erreichbar, 1750E unavailable (erwartet).
- Prüfung 09:09: alle 7 Displays verbunden und auf ihrer Ansicht. Im EG ist außer dem 1750E nichts Neues unavailable (nur Fernseher, Thermomix und die Displayhelligkeit-Regler der Thermostate, die auch vorher schon so waren).
- Jetzt 1–2 Tage beobachten: Trennungen je Display mit der Statistik oben vergleichen (vorher Küche 180/14, WZ 165/8 in 38 h). Erst wenn es gut aussieht und Dennis zustimmt: 1750E aus HA entfernen, 2400 in den Bereich Flur unten verschieben.
- 09:23 Foto aus der FRITZ!App (Liste der FRITZ!Box): Bad-Display nur **13 Mbit/s** (2,4 GHz), Küche 39, WZ 58, WC 65. Laut HA (device_tracker connected_to) hängen Küche, WZ, Bad und WC direkt an der FRITZ!Box (HWR); Eingang, KZ und Büro an einem Repeater (welcher, zeigt HA nicht). Vor dem Tausch zeigten alle „fritz.repeater“.
- Aufbau laut Dennis: FRITZ!Box im HWR → 2400 im Flur unten (Funk) → 3000 im Büro oben (**per LAN**). Zwischen Bad und Büro liegen zwei Wände. Powerline hat bei Dennis nie funktioniert, im Flur gibt es kein LAN-Kabel.
- Vermutung: Das schwache Signal im Bad erklärt, warum gerade das Bad beim kompletten Neuladen (HA-Neustart/Update) weiß hängen bleibt.
- 09:27 Dennis hat das WLAN am Bad-Display aus/an geschaltet → Seite 09:27:54 wieder verbunden, aber wieder an der **FRITZ!Box** angemeldet. Die Box kommt im Bad also mindestens so stark an wie der 3000. Die Displays (Android 7) wählen den Sender selbst und wechseln nicht von sich aus.
- Nächste Idee: den 3000 im Büro näher Richtung Bad stellen (längeres LAN-Kabel), damit er im Bad klar der stärkste Sender ist. Später evtl. Outdoor-Repeater („fritz-repeater1600outdoor“, in HA Terrasse, derzeit nicht im Netz) als Test.
- 09:32/09:33 weitere Fotos aus der FRITZ!App: 2400 (Flur) ist mit 390 Mbit/s (5 GHz) und 132 Mbit/s (2,4 GHz) an der Box und hat nur 3 Geräte (Türklingel, shelly1pmmini_543204acd164, Display Eingang). Am 3000 (Büro, LAN) hängen die Displays Büro, Kinderzimmer und Schlafzimmer (000822ffbd78, kein wand-card-Display).
- Verteilung der 7 Wand-Displays: FRITZ!Box → Küche, WZ, Bad, WC; 2400 → Eingang; 3000 → Büro, KZ.
- Dennis: Der **HWR mit der FRITZ!Box liegt direkt unter dem Bad**. Die Box ist für das Bad also wirklich der nächste Sender. Die 13 Mbit/s im Bad kommen wohl vom Bad selbst (Fliesen, Spiegel, Leitungen, Montageort). Den 3000 zu verschieben bringt dafür wenig. Falls nötig: Sender direkt vor dem Bad (Flur oben), z. B. Test mit dem Outdoor-Repeater. Vorerst nichts umbauen und den Tausch auswerten.
- Korrektur (Dennis): Das **WC liegt im Erdgeschoss direkt neben dem HWR**, nicht oben. Die frühere Einordnung „Obergeschoss-Displays (Bad, Büro, KZ, WC)“ beim EG-Ausfall 18.12. stimmt fürs WC nicht. Das WC lief damals trotzdem durch, weil es direkt an der FRITZ!Box hängt. Die 65 Mbit/s im WC sind also kein Vergleich für das Bad: Das Bad ist das einzige Display, das durch eine Decke zur Box funkt.

## 19.12. Bildschirmschoner: kräftigere Sonne (wand-card v2.38.5)

- Wunsch Dennis: bei Sonne mehr als der kleine, diesige Ball. Vorschau `vorschau/schoner-sonne-v2.38.5.png`, nach „Ja“ eingespielt (Inline-Ressource 4c527eff4d324cca88aaeba3943f1d31, 73.410 Bytes, Hash b892d1ba…).
- Neu: klare Sonnenscheibe mit warmem Schein und langsam drehenden Strahlen (150 s pro Umdrehung) oben rechts; tiefe Sonne orange; Teils bewölkt blasser; bisher ungenutzte CSS-Klassen `.sun`/`.ray` dafür verwendet.
- Neu geladen: Küche 12:19, WZ 12:19, Eingang 12:20. Dann Foto von Dennis: Der alte weiche Schein liegt noch versetzt links oben hinter der neuen Scheibe → Vorschau v2.38.6 (Schein mittig hinter der Scheibe), wartet auf Freigabe. KZ, Bad, Büro, WC noch nicht neu geladen.
- Dennis: „es ist gerade ein wenig bewölkt“ und Foto vom Wetter-Dashboard (Regen 0,1 mm/h). Der Bildschirmschoner folgte nur Foreca (`weather.garten_lebus` = Foreca, meldete „Sonnig“, 11 %). Andere Dienste: PirateWeather teils bewölkt 87 %, met.no teils bewölkt 60 %, DWD bewölkt 88 %.
- **wand-card v2.38.6** (Vorschau `vorschau/schoner-wetterstation-v2.38.6.png`, nach „Ja“ eingespielt, 73.902 Bytes, Hash 551992d3…):
  - Schein mittig hinter der Sonnenscheibe;
  - jeder Niederschlag der Station zählt (vorher ab 0,1 mm/h);
  - Himmel nach Helligkeit der Station, gleiche Schwelle wie die Wetterstation-Karte: max(4000, 40000·sin(Sonnenhöhe)) lx; darüber sonnig, über 45 % der Schwelle teils bewölkt, darunter bewölkt. Nebel und Gewitter kommen weiter von Foreca.
  - Dashboard: in allen 7 wand-card-Ansichten `weather_sensors.lux: sensor.garden_wetterstation_beleuchtungsstarke` ergänzt (Dashboard-Hash 8779674325fa2758).
- 12:28–12:31 Küche, WZ, Eingang, KZ, Bad neu geladen. **Dann Dennis: „Stop, bei mir scheint die Sonne, warum sagt die Station Regen?“**
- Ursache: `sensor.garden_wetterstation_niederschlag_pro_stunde` ist ein **Ableitungs-Helfer** (derivative, Quelle `sensor.garden_wetterstation_niederschlagsmenge`, Zeitfenster 15 min). Die Regenmenge hat sich zuletzt um 00:44 geändert; der Helfer rechnet nur bei Änderung der Quelle neu und **hing seit 00:44 auf 0,06 mm/h**. Das betraf auch das Wetter-Dashboard und die Handy-Karte. Mein Fehler: In der Vorschau habe ich den Wert als Niesel übernommen und nicht auf Aktualität geprüft.
- Die Helligkeit stimmte: 12:13–12:27 nur 4,6–6 klx (Wolke), danach 10–18 klx (Sonne).
- Behebung nach „Ja“: im Helfer **Maximales Teilintervall 5 min** gesetzt (12:34). Ab 12:40 rechnet er auch ohne neuen Regen neu → 0,00 mm/h. Danach Büro 12:40 und WC 12:41 neu geladen. Alle 7 auf v2.38.6 und verbunden.

## Büro-Display abgedunkelt (19.12. 22:16)
- Auf Dennis' Wunsch (nach „Ja“): `switch.buro_thermostat_automatische_displayhelligkeit` aus, `number.buro_thermostat_displayhelligkeit` fest auf 5 % (vorher automatische Helligkeit, Minimum 10 %).
- Zurückstellen: automatische Helligkeit wieder einschalten. Ist in die geplante Auswertung am 20.12. 09:00 eingetragen.
- Nebenbei geklärt: „Feucht“ in der Shelly-App ist die Nässefläche der Shelly BLU Wetterstation (`binary_sensor.garden_wetterstation_feuchte`). Sie wird auch durch Nebel und Tau nass (Luftfeuchte am Morgen 98–99 %). Heute tagsüber kein Regen gemessen; die Niederschlagsmenge hat sich seit 00:44 nicht verändert. Die wand-card nutzt diesen Sensor nicht.

## Auswertung nach dem Repeater-Tausch (20.12. 08:44, Zeitraum seit 19.12. 08:50 = 23,9 h)
| Display | Trennungen jetzt (gesamt / echte über 15 s) | pro Stunde jetzt | vorher (38 h) | pro Stunde vorher |
|---|---|---|---|---|
| Küche | 49 / 0 | 2,1 | 180 / 14 | 4,7 |
| WZ | 49 / 0 | 2,1 | 165 / 8 | 4,3 |
| Bad | 53 / 1* | 2,2 | 110 / 1 | 2,9 |
| Eingang | 49 / 0 | 2,1 | 96 / 0 | 2,5 |
| KZ | 48 / 0 | 2,0 | 95 / 0 | 2,5 |
| Büro | 48 / 0 | 2,0 | 91 / 0 | 2,4 |
| WC | 48 / 0 | 2,0 | 98 / 0 | 2,6 |

- *Bad: der eine längere Ausfall (08:56, 6 min) und die kurzen Ausflüge auf `/dashboard-handy` (09:01–09:29) gehören zur Einrichtung der zweiten Instanz. Danach keine Abbrüche mehr.
- 2 pro Stunde ist nur noch das geplante Neuladen alle 30 Minuten. **Echte Abbrüche: überall 0** (vorher Küche 14, WZ 8).
- Sender unverändert: FRITZ!Box: Küche, WZ, Bad, WC. Repeater: Büro, KZ, Eingang, Schlafzimmer.
- Büro-Display: automatische Helligkeit um 08:45 wieder eingeschaltet (geprüft). Die geplante Aufgabe für 09:00 habe ich ausgeschaltet, weil schon alles erledigt war.
- 1750E aus HA entfernen: Dennis gefragt, noch offen.
- **1750E aus HA entfernt** (20.12. ~08:50, nach „Ja“): Eintrag `01K83KWGQ7WXCA53Y5XJ4M9K4V` „FRITZ!WLAN Repeater 1750E“ (IP .108, seit dem Tausch nicht erreichbar) gelöscht, mit Gerät und 8 Entitäten. Vorher geprüft: keine Automation, kein Skript und keine Szene nutzte ihn. Danach keine Reste mehr gefunden. Übrig: FRITZ!Box 7590, Repeater 2400, Repeater 3000 (alle geladen), 1600 Outdoor (deaktiviert), alter 7490-Eintrag („ignoriert“).
- Nach dem Entfernen geprüft (08:51): FRITZ!Box 7590, Repeater 2400 und 3000 geladen. Die Geräteerkennung läuft weiter (Tracker zuletzt aktualisiert 08:50:44, Sender unverändert). Wanddisplays auf ihren Ansichten. Übrig sind nur „ignoriert“-Merker ohne Funktion: 1750E (fritzbox) und 7490 (fritz, fritzbox, upnp ×2, dlna). Die bleiben, solange Dennis nichts anderes sagt.

## 20.12. Haus-Kosten: Strom mit Tibber-Werten (handy-blaetter v1.15.6)
- Frage von Dennis: Warum zeigt die Tibber-App 156,02 € (360,19 kWh) für Dezember, das Haus-Kosten-Fenster aber nur 145,75 €?
  - Tibber-Sensor `sensor.stadtvilla_monatliche_kosten` meldet 148,65 € für dieselben 360,19 kWh. Die App liegt 7,37 € darüber, wahrscheinlich wegen fester Monatsgebühren (nicht nachprüfbar).
  - Die HA-eigene Rechnung `sensor.stromkosten_haus_*` (Riemann-Integral über `sensor.stromkosten_haus_rate` = Netzbezug × Preis, YAML, nicht im Repo) liegt 2–3 % darunter, z. B. heute 10,4 kWh / 3,85 € gegenüber Tibber 10,75 kWh / 3,99 €.
  - Der Tibber-Monatswert wird einmal pro Stunde aktualisiert (ca. :17 oder :24 nach der vollen Stunde) und enthält den laufenden Tag.
- **Eingespielt nach „Ja“** (Vorschau `vorschau/haus-kosten-tibber-v1.15.6.png`):
  - handy-blaetter **v1.15.6**: neue optionale Einstellung `costs.power: {today, month, amount}`. Ist sie gesetzt, nimmt die Strom-Kachel im Haus-Kosten-Fenster heute, Monat und kWh daraus, sonst wie bisher aus `report`. Hash 830a7e15…, 77.467 B.
  - In dashboard-handy und dashboard-haus (`views[0].cards[0].costs.power`) eingetragen:
    - today: `sensor.tibber_pulse_stadtvilla_kumulierte_kosten`
    - month: `sensor.stadtvilla_monatliche_kosten`
    - amount: `sensor.tibber_pulse_stadtvilla_kumulierter_verbrauch`
  - Dashboard-Hashes: handy cd49bcc7e62a3e94, haus 870f9339a77892d4.
- Unverändert: „gestern“, „Vormonat“, die 7-Tage-Balken und das Fenster „Strom-Details“ (`report`) rechnen weiter mit den HA-eigenen Sensoren. Tibber liefert in HA keine Tageswerte der Vergangenheit.
- ~~Auffällig: Tagesstatistik 19.12. nur 3,68 €~~ → **Fehlalarm, von mir falsch abgelesen.** Die Statistik-Zeitstempel sind UTC: Start 1797721200000 ist der **20.12.** 00:00 Berlin (3,68 € = heute bis 17 Uhr). Der 19.12. (1797634800000) hat 8,332 €, das passt zu `last_period`. Zuordnung: 17.12. 5,66 · 18.12. 6,52 · 19.12. 8,33. Die Karte rechnet richtig. Nur die Vorschau-Testdaten waren um einen Tag verschoben; das betraf nur die 7-Tage-Balken im Vorschaubild.
- Neu geladen: Tablet SZ 17:41 (kein Pfadwechsel zu sehen), iPad mini 17:41:53. Das iPhone war nicht verbunden und lädt beim nächsten Öffnen. Im Log keine Fehler.
- Zurück: `costs.power` in beiden Dashboards löschen. Der Code bleibt dann wirkungslos.
- Hinweis: `dashboards/handy.yaml` und `haus.yaml` im Repo sind ältere Stände, schon ohne `costs:` vom 11.12. Nicht nachgezogen.
- iPhone bestätigt (Dennis, 20.12. abends): Strom-Kachel zeigt 148,65 € (Tibber-Monatswert). Tablet SZ noch nicht bestätigt.

## 21.12. Büro-Schoner mit PV-Seite – verworfen
- Wunsch: Der Büro-Schoner soll wechseln und PV zeigen. Entwurf wand-card v2.39.0: neue Einstellung `ss_energy`, Wetter und PV im Wechsel alle 20 s. Die PV-Seite zeigt PV jetzt, heute gegenüber Solcast-Prognose, Haus, Akku, Netz und morgen erwartet. Vorschau `vorschau/schoner-buero-pv-v2.39.0.png`.
- Dennis: „Nein danke, wir lassen es“. **Nichts eingespielt**, Server und Repo bleiben auf v2.38.6. Der Entwurf lag nur im Scratchpad.
- Zweiter Entwurf (21.12.): eigene bildschirmfüllende PV-Live-Seite mit Energiefluss Sonne/Haus/Akku/Netz und laufenden Punkten, im Wechsel mit dem Wetter. Vorschau `vorschau/schoner-buero-pv-seite-v2.39.0.png`. Dennis: „Nein, wir lassen alles so“. **Nicht eingespielt**, alles bleibt auf v2.38.6.

## 24.12. – Schoner-Strompreisdiagramm mit Preisen für morgen (handy-blaetter v1.16.0)
- Wunsch Dennis: Sobald Tibber (ab ca. 13 Uhr) die Preise für morgen liefert, sollen sie im Strompreis-Diagramm des Bildschirmschoners (Tablet/iPad, `ssPrice`) erscheinen.
- Umsetzung: `ssPrice` liest aus `outlook_quarters` (bzw. `outlook_hours`) heute **und** morgen. Morgen wird erst gezeigt, wenn ≥ 80 Viertelstunden (bzw. ≥ 20 Stunden) da sind. Dann: beide Tage nebeneinander, Trennstrich bei Mitternacht, Achse 0·6·12·18·0·6·12·18·24 Uhr, darunter HEUTE / MORGEN, Titel „Strompreis heute + morgen · je ¼ Std.“, Spanne und Farben über beide Tage. Der Ring „… für heute“ bleibt nur auf heute bezogen. Ohne Morgen-Daten ist das Diagramm unverändert (Bildvergleich identisch).
- Vorschau: `vorschau/schoner-strompreis-morgen-v1.16.0.png` (morgen = Testwerte, heute = echte Preise vom 24.12.).
- Am 24.12. um 13:55 hatte Tibber noch keine Preise für morgen geliefert (`binary_sensor.stadtvilla_morgige_daten_verfugbar` = off, keine Fehler im Log). Wahrscheinlich wegen Heiligabend.
- Eingespielt 24.12.: Ressource `cb37bfa41a3249a693ca662d394c03a7`, Hash `c51aea39b4d7249fc5e666fb99c65c1b8e2a347278fec942444b92b71f616713`, 79.210 B. Repo = Server. Tablet SZ und iPad nacheinander per browser_mod neu geladen, keine Fehler im Log.
- 24.12. 14:30: Foto von Dennis bestätigt, dass die Preise für morgen da sind und das Diagramm auf dem Tablet beide Tage zeigt (Titel „heute + morgen“, Trennstrich, HEUTE/MORGEN, 16–35 ct). Morgen (25.12.) ist durchgehend teuer, am günstigsten um 4 Uhr mit 28,4 ct.

## 25./26.12. – wand-card v2.38.7: Schoner ab 23 Uhr wieder vollständig
- Dennis' Fotos (23:05/23:06): Temperatur, Wettertext, Hinweis und der Kasten „Drinnen“ (Raumtemperatur und Luftfeuchte) fehlten, nur die Windrose war zu sehen. Auf dem WC war der Klo-Weisheit-Kasten nur ein schmaler Streifen.
- Ursache: Ab 23 Uhr (bis 5 Uhr) bekommt `.ss.dim .wrap` den Filter `filter:brightness(.55)`. Ein Filter macht `.wrap` zum Bezugsrahmen für die absolut positionierten Kinder. Nachts hatte `.wrap` aber keine eigene Position und deshalb die Höhe 0, denn nur `.ss:not(.nt) .wrap` hatte `inset:0`. Alles, was mit `bottom` platziert ist (`.now`, `.hn`, `.ia`, `.nw`), rutschte deshalb nach oben aus dem Bild bzw. schrumpfte. Was mit `top` platziert ist (Uhr, Mond, Windrose), blieb stehen.
- Korrektur: `.ss .wrap{position:absolute;inset:0;…}` gilt jetzt immer. Vor 23 Uhr ist das Bild unverändert.
- Vorschau: `vorschau/schoner-nacht-dimmen-v2.38.7.png`.
- Eingespielt: Ressource `4c527eff4d324cca88aaeba3943f1d31`, Hash `70598887ad518730e2e1e0abbb8b674f845c5621cf16240524aed002f99dd831`, 73.928 B. Repo = Server. Alle 7 Displays nacheinander im Abstand von je 20 s per browser_mod neu geladen.
- Büro-Helligkeit (Korrektur meiner Vermutung): Kein Fehler. Die Automation `automation.buro_wanddisplay_nachtabdunklung` („Büro Wanddisplay - Nachtabdunklung“) schaltet jeden Tag um 20:00 die automatische Helligkeit aus und setzt die Helligkeit auf 2. Um 06:30 schaltet sie die Automatik wieder ein. Meine Abfrage um 23:07 fiel in diese Nachtphase. Am 26.12. war die Automatik schon seit 06:30 wieder an, mein Einschalten auf Dennis' Wunsch hat also nichts verändert. Die Automation bleibt, wie sie ist.

## 27.12. – Wanddisplays nach HA-Neustart 08:25:51
- Home Assistant ist um 08:25:51 neu gestartet (nicht durch mich). Danach haben die Seiten auf Küche, WZ, Büro und WC nicht wieder verbunden. Die Geräte selbst waren online. Um 08:35 hat die Automation „Wanddisplays: Prüfung nach HA-Start“ eine Meldung geschickt.
- Meine `browser_mod.refresh`-Aufrufe um 08:34–08:35 haben nichts bewirkt, weil `refresh` nur bei verbundenen Seiten ankommt. Erkenntnis: Ist eine Seite getrennt, die Shelly-Neustart-Taste nehmen (`button.shellywalldisplay_<mac>_reboot`).
- Neu gestartet: WZ 08:37, Küche 08:37, WC 08:38, jeweils mit 30 s Abstand. Wieder verbunden: WZ 08:38:32, Küche 08:39:03, WC 08:39:41.
- Büro war um 08:41 noch getrennt. Auf Dennis' Wunsch um 08:42:30 neu gestartet (`button.shellywalldisplay_000822d8f919_reboot`), wieder verbunden um 08:43:50. Damit sind alle 7 Displays wieder da.
- ha-mcp verlangt jetzt auch für `ha_call_service` einen `BestPracticeKey` (aus `references/device-control.md`).

## 28.12. – Etagen-Ansicht ohne Freiflächen (handy-blaetter v1.17.0)
- Wunsch Dennis (Fotos vom Tablet): Auf den Seiten Obergeschoss, Erdgeschoss und Garten sollen die Kacheln den Bildschirm ganz ausfüllen, ohne leere Flächen.
- Umsetzung in `handy-blaetter.js`, weil `handy-card.js` mit 127.896 B fast an der Grenze von 128.000 B liegt. `HandyBlaetter()` hängt sich an `handy-floor.render` (`flFit`). Auf breiten Bildschirmen im Querformat (≥ 1000 px) bekommt `#w` die Klasse `fl`: Höhe 100vh, Raster mit Zeilen `auto repeat(n,1fr)`, Kacheln auf 1–3 Reihen gleichmäßig verteilt (5 → 3+2, 7 → 4+3), Spaltenzahl = kgV der Reihenlängen, jede Kachel spannt `L/k` Spalten. Dazu größere Schrift, Symbole und Lichtknöpfe. Bei einem Fenster-Resize wird neu berechnet. Auf dem iPhone ist die Ansicht unverändert (Bildvergleich identisch).
- Vorschau: `vorschau/etagen-ausgefuellt-v1.17.0.png`.
- Eingespielt: Ressource `cb37bfa41a3249a693ca662d394c03a7`, Hash `575f8ad9049fd8bfd999f6e715743122ba925f99142d5992a9757f1d7f6addc2`, 81.893 B. Repo = Server. Tablet SZ und iPad mini nacheinander neu geladen. Das iPad hat um 11:58:13 neu geladen. Beim Tablet SZ ändert sich `browser_path` beim Neuladen nicht, deshalb konnte ich es nicht überprüfen. Keine Fehler im Log.
- v1.17.1 (28.12.): Dennis' Foto vom Garten zeigte, dass die untere Reihe hinter die Navigationsleiste lief, weil `100vh` auf dem iPad größer ist als der sichtbare Bereich und 92 px Abstand nicht reichten. Jetzt misst `flFit` beim Zeichnen: Höhe = `innerHeight` − Oberkante von `#w`, Abstand unten = Abstand der `.nav`-Oberkante vom unteren Rand + 12 px. In der nachgebauten Ansicht (1180×820 und 1133×744) enden die Kacheln genau 12 px über der Leiste. Ressource-Hash `9063ae034e85fc13a9c8d1232d31e195001a7e029f1ff7dc4c4936984d33b7fe`, 82.402 B, Repo = Server. Tablet SZ und iPad mini nacheinander neu geladen.

## 31.12. – Etagen mit Raumfotos (handy-blaetter v1.18.0) und neue Bewässerungsseite (bewaesserung-card v1.0.0)
- Wunsch Dennis (Fotos EG/OG/Garten/Bewässerung): Es geht um die Optik, nicht um die Bedienung. Ein Grundriss-Entwurf wurde abgebrochen („Stop“). Gewünscht sind stattdessen die Raumfotos wie unter Einstellungen → Bereiche. Freigabe: „Ja, setz es so um“.
- Etagen (`handy-blaetter.js` v1.18.0): Im gefüllten Tablet-Modus (`.fl`, ab 1000 px quer) holt `flPic` das Foto aus `hass.areas[...].picture`. Zuordnung: zuerst `picture:` am Raum, dann `area:`, sonst der Bereich mit gleichem Namen (WC = Bereich `bad` mit dem Namen „WC“). Bei den Garten-Kacheln gilt: Pool → Bereich `pool`, sonst `garden`. Darüber liegt ein dunkler Verlauf. Der Name steht unten, die Temperatur groß oben rechts, „heizt“ als orange Pille darunter, Licht an = warmer Rahmen und gefüllter Knopf. Ohne Foto und auf dem Handy bleibt alles wie vorher (Bildvergleich identisch). Ressource `cb37bfa41a3249a693ca662d394c03a7`, Hash `ddf7b08f6083d902ae456c34988fcf83dcb0b57a1809ff48da0b1f7d3049d945`, 84.809 B. Repo = Server.
- Bewässerung: neue Ressource `www/bewaesserung-card.js` (`79897bdad7f54edc9de3876be9ad895b`, Hash `c4b690af870a2ab73dab897e5c305d9e25c9b116dd69c1218ae12ff8c1e1795c`, 11.267 B). Sie ist eine eigene Datei, weil `raum-card.js` mit 127.954 B voll ist. Links ein Gartenfoto mit den Knöpfen „Garten“ und „Zeitpläne“ (`/hunter-bewasserung`), die Empfehlung (`sensor.bewasserung_empfehlung`) und eine Infokarte (läuft gerade, außen °C/%, Regen nächste Stunde, Automatik X von 11 Zonen, Hunter verbunden). Rechts große Kacheln für die Brunnenpumpe und 11 Zonen. Jede Kachel zeigt die Dauer (`input_number.zone_dauer_<z>`, Antippen öffnet den Regler), „diese Woche N Min.“, einen grünen Punkt für Automatik an und einen Start-Knopf. Start schaltet `switch.<z>_manuelle_bewasserung`, das Abschalten nach der Dauer übernimmt weiter die bestehende YAML-Automation (unverändert). Eine laufende Zone ist blau und zeigt „noch X von Y Min.“, einen Balken und einen Stopp-Knopf.
- Dashboard `dashboard-haus`, Ansicht `bewaesserung`: Die `raum-card` wurde durch `custom:bewaesserung-card` ersetzt. Die alte Ansicht ist gesichert in `sicherung/haus-bewaesserung-view-vor-bewaesserung-card.json`. Neuer Dashboard-Hash `0219b6b556c8b0f1`.
- Vorschau (nachgebaut mit Platzhalterfotos): `vorschau/etagen-fotos-v1.18.0-eg.png`, `vorschau/etagen-fotos-v1.18.0-garten.png`, `vorschau/bewaesserung-card-v1.0.0.png`.
- Tablet SZ und iPad mini nacheinander (20 s Abstand) per browser_mod neu geladen.
- v1.18.1 (31.12.): Dennis' Fotos vom Tablet zeigten bei allen Fotokacheln einen hellen Rand unten. Ursache war vermutlich, dass die Verlaufsebene (`::before`) und das Foto auf dem iPad um Bruchteile eines Pixels verschieden gerundet werden. Jetzt sind Verlauf und Foto ein gemeinsamer Hintergrund (`background-origin:border-box`), die `::before`-Ebene ist entfernt. Außerdem: Pfeil hinter dem Raumnamen auf Fotokacheln ausgeblendet, „heizt“ sitzt direkt unter der Temperatur (`gap:2px`, `line-height:1`). Handy-Ansicht identisch. Ressource-Hash `dc2aec7916aa573109250b201902004e7dc35575e1f9122932b6dcacc86b7378`, 84.915 B, Repo = Server. Vorschau `vorschau/etagen-fotos-v1.18.1-eg.png`. Tablet SZ und iPad mini nacheinander neu geladen.
- Bewässerung v1.1.0 (31.12.): Nach Dennis' Foto vom Tablet (viel Leerfläche, alles sehr blau, „Nebeneinga…“ abgeschnitten, „Pausieren“ gelb) umgestaltet:
  - Farben neutral dunkelgrau: Seite `#111317`, Spalte `#1b1e24`, Kacheln `#1f232a`.
  - Minuten pro Start stehen groß (44 px) in der Kachelmitte, Antippen öffnet weiter den Regler. Darunter „pro Start“ bzw. „· Automatik aus“. Unten Wochenlaufzeit („N Min. / Woche“) und ein Start-Knopf.
  - Pumpe zeigt groß die Watt. Eine laufende Zone zeigt groß „X Min. übrig“, „von Y Min. · läuft“ und einen Balken.
  - Namen über 10 Zeichen in 14 px.
  - Empfehlung: pausieren/aussetzen = rot mit „Automatik setzt aus“, reduzieren = gelb mit „kürzere Laufzeiten“, normal = grün. Jeweils mit farbigem Rand links.
  - Neu links: Regenkarte mit 60 Minutenbalken aus `input_text.regen_nowcast_verlauf` (Ziffer 0–9) und „Regen in X Min.“ aus `input_number.regenbeginn_in_minuten` bzw. „kein Regen erwartet“. Darunter die Wochenübersicht (Summe und die fünf Zonen mit der längsten Laufzeit, sonst „noch keine Zone gelaufen“).
  - Neue Kartenoptionen `rain_trend` und `rain_start`, im Dashboard ergänzt (Hash `fb60cd855498605a`).
  - Ressource `79897bdad7f54edc9de3876be9ad895b`, Hash `756deef6a3eb895c9283f1b42f6976d19a83d2080f6e7f6dbba16a6b5d0ce821`, 14.198 B, Repo = Server. Vorschau `vorschau/bewaesserung-card-v1.1.0.png`. Tablet SZ und iPad mini nacheinander neu geladen.
- v1.18.2 und WC-Licht (31.12.): Laut Dennis' Foto fehlte beim WC der Lichtknopf und die Birne saß nicht mittig.
  - WC: Im Raum „WC“ war kein Licht eingetragen. Ergänzt wurde `lights: [switch.shellyplus1pm_d4d4da7cb368]` (Shelly „Licht Beleuchtung“) in `dashboard-haus` (Erdgeschoss, neuer Hash `7339a8ddf1833fe8`) und `dashboard-handy` (Hash `b83aa0fddce42ad3`). Das Sicherheitsnetz (max. 10 Minuten) bleibt unverändert.
  - Birne: `.fl .rm .lb2 ha-icon` setzte nur `--mdc-icon-size:32px`, das `<ha-icon>` behielt aber die Breite/Höhe von 20 px aus `P_icon`. Das Symbol ragte deshalb nach rechts unten heraus. Jetzt gilt auch `width/height:32px`. Ressource-Hash `d4bc289a0d34ef3825859c41ebc674c1456a507f11c945974ec941c3c62b72b0`, 84.993 B, Repo = Server. Tablet SZ und iPad mini nacheinander neu geladen.

## HWR: rechte Kachel neu (Raum-Zähler v1.0.0) – 31.12.2026
- Wunsch: Handy unverändert, auf dem Tablet links alles wie bisher; nur die rechte Kachel neu mit Licht, Steckdosen und Übersicht Strom/Gas/Wasser.
- Neue Ressource `www/raum-zaehler.js` (ID `a89b18d996d4443999c993d5ecf3aecd`, Hash `934ca5df…7d4e9b`, 10.227 B), erweitert `raum-card` per Patch (raum-card.js ist voll). Greift nur im Tablet-Querformat (`.pn`-Panel) und nur bei Karten mit `meters`/`leaks`.
  - Licht & Steckdosen als eine Reihe großer Kacheln (Überschrift „Licht & Steckdosen“).
  - „Verbrauch heute“: Strom/Gas/Wasser mit heute + Kosten, Live-Wert, Stundenverbrauch der letzten 24 h (Recorder-Statistik `change`, alle 10 Min.), Monat mit Budgetbalken, Zählerstand.
- HWR-Ansicht (dashboard-haus, Pfad `hwr`): nur `meters` ergänzt (Gas-Budget 128 €, Wasser 68,5 €, Wasser in Litern). Neuer Hash `ba914c580f757819`. Sicherung: `sicherung/haus-hwr-view-vor-raum-zaehler.json`.
- Vorschau: `vorschau/hwr-raum-zaehler-v1.0.0.png`. Tablet SZ und iPad mini nacheinander neu geladen.
- Verworfen: große Zählerkacheln mit leerer Mitte („Bitte anders“) und die eigenständige Technik-Zentrale (sollte links und Handy nicht ändern).
