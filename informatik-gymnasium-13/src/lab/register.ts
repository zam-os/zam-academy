import { explorer, trial, type Trial } from "./explorer";
import { arrow, rect, text } from "./svg";
import type { LabValues } from "../model/types";

type Instruction = ["HALT"] | ["LOAD" | "LOAD indirect" | "ADD" | "SUB" | "JZ" | "JMP", number];
type Program = Partial<Record<number, Instruction>>;
type Memory = Partial<Record<number, number>>;

const halt: Instruction = ["HALT"];
const countdown: Program = {
  0: ["LOAD", 10],
  1: ["JZ", 4],
  2: ["SUB", 11],
  3: ["JMP", 1],
  4: halt,
};

function instructionText([operation, address]: Instruction): string {
  if (operation === "HALT") return operation;
  if (operation === "LOAD indirect") return `LOAD [${address}]`;
  return `${operation} ${address}`;
}

function execute(program: Program, memory: Memory, limit: number) {
  let pc = 0;
  let accumulator = 0;
  const frames: { pc: number; instruction: string; accumulator: number; zero: boolean; next: number }[] = [];
  for (let step = 0; step < limit; step++) {
    const current = pc;
    const instruction = program[current];
    if (!instruction) break;
    const [operation, address] = instruction;
    pc++;
    switch (operation) {
      case "LOAD": accumulator = memory[address] ?? 0; break;
      case "LOAD indirect": accumulator = memory[memory[address] ?? 0] ?? 0; break;
      case "ADD": accumulator += memory[address] ?? 0; break;
      case "SUB": accumulator -= memory[address] ?? 0; break;
      case "JZ": if (accumulator === 0) pc = address; break;
      case "JMP": pc = address; break;
      case "HALT": pc = current; break;
    }
    frames.push({ pc: current, instruction: instructionText(instruction), accumulator, zero: accumulator === 0, next: pc });
    if (operation === "HALT") break;
  }
  return frames;
}

export function registerTrace(start: number, decrement: number, limit = 24) {
  return execute(countdown, { 10: start, 11: decrement }, limit);
}

type Frame = ReturnType<typeof execute>[number];

const stations = [
  {
    key: "first",
    achieved: (frame: Frame) => frame.instruction === "LOAD 10" && frame.accumulator === 12,
    goal: "Lade den direkt gespeicherten Wert 12.",
    memory: { 10: 12, 12: 7 },
    choices: [
      { label: "LOAD [10]", program: { 0: ["LOAD indirect", 10], 1: halt }, result: "Indirektes Laden liest über Adresse 12 den Wert 7." },
      { label: "JMP 10", program: { 0: ["JMP", 10], 10: halt }, result: "Der Sprung ändert den Befehlszähler auf 10 und lädt keinen Datenwert." },
      { label: "LOAD 10", program: { 0: ["LOAD", 10], 1: halt }, result: "Direktes Laden übernimmt den Wert 12 aus Speicherzelle 10." },
    ],
  },
  {
    key: "second",
    achieved: (frame: Frame) => frame.instruction === "HALT" && frame.accumulator === 0,
    goal: "Beende die Schleife bei Anfangswert 0.",
    memory: { 10: 0, 11: 1 },
    choices: [
      { label: "JMP START", program: { 0: ["LOAD", 10], 1: ["JMP", 1], 4: halt }, result: "JMP ignoriert das Null-Flag. Die Maschine bleibt bei Adresse 1." },
      { label: "Erst SUB 11 ausführen", program: { 0: ["LOAD", 10], 1: ["SUB", 11], 2: ["JZ", 4], 3: ["JMP", 1], 4: halt }, result: "Die Subtraktion macht den Akkumulator negativ. JZ springt nicht zu HALT." },
      { label: "JZ ENDE vor SUB", program: countdown, result: "JZ springt zu HALT, weil der Akkumulator bereits 0 ist." },
    ],
  },
  {
    key: "third",
    achieved: (frame: Frame) => frame.instruction === "SUB 11" && frame.accumulator === 2,
    goal: "Verringere den Akkumulator von 3 auf 2.",
    memory: { 10: 3, 11: 1 },
    choices: [
      { label: "ADD 11", program: { 0: ["LOAD", 10], 1: ["ADD", 11], 2: halt }, result: "Die Addition erhöht den Akkumulator auf 4." },
      { label: "LOAD 11", program: { 0: ["LOAD", 10], 1: ["LOAD", 11], 2: halt }, result: "Das Laden ersetzt 3 durch das Speicherwort 1." },
      { label: "SUB 11", program: { 0: ["LOAD", 10], 1: ["SUB", 11], 2: halt }, result: "Die Subtraktion verringert den Akkumulator von 3 auf 2." },
    ],
  },
] satisfies { achieved: (frame: Frame) => boolean; key: string; goal: string; memory: Memory; choices: { label: string; program: Program; result: string }[] }[];

const scenarios = stations.map(({ choices, memory }) => choices.map(({ program }) => execute(program, memory, 12)));

function activeTrace(values: LabValues) {
  const { key } = stations[values.trial];
  return scenarios[values.trial][values[key]];
}

function drawing(
  program: Program, trace: ReturnType<typeof execute>, cycle: number,
): string {
  const frame = cycle > 0 ? trace[cycle - 1] : undefined;
  const instructions = Object.entries(program).filter((entry): entry is [string, Instruction] => entry[1] !== undefined);
  const lines = instructions.map(([address, instruction], index) => {
    const y = 33 + 33 * index;
    const active = Number(address) === (frame?.pc ?? 0);
    return rect(18, y, 208, 27, active ? "lab-fill-ok" : "lab-fill-a", 'rx="6"')
      + text(34, y + 18, `${address}   ${instructionText(instruction)}`, "lab-text-small");
  }).join("");
  const heading = frame ? `Befehl: ${frame.instruction}` : "Vor dem ersten Befehl";
  const values = [
    heading,
    `Akkumulator: ${String(frame?.accumulator ?? 0).replace("-", "−")}`,
    `Status Z: ${Number(frame?.zero ?? true)}`,
    frame?.instruction === "HALT" ? "Programm angehalten" : `Nächste Adresse: ${frame?.next ?? 0}`,
    `Schritt ${cycle} von ${trace.length}`,
  ];
  return text(18, 19, "Befehle im Speicher", "lab-text-small") + lines
    + arrow(233, 104, 263, 104, "lab-axis")
    + values.map((value, i) => text(276, 45 + i * 33, value, "lab-text-small")).join("");
}

export function registerLab() {
  const makeTrial = ({ goal, choices, memory }: typeof stations[number], index: number): Trial => ({
    ...trial(goal, choices.map(({ label }) => label), "", "", choices.map(({ result }) => result), 2),
    scene(value: number, values: LabValues) {
      const { label, program, result } = choices[value];
      const trace = scenarios[index][value];
      const frame = values.cycle > 0 ? trace[values.cycle - 1] : undefined;
      const loaded = frame ? `Befehl ${frame.instruction}. Akkumulator ${String(frame.accumulator).replace("-", "−")}. Status Z ${Number(frame.zero)}.` : "Die Maschine steht am Programmanfang. Akkumulator 0. Status Z 1.";
      const next = frame?.instruction === "HALT" ? "Programm angehalten." : `Nächste Adresse ${frame?.next ?? 0}.`;
      const finished = values.cycle === trace.length;
      const summary = finished && frame?.instruction !== "HALT"
        ? `${loaded} ${next} ${result} Die Vorschau endet nach ${trace.length} Schritten.`
        : `${loaded} ${next}${finished ? ` ${result}` : ""}`;
      const storage = Object.entries(memory).map(([address, word]) => `Speicher[${address}] = ${word}`).join(", ");
      return {
        input: ["Datenspeicher", storage],
        process: ["Einstellung", label],
        output: ["Beobachtung", summary],
        summary: `${storage}. ${summary}`,
        drawing: drawing(program, trace, values.cycle),
      };
    },
  });
  const lab = explorer("register", "Registermaschine und Assembly", "Einstellung", [
    makeTrial(stations[0], 0), makeTrial(stations[1], 1), makeTrial(stations[2], 2),
  ]);
  lab.intro = "Wähle einen Auftrag und eine Einstellung. Führe die Befehle einzeln aus und beobachte die Register.";
  lab.params.push({ type: "state", key: "cycle", value: 0, resetOnChange: true });
  // Only the active run has executed instructions. A later HALT keeps its earlier work visible.
  lab.goals.forEach((goal, index) => {
    const { achieved, key } = stations[index];
    goal.check = values => values.trial === index && activeTrace(values).slice(0, values.cycle).some(achieved);
    const program = lab.witnesses![key][key];
    const step = scenarios[index][program].findIndex(achieved) + 1;
    goal.witnessActions = Array(step).fill("next-instruction");
  });
  lab.actions = [
    {
      id: "next-instruction", label: "Nächster Befehl",
      apply: (values) => ({ ...values, cycle: Math.min(values.cycle + 1, activeTrace(values).length) }),
    },
    { id: "restart-program", label: "Programm von vorn", apply: (values) => ({ ...values, cycle: 0 }) },
  ];
  return lab;
}
