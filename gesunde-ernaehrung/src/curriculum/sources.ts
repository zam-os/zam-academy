import type { SourceRef, Stage } from "../model/types";

export const EDITORIAL_DATE = "2026-12-21";

export const STAGES: readonly Stage[] = [
  {
    lb: 1,
    topicCode: "etappe-1",
    title: "Energie, Sättigung & Flüssigkeit",
    shortTitle: "Energie & Flüssigkeit",
    subtitle: "Sättigungsarchitektur, Trinken/Koffein/Alkohol, UPF differenziert & Alltagsteller nach DGE 2024",
    icon: "leaf",
  },
  {
    lb: 2,
    topicCode: "etappe-2",
    title: "Kritische Mikronährstoffe, Kostformen & Grenzen",
    shortTitle: "Mikronährstoffe & Grenzen",
    subtitle: "Jod (150 µg), Vitamin D (20 µg), Folsäure (400/800 µg), Eisen, DGE Vegan 2024, Diät-Check & §§ 20, 43 SGB V",
    icon: "shield",
  },
  {
    lb: 3,
    topicCode: "etappe-3",
    title: "Einkaufen, Etiketten-Detektiv & Budget-Kompetenz",
    shortTitle: "Einkauf, Etiketten & Budget",
    subtitle: "EU-LMIV & Health Claims, Big 7 & Nutri-Score (§ 4a LMIDV), Grundpreis (§§ 4, 5 PAngV) & Abend-Defaults",
    icon: "cart",
  },
  {
    lb: 4,
    topicCode: "etappe-4",
    title: "Schnelle Feierabendküche, Vorrat & Küchensicherheit",
    shortTitle: "Feierabendküche & Sicherheit",
    subtitle: "12-Teile-Basisvorrat, 15–25-/5–10-Min.-Küche, BfR/WHO Gar- & Kühlregeln (≥ 70 °C / < 7 °C / 2 h) & Acrylamid",
    icon: "layers",
  },
  {
    lb: 5,
    topicCode: "etappe-5",
    title: "Frühe Kindheit, 1 000 Tage & kindgerechte Sicherheit",
    shortTitle: "1 000 Tage & Kindersicherheit",
    subtitle: "Schwangerschaft, Stillzeit & Beikost (5.–7. Mon.), Honig-/Nuss-/Karotten-/Infektionsschutz, Quetschies & Brotdose",
    icon: "heart",
  },
  {
    lb: 6,
    topicCode: "etappe-6",
    title: "Familienküche, Responsive Feeding & Esskultur ohne Machtkampf",
    shortTitle: "Familienküche & Esskultur",
    subtitle: "Satter-Verantwortungsteilung (sDOR), druckfreies Picky Eating (Mere Exposure), Baukasten-Essen & Wochenrhythmus",
    icon: "users",
  },
];

export const SOURCES: readonly SourceRef[] = [
  {
    id: "dge-empfehlungen",
    label: "DGE (2024): Gut essen und trinken – die DGE-Empfehlungen",
    url: "https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/",
  },
  {
    id: "dge-kreis",
    label: "DGE (2024): DGE-Ernährungskreis (Lebensmittelgruppen & Anteile)",
    url: "https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/",
  },
  {
    id: "dge-ballaststoffe",
    label: "DGE (2025): FAQ Ballaststoffe (Richtwert ≥ 30 g/Tag)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-ballaststoffen/",
  },
  {
    id: "dge-wasser",
    label: "DGE: Referenzwerte Wasser (~1,5 l über Getränke)",
    url: "https://www.dge.de/wissenschaft/referenzwerte/wasser/",
  },
  {
    id: "dge-alkohol",
    label: "DGE (August 2024): FAQ & Positionspapier Alkohol (kein risikofreier Konsum)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/alkohol/",
  },
  {
    id: "dge-speisesalz",
    label: "DGE: FAQ Speisesalz (Orientierungswert 6 g/Tag, DEGS1, Jod & Fluorid)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/speisesalz/",
  },
  {
    id: "dge-natrium",
    label: "DGE: Referenzwerte Natrium (Kleinkinder 1–3 Jahre: 400 mg Natrium ≈ 1 g Salz/Tag)",
    url: "https://www.dge.de/wissenschaft/referenzwerte/natrium/",
  },
  {
    id: "dge-vegan",
    label: "DGE (2024): FAQ zur veganen Ernährung (Vitamin-B12-Pflicht)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/faqs-vegane-ernaehrung/",
  },
  {
    id: "dge-beratung",
    label: "DGE: Qualifizierte Ernährungsberatung (DGE, VDD, VDOE, VFED, QUETHEB)",
    url: "https://www.dge.de/ernaehrungsberatung/",
  },
  {
    id: "bzfe-pyramide",
    label: "BZfE: Die Ernährungspyramide (Portions- und Alltagsorientierung)",
    url: "https://www.bzfe.de/essen-und-gesundheit/ernaehrungspyramide",
  },
  {
    id: "bzfe-nutriscore",
    label: "BZfE: Nutri-Score – Vergleich nach Produktkategorie oder Verzehrsanlass",
    url: "https://www.bzfe.de/kueche-und-alltag/einkaufen/nutri-score",
  },
  {
    id: "who-healthy-diet",
    label: "WHO: Healthy diet – Fact Sheet (Obst/Gemüse, Ballaststoffe, freie Zucker, Salz)",
    url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
  },
  {
    id: "who-sugars",
    label: "WHO (2015): Guideline – Sugars intake for adults and children (< 10 % / bedingt < 5 %)",
    url: "https://www.who.int/publications/i/item/9789241549028",
  },
  {
    id: "who-nss",
    label: "WHO (2023): Use of non-sugar sweeteners – WHO guideline",
    url: "https://www.who.int/publications/i/item/9789240073616",
  },
  {
    id: "who-sodium",
    label: "WHO: Sodium reduction – Fact Sheet (< 5 g Salz/Tag für Erwachsene)",
    url: "https://www.who.int/news-room/fact-sheets/detail/sodium-reduction",
  },
  {
    id: "gil-koffein",
    label: "Netzwerk Gesund ins Leben: Koffein in der Schwangerschaft (≤ 200 mg/Tag, keine Energy-Drinks)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/weitere-gesundheitsaspekte/koffein-in-der-schwangerschaft/",
  },
  {
    id: "gil-alkohol",
    label: "Netzwerk Gesund ins Leben: Alkohol vor und in der Schwangerschaft (0 g)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/weitere-gesundheitsaspekte/alkohol-vor-und-in-der-schwangerschaft/",
  },
  {
    id: "gil-kleinkind",
    label: "Netzwerk Gesund ins Leben: Ernährungsweise Kleinkinder (Nüsse nur gemahlen/Mus)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/handlungsempfehlungen/ernaehrung/ernaehrungsweise/",
  },
  {
    id: "bfr-nuesse",
    label: "BfR: Erstickungsgefahr von Kleinkindern durch Nüsse und Nussteile",
    url: "https://www.bfr.bund.de/presseinformation/erstickungsgefahr-von-kleinkindern-durch-nuesse/",
  },
  {
    id: "bfr-kraeutertee",
    label: "BfR: Kräuter- und Früchtetees unbedingt mit kochendem Wasser aufgießen",
    url: "https://www.bfr.bund.de/presseinformation/kraeutertees-unbedingt-mit-kochendem-wasser-aufgiessen/",
  },
  {
    id: "bioeg-essstoerungen",
    label: "BIÖG: Essstörungen – Information, Beratung & Hilfe",
    url: "https://essstoerungen.bioeg.de/",
  },
  {
    id: "sgb5-43",
    label: "§ 43 SGB V: Ergänzende Leistungen zur Rehabilitation (gesetzliche Grundlage ambulanter Ernährungstherapie)",
    url: "https://www.gesetze-im-internet.de/sgb_5/__43.html",
  },
  {
    id: "bmleh-health-claims",
    label: "BMLEH: Nährwert- und gesundheitsbezogene Angaben – Health Claims (VO (EG) Nr. 1924/2006)",
    url: "https://www.bmleh.de/DE/themen/ernaehrung/lebensmittel-kennzeichnung/pflichtangaben/naehrwertinformationen-health-claims.html",
  },
  {
    id: "bmleh-allergene",
    label: "BMLEH: Allergenkennzeichnung ist Pflicht (14 Hauptallergene, Getreide namentlich)",
    url: "https://www.bmleh.de/DE/themen/ernaehrung/lebensmittel-kennzeichnung/pflichtangaben/allergenkennzeichnung.html",
  },
  {
    id: "bmleh-leitsaetze",
    label: "BMLEH / Deutsches Lebensmittelbuch: Leitsätze gesamt (u. a. Brot & Kleingebäck: Vollkornbrot ≥ 90 %, PDF)",
    url: "https://www.bmleh.de/SharedDocs/Downloads/DE/_Ernaehrung/Lebensmittel-Kennzeichnung/leitsatze-gesamt.pdf?__blob=publicationFile&v=2",
  },
  {
    id: "frsaftv-3",
    label: "§ 3 FrSaftErfrischGetrV: Abs. 6 & 7 („kein Zucker zugesetzt“ bei Nektar vs. Fruchtsaft-Hinweis)",
    url: "https://www.gesetze-im-internet.de/frsaftv_2004/__3.html",
  },
  {
    id: "lebensmittelklarheit-zucker",
    label: "Lebensmittelklarheit: „Ohne Zuckerzusatz“ (≠ zuckerfrei; Health-Claims-Verordnung)",
    url: "https://www.lebensmittelklarheit.de/fragen-antworten/ananas-im-eigenen-saft-ohne-zuckerzusatz",
  },
  {
    id: "vz-kinderlebensmittel",
    label: "Verbraucherzentrale Baden-Württemberg e. V. (März 2025): Marktcheck Kinderlebensmittel 2025 (PDF)",
    url: "https://www.verbraucherzentrale.de/sites/default/files/2025-03/marktcheck-kinderlebensmittel-2025.pdf",
  },
  {
    id: "lmidv-4a",
    label: "§ 4a LMIDV: Freiwillige erweiterte Nährwertkennzeichnung (Nutri-Score)",
    url: "https://www.gesetze-im-internet.de/lmidv/__4a.html",
  },
  {
    id: "pangv-4",
    label: "§ 4 PAngV: Pflicht zur Grundpreisangabe (€/kg bzw. €/l)",
    url: "https://www.gesetze-im-internet.de/pangv_2022/__4.html",
  },
  {
    id: "pangv-5",
    label: "§ 5 PAngV: Mengeneinheiten (1 kg / 1 l) und Abtropfgewicht",
    url: "https://www.gesetze-im-internet.de/pangv_2022/__5.html",
  },
  {
    id: "dge-jod",
    label: "DGE (2025): FAQ Jod (Referenzwerte: 150 µg Erwachsene, 220 µg Schwangere, 230 µg Stillende)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/jod/",
  },
  {
    id: "dge-vitd",
    label: "DGE (2025): FAQ Vitamin D (20 µg / 800 IE Schätzwert bei fehlender Eigenbildung)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/vitamin-d/",
  },
  {
    id: "dge-folat",
    label: "DGE (2025): FAQ Folat (300 µg Folat-Äquivalente für Erwachsene)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/folat/",
  },
  {
    id: "dge-eisen",
    label: "DGE: Referenzwerte Eisen (11 mg Männer, 16 mg prämenopausale / 14 mg postmenopausale Frauen, 27 mg Schwangere)",
    url: "https://www.dge.de/wissenschaft/referenzwerte/eisen/",
  },
  {
    id: "dge-b12",
    label: "DGE: FAQ Vitamin B₁₂ (Schätzwert 4,0 µg/Tag; Supplementierungspflicht bei veganer Kost)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/",
  },
  {
    id: "gil-folsaeure",
    label: "Netzwerk Gesund ins Leben: Supplement Folsäure (400 µg ab ≥ 4 Wochen vor Konzeption; 800 µg bei Spätstart)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-folsaeure/",
  },
  {
    id: "gil-jod",
    label: "Netzwerk Gesund ins Leben: Supplement Jod in der Schwangerschaft (100–150 µg; Arztrücksprache bei Schilddrüsenerkrankung)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-jod/",
  },
  {
    id: "bfr-nem",
    label: "BfR: Gesundheitliche Bewertung von Nahrungsergänzungsmitteln (Risiken von Überdosierungen)",
    url: "https://www.bfr.bund.de/lebensmittel-und-futtermittelsicherheit/gesundheitliche-risikobewertung-spezieller-lebensmittelgruppen/gesundheitliche-bewertung-von-nahrungsergaenzungsmitteln/",
  },
  {
    id: "sgb5-20",
    label: "§ 20 SGB V: Primäre Prävention und Gesundheitsförderung (Präventionskurse)",
    url: "https://www.gesetze-im-internet.de/sgb_5/__20.html",
  },
  {
    id: "bfr-infektionen",
    label: "BfR (2024): Lebensmittelinfektionen im Privathaushalt (≥ 70 °C für ≥ 2 Min.; Heißhalten ≥ 60 °C)",
    url: "https://www.bfr.bund.de/fragen-und-antworten/thema/lebensmittelinfektionen-im-privathaushalt-quellen-erkennen-risiken-vermeiden/",
  },
  {
    id: "bfr-kuehlen",
    label: "BfR: Korrektes Kühlen von Lebensmitteln im Privathaushalt (flach < 7 °C, Kühlschrank < 5–7 °C, Reste 2–3 Tage)",
    url: "https://www.bfr.bund.de/fragen-und-antworten/thema/korrektes-kuehlen-von-lebensmitteln-im-privathaushalt/",
  },
  {
    id: "bfr-acrylamid",
    label: "BfR (2024): Fragen und Antworten zu Acrylamid („Vergolden statt verkohlen“, ≤ 180 °C)",
    url: "https://www.bfr.bund.de/fragen-und-antworten/thema/fragen-und-antworten-zu-acrylamid-in-lebensmitteln/",
  },
  {
    id: "who-five-keys",
    label: "WHO: Five Keys to Safer Food (max. 2 Stunden bei Raumtemperatur, PDF)",
    url: "https://www.who.int/docs/default-source/food-safety/five-keys-to-safer-food-poster/5keys-en.pdf",
  },
  {
    id: "bzfe-haltbarkeit",
    label: "BZfE: Haltbarkeit von Lebensmitteln (MHD, Verbrauchsdatum & Reste-Sicherheit)",
    url: "https://www.bzfe.de/kueche-und-alltag/kochen/haltbarkeit-von-lebensmitteln",
  },
  {
    id: "bfr-vitd-2023",
    label: "BfR (Presseinformation 27/2023): Hochdosierte Vitamin-D-NEM (≥ 100 µg/Tag riskant; max. 20 µg/Tag bei Ergänzung)",
    url: "https://www.bfr.bund.de/presseinformation/hochdosierte-nahrungsergaenzungsmittel-mit-vitamin-d-koennen-langfristig-die-gesundheit-beeintraechtigen-1/",
  },
  {
    id: "bfr-eisen-nem",
    label: "BfR: Fragen und Antworten zu Eisen in Lebensmitteln (Risiko dauerhaft hoher Zufuhr / unkontrollierter Eisen-NEM)",
    url: "https://www.bfr.bund.de/fragen-und-antworten/thema/fragen-und-antworten-zu-eisen-in-lebensmitteln/",
  },
  {
    id: "dge-eisen-faq",
    label: "DGE: FAQ Eisen (Vitamin C fördert; Kaffee/schwarzer Tee während sowie kurz vor/nach Mahlzeiten meiden)",
    url: "https://www.dge.de/gesunde-ernaehrung/faq/eisen/",
  },
  {
    id: "dge-intervallfasten",
    label: "DGE: Intervallfasten (Einordnung, fehlende Lebensmittelauswahl & offene Risiken)",
    url: "https://www.dge.de/gesunde-ernaehrung/diaeten-und-fasten/intervallfasten/",
  },
  {
    id: "daab-anaphylaxie",
    label: "DAAB: Anaphylaxie-Notfallplan (1. Adrenalin-Autoinjektor sofort, 2. Lagerung, 3. Notruf 112; PDF)",
    url: "https://www.daab.de/fileadmin/images/Anaphylaxie/paedadogisches_Material/Anaphylaxie-Notfallplan.pdf",
  },
  {
    id: "dzg-zoeliakie",
    label: "Deutsche Zöliakie-Gesellschaft (DZG): Wie wird die Diagnose gestellt? (unverändert Gluten essen bis Diagnoseabschluss)",
    url: "https://www.dzg-online.de/wie-wird-die-diagnose-gestellt",
  },
  {
    id: "bzfe-huelsenfruechte",
    label: "BZfE: How-to Hülsenfrüchte (vorgegarte Hülsenfrüchte aus Glas/Dose direkt verzehrbar)",
    url: "https://www.bzfe.de/kueche-und-alltag/kochen/how-to-obst-und-gemuese/how-to-huelsenfruechte",
  },
  {
    id: "gil-schwangerschaft",
    label: "Netzwerk Gesund ins Leben (2026): Handlungsempfehlungen vor und in der Schwangerschaft (Alaze-Hagemann et al.)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/",
  },
  {
    id: "gil-ss-infektionen",
    label: "Netzwerk Gesund ins Leben: Schutz vor Infektionen durch Lebensmittel in der Schwangerschaft (Listeriose & Toxoplasmose)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/schutz-vor-infektionen-durch-lebensmittel-in-der-schwangerschaft/",
  },
  {
    id: "gil-stillzeit",
    label: "Netzwerk Gesund ins Leben: Handlungsempfehlungen Stillzeit & 1. Lebensjahr (Teilaktualisierung 2024)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/gesund-leben-in-der-stillzeit/handlungsempfehlungen/",
  },
  {
    id: "gil-beikost",
    label: "Netzwerk Gesund ins Leben: Beikosteinführung (Beginn 5.–7. Monat / 17–26 Wochen, Reifezeichen, Weiterstillen)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/bestens-unterstuetzt-durchs-1-lebensjahr/handlungsempfehlungen/beikost/beikosteinfuehrung/",
  },
  {
    id: "gil-beikost-auswahl",
    label: "Netzwerk Gesund ins Leben: Abfolge und Auswahl der Beikost (Eisen, Fisch, kein Meiden häufiger Allergene, Aspirationsschutz)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/bestens-unterstuetzt-durchs-1-lebensjahr/handlungsempfehlungen/beikost/abfolge-und-auswahl-der-beikost/",
  },
  {
    id: "gil-beikost-getraenke",
    label: "Netzwerk Gesund ins Leben: Getränke im 1. Lebensjahr (ab 3. Brei Leitungswasser aus Becher/Tasse, kein Dauernuckeln)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/bestens-unterstuetzt-durchs-1-lebensjahr/handlungsempfehlungen/beikost/getraenke-ergaenzende-fluessigkeitszufuhr/",
  },
  {
    id: "gil-infektionen-kleinkind",
    label: "Netzwerk Gesund ins Leben: Schutz vor Infektionen und Intoxikationen durch Lebensmittel im Kleinkindalter",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/handlungsempfehlungen/ernaehrung/schutz-vor-infektionen-und-intoxikationen-durch-lebensmittel/",
  },
  {
    id: "gil-kleinkind-getraenke",
    label: "Netzwerk Gesund ins Leben: Getränke für Kleinkinder (820 ml Richtwert 1–< 4 J., Wasser/ungesüßter Tee, Zahnschutz)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/handlungsempfehlungen/ernaehrung/getraenke/",
  },
  {
    id: "gil-quetschies",
    label: "Netzwerk Gesund ins Leben (2023): Karies bei Kleinkindern vorbeugen (Quetschbeutel, Kauen, Essenspausen)",
    url: "https://www.gesund-ins-leben.de/netzwerk-gesund-ins-leben/aktuelle-meldungen/meldungen-2023/karies-bei-kleinkindern-vorbeugen-aber-wie/",
  },
  {
    id: "gil-hunger-saettigung",
    label: "Netzwerk Gesund ins Leben: Beachtung von Hunger und Sättigung (Responsive Feeding, kein Druck/Belohnungshandel)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/handlungsempfehlungen/essen-lernen/beachtung-von-hunger-und-saettigung/",
  },
  {
    id: "gil-vielfalt",
    label: "Netzwerk Gesund ins Leben: Erweiterung der Lebensmittelvielfalt (Neophobie 2–6 Jahre, 8–10+ Probierversuche ohne Zwang)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/handlungsempfehlungen/essen-lernen/erweiterung-der-lebensmittelvielfalt/",
  },
  {
    id: "gil-gemeinsame-mahlzeiten",
    label: "Netzwerk Gesund ins Leben: Gemeinsame Mahlzeiten (Rhythmus, 2–3 h Essenspausen, Bildschirme aus, Atmosphäre)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/handlungsempfehlungen/essen-lernen/gemeinsame-mahlzeiten/",
  },
  {
    id: "bfr-botulismus",
    label: "BfR: Hinweise für Verbraucher zum Botulismus durch Lebensmittel (kein Honig für Säuglinge < 1 Jahr, PDF)",
    url: "https://www.bfr.bund.de/cm/350/hinweise_fuer_verbraucher_zum_botulismus_durch_lebensmittel.pdf",
  },
  {
    id: "bioeg-familienkost",
    label: "BIÖG (kindergesundheit-info.de): Essen wie die „Großen“ – Familienkost (Kinderportion vor dem Salzen, Aspirationsschutz)",
    url: "https://www.kindergesundheit-info.de/themen/ernaehrung/0-12-monate/familienkost/",
  },
  {
    id: "bioeg-kinderernaehrung",
    label: "BIÖG (kindergesundheit-info.de): Gesunde Kinderernährung (1–6 Jahre)",
    url: "https://www.kindergesundheit-info.de/themen/ernaehrung/1-6-jahre/gesunde-kinderernaehrung/",
  },
  {
    id: "bioeg-kita",
    label: "BIÖG (kindergesundheit-info.de): Ernährung in der Kita & gesunde Brotdose",
    url: "https://www.kindergesundheit-info.de/themen/ernaehrung/essen-ausser-haus/kita/",
  },
  {
    id: "satter-sdor",
    label: "Ellyn Satter Institute: The Satter Division of Responsibility in Feeding (sDOR)",
    url: "https://www.ellynsatterinstitute.org/how-to-feed/division-of-responsibility/",
  },
  {
    id: "bfr-vorkochen",
    label: "BfR: Vorkochen für mehrere Tage (Tiefkühlbeeren auf etwa 90 °C erhitzen gegen hitzeresistente Viren)",
    url: "https://www.bfr.bund.de/fragen-und-antworten/thema/vorkochen-fuer-mehrere-tage/",
  },
  {
    id: "gil-stillzeit-jod",
    label: "Netzwerk Gesund ins Leben: Nährstoffsupplemente in der Stillzeit (100 µg Jod/Tag; Schilddrüse ärztlich prüfen)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/bestens-unterstuetzt-durchs-1-lebensjahr/handlungsempfehlungen/empfehlungen-fuer-die-mutter/naehrstoffsupplemente-in-der-stillzeit/",
  },
  {
    id: "gil-kleinkind-tabu",
    label: "Netzwerk Gesund ins Leben (Nachgefragt): Tabu-Lebensmittel für Kleinkinder (Nüsse/Möhren zerkleinern, reiben oder pürieren)",
    url: "https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/nachgefragt/gibt-es-lebensmittel-die-fuer-kleinkinder-tabu-sind/",
  },
  {
    id: "nhs-preparing-food",
    label: "NHS: Preparing food safely for babies (kleine runde Früchte wie Trauben & Kirschtomaten längs vierteln, Kerne entfernen)",
    url: "https://www.nhs.uk/best-start-in-life/baby/weaning/safe-weaning/preparing-food-safely/",
  },
  {
    id: "gesundheit-gv-erstehilfe",
    label: "Gesundheitsportal Österreich (gesundheit.gv.at): Erste Hilfe & Wiederbelebung bei Kindern (Fremdkörper: 5 Rückenschläge + 5 Brust-/Bauchstöße)",
    url: "https://www.gesundheit.gv.at/krankheiten/erste-hilfe/wiederbelebung-kinder.html",
  },
  {
    id: "bioeg-erstehilfe-kurse",
    label: "BIÖG (kindergesundheit-info.de): Erste Hilfe will geübt sein (Kurse „Erste Hilfe am Kind“ & DRK-Hinweise)",
    url: "https://www.kindergesundheit-info.de/themen/sicher-aufwachsen/notfall-infos/erste-hilfe-kurse/",
  },
  {
    id: "vz-nrw-kinder",
    label: "Verbraucherzentrale NRW: Kinderlebensmittel – Extrawurst für den Nachwuchs? (Zucker/Fett/Zusatzstoffe & häufig teurer)",
    url: "https://www.verbraucherzentrale.nrw/wissen/lebensmittel/gesund-ernaehren/kinderlebensmittel-extrawurst-fuer-den-nachwuchs-10725",
  },
];

export const TERMS: readonly [string, string][] = [
  [
    "Energiedichte (kcal/g)",
    "Kalorienmenge pro Gramm Lebensmittel. Wasser- und ballaststoffreiche Lebensmittel (Gemüse, Hülsenfrüchte, Suppen, Obst) haben eine niedrige Energiedichte und sättigen bei gleichem Volumen deutlich besser.",
  ],
  [
    "Ballaststoffe",
    "Unverdauliche pflanzliche Nahrungsbestandteile (Vollkorn, Hülsenfrüchte, Gemüse, Nüsse). Die DGE nennt für Erwachsene den Richtwert von mindestens 30 g pro Tag.",
  ],
  [
    "Freie Zucker (WHO)",
    "Alle zugesetzten Mono- und Disaccharide sowie Zucker in Honig, Sirupen, Fruchtsäften und Fruchtsaftkonzentraten. WHO-Ziel: unter 10 % der Gesamtenergie (< 50 g bei 2 000 kcal), bedingt unter 5 % (< 25 g) — ohne pauschalen Ersatz durch Süßstoffe.",
  ],
  [
    "Ultra-Processed Foods (UPF)",
    "Stark industriell verarbeitete Produkte (NOVA-Gruppe 4) mit weicher Textur, hoher Energiedichte und schneller Essgeschwindigkeit — klar abzugrenzen von nützlich verarbeiteten Basics wie TK-Naturgemüse oder gekochten Linsen im Glas.",
  ],
  [
    "Koffein-Schlafmodell",
    "Dosis- und zeitabhängiger Zusammenhang zwischen Koffein und Schlaf: Meta-analytische Modellwerte ca. 8,8 Stunden für 107 mg und 13,2 Stunden für 217,5 mg (Gardiner 2023). In der Crossover-RCT (Gardiner 2025) zeigte eine 100-mg-Einzeldosis bis 4 h vor dem Schlaf keinen signifikanten Effekt; eine 400-mg-Einzeldosis beeinträchtigte innerhalb von 12 h Einschlafen und Schlafarchitektur und innerhalb von 8 h zusätzlich die Schlaffragmentierung.",
  ],
  [
    "EU-LMIV & „Big 7“",
    "Verordnung (EU) Nr. 1169/2011: Pflichtangaben sind u. a. die Zutatenliste in absteigender Gewichtsreihenfolge, 14 hervorgehobene Allergene (glutenhaltiges Getreide namentlich wie WEIZEN, ROGGEN, GERSTE, HAFER), QUID-Prozentangaben und die 7 Pflicht-Nährwerte pro 100 g oder 100 ml (Ballaststoffe sind nach Art. 30 LMIV freiwillig).",
  ],
  [
    "QUID-Kennzeichnung",
    "Quantitative Ingredient Declaration: Wird eine Zutat auf der Verpackung besonders hervorgehoben (z. B. „mit Erdbeeren“), muss ihr tatsächlicher Gewichtsanteil in Prozent angegeben werden.",
  ],
  [
    "„Ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006)",
    "Nährwertbezogene Angabe der Health-Claims-Verordnung: Kein zugesetzter Zucker und keine zum Süßen zugesetzten Lebensmittel (z. B. Sirup, Honig). Bedeutet ausdrücklich NICHT zuckerfrei — natürlicher Zucker zählt voll mit. Wichtig nach § 3 Abs. 6/7 FrSaftErfrischGetrV: Bei Fruchtnektar oder Fruchtmus zulässig, bei reinem Fruchtsaft hingegen gilt wegen des Zuckerungsverbots nur „Fruchtsäfte enthalten nur von Natur aus vorkommende Zucker“.",
  ],
  [
    "Nutri-Score (§ 4a LMIDV)",
    "Freiwillige fünfstufige Nährwert-Orientierung (A bis E; Rechtsgrundlage § 4a LMIDV, geschärfter Algorithmus ab 2024). Laut BZfE dient er dem Vergleich innerhalb derselben Produktkategorie oder für denselben Verzehrsanlass (z. B. Müsli vs. Müsli oder Schokoriegel vs. Nüsse als Snack).",
  ],
  [
    "Grundpreis (§§ 4, 5 PAngV)",
    "Verpflichtende Preisangabe pro 1 kg oder 1 l direkt am Regal — bei Konserven mit Aufgussflüssigkeit bezogen auf das Abtropfgewicht (§ 5 PAngV). Macht versteckte Packungsgrößen sofort vergleichbar.",
  ],
  [
    "Portionsgrößeneffekt",
    "Experimentell gut belegter Verhaltenseffekt (Hollands et al., 2015 Cochrane): Größere Packungen, Teller und Portionen erhöhen Auswahl und tatsächlichen Verzehr konsistent.",
  ],
  [
    "Abend-Default",
    "Vorab festgelegte, griffbereite 5-bis-10-Minuten-Standardmahlzeit (z. B. Vollkornbrot + Quark/Hummus + Rohkost oder Linsensuppe), die am erschöpften Feierabend Reflex-Bestellungen ersetzt.",
  ],
  [
    "Folsäure (400 vs. 800 µg)",
    "Zusätzlich zu einer folatreichen Kost (300 µg Folat-Äquivalente/Tag) empfiehlt das Netzwerk Gesund ins Leben bei Kinderwunsch mindestens 4 Wochen vor Konzeption 400 µg Folsäure/Tag — bei späterem Beginn (< 4 Wochen vor Konzeption) sofort 800 µg/Tag, jeweils bis zum Ende der 12. Schwangerschaftswoche (Jod: 100–150 µg/Tag in der Schwangerschaft und 100 µg/Tag in der Stillzeit laut Gesund ins Leben bzw. 100 [bis 150] µg laut DGE FAQ Jod; bei Schilddrüsenerkrankung erst nach Arztrücksprache).",
  ],
  [
    "Vitamin-D-Schätzwert (20 µg / 800 IE)",
    "Der DGE-Wert von 20 µg (800 IE) Vitamin D pro Tag ist ein Schätzwert bei fehlender Eigenbildung. Ein Präparat empfiehlt die DGE nur bei nachgewiesener unzureichender Versorgung UND wenn weder Ernährung noch Sonnenbestrahlung ausreichen; das BfR (PI 27/2023) warnt vor hochdosierten Präparaten (≥ 100 µg/Tag) und nennt bei Ergänzung höchstens 20 µg/Tag.",
  ],
  [
    "Prävention (§ 20 SGB V) vs. Therapie (§ 43 SGB V)",
    "§ 20 SGB V regelt Präventionskurse für gesunde Versicherte; § 43 SGB V (Ergänzende Leistungen zur Rehabilitation) ist die gesetzliche Grundlage für ärztlich empfohlene ambulante Ernährungstherapie bei Erkrankungen als Kann-Leistung der Krankenkassen.",
  ],
  [
    "Durchgaren & Heißhalten (BfR)",
    "Empfindliche Speisen (Geflügel, Hackfleisch, Eierspeisen, Reste sowie TK-Gemüse) an allen Stellen mindestens 2 Minuten auf ≥ 70 °C erhitzen; Tiefkühlbeeren laut BfR wegen hitzeresistenter Viren sogar auf etwa 90 °C (kurz aufkochen). Zubereitete Speisen entweder bei ≥ 60 °C heiß halten oder rasch kühlen.",
  ],
  [
    "Rasch-Kühlen (BfR) & 2-Stunden-Regel (WHO)",
    "Gekochte Speisen laut WHO höchstens 2 Stunden bei Raumtemperatur stehen lassen (WHO-Gefahrenzone 5–60 °C) und laut BfR (Gefahrenzone 10–60 °C) in flachen Schalen binnen weniger Stunden auf unter +7 °C abkühlen (Kühlschrank max. +7 °C, besser < +5 °C; Reste binnen 2 bis 3 Tagen verbrauchen).",
  ],
  [
    "Acrylamid („Vergolden statt verkohlen“)",
    "Prozesskontaminant beim trockenen Erhitzen stärkereicher Lebensmittel (Kartoffeln, Toast, Gebäck). Laut BfR beginnt die Bildung ab ca. 120 °C und steigt ab 170–180 °C sprunghaft an: möglichst ≤ 180 °C, nur goldgelb bräunen und stark gebräunte Stellen entfernen.",
  ],
  [
    "Erste 1 000 Tage & Beikost-Zeitfenster",
    "Zeitraum von der Empfängnis bis zum 2. Geburtstag. Für reif geborene Säuglinge empfiehlt das Netzwerk Gesund ins Leben die Beikosteinführung frühestens mit Beginn des 5. (17 Wochen) und spätestens mit Beginn des 7. Lebensmonats (26 Wochen) anhand der Reifezeichen — bei gleichzeitigem Weiterstillen.",
  ],
  [
    "Säuglingsbotulismus (Honig < 1 Jahr)",
    "Seltene, aber lebensbedrohliche Vergiftung durch Sporen von Clostridium botulinum im noch unreifen Säuglingsdarm. Laut BfR darf normaler Honig im gesamten 1. Lebensjahr nicht gegeben werden — weder im Brei noch im Tee noch auf Schnuller oder Brustwarze.",
  ],
  [
    "Aspirationsschutz (Kleinkinder)",
    "Schutz vor dem Einatmen fester Speisen in die Luftröhre (höchstes Risiko unter 4 Jahren): Nüsse/Mandeln nie im Ganzen oder in Stücken (nur fein gemahlen eingerührt oder glattes Mus dünn aufgestrichen/eingerührt), hartes rohes Wurzelgemüse wie Karotten fein gerieben oder weich gegart (Gesund ins Leben / BIÖG), glatte runde Früchte wie Trauben oder Kirschtomaten bei Babys meiden (BIÖG) und für Kleinkinder längs vierteln (NHS).",
  ],
  [
    "Quetschbeutel-Risiken",
    "Obstpürees aus Quetschbeuteln liefern Fruchtzucker plus Fruchtsäuren, verleiten laut Netzwerk Gesund ins Leben (2023) wie Saugflaschen zum Dauernuckeln mit erhöhtem Karies- und Erosionsrisiko und umgehen das den zahnschützenden Speichelfluss anregende Kauen.",
  ],
  [
    "Verantwortungsteilung nach Satter (sDOR)",
    "Klare Rollenaufteilung am Familientisch (Satter 1986/1990; Netzwerk Gesund ins Leben): Eltern bestimmen Was, Wann und Wo gegessen wird; das gesunde Kind bestimmt selbst, Ob und Wie viel es vom Angebot isst.",
  ],
  [
    "Neophobie & Mere Exposure",
    "Entwicklungsnormale Vorsicht gegenüber neuen Lebensmitteln (Höhepunkt zwischen 2 und 6 Jahren). Wiederholtes, druckfreies Anbieten und Probieren in purer Form (oft 8–10 oder mehr Probierversuche; moderate Evidenz laut Gesund ins Leben & Nekitsing 2018) baut Akzeptanz auf, während Druck in der Situation Abwehr fördert.",
  ],
];
