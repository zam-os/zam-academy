# Quellen- und Evidenzprotokoll: `traegheit-besiegen` (Stufe 1 · LB 1 und LB 2)

- **Stand der Live-Prüfung:** `2026-12-22`
- **Paketversion:** `0.0` (8 Lektionen, 4 Hauptlabore, 32 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-22-traegheit-besiegen-konzept.md](plans/2026-12-22-traegheit-besiegen-konzept.md)

## 1. Verlinkte Seiten in App, `coverage.json` und `cell.json` (50 URLs)

Alle 50 Adressen wurden am 2026-12-22 mit `curl -sL -A "Mozilla/5.0"` abgerufen. Alle antworteten mit HTTP 200 ohne Weiterleitung auf eine andere Adresse, und der HTML-`<title>` wurde gelesen. Zwei PMC-Seiten (`kroese-2014`, `aeon-2021`) zeigten dem Skript zeitweise eine Bot-Abfrage statt des Titels. Ihre Titel stammen aus einem anderen Abruf am selben Tag.

| ID | Live-`<title>` (2026-12-22) | URL |
| --- | --- | --- |
| `gbund-notfall` | Nummern für den Notfall \| gesund.bund.de | https://gesund.bund.de/notfallnummern |
| `sdd-akut` | Akute Suizidgefahr - schnelle Hilfe und Notfallkontakte - Stiftung Deutsche Depressionshilfe | https://www.deutsche-depressionshilfe.de/akut |
| `sdd-suizid` | Suizidalität erkennen & Hilfe finden - Stiftung Deutsche Depressionshilfe | https://www.deutsche-depressionshilfe.de/wissen/suizidalitaet |
| `sdd-telefon` | Info-Telefon Depression \| Beratung & Infos - Stiftung Deutsche Depressionshilfe | https://www.deutsche-depressionshilfe.de/hilfe/info-telefon |
| `psychenet` | Suizidalität - psychenet.de | https://www.psychenet.de/de/psychische-gesundheit/themen/suizidalitaet.html |
| `telefonseelsorge` | Telefon - TelefonSeelsorge® Deutschland | https://www.telefonseelsorge.de/telefon/ |
| `116117` | 116117.de - Psychotherapie | https://www.116117.de/de/psychotherapie.php |
| `iqwig-depression` | Depression \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/depression.html |
| `iqwig-hilfe` | Wer hilft bei Depressionen? \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/wer-hilft-bei-depressionen.html |
| `iqwig-burnout` | Was ist ein Burnout? \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/was-ist-ein-burnout.html |
| `degam-muedigkeit` | Müdigkeit - DEGAM | https://www.degam.de/leitlinie-s3-053-002 |
| `gbund-adhs` | ADHS: Symptome, Ursachen und Behandlung \| gesund.bund.de | https://gesund.bund.de/adhs |
| `kdl-entzug` | Alkoholentzug: Alkohol? Kenn dein Limit. | https://www.kenn-dein-limit.de/alkoholkonsum/alkoholismus/alkoholentzug/ |
| `bioeg-sucht` | BIÖG: Sucht | https://www.bioeg.de/service/beratungsangebote/sucht/ |
| `dhs-verzeichnis` | Suchthilfeverzeichnis | https://www.dhs.de/service/suchthilfeverzeichnis/ |
| `runter-vom-gas` | Unfallursache: Müdigkeit am Steuer \| Runter vom Gas | https://www.runtervomgas.de/ratgeber-und-service/unfallursachen/muedigkeit-am-steuer/ |
| `dvr-hellwach` | Hellwach und sicher in die Ferien \| Deutscher Verkehrssicherheitsrat | https://www.dvr.de/presse/presseinformationen/hellwach-und-sicher-in-die-ferien |
| `dguv-muedigkeit` | Was gegen Müdigkeit am Steuer hilft - DGUV Arbeit & Gesundheit | https://aug.dguv.de/verkehrssicherheit/muedigkeit-am-steuer/ |
| `adac-sekundenschlaf` | Sekundenschlaf am Steuer: Symptome, Vorbeugung und was bei Unfall gilt | https://www.adac.de/gesundheit/gesund-unterwegs/strasse/muedigkeit-sekundenschlaf-auto/ |
| `who-arbeit` | Mental health at work | https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work |
| `arbschg-4` | § 4 ArbSchG - Einzelnorm | https://www.gesetze-im-internet.de/arbschg/__4.html |
| `wendsche-2017` | A Meta-Analysis on Antecedents and Outcomes of Detachment from Work - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC5233687/ |
| `steed-2021` | "Leaving Work at Work: A Meta-Analysis on Employee Recovery From Work" by Laurens Bujold Steed, Brian W. Swider et al. | https://pdxscholar.library.pdx.edu/busadmin_fac/146/ |
| `hahn-2011` | Learning how to recover from job stress : Effects of a recovery training program on recovery, recovery-related self-efficacy, and well-being | https://kops.uni-konstanz.de/entities/publication/9abecf9d-b44a-44d9-bddb-b888ba9a464c |
| `kroese-2014` | Bedtime procrastination: introducing a new area of procrastination - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC4062817/ |
| `scullin-2018` | The Effects of Bedtime Writing on Difficulty Falling Asleep: A Polysomnographic Study Comparing To-Do Lists and Completed Activity Lists - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC5758411/ |
| `hagger-2016` | A Multilab Preregistered Replication of the Ego-Depletion Effect | https://kops.uni-konstanz.de/entities/publication/b014f185-b8d7-4fb7-85de-173bc46581f1 |
| `vohs-2021` | A Multisite Preregistered Paradigmatic Test of the Ego-Depletion Effect - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC12422598/ |
| `duckworth-2016` | Situational Strategies for Self-Control - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC4736542/ |
| `milyavskaya-2017` | PsyArXiv · What’s so great about self-control? Examining the importance of effortful self-control and temptation in predicting real-life depletion and goal attainment | https://www.psyarxiv.org/preprint/mg7w3/v1 |
| `barham-2023` | Are Fatigue and Sleepiness the Same? A Brief Introduction to the Differences and Similarities and Their Implications for Work Safety - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC11440622/ |
| `trudel-2025` | Boredom signals deviation from a cognitive homeostatic set point - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC11811027/ |
| `albulescu-2022` | "Give me a break!" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC9432722/ |
| `wender-2022` | The Effect of Chronic Exercise on Energy and Fatigue States: A Systematic Review and Meta-Analysis of Randomized Trials - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC9206544/ |
| `sirois-pychyl-2013` | Procrastination and the Priority of Short-Term Mood Regulation: Consequences for Future Self - White Rose Research Online | https://eprints.whiterose.ac.uk/id/eprint/91793/ |
| `sirois-2014` | Procrastination and Stress: Exploring the Role of Self-compassion - White Rose Research Online | https://eprints.whiterose.ac.uk/id/eprint/91791/ |
| `beutel-2016` | Procrastination, Distress and Life Satisfaction across the Age Range – A German Representative Community Study - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC4752450/ |
| `johansson-2023` | Associations Between Procrastination and Subsequent Health Outcomes Among University Students in Sweden - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC9857662/ |
| `rozental-2018` | Targeting Procrastination Using Psychological Treatments: A Systematic Review and Meta-Analysis - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC6125391/ |
| `niermann-2014` | The relation between procrastination and symptoms of attention‐deficit hyperactivity disorder (ADHD) in undergraduate students - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC6878228/ |
| `mccrea-2008` | Construal Level and Procrastination | https://kops.uni-konstanz.de/entities/publication/42507a45-e0af-45cf-a38e-51b39cb0e5f4 |
| `ghibellini-2025` | Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects \| Humanities and Social Sciences Communications | https://www.nature.com/articles/s41599-025-05000-w |
| `gollwitzer-2006` | Implementation intentions and goal achievement : a meta-analysis of effects and processes | https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f |
| `sheeran-2025` | The when and how of planning : Meta-analysis of the scope and components of implementation intentions in 642 tests | https://kops.uni-konstanz.de/entities/publication/cf394f1f-49d8-4256-bf24-df7af124514a |
| `wang-2021` | A Meta-Analysis of the Effects of Mental Contrasting With Implementation Intentions on Goal Attainment - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/ |
| `thomas-koenig-2018` | Knowledge of Previous Tasks: Task Similarity Influences Bias in Task Duration Predictions - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC5976789/ |
| `harkin-2016` | Does Monitoring Goal Progress Promote Goal Attainment? A Meta-Analysis of the Experimental Evidence. - White Rose Research Online | https://eprints.whiterose.ac.uk/id/eprint/87431/ |
| `aeon-2021` | Does time management work? A meta-analysis - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC7799745/ |
| `bisin-hyndman-2020` | Present-Bias, Procrastination and Deadlines in a Field Experiment \| NBER | https://www.nber.org/papers/w19874 |
| `bianchi-2021` | "Is burnout a depressive condition? A 14-sample meta-analytic and bifac" by Renzo Bianchi, Jay Verkuilen et al. | https://academicworks.cuny.edu/gc_pubs/707/ |

## 2. Studien ohne frei prüfbare Seite (8, nur mit DOI genannt)

Diese Arbeiten stehen in der App ohne Link. Keine Kernaussage stützt sich nur auf sie: Ein Test verlangt für jede Aussage mindestens eine verlinkte Quelle aus Abschnitt 1.

- `sonnentag-2018`: Sonnentag, S. (2018): The recovery paradox. Research in Organizational Behavior 38, 169–185. DOI 10.1016/j.riob.2018.11.002
- `karabinski-2021`: Karabinski, T. et al. (2021): Interventions for improving psychological detachment from work. Journal of Occupational Health Psychology 26(3), 224–242. DOI 10.1037/ocp0000280
- `loy-2013`: Loy, B. D., O’Connor, P. J. & Dishman, R. K. (2013): The effect of a single bout of exercise on energy and fatigue states. Fatigue 1(4), 223–242. DOI 10.1080/21641846.2013.843266
- `steel-2007`: Steel, P. (2007): The nature of procrastination. Psychological Bulletin 133(1), 65–94. DOI 10.1037/0033-2909.133.1.65
- `horne-1996`: Horne, J. A. & Reyner, L. A. (1996): Counteracting driver sleepiness. Psychophysiology 33(3), 306–309. DOI 10.1111/j.1469-8986.1996.tb00428.x
- `dalton-2012`: Dalton, A. N. & Spiller, S. A. (2012): Too Much of a Good Thing: The Benefits of Implementation Intentions Depend on the Number of Goals. Journal of Consumer Research 39(3), 600–614. DOI 10.1086/664500
- `buehler-1994`: Buehler, R., Griffin, D. & Ross, M. (1994): Exploring the “planning fallacy”. Journal of Personality and Social Psychology 67(3), 366–381. DOI 10.1037/0022-3514.67.3.366
- `hyndman-2026`: Hyndman, K. & Bisin, A. (2026): Replication of “Procrastination, Deadlines, and Performance”. Psychological Science 37(8), 557–571. DOI 10.1177/09567976261460772

## 3. Wie die App die Sicherheit von Aussagen zeigt

Unter jedem Absatz stehen die Kernaussagen mit einer von drei Angaben und der Quelle.

- **in Experimenten geprüft:** Verglichen wurde mit einer anderen Bedingung oder Gruppe.
- **Zusammenhang beobachtet:** Zwei Dinge treten gemeinsam auf, die Ursache bleibt offen.
- **fachliche Empfehlung:** Fachleute, Leitlinien oder Behörden raten dazu oder ordnen es so ein.

## 4. Abweichungen vom Konzept

- **Zusätzlich verwendet:** Barham 2023 (Schläfrigkeit und Ermüdung), Trudel 2025 (Langeweile), Scullin 2018 (Aufschreiben vor dem Schlafen), Hahn 2011 (Erholungstraining), Thomas & König 2018 (Zeitschätzung), Bisin & Hyndman 2020 (Fristen im Feldversuch). Alle sechs haben eine frei lesbare Seite.
- **Bianchi 2021** (Burnout und Depression): Verlinkt ist die Seite der Arbeit im Repositorium der City University of New York mit dem Abstract, weil die Verlagsseite Skripte abweist. Die Korrelation von 0,80 gilt der Erschöpfung, nicht einem Burnout-Gesamtwert.
- **Wender 2022** (Training und Ermüdung): Der Wert g = −0,374 beruht auf 37 von 172 Effektschätzungen. Die übrigen betreffen Energie und Vitalität. Die Zahl von 81 Studien gilt der ganzen Auswertung; das Konzept wurde an dieser Stelle berichtigt.
- **Hyndman & Bisin 2026** (Wiederholungsstudie zu Zwischenfristen): Die freie Fassung bei PMC ist noch gesperrt. Die Arbeit steht nur mit DOI in der App; verlinkt ist das NBER-Papier von Bisin & Hyndman.
- **Ekers 2014** (Verhaltensaktivierung): Die Seite ließ sich nicht prüfen. Die Arbeit wird nicht verwendet.

## 5. Bewusst nicht gelehrt

- **Willenskraft als Akku:** Zwei große Mehrlabor-Studien fanden Unterschiede von d = 0,04 (Hagger 2016) und 0,06 (Vohs 2021), die sich nicht sicher nachweisen ließen. Die App nennt das Modell nur, um es einzuordnen.
- **Besseres Erinnern an Unerledigtes:** In der Auswertung von Ghibellini 2025 nicht bestätigt. Belegt ist die Neigung, Unterbrochenes wieder aufzunehmen.
- **Selbst gesetzte Zwischenfristen als Mittel gegen Aufschieben:** Der bekannteste Artikel wurde 2026 zurückgezogen und dient nicht als Beleg.
- **d = 0,65 für Wenn-Dann-Pläne** steht nur als älterer Wert neben dem heutigen von 0,27 für Verhalten (Sheeran 2025), korrigiert etwa 0,15 über alle Zielgrößen.
- **Feste Tageszahlen für neue Gewohnheiten** kommen nicht vor.

## 6. Grenzen der Modelle

- **Erholungs-Modell (1a):** zeigt Richtungen und die Art des Belegs, keine Messwerte. Bei dauerhaft hoher Last wird der nächste Tag ohne Senkung der Last nie „stabil“.
- **Warnzeichen- & Hilfe-Lotse (1b):** erfundene Fälle, keine Diagnose, keine Eingabe eigener Gesundheitsdaten.
- **Startschwellen-Werkstatt (2a):** Die Punkte sind erfunden und so beschriftet. Der Vorsatz „motivierter sein“ ändert die Schwelle in keiner Einstellung.
- **Wenn-Dann-Plan-Werkstatt (2b):** Mehrere Pläne gelten nicht als Fehler, weil die Befunde dazu uneinheitlich sind.

## 7. Bestehende ZAM-Karten

Die Zelle enthält weder `replaces` noch `retired_items`; eine Suche in den `de-by`-Zellen von zam-os/zam (`tests/fixtures/curriculum/`) nach Aufschieben, Erholungsparadox, Wenn-Dann-Plan, Ermüdung, Sekundenschlaf und Alkoholentzug fand keine passende Karte. Themen aus `meister-klarheit-ordnung` (Umgebungsreibung am Feierabend, Wenn-Dann-Plan gegen vagen Vorsatz, 3-Minuten-Modus) und `super-eltern` (Reaktion auf eine Suizidankündigung) werden hier nicht noch einmal abgefragt.
