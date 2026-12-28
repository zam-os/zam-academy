# Latein 6 (1. Fremdsprache) · Gymnasium Bayern

Ein ZAM-Academy-Lernpaket für Latein als 1. Fremdsprache in Jahrgangsstufe 6 (2. Lernjahr) am bayerischen Gymnasium, erstellt nach dem [offiziellen LehrplanPLUS-Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/latein/1-fremdsprache) (abgerufen und geprüft am 24. November 2026).

In der gezeichneten Lernwelt **„Rom wächst weiter!“** führen Lucia und Marcus durch acht neue Bauwerke und Schauplätze vom Triumphbogen (*Arcus Rōmānus*) und Goldenen Meilenstein (*Mīliārium Aureum*) über Thermen, Basilika, Pompeji und Rednerbühne (*Rōstra*) bis zum Theater (*Theātrum*) und Staatsarchiv (*Tabulārium*). Das Paket umfasst 44 fünfstufige Lektionen (*Entdecken*, *Verstehen*, *Werkstatt*, *Üben*, *Zeigen*), 44 reagierende SVG-Bilder, 132 Werkstattziele, 17 aus getesteten Regeln (`src/studio/forms.ts`) erzeugte Formentabellen, je eine Aufgabenreihe mit vier Pflichtaufgaben mit Tipp und zwei schwereren freiwilligen Bonusaufgaben ohne Tipp, freie Schreibaufgaben mit freiwilligem Extra sowie 132 verknüpfte ZAM-Karten. Die Abdeckungsmatrix in `coverage.json` bildet alle 52 übergeordneten Kompetenzerwartungen (`L6-01`–`L6-52`) ab; die offizielle Lehrplanseite nennt keine Stundenangaben je Lernbereich.

| Bauwerk & Lernbereich | Schwerpunkte & Werkstätten |
| --- | --- |
| Triumphbogen (*Arcus Rōmānus*) · Wortschatz & Brücken | Polysemie im Kontext (`agere`, `petere`, `rēs`, `signum`), Wortfamilien (`scrīb-`, `dūc-`) & Sachfelder, Wortbildung (`con-`, `dē-`, `dis-`, `ob-`, `trāns-`, `-bilis`, `-tūdō`, `-mentum`), Wendungen & Inschriften (`D. D.`, `P. P.`, `V. S. L. M.`) sowie Sprachbrücken zu Englisch (2. FS) & Romanisch |
| Meilenstein (*Mīliārium Aureum*) · Nomina, Pronomina & Zahlen | Konsonantische Sonder-Adjektive (`dīves`, `pauper`, `vetus` vs. `gravis`), Demonstrativpronomina (`hic`, `ille`, `iste`), `īdem` & `ipse` vs. `sē`, Zahlen bis 1000 & `mīlia` sowie Stammwechsel von `īre` und vier Stammformen |
| Thermen (*Thermae*) · Verben: Passiv, Konjunktiv & Partizipien | Passiv am Präsensstamm (Aktiv ↔ Passiv, Inf. kons. `-ī`), Passiv am Perfektstamm (`PPP + esse`), Konjunktiv Imperfekt (Infinitiv + Endung), Konjunktiv Plusquamperfekt Aktiv/Passiv, PPA (`-ns`/`-iēns`/`euntis`) und PPP (`-us, -a, -um`) |
| Basilika (*Basilica*) · Satzlehre & Konstruktionen | Prädikativum & doppelter Nominativ/Akkusativ, neue Kasusfunktionen (`subiectīvus/obiectīvus`, `quālitātis`, `datīvus commodī/fīnālis`), Irrealis, `ut`/`nē`/`ut nōn`, vielseitiges `cum`, passiver AcI (2×2-Zeitmatrix) und *participium coniunctum* (4 Auflösungen) |
| Pompeji (*Pompēiī et Vesuvius*) · Italien, Vesuv & Griechenland | Mittelmeer- und Italienkarte (Kampanien, Magna Graecia, Karthago, Athen), Vesuvausbruch 79 n. Chr. (Pompeji & Herkulaneum), Plinius d. J. an Tacitus (`6,16` & `6,20` mit Vorleseskript), Fresko/Mosaik/`rotfigurige Vase`, Attische Demokratie & Archimedes |
| Rednerbühne (*Rōstra et Tabulae*) · Republik, Hannibal & Werte | Frühe Republik (`509–275 v. Chr.`, `Sēcessiō plēbis`, Zwölf Tafeln, Pyrrhos), Verfassungsorgane (Annuität, Kollegialität, `Vetō!`) & Klientelwesen, Hannibal & Punische Kriege (`218–202`, `sociī`), Werte & Opfer (`cōnstantia`, `concordia`, `dō ut dēs`) und Antikenbezüge |
| Theater (*Theātrum*) · Mythen, Ovid & Unterwelt | Europa & Theseus (Labyrinth, Ariadnefaden, Ägäis), Daedalus & Ikarus (*Inter utrumque volā!*), Orpheus & Eurydike (*Met. 10,51*), Trojanischer Krieg, Irrfahrten des Odysseus (*Nēmō*, Sirenen, Ithaka) sowie Ovid (*Metamorphosen*) und Bild-Text-Vergleich (mit Vorleseskript) |
| Staatsarchiv (*Tabulārium*) · Methodik & Übersetzen | Komplexe Sätze mit PC-Klammern & Nebensätzen knacken, Konstruktions- vs. Wortblockmethode, Fehleranalyse am Entwurf, Stammformen-Brücken & Prüfungsplan sowie Kreativ-Präsentation & faires Team-Feedback |

Keine Lehrervideos (`AGENTS.md` Abschnitt 4). Echte Partner- und Klassengespräche, freie Vorträge im Kursraum, eigenständige Medien- und Bibliotheksrecherchen sowie außerschulische Museumsbesuche bleiben als `supported` außerhalb der App; die App liefert Materialtexte, lokale Sprachausgabe (sofern vorhanden), Musterlösungen und Kriterien. Alle 23 Quellenlinks wurden am 24. November 2026 live abgerufen und mit ihrem `<title>` in `source-checks.json` festgehalten.

## Nutzung

Öffne `dist/index.html` oder entpacke `release/ZAM-Academy-Latein-Gymnasium-6-offline.zip` und starte die HTML-Datei lokal im Browser. Alle Quellenlinks öffnen sich nur auf Klick.

Eine Lektion zählt als geschafft und bringt ein neues Fresko, sobald die drei Ziele der Werkstatt und alle vier Pflichtaufgaben mit Tipp gelöst sind (bei den drei Vortragslektionen gehört zusätzlich das laute Lesen dazu). Die zwei schwereren Bonusaufgaben ohne Tipp sowie das freiwillige Extra beim Schreiben sind optional und blockieren nie den Abschluss. Bestehende Lernstände aus Version 0.0 bleiben erhalten: Fertige Lektionen bleiben fertig, eigene Texte bleiben gespeichert, und alte Links mit `&level=` öffnen die Lektion direkt. Der Abschluss dokumentiert eigene Übung, keine Leistungsbewertung.

**Hinweis für Eltern und Lehrkräfte:** Antworten, eigene Entwürfe (z. B. Übersetzungen und Bild-Text-Vergleiche) sowie Sterne und Fresken bleiben ausschließlich lokal in diesem Browser auf diesem Gerät (`localStorage`, Schlüssel `zam-academy:latein-gymnasium-6:v1`). Es findet keine Übertragung, Auswertung oder Synchronisation statt. Wenn mehrere Schülerinnen und Schüler dasselbe Benutzerkonto teilen, klicke am Ende auf „Lokalen Fortschritt zurücksetzen“ – dies löscht auch alle freien Texte. Eine kleine schaltbare Erklärung („Wo bleibt mein Text?“) steht direkt neben jedem Schreibfeld.

## Entwicklung und Prüfung

```sh
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
node scripts/verify-browser.mjs
```

`npm test` prüft vor Vitest automatisch die SHA-256-Prüfsummen aller vier LehrplanPLUS-Schnappschüsse sowie alle 52 Kompetenzzeilen in `coverage.json`. Als Referenz für `zam-core` dient Version `0.54.0` aus der Repository-CI. `npm run dev` läuft auf Port `5283`.

## Lehrplanabgrenzung und Alt-Kartenbestand

Dieses Paket deckt ausschließlich **Latein als 1. Fremdsprache (L1) in Jahrgangsstufe 6** ab und setzt `latein-gymnasium-5` fort. Inhalte der Jahrgangsstufe 7 und höher – insbesondere Deponentien, `ferre`, Steigerung (`tūtissimus`), `aliquis`, Konjunktiv Präsens/Perfekt (Hortativ/Optativ/indirekte Fragesätze), Partizip Futur Aktiv (PFA), Gerundium/Gerundivum, *Ablātīvus absolūtus* sowie Alexander der Große, Caesar, Cicero, Horaz, Augustus, Delphi oder Ödipus/Antigone – sind ausgeschlossen und werden durch die Testsuite überwacht.

Eine Bestandsprüfung in `zam-os/zam` (`67e190c2b7e5282851dfdd60ce21b69ed373dfa9`) ergab keine `de-by`-Zelle für Latein 5 oder 6. Die früheste existierende Lateinzelle ist die Nachbarzelle `de-by:gymnasium-7-latein-aci-partizipialkonstruktionen-deklinationen` (`J01`–`J04`). Gemäß Thomas' Entscheidung vom 24. November 2026 verbleibt sie vollständig beim künftigen Latein-7-Paket; `replaces-de-by.json` (`status: "proposal-only"`, `approved: null`) hinterlegt daher keinen Verlaufstransfer. Siehe [`docs/latein-gymnasium-6-coverage.md`](../docs/latein-gymnasium-6-coverage.md).
