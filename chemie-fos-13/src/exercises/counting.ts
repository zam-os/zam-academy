import { numberField, withSlips } from "../curriculum/helpers";
import type { ExerciseGenerator } from "../model/types";

export function counting(id: string): ExerciseGenerator {
  return {
    id: id + "-bilanz",
    make(rng, level) {
      const transfer = level === 2;
      const n = rng.int(4, 14);
      const chains = transfer ? rng.int(2, 5) : 1;
      const fat = id === "ester" || id === "seife";
      const pla = id === "pla";
      const product = pla ? "Wassermoleküle" : "Peptidbindungen";
      const unit = pla ? "Milchsäuremolekülen" : "Aminosäuren";
      const answer = fat ? (transfer ? n : n * 3) : chains * (n - 1);
      const prompt = fat
        ? transfer
          ? `Die vollständige Verseifung reiner Triester liefert ${n * 3} Fettsäureanionen. Wie viele Fettmoleküle wurden gespalten?`
          : `Wie viele Estergruppen enthalten ${n} Triacylglycerin-Moleküle zusammen?`
        : transfer
          ? `Es entstehen ${chains} getrennte offene Ketten aus je ${n} ${unit}. Wie viele ${product} entstehen bei der direkten Kondensation aller Bausteine insgesamt?`
          : `Eine unverzweigte offene Kette entsteht durch direkte Kondensation aus ${n} ${unit}. Wie viele ${product} entstehen?`;
      const formula = fat
        ? "Drei Estergruppen je Fettmolekül."
        : "Je offener Kette eine Verknüpfung weniger als Bausteine.";
      const field = withSlips(numberField("Anzahl", answer), [
        fat ? (transfer ? 3 * n : n) : chains * n,
        fat
          ? transfer
            ? "Jedes Fettmolekül liefert drei Fettsäureanionen. Teile die Anzahl der Anionen durch 3."
            : "Zähle die drei veresterten Positionen je Glyceringerüst."
          : "Zähle die Zwischenräume. In jeder Kette bleibt ein Ende frei.",
      ]);
      return {
        prompt,
        given: [],
        formulaHint: formula,
        fields: [field],
        steps: [
          formula,
          fat ? (transfer ? `${n * 3} : 3` : `${n} · 3`) : `${chains} · (${n} − 1)`,
          `<strong>${answer}</strong>`,
        ],
      };
    },
  };
}
