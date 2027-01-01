// Angaben aus dem Internet zu Tempo, Tiefe und Verhalten. Nie Werte erfinden, jede Angabe nennt ihre Quelle (q).
// Nachführen: Quelle im Original lesen, hier ändern oder ergänzen, `stand` anpassen, VERSION in sw.js erhöhen. Dann haben es alle beim nächsten Öffnen.
// e = Grundlage für Tempo und Tiefe beim Schleppen, der erste passende Eintrag gilt: f Fisch, k Wassertemperatur ('6' unter 8 °C, '12' 8 bis 15 °C, '18' darüber),
//     m Monate (0 = Januar), v Tempo in km/h, t Tiefe in m, umgerechnet und gerundet. Übergänge zwischen den Jahreszeiten sind Annahmen.
// h = Hinweise, nur zum Lesen, die App rechnet damit nicht: dazu a Fischart der App ('' Schleppen, 'h' Hegenen, 'w' Werfen), wind = erst ab so vielen km/h.
window.WISSEN = {
  stand: '1. Januar 2027',
  q: {
    if1: ['In-Fisherman, Tempo und Tiefe', 'https://www.in-fisherman.com/editorial/speed-and-depth-preferences-of-pike/365200'],
    if2: ['In-Fisherman, Hecht schleppen', 'https://www.in-fisherman.com/editorial/trolling-for-northern-pike/153422'],
    ifw: ['In-Fisherman, Hecht bei Wind', 'https://www.in-fisherman.com/pike-muskie/strategies-for-pike-fishing-in-wind/'],
    ifd: ['In-Fisherman, Hecht und Wetter', 'https://in-fisherman.com/editorial/pike-weather-pattern/156887'],
    mb: ['Fishing Manitoba', 'https://fishingmanitoba.com/trolling-for-northern-pike/'],
    ba: ['Barsch-Alarm, Forum Seeforelle', 'https://www.barsch-alarm.de/community/threads/seeforellen.3429/latest'],
    ny: ['Staat New York, Lake Ontario', 'https://dec.ny.gov/things-to-do/freshwater-fishing/places-to-fish/great-lakes-niagara-river-st-lawrence-river/trolling-lake-ontario-trout-salmon'],
    od: ['OFAH, Bachforellen im Frühling', 'https://www.ofah.org/oodonline/?p=271208'],
    bo: ['Universität Konstanz, Egli im Bodensee (1996)', 'https://kops.uni-konstanz.de/entities/publication/0b54a5b8-32de-4b66-a8a8-a62798565fe7'],
  },
  e: [
    { f: 'Hecht', k: ['6'], m: [2, 3, 4], v: [1.3, 2.1], t: [1, 3], n: 'Hecht im Frühling, kaltes Wasser', s: 'Nach dem Laichen stehen Hechte flach und mögen es sehr langsam.', q: ['if1'] },
    { f: 'Hecht', k: ['6'], v: [1.6, 2.4], t: [5, 8], n: 'Hecht im Spätherbst und Winter', s: 'Langsam schleppen, höchstens rund 2,4 km/h. Im Spätherbst stehen Hechte oft im Freiwasser auf 5 bis 8 m. Für den tiefen Winter gibt es kaum Angaben.', q: ['if1'] },
    { f: 'Hecht', k: ['12'], m: [2, 3, 4, 5], v: [2.9, 3.5], t: [1, 4], n: 'Hecht im Frühling', s: 'Flach entlang von Kraut, mittleres Tempo.', q: ['mb'] },
    { f: 'Hecht', k: ['12'], v: [2.4, 4.5], t: [5, 8], n: 'Hecht im Herbst', s: 'Die Quellen gehen auseinander: von 2,4 bis 4,5 km/h. Grosse Köder von 20 bis 25 cm sind für grosse Hechte üblich.', q: ['if1', 'if2', 'mb'] },
    { f: 'Hecht', k: ['18'], v: [2.9, 4.5], t: [3, 9], n: 'Hecht im warmen Wasser', s: 'Im warmen Wasser zu langsam ist ein häufiger Fehler. Bei Wind eher schneller.', q: ['if2', 'mb'] },
    { f: 'Forelle', k: ['18'], v: [3.5, 4.8], t: [10, 20], n: 'Seeforelle im warmen Wasser', s: 'Forellen suchen Wasser von 12 bis 17 °C, im Sommer liegt das tief. Am Bodensee fing jemand auf 15 bis 30 m.', q: ['ny', 'ba'] },
    { f: 'Forelle', k: ['6'], v: [3.1, 4], t: [1, 10], n: 'Seeforelle im kalten Wasser', s: 'Etwas schneller als auf Hecht, weit weg vom Boot und meist nicht tiefer als 10 m. Perlmutt ist beliebt.', q: ['ba', 'od'] },
    { f: 'Forelle', k: ['12'], v: [3.1, 4], t: [2, 10], n: 'Seeforelle bei mittlerer Temperatur', s: 'Etwas schneller als auf Hecht, weit weg vom Boot und meist nicht tiefer als 10 m. Perlmutt ist beliebt.', q: ['ba', 'od'] },
  ],
  h: [
    { f: 'Hecht', wind: 15, n: 'Hecht bei Wind', s: 'Bei Wind kommen Hechte oft flacher und jagen an Ufern und Landspitzen, auf die der Wind drückt. Achtung, dort treibt es auch euch ans Ufer.', q: ['ifw'] },
    { f: 'Hecht', n: 'Luftdruck', s: 'Ein Fischer, der das lange aufgeschrieben hat, fing bei fallendem Luftdruck am meisten und bei steigendem am wenigsten. Das ist eine Erfahrung, keine Messung.', q: ['ifd'] },
    { f: 'Forelle', m: [5, 6, 7, 8], n: 'Forelle im Sommer', s: 'Forellen stehen dann meist dort, wo das warme Wasser ins kalte übergeht. Gut ist die Stelle, an der diese Schicht auf den Grund trifft.', q: ['ny'] },
    { f: 'Barsch', m: [5, 6, 7, 8], n: 'Egli im Sommer', s: 'Im Bodensee standen sie tagsüber auf 3 bis 15 m, ein paar Meter über der Schicht, wo das Wasser kalt wird. Grössere Egli standen tiefer als kleine. Nachts ruhten sie flach am Grund.', q: ['bo'] },
    { f: 'Barsch', m: [11, 0, 1], n: 'Egli im Winter', s: 'Im Bodensee waren sie dort, wo der See 35 bis 70 m tief ist. Am Tag lagen sie am Grund, in der Nacht stiegen sie bis 20 m unter die Oberfläche.', q: ['bo'] },
  ],
};
