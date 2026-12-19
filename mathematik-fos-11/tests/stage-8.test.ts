import { STAGE_KOMBINATORIK } from "../src/curriculum/stage-8-kombinatorik";
import type { LabView } from "../src/lab/svg";
import { KOMBINATORIK_VIEWS } from "../src/lab/views-kombinatorik";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_8 } from "./witnesses-stage-8";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_KOMBINATORIK,
  views: KOMBINATORIK_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_8,
  lb: { NT: 6 },
  lessons: [
    { id: "k1-zaehlprinzip", kind: "counting", tracks: ["NT"] },
    { id: "k2-variation-kombination", kind: "variation-combination", tracks: ["NT"] },
    { id: "k3-kombinatorik-wahrscheinlichkeit", kind: "comb-probability", tracks: ["NT"] },
  ],
});
