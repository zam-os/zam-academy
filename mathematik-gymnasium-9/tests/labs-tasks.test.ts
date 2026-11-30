import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import {
  checkTask,
  toleranceOf,
  wrongAnswerHint,
} from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { shuffleTaskChoices } from "../src/exercises/choice-order";
import { createRng, seedFrom } from "../src/exercises/rng";
import {
  applyAction,
  clampParam,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  withChanges,
} from "../src/lab/engine";
import { LAB_KINDS, labView } from "../src/lab/visuals";
import type {
  ExerciseTask,
  LabDefinition,
  LabValues,
} from "../src/model/types";
import { GOAL_WITNESSES } from "./witnesses";

/** An HTML tag or entity: wrong in text the app escapes, where it would show up literally. */
const PLAIN_TEXT_MARKUP = /<[a-z/!]|&[a-z#0-9]+;/i;
function labGrid(lab: LabDefinition): LabValues[] {
  const sliders = lab.params.filter((p) => p.type === "range").length;
  if (sliders <= 6) {
    const samples = sliders <= 2 ? 9 : sliders <= 3 ? 6 : sliders <= 4 ? 4 : 3;
    return enumerateLabGrid(lab, samples);
  }
  const rng = createRng(seedFrom(lab.kind));
  return Array.from({ length: 400 }, () => {
    const values = defaultLabValues(lab);
    for (const param of lab.params) {
      if (param.type === "range")
        values[param.key] = clampParam(
          param,
          param.min + rng.next() * (param.max - param.min),
        );
      if (param.type === "choice")
        values[param.key] = rng.pick(param.options).value;
    }
    return values;
  });
}

/** Where a handle is drawn: the centre of its circles. */
function handlePosition(
  svg: string,
  id: string,
): { x: number; y: number } | null {
  const match = new RegExp(
    `data-handle="${id}"[^>]*>\\s*<circle cx="([-\\d.]+)" cy="([-\\d.]+)"`,
  ).exec(svg);
  return match ? { x: Number(match[1]), y: Number(match[2]) } : null;
}

function answerText(task: ExerciseTask, style: "comma" | "point"): string[] {
  return task.fields.map((field) => {
    if (field.kind === "choice") return String(field.correctIndex);
    return style === "comma"
      ? fmt(field.answer, field.digits).replace("−", "-")
      : field.answer.toFixed(field.digits);
  });
}

describe("Labore", () => {
  it("draw every lesson with a registered view and keep no unused view", () => {
    const used = new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind));
    for (const kind of used) expect(labView(kind), kind).toBeDefined();
    expect([...LAB_KINDS].filter((kind) => !used.has(kind))).toEqual([]);
  });

  it("start with every slider on its own range and every choice on an option", () => {
    for (const lesson of ALL_LESSONS) {
      const values = defaultLabValues(lesson.lab);
      for (const param of lesson.lab.params) {
        expect(
          clampParam(param, values[param.key]),
          `${lesson.id}.${param.key}`,
        ).toBe(values[param.key]);
      }
      expect(new Set(lesson.lab.params.map((p) => p.key)).size).toBe(
        lesson.lab.params.length,
      );
      expect(new Set(lesson.lab.readouts.map((r) => r.key)).size).toBe(
        lesson.lab.readouts.length,
      );
      expect(new Set(lesson.lab.goals.map((g) => g.id)).size).toBe(
        lesson.lab.goals.length,
      );
    }
  });

  it("give finite readouts and a clean drawing for every grid point", () => {
    for (const lesson of ALL_LESSONS) {
      const view = labView(lesson.lab.kind);
      expect(view, lesson.lab.kind).toBeDefined();
      for (const values of labGrid(lesson.lab)) {
        const readouts = computeReadouts(lesson.lab, values);
        for (const readout of lesson.lab.readouts) {
          const value = readouts[readout.key];
          if (typeof value === "number") {
            expect(
              Number.isFinite(value),
              `${lesson.id}.${readout.key} at ${JSON.stringify(values)}`,
            ).toBe(true);
          } else {
            expect(value.length, `${lesson.id}.${readout.key}`).toBeGreaterThan(
              0,
            );
            // Readout texts are escaped when shown, so markup would appear literally.
            expect(value, `${lesson.id}.${readout.key}: markup`).not.toMatch(
              PLAIN_TEXT_MARKUP,
            );
          }
        }
        const svg = view.render(values, readouts);
        expect(svg.startsWith("<svg"), lesson.id).toBe(true);
        expect(svg.endsWith("</svg>"), lesson.id).toBe(true);
        expect(
          svg,
          `${lesson.id} draws NaN at ${JSON.stringify(values)}`,
        ).not.toContain("NaN");
        expect(svg, `${lesson.id} draws undefined`).not.toContain("undefined");
        expect(svg, `${lesson.id} draws Infinity`).not.toContain("Infinity");
        expect(svg, `${lesson.id} writes a doubled sign at ${JSON.stringify(values)}`).not.toMatch(/[−+] [−-]\d|[−-] \+/);
        expect(svg, `${lesson.id} writes an ASCII minus at ${JSON.stringify(values)}`).not.toMatch(/>[^<]*(^|[\s(=|:])-\d[^<]*</);
        const drawn = svg.replace(/<[^>]+>/g, " ");
        expect(drawn, `${lesson.id} writes a negative factor without brackets at ${JSON.stringify(values)}`).not.toMatch(/· −/);
        expect(drawn, `${lesson.id} writes a coefficient 1 at ${JSON.stringify(values)}`).not.toMatch(/(?<![\d,.])1[a-z√]/);
        // text() escapes its content: an entity passed in would be drawn literally.
        expect(svg, `${lesson.id} draws an escaped entity`).not.toMatch(/&amp;[a-z#0-9]+;|&lt;[a-z/]/i);
      }
    }
  });

  it("have a reachable witness for every Laborauftrag, and the start reaches none", () => {
    for (const lesson of ALL_LESSONS) {
      const witnesses = GOAL_WITNESSES[lesson.id];
      expect(witnesses, `witnesses for ${lesson.id}`).toBeDefined();
      expect(Object.keys(witnesses).sort()).toEqual(
        lesson.lab.goals.map((g) => g.id).sort(),
      );
      for (const goal of lesson.lab.goals) {
        const witness = {
          ...defaultLabValues(lesson.lab),
          ...witnesses[goal.id],
        };
        for (const param of lesson.lab.params) {
          if (param.type === "state") continue;
          expect(
            witnesses[goal.id][param.key],
            `${lesson.id}/${goal.id} sets ${param.key}`,
          ).toBeDefined();
          expect(
            clampParam(param, witness[param.key]),
            `${lesson.id}/${goal.id}: ${param.key} is a slider value`,
          ).toBe(witness[param.key]);
        }
        const readouts = computeReadouts(lesson.lab, witness);
        expect(
          goal.check(witness, readouts),
          `${lesson.id}/${goal.id} is reached by ${JSON.stringify(witness)}`,
        ).toBe(true);
      }
      const defaults = defaultLabValues(lesson.lab);
      const atStart = lesson.lab.goals.filter((goal) =>
        goal.check(defaults, computeReadouts(lesson.lab, defaults)),
      );
      expect(
        atStart.map((g) => g.id),
        `${lesson.id} hands out goals for free`,
      ).toEqual([]);
    }
  });

  it("move every handle along with the pointer: a drag to where it is drawn changes nothing", () => {
    for (const lesson of ALL_LESSONS) {
      const view = labView(lesson.lab.kind);
      const handles = view.handles ?? {};
      const settings = [
        defaultLabValues(lesson.lab),
        ...Object.values(GOAL_WITNESSES[lesson.id] ?? {}).map((w) => ({
          ...defaultLabValues(lesson.lab),
          ...w,
        })),
      ];
      for (const [id, spec] of Object.entries(handles)) {
        for (const key of [spec.x, spec.y]) {
          if (key)
            expect(
              lesson.lab.params.some(
                (p) => p.key === key && p.type !== "state",
              ),
              `${lesson.id}: handle ${id} steps ${key}`,
            ).toBe(true);
        }
        for (const values of settings) {
          const svg = view.render(values, computeReadouts(lesson.lab, values));
          const at = handlePosition(svg, id);
          if (!at) continue; // a handle may be hidden in another view of the lab
          const changes = spec.drag(at, values);
          const moved = withChanges(lesson.lab, values, changes);
          for (const key of Object.keys(changes)) {
            const param = lesson.lab.params.find((p) => p.key === key);
            expect(
              param,
              `${lesson.id}: handle ${id} drags ${key}`,
            ).toBeDefined();
            if (param?.type !== "range") continue;
            expect(
              Math.abs(moved[key] - values[key]),
              `${lesson.id}: handle ${id} jumps on ${key} at ${JSON.stringify(values)}`,
            ).toBeLessThanOrEqual(param.step + 1e-9);
          }
        }
      }
    }
  });

  it("run their actions without leaving the ranges, and changing a slider starts a simulation over", () => {
    for (const lesson of ALL_LESSONS) {
      for (const action of lesson.lab.actions ?? []) {
        let values = defaultLabValues(lesson.lab);
        for (let i = 0; i < 5; i++)
          values = applyAction(lesson.lab, values, action.id);
        for (const param of lesson.lab.params) {
          expect(
            Number.isFinite(values[param.key]),
            `${lesson.id}/${action.id} ${param.key}`,
          ).toBe(true);
          expect(clampParam(param, values[param.key])).toBe(values[param.key]);
        }
        const readouts = computeReadouts(lesson.lab, values);
        expect(labView(lesson.lab.kind).render(values, readouts)).not.toContain(
          "NaN",
        );
        const slider = lesson.lab.params.find(
          (p) => p.type === "range" || p.type === "choice",
        );
        const states = lesson.lab.params.filter(
          (p) => p.type === "state" && p.resetOnChange,
        );
        if (slider && states.length > 0) {
          const other =
            slider.type === "range"
              ? values[slider.key] === slider.max
                ? slider.min
                : slider.max
              : slider.options.find((o) => o.value !== values[slider.key])!.value;
          const changed = withChanges(lesson.lab, values, {
            [slider.key]: other,
          });
          for (const state of states) {
            expect(changed[state.key], `${lesson.id}: ${state.key} restarts`).toBe(
              state.value,
            );
          }
        }
      }
    }
  });
});

describe("Aufgaben", () => {
  it("generate solvable tasks along the task streams learners get, on both levels", () => {
    for (const lesson of ALL_LESSONS) {
      for (const level of [1, 2] as const) {
        // The app seeds task number `counter` of a lesson and level exactly so
        // (main.ts, startTask), alternating between the lesson's generators.
        for (let counter = 1; counter <= 80; counter++) {
          const generator =
            lesson.exercises[(counter - 1) % lesson.exercises.length];
          const rng = createRng(seedFrom(`${lesson.id}:${level}:${counter}`));
          const task = shuffleTaskChoices(generator.make(rng, level), rng);
          const where = `${lesson.id}/${generator.id} L${level} task ${counter}`;
          expect(task.fields.length, where).toBeGreaterThan(0);
          expect(task.prompt.length, where).toBeGreaterThan(30);
          expect(
            task.steps.length,
            `${where}: a tip and a result`,
          ).toBeGreaterThanOrEqual(2);
          expect(task.steps[task.steps.length - 1], where).toContain(
            "<strong>",
          );
          if (level === 1) expect(task.formulaHint, where).toBeTruthy();
          const html = [
            task.prompt,
            ...task.given,
            ...task.steps,
            task.formulaHint ?? "",
          ].join(" ");
          expect(html, where).not.toMatch(
            /NaN|undefined|Infinity|\+ −|− −|\+ -/,
          );
          // Negative numbers carry a real minus sign (−), as fmt() writes them.
          expect(
            html.replace(/<[^>]+>/g, " "),
            `${where}: hyphen as minus`,
          ).not.toMatch(/(^|[\s(=:|,{±])-\d/);
          for (const field of task.fields) {
            if (field.kind === "number") {
              expect(
                Number.isFinite(field.answer),
                `${where}: ${field.label}`,
              ).toBe(true);
              if (
                field.unit === "" &&
                /^(P\(|h[_₁₂₃]|Relative Häufigkeit)/.test(field.label)
              ) {
                expect(
                  field.answer,
                  `${where}: probability in [0; 1]`,
                ).toBeGreaterThanOrEqual(0);
                expect(
                  field.answer,
                  `${where}: probability in [0; 1]`,
                ).toBeLessThanOrEqual(1);
              }
              expect(toleranceOf(field), where).toBeLessThan(
                Math.abs(field.answer) * 0.05 + 0.06,
              );
              expect(field.unit, `${where}: markup in unit`).not.toMatch(
                PLAIN_TEXT_MARKUP,
              );
            } else {
              for (const option of field.options) {
                expect(option, `${where}: markup in an option`).not.toMatch(
                  PLAIN_TEXT_MARKUP,
                );
              }
              expect(field.correctIndex, where).toBeGreaterThanOrEqual(0);
              expect(field.correctIndex, where).toBeLessThan(
                field.options.length,
              );
            }
          }
          // The learner types the rounded result with a decimal comma or point.
          expect(checkTask(task, answerText(task, "comma")).status, where).toBe(
            "correct",
          );
          expect(checkTask(task, answerText(task, "point")).status, where).toBe(
            "correct",
          );
          // A value far off is wrong, and the hint says something.
          const wrong = task.fields.map((field) =>
            field.kind === "choice"
              ? String((field.correctIndex + 1) % field.options.length)
              : String(field.answer + 8),
          );
          const result = checkTask(task, wrong);
          expect(result.status, where).toBe("wrong");
          expect(wrongAnswerHint(task, result).length, where).toBeGreaterThan(
            10,
          );
          // Every slip the task predicts is a wrong answer.
          for (const field of task.fields) {
            if (field.kind !== "number") continue;
            for (const slip of field.slips ?? []) {
              expect(
                Math.abs(slip.value - field.answer) > toleranceOf(field),
                `${where}: slip ${slip.value} equals the answer ${field.answer}`,
              ).toBe(true);
            }
          }
        }
      }
    }
  });

  it("write terms the way a textbook does: no 1x, no − 1 ·, no + 0, no thousands point", () => {
    // `(?<![\d,.])1` keeps 10x, 2,1x and 0,1x out; the HTML tags become spaces, so a
    // stacked fraction 1/x is no "1x". A factor 1 in front of a variable or a bracket
    // with one is flagged, a substitution such as "4 · 1 · (−2)" is not.
    const notations: Array<[RegExp, string]> = [
      [/(?<![\d,.])1[a-zα-ω√]/, "coefficient 1"],
      [/(?<!· )(?<![\d,.])1 · [([]*[a-z]/, "factor 1"],
      [/[+−] 0(?![\d,.])/, "zero term"],
      [/· −/, "negative factor without brackets"],
      [/(?<![\d,.])1 (Erwachsene|Jugendliche|Kinder|Personen|Karten|Lösungen|Nullstellen|Schnittpunkte|Ergebnisse|Schritte)\b/, "plural after 1"],
      [/\d\.\d{3}(?!\d)/, "thousands point"],
    ];
    const problems = new Map<string, string>();
    for (const lesson of ALL_LESSONS) {
      for (const generator of lesson.exercises) {
        for (const level of [1, 2] as const) {
          for (let counter = 1; counter <= 300; counter++) {
            const rng = createRng(seedFrom(`${lesson.id}:${level}:${counter}`));
            const task = generator.make(rng, level);
            const texts = [
              task.prompt,
              ...task.given,
              ...task.steps,
              task.formulaHint ?? "",
              task.feedbackHint ?? "",
              ...task.fields.flatMap((field) =>
                field.kind === "choice"
                  ? [field.label, ...field.options]
                  : [field.label, ...(field.slips ?? []).map((slip) => slip.hint)],
              ),
            ].map((html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
            for (const text of texts) {
              for (const [pattern, name] of notations) {
                const key = `${generator.id} L${level}: ${name}`;
                const hit = text.match(pattern);
                if (hit && !problems.has(key)) {
                  const at = hit.index ?? 0;
                  problems.set(key, text.slice(Math.max(0, at - 30), at + 30));
                }
              }
            }
          }
        }
      }
    }
    expect(Object.fromEntries(problems)).toEqual({});
  });

  it("keeps the mathematics behind selected generators exact", () => {
    const byId = new Map(ALL_LESSONS.flatMap((l) => l.exercises.map((e) => [e.id, e] as const)));
    const num = (task: ExerciseTask, i: number) => {
      const f = task.fields[i];
      if (f.kind !== "number") throw new Error("number field expected");
      return f.answer;
    };
    const chosen = (task: ExerciseTask, i: number) => {
      const f = task.fields[i];
      if (f.kind !== "choice") throw new Error("choice field expected");
      return f.options[f.correctIndex];
    };
    for (let seed = 1; seed <= 200; seed++) {
      const quad = byId.get("qf-loesungsformel")!.make(createRng(seed), 1);
      const { a, b, c } = quad.meta!;
      for (const i of [0, 1]) expect(a * num(quad, i) ** 2 + b * num(quad, i) + c).toBeCloseTo(0, 9);

      const converse = byId.get("py-umkehrung-pruefen")!.make(createRng(seed), 1);
      expect(chosen(converse, 2) === "ja").toBe(num(converse, 0) === num(converse, 1));
      expect(converse.meta!.right === 1).toBe(num(converse, 0) === num(converse, 1));

      const similar = byId.get("ae-dreieck-winkel")!.make(createRng(seed), 1);
      expect(chosen(similar, 1).startsWith("ja")).toBe(similar.meta!.similar === 1);

      const angles = byId.get("sk-winkel-bestimmen")!.make(createRng(seed), 1);
      for (const i of [0, 1]) expect(Math.sin((num(angles, i) * Math.PI) / 180)).toBeCloseTo(angles.meta!.v, 9);

      const add = byId.get("wv-additionssatz")!.make(createRng(seed), 2);
      const { pa, pb, pi } = add.meta!;
      expect(pi).toBeLessThanOrEqual(Math.min(pa, pb) + 1e-9);
      expect(pa + pb - pi).toBeLessThanOrEqual(1 + 1e-9);

      const roots = byId.get("pf-gleichung")!.make(createRng(seed), 2);
      const { n, k, d, sign, b: base } = roots.meta!;
      expect(k * num(roots, 0) ** n + d).toBeCloseTo(k * sign * base ** n + d, 9);
    }
  });
});
