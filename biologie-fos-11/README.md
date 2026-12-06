# Biologie 11 Fachoberschule · ZAM Academy (ABU)

Interaktive Lernanwendung und ZAM-Lernzelle für **Biologie in Jahrgangsstufe 11 der Fachoberschule (FOS Bayern, Ausbildungsrichtung Agrarwirtschaft, Bio- und Umwelttechnologie — ABU)** nach dem aktuellen [LehrplanPLUS FOS 11 Biologie (ABU)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/biologie/abu).

## Inhalt und Umfang

- **34 Lektionen** in 8 Lernbereichen (LB 1 bis LB 8, vollständig auf die 47 Kompetenzerwartungen des Fachlehrplans FOS 11 ABU abgebildet: 31 direkt umgesetzt, 16 mit Experimentier-/Schulpraxisbezug unterstützend begleitet)
- **34 interaktive Entdeckerbilder** (Inline-SVG mit je 4 auswählbaren Teilgruppen)
- **16 Live-Modelle (Labore)** mit echtzeitaktualisierten SVG-Grafiken und je 3 überprüfbaren Erkundungszielen: Versuchsplan, Selektionsdruck, Membrantransport, Osmose, Bakterienwachstum, Mikrobenwachstum & Hygiene, Proteinfaltung, Ernährungsbilanz, Zellzyklus, DNA-Replikation (Meselson-Stahl), Immunantwort, AB0/Rhesus-Blutgruppen, Biostatistik & Fehlerbalken, Fotosynthese-Faktoren, Blattpigment-Absorption, Saprobienindex
- **68 zweistufige Übungsaufgaben** (Stufe 1 angeleitet, Stufe 2 Transfer/Rechenaufgabe mit deutscher Zahlenformatierung, echtem Minuszeichen `−` und gezielten Fehlerrückmeldungen)
- **Nachschlagewerk (Glossar / Übersicht)** zu Zellbiologie, Mikroorganismen, Biomolekülen, Immunologie, Botanik und Ökologie sowie **16 geprüfte Fachquellen**
- **ZAM-Zelle** (`cell.json`): 34 Atome (`school_type: "fos"`, `grade: 11`, `subject: "biologie"`, `track: "ABU"`) und 102 Lernkarten (je 2 × `tier1_fast` und 1 × `tier2_synthesis`) mit 136 eindeutigen ULIDs; keine historischen `de-by`-FOS-Karten vorhanden (daher keine `replaces-de-by.json`)

## Paketstatus

- **Version:** `0.0` (`publication.json`: `"status": "ready"`, `"version": "0.0"` — Lehrkraftprüfung offen)
- **Fortschrittsspeicher:** `localStorage` unter `biologie_fos11_academy_progress_v1` (Theme: `biologie_fos11_theme`), vollständig offline ohne Drittanbieter-Requests oder fremde Video-Einbettungen

## Entwicklung & Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

- Lokaler Entwicklungsserver: `npm run dev` (Port `5356`, Base-Pfad `/biologie-fos-11/`)
- Offline-Paket: `release/ZAM-Academy-Biologie-11-FOS-offline.zip` mit den Starter-Skripten für macOS, Linux und Windows
- Headless-Browser- und Screenshot-Prüfung: `node scripts/verify-browser.mjs` (optional `BROWSER_QA_DIR=<pfad>`)
- Lehrplan-Abgleich gegen gespeicherten HTML-Snapshot (`tests/fixtures/curriculum.html.gz`): `node scripts/check-curriculum.mjs`
