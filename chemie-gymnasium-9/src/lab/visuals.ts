import type { LabKind, LabValues } from "../model/types";
import { EXPERIMENTS } from "./definitions";
import { drawStage1to3 } from "./draw-stages-1-3";
import { drawStage4to5 } from "./draw-stages-4-5";
import { Plot, circle, clamp, open, rect, text, type HandleSpec, type LabView } from "./svg";

const MO_PLOT = new Plot(40, 220, -480, 220, { x: 56, y: 24, w: 432, h: 252 });
const DENS_PLOT = new Plot(-10, 25, 0.9, 1.01, { x: 56, y: 24, w: 230, h: 248 });

function drawExperiment(kind: LabKind, v: LabValues): string {
  const experiment = EXPERIMENTS[kind];
  if (!experiment) return "";
  const current = experiment.cases[v.case];
  const correct = v.prediction - 1 === current.answer;
  const name = current.name;
  let line1 = name;
  let line2 = "";
  if (name.length > 44) {
    const cut = name.lastIndexOf(" ", 44);
    const idx = cut > 20 ? cut : 44;
    line1 = name.slice(0, idx).trim();
    line2 = name.slice(idx).trim();
    if (line2.length > 46) line2 = `${line2.slice(0, 44)}…`;
  }
  const n = experiment.options.length;
  const gap = Math.min(78, 430 / n);
  const x0 = 260 - ((n - 1) * gap) / 2;
  let chips = "";
  experiment.options.forEach((_, i) => {
    const x = x0 + i * gap;
    const chosen = v.prediction - 1 === i;
    const right = v.observed === 1 && current.answer === i;
    const cls = right ? "lab-fill-ok-strong" : chosen ? "lab-fill-b-strong" : "lab-chip";
    chips += circle(x, 214, 20, cls) + text(x, 220, String(i + 1), "lab-atom-label", "middle");
  });
  return (
    rect(30, 34, 460, 134, "lab-box", 'rx="18"') +
    text(56, 68, `Fall ${v.case + 1}`, "lab-text-muted", "start") +
    text(56, 98, line1, "lab-text", "start") +
    (line2 ? text(56, 120, line2, "lab-text", "start") : "") +
    text(
      56,
      line2 ? 148 : 134,
      v.observed
        ? correct
          ? "Vermutung bestätigt"
          : "Vermutung überprüfen"
        : "1. Vermutung wählen · 2. Modellversuch starten",
      v.observed ? (correct ? "lab-text-ok" : "lab-text-bad") : "lab-text-small",
      "start",
    ) +
    text(260, 188, "Antwortmöglichkeiten (Nummer wie in der Auswahl)", "lab-text-small", "middle") +
    chips +
    text(
      260,
      326,
      v.observed ? "Lies die Auswertung unter der Zeichnung." : "Grün markiert nach dem Versuch die richtige Antwort.",
      "lab-text-small",
      "middle",
    )
  );
}

const HANDLES: Partial<Record<LabKind, Record<string, HandleSpec>>> = {
  "fehlerquellen": {
    bias: { y: "bias", drag: (p) => ({ bias: (148 - p.y) / 26 }) },
    trials: { x: "trials", drag: (p) => ({ trials: 1 + (p.x - 82) / 48 }) },
  },
  "energiestufen": {
    step: { x: "step", drag: (p) => ({ step: 1 + (p.x - 60) / 46 }) },
  },
  "linienspektrum": {
    wl: { x: "wl", drag: (p) => ({ wl: 390 + ((p.x - 212) / (478 - 212)) * (780 - 390) }) },
  },
  "isotope-modellvergleich": {
    pct1: { x: "pct1", drag: (p) => ({ pct1: ((p.x - 90) / 340) * 100 }) },
  },
  "edelgasregel-ionenladung": {
    electrons: { x: "electrons", drag: (p) => ({ electrons: 8 + ((p.x - 120) / 220) * 12 }) },
  },
  "elektrolyse": {
    voltage: { x: "voltage", drag: (p) => ({ voltage: ((p.x - 206) / 108) * 5.0 }) },
  },
  "salzbildung-energie": {
    step: { x: "step", drag: (p) => ({ step: (p.x - 88) / 82 }) },
  },
  "akku-zyklus": {
    soc: { x: "soc", drag: (p) => ({ soc: ((p.x - 138) / 244) * 100 }) },
  },
  "orbital-valenzstrich": {
    valence: { x: "valence", drag: (p) => ({ valence: 1 + ((p.x - 72) / 376) * 7 }) },
  },
  "mo-wasserstoff": {
    dist: { x: "dist", drag: (p) => ({ dist: MO_PLOT.invX(p.x) }) },
  },
  "epa-geometrie": {
    bonding: { x: "bonding", drag: (p) => ({ bonding: 2 + (p.x - 110) / 140 }) },
  },
  "wechselwirkungen-modell": {
    dist: { x: "dist", drag: (p) => ({ dist: 140 + ((p.x - 300) / 0.6) * 2 }) },
  },
  "eigenschaften-vergleich": {
    temp: { y: "temp", drag: (p) => ({ temp: ((250 - p.y) / 180) * 160 - 20 }) },
  },
  "erdoel-fraktionen": {
    temp: { y: "temp", drag: (p) => ({ temp: 20 + ((p.y - 48) / 232) * 340 }) },
  },
  "wasser-loeslichkeit": {
    temp: { x: "temp", drag: (p) => ({ temp: DENS_PLOT.invX(p.x) }) },
  },
  "loesungskalorimeter": {
    mass: { x: "mass", drag: (p) => ({ mass: 2 + ((p.x - 296) / 160) * 18 }) },
  },
};

void clamp;

export function labView(kind: LabKind): LabView {
  return {
    handles: HANDLES[kind],
    render(values, readouts) {
      const body = EXPERIMENTS[kind]
        ? drawExperiment(kind, values)
        : (drawStage1to3(kind, values, readouts) ?? drawStage4to5(kind, values, readouts) ?? "");
      return `${open(kind)}${body}</svg>`;
    },
  };
}
