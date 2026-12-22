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
    lb: 3,
    topicCode: "etappe-3",
    title: "Spielen, Sprache & 0-€-Freizeit statt Event-Stress",
    shortTitle: "Spielen, Sprache & 0-€-Freizeit",
    subtitle: "Freies Spiel, dialogisches Vorlesen, BIÖG/WHO-Bewegung & Spiel ohne Animation",
    icon: "sun",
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
      "Lebensgefahr, Verdacht auf Schütteltrauma, verschluckte Knopfzelle bei Atemnot/Notfall, Ertrinkungs- oder schwere Unfallnotfälle",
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
    availability: "Mo/Mi/Fr 9–14 Uhr, Di/Do 15–20 Uhr · kostenfrei & anonym",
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
];
