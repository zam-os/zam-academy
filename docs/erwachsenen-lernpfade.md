# Erwachsenen-Lernpfade im Weltwissen-Atlas

**Stand:** 2026-12-23
**Entscheidungsgrundlage:** Thomas am 2026-12-20 im Branch `zam_academy_adult_learning`:

- Neue Bereiche direkt innerhalb von **Weltwissen** (`lens: "welt"`), ohne eigene dritte Atlas-Sicht und sauber getrennt von der bayerischen Schul-Abdeckungsmatrix.
- Ziel-Kanon aus **sechs Lernpfaden** für das Erwachsenenleben:
  1. **Trägheit besiegen & echte Erholung** (`traegheit-besiegen`)
  2. **Meister der Klarheit und Ordnung** (`meister-klarheit-ordnung`)
  3. **Gesunde Ernährung** (`gesunde-ernaehrung`)
  4. **Gesunder Körper im Alltag** (`gesunder-koerper`)
  5. **Super-Mom / Super-Dad** (`super-eltern`)
  6. **Fürsorge für alternde Eltern** (`alternde-eltern`)
- Vorgehen: zuerst Gesamtkonzept, Architektur-Spezifikation und Atlas-Erweiterung (`academy.json`, `index.html`, Tests), danach Umsetzung Paket für Paket.

Dieses Dokument beschreibt das Leitbild, das Daten- und Atlasmodell, den Qualitäts- und Quellenstandard ohne staatlichen Fachlehrplan sowie die detaillierte Ziel-Architektur aller sechs Lernpfade.

---

## 1. Leitbild: Vom Teufelskreis zur Aufwärtsspirale

Bisher deckt die ZAM Academy vor allem den bayerischen LehrplanPLUS für die Klassen 4 bis 13 sowie jahrgangsübergreifende Informatik-Pakete ab. Im Erwachsenenleben entstehen jedoch zentrale Aufgaben, auf die keine Schule systematisch vorbereitet:

- **Trägheit und Aufschieben** bei mühsamen, aber wichtigen Alltagsaufgaben;
- **Erschöpfung nach der Erwerbsarbeit**, die kurzfristige **Scheinerholung** begünstigt (Doomscrolling, Serienmarathons, Computerspiele, Alkohol, nährstoffarmes schnelles Essen);
- **Energieverlust**, durch den der eigene Körper, der Lebensraum und die Fürsorge für nahe Menschen — insbesondere **eigene Kinder** und **alternde Eltern** — zunehmend liegen bleiben;
- **Isolation und Überlastung**, die den Teufelskreis weiter verstärken.

ZAM Academy setzt dem kein unverbindliches Motivationsgerede entgegen, sondern **praktisches Handlungswissen**, das man *versteht*, in *interaktiven Laboren und Fallwerkstätten ausprobiert* und über *ZAM-Karten (Spaced Repetition)* abrufbar im Kopf behält.

```mermaid
flowchart LR
  subgraph T["Teufelskreis (ohne System)"]
    A["Arbeitsmüdigkeit"] --> B["Scheinerholung (Scrollen, Serien, Gaming, Alkohol, schnelles Essen)"]
    B --> C["Wenig Energie & Trägheit"]
    C --> D["Körper, Ordnung, Kinder & Eltern bleiben liegen"]
    D --> E["Stress, Isolation & Schuldgefühl"]
    E --> B
  end

  subgraph S["Aufwärtsspirale durch 6 Lernpfade"]
    P1["1 · Antrieb & echte Erholung"] --> P2["2 · Klarheit & Ordnung"]
    P1 --> P3["3 · Gesunde Ernährung"]
    P3 --> P4["4 · Gesunder Körper"]
    P2 --> P5["5 · Super-Mom / Super-Dad"]
    P4 --> P5
    P4 --> P6["6 · Fürsorge für alternde Eltern"]
    P5 --> R["Mehr Energie, weniger Alltagsreibung, echte Gemeinschaft"]
    P6 --> R
  end
```

---

## 2. Atlas- und Datenmodell (`academy.json` & `index.html`)

### 2.1 Drei neue Wissensbereiche im Weltwissen

Das Weltwissen (`lens: "welt"`) erweitert die sechs schulnahen Bereiche (`sprachen`, `mathematik`, `naturwissenschaften`, `informatik`, `gesellschaft`, `wirtschaft`) um drei Lebensbereiche:

| Bereich-ID | Name im Atlas | Glyphe | Enthaltene Themenfelder (`world_subjects`) |
| --- | --- | --- | --- |
| `lebensfuehrung` | Alltag & Lebensführung | `◈` | `antrieb-erholung`, `klarheit-ordnung` |
| `gesundheit` | Gesundheit & Energie | `✚` | `ernaehrung`, `koerper-alltag` |
| `familie` | Familie & Fürsorge | `♡` | `elternschaft`, `alternde-eltern` |

### 2.2 Weltwissen-Themenfelder in `world_subjects` (ZAM-Schema-1-kompatibel)

Bestehende ZAM-Clients parsen `academy.json` mit `parseAcademyIndex` (`zam-os/zam`, Schema 1) und verlangen für jeden Eintrag in `faecher` eine ganzzahlige Klassenstufe `from` (1–13). Reine Weltwissen-Themenfelder außerhalb der Schule dürfen deshalb **nicht** ohne `from` in `faecher` stehen. Nach der Regel für neue Bezeichner (`docs/2026-12-03-shared-knowledge-learning-paths.md`: englische Feldnamen für alle neuen Schlüssel) liegen sie im eigenen Top-Level-Array **`world_subjects`**:

```json
{
  "id": "klarheit-ordnung",
  "name": "Klarheit & Ordnung",
  "area": "lebensfuehrung",
  "glyph": "⌂",
  "hue": 182
}
```

Semantik von `world_subjects`:

- Bestehende ZAM-Clients ignorieren `world_subjects` und `planned_packages` schadlos; `faecher` bleibt vollständig schulisch und zu Schema 1 kompatibel.
- Im Atlas (`index.html`) werden `faecher` und `world_subjects` ausschließlich innerhalb von `Weltwissen` zusammengeführt (`area` verweist auf `bereiche[].id`).
- Einträge aus `world_subjects` haben kein `from`, `to` oder `schools`, erscheinen **nicht** in der `Schulsicht` (weder in den Klassen 4–13 noch unter `Übergreifend`) und **nicht** in der bayerischen Abdeckungsmatrix.
- In `kein_unterricht` und `fachverbunde` dürfen nur schulische Fächer aus `faecher` vorkommen.

| Themenfeld-ID | Name | Bereich (`area`) | Glyphe | Hue | Ziel-Paket-ID (`app`) |
| --- | --- | --- | --- | --- | --- |
| `antrieb-erholung` | Antrieb & Erholung | `lebensfuehrung` | `↻` | `38` | `traegheit-besiegen` |
| `klarheit-ordnung` | Klarheit & Ordnung | `lebensfuehrung` | `⌂` | `182` | `meister-klarheit-ordnung` |
| `ernaehrung` | Ernährung | `gesundheit` | `✦` | `118` | `gesunde-ernaehrung` |
| `koerper-alltag` | Körper & Bewegung | `gesundheit` | `✚` | `152` | `gesunder-koerper` |
| `elternschaft` | Elternschaft & Kinder | `familie` | `♡` | `332` | `super-eltern` |
| `alternde-eltern` | Alternde Eltern | `familie` | `❖` | `272` | `alternde-eltern` |

Alle sechs künftigen Paket-IDs erfüllen die Katalog-Konvention `/^[a-z0-9][a-z0-9-]{0,31}$/` aus `scripts/build-catalog.mjs`.

### 2.3 Geplante Ziel-Lernpfade (`planned_packages`)

Schulische Platzhalter entstehen automatisch aus dem Kreuzprodukt von `faecher` × `schulen` × Klassenstufen. Reine Weltwissen-Pakete haben keine Klassen- oder Schulart-Raster; sie werden daher explizit im Top-Level-Array `planned_packages` in `academy.json` mit englischen Feldnamen geführt:

```json
{
  "id": "meister-klarheit-ordnung",
  "title": "Meister der Klarheit und Ordnung",
  "subject": "klarheit-ordnung",
  "audience": "Erwachsene",
  "desc": "...",
  "outcome": "...",
  "basis": "ISO 3758 / GINETEX (Textilpflege), Verbraucherzentrale, Hauswirtschafts-Praxis",
  "topics": ["..."]
}
```

Lebenszyklus-Regeln:

1. Solange ein Lernpaket noch nicht umgesetzt ist, erzeugt sein Eintrag in `planned_packages` im `Weltwissen` eine anklickbare graue Ziel-Kachel (`offerKey: "planned:<id>"`), deren Seitenleiste Zielbild (`outcome`), Zielgruppe (`audience`), Fachgrundlage (`basis`) und geplante Themen (`topics`) zeigt.
2. Sobald das Paket umgesetzt und in `pakete` registriert wird (`school: null`, `grade: null`, mit optionalem Feld `audience`), wird der entsprechende Eintrag aus `planned_packages` entfernt — zusätzlich unterdrückt `buildTrees()` jeden geplanten Eintrag, dessen `id` bereits live in `pakete` existiert, sodass ein Angebot niemals doppelt gezählt wird.
3. Zähl-Invariante im Atlas:
   - `trees.schule.live` und `trees.schule.total` zählen ausschließlich schulische Angebote (Klassen 4–13 sowie jahrgangsübergreifende Schulfach-Pakete wie `uml`, `algorithmen`, `datennetze`).
   - `trees.welt.live` zählt alle veröffentlichten Pakete (`pakete.length`).
   - `trees.welt.total` zählt alle schulischen Angebote **plus** die eindeutigen Weltwissen-Lebenspraxis-Angebote (`planned_packages` + live Pakete in `world_subjects`).

### 2.4 Einstieg & Darstellung in `index.html`

- Die Einstiegsleiste **„Wo stehst du?“** behält die Jahrgangs-Chips `Klasse 4` bis `Klasse 13` und ergänzt dahinter den Chip **„Erwachsenenleben“**.
- Ein Klick auf **„Erwachsenenleben“** wechselt direkt ins `Weltwissen`, aktiviert bei Bedarf „Geplante Ziele zeigen“ (solange noch kein Erwachsenenpaket live ist), hebt die drei Lebensbereichs-Inseln mit dem Marker `★ Erwachsenenleben` hervor und zeigt den aktuellen Umsetzungsstand in der Hinweiszeile.
- Auf schmalen und mittleren Displays (`< 720 px` Kartenbreite) ordnet der Atlas die Inseln im 3-Spalten-Raster mit umbrochenen Beschriftungen an und baut das Raster auch beim Wechsel aus der Listenansicht oder nach einem Resize zuverlässig neu auf, damit Schriftgröße und Tippflächen auf Smartphone und Tablet gut nutzbar bleiben.
- In der **Listenansicht** sind geplante Ziel-Lernpfade als eigene tastaturbedienbare `<details>`-Elemente aufklappbar (inklusive Zielbild, Zielgruppe, Grundlage, geplanten Themen und Sprung zur Karte); in der **Suche** erscheinen sie im `Weltwissen`, solange „Geplante Ziele zeigen“ aktiv ist (nach verfügbaren Paketen gereiht).
- Live-Pakete mit `audience` zeigen im Detailpanel das Feld **Zielgruppe** statt **Jahrgang** und auf ihrer Hex-Kachel die Lektionszahl statt „übergreifend“.

---

## 3. Qualitäts-, Didaktik- und Technikstandard für Erwachsenen-Pakete

Für schulische Pakete bildet der bayerische LehrplanPLUS die verbindliche Grundlage (`AGENTS.md`, Abschnitt 1). Für Erwachsenen-Pakete tritt an diese Stelle ein **dokumentierter Kompetenz- und Quellenstandard**, der denselben Anspruch an Korrektheit, Praxisnähe und Verzicht auf Fülltext sichert:

1. **Technische App-Shell & Regeln aus `AGENTS.md`:**
   - Eigenständige Single-File-Web-App (JSON-Shell nach Vorbild von `bwr-realschule-9` / `physik-gymnasium-11`), lokal im Browser, `localStorage` mit eigenem `STORAGE_KEY` und Theme-Key, keine Drittanbieter-Requests, keine neuen npm-Abhängigkeiten, funktionierendes Offline-ZIP (`npm run package:zip`), `zam-home-link` zurück auf `https://academy.zam-os.org/`.
   - **Visueller Anspruch:** Jede Lektion enthält ein verständnisförderndes Inline-SVG-Schaubild; jedes interaktive Labor / Modell reagiert live mit einer maßstäblichen SVG-Visualisierung (Hell- und Dunkelmodus, eigene Akzentfarbe je Lernbereich `--stage-hue`, Sichtprüfung im Headless-Browser).
   - **Zwei Aufgabenstufen:** Stufe 1 (geführt, mit klarer Entscheidungshilfe) und Stufe 2 (Alltags-Transferfall mit realistischen Zielkonflikten, z. B. Zeitmangel, erschöpfter Feierabend, knappe Kasse, Familienkonflikt).
2. **Kompetenzrahmen (`coverage.json`) statt LehrplanPLUS:**
   - Jedes Paket führt eine eigene `coverage.json` mit verbindlichen Kompetenzerwartungen je Lernbereich (`lb`), zugeordneten Lektionen (`lessons`), Nachweis (`evidence`) und Status (`implemented` vs. `supported` für echte Alltagsübungen offline, z. B. eigenes Kleiderschrank-Entrümpeln oder Spielverabredung organisieren).
   - Alle zitierten externen Informationsquellen werden beim Bau per `curl` geprüft (echter Seitentitel, keine unbelegten Statistiken aus dem Gedächtnis).
3. **Sachlichkeit & Grenzen (keine Esoterik, keine Diagnose):**
   - Sprache: „du“, klar, wertschätzend, ohne Moralkeule, ohne Coaching-Floskeln oder unrealistische Perfektionsversprechen.
   - Wo Themen Gesundheit, Sucht/Alkohol, kindliche Entwicklungsauffälligkeiten oder Vorsorgerecht berühren, vermittelt das Paket belastbares Basis- und Orientierungswissen und benennt bei Bedarf nüchtern offizielle Anlaufstellen (z. B. Hausarzt, Frühe Hilfen, BZgA/BIÖG, Pflegestützpunkt) — ohne medizinische, therapeutische oder rechtliche Beratung zu ersetzen.
4. **ZAM-Zelle (`cell.json`):**
   - Ein Atom je Lektion, echte ULIDs, `typical_age_min: 18`, `curricula` mit `provider: "zam-academy"`, `subject: "<app>"`, `topic_code: "etappe-<n>"`.
   - Karten fragen **dauerhaftes Handlungs- und Entscheidungs­wissen** ab (z. B. Bedeutung von Pflegesymbolen, Reihenfolge der Fleckenbehandlung, Wenn-Dann-Mechanik gegen Prokrastination, altersgerechte Entwicklungsbedürfnisse, Blutzucker-/Sättigungsprinzip, Unterschied zwischen Vorsorgevollmacht und Patientenverfügung) — **niemals** tägliche To-do-Abfragen oder Gewissensfragen.
   - Alle Karten bestehen `scripts/validate-cells.mjs` inklusive `zam-core`-Distraktorprüfung.

---

## 4. Der Kanon der sechs Erwachsenen-Lernpfade

### 4.1 Trägheit besiegen & echte Erholung (`traegheit-besiegen`)

- **Bereich / Themenfeld:** Alltag & Lebensführung › Antrieb & Erholung (`antrieb-erholung`)
- **Zielgruppe:** Erwachsene
- **Vertiefter Konzept- und Auswahlplan:** [Wissenschaftliche Grundlegung, Horizontweitung, Wirksamkeitsmodell & Stoffauswahlplan](plans/2026-12-22-traegheit-besiegen-konzept.md)
- **Zielbild:** Den Kreislauf aus Belastung, Aufschieben und Scheinerholung durchschauen, ungeliebte Aufgaben mit kleinem Aufwand beginnen, passende Erholung auswählen und erkennen, wann Selbsthilfe nicht reicht oder die Belastung selbst sinken muss.
- **Fachgrundlage:** Arbeitspsychologische Erholungsforschung (Sonnentag 2018, Bennett et al. 2018, Karabinski et al. 2021), Forschung zu Aufschieben und Wenn-Dann-Plänen (Steel 2007, Sirois & Pychyl 2013, Gollwitzer & Sheeran 2006, Sheeran et al. 2025), DHS, DGE und BIÖG zu Alkohol, Entzug und Beratung, NVL Unipolare Depression, DEGAM-Leitlinie Müdigkeit, IQWiG, WHO (Burn-out, Computerspielstörung), DVR und DGUV (Müdigkeit am Steuer), §§ 3 bis 5 ArbZG, §§ 4, 5, 16, 17 ArbSchG.
- **Einordnung:** Serien, Spiele oder soziale Medien sind nicht pauschal schlecht. Problematisch werden sie, wo sie bei Erschöpfung echte Erholung verdrängen. Erschöpfung und Aufschieben können sehr verschiedene Ursachen haben, von Überlastung bis Krankheit. Das Paket stellt keine Diagnosen, fragt keine persönlichen Gesundheitsdaten ab und nennt die passende Hilfe. Überholte Lehrsätze (Willenskraft-Akku, Zeigarnik-Gedächtniseffekt, die zurückgezogene Studie zu selbst gesetzten Fristen) werden nicht gelehrt.
- **Geplante Etappen — Variante B (6 Lernbereiche, 22 Lektionen, Vorschlag: Stufe 1 = LB 1 & LB 2 mit 8 Lektionen und verbindlichen Schutzhinweisen):**
  1. **Erschöpfung verstehen (Stufe 1 · 4 Lektionen):** Erholungsparadox; Müdigkeit, Ermüdung und Langeweile unterscheiden; Umgebung statt Willenskraft; Warnzeichen für Depression, Krise, Alkoholentzug und Übermüdung am Steuer mit der richtigen Hilfe.
  2. **Anfangen statt aufschieben (Stufe 1 · 4 Lektionen):** Aufschieben als Umgang mit Gefühlen; erster Handgriff und Startreibung; Wenn-Dann-Pläne; Zeit schätzen, Puffer und Streichen.
  3. **Scheinerholung erkennen (Stufe 2 · 4 Lektionen):** Erholung oder Flucht bei Medien; Serien und Spiele mit Schlusspunkt; Smartphone-Umgebung; Feierabend-Alkohol, Schlaf und Suchthilfe.
  4. **Echte Erholung (Stufe 2 · 4 Lektionen):** Vier Erholungserfahrungen; Pausen und Mikropausen; Bewegung und Natur; Menschen, Hobby und Sinn.
  5. **Feierabend & Abend (Stufe 3 · 3 Lektionen):** Übergang, Erreichbarkeit und Ruhezeit (§ 5 ArbZG); offene Aufgaben parken und Grübeln unterbrechen; Zubettgeh-Aufschieben und Sekundenschlaf.
  6. **Stabil bleiben & Belastung senken (Stufe 3 · 3 Lektionen):** Gewohnheiten für schlechte Tage; Wochenrhythmus und Neustart; Gefährdungsbeurteilung, Rechte und Gespräch im Betrieb.
- **Interaktive Labore & Visualisierungen:** Jede Lektion erhält ein interaktives SVG-Schaubild und eine kleine Werkstatt; dazu **8 Hauptlabore** mit erfundenen Personen (*Alex & Sam*, *Kim*, *Toni* im Schichtdienst): Energie- & Erholungs-Modell (zeigt Richtungen mit Beleggrad statt erfundener Prozentwerte), Warnzeichen- & Hilfe-Lotse, Reibungs- & Startschwellen-Werkstatt, Wenn-Dann-Plan-Werkstatt, Smartphone- & Medien-Reibungs-Prüfstand, Erholungs-Mix-Planer, Feierabend-, Ruhezeit- & Heimweg-Planer, Belastungs-Waage & Wochen-Planer.
- **ZAM-Kartenfokus:** 88 Karten (`typical_age_min: 18`, `topic_code: "etappe-<n>"`) mit dauerhaftem Entscheidungswissen: Erholungsparadox, vier Erholungserfahrungen, Hindernis und realistische Wirkung eines Wenn-Dann-Plans, Hauptsymptome einer Depression und die Grenze zur Diagnose, Regeln zu Alkoholentzug und Müdigkeit am Steuer, elf Stunden Ruhezeit. Abgrenzung zu `meister-klarheit-ordnung`, `gesunde-ernaehrung`, `super-eltern` und den Schulpaketen im Konzept, Abschnitt 5.4.

---

### 4.2 Meister der Klarheit und Ordnung (`meister-klarheit-ordnung`)

- **Bereich / Themenfeld:** Alltag & Lebensführung › Klarheit & Ordnung (`klarheit-ordnung`)
- **Zielgruppe:** Erwachsene
- **Vertiefter Konzept- und Auswahlplan:** [Wissenschaftliche Grundlegung, Horizontweitung, Wirksamkeitsmodell & Stoffauswahlplan](plans/2026-12-20-meister-klarheit-ordnung-konzept.md)
- **Zielbild:** Den eigenen Lebensraum durch Fluss-, Zonen- und Reibungsdesign dauerhaft funktional und reizarm halten, Raumklima und Haushaltshygiene sicher beherrschen, Kleidung fachgerecht waschen, trocknen und in Form halten sowie Papier-, Fristen-, Digital- und Haushaltszuständigkeiten klar ordnen.
- **Fachgrundlage:** Interdisziplinäre Verhaltens-, Kognitions- und Prozessforschung (u. a. Little’s Law, 5S, Wenn-Dann-Pläne), DIN EN ISO 3758:2024-04 / GINETEX (Textilpflege), Umweltbundesamt & BfR (Raumklima/Schimmel, Waschen, Chemiesicherheit, Küchenhygiene), BZgA/BIÖG, Verbraucherzentrale & §§ 14b UStG / 195, 438 BGB, BSI & BBK (Kontenschutz, Datensicherung, Warn-Triage), Daminger / Aviv et al. (*Mental Load*).
- **Geplante Etappen — Variante B (6 Lernbereiche, 22 Lektionen, gestufte Umsetzung ab Stufe 1 = LB 1 & LB 3 mit 8 Lektionen):**
  1. **Klarheit als System (Stufe 1 · 4 Lektionen):** Visuelle Ruhe und Umgebungsreibung; Fluss- und Engpass-Steuerung ($L = \lambda \cdot T / 2$), 5S, WIP-Limits und kindersichere Reinigerlagerung; 12-Minuten-Tagesreset und 3-Minuten-Niedrigenergie-Modus; Entrümpeln ohne Schuldgefühl, Zufluss-Kontrolle und sachliche Abgrenzung zu klinischem Horten.
  2. **Gesunder Lebensraum — Raumklima, Hygiene & Chemiesicherheit (Stufe 2 · 4 Lektionen):** Stoßlüften, Feuchte-/Schimmelprävention (inkl. Wäschetrocknen) und Raumluftqualität; Sinnerscher Kreis und pH-Minimalismus; Chemiesicherheit (Chlorgas-Mischverbot inkl. Rückstands-Verschleppung, Notruf 112 / Giftinformationszentrum); gezielte Hygiene (*Targeted Hygiene*) und Schwamm-/Küchenhygiene.
  3. **Textil- & Waschmeisterschaft (Stufe 1 · 4 Lektionen):** Faserkunde (Zellulose, Protein, Synthetik inkl. *Micrococcus*-Geruch); DIN EN ISO 3758 sicher lesen (inkl. Trocknungs-Entscheidung); Waschmittel-Chemie (Wollwaschmittel-Regel nach Etikett, Dosiertabelle nach Wasserhärte & Beladung); 20–40/60-°C-Strategie und monatliche 60-°C-Maschinenpflege.
  4. **Kleidung dauerhaft in Form halten (Stufe 2 · 3 Lektionen):** Flecken-Triage nach Stoffklasse und Nassbehandlungs-Erlaubnis (Eiweiß bei waschbaren Textilien immer kalt, Fett, Tannin/Bleichdreieck); Mechanik, Trocknen (liegend vs. hängend), Lüften, Dämpfen und Lagern; modulare Garderobe und schneller Wäsche-Kreislauf.
  5. **Informations-, Papier- & Digitale Grundordnung (Stufe 3 · 4 Lektionen):** Posteingang und Open-Loops nach Konsequenz und Frist; Aufbewahrungs-, Verjährungs- und Gewährleistungsfristen (§ 14b UStG, §§ 195/438 BGB, Verbraucherzentrale); digitale Ruhe und Benachrichtigungs-Triage (inkl. BBK NINA); digitale Resilienz (externe/Offline-Backups nach 3-2-1, Passwortmanager, 2FA, Passkeys).
  6. **Gemeinsame Ordnung & Langzeit-Stabilität (Stufe 3 · 3 Lektionen):** Unsichtbaren *Mental Load* in vier Phasen erkennen und ausfallsicher teilen; sichtbare Zonen als Brücken zu Küche (inkl. BZfE-Verbrauchsdatum vor FIFO), Erholung und Familie; Wochen- und Quartalsrhythmus ohne Rückfall-Drama.
- **Interaktive Labore & Visualisierungen:** Jede der 22 Lektionen enthält ein eigenes interaktives SVG-Schaubild bzw. eine Lektions-Werkstatt (3 erreichbare Ziele); dazu 6 übergreifende Hauptlabore am wiederkehrenden Beispielhaushalt *Alex & Sam* (Fluss-/WIP-/Ausfalltag-Simulator; Raumklima- & Rückstands-Sicherheits-Prüfstand; Etikett-/Dosier-/Trocknungs-Prüfstand; Flecken-/Formstabilitäts-Triage; Fristen- & fiktiver 3-2-1-Verlust-Prüfstand; 4-Phasen-Mental-Load-Diagramm ohne Speicherung realer Daten im `localStorage`).
- **ZAM-Kartenfokus:** Atomares Handlungs- und Entscheidungswissen für den Erwachsenenhaushalt (stabile semantische Lektions-IDs, `topic_code: "etappe-<n>"`, Abgrenzung zu bestehenden Schulkarten in `nt-mittelschule-8`, `gpg-mittelschule-5`, `informatik-realschule-8` und `informatik-mittelschule-6`).

---

### 4.3 Gesunde Ernährung (`gesunde-ernaehrung`)

- **Bereich / Themenfeld:** Gesundheit & Energie › Ernährung (`ernaehrung`)
- **Zielgruppe:** Erwachsene & Familien
- **Vertiefter Konzept- und Auswahlplan:** [Wissenschaftliche Grundlegung, Horizontweitung, Wirksamkeitsmodell & Stoffauswahlplan](plans/2026-12-21-gesunde-ernaehrung-konzept.md)
- **Zielbild:** Gesunde Ernährung zuerst als zuverlässige eigene Energiequelle im Arbeitsalltag nutzen — und sie mit dem Schritt zur Familie sicher, alltagstauglich, genussvoll und ohne täglichen Koch-, Einkaufs- oder Esstischstress für Kinder und Partner umsetzen.
- **Fachgrundlage:** Deutsche Gesellschaft für Ernährung (DGE-Empfehlungen 2024, Positionspapiere Alkohol & Vegane Ernährung 2024, Referenzwerte), Bundeszentrum für Ernährung (BZfE), Bundesinstitut für Risikobewertung (BfR — Lebensmittelinfektionen FAQ 2024, Kühlen, Honig-/Botulismus- & Nussschutz, Acrylamid FAQ 2024, Nahrungsergänzungsmittel), Netzwerk Gesund ins Leben (Schwangerschaft 2026, 1.000 Tage, Beikost, Kleinkindernährung), BMLEH / BVL / Lebensmittelklarheit / EU-LMIV, VO (EG) Nr. 1924/2006, § 4a LMIDV & §§ 4, 5 PAngV, WHO (inkl. Non-Sugar Sweeteners 2023 & Five Keys to Safer Food), BIÖG (*kindergesundheit-info.de* & *essstoerungen.bioeg.de*), §§ 20, 43 SGB V sowie evidenzbasierte Ernährungs- und Familienforschung (u. a. Reynolds, Hall, Gardiner 2023/2025, Satter, Lohse & Mitchell, Nekitsing, Dallacker).
- **Geplante Etappen — Variante B (6 Lernbereiche, 22 Lektionen, gestufte Umsetzung ab Stufe 1 = LB 1 & LB 3 mit 8 Lektionen inkl. verbindlicher Sicherheits-Leitplanken):**
  1. **Energie, Sättigung & Flüssigkeit (Stufe 1 · 4 Lektionen):** Sättigungsarchitektur & Energiedichte; Wasser, Zuckergetränke ohne Süßstoff-Ersatz (WHO), dosis-/zeitabhängiges Koffein-Timing für Schlaf & Alkohol (DGE 2024) inkl. Schwangerschafts-Leitplanken (0 g Alkohol, ≤ 200 mg Koffein); Ultra-Processed Foods differenziert bewerten; Alltagsteller nach DGE 2024 (Vollkorn/Ballaststoffe, Fettqualität, Salzreduktion) inkl. B12- und Kleinkind-Nuss-Hinweis.
  2. **Kritische Mikronährstoffe, Kostformen & Evidenz-Check (Stufe 2 · 3 Lektionen):** Realistische Engpässe in Deutschland (Jod inkl. Schwangerschaft 100–150 µg, Vitamin D als 20-µg-Schätzwert ohne pauschale Pillen, Folat/Folsäure 400 vs. 800 µg bei Spätstart, Eisen, Calcium, Omega-3); Mischkost, vegetarisch, vegan (DGE 2024 inkl. B12-Pflicht) & Diät-Realitätscheck (DIETFITS, Intervallfasten); klinisch-ethische Grenzen (Essstörungen, Allergien, §§ 20, 43 SGB V, BIÖG, 112).
  3. **Einkaufen, Etiketten-Detektiv & Budget-Kompetenz (Stufe 1 · 4 Lektionen):** EU-LMIV-Zutatenliste, „ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006 ≠ zuckerfrei) & Kinder-Marketing; „Big 7“ pro 100 g/ml & freiwilliger Nutri-Score (§ 4a LMIDV) innerhalb der Produktkategorie; Budget-Nährstoffdichte & Grundpreis (§§ 4, 5 PAngV inkl. Abtropfgewicht); Essumgebung, Portionsgrößen & Abend-Defaults.
  4. **Schnelle Feierabendküche, Vorrat & Küchensicherheit (Stufe 2 · 4 Lektionen):** 12-Teile-Basisvorrat & modulares Komponenten-Prep; 15–25-Minuten- & 5–10-Minuten-Low-Energy-Küche; sicheres Durchgaren (≥ 70 °C für 2 Min.), Heißhalten (≥ 60 °C) bzw. rasches Kühlen (< 7 °C in wenigen Stunden, BfR; max. 2 h Raumtemperatur, WHO) & Restefrist (2–3 Tage); Vitaminschonung, Acrylamid („vergolden statt verkohlen“, ≤ 180 °C, BfR 2024) & Reste.
  5. **Frühe Kindheit, 1.000 Tage & kindgerechte Sicherheit (Stufe 3 · 3 Lektionen):** Schwangerschaft (0 g Alkohol, ≤ 200 mg Koffein, Folat 400/800 µg, Jod), Stillzeit & Beikoststart (Netzwerk Gesund ins Leben); akute Kleinkind-Sicherheit (kein Honig < 1 J., keine Nüsse/Mandeln im Ganzen oder in Stücken — nur fein gemahlen/Mus, harte rohe Karotten fein gerieben/weich gegart statt als Viertel, weiche Trauben längs geviertelt, keine rohen tierischen Lebensmittel; BfR, Gesund ins Leben, BIÖG); kindgerechte Getränke, Quetschbeutel-Kritik & Kita-/Schul-Brotdose.
  6. **Familienküche, Responsive Feeding & Esskultur ohne Machtkampf (Stufe 3 · 4 Lektionen):** Verantwortungsteilung am Tisch (*Was/Wann/Wo* vs. *Ob/Wie viel* nach Satter / Netzwerk Gesund ins Leben); druckfreies „Picky Eating“ (*Mere Exposure* statt Essensdruck und Belohnungshandel); Baukasten-Familienessen (*Deconstructed Meals*, Kinderportion vor dem Salzen abnehmen, Erwachsene salzen am eigenen Teller nach); Familienmahlzeiten & Wochenrhythmus ohne Perfektionsdruck.
- **Interaktive Labore & Visualisierungen:** Jede der 22 Lektionen enthält ein interaktives dreiteiliges Inline-SVG-Schaubild sowie eine Lektions-Werkstatt mit Live-SVG; dazu **8 übergreifende Hauptlabore** am fiktiven Haushalt *Alex & Sam* (Getränke-/Zucker-/Koffein-Schlaf-Simulator; Alltagsteller-Baukasten; fiktiver Mikronährstoff- & Kostform-Prüfstand; Supermarkt-Etiketten- & Nutri-Score-Detektiv; Grundpreis- & Budget-Warenkorb-Prüfstand; Feierabend- & Komponenten-Baukasten; Alters- & Lebensmittelsicherheits-Prüfstand 0–6 Jahre mit Sicherheitsinvariante für Honig, Nüsse ganz/in Stücken & harte rohe Karotten; Familien-Esstisch-Konflikt-Simulator ohne künstlichen Eltern-Score).
- **ZAM-Kartenfokus:** Atomares Handlungs- und Entscheidungswissen (88 Karten, `typical_age_min: 18`, `topic_code: "etappe-<n>"`, klare Abgrenzung zu bestehenden Schulkarten in `biologie-*`, `nt-*`, `chemie-gymnasium-11`, `politik-gymnasium-8` und `wirtschaft-*`): DGE-2024-/WHO-Eckwerte (inkl. Süßstoffe), dosis-/zeitabhängige Koffein-Schlafregeln, LMIV-/Health-Claims-/Grundpreis-/Nutri-Score-Regeln, B12-/Folat-(400/800 µg)/Jod-Praxis, BfR-/WHO-Gar-, Heißhalte- und Kühlregeln, Kleinkind-Sicherheitsregeln (Honig, Nüsse ganz/in Stücken, harte rohe Karotten) sowie Verantwortungsteilung & *Mere Exposure* am Familientisch.

---

### 4.4 Gesunder Körper im Alltag (`gesunder-koerper`)

- **Bereich / Themenfeld:** Gesundheit & Energie › Körper & Bewegung (`koerper-alltag`)
- **Zielgruppe:** Erwachsene
- **Vertiefter Konzept- und Auswahlplan:** [Wissenschaftliche Grundlegung, Horizontweitung, Wirksamkeitsmodell & Stoffauswahlplan](plans/2026-12-23-gesunder-koerper-konzept.md)
- **Zielbild:** Schlaf, Bewegung und Kraft mit einem Aufwand erhalten, der in ein Leben mit Beruf und Familie passt, bei Rückenschmerz aktiv bleiben, Belastung nach Infekten und bei Hitze anpassen und erkennen, wann ein Körperzeichen harmlos ist, wann es in die Praxis gehört und wann die `112` nötig ist.
- **Fachgrundlage:** WHO-Leitlinien zu Bewegung (2020) und chronischem Kreuzschmerz (2023), europäische Insomnie-Leitlinie (Riemann et al. 2023), DEGAM (Schutz vor Über- und Unterversorgung, 2026), IQWiG, NVL Hypertonie, Reanimationsleitlinien 2025 (GRC), G-BA-Richtlinien und STIKO-Impfkalender, BfS und DWD (UV, Hitze), Deutsche Herzstiftung, DGUV, § 6 ArbZG, § 2 LasthandhabV, § 11 ArbSchG, §§ 20, 25 SGB V sowie Cochrane-Reviews zu Rücken, Stürzen, Arthrose und Rauchstopp. Die Nationale VersorgungsLeitlinie Kreuzschmerz ist derzeit nicht gültig und wird nicht als Beleg verwendet.
- **Einordnung:** Kein Fitnessprogramm und keine Diagnose. Schon weniger Bewegung als empfohlen ist besser als keine, und schwere körperliche Arbeit ersetzt freie Bewegung nicht. Das Paket fragt keine persönlichen Gesundheitsdaten ab. Widerlegte oder unbelegte Lehrsätze (10 000 Schritte als Schwelle, Schutz durch Hebeschulung oder Rückengurt, Dehnen gegen Muskelkater, „atypische“ Herzinfarkt-Zeichen bei Frauen) werden nicht gelehrt.
- **Geplante Etappen — Variante B (6 Lernbereiche, 22 Lektionen, Vorschlag: Stufe 1 = LB 1 & LB 2 mit 8 Lektionen und verbindlichen Schutzhinweisen):**
  1. **Schlafen (Stufe 1 · 4 Lektionen):** Schlafdruck, innere Uhr und Licht; Schlafbedarf und Schlafmythen; Insomnie, Schlafapnoe und KVT-I; Schlafen im Schichtdienst.
  2. **In Bewegung kommen (Stufe 1 · 4 Lektionen):** Sicher beginnen und Warnzeichen; Wochenempfehlung der WHO; Schritte und Intensität; Sitzen, Wege und Bewegungs-Snacks.
  3. **Grundkraft (Stufe 2 · 4 Lektionen):** Kleine wirksame Dosis; Grundbewegungen ohne Geräte; Steigern; Gleichgewicht und Knochen.
  4. **Rücken & Gelenke (Stufe 2 · 4 Lektionen):** Rückenschmerz verstehen; aktiv bleiben und Warnzeichen; Lasten klug bewegen; Arbeitsplatz, Nacken und Gelenke.
  5. **Belastung steuern (Stufe 3 · 3 Lektionen):** Steigern und Muskelkater; Wiedereinstieg nach Infekt; Hitze und UV-Strahlung.
  6. **Notfälle & Vorsorge (Stufe 3 · 3 Lektionen):** Herzinfarkt, Schlaganfall und Wiederbelebung; Blutdruck und Rauchstopp; Früherkennung und Impfungen informiert wählen.
- **Interaktive Labore & Visualisierungen:** Jede Lektion erhält ein interaktives SVG-Schaubild und eine kleine Werkstatt; dazu **8 Hauptlabore** mit erfundenen Personen (*Alex & Sam*, *Kim*, *Toni* im Schichtdienst, *Renate*, 67): Schlafdruck- & Innere-Uhr-Modell, Schlafproblem-Lotse, Warnzeichen-Lotse bei Belastung, WHO-Wochen-Bewegungsbudget, Kraft-Steigerungs-Planer, Hebel- & Rücken-Prüfstand (rechnet das Lastmoment, nie ein Verletzungsrisiko), Belastungs-, Infekt- & Hitze-Planer, Vorsorge- & Früherkennungs-Kompass.
- **ZAM-Kartenfokus:** 88 Karten (`typical_age_min: 18`, `topic_code: "etappe-<n>"`) mit dauerhaftem Entscheidungswissen: zwei Vorgänge des Schlafs, KVT-I als erste Wahl, WHO-Wochenempfehlung, kleines Kraftprogramm, Warnzeichen am Rücken, Reihenfolge bei Herzstillstand, relativer und absoluter Nutzen. Keine Karte fragt Altersgrenzen von Vorsorge und Impfungen ab. Koffein und Alkohol bleiben bei `gesunde-ernaehrung` und `traegheit-besiegen`; Abgrenzung im Konzept, Abschnitt 5.4.

---

### 4.5 Super-Mom / Super-Dad (`super-eltern`)

- **Bereich / Themenfeld:** Familie & Fürsorge › Elternschaft & Kinder (`elternschaft`)
- **Zielgruppe:** Eltern & Familien
- **Vertiefter Konzept- und Auswahlplan:** [Wissenschaftliche Grundlegung, Horizontweitung, Wirksamkeitsmodell & Stoffauswahlplan](plans/2026-12-22-super-eltern-konzept.md)
- **Zielbild:** Die kindliche Entwicklung und altersgerechte Bedürfnisse (0–10 Jahre) sicher und entidealisiert (*Good-Enough Parenting*) im Blick behalten, gewaltfrei co-regulieren, entwicklungsfördernde Spiele, dialogisches Vorlesen und 0-€-Freizeit ohne Event-Stress nutzen, akute Sicherheits- und Medienregeln beherrschen und aktiv ein tragfähiges „modernes Dorf“ mit anderen Familien aufbauen.
- **Fachgrundlage:** Nationales Zentrum Frühe Hilfen (NZFH: `elternsein.info` & `fruehehilfen.de` — Schütteltrauma-Prävention, Autonomiephase, Frühe Hilfen, offene Treffs, PPD), BIÖG (`kindergesundheit-info.de` — Entwicklung, Spielen, Bewegung 180/90 Min., SIDS-Schlafumgebung inkl. Familienbett-Regeln, U1–U9, Medien-Höchstdauer, Prävention sexueller Gewalt), BMG (Kinderunfälle), AWMF S2k-Leitlinie `027-075` v1.4 bis 07/2028 (DGKJ et al.; `medienleitlinie.de`), BAG Mehr Sicherheit für Kinder (`kindersicherheit.de` — stilles Ertrinken, Schwimmhilfen, Stürze, Verbrühungen, Vergiftungen), BfR (Knopfzellen-FAQ, Giftinformationszentren), WHO (2019 `< 1 J.` ≥ 30 Min. Bauchlage / `1–4 J.` ≥ 180 Min.; 2020 `5–17 J.` ≥ 60 Min. MVPA), SCHAU HIN!, klicksafe, fragFINN, Stiftung Lesen, G-BA Kinder-Richtlinie (U1–U9 + neu beschlossene U10 für 9–10 J.), RKI STIKO, 116 117, TelefonSeelsorge, Hilfetelefone (Frauen `116 016`, Männer `0800 1239900`, Sexueller Missbrauch `0800 22 55 530`), Nummer gegen Kummer, §§ 1626, 1631 BGB, §§ 8a, 16, 28 SGB VIII, §§ 21, 21a StVO, §§ 1, 12, 14 JuSchG, §§ 22, 23 KunstUrhG, § 1 KKG sowie evidenzbasierte Entwicklungs-, Bindungs- und Familienforschung (u. a. Madigan 2019/2020/2024, Bakermans-Kranenburg 2003, Shonkoff & Bales 2011, Diamond 2013, Moffitt 2011, Pinquart 2017a/b, Gershoff & Grogan-Kaylor 2016, Heilmann 2021, Yogman 2018, Brussoni 2015, Dowdall 2020, Holt-Lunstad 2010, Feinberg 2003, Teubert & Pinquart 2010, Mikolajczak & Roskam 2018 BR² / 2019 / 2021).
- **Geplante Etappen — Variante B (6 Lernbereiche, 22 Lektionen, gestufte Umsetzung ab Stufe 1 = LB 1 & LB 3 mit 8 Lektionen inkl. verbindlicher, getesteter Sicherheits-Leitplanken):**
  1. **Entwicklung, Bindung & altersgerechte Bedürfnisse 0–10 J. (Stufe 1 · 4 Lektionen):** Bindung, Feinfühligkeit („Serve and Return“) & Beziehungsreparatur statt Perfektion; Entwicklungsfenster (0–1, 1–3, 3–6, 6–10 J.) & Exekutive Funktionen; kindlicher Schlaf (AASM), Abendroutinen & sichere Schlafumgebung im 1. Lebensjahr (SIDS-Schutz nach BIÖG/AAP inkl. Einschlaf-Rückenlage vs. selbstständigem Drehen, ~18 °C, kein Mützchen, Schnuller & Familienbett-Ausschlussregeln); Selbstwirksamkeit, Prozess-Lob & Alltagsbeteiligung — inkl. Stufe-1-Sicherheits-Leitplanken (vollständige NZFH-Schütteltrauma-Kette, § 1631 BGB, AWMF-Medienanker 0–12 J., 24/7- vs. Beratungs-Hilfsnummern).
  2. **Emotionale Co-Regulation, gewaltfreie Grenzen & Familienfrieden (Stufe 2 · 4 Lektionen):** Emotionale Co-Regulation & Autonomiephase (Wutanfälle); autoritative Grenzen, Gewaltverbot (§ 1631 Abs. 2 BGB) & NZFH-Schütteltrauma-Notfallkette; Geschwister- und Alltagskonflikte ohne Beschämung begleiten & reparieren; Frustrationstoleranz & *Scaffolding* statt „Rasenmäher-Eltern“.
  3. **Spielen, Sprache & 0-€-Freizeit statt Event-Stress (Stufe 1 · 4 Lektionen):** Freies Spiel (**Bauen/Konstruieren, Rollenspiel, Kooperations- und Bewegungsspiele, Alltagsbeteiligung**), kalkuliertes Risikospiel draußen & Spielzeug-Reduktion (inkl. Knopfzellen-Hinweis); dialogisches Vorlesen & Gesprächswechsel für 0 € (Stadtbibliothek); Bewegung (altersgenau BIÖG & WHO inkl. < 1 J. Bauchlage), Natur & 0-€-Freizeit-Repertoire (inkl. Ertrinkungshinweis); Spiel begleiten ohne Dauer-Animation & Konsum-Events durchschauen.
  4. **Kindersicherheit, Unfallprävention & Medienbegleitung (Stufe 2 · 4 Lektionen):** Akuter Unfallschutz (stilles Ertrinken, Schwimmhilfen kein sicherer Schutz, Knopfzellen-Batterien sofort Klinik/112, Stürze, Verbrühungen); Verkehrssicherheit (Kindersitzpflicht § 21 StVO vs. Fahrradhelm-Empfehlung § 21a StVO), Vorsorge U1–U9 + neue U10 (9–10 J., G-BA 2026), STIKO & Notfallkette (112 vs. 116 117 / Giftnotruf); Bildschirmzeiten nach AWMF S2k `027-075` v1.4 (`< 3 J.` 0 Min., `3–6 J.` max. 30 Min. begleitet, `6–9 J.` max. 30–45 Min. ohne freien Internetzugang/eigene Konsole, `9–12 J.` max. 45–60 Min. beaufsichtigt) & Schutz vor Technoference; mitwachsende Medienregeln (SCHAU HIN!/klicksafe/fragFINN, §§ 12, 14 JuSchG) & Sharenting-Schutz (§§ 22, 23 KunstUrhG vs. Präventionsgrundsatz).
  5. **Raus aus der Isolation: Familiengemeinschaft & Kinderfreundschaften (Stufe 3 · 3 Lektionen):** Niedrigschwellige Eltern-Kontakte & das moderne Dorf (offene Treffs der Frühen Hilfen, Eltern-Kind-Gruppen, Mehrgenerationenhäuser, „Kaffee & Rohkost statt Show-Wohnung“); Kinderfreundschaften & freies Spiel außerhalb von Kita/Schule; Mehr-Familien-Rituale & wechselseitige Alltagsentlastung.
  6. **Co-Parenting, Eltern-Energie & professionelle Hilfen (Stufe 3 · 3 Lektionen):** Co-Parenting, konstruktive Konfliktlösung & inklusive Begleitung aller Familienformen (Paare, Alleinerziehende, Trennungs-/Patchworkfamilien; § 1626 BGB, § 16 SGB VIII); Parental-Burnout-Prävention nach dem BR²-Modell & Mikro-Erholungsinseln; Schutz vor sexualisierter Gewalt (Körpergrenzen, BIÖG *Trau dich!*, `0800 22 55 530`) & stigmafreie Hilfen nach realen Erreichbarkeiten (24/7: `112`, `116 117`, TelefonSeelsorge, `116 016`; Beratungszeiten: Elterntelefon `0800 111 0 550`, `116 111`, Hilfetelefon Gewalt an Männern `0800 1239900`, Frühe Hilfen/NZFH, Schreiambulanzen, § 28 SGB VIII / bke, PPD-Abklärung, § 8a SGB VIII).
- **Interaktive Labore & Visualisierungen:** Jede der 22 Lektionen enthält ein interaktives dreiteiliges Inline-SVG-Schaubild sowie eine Lektions-Werkstatt mit Live-SVG; dazu **8 übergreifende Flagship-Labore** an der fiktiven Nachbarschaft *Alex & Sam* + alleinerziehende Nachbarin *Kim* (Alters- & Bedürfnis-Kompass 0–10 J.; Schlaf- & SIDS-Sicherheits-Prüfstand mit getrennter Prüfung von Einschlaf-Ablage vs. selbstständigem Drehen & Familienbett-Invariante; Alltagskonflikt- & Co-Regulations-Prüfstand ohne „Eltern-Score“ mit Gewaltfreiheits-Invariante & real lösbarem Nachtszenario; 0-€-Spiel-, Bewegungs- & Freizeit-Baukasten mit exakten Einzelaltern, Spielformen-Repertoire & getrennter Gesamtbewegungs-/MVPA-Anzeige; Akuter Kinder- & Haushaltssicherheits-Prüfstand mit Ertrinkungs-/Knopfzellen-/StVO-Invariante; AWMF-S2k-Medien- & Sharenting-Prüfstand 0–10 J.; Gemeinschafts- & Spielverabredungs-Prüfstand; Eltern-Energie- & BR²-Ressourcen-Waage ohne persönliche Diagnostik).
- **ZAM-Kartenfokus:** Atomares elterliches Handlungs- und Schutzwissen (88 Karten, `typical_age_min: 18`, `topic_code: "etappe-<n>"`, klare Abgrenzung zu `gesunde-ernaehrung` LB 5–6, `meister-klarheit-ordnung` LB 6 und schulischen Paketen in Politik/Wirtschaft/Informatik/HSU): SIDS-Schutzregeln (inkl. Familienbett-Grenzen & Einschlafposition vs. Drehen), AASM-Schlafspannen, § 1631 Abs. 2 BGB & vollständige NZFH-Schütteltrauma-Notfallkette, autoritativer Stil & Co-Regulation, dialogisches Vorlesen, altersgenaue BIÖG-/WHO-Bewegungsrichtwerte (inkl. < 1 J. Bauchlage) & Risikospiel vs. Gefahr, stilles Ertrinken, Knopfzellen-Notfallregel (BfR), § 21 StVO vs. Fahrradhelm-Empfehlung (§ 21a StVO), U1–U9 + neue U10, AWMF-S2k-Bildschirmzeiten 0–12 J., §§ 12, 14 JuSchG & §§ 22, 23 KunstUrhG, Strategien für Familiengemeinschaften, BR²-Burnout-Modell, Schutz vor sexualisierter Gewalt und kostenfreie deutsche 24/7- vs. Beratungs-Hilfsangebote.

---

### 4.6 Fürsorge für alternde Eltern (`alternde-eltern`)

- **Bereich / Themenfeld:** Familie & Fürsorge › Alternde Eltern (`alternde-eltern`)
- **Zielgruppe:** Erwachsene
- **Vertiefter Konzept- und Auswahlplan:** [Wissenschaftliche Grundlegung, Horizontweitung, Wirksamkeitsmodell & Stoffauswahlplan](plans/2026-12-23-alternde-eltern-konzept.md)
- **Zielbild:** Alternde Eltern so begleiten, dass sie möglichst lange selbst bestimmen, Notfälle erkannt werden, Zuständigkeiten rechtzeitig geklärt sind und die Last auf mehrere Schultern verteilt bleibt, ohne die eigene Gesundheit und die eigene Kernfamilie aufzureiben.
- **Fachgrundlage:** Betreuungsrecht (§§ 1358, 1814 bis 1831 BGB), SGB XI mit dem Pflegeneuordnungsgesetz (Drucksache 727/26), PflegeZG, FPfZG, § 94 Abs. 1a SGB XII, BMG, BMJV, Zentrales Vorsorgeregister, S3-Patientenleitlinie Delir (AWMF 109-001), gesund.bund.de, Deutsche Alzheimer Gesellschaft, Stiftung ZQP, Polizeiliche Kriminalprävention sowie Cochrane-Reviews zu Delir, Stürzen, Klinikentlassung und Palliativversorgung. Die S3-Leitlinie zu pflegenden Angehörigen ist abgelaufen und wird nicht als gültiger Beleg verwendet.
- **Einordnung:** Keine Rechts- oder Pflegeberatung und keine Diagnose. Das Paket fragt keine echten Gesundheits-, Kontakt- oder Finanzdaten ab. Beträge, Punktschwellen und Fristen stehen nur in einer datierten Tabelle, weil sich das Pflegerecht 2027, 2028 und 2029 ändert; Karten fragen sie nicht ab. Widerlegte oder unbelegte Aussagen (Kinder dürften im Notfall entscheiden, Demenztest für zu Hause, Hörgeräte gegen Demenz, „24-Stunden-Pflege“ durch eine Person) werden nicht gelehrt.
- **Geplante Etappen — Variante B (6 Lernbereiche, 22 Lektionen, Vorschlag: Stufe 1 = LB 1 & LB 3 mit 8 Lektionen und verbindlichen Schutzhinweisen):**
  1. **Veränderungen und Notfälle erkennen (Stufe 1 · 4 Lektionen):** Plötzliche Verwirrtheit als Notfall; beobachten statt deuten; Vergesslichkeit, Demenz und Depression abklären; Hören, Sehen und Kontakt.
  2. **Auf Augenhöhe reden (Stufe 2 · 4 Lektionen):** Selbstbestimmung achten; Hilfe anbieten; Reden bei Demenz; Autofahren ansprechen.
  3. **Vorsorge und Ordnung (Stufe 1 · 4 Lektionen):** Vollmacht und Betreuung; Patientenverfügung und Wünsche; Notfallmappe und digitale Konten; Telefonbetrug.
  4. **Das Pflegesystem nutzen (Stufe 2 · 4 Lektionen):** Pflegegrad beantragen; Leistungen kombinieren; Beruf und Pflege; Krankenhaus und Entlassung.
  5. **Zu Hause sicher und selbstbestimmt (Stufe 3 · 3 Lektionen):** Sturz und Wohnung; Medikamente, Trinken und Hitze; wenn es zu Hause nicht mehr geht.
  6. **Eigene Grenzen, Krise und Abschied (Stufe 3 · 3 Lektionen):** Aufgaben teilen und Entlastung; Krise und Gewalt; Abschied und Trauer.
- **Interaktive Labore & Visualisierungen:** Jede Lektion erhält ein interaktives SVG-Schaubild und eine kleine Werkstatt; dazu **8 Hauptlabore** mit erfundenen Personen (*Alex & Sam* mit *Gerda*, *Kim* mit *Walter*, *Toni* mit *Ayşe* und *Mehmet*, *Renate* mit *Hilde*): Zeichen-Lotse, Vorsorge-Kompass, Anruf-Prüfstand, Gesprächswerkstatt, Pflegegrad-Rechner (alte und neue Rechtslage), Freistellungs- und Leistungsplaner, Zuhause-Check, Belastungswaage (zeigt Stunden, nie einen Gesundheitswert).
- **ZAM-Kartenfokus:** 88 Karten (`typical_age_min: 18`, `topic_code: "etappe-<n>"`) mit dauerhaftem Entscheidungswissen: Delir als Notfall, wer mit welcher Vollmacht entscheiden darf, was ein Pflegegrad misst, Rückrufregel bei verdächtigen Anrufen, Grenzen eigener Entscheidungen bei Medikamenten, Hilfewege in der Krise. Übungen gegen Stürze, FAST-Test und Hitzschlag bleiben bei `gesunder-koerper`; Abgrenzung im Konzept, Abschnitt 5.4.

---

## 5. Empfohlene Umsetzungsreihenfolge

Nach dieser Atlas-Erweiterung empfiehlt sich der schrittweise Aufbau Paket für Paket (je Paket ein eigener sauberer PR nach `AGENTS.md`). Für das erste Paket ist ein fokussierter, fachlich gut prüfbarer Kern (z. B. 1–2 Etappen mit vollständigem Labor-, Aufgaben- und ZAM-Kartenzyklus) sinnvoll, bevor der volle Umfang ausgebaut wird:

1. **`meister-klarheit-ordnung`** — konkret, unmittelbar alltagsnützlich, exzellente Labore (Pflegeetiketten, Flecken, Tagesreset) → dient gleichzeitig als Referenz-Template für die übrigen Erwachsenen-Pakete.
2. **`gesunde-ernaehrung`** — direkter Energiehebel für Einzelpersonen und Familien.
3. **`super-eltern`** — hoher praktischer Nutzen für Eltern mit Kindern, starkes Gemeinschafts- und Spiel-Konzept.
4. **`traegheit-besiegen`** — schließt die Klammer gegen Aufschieben und Scheinerholung.
5. **`gesunder-koerper`** — Schlaf, Alltagsbewegung und Rücken.
6. **`alternde-eltern`** — rundet die familiäre Verantwortung über Generationen hinweg ab.

## 6. Offene Fragen für spätere Entscheidungen

1. **Prüfstatus-Wortlaut bei Erwachsenen-Paketen (`0.n` → `1.n`):** `scripts/package-version.mjs` beschreibt Version `0.n` aktuell mit „Noch nicht von einer Lehrkraft geprüft“. Für Erwachsenen-Pakete wäre perspektivisch ein fachspezifischer Prüfbegriff (z. B. „Noch nicht fachlich geprüft“) passender. Bis zu einer eigenen Entscheidung bleibt die bestehende Versionierungslogik unverändert.
2. **Startpaket:** Vor Beginn der ersten App-Umsetzung entscheidet Thomas, ob `meister-klarheit-ordnung` oder ein anderer der sechs Lernpfade als erstes vollständiges Paket gebaut werden soll.
