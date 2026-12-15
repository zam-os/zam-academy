/**
 * Pure computational models for Informatik 12 Berufsoberschule (Bayern).
 * Used both by interactive SVG labs and by exercise generators, and verified
 * directly by unit tests.
 */

// ─── 1 · Relationale Datenbanken & SQL ──────────────────────────────────────

export interface OrderRecord {
  id: number;
  kunde: string;
  ort: string;
  artikel: string;
  kategorie: string;
  menge: number;
  preis: number;
}

export const SAMPLE_ORDERS: readonly OrderRecord[] = [
  { id: 101, kunde: "Berger GmbH", ort: "München", artikel: "Switch 24P", kategorie: "Netzwerk", menge: 2, preis: 180 },
  { id: 102, kunde: "Kramer OHG", ort: "Augsburg", artikel: "SSD 1 TB", kategorie: "Speicher", menge: 5, preis: 90 },
  { id: 103, kunde: "Berger GmbH", ort: "München", artikel: "Patchkabel", kategorie: "Netzwerk", menge: 12, preis: 8 },
  { id: 104, kunde: "Linde AG", ort: "Nürnberg", artikel: "Monitor 27\"", kategorie: "Anzeige", menge: 3, preis: 260 },
  { id: 105, kunde: "Kramer OHG", ort: "Augsburg", artikel: "Switch 24P", kategorie: "Netzwerk", menge: 1, preis: 180 },
  { id: 106, kunde: "Weber KG", ort: "München", artikel: "SSD 1 TB", kategorie: "Speicher", menge: 4, preis: 90 },
];

export function filterOrders(
  records: readonly OrderRecord[],
  opts: { ort?: string; minUmsatz?: number; kategorie?: string },
): OrderRecord[] {
  return records.filter((r) => {
    if (opts.ort && r.ort !== opts.ort) return false;
    if (opts.kategorie && r.kategorie !== opts.kategorie) return false;
    if (opts.minUmsatz !== undefined && r.menge * r.preis < opts.minUmsatz) return false;
    return true;
  });
}

export function groupOrderRevenue(
  records: readonly OrderRecord[],
  by: "ort" | "kategorie" | "kunde",
): Array<{ group: string; count: number; total: number; avg: number }> {
  const map = new Map<string, { count: number; total: number }>();
  for (const r of records) {
    const key = r[by];
    const cur = map.get(key) ?? { count: 0, total: 0 };
    cur.count += 1;
    cur.total += r.menge * r.preis;
    map.set(key, cur);
  }
  return [...map.entries()]
    .map(([group, { count, total }]) => ({
      group,
      count,
      total,
      avg: Math.round((total / count) * 100) / 100,
    }))
    .sort((a, b) => b.total - a.total);
}

/** Counts redundant customer-address copies in a flat table vs normalized schema. */
export function redundancyStats(ordersPerCustomer: number, customers: number): {
  flatAddressCells: number;
  normalizedAddressCells: number;
  savedPercent: number;
} {
  const totalOrders = ordersPerCustomer * customers;
  const flatAddressCells = totalOrders * 2; // e.g. Kundenname + Ort repeated on every order
  const normalizedAddressCells = customers * 2;
  const savedPercent =
    flatAddressCells > 0
      ? Math.round(((flatAddressCells - normalizedAddressCells) / flatAddressCells) * 100)
      : 0;
  return { flatAddressCells, normalizedAddressCells, savedPercent };
}

// ─── 2 · Softwareentwicklung & Schleifen ────────────────────────────────────

export function compoundInterest(capital: number, ratePercent: number, years: number): number {
  return Math.round(capital * (1 + ratePercent / 100) ** years * 100) / 100;
}

export function quadraticDiscriminant(a: number, b: number, c: number): {
  d: number;
  solutionCount: 0 | 1 | 2;
} {
  const d = b * b - 4 * a * c;
  if (d > 0) return { d, solutionCount: 2 };
  if (d === 0) return { d, solutionCount: 1 };
  return { d, solutionCount: 0 };
}

export function sumLoopTrace(start: number, end: number, step: number): {
  iterations: number;
  sum: number;
  values: number[];
} {
  const values: number[] = [];
  const safeStep = Math.max(1, Math.round(step));
  let sum = 0;
  for (let i = start; i <= end && values.length < 30; i += safeStep) {
    values.push(i);
    sum += i;
  }
  return { iterations: values.length, sum, values };
}

// ─── 3 · Netzwerke & Energiebilanz ──────────────────────────────────────────

export function topologyEdgeCount(topology: "bus" | "stern" | "baum" | "masche", nodes: number): number {
  const n = Math.max(2, Math.round(nodes));
  if (topology === "masche") return (n * (n - 1)) / 2;
  if (topology === "stern" || topology === "baum") return n - 1;
  return 1; // shared bus trunk
}

export function networkAnnualEnergyKwh(
  deviceWatts: number,
  deviceCount: number,
  hoursPerDay: number,
  daysPerYear = 365,
): number {
  return Math.round((deviceWatts * deviceCount * hoursPerDay * daysPerYear) / 1000 * 10) / 10;
}

// ─── 4 · Visualisierung & Histogramm ────────────────────────────────────────

export function buildHistogram(
  values: readonly number[],
  min: number,
  max: number,
  binWidth: number,
): Array<{ from: number; to: number; count: number }> {
  const bins: Array<{ from: number; to: number; count: number }> = [];
  const width = Math.max(1, binWidth);
  for (let start = min; start < max; start += width) {
    const end = Math.min(max, start + width);
    const isLast = end >= max;
    const count = values.filter((v) =>
      isLast ? v >= start && v <= end : v >= start && v < end,
    ).length;
    bins.push({ from: start, to: end, count });
  }
  return bins;
}

// ─── 5 · Softwareergonomie & WCAG-Kontrast ──────────────────────────────────

/** Relative luminance of a grayscale channel value 0..255 per WCAG 2.1. */
export function relativeLuminanceGray(channel: number): number {
  const s = Math.max(0, Math.min(255, channel)) / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function wcagContrastRatio(fgGray: number, bgGray: number): number {
  const l1 = relativeLuminanceGray(fgGray);
  const l2 = relativeLuminanceGray(bgGray);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

// ─── 6 · Modellbildung & Simulation ─────────────────────────────────────────

export function simulateSeries(
  mode: "zins" | "begrenzt" | "raeuber" | "fall",
  param: number,
  steps: number,
): { points: number[]; secondary?: number[]; label: string } {
  const n = Math.max(2, Math.min(20, Math.round(steps)));
  if (mode === "zins") {
    // param = annual interest rate in % (1..15)
    const points: number[] = [];
    let k = 1000;
    for (let t = 0; t <= n; t++) {
      points.push(Math.round(k * 10) / 10);
      k *= 1 + param / 100;
    }
    return { points, label: "Exponentielles Wachstum (Zinseszins)" };
  }
  if (mode === "begrenzt") {
    // param = growth factor k in % (10..60), capacity S = 1000
    const S = 1000;
    const k = param / 100;
    const points: number[] = [];
    let b = 100;
    for (let t = 0; t <= n; t++) {
      points.push(Math.round(b * 10) / 10);
      b += k * (S - b);
    }
    return { points, label: "Begrenztes Wachstum (Sättigung)" };
  }
  if (mode === "raeuber") {
    // Discrete Lotka-Volterra-like educational oscillation
    const points: number[] = [];
    const secondary: number[] = [];
    let prey = 120;
    let pred = 30;
    const dt = 0.25;
    const alpha = 0.4 + param * 0.02;
    const beta = 0.012;
    const delta = 0.008;
    const gamma = 0.5;
    for (let t = 0; t <= n; t++) {
      points.push(Math.round(prey));
      secondary.push(Math.round(pred));
      const dPrey = (alpha * prey - beta * prey * pred) * dt;
      const dPred = (delta * prey * pred - gamma * pred) * dt;
      prey = Math.max(5, Math.min(400, prey + dPrey));
      pred = Math.max(3, Math.min(250, pred + dPred));
    }
    return { points, secondary, label: "Räuber-Beute-Schwingung" };
  }
  // Free fall: s(t) = 0.5 * g * t^2, param = gravity scaled (e.g., 9.81 or Moon 1.62)
  const g = param;
  const points: number[] = [];
  for (let t = 0; t <= n; t++) {
    points.push(Math.round(0.5 * g * t * t * 10) / 10);
  }
  return { points, label: "Freier Fall (quadratisch)" };
}

// ─── 7 · ERP & MRP (Material- und Produktionswirtschaft) ────────────────────

export function mrpNetRequirement(
  grossDemand: number,
  stockOnHand: number,
  openOrders: number,
  safetyStock: number,
): number {
  return Math.max(0, grossDemand + safetyStock - stockOnHand - openOrders);
}

export function erpInvoiceGross(netAmount: number, vatPercent = 19): {
  net: number;
  vat: number;
  gross: number;
} {
  const net = Math.round(netAmount * 100) / 100;
  const vat = Math.round(net * (vatPercent / 100) * 100) / 100;
  return { net, vat, gross: Math.round((net + vat) * 100) / 100 };
}

// ─── 8 · IT-Projekt & Gantt / Kritischer Pfad ───────────────────────────────

export interface GanttTask {
  name: string;
  start: number;
  duration: number;
  critical: boolean;
}

export function computeProjectSchedule(
  analyseWeeks: number,
  entwurfWeeks: number,
  backendWeeks: number,
  frontendWeeks: number,
  testWeeks: number,
): { tasks: GanttTask[]; totalWeeks: number; bufferWeeks: number } {
  const sAnalyse = 0;
  const sEntwurf = sAnalyse + analyseWeeks;
  const sBuild = sEntwurf + entwurfWeeks;
  const buildMax = Math.max(backendWeeks, frontendWeeks);
  const sTest = sBuild + buildMax;
  const totalWeeks = sTest + testWeeks;
  const bufferWeeks = Math.abs(backendWeeks - frontendWeeks);
  const tasks: GanttTask[] = [
    { name: "1. Analyse", start: sAnalyse, duration: analyseWeeks, critical: true },
    { name: "2. Entwurf", start: sEntwurf, duration: entwurfWeeks, critical: true },
    { name: "3a. Datenbank/Logik", start: sBuild, duration: backendWeeks, critical: backendWeeks >= frontendWeeks },
    { name: "3b. Oberfläche", start: sBuild, duration: frontendWeeks, critical: frontendWeeks >= backendWeeks },
    { name: "4. Test & Abnahme", start: sTest, duration: testWeeks, critical: true },
  ];
  return { tasks, totalWeeks, bufferWeeks };
}
