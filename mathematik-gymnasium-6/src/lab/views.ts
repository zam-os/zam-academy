import type { LabValues, ReadoutValues } from "../model/types";
import { fmt, fracText, rawFrac } from "../exercises/format";
import { RANGES, type Family } from "../curriculum/labs";
import {
  type HandleSpec,
  type LabView,
  type Pt,
  circle,
  clamp,
  handle,
  line,
  open,
  polygon,
  rect,
  sectorPath,
  text,
} from "./svg";

const X0 = 115;
const X1 = 475;

const n = (values: LabValues, key: string, fallback = 0): number => {
  const value = values[key];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
};

function axisX(key: keyof typeof RANGES, value: number): number {
  const { min, max } = RANGES[key];
  return X0 + ((value - min) / (max - min)) * (X1 - X0);
}

function dragX(key: keyof typeof RANGES): HandleSpec["drag"] {
  return (pt: Pt) => {
    const { min, max } = RANGES[key];
    const t = clamp((pt.x - X0) / (X1 - X0), 0, 1);
    return { [key]: min + t * (max - min) };
  };
}

function tracks(
  keys: Array<keyof typeof RANGES>,
  labels: string[],
  values: LabValues,
): { svg: string; handles: Record<string, HandleSpec> } {
  const handles: Record<string, HandleSpec> = {};
  const y0 = 206;
  const svg = keys
    .map((key, index) => {
      const y = y0 + index * 28;
      const x = axisX(key, n(values, key, RANGES[key].min));
      const id = `${key}-griff`;
      handles[id] = { x: key, drag: dragX(key) };
      return (
        line(X0, y, X1, y, "lab-axis") +
        text(8, y + 4, labels[index], "lab-text-small") +
        handle(id, x, y, labels[index])
      );
    })
    .join("");
  return { svg, handles };
}

function close(body: string, label: string): string {
  return `${open(label)}${rect(0, 0, 520, 340, "lab-plot-bg")}${body}</svg>`;
}

// Every row uses a common scale. Gaps mark whole units, including beyond one.
function fractionStrip(
  y: number,
  den: number,
  first: number,
  second = 0,
  units = Math.max(1, Math.ceil((first + second) / den)),
  warm = false,
) {
  const step = 382 / (den * units);
  return Array.from(
    { length: den * units },
    (_, i) =>
      rect(
        104 + i * step,
        y,
        step - 2,
        38,
        i < first
          ? warm
            ? "lab-shape-2"
            : "lab-shape"
          : i < first + second
            ? "lab-shape-2"
            : "lab-ghost",
      ) +
      (i > 0 && i % den === 0
        ? line(103 + i * step, y - 8, 103 + i * step, y + 46, "lab-axis")
        : ""),
  ).join("");
}
function share({ num, den }: LabValues): string {
  return (
    text(32, 78, `${num}/${den}`, "lab-text-big") +
    fractionStrip(53, den, num) +
    text(104, 136, `Ganze: ${Math.floor(num / den)} · Rest: ${num % den}/${den}`)
  );
}
function compare({ n1, d1, n2, d2 }: LabValues): string {
  const units = Math.max(1, Math.ceil(n1 / d1), Math.ceil(n2 / d2));
  return (
    text(16, 54, `links ${n1}/${d1}`) +
    fractionStrip(30, d1, n1, 0, units) +
    text(16, 121, `rechts ${n2}/${d2}`) +
    fractionStrip(97, d2, n2, 0, units, true)
  );
}
function sum({ den, n1, n2 }: LabValues): string {
  return (
    text(104, 47, `${n1}/${den} + ${n2}/${den} = ${n1 + n2}/${den}`, "lab-text-big") +
    fractionStrip(74, den, n1, n2) +
    text(
      104,
      159,
      n1 + n2 > den
        ? "Die Summe ist größer als eins."
        : "Blau und Orange zeigen die beiden Anteile.",
    )
  );
}
function mixed({ whole, num, den }: LabValues): string {
  return (
    text(104, 47, `${whole} Ganze und ${num}/${den}`, "lab-text-big") +
    fractionStrip(74, den, whole * den, num) +
    text(104, 157, `${whole} · ${den} + ${num} = ${whole * den + num} Teile`)
  );
}

function percent(values: LabValues): string {
  const p = clamp(n(values, "p"), 0, 100);
  const w = 280;
  const bar =
    rect(36, 48, w, 36, "lab-ghost") + rect(36, 48, (w * p) / 100, 36, "lab-shape");
  const angle = (p / 100) * 360;
  const pie =
    p <= 0
      ? circle(420, 78, 52, "lab-ghost")
      : p >= 100
        ? circle(420, 78, 52, "lab-shape")
        : `<path d="${sectorPath(420, 78, 52, 90, 90 - angle)}" class="lab-shape" />` +
          circle(420, 78, 52, "lab-thin");
  return bar + pie + text(36, 110, `${fmt(p, 0)} %`, "lab-text");
}

function ray(values: LabValues): string {
  const value = n(values, "pos") / 2;
  const x = 40 + ((value + 6) / 12) * 440;
  const ticks = Array.from({ length: 13 }, (_, i) => {
    const tx = 40 + (i / 12) * 440;
    return (
      line(tx, 70, tx, 86, "lab-axis") +
      text(tx, 104, fmt(-6 + i, 0), "lab-text-tick", "middle")
    );
  }).join("");
  return (
    line(40, 78, 480, 78, "lab-axis") +
    ticks +
    circle(clamp(x, 40, 480), 78, 7, "lab-shape")
  );
}

function tenth(values: LabValues): string {
  const tick = n(values, "tick");
  const x = (t: number) => 260 + (t * 220) / 30;
  const fraction = fracText(tick, 10);
  const decimal = fmt(tick / 10, 1);
  return (
    line(40, 90, 480, 90, "lab-axis") +
    Array.from({ length: 61 }, (_, i) => {
      const t = i - 30;
      const whole = t % 10 === 0;
      return (
        line(x(t), whole ? 79 : 86, x(t), whole ? 101 : 94, "lab-axis") +
        (whole ? text(x(t), 66, fmt(t / 10), "lab-text-small", "middle") : "")
      );
    }).join("") +
    circle(x(tick), 90, 7, "lab-shape") +
    text(
      260,
      145,
      [...new Set([rawFrac(tick, 10), fraction, decimal])].join(" = "),
      "lab-text-big",
      "middle",
    )
  );
}

// Match the model to the operation in each decimal challenge.
type Operation = "sum" | "difference" | "product";
const operations: Record<string, [Operation, Operation, Operation]> = {
  "tenth2-dezimal": ["sum", "sum", "difference"],
  "tenth2-vorteile": ["sum", "sum", "sum"],
  "tenth2-terme": ["sum", "difference", "difference"],
  "tenth2-dezimal-mal": ["product", "product", "product"],
  "tenth2-mal-vorteil": ["product", "product", "product"],
  "tenth2-struktur": ["sum", "product", "difference"],
  "tenth2-kopf": ["product", "sum", "product"],
  "tenth2-sach": ["sum", "product", "difference"],
};
function productGrid({ a10, b10 }: LabValues): string {
  const w = Math.abs(a10) * 8,
    h = Math.abs(b10) * 8;
  const factor = (n: number) => (n < 0 ? `(${fmt(n / 10)})` : fmt(n / 10));
  return (
    rect(40, 18, 160, 160, "lab-plot-bg") +
    rect(40, 178 - h, w, h, a10 * b10 < 0 ? "lab-shape-2" : "lab-shape") +
    Array.from({ length: 21 }, (_, i) => {
      const cls = i % 10 === 0 ? "lab-axis" : "lab-grid";
      return (
        line(40 + 8 * i, 18, 40 + 8 * i, 178, cls) +
        line(40, 18 + 8 * i, 200, 18 + 8 * i, cls)
      );
    }).join("") +
    text(
      235,
      52,
      `${factor(a10)} · ${factor(b10)} = ${fmt((a10 * b10) / 100)}`,
      "lab-text-big",
    ) +
    text(235, 94, `${Math.abs(a10)} · ${Math.abs(b10)} Kästchen`) +
    text(235, 122, "Je Kästchen ein Hundertstel.") +
    text(
      235,
      158,
      a10 * b10 === 0
        ? "Produkt ist 0"
        : a10 * b10 < 0
          ? "Verschiedene Vorzeichen → −"
          : "Gleiche Vorzeichen → +",
    )
  );
}
// The second jump starts at the end of the first, even when it reverses.
function tenth2({ a10, b10: second }: LabValues, operation: Operation = "sum"): string {
  if (operation === "product") return productGrid({ a10, b10: second });
  const b10 = operation === "difference" ? -second : second;
  const x = (t: number) => 260 + 5.25 * t;
  const jump = (from: number, to: number, y: number, cls: string) => {
    const w = Math.abs(x(to) - x(from));
    if (!w) return circle(x(from), y, 5, cls);
    const direction = Math.sign(to - from);
    const tip = Math.min(9, w);
    return (
      rect(
        Math.min(x(to), x(from)) + (direction < 0 ? tip : 0),
        y - 6,
        w - tip,
        12,
        cls,
      ) +
      polygon(
        [
          { x: x(to), y },
          { x: x(to) - direction * tip, y: y - 10 },
          { x: x(to) - direction * tip, y: y + 10 },
        ],
        cls,
      )
    );
  };
  return (
    text(
      260,
      30,
      `${fmt(a10 / 10)} ${operation === "difference" ? "−" : "+"} ${second < 0 ? "(" + fmt(second / 10) + ")" : fmt(second / 10)} = ${fmt((a10 + b10) / 10)}`,
      "lab-text-big",
      "middle",
    ) +
    line(50, 125, 470, 125, "lab-axis") +
    Array.from(
      { length: 9 },
      (_, i) =>
        line(x(10 * i - 40), 118, x(10 * i - 40), 133, "lab-axis") +
        text(x(10 * i - 40), 155, fmt(i - 4), "lab-text", "middle"),
    ).join("") +
    line(x(0), 54, x(0), 124, "lab-dashed") +
    line(x(a10), 54, x(a10), 124, "lab-dashed") +
    line(x(a10 + b10), 92, x(a10 + b10), 124, "lab-dashed") +
    jump(0, a10, 60, "lab-shape") +
    jump(a10, a10 + b10, 92, "lab-shape-2") +
    circle(x(a10 + b10), 125, 5, "lab-shape-2")
  );
}

function digits(values: LabValues): string {
  const cells = [
    ["Einer", n(values, "ones")],
    ["Zehntel", n(values, "tenths")],
    ["Hundertstel", n(values, "hundredths")],
  ];
  return (
    cells
      .map(([label, value], index) => {
        const x = 40 + index * 140;
        return (
          rect(x, 36, 120, 90, "lab-ghost") +
          text(x + 60, 78, fmt(Number(value), 0), "lab-text-big", "middle") +
          text(x + 60, 150, String(label), "lab-text-small", "middle")
        );
      })
      .join("") + text(168, 90, ",", "lab-text-big", "middle")
  );
}

function power(values: LabValues, readouts: ReadoutValues): string {
  const shown = readouts.wert;
  const label = typeof shown === "number" ? fmt(shown, 4) : String(shown ?? "—");
  const base = n(values, "base");
  const baseText = base < 0 ? `(${fmt(base, 0)})` : fmt(base, 0);
  return (
    text(40, 80, `${baseText} hoch ${fmt(n(values, "exp"), 0)}`, "lab-text") +
    text(40, 130, label, "lab-text-big")
  );
}

function roundView(values: LabValues, readouts: ReadoutValues): string {
  const rounded = readouts.gerundet;
  const label = typeof rounded === "number" ? fmt(rounded, 2) : "—";
  const place = ["Einer", "Zehntel", "Hundertstel"][n(values, "stelle")] ?? "Einer";
  return (
    text(40, 70, `Zahl  ${fmt(n(values, "tick") / 10, 1)}`, "lab-text-big") +
    text(40, 120, `gerundet auf ${place}:  ${label}`, "lab-text")
  );
}

function para(values: LabValues): string {
  const g = n(values, "g", 3);
  const h = n(values, "h", 1);
  const s = n(values, "slant");
  const u = 16;
  const baseY = 180;
  const x0 = 70;
  const p = [
    { x: x0 + s * u, y: baseY },
    { x: x0 + s * u + g * u, y: baseY },
    { x: x0 + g * u, y: baseY - h * u },
    { x: x0, y: baseY - h * u },
  ];
  return (
    polygon(p, "lab-shape") +
    line(p[3].x, p[3].y, p[3].x, baseY, "lab-dashed") +
    text(p[3].x + 8, (p[3].y + baseY) / 2, "h", "lab-text-small")
  );
}

function tri(values: LabValues): string {
  const g = n(values, "g", 3);
  const h = n(values, "h", 1);
  const u = 18;
  const baseY = 180;
  const x0 = 80;
  const a = { x: x0, y: baseY };
  const b = { x: x0 + g * u, y: baseY };
  const c = { x: x0 + (g * u) / 2, y: baseY - h * u };
  return (
    polygon([a, b, c], "lab-shape") +
    line(c.x, c.y, c.x, baseY, "lab-dashed") +
    text(c.x + 8, (c.y + baseY) / 2, "h", "lab-text-small")
  );
}

function trap(values: LabValues): string {
  const a = n(values, "ta", 4);
  const c = n(values, "tc", 2);
  const h = n(values, "th", 1);
  const u = 16;
  const baseY = 180;
  const x0 = 70;
  const top = x0 + ((a - c) * u) / 2;
  const pts = [
    { x: x0, y: baseY },
    { x: x0 + a * u, y: baseY },
    { x: top + c * u, y: baseY - h * u },
    { x: top, y: baseY - h * u },
  ];
  return (
    polygon(pts, "lab-shape") +
    line(
      (pts[0].x + pts[1].x) / 2,
      baseY,
      (pts[3].x + pts[2].x) / 2,
      baseY - h * u,
      "lab-dashed",
    )
  );
}

function box(values: LabValues): string {
  const a = n(values, "la", 1);
  const b = n(values, "lb", 1);
  const c = n(values, "lc", 1);
  const u = 18;
  const x = 120;
  const y = 150;
  const dx = b * 10;
  const dy = b * 6;
  const front = [
    { x, y },
    { x: x + a * u, y },
    { x: x + a * u, y: y - c * u },
    { x, y: y - c * u },
  ];
  const top = [
    front[3],
    front[2],
    { x: front[2].x + dx, y: front[2].y - dy },
    { x: front[3].x + dx, y: front[3].y - dy },
  ];
  const side = [front[1], front[2], top[2], { x: front[1].x + dx, y: front[1].y - dy }];
  return (
    polygon(front, "lab-shape") +
    polygon(top, "lab-shape-2") +
    polygon(side, "lab-ghost")
  );
}

function hole({ la, lb, cut, cb, lc }: LabValues): string {
  const length = Math.min(cut, Math.max(1, la - 1));
  const width = Math.min(cb, Math.max(1, lb - 1));
  return (
    rect(80, 16, la * 36, lb * 22, "lab-shape") +
    rect(
      80 + (la - length) * 18,
      16 + (lb - width) * 11,
      length * 36,
      width * 22,
      "lab-plot-bg",
    ) +
    text(80, 178, `Öffnung ${length} cm × ${width} cm · Höhe ${lc} cm`)
  );
}

function unlike(values: LabValues): string {
  const { n1, n2, d1, d2 } = values;
  return (
    compare(values) + text(36, 170, `Summe ${n1 * d2 + n2 * d1}/${d1 * d2}`, "lab-text")
  );
}

function cut(values: LabValues): string {
  const a = Math.max(2, n(values, "ca", 3));
  const left = Math.min(n(values, "cut", 1), a - 1);
  const right = a - left;
  const h = 70;
  return (
    rect(40, 60, left * 28, h, "lab-shape") +
    rect(48 + left * 28, 60, right * 28, h, "lab-shape-2") +
    text(
      40,
      160,
      `links ${fmt(left, 0)} cm, rechts ${fmt(right, 0)} cm`,
      "lab-text-small",
    )
  );
}

function bars(values: LabValues, floor = 0): string {
  const groups = [n(values, "ga"), n(values, "gb"), n(values, "gc")];
  const base = 164;
  return (
    groups
      .map((value, index) => {
        const x = 70 + index * 120;
        const height = Math.max(0, value - floor) * 10;
        return (
          rect(
            x,
            base - height,
            70,
            height,
            index === 1 ? "lab-shape-2" : "lab-shape",
          ) +
          text(
            x + 35,
            base + 21,
            ["A", "B", "C"][index] + " = " + value,
            "lab-text",
            "middle",
          )
        );
      })
      .join("") +
    (floor > 0
      ? text(40, 27, `Achse beginnt bei ${fmt(floor, 0)}`, "lab-text-bad")
      : text(40, 27, "Achse beginnt bei 0", "lab-text-small"))
  );
}

function joinSum(left: number, right: number): string {
  return right < 0
    ? `${fmt(left, 0)} − ${fmt(-right, 0)}`
    : `${fmt(left, 0)} + ${fmt(right, 0)}`;
}

function dist(values: LabValues): string {
  const a = n(values, "fa", 1);
  const b = n(values, "fb");
  const c = n(values, "fc");
  return (
    text(
      36,
      70,
      `${fmt(a, 0)} · (${joinSum(b, c)}) = ${fmt(a * (b + c), 0)}`,
      "lab-text",
    ) + text(36, 110, `${joinSum(a * b, a * c)} = ${fmt(a * b + a * c, 0)}`, "lab-text")
  );
}

const FIGURE: Record<Family, (values: LabValues, readouts: ReadoutValues) => string> = {
  share: (v) => share(v),
  compare: (v) => compare(v),
  sum: (v) => sum(v),
  mixed: (v) => mixed(v),
  percent: (v) => percent(v),
  ray: (v) => ray(v),
  tenth: (v) => tenth(v),
  tenth2: (v) => tenth2(v),
  digits: (v) => digits(v),
  power: (v, r) => power(v, r),
  round: (v, r) => roundView(v, r),
  para: (v) => para(v),
  tri: (v) => tri(v),
  trap: (v) => trap(v),
  box: (v) => box(v),
  cut: (v) => cut(v),
  hole: (v) => hole(v),
  unlike: (v) => unlike(v),
  bars: (v) => bars(v, 0),
  trick: (v) => bars(v, n(v, "floor")),
  dist: (v) => dist(v),
};

const TRACKS: Record<Family, Array<[keyof typeof RANGES, string]>> = {
  share: [
    ["num", "Zähler"],
    ["den", "Nenner"],
  ],
  compare: [
    ["n1", "links Z"],
    ["d1", "links N"],
    ["n2", "rechts Z"],
    ["d2", "rechts N"],
  ],
  sum: [
    ["n1", "Zähler 1"],
    ["n2", "Zähler 2"],
    ["den", "Nenner"],
  ],
  mixed: [
    ["whole", "Ganze"],
    ["num", "Zähler"],
    ["den", "Nenner"],
  ],
  percent: [["p", "Prozent"]],
  ray: [["pos", "Halbe"]],
  tenth: [["tick", "Zehntel"]],
  tenth2: [
    ["a10", "erste"],
    ["b10", "zweite"],
  ],
  digits: [
    ["ones", "Einer"],
    ["tenths", "Zehntel"],
    ["hundredths", "Hundertstel"],
  ],
  power: [
    ["base", "Basis"],
    ["exp", "Exponent"],
  ],
  round: [
    ["tick", "Zehntel"],
    ["stelle", "Stelle"],
  ],
  para: [
    ["g", "g"],
    ["h", "h"],
    ["slant", "Überstand"],
  ],
  tri: [
    ["g", "g"],
    ["h", "h"],
  ],
  trap: [
    ["ta", "a"],
    ["tc", "c"],
    ["th", "h"],
  ],
  box: [
    ["la", "a"],
    ["lb", "b"],
    ["lc", "c"],
  ],
  cut: [
    ["ca", "Länge"],
    ["cb", "Breite"],
    ["cc", "Höhe"],
    ["cut", "Schnitt"],
  ],
  hole: [
    ["la", "außen L"],
    ["lb", "außen B"],
    ["lc", "Höhe"],
    ["cut", "Loch L"],
    ["cb", "Loch B"],
  ],
  unlike: [
    ["n1", "links Z"],
    ["d1", "links N"],
    ["n2", "rechts Z"],
    ["d2", "rechts N"],
  ],
  bars: [
    ["ga", "A"],
    ["gb", "B"],
    ["gc", "C"],
  ],
  trick: [
    ["ga", "A"],
    ["gb", "B"],
    ["gc", "C"],
    ["floor", "Achse"],
  ],
  dist: [
    ["fa", "a"],
    ["fb", "b"],
    ["fc", "c"],
  ],
};

export function viewFor(family: Family, label: string): LabView {
  const spec = TRACKS[family];
  return {
    handles: Object.fromEntries(
      spec.map(([key]) => [`${key}-griff`, { x: key, drag: dragX(key) }]),
    ),
    render: (values, readouts, round = 0) => {
      const drawn = tracks(
        spec.map(([key]) => key),
        spec.map(([, name]) => name),
        values,
      );
      const model =
        family === "tenth2"
          ? tenth2(values, operations[label][round])
          : FIGURE[family](values, readouts);
      return close(model + drawn.svg, label);
    },
  };
}
