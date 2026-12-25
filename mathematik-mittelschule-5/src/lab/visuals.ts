// The drawing that belongs to each kind of lab.
import type { LabKind } from "../model/types";
import { VIEWS_1 } from "../studio/scenes/s1";
import { VIEWS_2 } from "../studio/scenes/s2";
import { VIEWS_3 } from "../studio/scenes/s3";
import { VIEWS_4 } from "../studio/scenes/s4";
import { VIEWS_5 } from "../studio/scenes/s5";
import { VIEWS_6 } from "../studio/scenes/s6";
import { VIEWS_7 } from "../studio/scenes/s7";
import type { LabView } from "./view";

const VIEWS: Record<LabKind, LabView> = {
  ...VIEWS_1,
  ...VIEWS_2,
  ...VIEWS_3,
  ...VIEWS_4,
  ...VIEWS_5,
  ...VIEWS_6,
  ...VIEWS_7,
};
export const labView = (kind: LabKind): LabView => VIEWS[kind];
