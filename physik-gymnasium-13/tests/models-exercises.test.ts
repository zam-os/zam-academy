import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkAnswer, parseNumberCandidates } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { makeExercise } from "../src/exercises/generators";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { CalculationKind, Level, ModelKind } from "../src/model/types";
import {
  absorberData,
  alphaBarrier,
  applyScenario,
  bb84,
  bremsSpectrum,
  c14Age,
  calibrationState,
  chainReaction,
  chartStep,
  conservationCheck,
  dbFit,
  decayEuler,
  decaySimulation,
  decoherenceState,
  doseState,
  ebeamRing,
  ehUncertainty,
  electronLambda,
  entangledPairs,
  eraserState,
  everydayRate,
  excitation,
  finiteWell,
  franckHertzCurrent,
  gegenfeldData,
  gmState,
  H_PLANCK,
  hadron,
  HC_EV_NM,
  hydrogenLike,
  hydrogenLine,
  initialModelState,
  kclActivity,
  malusState,
  massDefect,
  MODEL_SCENARIOS,
  modelReady,
  modelValues,
  mziState,
  nucleusWell,
  optLink,
  orbitalDensity,
  orbitalState,
  PARAMS,
  pauliFilling,
  photoEffect,
  photonMomentum,
  polarMeasurement,
  probeLambda,
  qValue,
  recordExploration,
  recoilState,
  setModelValue,
  shootingSolve,
  slitExperiment,
  spectrumState,
  superposition,
  visibilityFromD,
  wavePacket,
  wellEnergyEv,
  xrdRings,
} from "../src/models";
import { renderModel } from "../src/ui/models";

describe("quantum objects: limiting cases and known values", () => {
  it("reproduces electron diffraction, de Broglie and the photon relations", () => {
    // λ = 1,226 nm / √(U/V) for slow electrons
    expect(electronLambda(100) * 1e9).toBeCloseTo(0.1226, 3);
    const r4 = ebeamRing(4, 0);
    expect(r4.lambdaPm).toBeCloseTo(19.39, 1);
    expect(r4.rMm).toBeCloseTo(12.33, 1);
    expect(ebeamRing(6, 0).rMm).toBeLessThan(r4.rMm);
    expect(ebeamRing(4, 1).rMm).toBeGreaterThan(r4.rMm);
    expect(dbFit(0, 0.5, 0).h).toBeCloseTo(H_PLANCK, 37);
    expect(Math.abs(dbFit(5, 2, 0).devPct)).toBeLessThan(5);
    const ph = photonMomentum(1e-10);
    expect(ph.p).toBeCloseTo(6.626e-24, 26);
    expect(ph.eEv).toBeCloseTo(12398, -1);
    const br = bremsSpectrum(25, 0);
    expect(br.lambdaMinPm).toBeCloseTo(49.59, 1);
    expect(br.hFromData).toBeCloseTo(H_PLANCK, 37);
    expect(bremsSpectrum(15, 0).lines).toBe(false);
    expect(bremsSpectrum(15, 1).lines).toBe(true);
  });

  it("shows interference only without path information", () => {
    const both = slitExperiment(3, 0);
    const one = slitExperiment(3, 1);
    const which = slitExperiment(3, 2);
    expect(both.hits).toHaveLength(10000);
    expect(both.visibility).toBeGreaterThan(0.6);
    expect(one.visibility).toBeLessThan(0.3);
    expect(which.visibility).toBeLessThan(0.3);
    expect(slitExperiment(0, 0).fringes).toBe(false);
    const mzi = mziState(0, 0, 2);
    expect(mzi.p1).toBeCloseTo(1, 12);
    expect(mzi.c2).toBe(0);
    expect(mziState(180, 0, 2).c1).toBe(0);
    const blocked = mziState(0, 1, 2);
    expect(blocked.p1 + blocked.p2).toBeCloseTo(0.5, 12);
    expect(Math.abs(blocked.c1 - 250)).toBeLessThan(60);
  });

  it("follows Einstein's photoelectric equation independent of intensity", () => {
    const a = photoEffect(7, 0, 1);
    const b = photoEffect(7, 0, 5);
    expect(a.ekin).toBeCloseTo(b.ekin, 12);
    expect(b.current).toBe(5 * a.current);
    expect(a.ekin).toBeCloseTo((H_PLANCK * 7e14) / 1.602176634e-19 - 1.94, 10);
    expect(photoEffect(4, 0, 5).emits).toBe(false);
    expect(photoEffect(7, 2, 5).emits).toBe(false);
  });

  it("adds amplitudes, not probabilities, and keeps complementarity", () => {
    expect(superposition(1, 0).quantum).toBeCloseTo(4, 12);
    expect(superposition(1, 180).quantum).toBeCloseTo(0, 12);
    expect(superposition(1, 90).interference).toBeCloseTo(0, 12);
    expect(visibilityFromD(0)).toBe(1);
    expect(visibilityFromD(1)).toBe(0);
    expect(visibilityFromD(0.6)).toBeCloseTo(0.8, 12);
    expect(polarMeasurement(0, 90, 2).passed).toBe(0);
    expect(polarMeasurement(30, 30, 2).passed).toBe(1000);
    expect(Math.abs(polarMeasurement(0, 45, 2).passed - 500)).toBeLessThan(60);
    expect(entangledPairs(0, 0, 2).matches).toBe(1000);
    expect(entangledPairs(0, 90, 2).matches).toBe(0);
    expect(Math.abs(entangledPairs(0, 45, 2).aliceUp - 500)).toBeLessThan(60);
  });

  it("meets the Heisenberg bound with a Gaussian packet and erases path information", () => {
    const wp = wavePacket(2, 15);
    expect(wp.product).toBeCloseTo(wp.bound, 40);
    expect(wavePacket(1, 1).dx).toBe(Infinity);
    expect(eraserState(0, 0, 0).p1).toBeCloseTo(1, 12);
    expect(eraserState(1, 0, 0).visibility).toBeCloseTo(0, 12);
    expect(eraserState(1, 45, 0).visibility).toBeCloseTo(1, 12);
    expect(eraserState(1, 45, 180).p1).toBeCloseTo(0, 12);
    expect(decoherenceState(1, 0).lambda * 1e12).toBeCloseTo(2.77, 1);
    expect(decoherenceState(2, 12).visibility).toBeCloseTo(0, 12);
    expect(bb84(100, 1).qber).toBeCloseTo(0.25, 12);
    expect(bb84(0, 1).errors).toBe(0);
  });
});

describe("atomic model: wells, orbitals, spectra", () => {
  it("scales the infinite well with n² and 1/L² and finds eigenvalues by shooting", () => {
    expect(wellEnergyEv(1, 1)).toBeCloseTo(0.376, 3);
    expect(wellEnergyEv(3, 1) / wellEnergyEv(1, 1)).toBeCloseTo(9, 10);
    expect(wellEnergyEv(1, 0.5) / wellEnergyEv(1, 1)).toBeCloseTo(4, 10);
    expect(shootingSolve(1).ok).toBe(true);
    expect(shootingSolve(4).ok).toBe(true);
    expect(shootingSolve(9).ok).toBe(true);
    expect(shootingSolve(2.5).ok).toBe(false);
    expect(shootingSolve(0.75).ok).toBe(false);
  });

  it("puts finite-well levels below the infinite well and tunnels less through thicker walls", () => {
    for (const [v0, l] of [
      [2, 0.5],
      [10, 0.5],
      [20, 1],
    ]) {
      const fw = finiteWell(v0, l, 0.2);
      expect(fw.count).toBeGreaterThan(0);
      expect(fw.e1).toBeLessThan(fw.eInf);
      expect(fw.e1).toBeGreaterThan(0);
      for (const e of fw.energies) expect(e).toBeLessThan(v0);
    }
    expect(finiteWell(6, 0.5, 0.1).tunnel).toBeGreaterThan(
      finiteWell(6, 0.5, 0.5).tunnel,
    );
    expect(finiteWell(20, 0.5, 0.2).count).toBeGreaterThan(
      finiteWell(2, 0.5, 0.2).count,
    );
  });

  it("knows quantum number rules, node counts and orbital symmetry", () => {
    expect(orbitalState(2, 2, 0).valid).toBe(false);
    expect(orbitalState(3, 2, -3).valid).toBe(false);
    const d3 = orbitalState(3, 2, 0);
    expect(d3.radialNodes + d3.angularNodes).toBe(2);
    expect(orbitalState(4, 0, 0).shellStates).toBe(32);
    // p orbital: zero density in its nodal plane z = 0, symmetric in z
    expect(orbitalDensity(2, 1, 0, 1, 0)).toBeCloseTo(0, 12);
    expect(orbitalDensity(2, 1, 0, 0, 2)).toBeCloseTo(
      orbitalDensity(2, 1, 0, 0, -2),
      12,
    );
    // 2s has a radial node at r = 2 Bohr radii
    expect(orbitalDensity(2, 0, 0, 2, 0)).toBeCloseTo(0, 12);
  });

  it("reproduces the hydrogen lines, hydrogen-like ions and Moseley", () => {
    expect(hydrogenLine(3, 2).lambdaNm).toBeCloseTo(656.1, 0);
    expect(hydrogenLine(4, 2).lambdaNm).toBeCloseTo(486.0, 0);
    expect(hydrogenLine(2, 1).lambdaNm).toBeCloseTo(121.5, 0);
    expect(hydrogenLine(2, 3).valid).toBe(false);
    expect(hydrogenLine(7, 2).limitNm).toBeCloseTo(364.6, 0);
    expect(hydrogenLike(2, 0).lambdaNm).toBeCloseTo(30.4, 1);
    expect(hydrogenLike(29, 1).lambdaNm * 1000).toBeCloseTo(155, 0);
    expect(hydrogenLike(1, 1).dE).toBe(0);
  });

  it("separates photon absorption from electron impact and fills shells by Pauli", () => {
    expect(excitation(1, 4.9, 0).excited).toBe(true);
    expect(excitation(1, 5.5, 0).excited).toBe(false);
    const hit = excitation(1, 5.5, 1);
    expect(hit.excited).toBe(true);
    expect(hit.rest).toBeCloseTo(0.6, 10);
    expect(excitation(0, 13.8, 0).ionised).toBe(true);
    expect(pauliFilling(10).config).toBe("1s2 2s2 2p6");
    expect(pauliFilling(11).valence).toBe(1);
    expect(pauliFilling(18).closed).toBe(true);
    expect(pauliFilling(6).closed).toBe(false);
  });

  it("drops the Franck-Hertz current right after multiples of 4,9 V", () => {
    for (const k of [1, 2, 3]) {
      const before = franckHertzCurrent(k * 4.9 - 0.05, 0.5);
      const after = franckHertzCurrent(k * 4.9 + 0.5, 0.5);
      expect(after, `k=${k}`).toBeLessThan(before);
    }
    expect(franckHertzCurrent(0.4, 0.5)).toBe(0);
  });
});

describe("structure, nuclei and radioactivity", () => {
  it("uses relativistic probe wavelengths and quark counting", () => {
    expect(probeLambda(0, 12398.4) * 1e10).toBeCloseTo(1, 3);
    expect(probeLambda(1, 1e9) * 1e15).toBeCloseTo(1.24, 2);
    expect(probeLambda(1, 1e4) * 1e12).toBeCloseTo(12.2, 1);
    expect(hadron(0, 0, 1)).toMatchObject({ charge: 1, baryon: 1, kind: "Baryon", name: "Proton p" });
    expect(hadron(0, 1, 1)).toMatchObject({ charge: 0, name: "Neutron n" });
    expect(hadron(0, 4, 6)).toMatchObject({ charge: 1, baryon: 0, kind: "Meson" });
    expect(hadron(0, 0, 6).kind).toBe("kein beobachtbares Hadron");
    const rings = xrdRings(0, 400);
    expect(rings[0].d).toBe(400);
    expect(rings[3].d).toBe(200);
    expect(rings.every((r, i) => i === 0 || (r.twoTheta ?? 0) > (rings[i - 1].twoTheta ?? 0))).toBe(true);
  });

  it("computes binding energies and Q-values from atomic masses", () => {
    expect(massDefect(2, 2, 4.002603).eb).toBeCloseTo(28.3, 1);
    expect(massDefect(26, 30, 55.934936).perNucleon).toBeCloseTo(8.79, 2);
    expect(qValue(0).q).toBeCloseTo(4.871, 2);
    expect(qValue(1).q).toBeCloseTo(0.156, 2);
    expect(qValue(2).q).toBeCloseTo(0.633, 2);
    expect(qValue(3).q).toBeCloseTo(17.59, 1);
    expect(qValue(4).q).toBeCloseTo(173.3, 0);
    const ra = recoilState(0, 4.871, 0, 226);
    expect(ra.eAlpha).toBeCloseTo(4.785, 2);
    expect(ra.eAlpha + ra.eRecoil).toBeCloseTo(4.871, 10);
    expect(recoilState(1, 10, 3.5, 12).excitation).toBeCloseTo(4.389, 2);
    expect(recoilState(1, 4, 3.5, 12).possible).toBe(false);
  });

  it("predicts β decay modes of the nucleus model for known nuclides", () => {
    const known: Array<[number, number, string]> = [
      [10, 10, "stabil"], // Ne-20
      [11, 12, "stabil"], // Na-23
      [11, 13, "β⁻"], // Na-24
      [11, 11, "β⁺"], // Na-22
      [12, 12, "stabil"], // Mg-24
      [13, 14, "stabil"], // Al-27
      [26, 30, "stabil"], // Fe-56
      [27, 33, "β⁻"], // Co-60
    ];
    for (const [z, n, verdict] of known) {
      expect(nucleusWell(z, n).verdict, `Z=${z} N=${n}`).toBe(verdict);
    }
    for (const sc of MODEL_SCENARIOS.nucleuswell) {
      expect(["stabil", "β⁻", "β⁺"]).toContain(nucleusWell(sc.values.Z, sc.values.N).verdict);
    }
  });

  it("models tunnelling barriers, spectra, decay series and conservation laws", () => {
    const u = alphaBarrier(90, 4.2);
    expect(u.eC).toBeGreaterThan(25);
    expect(u.width).toBeGreaterThan(alphaBarrier(82, 8.8).width);
    expect(spectrumState(1, 0.2).neutrino).toBeCloseTo(0.314, 10);
    expect(spectrumState(2, 1.33).line).toBe(1.333);
    expect(spectrumState(0, 3).line).toBeNull();
    const end = chartStep(14);
    expect([end.alphas, end.betas]).toEqual([8, 6]);
    expect(end.name).toBe("Pb-206");
    expect(conservationCheck(0).allowed).toBe(true);
    expect(conservationCheck(1).lepton).toBe(false);
    expect(conservationCheck(2).energy).toBe(false);
    expect(conservationCheck(3).baryon).toBe(false);
    expect(conservationCheck(4).allowed).toBe(true);
    expect(conservationCheck(5).allowed).toBe(true);
  });

  it("counts, decays, doses and chains correctly", () => {
    expect(gmState(500, 1000).measured).toBeCloseTo(1000 / 1.1, 8);
    expect(gmState(250, 1000).measured).toBe(0);
    expect(gmState(650, 1000).discharge).toBe(true);
    const d = decaySimulation(2, 30, 60);
    expect(d.theory).toBeCloseTo(2500, 8);
    expect(Math.abs(d.sim - d.theory)).toBeLessThan(4 * Math.sqrt(d.theory));
    expect(decayEuler(0.1, 0.5).tau).toBe(10);
    expect(Math.abs(decayEuler(0.1, 0.5).errorPct)).toBeLessThan(
      Math.abs(decayEuler(0.1, 5).errorPct),
    );
    expect(c14Age(25).age).toBeCloseTo(11460, 6);
    expect(doseState(200, 1, 1, 0).rate / doseState(200, 2, 1, 0).rate).toBeCloseTo(4, 10);
    expect(doseState(200, 1, 1, 0).rate / doseState(200, 1, 1, 2).rate).toBeCloseTo(4, 10);
    expect(chainReaction(1, 30).n).toBeCloseTo(1000, 8);
    expect(chainReaction(0.95, 30).state).toBe("unterkritisch");
    expect(chainReaction(1.05, 30).n).toBeGreaterThan(4000);
  });
});

describe("experimental methods", () => {
  it("evaluates Malus, light links, uncertainties, regression and calibration", () => {
    expect(malusState(90, 0).ideal).toBeCloseTo(0, 10);
    expect(malusState(60, 0).ideal).toBeCloseTo(25, 10);
    expect(optLink(10, 20, 0).clipped).toBe(true);
    expect(optLink(20, 10, 1).channels).toBe(2);
    const eh = ehUncertainty(5, 0.5, 2);
    expect(eh.h / H_PLANCK).toBeGreaterThan(0.98);
    expect(eh.h / H_PLANCK).toBeLessThan(1.02);
    expect(eh.relU).toBeCloseTo(0.01, 12);
    const ideal = gegenfeldData(0, 0, 0);
    expect(ideal.h).toBeCloseTo(H_PLANCK, 38);
    expect(ideal.wFit).toBeCloseTo(1.94, 8);
    const shifted = gegenfeldData(0, 0.4, 0);
    expect(shifted.h).toBeCloseTo(H_PLANCK, 38);
    expect(shifted.wFit).toBeCloseTo(1.54, 8);
    const inside = calibrationState(95, 0);
    const outside = calibrationState(130, 0);
    expect(inside.inside).toBe(true);
    expect(outside.inside).toBe(false);
    expect(Math.abs(outside.dev)).toBeGreaterThan(Math.abs(inside.dev));
    expect(Math.abs(calibrationState(130, 1).dev)).toBeLessThan(Math.abs(outside.dev));
    expect(absorberData(0, 1, 20).net).toBeCloseTo(600 * Math.exp(-1.2), 8);
    expect(absorberData(0, 0, 20).half).toBeCloseTo(Math.LN2 / 1.2, 12);
    expect(everydayRate(0, 0).net).toBe(0);
    expect(everydayRate(2, 3).net).toBeLessThan(everydayRate(2, 1).net);
    expect(kclActivity(1).activity).toBeCloseTo(16.6, 0);
    expect(HC_EV_NM).toBeCloseTo(1239.84, 1);
  });
});

describe("slider grids across all 50 models", () => {
  const KINDS = Object.keys(MODEL_SCENARIOS) as ModelKind[];

  it("keeps every model finite on sampled parameter grids and all scenarios", () => {
    expect(KINDS).toHaveLength(50);
    let checked = 0;
    for (const kind of KINDS) {
      const lesson = LESSONS.find((l) => l.model === kind)!;
      const params = PARAMS[kind];
      const stepsPerParam = params.length >= 4 ? 3 : params.length === 3 ? 4 : 6;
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
        expect(html, `${kind}:${JSON.stringify(values)}`).not.toContain("NaN");
        expect(html, `${kind}:${JSON.stringify(values)}`).not.toContain("undefined");
        expect(html, `${kind}:${JSON.stringify(values)}`).not.toContain("Infinity");
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(1000);
  });
});

describe("model controls and comparisons", () => {
  it("allows only valid controls", () => {
    const s = applyScenario("well", initialModelState(), "third");
    expect(modelValues("well", s).n).toBe(3);
    expect(setModelValue("well", s, "unknown", 2)).toBe(s);
    expect(setModelValue("well", s, "L", NaN)).toBe(s);
    expect(setModelValue("well", s, "L", 2.5)).toBe(s);
    expect(setModelValue("well", s, "L", 0.55)).toBe(s);
    const moved = setModelValue("well", s, "L", 0.8);
    expect(moved.selected).toBe("");
    expect(modelValues("well", moved)).toEqual({ L: 0.8, n: 3 });
    expect(recordExploration("well", ["ground", "unknown"], "ground")).toEqual([
      "ground",
    ]);
    expect(modelReady("well", ["ground"])).toBe(false);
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

describe("47 calculation generators across 80 seeds and two levels", () => {
  const kinds = [
    ...new Set(LESSONS.flatMap((l) => (l.calculation ? [l.calculation] : []))),
  ] as CalculationKind[];

  it("gives every calculation kind to exactly one lesson", () => {
    const used = LESSONS.flatMap((l) =>
      l.calculation ? [l.calculation] : [],
    );
    expect(used).toHaveLength(47);
    expect(new Set(used).size).toBe(47);
    expect([...used].sort()).toEqual([...kinds].sort());
    for (const l of LESSONS) {
      if (l.calculation) expect(l.calculation).toBe(l.model);
    }
  });

  it("generates distinct Level 1 and Level 2 tasks accepting rounded German and dot inputs", () => {
    expect(kinds).toHaveLength(47);
    for (const kind of kinds) {
      const prompts = new Set<string>();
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
        prompts.add(t1.prompt);
        expect(Number.isFinite(t1.answer), `${kind}:L1:${seed}`).toBe(true);
        expect(Number.isFinite(t2.answer), `${kind}:L2:${seed}`).toBe(true);
        expect(t1.answer, `${kind}:L1:${seed}`).toBeGreaterThan(0);
        expect(t2.answer, `${kind}:L2:${seed}`).toBeGreaterThan(0);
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
          // the rounded answer must still carry information
          expect(Number(formatted.replace(",", ".")), `${kind}:${t.prompt}`).toBeGreaterThan(0);

          for (const str of [t.prompt, t.solutionHtml, t.formulaHint ?? ""]) {
            expect(str, `${kind} NaN`).not.toContain("NaN");
            expect(str, `${kind} undefined`).not.toContain("undefined");
            expect(str, `${kind} Infinity`).not.toContain("Infinity");
            expect(str, `${kind} ASCII minus`).not.toMatch(/[\s(=^]-\d/);
            for (const m of str.matchAll(/(?<!\d)\d+(?:\.\d+)+/g)) {
              expect(m[0], `${kind}:${str}`).toMatch(/^\d{1,3}(?:\.\d{3})+$/);
            }
          }
        }
      }
      expect(prompts.size, kind).toBeGreaterThanOrEqual(3);
    }
  });
});
