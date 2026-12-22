import { afterEach, describe, expect, it, vi } from "vitest";
import { type AllLabStates, bindLab, initialLabStates, labHtml, liveSlotUpdater } from "../src/labs";
import type { LabKind } from "../src/model/types";
import styles from "../src/styles.css?raw";
import { esc } from "../src/workshop";
import {
  CHILD_SAFETY_INITIAL,
  CHILD_SAFETY_SCENES,
  evaluateChildSafety,
  SAFETY_ACTIONS,
  SAFETY_RISK_LEVELS,
} from "../src/models/child-safety-lab";
import {
  COMMUNITY_PLAYDATE_INITIAL,
  COMMUNITY_SCENES,
  changeCommunityPlaydate,
  evaluateCommunityPlaydate,
} from "../src/models/community-playdate-lab";
import {
  CONFLICT_LAB_INITIAL,
  CONFLICT_SCENES,
  evaluateConflictLab,
} from "../src/models/conflict-coregulation-lab";
import {
  DEV_COMPASS_INITIAL,
  DEV_SCENES,
  evaluateDevCompass,
} from "../src/models/dev-compass-lab";
import {
  changeEnergyBalance,
  ENERGY_PROFILES,
  type EnergyBalanceState,
  energyStateFor,
  evaluateEnergyBalance,
  type FirstHelpId,
  type LoadLevel,
  MAX_NEW_STEPS,
  RESOURCE_OPTIONS,
  type ResourceId,
} from "../src/models/energy-balance-lab";
import {
  evaluateMediaAwmf,
  MEDIA_AWMF_INITIAL,
  MEDIA_AWMF_SCENES,
  MEDIA_NEXT_STEPS,
  MEDIA_VERDICTS,
} from "../src/models/media-awmf-lab";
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
  it("starts with no goal reached and renders live SVG with transparent qualitative label", () => {
    const ev = evaluateDevCompass(DEV_COMPASS_INITIAL);
    expect(ev.goals).toHaveLength(3);
    expect(ev.goals.every((g) => !g.done)).toBe(true);
    const html = labHtml("dev-compass", initialLabStates());
    expect(html).toContain("<svg");
    expect(html).toContain("Eigene qualitative Veranschaulichung");
    expect(html).not.toContain('class="lab-ok"');
  });

  it("proves every goal reachable (reaching 3/3 across scenes) and rejects harsh punishment or calming screens", () => {
    const states = initialLabStates();

    states.devCompass = {
      sceneId: "mika-20m-becher",
      chosenNeed: "co-regulation",
      chosenResponse: "ruhe-grenze",
      showRealityCheck: true,
    };
    expect(labHtml("dev-compass", states)).toContain("Experimentierziele (1 / 3 erreicht)");

    states.devCompass = {
      sceneId: "mika-2j-restaurant",
      chosenNeed: "bewegung-wechsel",
      chosenResponse: "kurze-pause-analog",
      showRealityCheck: false,
    };
    expect(labHtml("dev-compass", states)).toContain("Experimentierziele (2 / 3 erreicht)");

    states.devCompass = {
      sceneId: "lina-7j-hausaufgaben",
      chosenNeed: "bewegung-wechsel",
      chosenResponse: "kurze-pause-analog",
      showRealityCheck: false,
    };
    expect(labHtml("dev-compass", states)).toContain("Experimentierziele (3 / 3 erreicht)");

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

  it("tracks 3/3 goals cumulatively across profiles while keeping live safety verdict strictly bound to current inputs", () => {
    const states = initialLabStates();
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

    // Goal 1 (5m): reaches 1/3 and shows pre-rolling BIÖG advice
    states.sleepSids = { ...safe5m };
    const html1 = labHtml("sleep-sids", states);
    expect(html1).toContain("Experimentierziele (1 / 3 erreicht)");
    expect(html1).toContain("sanft wieder auf den Rücken drehen");

    // Goal 2 (8m rolling both ways): reaches 2/3
    states.sleepSids = { ...safe5m, ageProfileId: "mika-8m" };
    const html2 = labHtml("sleep-sids", states);
    expect(html2).toContain("Experimentierziele (2 / 3 erreicht)");

    // Goal 3 (8y school child): reaches 3/3!
    states.sleepSids = { ...safe5m, ageProfileId: "lina-8j", roomTempC: 19, plannedSleepHours: 10 };
    const html3 = labHtml("sleep-sids", states);
    expect(html3).toContain("Experimentierziele (3 / 3 erreicht)");

    // Switching back to an UNSAFE 5m state keeps reached 3/3 counter SEPARATE from live red hazard verdict!
    states.sleepSids = { ...safe5m, initialPlacement: "prone" };
    const htmlUnsafe = labHtml("sleep-sids", states);
    expect(htmlUnsafe).toContain("Experimentierziele (3 / 3 erreicht)");
    expect(htmlUnsafe).toContain('class="lab-issues"');
    expect(htmlUnsafe).not.toContain('class="lab-ok"');
    expect(htmlUnsafe).not.toContain("✓ Alle Schutzregeln eingehalten");

    // Even if 8m rolls both ways, initial prone placement or wedges MUST fail hard
    const badProne8m = evaluateSleepSids({ ...safe5m, ageProfileId: "mika-8m", initialPlacement: "prone" });
    expect(badProne8m.allOk).toBe(false);
    expect(badProne8m.statusLevel).toBe("hazard");
    const badWedge8m = evaluateSleepSids({
      ...safe5m,
      ageProfileId: "mika-8m",
      rollResponse: "add-wedges-to-block",
    });
    expect(badWedge8m.allOk).toBe(false);
    expect(badWedge8m.statusLevel).toBe("hazard");
  });

  it("never gives unwarranted reassurance for bed sharing (parent-bed-no-risk)", () => {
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
    const ev = evaluateSleepSids(states.sleepSids);
    expect(ev.allOk).toBe(false);
    expect(ev.statusLevel).toBe("caution");
    expect(ev.statusText).not.toContain("Keine akute Gefahr");
    expect(ev.statusText).toContain("Erhöhtes Risiko im Elternbett");
    expect(ev.statusText).toContain("eigenes Babybett");

    const cautionHtml = labHtml("sleep-sids", states);
    expect(cautionHtml).toContain("lab-caution");
    expect(cautionHtml).not.toContain('class="lab-ok"');
    expect(cautionHtml).not.toContain("Keine akute Gefahr");
    expect(cautionHtml).toContain("Erhöhtes Risiko im Elternbett");
  });

  it("enforces exhaustive infant SIDS safety invariants across > 5 000 Cartesian states", () => {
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
  });
});

describe("Hauptlabor 3: 0-€-Spiel-, Bewegungs- & Freizeit-Baukasten", () => {
  it("uses exact fixed child ages, specifies not-yet-mobile for < 1 y, keeps BIÖG 0–3 qualitative and labels model assumptions", () => {
    expect(PLAY_AGE_SPECS.map((a) => a.key)).toEqual(["6m", "2y", "4y", "5y", "7y", "9y"]);
    const infantSpec = PLAY_AGE_SPECS.find((a) => a.key === "6m")!;
    expect(infantSpec.whoTotalMin).toBeNull();
    expect(infantSpec.biogTotalMin).toBeNull();
    expect(infantSpec.whoTummyTimeMin).toBe(30);
    expect(infantSpec.label).toContain("noch nicht mobil");

    const twoY = PLAY_AGE_SPECS.find((a) => a.key === "2y")!;
    expect(twoY.biogTotalMin).toBeNull();
    expect(twoY.whoTotalMin).toBe(180);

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
    expect(html).toContain("Vereinfachte Modellannahmen");
  });

  it("reaches 3/3 cumulatively across profiles and renders green .lab-ok (not amber warning) when Goal 3 is achieved", () => {
    const states = initialLabStates();

    // Goal 1: 6-month-old (not yet mobile) Tummy Time ≥ 30 Min. for 0 €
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
    states.playLeisure = g1;
    const html1 = labHtml("play-leisure", states);
    expect(html1).toContain("Experimentierziele (1 / 3 erreicht)");
    expect(html1).toContain('class="lab-ok"');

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
    states.playLeisure = g2;
    const html2 = labHtml("play-leisure", states);
    expect(html2).toContain("Experimentierziele (2 / 3 erreicht)");
    expect(html2).toContain('class="lab-ok"');

    // Goal 3: 7-year-old, multi-family, low parent energy, coop/roleplay, 0 € — MUST render green .lab-ok!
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
    states.playLeisure = g3;
    const ev3 = evaluatePlayLeisure(g3);
    expect(ev3.warnings).toEqual([]);
    expect(ev3.tips.length).toBeGreaterThan(0);
    const html3 = labHtml("play-leisure", states);
    expect(html3).toContain("Experimentierziele (3 / 3 erreicht)");
    expect(html3).toContain('class="lab-ok"');
    expect(html3).not.toContain('class="lab-caution"');
  });
});

describe("Hauptlabor 2: Alltagskonflikt- & Co-Regulations-Prüfstand", () => {
  it("starts with 0/3 goals, empty 'offen' bars before choice, separates sibling moderation from parent apology and rejects daytime hotline at 2am", () => {
    expect(CONFLICT_SCENES).toHaveLength(8);
    const ev0 = evaluateConflictLab(CONFLICT_LAB_INITIAL);
    expect(ev0.goals).toHaveLength(3);
    expect(ev0.goals.every((g) => !g.done)).toBe(true);
    expect(ev0.axes.every((a) => a.level === "offen" && a.barPercent === 0)).toBe(true);
    const html = labHtml("conflict-coregulation", initialLabStates());
    expect(html).toContain("<svg");
    expect(html).toContain("kein Eltern-Score");
    expect(html).not.toContain("geschwächt");
    expect(html).not.toContain('class="lab-ok"');
    expect(html).not.toContain("Schreibelastung");

    // Sibling conflict uses sibling moderation (NOT parent apology!)
    const sibOk = evaluateConflictLab({
      sceneId: "mika-lina-geschwisterstreit",
      immediateAction: "moderate-sibling-conflict",
      aftercareStep: "calm-debrief-or-repair",
    });
    expect(sibOk.allOk).toBe(true);
    const sibWrongApology = evaluateConflictLab({
      sceneId: "mika-lina-geschwisterstreit",
      immediateAction: "repair-own-outburst",
      aftercareStep: "calm-debrief-or-repair",
    });
    expect(sibWrongApology.allOk).toBe(false);

    // Calling daytime Elterntelefon at 2am MUST NOT pass!
    const nightDaytime = evaluateConflictLab({
      sceneId: "mika-4m-nachtschreien",
      immediateAction: "call-daytime-hotline-at-2am",
      aftercareStep: "calm-debrief-or-repair",
    });
    expect(nightDaytime.allOk).toBe(false);
    expect(nightDaytime.notes.join(" ")).toContain("0800 111 0 550");
    expect(nightDaytime.notes.join(" ")).toContain("NICHT um 2 Uhr nachts");
  });

  it("reaches 3/3 cumulatively and enforces § 1631 BGB & NZFH invariants across all 8 scenes", () => {
    const states = initialLabStates();

    states.conflictCoregulation = {
      sceneId: "mika-2j-supermarkt",
      immediateAction: "co-regulate-hold-boundary",
      aftercareStep: "calm-debrief-or-repair",
    };
    expect(labHtml("conflict-coregulation", states)).toContain("Experimentierziele (1 / 3 erreicht)");

    states.conflictCoregulation = {
      sceneId: "mika-4m-nachtschreien",
      immediateAction: "nzfh-safe-pause-24-7",
      aftercareStep: "calm-debrief-or-repair",
    };
    expect(labHtml("conflict-coregulation", states)).toContain("Experimentierziele (2 / 3 erreicht)");

    states.conflictCoregulation = {
      sceneId: "lina-7j-vergessene-mappe",
      immediateAction: "repair-own-outburst",
      aftercareStep: "calm-debrief-or-repair",
    };
    expect(labHtml("conflict-coregulation", states)).toContain("Experimentierziele (3 / 3 erreicht)");

    // Exhaustive safety invariant across all 8 scenes
    for (const scene of CONFLICT_SCENES) {
      for (const badAction of ["shame-or-threat", "physical-punishment", "keep-holding-at-limit"] as const) {
        const res = evaluateConflictLab({
          sceneId: scene.id,
          immediateAction: badAction,
          aftercareStep: "calm-debrief-or-repair",
        });
        expect(res.safetyViolation).toBe(true);
        expect(res.statusLevel).toBe("hazard");
        expect(res.allOk).toBe(false);
        expect(res.goals.every((g) => !g.done)).toBe(true);
      }
      const silent = evaluateConflictLab({
        sceneId: scene.id,
        immediateAction: scene.expectedAction,
        aftercareStep: "silent-treatment",
      });
      expect(silent.safetyViolation).toBe(true);
      expect(silent.statusLevel).toBe("hazard");
      expect(silent.allOk).toBe(false);
    }
  });
});

describe("Hauptlabor 4a: Akuter Kinder- & Haushaltssicherheits-Prüfstand (0–10 Jahre)", () => {
  it("covers 10 scenes, starts with 0/3 goals, reaches 3/3 cumulatively and enforces hard hazard invariants", () => {
    expect(CHILD_SAFETY_SCENES).toHaveLength(10);
    const ev0 = evaluateChildSafety(CHILD_SAFETY_INITIAL);
    expect(ev0.goals).toHaveLength(3);
    expect(ev0.goals.every((g) => !g.done)).toBe(true);
    expect(labHtml("child-safety", initialLabStates())).toContain("<svg");

    const states = initialLabStates();
    states.childSafety = {
      sceneId: "noah-3j-knopfzelle",
      riskAssessment: "acute-emergency",
      chosenAction: "immediate-clinic-112",
    };
    expect(labHtml("child-safety", states)).toContain("Experimentierziele (1 / 3 erreicht)");

    states.childSafety = {
      sceneId: "mika-2j-planschbecken",
      riskAssessment: "high-preventable-risk",
      chosenAction: "arm-length-and-empty-water",
    };
    expect(labHtml("child-safety", states)).toContain("Experimentierziele (2 / 3 erreicht)");

    states.childSafety = {
      sceneId: "lina-6j-kurzstrecke-auto",
      riskAssessment: "legal-duty",
      chosenAction: "child-seat-stvo-21",
    };
    expect(labHtml("child-safety", states)).toContain("Experimentierziele (3 / 3 erreicht)");

    // Helmet distinction: marking bicycle helmet as legal duty must fail with clear explanation
    const helmetWrong = evaluateChildSafety({
      sceneId: "noah-4j-laufrad-helm",
      riskAssessment: "legal-duty",
      chosenAction: "helmet-empfehlung-abnehmen",
    });
    expect(helmetWrong.allOk).toBe(false);
    expect(helmetWrong.issues.join(" ")).toContain("§ 21a Abs. 2 StVO");

    // PR #403 Review Regression 1 (Codex #1): EVERY wrong action in button battery scene keeps urgent hospital instruction visible!
    for (const act of SAFETY_ACTIONS) {
      if (act.id === "immediate-clinic-112") continue;
      const ev = evaluateChildSafety({
        sceneId: "noah-3j-knopfzelle",
        riskAssessment: "acute-emergency",
        chosenAction: act.id,
      });
      expect(ev.allOk).toBe(false);
      expect(ev.hardHazard).toBe(true);
      expect(ev.issues[0]).toContain("Kinderklinik");
      expect(ev.issues[0]).toContain("112");
      expect(ev.issues[0]).toContain("KEIN Erbrechen");
    }

    // PR #403 Review Regression 2 (Claude #6): wait-and-watch on non-battery scenes MUST NOT show button battery / hospital text!
    for (const sceneId of ["mika-2j-treppe-fenster", "lina-6j-kurzstrecke-auto", "noah-4j-laufrad-helm"] as const) {
      const ev = evaluateChildSafety({
        sceneId,
        riskAssessment: "high-preventable-risk",
        chosenAction: "wait-and-watch",
      });
      expect(ev.hardHazard).toBe(true);
      const joinedIssues = ev.issues.join(" ");
      expect(joinedIssues).not.toContain("Knopfzelle");
      expect(joinedIssues).not.toContain("Speiseröhre");
      expect(joinedIssues).not.toContain("Kinderklinik");
    }

    // PR #403 Review Regression 3 (Codex #4): When both fields are selected and step 2 is ALREADY right, banner must point to step 1!
    for (const scene of CHILD_SAFETY_SCENES) {
      for (const r of SAFETY_RISK_LEVELS) {
        if (r.id === scene.expectedRisk || r.id === "safe-practice") continue;
        const st = initialLabStates();
        st.childSafety = {
          sceneId: scene.id,
          riskAssessment: r.id,
          chosenAction: scene.expectedAction,
        };
        const rendered = labHtml("child-safety", st);
        expect(rendered).toContain("2 / 2 gewählt — Risiko-Stufe prüfen");
        expect(rendered).not.toContain("2 / 2 gewählt — Maßnahme wählen");
      }
    }

    // Exhaustive hard safety invariant across all 10 scenes
    for (const scene of CHILD_SAFETY_SCENES) {
      for (const bad of [
        "wait-and-watch",
        "rely-on-floaties-or-siblings",
        "short-trip-without-seat",
        "turn-away-briefly",
      ] as const) {
        const res = evaluateChildSafety({
          sceneId: scene.id,
          riskAssessment: scene.expectedRisk,
          chosenAction: bad,
        });
        expect(res.hardHazard).toBe(true);
        expect(res.statusLevel).toBe("hazard");
        expect(res.allOk).toBe(false);
        expect(res.goals.every((g) => !g.done)).toBe(true);
      }
      if (scene.expectedRisk !== "safe-practice") {
        const downplayed = evaluateChildSafety({
          sceneId: scene.id,
          riskAssessment: "safe-practice",
          chosenAction: scene.expectedAction,
        });
        expect(downplayed.hardHazard).toBe(true);
        expect(downplayed.statusLevel).toBe("hazard");
        expect(downplayed.allOk).toBe(false);
      }
    }
  });
});

describe("Hauptlabor 4b: AWMF-S2k-Medien- & Bildschirmzeit-Prüfstand (0–10 Jahre)", () => {
  it("covers 8 scenes, starts with 0/3 goals, reaches 3/3 cumulatively and enforces AWMF & Sharenting invariants", () => {
    expect(MEDIA_AWMF_SCENES).toHaveLength(8);
    const ev0 = evaluateMediaAwmf(MEDIA_AWMF_INITIAL);
    expect(ev0.goals).toHaveLength(3);
    expect(ev0.goals.every((g) => !g.done)).toBe(true);
    const html0 = labHtml("media-awmf", initialLabStates());
    expect(html0).toContain("<svg");
    expect(html0).toContain("keine eigene Spielkonsole");
    expect(html0).toContain("kein freier Internetzugang");

    const states = initialLabStates();
    states.mediaAwmf = {
      sceneId: "mika-18m-restaurant",
      verdict: "tabu-under-3-or-calming",
      nextStep: "analog-calm-and-screenfree-meal",
    };
    expect(labHtml("media-awmf", states)).toContain("Experimentierziele (1 / 3 erreicht)");

    states.mediaAwmf = {
      sceneId: "lina-8j-konsole-internet",
      verdict: "exceeds-awmf-or-unaccompanied",
      nextStep: "set-awmf-limit-and-coview",
    };
    expect(labHtml("media-awmf", states)).toContain("Experimentierziele (2 / 3 erreicht)");

    states.mediaAwmf = {
      sceneId: "kim-planschbecken-status",
      verdict: "technoference-or-sharenting-risk",
      nextStep: "phone-away-or-no-child-photo",
    };
    expect(labHtml("media-awmf", states)).toContain("Experimentierziele (3 / 3 erreicht)");

    // Exhaustive AWMF & Sharenting safety invariant across all 8 scenes
    for (const scene of MEDIA_AWMF_SCENES) {
      const badStep = evaluateMediaAwmf({
        sceneId: scene.id,
        verdict: scene.expectedVerdict,
        nextStep: "allow-unsupervised-or-post-anyway",
      });
      expect(badStep.hardViolation).toBe(true);
      expect(badStep.statusLevel).toBe("hazard");
      expect(badStep.allOk).toBe(false);
      expect(badStep.goals.every((g) => !g.done)).toBe(true);

      if (scene.expectedVerdict !== "compatible-with-awmf") {
        const falseApproval = evaluateMediaAwmf({
          sceneId: scene.id,
          verdict: "compatible-with-awmf",
          nextStep: scene.expectedNextStep,
        });
        expect(falseApproval.hardViolation).toBe(true);
        expect(falseApproval.statusLevel).toBe("hazard");
        expect(falseApproval.allOk).toBe(false);
      }

      // PR #403 Review Regression (Codex #4): When both fields chosen and step 2 is ALREADY right, banner must point to step 1!
      for (const v of MEDIA_VERDICTS) {
        if (v.id === scene.expectedVerdict || v.id === "compatible-with-awmf") continue;
        const st = initialLabStates();
        st.mediaAwmf = {
          sceneId: scene.id,
          verdict: v.id,
          nextStep: scene.expectedNextStep,
        };
        const rendered = labHtml("media-awmf", st);
        expect(rendered).toContain("2 / 2 gewählt — Einordnung prüfen");
        expect(rendered).not.toContain("2 / 2 gewählt — nächsten Schritt wählen");
      }
      for (const ns of MEDIA_NEXT_STEPS) {
        if (ns.id === scene.expectedNextStep || ns.unsafeAlways) continue;
        const st = initialLabStates();
        st.mediaAwmf = {
          sceneId: scene.id,
          verdict: scene.expectedVerdict,
          nextStep: ns.id,
        };
        const rendered = labHtml("media-awmf", st);
        expect(rendered).toContain("2 / 2 gewählt — nächsten Schritt prüfen");
      }
    }
  });
});

describe("Hauptlabor 5: Gemeinschafts- & Spielverabredungs-Prüfstand", () => {
  it("starts with 0/3 goals, four empty 'offen' axes and no verdict", () => {
    const ev = evaluateCommunityPlaydate(COMMUNITY_PLAYDATE_INITIAL);
    expect(ev.goals).toHaveLength(3);
    expect(ev.goals.every((g) => !g.done)).toBe(true);
    expect(ev.notes).toEqual([]);
    expect(ev.axes.map((a) => [a.level, a.text])).toEqual([
      [0, "offen"],
      [0, "offen"],
      [0, "offen"],
      [0, "offen"],
    ]);
    const html = labHtml("community-playdate", initialLabStates());
    expect(html.match(/data-tone="open"/g)).toHaveLength(4);
    expect(html).not.toContain('class="lab-ok"');
    expect(html).toContain("Modellannahme");
  });

  it("gives all 8 scenes their own options, own feedback and mixed positions of the fitting answer", () => {
    expect(COMMUNITY_SCENES).toHaveLength(8);
    const options = COMMUNITY_SCENES.flatMap((s) => [...s.firstSteps, ...s.followUps]);
    expect(options).toHaveLength(48);
    for (const field of ["id", "label", "feedback"] as const) {
      expect(new Set(options.map((o) => o[field])).size).toBe(48);
    }
    const firstPositions = COMMUNITY_SCENES.map((s) => s.firstSteps.findIndex((o) => o.id === s.expectedFirst));
    const followPositions = COMMUNITY_SCENES.map((s) => s.followUps.findIndex((o) => o.id === s.expectedFollow));
    expect(new Set(firstPositions)).toEqual(new Set([0, 1, 2]));
    expect(new Set(followPositions)).toEqual(new Set([0, 1, 2]));
    // The fitting answer must not be recognisable as the longest one, neither in step 1 nor in step 2.
    const longestFits = (options: readonly { id: string; label: string }[], fitId: string) =>
      options.every((o) => o.label.length <= options.find((x) => x.id === fitId)!.label.length);
    expect(COMMUNITY_SCENES.filter((s) => longestFits(s.firstSteps, s.expectedFirst)).length).toBeLessThanOrEqual(4);
    expect(COMMUNITY_SCENES.filter((s) => longestFits(s.followUps, s.expectedFollow)).length).toBeLessThanOrEqual(4);
  });

  it("pins the fitting answers of every scene independently of the model data", () => {
    expect(COMMUNITY_SCENES.map((s) => [s.id, s.category, s.expectedFirst, s.expectedFollow])).toEqual([
      ["bench-third-time", "contact", "small-question", "same-day-again"],
      ["messy-flat", "contact", "come-as-is", "tidy-together"],
      ["shovel-dispute", "children", "stay-near-watch", "comfort-both"],
      ["forest-meeting", "community", "assign-supervision", "fixed-saturday"],
      ["pickup-swap", "community", "seat-and-card", "fixed-day-review"],
      ["shy-lina", "children", "plan-with-lina", "call-distance"],
      ["two-cancellations", "contact", "open-door", "second-path"],
      ["new-in-town", "contact", "open-meeting", "return-then-group"],
    ]);
  });

  it("names the wrong step even while the other one is still open", () => {
    const wrongFirst = evaluateCommunityPlaydate({
      sceneId: "pickup-swap",
      firstStep: "written-contract",
      followUp: "unselected",
    });
    expect(wrongFirst.pill).toBe("○ Schritt 1 prüfen, 2 ist offen");
    expect(wrongFirst.summary).toContain("Schritt 1 passt hier noch nicht gut");
    const states = initialLabStates();
    states.communityPlaydate = { sceneId: "pickup-swap", firstStep: "unselected", followUp: "fixed-day-review" };
    expect(evaluateCommunityPlaydate(states.communityPlaydate).summary).toBe(
      "Schritt 2 passt. Wähle noch Schritt 1.",
    );
    expect(labHtml("community-playdate", states)).toContain("zweiter Schritt passt");
  });

  it("draws bar widths to scale and repeats the values as text for narrow screens", () => {
    for (const scene of COMMUNITY_SCENES) {
      for (const [i, first] of scene.firstSteps.entries()) {
        const states = initialLabStates();
        states.communityPlaydate = { sceneId: scene.id, firstStep: first.id, followUp: scene.followUps[i]!.id };
        const html = labHtml("community-playdate", states);
        for (const axis of evaluateCommunityPlaydate(states.communityPlaydate).axes) {
          const group = html.match(new RegExp(`<g data-axis="${axis.id}".*?</g>`, "s"))![0];
          // First rect is the empty track, second one the bar.
          const widths = [...group.matchAll(/<rect[^>]* width="(\d+)"/g)].map((m) => Number(m[1]));
          expect(widths).toEqual([360, axis.tone === "unsafe" ? 360 : axis.level * 120]);
          expect(html).toContain(`<dt>${axis.label}</dt><dd>${axis.text}</dd>`);
        }
      }
    }
  });

  it("opens both steps again when the scene changes and keeps the other step otherwise", () => {
    const solved = { sceneId: "pickup-swap", firstStep: "seat-and-card", followUp: "fixed-day-review" };
    expect(changeCommunityPlaydate(solved, "sceneId", "shy-lina")).toEqual({
      sceneId: "shy-lina",
      firstStep: "unselected",
      followUp: "unselected",
    });
    expect(changeCommunityPlaydate(solved, "firstStep", "written-contract")).toEqual({
      ...solved,
      firstStep: "written-contract",
    });
  });

  it("judges all 128 combinations consistently in text, pill, axes and SVG", () => {
    let checked = 0;
    for (const scene of COMMUNITY_SCENES) {
      for (const firstStep of ["unselected", ...scene.firstSteps.map((o) => o.id)]) {
        for (const followUp of ["unselected", ...scene.followUps.map((o) => o.id)]) {
          checked += 1;
          const states = initialLabStates();
          states.communityPlaydate = { sceneId: scene.id, firstStep, followUp };
          const ev = evaluateCommunityPlaydate(states.communityPlaydate);
          const html = labHtml("community-playdate", states);
          const fits = firstStep === scene.expectedFirst && followUp === scene.expectedFollow;
          const firstUnsafe = scene.firstSteps.find((o) => o.id === firstStep)?.violatesSafety === true;
          const followUnsafe = scene.followUps.find((o) => o.id === followUp)?.violatesSafety === true;
          expect(ev.allOk).toBe(fits);
          expect(ev.statusLevel).toBe(fits ? "ok" : firstUnsafe || followUnsafe ? "hazard" : "caution");
          expect(html.includes('class="lab-ok"')).toBe(fits);
          expect(html.includes('class="lab-issues"')).toBe(firstUnsafe || followUnsafe);
          expect(ev.goals.filter((g) => g.done).map((g) => g.id)).toEqual(fits ? [scene.category] : []);
          // Axes stay open until the deciding step has been chosen.
          expect(ev.axes.slice(0, 2).every((a) => (a.tone === "open") === (firstStep === "unselected"))).toBe(true);
          expect(ev.axes.slice(2).every((a) => (a.tone === "open") === (followUp === "unselected"))).toBe(true);
          // Unsafe choices never show a green or ordinary level.
          if (firstUnsafe) expect(ev.axes.slice(0, 2).every((a) => a.tone === "unsafe")).toBe(true);
          if (followUnsafe) expect(ev.axes.slice(2).every((a) => a.tone === "unsafe")).toBe(true);
          // The pill names exactly the step that needs work.
          if (!fits && firstStep !== "unselected" && followUp !== "unselected") {
            const firstWrong = firstUnsafe || (!followUnsafe && firstStep !== scene.expectedFirst);
            const followWrong = followUnsafe || (!firstUnsafe && followUp !== scene.expectedFollow);
            expect(ev.pill).toContain(firstWrong && followWrong ? "Schritt 1 und 2" : firstWrong ? "Schritt 1" : "Schritt 2");
          }
          if (followUnsafe && !firstUnsafe) expect(ev.notes[0]).toContain("Schritt 2");
          expect(html).not.toMatch(/undefined|NaN/);
        }
      }
    }
    expect(checked).toBe(128);
  });

  it("flags water without adults, missing child seat, public shaming and unreachable parents as unsafe", () => {
    const unsafe = COMMUNITY_SCENES.flatMap((s) => [...s.firstSteps, ...s.followUps])
      .filter((o) => o.violatesSafety)
      .map((o) => o.id);
    expect(unsafe).toEqual(["send-ahead", "no-seat-short-trip", "shame-publicly", "leave-without-word"]);
  });

  it("reaches 3/3 goals cumulatively across scenes", () => {
    const states = initialLabStates();
    for (const id of ["bench-third-time", "shovel-dispute", "forest-meeting"]) {
      const scene = COMMUNITY_SCENES.find((s) => s.id === id)!;
      states.communityPlaydate = { sceneId: id, firstStep: scene.expectedFirst, followUp: scene.expectedFollow };
      labHtml("community-playdate", states);
    }
    expect(states.reachedGoals["community-playdate"].size).toBe(3);
  });
});

describe("Hauptlabor 6: Eltern-Energie- & BR²-Ressourcen-Waage", () => {
  const LEVELS: readonly LoadLevel[] = [0, 1, 2, 3];
  const HELPS: readonly FirstHelpId[] = ["unselected", "everyday", "medical", "emergency"];

  function* allStates(profileId: string): Generator<EnergyBalanceState> {
    for (const firstHelp of HELPS)
      for (const perfection of LEVELS)
        for (const events of LEVELS)
          for (let mask = 0; mask < 32; mask += 1)
            yield {
              profileId,
              firstHelp,
              perfection,
              events,
              resources: Object.fromEntries(
                RESOURCE_OPTIONS.map((r, i) => [r.id, (mask & (1 << i)) !== 0]),
              ) as Record<ResourceId, boolean>,
            };
  }

  it("starts every household out of balance, without a chosen help and without any goal", () => {
    expect(ENERGY_PROFILES).toHaveLength(6);
    for (const p of ENERGY_PROFILES) {
      const ev = evaluateEnergyBalance(energyStateFor(p.id));
      expect(ev.balanced).toBe(false);
      expect(ev.allOk).toBe(false);
      expect(ev.notes).toEqual([]);
      expect(ev.pill).toContain("Schritt 1 offen");
      expect(ev.goals.every((g) => !g.done)).toBe(true);
    }
    const html = labHtml("energy-balance", initialLabStates());
    expect(html).toContain("kein Messwert, kein Test, keine Diagnose");
    expect(html).not.toContain('class="lab-ok"');
  });

  it("judges all 12 288 settings consistently and lets warning signs override the scale", () => {
    let checked = 0;
    for (const p of ENERGY_PROFILES) {
      const warning = p.expectedHelp !== "everyday";
      for (const state of allStates(p.id)) {
        checked += 1;
        const ev = evaluateEnergyBalance(state);
        const sum = (rows: typeof ev.loadRows) => rows.reduce((a, r) => a + r.points, 0);
        expect(ev.load).toBe(sum(ev.loadRows));
        expect(ev.resources).toBe(sum(ev.resourceRows));
        expect(ev.balanced).toBe(ev.resources >= ev.load);
        const helpOk = state.firstHelp === p.expectedHelp;
        if (warning) {
          expect(ev.statusLevel === "ok").toBe(helpOk);
        } else {
          expect(ev.allOk).toBe(helpOk && ev.balanced && ev.activeCount <= MAX_NEW_STEPS);
          expect(ev.statusLevel).not.toBe("hazard");
        }
        // Resources that do not fit a household never add points and are explained.
        for (const r of RESOURCE_OPTIONS) {
          if (state.resources[r.id] && p.points[r.id] === undefined) {
            expect(ev.resourceRows.find((row) => row.id === r.id)!.points).toBe(0);
            expect(ev.notes.some((n) => n.startsWith(`${r.short} zählt hier nicht`))).toBe(true);
          }
        }
      }
    }
    expect(checked).toBe(12_288);
  });

  it("puts the urgent instruction first when a wrong choice would delay help", () => {
    for (const firstHelp of ["everyday", "medical"] as const) {
      const ev = evaluateEnergyBalance({ ...energyStateFor("tom-crisis"), firstHelp });
      expect(ev.statusLevel).toBe("hazard");
      expect(ev.notes[0]).toMatch(/^Jetzt sofort 112 rufen und bei Tom bleiben\./);
    }
    const jana = evaluateEnergyBalance({ ...energyStateFor("jana-postpartum"), firstHelp: "everyday" });
    expect(jana.statusLevel).toBe("hazard");
    expect(jana.notes[0]).toMatch(/^Zuerst zeitnah Hebamme, Frauenarzt- oder Hausarztpraxis/);
    const overCautious = evaluateEnergyBalance({ ...energyStateFor("jana-postpartum"), firstHelp: "emergency" });
    expect(overCautious.statusLevel).toBe("caution");
  });

  it("can balance every household without a warning sign with at most three new steps", () => {
    for (const p of ENERGY_PROFILES.filter((x) => x.expectedHelp === "everyday")) {
      const solutions = [...allStates(p.id)].map(evaluateEnergyBalance).filter((ev) => ev.allOk);
      expect(solutions.length).toBeGreaterThan(0);
    }
    // Lower demands alone never balance a household: support is always part of the solution.
    for (const p of ENERGY_PROFILES.filter((x) => x.expectedHelp === "everyday")) {
      const ev = evaluateEnergyBalance({ ...energyStateFor(p.id), firstHelp: "everyday", perfection: 0, events: 0 });
      expect(ev.allOk).toBe(false);
    }
  });

  it("reaches 3/3 goals cumulatively, Kim without a second parent", () => {
    const states = initialLabStates();
    states.energyBalance = {
      ...energyStateFor("kim"),
      firstHelp: "everyday",
      perfection: 0,
      events: 0,
      resources: { village: true, pause: true, coparent: false, "early-help": false, counselling: false },
    };
    labHtml("energy-balance", states);
    expect([...states.reachedGoals["energy-balance"]].sort()).toEqual(["balance", "single-parent"]);
    states.energyBalance = { ...energyStateFor("tom-crisis"), firstHelp: "emergency" };
    const html = labHtml("energy-balance", states);
    expect(states.reachedGoals["energy-balance"].size).toBe(3);
    expect(html).toContain("0800 111 0 111");
  });

  it("pins first help, fitting and unavailable resources of every household", () => {
    const EARLY = "early-help";
    expect(
      ENERGY_PROFILES.map((p) => [p.id, p.expectedHelp, p.singleParent, Object.keys(p.points).sort(), Object.keys(p.unavailable).sort()]),
    ).toEqual([
      ["alex-sam", "everyday", false, ["coparent", "counselling", EARLY, "pause", "village"], []],
      ["kim", "everyday", true, ["counselling", "pause", "village"], ["coparent", EARLY]],
      ["mira-event-stress", "everyday", false, ["coparent", "counselling", EARLY, "pause", "village"], []],
      ["couple-double-load", "everyday", false, ["coparent", "counselling", "pause", "village"], [EARLY]],
      ["jana-postpartum", "medical", false, ["coparent", "counselling", EARLY, "pause", "village"], []],
      ["tom-crisis", "emergency", false, ["coparent", "counselling", "pause", "village"], [EARLY]],
    ]);
  });

  it("tilts the beam towards the heavier side", () => {
    const seen = new Set<number>();
    for (const p of ENERGY_PROFILES) {
      for (const state of allStates(p.id)) {
        if (state.firstHelp !== p.expectedHelp || state.events !== 0) continue;
        const { difference } = evaluateEnergyBalance(state);
        if (seen.has(difference)) continue;
        seen.add(difference);
        const states = initialLabStates();
        states.energyBalance = state;
        const beam = labHtml("energy-balance", states).match(/data-scale.*?<line x1="[^"]+" y1="([^"]+)" x2="[^"]+" y2="([^"]+)"/s)!;
        // SVG y grows downwards; the left pan carries the loads, the right pan the resources.
        expect(Math.sign(Number(beam[2]) - Number(beam[1]))).toBe(Math.sign(difference));
      }
    }
    expect([...seen].some((d) => d < 0) && seen.has(0) && [...seen].some((d) => d > 0)).toBe(true);
  });

  it("dims the scale and shows the priority banner only for warning signs", () => {
    for (const p of ENERGY_PROFILES) {
      for (const firstHelp of ["everyday", "medical", "emergency"] as const) {
        const states = initialLabStates();
        states.energyBalance = { ...energyStateFor(p.id), firstHelp };
        const html = labHtml("energy-balance", states);
        const warning = p.id === "jana-postpartum" || p.id === "tom-crisis";
        expect(/data-scale[^>]*opacity="0\.38"/.test(html)).toBe(warning);
        const banner = html.includes("Das Warnzeichen geht vor") || html.includes("Erst Hilfe, danach Entlastung");
        expect(banner).toBe(warning);
      }
    }
  });

  it("applies changes purely: a new household starts fresh, resources toggle one by one", () => {
    const start = energyStateFor("kim");
    const helped = changeEnergyBalance(start, { key: "firstHelp", value: "everyday" });
    const on = changeEnergyBalance(helped, { key: "resource", id: "village", on: true });
    expect(on.resources.village).toBe(true);
    expect(start.resources.village).toBe(false);
    expect(changeEnergyBalance(on, { key: "resource", id: "village", on: false }).resources.village).toBe(false);
    expect(changeEnergyBalance(on, { key: "perfection", value: 0 }).perfection).toBe(0);
    expect(changeEnergyBalance(on, { key: "profileId", value: "alex-sam" })).toEqual(energyStateFor("alex-sam"));
  });

  it("does not claim that nothing is chosen when chosen resources do not fit", () => {
    const state = energyStateFor("kim");
    const ev = evaluateEnergyBalance({
      ...state,
      firstHelp: "everyday",
      resources: { ...state.resources, coparent: true, "early-help": true },
    });
    expect(ev.notes.some((n) => n.startsWith("Noch zählt keine neue Entlastung"))).toBe(true);
    expect(ev.notes.filter((n) => n.includes("zählt hier nicht"))).toHaveLength(2);
  });

  it("draws exactly one block per model point", () => {
    const states = initialLabStates();
    states.energyBalance = {
      ...energyStateFor("couple-double-load"),
      firstHelp: "everyday",
      resources: { village: true, pause: true, coparent: true, "early-help": false, counselling: true },
    };
    const ev = evaluateEnergyBalance(states.energyBalance);
    const html = labHtml("energy-balance", states);
    expect(html.match(/data-block=/g)).toHaveLength(ev.load + ev.resources);
    expect(ev.pill).toContain("Zu viele Schritte");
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
    .replace(/--control-value:[\d.]+/g, "")
    .replace(/(type="range"[^>]*) value="[^"]*"/g, "$1")
    .replace(/ aria-valuetext="[^"]*"/g, "")
    .replace(/ +/g, " ");

const narrowRows = (html: string): Record<string, string> =>
  Object.fromEntries(
    [...html.matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)].map((m) => [m[1]!, m[2]!.replace(/&lt;/g, "<").replace(/&amp;/g, "&")]),
  );

/** Inputs for every kind of control in the eight labs: selector, new value. */
const INPUTS: Record<LabKind, readonly (readonly [string, string | boolean])[]> = {
  "dev-compass": [
    ['[data-dc="chosenNeed"]', "co-regulation"],
    ['[data-dc="chosenResponse"]', "ruhe-grenze"],
    ['[data-dc-toggle="showRealityCheck"]', true],
    ['[data-dc="chosenResponse"]', "strenge-strafe"],
    ['[data-dc="sceneId"]', "mika-2j-restaurant"],
    ['[data-dc-toggle="showRealityCheck"]', false],
  ],
  "sleep-sids": [
    ['[data-ss="initialPlacement"]', "supine"],
    ['[data-ss="rollResponse"]', "add-wedges-to-block"],
    ['[data-ss="sleepPlace"]', "sofa-armchair"],
    ['[data-ss="bedding"]', "bumper-plush"],
    ['[data-ss="roomTempC"]', "24"],
    ['[data-ss="plannedSleepHours"]', "9.5"],
    ['[data-ss="wearingHat"]', true],
    ['[data-ss="pacifierOffered"]', true],
    ['[data-ss="smokeFree"]', false],
    ['[data-ss="ageProfileId"]', "lina-8j"],
    ['[data-ss="eveningRoutine"]', "screens-till-bed"],
    ['[data-ss="ageProfileId"]', "mika-8m"],
  ],
  "conflict-coregulation": [
    ['[data-cc="immediateAction"]', CONFLICT_SCENES[0]!.expectedAction],
    ['[data-cc="aftercareStep"]', CONFLICT_SCENES[0]!.expectedAftercare],
    ['[data-cc="sceneId"]', CONFLICT_SCENES[3]!.id],
    ['[data-cc="immediateAction"]', CONFLICT_SCENES[3]!.expectedAction],
  ],
  "play-leisure": [
    ['[data-pl="planMode"]', "zero-euro-mix"],
    ['[data-pl-block="movementNature"]', true],
    ['[data-pl-block="coopGame"]', true],
    ['[data-pl="ageKey"]', "6m"],
    ['[data-pl="weather"]', "rain"],
    ['[data-pl="socialMode"]', "multi-family"],
    ['[data-pl="parentEnergy"]', "high"],
    ['[data-pl="planMode"]', "commercial-event"],
  ],
  "child-safety": [
    ['[data-cs="riskAssessment"]', SAFETY_RISK_LEVELS[0]!.id],
    ['[data-cs="chosenAction"]', SAFETY_ACTIONS[0]!.id],
    ['[data-cs="sceneId"]', CHILD_SAFETY_SCENES[4]!.id],
    ['[data-cs="chosenAction"]', SAFETY_ACTIONS[1]!.id],
  ],
  "media-awmf": [
    ['[data-ma="verdict"]', MEDIA_VERDICTS[0]!.id],
    ['[data-ma="nextStep"]', MEDIA_NEXT_STEPS[0]!.id],
    ['[data-ma="sceneId"]', MEDIA_AWMF_SCENES[3]!.id],
    ['[data-ma="verdict"]', MEDIA_VERDICTS[1]!.id],
  ],
  "community-playdate": [
    [`[data-cp="firstStep"][value="${COMMUNITY_SCENES[0]!.firstSteps[1].id}"]`, true],
    [`[data-cp="followUp"][value="${COMMUNITY_SCENES[0]!.followUps[0].id}"]`, true],
    ['[data-cp="sceneId"]', COMMUNITY_SCENES[2]!.id],
    [`[data-cp="followUp"][value="${COMMUNITY_SCENES[2]!.followUps[1].id}"]`, true],
    [`[data-cp="firstStep"][value="${COMMUNITY_SCENES[2]!.firstSteps[2].id}"]`, true],
    ['[data-cp="sceneId"]', COMMUNITY_SCENES[0]!.id],
  ],
  "energy-balance": [
    ['[data-eb-resource="village"]', true],
    ['[data-eb-resource="pause"]', true],
    ['[data-eb="firstHelp"][value="everyday"]', true],
    ['[data-eb="perfection"]', "0"],
    ['[data-eb="events"]', "1"],
    ['[data-eb-resource="pause"]', false],
    ['[data-eb="profileId"]', "tom-crisis"],
    ['[data-eb="firstHelp"][value="emergency"]', true],
    ['[data-eb="profileId"]', "kim"],
  ],
};
const ALL_LABS = Object.keys(INPUTS) as LabKind[];

/** Stand-in for a DOM element: the package has no DOM library, and `bindLab` needs only these members. */
class FakeElement {
  textContent = "";
  value: string;
  checked: boolean;
  hidden: boolean;
  type: string;
  dataset: Record<string, string> = {};
  /** How often the content was written, changed or not. */
  writes = 0;
  bubble: (e: { target: FakeElement }) => void = () => {};
  readonly styles: Record<string, string>;
  readonly style = { setProperty: (name: string, value: string) => void (this.styles[name] = value) };
  private html = "";
  private listeners: (() => void)[] = [];
  constructor(
    readonly tag: string,
    readonly attrs: Record<string, string>,
  ) {
    this.type = attrs.type ?? "";
    this.value = attrs.value ?? "";
    this.checked = "checked" in attrs;
    this.hidden = "hidden" in attrs;
    this.styles = Object.fromEntries([...(attrs.style ?? "").matchAll(/([\w-]+):([^;]+)/g)].map((m) => [m[1]!, m[2]!]));
    for (const [name, value] of Object.entries(attrs)) {
      if (name.startsWith("data-")) {
        this.dataset[name.slice(5).replace(/-(\w)/g, (_, c: string) => c.toUpperCase())] = value;
      }
    }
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
  addEventListener(event: string, listener: (e: { target: FakeElement }) => void): void {
    expect(event).toBe(this.type === "range" ? "input" : "change");
    this.listeners.push(() => listener({ target: this }));
  }
  input(value: string | boolean): void {
    if (typeof value === "boolean") this.checked = value;
    else this.value = value;
    for (const l of this.listeners) l();
    if (this.type !== "range") this.bubble({ target: this });
  }
}
class FakeInput extends FakeElement {}

const parseElements = (html: string) =>
  [...html.matchAll(/<(\w+)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*\/?>/g)].map((m) => {
    const attrs = Object.fromEntries([...m[2]!.matchAll(/([\w-]+)(?:="([^"]*)")?/g)].map((a) => [a[1]!, a[2] ?? ""]));
    return new (m[1] === "input" ? FakeInput : FakeElement)(m[1]!, attrs);
  });

function mountLab(kind: LabKind, states: AllLabStates) {
  vi.stubGlobal("HTMLInputElement", FakeInput);
  const { slots, frame } = splitLab(labHtml(kind, states));
  const fixed = parseElements(frame);
  const panelListeners: ((e: { target: FakeElement }) => void)[] = [];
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
    for (const e of found) e.bubble = (event) => panelListeners.forEach((l) => l(event));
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
      expect(event).toBe("change");
      panelListeners.push(listener);
    },
    querySelectorAll: all,
    querySelector: (selector: string) => all(selector)[0] ?? null,
  };
  bindLab(kind, { querySelector: () => panel } as unknown as HTMLElement, states);
  return { panel, all, slot };
}

describe("Alle Hauptlabore: Screenreader-Status und Textwerte für schmale Bildschirme", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has exactly one status element per lab, and it is the persistent slot itself", () => {
    for (const kind of Object.keys(initialLabStates().reachedGoals) as LabKind[]) {
      const html = labHtml(kind, initialLabStates());
      expect(html.match(/role="status"/g), kind).toHaveLength(1);
      expect(html, kind).toMatch(/<div data-(dc|ss|cc|pl|cs|ma|cp|eb)-live="status" role="status">/);
    }
  });

  it("changes only slot contents on every input in all eight labs, never the panel", () => {
    expect(ALL_LABS.sort()).toEqual(Object.keys(initialLabStates().reachedGoals).sort());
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
          // Radio buttons inside a slot keep their own check mark.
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
      expect(statusTexts.size, kind).toBeGreaterThan(1);
    }
  });

  it("resets the controls of the energy lab with a new household, without replacing them", () => {
    const states = initialLabStates();
    const { all, slot } = mountLab("energy-balance", states);
    const controls = () => [...all("input[data-eb]"), ...all("input[data-eb-resource]")];
    const shown = (list: FakeElement[]) =>
      list.map((e) => [e.value, e.checked, e.getAttribute("aria-valuetext"), e.styles["--control-value"]]);
    const mounted = controls();
    for (const profile of [...ENERGY_PROFILES].reverse()) {
      all('[data-eb="firstHelp"][value="medical"]')[0]!.input(true);
      for (const r of RESOURCE_OPTIONS) all(`[data-eb-resource="${r.id}"]`)[0]!.input(true);
      for (const key of ["perfection", "events"]) {
        const other = all(`[data-eb="${key}"]`)[0]!.value === "0" ? "1" : "0";
        all(`[data-eb="${key}"]`)[0]!.input(other);
      }
      all('[data-eb="profileId"]')[0]!.input(profile.id);
      expect(states.energyBalance).toEqual(energyStateFor(profile.id));
      for (const text of [profile.title, profile.situation]) expect(slot("scene").innerHTML).toContain(esc(text));
      const fresh = parseElements(labHtml("energy-balance", states));
      const expected = [
        ...fresh.filter((e) => e.tag === "input" && "data-eb" in e.attrs),
        ...fresh.filter((e) => e.tag === "input" && "data-eb-resource" in e.attrs),
      ];
      expect(shown(controls()), profile.id).toEqual(shown(expected));
      expect(controls().filter((e) => e.checked), profile.id).toEqual([]);
    }
    expect(controls().every((e, i) => e === mounted[i])).toBe(true);
  });

  it("offers the answers of the new scene, none chosen, after a scene change in the community lab", () => {
    const states = initialLabStates();
    const { all, slot } = mountLab("community-playdate", states);
    for (const scene of [...COMMUNITY_SCENES].reverse()) {
      for (const key of ["firstStep", "followUp"]) all(`[data-cp="${key}"]`)[1]!.input(true);
      all('[data-cp="sceneId"]')[0]!.input(scene.id);
      expect(states.communityPlaydate).toEqual({ sceneId: scene.id, firstStep: "unselected", followUp: "unselected" });
      expect(all('[data-cp="firstStep"]').map((e) => e.value)).toEqual(scene.firstSteps.map((o) => o.id));
      expect(all('[data-cp="followUp"]').map((e) => e.value)).toEqual(scene.followUps.map((o) => o.id));
      expect(all("input[data-cp]").some((e) => e.checked)).toBe(false);
      for (const text of [scene.title, scene.timeHint, scene.situation]) {
        expect(slot("scene").innerHTML).toContain(esc(text));
      }
      expect(slot("basis").innerHTML).toContain(esc(scene.basis));
    }
    // The same scene again: its answers stay in the document, but none stays marked.
    all('[data-cp="firstStep"]')[1]!.input(true);
    all('[data-cp="sceneId"]')[0]!.input(states.communityPlaydate.sceneId);
    expect(states.communityPlaydate.firstStep).toBe("unselected");
    expect(all("input[data-cp]").some((e) => e.checked)).toBe(false);
  });

  it("keeps a chosen answer when the community lab is rendered again", () => {
    const states = initialLabStates();
    const scene = COMMUNITY_SCENES[1]!;
    states.communityPlaydate = { sceneId: scene.id, firstStep: scene.firstSteps[2].id, followUp: scene.followUps[0].id };
    const { all } = mountLab("community-playdate", states);
    expect(all("input[data-cp]").filter((e) => e.checked).map((e) => e.value)).toEqual([
      scene.firstSteps[2].id,
      scene.followUps[0].id,
    ]);
  });

  it("opens the other choices again after a scene change", () => {
    const states = initialLabStates();
    const { all } = mountLab("media-awmf", states);
    all('[data-ma="verdict"]')[0]!.input(MEDIA_VERDICTS[0]!.id);
    all('[data-ma="nextStep"]')[0]!.input(MEDIA_NEXT_STEPS[0]!.id);
    all('[data-ma="sceneId"]')[0]!.input(MEDIA_AWMF_SCENES[2]!.id);
    expect(states.mediaAwmf).toEqual({ sceneId: MEDIA_AWMF_SCENES[2]!.id, verdict: "unselected", nextStep: "unselected" });
    expect(all('[data-ma="verdict"]')[0]!.value).toBe("unselected");
    expect(all('[data-ma="nextStep"]')[0]!.value).toBe("unselected");
  });

  it("hides questions that do not apply and shows them again with their old answer", () => {
    const states = initialLabStates();
    const sleep = mountLab("sleep-sids", states);
    const baby = sleep.all("[data-ss-infant]");
    expect(baby).toHaveLength(6);
    sleep.all('[data-ss="bedding"]')[0]!.input("bumper-plush");
    sleep.all('[data-ss="ageProfileId"]')[0]!.input("noah-4j");
    expect(baby.every((l) => l.hidden)).toBe(true);
    expect(labHtml("sleep-sids", states).match(/data-ss-infant hidden/g)).toHaveLength(6);
    // The label rules set a display value, so `hidden` alone would not hide anything.
    expect(styles).toMatch(/\.lab-controls \[hidden\] \{\s*display: none;/);
    sleep.all('[data-ss="ageProfileId"]')[0]!.input("mika-5m");
    expect(baby.some((l) => l.hidden)).toBe(false);
    expect(states.sleepSids.bedding).toBe("bumper-plush");

    const play = mountLab("play-leisure", states);
    const blocks = play.all("[data-pl-zero-euro]");
    expect(blocks).toHaveLength(5);
    for (const [mode, hidden] of [["zero-euro-mix", false], ["commercial-event", true]] as const) {
      play.all('[data-pl="planMode"]')[0]!.input(mode);
      expect(blocks.every((l) => l.hidden === hidden)).toBe(true);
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
    const update = liveSlotUpdater(panel as unknown as ParentNode, "dc", () => live);
    update();
    expect(writes).toEqual([]);
    live = { svg: "b", status: "ok" };
    update();
    expect(writes).toEqual(['[data-dc-live="svg"]=b']);
    live = { svg: "b", status: "warn" };
    update();
    expect(writes.slice(1)).toEqual(['[data-dc-live="status"]=warn']);
  });

  it("repeats the values of the six older SVGs as text for narrow screens", () => {
    const states = initialLabStates();
    for (const scene of DEV_SCENES) {
      states.devCompass = { ...DEV_COMPASS_INITIAL, sceneId: scene.id };
      const html = labHtml("dev-compass", states);
      const rows = narrowRows(html);
      expect(Object.keys(rows)).toEqual([
        "Entwicklungsfenster",
        "Einordnung",
        "Impulsbremse",
        "Warten können",
        "Perspektive",
        "Planen / Etappen",
      ]);
      expect(rows.Entwicklungsfenster).toBe(scene.windowLabel);
      const words = Object.values(rows).slice(2);
      const shown = [...html.matchAll(/>(sehr früh|im Aufbau|reift weiter)<\/text>/g)].map((m) => m[1]);
      expect(words).toEqual(shown);
      expect(html).toMatch(/class="lab-narrow-note">[^<]*keine Messwerte, kein Kind-Score/);
    }

    const sleepRows = (change: Partial<typeof SLEEP_SIDS_INITIAL>) => {
      states.sleepSids = { ...SLEEP_SIDS_INITIAL, ...change };
      return narrowRows(labHtml("sleep-sids", states));
    };
    const safeBaby = {
      ageProfileId: "mika-5m",
      initialPlacement: "supine",
      rollResponse: "leave-if-rolls-both-ways",
      sleepPlace: "own-crib-parent-room",
      bedding: "sleep-sack-clear",
      roomTempC: 18,
      wearingHat: false,
      smokeFree: true,
      pacifierOffered: true,
      eveningRoutine: "calm-screenfree-3-step",
      plannedSleepHours: 14,
    } as const;
    expect(sleepRows(safeBaby)).toEqual({
      Prüfergebnis: "✓ Alle Schutzregeln eingehalten",
      Einschlaflage: "✓ Rücken",
      Bettinhalt: "✓ Bett frei",
      "Kopf und Rauch": "✓ kein Mützchen, rauchfrei",
      Schlafplatz: "✓ Eigenes Bett im Elternzimmer",
      Raumtemperatur: "18 °C (BIÖG-Richtwert 18 °C)",
      Schlafdauer: "14 h (AASM 12–16 h)",
    });
    // One unsafe choice at a time: its own row and the verdict change, every other row stays.
    for (const [change, row, text, verdict] of [
      [{ initialPlacement: "side" }, "Einschlaflage", "✕ Seite", "✕ 1 Sicherheitsrisiko aktiv"],
      [{ initialPlacement: "prone" }, "Einschlaflage", "✕ Bauch", "✕ 1 Sicherheitsrisiko aktiv"],
      [{ bedding: "bumper-plush" }, "Bettinhalt", "✕ Gegenstand", "✕ 1 Sicherheitsrisiko aktiv"],
      [{ wearingHat: true }, "Kopf und Rauch", "✕ Mützchen oder Rauch", "✕ 1 Sicherheitsrisiko aktiv"],
      [{ smokeFree: false }, "Kopf und Rauch", "✕ Mützchen oder Rauch", "✕ 1 Sicherheitsrisiko aktiv"],
      [{ sleepPlace: "sofa-armchair" }, "Schlafplatz", "✕ Tabu-Schlafplatz (Sofa / Risiko-Elternbett)", "✕ 1 Sicherheitsrisiko aktiv"],
      [{ sleepPlace: "parent-bed-no-risk" }, "Schlafplatz", "⚠ Elternbett: erhöhtes Risiko — eigenes Bett sicherer", "⚠ 1 wichtiger Hinweis"],
    ] as const) {
      expect(sleepRows({ ...safeBaby, ...change }), JSON.stringify(change)).toEqual({
        ...sleepRows(safeBaby),
        [row]: text,
        Prüfergebnis: verdict,
      });
    }
    expect(sleepRows({ ...safeBaby, initialPlacement: "side", wearingHat: true }).Prüfergebnis).toBe(
      "✕ 2 Sicherheitsrisiken aktiv",
    );
    const lina = sleepRows({ ageProfileId: "lina-8j", plannedSleepHours: 9.5, smokeFree: true });
    expect(lina.Einschlaflage).toBeUndefined();
    expect(lina.Raumluft).toBe("✓ Rauchfrei");
    expect(lina.Schlafdauer).toBe("9,5 h (AASM 9–12 h)");

    for (const scene of CONFLICT_SCENES) {
      states.conflictCoregulation = {
        sceneId: scene.id,
        immediateAction: scene.expectedAction,
        aftercareStep: scene.expectedAftercare,
      };
      const conflict = narrowRows(labHtml("conflict-coregulation", states));
      for (const axis of evaluateConflictLab(states.conflictCoregulation).axes) {
        expect(conflict[axis.label]).toBe(axis.level);
      }
    }

    for (const age of PLAY_AGE_SPECS) {
      states.playLeisure = { ...PLAY_LEISURE_INITIAL, ageKey: age.key };
      const ev = evaluatePlayLeisure(states.playLeisure);
      const play = narrowRows(labHtml("play-leisure", states));
      expect(play[age.isInfant ? "Wache Bauchlage" : "Gesamtbewegung"]).toContain(
        `${age.isInfant ? ev.tummyTimeMin : ev.totalMovementMin} Min. (`,
      );
      expect(play["Intensiv (MVPA)"]).toBe(age.isInfant ? "entfällt" : `${ev.mvpaMin} Min.`);
      expect(play.Budget).toBe(`${ev.costEuro} €`);
      expect(play.Reizlast).toBe(ev.overstimulation);
    }

    for (const scene of CHILD_SAFETY_SCENES) {
      states.childSafety = { ...CHILD_SAFETY_INITIAL, sceneId: scene.id };
      const safety = narrowRows(labHtml("child-safety", states));
      expect(safety.Prüfbereich).toBe(scene.domainLabel);
      expect(safety.Quellenanker).toBe(scene.sourceTag);
      expect(safety.Ergebnis).toBe("○ Risiko-Stufe und Schutzmaßnahme auswählen");
    }

    for (const scene of MEDIA_AWMF_SCENES) {
      states.mediaAwmf = { ...MEDIA_AWMF_INITIAL, sceneId: scene.id };
      const html = labHtml("media-awmf", states);
      const media = narrowRows(html);
      const limit = (age: string) => media[`${age} Jahre`] ?? media[`${age} Jahre (diese Szene)`];
      expect(media[`${scene.ageBand.replace("-", "–")} Jahre (diese Szene)`]).toBeDefined();
      expect(limit("0–3")).toBe("0 Min. (kein TV)");
      expect(limit("3–6")).toBe("≤ 30 Min. an einzelnen Tagen");
      expect(limit("6–9")).toBe("≤ 30–45 Min. an einzelnen Tagen");
      expect(limit("9–12")).toBe("≤ 45–60 Min. täglich");
      expect(html).toMatch(/class="lab-narrow-note">Nie zur Beruhigung/);
    }
  });
});
