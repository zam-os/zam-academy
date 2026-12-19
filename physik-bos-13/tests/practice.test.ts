import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
  createAttempt,
  revealSolution,
  submitAnswer,
} from "../src/exercises/attempt";
import { checkAnswer } from "../src/exercises/checker";
import {
  makeExercise,
  middleHalfProbability,
} from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import {
  applyScenario,
  initialModelState,
  MODEL_SCENARIOS,
  modelReady,
  modelValues,
  PARAMS,
  recordExploration,
  setModelValue,
} from "../src/models";
import { doubleSlitEvents, E1_BOX_NM, LABS } from "../src/models/labs";
import { URANIUM_SERIES } from "../src/models/labs-abu";
import { boundState } from "../src/models/schroedinger";
import {
  freshProgress,
  isComplete,
  parseProgress,
  writingKey,
} from "../src/storage/progress";
import { renderModelOutput } from "../src/ui/models";
import styles from "../src/styles.css?raw";

describe("Interactive models", () => {
  it.each(LESSONS)(
    "$id renders each control setting and both comparison goals are reachable",
    (lesson) => {
      const kind = lesson.model!;
      const [param] = PARAMS[kind];
      const start = initialModelState();
      let seen: string[] = [];
      for (const scenario of MODEL_SCENARIOS[kind]) {
        expect(modelReady(kind, seen)).toBe(false);
        expect(
          modelValues(kind, applyScenario(kind, start, scenario.id)),
        ).toEqual(scenario.values);
        seen = recordExploration(kind, seen, scenario.id);
      }
      expect(modelReady(kind, seen)).toBe(true);
      expect(MODEL_SCENARIOS[kind][0].values).not.toEqual(
        MODEL_SCENARIOS[kind][1].values,
      );
      expect(setModelValue(kind, start, "x", param.max + param.step)).toEqual(
        start,
      );
      expect(
        setModelValue(kind, start, "x", param.min + param.step / 2),
      ).toEqual(start);
      const count = Math.round((param.max - param.min) / param.step);
      for (let step = 0; step <= count; step++) {
        const value = Number((param.min + param.step * step).toFixed(8));
        const state = setModelValue(kind, start, "x", value);
        expect(state.values.x).toBe(value);
        const output = renderModelOutput(kind, modelValues(kind, state));
        expect(output).toContain('role="img"');
        expect(output).not.toMatch(/NaN|Infinity|undefined/);
        // One drawing and, where the lab has a diagram, one set of axes below it.
        expect(output).toContain("figure-legend");
      }
    },
  );

  it("has physical witnesses at known values", () => {
    expect(LABS["ef-beschleunigen"].readouts(200)[0][1]).toBeCloseTo(8.39, 2);
    expect(LABS["ef-filter"].readouts(200)[0][1]).toBeCloseTo(2.0, 3);
    expect(LABS["ef-lorentz"].readouts(5)[0][1]).toBeCloseTo(2.27, 2);
    expect(LABS["ef-lorentz"].readouts(5)[2][1]).toBeCloseTo(1.602, 2);
    expect(LABS["ef-beschleuniger"].readouts(4)[0][1]).toBeCloseTo(0.133, 2);
    expect(LABS["ef-ladung"].readouts(5)[0][1]).toBeCloseTo(8.011, 2);
    expect(LABS["ew-gekoppelt"].readouts(100)[0][1]).toBeCloseTo(1, 5);
    expect(LABS["ew-gekoppelt"].readouts(100)[1][1]).toBeCloseTo(90, 5);
    expect(LABS["qa-mehrdimensional"].readouts(1)[2][1]).toBe("dreifach entartet");
    expect(LABS["qa-welcher-weg"].readouts(50)[0][1]).toBeCloseTo(0.866, 3);
    expect(LABS["qa-welcher-weg"].readouts(100)[0][1]).toBe(0);
    expect(LABS["qa-roentgen"].readouts(20)[2][1]).toContain("fehlt");
    expect(LABS["qa-roentgen"].readouts(30)[2][1]).toBe("erscheint");
    // "·" is the multiplication sign of the package, so the values are listed with semicolons.
    expect(LABS["qa-potenziale"].readouts(3)[5][1]).toBe("−13,6; −3,4; −1,51");
    expect(LABS["kp-radioaktivitaet"].readouts(0)[1][1]).toBe(0);
    expect(LABS["kp-radioaktivitaet"].readouts(1)[1][1]).toBe(0);
    expect(LABS["kp-radioaktivitaet"].readouts(2)[1][1]).toBeCloseTo(0.92, 2);
    expect(LABS["ms-zeitpunkte"].readouts(0.2)[1][1]).toBeCloseTo(-18.14, 2);
    expect(LABS["ms-zeitpunkte"].readouts(1)[1][1]).toBeCloseTo(18.14, 2);
    expect(LABS["ms-rueckstellkraft"].readouts(0.5)[0][1]).toBeCloseTo(0.993, 3);
    expect(LABS["ms-pendel"].readouts(1)[0][1]).toBeCloseTo(2.006, 3);
    expect(LABS["ms-energie"].readouts(5)[0][1]).toBeCloseTo(50, 5);
    expect(LABS["mw-interferenz"].readouts(3)[3][1]).toBe("Minimum");
    expect(LABS["mw-licht"].readouts(450)[0][1]).toBeCloseTo(7.76, 2);
    expect(LABS["kp-abstand"].readouts(2)[0][1]).toBeCloseTo(2.5, 5);
    expect(LABS["qa-mehrdimensional"].readouts(2)[2][1]).toContain("nur (1,1,2)");
    expect(LABS["kp-strahlenschutz"].readouts(10)[1][1]).toBeCloseTo(200, 5);
    expect(LABS["kp-streuung"].readouts(100)[1][1]).toBeCloseTo(12.33, 1);
    expect(LABS["kp-streuung"].readouts(100)[0][1]).toBeCloseTo(100.51, 1);
    expect(LABS["ew-anwendung"].readouts(4.4)[0][1]).toBeCloseTo(0.4027, 3);
    expect(LABS["ew-energie"].readouts(90)[0][1]).toBeCloseTo(0, 5);
    expect(LABS["ew-energie"].readouts(90)[1][1]).toBeCloseTo(10, 5);
    expect(LABS["ef-bucherer"].readouts(0.6)[0][1]).toBeCloseTo(1.25, 3);
    expect(LABS["ew-dipol-interferenz"].readouts(2)[0][1]).toBeCloseTo(0, 5);
    expect(LABS["ew-lichtwelle"].readouts(0)[0][1]).toBeCloseTo(1, 5);
    expect(LABS["qa-compton"].readouts(90)[0][1]).toBeCloseTo(2.426, 2);
    expect(LABS["qa-wasserstoff"].readouts(3)[0][1]).toBeCloseTo(656, 0);
    expect(LABS["qa-potenzialtopf"].readouts(1)[0][1]).toBeCloseTo(0.376, 3);
    expect(LABS["qa-roentgen"].readouts(50)[0][1]).toBeCloseTo(24.8, 1);
    expect(LABS["kp-abschirmung"].readouts(4)[0][1]).toBeCloseTo(0.5, 5);
    expect(LABS["kp-zerfallsgesetz"].readouts(8)[0][1]).toBeCloseTo(0.5, 5);
    expect(LABS["kp-kernreaktionen"].readouts(0.04)[0][1]).toBeCloseTo(37.26, 1);
  });
});
describe("Models that compute their own data", () => {
  it("solves the Schrödinger equation for known energies", () => {
    for (const n of [1, 2, 3]) {
      expect(boundState(0, n).energy).toBeCloseTo(E1_BOX_NM * n * n, 3);
      expect(boundState(1, n).energy).toBeLessThan(boundState(0, n).energy);
      expect(boundState(2, n).energy).toBeCloseTo(n - 0.5, 3);
      expect(boundState(3, n).energy).toBeCloseTo(-13.6057 / (n * n), 2);
      for (const potential of [0, 1, 2, 3]) {
        const { psi } = boundState(potential, n);
        expect(Math.max(...psi.map(Math.abs))).toBeCloseTo(1, 6);
        const inner = psi.filter((value) => Math.abs(value) > 1e-3);
        const nodes = inner.filter(
          (value, i) => i > 0 && value * inner[i - 1] < 0,
        ).length;
        expect(nodes).toBe(n - 1);
      }
    }
    // Only the finite wall lets the wave function in.
    expect(Math.abs(boundState(1, 1).psi[600])).toBeGreaterThan(0.05);
  });

  it("integrates the middle half of the box exactly", () => {
    for (let n = 1; n <= 9; n++) {
      const steps = 20_000;
      let sum = 0;
      for (let i = 0; i < steps; i++)
        sum +=
          (2 * Math.sin(n * Math.PI * (0.25 + (0.5 * (i + 0.5)) / steps)) ** 2 *
            0.5) /
          steps;
      expect(middleHalfProbability(n), `n = ${n}`).toBeCloseTo(sum, 6);
    }
  });

  it("draws single events that follow the fringe pattern", () => {
    const events = doubleSlitEvents(400);
    expect(events).toHaveLength(400);
    const bright = events.filter(([y]) => Math.abs(y % 2) < 0.5 || Math.abs(y % 2) > 1.5);
    expect(bright.length).toBeGreaterThan(280);
  });

  it("keeps the uranium series balanced down to stable lead", () => {
    for (const [i, now] of URANIUM_SERIES.entries()) {
      if (!i) continue;
      const before = URANIUM_SERIES[i - 1];
      const alpha = now.by.startsWith("α");
      expect(before.A - now.A).toBe(alpha ? 4 : 0);
      expect(before.Z - now.Z).toBe(alpha ? 2 : -1);
    }
    expect(URANIUM_SERIES.at(-1)).toMatchObject({ symbol: "Pb", A: 206, Z: 82 });
    expect(URANIUM_SERIES.filter((x) => x.by.startsWith("α"))).toHaveLength(8);
  });
});
describe("Exercises", () => {
  it.each(LESSONS.filter((lesson) => lesson.calculation))(
    "$id generates and checks both levels over 80 seeds",
    ({ calculation }) => {
      const prompts = [new Set<string>(), new Set<string>()];
      for (let seed = 1; seed <= 80; seed++) {
        const guided = makeExercise(calculation!, createRng(seed), 1);
        const transfer = makeExercise(calculation!, createRng(seed), 2);
        expect(guided.prompt).not.toEqual(transfer.prompt);
        expect(guided.formulaHint?.length).toBeGreaterThan(4);
        expect(transfer.formulaHint).toBeUndefined();
        for (const [i, task] of [guided, transfer].entries()) {
          prompts[i].add(task.prompt);
          expect(Number.isFinite(task.answer)).toBe(true);
          const rounded = task.answer.toFixed(3);
          expect(checkAnswer(task, rounded).status).toBe("correct");
          expect(checkAnswer(task, rounded.replace(".", ",")).status).toBe(
            "correct",
          );
          expect(
            checkAnswer(
              task,
              `${task.answer + 10 * Math.max(1, Math.abs(task.answer))}`,
            ).status,
          ).toBe("wrong");
          expect(`${task.prompt} ${task.solutionHtml}`).not.toMatch(
            /NaN|Infinity|undefined|[= (]-\d/,
          );
        }
      }
      expect(prompts[0].size).toBeGreaterThanOrEqual(6);
      expect(prompts[1].size).toBeGreaterThanOrEqual(6);
    },
  );

  it("uses the requested transfer unit in every Level 2 task", () => {
    const expected: Record<string, string> = {
      "ef-beschleunigen": "km/s",
      "ef-lorentz": "10⁶ m/s",
      "ef-filter": "kV/m",
      "ef-massenspektrometer": "u",
      "ef-bucherer": "MeV/c",
      "ef-beschleuniger": "GeV/c",
      "ew-schwingkreis": "mH",
      "ew-energie": "A",
      "ew-abstrahlung": "MHz",
      "ew-dipol-interferenz": "cm",
      "ew-gitter": "nm",
      "ew-spektren": "nm",
      "qa-doppelspalt": "pm",
      "qa-elektronenbeugung": "pm",
      "qa-fotoeffekt": "nm",
      "qa-compton": "pm",
      "qa-atomanregung": "eV",
      "qa-wasserstoff": "eV",
      "qa-potenzialtopf": "%",
      "qa-mehrelektronen": "eV",
      "qa-roentgen": "°",
      "kp-kernaufbau": "MeV",
      "kp-kernreaktionen": "10⁻³ u",
      "kp-zerfallsspektren": "pm",
      "kp-zerfallsgesetz": "Tage",
      "kp-abschirmung": "mm",
      "ef-ladung": "10¹¹ C/kg",
      "ew-anwendung": "cm",
      "kp-streuung": "fm",
      "kp-strahlenschutz": "mGy",
      "ms-kenngroessen": "1/s",
      "ms-gleichungen": "m/s²",
      "ms-zeitpunkte": "s",
      "ms-rueckstellkraft": "kg",
      "ms-pendel": "cm",
      "ms-energie": "m/s",
      "mw-ausbreitung": "Hz",
      "mw-interferenz": "Hz",
      "mw-licht": "nm",
      "kp-kernenergie": "g",
      "kp-umwandlungen": "Zerfälle",
      "kp-nachweis": "%",
      "kp-abstand": "Jahre",
    };
    expect(LESSONS.filter((entry) => entry.calculation)).toHaveLength(
      Object.keys(expected).length,
    );
    for (const lesson of LESSONS.filter((entry) => entry.calculation)) {
      const kind = lesson.calculation!;
      expect(expected[kind], kind).toBeDefined();
      const task = makeExercise(kind, createRng(7), 2);
      expect(task.unit, kind).toBe(expected[kind]);
      expect(task.solutionHtml.endsWith(` ${task.unit}.`), kind).toBe(true);
    }
  });

  it("defaults to the current Technik plan and restores every stored plan", () => {
    const base = freshProgress();
    expect(base.plan).toBe("alt");
    expect(parseProgress(JSON.stringify({ ...base, plan: "neu" })).plan).toBe(
      "neu",
    );
    const abu = parseProgress(
      JSON.stringify({ ...base, plan: "abu", activeLessonId: "ef-lorentz" }),
    );
    expect(abu.plan).toBe("abu");
    // The stored lesson belongs to Technik, so the path opens at its own start.
    expect(abu.activeLessonId).toBe("ms-kenngroessen");
    expect(parseProgress(JSON.stringify({ ...base, plan: "unbekannt" })).plan).toBe(
      "alt",
    );
    expect(parseProgress(null).plan).toBe("alt");
  });

  it("persists two independent exercise counts and skips assisted results", () => {
    const lesson = LESSONS[0];
    const id = lesson.id;
    const progress = freshProgress();
    progress.quizDone.push(id);
    progress.workshopDone.push(id);
    progress.writingDone.push(writingKey(id, 1), writingKey(id, 2));
    progress.drafts[writingKey(id, 1)] = "Hier steht meine überprüfte Lösung.";
    progress.drafts[writingKey(id, 2)] =
      "Auch für Level 2 gibt es eine Lösung.";
    progress.explored[id] = MODEL_SCENARIOS[id].map((s) => s.id);
    const assisted = createAttempt(progress, lesson, 2);
    revealSolution(progress, assisted);
    expect(
      submitAnswer(progress, assisted, assisted.task.answer.toFixed(3)),
    ).toBeNull();
    for (let n = 0; n < 3; n++) {
      const attempt = createAttempt(progress, lesson, 1);
      expect(
        submitAnswer(progress, attempt, attempt.task.answer.toFixed(3))?.status,
      ).toBe("correct");
    }
    const restored = parseProgress(JSON.stringify(progress));
    expect(isComplete(restored, id, 1)).toBe(true);
    expect(isComplete(restored, id, 2)).toBe(false);
    expect(restored.exerciseSerial[writingKey(id, 2)]).toBe(1);
    expect(restored.calculationDone[writingKey(id, 2)]).toBeUndefined();
  });
});

describe("Colours", () => {
  /** WCAG contrast of two #rrggbb colours. */
  const contrast = (a: string, b: string) => {
    const luminance = (hex: string) => {
      const [r, g, bl] = [1, 3, 5].map((i) => {
        const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
    };
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  it.each(["ef", "ew", "qa", "ms", "mw", "kp"])(
    "stage %s has a readable accent in both themes",
    (stage) => {
      const blocks = [
        ...styles.matchAll(
          new RegExp(`([^}]*)\\[data-stage="${stage}"\\] \\{([^}]*)\\}`, "g"),
        ),
      ].filter((match) => match[2].includes("--accent:"));
      expect(blocks).toHaveLength(3);
      const pair = (block: string) =>
        ["accent", "accent-soft"].map(
          (name) => new RegExp(`--${name}: (#[0-9a-f]{6})`).exec(block)![1],
        );
      const [light, media, dark] = blocks.map((match) => pair(match[2]));
      expect(media).toEqual(dark);
      expect(contrast(light[0], "#ffffff")).toBeGreaterThan(4.5);
      expect(contrast(light[0], light[1])).toBeGreaterThan(4.5);
      expect(contrast(dark[0], "#161d2e")).toBeGreaterThan(4.5);
      expect(contrast(dark[0], dark[1])).toBeGreaterThan(4.5);
    },
  );
});
