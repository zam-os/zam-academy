import { afterEach, describe, expect, it, vi } from "vitest";
import { findRef } from "../src/curriculum";
import { type AllLabStates, bindLab, initialLabStates, LAB_REFS, labHtml, liveSlotUpdater } from "../src/labs";
import type { LabKind } from "../src/model/types";
import { changeGuide, evaluateGuide, type GuideDef, guideInitial, isSolved } from "../src/models/guide";
import { SLEEP_GUIDE } from "../src/models/sleep-guide-lab";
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

/** Inputs for every kind of control in the four labs: selector, new value. */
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
      expect(html, kind).toMatch(/<div data-(sm|sg|wg|wb)-live="status" role="status">/);
      for (const id of LAB_REFS[kind]) expect(findRef(id), id).toBeDefined();
    }
  });

  it("changes only slot contents on every input in all four labs, never the panel", () => {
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
          const shown = (html: string) => (name === "choices" ? withoutDayTexts(withoutControlState(html)) : html);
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
      const prefix = /data-(sm|sg|wg|wb)-live/.exec(labHtml(kind, states))![1]!;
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
    for (const kind of ALL_LABS) expect(labHtml(kind, initialLabStates())).not.toMatch(/undefined|NaN/);
  });

  it("escapes every scene text of the models", () => {
    for (const { def, kind, key } of GUIDES) {
      for (const c of def.cases) expect(labWith(kind, { [key]: { ...guideInitial(def), caseId: c.id } })).toContain(esc(c.text));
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
