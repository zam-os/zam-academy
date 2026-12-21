# Erwachsenen-Lernpfade im Weltwissen-Atlas

**Stand:** 2026-12-21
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
- **Zielbild:** Den Teufelskreis aus Arbeitsmüdigkeit, Aufschieben und Scheinerholung (Doomscrolling, Serienmarathon, Gaming, Alkohol) durchschauen, Startreibung für ungeliebte Aufgaben drastisch senken und echte Erholung in den Feierabend einbauen.
- **Fachgrundlage:** Evidenzbasierte Verhaltenspsychologie (Implementation Intentions nach Gollwitzer, Reibungs- und Gewohnheitsarchitektur, Selbstregulation), aktuelle Empfehlungen der Deutschen Hauptstelle für Suchtfragen (DHS: kein risikofreier Alkoholkonsum) sowie BZgA / BIÖG zu Alkohol und Mediennutzung, arbeitspsychologische Erholungsforschung (Detachment, aktive vs. passive Erholung).
- **Einordnung:** Serien, Spiele oder soziale Medien sind nicht pauschal schlecht — problematisch werden sie dort, wo sie bei Erschöpfung automatisch echte Regeneration verdrängen. Ebenso können Erschöpfung und Aufschieben sehr unterschiedliche Ursachen haben (von Überlastung bis zu medizinischen Faktoren); das Paket vermittelt praktische Selbstregulations-Werkzeuge und benennt nüchtern Anlaufstellen, wo professionelle Hilfe sinnvoll ist.
- **Geplante Etappen (ca. 16–20 Lektionen):**
  1. **Der Teufelskreis der Erschöpfung:** Warum Müdigkeit nach der Arbeit zu passivem Konsum statt echter Erholung zieht; Unterscheidung zwischen Betäubung/Ablenkung und echter Regeneration.
  2. **Trägheit und Aufschieben verstehen:** Emotionale Abwehr statt „Faulheit“; Startreibung minimieren, 2- und 5-Minuten-Einstieg, große Aufgaben in konkrete erste Handgriffe zerlegen.
  3. **Scheinerholung ersetzen:** Auslöserketten bei Doomscrolling, Serienmarathon, Computerspielen und Feierabend-Alkohol erkennen; Umgebung umgestalten (Reibung erhöhen für Ablenkung, senken für gute Handlungen); Wenn-Dann-Pläne bauen.
  4. **Feierabend-Übergang & Wochenrhythmus:** Kurze Übergangsrituale nach der Arbeit, realistische Tages- und Wochenplanung mit Puffer, Rückfälle sachlich korrigieren statt „alles verloren“-Denken.
- **Interaktive Labore & Visualisierungen:**
  - *Energie- & Erholungs-Simulator:* Zeigt über eine interaktive SVG-Kurve, wie 60 Minuten Scheinerholung (z. B. Scrollen + spätes Bier) vs. 15 Minuten Übergang + aktive Entspannung Schlafqualität und nächsten Arbeitstag verändern.
  - *Reibungs- & Startschwellen-Werkstatt:* Aufgaben in atomare 3-Minuten-Starts zerlegen und Umgebungsreibung live verstellen.
  - *Wenn-Dann-Plan-Werkstatt:* Fallbasierte Konstruktion konkreter Auslöser-Reaktions-Ketten.
- **ZAM-Kartenfokus:** Abrufbare Entscheidungsregeln (Erkennungsmerkmale von Scheinerholung, Aufbau eines wirksamen Wenn-Dann-Plans, Reibungsprinzip, typische Prokrastinations-Fallen).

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
- **Zielbild:** Schlaf, Alltagsbewegung, Grundkraft und Rückengesundheit trotz Vollzeitjob und Familienverpflichtungen verlässlich erhalten, damit Körper und Energie über Jahre tragfähig bleiben.
- **Fachgrundlage:** WHO-Leitlinien für körperliche Aktivität und sitzendes Verhalten (2020), Deutsche Gesellschaft für Schlafforschung und Schlafmedizin (DGSM), evidenzbasierte Trainings- und Ergonomiegrundlagen (Bundeszentrale für gesundheitliche Aufklärung / BIÖG).
- **Geplante Etappen (ca. 14–18 Lektionen):**
  1. **Schlaf als wichtigster Energiespeicher:** Schlafdruck (Adenosin) und innere Uhr (Tageslicht, feste Aufstehzeit); realer Einfluss von Koffein, Alkohol und hellem Bildschirmlicht auf Einschlafen und Tiefschlaf.
  2. **Alltagsbewegung ohne Zeitfresser:** Die WHO-Richtwerte (150–300 Min. moderate Aktivität + 2× Muskelkräftigung/Woche) realistisch im Alltag zusammensetzen (Wege, Treppen, Bewegungs-Snacks, aktive Familienzeit).
  3. **Grundkraft & starker Rücken:** Warum langes Sitzen und häufiges Tragen (Kinder, Einkäufe) Beschwerden fördern; grundlegende Bewegungsmuster (Heben, Rumpfstabilität, Zug/Druck, Schulter- und Hüftmobilität) in kurzen Einheiten zu Hause.
  4. **Belastung, Regeneration & Vorsorge:** Zeichen von Überlastung früh erkennen, Erkältungs-/Krankheitspausen respektieren, Vorsorge und ärztliche Abklärung nicht aus Trägheit aufschieben.
- **Interaktive Labore & Visualisierungen:**
  - *Schlaf- & Regenerations-Modell:* Interaktiver Regler für Aufstehzeit, Morgenlicht, letzten Kaffee, Alkohol und Bildschirmzeit mit SVG-Verlauf von Schlafdruck und Schlafqualität.
  - *WHO-Wochen-Bewegungsbudget:* Maßstäbliche SVG-Balken für Ausdauer- und Kraftminuten durch konkrete Alltagsbausteine.
  - *Hebemechanik- & Rücken-Schaubild:* Interaktive SVG-Hebelgrafik (nah am Körper vs. ausgestreckte Arme / gebeugter Rücken).
- **ZAM-Kartenfokus:** WHO-Bewegungsrichtwerte, Halbwertszeit von Koffein, Wirkung von Alkohol auf Schlafphasen, Grundregeln ergonomischen Hebens und sinnvoller Belastungssteigerung.

---

### 4.5 Super-Mom / Super-Dad (`super-eltern`)

- **Bereich / Themenfeld:** Familie & Fürsorge › Elternschaft & Kinder (`elternschaft`)
- **Zielgruppe:** Eltern & Familien
- **Zielbild:** Die kindliche Entwicklung und altersgerechte Bedürfnisse sicher im Blick behalten, entwicklungsfördernde Spiele und kostengünstige Freizeitideen parat haben und aktiv Gemeinschaft mit anderen Familien aufbauen, damit Kinder auch außerhalb von Kita und Schule echte Freundschaften erleben.
- **Fachgrundlage:** Nationales Zentrum Frühe Hilfen (NZFH), BZgA / BIÖG (`kindergesundheit-info.de`), entwicklungspsychologische Grundlagen (Bindung, freies Spiel, Selbstwirksamkeit), SCHAU HIN! / klicksafe für altersgerechte Medienbegleitung.
- **Geplante Etappen (ca. 18–22 Lektionen):**
  1. **Entwicklung & Bedürfnisse nach Alter:** Überblick über zentrale Entwicklungsfenster (Kleinkind 1–3, Kita-Alter 3–6, Grundschulalter 6–10): Bindung & Sicherheit, Autonomie („Selber machen“), Bewegungsdrang, Schlaf, emotionale Co-Regulation.
  2. **Spiele, die Entwicklung & Zusammenhalt stärken:** Warum freies Spiel und gemeinsames Tun wertvoller sind als teures Spezialspielzeug; konkrete Spiel- und Mitmach-Repertoires (Bewegung, Sprache/Vorlesen, Bauen, Rollenspiel, Kooperationsspiele, Alltagsbeteiligung in Küche & Haushalt).
  3. **Starke Freizeit ohne teure Events:** Ideen-System für Nachmittage und Wochenenden mit 0 € oder kleinem Budget (Natur-Entdeckungen, Stadtteil/Bibliothek, einfache Mikro-Abenteuer, Wetter-Alternativen) — und warum teure Konsum-Events oft Überreizung statt Verbindung erzeugen.
  4. **Raus aus der Isolation — Familiengemeinschaft bauen:** Warum isolierte Kernfamilien schneller ausbrennen; niedrigschwellig Kontakt zu anderen Eltern knüpfen (Spielplatz, Kita, Nachbarschaft), unkomplizierte Treffen ohne Perfektionsdruck („Kaffee & Rohkost statt Show-Wohnung“), wechselseitige Alltagsentlastung und Kinderfreundschaften außerhalb der Kita pflegen.
  5. **Klarheit, Grenzen & eigene Eltern-Energie:** Zugewandte Grenzen ohne Machtkampf, altersgerechte Bildschirm-Regeln als Schutz vor Dauerstreit, Zusammenarbeit der Eltern/Bezugspersonen und eigene Erholungsinseln sichern.
- **Interaktive Labore & Visualisierungen:**
  - *Alters- & Bedürfnis-Kompass:* Interaktive SVG-Entwicklungsachse (1–10 Jahre), die zentrale Bedürfnisse, typische Konfliktfelder, Spielimpulse und Medien-Orientierung je Altersstufe sichtbar macht.
  - *0-€-Freizeit- & Spiel-Werkstatt:* Filter nach Alter, Wetter, Gruppengröße (1 Familie vs. mehrere Familien) und eigenem Energielevel der Eltern — liefert konkrete Spiel- und Aktivitätsideen inklusive Entwicklungsnutzen.
  - *Gemeinschafts- & Fallwerkstatt:* Realistische Alltagsszenarien (z. B. „Auf dem Spielplatz ins Gespräch kommen“, „Nachmittag ohne Bildschirm überbrücken“, „Andere Familie einladen trotz unperfekter Wohnung“).
- **ZAM-Kartenfokus:** Entwicklungsbedürfnisse je Altersstufe, Spielformen und ihr Entwicklungsbeitrag, Grundprinzipien der Co-Regulation, konkrete Strategien zum Aufbau von Eltern- und Familiennetzwerken, Orientierungswerte für kindgerechte Medienzeiten.

---

### 4.6 Fürsorge für alternde Eltern (`alternde-eltern`)

- **Bereich / Themenfeld:** Familie & Fürsorge › Alternde Eltern (`alternde-eltern`)
- **Zielgruppe:** Erwachsene
- **Zielbild:** Alternde Eltern frühzeitig, respektvoll und gut organisiert begleiten — ohne erst in der akuten Krise überfordert zu sein und ohne dabei die eigene Gesundheit und die eigene Kernfamilie aufzureiben.
- **Fachgrundlage:** Bundesministerium für Gesundheit (BMG — Pflegeleistungen & Pflegegrade), Bundesministerium der Justiz und für Verbraucherschutz (BMJV — Betreuungsrecht, Vorsorgevollmacht, Patientenverfügung), Bundesarbeitsgemeinschaft der Seniorenorganisationen (BAGSO), kommunale Pflegestützpunkte.
- **Geplante Etappen (ca. 14–16 Lektionen):**
  1. **Veränderungen früh und achtsam erkennen:** Zwischen normalem Altern und Unterstützungsbedarf unterscheiden (Mobilität, Sturzrisiko, Ernährung/Trinken, Medikation, Hör-/Sehverlust, soziale Vereinsamung); Autonomie so lange wie möglich bewahren.
  2. **Gespräche auf Augenhöhe führen:** Den sensiblen Rollenwechsel zwischen erwachsenem Kind und Eltern meistern; schwierige Themen (Hilfe im Haushalt, Wohnsicherheit, Autofahren, Vorsorge) ohne Bevormundung ansprechen.
  3. **Vorsorge & Ordnung vor dem Ernstfall:** Unterschied und Zusammenspiel von Vorsorgevollmacht, Betreuungsverfügung und Patientenverfügung (Überblick ohne Rechtsberatung); Aufbau einer aktuellen Notfall- und Dokumentenmappe (Medikamentenplan, Ärzte, Versicherungen, Kontakte).
  4. **Pflegesystem, Entlastung & eigene Grenzen:** Überblick über Pflegegrade, Pflegegeld, Pflegesachleistungen, Entlastungsbetrag, Verhinderungs- und Kurzzeitpflege; kostenlose Beratung (Pflegestützpunkte) nutzen; Verantwortung im Umfeld/unter Geschwistern teilen und die eigene Belastbarkeit in der „Sandwich-Generation“ schützen.
- **Interaktive Labore & Visualisierungen:**
  - *Vorsorge- & Dokumenten-Kompass:* Interaktive SVG-Übersicht, welche Verfügung in welcher Situation greift (Unfall/Handlungsunfähigkeit vs. medizinische Behandlung vs. gerichtliche Betreuung).
  - *Sandwich-Belastungswaage:* Maßstäbliche SVG-Waage für Wochenstunden (Erwerbsarbeit, Kinder, Elternhilfe, eigene Erholung) — zeigt, wann Entlastungsleistungen und Aufgabenteilung zwingend werden.
  - *Gesprächs- & Pflegesystem-Fallwerkstatt:* Konkrete Situationen (z. B. nach einem Krankenhausaufenthalt, abwehrende Reaktion der Eltern, Auswahl passender Entlastungsangebote).
- **ZAM-Kartenfokus:** Abgrenzung Vorsorgevollmacht / Betreuungsverfügung / Patientenverfügung, Kernleistungen der Pflegeversicherung (Pflegegeld, Sachleistung, Entlastungsbetrag, Verhinderungspflege), erste Anlaufstellen, zentrale Gesprächsprinzipien.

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
