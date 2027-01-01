#!/bin/bash
# Baut das ganze Paket für greenape.app: die Website (Ordner website) und die App unter /start, mit Videos, Seen und Android-App.
# Cloudflare Pages holt das Projekt nach jedem Hochladen bei GitHub ab und startet «bash werkzeug/paket.sh dist». Von Hand: bash werkzeug/paket.sh ZIELORDNER (muss neu sein)
set -e
R="$(cd "$(dirname "$0")/.." && pwd)"; Z="$1"
[ -n "$Z" ] && [ ! -e "$Z" ] || { echo "Zielordner fehlt oder ist schon da"; exit 1; }
mkdir -p "$Z/start" "$Z/bilder"
cp "$R/website/index.html" "$R/website/sprachen.js" "$R/website/404.html" "$Z/"; cp "$R"/website/bilder/* "$Z/bilder/"
git -C "$R" -c core.autocrlf=false archive HEAD | tar -x -C "$Z/start"
(cd "$Z/start"; rm -rf website werkzeug .github .gitattributes .gitignore CLAUDE.md README.md zwischenstelle; rm -f ./*-test.html)
# Cloudflare leitet sim.html auf sim um. Ein iframe darf umgeleitete Antworten nicht aus dem Speicher bekommen, darum in sw.js neu verpacken
perl -0pi -e 's|  await cache\.addAll\(APP\.map\(u => new Request\(u, \{ cache: .reload. \}\)\)\);|  await Promise.all(APP.map(async u => {\n    const r = await fetch(new Request(u, { cache: "reload" }));\n    if (!r.ok) throw new Error(u + " " + r.status);\n    await cache.put(u, r.redirected ? new Response(await r.blob(), { headers: r.headers }) : r);\n  }));|' "$Z/start/sw.js"
grep -q 'r.redirected' "$Z/start/sw.js" || { echo "sw.js liess sich nicht anpassen"; exit 1; }
# Eine fertige Seite pro Sprache, dazu Seitenliste und Regeln für Suchmaschinen
perl "$R/werkzeug/sprachseiten.pl" "$Z"
printf '%s\n' '/start/app/*.apk' '  Content-Type: application/vnd.android.package-archive' >> "$Z/_headers"
# Lieber abbrechen als etwas Halbes aufschalten
for f in index.html fr/index.html _headers start/index.html start/sim.html start/karte.html start/app/greenape.apk start/app/version.json start/anleitungen/film.mp4 start/seen/maggiore/umgebung.js; do [ -s "$Z/$f" ] || { echo "Es fehlt: $f"; exit 1; }; done
G="$(find "$Z" -type f -size +25000k)"; [ -z "$G" ] || { echo "Zu gross für Cloudflare (höchstens 25 MB): $G"; exit 1; }
echo "Version $(grep -oE "VERSION = '[^']+" "$Z/start/sw.js" | head -1 | cut -d"'" -f2), $(find "$Z" -type f | wc -l) Dateien, $(du -sm "$Z" | cut -f1) MB"
