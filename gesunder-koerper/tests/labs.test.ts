import { afterEach, describe, expect, it, vi } from "vitest";
import { findRef } from "../src/curriculum";
import { type AllLabStates, bindLab, initialLabStates, LAB_REFS, labHtml, liveSlotUpdater } from "../src/labs";
import type { LabKind } from "../src/model/types";
import { changeGuide, evaluateGuide, type GuideDef, guideInitial, isSolved } from "../src/models/guide";
import {
  ACTIONS,
  changeLoad,
  DAY_KEYS,
  evaluateLoad,
  KM_MAX,
  kmOf,
  LOAD_INITIAL,
  LOAD_WEEKS,
  type LoadAction,
  type LoadState,
} from "../src/models/load-lab";
import {
  AGE_MAX,
  AGE_MIN,
  changeCompass,
  choiceOptions,
  COMPASS_INITIAL,
  COMPASS_PERSONS,
  type CompassKey,
  type CompassState,
  concerns,
  DECISIONS,
  evaluateCompass,
  isOpen,
  offerById,
  OFFERS,
  OFFERS_CHECKED,
} from "../src/models/screening-lab";
import { SLEEP_GUIDE } from "../src/models/sleep-guide-lab";
import {
  AIDS,
  BACKS,
  changeLever,
  CM_MAX,
  CM_MIN,
  CM_STEP,
  evaluateLever,
  HEIGHTS,
  KG_MAX,
  KG_MIN,
  LEVER_CASES,
  LEVER_INITIAL,
  type LeverState,
  liftedKg,
  loadForce,
  loadMoment,
  MOMENT_MAX,
} from "../src/models/lever-lab";
import {
  CLOCK_TEXT,
  clockShift,
  clockSignal,
  evaluateSleepModel,
  EVENINGS,
  MORNINGS,
  NAPS,
  PRESSURE_TEXT,
  pressureAtBedtime,
  pressureCurve,
  SLEEP_MODEL_INITIAL,
  type SleepModelState,
  WAKE_MAX,
  WAKE_MIN,
} from "../src/models/sleep-model-lab";
import {
  BREAK_WEEK,
  changeStrength,
  COMEBACKS,
  easierLoad,
  evaluateStrength,
  REPS_HIGH,
  REPS_LOW,
  REPS_MAX,
  RULES,
  SETS_LOW,
  SETS_MAX,
  STRENGTH_INITIAL,
  STRENGTH_PERSONS,
  type StrengthPerson,
  type StrengthState,
  WEEKS,
} from "../src/models/strength-lab";
import { WARNING_GUIDE } from "../src/models/warning-guide-lab";
import {
  type BlockKey,
  blockMinutes,
  changeWeek,
  evaluateWeek,
  MAX_DAYS,
  MINUTES_SCALE,
  WEEK_INITIAL,
  WEEK_PERSONS,
  type WeekState,
} from "../src/models/week-lab";
import { esc } from "../src/workshop";

const labWith = (kind: LabKind, change: Partial<AllLabStates>): string => labHtml(kind, { ...initialLabStates(), ...change });
const doneGoals = (goals: readonly { readonly id: string; readonly done: boolean }[]): string[] =>
  goals.filter((g) => g.done).map((g) => g.id);

const WAKES = Array.from({ length: (WAKE_MAX - WAKE_MIN) * 2 + 1 }, (_, i) => WAKE_MIN + i / 2);

describe("Hauptlabor 1a: Schlafdruck & innere Uhr", () => {
  it("starts open: no curve, no verdict and no goal", () => {
    const ev = evaluateSleepModel(SLEEP_MODEL_INITIAL);
    expect([ev.pressure, ev.clock, ev.complete, ev.pill]).toEqual([null, null, false, "noch offen"]);
    expect(doneGoals(ev.goals)).toEqual([]);
    const html = labHtml("sleep-model", initialLabStates());
    expect(html).not.toContain("data-curve");
    expect(html).not.toMatch(/type="radio"[^>]* checked/);
    expect(html).toContain("0 / 3 erreicht");
  });

  it("lets every nap cost pressure at bedtime, a long late one more than a short early one", () => {
    for (const wake of WAKES) {
      const [none, short, long] = (["none", "short", "long"] as const).map((nap) => pressureAtBedtime(wake, nap));
      expect(none!, `${wake}`).toBeGreaterThan(short!);
      expect(short!, `${wake}`).toBeGreaterThan(long!);
    }
    // Getting up later means less time awake, so less pressure, whatever the nap.
    for (const nap of NAPS) {
      const values = WAKES.map((w) => pressureAtBedtime(w, nap.id));
      values.slice(1).forEach((v, i) => expect(v).toBeLessThan(values[i]!));
    }
  });

  it("raises pressure while Alex is awake, lowers it asleep and repeats day after day", () => {
    const curve = pressureCurve(7, "long");
    const at = (hour: number) => curve.find((p) => p.t >= hour - 0.001)!.value;
    expect(at(17)).toBeGreaterThan(at(7));
    expect(at(18.5)).toBeLessThan(at(17));
    expect(at(23)).toBeGreaterThan(at(18.5));
    expect(at(31)).toBeLessThan(at(23));
    for (const hour of [0, 7, 17, 23]) expect(at(hour + 24)).toBeCloseTo(at(hour), 3);
    for (const p of curve) expect(p.value > 0 && p.value < 1).toBe(true);
  });

  it("never lets bright evening light move the clock forward, and morning light never moves it back", () => {
    for (const { id: morning } of MORNINGS) expect(clockShift(morning, "bright")).toBeGreaterThan(clockShift(morning, "dim"));
    for (const { id: evening } of EVENINGS) expect(clockShift("outside", evening)).toBeLessThan(clockShift("inside", evening));
    for (const { id: morning } of MORNINGS) expect(clockShift(morning, "bright")).toBeGreaterThanOrEqual(0);
    // Afternoon dip and evening peak, as the lesson describes them.
    const day = Array.from({ length: 15 }, (_, i) => clockSignal(8 + i, 0));
    expect(clockSignal(14, 0)).toBeLessThan(clockSignal(11, 0));
    expect(clockSignal(14, 0)).toBeLessThan(clockSignal(19, 0));
    expect(day.indexOf(Math.max(...day)) + 8).toBeGreaterThanOrEqual(18);
    expect(clockSignal(4, 0)).toBeLessThan(Math.min(...day));
  });

  it("judges all 132 settings consistently in rules, text and picture", () => {
    let settings = 0;
    let fitting = 0;
    for (const wake of WAKES) {
      for (const nap of NAPS) {
        for (const morning of MORNINGS) {
          for (const evening of EVENINGS) {
            settings++;
            const state: SleepModelState = { wake, nap: nap.id, morning: morning.id, evening: evening.id };
            const at = JSON.stringify(state);
            const ev = evaluateSleepModel(state);
            expect(ev.complete, at).toBe(true);
            expect(ev.fits, at).toBe(ev.pressure === "enough" && ev.shift! <= 0);
            if (nap.id === "long") expect(ev.fits, at).toBe(false);
            if (evening.id === "bright" && morning.id === "inside") expect(ev.fits, at).toBe(false);
            if (ev.fits) fitting++;
            const html = labWith("sleep-model", { sleepModel: state });
            expect(html.includes('class="lab-ok"'), at).toBe(ev.fits);
            expect(html, at).toContain(`<dd>${PRESSURE_TEXT[ev.pressure!]}</dd>`);
            expect(html, at).toContain(`<dd>${CLOCK_TEXT[ev.clock!]}</dd>`);
            // The dot at 23 Uhr sits on the curve, at the same height on both days.
            const dots = [...html.matchAll(/data-bed-pressure="([\d.]+)" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
            expect(dots, at).toHaveLength(2);
            for (const [value, , cy] of dots) expect(cy!).toBeCloseTo(176 - value! * 145, 0);
            expect(dots[1]![1]! - dots[0]![1]!).toBeCloseTo(24 * 12.6, 0);
            // Night bands follow the wake-up time.
            const night = /data-band="night" x="[\d.]+" y="62" width="([\d.]+)"/.exec(html)!;
            expect(Number(night[1]), at).toBeCloseTo(wake * 12.6, 0);
          }
        }
      }
    }
    expect(settings).toBe(132);
    expect(fitting).toBeGreaterThan(0);
  });

  it("draws the chosen nap and words the clock like its shift", () => {
    for (const nap of NAPS) {
      const html = labWith("sleep-model", { sleepModel: { ...SLEEP_MODEL_INITIAL, wake: 7, nap: nap.id, evening: EVENINGS[0]!.id, morning: MORNINGS[0]!.id } });
      const path = html.match(new RegExp(`data-curve="pressure" data-nap="${nap.id}" d="([^"]+)"`))![1]!;
      const points = [...path.matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])] as const);
      const wanted = pressureCurve(7, nap.id).filter((_, i, all) => i % 6 === 0 || i === all.length - 1);
      expect(points, nap.id).toHaveLength(wanted.length);
      wanted.forEach((p, i) => {
        expect(points[i]![0], nap.id).toBeCloseTo(56 + p.t * 12.6, 0);
        expect(points[i]![1], nap.id).toBeCloseTo(176 - p.value * 145, 0);
      });
    }
    expect(CLOCK_TEXT).toEqual({ earlier: "nach vorn gerückt", even: "etwa im Takt", "slightly-later": "etwas nach hinten gerückt", later: "nach hinten gerückt" });
    for (const evening of EVENINGS) {
      for (const morning of MORNINGS) {
        const shift = clockShift(morning.id, evening.id);
        const ev = evaluateSleepModel({ wake: 7, nap: NAPS[0]!.id, evening: evening.id, morning: morning.id });
        const word = CLOCK_TEXT[ev.clock!];
        expect(word.includes("vorn"), `${evening.id} ${morning.id}`).toBe(shift < 0);
        expect(word.includes("hinten"), `${evening.id} ${morning.id}`).toBe(shift > 0);
      }
    }
  });

  it("explains a low pressure by a long nap or a late morning, never by a short nap alone", () => {
    for (let wake = WAKE_MIN; wake <= WAKE_MAX; wake += 0.5) {
      for (const nap of NAPS) {
        const ev = evaluateSleepModel({ wake, nap: nap.id, evening: EVENINGS[0]!.id, morning: MORNINGS[0]!.id });
        const at = `${wake} ${nap.id}`;
        if (ev.pressure !== "enough") expect(nap.id === "long" || wake > 8, at).toBe(true);
        expect(ev.notes.some((n) => n.startsWith("Wer spät aufsteht")), at).toBe(ev.pressure !== "enough" && wake > 8);
      }
    }
  });

  it("names the bands of sleep so that they fit both colour schemes", () => {
    expect(labHtml("sleep-model", initialLabStates())).toContain("Getönte Streifen: Schlaf.");
    expect(labHtml("sleep-model", initialLabStates())).not.toContain("Dunkle Streifen");
  });

  it("shows no unit for pressure or clock and calls itself a model", () => {
    const html = labWith("sleep-model", { sleepModel: { wake: 7, nap: "short", morning: "outside", evening: "dim" } });
    expect(html).toContain("Modell, keine Vorhersage.");
    expect(html.replace(/<[^>]*>/g, " ")).not.toMatch(/\d+ ?(%|Punkte|Minuten später)/);
  });

  it("reaches each goal, and only with the matching setting", () => {
    const goals = (state: Partial<SleepModelState>) => doneGoals(evaluateSleepModel({ ...SLEEP_MODEL_INITIAL, ...state }).goals);
    expect(goals({ wake: 6.5, nap: "long" })).toEqual(["sm-nap"]);
    expect(goals({ wake: 7, nap: "long" })).toEqual([]);
    expect(goals({ morning: "inside", evening: "bright" })).toEqual(["sm-late"]);
    expect(goals({ wake: 7, nap: "none", morning: "outside", evening: "dim" })).toEqual(["sm-fit"]);
    expect(goals({ wake: 10, nap: "none", morning: "outside", evening: "dim" })).toEqual([]);
  });
});

/** Pinned apart from the models: case → every accepted pair of answers. */
const GUIDES: readonly {
  readonly name: string;
  readonly kind: LabKind;
  readonly key: "sleepGuide" | "warningGuide";
  readonly def: GuideDef;
  readonly solutions: Readonly<Record<string, readonly string[]>>;
  readonly combinations: number;
  /** Cases in which the most harmless answer is dangerous. */
  readonly hazards: readonly string[];
  readonly harmless: string;
  readonly goalsAfter: readonly number[];
}[] = [
  {
    name: "Hauptlabor 1b: Schlafproblem-Lotse",
    kind: "sleep-guide",
    key: "sleepGuide",
    def: SLEEP_GUIDE,
    solutions: {
      exam: ["wait+usual"],
      "three-months": ["practice+cbt"],
      snoring: ["practice+mention"],
      "six-weeks-pill": ["practice+plan"],
      watch: ["wait+feeling"],
      "bright-room": ["self+dark"],
    },
    combinations: 72,
    hazards: [],
    harmless: "wait",
    goalsAfter: [0, 0, 0, 1, 2, 3],
  },
  {
    name: "Hauptlabor 2a: Warnzeichen-Lotse bei Belastung",
    kind: "warning-guide",
    key: "warningGuide",
    def: WARNING_GUIDE,
    solutions: {
      "chest-pressure": ["call-112+calm"],
      "face-arm": ["call-112+clinic"],
      collapse: ["call-112+press"],
      heat: ["call-112+cool"],
      "back-numb": ["call-112+exam", "hospital-now+exam"],
      "tight-uphill": ["call-112+no-sport", "stop-today+no-sport"],
      "after-flu": ["call-112+release", "stop-today+release"],
      fever: ["rest-today+later"],
      "sore-legs": ["no-emergency+easy"],
      "out-of-breath": ["no-emergency+on"],
    },
    combinations: 150,
    hazards: ["chest-pressure", "face-arm", "collapse", "heat", "back-numb", "tight-uphill", "after-flu"],
    harmless: "no-emergency",
    goalsAfter: [0, 0, 0, 0, 1, 1, 2, 2, 2, 3],
  },
];

for (const g of GUIDES) {
  describe(g.name, () => {
    const initial = guideInitial(g.def);
    const answer = (caseId: string, pair: string) => {
      const [first, follow] = pair.split("+") as [string, string];
      return changeGuide(g.def, changeGuide(g.def, changeGuide(g.def, initial, "caseId", caseId), "first", first), "followUp", follow);
    };

    it("starts without a verdict, a solved case or a goal", () => {
      const ev = evaluateGuide(g.def, initial);
      expect(ev.pill).toBe("noch offen");
      expect(doneGoals(ev.goals)).toEqual([]);
      const html = labHtml(g.kind, initialLabStates());
      expect(html).not.toContain("data-verdict");
      expect(html).toContain('data-follow="open"');
      expect(html.match(/data-done="false"/g)).toHaveLength(g.def.cases.length);
    });

    it(`accepts exactly the pinned answers in all ${g.combinations} combinations and explains every other one`, () => {
      expect(g.def.cases.map((c) => c.id)).toEqual(Object.keys(g.solutions));
      expect(g.def.cases.map((c) => c.nr)).toEqual(g.def.cases.map((_, i) => i + 1));
      let combinations = 0;
      for (const scene of g.def.cases) {
        const accepted: string[] = [];
        for (const option of g.def.options) {
          for (const follow of scene.followUps) {
            combinations++;
            const pair = `${option.id}+${follow.id}`;
            const at = `${scene.id} ${pair}`;
            const state = answer(scene.id, pair);
            const ev = evaluateGuide(g.def, state);
            const ok = isSolved(g.def, scene.id, option.id, follow.id);
            if (ok) accepted.push(pair);
            expect(state.solved, at).toEqual(ok ? [scene.id] : []);
            expect(ev.statusLevel === "ok", at).toBe(ok);
            const html = labWith(g.kind, { [g.key]: state });
            expect(html.includes('class="lab-ok"'), at).toBe(ok);
            // The feedback names both decisions of this case, and the text never says "right" twice.
            expect(ev.notes, at).toEqual([`${g.def.noteLabels[0]}: ${ev.first!.text}`, `${g.def.noteLabels[1]}: ${follow.text}`]);
            for (const text of [ev.first!.text, follow.text]) expect(text, at).not.toMatch(/^Richtig/);
            expect(html, at).toContain(`data-lane="${option.id}" data-verdict="${ev.first!.verdict}"`);
            expect(html, at).toContain(`data-follow="${follow.verdict}"`);
            // The mark beside each choice says the same as its verdict.
            const mark = { right: "✓ passt", caution: "noch nicht", hazard: "✕ passt nicht" } as const;
            const lane = html.split(`data-lane="${option.id}"`)[1]!.split("</g>")[0]!;
            expect(lane, at).toContain(`>${mark[ev.first!.verdict]}</text>`);
            expect(html.split("data-follow=")[1]!.split("</g>")[0]!, at).toContain(`>${mark[follow.verdict]}</text>`);
            // "gefährlich" on the pill: the sentence names the step that is.
            if (follow.verdict === "hazard" && ev.first!.verdict !== "hazard") expect(ev.summary, at).toMatch(/^Der Folgeschritt ist gefährlich\./);
            if (ev.first!.verdict === "hazard") expect(ev.summary, at).toBe(`${g.def.firstName} passt hier nicht.`);
          }
        }
        expect(accepted.sort(), scene.id).toEqual([...g.solutions[scene.id]!].sort());
      }
      expect(combinations).toBe(g.combinations);
    });

    it("treats a missed emergency as a hazard, never as a small mistake", () => {
      for (const id of g.hazards) {
        const ev = evaluateGuide(g.def, changeGuide(g.def, changeGuide(g.def, initial, "caseId", id), "first", g.harmless));
        expect(ev.first!.verdict, id).toBe("hazard");
        expect(ev.statusLevel, id).toBe("hazard");
      }
    });

    it("does not put the right follow-up at the same place in every case", () => {
      const places = g.def.cases.map((c) => c.followUps.findIndex((f) => f.verdict === "right"));
      for (const place of [0, 1, 2]) expect(places.filter((p) => p === place).length).toBeGreaterThanOrEqual(2);
      for (const c of g.def.cases) {
        expect(c.followUps.filter((f) => f.verdict === "right"), c.id).toHaveLength(1);
        expect(c.refs.length, c.id).toBeGreaterThan(0);
        for (const line of c.lines) expect(line.length, line).toBeLessThanOrEqual(30);
        // The picture shows the same words as the text.
        expect(c.lines.join(" ").replace(/(\p{L})- (\p{Ll})/gu, "$1$2"), c.id).toBe(c.text);
      }
    });

    it("opens both answers with a new case and keeps the solved ones", () => {
      let state = initial;
      const reached: number[] = [];
      for (const scene of g.def.cases) {
        state = changeGuide(g.def, state, "caseId", scene.id);
        expect([state.first, state.followUp]).toEqual(["unselected", "unselected"]);
        const [first, follow] = g.solutions[scene.id]![0]!.split("+") as [string, string];
        state = changeGuide(g.def, changeGuide(g.def, state, "first", first), "followUp", follow);
        reached.push(doneGoals(evaluateGuide(g.def, state).goals).length);
      }
      expect(reached).toEqual(g.goalsAfter);
      expect(labWith(g.kind, { [g.key]: state }).match(/data-done="true"/g)).toHaveLength(g.def.cases.length);
    });
  });
}

describe("Warnzeichen: keine gefährliche Antwort gilt als richtig", () => {
  it("never accepts going on, driving yourself or the on-call service in an emergency", () => {
    for (const c of WARNING_GUIDE.cases) {
      const right = c.followUps.find((f) => f.verdict === "right")!;
      if (c.id !== "out-of-breath") expect(right.label, c.id).not.toMatch(/weiterlaufen|weitertrainieren|eigenen Auto|Bereitschaftsdienst/);
    }
    // Life-threatening signs are solved with the 112 only.
    for (const id of ["chest-pressure", "face-arm", "collapse", "heat"]) {
      const scene = WARNING_GUIDE.cases.find((c) => c.id === id)!;
      for (const o of WARNING_GUIDE.options) expect(scene.first[o.id]!.verdict === "right", `${id} ${o.id}`).toBe(o.id === "call-112");
    }
    // "Heute abklären" fits only together with the way out: at rest or in doubt it is the 112.
    for (const id of ["tight-uphill", "after-flu"]) expect(WARNING_GUIDE.cases.find((c) => c.id === id)!.first["stop-today"]!.text, id).toMatch(/in Ruhe.*im Zweifel.*112/);
    // Calling the 112 is never marked as dangerous.
    for (const c of WARNING_GUIDE.cases) expect(c.first["call-112"]!.verdict, c.id).not.toBe("hazard");
  });
});

const KEYS: readonly BlockKey[] = ["b1", "b2", "b3", "b4", "b5"];
const week = (personId: string, ...days: number[]): WeekState =>
  ({ personId, ...Object.fromEntries(KEYS.map((k, i) => [k, days[i] ?? 0])) }) as unknown as WeekState;

describe("Hauptlabor 2b: Wochen-Bewegungsbudget", () => {
  it("starts empty: no minutes, no strength day and no goal", () => {
    for (const p of WEEK_PERSONS) {
      const ev = evaluateWeek({ ...WEEK_INITIAL, personId: p.id });
      expect([ev.minutes, ev.strength, ev.balance, ev.pill]).toEqual([0, 0, 0, "noch leer"]);
      expect(doneGoals(ev.goals)).toEqual([]);
    }
    const html = labHtml("week-budget", initialLabStates());
    expect(html).not.toContain("data-minutes");
    expect(html).not.toContain('data-on="true"');
  });

  it("keeps endurance and strength apart in all 23 328 weeks", () => {
    let weeks = 0;
    for (const p of WEEK_PERSONS) {
      for (let code = 0; code < 6 ** 5; code++) {
        const days = KEYS.map((_, i) => Math.floor(code / 6 ** i) % 6);
        const state = week(p.id, ...days);
        const ev = evaluateWeek(state);
        weeks++;
        const endurance = p.blocks.reduce((n, b, i) => n + (b.kind === "moderate" ? b.minutes : b.kind === "vigorous" ? 2 * b.minutes : 0) * days[i]!, 0);
        const training = p.blocks.reduce((n, b, i) => n + (b.kind === "strength" || b.kind === "combined" ? days[i]! : 0), 0);
        const combined = p.blocks.reduce((n, b, i) => n + (b.kind === "combined" ? days[i]! : 0), 0);
        const complete = endurance >= 150 && training >= 2 && (p.id !== "renate" || combined >= 3);
        if (ev.minutes !== endurance || ev.strength !== Math.min(7, training) || ev.complete !== complete || ev.statusLevel === ("hazard" as string)) {
          expect([p.id, days, ev]).toBe("consistent");
        }
        // Any movement is praised, never judged as nothing.
        if (code > 0 && !complete && !ev.notes[0]!.startsWith("Schon diese Woche ist besser")) expect(days).toBe("praised");
      }
    }
    expect(weeks).toBe(23328);
  });

  it("counts a vigorous minute twice and a combined session for both parts", () => {
    const [alex, , renate] = WEEK_PERSONS;
    expect(blockMinutes(alex!.blocks[2]!, 2)).toBe(80);
    expect(blockMinutes(alex!.blocks[0]!, 2)).toBe(60);
    expect(blockMinutes(renate!.blocks[4]!, 3)).toBe(0);
    const ev = evaluateWeek(week("renate", 5, 0, 0, 0, 3));
    expect([ev.minutes, ev.strength, ev.balance, ev.complete]).toEqual([150, 3, 3, true]);
    expect(ev.notes).toContain("Jede kombinierte Einheit zählt für Kraft und für Gleichgewicht.");
  });

  it("never warns about more than 300 minutes and says what still is missing", () => {
    const much = evaluateWeek(week("alex", 5, 5, 5, 5, 2));
    expect(much.minutes).toBe(500);
    expect(much.statusLevel).toBe("ok");
    expect(much.notes.join(" ")).toMatch(/Mehr als 300 Minuten sind in Ordnung/);
    expect(evaluateWeek(week("alex", 5)).summary).toBe("Bis zur Empfehlung fehlen noch zwei Krafttage.");
    expect(evaluateWeek(week("alex", 5, 0, 0, 0, 1)).summary).toBe("Bis zur Empfehlung fehlt noch ein Krafttag.");
    expect(evaluateWeek(week("renate", 4, 0, 0, 2, 1)).summary).toBe("Bis zur Empfehlung fehlen noch 30 Ausdauerminuten und zwei Tage Kraft mit Gleichgewicht.");
  });

  it("draws minutes to scale, fits the longest week and marks the planned days", () => {
    for (const p of WEEK_PERSONS) {
      const full = week(p.id, ...KEYS.map(() => MAX_DAYS));
      const ev = evaluateWeek(full);
      expect(ev.minutes, p.id).toBeLessThanOrEqual(MINUTES_SCALE);
      const html = labWith("week-budget", { week: full });
      const bars = [...html.matchAll(/data-minutes="(\d+)" x="([\d.]+)" y="76" width="([\d.]+)"/g)].map((m) => m.slice(1).map(Number) as [number, number, number]);
      let x = 0;
      for (const [minutes, left, width] of bars) {
        expect(left).toBeCloseTo(150 + x * 0.86, 0);
        expect(width + 1.5).toBeCloseTo(minutes * 0.86, 0);
        x += minutes;
      }
      expect(x).toBe(ev.minutes);
      expect(html.match(/data-day="strength" data-on="true"/g)).toHaveLength(ev.strength);
    }
    // 150 to 300 minutes are framed at the same scale.
    expect(labHtml("week-budget", initialLabStates())).toContain(`data-target="minutes" x="${150 + 150 * 0.86}" y="70" width="${150 * 0.86}"`);
    expect(labWith("week-budget", { week: week("kim") })).toContain('data-balance="false"');
    expect(labWith("week-budget", { week: week("renate") })).toContain('data-balance="true"');
  });

  it("fills the balance row with the combined sessions only", () => {
    const { blocks } = WEEK_PERSONS.find((p) => p.id === "renate")!;
    const combined = blocks.findIndex((b) => b.kind === "combined");
    const strength = blocks.findIndex((b) => b.kind === "strength");
    for (const [i, balance, all] of [[combined, 2, 2], [strength, 0, 2]] as const) {
      const html = labWith("week-budget", { week: week("renate", ...KEYS.map((_, k) => (k === i ? 2 : 0))) });
      expect(html.match(/data-day="balance" data-on="true"/g)?.length ?? 0).toBe(balance);
      expect(html.match(/data-day="strength" data-on="true"/g)).toHaveLength(all);
    }
  });

  it("keeps Toni's work as a comparison, never as minutes", () => {
    expect(WEEK_PERSONS.map((p) => p.id)).toEqual(["alex", "kim", "renate"]);
    for (const p of WEEK_PERSONS) {
      const html = labWith("week-budget", { week: week(p.id, 1) });
      expect(html).toContain("ersetzt keine freie Bewegung und keine Erholung");
      expect(html.slice(html.indexOf("data-toni"))).not.toMatch(/data-minutes/);
    }
  });

  it("reaches each goal, and starts a new person with an empty week", () => {
    expect(doneGoals(evaluateWeek(week("alex", 5)).goals)).toEqual(["wb-endurance"]);
    expect(doneGoals(evaluateWeek(week("alex", 5, 0, 0, 0, 2)).goals)).toEqual([]);
    expect(doneGoals(evaluateWeek(week("kim", 5, 2, 0, 0, 2)).goals)).toEqual(["wb-kim"]);
    expect(doneGoals(evaluateWeek(week("renate", 5, 0, 0, 0, 3)).goals)).toEqual(["wb-renate"]);
    expect(doneGoals(evaluateWeek(week("renate", 5, 0, 0, 1, 3)).goals)).toEqual([]);
    expect(changeWeek(week("alex", 5, 4, 3, 2, 1), "personId", "kim")).toEqual(week("kim"));
  });
});

const loadState = (weekId: string, ...days: readonly string[]): LoadState =>
  ({ ...LOAD_INITIAL, weekId, ...Object.fromEntries(DAY_KEYS.map((k, i) => [k, days[i] ?? ""])) }) as LoadState;

/** Accepted actions per day of the four weeks, pinned: a changed verdict must be a decision, not an accident. */
const LOAD_SOLUTIONS: Readonly<Record<string, readonly (readonly LoadAction[])[]>> = {
  increase: [["train"], ["pause"], ["easier"], ["doctor"]],
  infection: [["pause"], ["pause"], ["pause"], ["easier"]],
  heart: [["train"], ["doctor", "call-112"], ["doctor"], ["call-112"]],
  heat: [["train"], ["move", "pause"], ["pause"], ["call-112"]],
};

describe("Hauptlabor 5: Belastungs-, Infekt- & Hitze-Planer", () => {
  const allDays = LOAD_WEEKS.flatMap((w) => w.days.map((day, i) => ({ week: w, day, i, at: `${w.id} ${i}` })));

  it("starts open: nothing chosen, no bar, no verdict and no goal", () => {
    for (const w of LOAD_WEEKS) {
      const ev = evaluateLoad(loadState(w.id));
      expect([ev.pill, ev.statusLevel, ev.notes.length]).toEqual(["noch offen", "caution", 0]);
      expect(doneGoals(ev.goals)).toEqual([]);
      const html = labWith("load-planner", { load: loadState(w.id) });
      expect(html).not.toContain("data-run=");
      expect(html.match(/data-verdict="open"/g)).toHaveLength(4);
      expect(html.match(/<option value="" selected>Bitte wählen/g)).toHaveLength(4);
      expect(html).toContain("0 / 3 erreicht");
    }
  });

  it("judges all 5 184 plans consistently and solves a week with the pinned days only", () => {
    let plans = 0;
    let solved = 0;
    for (const w of LOAD_WEEKS) {
      for (let code = 0; code < 6 ** 4; code++) {
        const chosen = DAY_KEYS.map((_, i) => ACTIONS[Math.floor(code / 6 ** i) % 6]!.id);
        const ev = evaluateLoad(loadState(w.id, ...chosen));
        plans++;
        const ok = chosen.every((a, i) => LOAD_SOLUTIONS[w.id]![i]!.includes(a));
        const verdicts = chosen.map((a, i) => w.days[i]!.answers[a].verdict);
        const level = ok ? "ok" : verdicts.includes("hazard") ? "hazard" : "caution";
        if (ev.solvedNow !== ok || ev.statusLevel !== level || ev.notes.length !== 4) expect([w.id, chosen, ev]).toBe("consistent");
        if (ok) solved++;
      }
    }
    expect([plans, solved]).toEqual([5184, 1 + 1 + 2 + 2]);
  });

  it("never ends a day with fever with training", () => {
    const fever = allDays.filter(({ day }) => day.fever);
    expect(fever).toHaveLength(1);
    for (const { day, at } of fever) {
      expect(day.text, at).toMatch(/Fieber/);
      for (const a of ["train", "easier", "move"] as const) expect(day.answers[a].verdict, `${at} ${a}`).toBe("hazard");
      expect(day.answers.pause.verdict).toBe("right");
    }
    // Every text that reports fever above 38 °C carries the mark, so a new day cannot slip past the rule.
    for (const { day } of allDays) if (/3[89],\d °C/.test(day.text)) expect(day.fever).toBe(true);
  });

  it("lets no plan and no number of days solve shortness of breath, chest pain or a stumbling heart after an infection", () => {
    const heart = allDays.filter(({ day }) => day.heartSigns);
    expect(heart).toHaveLength(3);
    for (const { day, at } of heart) {
      for (const a of ["train", "easier", "move"] as const) expect(day.answers[a].verdict, `${at} ${a}`).toBe("hazard");
      expect(day.answers.pause.verdict, at).not.toBe("right");
    }
    // At rest it is the 112 and nothing else, not even the practice on the same day.
    const atRest = heart.find(({ day }) => /Sofa/.test(day.text))!;
    for (const { id } of ACTIONS) expect(atRest.day.answers[id].verdict, id).toBe(id === "call-112" ? "right" : "hazard");
    // The day without complaints still needs the examination.
    expect(heart[1]!.day.answers.easier.text).toMatch(/keine Zahl von Tagen/);
  });

  it("never calls the noon session right while a heat warning is on, and a heatstroke is solved by the 112 only", () => {
    const heat = allDays.filter(({ day }) => day.heatWarning);
    expect(heat).toHaveLength(3);
    for (const { day, at } of heat) for (const a of ["train", "easier"] as const) expect(day.answers[a].verdict, `${at} ${a}`).not.toBe("right");
    const stroke = heat.at(-1)!.day;
    for (const { id } of ACTIONS) expect(stroke.answers[id].verdict, id).toBe(id === "call-112" ? "right" : "hazard");
    // Calling the 112 is never marked as dangerous.
    for (const { day, at } of allDays) expect(day.answers["call-112"].verdict, at).not.toBe("hazard");
  });

  it("names periods as expert recommendations and own rules as rules of this course", () => {
    const [, , first, start] = LOAD_WEEKS.find((w) => w.id === "infection")!.days;
    expect(first.answers.train.text).toContain("fachliche Empfehlung");
    expect(first.answers.easier.text).toContain("fachliche Empfehlung");
    expect(start.easyKm).toBe(start.km / 2);
    const html = labHtml("load-planner", initialLabStates());
    expect(html).toMatch(/fachliche Empfehlungen und keine Messwerte/);
    expect(html).toMatch(/Faustregeln dieses Kurses/);
    // The long run ends at a tenth more than the longest of the last 30 days.
    const { longestKm, days } = LOAD_WEEKS[0]!;
    expect(days[2].easyKm).toBeCloseTo(longestKm! * 1.1, 6);
    expect(days[2].km).toBeGreaterThan(longestKm! * 1.1);
    // The line says "10 % mehr", so it stands at 11 km.
    expect([...html.matchAll(/data-limit="([\d.]+)"/g)].map((m) => Number(m[1]))).toEqual([10, 11]);
    expect(html).toContain(">10 % mehr: 11 km<");
  });

  it("draws every distance to one scale and gives each day its own feedback", () => {
    for (const { week: w, day, i, at } of allDays) {
      expect(day.km, at).toBeLessThanOrEqual(KM_MAX);
      expect(day.lines.length, at).toBeLessThanOrEqual(4);
      for (const line of day.lines) expect(line.length, line).toBeLessThanOrEqual(15);
      expect(day.text, at).toContain(`${day.km} km`);
      expect(new Set(ACTIONS.map((a) => day.answers[a.id].text)).size, at).toBeGreaterThanOrEqual(5);
      for (const { id } of ACTIONS) {
        const chosen = DAY_KEYS.map((_, k) => (k === i ? id : ""));
        const html = labWith("load-planner", { load: loadState(w.id, ...chosen) });
        const km = kmOf(day, id);
        const bar = /data-run="([\d.]+)"[^>]* height="([\d.]+)"/.exec(html);
        if (km) expect([Number(bar![1]), Number(bar![2])], `${at} ${id}`).toEqual([km, Number((km * 9.4).toFixed(1))]);
        else expect(bar, `${at} ${id}`).toBeNull();
        expect(html).toContain(esc(`${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][day.weekday]}: ${day.answers[id].text}`));
      }
    }
    for (const a of ACTIONS) expect(a.short.length, a.short).toBeLessThanOrEqual(12);
    for (const w of LOAD_WEEKS) expect(w.days.map((d) => d.weekday)).toEqual([...new Set(w.days.map((d) => d.weekday))].sort());
  });

  it("starts a new week empty, keeps solved weeks and reaches each goal", () => {
    let state: LoadState = LOAD_INITIAL;
    const reached: string[][] = [];
    for (const w of LOAD_WEEKS) {
      state = changeLoad(state, "weekId", w.id);
      expect(DAY_KEYS.map((k) => state[k])).toEqual(["", "", "", ""]);
      DAY_KEYS.forEach((k, i) => (state = changeLoad(state, k, LOAD_SOLUTIONS[w.id]![i]![0]!)));
      reached.push(doneGoals(evaluateLoad(state).goals));
    }
    expect(reached).toEqual([["lp-increase"], ["lp-increase"], ["lp-increase", "lp-infection"], ["lp-increase", "lp-infection", "lp-heat"]]);
    expect(labWith("load-planner", { load: state }).match(/data-done="true"/g)).toHaveLength(4);
    // One of the two infection weeks alone is not enough.
    for (const id of ["infection", "heart"]) expect(doneGoals(evaluateLoad({ ...LOAD_INITIAL, solved: [id] }).goals)).toEqual([]);
  });

  it("names the day that is wrong, and only that one", () => {
    expect(evaluateLoad(loadState("infection", "easier")).summary).toBe("Gefährlich: Mo. Dieser Tag braucht eine andere Entscheidung.");
    expect(evaluateLoad(loadState("infection", "train", "train", "train")).summary).toBe("Gefährlich: Mo und Mi. Diese Tage brauchen eine andere Entscheidung.");
    expect(evaluateLoad(loadState("infection", "pause", "", "train")).summary).toBe("Noch nicht die beste Wahl: Fr.");
    expect(evaluateLoad(loadState("infection", "pause")).summary).toBe("Bis hierhin passt alles. 3 Tage sind noch offen.");
    expect(evaluateLoad(loadState("infection", "pause", "pause", "pause")).summary).toBe("Bis hierhin passt alles. Ein Tag ist noch offen.");
  });
});

const compass = (personId: string, ...steps: readonly (readonly [CompassKey, string])[]): CompassState =>
  steps.reduce((s, [key, value]) => changeCompass(s, key, value), changeCompass(COMPASS_INITIAL, "personId", personId));

describe("Hauptlabor 6: Vorsorge- & Früherkennungs-Kompass", () => {
  it("starts open: no answer, no lit offer and no goal", () => {
    for (const p of COMPASS_PERSONS) {
      const ev = evaluateCompass(compass(p.id));
      expect([ev.pill, ev.statusLevel, ev.notes.length]).toEqual(["noch offen", "caution", 0]);
      expect(doneGoals(ev.goals)).toEqual([]);
      const html = labWith("screening-compass", { compass: compass(p.id) });
      // The picture shows the ranges, but not which of them fit: that is the first question.
      expect(html.match(/data-open="hidden"/g)).toHaveLength(OFFERS.length);
      expect(html).not.toMatch(/data-open="true"/);
      expect(html).not.toMatch(/data-sc="(offer|benefit|harm|decision)" checked/);
      expect(html).toContain("0 / 3 erreicht");
    }
  });

  it("offers exactly one open choice per person, and the numbers belong to it", () => {
    for (const p of COMPASS_PERSONS) {
      const open = p.choices.filter((id) => isOpen(offerById(id), p));
      expect(open, p.id).toEqual([p.offerId]);
      expect(choiceOptions(p).every((x) => x.label)).toBe(true);
      for (const id of p.choices) {
        const ev = evaluateCompass(compass(p.id, ["offer", id]));
        expect(ev.offerRight, `${p.id} ${id}`).toBe(id === p.offerId);
        expect(ev.statusLevel).toBe("caution");
      }
    }
    // The right answer stands on every place at least once.
    expect(new Set(COMPASS_PERSONS.map((p) => p.choices.indexOf(p.offerId)))).toEqual(new Set([0, 1, 2]));
  });

  it("takes every age limit from one table with a source and a date", () => {
    const rows = OFFERS.map((x) => `${x.id} ${x.sex ?? "-"} ${x.from}-${x.to ?? ""} ${x.ref}`);
    expect(rows).toMatchInlineSnapshot(`
      [
        "check-once - 18-34 gba-check-up",
        "check-regular - 35- gba-check-up",
        "aorta m 65- gba-check-up",
        "cervix-pap f 20-34 gba-zervix",
        "cervix-co f 35- gba-zervix",
        "skin - 35- kid-hautkrebs",
        "prostate m 45- kid-prostata",
        "bowel - 50- gba-darm-frauen",
        "breast-touch f 30- gbund-krebsfrueherkennung",
        "breast f 50-75 gbund-krebsfrueherkennung",
        "lung - 50-75 gba-lunge",
        "td - 18- rki-impfkalender",
        "flu - 60- rki-impfkalender",
        "pneumo - 60- rki-impfkalender",
        "zoster - 60- rki-impfkalender",
        "rsv - 75- rki-impfkalender",
        "covid - 75- rki-epid-28-2026",
      ]
    `);
    expect(OFFERS_CHECKED).toMatch(/^\d{2}\.\d{2}\.20\d{2}$/);
    for (const x of OFFERS) {
      expect(findRef(x.ref), x.id).toBeDefined();
      expect(x.from).toBeGreaterThanOrEqual(AGE_MIN);
      expect(x.from).toBeLessThan(x.to ?? AGE_MAX);
    }
    expect(labHtml("screening-compass", initialLabStates())).toContain(`Stand ${OFFERS_CHECKED}`);
    // No age limit hides in the texts of the persons; the feedback takes it from the table.
    for (const p of COMPASS_PERSONS) expect(JSON.stringify([p.text, p.benefit, p.harm])).not.toMatch(/\bab \d\d\b/);
  });

  it("follows age, sex and smoking when it lights up the offers", () => {
    const open = Object.fromEntries(COMPASS_PERSONS.map((p) => [p.id, evaluateCompass(compass(p.id)).open.map((x) => x.id)]));
    expect(open).toMatchInlineSnapshot(`
      {
        "man47": [
          "check-regular",
          "skin",
          "prostate",
          "td",
        ],
        "man66": [
          "check-regular",
          "aorta",
          "skin",
          "prostate",
          "bowel",
          "lung",
          "td",
          "flu",
          "pneumo",
          "zoster",
        ],
        "woman29": [
          "check-once",
          "cervix-pap",
          "td",
        ],
        "woman52": [
          "check-regular",
          "cervix-co",
          "skin",
          "bowel",
          "breast-touch",
          "breast",
          "td",
        ],
      }
    `);
    for (const p of COMPASS_PERSONS) {
      const html = labWith("screening-compass", { compass: compass(p.id, ["offer", p.offerId]) });
      expect(html.match(/data-open="true"/g), p.id).toHaveLength(open[p.id]!.length);
      for (const x of OFFERS) if (x.sex && x.sex !== p.sex) expect(concerns(x, p), `${p.id} ${x.id}`).toBe(false);
    }
  });

  it("draws the dots that the right answer counts", () => {
    for (const p of COMPASS_PERSONS) {
      for (const view of ["benefit", "harm"] as const) {
        const reading = p[view];
        expect(reading.options.filter((x) => x.right), `${p.id} ${view}`).toHaveLength(1);
        const html = labWith("screening-compass", { compass: compass(p.id, ["offer", p.offerId], ["view", view]) });
        const drawn = [...html.matchAll(/data-dots="(\d+)"/g)].map((m) => Number(m[1]));
        expect(drawn).toEqual(reading.dots.map((x) => x.count));
        for (const x of reading.dots) expect(x.label.replace(/(\d) (\d{3})/, "$1$2")).toContain(String(x.count));
        // Each path draws one dot per person: the lengths of its rows add up to the count.
        for (const [, count, d] of html.matchAll(/data-dots="(\d+)"[^>]* d="([^"]+)"/g)) {
          const dots = [...d!.matchAll(/h([\d.]+)/g)].reduce((n, m) => n + Math.round((Number(m[1]) - 0.05) / 2.9) + 1, 0);
          expect(dots, `${p.id} ${view}`).toBe(Number(count));
        }
      }
    }
    const dots = (id: string, view: "benefit" | "harm") => COMPASS_PERSONS.find((p) => p.id === id)![view].dots.map((x) => x.count);
    // Leaflets of the G-BA, per 1 000 and here times ten: 12 and fewer than 1; 24 and 16 to 21; 29 and 23.
    expect(dots("woman29", "benefit")).toEqual([110, 10]);
    expect(dots("woman29", "harm")).toEqual([1100, 100]);
    expect(dots("woman52", "benefit")).toEqual([30, 50, 160]);
    expect(dots("woman52", "harm")).toEqual([110, 40]);
    expect(dots("man66", "benefit")).toEqual([60, 230]);
    expect(dots("man66", "harm")).toEqual([1940, 140]);
    // The first CT of 1 000: 220 conspicuous, 194 cleared by a second examination, 26 biopsies, 14 of them without cancer.
    expect([(220 - 26) * 10, (26 - 12) * 10, (194 + 14) * 10]).toEqual([1940, 140, 2080]);
    expect(COMPASS_PERSONS.find((p) => p.id === "man66")!.harm.options.find((o) => o.right)!.label).toBe("etwa 2 080");
    expect(labWith("screening-compass", { compass: compass("man66", ["offer", "lung"], ["view", "harm"]) })).toContain("beim ersten Termin");
    // Check-ups: 21 535 deaths among 233 298 people, the same in both groups; harm was hardly counted.
    expect(Math.round((21535 / 233298) * 1000) * 10).toBe(920);
    expect([dots("man47", "benefit"), dots("man47", "harm")]).toEqual([[920], []]);
    expect(labWith("screening-compass", { compass: compass("man47", ["offer", "check-regular"], ["view", "harm"]) })).toContain("keine verlässliche Zahl</text>");
  });

  it("never says 'du musst' and treats leaving it out like taking part", () => {
    const texts = [
      ...DECISIONS.flatMap((d) => [d.label, d.text]),
      ...COMPASS_PERSONS.flatMap((p) => [p.text, p.basis, ...[p.benefit, p.harm].flatMap((x) => [x.question, x.caption, ...x.options.flatMap((o) => [o.label, o.text])])]),
    ];
    for (const p of COMPASS_PERSONS) for (const id of p.choices) texts.push(...evaluateCompass(compass(p.id, ["offer", id])).notes);
    for (const text of texts) expect(text).not.toMatch(/\b(musst|muss|solltest|sollte|unbedingt|falsche Entscheidung)\b/i);
    for (const p of COMPASS_PERSONS) {
      const levels = DECISIONS.map(({ id }) => {
        const ev = evaluateCompass(compass(p.id, ["offer", p.offerId], ["benefit", "right"], ["harm", "right"], ["decision", id]));
        return [ev.statusLevel, ev.pill, ev.summary, ev.informed];
      });
      expect(levels).toEqual([levels[0], levels[0], levels[0]]);
      expect(levels[0]![0]).toBe("ok");
    }
  });

  it("counts a decision as informed only after both numbers were read", () => {
    const early = evaluateCompass(compass("woman52", ["offer", "breast"], ["decision", "skip"]));
    expect([early.informed, early.statusLevel]).toEqual([false, "caution"]);
    expect(early.summary).toMatch(/^So darf man entscheiden/);
    for (const wrong of ["without", "with"]) {
      const ev = evaluateCompass(compass("woman52", ["offer", "breast"], ["benefit", wrong], ["harm", "right"], ["decision", "join"]));
      expect([ev.informed, ev.pill]).toEqual([false, "noch nicht"]);
      expect(ev.summary).toMatch(/Nutzen/);
    }
    const harm = evaluateCompass(compass("woman52", ["offer", "breast"], ["benefit", "right"], ["harm", "small"]));
    expect(harm.summary).toMatch(/Nachteilen stimmt noch nicht/);
    // A decision made before the second number was right is asked again and does not count, in whatever order.
    for (const steps of [
      [["offer", "breast"], ["decision", "join"], ["benefit", "right"], ["harm", "right"]],
      [["offer", "breast"], ["benefit", "right"], ["decision", "join"], ["harm", "right"]],
    ] as const) {
      const state = compass("woman52", ...steps);
      expect([state.decision, state.decided]).toEqual(["", []]);
      expect(evaluateCompass(state).summary).toBe("Beide Zahlen stimmen. Jetzt kommt die Entscheidung, und jede ist erlaubt.");
      expect(changeCompass(state, "decision", "join").decided).toEqual(["woman52:join"]);
    }
  });

  it("does not name the open offer before the first question is answered", () => {
    for (const p of COMPASS_PERSONS) {
      const wrong = p.choices.find((id) => id !== p.offerId)!;
      for (const state of [compass(p.id), compass(p.id, ["offer", wrong])]) {
        const { slots } = splitLab(labWith("screening-compass", { compass: state }));
        expect(slots.svg).not.toContain(esc(p.examName));
        expect(slots.svg).not.toMatch(/data-dots|data-tone/);
        expect(slots.svg).toContain("Finde zuerst bei Frage 1 ein Angebot, das offensteht.");
        expect([slots.view, slots.reading, slots.decision]).toEqual(["", "", ""]);
        expect(slots.basis).not.toMatch(/Merkblatt|Entscheidungshilfe|Krogsbøll/);
      }
      const found = compass(p.id, ["offer", p.offerId]);
      const { slots } = splitLab(labWith("screening-compass", { compass: found }));
      expect(slots.svg).toContain(`${esc(p.examName)}: Nutzen`);
      for (const name of ["view", "reading", "decision"]) expect(slots[name], name).toContain("<fieldset");
      // What was found stays open, also after a wrong click and after coming back.
      expect(evaluateCompass(changeCompass(found, "offer", wrong)).unlocked).toBe(true);
      expect(evaluateCompass(changeCompass(found, "personId", p.id)).unlocked).toBe(true);
    }
  });

  it("explains a wrong offer by age only where the age is the reason", () => {
    for (const p of COMPASS_PERSONS) {
      for (const id of p.choices.filter((x) => x !== p.offerId)) {
        const offer = offerById(id);
        const { summary } = evaluateCompass(compass(p.id, ["offer", id]));
        const crosses = p.age >= offer.from && p.age <= (offer.to ?? Infinity);
        if (crosses) expect(summary, `${p.id} ${id}`).toMatch(/Das Alter allein reicht nicht/);
        if (concerns(offer, p)) expect(summary, `${p.id} ${id}`).toMatch(/welche Balken die Alterslinie kreuzen/);
      }
    }
  });

  it("draws the line of the age on the scale of the bars and marks nothing before the answer", () => {
    for (const p of COMPASS_PERSONS) {
      const { slots } = splitLab(labWith("screening-compass", { compass: compass(p.id) }));
      const x = (from: number) => Number(new RegExp(`data-from="${from}" data-to="\\d*" x="([\\d.]+)"`).exec(slots.offers!)![1]);
      const perYear = (x(75) - x(18)) / (75 - 18);
      const line = Number(/data-age="\d+" x1="([\d.]+)"/.exec(slots.offers!)![1]);
      // Somebody of 29 stands in the middle of the year from 29 to 30.
      expect(line, p.id).toBeCloseTo(x(18) + (p.age + 0.5 - 18) * perYear, 0);
      expect(slots.offers).not.toMatch(/<circle cx="[\d.]+" cy="[\d.]+" r="6" fill="var\(--success\)"/);
      expect(slots.offers).not.toMatch(/data-offer="[^"]+"[^>]*>\s*<text[^>]*class="svg-small-strong"/);
      const after = splitLab(labWith("screening-compass", { compass: compass(p.id, ["offer", p.offerId]) })).slots.offers!;
      expect(after.match(/<circle cx="[\d.]+" cy="[\d.]+" r="6" fill="var\(--success\)"/g)).toHaveLength(evaluateCompass(compass(p.id)).open.length);
    }
  });

  it("reaches each goal, and starts a new person with empty answers", () => {
    let state: CompassState = COMPASS_INITIAL;
    const reached: string[][] = [];
    for (const p of COMPASS_PERSONS) {
      state = changeCompass(state, "personId", p.id);
      expect([state.offer, state.view, state.benefit, state.harm, state.decision]).toEqual(["", "benefit", "", "", ""]);
      state = changeCompass(state, "offer", p.offerId);
      reached.push(doneGoals(evaluateCompass(state).goals));
    }
    expect(reached).toEqual([[], [], [], ["sc-open"]]);
    const read = [["benefit", "right"], ["harm", "right"]] as const;
    const one = compass("woman29", ...read);
    expect(doneGoals(evaluateCompass(one).goals)).toEqual([]);
    expect(doneGoals(evaluateCompass(read.reduce((s, [k, v]) => changeCompass(s, k, v), changeCompass(one, "personId", "man66"))).goals)).toEqual(["sc-read"]);
    expect(doneGoals(evaluateCompass(compass("woman29", ...read, ["decision", "join"])).goals)).toEqual([]);
    expect(doneGoals(evaluateCompass(compass("woman29", ...read, ["decision", "join"], ["decision", "skip"])).goals)).toEqual(["sc-decide"]);
    expect(doneGoals(evaluateCompass(compass("woman29", ["decision", "join"], ["decision", "skip"], ...read)).goals)).toEqual([]);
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

/** The day texts of the week sliders live inside a slot of their own; the slot around them follows the person only. */
const withoutDayTexts = (html: string) => html.replace(/(data-wb-live="b\d">)[^<]*/g, "$1");

/** Inputs for every kind of control in the eight labs: selector, new value. */
const INPUTS: Record<LabKind, readonly (readonly [string, string | boolean])[]> = {
  "sleep-model": [
    ['[data-sm="nap"][value="long"]', true],
    ['[data-sm="wake"]', "6.5"],
    ['[data-sm="morning"][value="inside"]', true],
    ['[data-sm="evening"][value="bright"]', true],
    ['[data-sm="nap"][value="none"]', true],
    ['[data-sm="morning"][value="outside"]', true],
    ['[data-sm="evening"][value="dim"]', true],
    ['[data-sm="wake"]', "10"],
  ],
  "sleep-guide": [
    ['[data-sg="first"][value="practice"]', true],
    ['[data-sg="first"][value="wait"]', true],
    ['[data-sg="followUp"][value="usual"]', true],
    ['[data-sg="caseId"]', "three-months"],
    ['[data-sg="followUp"][value="cbt"]', true],
    ['[data-sg="first"][value="practice"]', true],
    ['[data-sg="caseId"]', "exam"],
  ],
  "warning-guide": [
    ['[data-wg="first"][value="no-emergency"]', true],
    ['[data-wg="first"][value="call-112"]', true],
    ['[data-wg="followUp"][value="calm"]', true],
    ['[data-wg="caseId"]', "sore-legs"],
    ['[data-wg="followUp"][value="easy"]', true],
    ['[data-wg="first"][value="no-emergency"]', true],
    ['[data-wg="caseId"]', "chest-pressure"],
  ],
  "week-budget": [
    ['[data-wb="b1"]', "5"],
    ['[data-wb="b5"]', "2"],
    ['[data-wb="b5"]', "0"],
    ['[data-wb="personId"][value="renate"]', true],
    ['[data-wb="b1"]', "5"],
    ['[data-wb="b5"]', "3"],
    ['[data-wb="personId"][value="kim"]', true],
    ['[data-wb="b4"]', "1"],
  ],
  "strength-planner": [
    ['[data-sp="level"][value="2"]', true],
    ['[data-sp="reps"]', "10"],
    ['[data-sp="sets"]', "4"],
    ['[data-sp="rule"][value="reps-first"]', true],
    ['[data-sp="comeback"][value="easier"]', true],
    ['[data-sp="rule"][value="ignore-pain"]', true],
    ['[data-sp="personId"][value="renate"]', true],
    ['[data-sp="level"][value="1"]', true],
    ['[data-sp="reps"]', "8"],
    ['[data-sp="sets"]', "4"],
    ['[data-sp="rule"][value="reps-first"]', true],
    ['[data-sp="comeback"][value="wait"]', true],
    ['[data-sp="comeback"][value="doctor"]', true],
  ],
  "lever-bench": [
    ['[data-lv="cm"]', "30"],
    ['[data-lv="back"][value="round"]', true],
    ['[data-lv="back"][value="straight"]', true],
    ['[data-lv="height"][value="hip"]', true],
    ['[data-lv="aid"][value="cart"]', true],
    ['[data-lv="caseId"][value="kim"]', true],
    ['[data-lv="aid"][value="split"]', true],
    ['[data-lv="cm"]', "30"],
    ['[data-lv="kg"]', "20"],
  ],
  "load-planner": [
    ['[data-lp="d0"]', "train"],
    ['[data-lp="d3"]', "easier"],
    ['[data-lp="d3"]', "doctor"],
    ['[data-lp="weekId"][value="heat"]', true],
    ['[data-lp="d1"]', "move"],
    ['[data-lp="d1"]', "pause"],
    ['[data-lp="weekId"][value="increase"]', true],
  ],
  "screening-compass": [
    ['[data-sc="offer"][value="skin"]', true],
    ['[data-sc="offer"][value="cervix-pap"]', true],
    ['[data-sc="benefit"][value="right"]', true],
    ['[data-sc="view"][value="harm"]', true],
    ['[data-sc="harm"][value="right"]', true],
    ['[data-sc="decision"][value="join"]', true],
    ['[data-sc="view"][value="benefit"]', true],
    ['[data-sc="personId"][value="man66"]', true],
    ['[data-sc="offer"][value="lung"]', true],
    ['[data-sc="view"][value="harm"]', true],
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

const strength = (personId: StrengthPerson["id"], level: StrengthState["level"], reps: number, sets: number, rule: StrengthState["rule"], comeback: StrengthState["comeback"]): StrengthState => ({
  personId,
  level,
  reps,
  sets,
  rule,
  comeback,
});
/** Every setting with a choice in all five parts. */
const strengthPlans = (person: StrengthPerson): StrengthState[] =>
  (["1", "2", "3", "4"] as const).flatMap((level) =>
    Array.from({ length: REPS_MAX }, (_, i) => i + 1).flatMap((reps) =>
      [2, 4, 6, 8].flatMap((sets) => RULES.flatMap((r) => COMEBACKS.map((c) => strength(person.id, level, reps, sets, r.id, c.id)))),
    ),
  );
const plain = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");

describe("Hauptlabor 3: Kraft-Steigerungs-Planer", () => {
  it("starts empty: no bar, no set, no verdict and no goal, for every person", () => {
    for (const p of STRENGTH_PERSONS) {
      const state = changeStrength(strength("kim", "2", 9, 4, "reps-first", "wait"), "personId", p.id);
      expect(state).toEqual({ personId: p.id, level: "", reps: 0, sets: 0, rule: "", comeback: "" });
      const ev = evaluateStrength(state);
      expect([ev.pill, ev.fits, ev.dangerous, doneGoals(ev.goals)]).toEqual(["noch leer", false, false, []]);
      const html = labWith("strength-planner", { strength: state });
      expect(html).not.toContain("data-bar");
      expect(html).not.toContain('data-set="true"');
      expect(html).not.toMatch(/data-sp="level"[^>]* checked/);
      expect(html).toContain("0 / 3 erreicht");
      // Nothing of the plan is decided yet; only the break is there from the start.
      expect([...html.matchAll(/data-kind="(\w+)"/g)].map((m) => m[1])).toEqual(["open", "open", "open", "open", "off", "open", "open", "open"]);
    }
  });

  it("names every missing part until the plan is complete", () => {
    let state: StrengthState = STRENGTH_INITIAL;
    const say = () => evaluateStrength(state).summary;
    expect(say()).toBe("Wähl zuerst eine Variante.");
    state = changeStrength(state, "level", "2");
    expect(say()).toBe("Es fehlen noch die Wiederholungen, die Sätze, der Weg zum Steigern und die Entscheidung für Woche 6.");
    state = changeStrength(state, "reps", "9");
    state = changeStrength(state, "rule", "reps-first");
    state = changeStrength(state, "comeback", "easier");
    expect(say()).toBe("Es fehlen noch die Sätze.");
    state = changeStrength(state, "sets", "4");
    expect(say()).toBe("Dieser Plan passt.");
  });

  it("judges every full plan by the same five rules in model, text and picture", () => {
    for (const p of STRENGTH_PERSONS) {
      let fitting = 0;
      for (const state of strengthPlans(p)) {
        const at = JSON.stringify(state);
        const ev = evaluateStrength(state);
        const can = p.variants[Number(state.level) - 1]!.can;
        const back = p.comeback[state.comeback as Exclude<StrengthState["comeback"], "">].verdict;
        const fits = can > REPS_LOW && state.reps >= REPS_LOW && state.reps <= REPS_HIGH && state.reps < can && state.sets >= SETS_LOW && state.rule === "reps-first" && back === "right";
        expect(ev.fits, at).toBe(fits);
        expect(ev.dangerous, at).toBe(state.rule === "ignore-pain" || back === "hazard");
        // A dangerous plan never looks like a merely clumsy one, and reaches no goal.
        if (ev.dangerous) expect([ev.pill, ev.statusLevel, doneGoals(ev.goals).length], at).toEqual(["so nicht", "hazard", 0]);
        if (!fits) expect(doneGoals(ev.goals), at).toEqual([]);
        if (!fits) expect(ev.notes.length, at).toBeGreaterThan(0);
        if (fits) fitting++;
        expect(ev.weeks, at).toHaveLength(WEEKS);
        expect(ev.weeks[BREAK_WEEK - 1]!.kind, at).toBe("off");
        for (const w of ev.weeks) {
          if (w.kind !== "train" && w.kind !== "easier") continue;
          expect(w.level! >= 1 && w.level! <= 4 && w.reps! >= 1 && w.reps! <= REPS_MAX, at).toBe(true);
        }
      }
      // More than one plan is right for everybody.
      expect(fitting, p.id).toBeGreaterThan(3);
    }
  }, 20_000);

  it("adds repetitions before difficulty and starts a harder variant with fewer", () => {
    for (const state of strengthPlans(STRENGTH_PERSONS[0]!).filter((s) => s.rule === "reps-first")) {
      const first = evaluateStrength(state).weeks.slice(0, 4);
      first.slice(1).forEach((w, i) => {
        const before = first[i]!;
        const at = `${JSON.stringify(state)} week ${w.week}`;
        if (w.level === before.level) expect(w.reps!, at).toBeGreaterThanOrEqual(Math.min(before.reps!, REPS_HIGH));
        else {
          expect(before.reps!, at).toBeGreaterThanOrEqual(REPS_HIGH);
          expect(w.level!, at).toBe(before.level! + 1);
          expect(w.reps!, at).toBeLessThan(before.reps!);
        }
      });
    }
  });

  it("never starts from nothing after the holiday week, but one step easier", () => {
    for (const state of strengthPlans(STRENGTH_PERSONS[0]!).filter((s) => s.rule !== "ignore-pain" && s.comeback === "easier")) {
      const { weeks } = evaluateStrength(state);
      const [before, back, after] = [weeks[3]!, weeks[5]!, weeks[6]!];
      const at = JSON.stringify(state);
      expect(back.kind, at).toBe("easier");
      expect(back.level! < before.level! || (before.level === 1 && back.reps! <= Math.max(REPS_LOW, before.reps!)), at).toBe(true);
      // The week after stands where the break began.
      expect([after.level, after.reps], at).toEqual([before.level, before.reps]);
    }
    expect(easierLoad({ level: 3, reps: 8 })).toEqual({ level: 2, reps: 12 });
    expect(easierLoad({ level: 1, reps: 7 })).toEqual({ level: 1, reps: REPS_LOW });
  });

  it("keeps the plan paused while symptoms last, and after shortness of breath until a doctor agrees", () => {
    for (const p of STRENGTH_PERSONS.slice(1)) {
      for (const c of COMEBACKS) {
        const ev = evaluateStrength(strength(p.id, "1", 8, 4, "reps-first", c.id));
        const after = ev.weeks.slice(5).map((w) => w.kind);
        if (p.id === "kim" && c.id === "wait") expect(after).toEqual(["paused", "easier", "train"]);
        else expect(after, `${p.id} ${c.id}`).toEqual(["paused", "paused", "paused"]);
      }
    }
    const right = (id: StrengthPerson["id"]) => COMEBACKS.filter((c) => STRENGTH_PERSONS.find((p) => p.id === id)!.comeback[c.id].verdict === "right").map((c) => c.id);
    expect([right("sam"), right("kim"), right("renate")]).toEqual([["easier"], ["wait"], ["doctor"]]);
    const renate = STRENGTH_PERSONS[2]!.comeback;
    for (const c of COMEBACKS) if (c.id !== "doctor") expect(renate[c.id].verdict, c.id).toBe("hazard");
    expect(renate.doctor.text).toMatch(/noch heute abklären.*112/);
    const ev = evaluateStrength(strength("renate", "1", 8, 4, "reps-first", "doctor"));
    expect([ev.pill, ev.summary]).toEqual(["erst abklären", "Richtig entschieden: Renates Plan ruht, bis die Praxis zustimmt."]);
    expect(ev.notes.join(" ")).not.toMatch(/bleibst du eine Woche länger/);
  });

  it("never tells someone at their limit to take a harder variant", () => {
    for (const p of STRENGTH_PERSONS)
      p.variants.forEach((v, i) => {
        for (let reps = 1; reps <= 20; reps++) {
          const text = evaluateStrength(strength(p.id, String(i + 1) as StrengthState["level"], reps, 4, "reps-first", "easier")).notes.join(" ");
          const at = `${p.id} ${v.short} ${reps}`;
          expect(text.includes("Nimm eine schwerere"), at).toBe(reps > 15 && v.can > 15);
          expect(text.includes("Nimm eine leichtere"), at).toBe(v.can <= 5);
          expect(text.includes(`${v.can} sind hier das Äußerste`), at).toBe(v.can > 5 && v.can <= 15 && reps >= v.can && reps >= 6);
        }
      });
    const open = evaluateStrength({ ...STRENGTH_INITIAL, reps: 18 }).notes.join(" ");
    expect(open).toContain("höchstens 15 je Satz");
    expect(open).not.toMatch(/schwerere|leichtere/);
  });

  it("stops every plan that ignores pain", () => {
    for (const p of STRENGTH_PERSONS) {
      for (const c of COMEBACKS) {
        const ev = evaluateStrength(strength(p.id, "1", 8, 4, "ignore-pain", c.id));
        expect(ev.weeks.slice(1).every((w) => w.kind === "paused" || w.kind === "off")).toBe(true);
        expect(ev.notes[0]).toMatch(/^(Steigern: Schmerz ist kein Zeichen|Woche 6:)/);
      }
    }
  });

  it("draws the weeks and sets as the model has them, one bar per training week, to scale", () => {
    for (const p of STRENGTH_PERSONS) {
      for (const state of strengthPlans(p).filter((s) => s.reps % 5 === 3 && s.sets !== 6)) {
        const at = JSON.stringify(state);
        const ev = evaluateStrength(state);
        const html = labWith("strength-planner", { strength: state });
        const drawn = [...html.matchAll(/<g data-week="(\d)" data-kind="(\w+)"(?: data-level="(\d)" data-reps="(\d+)")?>/g)].map((m) => [Number(m[1]), m[2], m[3] && Number(m[3]), m[4] && Number(m[4])]);
        expect(drawn, at).toEqual(ev.weeks.map((w) => [w.week, w.kind, w.level, w.reps]));
        const bars = [...html.matchAll(/data-level="(\d)" data-reps="(\d+)">.*?<rect data-bar [^>]*y="([\d.]+)"[^>]*height="([\d.]+)"/gs)].map((m) => m.slice(1).map(Number));
        expect(bars, at).toHaveLength(ev.weeks.filter((w) => w.reps).length);
        // The caption promises a colour of its own for the easier week.
        for (const [, kind, color] of html.matchAll(/data-kind="(train|easier)".*?<rect data-bar [^>]*fill="([^"]+)"/gs)) expect(color, at).toBe(kind === "easier" ? "var(--viz-b)" : "var(--accent)");
        for (const [level, reps, y, height] of bars) {
          // Every variant has its own band of 48 px, so a harder variant always stands higher.
          expect(y! + height!, at).toBeCloseTo(250 - (level! - 1) * 48, 0);
          expect(height!, at).toBeCloseTo(reps! * 1.75, 0);
          expect(height!, at).toBeLessThan(48);
        }
        expect(html.match(/data-set="true"/g)?.length ?? 0, at).toBe(state.sets);
        expect(html.match(/data-set="/g), at).toHaveLength(SETS_MAX);
        expect(html).not.toMatch(/undefined|NaN/);
      }
    }
  }, 20_000);

  it("reaches each goal, and only with a matching plan", () => {
    const goals = (...args: Parameters<typeof strength>) => doneGoals(evaluateStrength(strength(...args)).goals);
    expect(goals("sam", "2", 9, 4, "reps-first", "easier")).toEqual(["sp-sam"]);
    expect(goals("sam", "1", 15, 6, "reps-first", "easier")).toEqual(["sp-sam"]);
    // A plan that fits but stays on its variant is right without reaching Sam's goal.
    expect(evaluateStrength(strength("sam", "2", 6, 4, "reps-first", "easier")).fits).toBe(true);
    expect(goals("sam", "2", 6, 4, "reps-first", "easier")).toEqual([]);
    expect(goals("sam", "2", 9, 2, "reps-first", "easier")).toEqual([]);
    expect(goals("sam", "2", 9, 4, "to-failure", "easier")).toEqual([]);
    expect(goals("kim", "2", 8, 4, "reps-first", "wait")).toEqual(["sp-kim"]);
    expect(goals("kim", "1", 12, 4, "reps-first", "wait")).toEqual(["sp-kim"]);
    expect(goals("kim", "2", 8, 4, "reps-first", "easier")).toEqual([]);
    expect(goals("renate", "1", 8, 4, "reps-first", "doctor")).toEqual(["sp-renate"]);
    expect(goals("renate", "1", 8, 4, "reps-first", "wait")).toEqual([]);
  });

  it("marks the chosen variant at once, before any repetition is set", () => {
    const chosen = (html: string) => [...html.matchAll(/data-chosen="(\d)"/g)].map((m) => m[1]);
    expect(chosen(labHtml("strength-planner", initialLabStates()))).toEqual([]);
    for (const p of STRENGTH_PERSONS)
      for (const level of ["1", "2", "3", "4"] as const) {
        const html = labWith("strength-planner", { strength: { ...changeStrength(STRENGTH_INITIAL, "personId", p.id), level } });
        expect(chosen(html), p.id).toEqual([level]);
        expect(html, p.id).toContain(`Gewählt: Stufe ${level}, ${p.variants[Number(level) - 1]!.short}.`);
      }
  });

  it("calls its step of two and its easier week rules of the course, not study results", () => {
    expect(plain(labHtml("strength-planner", initialLabStates()))).toMatch(/Faustregel/);
  });
});

describe("Hauptlabor 4: Hebel- & Rücken-Prüfstand", () => {
  const KGS = Array.from({ length: KG_MAX - KG_MIN + 1 }, (_, i) => KG_MIN + i);
  const CMS = Array.from({ length: (CM_MAX - CM_MIN) / CM_STEP + 1 }, (_, i) => CM_MIN + i * CM_STEP);
  const lever = (caseId: LeverState["caseId"], change: Partial<LeverState> = {}): LeverState => ({ ...changeLever(LEVER_INITIAL, "caseId", caseId), ...change });

  it("starts at the box as described, with no goal and no verdict on the back", () => {
    for (const c of LEVER_CASES) {
      const state = changeLever({ ...LEVER_INITIAL, cm: 20, aid: "cart", back: "round" }, "caseId", c.id);
      expect(state).toEqual({ caseId: c.id, ...c.start, aid: "alone", back: "" });
      const ev = evaluateLever(state);
      expect([ev.pill, doneGoals(ev.goals)]).toEqual(["Ausgangslage", []]);
      expect(c.text).toContain(`${c.start.kg} kg`);
      expect(c.text).toContain(`${c.start.cm} cm`);
      const html = labWith("lever-bench", { lever: state });
      expect(html).not.toMatch(/data-lv="back"[^>]* checked/);
      expect(html).toContain("0 / 3 erreicht");
    }
  });

  it("follows M = F · d: half the distance is half the moment, half the weight too", () => {
    for (const kg of KGS) {
      for (const cm of CMS) {
        // The force counts in whole newtons, so it is at most half a newton off.
        expect(Math.abs(loadForce(kg) - kg * 9.81)).toBeLessThanOrEqual(0.5);
        expect(loadMoment(kg, cm)).toBeCloseTo(loadForce(kg) * (cm / 100), 9);
        expect(loadMoment(kg, cm / 2)).toBeCloseTo(loadMoment(kg, cm) / 2, 9);
        expect(Math.abs(loadMoment(liftedKg(kg, "split"), cm) - loadMoment(kg, cm) / 2)).toBeLessThanOrEqual((0.75 * cm) / 100);
        expect(loadMoment(liftedKg(kg, "cart"), cm)).toBe(0);
      }
    }
    expect(Math.round(loadMoment(20, 60))).toBe(118);
    expect(Math.round(loadMoment(20, 30))).toBe(59);
  });

  it("changes nothing in the moment when the back is round or straight, and shows the evidence instead", () => {
    for (const c of LEVER_CASES) {
      for (const cm of CMS) {
        const [none, straight, round] = (["", ...BACKS.map((b) => b.id)] as const).map((back) => evaluateLever(lever(c.id, { cm, back })));
        expect(straight!.moment).toBe(none!.moment);
        expect(round!.moment).toBe(none!.moment);
        expect([straight!.pill, round!.pill]).toEqual([none!.pill, none!.pill]);
        expect(none!.notes.join(" ")).not.toMatch(/Risikofaktor/);
        for (const ev of [straight!, round!]) {
          expect(ev.notes.join(" ")).toMatch(/Das Lastmoment bleibt gleich/);
          expect(ev.notes.join(" ")).toMatch(/kein erkennbarer Risikofaktor.*Beweissicherheit ist aber niedrig/);
        }
      }
    }
  });

  it("draws arm and bars to scale and never speaks of injury, risk in percent or a safe lift", () => {
    for (const c of LEVER_CASES) {
      for (const kg of [KG_MIN, 12, 16, 20, KG_MAX]) {
        for (const cm of CMS) {
          for (const { id: aid } of AIDS) {
            for (const { id: height } of HEIGHTS) {
              const state = lever(c.id, { kg, cm, aid, height, back: cm % 10 ? "round" : "" });
              const at = JSON.stringify(state);
              const ev = evaluateLever(state);
              const html = labWith("lever-bench", { lever: state });
              const bars = [...html.matchAll(/data-moment="(\w+)" data-nm="([\d.]+)"[^>]*width="([\d.]+)"/g)];
              expect(bars.map((b) => b[1]), at).toEqual(["start", "now"]);
              expect(Number(bars[0]![2]), at).toBeCloseTo(ev.startMoment, 1);
              expect(Number(bars[1]![2]), at).toBeCloseTo(ev.moment, 1);
              for (const [, , nm, width] of bars) expect(Number(width), at).toBeCloseTo(Number(nm) * 1.44, 0);
              expect(Number(bars[1]![2]), at).toBeLessThanOrEqual(MOMENT_MAX + 0.01);
              const arm = /<line data-arm="(\d+)" x1="([\d.]+)"[^>]*x2="([\d.]+)"/.exec(html);
              expect(Boolean(arm), at).toBe(aid !== "cart");
              if (arm) expect(Number(arm[3]) - Number(arm[2]), at).toBeCloseTo(cm * 1.5, 0);
              expect(plain(html), at).not.toMatch(/\d ?%|\bsicher(er|es)? (heben|gehoben)|ungefährlich|Verletzung|undefined|NaN/);
            }
          }
        }
      }
    }
  }, 30_000);

  it("shows a calculation that adds up as printed, and the number of lifts", () => {
    for (const c of LEVER_CASES)
      for (const kg of KGS)
        for (const cm of CMS)
          for (const { id: aid } of AIDS) {
            const state = lever(c.id, { kg, cm, aid });
            const html = labWith("lever-bench", { lever: state });
            const rows = narrowRows(html);
            const sums = [...html.matchAll(/(\d+) N · (\d),(\d\d) m = (\d+) Nm/g)];
            expect(sums.length, JSON.stringify(state)).toBeGreaterThan(aid === "cart" ? 1 : 3);
            for (const [text, n, m, frac, nm] of sums) expect(Math.round((Number(n) * Number(m + frac)) / 100), text).toBe(Number(nm));
            expect(evaluateLever(state).lifts).toBe({ alone: 1, split: 2, two: 1, cart: 0 }[aid]);
            expect(JSON.stringify(rows)).toContain({ alone: '1', split: '2', two: '1', cart: 'keiner' }[aid]);
          }
  }, 30_000);

  it("bends only the round back, and draws the second person beside the first", () => {
    const backs = (html: string) =>
      [...html.matchAll(/d="M([\d.]+) ([\d.]+)Q([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)" stroke-width="13"/g)].map((m) => {
        const [x1, y1, cx, cy, x2, y2] = m.slice(1).map(Number) as [number, number, number, number, number, number];
        return Math.hypot(cx - (x1 + x2) / 2, cy - (y1 + y2) / 2);
      });
    for (const cm of CMS)
      for (const { id: height } of HEIGHTS)
        for (const aid of ["alone", "two"] as const) {
          const draw = (back: LeverState["back"]) => labWith("lever-bench", { lever: lever("alex", { cm, height, aid, back }) });
          const people = aid === "two" ? 2 : 1;
          expect(backs(draw("straight"))).toHaveLength(people);
          for (const bow of [...backs(draw("")), ...backs(draw("straight"))]) expect(bow).toBeLessThan(0.2);
          expect(backs(draw("round"))).toHaveLength(people);
          for (const bow of backs(draw("round"))) expect(bow).toBeGreaterThan(15);
          expect(draw("").match(/<g data-partner transform="translate\(-20 -8\)">/g)?.length ?? 0).toBe(people - 1);
        }
  });

  it("names the duty of the employer only where someone lifts at work", () => {
    for (const c of LEVER_CASES) expect(evaluateLever(lever(c.id, { aid: "cart" })).notes.join(" ").includes("§ 2 LasthandhabV"), c.id).toBe(c.id === "toni");
  });

  it("reaches each goal by distance, by sharing or by rolling, never by leaving things out", () => {
    const goals = (id: LeverState["caseId"], change: Partial<LeverState>) => doneGoals(evaluateLever(lever(id, change)).goals);
    expect(goals("alex", { cm: 30 })).toEqual(["lv-half"]);
    expect(goals("alex", { cm: 35 })).toEqual([]);
    expect(goals("alex", { kg: 10 })).toEqual([]);
    expect(goals("alex", { aid: "split" })).toEqual([]);
    expect(goals("kim", { cm: 30, aid: "split" })).toEqual(["lv-quarter"]);
    expect(goals("kim", { cm: 30, aid: "two" })).toEqual(["lv-quarter"]);
    expect(goals("kim", { cm: 30 })).toEqual([]);
    expect(goals("kim", { cm: 30, aid: "cart" })).toEqual([]);
    expect(goals("kim", { cm: 30, kg: 8 })).toEqual([]);
    expect(goals("toni", { aid: "cart" })).toEqual(["lv-avoid"]);
    expect(goals("toni", { aid: "cart", kg: 5 })).toEqual([]);
    for (const { id } of BACKS) for (const c of LEVER_CASES) expect(goals(c.id, { back: id })).toEqual([]);
  });
});

describe("Alle Hauptlabore: Live-Bereiche, Screenreader-Status und Textwerte", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has exactly one status element per lab, and it is the persistent slot itself", () => {
    expect([...ALL_LABS].sort()).toEqual(Object.keys(initialLabStates().reachedGoals).sort());
    for (const kind of ALL_LABS) {
      const html = labHtml(kind, initialLabStates());
      expect(html.match(/role="status"/g), kind).toHaveLength(1);
      expect(html, kind).toMatch(/<div data-(sm|sg|wg|wb|sp|lv|lp|sc)-live="status" role="status">/);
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
          // Radio buttons and sliders inside a slot keep their own state.
          const shown = (html: string) => (["choices", "reading", "view", "decision"].includes(name) ? withoutDayTexts(withoutControlState(html)) : html);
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

  it("writes the number of days next to the slider that moved", () => {
    const states = initialLabStates();
    const { all } = mountLab("week-budget", states);
    all('[data-wb="b2"]')[0]!.input("1");
    expect(all('[data-wb-live="b2"]')[0]!.innerHTML).toBe("1 Tag");
    all('[data-wb="b2"]')[0]!.input("4");
    expect(all('[data-wb-live="b2"]')[0]!.innerHTML).toBe("4 Tage");
    expect(all('[data-wb-live="b1"]')[0]!.writes).toBe(0);
  });

  it("keeps every control in line with the state, also after a new case or person", () => {
    for (const kind of ALL_LABS) {
      const states = initialLabStates();
      const { all } = mountLab(kind, states);
      const prefix = /data-(sm|sg|wg|wb|sp|lv|lp|sc)-live/.exec(labHtml(kind, states))![1]!;
      const shown = (list: FakeElement[]) =>
        list
          .filter((e) => `data-${prefix}` in e.attrs)
          .map((e) => [
            e.attrs[`data-${prefix}`],
            e.type === "radio" ? e.checked : e.tag === "select" ? "select" : e.value,
            e.getAttribute("aria-valuetext"),
            e.styles["--control-value"],
          ]);
      const sorted = (rows: unknown[][]) => rows.map((r) => JSON.stringify(r)).sort();
      for (const [selector, value] of INPUTS[kind]) {
        all(selector)[0]!.input(value);
        const fresh = parseElements(labHtml(kind, states));
        expect(sorted(shown(all(`[data-${prefix}]`))), `${kind} ${selector}`).toEqual(sorted(shown(fresh)));
      }
    }
    const states = initialLabStates();
    const { all } = mountLab("warning-guide", states);
    all('[data-wg="caseId"]')[0]!.input("heat");
    expect(all('[data-wg="caseId"]')[0]!.value).toBe("heat");
    expect(all('input[data-wg="followUp"]').map((e) => e.value)).toEqual(WARNING_GUIDE.cases.find((c) => c.id === "heat")!.followUps.map((f) => f.id));
    expect(all("input[data-wg]").some((e) => e.checked)).toBe(false);
  });

  it("keeps a reached goal reached when the learner tries something else", () => {
    const states = initialLabStates();
    const { all, slot } = mountLab("week-budget", states);
    all('[data-wb="b1"]')[0]!.input("5");
    expect([...states.reachedGoals["week-budget"]]).toEqual(["wb-endurance"]);
    all('[data-wb="b1"]')[0]!.input("1");
    expect(evaluateWeek(states.week).minutesDone).toBe(false);
    expect([...states.reachedGoals["week-budget"]]).toEqual(["wb-endurance"]);
    expect(slot("goals").innerHTML).toContain("1 / 3 erreicht");
  });

  it("repeats every value of the picture as text for narrow screens", () => {
    expect(narrowRows(labHtml("sleep-model", initialLabStates()))).toEqual({ "Schlafdruck um 23 Uhr": "noch offen", "Innere Uhr": "noch offen" });
    const guide = { caseId: "back-numb", first: "hospital-now", followUp: "exam", solved: ["back-numb"] };
    expect(narrowRows(labWith("warning-guide", { warningGuide: guide }))).toEqual({
      [WARNING_GUIDE.noteLabels[0]]: WARNING_GUIDE.options.find((o) => o.id === "hospital-now")!.short,
      [WARNING_GUIDE.noteLabels[1]]: "Sich in der Notaufnahme sofort untersuchen lassen",
      "Gelöste Fälle": "1 von 10",
    });
    expect(narrowRows(labWith("week-budget", { week: week("renate", 5, 0, 0, 0, 3) }))).toEqual({
      Ausdauer: "150 Minuten, empfohlen 150 bis 300",
      Kraft: "3 Tage, empfohlen mindestens 2",
      "Kraft mit Gleichgewicht": "3 Tage, empfohlen mindestens 3",
      "Toni zum Vergleich": "Schwere Arbeit ersetzt keine freie Bewegung und keine Erholung.",
    });
    expect(narrowRows(labWith("strength-planner", { strength: strength("sam", "2", 9, 4, "reps-first", "easier") }))).toMatchInlineSnapshot(`
      {
        "Sätze pro Woche": "4 Sätze, an zwei Tagen je 2",
        "Woche 1": "mittleres Band, 9 Wdh.",
        "Woche 2": "mittleres Band, 11 Wdh.",
        "Woche 3": "mittleres Band, 13 Wdh.",
        "Woche 4": "mittleres Band, 15 Wdh.",
        "Woche 5": "Umzug",
        "Woche 6": "leichtes Band, 12 Wdh., leichter",
        "Woche 7": "mittleres Band, 15 Wdh.",
        "Woche 8": "starkes Band, 8 Wdh.",
      }
    `);
    expect(narrowRows(labWith("lever-bench", { lever: { ...LEVER_INITIAL, cm: 30 } }))).toMatchInlineSnapshot(`
      {
        "Am Anfang": "196 N · 0,60 m = 118 Nm",
        "Hebevorgänge": "1",
        "Jetzt": "196 N · 0,30 m = 59 Nm",
      }
    `);
    expect(narrowRows(labWith("load-planner", { load: loadState("increase", "train", "pause", "easier") }))).toEqual({
      Di: "wie geplant, 6 km",
      Do: "Pause, 0 km",
      Sa: "kürzer, 11 km",
      So: "noch offen",
    });
    expect(narrowRows(labWith("screening-compass", { compass: compass("man66", ["offer", "lung"], ["view", "harm"]) }))).toMatchObject({
      Untersuchung: "Niedrigdosis-CT der Lunge",
      Nachteile: "1 940: auffällig, nach zweiter Untersuchung Entwarnung; 140: Gewebe entnommen, kein Krebs",
      Grundlage: COMPASS_PERSONS[3]!.harm.basis,
      "Lunge · stark geraucht": "50 bis 75, jährlich, CT · steht offen",
      "Mammographie · Frauen": "50 bis 75, alle zwei Jahre",
    });
    // The picture of the ages is too small to read on a phone, so its rows stand below it, without giving the answer.
    const ages = splitLab(labWith("screening-compass", { compass: compass("man66") })).slots.offers!;
    expect(ages.match(/<dt>/g)).toHaveLength(OFFERS.length);
    expect(ages).not.toContain("· steht offen");
    for (const kind of ALL_LABS) expect(labHtml(kind, initialLabStates())).not.toMatch(/undefined|NaN/);
  });

  it("escapes every scene text of the models", () => {
    for (const { def, kind, key } of GUIDES) {
      for (const c of def.cases) expect(labWith(kind, { [key]: { ...guideInitial(def), caseId: c.id } })).toContain(esc(c.text));
    }
    for (const p of STRENGTH_PERSONS) {
      const html = labWith("strength-planner", { strength: changeStrength(STRENGTH_INITIAL, "personId", p.id) });
      for (const text of [p.text, p.breakText]) expect(html).toContain(esc(text));
    }
    for (const c of LEVER_CASES) expect(labWith("lever-bench", { lever: changeLever(LEVER_INITIAL, "caseId", c.id) })).toContain(esc(c.text));
    for (const w of LOAD_WEEKS) {
      const html = labWith("load-planner", { load: changeLoad(LOAD_INITIAL, "weekId", w.id) });
      for (const text of [w.text, ...w.days.map((d) => d.text)]) expect(html).toContain(esc(text));
    }
    for (const p of COMPASS_PERSONS) expect(labWith("screening-compass", { compass: compass(p.id) })).toContain(esc(p.text));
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
    const update = liveSlotUpdater(panel as unknown as ParentNode, "sm", () => live);
    update();
    expect(writes).toEqual([]);
    live = { svg: "b", status: "ok" };
    update();
    expect(writes).toEqual(['[data-sm-live="svg"]=b']);
    live = { svg: "b", status: "warn" };
    update();
    expect(writes.slice(1)).toEqual(['[data-sm-live="status"]=warn']);
  });
});
