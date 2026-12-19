import { knnWorkshop } from "../src/curriculum/stage-4";
import { describe, expect, it } from "vitest";
import { bubblePass, caesar, classify, Graph, gtinCheck, maximum, nearest, neuron, train, type Point } from "../src/lab/computing";

describe("workshop algorithms", () => {
  it("traverses a cycled graph once and filters results without blocking an intermediate vertex", () => {
    const graph = new Graph(["A", "B", "C", "D"], [[0, 1, 0, 0], [1, 0, 1, 0], [1, 0, 0, 0], [0, 0, 0, 0]]);
    expect(graph.breadthFirst(0)).toEqual([0, 1, 2]);
    expect(graph.breadthFirst(0, (index) => index === 2)).toEqual([2]);
    expect(graph.breadthFirst(3)).toEqual([3]);
  });

  it("improves a tentative distance, pins the predecessor and leaves an unreachable target infinite", () => {
    const graph = new Graph(["A", "B", "C", "D", "E"], [[0, 7, 2, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 2, 0], [0, 1, 0, 0, 0], [0, 0, 0, 0, 0]]);
    expect(graph.shortestPaths(0)).toEqual({
      distances: [0, 5, 2, 4, Infinity],
      previous: [-1, 3, 0, 2, -1],
      order: [0, 2, 3, 1],
    });
  });

  it("finds negative maxima and moves the largest entry in a forward sorting pass", () => {
    expect(maximum([-8, -3, -5], -8)).toBe(-3);
    expect(maximum([], null)).toBeNull();
    const values = [4, 1, 3, 2];
    expect(bubblePass(values, 1)).toEqual([1, 4, 3, 2]);
    expect(bubblePass(values)).toEqual([1, 3, 2, 4]);
    expect(values).toEqual([4, 1, 3, 2]);
  });

  it("wraps Caesar shifts in both directions and keeps separators", () => {
    expect(caesar("XYZ ABC", 3)).toBe("ABC DEF");
    expect(caesar("ABC DEF", -3)).toBe("XYZ ABC");
    expect(caesar("XYZ", 29)).toBe("ABC");
  });

  it("computes GTIN check digits, including a zero remainder and a known sample", () => {
    expect(gtinCheck("1234567")).toBe(0);
    expect(gtinCheck("1234562")).toBe(5);
    expect(gtinCheck("400638133393")).toBe(1);
  });

  it("changes a nearest-neighbour prediction with k without reordering training data", () => {
    const points: Point[] = [{ x: 2, y: 1, label: "A" }, { x: 0, y: 0, label: "B" }, { x: 5, y: 1, label: "B" }];
    expect(classify(nearest(points, 2, 2, 1))).toBe("A");
    expect(classify(nearest(points, 2, 2, 3))).toBe("B");
    expect(points.map(({ x }) => x)).toEqual([2, 0, 5]);
  });

  it("uses a unique nearest point in the workshop and changes majority with k", () => {
    const { query, samples } = knnWorkshop;
    const squaredDistances = samples.map((point) => (point.x - query.x) ** 2 + (point.y - query.y) ** 2);
    expect(squaredDistances.sort((a, b) => a - b)).toEqual([1, 2, 5, 26, 36]);
    expect(classify(nearest(samples, query.x, query.y, 1))).toBe("A");
    expect(classify(nearest(samples, query.x, query.y, 3))).toBe("B");
  });

  it("handles the perceptron threshold, positive and negative corrections and zero delta", () => {
    expect(neuron([1, 0], [1, 1], -1)).toEqual({ sum: 0, output: 1 });
    expect(train([1, 0], [0, 0], -1, 1)).toEqual({ weights: [1, 0], bias: 0 });
    expect(train([1, 0], [1, 1], 0, 0)).toEqual({ weights: [0, 1], bias: -1 });
    expect(train([1, 1], [1, 1], 0, 1)).toEqual({ weights: [1, 1], bias: 0 });
  });
});
