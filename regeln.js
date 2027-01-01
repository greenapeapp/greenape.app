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
}];
