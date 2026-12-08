# Wirtschaft 11 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 7. Dezember 2026. Das Paket umfasst 35 Lektionen in 7 Etappen mit 35 Atomen und 70 Karten.

## Offizielle Grundlage

Zwei Fachlehrpläne der Ausbildungsrichtung Wirtschaft (W), am 7.12.2026 direkt abgerufen, keine Archivfassung; die SHA-256 beider Seiten stehen als `curriculum_sha256` in [coverage.json](../wirtschaft-fos-11/coverage.json). Sie beziehen sich auf die LF-normalisierten Snapshots in `tests/fixtures`.

- Betriebswirtschaftslehre: [Fachlehrplan BWL 11 (W), gültig ab Schuljahr 2026/27](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/betriebswirtschaftslehre), SHA-256 `810994a1…ee95ca29`, vier Lernbereiche, 23 Kompetenzerwartungen.
- Volkswirtschaftslehre: [Fachlehrplan VWL 11 (W), gültig ab Schuljahr 2017/18](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/volkswirtschaftslehre), SHA-256 `ce6f2d1b…4148154f1`, drei Lernbereiche, zwölf Kompetenzerwartungen.

**Zwei Plan-Generationen.** Für die Jahrgangsstufe 11 im laufenden Schuljahr 2026/27 gilt der neue BWL-Fachlehrplan. Der ältere [Fachlehrplan Betriebswirtschaftslehre/Rechnungswesen 11 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/bwl-rechnungswesen) (gültig ab 2017/18, fünf Lernbereiche mit Personal und Geschäftsbuchführung) gilt für die auslaufenden Kohorten und ist nicht Grundlage dieses Pakets. Der aktuelle BWL-Plan verlangt keine Buchungssätze, sondern die Analyse von Bilanz und GuV; die Rechenwerkstatt prüft deshalb Zahlenfelder, nicht Soll/Haben. Für die VWL ist auf LehrplanPLUS kein neuerer Fachlehrplan veröffentlicht; der Plan von 2017/18 ist für die Jahrgangsstufe 11 weiterhin gültig (VWL 12 und 13 tragen eigene, spätere Gültigkeiten). Die Querverweise der alten Seiten nennen bereits die neue Ausbildungsrichtungs-Liste (ABU, G, S, W, GH, IW).

| Fach | Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | ---: | ---: | ---: |
| BWL | 1 Unternehmen und Ziele | 12 | 4 | 4 |
| BWL | 2 Material beschaffen | 22 | 5 | 5 |
| BWL | 3 Bilanz und GuV analysieren | 22 | 7 | 7 |
| BWL | 4 Vollkostenrechnung | 28 | 7 | 7 |
| VWL | 1 Ökonomisches Denken | 10 | 4 | 4 |
| VWL | 2 Vollkommener Markt | 18 | 4 | 4 |
| VWL | 3 Unvollkommener Markt | 28 | 4 | 4 |

Die 35 Kompetenzerwartungen stehen wortgleich in `coverage.json`. Geprüft wurde das beim Bau mit einem Skript, das jede Zeile im Text der abgerufenen Seiten sucht (Ergebnis: „BWL: 23 rows, 0 not found", „VWL: 12 rows, 0 not found"). Das nicht umbrechende Trennzeichen U+2011 in „Gewinn‑ und Verlustrechnung" ist übernommen. `scripts/check-curriculum.mjs` wiederholt diese Prüfung im Paket und ist in `scripts/package-ci.json` als `check-curriculum` registriert.

## Was das Paket leistet und was im Unterricht bleibt

Alle 35 Zeilen tragen den Status `implemented`: Erklärung, Fallwerkstatt, Labor und Aufgaben decken die Erwartung ab. Die Nachweise benennen präzise, was nur im Kurs geschehen kann:

- **Eigene Recherche in aktuellen Quellen.** Die Erwartung BWL 1.3 (Unternehmensziele aus analogen oder digitalen Quellen) und VWL 2.1 (Nachfrageverhalten auch anhand aktueller Beispiele) werden mit eigens verfassten Quellenauszügen und Beispielwerten geübt; die eigene Recherche in aktuellen Geschäfts- und Nachhaltigkeitsberichten sowie amtlichen Statistiken bleibt im Unterricht. Die App verlinkt offizielle Quellen (ISB, Europäische Kommission, Statistisches Bundesamt, Gesetze) und gibt keine aktuellen Zahlen aus dem Gedächtnis.
- **Eigene Tabellenkalkulationssoftware.** BWL 4.7 (Angebotskalkulation) nennt ausdrücklich eine Tabellenkalkulationssoftware oder ein anderes digitales Hilfsmittel. Das Labor `kalkulation` ist das digitale Hilfsmittel des Pakets; die Arbeit mit der eigenen Tabellenkalkulation bleibt im Unterricht. Die Zeile bleibt `implemented`, weil der Werkzeugeinsatz Zusatz zu einer vollständig abgedeckten Kalkulationserwartung ist.
- **Diskussionen, Gruppenarbeit, Präsentationen** bleiben im Kurs; die eigene Begründung in der App ist eine lokale Schreibaufgabe ohne automatische fachliche Bewertung.

## Fachliche Entscheidungen

**Ein Paket, zwei Fächer, eine Ausbildungsrichtung.** Beide Fachlehrpläne gehören zur Ausbildungsrichtung Wirtschaft (W). Die App gliedert den Lernpfad in BWL (LB 1–4) und VWL (LB 1–3); jede Lektion nennt `subject` und `lb`. In der Zelle trägt jedes Atom eine `lehrplanplus-bayern`-Bindung mit `school_type: "fos"`, `grade: 11`, `track: "W"`, `subject: "bwl"` bzw. `"vwl"` und `topic_code: "lb<N>"`; `exam_relevant` ist `false`, weil die Jahrgangsstufe 11 nicht Gegenstand der Abschlussprüfung ist.

**Keine Buchungssätze.** Anders als das Realschule-BwR-Paket (`bwr-realschule-9`) enthält dieses Paket keine Soll/Haben-Werkstatt und keinen Kontenrahmen: Der aktuelle BWL-Plan analysiert Bilanz und GuV, statt zu verbuchen. Die Rechenwerkstatt prüft Zahlenfelder mit Cent-Genauigkeit; die zugrunde liegenden Modellfunktionen stehen in `src/wirtschaft.ts`.

**Geld und Rundung.** Geldbeträge werden in Cent gerechnet und kaufmännisch gerundet (halbe Cent away from zero); Kennzahlen, Elastizitäten, Preise und Mengen auf zwei, Elastizitätskoeffizienten auf drei Dezimalstellen. `fmt()` schreibt das echte Minuszeichen U+2212, nie den ASCII-Bindeckstrich. Aufgaben akzeptieren Dezimalkomma und Dezimalpunkt.

**Keine Lehrervideos.** Ein neues Paket liefert keine Videos aus; die Lektionen verlinken keine.

**Zahlenwerte.** Alle Zahlen in Laboren und Aufgaben sind frei gewählte Beispielwerte; die fiktive Isarwerk AG dient durchgehend als Lernbeispiel.

## Bestandsabgleich der alten Karten

Zu dieser Zelle gibt es keine Altkarten. Eine Prüfung des Repositorys `zam-os/zam` (HEAD `215ee0dc470436bc38286b52fad5e5f8630db8d4`, 6.12.2026) ergab: In `tests/fixtures/curriculum` (52 `de-by`-Dateien) und `tests/fixtures/legacy` (rund 172 weitere) liegt keine einzige `de-by`-Zelle der Fachoberschule; die einzige FOS-Zelle ist die Academy-Zelle `zam-academy:physik-fos-11`. Auch für FOS 11 Rechtslehre und Wirtschaft Aktuell existieren keine `de-by`-Zellen. Die Realschule-BwR-Zellen (Klassen 7–10) und die Gymnasium-Wirtschaft-und-Recht-Zellen binden eine andere Schulart und werden nicht übernommen. Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`. Ob eine Nachbarzelle später zugeordnet werden soll, ist eine Frage für Thomas und steht in der Beschreibung des Pull Requests.

## Nachweise

Im Paket, am 7.12.2026:

```bash
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

Ergebnis: keine Typfehler; 3 Testdateien mit 66 Tests grün (darunter 23 Aufgabenfamilien × 2 Stufen × 80 Seeds = 3680 generierte Aufgaben, die die Rundung akzeptieren und eine Ein-Cent-Abweichung ablehnen); `dist/index.html` gebaut; `release/ZAM-Academy-Wirtschaft-11-FOS-offline.zip` erzeugt; `verify-release` meldet „Verified self-contained HTML and ZAM-Academy-Wirtschaft-11-FOS-offline.zip."; `check-curriculum` meldet „BWL: 23 rows, 0 not found in the snapshot", „VWL: 12 rows, 0 not found in the snapshot" und „35 verbatim competence rows in total; both snapshot SHA-256 hashes match coverage.json."

Am Repository-Stamm mit zam-core 0.54.0 in einem Ordner außerhalb des Repositorys:

```bash
node --test scripts/*.test.mjs
ZAM_CORE=<file URL> node scripts/validate-cells.mjs wirtschaft-fos-11
ZAM_CORE=<file URL> node wirtschaft-fos-11/scripts/validate-cell.mjs
node scripts/package-version.mjs check origin/main
node scripts/build-catalog.mjs <Pfad außerhalb des Repositorys>
```

Ergebnis: 86 Tests grün; `validate-cells` meldet „ok wirtschaft-fos-11/cell.json zam-academy:wirtschaft-fos-11 2026.12.0 (70 items)" und „ok … curated distractors pass zam-core's choice checks"; das Paketskript meldet „ok: 35 atoms / 70 cards installed and verified idempotently."; `package-version` meldet „Every changed package raised its version."; der Katalog enthält 189 Zellen.

**Gebaute App.** Die `dist/index.html` wurde in Chrome geöffnet. Ein Skript hat alle 35 Lektionen auf beiden Stufen über das gerenderte DOM geprüft (Titel, Aufgabenstellung der Stufe, Schnellcheck, Fallwerkstatt, Labor und Rechenwerkstatt wo vorhanden, kein `NaN` und kein `undefined`) und meldet „70 Seiten geprüft, 0 Beanstandungen". Alle 13 Labore wurden einzeln über ihr Readout geprüft (ABC-Klassen, Bezugskalkulation, Andler-Optimum 316,23, Nutzwert 7,05/7,55, Bilanzsumme, GuV-Staffel 400.000/210.000/150.000, BAB-Sätze 20/50 Prozent, Maschinenstundensatz, Kalkulation 240/210/470/550,50/748,98, Nachfrage, Marktgleichgewicht 20 Euro/60 Stück mit Renten 900/450, Polypol-Preisspielraum, Preisgrenze mit Mangel). Bildschirmfotos von Lernpfad, BWL- und VWL-Lektionen mit Labor im hellen und dunklen Schema bestätigen die Darstellung; die Konsole blieb ohne Warnungen und Fehler. Ein erster Durchlauf hatte neun Labore ohne Readout gefunden (Schrittweiten-Basis der Zahlenfelder passte nicht zum Startwert, `reportValidity()` schlug fehl); die Felder nutzen jetzt `step="any"`, danach rendern alle 13 Labore.

## Korrekturen aus dem Review

Ein Review hat das Paket geprüft; vier Befunde sind behoben:

- **[P1] Bezugskalkulation Niveau 2.** Der Vergleich zweier Lieferanten nannte die Konditionen von Lieferant B nicht im Aufgabentext. Die generierten Rabatt-, Skonto- und Bezugskostenwerte von B stehen jetzt vollständig in der Aufgabenstellung; ein Test prüft über 80 Seeds, dass die Daten von B im gerenderten Text erscheinen.
- **[P1] Renten aus ungerundetem Gleichgewicht.** `renten()` rechnete mit den bereits auf zwei Dezimalstellen gerundeten Werten von `marktgleichgewicht()` und verfälschte damit das Endergebnis. Die Renten werden jetzt aus dem ungerundeten Gleichgewicht berechnet und nur das Endergebnis gerundet; ein Regressionstest mit nicht ganzzahligem Gleichgewicht (a=120, b=1, c=10, d=2 → 2938,89 / 1469,44) sichert das ab.
- **[P1] Freie Lerntexte: Warnung und Löschweg.** Neben den Begründungs- und Praxisnotiz-Feldern steht jetzt ein aufklappbarer Hinweis „Gemeinsam genutztes Konto?" mit dem Wortlaut aus `AGENTS.md`, dazu ein Hinweis für Eltern und Lehrkräfte und die Schaltfläche „Fortschritt zurücksetzen", die den Speicher-Schlüssel samt Entwürfen und Notizen löscht.
- **[P2] Bilanz-Gliederung nach § 266 HGB.** Die Lektion formulierte fälschlich, das Anlagevermögen selbst sei „zunehmend nach Liquidität" gegliedert. Korrigiert: Die Aktivseite ist grob nach zunehmender Liquidität (Anlage- vor Umlaufvermögen), die Passivseite nach zunehmender Fristigkeit gegliedert.

## Offen

- **Lehrkraftprüfung.** Das Paket steht auf Version 0.0: Inhalt, Rechnungen und Karten sind maschinell geprüft, aber noch nicht von einer Lehrkraft der Jahrgangsstufe durchgesehen. Erst Thomas hebt die Version auf 1.0.
- **Werkzeugeinsatz und Recherche im Unterricht.** Die eigene Tabellenkalkulationssoftware (BWL 4.7) und die Recherche in aktuellen Originalquellen (BWL 1.3, VWL 2.1) bleiben im Unterricht; die App verlinkt offizielle Quellen.
- **Berufsoberschule.** Für die BOS gibt es keinen Fachlehrplan, aus dem dieses Paket Lernbereiche übernimmt; ein BOS-Paket ist nicht Teil dieser Arbeit.
- **Zuordnung einer Nachbarzelle.** Siehe Bestandsabgleich: Es gibt keine Altkarten, die ersetzt werden müssten; ob eine bestehende Zelle später mit dieser verknüpft werden soll, entscheidet Thomas.
