import {
  arrow,
  type ConceptFigure,
  lines,
  pill,
  sheetDoc,
  stall,
  triptych,
} from "./draw";

/** Full-width pill inside a panel. */
const P = (x0: number, y: number, text: string, cls = "v-pill", h = 30): string =>
  pill(x0 + 16, y, 192, h, text, cls, "micro");
/** Centered multi-line note inside a panel. */
const N = (x0: number, y: number, text: string): string => lines(x0 + 112, y, text, "micro");
const down = (x0: number, y: number): string => arrow(x0 + 112, y, x0 + 112, y + 14);

export const LB1_FIGURES: Record<string, ConceptFigure> = {
  "pr-schuelerfirma-handlung": {
    title: "Schülerfirma: fünf Phasen und Soll-Ist-Vergleich",
    question: "Wie läuft ein Projekt nach der vollständigen Handlung, und wie prüfst du den Erfolg?",
    alt: "Drei Felder: die fünf Projektphasen, geplanter Gewinn 200 € und tatsächlicher Gewinn 240 €, Abweichung plus 40 € gleich plus 20 %.",
    caption: "Plan 500 − 300 = 200 €; Ist 560 − 320 = 240 €; Abweichung 40 € = 20 % über Plan.",
    parts: [
      { label: "Fünf Phasen", note: "Initiative, Planung, Durchführung, Präsentation und Reflexion – die vollständige Handlung." },
      { label: "Gewinn Plan und Ist", note: "Geplant 500 € Einnahmen minus 300 € Ausgaben = 200 €; tatsächlich 560 − 320 = 240 €." },
      { label: "Soll-Ist-Vergleich", note: "Die Abweichung von 40 € entspricht 20 % über Plan; die Reflexion deutet sie." },
    ],
    draw: () =>
      triptych([
        ["Phasen", (x) => `${stall(x + 112, 88, 0.9)}${P(x, 128, "1 Initiative · 2 Planung", "v-blue-fill")}${P(x, 164, "3 Durchführung", "v-teal-fill")}${P(x, 200, "4 Präsentation · 5 Reflexion", "v-gold-fill")}`],
        ["Gewinn", (x) => `${P(x, 66, "Plan: 500 − 300 = 200 €", "v-blue-fill")}${down(x, 100)}${P(x, 118, "Ist: 560 − 320 = 240 €", "v-green-fill")}${N(x, 190, "Gewinn = Einnahmen\n− Ausgaben")}`],
        ["Soll-Ist", (x) => `${P(x, 66, "240 − 200 = 40 €", "v-gold-fill")}${down(x, 100)}${P(x, 118, "40 : 200 · 100 = 20 %", "v-green-fill")}${N(x, 190, "Abweichung deuten\nund verbessern")}`],
      ]),
  },

  "pr-leittext-selbstaendig": {
    title: "Leittext selbständig: eigene Fragen, Zeitplan, Kontrolle",
    question: "Was übernimmst du selbst, wenn du die Leittextmethode selbständig anwendest?",
    alt: "Drei Felder: die sechs Schritte der Leittextmethode, Zeitplan 28 Stunden plus 25 % Puffer gleich 35 Stunden und 9 Wochen, eigene Leitfragen und Kontrollkriterien.",
    caption: "8 + 16 + 4 = 28 Std.; 28 · 1,25 = 35 Std.; 35 : 4 = 8,75, also 9 Wochen bei 10 verfügbaren.",
    parts: [
      { label: "Sechs Schritte", note: "Informieren, Planen, Entscheiden, Ausführen, Kontrollieren, Bewerten – du stößt jeden Schritt selbst an." },
      { label: "Zeitplan mit Puffer", note: "28 Stunden Arbeit plus 25 % Puffer = 35 Stunden; bei 4 Projektstunden pro Woche 9 Wochen." },
      { label: "Eigene Leitfragen", note: "Du formulierst Leitfragen und Kontrollkriterien selbst und besprichst sie im Fachgespräch." },
    ],
    draw: () =>
      triptych([
        ["Schritte", (x) => `${P(x, 62, "1 Informieren · 2 Planen", "v-blue-fill")}${P(x, 98, "3 Entscheiden · 4 Ausführen", "v-teal-fill")}${P(x, 134, "5 Kontrollieren · 6 Bewerten", "v-gold-fill")}${N(x, 196, "selbständig,\nLehrkraft berät")}`],
        ["Zeitplan", (x) => `${P(x, 66, "8 + 16 + 4 = 28 Std.", "v-blue-fill")}${down(x, 100)}${P(x, 118, "+ 25 % = 35 Std.", "v-gold-fill")}${down(x, 152)}${P(x, 170, "35 : 4 = 8,75 → 9 Wochen", "v-green-fill")}${N(x, 230, "10 Wochen Zeit: passt")}`],
        ["Leitfragen", (x) => `${sheetDoc(x + 16, 60, 192, 110, "Mein Leittext", ["Was soll vorliegen?", "Was fehlt mir?", "Welches Material?", "Woran erkenne ich es?"])}${N(x, 200, "eigene Fragen,\neigene Kriterien")}`],
      ]),
  },
};
