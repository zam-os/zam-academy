# Quellen- und Evidenzprotokoll: `super-eltern` (Vollausbau · LB 1–LB 6)

- **Stand der Live-Prüfung:** `2026-12-22`
- **Paketversion:** `0.3` (Vollausbau · 22 Kernlektionen, 8 Hauptlabore, 88 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-22-super-eltern-konzept.md](plans/2026-12-22-super-eltern-konzept.md)

## 1. Live-geprüfte Primärquellen in App & `coverage.json` (111 URLs)

Alle 111 verlinkten institutionellen, medizinischen, gesetzlichen und Hilfs-URLs in `super-eltern/src/curriculum/sources.ts`, `super-eltern/coverage.json` und `super-eltern/cell.json` wurden am **2026-12-22** mit `curl -sL -A "Mozilla/5.0"` abgerufen: **111 von 111 antworteten mit HTTP 200 ohne Weiterleitung**; der HTML-`<title>` wurde ausgelesen (36 aus Stufe 1, 32 aus Stufe 2 und 43 neu für Stufe 3).

### Stufe 1 (LB 1 & LB 3 · 36 URLs)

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

### Stufe 2 (LB 2 & LB 4 · 32 neue URLs)

| ID | Institution / Thema | Live-`<title>` (2026-12-22) | URL |
| --- | --- | --- | --- |
| `stvo-21` | § 21 StVO (Abs. 1a Kindersitzpflicht) | § 21 StVO 2013 - Einzelnorm | https://www.gesetze-im-internet.de/stvo_2013/__21.html |
| `stvo-21a` | § 21a StVO (Schutzhelme — keine Fahrradhelmpflicht) | § 21a StVO 2013 - Einzelnorm | https://www.gesetze-im-internet.de/stvo_2013/__21a.html |
| `juschg-1` | § 1 JuSchG (Begriffsbestimmungen) | § 1 JuSchG - Einzelnorm | https://www.gesetze-im-internet.de/juschg/__1.html |
| `juschg-12` | § 12 JuSchG (Bildträger mit Filmen/Spielen) | § 12 JuSchG - Einzelnorm | https://www.gesetze-im-internet.de/juschg/__12.html |
| `juschg-14` | § 14 JuSchG (FSK/USK & Inhalts-Deskriptoren) | § 14 JuSchG - Einzelnorm | https://www.gesetze-im-internet.de/juschg/__14.html |
| `kunsturhg-22` | § 22 KunstUrhG (Einwilligungsnorm) | § 22 KunstUrhG - Einzelnorm | https://www.gesetze-im-internet.de/kunsturhg/__22.html |
| `kunsturhg-23` | § 23 KunstUrhG (Ausnahmen & berechtigte Interessen) | § 23 KunstUrhG - Einzelnorm | https://www.gesetze-im-internet.de/kunsturhg/__23.html |
| `bmg-kinderunfaelle` | BMG Prävention von Kinderunfällen | Prävention von Kinderunfällen \| BMG | https://www.bundesgesundheitsministerium.de/themen/praevention/kindergesundheit/praevention-von-kinderunfaellen |
| `gba-kinder-richtlinie` | G-BA Kinder-Richtlinie (U1–U9) | Kinder-Richtlinie - Gemeinsamer Bundesausschuss | https://www.g-ba.de/richtlinien/15/ |
| `gba-u10-pm` | G-BA Pressemitteilung neue U10 & J1 (20. August 2026) | Früherkennung bei Kindern und Jugendlichen: GBA führt neue U10 ein und integriert Dokumentation der J1 ins Gelbe Heft - Gemeinsamer Bundesausschuss | https://www.g-ba.de/presse/pressemitteilungen-meldungen/1350/ |
| `gba-u10-beschluss` | G-BA Beschluss neue U10 (in Kraft 18. Dezember 2026) | Kinder-Richtlinie: Einführung einer neuen Früherkennungsuntersuchung für Kinder nach § 26 SGB V - Gemeinsamer Bundesausschuss | https://www.g-ba.de/beschluesse/7982/ |
| `rki-stiko-kalender` | RKI STIKO-Impfkalender | RKI - Impfkalender | https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/Impfkalender/impfkalender-node.html |
| `bioeg-u-untersuchungen` | BIÖG Früherkennung U1–U9 & J1 | Früherkennung und U Untersuchung \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/frueherkennung-u1-u9-und-j1/ |
| `bioeg-sicher-aufwachsen` | BIÖG Kinderunfälle vermeiden | Kinderunfälle vermeiden \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/ |
| `bioeg-erste-hilfe-kurse` | BIÖG Kurse „Erste Hilfe am Kind“ | Erste Hilfe will geübt sein \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/notfall-infos/erste-hilfe-kurse/ |
| `bioeg-vergiftungsfall` | BIÖG Im Vergiftungsfall handeln | Im Vergiftungsfall handeln \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/alltagstipps/sicher-im-alltag/im-vergiftungsfall/ |
| `bioeg-medien-0-3` | BIÖG Umgang mit Medien 0–3 Jahre | Umgang mit Medien: 0-3 Jahre \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/medien/alltagstipps/medienwahrnehmung/medienumgang-0-3-jahre/ |
| `bioeg-medien-3-6` | BIÖG Umgang mit Medien 3–6 Jahre | Umgang mit Medien: 3-6 Jahre \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/medien/alltagstipps/medienwahrnehmung/medienumgang-3-6-jahre/ |
| `nzfh-autonomiephase` | NZFH Autonomiephase & Wutausbrüche | Autonomiephase: Mit Wutausbrüchen umgehen \| NZFH elternsein | https://www.elternsein.info/alltag-mit-kind/erziehung/autonomiephase-mit-wutausbruechen-umgehen/ |
| `bag-unfallarten` | BAG Typische Kinderunfälle | Diese typischen Unfälle passieren Kindern \| Bundearbeitsgemeinschaft Mehr Sicherheit für Kinder e.V. | https://www.kindersicherheit.de/kindersicherheit/unfallarten |
| `bag-sturz` | BAG Stürze bei Kindern | Unfälle vermeiden: Stürze bei Kindern \| Bundearbeitsgemeinschaft Mehr Sicherheit für Kinder e.V. | https://www.kindersicherheit.de/kindersicherheit/unfallarten/sturz |
| `bag-verbruehung` | BAG Verbrühungen bei Kindern | Unfälle vermeiden: Verbrühungen bei Kindern \| Bundearbeitsgemeinschaft Mehr Sicherheit für Kinder e.V. | https://www.kindersicherheit.de/kindersicherheit/unfallarten/verbruehung |
| `bag-vergiftung` | BAG Vergiftungen bei Kindern | Unfälle vermeiden: Vergiftungen bei Kindern \| Bundearbeitsgemeinschaft Mehr Sicherheit für Kinder e.V. | https://www.kindersicherheit.de/kindersicherheit/unfallarten/vergiftung |
| `bag-spielplatz` | BAG Richtiges Verhalten auf dem Spielplatz | So verhaltet ihr euch richtig auf dem Spielplatz und beugt Unfällen vor \| Bundearbeitsgemeinschaft Mehr Sicherheit für Kinder e.V. | https://www.kindersicherheit.de/kindersicherheit/sicherheitstipps/richtiges-verhalten-auf-dem-spielplatz |
| `bfr-giftzentren` | BfR Giftinformationszentren (24/7) | Giftinformationszentren - BfR | https://www.bfr.bund.de/chemikaliensicherheit/nationales-produktregister/giftinformationszentren/ |
| `schau-hin-bildschirmzeiten` | SCHAU HIN! Bildschirmzeiten vereinbaren | Bildschirmzeiten für Kinder vereinbaren: Welche Medienzeiten sind normal und wann ist es Mediensucht? – SCHAU HIN! | https://www.schau-hin.info/bildschirmzeiten |
| `schau-hin-sharenting` | SCHAU HIN! Sharenting & Kinderfotos | Sharenting: Das sollten Sie über Kinderfotos im Netz wissen – SCHAU HIN! | https://www.schau-hin.info/sicherheit-risiken/kinderfotos-im-netz-darauf-sollten-eltern-achten |
| `schau-hin-smartphone` | SCHAU HIN! Smartphone-Reife | Kinder und Smartphones: Ist mein Kind reif für ein Smartphone? – SCHAU HIN! | https://www.schau-hin.info/grundlagen/ist-mein-kind-reif-fuer-ein-smartphone |
| `klicksafe-medienzeit` | klicksafe Bildschirm- und Medienzeit | Wie lange darf mein Kind an Handy und PC? | https://www.klicksafe.de/bildschirm-und-medienzeit-was-ist-fuer-kinder-in-ordnung |
| `klicksafe-0-6` | klicksafe Bildschirmzeit 0–6 Jahre | Bildschirmzeit: Kinder von 0-6 Jahren | https://www.klicksafe.de/bildschirm-und-medienzeit-was-ist-fuer-kinder-in-ordnung/bildschirmzeiten-bei-kindern-bis-6-jahre |
| `klicksafe-6-12` | klicksafe Bildschirmzeit 6–12 Jahre | Bildschirmzeit: Kinder von 6-12 Jahren | https://www.klicksafe.de/bildschirm-und-medienzeit-was-ist-fuer-kinder-in-ordnung/bildschirmzeiten-bei-kindern-von-6-bis-12-jahren |
| `fragfinn` | fragFINN Kindersuchmaschine | fragFINN - die Suchmaschine für Kinder | https://www.fragfinn.de/ |

### Stufe 3 (LB 5 & LB 6 · 43 neue URLs)

| ID | Institution / Thema | Live-`<title>` (2026-12-22) | URL |
| --- | --- | --- | --- |
| `bgb-1626` | § 1626 BGB — Elterliche Sorge, Grundsätze (Abs. 2 wachsende Selbständigkeit, Abs. 3 Umgang) | § 1626 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1626.html |
| `bgb-1627` | § 1627 BGB — Ausübung der elterlichen Sorge (gegenseitiges Einvernehmen) | § 1627 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1627.html |
| `bgb-1684` | § 1684 BGB — Umgang des Kindes mit den Eltern (Abs. 2 Wohlverhalten, Abs. 4 Einschränkung) | § 1684 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1684.html |
| `bgb-1687` | § 1687 BGB — Gemeinsame Sorge bei Getrenntleben (Alltag und erhebliche Bedeutung) | § 1687 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1687.html |
| `bgb-1687b` | § 1687b BGB — Sorgerechtliche Befugnisse des Ehegatten (kleines Sorgerecht) | § 1687b BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__1687b.html |
| `bgb-832` | § 832 BGB — Haftung des Aufsichtspflichtigen | § 832 BGB - Einzelnorm | https://www.gesetze-im-internet.de/bgb/__832.html |
| `sgb8-8` | § 8 SGB VIII — Beteiligung von Kindern und Jugendlichen (Abs. 3 eigene Beratung) | § 8 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__8.html |
| `sgb8-8a` | § 8a SGB VIII — Schutzauftrag bei Kindeswohlgefährdung | § 8a SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__8a.html |
| `sgb8-42` | § 42 SGB VIII — Inobhutnahme von Kindern und Jugendlichen | § 42 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__42.html |
| `sgb8-16` | § 16 SGB VIII — Allgemeine Förderung der Erziehung in der Familie | § 16 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__16.html |
| `sgb8-17` | § 17 SGB VIII — Beratung in Fragen der Partnerschaft, Trennung und Scheidung | § 17 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__17.html |
| `sgb8-18` | § 18 SGB VIII — Beratung und Unterstützung bei Personensorge und Umgangsrecht | § 18 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__18.html |
| `sgb8-20` | § 20 SGB VIII — Betreuung und Versorgung des Kindes in Notsituationen | § 20 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__20.html |
| `sgb8-28` | § 28 SGB VIII — Erziehungsberatung | § 28 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__28.html |
| `sgb8-43` | § 43 SGB VIII — Erlaubnis zur Kindertagespflege | § 43 SGB 8 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_8/__43.html |
| `kkg-1` | § 1 KKG — Kinderschutz und staatliche Mitverantwortung (Frühe Hilfen) | § 1 KKG - Einzelnorm | https://www.gesetze-im-internet.de/kkg/__1.html |
| `sgb5-24` | § 24 SGB V — Medizinische Vorsorge für Mütter und Väter | § 24 SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__24.html |
| `nzfh-offene-treffs` | NZFH elternsein.info — Offene Treffs machen Eltern und Kindern Spaß | Offene Treffs machen Eltern und Kindern Spaß \| NZFH elternsein | https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/offene-treffs-machen-eltern-und-kindern-spass/ |
| `nzfh-eltern-kind-gruppen` | NZFH elternsein.info — Eltern-Kind-Gruppen: Spiele, Spaß und Austausch | Eltern-Kind-Gruppen: Spiele, Spaß und Austausch \| NZFH elternsein | https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/eltern-kind-gruppen-spiele-spass-und-austausch/ |
| `nzfh-familienpaten` | NZFH elternsein.info — Familienpatenschaften entlasten junge Eltern | Familienpatenschaften entlasten junge Eltern \| NZFH elternsein | https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/familienpatenschaften/ |
| `nzfh-alleinerziehende` | NZFH elternsein.info — Unterstützung für Alleinerziehende | Unterstützung für Alleinerziehende \| NZFH elternsein | https://www.elternsein.info/alltag-mit-kind/familie/unterstuetzung-fuer-alleinerziehende/ |
| `nzfh-partnerschaft` | NZFH elternsein.info — Eltern sein in der Partnerschaft | Eltern sein in der Partnerschaft \| NZFH elternsein | https://www.elternsein.info/alltag-mit-kind/familie/eltern-sein-in-der-partnerschaft/ |
| `nzfh-trennung` | NZFH elternsein.info — Trennung: Umgangsregelungen kindgerecht gestalten | Trennung: Umgangsregelungen kindgerecht gestalten \| NZFH elternsein | https://www.elternsein.info/alltag-mit-kind/familie/trennung-umgangsregelungen-kindgerecht-gestalten/ |
| `nzfh-beratungsstellen` | NZFH elternsein.info — Familien- und Erziehungsberatungen helfen | Familien- und Erziehungsberatungen helfen \| NZFH elternsein | https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/familien-und-erziehungsberatungen-helfen/ |
| `nzfh-schwere-gefuehle` | NZFH elternsein.info — Schwere Gefühle in der Schwangerschaft und nach der Geburt | Schwere Gefühle in der Schwangerschaft und nach der Geburt \| NZFH elternsein | https://www.elternsein.info/alltag-mit-kind/schwangerschaft-und-geburt/schwere-gefuehle-in-der-schwangerschaft-und-nach-der-geburt/ |
| `nzfh-elternkurse` | NZFH elternsein.info — Elternkurse stärken Mütter und Väter | Elternkurse stärken Mütter und Väter \| NZFH elternsein | https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/elternkurse-staerken-muetter-und-vaeter/ |
| `nzfh-kur` | NZFH elternsein.info — Mutter-Kind-Kur oder Vater-Kind-Kur: Damit Sie gesund bleiben | Mutter-Kind-Kur oder Vater-Kind-Kur: Damit Sie gesund bleiben \| NZFH elternsein | https://www.elternsein.info/alltag-mit-kind/gesundheit/mutter-kind-kur-oder-vater-kind-kur-damit-sie-gesund-bleiben/ |
| `bke-beratung` | Bundeskonferenz für Erziehungsberatung (bke) — Beratungsstellen und Onlineberatung | Bundeskonferenz für Erziehungsberatung (bke) \| Bundeskonferenz für Erziehungsberatung | https://www.bke.de/ |
| `mehrgenerationenhaeuser` | Bundesprogramm Mehrgenerationenhaus — Treffpunkte für alle Generationen | Bundesprogramm Mehrgenerationenhaus. Miteinander – Füreinander | https://www.mehrgenerationenhaeuser.de/ |
| `bioeg-soziale-entwicklung` | BIÖG kindergesundheit-info.de — Schritte in der sozialen Entwicklung | Schritte in der sozialen Entwicklung \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/entwicklung/entwicklungsschritte/soziale-entwicklung/ |
| `bioeg-spielgefaehrten` | BIÖG kindergesundheit-info.de — Spielgefährten: wichtig wie nie zuvor (3–6 Jahre) | Spielgefährten: wichtig wie nie zuvor \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/spielen/3-6-jahre/spielgefaehrten/ |
| `bioeg-fairness` | BIÖG kindergesundheit-info.de — Fairness und Rücksicht lernen | Fairness und Rücksicht lernen \| kindergesundheit-info.de | https://www.kindergesundheit-info.de/themen/entwicklung/alltagstipps/entwicklungsschritte/fairness-ruecksicht/ |
| `plos-holt-lunstad` | Holt-Lunstad, Smith & Layton (2010), PLOS Medicine — Social Relationships and Mortality Risk | Social Relationships and Mortality Risk: A Meta-analytic Review \| PLOS Medicine | https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000316 |
| `frontiers-br2` | Mikolajczak & Roskam (2018), Frontiers in Psychology — Balance Between Risks and Resources (BR²) | Frontiers \| A Theoretical and Clinical Framework for Parental Burnout: The Balance Between Risks and Resources (BR2) | https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.00886/full |
| `cochrane-elterngruppen` | Cochrane (Barlow et al. 2014) — Parent training for improving parental psychosocial health | Parent training for improving parental psychosocial health \| Cochrane | https://www.cochrane.org/evidence/CD002020_parent-training-improving-parental-psychosocial-health |
| `hpm-fragen` | Hilfe-Portal Sexueller Missbrauch — Fragen und Antworten (Verdacht, Gespräch, Anzeige) | Fragen und Antworten - Hilfe-Portal Sexueller Missbrauch | https://www.hilfe-portal-missbrauch.de/fragen-antworten |
| `hpm-krise` | Hilfe-Portal Sexueller Missbrauch — Hilfe in Krisen (112, 110, Krisendienste) | Hilfe in Krisen - Hilfe-Portal Sexueller Missbrauch | https://www.hilfe-portal-missbrauch.de/wissenswertes/hilfe-in-krisen |
| `polizei-handeln` | Polizeiliche Kriminalprävention — Bei Kindesmissbrauch handeln | Bei Kindesmissbrauch handeln - erstatten Sie Anzeige! | https://www.polizei-beratung.de/themen-und-tipps/sexualdelikte/missbrauch-verhindern/handeln/ |
| `hpm-praevention` | Hilfe-Portal Sexueller Missbrauch — Prävention | Prävention - Hilfe-Portal Sexueller Missbrauch | https://www.hilfe-portal-missbrauch.de/wissenswertes/praevention |
| `hpm-telefon` | Hilfe-Portal Sexueller Missbrauch — Hilfe-Telefon (Zeiten und Ablauf) | Hilfe-Telefon - Hilfe-Portal Sexueller Missbrauch | https://www.hilfe-portal-missbrauch.de/hilfe-telefon |
| `bioeg-praevention-gewalt` | BIÖG — Prävention sexualisierter Gewalt | BIÖG: Prävention sexualisierter Gewalt | https://www.bioeg.de/themen/praevention-sexualisierter-gewalt/ |
| `depressionshilfe-geburt` | Stiftung Deutsche Depressionshilfe — Depression in verschiedenen Lebenslagen (rund um die Geburt) | Depression in verschiedenen Lebenslagen - Stiftung Deutsche Depressionshilfe | https://www.deutsche-depressionshilfe.de/wissen/depression-in-verschiedenen-lebenslagen |
| `schatten-und-licht` | Schatten & Licht e. V. — Hilfe bei psychischen Krisen rund um die Geburt | Hilfe bei psychischen Krisen rund um die Geburt | https://www.schatten-und-licht.de/ |

## 2. Bewusst vermiedene / ersetzte URLs

- `register.awmf.org/de/leitlinien/detail/027-075` antwortet automatisierten Abrufen mit Bot-Schutz → ersetzt durch das offizielle Leitlinien-Portal `https://medienleitlinie.de/00-wichtigste-empfehlungen.html` und `https://medienleitlinie.de/03-empfehlungen.html`.
- `developingchild.harvard.edu/key-concept/serve-and-return/` liefert Cloudflare-403 → wissenschaftlich sauber über die peer-reviewte Primärpublikation **Shonkoff & Bales (2011, *Child Development*, `10.1111/j.1467-8624.2010.01538.x`)** belegt.
- `trau-dich.de` (im Konzept als Quelle für den Schutz vor sexualisierter Gewalt genannt) antwortet zwar mit HTTP 200, erklärt aber selbst, dass es die Seite nicht mehr gibt (Initiative 2012–2025) → ersetzt durch das Hilfe-Portal Sexueller Missbrauch der UBSKM und die BIÖG-Seite zur Prävention sexualisierter Gewalt.
- `vamv.de` leitet weiter → für Alleinerziehende werden die NZFH-Seite, §§ 17, 18 und 20 SGB VIII verlinkt.
- PubMed, PMC, Springer, Taylor & Francis und Wiley beantworten automatisierte Abrufe mit Bot-Schutz → diese Studien stehen ohne Link mit DOI in den Lektionen; frei abrufbar verlinkt sind PLOS Medicine (Holt-Lunstad 2010), Frontiers (BR² 2018) und Cochrane (Barlow 2014).

## 3. Live-Verifikation des U10-Übergangsstands (2026-12-22)

- Laut **G-BA-Beschluss (`beschluesse/7982/`)** und **Pressemitteilung (`1350/`)** wurde die neue **U10 (9–10 Jahre)** am **20. August 2026** beschlossen, im Bundesanzeiger (**BAnz AT 17. Dezember 2026 B4**) veröffentlicht und ist am **18. Dezember 2026** in Kraft getreten.
- Die reguläre Durchführung als Kassenleistung in den Kinderarztpraxen beginnt laut G-BA erst, nachdem der Bewertungsausschuss innerhalb von **6 Monaten** über die Höhe der ärztlichen Vergütung im Einheitlichen Bewertungsmaßstab (EBM) entschieden hat. Die Lektion `verkehr-vorsorge-notfall` weist diesen Übergangsstand explizit und aktuell aus.

## 4. Zitierte Fachliteratur in Stufe 1 bis 3 (alle DOIs im Konzept-PR #401 gegen CrossRef verifiziert)

- **LB 1 — Bindung, Entwicklung, Schlaf & Selbstwirksamkeit:** Shonkoff & Bales (2011), Shonkoff et al. (2012), Bakermans-Kranenburg et al. (2003), Madigan et al. (2024), Tronick et al. (1978), Keller (2018), Diamond (2013), Moffitt et al. (2011), Moon et al. (2022, AAP Safe Sleep), Paruthi et al. (2016, AASM), Mindell et al. (2015), Ryan & Deci (2000), Mueller & Dweck (1998), Gunderson et al. (2013), Sisk et al. (2018).
- **LB 2 — Co-Regulation, Gewaltfreiheit, Reparatur & Scaffolding:** Eisenberg, Cumberland & Spinrad (1998), Gottman, Katz & Hooven (1996), Baumrind (1966), Pinquart (2017a, 1 435 Studien; 2017b, 1 015 Studien), Gershoff & Grogan-Kaylor (2016, N = 160 927), Heilmann et al. (2021, *The Lancet*), Leijten et al. (2019, *JAACAP*), Barr (2012, *PNAS*), Tronick et al. (1978), Ryan & Deci (2000), Diamond (2013).
- **LB 3 — Freies Spiel, Risikospiel, Vorlesen & Bewegung:** Yogman et al. (2018), Ginsburg (2007), Dauch et al. (2018), Brussoni et al. (2015 — inkl. GRADE-Einordnung), Mubarak et al. (2021, ESPGHAN), Whitehurst et al. (1988), Mol et al. (2008), Dowdall et al. (2020 — 19 RCTs, N = 2 594), Romeo et al. (2018), Sperry et al. (2019), Pfeifer & Rütten (2017), Tillmann et al. (2018), Brenner et al. (2009).
- **LB 4 — Unfallprävention, Verkehr, Vorsorge & Medienbegleitung:** Saß, Poethko-Müller & Rommel (2014, KiGGS), Kendrick et al. (2012, Cochrane), Brenner et al. (2009), Mubarak et al. (2021, ESPGHAN), Madigan et al. (2019 & 2020, *JAMA Pediatrics*), McDaniel & Radesky (2018, *Child Development*, kausale Wirkrichtung offen), Orben & Przybylski (2019, *Nature Human Behaviour*).
- **LB 5 — Gemeinschaft & Kinderfreundschaften:** Holt-Lunstad, Smith & Layton (2010, *PLOS Medicine*, 148 Studien, 308 849 Teilnehmende, OR 1,50; Allgemeinbevölkerung, Zusammenhang), Hartup & Stevens (1997, `10.1037/0033-2909.121.3.355`), Ladd (1990, *Child Development* 61: 1081–1100, 125 Kinder). Kontaktbrücke, Ritualbausteine und Abhol-Tausch sind als pädagogische Praxisempfehlung gekennzeichnet.
- **LB 6 — Co-Parenting, Eltern-Energie & Hilfen:** Feinberg (2003, `10.1207/S15327922PAR0302_01`), Feinberg, Brown & Kan (2012, `10.1080/15295192.2012.638870`), Teubert & Pinquart (2010, `10.1080/15295192.2010.492040`, 59 Studien, im Allgemeinen kleine Effekte), Cummings & Davies (2002, `10.1111/1469-7610.00003`), Mikolajczak & Roskam (2018, `10.3389/fpsyg.2018.00886`, 923 Eltern, Beobachtungsstudie), Mikolajczak et al. (2018, `10.1016/j.chiabu.2018.03.025`), Mikolajczak, Gross & Roskam (2019, `10.1177/2167702619858430`), Roskam et al. (2021, `10.1007/s42761-020-00028-4`, 42 Länder, 17 409 Eltern), Barlow et al. (2014, Cochrane `CD002020`, 48 Studien; nach einem Jahr kein Effekt mehr nachweisbar), Winnicott (1953). Titel und Abstracts (bei Winnicott nur die bibliografischen Angaben) wurden am 2026-12-22 über OpenAlex und PubMed abgeglichen; die BR²-Punkte in Hauptlabor 6 sind erfundene Modellpunkte und keine Werte aus der Studie.

## 5. Rechtsstand LB 5 & LB 6 (gelesen am 2026-12-22)

- **§ 832 BGB:** Haftung kraft Gesetzes oder Vertrags Aufsichtspflichtiger; entfällt bei erfüllter Aufsicht oder wenn der Schaden auch sonst entstanden wäre. Ob ein Abhol-Tausch ein Vertrag ist, bleibt ausdrücklich Einzelfall.
- **§ 43 SGB VIII:** Erlaubnis nur, wenn außerhalb des Elternhaushalts, mehr als 15 Stunden wöchentlich, gegen Entgelt und länger als drei Monate zusammenkommen.
- **§§ 1627, 1684, 1687, 1687b BGB:** Einvernehmen, Wohlverhalten und Umgang (auch begleitet), Alltag und erhebliche Bedeutung, kleines Sorgerecht nur bei Ehe mit einem allein sorgeberechtigten Elternteil.
- **§§ 8, 8a, 16, 17, 18, 20, 28 SGB VIII:** Unterschieden nach „hat Anspruch“ (§§ 17, 18, 20 unter Voraussetzungen, § 8 Abs. 3) und „soll“ (§§ 16, 28).
