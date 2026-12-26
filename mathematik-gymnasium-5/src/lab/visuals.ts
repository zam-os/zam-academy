// The drawing that belongs to each kind of lab.
import type { LabKind } from "../model/types";
import { VIEWS_1 } from "../studio/scenes/s1";
import { VIEWS_1B } from "../studio/scenes/s1b";
import { VIEWS_2 } from "../studio/scenes/s2";
import { VIEWS_2B } from "../studio/scenes/s2b";
import { VIEWS_3 } from "../studio/scenes/s3";
import { VIEWS_3B } from "../studio/scenes/s3b";
import { VIEWS_4 } from "../studio/scenes/s4";
import { VIEWS_4B } from "../studio/scenes/s4b";
import type { LabView } from "./view";

const VIEWS: Record<LabKind, LabView> = {
  ...VIEWS_1,
  ...VIEWS_1B,
  ...VIEWS_2,
  ...VIEWS_2B,
  ...VIEWS_3,
  ...VIEWS_3B,
  ...VIEWS_4,
  ...VIEWS_4B,
};
export const labView = (kind: LabKind): LabView => VIEWS[kind];
