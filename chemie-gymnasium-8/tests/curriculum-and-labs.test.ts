import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import {
  alkaneCombustion,
  alkaneFormula,
  alkaneMolarMass,
  ANIONS,
  binaryMoleculeFormula,
  binaryNonmetalName,
  BOND_REACTIONS,
  calorimeterDeltaT,
  CATIONS,
  co2ForEnergy,
  co2PerKg,
  detectedSpecies,
  displayMass,
  EQUATION_REACTIONS,
  formulaMass,
  FUELS,
  GAS_REACTIONS,
  gasMass,
  gasReactionResult,
  heatingCurveTemp,
  INDICATOR_SAMPLES,
  indicatorGroup,
  ION_REAGENTS,
  ION_SAMPLES,
  ION_TABLE,
  lindeFractionation,
  MASS_SPEC_SAMPLES,
  mixtureKind,
  molarMassFromParticleMassE24,
  PARTICLE_SPECIES,
  PHASE_SUBSTANCES,
  PSE,
  saltFormula,
  saltName,
  saltRatio,
  SEPARATION_METHODS,
  SEPARATION_MIXTURES,
  STOICH_REACTIONS,
  stateOfMatter,
  sub,
  WEIGH_GASES,
  weighedGasMass,
  weighedRatio,
} from "../src/chemistry/model";
import {
  ALL_LESSONS,
  continuationLesson,
  findLessonById,
  lessonsForTrack,
  nextLesson,
  previousLesson,
  STAGES,
  stageNumberForTrack,
} from "../src/curriculum/index";
import { round } from "../src/exercises/format";
import { quizOrder } from "../src/exercises/quiz-order";
import { EXPERIMENTS, experimentWitness, lindeAirTemp, MODEL_BENCH } from "../src/lab/definitions";
import {
  applyAction,
  clampParam,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
  withChanges,
} from "../src/lab/engine";
import { labView } from "../src/lab/visuals";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { LESSON_IDS } from "./lesson-ids";

function must<T>(value: T | undefined | null, label = "expected value"): T {
  if (value === undefined || value === null) throw new Error(label);
  return value;
}

/** Visible text of an HTML string. */
const visible = (html: string) => html.replace(/<[^>]+>/g, " ");

describe("LehrplanPLUS Bayern Chemie 8 Gymnasium (NTG) curriculum", () => {
  it("pins all 39 stable lesson ids across four stages with distinct accents and labs", () => {
    expect(STAGES).toHaveLength(4);
    expect(STAGES.map((stage) => stage.lehrplanLabel)).toEqual([
      "C8 LB 1 (NTG)",
      "C8 LB 2 (NTG)",
      "C8 LB 3 (NTG)",
      "C8 LB 4 (NTG)",
    ]);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(4);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual([...LESSON_IDS]);
    expect(lessonsForTrack("NTG")).toHaveLength(39);
    expect(lessonsForTrack("alle")).toHaveLength(39);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(39);
    for (const stage of STAGES) {
      for (const lesson of stage.lessons) expect(lesson.bindings.NTG, lesson.id).toBe(stage.stageNumber);
    }
  });

  it("ships complete explanations, quick checks, formulas, labs and exercise generators on every lesson", () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.tracks).toEqual(["NTG"]);
      expect(lesson.lehrplan).toMatch(/^C8 LB [1-4] \(NTG\)( · mit Profilbereich)?$/);
      expect(lesson.explanationHtml.length, lesson.id).toBeGreaterThan(400);
      expect(lesson.explanationHtml, lesson.id).toContain('class="example"');
      expect(lesson.explanationHtml, lesson.id).not.toMatch(/https?:\/\/|youtube|vimeo|<iframe/i);
      expect(lesson.formulas.length, lesson.id).toBeGreaterThanOrEqual(3);
      // quantities are escaped plain text in the Formelsammlung, so no markup may sit there
      for (const f of lesson.formulas) {
        expect(f.quantities, `${lesson.id}: ${f.name}`).not.toMatch(/[<>]/);
        expect(f.name, lesson.id).not.toMatch(/[<>]/);
      }
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(lesson.lab.goals.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.quiz.options.length, lesson.id).toBe(2);
      expect(lesson.requiredCorrect).toBe(3);
      const order = quizOrder(lesson);
      expect([...order].sort((a, b) => a - b)).toEqual(lesson.quiz.options.map((_, i) => i));
    }
  });

  it("writes German school conventions: decimal comma, real minus sign, no hype", () => {
    for (const lesson of ALL_LESSONS) {
      const texts = [
        visible(lesson.explanationHtml),
        lesson.whyItMatters,
        lesson.subtitle,
        lesson.quiz.question,
        ...lesson.quiz.options,
        lesson.quiz.explanation,
        ...lesson.formulas.flatMap((f) => [visible(f.html), f.quantities]),
      ];
      for (const text of texts) {
        expect(text, `${lesson.id}: decimal point`).not.toMatch(/\d\.\d/);
        expect(text, `${lesson.id}: ASCII minus before a number`).not.toMatch(/(^|[\s(=:])-\d/);
        expect(text, `${lesson.id}: undefined`).not.toMatch(/undefined|NaN/);
      }
    }
  });

  it("maps all 32 verbatim Kompetenzerwartungen and 48 contents of Chemie 8 (NTG) without gaps", () => {
    expect(coverage.curriculum).toBe("https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/chemie");
    expect(coverage.curriculum_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.rows).toHaveLength(32);
    expect(coverage.rows.map((row) => row.lb)).toEqual([
      ...Array(11).fill(1),
      ...Array(5).fill(2),
      ...Array(8).fill(3),
      ...Array(8).fill(4),
    ]);
    expect(coverage.contents).toHaveLength(48);
    expect(coverage.contents.filter((row) => row.profil)).toHaveLength(10);
    expect(coverage.profile_suggestions).toHaveLength(3);
    expect(coverage.optional_lessons).toEqual([]);
    const seen = new Set<string>();
    for (const row of coverage.rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(30);
      expect(seen.has(row.competence), `duplicate: ${row.competence}`).toBe(false);
      seen.add(row.competence);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = must(findLessonById(id)?.lesson, id);
        if (row.lb >= 2) expect(lesson.bindings.NTG, `${id} serves LB ${row.lb}`).toBe(row.lb);
      }
    }
    for (const row of coverage.contents) {
      expect(row.content.startsWith("Profil:")).toBe(row.profil);
      for (const id of row.lessons) {
        const lesson = must(findLessonById(id)?.lesson, id);
        if (row.lb >= 2) expect(lesson.bindings.NTG, `${id} serves LB ${row.lb}`).toBe(row.lb);
        if (row.profil) expect(lesson.lehrplan, `${id} names its Profil content`).toContain("Profilbereich");
      }
    }
    for (const lesson of ALL_LESSONS) {
      expect(
        coverage.rows.some((row) => row.lessons.includes(lesson.id)),
        `${lesson.id} covers at least one competence`,
      ).toBe(true);
    }
  });

  it("navigates cleanly and resolves canonical deep links", () => {
    expect(previousLesson("gefahrstoffe", "NTG")).toBeUndefined();
    expect(nextLesson("gefahrstoffe", "NTG")?.id).toBe("erkenntnisweg");
    expect(previousLesson("erkenntnisweg", "NTG")?.id).toBe("gefahrstoffe");
    expect(nextLesson("kern-huelle", "NTG")).toBeUndefined();
    expect(continuationLesson("unknown-id", "NTG").id).toBe("gefahrstoffe");
    expect(stageNumberForTrack("verbindungen", "NTG")).toBe(4);
    expect(stageNumberForTrack("unknown", "NTG")).toBeUndefined();
    for (const id of LESSON_IDS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash).lessonId).toBe(id);
    }
    expect(parseTrainingDeepLink("#lesson=ionennachweise&level=2")).toEqual({ lessonId: "ionennachweise", level: 2 });
    expect(parseTrainingDeepLink("#lesson=<script>&level=9")).toEqual({});
  });
});

describe("Chemie 8 domain models: scientific invariants", () => {
  it("distinguishes pure-water plateau, salt-solution boiling range, sublimation and Linde liquefaction", () => {
    expect(heatingCurveTemp(0, 6)).toBe(100);
    expect(heatingCurveTemp(0, 10)).toBe(100);
    expect(heatingCurveTemp(15, 10)).toBeGreaterThan(heatingCurveTemp(15, 7));
    const water = PHASE_SUBSTANCES[0];
    const iodine = PHASE_SUBSTANCES[2];
    expect(stateOfMatter(water, -5)).toBe("fest");
    expect(stateOfMatter(water, 25)).toBe("flüssig");
    expect(stateOfMatter(water, 120)).toBe("gasförmig");
    expect(stateOfMatter(iodine, 100)).toBe("fest");
    expect(stateOfMatter(iodine, 120)).toBe("gasförmig");
    expect(lindeFractionation(-200)).toMatchObject({ n2: "flüssig", ar: "flüssig", o2: "flüssig" });
    expect(lindeFractionation(-190)).toMatchObject({ n2: "gasförmig", ar: "flüssig", o2: "flüssig" });
    expect(lindeFractionation(-184)).toMatchObject({ n2: "gasförmig", ar: "gasförmig", o2: "flüssig" });
    for (let k = 1; k <= 6; k++) expect(lindeAirTemp(k)).toBeLessThan(lindeAirTemp(k - 1));
    expect(lindeAirTemp(6)).toBeLessThanOrEqual(-194);
  });

  it("names every mixture kind of the curriculum and separates each mixture by exactly one method", () => {
    const names = new Set<string>();
    for (const d of ["fest", "flüssig", "gasförmig"] as const)
      for (const m of ["fest", "flüssig", "gasförmig"] as const)
        for (const h of [true, false]) {
          const kind = mixtureKind(d, m, h);
          if (kind) names.add(kind.name.split(" (")[0]);
        }
    for (const name of ["Legierung", "Gasgemisch", "Lösung", "Suspension", "Emulsion", "Rauch", "Nebel", "Schaum", "Gemenge"]) {
      expect(names.has(name), name).toBe(true);
    }
    expect(mixtureKind("gasförmig", "gasförmig", false)).toBeNull();
    expect(new Set(SEPARATION_MIXTURES.map((m) => m.method)).size).toBe(SEPARATION_METHODS.length);
    expect(SEPARATION_METHODS.map((m) => m.name)).toEqual(
      expect.arrayContaining(["Destillation", "Papierchromatographie", "Extraktion"]),
    );
  });

  it("rounds masses to the balance and classifies indicator colours", () => {
    expect(displayMass(0.35, 1)).toBe(0);
    expect(displayMass(0.35, 0.1)).toBe(0.4);
    expect(displayMass(1.75, 0.01)).toBe(1.75);
    expect(INDICATOR_SAMPLES.map((s) => indicatorGroup(s.kind))).toEqual(["sauer", "sauer", "neutral", "basisch", "basisch", "basisch"]);
  });

  it("computes gas laws, atomic masses and mass spectra consistently", () => {
    for (const rx of GAS_REACTIONS) {
      const [a, b, p] = rx.ratio;
      const r = gasReactionResult(rx, 10 * a, 10 * b);
      expect(r).toMatchObject({ product: 10 * p, leftA: 0, leftB: 0 });
    }
    expect(gasReactionResult(GAS_REACTIONS[1], 40, 40)).toMatchObject({ product: 40, leftA: 0, leftB: 20 });
    expect(gasMass(22400, 32)).toBeCloseTo(32, 6);
    expect(gasMass(500, 71) / gasMass(500, 2)).toBeCloseTo(35.5, 6);
    // the shown masses alone give the relative molecular mass to one decimal, at every volume
    for (const gas of WEIGH_GASES) {
      for (let vol = 100; vol <= 1000; vol += 50) {
        expect(weighedRatio(vol, gas.M) * 2, `${gas.formula} ${vol} ml`).toBeCloseTo(gas.M, 6);
        expect(round(weighedGasMass(vol, gas.M) / weighedGasMass(vol, 2), 1)).toBe(weighedRatio(vol, gas.M));
      }
    }
    for (const sample of MASS_SPEC_SAMPLES) {
      for (const sp of sample.species) {
        const hits = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10].filter((b) => detectedSpecies(sample, b)?.mass === sp.mass);
        expect(hits, `${sample.name} ${sp.formula}`).toHaveLength(1);
      }
    }
    expect(PSE.filter((e) => e.kind === "Halbmetall").map((e) => e.symbol)).toEqual(["B", "Si", "Ge"]);
    for (const sp of PARTICLE_SPECIES) expect(molarMassFromParticleMassE24(sp.massE24g)).toBeCloseTo(sp.molarMass, 0);
    expect(formulaMass("C₃H₈")).toBe(44);
    expect(formulaMass("NH₄")).toBe(18);
    expect(formulaMass("SO₄")).toBe(96.1);
  });

  it("balances every equation, stoichiometric reaction and alkane combustion", () => {
    for (const r of EQUATION_REACTIONS) {
      const [a, b, c] = r.target;
      for (const at of r.atoms) expect(a * at.counts[0] + b * at.counts[1], `${r.title} ${at.symbol}`).toBe(c * at.counts[2]);
    }
    const counts = (side: string) => {
      const total: Record<string, number> = {};
      for (const term of side.split(" + ")) {
        const m = must(term.match(/^(\d+ )?(.+)$/));
        const k = m[1] ? Number(m[1]) : 1;
        const plain = m[2].replace(/[₀-₉]/g, (ch) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(ch)));
        for (const [, el, n] of plain.matchAll(/([A-Z][a-z]?)(\d*)/g)) total[el] = (total[el] ?? 0) + k * (n ? Number(n) : 1);
      }
      return total;
    };
    for (const r of STOICH_REACTIONS) {
      const [left, right] = r.equation.split(" → ");
      expect(counts(left), r.equation).toEqual(counts(right));
      expect(formulaMass(r.eduktFormula)).toBeCloseTo(r.eduktM, 0);
      expect(formulaMass(r.produktFormula)).toBeCloseTo(r.produktM, 0);
    }
    for (let n = 1; n <= 10; n++) {
      expect(alkaneMolarMass(n)).toBe(14 * n + 2);
      for (const o of [0, 1, 2]) {
        const [left, right] = alkaneCombustion(n, o).equation.split(" → ");
        expect(counts(left), `${alkaneFormula(n)} ${o}`).toEqual(counts(right));
      }
    }
    expect(alkaneCombustion(3, 2).equation).toBe("C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O");
    expect(alkaneCombustion(3, 1).mainCarbonProduct).toContain("Kohlenstoffmonooxid");
  });

  it("names binary molecules and salts as the LehrplanPLUS does", () => {
    expect(sub(2)).toBe("₂");
    expect(binaryMoleculeFormula("N", 2, "O", 4)).toBe("N₂O₄");
    expect(binaryNonmetalName("Kohlenstoff", 1, "oxid", 1)).toBe("Kohlenstoffmonooxid");
    expect(binaryNonmetalName("Kohlenstoff", 1, "oxid", 2)).toBe("Kohlenstoffdioxid");
    expect(binaryNonmetalName("Stickstoff", 2, "oxid", 5)).toBe("Distickstoffpentaoxid");
    expect(binaryNonmetalName("Schwefel", 1, "fluorid", 6)).toBe("Schwefelhexafluorid");
    const ion = (list: typeof CATIONS, name: string) => must(list.find((i) => i.name === name), name);
    expect(saltFormula(ion(CATIONS, "Aluminium-Ion"), ion(ANIONS, "Oxid-Ion"))).toBe("Al₂O₃");
    expect(saltFormula(ion(CATIONS, "Calcium-Ion"), ion(ANIONS, "Nitrat-Ion"))).toBe("Ca(NO₃)₂");
    expect(saltFormula(ion(CATIONS, "Aluminium-Ion"), ion(ANIONS, "Sulfat-Ion"))).toBe("Al₂(SO₄)₃");
    expect(saltFormula(ion(CATIONS, "Ammonium-Ion"), ion(ANIONS, "Carbonat-Ion"))).toBe("(NH₄)₂CO₃");
    expect(saltFormula(ion(CATIONS, "Blei(IV)-Ion"), ion(ANIONS, "Oxid-Ion"))).toBe("PbO₂");
    expect(saltName(ion(CATIONS, "Blei(IV)-Ion"), ion(ANIONS, "Oxid-Ion"))).toBe("Blei(IV)-oxid");
    expect(saltName(ion(CATIONS, "Eisen(III)-Ion"), ion(ANIONS, "Chlorid-Ion"))).toBe("Eisen(III)-chlorid");
    for (const c of CATIONS)
      for (const a of ANIONS) {
        const [nc, na] = saltRatio(c.charge, a.charge);
        expect(nc * c.charge + na * a.charge).toBe(0);
      }
  });

  it("keeps the ion test table complete and every positive test specific to its ion", () => {
    expect(ION_TABLE).toHaveLength(ION_SAMPLES.length);
    for (const row of ION_TABLE) expect(row).toHaveLength(ION_REAGENTS.length);
    const detected = new Set(ION_TABLE.flat().map((o) => o.detects).filter(Boolean));
    for (const ionName of ["Chlorid", "Sulfat", "Carbonat", "Silber", "Calcium", "Barium", "Kupfer(II)", "Eisen(III)", "Natrium", "Kalium", "Lithium"]) {
      expect([...detected].some((d) => d?.startsWith(ionName)), ionName).toBe(true);
    }
    // the flame column names the flame colours of the curriculum
    const flames = ION_TABLE.map((row) => row[ION_REAGENTS.length - 1].text).join(" ");
    for (const colour of ["gelb", "violett", "ziegelrot", "fahlgrün", "blaugrün", "karminrot"]) expect(flames).toContain(colour);
  });

  it("derives CO₂ balances, bond-energy signs and calorimetry from first principles", () => {
    const methane = must(FUELS.find((f) => f.formula === "CH₄"));
    expect(co2PerKg(methane)).toBeCloseTo(2.75, 6);
    expect(co2ForEnergy(methane, 100)).toBeCloseTo(5.5, 6);
    const coal = must(FUELS.find((f) => f.formula === "C"));
    expect(co2ForEnergy(coal, 100)).toBeGreaterThan(co2ForEnergy(methane, 100));
    expect(co2PerKg(must(FUELS.find((f) => f.formula === "H₂")))).toBe(0);
    expect(BOND_REACTIONS.map((r) => r.form > r.split)).toEqual([true, true, false, false]);
    expect(calorimeterDeltaT(1, 200, 0.85)).toBeCloseTo((0.85 * 27000) / (4.19 * 200), 9);
    expect(MODEL_BENCH.fits.every((fit, p) => fit.includes(p))).toBe(true);
  });
});

describe("All 39 interactive SVG labs", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id} (${lesson.lab.kind}) starts uncompleted, reaches every goal and renders clean SVG`, () => {
      const lab = lesson.lab;
      const start = defaultLabValues(lab);
      expect(reachedGoals(lab, start), `${lesson.id}: 0 goals at default start`).toHaveLength(0);
      const grid = enumerateLabGrid(lab, 21);
      for (const goal of lab.goals) {
        const witness = EXPERIMENTS[lab.kind]
          ? experimentWitness(lab.kind, Number(goal.id.slice(5)))
          : grid.find((values) => goal.check(values, computeReadouts(lab, values)));
        expect(witness, `${lesson.id}: ${goal.text}`).toBeDefined();
        const reached = must(witness);
        expect(goal.check(reached, computeReadouts(lab, reached))).toBe(true);
      }
      const view = labView(lab.kind);
      for (const values of enumerateLabGrid(lab, 3)) {
        const readouts = computeReadouts(lab, values);
        for (const val of Object.values(readouts)) {
          if (typeof val === "number") expect(Number.isFinite(val)).toBe(true);
          else {
            expect(val).not.toMatch(/\bNaN\b|undefined|Infinity/);
            expect(val, `${lesson.id}: readout minus`).not.toMatch(/(^|[\s(:=])-\d/);
            expect(val, `${lesson.id}: readout decimal point`).not.toMatch(/\d\.\d/);
          }
        }
        const svg = view.render(values, readouts);
        expect(svg).toContain('role="img"');
        expect(svg).not.toMatch(/\bNaN\b|undefined|Infinity/);
        for (const [, text] of svg.matchAll(/>([^<]+)</g)) {
          expect(text, `${lesson.id}: SVG minus`).not.toMatch(/(^|[\s(:=])-\d/);
          expect(text, `${lesson.id}: SVG decimal point`).not.toMatch(/\d\.\d/);
        }
      }
    });
  }

  it("supports drag handles on at least 10 labs and resets experiment state when the set-up changes", () => {
    const withHandles = ALL_LESSONS.filter((lesson) => {
      const handles = labView(lesson.lab.kind).handles;
      return handles && Object.keys(handles).length > 0;
    });
    expect(withHandles.length).toBeGreaterThanOrEqual(10);
    for (const lesson of withHandles) {
      const handles = must(labView(lesson.lab.kind).handles);
      for (const h of Object.values(handles)) {
        const raw = h.drag({ x: 250, y: 150 }, defaultLabValues(lesson.lab));
        for (const [k, val] of Object.entries(raw)) {
          const p = must(lesson.lab.params.find((param) => param.key === k));
          expect(Number.isFinite(clampParam(p, val ?? 0))).toBe(true);
        }
      }
    }
    const expLab = must(findLessonById("gefahrstoffe")).lesson.lab;
    const rightPrediction = experimentWitness("ghs", 0).prediction;
    const predicted = withChanges(expLab, defaultLabValues(expLab), { prediction: rightPrediction });
    expect(reachedGoals(expLab, predicted)).toHaveLength(0);
    const observed = applyAction(expLab, predicted, "run");
    expect(reachedGoals(expLab, observed).map((g) => g.id)).toEqual(["case-0"]);
    const switched = withChanges(expLab, observed, { case: 1 });
    expect(switched.observed).toBe(0);
  });
});
