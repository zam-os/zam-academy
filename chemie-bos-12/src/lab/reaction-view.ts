import { arrow, circle, line, open, rect, text } from "./svg";

export interface ReactionScene {
  left: string;
  change: string;
  right: string;
}

/** A labeled before/after model. The arrow label identifies the transferred particle or the change. */
export function reactionScene(title: string, scene: ReactionScene, caption: string): string {
  return (
    open(title) +
    rect(18, 106, 201, 108, "lab-box", 'rx="19"') +
    rect(301, 106, 201, 108, "lab-box", 'rx="19"') +
    text(118, 135, "Ausgang", "lab-text-small", "middle") +
    text(401, 135, "Ergebnis", "lab-text-small", "middle") +
    text(118, 178, scene.left, "lab-text", "middle") +
    text(401, 178, scene.right, "lab-text", "middle") +
    arrow(225, 160, 295, 160, "lab-side-a") +
    text(260, 74, scene.change, "lab-text", "middle") +
    text(260, 287, caption, "lab-text-small", "middle") +
    "</svg>"
  );
}

/** Draw a measured scale with explicit endpoints, a marker and its numeric label. */
export function scale(title: string, min: number, max: number, value: number, label: string, tickLabels: string[], markerColor?: string): string {
  const x = (n: number) => 44 + (432 * (n - min)) / (max - min);
  const ticks = tickLabels.map((tick, i) => {
    const p = x(min + (i * (max - min)) / (tickLabels.length - 1));
    return line(p, 159, p, 180, "lab-guide") +
      text(p, 208, tick, "lab-text-small", "middle");
  }).join("");
  return open(title) +
    rect(30, 154, 460, 28, "lab-box", 'rx="14"') + ticks +
    line(x(value), 106, x(value), 158, "lab-side-a") +
    (markerColor
      ? `<circle cx="${x(value)}" cy="166" r="13" fill="${markerColor}" stroke="var(--lab-ink)" stroke-width="1.5"/>`
      : circle(x(value), 166, 9, "lab-fill-a-strong")) +
    text(260, 73, label, "lab-text", "middle") + "</svg>";
}
