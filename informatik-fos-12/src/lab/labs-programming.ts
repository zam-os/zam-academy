import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { lines, plot, struktogramm, table, wrapLines, type Block } from "./draw";
import { circle, line, open, text } from "./svg";

/*
 * Workshops with a model of their own for Grundlagen der Softwareentwicklung:
 * the branches of a program that solves a quadratic equation, and a loop
 * that compounds interest until a target is reached.
 */

// ─── Quadratische Gleichung ──────────────────────────────────────────────

export function diskriminante(a: number, b: number, c: number): number {
  return b * b - 4 * a * c;
}

/** Which branch of the program runs: linear, two, one or no solution. */
export function zweig(v: LabValues): "linear" | "zwei" | "eine" | "keine" {
  if (v.a === 0) return "linear";
  const d = diskriminante(v.a, v.b, v.c);
  return d > 0 ? "zwei" : d === 0 ? "eine" : "keine";
}

function loesungen(v: LabValues): string {
  const z = zweig(v);
  if (z === "linear") return v.b === 0 ? "a = 0 und b = 0: keine quadratische und keine lineare Gleichung" : `a = 0: lineare Gleichung, x = ${fmt(-v.c / v.b, 2)}`;
  const d = diskriminante(v.a, v.b, v.c);
  if (z === "keine") return `D = ${fmt(d, 0)} < 0: keine reelle Lösung`;
  if (z === "eine") return `D = 0: genau eine Lösung x = ${fmt(-v.b / (2 * v.a), 2)}`;
  const x1 = (-v.b + Math.sqrt(d)) / (2 * v.a);
  const x2 = (-v.b - Math.sqrt(d)) / (2 * v.a);
  return `D = ${fmt(d, 0)} > 0: x₁ = ${fmt(Math.min(x1, x2), 2)}, x₂ = ${fmt(Math.max(x1, x2), 2)}`;
}

export function quadratLab(): LabDefinition {
  return {
    kind: "fi12-verzweigung",
    title: "Werkstatt: Welcher Zweig läuft?",
    intro: "Das Programm löst a · x² + b · x + c = 0. Stelle a, b und c ein und verfolge, welcher Zweig des Struktogramms ausgeführt wird.",
    params: [
      { type: "range", key: "a", label: "a", unit: "", min: -3, max: 3, step: 1, value: 0 },
      { type: "range", key: "b", label: "b", unit: "", min: -6, max: 6, step: 1, value: 2 },
      { type: "range", key: "c", label: "c", unit: "", min: -6, max: 6, step: 1, value: -4 },
    ],
    readouts: [
      { key: "result", label: "Ausgabe", emphasis: true, compute: (v) => loesungen(v) },
    ],
    goals: [
      { id: "zwei", text: "Stelle eine quadratische Gleichung mit zwei Lösungen ein.", check: (v) => zweig(v) === "zwei" },
      { id: "eine", text: "Stelle eine quadratische Gleichung mit genau einer Lösung ein (D = 0).", check: (v) => zweig(v) === "eine" },
      { id: "keine", text: "Stelle eine quadratische Gleichung ohne reelle Lösung ein.", check: (v) => zweig(v) === "keine" },
    ],
    witnesses: { zwei: { a: 1, b: 0, c: -4 }, eine: { a: 1, b: 2, c: 1 }, keine: { a: 1, b: 0, c: 1 } },
    view: {
      render(v) {
        const z = zweig(v);
        const d = diskriminante(v.a, v.b, v.c);
        let svg = open(`a = ${fmt(v.a, 0)}, b = ${fmt(v.b, 0)}, c = ${fmt(v.c, 0)}. ${loesungen(v)}`);
        const blocks: Block[] = [
          { kind: "do", text: "Eingabe a, b, c", on: true },
          {
            kind: "if", test: "a = 0 ?", share: 0.28, on: z === "linear" ? "yes" : "no",
            yes: [{ kind: "do", text: "lineare Gl.", on: z === "linear" }],
            no: [
              { kind: "do", text: "D ← b² − 4ac", on: z !== "linear" },
              {
                kind: "if", test: "D > 0 ?", share: 0.36, on: z === "zwei" ? "yes" : z === "linear" ? undefined : "no",
                yes: [{ kind: "do", text: "2 Lösungen", on: z === "zwei" }],
                no: [{
                  kind: "if", test: "D = 0 ?", on: z === "eine" ? "yes" : z === "keine" ? "no" : undefined,
                  yes: [{ kind: "do", text: "1 Lösung", on: z === "eine" }],
                  no: [{ kind: "do", text: "keine", on: z === "keine" }],
                }],
              },
            ],
          },
        ];
        svg += struktogramm(16, 8, 488, blocks);
        // Parabola below the Struktogramm.
        const f = (x: number) => v.a * x * x + v.b * x + v.c;
        const pts: Array<[number, number]> = [];
        for (let x = -6; x <= 6.001; x += 0.25) pts.push([x + 6, f(x) + 20]);
        svg += plot(40, 196, 240, 120, [{ points: pts, cls: "lab-curve" }], 12, 40, { x: "x", y: "y" });
        svg += line(40, 256, 280, 256, "lab-axis");
        if (z !== "linear" && d >= 0) {
          const xs = d === 0 ? [-v.b / (2 * v.a)] : [(-v.b + Math.sqrt(d)) / (2 * v.a), (-v.b - Math.sqrt(d)) / (2 * v.a)];
          xs.filter((x) => x >= -6 && x <= 6).forEach((x) => { svg += circle(40 + ((x + 6) / 12) * 240, 256, 5, "lab-point-ok"); });
        }
        svg += text(300, 214, z === "linear" ? "a = 0: keine Parabel" : `D = b² − 4ac = ${fmt(d, 0)}`, "lab-text-small lab-text-strong");
        svg += lines(300, 236, wrapLines(loesungen(v), 32));
        return svg + "</svg>";
      },
    },
  };
}

// ─── Zinseszins-Schleife ─────────────────────────────────────────────────

export const FAKTOREN = [1.5, 2, 3];

/** The number of loop passes until the capital reaches start · factor. */
export function durchlaeufe(p: number, faktor: number): number {
  let k = 1000;
  let n = 0;
  while (k < 1000 * faktor) {
    k *= 1 + p / 100;
    n += 1;
  }
  return n;
}

export function kapital(p: number, n: number): number {
  return 1000 * (1 + p / 100) ** n;
}

export function schleifeLab(): LabDefinition {
  return {
    kind: "fi12-schleifen",
    title: "Werkstatt: Die Zinseszins-Schleife",
    intro: "Kopfgesteuerte Schleife: solange kapital < ziel, verzinse und zähle die Jahre. Wähle Zinssatz und Ziel; schalte mit „Durchlauf“ Jahr für Jahr weiter.",
    params: [
      { type: "range", key: "p", label: "Zinssatz", unit: "%", min: 1, max: 10, step: 1, value: 3 },
      { type: "choice", key: "faktor", label: "Ziel", value: 1, options: FAKTOREN.map((f, value) => ({ value, label: `${fmt(1000 * f, 0)} € (das ${fmt(f, 1)}-Fache)` })) },
      { type: "range", key: "n", label: "Durchläufe", unit: "", min: 0, max: 45, step: 1, value: 0 },
    ],
    actions: [
      { id: "durchlauf", label: "▶ Durchlauf", apply: (v) => (kapital(v.p, v.n) < 1000 * FAKTOREN[v.faktor] ? { ...v, n: v.n + 1 } : v) },
      { id: "neu", label: "↺ Jahr 0", apply: (v) => ({ ...v, n: 0 }) },
    ],
    readouts: [
      {
        key: "result",
        label: "Zustand",
        emphasis: true,
        compute: (v) => {
          const k = kapital(v.p, v.n);
          const ziel = 1000 * FAKTOREN[v.faktor];
          const stop = durchlaeufe(v.p, FAKTOREN[v.faktor]);
          if (v.n > stop) return `Zu weit: Die Schleife hätte nach ${stop} Durchläufen abgebrochen.`;
          return `jahre = ${v.n}, kapital = ${fmt(k, 2)} €; Bedingung kapital < ${fmt(ziel, 0)} ist ${k < ziel ? "wahr: weiter" : "falsch: Abbruch"}`;
        },
      },
    ],
    goals: [
      { id: "doppelt", text: "Bei 5 %: Lass die Schleife bis zur Verdopplung laufen und stoppe genau beim Abbruch.", check: (v) => v.p === 5 && v.faktor === 1 && v.n === durchlaeufe(5, 2) },
      { id: "zehn", text: "Finde den Zinssatz, bei dem die Verdopplungsschleife nach genau 10 Durchläufen abbricht, und stoppe dort.", check: (v) => v.faktor === 1 && v.n === 10 && durchlaeufe(v.p, 2) === 10 },
      { id: "drei", text: "Bei 10 %: Wie viele Durchläufe braucht die Verdreifachung? Stoppe genau beim Abbruch.", check: (v) => v.p === 10 && v.faktor === 2 && v.n === durchlaeufe(10, 3) },
    ],
    witnesses: { doppelt: { p: 5, faktor: 1, n: 15 }, zehn: { p: 8, faktor: 1, n: 10 }, drei: { p: 10, faktor: 2, n: 12 } },
    view: {
      render(v) {
        const ziel = 1000 * FAKTOREN[v.faktor];
        const k = kapital(v.p, v.n);
        const laeuft = k < ziel;
        let svg = open(`Zinseszins-Schleife, ${v.p} %, Jahr ${v.n}, Kapital ${fmt(k, 2)} €.`);
        svg += struktogramm(16, 10, 240, [
          { kind: "do", text: "kapital ← 1000; jahre ← 0", on: v.n === 0 },
          { kind: "loop", head: `solange kapital < ${fmt(ziel, 0)}`, on: laeuft, body: [
            { kind: "do", text: `kapital ← kapital · ${fmt(1 + v.p / 100, 2)}`, on: laeuft && v.n > 0 },
            { kind: "do", text: "jahre ← jahre + 1", on: laeuft && v.n > 0 },
          ] },
          { kind: "do", text: "Ausgabe jahre", on: !laeuft },
        ]);
        const first = Math.max(0, v.n - 4);
        const rows = Array.from({ length: Math.min(5, v.n + 1) }, (_, i) => first + i).map((n) => [String(n), fmt(kapital(v.p, n), 2), kapital(v.p, n) < ziel ? "wahr" : "falsch"]);
        svg += table(270, 10, "Ablaufprotokoll", ["jahre", "kapital", "Bedingung"], rows, { widths: [56, 90, 84], mark: rows.length ? [[rows.length - 1, 0], [rows.length - 1, 1]] : [], bad: rows.flatMap((r, i) => (r[2] === "falsch" ? [[i, 2] as [number, number]] : [])) });
        const maxN = Math.max(15, durchlaeufe(v.p, FAKTOREN[v.faktor]) + 2);
        svg += plot(50, 170, 440, 120, [{ points: Array.from({ length: maxN + 1 }, (_, n) => [n, kapital(v.p, n)] as [number, number]), cls: "lab-curve" }], maxN, ziel * 1.3, { x: "Jahre", y: "Kapital" });
        svg += line(50, 170 + 120 - (ziel / (ziel * 1.3)) * 120, 490, 170 + 120 - (ziel / (ziel * 1.3)) * 120, "lab-dashed");
        svg += circle(50 + (Math.min(v.n, maxN) / maxN) * 440, 170 + 120 - (Math.min(k, ziel * 1.3) / (ziel * 1.3)) * 120, 6, laeuft ? "lab-handle-dot" : "lab-point-ok");
        svg += lines(16, 328, [laeuft ? "Bedingung wahr: Die Schleife läuft weiter." : "Bedingung falsch: Die Schleife bricht ab."], "lab-text-small");
        return svg + "</svg>";
      },
    },
  };
}
