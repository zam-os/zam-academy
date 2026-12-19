import type { LabDefinition, LabValues } from "../model/types";
import { arrow, open, rect, text } from "./svg";

const members = [
  { id: 1, name: "Ada" },
  { id: 2, name: "Can" },
  { id: 3, name: "Minh" },
];
const loans = [
  { id: 11, memberId: 1, medium: "Atlas", open: true },
  { id: 12, memberId: 2, medium: "Comic", open: true },
  { id: 13, memberId: 1, medium: "Roman", open: false },
  { id: 14, memberId: 2, medium: "Atlas", open: false },
];

export function queryLibrary(
  joinOn: "member" | "loan" | "all",
  filter: number,
) {
  return members.flatMap((member) =>
    loans
      .filter(
        (loan) =>
          joinOn === "all" ||
          member.id === (joinOn === "member" ? loan.memberId : loan.id),
      )
      .filter((loan) => {
        if (filter === 1) return loan.open;
        if (filter === 2) return loan.open && loan.medium === "Atlas";
        if (filter === 3) return loan.open || loan.medium === "Atlas";
        if (filter === 4) return !loan.open;
        return true;
      })
      .map((loan) => ({ name: member.name, ...loan })),
  );
}

export function queryLab(
  kind: string,
  focus: "join" | "filter",
): LabDefinition {
  const selectedJoin = (values: LabValues) =>
    (["all", "member", "loan"] as const)[values.join];
  const rows = (values: LabValues) =>
    queryLibrary(selectedJoin(values), values.filter);
  const conditions = [
    "Alle Zeilen",
    "offen = 1",
    "offen = 1 AND medium = 'Atlas'",
    "offen = 1 OR medium = 'Atlas'",
    "NOT (offen = 1)",
  ];
  return {
    kind,
    title:
      focus === "join" ? "Zwei Tabellen verbinden" : "Ergebniszeilen filtern",
    intro:
      "Verändere die Verknüpfung und den Filter. Die Werkstatt wertet die Auswahl für die Beispieltabellen aus.",
    params: [
      {
        key: "join",
        type: "choice",
        label: "Verknüpfung",
        value: focus === "join" ? 0 : 1,
        options: [
          { value: 0, label: "Jedes Paar (CROSS JOIN)" },
          { value: 1, label: "Mitglied.id = Ausleihe.mitgliedId" },
          { value: 2, label: "Mitglied.id = Ausleihe.id" },
        ],
      },
      {
        key: "filter",
        type: "choice",
        label: "WHERE-Bedingung",
        value: 0,
        options: conditions.map((label, value) => ({ value, label })),
      },
    ],
    readouts: [
      {
        key: "count",
        label: "Ergebniszeilen",
        emphasis: true,
        compute: (v) => rows(v).length,
      },
      {
        key: "rows",
        label: "Ergebnis",
        compute: (v) =>
          rows(v)
            .map((row) => `${row.name}: ${row.medium} (#${row.id})`)
            .join(" · ") || "Keine passende Zeile",
      },
    ],
    goals:
      focus === "join"
        ? [
            {
              id: "pair",
              text: "Verbinde die Tabellen über den Fremdschlüssel ohne Filter.",
              check: (v) => v.join === 1 && v.filter === 0,
            },
            {
              id: "open",
              text: "Zeige bei richtiger Verknüpfung nur offene Ausleihen.",
              check: (v) => v.join === 1 && v.filter === 1,
            },
            {
              id: "mismatch",
              text: "Probiere den falschen Vergleich mit der Ausleihnummer.",
              check: (v) => v.join === 2 && v.filter === 0,
            },
          ]
        : [
            {
              id: "and",
              text: "Finde offene Ausleihen eines Atlas.",
              check: (v) => v.join === 1 && v.filter === 2,
            },
            {
              id: "or",
              text: "Finde alle offenen Ausleihen und alle Atlas-Ausleihen.",
              check: (v) => v.join === 1 && v.filter === 3,
            },
            {
              id: "not",
              text: "Finde nur abgeschlossene Ausleihen.",
              check: (v) => v.join === 1 && v.filter === 4,
            },
          ],
    view: {
      render(values) {
        const result = rows(values);
        return (
          open(
            `Mitglied und Ausleihe: ${result.length} Ergebniszeilen. ${conditions[values.filter]}`,
          ) +
          rect(16, 20, 184, 116, "lab-fill-a", 'rx="10"') +
          text(27, 44, "Mitglied · id | Name") +
          members
            .map((m, i) =>
              text(27, 66 + i * 19, `${m.id} | ${m.name}`, "lab-text-small"),
            )
            .join("") +
          rect(262, 20, 242, 116, "lab-fill-c", 'rx="10"') +
          text(274, 44, "Ausleihe · id | mitgliedId | Medium") +
          loans
            .map((l, i) =>
              text(
                274,
                65 + i * 17,
                `${l.id} | ${l.memberId} | ${l.medium}${l.open ? " (offen)" : ""}`,
                "lab-text-small",
              ),
            )
            .join("") +
          arrow(205, 76, 254, 76, "lab-axis") +
          text(16, 164, "Ergebnis der Abfrage") +
          text(16, 189, conditions[values.filter], "lab-text-small") +
          rect(16, 203, 488, 122, "lab-fill-ok", 'rx="10"') +
          (result.length
            ? result
                .map((r, i) =>
                  text(
                    27 + Math.floor(i / 6) * 241,
                    223 + (i % 6) * 17,
                    `${r.name} · ${r.medium} (#${r.id})`,
                    "lab-text-small",
                  ),
                )
                .join("")
            : text(27, 231, "Keine passende Zeile", "lab-text-muted")) +
          "</svg>"
        );
      },
    },
  };
}
