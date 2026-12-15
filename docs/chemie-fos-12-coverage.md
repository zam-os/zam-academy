# Chemie 12 Fachoberschule – Lehrplanabgleich und Altbestand

Stand des Abgleichs: **10. Dezember 2026**.

## 1. Abgedeckte Fachlehrpläne (LehrplanPLUS Bayern)

LehrplanPLUS führt für Chemie 12 an der Fachoberschule zwei Fachlehrpläne. Für Sozialwesen, Wirtschaft und Gestaltung gibt es kein Chemie 12: Die Adressen `…/fos/12/chemie/s`, `…/w` und `…/g` liefern nur die Startseite (geprüft am 2026-12-10).

| Ausbildungsrichtung | Offizielle URL | Abrufdatum | SHA-256 der gespeicherten Seite | Kompetenzerwartungen | Lektionen |
| --- | --- | --- | --- | ---: | ---: |
| Technik (T) | `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/chemie/t` | 2026-12-10 | `d41e76655c9d13e372154488833001e036bffffabecd2d7f73428225220de990` | 32 | 31 |
| Agrarwirtschaft, Bio- und Umwelttechnologie (ABU) | `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/chemie/abu` | 2026-12-10 | `02088c4259d87d7b607e869e53400f48a81bed8cc56cf469b2dbfca4a8d2c990` | 40 | 38 |

Beide Fachlehrpläne sind ab Schuljahr 2018/19 gültig und haben dieselben vier Lernbereiche ohne Stundenangaben, aber unterschiedlichen Umfang: LB 2 hat in T 5 und in ABU 9 Kompetenzerwartungen, LB 3 in T 7 und in ABU 8, LB 4 in T 9 und in ABU 12. Die Kompetenzerwartungen stehen wortgleich wie auf den abgerufenen Seiten in `chemie-fos-12/coverage.json`.

Die wortgleiche Prüfung gegen die komprimierten HTML-Originale (`tests/fixtures/curriculum-t.html.gz` und `curriculum-abu.html.gz`, Leerraum normalisiert) lautet:

```sh
node chemie-fos-12/scripts/check-curriculum.mjs
```

Ergebnis: **32 T-Zeilen und 40 ABU-Zeilen, 0 nicht gefunden; beide SHA-256 stimmen.**

| Ausbildungsrichtung | Zeilen | `implemented` | `supported` |
| --- | ---: | ---: | ---: |
| T | 32 | 19 | 13 |
| ABU | 40 | 22 | 18 |

Kompetenzerwartungen, die echte Schülerexperimente, Recherche, Molekülbaukästen, Protokolle, Präsentationen oder Diskussionen verlangen, tragen den Status `supported`. Ihr `evidence`-Feld nennt, was die App vorbereitet und was im Unterricht bleibt; `implemented` steht nur, wo Erklärung, Modell und Aufgaben die Erwartung tragen.

## 2. Lektionsübersicht (38 Lektionen, 114 ZAM-Karten)

| LB | Lektion (`id`) | Titel | Ausbildungsrichtung | ZAM-Atom (`slug`) |
| --- | --- | --- | --- | --- |
| 1 | `gefahrstoffe-laborregeln` | Gefahrstoffe erkennen, sicher arbeiten, richtig entsorgen | T, ABU | `c12f-gefahrstoffe-laborregeln` |
| 1 | `erkenntnisweg-fehler` | Fragen stellen, Hypothesen prüfen, Fehler erkennen | T, ABU | `c12f-erkenntnisweg-fehler` |
| 1 | `versuche-dokumentieren-auswerten` | Versuche dokumentieren, Daten darstellen und auswerten | T, ABU | `c12f-versuche-dokumentieren-auswerten` |
| 1 | `stoff-teilchen-modelle` | Stoffebene, Teilchenebene und Modelle | T, ABU | `c12f-stoff-teilchen-modelle` |
| 1 | `modelle-organische-molekuele` | Modelle organischer Moleküle und ihre Grenzen | T, ABU | `c12f-modelle-organische-molekuele` |
| 1 | `formelsprache-gleichgewichte` | Formelsprache, Reaktionsgleichungen und Gleichgewichtspfeil | T, ABU | `c12f-formelsprache-gleichgewichte` |
| 1 | `teil-gesamtgleichungen` | Teil- und Gesamtgleichungen aufstellen | T, ABU | `c12f-teil-gesamtgleichungen` |
| 1 | `quantitative-gesetzmaessigkeiten` | Zusammenhänge quantitativ beschreiben | T, ABU | `c12f-quantitative-gesetzmaessigkeiten` |
| 1 | `quellen-bewerten` | Quellen nutzen und chemische Sachverhalte bewerten | T, ABU | `c12f-quellen-bewerten` |
| 2 | `funktionelle-gruppen-nomenklatur` | Funktionelle Gruppen benennen und vergleichen | T, ABU | `c12f-funktionelle-gruppen-nomenklatur` |
| 2 | `elementnachweis-organik` | Elemente in organischen Molekülen nachweisen | ABU | `c12f-elementnachweis-organik` |
| 2 | `erdoel-kohlenwasserstoffe` | Erdöl und Erdölprodukte: Bedeutung und Folgen | ABU | `c12f-erdoel-kohlenwasserstoffe` |
| 2 | `loesemittel-wechselwirkungen` | Lösemittel auswählen: Struktur und Wechselwirkungen | ABU | `c12f-loesemittel-wechselwirkungen` |
| 2 | `halogenierung-mechanismen` | Halogenierung: Substitution und Addition im Vergleich | T, ABU | `c12f-halogenierung-mechanismen` |
| 2 | `halogenkohlenwasserstoffe-bewerten` | Halogenkohlenwasserstoffe in Alltag und Technik bewerten | T, ABU | `c12f-halogenkohlenwasserstoffe-bewerten` |
| 2 | `aciditaet-alkohole-carbonsaeuren` | Acidität von Alkoholen und Carbonsäuren | ABU | `c12f-aciditaet-alkohole-carbonsaeuren` |
| 2 | `ester-veresterung` | Ester bilden: Veresterung und Stoffeigenschaften | T, ABU | `c12f-ester-veresterung` |
| 2 | `ester-reversibilitaet` | Ester spalten: Reversibilität und Verseifung | T, ABU | `c12f-ester-reversibilitaet` |
| 3 | `reaktionsgeschwindigkeit` | Reaktionsgeschwindigkeit aus Diagrammen bestimmen | T, ABU | `c12f-reaktionsgeschwindigkeit` |
| 3 | `reaktionsbedingungen` | Reaktionsbedingungen und Teilchenmodell | T, ABU | `c12f-reaktionsbedingungen` |
| 3 | `katalysator` | Katalysatoren: Wirkungsweise und Einsatz | T, ABU | `c12f-katalysator` |
| 3 | `chemisches-gleichgewicht` | Chemisches Gleichgewicht: statisch oder dynamisch? | T, ABU | `c12f-chemisches-gleichgewicht` |
| 3 | `massenwirkungsgesetz` | Massenwirkungsgesetz und Gleichgewichtskonstante | T, ABU | `c12f-massenwirkungsgesetz` |
| 3 | `saeure-base-gleichgewichte` | Säure-Base-Gleichgewichte und Säurekonstante | T, ABU | `c12f-saeure-base-gleichgewichte` |
| 3 | `saeurestaerke-alltagsprodukte` | Säurestärke und ätzende Wirkung im Alltag | T, ABU | `c12f-saeurestaerke-alltagsprodukte` |
| 3 | `ionenprodukt-ph-wert` | Ionenprodukt des Wassers, pH- und pOH-Wert | T, ABU | `c12f-ionenprodukt-ph-wert` |
| 3 | `puffer-biologische-systeme` | Puffersysteme in biologischen Systemen | ABU | `c12f-puffer-biologische-systeme` |
| 4 | `oxidationszahlen` | Oxidationszahlen ermitteln | T, ABU | `c12f-oxidationszahlen` |
| 4 | `redoxteilgleichungen` | Redoxteilgleichungen und Gesamtgleichung | T, ABU | `c12f-redoxteilgleichungen` |
| 4 | `redox-vs-saeure-base` | Redoxreaktion oder Säure-Base-Reaktion? | T, ABU | `c12f-redox-vs-saeure-base` |
| 4 | `alkohole-oxidieren` | Alkohole oxidieren: Aldehyde, Ketone, Carbonsäuren | T, ABU | `c12f-alkohole-oxidieren` |
| 4 | `aldehyde-ketone-nachweis` | Aldehyde und Ketone nachweisen | T, ABU | `c12f-aldehyde-ketone-nachweis` |
| 4 | `edle-unedle-metalle` | Edle und unedle Metalle | T, ABU | `c12f-edle-unedle-metalle` |
| 4 | `korrosion-kontaktkorrosion` | Korrosion und Kontaktkorrosion | ABU | `c12f-korrosion-kontaktkorrosion` |
| 4 | `korrosionsschutz` | Korrosionsschutz: passiv und aktiv | ABU | `c12f-korrosionsschutz` |
| 4 | `spannungsreihe` | Elektrochemische Spannungsreihe | T, ABU | `c12f-spannungsreihe` |
| 4 | `galvanische-zelle` | Galvanische Zelle: Trennung von Oxidation und Reduktion | T, ABU | `c12f-galvanische-zelle` |
| 4 | `batterien-akkus` | Mobile Spannungsquellen: Batterien und Akkus | T, ABU | `c12f-batterien-akkus` |

Der Lernpfad zeigt T 31 und ABU 38 Lektionen. Die Zelle hat 38 Atome mit je drei Karten (zwei `tier1_fast` mit binärem Schnellcheck, eine `tier2_synthesis` mit Musterlösung).

## 3. Altbestand (`replaces-de-by.json`)

Stand: `zam-os/zam` auf Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4` (geprüft am 2026-12-10). Unter den `de-by`-Zellen gibt es keine für Chemie an der Fachoberschule oder Berufsoberschule. Die Zelle erklärt deshalb weder `replaces` noch `retired_items`, und `chemie-fos-12/replaces-de-by.json` bleibt `proposal-only` mit `approved: null`, ohne Quellen-Fixtures und ohne Zeilen.

Die drei Gymnasium-12-Zellen zu chemischem Gleichgewicht, Säure-Base-Gleichgewichten und Elektrochemie berühren Themen, die auch Chemie 12 FOS in LB 3 und LB 4 lehrt. Ihre zwölf Karten sind aber vollständig in `chemie-gymnasium-12/replaces-de-by.json` zugeordnet (von Thomas am 2026-12-10 genehmigt). Eine zweite Zuordnung würde dieselben Lernhistorien zwei Paketen zuweisen.

| Altzelle | Alte Item-ID | Frage (gekürzt) | Kategorie im Gymnasium-12-Mapping | Aktion | Nachfolger |
| --- | --- | --- | --- | --- | --- |
| Gleichgewicht | `01K8GC50000000000000000J01` | Was charakterisiert ein homogenes chemisches System im dynamischen Gleichgewichtszustand auf molekularer und… | A | `replace` | `c12g-dynamisches-gleichgewicht` |
| Gleichgewicht | `01K8GC50000000000000000J02` | Analysiere das Massenwirkungsgesetz (MWG) und die Gleichgewichtskonstante [K c]: 1. Herleitung für eine allge… | C | `keep-active` | — |
| Gleichgewicht | `01K8GC50000000000000000J03` | Wie verschiebt sich die Gleichgewichtslage einer exothermen chemischen Reaktion ([Delta H kleiner als 0]), we… | A | `replace` | `c12g-le-chatelier-temperatur` |
| Gleichgewicht | `01K8GC50000000000000000J04` | Analysiere das Prinzip von Le Chatelier am Paradebeispiel der technischen Ammoniaksynthese (Haber-Bosch-Verfa… | C | `keep-active` | — |
| Säure-Base | `01K8GC60000000000000000J01` | Wie berechnet sich der pH-Wert einer schwachen einprotonigen Säure (z. B. Essigsäure mit [pK s gleich 4,75])… | C | `keep-active` | — |
| Säure-Base | `01K8GC60000000000000000J02` | Analysiere Säure-Base-Gleichgewichte nach Brønsted und leite die Formeln zur pH-Wert-Berechnung her: 1. Brøns… | C | `keep-active` | — |
| Säure-Base | `01K8GC60000000000000000J03` | Welcher pH-Wert stellt sich bei der Titration einer schwachen Säure (z. B. Essigsäure) mit einer starken Base… | C | `keep-active` | — |
| Säure-Base | `01K8GC60000000000000000J04` | Analysiere Titrationskurven, Äquivalenzpunkte und Puffersysteme: 1. Titrationskurven im Vergleich: * Starke S… | C | `keep-active` | — |
| Elektrochemie | `01K8GC70000000000000000J01` | An welcher Elektrode eines galvanischen Elements (z. B. Daniell-Zelle: Zink/Kupfer) findet stets die Oxidatio… | A | `replace` | `c12g-galvanische-zelle-anode` |
| Elektrochemie | `01K8GC70000000000000000J02` | Analysiere das Daniell-Element und die Nernst-Gleichung: 1. Aufbau und Funktion des Daniell-Elements: * Anode… | C | `keep-active` | — |
| Elektrochemie | `01K8GC70000000000000000J03` | Welches Funktionsprinzip ermöglicht die wiederholte elektrische Aufladung und Entladung moderner Lithium-Ione… | A | `replace` | `c12g-li-ionen-interkalation` |
| Elektrochemie | `01K8GC70000000000000000J04` | Analysiere die Elektrolyse, die Faradayschen Gesetze und den Lithium-Ionen-Akkumulator: 1. Die Elektrolyse (E… | C | `keep-active` | — |

**Entscheidung von Thomas (12. Dezember 2026):** Die FOS-12-Zelle übernimmt keine der acht noch aktiven Altkarten (Gleichgewicht J02 und J04, Elektrochemie J02 und J04, Säure-Base J01 bis J04); die Zuordnung bleibt ausschließlich im Gymnasium-12-Mapping, wie hier umgesetzt. Keine Altkarte wird eingeereiht, übertragen oder stillgelegt.

Geprüft am 2026-12-12: In den 18 thematisch passenden Atomen der FOS-12-Zelle (54 der 114 Karten) trifft keine Karte denselben Einzelabruf wie eine der acht Altkarten; einen Nachfolger der Kategorie A gibt es also nicht. Auswahl der 18 Atome: alle neun aus LB 3, aus LB 4 die acht zu Redox, Metallen, Korrosion, Spannungsreihe, galvanischer Zelle und Batterien sowie das Atom zur Acidität aus LB 2; die übrigen 20 Atome (LB 1, LB 2 ohne Acidität, aus LB 4 Oxidationszahlen, Alkohol-Oxidation und Nachweisreaktionen) betreffen nach ihrem Thema keine der acht Altkarten. Die vier mehrteiligen Synthesekarten aus Gleichgewicht und Elektrochemie tragen Inhalte, die diese Zelle nicht abbildet (ΔG°, Nernst-Gleichung, Faraday, Elektrolyse); die vier Säure-Base-Karten behandeln Themen, die im LehrplanPLUS erst in Jahrgangsstufe 13 liegen.

Nicht aufgenommen wurden die übrigen Chemie-Altzellen, weil ihre Themen nicht im Fachlehrplan Chemie 12 FOS stehen: `de-by-gymnasium-11-chemie-aminosaeuren-proteine-peptidbindung-enzyme`, `de-by-gymnasium-11-chemie-kunststoffe-polymerisation-polykondensation-duroplaste`, `de-by-gymnasium-11-chemie-naturstoffe-kohlenhydrate-glukose-staerke`, `de-by-gymnasium-13-chemie-farbstoffe-mesomerie-chromophore-azofarbstoffe-spektroskopie`, `de-by-gymnasium-13-chemie-komplexchemie-ligandenfeldtheorie-chelate-haemoglobin`.

## 4. Offene Punkte

- Lehrkraftprüfung steht aus (Paketversion 0.0).
- Erklärvideos sind bewusst nicht enthalten; sie kommen in einem eigenen Schritt dazu (Entscheidung von Thomas vom 2026-10-22).
