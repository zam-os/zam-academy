import type { DiagramPart, LessonDiagram } from "../model/types";
import { arrow, circle, line, path, polygon, rect, text } from "./svg";

export type TriPartSpec = [
  badge: string,
  label: string,
  detail: string,
  kind:
    | "box"
    | "arrow-down"
    | "bars"
    | "spectrum"
    | "orbital"
    | "ring"
    | "tube"
    | "curve-up"
    | "curve-down"
    | "balance"
    | "cell"
    | "energy-step",
  captionA: string,
  captionB?: string,
];

function tileSvg(kind: TriPartSpec[3], a: string, b = ""): string {
  switch (kind) {
    case "box":
      return (
        rect(8, 12, 134, 56, "lab-box", 'rx="9"') +
        text(75, 36, a, "lab-text", "middle") +
        (b ? text(75, 56, b, "lab-text-small", "middle") : "")
      );
    case "arrow-down":
      return (
        rect(10, 4, 130, 24, "lab-fill-a", 'rx="7"') +
        text(75, 20, a, "lab-text-small", "middle") +
        arrow(75, 30, 75, 48, "lab-side-a", 2.2) +
        rect(10, 50, 130, 24, "lab-fill-ok", 'rx="7"') +
        text(75, 66, b || "Ergebnis", "lab-text-small", "middle")
      );
    case "bars":
      return (
        rect(14, 14, 122, 54, "lab-plot-bg", 'rx="6"') +
        rect(26, 38, 22, 24, "lab-bar-a") +
        rect(64, 24, 22, 38, "lab-bar-b") +
        rect(102, 46, 22, 16, "lab-bar-ok") +
        text(75, 11, a, "lab-text-small", "middle") +
        (b ? text(75, 78, b, "lab-text-small", "middle") : "")
      );
    case "spectrum":
      return (
        rect(8, 14, 134, 30, "lab-spectrum-bg", 'rx="6"') +
        line(36, 16, 36, 42, "lab-side-c") +
        line(64, 16, 64, 42, "lab-side-a") +
        line(108, 16, 108, 42, "lab-side-b") +
        text(75, 60, a, "lab-text-small", "middle") +
        (b ? text(75, 74, b, "lab-text-small", "middle") : "")
      );
    case "orbital":
      return (
        path("M42 34 C42 18, 68 18, 75 34 C82 50, 108 50, 108 34 C108 18, 82 18, 75 34 C68 50, 42 50, 42 34 Z", "lab-orbital") +
        circle(75, 34, 3, "lab-dot-small") +
        text(75, 64, a, "lab-text-small", "middle") +
        (b ? text(75, 77, b, "lab-text-small", "middle") : "")
      );
    case "ring":
      return (
        polygon(
          [
            { x: 75, y: 8 },
            { x: 96, y: 20 },
            { x: 96, y: 44 },
            { x: 75, y: 56 },
            { x: 54, y: 44 },
            { x: 54, y: 20 },
          ],
          "lab-fill-a",
        ) +
        circle(75, 32, 12, "lab-orbit") +
        text(75, 72, a, "lab-text-small", "middle")
      );
    case "tube":
      return (
        rect(58, 6, 34, 48, "lab-glass", 'rx="10"') +
        rect(60, 26, 30, 26, "lab-fill-a", 'rx="6"') +
        circle(70, 38, 3, "lab-atom-cl") +
        circle(80, 44, 3, "lab-atom-o") +
        text(75, 70, a, "lab-text-small", "middle")
      );
    case "curve-up":
      return (
        rect(12, 8, 126, 48, "lab-plot-bg", 'rx="5"') +
        path("M20 50 Q55 20 130 16", "lab-curve") +
        text(75, 70, a, "lab-text-small", "middle")
      );
    case "curve-down":
      return (
        rect(12, 8, 126, 48, "lab-plot-bg", 'rx="5"') +
        path("M20 18 Q55 46 130 50", "lab-curve-2") +
        text(75, 70, a, "lab-text-small", "middle")
      );
    case "balance":
      return (
        line(24, 30, 126, 22, "lab-ink") +
        polygon(
          [
            { x: 75, y: 27 },
            { x: 67, y: 48 },
            { x: 83, y: 48 },
          ],
          "lab-fulcrum",
        ) +
        rect(14, 34, 32, 16, "lab-fill-a", 'rx="4"') +
        rect(104, 26, 32, 16, "lab-fill-b", 'rx="4"') +
        text(75, 68, a, "lab-text-small", "middle")
      );
    case "cell":
      return (
        rect(18, 18, 34, 34, "lab-fill-b", 'rx="4"') +
        rect(98, 18, 34, 34, "lab-fill-a", 'rx="4"') +
        path("M35 18 L35 8 L115 8 L115 18", "lab-wire") +
        line(52, 35, 98, 35, "lab-dashed") +
        text(35, 39, "−", "lab-text", "middle") +
        text(115, 39, "+", "lab-text", "middle") +
        text(75, 68, a, "lab-text-small", "middle")
      );
    case "energy-step":
      return (
        line(14, 24, 58, 24, "lab-side-b") +
        line(92, 52, 136, 52, "lab-side-ok") +
        arrow(75, 24, 75, 50, "lab-side-a", 2.2) +
        text(10, 15, a, "lab-text-small", "start") +
        text(140, 42, b || "Produkt", "lab-text-small", "end") +
        text(75, 72, "ΔH / ΔG", "lab-text-small", "middle")
      );
  }
}

export function triDiagram(
  title: string,
  parts: [TriPartSpec, TriPartSpec, TriPartSpec],
): LessonDiagram {
  return {
    title,
    ariaLabel: parts.map(([badge, label, detail]) => `${badge} ${label}: ${detail}`).join(" "),
    parts: parts.map(([badge, label, detail, kind, a, b]) => ({
      badge,
      label,
      detail,
      svg: tileSvg(kind, a, b),
    })) as [DiagramPart, DiagramPart, DiagramPart],
  };
}
