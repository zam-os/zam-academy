import { describe, expect, it } from "vitest";
import { findLesson, lessonsFor } from "../src/curriculum";
import { initialModelState, renderModel } from "../src/ui/models";
import {
  freshProgress,
  isComplete,
  parseProgress,
  writingKey,
} from "../src/storage/progress";
import { checkWorkshop } from "../src/workshop";

describe("Workshop physics", () => {
  it.each([
    ["bw-stroboskop", [0, 0, 1, 2, 1, 1]],
    ["bw-wurf", [0, 0, 1, 2, 1, 0]],
    ["dy-knautschzone", [0, 1, 2, 3, 0, 2]],
    ["en-flaeche", [0, 1, 2, 0, 3, 0]],
  ] as const)("accepts the independent solution for %s", (id, answers) => {
    const { workshop } = findLesson(id)!;
    expect(checkWorkshop(workshop, [...answers])).toEqual(
      answers.map(() => true),
    );
  });
  it("distinguishes deformation during impact from the longer restraint time", () => {
    const { entries } = findLesson("dy-knautschzone")!.workshop;
    expect(entries[1].feedback).toContain("während des Stoßes");
    expect(entries[3].feedback).toContain("verlängert sich die Bremszeit");
  });
  it("distinguishes the relaxing spring from a fixed incline", () => {
    const { entries } = findLesson("en-flaeche")!.workshop;
    expect(entries[4].text).toContain("Feder");
    expect(entries[5].text).toContain("Hangabtriebskraft");
  });
});

describe("Shared lessons", () => {
  for (const level of [1, 2] as const) {
    it(`keeps the additional Technik work pending after completing ABU at level ${level}`, () => {
      const progress = freshProgress();
      progress.track = "ABU";
      progress.level = level;
      const strobe = "bw-stroboskop",
        forces = "dy-kraefteplan";
      for (const id of [strobe, forces]) {
        progress.quizDone.push(id);
        progress.workshopDone.push(id);
        progress.drafts[writingKey(id, level)] =
          "Meine schriftliche Erklärung zur Aufgabe.";
        progress.writingDone.push(writingKey(id, level));
        expect(isComplete(progress, id)).toBe(false);
      }
      progress.explored[forces] = ["waagerecht", "schraeg", "schwer"];
      progress.explored[strobe] = ["base", "fein"];
      expect(isComplete(progress, strobe)).toBe(false);
      progress.calculationDone[writingKey(strobe, level)] = 3;
      expect(isComplete(progress, forces)).toBe(true);
      expect(isComplete(progress, strobe)).toBe(true);
      const restored = parseProgress(JSON.stringify(progress));
      restored.track = "T";
      expect(isComplete(restored, strobe)).toBe(false);
      expect(isComplete(restored, forces)).toBe(false);
      restored.explored[strobe].push("krumm");
      restored.calculationDone[writingKey(forces, level)] = 3;
      expect(isComplete(restored, strobe)).toBe(true);
      expect(isComplete(restored, forces)).toBe(true);
    });
  }
  it("uses the same ABU requirements for card links, path and lab", () => {
    const forces = findLesson("dy-kraefteplan", "ABU")!;
    expect(lessonsFor("ABU")).toContain(forces);
    expect(forces.calculation).toBeUndefined();
    expect([...forces.paragraphs, ...forces.formulas!].join(" ")).not.toMatch(
      /sin\(|cos\(|m\/s²/,
    );
    expect(renderModel(forces, [], initialModelState())).not.toContain(
      "Waagerechte Zugkraft",
    );
    const strobe = findLesson("bw-stroboskop", "ABU")!;
    const markup = renderModel(strobe, ["krumm", "base"], initialModelState());
    expect(markup).toContain("1 / 2 Vergleiche");
    expect(markup).not.toMatch(/krumm|data-model-choice="bahn"/);
  });
});
