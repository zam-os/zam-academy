# Quellen- und Evidenzprotokoll: `traegheit-besiegen` (Stufe 2 · LB 1 bis LB 4)

- **Stand der Live-Prüfung:** `2026-12-22`
- **Paketversion:** `0.1` (16 Lektionen, 6 Hauptlabore, 64 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-22-traegheit-besiegen-konzept.md](plans/2026-12-22-traegheit-besiegen-konzept.md)

## 1. Verlinkte Seiten in App, `coverage.json` und `cell.json` (84 URLs)

Alle 84 Adressen wurden am 2026-12-22 für Stufe 2 mit `curl -sL -A "Mozilla/5.0"` abgerufen, auch die 50 aus Stufe 1. Alle antworteten mit HTTP 200. Eine Weiterleitung gab es nur bei `ghibellini-2025`: Nature hängt ohne Cookies einen Hinweis an dieselbe Adresse an.

- **HTML-Titel:** Bei 60 Seiten wurde der `<title>` in diesem Abruf gelesen. `gardiner-2025` ist eine PDF-Datei; hier stammt der Titel aus dem Dokument.
- **PubMed Central:** Die 23 PMC-Seiten zeigten dem Skript in diesem Abruf eine Bot-Abfrage. Die Titel in der Tabelle stammen aus früheren Abrufen am selben Tag. Zusätzlich wurden Titel und Erstautor aller 23 Arbeiten über die offizielle NCBI-Schnittstelle (`esummary`, `db=pmc`) mit den Angaben der App verglichen; sie stimmen überein.
- **Rufnummern und Sprechzeiten:** TelefonSeelsorge, 116 117, Info-Telefon Depression, BIÖG-Telefonberatung und Sucht- und Drogen-Hotline wurden für Stufe 2 noch einmal auf den Seiten der Anbieter gelesen. Es gab keine Änderung.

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
| `reinecke-2014` | Using media as a stress reducer after a tough day at work can lead to feelings of guilt and failure \| Press & Media | https://press.uni-mainz.de/using-media-as-a-stress-reducer-after-a-tough-day-at-work-can-lead-to-feelings-of-guilt-and-failure/ |
| `valkenburg-2022` | UvA DARE \| The associations of active and passive social media use with well-being: A critical scoping review | https://dare.uva.nl/id/84d4c237-0e0c-4453-9845-46de19d56ca7 |
| `castelo-2025` | Blocking mobile internet on smartphones improves sustained attention, mental health, and subjective well-being - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC11834938/ |
| `schaffner-2025` | [2412.16040] An Experimental Study Of Netflix Use and the Effects of Autoplay on Watching Behaviors | https://arxiv.org/abs/2412.16040 |
| `allcott-2022` | Digital Addiction \| NBER | https://www.nber.org/papers/w28936 |
| `collins-2014` | Gamers find it easier to relax and detach from work \| BPS | https://www.bps.org.uk/research-digest/gamers-find-it-easier-relax-and-detach-work |
| `who-gaming` | Gaming disorder | https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder |
| `billieux-2015` | Are we overpathologizing everyday life? A tenable blueprint for behavioral addiction research - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC4627665/ |
| `stothart-2015` | You’re A Distracted Driver Even When You Ignore That Text – Association for Psychological Science – APS | https://www.psychologicalscience.org/news/motr/youre-distracted-even-when-you-ignore-that-text.html |
| `kushlev-2016` | Study: Smartphone Alerts Increase Inattention – and Hyperactivity \| UVA Today Archives | https://archive.news.virginia.edu/content/study-smartphone-alerts-increase-inattention-and-hyperactivity/ |
| `gruening-2023` | Directing smartphone use through the self-nudge app one sec - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC9974409/ |
| `android-dnd` | Unterbrechungen mit „Bitte nicht stören“ und anderen Modi auf Android-Geräten einschränken - Android-Hilfe | https://support.google.com/android/answer/9069335?hl=de |
| `apple-focus` | Fokus auf dem iPhone einrichten - Apple Support (DE) | https://support.apple.com/de-de/guide/iphone/iphd6288a67f/ios |
| `bbk-nina` | Warn-App NINA - BBK | https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/warn-app-nina_node.html |
| `bbk-cell-broadcast` | Cell Broadcast - BBK | https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warnung-in-Deutschland/So-werden-Sie-gewarnt/Cell-Broadcast/cell-broadcast_node.html |
| `gardiner-2025` | The effect of alcohol on subsequent sleep in healthy adults: A systematic review and meta-analysis (Titel in der PDF-Datei) | https://researchmgt.monash.edu/ws/portalfiles/portal/709777959/709777657-oa.pdf |
| `kdl-schlaf` | Alkohol und Schlaf: Alkohol? Kenn dein Limit. | https://www.kenn-dein-limit.de/alkoholkonsum/folgen-von-alkohol/alkohol-und-schlaf/ |
| `dhs-empfehlung` | Empfehlungen zum Umgang mit Alkohol | https://www.dhs.de/suechte/alkohol/empfehlungen-zum-umgang-mit-alkohol/ |
| `dge-alkohol` | Es gibt keine potenziell gesundheitsfördernde und sichere Alkoholmenge für einen unbedenklichen Konsum. \| DGE | https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/positionen/alkohol/ |
| `who-alkohol` | No level of alcohol consumption is safe for our health | https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health |
| `kaner-2018` | Effectiveness of brief alcohol interventions in primary care populations - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491186/ |
| `sonnentag-fritz-2007` | The Recovery Experience Questionnaire : Development and Validation of a Measure for Assessing Recuperation and Unwinding From Work | https://kops.uni-konstanz.de/entities/publication/901f4299-e3f5-46af-99cb-a27bdd4bca71 |
| `bennett-2018` | RePub, Erasmus University Repository: Recovery from work-related effort: A meta-analysis | https://repub.eur.nl/pub/105021 |
| `tenbrummelhuis-2012` | RePub, Erasmus University Repository: Staying engaged during the week: the effect of off-job activities on next day work engagement. | https://repub.eur.nl/pub/40892 |
| `newman-2014` | EconPapers: Leisure and Subjective Well-Being: A Model of Psychological Mechanisms as Mediating Factors | https://econpapers.repec.org/article/sprjhappi/v_3a15_3ay_3a2014_3ai_3a3_3ap_3a555-578.htm |
| `kang-2019` | Reach for your cell phone at your own risk: The cognitive costs of media choice for breaks - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC7044622/ |
| `arbzg-4` | § 4 ArbZG - Einzelnorm | https://www.gesetze-im-internet.de/arbzg/__4.html |
| `arbzg-7` | § 7 ArbZG - Einzelnorm | https://www.gesetze-im-internet.de/arbzg/__7.html |
| `loy-2013` | UGA kinesiology researchers find single bout of exercise boosts energy - UGA Today | https://news.uga.edu/uga-kinesiology-exercise-boosts-energy/ |
| `who-bewegung` | Physical activity | https://www.who.int/news-room/fact-sheets/detail/physical-activity |
| `white-2019` | Spending at least 120 minutes a week in nature is associated with good health and wellbeing - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC6565732/ |
| `gbund-herzinfarkt` | Herzinfarkt: Ursachen, Behandlung, Rehabilitation | https://gesund.bund.de/herzinfarkt |
| `mak-2023` | Hobby engagement and mental wellbeing among people aged 65 years and older in 16 countries - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC10504079/ |
| `sharif-2021` | Too Much Free Time? Blame Solitude or Lack of Productive Activity - UCLA Anderson Review | https://anderson-review.ucla.edu/too-much-free-time-blame-solitude-or-lack-of-productive-activity/ |

## 2. Studien ohne frei prüfbare Seite (10, nur mit DOI genannt)

Diese Arbeiten stehen in der App ohne Link. Keine Kernaussage stützt sich nur auf sie: Ein Test verlangt für jede Aussage mindestens eine verlinkte Quelle aus Abschnitt 1.

- `sonnentag-2018`: Sonnentag, S. (2018): The recovery paradox. Research in Organizational Behavior 38, 169–185. DOI 10.1016/j.riob.2018.11.002
- `karabinski-2021`: Karabinski, T. et al. (2021): Interventions for improving psychological detachment from work. Journal of Occupational Health Psychology 26(3), 224–242. DOI 10.1037/ocp0000280
- `steel-2007`: Steel, P. (2007): The nature of procrastination. Psychological Bulletin 133(1), 65–94. DOI 10.1037/0033-2909.133.1.65
- `horne-1996`: Horne, J. A. & Reyner, L. A. (1996): Counteracting driver sleepiness. Psychophysiology 33(3), 306–309. DOI 10.1111/j.1469-8986.1996.tb00428.x
- `dalton-2012`: Dalton, A. N. & Spiller, S. A. (2012): Too Much of a Good Thing: The Benefits of Implementation Intentions Depend on the Number of Goals. Journal of Consumer Research 39(3), 600–614. DOI 10.1086/664500
- `buehler-1994`: Buehler, R., Griffin, D. & Ross, M. (1994): Exploring the “planning fallacy”. Journal of Personality and Social Psychology 67(3), 366–381. DOI 10.1037/0022-3514.67.3.366
- `hyndman-2026`: Hyndman, K. & Bisin, A. (2026): Replication of “Procrastination, Deadlines, and Performance”. Psychological Science 37(8), 557–571. DOI 10.1177/09567976261460772
- `reinecke-2016`: Reinecke, L. & Hofmann, W. (2016): Slacking Off or Winding Down? Human Communication Research 42(3), 441–461. DOI 10.1111/hcre.12082
- `ebrahim-2013`: Ebrahim, I. O. et al. (2013): Alcohol and Sleep I: Effects on Normal Sleep. Alcoholism: Clinical and Experimental Research 37(4), 539–549. DOI 10.1111/acer.12006
- `kim-2017`: Kim, S., Park, Y. & Niu, Q. (2017): Micro-break activities at work to recover from daily work demands. Journal of Organizational Behavior 38(1), 28–44. DOI 10.1002/job.2109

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

**Stufe 2 (LB 3 und LB 4):**

- **Loy 2013** (eine einzelne Einheit Bewegung) steht nicht mehr nur mit DOI in der App. Verlinkt ist die Meldung der University of Georgia. Die Zahlen (16 Studien, 678 Personen, Energie 0,47, Ermüdung 0,03) stehen dort nicht, sondern in der Kurzfassung der Arbeit; geprüft wurden sie an der Kurzfassung bei OpenAlex.
- **Meldung statt Artikel:** Bei Reinecke 2014 (Universität Mainz), Stothart 2015 (APS), Kushlev 2016 (University of Virginia), Collins 2014 (BPS) und Sharif 2021 (UCLA Anderson) ist die Meldung einer Hochschule oder Fachgesellschaft verlinkt, weil der Artikel selbst nicht frei abrufbar war.
- **Collins 2014** (Spielen und Erholung): Die App nennt keine Spielstunden, weil die geprüfte Seite dafür keinen eindeutigen Befund hergibt.
- **Bennett 2018:** Übernommen wird nur der Vergleich der Zusammenhänge mit Müdigkeit und Tatkraft, keine einzelnen Korrelationswerte.
- **Sharif 2021:** Der Rückgang bei sehr viel freier Zeit zeigte sich nicht, wenn sie gesellig oder erfüllend genutzt wurde. Beides steht in der Lektion zusammen.
- **Alkohol und zweite Nachthälfte:** Gardiner 2025 kann für Wachzeiten und Schlafdauer kein Urteil abgeben. Die ältere Übersicht (Ebrahim 2013) und das BIÖG beschreiben mehr Unruhe. Text, Schaubild und Karte nennen das deshalb „unsicher“.
- **Alkohol und Einschlafen:** Ebrahim 2013 fand schnelleres Einschlafen bei jeder Menge, Gardiner 2025 erst ab 0,85 g pro Kilogramm; das BIÖG schreibt ohne Mengenangabe, dass man schneller einschläft. Für kleine Mengen gilt das in der App als strittig. Ein späterer Beginn des Traumschlafs zeigte sich in beiden Übersichten schon bei kleinen Mengen. Eine Verkürzung sah Ebrahim 2013 erst ab mittleren Mengen deutlich.
- **Kaner 2018:** Die 20 g pro Woche gelten für 34 Studien aus Hausarztpraxen und Notaufnahmen. In den Hausarztpraxen allein waren es 26 g, in den Notaufnahmen 10 g; nach Berücksichtigung des Erscheinungsjahrs war dieser Unterschied nicht mehr nachweisbar.
- **Grüning 2023:** Der Feldversuch (280 Personen) maß das Öffnen von Apps, der Zusatzversuch (500 Personen) das Ansehen von Videoclips. Die Rangfolge der Bausteine stammt nur aus dem Zusatzversuch.
- **Castelo 2025** hat nicht geprüft, ob ein bereitgelegter Ersatz beim Durchhalten hilft. Die App gibt das als praktischen Rat.
- **Newman 2014** ist ein Modell aus gesammelten Theorien, kein gemessener Zusammenhang. Die App bezeichnet die fünf Gründe deshalb als Modell.

## 5. Bewusst nicht gelehrt

- **Willenskraft als Akku:** Zwei große Mehrlabor-Studien fanden Unterschiede von d = 0,04 (Hagger 2016) und 0,06 (Vohs 2021), die sich nicht sicher nachweisen ließen. Die App nennt das Modell nur, um es einzuordnen.
- **Besseres Erinnern an Unerledigtes:** In der Auswertung von Ghibellini 2025 nicht bestätigt. Belegt ist die Neigung, Unterbrochenes wieder aufzunehmen.
- **Selbst gesetzte Zwischenfristen als Mittel gegen Aufschieben:** Der bekannteste Artikel wurde 2026 zurückgezogen und dient nicht als Beleg.
- **d = 0,65 für Wenn-Dann-Pläne** steht nur als älterer Wert neben dem heutigen von 0,27 für Verhalten (Sheeran 2025), korrigiert etwa 0,15 über alle Zielgrößen.
- **Feste Tageszahlen für neue Gewohnheiten** kommen nicht vor.
- **„Selbst posten tut gut, nur mitlesen schadet“:** Die Übersicht von Valkenburg 2022 stützt diese Regel nicht. Die App nennt sie nur, um sie einzuordnen.
- **„Handyverzicht macht glücklich“:** Nach zwei Wochen ohne mobiles Internet ging es Freiwilligen im Schnitt besser, aber nur 119 von 467 hielten die Sperre weitgehend durch (Castelo 2025). Die App rät nicht zum Leben offline.
- **„Ein Glas Wein hilft beim Schlafen“:** Ob ein Glas schneller einschlafen lässt, ist strittig (Abschnitt 4). Der Traumschlaf beginnt danach später, und mit der Menge wächst die Störung.
- **120 Minuten Natur als Dosis:** Es ist ein Zusammenhang aus einer Befragung (White 2019) und wird als Anregung bezeichnet.
- **Stundengrenzen für Spielsucht:** Die WHO nennt keine. Gelehrt werden die drei Merkmale, die erhebliche Beeinträchtigung und die Dauer von in der Regel mindestens zwölf Monaten.

## 6. Grenzen der Modelle

- **Erholungs-Modell (1a):** zeigt Richtungen und die Art des Belegs, keine Messwerte. Bei dauerhaft hoher Last wird der nächste Tag ohne Senkung der Last nie „stabil“.
- **Warnzeichen- & Hilfe-Lotse (1b):** erfundene Fälle, keine Diagnose, keine Eingabe eigener Gesundheitsdaten.
- **Startschwellen-Werkstatt (2a):** Die Punkte sind erfunden und so beschriftet. Der Vorsatz „motivierter sein“ ändert die Schwelle in keiner Einstellung.
- **Wenn-Dann-Plan-Werkstatt (2b):** Mehrere Pläne gelten nicht als Fehler, weil die Befunde dazu uneinheitlich sind.
- **Handy- und Reibungs-Prüfstand (3):** Die Punkte sind erfunden und so beschriftet. Die Rangfolge der Bremsen folgt Grüning 2023: Eine bloße Mahnung ändert den Zug zum Handy in keiner Einstellung. Kein Abend gelingt ohne bereitliegende Alternative oder ohne Erreichbarkeit für den Pflegedienst oder die Babysitterin.
- **Erholungs-Mix-Planer (4):** Minuten und Kraftpunkte sind Beispielwerte. Welche Erfahrung ein Baustein gibt, ist eine Vereinfachung; im Alltag erlebt das jede Person anders. Verlangt wird nur, was der Person im Beispiel gefehlt hat, nicht alle vier Erfahrungen.
- **Schaubild „Drei Nächte“:** gezeichnetes Schema ohne Minutenangaben. Belegt sind Richtung und Reihenfolge beim Traumschlaf, nicht die Länge der Balken.

## 7. Bestehende ZAM-Karten

Die Zelle enthält weder `replaces` noch `retired_items`; eine Suche in den `de-by`-Zellen von zam-os/zam (`tests/fixtures/curriculum/`) nach Aufschieben, Erholungsparadox, Wenn-Dann-Plan, Ermüdung, Sekundenschlaf und Alkoholentzug (Stufe 1) fand keine passende Karte. Themen aus `meister-klarheit-ordnung` (Umgebungsreibung am Feierabend, Wenn-Dann-Plan gegen vagen Vorsatz, 3-Minuten-Modus) und `super-eltern` (Reaktion auf eine Suizidankündigung) werden hier nicht noch einmal abgefragt.

Für Stufe 2 wurden die Karten der drei veröffentlichten Weltwissen-Pakete nach Alkohol, Schlaf, Handy, Medien, Pausen, Bewegung und Hobby durchsucht. Die DGE-Position zu Alkohol fragt `gesunde-ernaehrung` ab; sie steht hier nur im Lektionstext. `meister-klarheit-ordnung` unterscheidet Push-Hinweise von der bloßen Anwesenheit eines stummen Handys. Die Karte `tb-handy-hinweis` fragt etwas anderes: dass ein Hinweis auch dann ablenkt, wenn man nicht nachsieht.
