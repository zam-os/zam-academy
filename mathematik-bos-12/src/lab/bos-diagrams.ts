import { fmt } from "../exercises/format";
import { arrow, circle, close, line, open, polygon, polyline, rect, text } from "./svg";

export function graph(
  label: string,
  domain: [number, number],
  curves: Array<{ name: string; f: (x: number) => number }>,
  markers: Array<[number, number]> = [],
): string {
  const [min, max] = domain;
  const samples = curves.map(({ f }) => Array.from({ length: 97 }, (_, i) => {
    const x = min + (max - min) * i / 96;
    return { x, y: f(x) };
  }));
  const ys = [...samples.flatMap(points => points.map(p => p.y)), 0, ...markers.map(([, y]) => y)];
  const low = Math.min(...ys);
  const height = Math.max(...ys) - low || 1;
  const sx = (x: number) => 38 + (x - min) / (max - min) * 444;
  const sy = (y: number) => 265 - (y - low) / height * 210;
  const xAxis = sy(0);
  return open(label) +
    line(38, xAxis, 490, xAxis, "lab-axis") +
    (min <= 0 && max >= 0 ? line(sx(0), 42, sx(0), 276, "lab-axis") : "") +
    text(500, xAxis - 5, "x") +
    text(40, 35, "y") +
    [min, (min + max) / 2, max].map(x =>
      line(sx(x), xAxis - 3, sx(x), xAxis + 4, "lab-axis") +
      text(sx(x), 286, fmt(x, 1), "lab-text-small", "middle"),
    ).join("") +
    samples.map((points, index) => {
      const cls = ["lab-strong", "lab-axis", "lab-accent"][index];
      return polyline(points.map(p => ({ x: sx(p.x), y: sy(p.y) })), `bos-curve ${cls}`) +
        line(35 + index * 159, 311, 54 + index * 159, 311, `bos-curve ${cls}`) +
        text(60 + index * 159, 316, curves[index].name, "lab-text-small");
    }).join("") +
    markers.map(([x, y]) =>
      circle(sx(x), sy(y), 5, "lab-point") +
      text(
        sx(x) + (sx(x) > 400 ? -8 : 8), Math.max(18, sy(y) - 8),
        `(${fmt(x, 1)} | ${fmt(y, 1)})`, "lab-text-small", sx(x) > 400 ? "end" : "start",
      ),
    ).join("") + close();
}

export function bars(label: string, values: Array<[string, number]>, precision = 2): string {
  const max = Math.max(1e-9, ...values.map(([, n]) => n));
  const width = 448 / values.length;
  return open(label) + text(35, 38, label, "lab-text") + line(35, 265, 485, 265, "lab-axis") +
    values.map(([name, value], i) => {
      const x = 35 + (i + 0.5) * width;
      const h = 180 * value / max;
      return rect(x - width * 0.27, 265 - h, width * 0.54, h, "bos-bar") +
        text(x, 254 - h, fmt(value, precision), "lab-text-small", "middle") +
        text(x, 287, name, "lab-text-small", "middle");
    }).join("") + close();
}

export function tree(a: number, b: number, c: number): string {
  const nodes = [[55, 171], [213, 92], [213, 251], [390, 52], [390, 125], [390, 211], [390, 284]];
  const edges = [[0, 1, a], [0, 2, 1 - a], [1, 3, b], [1, 4, 1 - b], [2, 5, c], [2, 6, 1 - c]];
  return open("Baumdiagramm mit Pfadwahrscheinlichkeiten") +
    edges.map(([from, to, p]) => {
      const [x, y] = nodes[from];
      const [u, v] = nodes[to];
      return line(x, y, u, v, "lab-axis") +
        text((x + u) / 2, (y + v) / 2 - 9, fmt(p, 3), "lab-text-small", "middle");
    }).join("") +
    nodes.map(([x, y], i) => circle(x, y, 4, "lab-point") +
      text(x + 8, y + 20, ["Start", "A", "Ā", "A ∩ B", "A ∩ B̄", "Ā ∩ B", "Ā ∩ B̄"][i], "lab-text-small"),
    ).join("") + close();
}

export function venn(ab: number, a: number, b: number, neither: number): string {
  return open("Venn-Diagramm mit vier disjunkten Teilmengen") +
    rect(50, 37, 420, 252, "bos-frame") +
    circle(213, 155, 94, "bos-set-a") + circle(309, 155, 94, "bos-set-b") +
    text(167, 95, "A") + text(348, 95, "B") + text(65, 65, "Ω") +
    [[160, a], [260, ab], [360, b]].map(([x, count]) => text(x, 164, fmt(count), "lab-text", "middle")).join("") +
    text(427, 263, fmt(neither), "lab-text", "middle") + close();
}

export function table(title: string, headers: string[], rows: string[][]): string {
  const cells = [headers, ...rows];
  const w = 448 / headers.length;
  return open(title) + text(36, 34, title) + cells.map((row, i) =>
    row.map((value, j) =>
      rect(36 + j * w, 53 + i * 49, w, 49, i === 0 ? "bos-table-head" : "bos-frame") +
      text(36 + (j + 0.5) * w, 83 + i * 49, value, "lab-text-small", "middle"),
    ).join(""),
  ).join("") + close();
}

type Vec = [number, number, number];

export function vectors(
  label: string, vectors: Array<{ name: string; to: Vec; from?: Vec }>, face?: Vec[],
): string {
  const projected = ([x, y, z]: Vec) => ({ x: x + 0.48 * y, y: z + 0.32 * y });
  const points = vectors.flatMap(v => [projected(v.to), projected(v.from ?? [0, 0, 0])]);
  const unit = 128 / Math.max(3, ...points.flatMap(({ x, y }) => [Math.abs(x), Math.abs(y)]));
  const project = (v: Vec) => {
    const p = projected(v);
    return { x: 254 + unit * p.x, y: 170 - unit * p.y };
  };
  return open(label) +
    line(63, 170, 459, 170, "lab-axis") +
    line(131, 252, 390, 79, "lab-axis") +
    line(254, 303, 254, 30, "lab-axis") +
    text(468, 175, "x") + text(399, 79, "y") + text(263, 29, "z") +
    (face ? polygon(face.map(project), "bos-set-a") : "") +
    vectors.map(({ name, from = [0, 0, 0], to }, index) => {
      const a = project(from);
      const b = project(to);
      const cls = ["lab-strong", "lab-accent", "lab-axis"][index % 3];
      return arrow(a.x, a.y, b.x, b.y, cls) + text(b.x + 7, b.y - 7, name, "lab-text-small");
    }).join("") + close();
}
