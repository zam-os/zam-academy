# Chemie 8 Gymnasium: Lehrplanabgleich und Kartenzuordnung

Stand 28.11.2026. Paket [`chemie-gymnasium-8/`](../chemie-gymnasium-8/).

## Quelle und Ausbildungsrichtungen

LehrplanPLUS Gymnasium, Fachlehrplan „Chemie 8 (NTG)“:
https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/chemie

Die Seite wurde am 28.11.2026 direkt geladen (HTTP 200, Browser-User-Agent).
SHA-256 der geladenen Seite: `946d9de501ba59ce61b05195cbbb6893e3fbb5d4df466d32a0e7186bd8f5494d`
(`curriculum_sha256` in `coverage.json`).

- Chemie 8 gibt es am Gymnasium **nur im NTG**. Die anderen
  Ausbildungsrichtungen (HG, SG, MuG, WWG, SWG) beginnen in Jahrgangsstufe 9
  mit „Chemie 9 (HG, SG, MuG, WWG, SWG)“
  (`/fachlehrplan/gymnasium/9/chemie/ch`); deren LB 2 bis 4 tragen dieselben
  Titel wie C8 LB 2 bis 4. Ein späteres Chemie-9-Paket für diese
  Ausbildungsrichtungen kann auf diesem Paket aufbauen.
- Jede Lektion trägt `tracks: ["NTG"]`, jedes Atom bindet `track: "NTG"`.
- Profilbereich: In LB 2 sind 8, in LB 3 12 und in LB 4 8 der Richtstunden
  für den Profilbereich vorgesehen. Die zehn mit „Profil:“ markierten Inhalte
  sind abgedeckt; die betreffenden Lektionen tragen im Label den Zusatz „mit
  Profilbereich“.

## Prüfung der Abdeckung

`coverage.json` enthält

- alle **32 Kompetenzerwartungen** (LB 1: 11, LB 2: 5, LB 3: 8, LB 4: 8) mit
  Lektionen, Nachweis und Status (`implemented` oder `supported`),
- alle **48 Inhalte zu den Kompetenzen** (davon 10 „Profil:“) mit Lektionen,
- die drei Absätze „weitere Vorschläge für den Profilbereich“ mit einer Notiz,
  was davon enthalten ist.

Wörtlichkeit geprüft mit einem Skript, das jeden Eintrag (Leerraum
normalisiert) im Text der geladenen Seite sucht: **80 Zeilen, 0 nicht
gefunden**; mit den drei ebenfalls wörtlich übernommenen Vorschlägen für den
Profilbereich sind es 83 Einträge, 0 nicht gefunden. Die Seite enthält zwei Satzfehler, die wörtlich übernommen sind:
„… quantitativer Zusammenhänge alles klar (z. B. …“ (LB 1) und „Eisen-Ionen,
alphamilien ggf. weitere“ (LB 4).

`supported` statt `implemented` steht bei allen fünf Kompetenzerwartungen,
deren Kern das eigene Experimentieren oder Recherchieren ist: drei aus LB 1
(angeleitete Experimente durchführen, hypothesengeleitet planen, recherchieren
und abwägen), „ermitteln experimentell und rechnerisch den Gehalt …“ (LB 2)
und „weisen Ionen experimentell nach …“ (LB 4). Das Paket übt Planung,
Rechnung, Auswertung und Bewertung an Fällen und Modellen; das Experiment
selbst bleibt im Unterricht. Die übrigen 27 Zeilen sind `implemented`.

## Vorlage

Die Standardtabelle in `AGENTS.md` nennt für Chemie `physik-realschule-10`
und `chemie-realschule-9`. Gebaut wurde aus `chemie-realschule-8`: gleiche
Jahrgangsstufe, größte inhaltliche Überschneidung (Teilchenmodell,
Trennverfahren, Gasnachweise, Massenerhaltung, Stoffumsatz, Alkane, Ionengitter,
Rutherford) und dieselbe Lektionsform (HTML-Erklärung, Schnellcheck mit zwei
Optionen, Labore mit Zielen, zwei Generatoren). Übernommen sind die App-Hülle,
die Labor-Engine und drei Rechengeneratoren (molare Masse, Stoffmenge und
molares Volumen, Stoffumsatz); alle Lektionstexte sind neu.

## Track-Bindung

Alle Lektionen tragen `tracks: ["NTG"]`, alle Atome `track: "NTG"`, weil der
Fachlehrplan „Chemie 8 (NTG)“ nur für das NTG gilt. Die anderen
Ausbildungsrichtungen lernen C8 LB 2 bis 4 erst in Chemie 9; ein späteres
Paket für sie kann die Atome dieser Zelle als Voraussetzungen nutzen oder ihre
Bindung erweitern. Diese Zielgruppenentscheidung ist im PR als Frage an
Thomas gestellt.

## Abgrenzung zu den Nachbarstufen

- **Wiederholung:** Dichte ρ = m / V aus Natur und Technik 7 (Schwerpunkt
  Physik, `physik-gymnasium-7`), in der Lektion als Wiederholung genannt.
- **Nicht vorgezogen (Chemie 9 NTG):** Energiestufenmodell,
  Ionisierungsenergie, Isotope, gekürztes Periodensystem mit Hauptgruppen und
  Valenzelektronen, Edelgasregel, Redoxreaktionen als Elektronenübergang,
  Valenzstrichformeln, Elektronegativität, zwischenmolekulare Kräfte.
- **Nicht im C8-Lehrplan:** Reaktionsenthalpie ΔH (Energetik mit Eᵢ und ΔEᵢ),
  Konzentration c = n / V, Brønsted-Säuren, pH-Werte.
- Benennung wie im LehrplanPLUS ohne Vokalausfall: „Kohlenstoffmonooxid“,
  „Distickstoffpentaoxid“.

## Lektionen je Lernbereich

| LB | Lektionen |
| --- | --- |
| 1 | `gefahrstoffe`, `erkenntnisweg`, `modelle-fachsprache`, `quellen-bewerten` |
| 2 | `stoffeigenschaften`, `kenneigenschaften-messen`, `teilchenmodell`, `reinstoffe-gemische`, `trennverfahren`, `gasnachweise`, `luft-gasverfluessigung`, `gehalt-bestimmen`, `indikatoren` |
| 3 | `stoff-energie-umsatz`, `exo-endotherm`, `aktivierung-katalyse`, `dalton-atommodell`, `massenerhaltung`, `element-verbindung-gemisch`, `periodensystem`, `bindungsenergie`, `volumengesetz-avogadro`, `gaswaegung-atommasse`, `massenspektrometrie`, `molekuelformeln-namen`, `reaktionsgleichungen`, `stoffmenge-molare-masse`, `molares-volumen`, `stoffumsatz`, `alkane-verbrennung`, `energietraeger`, `kalorimetrie` |
| 4 | `leitfaehigkeit`, `metallbindung`, `molekuel-ionengitter`, `salzformeln`, `salzeigenschaften`, `ionennachweise`, `kern-huelle` |

## Bestehende ZAM-Karten: Vorschlag ohne Freigabe

Quelle: `zam-os/zam`, Commit `c92f4e383385ee487cd8b30f73b3bf3cb27b0860`,
`tests/fixtures/curriculum/`. Byte-genaue Kopien liegen in
`chemie-gymnasium-8/tests/fixtures/`, ihre SHA-256 in
[`replaces-de-by.json`](../chemie-gymnasium-8/replaces-de-by.json).

Übernommen in den Abgleich:

- `de-by:gymnasium-8-chemie-stoffe-reaktionen-atommodelle-rutherford`
- `de-by:gymnasium-8-chemie-pse-ionenbindung-elektronenpaarbindung`
- `de-by:gymnasium-9-chemie-stoechiometrie-saeuren-basen-protolyse`
  (Nachbarstufe: Die Avogadro-Konstante lehrt der LehrplanPLUS in C8 LB 3.)

Nicht übernommen: `de-by:gymnasium-9-chemie-redoxreaktionen-oxidationszahlen-elektrochemie`
(Redox ist Chemie 9 NTG LB 3). Kein anderes Paket bildet diese Zellen bisher ab.

Status: `"proposal-only"`, `"approved": null`. Die Zelle deklariert weder
`replaces` noch `retired_items`; nach einer Freigabe folgt eine neue
Zellversion mit den `replaces` der A-Zeilen.

| Kategorie | Anzahl | Vorschlag |
| --- | --- | --- |
| A | 3 | Nachfolgekarte soll nach Freigabe `replaces` erhalten |
| B | 0 | – |
| C | 9 | `keep-active`: Inhalte von Chemie 9/10 oder Sammelaufgaben ohne einzelnen Nachfolger |

| Altes Item | Kat. | Nachfolger | Begründung (kurz) |
| --- | --- | --- | --- |
| `01K8G8E…J01` exotherm | A | `c8g-exotherm-begriff` | gleicher Abruf „exotherm“; alte Frage nennt zusätzlich ΔH < 0 |
| `01K8G8E…J02` Reaktion, Energetik (Synthese) | C | – | Sammelaufgabe mit ΔH, in mehrere Karten aufgeteilt |
| `01K8G8E…J03` Rutherford | A | `c8g-rutherford-erkenntnis` | gleiche Schlussfolgerung aus dem Streuversuch |
| `01K8G8E…J04` Atommodelle (Synthese) | C | – | enthält Isotope (Chemie 9) |
| `01K8G8F…J01` Edelgase | C | – | Edelgasregel ist Chemie 9 |
| `01K8G8F…J02` Schalenmodell, Ionenbindung (Synthese) | C | – | Chemie 9 |
| `01K8G8F…J03` Fluor, Elektronegativität | C | – | Chemie 9 |
| `01K8G8F…J04` Elektronenpaarbindung (Synthese) | C | – | Chemie 9 |
| `01K8G9E…J01` Avogadro-Konstante | A | `c8g-avogadro-konstante` | gleicher Abruf; Zelle der Nachbarstufe |
| `01K8G9E…J02` Stöchiometrie (Synthese) | C | – | enthält c = n / V, kein einzelner Nachfolger |
| `01K8G9E…J03` Brønsted-Säure | C | – | Chemie 10 |
| `01K8G9E…J04` Brønsted, pH (Synthese) | C | – | Chemie 10 |

Offene Fragen an Thomas:

1. Gehört die Grade-9-Zelle zur Stöchiometrie mit ihrer Karte J01
   (Avogadro-Konstante) in diese Zuordnung?
2. Ist J01 der Grade-8-Zelle trotz des Zusatzes „ΔH < 0“ in der alten Frage
   eine A-Zeile?
3. Sollen die C-Karten aktiv bleiben, bis ein Chemie-9-Paket sie übernimmt,
   oder schon jetzt per `retired_items` stillgelegt werden?
