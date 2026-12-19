import { fmt, fracText } from "../exercises/format";
import type { LabValues, Stage8Kind } from "../model/types";
import { arrow, circle, close, line, open, rect, text, type LabView } from "./svg";

/**
 * Die Laborzeichnungen der Etappe 8 (Kombinatorik) und die reinen
 * Modellfunktionen, die die Lektionen, ihre Aufgaben und die Zeichnungen
 * gemeinsam nutzen.
 */

// ─── Modell: Zählen ─────────────────────────────────────────────────────────

/** n! für kleine n; bis n = 12 bleibt die Zahl exakt. */
export function factorial(n: number): number {
  const size = Math.round(n);
  let out = 1;
  for (let i = 2; i <= size; i++) out *= i;
  return out;
}

/** Der Binomialkoeffizient „n über k“; 0 außerhalb von 0 ≤ k ≤ n. */
export function binomial(n: number, k: number): number {
  const a = Math.round(n);
  const b = Math.round(k);
  if (b < 0 || b > a) return 0;
  return factorial(a) / (factorial(b) * factorial(a - b));
}

/** n! : (n − k)!; 0, wenn k > n. */
export function arrangements(n: number, k: number): number {
  const a = Math.round(n);
  const b = Math.round(k);
  if (b < 0 || b > a) return 0;
  let out = 1;
  for (let i = 0; i < b; i++) out *= a - i;
  return out;
}

/** n hoch k. */
export function power(n: number, k: number): number {
  const a = Math.round(n);
  const b = Math.round(k);
  let out = 1;
  for (let i = 0; i < b; i++) out *= a;
  return out;
}

// ─── Modell: Zählprinzip ────────────────────────────────────────────────────

/** Was das Labor „counting“ zählt: die Stufen und ihr Produkt. */
export interface CountingInfo {
  /** Die Faktoren des Produkts, in der Reihenfolge der Stufen. */
  faktoren: number[];
  /** Das Produkt der Faktoren. */
  gesamt: number;
  /** Die Rechnung als Text, z. B. „3 · 3 · 2 = 18“. */
  rechnung: string;
  /** Was gezählt wird. */
  art: string;
  /** Ein Hinweis zur Einstellung. */
  hinweis: string;
}

/**
 * Das Zählprinzip in beiden Modi: drei unabhängige Stufen (Menü) oder k
 * Ziehungen aus n Kugeln (mit oder ohne Zurücklegen).
 */
export function countingInfo(values: LabValues): CountingInfo {
  if (values.modus === 1) {
    const n = Math.round(values.n);
    const k = Math.round(values.k);
    const zurueck = values.zurueck === 1;
    if (!zurueck && k > n) {
      return {
        faktoren: [],
        gesamt: 0,
        rechnung: "nicht möglich",
        art: `Urne: ${k} Ziehungen aus ${n} Kugeln ohne Zurücklegen`,
        hinweis: "Mehr Ziehungen als Kugeln: ohne Zurücklegen geht das nicht.",
      };
    }
    const faktoren = Array.from({ length: k }, (_, index) => (zurueck ? n : n - index));
    const gesamt = faktoren.reduce((product, factor) => product * factor, 1);
    return {
      faktoren,
      gesamt,
      rechnung: `${faktoren.map((factor) => fmt(factor, 0)).join(" · ")} = ${fmt(gesamt, 0)}`,
      art: `Urne: ${k} Ziehungen aus ${n} Kugeln ${zurueck ? "mit" : "ohne"} Zurücklegen`,
      hinweis: zurueck
        ? "Jede Ziehung hat wieder alle Kugeln zur Auswahl."
        : k === n
          ? "Alle Kugeln werden gezogen: das ist eine Permutation."
          : "Nach jeder Ziehung fehlt eine Kugel.",
    };
  }
  const faktoren = [Math.round(values.a), Math.round(values.b), Math.round(values.c)];
  const gesamt = faktoren[0] * faktoren[1] * faktoren[2];
  return {
    faktoren,
    gesamt,
    rechnung: `${faktoren.map((factor) => fmt(factor, 0)).join(" · ")} = ${fmt(gesamt, 0)}`,
    art: "Menü: drei Gänge, jeder mit eigener Auswahl",
    hinweis: "Zu jeder Wahl des ersten Gangs gehören alle Kombinationen der beiden anderen Gänge.",
  };
}

// ─── Modell: die vier Arten ─────────────────────────────────────────────────

/** Was das Labor „variation-combination“ zählt. */
export interface UrnCount {
  n: number;
  k: number;
  withReplacement: boolean;
  ordered: boolean;
  count: number;
  /** Die Formel als Text. */
  formel: string;
  /** Der Name der Problemstellung. */
  art: string;
  hinweis: string;
}

/** Die vier Arten kombinatorischer Problemstellungen bei n Kugeln und k Ziehungen. */
export function urnCount(values: LabValues): UrnCount {
  const n = Math.round(values.n);
  const k = Math.round(values.k);
  const withReplacement = values.zurueck === 1;
  const ordered = values.reihenfolge === 0;
  let count: number;
  let formel: string;
  let art: string;
  if (ordered && !withReplacement) {
    count = arrangements(n, k);
    formel = "n! : (n − k)!";
    art = k === n ? "Permutation" : "Variation ohne Zurücklegen";
  } else if (ordered) {
    count = power(n, k);
    formel = "n · n · … · n (k-mal)";
    art = "Variation mit Zurücklegen";
  } else if (!withReplacement) {
    count = binomial(n, k);
    formel = "n! : (k! · (n − k)!)";
    art = "Kombination ohne Zurücklegen";
  } else {
    count = binomial(n + k - 1, k);
    formel = "(n + k − 1)! : (k! · (n − 1)!)";
    art = "Kombination mit Zurücklegen";
  }
  const hinweis =
    !withReplacement && k > n
      ? "Mehr Ziehungen als Kugeln: ohne Zurücklegen geht das nicht."
      : `${k} ${k === 1 ? "Ziehung" : "Ziehungen"} aus ${n} Kugeln, ${withReplacement ? "mit" : "ohne"} Zurücklegen, ${ordered ? "Reihenfolge beachten" : "Reihenfolge egal"}.`;
  return { n, k, withReplacement, ordered, count, formel, art, hinweis };
}

// ─── Modell: Wahrscheinlichkeit ─────────────────────────────────────────────

/** Was das Labor „comb-probability“ rechnet. */
export interface UrnProbability {
  n: number;
  rot: number;
  zuege: number;
  treffer: number;
  /** n über zuege */
  moegliche: number;
  /** rot über treffer mal (n − rot) über (zuege − treffer) */
  guenstige: number;
  /** günstige : mögliche */
  p: number;
  /** Der gekürzte Bruch als Text. */
  bruch: string;
  hinweis: string;
}

/** Die Wahrscheinlichkeit für genau t rote Kugeln bei k Ziehungen ohne Zurücklegen. */
export function urnProbability(values: LabValues): UrnProbability {
  const n = Math.round(values.n);
  const rot = Math.round(values.rot);
  const zuege = Math.round(values.zuege);
  const treffer = Math.round(values.treffer);
  const moegliche = binomial(n, zuege);
  const guenstige = binomial(rot, treffer) * binomial(n - rot, zuege - treffer);
  const p = moegliche > 0 ? guenstige / moegliche : 0;
  const bruch = moegliche > 0 ? fracText(guenstige, moegliche) : "0";
  const hinweis =
    zuege > n
      ? "Mehr Ziehungen als Kugeln: dieses Experiment gibt es nicht."
      : guenstige === 0
        ? "Keine Auswahl passt: P(A) = 0."
        : guenstige === moegliche
          ? "Jede Auswahl passt: P(A) = 1."
          : `Günstige Auswahlen: ${fmt(guenstige, 0)} von ${fmt(moegliche, 0)}.`;
  return { n, rot, zuege, treffer, moegliche, guenstige, p, bruch, hinweis };
}

// ─── Zeichnungen: Bausteine ─────────────────────────────────────────────────

/** Eine Urne mit n Kugeln; die ersten `red` Kugeln sind rot, die übrigen blau. */
function urnDrawing(x: number, y: number, n: number, red: number): string {
  const width = 96;
  const height = 150;
  let out = rect(x, y, width, height, "lab-cell", 'rx="12"');
  for (let i = 0; i < n; i++) {
    const cx = x + 28 + (i % 2) * 40;
    const cy = y + height - 26 - Math.floor(i / 2) * 26;
    out += circle(cx, cy, 11, i < red ? "lab-ball-red" : "lab-ball-blue");
  }
  return out;
}

/** Die y-Koordinaten von `count` gleichmäßig verteilten Kästchen einer Spalte. */
function columnY(count: number, top: number, bottom: number): number[] {
  if (count <= 1) return [(top + bottom) / 2];
  const step = (bottom - top) / (count - 1);
  return Array.from({ length: count }, (_, index) => top + index * step);
}

/** Das Baumdiagramm des Menüs: drei Spalten, jede Stufe mit ihren Ästen. */
function menuTree(info: CountingInfo): string {
  const xs = [40, 164, 288];
  const box = 20;
  const columns = info.faktoren.map((count) => columnY(count, 66, 228));
  let out = "";
  for (let i = 0; i < columns[0].length; i++) {
    for (let j = 0; j < columns[1].length; j++) {
      out += line(xs[0] + box, columns[0][i], xs[1], columns[1][j], "lab-thin");
    }
  }
  for (let j = 0; j < columns[1].length; j++) {
    for (let m = 0; m < columns[2].length; m++) {
      out += line(xs[1] + box, columns[1][j], xs[2], columns[2][m], "lab-thin");
    }
  }
  columns.forEach((column, index) => {
    for (const y of column) out += rect(xs[index], y - box / 2, box, box, "lab-cell");
    out += text(
      xs[index] + box / 2,
      254,
      `Gang ${index + 1}: ${fmt(info.faktoren[index], 0)}`,
      "lab-text-small",
      "middle",
    );
  });
  return out;
}

/** Die Urne und die Ziehungen: jede Ziehung zeigt ihre Anzahl an Möglichkeiten. */
function urnSequence(info: CountingInfo, values: LabValues): string {
  let out = urnDrawing(28, 58, Math.round(values.n), 0);
  out += arrow(130, 133, 152, 133, "lab-axis", 1.6);
  if (info.faktoren.length === 0) {
    out += text(168, 138, "nicht möglich", "lab-text lab-text-bad");
    return out;
  }
  const step = Math.min(62, 300 / info.faktoren.length);
  info.faktoren.forEach((factor, index) => {
    const x = 166 + index * step;
    out += rect(x, 106, 46, 54, "lab-cell");
    out += text(x + 23, 126, `${index + 1}. Zug`, "lab-text-small", "middle");
    out += text(x + 23, 150, fmt(factor, 0), "lab-text lab-text-big", "middle");
  });
  out += text(
    166,
    186,
    `${info.faktoren.length} ${info.faktoren.length === 1 ? "Ziehung" : "Ziehungen"}`,
    "lab-text-small",
  );
  return out;
}

// ─── 8.1 Zählprinzip ────────────────────────────────────────────────────────

/** Labor „counting“: das Produkt der Stufen im Baumdiagramm. */
function countingView(values: LabValues): string {
  const info = countingInfo(values);
  let out = open(`Zählprinzip: ${info.art}; ${info.rechnung}`);
  out += text(20, 28, values.modus === 1 ? "Urne: Ziehungen" : "Menü: drei Gänge", "lab-text lab-text-big");
  out += text(500, 28, fmt(info.gesamt, 0), "lab-text lab-text-big", "end");
  out += text(500, 46, "Möglichkeiten", "lab-text-small", "end");
  out += values.modus === 1 ? urnSequence(info, values) : menuTree(info);
  out += text(20, 290, info.rechnung, "lab-text lab-text-big");
  out += text(20, 310, info.art, "lab-text-small");
  out += text(20, 330, info.hinweis, "lab-text-muted");
  out += close();
  return out;
}

// ─── 8.2 Variation und Kombination ──────────────────────────────────────────

/** Labor „variation-combination“: die vier Arten und ihre Anzahlen. */
function variationView(values: LabValues): string {
  const info = urnCount(values);
  const cells = [
    { count: arrangements(info.n, info.k), active: info.ordered && !info.withReplacement },
    { count: binomial(info.n, info.k), active: !info.ordered && !info.withReplacement },
    { count: power(info.n, info.k), active: info.ordered && info.withReplacement },
    { count: binomial(info.n + info.k - 1, info.k), active: !info.ordered && info.withReplacement },
  ];
  const cellX = [284, 396];
  const cellY = [84, 140];
  let out = open(`Urne mit ${info.n} Kugeln und ${info.k} Ziehungen: ${info.art} mit ${info.count} Möglichkeiten`);
  out += text(20, 28, "Vier Arten", "lab-text lab-text-big");
  out += urnDrawing(24, 48, info.n, 0);
  for (let i = 0; i < info.k; i++) out += circle(36 + i * 24, 214, 9, "lab-ball-blue");
  out += text(24, 236, `${info.k} ${info.k === 1 ? "Ziehung" : "Ziehungen"}`, "lab-text-small");
  out += text(338, 50, "Reihenfolge", "lab-text-small", "middle");
  out += text(338, 64, "beachten", "lab-text-small", "middle");
  out += text(450, 50, "Reihenfolge", "lab-text-small", "middle");
  out += text(450, 64, "egal", "lab-text-small", "middle");
  out += text(150, 110, "ohne Zurücklegen", "lab-text-small");
  out += text(150, 166, "mit Zurücklegen", "lab-text-small");
  cells.forEach((cell, index) => {
    const x = cellX[index % 2];
    const y = cellY[Math.floor(index / 2)];
    out += rect(x, y, 108, 44, cell.active ? "lab-cell-sum" : "lab-cell");
    out += text(x + 54, y + 29, fmt(cell.count, 0), cell.active ? "lab-text lab-text-big" : "lab-text", "middle");
  });
  out += text(20, 262, info.art, "lab-text lab-text-big");
  out += text(20, 282, info.formel, "lab-text-small");
  out += text(20, 306, `= ${fmt(info.count, 0)}`, "lab-text lab-text-big");
  out += text(20, 328, info.hinweis, "lab-text-muted");
  out += close();
  return out;
}

// ─── 8.3 Kombinatorik und Wahrscheinlichkeit ────────────────────────────────

/** Labor „comb-probability“: günstige und mögliche Auswahlen. */
function probabilityView(values: LabValues): string {
  const info = urnProbability(values);
  let out = open(
    `Urne mit ${info.n} Kugeln, davon ${info.rot} rote: Wahrscheinlichkeit für genau ${info.treffer} rote Kugeln bei ${info.zuege} Ziehungen`,
  );
  out += text(20, 28, "Urne", "lab-text lab-text-big");
  out += text(500, 28, `P(A) = ${fmt(info.p, 3)}`, "lab-text lab-text-big", "end");
  out += urnDrawing(24, 48, info.n, info.rot);
  const red = Math.min(info.treffer, info.zuege);
  for (let i = 0; i < info.zuege; i++) out += circle(36 + i * 24, 214, 9, i < red ? "lab-ball-red" : "lab-ball-blue");
  out += text(24, 238, `A: genau ${info.treffer} ${info.treffer === 1 ? "rote Kugel" : "rote Kugeln"}`, "lab-text-small");
  const x = 168;
  const width = 300;
  out += text(x, 62, `günstige Auswahlen: ${fmt(info.guenstige, 0)}`, "lab-text-small");
  out += rect(x, 70, width, 14, "lab-bar-ghost");
  const good = info.moegliche > 0 ? (width * info.guenstige) / info.moegliche : 0;
  if (good > 0.5) out += rect(x, 70, good, 14, "lab-bar-a");
  out += text(x, 112, `mögliche Auswahlen: ${fmt(info.moegliche, 0)}`, "lab-text-small");
  out += rect(x, 120, width, 14, "lab-bar-ghost");
  if (info.moegliche > 0) out += rect(x, 120, width, 14, "lab-bar-b");
  out += text(x, 166, `P(A) = ${fmt(info.guenstige, 0)} : ${fmt(info.moegliche, 0)}`, "lab-text");
  out += text(x, 194, `= ${info.bruch}`, "lab-text lab-text-big");
  out += text(x, 224, "Ziehen ohne Zurücklegen, Reihenfolge egal", "lab-text-small");
  out += text(20, 300, info.hinweis, "lab-text-muted");
  out += close();
  return out;
}

// ─── Die Laborzeichnungen der Etappe ────────────────────────────────────────

export const KOMBINATORIK_VIEWS: Record<Stage8Kind, LabView> = {
  counting: { render: countingView },
  "variation-combination": { render: variationView },
  "comb-probability": { render: probabilityView },
};
