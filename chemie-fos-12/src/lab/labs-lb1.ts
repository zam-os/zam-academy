/**
 * Labore des Lernbereichs 1 (Chemie 12): ein Modellversuch zu den
 * Gefahrstoffen und vier einstellbare Modelle zu Messreihe, Darstellung,
 * Molekülmodellen und Bewertungsmatrix.
 */

import {
  LB1_MATRIX,
  LB1_MOLECULES,
  LB1_MODELS,
  LB1_SERIES,
  lb1MatrixScore,
  lb1SolveTime,
  type Lab1Molecule,
} from "../chemistry/model-lb1";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { choice, goal, near, range, read, state } from "./kit";
import { Plot, circle, line, num, open, path, polygon, polyline, rect, text, textLines, wrapToWidth } from "./svg";
import { experimentLabs, type Experiment } from "./experiment";

/** Modellversuche: Der Lernende wählt eine Vermutung und prüft sie. */
export const EXPERIMENTS: Record<string, Experiment> = {
  "gefahrstoffe-fos": {
    title: "Gefahrstoffkennzeichnung lesen und die passende Maßnahme wählen",
    options: [
      "Zündquellen fernhalten, Reste in den Sammelbehälter für organische Lösemittel",
      "Schutzbrille und Handschuhe, Haut- und Augenkontakt vermeiden",
      "Nie in den Ausguss: Sammelbehälter für schwermetallhaltige Abfälle",
      "Rest nach Anweisung neutralisieren, Sammelbehälter für saure Lösungen",
    ],
    cases: [
      {
        name: "Ethanol für die Reaktion mit Ethansäure (GHS02 Flamme)",
        observation:
          "GHS02 warnt vor entzündbaren Flüssigkeiten und Dämpfen. Brenner und andere Zündquellen bleiben fern, das Gefäß bleibt geschlossen; Reste kommen in den Sammelbehälter für organische Lösemittel.",
        answer: 0,
      },
      {
        name: "Natronlauge mit w = 10 % (GHS05 Ätzwirkung)",
        observation:
          "GHS05 warnt vor schweren Verätzungen von Haut und Augen. Schutzbrille und Handschuhe sind Pflicht; die Lauge wirkt zusätzlich auf unedle Metalle, deshalb kein Kontakt mit Metallgeräten.",
        answer: 1,
      },
      {
        name: "Kupfer(II)-sulfat-Lösung (GHS07, GHS09)",
        observation:
          "Kupfer-Ionen sind sehr giftig für Wasserorganismen (GHS09). Lösung und Spülwasser kommen in den Sammelbehälter für schwermetallhaltige Abfälle, niemals in den Ausguss.",
        answer: 2,
      },
      {
        name: "Ethansäure mit w = 30 % (GHS05)",
        observation:
          "Bei 30 % ist Ethansäure ätzend (H314), deshalb steht GHS05 auf dem Etikett. Du arbeitest mit Schutzbrille und Handschuhen, neutralisierst den Rest nach Anweisung und gibst ihn in den Sammelbehälter für saure Lösungen.",
        answer: 3,
      },
    ],
  },
};

// ─── Löseversuch: eine Variable verändern (Lektion 2) ────────────────────

const messreiheLab: LabDefinition = {
  kind: "messreihe",
  title: "Löseversuch: nur eine Variable verändern",
  intro:
    "Zucker soll sich in Wasser lösen. Verändere nur eine Größe: die Temperatur, die Zuckermasse oder das Rühren. Starte den Versuch und vergleiche die Lösezeit mit der Referenz. Die Lösezeit berechnet ein Modell: Sie ist ein Modellwert, keine Messung.",
  params: [
    range("temp", "Temperatur ϑ", 20, 80, 20, 10, "°C"),
    range("mass", "Zuckermasse m", 10, 50, 20, 10, "g"),
    choice("mix", "Rühren", ["ohne Rühren", "mit Rühren"]),
    state("observed"),
  ],
  actions: [{ id: "measure", label: "Versuch starten", apply: (v) => ({ ...v, observed: 1 }) }],
  readouts: [
    read("time", "Lösezeit t (Modell)", (v) => lb1SolveTime(v.temp, v.mass, v.mix === 1), "s", 1),
    read("measured", "Modellwert", (v) =>
      v.observed === 1
        ? `Modellwert: ${fmt(lb1SolveTime(v.temp, v.mass, v.mix === 1), 1)} s`
        : "noch nicht gestartet",
    ),
    read("compare", "Vergleich zur Referenz", (v) =>
      `Referenz: 60 s bei 20 °C, 20 g, ohne Rühren. Dein Modellwert: ${fmt(lb1SolveTime(v.temp, v.mass, v.mix === 1), 1)} s.`,
    ),
  ],
  goals: [
    goal(
      "g-reference",
      "Starte den Versuch bei 20 °C und 20 g Zucker ohne Rühren: die Lösezeit beträgt 60 s.",
      (v, r) => v.temp === 20 && v.mass === 20 && v.mix === 0 && v.observed === 1 && near(num(r, "time"), 60, 0.05),
    ),
    goal(
      "g-stirred",
      "Starte den Versuch bei gleicher Temperatur und Masse mit Rühren: die Lösezeit sinkt auf 20 s.",
      (v, r) => v.temp === 20 && v.mass === 20 && v.mix === 1 && v.observed === 1 && near(num(r, "time"), 20, 0.05),
    ),
    goal(
      "g-warmer",
      "Halte Masse und Rühren konstant und erhöhe die Temperatur auf 40 °C: die Lösezeit sinkt auf 20 s.",
      (v, r) => v.temp === 40 && v.mass === 20 && v.mix === 0 && v.observed === 1 && near(num(r, "time"), 20, 0.05),
    ),
  ],
  view: {
    render: (v) => {
      const time = lb1SolveTime(v.temp, v.mass, v.mix === 1);
      const grains = Math.round(v.mass / 10);
      const spots: Array<[number, number]> = [
        [80, 222], [110, 240], [140, 222], [95, 268], [125, 268], [155, 268],
        [80, 292], [110, 292], [140, 292], [172, 250], [95, 200], [160, 200],
      ];
      let out = open(`Löseversuch mit ${fmt(v.mass, 0)} g Zucker bei ${fmt(v.temp, 0)} °C`);
      out += path("M60 118 L60 280 Q60 305 85 305 L175 305 Q200 305 200 280 L200 118", "lab-glass");
      out += rect(62, 196, 136, 104, "lab-sol-clear");
      spots.slice(0, grains * 2).forEach(([x, y]) => {
        out += circle(x, y, 5, "lab-fill-a-strong");
      });
      out += rect(225, 108, 14, 192, "lab-glass");
      const column = ((v.temp - 10) / 80) * 182;
      out += rect(227, 108 + 192 - column, 10, column, "lab-thermo");
      out += text(232, 318, `${fmt(v.temp, 0)} °C`, "lab-text-small", "middle");
      if (v.mix === 1) out += line(130, 66, 130, 236, "lab-guide") + circle(130, 64, 6, "lab-fill-b-strong");
      out += text(130, 330, v.mix === 1 ? "mit Rühren" : "ohne Rühren", "lab-text-small", "middle");
      out += rect(268, 250, 204, 26, "lab-box", 'rx="6"');
      out += rect(270, 252, 200 * Math.min(1, time / 120), 22, "lab-bar-a", 'rx="5"');
      out += text(268, 238, v.observed === 1 ? `Modellwert: ${fmt(time, 1)} s` : "noch nicht gestartet", "lab-text");
      out += text(268, 294, "Lösezeit t (Modell)", "lab-text-small");
      // Die Referenz ist breiter als die Balkenspalte (204): sie bricht um und
      // bleibt dabei in x 268…472, klar unter der Beschriftung und über dem Rand.
      out += textLines(
        268,
        316,
        "Referenz: 60 s bei 20 °C, 20 g, ohne Rühren",
        204,
        "lab-text-small",
        "start",
        16,
      );
      return out + "</svg>";
    },
  },
};

// ─── Dieselben Werte als Tabelle und Diagramm (Lektion 3) ─────────────

const darstellungLab: LabDefinition = {
  kind: "darstellung",
  title: "Dieselben Werte: Tabelle und Diagramm",
  intro:
    "Beide Darstellungen zeigen dieselben Werte, aber jede beantwortet eine andere Frage. Wähle eine Messreihe, entscheide, wie viele Messpunkte du zeigst, und bewerte die Aussagekraft. Die Reihe zur Lösezeit besteht aus Modellwerten, sie zeigt keine Messdaten.",
  params: [
    range("points", "Gezeigte Messpunkte", 2, 5, 3, 1),
    choice("series", "Messreihe", LB1_SERIES.map((series) => series.name)),
    choice("finding", "Deine Bewertung", [
      "Noch nicht bewertet",
      "Ein Trend ist erkennbar",
      "Aus wenigen Punkten ist kein Trend erkennbar",
      "Die Aussage gilt nur für die untersuchten Bedingungen",
    ]),
  ],
  readouts: [
    read("shown", "Gezeigte Werte", (v) => `${fmt(v.points, 0)} von 5 Messpunkten`),
    read("trend", "Trend", (v) =>
      v.points >= 4
        ? LB1_SERIES[v.series].trend
        : "nein: mit zwei oder drei Werten ist kein Trend sicher ablesbar",
    ),
    read("reach", "Reichweite der Aussage", (v) => LB1_SERIES[v.series].reach),
  ],
  goals: [
    goal(
      "g-trend",
      "Erkenne den Trend der vollständigen Messreihe mit fünf Punkten.",
      (v) => v.series === 0 && v.points === 5 && v.finding === 1,
    ),
    goal(
      "g-two",
      "Begründe, warum zwei Messpunkte keinen Trend zeigen.",
      (v) => v.points === 2 && v.finding === 2,
    ),
    goal(
      "g-boiling",
      "Erkenne den Trend der Siedetemperaturen bei fünf Alkan-1-olen.",
      (v) => v.series === 1 && v.points === 5 && v.finding === 1,
    ),
  ],
  view: {
    render: (v) => {
      const series = LB1_SERIES[v.series];
      const plot = new Plot(series.xMin, series.xMax, series.yMin, series.yMax, {
        x: 28,
        y: 48,
        w: 250,
        h: 196,
      });
      const xs = series.x.slice(0, v.points);
      const ys = series.y.slice(0, v.points);
      let out = open(`Messreihe: ${series.name}`);
      out += plot.grid(series.xStep, 1, series.xLabel, series.yLabel, series.yStep, 1);
      out += polyline(
        xs.map((x, index) => ({ x: plot.X(x), y: plot.Y(ys[index]) })),
        "lab-curve",
      );
      xs.forEach((x, index) => {
        out += circle(plot.X(x), plot.Y(ys[index]), 6, "lab-point-a");
      });
      out += rect(300, 48, 202, 196, "lab-box", 'rx="8"');
      // Beide Größen sind breiter als ihre Spalte ("Siedetemperatur" allein
      // misst über 90): sie stehen gestapelt im Kopf der Tabelle.
      out += textLines(312, 64, `x: ${series.xLabel}`, 178, "lab-text-small");
      out += textLines(312, 81, `y: ${series.yLabel}`, 178, "lab-text-small");
      out += line(308, 92, 494, 92, "lab-guide");
      xs.forEach((x, index) => {
        const y = 114 + index * 26;
        out += text(312, y, String(x), "lab-text");
        out += text(410, y, fmt(ys[index], 1), "lab-text");
        out += circle(484, y - 4, 5, "lab-point-a");
      });
      out += text(312, 236, `gezeigt: ${fmt(v.points, 0)} von 5 Punkten`, "lab-text-small");
      // Die Schlusszeilen liegen mindestens 20 Einheiten unter den
      // Achsenbeschriftungen (y = 258). Mit 360 Einheiten Breite bleiben sie
      // in der Zeichnung; die lange Reichweite bricht dabei um.
      let schlussY = 280;
      for (const inhalt of [
        "Diagramm und Tabelle zeigen dieselben Werte",
        series.trend,
        series.reach,
      ]) {
        const zeilen = wrapToWidth(inhalt, 360, "lab-text-small");
        out += zeilen
          .map((zeile, i) => text(260, schlussY + i * 16, zeile, "lab-text-small", "middle"))
          .join("");
        schlussY += zeilen.length * 16;
      }
      return out + "</svg>";
    },
  },
};

// ─── Modelle organischer Moleküle (Lektion 5) ────────────────────────────

const MODEL_LEGENDE = [
  "Kugel-Stab: Atome als Kugeln, Bindungen als Stäbe",
  "Kalotten: überlappende Kugeln zeigen die Molekülform",
  "Keilstrich: Keil zum Betrachter, gestrichelt vom Betrachter weg",
  "Skelettformel: Ecken und Enden ohne Beschriftung sind C-Atome",
];

function atomClass(el: string): string {
  if (el === "C") return "lab-atom-c";
  if (el === "O") return "lab-atom-o";
  return "lab-atom-h";
}

function offsetLine(a: { x: number; y: number }, b: { x: number; y: number }): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * 5;
  const ny = (dx / len) * 5;
  return line(a.x + nx, a.y + ny, b.x + nx, b.y + ny, "lab-bond");
}

function hNeighbours(molecule: Lab1Molecule, carbon: number): number[] {
  return molecule.bonds
    .filter((bond) => bond.a === carbon && molecule.atoms[bond.b].el === "H")
    .map((bond) => bond.b);
}

function moleculeDrawing(molecule: Lab1Molecule, model: number): string {
  let out = "";
  if (model === 1) {
    molecule.atoms.forEach((atom) => {
      const r = atom.el === "C" ? 20 : atom.el === "O" ? 17 : 11;
      out += circle(atom.x, atom.y, r, atomClass(atom.el));
    });
    return out;
  }
  const carbon = molecule.atoms.findIndex(
    (atom, index) => atom.el === "C" && hNeighbours(molecule, index).length >= 2,
  );
  const neighbours = carbon >= 0 ? hNeighbours(molecule, carbon) : [];
  const wedge = neighbours[0];
  const dashed = neighbours[1];
  molecule.bonds.forEach((bond) => {
    const a = molecule.atoms[bond.a];
    const b = molecule.atoms[bond.b];
    if (model === 2 && bond.a === carbon && (bond.b === wedge || bond.b === dashed)) return;
    out += line(a.x, a.y, b.x, b.y, "lab-bond");
    if (bond.order === 2) out += offsetLine(a, b);
  });
  if (model === 3) {
    molecule.atoms.forEach((atom, index) => {
      if (atom.el !== "O") return;
      const withH = molecule.bonds.some(
        (bond) =>
          (bond.a === index && molecule.atoms[bond.b].el === "H") ||
          (bond.b === index && molecule.atoms[bond.a].el === "H"),
      );
      out += text(atom.x, atom.y + 6, withH ? "OH" : "O", "lab-text-big", "middle");
    });
    return out;
  }
  if (model === 0) {
    molecule.atoms.forEach((atom) => {
      out += circle(atom.x, atom.y, atom.el === "H" ? 8 : 11, atomClass(atom.el));
      out += text(atom.x, atom.y + 4, atom.el, "lab-atom-label", "middle");
    });
    return out;
  }
  // Keilstrichformel: ein H-Atom als Keil, eines gestrichelt; die C-Atome
  // werden danach beschriftet, damit die Keile die Symbole nicht überdecken.
  if (carbon >= 0 && wedge !== undefined) {
    const c = molecule.atoms[carbon];
    const h = molecule.atoms[wedge];
    const angle = Math.atan2(h.y - c.y, h.x - c.x);
    const spread = 0.24;
    out += polygon(
      [
        { x: c.x, y: c.y },
        { x: h.x + 13 * Math.cos(angle + spread), y: h.y + 13 * Math.sin(angle + spread) },
        { x: h.x + 13 * Math.cos(angle - spread), y: h.y + 13 * Math.sin(angle - spread) },
      ],
      "lab-axis-fill",
    );
  }
  if (carbon >= 0 && dashed !== undefined) {
    const c = molecule.atoms[carbon];
    const h = molecule.atoms[dashed];
    out += line(c.x, c.y, h.x, h.y, "lab-dashed");
  }
  molecule.atoms.forEach((atom) => {
    if (atom.el === "C") out += text(atom.x, atom.y + 5, "C", "lab-text-big", "middle");
  });
  return out;
}

const molekuelmodellLab: LabDefinition = {
  kind: "molekuelmodell",
  title: "Modelle organischer Moleküle und ihre Grenzen",
  intro:
    "Wähle ein Molekül und ein Modell. Vergleiche, was das Modell zeigt und was es verdeckt, und begründe daraus Reaktivität und Stoffeigenschaften.",
  params: [
    choice("molecule", "Molekül", LB1_MOLECULES.map((molecule) => molecule.name)),
    choice("model", "Modell", LB1_MODELS.map((model) => model.name), 1),
  ],
  readouts: [
    read("formula", "Summenformel", (v) => LB1_MOLECULES[v.molecule].formula),
    read("bonds", "Bindungen", (v) => LB1_MOLECULES[v.molecule].bondsText),
    read("shows", "Das Modell zeigt", (v) => LB1_MODELS[v.model].shows),
    read("hides", "Das Modell verdeckt", (v) => LB1_MODELS[v.model].hides),
    read("note", "Was das Modell erklärt", (v) => LB1_MOLECULES[v.molecule].note),
  ],
  goals: [
    goal(
      "g-ball-stick",
      "Baue Ethanol als Kugel-Stab-Modell: alle Atome und Bindungen sind einzeln sichtbar.",
      (v) => v.molecule === 0 && v.model === 0,
    ),
    goal(
      "g-skeleton",
      "Erkenne in der Skelettformel von Ethansäure das Gerüst aus zwei C-Atomen.",
      (v) => v.molecule === 1 && v.model === 3,
    ),
    goal(
      "g-double",
      "Zeige im Keilstrichmodell von Propanon die Doppelbindung zwischen C und O.",
      (v) => v.molecule === 2 && v.model === 2,
    ),
  ],
  view: {
    render: (v) => {
      const molecule = LB1_MOLECULES[v.molecule];
      let out = open(`${molecule.name} im ${LB1_MODELS[v.model].name}`);
      out += text(260, 34, molecule.name, "lab-text-big", "middle");
      out += text(260, 54, `Summenformel ${molecule.formula} · ${molecule.bondsText}`, "lab-text-small", "middle");
      out += moleculeDrawing(molecule, v.model);
      out += text(260, 300, MODEL_LEGENDE[v.model], "lab-text-small", "middle");
      out += text(260, 322, `verdeckt: ${LB1_MODELS[v.model].hides}`, "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Bewertungsmatrix (Lektion 9) ────────────────────────────────────────

function matrixWeights(v: LabValues): number[] {
  return [v.wEnv, v.wCost, v.wRel];
}

const bewertungsmatrixLab: LabDefinition = {
  kind: "bewertungsmatrix",
  title: "Gewichtete Bewertung: zwei Entsorgungswege",
  intro:
    "Ein Labor muss ethanolhaltige Lösungsreste entsorgen: A ist Destillation mit freigegebener Apparatur (im Schulraum nicht erlaubt), B ist die Abgabe an einen Entsorgungsbetrieb. Vergleiche die beiden Wege mit Punkten von 1 bis 5 und gewichte die Kriterien von 0 bis 4. Beobachte, wie die Entscheidung von der Gewichtung abhängt.",
  params: [
    range("wEnv", "Gewicht Umweltfreundlichkeit", 0, 4, 1, 1),
    range("wCost", "Gewicht Wirtschaftlichkeit", 0, 4, 1, 1),
    range("wRel", "Gewicht Zuverlässigkeit", 0, 4, 1, 1),
  ],
  readouts: [
    read("a", "Summe A (Destillation)", (v) => lb1MatrixScore(matrixWeights(v), LB1_MATRIX.a), "Punkte", 0),
    read("b", "Summe B (Entsorgungsbetrieb)", (v) => lb1MatrixScore(matrixWeights(v), LB1_MATRIX.b), "Punkte", 0),
    read("decision", "Entscheidung", (v) => {
      const a = lb1MatrixScore(matrixWeights(v), LB1_MATRIX.a);
      const b = lb1MatrixScore(matrixWeights(v), LB1_MATRIX.b);
      return a > b ? "A liegt vorne" : b > a ? "B liegt vorne" : "Gleichstand";
    }),
  ],
  goals: [
    goal("g-b", "Finde eine Gewichtung, bei der Option B vorne liegt.", (v) =>
      lb1MatrixScore(matrixWeights(v), LB1_MATRIX.b) > lb1MatrixScore(matrixWeights(v), LB1_MATRIX.a),
    ),
    goal("g-tie", "Finde eine Gewichtung mit Gleichstand, in der jedes Kriterium zählt.", (v) =>
      lb1MatrixScore(matrixWeights(v), LB1_MATRIX.a) === lb1MatrixScore(matrixWeights(v), LB1_MATRIX.b) &&
      v.wEnv > 0 &&
      v.wCost > 0 &&
      v.wRel > 0,
    ),
    goal("g-a", "Lass Option A mit mindestens 8 Punkten Vorsprung gewinnen.", (v) =>
      lb1MatrixScore(matrixWeights(v), LB1_MATRIX.a) - lb1MatrixScore(matrixWeights(v), LB1_MATRIX.b) >= 8,
    ),
  ],
  view: {
    render: (v) => {
      const weights = matrixWeights(v);
      let rows = "";
      LB1_MATRIX.criteria.forEach((name, index) => {
        const y = 138 + index * 48;
        rows +=
          text(36, y, name, "lab-text") +
          text(196, y, `× ${weights[index]}`, "lab-text-b") +
          rect(262, y - 20, 26 * LB1_MATRIX.a[index], 13, "lab-bar-a") +
          rect(262, y - 3, 26 * LB1_MATRIX.b[index], 13, "lab-bar-b") +
          text(378, y - 10, `A ${LB1_MATRIX.a[index]}`, "lab-text-small") +
          text(378, y + 8, `B ${LB1_MATRIX.b[index]}`, "lab-text-small");
      });
      const a = lb1MatrixScore(weights, LB1_MATRIX.a);
      const b = lb1MatrixScore(weights, LB1_MATRIX.b);
      return (
        open("Gewichtete Bewertungsmatrix") +
        text(36, 48, "Kriterium", "lab-text-muted") +
        text(196, 48, "Gewicht", "lab-text-muted") +
        text(262, 48, "Punkte: A blau, B orange", "lab-text-muted") +
        text(36, 74, LB1_MATRIX.options[0], "lab-text-small") +
        text(36, 94, LB1_MATRIX.options[1], "lab-text-small") +
        rows +
        rect(36, 276, 8 * a, 22, "lab-bar-a", 'rx="6"') +
        text(44 + 8 * a, 292, `A: ${a}`, "lab-text") +
        rect(36, 304, 8 * b, 22, "lab-bar-b", 'rx="6"') +
        text(44 + 8 * b, 320, `B: ${b}`, "lab-text") +
        "</svg>"
      );
    },
  },
};

/** Labore der Lernbereichs-Datei; die Datei wird von src/lab/definitions.ts eingebunden. */
export const LABS: Record<string, LabDefinition> = {
  ...experimentLabs(EXPERIMENTS, {
    "gefahrstoffe-fos":
      "Wähle einen Laborstoff aus dem Praktikum, ordne die passende Maßnahme zu und starte den Modellversuch.",
  }),
  messreihe: messreiheLab,
  darstellung: darstellungLab,
  molekuelmodell: molekuelmodellLab,
  "bewertungsmatrix": bewertungsmatrixLab,
};
