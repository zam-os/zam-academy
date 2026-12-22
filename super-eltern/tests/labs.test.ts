import { describe, expect, it } from "vitest";
import { initialLabStates, labHtml } from "../src/labs";
import {
  CHILD_SAFETY_INITIAL,
  CHILD_SAFETY_SCENES,
  evaluateChildSafety,
  SAFETY_ACTIONS,
  SAFETY_RISK_LEVELS,
} from "../src/models/child-safety-lab";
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
