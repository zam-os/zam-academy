# Physik 13 Berufsoberschule: Lehrpläne, Umfang und Nachweise

Stand: 17. Dezember 2026. Das Paket `physik-bos-13` deckt die drei
Fachlehrpläne Physik der Jahrgangsstufe 13 an der bayerischen Berufsoberschule
ab. Jeder ist ein eigener Lernweg in der App.

| Lernweg | Fachlehrplan | Lektionen | Erwartungen | davon `supported` |
| --- | --- | ---: | ---: | ---: |
| Technik, bis 2027/28 (Standard) | [Physik 13 (T), gültig ab 2019/20](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik/t) | 41 | 29 | 8 |
| Technik, ab 2028/29 | [Physik 13 (T), gültig ab 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik/t_gueltig_ab_28_29) | 32 | 26 | 4 |
| ABU | [Physik Additum 13 (ABU), gültig ab 2019/20](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik/wahl-abu) | 20 | 14 | 4 |

Zusammen sind es 56 Lektionen, 56 Atome und 168 Karten. 32 Lektionen gehören
zu beiden Technik-Plänen, neun nur zum Plan bis 2027/28. ABU hat 15 eigene
Lektionen und teilt sich fünf zur Kernphysik mit Technik.

## Lehrplanabgleich

Die Seiten wurden am 17.12.2026 direkt abgerufen
(`curl -sL --compressed -A "Mozilla/5.0"`). Die Abzüge liegen mit LF-Zeilenenden
in `physik-bos-13/tests/fixtures/`, ihre SHA-256-Werte in `coverage.json`.
`scripts/check-curriculum.mjs` sucht jede Kompetenzerwartung im Seitentext:
alt 29, neu 26, abu 14 Zeilen, jeweils 0 nicht gefunden.

| Lernbereich | T bis 2027/28 | T ab 2028/29 | ABU |
| --- | --- | --- | --- |
| Geladene Teilchen in Feldern | LB 1, 20 h | LB 1, 20 h | – |
| Elektromagnetische Schwingungen und Wellen | LB 2, 40 h | LB 2, 45 h | – |
| Quanten- und Atomphysik | LB 3, 55 h | LB 3, 55 h | – |
| Mechanische Schwingungen | – | – | LB 1, 20 h |
| Wellen | – | – | LB 2, 16 h |
| Kernphysik | LB 4, 25 h | LB 4, 20 h | LB 3, 20 h |

Beide Technik-Pläne stimmen bis auf Bindestriche, Leerzeichen und einen
Hinweissatz zu Schülerexperimenten mit denen der FOS überein
(`diff` der Seitentexte). Deshalb baut das Paket auf `physik-fos-13` auf. Auch
die FOS hat ein Physik Additum 13 (ABU); `physik-fos-13` enthält es nicht.

Das Additum verlangt Koordinatengleichungen „ohne Phasenverschiebung“. Die
Lektionen arbeiten deshalb mit Sinus, Kosinus und Vorzeichen statt mit einem
Nullphasenwinkel.

`supported` sind Erwartungen, von denen ein Teil nicht in einer App stattfinden
kann: eigene Messungen (Dipolstrahlung, Spektren, Elektronenbeugung, Fotoeffekt,
Abklingkurven, Schwingungen, Wellenwanne, Laserlicht), Feldlinienskizzen,
Recherche und Präsentation. `evidence` nennt je Zeile, was im Unterricht bleibt.
Das Versuchsnotizbuch hat für die Messungen Blätter je Lernweg.

## Gegenüber `physik-fos-13` geändert

Fachlich korrigiert; dieselben Stellen stehen noch in `physik-fos-13`:

- Potenzialtopf, Level 2: Die Wahrscheinlichkeit zwischen L/4 und 3L/4 ist für
  n = 3 und n = 7 gleich 1/2 − 1/(nπ), nicht 1/2 + 1/(nπ).
- α- und β-Strahlung haben eine endliche Reichweite; das Modell zeigte für beide
  eine exponentielle Schwächung.
- Jönsson wies 1961 Interferenz mit einem Elektronenstrahl nach; einzelne
  Elektronen kamen später.
- Wegmarkierung und Streifenkontrast folgen D² + V² = 1 statt V = 1 − D.
- Die Kα-Linie von Molybdän erscheint erst oberhalb von 20 kV.
- Eine große Kapazität verringert die Dämpfung eines Schwingkreises nicht.
- Strukturen von 0,001 fm verlangen TeV, nicht GeV; die Compton-Verschiebung bei
  sichtbarem Licht liegt bei rund 1/200 000, nicht im Promillebereich.
- Eine Halbwertsdicke von 4 mm passt zu Blei, nicht zu Aluminium.

Ergänzt nach dem Lehrplan: Massenbestimmung in der Schwebefallmethode,
relativistische Masse als ältere Sprechweise, Herleitung der Lorentzkraft über
die Zahl der Ladungsträger, Geschwindigkeit in Materie c/√(ε_r μ_r), stehende
Welle und gegenphasige Dipole, Planck-Konstante aus einer Messreihe, Moseley mit
Rechnung und Wellenlänge aus dem Streifenabstand. Das Modell `qa-potenziale`
löst die Schrödingergleichung numerisch (unendlich und endlich hoher Topf,
Oszillator, Wasserstoff-s-Zustände); ein Test vergleicht die Energien mit den
bekannten Werten. Jedes Modell hat eine eigene Zeichnung.

## Quellen

61 Wikipedia-Seiten sowie je eine Seite von BGE (Endlagersuche) und BfS (Pilze
und Wildbret). Alle wurden am 17.12.2026 abgerufen: Status 200, der Seitentitel
stimmt mit dem Linktext überein, keine Begriffsklärung.

## ZAM-Karten

Je Lektion ein Atom mit zwei schnellen Abrufen und einer Transferkarte, neue
ULIDs. Technik-Bindungen tragen `exam_relevant: true`, ABU-Bindungen `false`,
wie in `physik-bos-12`.

Die Zelle enthält weder `replaces` noch `retired_items`. In zam-os/zam
(`tests/fixtures/curriculum/`, Stand `215ee0dc`) gibt es für die Berufsoberschule
nur `de-by:bos-10-optik` (Vorklasse); sie bleibt aktiv. Die alten
Gymnasium- und Realschulzellen zu Feldern, Wellen, Quanten- und Kernphysik sind
in den Paketen ihrer Schulart zugeordnet, siehe die Tabelle in
[physik-fos-13-coverage.md](physik-fos-13-coverage.md#zam-und-bestandsabgleich).

## Offen

- Keine Lehrkraft hat die Inhalte geprüft (Version 0.0). Für ABU ist besonders zu
  prüfen, ob die fünf mit Technik geteilten Kernphysik-Lektionen passen: Sie
  erwähnen Quarks, Fotoeffekt und Compton-Streuung.
- Das Paket enthält keine Lehrervideos.
