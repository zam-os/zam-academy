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
            expect(checkTask(task, answers.map((a) => a.replace(",", "."))).status).toBe("correct");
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

  it("draws stoichiometry and sustainability contexts from the selected Ausbildungsrichtung", () => {
    const generator = (lessonId: string, id: string) => ALL_LESSONS.find((l) => l.id === lessonId)!.exercises.find((g) => g.id === id)!;
    const stoich = generator("stoffmengenverhaeltnis", "stoechiometrie");
    const sustain = generator("stoechiometrie-nachhaltig", "nachhaltig-rechnen");
    for (let seed = 0; seed < 60; seed++) {
      for (const level of [1, 2] as const) {
        const t = stoich.make(createRng(seedFrom(`${seed}:T`)), level, "T").prompt;
        const abu = stoich.make(createRng(seedFrom(`${seed}:ABU`)), level, "ABU").prompt;
        expect(t).not.toMatch(/Ammoniaksynthese|Phosphatfällung/);
        expect(abu).not.toMatch(/Aluminiumgewinnung/);
        expect(sustain.make(createRng(seedFrom(`${seed}:T`)), level, "T").prompt).toMatch(/Benzin/);
        expect(sustain.make(createRng(seedFrom(`${seed}:ABU`)), level, "ABU").prompt).toMatch(/Dünger|Stickstoff|Feld/);
      }
    }
  });

  it("asks for bonds from unpaired electrons only where the ground state gives the bond count", () => {
    const unpaired = ALL_LESSONS.find((l) => l.id === "orbitale-kaestchen")!.exercises.find((g) => g.id === "ungepaart")!;
    for (let seed = 0; seed < 200; seed++) {
      const task = unpaired.make(createRng(seedFrom(`${seed}:2:orbitale-kaestchen`)), 2);
      // C, Si (s² p²) bond four times after promotion; B, Al (s² p¹) three times.
      expect(task.prompt).not.toMatch(/s² \dp[¹²]\./);
    }
  });
});
