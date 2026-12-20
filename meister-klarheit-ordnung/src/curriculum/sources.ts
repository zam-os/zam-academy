import type { SourceRef, Stage } from "../model/types";

export const EDITORIAL_DATE = "2026-12-20";

export const STAGES: readonly Stage[] = [
  {
    lb: 1,
    topicCode: "etappe-1",
    title: "Klarheit als System: Visuelle Ruhe, Fluss und Reibung",
    shortTitle: "Klarheit als System",
    subtitle: "Stufe 1 · 4 Lektionen · Fluss- & Ausfalltag-Labor",
    icon: "compass",
  },
  {
    lb: 3,
    topicCode: "etappe-3",
    title: "Textil- & Waschmeisterschaft: Fasern, ISO 3758, Waschchemie und Trocknen",
    shortTitle: "Textil- & Waschmeisterschaft",
    subtitle: "Stufe 1 · 4 Lektionen · Etikett- & Dosier-Prüfstand",
    icon: "shirt",
  },
];

export const SOURCES: readonly SourceRef[] = [
  {
    id: "mcmains-kastner-2011",
    label:
      "McMains & Kastner (2011): Interactions of Top-Down and Bottom-Up Mechanisms in Human Visual Cortex (J. Neurosci., PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3072218/",
  },
  {
    id: "hagger-2016",
    label:
      "Hagger et al. (2016): A Multilab Preregistered Replication of the Ego-Depletion Effect (Perspect. Psychol. Sci., KOPS)",
    url: "https://kops.uni-konstanz.de/handle/123456789/38961",
  },
  {
    id: "gollwitzer-sheeran-2006",
    label:
      "Gollwitzer & Sheeran (2006): Implementation Intentions and Goal Achievement – Meta-Analysis (Adv. Exp. Soc. Psychol., KOPS)",
    url: "https://kops.uni-konstanz.de/handle/123456789/10973",
  },
  {
    id: "sheeran-2025",
    label:
      "Sheeran, Listrom & Gollwitzer (2025): Meta-Analysis of Implementation Intentions in 642 Tests (Eur. Rev. Soc. Psychol., KOPS)",
    url: "https://kops.uni-konstanz.de/handle/123456789/69905",
  },
  {
    id: "gardner-lally-2012",
    label:
      "Gardner, Lally & Wardle (2012): Making health habitual: the psychology of ‘habit-formation’ and general practice (BJGP, PMC; Überblick inkl. Lally et al. 2010)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3505409/",
  },
  {
    id: "uba-reinigung",
    label:
      "Umweltbundesamt (UBA): Weniger ist mehr – umweltfreundlich reinigen (inkl. kindersicherer Aufbewahrung)",
    url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/reinigung-im-haushalt",
  },
  {
    id: "apa-hoarding",
    label: "American Psychiatric Association (APA): What is Hoarding Disorder?",
    url: "https://www.psychiatry.org/patients-families/hoarding-disorder/what-is-hoarding-disorder",
  },
  {
    id: "callewaert-2014",
    label:
      "Callewaert et al. (2014): Microbial Odor Profile of Polyester and Cotton Clothes after a Fitness Session (Appl. Environ. Microbiol., PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4249026/",
  },
  {
    id: "laitala-2018",
    label:
      "Laitala, Klepp & Henry (2018): Does Use Matter? Comparison of Environmental Impacts of Clothing Based on Fiber Type (Sustainability, Open Access)",
    url: "https://www.mdpi.com/2071-1050/10/7/2524",
  },
  {
    id: "din-iso3758",
    label:
      "DIN EN ISO 3758:2024-04: Textilien – Pflegekennzeichnungs-Code mit Symbolen (DIN Media)",
    url: "https://doi.org/10.31030/3516077",
  },
  {
    id: "ginetex-de",
    label:
      "GINETEX Germany: Pflegesymbole (Waschen, Bleichen, Trocknen, Bügeln 120 / 160 / 210 °C)",
    url: "https://ginetex.de/pflegekennzeichnung/pflegesymbole/",
  },
  {
    id: "uba-waschen",
    label:
      "Umweltbundesamt (UBA): Klimabewusstes Wäschewaschen entlastet die Umwelt und spart Kosten",
    url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/waesche-waschen-waschmittel",
  },
  {
    id: "warentest-fein",
    label:
      "Stiftung Warentest (26.06.2024): Wäsche waschen – Was, wie, womit (Feinwaschmittel-Test)",
    url: "https://www.test.de/Feinwaschmittel-im-Test-4494903-4494880/",
  },
  {
    id: "forum-waschen",
    label: "Forum Waschen: Empfehlungen zum nachhaltigen Waschen und Reinigen",
    url: "https://www.forum-waschen.de/",
  },
  {
    id: "bzga-hygiene",
    label: "BZgA / BIÖG (infektionsschutz.de): Haushaltshygiene & Wäschehygiene",
    url: "https://www.infektionsschutz.de/hygienetipps/haushaltshygiene/",
  },
  {
    id: "napper-thompson-2016",
    label:
      "Napper & Thompson (2016): Release of synthetic microplastic plastic fibres from domestic washing machines (PEARL, University of Plymouth)",
    url: "https://pearl.plymouth.ac.uk/bms-research/1144",
  },
];

export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Visuelle Reizkonkurrenz",
    "Mehrere gleichzeitig sichtbare Gegenstände konkurrieren im visuellen Kortex um Aufmerksamkeit (McMains & Kastner, 2011) und erhöhen die kognitive Grundlast.",
  ],
  [
    "Cognitive Offloading",
    "Auslagerung von Erinnerungs- und Steuerungsaufgaben aus dem Arbeitsgedächtnis in feste Orte und sichtbare Ablagen (Risko & Gilbert, 2016).",
  ],
  [
    "Little’s Law (L = λ · W)",
    "Zusammenhang zwischen mittlerem Bestand L, Ankunftsrate λ und mittlerer Verweildauer W (bei periodischem Reset alle T Tage gilt W = T / 2 und damit L = λ · T / 2).",
  ],
  [
    "WIP-Limit",
    "Physische oder visuelle Mengenbegrenzung (z. B. ein Korb oder eine Schublade), die unkontrolliertes Anwachsen von Stapeln stoppt.",
  ],
  [
    "Wenn-Dann-Plan (Implementation Intention)",
    "Verknüpfung eines konkreten Auslösers mit einer genau definierten Handlung („Wenn X eintritt, dann tue ich Y“; Meta-Analysen: d = 0,27–0,66).",
  ],
  [
    "3-Minuten-Niedrigenergie-Modus",
    "Geplante Minimalversion des Tagesresets für Tage mit wenig Zeit oder Energie (Müll, Geschirr, Kleidung für morgen), damit die Routine nicht abbricht.",
  ],
  [
    "Sunk-Cost-Falle",
    "Fehlschluss, ungenutzte Gegenstände nur deshalb zu behalten, weil sie früher Geld gekostet haben — obwohl das Geld bereits ausgegeben ist.",
  ],
  [
    "Proteinfaser (Wolle & Seide)",
    "Tierische Faser aus Keratin bzw. Fibroin; reagiert empfindlich auf Wärme, Alkali, starke Trommelmechanik und eiweißspaltende Proteasen.",
  ],
  [
    "Obergrenzen-Prinzip (DIN EN ISO 3758:2024-04)",
    "Pflegeangaben nennen immer die schärfste schadlos zulässige Behandlung; eine mildere Pflege (z. B. 30 °C statt 40 °C) ist stets sicher. Aktuelle Bügelgrenzen: 120 / 160 / 210 °C.",
  ],
  [
    "Vollwaschpulver vs. Colorwaschmittel",
    "Vollwaschpulver enthält Sauerstoffbleiche und optische Aufheller (für Weißes & 60-°C-Hygienewäsche); Colorwaschmittel verzichtet darauf zum Farbschutz.",
  ],
];
