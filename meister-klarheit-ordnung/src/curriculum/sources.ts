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
    id: "destatis-zve",
    label: "Statistisches Bundesamt (Destatis, 2025): Zeitverwendungserhebung (ZVE) 2022 (rev. 6. Juni 2025)",
    url: "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Zeitverwendung/Tabellen/erwerbsarbeit-unbezahlte-arbeit-geschlecht-zve.html",
  },
  {
    id: "uba-reinigung",
    label: "Umweltbundesamt (UBA): Weniger ist mehr – umweltfreundlich reinigen (inkl. kindersicherer Lagerung)",
    url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/reinigung-im-haushalt",
  },
  {
    id: "uba-waschen",
    label: "Umweltbundesamt (UBA): Klimabewusstes Wäschewaschen entlastet die Umwelt und spart Kosten",
    url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/waesche-waschen-waschmittel",
  },
  {
    id: "bzga-hygiene",
    label: "BZgA / BIÖG (infektionsschutz.de): Haushaltshygiene & Wäschehygiene",
    url: "https://www.infektionsschutz.de/hygienetipps/haushaltshygiene/",
  },
  {
    id: "ginetex-de",
    label: "GINETEX Germany: Pflegesymbole nach DIN EN ISO 3758:2024-04",
    url: "https://ginetex.de/pflegekennzeichnung/pflegesymbole/",
  },
  {
    id: "warentest-fein",
    label: "Stiftung Warentest: Wäsche waschen – Was, wie, womit (Feinwaschmittel-Test)",
    url: "https://www.test.de/Feinwaschmittel-im-Test-4494903-4494880/",
  },
  {
    id: "forum-waschen",
    label: "Forum Waschen: Empfehlungen zum nachhaltigen Waschen und Reinigen",
    url: "https://www.forum-waschen.de/",
  },
  {
    id: "apa-hoarding",
    label: "American Psychiatric Association (APA): What is Hoarding Disorder?",
    url: "https://www.psychiatry.org/patients-families/hoarding-disorder/what-is-hoarding-disorder",
  },
];

export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Visuelle Reizkonkurrenz",
    "Mehrere gleichzeitig sichtbare Gegenstände konkurrieren im visuellen Kortex um Aufmerksamkeit (McMains & Kastner) und erhöhen die kognitive Grundlast.",
  ],
  [
    "Cognitive Offloading",
    "Auslagerung von Erinnerungs- und Steuerungsaufgaben aus dem Arbeitsgedächtnis in feste Orte und sichtbare Ablagen (Risko & Gilbert).",
  ],
  [
    "Little’s Law (L = λ · W)",
    "Zusammenhang zwischen mittlerem Bestand L, Ankunftsrate λ und mittlerer Verweildauer W (bei periodischem Reset alle T Tage gilt W = T / 2).",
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
    "Obergrenzen-Prinzip (DIN EN ISO 3758)",
    "Pflegeangaben nennen immer die schärfste schadlos zulässige Behandlung; eine mildere Pflege (z. B. 30 °C statt 40 °C) ist stets sicher.",
  ],
  [
    "Vollwaschpulver vs. Colorwaschmittel",
    "Vollwaschpulver enthält Sauerstoffbleiche und optische Aufheller (für Weißes & 60-°C-Hygienewäsche); Colorwaschmittel verzichtet darauf zum Farbschutz.",
  ],
];
