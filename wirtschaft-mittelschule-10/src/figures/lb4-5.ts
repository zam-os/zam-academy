import {
  arrow,
  checkLine,
  type ConceptFigure,
  factory,
  gear,
  lines,
  person,
  pill,
  shield,
  sheetDoc,
  triptych,
} from "./draw";

const P = (x0: number, y: number, text: string, cls = "v-pill", h = 30): string =>
  pill(x0 + 16, y, 192, h, text, cls, "micro");
const N = (x0: number, y: number, text: string): string => lines(x0 + 112, y, text, "micro");
const down = (x0: number, y: number): string => arrow(x0 + 112, y, x0 + 112, y + 14);

export const LB4_5_FIGURES: Record<string, ConceptFigure> = {
  "re-buergerliches-oeffentliches-recht": {
    title: "Bürgerliches und öffentliches Recht",
    question: "Woran erkennst du den Rechtsbereich?",
    alt: "Drei Felder: bürgerliches Recht mit Kauf, Miete, Familie und Erbe, öffentliches Recht mit Verwaltung, Strafrecht und Sozialrecht, die Beziehung gleichgeordnet oder hoheitlich.",
    caption: "Bürgerlich: Gleichgeordnete (BGB). Öffentlich: Staat handelt hoheitlich (Verwaltung, Strafe, Sozial).",
    parts: [
      { label: "Bürgerliches Recht", note: "Kauf, Miete, Werkvertrag, Familie und Erbe im BGB – Beziehungen zwischen Gleichgeordneten." },
      { label: "Öffentliches Recht", note: "Verwaltungsrecht (Bußgeld, Genehmigung), Strafrecht und Sozialrecht – der Staat handelt hoheitlich." },
      { label: "Die Beziehung", note: "Gleichgeordnet → bürgerliches Recht, Zivilgericht. Hoheitlich → öffentliches Recht: Bußgeld → Einspruch/Amtsgericht (OWiG), Verwaltungsbescheid → Widerspruch/Verwaltungsgericht, Strafsache → Strafgericht." },
    ],
    draw: () =>
      triptych([
        ["Bürgerlich", (x) => `${person(x + 90, 80, "v-blue")}${person(x + 134, 80, "v-teal")}${P(x, 116, "Kauf · Miete · Werk", "v-blue-fill")}${P(x, 152, "Familie · Erbe (BGB)", "v-blue-fill")}${N(x, 210, "Gleichgeordnete")}`],
        ["Öffentlich", (x) => `${shield(x + 112, 80, 0.85, "v-coral")}${P(x, 116, "Verwaltung · Strafrecht", "v-orange-fill")}${P(x, 152, "Sozialrecht · OWiG", "v-orange-fill")}${N(x, 210, "Staat hoheitlich")}`],
        ["Beziehung", (x) => `${P(x, 66, "Bußgeld: Einspruch/Amtsgericht", "v-orange-fill")}${P(x, 102, "Bescheid: Widerspruch/Verw.-Ger.", "v-orange-fill")}${P(x, 138, "Strafsache: Strafgericht", "v-orange-fill")}${N(x, 200, "gleichgeordnet → BGB,\nZivilgericht")}`],
      ]),
  },

  "re-handlungsfreiheit": {
    title: "Handlungsfreiheit und ihre drei Schranken",
    question: "Was darfst du – und wo endet deine Freiheit?",
    alt: "Drei Felder: Art. 2 Abs. 1 GG freie Entfaltung, die drei Schranken Rechte anderer, verfassungsmäßige Ordnung und Sittengesetz, Beispiele für gedecktes und begrenztes Verhalten.",
    caption: "Art. 2 Abs. 1 GG: freie Entfaltung, soweit nicht Rechte anderer, verfassungsmäßige Ordnung oder Sittengesetz entgegenstehen.",
    parts: [
      { label: "Freiheit", note: "Art. 2 Abs. 1 GG garantiert die freie Entfaltung der Persönlichkeit: Beruf, Meinung, Freizeit, Verträge." },
      { label: "Drei Schranken", note: "Rechte anderer (z. B. Nachtruhe), verfassungsmäßige Ordnung (Gesetze), Sittengesetz (kein Wucher, § 138 BGB)." },
      { label: "Beispiele", note: "Berufswahl ist gedeckt; nächtlicher Lärm, Diebstahl und Wucher sind begrenzt." },
    ],
    draw: () =>
      triptych([
        ["Freiheit", (x) => `${person(x + 112, 80, "v-green")}${P(x, 116, "Art. 2 Abs. 1 GG", "v-green-fill")}${N(x, 170, "freie Entfaltung\nder Persönlichkeit")}`],
        ["Schranken", (x) => `${P(x, 66, "Rechte anderer", "v-orange-fill")}${P(x, 102, "verfassungsmäßige Ordnung", "v-orange-fill")}${P(x, 138, "Sittengesetz", "v-orange-fill")}${N(x, 200, "drei Grenzen\nder Freiheit")}`],
        ["Beispiele", (x) => `${checkLine(x + 18, 84, "Berufswahl: gedeckt", true)}${checkLine(x + 18, 116, "Lärm nachts: begrenzt", false)}${checkLine(x + 18, 148, "Diebstahl: begrenzt", false)}${checkLine(x + 18, 180, "Wucher: begrenzt", false)}`],
      ]),
  },

  "re-gerichte-rechtsdurchsetzung": {
    title: "Rechte durchsetzen: Gerichte und Kosten",
    question: "Welchen Weg gibt der Staat vor, und was kostet er?",
    alt: "Drei Felder: Ablauf mahnen, Mahnbescheid, Klage, Urteil, Vollstreckung; Gebühren 1,0 gleich 103 €, Klage 309 €, Mahnverfahren 51,50 €; § 91 ZPO der Verlierer trägt die Kosten.",
    caption: "Streitwert 2.000 €: 1,0-Gebühr 103 €; Klage 3 · 103 = 309 €; Mahnverfahren 0,5 · 103 = 51,50 €.",
    parts: [
      { label: "Ablauf", note: "Außergerichtlich mahnen, Mahnbescheid, bei Widerspruch Klage, Urteil, Zwangsvollstreckung." },
      { label: "Gebühren", note: "1,0-Gebühr 103 € (GKG Anlage 2); Klage 3,0 = 309 €; Mahnverfahren 0,5 = 51,50 € (mind. 38 €)." },
      { label: "Kostenpflicht", note: "§ 91 ZPO: Die unterliegende Partei trägt die Kosten einschließlich der Gegenseite – das Kostenrisiko bedenken." },
    ],
    draw: () =>
      triptych([
        ["Ablauf", (x) => `${sheetDoc(x + 16, 60, 192, 120, "Zivilstreit", ["1 mahnen", "2 Mahnbescheid", "3 Widerspruch → Klage", "4 Urteil → Vollstreckung"])}${N(x, 210, "kein Faustrecht")}`],
        ["Gebühren", (x) => `${P(x, 66, "1,0-Gebühr: 103 €", "v-blue-fill")}${P(x, 102, "Klage 3,0: 309 €", "v-orange-fill")}${P(x, 138, "Mahn 0,5: 51,50 €", "v-green-fill")}${N(x, 200, "GKG Anlage 2\nKV 1210 / 1100")}`],
        ["§ 91 ZPO", (x) => `${P(x, 80, "Verlierer trägt Kosten", "v-coral-fill")}${N(x, 140, "Gericht + Anwalt\nbeider Seiten")}${N(x, 200, "Vergleich oft\ngünstiger")}`],
      ]),
  },

  "re-vertragsfreiheit": {
    title: "Vertragsfreiheit: Antrag, Annahme und Grenzen",
    question: "Wie kommt ein Vertrag zustande, und wo sind seine Grenzen?",
    alt: "Drei Felder: Antrag und Annahme mit Bindung nach § 145 BGB, Grenzen § 134 Verbot und § 138 Sittenwidrigkeit, Kaufvertrag 3 mal 12,50 gleich 37,50 minus 3,75 plus 4,90 gleich 38,65 €.",
    caption: "3 · 12,50 = 37,50 €; − 3,75 € Rabatt + 4,90 € Versand = 38,65 € Vertragssumme.",
    parts: [
      { label: "Antrag und Annahme", note: "Zwei übereinstimmende Willenserklärungen; wer einen Antrag stellt, ist gebunden (§ 145 BGB)." },
      { label: "Grenzen", note: "§ 134 BGB: gesetzliches Verbot nichtig. § 138 BGB: Sittenwidrigkeit und Wucher nichtig." },
      { label: "Kaufvertrag", note: "3 Lampen à 12,50 € = 37,50 €; 10 % Rabatt = 3,75 €; plus 4,90 € Versand = 38,65 €." },
    ],
    draw: () =>
      triptych([
        ["Vertrag", (x) => `${P(x, 66, "Antrag (Angebot)", "v-blue-fill")}${down(x, 100)}${P(x, 118, "Annahme (Bestellung)", "v-green-fill")}${N(x, 190, "§ 145 BGB:\nBindung an den Antrag")}`],
        ["Grenzen", (x) => `${P(x, 80, "§ 134: Verbot → nichtig", "v-coral-fill")}${P(x, 116, "§ 138: Wucher → nichtig", "v-coral-fill")}${N(x, 180, "zwingendes Recht\nschützt")}`],
        ["Kaufvertrag", (x) => `${P(x, 62, "3 · 12,50 = 37,50 €", "v-blue-fill")}${P(x, 98, "− 3,75 € Rabatt", "v-gold-fill")}${P(x, 134, "+ 4,90 € Versand", "v-teal-fill")}${down(x, 168)}${P(x, 186, "= 38,65 €", "v-green-fill")}`],
      ]),
  },

  "te-innovation-wirtschaft": {
    title: "Technische Innovation und Wirtschaft",
    question: "Wie wirkt technischer Fortschritt auf Betriebe und Beschäftigte?",
    alt: "Drei Felder: Produktivität steigt, Automatisierung ersetzt 20 einfache Stellen und schafft 12 Fachkraftstellen, 8 Personen müssen sich neu orientieren – Weiterbildung entscheidet.",
    caption: "40 % von 50 = 20 weg; 6 je 10 = 12 neu; 60 % von 20 = 12 weitergebildet; 8 neu orientieren.",
    parts: [
      { label: "Produktivität", note: "Neue Technik steigert die Stückzahl je Stunde, senkt Stückkosten und sichert Wettbewerbsfähigkeit." },
      { label: "Automatisierung", note: "20 einfache Stellen fallen weg, 12 neue Fachkraftstellen entstehen; 12 können intern besetzt werden." },
      { label: "Weiterbildung", note: "8 Personen müssen sich neu orientieren; Qualifikation entscheidet, wer den Wandel mitgeht." },
    ],
    draw: () =>
      triptych([
        ["Produktivität", (x) => `${gear(x + 112, 84, 18, "v-blue")}${P(x, 128, "mehr Stück je Stunde", "v-teal-fill")}${P(x, 164, "geringere Stückkosten", "v-green-fill")}${N(x, 210, "Wettbewerbsfähigkeit")}`],
        ["Automatisierung", (x) => `${factory(x + 112, 80, 0.8)}${P(x, 116, "20 einfache weg", "v-orange-fill")}${P(x, 152, "12 Fachkraft neu", "v-green-fill")}${N(x, 210, "12 intern besetzt")}`],
        ["Weiterbildung", (x) => `${P(x, 80, "8 neu orientieren", "v-gold-fill")}${N(x, 140, "Qualifikation\nentscheidet")}${N(x, 200, "lebenslanges Lernen\nmacht Wandel teilbar")}`],
      ]),
  },
};
