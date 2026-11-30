# Raum-Karte – Kommentare aus dem Quelltext

Die Karte liegt als Inline-Ressource in HA (Grenze 128 KB). Deshalb sind die Zeilenkommentare (ab v1.24.0) hier ausgelagert.

- Langes Drücken auf eine Kugel, einen Spot oder eine Pendelleuchte öffnet den Farbdialog genau dieser Lampe
- Rollladen-Bild: senkrecht ziehen setzt die Position, beim Loslassen wird sie gesendet
- Zurück: kam man aus einem anderen Dashboard (?from=…, z. B. iPhone-Dashboard), dorthin zurück
- ---------- Hero ----------
- Lichtschalter (switches ohne `keep`) zählen im Kopf wie Lichter
- Außenbereich (floor Garten oder outdoor: true): kein Lüften-Hinweis
- ---------- Licht ----------
- Leuchten als Bild: 'globes' (Pendel mit Glaskugeln), 'bar' (Balken mit Up- und Downlight), 'spots' (Einbaustrahler in der Decke), 'pendants' (Pendelleuchten an einer Deckenschiene), 'lantern' (Laterne mit Glühbirnen, optional `socket`), 'nightstands' (zwei Rattan-Nachttischlampen am Bett), 'go' (Hue Go hinter dem Fernseher, `side: left|right`, sonst mittig), 'ceiling' (flache Rattan-Deckenleuchte, auch für switch.*, optional `power`), 'panel' (LED-Deckenpanel, `shape: square` für quadratisch), 'mirror' (Spiegelschrank mit LED-Leiste), 'door' (Haustür mit zwei Wandleuchten, `bulbs` links/rechts, optional `socket` für den Strom-Schalter); ohne `entity` wirken Schalter, Helligkeit und Farbe auf alle `bulbs`
- Zwei Nachttischlampen (Rattan-Korb auf Holzfuß) links und rechts vom Bett
- Flache Rattan-Deckenleuchte von unten gesehen: Geflecht leuchtet, Strahlenmuster an der Decke, Glühbirne in der Öffnung; geht auch mit einem Schalter (switch.*)
- Deckenschiene mit schwenkbaren Strahler-Köpfen (z. B. 3er-Spotbalken); jeder Kopf = eine Lampe aus `bulbs`
- Dartscheibe mit Wandstrahler darüber (geht mit switch.* oder light.*)
- LED-Streifen um einen Türrahmen und an der Fußleiste (geht mit switch.* oder light.*); ohne Farbe bunte Pastell-LEDs
- Rechteckiges LED-Deckenpanel (z. B. Hue Surimu), schräg von unten gesehen
- Spiegelschrank mit drei Türen und LED-Leiste oben (Licht nach oben an die Wand und nach unten auf den Spiegel)
- Haustür mit zwei Wandleuchten links und rechts (Lichtkegel nach oben und unten)
- Hue Go (Halbkugel) hinter dem Fernseher – leuchtet die Wand an
- Ohne Gruppen-Entität, aber mit mehreren Lampen: virtuelle Gruppe (Schalten, Helligkeit und Farbe wirken auf alle)
- Farbtupfer für eine Lampengruppe: Weißtöne (Farbtemperatur) und Farben, je nachdem was die Lampe kann
- ---------- Szenen ----------
- ---------- Rollläden ----------
- Rollladen als Bild: Fenster/Tür mit Blick nach draußen (Tag/Nacht), Panzer mit Lamellen; auf dem Fenster ziehen setzt die Position
- ---------- Luftreiniger ----------
- ---------- Mähroboter ----------
- Zeitplan
- Wartung
- ---------- Medien ----------
- Musik-Player im Stil "Jetzt läuft": Cover, Titel, Fortschritt, Steuerung, Lautstärke, Favoriten
- Fernseher mit Receiver: großes Sendungsbild (16:9) vom Receiver, Sender, Titel, Steuerung, Lautstärke, Apps
- Sky-Q-Fernbedienung (remote über sky_remote) nutzt eigene Befehlsnamen
- Samsung-Fernbedienung (remote_type: samsung) nutzt KEY_-Codes
- ---------- Strom ----------
- ---------- Status ----------
- ---------- Klimaverlauf ----------
- Neue Leuchten v1.24.0: 'spotbar' (Deckenschiene mit schwenkbaren Strahler-Köpfen, `bulbs`, optional `angles`), 'dart' (Dartscheibe mit Wandstrahler, switch/light), 'ledframe' (LED-Streifen um Türrahmen und Fußleiste, switch/light; ohne Farbe bunte Pastell-LEDs)
