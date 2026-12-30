// Deterministic choice shuffling for generated tasks so the right option is
// evenly distributed across positions without changing the generator contract.
import type { ExerciseTask } from "../model/types";
import type { Rng } from "./rng";

export function shuffleTaskChoices(task: ExerciseTask, rng: Rng): ExerciseTask {
  return {
    ...task,
    fields: task.fields.map((field) => {
      if (field.kind !== "choice" || field.options.length < 2) return field;
      const order = rng.shuffle(field.options.map((_, i) => i));
      return {
        ...field,
        options: order.map((i) => field.options[i]),
        correctIndex: order.indexOf(field.correctIndex),
      };
    }),
  };
}
