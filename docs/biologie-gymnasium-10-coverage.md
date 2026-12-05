# Biologie 10 Gymnasium: Lehrplanabdeckung und Kartenbestand

Für das bayerische Gymnasium gilt eine gemeinsame Biologie-10-Fachlehrplanseite für alle Ausbildungsrichtungen. Sie wurde am 5. Dezember 2026 live abgerufen und unverändert als gzip-Snapshot in `biologie-gymnasium-10/tests/fixtures/curriculum.html.gz` gesichert (`curriculum_sha256: 652981d3bb678285257eb20cf2cacc3f3cd42545b86fa5b946637087f1cea3f4`). `node biologie-gymnasium-10/scripts/check-curriculum.mjs` findet alle **28** wortgetreuen Kompetenzerwartungen (`28 verbatim competence rows, 0 not found`).

## Lernbereiche

| Bereich | Stunden | Kompetenzen | Lektionen | Modelle |
| --- | ---: | ---: | ---: | ---: |
| B10 LB 1 · Erkenntnisse gewinnen – kommunizieren – bewerten | integriert | 8 | 5 | 2 |
| B10 LB 2 · Ökosystem Mensch | 16 | 5 | 5 | 3 |
| B10 LB 3 · Stoff- und Energieumwandlung im Menschen | 33 | 12 | 11 | 9 |
| B10 LB 4 · Vergangenheit und Zukunft des Menschen | 7 | 3 | 3 | 2 |
| Gesamt | 56 plus LB 1 | 28 | 24 | 16 eingebettet, 10 Typen |

Drei Bereiche bleiben teilweise unterrichtsgebunden: reale Messungen und Geräte in B10 LB 1, selbständige Fachquellenrecherche in B10 LB 1 sowie echte Fossilabgüsse und konkurrierende Hypothesen in B10 LB 4. Die Matrix markiert diese drei Zeilen `supported` und nennt den verbleibenden Unterricht; 25 Zeilen sind `implemented`.

## Anschluss an Nachbarjahrgänge

- **B9 wird vorausgesetzt:** Hypothesenarbeit, Zell- und DNA-Grundlagen, Proteinstruktur sowie die in B9 verschobene Evolutionstheorie werden in B10 wieder verwendet, nicht noch einmal aufgebaut.
- **B11/Inhaltliche Oberstufe bleibt offen:** mathematische Enzymkinetik, Teilschritte der Zellatmung, Neurobiologie und die detaillierte Molekularbiologie des 11. Jahrgangs werden nicht vorgezogen.
- **Kein Curriculum-Fremdkörper:** Homologie- und Evolutionsbelege außerhalb der aktuellen B10-Kompetenzen bleiben auf einer einzigen, freigegebenen Migrationskarte zur vollständigen Altkartenfrage gekapselt.

## Geprüfte Quellen und Seitentitel

Alle Links wurden am 5. Dezember 2026 mit Browser-User-Agent abgerufen. Die App verlinkt sie nur nach Klick und lädt selbst keine externen Ressourcen.

| ID | URL | Wirklicher Titel |
| --- | --- | --- |
| `lehrplan` | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/biologie` | `LehrplanPLUS - Gymnasium - 10 - Biologie - Fachlehrpläne` |
| `bio9` | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/biologie` | `LehrplanPLUS - Gymnasium - 9 - Biologie - Fachlehrpläne` |
| `infektionsschutz` | `https://www.infektionsschutz.de/` | `Startseite: www.infektionsschutz.de` |
| `rki` | `https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/impfen-node.html` | `RKI - Impfen` |
| `dge` | `https://www.dge.de/gesunde-ernaehrung/` | `Gesunde Ernährung \| DGE` |
| `bfr` | `https://www.bfr.bund.de/de/ausgewaehlte_fragen_und_antworten_zu_antibiotikaresistenzen-129837.html` | `Bundesinstitut für Risikobewertung` |
| `herz` | `https://www.herzstiftung.de/ihre-herzgesundheit` | `Ihre Herzgesundheit \| Herzstiftung` |
| `humanorigins` | `https://humanorigins.si.edu/evidence/human-fossils/species` | `Species \| The Smithsonian Institution's Human Origins Program` |

## Bestehende ZAM-Karten

Der einzige relevante Legacy-Bestand ist `de-by:gymnasium-10-biologie-evolutionstheorie-belege-humanevolution` aus `zam-os/zam` Commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df`. Der bytegenaue LF-Snapshot hat SHA-256 `bd3cf1bf00aede858911d1a4d19b9eff1731d64b621419713ee87a0d9d48ad6f`. `biologie-gymnasium-9/replaces-de-by.json` hat am 1. Dezember 2026 bereits den atomaren Selektionsverlauf `…J01` zu `b9-selektion-prinzip` genehmigt; B10 beansprucht diese Historie nicht doppelt.

`replaces-de-by.json` erfasst trotzdem alle vier alten IDs:

| Legacy-ID | Kategorie | Genehmigte Aktion | Begründung |
| --- | --- | --- | --- |
| `01K8GAE0000000000000000J01` | C | `keep-active` in B10 | Bereits durch die genehmigte B9-Zuordnung übernommen; keine Doppelzuordnung. |
| `01K8GAE0000000000000000J02` | C | `keep-active` | Gesamte Evolutionstheorie/Moderne Synthese gehört nach aktueller G9-Zuordnung zu B9, nicht zu B10. |
| `01K8GAE0000000000000000J03` | C | `keep-active` | Remanes Homologiekriterium wird im aktuellen B10-Lernbereich nicht verlangt. |
| `01K8GAE0000000000000000J04` | B | `replace` → `b10-humanevolution-altfrage` | Die gesamte zusammengesetzte Frage mit Homologie, Molekülbelegen und Hominini-Abfolge bleibt ungeteilt auf einer dedizierten Nachfolgerkarte. |

Thomas hat die Zuordnung am 5. Dezember 2026 ausdrücklich freigegeben: „Freigabe für das Mapping erteilt. Du darfst als Admin mergen.“ `replaces-de-by.json` hat deshalb `status: "approved"` und `approved: "2026-12-05"`; `cell.json` überträgt ausschließlich `…J04` auf `b10-humanevolution-altfrage`. Es gibt weiterhin keine `retired_items`; `…J01`–`…J03` bleiben aktiv.

`biologie-gymnasium-9/replaces-de-by.json` führte dieselbe Alt-Zelle vor der B10-Freigabe für `…J02`–`…J04` als Kategorie C `keep-active`; nur `…J01` wurde dort übertragen. Die neue ausdrückliche B10-Freigabe dispositioniert `…J04` als einzigen B-Nachfolger, ohne die drei aktiven C-Historien anzutasten.

## Qualitätsprüfung

- `npm test`: 101 Tests in 4 Dateien; Curriculumcheck meldet 28/0 und den bytegenauen Legacy-Snapshot.
- `npm run build`: Vite-Singlefile-Build erzeugt `dist/index.html`.
- `npm run package:zip`: ZIP enthält dieselbe HTML-Datei und geprüft lauffähige Startdateien.
- `node scripts/verify-browser.mjs`: 192 Kombinationen aus 24 Lektionen × 2 Niveaus × 2 Farbschemata × 2 Breiten plus Lernpfad, Referenz, Explorer-Figur, Enzymmodell, Diffusionsmodell, lokaler Fortschritt, ZAM-Dialog und Offline-Netzwerkprüfung.
- Jede Lektion besitzt eine eigene thematisch illustrierte SVG-Szene mit vier interaktiven Beobachtungspunkten; alle zehn Labortypen koppeln Messwerte mit animierten biologischen Prozessen und respektieren reduzierte Bewegung.
- `ZAM_CORE=<file-URL> node scripts/validate-migration.mjs`: Erstinstallation, Upgrade, idempotente Wiederholung und Rollback bei Kartenkollision; drei C-Historien bleiben aktiv.
- Zellumfang: 24 Atome und 73 Karten, davon 72 reguläre Karten plus eine vollständige Migrationskarte.
