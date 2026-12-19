import { fmt } from "../exercises/format";

import type { LabKind, LabValues, ReadoutValues } from "../model/types";
import { FORMEL_SAMPLES } from "./definitions";
import { circle, handle, line, rect, text } from "./svg";

const caption = (content: string) => text(260, 326, content, "lab-text-small", "middle");
export function drawPractices(kind: LabKind, v: LabValues, _r: ReadoutValues): string | null {
  switch (kind) {
    case "fehlerquellen": {
      const target = 5.0;
      const mean = target + v.bias;
      const offsets = [-0.4, 0.3, -0.2, 0.4, -0.1, 0.2, -0.3, 0.1];
      let out = rect(36, 36, 448, 224, "lab-plot-bg", 'rx="10"');
      const yTarget = 148;
      // Sollwert-Linie
      out += line(56, yTarget, 464, yTarget, "lab-side-ok");
      out += text(62, yTarget - 8, "Sollwert: 5,0 °C (Blindprobe)", "lab-text-ok", "start");
      if (v.mode === 2) {
        out += rect(100, 92, 320, 108, "lab-fill-bad", 'rx="12"');
        out += text(260, 138, "Nicht messbare Fragestellung", "lab-text-bad", "middle");
        out += text(260, 162, "Keine chemischen Messdaten erfassbar", "lab-text-small", "middle");
      } else {
        const yMean = 148 - v.bias * 26;
        out += line(56, yMean, 464, yMean, Math.abs(v.bias) < 0.05 ? "lab-curve" : "lab-curve-2");
        for (let i = 0; i < v.trials; i++) {
          const px = 82 + i * 48;
          const py = yMean + offsets[i] * 26;
          out += circle(px, py, 6, "lab-point-a");
        }
        out += handle("bias", 442, yMean, "Systematische Abweichung ziehen");
        out += handle("trials", 82 + (v.trials - 1) * 48, 240, "Anzahl Messwiederholungen ziehen");
        out += text(
          260,
          62,
          `Mittelwert: ${fmt(mean, 1)} °C · Stichprobe n = ${v.trials}`,
          Math.abs(v.bias) < 0.05 ? "lab-text-ok" : "lab-text-b",
          "middle",
        );
      }
      return out + caption("Ziehe die Punkte für Abweichung und Wiederholungszahl n.");
    }

    case "formel-uebersetzer": {
      const m = FORMEL_SAMPLES[v.mol];
      const names = ["Molekülformel", "Halbstrukturformel", "Skelettformel", "Räumlich / Keilstrich"];
      const vals = [m.molecular, m.semi, m.skeletal, m.wedge];
      let out = rect(36, 36, 448, 120, "lab-box", 'rx="14"');
      out += text(260, 70, `${m.name} · ${names[v.repr]}`, "lab-text-big", "middle");
      out += text(260, 114, vals[v.repr], "lab-text-a", "middle");
      // Mini-Ansicht von Skelett / Struktur rechts bzw. unten
      out += rect(36, 174, 448, 116, "lab-chip", 'rx="12"');
      if (v.mol === 0) {
        out += line(140, 232, 185, 212, "lab-bond") + line(185, 212, 230, 232, "lab-bond");
        out += text(254, 236, "OH", "lab-text-b", "middle");
        out += circle(140, 232, 5, "lab-atom-c") + circle(185, 212, 5, "lab-atom-c");
      } else if (v.mol === 1) {
        out += line(145, 232, 195, 214, "lab-bond") + line(193, 214, 235, 232, "lab-bond") + line(198, 220, 240, 238, "lab-bond");
        out += text(254, 242, "O", "lab-text-b", "middle");
      } else if (v.mol === 2) {
        out += line(140, 232, 188, 214, "lab-bond") + line(188, 214, 232, 232, "lab-bond");
        out += line(184, 214, 184, 184, "lab-bond") + line(192, 214, 192, 184, "lab-bond");
        out += text(188, 178, "O", "lab-text-b", "middle") + text(254, 236, "OH", "lab-text-b", "middle");
      } else {
        out += line(160, 222, 220, 222, "lab-bond") + line(160, 215, 220, 215, "lab-bond") + line(160, 229, 220, 229, "lab-bond");
        out += text(144, 226, "C (−1)", "lab-text-a", "end") + text(236, 226, "O (+1)", "lab-text-b", "start");
      }
      out += text(365, 216, "Stoff- vs. Teilchenebene:", "lab-text-small", "middle");
      out += text(365, 238, m.molecular, "lab-text", "middle");
      return out + caption("Stoffebene (beobachtbar) vs. Teilchenebene (Teilchenmodell).");
    }

    default: return null;
  }
}
