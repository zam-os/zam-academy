import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import {
  balancedMetalRedox,
  BATTERY_CELLS,
  BOILING_SERIES_M60,
  bondPolarity,
  C_WATER_J_PER_GK,
  DIPOLE_MOLECULES,
  ELECTROLYSIS_SETUPS,
  EN_ELEMENTS,
  EPA_GEOMETRIES,
  ezConfiguration,
  FORMAL_CHARGE_SPECIES,
  formalCharge,
  FUNCTIONAL_GROUPS,
  h2PotentialEnergy,
  he2RepulsionEnergy,
  HYDROCARBON_ISOMERS,
  ieJumpIndex,
  ionChargeByMainGroup,
  ISOTOPE_ELEMENTS,
  lookupEpa,
  METAL_REDOX_SERIES,
  metalReactionOccurs,
  orbitalOccupancy,
  POLYOL_VISCOSITY,
  PSE_20,
  SALT_FORMATION_ENERGIES,
  SALT_SOLUTION_DATA,
  SOLUBILITY_CASES,
  saltIonTransferOnly,
  saltTotalReactionEnergy,
  solutionDeltaT,
  SPECTRA,
  SUCCESSIVE_IE,
  waterDensity,
  weightedAtomicMass,
} from "../src/chemistry/model";
import { DIAGRAMS } from "../src/curriculum/diagrams";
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
import { fmt, round } from "../src/exercises/format";
import { quizOrder } from "../src/exercises/quiz-order";
import { EXPERIMENTS, experimentWitness } from "../src/lab/definitions";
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

describe("LehrplanPLUS Bayern Chemie 9 Gymnasium (NTG & HG–SWG) curriculum", () => {
  it("pins all 35 stable lesson ids across five stages with distinct accents and labs", () => {
    expect(STAGES).toHaveLength(5);
    expect(STAGES.map((stage) => stage.lehrplanLabel)).toEqual([
      "C9 LB 1 (NTG · HG–SWG)",
      "C9 LB 2 (NTG) · C9 LB 5 (HG–SWG)",
      "C9 LB 3 (NTG) · C9 LB 6 (HG–SWG)",
      "C9 LB 4 (NTG)",
      "C9 LB 5 (NTG)",
    ]);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(5);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual([...LESSON_IDS]);
    expect(lessonsForTrack("NTG")).toHaveLength(35);
    expect(lessonsForTrack("CH")).toHaveLength(10);
    expect(lessonsForTrack("alle")).toHaveLength(35);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(35);
    for (const stage of STAGES) {
      for (const lesson of stage.lessons) {
        expect(lesson.bindings.NTG, lesson.id).toBe(stage.stageNumber);
      }
    }
    expect(lessonsForTrack("CH").map((l) => l.id)).toEqual([
      "quellen-berufe",
      "ionisierungsenergie-stufen",
      "gekuerztes-pse",
      "edelgasregel-ionenladung",
      "elektrolyse-loesungen",
      "salzbildung-gitterenergie",
      "redox-donator-akzeptor",
      "metalle-salzloesungen",
      "galvanische-elemente",
      "reversibilitaet-akkus",
    ]);
  });

  it("ships complete explanations, interactive 3-part diagrams, quick checks, formulas, labs and exercise generators on every lesson", () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.tracks.includes("NTG"), lesson.id).toBe(true);
      expect(lesson.lehrplan, lesson.id).toMatch(/^C9 LB [1-6] \(NTG|C9 LB /);
      expect(lesson.explanationHtml.length, lesson.id).toBeGreaterThan(400);
      expect(lesson.explanationHtml, lesson.id).toContain('class="example"');
      expect(lesson.explanationHtml, lesson.id).not.toMatch(/https?:\/\/|youtube|vimeo|<iframe/i);

      expect(lesson.diagram, lesson.id).toBe(DIAGRAMS[lesson.id]);
      expect(lesson.diagram.parts).toHaveLength(3);
      for (const part of lesson.diagram.parts) {
        expect(part.badge.length).toBeGreaterThan(0);
        expect(part.label.length).toBeGreaterThan(0);
        expect(part.detail.length).toBeGreaterThan(15);
        expect(part.svg.length).toBeGreaterThan(20);
      }

      expect(lesson.formulas.length, lesson.id).toBeGreaterThanOrEqual(3);
      for (const f of lesson.formulas) {
        expect(f.quantities, `${lesson.id}: ${f.name}`).not.toMatch(/<\/?[a-z]/i);
        expect(f.name, lesson.id).not.toMatch(/<\/?[a-z]/i);
      }
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(lesson.lab.goals.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.quiz.options.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.requiredCorrect).toBe(3);
      const order = quizOrder(lesson);
      expect([...order].sort((a, b) => a - b)).toEqual(lesson.quiz.options.map((_, i) => i));
    }
  });

  it("writes German school conventions: decimal comma, real minus sign (including fmt), no hype", () => {
    expect(fmt(-12.5, 1)).toBe("−12,5");
    expect(fmt(1234.5, 1)).toBe("1.234,5");
    for (const lesson of ALL_LESSONS) {
      const texts = [
        visible(lesson.explanationHtml),
        lesson.whyItMatters,
        lesson.subtitle,
        lesson.diagram.title,
        lesson.diagram.ariaLabel,
        ...lesson.diagram.parts.flatMap((p) => [p.badge, p.label, p.detail]),
        lesson.quiz.question,
        ...lesson.quiz.options,
        lesson.quiz.explanation,
        ...lesson.formulas.flatMap((f) => [visible(f.html), f.quantities]),
      ];
      for (const text of texts) {
        expect(text, `${lesson.id}: decimal point`).not.toMatch(/\d\.\d/);
        expect(text, `${lesson.id}: ASCII minus before a number`).not.toMatch(/(^|[\s(:=>])-\d/);
        expect(text, `${lesson.id}: undefined`).not.toMatch(/undefined|NaN|Infinity/);
      }
      for (const part of lesson.diagram.parts) {
        for (const [, text] of `<svg>${part.svg}</svg>`.matchAll(/>([^<]+)</g)) {
          expect(text, `${lesson.id}: diagram SVG minus`).not.toMatch(/(^|[\s(:=])-\d/);
          expect(text, `${lesson.id}: diagram SVG dot`).not.toMatch(/\d\.\d/);
        }
      }
    }
  });

  it("maps all 33 NTG and 8 CH Kompetenzerwartungen plus 43 NTG and 9 CH contents without gaps", () => {
    expect(coverage.curriculum).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch-ntg",
    );
    expect(coverage.curriculum_ch).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch",
    );
    expect(coverage.curriculum_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.curriculum_ch_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.optional_lessons).toEqual([]);

    const ntgRows = coverage.rows.filter((r) => r.track === "NTG");
    const chRows = coverage.rows.filter((r) => r.track === "CH");
    expect(ntgRows).toHaveLength(33);
    expect(ntgRows.map((r) => r.lb)).toEqual([
      ...Array(11).fill(1),
      ...Array(4).fill(2),
      ...Array(5).fill(3),
      ...Array(6).fill(4),
      ...Array(7).fill(5),
    ]);
    expect(chRows).toHaveLength(8);
    expect(chRows.map((r) => r.lb)).toEqual([1, 5, 5, 6, 6, 6, 6, 6]);

    const ntgContents = coverage.contents.filter((c) => c.track === "NTG");
    const chContents = coverage.contents.filter((c) => c.track === "CH");
    expect(ntgContents).toHaveLength(43);
    expect(chContents).toHaveLength(9);
    expect(coverage.profile_suggestions).toHaveLength(4);
    expect(coverage.delegated_to_chemie_gymnasium_8.rows).toHaveLength(30);
    expect(coverage.delegated_to_chemie_gymnasium_8.contents).toHaveLength(34);

    const seenByTrack = new Set<string>();
    for (const row of coverage.rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(30);
      const key = `${row.track}:${row.lb}:${row.competence}`;
      expect(seenByTrack.has(key), `duplicate: ${key}`).toBe(false);
      seenByTrack.add(key);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = must(findLessonById(id)?.lesson, id);
        if (row.track === "NTG" && row.lb >= 2) {
          expect(lesson.bindings.NTG, `${id} NTG LB ${row.lb}`).toBe(row.lb);
        }
        if (row.track === "CH") {
          expect(lesson.bindings.CH, `${id} CH LB ${row.lb}`).toBe(row.lb);
        }
      }
    }

    for (const c of coverage.contents) {
      expect(c.content.startsWith("Profil:")).toBe(c.profil);
      for (const id of c.lessons) {
        const lesson = must(findLessonById(id)?.lesson, id);
        if (c.track === "NTG" && c.lb >= 2) {
          expect(lesson.bindings.NTG, `${id} NTG content LB ${c.lb}`).toBe(c.lb);
        }
        if (c.profil) {
          expect(lesson.lehrplan, `${id} names Profilbereich`).toContain("Profilbereich");
        }
      }
    }

    for (const lesson of ALL_LESSONS) {
      expect(
        ntgRows.some((row) => row.lessons.includes(lesson.id)),
        `${lesson.id} covers at least one NTG competence`,
      ).toBe(true);
      if (lesson.bindings.CH !== undefined) {
        expect(
          chRows.some((row) => row.lessons.includes(lesson.id)),
          `${lesson.id} covers at least one CH competence`,
        ).toBe(true);
      }
    }
  });

  it("navigates cleanly across both tracks and resolves canonical deep links", () => {
    expect(previousLesson("gefahrstoffe-sicherheit", "NTG")).toBeUndefined();
    expect(nextLesson("gefahrstoffe-sicherheit", "NTG")?.id).toBe("erkenntnisweg-fehler");
    expect(nextLesson("salze-loesen-hydratation", "NTG")).toBeUndefined();
    expect(previousLesson("quellen-berufe", "CH")).toBeUndefined();
    expect(nextLesson("quellen-berufe", "CH")?.id).toBe("ionisierungsenergie-stufen");
    expect(nextLesson("reversibilitaet-akkus", "CH")).toBeUndefined();

    expect(continuationLesson("unknown-id", "NTG").id).toBe("gefahrstoffe-sicherheit");
    expect(continuationLesson("orbitalmodell-valenzstrich", "CH").id).toBe("quellen-berufe");
    expect(continuationLesson("galvanische-elemente", "CH").id).toBe("galvanische-elemente");

    expect(stageNumberForTrack("redox", "NTG")).toBe(3);
    expect(stageNumberForTrack("redox", "CH")).toBe(3);
    expect(stageNumberForTrack("molekuele", "CH")).toBeUndefined();

    for (const id of LESSON_IDS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash).lessonId).toBe(id);
    }
    expect(parseTrainingDeepLink("#lesson=epa-molekuelbau&level=2")).toEqual({
      lessonId: "epa-molekuelbau",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=<script>&level=9")).toEqual({});
  });
});

describe("Chemie 9 domain models: scientific invariants", () => {
  it("models PSE 1–20, successive ionization energy jumps, isotopes, spectra and noble-gas ion charges", () => {
    expect(PSE_20).toHaveLength(20);
    expect(PSE_20.filter((e) => e.shells.reduce((a, b) => a + b, 0) === e.z)).toHaveLength(20);
    for (const series of SUCCESSIVE_IE) {
      const idx = ieJumpIndex(series);
      expect(idx, series.symbol).toBe(series.valence);
    }
    expect(SPECTRA.length).toBeGreaterThanOrEqual(5);
    expect(ISOTOPE_ELEMENTS.length).toBeGreaterThanOrEqual(4);
    const cl = must(ISOTOPE_ELEMENTS.find((el) => el.symbol === "Cl"));
    expect(round(weightedAtomicMass(cl.isotopes), 2)).toBeCloseTo(35.45, 1);

    expect(ionChargeByMainGroup(1, 11)).toBe(1);
    expect(ionChargeByMainGroup(2, 12)).toBe(2);
    expect(ionChargeByMainGroup(6, 8)).toBe(-2);
    expect(ionChargeByMainGroup(7, 17)).toBe(-1);
    expect(ionChargeByMainGroup(8, 10)).toBe(0);
    expect(ionChargeByMainGroup(4, 6)).toBeNull();
  });

  it("models electrochemistry: salt formation energies, metal redox series and galvanic cells", () => {
    expect(ELECTROLYSIS_SETUPS.length).toBeGreaterThanOrEqual(3);
    for (const s of SALT_FORMATION_ENERGIES) {
      expect(saltIonTransferOnly(s)).toBeGreaterThan(0);
      expect(saltTotalReactionEnergy(s)).toBeLessThan(0);
    }
    // Mg (0) < Al (1) < Zn (2) < Fe (3) < Cu (4) < Ag (5): unedel reacts with ion of edler metal
    expect(METAL_REDOX_SERIES.length).toBeGreaterThanOrEqual(5);
    expect(metalReactionOccurs(2, 4)).toBe(true); // Zn + Cu²⁺
    expect(metalReactionOccurs(4, 2)).toBe(false); // Cu + Zn²⁺
    const bal = balancedMetalRedox(2, 5); // Zn + 2 Ag⁺ -> Zn²⁺ + 2 Ag
    expect(bal.metalCoeff).toBe(1);
    expect(bal.ionCoeff).toBe(2);
    expect(bal.electronsTransferred).toBe(2);
    for (const cell of BATTERY_CELLS) expect(cell.voltageV).toBeGreaterThan(0);
    const znI2 = must(BATTERY_CELLS.find((c) => c.id === "zn-i2"));
    const mgI2 = must(BATTERY_CELLS.find((c) => c.id === "mg-i2"));
    expect(mgI2.voltageV).toBeCloseTo(2.9, 1);
    expect(mgI2.voltageV).toBeGreaterThan(znI2.voltageV);
  });

  it("models orbitals, MO hydrogen curve, formal charges, EPA geometry and hydrocarbon E/Z isomerism", () => {
    expect(orbitalOccupancy(6, false)).toMatchObject({ pairedOccupied: 2, singleOccupied: 2 });
    expect(orbitalOccupancy(2, true)).toMatchObject({ pairedOccupied: 1, singleOccupied: 0 });
    expect(h2PotentialEnergy(74)).toBeLessThan(-400);
    expect(he2RepulsionEnergy(74)).toBeGreaterThan(0);
    expect(formalCharge(4, 2, 3)).toBe(-1); // C in CO (:C≡O:)
    expect(formalCharge(6, 2, 3)).toBe(1); // O in CO (:C≡O:)
    expect(formalCharge(5, 0, 4)).toBe(1); // N in NH4+
    expect(FORMAL_CHARGE_SPECIES.length).toBeGreaterThanOrEqual(4);

    expect(lookupEpa(4, 0)?.angleDeg).toBe(109.5);
    expect(lookupEpa(3, 1)?.angleDeg).toBe(107);
    expect(lookupEpa(2, 2)?.angleDeg).toBe(104.5);
    expect(lookupEpa(2, 0)?.angleDeg).toBe(180);
    expect(EPA_GEOMETRIES.length).toBeGreaterThanOrEqual(5);
    expect(HYDROCARBON_ISOMERS.length).toBeGreaterThanOrEqual(5);
    expect(ezConfiguration(6, 1, 6, 1)).toBe("Z");
    expect(ezConfiguration(6, 1, 1, 6)).toBe("E");
    expect(ezConfiguration(1, 1, 6, 1)).toBe("keine");
  });

  it("models EN, bond & molecule polarity, functional groups, boiling/viscosity series, water density anomaly & solution calorimetry", () => {
    const f = must(EN_ELEMENTS.find((e) => e.symbol === "F"));
    expect(f.en).toBe(4.0);
    expect(bondPolarity(2.1, 4.0).deltaEn).toBeCloseTo(1.9, 6);
    expect(bondPolarity(2.5, 3.5).kind).toBe("polare Elektronenpaarbindung");
    expect(bondPolarity(2.1, 2.5).kind).toBe("unpolare Elektronenpaarbindung");
    expect(must(DIPOLE_MOLECULES.find((m) => m.formula === "H₂O")).isDipole).toBe(true);
    expect(must(DIPOLE_MOLECULES.find((m) => m.formula === "CO₂")).isDipole).toBe(false);

    expect(FUNCTIONAL_GROUPS.length).toBeGreaterThanOrEqual(4);
    expect(BOILING_SERIES_M60.map((r) => r.boilingC)).toEqual(
      [...BOILING_SERIES_M60.map((r) => r.boilingC)].sort((a, b) => a - b),
    );
    expect(POLYOL_VISCOSITY[2].viscosityMPas).toBeGreaterThan(POLYOL_VISCOSITY[0].viscosityMPas);

    expect(waterDensity(4, false)).toBeGreaterThan(waterDensity(0, false));
    expect(waterDensity(4, false)).toBeGreaterThan(waterDensity(0, true));
    expect(SOLUBILITY_CASES.length).toBeGreaterThanOrEqual(4);
    const cacl2 = must(SALT_SOLUTION_DATA.find((s) => s.formula === "CaCl₂"));
    expect(solutionDeltaT(cacl2, 11.1, 100)).toBeCloseTo(
      (0.1 * Math.abs(cacl2.solutionEnergyKjPerMol) * 1000) / (C_WATER_J_PER_GK * 111.1),
      2,
    );
  });
});

describe("All 35 interactive SVG labs", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id} (${lesson.lab.kind}) starts uncompleted, reaches every goal and renders clean SVG`, () => {
      const lab = lesson.lab;
      const start = defaultLabValues(lab);
      expect(reachedGoals(lab, start), `${lesson.id}: 0 goals at default start`).toHaveLength(0);
      const rangeParams = lab.params.filter((p) => p.type === "range");
      const rangeCount = rangeParams.length;
      const singleSteps =
        rangeCount === 1
          ? Math.min(401, Math.round((rangeParams[0].max - rangeParams[0].min) / rangeParams[0].step) + 1)
          : 21;
      const gridSamples = rangeCount >= 4 ? 5 : rangeCount === 3 ? 9 : rangeCount === 1 ? singleSteps : 21;
      const baseGrid = enumerateLabGrid(lab, gridSamples);
      const grid = [
        ...baseGrid,
        ...(lab.actions ?? []).flatMap((a) => baseGrid.map((v) => applyAction(lab, v, a.id))),
      ];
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

  it("supports drag handles on at least 12 labs and resets experiment state when the set-up changes", () => {
    const withHandles = ALL_LESSONS.filter((lesson) => {
      const handles = labView(lesson.lab.kind).handles;
      return handles && Object.keys(handles).length > 0;
    });
    expect(withHandles.length).toBeGreaterThanOrEqual(12);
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
    const expLab = must(findLessonById("gefahrstoffe-sicherheit")).lesson.lab;
    const rightPrediction = experimentWitness("ghs-recherche", 0).prediction;
    const predicted = withChanges(expLab, defaultLabValues(expLab), { prediction: rightPrediction });
    expect(reachedGoals(expLab, predicted)).toHaveLength(0);
    const observed = applyAction(expLab, predicted, "run");
    expect(reachedGoals(expLab, observed).map((g) => g.id)).toEqual(["case-0"]);
    const switched = withChanges(expLab, observed, { case: 1 });
    expect(switched.observed).toBe(0);
  });
});
