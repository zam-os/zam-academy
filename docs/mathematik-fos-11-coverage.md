# Mathematik 11 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 6. Dezember 2026. Das Paket umfasst 52 Lektionen in 8 Etappen mit 52 Atomen und 156 Karten.

## Offizielle Grundlage

Zwei Fachlehrpläne, am 6.12.2026 direkt abgerufen, keine Archivfassung; die SHA-256 beider Seiten stehen als `curriculum_sha256` in [coverage.json](../mathematik-fos-11/coverage.json). Sie beziehen sich auf die LF-normalisierten Snapshots in `tests/fixtures`.

- Technik: [Fachlehrplan Mathematik 11 (T), gültig ab Schuljahr 2026/27](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/mathematik/t_gueltig_ab_26_27), SHA-256 `7b4f2287…f7c1fee1`
- Nichttechnische Ausbildungsrichtungen: [Fachlehrplan Mathematik 11 (ABU, G, S, W, GH, IW), gültig ab Schuljahr 2026/27](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/mathematik/abu-g-s-w-gh-iw_gueltig_ab_26_27), SHA-256 `8e643973…38314b9`

| Ausbildungsrichtung | Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | --- | --- | --- |
| T | 1 Ganzrationale Funktionen: lineare und quadratische Funktionen | 14 | 9 | 8 |
| T | 2 Ganzrationale Funktionen allgemein | 14 | 12 | 9 |
| T | 3 Grundlagen der Differenzialrechnung bei ganzrationalen Funktionen | 24 | 7 | 9 |
| T | 4 Vektoren im zwei- und dreidimensionalen Anschauungsraum und lineare Gleichungssysteme | 20 | 10 | 8 |
| T | 5 Produkte von Vektoren | 12 | 6 | 5 |
| NT | 1 Ganzrationale Funktionen: lineare und quadratische Funktionen | 16 | 9 | 8 |
| NT | 2 Ganzrationale Funktionen allgemein | 16 | 11 | 8 |
| NT | 3 Grundlagen der Differenzialrechnung bei ganzrationalen Funktionen | 24 | 6 | 8 |
| NT | 4 Grundlagen der Wahrscheinlichkeitsrechnung | 10 | 8 | 6 |
| NT | 5 Bedingte Wahrscheinlichkeit und stochastische Unabhängigkeit | 12 | 4 | 4 |
| NT | 6 Kombinatorik | 6 | 2 | 3 |

Die 84 Kompetenzerwartungen (44 für T, 40 für die nichttechnischen Ausbildungsrichtungen) stehen wortgleich in `coverage.json`. Geprüft wurde das beim Bau mit einem Skript, das jede Zeile im Text der abgerufenen Seiten sucht (Ergebnis: „T: 44 rows, 0 not found", „NT: 40 rows, 0 not found"). `scripts/check-curriculum.mjs` wiederholt diese Prüfung im Paket und ist in `scripts/package-ci.json` als `check-curriculum` registriert.

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (79 Zeilen): Erklärung, Labor und Aufgaben decken die Erwartung ab.
- `supported` (5 Zeilen): in beiden Plänen 1.9, in der Technik 2.12 und in den nichttechnischen Plänen 2.11, deren Gegenstand allein der sachgerechte Einsatz digitaler Werkzeuge ist, und im nichttechnischen Plan 4.4, die das eigene Durchführen des Zufallsexperiments und die Auswertung mit einem Tabellenkalkulationsprogramm verlangt. Die Labore sind die digitalen Werkzeuge des Pakets; das eigene Experiment, die Tabellenkalkulation und die Bewertung der Ausgaben einer Mathematiksoftware oder eines KI-Tools gehören in den Unterricht.

Wo der Werkzeugeinsatz nur ein Zusatz zu einer vollständig abgedeckten mathematischen Erwartung ist (3.5 in beiden Plänen, 4.9 der Technik), bleibt die Zeile `implemented`; der Nachweis nennt den Teil, der in der Klasse bleibt.

## Fachliche Entscheidungen

**Zwei Fachlehrpläne, zwei Pfade.** Die Lernbereiche 1 bis 3 sind in beiden Plänen gleich formuliert und werden von 24 gemeinsamen Lektionen abgedeckt. Technik lernt zusätzlich Vektoren und lineare Gleichungssysteme (LB 4) sowie Produkte von Vektoren (LB 5), die nichttechnischen Ausbildungsrichtungen Wahrscheinlichkeitsrechnung (LB 4), bedingte Wahrscheinlichkeit und stochastische Unabhängigkeit (LB 5) und Kombinatorik (LB 6). Jede der 52 Lektionen nennt ihre Ausbildungsrichtungen: Technik hat 39 Lektionen, die nichttechnischen Ausbildungsrichtungen 37.

**Parameter nur in Technik.** Die Erwartungen 2.8 und 3.7 über Funktionen mit linearem Parameter stehen nur im Technik-Fachlehrplan. Deshalb sind `g9-parameter` und `d9-parameter` Lektionen der Technik.

**Wortlaut der Seiten.** Die Fachlehrpläne zeigen Formeln als Bild; in `coverage.json` steht an ihrer Stelle der Alternativtext der Seite. Im Technik-Fachlehrplan bricht die Erwartung 3.5 auf der Seite mitten im Satz ab („… und setzen auch digitale Werkzeuge"); der nichttechnische Plan hat sie vollständig. Die Lektionen decken die vollständige Fassung ab.

**Ausbildungsrichtungen.** Die App unterscheidet T und NT (Auswahl im Lernpfad, Voreinstellung „alle Lektionen"). In der Zelle trägt jedes Atom je Ausbildungsrichtung eine `lehrplanplus-bayern`-Bindung mit `school_type: "fos"`, `grade: 11`, `track` und `topic_code: "lb<N>"`; `exam_relevant` ist `false`, weil die Jahrgangsstufe 11 nicht Gegenstand der Abschlussprüfung ist.

**Keine Lehrervideos.** Ein neues Paket liefert keine Videos aus; die Lektionen verlinken keine.

**Zahlenwerte.** Alle Zahlen in Laboren und Aufgaben sind frei gewählte Beispielwerte.

## Bestandsabgleich der alten Karten

Zu dieser Zelle gibt es keine Altkarten: In den 209 `de-by`-Schnappschussdateien dieses Repositorys (`*/tests/fixtures/de-by-*.json`) liegt keine Zelle der Fachoberschule oder der Berufsoberschule (131 Dateien nennen ein Gymnasium, 74 eine Realschule, keine einzige eine Fachoberschule). Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`. Ob eine Nachbarzelle später zugeordnet werden soll, ist eine Frage für Thomas und steht in der Beschreibung des Pull Requests.

## Korrekturen aus den Reviews zu PR #296

Zwei Reviews haben das Paket am 6.12.2026 geprüft. Alle Befunde sind behoben; die ULIDs der Karten blieben unverändert.

**Fachlich.**

- **Krümmung.** Im ganzen Paket gilt f″ > 0 ⇔ linksgekrümmt und f″ < 0 ⇔ rechtsgekrümmt: Lektion, Labor, Generatoren und die Karten `mfos11-kruemmung-vorzeichen` und `mfos11-kruemmung-querschnitt`. Das Beispiel „Wendepunkt ohne Vorzeichenwechsel“ steht jetzt auf f(x) = x⁴; der Labor-Startwert ist so gelegt, dass kein Auftrag schon beim Start erfüllt ist.
- **Aufgaben.** `v7-lgs/loesungsfall` L1 erzwingt eine Determinante ≠ 0, `p2-orthogonal-parameter` rechnet `f.p + 2 · f.r`, `w2-ereignisse` nennt 9 = Ā ∩ B̄ und Ā = 12, `w6-vierfeldertafel` ist auf B̄ umgestellt, `p1-skalarprodukt` L2 hängt vom Vorzeichen ab, `p4-flaechen` L2 und `d4-ableitungsregeln/faktorregel` L2 interpolieren die gegebenen Werte, `d5-tangente` nennt die Stelle in Frage und `given`, `g2-nullstellen/nullstellen-finden` L2 unterscheidet Vielfachheit und Berührung, `g7-ungleichungen/vorzeichen-deuten` L2 nimmt nur nichtnegative Ränder und ein Intervall, `f2-linear/gerade` L2.
- **Hinweise und Wortlaut.** `b3-unabhaengigkeit` (Slip-Hinweis), `b4-fehlinterpretationen` (Hinweis und Einheit), `definitionsmenge` L1 (Klammer, Backslash, Feldlabel), Tippfehler „schmaler“.
- **Navigation.** „Weiter“ und „Zurück“ sowie die Lektionsauswahl bleiben in der gewählten Ausbildungsrichtung. Ein Karten-Link auf eine Lektion der anderen Richtung öffnet sie weiterhin; die Pfeile überspringen sie dann.

**Darstellung.**

- **Doppelte Klammern.** Sieben Generatoren der Etappen 1 und 2 schrieben einen Faktor in doppelten Klammern. `shifted()` nimmt jetzt eine Variable (für `m(t)`), eine neue `factorAt`-Hilfe setzt den Faktor.
- **HTML-Entities.** Entities standen in Feldern, die `main.ts` escapt oder mit `textContent` schreibt, und im Labor-SVG; sie sind durch echte Zeichen ersetzt. Das Readout „Stufenform“ in `v7-lgs` verwendet ein echtes geschütztes Leerzeichen.
- **Rohe Zeichen.** Rohe `<` in `prompt`, `given`, `steps` und `formulaHint` sind zu Entities geworden.

**Nachweise der Korrekturen.** `tests/contract.ts` und `tests/stage-harness.ts` prüfen generisch: keine HTML-Entity in escapten Feldern und in Readout-Werten, kein Faktor in doppelten Klammern, kein doppelt escaptes Entity im Labor-SVG, kein rohes `<` in HTML-Feldern. Jeder geänderte Generator hat zusätzlich einen gezielten Regressionstest. Die neue Readout-Prüfung wurde gegen den alten Stand probiert und meldet ihn (`tests/stage-4.test.ts`: 1 Test rot, 25 grün).

## Nachweise

Im Paket, am 6.12.2026:

```bash
npx tsc --noEmit && npm test && npm run build && npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

Ergebnis: keine Typfehler; 10 Testdateien mit 376 Tests grün; `dist/index.html` mit 657,29 kB gebaut; `release/ZAM-Academy-Mathematik-11-FOS-offline.zip` erzeugt; `verify-release` meldet „Verified self-contained HTML and ZAM-Academy-Mathematik-11-FOS-offline.zip."; `check-curriculum` meldet „T: 44 rows, 0 not found in the snapshot", „NT: 40 rows, 0 not found in the snapshot" und „84 verbatim competence rows in total; both snapshot SHA-256 hashes match coverage.json."

Am Repository-Stamm mit zam-core 0.54.0 in einem Ordner außerhalb des Repositorys:

```bash
node --test scripts/*.test.mjs
ZAM_CORE=<file URL> node scripts/validate-cells.mjs mathematik-fos-11
node mathematik-fos-11/scripts/validate-cell.mjs
node scripts/run-package-checks.mjs app mathematik-fos-11
node scripts/run-package-checks.mjs cells '["mathematik-fos-11"]'
node scripts/build-catalog.mjs <Pfad außerhalb des Repositorys>
node scripts/package-version.mjs check <Merge-Base>
node scripts/changed-apps.mjs <Merge-Base> --plan
```

Ergebnis: 85 Tests grün; `validate-cells` meldet „ok mathematik-fos-11/cell.json zam-academy:mathematik-fos-11 2026.12.0 (156 items)" und „ok mathematik-fos-11/cell.json curated distractors pass zam-core's choice checks"; das Paketskript meldet „ok: 52 atoms / 156 cards installed and verified idempotently."; beide `run-package-checks`-Aufrufe enden mit Exit-Code 0; der Katalog enthält 181 Zellen; `package-version` meldet „Every changed package raised its version."; `changed-apps` meldet `{"apps":["mathematik-fos-11"],"cells":["mathematik-fos-11"],"itMigration":false}`.

**Karten.** Zwei Korrekturläufe haben die Distraktoren direkt in `cell.json` an die Regeln des veröffentlichten ZAM-Kerns angepasst (51 Karten mit 66 Feldern, danach 8 Karten mit 10 Feldern). Geändert wurden nur `choice_distractors` und in einer Karte `concept`; IDs, Slugs, Fragen, `fast_check` und `sample_solution` blieben unverändert, die ULIDs also stabil. Eine unabhängige fachliche Durchsicht der 51 geänderten Karten ergab 10 Befunde (unter anderem verräterische Klammerzusätze, ein Zahlwiderspruch und eine falsche Tatsachenbehauptung); alle 10 sind behoben, danach lief die Validierung erneut. Aus den Reviews zu PR #296 kamen vier weitere Kartenbefunde hinzu, die direkt in `cell.json` behoben wurden (14 Zeilen, keine ID und keine ULID geändert): `mfos11-kruemmung-vorzeichen` (Antwort „linksgekrümmt", `fast_check`, Musterlösung und Begründung des Distraktors), `mfos11-kruemmung-querschnitt` (Musterlösung und beide Distraktoren), `mfos11-urnen-ohne-zuruecklegen` (Distraktor „P(A) = 24 : 90 ≈ 0,267 (erst rot, dann blau)" mit Begründung) und `mfos11-wuerfel-ergebnisraum` (Distraktor „21 Ergebnisse, weil die Reihenfolge der beiden Würfe nicht gezählt wird, und 3 mit der Summe 7").

**Gebaute App.** Die `dist/index.html` wurde in Chrome geöffnet. Ein Skript hat alle 52 Lektionen auf beiden Stufen über das gerenderte DOM geprüft (Titel, Stufenbezeichnung, Aufgabenstellung, Labor-SVG, Bedienelemente, Erklärung, kein `NaN` und kein `undefined`) und meldet „104 Seiten geprüft, 0 Beanstandungen". Dazu kamen Bildschirmfotos von Lernpfad, Formelsammlung und den Laboren der Vektor- und Vektorprodukt-Etappen im hellen und dunklen Schema sowie ein Zoom auf die Achsenbeschriftung im Schrädbild. Die Formelsammlung zeigt die acht Etappen und „Alle Formeln der 52 Lektionen" ohne `NaN`. Aus der Sichtprüfung folgte eine Korrektur: In vier 3D-Ansichten lagen die gefüllten Flächen über der y-Achse; die Achsen werden jetzt nach den Flächen und vor den Kanten gezeichnet. Nach den Korrekturen aus den Reviews lief dieselbe Prüfung erneut, jetzt zusätzlich auf sichtbare HTML-Entities und Faktoren in doppelten Klammern: „104 Seiten geprüft, 0 Beanstandungen, 0 sichtbare HTML-Entities". Im Browser geprüft wurden außerdem die Pfeile „Weiter" und „Zurück" und die Lektionsauswahl je Ausbildungsrichtung (NT: von `d8-kurvendiskussion` direkt zu `w1-zufallsexperiment`; T: von `d9-parameter` zu `v1-schraegbild`), das Readout „Stufenform" in `v7-lgs`, die Krümmungsaussagen in `d7-kruemmung-wendepunkte` (f″(2) = 12 > 0 ⇒ linksgekrümmt; Labor: f″(x₀) = −6 ⇒ Rechtskrümmung) und die Formelsammlung (172 Zeilen, keine Entity); die Browserkonsole blieb ohne Warnungen und Fehler.

## Offen

- **Lehrkraftprüfung.** Das Paket steht auf Version 0.0: Inhalt, Rechnungen und Karten sind maschinell geprüft, aber noch nicht von einer Lehrkraft der Jahrgangsstufe durchgesehen. Erst Thomas hebt die Version auf 1.0.
- **Werkzeugeinsatz im Unterricht.** Die Erwartungen 1.9 beider Pläne, 2.12 der Technik, 2.11 und 4.4 der nichttechnischen Ausbildungsrichtungen, 3.5 beider Pläne und 4.9 der Technik verlangen den sachgerechten Einsatz digitaler Werkzeuge. Die Labore dieses Pakets sind solche Werkzeuge; das eigene Durchführen eines Zufallsexperiments, die Auswertung mit einem Tabellenkalkulationsprogramm und die Bewertung der Ausgaben einer Mathematiksoftware oder eines KI-Tools bleiben im Unterricht.
- **Berufsoberschule.** Für die Berufsoberschule (BOS) gibt es keinen Fachlehrplan, aus dem dieses Paket Lernbereiche übernimmt; ein BOS-Paket ist nicht Teil dieser Arbeit.
- **Abschlussprüfung.** Die Jahrgangsstufe 11 ist nicht Gegenstand der Abschlussprüfung, deshalb steht in jeder `lehrplanplus-bayern`-Bindung der Zelle `exam_relevant: false`.
- **Zuordnung einer Nachbarzelle.** Siehe Bestandsabgleich: Es gibt keine Altkarten, die ersetzt werden müssten; ob eine bestehende Zelle später mit dieser verknüpft werden soll, entscheidet Thomas.
