import { createRng, seedFrom, type Rng } from "../exercises/rng";
import { fmt } from "../exercises/format";
import type { LabValues, Lesson, Stage, Track } from "../model/types";
import { esc } from "../lab/svg";
import { defineLesson } from "./builders";

type Measure = { label: string; value: number; explanation: string; digits?: number };
type Case = { given: string; primary: Measure; transfer: Measure; drawing: string };

export interface Scenario {
  id: string;
  title: string;
  explanation: string;
  example: string;
  rule: string;
  quiz: [question: string, right: string, wrong1: string, wrong2: string, wrong3: string];
  control: string;
  application: string;
  evaluate: (k: number) => Case;
  simulation?: { label: string; hit: (k: number, rng: Rng) => boolean };
}

export const measure = (label: string, value: number, explanation: string, digits = 0): Measure =>
  ({ label, value, explanation, digits });

export function scenarios(stage: Stage, lb: number, tracks: Track[], topics: Scenario[]): Lesson[] {
  return topics.map((topic, index) => {
    const [question, ...options] = topic.quiz;
    const sim = topic.simulation;
    const cases = Array.from({ length: 7 }, (_, index) => topic.evaluate(index + 1));
    const unique = new Set<string>();
    const goals = cases.slice(1).flatMap(({ primary, transfer }) => {
      const signature = JSON.stringify([primary.value, transfer.value]);
      const start = cases[0];
      if (unique.has(signature) || (start.primary.value === primary.value && start.transfer.value === transfer.value)) return [];
      unique.add(signature);
      return [{
        id: `case-${unique.size}`,
        text: `Erzeuge ${primary.label} = ${fmt(primary.value, primary.digits)} und ${transfer.label} = ${fmt(transfer.value, transfer.digits)}.`,
        check: (values: Record<string, number>) => {
          const result = cases[values.k - 1];
          return result.primary.value === primary.value && result.transfer.value === transfer.value;
        },
      }];
    }).slice(0, 3);

    return defineLesson(
      { stageId: stage.id, stepNumber: index + 1 },
      {
        id: topic.id,
        title: topic.title,
        subtitle: topic.control,
        tracks,
        lehrplan: tracks.map((track) => `M12 LB ${lb} (${track})`).join(" · "),
        whyItMatters: topic.application,
        explanation: topic.explanation,
        example: topic.example,
        rule: topic.rule,
        formulas: [{ name: topic.title, html: topic.rule, quantities: topic.control }],
        quiz: { question, options, explanation: topic.rule },
        lab: { kind: "polynomial-graph", intro: "" },
      },
      {
        lab: {
          kind: "polynomial-graph",
          title: `Labor: ${topic.title}`,
          intro: `Ändere ${topic.control} und vergleiche die Zeichnung mit den berechneten Werten.`,
          params: [
            { type: "range", key: "k", label: topic.control, min: 1, max: 7, step: 1, value: 1, unit: "", digits: 0 },
            ...(sim ? [
              { type: "state" as const, key: "runs", value: 0, resetOnChange: true },
              { type: "state" as const, key: "hits", value: 0, resetOnChange: true },
              { type: "state" as const, key: "seed", value: seedFrom(topic.id), resetOnChange: true },
            ] : []),
          ],
          readouts: [
            { key: "configuration", label: "Versuch", compute: ({ k }) => cases[k - 1].given },
            ...(["primary", "transfer"] as const).map((key) => ({
              key,
              label: cases[0][key].label,
              emphasis: key === "primary",
              compute: ({ k }: LabValues) => fmt(cases[k - 1][key].value, cases[k - 1][key].digits),
            })),
            ...(sim ? [{
              key: "simulated", label: sim.label,
              compute: ({ runs, hits }: LabValues) => runs
                ? `${hits} von ${runs} · ${fmt(hits / runs, 3)}` : "Noch keine Durchläufe",
            }] : []),
          ],
          actions: sim ? [1, 100].map(count => ({
            id: `simulate-${count}`,
            label: count === 1 ? "Einmal simulieren" : "100 Durchläufe simulieren",
            apply: (values: LabValues) => {
              const rng = createRng(values.seed);
              let hits = values.hits;
              for (let i = 0; i < count; i++) hits += Number(sim.hit(values.k, rng));
              return { ...values, runs: values.runs + count, hits, seed: rng.state() };
            },
          })) : undefined,
          goals,
          view: { render: ({ k }) => cases[k - 1].drawing },
        },
        exercises: ["grundrechnung", "transfer"].map((id, variant) => ({
          id,
          make(rng, level) {
            const k = 1 + (Math.floor(rng.next() * 7) + variant * 3 + level - 1) % 7;
            const { given, primary, transfer } = cases[k - 1];
            const selected = level === 1 ? [primary] : [primary, transfer];
            return {
              prompt: level === 1
                ? `Berechne die gesuchte Größe (${esc(primary.label)}) aus den Angaben.`
                : `${esc(topic.application)} Gib beide gesuchten Werte an.`,
              given: [esc(given)],
              formulaHint: level === 1 ? esc(topic.rule) : undefined,
              fields: selected.map(({ label, value, digits = 0 }) => ({
                kind: "number", label: `${esc(label)} =`, answer: value, unit: "", digits,
                slips: selected.length > 1 && primary.value !== transfer.value
                  && Math.abs(primary.value - transfer.value) > 0.51 * 10 ** -digits
                  ? [{ value: label === primary.label ? transfer.value : primary.value, hint: "Diese Zahl beantwortet die jeweils andere Frage. Prüfe, welche Größe in das Feld gehört." }]
                  : undefined,
              })),
              steps: selected.flatMap(({ label, value, explanation, digits }) => [
                esc(explanation),
                `<strong>${esc(label)} = ${fmt(value, digits)}</strong>`,
              ]),
            };
          },
        })),
      },
    );
  });
}
