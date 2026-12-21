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
    lb: 3,
    topicCode: "etappe-3",
    title: "Einkaufen, Etiketten-Detektiv & Budget-Kompetenz",
    shortTitle: "Einkauf, Etiketten & Budget",
    subtitle: "EU-LMIV & Health Claims, Big 7 & Nutri-Score (§ 4a LMIDV), Grundpreis (§§ 4, 5 PAngV) & Abend-Defaults",
    icon: "cart",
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
];
