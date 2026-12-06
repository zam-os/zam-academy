import { STAGE_DIFFERENZIAL } from "../src/curriculum/stage-3-differenzial";
import type { LabView } from "../src/lab/svg";
import { DIFFERENZIAL_VIEWS } from "../src/lab/views-differenzial";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_3 } from "./witnesses-stage-3";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_DIFFERENZIAL,
  views: DIFFERENZIAL_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_3,
  lb: { T: 3, NT: 3 },
  lessons: [
    { id: "d1-differenzenquotient", kind: "secant", tracks: ["T", "NT"] },
    { id: "d2-differenzialquotient", kind: "tangent-limit", tracks: ["T", "NT"] },
    { id: "d3-ableitungsfunktion", kind: "derivative-graph", tracks: ["T", "NT"] },
    { id: "d4-ableitungsregeln", kind: "derivative-rules", tracks: ["T", "NT"] },
    { id: "d5-tangente", kind: "tangent-line", tracks: ["T", "NT"] },
    { id: "d6-monotonie-extrempunkte", kind: "monotonic-extrema", tracks: ["T", "NT"] },
    { id: "d7-kruemmung-wendepunkte", kind: "curvature", tracks: ["T", "NT"] },
    { id: "d8-kurvendiskussion", kind: "curve-sketch", tracks: ["T", "NT"] },
    { id: "d9-parameter", kind: "deriv-parameter", tracks: ["T"] },
  ],
});
