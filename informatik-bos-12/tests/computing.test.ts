import { describe, expect, it } from "vitest";
import {
  buildHistogram,
  compoundInterest,
  computeProjectSchedule,
  erpInvoiceGross,
  filterOrders,
  groupOrderRevenue,
  mrpNetRequirement,
  networkAnnualEnergyKwh,
  quadraticDiscriminant,
  redundancyStats,
  SAMPLE_ORDERS,
  simulateSeries,
  sumLoopTrace,
  topologyEdgeCount,
  wcagContrastRatio,
} from "../src/lab/computing";

describe("BOS 12 computing models", () => {
  it("filters and aggregates sample orders accurately", () => {
    const munich = filterOrders(SAMPLE_ORDERS, { ort: "München", minUmsatz: 300 });
    expect(munich.map((r) => r.id)).toEqual([101, 106]);
    const byOrt = groupOrderRevenue(SAMPLE_ORDERS, "ort");
    expect(byOrt[0]).toMatchObject({ group: "München", count: 3, total: 816 });
    expect(redundancyStats(4, 3)).toEqual({
      flatAddressCells: 24,
      normalizedAddressCells: 6,
      savedPercent: 75,
    });
  });

  it("computes software engineering models cleanly", () => {
    expect(compoundInterest(1000, 5, 2)).toBe(1102.5);
    expect(quadraticDiscriminant(1, 4, 3)).toEqual({ d: 4, solutionCount: 2 });
    expect(quadraticDiscriminant(1, 2, 1)).toEqual({ d: 0, solutionCount: 1 });
    expect(quadraticDiscriminant(1, 1, 5)).toEqual({ d: -19, solutionCount: 0 });
    expect(sumLoopTrace(2, 10, 2)).toEqual({
      iterations: 5,
      sum: 30,
      values: [2, 4, 6, 8, 10],
    });
  });

  it("computes network topology counts and annual energy", () => {
    expect(topologyEdgeCount("masche", 6)).toBe(15);
    expect(topologyEdgeCount("masche", 8)).toBe(28);
    expect(topologyEdgeCount("stern", 6)).toBe(5);
    expect(networkAnnualEnergyKwh(20, 10, 12, 365)).toBe(876);
  });

  it("bins histograms and computes WCAG contrast ratios", () => {
    const bins = buildHistogram([12, 18, 25, 45, 50], 10, 50, 20);
    expect(bins.map((b) => b.count)).toEqual([3, 2]);
    expect(wcagContrastRatio(0, 255)).toBe(21);
    expect(wcagContrastRatio(120, 205)).toBeLessThan(4.5);
    expect(wcagContrastRatio(20, 250)).toBeGreaterThan(7);
  });

  it("simulates dynamic systems, ERP accounting, MRP and Gantt schedules", () => {
    const zins = simulateSeries("zins", 10, 3);
    expect(zins.points).toEqual([1000, 1100, 1210, 1331]);
    const fall = simulateSeries("fall", 10, 3);
    expect(fall.points).toEqual([0, 5, 20, 45]);
    expect(erpInvoiceGross(1000, 19)).toEqual({ net: 1000, vat: 190, gross: 1190 });
    expect(mrpNetRequirement(100, 50, 20, 10)).toBe(40);
    expect(mrpNetRequirement(60, 50, 20, 10)).toBe(0);
    const sched = computeProjectSchedule(2, 2, 4, 2, 2);
    expect(sched.totalWeeks).toBe(10);
    expect(sched.bufferWeeks).toBe(2);
  });
});
