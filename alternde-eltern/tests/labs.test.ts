import { afterEach, describe, expect, it, vi } from "vitest";
import { findRef } from "../src/curriculum";
import { R } from "../src/data/rechtsstand";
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

/** Inputs for every kind of control in the three labs: selector, new value. */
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
      expect(html, kind).toMatch(/<div data-(zl|vk|ap)-live="status" role="status">/);
      for (const id of LAB_REFS[kind]) expect(findRef(id), id).toBeDefined();
    }
  });

  it("changes only slot contents on every input in all three labs, never the panel", () => {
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
      const prefix = /data-(zl|vk|ap)-live/.exec(labHtml(kind, states))![1]!;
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
    for (const kind of ALL_LABS) expect(labHtml(kind, initialLabStates())).not.toMatch(/undefined|NaN/);
  });

  it("escapes every scene text of the models", () => {
    for (const s of SIGN_SCENES) expect(labWith("sign-guide", { sign: { ...SIGN_INITIAL, sceneId: s.id } })).toContain(esc(s.text));
    for (const c of COMPASS_CASES) expect(labWith("care-compass", { compass: { ...COMPASS_INITIAL, caseId: c.id } })).toContain(esc(c.text));
    for (const c of CALLS) {
      const html = labWith("call-bench", { call: { ...CALL_INITIAL, callId: c.id, heard: SENTENCE_COUNT } });
      for (const s of c.sentences) expect(html).toContain(esc(s.text));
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
