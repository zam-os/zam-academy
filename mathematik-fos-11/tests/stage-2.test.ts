import { STAGE_GANZRATIONAL } from "../src/curriculum/stage-2-ganzrational";
import type { LabView } from "../src/lab/svg";
import { GANZRATIONAL_VIEWS } from "../src/lab/views-ganzrational";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_2 } from "./witnesses-stage-2";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_GANZRATIONAL,
  views: GANZRATIONAL_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_2,
  lb: { T: 2, NT: 2 },
  lessons: [
    { id: "g1-ganzrational", kind: "poly-degree", tracks: ["T", "NT"] },
    { id: "g2-nullstellen", kind: "multiplicity", tracks: ["T", "NT"] },
    { id: "g3-formen", kind: "poly-forms", tracks: ["T", "NT"] },
    { id: "g4-schnitt", kind: "poly-intersect", tracks: ["T", "NT"] },
    { id: "g5-symmetrie", kind: "symmetry", tracks: ["T", "NT"] },
    { id: "g6-globalverlauf", kind: "global-behaviour", tracks: ["T", "NT"] },
    { id: "g7-ungleichungen", kind: "poly-inequality", tracks: ["T", "NT"] },
    { id: "g8-sachkontext", kind: "poly-context", tracks: ["T", "NT"] },
    { id: "g9-parameter", kind: "poly-parameter", tracks: ["T"] },
  ],
});
