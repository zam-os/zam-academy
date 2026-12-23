# Quellen- und Evidenzprotokoll: `alternde-eltern` (Stufe 1 · LB 1 und LB 3)

- **Stand der Live-Prüfung:** `2026-12-23`
- **Paketversion:** `0.0` (8 Lektionen, 3 Hauptlabore, 32 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-23-alternde-eltern-konzept.md](plans/2026-12-23-alternde-eltern-konzept.md)

## 1. Verlinkte Seiten in App, `coverage.json` und `cell.json` (75 URLs)

Alle 75 Adressen wurden am 2026-12-23 mit `curl -sL -A "Mozilla/5.0"` abgerufen. Alle antworteten mit HTTP 200 ohne Weiterleitung. Gelesen wurde der HTML-`<title>`, bei 2 PDF-Dateien stattdessen das Dokument selbst. Alle 12 PMC-Seiten zeigten dem Skript beim letzten Abruf eine Bot-Abfrage statt des Titels. Diese Abfrage wurde nicht umgangen: Der Titel stammt aus der öffentlichen Schnittstelle des NCBI und ist so gekennzeichnet. Zahlen aus diesen Arbeiten wurden mit den Abstracts verglichen.

| ID | Live-`<title>` (2026-12-23) | URL |
| --- | --- | --- |
| `delir-leitlinie` | PDF: S3-Patientenleitlinie: Delir im höheren Lebensalter (AWMF-Leitlinie, Januar 2026, PDF) | https://evkb.de/fileadmin/evkb-content/help/dokumente/2026-01-s3-patientenleitlinie-delir-im-hoeheren-lebensalter.pdf |
| `gb-notfallnummern` | Nummern für den Notfall \| gesund.bund.de | https://gesund.bund.de/notfallnummern |
| `gb-schlaganfall` | Schlaganfall: Symptome und Behandlung \| gesund.bund.de | https://gesund.bund.de/schlaganfall |
| `gb-tia` | Transitorische ischämische Attacke (TIA) \| gesund.bund.de | https://gesund.bund.de/transitorische-ischaemische-attacke-tia |
| `drk-bewusstlos` | Bewusstlosigkeit überprüfen - Erste Hilfe - DRK e.V. | https://www.drk.de/hilfe-in-deutschland/erste-hilfe/bewusstlosigkeit/ |
| `iqwig-kopf` | Gehirnerschütterung \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/gehirnerschuetterung.html |
| `hirnstiftung-kopf` | Gehirnerschütterung: Kinder und ältere Menschen im Auge behalten - Deutsche Hirnstiftung | https://hirnstiftung.org/gehirnerschuetterung-kinder-und-aeltere-menschen-im-auge-behalten/ |
| `patientenservice` | 116117.de - Der Patientenservice (ärztlicher Notdienst) \| 116117.de | https://www.116117.de/de/index.php |
| `burton-2021` | Non-pharmacological interventions for preventing delirium in hospitalised non-ICU patients (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8623130/ |
| `bmg-diagnose` | Demenz - Die Diagnose \| BMG | https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-demenz/die-diagnose |
| `gb-psyche-alter` | Geistig fit bleiben im Alter \| gesund.bund.de | https://gesund.bund.de/psychische-gesundheit-im-alter |
| `gb-arztbesuch` | Gut vorbereitet für den Arztbesuch \| gesund.bund.de | https://gesund.bund.de/arztbesuch-vorbereiten |
| `stgb-203` | § 203 StGB - Einzelnorm | https://www.gesetze-im-internet.de/stgb/__203.html |
| `iqwig-alzheimer` | Alzheimer-Demenz \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/alzheimer-demenz.html |
| `kusoro-2025` | Time to Diagnosis in Dementia: A Systematic Review With Meta-Analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC12300619/ |
| `quinn-2021` | Informant Questionnaire on Cognitive Decline in the Elderly (IQCODE) for the detection of dementia within community dwelling populations (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8407460/ |
| `iqwig-depression` | Depression \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/depression.html |
| `dh-suizid` | Suizidalität erkennen & Hilfe finden - Stiftung Deutsche Depressionshilfe | https://www.deutsche-depressionshilfe.de/wissen/suizidalitaet |
| `telefonseelsorge` | TelefonSeelsorge® Deutschland \| Sorgen kann man teilen. 0800/1110111 · 0800/1110222 · 116123. Ihr Anruf ist kostenfrei. | https://www.telefonseelsorge.de/ |
| `msd-gewicht` | Unfreiwilliger Gewichtsverlust - Spezialthemen - MSD Manual Ausgabe für Patienten | https://www.msdmanuals.com/de/heim/spezialthemen/unspezifische-symptome/unfreiwilliger-gewichtsverlust |
| `iqwig-schwerhoerig` | Schwerhörigkeit und Gehörlosigkeit bei Erwachsenen | https://www.gesundheitsinformation.de/schwerhoerigkeit-und-gehoerlosigkeit-bei-erwachsenen.html |
| `gb-schwerhoerig` | Schwerhörigkeit, Gehörlosigkeit Erwachsene \| gesund.bund.de | https://gesund.bund.de/schwerhoerigkeit-gehoerlosigkeit-erwachsene |
| `iqwig-hoer-tipps` | Tipps für schwerhörige oder gehörlose Erwachsene | https://www.gesundheitsinformation.de/tipps-fuer-schwerhoerige-oder-gehoerlose-erwachsene.html |
| `gb-hoersturz` | Hörsturz: Symptome, Ursachen, Behandlung \| gesund.bund.de | https://gesund.bund.de/hoersturz |
| `ferguson-2026` | Hearing aids for mild to moderate hearing loss in adults (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC13509011/ |
| `simpson-2019` | Time From Hearing Aid Candidacy to Hearing Aid Adoption: A Longitudinal Cohort Study (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6363915/ |
| `lin-2023` | Hearing intervention versus health education control to reduce cognitive decline in older adults with hearing loss in the USA (ACHIEVE): a multicentre, randomised controlled trial (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10529382/ |
| `gb-sehen` | Sehen im Alter: Veränderungen, Risiken und Informationen | https://gesund.bund.de/sehen-im-alter |
| `iqwig-katarakt` | Grauer Star (Katarakt) \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/grauer-star-katarakt.html |
| `nakou-2025` | Loneliness, social isolation, and living alone: a comprehensive systematic review, meta-analysis, and meta-regression of mortality risks in older adults (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC11750934/ |
| `bgb-630d` | § 630d BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__630d.html |
| `bgb-1358` | § 1358 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1358.html |
| `bgb-1814` | § 1814 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1814.html |
| `bgb-1816` | § 1816 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1816.html |
| `bgb-1820` | § 1820 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1820.html |
| `bgb-1821` | § 1821 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1821.html |
| `bgb-1827` | § 1827 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1827.html |
| `bgb-1828` | § 1828 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1828.html |
| `bgb-1829` | § 1829 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1829.html |
| `bgb-1831` | § 1831 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1831.html |
| `bgb-1922` | § 1922 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1922.html |
| `lpartg-21` | § 21 LPartG - Einzelnorm | https://www.gesetze-im-internet.de/lpartg/__21.html |
| `btog-7` | § 7 BtOG - Einzelnorm | https://www.gesetze-im-internet.de/btog/__7.html |
| `gbo-29` | § 29 GBO - Einzelnorm | https://www.gesetze-im-internet.de/gbo/__29.html |
| `bgb-492` | § 492 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__492.html |
| `sgb5-31a` | § 31a SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__31a.html |
| `bmjv-notvertretung` | BMJV - Ehegattennotvertretung | https://www.bmjv.de/DE/themen/vorsorge_betreuungsrecht/ehegattennotvertretung/ehegattennotvertretung_node.html |
| `vz-vollmacht` | Vorsorgevollmacht: Warum sie so wichtig ist \| Verbraucherzentrale.de | https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/aerztinnen-und-kliniken/vorsorgevollmacht-warum-sie-so-wichtig-ist-46972 |
| `polizei-vollmacht` | Vollmachten: So schützt man sich vor Betrug | https://www.polizei-beratung.de/medienangebot/detail/29803-vollmachtsmissbrauch-v1/ |
| `iqwig-verfuegung` | Was ist eine Patientenverfügung? \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/was-ist-eine-patientenverfuegung.html |
| `gb-verfuegung` | Patientenverfügung \| gesund.bund.de | https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/alter/patientenverfuegung-und-co/patientenverfuegung |
| `bmjv-verfuegung` | BMJV - Broschüren und Infomaterial - Patientenverfügung | https://www.bmjv.de/SharedDocs/Publikationen/DE/Broschueren/Patientenverfuegung.html |
| `bryant-2013` | The accuracy of surrogate decision makers: informed consent in hypothetical acute stroke scenarios (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4225766/ |
| `detering-2010` | The impact of advance care planning on end of life care in elderly patients: randomised controlled trial (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC2844949/ |
| `goetze-2025` | Care Consistency With Care Preferences in Nursing Homes: A Cluster-Randomized Study of the Effects of an Advance Care Planning Program (BEVOR) (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC12571391/ |
| `gb-krankenhaus` | Aufenthalt vorbereiten \| gesund.bund.de | https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/alter/im-krankenhaus/aufenthalt-vorbereiten |
| `gb-notfalldaten` | Notfalldatensatz (NFD): Wichtige Informationen im entscheidenden Moment | https://gesund.bund.de/notfalldatensatz-nfd |
| `kbv-medikationsplan` | KBV - Medikationsplan | https://www.kbv.de/praxis/verordnungen/arzneimittel/medikationsplan |
| `gb-epa` | Die elektronische Patientenakte \| gesund.bund.de | https://gesund.bund.de/die-elektronische-patientenakte |
| `zvr-irrtuemer` | Häufige Irrtümer \| Zentrales Vorsorgeregister | https://www.vorsorgeregister.de/privatpersonen/haeufige-irrtuemer |
| `zvr-privat` | Privatpersonen \| Zentrales Vorsorgeregister | https://www.vorsorgeregister.de/privatpersonen |
| `vz-digital` | Digitale Vorsorge, digitaler Nachlass: Was passiert mit meinen Daten? \| Verbraucherzentrale.de | https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/digitale-vorsorge-digitaler-nachlass-was-passiert-mit-meinen-daten-12002 |
| `polizei-schockanrufe` | Schockanruf: So schützen Sie sich vor Telefonbetrug | https://www.polizei-beratung.de/themen-und-tipps/betrug/schockanrufe/ |
| `polizei-enkeltrick` | Enkeltrick Betrug \| polizei-beratung.de | https://www.polizei-beratung.de/themen-und-tipps/betrug/enkeltrick/ |
| `polizei-falsche` | Falscher Polizist \| polizei-beratung.de | https://www.polizei-beratung.de/themen-und-tipps/betrug/betrug-durch-falsche-polizisten/ |
| `polizei-phishing` | Beim Phishing greifen Betrüger sensible Daten ab | https://www.polizei-beratung.de/themen-und-tipps/gefahren-im-internet/phishing/ |
| `scheibe-2014` | Forewarning reduces fraud susceptibility in vulnerable consumers (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4199235/ |
| `burnes-2017` | Prevalence of Financial Fraud and Scams Among Older Adults in the United States: A Systematic Review and Meta-Analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC5508139/ |
| `sperr-notruf` | Home - Sperr-Notruf | https://www.sperr-notruf.de/ |
| `pflegetelefon` | Pflegetelefon - BMBFSFJ | https://www.bmbfsfj.bund.de/bmbfsfj/themen/aeltere-menschen/hilfe-und-pflege/servicetelefon-pflege-und-informationsportal-wege-zur-pflege |
| `zqp-krise` | Gewalt in der Pflege - Stiftung ZQP | https://www.zqp.de/schwerpunkt/gewalt-pflege/ |
| `bvl-giftnotruf` | BVL - Liste der Giftnotrufzentralen | https://www.bvl.bund.de/DE/Arbeitsbereiche/01_Lebensmittel/03_Verbraucher/09_InfektionenIntoxikationen/02_Giftnotrufzentralen/lm_LMVergiftung_giftnotrufzentralen_node.html |
| `gb-hitze` | Hitze: Ältere und Pflegebedürftige \| gesund.bund.de | https://gesund.bund.de/hitze-pflegebeduerftigkeit |
| `drk-hitzschlag` | Hitzschlag - was tun? - DRK e.V. | https://www.drk.de/hilfe-in-deutschland/erste-hilfe/hitzschlag/ |
| `dalzg-autofahren` | PDF: Deutsche Alzheimer Gesellschaft: Informationsblatt 19, Autofahren und Demenz (PDF) | https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt19_autofahren_dalzg.pdf |

## 2. Studien ohne frei prüfbare Seite (1, nur mit DOI genannt)

Diese Arbeit steht in der App ohne Link. Keine Kernaussage stützt sich nur auf sie: Ein Test verlangt für jede Aussage mindestens eine verlinkte Quelle aus Abschnitt 1.

- `shalowitz-2006`: Shalowitz, D. I. et al. (2006): The accuracy of surrogate decision makers: a systematic review. Archives of Internal Medicine 166(5), 493–497. DOI 10.1001/archinte.166.5.493. Gelesen wurde nur der Abstract, über die Schnittstelle des NCBI (PubMed-Nummer 16534034). Die PubMed-Seite selbst antwortet Prüfskripten mit einer Bot-Abfrage, deshalb steht in der App die Nummer und kein Link. Verlinkt ist daneben `bryant-2013`; diese Arbeit fasst die Zahl von 68 % zusammen.

## 3. Wie die App die Sicherheit von Aussagen zeigt

Unter jedem Absatz stehen die Kernaussagen mit einer von vier Angaben und der Quelle.

- **in Experimenten geprüft:** Verglichen wurde mit einer anderen Bedingung oder Gruppe.
- **in Daten beobachtet:** Gezählt, geschätzt oder verglichen wurde, ohne einzugreifen. Bei Zusammenhängen bleibt die Ursache offen. Ein Test verbietet dort „senkt“, „verhindert“, „schützt“ und „verlängert“.
- **fachliche Empfehlung:** Fachleute, Leitlinien oder Behörden raten dazu oder ordnen es so ein.
- **rechtlich geregelt:** Es steht in einem Gesetz. Jede dieser 21 Aussagen nennt zuerst die Norm, eine Erläuterung steht höchstens als zweite Quelle dahinter.

**Rechtsstand:** Telefonnummern, Beträge und gesetzliche Fristen stehen nur in `src/data/rechtsstand.ts`, mit Quelle und Prüfdatum. Ein Test durchsucht alle anderen Quelltexte danach. Keine Karte fragt Beträge oder Fristen ab.

## 4. Eigene Festlegungen und Abweichungen vom Konzept

- **Plötzlich verwirrt zu Hause: `112`.** Die S3-Patientenleitlinie nennt jedes Delir einen Notfall und verlangt schnellstmögliche ärztliche oder pflegerische Hilfe, nennt aber keine Nummer. Die `112` ist eine vorsichtige Festlegung dieses Pakets (Konzept, Abschnitt 6), und die Lektion sagt das. In Klinik und Heim ist das Personal der erste Weg.
- **Sturz auf den Kopf mit Blutverdünnern:** Das Konzept stützte sich auf den britischen NHS und verlangte eine deutsche Quelle. Die Deutsche Hirnstiftung schreibt, dass mit solchen Medikamenten schon kleinere Krafteinwirkungen eine Hirnblutung auslösen können, und empfiehlt bei älteren Menschen auch ohne Symptome eine Überwachung in den ersten 24 Stunden. Das IQWiG rät allgemein, sich bei einer Kopfverletzung (not-)ärztlich untersuchen zu lassen. Der Schutzhinweis verbindet diese drei Aussagen; einen eigenen Satz zu Blutverdünnern und sofortigem ärztlichem Rat hat nur der NHS.
- **Notvertretung unter Eheleuten:** Das Gesetz erfasst auch Behandlungsverträge und Verträge über eilige Maßnahmen der Reha und Pflege (§ 1358 Abs. 1 Nr. 2 BGB). Einen dauerhaften Heimvertrag zählt die App nicht dazu. Das ist unsere Lesart des Wortlauts.
- **Hitzschlag:** Der Hinweis stellt die `112` an den Anfang, wie in `gesunder-koerper`. Das DRK nennt Schatten, feuchte Tücher und Trinken nur bei vollem Bewusstsein, ordnet den Notruf in seiner Aufzählung aber später ein.
- **Digitale Konten:** Die Liste mit Zugängen gehört an einen sicheren Ort. In die Mappe kommt nur, wo sie liegt, denn die Mappe ist für fremde Menschen im Notfall gedacht. Beim Bankkonto rät die Lektion zu einem eigenen Zugang für die bevollmächtigte Person. Das Konzept ist an dieser Stelle angepasst.
- **Vorausplanung:** Die 86 % und 30 % aus Detering 2010 stehen neben den Fallzahlen (25 von 29, 8 von 27), dahinter der Befund aus 44 deutschen Pflegeheimen ohne messbaren Unterschied (Götze 2025).
- **Zeichen-Lotse, zweites Ziel:** Das Konzept verlangt nur Hildes stille Veränderung. Dazu kommt jetzt, jeden der drei ruhigeren Wege einmal richtig zu wählen. Sonst ließe sich das Ziel erreichen, indem man immer `112` wählt.
- **Eltern im Ausland:** Unter „Nachschlagen“ steht, dass dort andere Regeln und andere Nummern gelten können. Eine eigene Lektion gibt es nicht.

## 5. Bewusst nicht gelehrt

- **„Im Notfall dürfen die Kinder entscheiden.“** Der Satz steht nur dort, wo eine Lektion ihn prüft und richtigstellt. Der Vorsorge-Kompass zeigt in keiner Einstellung auf Kinder ohne Vollmacht oder Bestellung durch das Gericht.
- **Ein Test aus dem Internet statt einer Abklärung:** Allein angewendet führt auch der gut untersuchte Fragebogen IQCODE zu vielen Fehldiagnosen und falschen Entwarnungen (Quinn 2021).
- **„Ein Hörgerät verhindert Demenz.“** In ACHIEVE bremsten Hörgeräte und Beratung den geistigen Abbau in der gesamten Gruppe nicht (Lin 2023). Die Lektion verspricht nur, was für das Zurechtkommen im Alltag belegt ist (Ferguson 2026).
- **Einsamkeit als Todesursache:** Nakou 2025 zeigt einen Zusammenhang. Die Lektion sagt, dass sich die Ursache daraus nicht ablesen lässt.
- **Vorbeugung von Demenz, Anleitung zu Selbsttests, Methoden bei Suizid:** kommen nicht vor. Karten zu Lebensmüdigkeit fragen nur nach dem nächsten Hilfeschritt.

## 6. Grenzen der Modelle

- **Zeichen-Lotse (1):** zwölf erfundene Fälle mit je einem richtigen Weg. Keine Diagnose, keine Eingabe eigener Beobachtungen. Die `112` zu früh zu rufen nennt das Labor unpassend, nie gefährlich.
- **Vorsorge-Kompass (2):** zeigt den Grundsatz in vier Fragen (selbst entscheiden, Notfallbehandlung, Vollmacht, Eheleute). Einzelheiten einer echten Vollmacht, Streit über deren Auslegung und Regeln anderer Staaten bildet er nicht ab.
- **Anruf-Prüfstand (3):** sechs erfundene Anrufe. Die Druckkurve zählt, wie viele der vier Druckmittel bisher vorkamen. Sie misst weder Angst noch die Wahrscheinlichkeit eines Betrugs.
- **Zeitachse:** gestaucht (logarithmisch) mit groben Spannen zum Lernen, keine Grenzwerte für eine Diagnose.
- **Gesprächsrunde:** Die vier Lärmstufen haben keine Einheit und sind keine gemessenen Dezibel.

## 7. Bestehende ZAM-Karten

Die Zelle enthält weder `replaces` noch `retired_items`, denn Vorgängerkarten gibt es nicht. Nicht noch einmal gefragt werden der FAST-Test, Gleichgewicht und Hitzschlag (`gesunder-koerper`), die Hauptsymptome einer Depression (`traegheit-besiegen`), Aufbewahrungsfristen (`meister-klarheit-ordnung`) und der Aufbau des Gehirns (`nt-mittelschule-10`). Grundlage ist die Stichwortsuche im Konzept, Abschnitt 5.4.

## 8. Vor Stufe 2 zu prüfen

- Ist das Pflegeneuordnungsgesetz im Bundesgesetzblatt verkündet, und stimmt es mit der Drucksache überein, auf die sich das Konzept stützt? Stufe 1 hängt davon nicht ab.
- Gelten Nummern und Zeiten der Hilfsstellen noch?
