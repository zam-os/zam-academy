# Quellen- und Evidenzprotokoll: `alternde-eltern` (Stufe 2 · LB 1 bis LB 4)

- **Stand der Live-Prüfung:** `2026-12-23`
- **Paketversion:** `0.1` (16 Lektionen, 6 Hauptlabore, 64 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-23-alternde-eltern-konzept.md](plans/2026-12-23-alternde-eltern-konzept.md)

## 1. Verlinkte Seiten in App, `coverage.json` und `cell.json` (134 URLs)

Alle 134 Adressen wurden am 2026-12-23 mit `curl -sL -A "Mozilla/5.0"` abgerufen, 75 für Stufe 1 und 59 neue für Stufe 2 (ab `sgb11-14`). Alle antworteten mit HTTP 200. Nur `pflege-charta` leitet weiter, und zwar auf dieselbe Datei unter `www.zqp.de`; zwei Gesetzesseiten antworteten erst beim zweiten Abruf. Gelesen wurde der HTML-`<title>`, bei 6 PDF-Dateien stattdessen das Dokument selbst. Alle 21 PMC-Seiten zeigten dem Skript beim letzten Abruf eine Bot-Abfrage statt des Titels. Diese Abfrage wurde nicht umgangen: Der Titel stammt aus der öffentlichen Schnittstelle des NCBI und ist so gekennzeichnet. Zahlen aus diesen Arbeiten wurden mit den Abstracts verglichen.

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

## 2. Studien ohne frei prüfbare Seite (1, nur mit DOI genannt)

Diese Arbeit steht in der App ohne Link. Keine Kernaussage stützt sich nur auf sie: Ein Test verlangt für jede Aussage mindestens eine verlinkte Quelle aus Abschnitt 1.

- `shalowitz-2006`: Shalowitz, D. I. et al. (2006): The accuracy of surrogate decision makers: a systematic review. Archives of Internal Medicine 166(5), 493–497. DOI 10.1001/archinte.166.5.493. Gelesen wurde nur der Abstract, über die Schnittstelle des NCBI (PubMed-Nummer 16534034). Die PubMed-Seite selbst antwortet Prüfskripten mit einer Bot-Abfrage, deshalb steht in der App die Nummer und kein Link. Verlinkt ist daneben `bryant-2013`; diese Arbeit fasst die Zahl von 68 % zusammen.

## 3. Wie die App die Sicherheit von Aussagen zeigt

Unter jedem Absatz stehen die Kernaussagen mit einer von vier Angaben und der Quelle.

- **in Experimenten geprüft:** Verglichen wurde mit einer anderen Bedingung oder Gruppe.
- **in Daten beobachtet:** Gezählt, geschätzt oder verglichen wurde, ohne einzugreifen. Bei Zusammenhängen bleibt die Ursache offen. Ein Test verbietet dort „senkt“, „verhindert“, „schützt“ und „verlängert“.
- **fachliche Empfehlung:** Fachleute, Leitlinien oder Behörden raten dazu oder ordnen es so ein.
- **rechtlich geregelt:** Es steht in einem Gesetz. Jede dieser 59 Aussagen nennt zuerst die Norm, Erläuterungen stehen höchstens dahinter. Aussagen zum neuen Pflegerecht beginnen mit „Nach dem Gesetzesbeschluss“, weil das Gesetz am Prüftag noch nicht verkündet war.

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

## 5. Bewusst nicht gelehrt

- **„Im Notfall dürfen die Kinder entscheiden.“** Der Satz steht nur dort, wo eine Lektion ihn prüft und richtigstellt. Der Vorsorge-Kompass zeigt in keiner Einstellung auf Kinder ohne Vollmacht oder Bestellung durch das Gericht.
- **Ein Test aus dem Internet statt einer Abklärung:** Allein angewendet führt auch der gut untersuchte Fragebogen IQCODE zu vielen Fehldiagnosen und falschen Entwarnungen (Quinn 2021).
- **„Ein Hörgerät verhindert Demenz.“** In ACHIEVE bremsten Hörgeräte und Beratung den geistigen Abbau in der gesamten Gruppe nicht (Lin 2023). Die Lektion verspricht nur, was für das Zurechtkommen im Alltag belegt ist (Ferguson 2026).
- **Einsamkeit als Todesursache:** Nakou 2025 zeigt einen Zusammenhang. Die Lektion sagt, dass sich die Ursache daraus nicht ablesen lässt.
- **Der Satz, der Eltern überzeugt:** Eine Befragung zeigt, wie Streit und Begründen mit der Beziehung zusammenhängen (Heid 2017). Dass eine Formulierung sicher wirkt, belegt sie nicht. Lektion und Labor versprechen das nirgends.
- **Eine Altersgrenze für das Autofahren:** gibt es nicht. Der Satz kommt nur als falsche Antwort vor.
- **Eine Vorhersage des eigenen Pflegegrads:** Der Rechner arbeitet mit drei erfundenen Personen und nimmt keine eigenen Daten an.
- **Vorbeugung von Demenz, Anleitung zu Selbsttests, Methoden bei Suizid:** kommen nicht vor. Karten zu Lebensmüdigkeit fragen nur nach dem nächsten Hilfeschritt.

## 6. Grenzen der Modelle

- **Zeichen-Lotse (1):** zwölf erfundene Fälle mit je einem richtigen Weg. Keine Diagnose, keine Eingabe eigener Beobachtungen. Die `112` zu früh zu rufen nennt das Labor unpassend, nie gefährlich.
- **Vorsorge-Kompass (2):** zeigt den Grundsatz in vier Fragen (selbst entscheiden, Notfallbehandlung, Vollmacht, Eheleute). Einzelheiten einer echten Vollmacht, Streit über deren Auslegung und Regeln anderer Staaten bildet er nicht ab.
- **Anruf-Prüfstand (3):** sechs erfundene Anrufe. Die Druckkurve zählt, wie viele der vier Druckmittel bisher vorkamen. Sie misst weder Angst noch die Wahrscheinlichkeit eines Betrugs.
- **Gesprächswerkstatt (4):** vier erfundene Gespräche mit je drei Schritten. Die vier Merkmale (Anlass, Frage, Zeit, Druck) sind eine Lernhilfe dieses Pakets, kein geprüftes Messverfahren. Walter lehnt auch nach passenden Sätzen ab.
- **Pflegegrad-Rechner (5):** drei erfundene Personen. Gerechnet wird nach § 15 SGB XI mit Anlage 2 und nach den Grenzen im Gesetzesbeschluss. Die Einzelpunkte sind vorgegeben. Wie sie zustande kommen, entscheidet im echten Leben die Begutachtung. Das Ergebnis heißt Beispielrechnung.
- **Freistellungs- und Leistungsplaner (6):** drei erfundene Familien. Geprüft werden Betriebsgröße, Dauer, Arbeitszeit und die Bedingungen für Rentenbeiträge. Tarifverträge, Beamtenrecht und die Höhe des Darlehens fehlen.
- **Schaubild zu Gerdas Leiter:** Die Kästchen zeigen Richtungen. Gemessen ist dort nichts, und das steht dabei.
- **Zeitachse:** gestaucht (logarithmisch) mit groben Spannen zum Lernen, keine Grenzwerte für eine Diagnose.
- **Gesprächsrunde:** Die vier Lärmstufen haben keine Einheit und sind keine gemessenen Dezibel.

## 7. Bestehende ZAM-Karten

Die Zelle enthält weder `replaces` noch `retired_items`, denn Vorgängerkarten gibt es nicht. Nicht noch einmal gefragt werden der FAST-Test, Gleichgewicht und Hitzschlag (`gesunder-koerper`), die Hauptsymptome einer Depression (`traegheit-besiegen`), Aufbewahrungsfristen (`meister-klarheit-ordnung`) und der Aufbau des Gehirns (`nt-mittelschule-10`). Grundlage ist die Stichwortsuche im Konzept, Abschnitt 5.4.

## 8. Ergebnis der Prüfung vor Stufe 2 und offene Punkte

- **Pflegeneuordnungsgesetz:** Der Bundestag hat es am 11. Dezember 2026 beschlossen, der Bundesrat hat am 18. Dezember 2026 den Vermittlungsausschuss nicht angerufen. Am 23. Dezember 2026 war es im Bundesgesetzblatt noch nicht zu finden. Grundlage bleibt deshalb die Drucksache 727/26.
- **Nach der Verkündung:** den verkündeten Text mit der Drucksache vergleichen, die Zeile `pnogStand` in `src/data/rechtsstand.ts` ändern, die Belege von `pnog-727` auf die Normen des SGB XI umstellen und „Nach dem Gesetzesbeschluss“ in den Aussagen streichen. Ein Test bindet diese Formulierung an die Quelle.
- **Ab dem 1. Januar 2027:** Die Angaben mit `gueltigBis` 2026-12-31 (Entlastungsbetrag, letzter Tag des alten Rechts) und die Prognose in § 14 prüfen. Die Lektionen nennen beide Fassungen mit Datum und bleiben bis dahin richtig.
- **Nummern und Zeiten der Hilfsstellen** wurden am 2026-12-23 geprüft und gelten unverändert.
- **Vor Stufe 3:** eine deutsche Quelle für die Zeichen eines Knochenbruchs nach einem Sturz suchen.
