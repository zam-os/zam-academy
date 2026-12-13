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

  it("keeps strong and weak acid/base pH calculations clearly separated and within the approximation domain", () => {
    const phGen = ALL_LESSONS.find((l) => l.id === "ionenprodukt-ph-berechnung")!.exercises.find((g) => g.id === "ph-rechnen")!;
    for (let seed = 0; seed < 120; seed++) {
      const l1 = phGen.make(createRng(seedFrom(`${seed}:1:ph`)), 1);
      const l2 = phGen.make(createRng(seedFrom(`${seed}:2:ph`)), 2);
      expect(l1.prompt).toMatch(/Salzsäure|Natronlauge/);
      expect(l2.prompt).toMatch(/Näherungsformel/);
      // Verify the weak-acid/base approximation stays within 0.01 pH units of the exact quadratic root.
      const pkMatch = l2.prompt.match(/pK_[SB] = (\d(?:,\d+)?)/);
      const cMatch = l2.prompt.match(/c₀ = (\d(?:,\d+)?)/);
      expect(pkMatch && cMatch).toBeTruthy();
      const pK = Number(pkMatch![1].replace(",", "."));
      const c0 = Number(cMatch![1].replace(",", "."));
      const K = 10 ** -pK;
      const exactIon = (-K + Math.sqrt(K * K + 4 * K * c0)) / 2;
      const exactPh = l2.prompt.includes("pK_S") ? -Math.log10(exactIon) : 14 + Math.log10(exactIon);
      const field = l2.fields[0];
      if (field.kind === "number") {
        expect(Math.abs(field.answer - exactPh)).toBeLessThan(0.01);
        expect(exactIon / c0).toBeLessThan(0.05);
      }
    }
  });

  it("never classifies molecular H–F as an ionic bond in delta-en", () => {
    const deltaGen = ALL_LESSONS.find((l) => l.id === "polaritaet-dipol")!.exercises.find((g) => g.id === "delta-en")!;
    for (let seed = 0; seed < 200; seed++) {
      const task = deltaGen.make(createRng(seedFrom(`${seed}:2:delta-en`)), 2);
      expect(task.prompt).not.toMatch(/Fluorwasserstoff|H–F/);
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
