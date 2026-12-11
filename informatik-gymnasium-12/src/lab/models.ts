import { treeDrawing } from "./diagrams";
import { arrow, circle, line, rect, text } from "./svg";

export function euclidTrace(a: number, b: number): [number, number][] {
  const calls: [number, number][] = [[a, b]];
  while (b !== 0) {
    [a, b] = [b, a % b];
    calls.push([a, b]);
  }
  return calls;
}

export function hanoiMoves(n: number, from = "A", to = "C", spare = "B"): string[] {
  return n === 0 ? [] : [
    ...hanoiMoves(n - 1, from, spare, to),
    from + " → " + to,
    ...hanoiMoves(n - 1, spare, to, from),
  ];
}

const graph = [[1, 2], [3], [], [0]];
export function dfsOrder(start: number, reverse: boolean, edges = graph): number[] {
  const visited = new Set<number>();
  const visit = (node: number): void => {
    visited.add(node);
    const neighbours = reverse ? [...edges[node]].reverse() : edges[node];
    for (const next of neighbours) {
      if (!visited.has(next)) visit(next);
    }
  };
  visit(start);
  return [...visited];
}

export function addBits(a: number, b: number, length: number) {
  const modulus = 2 ** length;
  const half = modulus / 2;
  const bits = (a + b) % modulus;
  const signed = (value: number) => value < half ? value : value - modulus;
  const total = signed(a) + signed(b);
  return { bits, value: signed(bits), carry: a + b >= modulus, overflow: total < -half || total >= half };
}

export function fullAdder(a: number, b: number, carry: number) {
  return { sum: a ^ b ^ carry, carry: (a & b) | ((a ^ b) & carry) };
}

const registerProgram = ["LOAD 10", "JZ 4", "SUB 11", "JMP 1", "HALT"] as const;

export function registerTrace(start: number, decrement: number, limit = 24) {
  let pc = 0;
  let accumulator = 0;
  const frames: { pc: number; instruction: string; accumulator: number; zero: boolean; next: number }[] = [];
  for (let step = 0; step < limit; step++) {
    const current = pc;
    const instruction = registerProgram[current];
    pc++;
    if (instruction === "LOAD 10") accumulator = start;
    if (instruction === "SUB 11") accumulator -= decrement;
    if (instruction === "JZ 4" && accumulator === 0) pc = 4;
    if (instruction === "JMP 1") pc = 1;
    if (instruction === "HALT") pc = current;
    frames.push({ pc: current, instruction, accumulator, zero: accumulator === 0, next: pc });
    if (instruction === "HALT") break;
  }
  return frames;
}

const ink = "lab-text-small";
const axis = "lab-axis";

function blocks(title: string, values: readonly string[], cols = values.length): string {
  const width = 460 / cols;
  return text(30, 26, title, ink) + values.map((value, i) => {
    const col = i % cols;
    const y = 44 + 41 * Math.floor(i / cols);
    const x = 30 + col * width;
    return rect(x, y, width - 6, 32, i === values.length - 1 ? "lab-fill-ok" : "lab-fill-a", 'rx="6"')
      + text(x + (width - 6) / 2, y + 20, value, ink, "middle");
  }).join("");
}

function graphDrawing(order: number[]): string {
  const points = [[90, 85], [240, 40], [240, 132], [415, 64]];
  const edges = graph.flatMap((destinations, from) => destinations.map((to) => {
    const [x1, y1] = points[from];
    const [x2, y2] = points[to];
    const length = Math.hypot(x2 - x1, y2 - y1);
    const dx = (x2 - x1) / length * 21;
    const dy = (y2 - y1) / length * 21;
    return arrow(x1 + dx, y1 + dy, x2 - dx, y2 - dy, axis);
  })).join("");
  return edges + points.map(([x, y], i) => {
    const position = order.indexOf(i);
    return circle(x, y, 19, position < 0 ? "lab-fill-a" : "lab-fill-ok")
      + text(x, y + 4, "ABCD"[i], ink, "middle")
      + text(x, y + 36, position < 0 ? "Offen" : String(position + 1), ink, "middle");
  }).join("");
}

function sumDrawing(a: number, b: number, carry?: number): string {
  const out = fullAdder(a, b, carry ?? 0);
  const inputs = carry === undefined ? [145, 375] : [100, 260, 420];
  const values = [`A = ${a}`, `B = ${b}`];
  if (carry !== undefined) values.push(`Übertrag ein = ${carry}`);
  return blocks("Eingänge", values)
    + inputs.map((x) => arrow(x, 78, 260, 106, axis)).join("")
    + rect(133, 107, 254, 34, "lab-fill-c", 'rx="8"')
    + text(260, 128, carry === undefined ? "Halbaddierer" : "Volladdierer", ink, "middle")
    + arrow(210, 142, 150, 171, axis) + arrow(310, 142, 370, 171, axis)
    + text(150, 189, `Summe = ${out.sum}`, ink, "middle")
    + text(370, 189, `Übertrag aus = ${out.carry}`, ink, "middle");
}

function binaryDrawing(a: number, b: number): string {
  const result = addBits(a, b, 4);
  const rows = [a, b, result.bits];
  const headings = ["Erster Wert", "Zweiter Wert", "Ergebnis"];
  return rows.map((value, i) => {
    const y = 12 + i * 53;
    return text(45, y + 21, headings[i], ink)
      + Array.from(value.toString(2).padStart(4, "0"), (digit, j) => {
        const x = 152 + j * 69;
        return rect(x, y, 51, 35, j === 0 ? "lab-fill-c" : "lab-fill-a", 'rx="7"')
          + text(x + 25, y + 22, digit, ink, "middle");
      }).join("");
  }).join("") + line(145, 105, 432, 105, axis)
    + text(45, 193, `Wert: ${result.value.toString().replace("-", "−")} · Übertrag: ${+result.carry} · Vorzeichenüberlauf: ${+result.overflow}`, ink);
}

export function modelDrawing(id: string, trial: number, variant: number): string | undefined {
  if (id === "rekursion" && trial === 0) {
    const [a, b] = [[18, 12], [12, 6], [6, 0]][variant];
    const trace = euclidTrace(a, b);
    return blocks("Offene Aufrufe bis zum Basisfall", trace.map(([x, y]) => `ggt(${x}, ${y})`))
      + text(30, 118, `Rückgabe in allen Aufrufen: ${trace.at(-1)?.[0]}`, ink);
  }
  if (id === "verzweigung" && trial < 2) {
    const n = (trial === 0 ? [2, 1, 0] : [3, 1, 2])[variant];
    const moves = hanoiMoves(n);
    return blocks(`Zugfolge für ${n} Scheiben`, moves.length ? moves : ["Basisfall"], Math.min(4, moves.length || 1))
      + text(30, 155, `${moves.length} Züge`, ink);
  }
  if (id === "tiefensuche" && trial === 0) return graphDrawing(dfsOrder(variant === 0 ? 2 : 0, variant === 1));
  if (id === "suchbaum" && trial === 0) return treeDrawing([8, 4, 12, 2, 6, 10, 14], [[8, 12], [8], [8, 4]][variant]);
  if (id === "zweierkomplement" && trial < 2) {
    const [a, b] = (trial === 0 ? [[2, 1], [15, 1], [5, 4]] : [[1, 2], [4, 4], [15, 1]])[variant];
    return binaryDrawing(a, b);
  }
  if (id === "gatter" && trial < 2) {
    const [a, b, c] = (trial === 0 ? [[0, 0, 0], [0, 1, 0], [1, 1, 0]] : [[0, 0, 0], [1, 0, 0], [1, 0, 1]])[variant];
    return sumDrawing(a, b, trial === 0 ? undefined : c);
  }
  return undefined;
}

export function registerDrawing(trace: ReturnType<typeof registerTrace>, step: number): string {
  const frame = trace[Math.min(step, trace.length - 1)];
  const instructions = registerProgram.map((code, i) => {
    const y = 32 + 33 * i;
    return rect(18, y, 207, 27, i === frame.pc ? "lab-fill-ok" : "lab-fill-a", 'rx="6"')
      + text(34, y + 18, `${i}   ${code}`, ink);
  }).join("");
  return instructions
    + text(270, 56, `Geholt: ${frame.instruction}`, ink)
    + text(270, 89, `Akkumulator: ${frame.accumulator.toString().replace("-", "−")}`, ink)
    + text(270, 122, `Status Z: ${+frame.zero}`, ink)
    + text(270, 155, `Nächste Adresse: ${frame.next}`, ink)
    + text(270, 188, `Schritt ${Math.min(step + 1, trace.length)} von ${trace.length}`, ink);
}
