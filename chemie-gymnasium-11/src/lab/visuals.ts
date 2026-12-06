import type { LabKind, LabValues } from "../model/types";
import { EXPERIMENTS } from "./definitions";
import { circle, open, rect, text, type LabView } from "./svg";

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

export function labView(kind: LabKind): LabView {
  return {
    render(values) {
      return `${open(EXPERIMENTS[kind]?.title ?? kind)}${drawExperiment(kind, values)}</svg>`;
    },
  };
}
