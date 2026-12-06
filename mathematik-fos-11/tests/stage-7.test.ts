import { STAGE_BEDINGT } from "../src/curriculum/stage-7-bedingt";
import type { LabView } from "../src/lab/svg";
import { BEDINGT_VIEWS } from "../src/lab/views-bedingt";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_7 } from "./witnesses-stage-7";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_BEDINGT,
  views: BEDINGT_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_7,
  lb: { NT: 5 },
  lessons: [
    { id: "b1-bedingt", kind: "conditional", tracks: ["NT"] },
    { id: "b2-drei-wahrscheinlichkeiten", kind: "three-probs", tracks: ["NT"] },
    { id: "b3-unabhaengigkeit", kind: "independence", tracks: ["NT"] },
    { id: "b4-fehlinterpretationen", kind: "simpson", tracks: ["NT"] },
  ],
});
