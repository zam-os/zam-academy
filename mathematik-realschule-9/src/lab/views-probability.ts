import { fmt } from "../exercises/format";
import { createRng } from "../exercises/rng";
import type { LabValues } from "../model/types";
import { circle, line, open, polyline, rect, text, type LabView } from "./svg";

export const DIE_EVENTS = [
  { label: "gerade Zahl", matches: (face: number) => face % 2 === 0 },
  { label: "eine Sechs", matches: (face: number) => face === 6 },
  { label: "Augenzahl größer als 2", matches: (face: number) => face > 2 },
];

export function dieOutcomes(sides: number): number[] {
  return Array.from({ length: sides }, (_, index) => index + 1);
}

export function dieEvent(v: LabValues): number[] {
  const { matches } = DIE_EVENTS[v.event];
  return dieOutcomes(v.sides).filter((face) => matches(face) !== Boolean(v.complement));
}

export function numberSet(numbers: number[]): string {
  return numbers.length ? `{${numbers.join("; ")}}` : "∅";
}

function outcomes(v: LabValues): string {
  const event = dieEvent(v);
  let svg = open("Ergebnisraum als Raster. Die ausgewählte Teilmenge ist mit Häkchen markiert.");
  svg += text(260, 45, "Ω: alle möglichen Augenzahlen", "lab-text-big", "middle");
  for (const [index, face] of dieOutcomes(v.sides).entries()) {
    const x = 68 + (index % 4) * 100;
    const y = 72 + Math.floor(index / 4) * 100;
    const selected = event.includes(face);
    svg += rect(x, y, 80, 80, selected ? "lab-fill-a" : "lab-plot-bg", 'rx="10"');
    svg += text(x + 40, y + 48, String(face), "lab-text-big", "middle");
    if (selected) svg += text(x + 63, y + 23, "✓", "lab-text-a", "middle");
  }
  svg += text(260, 307, `${v.complement ? "Gegenereignis Ē" : "Ereignis E"} = ${numberSet(event)}`, "lab-text-a", "middle");
  return svg + "</svg>";
}

function laplace(v: LabValues): string {
  const total = v.rot + v.blau;
  let svg = open(`Rote Kugeln: Nummern 1 bis ${v.rot}. Blaue Kugeln: Nummern ${v.rot + 1} bis ${total}. Jede Nummer ist gleich wahrscheinlich.`);
  svg += text(260, 42, "Eine Kugel blind ziehen", "lab-text-big", "middle");
  for (let index = 0; index < total; index += 1) {
    const x = 68 + (index % 8) * 55;
    const y = 98 + Math.floor(index / 8) * 58;
    const red = index < v.rot;
    svg += circle(x, y, 23, red ? "lab-fill-b" : "lab-fill-a");
    svg += text(x, y + 5, String(index + 1), red ? "lab-text-b" : "lab-text-a", "middle");
  }
  svg += text(260, 227, `Jede Nummer: 1/${total}`, "lab-text", "middle");
  svg += text(260, 267, `Rot: ${v.rot}/${total} · Blau: ${v.blau}/${total}`, "lab-text-big", "middle");
  svg += text(260, 304, v.rot === v.blau ? "Beide Farben sind gleich wahrscheinlich." : "Die Farben sind unterschiedlich wahrscheinlich.", "lab-text", "middle");
  return svg + "</svg>";
}

export const FREQUENCY_STEPS = [10, 100, 1_000, 10_000];

export function simulatedFrequency(v: LabValues): LabValues {
  if (!v.estimated || v.batch >= FREQUENCY_STEPS.length) return v;
  const rng = createRng(v.seed);
  const target = FREQUENCY_STEPS[v.batch];
  const previous = FREQUENCY_STEPS[v.batch - 1] ?? 0;
  let hits = v.hits;
  for (let trial = previous; trial < target; trial += 1) {
    if (rng.int(1, v.sides) === 6) hits += 1;
  }
  return { ...v, batch: v.batch + 1, hits, seed: rng.state(), [`hits${target}`]: hits };
}

function frequency(v: LabValues): string {
  const x = (index: number) => 105 + index * 110;
  const y = (share: number) => 264 - share * 195;
  let svg = open("Diagramm der relativen Häufigkeit für eine Sechs mit Schätzung und berechneter Wahrscheinlichkeit.");
  svg += text(260, 32, "Anteil der Sechsen", "lab-text-big", "middle");
  for (const share of [0, 0.25, 0.5, 0.75, 1]) {
    svg += line(87, y(share), 458, y(share), "lab-grid");
    svg += text(75, y(share) + 4, `${share * 100} %`, "lab-text-small", "end");
  }
  svg += text(64, 285, "Würfe", "lab-text-small", "end");
  svg += FREQUENCY_STEPS.map((count, index) => text(x(index), 286, fmt(count, 0), "lab-text-small", "middle")).join("");
  if (v.estimated) {
    svg += line(87, y(v.estimate / 100), 458, y(v.estimate / 100), "lab-dashed lab-side-b");
    svg += line(87, y(1 / v.sides), 458, y(1 / v.sides), "lab-side-c");
    const measured = FREQUENCY_STEPS.slice(0, v.batch).map((count, index) => ({ x: x(index), y: y(v[`hits${count}`] / count) }));
    if (measured.length > 1) svg += polyline(measured, "lab-side-a");
    svg += measured.map((point) => circle(point.x, point.y, 5, "lab-fill-a")).join("");
    svg += text(160, 320, "Schätzung", "lab-text-b", "middle");
    svg += text(275, 320, "Berechnet", "lab-text-c", "middle");
    svg += text(390, 320, "Gemessen", "lab-text-a", "middle");
  }
  return svg + "</svg>";
}

export const PROBABILITY_VIEWS: Record<"outcomes" | "laplace" | "frequency", LabView> = {
  outcomes: { render: outcomes },
  laplace: { render: laplace },
  frequency: { render: frequency },
};
