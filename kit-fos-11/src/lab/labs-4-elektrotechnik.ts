import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { arrow, clamp, circle, handle, infoBox, line, open, polygon, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 4: Gleichstromkreise rechnen (Reihen- und
 * Parallelschaltung), Schaltungen mit den Kirchhoff'schen Gesetzen
 * untersuchen, Bauteile dimensionieren und ein elektrotechnisches System
 * mit seinen Entwicklungsstufen erkunden.
 */

/** Splits a sentence into lines that fit the drawing. */
function wrap(content: string, max = 46): string[] {
  const out: string[] = [];
  let current = "";
  for (const word of content.split(" ")) {
    if (current && `${current} ${word}`.length > max) {
      out.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) out.push(current);
  return out;
}

/** A soft panel with wrapped lines of text. */
function textPanel(
  x: number,
  y: number,
  w: number,
  lines: string[],
  cls = "lab-text-small",
): string {
  return (
    rect(x, y, w, lines.length * 18 + 16, "lab-panel", 'rx="8"') +
    lines.map((line, i) => text(x + 12, y + 24 + i * 18, line, cls)).join("")
  );
}

/** A conductor between two points. */
function wire(x1: number, y1: number, x2: number, y2: number): string {
  return line(x1, y1, x2, y2, "lab-ink");
}

/** The source in the circuit: a long plus plate and a short minus plate. */
function batterie(x: number, y: number): string {
  return (
    line(x, y - 17, x, y + 17, "lab-ink") +
    line(x + 11, y - 8, x + 11, y + 8, "lab-ink") +
    text(x, y - 24, "+", "lab-text-small", "middle") +
    text(x + 11, y - 24, "−", "lab-text-small", "middle")
  );
}

/** A resistor as a rectangle, with its name above and its value below. */
function widerstand(
  x: number,
  y: number,
  w: number,
  cls: string,
  name: string,
  wert: string,
): string {
  return (
    rect(x, y - 9, w, 18, cls, 'rx="2"') +
    text(x + w / 2, y - 15, name, "lab-text-small", "middle") +
    text(x + w / 2, y + 26, wert, "lab-text-small", "middle")
  );
}

/** A diode (LED) as a triangle with the bar in front of it. */
function diode(x: number, y: number): string {
  return (
    polygon(
      [
        { x, y: y - 13 },
        { x, y: y + 13 },
        { x: x + 18, y },
      ],
      "lab-fill-c",
    ) +
    line(x + 18, y - 14, x + 18, y + 14, "lab-ink") +
    arrow(x + 4, y - 22, x + 16, y - 30, "lab-thin", 1.4)
  );
}

// ─── 1 · Reihen- und Parallelschaltung ───────────────────────────────────

/** Values of the two-resistor circuit, in series or in parallel. */
export function reihenParallelWerte(v: LabValues): {
  reihe: boolean;
  rges: number;
  strom: number;
  u1: number;
  u2: number;
} {
  const reihe = v.schaltung === 1;
  const rges = reihe ? v.r1 + v.r2 : (v.r1 * v.r2) / (v.r1 + v.r2);
  const strom = rges > 0 ? v.spannung / rges : 0;
  const u1 = reihe ? strom * v.r1 : v.spannung;
  const u2 = reihe ? strom * v.r2 : v.spannung;
  return { reihe, rges, strom, u1, u2 };
}

export function reihenParallelLab(): LabDefinition {
  return {
    kind: "elektro-reihen-parallel",
    title: "Reihen- und Parallelschaltung im Vergleich",
    intro:
      "Schalte zwei Widerstände in Reihe oder parallel, stelle die Betriebsspannung ein und vergleiche Strom und Spannung. Den Widerstand R1 stellst du mit dem Griff in der Zeichnung ein.",
    params: [
      {
        key: "schaltung",
        type: "choice",
        label: "Schaltung",
        options: [
          { value: 1, label: "Reihenschaltung" },
          { value: 2, label: "Parallelschaltung" },
        ],
        value: 1,
      },
      {
        key: "spannung",
        type: "range",
        label: "Betriebsspannung",
        unit: "V",
        min: 2,
        max: 24,
        step: 1,
        value: 12,
      },
      {
        key: "r1",
        type: "range",
        label: "Widerstand R1",
        unit: "Ω",
        min: 10,
        max: 500,
        step: 10,
        value: 100,
      },
      {
        key: "r2",
        type: "range",
        label: "Widerstand R2",
        unit: "Ω",
        min: 10,
        max: 500,
        step: 10,
        value: 220,
      },
    ],
    readouts: [
      {
        key: "rges",
        label: "Gesamtwiderstand",
        unit: "Ω",
        digits: 1,
        compute: (v) => reihenParallelWerte(v).rges,
      },
      {
        key: "strom",
        label: "Gesamtstrom",
        unit: "mA",
        digits: 1,
        emphasis: true,
        compute: (v) => reihenParallelWerte(v).strom * 1000,
      },
      {
        key: "u1",
        label: "Spannung an R1",
        unit: "V",
        digits: 2,
        compute: (v) => reihenParallelWerte(v).u1,
      },
      {
        key: "u2",
        label: "Spannung an R2",
        unit: "V",
        digits: 2,
        compute: (v) => reihenParallelWerte(v).u2,
      },
      {
        key: "verteilung",
        label: "Verteilung",
        compute: (v) =>
          reihenParallelWerte(v).reihe
            ? "Reihenschaltung: gleicher Strom, die Spannung wird aufgeteilt."
            : "Parallelschaltung: gleiche Spannung, der Strom wird aufgeteilt.",
      },
    ],
    goals: [
      {
        id: "parallelschaltung",
        text: "Schalte auf Parallelschaltung: An beiden Widerständen liegt dann dieselbe Spannung an.",
        check: (v) => v.schaltung === 2,
      },
      {
        id: "gleiche-teilung",
        text: "Teile die Spannung in der Reihenschaltung gleichmäßig: R1 und R2 gleich groß.",
        check: (v) => {
          const w = reihenParallelWerte(v);
          return w.reihe && v.r1 === v.r2 && Math.abs(w.u1 - w.u2) < 0.01;
        },
      },
      {
        id: "vier-volt",
        text: "Lass in der Reihenschaltung genau 4 V an R1 abfallen.",
        check: (v) => {
          const w = reihenParallelWerte(v);
          return w.reihe && Math.abs(w.u1 - 4) < 0.05;
        },
      },
    ],
    witnesses: {
      parallelschaltung: { schaltung: 2 },
      "gleiche-teilung": { schaltung: 1, r1: 230, r2: 230 },
      "vier-volt": { schaltung: 1, spannung: 8, r1: 230, r2: 230 },
    },
    view: {
      render(v) {
        const w = reihenParallelWerte(v);
        let svg = open(
          "Zwei Widerstände in Reihen- oder Parallelschaltung an einer Quelle mit Strom- und Spannungsanzeige",
        );
        svg += text(
          20,
          26,
          w.reihe
            ? "Reihenschaltung: gleicher Strom, geteilte Spannung"
            : "Parallelschaltung: gleiche Spannung, geteilter Strom",
          "lab-text lab-text-strong",
        );
        if (w.reihe) {
          svg += wire(70, 80, 120, 80);
          svg += widerstand(120, 80, 44, "lab-fill-a", "R1", `${fmt(v.r1, 0)} Ω`);
          svg += wire(164, 80, 250, 80);
          svg += widerstand(250, 80, 44, "lab-fill-b", "R2", `${fmt(v.r2, 0)} Ω`);
          svg += wire(294, 80, 300, 80);
          svg += wire(300, 80, 300, 210);
          svg += wire(300, 210, 196, 210);
          svg += batterie(185, 210);
          svg += wire(174, 210, 70, 210);
          svg += wire(70, 210, 70, 80);
          svg += arrow(80, 80, 112, 80, "lab-ink", 2);
          svg += text(96, 68, "I", "lab-text-small", "middle");
        } else {
          svg += wire(70, 80, 120, 80);
          svg += widerstand(120, 80, 44, "lab-fill-a", "R1", `${fmt(v.r1, 0)} Ω`);
          svg += wire(164, 80, 300, 80);
          svg += wire(70, 150, 230, 150);
          svg += widerstand(230, 150, 44, "lab-fill-b", "R2", `${fmt(v.r2, 0)} Ω`);
          svg += wire(274, 150, 300, 150);
          svg += wire(300, 80, 300, 210);
          svg += wire(300, 210, 196, 210);
          svg += batterie(185, 210);
          svg += wire(174, 210, 70, 210);
          svg += wire(70, 210, 70, 80);
          svg += arrow(80, 80, 112, 80, "lab-ink", 2);
          svg += text(96, 68, "I1", "lab-text-small", "middle");
          svg += arrow(80, 150, 110, 150, "lab-ink", 2);
          svg += text(95, 138, "I2", "lab-text-small", "middle");
          svg += arrow(150, 210, 118, 210, "lab-ink", 2);
          svg += text(134, 202, "I", "lab-text-small", "middle");
        }
        svg += text(300, 232, `U = ${fmt(v.spannung, 0)} V`, "lab-text-small", "middle");

        svg += rect(320, 44, 180, 196, "lab-panel", 'rx="8"');
        const zeilen: Array<[string, string]> = [
          ["Rges", `${fmt(w.rges, 1)} Ω`],
          ["I gesamt", `${fmt(w.strom * 1000, 1)} mA`],
          ["U an R1", `${fmt(w.u1, 2)} V`],
          ["U an R2", `${fmt(w.u2, 2)} V`],
        ];
        zeilen.forEach(([name, wert], i) => {
          const y = 66 + i * 26;
          svg += text(332, y, name, "lab-text-small");
          svg += text(488, y, wert, "lab-text lab-text-strong", "end");
        });
        svg += text(332, 178, "Spannungsverteilung", "lab-text-small");
        svg += text(332, 198, "R1", "lab-text-small");
        svg += rect(360, 188, 86, 14, "lab-shape", 'rx="3"');
        svg += rect(360, 188, (86 * w.u1) / Math.max(v.spannung, 1), 14, "lab-bar-a", 'rx="3"');
        svg += text(488, 198, `${fmt(w.u1, 2)} V`, "lab-text-small", "end");
        svg += text(332, 222, "R2", "lab-text-small");
        svg += rect(360, 212, 86, 14, "lab-shape", 'rx="3"');
        svg += rect(360, 212, (86 * w.u2) / Math.max(v.spannung, 1), 14, "lab-bar-b", 'rx="3"');
        svg += text(488, 222, `${fmt(w.u2, 2)} V`, "lab-text-small", "end");

        const griff = 70 + ((v.r1 - 10) / 490) * 230;
        svg += line(70, 252, 300, 252, "lab-thin");
        svg += text(70, 272, "Griff: R1 einstellen", "lab-text-muted");
        svg += text(griff, 244, `${fmt(v.r1, 0)} Ω`, "lab-text-small", "middle");
        svg += handle("r1", griff, 252, "Widerstand R1");

        svg += infoBox(
          60,
          300,
          wrap(
            w.reihe
              ? "Durch alle Bauteile fließt derselbe Strom. Die Spannung teilt sich im Verhältnis der Widerstände."
              : "An allen Zweigen liegt dieselbe Spannung an. Der Strom teilt sich im Verhältnis der Kehrwerte.",
            52,
          ).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
      handles: {
        r1: {
          x: "r1",
          drag: (p) => ({ r1: clamp(10 + ((p.x - 70) / 230) * 490, 10, 500) }),
        },
      },
    },
  };
}

// ─── 2 · Knoten- und Maschenregel ────────────────────────────────────────

/** The branching circuit: one line feeds two parallel branches. */
export function knotenWerte(v: LabValues): {
  r23: number;
  i1: number;
  i2: number;
  i3: number;
  u1: number;
  um: number;
} {
  const r23 = (v.r2 * v.r3) / (v.r2 + v.r3);
  const i1 = v.u / (v.r1 + r23);
  const um = i1 * r23;
  return { r23, i1, i2: um / v.r2, i3: um / v.r3, u1: i1 * v.r1, um };
}

export function knotenLab(): LabDefinition {
  return {
    kind: "elektro-knoten",
    title: "Knotenregel und Maschenregel an einer verzweigten Schaltung",
    intro:
      "Eine Quelle speist über R1 zwei parallele Zweige. An jedem Knoten muss die Summe der zufließenden Ströme gleich der Summe der abfließenden Ströme sein.",
    params: [
      {
        key: "u",
        type: "range",
        label: "Quellenspannung",
        unit: "V",
        min: 2,
        max: 22,
        step: 1,
        value: 12,
      },
      {
        key: "r1",
        type: "range",
        label: "Einspeiswiderstand R1",
        unit: "Ω",
        min: 20,
        max: 420,
        step: 20,
        value: 100,
      },
      {
        key: "r2",
        type: "range",
        label: "Zweigwiderstand R2",
        unit: "Ω",
        min: 20,
        max: 420,
        step: 20,
        value: 220,
      },
      {
        key: "r3",
        type: "range",
        label: "Zweigwiderstand R3",
        unit: "Ω",
        min: 20,
        max: 420,
        step: 20,
        value: 300,
      },
    ],
    readouts: [
      {
        key: "i1",
        label: "Strom in R1",
        unit: "mA",
        digits: 1,
        compute: (v) => knotenWerte(v).i1 * 1000,
      },
      {
        key: "i2",
        label: "Strom in R2",
        unit: "mA",
        digits: 1,
        compute: (v) => knotenWerte(v).i2 * 1000,
      },
      {
        key: "i3",
        label: "Strom in R3",
        unit: "mA",
        digits: 1,
        compute: (v) => knotenWerte(v).i3 * 1000,
      },
      {
        key: "um",
        label: "Spannung am Knoten",
        unit: "V",
        digits: 2,
        compute: (v) => knotenWerte(v).um,
      },
      {
        key: "knotenregel",
        label: "Knotenregel",
        emphasis: true,
        compute: (v) => {
          const w = knotenWerte(v);
          return `I1 = I2 + I3: ${fmt(w.i1 * 1000, 1)} mA = ${fmt(w.i2 * 1000, 1)} mA + ${fmt(
            w.i3 * 1000,
            1,
          )} mA`;
        },
      },
      {
        key: "maschenregel",
        label: "Maschenregel",
        compute: (v) => {
          const w = knotenWerte(v);
          return `U = U1 + U2: ${fmt(v.u, 1)} V = ${fmt(w.u1, 2)} V + ${fmt(w.um, 2)} V`;
        },
      },
    ],
    goals: [
      {
        id: "gleiche-zweigstroeme",
        text: "Stelle beide Zweige auf denselben Widerstand: Dann fließt durch R2 und R3 derselbe Strom.",
        check: (v) => v.r2 === v.r3,
      },
      {
        id: "doppelter-strom",
        text: "Sorge dafür, dass durch R3 der doppelte Strom fließt wie durch R2.",
        check: (v) => v.r3 * 2 === v.r2,
      },
      {
        id: "spannung-am-einspeis",
        text: "Richte die Schaltung so aus, dass an R1 mehr Spannung abfällt als an den beiden Zweigen zusammen.",
        check: (v) => {
          const w = knotenWerte(v);
          return w.u1 > w.um;
        },
      },
    ],
    witnesses: {
      "gleiche-zweigstroeme": { r2: 100, r3: 100 },
      "doppelter-strom": { r2: 120, r3: 60 },
      "spannung-am-einspeis": { r1: 400, r2: 40, r3: 40 },
    },
    view: {
      render(v) {
        const w = knotenWerte(v);
        let svg = open(
          "Schaltung mit einer Quelle, dem Einspeiswiderstand R1 und zwei parallelen Zweigen R2 und R3",
        );
        svg += text(20, 26, "Eine Quelle, ein Einspeiswiderstand, zwei Zweige", "lab-text lab-text-strong");

        svg += wire(60, 80, 110, 80);
        svg += widerstand(110, 80, 44, "lab-fill-a", "R1", `${fmt(v.r1, 0)} Ω`);
        svg += wire(154, 80, 250, 80);
        svg += circle(250, 80, 4, "lab-dot-small");
        svg += wire(250, 80, 300, 80);
        svg += circle(300, 80, 4, "lab-dot-small");
        svg += wire(300, 80, 330, 80);
        svg += widerstand(330, 80, 44, "lab-fill-b", "R2", `${fmt(v.r2, 0)} Ω`);
        svg += wire(374, 80, 400, 80);
        svg += wire(300, 80, 300, 150);
        svg += wire(300, 150, 330, 150);
        svg += widerstand(330, 150, 44, "lab-fill-c", "R3", `${fmt(v.r3, 0)} Ω`);
        svg += wire(374, 150, 400, 150);
        svg += wire(400, 80, 400, 215);
        svg += wire(400, 215, 196, 215);
        svg += batterie(185, 215);
        svg += wire(174, 215, 60, 215);
        svg += wire(60, 215, 60, 80);

        svg += arrow(66, 80, 100, 80, "lab-ink", 2);
        svg += text(83, 68, "I1", "lab-text-small", "middle");
        svg += arrow(304, 80, 326, 80, "lab-ink", 2);
        svg += text(315, 68, "I2", "lab-text-small", "middle");
        svg += arrow(300, 90, 300, 140, "lab-ink", 2);
        svg += text(293, 118, "I3", "lab-text-small", "end");
        svg += text(132, 124, `${fmt(w.u1, 2)} V`, "lab-text-muted", "middle");
        svg += text(120, 236, `U = ${fmt(v.u, 1)} V`, "lab-text-small");

        svg += textPanel(20, 250, 480, [
          `Knotenregel: I1 = I2 + I3 → ${fmt(w.i1 * 1000, 1)} mA = ${fmt(w.i2 * 1000, 1)} mA + ${fmt(
            w.i3 * 1000,
            1,
          )} mA`,
          `Maschenregel: U = U1 + U2 → ${fmt(v.u, 1)} V = ${fmt(w.u1, 2)} V + ${fmt(w.um, 2)} V`,
          `Spannung am Knoten: ${fmt(w.um, 2)} V an beiden Zweigen`,
        ]);
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 3 · Vorwiderstand dimensionieren ────────────────────────────────────

/** The LED circuit: a source, an LED and the resistor under test. */
export function dimensionierungWerte(v: LabValues): {
  uv: number;
  soll: number;
  ist: number;
  pR: number;
  pLed: number;
  zustand: string;
  last: number;
} {
  const uv = Math.max(0, v.quelle - v.led);
  const soll = uv > 0 ? (uv / (v.strom / 1000)) : 0;
  const ist = v.widerstand > 0 ? (uv / v.widerstand) * 1000 : 0;
  const pR = (uv * uv) / Math.max(v.widerstand, 1);
  const pLed = (v.led * ist) / 1000;
  const last = v.belastbar > 0 ? pR / v.belastbar : 0;
  const zustand =
    Math.abs(ist - v.strom) <= 0.5
      ? "Die LED leuchtet mit dem gewünschten Strom."
      : ist > v.strom
        ? "Die LED ist zu hell, der Widerstand ist zu klein."
        : "Die LED ist zu dunkel, der Widerstand ist zu groß.";
  return { uv, soll, ist, pR, pLed, zustand, last };
}

export function dimensionierungLab(): LabDefinition {
  return {
    kind: "elektro-dimensionierung",
    title: "Vorwiderstand dimensionieren",
    intro:
      "Eine LED darf nur mit einem kleinen Strom betrieben werden. Bestimme den nötigen Vorwiderstand, prüfe die Leistung im Widerstand und beachte seine Belastbarkeit.",
    params: [
      {
        key: "quelle",
        type: "range",
        label: "Betriebsspannung",
        unit: "V",
        min: 6,
        max: 16,
        step: 0.5,
        value: 12,
      },
      {
        key: "led",
        type: "range",
        label: "Spannung an der LED",
        unit: "V",
        min: 1.6,
        max: 3.6,
        step: 0.1,
        value: 2,
      },
      {
        key: "strom",
        type: "range",
        label: "gewünschter Strom",
        unit: "mA",
        min: 2,
        max: 22,
        step: 1,
        value: 10,
      },
      {
        key: "widerstand",
        type: "range",
        label: "eingestellter Widerstand",
        unit: "Ω",
        min: 100,
        max: 1100,
        step: 50,
        value: 200,
      },
      {
        key: "belastbar",
        type: "range",
        label: "Belastbarkeit des Widerstands",
        unit: "W",
        min: 0.1,
        max: 2.1,
        step: 0.1,
        value: 0.2,
      },
    ],
    readouts: [
      {
        key: "uv",
        label: "Spannung am Vorwiderstand",
        unit: "V",
        digits: 2,
        compute: (v) => dimensionierungWerte(v).uv,
      },
      {
        key: "soll",
        label: "nötiger Widerstand",
        unit: "Ω",
        digits: 1,
        emphasis: true,
        compute: (v) => dimensionierungWerte(v).soll,
      },
      {
        key: "ist",
        label: "Strom mit eingestelltem Widerstand",
        unit: "mA",
        digits: 1,
        compute: (v) => dimensionierungWerte(v).ist,
      },
      {
        key: "pr",
        label: "Leistung am Widerstand",
        unit: "mW",
        digits: 0,
        compute: (v) => dimensionierungWerte(v).pR * 1000,
      },
      {
        key: "pled",
        label: "Leistung an der LED",
        unit: "mW",
        digits: 0,
        compute: (v) => dimensionierungWerte(v).pLed * 1000,
      },
      {
        key: "zustand",
        label: "Zustand",
        compute: (v) => dimensionierungWerte(v).zustand,
      },
    ],
    goals: [
      {
        id: "vorwiderstand",
        text: "Berechne den Vorwiderstand für 9 V Quelle, 2 V an der LED und 10 mA: Es sind 700 Ω.",
        check: (v) => Math.abs(dimensionierungWerte(v).soll - 700) < 1,
      },
      {
        id: "eingestellt",
        text: "Stelle den Vorwiderstand auf 1 000 Ω: dann fließt der gewünschte Strom von 10 mA.",
        check: (v) => {
          const w = dimensionierungWerte(v);
          return v.widerstand === 1000 && Math.abs(w.ist - 10) < 0.05;
        },
      },
      {
        id: "belastbarkeit",
        text: "Sorge dafür, dass der Widerstand nicht überlastet wird: Die Leistung bleibt unter der Belastbarkeit.",
        check: (v) => dimensionierungWerte(v).pR <= v.belastbar + 1e-9,
      },
    ],
    witnesses: {
      vorwiderstand: { quelle: 9 },
      eingestellt: { widerstand: 1000 },
      belastbarkeit: { belastbar: 1 },
    },
    view: {
      render(v) {
        const w = dimensionierungWerte(v);
        let svg = open(
          "LED an einer Quelle mit Vorwiderstand, dazu die Leistung im Widerstand und seine Belastbarkeit",
        );
        svg += text(20, 26, "LED mit Vorwiderstand an einer Quelle", "lab-text lab-text-strong");

        svg += wire(60, 80, 110, 80);
        svg += widerstand(110, 80, 44, "lab-fill-a", "R-V", `${fmt(v.widerstand, 0)} Ω`);
        svg += wire(154, 80, 210, 80);
        svg += diode(210, 80);
        svg += text(219, 58, "LED", "lab-text-small", "middle");
        svg += text(219, 112, `${fmt(v.led, 1)} V`, "lab-text-muted", "middle");
        svg += wire(228, 80, 330, 80);
        svg += wire(330, 80, 330, 200);
        svg += wire(330, 200, 196, 200);
        svg += batterie(185, 200);
        svg += wire(174, 200, 60, 200);
        svg += wire(60, 200, 60, 80);
        svg += arrow(66, 80, 100, 80, "lab-ink", 2);
        svg += text(83, 68, "I", "lab-text-small", "middle");
        svg += text(300, 222, `U = ${fmt(v.quelle, 1)} V`, "lab-text-small", "middle");

        svg += rect(338, 44, 170, 190, "lab-panel", 'rx="8"');
        svg += text(350, 66, "P Widerstand", "lab-text-small");
        svg += text(496, 66, `${fmt(w.pR * 1000, 0)} mW`, "lab-text lab-text-strong", "end");
        svg += text(350, 88, "P LED", "lab-text-small");
        svg += text(496, 88, `${fmt(w.pLed * 1000, 0)} mW`, "lab-text lab-text-strong", "end");
        svg += text(350, 110, "Belastbarkeit", "lab-text-small");
        svg += text(496, 110, `${fmt(v.belastbar, 2)} W`, "lab-text lab-text-strong", "end");
        svg += text(350, 132, "Auslastung", "lab-text-small");
        svg += text(496, 132, `${fmt(w.last * 100, 0)} %`, "lab-text lab-text-strong", "end");
        svg += rect(350, 142, 146, 14, "lab-shape", 'rx="3"');
        svg += rect(
          350,
          142,
          146 * Math.min(1, w.last),
          14,
          w.last > 1 ? "lab-bar-bad" : "lab-bar-ok",
          'rx="3"',
        );
        svg += text(
          350,
          182,
          w.last > 1 ? "Widerstand zu heiß" : "Leistung passt",
          w.last > 1 ? "lab-text-small lab-text-bad" : "lab-text-small lab-text-ok",
        );
        svg += text(350, 204, `Strom: ${fmt(w.ist, 1)} mA`, "lab-text-small");
        svg += text(350, 222, `gewünscht: ${fmt(v.strom, 0)} mA`, "lab-text-small");

        const griff = 60 + ((v.widerstand - 100) / 1000) * 250;
        svg += line(60, 248, 330, 248, "lab-thin");
        svg += text(60, 268, "Griff: Vorwiderstand einstellen", "lab-text-muted");
        svg += text(griff, 240, `${fmt(v.widerstand, 0)} Ω`, "lab-text-small", "middle");
        svg += handle("widerstand", griff, 248, "Vorwiderstand");

        svg += infoBox(
          60,
          300,
          wrap(w.zustand, 52).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
      handles: {
        widerstand: {
          x: "widerstand",
          drag: (p) => ({ widerstand: clamp(100 + ((p.x - 60) / 270) * 1000, 100, 1100) }),
        },
      },
    },
  };
}

// ─── 4 · Elektrotechnisches System ───────────────────────────────────────

interface SystemDaten {
  name: string;
  art: string;
  einsatz: string;
  stufen: string[];
  bauteile: Record<string, string>;
  funktionen: Record<string, string>;
  komponenten: string;
}

const STUFEN = [
  { name: "Handbetrieb", kurz: "Handbetrieb", merkmal: "Der Mensch führt jeden Schritt selbst aus." },
  {
    name: "Elektrischer Handbetrieb",
    kurz: "Elektrisch",
    merkmal: "Das Gerät arbeitet elektrisch, gesteuert wird von Hand.",
  },
  {
    name: "Automatisierung",
    kurz: "Automation",
    merkmal: "Ein festes Programm steuert den Ablauf ohne Eingriff.",
  },
  {
    name: "Regelung",
    kurz: "Regelung",
    merkmal: "Das System misst den Zustand und hält ihn selbst auf dem Sollwert.",
  },
  {
    name: "Vernetzung",
    kurz: "Vernetzung",
    merkmal: "Geräte tauschen Daten aus und arbeiten im Verbund.",
  },
];

const BAUGRUPPEN = [
  { value: 1, key: "energie", label: "Energieversorgung", kurz: "Energie" },
  { value: 2, key: "steuerung", label: "Steuereinheit", kurz: "Steuerung" },
  { value: 3, key: "sensor", label: "Sensor (Eingabe)", kurz: "Sensor" },
  { value: 4, key: "aktor", label: "Aktor (Ausgabe)", kurz: "Aktor" },
];

const SYSTEME: SystemDaten[] = [
  {
    name: "Computer",
    art: "datenverarbeitendes System",
    einsatz: "Schule, Büro und Homeoffice",
    stufen: [
      "Die Rechnung macht der Mensch auf dem Papier.",
      "Der Rechner rechnet elektrisch, die Eingabe macht der Mensch.",
      "Ein Programm verarbeitet die Daten automatisch.",
      "Der Rechner hält die Lüfterdrehzahl und die Temperatur konstant.",
      "Rechner im Netzwerk tauschen Daten aus und arbeiten zusammen.",
    ],
    bauteile: {
      energie: "Netzteil mit Transformator und Gleichrichter",
      steuerung: "Prozessor (CPU) auf der Hauptplatine",
      sensor: "Tastatur, Maus oder Touchscreen",
      aktor: "Monitor, Lautsprecher und Drucker",
    },
    funktionen: {
      energie: "wandelt die Netzspannung in die benötigte Gleichspannung um",
      steuerung: "rechnet die Befehle der Software ab und steuert den Ablauf",
      sensor: "nimmt die Eingaben des Menschen auf",
      aktor: "gibt die Ergebnisse als Bild, Text und Ton aus",
    },
    komponenten: "Netzteil, Hauptplatine mit CPU und Arbeitsspeicher, Festplatte, Eingabegerät, Monitor",
  },
  {
    name: "Waschmaschine",
    art: "Haushaltsgerät",
    einsatz: "Haushalt und Waschsalon",
    stufen: [
      "Die Wäsche wird von Hand gewaschen.",
      "Trommel und Heizung arbeiten elektrisch, das Programm wählt der Mensch.",
      "Ein festes Programm wählt Waschgang, Temperatur und Schleuderdrehzahl.",
      "Wasserstand und Temperatur werden gemessen und automatisch nachgeführt.",
      "Die Maschine meldet an eine App, wenn ein Wartungsintervall fällig ist.",
    ],
    bauteile: {
      energie: "Netzanschluss mit Netzzuleitung und Netzteil",
      steuerung: "Mikrocontroller mit Bedienfeld",
      sensor: "Temperaturfühler, Druck- und Füllstandssensor",
      aktor: "Motor, Heizelement und Pumpe",
    },
    funktionen: {
      energie: "stellt die Betriebsspannung bereit und schützt die Elektronik",
      steuerung: "steuert Waschgang, Heizung und Schleudern nach dem Programm",
      sensor: "misst Wassertemperatur, Füllstand und Unwucht",
      aktor: "bewegt die Trommel, heizt das Wasser und pumpt",
    },
    komponenten:
      "Netzteil, Mikrocontroller, Temperaturfühler, Motor, Heizelement, Pumpe, Trommel",
  },
  {
    name: "Heizungsregelung",
    art: "Haustechnik",
    einsatz: "Wohnung, Haus und Heizungsraum",
    stufen: [
      "Der Ofen wird von Hand beheizt.",
      "Die Heizung arbeitet elektrisch, der Mensch regelt von Hand.",
      "Ein Programm schaltet die Heizung nach einer Zeitschiene.",
      "Der Regler hält die Raumtemperatur konstant.",
      "Die Anlage meldet Verbrauchsdaten an die Energiemanagement-App.",
    ],
    bauteile: {
      energie: "Heizkessel mit Brenner und Pumpe",
      steuerung: "Regelungseinheit der Heizungssteuerung",
      sensor: "Temperaturfühler am Heizkörper",
      aktor: "Heizventil mit Stellantrieb",
    },
    funktionen: {
      energie: "erzeugt Wärme und führt sie dem Heizkreislauf zu",
      steuerung: "vergleicht Ist- und Sollwert und gibt die Stellbefehle vor",
      sensor: "misst die Raumtemperatur und die Vorlauftemperatur",
      aktor: "öffnet und schließt das Heizventil",
    },
    komponenten: "Heizkessel, Pumpe, Regelungseinheit, Temperaturfühler, Heizventil",
  },
];

export function elektroSystemLab(): LabDefinition {
  return {
    kind: "elektro-system",
    title: "Entwicklungsstufen eines elektrotechnischen Systems",
    intro:
      "Wähle ein elektrotechnisches System, ordne es einer Entwicklungsstufe zu und untersuche, welche Baugruppe welche Aufgabe übernimmt.",
    params: [
      {
        key: "system",
        type: "choice",
        label: "System",
        options: SYSTEME.map((system, index) => ({
          value: index + 1,
          label: `${system.name} (${system.art})`,
        })),
        value: 1,
      },
      {
        key: "stufe",
        type: "range",
        label: "Entwicklungsstufe",
        unit: "",
        min: 1,
        max: 5,
        step: 1,
        value: 1,
      },
      {
        key: "baugruppe",
        type: "choice",
        label: "Baugruppe",
        options: BAUGRUPPEN.map((gruppe) => ({ value: gruppe.value, label: gruppe.label })),
        value: 1,
      },
    ],
    readouts: [
      {
        key: "system",
        label: "System",
        compute: (v) => {
          const system = SYSTEME[v.system - 1];
          return `${system.name} · ${system.art} · ${system.einsatz}`;
        },
      },
      {
        key: "stufe",
        label: "Entwicklungsstufe",
        emphasis: true,
        compute: (v) => {
          const stufe = STUFEN[v.stufe - 1];
          return `Stufe ${v.stufe} · ${stufe.name} — ${stufe.merkmal}`;
        },
      },
      {
        key: "beispiel",
        label: "Beispiel aus dem Alltag",
        compute: (v) => SYSTEME[v.system - 1].stufen[v.stufe - 1],
      },
      {
        key: "baugruppe",
        label: "Baugruppe",
        compute: (v) => {
          const gruppe = BAUGRUPPEN[v.baugruppe - 1];
          return SYSTEME[v.system - 1].bauteile[gruppe.key];
        },
      },
      {
        key: "funktion",
        label: "Funktion der Baugruppe",
        compute: (v) => {
          const gruppe = BAUGRUPPEN[v.baugruppe - 1];
          return SYSTEME[v.system - 1].funktionen[gruppe.key];
        },
      },
      {
        key: "komponenten",
        label: "Komponenten des Systems",
        compute: (v) => SYSTEME[v.system - 1].komponenten,
      },
    ],
    goals: [
      {
        id: "heizung-regelung",
        text: "Ordne die Heizungsregelung der Stufe 4 zu: Sie misst die Raumtemperatur und hält sie konstant.",
        check: (v) => v.system === 3 && v.stufe === 4,
      },
      {
        id: "waschmaschine-sensor",
        text: "Finde bei der Waschmaschine die Baugruppe, die die Wassertemperatur misst.",
        check: (v) => v.system === 2 && v.baugruppe === 3,
      },
      {
        id: "computer-automation",
        text: "Ordne den Computer der Stufe 3 zu: Ein Programm verarbeitet die Daten automatisch.",
        check: (v) => v.system === 1 && v.stufe === 3,
      },
    ],
    witnesses: {
      "heizung-regelung": { system: 3, stufe: 4 },
      "waschmaschine-sensor": { system: 2, baugruppe: 3 },
      "computer-automation": { system: 1, stufe: 3 },
    },
    view: {
      render(v) {
        const system = SYSTEME[v.system - 1];
        const stufe = STUFEN[v.stufe - 1];
        const gruppe = BAUGRUPPEN[v.baugruppe - 1];
        let svg = open(
          "Entwicklungsstufen eines elektrotechnischen Systems mit der Kette aus Energieversorgung, Steuerung, Sensor und Aktor",
        );
        svg += text(20, 26, `${system.name} · ${system.art}`, "lab-text lab-text-strong");
        svg += text(20, 46, `Stufe ${v.stufe} von 5: ${stufe.name}`, "lab-text-small");

        STUFEN.forEach((entry, index) => {
          const x = 30 + index * 94;
          const aktiv = index + 1 === v.stufe;
          svg += rect(x, 62, 84, 128, aktiv ? "lab-fill-a" : "lab-shape", 'rx="6"');
          svg += text(x + 42, 96, String(index + 1), aktiv ? "lab-text-big" : "lab-text", "middle");
          svg += text(x + 42, 172, entry.kurz, "lab-text-small", "middle");
        });

        svg += text(30, 212, wrap(system.stufen[v.stufe - 1], 60)[0], "lab-text-small");
        const zweite = wrap(system.stufen[v.stufe - 1], 60)[1];
        if (zweite) svg += text(30, 230, zweite, "lab-text-small");

        BAUGRUPPEN.forEach((entry, index) => {
          const x = 30 + index * 120;
          const aktiv = entry.value === v.baugruppe;
          svg += rect(x, 254, 100, 40, aktiv ? "lab-fill-b" : "lab-shape", 'rx="6"');
          svg += text(x + 50, 279, entry.kurz, aktiv ? "lab-text-small lab-text-strong" : "lab-text-small", "middle");
          if (index < BAUGRUPPEN.length - 1) svg += arrow(x + 102, 274, x + 116, 274, "lab-ink", 1.6);
        });
        svg += text(
          30,
          314,
          `${gruppe.label}: ${system.bauteile[gruppe.key]}`,
          "lab-text-small",
        );
        svg += text(30, 331, system.funktionen[gruppe.key], "lab-text-muted");
        return `${svg}</svg>`;
      },
    },
  };
}
