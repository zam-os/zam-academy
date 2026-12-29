import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";

// Independently verifies every numeric/text bonus task (level 2) from its
// visible German wording and ensures no required task repeats the quick check.
const strip = (html: string): string =>
  html.replace(/<\/?[a-z][^>]*>/gi, " ").replace(/\s+/g, " ").trim();

const numbers = (text: string): number[] =>
  (text.match(/\d+/g) ?? []).map(Number);

type Solve = (text: string, task: ExerciseTask) => (number | string)[];

const SOLVE_LEVEL_2: Record<string, Solve> = {
  "inf6-objekte-attribute-punktnotation/punktnotation-schreiben": (text) => {
    if (text.includes("verschieben")) return ["kreis1.verschieben(30,20)"];
    if (text.includes("setzeFarbe")) return ["box1.setzeFarbe(gelb)"];
    expect(text).toContain("setzeGroesse");
    return ["titel.setzeGroesse(24)"];
  },
  "inf6-vektor-pixelgrafik/pixel-raster-anzahl": (text) => {
    const [w, h] = numbers(text);
    return [w * 2 * (h * 2)];
  },
  "inf6-praesentation-qualitaet/inf6-praes-zeitplanung": (text) => {
    const [mins, frameSec, slides] = numbers(text);
    return [(mins * 60 - frameSec) / slides];
  },
  "inf6-baumstrukturen/inf6-baum-zaehlen": (text) => {
    if (text.includes("Blätter")) {
      const [haupt, verzweigt, unter] = numbers(text);
      return [haupt - verzweigt + verzweigt * unter];
    }
    const [, haupt, verzweigt, unter] = numbers(text);
    const totalNodes = 1 + haupt + verzweigt * unter;
    return [totalNodes - 1];
  },
  "inf6-pfade-dateizugriff/inf6-pfad-bauen": (text) => {
    const quoted = [...text.matchAll(/„([^“]+)“/g)].map((m) => m[1]);
    // quoted[0] = current folder (e.g. H:\Klasse6), quoted[1..3] = sub, deep, file
    expect(quoted).toHaveLength(4);
    return [`${quoted[1]}\\${quoted[2]}\\${quoted[3]}`];
  },
};

describe("bonus tasks verified independently from their wording", () => {
  it.each(Object.keys(SOLVE_LEVEL_2))("%s", (key) => {
    const [lessonId, genId] = key.split("/");
    const gen = ALL_LESSONS.find((l) => l.id === lessonId)?.exercises.find(
      (g) => g.id === genId,
    );
    if (!gen) throw new Error(`Missing generator ${key}`);
    for (let seed = 1; seed <= 80; seed++) {
      const task = gen.make(createRng(seedFrom(`${key}:${seed}`)), 2);
      const text = strip(task.prompt);
      const mine = SOLVE_LEVEL_2[key](text, task);
      const given = task.fields.map((f) =>
        f.kind === "number"
          ? f.answer
          : f.kind === "text"
            ? f.answers[0]
            : f.options[f.correctIndex],
      );
      expect(mine, `${key} seed=${seed}: ${text}`).toEqual(given);
      const inputs = task.fields.map((f, i) =>
        f.kind === "choice"
          ? String(f.options.indexOf(String(mine[i])))
          : String(mine[i]),
      );
      expect(checkTask(task, inputs).status, `${key} seed=${seed}`).toBe(
        "correct",
      );
    }
  });

  it("gives bonus tasks no upfront tip (formulaHint) but always help after a wrong answer", () => {
    for (const lesson of ALL_LESSONS) {
      for (const gen of lesson.exercises) {
        for (let seed = 1; seed <= 30; seed++) {
          const task = gen.make(
            createRng(seedFrom(`${lesson.id}:${gen.id}:bonus:${seed}`)),
            2,
          );
          expect(
            task.formulaHint,
            `${lesson.id}/${gen.id} seed=${seed} must not show upfront tip on bonus`,
          ).toBeUndefined();
          expect(
            task.feedbackHint?.trim().length ?? 0,
            `${lesson.id}/${gen.id} seed=${seed} needs help after wrong bonus answer`,
          ).toBeGreaterThan(8);
        }
      }
    }
  });

  it("never repeats the quick check inside required tasks", () => {
    const norm = (s: string) =>
      s
        .toLowerCase()
        .replace(/wähle die passende antwort\.?/gi, "")
        .replace(/[^a-zäöüß0-9]+/g, " ")
        .trim();
    const tokens = (s: string) =>
      new Set(norm(s).split(" ").filter((w) => w.length >= 4));
    for (const lesson of ALL_LESSONS) {
      const qPrompt = norm(lesson.quiz.question);
      const qWords = tokens(lesson.quiz.question);
      const qAns = norm(lesson.quiz.options[lesson.quiz.correctIndex]);
      for (const gen of lesson.exercises) {
        for (let seed = 1; seed <= 40; seed++) {
          const task = gen.make(
            createRng(seedFrom(`${lesson.id}:${gen.id}:${seed}`)),
            1,
          );
          const tPrompt = norm(strip(task.prompt));
          expect(tPrompt, `${lesson.id}/${gen.id}`).not.toBe(qPrompt);
          expect(tPrompt.includes(qPrompt), `${lesson.id}/${gen.id}`).toBe(
            false,
          );
          const tWords = tokens(strip(task.prompt));
          const shared = [...qWords].filter((w) => tWords.has(w)).length;
          const jaccard = shared / new Set([...qWords, ...tWords]).size;
          expect(
            jaccard,
            `${lesson.id}/${gen.id} too close to quick check: "${tPrompt}" vs "${qPrompt}"`,
          ).toBeLessThan(0.65);
          const f = task.fields[0];
          if (f.kind === "choice") {
            expect(
              norm(f.options[f.correctIndex]),
              `${lesson.id}/${gen.id} repeats quiz answer`,
            ).not.toBe(qAns);
          }
        }
      }
    }
  });
});
