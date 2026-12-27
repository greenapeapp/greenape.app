# Projektnotizen für Claude

Antworte auf Deutsch in Schweizer Schreibweise (ss statt ß). Der Besitzer ist kein Programmierer: kurz erklären, keine Fachwörter ohne Erklärung.

Die App heisst **greenape.app**, das Boot «Grüäne Aff» (Schriftzug am Rumpf bleibt).

## Aufbau
- `index.html`: Hülle der App mit den Seiten Simulator, Köder (Garage), Tipp, Crew und Boot. Reines JavaScript, three.js 0.147 von jsDelivr. Kein Build.
- `sim.html`: 3D-Schleppsimulator, läuft als iframe in `index.html`. Braucht zusätzlich OrbitControls und fflate von jsDelivr. Austausch per `postMessage` mit `app:'greenape'`: Simulator meldet `state`, die Hülle schickt `mount` (Köder an Rute) und `pick` (Rute zeigen).
- Crew als Game-Seite: `figur()` baut die 3D-Charaktere, Auswahl in `CHO` (Formen) und `CHC` (Farben). `D.crew` Namen, `D.fig` Aussehen, `D.boxes` Köderboxen (`o` = Besitzer). Jeder Köder liegt in genau einer Box (`l.b`), `l.o` folgt dem Besitzer der Box. `norm()` ergänzt alte Daten. Köder- und Crew-Seite teilen sich eine 3D-Leinwand, `fit()` hängt sie um.
- Bootsunterlagen (PDFs, Fotos): IndexedDB `greenape-unterlagen`, auf Wunsch pro Datei mit der Crew geteilt (`ulSync()`): Firestore-Sammlungen `unterlagen` (Angaben) und `unterlagen_teile` (Inhalt in Stücken zu 900 KB), höchstens 10 MB pro Datei. Ohne Häkchen oder Knopf «Mit der Crew teilen» nie hochladen. **Nie ins Projekt legen**, sie enthalten persönliche Angaben. Anzeige mit pdf.js 3.11.174, `isEvalSupported:false` muss bleiben (Sicherheitslücke).
- Köder, Crew, Checkliste und Notizen: `START` in `index.html`, gespeichert in localStorage unter `greenape-entwurf2` (Namen nicht ändern, sonst sind erfasste Daten weg). Eigener Song in IndexedDB.
- Fotos: IndexedDB `greenape-fotos`, in localStorage steht nur ein Kürzel `db:…` (`schreib()`, `fehlt`).
- Gemeinsamer Speicher: Firebase-Projekt `greenape-app`, Firestore in Zürich, Gratistarif Spark (nie auf Blaze wechseln ohne Rückfrage). Sammlung `teile`, ein Eintrag pro Person, Box, Köder, Rute, Häkchen und Notiz (`flach()`). `abgleich()` vergleicht hier, Server und `basis` (letzter gemeinsamer Stand, localStorage `greenape-abgleich`). `D.pid` sind feste Kennungen der Personen. Der Song wird nie hochgeladen.
- Anmeldung mit E-Mail und Passwort, bewusst ohne Google-Anmeldung (dort wäre eine private Adresse öffentlich). Selber registrieren ist gesperrt, Konten legt nur der Besitzer in der Firebase-Konsole an. Regel: Lesen und Schreiben nur mit Anmeldung. **Registrierung nie öffnen, sonst kommt jeder an die Daten.** Die Firebase-Angaben in `index.html` sind nicht geheim.
- Startseite `#start` (`startSeite()`): kommt bei jedem Öffnen. Ohne Konto mit Anmeldung (bewusst kein Weg daran vorbei), sonst mit «Los geht’s». Die Anmeldung merkt sich Firebase auf dem Gerät.
- `sw.js`: Offline-Speicher. **Bei jedem Hochladen `VERSION` ändern**, sonst bekommen die Handys die neue App nicht. Auf der Startseite übernimmt die App eine neue Version von selbst, sonst fragt sie mit «Neu laden». Neue Dateien, Bibliotheken oder Schriften dort in die Listen eintragen. Lokal ausgeschaltet, zum Testen `?sw` an die Adresse hängen (in Edge oder Chrome, der eingebaute Browser von Claude kann es nicht).
- `manifest.webmanifest` und `icons/`: Name und Symbol für den Startbildschirm. Installieren und Offline-Status stehen auf der Seite Boot.
- `solve()` (in beiden Dateien, immer gleich halten): Schnurstatik, vom Köder aufwärts integriert (Gewicht, Tauchkraft, Quer- und Längswiderstand der Schnur). `c` ist der Abgleichfaktor pro Köder.
- `PLAN` in `sim.html`: Montage mit 8 Ruten und Tiefseerolle. Ruten 1 bis 6 laufen mit Brettchen (`br` an/aus, `bl` Schnur bis zum Brettchen, `o` nur noch Rutenspitze), vorne am weitesten draussen (15, 10, 5 m, Angabe des Besitzers). `L` zählt dort ab Brettchen. Winkel in `brWinkel()`. `ver:4` stellt alte Einstellungen einmalig um. `GEO`: Uferlinie und Rundkurse aus dem npm-Paket `swiss-maps`, Jahrgang 2026.
- `tiefen.js`: Seetiefen für Zürichsee und Obersee, Raster 25 m, gepackt (Differenzen, Deflate, Base64), Auspacken in `sim.html` bei `rasterDepth()`. Quelle swisstopo, Angabe «© swisstopo» muss sichtbar bleiben. Zürichsee: swissBATHY3D (2014). Obersee: Tiefenlinien alle 10 m aus Swiss Map Vector 25 (2026, Blätter 226 und 236, Ebene `T55_DKM25_TIEFENLINIE`, Tiefe = 406 minus Höhe) plus Tiefenpunkte, dazwischen gerechnet. Selber geladene Kacheln haben Vorrang.
- Koordinaten: LV95. Boot im Bild: x vorn, y oben, z rechts.
- Einstellungen in localStorage, importierte Tiefenkacheln in IndexedDB.

## Annahmen, noch nicht bestätigt
- Zugkraft der Brettchen (`BZ`, `BW`), Heckruten ohne Brettchen
- Ködergewichte, Widerstand, Tauchkraft, Schnur 0,25 mm, Rollenblei 2 kg, Draht 0,6 mm, Boot 5,8 x 1,9 m
- Obersee-Tiefen: aus der Landeskarte gerechnet (max. 48 m, Mittel 21 m). Im Zürichsee weichen dieselben Kartenlinien meist weniger als 3 bis 4 m von der Vermessung ab, im Obersee ist das nicht nachgemessen. Eine genaue Vermessung gibt es dort nicht.
- Die berechneten Tiefen der Köder mit Blei liegen deutlich unter den Planwerten. Mit der Tiefenprobe nachmessen.

## Ziel
Die App soll sich wie ein Game anfühlen: eigene Charaktere, Köderboxen zum Auswählen, immer sichtbar, was wirklich in den Boxen ist.

## Nächste Schritte
1. Handy-GPS auf dem Wasser testen
2. Startbildschirm und Offline-Nutzung auf dem echten Handy testen (gebaut am 27.12.2026)
3. Obersee-Tiefen auf dem Wasser mit dem Echolot vergleichen
4. Echolot live (Humminbird APEX, NMEA 0183 oder NMEA 2000 über ein kleines Gerät an Bord per WLAN). Zuerst klären, ob das APEX die Tiefe ausgibt. Eine https-Seite darf keine unverschlüsselten Geräte im Bordnetz ansprechen, das muss die Lösung berücksichtigen.
5. Abgleich mit echten Konten auf zwei Handys testen (gebaut am 27.12.2026, bisher nur mit nachgebautem Server geprüft)
6. Kleines Chatfenster mit Claude auf der Seite Tipp, das Standort, Bedingungen und die Köder in den Boxen kennt. Der geheime API-Schlüssel darf nicht in die App, es braucht eine geschützte Zwischenstelle. Vor Kosten den Besitzer fragen.

Nie Passwörter, Schlüssel oder private Daten ins Projekt legen, es ist öffentlich.
