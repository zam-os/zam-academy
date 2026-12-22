# Quellen- und Evidenzprotokoll: `super-eltern` (Stufe 1 · LB 1 & LB 3)

- **Stand der Live-Prüfung:** `2026-12-22`
- **Paketversion:** `0.0` (Stufe 1 · 8 Kernlektionen, 3 Hauptlabore, 32 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-22-super-eltern-konzept.md](plans/2026-12-22-super-eltern-konzept.md)

## 1. Live-geprüfte Primärquellen in App & `coverage.json` (36 URLs)

Alle 36 verlinkten institutionellen, medizinischen, gesetzlichen und Hilfs-URLs in `super-eltern/src/curriculum/sources.ts`, `super-eltern/coverage.json` und `super-eltern/cell.json` wurden am **2026-12-22** direkt mit Browser-User-Agent und `redirect: "manual"` geprüft: **36/36 antworteten mit HTTP 200 und 0 Redirects** sowie ausgelesenem HTML-`<title>`.

| ID | Institution / Thema | Live-`<title>` (2026-12-22) | URL |
| --- | --- | --- | --- |
| `bgb-1631` | § 1631 BGB (Abs. 2 gewaltfreie Erziehung) | § 1631 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1631.html |
| `awmf-medien-ueberblick` | AWMF S2k `027-075` (Überblick) | Die wichtigsten Empfehlungen auf einen Blick – Leitlinie zur Prävention dysregulierten Bildschirmmediengebrauchs in Kindheit und Jugend | https://medienleitlinie.de/00-wichtigste-empfehlungen.html |
| `awmf-medien-detail` | AWMF S2k `027-075` (Detail 0–12 J.) | 3 Empfehlungen – Leitlinie zur Prävention dysregulierten Bildschirmmediengebrauchs in Kindheit und Jugend | https://medienleitlinie.de/03-empfehlungen.html |
| `who-under-5` | WHO (2019) Under-5 Guidelines | Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age | https://www.who.int/publications/i/item/9789241550536 |
| `who-under-5-news` | WHO (2019) `< 1 J.` Tummy Time & `1–4 J.` | To grow up healthy, children need to sit less and play more | https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more |
| `who-2020` | WHO (2020) `5–17 J.` Physical Activity | WHO guidelines on physical activity and sedentary behaviour | https://www.who.int/publications/i/item/9789240015128 |
| `who-fact-sheet` | WHO Physical Activity Fact Sheet | Physical activity | https://www.who.int/news-room/fact-sheets/detail/physical-activity |
| `bioeg-entwicklung` | BIÖG Kindliche Entwicklung | Die kindliche Entwicklung \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/entwicklung/ |
| `bioeg-trotz` | BIÖG Trotzphase / Autonomie | Kindliche Trotzphase \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/entwicklung/alltagstipps/entwicklungsschritte/trotzverhalten/ |
| `bioeg-spielen` | BIÖG Warum Spielen wichtig ist | Warum Spielen so wichtig ist \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/spielen/hauptsache-spielen/ |
| `bioeg-spielen-1-3` | BIÖG Spielen 1–3 Jahre | Spielen im Kleinkindalter \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/spielen/1-3-jahre/ |
| `bioeg-spielen-3-6` | BIÖG Spielen 3–6 Jahre | Spielen im Kita- und Vorschulalter \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/spielen/3-6-jahre/ |
| `bioeg-bewegung` | BIÖG Altersgenaue Bewegung | Wie viel Bewegung ist gut? \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/bewegung-und-sport/wie-viel-bewegung-ist-gut/ |
| `bioeg-bewegungsideen` | BIÖG Bewegungsideen | Bewegungsideen für Kinder und Jugendliche \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/bewegung-und-sport/bewegungsideen-fuer-kinder-und-jugendliche/ |
| `bioeg-schlafen` | BIÖG Schlafen | Schlafen \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/schlafen/ |
| `bioeg-schlafumgebung` | BIÖG Baby-Schlafumgebung (0–12 M.) | Die Schlafumgebung für das Baby \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/schlafen/0-12-monate/schlafumgebung/ |
| `bioeg-schlaf-infografik` | BIÖG Infografik Sichere Schlafumgebung | Infografik: Sichere Schlafumgebung \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/schlafen/0-12-monate/sichere-schlafumgebung/ |
| `bioeg-medien-dauer` | BIÖG Höchstdauer Mediennutzung | Tabelle: Wie oft und wie lange dürfen Kinder Medien nutzen? \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/medien/alltagstipps/mediennutzung/hoechstdauer/ |
| `bioeg-giftnotruf` | BIÖG Giftnotrufzentralen (24/7) | Giftnotrufzentralen \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/notfall-infos/giftinformationszentralen-giftnotruf/ |
| `nzfh-fruehe-hilfen` | NZFH Frühe Hilfen | Was sind Frühe Hilfen? \| NZFH elternsein | https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/ |
| `nzfh-schuetteln` | NZFH Gefahr Schütteltrauma | Gefahr Schütteltrauma \| NZFH elternsein | https://www.elternsein.info/schuetteln/gefahr-schuetteln/ |
| `nzfh-buendnis` | NZFH Bündnis gegen Schütteltrauma | Bündnis gegen Schütteltrauma \| NZFH Frühe Hilfen | https://www.fruehehilfen.de/das-nzfh/buendnis-gegen-schuetteltrauma/ |
| `nzfh-schreiambulanzen` | NZFH Suche Schreiambulanzen | Suche Schreiambulanzen \| NZFH elternsein | https://www.elternsein.info/schreien/suche-schreiambulanzen/ |
| `nzfh-spiele` | NZFH Spiele für Babys & Kleinkinder | Spiele für Babys und Kleinkinder \| NZFH elternsein | https://www.elternsein.info/alltag-mit-kind/erziehung/spiele-fuer-babys-und-kleinkinder/ |
| `bag-ertrinken` | BAG Ertrinken bei Kindern | Unfälle vermeiden: Ertrinken bei Kindern \| Bundearbeitsgemeinschaft Mehr Sicherheit für Kinder e.V. | https://www.kindersicherheit.de/kindersicherheit/unfallarten/ertrinken |
| `bag-schwimmhilfen` | BAG Schwimmhilfen / Auftriebshilfen | Schwimmhilfen - Tipps zu Kauf und Nutzung \| Bundearbeitsgemeinschaft Mehr Sicherheit für Kinder e.V. | https://www.kindersicherheit.de/kindersicherheit/produktdatenbank/schwimmhilfen-/-auftriebshilfen-im-wasser |
| `bfr-knopfzellen` | BfR FAQ Knopfzellen | Gefährliche Verätzungen im Hals: Fragen und Antworten zu Knopfzellen - BfR | https://www.bfr.bund.de/fragen-und-antworten/thema/gefaehrliche-veraetzungen-im-hals-fragen-und-antworten-zu-knopfzellen/ |
| `stiftung-lesen-monitor` | Stiftung Lesen Vorlesemonitor | Vorlesestudie 2021: Stiftung Lesen | https://www.stiftunglesen.de/ueber-uns/forschung/studien/vorlesemonitor |
| `stiftung-lesen-gruende` | Stiftung Lesen 10 Gründe fürs Vorlesen | 10 Gründe fürs Vorlesen: Stiftung Lesen | https://www.stiftunglesen.de/informieren/unsere-themen/10-gruende-fuers-vorlesen |
| `kbv-116117` | KBV Ärztlicher Bereitschaftsdienst (24/7) | 116117.de - Der ärztliche Bereitschaftsdienst (medizinischer Notdienst) \| 116117.de | https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php |
| `telefonseelsorge` | TelefonSeelsorge (24/7) | TelefonSeelsorge® Deutschland \| Sorgen kann man teilen. 0800/1110111 · 0800/1110222 · 116123. Ihr Anruf ist kostenfrei. | https://www.telefonseelsorge.de/ |
| `ngk-eltern` | Nummer gegen Kummer Elterntelefon | Beratung für Eltern und andere Bezugspersonen \| Nummer gegen Kummer | https://www.nummergegenkummer.de/elternberatung/ |
| `ngk-kinder` | Nummer gegen Kummer Kindertelefon | Kostenfreie Telefonberatung für Kinder und Jugendliche | https://www.nummergegenkummer.de/kinder-und-jugendberatung/faq-kinder-und-jugendtelefon/ |
| `hilfetelefon-frauen` | Hilfetelefon Gewalt gegen Frauen (24/7) | Startseite: Hilfetelefon | https://www.hilfetelefon.de/ |
| `hilfetelefon-maenner` | Hilfetelefon Gewalt an Männern | Startseite \| Hilfetelefon Gewalt an Männern | https://www.maennerhilfetelefon.de/ |
| `hilfe-portal-missbrauch` | UBSKM Hilfe-Portal Sexueller Missbrauch | Startseite - Hilfe-Portal Sexueller Missbrauch | https://www.hilfe-portal-missbrauch.de/startseite |

## 2. Bewusst vermiedene / ersetzte URLs

- `register.awmf.org/de/leitlinien/detail/027-075` antwortet automatisierten Abrufen mit Bot-Schutz → ersetzt durch das offizielle Leitlinien-Portal `https://medienleitlinie.de/00-wichtigste-empfehlungen.html` und `https://medienleitlinie.de/03-empfehlungen.html`.
- `developingchild.harvard.edu/key-concept/serve-and-return/` liefert Cloudflare-403 → wissenschaftlich sauber über die peer-reviewte Primärpublikation **Shonkoff & Bales (2011, *Child Development*, `10.1111/j.1467-8624.2010.01538.x`)** belegt.

## 3. Zitierte Fachliteratur in Stufe 1 (alle DOIs im Konzept-PR #401 gegen CrossRef verifiziert)

- **Bindung & Stresspuffer:** Shonkoff & Bales (2011), Shonkoff et al. (2012), Bakermans-Kranenburg et al. (2003 — `d = 0,33`/`0,20` gesamt, „Less is more“ aus Moderatoranalyse), Madigan et al. (2024), Tronick et al. (1978), Keller (2018).
- **Entwicklungsfenster & Exekutive Funktionen:** Diamond (2013), Moffitt et al. (2011).
- **Kinderschlaf & SIDS:** Moon et al. (2022, AAP Safe Sleep), Paruthi et al. (2016, AASM), Mindell et al. (2015).
- **Selbstwirksamkeit & Prozess-Lob:** Ryan & Deci (2000), Mueller & Dweck (1998), Gunderson et al. (2013), Sisk et al. (2018 — nüchterne Einordnung kleiner, kontextabhängiger Effekte).
- **Freies Spiel, Risikospiel, Vorlesen & Bewegung:** Yogman et al. (2018), Ginsburg (2007), Dauch et al. (2018 — `n = 36` als Praxisanregung), Brussoni et al. (2015 — inkl. GRADE-Einordnung), Mubarak et al. (2021, ESPGHAN Knopfzellen), Whitehurst et al. (1988), Mol et al. (2008), Dowdall et al. (2020 — 19 RCTs, `N = 2 594`), Romeo et al. (2018), Sperry et al. (2019), Pfeifer & Rütten (2017), Tillmann et al. (2018), Brenner et al. (2009).
