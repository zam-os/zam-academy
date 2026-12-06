import { STAGE_FUNKTIONEN } from "../src/curriculum/stage-1-funktionen";
import type { LabView } from "../src/lab/svg";
import { FUNKTIONEN_VIEWS } from "../src/lab/views-funktionen";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_1 } from "./witnesses-stage-1";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_FUNKTIONEN,
  views: FUNKTIONEN_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_1,
  lb: { T: 1, NT: 1 },
  lessons: [
    { id: "f1-funktionsbegriff", kind: "mapping", tracks: ["T", "NT"] },
    { id: "f2-linear", kind: "line-params", tracks: ["T", "NT"] },
    { id: "f3-quadratisch", kind: "parabola-forms", tracks: ["T", "NT"] },
    { id: "f4-nullstellen", kind: "roots", tracks: ["T", "NT"] },
    { id: "f5-vorzeichen", kind: "sign-chart", tracks: ["T", "NT"] },
    { id: "f6-term", kind: "term-fit", tracks: ["T", "NT"] },
    { id: "f7-schnitt-parameter", kind: "intersections", tracks: ["T", "NT"] },
    { id: "f8-sachkontext", kind: "context-model", tracks: ["T", "NT"] },
  ],
});
