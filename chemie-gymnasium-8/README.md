# Chemie 8 Gymnasium · ZAM Academy

Chemie für die 8. Klasse des bayerischen Gymnasiums nach LehrplanPLUS. Chemie
beginnt in Jahrgangsstufe 8 nur im **naturwissenschaftlich-technologischen
Gymnasium (NTG)**; alle Lektionen gehören deshalb zum Lernpfad NTG, einschließlich
der Inhalte des Profilbereichs. Die App wird unter
`https://academy.zam-os.org/chemie-gymnasium-8/` veröffentlicht.

## Lernpfad

**39 Lektionen in vier Etappen**, eine Etappe je Lernbereich, jede mit eigener
Akzentfarbe.

| Etappe | Lektionen | LehrplanPLUS |
| --- | --- | --- |
| 1 Wie Chemiker denken und arbeiten | Gefahrstoffe, Erkenntnisweg und Protokoll, Modelle und Fachsprache, Quellen und Bewerten | C8 LB 1 (integriert) |
| 2 Stoffe und ihre Eigenschaften | Kenneigenschaften, Kenneigenschaften messen, Teilchenmodell, Gemischarten, Trennverfahren, Gasnachweise, Luft und Linde-Verfahren, Gehalt bestimmen, Indikatoren | C8 LB 2 (ca. 23 Std.) |
| 3 Chemische Reaktion | Stoff- und Energieumsatz, exotherm und endotherm, Aktivierung und Katalyse, Dalton, Massenerhaltung, Element/Verbindung/Gemisch, Periodensystem, Bindungsenergie, Volumengesetz und Avogadro, Gaswägung, Massenspektrometer, Molekülformeln und Namen, Reaktionsgleichungen, Stoffmenge und molare Masse, molares Volumen, Stoffumsatz, Alkane, Energieträger, Kalorimetrie | C8 LB 3 (ca. 36 Std.) |
| 4 Chemische Verbindungen und ihre Eigenschaften | Reibungselektrizität und Leitfähigkeit, Elektronengasmodell, molekulare und ionogene Verbindungen, Salzformeln mit Molekül-Ionen, Salzeigenschaften und Ionenwanderung, Ionennachweise, Kern-Hülle-Modell | C8 LB 4 (ca. 25 Std.) |

Jede Lektion hat eine Erklärung mit Beispiel, einen Merksatz und Begriffe für
die Merksätze-Übersicht, einen Schnellcheck, ein Labor mit Zeichnung und drei
oder mehr Laboraufträgen (keiner zu Beginn erfüllt) sowie zwei
Aufgabengeneratoren: Level 1 geführt mit Hinweis, Level 2 als Transferaufgabe.
Rechenaufgaben geben bei typischen Fehlern gezielte Hinweise. Eine Lektion ist
abgeschlossen nach Schnellcheck, allen Laboraufträgen und drei richtigen
Aufgaben auf Level 1.

Lektionen mit Inhalten des Profilbereichs tragen den Zusatz „mit Profilbereich“
(Kenneigenschaften messen, Luft und Linde-Verfahren, Indikatoren,
Massenerhaltung, Volumengesetz, Kalorimetrie, Metalle, Salzformeln,
Salzeigenschaften, Ionennachweise).

## Modelle und Grenzen

Die Labore sind digitale Schulmodelle, keine Anleitung für Experimente ohne
Aufsicht.

- Atome und Ionen haben in allen Zeichnungen feste Farben (H weiß, O rot,
  C grau, N blau, Cl grün, S gelb; Kationen orange, Anionen hellblau,
  Elektronen gelb).
- Dichten, Schmelz- und Siedetemperaturen, Heizwerte und Atommassen sind
  gerundete Tabellenwerte. Die Kohlenstoffdioxid-Bilanz der Energieträger
  wird aus der Reaktionsgleichung berechnet.
- Als Modellwerte gekennzeichnet sind die Temperaturen im Linde-Labor, die
  Waagenanzeigen im Massenerhaltungslabor, die Energien im Energiediagramm,
  die Energieeinheiten im Katalyselabor und der Wirkungsgrad der
  Kalorimeteraufbauten.
- Gasvolumen beziehen sich auf Normbedingungen (0 °C, 1013 hPa,
  Vₘ = 22,4 l/mol).
- Die Pfeillängen im Labor zum Spalten und Bilden von Bindungen sind nach
  Tabellenwerten mittlerer Bindungsenergien gezeichnet; Zahlen zeigt das Labor
  nicht, weil Bindungsenergien kein Inhalt von C8 sind.
- Das Massenspektrometer ist ein einfaches Modell (Feldstärke wächst mit
  der Wurzel der Masse); Isotope kommen erst in Chemie 9 und fehlen deshalb.
- Energiestufenmodell, Edelgasregel, Elektronenübergänge, Valenzstrichformeln
  und Reaktionsenthalpie ΔH gehören zu Chemie 9 (NTG) und sind nicht
  vorgezogen. Energetik nutzt die innere Energie Eᵢ und ΔEᵢ.

Die App läuft lokal ohne Konto und ohne Fremdanfragen. Der Lernstand liegt unter
`chemie_gym8_academy_progress_v1`, das Farbschema unter `chemie_gym8_theme` im
Browser.

## Die ZAM-Zelle

`cell.json` ist die einzige Kartenquelle: **39 Atome, 117 Karten** (78 Karten
mit Schnellprüfung und je zwei begründeten Ablenkern, 39 Synthesekarten). Die
156 ULIDs wurden einmalig erzeugt und stehen mit den 39 Lektionsankern in
`tests/fixtures/public-contract.json`. Jede Karte verlinkt ihre Lektion
(`#lesson=<id>`). Damit die Karten mehrfach genutzt werden können, bindet
jedes Atom an `lehrplanplus-bayern`, Gymnasium, Jahrgangsstufe 8 **ohne Track**
und zusätzlich an Jahrgangsstufe 9 mit den Tracks HG, SG, MuG, WWG und SWG,
die C8 LB 1 bis 4 dort lernen (gleiche Lernbereichsnummer). Lernende dieser
Ausbildungsrichtungen landen dann in der NTG-Lektion der Klasse 8; Thomas hat
das am 28.11.2026 ausdrücklich so gewünscht.

Die Zuordnung zu drei alten Zellen aus zam-os/zam ist **freigegeben**
(`replaces-de-by.json`, `approved: 2026-11-28`): drei Karten tragen
`replaces`, neun alte Karten bleiben aktiv, keine `retired_items`.
`scripts/validate-migration.mjs` prüft die Übernahme in CI. Einzelheiten in
[`docs/chemie-gymnasium-8-coverage.md`](../docs/chemie-gymnasium-8-coverage.md).

## Entwicklung

```bash
npm ci
npm run dev          # Port 5307
npx tsc --noEmit
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Chemie-8-Gymnasium-offline.zip
```

## Quellen

- [LehrplanPLUS Chemie 8 (NTG), Gymnasium](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/chemie), geprüft am 28.11.2026; alle 32 Kompetenzerwartungen und 48 Inhalte stehen wörtlich in `coverage.json`.
