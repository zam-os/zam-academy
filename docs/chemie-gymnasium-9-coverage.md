# Chemie 9 Gymnasium – Lehrplan- und Altzellen-Abgleich

Dokumentation der Lehrplanprüfung und des Vorschlags zum Altzellen-Abgleich
für [`chemie-gymnasium-9`](../chemie-gymnasium-9/).

## 1. Abgerufene Lehrpläne (LehrplanPLUS Bayern)

| Ausbildungsrichtung | URL | Abrufdatum | SHA-256 der HTML-Seite |
| --- | --- | --- | --- |
| NTG (LB 1–5 inkl. Profilbereich) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch-ntg` | 2026-12-03 | `c5fff5a9addc24c76b9ad516649453309223ab5d3c6c40c577546f68af3b26c0` |
| HG, SG, MuG, WWG, SWG (LB 1–6) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch` | 2026-12-03 | `7e02fa683ea90295784b4adb4a66b906c22d18a8d94699bfa02981f6a4e248a6` |

Alle Kompetenzerwartungen, Inhalte und Profil-Vorschlagslisten in
[`chemie-gymnasium-9/coverage.json`](../chemie-gymnasium-9/coverage.json) wurden
gegen die gespeicherten HTML-Fassungen (normalisierter Leerraum, ohne
Inline-Auszeichnungen) geprüft:

- **NTG:** 33 Kompetenzerwartungen (LB 1: 11, LB 2: 4, LB 3: 5, LB 4: 6, LB 5: 7),
  43 Inhalte und 4 Vorschlagslisten (`weitere Vorschläge für den Profilbereich`) —
  **0 nicht gefunden**.
- **HG, SG, MuG, WWG, SWG:** 8 eigene Kompetenzerwartungen und 9 eigene Inhalte
  aus LB 1 (Berufsfelder), LB 5 und LB 6 sowie 30 Kompetenzerwartungen und
  34 Inhalte aus LB 1 (K1–K12, I1–I10) und LB 2–4 unter
  `delegated_to_chemie_gymnasium_8` — **0 nicht gefunden**.

## 2. Zweigmodell und Abgrenzung zu Chemie 8 und Chemie 10

- **NTG (35 Lektionen, Etappen 1–5):** Vollständige Abdeckung von C9 LB 1–5
  einschließlich aller Profilinhalte (`Profil:`-Markierungen: Linienspektren,
  Elektronenübergänge, Redoxreihe/Batterien, Bau von Molekülmodellen, Nachweis
  von Mehrfachbindungen, funktionelle Gruppennachweise, Viskosität/Siedetemperatur,
  Löslichkeit und quantitative Kalorimetrie beim Salzlösen).
- **HG, SG, MuG, WWG, SWG (10 Pflichtlektionen + Brückenverweis):** Diese
  Ausbildungsrichtungen beginnen Chemie erst in Jahrgangsstufe 9. Die Themen
  von C9 CH LB 2–4 entsprechen inhaltlich dem NTG-Grundlehrplan in Jahrgangsstufe 8
  und stehen vollständig in [`chemie-gymnasium-8`](../chemie-gymnasium-8/)
  (dessen `cell.json` diese Atome bereits für Jahrgangsstufe 9 in `HG`, `SG`,
  `MuG`, `WWG` und `SWG` bindet). Im Pfad dieses Pakets erscheint für `HG–SWG`
  eine Hinweiskarte mit direktem Link auf Chemie 8; anschließend folgen hier
  Berufsfelder (`quellen-berufe`), LB 5 (`ionisierungsenergie-stufen`,
  `gekuerztes-pse`, `edelgasregel-ionenladung`) und LB 6
  (`elektrolyse-loesungen`, `salzbildung-gitterenergie`,
  `redox-donator-akzeptor`, `metalle-salzloesungen`, `galvanische-elemente`,
  `reversibilitaet-akkus`).
- **Bewusst ausgeklammert (Chemie 10 / 11):** Oxidationszahlen und ihre Regeln,
  Brønsted-Säure-Base-Konzept, pH-Wert, Veresterung sowie $S_R$- und $A_E$-Mechanismen.
- **Status `supported` vs. `implemented`:** Vier Kompetenzzeilen in NTG LB 1
  (`recherchieren Gefahrstoffkennzeichnung`, `Durchführung ... Experimente`,
  `planen ... quantitative Experimente`, `selbst recherchierte Quellen`) tragen
  `status: "supported"`, weil eigene Laborversuche und freie Eigenrecherche im
  Unterricht stattfinden; die übrigen 29 NTG-Zeilen und 8 CH-Zeilen tragen
  `status: "implemented"`.

## 3. Altzellen-Abgleich (`replaces-de-by.json`, Vorschlag)

Gemäß `AGENTS.md` § 6 ist
[`chemie-gymnasium-9/replaces-de-by.json`](../chemie-gymnasium-9/replaces-de-by.json)
im Status **`proposal-only`** (`"approved": null`), und `chemie-gymnasium-9/cell.json`
deklariert **weder `replaces` noch `retired_items`**. Abgeglichen wurden zwei
Altzellen aus `zam-os/zam` (Stand `d1fcaaa1a391c7945f55c7808a6e68bd382706df`):

1. `de-by:gymnasium-9-chemie-redoxreaktionen-oxidationszahlen-elektrochemie`
   (4 Karten, SHA-256 `8488416060ce9d3b888b7f1a8f97ff5ffa8ed98b7fcffa2aef8de6b22c0a8026`)
2. `de-by:gymnasium-8-chemie-pse-ionenbindung-elektronenpaarbindung`
   (4 Karten, SHA-256 `9bf4187bc8dd949001ddaa649238d943416083c36030aade15f3e6d1db49faa0`) —
   von [`chemie-gymnasium-8`](../chemie-gymnasium-8/replaces-de-by.json) in PR #230
   ausdrücklich mit Kategorie C für Chemie 9 aktiv gelassen, weil
   Energiestufenmodell, Edelgasregel, Lewis-Formeln, Elektronegativität und Dipole
   im LehrplanPLUS zu Chemie 9 gehören.

Die Altzellen `de-by:gymnasium-9-chemie-stoechiometrie-saeuren-basen-protolyse`
und `de-by:gymnasium-8-chemie-stoffe-reaktionen-atommodelle-rutherford` verbleiben
im Abgleich von `chemie-gymnasium-8`, sodass keine Altkarte doppelt beansprucht
wird.

| Altkarte | Kategorie | Vorgeschlagener Ziel-Slug | Aktion (nach Freigabe) | Begründung (Kurzfassung) |
| --- | --- | --- | --- | --- |
| `01K8G9F…J01` (OZ bei Oxidation) | C | `—` | `keep-active` | Oxidationszahlen gehören nicht zu Chemie 9, sondern zu Jgst. 10/11. |
| `01K8G9F…J02` (Redox + 6 OZ-Regeln Synthese) | C | `—` | `keep-active` | Mehrteilige Synthese über OZ-Regeln und KGV-Bilanzen (Jgst. 10/11). |
| `01K8G9F…J03` (Daniell-Element Minuspol/Anode) | A | `c9g-daniell-minuspol-oxidation` | `propose-replace-after-approval` | Derselbe Einzelabruf zur Oxidationselektrode; neuer Prompt entfernt die Selbstbeantwortung „Minuspol (Anode)“. |
| `01K8G9F…J04` (Spannungsreihe + Daniell + Elektrolyse) | C | `—` | `keep-active` | Mehrteilige Synthese mit Standardpotenzialen $E^0$ (über C9 hinaus). |
| `01K8G8F…J01` (8. Hauptgruppe / Edelgase) | A | `c9g-edelgase-hauptgruppe` | `propose-replace-after-approval` | Derselbe Einzelabruf zu Edelgasen (in C8 für C9 aktiv gelassen). |
| `01K8G8F…J02` (Schalenmodell + PSE + Ionenbindung) | C | `—` | `keep-active` | Mehrteilige Synthese mit Bohr-Schalen ($2n^2$) und Ionenbindung über C8/C9 verteilt. |
| `01K8G8F…J03` (Fluor, EN = 4,0) | A | `c9g-fluor-elektronegativitaet` | `propose-replace-after-approval` | Derselbe Einzelabruf zu Fluor als elektronegativstem Element (in C8 für C9 aktiv gelassen). |
| `01K8G8F…J04` (Elektronenpaarbindung + EN + Dipole) | C | `—` | `keep-active` | Mehrteilige Synthese über C9 LB 4 und LB 5; kein einzelner Nachfolger. |

### Offene Fragen für Thomas vor der Mapping-Freigabe

1. Darf die Jahrgang-8-Altzelle `de-by:gymnasium-8-chemie-pse-ionenbindung-elektronenpaarbindung`
   (deren 4 Karten in `chemie-gymnasium-8` für Chemie 9 aktiv gelassen wurden)
   in diesen Abgleich übernommen werden?
2. Bei `01K8G9F…J03` nennt die Altkarte die Antwort „Minuspol (Anode)“ bereits im
   Fragetext – bleibt Kategorie A gegen `c9g-daniell-minuspol-oxidation` tragfähig
   oder soll die Karte besser als C aktiv bleiben?
3. Bleiben die fünf Kategorie-C-Karten (u. a. die drei Oxidationszahl-/Redox-Karten
   mit Schwerpunkt C10/C11) wie vorgeschlagen aktiv (`keep-active`) statt stillgelegt?
4. Ist die Abgrenzung bestätigt, `de-by:gymnasium-9-chemie-stoechiometrie-saeuren-basen-protolyse`
   weiterhin ausschließlich in `chemie-gymnasium-8` zu führen?
