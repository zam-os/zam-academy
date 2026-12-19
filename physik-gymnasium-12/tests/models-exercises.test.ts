import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkAnswer, parseNumberCandidates } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { makeExercise } from "../src/exercises/generators";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { CalculationKind, Level, ModelKind } from "../src/model/types";
import {
  acFilterState,
  applyScenario,
  braggReflection,
  C_LIGHT,
  capacitorState,
  coulombForce,
  dampedOscillation,
  daqSampling,
  deflectionTrajectory,
  dielectricState,
  dipoleState,
  doubleSlitState,
  E_CHARGE,
  eddyDecay,
  efieldForce,
  emSpectrumBand,
  emUtilityScore,
  emWaveState,
  generatorPeak,
  gratingDiffraction,
  hallSensor,
  helmholtzAxis,
  inductionPulse,
  initialModelState,
  lcMechAnalogy,
  lcOscillator,
  lorentzOrbit,
  M_E,
  malusLaw,
  massSpecState,
  MODEL_SCENARIOS,
  modelReady,
  modelValues,
  multiSlitIntensity,
  PARAMS,
  phasorWave,
  potentialState,
  rcDischarge,
  rcEulerCompare,
  rcRegressionData,
  recordExploration,
  relParticle,
  resonanceCurve,
  rlSwitch,
  selfInductionState,
  setModelValue,
  singleSlitIntensity,
  solenoidField,
  structureUncertainty,
  superposFields,
  wavePhasorSum,
  xraySpectrum,
} from "../src/models";
import { renderModel } from "../src/ui/models";

describe("physical invariants and limiting cases", () => {
  it("scales E-field force, Coulomb force (1/r²), and capacitor states correctly", () => {
    expect(efieldForce(2, 5).mN).toBeCloseTo(10, 10);

    const f1 = coulombForce(4, 3, 10);
    const f2 = coulombForce(4, 3, 20);
    expect(f1.F / f2.F).toBeCloseTo(4, 10);
    expect(f1.E1).toBeGreaterThan(0);

    const ortho = superposFields(3, 4, 90);
    expect(ortho.eRes).toBeCloseTo(5, 10);
    const opp = superposFields(4, 4, 180);
    expect(opp.eRes).toBeCloseTo(0, 10);

    const cap = capacitorState(0, 200, 2, 100);
    expect(cap.W).toBeCloseTo(0.5 * cap.C * 100 * 100, 14);
    const dielIso = dielectricState(1, 200, 2, 4, 100);
    expect(dielIso.U).toBeCloseTo(25, 10);
    expect(dielIso.C).toBeCloseTo(4 * dielIso.C0, 14);
  });

  it("models RC discharge, Euler comparison, potential, and relativistic limits", () => {
    const rc = rcDischarge(0, 40, 25, 10, 5);
    expect(rc.tau).toBeCloseTo(1, 10);
    expect(rc.qNum).toBeCloseTo(rc.q0 * (1 - Math.exp(-5)), 4);

    const rce = rcEulerCompare(40, 25, 10, 0.2, 5);
    expect(rce.uAtTau).toBeCloseTo(10 * Math.exp(-1), 10);

    const pot = potentialState(12, 6, 50, 3);
    expect(pot.E).toBeCloseTo(200, 10);
    expect(pot.phi).toBeCloseTo(6, 10);

    const rpLow = relParticle(0, 10);
    const rpHigh = relParticle(0, 5000);
    expect(rpLow.gamma).toBeGreaterThan(1);
    expect(rpHigh.vRel).toBeLessThan(C_LIGHT);
    expect(rpHigh.pRel).toBeGreaterThan(rpHigh.pClass);
    expect(deflectionTrajectory(1, 200, 4, 6).yEnd).toBeGreaterThan(0);
  });

  it("verifies solenoid, Lorentz orbit, Wien filter, Hall effect, and Helmholtz", () => {
    const sfAir = solenoidField(400, 20, 2, 0);
    const sfIron = solenoidField(400, 20, 2, 1);
    expect(sfIron.B / sfAir.B).toBeCloseTo(400, 10);

    const orb = lorentzOrbit(500, 10);
    expect(orb.r).toBeCloseTo((M_E * orb.v) / (E_CHARGE * 0.01), 10);

    const wm = massSpecState(40, 200, 300, 12);
    expect(wm.v0).toBeCloseTo(200000, 6);
    expect(wm.rNext).toBeGreaterThan(wm.r);

    const h = hallSensor(0, 2, 0.5, 1);
    expect(hallSensor(0, 2, 1, 1).mV).toBeCloseTo(2 * h.mV, 10);

    const hh = helmholtzAxis(15, 2, 1);
    expect(Math.abs(hh.devPct)).toBeLessThan(1);
  });

  it("computes induction, RL DGL, Thomson oscillation, resonance, phasors, and filters", () => {
    const ind = inductionPulse(500, 40, 120, 0.4);
    expect(ind.uInd).toBeCloseTo((500 * 40e-4 * 120e-3) / 0.4, 10);
    expect(generatorPeak(200, 50, 100, 50).uEff).toBeCloseTo(
      generatorPeak(200, 50, 100, 50).uMax / Math.SQRT2,
      10,
    );

    const si = selfInductionState(200, 2, 10);
    expect(si.uInd).toBeCloseTo(40, 10);
    const rl = rlSwitch(0, 10, 25, 500);
    expect(rl.tau).toBeCloseTo(0.02, 10);
    expect(eddyDecay(0.6, 4, 2).rate).toBe(0);

    const lc = lcOscillator(50, 10, 10, 0.25);
    expect(lc.wEl).toBeCloseTo(0, 10);
    expect(lc.wMag).toBeCloseTo(lc.wTotal, 10);
    expect(lcMechAnalogy(0.4, 40, 3).f0).toBeGreaterThan(0);
    expect(dampedOscillation(2, 0, 4).points[40].env).toBeCloseTo(4, 10);

    const res = resonanceCurve(4, 4, 0);
    expect(res.phaseDeg).toBeCloseTo(90, 5);
    const pw = phasorWave(10, 2, 90, 50);
    expect(pw.angleI - pw.angleU).toBeCloseTo(Math.PI / 2, 10);
    expect(acFilterState(0, 200, 6, 200, 100).ratio).toBeLessThan(1);
  });

  it("validates dipole, Malus, diffraction, Bragg, X-ray, spectrum, and uncertainty models", () => {
    expect(dipoleState(150, 0).lambda).toBeCloseTo(C_LIGHT / 150e6, 10);
    expect(malusLaw(0, 90, 80).iOut).toBeCloseTo(0, 10);
    expect(malusLaw(1, 90, 80).iOut).toBeCloseTo(40, 10);
    expect(emWaveState(6, 2, 0).b0).toBeCloseTo(6 / C_LIGHT, 16);

    expect(doubleSlitState(650, 0.2, 2, 1).sApproxMm).toBeCloseTo(6.5, 10);
    expect(wavePhasorSum(0.5, 3, 3).aRes).toBeCloseTo(0, 10);
    expect(gratingDiffraction(500, 1, 1).alphaDeg).toBeCloseTo(30, 5);
    expect(multiSlitIntensity(4, 90).iRel).toBeCloseTo(0, 10);
    expect(singleSlitIntensity(40, 600, 0).iRel).toBeCloseTo(1, 10);
    expect(braggReflection(200, 200, 1).thetaDeg).toBeCloseTo(30, 5);

    expect(xraySpectrum(30, 0).hasKLine).toBe(true);
    expect(emSpectrumBand(18).band).toBe("Röntgenstrahlung");
    expect(emUtilityScore([1, 1], [8, 4])).toBeCloseTo(6, 10);

    expect(rcRegressionData(40, 20, 0).tauFit).toBeCloseTo(0.8, 6);
    expect(daqSampling(10, 25, 4).nyquistOk).toBe(true);
    expect(daqSampling(10, 15, 4).nyquistOk).toBe(false);
    expect(structureUncertainty(650, 2, 80, 0.4).sMm).toBeCloseTo(16.25, 10);
  });
});

describe("slider grids across all 42 models", () => {
  const KINDS = Object.keys(MODEL_SCENARIOS) as ModelKind[];

  it("keeps every model finite on sampled parameter grids and all scenarios", () => {
    let checked = 0;
    for (const kind of KINDS) {
      const lesson = LESSONS.find((l) => l.model === kind)!;
      const params = PARAMS[kind];
      const stepsPerParam = params.length >= 4 ? 3 : 5;
      const grid = params.map((p) => {
        const total = Math.round((p.max - p.min) / p.step);
        const picks = Array.from({ length: stepsPerParam }, (_, i) =>
          Math.round((i * total) / Math.max(1, stepsPerParam - 1)),
        );
        return [...new Set(picks)].map((s) =>
          Number((p.min + s * p.step).toFixed(6)),
        );
      });
      const settings = grid.reduce<Array<Record<string, number>>>(
        (acc, vals, idx) =>
          acc.flatMap((s) => vals.map((v) => ({ ...s, [params[idx].key]: v }))),
        [{}],
      );
      for (const s of MODEL_SCENARIOS[kind]) settings.push(s.values);

      for (const values of settings.slice(0, 400)) {
        let state = initialModelState();
        for (const [k, v] of Object.entries(values)) {
          state = setModelValue(kind, state, k, v);
        }
        const resolved = modelValues(kind, state);
        for (const val of Object.values(resolved)) {
          expect(
            Number.isFinite(val),
            `${kind}:${JSON.stringify(values)}`,
          ).toBe(true);
        }
        const html = renderModel(lesson, [], state);
        expect(html).not.toContain("NaN");
        expect(html).not.toContain("undefined");
        expect(html).not.toContain("Infinity");
        checked++;
      }
      const applied = applyScenario(
        kind,
        initialModelState(),
        MODEL_SCENARIOS[kind][0].id,
      );
      expect(applied.selected).toBe(MODEL_SCENARIOS[kind][0].id);
    }
    expect(checked).toBeGreaterThan(1000);
  });
});

describe("model controls and comparisons", () => {
  it("allows only valid controls", () => {
    const s = applyScenario("efield", initialModelState(), "strong");
    expect(modelValues("efield", s).E).toBe(100);
    expect(setModelValue("efield", s, "unknown", 2)).toBe(s);
    expect(setModelValue("efield", s, "E", NaN)).toBe(s);
    expect(setModelValue("efield", s, "E", 110)).toBe(s);
    expect(setModelValue("efield", s, "E", 55)).toBe(s);
    const moved = setModelValue("efield", s, "E", 80);
    expect(moved.selected).toBe("");
    expect(modelValues("efield", moved)).toEqual({ mode: 0, q: 2, E: 80 });
    expect(recordExploration("efield", ["plate", "unknown"], "plate")).toEqual([
      "plate",
    ]);
    expect(modelReady("efield", ["plate"])).toBe(false);
  });

  for (const [kind, scenarios] of Object.entries(MODEL_SCENARIOS) as Array<
    [ModelKind, (typeof MODEL_SCENARIOS)[ModelKind]]
  >) {
    it(`${kind}: no comparison reached at the start, every one reachable and renderable`, () => {
      const lesson = LESSONS.find((l) => l.model === kind)!;
      expect(lesson).toBeDefined();
      expect(scenarios.length).toBeGreaterThanOrEqual(3);
      expect(modelReady(kind, [])).toBe(false);
      let seen: string[] = [];
      for (const scenario of scenarios) {
        expect(modelReady(kind, seen)).toBe(false);
        const state = applyScenario(kind, initialModelState(), scenario.id);
        expect(state.selected).toBe(scenario.id);
        seen = recordExploration(kind, seen, scenario.id);
        expect(Object.keys(scenario.values).sort()).toEqual(
          PARAMS[kind].map((p) => p.key).sort(),
        );
        for (const param of PARAMS[kind]) {
          const value = scenario.values[param.key];
          expect(value).toBeGreaterThanOrEqual(param.min);
          expect(value).toBeLessThanOrEqual(param.max);
          const steps = (value - param.min) / param.step;
          expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-6);
          expect(
            setModelValue(kind, initialModelState(), param.key, value).values[
              param.key
            ],
          ).toBe(value);
        }
        const html = renderModel(lesson, seen, state);
        expect(html).not.toMatch(/NaN|Infinity|undefined|>–</);
        expect(html).toContain('class="panel exploration"');
      }
      expect(modelReady(kind, seen)).toBe(true);
    });
  }

  it("requires distinct model states rather than opening the same scenario twice", () => {
    for (const scenarios of Object.values(MODEL_SCENARIOS)) {
      const states = scenarios.map((s) =>
        JSON.stringify(
          Object.entries(s.values).sort(([a], [b]) => a.localeCompare(b)),
        ),
      );
      expect(new Set(states).size).toBe(scenarios.length);
      expect(new Set(scenarios.map((s) => s.id)).size).toBe(scenarios.length);
    }
  });
});

describe("38 calculation generators across 80 seeds and two levels", () => {
  const kinds = [
    ...new Set(LESSONS.flatMap((l) => (l.calculation ? [l.calculation] : []))),
  ] as CalculationKind[];

  it("gives every calculation kind to exactly one lesson", () => {
    const used = LESSONS.flatMap((l) =>
      l.calculation ? [l.calculation] : [],
    );
    expect(used).toHaveLength(38);
    expect(new Set(used).size).toBe(38);
    expect([...used].sort()).toEqual([...kinds].sort());
  });

  it("generates distinct Level 1 and Level 2 tasks accepting rounded German and dot inputs", () => {
    expect(kinds).toHaveLength(38);
    for (const kind of kinds) {
      for (let seed = 1; seed <= 80; seed++) {
        const t1 = makeExercise(
          kind,
          createRng(seedFrom(`g1:${kind}:${seed}`)),
          1 as Level,
        );
        const t2 = makeExercise(
          kind,
          createRng(seedFrom(`g2:${kind}:${seed}`)),
          2 as Level,
        );
        expect(Number.isFinite(t1.answer), `${kind}:L1:${seed}`).toBe(true);
        expect(Number.isFinite(t2.answer), `${kind}:L2:${seed}`).toBe(true);
        expect(t1.prompt).not.toBe(t2.prompt);

        for (const t of [t1, t2]) {
          const formatted = fmt(t.answer, t.digits).replaceAll(".", "");
          expect(
            checkAnswer(t, formatted).status,
            `${kind}:${formatted}`,
          ).toBe("correct");
          expect(
            checkAnswer(t, formatted.replace(",", ".")).status,
            `${kind}:dot`,
          ).toBe("correct");
          expect(parseNumberCandidates(formatted).length).toBeGreaterThan(0);

          for (const str of [t.prompt, t.solutionHtml]) {
            expect(str, `${kind} NaN`).not.toContain("NaN");
            expect(str, `${kind} undefined`).not.toContain("undefined");
            for (const m of str.matchAll(/(?<!\d)\d+(?:\.\d+)+/g)) {
              expect(m[0], `${kind}:${str}`).toMatch(/^\d{1,3}(?:\.\d{3})+$/);
            }
          }
        }
      }
    }
  });
});
