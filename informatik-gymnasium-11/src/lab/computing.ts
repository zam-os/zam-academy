/** A zero matrix entry represents no edge. Its weights must be positive. */
export class Graph {
  constructor(readonly nodes: string[], private readonly matrix: number[][]) {}

  neighbours(from: number): Array<[number, number]> {
    return this.matrix[from].flatMap((weight, to) => weight > 0 ? [[to, weight]] : []);
  }

  breadthFirst(start: number, include = (_node: number) => true): number[] {
    const queue = [start];
    const seen = new Set(queue);
    const result: number[] = [];
    for (let cursor = 0; cursor < queue.length; cursor++) {
      const current = queue[cursor];
      if (include(current)) result.push(current);
      for (const [next] of this.neighbours(current)) {
        if (seen.has(next)) continue;
        seen.add(next);
        queue.push(next);
      }
    }
    return result;
  }

  shortestPaths(start: number): { distances: number[]; order: number[]; previous: number[] } {
    const distances = this.nodes.map(() => Infinity);
    const previous = this.nodes.map(() => -1);
    const pending = new Set(this.nodes.map((_, index) => index));
    const order: number[] = [];
    distances[start] = 0;
    while (pending.size) {
      const current = [...pending].reduce((best, node) => distances[node] < distances[best] ? node : best);
      if (!Number.isFinite(distances[current])) break;
      pending.delete(current);
      order.push(current);
      for (const [next, weight] of this.neighbours(current)) {
        const candidate = distances[current] + weight;
        if (candidate >= distances[next]) continue;
        distances[next] = candidate;
        previous[next] = current;
      }
    }
    return { distances, order, previous };
  }
}

export function caesar(message: string, shift: number): string {
  return message.replace(/[A-Z]/g, (letter) => {
    const index = letter.charCodeAt(0) - 65;
    return String.fromCharCode(65 + ((index + shift) % 26 + 26) % 26);
  });
}

export function gtinCheck(prefix: string): number {
  const weighted = [...prefix].reverse().reduce(
    (sum, digit, index) => sum + Number(digit) * (index % 2 === 0 ? 3 : 1), 0,
  );
  return (10 - weighted % 10) % 10;
}

export interface Point {
  x: number;
  y: number;
  label: "A" | "B";
}

export function nearest(points: Point[], x: number, y: number, k: number): Point[] {
  const distance = (point: Point) => (point.x - x) ** 2 + (point.y - y) ** 2;
  return [...points].sort((a, b) => distance(a) - distance(b)).slice(0, k);
}

export function classify(neighbours: Point[]): Point["label"] {
  return neighbours.filter((point) => point.label === "A").length > neighbours.length / 2 ? "A" : "B";
}

export function neuron(inputs: number[], weights: number[], bias: number): { sum: number; output: number } {
  const sum = inputs.reduce((total, input, index) => total + input * weights[index], bias);
  return { sum, output: Number(sum >= 0) };
}

export function train(
  inputs: number[], weights: number[], bias: number, target: number,
): { weights: number[]; bias: number } {
  const delta = target - neuron(inputs, weights, bias).output;
  return { weights: weights.map((weight, index) => weight + delta * inputs[index]), bias: bias + delta };
}

export function maximum(values: number[], start: number | null): number | null {
  return values.reduce((best, value) => best === null || value > best ? value : best, start);
}

export function bubblePass(values: number[], comparisons = values.length - 1): number[] {
  const result = [...values];
  for (let index = 0; index < comparisons && index + 1 < result.length; index++) {
    if (result[index] > result[index + 1]) {
      [result[index], result[index + 1]] = [result[index + 1], result[index]];
    }
  }
  return result;
}
