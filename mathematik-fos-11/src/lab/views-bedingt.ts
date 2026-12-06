import { fmt } from "../exercises/format";
import type { LabValues, Stage7Kind } from "../model/types";
import { close, open, rect, text, type LabView } from "./svg";

/**
 * Die Laborzeichnungen der Etappe 7 (bedingte Wahrscheinlichkeit,
 * Unabhängigkeit, Fehlinterpretationen) und die reinen Modellfunktionen,
 * die die Lektionen, ihre Aufgaben und die Zeichnungen gemeinsam nutzen.
 */

// ─── Modell: Vierfeldertafel ─────────────────────────────────────────────────

/** Die vier Felder einer Vierfeldertafel, in Prozent. */
export interface FourFieldTable {
  /** P(A ∩ B) */
  ab: number;
  /** P(A ∩ nicht B) */
  an: number;
  /** P(nicht A ∩ B) */
  nb: number;
  /** P(nicht A ∩ nicht B) */
  nn: number;
}

/** Die Tabelle des Labors, gelesen aus ihren vier Reglern (in Prozent). */
export function tableOf(values: LabValues): FourFieldTable {
  return { ab: values.ab, an: values.an, nb: values.nb, nn: values.nn };
}

/** Die Wahrscheinlichkeiten einer Tabelle, als Dezimalzahlen. */
export interface TableProbabilities {
  /** P(A) */
  pA: number;
  /** P(B) */
  pB: number;
  /** P(A ∩ B) */
  pAB: number;
  /** P_B(A) = P(A | B); null, wenn P(B) = 0. */
  pBA: number | null;
  /** P_A(B) = P(B | A); null, wenn P(A) = 0. */
  pAB_A: number | null;
  /** Die Summe der vier Anteile in Prozent. */
  sum: number;
}

/** Die drei Wahrscheinlichkeiten der Tafel und ihre Randsummen. */
export function tableProbabilities(values: LabValues): TableProbabilities {
  const t = tableOf(values);
  const pAB = t.ab / 100;
  const pA = (t.ab + t.an) / 100;
  const pB = (t.ab + t.nb) / 100;
  return {
    pA,
    pB,
    pAB,
    pBA: pB > 0 ? pAB / pB : null,
    pAB_A: pA > 0 ? pAB / pA : null,
    sum: t.ab + t.an + t.nb + t.nn,
  };
}

/** True, wenn die vier Anteile zusammen 100 % ergeben: die Tafel ist vollständig. */
export function tableComplete(values: LabValues): boolean {
  return Math.abs(tableProbabilities(values).sum - 100) < 1e-9;
}

/** Der Hinweis zur Tafel: 100 % oder ein fehlender Anteil. */
export function tableNote(values: LabValues): string {
  const sum = tableProbabilities(values).sum;
  if (Math.abs(sum - 100) < 1e-9) return "Die vier Anteile ergeben 100 %: die Tafel ist vollständig.";
  if (sum < 100) return `Die vier Anteile ergeben nur ${fmt(sum)} %: die Tafel ist unvollständig.`;
  return `Die vier Anteile ergeben ${fmt(sum)} %: eine Tafel muss 100 % ergeben.`;
}

// ─── Modell: Unabhängigkeit ─────────────────────────────────────────────────

/** Alles, was die Unabhängigkeitsprüfung braucht. */
export interface IndependenceInfo {
  /** P(A) */
  pA: number;
  /** P(B) */
  pB: number;
  /** P(A ∩ B) */
  pAB: number;
  /** P(A) · P(B) */
  product: number;
  /** P(A ∩ B) − P(A) · P(B) */
  diff: number;
  /** True, wenn die vier Anteile zusammen 100 % ergeben. */
  complete: boolean;
  /** Das Urteil des Vergleichs. */
  verdict: string;
}

/**
 * Die Unabhängigkeitsprüfung: A und B sind unabhängig, wenn P(A ∩ B) = P(A) · P(B)
 * gilt. In einer vollständigen Tafel ist genau dann Unabhängigkeit vorhanden.
 */
export function independenceInfo(values: LabValues): IndependenceInfo {
  const p = tableProbabilities(values);
  const product = p.pA * p.pB;
  const diff = p.pAB - product;
  const complete = tableComplete(values);
  const verdict = !complete
    ? "Die Tafel ist unvollständig: erst auf 100 % bringen."
    : Math.abs(diff) < 1e-9
      ? "unabhängig: P(A ∩ B) = P(A) · P(B)"
      : diff > 0
        ? "abhängig: A und B treten öfter zusammen auf als erwartet."
        : "abhängig: A und B treten seltener zusammen auf als erwartet.";
  return { pA: p.pA, pB: p.pB, pAB: p.pAB, product, diff, complete, verdict };
}

// ─── Modell: Simpson-Paradoxon ─────────────────────────────────────────────

/** Die festen Daten der erfundenen Studie im Labor „simpson“. */
export const SIMPSON_STUDY = {
  /** Erfolgsquote von A bei leichten Fällen. */
  aLeicht: 0.9,
  /** Erfolgsquote von A bei schweren Fällen. */
  aSchwer: 0.6,
  /** Erfolgsquote von B bei leichten Fällen. */
  bLeicht: 0.8,
  /** Erfolgsquote von B bei schweren Fällen. */
  bSchwer: 0.4,
} as const;

/** Alles, was das Labor „simpson“ berechnet. */
export interface SimpsonInfo {
  /** Anteil der schweren Fälle bei A (0 bis 1). */
  mixA: number;
  /** Anteil der schweren Fälle bei B (0 bis 1). */
  mixB: number;
  /** Die Gesamtquote von A. */
  quoteA: number;
  /** Die Gesamtquote von B. */
  quoteB: number;
  /** Die Zahl der Erfolge bei A. */
  erfolgeA: number;
  /** Die Zahl der Erfolge bei B. */
  erfolgeB: number;
  /** P_B(A) = P(Erfolg | schwerer Fall) in der Gruppe A. */
  pBA: number;
  /** P_A(B) = P(schwerer Fall | Erfolg) in der Gruppe A. */
  pAB: number;
  /** Das Urteil: Paradox oder kein Paradox. */
  verdict: string;
}

/**
 * Die Studie: Behandlung A und Behandlung B, jede mit leichten und schweren
 * Fällen. Die Erfolgsquoten sind fest, der Anteil der schweren Fälle und die
 * Fallzahlen sind die Regler.
 */
export function simpsonInfo(values: LabValues): SimpsonInfo {
  const mixA = values.mixA / 100;
  const mixB = values.mixB / 100;
  const nA = values.nA;
  const nB = values.nB;
  const quoteA = (1 - mixA) * SIMPSON_STUDY.aLeicht + mixA * SIMPSON_STUDY.aSchwer;
  const quoteB = (1 - mixB) * SIMPSON_STUDY.bLeicht + mixB * SIMPSON_STUDY.bSchwer;
  const quoteAParte = quoteA > 0 ? (mixA * SIMPSON_STUDY.aSchwer) / quoteA : 0;
  const paradox =
    quoteA < quoteB && SIMPSON_STUDY.aLeicht > SIMPSON_STUDY.bLeicht && SIMPSON_STUDY.aSchwer > SIMPSON_STUDY.bSchwer;
  const verdict = paradox
    ? "Simpson-Paradoxon: A ist in beiden Gruppen besser, hat aber insgesamt die kleinere Quote."
    : Math.abs(quoteA - quoteB) < 1e-9
      ? "Beide Behandlungen haben dieselbe Gesamtquote."
      : quoteA > quoteB
        ? "A hat auch insgesamt die höhere Quote."
        : "B hat insgesamt die höhere Quote.";
  return {
    mixA,
    mixB,
    quoteA,
    quoteB,
    erfolgeA: nA * quoteA,
    erfolgeB: nB * quoteB,
    pBA: SIMPSON_STUDY.aSchwer,
    pAB: quoteAParte,
    verdict,
  };
}

// ─── Zeichnungen: Bausteine ─────────────────────────────────────────────────

/** Der Rahmen der Vierfeldertafel in der Zeichnung. */
const CELL = { x0: 76, y0: 78, cw: 128, ch: 78 };

/** Die Breite, die 100 % Anteil in den Balken der Zeichnung bedeuten. */
const SCALE = 148;

/**
 * Die Vierfeldertafel: jedes Feld zeigt seinen Anteil als Zahl und als
 * Balken. Der Rahmen des Bildes ist immer 520 × 340.
 */
function fourFieldTable(values: LabValues): string {
  const t = tableOf(values);
  const cells: Array<{ x: number; y: number; value: number; label: string; cls: string }> = [
    { x: CELL.x0, y: CELL.y0, value: t.ab, label: "A ∩ B", cls: "lab-fill-a" },
    { x: CELL.x0 + CELL.cw, y: CELL.y0, value: t.an, label: "A ∩ nicht B", cls: "lab-fill-a" },
    { x: CELL.x0, y: CELL.y0 + CELL.ch, value: t.nb, label: "nicht A ∩ B", cls: "lab-fill-b" },
    { x: CELL.x0 + CELL.cw, y: CELL.y0 + CELL.ch, value: t.nn, label: "nicht A ∩ nicht B", cls: "lab-fill-b" },
  ];
  let out = text(CELL.x0 + CELL.cw / 2, CELL.y0 - 14, "B", "lab-text lab-text-b", "middle");
  out += text(CELL.x0 + CELL.cw * 1.5, CELL.y0 - 14, "nicht B", "lab-text lab-text-b", "middle");
  out += text(CELL.x0 - 8, CELL.y0 + CELL.ch / 2 + 4, "A", "lab-text lab-text-a", "end");
  out += text(CELL.x0 - 8, CELL.y0 + CELL.ch * 1.5 + 4, "nicht A", "lab-text lab-text-a", "end");
  for (const cell of cells) {
    out += rect(cell.x + 2, cell.y + 2, CELL.cw - 4, CELL.ch - 4, "lab-cell");
    out += text(cell.x + 10, cell.y + 18, cell.label, "lab-text-small");
    out += text(cell.x + 10, cell.y + 40, `${fmt(cell.value)} %`, "lab-text lab-text-big");
    out += rect(cell.x + 10, cell.y + 48, CELL.cw - 20, 10, "lab-bar-ghost");
    const width = ((CELL.cw - 20) * Math.min(100, Math.max(0, cell.value))) / 100;
    if (width > 0.5) out += rect(cell.x + 10, cell.y + 48, width, 10, cell.cls);
  }
  return out;
}

/**
 * Ein Balken mit zwei Teilen: der erste Teil in der Farbe, der zweite im
 * Rest. Die Längen der Teile werden in Prozent des Ganzen angegeben.
 */
function twoPartBar(x: number, y: number, first: number, second: number, cls: string): string {
  const a = Math.max(0, Math.min(100, first));
  const b = Math.max(0, Math.min(100, second));
  const widthA = (SCALE * a) / 100;
  const widthB = (SCALE * b) / 100;
  let out = rect(x, y, widthA + widthB, 14, "lab-bar-ghost");
  if (widthA > 0.5) out += rect(x, y, widthA, 14, cls);
  return out;
}

// ─── 7.1 Bedingte Wahrscheinlichkeit ───────────────────────────────────────

/** Labor „conditional“: die Tafel und P_B(A) als Anteil der B-Spalte. */
function conditionalView(values: LabValues): string {
  const t = tableOf(values);
  const p = tableProbabilities(values);
  const px = 352;
  let out = open("Vierfeldertafel: die bedingte Wahrscheinlichkeit P_B(A) als Anteil der Spalte B");
  out += text(20, 26, "Vierfeldertafel", "lab-text lab-text-big");
  out += fourFieldTable(values);
  out += text(px, 26, "Die Bedingung B", "lab-text lab-text-big");
  out += text(px, 52, `B-Spalte: P(B) = ${fmt(p.pB * 100)} %`, "lab-text-small");
  out += twoPartBar(px, 60, t.ab, t.nb, "lab-bar-a");
  out += text(px, 96, `A-Zeile: P(A) = ${fmt(p.pA * 100)} %`, "lab-text-small");
  out += twoPartBar(px, 104, t.ab, t.an, "lab-bar-a");
  out += text(px, 146, "P_B(A) = P(A ∩ B) : P(B)", "lab-text-small");
  out += text(px, 170, p.pBA === null ? "P_B(A) ist nicht definiert" : `P_B(A) = ${fmt(p.pBA, 3)}`, "lab-text lab-text-big");
  out += text(px, 196, `P(A ∩ B) = ${fmt(t.ab)} %`, "lab-text-small");
  out += text(px, 218, `P(B) = ${fmt(t.ab + t.nb)} %`, "lab-text-small");
  if (p.pBA === null) {
    out += text(px, 250, "P(B) = 0: unter der Bedingung B", "lab-text-muted");
    out += text(px, 270, "gibt es keine Fälle, also keine", "lab-text-muted");
    out += text(px, 290, "bedingte Wahrscheinlichkeit.", "lab-text-muted");
  } else if (p.pBA < p.pA - 1e-9) {
    out += text(px, 250, "B senkt die Wahrscheinlichkeit", "lab-text lab-text-bad");
    out += text(px, 270, "für A: P_B(A) ist kleiner", "lab-text lab-text-bad");
    out += text(px, 290, "als P(A).", "lab-text lab-text-bad");
  } else if (p.pBA > p.pA + 1e-9) {
    out += text(px, 250, "B hebt die Wahrscheinlichkeit", "lab-text lab-text-ok");
    out += text(px, 270, "für A: P_B(A) ist größer", "lab-text lab-text-ok");
    out += text(px, 290, "als P(A).", "lab-text lab-text-ok");
  } else {
    out += text(px, 250, "B ändert nichts an der", "lab-text lab-text-ok");
    out += text(px, 270, "Wahrscheinlichkeit für A:", "lab-text lab-text-ok");
    out += text(px, 290, "P_B(A) = P(A).", "lab-text lab-text-ok");
  }
  out += close();
  return out;
}

// ─── 7.2 Die drei Wahrscheinlichkeiten ──────────────────────────────────────

/** Labor „three-probs“: dieselbe Tafel, drei verschiedene Anteile. */
function threeProbsView(values: LabValues): string {
  const t = tableOf(values);
  const p = tableProbabilities(values);
  const px = 340;
  let out = open("Vierfeldertafel: P_B(A), P_A(B) und P(A ∩ B) sind drei verschiedene Anteile");
  out += text(20, 26, "Drei Anteile", "lab-text lab-text-big");
  out += fourFieldTable(values);
  out += text(px, 26, "Das Feld A ∩ B", "lab-text lab-text-big");
  out += text(px, 52, "1. P_B(A) = P(A | B)", "lab-text lab-text-c");
  out += text(px, 70, `B-Spalte: ${fmt(t.ab + t.nb)} %`, "lab-text-small");
  out += twoPartBar(px, 78, t.ab, t.nb, "lab-bar-c");
  out += text(px, 110, p.pBA === null ? "nicht definiert" : `P_B(A) = ${fmt(p.pBA, 3)}`, "lab-text lab-text-big");
  out += text(px, 140, "2. P_A(B) = P(B | A)", "lab-text lab-text-a");
  out += text(px, 158, `A-Zeile: ${fmt(t.ab + t.an)} %`, "lab-text-small");
  out += twoPartBar(px, 166, t.ab, t.an, "lab-bar-a");
  out += text(px, 198, p.pAB_A === null ? "nicht definiert" : `P_A(B) = ${fmt(p.pAB_A, 3)}`, "lab-text lab-text-big");
  out += text(px, 228, "3. P(A ∩ B)", "lab-text lab-text-b");
  out += text(px, 246, `alle Felder: ${fmt(p.sum)} %`, "lab-text-small");
  out += rect(px, 254, SCALE, 14, "lab-bar-ghost");
  const width = Math.min(SCALE, (SCALE * t.ab) / 100);
  if (width > 0.5) out += rect(px, 254, width, 14, "lab-bar-b");
  out += text(px, 286, `P(A ∩ B) = ${fmt(p.pAB, 3)}`, "lab-text lab-text-big");
  out += close();
  return out;
}

// ─── 7.3 Unabhängigkeit ─────────────────────────────────────────────────────

/** Labor „independence“: P(A ∩ B) gegen P(A) · P(B). */
function independenceView(values: LabValues): string {
  const p = tableProbabilities(values);
  const info = independenceInfo(values);
  const px = 352;
  let out = open("Vierfeldertafel: Unabhängigkeit von A und B");
  out += text(20, 26, "Unabhängigkeit?", "lab-text lab-text-big");
  out += fourFieldTable(values);
  out += text(px, 26, "Der Vergleich", "lab-text lab-text-big");
  out += text(px, 52, `P(A) = ${fmt(p.pA, 3)}   P(B) = ${fmt(p.pB, 3)}`, "lab-text-small");
  out += text(px, 76, "P(A ∩ B)", "lab-text-small");
  out += rect(px, 84, SCALE, 14, "lab-bar-ghost");
  const widthAB = Math.min(SCALE, SCALE * p.pAB);
  if (widthAB > 0.5) out += rect(px, 84, widthAB, 14, "lab-bar-a");
  out += text(px, 116, `= ${fmt(p.pAB, 3)}`, "lab-text lab-text-big");
  out += text(px, 140, "P(A) · P(B)", "lab-text-small");
  out += rect(px, 148, SCALE, 14, "lab-bar-ghost");
  const widthProduct = Math.min(SCALE, SCALE * info.product);
  if (widthProduct > 0.5) out += rect(px, 148, widthProduct, 14, "lab-bar-b");
  out += text(px, 180, `= ${fmt(info.product, 3)}`, "lab-text lab-text-big");
  out += text(px, 204, `Differenz: ${fmt(info.diff, 3)}`, "lab-text-small");
  const good = info.complete && Math.abs(info.diff) < 1e-9;
  out += text(
    px,
    232,
    good ? "A und B sind unabhängig." : info.complete ? "A und B sind abhängig." : "Tafel unvollständig.",
    good ? "lab-text lab-text-ok" : "lab-text lab-text-bad",
  );
  out += text(px, 256, good ? "P_B(A) = P(A)" : "P_B(A) ist nicht gleich P(A)", "lab-text-small");
  out += text(px, 282, `Summe der vier Anteile: ${fmt(p.sum)} %`, "lab-text-small");
  out += close();
  return out;
}

// ─── 7.4 Simpson-Paradoxon ──────────────────────────────────────────────────

/** Die Zeichnung einer Behandlung: Fälle nach Schweregrad, Quote und Erfolge. */
function treatmentColumn(info: SimpsonInfo, values: LabValues, which: "A" | "B", x0: number): string {
  const study = SIMPSON_STUDY;
  const mix = which === "A" ? info.mixA : info.mixB;
  const n = which === "A" ? values.nA : values.nB;
  const quote = which === "A" ? info.quoteA : info.quoteB;
  const leicht = n * (1 - mix);
  const schwer = n * mix;
  const quoteLeicht = which === "A" ? study.aLeicht : study.bLeicht;
  const quoteSchwer = which === "A" ? study.aSchwer : study.bSchwer;
  const barX = x0 + 14;
  const barBottom = 240;
  const height = (180 * Math.min(n, 300)) / 300;
  const heightSchwer = height * mix;
  let out = text(
    x0 + 64,
    74,
    `Behandlung ${which}`,
    which === "A" ? "lab-text lab-text-a lab-text-big" : "lab-text lab-text-b lab-text-big",
  );
  out += rect(barX, barBottom - height, 40, height, "lab-cell");
  const heightLeicht = height - heightSchwer;
  if (heightLeicht > 0.5) out += rect(barX, barBottom - heightLeicht, 40, heightLeicht, "lab-bar-ghost");
  if (heightSchwer > 0.5) out += rect(barX, barBottom - height, 40, heightSchwer, "lab-fill-c");
  out += text(barX + 20, barBottom + 16, "Fälle", "lab-text-small", "middle");
  out += text(x0 + 64, 100, `${fmt(n)} Fälle gesamt`, "lab-text");
  out += text(x0 + 64, 122, `leicht ${fmt(leicht)} · ${fmt(quoteLeicht * 100)} %`, "lab-text-small");
  out += text(x0 + 64, 142, `schwer ${fmt(schwer)} · ${fmt(quoteSchwer * 100)} %`, "lab-text-small");
  out += text(x0 + 64, 164, "Quote gesamt", "lab-text-small");
  out += text(x0 + 64, 186, `${fmt(quote * 100)} %`, "lab-text lab-text-big");
  out += text(x0 + 64, 208, `Erfolge: ${fmt(which === "A" ? info.erfolgeA : info.erfolgeB, 1)}`, "lab-text-small");
  out += rect(x0 + 64, 216, 140, 12, "lab-bar-ghost");
  const width = Math.max(0, Math.min(140, 140 * quote));
  if (width > 0.5) out += rect(x0 + 64, 216, width, 12, which === "A" ? "lab-bar-a" : "lab-bar-b");
  return out;
}

/** Labor „simpson“: zwei Behandlungen, zwei Gruppen von Fällen, eine Gesamtquote. */
function simpsonView(values: LabValues): string {
  const info = simpsonInfo(values);
  const paradox = info.verdict.startsWith("Simpson");
  let out = open("Simpson-Paradoxon: zwei Behandlungen, zwei Gruppen von Fällen, zwei Gesamtquoten");
  out += text(20, 26, "Zwei Behandlungen, zwei Gruppen", "lab-text lab-text-big");
  out += treatmentColumn(info, values, "A", 24);
  out += treatmentColumn(info, values, "B", 274);
  out += text(
    260,
    286,
    paradox ? "Simpson-Paradoxon: A ist in beiden Gruppen besser," : "Kein Paradox",
    paradox ? "lab-text lab-text-bad" : "lab-text",
    "middle",
  );
  out += text(
    260,
    308,
    paradox ? "hat aber insgesamt die kleinere Quote." : info.verdict,
    paradox ? "lab-text lab-text-bad" : "lab-text",
    "middle",
  );
  out += close();
  return out;
}

// ─── Die Laborzeichnungen der Etappe ────────────────────────────────────────

export const BEDINGT_VIEWS: Record<Stage7Kind, LabView> = {
  conditional: { render: conditionalView },
  "three-probs": { render: threeProbsView },
  independence: { render: independenceView },
  simpson: { render: simpsonView },
};
