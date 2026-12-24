import { afterEach, describe, expect, it, vi } from "vitest";
import { findRef } from "../src/curriculum";
import { GRADE_RULES, LIMITS, type ModuleKey, R, type RuleVersion, WEIGHTED } from "../src/data/rechtsstand";
import { type AllLabStates, bindLab, initialLabStates, LAB_REFS, labHtml, liveSlotUpdater, wrap } from "../src/labs";
import type { LabKind } from "../src/model/types";
import {
  AFTERWARDS,
  CALL_INITIAL,
  CALLS,
  type CallState,
  changeCall,
  evaluateCall,
  firstPressure,
  pressureAt,
  RULES,
  SENTENCE_COUNT,
  TACTICS,
  timing,
} from "../src/models/call-lab";
import {
  AUTHORITIES,
  changeCompass,
  COMPASS_CASES,
  COMPASS_INITIAL,
  type CompassState,
  decide,
  evaluateCompass,
  relevantSwitches,
  SWITCHES,
  type SwitchValue,
} from "../src/models/compass-lab";
import {
  calculate,
  changeGrade,
  dateMatters,
  evaluateGrade,
  gainOf,
  GRADE_INITIAL,
  gradeOf,
  type GradeState,
  MODULES,
  PERSONS,
  type Points,
  rangeOf,
  REASONS,
  VERSIONS,
} from "../src/models/grade-lab";
import {
  changeHome,
  evaluateHome,
  FALLS,
  GRIP,
  HOME_INITIAL,
  type HomeKey,
  type HomeState,
  RISKS,
  RUG,
  SPOT_GOAL,
  SPOTS,
} from "../src/models/home-lab";
import {
  type BlockId,
  BLOCKS,
  changeLeave,
  evaluateLeave,
  FAMILIES,
  type FamilyFacts,
  fittingBlocks,
  judgeBlock,
  LEAVE_INITIAL,
  type LeaveState,
  pensionCheck,
  SLIDERS,
  sliderText,
} from "../src/models/leave-lab";
import {
  BASE_WEEK,
  CARE_HINT,
  CARE_TASKS,
  changeScale,
  evaluateScale,
  type HelperId,
  HELPERS,
  PARTS,
  refusal,
  SCALE_INITIAL,
  type ScaleKey,
  type ScaleState,
  sideHours,
  TARGET,
  WEEK_HOURS,
  weekOf,
} from "../src/models/scale-lab";
import { PATHS, ROOMS } from "../src/figures/plan";
import { changeTalk, evaluateTalk, spoken, STEP_IDS, TALK_INITIAL, TALKS, type TalkState, TRAITS } from "../src/models/talk-lab";
import { changeSign, evaluateSign, SENTENCES, SIGN_INITIAL, SIGN_SCENES, type SignState, TEMPI, WAYS } from "../src/models/sign-lab";
import { esc } from "../src/workshop";

const labWith = (kind: LabKind, change: Partial<AllLabStates>): string => labHtml(kind, { ...initialLabStates(), ...change });
const doneGoals = (goals: readonly { readonly id: string; readonly done: boolean }[]): string[] =>
  goals.filter((g) => g.done).map((g) => g.id);
const plain = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");

describe("Hauptlabor 1: Zeichen-Lotse", () => {
  const sign = (sceneId: string, tempo: SignState["tempo"], way: SignState["way"], rest: Partial<SignState> = {}): SignState => ({ ...SIGN_INITIAL, sceneId, tempo, way, ...rest });
  const solve = (state: SignState, id: string): SignState => {
    const scene = SIGN_SCENES.find((x) => x.id === id)!;
    const way = WAYS.find((w) => scene.ways[w.id].verdict === "right")!;
    return changeSign(changeSign(changeSign(state, "sceneId", id), "tempo", scene.tempo), "way", way.id);
  };

  it("starts open: nothing chosen, no verdict, no source that gives the answer away", () => {
    const ev = evaluateSign(SIGN_INITIAL);
    expect([ev.pill, ev.statusLevel, ev.notes, doneGoals(ev.goals)]).toEqual(["noch offen", "caution", [], []]);
    for (const s of SIGN_SCENES) {
      const html = labWith("sign-guide", { sign: sign(s.id, "unselected", "unselected") });
      expect(html, s.id).not.toMatch(/data-verdict|type="(?:radio|checkbox)"[^>]* checked/);
      expect(html, s.id).toContain("Die Belege erscheinen, sobald du entschieden hast.");
      expect(html).toContain("0 / 3 erreicht");
    }
  });

  it("has twelve cases with a place, a clue from the text and exactly one right way", () => {
    expect(SIGN_SCENES.map((s) => s.nr)).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
    for (const s of SIGN_SCENES) {
      expect(s.text.toLowerCase(), s.id).toContain(s.clue.toLowerCase());
      expect(["zu Hause", "in der Klinik"], s.id).toContain(s.place);
      expect(WAYS.filter((w) => s.ways[w.id].verdict === "right"), s.id).toHaveLength(1);
      expect(wrap(s.text, 92).length, s.id).toBeLessThanOrEqual(2);
      expect(new Set(WAYS.map((w) => s.ways[w.id].text)).size, s.id).toBe(4);
    }
    // Every way is the right one at least twice, so no way can be ruled out by counting.
    for (const w of WAYS) expect(SIGN_SCENES.filter((s) => s.ways[w.id].verdict === "right").length, w.id).toBeGreaterThanOrEqual(2);
  });

  it("answers a sudden change of the mind at home with the emergency call, in the clinic with the staff", () => {
    const rightWay = (id: string) => WAYS.find((w) => SIGN_SCENES.find((s) => s.id === id)!.ways[w.id].verdict === "right")!.id;
    expect(SIGN_SCENES.filter((s) => s.ways.sofort.verdict === "right").map((s) => s.id)).toEqual(["gerda-kueche", "ayse-arm", "hilde-still", "gerda-klinik"]);
    for (const s of SIGN_SCENES.filter((x) => x.ways.sofort.verdict === "right")) {
      // In an emergency every other way is dangerous, not merely unsuitable.
      for (const w of ["heute", "termin", "notieren"] as const) expect(s.ways[w].verdict, `${s.id} ${w}`).toBe("hazard");
    }
    expect(SIGN_SCENES.find((s) => s.id === "gerda-klinik")!.ways.sofort.text).toMatch(/Personal/);
    expect(["mehmet-sturz", "walter-ohr", "ayse-fliesen"].map(rightWay)).toEqual(["heute", "heute", "heute"]);
    // Calling the emergency number too early is never called dangerous.
    for (const s of SIGN_SCENES) expect(s.ways.sofort.verdict, s.id).not.toBe("hazard");
  });

  it("makes no diagnosis in any feedback", () => {
    const texts = SIGN_SCENES.flatMap((s) => WAYS.map((w) => s.ways[w.id].text)).join("\n");
    expect(texts).not.toMatch(/\b(Gerda|Walter|Hilde|Mehmet|Ayşe) (?:hat|leidet an|bekommt) (?:ein|eine|einen)\b/);
    expect(texts).toMatch(/kann ein Delir oder ein Schlaganfall sein/);
  });

  it("judges all 144 answers the same way in rule, text and picture", () => {
    let count = 0;
    for (const s of SIGN_SCENES) {
      for (const t of TEMPI) {
        for (const w of WAYS) {
          count++;
          const state = changeSign(changeSign(changeSign(SIGN_INITIAL, "sceneId", s.id), "tempo", t.id), "way", w.id);
          const ev = evaluateSign(state);
          const right = t.id === s.tempo && s.ways[w.id].verdict === "right";
          expect(ev.solvedNow, `${s.id} ${t.id} ${w.id}`).toBe(right);
          expect(state.solved).toEqual(right ? [s.id] : []);
          expect(ev.statusLevel).toBe(right ? "ok" : s.ways[w.id].verdict === "hazard" ? "hazard" : "caution");
          expect(ev.notes).toHaveLength(2);
          expect(ev.notes[1]).toContain(s.ways[w.id].text);
          const html = labWith("sign-guide", { sign: state });
          expect(html).toContain(`data-zone="${t.id}" data-verdict="${t.id === s.tempo ? "right" : "caution"}"`);
          expect(html).toContain(`data-way="${w.id}" data-verdict="${s.ways[w.id].verdict}"`);
          expect(html).toContain("Belege zu diesem Fall:");
        }
      }
    }
    expect(count).toBe(144);
  });

  it("accepts exactly the two pure observations and says what is wrong with the others", () => {
    expect(SENTENCES.filter((s) => s.observation).map((s) => s.id)).toEqual(["s2", "s5"]);
    let solved = 0;
    for (let mask = 0; mask < 64; mask++) {
      const ids = SENTENCES.filter((_, i) => mask & (1 << i)).map((s) => s.id);
      const state = ids.reduce((s, id) => changeSign(s, `satz-${id}`, "ja"), SIGN_INITIAL);
      expect(state.picked).toEqual(ids);
      const ev = evaluateSign(state);
      const right = ids.join() === "s2,s5";
      if (right) solved++;
      expect(ev.sheet.done, ids.join()).toBe(right);
      expect(doneGoals(ev.goals)).toEqual(right ? ["bogen"] : []);
      expect([ev.notes, ev.side?.level], ids.join()).toEqual([[], !ids.length ? undefined : right ? "ok" : "caution"]);
    }
    expect(solved).toBe(1);
    // A solved case does not colour a wrong sheet green.
    const html = labWith("sign-guide", { sign: { ...SIGN_INITIAL, sceneId: "ayse-arm", tempo: "schnell", way: "sofort", picked: ["s1", "s3"] } });
    expect(html).toMatch(/<div class="lab-ok"><strong>Fall \d+ ist gelöst\.<\/strong>/);
    expect(html).toMatch(/<div class="lab-caution" data-side>Bogen: Satz 1: /);
    // Ticking and unticking leaves nothing behind; a new case keeps the ticks.
    const once = changeSign(SIGN_INITIAL, "satz-s2", "ja");
    expect(changeSign(once, "satz-s2", "nein").picked).toEqual([]);
    expect(changeSign(once, "sceneId", "ayse-arm").picked).toEqual(["s2"]);
  });

  it("reaches each goal, and starts a new case empty", () => {
    let state = SIGN_INITIAL;
    for (const id of ["gerda-kueche", "ayse-arm", "gerda-klinik"]) state = solve(state, id);
    expect(doneGoals(evaluateSign(state).goals)).toEqual([]);
    state = solve(state, "hilde-still");
    expect(doneGoals(evaluateSign(state).goals)).toEqual(["notfaelle"]);
    for (const id of ["mehmet-sturz", "walter-woerter"]) state = solve(state, id);
    expect(doneGoals(evaluateSign(state).goals)).toEqual(["notfaelle"]);
    state = solve(state, "gerda-brille");
    expect(doneGoals(evaluateSign(state).goals)).toEqual(["notfaelle", "still"]);
    const next = changeSign(state, "sceneId", "walter-ohr");
    expect([next.tempo, next.way, next.solved.length]).toEqual(["unselected", "unselected", 7]);
    for (const s of SIGN_SCENES) state = solve(state, s.id);
    expect(state.solved).toHaveLength(12);
  });
});

describe("Hauptlabor 2: Vorsorge-Kompass", () => {
  const VALUES: readonly SwitchValue[] = ["ja", "nein", "unselected"];
  const compass = (caseId: string, change: Partial<CompassState> = {}): CompassState => ({ ...COMPASS_INITIAL, caseId, ...change });
  const solve = (state: CompassState, id: string): CompassState => {
    const c = COMPASS_CASES.find((x) => x.id === id)!;
    let next = changeCompass(state, "caseId", id);
    for (const s of relevantSwitches(c.facts)) next = changeCompass(next, s, c.facts[s]);
    return changeCompass(next, "followUp", c.followUps.find((f) => f.verdict === "right")!.id);
  };

  it("starts open: the needle points nowhere and no source gives the answer away", () => {
    const ev = evaluateCompass(COMPASS_INITIAL);
    expect([ev.authority, ev.pill, ev.notes, doneGoals(ev.goals)]).toEqual([null, "noch offen", [], []]);
    const html = labHtml("care-compass", initialLabStates());
    expect(html).toContain("Außerdem: noch offen. noch offen. Gelöst: 0 von 8");
    expect(html).toContain('data-needle="open"');
    expect(html).not.toMatch(/data-on="true"|type="radio"[^>]* checked/);
    expect(html).toContain("Die Belege erscheinen, sobald du entschieden hast.");
  });

  it("follows the order of the law for all 81 settings of the switches", () => {
    for (const capable of VALUES) {
      for (const urgent of VALUES) {
        for (const proxy of VALUES) {
          for (const spouse of VALUES) {
            const at = [capable, urgent, proxy, spouse].join();
            const who = decide({ capable, urgent, proxy, spouse });
            if (capable === "ja") expect(who, at).toBe("self");
            else if (capable === "unselected") expect(who, at).toBeNull();
            // An urgent treatment waits for no paper and no court.
            else if (urgent === "ja") expect(who, at).toBe("team");
            else if (urgent === "unselected") expect(who, at).toBeNull();
            else if (proxy === "ja") expect(who, at).toBe("proxy");
            else if (proxy === "unselected") expect(who, at).toBeNull();
            else expect(who, at).toBe(spouse === "ja" ? "spouse" : spouse === "nein" ? "court" : null);
          }
        }
      }
    }
  });

  it("never lets children decide without a power of attorney, and spouses only on health", () => {
    // No authority is called „Kinder“: they act with a Vollmacht or after a court has chosen them.
    expect(AUTHORITIES.map((a) => a.id)).toEqual(["self", "team", "proxy", "spouse", "court"]);
    expect(AUTHORITIES.map((a) => a.label).join()).not.toMatch(/Kind/);
    const target = (id: string) => decide(COMPASS_CASES.find((c) => c.id === id)!.facts);
    expect(Object.fromEntries(COMPASS_CASES.map((c) => [c.id, target(c.id)]))).toEqual({
      "walter-sofort": "team",
      "walter-reha": "court",
      "gerda-streit": "proxy",
      "ayse-ehe": "spouse",
      "mehmet-konto": "court",
      "walter-eingriff": "proxy",
      "hilde-heim": "court",
      "gerda-wille": "self",
    });
    for (const c of COMPASS_CASES.filter((x) => x.facts.spouse === "ja")) expect(c.text, c.id).toMatch(/Ayşe|Mehmet/);
    expect(COMPASS_CASES.find((c) => c.id === "mehmet-konto")!.why.spouse).toMatch(/um Geld/);
  });

  it("gives every case a reason for each switch that matters and exactly one right follow-up", () => {
    expect(COMPASS_CASES.map((c) => c.nr)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    for (const c of COMPASS_CASES) {
      for (const id of relevantSwitches(c.facts)) expect(c.why[id]?.length ?? 0, `${c.id} ${id}`).toBeGreaterThan(15);
      expect(c.followUps, c.id).toHaveLength(3);
      expect(c.followUps.filter((f) => f.verdict === "right"), c.id).toHaveLength(1);
    }
    // The right follow-up is not always in the same place.
    expect(new Set(COMPASS_CASES.map((c) => c.followUps.findIndex((f) => f.verdict === "right"))).size).toBe(3);
  });

  it("names exactly the switches that contradict the text", () => {
    for (const c of COMPASS_CASES) {
      const relevant = relevantSwitches(c.facts);
      for (const s of SWITCHES) {
        const flipped = c.facts[s.id] === "ja" ? "nein" : "ja";
        const state = compass(c.id, { ...c.facts, [s.id]: flipped });
        const ev = evaluateCompass(state);
        expect(ev.wrongIds, `${c.id} ${s.id}`).toEqual(relevant.includes(s.id) ? [s.id] : []);
        if (!relevant.includes(s.id)) continue;
        expect(ev.needleRight).toBe(false);
        expect(ev.summary).toBe(`Weiche ${SWITCHES.indexOf(s) + 1} passt nicht zum Text.`);
        expect(ev.notes[0]).toContain(c.why[s.id]!);
      }
    }
  });

  it("never judges a switch it shows as no longer needed, in all 648 settings", () => {
    let count = 0;
    for (const c of COMPASS_CASES) {
      for (const capable of VALUES) for (const urgent of VALUES) for (const proxy of VALUES) for (const spouse of VALUES) {
        count++;
        const state = compass(c.id, { capable, urgent, proxy, spouse });
        const ev = evaluateCompass(state);
        const at = [c.id, capable, urgent, proxy, spouse].join();
        const settled = SWITCHES.findIndex((s) => state[s.id] === "ja");
        const below = settled < 0 ? [] : SWITCHES.slice(settled + 1).map((s) => s.id);
        expect(ev.wrongIds.length, at).toBeLessThanOrEqual(1);
        expect([...ev.wrongIds, ...ev.rightIds].filter((id) => below.includes(id)), at).toEqual([]);
        for (const id of below) expect(ev.notes.join(), at).not.toContain(`Weiche ${SWITCHES.findIndex((s) => s.id === id) + 1}:`);
        // The needle is green exactly when it points to the right box for the right reason.
        const tone = !ev.authority ? "--muted" : ev.needleRight ? "--success" : ev.wrongIds.length ? "--warn" : "--accent";
        expect(labWith("care-compass", { compass: state }), at).toContain(`-7L-22 0L0 7Z" fill="var(${tone})"`);
        expect(ev.needleRight, at).toBe(ev.authority === decide(c.facts) && !ev.wrongIds.length);
      }
    }
    expect(count).toBe(648);
  });

  it("marks a switch as right only where it matters and matches the text", () => {
    for (const c of COMPASS_CASES) {
      const relevant = relevantSwitches(c.facts);
      const html = labWith("care-compass", { compass: compass(c.id, { ...c.facts }) });
      for (const s of SWITCHES) expect(html, `${c.id} ${s.id}`).toMatch(new RegExp(`data-switch="${s.id}"[^>]* data-wrong="false" data-right="${relevant.includes(s.id)}"`));
      expect(html.match(/ · passt zum Text/g), c.id).toHaveLength(relevant.length);
    }
    // Gerda is clear in the head: whoever says no there gets no praise for the switches below.
    const html = labWith("care-compass", { compass: compass("gerda-wille", { capable: "nein", urgent: "nein" }) });
    expect(html).toMatch(/data-switch="capable"[^>]* data-wrong="true" data-right="false"/);
    expect(html).toMatch(/data-switch="urgent"[^>]* data-wrong="false" data-right="false"/);
  });

  it("turns the needle to the box it names and dims the switches that no longer matter", () => {
    for (const c of COMPASS_CASES) {
      const html = labWith("care-compass", { compass: compass(c.id, { ...c.facts }) });
      const who = decide(c.facts)!;
      expect(html, c.id).toContain(`data-needle="${who}"`);
      expect(html, c.id).toContain(`data-authority="${who}" data-on="true"`);
      expect(html.match(/data-on="true"/g), c.id).toHaveLength(1);
      expect(html.match(/data-value="skipped"/g)?.length ?? 0, c.id).toBe(4 - relevantSwitches(c.facts).length);
    }
  });

  it("reaches each goal, and starts a new case with open switches", () => {
    let state = COMPASS_INITIAL;
    const after = (...ids: string[]): string[] => {
      for (const id of ids) state = solve(state, id);
      return doneGoals(evaluateCompass(state).goals);
    };
    expect(after("walter-sofort", "walter-reha", "gerda-streit")).toEqual([]);
    expect(after("gerda-wille")).toEqual(["kinder"]);
    expect(after("ayse-ehe")).toEqual(["kinder"]);
    expect(after("mehmet-konto")).toEqual(["kinder", "notvertretung"]);
    expect(after("walter-eingriff", "hilde-heim")).toEqual(["kinder", "notvertretung", "gericht"]);
    const next = changeCompass(state, "caseId", "walter-reha");
    expect([next.capable, next.urgent, next.proxy, next.spouse, next.followUp, next.solved.length]).toEqual(["unselected", "unselected", "unselected", "unselected", "unselected", 8]);
  });
});

describe("Hauptlabor 3: Anruf-Prüfstand", () => {
  const call = (callId: string, heard: number, after: string, rest: Partial<CallState> = {}): CallState => ({ ...CALL_INITIAL, callId, heard, after, ...rest });
  const solve = (state: CallState, id: string): CallState => {
    const c = CALLS.find((x) => x.id === id)!;
    return changeCall(changeCall(changeCall(state, "callId", id), "heard", String(firstPressure(c) ?? 2)), "after", c.fraud ? "melden" : "klaeren");
  };

  it("starts ringing: no sentence, no curve and no hint whether the call is genuine", () => {
    const ev = evaluateCall(CALL_INITIAL);
    expect([ev.pill, ev.revealed, ev.tactics, ev.notes, doneGoals(ev.goals)]).toEqual(["es klingelt", false, [], [], []]);
    for (const c of CALLS) {
      for (let heard = 0; heard <= SENTENCE_COUNT; heard++) {
        const html = labWith("call-bench", { call: call(c.id, heard, "unselected") });
        expect(html, c.id).not.toMatch(/data-pressure=|data-on="true"/);
        expect(html, c.id).toContain("noch verdeckt");
        expect(html, c.id).toContain("Die Belege erscheinen, sobald du entschieden hast.");
        expect(html).not.toContain(esc(c.sign));
        // Only the sentences heard so far are readable.
        c.sentences.forEach((s, i) => expect(html.includes(esc(s.text)), `${c.id} ${heard} ${i}`).toBe(i < heard));
      }
    }
  });

  it("has four frauds with all four means of pressure or a grab for data, and two genuine calls without any", () => {
    expect(CALLS.filter((c) => !c.fraud).map((c) => c.id)).toEqual(["praxis", "karte"]);
    // The sentence that completes the sign of a genuine call.
    expect(CALLS.filter((c) => c.signFrom).map((c) => [c.id, c.sentences[c.signFrom! - 1]!.text])).toEqual([
      ["praxis", "Sie können auch in Ruhe überlegen und uns zurückrufen."],
      ["karte", "Oder rufen Sie die Nummer auf Ihrem Kontoauszug an."],
    ]);
    for (const c of CALLS) {
      expect(c.sentences, c.id).toHaveLength(SENTENCE_COUNT);
      const all = pressureAt(c, SENTENCE_COUNT);
      if (c.fraud) {
        expect(all.length, c.id).toBeGreaterThanOrEqual(3);
        expect(all, c.id).toEqual(expect.arrayContaining(["eile", "geld"]));
        // The first sentence never gives it away.
        expect(firstPressure(c)!, c.id).toBeGreaterThan(1);
      } else expect([all, firstPressure(c)], c.id).toEqual([[], null]);
      for (const s of c.sentences) expect(s.text.length, s.text).toBeLessThanOrEqual(80);
      // The curve never falls: what was said stays said.
      for (let i = 1; i <= SENTENCE_COUNT; i++) expect(pressureAt(c, i).length).toBeGreaterThanOrEqual(pressureAt(c, i - 1).length);
    }
  });

  it("judges all 108 combinations, and hanging up is right at any point of a genuine call", () => {
    let count = 0;
    for (const c of CALLS) {
      const first = firstPressure(c);
      for (let heard = 0; heard <= SENTENCE_COUNT; heard++) {
        for (const a of AFTERWARDS) {
          count++;
          const at = `${c.id} ${heard} ${a.id}`;
          const state = changeCall(changeCall(changeCall(CALL_INITIAL, "callId", c.id), "heard", String(heard)), "after", a.id);
          const ev = evaluateCall(state);
          const inTime = heard > 0 && (first === null || (heard >= first && heard <= first + 1));
          expect(ev.solvedNow, at).toBe(inTime && a.id === (c.fraud ? "melden" : "klaeren"));
          expect(timing(c, heard) === "right", at).toBe(inTime);
          // The number in the display is never accepted.
          if (a.id === "rueckruf") expect([ev.solvedNow, ev.statusLevel], at).toEqual([false, "hazard"]);
          // Red is kept for that number: hanging up late is late, not dangerous.
          else expect(ev.statusLevel, at).not.toBe("hazard");
          if (timing(c, heard) === "late" && a.id !== "rueckruf") expect(ev.pill, at).toBe("spät");
          // Nothing the learner has not heard is told as if they had.
          if (!c.fraud && heard > 0 && a.id !== "rueckruf") expect(ev.notes.join("\n").includes("Später im Gespräch hättest du gemerkt"), at).toBe(heard < c.signFrom!);
          if (!c.fraud && heard > 0) expect(plain(labWith("call-bench", { call: state })), at).not.toMatch(/Spät aufgelegt|gefährlich(?! )/);
          if (heard && a.id !== "rueckruf" && timing(c, heard) === "early") expect(ev.summary, at).toMatch(/^Auflegen ist immer erlaubt/);
        }
      }
    }
    expect(count).toBe(108);
  });

  it("draws one bar per sentence to scale, dashed for the pressure the learner avoided", () => {
    for (const c of CALLS) {
      for (let heard = 1; heard <= SENTENCE_COUNT; heard++) {
        const html = labWith("call-bench", { call: call(c.id, heard, "melden") });
        const bars = [...html.matchAll(/data-sentence="(\d)" data-state="(heard|avoided)" data-pressure="(\d)"><rect [^>]*?height="([\d.]+)"/g)];
        expect(bars, `${c.id} ${heard}`).toHaveLength(SENTENCE_COUNT);
        for (const [, nr, state, n, height] of bars) {
          expect(state).toBe(Number(nr) <= heard ? "heard" : "avoided");
          expect(Number(n)).toBe(pressureAt(c, Number(nr)).length);
          expect(Number(height)).toBe(Number(n) ? Number(n) * 36 : 4);
        }
        expect(html).toContain(`data-stop="${heard}"`);
        expect(html.match(/data-lamp="\w+" data-on="true"/g)?.length ?? 0).toBe(pressureAt(c, heard).length);
      }
    }
    expect(TACTICS).toHaveLength(4);
  });

  it("accepts one complete rule and says in picture and text what the others lack", () => {
    expect(RULES.filter((r) => r.verdict === "right").map((r) => r.id)).toEqual(["voll"]);
    expect(RULES.find((r) => r.id === "voll")!.label).toBe(`Auflegen, bekannte Nummer selbst wählen, nichts übergeben, bei Verdacht ${R.polizei}.`);
    for (const r of RULES) {
      const state = changeCall(CALL_INITIAL, "rule", r.id);
      expect(doneGoals(evaluateCall(state).goals)).toEqual(r.verdict === "right" ? ["regel"] : []);
      const html = labWith("call-bench", { call: state });
      expect(html).toContain(esc(r.verdict === "right" ? "✓ vollständig" : r.gap));
      expect(html).toContain(esc(r.text));
      // The verdict on the rule keeps its own colour, also next to a solved call.
      const next = labWith("call-bench", { call: { ...solve(CALL_INITIAL, "unfall"), rule: r.id } });
      expect(next).toContain('<div class="lab-ok"><strong>Anruf 1 ist gelöst.</strong>');
      expect(next).toContain(`<div class="${{ right: "lab-ok", caution: "lab-caution", hazard: "lab-issues" }[r.verdict]}" data-side>Rückrufregel: ${esc(r.text)}</div>`);
    }
    expect(labWith("call-bench", { call: call("unfall", 3, "melden") })).toContain("<strong>Eile · Geld, Schmuck, Daten</strong>");
    expect(new Set(RULES.map((r) => r.gap)).size).toBe(4);
  });

  it("reaches each goal, and starts a new call from the beginning", () => {
    let state = CALL_INITIAL;
    for (const id of ["unfall", "enkel", "tan"]) state = solve(state, id);
    expect(doneGoals(evaluateCall(state).goals)).toEqual([]);
    state = solve(state, "einbruch");
    expect(doneGoals(evaluateCall(state).goals)).toEqual(["betrug"]);
    state = solve(solve(state, "praxis"), "karte");
    expect(doneGoals(evaluateCall(state).goals)).toEqual(["betrug", "echt"]);
    const next = changeCall(state, "callId", "unfall");
    expect([next.heard, next.after, next.solved.length]).toEqual([0, "unselected", 6]);
    // A genuine call reported as fraud does not count.
    expect(changeCall(changeCall(changeCall(CALL_INITIAL, "callId", "praxis"), "heard", "3"), "after", "melden").solved).toEqual([]);
  });
});

describe("Hauptlabor 4: Gesprächswerkstatt", () => {
  const solve = (state: TalkState, id: string): TalkState => {
    const talk = TALKS.find((t) => t.id === id)!;
    return talk.steps.reduce((s, step, i) => changeTalk(s, STEP_IDS[i]!, step.sentences.find((x) => x.verdict === "right")!.id), changeTalk(state, "talkId", id));
  };

  it("starts open: no sentence chosen, no lamp on, no source that gives the answer away", () => {
    for (const t of TALKS) {
      const state = changeTalk(TALK_INITIAL, "talkId", t.id);
      const ev = evaluateTalk(state);
      expect([ev.pill, ev.statusLevel, ev.notes, doneGoals(ev.goals)]).toEqual(["noch offen", "caution", [], []]);
      const html = labWith("talk-lab", { talk: state });
      expect(html, t.id).not.toMatch(/data-verdict|data-on="true"|type="radio"[^>]* checked/);
      expect(html).toContain("Die Belege erscheinen, sobald du entschieden hast.");
      expect(html).toContain("0 / 3 erreicht");
    }
  });

  it("has four talks with three steps, each with one fitting sentence and at least one that puts pressure on", () => {
    expect(TALKS.map((t) => [t.nr, t.id])).toEqual([[1, "haushalt"], [2, "vollmacht"], [3, "auto"], [4, "umzug"]]);
    expect(TALKS.filter((t) => t.danger).map((t) => t.id)).toEqual(["auto"]);
    const places = new Set<string>();
    for (const t of TALKS) {
      expect(t.steps.map((s) => s.walter === "")).toEqual([true, false, false]);
      for (const [i, step] of t.steps.entries()) {
        const at = `${t.id} ${i + 1}`;
        expect(step.sentences.map((s) => s.id)).toEqual(["a", "b", "c"]);
        const right = step.sentences.filter((s) => s.verdict === "right");
        expect(right, at).toHaveLength(1);
        places.add(right[0]!.id);
        expect(step.sentences.some((s) => s.traits.includes("pressure")), at).toBe(true);
        for (const s of step.sentences) {
          // Pressure never fits, and the fitting sentence always asks something.
          if (s.traits.includes("pressure")) expect(s.verdict, `${at} ${s.id}`).toBe("hazard");
          if (s.verdict === "right") expect(s.traits, at).toContain("question");
          expect(s.traits.includes("question"), `${at} ${s.id}: ${s.text}`).toBe(s.text.endsWith("?") && !s.traits.includes("pressure"));
          expect(s.feedback.length).toBeGreaterThan(35);
          expect(wrap(spoken(s), 60).length, `${at} ${s.id}`).toBeLessThanOrEqual(3);
        }
      }
      // The first sentence names a reason; a no gets time, except where others are in danger.
      const right = t.steps.map((s) => s.sentences.find((x) => x.verdict === "right")!);
      expect(right[0]!.traits).toEqual(["reason", "question"]);
      expect(right[2]!.traits.includes("time"), t.id).toBe(!t.danger);
    }
    expect(places.size).toBe(3);
    const later = TALKS[2]!.steps[2]!.sentences.find((s) => s.traits.includes("time"))!;
    expect(later.verdict).toBe("hazard");
  });

  it("never claims that a sentence persuades Walter", () => {
    const html = TALKS.map((t) => plain(labWith("talk-lab", { talk: solve(TALK_INITIAL, t.id) }))).join(" ");
    expect(html).toContain("einen Satz, der sicher überzeugt, gibt es nicht");
    expect(html).not.toMatch(/überzeugst|hat Walter überzeugt|Walter stimmt zu|wirkt immer/);
    for (const t of TALKS) {
      const { summary } = evaluateTalk(solve(TALK_INITIAL, t.id));
      expect(summary).toMatch(t.danger ? /nicht das letzte Wort, weil andere in Gefahr sind/ : /Walter hat trotzdem Nein gesagt\. Das darf Walter\./);
      expect(t.steps[2]!.walter).toMatch(/nein|nichts|nicht/i);
    }
  });

  it("shows the lamps of every chosen sentence and its own feedback", () => {
    for (const t of TALKS) {
      for (const [i, step] of t.steps.entries()) {
        for (const s of step.sentences) {
          const state = changeTalk(changeTalk(TALK_INITIAL, "talkId", t.id), STEP_IDS[i]!, s.id);
          const html = labWith("talk-lab", { talk: state });
          const on = [...html.matchAll(/data-trait="(\w+)" data-on="true"/g)].map((m) => m[1]);
          expect(on, `${t.id} ${i} ${s.id}`).toEqual(TRAITS.map((x) => x.id).filter((x) => s.traits.includes(x)));
          expect(html).toContain(`data-step="${i + 1}" data-verdict="${s.verdict}"`);
          expect(html).toContain(esc(`Satz ${i + 1}: ${s.feedback}`));
          expect(html).toContain(esc(t.steps[i]!.walter));
        }
      }
    }
  });

  it("counts the sentences that fall short without calling every one of them evasive", () => {
    const talk = (s1: string, s2 = "unselected", s3 = "unselected"): TalkState => ({ ...TALK_INITIAL, s1, s2, s3 });
    expect(evaluateTalk(talk("c")).summary).toBe("Kein Druck, aber ein Satz passt noch nicht.");
    expect(evaluateTalk(talk("c", "b", "b")).summary).toBe("Kein Druck, aber zwei Sätze passen noch nicht.");
    const html = labWith("talk-lab", { talk: talk("a", "b", "b") });
    expect(html).toContain("Satz 3: nichts davon");
    expect(html).not.toContain("weicht aus");
  });

  it("reaches each goal: no pressure, a no left standing, and the talk about danger for others", () => {
    // Without pressure is reachable also with a sentence that dodges; then the talk is not finished well.
    let state = changeTalk(changeTalk(changeTalk(TALK_INITIAL, "s1", "c"), "s2", "b"), "s3", "b");
    expect(doneGoals(evaluateTalk(state).goals)).toEqual(["ohne-druck"]);
    expect([evaluateTalk(state).pill, state.solved]).toEqual(["noch nicht rund", []]);
    state = changeTalk(state, "s3", "a");
    expect(doneGoals(evaluateTalk(state).goals)).toEqual([]);
    expect(evaluateTalk(state).summary).toBe("Ein Satz macht Druck.");
    // The second goal needs all three talks in which the no stands, not only some of them.
    for (const id of ["haushalt", "vollmacht"]) {
      state = solve(state, id);
      expect(doneGoals(evaluateTalk(state).goals), id).toEqual(["ohne-druck"]);
    }
    state = solve(state, "umzug");
    expect(doneGoals(evaluateTalk(state).goals)).toEqual(["ohne-druck", "nein"]);
    state = solve(state, "auto");
    expect(doneGoals(evaluateTalk(state).goals)).toEqual(["ohne-druck", "nein", "gefahr"]);
    const next = changeTalk(state, "talkId", "umzug");
    expect([next.s1, next.s2, next.s3, next.solved.length]).toEqual(["unselected", "unselected", "unselected", 4]);
    // Waiting four weeks is no pressure, but it does not solve the talk about driving.
    const wait = changeTalk(solve(TALK_INITIAL, "auto"), "s3", "a");
    expect([evaluateTalk(wait).statusLevel, evaluateTalk(wait).summary]).toEqual(["hazard", "Kein Druck, aber dieser Schluss passt hier nicht."]);
  });
});

describe("Hauptlabor 5: Pflegegrad-Rechner", () => {
  const points = (mobility: number, mind: number, behaviour: number, selfCare: number, illness: number, daily: number): Points => ({ mobility, mind, behaviour, selfCare, illness, daily });

  it("follows Anlage 2 in both versions at every border of every module", () => {
    // Highest single points of the ranges 0 to 4: law in force, then Drucksache 727/26.
    const old: Record<ModuleKey, number[]> = { mobility: [1, 3, 5, 9, 15], mind: [1, 5, 10, 16, 33], behaviour: [0, 2, 4, 6, 65], selfCare: [2, 7, 18, 36, 54], illness: [0, 1, 3, 5, 15], daily: [0, 3, 6, 11, 18] };
    const next: Record<ModuleKey, number[]> = { ...old, mobility: [1, 3, 6, 9, 15], selfCare: [3, 9, 24, 39, 54], daily: [1, 3, 6, 11, 18] };
    for (const [version, table] of [["old", old], ["new", next]] as const) {
      for (const m of MODULES) {
        expect(GRADE_RULES[version].ranges[m.id]).toEqual(table[m.id]);
        expect(table[m.id].at(-1)).toBe(m.max);
        table[m.id].forEach((highest, range) => {
          expect(rangeOf(version, m.id, highest), `${version} ${m.id} ${highest}`).toBe(range);
          if (range < 4) expect(rangeOf(version, m.id, highest + 1)).toBe(range + 1);
        });
      }
    }
    expect(GRADE_RULES.old.grades).toEqual([12.5, 27, 47.5, 70, 90]);
    expect(GRADE_RULES.new.grades).toEqual([15, 30, 50, 70, 90]);
    for (const version of ["old", "new"] as const) {
      GRADE_RULES[version].grades.forEach((lowest, i) => {
        expect(gradeOf(version, lowest)).toBe(i + 1);
        expect(gradeOf(version, lowest - 0.01)).toBe(i);
      });
    }
    expect(MODULES.map((m) => WEIGHTED[m.id][4])).toEqual([10, 15, 15, 40, 20, 15]);
  });

  it("adds up the examples checked by hand and counts only the higher of mind and behaviour", () => {
    const run = (version: RuleVersion, p: Points) => [calculate(version, p).total, calculate(version, p).grade];
    expect(run("old", points(3, 3, 0, 8, 1, 1))).toEqual([35, 2]);
    expect(run("new", points(3, 3, 0, 8, 1, 1))).toEqual([21.25, 1]);
    expect(run("old", points(5, 6, 0, 19, 2, 4))).toEqual([60, 3]);
    expect(run("new", points(5, 6, 0, 19, 2, 4))).toEqual([50, 3]);
    expect(run("old", points(0, 0, 0, 0, 0, 0))).toEqual([0, 0]);
    expect(run("new", points(15, 33, 65, 54, 15, 18))).toEqual([100, 5]);
    for (const [mind, behaviour, counted] of [[6, 1, "mind"], [2, 3, "behaviour"], [3, 1, "mind"]] as const) {
      const rows = calculate("old", points(0, mind, behaviour, 0, 0, 0)).rows;
      expect(rows.filter((r) => r.counts && r.weighted).map((r) => r.id)).toEqual([counted]);
      expect(rows.filter((r) => !r.counts)).toHaveLength(1);
    }
  });

  it("has three people, and the key date changes the grade of exactly one", () => {
    expect(PERSONS.map((p) => [p.id, calculate("old", p.points).total, calculate("old", p.points).grade, calculate("new", p.points).total, calculate("new", p.points).grade])).toEqual([
      ["mehmet", 60, 3, 50, 3],
      ["hilde", 35, 2, 21.25, 1],
      ["walter", 41.25, 2, 41.25, 2],
    ]);
    expect(PERSONS.filter((p) => dateMatters(p.points)).map((p) => p.id)).toEqual(["hilde"]);
    // One more range of Selbstversorgung always adds the most.
    for (const p of PERSONS) {
      for (const version of ["old", "new"] as const) {
        const gains = MODULES.map((m) => [m.id, gainOf(version, p.points, m.id)] as const).sort((a, b) => b[1] - a[1]);
        expect(gains[0]).toEqual(["selfCare", 10]);
        expect(gains[1]![1]).toBeLessThan(10);
      }
    }
    expect(gainOf("old", PERSONS[0]!.points, "behaviour")).toBe(0);
  });

  it("starts with an empty calculation, no threshold and no verdict", () => {
    for (const p of PERSONS) {
      const state = changeGrade(GRADE_INITIAL, "personId", p.id);
      const ev = evaluateGrade(state);
      expect([ev.pill, ev.statusLevel, ev.notes, ev.answers, doneGoals(ev.goals)]).toEqual(["noch offen", "caution", [], [], []]);
      const html = labWith("grade-lab", { grade: state });
      expect(html).not.toMatch(/data-threshold|data-part|type="radio"[^>]* checked/);
      expect(html.match(/data-weighted="open"/g)).toHaveLength(6);
      expect(html).toContain("Die Belege erscheinen, sobald du entschieden hast.");
    }
    // Nothing in the picture or the list points at the answer to question 3; the chosen module is the bold one.
    const bold = (state: GradeState) => [...labWith("grade-lab", { grade: state }).matchAll(/data-module="(\w+)"[^>]*><text [^>]*class="svg-small-strong"/g)].map((m) => m[1]);
    expect(bold(GRADE_INITIAL)).toEqual([]);
    for (const m of MODULES) expect(bold(changeGrade(GRADE_INITIAL, "extra", m.id))).toEqual([m.id]);
    // An answer before the day is chosen solves nothing.
    const early = changeGrade(GRADE_INITIAL, "changes", "nein");
    expect([early.solved, evaluateGrade(early).pill]).toEqual([[], "noch offen"]);
  });

  it("draws bars, sum and thresholds to scale for every person and day", () => {
    for (const p of PERSONS) {
      for (const v of VERSIONS) {
        const state: GradeState = { ...GRADE_INITIAL, personId: p.id, version: v.id };
        const { total, grade, rows } = calculate(v.id, p.points);
        const html = labWith("grade-lab", { grade: state });
        for (const r of rows.filter((x) => x.weighted)) {
          const bar = new RegExp(`data-module="${r.id}" data-weighted="${r.weighted}" data-counts="${r.counts}">[\\s\\S]*?<rect x="362" y="\\d+" width="([\\d.]+)" height="20"`).exec(html);
          expect(Number(bar?.[1]), `${p.id} ${v.id} ${r.id}`).toBeCloseTo(r.weighted * 5.6, 1);
        }
        const parts = [...html.matchAll(/data-part="\w+" x="[\d.]+" y="\d+" width="([\d.]+)"/g)].reduce((sum, m) => sum + Number(m[1]), 0);
        expect(parts).toBeCloseTo(total * 6.5, 0);
        const lines = [...html.matchAll(/<line x1="([\d.]+)" y1="281"/g)].map((m) => (Number(m[1]) - 20) / 6.5);
        lines.forEach((x, i) => expect(x).toBeCloseTo(GRADE_RULES[v.id].grades[i]!, 5));
        expect(lines).toHaveLength(5);
        expect(html).toContain(`data-threshold="${grade}" data-on="true"`);
        expect(html).toContain(`Beispielrechnung für ${p.title}`);
        expect(plain(html)).not.toMatch(/Prognose|voraussichtlicher Pflegegrad/);
      }
    }
  });

  it("explains each reason and each extra range, and reaches each goal", () => {
    expect(REASONS.filter((r) => r.verdict === "right").map((r) => r.id)).toEqual(["hilfe"]);
    for (const r of REASONS) {
      const ev = evaluateGrade(changeGrade(GRADE_INITIAL, "reason", r.id));
      expect(ev.answers).toEqual([{ level: r.verdict === "right" ? "ok" : "caution", text: `Frage zur Diagnose: ${r.text}` }]);
      expect(doneGoals(ev.goals)).toEqual(r.verdict === "right" ? ["diagnose"] : []);
    }
    const day = changeGrade(GRADE_INITIAL, "version", "old");
    for (const m of MODULES) {
      const ev = evaluateGrade(changeGrade(day, "extra", m.id));
      expect(ev.answers).toHaveLength(1);
      expect(ev.answers[0]!.level).toBe(m.id === "selfCare" ? "ok" : "caution");
      expect(ev.answers[0]!.text).toContain(`„${m.label}“`);
      expect(ev.answers[0]!.text).toContain({ selfCare: "bringt 10 Punkte dazu, mehr als in jedem anderen Bereich.", behaviour: "ändert hier nichts" }[m.id as string] ?? "In einem anderen Bereich zählt sie mehr.");
      expect(doneGoals(ev.goals)).toEqual(m.id === "selfCare" ? ["gewicht"] : []);
      expect(labWith("grade-lab", { grade: changeGrade(day, "extra", m.id) }).includes("data-gain")).toBe(m.id !== "behaviour");
    }
    const undated = evaluateGrade(changeGrade(GRADE_INITIAL, "extra", "selfCare"));
    expect([doneGoals(undated.goals), undated.answers[0]!.level]).toEqual([[], "caution"]);
    expect(undated.answers[0]!.text).toContain("Wähl zuerst bei Frage 1 den Tag des Antrags.");
    let state = GRADE_INITIAL;
    for (const p of PERSONS) state = changeGrade(changeGrade(changeGrade(state, "personId", p.id), "version", "new"), "changes", dateMatters(p.points) ? "ja" : "nein");
    expect(doneGoals(evaluateGrade(state).goals)).toEqual(["stichtag"]);
    const wrong = changeGrade(changeGrade(changeGrade(GRADE_INITIAL, "personId", "hilde"), "version", "old"), "changes", "nein");
    expect([wrong.solved, evaluateGrade(wrong).statusLevel]).toEqual([[], "caution"]);
    const next = changeGrade(state, "personId", "mehmet");
    expect([next.changes, next.version, next.solved.length]).toEqual(["unselected", "new", 3]);
  });
});

describe("Hauptlabor 5: Rückmeldung neben der Frage", () => {
  it("answers questions 1 and 2 before question 3 and questions 3 and 4 right after them", () => {
    const html = labWith("grade-lab", { grade: { ...GRADE_INITIAL, version: "old", changes: "ja", extra: "mobility", reason: "mobil" } });
    const order = ["2. Ändert der Stichtag", "Schalt zwischen den beiden Tagen", "3. Angenommen", "4. Warum", "Eine Stufe mehr Hilfe bei", "Frage zur Diagnose:"].map((t) => html.lastIndexOf(t));
    expect(order.every((x, i) => x > (order[i - 1] ?? 0))).toBe(true);
  });
});

describe("Hauptlabor 6: Freistellungs- und Leistungsplaner", () => {
  const pick = (state: LeaveState, ...ids: readonly BlockId[]): LeaveState => ids.reduce((s, id) => changeLeave(s, `baustein-${id}`, "ja"), state);
  const solve = (state: LeaveState, id: string): LeaveState => {
    const family = FAMILIES.find((f) => f.id === id)!;
    return pick(changeLeave(state, "familyId", id), ...fittingBlocks(family));
  };
  const facts = (change: Partial<FamilyFacts>): FamilyFacts => ({ staff: 40, grade: 2, acute: false, months: 3, partTime: true, ...change });

  it("applies the limits 'more than 15' and 'more than 25' exactly at the border", () => {
    expect([LIMITS.pflegezeitStaff, LIMITS.familienpflegezeitStaff]).toEqual([15, 25]);
    const fits = (id: BlockId, staff: number) => judgeBlock(id, facts({ staff })).fits;
    expect([15, 16, 25, 26].map((n) => [fits("pflegezeit", n), fits("familienzeit", n), fits("vereinbarung", n)])).toEqual([
      [false, false, true],
      [true, false, false],
      [true, false, false],
      [true, true, false],
    ]);
    for (const staff of [1, 15, 16, 900]) expect(judgeBlock("akut", facts({ staff, acute: true })).fits).toBe(true);
    expect([6, 7].map((months) => judgeBlock("pflegezeit", facts({ months })).fits)).toEqual([true, false]);
    expect(judgeBlock("familienzeit", facts({ partTime: false })).fits).toBe(false);
    expect([0, 1, 2].map((grade) => judgeBlock("tagespflege", facts({ grade })).fits)).toEqual([false, false, true]);
  });

  it("applies the pension rule exactly at its limits", () => {
    expect(pensionCheck(2, 10, 2, 30).paid).toBe(true);
    expect([pensionCheck(1, 10, 2, 30).paid, pensionCheck(2, 9, 2, 30).paid, pensionCheck(2, 10, 1, 30).paid, pensionCheck(2, 10, 2, 31).paid]).toEqual([false, false, false, false]);
    expect(pensionCheck(5, 40, 7, 0).paid).toBe(true);
  });

  it("has three families with different sizes, and names a reason for every block", () => {
    expect(FAMILIES.map((f) => [f.id, f.staff, fittingBlocks(f)])).toEqual([
      ["kim", 12, ["akut", "geld", "antrag", "vereinbarung"]],
      ["alex", 20, ["pflegezeit", "tagespflege"]],
      ["toni", 900, ["familienzeit", "tagespflege"]],
    ]);
    for (const f of FAMILIES) {
      expect(f.text).toContain(`${f.staff} Beschäftigte`);
      if (f.grade) expect(f.text).toContain(`Pflegegrad ${f.grade}`);
      for (const b of BLOCKS) {
        const state = pick(changeLeave(LEAVE_INITIAL, "familyId", f.id), b.id);
        const { fits, reason } = judgeBlock(b.id, f);
        const html = labWith("leave-lab", { leave: state });
        expect(html).toContain(`data-block="${b.id}" data-picked="true" data-fits="${fits}"`);
        expect(html).toContain(esc(`${fits ? "Passt" : "Passt nicht"}: ${b.label}. ${reason}`));
        expect(evaluateLeave(state).statusLevel).toBe(fits ? "caution" : "hazard");
      }
      expect(new Set(BLOCKS.map((b) => judgeBlock(b.id, f).reason)).size).toBe(BLOCKS.length);
    }
  });

  it("starts open: no block, no pension verdict, sliders at rest", () => {
    for (const f of FAMILIES) {
      const state = changeLeave(LEAVE_INITIAL, "familyId", f.id);
      const ev = evaluateLeave(state);
      expect([ev.pill, ev.notes, ev.side, ev.pensionState, doneGoals(ev.goals)]).toEqual(["noch offen", [], null, "open", []]);
      const html = labWith("leave-lab", { leave: state });
      expect(html).not.toMatch(/data-picked="true"|type="checkbox"[^>]* checked/);
      expect(html).toContain('data-pension="open"');
      expect(html).toContain("Die Belege erscheinen, sobald du entschieden hast.");
    }
    expect(SLIDERS.map((s) => LEAVE_INITIAL[s.id])).toEqual(SLIDERS.map((s) => s.start));
  });

  it("draws the firm on the scale and the sliders with their limits", () => {
    expect(FAMILIES.map((f) => /data-size-zone="(\d)" data-on="true"/.exec(labWith("leave-lab", { leave: { ...LEAVE_INITIAL, familyId: f.id } }))![1])).toEqual(["0", "1", "2"]);
    const zones = [...labHtml("leave-lab", initialLabStates()).matchAll(/data-size-zone="\d" data-on="\w+"><rect x="([\d.]+)"/g)].map((m) => (Number(m[1]) - 20) / 16.25);
    expect(zones).toEqual([0, 15.5, 25.5]);
    const state = changeLeave(changeLeave(changeLeave(LEAVE_INITIAL, "care", "12"), "days", "1"), "work", "30");
    const html = labWith("leave-lab", { leave: state });
    for (const [id, value, max, met, limit] of [["care", 12, 40, true, 10], ["days", 1, 7, false, 2], ["work", 30, 40, true, 30]] as const) {
      const scale = new RegExp(`data-scale="${id}" data-value="${value}" data-met="${met}">[\\s\\S]*?width="310"[^>]*>\\s*<rect [^>]*?width="([\\d.]+)"[\\s\\S]*?<line data-limit="${limit}" x1="([\\d.]+)"`).exec(html)!;
      expect(Number(scale[1])).toBeCloseTo((value * 310) / max, 1);
      expect(Number(scale[2])).toBeCloseTo(218 + (limit * 310) / max, 1);
    }
    expect(evaluateLeave(state).side!.text).toBe("Rentenbeiträge: noch nicht. Es fehlt: mindestens Pflegegrad 2, verteilt auf mindestens 2 Tage.");
    expect([sliderText("days", 1), sliderText("days", 2), sliderText("care", 1), sliderText("work", 0)]).toEqual(["1 Tag", "2 Tage", "1 Stunde", "0 Stunden"]);
  });

  it("counts a family as solved for exactly one of the 128 sets of blocks, and marks every wrong block", () => {
    for (const f of FAMILIES) {
      const start = changeLeave(LEAVE_INITIAL, "familyId", f.id);
      expect(evaluateLeave(start).summary).toBe(`Wähl die Bausteine, die zur Lage von ${f.carer} passen.`);
      const solved: string[][] = [];
      for (let set = 0; set < 2 ** BLOCKS.length; set++) {
        const ids = BLOCKS.map((b) => b.id).filter((_, i) => set & (1 << i));
        const state = { ...start, picked: ids };
        const ev = evaluateLeave(state);
        if (ev.solvedNow) solved.push(ids);
        expect(ev.wrong.map((b) => b.id)).toEqual(ids.filter((id) => !judgeBlock(id, f).fits));
        if (set % 9) continue;
        const marks = [...labWith("leave-lab", { leave: state }).matchAll(/data-block="(\w+)" data-picked="true" data-fits="(\w+)">[\s\S]*?class="svg-label">(.)</g)].map((m) => [m[1], m[2], m[3]]);
        expect(marks).toEqual(ids.map((id) => (judgeBlock(id, f).fits ? [id, "true", "✓"] : [id, "false", "✕"])));
      }
      expect(solved, f.id).toEqual([[...fittingBlocks(f)]]);
      // The same through the inputs: one block too many solves nothing.
      const extra = BLOCKS.map((b) => b.id).find((id) => !judgeBlock(id, f).fits)!;
      expect(pick(start, extra, ...fittingBlocks(f)).solved).toEqual([]);
    }
  });

  it("reaches each goal", () => {
    let state = pick(LEAVE_INITIAL, "akut", "geld", "antrag");
    expect(doneGoals(evaluateLeave(state).goals)).toEqual(["akut"]);
    expect(doneGoals(evaluateLeave(pick(state, "pflegezeit")).goals)).toEqual([]);
    state = pick(state, "vereinbarung");
    expect([evaluateLeave(state).pill, state.solved]).toEqual(["gelöst", ["kim"]]);
    state = solve(state, "alex");
    expect(doneGoals(evaluateLeave(state).goals)).toEqual(["klein"]);
    state = solve(state, "toni");
    for (const [key, value] of [["care", "10"], ["days", "2"], ["work", "30"]] as const) {
      expect(doneGoals(evaluateLeave(state).goals)).toEqual(["klein"]);
      state = changeLeave(state, key, value);
    }
    expect(doneGoals(evaluateLeave(state).goals)).toEqual(["klein", "rente"]);
    // Below the minimum of the Familienpflegezeit the pension rule still holds, the goal does not.
    const low = changeLeave(state, "work", "14");
    expect(doneGoals(evaluateLeave(low).goals)).toEqual(["klein"]);
    expect([evaluateLeave(low).pension.paid, evaluateLeave(low).side!.level]).toEqual([true, "caution"]);
    // The picture says so too: no green verdict, a gold bar and both limits of the working week.
    const lowHtml = labWith("leave-lab", { leave: low });
    expect([evaluateLeave(low).pill, evaluateLeave(low).statusLevel]).toEqual(["zu wenig Arbeitszeit", "caution"]);
    expect(lowHtml).toContain('data-scale="work" data-value="14" data-met="false"');
    expect(lowHtml).toContain("15 bis 30 Stunden");
    expect([...lowHtml.matchAll(/data-limit="(\d+)"/g)].map((m) => Number(m[1]))).toEqual([10, 2, 30, 15]);
    expect(narrowRows(lowHtml).Arbeitszeit).toBe("zu wenig, mindestens 15 Stunden");
    const enough = changeLeave(state, "work", "15");
    expect([evaluateLeave(enough).pill, evaluateLeave(enough).statusLevel, doneGoals(evaluateLeave(enough).goals)]).toEqual(["gelöst", "ok", ["klein", "rente"]]);
    // A block that does not fit keeps the pension goal open.
    expect(doneGoals(evaluateLeave(pick(changeLeave(LEAVE_INITIAL, "familyId", "toni"), ...BLOCKS.map((b) => b.id))).goals)).toEqual([]);
    const all = pick(state, ...BLOCKS.map((b) => b.id));
    expect([all.solved.length, evaluateLeave(all).pension.paid, doneGoals(evaluateLeave(all).goals)]).toEqual([3, true, ["klein"]]);
    const next = changeLeave(state, "familyId", "kim");
    expect([next.picked, next.care, next.days, next.work, next.moved, next.solved.length]).toEqual([[], 0, 0, 40, false, 3]);
    // Taking a block out again leaves no trace.
    expect(changeLeave(pick(LEAVE_INITIAL, "akut"), "baustein-akut", "nein").picked).toEqual([]);
  });
});

describe("Hauptlabor 7: Zuhause-Check", () => {
  const act = (state: HomeState, ...steps: readonly (readonly [HomeKey, string])[]): HomeState => steps.reduce((s, [k, v]) => changeHome(s, k, v), state);
  const spots = (...ids: readonly string[]) => ids.map((id) => [`stelle-${id}` as HomeKey, "ja"] as const);
  const known = act(HOME_INITIAL, ["risk", "erhoeht"]);
  const bars = (html: string) => [...html.matchAll(/data-falls="(\d+)" x="\d+" y="\d+" width="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);

  it("starts open: no bar, no spot, no answer, no goal and no source that gives the answer away", () => {
    const ev = evaluateHome(HOME_INITIAL);
    expect([ev.pill, ev.notes, ev.answers, doneGoals(ev.goals)]).toEqual(["noch offen", [], [], []]);
    const html = labHtml("home-check", initialLabStates());
    expect(bars(html)).toEqual([]);
    expect(html).not.toMatch(/data-picked="true"|data-verdict|type="(?:checkbox|radio)"[^>]* checked/);
    expect(html).not.toContain("kein Rückgang nachgewiesen");
    expect(html).toContain("Die Belege erscheinen, sobald du entschieden hast.");
  });

  it("notes no spot before the risk is judged rightly, and says so", () => {
    for (const s of SPOTS) {
      for (const risk of ["", "alter", "gering"]) {
        const state = act({ ...HOME_INITIAL, risk }, ...spots(s.id));
        expect([state.picked, state.early]).toEqual([[], true]);
        const [ev, before] = [evaluateHome(state), evaluateHome({ ...HOME_INITIAL, risk })];
        expect(ev.summary).toContain("Die Stelle ist noch nicht vermerkt");
        // The verdict on a wrong answer stays in place, together with its reason.
        expect([ev.notes, ev.statusLevel]).toEqual([before.notes, before.statusLevel]);
        expect(ev.pill).toBe(risk ? before.pill : "erst das Risiko");
        if (risk) expect(ev.summary.startsWith(before.summary) && ev.summary.endsWith("beantworte zuerst Frage 1 neu.")).toBe(true);
        else expect(ev.summary).toBe("Erst das Risiko, dann die Wohnung. Die Stelle ist noch nicht vermerkt.");
      }
      expect(act(known, ...spots(s.id)).picked).toEqual([s.id]);
    }
    // Judging the risk clears the message; a wrong new answer closes the round again.
    expect(act(HOME_INITIAL, ...spots("kabel"), ["risk", "erhoeht"])).toEqual(known);
    expect(act(known, ...spots("kabel", "licht"), ["risk", "gering"]).picked).toEqual([]);
    expect(RISKS.map((r) => r.verdict).sort()).toEqual(["caution", "hazard", "right"]);
  });

  it("draws the falls of the review to scale and gives no spot an effect of its own", () => {
    const expected = [[FALLS.without, FALLS.without], [FALLS.with, FALLS.with]];
    expect([FALLS.without, FALLS.with]).toEqual([Math.round(1847 / 10), Math.round(1145 / 10)]);
    for (let n = 0; n <= SPOTS.length; n++) {
      const html = labWith("home-check", { home: act(known, ...spots(...SPOTS.slice(0, n).map((s) => s.id))) });
      expect(bars(html), `${n} spots`).toEqual(expected);
      expect(html.match(/data-picked="true"/g)?.length ?? 0).toBe(n);
    }
    expect(labWith("home-check", { home: known })).toContain("Keine Stelle hat hier eine eigene");
  });

  it("marks daily and other spots in their colours, and names each answer in its own field of the picture", () => {
    const all = labWith("home-check", { home: { ...known, picked: SPOTS.map((s) => s.id) } });
    for (const s of SPOTS) expect(all, s.id).toMatch(new RegExp(`data-spot="${s.id}" data-picked="true"><circle [^>]*fill="var\\(--${s.daily ? "success" : "warn"}\\)"`));
    for (const rug of RUG) {
      for (const grip of GRIP) {
        const html = labWith("home-check", { home: { ...known, rug: rug.id, grip: grip.id } });
        for (const [name, c] of [["Der Läufer", rug], ["Der Haltegriff", grip]] as const) {
          const field = html.slice(html.indexOf(`data-answer="${name}"`)).split("</g>")[0]!;
          expect(field).toContain(`data-verdict="${c.verdict}"`);
          expect(field).toContain(`>${c.short}</text>`);
        }
      }
    }
  });

  it("puts every spot into its room, the daily ones on a way Hilde walks", () => {
    expect(SPOTS.map((s) => s.nr)).toEqual(SPOTS.map((_, i) => i + 1));
    const toPath = ([x, y]: readonly [number, number]) =>
      Math.min(
        ...PATHS.flatMap((p) =>
          p.points.slice(1).map(([bx, by], i) => {
            const [ax, ay] = p.points[i]!;
            const k = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
            return Math.hypot(x - ax - k * (bx - ax), y - ay - k * (by - ay));
          }),
        ),
      );
    for (const s of SPOTS) {
      const room = ROOMS.find((r) => r.id === s.room)!;
      expect(s.at[0] >= room.x && s.at[0] <= room.x + room.w && s.at[1] >= room.y && s.at[1] <= room.y + room.h, s.id).toBe(true);
      expect(s.daily, s.id).toBe(!["gast", "keller"].includes(s.room));
      if (s.daily) expect(toPath(s.at), s.id).toBeLessThan(50);
      for (const o of SPOTS) if (o !== s) expect(Math.hypot(s.at[0] - o.at[0], s.at[1] - o.at[1]), `${s.id}/${o.id}`).toBeGreaterThan(23);
    }
  });

  it("accepts any three spots on the daily ways and none beside them", () => {
    const daily = SPOTS.filter((s) => s.daily).map((s) => s.id);
    for (let set = 0; set < 2 ** SPOTS.length; set++) {
      const ids = SPOTS.map((s) => s.id).filter((_, i) => set & (1 << i));
      const ev = evaluateHome({ ...known, picked: ids });
      const right = ids.filter((id) => daily.includes(id)).length;
      expect(ev.found).toBe(right >= SPOT_GOAL && right === ids.length);
      expect(ev.statusLevel).toBe(ev.found ? "ok" : "caution");
      expect(ev.far.every((s) => ev.notes.some((n) => n.startsWith(`Stelle ${s.nr} kann warten.`)))).toBe(true);
    }
    // Without the risk no choice of spots counts.
    expect(evaluateHome({ ...HOME_INITIAL, picked: daily }).found).toBe(false);
  });

  it("respects a no: only a way Hilde agrees to reaches the goal, and never against Hilde's will", () => {
    for (const rug of ["", ...RUG.map((c) => c.id)]) {
      for (const grip of ["", ...GRIP.map((c) => c.id)]) {
        const ev = evaluateHome({ ...HOME_INITIAL, rug, grip });
        const right = rug === "wand" || grip === "zeigen";
        const against = rug === "heimlich" || grip === "montieren";
        expect(doneGoals(ev.goals), `${rug}/${grip}`).toEqual(right && !against ? ["nein"] : []);
        // Each answer names what it is about, so two answers in one place are not mixed up.
        expect(ev.answers.map((a) => a.feedback.split(":")[0])).toEqual([...(rug ? ["Läufer"] : []), ...(grip ? ["Haltegriff"] : [])]);
      }
    }
  });

  it("reaches all three goals together", () => {
    const state = act(known, ...spots("kabel", "licht", "laeufer"), ["rug", "wand"], ["grip", "zeigen"]);
    const ev = evaluateHome(state);
    expect([doneGoals(ev.goals), ev.pill, ev.statusLevel]).toEqual([["risiko", "wege", "nein"], "guter Rundgang", "ok"]);
    expect(changeHome(state, "stelle-licht", "nein").picked).toEqual(["kabel", "laeufer"]);
  });
});

describe("Hauptlabor 8: Belastungswaage", () => {
  const give = (state: ScaleState, ...steps: readonly (readonly [string, HelperId])[]): ScaleState => steps.reduce((s, [id, who]) => changeScale(s, `aufgabe-${id}` as ScaleKey, who), state);
  /** All 4 096 ways to spread six tasks over four helpers. */
  const everyWay = function* (): Generator<ScaleState> {
    for (let n = 0; n < HELPERS.length ** CARE_TASKS.length; n++)
      yield { ...SCALE_INITIAL, who: Object.fromEntries(CARE_TASKS.map((t, i) => [t.id, HELPERS[Math.floor(n / HELPERS.length ** i) % HELPERS.length]!.id])) as ScaleState["who"] };
  };

  it("starts with everything on Alex: no goal, and no target reached by chance", () => {
    const ev = evaluateScale(SCALE_INITIAL);
    expect([ev.pill, ev.statusLevel, ev.weeks.alex.care, ev.weeks.sam.care, doneGoals(ev.goals)]).toEqual(["alles bei Alex", "caution", 33, 0, []]);
    expect(CARE_TASKS.reduce((n, t) => n + t.hours, 0)).toBe(33);
    expect(labHtml("load-scale", initialLabStates())).toContain("Die Belege erscheinen, sobald du entschieden hast.");
  });

  it("fills 168 hours in both weeks for every one of the 4 096 ways to share the tasks", () => {
    for (const b of Object.values(BASE_WEEK)) expect(b.work + b.home + b.sleep + b.free + b.kids).toBe(WEEK_HOURS);
    let reached = 0;
    for (const state of everyWay()) {
      const ev = evaluateScale(state);
      for (const p of ["alex", "sam"] as const) {
        const hours = PARTS.map((x) => ev.weeks[p][x.id]);
        if (hours.reduce((a, b) => a + b, 0) !== WEEK_HOURS || hours.some((h) => h < 0 || !Number.isInteger(h))) throw new Error(JSON.stringify(state.who));
      }
      const byOthers = ev.given.reduce((n, t) => n + t.hours, 0);
      if (ev.weeks.alex.care + ev.weeks.sam.care + byOthers !== 33) throw new Error(JSON.stringify(state.who));
      const goal = ev.goals.find((g) => g.id === "zeit")!.done;
      const both = (["alex", "sam"] as const).every((p) => ev.weeks[p].sleep >= TARGET.sleep && ev.weeks[p].free >= TARGET.free);
      if (goal !== (both && ev.refused.length === 0)) throw new Error(JSON.stringify(state.who));
      if (goal) reached++;
    }
    // The first goal can be reached in many ways, not only in one.
    expect(reached).toBeGreaterThan(50);
  });

  it("sends nothing on site to the brother and no paperwork or call to a service, and says why", () => {
    for (const t of CARE_TASKS) {
      expect(refusal(t, "alex") ?? refusal(t, "sam")).toBeNull();
      expect(refusal(t, "bruder") === null, t.id).toBe(["papiere", "anruf"].includes(t.id));
      expect(refusal(t, "dienst") === null, t.id).toBe(!["papiere", "anruf"].includes(t.id));
      for (const helper of ["bruder", "dienst"] as const) {
        const ev = evaluateScale(give(SCALE_INITIAL, [t.id, helper]));
        const reason = refusal(t, helper);
        // What nobody can take over stays with Alex and counts for no goal.
        expect(ev.weeks.alex.care).toBe(reason ? 33 : 33 - t.hours);
        expect(ev.given).toHaveLength(reason ? 0 : 1);
        if (reason) {
          expect(ev.notes).toContain(`${t.short}: ${reason}`);
          expect([ev.statusLevel, ev.pill]).toEqual(["hazard", "kommt so nicht an"]);
        }
      }
    }
  });

  it("tilts the beam in proportion to the difference in hours and draws both sides to scale", () => {
    const seen: [number, number][] = [];
    for (const state of [SCALE_INITIAL, give(SCALE_INITIAL, ["morgens", "dienst"]), give(SCALE_INITIAL, ["morgens", "dienst"], ["tags", "dienst"], ["anruf", "bruder"])]) {
      for (const view of ["alex", "sam"] as const) {
        const html = labWith("load-scale", { scale: { ...state, view } });
        const week = evaluateScale(state).weeks[view];
        const angle = Number(/data-beam="([\d.-]+)"/.exec(html)![1]);
        seen.push([sideHours(week, "left") - sideHours(week, "right"), angle]);
        const blocks = [...html.matchAll(/data-part="(\w+)" data-hours="(\d+)"[^>]*height="([\d.]+)"/g)].map((m) => [m[1], Number(m[2]), Number(m[3])] as const);
        expect(blocks.map(([id, h]) => [id, h])).toEqual(PARTS.map((p) => [p.id, week[p.id]]));
        for (const [id, h, px] of blocks) expect(Math.abs(px - h * 1.15), id).toBeLessThan(0.06);
        const row = [...html.matchAll(new RegExp(`data-week="${view}" data-hours="(\\d+)" x="([\\d.]+)" y="\\d+" width="([\\d.]+)"`, "g"))].map((m) => m.slice(1).map(Number));
        expect(row.reduce((n, r) => n + r[2]!, 0)).toBeCloseTo(600, 0);
      }
    }
    for (const [difference, angle] of seen) expect(angle).toBeCloseTo(difference * 0.15, 2);
    expect(new Set(seen.map(([d]) => d)).size).toBeGreaterThan(3);
  });

  it("names the study only above 20 hours, and calls it neither a limit nor a cause", () => {
    for (const state of everyWay()) {
      const ev = evaluateScale(state);
      const heavy = Math.max(ev.weeks.alex.care, ev.weeks.sam.care) > CARE_HINT;
      if ((ev.side !== null) !== heavy) throw new Error(JSON.stringify(state.who));
    }
    const text = evaluateScale(SCALE_INITIAL).side!.text;
    expect(text).toMatch(/^Alex: 33 Stunden Pflege\. In einer britischen Studie ging es Eltern, die mehr als 20 Stunden/);
    expect(text).toMatch(/ein Zusammenhang in Daten und keine Grenze, die für alle gilt/);
    expect(plain(labHtml("load-scale", initialLabStates()))).toMatch(/Die Waage zeigt Stunden und keine Belastung/);
    // One hour of care takes a third of an hour from each part on the right.
    const [none, twelve] = [weekOf("alex", 0), weekOf("alex", 12)];
    expect((["sleep", "free", "kids"] as const).map((k) => none[k] - twelve[k])).toEqual([4, 4, 4]);
  });

  it("calls hours moved between Alex and Sam an exchange, never a relief", () => {
    const all = CARE_TASKS.reduce((n, t) => n + t.hours, 0);
    const pills = new Map<string, number>();
    for (const state of everyWay()) {
      const ev = evaluateScale(state);
      const together = ev.weeks.alex.care + ev.weeks.sam.care;
      const expected = ev.refused.length ? "kommt so nicht an" : !ev.moved ? "alles bei Alex" : together === all ? "nur getauscht" : ev.kept ? "Zeit für beide" : "reicht noch nicht";
      if (ev.pill !== expected || /leichter|\bnoch zu viel/.test(ev.pill + ev.summary)) throw new Error(`${JSON.stringify(state.who)}: ${ev.pill}`);
      if (ev.pill === "nur getauscht" && !ev.summary.startsWith("Alex und Sam haben nur untereinander getauscht.")) throw new Error(ev.summary);
      pills.set(ev.pill, (pills.get(ev.pill) ?? 0) + 1);
    }
    // Six tasks between two people give 64 ways; one of them leaves everything with Alex.
    expect([pills.get("alles bei Alex"), pills.get("nur getauscht")]).toEqual([1, 63]);
  });

  it("reaches each goal, also when Sam takes on too much first", () => {
    const shifted = give(SCALE_INITIAL, ["morgens", "sam"], ["tags", "sam"], ["abends", "sam"]);
    expect(evaluateScale(shifted).summary).toBe("Alex und Sam haben nur untereinander getauscht. Sam verliert zu viel Schlaf und freie Zeit.");
    const far = give(SCALE_INITIAL, ["papiere", "bruder"]);
    expect(doneGoals(evaluateScale(far).goals)).toEqual(["fern"]);
    const services = give(SCALE_INITIAL, ["morgens", "dienst"], ["haushalt", "dienst"]);
    expect(doneGoals(evaluateScale(services).goals)).toEqual(["abgeben"]);
    const shared = give(far, ["morgens", "dienst"], ["tags", "dienst"]);
    const ev = evaluateScale(shared);
    expect([ev.weeks.alex.care, doneGoals(ev.goals), ev.pill, ev.statusLevel]).toEqual([15, ["zeit", "abgeben", "fern"], "Zeit für beide", "ok"]);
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
    .replace(/--(control-value|attr-min):[\d.]+/g, "")
    .replace(/(type="range"[^>]*) value="[^"]*"/g, "$1")
    .replace(/ aria-valuetext="[^"]*"/g, "")
    .replace(/ +/g, " ");

const narrowRows = (html: string): Record<string, string> =>
  Object.fromEntries(
    [...html.matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)].map((m) => [m[1]!, m[2]!.replace(/&lt;/g, "<").replace(/&amp;/g, "&")]),
  );

/** Inputs for every kind of control in the eight labs: selector, new value. */
const INPUTS: Record<LabKind, readonly (readonly [string, string | boolean])[]> = {
  "sign-guide": [
    ['[data-zl="tempo"][value="jahre"]', true],
    ['[data-zl="way"][value="termin"]', true],
    ['[data-zl="tempo"][value="schnell"]', true],
    ['[data-zl="way"][value="sofort"]', true],
    ['[data-zl="satz-s2"]', true],
    ['[data-zl="satz-s1"]', true],
    ['[data-zl="satz-s1"]', false],
    ['[data-zl="satz-s5"]', true],
    ['[data-zl="sceneId"]', "gerda-klinik"],
    ['[data-zl="way"][value="heute"]', true],
  ],
  "care-compass": [
    ['[data-vk="capable"][value="ja"]', true],
    ['[data-vk="capable"][value="nein"]', true],
    ['[data-vk="urgent"][value="ja"]', true],
    ['[data-vk="followUp"][value="a"]', true],
    ['[data-vk="followUp"][value="b"]', true],
    ['[data-vk="caseId"]', "mehmet-konto"],
    ['[data-vk="capable"][value="nein"]', true],
    ['[data-vk="urgent"][value="nein"]', true],
    ['[data-vk="proxy"][value="nein"]', true],
    ['[data-vk="spouse"][value="ja"]', true],
    ['[data-vk="spouse"][value="nein"]', true],
  ],
  "call-bench": [
    ['[data-ap="heard"]', "2"],
    ['[data-ap="after"][value="melden"]', true],
    ['[data-ap="heard"]', "5"],
    ['[data-ap="after"][value="rueckruf"]', true],
    ['[data-ap="rule"][value="display"]', true],
    ['[data-ap="rule"][value="voll"]', true],
    ['[data-ap="callId"]', "praxis"],
    ['[data-ap="heard"]', "1"],
    ['[data-ap="after"][value="klaeren"]', true],
  ],
  "talk-lab": [
    ['[data-gw="s1"][value="b"]', true],
    ['[data-gw="s1"][value="a"]', true],
    ['[data-gw="s2"][value="b"]', true],
    ['[data-gw="s3"][value="b"]', true],
    ['[data-gw="s3"][value="c"]', true],
    ['[data-gw="talkId"]', "auto"],
    ['[data-gw="s3"][value="a"]', true],
  ],
  "grade-lab": [
    ['[data-pr="extra"][value="illness"]', true],
    ['[data-pr="version"][value="old"]', true],
    ['[data-pr="changes"][value="ja"]', true],
    ['[data-pr="changes"][value="nein"]', true],
    ['[data-pr="extra"][value="selfCare"]', true],
    ['[data-pr="reason"][value="darf"]', true],
    ['[data-pr="reason"][value="hilfe"]', true],
    ['[data-pr="personId"]', "hilde"],
    ['[data-pr="version"][value="new"]', true],
    ['[data-pr="changes"][value="ja"]', true],
  ],
  "leave-lab": [
    ['[data-fp="baustein-akut"]', true],
    ['[data-fp="baustein-pflegezeit"]', true],
    ['[data-fp="baustein-pflegezeit"]', false],
    ['[data-fp="care"]', "12"],
    ['[data-fp="days"]', "1"],
    ['[data-fp="familyId"]', "toni"],
    ['[data-fp="work"]', "30"],
    ['[data-fp="baustein-familienzeit"]', true],
    ['[data-fp="baustein-tagespflege"]', true],
  ],
  "home-check": [
    // A spot before the risk is judged is refused, and its box is empty again.
    ['[data-zc="stelle-kabel"]', true],
    ['[data-zc="risk"][value="gering"]', true],
    ['[data-zc="risk"][value="erhoeht"]', true],
    ['[data-zc="stelle-kabel"]', true],
    ['[data-zc="stelle-leiter"]', true],
    ['[data-zc="stelle-leiter"]', false],
    ['[data-zc="stelle-licht"]', true],
    ['[data-zc="stelle-kante"]', true],
    ['[data-zc="rug"][value="heimlich"]', true],
    ['[data-zc="rug"][value="wand"]', true],
    ['[data-zc="grip"][value="zeigen"]', true],
    ['[data-zc="risk"][value="alter"]', true],
  ],
  "load-scale": [
    ['[data-bw="aufgabe-morgens"]', "bruder"],
    ['[data-bw="aufgabe-morgens"]', "dienst"],
    ['[data-bw="aufgabe-anruf"]', "dienst"],
    ['[data-bw="aufgabe-anruf"]', "bruder"],
    ['[data-bw="view"][value="sam"]', true],
    ['[data-bw="aufgabe-tags"]', "sam"],
    ['[data-bw="aufgabe-haushalt"]', "sam"],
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

  it("has one status element per place of feedback, and each is the persistent slot itself", () => {
    expect([...ALL_LABS].sort()).toEqual(Object.keys(initialLabStates().reachedGoals).sort());
    for (const kind of ALL_LABS) {
      const html = labHtml(kind, initialLabStates());
      // The calculator and the round through the flat answer their questions in two places, so the feedback stands next to them on a phone.
      const slots = [...html.matchAll(/<div data-(?:zl|vk|ap|gw|pr|fp|zc|bw)-live="(\w+)" role="status">/g)].map((m) => m[1]);
      expect(slots, kind).toEqual(kind === "grade-lab" || kind === "home-check" ? ["status", "answers"] : ["status"]);
      expect(html.match(/role="status"/g), kind).toHaveLength(slots.length);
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
          // Radio buttons inside a slot keep their own state.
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

  it("keeps every control in line with the state, also after a new case or call", () => {
    for (const kind of ALL_LABS) {
      const states = initialLabStates();
      const { all } = mountLab(kind, states);
      const prefix = /data-(zl|vk|ap|gw|pr|fp|zc|bw)-live/.exec(labHtml(kind, states))![1]!;
      const shown = (list: FakeElement[]) =>
        list
          .filter((e) => `data-${prefix}` in e.attrs)
          .map((e) => [
            e.attrs[`data-${prefix}`],
            e.type === "radio" || e.type === "checkbox" ? e.checked : e.tag === "select" ? "select" : e.value,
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
    // A new case brings its own follow-ups, none of them chosen.
    const states = initialLabStates();
    const { all } = mountLab("care-compass", states);
    all('[data-vk="followUp"][value="b"]')[0]!.input(true);
    all('[data-vk="caseId"]')[0]!.input("hilde-heim");
    expect(all("input[data-vk]").some((e) => e.checked)).toBe(false);
    const labels = COMPASS_CASES.find((c) => c.id === "hilde-heim")!.followUps.map((f) => esc(f.label));
    for (const text of labels) expect(labHtml("care-compass", states)).toContain(text);
  });

  it("keeps a reached goal reached when the learner tries something else", () => {
    const states = initialLabStates();
    const { all, slot } = mountLab("call-bench", states);
    all('[data-ap="rule"][value="voll"]')[0]!.input(true);
    expect([...states.reachedGoals["call-bench"]]).toEqual(["regel"]);
    all('[data-ap="rule"][value="display"]')[0]!.input(true);
    expect(evaluateCall(states.call).goals.at(-1)!.done).toBe(false);
    expect([...states.reachedGoals["call-bench"]]).toEqual(["regel"]);
    expect(slot("goals").innerHTML).toContain("1 / 3 erreicht");
  });

  it("repeats every value of the picture as text for narrow screens", () => {
    expect(narrowRows(labHtml("sign-guide", initialLabStates()))).toEqual({ Tempo: "noch offen", Weg: "noch offen", Bogen: "noch offen", "Gelöste Fälle": "0 von 12" });
    expect(narrowRows(labWith("sign-guide", { sign: { ...SIGN_INITIAL, tempo: "schnell", way: "sofort", picked: ["s2"], solved: ["gerda-kueche"] } }))).toEqual({
      Tempo: "In Minuten bis Tagen",
      Weg: "Sofort Hilfe: 112, in der Klinik das Personal",
      Bogen: "1 gewählt",
      "Gelöste Fälle": "1 von 12",
    });
    expect(narrowRows(labWith("care-compass", { compass: { ...COMPASS_INITIAL, capable: "nein", urgent: "ja" } }))).toEqual({
      "Die Nadel zeigt auf": "Das ärztliche Team",
      Außerdem: "noch offen",
      "Gelöste Lagen": "0 von 8",
    });
    expect(narrowRows(labWith("call-bench", { call: { ...CALL_INITIAL, heard: 3, after: "melden", rule: "warten" } }))).toEqual({
      Aufgelegt: "nach Satz 3",
      "Druckmittel bis dahin": "3 von 4",
      Rückrufregel: "Es fehlt der eigene Anruf.",
      "Gelöste Anrufe": "0 von 6",
    });
    expect(narrowRows(labWith("talk-lab", { talk: { ...TALK_INITIAL, s1: "a", s2: "a" } }))).toEqual({
      "Satz 1": "Anlass · Frage",
      "Satz 2": "Druck",
      "Satz 3": "noch offen",
      Druck: "1 von 3 Sätzen",
      "Geführte Gespräche": "0 von 4",
    });
    expect(narrowRows(labWith("grade-lab", { grade: { ...GRADE_INITIAL, personId: "hilde", version: "new" } }))).toEqual({
      Antrag: `ab ${R.stichtag}`,
      Mobilität: "3 von 15 → 2,5 Punkte",
      "Verstehen und Reden": "3 von 33 → 3,75 Punkte",
      "Verhalten und Psyche": "0 von 65 → 0 Punkte, zählt nicht mit",
      Selbstversorgung: "8 von 54 → 10 Punkte",
      "Umgang mit Krankheit": "1 von 15 → 5 Punkte",
      "Alltag und Kontakte": "1 von 18 → 0 Punkte",
      Summe: "21,25",
      "Ergebnis der Beispielrechnung": "Pflegegrad 1",
      Entschieden: "0 von 3",
    });
    const extra = labWith("grade-lab", { grade: { ...GRADE_INITIAL, version: "old", extra: "selfCare" } });
    expect(narrowRows(extra).Selbstversorgung).toBe("19 von 54 → 30 Punkte, eine Stufe mehr: + 10");
    // The picture is one image for screen readers, so its name holds all six modules as well.
    const name = /class="lab-svg"[^>]*aria-label="([^"]+)"/.exec(extra)![1]!;
    for (const m of MODULES) expect(name).toContain(`${m.label} ${PERSONS[0]!.points[m.id]} von ${m.max},`);
    expect(name).toContain("Verhalten und Psyche 1 von 65, 3,75 Punkte, zählt nicht mit");
    expect(narrowRows(labWith("leave-lab", { leave: { ...LEAVE_INITIAL, picked: ["akut", "pflegezeit"], moved: true } }))).toEqual({
      Betrieb: "12 Beschäftigte",
      Bausteine: `Kurze Auszeit im Akutfall · Pflegezeit ankündigen (bis zu ${R.pflegezeitDauer}) (passt nicht)`,
      Rentenbeiträge: "noch nicht",
      "Gelöste Familien": "0 von 3",
    });
    expect(narrowRows(labWith("home-check", { home: { ...HOME_INITIAL, risk: "erhoeht", picked: ["licht", "leiter"], rug: "wand" } }))).toEqual({
      "Hildes Risiko": "erhöht",
      "Gewählte Stellen": "3, 10",
      "Stürze bei erhöhtem Risiko, je 100 Personen und Jahr": "rechnerisch 185 ohne und 115 mit Hausbesuch",
      "Nicht nach Risiko ausgewählt": "kein Rückgang nachgewiesen",
      Läufer: "Hilde stimmt zu",
      Haltegriff: "noch offen",
    });
    expect(narrowRows(labWith("load-scale", { scale: { ...SCALE_INITIAL, view: "sam", who: { ...SCALE_INITIAL.who, tags: "sam" } } }))).toEqual({
      Waage: "Sam: links 61, rechts 107 Stunden",
      "Woche von Alex": "Beruf 40, Haushalt 14, Gerda 24, Schlaf 46, freie Zeit 11, Kinder 33",
      "Woche von Sam": "Beruf 30, Haushalt 22, Gerda 9, Schlaf 51, freie Zeit 16, Kinder 40",
    });
    for (const kind of ALL_LABS) expect(labHtml(kind, initialLabStates())).not.toMatch(/undefined|NaN/);
  });

  it("escapes every scene text of the models", () => {
    for (const s of SIGN_SCENES) expect(labWith("sign-guide", { sign: { ...SIGN_INITIAL, sceneId: s.id } })).toContain(esc(s.text));
    for (const c of COMPASS_CASES) expect(labWith("care-compass", { compass: { ...COMPASS_INITIAL, caseId: c.id } })).toContain(esc(c.text));
    for (const c of CALLS) {
      const html = labWith("call-bench", { call: { ...CALL_INITIAL, callId: c.id, heard: SENTENCE_COUNT } });
      for (const s of c.sentences) expect(html).toContain(esc(s.text));
    }
    for (const t of TALKS) {
      const html = labWith("talk-lab", { talk: { ...TALK_INITIAL, talkId: t.id } });
      for (const x of [t.text, ...t.steps.flatMap((s) => [s.walter, ...s.sentences.map(spoken)])]) expect(html).toContain(esc(x));
    }
    for (const p of PERSONS) expect(labWith("grade-lab", { grade: { ...GRADE_INITIAL, personId: p.id } })).toContain(esc(p.text));
    for (const f of FAMILIES) expect(labWith("leave-lab", { leave: { ...LEAVE_INITIAL, familyId: f.id } })).toContain(esc(f.text));
    for (const x of [...RISKS, ...SPOTS, ...RUG, ...GRIP]) expect(labHtml("home-check", initialLabStates())).toContain(esc(x.label));
    for (const x of CARE_TASKS) expect(labHtml("load-scale", initialLabStates())).toContain(esc(x.label));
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
    const update = liveSlotUpdater(panel as unknown as ParentNode, "zl", () => live);
    update();
    expect(writes).toEqual([]);
    live = { svg: "b", status: "ok" };
    update();
    expect(writes).toEqual(['[data-zl-live="svg"]=b']);
    live = { svg: "b", status: "warn" };
    update();
    expect(writes.slice(1)).toEqual(['[data-zl-live="status"]=warn']);
  });
});
