import type { SourceRef, Stage } from "../model/types";

export const EDITORIAL_DATE = "2026-12-22";

export const STAGES: readonly Stage[] = [
  {
    lb: 1,
    topicCode: "etappe-1",
    title: "Entwicklung, Bindung & altersgerechte Bedürfnisse (0–10 Jahre)",
    shortTitle: "Entwicklung, Bindung & Schlaf",
    subtitle: "Serve and Return, Exekutive Funktionen, SIDS-Schutz & Prozess-Lob",
    icon: "heart",
  },
  {
    lb: 2,
    topicCode: "etappe-2",
    title: "Emotionale Co-Regulation, gewaltfreie Grenzen & Familienfrieden",
    shortTitle: "Co-Regulation & klare Grenzen",
    subtitle: "Autonomiephase, autoritative Führung, § 1631 BGB, Reparatur & Scaffolding",
    icon: "shield",
  },
  {
    lb: 3,
    topicCode: "etappe-3",
    title: "Spielen, Sprache & 0-€-Freizeit statt Event-Stress",
    shortTitle: "Spielen, Sprache & 0-€-Freizeit",
    subtitle: "Freies Spiel, dialogisches Vorlesen, BIÖG/WHO-Bewegung & Spiel ohne Animation",
    icon: "sun",
  },
  {
    lb: 4,
    topicCode: "etappe-4",
    title: "Kindersicherheit, Unfallprävention & Medienbegleitung (0–10 Jahre)",
    shortTitle: "Unfallschutz & Medienbegleitung",
    subtitle: "Ertrinken, Knopfzellen, StVO, U1–U10, AWMF S2k 027-075 & Sharenting",
    icon: "alert",
  },
  {
    lb: 5,
    topicCode: "etappe-5",
    title: "Raus aus der Isolation: Familiengemeinschaft & Kinderfreundschaften",
    shortTitle: "Gemeinschaft & Kinderfreundschaften",
    subtitle: "Offene Treffs, erste Verabredungen, Mehr-Familien-Rituale & Abhol-Tausch",
    icon: "users",
  },
  {
    lb: 6,
    topicCode: "etappe-6",
    title: "Co-Parenting, Eltern-Energie & professionelle Hilfen",
    shortTitle: "Eltern-Energie & Hilfen ohne Scham",
    subtitle: "Alle Familienformen, BR²-Waage, Frühe Hilfen, § 28 SGB VIII & Kinderschutz",
    icon: "leaf",
  },
];

export interface HelplineEntry {
  readonly name: string;
  readonly contact: string;
  readonly availability: string;
  readonly is24_7: boolean;
  readonly purpose: string;
  readonly url?: string;
}

export const HELPLINES: readonly HelplineEntry[] = [
  {
    name: "Notruf (Rettungsdienst & Feuerwehr)",
    contact: "112",
    availability: "24/7 rund um die Uhr",
    is24_7: true,
    purpose:
      "Lebensgefahr, akute Suizidgefahr, Verdacht auf Schütteltrauma, verschluckte Knopfzelle bei Atemnot/Notfall, Ertrinkungs- oder schwere Unfallnotfälle",
  },
  {
    name: "Polizei-Notruf",
    contact: "110",
    availability: "24/7 rund um die Uhr",
    is24_7: true,
    purpose: "Akute Gewalt, Bedrohung oder unmittelbare Gefahr für ein Kind oder einen Erwachsenen",
    url: "https://www.hilfe-portal-missbrauch.de/wissenswertes/hilfe-in-krisen",
  },
  {
    name: "Ärztlicher Bereitschaftsdienst",
    contact: "116 117",
    availability: "24/7 rund um die Uhr",
    is24_7: true,
    purpose: "Dringende medizinische Fragen außerhalb der Praxiszeiten ohne akute Lebensgefahr",
    url: "https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php",
  },
  {
    name: "Giftnotrufzentralen (regional)",
    contact: "Regionale Giftnotruf-Nummern (BIÖG-Liste)",
    availability: "24/7 rund um die Uhr",
    is24_7: true,
    purpose: "Sofortige ärztliche Beratung bei Vergiftungsverdacht (Haushalt, Pflanzen, Medikamente)",
    url: "https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/notfall-infos/giftinformationszentralen-giftnotruf/",
  },
  {
    name: "TelefonSeelsorge Deutschland",
    contact: "0800 111 0 111 oder 0800 111 0 222",
    availability: "24/7 rund um die Uhr · kostenfrei & anonym",
    is24_7: true,
    purpose: "Akute Überforderung in der Nacht (z. B. untröstliches Schreien), Verzweiflung oder Krise",
    url: "https://www.telefonseelsorge.de/",
  },
  {
    name: "Hilfetelefon Gewalt gegen Frauen",
    contact: "116 016",
    availability: "24/7 rund um die Uhr · mehrsprachig & anonym",
    is24_7: true,
    purpose: "Unterstützung bei häuslicher oder psychischer Gewalt gegen Frauen",
    url: "https://www.hilfetelefon.de/",
  },
  {
    name: "Elterntelefon (Nummer gegen Kummer)",
    contact: "0800 111 0 550",
    availability: "Mo/Mi/Fr 9–17 Uhr, Di/Do 9–19 Uhr · kostenfrei & anonym",
    is24_7: false,
    purpose: "Alltagssorgen, Erschöpfung und Erziehungsfragen — niedrigschwellig und wertfrei",
    url: "https://www.nummergegenkummer.de/elternberatung/",
  },
  {
    name: "Kinder- und Jugendtelefon (Nummer gegen Kummer)",
    contact: "116 111",
    availability: "Mo–Sa 14–20 Uhr · kostenfrei & anonym",
    is24_7: false,
    purpose: "Anlaufstelle für Kinder und Jugendliche bei Kummer, Angst oder Gewalt",
    url: "https://www.nummergegenkummer.de/kinder-und-jugendberatung/faq-kinder-und-jugendtelefon/",
  },
  {
    name: "Hilfetelefon Gewalt an Männern",
    contact: "0800 1239900",
    availability: "Mo–Do 8–20 Uhr, Fr 8–15 Uhr · kostenfrei & anonym",
    is24_7: false,
    purpose: "Beratung für Männer, die von häuslicher oder familiärer Gewalt betroffen sind",
    url: "https://www.maennerhilfetelefon.de/",
  },
  {
    name: "Hilfe-Telefon Sexueller Missbrauch (UBSKM)",
    contact: "0800 22 55 530",
    availability:
      "Mo/Mi/Fr 9–14 Uhr, Di/Do 15–20 Uhr (nicht an bundesweiten Feiertagen, 24. und 31. Dezember) · kostenfrei & anonym",
    is24_7: false,
    purpose: "Fachberatung bei Sorge oder Verdacht auf sexualisierte Gewalt an Kindern",
    url: "https://www.hilfe-portal-missbrauch.de/startseite",
  },
  {
    name: "Frühe Hilfen & Schreiambulanzen (NZFH)",
    contact: "elternsein.info (regionale Suche)",
    availability: "Örtliche Termine & offene Sprechstunden · kostenfrei",
    is24_7: false,
    purpose: "Alltagsbegleitung für Familien mit Babys und Kleinkindern (0–3 J.) sowie Schreiambulanzen",
    url: "https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/",
  },
  {
    name: "Erziehungs- und Familienberatung (§ 28 SGB VIII · bke)",
    contact: "bke.de (Beratungsstellen vor Ort & Onlineberatung)",
    availability: "Termine vor Ort oder online · kostenfrei & vertraulich",
    is24_7: false,
    purpose:
      "Erziehungsfragen, Konflikte, Trennung und Überlastung — für Eltern, Kinder und Jugendliche in allen Familienformen",
    url: "https://www.bke.de/",
  },
];

export const SOURCES: readonly SourceRef[] = [
  {
    id: "bgb-1631",
    label: "§ 1631 BGB — Inhalt und Grenzen der Personensorge (Abs. 2 Recht auf gewaltfreie Erziehung)",
    url: "https://www.gesetze-im-internet.de/bgb/__1631.html",
  },
  {
    id: "awmf-medien-ueberblick",
    label: "AWMF S2k-Leitlinie 027-075 (DGKJ et al., medienleitlinie.de) — Wichtigste Empfehlungen",
    url: "https://medienleitlinie.de/00-wichtigste-empfehlungen.html",
  },
  {
    id: "awmf-medien-detail",
    label: "AWMF S2k-Leitlinie 027-075 (DGKJ et al., medienleitlinie.de) — Empfehlungen im Detail (0–12 J.)",
    url: "https://medienleitlinie.de/03-empfehlungen.html",
  },
  {
    id: "who-under-5",
    label: "WHO (2019) — Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years",
    url: "https://www.who.int/publications/i/item/9789241550536",
  },
  {
    id: "who-under-5-news",
    label: "WHO (2019) — Säuglinge < 1 J. (≥ 30 Min. wache Bauchlage) & Kleinkinder 1–4 J. (≥ 180 Min.)",
    url: "https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more",
  },
  {
    id: "who-2020",
    label: "WHO (2020) — Guidelines on physical activity and sedentary behaviour (5–17 Jahre)",
    url: "https://www.who.int/publications/i/item/9789240015128",
  },
  {
    id: "who-fact-sheet",
    label: "WHO — Physical activity (Fact Sheet)",
    url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
  },
  {
    id: "bioeg-entwicklung",
    label: "BIÖG (kindergesundheit-info.de) — Die kindliche Entwicklung",
    url: "https://www.kindergesundheit-info.de/themen/entwicklung/",
  },
  {
    id: "bioeg-trotz",
    label: "BIÖG — Kindliche Trotzphase (Autonomiephase verstehen)",
    url: "https://www.kindergesundheit-info.de/themen/entwicklung/alltagstipps/entwicklungsschritte/trotzverhalten/",
  },
  {
    id: "bioeg-spielen",
    label: "BIÖG — Warum Spielen so wichtig ist",
    url: "https://www.kindergesundheit-info.de/themen/spielen/hauptsache-spielen/",
  },
  {
    id: "bioeg-spielen-1-3",
    label: "BIÖG — Spielen im Kleinkindalter (1–3 Jahre)",
    url: "https://www.kindergesundheit-info.de/themen/spielen/1-3-jahre/",
  },
  {
    id: "bioeg-spielen-3-6",
    label: "BIÖG — Spielen im Kita- und Vorschulalter (3–6 Jahre)",
    url: "https://www.kindergesundheit-info.de/themen/spielen/3-6-jahre/",
  },
  {
    id: "bioeg-bewegung",
    label: "BIÖG — Wie viel Bewegung ist gut? (altersgenaue Empfehlungen)",
    url: "https://www.kindergesundheit-info.de/themen/bewegung-und-sport/wie-viel-bewegung-ist-gut/",
  },
  {
    id: "bioeg-bewegungsideen",
    label: "BIÖG — Bewegungsideen für Kinder und Jugendliche",
    url: "https://www.kindergesundheit-info.de/themen/bewegung-und-sport/bewegungsideen-fuer-kinder-und-jugendliche/",
  },
  {
    id: "bioeg-schlafen",
    label: "BIÖG — Schlafen im Kindesalter",
    url: "https://www.kindergesundheit-info.de/themen/schlafen/",
  },
  {
    id: "bioeg-schlafumgebung",
    label: "BIÖG — Die richtige Schlafumgebung für das Baby (0–12 Monate, inkl. 18 °C, Mützchen & Familienbett)",
    url: "https://www.kindergesundheit-info.de/themen/schlafen/0-12-monate/schlafumgebung/",
  },
  {
    id: "bioeg-schlaf-infografik",
    label: "BIÖG — Infografik: Sichere Schlafumgebung",
    url: "https://www.kindergesundheit-info.de/themen/schlafen/0-12-monate/sichere-schlafumgebung/",
  },
  {
    id: "bioeg-medien-dauer",
    label: "BIÖG — Tabelle: Wie oft und wie lange dürfen Kinder Medien nutzen?",
    url: "https://www.kindergesundheit-info.de/themen/medien/alltagstipps/mediennutzung/hoechstdauer/",
  },
  {
    id: "bioeg-giftnotruf",
    label: "BIÖG — Giftinformationszentralen / Giftnotruf (24/7)",
    url: "https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/notfall-infos/giftinformationszentralen-giftnotruf/",
  },
  {
    id: "nzfh-fruehe-hilfen",
    label: "NZFH (elternsein.info) — Was sind Frühe Hilfen?",
    url: "https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/",
  },
  {
    id: "nzfh-schuetteln",
    label: "NZFH (elternsein.info) — Gefahr Schütteltrauma & Notfallregel",
    url: "https://www.elternsein.info/schuetteln/gefahr-schuetteln/",
  },
  {
    id: "nzfh-buendnis",
    label: "NZFH (fruehehilfen.de) — Bündnis gegen Schütteltrauma",
    url: "https://www.fruehehilfen.de/das-nzfh/buendnis-gegen-schuetteltrauma/",
  },
  {
    id: "nzfh-schreiambulanzen",
    label: "NZFH (elternsein.info) — Suche Schreiambulanzen",
    url: "https://www.elternsein.info/schreien/suche-schreiambulanzen/",
  },
  {
    id: "nzfh-spiele",
    label: "NZFH (elternsein.info) — Spiele für Babys und Kleinkinder",
    url: "https://www.elternsein.info/alltag-mit-kind/erziehung/spiele-fuer-babys-und-kleinkinder/",
  },
  {
    id: "bag-ertrinken",
    label: "BAG Mehr Sicherheit für Kinder — Ertrinken bei Kindern vermeiden",
    url: "https://www.kindersicherheit.de/kindersicherheit/unfallarten/ertrinken",
  },
  {
    id: "bag-schwimmhilfen",
    label: "BAG Mehr Sicherheit für Kinder — Schwimmhilfen / Auftriebshilfen (kein zuverlässiger Schutz)",
    url: "https://www.kindersicherheit.de/kindersicherheit/produktdatenbank/schwimmhilfen-/-auftriebshilfen-im-wasser",
  },
  {
    id: "bfr-knopfzellen",
    label: "BfR — Gefährliche Verätzungen im Hals: Fragen und Antworten zu Knopfzellen",
    url: "https://www.bfr.bund.de/fragen-und-antworten/thema/gefaehrliche-veraetzungen-im-hals-fragen-und-antworten-zu-knopfzellen/",
  },
  {
    id: "stiftung-lesen-monitor",
    label: "Stiftung Lesen — Vorlesemonitor / Vorlesestudie",
    url: "https://www.stiftunglesen.de/ueber-uns/forschung/studien/vorlesemonitor",
  },
  {
    id: "stiftung-lesen-gruende",
    label: "Stiftung Lesen — 10 Gründe fürs Vorlesen",
    url: "https://www.stiftunglesen.de/informieren/unsere-themen/10-gruende-fuers-vorlesen",
  },
  {
    id: "kbv-116117",
    label: "KBV / 116 117 — Ärztlicher Bereitschaftsdienst (24/7) vs. Notruf 112",
    url: "https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php",
  },
  {
    id: "telefonseelsorge",
    label: "TelefonSeelsorge Deutschland (24/7) — 0800 111 0 111 / 0800 111 0 222",
    url: "https://www.telefonseelsorge.de/",
  },
  {
    id: "ngk-eltern",
    label: "Nummer gegen Kummer — Elterntelefon (0800 111 0 550)",
    url: "https://www.nummergegenkummer.de/elternberatung/",
  },
  {
    id: "ngk-kinder",
    label: "Nummer gegen Kummer — Kinder- und Jugendtelefon (116 111)",
    url: "https://www.nummergegenkummer.de/kinder-und-jugendberatung/faq-kinder-und-jugendtelefon/",
  },
  {
    id: "hilfetelefon-frauen",
    label: "Hilfetelefon Gewalt gegen Frauen (116 016, 24/7)",
    url: "https://www.hilfetelefon.de/",
  },
  {
    id: "hilfetelefon-maenner",
    label: "Hilfetelefon Gewalt an Männern (0800 1239900)",
    url: "https://www.maennerhilfetelefon.de/",
  },
  {
    id: "hilfe-portal-missbrauch",
    label: "UBSKM / Hilfe-Portal Sexueller Missbrauch (0800 22 55 530)",
    url: "https://www.hilfe-portal-missbrauch.de/startseite",
  },
  {
    id: "stvo-21",
    label: "§ 21 StVO — Personenbeförderung (Abs. 1a Kinderrückhalteeinrichtungen bis 12 J. / < 150 cm)",
    url: "https://www.gesetze-im-internet.de/stvo_2013/__21.html",
  },
  {
    id: "stvo-21a",
    label: "§ 21a StVO — Sicherheitsgurte und Schutzhelme (keine gesetzliche Fahrradhelmpflicht)",
    url: "https://www.gesetze-im-internet.de/stvo_2013/__21a.html",
  },
  {
    id: "juschg-1",
    label: "§ 1 JuSchG — Jugendschutzgesetz (Begriffsbestimmungen)",
    url: "https://www.gesetze-im-internet.de/juschg/__1.html",
  },
  {
    id: "juschg-12",
    label: "§ 12 JuSchG — Bildträger mit Filmen oder Spielen",
    url: "https://www.gesetze-im-internet.de/juschg/__12.html",
  },
  {
    id: "juschg-14",
    label: "§ 14 JuSchG — Kennzeichnung von Filmen und Spielprogrammen (FSK/USK & Deskriptoren)",
    url: "https://www.gesetze-im-internet.de/juschg/__14.html",
  },
  {
    id: "kunsturhg-22",
    label: "§ 22 KunstUrhG — Recht am eigenen Bild (Einwilligungsnorm)",
    url: "https://www.gesetze-im-internet.de/kunsturhg/__22.html",
  },
  {
    id: "kunsturhg-23",
    label: "§ 23 KunstUrhG — Gesetzliche Ausnahmen von § 22 KunstUrhG",
    url: "https://www.gesetze-im-internet.de/kunsturhg/__23.html",
  },
  {
    id: "bmg-kinderunfaelle",
    label: "BMG — Prävention von Kinderunfällen (KiGGS-Daten & Vermeidbarkeit)",
    url: "https://www.bundesgesundheitsministerium.de/themen/praevention/kindergesundheit/praevention-von-kinderunfaellen",
  },
  {
    id: "gba-kinder-richtlinie",
    label: "G-BA — Kinder-Richtlinie (Früherkennungsuntersuchungen U1–U9)",
    url: "https://www.g-ba.de/richtlinien/15/",
  },
  {
    id: "gba-u10-pm",
    label: "G-BA (20. August 2026) — Pressemitteilung: Neue U10 (9–10 J.) & J1-Dokumentation im Gelben Heft",
    url: "https://www.g-ba.de/presse/pressemitteilungen-meldungen/1350/",
  },
  {
    id: "gba-u10-beschluss",
    label: "G-BA (in Kraft 18. Dezember 2026) — Beschluss zur neuen U10 nach § 26 SGB V",
    url: "https://www.g-ba.de/beschluesse/7982/",
  },
  {
    id: "rki-stiko-kalender",
    label: "RKI — STIKO-Impfkalender (aktuelle Impfempfehlungen)",
    url: "https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/Impfkalender/impfkalender-node.html",
  },
  {
    id: "bioeg-u-untersuchungen",
    label: "BIÖG — Früherkennung und U-Untersuchungen (U1–U9 und J1)",
    url: "https://www.kindergesundheit-info.de/themen/frueherkennung-u1-u9-und-j1/",
  },
  {
    id: "bioeg-sicher-aufwachsen",
    label: "BIÖG — Kinderunfälle vermeiden (Sicher aufwachsen)",
    url: "https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/",
  },
  {
    id: "bioeg-erste-hilfe-kurse",
    label: "BIÖG — Erste Hilfe will geübt sein (Kurse „Erste Hilfe am Kind“)",
    url: "https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/notfall-infos/erste-hilfe-kurse/",
  },
  {
    id: "bioeg-vergiftungsfall",
    label: "BIÖG — Im Vergiftungsfall handeln (kein Erbrechen auslösen, keine Milch geben)",
    url: "https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/alltagstipps/sicher-im-alltag/im-vergiftungsfall/",
  },
  {
    id: "bioeg-medien-0-3",
    label: "BIÖG — Umgang mit Medien: 0–3 Jahre",
    url: "https://www.kindergesundheit-info.de/themen/medien/alltagstipps/medienwahrnehmung/medienumgang-0-3-jahre/",
  },
  {
    id: "bioeg-medien-3-6",
    label: "BIÖG — Umgang mit Medien: 3–6 Jahre",
    url: "https://www.kindergesundheit-info.de/themen/medien/alltagstipps/medienwahrnehmung/medienumgang-3-6-jahre/",
  },
  {
    id: "nzfh-autonomiephase",
    label: "NZFH (elternsein.info) — Autonomiephase: Mit Wutausbrüchen umgehen",
    url: "https://www.elternsein.info/alltag-mit-kind/erziehung/autonomiephase-mit-wutausbruechen-umgehen/",
  },
  {
    id: "bag-unfallarten",
    label: "BAG Mehr Sicherheit für Kinder — Diese typischen Unfälle passieren Kindern",
    url: "https://www.kindersicherheit.de/kindersicherheit/unfallarten",
  },
  {
    id: "bag-sturz",
    label: "BAG Mehr Sicherheit für Kinder — Unfälle vermeiden: Stürze bei Kindern",
    url: "https://www.kindersicherheit.de/kindersicherheit/unfallarten/sturz",
  },
  {
    id: "bag-verbruehung",
    label: "BAG Mehr Sicherheit für Kinder — Unfälle vermeiden: Verbrühungen bei Kindern",
    url: "https://www.kindersicherheit.de/kindersicherheit/unfallarten/verbruehung",
  },
  {
    id: "bag-vergiftung",
    label: "BAG Mehr Sicherheit für Kinder — Unfälle vermeiden: Vergiftungen bei Kindern",
    url: "https://www.kindersicherheit.de/kindersicherheit/unfallarten/vergiftung",
  },
  {
    id: "bag-spielplatz",
    label: "BAG Mehr Sicherheit für Kinder — Richtiges Verhalten auf dem Spielplatz (Helm beim Klettern abnehmen)",
    url: "https://www.kindersicherheit.de/kindersicherheit/sicherheitstipps/richtiges-verhalten-auf-dem-spielplatz",
  },
  {
    id: "bfr-giftzentren",
    label: "BfR — Giftinformationszentren (24/7-Übersicht Deutschland)",
    url: "https://www.bfr.bund.de/chemikaliensicherheit/nationales-produktregister/giftinformationszentren/",
  },
  {
    id: "schau-hin-bildschirmzeiten",
    label: "SCHAU HIN! — Bildschirmzeiten für Kinder vereinbaren",
    url: "https://www.schau-hin.info/bildschirmzeiten",
  },
  {
    id: "schau-hin-sharenting",
    label: "SCHAU HIN! — Sharenting: Das sollten Sie über Kinderfotos im Netz wissen",
    url: "https://www.schau-hin.info/sicherheit-risiken/kinderfotos-im-netz-darauf-sollten-eltern-achten",
  },
  {
    id: "schau-hin-smartphone",
    label: "SCHAU HIN! — Kinder und Smartphones: Ist mein Kind reif für ein Smartphone?",
    url: "https://www.schau-hin.info/grundlagen/ist-mein-kind-reif-fuer-ein-smartphone",
  },
  {
    id: "klicksafe-medienzeit",
    label: "klicksafe — Wie lange darf mein Kind an Handy und PC?",
    url: "https://www.klicksafe.de/bildschirm-und-medienzeit-was-ist-fuer-kinder-in-ordnung",
  },
  {
    id: "klicksafe-0-6",
    label: "klicksafe — Bildschirmzeit: Kinder von 0–6 Jahren",
    url: "https://www.klicksafe.de/bildschirm-und-medienzeit-was-ist-fuer-kinder-in-ordnung/bildschirmzeiten-bei-kindern-bis-6-jahre",
  },
  {
    id: "klicksafe-6-12",
    label: "klicksafe — Bildschirmzeit: Kinder von 6–12 Jahren (inkl. Wochenkontingent)",
    url: "https://www.klicksafe.de/bildschirm-und-medienzeit-was-ist-fuer-kinder-in-ordnung/bildschirmzeiten-bei-kindern-von-6-bis-12-jahren",
  },
  {
    id: "fragfinn",
    label: "fragFINN — Die kindgerechte Suchmaschine mit geprüftem Surfraum",
    url: "https://www.fragfinn.de/",
  },
  {
    id: "bgb-1626",
    label: "§ 1626 BGB — Elterliche Sorge, Grundsätze (Abs. 2 wachsende Selbständigkeit, Abs. 3 Umgang)",
    url: "https://www.gesetze-im-internet.de/bgb/__1626.html",
  },
  {
    id: "bgb-1627",
    label: "§ 1627 BGB — Ausübung der elterlichen Sorge (gegenseitiges Einvernehmen)",
    url: "https://www.gesetze-im-internet.de/bgb/__1627.html",
  },
  {
    id: "bgb-1684",
    label: "§ 1684 BGB — Umgang des Kindes mit den Eltern (Abs. 2 Wohlverhalten, Abs. 4 Einschränkung)",
    url: "https://www.gesetze-im-internet.de/bgb/__1684.html",
  },
  {
    id: "bgb-1687",
    label: "§ 1687 BGB — Gemeinsame Sorge bei Getrenntleben (Alltag und erhebliche Bedeutung)",
    url: "https://www.gesetze-im-internet.de/bgb/__1687.html",
  },
  {
    id: "bgb-1687b",
    label: "§ 1687b BGB — Sorgerechtliche Befugnisse des Ehegatten (kleines Sorgerecht)",
    url: "https://www.gesetze-im-internet.de/bgb/__1687b.html",
  },
  {
    id: "bgb-832",
    label: "§ 832 BGB — Haftung des Aufsichtspflichtigen",
    url: "https://www.gesetze-im-internet.de/bgb/__832.html",
  },
  {
    id: "sgb8-8",
    label: "§ 8 SGB VIII — Beteiligung von Kindern und Jugendlichen (Abs. 3 eigene Beratung)",
    url: "https://www.gesetze-im-internet.de/sgb_8/__8.html",
  },
  {
    id: "sgb8-8a",
    label: "§ 8a SGB VIII — Schutzauftrag bei Kindeswohlgefährdung",
    url: "https://www.gesetze-im-internet.de/sgb_8/__8a.html",
  },
  {
    id: "sgb8-42",
    label: "§ 42 SGB VIII — Inobhutnahme von Kindern und Jugendlichen",
    url: "https://www.gesetze-im-internet.de/sgb_8/__42.html",
  },
  {
    id: "sgb8-16",
    label: "§ 16 SGB VIII — Allgemeine Förderung der Erziehung in der Familie",
    url: "https://www.gesetze-im-internet.de/sgb_8/__16.html",
  },
  {
    id: "sgb8-17",
    label: "§ 17 SGB VIII — Beratung in Fragen der Partnerschaft, Trennung und Scheidung",
    url: "https://www.gesetze-im-internet.de/sgb_8/__17.html",
  },
  {
    id: "sgb8-18",
    label: "§ 18 SGB VIII — Beratung und Unterstützung bei Personensorge und Umgangsrecht",
    url: "https://www.gesetze-im-internet.de/sgb_8/__18.html",
  },
  {
    id: "sgb8-20",
    label: "§ 20 SGB VIII — Betreuung und Versorgung des Kindes in Notsituationen",
    url: "https://www.gesetze-im-internet.de/sgb_8/__20.html",
  },
  {
    id: "sgb8-28",
    label: "§ 28 SGB VIII — Erziehungsberatung",
    url: "https://www.gesetze-im-internet.de/sgb_8/__28.html",
  },
  {
    id: "sgb8-43",
    label: "§ 43 SGB VIII — Erlaubnis zur Kindertagespflege",
    url: "https://www.gesetze-im-internet.de/sgb_8/__43.html",
  },
  {
    id: "kkg-1",
    label: "§ 1 KKG — Kinderschutz und staatliche Mitverantwortung (Frühe Hilfen)",
    url: "https://www.gesetze-im-internet.de/kkg/__1.html",
  },
  {
    id: "sgb5-24",
    label: "§ 24 SGB V — Medizinische Vorsorge für Mütter und Väter",
    url: "https://www.gesetze-im-internet.de/sgb_5/__24.html",
  },
  {
    id: "nzfh-offene-treffs",
    label: "NZFH elternsein.info — Offene Treffs machen Eltern und Kindern Spaß",
    url: "https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/offene-treffs-machen-eltern-und-kindern-spass/",
  },
  {
    id: "nzfh-eltern-kind-gruppen",
    label: "NZFH elternsein.info — Eltern-Kind-Gruppen: Spiele, Spaß und Austausch",
    url: "https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/eltern-kind-gruppen-spiele-spass-und-austausch/",
  },
  {
    id: "nzfh-familienpaten",
    label: "NZFH elternsein.info — Familienpatenschaften entlasten junge Eltern",
    url: "https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/familienpatenschaften/",
  },
  {
    id: "nzfh-alleinerziehende",
    label: "NZFH elternsein.info — Unterstützung für Alleinerziehende",
    url: "https://www.elternsein.info/alltag-mit-kind/familie/unterstuetzung-fuer-alleinerziehende/",
  },
  {
    id: "nzfh-partnerschaft",
    label: "NZFH elternsein.info — Eltern sein in der Partnerschaft",
    url: "https://www.elternsein.info/alltag-mit-kind/familie/eltern-sein-in-der-partnerschaft/",
  },
  {
    id: "nzfh-trennung",
    label: "NZFH elternsein.info — Trennung: Umgangsregelungen kindgerecht gestalten",
    url: "https://www.elternsein.info/alltag-mit-kind/familie/trennung-umgangsregelungen-kindgerecht-gestalten/",
  },
  {
    id: "nzfh-beratungsstellen",
    label: "NZFH elternsein.info — Familien- und Erziehungsberatungen helfen",
    url: "https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/familien-und-erziehungsberatungen-helfen/",
  },
  {
    id: "nzfh-schwere-gefuehle",
    label: "NZFH elternsein.info — Schwere Gefühle in der Schwangerschaft und nach der Geburt",
    url: "https://www.elternsein.info/alltag-mit-kind/schwangerschaft-und-geburt/schwere-gefuehle-in-der-schwangerschaft-und-nach-der-geburt/",
  },
  {
    id: "nzfh-elternkurse",
    label: "NZFH elternsein.info — Elternkurse stärken Mütter und Väter",
    url: "https://www.elternsein.info/fruehe-hilfen/was-sind-fruehe-hilfen/elternkurse-staerken-muetter-und-vaeter/",
  },
  {
    id: "nzfh-kur",
    label: "NZFH elternsein.info — Mutter-Kind-Kur oder Vater-Kind-Kur: Damit Sie gesund bleiben",
    url: "https://www.elternsein.info/alltag-mit-kind/gesundheit/mutter-kind-kur-oder-vater-kind-kur-damit-sie-gesund-bleiben/",
  },
  {
    id: "bke-beratung",
    label: "Bundeskonferenz für Erziehungsberatung (bke) — Beratungsstellen und Onlineberatung",
    url: "https://www.bke.de/",
  },
  {
    id: "mehrgenerationenhaeuser",
    label: "Bundesprogramm Mehrgenerationenhaus — Treffpunkte für alle Generationen",
    url: "https://www.mehrgenerationenhaeuser.de/",
  },
  {
    id: "bioeg-soziale-entwicklung",
    label: "BIÖG kindergesundheit-info.de — Schritte in der sozialen Entwicklung",
    url: "https://www.kindergesundheit-info.de/themen/entwicklung/entwicklungsschritte/soziale-entwicklung/",
  },
  {
    id: "bioeg-spielgefaehrten",
    label: "BIÖG kindergesundheit-info.de — Spielgefährten: wichtig wie nie zuvor (3–6 Jahre)",
    url: "https://www.kindergesundheit-info.de/themen/spielen/3-6-jahre/spielgefaehrten/",
  },
  {
    id: "bioeg-fairness",
    label: "BIÖG kindergesundheit-info.de — Fairness und Rücksicht lernen",
    url: "https://www.kindergesundheit-info.de/themen/entwicklung/alltagstipps/entwicklungsschritte/fairness-ruecksicht/",
  },
  {
    id: "plos-holt-lunstad",
    label: "Holt-Lunstad, Smith & Layton (2010), PLOS Medicine — Social Relationships and Mortality Risk",
    url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000316",
  },
  {
    id: "frontiers-br2",
    label: "Mikolajczak & Roskam (2018), Frontiers in Psychology — Balance Between Risks and Resources (BR²)",
    url: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.00886/full",
  },
  {
    id: "cochrane-elterngruppen",
    label: "Cochrane (Barlow et al. 2014) — Parent training for improving parental psychosocial health",
    url: "https://www.cochrane.org/evidence/CD002020_parent-training-improving-parental-psychosocial-health",
  },
  {
    id: "hpm-fragen",
    label: "Hilfe-Portal Sexueller Missbrauch — Fragen und Antworten (Verdacht, Gespräch, Anzeige)",
    url: "https://www.hilfe-portal-missbrauch.de/fragen-antworten",
  },
  {
    id: "hpm-krise",
    label: "Hilfe-Portal Sexueller Missbrauch — Hilfe in Krisen (112, 110, Krisendienste)",
    url: "https://www.hilfe-portal-missbrauch.de/wissenswertes/hilfe-in-krisen",
  },
  {
    id: "polizei-handeln",
    label: "Polizeiliche Kriminalprävention — Bei Kindesmissbrauch handeln",
    url: "https://www.polizei-beratung.de/themen-und-tipps/sexualdelikte/missbrauch-verhindern/handeln/",
  },
  {
    id: "hpm-praevention",
    label: "Hilfe-Portal Sexueller Missbrauch — Prävention",
    url: "https://www.hilfe-portal-missbrauch.de/wissenswertes/praevention",
  },
  {
    id: "hpm-telefon",
    label: "Hilfe-Portal Sexueller Missbrauch — Hilfe-Telefon (Zeiten und Ablauf)",
    url: "https://www.hilfe-portal-missbrauch.de/hilfe-telefon",
  },
  {
    id: "bioeg-praevention-gewalt",
    label: "BIÖG — Prävention sexualisierter Gewalt",
    url: "https://www.bioeg.de/themen/praevention-sexualisierter-gewalt/",
  },
  {
    id: "depressionshilfe-geburt",
    label: "Stiftung Deutsche Depressionshilfe — Depression in verschiedenen Lebenslagen (rund um die Geburt)",
    url: "https://www.deutsche-depressionshilfe.de/wissen/depression-in-verschiedenen-lebenslagen",
  },
  {
    id: "schatten-und-licht",
    label: "Schatten & Licht e. V. — Hilfe bei psychischen Krisen rund um die Geburt",
    url: "https://www.schatten-und-licht.de/",
  },
];

export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Serve and Return (Hin-und-her-Antworten)",
    "Verlässliche, feinfühlige Rückmeldung von Bezugspersonen auf kindliche Signale (Blick, Laut, Frage). Baut neuronale Verknüpfungen auf und puffert Stress (Shonkoff & Bales 2011; Shonkoff et al. 2012).",
  ],
  [
    "Beziehungsreparatur (Repair)",
    "Aktives Wiederherstellen von Verbindung nach Alltags-Missverständnissen oder Ungeduld (Tronick et al. 1978). Bindungssicherheit entsteht durch Verlässlichkeit und Reparatur — nicht durch Perfektion.",
  ],
  [
    "Exekutive Funktionen",
    "Zusammenspiel von Impulskontrolle, Arbeitsgedächtnis und kognitiver Flexibilität im präfrontalen Kortex (Diamond 2013). Reift langsam bis ins junge Erwachsenenalter.",
  ],
  [
    "SIDS-Schutzregeln (1. Lebensjahr)",
    "Einschlaf-Ablage immer in Rückenlage auf fester Matratze im eigenen Babybett im Elternzimmer, passender Schlafsack, keine Kissen/Nestchen/losen Decken, BIÖG-Richtwert 18 °C, kein Mützchen, konsequent rauchfrei, optionale Schnuller-Regel (BIÖG; AAP Moon et al. 2022).",
  ],
  [
    "Familienbett-Ausschlussregeln",
    "Niemals mit dem Baby auf Sofa, Sessel oder Wasserbett einschlafen; kein Teilen des Elternbetts bei Rauchen, Alkohol, Drogen, müde machenden Medikamenten oder starker Übermüdung (BIÖG; AAP 2022).",
  ],
  [
    "NZFH-Notfallkette gegen Schütteltrauma",
    "Bei drohendem Kontrollverlust: Baby sicher ablegen (Gitterbett oder Boden), Raum kurz verlassen, tief durchatmen, alle paar Minuten nach dem Kind schauen, Hilfe holen. Bei jedem Verdacht auf Schütteln sofort Kinderklinik oder Notruf 112.",
  ],
  [
    "§ 1631 Abs. 2 BGB",
    "Gesetzliches Recht von Kindern auf gewaltfreie Erziehung (seit 2000, aktueller Wortlaut seit 2023): Körperliche Bestrafungen, seelische Verletzungen und andere entwürdigende Maßnahmen sind unzulässig.",
  ],
  [
    "Prozess-Lob vs. Eigenschafts-Lob",
    "Konkrete Rückmeldung zu Mühe, Strategie oder Hilfsbereitschaft („Du hast die Brücke neu stabilisiert“) statt pauschaler Etiketten („Du bist ein Genie“). Realistisch einordnen: hilfreiche Haltung, kein Wundermittel (Sisk et al. 2018).",
  ],
  [
    "Freies Spiel & Risikospiel",
    "Vom Kind selbst gesteuertes Bauen, Rollenspiel, Kooperations- und Bewegungsspiel. Kalkuliertes Risikospiel (z. B. Klettern mit sichtbarer Herausforderung) unterscheidet sich klar von versteckter Gefahr (z. B. Knopfzellen, tiefes Wasser).",
  ],
  [
    "Dialogisches Vorlesen",
    "Aktives gemeinsames Entdecken von Bilderbüchern mit offenen Fragen, Aufgreifen und Nachfragen statt reinem Herunterlesen (Whitehurst et al. 1988; Dowdall et al. 2020) — kostenlos über Bibliotheken.",
  ],
  [
    "Gesamtbewegung vs. MVPA",
    "Gesamtbewegung umfasst alle aktiven Spiel- und Alltagsbewegungen; MVPA bezeichnet mittlere bis hohe Intensität (außer Atem kommen). BIÖG und WHO setzen hier je nach exaktem Alter getrennte Schwellen.",
  ],
  [
    "Wache Bauchlage (Tummy Time)",
    "Aktive, beaufsichtigte Bodenzeit auf dem Bauch im Wachzustand für noch nicht mobile Säuglinge unter 1 Jahr (WHO 2019: mindestens 30 Min. über den Tag verteilt; zum Schlafen aber immer Rückenlage!).",
  ],
  [
    "AWMF-S2k-Leitlinie 027-075",
    "Deutsche kinderärztliche Leitlinie zur Prävention dysregulierten Bildschirmmediengebrauchs (medienleitlinie.de): < 3 J. 0 Min., 3–6 J. höchstens 30 Min. begleitet an einzelnen Tagen, 6–9 J. höchstens 30–45 Min. an einzelnen Tagen, 9–12 J. höchstens 45–60 Min. täglich, nie zur Beruhigung.",
  ],
  [
    "Stilles Ertrinken & Knopfzellen",
    "Zwei akute Alltagsgrenzen im Kindesalter: Kinder ertrinken lautlos in wenigen Zentimetern Wasser (BAG: permanente Griffnähe, Schwimmflügel kein Schutz); bei Verdacht auf Knopfzellen im Körper (auch Nase oder Ohr) sofort Kinderklinik oder Notaufnahme (BfR; bei Notfall 112, kein Erbrechen auslösen laut ESPGHAN).",
  ],
  [
    "Co-Regulation & Emotionscoaching",
    "Ruhige Begleitung starker kindlicher Gefühle durch Erwachsene: Gefühl wahrnehmen und benennen, Sicherheit und Grenze halten, erst nach dem Abklingen gemeinsam nach einer Lösung suchen (Eisenberg et al. 1998; Gottman et al. 1996).",
  ],
  [
    "Autoritative Erziehung vs. autoritär / permissiv",
    "Kombination aus hoher elterlicher Wärme, klarer verlässlicher Struktur und altersgerechter Autonomiegewährung (Baumrind 1966; Pinquart 2017a/b) — im Gegensatz zu autoritärer Härte, psychologischer Kontrolle oder permissiver Grenzenlosigkeit.",
  ],
  [
    "Scaffolding (Gerüst geben)",
    "Gezielte, schrittweise Unterstützung genau so weit, wie das Kind sie gerade braucht — zwischen Überbehütung („Rasenmäher-Eltern“) und Überforderung durch Alleinlassen (Ryan & Deci 2000; Diamond 2013).",
  ],
  [
    "§ 21 Abs. 1a StVO vs. § 21a Abs. 2 StVO",
    "Gesetzliche Kindersitzpflicht im regulären Pkw für Kinder bis zum vollendeten 12. Lebensjahr, die kleiner als 150 cm sind — ohne Kurzstrecken-Ausnahme (enge Satz-2-Ausnahmen gelten für Busse > 3,5 t, Taxis und volle Rückbank ab 3 J.). Für Fahrräder besteht in Deutschland keine gesetzliche Helmpflicht (§ 21a Abs. 2 StVO gilt für Krafträder), der Helm bleibt aber dringende Empfehlung (vor dem Klettern abnehmen, BAG).",
  ],
  [
    "Früherkennung U1–U9, neue U10 & J1",
    "Kostenfreie kinderärztliche Vorsorge im Gelben Heft (G-BA Kinder-Richtlinie): U1–U9 bis zum 6. Lebensjahr, neu beschlossene U10 für 9–10 Jahre (Beschluss 20. August 2026, in Kraft 18. Dezember 2026; Praxisstart nach EBM-Festlegung innerhalb von 6 Monaten) sowie J1 im Jugendalter.",
  ],
  [
    "Technoference & Co-Viewing",
    "Technoference bezeichnet häufige Unterbrechungen der Eltern-Kind-Interaktion durch das Smartphone (McDaniel & Radesky 2018); Co-Viewing meint das bewusste gemeinsame Nutzen und Nachbesprechen altersgerechter Inhalte (Madigan et al. 2020).",
  ],
  [
    "Sharenting (§§ 22, 23 KunstUrhG & Schutzgrundsatz)",
    "Teilen von Kinderbildern in sozialen Netzwerken oder Messenger-Statusmeldungen (SCHAU HIN!). § 22 KunstUrhG ist eine Einwilligungsnorm (Ausnahmen § 23): Bis etwa 7 Jahre entscheiden Erziehungsberechtigte, zwischen etwa 8 und 17 Jahren ist in der Regel die Zustimmung von Kind und Erziehungsberechtigten nötig — präventiv gehören erkennbare oder intime Bilder nicht online.",
  ],
  [
    "Alterskennzeichnung (§§ 12, 14 JuSchG)",
    "Gesetzliche FSK-/USK-Freigaben (ohne Altersbeschränkung, ab 6, ab 12, ab 16, keine Jugendfreigabe) plus Inhalts-Deskriptoren (§ 14 Abs. 2a JuSchG). Sie prüfen Entwicklungsbeeinträchtigung, ersetzen aber keine pädagogische Altersprüfung (z. B. gilt unter 3 Jahren laut AWMF dennoch 0 Min. Bildschirmzeit).",
  ],
  [
    "Offener Treff und Eltern-Kind-Gruppe",
    "Offene Treffs besuchst du ohne Anmeldung und mit wechselnden Leuten, Eltern-Kind-Gruppen sind feste Gruppen über mehrere Wochen für Eltern mit Kindern unter 3 Jahren (NZFH).",
  ],
  [
    "Kontaktbrücke",
    "Praxisempfehlung für neue Kontakte: derselbe Ort, ein Wiedersehen zu fester Zeit und eine kleine, konkrete Einladung.",
  ],
  [
    "Aufsichtspflicht (§ 832 BGB)",
    "Wer kraft Gesetzes oder durch Vertrag aufsichtspflichtig ist, haftet für Schäden, die das Kind anderen widerrechtlich zufügt. Die Haftung entfällt, wenn die Aufsichtspflicht erfüllt wurde oder der Schaden auch sonst entstanden wäre.",
  ],
  [
    "Co-Parenting",
    "Zusammenarbeit der Erwachsenen rund ums Kind: Einigkeit, Unterstützung, faire Aufteilung und wenig Konflikt vor dem Kind (Feinberg 2003). Unabhängig davon, ob sie ein Paar sind.",
  ],
  [
    "Kleines Sorgerecht (§ 1687b BGB)",
    "Mitentscheidung im täglichen Leben für Ehegatten eines allein sorgeberechtigten Elternteils, im Einvernehmen mit ihm.",
  ],
  [
    "Parental Burnout",
    "Zustand nach lang anhaltendem Elternstress mit überwältigender Erschöpfung, emotionaler Distanz zu den Kindern und dem Gefühl, nichts mehr zu bewirken (Mikolajczak et al. 2018). Der Begriff stammt aus der Forschung und ersetzt keine Diagnose.",
  ],
  [
    "BR² (Balance between Risks and Resources)",
    "Modell von Mikolajczak & Roskam (2018): Das Risiko für Parental Burnout steigt, wenn Belastungen die Ressourcen dauerhaft überwiegen.",
  ],
  [
    "Baby Blues und Depression nach der Geburt",
    "Der Baby Blues klingt nach wenigen Tagen ab, spätestens nach etwa zwei Wochen. Eine Depression hält länger an, kann bis zu einem Jahr nach der Geburt auftreten, betrifft auch Väter und ist gut behandelbar (NZFH; Deutsche Depressionshilfe).",
  ],
  [
    "Erziehungsberatung (§ 28 SGB VIII)",
    "Kostenfreie, vertrauliche Beratung für Kinder, Jugendliche und Eltern bei familiären Problemen, Erziehungsfragen, Trennung und Scheidung.",
  ],
  [
    "Schutzauftrag des Jugendamts (§ 8a SGB VIII)",
    "Bei gewichtigen Anhaltspunkten schätzen mehrere Fachkräfte die Gefährdung ein und bieten Hilfen an. In Obhut nehmen muss das Jugendamt ein Kind bei dringender Gefahr, wenn eine gerichtliche Entscheidung nicht abgewartet werden kann, und auch dann, wenn das Kind selbst darum bittet (§ 42 SGB VIII).",
  ],
];
