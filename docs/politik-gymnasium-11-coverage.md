# Politik und Gesellschaft 11 Gymnasium (Bayern) – Lehrplan- und Bestandsabgleich

## 1. Amtliche Lehrplangrundlagen

In Jahrgangsstufe 11 (G9) am bayerischen Gymnasium gelten zwei amtliche Fachlehrpläne mit identischer Grundstruktur aus fünf verpflichtenden Lernbereichen (LB 1–5):

- **Zweistündiger Fachlehrplan (HG, SG, NTG, MuG, WWG · ca. 54 Std.):**
  - Quelle: `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/pug/zweistuendig`
  - Abgerufen am: 2026-12-06
  - Unveränderter HTML-Snapshot: [`politik-gymnasium-11/tests/fixtures/curriculum-zweistuendig.html`](../politik-gymnasium-11/tests/fixtures/curriculum-zweistuendig.html)
  - SHA-256 des Snapshots: `7ecb75c7e75ce32b4b26b6672e5dbcf603423ff6b8eeef4cd889ca3bc59f21da`
- **Dreistündiger Fachlehrplan (Sozialwissenschaftliches Gymnasium · SWG · ca. 81 Std.):**
  - Quelle: `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/pug/dreistuendig`
  - Abgerufen am: 2026-12-06
  - Unveränderter HTML-Snapshot: [`politik-gymnasium-11/tests/fixtures/curriculum-dreistuendig.html`](../politik-gymnasium-11/tests/fixtures/curriculum-dreistuendig.html)
  - SHA-256 des Snapshots: `a9e81e95d905cfa56ce6f565e89d8da0cc7674806da93aee4eb12e976aade497`
- **Verifikation:** `node politik-gymnasium-11/scripts/check-curriculum.mjs` prüft beide SHA-256-Prüfsummen und sucht alle **75 Kompetenzerwartungen** (`30 basis`, `45 swg`) wortwörtlich in den gespeicherten HTML-Snapshots (`75 verbatim competence rows (30 basis, 45 swg), 0 not found`).
- **Hinweis zur Wissenschaftswoche (Jgst. 11):** In beiden Fachlehrplänen ist die fächerübergreifende Wissenschaftswoche als schulisches Projektformat vorgesehen; die App vermittelt dafür Methoden-Kriterienkataloge (u. a. Diagramm-, Politikinszenierungs- und Quellenkritik), ersetzt aber keine schulische Projektarbeit vor Ort.

## 2. Aufbau und Abdeckung (42 Lektionen · 75 Kompetenzerwartungen)

| Bereich | Stunden (`basis` / `swg`) | Lektionen (`basis` / gesamt) | Kompetenzen (`basis` / `swg`) | Status (`implemented` / `supported`) & Unterrichtsanteile |
| --- | --- | --- | --- | --- |
| LB 1 · Die Bedeutung der demografischen Entwicklung für den gesellschaftlichen Zusammenhalt verstehen | ca. 11 Std. / ca. 17 Std. | 5 / 8 (inkl. 3 SWG) | 5 / 8 | 11 `implemented`, 2 `supported` (persönliche Familien-/Lebensentwurf-Reflexion und Austausch im Unterricht zu Elternzeit & Enttraditionalisierung) |
| LB 2 · Politische Willensbildung im Medienzeitalter reflektieren | ca. 12 Std. / ca. 17 Std. | 6 / 9 (inkl. 3 SWG) | 7 / 9 | 14 `implemented`, 2 `supported` (selbständige Erhebung und Auswertung des eigenen sowie generationenübergreifenden Mediennutzungsverhaltens) |
| LB 3 · Für den demokratischen Rechtsstaat eintreten | ca. 12 Std. / ca. 17 Std. | 5 / 9 (inkl. 4 SWG) | 6 / 10 | 13 `implemented`, 3 `supported` (vertiefende Projektbegegnungen gegen Extremismus sowie mündliches Argumentationstraining im Klassenraum-Rollenspiel) |
| LB 4 · Die föderale Demokratie Deutschlands mitgestalten | ca. 8 Std. / ca. 14 Std. | 4 / 6 (inkl. 2 SWG) | 5 / 7 | 10 `implemented`, 2 `supported` (reales Jugendbeteiligungsprojekt in der Kommune sowie Besuch einer öffentlichen Gemeinderats- oder Stadtratssitzung) |
| LB 5 · Die politische Gestaltung globalen Zusammenlebens reflektieren | ca. 11 Std. / ca. 16 Std. | 6 / 10 (inkl. 4 SWG) | 7 / 11 | 16 `implemented`, 2 `supported` (moderierte Debatte über Vor- und Nachteile von Globalisierung im Plenum) |

Alle **26 gemeinsamen Kernlektionen** (`tracks: ["basis", "swg"]`) tragen in `politik-gymnasium-11/cell.json` keine `track`-Bindung, sodass sie in ZAM jede bayerische Gymnasiums-Ausbildungsrichtung erreichen. Alle **16 SWG-Vertiefungen** (`tracks: ["swg"]`: `pg11-familienpolitik-privatleben`, `pg11-wertewandel-theorien`, `pg11-wertewandel-individualisierung`, `pg11-medien-staatsformen-vergleich`, `pg11-digitale-teilhabe-inklusion`, `pg11-medienskepsis-pressefreiheit`, `pg11-recht-freiheit-schutzfunktion`, `pg11-steuerung-verbot-anreiz`, `pg11-gesellschaftliche-spaltung-kompromiss`, `pg11-argumentationstraining-demokratie`, `pg11-jugendbeteiligung-kommune`, `pg11-kommunalpolitik-vor-ort`, `pg11-un-sdg-hilfsorganisationen`, `pg11-un-reformvorschlaege`, `pg11-global-governance-idee`, `pg11-internationale-regime-praxis`) binden in ZAM `"track": "SWG"` (`64 implemented`, `11 supported` in [`politik-gymnasium-11/coverage.json`](../politik-gymnasium-11/coverage.json)).

## 3. Abgrenzung zu Nachbarjahrgängen und -fächern

- **Jahrgangsstufen 8–10 (PuG 8–10):** Lektionen zu Wertvorstellungen, Art. 1–19 GG, politischer Willensbildung, Parteien und Demokratie knüpfen ausdrücklich als markierte Rückblicke (`review`, z. B. Gewaltenteilung, Pressefreiheit nach Art. 5 GG, demokratische Verfassungsprinzipien nach Art. 20/79 Abs. 3 GG, Wehrhafte Demokratie und SDG-Vorwissen) an Klasse 9/10 an, ohne SWG-Spezifika der Mittelstufe als selbstverständlich vorauszusetzen.
- **Nachbarfächer der 11. Jahrgangsstufe (Geschichte, Geographie, Wirtschaft und Recht):**
  - *Wirtschaft und Recht 11* behandelt Geld- und Konjunkturpolitik (EZB, VGR); PuG 11 beschränkt wirtschaftliche Fragen daher auf soziale Generationenvertrags-Wirkungen (Rentenumlage) sowie politische Steuerung (CO₂-Bepreisung, Klimageld, Handelshebel in Umweltregimen).
  - *Geographie 11* untersucht räumliche Globalisierungsstrukturen, Metropolen und Disparitäten vertieft; PuG 11 fokussiert die **politische Gestaltung** globalen Zusammenlebens, Steuerungsebenen, UN-Charta und Global Governance.
- **Qualifikationsphase (PuG 12/13):** Spezifische Q12/Q13-Themen (institutionelle Details der EU wie Europäischer Rat, Kommissionspräsident, GASP, Wirtschafts- und Währungsunion, Bretton-Woods-Architektur, Gini-Koeffizient oder klassische Vertragstheorien wie Rawls’ *Schleier des Nichtwissens*) bleiben ausgeklammert und werden in `tests/politik-gymnasium-11.test.ts` (`LATER_GRADE_RE`) automatisiert abgeprüft.

## 4. Verifizierte Quellenbasis

Alle **89** in `politik-gymnasium-11/src/curriculum/outline.json` und `politik-gymnasium-11/cell.json` verlinkten Quellen wurden am **2026-12-06** per HTTPS abgerufen und anhand von HTTP-Status 200 sowie ihrem echten `<title>` geprüft – darunter die beiden LehrplanPLUS-Fachlehrpläne und das Fachprofil, Grundgesetz-Artikel (`Art. 1–3, 5, 6, 9, 18, 20, 21, 28, 29, 30, 70, 72, 79, 146 GG`), Bundesgesetze (`AGG`, `BEEG`, `§ 130 StGB`), bayerisches Landesrecht (`BayVerf Art. 11, 74, 75`, `BayGO Art. 18a`, `BayLWG Art. 63, 65, 79`), Europäisches Recht (`Digital Services Act`), UN-Dokumente (`UN-Charta`, `SDGs`, `UNICEF`, `Montreal-Protokoll`, `Pariser Abkommen`) sowie Fachportale von `destatis.de`, `BiB`, `bpb.de`, `presserat.de`, Bundesverfassungsgericht, bayerischer Landeszentrale für politische Bildungsarbeit und geprüften Fachartikeln.

## 5. Altbestandsabgleich (`replaces-de-by.json`)

- **Geprüftes Repository:** `zam-os/zam`, Commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df` (`tests/fixtures/curriculum/`, `src/kernel/library/bundled-cells.ts`).
- **Befund:** In `zam-os/zam` existiert **keine** `de-by`-Zelle für Politik und Gesellschaft bzw. Sozialkunde am Gymnasium (weder für Jahrgangsstufe 8, 9, 10 noch 11).
- **Thematisch angrenzende `de-by`-Zellen anderer Fächer (bewusst ausgeschlossen, um Doppel-Mappings zwischen Fächern auszuschließen):**
  - `de-by:gymnasium-9-geographie-disparitaeten-hdi-demographie-megastaedte` (fachfremde Geographie-Zelle mit Berührungspunkt zu LB 1 Demografie),
  - `de-by:gymnasium-11-geographie-globalisierung-wirtschaftsraeume-global-cities-disparitaeten` (fachfremde Geographie-Zelle mit Berührungspunkt zu LB 5 Globalisierung),
  - `de-by:gymnasium-10-geographie-geooekozonen-klimawandel-kippelemente` und `de-by:gymnasium-13-geographie-klimawandel-kippelemente-ipcc-ressourcen` (fachfremde Geographie-Zellen mit Berührungspunkt zu LB 5 Klimafolgen),
  - sowie bestehende Grade-11-Zellen in Geschichte (`de-by:gymnasium-11-geschichte-reichsgruendung-bismarck-imperialismus-erster-weltkrieg`) und Wirtschaft/Recht (`de-by:gymnasium-11-wirtschaft-recht-vwl-vgr-ezb-geldpolitik-fiskalpolitik`).
  - Alle genannten `de-by`-Zellen gehören fachlich zu Geographie, Geschichte bzw. Wirtschaft und Recht und bleiben unberührt; eine ausdrückliche Bestätigung dieser Abgrenzung nach § 6 steht als Frage im Pull Request.
- **Ergebnis:** [`politik-gymnasium-11/replaces-de-by.json`](../politik-gymnasium-11/replaces-de-by.json) trägt `"status": "proposal-only"`, `"approved": null`, `"sources": []`, `"rows": []`; `cell.json` deklariert weder `replaces` noch `retired_items`.
