import { monteCarlo, quarterHeight, urn } from "../curriculum/stage-2-zufall";
import { fmt } from "../exercises/format";
import { circle, line, open, path, rect, text, type LabView } from "./svg";
import { rail, railHandle, title } from "./view-helpers";

const tree: LabView = {
  handles: { red: railHandle("red", 1, 8) },
  render({ red, blue, replace }) {
    const p = urn(red, blue, replace);
    const branch = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      rate: number,
      color: "a" | "b",
    ) =>
      line(x1, y1, x2, y2, `lab-side-${color}`) +
      text(
        (x1 + x2) / 2,
        (y1 + y2) / 2 - 7,
        `${fmt(rate * 100, 1)} %`,
        "lab-text-small",
        "middle",
      );
    return (
      open(
        "Zweistufiges Baumdiagramm mit vier Pfaden und ihren Astwahrscheinlichkeiten",
      ) +
      title("Zwei Ziehungen") +
      branch(66, 145, 245, 90, p.red, "b") +
      branch(66, 145, 245, 208, 1 - p.red, "a") +
      branch(245, 90, 450, 52, p.redAfterRed, "b") +
      branch(245, 90, 450, 130, 1 - p.redAfterRed, "a") +
      branch(245, 208, 450, 170, p.redAfterBlue, "b") +
      branch(245, 208, 450, 248, 1 - p.redAfterBlue, "a") +
      circle(66, 145, 4, "lab-point") +
      text(60, 170, "Start", "lab-text-small", "end") +
      text(252, 81, "Rot", "lab-text-b") +
      text(252, 201, "Blau", "lab-text-a") +
      text(460, 56, "RR", "lab-text-b") +
      text(460, 134, "RB", "lab-text-a") +
      text(460, 174, "BR", "lab-text-b") +
      text(460, 252, "BB", "lab-text-a") +
      rail("red", "Rote Kugeln", red, 1, 8) +
      "</svg>"
    );
  },
};

const simulation: LabView = {
  render({ mode, n }, readouts) {
    const hit = Number(readouts.hits);
    const theoretical = [
      1 / 3,
      2 / 3,
      9 / 24,
      1 -
        Array.from({ length: 23 }, (_, i) => (365 - i) / 365).reduce(
          (a, b) => a * b,
          1,
        ),
    ][mode];
    const left = 60,
      width = 400;
    const bar = (y: number, probability: number, label: string) =>
      text(left, y - 10, label, "lab-text-small") +
      rect(left, y, width, 32, "lab-plot-bg") +
      rect(left, y, probability * width, 32, "lab-fill-ok lab-side-ok");
    return (
      open(
        "Relativer Trefferanteil der Simulation im Vergleich zum theoretischen Modellwert",
      ) +
      title("Treffer unter allen Versuchen") +
      bar(
        90,
        n ? hit / n : 0,
        n
          ? `Simulation: ${fmt(hit)} von ${fmt(n)}`
          : "Starte eine Versuchsreihe",
      ) +
      bar(
        190,
        theoretical,
        `Theoretischer Vergleich: ${fmt(100 * theoretical)} %`,
      ) +
      line(left, 250, left + width, 250, "lab-axis") +
      [0, 25, 50, 75, 100]
        .map((p) => {
          const x = left + (p * width) / 100;
          return (
            line(x, 245, x, 255, "lab-axis") +
            text(x, 273, `${p} %`, "lab-text-tick", "middle")
          );
        })
        .join("") +
      "</svg>"
    );
  },
};

const pi: LabView = {
  handles: { strips: railHandle("strips", 2, 40) },
  render({ n, strips }) {
    const side = 168,
      bottom = 240;
    const pane = (x: number, label: string, inside: string) =>
      text(x + side / 2, 51, label, "lab-text-small", "middle") +
      rect(x, bottom - side, side, side, "lab-plot-bg") +
      path(
        `M ${x} ${bottom - side} A ${side} ${side} 0 0 1 ${x + side} ${bottom} L ${x} ${bottom} Z`,
        "lab-fill-a lab-side-a",
      ) +
      inside;
    const points = monteCarlo(n)
      .points.map(({ x, y, hit }) =>
        circle(
          55 + side * x,
          bottom - side * y,
          2.3,
          hit ? "lab-point-ok" : "lab-point-bad",
        ),
      )
      .join("");
    const bars = Array.from({ length: strips }, (_, index) => {
      const width = side / strips;
      return rect(
        297 + index * width,
        bottom,
        width,
        -side * quarterHeight((index + 0.5) / strips),
        "lab-fill-b lab-side-b",
      );
    }).join("");
    return (
      open(
        "Viertelkreis mit zufälligen Punkten und Vergleich mit gleich breiten senkrechten Streifen",
      ) +
      title("Eine Fläche, zwei Näherungen") +
      pane(55, "Zufallspunkte", points) +
      pane(297, "Streifen am Mittelpunkt", bars) +
      rail("strips", "Streifen", strips, 2, 40) +
      "</svg>"
    );
  },
};

export const CHANCE_VIEWS: Record<string, LabView> = {
  tree,
  simulation,
  "monte-carlo": pi,
};
