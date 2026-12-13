import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { renderQuizFeedback, renderWorkshopFeedback } from "../src/feedback";
import { esc } from "../src/workshop";

describe("Feedback without answer leakage", () => {
  it.each(LESSONS)(
    "explains both quick checks after any submitted choice: $id",
    (lesson) => {
      for (const quiz of [lesson.quiz, lesson.transferCheck]) {
        expect(renderQuizFeedback(quiz)).toBe("");
        for (const wrong of [1, 2]) {
          const feedback = renderQuizFeedback(quiz, wrong);
          expect(feedback).toContain("stimmt noch nicht");
          expect(feedback).toContain(esc(quiz.explanation));
        }
        const correct = renderQuizFeedback(quiz, 0);
        expect(correct).toContain("Richtig.");
        expect(correct).toContain(esc(quiz.explanation));
      }
    },
  );
  it("numbers incomplete assignments in the shuffled display order", () => {
    const work = LESSONS[0].workshop;
    const assignments = work.entries.map((entry) => entry.target);
    assignments[2] = -1;
    const result = renderWorkshopFeedback(work, assignments, [2, 0, 1]);
    expect(result).toContain("Zuordnung 1 stimmt noch nicht.");
    expect(result).not.toContain("Zuordnung 3 stimmt noch nicht.");
    expect(result).not.toContain(esc(work.entries[2].feedback));
  });

  it.each(LESSONS)(
    "reveals workshop explanations only for solved entries: $id",
    (lesson) => {
      const work = lesson.workshop;
      const right =
        work.kind === "timeline"
          ? work.entries.map((_, i) => i)
          : work.entries.map((e) => e.target);
      const missing = renderWorkshopFeedback(work, []);
      const wrong = renderWorkshopFeedback(
        work,
        right.map(() => -1),
      );
      for (const text of [missing, wrong]) {
        expect(text).not.toContain(esc(work.conclusion));
        for (const entry of work.entries)
          expect(text).not.toContain(esc(entry.feedback));
      }
      if (work.kind === "classify") {
        const partial = renderWorkshopFeedback(
          work,
          right.map((n, i) => (i === 0 ? n : -1)),
        );
        expect(partial).toContain(esc(work.entries[0].feedback));
        for (const entry of work.entries.slice(1))
          expect(partial).not.toContain(esc(entry.feedback));
        expect(partial).not.toContain(esc(work.conclusion));
      }
      const solved = renderWorkshopFeedback(work, right);
      for (const entry of work.entries)
        expect(solved).toContain(esc(entry.feedback));
      expect(solved).toContain(esc(work.conclusion));
    },
  );
});
