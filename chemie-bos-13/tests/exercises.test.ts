import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum/index";
import { checkTask, wrongAnswerHint } from "../src/exercises/checker";
import { createRng, seedFrom } from "../src/exercises/rng";

describe("All exercise generators across varied seeds and both levels", () => {
  for (const lesson of ALL_LESSONS) {
    it(lesson.id, () => {
      for (const generator of lesson.exercises) {
        const prompts = { 1: new Set<string>(), 2: new Set<string>() };
        for (const level of [1, 2] as const) {
          for (let seed = 0; seed < 80; seed++) {
            const task = generator.make(
              createRng(seedFrom(`${seed}:${level}:${lesson.id}`)),
              level,
            );
            prompts[level].add(task.prompt);
            for (const text of [task.prompt, ...task.given, ...task.steps]) {
              expect(text, `${lesson.id} ${generator.id}: real minus sign`).not.toMatch(
                /(^|[\s(:=>])-\d/,
              );
              const plain = text
                .replace(/<[^>]*>/g, " ")
                .replace(/\b[1-9]\d{0,2}(?:\.\d{3})+(?!\d)/g, "");
              expect(plain, `${lesson.id} ${generator.id}: decimal comma`).not.toMatch(/\d\.\d/);
            }
            expect(task.fields.length).toBeGreaterThan(0);
            expect(task.steps.length).toBeGreaterThanOrEqual(3);
            expect(task.prompt).not.toMatch(/\bNaN\b|undefined|Infinity/);

            const answers = task.fields.map((field) =>
              field.kind === "choice"
                ? String(field.correctIndex)
                : field.answer.toFixed(field.digits).replace(".", ","),
            );
            expect(
              checkTask(task, answers).status,
              `${lesson.id} ${generator.id} seed=${seed} level=${level}`,
            ).toBe("correct");

            const withUnits = task.fields.map((field, index) =>
              field.kind === "number" && field.unit
                ? `${answers[index]} ${field.unit}`
                : answers[index],
            );
            expect(checkTask(task, withUnits).status).toBe("correct");
            expect(
              checkTask(
                task,
                answers.map((a) => a.replace(",", ".")),
              ).status,
            ).toBe("correct");
            expect(
              checkTask(
                task,
                answers.map(() => ""),
              ).status,
            ).toBe("invalid");

            for (const [index, field] of task.fields.entries()) {
              if (field.kind === "choice") {
                expect(field.options.length).toBeGreaterThanOrEqual(2);
                expect(new Set(field.options).size, `${lesson.id} ${generator.id}`).toBe(
                  field.options.length,
                );
              } else {
                expect(Number.isFinite(field.answer)).toBe(true);
              }
              const wrong = [...answers];
              wrong[index] =
                field.kind === "choice"
                  ? String((field.correctIndex + 1) % field.options.length)
                  : String(field.answer + Math.max(10, Math.abs(field.answer) * 2));
              expect(checkTask(task, wrong).status).toBe("wrong");
              expect(wrongAnswerHint(task, checkTask(task, wrong))).toBeTruthy();

              for (const slip of field.kind === "number" ? (field.slips ?? []) : []) {
                const typed = [...answers];
                typed[index] = String(slip.value).replace(".", ",");
                const result = checkTask(task, typed);
                expect(result.status, `${lesson.id} ${generator.id}: slip ${slip.value}`).toBe(
                  "wrong",
                );
                expect(wrongAnswerHint(task, result)).toBe(slip.hint);
              }
            }
          }
        }
        const overlap = [...prompts[2]].filter((p) => [...prompts[1]].includes(p));
        expect(overlap, `${lesson.id} ${generator.id}: distinct L1 vs L2`).toHaveLength(0);
      }
    });
  }
});

it.each(["ester", "seife"])("%s explains the inverse count at level 2", (id) => {
  const generator = ALL_LESSONS.find((l) => l.id === id)!.exercises.find(
    (g) => g.id === id + "-bilanz",
  )!;
  for (const level of [1, 2] as const) {
    const task = generator.make(createRng(42), level);
    const given = task.prompt.match(/\d+/)![0];
    const result = checkTask(task, [given]);
    expect(result.status).toBe("wrong");
    expect(wrongAnswerHint(task, result)).toContain(
      level === 2 ? "Teile die Anzahl der Anionen durch 3" : "drei veresterten Positionen",
    );
    const count = level === 2 ? Number(given) / 3 : Number(given) * 3;
    expect(checkTask(task, [String(count)]).status).toBe("correct");
  }
});

it("requires both the decision and its justification in each transfer explanation", () => {
  for (const lesson of ALL_LESSONS) {
    const generator = lesson.exercises.find((g) => g.id.endsWith("-erklaeren"))!;
    const task = generator.make(createRng(42), 2);
    expect(task.fields.map((field) => field.label)).toEqual(["Ergebnis", "Begründung"]);
    expect(checkTask(task, ["0", ""]).status).toBe("invalid");
  }
});
