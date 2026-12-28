# Latein 6 (2. Fremdsprache) · Gymnasium Bayern

Ein Lernpaket der ZAM Academy für **Latein als zweite Fremdsprache** in Jahrgangsstufe 6 am bayerischen Gymnasium unter [https://academy.zam-os.org/latein-gymnasium-6-l2/](https://academy.zam-os.org/latein-gymnasium-6-l2/), erstellt nach dem [amtlichen LehrplanPLUS Bayern](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/latein/2-fremdsprache) (geprüft am 25. November 2026).

Das Paket beginnt im ersten Lernjahr bei null und führt mit Iulia und Quintus durch ein wachsendes Rom in acht Etappen (`Porta Rōmāna` bis `Capitōlium`): 40 Lektionen in jeweils fünf kurzen Schritten (*Entdecken*, *Verstehen*, *Werkstatt*, *Üben*, *Zeigen*), 40 unmittelbar reagierende Szenen, 120 Werkstatt-Runden, 16 aus getesteten Regeln erzeugte Formentabellen, eine Aufgabenreihe je Lektion mit vier Pflichtaufgaben (mit Tipp) und zwei schwereren freiwilligen Bonusaufgaben ohne Tipp (240 Aufgaben gesamt), zwei Lautlese-Lektionen (*Aussprache* und *Herakles & Aeneas*), ein freier Schreibschritt mit freiwilligem Extra sowie 120 verknüpfte ZAM-Karten. `coverage.json` weist alle 57 Kompetenzerwartungen wortgetreu gegen die gespeicherte Lehrplanseite nach.

## Etappen & Themen

- **1 · Stadttor (*Porta Rōmāna*) — Salve! Lautung, Wortschatz & Brücken**: Pänultima-Betonung (mit Lautlesen), Sachfelder & Wortfamilien, mehrdeutige Wörter im Kontext, Wortbildung (Präfixe/Suffixe), Sprachbrücken und Abkürzungen.
- **2 · Forum (*Forum Rōmānum*) — Nomina, Kasus & Zahlen**: 1.–3. Deklination inklusive i-Stämmen, KNG-Kongruenz, Personal-/Reflexivpronomina (`suus`/`sē` vs. `eius`), Kardinalia/Ordinalia 1–12 und römische Zahlen.
- **3 · Circus (*Circus Maximus*) — Verben & alle 6 Aktiv-Tempora**: Präsens und Imperativ I, Imperfekt, sechs Perfektarten, Plusquamperfekt, Futur I und II sowie die Sonderverben `esse`, `posse`, `velle`, `nōlle`, `mālle`, `īre`.
- **4 · Senatshalle (*Cūria*) — Satzbau, Kasusfunktionen & Nebensätze**: Satzglieder, Dativus possessivus und Genitiv/Akkusativ, Ablativfunktionen und Präpositionen, Adverbialsätze im Indikativ, Relativpronomen und relativer Satzanschluss.
- **5 · Bibliothek (*Bibliothēca*) — AcI & Übersetzungsmethodik**: Aktiver AcI (Grundbau, Gleichzeitigkeit und Vorzeitigkeit mit `-isse`), Konstruktions- und Abfragemethode, Fehleranalyse, Textaufbau und Lernorganisation.
- **6 · Aquädukt (*Aquaeductus*) — Rom, Italien & Pompeji**: Interaktive Rom- und Italien-Karten (`Magna Graecia`), Großbauten mit Rundbögen, Vesuvausbruch 79 n. Chr. (Plinius d. J.), Kunst und Rezeption.
- **7 · Schule (*Lūdus*) — Geschichte & Alltag in Rom**: Gründung und Königszeit (753–509 v. Chr., Vergil/Livius), frühe Republik und Ständekämpfe, *pietās*, *familia* und *tria nōmina*, Sklaven, Gladiatoren, Kleidung, Schule und Kalender.
- **8 · Kapitol (*Capitōlium*) — Religion & Mythos**: Römische Religion (*dō ut dēs*, Außenaltar, Auspizien), die zwölf Olympier, Tod und Unterwelt, Trojanischer Krieg und Odysseus, Herkules und Aeneas (mit Lautlesen).

## Nutzung & Offline-Paket

Öffne `dist/index.html` oder entpacke `release/ZAM-Academy-Latein-Gymnasium-6-L2-offline.zip` mit den Startskripten für Windows, macOS und Linux. Alle Lektionen laufen lokal ohne Server und ohne externe Netzanfragen; Fortschritte (inklusive alter v0.0-Lernstände und `&level=`-Links) bleiben unter `latein_gym6_l2_academy_progress_v1` im Browser.

## Entwicklung und Prüfung

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run package:zip
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
node scripts/verify-browser.mjs
```

Für einen lokalen Entwicklungsserver nutzt `npm run dev` Port `5284`.

## Zelle & Abgrenzung zu Klasse 7

Alle 120 Lernkarten liegen ausschließlich in `cell.json`; die 160 ULIDs (40 Atome + 120 Items) sind in `tests/fixtures/public-contract.json` festgeschrieben. Passiv, Partizipien (PPA/PPP, PC, Ablativus absolutus), Konjunktiv sowie die 4./5. Deklination gehören in Latein 7 (L2) und bleiben hier außen vor.

Die Altbestand-Inventur in `replaces-de-by.json` liegt als `proposal-only` (`approved: null`) vor; `cell.json` enthält keine `replaces`- oder `retired_items`-Einträge. Siehe [Abdeckungs- und Bestandsdokumentation](../docs/latein-gymnasium-6-l2-coverage.md).
