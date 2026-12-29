import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { createRng, seedFrom } from "../src/exercises/rng";
import {
  type Command,
  fieldLabel,
  HEADING_NAMES,
  runSequence,
  startAt,
} from "../src/lab/figur";
import type { ExerciseTask } from "../src/model/types";

// Independently checks every bonus task (level 2) from its visible text and
// verifies that no required task repeats the quick check.
const strip = (html: string): string =>
  html.replace(/<\/?[a-z][^>]*>/gi, " ").replace(/\s+/g, " ").trim();

const numbers = (text: string): number[] =>
  (text.match(/\d+/g) ?? []).map(Number);

type Solve = (text: string, task: ExerciseTask) => (number | string)[];

const SOLVE_NUMERIC_OR_STRUCTURAL: Record<string, Solve> = {
  "ms6-suchstrategien/ms6-suche-anfrage-bauen": (text, task) => {
    const field = task.fields[0];
    expect(field.kind).toBe("text");
    if (text.includes("Wasserkraft"))
      return ["wasserkraft site:bayern.de filetype:pdf -shop"];
    expect(text).toContain("solarenergie schule");
    return ['"solarenergie schule" site:bildung.de filetype:pdf'];
  },
  "ms6-passwoerter-virenschutz/ms6-passwort-kombinationen": (text) => {
    if (text.includes("Faktor")) {
      const [extra] = numbers(text);
      return [10 ** extra];
    }
    return [26 * 26 - 10 * 10];
  },
  "ms6-datensicherung/ms6-backup-speicher": (text) => {
    const [gb, , , mb] = numbers(text);
    return [Math.floor((gb * 1000) / mb)];
  },
  "ms6-ablaeufe-sequenz/ms6-sequenz-verfolgen": (_text, task) => {
    const seqLine = task.given.find((g) => g.startsWith("Sequenz:")) ?? "";
    const cmds = seqLine
      .replace("Sequenz:", "")
      .split("·")
      .map((s) => s.trim()) as Command[];
    const end = runSequence(
      { size: 5, obstacles: [{ x: 1, y: 2 }, { x: 2, y: 3 }] },
      cmds,
      startAt(0, 4, 0),
    );
    return [`${fieldLabel(end.x, end.y)}, Blick nach ${HEADING_NAMES[end.heading]}`];
  },
  "ms6-bedingungen/ms6-bedingung-auswerten": (text, task) => {
    const [val] = numbers(text);
    const field = task.fields[0];
    if (field.kind !== "choice") throw new Error("choice expected");
    const evalExpr = (expr: string): boolean => {
      if (expr.includes(" und "))
        return expr.split(" und ").every(evalExpr);
      if (expr.includes(" oder "))
        return expr.split(" oder ").some(evalExpr);
      const neg = /^nicht \((.+)\)$/.exec(expr.trim());
      if (neg) return !evalExpr(neg[1]);
      const cmp = /(?:wert|alter)\s*([<>≤≥=])\s*(\d+)/.exec(expr);
      if (!cmp) throw new Error(`Unknown condition: ${expr}`);
      const rhs = Number(cmp[2]);
      if (cmp[1] === "<") return val < rhs;
      if (cmp[1] === ">") return val > rhs;
      if (cmp[1] === "≤") return val <= rhs;
      if (cmp[1] === "≥") return val >= rhs;
      return val === rhs;
    };
    const hits = field.options.filter(evalExpr);
    expect(hits, text).toHaveLength(1);
    return [hits[0]];
  },
  "ms6-alternative/ms6-alt-auswerten": (text, task) => {
    const [start] = numbers(text);
    const [sonne, wind] = numbers(task.given[0]);
    const rule1 = task.given[1] ?? "";
    const [, limit1, plus, minus] = numbers(rule1);
    const cond1 = rule1.includes("≥") ? sonne >= limit1 : sonne > limit1;
    const rule2 = task.given[2] ?? "";
    const [, limit2, abzug] = numbers(rule2);
    const cond2 = rule2.includes("≥") ? wind >= limit2 : wind > limit2;
    const after1 = cond1 ? start + plus : start - minus;
    return [cond2 ? after1 - abzug : after1];
  },
  "ms6-bedingte-wiederholung/ms6-schleife-durchlaeufe": (text, task) => {
    const [start] = numbers(task.given[0]);
    const [limit, step] = numbers(task.given[1]);
    let rest = start;
    let rounds = 0;
    while (rest >= limit) {
      rest -= step;
      rounds += 1;
    }
    return [text.includes("Euro") ? rest : rounds];
  },
  "ms6-schachtelung/ms6-schachtel-verfolgen": (text) => {
    const [a, b] = numbers(text);
    return [a + 1 + b];
  },
  "ms6-testen-optimieren/ms6-debug-schritte-sparen": (text) => {
    const [inner, reps] = numbers(text);
    return [reps * inner - (1 + inner)];
  },
};

describe("bonus tasks verified independently from their text", () => {
  it.each(Object.keys(SOLVE_NUMERIC_OR_STRUCTURAL))("%s", (key) => {
    const [lessonId, genId] = key.split("/");
    const gen = ALL_LESSONS.find((l) => l.id === lessonId)?.exercises.find(
      (g) => g.id === genId,
    );
    if (!gen) throw new Error(`Missing generator ${key}`);
    for (let seed = 1; seed <= 80; seed++) {
      const task = gen.make(createRng(seedFrom(`${key}:${seed}`)), 2);
      const text = strip(task.prompt);
      const mine = SOLVE_NUMERIC_OR_STRUCTURAL[key](text, task);
      const given = task.fields.map((f) =>
        f.kind === "number"
          ? f.answer
          : f.kind === "text"
            ? f.answers[0]
            : f.options[f.correctIndex],
      );
      expect(mine, `${key} seed=${seed}: ${text}`).toEqual(given);
      // Confirm checker accepts our recomputed solution.
      const inputs = task.fields.map((f, i) =>
        f.kind === "choice"
          ? String(f.options.indexOf(String(mine[i])))
          : String(mine[i]),
      );
      expect(checkTask(task, inputs).status, `${key} seed=${seed}`).toBe("correct");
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
          const task = gen.make(createRng(seedFrom(`${lesson.id}:${gen.id}:${seed}`)), 1);
          const tPrompt = norm(strip(task.prompt));
          expect(tPrompt, `${lesson.id}/${gen.id}`).not.toBe(qPrompt);
          expect(tPrompt.includes(qPrompt), `${lesson.id}/${gen.id}`).toBe(false);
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
