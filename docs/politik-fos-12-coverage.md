# Politik und Gesellschaft 12 Fachoberschule: Lehrplanabgleich und Altbestand

Paket: [`politik-fos-12`](../politik-fos-12/) · Stand 13. Dezember 2026

## Lehrplan

Quelle: [LehrplanPLUS Fachoberschule, Politik und Gesellschaft 12](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/pug),
gültig ab Schuljahr 2018/19, live abgerufen am 13. Dezember 2026 mit einem
Browser-User-Agent. Die Seite liegt unverändert in
[`tests/fixtures/curriculum.html`](../politik-fos-12/tests/fixtures/curriculum.html),
SHA-256 `887748de389fb6646c631c2544a4ba09a627fa399d948486fb9fdaf83144fdf5`.

Für Politik und Gesellschaft 12 gibt es an der Fachoberschule **einen**
Fachlehrplan für alle Ausbildungsrichtungen; die Pfade `fos/12/pug/t`, `/w`,
`/s`, `/g` und `/abu` leiten auf die Startseite um. Für die Jahrgangsstufen 11
und 13 der FOS und für die BOS gibt es unter `pug` keinen Fachlehrplan. Das
Paket hat deshalb einen gemeinsamen Lernpfad ohne Auswahl der
Ausbildungsrichtung, und die Atome binden keinen `track`.

| LB | Titel | Stunden | Wahl | Kompetenz­erwartungen | Lektionen |
| --- | --- | --- | --- | --- | --- |
| 1 | Methodenkompetenzen | in alle LB integriert | – | 7 | 7 |
| 2 | Aktuelle Lebenswirklichkeiten im politischen System der Bundesrepublik Deutschland im Vergleich mit anderen Staaten | ca. 16 | – | 6 | 12 |
| 3 | Gesellschaftliche Lebenswirklichkeiten des Einzelnen | ca. 16 | Pflichtthema Gesellschaftsstruktur und ein Wahlthema aus vier | 3 | 5 + 4 Wahlthemen |
| 4 | Einflussfaktoren auf die Lebenswirklichkeit | ca. 8 | eines von drei Wahlmodulen (4.1 Medien, 4.2 Kunst und Kultur, 4.3 Wirtschaft) | 3 je Modul, zusammen 9 | 3 × 2 |
| 5 | Aktuelle internationale Herausforderungen und deren Einfluss auf die Lebenswirklichkeiten in Staat und Gesellschaft | ca. 16 | mindestens eine von drei genannten Herausforderungen | 3 | 5 + 3 |

Das Paket bietet **alle** Wahlthemen und Wahlmodule an, damit jede Klasse ihre
Wahl findet. In der App tragen diese 13 Lektionen das Zeichen „Wahl“ und das
Feld `choice`; der Fortschritt zählt nur die 29 Pflichtlektionen, die
abgeschlossenen Wahllektionen werden daneben ausgewiesen. Die Lektionen der
Wahlmodule binden in der Zelle die Lernbereichscodes `lb4.1`, `lb4.2` und
`lb4.3`.

Lernbereich 1 hat laut Fachlehrplan keine eigenen Stunden. Das Paket gibt den
Methoden eine eigene Stufe mit acht Kriterienkatalogen (sieben Methoden und
die Konfliktanalyse in LB 5), die in der Ansicht „Nachschlagen“ gesammelt
stehen.

### Prüfung

```bash
cd politik-fos-12
node scripts/check-curriculum.mjs
# 28 verbatim competence rows (LB 1: 7, LB 2: 6, LB 3: 3, LB 5: 3, LB 4.1: 3, LB 4.2: 3, LB 4.3: 3), 0 not found; curriculum SHA-256 matches.
```

Die Kompetenzerwartungen in [`coverage.json`](../politik-fos-12/coverage.json)
wurden nicht abgetippt, sondern aus dem von Skripten, Styles und Tags
befreiten Seitentext übernommen; der Tippfehler „politscher“ des Lehrplans
steht deshalb unverändert in der Zeile zu LB 1.

| Status | Zeilen | Bedeutung |
| --- | --- | --- |
| `implemented` | 26 | Die Lektionen decken die Kompetenz ab. |
| `supported` | 2 | Die App übt die Kompetenz, ein Teil gehört in den Unterricht: Analyse konkreter Film- und Tonquellen und aktive Teilnahme an Diskussionen (beide LB 1). |

### Fakten, die beim Bau an Primärquellen geprüft wurden

- **Art. 94 statt Art. 93 GG**: Seit der Grundgesetzänderung vom Dezember 2024
  stehen die Zuständigkeiten des Bundesverfassungsgerichts (abstrakte
  Normenkontrolle auf Antrag eines Viertels der Mitglieder des Bundestages,
  Verfassungsbeschwerde) in Art. 94 Abs. 1 GG; Art. 93 regelt Aufbau und
  Wahl des Gerichts. Geprüft auf gesetze-im-internet.de; ein Test verbietet
  „Art. 93 Abs.“ in den Lektionen.
- **Wahlrecht**: § 1 BWahlG (630 Abgeordnete, 299 Wahlkreise), § 6 BWahlG
  (Zweitstimmendeckung, Reihung nach fallendem Erststimmenanteil),
  Pressemitteilung des Bundesverfassungsgerichts 64/2024 (Grundmandatsklausel
  gilt vorerst fort); Bundestagswahl 2025: 23 Wahlkreissieger ohne Sitz,
  Wahlbeteiligung 82,5 %.
- **Minderheitenrechte**: Fraktionsstärke nach § 10 GO-BT (fünf vom Hundert,
  bei 630 Mitgliedern 32 Abgeordnete) für Große und Kleine Anfragen,
  Art. 44 Abs. 1 GG und Art. 94 Abs. 1 Nr. 2 GG (ein Viertel, 158) für
  Untersuchungsausschuss und abstrakte Normenkontrolle, Art. 39 Abs. 3 GG
  (ein Drittel, 210) für die Einberufung des Bundestages.
- **Gesetzgebung**: Art. 77 Abs. 4 GG: Gegen einen Einspruch mit der Mehrheit
  der Bundesratsstimmen braucht der Bundestag die Mehrheit seiner Mitglieder
  (316), gegen einen Einspruch mit zwei Dritteln zwei Drittel der
  Abstimmenden, mindestens die Mehrheit seiner Mitglieder.
- **Parteiverbot**: Art. 21 Abs. 2 bis 4 GG; Pressemitteilungen 4/2017 (NPD)
  und 9/2024 (Die Heimat) des Bundesverfassungsgerichts.
- **Bayern**: Art. 74 BV (Volksbegehren mit einem Zehntel der
  Stimmberechtigten), Art. 3, 111a und 140 BV; Volksentscheid
  Nichtraucherschutz 2010 mit 61,0 % Ja, Volksbegehren Artenvielfalt 2019
  mit 18,3 %.
- **Mindestlohn**: 13,90 € seit 1. Januar 2026, 14,60 € ab 1. Januar 2027
  (Beschluss der Mindestlohnkommission vom 27. Juni 2025).
- **Statistik**: Armutsgefährdung als weniger als 60 % des Medians des
  Nettoäquivalenzeinkommens und rund ein Viertel der Bevölkerung mit
  Einwanderungsgeschichte (21,8 Mio.) laut Statistischem Bundesamt; aktuelle
  Quoten nennt die App nicht aus dem Gedächtnis, sie verlinkt Destatis und
  lässt recherchieren.
- **Internationales**: Resolution ES-11/1 vom 2. März 2022 (141 Ja, 5 Nein,
  35 Enthaltungen), Weltbevölkerung acht Milliarden am 15. November 2022,
  NATO-Gipfel Den Haag 2025 (5 % bis 2035).

Alle 106 Quellen wurden einmal abgerufen und ihr Seitentitel gelesen.
Bundesverfassungsgericht, Destatis, BSI, BAföG-Seite und Bundeskartellamt
weisen Skripte ab; sie wurden im Browser geöffnet und der Titel dort gelesen.
Nicht erreichbare Seiten (Bundesamt für Verfassungsschutz, BAMF, Rat der EU,
Auswärtiges Amt, UNFCCC) wurden durch geprüfte Wikipedia- oder amtliche Seiten
ersetzt oder gestrichen.

### Nachbarstufen und andere Schularten

- **Mittelstufe**: Grundrechte, Wahlen und Verfassungsorgane kennen die
  Lernenden aus Sozialkunde beziehungsweise Politik und Gesellschaft der
  Realschule 10 oder der Mittelschule; das Paket wiederholt sie knapp und
  vertieft sie im Vergleich (Weimar, USA) und in der Beurteilung.
- **FOS 11**: Geschichte behandelt Weimar, NS-Diktatur und die Bundesrepublik
  historisch; dieses Paket nutzt Weimar nur als Verfassungsvergleich.
- **Gymnasium**: `politik-gymnasium-12` und `-13` folgen eigenen
  Fachlehrplänen (gA/eA) mit anderer Gliederung; es gibt keine gemeinsamen
  Lektionen oder Atome.

## Altbestand in ZAM

Geprüft am 13. Dezember 2026 auf zam-os/zam, Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4`
(`tests/fixtures/curriculum/` und `src/kernel/library/bundled-cells.ts`):
Es gibt keine `de-by`-Zelle zu Politik, Sozialkunde oder PuG und keine FOS-
oder BOS-Zelle außer `de-by:bos-10-optik`. Deshalb ist
[`replaces-de-by.json`](../politik-fos-12/replaces-de-by.json) ein leerer
Vorschlag (`status: proposal-only`, `approved: null`, keine Zeilen), und die
Zelle deklariert weder `replaces` noch `retired_items`.

Fachfremde Nachbarzellen:

- `de-by:gymnasium-12-geschichte-weimarer-republik-nationalsozialismus-shoah-totalitarismus`
  J01 (Art. 48, 25 und 53 WRV) berührt die Lektion `pf12-weimar`, ist aber
  seit dem 11. Dezember 2026 mit Freigabe an `geschichte-gymnasium-12`
  übertragen und wird hier nicht ein zweites Mal zugeordnet.
- `de-by:gymnasium-13-geschichte-nachkriegszeit-kalter-krieg-mauerfall-deutsche-einheit`
  (J01/J03 an `geschichte-fos-11` übertragen) und
  `de-by:realschule-10-wirtschaft-recht-strafrecht-arbeitsrecht-sozialstaat`
  fragen kein Wissen ab, das eine Lektion dieses Pakets lehrt.

## ZAM-Zelle

`zam-academy:politik-fos-12`, Version `2026.12.0`: 42 Atome (eines je
Lektion, in der Reihenfolge des Lernpfads), 84 Karten (je eine Karte
`tier1_fast` mit zwei kuratierten Distraktoren und eine Karte
`tier2_synthesis`), echte ULIDs. Jedes Atom bindet `school_type: fos`,
`grade: 12`, `subject: pug`, den Lernbereich (`lb1` bis `lb5`, in LB 4 das
Wahlmodul `lb4.1` bis `lb4.3`) und `exam_relevant: false`, weil Politik und
Gesellschaft kein Prüfungsfach der Fachabiturprüfung ist.
