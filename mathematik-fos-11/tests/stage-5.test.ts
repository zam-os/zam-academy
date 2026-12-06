import { STAGE_VEKTORPRODUKTE } from "../src/curriculum/stage-5-vektorprodukte";
import type { LabView } from "../src/lab/svg";
import { VEKTORPRODUKTE_VIEWS } from "../src/lab/views-vektorprodukte";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_5 } from "./witnesses-stage-5";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_VEKTORPRODUKTE,
  views: VEKTORPRODUKTE_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_5,
  lb: { T: 5 },
  lessons: [
    { id: "p1-skalarprodukt", kind: "dot-product", tracks: ["T"] },
    { id: "p2-orthogonal-parameter", kind: "dot-parameter", tracks: ["T"] },
    { id: "p3-kreuzprodukt", kind: "cross-product", tracks: ["T"] },
    { id: "p4-flaechen", kind: "cross-area", tracks: ["T"] },
    { id: "p5-spatprodukt", kind: "scalar-triple", tracks: ["T"] },
  ],
});
