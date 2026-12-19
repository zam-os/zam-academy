import type { LabDefinition, LabValues } from "../model/types";
import { arrow, open, rect, text } from "./svg";

const marks = [18, 12, 21, 15];

export function readMark(index: number): number | undefined {
  return marks[index];
}

export const arrayLab: LabDefinition = {
  kind: "array",
  title: "Ein Array lesen",
  intro:
    "Wähle einen Index und führe den Zugriff aus. Prüfe, wie sich das Feld bei seinen Grenzen verhält.",
  params: [
    {
      type: "range",
      key: "index",
      label: "Index",
      min: 0,
      max: 4,
      step: 1,
      unit: "",
      value: 0,
    },
    { type: "state", key: "checked", value: 0, resetOnChange: true },
  ],
  actions: [
    {
      id: "read",
      label: "Element lesen",
      apply: (values) => ({ ...values, checked: 1 }),
    },
  ],
  readouts: [
    { key: "length", label: "werte.length", compute: () => marks.length },
    {
      key: "result",
      label: "Zugriff",
      emphasis: true,
      compute: ({ index, checked }) =>
        checked
          ? (readMark(index) ?? "ArrayIndexOutOfBoundsException")
          : "Noch nicht ausgeführt",
    },
  ],
  goals: [
    {
      id: "first",
      text: "Lies das erste Element.",
      check: ({ index, checked }) => checked === 1 && index === 0,
    },
    {
      id: "last",
      text: "Lies das letzte Element.",
      check: ({ index, checked }) => checked === 1 && index === 3,
    },
    {
      id: "outside",
      text: "Zeige den ungültigen Zugriff mit Index gleich Länge.",
      check: ({ index, checked }) => checked === 1 && index === 4,
    },
  ],
  witnesses: {
    first: { index: 0, checked: 1 },
    last: { index: 3, checked: 1 },
    outside: { index: 4, checked: 1 },
  },
  view: {
    render({ index, checked }: LabValues) {
      return (
        open(
          `Array mit vier Elementen. Index ${index}. ${checked ? (readMark(index) ?? "Index außerhalb") : "Zugriff offen"}`,
        ) +
        text(24, 58, "int[] werte = {18, 12, 21, 15};") +
        [...marks, "außerhalb"]
          .map((item, i) => {
            const x = 25 + i * 95;
            const tone =
              i === 4
                ? "lab-fill-b"
                : i === index
                  ? "lab-fill-ok"
                  : "lab-fill-a";
            return (
              rect(x, 132, 87, 67, tone, 'rx="10"') +
              text(x + 43, 155, `Index ${i}`, "lab-text-small", "middle") +
              text(x + 43, 179, String(item), "lab-text", "middle")
            );
          })
          .join("") +
        arrow(68 + index * 95, 98, 68 + index * 95, 127, "lab-axis") +
        text(
          24,
          253,
          checked
            ? `werte[${index}] → ${readMark(index) ?? "Fehler: außerhalb des Arrays"}`
            : `Bereit für werte[${index}]`,
        ) +
        "</svg>"
      );
    },
  },
};
