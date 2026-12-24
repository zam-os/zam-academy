# Quellen- und Evidenzprotokoll: `alternde-eltern` (Stufe 3 · LB 1 bis LB 6)

- **Stand der Live-Prüfung:** `2026-12-23`, für die 55 neuen Seiten der Stufe 3 noch einmal am `2026-12-24`
- **Paketversion:** `0.2` (22 Lektionen, 8 Hauptlabore, 88 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-23-alternde-eltern-konzept.md](plans/2026-12-23-alternde-eltern-konzept.md)

## 1. Verlinkte Seiten in App, `coverage.json` und `cell.json` (191 URLs)

Alle 191 Adressen wurden mit `curl -sL -A "Mozilla/5.0"` abgerufen: 75 für Stufe 1 und 59 für Stufe 2 (ab `sgb11-14`) am 2026-12-23, 55 neue für Stufe 3 (ab `sgb11-40`) am 2026-12-23 und noch einmal am 2026-12-24, dazu `bgb-1944` und `zqp-trinken` nach dem Review am 2026-12-24. Alle antworteten mit HTTP 200. Nur `pflege-charta` leitet weiter, und zwar auf dieselbe Datei unter `www.zqp.de`; zwei Gesetzesseiten antworteten erst beim zweiten Abruf. Gelesen wurde der HTML-`<title>`, bei 9 PDF-Dateien stattdessen das Dokument selbst. Alle 34 PMC-Seiten zeigten dem Skript beim letzten Abruf eine Bot-Abfrage statt des Titels. Diese Abfrage wurde nicht umgangen: Der Titel stammt aus der öffentlichen Schnittstelle des NCBI und ist so gekennzeichnet. Zahlen aus diesen Arbeiten wurden mit den Abstracts verglichen.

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
| `sgb11-14` | § 14 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__14.html |
| `sgb11-15` | § 15 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__15.html |
| `sgb11-anlage2` | Anlage 2 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/anlage_2.html |
| `sgb11-18a` | § 18a SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__18a.html |
| `sgb11-18c` | § 18c SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__18c.html |
| `sgb11-19` | § 19 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__19.html |
| `sgb11-33` | § 33 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__33.html |
| `sgb11-7a` | § 7a SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__7a.html |
| `sgb11-36` | § 36 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__36.html |
| `sgb11-37` | § 37 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__37.html |
| `sgb11-38` | § 38 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__38.html |
| `sgb11-39` | § 39 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__39.html |
| `sgb11-41` | § 41 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__41.html |
| `sgb11-42a` | § 42a SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__42a.html |
| `sgb11-44` | § 44 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__44.html |
| `sgb11-44a` | § 44a SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__44a.html |
| `sgb11-45` | § 45 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__45.html |
| `sgb11-45b` | § 45b SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__45b.html |
| `sgb7-2` | § 2 SGB 7 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_7/__2.html |
| `sgg-84` | § 84 SGG - Einzelnorm | https://www.gesetze-im-internet.de/sgg/__84.html |
| `pflegezg-2` | § 2 PflegeZG - Einzelnorm | https://www.gesetze-im-internet.de/pflegezg/__2.html |
| `pflegezg-3` | § 3 PflegeZG - Einzelnorm | https://www.gesetze-im-internet.de/pflegezg/__3.html |
| `pflegezg-4` | § 4 PflegeZG - Einzelnorm | https://www.gesetze-im-internet.de/pflegezg/__4.html |
| `pflegezg-5` | § 5 PflegeZG - Einzelnorm | https://www.gesetze-im-internet.de/pflegezg/__5.html |
| `pflegezg-7` | § 7 PflegeZG - Einzelnorm | https://www.gesetze-im-internet.de/pflegezg/__7.html |
| `fpfzg-2` | § 2 FPfZG - Einzelnorm | https://www.gesetze-im-internet.de/fpfzg/__2.html |
| `fpfzg-2a` | § 2a FPfZG - Einzelnorm | https://www.gesetze-im-internet.de/fpfzg/__2a.html |
| `fpfzg-3` | § 3 FPfZG - Einzelnorm | https://www.gesetze-im-internet.de/fpfzg/__3.html |
| `sgb5-39` | § 39 SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__39.html |
| `sgb5-39e` | § 39e SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__39e.html |
| `fev-11` | § 11 FeV - Einzelnorm | https://www.gesetze-im-internet.de/fev_2010/__11.html |
| `fev-46` | § 46 FeV - Einzelnorm | https://www.gesetze-im-internet.de/fev_2010/__46.html |
| `fev-anlage4` | Anlage 4 FeV - Einzelnorm | https://www.gesetze-im-internet.de/fev_2010/anlage_4.html |
| `pflege-charta` | PDF: Stiftung ZQP: Pflege-Charta, grundlegende Rechte pflegebedürftiger Menschen in 8 Artikeln | https://www.zqp.de/wp-content/uploads/zqp-pflegecharta-artikel.pdf |
| `dalzg-selbstbestimmung` | PDF: Deutsche Alzheimer Gesellschaft: Empfehlungen zur Selbstbestimmung bei Demenz | https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/empfehlungen/empfehlungen_selbstbestimmung.pdf |
| `dalzg-gefaehrdung` | PDF: Deutsche Alzheimer Gesellschaft: Empfehlungen zum Umgang mit Gefährdung bei Demenz | https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/empfehlungen/empfehlungen_gefaehrdung.pdf |
| `dalzg-reden` | Deutsche Alzheimer Gesellschaft e. V.: Umgang und Kommunikation bei Demenz | https://www.deutsche-alzheimer.de/mit-demenz-leben/umgang-und-kommunikation |
| `pwnrw-reden` | Mit den Eltern über Pflege sprechen \| Pflegewegweiser NRW | https://www.pflegewegweiser-nrw.de/mit-den-eltern-ueber-pflege-sprechen |
| `heid-2016` | "My Parent is so Stubborn!"-Perceptions of Aging Parents' Persistence, Insistence, and Resistance (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4903030/ |
| `heid-2017` | Adult Children's Responses to Parent "Stubbornness" (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC5881762/ |
| `williams-2009` | Elderspeak communication: impact on dementia care (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC2823803/ |
| `williams-2017` | A Communication Intervention to Reduce Resistiveness in Dementia Care: A Cluster Randomized Controlled Trial (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC5881770/ |
| `chihuri-2016` | Driving Cessation and Health Outcomes in Older Adults (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC5021147/ |
| `dickerson-2024` | A Systematic Review of Effective Interventions and Strategies to Support the Transition of Older Adults From Driving to Driving Retirement/Cessation (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC11212369/ |
| `pnog-727` | PDF: Bundesrat, Drucksache 727/26: Gesetzesbeschluss zum Pflegeneuordnungsgesetz vom 11. Dezember 2026 | https://www.bundesrat.de/SharedDocs/drucksachen/2026/0701-0800/727-26.pdf?__blob=publicationFile&v=1 |
| `gb-begutachtung` | Pflegebegutachtung: Worauf muss ich achten? \| gesund.bund.de | https://gesund.bund.de/pflegebegutachtung |
| `gb-widerspruch` | Widerspruch gegen Bescheide der Pflegekasse \| gesund.bund.de | https://gesund.bund.de/vorgehen-gegen-bescheid-der-pflegekasse |
| `md-begutachtung` | Pflegebegutachtung \| Medizinischer Dienst | https://www.medizinischerdienst.de/versicherte/pflegebegutachtung/ |
| `bmg-leistungen` | Leistungen der Pflegeversicherung im Überblick \| BMG | https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/leistungen-der-pflegeversicherung/leistungen-im-ueberblick |
| `bmg-pflegeperson` | Soziale Absicherung für Pflegepersonen \| BMG | https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/leistungen-der-pflegeversicherung/leistungen-im-ueberblick/soziale-absicherung-fuer-pflegepersonen |
| `gb-verhinderung` | Verhinderungspflege \| gesund.bund.de | https://gesund.bund.de/verhinderungspflege |
| `gkv-beratung` | Pflegeberatung nach § 7a SGB XI - GKV-Spitzenverband | https://www.gkv-spitzenverband.de/pflegeversicherung/pflegeberatung-37141.html |
| `zqp-beratung` | Datenbank Beratung zur Pflege - Stiftung ZQP | https://www.zqp.de/beratung-pflege/ |
| `wzp-freistellung` | Berufliche Freistellungen und Darlehen - Wege zur Pflege | https://www.wege-zur-pflege.de/wege-zur-pflege/pflegende-angehoerige/berufliche-freistellung-und-darlehen |
| `schmitz-2017` | Informal care and long-term labor market outcomes | https://ideas.repec.org/a/eee/jhecon/v56y2017icp1-18.html |
| `kolodziej-2018` | New Evidence on Employment Effects of Informal Care Provision in Europe (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6051969/ |
| `loyd-2020` | Prevalence of Hospital-Associated Disability in Older Adults: A Meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7469431/ |
| `goncalves-2022` | Discharge planning from hospital (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8867723/ |
| `gb-entlassung` | Entlassung \| gesund.bund.de | https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/alter/im-krankenhaus/entlassung |
| `sgb11-40` | § 40 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__40.html |
| `sgb11-43` | § 43 SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__43.html |
| `sgb11-43c` | § 43c SGB 11 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_11/__43c.html |
| `sgb12-93` | § 93 SGB 12 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_12/__93.html |
| `sgb12-94` | § 94 SGB 12 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_12/__94.html |
| `bgb-528` | § 528 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__528.html |
| `bgb-529` | § 529 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__529.html |
| `bgb-1944` | § 1944 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1944.html |
| `wbvg-3` | § 3 WBVG - Einzelnorm | https://www.gesetze-im-internet.de/wbvg/__3.html |
| `wbvg-11` | § 11 WBVG - Einzelnorm | https://www.gesetze-im-internet.de/wbvg/__11.html |
| `sgb5-37b` | § 37b SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__37b.html |
| `sgb5-39a` | § 39a SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__39a.html |
| `pstg-28` | § 28 PStG - Einzelnorm | https://www.gesetze-im-internet.de/pstg/__28.html |
| `pstg-29` | § 29 PStG - Einzelnorm | https://www.gesetze-im-internet.de/pstg/__29.html |
| `pstg-30` | § 30 PStG - Einzelnorm | https://www.gesetze-im-internet.de/pstg/__30.html |
| `bag-505` | 5 AZR 505/20 - Das Bundesarbeitsgericht | https://www.bundesarbeitsgericht.de/entscheidung/5-azr-505-20/ |
| `bverfg-31` | Bundesverfassungsgericht - Entscheidung finden - Beschluss vom 1. Dezember 2026 | https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/2026/12/rs20261201_2bvr003121.html |
| `gb-sturz` | Stürze bei älteren Menschen \| gesund.bund.de | https://gesund.bund.de/stuerze-aeltere-menschen |
| `gb-huefte` | Hüftgelenksnahe Fraktur: Behandlung \| gesund.bund.de | https://gesund.bund.de/hueftgelenksnahe-fraktur |
| `vz-hausnotruf` | Hausnotrufsysteme erklärt: So helfen sie im Notfall – Funktionen, Vorteile, Kosten \| Verbraucherzentrale.de | https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflege-zu-hause/hausnotrufsysteme-erklaert-so-helfen-sie-im-notfall-funktionen-vorteile-kosten-10566 |
| `abda-poly` | Erweiterte Medikationsberatung bei Polymedikation \| ABDA | https://www.abda.de/pharmazeutische-dienstleistungen/polymedikation/ |
| `gb-livein` | Live-In-Betreuung \| gesund.bund.de | https://gesund.bund.de/24-stunden-pflege |
| `vz-betreuung` | Ausländische Betreuungskräfte - wie geht das legal? \| Verbraucherzentrale.de | https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflege-zu-hause/auslaendische-betreuungskraefte-wie-geht-das-legal-10601 |
| `vz-betreutes` | Betreutes Wohnen - eine Alternative fürs Wohnen im Alter \| Verbraucherzentrale.de | https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflege-zu-hause/betreutes-wohnen-eine-alternative-fuers-wohnen-im-alter-13905 |
| `vz-elternunterhalt` | Elternunterhalt: Kinder zahlen erst ab 100.000 Euro Jahreseinkommen \| Verbraucherzentrale.de | https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflege-im-heim/elternunterhalt-kinder-zahlen-erst-ab-100000-euro-jahreseinkommen-28892 |
| `bmg-heim` | Vollstationäre Pflege im Heim \| BMG | https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/leistungen-der-pflegeversicherung/vollstationaere-pflege-im-heim |
| `gb-belastung` | Überlastung bei pflegenden Angehörigen \| gesund.bund.de | https://gesund.bund.de/belastungen-pflegende-angehoerige |
| `pflegen-und-leben` | Pflegen und Leben – Psychologische Online-Beratung für pflegende Angehörige | https://www.pflegen-und-leben.de/ |
| `zqp-analyse` | PDF: Eggert, S. et al. (2018): Aggression und Gewalt in der informellen Pflege. ZQP-Analyse. DOI 10.71059/KXQL3584 | https://www.zqp.de/wp-content/uploads/ZQP_Analyse_Gewalt_informelle_Pflege.pdf |
| `zqp-schutz` | Schutz bei Gewaltvorfällen - Stiftung ZQP | https://www.zqp.de/thema/schutz-gewalt/ |
| `zqp-demenz-gewalt` | Gewaltprävention und Demenz - Stiftung ZQP | https://www.zqp.de/thema/demenz-gewaltpraevention/ |
| `bmg-sterbende` | Versorgung für Schwerstkranke und Sterbende \| BMG | https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/leistungen-der-pflegeversicherung/schwerstkranke-und-sterbende |
| `gba-sapv` | Spezialisierte ambulante Palliativversorgung - Gemeinsamer Bundesausschuss | https://www.g-ba.de/themen/veranlasste-leistungen/palliativversorgung/ |
| `dhpv` | Palliative Care - DHPV | https://www.dhpv.de/themen_palliativecare.html |
| `hospiz-wegweiser` | Home - Wegweiser Hospiz- und Palliativversorgung | https://www.wegweiser-hospiz-palliativmedizin.de/ |
| `iqwig-sterben` | Sterben, Tod und Trauer \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/sterben-tod-und-trauer.html |
| `test-todesfall` | Checkliste: Was nach einem Todesfall zu tun ist \| Stiftung Warentest | https://www.test.de/Checkliste-Was-tun-im-Todesfall-5987995-0/ |
| `zqp-trinken` | PDF: Essen und Trinken – Praxistipps für den Pflegealltag | https://www.zqp.de/wp-content/uploads/ZQP-Ratgeber_EssenUndTrinken.pdf |
| `gb-trauer` | Mit Trauer umgehen \| gesund.bund.de | https://gesund.bund.de/mit-trauer-umgehen |
| `clemson-2023` | Environmental interventions for preventing falls in older people living in the community (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9998238/ |
| `sherrington-2019` | Exercise for preventing falls in older people living in the community (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6360922/ |
| `montero-2022` | World guidelines for falls prevention and management for older adults: a global initiative (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9523684/ |
| `mann-2023` | Potentially Inadequate Medications in the Elderly: PRISCUS 2.0 (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10035347/ |
| `cole-2023` | Interventions to improve the appropriate use of polypharmacy for older people (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10565901/ |
| `hooper-2015` | Clinical symptoms, signs and tests for identification of impending and current water-loss dehydration in older people (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7097739/ |
| `gaugler-2010` | Clinically significant changes in burden and depression among dementia caregivers following nursing home admission (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC3012012/ |
| `suitor-2014` | Caregiving, perceptions of maternal favoritism, and tension among siblings (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4155448/ |
| `bei-2023` | Barriers, facilitators, and motives to provide distance care, and the consequences for distance caregivers: A mixed-methods systematic review | https://ideas.repec.org/a/eee/socmed/v321y2023ics0277953623001399.html |
| `kraemer-2024` | PDF: Krämer, M. D. & Bleidorn, W. (2024): The Well-Being Costs of Informal Caregiving. Psychological Science 35(12), 1382–1394. DOI 10.1177/09567976241279203 (angenommene Fassung beim DIW) | https://www.diw.de/documents/publikationen/73/diw_01.c.929247.de/diw_sp1214.pdf |
| `xue-2025` | Do mental and physical health trajectories change around transitions into sandwich care? Results from the UK household longitudinal study - Institute for Social and Economic Research (ISER) | https://www.iser.essex.ac.uk/research/publications/publication-588481 |
| `schmitz-2015` | Short- and medium-term effects of informal care provision on female caregivers’ health | https://ideas.repec.org/a/eee/jhecon/v42y2015icp174-185.html |
| `roth-2013` | Family caregiving and all-cause mortality: findings from a population-based propensity-matched analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC3888278/ |
| `livingston-2020` | Clinical effectiveness of the START (STrAtegies for RelaTives) psychological intervention for family carers and the effects on the cost of care for people with dementia: 6-year follow-up of a randomised controlled trial | https://researchonline.lse.ac.uk/id/eprint/100938/ |
| `maayan-2014` | Respite care for people with dementia and their carers (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC11089513/ |
| `cooper-2009` | Abuse of people with dementia by family carers: representative cross sectional survey (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC2769065/ |
| `gomes-2013` | Effectiveness and cost-effectiveness of home palliative care services for adults with advanced illness and their caregivers (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4473359/ |
| `davies-2021` | Enteral tube feeding for people with severe dementia (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8407048/ |

## 2. Studien ohne frei prüfbare Seite (1, nur mit DOI genannt)

Diese Arbeit steht in der App ohne Link. Keine Kernaussage stützt sich nur auf sie: Ein Test verlangt für jede Aussage mindestens eine verlinkte Quelle aus Abschnitt 1.

- `shalowitz-2006`: Shalowitz, D. I. et al. (2006): The accuracy of surrogate decision makers: a systematic review. Archives of Internal Medicine 166(5), 493–497. DOI 10.1001/archinte.166.5.493. Gelesen wurde nur der Abstract, über die Schnittstelle des NCBI (PubMed-Nummer 16534034). Die PubMed-Seite selbst antwortet Prüfskripten mit einer Bot-Abfrage, deshalb steht in der App die Nummer und kein Link. Verlinkt ist daneben `bryant-2013`; diese Arbeit fasst die Zahl von 68 % zusammen.

## 3. Wie die App die Sicherheit von Aussagen zeigt

Unter jedem Absatz stehen die Kernaussagen mit einer von vier Angaben und der Quelle.

- **in Experimenten geprüft:** Verglichen wurde mit einer anderen Bedingung oder Gruppe.
- **in Daten beobachtet:** Gezählt, geschätzt oder verglichen wurde, ohne einzugreifen. Bei Zusammenhängen bleibt die Ursache offen. Ein Test verbietet dort „senkt“, „verhindert“, „schützt“ und „verlängert“.
- **fachliche Empfehlung:** Fachleute, Leitlinien oder Behörden raten dazu oder ordnen es so ein.
- **rechtlich geregelt:** Es steht in einem Gesetz. Jede dieser 72 Aussagen nennt zuerst die Norm, Erläuterungen stehen höchstens dahinter. Aussagen zum neuen Pflegerecht beginnen mit „Nach dem Gesetzesbeschluss“, weil das Gesetz am Prüftag noch nicht verkündet war.

**Rechtsstand:** Telefonnummern, Beträge, Punktgrenzen und gesetzliche Fristen stehen nur in `src/data/rechtsstand.ts`, mit Quelle, Prüfdatum und, wo die Quelle es nennt, Beginn und Ende der Geltung. Ein Test durchsucht alle anderen Quelltexte danach. Keine Karte fragt Beträge oder Fristen ab.

## 4. Eigene Festlegungen und Abweichungen vom Konzept

- **Plötzlich verwirrt zu Hause: `112`.** Die S3-Patientenleitlinie nennt jedes Delir einen Notfall und verlangt schnellstmögliche ärztliche oder pflegerische Hilfe, nennt aber keine Nummer. Die `112` ist eine vorsichtige Festlegung dieses Pakets (Konzept, Abschnitt 6), und die Lektion sagt das. In Klinik und Heim ist das Personal der erste Weg.
- **Sturz auf den Kopf mit Blutverdünnern:** Das Konzept stützte sich auf den britischen NHS und verlangte eine deutsche Quelle. Die Deutsche Hirnstiftung schreibt, dass mit solchen Medikamenten schon kleinere Krafteinwirkungen eine Hirnblutung auslösen können, und empfiehlt bei älteren Menschen auch ohne Symptome eine Überwachung in den ersten 24 Stunden. Das IQWiG rät allgemein, sich bei einer Kopfverletzung (not-)ärztlich untersuchen zu lassen. Der Schutzhinweis verbindet diese drei Aussagen; einen eigenen Satz zu Blutverdünnern und sofortigem ärztlichem Rat hat nur der NHS.
- **Notvertretung unter Eheleuten:** Das Gesetz erfasst auch Behandlungsverträge und Verträge über eilige Maßnahmen der Reha und Pflege (§ 1358 Abs. 1 Nr. 2 BGB). Einen dauerhaften Heimvertrag zählt die App nicht dazu. Das ist unsere Lesart des Wortlauts.
- **Hitzschlag:** Der Hinweis stellt die `112` an den Anfang, wie in `gesunder-koerper`. Das DRK nennt Schatten, feuchte Tücher und Trinken nur bei vollem Bewusstsein, ordnet den Notruf in seiner Aufzählung aber später ein.
- **Digitale Konten:** Die Liste mit Zugängen gehört an einen sicheren Ort. In die Mappe kommt nur, wo sie liegt, denn die Mappe ist für fremde Menschen im Notfall gedacht. Beim Bankkonto rät die Lektion zu einem eigenen Zugang für die bevollmächtigte Person. Das Konzept ist an dieser Stelle angepasst.
- **Vorausplanung:** Die 86 % und 30 % aus Detering 2010 stehen neben den Fallzahlen (25 von 29, 8 von 27), dahinter der Befund aus 44 deutschen Pflegeheimen ohne messbaren Unterschied (Götze 2025).
- **Zeichen-Lotse, zweites Ziel:** Das Konzept verlangt nur Hildes stille Veränderung. Dazu kommt jetzt, jeden der drei ruhigeren Wege einmal richtig zu wählen. Sonst ließe sich das Ziel erreichen, indem man immer `112` wählt.
- **Neues Pflegerecht ab 2027:** Das Pflegeneuordnungsgesetz ist beschlossen, aber noch nicht verkündet (Abschnitt 8). Die Lektionen nennen deshalb beide Fassungen, sagen den Stand dazu, und der Pflegegrad-Rechner rechnet auf Wunsch mit beiden. Beträge und Grenzen kommen aus der Drucksache 727/26. Auch die strengere Prognose in § 14 Abs. 1 („mit hoher Wahrscheinlichkeit“ statt „voraussichtlich“) und der Tag der Begutachtung bei Wiederholungsbegutachtungen (§ 142b Abs. 1) stehen in der Lektion.
- **Autofahren:** Das Informationsblatt 19 der Deutschen Alzheimer Gesellschaft nennt für fehlende Einsicht auch heimliche Wege, etwa den Schlüssel zu verstecken. Die Lektion erwähnt sie, lehrt sie aber nicht. Ihr Weg ist: offen reden, klären lassen, die Behörde einschalten.
- **Fachliche Abwägung bei Gefahr:** Das Informationsblatt `dalzg-gefaehrdung` zitiert Paragrafen aus dem Betreuungsrecht vor 2023. Übernommen sind nur die Empfehlungen zur Abwägung. Für das Recht stehen §§ 1814 und 1821 BGB.
- **Pflege und Beruf:** Die europäische Schätzung (Kolodziej 2018, −14 Prozentpunkte) ist statistisch nicht gesichert, und die Lektion sagt das. Die Zahl für Deutschland (Schmitz und Westphal 2017, etwa 4 Prozentpunkte weniger Vollzeit) gilt für Frauen. Gelesen wurde die Zusammenfassung der veröffentlichten Arbeit auf der Seite von RePEc, nicht der ganze Artikel.
- **Babysprache:** Beide Studien (Williams 2009 und 2017) stammen aus Pflegeheimen. Die Lektion überträgt nur den Umgangston auf die Familie, nicht die Größe der Wirkung. Ausgelost war 2017 die Schulung, und belegt ist, dass sie die Babysprache verringerte. Der Rückgang der Abwehr hing mit dem Rückgang der Babysprache zusammen. Einen direkten Vergleich der Abwehr zwischen den Gruppen nennt die Zusammenfassung nicht, deshalb steht dieser Teil als „in Daten beobachtet“.
- **Entlassplan:** Die Zahlen aus Gonçalves-Bradley 2022 (0,73 Tage aus 11 Studien, RR 0,89 aus 17 Studien) gelten für Menschen, die wegen einer Krankheit und nicht für eine Operation in der Klinik waren. Die Lektion handelt von einer Hüftoperation und sagt diese Grenze dazu.
- **Stundenweise Vertretung:** § 37 Abs. 2 SGB XI kennt nur das halbe Pflegegeld während einer Verhinderungspflege. Dass es bei weniger als 8 Stunden am Tag nicht gekürzt wird, steht auf der Seite von gesund.bund.de. Die Lektion führt es deshalb als fachliche Angabe. Der Gesetzesbeschluss lässt den Satz zur Verhinderungspflege in § 37 Abs. 2 bestehen und nennt keine Stundenzahl.
- **Freistellungen:** Alle drei gibt es nur für nahe Angehörige (§ 7 Abs. 3 PflegeZG). Für Pflegezeit und Familienpflegezeit kommt der Nachweis der Pflegebedürftigkeit dazu. Lektion, Schaubild, Labor und Karte nennen das.
- **Rente:** Für Menschen, die schon eine volle Altersrente bekommen, gelten eigene Regeln. Die Lektion verweist dafür auf Beratung und erklärt sie nicht.
- **Eltern im Ausland:** Unter „Nachschlagen“ steht, dass dort andere Regeln und andere Nummern gelten können. Eine eigene Lektion gibt es nicht.
- **Rundgang durch die Wohnung nur bei erhöhtem Risiko:** Der Nutzen ist für Menschen belegt, die im letzten Jahr gestürzt sind, vor Kurzem im Krankenhaus lagen oder im Alltag Hilfe brauchen (Clemson 2023, −38 %). Ohne Auswahl nach Risiko zeigte sich kein Rückgang. Lektion, Labor und Karte beginnen deshalb mit dem Risiko.
- **Bruch an der Hüfte:** Die Zeichen kommen aus einer deutschen Quelle (gesund.bund.de), wie nach Stufe 2 verlangt. Dass man dann die `112` ruft und die Person liegen lässt, ist eine vorsichtige Festlegung dieses Pakets.
- **Trinkmenge:** Der Richtwert von 1,5 bis 2 Litern gilt für heiße Tage und steht nie ohne die Ausnahme bei Herz- und Nierenschwäche. Ein Test prüft das. Die Kanne ist eine Planungshilfe und kein Beweis: Hooper 2015 zählt auch die Trinkmenge zu den Zeichen, auf die man sich allein nicht verlassen soll. Lektion, Schaubild und Karte sagen das und nennen Warnzeichen aus dem Ratgeber der Stiftung ZQP. Dass man bei plötzlicher Verwirrtheit die `112` ruft, folgt der ersten Festlegung oben.
- **Medikamentenlisten durchsehen lassen:** Ob das Menschen spürbar hilft, ist nach 38 Studien offen (Cole 2023). Die Lektion sagt das und rät trotzdem zum Fragen, weil das nichts an der Behandlung ändert.
- **„24-Stunden-Pflege“:** Das Wort kommt nicht vor. Die Lektion erklärt, warum eine einzelne Betreuungskraft nicht rund um die Uhr arbeiten darf.
- **Kosten einer Betreuungskraft:** Die Verbraucherzentrale nennt 2 800 bis 3 500 Euro im Monat, gesund.bund.de je nach Modell 2 200 bis 3 000 Euro oder mindestens 2 800 Euro. Die Lektion nennt deshalb keine Summe und rät zu einem schriftlichen Angebot.
- **Elternunterhalt:** Die Grenze gilt für das Einkommen jedes Kindes. Geschenke der Eltern sind ein eigener Punkt (§§ 528 und 529 BGB, § 93 SGB XII), und die Lektion rät bei Häusern und viel Geld zur Beratung.
- **Entlastung für Pflegende:** Vier kleine Versuche zeigen für Auszeiten weder Nutzen noch Schaden (Maayan 2014). Die Lektion verspricht deshalb Zeit und keine bessere Stimmung. Besser belegt ist das Programm START (Livingston 2020); in Deutschland gibt es ähnliche, aber nicht dieselben Angebote.
- **Krise und Gewalt:** Die Lektion nennt Häufigkeiten aus einer deutschen Befragung, damit sich niemand allein fühlt. Die Karten fragen weder nach Häufigkeiten noch nach Methoden, nur nach dem nächsten Schritt.
- **Begleitung am Lebensende:** Eine Nichte gehört nach § 7 Abs. 3 PflegeZG nicht zu den nahen Angehörigen. Die Lektion sagt das für Renate und erklärt das Recht für Söhne und Töchter.
- **Tod zu Hause:** „Nichts in Minuten“ gilt nur für einen erwarteten Tod. Wer jemanden unerwartet leblos findet oder unsicher ist, ruft die `112`. Das steht am Anfang des Absatzes. Der Schutzhinweis „nicht weckbar: 112“ steht bewusst nicht über dieser Lektion: Am Lebensende schlafen viele Menschen viel und sind kaum zu wecken. Wen man dann ruft, ist vorher mit Praxis oder SAPV-Team geklärt.
- **Überführung und Erbe:** Die 36 Stunden gelten in vielen Bundesländern, nicht in allen. Die Lektion rät deshalb, spätestens am nächsten Tag ein Bestattungsunternehmen anzurufen, und nennt das Landesrecht als Maßstab. Zum Erbe nennt sie nur die Frist zum Ausschlagen, den Weg über das Nachlassgericht und die Vorsicht bis dahin.
- **Trauer:** „Nach mehr als einem halben Jahr“ folgt der Beschreibung von gesund.bund.de zur anhaltenden Trauerstörung. Bei Gedanken, selbst nicht mehr leben zu wollen, gilt keine Wartezeit.

## 5. Bewusst nicht gelehrt

- **„Im Notfall dürfen die Kinder entscheiden.“** Der Satz steht nur dort, wo eine Lektion ihn prüft und richtigstellt. Der Vorsorge-Kompass zeigt in keiner Einstellung auf Kinder ohne Vollmacht oder Bestellung durch das Gericht.
- **Ein Test aus dem Internet statt einer Abklärung:** Allein angewendet führt auch der gut untersuchte Fragebogen IQCODE zu vielen Fehldiagnosen und falschen Entwarnungen (Quinn 2021).
- **„Ein Hörgerät verhindert Demenz.“** In ACHIEVE bremsten Hörgeräte und Beratung den geistigen Abbau in der gesamten Gruppe nicht (Lin 2023). Die Lektion verspricht nur, was für das Zurechtkommen im Alltag belegt ist (Ferguson 2026).
- **Einsamkeit als Todesursache:** Nakou 2025 zeigt einen Zusammenhang. Die Lektion sagt, dass sich die Ursache daraus nicht ablesen lässt.
- **Der Satz, der Eltern überzeugt:** Eine Befragung zeigt, wie Streit und Begründen mit der Beziehung zusammenhängen (Heid 2017). Dass eine Formulierung sicher wirkt, belegt sie nicht. Lektion und Labor versprechen das nirgends.
- **Eine Altersgrenze für das Autofahren:** gibt es nicht. Der Satz kommt nur als falsche Antwort vor.
- **Eine Vorhersage des eigenen Pflegegrads:** Der Rechner arbeitet mit drei erfundenen Personen und nimmt keine eigenen Daten an.
- **Vorbeugung von Demenz, Anleitung zu Selbsttests, Methoden bei Suizid:** kommen nicht vor. Karten zu Lebensmüdigkeit fragen nur nach dem nächsten Hilfeschritt.
- **Eine Wirkung für einzelne Stolperfallen:** Geprüft wurde immer das ganze Programm. Labor 7 schreibt keiner Stelle eine eigene Wirkung zu.
- **„Pflege macht krank.“** Belegt sind Zusammenhänge mit mehr Belastung. Eine US-Studie fand keine höhere Sterblichkeit (Roth 2013). Eine Stundengrenze, ab der es kippt, nennt die Lektion nicht.
- **Mittel weglassen, teilen oder ergänzen:** Das entscheidet immer die Praxis. Die PRISCUS-Liste kommt nur als Grund zum Fragen vor.
- **Ein schmerzfreies Sterben:** verspricht die Lektion nicht. Sie erklärt, wer Beschwerden lindert und wen man nachts anruft.

## 6. Grenzen der Modelle

- **Zeichen-Lotse (1):** zwölf erfundene Fälle mit je einem richtigen Weg. Keine Diagnose, keine Eingabe eigener Beobachtungen. Die `112` zu früh zu rufen nennt das Labor unpassend, nie gefährlich.
- **Vorsorge-Kompass (2):** zeigt den Grundsatz in vier Fragen (selbst entscheiden, Notfallbehandlung, Vollmacht, Eheleute). Einzelheiten einer echten Vollmacht, Streit über deren Auslegung und Regeln anderer Staaten bildet er nicht ab.
- **Anruf-Prüfstand (3):** sechs erfundene Anrufe. Die Druckkurve zählt, wie viele der vier Druckmittel bisher vorkamen. Sie misst weder Angst noch die Wahrscheinlichkeit eines Betrugs.
- **Gesprächswerkstatt (4):** vier erfundene Gespräche mit je drei Schritten. Die vier Merkmale (Anlass, Frage, Zeit, Druck) sind eine Lernhilfe dieses Pakets, kein geprüftes Messverfahren. Walter lehnt auch nach passenden Sätzen ab.
- **Pflegegrad-Rechner (5):** drei erfundene Personen. Gerechnet wird nach § 15 SGB XI mit Anlage 2 und nach den Grenzen im Gesetzesbeschluss. Die Einzelpunkte sind vorgegeben. Wie sie zustande kommen, entscheidet im echten Leben die Begutachtung. Das Ergebnis heißt Beispielrechnung.
- **Freistellungs- und Leistungsplaner (6):** drei erfundene Familien. Geprüft werden Betriebsgröße, Dauer, Arbeitszeit und die Bedingungen für Rentenbeiträge. Tarifverträge, Beamtenrecht und die Höhe des Darlehens fehlen.
- **Zuhause-Check (7):** eine erfundene Wohnung mit zwölf Stellen. Die beiden Balken (185 und 115 Stürze je 100 Personen und Jahr) kommen aus Clemson 2023 und ändern sich durch keine Auswahl. Eine Vorhersage für Hilde ist das nicht. Welche Stelle zu den täglichen Wegen gehört, ist für die Geschichte festgelegt.
- **Belastungswaage (8):** zwei erfundene Wochen mit je 168 Stunden. Angenommen ist, dass jede Stunde für Gerda zu gleichen Teilen von Schlaf, freier Zeit und Kindern abgeht. Auch die Stunden je Aufgabe und das Ziel von 49 Stunden Schlaf und 14 freien Stunden sind Annahmen für die Übung. Die Waage zeigt Stunden und keine Gesundheit. Der Hinweis ab 20 Stunden nennt einen Zusammenhang aus einer britischen Studie (Xue 2025) und keine Grenze.
- **Hitzetag und Wohnformen:** Die Temperaturkurve und die farbigen Stunden der ersten drei Ringe sind Beispiele, und das steht dabei.
- **Schaubild zu Gerdas Leiter:** Die Kästchen zeigen Richtungen. Gemessen ist dort nichts, und das steht dabei.
- **Zeitachse:** gestaucht (logarithmisch) mit groben Spannen zum Lernen, keine Grenzwerte für eine Diagnose.
- **Gesprächsrunde:** Die vier Lärmstufen haben keine Einheit und sind keine gemessenen Dezibel.

## 7. Bestehende ZAM-Karten

Die Zelle enthält weder `replaces` noch `retired_items`, denn Vorgängerkarten gibt es nicht. Nicht noch einmal gefragt werden der FAST-Test, Gleichgewicht und Hitzschlag (`gesunder-koerper`), die Hauptsymptome einer Depression (`traegheit-besiegen`), Erschöpfung von Eltern (`super-eltern`), Aufbewahrungsfristen (`meister-klarheit-ordnung`) und der Aufbau des Gehirns (`nt-mittelschule-10`). Grundlage ist die Stichwortsuche im Konzept, Abschnitt 5.4.

## 8. Offene Punkte

- **Pflegeneuordnungsgesetz:** Der Bundestag hat es am 11. Dezember 2026 beschlossen, der Bundesrat hat am 18. Dezember 2026 den Vermittlungsausschuss nicht angerufen. Am 23. Dezember 2026 war es im Bundesgesetzblatt noch nicht zu finden. Grundlage bleibt deshalb die Drucksache 727/26.
- **Nach der Verkündung:** den verkündeten Text mit der Drucksache vergleichen, die Zeile `pnogStand` in `src/data/rechtsstand.ts` ändern, die Belege von `pnog-727` auf die Normen des SGB XI umstellen und „Nach dem Gesetzesbeschluss“ in den Aussagen streichen. Ein Test bindet diese Formulierung an die Quelle.
- **Ab dem 1. Januar 2027:** Die Angaben mit `gueltigBis` 2026-12-31 (Entlastungsbetrag, letzter Tag des alten Rechts) und die Prognose in § 14 prüfen. Die Lektionen nennen beide Fassungen mit Datum und bleiben bis dahin richtig.
- **Nummern und Zeiten der Hilfsstellen** wurden am 2026-12-23 geprüft und gelten unverändert.
- **Beträge aus Stufe 3** (Umbau, Hausnotruf, Pflegeheim) nach jeder Änderung des SGB XI prüfen. Sie stehen mit Quelle in `src/data/rechtsstand.ts`.
- **Lehrkraft- oder Fachprüfung:** steht aus. Die Version 0.2 zeigt das in der App an.
