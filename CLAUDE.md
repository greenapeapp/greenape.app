# Projektnotizen für Claude

Antworte auf Deutsch in Schweizer Schreibweise (ss statt ß). Der Besitzer ist kein Programmierer: kurz erklären, keine Fachwörter ohne Erklärung.

Die App heisst **greenape.app**, das Boot «Grüäne Aff» (Schriftzug am Rumpf bleibt).

## Aufbau
- `index.html`: Hülle der App mit den Seiten Simulator, Köder (Garage), Tipp, Crew und Boot. Reines JavaScript, three.js 0.147 von jsDelivr. Kein Build.
- `sim.html`: 3D-Schleppsimulator, läuft als iframe in `index.html`. Braucht zusätzlich OrbitControls und fflate von jsDelivr. Austausch per `postMessage` mit `app:'greenape'`: Simulator meldet `state`, die Hülle schickt `mount` (Köder an Rute) und `pick` (Rute zeigen).
- Köder, Crew, Checkliste und Notizen: `START` in `index.html`, gespeichert in localStorage unter `greenape-entwurf2` (Namen nicht ändern, sonst sind erfasste Daten weg). Eigener Song in IndexedDB.
- `solve()` (in beiden Dateien, immer gleich halten): Schnurstatik, vom Köder aufwärts integriert (Gewicht, Tauchkraft, Quer- und Längswiderstand der Schnur). `c` ist der Abgleichfaktor pro Köder.
- `PLAN` in `sim.html`: Montage mit 8 Ruten und Tiefseerolle. `GEO`: Uferlinie und Rundkurse aus dem npm-Paket `swiss-maps`, Jahrgang 2026. Das Tiefenraster des Obersees wird beim Start aus dem Uferabstand gerechnet.
- Koordinaten: LV95. Boot im Bild: x vorn, y oben, z rechts.
- Einstellungen in localStorage, importierte Tiefenkacheln in IndexedDB.

## Annahmen, noch nicht bestätigt
- Ködergewichte, Widerstand, Tauchkraft, Schnur 0,25 mm, Rollenblei 2 kg, Draht 0,6 mm, Boot 5,8 x 1,9 m
- Obersee-Tiefen: Schätzung (max. 48 m, Mittel 23 m). swissBATHY3D endet bei Rapperswil.
- Die berechneten Tiefen der Köder mit Blei liegen deutlich unter den Planwerten. Mit der Tiefenprobe nachmessen.

## Nächste Schritte
1. Handy-GPS auf dem Wasser testen
2. Als App auf den Startbildschirm legen und offline nutzbar machen
3. Echte Obersee-Tiefen beschaffen oder mit dem Echolot aufzeichnen
4. Echolot live (Humminbird APEX, NMEA 0183 oder NMEA 2000 über ein kleines Gerät an Bord per WLAN). Zuerst klären, ob das APEX die Tiefe ausgibt. Eine https-Seite darf keine unverschlüsselten Geräte im Bordnetz ansprechen, das muss die Lösung berücksichtigen.

Nie Passwörter, Schlüssel oder private Daten ins Projekt legen, es ist öffentlich.
