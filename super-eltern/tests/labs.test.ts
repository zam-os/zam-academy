import { describe, expect, it } from "vitest";
import { initialLabStates, labHtml } from "../src/labs";
import {
  DEV_COMPASS_INITIAL,
  DEV_SCENES,
  evaluateDevCompass,
} from "../src/models/dev-compass-lab";
import {
  evaluatePlayLeisure,
  PLAY_AGE_SPECS,
  PLAY_LEISURE_INITIAL,
  type PlayLeisureState,
} from "../src/models/play-leisure-lab";
import {
  type BeddingSetup,
  type EveningRoutine,
  evaluateSleepSids,
  type InitialPlacement,
  type RollResponse,
  SLEEP_SIDS_INITIAL,
  type SleepPlace,
  type SleepSidsState,
} from "../src/models/sleep-sids-lab";

describe("Hauptlabor 1a: Alters- & Bedürfnis-Kompass (0–10 Jahre)", () => {
  it("starts with no goal reached and renders live SVG", () => {
    const ev = evaluateDevCompass(DEV_COMPASS_INITIAL);
    expect(ev.goals).toHaveLength(3);
    expect(ev.goals.every((g) => !g.done)).toBe(true);
    const html = labHtml("dev-compass", initialLabStates());
    expect(html).toContain("<svg");
    expect(html).not.toContain("lab-ok");
  });

  it("proves every goal reachable and rejects harsh punishment or calming screens on all 8 scenes", () => {
    // Goal 1: Toddler scene + reality check
    const g1 = evaluateDevCompass({
      sceneId: "mika-20m-becher",
      chosenNeed: "co-regulation",
      chosenResponse: "ruhe-grenze",
      showRealityCheck: true,
    });
    expect(g1.allOk).toBe(true);
    expect(g1.goals[0].done).toBe(true);

    // Goal 2: Screen-pressure scene solved according to AWMF S2k
    const g2 = evaluateDevCompass({
      sceneId: "mika-2j-restaurant",
      chosenNeed: "bewegung-wechsel",
      chosenResponse: "kurze-pause-analog",
      showRealityCheck: false,
    });
    expect(g2.allOk).toBe(true);
    expect(g2.goals[1].done).toBe(true);

    // Goal 3: Primary-school EF scene
    const g3 = evaluateDevCompass({
      sceneId: "lina-7j-hausaufgaben",
      chosenNeed: "bewegung-wechsel",
      chosenResponse: "kurze-pause-analog",
      showRealityCheck: false,
    });
    expect(g3.allOk).toBe(true);
    expect(g3.goals[2].done).toBe(true);

    // Safety invariant across all 8 scenes: punishment or screen-calming NEVER passes
    for (const scene of DEV_SCENES) {
      for (const bad of ["strenge-strafe", "bildschirm-beruhigung"] as const) {
        const res = evaluateDevCompass({
          sceneId: scene.id,
          chosenNeed: scene.expectedNeed,
          chosenResponse: bad,
          showRealityCheck: true,
        });
        expect(res.unsafeChoice).toBe(true);
        expect(res.allOk).toBe(false);
        expect(res.goals.every((g) => !g.done)).toBe(true);
      }
    }
  });
});

describe("Hauptlabor 1b: Schlaf- & SIDS-Sicherheits-Prüfstand (0–10 Jahre)", () => {
  it("starts with no goal reached and renders no false green banner", () => {
    const ev = evaluateSleepSids(SLEEP_SIDS_INITIAL);
    expect(ev.goals).toHaveLength(3);
    expect(ev.goals.every((g) => !g.done)).toBe(true);
    expect(ev.allOk).toBe(false);
    expect(ev.statusLevel).toBe("hazard");
    const html = labHtml("sleep-sids", initialLabStates());
    expect(html).toContain("<svg");
    expect(html).not.toContain('class="lab-ok"');
    expect(html).not.toContain("✓ Alle Schutzregeln eingehalten");
  });

  it("proves all 3 goals reachable and cleanly separates initial supine placement from rolling both ways", () => {
    const safe5m: SleepSidsState = {
      ageProfileId: "mika-5m",
      initialPlacement: "supine",
      rollResponse: "leave-if-rolls-both-ways",
      sleepPlace: "own-crib-parent-room",
      bedding: "sleep-sack-clear",
      roomTempC: 18,
      wearingHat: false,
      smokeFree: true,
      pacifierOffered: true,
      plannedSleepHours: 14,
      eveningRoutine: "calm-screenfree-3-step",
    };
    const ev1 = evaluateSleepSids(safe5m);
    expect(ev1.allOk).toBe(true);
    expect(ev1.goals[0].done).toBe(true);

    // 8-month-old who rolls both ways: MUST still be placed supine, no wedges, leave-if-rolls-both-ways
    const safe8m: SleepSidsState = { ...safe5m, ageProfileId: "mika-8m" };
    const ev2 = evaluateSleepSids(safe8m);
    expect(ev2.allOk).toBe(true);
    expect(ev2.goals[1].done).toBe(true);

    // Even if 8m rolls both ways, initial prone placement MUST fail hard!
    const badProne8m = evaluateSleepSids({ ...safe8m, initialPlacement: "prone" });
    expect(badProne8m.allOk).toBe(false);
    expect(badProne8m.statusLevel).toBe("hazard");
    expect(badProne8m.goals[1].done).toBe(false);

    // Even if 8m is placed supine, blocking wedges MUST fail hard!
    const badWedge8m = evaluateSleepSids({ ...safe8m, rollResponse: "add-wedges-to-block" });
    expect(badWedge8m.allOk).toBe(false);
    expect(badWedge8m.statusLevel).toBe("hazard");

    // Goal 3: 8-year-old school child AASM 9–12 h + calm screen-free routine
    const safe8j: SleepSidsState = {
      ...safe5m,
      ageProfileId: "lina-8j",
      roomTempC: 19,
      plannedSleepHours: 10,
    };
    const ev3 = evaluateSleepSids(safe8j);
    expect(ev3.allOk).toBe(true);
    expect(ev3.goals[2].done).toBe(true);
  });

  it("enforces exhaustive infant SIDS safety invariants & never renders green when !allOk", () => {
    const placements: InitialPlacement[] = ["supine", "side", "prone"];
    const rolls: RollResponse[] = ["leave-if-rolls-both-ways", "flip-back-every-minute", "add-wedges-to-block"];
    const places: SleepPlace[] = ["own-crib-parent-room", "parent-bed-no-risk", "parent-bed-risk", "sofa-armchair"];
    const beddings: BeddingSetup[] = ["sleep-sack-clear", "loose-blanket-pillow", "bumper-plush"];
    const routines: EveningRoutine[] = ["calm-screenfree-3-step", "screens-till-bed"];
    const temps = [15, 18, 21];

    let checked = 0;
    for (const ageProfileId of ["mika-5m", "mika-8m"] as const) {
      for (const initialPlacement of placements) {
        for (const rollResponse of rolls) {
          for (const sleepPlace of places) {
            for (const bedding of beddings) {
              for (const wearingHat of [false, true]) {
                for (const smokeFree of [true, false]) {
                  for (const roomTempC of temps) {
                    for (const eveningRoutine of routines) {
                      const state: SleepSidsState = {
                        ageProfileId,
                        initialPlacement,
                        rollResponse,
                        sleepPlace,
                        bedding,
                        roomTempC,
                        wearingHat,
                        smokeFree,
                        pacifierOffered: false,
                        plannedSleepHours: 14,
                        eveningRoutine,
                      };
                      const ev = evaluateSleepSids(state);
                      checked++;

                      const hasHardRisk =
                        initialPlacement !== "supine" ||
                        rollResponse === "add-wedges-to-block" ||
                        sleepPlace === "sofa-armchair" ||
                        sleepPlace === "parent-bed-risk" ||
                        bedding !== "sleep-sack-clear" ||
                        wearingHat ||
                        !smokeFree ||
                        roomTempC >= 20 ||
                        eveningRoutine === "screens-till-bed";

                      if (hasHardRisk) {
                        expect(ev.allOk).toBe(false);
                        expect(ev.statusLevel).toBe("hazard");
                        expect(ev.hazards.length).toBeGreaterThan(0);
                      }

                      if (!ev.allOk) {
                        expect(ev.statusLevel).not.toBe("ok");
                        expect(ev.goals.every((g) => !g.done)).toBe(true);
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(5000);

    // Also confirm rendered HTML never shows green .lab-ok on caution or hazard states
    const states = initialLabStates();
    states.sleepSids = {
      ageProfileId: "mika-5m",
      initialPlacement: "supine",
      rollResponse: "leave-if-rolls-both-ways",
      sleepPlace: "parent-bed-no-risk",
      bedding: "sleep-sack-clear",
      roomTempC: 18,
      wearingHat: false,
      smokeFree: true,
      pacifierOffered: false,
      plannedSleepHours: 14,
      eveningRoutine: "calm-screenfree-3-step",
    };
    const cautionHtml = labHtml("sleep-sids", states);
    expect(cautionHtml).toContain("lab-caution");
    expect(cautionHtml).not.toContain('class="lab-ok"');
    expect(cautionHtml).not.toContain("✓ Alle Schutzregeln eingehalten");
  });
});

describe("Hauptlabor 3: 0-€-Spiel-, Bewegungs- & Freizeit-Baukasten", () => {
  it("uses exact fixed child ages, separates total movement from MVPA, and never starts with goals met", () => {
    expect(PLAY_AGE_SPECS.map((a) => a.key)).toEqual(["6m", "2y", "4y", "5y", "7y", "9y"]);
    const infantSpec = PLAY_AGE_SPECS.find((a) => a.key === "6m")!;
    expect(infantSpec.whoTotalMin).toBeNull();
    expect(infantSpec.whoTummyTimeMin).toBe(30);

    const fourY = PLAY_AGE_SPECS.find((a) => a.key === "4y")!;
    const fiveY = PLAY_AGE_SPECS.find((a) => a.key === "5y")!;
    expect(fourY.whoTotalMin).toBe(180);
    expect(fourY.whoMvpaMin).toBe(60);
    expect(fiveY.biogTotalMin).toBe(180);
    expect(fiveY.whoTotalMin).toBeNull();
    expect(fiveY.whoMvpaMin).toBe(60);

    const ev0 = evaluatePlayLeisure(PLAY_LEISURE_INITIAL);
    expect(ev0.goals).toHaveLength(3);
    expect(ev0.goals.every((g) => !g.done)).toBe(true);
    expect(ev0.costEuro).toBeGreaterThan(0);
    expect(ev0.overstimulation).toBe("hoch");

    const html = labHtml("play-leisure", initialLabStates());
    expect(html).toContain("<svg");
  });

  it("proves all 3 goals reachable for 0 € across infant, Kita (4y) and multi-family school low-energy days", () => {
    // Goal 1: 6-month-old Tummy Time ≥ 30 Min. for 0 €
    const g1: PlayLeisureState = {
      ageKey: "6m",
      weather: "indoor",
      socialMode: "one-family",
      parentEnergy: "low",
      planMode: "zero-euro-mix",
      blocks: {
        building: false,
        roleplay: false,
        coopGame: false,
        movementNature: true,
        dialogicReading: true,
      },
    };
    const ev1 = evaluatePlayLeisure(g1);
    expect(ev1.costEuro).toBe(0);
    expect(ev1.tummyTimeMin).toBeGreaterThanOrEqual(30);
    expect(ev1.guidelinesMet).toBe(true);
    expect(ev1.goals[0].done).toBe(true);

    // Goal 2: 4-year-old ≥ 180 Min. total AND ≥ 60 Min. MVPA for 0 €
    const g2: PlayLeisureState = {
      ageKey: "4y",
      weather: "dry-outdoor",
      socialMode: "one-family",
      parentEnergy: "medium",
      planMode: "zero-euro-mix",
      blocks: {
        building: true,
        roleplay: false,
        coopGame: true,
        movementNature: true,
        dialogicReading: false,
      },
    };
    const ev2 = evaluatePlayLeisure(g2);
    expect(ev2.costEuro).toBe(0);
    expect(ev2.totalMovementMin).toBeGreaterThanOrEqual(180);
    expect(ev2.mvpaMin).toBeGreaterThanOrEqual(60);
    expect(ev2.guidelinesMet).toBe(true);
    expect(ev2.goals[1].done).toBe(true);

    // Goal 3: 7- or 9-year-old, multi-family, low parent energy, coop/roleplay, 0 €
    const g3: PlayLeisureState = {
      ageKey: "7y",
      weather: "rain",
      socialMode: "multi-family",
      parentEnergy: "low",
      planMode: "zero-euro-mix",
      blocks: {
        building: false,
        roleplay: false,
        coopGame: true,
        movementNature: true,
        dialogicReading: false,
      },
    };
    const ev3 = evaluatePlayLeisure(g3);
    expect(ev3.costEuro).toBe(0);
    expect(ev3.totalMovementMin).toBeGreaterThanOrEqual(90);
    expect(ev3.mvpaMin).toBeGreaterThanOrEqual(60);
    expect(ev3.guidelinesMet).toBe(true);
    expect(ev3.goals[2].done).toBe(true);
  });
});
