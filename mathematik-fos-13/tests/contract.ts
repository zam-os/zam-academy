import { expect } from "vitest";
import { checkTask, toleranceOf, wrongAnswerHint } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { createRng, seedFrom } from "../src/exercises/rng";
import {
  applyAction,
  clampParam,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  withChanges,
} from "../src/lab/engine";
import type { LabView } from "../src/lab/svg";
import { labView } from "../src/lab/visuals";
import type { ExerciseTask, LabDefinition, LabValues, Lesson } from "../src/model/types";

/**
 * Definitions- and Wertemenge are written 𝔻 and 𝕎 in every stage. A plain D
 * or W naming a set is a slip; in a card it would also make the answer stand
 * out from its distractors.
 */
const PLAIN_SET =
  /(?<![\w$.])[DW] = (?:ℝ|\\?\{)|(?:\bin|∉|\bzu) [DW](?![\w(₁₂ₙ'′])|menge [DW]\b|(?<![\w$.])[DW] und [DW]\b|(?<![\w$.])[DW]\(f|(?<![\w$.])D: 0 </;

/**
 * main.ts escapes some fields (`esc()`) and writes others with `textContent`:
 * an HTML entity in them reaches the learner as literal "&gt;". Only the raw
 * HTML fields (explanationHtml, formula.html, prompt, given, formulaHint, steps
 * and the labels of answer fields) may carry entities.
 */
export const ESCAPED_ENTITY = /&(?:[a-zA-Z][a-zA-Z0-9]*|#\d+|#x[0-9a-f]+);/i;

/** The tags the package writes into the HTML fields of a lesson or a task. */
const HTML_TAGS =
  "strong|em|span|sub|sup|br|p|li|ul|ol|div|small|code|table|thead|tbody|tr|th|td|dl|dt|dd|h[1-6]|a|img|hr|blockquote|section|article|nav|header|footer|figure|figcaption|mark|kbd|abbr|time";
/**
 * A "<" that opens no known tag. A lone "<" shows as text, but "<y" or
 * "x<y" is swallowed as a tag: the learner reads "x" and loses the rest.
 */
const RAW_LT = new RegExp(
  `<(?![a-zA-Z/!?])|<(?!(?:${HTML_TAGS})\\b)[a-zA-Z]|</(?!(?:${HTML_TAGS})\\b)[a-zA-Z]`,
  "u",
);

/**
 * A factor in brackets twice, as in "(x (x + 2))": shifted() already returns
 * its brackets. Any variable and no space at all count as well, as in
 * "(t(t − 3))".
 */
const DOUBLE_FACTOR = /\(\s*[a-zA-Z]\s*\(\s*[a-zA-Z]\s*[+\-−]/;

export const plain = (html: string) => html.replace(/<[^>]+>/g, " ");

/**
 * The settings a lab test walks: the full grid for few sliders, a coarser
 * one for more, and 400 seeded random settings for labs with many sliders.
 */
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
      if (param.type === "range") values[param.key] = clampParam(param, param.min + rng.next() * (param.max - param.min));
      if (param.type === "choice") values[param.key] = rng.pick(param.options).value;
    }
    return values;
  });
}

/** Where a handle is drawn: the centre of its circles. */
function handlePosition(svg: string, id: string): { x: number; y: number } | null {
  const match = new RegExp(`data-handle="${id}"[^>]*>\\s*<circle cx="([-\\d.]+)" cy="([-\\d.]+)"`).exec(svg);
  return match ? { x: Number(match[1]), y: Number(match[2]) } : null;
}

function answerText(task: ExerciseTask, style: "comma" | "point"): string[] {
  return task.fields.map((field) => {
    if (field.kind === "choice") return String(field.correctIndex);
    return style === "comma" ? fmt(field.answer, field.digits).replace("−", "-") : field.answer.toFixed(field.digits);
  });
}

/** Everything the reference suite checks about one lesson's lab. */
export function checkLab(
  lesson: Lesson,
  view: LabView = labView(lesson.lab.kind),
  goalWitnesses: Record<string, Record<string, LabValues>> = {},
): void {
  const lab = lesson.lab;
  const values = defaultLabValues(lab);
  for (const param of lab.params) {
    expect(clampParam(param, values[param.key]), `${lesson.id}.${param.key}`).toBe(values[param.key]);
  }
  expect(new Set(lab.params.map((p) => p.key)).size, `${lesson.id} params`).toBe(lab.params.length);
  expect(new Set(lab.readouts.map((r) => r.key)).size, `${lesson.id} readouts`).toBe(lab.readouts.length);
  expect(new Set(lab.goals.map((g) => g.id)).size, `${lesson.id} goals`).toBe(lab.goals.length);

  expect(view, lesson.lab.kind).toBeDefined();
  for (const setting of labGrid(lab)) {
    const readouts = computeReadouts(lab, setting);
    for (const readout of lab.readouts) {
      const value = readouts[readout.key];
      if (typeof value === "number") {
        expect(Number.isFinite(value), `${lesson.id}.${readout.key} at ${JSON.stringify(setting)}`).toBe(true);
      } else {
        expect(value.length, `${lesson.id}.${readout.key} at ${JSON.stringify(setting)}`).toBeGreaterThan(0);
        expect(value, `${lesson.id}.${readout.key} writes a set as D or W`).not.toMatch(PLAIN_SET);
        // main.ts escapes a readout value as well: an entity would show as "&gt;".
        expect(value, `${lesson.id}.${readout.key} at ${JSON.stringify(setting)} carries an entity that main.ts escapes again`).not.toMatch(ESCAPED_ENTITY);
      }
    }
    const svg = view.render(setting, readouts);
    expect(svg.startsWith("<svg"), lesson.id).toBe(true);
    expect(svg.endsWith("</svg>"), lesson.id).toBe(true);
    expect(svg, `${lesson.id} draws NaN at ${JSON.stringify(setting)}`).not.toContain("NaN");
    expect(svg, `${lesson.id} draws undefined`).not.toContain("undefined");
    expect(svg, `${lesson.id} draws Infinity`).not.toContain("Infinity");
    // svg.ts escapes every text it draws: an entity in a view's string shows as "&lt;".
    expect(svg, `${lesson.id} escapes an entity twice at ${JSON.stringify(setting)}`).not.toMatch(
      /&amp;(?:gt|lt|amp|quot|nbsp|#\d+|#x[0-9a-f]+);/i,
    );
    expect(plain(svg), `${lesson.id} writes a set as D or W`).not.toMatch(PLAIN_SET);
  }

  const settings = labGrid(lab);
  const found: Record<string, LabValues> = {};
  for (const goal of lab.goals) {
    const witness = settings.find((setting) =>
      goal.check(setting, computeReadouts(lab, setting)),
    );
    if (witness) found[goal.id] = witness;
  }
  const witnesses = goalWitnesses[lesson.id] ?? found;
  expect(Object.keys(witnesses).sort(), `witnesses for ${lesson.id}`).toEqual(
    lab.goals.map((goal) => goal.id).sort(),
  );
  for (const goal of lab.goals) {
    const witness = { ...values, ...witnesses[goal.id] };
    for (const param of lab.params) {
      if (param.type === "state") continue;
      expect(witnesses[goal.id][param.key], `${lesson.id}/${goal.id} sets ${param.key}`).toBeDefined();
      expect(clampParam(param, witness[param.key]), `${lesson.id}/${goal.id}: ${param.key} is a slider value`).toBe(witness[param.key]);
    }
    expect(goal.check(witness, computeReadouts(lab, witness)), `${lesson.id}/${goal.id} is reached by ${JSON.stringify(witness)}`).toBe(true);
  }
  const atStart = lab.goals.filter((goal) => goal.check(values, computeReadouts(lab, values)));
  expect(atStart.map((g) => g.id), `${lesson.id} hands out goals for free`).toEqual([]);

  const handles = view.handles ?? {};
  const handleSettings = [
    values,
    ...Object.values(witnesses).map((w) => ({ ...values, ...w })),
  ];
  for (const [id, spec] of Object.entries(handles)) {
    for (const key of [spec.x, spec.y]) {
      if (key) expect(lab.params.some((p) => p.key === key && p.type !== "state"), `${lesson.id}: handle ${id} steps ${key}`).toBe(true);
    }
    for (const setting of handleSettings) {
      const svg = view.render(setting, computeReadouts(lab, setting));
      const at = handlePosition(svg, id);
      if (!at) continue; // a handle may be hidden in another view of the lab
      const changes = spec.drag(at, setting);
      const moved = withChanges(lab, setting, changes);
      for (const key of Object.keys(changes)) {
        const param = lab.params.find((p) => p.key === key);
        expect(param, `${lesson.id}: handle ${id} drags ${key}`).toBeDefined();
        if (param?.type !== "range") continue;
        expect(Math.abs(moved[key] - setting[key]), `${lesson.id}: handle ${id} jumps on ${key}`).toBeLessThanOrEqual(param.step + 1e-9);
      }
    }
  }

  for (const action of lab.actions ?? []) {
    let current = values;
    for (let i = 0; i < 5; i++) current = applyAction(lab, current, action.id);
    for (const param of lab.params) {
      expect(Number.isFinite(current[param.key]), `${lesson.id}/${action.id} ${param.key}`).toBe(true);
      expect(clampParam(param, current[param.key])).toBe(current[param.key]);
    }
    expect(view.render(current, computeReadouts(lab, current))).not.toContain("NaN");
    const slider = lab.params.find((p) => p.type === "range" || p.type === "choice");
    const states = lab.params.filter((p) => p.type === "state" && p.resetOnChange);
    if (slider && states.length > 0) {
      const other = slider.type === "range" ? (current[slider.key] === slider.max ? slider.min : slider.max) : slider.options.find((o) => o.value !== current[slider.key])!.value;
      const changed = withChanges(lab, current, { [slider.key]: other });
      for (const state of states) expect(changed[state.key], `${lesson.id}: ${state.key} restarts`).toBe(state.value);
    }
  }
}

/** Everything the reference suite checks about one lesson's generated tasks. */
export function checkTasks(lesson: Lesson): void {
  for (const level of [1, 2] as const) {
    // The app seeds task number `counter` of a lesson and level exactly so
    // (main.ts, startTask), alternating between the lesson's generators.
    for (let counter = 1; counter <= 80; counter++) {
      const generator = lesson.exercises[(counter - 1) % lesson.exercises.length];
      const task = generator.make(createRng(seedFrom(`${lesson.id}:${level}:${counter}`)), level);
      const where = `${lesson.id}/${generator.id} L${level} task ${counter}`;
      expect(task.fields.length, where).toBeGreaterThan(0);
      expect(task.prompt.length, where).toBeGreaterThan(30);
      expect(task.steps.length, `${where}: a tip and a result`).toBeGreaterThanOrEqual(2);
      expect(task.steps[task.steps.length - 1], where).toContain("<strong>");
      if (level === 1) expect(task.formulaHint, where).toBeTruthy();
      const html = [task.prompt, ...task.given, ...task.steps, task.formulaHint ?? ""].join(" ");
      expect(html, where).not.toMatch(/NaN|undefined|Infinity|\+ −|− −|\+ -/);
      const shown = [html, ...task.fields.flatMap((field) => [field.label, ...(field.kind === "choice" ? field.options : (field.slips ?? []).map((slip) => slip.hint))])];
      for (const part of shown) expect(plain(part), `${where}: a set written as D or W`).not.toMatch(PLAIN_SET);
      for (const part of shown) expect(part, `${where}: a factor in brackets twice`).not.toMatch(DOUBLE_FACTOR);
      // Options, units and slip hints are escaped; an entity in them would show as "&gt;".
      const escaped = task.fields.flatMap((field) => [
        field.kind === "number" ? field.unit : "",
        ...(field.kind === "choice" ? field.options : (field.slips ?? []).map((slip) => slip.hint)),
      ]);
      for (const part of escaped) expect(part, `${where}: HTML entity in an escaped field`).not.toMatch(ESCAPED_ENTITY);
      // prompt, given, formulaHint, steps and the field labels are raw HTML: a "<" that opens no tag is a slip.
      const rawHtml = [task.prompt, ...task.given, ...task.steps, task.formulaHint ?? "", ...task.fields.map((field) => field.label)];
      for (const part of rawHtml) expect(part, `${where}: a raw "<" in an HTML field`).not.toMatch(RAW_LT);
      // Negative numbers carry a real minus sign (−), as fmt() writes them.
      expect(html.replace(/<[^>]+>/g, " "), `${where}: hyphen as minus`).not.toMatch(/(^|[\s(=:|,{±])-\d/);
      for (const field of task.fields) {
        if (field.kind === "number") {
          expect(Number.isFinite(field.answer), `${where}: ${field.label}`).toBe(true);
          expect(toleranceOf(field), where).toBeLessThan(Math.abs(field.answer) * 0.05 + 0.06);
        } else {
          expect(field.correctIndex, where).toBeGreaterThanOrEqual(0);
          expect(field.correctIndex, where).toBeLessThan(field.options.length);
        }
      }
      // The learner types the rounded result with a decimal comma or point.
      expect(checkTask(task, answerText(task, "comma")).status, where).toBe("correct");
      expect(checkTask(task, answerText(task, "point")).status, where).toBe("correct");
      if (task.anyOrder?.length) {
        const typed = answerText(task, "comma");
        const swappable = task.anyOrder;
        const reversed = [...typed];
        swappable.forEach((index, k) => (reversed[index] = typed[swappable[swappable.length - 1 - k]]));
        expect(checkTask(task, reversed).status, `${where} reversed`).toBe("correct");
        for (const index of swappable) expect(task.fields[index].kind, where).toBe("number");
      }
      // A value far off is wrong, and the hint says something.
      const farOff = (answer: number) => {
        const far = Math.round((answer * 3 + 7) * 1e6) / 1e6;
        return Math.abs(far - answer) < 1 ? answer + 50 : far;
      };
      const wrong = task.fields.map((field) =>
        field.kind === "choice" ? String((field.correctIndex + 1) % field.options.length) : String(farOff(field.answer)),
      );
      const result = checkTask(task, wrong);
      expect(result.status, where).toBe("wrong");
      expect(wrongAnswerHint(task, result).length, where).toBeGreaterThan(10);
      for (const field of task.fields) {
        if (field.kind !== "number") continue;
        for (const slip of field.slips ?? []) {
          expect(Math.abs(slip.value - field.answer) > toleranceOf(field), `${where}: slip ${slip.value} equals the answer ${field.answer}`).toBe(true);
        }
      }
    }
  }
}

/** The German writing conventions of every text a learner reads in a lesson. */
export function checkWriting(lesson: Lesson): void {
  const texts = [
    lesson.title,
    lesson.subtitle,
    lesson.whyItMatters,
    lesson.explanationHtml,
    ...lesson.formulas.flatMap((formula) => [formula.name, formula.html, formula.quantities ?? ""]),
    lesson.quiz.question,
    ...lesson.quiz.options,
    lesson.quiz.explanation,
    lesson.lab.title,
    lesson.lab.intro,
    ...lesson.lab.params.flatMap((param) => [(param as { label?: string }).label ?? "", ...(param.type === "choice" ? param.options.map((o) => o.label) : [])]),
    ...lesson.lab.readouts.map((readout) => readout.label),
    ...lesson.lab.goals.map((goal) => goal.text),
  ];
  for (const text of texts) {
    expect(plain(text), lesson.id).not.toMatch(PLAIN_SET);
    // Decimal comma: a decimal point between digits is a slip, unless it is
    // German thousands grouping (10.000, 13.983.816).
    for (const match of plain(text).matchAll(/\d+(?:\.\d+)+/g)) {
      if (!/^\d{1,3}(?:\.\d{3})+$/.test(match[0])) {
        expect(match[0], `${lesson.id}: decimal point in "${text}"`).toBeUndefined();
      }
    }
  }

  // The fields main.ts escapes or writes with textContent.
  const escaped: Array<[string, string]> = [
    ["title", lesson.title],
    ["subtitle", lesson.subtitle],
    ["lehrplan", lesson.lehrplan],
    ["whyItMatters", lesson.whyItMatters],
    ["celebrationMessage", lesson.celebrationMessage],
    ["quiz.question", lesson.quiz.question],
    ...lesson.quiz.options.map((option, i) => [`quiz.options[${i}]`, option] as [string, string]),
    ["quiz.explanation", lesson.quiz.explanation],
    ...lesson.formulas.flatMap(
      (formula, i) =>
        [
          [`formulas[${i}].name`, formula.name],
          [`formulas[${i}].quantities`, formula.quantities ?? ""],
        ] as Array<[string, string]>,
    ),
    ["lab.title", lesson.lab.title],
    ["lab.intro", lesson.lab.intro],
    ...lesson.lab.params.flatMap(
      (param, i) =>
        [
          [`lab.params[${i}].label`, (param as { label?: string }).label ?? ""],
          ...(param.type === "choice"
            ? param.options.map((option, k) => [`lab.params[${i}].options[${k}].label`, option.label] as [string, string])
            : []),
        ] as Array<[string, string]>,
    ),
    ...lesson.lab.readouts.map((readout, i) => [`lab.readouts[${i}].label`, readout.label] as [string, string]),
    ...lesson.lab.goals.map((goal, i) => [`lab.goals[${i}].text`, goal.text] as [string, string]),
    ...(lesson.lab.actions ?? []).map((action, i) => [`lab.actions[${i}].label`, action.label] as [string, string]),
  ];
  for (const [where, text] of escaped) {
    expect(text, `${lesson.id}: ${where} carries an entity that main.ts escapes again`).not.toMatch(ESCAPED_ENTITY);
  }
}
