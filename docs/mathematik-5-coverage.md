# Mathematik 5 Realschule: Lehrplan, Umfang und Nachweise

Stand: 26. Dezember 2026 (Version 0.4). Das Paket umfasst 52 Lektionen in 6 Etappen mit 52 Atomen und 156 Karten.

## Offizielle Grundlage

Der aktuelle [Fachlehrplan M5](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/mathematik) wurde am 06.11.2026 direkt abgerufen, keine Archivfassung. Er gilt für alle Schülerinnen und Schüler; Wahlpflichtfächergruppen beginnen erst in Jahrgangsstufe 7. [source.json](../mathematik-realschule-5/src/curriculum/source.json) speichert Stunden, alle Kompetenzerwartungen wortgleich und die HTML-Prüfsumme. [coverage.json](../mathematik-realschule-5/coverage.json) ordnet jede der 38 Erwartungen mit konkreter Evidenz zu.

Am 26.12.2026 wurde die Seite erneut direkt abgerufen (SHA-256 `d16266979b81a565089f80ab3c0647c222a1cb3e95b2532e96c995d92a33b7a6`). Die Prüfsumme der ganzen Seite ist eine andere als im November; alle 38 Erwartungen stehen weiter wortgleich darin (Skriptvergleich ohne Leerraum: 38 Zeilen, 0 nicht gefunden).

| Inhalt | LB | Stunden | Erwartungen | Lektionen |
| --- | --- | --- | --- | --- |
| Natürliche Zahlen (1.1 bis 1.4) | 1 | 50 | 12 | 18 |
| Ganze Zahlen | 2 | 20 | 5 | 6 |
| Geometrische Grundvorstellungen und Grundbegriffe | 3 | 30 | 6 | 12 |
| Größen | 4 | 20 | 6 | 7 |
| Umfang und Flächeninhalt ebener Figuren | 5 | 15 | 6 | 6 |
| Auswertung von Daten | 6 | 5 | 3 | 3 |

Die Vertragstests prüfen die wortgleichen 38 Erwartungen, mindestens eine Lektion je Zeile, dass jede Lektion in mindestens einer Zeile vorkommt und dass sie zum Lernbereich der Zeile gehört. Die in der Evidenz genannten Labore und Generatoren müssen in den Lektionen existieren.

## Fachliche Entscheidungen

**Nachbarjahrgänge.** [M3/4](https://www.lehrplanplus.bayern.de/fachlehrplan/grundschule/4/mathematik) und [M6](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/mathematik) wurden am selben Tag gelesen. Aus M3/4 kommen der Zahlenraum bis zur Million, die schriftlichen Verfahren (dort Divisoren bis 10, hier auch größer), Größen und einfache Kombinatorik. Das Paket `mathematik-grundschule-4` deckt diese Vorstufe ab. Aus M6 wird nichts vorgezogen: Rechnen mit Brüchen und Dezimalzahlen, Flächenformeln für Dreieck, Parallelogramm, Trapez und Drachenviereck, Oberfläche, Volumen, Terme und Gleichungen mit Variablen, Prozente und der Begriff „direkt proportional“ bleiben dort.

**Grenzfälle.** Kommaschreibweise und die Alltagsbrüche ½, ¼ und ¾ kommen nur als Schreibweisen für Größen vor. Der Dreisatz arbeitet ohne Proportionalitätsbegriffe. Flächen von Vielecken entstehen nur aus Rechtecken. Formeln wie U = 2 · (a + b) sind vom Lehrplan verlangt; das Rückwärtsrechnen geschieht über die Umkehrung, nicht über Äquivalenzumformungen.

**Natürliche Zahlen.** ℕ beginnt bei 1, mit der Null heißt die Menge ℕ₀. Exponent 0 kommt nicht vor, er gehört zu M7. Der Exponent 1 ist möglich und wird benannt.

**Mehrere Namen.** Der Paketstandard verlangt keine eigene Festlegung, darum gelten die umfassenden Definitionen: Gleichschenklig heißt mindestens zwei gleiche Seiten, Trapez mindestens ein Paar paralleler Seiten. Ein gleichseitiges Dreieck ist also auch gleichschenklig, ein Parallelogramm auch ein Trapez. Damit das keine richtige Antwort falsch macht, fragen die Aufgaben nach dem genauesten Namen, und die Karten nennen als falsche Antworten nur Namen, die wirklich nicht passen.

**Geometrie.** Das Labor `cube-net` berechnet Gegenflächen über ein simuliertes Abrollen und erkennt so auch, welche Muster keinen Würfel ergeben; die Regeln im Text (kein 2-mal-2-Block, keine Reihe aus fünf) schließen Muster aus, sie beweisen aber nicht, dass ein Muster passt. Die Formelzeile der Lektion nennt deshalb auch die Anzahl von 11 Würfelnetzen.

**Praktische Grenzen.** Zeichnen mit Lineal und Zirkel, Messen mit dem Geodreieck, Falten und Spannen am Geobrett kann die App nicht ersetzen. Die Labore stellen die Figuren digital her, und die Lektionen beschreiben das Vorgehen auf Papier. Tests können nicht prüfen, ob jemand sauber zeichnet.

**Offene Punkte.** Eine Lehrkraft hat die Inhalte noch nicht geprüft. Lehrervideos fehlen und folgen als eigener Schritt.

## Form der Lektionen seit Version 0.1

Version 0.1 (26.12.2026, Rang 16 der [Aufwertung für Klasse 5](plans/2026-12-24-grade-5-upgrade-concept.md)) ändert, wie die Lektionen ablaufen, nicht, was sie lehren:

- Jede Lektion läuft in fünf Schritten (Entdecken, Verstehen, Werkstatt, Üben, Zeigen) um ein Bild, das reagiert. Die Startseite ist eine Stadt im Bau, jede fertige Lektion wird ein Bauwerk.
- Das Wichtigste steht in drei oder vier kurzen Stücken und im unveränderten Merksatz. Der volle Text aus Version 0.0 bleibt unter „Alles noch einmal lesen“. Alle 156 Karten wurden gegen die kurzen Stücke und den Merksatz ihrer Lektion gelesen: Die gefragte Regel oder Rechenart steht dort.
- Die 38 Erwartungen wurden gegen die neuen Lektionen gelesen. Zwei Dinge standen nur im vollen Text und stehen jetzt auch vorn: Rechenwege vergleichen (1.9) sowie Falten und Geobrett bei Dreiecken und Vierecken (3.4, 3.5).
- Die 52 Labore behalten Regler, Ziele und Zeugen, ihre Zeichnungen sind neu. In vier Laboren heißen Beschriftungen anders („Von“ statt „Von Einheit Nummer“, „Block aus 2 mal 3“ statt „Zwei Dreierreihen“). 16 Zieltexte sind kürzer.
- Eine Erklärung ist berichtigt: Beim Schrägbild gibt die Kästchendiagonale nur die Richtung 45° vor, nicht die Länge.
- Aufgabengeneratoren aller Lernbereiche wurden gelesen und wo nötig berichtigt, zum Beispiel Begründungen, die zur Aussage passen, Jahreszahlen ohne Tausenderpunkt und Tipps, die zum Fall passen. Beim Dreisatz gibt es nun auch einen Fall, in dem er nicht passt.
- Eine Lektion ist jetzt mit der Werkstatt und den Aufgaben fertig; vorher brauchte sie Schnellcheck, Labor und beide Level. Lernstände aus Version 0.0 zählen weiter.
- `cell.json`, `replaces-de-by.json`, Lektions-IDs und Links sind unverändert.

## Bonusaufgaben statt Level 2 (Version 0.3, 26.12.2026)

- Thomas hat am 26.12.2026 entschieden, dass ein Level reicht, und nach der Probe in Mathematik 5 Gymnasium dieses Paket als nächstes genannt. Auf den Schnellcheck und die drei Aufgaben mit Tipp folgen in derselben Reihe zwei schwerere Bonusaufgaben ohne Tipp. Eine Lektion ist ohne den Bonus fertig.
- Die schweren Fassungen aller 106 Generatoren wurden gelesen. 50 sind neu geschrieben, weil sie nicht klar schwerer waren als die Pflichtaufgabe oder sich zwischen zwei Knöpfen raten ließen; sie fragen jetzt nach etwas Neuem, zum Beispiel nach der höchsten Zahl vor dem Runden (1.4), nach der fehlenden Zahl in einer Division (2.5) oder nach der Aufstehzeit (4.3). Die Aufgaben mit Tipp sind dieselben wie vorher.
- `tests/bonus.test.ts` rechnet die neuen Aufgaben ein zweites Mal aus ihrem Wortlaut nach. Bei den Vierecken (3.5) misst der Test die Aussagen an acht gezeichneten Figuren. Bei den Dreiecken (3.4) vergleicht er mit einer von Hand geschriebenen Liste aus zehn Aussagen; sie wurden gelesen.
- Die Lektionen 1.6 und 4.5 haben drei Aufgabenarten. Ihre erste Bonusaufgabe wechselt zwischen zweien davon, die zweite zeigt immer die dritte. Ein Test prüft, dass jede Art als Aufgabe und als Bonus vorkommt.
- In derselben Reihe kommt keine Frage zweimal vor.
- Die Generatoren behalten ihre Namen, darum stimmen die Nachweise in `coverage.json` weiter. Karten und Zuordnung sind unverändert.
- Lernstände mit zwei Levels zählen weiter: Wer nur Level 2 gelöst hatte, behält die fertige Lektion und beide Sterne. Einzelne gelöste Aufgaben aus Level 2 zählen als Bonus; eine neue Bonusaufgabe macht ein halbes Level 2 nicht fertig. Seit Version 0.4 zeigt die Reihe keine offenen Aufgaben mehr, wenn das alte Level 2 ganz gelöst war.
- Version 0.4 geht alle Bonusaufgaben noch einmal durch. 23 sind geändert, die meisten, weil sie dasselbe fragten wie die Aufgabe mit Tipp, nur mit einem Rechenschritt mehr, oder sich zwischen zwei Knöpfen raten ließen. Neu sind zum Beispiel zwei Zahlen aus Produkt und Summe (2.5) oder der Weg auf einer zweiten Karte (4.5). `tests/bonus.test.ts` rechnet auch sie aus ihrem Wortlaut nach und lässt keine Bonusaufgabe mehr zu, die nur aus Feldern mit je zwei Knöpfen besteht. Die Aufgaben mit Tipp sind dieselben wie vorher.
- Seit Version 0.5 rechnet `tests/bonus.test.ts` jede Bonusaufgabe des Pakets ein zweites Mal aus ihrem Wortlaut nach (106 Aufgabenarten, je 300 Aufgaben) und schlägt fehl, wenn eine Aufgabenart keine Nachrechnung hat. Bei den 38 neu nachgerechneten war kein Ergebnis falsch, aber eine Frage nicht eindeutig: Beim Netz (3.10) sagt der Text jetzt, wo Deckel und Boden liegen, und fragt nicht mehr nach dem kleinsten Blatt. Sechs Aufgaben fragten zwei Dinge, ihr Rechenweg erklärte nur eins (1.6, 1.10, 1.12, 3.1, 4.6, 6.2); er nennt jetzt beide. Ein Test prüft für alle Aufgaben, dass der Rechenweg jede Antwort nennt, ein zweiter, dass keine Aufgabe nach etwas fragt, für das sie kein Feld hat.

## Alte Karten und Historien

Zwei bytegleich gesicherte Zellen aus ZAM `f57e6740854a2f91f985b59b9e101b388186d3bc` enthalten 16 alte Items. [replaces-de-by.json](../mathematik-realschule-5/replaces-de-by.json) dokumentiert jedes Item mit Grund. Thomas hat die Zuordnung am 8. November 2026 freigegeben (`status: approved`). Ab `2026.11.2` trägt jeder A-Nachfolger ein `replaces` auf seine alte Karte; `retired_items` gibt es nicht.

| Kategorie | Anzahl | Bedeutung dieses Entwurfs |
| --- | --- | --- |
| A | 8 | gleicher Einzelabruf als vorgeschlagener Nachfolger |
| B | 0 | keine alte Mehrfachfrage bleibt auf einem eigenen Nachfolger erhalten |
| C | 8 | mehrteilige Karten bleiben als `keep-active` vorgeschlagen |

Die A-Vorschläge betreffen Strecke, stumpfer Winkel, 1 m = 1.000 mm, Umrechnungszahl 100 bei Flächen, Abrunden, Kommutativgesetz, Basis und Exponent sowie die Reihenfolge der Rechenarten. Die Karte zum Abrunden fragt nun genauer nach der Ziffer rechts neben der Rundungsstelle; die alte Karte sprach von der Ziffer an der Rundungsstelle, meinte aber dieselbe Regel.

`validate-migration.mjs` verwendet nur Wegwerfdatenbanken. Die Zelle `2026.11.2` verschiebt die acht freigegebenen Historien mit allen FSRS-Feldern und 32 Reviewereignissen unverändert, lässt die acht C-Karten aktiv und bricht ab, wenn eine lernende Person Karten auf altem und neuem Eintrag zugleich hält.

**Geschlossen am 8. November 2026:** Die Freigabe kam vor dem Bündeln in ZAM; `npm run academy:sync` übernimmt `2026.11.2` mit `replaces`.

## Verifikation

Im Paket und am Stamm laufen die Befehle der Definition of Done aus [AGENTS.md](../AGENTS.md). Die Ergebnisse stehen in der Pull-Request-Beschreibung.

Die Labortests verwenden die Reglergitter der Mathematik-Referenz, alle 156 Zielzeugen (drei je Lektion) und Zeigerpositionen. Je Lektion und Stufe werden 80 erzeugte Aufgaben mit Dezimalkomma und Dezimalpunkt geprüft, insgesamt 8.320 Aufgaben. Unabhängige Gegenproben gibt es für römische Zahlen, Dualzahlen, Runden, schriftliche Verfahren, Teilbarkeitsregeln gegen die Division, Primfaktoren, ggT und kgV, Dreiecke, Vierecke, Körper über den eulerschen Polyedersatz, Würfelnetze und Einheiten. Eigene Tests prüfen plausible Werte, zum Beispiel mögliche Dreiecke und einen größten Dreieckswinkel von mindestens 60°. Regressionstests halten die Befunde aus dem Review von PR 91 fest: exakte Antworten auch bei sehr großen Zahlen, ein Punkt in Ganzzahlfeldern nur als Tausenderpunkt („16.000“ ist nie 16), Hinweise nur beim genau getippten Fehler, plausible Werte, Rechenweg bei Zeitspannen, ganze Zentimeter beim Zeichnen im Maßstab, Einzahl und Mehrzahl in allen Aufgabentexten, und keine Generatoren mit immer gleicher Antwort.

Browserprüfung von Version 0.0 über die lokale Vorschau: Jede der 52 Lektionen wurde in Hell und Dunkel auf beiden Stufen geöffnet, also 208 Ansichten, und auf Labor, Aufgabentext und Ausgaben wie `NaN` oder `undefined` geprüft; es gab keine Konsolenfehler. Alle Laborzeichnungen wurden als Übersicht angesehen, hell im Start- und in einem Zielzustand, dunkel in einem Zielzustand. Ein Griff wurde mit echtem Ziehen bewegt, eine Lektion vollständig abgeschlossen, Lernpfad und Formelsammlung geöffnet. Bei 375 Pixel Breite scrollt weder eine Lektion noch der Lernpfad noch die Formelsammlung waagrecht. Das Durchlesen einer Beispielaufgabe je Generator und Stufe hat Fehler aufgedeckt, die die Tests nicht fanden, etwa ein Dreieck mit größtem Winkel 30° und einen 40-€-Schein. Diese Fälle sind korrigiert und nun getestet.

Seit Version 0.1 öffnet `npm run test:browser` die gebaute Einzeldatei in Chrome, geht jeden Schritt jeder Lektion hell und dunkel bei 1280 und 320 Pixel durch und misst Wortzahl, Schriftgröße, Kontrast, Überlauf und abgeschnittene Bildtexte. Die Ergebnisse stehen in der Pull-Request-Beschreibung.
