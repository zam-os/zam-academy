import { afterEach, describe, expect, it, vi } from "vitest";
import {
  type AllLabStates,
  bindLab,
  initialLabStates,
  LAB_REFS,
  labHtml,
  liveSlotUpdater,
} from "../src/labs";
import type { LabKind } from "../src/model/types";
import {
  changeFriction,
  EASY_LIMIT,
  evaluateFriction,
  FRICTION_INITIAL,
  FRICTION_TASKS,
  type FrictionState,
  type SliderValue,
} from "../src/models/friction-lab";
import { changeHelp, evaluateHelp, HELP_CASES, HELP_INITIAL, IMMEDIATE_OPTIONS, isSolved } from "../src/models/help-lab";
import {
  BASE_STRENGTH,
  changeLoad,
  evaluateLoad,
  LOAD_INITIAL,
  LOAD_PERSONS,
  type LoadState,
  pointsOf,
  RECOVERY_KEYS,
  TARGETS,
  TASK_KEYS,
  WEEKDAYS,
} from "../src/models/load-lab";
import {
  changeMedia,
  evaluateMedia,
  EVENINGS,
  MEDIA_GROUPS,
  MEDIA_INITIAL,
  type MediaState,
  PULL_LIMIT,
} from "../src/models/media-lab";
import {
  changeMix,
  evaluateMix,
  EXPERIENCES,
  FREE_MINUTES,
  MIX_BLOCKS,
  MIX_INITIAL,
  MIX_PERSONS,
  type MixState,
} from "../src/models/mix-lab";
import {
  changePlan,
  evaluatePlan,
  isStrongPlan,
  MANY_PLANS,
  MAX_PLANS,
  PLAN_FIELDS,
  PLAN_INITIAL,
  PLAN_PERSONS,
  type PlanState,
} from "../src/models/plan-lab";
import {
  changeRecovery,
  DAYS,
  evaluateRecovery,
  RECOVERY_GROUPS,
  RECOVERY_INITIAL,
  type RecoveryState,
} from "../src/models/recovery-lab";
import {
  changeRest,
  clock,
  evaluateRest,
  LEGAL_REST,
  REST_CASES,
  REST_INITIAL,
  REST_LIMITS,
  type RestState,
  restText,
  WAY_RANGE,
} from "../src/models/rest-lab";
import { findRef } from "../src/curriculum";
import { esc } from "../src/workshop";

const labWith = (kind: LabKind, change: Partial<AllLabStates>): string => labHtml(kind, { ...initialLabStates(), ...change });
const doneGoals = (goals: readonly { readonly id: string; readonly done: boolean }[]): string[] =>
  goals.filter((g) => g.done).map((g) => g.id);

/** All 162 finished settings of lab 1a. */
const RECOVERY_STATES: RecoveryState[] = DAYS.flatMap((d) =>
  RECOVERY_GROUPS.reduce<RecoveryState[]>(
    (states, g) => states.flatMap((s) => g.options.map((o) => changeRecovery(s, g.key, o.id))),
    [{ ...RECOVERY_INITIAL, day: d.id }],
  ),
);

describe("Hauptlabor 1a: Erholungs-Modell", () => {
  it("starts open: no verdict, no arrow with a direction and no goal", () => {
    const ev = evaluateRecovery(RECOVERY_INITIAL);
    expect(ev.result).toBe("open");
    expect(doneGoals(ev.goals)).toEqual([]);
    const html = labHtml("recovery-model", initialLabStates());
    expect(html.match(/data-direction="open"/g)).toHaveLength(4);
    expect(html).toContain('data-sun="open"');
    expect(html).not.toContain('class="lab-ok"');
  });

  it("stays open until all four decisions are made", () => {
    for (const full of RECOVERY_STATES.filter((_, i) => i % 7 === 0)) {
      for (const g of RECOVERY_GROUPS) {
        const ev = evaluateRecovery(changeRecovery(full, g.key, "unselected"));
        expect(ev.result).toBe("open");
        expect(ev.summary).toBe("Noch 1 Entscheidung offen.");
        expect(doneGoals(ev.goals)).toEqual([]);
      }
    }
  });

  it("judges all 162 settings consistently in rules, text and picture", () => {
    expect(RECOVERY_STATES).toHaveLength(162);
    const reached = new Set<string>();
    const rank = { open: -1, tips: 0, shaky: 1, relief: 2, stable: 3 } as const;
    for (const state of RECOVERY_STATES) {
      const at = JSON.stringify(state);
      const ev = evaluateRecovery(state);
      const harms = ev.rows.filter((r) => r.option!.direction === "harms").length;
      // No evening makes up for a load that stays too high for months.
      if (state.day === "lasting" && state.load !== "drop") {
        expect(ev.result, at).not.toBe("stable");
        expect(ev.notes.at(-1), at).toContain("Kein Abendprogramm ersetzt");
      }
      if (harms > 0) expect(["tips", "shaky"], at).toContain(ev.result);
      if (harms > 0 && state.day !== "calm") expect(ev.result, at).toBe("tips");
      // A single harmful choice on a calm day is named; without one, something helpful is missing.
      if (state.day === "calm" && ev.result === "shaky") {
        const harmful = ev.rows.find((r) => r.option!.direction === "harms");
        expect(ev.summary, at).toBe(
          harmful
            ? `Eine Wahl schadet: „${harmful.option!.short}“. Tausche sie aus.`
            : "Es schadet nichts Entscheidendes, aber es fehlt noch etwas, das hilft.",
        );
      }
      // The paradox: the same evening is never judged better after a stressful day than after a calm one.
      const [calm, busy, lasting] = DAYS.map((d) => rank[evaluateRecovery({ ...state, day: d.id }).result]);
      expect(busy!, at).toBeLessThanOrEqual(calm!);
      expect(lasting!, at).toBeLessThanOrEqual(calm!);
      // Dropping a task never makes the next day worse than carrying on as before.
      expect(rank[evaluateRecovery({ ...state, load: "drop" }).result], at).toBeGreaterThanOrEqual(
        rank[evaluateRecovery({ ...state, load: "same" }).result],
      );
      // A stricter resolution changes nothing.
      expect(evaluateRecovery({ ...state, load: "discipline" }).result, at).toBe(evaluateRecovery({ ...state, load: "same" }).result);

      const html = labWith("recovery-model", { recovery: state });
      expect(html, at).toContain(`data-sun="${ev.result}"`);
      for (const r of ev.rows) {
        expect(html, at).toContain(`data-row="${r.key}" data-direction="${r.option!.direction}"`);
        expect(ev.notes, at).toContain(`${r.row}: ${r.option!.why}`);
      }
      expect(html.includes("data-headwind"), at).toBe(state.day !== "calm");
      expect(html.includes('class="lab-ok"'), at).toBe(ev.result === "stable");
      doneGoals(ev.goals).forEach((id) => reached.add(id));
    }
    expect([...reached].sort()).toEqual(["rm-busy", "rm-lasting", "rm-paradox"]);
  });

  it("claims no numbers and backs every option with a known source", () => {
    for (const g of RECOVERY_GROUPS) {
      for (const o of g.options) {
        expect(o.short.length, o.id).toBeLessThanOrEqual(30);
        expect(o.refs.length, o.id).toBeGreaterThan(0);
        for (const id of o.refs) expect(findRef(id), id).toBeDefined();
      }
    }
    for (const state of RECOVERY_STATES) expect(evaluateRecovery(state).summary).not.toMatch(/%|\d/);
  });
});

describe("Hauptlabor 1b: Warnzeichen- und Hilfe-Lotse", () => {
  /** Pinned apart from the model: case → every accepted pair of answers. */
  const SOLUTIONS: Record<string, readonly string[]> = {
    announced: ["call-112+stay"],
    thoughts: ["call-112+clinic", "help-today+clinic"],
    withdrawal: ["call-112+stay"],
    "quit-alone": ["not-abrupt+practice"],
    nodding: ["stop-driving+nap"],
    "still-sleepy": ["stop-driving+pickup"],
    "low-mood": ["no-emergency+appointment"],
    exertion: ["no-emergency+appointment"],
    "hard-days": ["no-emergency+rest"],
    tax: ["no-emergency+handle"],
  };

  it("starts without a verdict, a solved case or a goal", () => {
    const ev = evaluateHelp(HELP_INITIAL);
    expect(ev.pill).toBe("noch offen");
    expect(doneGoals(ev.goals)).toEqual([]);
    const html = labHtml("help-guide", initialLabStates());
    expect(html).not.toContain("data-verdict");
    expect(html).toContain('data-follow="open"');
    expect(html.match(/data-done="false"/g)).toHaveLength(10);
  });

  it("accepts exactly the pinned answers in all 150 combinations and explains every other one", () => {
    expect(HELP_CASES.map((c) => c.id)).toEqual(Object.keys(SOLUTIONS));
    expect(HELP_CASES.map((c) => c.nr)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    let combinations = 0;
    for (const scene of HELP_CASES) {
      const accepted: string[] = [];
      for (const immediate of IMMEDIATE_OPTIONS) {
        for (const follow of scene.followUps) {
          combinations++;
          const pair = `${immediate.id}+${follow.id}`;
          const at = `${scene.id} ${pair}`;
          let state = changeHelp(HELP_INITIAL, "caseId", scene.id);
          state = changeHelp(state, "immediate", immediate.id);
          state = changeHelp(state, "followUp", follow.id);
          const ev = evaluateHelp(state);
          const ok = isSolved(scene.id, immediate.id, follow.id);
          if (ok) accepted.push(pair);
          expect(state.solved, at).toEqual(ok ? [scene.id] : []);
          expect(ev.statusLevel === "ok", at).toBe(ok);
          const html = labWith("help-guide", { help: state });
          expect(html.includes('class="lab-ok"'), at).toBe(ok);
          // The feedback names both decisions of this case.
          expect(ev.notes, at).toEqual([`Jetzt sofort: ${ev.immediate!.text}`, `Danach: ${follow.text}`]);
          expect(html, at).toContain(`data-lane="${immediate.id}" data-verdict="${ev.immediate!.verdict}"`);
          expect(html, at).toContain(`data-follow="${follow.verdict}"`);
        }
      }
      expect(accepted.sort(), scene.id).toEqual([...SOLUTIONS[scene.id]!].sort());
    }
    expect(combinations).toBe(150);
  });

  it("treats a missed emergency as a hazard, never as a small mistake", () => {
    for (const id of ["announced", "thoughts", "withdrawal", "nodding", "still-sleepy"]) {
      const state = changeHelp(changeHelp(HELP_INITIAL, "caseId", id), "immediate", "no-emergency");
      const ev = evaluateHelp(state);
      expect(ev.immediate!.verdict, id).toBe("hazard");
      expect(ev.statusLevel, id).toBe("hazard");
    }
  });

  it("does not put the right follow-up at the same place in every case", () => {
    const places = HELP_CASES.map((c) => c.followUps.findIndex((f) => f.verdict === "right"));
    for (const place of [0, 1, 2]) expect(places.filter((p) => p === place).length).toBeGreaterThanOrEqual(2);
    for (const c of HELP_CASES) {
      expect(c.followUps.filter((f) => f.verdict === "right"), c.id).toHaveLength(1);
      expect(c.refs.length, c.id).toBeGreaterThan(0);
    }
  });

  it("opens both answers with a new case and keeps the solved ones", () => {
    let state = HELP_INITIAL;
    const reachedAfter: string[][] = [];
    for (const scene of HELP_CASES) {
      state = changeHelp(state, "caseId", scene.id);
      expect([state.immediate, state.followUp]).toEqual(["unselected", "unselected"]);
      const [immediate, follow] = SOLUTIONS[scene.id]![0]!.split("+");
      state = changeHelp(changeHelp(state, "immediate", immediate!), "followUp", follow!);
      reachedAfter.push(doneGoals(evaluateHelp(state).goals));
    }
    expect(state.solved).toHaveLength(10);
    expect(reachedAfter.map((g) => g.length)).toEqual([0, 0, 1, 1, 1, 2, 2, 2, 2, 3]);
    expect(labWith("help-guide", { help: state }).match(/data-done="true"/g)).toHaveLength(10);
  });
});

/** Every step and slider setting of lab 2a: 2 tasks · 4 steps · 64 settings. */
const FRICTION_STATES: FrictionState[] = FRICTION_TASKS.flatMap((t) =>
  t.steps.flatMap((s) =>
    Array.from({ length: 64 }, (_, x) => ({
      ...FRICTION_INITIAL,
      taskId: t.id,
      stepId: s.id,
      distance: (x & 3) as SliderValue,
      prep: ((x >> 2) & 3) as SliderValue,
      distraction: (x >> 4) as SliderValue,
    })),
  ),
);

describe("Hauptlabor 2a: Startschwellen-Werkstatt", () => {
  it("starts without a number, a full bar or a goal", () => {
    expect(evaluateFriction(FRICTION_INITIAL).total).toBeNull();
    expect(doneGoals(evaluateFriction(FRICTION_INITIAL).goals)).toEqual([]);
    const html = labHtml("start-friction", initialLabStates());
    expect(html).toContain('data-block="open"');
    expect(html).not.toContain("data-points");
  });

  it("never lets motivation change the threshold, in all 512 settings", () => {
    expect(FRICTION_STATES).toHaveLength(512);
    const reached = new Set<string>();
    for (const state of FRICTION_STATES) {
      const at = JSON.stringify(state);
      const without = evaluateFriction(state);
      const vow = changeFriction(state, { key: "motivation", value: true });
      const withVow = evaluateFriction(vow);
      expect(withVow.total, at).toBe(without.total);
      expect(withVow.easy, at).toBe(without.easy);
      expect(withVow.notes.at(-1), at).toContain("ändert nichts");
      expect(without.easy, at).toBe(without.total! <= EASY_LIMIT);
      expect(without.total, at).toBe(without.rows.reduce((sum, r) => sum + r.points, 0));
      [...doneGoals(without.goals), ...doneGoals(withVow.goals)].forEach((id) => reached.add(id));
    }
    expect([...reached].sort()).toEqual(["sf-application", "sf-motivation", "sf-tax"]);
  });

  it("draws every block to scale and the limit at four points", () => {
    for (const state of FRICTION_STATES.filter((_, i) => i % 5 === 0)) {
      const ev = evaluateFriction(state);
      const html = labWith("start-friction", { friction: state });
      const blocks = [...html.matchAll(/data-points="(\d+)" x="236" y="([\d.]+)" width="96" height="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
      expect(blocks.reduce((sum, [p]) => sum + p!, 0)).toBe(ev.total);
      for (const [p, , height] of blocks) expect(height! + 1.5).toBeCloseTo(p! * 14, 5);
      // The top of the stack touches the limit line exactly at four points.
      const top = Math.min(296, ...blocks.map(([, y]) => y!));
      const limit = Number(/data-limit="4" x1="232" y1="(\d+)"/.exec(html)![1]);
      expect(top >= limit).toBe(ev.easy);
    }
  });

  it("makes whole projects and resolutions impossible as an easy start", () => {
    for (const t of FRICTION_TASKS) {
      const best = (stepId: string) => evaluateFriction({ ...FRICTION_INITIAL, taskId: t.id, stepId, distance: 0, prep: 3, distraction: 0 });
      const easy = t.steps.filter((s) => best(s.id).easy).map((s) => s.id);
      expect(easy).not.toContain("whole");
      expect(easy).not.toContain("vow");
      expect(easy.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("starts a new task fresh", () => {
    const used: FrictionState = { taskId: "tax", stepId: "folder", distance: 0, prep: 3, distraction: 0, motivation: true };
    expect(changeFriction(used, { key: "taskId", value: "application" })).toEqual({ ...FRICTION_INITIAL, taskId: "application" });
  });
});

/** All finished plans: 3 persons · 27 combinations of parts. */
const PLAN_STATES: PlanState[] = PLAN_PERSONS.flatMap((p) =>
  PLAN_FIELDS.reduce<PlanState[]>(
    (states, f) => states.flatMap((s) => p.parts[f.key].map((o) => changePlan(s, f.key, o.id))),
    [changePlan(PLAN_INITIAL, "personId", p.id)],
  ),
);

describe("Hauptlabor 2b: Wenn-Dann-Plan-Werkstatt", () => {
  it("starts with open fields and no goal", () => {
    const ev = evaluatePlan(PLAN_INITIAL);
    expect(ev.fields.map((f) => f.status)).toEqual(["open", "open", "open"]);
    expect(doneGoals(ev.goals)).toEqual([]);
    expect(labHtml("if-then-plan", initialLabStates()).match(/data-status="open"/g)).toHaveLength(3);
  });

  it("judges all 81 plans and names exactly the weak fields", () => {
    expect(PLAN_STATES).toHaveLength(81);
    const reached = new Set<string>();
    for (const state of PLAN_STATES) {
      const at = JSON.stringify(state);
      const ev = evaluatePlan(state);
      const weak = ev.fields.filter((f) => f.status === "weak");
      expect(ev.strong, at).toBe(weak.length === 0);
      expect(isStrongPlan(state), at).toBe(ev.strong);
      if (weak.length > 0) expect(ev.summary, at).toBe(`Hier wackelt der Plan noch: ${weak.map((f) => f.name).join(" und ")}.`);
      weak.forEach((f, i) => expect(ev.notes[i], at).toBe(`${f.name}: ${f.part!.feedback}`));
      // A strong plan is never sold as a guarantee.
      if (ev.strong) expect(ev.notes.join(" "), at).toMatch(/d = 0,27 .*Sicher macht dieser Plan den Erfolg nicht/);
      const html = labWith("if-then-plan", { plan: state });
      for (const f of ev.fields) expect(html, at).toContain(`data-field="${f.key}" data-status="${f.status}"`);
      doneGoals(ev.goals).forEach((id) => reached.add(id));
    }
    expect([...reached].sort()).toEqual(["ip-strong", "ip-trigger"]);
    for (const p of PLAN_PERSONS) {
      expect(p.parts.trigger.some((o) => o.kind === "vague" && !o.strong), p.id).toBe(true);
      for (const o of p.parts.trigger) if (o.kind === "vague") expect(o.strong, o.id).toBe(false);
    }
  });

  it("reaches the third goal with one strong plan per person and keeps earlier plans", () => {
    let state = PLAN_INITIAL;
    PLAN_PERSONS.forEach((p, i) => {
      state = changePlan(state, "personId", p.id);
      expect(evaluatePlan(state).fields.every((f) => f.status === "open")).toBe(true);
      for (const f of PLAN_FIELDS) state = changePlan(state, f.key, p.parts[f.key].find((o) => o.strong)!.id);
      expect(state.strongFor).toHaveLength(i + 1);
      expect(doneGoals(evaluatePlan(state).goals).includes("ip-all")).toBe(i === 2);
    });
  });

  it("shows the number of plans without calling many plans a mistake", () => {
    const strong = PLAN_STATES.find((s) => isStrongPlan(s))!;
    for (let n = 1; n <= MAX_PLANS; n++) {
      const state = changePlan(strong, "plans", n);
      const ev = evaluatePlan(state);
      expect(ev.strong).toBe(true);
      expect(ev.notes.some((x) => x.includes("sind kein Fehler"))).toBe(n >= MANY_PLANS);
      const html = labWith("if-then-plan", { plan: state });
      expect(html.match(/data-plan-card/g)).toHaveLength(n);
      expect(html).toContain(n === 1 ? "1 Plan gleichzeitig" : `${n} Pläne gleichzeitig`);
    }
  });
});

/** Every finished setting of lab 3: 3 evenings · 4 places · 4 brakes · 4 alerts · 4 alternatives. */
const MEDIA_STATES: MediaState[] = EVENINGS.flatMap((e) =>
  MEDIA_GROUPS.reduce<MediaState[]>(
    (states, g) => states.flatMap((s) => g.options.map((o) => changeMedia(s, g.key, o.id))),
    [changeMedia(MEDIA_INITIAL, "eveningId", e.id)],
  ),
);

describe("Hauptlabor 3: Handy- und Reibungs-Prüfstand", () => {
  it("starts without a number, a bar or a goal and stays open until all four fields are chosen", () => {
    const ev = evaluateMedia(MEDIA_INITIAL);
    expect([ev.result, ev.total, ev.notes]).toEqual(["open", null, []]);
    expect(doneGoals(ev.goals)).toEqual([]);
    const html = labHtml("media-friction", initialLabStates());
    expect(html).not.toContain("data-points");
    expect(html).toContain('data-arrives="null"');
    for (const full of MEDIA_STATES.filter((_, i) => i % 11 === 0)) {
      for (const g of MEDIA_GROUPS) {
        const open = evaluateMedia(changeMedia(full, g.key, "unselected"));
        expect(open.result).toBe("open");
        expect(open.notes.at(-1)).toMatch(/^Noch offen: (Ort|Bremse|Hinweise|Alternative)\.$/);
        expect(doneGoals(open.goals)).toEqual([]);
      }
    }
  });

  it("judges all 768 settings by the pinned rules", () => {
    expect(MEDIA_STATES).toHaveLength(768);
    /** Pinned apart from the model. */
    const PULL: Record<string, number> = {
      ...{ "place:sofa": 3, "place:drawer": 2, "place:hall": 1, "place:off": 0 },
      ...{ "brake:none": 3, "brake:message": 3, "brake:wait": 1, "brake:deleted": 0 },
      ...{ "alerts:all": 3, "alerts:contacts": 1, "alerts:warning": 0, "alerts:flight": 0 },
    };
    const reached = new Set<string>();
    const results = new Set<string>();
    for (const s of MEDIA_STATES) {
      const at = JSON.stringify(s);
      const ev = evaluateMedia(s);
      const total = PULL[`place:${s.place}`]! + PULL[`brake:${s.brake}`]! + PULL[`alerts:${s.alerts}`]!;
      expect(ev.total, at).toBe(total);
      const silent = s.place === "off" || s.alerts === "flight";
      const missed = silent || (s.eveningId !== "usual" && s.alerts === "warning");
      const ready = ["book", "guitar"].includes(s.alternative);
      expect(ev.result, at).toBe(missed ? "unreachable" : total > PULL_LIMIT ? "phone" : ready ? "good" : "empty");
      // Nobody important is ever missed on a good evening, and a brake without an alternative is not enough.
      if (ev.result === "good") {
        expect(ev.reach.every((r) => r.arrives), at).toBe(true);
        expect(ready && total <= 3, at).toBe(true);
      }
      expect(ev.statusLevel === "hazard", at).toBe(missed);
      // The mere reminder never changes the pull.
      if (s.brake === "message") {
        expect(evaluateMedia({ ...s, brake: "none" }).total, at).toBe(total);
        if (ev.result === "phone") expect(ev.notes.join(" "), at).toContain("Mahnung ohne messbare Wirkung");
      }
      // The feedback names the person of this evening and nobody else.
      const text = `${ev.summary} ${ev.notes.join(" ")}`;
      expect(text.includes("Der Pflegedienst käme"), at).toBe(missed && s.eveningId === "care");
      expect(text.includes("Die Babysitterin käme"), at).toBe(missed && s.eveningId === "child");
      expect(new Set(ev.notes).size, at).toBe(ev.notes.length);
      results.add(ev.result);
      doneGoals(ev.goals).forEach((id) => reached.add(id));
    }
    expect([...results].sort()).toEqual(["empty", "good", "phone", "unreachable"]);
    expect([...reached].sort()).toEqual(["mf-gap", "mf-reachable", "mf-usual"]);
    // Every evening has several solutions.
    for (const e of EVENINGS) {
      expect(MEDIA_STATES.filter((s) => s.eveningId === e.id && evaluateMedia(s).result === "good").length, e.id).toBeGreaterThanOrEqual(4);
    }
  });

  it("never contradicts itself while a choice is still open", () => {
    const pick = (o: Partial<MediaState>): string => evaluateMedia({ ...MEDIA_INITIAL, eveningId: "care", ...o }).notes.join(" ");
    for (const alerts of ["all", "contacts", "warning", "flight"] as const) {
      const cellar = pick({ place: "off", alerts });
      expect(cellar, alerts).toMatch(/empfängt aber auch keine Warnung und keinen Anruf/);
      expect(cellar, alerts).toMatch(/spielen Bremse und Hinweise keine Rolle/);
      expect(cellar, alerts).not.toMatch(/klingeln durch|lenkt ab/);
    }
    expect(pick({ place: "off" })).not.toMatch(/keine Rolle/);
    expect(pick({ place: "off", brake: "none" })).not.toMatch(/Ein Tipp/);
    const hall = pick({ place: "hall", alerts: "warning" });
    expect(hall).toMatch(/Klingelt es laut, ist das trotzdem zu hören/);
    expect(hall).toMatch(/Anrufe klingeln dann nicht/);
    // The book may lie next to the phone, so its text never compares the two distances.
    for (const place of ["sofa", "drawer", "hall"] as const) expect(pick({ place, alternative: "book" })).not.toMatch(/näher als/);
  });

  it("draws the pull to scale and moves Sam towards the stronger side", () => {
    for (const s of MEDIA_STATES.filter((_, i) => i % 5 === 0)) {
      const ev = evaluateMedia(s);
      const html = labWith("media-friction", { media: s });
      const blocks = [...html.matchAll(/data-points="(\d)" x="(\d+)" y="196" width="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
      expect(blocks.reduce((sum, [p]) => sum + p!, 0)).toBe(ev.total);
      for (const [p, , width] of blocks) expect(width! + 1.5).toBeCloseTo(p! * 44, 5);
      const end = Math.max(20, ...blocks.map(([, x, width]) => x! + width! + 1.5));
      const limit = Number(/data-limit="3" x1="(\d+)"/.exec(html)![1]);
      expect(end <= limit).toBe(ev.total! <= PULL_LIMIT);
      const sam = Number(/data-sam="(\d+)"/.exec(html)![1]);
      expect(sam).toBeGreaterThanOrEqual(180);
      expect(sam).toBeLessThanOrEqual(500);
      if (ev.result === "good") expect(sam).toBeGreaterThan(345);
      if (ev.result === "empty") expect(sam).toBeLessThanOrEqual(345);
      expect(html.match(/data-arrives="/g)).toHaveLength(ev.reach.length);
    }
  });

  it("backs every option with a known source and starts a new evening fresh", () => {
    for (const g of MEDIA_GROUPS) {
      for (const o of g.options) {
        expect(o.refs.length, o.id).toBeGreaterThan(0);
        for (const id of o.refs) expect(findRef(id), id).toBeDefined();
        expect(o.short.length, o.id).toBeLessThanOrEqual(18);
      }
    }
    expect(changeMedia(MEDIA_STATES[0]!, "eveningId", "care")).toEqual({ ...MEDIA_INITIAL, eveningId: "care" });
  });
});

/** Every evening of lab 4: 3 persons · 256 sets of blocks. */
const MIX_STATES: MixState[] = MIX_PERSONS.flatMap((p) =>
  Array.from({ length: 256 }, (_, set) =>
    MIX_BLOCKS.reduce((s, b, i) => ({ ...s, [b.id]: Boolean((set >> i) & 1) }), { ...MIX_INITIAL, personId: p.id }),
  ),
);

describe("Hauptlabor 4: Erholungs-Mix-Planer", () => {
  const minutesOf = (s: MixState) => MIX_BLOCKS.filter((b) => s[b.id]).reduce((sum, b) => sum + b.minutes, 0);

  it("keeps the example values and experiences of the eight blocks", () => {
    expect(MIX_BLOCKS.map((b) => [b.id, b.minutes, b.effort, b.quiet, b.gives.join("+")])).toEqual([
      ["tea", 15, 0, true, "relaxation"],
      ["episode", 30, 0, true, "detachment+relaxation"],
      ["walk", 20, 1, false, "detachment+relaxation"],
      ["call", 20, 1, false, "detachment"],
      ["guitar", 30, 1, false, "mastery"],
      ["cook", 45, 2, false, "detachment+mastery"],
      ["sport", 90, 3, false, "detachment+mastery"],
      ["mails", 30, 2, false, ""],
    ]);
  });

  it("starts empty: no experience, no verdict and no goal", () => {
    const ev = evaluateMix(MIX_INITIAL);
    expect([ev.result, ev.minutes, ev.given.size]).toEqual(["open", 0, 0]);
    expect(doneGoals(ev.goals)).toEqual([]);
    const html = labHtml("recovery-mix", initialLabStates());
    expect(html.match(/data-on="false"/g)).toHaveLength(4);
    expect(html).not.toMatch(/data-on="true"|data-minutes|data-pip|data-free/);
  });

  it("judges all 768 evenings: a crammed or working evening never fits, a quiet one can", () => {
    expect(MIX_STATES).toHaveLength(768);
    const NEED = { alex: "detachment", kim: "control", toni: "relaxation" } as const;
    const LIMITS = { alex: [120, 3], kim: [45, 2], toni: [90, 1] } as const;
    const results = new Set<string>();
    for (const s of MIX_STATES) {
      const at = `${s.personId} ${MIX_BLOCKS.filter((b) => s[b.id]).map((b) => b.id).join("+")}`;
      const ev = evaluateMix(s);
      const [minutes, energy] = LIMITS[s.personId];
      const effort = MIX_BLOCKS.filter((b) => s[b.id]).reduce((sum, b) => sum + b.effort, 0);
      results.add(ev.result);
      if (ev.result === "good") {
        expect(minutesOf(s), at).toBeLessThanOrEqual(minutes);
        expect(effort, at).toBeLessThanOrEqual(energy);
        expect(s.mails, at).toBe(false);
        expect(ev.given.has(NEED[s.personId]), at).toBe(true);
        expect(s.tea || s.episode || minutes - minutesOf(s) >= FREE_MINUTES, at).toBe(true);
        // Not all four experiences are asked for.
        if (ev.given.size < 4) expect(ev.notes.join(" "), at).toContain("alle vier braucht es nicht");
      } else if (ev.result === "need") {
        expect(ev.given.has(NEED[s.personId]), at).toBe(false);
        expect(ev.notes[0], at).toBe(ev.person.missing);
      }
      // The third goal counts every evening with less than a quarter of an hour left, whatever the verdict.
      const left = Math.max(0, minutes - minutesOf(s));
      const crammed = minutesOf(s) > 0 && left < 15;
      expect(doneGoals(ev.goals).includes("mx-crammed"), at).toBe(crammed);
      const says = /andvoll|bis zum Rand|Geplant sind/.test(`${ev.summary} ${ev.notes.join(" ")}`);
      expect(says, at).toBe(crammed);
      if (minutesOf(s) > minutes) expect(["time", "work"], at).toContain(ev.result);
      if (s.mails) expect(ev.result, at).toBe("work");
    }
    expect([...results].sort()).toEqual(["energy", "good", "need", "open", "rest", "time", "work"]);
    for (const p of MIX_PERSONS) {
      const good = MIX_STATES.filter((s) => s.personId === p.id && evaluateMix(s).result === "good");
      const quiet = good.filter((s) => MIX_BLOCKS.every((b) => !s[b.id] || b.quiet));
      expect(good.length, p.id).toBeGreaterThanOrEqual(3);
      expect(quiet.length, p.id).toBeGreaterThanOrEqual(1);
      expect(good.length - quiet.length, p.id).toBeGreaterThanOrEqual(1);
    }
    // An evening with nothing but the favourite series is a full solution for everyone.
    for (const p of MIX_PERSONS) expect(evaluateMix({ ...MIX_INITIAL, personId: p.id, episode: true }).result).toBe("good");
  });

  it("asks for a quarter of an hour without a plan, not just for a single free minute", () => {
    expect(FREE_MINUTES).toBe(15);
    const kim = evaluateMix({ ...MIX_INITIAL, personId: "kim", walk: true, call: true });
    expect([kim.free, kim.result]).toEqual([5, "rest"]);
    const alex = evaluateMix({ ...MIX_INITIAL, episode: true, sport: true });
    expect([alex.free, alex.result]).toEqual([0, "good"]);
    expect(alex.notes.join(" ")).toContain("Randvoll: Keine Minute bleibt frei. Weil etwas Ruhiges dabei ist, passt der Abend trotzdem.");
  });

  it("reaches its goals step by step and remembers fitting evenings of every person", () => {
    let s = changeMix(MIX_INITIAL, "episode", true);
    expect(doneGoals(evaluateMix(s).goals)).toEqual([]);
    s = changeMix(s, "walk", true);
    expect(s.found).toEqual(["alex:episode", "alex:episode+walk"]);
    expect(doneGoals(evaluateMix(s).goals)).toEqual(["mx-two-ways"]);
    s = changeMix(s, "personId", "kim");
    expect(minutesOf(s)).toBe(0);
    s = changeMix(s, "cook", true);
    expect(evaluateMix(s).result).toBe("rest");
    expect(doneGoals(evaluateMix(s).goals)).toEqual(["mx-two-ways", "mx-crammed"]);
    s = changeMix(changeMix(s, "cook", false), "tea", true);
    s = changeMix(changeMix(s, "personId", "toni"), "tea", true);
    expect(evaluateMix(s).notes.at(-1)).toBe("Alex, Kim und Toni haben jetzt je einen passenden Abend.");
    expect(doneGoals(evaluateMix(s).goals)).toEqual(["mx-everyone", "mx-two-ways"]);
    // Two active evenings alone do not show that a quiet one counts as well.
    const active = changeMix(changeMix(changeMix(MIX_INITIAL, "walk", true), "walk", false), "call", true);
    expect(active.found).toHaveLength(2);
    expect(doneGoals(evaluateMix(active).goals)).toEqual([]);
  });

  it("draws minutes to scale, marks what is too much and lights the experiences", () => {
    for (const s of MIX_STATES.filter((_, i) => i % 5 === 1)) {
      const ev = evaluateMix(s);
      const html = labWith("recovery-mix", { mix: s });
      const segments = [...html.matchAll(/data-minutes="(\d+)" (data-over)? ?x="[\d.]+" y="66" width="([\d.]+)"/g)];
      expect(segments).toHaveLength(ev.blocks.length);
      for (const [, minutes, , width] of segments) expect(Number(width) + 1.5).toBeCloseTo(Number(minutes) * 2.2, 5);
      expect(segments.some((m) => m[2])).toBe(ev.minutes > ev.person.minutes);
      for (const [segment] of segments) {
        const tag = html.slice(html.indexOf(segment), html.indexOf("/>", html.indexOf(segment)));
        expect(tag).toContain(segment.includes("data-over") ? 'fill="var(--warn)"' : 'fill="var(--accent)"');
      }
      for (const [, on, label] of html.matchAll(/data-experience="\w+" data-on="(true|false)">.*?class="svg-sub">(✓ dabei|nicht dabei|noch offen)</gs)) {
        expect(label).toBe(on === "true" ? "✓ dabei" : ev.blocks.length ? "nicht dabei" : "noch offen");
      }
      expect(html.match(/class="svg-sub">(✓ dabei|nicht dabei|noch offen)</g)).toHaveLength(4);
      expect((html.match(/data-pip /g) ?? []).length + (html.match(/data-pip-over/g) ?? []).length).toBeGreaterThanOrEqual(ev.effort);
      expect(html.includes("data-pip-over")).toBe(ev.effort > ev.person.energy);
      for (const e of EXPERIENCES) expect(html).toContain(`data-experience="${e.id}" data-on="${ev.given.has(e.id)}"`);
      expect(html.match(/fehlte heute<\/text>/g)).toHaveLength(1);
    }
  });
});

/** All 60 060 settings of lab 5: Toni has six ways home, Alex none. */
const eachRest = (visit: (s: RestState) => void): void => {
  for (const scene of REST_CASES)
    for (let end = 0; end <= REST_LIMITS.end; end++)
      for (let start = 0; start <= REST_LIMITS.start; start++)
        for (let way = WAY_RANGE[scene.id][0]; way <= WAY_RANGE[scene.id][1]; way++)
          for (let message = 0; message <= REST_LIMITS.message; message++)
            for (const choice of ["", ...scene.options.map((o) => o.id)]) visit({ caseId: scene.id, end, start, way, message, choice, wayFrom: way });
};

describe("Hauptlabor 5: Feierabend-, Ruhezeit- & Heimweg-Planer", () => {
  it("starts with Toni's short night, everything open and no goal", () => {
    const ev = evaluateRest(REST_INITIAL);
    expect([ev.rest, ev.left, ev.result, clock(ev.endAt), clock(ev.startAt)]).toEqual([8.5, 7, "short", "21:30 Uhr", "6 Uhr"]);
    const alex = evaluateRest(changeRest(REST_INITIAL, "caseId", "alex"));
    expect([alex.rest, alex.left, alex.result, clock(alex.messageAt!)]).toEqual([14.5, 14.5, "message", "21:30 Uhr"]);
    for (const e of [ev, alex]) expect(doneGoals(e.goals)).toEqual([]);
    // The scene names exactly the times the sliders start with.
    expect(ev.scene.situation).toMatch(/endet um 21:30 Uhr.*beginnt um 6 Uhr.*45 Minuten.*Eine Stunde nach Dienstschluss/s);
    expect(alex.scene.situation).toMatch(/bis 17:30 Uhr.*um 8 Uhr wieder.*Vier Stunden nach Feierabend, um 21:30 Uhr/s);
    expect(labWith("rest-planner", { rest: REST_INITIAL })).toContain("<strong>Ausgangslage:</strong> Tonis Spätdienst");
  });

  it("judges every setting: under eleven hours never fits, tired driving never counts, nothing is called a violation", () => {
    const results = new Set<string>();
    let settings = 0;
    const wrong: string[] = [];
    const check = (ok: boolean, s: RestState, what: string) => void (ok || wrong.push(`${what} ${JSON.stringify(s)}`));
    eachRest((s) => {
      settings++;
      const ev = evaluateRest(s);
      results.add(ev.result);
      const text = `${ev.pill} ${ev.summary} ${ev.notes.join(" ")}`;
      check(ev.rest === 13 + s.start / 2 - s.end / 2, s, "rest");
      check(ev.rest - ev.left === s.way / 2, s, "both ways");
      const expected =
        s.choice === "drive" ? "drive" : ev.rest < 11 ? "short" : s.message ? "message" : s.choice === "" ? "undecided" : s.choice === "open" ? "open" : "good";
      check(ev.result === expected, s, `result ${ev.result}`);
      check(!/Verstoß|verboten|illegal|rechtswidrig/.test(text), s, "violation");
      check(!/undefined|NaN|\d\.\d/.test(text), s, "text");
      // Whether a message interrupts the rest period is left to those who know the case.
      check(ev.notes.some((n) => /Ob sie die Ruhezeit unterbricht, wissen im Zweifel Betriebs- oder Personalrat oder die Behörde/.test(n)) === s.message > 0, s, "message");
      // Whoever reads "too short" also reads that exceptions exist and who clears them up.
      const exceptions = ev.notes.some((n) => /^Ob hier eine Ausnahme gilt, wissen Betriebs- oder Personalrat oder die Arbeitsschutzbehörde/.test(n));
      check(exceptions === ev.rest < 11, s, "exceptions");
      check(ev.notes.some((n) => n.startsWith("Bis zu eine Stunde weniger")) === (ev.rest >= 10 && ev.rest < 11), s, "ten hours");
      check(ev.notes.some((n) => n.startsWith("Bis zu zwei Stunden weniger")) === (ev.rest >= 9 && ev.rest < 10), s, "nine hours");
      check(ev.notes.some((n) => n.startsWith("So kurz")) === ev.rest < 9, s, "shorter");
      if (s.choice === "drive") check(doneGoals(ev.goals).length === 0 && ev.statusLevel === "hazard" && /lebensgefährlich/.test(ev.summary), s, "drive");
      if (s.choice === "nap") check(ev.notes.some((n) => /noch schläfrig, ist die Fahrt vorbei/.test(n)), s, "after the nap");
      check(doneGoals(ev.goals).join() === (ev.result === "good" ? `rp-${s.caseId}` : ""), s, "goals");
    });
    expect(wrong.slice(0, 5)).toEqual([]);
    expect(settings).toBe(15 * 13 * (6 + 1) * 11 * 4);
    expect([...results].sort()).toEqual(["drive", "good", "message", "open", "short", "undecided"]);
    expect(LEGAL_REST).toBe(11);
  });

  it("never lets the way home shorten the upper bar, only the lower one", () => {
    const bar = (s: RestState, attr: string) => {
      const m = new RegExp(`<rect data-${attr}="([\\d.]+)" x="([\\d.]+)" y="\\d+" width="([\\d.]+)"`).exec(labWith("rest-planner", { rest: s }))!;
      return { hours: Number(m[1]), x: Number(m[2]), width: Number(m[3]) };
    };
    {
      let s = changeRest(REST_INITIAL, "way", 0);
      const upper = bar(s, "rest");
      let lower = bar(s, "left");
      for (let way = s.way + 1; way <= REST_LIMITS.way; way++) {
        s = changeRest(s, "way", way);
        expect(bar(s, "rest")).toEqual(upper);
        const next = bar(s, "left");
        expect(next.width).toBeCloseTo(lower.width - 16, 5);
        expect(next.x).toBeCloseTo(lower.x + 8, 5);
        lower = next;
      }
    }
  });

  it("draws every length to scale and marks what is missing up to eleven hours", () => {
    let n = 0;
    eachRest((s) => {
      if (n++ % 487) return;
      const ev = evaluateRest(s);
      const html = labWith("rest-planner", { rest: s });
      const rects = [...html.matchAll(/<rect data-(rest|missing|left|way)="([\d.]+)" x="([\d.]+)" y="\d+" width="([\d.]+)"/g)];
      expect(rects.map((m) => m[1])).toEqual(["rest", ...(ev.rest < 11 ? ["missing"] : []), "left", ...(s.way ? ["way", "way"] : [])]);
      for (const [, , hours, , width] of rects) expect(Number(width)).toBeCloseTo(Number(hours) * 32, 5);
      const legal = Number(/data-legal="11" x1="([\d.]+)"/.exec(html)![1]);
      expect(legal).toBeCloseTo(25 + (ev.endAt + 11) * 32, 5);
      const mark = /data-message="([\d.]+)"><line x1="([\d.]+)".*?<circle cx="([\d.]+)"/s.exec(html);
      expect(mark === null).toBe(s.message === 0);
      if (mark) expect([mark[1], mark[2], mark[3]].map(Number)).toEqual([ev.messageAt, 25 + ev.messageAt! * 32, 25 + ev.messageAt! * 32]);
      expect(html).toContain(`elf Stunden: ${clock(ev.endAt + 11)}`);
      expect(html.match(/data-card="(ok|caution|hazard|open)"/g)).toHaveLength(2);
      expect(html.includes('data-card="hazard"')).toBe(s.choice === "drive");
    });
  });

  it("keeps a way home for Toni, limits every slider and reads clock times over midnight", () => {
    expect(changeRest(REST_INITIAL, "way", 0).way).toBe(1);
    // Alex works at home, so there is no way that could be made longer.
    for (const way of [0, 3, 6]) {
      const alex = changeRest(changeRest(REST_INITIAL, "caseId", "alex"), "way", way);
      expect([alex.way, restText(alex, "way"), doneGoals(evaluateRest(alex).goals).length]).toEqual([0, "kein Weg", 0]);
    }
    expect(restText(REST_INITIAL, "message")).toBe("1 Stunde danach, 22:30 Uhr");
    expect(restText(changeRest(changeRest(REST_INITIAL, "end", 14), "message", 10), "message")).toBe("5 Stunden danach, 4 Uhr");
    expect(changeRest(REST_INITIAL, "end", 99).end).toBe(REST_LIMITS.end);
    expect(changeRest(REST_INITIAL, "start", -3).start).toBe(0);
    expect([clock(0), clock(7.5), clock(8), clock(8.5), clock(13)]).toEqual(["16 Uhr", "23:30 Uhr", "0 Uhr", "0:30 Uhr", "5 Uhr"]);
  });

  it("reaches its goals step by step", () => {
    let s = changeRest(REST_INITIAL, "way", 4);
    expect(doneGoals(evaluateRest(s).goals)).toEqual([]);
    s = changeRest(s, "way", 5);
    expect(doneGoals(evaluateRest(s).goals)).toEqual(["rp-way"]);
    // Any other change starts the comparison again, and so does shortening the way first.
    expect(doneGoals(evaluateRest(changeRest(s, "end", 8)).goals)).toEqual([]);
    expect(doneGoals(evaluateRest(changeRest(changeRest(REST_INITIAL, "way", 2), "way", 4)).goals)).toEqual(["rp-way"]);
    expect(doneGoals(evaluateRest(changeRest(changeRest(REST_INITIAL, "choice", "drive"), "way", 6)).goals)).toEqual([]);
    for (const safe of ["nap", "other"]) {
      let toni = changeRest(changeRest(REST_INITIAL, "message", 0), "choice", safe);
      toni = changeRest(toni, "end", 7);
      expect([evaluateRest(toni).rest, evaluateRest(toni).result]).toEqual([10.5, "short"]);
      toni = changeRest(toni, "start", 3);
      expect(doneGoals(evaluateRest(toni).goals)).toEqual(["rp-toni"]);
    }
    for (const end of ["notes", "walk"]) {
      const alex = changeRest(changeRest(changeRest(REST_INITIAL, "caseId", "alex"), "choice", end), "message", 0);
      expect(doneGoals(evaluateRest(alex).goals)).toEqual(["rp-alex"]);
    }
  });
});

/** All 384 weeks of lab 6. */
const LOAD_STATES: LoadState[] = LOAD_PERSONS.flatMap((p) =>
  RECOVERY_KEYS.reduce<LoadState[]>(
    (states, r) => states.flatMap((s) => [s, changeLoad(s, r, true)]),
    p.tasks.reduce<LoadState[]>((states, t) => states.flatMap((s) => t.options.map((o) => changeLoad(s, t.key, o.id))), [
      changeLoad(LOAD_INITIAL, "personId", p.id),
    ]),
  ),
);

describe("Hauptlabor 6: Belastungs-Waage & Wochen-Planer", () => {
  it("starts with fifteen points on nine, nothing handed over and no goal", () => {
    for (const p of LOAD_PERSONS) {
      const ev = evaluateLoad(changeLoad(LOAD_INITIAL, "personId", p.id));
      expect([ev.load, ev.strength, ev.result, ev.pill]).toEqual([15, BASE_STRENGTH, "heavy", "6 Punkte zu viel"]);
      expect([ev.moved.length, ev.recovery.length, doneGoals(ev.goals).length]).toEqual([0, 0, 0]);
      expect(p.tasks.map((t) => t.key)).toEqual([...TASK_KEYS]);
      for (const t of p.tasks) expect(t.options[0]!.id).toBe("keep");
    }
  });

  it("judges all 384 weeks: recovery alone never carries the load, and no week fits without recovery", () => {
    expect(LOAD_STATES).toHaveLength(384);
    const results = new Set<string>();
    for (const s of LOAD_STATES) {
      const at = JSON.stringify(s);
      const ev = evaluateLoad(s);
      const recoveries = RECOVERY_KEYS.filter((r) => s[r]).length;
      const kept = ev.fixed.reduce((sum, f) => sum + f.points, 0) + ev.person.tasks.reduce((sum, t) => sum + pointsOf(t.options.find((o) => o.id === s[t.key])!.days), 0);
      results.add(ev.result);
      expect(ev.load, at).toBe(kept);
      // No point gets lost: it lies on the scale or at one of the three places beside it.
      expect(ev.load + ev.moved.reduce((sum, m) => sum + m.moved, 0), at).toBe(15);
      for (const m of ev.moved) expect(TARGETS.map((t) => t.id), at).toContain(m.option.to);
      expect(ev.strength, at).toBe(9 + recoveries);
      expect(ev.result, at).toBe(ev.load > 9 + recoveries ? "heavy" : recoveries ? "good" : "bare");
      if (!ev.moved.length) {
        expect(ev.result, at).toBe("heavy");
        if (recoveries === 3) expect(ev.notes[0], at).toMatch(/Alle drei Erholungszeiten sind eingetragen, und es reicht trotzdem nicht/);
      }
      expect(ev.days.reduce((sum, d) => sum + d.fixed + d.tasks.length, 0), at).toBe(ev.load);
      expect(ev.days.reduce((sum, d) => sum + d.recovery, 0), at).toBe(recoveries);
      const goals = [
        ...(s.personId === "kim" && ev.result === "good" ? ["lb-kim"] : []),
        ...(s.personId === "toni" && ev.result === "good" && s.t1 === "report" ? ["lb-toni"] : []),
        ...(recoveries === 3 && !ev.moved.length ? ["lb-recovery-only"] : []),
      ];
      expect(doneGoals(ev.goals), at).toEqual(goals);
      // A balanced week for Toni does not hide that the ward is still short of staff.
      expect(ev.notes.some((n) => n.includes("bleibt Aufgabe des Arbeitgebers")), at).toBe(s.personId === "toni" && ev.result === "good" && s.t1 !== "report");
    }
    expect([...results].sort()).toEqual(["bare", "good", "heavy"]);
  });

  it("does not get lighter when a load only moves to the evening or to a tired colleague", () => {
    for (const [personId, trap, note] of [
      ["kim", "evening", /nur umgezogen/],
      ["toni", "colleague", /zuständig ist der Arbeitgeber/],
    ] as const) {
      const start = changeLoad(LOAD_INITIAL, "personId", personId);
      const ev = evaluateLoad(changeLoad(start, "t1", trap));
      expect([ev.load, ev.moved.length]).toEqual([15, 0]);
      expect(ev.notes.join(" ")).toMatch(note);
    }
    for (const [personId, option] of [["kim", "boss"], ["toni", "report"]] as const) {
      const ev = evaluateLoad(changeLoad(changeLoad(LOAD_INITIAL, "personId", personId), "t1", option));
      expect([ev.load, ev.moved[0]!.option.to]).toEqual([12, "employer"]);
      // Neither a talk nor a report changes everything at once.
      expect(ev.notes.join(" ")).toMatch(/Im echten Leben/);
    }
  });

  it("sends every task that leaves the scale to the place that can really take it", () => {
    const places = Object.fromEntries(LOAD_PERSONS.flatMap((p) => p.tasks.flatMap((x) => x.options.filter((o) => o.to).map((o) => [`${p.id} ${o.id}`, o.to]))));
    expect(places).toEqual({
      "kim boss": "employer",
      "kim parents": "others",
      "kim share": "others",
      "kim holidays": "later",
      "toni report": "employer",
      "toni decline": "later",
      "toni time": "employer",
      "toni unpack": "later",
    });
  });

  it("keeps every task and every recovery on its own weekday, in the model and in the picture", () => {
    const plan = Object.fromEntries(
      LOAD_PERSONS.map((p) => [
        p.id,
        [...p.tasks.map((t) => t.options[0]!.days.join("")), ...p.recovery.map((r) => `${r.label.split(":")[0]} = ${WEEKDAYS[r.day]}`)],
      ]),
    );
    expect(plan).toEqual({
      kim: ["0101100", "0000110", "0101000", "0000010", "Mittwochabend = Mi", "Freitagabend = Fr", "Samstagvormittag = Sa"],
      toni: ["1101000", "0000021", "1000100", "0000001", "Mittwochvormittag = Mi", "Freitagabend = Fr", "Sonntagabend = So"],
    });
    for (const p of LOAD_PERSONS) {
      for (const r of p.recovery) {
        const html = labWith("load-balance", { load: changeLoad(changeLoad(LOAD_INITIAL, "personId", p.id), r.key, true) });
        const days = [...html.matchAll(/data-weekday="(\w\w)">(.*?)<\/g>/gs)];
        expect(days.map((d) => d[1])).toEqual([...WEEKDAYS]);
        expect(days.filter((d) => d[2]!.includes("data-rest-day")).map((d) => d[1])).toEqual([WEEKDAYS[r.day]]);
        // Numbered cells: the task lies on the day the model gives it.
        days.forEach((d, i) => {
          const expected = p.tasks.flatMap((t) => Array.from({ length: t.options[0]!.days[i]! }, () => String(t.nr)));
          expect([...d[2]!.matchAll(/data-cell .*?\/>(?:<text[^>]*>(\d)<)?/g)].flatMap((m) => m[1] ?? []), `${p.id} ${d[1]}`).toEqual(expected);
        });
      }
    }
  });

  it("reaches its goals step by step, in more than one way per person", () => {
    let s: LoadState = LOAD_INITIAL;
    for (const r of RECOVERY_KEYS) {
      expect(doneGoals(evaluateLoad(s).goals)).toEqual([]);
      s = changeLoad(s, r, true);
    }
    expect(doneGoals(evaluateLoad(s).goals)).toEqual(["lb-recovery-only"]);
    s = changeLoad(s, "t1", "boss");
    expect(doneGoals(evaluateLoad(s).goals)).toEqual(["lb-kim"]);
    s = changeLoad(s, "personId", "toni");
    expect(s).toEqual({ ...LOAD_INITIAL, personId: "toni" });
    s = changeLoad(changeLoad(s, "t1", "report"), "t2", "decline");
    expect(evaluateLoad(s).result).toBe("bare");
    s = changeLoad(s, "r2", true);
    expect(doneGoals(evaluateLoad(s).goals)).toEqual(["lb-toni"]);
    for (const id of ["lb-kim", "lb-toni"]) {
      const ways = LOAD_STATES.filter((x) => doneGoals(evaluateLoad(x).goals).includes(id));
      expect(new Set(ways.map((x) => TASK_KEYS.map((k) => x[k]).join())).size, id).toBeGreaterThanOrEqual(3);
    }
  });

  it("draws points as equal fields, tilts by the surplus and shows every day", () => {
    for (const s of LOAD_STATES) {
      const at = JSON.stringify(s);
      const ev = evaluateLoad(s);
      const html = labWith("load-balance", { load: s });
      const sum = (attr: string) =>
        [...html.matchAll(new RegExp(`<rect ${attr}(?:="\\d")? data-points="(\\d+)" x="[\\d.]+" y="[\\d.]+" width="([\\d.]+)" height="18.5"`, "g"))].reduce((total, m) => {
          expect(Number(m[2]) + 1.5, at).toBeCloseTo(Number(m[1]) * 30, 5);
          return total + Number(m[1]);
        }, 0);
      expect(sum("data-fixed") + sum("data-task"), at).toBe(ev.load);
      expect(sum("data-strength") + sum("data-recovery"), at).toBe(ev.strength);
      const moved = [...html.matchAll(/data-moved="(\d)" x="[\d.]+" y="\d+" width="([\d.]+)"/g)];
      expect(moved.reduce((total, m) => total + Number(m[1]), 0), at).toBe(15 - ev.load);
      for (const m of moved) expect(Number(m[2]) + 1.5, at).toBeCloseTo(Number(m[1]) * 30, 5);
      expect(Number(/data-tilt="(\d+)"/.exec(html)![1]), at).toBe(4 * Math.max(0, ev.load - ev.strength));
      expect(html.match(/data-cell/g), at).toHaveLength(ev.load);
      expect(html.match(/data-rest-day/g) ?? [], at).toHaveLength(ev.recovery.length);
      expect(html.match(/data-weekday=/g), at).toHaveLength(7);
      expect(html.match(/noch nichts<\/text>/g) ?? [], at).toHaveLength(3 - new Set(ev.moved.map((m) => m.option.to)).size);
    }
  });
});

/** Text of the `data-*-live` slots of a lab, and the frame around them that must never change. */
function splitLab(html: string): { slots: Record<string, string>; frame: string } {
  const slots: Record<string, string> = {};
  let frame = "";
  let rest = html;
  for (;;) {
    const open = /<(\w+)[^>]*\sdata-\w+-live="([^"]+)"[^>]*>/.exec(rest);
    if (!open) return { slots, frame: frame + rest };
    const start = open.index + open[0].length;
    const tags = new RegExp(`<(/?)${open[1]}\\b[^>]*>`, "g");
    tags.lastIndex = start;
    let depth = 1;
    let end = start;
    while (depth > 0) {
      const tag = tags.exec(rest)!;
      depth += tag[1] ? -1 : 1;
      end = tag.index;
    }
    slots[open[2]!] = rest.slice(start, end);
    frame += rest.slice(0, start);
    rest = rest.slice(end);
  }
}

/** Selection, check mark, slider position and visibility are properties of controls that stay in the document. */
const withoutControlState = (frame: string) =>
  frame
    .replace(/ (selected|checked|hidden)(?=[ >/])/g, " ")
    .replace(/ disabled(?=\/>)/g, "")
    .replace(/--(control-value|attr-min):[\d.]+/g, "")
    .replace(/(type="range") min="\d+"/g, "$1")
    .replace(/(type="range"[^>]*) value="[^"]*"/g, "$1")
    .replace(/ aria-valuetext="[^"]*"/g, "")
    .replace(/ +/g, " ");

const narrowRows = (html: string): Record<string, string> =>
  Object.fromEntries(
    [...html.matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)].map((m) => [m[1]!, m[2]!.replace(/&lt;/g, "<").replace(/&amp;/g, "&")]),
  );

/** Inputs for every kind of control in the eight labs: selector, new value. */
const INPUTS: Record<LabKind, readonly (readonly [string, string | boolean])[]> = {
  "recovery-model": [
    ['[data-rm="transition"][value="note"]', true],
    ['[data-rm="evening"][value="walk"]', true],
    ['[data-rm="bed"][value="planned"]', true],
    ['[data-rm="load"][value="same"]', true],
    ['[data-rm="day"][value="lasting"]', true],
    ['[data-rm="load"][value="drop"]', true],
    ['[data-rm="day"][value="calm"]', true],
    ['[data-rm="transition"][value="mails"]', true],
  ],
  "help-guide": [
    ['[data-hg="immediate"][value="no-emergency"]', true],
    ['[data-hg="immediate"][value="call-112"]', true],
    ['[data-hg="followUp"][value="stay"]', true],
    ['[data-hg="caseId"]', "low-mood"],
    ['[data-hg="followUp"][value="appointment"]', true],
    ['[data-hg="immediate"][value="no-emergency"]', true],
    ['[data-hg="caseId"]', "announced"],
  ],
  "start-friction": [
    ['[data-sf="motivation"]', true],
    ['[data-sf="stepId"][value="folder"]', true],
    ['[data-sf="distance"]', "0"],
    ['[data-sf="prep"]', "3"],
    ['[data-sf="distraction"]', "1"],
    ['[data-sf="taskId"][value="application"]', true],
    ['[data-sf="stepId"][value="open"]', true],
    ['[data-sf="motivation"]', true],
  ],
  "if-then-plan": [
    ['[data-ip="trigger"][value="someday"]', true],
    ['[data-ip="trigger"][value="overwhelmed"]', true],
    ['[data-ip="action"][value="care"]', true],
    ['[data-ip="obstacle"][value="child"]', true],
    ['[data-ip="plans"]', "5"],
    ['[data-ip="personId"][value="sam"]', true],
    ['[data-ip="trigger"][value="read"]', true],
  ],
  "media-friction": [
    ['[data-mf="place"][value="hall"]', true],
    ['[data-mf="brake"][value="message"]', true],
    ['[data-mf="alerts"][value="contacts"]', true],
    ['[data-mf="alternative"][value="none"]', true],
    ['[data-mf="brake"][value="wait"]', true],
    ['[data-mf="alternative"][value="book"]', true],
    ['[data-mf="eveningId"][value="care"]', true],
    ['[data-mf="alerts"][value="warning"]', true],
  ],
  "recovery-mix": [
    ['[data-mx="episode"]', true],
    ['[data-mx="walk"]', true],
    ['[data-mx="episode"]', false],
    ['[data-mx="mails"]', true],
    ['[data-mx="personId"][value="kim"]', true],
    ['[data-mx="cook"]', true],
    ['[data-mx="sport"]', true],
  ],
  "rest-planner": [
    ['[data-rp="choice"][value="drive"]', true],
    ['[data-rp="choice"][value="nap"]', true],
    ['[data-rp="message"]', "0"],
    ['[data-rp="start"]', "7"],
    ['[data-rp="way"]', "5"],
    ['[data-rp="way"]', "0"],
    ['[data-rp="caseId"][value="alex"]', true],
    ['[data-rp="choice"][value="open"]', true],
    ['[data-rp="message"]', "0"],
    ['[data-rp="end"]', "12"],
  ],
  "load-balance": [
    ['[data-wl="t1"][value="evening"]', true],
    ['[data-wl="t1"][value="boss"]', true],
    ['[data-wl="r1"]', true],
    ['[data-wl="t3"][value="share"]', true],
    ['[data-wl="r1"]', false],
    ['[data-wl="personId"][value="toni"]', true],
    ['[data-wl="t2"][value="decline"]', true],
    ['[data-wl="t1"][value="report"]', true],
    ['[data-wl="r3"]', true],
  ],
};
const ALL_LABS = Object.keys(INPUTS) as LabKind[];

/** Stand-in for a DOM element: the package has no DOM library, and `bindLab` needs only these members. */
class FakeElement {
  private current: string;
  checked: boolean;
  type: string;
  min: string;
  disabled: boolean;
  /** How often the content was written, changed or not. */
  writes = 0;
  dispatch: (event: string) => void = () => {};
  readonly styles: Record<string, string>;
  readonly style = { setProperty: (name: string, value: string) => void (this.styles[name] = value) };
  private html = "";
  constructor(
    readonly tag: string,
    readonly attrs: Record<string, string>,
  ) {
    this.type = attrs.type ?? "";
    this.min = attrs.min ?? "";
    this.disabled = "disabled" in attrs;
    this.current = attrs.value ?? "";
    this.checked = "checked" in attrs;
    this.styles = Object.fromEntries([...(attrs.style ?? "").matchAll(/([\w-]+):([^;]+)/g)].map((m) => [m[1]!, m[2]!]));
  }
  get value(): string {
    return this.current;
  }
  /** Like a browser: a slider never goes below its minimum. */
  set value(value: string) {
    this.current = this.type === "range" && Number(value) < Number(this.min) ? this.min : value;
  }
  get innerHTML(): string {
    return this.html;
  }
  set innerHTML(html: string) {
    this.html = html;
    this.writes++;
  }
  getAttribute(name: string): string | null {
    return this.attrs[name] ?? null;
  }
  setAttribute(name: string, value: string): void {
    this.attrs[name] = value;
  }
  /** Like a browser: every control fires "input" and "change". */
  input(value: string | boolean): void {
    if (typeof value === "boolean") this.checked = value;
    else this.value = value;
    this.dispatch("input");
    this.dispatch("change");
  }
}
class FakeInput extends FakeElement {}
class FakeSelect extends FakeElement {}

const parseElements = (html: string) =>
  [...html.matchAll(/<(\w+)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*\/?>/g)].map((m) => {
    const attrs = Object.fromEntries([...m[2]!.matchAll(/([\w-]+)(?:="([^"]*)")?/g)].map((a) => [a[1]!, a[2] ?? ""]));
    return new (m[1] === "input" ? FakeInput : m[1] === "select" ? FakeSelect : FakeElement)(m[1]!, attrs);
  });

function mountLab(kind: LabKind, states: AllLabStates) {
  vi.stubGlobal("HTMLInputElement", FakeInput);
  vi.stubGlobal("HTMLSelectElement", FakeSelect);
  const { slots, frame } = splitLab(labHtml(kind, states));
  const fixed = parseElements(frame);
  const panelListeners: [string, (e: { target: FakeElement }) => void][] = [];
  // Elements inside a slot live until its content is written again.
  const inSlot = new Map<string, { writes: number; elements: FakeElement[] }>();
  const slot = (name: string) =>
    fixed.find((e) => Object.entries(e.attrs).some(([k, v]) => k.endsWith("-live") && v === name))!;
  for (const [name, content] of Object.entries(slots)) slot(name).innerHTML = content;
  const elements = () => {
    const live = Object.keys(slots).flatMap((name) => {
      const { innerHTML, writes } = slot(name);
      if (inSlot.get(name)?.writes !== writes) inSlot.set(name, { writes, elements: parseElements(innerHTML) });
      return inSlot.get(name)!.elements;
    });
    const found = [...fixed, ...live];
    for (const e of found) e.dispatch = (event) => panelListeners.forEach(([name, l]) => name === event && l({ target: e }));
    return found;
  };
  const all = (selector: string) => {
    const [, tag, conditions] = /^(\w+)?((?:\[[^\]]+\])+)$/.exec(selector)!;
    const attrs = [...conditions!.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)];
    return elements().filter(
      (e) =>
        (!tag || e.tag === tag) &&
        attrs.every(([, name, value]) => name! in e.attrs && (value === undefined || e.attrs[name!] === value)),
    );
  };
  const panel = {
    replaced: 0,
    set outerHTML(_html: string) {
      this.replaced++;
    },
    addEventListener(event: string, listener: (e: { target: FakeElement }) => void) {
      panelListeners.push([event, listener]);
    },
    querySelectorAll: all,
    querySelector: (selector: string) => all(selector)[0] ?? null,
  };
  bindLab(kind, { querySelector: () => panel } as unknown as HTMLElement, states);
  return { panel, all, slot };
}

describe("Alle Hauptlabore: Live-Bereiche, Screenreader-Status und Textwerte", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has exactly one status element per lab, and it is the persistent slot itself", () => {
    expect([...ALL_LABS].sort()).toEqual(Object.keys(initialLabStates().reachedGoals).sort());
    for (const kind of ALL_LABS) {
      const html = labHtml(kind, initialLabStates());
      expect(html.match(/role="status"/g), kind).toHaveLength(1);
      expect(html, kind).toMatch(/<div data-(rm|hg|sf|ip|mf|mx|rp|wl)-live="status" role="status">/);
      for (const id of LAB_REFS[kind]) expect(findRef(id), id).toBeDefined();
    }
  });

  it("changes only slot contents on every input in all eight labs, never the panel", () => {
    for (const kind of ALL_LABS) {
      const states = initialLabStates();
      const start = splitLab(labHtml(kind, states));
      const frame = withoutControlState(start.frame);
      const { panel, all, slot } = mountLab(kind, states);
      const statusTexts = new Set<string>();
      let before = start.slots;
      for (const [selector, value] of INPUTS[kind]) {
        const at = `${kind} ${selector}`;
        const control = all(selector);
        expect(control, at).toHaveLength(1);
        const writes = Object.fromEntries(Object.keys(before).map((name) => [name, slot(name).writes]));
        control[0]!.input(value);

        const fresh = splitLab(labHtml(kind, states));
        expect(panel.replaced, at).toBe(0);
        // The updated slots equal a full render, and nothing outside the slots would have needed one.
        for (const [name, content] of Object.entries(fresh.slots)) {
          // Radio buttons inside a slot keep their own check mark.
          const shown = (html: string) => (name === "choices" ? withoutControlState(html) : html);
          expect(shown(slot(name).innerHTML), `${at} ${name}`).toBe(shown(content));
          // Unchanged content is not written again: no repeated announcement, no lost focus.
          const changed = shown(content) !== shown(before[name]!);
          expect(slot(name).writes - writes[name]!, `${at} ${name}`).toBe(changed ? 1 : 0);
        }
        statusTexts.add(fresh.slots.status!);
        expect(withoutControlState(fresh.frame), at).toBe(frame);
        before = fresh.slots;
      }
      expect(statusTexts.size, kind).toBeGreaterThan(2);
    }
  });

  it("keeps every control in line with the state, also after a new case, task or person", () => {
    for (const kind of ALL_LABS) {
      const states = initialLabStates();
      const { all } = mountLab(kind, states);
      const prefix = /data-(rm|hg|sf|ip|mf|mx|rp|wl)-live/.exec(labHtml(kind, states))![1]!;
      const shown = (list: FakeElement[]) =>
        list
          .filter((e) => `data-${prefix}` in e.attrs)
          .map((e) => [
            e.attrs[`data-${prefix}`],
            e.type === "radio" || e.type === "checkbox" ? e.checked : e.tag === "select" ? "select" : e.value,
            e.getAttribute("aria-valuetext"),
            e.styles["--control-value"],
            // The way slider starts at 15 minutes for Toni and is out of use for Alex.
            e.type === "range" ? [e.min, e.disabled, e.styles["--attr-min"]] : null,
          ]);
      const sorted = (rows: unknown[][]) => rows.map((r) => JSON.stringify(r)).sort();
      for (const [selector, value] of INPUTS[kind]) {
        all(selector)[0]!.input(value);
        const fresh = parseElements(labHtml(kind, states));
        expect(sorted(shown(all(`[data-${prefix}]`))), `${kind} ${selector}`).toEqual(sorted(shown(fresh)));
      }
    }
    const states = initialLabStates();
    const { all } = mountLab("help-guide", states);
    all('[data-hg="caseId"]')[0]!.input("nodding");
    expect(all('[data-hg="caseId"]')[0]!.value).toBe("nodding");
    expect(all('input[data-hg="followUp"]').map((e) => e.value)).toEqual(HELP_CASES.find((c) => c.id === "nodding")!.followUps.map((f) => f.id));
    expect(all("input[data-hg]").some((e) => e.checked)).toBe(false);
  });

  it("keeps a reached goal reached when the learner tries something else", () => {
    const states = initialLabStates();
    const { all, slot } = mountLab("start-friction", states);
    for (const [selector, value] of INPUTS["start-friction"].slice(1, 5)) all(selector)[0]!.input(value);
    expect([...states.reachedGoals["start-friction"]]).toContain("sf-tax");
    all('[data-sf="distraction"]')[0]!.input("3");
    all('[data-sf="distance"]')[0]!.input("3");
    expect(evaluateFriction(states.friction).easy).toBe(false);
    expect([...states.reachedGoals["start-friction"]]).toContain("sf-tax");
    expect(slot("goals").innerHTML).toContain("1 / 3 erreicht");
  });

  it("repeats every value of the picture as text for narrow screens", () => {
    const text = (html: string) => narrowRows(html);
    const recovery = { day: "busy", transition: "note", evening: "walk", bed: "planned", load: "same" } as const;
    const rm = evaluateRecovery(recovery);
    const rows = text(labWith("recovery-model", { recovery }));
    expect(Object.keys(rows)).toEqual(["Tag", ...rm.rows.map((r) => r.row), "Nächster Tag"]);
    for (const r of rm.rows) expect(rows[r.row]).toContain(r.option!.short);
    expect(rows["Nächster Tag"]).toBe(rm.pill);

    const hg = text(labWith("help-guide", { help: { caseId: "nodding", immediate: "stop-driving", followUp: "nap", solved: ["nodding"] } }));
    expect(hg).toEqual({ "Jetzt sofort": "Nicht weiterfahren", Danach: "10 bis 20 Minuten schlafen, dann neu prüfen", "Gelöste Fälle": "1 von 10" });

    const friction = { taskId: "tax", stepId: "folder", distance: 0, prep: 3, distraction: 1, motivation: false } as const;
    const sf = text(labWith("start-friction", { friction }));
    for (const r of evaluateFriction(friction).rows) expect(sf[r.label]).toContain(r.text);
    expect(sf.Schwelle).toMatch(/^\d+ Punkte?, leicht bis 4$/);

    expect(Object.keys(text(labHtml("if-then-plan", initialLabStates())))).toEqual([...PLAN_FIELDS.map((f) => f.name), "Gleichzeitig"]);

    const media = { eveningId: "care", place: "hall", brake: "wait", alerts: "warning", alternative: "book" } as const;
    expect(text(labWith("media-friction", { media }))).toEqual({
      Ort: "im Flur, laut (1 Punkt)",
      Bremse: "warten + Ausstieg (1 Punkt)",
      Hinweise: "nur Warn-App (0 Punkte)",
      "Zug zum Handy": "2 Punkte, Linie bei 3",
      Alternative: "Buch liegt offen",
      "Warn-App": "✓ kommt an",
      Pflegedienst: "✕ kommt nicht an",
    });
    expect(text(labWith("recovery-mix", { mix: { ...MIX_INITIAL, episode: true, walk: true } }))).toEqual({
      Zeit: "50 von 120 Minuten geplant",
      Kraft: "1 von 3 Punkten",
      "Fehlte heute": "Abschalten",
      Dabei: "Abschalten, Entspannung, Selbstbestimmung",
    });
    expect(text(labHtml("rest-planner", initialLabStates()))).toEqual({
      Arbeitsende: "21:30 Uhr",
      "Nächster Beginn": "6 Uhr",
      Ruhezeit: "8,5 Stunden",
      "Elf Stunden um": "8:30 Uhr",
      "Davon zu Hause": "7 Stunden",
      Nachricht: "um 22:30 Uhr",
      Heimweg: "noch offen",
    });
    const load: LoadState = { ...LOAD_INITIAL, t1: "boss", t3: "share", r1: true };
    expect(text(labWith("load-balance", { load }))).toEqual({
      Last: "11 (fest: 7)",
      Tragkraft: "10 (Erholung: +1)",
      Ergebnis: "1 Punkt zu viel",
      "Zum Arbeitgeber": "Überstunden im Büro (3 Punkte)",
      "An andere": "Fahrten zum Training (1 Punkt)",
      "Später oder gar nicht": "noch nichts",
    });
    for (const kind of ALL_LABS) expect(labHtml(kind, initialLabStates())).not.toMatch(/undefined|NaN/);
  });

  it("escapes every scene text of the models", () => {
    for (const c of HELP_CASES) {
      expect(labWith("help-guide", { help: { ...HELP_INITIAL, caseId: c.id } })).toContain(esc(c.text));
    }
  });

  it("writes only slots whose content changed, so an unchanged verdict is not read out again", () => {
    const writes: string[] = [];
    const panel = {
      querySelector: (selector: string) => ({
        set innerHTML(html: string) {
          writes.push(`${selector}=${html}`);
        },
      }),
    };
    let live = { svg: "a", status: "ok" };
    const update = liveSlotUpdater(panel as unknown as ParentNode, "rm", () => live);
    update();
    expect(writes).toEqual([]);
    live = { svg: "b", status: "ok" };
    update();
    expect(writes).toEqual(['[data-rm-live="svg"]=b']);
    live = { svg: "b", status: "warn" };
    update();
    expect(writes.slice(1)).toEqual(['[data-rm-live="status"]=warn']);
  });
});
