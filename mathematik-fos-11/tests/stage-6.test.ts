import { STAGE_WAHRSCHEINLICHKEIT } from "../src/curriculum/stage-6-wahrscheinlichkeit";
import type { LabView } from "../src/lab/svg";
import { WAHRSCHEINLICHKEIT_VIEWS } from "../src/lab/views-wahrscheinlichkeit";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_6 } from "./witnesses-stage-6";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_WAHRSCHEINLICHKEIT,
  views: WAHRSCHEINLICHKEIT_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_6,
  lb: { NT: 4 },
  lessons: [
    { id: "w1-zufallsexperiment", kind: "sample-space", tracks: ["NT"] },
    { id: "w2-ereignisse", kind: "venn-events", tracks: ["NT"] },
    { id: "w3-haeufigkeiten", kind: "frequency-sim", tracks: ["NT"] },
    { id: "w4-laplace", kind: "laplace", tracks: ["NT"] },
    { id: "w5-baumdiagramm", kind: "tree-paths", tracks: ["NT"] },
    { id: "w6-vierfeldertafel", kind: "four-field", tracks: ["NT"] },
  ],
});
