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
    ['Frauenwinkel: privates Fischrecht', 'Merkblatt «Fischereiverbote», Kanton Schwyz', [
      'Zwischen Freienbach, Ufenau, Lützelau und Hurden darf man auch mit Patent nicht fischen. Auf unserer Karte rot, Grenze ungefähr.']],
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
}, {
  // Gelesen am 1. Januar 2027, laut Gesetzessammlung St. Gallen und Glarus die aktuelle Fassung
  id: 'walensee', name: 'Walensee', stand: '1. Januar 2027', ab: '2011-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Walensee in den Kantonen St. Gallen und Glarus.',
  // x = Zusatz, wenn Mass oder Stückzahl nicht für alle Fische dieser Art gilt
  arten: {
    Hecht: { m: 45, s: ['04-01', '05-31'], n: 5 }, Forelle: { m: 40, s: ['10-01', '12-25'], n: 4 }, Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 28, s: ['11-20', '12-31'], n: 5, x: 'Gilt für Blalig (Grossfelchen), nicht für Albeli (Kleinfelchen).' }, Seesaibling: { m: 0, s: ['10-01', '12-25'], n: 0 }
  },
  nie: 'Bei den Felchen gelten Länge und Stückzahl nur für Blalig (Grossfelchen), für Albeli (Kleinfelchen) gibt es beides nicht. Äsche: ab 32 cm, Schonzeit 1. Februar bis 31. Mai.',
  // schlepp: in dieser Zeit ist Schleppen ganz verboten
  zeit: null, rolle: false, bach: null, schlepp: ['10-01', '12-25'], qs: 'AB § 5', qf: 'AB § 5, 6 und 19',
  heute: [[['10-01', '12-25'], 'Schleppen verboten bis 25. Dezember', 'Ganzer Walensee, AB § 17', 'Schleppen ist jetzt erlaubt'],
    [null, 'Nachts vom Boot nicht angeln', 'Erlaubt von einer halben Stunde vor Sonnenaufgang bis eine halbe Stunde nach Sonnenuntergang, AB § 7'],
    [['09-01', '12-25'], 'Mündungen von Linth und Seez gesperrt bis 25. Dezember', 'Auf der Karte orange, AB Anhang', 'Mündungen von Linth und Seez jetzt offen']],
  teile: [
    ['Schleppen', 'AB § 14, 16 und 17, Binnenschifffahrtsverordnung Art. 31', [
      'Vom 1. Oktober bis 25. Dezember ganz verboten.',
      'Höchstens 8 Anbissstellen pro Person mit Patent.',
      'Ein Köder pro Schnur oder Zügel. Ob eine Tiefseerolle mit fünf Ködern so erlaubt ist, steht nicht klar im Text, beim Kanton nachfragen.',
      'Seitliche Ausleger (Seehunde und Ähnliches) höchstens 40 m vom Boot weg.',
      'Am Tag beim Schleppen einen weissen Ball zeigen.']],
    ['Tiefseerolle und Downrigger', 'AB § 17 und Anhang', [
      'Ganz im Westen (bis zur Linie Linthmündung–Nordufer) und ganz im Osten (ab der Linie Seemühle–Bommerstein) verboten. Auf unserer Karte sind diese Gebiete violett.',
      'Überall mindestens 50 m Abstand zum Ufer.',
      'Das Reglement nennt Tiefseeschleike, Downrigger, Unterwasserseehunde und Geräte mit ähnlicher Wirkung. Dass eure Tiefseerolle dazu zählt, ist unsere Annahme.']],
    ['Vom stehenden Boot', 'AB § 14 und 16', [
      'Höchstens 3 Ruten oder Schnüre pro Person mit Patent.',
      'Hegene: höchstens 5 Köder, nur Einfachhaken.']],
    ['Haken und Köder', 'AB § 8, 14 und 15', [
      'Ohne Widerhaken. Mit Sachkundenachweis sind sie an der Hegene und beim Schleppen am Einfachhaken erlaubt.',
      'Höchstens 3 Haken pro Köder, auch Zwillinge oder Drillinge.',
      'Keine lebenden Köderfische. Tote nur aus dem Walensee.']],
    ['Schongebiete an den Mündungen', 'AB § 10 und Anhang', [
      'Glarner Linth: 200 m um die Mündung. Seez: 150 m um die Mündung. Vom 1. September bis 25. Dezember ist dort jedes Fischen verboten.',
      'Auf unserer Karte sind sie orange. Am Ufer gelten die Tafeln der Kantone.']],
    ['Gefangene Fische', 'AB § 20, Tierschutzverordnung, Vollzugshilfe des Bundes', [
      'Zu klein, in der Schonzeit oder zu viele: sofort und sorgfältig mit nassen Händen zurücksetzen.',
      'Alle anderen sofort betäuben und töten. Lebend aufbewahren ist verboten.',
      'Ab 22 cm nach dem Betäuben gleich ausbluten lassen oder ausnehmen.',
      'Angeln mit der Absicht, die Fische wieder freizulassen, ist verboten.']],
    ['Immer dabei', 'AB § 2, 4, 13, 18 und 21', [
      'Bootspatent von St. Gallen oder Glarus, es gilt für den ganzen See, und ein amtlicher Ausweis.',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
      'Die Angelgeräte dauernd beaufsichtigen.',
      '50 m Abstand zu Netzen der Berufsfischer, sie haben Vorrang.']]
  ],
  quellen: [
    ['Ausführungsbestimmungen über die Fischerei im Walensee (AB)', 'Das gilt rechtlich, Fassung seit 1. Januar 2011', 'https://www.gesetzessammlung.sg.ch/app/de/texts_of_law/854.351.1'],
    ['Gleicher Text beim Kanton Glarus', 'Gesetzessammlung Glarus, VI E/331/4', 'https://gesetze.gl.ch/app/de/texts_of_law/VI-E.331.4'],
    ['Fischereivorschriften Walensee', 'Zum Ausdrucken, Kanton St. Gallen', 'https://www.sg.ch/content/dam/sgch/umwelt-natur/jagd-fischerei/fischereivorschriften/Fischereivorschriften%20Walensee.pdf']]
}, {
  id: 'zugersee', name: 'Zugersee', stand: '1. Januar 2027', ab: '2021-11-01', jahr: 2027,
  wo: 'Gelten für den ganzen Zugersee in den Kantonen Zug, Schwyz und Luzern. Das Patent gilt nur für das Gebiet, das darauf steht.',
  arten: {
    Hecht: { m: 50, s: ['03-01', '04-30'], n: 0 }, Forelle: { m: 40, s: ['10-01', '12-25'], n: 0 }, Barsch: { m: 15, s: null, n: 0 },
    Felchen: { m: 28, s: ['11-15', '01-31'], n: 0 }, Seesaibling: { m: 22, s: ['10-15', '01-15'], n: 0 }
  },
  nie: 'Der Seesaibling heisst hier Rötel. Alle Krebse sind das ganze Jahr geschützt. Laut Infoblatt des Kantons Zug sind das auch Aal, Bachneunauge, Bitterling, Nase, Schneider und Steinbeisser.',
  // zeit.s: von wann bis wann die Sommerstunden gelten, ohne s gilt die Sommerzeit der Uhr
  zeit: { s: ['03-01', '10-31'], sommer: [3, 23], winter: [5, 20] }, rolle: false, bach: null, qs: 'AB § 7', qf: 'AB § 7 und 8, Infoblatt November 2025',
  heute: [[null, 'Höchstens 10 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also einen weglassen. AB § 14'],
    [null, 'Westufer: privates Fischrecht', 'Auch mit Patent nicht fischen, auf der Karte rot. Karte des Kantons Zug']],
  teile: [
    ['Schleppen', 'AB § 14, Binnenschifffahrtsverordnung Art. 31', [
      'Höchstens 10 Anbissstellen pro Boot, egal wie viele Leute mit Patent an Bord sind.',
      'Am Tag beim Schleppen einen weissen Ball zeigen.']],
    ['Vom stehenden Boot', 'AB § 14', [
      'Höchstens 2 Geräte pro Person mit Patent.',
      'Hegene: höchstens 6 Seitenschnüre mit je einem Einfachhaken.',
      'Grund- und Zapfenfischen: bis 5 Einfachhaken oder ein mehrendiger Haken.']],
    ['Haken und Köder', 'AB § 13a und 14', [
      'Widerhaken nur mit Sachkundenachweis und Patent.',
      'Keine lebenden Köderfische.',
      'Echolot ist erlaubt, zum Landen nur der Feumer.']],
    ['Wo man nicht fischen darf', 'Karte «Angelfischerei im zugerischen Seeteil», AB § 5', [
      'Privates Fischrecht und Fischverbote am Westufer von Cham bis Baumgarten und im Hafen von Zug: auch mit Patent verboten. Auf unserer Karte rot, Grenze ungefähr.',
      'Flachwasserschutzzone zwischen Cham und der Chollermühle: Fischen vom Boot verboten. Auf unserer Karte orange.',
      'Vor Badeanlagen während des Badebetriebs: 100 m vom Ufer und je 50 m seitlich, oder die kleinere Fläche mit Bojen.',
      'Geschlossene Schilfbestände nicht befahren.',
      'Die Karte zeigt nur den Zuger und Luzerner Teil. Ob es im Schwyzer Teil weitere Gebiete gibt, steht dort nicht.']],
    ['Essen und weitergeben', 'Infoblatt Angelfischerei, Kanton Zug, November 2025', [
      'Hecht und Egli aus dem Zugersee sind wegen PFAS nur für den eigenen Verzehr. Weitergeben ist nicht erlaubt.']],
    ['Gefangene Fische', 'AB § 9 und 16, Tierschutzverordnung', [
      'Zu klein oder in der Schonzeit: sofort und sorgfältig mit nassen Händen zurücksetzen.',
      'Alle anderen sofort töten oder fachgerecht hältern.']],
    ['Immer dabei', 'AB § 2, 3, 10 und 16', [
      'Patent und ein amtlicher Ausweis.',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
      'Die Angelgeräte dauernd beaufsichtigen, bei zu wenig Licht ist Fischen verboten.',
      'Berufsfischer haben Vorrang.']]
  ],
  quellen: [
    ['Ausführungsbestimmungen zum Konkordat über die Fischerei im Zugersee (AB)', 'Das gilt rechtlich, BGS 933.111, Fassung seit 1. November 2021', 'https://bgs.zg.ch/app/de/texts_of_law/933.111'],
    ['Karte der Gebiete', 'Kanton Zug, mit Vorschriften auf der Rückseite', 'https://cdn.zg.ch/dam/jcr:f42a4598-6972-4cab-895b-2f8becc0d9d7/Zugerseekarte%20Angelfischerei%20November%202021%20inkl.%20R%C3%BCckseite.pdf'],
    ['Infoblatt Angelfischerei', 'Kanton Zug', 'https://cdn.zg.ch/dam/jcr:9cf16a7e-9935-4578-b3e7-d649532151b9/2025%20Infoblatt%20Angelfischerei.pdf']]
}, {
  id: 'aegerisee', name: 'Ägerisee', stand: '1. Januar 2027', ab: '2022-10-29', jahr: 2027,
  wo: 'Gelten für den ganzen Ägerisee im Kanton Zug. Das Patent kommt von den Gemeinden Ober- und Unterägeri.',
  arten: {
    Hecht: { m: 50, s: ['03-01', '04-30'], n: 0 }, Forelle: { m: 40, s: ['10-01', '12-25'], n: 0 }, Barsch: { m: 15, s: null, n: 0 },
    Felchen: { m: 26, s: ['11-15', '01-31'], n: 0 }, Seesaibling: { m: 22, s: ['10-15', '01-15'], n: 0 }
  },
  nie: 'Der Seesaibling heisst hier Rötel. Äsche: ab 30 cm, Schonzeit 1. Februar bis 30. April. Alle Krebse sind das ganze Jahr geschützt. Laut Infoblatt des Kantons Zug sind das auch Aal, Bachneunauge, Bitterling, Nase, Schneider und Steinbeisser.',
  zeit: { s: ['03-01', '10-31'], sommer: [3, 23], winter: [5, 20] }, rolle: false, bach: null, qs: 'Verordnung § 5', qf: 'Verordnung § 5 und 6, Infoblatt November 2025',
  heute: [[null, 'Höchstens 10 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also einen weglassen. Verordnung § 13']],
  teile: [
    ['Schleppen', 'Verordnung § 13, Binnenschifffahrtsverordnung Art. 31', [
      'Höchstens 10 Anbissstellen pro Boot, egal wie viele Leute mit Patent an Bord sind.',
      'Am Tag beim Schleppen einen weissen Ball zeigen.']],
    ['Vom stehenden Boot', 'Verordnung § 13', [
      'Höchstens 2 Geräte pro Person mit Patent.',
      'Hegene: höchstens 6 Seitenschnüre mit je einem Einfachhaken.',
      'Grund- und Zapfenfischen: bis 5 Einfachhaken oder ein mehrendiger Haken.']],
    ['Haken und Köder', 'Verordnung § 12a und 13', [
      'Widerhaken nur mit Sachkundenachweis und Patent.',
      'Keine lebenden Köderfische.',
      'Echolot ist erlaubt, zum Landen nur der Feumer.']],
    ['Wo man nicht fischen darf', 'Verordnung § 3', [
      'Vor Badeanlagen während des Badebetriebs: 100 m vom Ufer und je 50 m seitlich, oder die kleinere Fläche mit Bojen.',
      'Geschlossene Schilfbestände nicht befahren.']],
    ['Gefangene Fische', 'Verordnung § 7, Tierschutzverordnung', [
      'Zu klein oder in der Schonzeit: sofort und sorgfältig mit nassen Händen zurücksetzen.']],
    ['Immer dabei', 'Verordnung § 2 und 4, Ägerisee-Verordnung Art. 3', [
      'Patent und ein amtlicher Ausweis. Das Patent ist nicht übertragbar.',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
      'Bei zu wenig Licht, um die Geräte zu beaufsichtigen, ist Fischen verboten.']]
  ],
  quellen: [
    ['Verordnung über die Fischerei, Kanton Zug', 'Das gilt rechtlich, BGS 933.211, Fassung seit 29. Oktober 2022', 'https://bgs.zg.ch/app/de/texts_of_law/933.211'],
    ['Verordnung über die Angelfischerei im Ägerisee', 'Gemeinden Ober- und Unterägeri, 9.3-1, Fassung seit 1. Februar 2023', 'https://unteraegeri.tlex.ch/app/de/texts_of_law/9.3-1'],
    ['Infoblatt Angelfischerei', 'Kanton Zug', 'https://cdn.zg.ch/dam/jcr:9cf16a7e-9935-4578-b3e7-d649532151b9/2025%20Infoblatt%20Angelfischerei.pdf']]
}, {
  id: 'vierwald', name: 'Vierwaldstättersee', stand: '1. Januar 2027', ab: '2023-09-01', jahr: 2027,
  wo: 'Gelten für den ganzen Vierwaldstättersee in den Kantonen Luzern, Uri, Schwyz, Obwalden und Nidwalden. Die Kantone dürfen für ihren Teil strenger sein, das steht unten.',
  arten: {
    Hecht: { m: 50, s: ['03-15', '04-30'], n: 0, x: 'Im Alpnachersee gibt es für Hecht weder Mindestmass noch Schonzeit.' }, Forelle: { m: 35, s: ['10-01', '12-25'], n: 0 }, Barsch: { m: 15, s: null, n: 0 },
    Felchen: { m: 30, s: ['10-15', '12-25'], n: 0, x: 'Gilt für Balchen und andere Felchen. Albeli ab 22 cm, im Alpnachersee alle Balchen und Felchen ab 25 cm.' }, Seesaibling: { m: 22, s: ['10-01', '12-25'], n: 0 }, Zander: { m: 40, s: ['04-15', '05-31'], n: 0 }
  },
  nie: 'Der Seesaibling heisst hier Rötel. Im Alpnachersee gibt es für Hecht weder Mindestmass noch Schonzeit, Felchen gelten dort ab 25 cm. Albeli: ab 22 cm, Schonzeit schon ab 1. Oktober. Äsche: ab 30 cm, Schonzeit 15. Februar bis 30. April. Aal: ab 50 cm, in Uri ganz geschützt. Das ganze Jahr geschützt: Edelfisch (Felchen, der im Sommer laicht), Nase und alle Krebse. In Uri ist auch die Äsche ganz geschützt, und es gelten Stückzahlen, siehe unten.',
  zeit: { s: ['03-01', '10-31'], sommer: [4, 22], winter: [6, 20] }, rolle: false, bach: null, qs: 'AB § 18', qf: 'AB § 18 und 19, Fischereireglement Uri Art. 3 bis 5',
  heute: [[null, 'Höchstens 10 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also einen weglassen. Im Obwaldner Teil des Alpnachersees nur 6. AB § 15'],
    [null, 'Schleppen nur bei Tageslicht', 'AB § 20'],
    [null, 'Live-Sonar nicht einmal mitführen', 'Gemeint sind Echolote, die Fische in Echtzeit zeigen. Ein gewöhnliches Echolot ist damit nicht gemeint, AB § 13'],
    [['03-15', '04-30'], 'Urnersee ganz im Süden gesperrt bis 30. April', 'Auf der Karte orange, Fischereireglement Uri Art. 2', 'Urnersee ganz im Süden jetzt offen']],
  teile: [
    ['Schleppen', 'AB § 15 und 20, Fischereiverordnung Luzern § 21', [
      'Höchstens 10 Anbissstellen pro Boot, egal wie viele Leute mit Patent an Bord sind.',
      'Ruten, Seehunde und Tiefseeschleike darf man zusammen brauchen.',
      'Nur bei Tageslicht.',
      'Einen weissen Ball zeigen.',
      'In der Horwerbucht ist Schleppen verboten. Auf unserer Karte violett, die Grenze ist unsere Annahme.']],
    ['Alpnachersee, Obwaldner Teil', 'Ausführungsbestimmungen Obwalden GDB 651.211, Art. 12', [
      'Beim Schleppen höchstens 6 Anbissstellen pro Boot.',
      'Seehunde sind verboten, über und unter Wasser.',
      'Sideplaner und Rutenhunde sind erlaubt, höchstens 20 m vom Boot weg.']],
    ['Urnersee', 'Fischereireglement Uri RB 40.3215, Art. 2 und 5', [
      'Südlich der Linie Bootsbetrieb Kaufmann (Flüelen) bis Hafeneinfahrt Bolzbach: vom 15. März bis 30. April nicht fischen.',
      'Südlich der Vogelinsel, der Naturschutzinseln und der Badeinseln im Reussdelta: mit Fischerbooten nicht befahren und nicht fischen, das ganze Jahr.',
      'Vor den Reussmündungen und den Inseln: vom 15. März bis 31. Juli mindestens 50 m Abstand.',
      'In den Bootshäfen Bolzbach, Flüelen und Sisikon nicht fischen.',
      'Pro Tag höchstens 6 Forellen und höchstens 25 Felchen (Albeli, Balchen und Blaufelchen zusammen).']],
    ['Küssnacht und Brunnen', 'Merkblatt «Fischereiverbote», Kanton Schwyz', [
      'Küssnachter Becken vor Merlischachen: privates Fischrecht, auch mit Patent nicht fischen. Auf unserer Karte rot.',
      'Hopfräben bei Brunnen: in der Zone am Ufer nicht fahren, baden oder ankern. In einem Streifen davor ist nur Ankern verboten.']],
    ['Vom stehenden Boot', 'AB § 15', [
      'Höchstens 2 Ruten pro Person mit Patent.',
      'Hegene: 2 Ruten mit je einer Hegene, höchstens 6 Seitenschnüre mit je einem Einfachhaken.']],
    ['Haken und Köder', 'AB § 12, 13 und 15', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische. Tote nur aus dem Vierwaldstättersee.',
      'Zum Landen nur der Feumer.']],
    ['Gefangene Fische', 'AB § 10, Tierschutzverordnung', [
      'Zu klein, geschützt oder in der Schonzeit: sofort und sorgfältig mit nassen Händen zurücksetzen.']],
    ['Immer dabei', 'AB § 2, 3, 4, 9, 16 und 23', [
      'Patent und die Vorschriften. In welchem Kantonsteil das Patent gilt, steht darauf.',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
      'Die Angelgeräte dauernd beaufsichtigen.',
      'Schilf und Binsen nicht befahren, in markierten Badeanlagen während des Badebetriebs nicht fischen.',
      'Berufsfischer haben Vorrang.']]
  ],
  quellen: [
    ['Ausführungsbestimmungen zur Vereinbarung über die Fischerei im Vierwaldstättersee (AB)', 'Das gilt rechtlich, SRL 724b, Fassung seit 1. September 2023', 'https://srl.lu.ch/app/de/texts_of_law/724b'],
    ['Fischereiverordnung Luzern', 'SRL 721, Horwerbucht in § 21', 'https://srl.lu.ch/app/de/texts_of_law/721'],
    ['Fischereireglement Uri', 'RB 40.3215, für den Urnersee', 'https://rechtsbuch.ur.ch/app/de/texts_of_law/40.3215'],
    ['Ausführungsbestimmungen Obwalden', 'GDB 651.211, für den Alpnachersee, Fassung seit 1. Januar 2027', 'https://gdb.ow.ch/app/de/texts_of_law/651.211'],
    ['Merkblatt «Fischereiverbote»', 'Kanton Schwyz, mit Karten', 'https://www.sz.ch/public/upload/assets/63320/Fischereiverbote.pdf']]
}, {
  // Lago Maggiore: Mindestmasse, Schonzeiten und Stückzahlen sind auf beiden Seiten gleich (gemeinsames Reglement), der Rest steht unter seiten und wechselt mit dem Standort
  id: 'maggiore', name: 'Lago Maggiore', stand: '1. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Der See gehört zu zwei Ländern. Mindestmasse, Schonzeiten und Stückzahlen sind überall gleich. Patent, Zeiten und einige Vorschriften hängen davon ab, auf welcher Seite der Grenze du fischst.',
  arten: {
    Hecht: { m: 45, s: ['03-15', '04-30'], n: 2 }, Forelle: { m: 40, s: ['09-26', '12-20'], n: 5, x: 'Forellen und Seesaiblinge zusammen höchstens 5.' }, Barsch: { m: 18, s: ['04-01', '05-31'], n: 50 },
    Felchen: { m: 30, s: ['11-01', '01-31'], n: 15, x: 'Bondella ab 25 cm. Forellen, Saiblinge und Felchen zusammen höchstens 15.' }, Seesaibling: { m: 25, s: ['11-15', '01-24'], n: 5, x: 'Forellen und Seesaiblinge zusammen höchstens 5.' }, Zander: { m: 40, s: ['04-01', '05-31'], n: 5 }
  },
  nie: 'Die Schonzeiten beginnen und enden am Mittag um 12 Uhr. Felchen: Lavarello ab 30 cm, Bondella ab 25 cm. Forellen, Saiblinge und Felchen zusammen höchstens 15 pro Tag, davon höchstens 5 Forellen und Saiblinge. Agone ab 20 cm, Schonzeit 15. Mai bis 15. Juni. Karpfen und Schleie ab 30 cm (Schleie im Tessin ab 25 cm), Schonzeit Juni. Das ganze Jahr geschützt: Aal, Äsche, Alborella, Pigo, Savetta, Störe und einheimische Krebse.',
  zeit: null, rolle: false, bach: null, qs: 'Gemeinsames Reglement, Tabelle 1', qf: 'Gemeinsames Reglement 2026, Tabelle 1 und Art. 9, Tessiner Reglement RL 498, Anhang 1',
  seiten: {
    CH: {
      hin: 'Hier braucht es das Tessiner Patent.',
      // Feste Zeiten pro Monat, während der Sommerzeit eine Stunde später
      zeit: { monat: [[7, 18], [6, 19], [6, 20], [5, 20.5], [4, 21], [4, 21.25], [4, 21.25], [4, 21.25], [5, 20.5], [6, 19], [6, 18], [7, 18]] },
      heute: [[null, 'Hier gilt das Tessiner Patent', 'Die italienische Lizenz gilt hier nicht. Staatsvertrag, Art. 3']],
      teile: [
        ['Patent im Tessin', 'Fischereigesetz und Reglement Tessin, RL 497 und 498', [
          'Fürs Boot: Jahrespatent D1 oder Ferienpatent T1 für 2 oder 7 Tage.',
          'Für das Jahrespatent braucht es den Sachkundenachweis.',
          'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
          'Beim Schleppen darf eine Person ohne Patent helfen.']],
        ['Sperrgebiete im Tessin', 'Dekret 923.250, gültig 2025 bis 2030, Art. 3 und 4, Verordnung Bolle di Magadino RL 484.150', [
          'Mündungen von Maggia, Ticino und Verzasca: das ganze Jahr verboten. Es gelten die Bojen.',
          'Bolle di Magadino, Zone A hinter den Bojen: das ganze Jahr verboten.',
          'Brissago-Inseln, 250 m rundum: vom 1. April bis 31. Mai verboten.',
          'Golf von Locarno, von der Maggiamündung bis zum Sprungturm im Lido, 100 m ab Ufer: vom 1. April bis 31. Mai verboten. Das ist auf unserer Karte nicht eingezeichnet.']],
        ['Nur im Tessin', 'Reglement RL 498, Anhang 1, Art. 1 und 6', [
          'Wels, Schwarzbarsch, Sonnenbarsch, Katzenwels und andere fremde Arten: sofort töten, nie zurücksetzen.',
          'Widerhaken sind beim Schleppen und mit der Rute erlaubt.',
          'Gefangenen Fischen unterwegs weder Kopf noch Schwanz abschneiden.',
          'Die Rute nie unbeaufsichtigt lassen.']]]
    },
    IT: {
      hin: 'Hier braucht es die italienische Lizenz und die FIPSAS-Karte.',
      // Vom Boot aus: von 1 Stunde vor Sonnenaufgang bis 1 Stunde nach Sonnenuntergang
      zeit: { sonne: 60 },
      heute: [[null, 'Hier gilt die italienische Lizenz', 'Das Tessiner Patent gilt hier nicht. Staatsvertrag, Art. 3'],
        [null, 'Weissen Ball zeigen', 'Beim Schleppen Pflicht, mindestens 30 cm gross. Ordinanza 03/24']],
      teile: [
        ['Lizenz in Italien', 'FIPSAS Verbano Cusio Ossola, Region Lombardei', [
          'Regionale Lizenz, zum Beispiel vom Piemont: Typ D für Ausländer, 14 Euro für 3 Monate. Sie gilt auch am Ufer der Lombardei.',
          'Mitgliederkarte FIPSAS: 30 Euro im Jahr.',
          'Fischen vom Boot: 10 Euro am Tag, 20 Euro pro Woche oder 50 Euro im Jahr.',
          'Fangbüchlein für den See, gratis bei der FIPSAS.',
          'Wer die Lizenz in der Lombardei löst, zahlt 23 Euro und 2027 zusätzlich 10 Euro.',
          'Bezahle vor der Fahrt. Die Preise können sich ändern.']],
        ['Sperrgebiete in Italien', 'Gemeinsames Reglement, Art. 11, Ordinanza 04/23', [
          'Mündungen von Cannobino, Toce, Giona und San Bernardino: das ganze Jahr verboten.',
          'Mündung der Tresa: nur vom Ufer mit einer Rute.',
          'Mündung des San Giovanni: vom ersten Sonntag im September bis zum ersten Sonntag im März verboten.',
          'Gesperrt ist jeweils die halbe Flussbreite plus 50 m im Umkreis.',
          'Naturschutzgebiet Fondotoce: nicht vom Boot aus fischen. Es gelten die gelben Bojen.',
          'In anderen Naturschutzgebieten können weitere Verbote gelten. Achte auf Tafeln und Bojen.']]]
    }
  },
  heute: [
    [null, 'Live-Sonar nicht einmal mitführen', 'Gemeint sind Echolote, die Fische in Echtzeit zeigen. Ein gewöhnliches Echolot ist erlaubt. Reglement Art. 7'],
    [['09-26', '12-20'], 'Keine Köder unter 18 cm beim Schleppen', 'Solange die Forelle Schonzeit hat. Seehund und Schleppschnur an der Oberfläche (Molagna) sind dann ganz verboten'],
    [['03-15', '04-30'], 'Keine Köder über 18 cm beim Schleppen', 'Solange der Hecht Schonzeit hat']],
  teile: [
    ['Schleppen', 'Gemeinsames Reglement, Tabelle 3', [
      'Höchstens 6 Ruten pro Boot, jede mit einem Köder und höchstens einem Sideplaner.',
      'Downrigger sind erlaubt.',
      'Alle Geräte zusammen: höchstens 25 Köder pro Boot.',
      'Ein Seehund: höchstens 8 Köder. Zwei Seehunde: höchstens 6 Köder pro Seehund.',
      'Tiefe Schleppschnur (Tirlindana): höchstens 8 Köder, nicht vom 1. April bis 31. Mai.',
      'Während der Forellenschonzeit: keine Seehunde und keine Molagna, keine Köder unter 18 cm.',
      'Während der Hechtschonzeit: keine Köder über 18 cm.']],
    ['Vom stehenden Boot', 'Gemeinsames Reglement, Tabelle 3', [
      'Höchstens 2 Ruten pro Person, zusammen höchstens 10 Köder.']],
    ['Köderfische', 'Gemeinsames Reglement, Art. 7', [
      'Lebende Köderfische sind beim Schleppen und mit der Rute erlaubt.',
      'Nur einheimische Arten aus dem See und die Rotaugenart Gardon. Nicht in der Schonzeit und nicht unter dem Mindestmass.']],
    ['Gefangene Fische', 'Gemeinsames Reglement, Art. 7', [
      'Zu klein, geschützt oder in der Schonzeit: sofort und sorgfältig zurücksetzen.',
      'Den Feumer nur für Fische brauchen, die schon am Haken sind.']],
    ['An der Grenze', 'Staatsvertrag, Art. 3', [
      'Es zählt, auf welcher Seite du fischst, nicht wo du eingewassert hast.',
      'Die App schaltet mit dem GPS um. Auf dem Wasser ist das nur auf einige Meter genau. Halte in der Nähe der Grenze Abstand oder löse beide Patente.']]
  ],
  quellen: [
    ['Gemeinsames Reglement Italien und Schweiz', 'Auf Italienisch, gültig seit 1. Januar 2026, für den ganzen See', 'https://cloud-ita.municipiumapp.it/s3/20252/allegati/aree-tematiche/caccia-e-pesca/lagomaggiore_rda2026.pdf'],
    ['Tessin: Gesetze zur Fischerei', 'RL 497 und 498, auf Italienisch', 'https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge/num/497'],
    ['Tessin: Sperrgebiete 2025 bis 2030', 'Dekret 923.250, auf Italienisch', 'https://www.lexfind.ch/tolv/249458/it'],
    ['Italien: Lizenzen für den See', 'FIPSAS Verbano Cusio Ossola, auf Italienisch', 'https://www.fipsasvco.it/media/LAGO_MAGGIORE/REGOLAMENTO_LAGO_MAGGIORE_2025.pdf'],
    ['Italien: Lizenz in der Lombardei', 'Region Lombardei, auf Italienisch', 'https://www.regione.lombardia.it/agricoltura/modalit--rilascio-licenze-di-pesca-a-e-b'],
    ['Italien: Ball am Boot', 'Ordinanza 03/24', 'https://www.fipsasvco.it/media/LAGO_MAGGIORE/ORDINANZA_03_24.pdf'],
    ['Italien: Fondotoce', 'Ordinanza 04/23, mit Karte', 'https://www.fipsasvco.it/media/LAGO_MAGGIORE/ORDINANZA_04_23.pdf']]
}, {
  id: 'mergozzo', name: 'Lago di Mergozzo', stand: '1. Januar 2027', ab: '2014-01-01', jahr: 2027,
  wo: 'Gelten für den Lago di Mergozzo in Italien. Das Fischrecht gehört der Gemeinde Mergozzo.',
  hin: 'Auf dem Mergozzosee sind nur Elektromotor und Ruder erlaubt.',
  arten: {
    Hecht: { m: 60, s: ['02-01', '04-30'], n: 5 }, Forelle: { m: 30, s: ['10-15', '01-31'], n: 5 }, Barsch: { m: 18, s: ['04-01', '05-31'], n: 5 },
    Felchen: { m: 30, s: ['12-15', '01-15'], n: 5 }, Seesaibling: { m: 25, s: ['10-04', '02-27'], n: 5 }, Zander: { m: 40, s: null, n: 5 }
  },
  nie: 'Alle Arten zusammen höchstens 5 Fische pro Tag und 70 im Jahr. Seesaibling: Schonzeit vom Montag nach dem ersten Sonntag im Oktober bis zum Samstag vor dem letzten Sonntag im Februar, oben steht sie für 2027. Schwarzbarsch ab 25 cm, Schonzeit 1. April bis 15. Juni. Karpfen ab 35 cm und Schleie ab 20 cm, Schonzeit Juni.',
  zeit: null, rolle: false, bach: null, qs: 'Gemeinde Mergozzo, Beschluss 77/2013', qf: 'Gemeinde Mergozzo, Reglement 2008 mit Änderung 2013 (Beschluss 77/2013)',
  heute: [[null, 'Benzin- und Dieselmotoren sind verboten', 'Das ganze Jahr, auf dem ganzen See. Elektromotor und Ruder sind erlaubt. Regionalreglement Nr. 1/1992, Art. 2 und 19'],
    [null, 'Nicht in Schilf und Naturschutzzonen fahren', 'Gilt für alle Boote. Regionalreglement Nr. 1/1992, Art. 2']],
  teile: [
    ['Lizenz und Karte', 'Reglement Mergozzo, Art. 2, Beschluss 77/2013', [
      'Es braucht beides: eine italienische Lizenz und die Karte der Gemeinde Mergozzo.',
      'Lizenz vom Piemont für Ausländer: Typ D, 14 Euro für 3 Monate.',
      'Karte der Gemeinde fürs Boot: für einen Tag, ein Wochenende, eine Woche oder ein Jahr. Frage vor Ort nach dem Preis, er wurde mehrmals angepasst.',
      'Fangbüchlein ausfüllen und Ende Jahr abgeben.']],
    ['Was wir nicht sicher wissen', 'Reglement Mergozzo, Art. 5', [
      'Für Zeiten, Ruten und Köder verweist die Gemeinde auf die Regeln der Region Piemont. Die haben wir hier nicht zusammengefasst.',
      'Frage beim Kauf der Karte, mit wie vielen Ruten du schleppen darfst.',
      'Der Staatsvertrag vom Lago Maggiore gilt hier nicht.']]
  ],
  quellen: [
    ['Masse, Schonzeiten und Fangzahl', 'Gemeinde Mergozzo, Beschluss 77/2013, auf Italienisch', 'https://www.comune.mergozzo.vb.it/it-it/download/n-77-pdf-10950-5-215-a7d7b25754e2f553f4b5323a76a09416'],
    ['Fischereireglement Mergozzo', 'Gemeinde Mergozzo, 2008, auf Italienisch', 'https://www.comune.mergozzo.vb.it/it-it/download/delibera-c-c-n-22-del-11-luglio-2008-pdf-10949-5-215-383727805a3da1cfce9e8debc2911043'],
    ['Fischerei in der Provinz', 'Provinz Verbano-Cusio-Ossola', 'https://www.provincia.verbano-cusio-ossola.it/approfondimenti/pesca/informazioni-e-regolamenti-pesca/']]
}, {
  id: 'hallwilersee', name: 'Hallwilersee', stand: '2. Januar 2027', ab: '2022-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Hallwilersee in den Kantonen Aargau und Luzern.',
  arten: {
    Hecht: { m: 50, s: ['02-01', '04-30'], n: 3 }, Forelle: { m: 50, s: ['09-16', '12-25'], n: 1 }, Barsch: { m: 15, s: null, n: 30 },
    Felchen: { m: 25, s: ['12-01', '02-10'], n: 25 }, Seesaibling: { m: 0, s: null, n: 0 }, Zander: { m: 50, s: ['04-01', '05-31'], n: 0 }
  },
  nie: 'Karpfen: ab 35 cm. Für den Seesaibling steht in der Übereinkunft nichts.',
  zeit: null, rolle: false, bach: null, qs: 'Übereinkunft § 15', qf: 'Übereinkunft § 15 und 16',
  heute: [[null, 'Höchstens 2 Ruten oder 2 Schnüre, je höchstens 5 Köder', 'Gilt auch beim Schleppen, Übereinkunft § 8'],
    [['12-26', '05-01'], 'Beim Schleppen mindestens 150 m vom Ufer weg bis 1. Mai', 'Gilt auch beim Spinnfischen vom Boot, Übereinkunft § 7', 'Kein Mindestabstand zum Ufer beim Schleppen']],
  teile: [
    ['Schleppen', 'Übereinkunft § 7 bis 9', [
      'Das ganze Jahr erlaubt.',
      'Höchstens 2 Ruten oder 2 Schnüre mit je höchstens 5 Ködern, Einfachhaken oder Drillinge.',
      'Vom 26. Dezember bis 1. Mai mindestens 150 m vom Ufer weg.',
      'Mit Patent darf man auch in der Nacht fischen.']],
    ['Sperrgebiete', 'Übereinkunft § 14, Schutzverordnung Luzern SRL 711 § 7', [
      'In den markierten Sperrgebieten ist im Luzerner Teil jeder Sport verboten, auch das Fischen. Sie sind auf unserer Karte nicht eingezeichnet.',
      'Im Aargauer Teil gelten die Schutzgebiete des Kantons und der Gemeinden. Auch sie fehlen auf unserer Karte.']],
    ['Haken und Köder', 'Übereinkunft § 6', [
      'Keine lebenden Köderfische.',
      'Tote Köderfische nur aus dem Hallwilersee und nur, wenn sie das Mindestmass haben.']],
    ['Immer dabei', 'Übereinkunft § 2 und 4', [
      'Fischereikarte des Kantons Aargau oder Patent des Kantons Luzern. Ohne Foto darauf auch ein amtlicher Ausweis.',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.']]
  ],
  quellen: [
    ['Übereinkunft über den Fischfang im Hallwilersee', 'Das gilt rechtlich, SAR 935.040, Fassung seit 1. Januar 2022', 'https://gesetzessammlungen.ag.ch/app/de/texts_of_law/935.040'],
    ['Schutzverordnung Baldegger- und Hallwilersee', 'Kanton Luzern, SRL 711', 'https://srl.lu.ch/app/de/texts_of_law/711']]
}, {
  id: 'sempachersee', name: 'Sempachersee', stand: '2. Januar 2027', ab: '2021-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Sempachersee im Kanton Luzern.',
  arten: {
    Hecht: { m: 45, s: ['03-15', '04-30'], n: 0 }, Forelle: { m: 35, s: ['10-01', '12-25'], n: 0 }, Barsch: { m: 15, s: null, n: 0 },
    Felchen: { m: 25, s: ['11-15', '12-25'], n: 15, x: 'Felchen heissen hier Balchen.' }, Seesaibling: { m: 22, s: ['10-01', '12-25'], n: 0 }, Zander: { m: 40, s: ['04-01', '05-31'], n: 0 }
  },
  nie: 'Aal: ab 50 cm. Die Nase ist das ganze Jahr geschützt, die Äsche hat vom 1. Januar bis 30. September Schonzeit. Krebse nur mit Bewilligung.',
  zeit: { sonne: 60 }, rolle: false, bach: null, qs: 'Fischereiverordnung § 12', qf: 'Fischereiverordnung § 12, 13 und 16',
  heute: [[null, 'Höchstens 6 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also fünf weglassen. Fischereiverordnung § 18'],
    [null, 'Schleppen nur bei Tageslicht', 'Fischereiverordnung § 14'],
    [null, 'Boote aus anderen Seen darf man nicht einwassern', 'Schutz vor der Quaggamuschel, Regierungsrat Luzern, 10. Dezember 2024'],
    [['11-15', '01-15'], 'Über dem Balchenberg nicht fischen bis 15. Januar', 'Fischereiverordnung § 16', 'Balchenberg jetzt offen'],
    [['04-01', '08-15'], 'Ruhezonen B gesperrt bis 15. August', 'Brutzeit der Wasservögel, Schutzverordnung § 8', 'Ruhezonen B jetzt offen']],
  teile: [
    ['Schleppen', 'Fischereiverordnung § 14 und 18', [
      'Höchstens 6 Anbissstellen pro Boot, egal wie viele Leute an Bord sind.',
      'Ruten und Seehunde darf man zusammen brauchen.',
      'Nur bei Tageslicht.']],
    ['Boot einwassern', 'Allgemeinverfügung des Regierungsrats vom 10. Dezember 2024', [
      'Immatrikulierte Boote, die nicht für den Sempachersee zugelassen sind oder vorher in einem anderen Gewässer lagen: verboten.',
      'Ruderboote ohne Nummer vor dem Einwassern reinigen.',
      'Gilt bis auf Widerruf, darum vorher beim Kanton nachfragen.']],
    ['Sperrgebiete', 'Schutzverordnung SRL 711c § 5 bis 8, Fischereiverordnung § 15 und 16', [
      'Ruhezone A für Wasservögel: das ganze Jahr gesperrt. Ausnahme: Angeln vom ruhig liegenden Boot vom 15. August bis 15. November.',
      'Ruhezone B: vom 1. April bis 15. August gesperrt.',
      'Die Zonen sind auf dem See mit Tafeln angeschrieben. Auf unserer Karte fehlen sie, nur die gelben Bojen sind eingezeichnet.',
      'Balchenberg: vom 15. November bis 15. Januar nicht fischen. Wo er genau liegt, steht nicht in der Verordnung.',
      'Während des Badebetriebs mindestens 100 m weg von Badeanlagen.',
      'Schilf, Binsen und Seerosen nicht befahren.']],
    ['Vom stehenden Boot', 'Fischereiverordnung § 18', [
      'Höchstens 2 Ruten.',
      'Hegene: 2 Ruten mit je einer Hegene, höchstens 6 Seitenschnüre mit je einem Einfachhaken.']],
    ['Haken und Köder', 'Fischereiverordnung § 18, 19 und 24', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische. Tote nur aus dem Sempachersee.',
      'Zum Landen der Feumer. Echolot ist erlaubt.']],
    ['Gefangene Fische', 'Fischereiverordnung § 26', [
      'Zu klein, geschützt oder in der Schonzeit: sofort und sorgfältig zurücksetzen, wenn der Fisch überleben kann.',
      'Fischen, nur um die Fische wieder freizulassen, ist verboten.']],
    ['Immer dabei', 'Fischereiverordnung § 22 und 27', [
      'Patent des Kantons Luzern für den Sempachersee.',
      'Fangstatistik führen und bis 15. Januar abgeben. Das Fangbuch dieser App ersetzt sie nicht.',
      'Die Angelgeräte überwachen.']]
  ],
  quellen: [
    ['Fischereiverordnung Luzern', 'Das gilt rechtlich, SRL 721, Fassung seit 1. Januar 2021', 'https://srl.lu.ch/app/de/texts_of_law/721'],
    ['Schutzverordnung Sempachersee', 'SRL 711c, Fassung seit 1. September 2026', 'https://srl.lu.ch/app/de/texts_of_law/711c'],
    ['Einwasserungsverbot', 'Allgemeinverfügung des Regierungsrats Luzern', 'https://lawa.lu.ch/-/media/LAWA/Dokumente/njf/lebensraeume/neobiota/Allgemeinverfuegung_Einwasserungsverbot.pdf']]
}, {
  id: 'sarnersee', name: 'Sarnersee', stand: '2. Januar 2027', ab: '2027-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Sarnersee im Kanton Obwalden.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 }, Forelle: { m: 45, s: ['10-01', '12-25'], n: 5, x: 'Forellen und Seesaiblinge zusammen höchstens 5 pro Tag.' }, Barsch: { m: 15, s: null, n: 0 },
    Felchen: { m: 25, s: ['11-01', '01-15'], n: 15 }, Seesaibling: { m: 22, s: ['10-01', '12-31'], n: 5, x: 'Forellen und Seesaiblinge zusammen höchstens 5 pro Tag.' }, Zander: { m: 45, s: ['03-15', '06-15'], n: 0 }
  },
  nie: 'Der Seesaibling heisst hier Rötel. Felchen: höchstens 300 pro Jahr. Äsche: ab 38 cm, Schonzeit 1. November bis 31. Mai, höchstens 5 pro Jahr. Einheimische Krebse sind das ganze Jahr geschützt.',
  zeit: { s: ['03-01', '10-31'], sommer: [4, 22], winter: [6, 20] }, rolle: false, bach: null, qs: 'Schonvorschriften Art. 1', qf: 'Schonvorschriften Art. 1 und 2, AB Art. 15',
  heute: [[null, 'Höchstens 6 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also fünf weglassen. AB Art. 12'],
    [null, 'Seehunde verboten, über und unter Wasser', 'Sideplaner und Rutenhunde höchstens 20 m vom Boot weg, AB Art. 12'],
    [null, 'Schleppen nur bei Tageslicht', 'AB Art. 17'],
    [null, 'Live-Sonar nicht einmal mitführen', 'Gemeint sind Echolote, die Fische in Echtzeit zeigen. Ein gewöhnliches Echolot ist damit nicht gemeint, AB Art. 12']],
  teile: [
    ['Schleppen', 'AB Art. 12 und 17', [
      'Höchstens 6 Anbissstellen pro Boot, Ruten und Tiefseerolle zusammen.',
      'Seehunde sind verboten, über und unter Wasser.',
      'Sideplaner und Rutenhunde sind erlaubt, höchstens 20 m vom Boot weg.',
      'Nur bei Tageslicht, mit weissem Ball.']],
    ['Vom stehenden Boot', 'Fischereiverordnung Art. 20, AB Art. 12', [
      'Höchstens 2 Ruten.',
      'Hegene: höchstens 6 Seitenschnüre mit je einem Einfachhaken.']],
    ['Haken und Köder', 'AB Art. 10 und 12, Fischereiverordnung Art. 23', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische.',
      'Zum Landen der Feumer, das Gaff ist verboten.']],
    ['Gefangene Fische', 'AB Art. 8', [
      'Zu klein, geschützt oder in der Schonzeit: sofort mit nassen Händen zurücksetzen. Kann der Fisch nicht überleben: töten und zurück ins Wasser.']],
    ['Immer dabei', 'AB Art. 2a, 7, 16 und 19a, Fischereiverordnung Art. 22', [
      'Patent des Kantons Obwalden, als Karte oder in der Patent-App Obwalden.',
      'Jeden behaltenen Fisch sofort eintragen, auch Tage ohne Fang. Das Fangbuch dieser App ersetzt die Statistik nicht.',
      'Die Angelgeräte dauernd beaufsichtigen.',
      'Seerosen, Schilf und Binsen nicht befahren.',
      'Netze der Berufsfischer haben Vorrang.']]
  ],
  quellen: [
    ['Ausführungsbestimmungen über die Fischerei (AB)', 'Das gilt rechtlich, GDB 651.211, Fassung seit 1. Januar 2027', 'https://gdb.ow.ch/app/de/texts_of_law/651.211'],
    ['Schonvorschriften über die Fischerei', 'GDB 651.214, Schonzeiten und Mindestmasse', 'https://gdb.ow.ch/app/de/texts_of_law/651.214'],
    ['Fischereiverordnung Obwalden', 'GDB 651.21', 'https://gdb.ow.ch/app/de/texts_of_law/651.21']]
}, {
  id: 'lungerersee', name: 'Lungerersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Lungerersee im Kanton Obwalden. Es braucht ein eigenes Patent der Gemeinde Lungern, das Patent des Kantons gilt hier nicht.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 }, Forelle: { m: 35, s: ['10-01', '12-25'], n: 0, x: 'Gilt für Bach- und Seeforelle. Regenbogenforellen muss man behalten und sofort töten.' }, Barsch: { m: 15, s: null, n: 0 },
    Felchen: { m: 25, s: ['11-01', '01-15'], n: 0 }, Seesaibling: { m: 22, s: ['10-01', '12-31'], n: 0 }, Zander: { m: 45, s: ['03-15', '06-15'], n: 0 }
  },
  nie: 'Wie viele Fische pro Tag erlaubt sind, legt die Gemeinde Lungern fest, es steht auf dem Patent. Äsche: ab 38 cm, Schonzeit 1. November bis 31. Mai. Einheimische Krebse sind das ganze Jahr geschützt.',
  zeit: { s: ['03-01', '10-31'], sommer: [4, 22], winter: [6, 20] }, rolle: false, bach: null, qs: 'Schonvorschriften Art. 1', qf: 'Schonvorschriften Art. 1 und 2, AB Lungerersee Art. 8 und 10',
  heute: [[['12-01', '12-25'], 'Jede Fischerei verboten bis 25. Dezember', 'AB Lungerersee Art. 11', 'Der See ist offen, gesperrt nur vom 1. bis 25. Dezember'],
    [null, 'Höchstens 6 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also fünf weglassen. AB Lungerersee Art. 8'],
    [null, 'Seehunde verboten, über und unter Wasser', 'Sideplaner und Rutenhunde höchstens 10 m vom Boot weg, AB Lungerersee Art. 8'],
    [null, 'Schleppen nur bei Tageslicht', 'AB Lungerersee Art. 11']],
  teile: [
    ['Schleppen', 'AB Lungerersee Art. 8 und 11', [
      'Höchstens 6 Anbissstellen pro Boot, Ruten und Tiefseerolle zusammen.',
      'Seehunde sind verboten, über und unter Wasser.',
      'Sideplaner und Rutenhunde sind erlaubt, höchstens 10 m vom Boot weg.',
      'Nur bei Tageslicht, mit weissem Ball.']],
    ['Vom stehenden Boot', 'Fischereiverordnung Art. 20, AB Lungerersee Art. 8', [
      'Höchstens 2 Ruten, Gäste nur eine.',
      'Hegene: höchstens 6 Seitenschnüre mit je einem Einfachhaken.']],
    ['Haken und Köder', 'AB Lungerersee Art. 5, 7 und 8', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Tote Köderfische sind erlaubt.',
      'Zum Landen muss man einen Feumer brauchen.']],
    ['Gefangene Fische', 'AB Lungerersee Art. 5 und 8', [
      'Regenbogenforellen: alle behalten und sofort töten.',
      'Zu klein, geschützt oder in der Schonzeit: sofort mit nassen Händen zurücksetzen. Kann der Fisch nicht überleben: töten und zurück ins Wasser.',
      'Fischen, nur um die Fische wieder freizulassen, ist verboten. Fische nicht lebend aufbewahren und nicht austauschen.']],
    ['Immer dabei', 'AB Lungerersee Art. 2, 11 und 13', [
      'Patent für den Lungerersee, auch zum Fischen vom Ufer.',
      'Jeden behaltenen Fisch sofort eintragen, bevor man weiterfischt. Das Fangbuch dieser App ersetzt die Statistik nicht.',
      'Seerosen, Schilf und Binsen nicht befahren.']]
  ],
  quellen: [
    ['Ausführungsbestimmungen Lungerersee (AB)', 'Das gilt rechtlich, GDB 651.215, Fassung seit 1. Januar 2026', 'https://gdb.ow.ch/app/de/texts_of_law/651.215'],
    ['Schonvorschriften über die Fischerei', 'GDB 651.214, Schonzeiten und Mindestmasse', 'https://gdb.ow.ch/app/de/texts_of_law/651.214']]
}
, {
  id: 'thunersee', name: 'Thunersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Thunersee im Kanton Bern.',
  arten: {
    Hecht: { m: 45, s: ['03-01', '04-30'], n: 5 }, Forelle: { m: 45, s: ['09-01', '01-31'], n: 3, x: 'Höchstens 30 pro Jahr aus Brienzer-, Thuner- und Bielersee zusammen.' }, Barsch: { m: 15, s: null, n: 100 },
    Felchen: { m: 25, s: ['10-01', '12-31'], n: 15 }, Seesaibling: { m: 22, s: ['10-01', '12-31'], n: 6, x: 'Forellen und Saiblinge zusammen höchstens 6 pro Tag.' }, Zander: { m: 0, s: ['04-01', '05-31'], n: 5 }
  },
  nie: 'Die Felchenschonzeit ab 1. Oktober gilt höchstens bis Ende 2028. Kanadische Seeforelle: ab 22 cm, Schonzeit 1. November bis 31. Dezember. Das ganze Jahr geschützt: Äsche, Aal, Nase und weitere seltene Arten.',
  zeit: { sommer: [5, 24], winter: [6, 20] }, rolle: false, bach: null, qs: 'Direktionsverordnung, Anhang 1', qf: 'Direktionsverordnung Art. 14 und Anhang 1, Stand 1. Januar 2026',
  heute: [[null, 'Höchstens 6 Köder pro Patent und 10 pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also einen weglassen. Direktionsverordnung Art. 20'],
    [['09-01', '12-31'], 'Flussmündungen gesperrt bis 31. Dezember', 'Je 200 m um Aare und Schifffahrtskanal, Kander und Kraftwerk Spiez. Auf der Karte orange, Anhang 2', 'Flussmündungen jetzt offen']],
  teile: [
    ['Schleppen', 'Direktionsverordnung Art. 13 und 20', [
      'Höchstens 6 Köder pro Person mit Patent, höchstens 10 pro Boot.',
      'Pro Köder höchstens 3 Haken, auch Drillinge.']],
    ['Schongebiete', 'Direktionsverordnung Art. 9 und Anhang 2', [
      'Vom 1. September bis 31. Dezember nicht fischen: 200 m um die Mündungen von Aare und Schifffahrtskanal, um die Kandermündung und um den Kanal des Kraftwerks Spiez. Auf unserer Karte orange.',
      'Weissenau: vom Ende des rechten Aaredamms dem Fahrverbot entlang bis zur Sturmwarnung Neuhaus das ganze Jahr nicht fischen. Auf unserer Karte rot.',
      'Gwattlischenmoos: das ganze Jahr nicht fischen. Auf unserer Karte rot.',
      'An der Kandermündung darf man Trüschen das ganze Jahr fischen.',
      'Bei Anlegestellen nicht fischen, während ein Kursschiff ankommt oder abfährt.']],
    ['Vom stehenden Boot', 'Direktionsverordnung Art. 20', [
      'Höchstens 2 Ruten mit je höchstens 2 Ködern.',
      'Hegene: je Rute höchstens 5 Köder mit je einem Einfachhaken.',
      'Oder 6 Schäubli und eine Rute.']],
    ['Haken und Köder', 'Direktionsverordnung Art. 5, 13 und 18', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische.',
      'Fische nicht anfüttern.']],
    ['Gefangene Fische', 'Direktionsverordnung Art. 4 und 4a', [
      'Behaltene Fische sofort betäuben und töten, bevor man den Haken löst. Nicht austauschen.',
      'Zu klein, geschützt oder in der Schonzeit: sofort zurücksetzen, möglichst ohne anzufassen. Sitzt der Haken tief: Schnur direkt vor dem Maul abschneiden.']],
    ['Immer dabei', 'Direktionsverordnung Art. 5, 10 und 10b, Anhang 3', [
      'Patent des Kantons Bern und ein amtlicher Ausweis mit Foto.',
      'Jeden behaltenen Fisch ab 15 cm sofort eintragen, bevor man weiterfischt. Das Fangbuch dieser App ersetzt die Statistik nicht.',
      'Die Angelgeräte nie unbeaufsichtigt lassen.']]
  ],
  quellen: [
    ['Direktionsverordnung über die Fischerei', 'Das gilt rechtlich, BSG 923.111.1, mit Anhängen, Fassung seit 1. Januar 2026', 'https://www.belex.sites.be.ch/app/de/texts_of_law/923.111.1'],
    ['Verordnung über die Fischerei', 'BSG 923.111, erlaubte Zeiten in Art. 13', 'https://www.belex.sites.be.ch/app/de/texts_of_law/923.111']]
}, {
  id: 'brienzersee', name: 'Brienzersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Brienzersee im Kanton Bern.',
  arten: {
    Hecht: { m: 45, s: ['03-01', '04-30'], n: 5 }, Forelle: { m: 45, s: ['09-01', '01-31'], n: 3, x: 'Höchstens 30 pro Jahr aus Brienzer-, Thuner- und Bielersee zusammen.' }, Barsch: { m: 15, s: null, n: 100 },
    Felchen: { m: 18, s: ['11-01', '12-31'], n: 25 }, Seesaibling: { m: 22, s: ['11-01', '12-31'], n: 6, x: 'Forellen und Saiblinge zusammen höchstens 6 pro Tag.' }, Zander: { m: 0, s: ['04-01', '05-31'], n: 5 }
  },
  nie: 'Kanadische Seeforelle: ab 22 cm, Schonzeit 1. November bis 31. Dezember. Das ganze Jahr geschützt: Äsche, Aal, Nase und weitere seltene Arten.',
  zeit: { sommer: [5, 24], winter: [6, 20] }, rolle: false, bach: null, qs: 'Direktionsverordnung, Anhang 1', qf: 'Direktionsverordnung Art. 14 und Anhang 1, Stand 1. Januar 2026',
  heute: [[null, 'Höchstens 6 Köder pro Patent und 10 pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also einen weglassen. Direktionsverordnung Art. 20'],
    [['09-01', '12-31'], 'Flussmündungen gesperrt bis 31. Dezember', 'Je 200 m um Aare und Lütschine, Trüschen sind erlaubt. Auf der Karte orange, Anhang 2', 'Flussmündungen jetzt offen']],
  teile: [
    ['Schleppen', 'Direktionsverordnung Art. 13 und 20', [
      'Höchstens 6 Köder pro Person mit Patent, höchstens 10 pro Boot.',
      'Pro Köder höchstens 3 Haken, auch Drillinge.']],
    ['Schongebiete', 'Direktionsverordnung Art. 9 und Anhang 2', [
      'Vom 1. September bis 31. Dezember nicht fischen: 200 m um die Mündungen von Aare und Lütschine. Auf unserer Karte orange.',
      'Trüschen darf man dort das ganze Jahr fischen.',
      'Bei Anlegestellen nicht fischen, während ein Kursschiff ankommt oder abfährt.']],
    ['Vom stehenden Boot', 'Direktionsverordnung Art. 20', [
      'Höchstens 2 Ruten mit je höchstens 2 Ködern.',
      'Hegene: je Rute höchstens 5 Köder mit je einem Einfachhaken.',
      'Oder 6 Schäubli und eine Rute.']],
    ['Haken und Köder', 'Direktionsverordnung Art. 5, 13 und 18', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische.',
      'Fische nicht anfüttern.']],
    ['Gefangene Fische', 'Direktionsverordnung Art. 4 und 4a', [
      'Behaltene Fische sofort betäuben und töten, bevor man den Haken löst. Nicht austauschen.',
      'Zu klein, geschützt oder in der Schonzeit: sofort zurücksetzen, möglichst ohne anzufassen. Sitzt der Haken tief: Schnur direkt vor dem Maul abschneiden.']],
    ['Immer dabei', 'Direktionsverordnung Art. 5, 10 und 10b, Anhang 3', [
      'Patent des Kantons Bern und ein amtlicher Ausweis mit Foto.',
      'Jeden behaltenen Fisch ab 15 cm sofort eintragen, bevor man weiterfischt. Das Fangbuch dieser App ersetzt die Statistik nicht.',
      'Die Angelgeräte nie unbeaufsichtigt lassen.']]
  ],
  quellen: [
    ['Direktionsverordnung über die Fischerei', 'Das gilt rechtlich, BSG 923.111.1, mit Anhängen, Fassung seit 1. Januar 2026', 'https://www.belex.sites.be.ch/app/de/texts_of_law/923.111.1'],
    ['Verordnung über die Fischerei', 'BSG 923.111, erlaubte Zeiten in Art. 13', 'https://www.belex.sites.be.ch/app/de/texts_of_law/923.111']]
}, {
  id: 'bielersee', name: 'Bielersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Bielersee im Kanton Bern.',
  arten: {
    Hecht: { m: 45, s: ['03-01', '04-30'], n: 5 }, Forelle: { m: 45, s: ['09-01', '01-31'], n: 3, x: 'Höchstens 30 pro Jahr aus Brienzer-, Thuner- und Bielersee zusammen.' }, Barsch: { m: 15, s: null, n: 100 },
    Felchen: { m: 23, s: ['11-01', '12-31'], n: 20 }, Seesaibling: { m: 22, s: ['11-01', '12-31'], n: 6, x: 'Forellen und Saiblinge zusammen höchstens 6 pro Tag.' }, Zander: { m: 0, s: ['04-01', '05-31'], n: 5 }
  },
  nie: 'Das Felchenmass von 23 cm gilt höchstens bis Ende 2028. Kanadische Seeforelle: ab 22 cm, Schonzeit 1. November bis 31. Dezember. Das ganze Jahr geschützt: Äsche, Aal, Nase und weitere seltene Arten.',
  zeit: { sommer: [5, 24], winter: [6, 20] }, rolle: false, bach: null, qs: 'Direktionsverordnung, Anhang 1', qf: 'Direktionsverordnung Art. 14 und Anhang 1, Stand 1. Januar 2026',
  heute: [[null, 'Höchstens 6 Köder pro Patent und 10 pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also einen weglassen. Direktionsverordnung Art. 20']],
  teile: [
    ['Schleppen', 'Direktionsverordnung Art. 13 und 20', [
      'Höchstens 6 Köder pro Person mit Patent, höchstens 10 pro Boot.',
      'Pro Köder höchstens 3 Haken, auch Drillinge.']],
    ['Schongebiete', 'Direktionsverordnung Art. 9 und Anhang 2', [
      'Mündung des Twannbachs: im Umkreis, den die Tafeln zeigen, das ganze Jahr nicht fischen. Auf unserer Karte rot, ungefähr.',
      'Hagneck: bis zu den Tafeln bei den zwei Mündungen der Aare das ganze Jahr nicht fischen. Auf unserer Karte rot, ungefähr.',
      'Naturschutzgebiete wie bei der St. Petersinsel sind auf unserer Karte nicht eingezeichnet, es gelten die Bojen und Tafeln.',
      'Bei Anlegestellen nicht fischen, während ein Kursschiff ankommt oder abfährt.']],
    ['Vom stehenden Boot', 'Direktionsverordnung Art. 20', [
      'Höchstens 2 Ruten mit je höchstens 2 Ködern.',
      'Hegene: je Rute höchstens 5 Köder mit je einem Einfachhaken.',
      'Oder 6 Schäubli und eine Rute.']],
    ['Haken und Köder', 'Direktionsverordnung Art. 5, 13 und 18', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische.',
      'Fische nicht anfüttern.']],
    ['Gefangene Fische', 'Direktionsverordnung Art. 4 und 4a', [
      'Behaltene Fische sofort betäuben und töten, bevor man den Haken löst. Nicht austauschen.',
      'Zu klein, geschützt oder in der Schonzeit: sofort zurücksetzen, möglichst ohne anzufassen. Sitzt der Haken tief: Schnur direkt vor dem Maul abschneiden.']],
    ['Immer dabei', 'Direktionsverordnung Art. 5, 10 und 10b, Anhang 3', [
      'Patent des Kantons Bern und ein amtlicher Ausweis mit Foto.',
      'Jeden behaltenen Fisch ab 15 cm sofort eintragen, bevor man weiterfischt. Das Fangbuch dieser App ersetzt die Statistik nicht.',
      'Die Angelgeräte nie unbeaufsichtigt lassen.']]
  ],
  quellen: [
    ['Direktionsverordnung über die Fischerei', 'Das gilt rechtlich, BSG 923.111.1, mit Anhängen, Fassung seit 1. Januar 2026', 'https://www.belex.sites.be.ch/app/de/texts_of_law/923.111.1'],
    ['Verordnung über die Fischerei', 'BSG 923.111, erlaubte Zeiten in Art. 13', 'https://www.belex.sites.be.ch/app/de/texts_of_law/923.111']]
}, {
  id: 'neuenburgersee', name: 'Neuenburgersee', stand: '2. Januar 2027', ab: '2025-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Neuenburgersee in den Kantonen Neuenburg, Waadt und Freiburg.',
  arten: {
    Hecht: { m: 45, s: ['04-01', '04-20'], n: 7, x: 'Höchstens 100 pro Jahr.' }, Forelle: { m: 40, s: ['10-25', '01-16'], n: 3, x: 'Höchstens 30 pro Jahr.' }, Barsch: { m: 0, s: ['04-15', '05-31'], n: 80, x: 'Jeden gefangenen Egli muss man behalten.' },
    Felchen: { m: 25, s: ['10-15', '02-29'], n: 8 }, Seesaibling: { m: 0, s: ['01-01', '12-31'], n: 0, x: 'Das ganze Jahr geschützt.' }, Zander: { m: 0, s: null, n: 0 }
  },
  nie: 'Wels: ab 50 cm, Schonzeit 15. Mai bis 15. Juni. Das ganze Jahr geschützt: Seesaibling, Äsche, Aal, Nase und Bitterling. Krebse fangen ist verboten.',
  zeit: { sommer: [5, 22], winter: [7, 19] }, rolle: false, bach: null, schlepp: ['11-01', '01-16'], qs: 'Auszug aus der Gesetzgebung 2027', qf: 'Auszug aus der Gesetzgebung, Ausgabe 2027',
  heute: [[['11-01', '01-16'], 'Schleppen verboten bis 16. Januar', 'Auszug aus der Gesetzgebung 2027', 'Schleppen erlaubt, verboten nur vom 1. November bis 16. Januar'],
    [null, 'Höchstens 12 Köder beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, das passt. Auszug aus der Gesetzgebung 2027'],
    [['10-01', '01-31'], 'Bei Bachmündungen 300 m Abstand bis 31. Januar', 'Auf der Karte orange', 'Beim Schleppen 100 m Abstand von Bachmündungen']],
  teile: [
    ['Schleppen', 'Auszug aus der Gesetzgebung 2027', [
      'Verboten vom 1. November bis zum Tag vor der Eröffnung der Forellenfischerei. Sie geht 2027 am 17. Januar auf.',
      'Höchstens 12 Köder mit je höchstens 3 Haken direkt am Köder.',
      'Abstand zu Netzen und Reusen halten.']],
    ['Sperrgebiete', 'Auszug aus der Gesetzgebung 2027', [
      'Vogelschutzgebiete am Südufer, im Fanel und bei Grandson: weder vom Ufer noch vom Boot fischen. In einem Teil davon ist auch das Befahren verboten, auf unserer Karte steht es beim Antippen.',
      'Bach- und Flussmündungen und Zihlkanal: vom 1. Oktober bis 31. Januar 300 m Abstand, sonst beim Schleppen 100 m. Auf unserer Karte ist der grosse Abstand orange.',
      'Kleine Bäche ohne Namen fehlen auf unserer Karte.',
      'Mindestens 30 m weg von markierten Badeplätzen. In Häfen und bei ihrer Einfahrt nicht auswerfen.',
      'Bei Landestegen nicht fischen, während ein Kursschiff ankommt oder abfährt.']],
    ['Zeiten', 'Auszug aus der Gesetzgebung 2027', [
      'Vom Boot: Winterzeit 7 bis 19 Uhr, Sommerzeit 5 bis 22 Uhr.',
      'Eine Stunde nach Schluss darf man mit Fischereigeräten oder Fischen nicht mehr auf dem See sein.']],
    ['Vom stehenden Boot', 'Auszug aus der Gesetzgebung 2027', [
      'Höchstens 3 Schwebangeln, 2 Setzangeln und 1 Wurfangel.',
      'Hegene, hier Gambe genannt: nur eine, höchstens 6 Einfachhaken. Für Egli verboten vom 15. April bis 31. Mai, für Felchen vom 15. Oktober bis Ende Februar.',
      'Mit der Hegene auf Felchen nur, wo es mindestens 20 m tief ist.']],
    ['Haken und Köder', 'Auszug aus der Gesetzgebung 2027', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische. Tote nur aus dem Neuenburgersee.']],
    ['Gefangene Fische', 'Auszug aus der Gesetzgebung 2027', [
      'Sofort töten. Mit Sachkundenachweis darf man sie bis zum Ende des Fischertags lebend halten, aber nicht wieder freilassen.']]
  ],
  quellen: [
    ['Auszug aus der Gesetzgebung, Ausgabe 2027', 'Kanton Freiburg, deutsch und französisch', 'https://www.fr.ch/de/document/581056'],
    ['Wasser- und Zugvogelreservate', 'Bundesinventar, Bundesamt für Umwelt', 'https://map.geo.admin.ch/?layers=ch.bafu.bundesinventare-vogelreservate']]
}, {
  id: 'murtensee', name: 'Murtensee', stand: '2. Januar 2027', ab: '2025-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Murtensee in den Kantonen Freiburg und Waadt.',
  arten: {
    Hecht: { m: 45, s: ['03-15', '04-15'], n: 5, x: 'Höchstens 100 pro Jahr.' }, Forelle: { m: 45, s: ['10-25', '01-16'], n: 2, x: 'Höchstens 20 pro Jahr.' }, Barsch: { m: 0, s: ['04-15', '05-31'], n: 70, x: 'Jeden gefangenen Egli muss man behalten.' },
    Felchen: { m: 30, s: ['10-15', '12-31'], n: 8, x: 'Höchstens 100 pro Jahr.' }, Seesaibling: { m: 0, s: null, n: 0 }, Zander: { m: 0, s: null, n: 5, x: 'Höchstens 50 pro Jahr.' }
  },
  nie: 'Wels: ab 50 cm, Schonzeit 15. Mai bis 15. Juni. Das ganze Jahr geschützt: Äsche, Aal, Nase und Bitterling. Krebse fangen ist verboten.',
  zeit: { sommer: [4, 22], winter: [6, 19] }, rolle: false, bach: null, schlepp: ['11-01', '01-16'], qs: 'Auszug aus der Gesetzgebung 2027', qf: 'Auszug aus der Gesetzgebung, Ausgabe 2027',
  heute: [[['11-01', '01-16'], 'Schleppen verboten bis 16. Januar', 'Auszug aus der Gesetzgebung 2027', 'Schleppen erlaubt, verboten nur vom 1. November bis 16. Januar'],
    [null, 'Höchstens 8 Köder pro Person und 16 pro Boot beim Schleppen', 'Auszug aus der Gesetzgebung 2027'],
    [['10-25', '01-16'], 'Bei drei Mündungen 300 m Abstand bis 16. Januar', 'Broye, Chandon und Löwenbergbach, auf der Karte orange', 'Mündungen von Broye, Chandon und Löwenbergbach offen, ausser in abgegrenzten Bereichen']],
  teile: [
    ['Schleppen', 'Auszug aus der Gesetzgebung 2027', [
      'Verboten vom 1. November bis zum Tag vor der Eröffnung der Forellenfischerei. Sie geht 2027 am 17. Januar auf.',
      'Höchstens 8 Köder pro Person, höchstens 16 pro Boot, je höchstens 3 Haken direkt am Köder.']],
    ['Sperrgebiete', 'Auszug aus der Gesetzgebung 2027', [
      'Mündungen von Broye, Chandon und Löwenbergbach: 300 m Abstand, solange die Forelle Schonzeit hat. Auf unserer Karte orange.',
      'Bei der Mündung der Broye ist das Fischen in den abgegrenzten Bereichen das ganze Jahr verboten. Sie fehlen auf unserer Karte, es gelten die Bojen und Tafeln.',
      'Mindestens 30 m weg von markierten Badeplätzen. In Häfen und bei ihrer Einfahrt nicht auswerfen.',
      'Bei Landestegen nicht fischen, während ein Kursschiff ankommt oder abfährt.']],
    ['Zeiten', 'Auszug aus der Gesetzgebung 2027', [
      'Winterzeit 6 bis 19 Uhr, Sommerzeit 4 bis 22 Uhr.',
      'Eine halbe Stunde nach Schluss darf man mit Fischereigeräten oder Fischen nicht mehr auf dem See sein.']],
    ['Vom stehenden Boot', 'Auszug aus der Gesetzgebung 2027', [
      'Höchstens 3 Schwebangeln, 3 Senkangeln, 3 Setzangeln oder 1 Wurfangel.',
      'Hegene, hier Gambe genannt: nur eine, höchstens 5 Einfachhaken. Für Egli verboten vom 15. April bis 31. Mai, für Felchen vom 15. Oktober bis 31. Dezember.']],
    ['Haken und Köder', 'Auszug aus der Gesetzgebung 2027', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Keine lebenden Köderfische. Tote nur aus dem Murtensee.']],
    ['Gefangene Fische', 'Auszug aus der Gesetzgebung 2027', [
      'Sofort töten. Mit Sachkundenachweis darf man sie bis zum Ende des Fischertags lebend halten, aber nicht wieder freilassen.']]
  ],
  quellen: [
    ['Auszug aus der Gesetzgebung, Ausgabe 2027', 'Kanton Freiburg, deutsch und französisch', 'https://www.fr.ch/de/document/581006']]
}, {
  id: 'lacdejoux', name: 'Lac de Joux', stand: '2. Januar 2027', ab: '2023-11-08', jahr: 2027,
  wo: 'Gelten für den Lac de Joux im Kanton Waadt. Für Lac Brenet und Lac Ter gibt es zum Teil andere Regeln.',
  arten: {
    Hecht: { m: 50, s: ['04-10', '05-10'], n: 3, x: 'Höchstens 50 pro Jahr.' }, Forelle: { m: 45, s: ['10-15', '01-15'], n: 2, x: 'Höchstens 5 pro Jahr.' }, Barsch: { m: 15, s: ['04-15', '05-31'], n: 50, x: 'Höchstens 600 pro Jahr.' },
    Felchen: { m: 30, s: ['11-01', '12-15'], n: 8, x: 'Höchstens 50 pro Jahr.' }, Seesaibling: { m: 0, s: null, n: 0 }, Zander: { m: 0, s: null, n: 0 }
  },
  nie: 'Die Äsche ist das ganze Jahr geschützt. Krebse nur mit Bewilligung. Zu Seesaibling und Zander steht in den Weisungen kein Mass.',
  zeit: { sommer: [5, 22], winter: [7, 19] }, rolle: false, bach: null, qs: 'Weisungen Art. 5', qf: 'Weisungen Art. 5 und 27',
  heute: [[['10-15', '01-15'], 'Schleppen nur auf Hecht mit Ködern ab 18 cm bis 15. Januar', 'Schonzeit der Forelle, Weisungen Art. 17', 'Keine Mindestgrösse für Köder beim Schleppen'],
    [null, 'Höchstens 5 Schnüre und 5 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also sechs weglassen. Weisungen Art. 17'],
    [null, 'Schnüre höchstens 100 m lang und 25 m neben dem Boot', 'Gilt für Seehunde und Sideplaner, Weisungen Art. 17']],
  teile: [
    ['Schleppen', 'Weisungen Art. 10 und 17', [
      'Es braucht das Patent C, es schliesst das Schleppen ein.',
      'Höchstens 5 Schnüre pro Boot mit zusammen höchstens 5 Ködern, je höchstens 3 Haken.',
      'Höchstens 100 m hinter dem Boot und 25 m auf jeder Seite.',
      'Während der Schonzeit der Forelle nur auf Hecht, mit Ködern ab 18 cm. Haken und Tauchschaufel zählen nicht mit.',
      'Mit weissem Ball darf man in der inneren Uferzone dem Ufer entlang fahren, höchstens 10 km/h.']],
    ['Sperrgebiete', 'Weisungen Art. 8', [
      'Mündung der Orbe bis zur Linie Chez le Poisson bis Rocheray: nicht fischen. Auf unserer Karte rot.',
      'Mündung der Lionne in L’Abbaye, 45 m um den Steg: nicht fischen. Auf unserer Karte rot.',
      'Von der Schleuse aus nicht fischen.',
      'Mindestens 20 m weg von Bojen mit Fischereigeräten, wenn man ankert.']],
    ['Vom stehenden Boot', 'Weisungen Art. 18 und 19', [
      'Höchstens 3 Angeln mit je einem Köder.',
      'Hegene, hier Gambe genannt: nur eine, höchstens 6 Einfachhaken. Für Egli verboten vom 15. April bis 31. Mai, für Felchen vom 1. November bis 15. Dezember.']],
    ['Haken und Köder', 'Weisungen Art. 23 und 24', [
      'Widerhaken nur mit Sachkundenachweis.',
      'Köderfische nur aus dem Vallée de Joux. Lebende sind beim Schleppen verboten.']],
    ['Gefangene Fische', 'Weisungen Art. 5 und 25', [
      'Zu klein oder in der Schonzeit: sofort und sorgfältig zurücksetzen. Kann der Fisch nicht überleben: töten und zurück ins Wasser.']],
    ['Immer dabei', 'Weisungen Art. 14 und 28', [
      'Patent und ein amtlicher Ausweis mit Foto.',
      'Kontrollheft: Tag und See zu Beginn eintragen, jeden Fang sofort. Das Fangbuch dieser App ersetzt es nicht.']]
  ],
  quellen: [
    ['Weisungen Lac de Joux, Brenet und Ter', 'Das gilt rechtlich, Kanton Waadt, 8. November 2023, auf Französisch', 'https://www.vd.ch/fileadmin/user_upload/themes/environnement/biodiversite/fichiers_pdf/P%C3%AAche/L%C3%A9gislation/DIRECTIVES_JOUX_2023.pdf']]
}
, {
  id: 'silsersee', name: 'Silsersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Silsersee, Lej da Segl, im Kanton Graubünden. Fischen vom Boot ist hier ein privates Recht, das Patent des Kantons allein reicht dafür nicht.',
  arten: {
    Hecht: { m: 0, s: ['10-01', '04-30'], n: 0 }, Forelle: { m: 26, s: ['10-01', '04-30'], n: 6, x: 'Forellen und Saiblinge zusammen höchstens 6 pro Tag.' }, Barsch: { m: 0, s: ['10-01', '04-30'], n: 0 },
    Felchen: { m: 0, s: ['10-01', '04-30'], n: 0 }, Seesaibling: { m: 24, s: ['10-01', '04-30'], n: 6, x: 'Forellen und Saiblinge zusammen höchstens 6 pro Tag. Kanadischer Seesaibling, Namaycush: kein Mass und keine Höchstzahl.' }, Zander: { m: 0, s: ['10-01', '04-30'], n: 0 }
  },
  nie: 'Ausserhalb der Saison vom 1. Mai bis 30. September ist das Fischen verboten. Kanadischer Seesaibling, Namaycush: kein Mass und keine Höchstzahl.',
  zeit: { sommer: [5, 23], winter: [5, 23] }, rolle: false, bach: null, qs: 'Betriebsvorschriften Art. 11', qf: 'Betriebsvorschriften Art. 11, 19 bis 23 und Anhang 1 und 2',
  heute: [[['10-01', '04-30'], 'Saison geschlossen, offen ab 1. Mai', 'Betriebsvorschriften Art. 11 und Anhang 2', 'Saison offen bis 30. September'],
    [null, 'Vom Boot nur mit Erlaubnis der Inhaber des Bootsfischereirechts', 'Vorher fragen, Betriebsvorschriften Art. 28'],
    [null, 'Nur eine Angel pro Person, höchstens 3 Hakenspitzen', 'Betriebsvorschriften Art. 26 und 27'],
    [null, 'Keine Widerhaken, nicht einmal mitführen', 'Betriebsvorschriften Art. 27']],
  teile: [
    ['Vom Boot fischen', 'Betriebsvorschriften Art. 28', [
      'In Graubünden ist Fischen vom Boot verboten. Dieser See ist eine Ausnahme, aber das Recht dazu ist privat.',
      'Wer ein Boot brauchen darf und wie man schleppen darf, steht im Reglement des Sees. Wir haben es nicht gefunden, darum vorher bei der Gemeinde fragen.']],
    ['Angeln', 'Betriebsvorschriften Art. 26 und 27', [
      'Pro Person gleichzeitig nur ein Angelgerät.',
      'An einer Schnur oder an einem Köder höchstens 3 Hakenspitzen, also ein Drilling.',
      'Widerhaken sind verboten, auch in der Köderkiste.']],
    ['Sperrgebiete', 'Betriebsvorschriften Anhang 2 und 3', [
      'Inn beim Auslauf des Silsersees bis zum Lej Giazöl: das ganze Jahr nicht fischen.']],
    ['Gefangene Fische', 'Betriebsvorschriften Art. 30 bis 32', [
      'Mit nasser Hand landen, betäuben, töten und erst dann vom Haken lösen.',
      'Zu klein oder geschützt: sofort zurücksetzen. Sitzt der Haken tief: Vorfach abschneiden.',
      'Fischen, nur um die Fische wieder freizulassen, ist verboten.']],
    ['Immer dabei', 'Betriebsvorschriften', [
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.']]
  ],
  quellen: [
    ['Fischereibetriebsvorschriften Graubünden', 'Das gilt rechtlich, BR 760.155, Fassung seit 1. Januar 2026', 'https://www.gr.ch/DE/institutionen/verwaltung/diem/ajf/recht/Documents/Vorschriften%20und%20Karten/FBV%202026%20DE.pdf']]
}, {
  id: 'silvaplanersee', name: 'Silvaplanersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Silvaplanersee, Lej da Silvaplauna, im Kanton Graubünden. Fischen vom Boot ist hier ein privates Recht, das Patent des Kantons allein reicht dafür nicht.',
  arten: {
    Hecht: { m: 0, s: ['10-01', '04-30'], n: 0 }, Forelle: { m: 26, s: ['10-01', '04-30'], n: 6, x: 'Forellen und Saiblinge zusammen höchstens 6 pro Tag.' }, Barsch: { m: 0, s: ['10-01', '04-30'], n: 0 },
    Felchen: { m: 0, s: ['10-01', '04-30'], n: 0 }, Seesaibling: { m: 24, s: ['10-01', '04-30'], n: 6, x: 'Forellen und Saiblinge zusammen höchstens 6 pro Tag. Kanadischer Seesaibling, Namaycush: kein Mass und keine Höchstzahl.' }, Zander: { m: 0, s: ['10-01', '04-30'], n: 0 }
  },
  nie: 'Ausserhalb der Saison vom 1. Mai bis 30. September ist das Fischen verboten. Kanadischer Seesaibling, Namaycush: kein Mass und keine Höchstzahl.',
  zeit: { sommer: [5, 23], winter: [5, 23] }, rolle: false, bach: null, qs: 'Betriebsvorschriften Art. 11', qf: 'Betriebsvorschriften Art. 11, 19 bis 23 und Anhang 1 und 2',
  heute: [[['10-01', '04-30'], 'Saison geschlossen, offen ab 1. Mai', 'Betriebsvorschriften Art. 11 und Anhang 2', 'Saison offen bis 30. September'],
    [null, 'Vom Boot nur mit Erlaubnis der Inhaber des Bootsfischereirechts', 'Vorher fragen, Betriebsvorschriften Art. 28'],
    [null, 'Nur eine Angel pro Person, höchstens 3 Hakenspitzen', 'Betriebsvorschriften Art. 26 und 27'],
    [null, 'Keine Widerhaken, nicht einmal mitführen', 'Betriebsvorschriften Art. 27']],
  teile: [
    ['Vom Boot fischen', 'Betriebsvorschriften Art. 28', [
      'In Graubünden ist Fischen vom Boot verboten. Dieser See ist eine Ausnahme, aber das Recht dazu ist privat.',
      'Wer ein Boot brauchen darf und wie man schleppen darf, steht im Reglement des Sees. Wir haben es nicht gefunden, darum vorher bei der Gemeinde fragen.']],
    ['Angeln', 'Betriebsvorschriften Art. 26 und 27', [
      'Pro Person gleichzeitig nur ein Angelgerät.',
      'An einer Schnur oder an einem Köder höchstens 3 Hakenspitzen, also ein Drilling.',
      'Widerhaken sind verboten, auch in der Köderkiste.']],
    ['Sperrgebiete', 'Betriebsvorschriften Anhang 2 und 3', [
      'Rechte Seite bei der Mündung der Fedacla: das ganze Jahr nicht fischen. Auf unserer Karte nicht eingezeichnet.',
      'Inn zwischen Silser- und Silvaplanersee: nur vom 15. Juni bis 30. September.']],
    ['Gefangene Fische', 'Betriebsvorschriften Art. 30 bis 32', [
      'Mit nasser Hand landen, betäuben, töten und erst dann vom Haken lösen.',
      'Zu klein oder geschützt: sofort zurücksetzen. Sitzt der Haken tief: Vorfach abschneiden.',
      'Fischen, nur um die Fische wieder freizulassen, ist verboten.']],
    ['Immer dabei', 'Betriebsvorschriften', [
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.']]
  ],
  quellen: [
    ['Fischereibetriebsvorschriften Graubünden', 'Das gilt rechtlich, BR 760.155, Fassung seit 1. Januar 2026', 'https://www.gr.ch/DE/institutionen/verwaltung/diem/ajf/recht/Documents/Vorschriften%20und%20Karten/FBV%202026%20DE.pdf']]
}, {
  id: 'genfersee', name: 'Genfersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den ganzen Genfersee in der Schweiz und in Frankreich. Einzelne Kantone und Frankreich dürfen zusätzliche Verbote festlegen.',
  arten: {
    Hecht: { m: 50, s: ['03-20', '04-20'], n: 5 }, Forelle: { m: 0, s: ['10-04', '01-16'], n: 4, x: 'Mass 35 cm. Trotzdem muss man jede gefangene Forelle behalten, auch zu kleine zählen zur Höchstzahl. Höchstens 100 pro Jahr.' }, Barsch: { m: 0, s: ['05-01', '05-25'], n: 100, x: 'Mass 15 cm. Trotzdem muss man jeden gefangenen Egli behalten.' },
    Felchen: { m: 37, s: ['10-04', '01-16'], n: 10, x: 'Höchstens 200 pro Jahr.' }, Seesaibling: { m: 0, s: ['10-04', '01-16'], n: 8, x: 'Mass 30 cm. Trotzdem muss man jeden gefangenen Seesaibling behalten, auch zu kleine zählen zur Höchstzahl. Höchstens 200 pro Jahr.' }, Zander: { m: 0, s: null, n: 0 }
  },
  nie: 'Forelle 35 cm, Seesaibling 30 cm und Egli 15 cm: Das Mass gilt, aber Hobbyfischer dürfen diese Arten nie zurücksetzen, auch wenn sie zu klein sind. In der Schonzeit gefangene Fische muss man sofort zurücksetzen. Die Äsche ist das ganze Jahr geschützt.',
  zeit: { sonne: 30 }, rolle: false, bach: null, hin: 'Patent und Fangplatz müssen zum gleichen Land gehören: Im Wasser des anderen Landes darf man keine Fanggeräte auslegen.', qs: 'Reglement Art. 39', qf: 'Reglement Art. 38 bis 40',
  heute: [[['10-04', '01-16'], 'Schleppen nur auf Hecht mit Ködern ab 18 cm bis 16. Januar', 'Höchstens 10 Köder pro Boot, 500 m weg von den genannten Mündungen, Reglement Art. 32 und 44', 'Keine Mindestgrösse für Köder beim Schleppen'],
    [null, 'Höchstens 20 Köder pro Person und 30 pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, das passt. Reglement Art. 32'],
    [null, 'Schnüre höchstens 200 m lang und 50 m neben dem Boot', 'Gilt für Seehunde und Sideplaner, Reglement Art. 32']],
  teile: [
    ['Schleppen', 'Reglement Art. 32', [
      'Höchstens 20 Köder pro Person und 30 pro Boot, je höchstens 3 Haken.',
      'Höchstens 200 m hinter dem Boot und 50 m auf jeder Seite.',
      'Während der Schonzeit von Forelle, Seesaibling und Felchen nur auf Hecht: höchstens 10 Köder pro Boot, jeder ab 18 cm. Haken und Tauchschaufel zählen nicht mit.']],
    ['Sperrgebiete', 'Reglement Art. 43 bis 45', [
      'An mehreren Mündungen in der Schweiz ist Schleppen das ganze Jahr verboten, auf unserer Karte rot.',
      'An weiteren Mündungen gilt das nur während der Schonzeit, auf unserer Karte orange.',
      'Laichplätze des Seesaiblings bei Saint-Gingolph, Chillon, Montreux, Meillerie, Dranse und Ripaille: nach der Schonzeit noch 15 Tage gesperrt. Auf unserer Karte nicht eingezeichnet.',
      'In Schilf und Naturschutzgebieten nicht fischen.']],
    ['Zeiten', 'Reglement Art. 47', [
      'Von einer halben Stunde vor Sonnenaufgang bis eine halbe Stunde nach Sonnenuntergang.']],
    ['Vom stehenden Boot', 'Reglement Art. 33', [
      'Höchstens 3 Angeln und zusammen 18 Haken.',
      'Hegene, hier Gambe genannt: vom 1. bis 25. Mai verboten.',
      'Nicht an Bojen von Berufsfischern festmachen.']],
    ['Haken und Köder', 'Reglement Art. 32 und 42', [
      'Widerhaken sind beim Schleppen erlaubt.',
      'Lebende Köderfische sind beim Schleppen verboten.',
      'Forelle, Seesaibling, Felchen, Hecht, Egli und Äsche nicht als Köder brauchen.']],
    ['Zwei Länder', 'Reglement Art. 2 und 4', [
      'Man darf nur ein Patent für den Genfersee haben, aus der Schweiz oder aus Frankreich.',
      'Im Wasser des anderen Landes darf man keine Fanggeräte auslegen. Ob das auch fürs Schleppen gilt, steht nicht ausdrücklich da: bleib auf deiner Seite der Grenze.']],
    ['Immer dabei', 'Reglement Art. 50', [
      'Patent und Kontrollheft. Jeden Fang sofort eintragen. Das Fangbuch dieser App ersetzt es nicht.']]
  ],
  quellen: [
    ['Reglement zum Abkommen Schweiz und Frankreich', 'Das gilt rechtlich, AS 2025 738, seit 1. Januar 2026, auf Französisch', 'https://www.ge.ch/document/1316/annexe/file/541890']]
}, {
  id: 'bodensee', name: 'Bodensee', stand: '2. Januar 2027', ab: '2026-02-01', jahr: 2027,
  wo: 'Das sind die Schweizer Regeln für den Obersee. In Deutschland und Österreich gelten eigene Verordnungen mit ähnlichen Regeln. Das Patent muss zum Ufer passen, an dem du fischst. Für den Untersee gelten sie nicht.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 }, Forelle: { m: 60, s: ['11-01', '01-10'], n: 0, x: 'Für Regenbogenforellen gibt es kein Mass und keine Schonzeit.' }, Barsch: { m: 0, s: ['04-20', '05-10'], n: 30, x: 'Vom 10. Mai bis 15. September muss man Egli über 13 cm behalten, sonst alle.' },
    Felchen: { m: 0, s: ['01-01', '12-31'], n: 0, x: 'In der Schweiz das ganze Jahr geschützt, Stand der Verordnung 1. Februar 2026.' }, Seesaibling: { m: 0, s: ['11-01', '12-31'], n: 5, x: 'Jeden gefangenen Seesaibling muss man behalten.' }, Zander: { m: 40, s: ['04-01', '05-31'], n: 0 }
  },
  nie: 'Deutschland erlaubt Felchen ab 1. Mai 2027 wieder, 3 pro Tag. In der Schweizer Verordnung haben wir das am 2. Januar 2027 noch nicht gefunden, darum vorher beim Kanton nachschauen. Karpfen ab 25 cm, Schleie ab 20 cm, Aal ab 50 cm, Äsche ab 35 cm mit Schonzeit vom 1. Februar bis 30. April. Schonzeiten beginnen und enden um 12 Uhr.',
  zeit: { sonne: 60 }, rolle: false, bach: null, schlepp: ['11-01', '01-10'], qs: 'Verordnung Art. 27', qf: 'Verordnung Art. 27, Stand 1. Februar 2026',
  heute: [[['11-01', '01-10'], 'Schleppen verboten bis 10. Januar, 12 Uhr', 'Verordnung Art. 18', 'Schleppen erlaubt, verboten nur vom 1. November bis 10. Januar'],
    [null, 'Höchstens 8 Köder pro Boot beim Schleppen', '6 Ruten und 5 Köder an der Tiefseerolle sind 11, also drei weglassen. Verordnung Art. 18'],
    [null, 'Drillinge und Zweierhaken nur ohne Widerhaken', 'Einfache Haken dürfen Widerhaken haben, Verordnung Art. 18'],
    [['11-01', '01-31'], 'Schutzgebiete der Seeforelle gesperrt bis 31. Januar', 'Mündungen von Goldach und Steinach, Luxburger Bucht und Güttingen, Bestimmungen Thurgau', 'Schutzgebiete der Seeforelle jetzt offen']],
  teile: [
    ['Schleppen', 'Verordnung Art. 18, Bestimmungen Thurgau', [
      'Verboten vom 1. November, 12 Uhr, bis 10. Januar, 12 Uhr. Unter Segeln immer verboten.',
      'Höchstens 8 Anbissstellen pro Patent und pro Boot.',
      'Zweierhaken und Drillinge nur ohne Widerhaken.',
      'Eine weisse Flagge setzen, kein weisser Ball.',
      'Wo es weniger als 5 m tief ist, nicht mit Motor fischen.',
      'Mindestens 25 m Abstand zu Netzen, Reusen und Legschnüren.']],
    ['Sperrgebiete', 'Bestimmungen Thurgau 2024', [
      'Vom 1. November bis 31. Januar gesperrt: Mündungen von Goldach und Steinach, Luxburger Bucht und Güttingen.',
      'Vor Horn ist Fischen und Ankern in einem bezeichneten Gebiet immer verboten.',
      'Diese Gebiete sind auf unserer Karte nicht eingezeichnet, es gelten die Tafeln und Bojen.']],
    ['Zeiten', 'Verordnung Art. 8, Bestimmungen Thurgau 2024', [
      'Von einer Stunde vor Sonnenaufgang bis eine Stunde nach Sonnenuntergang.',
      'Vom 1. Mai bis 30. September an Sonn- und Feiertagen ab 17 Uhr nicht mehr fischen, wo der See höchstens 25 m tief ist. Gilt im Kanton Thurgau.']],
    ['Vom stehenden Boot', 'Verordnung Art. 18', [
      'Höchstens 2 Angeln mit je höchstens 2 Haken.',
      'Hegene: nur eine und keine andere Angel daneben, höchstens 5 Haken.',
      'Angeln mit mehreren Haken: Hakenweite vom Boot aus mindestens 6 mm.']],
    ['Haken und Köder', 'Verordnung Art. 9 und 29', [
      'Keine lebenden Köderfische. Tote nur Kaulbarsche und Weissfische aus dem Bodensee.',
      'Kein Licht, um Fische anzulocken.']],
    ['Gefangene Fische', 'Verordnung Art. 27, Bestimmungen Thurgau', [
      'Zu klein oder in der Schonzeit: sofort und sorgfältig zurücksetzen.',
      'Alle anderen sofort töten, nicht lebend halten. Auf dem See nicht filetieren.']],
    ['Immer dabei', 'Bestimmungen Thurgau 2024', [
      'Patent, Sachkundenachweis und ein amtlicher Ausweis.',
      'Massstab zum Messen der Fische.',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.']]
  ],
  quellen: [
    ['Verordnung über die Fischerei im Bodensee-Obersee', 'Das gilt rechtlich, SR 923.31, Stand 1. Februar 2026', 'https://www.fedlex.admin.ch/eli/cc/1997/2417_2417_2417/de'],
    ['Bestimmungen Sportfischerei', 'Kanton Thurgau, Ausgabe 2024', 'https://jfv.tg.ch/public/upload/assets/158511/Bestimmungen_Sportfischerei_Bodensee-Obersee_2024.pdf'],
    ['Deutsche Seite', 'Regierungspräsidium Tübingen, Anordnung für 2027', 'https://rp.baden-wuerttemberg.de/fileadmin/RP-Internet/Themenportal/Landwirtschaft_und_Fischerei/Fischerei/Documents/Einzelanordnung_Bodenseefischerei.pdf']]
}, {
  id: 'luganersee', name: 'Luganersee', stand: '2. Januar 2027', ab: '2025-10-03', jahr: 2027,
  wo: 'Das sind die Tessiner Regeln für die Schweizer Seite des Luganersees, auch Ceresio genannt. Die Arme nach Porlezza und Porto Ceresio und die Bucht von Lavena gehören ganz oder teilweise zu Italien.',
  hin: 'Achtung Grenze: Diese Regeln und das Tessiner Patent gelten nur auf der Schweizer Seite. In Italien braucht es eine italienische Lizenz.',
  arten: {
    Hecht: { m: 45, s: ['03-15', '04-30'], n: 2 }, Forelle: { m: 40, s: ['09-26', '12-20'], n: 5, x: 'Forellen und Seesaiblinge zusammen höchstens 5.' }, Barsch: { m: 18, s: ['04-01', '05-31'], n: 50 },
    Felchen: { m: 30, s: ['11-15', '01-24'], n: 15, x: 'Forellen, Saiblinge und Felchen zusammen höchstens 15.' }, Seesaibling: { m: 25, s: ['11-15', '01-24'], n: 5, x: 'Forellen und Seesaiblinge zusammen höchstens 5.' }, Zander: { m: 40, s: ['04-01', '05-31'], n: 5 }
  },
  nie: 'Die Schonzeiten beginnen und enden am Mittag um 12 Uhr. Agone ab 20 cm, Schonzeit 15. Mai bis 15. Juni. Karpfen ab 30 cm und Schleie ab 25 cm, Schonzeit Juni. Das ganze Jahr geschützt: Aal, Alborella, Pigo und einheimische Krebse.',
  // Feste Zeiten pro Monat, während der Sommerzeit eine Stunde später
  zeit: { monat: [[7, 18], [6, 19], [6, 20], [5, 20.5], [4, 21], [4, 21.25], [4, 21.25], [4, 21.25], [5, 20.5], [6, 19], [6, 18], [7, 18]] },
  rolle: false, bach: null, qs: 'Reglement RALCSP, Anhang 2, Art. 1', qf: 'Reglement RALCSP (923.110), Anhang 2, Art. 1',
  heute: [
    [null, 'Live-Sonar nicht einmal mitführen', 'Gemeint sind Echolote, die Fische in Echtzeit zeigen. Anhang 2, Art. 6'],
    [['09-26', '12-20'], 'Keine Köder unter 18 cm beim Schleppen', 'Solange die Forelle Schonzeit hat. Seehund und Molagna sind dann ganz verboten'],
    [['03-15', '04-30'], 'Keine Köder über 18 cm beim Schleppen', 'Solange der Hecht Schonzeit hat'],
    [['04-01', '05-31'], 'Drei Uferstreifen gesperrt bis 31. Mai', 'Golf von Lugano, Golf von Agno und Capolago, Dekret 923.250, Art. 4', 'Uferstreifen jetzt offen']],
  teile: [
    ['Schleppen', 'Reglement RALCSP, Anhang 2, Tabelle 4', [
      'Höchstens 6 Ruten pro Boot, jede mit einem Köder und höchstens einem Sideplaner.',
      'Downrigger sind erlaubt.',
      'Nur ein Seehund, höchstens 8 Köder. Nicht zusammen mit Sideplanern an den Ruten.',
      'Tiefe Schleppschnur (Tirlindana): höchstens 8 Köder, nicht vom 1. April bis 31. Mai.',
      'Alle Geräte zusammen: höchstens 25 Köder pro Boot.',
      'Während der Forellenschonzeit: kein Seehund und keine Molagna, keine Köder unter 18 cm.',
      'Während der Hechtschonzeit: keine Köder über 18 cm.']],
    ['Sperrgebiete', 'Dekret 923.250, gültig 2025 bis 2030, Art. 3, 4 und 6', [
      'Mündungen von Cassarate, Laveggio, Magliasina und Vedeggio: das ganze Jahr verboten.',
      'Bögen des Damms von Melide, Fischkäfige beim Hafen Lugano Loreto und Zollanlagen von Ponte Tresa: das ganze Jahr verboten, es gelten die Tafeln.',
      'Vom 1. April bis 31. Mai verboten: Golf von Lugano zwischen Cassarate und dem Springbrunnen in Paradiso, 80 m ab Ufer. Golf von Agno von Cosliva bis zum alten Vedeggio, 100 m ab Ufer. Capolago zwischen dem Lido Riva San Vitale und der Schiffstation.',
      'Nur die vier Mündungen sind auf unserer Karte eingezeichnet, ungefähr. Das Dekret nennt keine Masse, es gelten die Tafeln und Bojen.']],
    ['Vom stehenden Boot', 'Reglement RALCSP, Anhang 2, Tabelle 4', [
      'Höchstens 2 Ruten pro Person, zusammen höchstens 10 Köder.']],
    ['Haken und Köder', 'Reglement RALCSP, Anhang 2, Art. 3 und 6', [
      'Widerhaken sind beim Schleppen und mit der Rute erlaubt.',
      'Lebende Köderfische sind beim Schleppen und mit der Rute erlaubt, wenn sie sich frei bewegen können.']],
    ['Gefangene Fische', 'Reglement RALCSP, Anhang 2, Art. 1 und 6', [
      'Wels, Schwarzbarsch, Sonnenbarsch, Katzenwels und andere fremde Arten: sofort töten.',
      'Unterwegs weder Kopf noch Schwanz abschneiden.',
      'Keine zu kleinen Fische an Bord haben.']],
    ['Patent im Tessin', 'Fischereigesetz und Reglement Tessin', [
      'Fürs Boot: Jahrespatent D1 oder Ferienpatent T1 für 2 oder 7 Tage.',
      'Beim Schleppen darf eine Person ohne Patent helfen.',
      'Die Rute nie unbeaufsichtigt lassen.']]
  ],
  quellen: [
    ['Reglement zum Fischereigesetz, Anhang 2', 'Das gilt rechtlich, Tessin 923.110, auf Italienisch', 'https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/pdfatto/atto/11581'],
    ['Sperrgebiete 2025 bis 2030', 'Dekret 923.250, auf Italienisch', 'https://www.lexfind.ch/tolv/249458/it']]
}, {
  id: 'pfaeffikersee', name: 'Pfäffikersee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2027,
  wo: 'Gelten für den Pfäffikersee im Kanton Zürich.',
  hin: 'Auf dem Pfäffikersee sind Schiffe mit Motor verboten, ausser mit Bewilligung des Kantons.',
  arten: {
    Hecht: { m: 45, s: ['03-01', '04-30'], n: 5 }, Forelle: { m: 40, s: ['10-01', '12-25'], n: 2 }, Barsch: { m: 0, s: null, n: 50 },
    Felchen: { m: 25, s: ['11-20', '12-31'], n: 10 }, Zander: { m: 40, s: ['04-01', '05-31'], n: 0 }
  },
  nie: 'Aal, Nase und weitere vom Aussterben bedrohte Arten sind das ganze Jahr geschützt.',
  zeit: null, rolle: false, bach: null, qs: 'Fischereireglement § 21', qf: 'Fischereireglement § 14, 20 und 21',
  heute: [[null, 'Motor verboten, auch beim Schleppen', 'Ausser mit Bewilligung des Kantons. Rudern ist erlaubt. Bundesinventar der Vogelreservate Nr. 120'],
    [null, 'Höchstens 6 Köder pro Person beim Schleppen', 'Fischereireglement § 18'],
    [['04-01', '08-15'], 'Schutzgebiet gesperrt bis 15. August', 'Auf der Karte rot. Bundesinventar Nr. 120, Teilgebiet IIb', 'Sommer-Schutzgebiet jetzt offen'],
    [['11-20', '03-31'], 'Winter-Schutzgebiete gesperrt bis 31. März', 'Auf der Karte rot. Bundesinventar Nr. 120, Teilgebiet IIb*', 'Winter-Schutzgebiete jetzt offen']],
  teile: [
    ['Boot auf den Pfäffikersee bringen', 'Kanton Zürich, Bundesinventar der Vogelreservate Nr. 120', [
      'Nur Schiffe ohne Motor. Ausnahmen brauchen eine Bewilligung des Kantons.',
      'Höchstens 7,5 m lang und 2,5 m breit, Aufbauten höchstens 1,5 m über dem Wasser.',
      'Seit 2025 nur mit Freigabe einwassern, wegen der Quaggamuschel. Frage vorher beim Kanton nach.']],
    ['Schutzzonen auf dem See', 'Bundesinventar der Wasser- und Zugvogelreservate, Objekt 120', [
      'Teilgebiet I: das ganze Jahr nicht befahren und nicht baden.',
      'Teilgebiet IIb: vom 1. April bis 15. August nicht befahren.',
      'Teilgebiet IIb*: vom 20. November bis 31. März nicht befahren.',
      'Überall 25 m Abstand zu Schilf und anderen Uferpflanzen.']],
    ['Schleppen', 'Fischereireglement § 18', [
      'Höchstens 6 Köder pro Person mit Patent.']],
    ['Vom stehenden Boot', 'Fischereireglement § 17', [
      'Höchstens 3 Ruten oder Handschnüre pro Person mit Patent.']],
    ['Haken und Köder', 'Fischereireglement § 12 und 19', [
      'Einfachhaken mit Widerhaken nur mit Sachkundenachweis.',
      'Nur tote Köderfische, und nur solche aus dem Pfäffikersee.']],
    ['Gefangene Fische', 'Fischereireglement § 11', [
      'Zu klein oder in der Schonzeit: sofort und sorgfältig mit nassen Händen zurücksetzen.',
      'Alle anderen sofort töten. Lebend aufbewahren ist verboten.']],
    ['Immer dabei', 'Fischereireglement § 1, 10 und 13', [
      'Seenpatent oder Patent für den Pfäffikersee, fürs Boot mit dem «Zusatz Boot».',
      'Fangstatistik führen. Das Fangbuch dieser App ersetzt sie nicht.',
      '50 m Abstand zu Netzen der Berufsfischer, sie haben Vorrang.']]
  ],
  quellen: [
    ['Fischereireglement', 'Das gilt rechtlich, Kanton Zürich 923.12, Fassung 2026', 'https://www.notes.zh.ch/appl/zhlex_r.nsf/WebView/48A4C553CF678D4AC1258D9500465B88/$File/923.12.pdf'],
    ['Vogelreservat Pfäffikersee', 'Schutzzonen und Bestimmungen, Bund', 'https://api3.geo.admin.ch/featureattachments/ch.bafu.bundesinventare-vogelreservate/objectsheets/2023revision/nr120.pdf'],
    ['Regeln für Schiffe', 'Kanton Zürich, Schiffsprüfung', 'https://www.zh.ch/de/mobilitaet/schifffahrt/schiffspruefung.html']]
}, {
  id: 'kloentalersee', name: 'Klöntalersee', stand: '2. Januar 2027', ab: '2019-01-15', jahr: 2027,
  wo: 'Gelten für den Klöntalersee im Kanton Glarus.',
  hin: 'Der Klöntalersee ist ein Stausee. Die Tiefen gelten für den vollen See, im Frühling kann das Wasser viel tiefer liegen.',
  arten: {
    Hecht: { m: 45, s: ['03-01', '04-30'], n: 25 }, Forelle: { m: 30, s: ['10-01', '03-31'], n: 6 }, Seesaibling: { m: 30, s: ['10-01', '03-31'], n: 6 },
    Felchen: { m: 25, s: ['11-20', '12-31'], n: 15 }, Barsch: { m: 0, s: null, n: 25 }
  },
  nie: 'Alle Krebse sind das ganze Jahr geschützt.',
  zeit: { sommer: [4, 23], winter: [6, 20] }, rolle: false, bach: null, schlepp: ['01-01', '03-31'], qs: 'Verordnung Art. 15 und 16', qf: 'Verordnung Art. 16, 17 und 18',
  heute: [[['01-01', '03-31'], 'Der See ist bis 31. März für jede Fischerei geschlossen', 'Offen vom 1. April bis 31. Dezember. Verordnung Art. 15', 'Der See ist zum Fischen offen bis 31. Dezember'],
    [null, 'Beim Schleppen nur 2 Köderstellen, mit Zusatzpatent 5', 'Verordnung Art. 8']],
  teile: [
    ['Schleppen', 'Verordnung Art. 8', [
      'Mit dem Zusatzpatent «Schleppangelfischerei» höchstens 5 Anbissstellen, Haken mit oder ohne Widerhaken.',
      'Ohne Zusatzpatent höchstens 2 Anbissstellen, nur ohne Widerhaken.',
      'Weisser Ball von mindestens 30 cm Durchmesser, von allen Seiten sichtbar.',
      'Ausleger auf einer Seite höchstens 25 m vom Boot weg. Auf beiden Seiten zusammen höchstens 25 m auseinander.']],
    ['Mit dem Boot', 'Schifffahrtsgesetz Art. 3 und 4, Verordnung dazu Art. 3a', [
      'Motoren sind erlaubt, höchstens 15 km/h.',
      'Sonst gelten die Schifffahrtsregeln vom Zürichsee und Walensee.',
      'Boote nur an bewilligten Liegeplätzen stationieren.',
      'Für Boote aus anderen Kantonen: frage vor dem Einwassern beim Kanton Glarus nach.']],
    ['Vom stehenden Boot oder Ufer', 'Verordnung Art. 6 und 7', [
      'Höchstens 2 Ruten pro Patent, dann ohne zusätzliche Freiangel.',
      'Die Hegene ist vom Boot aus erlaubt.']],
    ['Haken und Köder', 'Verordnung Art. 6 und 10', [
      'Widerhaken nur mit Sachkundenachweis, und nur für Hegene und Schleppen.',
      'Nur tote Köderfische, und nur Arten, die im See natürlich vorkommen.',
      'Anfüttern ist verboten.']],
    ['Gefangene Fische', 'Verordnung Art. 4, 17 und 18', [
      'Forelle, Saibling und Äsche: zusammen höchstens 6 pro Tag.',
      'Zu klein oder in der Schonzeit: sofort und sorgfältig mit nassen Händen zurücksetzen.',
      'Zum Landen in der Regel den Feumer brauchen.']],
    ['Immer dabei', 'Verordnung Art. 19', [
      'Fangstatistik mittragen und jeden Fang sofort eintragen. Das Fangbuch dieser App ersetzt sie nicht.',
      'Statistik bis 15. Januar des nächsten Jahres abgeben.']]
  ],
  quellen: [
    ['Fischereiverordnung', 'Das gilt rechtlich, Kanton Glarus VI E/31/3, Stand 15. Januar 2019', 'https://gl.lexwork.naz.ch/de/dta/VI-E.31.3.pdf'],
    ['Schifffahrtsgesetz', 'Kanton Glarus VII D/4/1', 'https://gl.lexwork.naz.ch/de/dta/VII-D.4.1.pdf'],
    ['Höchstgeschwindigkeit', 'Kanton Glarus VII D/4/2', 'https://gl.lexwork.naz.ch/de/dta/VII-D.4.2.pdf']]
}, {
  id: 'mueritz', name: 'Müritz', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für die Müritz mit der Angelkarte der Müritzfischer (Fischerei Müritz-Plau).',
  hin: 'Das Ostufer der Müritz ist Nationalpark: 500 m vom Ufer weg bleiben, zwischen Waren und Boek.',
  arten: {
    Hecht: { m: 60, s: null, n: 2, x: 'Über 90 cm muss er zurück.' }, Forelle: { m: 35, s: ['10-01', '02-28'], n: 0 }, Barsch: { m: 17, s: null, n: 15 },
    Felchen: { m: 30, s: ['10-01', '12-31'], n: 10, x: 'Hier heisst er Grosse Maräne.' }, Zander: { m: 55, s: ['04-01', '06-01'], n: 2 }
  },
  nie: 'Hecht nur von 60 bis 90 cm behalten. Hecht, Zander, Aal und Karpfen: zusammen höchstens 2 pro Tag. Kleine und Grosse Maräne (Felchen): zusammen 10. Aal ab 55 cm, Wels ab 70 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Angelregeln 2026', qf: 'Angelregeln 2026 der Müritzfischer, Binnenfischereiverordnung § 4 und 5',
  heute: [[null, 'Beim Schleppen nur 1 Rute mit 1 Köder pro Person', 'Mit der Zusatzerlaubnis der Müritzfischer 2 Ruten mehr. Angelregeln 2026'],
    [['04-01', '06-01'], 'Kleine Müritz: keine Kunstköder bis 1. Juni', 'Südlich vom Leuchtfeuer Zielow. Angelregeln 2026, Punkt 6', 'In der Kleinen Müritz sind Kunstköder jetzt erlaubt, Schleppen nie']],
  teile: [
    ['Schleppen', 'Angelregeln 2026, Schlepp- und Driftangeln', [
      'Pro Person höchstens 1 Rute mit 1 Köder.',
      'Mit der Zusatzerlaubnis «Drift- und Schleppangeln» der Müritzfischer sind 2 weitere Ruten erlaubt.',
      'Ohne Zusatzerlaubnis: Die Rute bleibt im Rutenhalter, aktiv auswerfen ist verboten. Ist das Boot über 7 m lang, gilt das nicht.',
      'Nur mit der Jahreskarte des Landesanglerverbands darf man nicht schleppen, sondern nur vom verankerten Boot angeln.']],
    ['Wo Schleppen oder Fahren verboten ist', 'Angelregeln 2026, Punkte 2, 4, 5 und 6, Naturschutzgebietsbefahrensverordnung § 2 Absatz 6', [
      'Kleine Müritz, südlich vom Leuchtfeuer Zielow: Schleppen ist das ganze Jahr verboten. Auf der Karte eingezeichnet, Grenze ungefähr.',
      'Müritzarm, Thürensee, Tralower See und Langer Ort: ebenfalls verboten.',
      'Naturschutzgebiete «Grosser Schwerin mit Steinhorn» (Westteil, mit der Bucht Zähnerlank) und «Müritzsteilufer bei Rechlin»: Fahren mit dem Boot ist verboten. Auf der Karte eingezeichnet, Grenze ungefähr.',
      'Wünnow bei Röbel: vom 15. Februar bis 15. Juli ist jedes Angeln verboten. Nicht eingezeichnet.',
      'Strassenbrücke Vipperow: 200 m Abstand.',
      'Stadthafen Röbel: vom 1. März bis 31. Oktober kein Raubfischangeln bei den Schiffsanlegern.']],
    ['Nationalpark am Ostufer', 'Verordnung Müritz-Nationalpark § 2 und 6', [
      'Die Grenze liegt 500 m vom Ufer entfernt, von Boek bis Waren.',
      'Motorboote und Angeln sind dort verboten, ausser an freigegebenen Stellen.',
      'Auf der Karte eingezeichnet. Im Zweifel gelten die Tonnen auf dem Wasser.']],
    ['Haken und Köder', 'Angelregeln 2026, Allgemein', [
      'Höchstens 3 Haken pro Kunstköder.',
      'Köder ab 14 cm: Widerhaken andrücken oder Haken ohne Widerhaken.',
      'Köderfische nur aus diesem Gewässer.']],
    ['In der Nacht', 'Angelregeln 2026, Allgemein', [
      'Von 1 Stunde nach Sonnenuntergang bis 1 Stunde vor Sonnenaufgang nur vom Ufer oder vom verankerten Boot. Also nicht schleppen.']],
    ['Gefangene Fische', 'Angelregeln 2026, Allgemein', [
      'Zu klein oder in der Schonzeit: sofort und schonend zurücksetzen.',
      'Nur für den eigenen Gebrauch, kein Verkauf.']],
    ['Immer dabei', 'Broschüre Touristenfischereischein, Landesamt LALLF, Mai 2026', [
      'Fischereischein und Angelkarte, jede Person ab 14 Jahren.',
      'Ohne Prüfung gibt es den zeitlich befristeten Touristenfischereischein.',
      'Die Regeln für Boote auf der Müritz haben wir nicht geprüft. Frage beim Hafen oder beim Vermieter.']]
  ],
  quellen: [
    ['Angelregeln 2026', 'Fischerei Müritz-Plau GmbH', 'https://www.mueritzfischer.de/wp-content/uploads/2025/11/Angelregeln2026.pdf'],
    ['Binnenfischereiverordnung', 'Mecklenburg-Vorpommern, Arbeitskopie Stand 2011', 'https://www.lallf.de/fileadmin/media/PDF/fischer/3_Gesetze/MV_2005_BiFO_kdf2011.pdf'],
    ['Verordnung Müritz-Nationalpark', 'Grenze und Verbote', 'https://www.gesetze-im-internet.de/natpm_ritzv/__6.html'],
    ['Naturschutzgebietsbefahrensverordnung', 'Gesperrte Wasserflächen, § 2 Absatz 6', 'https://www.gesetze-im-internet.de/nsgbefv/__2.html'],
    ['Touristenfischereischein', 'Broschüre vom Mai 2026, Deutsch und Englisch', 'https://www.lallf.de/fileadmin/media/PDF/fischer/9_sonstiges/Broschuere-zbFS-MV_20260526.pdf']]
}, {
  id: 'vaenern', name: 'Vänern', stand: '2. Januar 2027', ab: '2026-06-12', jahr: 2026,
  wo: 'Gelten für den Vänern in Schweden, für das Angeln auf öffentlichem Wasser.',
  hin: 'Auf dem Vänern nur mehr als 300 m vom Ufer und von Inseln schleppen, näher ist meist privates Wasser.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 }, Forelle: { m: 60, s: null, n: 3, x: 'Nur mit abgeschnittener Fettflosse.' }, Barsch: { m: 0, s: null, n: 0 }, Zander: { m: 45, s: null, n: 0 }
  },
  nie: 'Lachs: ab 60 cm. Lachs und Forelle zusammen höchstens 3 pro Tag und Person, und nur Fische mit abgeschnittener Fettflosse. Alle anderen sofort zurücksetzen. Aal ist verboten.',
  zeit: null, rolle: false, bach: null, qs: 'FIFS 2004:37', qf: 'FIFS 2004:37, Kapitel 2, § 15, 17 und 23, Broschüre der Länsstyrelsen',
  heute: [[null, 'Lachs und Forelle: nur mit abgeschnittener Fettflosse', 'Die anderen sofort ins Wasser zurück. FIFS 2004:37, Kapitel 2, § 17'],
    [null, 'Höchstens 10 Köder pro Boot', 'Beim Schleppen auf öffentlichem Wasser. FIFS 2004:37, Kapitel 2, § 10'],
    [['05-20', '09-15'], 'Vor dem Klarälven: kein Schleppen bis 15. September', 'FIFS 2004:37, Kapitel 2, § 18', 'Vor dem Klarälven ist jetzt keine Schonzeit'],
    [['08-15', '10-31'], 'Mariestadsfjärden: kein Schleppen bis 31. Oktober', 'FIFS 2004:37, Kapitel 2, § 18', null],
    [['04-25', '05-25'], 'Zandergebiete: kein Schleppen bis 25. Mai', '14 Buchten, FIFS 2004:37, Kapitel 2, § 19', null]],
  teile: [
    ['Schleppen', 'FIFS 2004:37, Kapitel 2, § 10, und Broschüre der Länsstyrelsen', [
      'Höchstens 10 Köder pro Boot, für alle zusammen.',
      'Auf der gleichen Fahrt darf man keine Netze leeren.',
      'Privates Wasser: meist bis 300 m vom Festland und von Inseln ab 100 m Länge, bei flachem Wasser weiter. Dort sind nur Methoden erlaubt, für die es kein Boot braucht. Schleppen also nur mit Erlaubnis.',
      '100 m Abstand zu festen Netzen und Fischzuchten.']],
    ['Lachs und Forelle', 'FIFS 2004:37, Kapitel 2, § 15, 17 und 23', [
      'Nur Fische aus der Zucht behalten. Ihnen fehlt die Fettflosse, die kleine Flosse zwischen Rückenflosse und Schwanz.',
      'Hat der Fisch eine Fettflosse, sofort zurücksetzen.',
      'Ab 60 cm, zusammen höchstens 3 pro Tag und Person.']],
    ['Schongebiete', 'FIFS 2004:37, Kapitel 2, § 18, 18 a und 19', [
      'Vor dem Gullspångsälven: Fischen vom Boot ist das ganze Jahr verboten. Auf der Karte eingezeichnet.',
      'Vor dem Klarälven bei Karlstad: vom 20. Mai bis 15. September nicht vom Boot. Nicht eingezeichnet.',
      'Mariestadsfjärden, vor der Tidan: vom 15. August bis 31. Oktober nicht vom Boot. Nicht eingezeichnet.',
      '14 Zandergebiete in den Buchten: vom 25. April bis 25. Mai nicht vom Boot. Nicht eingezeichnet, Karte im Original.']],
    ['Gefangene Fische', 'FIFS 2004:37, Kapitel 2, § 15 bis 17', [
      'Zu klein: sofort ins Wasser zurück.',
      'Fische mit Mindestmass nicht zerteilt an Land bringen.']],
    ['Immer dabei', 'Broschüre der Länsstyrelsen, Oktober 2021', [
      'Auch wer nicht in Schweden wohnt, darf mit der Rute fischen.',
      'In Naturreservaten und Vogelschutzgebieten gelten weitere Verbote. Sie sind nicht eingezeichnet.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['FIFS 2004:37', 'Das gilt rechtlich, Havs- och vattenmyndigheten, Stand 12. Juni 2026, Schwedisch', 'https://www.havochvatten.se/download/18.4cae583b19e984866166e392/1781258119883/HVMFS-FIFS-2004-37-keu-260612.pdf'],
    ['Fiskeregler i Vänern', 'Broschüre mit Karte der Schongebiete, Länsstyrelsen, Oktober 2021, Schwedisch', 'https://www.lansstyrelsen.se/download/18.63dca67817dc1ece7efe5/1639648394237/fiskeregler-vanern.pdf']]
}, {
  id: 'plauersee', name: 'Plauer See', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für den Plauer See mit der Angelkarte der Müritzfischer (Fischerei Müritz-Plau).',
  hin: 'Im Norden vom Plauer See liegt ein Naturschutzgebiet: dort nicht fahren.',
  arten: {
    Hecht: { m: 60, s: null, n: 2, x: 'Über 90 cm muss er zurück.' }, Forelle: { m: 35, s: ['10-01', '02-28'], n: 0 }, Barsch: { m: 17, s: null, n: 15 },
    Felchen: { m: 30, s: ['10-01', '12-31'], n: 10, x: 'Hier heisst er Grosse Maräne.' }, Zander: { m: 55, s: ['04-01', '06-01'], n: 2 }
  },
  nie: 'Hecht nur von 60 bis 90 cm behalten. Hecht, Zander, Aal und Karpfen: zusammen höchstens 2 pro Tag. Kleine und Grosse Maräne (Felchen): zusammen 10. Aal ab 55 cm, Wels ab 70 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Angelregeln 2026', qf: 'Angelregeln 2026 der Müritzfischer, Binnenfischereiverordnung § 4 und 5',
  heute: [[null, 'Beim Schleppen nur 1 Rute mit 1 Köder pro Person', 'Mit der Zusatzerlaubnis der Müritzfischer 2 Ruten mehr. Angelregeln 2026']],
  teile: [
    ['Schleppen', 'Angelregeln 2026, Schlepp- und Driftangeln', [
      'Pro Person höchstens 1 Rute mit 1 Köder.',
      'Mit der Zusatzerlaubnis «Drift- und Schleppangeln» der Müritzfischer sind 2 weitere Ruten erlaubt.',
      'Ohne Zusatzerlaubnis: Die Rute bleibt im Rutenhalter, aktiv auswerfen ist verboten. Ist das Boot über 7 m lang, gilt das nicht.',
      'Nur mit der Jahreskarte des Landesanglerverbands darf man nicht schleppen, sondern nur vom verankerten Boot angeln.']],
    ['Wo Fahren verboten ist', 'Naturschutzgebietsbefahrensverordnung § 2 Absatz 6', [
      'Naturschutzgebiet «Nordufer Plauer See»: Mit dem Boot darf man dort nicht fahren.',
      'Auf der Karte eingezeichnet, Grenze ungefähr. Im Zweifel gelten die Tonnen auf dem Wasser.']],
    ['Besondere Stellen', 'Angelregeln 2026, Schonbezirke und Einschränkungen', [
      'Elde vom Auslauf des Plauer Sees bis zur Schleuse Plau: vom 15. Oktober bis 31. März nur mit Einzelhaken bis 10 mm.']],
    ['Haken und Köder', 'Angelregeln 2026, Allgemein', [
      'Höchstens 3 Haken pro Kunstköder.',
      'Köder ab 14 cm: Widerhaken andrücken oder Haken ohne Widerhaken.',
      'Köderfische nur aus diesem Gewässer.']],
    ['In der Nacht', 'Angelregeln 2026, Allgemein', [
      'Von 1 Stunde nach Sonnenuntergang bis 1 Stunde vor Sonnenaufgang nur vom Ufer oder vom verankerten Boot. Also nicht schleppen.']],
    ['Gefangene Fische', 'Angelregeln 2026, Allgemein', [
      'Zu klein oder in der Schonzeit: sofort und schonend zurücksetzen.',
      'Nur für den eigenen Gebrauch, kein Verkauf.']],
    ['Immer dabei', 'Broschüre Touristenfischereischein, Landesamt LALLF, Mai 2026', [
      'Fischereischein und Angelkarte, jede Person ab 14 Jahren.',
      'Ohne Prüfung gibt es den zeitlich befristeten Touristenfischereischein.',
      'Die Regeln für Boote auf diesem See haben wir nicht geprüft. Frage beim Hafen oder beim Vermieter.']]
  ],
  quellen: [
    ['Angelregeln 2026', 'Fischerei Müritz-Plau GmbH', 'https://www.mueritzfischer.de/wp-content/uploads/2025/11/Angelregeln2026.pdf'],
    ['Binnenfischereiverordnung', 'Mecklenburg-Vorpommern, Arbeitskopie Stand 2011', 'https://www.lallf.de/fileadmin/media/PDF/fischer/3_Gesetze/MV_2005_BiFO_kdf2011.pdf'],
    ['Naturschutzgebietsbefahrensverordnung', 'Gesperrte Wasserflächen, § 2 Absatz 6', 'https://www.gesetze-im-internet.de/nsgbefv/__2.html'],
    ['Touristenfischereischein', 'Broschüre vom Mai 2026, Deutsch und Englisch', 'https://www.lallf.de/fileadmin/media/PDF/fischer/9_sonstiges/Broschuere-zbFS-MV_20260526.pdf']]
}, {
  id: 'koelpinsee', name: 'Kölpinsee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für den Kölpinsee mit der Angelkarte der Müritzfischer (Fischerei Müritz-Plau).',
  hin: 'Zwei Naturschutzgebiete im Kölpinsee sind für Boote gesperrt: Damerower Werder und Blüchersches Bruch.',
  arten: {
    Hecht: { m: 60, s: null, n: 2, x: 'Über 90 cm muss er zurück.' }, Forelle: { m: 35, s: ['10-01', '02-28'], n: 0 }, Barsch: { m: 17, s: null, n: 15 },
    Felchen: { m: 30, s: ['10-01', '12-31'], n: 10, x: 'Hier heisst er Grosse Maräne.' }, Zander: { m: 55, s: ['04-01', '06-01'], n: 2 }
  },
  nie: 'Hecht nur von 60 bis 90 cm behalten. Hecht, Zander, Aal und Karpfen: zusammen höchstens 2 pro Tag. Kleine und Grosse Maräne (Felchen): zusammen 10. Aal ab 55 cm, Wels ab 70 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Angelregeln 2026', qf: 'Angelregeln 2026 der Müritzfischer, Binnenfischereiverordnung § 4 und 5',
  heute: [[null, 'Beim Schleppen nur 1 Rute mit 1 Köder pro Person', 'Mit der Zusatzerlaubnis der Müritzfischer 2 Ruten mehr. Angelregeln 2026']],
  teile: [
    ['Schleppen', 'Angelregeln 2026, Schlepp- und Driftangeln', [
      'Pro Person höchstens 1 Rute mit 1 Köder.',
      'Mit der Zusatzerlaubnis «Drift- und Schleppangeln» der Müritzfischer sind 2 weitere Ruten erlaubt.',
      'Ohne Zusatzerlaubnis: Die Rute bleibt im Rutenhalter, aktiv auswerfen ist verboten. Ist das Boot über 7 m lang, gilt das nicht.',
      'Nur mit der Jahreskarte des Landesanglerverbands darf man nicht schleppen, sondern nur vom verankerten Boot angeln.']],
    ['Wo Fahren verboten ist', 'Naturschutzgebietsbefahrensverordnung § 2 Absatz 6', [
      'Naturschutzgebiete «Damerower Werder» und «Blüchersches Bruch und Mittelplan»: Mit dem Boot darf man dort nicht fahren. Erlaubt ist nur die Durchfahrt zum Fleesensee und die Ausfahrt zum Jabelschen See.',
      'Auf der Karte eingezeichnet, Grenze ungefähr. Im Zweifel gelten die Tonnen auf dem Wasser.']],
    ['Haken und Köder', 'Angelregeln 2026, Allgemein', [
      'Höchstens 3 Haken pro Kunstköder.',
      'Köder ab 14 cm: Widerhaken andrücken oder Haken ohne Widerhaken.',
      'Köderfische nur aus diesem Gewässer.']],
    ['In der Nacht', 'Angelregeln 2026, Allgemein', [
      'Von 1 Stunde nach Sonnenuntergang bis 1 Stunde vor Sonnenaufgang nur vom Ufer oder vom verankerten Boot. Also nicht schleppen.']],
    ['Gefangene Fische', 'Angelregeln 2026, Allgemein', [
      'Zu klein oder in der Schonzeit: sofort und schonend zurücksetzen.',
      'Nur für den eigenen Gebrauch, kein Verkauf.']],
    ['Immer dabei', 'Broschüre Touristenfischereischein, Landesamt LALLF, Mai 2026', [
      'Fischereischein und Angelkarte, jede Person ab 14 Jahren.',
      'Ohne Prüfung gibt es den zeitlich befristeten Touristenfischereischein.',
      'Die Regeln für Boote auf diesem See haben wir nicht geprüft. Frage beim Hafen oder beim Vermieter.']]
  ],
  quellen: [
    ['Angelregeln 2026', 'Fischerei Müritz-Plau GmbH', 'https://www.mueritzfischer.de/wp-content/uploads/2025/11/Angelregeln2026.pdf'],
    ['Binnenfischereiverordnung', 'Mecklenburg-Vorpommern, Arbeitskopie Stand 2011', 'https://www.lallf.de/fileadmin/media/PDF/fischer/3_Gesetze/MV_2005_BiFO_kdf2011.pdf'],
    ['Naturschutzgebietsbefahrensverordnung', 'Gesperrte Wasserflächen, § 2 Absatz 6', 'https://www.gesetze-im-internet.de/nsgbefv/__2.html'],
    ['Touristenfischereischein', 'Broschüre vom Mai 2026, Deutsch und Englisch', 'https://www.lallf.de/fileadmin/media/PDF/fischer/9_sonstiges/Broschuere-zbFS-MV_20260526.pdf']]
}, {
  id: 'fleesensee', name: 'Fleesensee', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für den Fleesensee mit der Angelkarte der Müritzfischer (Fischerei Müritz-Plau).',
  hin: 'Auf dem Fleesensee nur am Tag schleppen, in der Nacht ist es verboten.',
  arten: {
    Hecht: { m: 60, s: null, n: 2, x: 'Über 90 cm muss er zurück.' }, Forelle: { m: 35, s: ['10-01', '02-28'], n: 0 }, Barsch: { m: 17, s: null, n: 15 },
    Felchen: { m: 30, s: ['10-01', '12-31'], n: 10, x: 'Hier heisst er Grosse Maräne.' }, Zander: { m: 55, s: ['04-01', '06-01'], n: 2 }
  },
  nie: 'Hecht nur von 60 bis 90 cm behalten. Hecht, Zander, Aal und Karpfen: zusammen höchstens 2 pro Tag. Kleine und Grosse Maräne (Felchen): zusammen 10. Aal ab 55 cm, Wels ab 70 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Angelregeln 2026', qf: 'Angelregeln 2026 der Müritzfischer, Binnenfischereiverordnung § 4 und 5',
  heute: [[null, 'Beim Schleppen nur 1 Rute mit 1 Köder pro Person', 'Mit der Zusatzerlaubnis der Müritzfischer 2 Ruten mehr. Angelregeln 2026']],
  teile: [
    ['Schleppen', 'Angelregeln 2026, Schlepp- und Driftangeln', [
      'Pro Person höchstens 1 Rute mit 1 Köder.',
      'Mit der Zusatzerlaubnis «Drift- und Schleppangeln» der Müritzfischer sind 2 weitere Ruten erlaubt.',
      'Ohne Zusatzerlaubnis: Die Rute bleibt im Rutenhalter, aktiv auswerfen ist verboten. Ist das Boot über 7 m lang, gilt das nicht.',
      'Nur mit der Jahreskarte des Landesanglerverbands darf man nicht schleppen, sondern nur vom verankerten Boot angeln.']],
    ['Besondere Stellen', 'Angelregeln 2026, Schonbezirke und Einschränkungen', [
      'Drehbrücke Malchow: 20 m Abstand, von 22 bis 7 Uhr. Vom 15. Oktober bis 31. März im Umkreis von 200 m nur mit Einzelhaken bis 10 mm.']],
    ['Haken und Köder', 'Angelregeln 2026, Allgemein', [
      'Höchstens 3 Haken pro Kunstköder.',
      'Köder ab 14 cm: Widerhaken andrücken oder Haken ohne Widerhaken.',
      'Köderfische nur aus diesem Gewässer.']],
    ['In der Nacht', 'Angelregeln 2026, Allgemein', [
      'Von 1 Stunde nach Sonnenuntergang bis 1 Stunde vor Sonnenaufgang nur vom Ufer oder vom verankerten Boot. Also nicht schleppen.']],
    ['Gefangene Fische', 'Angelregeln 2026, Allgemein', [
      'Zu klein oder in der Schonzeit: sofort und schonend zurücksetzen.',
      'Nur für den eigenen Gebrauch, kein Verkauf.']],
    ['Immer dabei', 'Broschüre Touristenfischereischein, Landesamt LALLF, Mai 2026', [
      'Fischereischein und Angelkarte, jede Person ab 14 Jahren.',
      'Ohne Prüfung gibt es den zeitlich befristeten Touristenfischereischein.',
      'Die Regeln für Boote auf diesem See haben wir nicht geprüft. Frage beim Hafen oder beim Vermieter.']]
  ],
  quellen: [
    ['Angelregeln 2026', 'Fischerei Müritz-Plau GmbH', 'https://www.mueritzfischer.de/wp-content/uploads/2025/11/Angelregeln2026.pdf'],
    ['Binnenfischereiverordnung', 'Mecklenburg-Vorpommern, Arbeitskopie Stand 2011', 'https://www.lallf.de/fileadmin/media/PDF/fischer/3_Gesetze/MV_2005_BiFO_kdf2011.pdf'],
    ['Touristenfischereischein', 'Broschüre vom Mai 2026, Deutsch und Englisch', 'https://www.lallf.de/fileadmin/media/PDF/fischer/9_sonstiges/Broschuere-zbFS-MV_20260526.pdf']]
}, {
  id: 'unden', name: 'Unden', stand: '2. Januar 2027', ab: '2026-06-14', jahr: 2026,
  wo: 'Gelten für den Unden in Schweden mit der Schleppkarte (Trollingkort) von Undens FVO.',
  hin: 'Auf dem Unden nur mit der Schleppkarte und 300 m vom Ufer weg schleppen. Pro Tag gibt es nur 2 Karten.',
  arten: {
    Hecht: { m: 0, s: ['10-01', '11-30'], n: 0, x: 'Über 110 cm muss er zurück.' }, Forelle: { m: 50, s: ['10-01', '11-30'], n: 2, x: 'Über 80 cm muss sie zurück. Forelle und Seesaibling zusammen höchstens 2.' }, Barsch: { m: 0, s: ['10-01', '11-30'], n: 0, x: 'Über 45 cm muss er zurück.' },
    Felchen: { m: 0, s: ['10-01', '11-30'], n: 0 }, Seesaibling: { m: 50, s: ['10-01', '11-30'], n: 2, x: 'Über 80 cm muss er zurück. Forelle und Seesaibling zusammen höchstens 2.' }
  },
  nie: 'Forelle und Seesaibling nur von 50 bis 80 cm behalten, zusammen höchstens 2 pro Tag und Karte. Hecht über 110 cm und Barsch über 45 cm zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Undens FVO', qf: 'Regeln für die Schleppkarte, Undens FVO, 14. Juni 2026',
  heute: [[['10-01', '11-30'], 'Unden: Fischen ganz verboten bis 30. November', 'Gilt für alle Arten, vom 1. Oktober bis 30. November. Undens FVO', 'Unden ist offen'],
    [null, 'Beim Schleppen mindestens 300 m vom Ufer weg', 'Auch von Inseln. Ausnahmen stehen auf der Karte zur Schleppkarte. Undens FVO'],
    [null, 'Höchstens 10 Köder pro Boot', 'Mit der Schleppkarte. Undens FVO']],
  teile: [
    ['Schleppen', 'Undens FVO, Trolling, 14. Juni 2026', [
      'Es braucht die Schleppkarte (Trollingkort). Sie gilt für ein Boot, pro Tag gibt es nur 2.',
      'Höchstens 10 Köder pro Boot.',
      'Mindestens 300 m vom Ufer weg, Inseln zählen als Ufer.',
      'Bis ans Ufer darf man nur an zwei Stellen im Norden: östlich vom Tivedsbadet und rund um die Halbinsel bei Ramsnäs. Genau zeigt es die Karte zur Schleppkarte.',
      'Mit der normalen Angelkarte sind es höchstens 2 Köder, auch 300 m vom Ufer weg, und ab der Insel Hallön nach Norden nicht mit Motor.']],
    ['Gefangene Fische', 'Undens FVO, Trolling, 14. Juni 2026', [
      'Jeden Fang auf iFiske melden, auch zurückgesetzte Fische.',
      'Forelle und Seesaibling unter 50 oder über 80 cm sofort zurück.']],
    ['Immer dabei', 'Undens FVO', [
      'Die Karte gibt es auf ifiske.se. Jugendliche bis 15 Jahre fischen gratis, mit den gleichen Regeln.',
      'Bei einem Verstoss kostet es 2000 schwedische Kronen.',
      'Wassermotorräder sind auf dem Unden verboten. Andere Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln zur Schleppkarte', 'Undens FVO auf iFiske, 14. Juni 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/431'],
    ['Karte zur Schleppkarte', 'Wo man bis ans Ufer schleppen darf, Schwedisch', 'https://www.ifiske.se/pdf/166/TrollingFkort_Unden.pdf'],
    ['Regeln zur Angelkarte', 'Undens FVO auf iFiske, 2. Mai 2022, Englisch', 'https://www.ifiske.se/en/rule/121']]
}, {
  id: 'hjaelmaren', name: 'Hjälmaren', stand: '2. Januar 2027', ab: '2026-06-12', jahr: 2026,
  wo: 'Gelten für den Hjälmaren in Schweden, für das Angeln auf öffentlichem Wasser.',
  hin: 'Auf dem Hjälmaren nur im grossen Becken und mehr als 300 m vom Ufer schleppen. Näher und in den Buchten ist privates Wasser.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 }, Barsch: { m: 0, s: null, n: 0 }, Zander: { m: 45, s: null, n: 0 }
  },
  nie: 'Zander erst ab 45 cm. Aal und Krebse sind verboten.',
  zeit: null, rolle: false, bach: null, qs: 'FIFS 2004:37', qf: 'FIFS 2004:37, Kapitel 2, § 15, und Länsstyrelsen Örebro',
  heute: [[null, 'Höchstens 10 Köder pro Boot', 'Beim Schleppen auf öffentlichem Wasser. FIFS 2004:37, Kapitel 2, § 10'],
    [null, 'Mehr als 300 m vom Ufer bleiben', 'Näher ist das Wasser privat, dort ist Schleppen ohne Erlaubnis verboten. Gesetz 1950:595, § 2']],
  teile: [
    ['Schleppen', 'FIFS 2004:37, Kapitel 2, § 10, und Länsstyrelsen Örebro', [
      'Auf öffentlichem Wasser braucht es keine Angelkarte.',
      'Höchstens 10 Köder pro Boot, für alle zusammen.',
      'Auf privatem Wasser ist Schleppen ohne Erlaubnis verboten.']],
    ['Was ist privates Wasser?', 'Gesetz 1950:595, § 2, 3 und 6, Fischereigesetz 1993:787, Anhang', [
      'Alles bis 300 m vom Festland und von Inseln ab 100 m Länge. Ist das Wasser weiter draussen noch nicht 3 m tief, geht es bis zur 3-m-Linie. Dieser Streifen ist auf der Karte nicht eingezeichnet.',
      'Buchten, deren Eingang höchstens 1 km breit ist. Darum haben wir Hemfjärden und Östra Hjälmaren im Osten eingezeichnet.',
      'Das Wasser westlich von Vinön bis Djursnäs. Eingezeichnet, Grenze ungefähr.',
      'Mellanfjärden: frei ist nur die Mitte, mindestens 1 km vom Festland und von Inseln ab 100 m Länge.']],
    ['Gefangene Fische', 'FIFS 2004:37, Kapitel 2, § 15 und 16', [
      'Zu klein: sofort ins Wasser zurück.',
      'Fische mit Mindestmass nicht zerteilt an Land bringen.']],
    ['Immer dabei', 'Länsstyrelsen Örebro', [
      'Auch wer nicht in Schweden wohnt, darf mit der Rute fischen.',
      'In Naturreservaten und Vogelschutzgebieten gelten weitere Verbote. Sie sind nicht eingezeichnet.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['FIFS 2004:37', 'Das gilt rechtlich, Havs- och vattenmyndigheten, Stand 12. Juni 2026, Schwedisch', 'https://www.havochvatten.se/download/18.4cae583b19e984866166e392/1781258119883/HVMFS-FIFS-2004-37-keu-260612.pdf'],
    ['Fischen in Örebro län', 'Länsstyrelsen Örebro, Schwedisch', 'https://www.lansstyrelsen.se/orebro/djur/fiske/fiskevatten.html'],
    ['Gesetz 1950:595', 'Grenze zu privatem Wasser, Schwedisch', 'https://data.riksdagen.se/dokument/sfs-1950-595.text']]
}, {
  id: 'sottern', name: 'Sottern', stand: '2. Januar 2027', ab: '2025-03-03', jahr: 2025,
  wo: 'Gelten für den Teil vom Sottern in Schweden, der zu Brevens Bruk gehört, mit der Schleppkarte (Trolling).',
  hin: 'Auf dem Sottern braucht es die Schleppkarte von Brevens Bruk. Im Westen gilt sie nicht.',
  arten: {
    Hecht: { m: 45, s: null, n: 3, x: 'Über 90 cm muss er zurück.' }, Barsch: { m: 0, s: null, n: 0 }, Zander: { m: 45, s: null, n: 3 }
  },
  nie: 'Hecht nur von 45 bis 90 cm behalten, höchstens 3 pro Tag. Zander ab 45 cm, höchstens 3 pro Tag.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Brevens Bruk', qf: 'Regeln Sottern, Brevens Bruk AB, 3. März 2025',
  heute: [[null, 'Höchstens 4 Ruten pro Karte und 6 pro Boot', 'Beim Schleppen, mit der Schleppkarte. Brevens Bruk'],
    [['05-15', '06-20'], 'Ein Gebiet im Südosten ist gesperrt bis 20. Juni', 'Laichgebiet, auf der Karte von Brevens Bruk markiert', 'Das Laichgebiet im Südosten ist offen']],
  teile: [
    ['Schleppen', 'Brevens Bruk AB, 3. März 2025', [
      'Es braucht die Schleppkarte (Trolling).',
      'Höchstens 4 Ruten pro Karte und 6 Ruten pro Boot.']],
    ['Besondere Stellen', 'Brevens Bruk AB, 3. März 2025', [
      'Im Westen gilt die Karte nicht, das Wasser gehört anderen. Nach der Karte von Brevens Bruk eingezeichnet, Grenze ungefähr.',
      'Vom 15. Mai bis 20. Juni ist ein Laichgebiet im Südosten gesperrt. Seine Grenze haben wir nicht gefunden, es ist nicht eingezeichnet.',
      '200 m Abstand zu brütenden Fischadlern und 300 m zu brütenden Prachttauchern.',
      'Im Naturreservat Sotterns skärgård gelten weitere Regeln. Nicht eingezeichnet.']],
    ['Immer dabei', 'Brevens Bruk AB, 3. März 2025', [
      'Die Karte ist persönlich und muss dabei sein. Es gibt sie auf ifiske.se.',
      'Jugendliche bis 18 Jahre fischen gratis mit der Rute, mit Ausweis.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Sottern', 'Brevens Bruk AB auf iFiske, 3. März 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1045'],
    ['Karte Sottern', 'Brevens Bruk, wo die Karte nicht gilt', 'https://brevens.se/wp-content/uploads/2018/07/sjokort.jpg']]
}, {
  id: 'vaeringen', name: 'Väringen', stand: '2. Januar 2027', ab: '2019-01-31', jahr: 2019,
  wo: 'Gelten für den Väringen in Schweden mit der Schleppkarte von Väringens FVF. Die Regeln sind vom Januar 2019, neuere haben wir nicht gefunden.',
  hin: 'Auf dem Väringen mindestens 75 m vom Ufer weg bleiben. Zum Schleppen mit Motor braucht es die Zusatzkarte.',
  arten: {
    Hecht: { m: 45, s: null, n: 0, x: 'Über 75 cm muss er zurück.' }, Barsch: { m: 0, s: null, n: 0, x: 'Über 38 cm muss er zurück.' }, Zander: { m: 45, s: null, n: 4, x: 'Über 75 cm muss er zurück.' }
  },
  nie: 'Hecht und Zander nur von 45 bis 75 cm behalten, Zander höchstens 4 pro Tag. Barsch über 38 cm zurück. Rapfen immer sofort zurück.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Väringens FVF', qf: 'Regeln 2019, Väringens FVF, 31. Januar 2019',
  heute: [[null, 'Höchstens 4 Köder pro Karte', 'Beim Schleppen mit Motor, mit der Zusatzkarte. Väringens FVF'],
    [null, 'Mindestens 75 m vom Ufer weg', 'Auch von Inseln, mit zwei Ausnahmen. Väringens FVF']],
  teile: [
    ['Schleppen', 'Väringens FVF, 31. Januar 2019', [
      'Mit Motor braucht es die Zusatzkarte für Trolling, dann höchstens 4 Köder pro Karte.',
      'Mit der normalen Karte nur rudernd, höchstens 2 Ruten.',
      'Otterbretter mit eigener Leine (Flytutter) sind verboten. Scherbretter an der Angelschnur sind erlaubt.']],
    ['Abstand zum Ufer', 'Väringens FVF, 31. Januar 2019', [
      'Mindestens 75 m vom Festland und von Inseln. Der Streifen ist nicht eingezeichnet.',
      'Im Sund südlich von Kägleholm reichen 30 m. In der Arrudviken bis zur Mündung der Dyltaån darf man bis ans Ufer.',
      'Südlich der Oxholmarna ist eine Untiefe gesperrt. Nicht eingezeichnet.']],
    ['Immer dabei', 'Väringens FVF, 31. Januar 2019', [
      'Angelkarte und Ausweis. Die Karte gibt es auf ifiske.se.',
      'Jugendliche unter 15 Jahren fischen gratis.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Väringen', 'Väringens FVF auf iFiske, 31. Januar 2019, Schwedisch', 'https://www.ifiske.se/sv/rule/768']]
}, {
  id: 'asunden', name: 'Åsunden', stand: '2. Januar 2027', ab: '2026-11-12', jahr: 2026,
  wo: 'Gelten für den Åsunden bei Ulricehamn in Schweden mit der Schleppkarte von Åsundens FVO.',
  hin: 'Auf dem Åsunden höchstens 6 Ruten pro Boot. Live-Echolote sind verboten.',
  arten: {
    Hecht: { m: 45, s: null, n: 2, x: 'Hecht und Zander zusammen höchstens 2.' }, Barsch: { m: 0, s: null, n: 0 }, Zander: { m: 45, s: ['05-15', '06-15'], n: 2, x: 'Über 75 cm muss er zurück. Hecht und Zander zusammen höchstens 2.' }
  },
  nie: 'Zander nur von 45 bis 75 cm behalten, Hecht ab 45 cm. Hecht und Zander zusammen höchstens 2 pro Tag und Karte.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Åsundens FVO', qf: 'Regeln Åsundens FVO, 12. November 2026',
  heute: [[null, 'Höchstens 6 Ruten pro Boot', 'Beim Schleppen, mit der Schleppkarte. Åsundens FVO'],
    [null, 'Live-Echolot verboten', 'Auch montiert. Ein gewöhnliches Echolot ist erlaubt. Åsundens FVO'],
    [['05-15', '06-15'], 'Nicht auf Zander fischen bis 15. Juni', 'Im ganzen See. Åsundens FVO', null]],
  teile: [
    ['Schleppen', 'Åsundens FVO, 12. November 2026', [
      'Für mehr als 1 Rute pro Boot braucht es die Schleppkarte (Trollingkort), dazu die normale Angelkarte.',
      'Höchstens 6 Ruten pro Boot.',
      'Rücksicht auf Netze, Stege und Badeplätze.']],
    ['Echolot', 'Åsundens FVO, 12. November 2026', [
      'Live-Echolote, die Fische in Echtzeit zeigen, sind im ganzen See verboten, auch nur montiert.',
      'Gewöhnliche Echolote sind erlaubt.']],
    ['Immer dabei', 'Åsundens FVO, 12. November 2026', [
      'Jede Person ab 18 Jahren braucht eine eigene Angelkarte. Es gibt sie auf ifiske.se.',
      'Anfangen darf man erst 30 Minuten nach dem Kauf.',
      'In der Dunkelheit mit Licht fahren.',
      'Andere Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Åsunden', 'Åsundens FVO auf iFiske, 12. November 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/44']]
}, {
  id: 'fegen', name: 'Fegen', stand: '2. Januar 2027', ab: '2025-03-14', jahr: 2025,
  wo: 'Gelten für den See Fegen in Schweden mit der Angelkarte.',
  hin: 'Auf dem Fegen höchstens 2 Ruten pro Person. Live-Echolote sind verboten.',
  arten: {
    Hecht: { m: 40, s: null, n: 3, x: 'Über 75 cm muss er zurück.' }, Barsch: { m: 0, s: null, n: 0 }, Zander: { m: 0, s: null, n: 0 }
  },
  nie: 'Hecht nur von 40 bis 75 cm behalten, höchstens 3 pro Tag.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Fegen', qf: 'Regeln Fegen auf iFiske, 14. März 2025',
  heute: [[null, 'Live-Echolot verboten', 'Im ganzen See. Regeln Fegen'],
    [null, 'Höchstens 2 Ruten pro Person', 'Regeln Fegen auf iFiske']],
  teile: [
    ['Schleppen', 'Regeln Fegen, 14. März 2025', [
      'Nur mit der Rute, höchstens 2 pro Person.',
      'Eine eigene Regel zum Schleppen steht nicht in den Vorschriften. Auf iFiske sind Fänge mit Trolling gemeldet. Frage im Zweifel beim Kauf der Karte.',
      'Live-Echolote sind verboten.']],
    ['Naturschutz', 'Nicht geprüft', [
      'Teile vom Fegen sind Naturreservat. Dort können weitere Verbote gelten, auch zum Anlegen. Sie sind nicht eingezeichnet.']],
    ['Immer dabei', 'Regeln Fegen, 14. März 2025', [
      'Die Angelkarte gibt es auf ifiske.se.',
      'Kinder unter 15 Jahren fischen gratis zusammen mit einer erwachsenen Person mit Karte.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Fegen', 'Fegen auf iFiske, 14. März 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/52']]
}, {
  id: 'oemmern', name: 'Ömmern', stand: '2. Januar 2027', ab: '2025-02-26', jahr: 2025,
  wo: 'Gelten für den Ömmern in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Ömmern höchstens 6 Ruten pro Boot. Forelle ist vom 1. Oktober bis 31. März geschützt.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 45, s: ['10-01', '03-31'], n: 0 },
    Barsch: { m: 0, s: null, n: 0 }
  },
  nie: 'Forelle erst ab 45 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Ömmern', qf: 'Regeln Ömmern auf iFiske, 26. Februar 2025',
  heute: [[null, 'Höchstens 6 Ruten pro Boot', 'Beim Schleppen. Ömmern, Ören och Närens FVO']],
  teile: [
    ['Schleppen', 'Ömmern, Ören och Närens FVO, 26. Februar 2025', [
      'Schleppen ist mit der Angelkarte erlaubt, höchstens 6 Ruten pro Boot.',
      'Jede Person im Boot braucht eine Karte. Ausnahme: Jahreskarte mit Zusatz Bootskarte (Båtkort).']],
    ['Besondere Stellen', 'Ömmern, Ören och Närens FVO, 26. Februar 2025', [
      'In Bächen und Flüssen ist Fischen verboten.']],
    ['Immer dabei', 'Ömmern, Ören och Närens FVO, 26. Februar 2025', [
      'Jugendliche unter 15 Jahren fischen gratis.',
      'Bei einem Verstoss kostet es 500 bis 2000 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Ömmern', 'Ömmern, Ören och Närens FVO auf iFiske, 26. Februar 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/769']]
}, {
  id: 'laxsjon', name: 'Laxsjön', stand: '2. Januar 2027', ab: '2025-06-01', jahr: 2025,
  wo: 'Gelten für den Laxsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Laxsjön ab 3 Ruten nur mit der Schleppkarte, höchstens 8 Ruten pro Boot.',
  arten: {
    Hecht: { m: 50, s: null, n: 0, x: 'Über 80 cm muss er zurück.' },
    Forelle: { m: 60, s: null, n: 1 },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 }
  },
  nie: 'Hecht nur von 50 bis 80 cm behalten. Forelle ab 60 cm, höchstens 1 pro Tag und Karte.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Laxsjön', qf: 'Regeln Laxsjön auf iFiske, 1. Juni 2025',
  heute: [[null, 'Höchstens 8 Ruten pro Boot', 'Mit der Schleppkarte. Ohne sie höchstens 2. Laxsjön-Långbroholjen']],
  teile: [
    ['Schleppen', 'Laxsjön-Långbroholjen, 1. Juni 2025', [
      'Mit mehr als 2 Ruten braucht es die Schleppkarte (Trollingkort), und zwar für alle im Boot.',
      'Höchstens 8 Ruten oder Köder pro Boot.']],
    ['Immer dabei', 'Laxsjön-Långbroholjen, 1. Juni 2025', [
      'Jugendliche unter 16 Jahren fischen gratis, zusammen mit einer erwachsenen Person mit Karte.',
      'Bei einem Verstoss kostet es 1200 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Laxsjön', 'Laxsjön-Långbroholjen auf iFiske, 1. Juni 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/798']]
}, {
  id: 'svardlangen', name: 'Svärdlång', stand: '2. Januar 2027', ab: '2026-04-11', jahr: 2026,
  wo: 'Gelten für den Svärdlång in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Svärdlång nur mit der Schleppkarte schleppen, höchstens 4 Ruten pro Boot.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 60, s: ['10-01', '01-01'], n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 }
  },
  nie: 'Forelle und Lachs erst ab 60 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Svärdlång', qf: 'Regeln Svärdlång auf iFiske, 11. April 2026',
  heute: [[null, 'Höchstens 4 Ruten pro Boot', 'Mit der Schleppkarte. Svärdlångs FVO']],
  teile: [
    ['Schleppen', 'Svärdlångs FVO, 11. April 2026', [
      'Die normale Angelkarte gilt nicht zum Schleppen.',
      'Alle Erwachsenen im Boot brauchen die Schleppkarte. Sie gilt für einen Kalendertag.',
      'Höchstens 4 Ruten pro Boot.']],
    ['Immer dabei', 'Svärdlångs FVO, 11. April 2026', [
      'Kinder bis 16 Jahre brauchen keine eigene Karte.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Svärdlång', 'Svärdlångs FVO auf iFiske, 11. April 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/808']]
}, {
  id: 'nedsjon', name: 'Östra Nedsjön', stand: '2. Januar 2027', ab: '2016-05-04', jahr: 2016,
  wo: 'Gelten für den Östra Nedsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Östra Nedsjön höchstens 4 Ruten beim Schleppen. Seesaiblinge immer zurücksetzen.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 0, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Seesaibling: { m: 0, s: ['01-01', '12-31'], n: 0, x: 'Ganzes Jahr geschützt, jeden Fang dem Verein melden.' }
  },
  nie: 'Seesaiblinge immer zurücksetzen und dem Verein melden. Weitere Grenzen stehen auf ostranedsjon.se.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Östra Nedsjön', qf: 'Regeln Östra Nedsjön auf iFiske, 4. Mai 2016',
  heute: [[null, 'Höchstens 4 Ruten', 'Beim Schleppen. Östra Nedsjöns FVO']],
  teile: [
    ['Schleppen', 'Östra Nedsjöns FVO, 4. Mai 2016', [
      'Schleppen ist erlaubt, höchstens 4 Ruten.']],
    ['Besondere Stellen', 'Östra Nedsjöns FVO, 4. Mai 2016', [
      'Näher als 150 m an der Mündung vom Tubbaredsbäcken, südlich vom Badeplatz Tubbareds sand, ist Fischen verboten. Nicht eingezeichnet.']],
    ['Immer dabei', 'Östra Nedsjöns FVO, 4. Mai 2016', [
      'Die Regeln auf iFiske sind vom Mai 2016. Prüfe ostranedsjon.se, dort können neuere stehen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Östra Nedsjön', 'Östra Nedsjöns FVO auf iFiske, 4. Mai 2016, Schwedisch', 'https://www.ifiske.se/sv/rule/459']]
}, {
  id: 'oeresjon', name: 'Östra Öresjön', stand: '2. Januar 2027', ab: '2025-05-20', jahr: 2025,
  wo: 'Gelten für den Östra Öresjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Östra Öresjön höchstens 3 Ruten pro Karte. Zander ist vom 15. Mai bis 15. Juni geschützt.',
  arten: {
    Hecht: { m: 40, s: null, n: 0, x: 'Über 75 cm muss er zurück.' },
    Forelle: { m: 45, s: null, n: 0, x: 'Über 70 cm muss sie zurück.' },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 },
    Zander: { m: 45, s: ['05-15', '06-15'], n: 0, x: 'Über 70 cm muss er zurück.' }
  },
  nie: 'Hecht nur von 40 bis 75 cm, Zander und Forelle nur von 45 bis 70 cm behalten. Aal immer zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Östra Öresjön', qf: 'Regeln Östra Öresjön auf iFiske, 20. Mai 2025',
  heute: [[null, 'Höchstens 3 Ruten pro Karte', 'Beim Schleppen. Öresjöarnas FVO']],
  teile: [
    ['Schleppen', 'Öresjöarnas FVO, 20. Mai 2025', [
      'Schleppen ist mit der Angelkarte erlaubt, höchstens 3 Ruten pro Karte.']],
    ['Besondere Stellen', 'Öresjöarnas FVO, 20. Mai 2025', [
      'Die Karte gilt auch für den Kalven, der mit dem See verbunden ist.']],
    ['Immer dabei', 'Öresjöarnas FVO, 20. Mai 2025', [
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Östra Öresjön', 'Öresjöarnas FVO auf iFiske, 20. Mai 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1456']]
}, {
  id: 'faergen', name: 'Stora Färgen', stand: '2. Januar 2027', ab: '2017-01-17', jahr: 2017,
  wo: 'Gelten für den Stora Färgen in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Stora Färgen höchstens 6 Ruten pro Boot. Forellen immer zurücksetzen.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 0, s: ['01-01', '12-31'], n: 0, x: 'Ganzes Jahr geschützt.' },
    Barsch: { m: 0, s: null, n: 0 }
  },
  nie: 'Forellen immer zurücksetzen, möglichst ohne sie ins Boot zu heben.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Stora Färgen', qf: 'Regeln Stora Färgen auf iFiske, 17. Januar 2017',
  heute: [[null, 'Höchstens 6 Ruten pro Boot', 'Beim Schleppen. Färgensjöarnas FVO'],
    [['05-01', '08-31'], 'Scherbretter verboten bis 31. August', 'Vom 1. Mai bis 31. August. Färgensjöarnas FVO', 'Scherbretter nur mit Schleppkarte']],
  teile: [
    ['Schleppen', 'Färgensjöarnas FVO, 17. Januar 2017', [
      'Schleppen ist mit der Angelkarte erlaubt. Mit mehr als 1 Rute braucht jede Person eine Karte, höchstens 6 Ruten pro Boot.',
      'Scherbretter nur vom 1. September bis 30. April, höchstens 6, mit der Schleppkarte und dazu einer Wochen- oder Jahreskarte.']],
    ['Immer dabei', 'Färgensjöarnas FVO, 17. Januar 2017', [
      'Die Regeln auf iFiske sind vom Januar 2017, neuere haben wir nicht gefunden.',
      'Der See liefert das Trinkwasser für Alingsås.',
      'Jugendliche bis 17 Jahre fischen gratis.',
      'Bei einem Verstoss kostet es 1000 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Stora Färgen', 'Färgensjöarnas FVO auf iFiske, 17. Januar 2017, Schwedisch', 'https://www.ifiske.se/sv/rule/285']]
}, {
  id: 'kalvsjon', name: 'Kalvsjön', stand: '2. Januar 2027', ab: '2025-11-03', jahr: 2025,
  wo: 'Gelten für den Kalvsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Kalvsjön ohne Scherbretter schleppen. Hecht, Zander und Barsch haben auch ein Höchstmass.',
  arten: {
    Hecht: { m: 40, s: null, n: 2, x: 'Über 75 cm muss er zurück.' },
    Barsch: { m: 0, s: null, n: 10, x: 'Über 35 cm muss er zurück.' },
    Zander: { m: 45, s: null, n: 2, x: 'Über 65 cm muss er zurück.' }
  },
  nie: 'Hecht nur von 40 bis 75 cm, Zander nur von 45 bis 65 cm behalten, je höchstens 2 pro Tag. Barsch über 35 cm zurück.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Kalvsjön', qf: 'Regeln Kalvsjön auf iFiske, 3. November 2025',
  heute: [[null, 'Keine Scherbretter', 'Beim Schleppen sind sie verboten. Kalvs FVO']],
  teile: [
    ['Schleppen', 'Kalvs FVO, 3. November 2025', [
      'Schleppen ist erlaubt, aber ohne Scherbretter und ohne Otterbretter.',
      'Eine Höchstzahl an Ruten steht nicht in den Regeln.']],
    ['Besondere Stellen', 'Kalvs FVO, 3. November 2025', [
      'Der Verein bittet: nicht tiefer als 10 m fischen, sonst überleben zurückgesetzte Fische schlechter.']],
    ['Immer dabei', 'Kalvs FVO, 3. November 2025', [
      'Krebse fangen ist verboten.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Kalvsjön', 'Kalvs FVO auf iFiske, 3. November 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1562']]
}, {
  id: 'samsjon', name: 'Södra Sämsjön', stand: '2. Januar 2027', ab: '2026-06-07', jahr: 2026,
  wo: 'Gelten für den Södra Sämsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Södra Sämsjön höchstens 2 Ruten beim Schleppen. Live-Echolote sind verboten.',
  arten: {
    Hecht: { m: 0, s: null, n: 2, x: 'Über 80 cm muss er zurück.' },
    Forelle: { m: 0, s: ['01-01', '12-31'], n: 0, x: 'Ganzes Jahr geschützt.' },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 },
    Zander: { m: 0, s: ['05-15', '06-15'], n: 2, x: 'Über 70 cm muss er zurück. Nicht tiefer als 8 m auf Zander fischen.' }
  },
  nie: 'Hecht über 80 cm und Zander über 70 cm zurücksetzen, je höchstens 2 pro Tag. Forellen immer zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Södra Sämsjön', qf: 'Regeln Södra Sämsjön auf iFiske, 7. Juni 2026',
  heute: [[null, 'Höchstens 2 Ruten', 'Beim Schleppen. Södra Sämsjöns FVO'],
    [null, 'Live-Echolot verboten', 'Seit 1. Juni 2026. Södra Sämsjöns FVO']],
  teile: [
    ['Schleppen', 'Södra Sämsjöns FVO, 7. Juni 2026', [
      'Schleppen ist mit der Angelkarte erlaubt, höchstens 2 Ruten.',
      'Scherbretter nur mit Jahreskarte und Zusatzkarte, höchstens 4, vom 1. September bis 15. Mai.']],
    ['Besondere Stellen', 'Södra Sämsjöns FVO, 7. Juni 2026', [
      'Nicht tiefer als 8 m auf Zander fischen.',
      'In der Sämån ist Fischen verboten.']],
    ['Immer dabei', 'Södra Sämsjöns FVO, 7. Juni 2026', [
      'Der Verein bittet, jeden Fang zu melden.',
      'Kinder unter 16 Jahren fischen gratis.',
      'Bei einem Verstoss kostet es mindestens 1000 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Södra Sämsjön', 'Södra Sämsjöns FVO auf iFiske, 7. Juni 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/489']]
}, {
  id: 'toften', name: 'Toften', stand: '2. Januar 2027', ab: '2026-07-22', jahr: 2026,
  wo: 'Gelten für den Toften in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Toften höchstens 2 Ruten pro Boot, mit der Premiumkarte 4.',
  arten: {
    Hecht: { m: 0, s: null, n: 2, x: 'Über 65 cm muss er zurück.' },
    Barsch: { m: 0, s: null, n: 0, x: 'Über 37 cm muss er zurück. Höchstens 5 kg pro Tag.' },
    Zander: { m: 40, s: null, n: 3, x: 'Über 70 cm muss er zurück. Höchstens 1 davon über 55 cm. Mit der Premiumkarte 6, davon 2 über 55 cm.' }
  },
  nie: 'Zander nur von 40 bis 70 cm behalten. Hecht über 65 cm und Barsch über 37 cm zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Toften', qf: 'Regeln Toften auf iFiske, 22. Juli 2026',
  heute: [[null, 'Höchstens 2 Ruten pro Boot', 'Mit der Premiumkarte 4. Hasselfors byalag'],
    [['04-15', '06-15'], 'Schongebiete gesperrt bis 15. Juni', 'Auf der Karte von iFiske markiert, hier nicht eingezeichnet. Hasselfors byalag', 'Die Schongebiete sind offen']],
  teile: [
    ['Schleppen', 'Hasselfors byalag, 22. Juli 2026', [
      'Mit der normalen Karte höchstens 2 Ruten pro Boot, ohne Scherbretter.',
      'Mit der Premiumkarte höchstens 4 Ruten und 4 Scherbretter pro Boot, höchstens 12 m weit auf jeder Seite.']],
    ['Besondere Stellen', 'Hasselfors byalag, 22. Juli 2026', [
      'Vom 15. April bis 15. Juni ist in den markierten Schongebieten alles Fischen verboten. Ihre Lage steht auf iFiske, sie sind hier nicht eingezeichnet.']],
    ['Immer dabei', 'Hasselfors byalag, 22. Juli 2026', [
      'Jugendliche bis 14 Jahre fischen gratis, brauchen aber eine eigene Gratiskarte.',
      'Krebse fangen ist verboten.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Toften', 'Hasselfors byalag auf iFiske, 22. Juli 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/1998']]
}, {
  id: 'fasjon', name: 'Fåsjön', stand: '2. Januar 2027', ab: '2025-01-20', jahr: 2025,
  wo: 'Gelten für den Fåsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Fåsjön höchstens 10 Ruten. Hecht und Zander ab 50 cm, Zander bis 60 cm.',
  arten: {
    Hecht: { m: 50, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Zander: { m: 50, s: null, n: 0, x: 'Über 60 cm muss er zurück.' }
  },
  nie: 'Hecht und Zander erst ab 50 cm. Zander über 60 cm zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Fåsjön', qf: 'Regeln Fåsjön auf iFiske, 20. Januar 2025',
  heute: [[null, 'Höchstens 10 Ruten', 'Beim Schleppen. Regeln Norasjön, Fåsjön, Vikern']],
  teile: [
    ['Schleppen', 'Norasjön, Fåsjön, Vikern, 20. Januar 2025', [
      'Schleppen ist erlaubt, höchstens 10 Ruten.']],
    ['Immer dabei', 'Norasjön, Fåsjön, Vikern, 20. Januar 2025', [
      'Jugendliche unter 15 Jahren fischen gratis.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Fåsjön', 'Fåsjön auf iFiske, 20. Januar 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1830']]
}, {
  id: 'lelangen', name: 'Lelång', stand: '2. Januar 2027', ab: '2026-04-20', jahr: 2026,
  wo: 'Gelten für den Lelång in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Lelång braucht jede Person die Schleppkarte. Höchstens 4 Ruten pro Karte und 8 pro Boot.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 60, s: ['10-01', '12-31'], n: 1, x: 'Forelle, Lachs und Seesaibling zusammen höchstens 1.' },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 },
    Seesaibling: { m: 60, s: null, n: 1, x: 'Forelle, Lachs und Seesaibling zusammen höchstens 1.' }
  },
  nie: 'Forelle, Lachs und Seesaibling erst ab 60 cm, zusammen höchstens 1 pro Tag und Karte.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Lelång', qf: 'Regeln Lelång auf iFiske, 20. April 2026',
  heute: [[null, 'Höchstens 8 Ruten pro Boot', 'Mit der Schleppkarte, 4 pro Karte. Södra und Norra Lelång FVO']],
  teile: [
    ['Schleppen', 'Södra Lelång FVO, 20. April 2026', [
      'Jede Person, die schleppt, braucht die Schleppkarte (Trollingkort).',
      'Höchstens 4 Ruten pro Karte und 8 Ruten pro Boot.']],
    ['Besondere Stellen', 'Södra Lelång FVO, 20. April 2026', [
      'Zwei Karten: Südlich der Linie Gustavsfors–Torrskog gilt die von Södra Lelång, nördlich bis Lennartsfors die von Norra Lelång.',
      'Båtviken gehört nicht zu Norra Lelång. Nicht eingezeichnet.',
      'Bäche und Flüsse im Norden sind gesperrt.']],
    ['Immer dabei', 'Södra Lelång FVO, 20. April 2026', [
      'Kinder unter 16 Jahren fischen gratis, im Norden nur mit einem Elternteil mit Karte.',
      'Bei einem Verstoss kostet es im Süden 1000 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Lelång', 'Södra Lelång FVO auf iFiske, 20. April 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/848'],
    ['Regeln Norra Lelång, 20. Januar 2025', 'iFiske, Schwedisch', 'https://www.ifiske.se/sv/rule/311']]
}, {
  id: 'usken', name: 'Usken', stand: '2. Januar 2027', ab: '2024-03-25', jahr: 2024,
  wo: 'Gelten für den Usken in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Usken höchstens 6 Ruten beim Schleppen. Forelle ab 50 cm.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 50, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 }
  },
  nie: 'Forelle erst ab 50 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Usken', qf: 'Regeln Usken auf iFiske, 25. März 2024',
  heute: [[null, 'Höchstens 6 Ruten', 'Beim Schleppen. Regeln Usken']],
  teile: [
    ['Schleppen', 'Usken, Aspen och Södra Brunnsjön, 25. März 2024', [
      'Schleppen ist erlaubt, höchstens 6 Ruten.']],
    ['Besondere Stellen', 'Usken, Aspen och Södra Brunnsjön, 25. März 2024', [
      'In den Bächen, die in den See fliessen, ist Fischen verboten.']],
    ['Immer dabei', 'Usken, Aspen och Södra Brunnsjön, 25. März 2024', [
      'Jugendliche unter 16 Jahren fischen gratis.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Usken', 'Usken auf iFiske, 25. März 2024, Schwedisch', 'https://www.ifiske.se/sv/rule/578']]
}, {
  id: 'haggen', name: 'Haggen', stand: '2. Januar 2027', ab: '2025-07-21', jahr: 2025,
  wo: 'Gelten für den Haggen in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Haggen höchstens 4 Ruten pro Karte beim Schleppen.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 0, s: null, n: 3 },
    Barsch: { m: 0, s: null, n: 0 }
  },
  nie: 'Höchstens 3 Edelfische pro Tag, zum Beispiel Forellen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Haggen', qf: 'Regeln Haggen auf iFiske, 21. Juli 2025',
  heute: [[null, 'Höchstens 4 Ruten pro Karte', 'Beim Schleppen. Ludvika södra FVO'],
    [['09-01', '10-31'], 'Vor Bachmündungen gesperrt bis 31. Oktober', '200 m rund um Mündungen von Bächen und Flüssen. Ludvika södra FVO', 'Bachmündungen sind offen']],
  teile: [
    ['Schleppen', 'Ludvika södra FVO, 21. Juli 2025', [
      'Schleppen ist erlaubt, höchstens 4 Ruten pro Karte.',
      'Scherbretter sind erlaubt, Schleppschlitten (Pulka) nicht.']],
    ['Besondere Stellen', 'Ludvika södra FVO, 21. Juli 2025', [
      'Vom 1. September bis 31. Oktober 200 m Abstand zu Bachmündungen. Nicht eingezeichnet.']],
    ['Immer dabei', 'Ludvika södra FVO, 21. Juli 2025', [
      'Die Karte gilt auch für Partner und Kinder bis 18 Jahre.',
      'Mit zu vielen Ruten kostet es 2500 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Haggen', 'Ludvika södra FVO auf iFiske, 21. Juli 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/718']]
}, {
  id: 'tisaren', name: 'Tisaren', stand: '2. Januar 2027', ab: '2024-10-08', jahr: 2024,
  wo: 'Gelten für den Tisaren in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Tisaren 1 Rute pro Karte. Vom 1. August bis 15. September ist Fischen in der Nacht verboten.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 },
    Zander: { m: 50, s: null, n: 3 }
  },
  nie: 'Zander erst ab 50 cm, höchstens 3 pro Tag und Karte.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Tisaren', qf: 'Regeln Tisaren auf iFiske, 8. Oktober 2024',
  heute: [[null, '1 Rute pro Karte', 'Auch beim Schleppen. Mehr Ruten brauchen mehr Karten. Tisarens FVO'],
    [['08-01', '09-15'], 'Nachts verboten bis 15. September', 'Von 20 Uhr bis 8 Uhr. Tisarens FVO', 'Auch in der Nacht offen']],
  teile: [
    ['Schleppen', 'Tisarens FVO, 8. Oktober 2024', [
      'Schleppen vom Boot ist erlaubt, 1 Rute pro Karte.',
      'Für mehr Ruten kauft man mehr Karten.']],
    ['Besondere Stellen', 'Tisarens FVO, 8. Oktober 2024', [
      'Vom 1. August bis 15. September ist Fischen von 20 Uhr bis 8 Uhr verboten.']],
    ['Immer dabei', 'Tisarens FVO, 8. Oktober 2024', [
      'Kinder unter 15 Jahren fischen gratis.',
      'Krebse fangen ist verboten.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Tisaren', 'Tisarens FVO auf iFiske, 8. Oktober 2024, Schwedisch', 'https://www.ifiske.se/sv/rule/1183']]
}, {
  id: 'vikern', name: 'Vikern', stand: '2. Januar 2027', ab: '2025-01-20', jahr: 2025,
  wo: 'Gelten für den Vikern in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Vikern höchstens 10 Ruten. Hecht ab 45 cm, Zander bis 60 cm.',
  arten: {
    Hecht: { m: 45, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Zander: { m: 0, s: null, n: 0, x: 'Über 60 cm muss er zurück.' }
  },
  nie: 'Hecht erst ab 45 cm. Zander über 60 cm zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Vikern', qf: 'Regeln Vikern auf iFiske, 20. Januar 2025',
  heute: [[null, 'Höchstens 10 Ruten', 'Beim Schleppen. Regeln Norasjön, Fåsjön, Vikern']],
  teile: [
    ['Schleppen', 'Norasjön, Fåsjön, Vikern, 20. Januar 2025', [
      'Schleppen ist erlaubt, höchstens 10 Ruten.']],
    ['Immer dabei', 'Norasjön, Fåsjön, Vikern, 20. Januar 2025', [
      'Jugendliche unter 15 Jahren fischen gratis.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Vikern', 'Vikern auf iFiske, 20. Januar 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1830']]
}, {
  id: 'norasjon', name: 'Norasjön', stand: '2. Januar 2027', ab: '2025-01-20', jahr: 2025,
  wo: 'Gelten für den Norasjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Norasjön höchstens 10 Ruten. Hecht ab 45 cm, Zander bis 60 cm.',
  arten: {
    Hecht: { m: 45, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Zander: { m: 0, s: null, n: 0, x: 'Über 60 cm muss er zurück.' }
  },
  nie: 'Hecht erst ab 45 cm. Zander über 60 cm zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Norasjön', qf: 'Regeln Norasjön auf iFiske, 20. Januar 2025',
  heute: [[null, 'Höchstens 10 Ruten', 'Beim Schleppen. Regeln Norasjön, Fåsjön, Vikern']],
  teile: [
    ['Schleppen', 'Norasjön, Fåsjön, Vikern, 20. Januar 2025', [
      'Schleppen ist erlaubt, höchstens 10 Ruten.']],
    ['Immer dabei', 'Norasjön, Fåsjön, Vikern, 20. Januar 2025', [
      'Jugendliche unter 15 Jahren fischen gratis.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Norasjön', 'Norasjön auf iFiske, 20. Januar 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1830']]
}, {
  id: 'norrmogen', name: 'Norrmogen', stand: '2. Januar 2027', ab: '2025-04-02', jahr: 2025,
  wo: 'Gelten für den Norrmogen in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Norrmogen braucht jede Rute beim Schleppen eine eigene Karte.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 45, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Zander: { m: 45, s: null, n: 0 }
  },
  nie: 'Zander und Forelle erst ab 45 cm.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Norrmogen', qf: 'Regeln Norrmogen auf iFiske, 2. April 2025',
  heute: [[null, 'Eine Karte pro Rute', 'Beim Schleppen. Norrmogens FVO']],
  teile: [
    ['Schleppen', 'Norrmogens FVO, 2. April 2025', [
      'Beim Schleppen braucht jede Rute eine eigene Angelkarte.']],
    ['Besondere Stellen', 'Norrmogens FVO, 2. April 2025', [
      'In der Bucht bei Paltbolandet und Sandån ist Fischen das ganze Jahr verboten. Nicht eingezeichnet, siehe Karte auf iFiske.']],
    ['Immer dabei', 'Norrmogens FVO, 2. April 2025', [
      'Angelkarte und Ausweis.',
      'Jugendliche bis 15 Jahre fischen gratis.',
      'Bei einem Verstoss kostet es 1000 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Norrmogen', 'Norrmogens FVO auf iFiske, 2. April 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1516']]
}, {
  id: 'multen', name: 'Multen', stand: '2. Januar 2027', ab: '2022-02-10', jahr: 2022,
  wo: 'Gelten für den Multen in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Multen höchstens 2 Köder pro Boot beim Schleppen.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 0, s: null, n: 0 },
    Barsch: { m: 0, s: null, n: 0 }
  },
  nie: 'Höchstens 2 Regenbogenforellen pro Tag.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Multen', qf: 'Regeln Multen auf iFiske, 10. Februar 2022',
  heute: [[null, 'Höchstens 2 Köder pro Boot', 'Beim Schleppen, auch rudernd. Regeln Multen']],
  teile: [
    ['Schleppen', 'Regeln Multen, 10. Februar 2022', [
      'Schleppen ist erlaubt, mit Motor und rudernd, höchstens 2 Köder pro Boot.']],
    ['Immer dabei', 'Regeln Multen, 10. Februar 2022', [
      'Krebse fangen ist verboten.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Multen', 'Multen auf iFiske, 10. Februar 2022, Schwedisch', 'https://www.ifiske.se/sv/rule/1177']]
}, {
  id: 'balungen', name: 'Balungen', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für den Balungen in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Balungen nur mit der Schleppkarte schleppen, höchstens 6 Ruten pro Boot.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 45, s: null, n: 3, x: 'Gilt beim Schleppen, 3 pro Boot.' },
    Barsch: { m: 0, s: null, n: 0 }
  },
  nie: 'Beim Schleppen: Forellen erst ab 45 cm, höchstens 3 pro Boot.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Balungen', qf: 'Regeln Balungen auf iFiske, ohne Datum',
  heute: [[null, 'Höchstens 6 Ruten pro Boot', 'Mit der Schleppkarte. Envikens FVO']],
  teile: [
    ['Schleppen', 'Envikens FVO, ohne Datum', [
      'Es braucht die Schleppkarte (Trollingkort), höchstens 6 Ruten pro Boot.',
      'Höchstens 3 Fische pro Boot, Mindestmass 45 cm. Gemeint sind wohl Forelle, Äsche und Regenbogenforelle, der Text nennt dort keine Arten.']],
    ['Immer dabei', 'Envikens FVO, ohne Datum', [
      'Die Regeln auf iFiske haben kein Datum. Gelesen am 2. Januar 2027.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Balungen', 'Envikens FVO auf iFiske, ohne Datum, Schwedisch', 'https://www.ifiske.se/sv/rule/568']]
}, {
  id: 'horrmunden', name: 'Horrmunden', stand: '2. Januar 2027', ab: '2026-09-05', jahr: 2026,
  wo: 'Gelten für den Horrmunden in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Horrmunden muss beim Schleppen jeder Fisch zurück. Höchstens 10 Ruten.',
  arten: {
    Hecht: { m: 0, s: null, n: 0, x: 'Beim Schleppen immer zurück.' },
    Forelle: { m: 25, s: null, n: 0, x: 'Beim Schleppen immer zurück.' },
    Barsch: { m: 0, s: null, n: 0, x: 'Beim Schleppen immer zurück.' },
    Felchen: { m: 0, s: null, n: 0, x: 'Beim Schleppen immer zurück.' },
    Seesaibling: { m: 25, s: null, n: 0, x: 'Beim Schleppen immer zurück.' }
  },
  nie: 'Beim Schleppen jeden Fisch zurücksetzen. Ohne Schleppen gelten andere Regeln.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Horrmunden', qf: 'Regeln Horrmunden auf iFiske, 5. September 2026',
  heute: [[null, 'Beim Schleppen jeden Fisch zurücksetzen', 'Gilt für alle Arten. Transtrands FVO'],
    [null, 'Höchstens 10 Ruten', 'Pro Karte und Boot, beim Schleppen. Transtrands FVO']],
  teile: [
    ['Schleppen', 'Transtrands FVO, 5. September 2026', [
      'Schleppen ist erlaubt, höchstens 10 Ruten pro Karte und Boot.',
      'Jeder Fisch muss zurück.']],
    ['Besondere Stellen', 'Transtrands FVO, 5. September 2026', [
      'In Bächen und Flüssen gelten eigene Verbote.']],
    ['Immer dabei', 'Transtrands FVO, 5. September 2026', [
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Horrmunden', 'Transtrands FVO auf iFiske, 5. September 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/979']]
}, {
  id: 'logarden', name: 'Logärden', stand: '2. Januar 2027', ab: '2025-05-27', jahr: 2025,
  wo: 'Gelten für den Logärden in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Logärden nur mit der Schleppkarte schleppen, höchstens 4 Ruten pro Boot.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 0, s: null, n: 2, x: 'Forelle, Regenbogenforelle und Seesaibling zusammen höchstens 2.' },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 },
    Seesaibling: { m: 0, s: null, n: 2, x: 'Forelle, Regenbogenforelle und Seesaibling zusammen höchstens 2.' }
  },
  nie: 'Forelle, Regenbogenforelle und Seesaibling zusammen höchstens 2 pro Tag.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Logärden', qf: 'Regeln Logärden auf iFiske, 27. Mai 2025',
  heute: [[null, 'Höchstens 4 Ruten pro Boot', 'Mit der Schleppkarte. Hinsen-Logärdens FVO']],
  teile: [
    ['Schleppen', 'Hinsen-Logärdens FVO, 27. Mai 2025', [
      'Es braucht die Schleppkarte (Trollingkort), höchstens 4 Ruten pro Boot.',
      'Mit der normalen Karte nur 1 Rute.']],
    ['Besondere Stellen', 'Hinsen-Logärdens FVO, 27. Mai 2025', [
      'Auf dem kleinen See Lilla Logärden ist Fischen vom Boot verboten.',
      'Der Verein nennt eigene Öffnungszeiten und weitere Regeln auf hinsenlogarden.one. Dort vorher nachsehen.']],
    ['Immer dabei', 'Hinsen-Logärdens FVO, 27. Mai 2025', [
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Logärden', 'Hinsen-Logärdens FVO auf iFiske, 27. Mai 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/74']]
}, {
  id: 'anten', name: 'Anten', stand: '2. Januar 2027', ab: '2026-01-01', jahr: 2026,
  wo: 'Gelten für den Anten in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Anten höchstens 6 Ruten pro Boot. Forelle ist vom 15. September bis 31. März geschützt.',
  arten: {
    Hecht: { m: 0, s: null, n: 0, x: 'Über 100 cm besser zurück.' },
    Forelle: { m: 40, s: ['09-15', '03-31'], n: 0 },
    Barsch: { m: 0, s: null, n: 0 },
    Zander: { m: 0, s: null, n: 0, x: 'Über 70 cm besser zurück.' }
  },
  nie: 'Forelle erst ab 40 cm. Hecht über 100 cm und Zander über 70 cm besser zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Anten', qf: 'Regeln Anten auf iFiske, ohne Datum',
  heute: [[null, 'Höchstens 6 Ruten pro Boot', 'Beim Schleppen. Regeln Anten']],
  teile: [
    ['Schleppen', 'Regeln Anten, ohne Datum', [
      'Schleppen (dragfiske) ist erlaubt, höchstens 6 Ruten pro Boot.']],
    ['Besondere Stellen', 'Regeln Anten, ohne Datum', [
      'In den Zuflüssen und im Abfluss ist Fischen verboten.']],
    ['Immer dabei', 'Regeln Anten, ohne Datum', [
      'Die Regeln auf iFiske haben kein Datum. Gelesen am 2. Januar 2027.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Anten', 'Anten auf iFiske, ohne Datum, Schwedisch', 'https://www.ifiske.se/sv/rule/664']]
}, {
  id: 'loenern', name: 'Lönern', stand: '2. Januar 2027', ab: '2024-09-03', jahr: 2024,
  wo: 'Gelten für den Lönern in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Lönern höchstens 2 Köder beim Schleppen. Zander ist vom 10. Mai bis 20. Juni geschützt.',
  arten: {
    Hecht: { m: 0, s: null, n: 0, x: 'Über 80 cm muss er zurück.' },
    Barsch: { m: 0, s: null, n: 0 },
    Zander: { m: 50, s: ['05-10', '06-20'], n: 3, x: 'Über 70 cm muss er zurück.' }
  },
  nie: 'Zander nur von 50 bis 70 cm behalten, höchstens 3 pro Tag. Hecht über 80 cm zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Lönern', qf: 'Regeln Lönern auf iFiske, 3. September 2024',
  heute: [[null, 'Höchstens 2 Köder', 'Beim Schleppen vom Boot, pro Person. Regeln Lönern']],
  teile: [
    ['Schleppen', 'Lönerns FVO, 3. September 2024', [
      'Schleppen vom Boot ist erlaubt, höchstens 2 Ruten mit je 1 Köder.',
      'Höchstens 1 Karte pro Person.']],
    ['Immer dabei', 'Lönerns FVO, 3. September 2024', [
      'Kinder unter 16 Jahren fischen nur vom Ufer aus ohne Karte.',
      'Bei einem Verstoss kostet es 1500 schwedische Kronen.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Lönern', 'Lönerns FVO auf iFiske, 3. September 2024, Schwedisch', 'https://www.ifiske.se/sv/rule/47']]
}, {
  id: 'rogsjon', name: 'Rogsjön', stand: '2. Januar 2027', ab: '2027-01-01', jahr: 2027,
  wo: 'Gelten für den Rogsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Rogsjön nur mit der besonderen Schleppkarte, höchstens 6 Ruten pro Boot.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 0, s: null, n: 1, x: 'Forelle und Seesaibling zusammen höchstens 1.' },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 },
    Seesaibling: { m: 0, s: null, n: 1, x: 'Forelle und Seesaibling zusammen höchstens 1.' }
  },
  nie: 'Höchstens 1 Edelfisch pro Tag, zum Beispiel Forelle oder Seesaibling.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Rogsjön', qf: 'Regeln Rogsjön auf iFiske, 1. Januar 2027',
  heute: [[null, 'Höchstens 6 Ruten pro Boot', 'Mit der Schleppkarte für Rällsjön und Rogsjön. Bjursås-Leksands FVO']],
  teile: [
    ['Schleppen', 'Bjursås-Leksands FVO, 1. Januar 2027', [
      'Es braucht die besondere Karte für Schleppen auf Rällsjön und Rogsjön. Es gibt sie nur auf iFiske.',
      'Höchstens 6 Ruten pro Boot, auch mit mehreren Karten.']],
    ['Immer dabei', 'Bjursås-Leksands FVO, 1. Januar 2027', [
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Rogsjön', 'Bjursås-Leksands FVO auf iFiske, 1. Januar 2027, Schwedisch', 'https://www.ifiske.se/sv/rule/1355']]
}, {
  id: 'busjon', name: 'Busjön', stand: '2. Januar 2027', ab: '2026-11-12', jahr: 2026,
  wo: 'Gelten für den Busjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Busjön ist Schleppen mit beliebig vielen Ruten erlaubt.',
  arten: {
    Hecht: { m: 0, s: null, n: 0, x: 'Über 80 cm besser zurück.' },
    Forelle: { m: 0, s: null, n: 3, x: 'Alle Edelfische zusammen höchstens 3.' },
    Barsch: { m: 0, s: null, n: 0, x: 'Über 40 cm besser zurück.' },
    Felchen: { m: 0, s: null, n: 0 },
    Seesaibling: { m: 0, s: null, n: 3, x: 'Alle Edelfische zusammen höchstens 3.' }
  },
  nie: 'Höchstens 3 Edelfische pro Tag. Hecht über 80 cm und Barsch über 40 cm besser zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Busjön', qf: 'Regeln Busjön auf iFiske, 12. November 2026',
  heute: [[null, 'Ruten ohne Höchstzahl', 'Gilt nur beim Schleppen, sonst 1 Rute pro Person. Regeln Busjön']],
  teile: [
    ['Schleppen', 'Västerdalälven-Busjön, 12. November 2026', [
      'Beim Schleppen gibt es keine Höchstzahl an Ruten.']],
    ['Immer dabei', 'Västerdalälven-Busjön, 12. November 2026', [
      'Kinder und Jugendliche bis 16 Jahre fischen gratis.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Busjön', 'Busjön auf iFiske, 12. November 2026, Schwedisch', 'https://www.ifiske.se/sv/rule/983']]
}, {
  id: 'raellsjon', name: 'Rällsjön', stand: '2. Januar 2027', ab: '2027-01-01', jahr: 2027,
  wo: 'Gelten für den Rällsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Auf dem Rällsjön nur mit der besonderen Schleppkarte, höchstens 6 Ruten pro Boot.',
  arten: {
    Hecht: { m: 0, s: null, n: 0 },
    Forelle: { m: 0, s: null, n: 1, x: 'Forelle und Seesaibling zusammen höchstens 1.' },
    Barsch: { m: 0, s: null, n: 0 },
    Felchen: { m: 0, s: null, n: 0 },
    Seesaibling: { m: 0, s: null, n: 1, x: 'Forelle und Seesaibling zusammen höchstens 1.' }
  },
  nie: 'Höchstens 1 Edelfisch pro Tag, zum Beispiel Forelle oder Seesaibling.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Rällsjön', qf: 'Regeln Rällsjön auf iFiske, 1. Januar 2027',
  heute: [[null, 'Höchstens 6 Ruten pro Boot', 'Mit der Schleppkarte für Rällsjön und Rogsjön. Bjursås-Leksands FVO']],
  teile: [
    ['Schleppen', 'Bjursås-Leksands FVO, 1. Januar 2027', [
      'Es braucht die besondere Karte für Schleppen auf Rällsjön und Rogsjön. Es gibt sie nur auf iFiske.',
      'Höchstens 6 Ruten pro Boot, auch mit mehreren Karten.']],
    ['Immer dabei', 'Bjursås-Leksands FVO, 1. Januar 2027', [
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Rällsjön', 'Bjursås-Leksands FVO auf iFiske, 1. Januar 2027, Schwedisch', 'https://www.ifiske.se/sv/rule/1355']]
}, {
  id: 'storsjonforsa', name: 'Storsjön und Långsjön', stand: '2. Januar 2027', ab: '2025-07-31', jahr: 2025,
  wo: 'Gelten für den Storsjön und Långsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Wer nicht in Gävleborg wohnt, muss alle Fische zurücksetzen. Das gilt auch für Touristen.',
  arten: {
    Zander: { m: 45, s: ['05-01', '05-31'], n: 1, x: 'Nur wer in Gävleborg wohnt, darf ihn behalten, und nur bis 70 cm.' },
    Hecht: { m: 45, s: null, n: 1, x: 'Nur wer in Gävleborg wohnt, darf ihn behalten, und nur bis 80 cm.' },
    Barsch: { m: 0, s: null, n: 0, x: 'Nur wer in Gävleborg wohnt, darf ihn behalten, und nur bis 35 cm.' }
  },
  nie: 'Besucher behalten keinen Fisch. Zander über 70 cm, Hecht über 80 cm und Barsch über 35 cm muss jeder zurücksetzen.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Storsjön und Långsjön', qf: 'Regeln Storsjön und Långsjön auf iFiske, 31. Juli 2025',
  heute: [[null, 'Alle Fische zurücksetzen', 'Gilt für alle, die nicht in Gävleborg wohnen. Regeln Forsa FVOF'],
    [['05-01', '05-31'], 'Zander im Mai geschont', 'Jeder Zander muss zurück. Regeln Forsa FVOF', '']],
  teile: [
    ['Schleppen', 'Forsa FVOF, 31. Juli 2025', [
      'Der Verein empfiehlt den Storsjön zum Schleppen auf Hecht und Zander.',
      'Eine Höchstzahl an Ruten steht nicht in den Regeln. Im Zweifel beim Verein fragen.']],
    ['Besondere Stellen', 'Forsa FVOF, 31. Juli 2025', [
      'Vor der Bucht Matnäsviken im Långsjön liegt eine grosse Untiefe.',
      'Zwischen Näsviken und der Brücke in Ölsund müssen Forelle und Äsche immer zurück.',
      'Unterhalb der Brücke in Ölsund gelten andere Regeln.']],
    ['Immer dabei', 'Forsa FVOF, 31. Juli 2025', [
      'Die Karte ist persönlich. Ein Ausweis gehört dazu.',
      'Netze, Legangeln und Hechtfallen sind verboten.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Storsjön und Långsjön', 'Forsa FVOF auf iFiske, 31. Juli 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1505']]
}, {
  id: 'storsjonforsa', name: 'Storsjön und Långsjön', stand: '2. Januar 2027', ab: '2025-07-31', jahr: 2025,
  wo: 'Gelten für den Storsjön und Långsjön in Schweden mit der Angelkarte von iFiske.',
  hin: 'Wer nicht in Gävleborg wohnt, muss alle Fische zurücksetzen. Das gilt auch für Touristen.',
  arten: {
    Zander: { m: 45, s: ['05-01', '05-31'], n: 1, x: 'Nur wer in Gävleborg wohnt, darf ihn behalten, und nur bis 70 cm.' },
    Hecht: { m: 45, s: null, n: 1, x: 'Nur wer in Gävleborg wohnt, darf ihn behalten, und nur bis 80 cm.' },
    Barsch: { m: 0, s: null, n: 0, x: 'Nur wer in Gävleborg wohnt, darf ihn behalten, und nur bis 35 cm.' }
  },
  nie: 'Besucher behalten keinen Fisch. Zander über 70 cm, Hecht über 80 cm und Barsch über 35 cm muss jeder zurücksetzen. Forelle und Äsche müssen immer zurück.',
  zeit: null, rolle: false, bach: null, qs: 'Regeln Storsjön und Långsjön', qf: 'Regeln Storsjön und Långsjön auf iFiske, 31. Juli 2025',
  heute: [[null, 'Alle Fische zurücksetzen', 'Gilt für alle, die nicht in Gävleborg wohnen. Regeln Forsa FVOF'],
    [['05-01', '05-31'], 'Zander im Mai geschont', 'Jeder Zander muss zurück. Regeln Forsa FVOF', '']],
  teile: [
    ['Schleppen', 'Forsa FVOF, 31. Juli 2025', [
      'Der Verein empfiehlt den Storsjön zum Schleppen auf Hecht und Zander.',
      'Eine Höchstzahl an Ruten steht nicht in den Regeln. Im Zweifel beim Verein fragen.']],
    ['Besondere Stellen', 'Forsa FVOF, 31. Juli 2025', [
      'Vor der Bucht Matnäsviken im Långsjön liegt eine grosse Untiefe.',
      'Unterhalb der Brücke in Ölsund gelten andere Regeln.',
      'Ein kleiner Bootshafen mit Rampe liegt am Nordende des Långsjön in Sörforsa.']],
    ['Immer dabei', 'Forsa FVOF, 31. Juli 2025', [
      'Die Karte ist persönlich. Ein Ausweis gehört dazu.',
      'Kinder und Jugendliche bis 15 Jahre fischen gratis.',
      'Netze, Legangeln und Hechtfallen sind verboten.',
      'Die Angelkarte gibt es auf ifiske.se.',
      'Die Regeln für Boote haben wir nicht geprüft.']]
  ],
  quellen: [
    ['Regeln Storsjön und Långsjön', 'Forsa FVOF auf iFiske, 31. Juli 2025, Schwedisch', 'https://www.ifiske.se/sv/rule/1505']]
}
];
