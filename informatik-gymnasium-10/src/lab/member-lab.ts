import type { LabDefinition, LabValues } from "../model/types";
import { open, rect, text } from "./svg";

/** The same operations as the Java array example, represented in three fixed slots. */
export function insertMember(slots: number[], member: number): number[] {
  const free = slots.indexOf(0);
  if (free === -1 || slots.includes(member) || member <= 0) return slots;
  return slots.map((value, index) => (index === free ? member : value));
}

export function removeMember(slots: number[], member: number): number[] {
  return slots.map((value) => (value === member ? 0 : value));
}

const names = ["frei", "Ada (#1)", "Can (#2)", "Minh (#3)"];
const readSlots = (values: LabValues) => [
  values.first,
  values.second,
  values.third,
];
const slotValues = ([first, second, third]: number[]) => ({
  first,
  second,
  third,
});

export const membersLab: LabDefinition = {
  kind: "mitglieder-verwalten",
  title: "Vereinsregister mit drei Plätzen",
  intro:
    "Wähle eine Mitgliedsnummer und führe eine Operation aus. Ein leeres Feld steht im Java-Modell für null.",
  params: [
    {
      key: "member",
      label: "Mitglied",
      type: "choice",
      value: 1,
      options: names
        .slice(1)
        .map((label, index) => ({ label, value: index + 1 })),
    },
    { key: "first", type: "state", value: 1 },
    { key: "second", type: "state", value: 0 },
    { key: "third", type: "state", value: 2 },
    { key: "attempt", type: "state", value: 0 },
  ],
  actions: [
    {
      id: "add",
      label: "Einfügen",
      apply(values) {
        const before = readSlots(values);
        const after = insertMember(before, values.member);
        return {
          ...values,
          ...slotValues(after),
          attempt:
            after !== before ? 1 : before.includes(values.member) ? 2 : 3,
        };
      },
    },
    {
      id: "remove",
      label: "Entfernen",
      apply(values) {
        const before = readSlots(values);
        return {
          ...values,
          ...slotValues(removeMember(before, values.member)),
          attempt: before.includes(values.member) ? 4 : 5,
        };
      },
    },
    {
      id: "reset",
      label: "Register zurücksetzen",
      apply: (values) => ({
        ...values,
        first: 1,
        second: 0,
        third: 2,
        attempt: 0,
      }),
    },
  ],
  readouts: [
    {
      key: "slots",
      label: "Feldinhalt",
      compute: (values) =>
        readSlots(values)
          .map((entry) => names[entry])
          .join(" · "),
    },
    {
      key: "event",
      label: "Letzte Operation",
      emphasis: true,
      compute: ({ attempt }) =>
        [
          "Noch keine",
          "Eingefügt",
          "Abgewiesen: Nummer bereits vorhanden",
          "Abgewiesen: kein freier Platz",
          "Entfernt",
          "Nicht gefunden",
        ][attempt],
    },
  ],
  goals: [
    {
      id: "duplicate",
      text: "Fange eine doppelte Mitgliedsnummer ab.",
      check: ({ attempt }) => attempt === 2,
    },
    {
      id: "add",
      text: "Füge Minh ins Register ein.",
      check: (values) => values.attempt === 1 && readSlots(values).includes(3),
    },
    {
      id: "delete",
      text: "Entferne Can aus dem Register.",
      check: (values) => values.attempt === 4 && !readSlots(values).includes(2),
    },
  ],
  witnesses: {
    duplicate: { first: 1, second: 0, third: 2, attempt: 2 },
    add: { first: 1, second: 3, third: 2, attempt: 1 },
    delete: { first: 1, second: 0, third: 0, attempt: 4 },
  },
  view: {
    render(values, readouts) {
      return (
        open(`${readouts.slots}. ${readouts.event}`) +
        text(24, 59, "Mitglied[] register") +
        readSlots(values)
          .map((entry, index) => {
            const x = 24 + index * 159;
            return (
              rect(
                x,
                113,
                144,
                96,
                entry === 0 ? "lab-panel" : "lab-fill-a",
                'rx="12"',
              ) +
              text(x + 14, 140, `Index ${index}`, "lab-text-small") +
              text(x + 14, 178, names[entry])
            );
          })
          .join("") +
        text(24, 256, String(readouts.event), "lab-text") +
        "</svg>"
      );
    },
  },
};
