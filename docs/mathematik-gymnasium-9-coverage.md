# Mathematik 9 Gymnasium: Lehrplanabgleich und Kartenzuordnung

Stand: 2026-11-30 · Paket: [`mathematik-gymnasium-9`](../mathematik-gymnasium-9/) (`version: "0.0"`, `status: "ready"`)

## 1. Lehrplanquelle

- **URL:** <https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/mathematik>
- **Abruf:** 2026-11-30, direkt mit Browser-User-Agent (`curl -sL --compressed -A "Mozilla/5.0"`), keine Archivfassung.
- **HTML SHA-256:** `da429fd6e92f4c5eb263a01183002bf609bd09f7156a138d772c0cadaef8f3e5` (in [`coverage.json`](../mathematik-gymnasium-9/coverage.json) und [`source.json`](../mathematik-gymnasium-9/src/curriculum/source.json)).
- **Eingebettete Formel-SVGs**, mit headless Chrome gerendert und angesehen:
  - `GYM_M_9-1.svg` (LB 1, Irrationalität): `√2`
  - `GYM_M_9-2.svg` (LB 7.1): `tan α = sin α/cos α`
- **Ausbildungsrichtungen:** Der Fachlehrplan Mathematik 9 gilt für alle Ausbildungsrichtungen und hat keinen Profilbereich. Kein Atom bindet einen `track`.
- **Wortlautprüfung:** Alle 31 Kompetenzerwartungen wurden per Skript gegen den bereinigten Seitentext gesucht (Leerraum normalisiert, `<sup>` als Hochzahl, die beiden SVGs durch ihren gerenderten Text ersetzt): `31 rows, 0 not found`. Der Vertragstest prüft zusätzlich, dass `coverage.json` Zeile für Zeile mit `source.json` übereinstimmt.

## 2. Lernbereiche und Abdeckung

| Lernbereich | Stunden | Erwartungen | Status | Lektionen | Karten |
| --- | --- | --- | --- | --- | --- |
| LB 1 Quadratwurzeln | 17 | 5 | 1 `supported`, 4 `implemented` | 8 | 24 |
| LB 2.1 Quadratische Funktionen und quadratische Gleichungen | 18 | 5 | 2 `supported`, 3 `implemented` | 7 | 21 |
| LB 2.2 Quadratische Funktionen in Anwendungen | 18 | 3 | 1 `supported`, 2 `implemented` | 5 | 15 |
| LB 3 Wahrscheinlichkeit verknüpfter Ereignisse | 8 | 2 | 2 `implemented` | 3 | 9 |
| LB 4 Ähnlichkeit und Strahlensatz | 14 | 3 | 3 `implemented` | 5 | 15 |
| LB 5 Potenzfunktionen und Erweiterung des Potenzbegriffs | 9 | 4 | 1 `supported`, 3 `implemented` | 4 | 12 |
| LB 6 Satz des Pythagoras | 11 | 3 | 1 `supported`, 2 `implemented` | 4 | 12 |
| LB 7.1 Trigonometrie am rechtwinkligen Dreieck | 9 | 4 | 1 `supported`, 3 `implemented` | 4 | 12 |
| LB 7.2 Sinus- und Kosinussatz | 8 | 2 | 2 `implemented` | 3 | 9 |
| **Gesamt** | **112** | **31** | **7 `supported`, 24 `implemented`** | **43** | **129** |

Die App bildet die sieben Lernbereiche als sieben Etappen ab; LB 2 und LB 7 tragen ihre Abschnitte 2.1/2.2 und 7.1/7.2 im Lehrplan-Etikett jeder Lektion.

### Nur unterstützt (`status: "supported"`)

Gemäß `AGENTS.md` § 1 beansprucht das Paket keine Handlungen außerhalb einer Web-App:

- **LB 1 Heron-Verfahren (`qw-4-heron`):** Das Labor zeigt den iterativen Algorithmus, die Aufgaben üben die Tabellenformel `=(A2+$B$1/A2)/2`; das eigene Implementieren in einer Tabellenkalkulation bleibt im Unterricht.
- **LB 2.1 Parameter und Scheitel (`qf-1-parameter`, `qf-2-nullstellen-anzahl`, `qf-3-scheitel-ergaenzung`):** Schieberegler und ziehbare Scheitel ersetzen keine eigene Arbeit mit einer dynamischen Mathematiksoftware und kein Zeichnen von Hand.
- **LB 2.2 Problemlösen (`qa-4-extremwert`, `qa-5-modellieren`):** Zielfunktion, Scheitel und Validierung werden geübt; das schriftliche Dokumentieren und Reflektieren eigener Lösungswege bleibt im Unterricht.
- **LB 5 Potenzfunktionen (`pf-1-graphen`):** Wie LB 2.1, eine externe dynamische Mathematiksoftware bleibt im Unterricht.
- **LB 6 Anwendungen (`py-2-umkehrung`, `py-4-anwenden`)** und **LB 7.1 Anwendungen (`tr-4-anwendungen`):** Erläutern und Präsentieren eigener Lösungswege an selbst gezeichneten Skizzen bleibt im Unterricht.

## 3. Nachbarjahrgänge

- **Rückgriff auf M8:** Bruchgleichungen (LB 2.2, LB 4), lineare Gleichungssysteme mit zwei Unbekannten (LB 2.2), Laplace-Wahrscheinlichkeiten (LB 3), Zellbezüge in der Tabellenkalkulation (LB 1).
- **Keine Vorgriffe auf M10 und später:** Bogenmaß, Sinus- und Kosinusfunktion (M10 LB 3), Pyramide, Kegel, Kugel und Cavalieri (M10 LB 5), zusammengesetzte Zufallsexperimente mit Pfadregeln (M10 LB 2), bedingte Wahrscheinlichkeit und Unabhängigkeit (M11 LB 3). Höhensatz und Kathetensatz stehen nicht im LehrplanPLUS. Der Vertragstest sucht diese Begriffe in allen Lektionstexten und Karten.

## 4. Kartenzuordnung (freigegeben)

Thomas hat die Zuordnung am 2026-12-01 ausdrücklich freigegeben, in der Claude-Code-Sitzung, die PR 246 prüfte und mergte: „Freigabe zur Kartenübernahme erteilt“. Die Freigabe kam, nachdem die Tabelle unten (3 A, 0 B, 9 C) im PR und in seinen Reviews vorlag, und umfasst auch die A-Zeile aus der Nachbarzelle der Jahrgangsstufe 10. Schon am 2026-11-30 hatte er in der Sitzung, die die Gymnasium-9-Pakete koordiniert, vorab zugestimmt: „Ich gebe die Kartenzuordnung frei“ und „ich nehme auch die Vorschläge zur Nachbarschaft an“.

Quellen: `zam-os/zam` bei Commit `9befcb949a97ebdf9fc95c3cfa8a3befabc31244`, bytegleiche LF-Schnappschüsse in [`tests/fixtures/`](../mathematik-gymnasium-9/tests/fixtures/):

| Zelle | SHA-256 |
| --- | --- |
| `de-by:gymnasium-9-mathematik-quadratische-funktionen-pythagoras-trigonometrie` | `a265d5ae035f882387765df0b3b4f30e407d90f4bebe56f0003cef197d4cd56f` |
| `de-by:gymnasium-9-mathematik-raumgeometrie-koerper-bedingte-wahrscheinlichkeit` | `9e5331c26b6b240c35e5a557e6a980d8c2aff3a0ed539b60218ac32d8eedd9c8` |
| `de-by:gymnasium-10-mathematik-trigonometrie-sinus-kosinussatz-bogenmass` (Nachbarstufe) | `01a8a420f17e934e8e25a5a6a2c60b96ee514f4e20e660fd4ab1b771045ba371` |

Vor der Zuordnung wurde jede alte Id mit `git grep` in allen `*/cell.json` und `*/replaces-de-by.json` auf `origin/main` gesucht: Keine der zwölf Ids wird von einem anderen Paket übertragen, stillgelegt oder aktiv gehalten.

| Alte Karte | Kategorie | Aktion | Nachfolger | Grund |
| --- | --- | --- | --- | --- |
| G9 quadratisch · `…J01` (Lösungen bei D < 0) | A | `replace` | `qf-5-diskriminante` | Gleiche Frage, gleiche Antwort: keine Lösung. |
| G9 quadratisch · `…J02` (Sammelkarte quadratische Funktionen) | C | `retire` | — | Alle Teile sind eigene Karten in LB 2.1; eine Historie wird nicht auf mehrere Karten verteilt. |
| G9 quadratisch · `…J03` (Definition des Sinus) | A | `replace` | `tr-2-sinus` | Gleiche Frage, gleiche Antwort: Gegenkathete : Hypotenuse. |
| G9 quadratisch · `…J04` (Satzgruppe des Pythagoras, Trigonometrie) | C | `keep-active` | — | Höhen- und Kathetensatz stehen nicht im LehrplanPLUS; kein Nachfolger deckt die Karte ab. |
| G9 Raumgeometrie · `…J01` (Kugelvolumen) | C | `keep-active` | — | M10 LB 5. |
| G9 Raumgeometrie · `…J02` (Sammelkarte Körper) | C | `keep-active` | — | M10 LB 5. |
| G9 Raumgeometrie · `…J03` (stochastische Unabhängigkeit) | C | `keep-active` | — | M11 LB 3. |
| G9 Raumgeometrie · `…J04` (Sammelkarte bedingte Wahrscheinlichkeit) | C | `keep-active` | — | Überwiegend M11; nur die Vierfeldertafel ist M9. |
| G10 Trigonometrie · `…J01` (Kosinussatz für a) | A | `replace` | `sk-3-formel` | Der Kosinussatz steht jetzt in M9 LB 7.2; gleiche Frage, gleiche Formel. |
| G10 Trigonometrie · `…J02` (Sammelkarte Sinus-/Kosinussatz, Flächenformel) | C | `keep-active` | — | Flächenformel und Umkreisradius gehören nicht zu M9. |
| G10 Trigonometrie · `…J03` (Bogenmaß von 360°) | C | `keep-active` | — | M10 LB 3. |
| G10 Trigonometrie · `…J04` (Einheitskreis, Bogenmaß, Sinusfunktion) | C | `keep-active` | — | Überwiegend M10 LB 3. |

**Übersicht:** 3 A, 0 B, 9 C (1 stillgelegt, 8 aktiv). Die drei Nachfolger deklarieren `replaces`, `J02` der quadratischen Zelle steht in `retired_items`.

### Übernommene Nachbarzellen

| Zelle | Id | Kategorie | Grund |
| --- | --- | --- | --- |
| `de-by:gymnasium-10-mathematik-trigonometrie-sinus-kosinussatz-bogenmass` | `01K8GA00000000000000000J01` | A | Kosinussatz, jetzt M9 LB 7.2 |
| dieselbe Zelle | `…J02`, `…J03`, `…J04` | C (`keep-active`) | in die Zuordnung aufgenommen, weil die ganze Zelle eingelesen wird; sie bleiben aktiv, ein späteres Paket Mathematik 10 darf sie übernehmen |

Die beiden Zellen der Jahrgangsstufe 8 wurden nicht übernommen: `mathematik-gymnasium-8` ordnet alle acht Karten bereits zu, und ihre Themen (Pfadregeln, Orthogonalität) sind nicht M9.

`node mathematik-gymnasium-9/scripts/validate-migration.mjs` spielt die Zuordnung mit dem in CI gepinnten zam-core in Wegwerf-Bibliotheken durch: Die drei Historien gehen unverändert über, die stillgelegte Karte verlässt die aktiven Wiederholungen, die acht anderen bleiben aktiv, eine erneute Installation ändert nichts, und wer Karten auf einer alten Id und ihrem Nachfolger hält, bekommt keine automatische Zusammenführung.

## 5. Offene Punkte

- Lehrkraftprüfung (Version 1) und Lehrervideos stehen aus.
- Die Raumgeometrie-, Unabhängigkeits- und Bogenmaß-Karten bleiben aktiv, bis Pakete für M10 und M11 sie zuordnen.
