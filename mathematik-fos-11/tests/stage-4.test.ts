import { STAGE_VEKTOREN } from "../src/curriculum/stage-4-vektoren";
import type { LabView } from "../src/lab/svg";
import { VEKTOREN_VIEWS } from "../src/lab/views-vektoren";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_4 } from "./witnesses-stage-4";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_VEKTOREN,
  views: VEKTOREN_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_4,
  lb: { T: 4 },
  lessons: [
    { id: "v1-schraegbild", kind: "space-points", tracks: ["T"] },
    { id: "v2-besondere-lagen", kind: "point-locus", tracks: ["T"] },
    { id: "v3-vektoren", kind: "vector-arrow", tracks: ["T"] },
    { id: "v4-ortsvektoren", kind: "vector-chain", tracks: ["T"] },
    { id: "v5-linearkombination", kind: "linear-combination", tracks: ["T"] },
    { id: "v6-kollinear-komplanar", kind: "collinear-coplanar", tracks: ["T"] },
    { id: "v7-lgs", kind: "gauss", tracks: ["T"] },
    { id: "v8-loesungsmenge", kind: "lgs-cases", tracks: ["T"] },
  ],
});
