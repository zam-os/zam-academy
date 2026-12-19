import type { LabDefinition, LabValues } from "../model/types";
import { arrow, open, rect, text } from "./svg";

export const projectSchema = `PRAGMA foreign_keys = ON;

CREATE TABLE Raum (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE Buchung (
    id INTEGER PRIMARY KEY,
    raumId INTEGER NOT NULL REFERENCES Raum(id),
    slot TEXT NOT NULL,
    UNIQUE (raumId, slot)
);

INSERT INTO Raum VALUES (1, 'Atelier'), (2, 'Studio');
INSERT INTO Buchung VALUES (11, 1, '10:00');`;

export const projectQuery = `SELECT Raum.name, Buchung.slot
FROM Buchung JOIN Raum ON Buchung.raumId = Raum.id
WHERE Buchung.slot = '10:00';`;

const booked = [{ room: 1, slot: "10:00" }];

export function tryBooking(room: number, slot: string): "ok" | "slot" | "room" {
  if (room !== 1 && room !== 2) return "room";
  if (booked.some((booking) => booking.room === room && booking.slot === slot))
    return "slot";
  return "ok";
}

const slots = ["10:00", "11:00"];
const expected = ["ok", "slot", "room"] as const;
const messages = {
  ok: "Buchung angelegt",
  slot: "Abgelehnt: Raum und Zeitfenster schon belegt",
  room: "Abgelehnt: Raum fehlt",
};
const result = (v: LabValues) => tryBooking(v.room, slots[v.slot]);

export const bookingLab: LabDefinition = {
  kind: "projekt-test",
  title: "Testlabor für die Raumbuchung",
  intro:
    "Jeder Lauf startet mit derselben Beispieldatenbank. Wähle einen Versuch, sage das Ergebnis voraus und führe den Test aus.",
  params: [
    {
      type: "choice",
      key: "room",
      label: "Raumnummer",
      value: 1,
      options: [
        { value: 1, label: "1 · Atelier" },
        { value: 2, label: "2 · Studio" },
        { value: 9, label: "9 · unbekannter Raum" },
      ],
    },
    {
      type: "choice",
      key: "slot",
      label: "Zeitfenster",
      value: 0,
      options: slots.map((label, value) => ({ label, value })),
    },
    {
      type: "choice",
      key: "prediction",
      label: "Erwartetes Ergebnis",
      value: 0,
      options: [
        { value: 0, label: "Auswählen …" },
        ...expected.map((key, index) => ({
          value: index + 1,
          label: messages[key],
        })),
      ],
    },
    { type: "state", key: "run", value: 0, resetOnChange: true },
  ],
  actions: [
    {
      id: "run",
      label: "Test ausführen",
      apply: (values) => ({ ...values, run: 1 }),
    },
  ],
  readouts: [
    {
      key: "outcome",
      label: "Tatsächliches Ergebnis",
      emphasis: true,
      compute: (v) =>
        v.run ? messages[result(v)] : "Test noch nicht ausgeführt",
    },
    {
      key: "compare",
      label: "Vergleich",
      compute: (v) =>
        !v.run || v.prediction === 0
          ? "Erwartung angeben und Test ausführen"
          : expected[v.prediction - 1] === result(v)
            ? "Erwartung bestätigt"
            : "Erwartung und Beobachtung weichen ab",
    },
  ],
  goals: [
    {
      id: "ok",
      text: "Bestätige die zulässige Buchung.",
      check: (v) => v.run === 1 && v.prediction === 1 && result(v) === "ok",
    },
    {
      id: "slot",
      text: "Prüfe, dass eine Doppelbuchung scheitert.",
      check: (v) => v.run === 1 && v.prediction === 2 && result(v) === "slot",
    },
    {
      id: "room",
      text: "Prüfe, dass die Buchung eines unbekannten Raums scheitert.",
      check: (v) => v.run === 1 && v.prediction === 3 && result(v) === "room",
    },
  ],
  witnesses: {
    ok: { room: 2, slot: 0, prediction: 1, run: 1 },
    slot: { room: 1, slot: 0, prediction: 2, run: 1 },
    room: { room: 9, slot: 0, prediction: 3, run: 1 },
  },
  view: {
    render(v, readouts) {
      return (
        open(`Bestand: Atelier um 10 Uhr belegt. ${readouts.outcome}`) +
        rect(18, 30, 218, 112, "lab-fill-a", 'rx="12"') +
        text(32, 58, "Anfangsbestand") +
        text(32, 86, "Raum 1 um 10:00 belegt", "lab-text-small") +
        text(32, 109, "Raum 2 hat keinen Eintrag", "lab-text-small") +
        arrow(239, 79, 277, 79, "lab-axis") +
        rect(281, 30, 221, 112, "lab-fill-c", 'rx="12"') +
        text(295, 58, "Buchungsversuch") +
        text(295, 86, `Raum ${v.room} um ${slots[v.slot]}`, "lab-text-small") +
        text(
          295,
          109,
          v.prediction ? "Erwartung festgelegt" : "Erwartung offen",
          "lab-text-small",
        ) +
        rect(
          18,
          176,
          484,
          100,
          v.run && result(v) !== "ok" ? "lab-fill-b" : "lab-fill-ok",
          'rx="12"',
        ) +
        text(32, 207, String(readouts.outcome)) +
        text(32, 242, String(readouts.compare), "lab-text-small") +
        "</svg>"
      );
    },
  },
};
