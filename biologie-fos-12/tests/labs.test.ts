import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { renderLab, selectCase, startExploration } from "../src/labs";

describe("Interactive models", () => {
  it.each(LESSONS)("exposes three goals and makes each case reachable: $id", ({ model }) => {
    const exploration = startExploration();
    expect(exploration.selected).toBe(0);
    expect(exploration.visited.size).toBe(0);
    expect(model.states).toHaveLength(4);
    expect(new Set(model.states.map((state) => state.label)).size).toBe(4);
    expect(new Set(model.states.map((state) => state.readout)).size).toBe(4);
    expect(renderLab(model, exploration)).toContain("0 / 3 erkundet");
    model.states.forEach((state, index) => {
      selectCase(model, exploration, index);
      expect(exploration.selected).toBe(index);
      expect(renderLab(model, exploration)).toContain(state.readout);
      expect(state.bars?.every((bar) => Number.isFinite(bar.value) && bar.value >= 0) ?? true).toBe(true);
    });
    selectCase(model, exploration, 0);
    selectCase(model, exploration, 31);
    expect(exploration.selected).toBe(0);
    expect(exploration.visited).toEqual(new Set([1, 2, 3]));
    expect(renderLab(model, exploration)).toContain("3 / 3 erkundet");
  });

  it("uses a common scale across all population cases", () => {
    const model = findLesson("bf12-population")!.model;
    const exploration = startExploration();
    expect(renderLab(model, exploration)).toContain("--bar-width:12.5%");
    selectCase(model, exploration, 1);
    expect(renderLab(model, exploration)).toContain("--bar-width:100%");
  });

  it("shows cross cells in the order of the labelled gametes", () => {
    const model = findLesson("bf12-mendel")!.model;
    const exploration = startExploration();
    selectCase(model, exploration, 2);
    const html = renderLab(model, exploration);
    expect(html).toContain('<th scope="row">A</th><td>Aa</td><td>Aa</td>');
    expect(html).toContain('<th scope="row">a</th><td>aa</td><td>aa</td>');
  });
});
