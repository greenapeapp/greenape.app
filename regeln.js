// Fischereiregeln pro Gewässer (Wunsch des Besitzers vom 31.12.2026). Aus den amtlichen Texten von Hand übernommen,
// nie Werte erfinden. Jede Regel nennt ihre Quelle (q). Prüfen und nachführen, sobald eine neue Fassung gilt: gibt es für
// ein Jahr nach `jahr` noch keine Prüfung, sagt die Seite das von selbst. Weitere Gewässer wären weitere Einträge.
const REGELN = [{
  id: 'zuerichsee', name: 'Zürichsee und Obersee', stand: '31. Dezember 2026', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für den ganzen Zürichsee und Obersee in den Kantonen Zürich, Schwyz und St. Gallen.',
  // m = Mindestlänge in cm von der Kopfspitze bis zum Ende der Schwanzflosse, s = Schonzeit [von, bis] als Monat-Tag, n = Stück pro Tag und Person
  arten: {
    Hecht: { m: 0, s: null, n: 5 }, Forelle: { m: 40, s: ['10-01', '12-25'], n: 4 }, Barsch: { m: 0, s: null, n: 50 },
    Felchen: { m: 25, s: ['11-20', '12-31'], n: 10 }, Seesaibling: { m: 25, s: ['10-01', '12-25'], n: 5 }, Zander: { m: 0, s: null, n: 0 }
  },
  nie: 'Die Äsche ist das ganze Jahr geschützt, im Kanton Zürich auch Aal und Nase.',
  zeit: { sommer: [4, 23], winter: [5, 22] },
  // rolle: eigene Zeiten für die Tiefseerolle (rgFen), qs und qf: Quelle der Schonzeiten und der Fischliste
  rolle: true, qs: 'AB § 4', qf: 'AB § 4, 5 und 14, Merkblatt 2026',
  bach: { s: ['11-16', '01-31'], m: 100, namen: 'Jona, Wagnerbach, Aabach Schmerikon, Linthkanal, Spreitenbach, Sarenbach, Feldbach, Hornbach mit Wehrenbach, Aabach und Meilibach in Horgen, Dorfbäche von Küsnacht, Erlenbach und Meilen' },
  teile: [
    ['Schleppen', 'AB § 12 und 13, Schifffahrtsverordnung Art. 31 und 53', [
      'Höchstens 10 Köder pro Person mit Patent.',
      'Höchstens 5 Köder an einer Schnur.',
      'Mehr als ein Köder an der gleichen Schnur: nur Einfachhaken, keine Drillinge.',
      'Seitliche Ausleger (Seehunde und Ähnliches) höchstens 40 m vom Boot weg, nur von Sonnenaufgang bis Sonnenuntergang.',
      'Am Tag beim Schleppen einen weissen Ball zeigen.',
      'In der inneren Uferzone nur parallel zum Ufer schleppen.']],
    ['Tiefseerolle und Downrigger', 'AB § 13 und Anhang III', [
      'Obersee und übriger See, 1. Mai bis 30. September: Montag bis Freitag 9 bis 16 Uhr, Samstag 9 Uhr bis Sonnenuntergang, Sonntag ab Sonnenaufgang bis 16 Uhr.',
      '1. Oktober bis 19. November: nur Samstag ab 9 Uhr und Sonntag ab Sonnenaufgang, bis 14 Uhr.',
      '20. November bis 31. Dezember: Montag bis Samstag ab 9 Uhr, Sonntag ab Sonnenaufgang, bis 14 Uhr.',
      '1. Januar bis 30. April: dort nicht erlaubt.',
      'Im tiefen Seeteil (Wädenswil–Männedorf bis Tiefenbrunnen–Kilchberg), mehr als 300 m vom Ufer: das ganze Jahr von Sonnenaufgang bis Sonnenuntergang.',
      'Das Reglement nennt Tiefseeschleike, Downrigger und Geräte mit ähnlicher Wirkung. Dass eure Tiefseerolle dazu zählt, ist unsere Annahme.']],
    ['Vom stehenden Boot', 'AB § 12 und 13', [
      'Höchstens 3 Ruten pro Person mit Patent.',
      'Hegene: höchstens 5 Köder, nur Einfachhaken.']],
    ['Haken und Köder', 'AB § 8 und 12', [
      'Drillinge und Zwillinge nur ohne Widerhaken.',
      'Einfachhaken mit Widerhaken nur mit Sachkundenachweis.',
      'Höchstens 3 Haken pro Köder, ein Drilling zählt als einer.',
      'Keine lebenden Köderfische. Tote nur aus diesem See, und keine Forellen, Saiblinge, Äschen oder Felchen.']],
    ['Schongebiet Linthkanalmündung', 'AB § 6 und Anhang II', [
      'Vor der Mündung des Linthkanals und in der ganzen Bucht Bätzimatt ist ein Schongebiet eingezeichnet. Auf unserer Karte ist es orange.',
      'Das Reglement zeigt nur eine Skizze und schreibt nicht dazu, was dort gilt. Wir lesen es so: nicht fischen, auch nicht mit der Angel. Im Zweifel bei der Fischereiaufsicht fragen.']],
    ['Gefangene Fische', 'AB § 15, Tierschutzverordnung, Vollzugshilfe des Bundes', [
      'Zu klein oder in der Schonzeit: sofort und sorgfältig mit nassen Händen zurücksetzen.',
      'Alle anderen sofort betäuben und töten. Lebend aufbewahren ist verboten.',
      'Ab 22 cm nach dem Betäuben gleich ausbluten lassen oder ausnehmen.',
      'Angeln mit der Absicht, die Fische wieder freizulassen, ist verboten.']],
    ['Immer dabei', 'AB § 13, 17, 18 und 19, Fischereireglement Zürich § 3', [
      'Patent und persönlicher Ausweis.',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
      'Die Angelgeräte dauernd beaufsichtigen.',
      '50 m Abstand zu Netzen der Berufsfischer, sie haben Vorrang.',
      'Mit einem Patent aus Zürich braucht es für das Boot den «Zusatz Boot», für einen Gast den «Zusatz Gast».']]
  ],
  quellen: [
    ['Ausführungsbestimmungen Zürichsee und Obersee (AB)', 'Das gilt rechtlich, Fassung seit 1. Januar 2026', 'https://www.zh.ch/de/politik-staat/gesetze-beschluesse/gesetzessammlung/zhlex-ls/erlass-923_721-2007_07_13-2008_01_01-132.html'],
    ['Merkblatt Fanglimiten und Schonzeiten 2026', 'Eine Seite, Kanton Zürich', 'https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/umwelt-tiere/tiere/fischerei-und-jagd/fischerei/merkblatt_fanglimiten_schonzeiten_2026.pdf'],
    ['Fischereivorschriften, Auszug für Angler', '29 Seiten, Kanton Zürich', 'https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/umwelt-tiere/tiere/fischerei-und-jagd/fischerei/verf%C3%BCgungen/fischereivorschriften_auszug_fuer_die_angelfischerei_202603.pdf'],
    ['Fischerei im Kanton Zürich', 'Neuigkeiten und Patente', 'https://www.zh.ch/de/umwelt-tiere/tiere/fischerei.html']]
}, {
  id: 'greifensee', name: 'Greifensee', stand: '31. Dezember 2026', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für den Greifensee im Kanton Zürich.',
  arten: {
    Hecht: { m: 45, s: ['03-01', '04-30'], n: 5 }, Forelle: { m: 40, s: ['10-01', '12-25'], n: 2 }, Barsch: { m: 0, s: null, n: 50 },
    Felchen: { m: 25, s: ['11-20', '12-31'], n: 10 }, Zander: { m: 40, s: ['04-01', '05-31'], n: 0 }
  },
  nie: 'Aal, Nase und weitere vom Aussterben bedrohte Arten sind das ganze Jahr geschützt.',
  // Keine Tageszeiten und keine eigenen Zeiten für die Tiefseerolle im Reglement gefunden
  zeit: null, rolle: false, bach: null, qs: 'Fischereireglement § 21', qf: 'Fischereireglement § 14, 20 und 21',
  // Hinweise unter «Heute»: [Zeitraum oder null, Text, Erklärung, Text ausserhalb des Zeitraums]
  heute: [[null, 'Motor nur mit Bewilligung des Kantons', 'Gilt auch für das Schleppen. Schutzgebiet Greifensee, Teilgebiet IIa'],
    [['10-01', '04-30'], 'Winterzonen gesperrt bis 30. April', 'Drei Uferzonen, auf der Karte rot. Gesperrt vom 1. Oktober bis 30. April', 'Winterzonen jetzt offen']],
  teile: [
    ['Boot auf den Greifensee bringen', 'Regierungsratsbeschluss 268/2025, Schifffahrtsverordnung § 33 bis 36, Bundesinventar der Vogelreservate Nr. 121', [
      'Das Boot braucht eine gültige Einwasserungsfreigabe für den Greifensee. Wer von einem anderen See kommt, muss den Wechsel vorher melden und das Boot fachgerecht reinigen lassen, auch Anhänger und Zubehör.',
      'Motor nur mit Bewilligung des Kantons (Amt für Landschaft und Natur).',
      'Höchstens 7,5 m lang und 2,5 m breit, Aufbauten höchstens 1,5 m über dem Wasser.',
      'Einwassern nur bei Hafenanlagen und an bezeichneten Stellen.']],
    ['Schutzzonen auf dem See', 'Bundesinventar der Wasser- und Zugvogelreservate, Objekt 121', [
      'Teilgebiet I, auf der Karte rot: das ganze Jahr nicht befahren und nicht baden.',
      'Teilgebiet IIb, auf der Karte rot mit Hinweis: vom 1. Oktober bis 30. April nicht befahren und nicht baden.',
      'Überall 25 m Abstand zu Schilf und anderen Uferpflanzen.',
      'Dazu gilt die Verordnung des Kantons zum Schutz des Greifensees vom 3. März 1994. Ihren Wortlaut konnten wir nicht prüfen.']],
    ['Schleppen', 'Fischereireglement § 7, 9 und 18, Binnenschifffahrtsverordnung Art. 31', [
      'Höchstens 6 Köder pro Person mit Patent.',
      'Höchstens 5 Köder an einer Schnur.',
      'Mehr als ein Köder an der gleichen Schnur: nur Einfachhaken, keine Drillinge.',
      'Downrigger, Tiefseerolle und Seehunde sind erlaubt.',
      'Als Schleppen gilt jedes Fischen vom Boot, das mit Rudern oder laufendem Motor fährt.',
      'Am Tag beim Schleppen einen weissen Ball zeigen.',
      'Nur von einem immatrikulierten Boot aus.']],
    ['Vom stehenden Boot', 'Fischereireglement § 17', [
      'Höchstens 3 Ruten oder Handschnüre pro Person mit Patent.']],
    ['Haken und Köder', 'Fischereireglement § 9, 12 und 19', [
      'Ohne Widerhaken. Einfachhaken mit Widerhaken nur mit Sachkundenachweis.',
      'Höchstens 3 Haken pro Köder, auch Zwillinge oder Drillinge.',
      'Nur tote Köderfische, und nur solche aus dem Greifensee.']],
    ['Gefangene Fische', 'Fischereireglement § 11, Tierschutzverordnung, Vollzugshilfe des Bundes', [
      'Zu klein oder in der Schonzeit: sofort und sorgfältig mit nassen Händen zurücksetzen.',
      'Alle anderen sofort töten. Lebend aufbewahren ist verboten.',
      'Ab 22 cm nach dem Betäuben gleich ausbluten lassen oder ausnehmen.',
      'Angeln mit der Absicht, die Fische wieder freizulassen, ist verboten.']],
    ['Immer dabei', 'Fischereigesetz § 5 und 24, Fischereireglement § 1, 3, 9, 10 und 13', [
      'Patent, Sachkundenachweis und persönlicher Ausweis.',
      'Das Seenpatent gilt auch am Greifensee. Für das Boot braucht es den «Zusatz Boot», für einen Gast den «Zusatz Gast».',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
      'Die Angelgeräte dauernd beaufsichtigen.',
      '50 m Abstand zu Netzen der Berufsfischer, sie haben Vorrang.',
      'Kescher und Watstiefel vor einem Wechsel des Gewässers ganz trocknen lassen.']]
  ],
  quellen: [
    ['Fischereireglement, Änderung vom 18. Dezember 2025', 'Das gilt rechtlich, Fassung seit 1. Januar 2026', 'https://www.notes.zh.ch/appl/zhlex_r.nsf/WebView/48A4C553CF678D4AC1258D9500465B88/$File/923.12.pdf'],
    ['Fischereivorschriften, Auszug für Angler', '29 Seiten, Kanton Zürich', 'https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/umwelt-tiere/tiere/fischerei-und-jagd/fischerei/verf%C3%BCgungen/fischereivorschriften_auszug_fuer_die_angelfischerei_202603.pdf'],
    ['Vogelreservat Greifensee', 'Schutzzonen und Bestimmungen, Bund', 'https://api3.geo.admin.ch/featureattachments/ch.bafu.bundesinventare-vogelreservate/objectsheets/2023revision/nr121.pdf'],
    ['Schifffahrtsverordnung Kanton Zürich', 'Gelesen in der Fassung von 2015', 'https://www.lexfind.ch/tolv/120152/de'],
    ['Schiffe melden und reinigen', 'Kanton Zürich, seit 1. April 2025', 'https://www.zh.ch/de/news-uebersicht/medienmitteilungen/2025/03/schiffsmelde-und-reinigungspflicht-gilt-ab-april.html']]
}];
