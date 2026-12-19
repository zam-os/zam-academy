import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import * as bw from "./bw";
import * as dy from "./dy";
import * as en from "./en";
import * as ex from "./ex";
import * as kb from "./kb";
import type { Rng } from "./rng";

/**
 * One generator per calculation kind; every Etappe contributes its own file.
 * Level 1 is guided: the values and the formula fit directly. Level 2 is a
 * transfer task: a unit has to be converted, a formula rearranged or two
 * steps combined. The level must change the task.
 */
const GENERATORS = {
  ...bw.generators,
  ...dy.generators,
  ...en.generators,
  ...kb.generators,
  ...ex.generators,
} as Record<CalculationKind, (rng: Rng, level: Level) => ExerciseTask>;

export function makeExercise(
  kind: CalculationKind,
  rng: Rng,
  level: Level,
): ExerciseTask {
  return GENERATORS[kind](rng, level);
}
