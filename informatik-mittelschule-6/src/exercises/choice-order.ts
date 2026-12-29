import type { ChoiceField, ExerciseTask } from "../model/types";
import type { Rng } from "./rng";

/** Shuffles every choice field deterministically so no option position becomes predictable. */
export function shuffleTaskChoices(task: ExerciseTask, rng: Rng): ExerciseTask {
  return {
    ...task,
    fields: task.fields.map((field) => {
      if (field.kind !== "choice") return field;
      const order = rng.shuffle(field.options.map((_, index) => index));
      const next: ChoiceField = {
        ...field,
        options: order.map((index) => field.options[index]),
        correctIndex: order.indexOf(field.correctIndex),
      };
      return next;
    }),
  };
}
