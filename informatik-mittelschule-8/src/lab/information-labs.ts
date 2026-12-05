import { arrow, label, labels, panel, svg } from "../figures/draw";
import type { LabDefinition, LabValues } from "../model/types";
import { action, goal, readout, select } from "./workbench";

export function flow(
  title: string,
  columns: [string, string, string][],
  active = -1,
  connected = true,
): string {
  const boxes = columns.map(([heading, detail, colour], index) => {
    const x = 10 + index * 202;
    return (
      panel(x, 15, 182, 91, active === index ? "fig-box-green" : `fig-box-${colour}`) +
      label(x + 91, 43, heading, "fig-lbl fig-strong") +
      labels(x + 91, 66, detail, "fig-lbl", "middle", 16)
    );
  });
  return svg(
    606,
    122,
    title,
    boxes.join("") + (connected ? arrow(193, 60, 211, 60) + arrow(395, 60, 413, 60) : ""),
  );
}

const idle = { type: "state", key: "step", value: 0, resetOnChange: true } as const;

export const portalLab: LabDefinition = {
  kind: "portal",
  title: "Eine Anfrage nimmt ihren Weg",
  intro:
    "Wähle ein Portal. Verfolge, was dein Browser sendet, was der Dienst verarbeitet und was zurückkommt.",
  params: [select("portal", "Portal", ["Lernplattform", "Berufsportal"]), idle],
  actions: [action("step", "Nächster Schritt", (v) => ({ ...v, step: Math.min(3, v.step + 1) }))],
  readouts: [
    readout(
      "path",
      "Aktive Station",
      (v) => ["Bereit", "Browser sendet", "Dienst verarbeitet", "Browser zeigt Ergebnis"][v.step],
    ),
    readout("result", "Antwort", (v) =>
      v.step < 3
        ? "Steht noch aus"
        : v.portal === 0
          ? "Aufgabe und Material"
          : "Treffer für deine Filter",
    ),
  ],
  goals: [
    goal("request", "Sende auf der Lernplattform eine Anfrage.", (v) => v.portal === 0 && v.step === 1),
    goal(
      "process",
      "Lass das Berufsportal deine Filter verarbeiten.",
      (v) => v.portal === 1 && v.step === 2,
    ),
    goal(
      "answer",
      "Lass die Lernplattform eine Aufgabe anzeigen.",
      (v) => v.portal === 0 && v.step === 3,
    ),
  ],
  view: {
    render: (v) =>
      flow(
        "Weg einer Portalanfrage",
        [
          ["Anfrage", v.portal === 0 ? "Aufgabe öffnen" : "Beruf suchen", "blue"],
          ["Verarbeitung", v.portal === 0 ? "Kursdaten laden" : "Angebote filtern", "violet"],
          ["Antwort", v.portal === 0 ? "Aufgabe anzeigen" : "Treffer anzeigen", "teal"],
        ],
        v.step - 1,
      ),
  },
};

export const OFFERS = [
  { title: "Fahrradwerkstatt", distance: 4, workshop: true, checked: true },
  { title: "Stadtbibliothek", distance: 2, workshop: false, checked: true },
  { title: "Holzwerkstatt", distance: 7, workshop: true, checked: true },
  { title: "Reparaturtreff", distance: 3, workshop: true, checked: false },
];

export function matchingOffers(limit: number, workshop: boolean, checked: boolean) {
  return OFFERS.filter(
    (offer) => offer.distance <= limit && (!workshop || offer.workshop) && (!checked || offer.checked),
  );
}

const matches = (v: LabValues) =>
  matchingOffers([8, 5, 3][v.distance], v.workshop === 1, v.checked === 1);

export const searchLab: LabDefinition = {
  kind: "offers",
  title: "Praktikumsangebote vergleichen",
  intro:
    "Du suchst ein Angebot. Ändere Radius, Tätigkeit und Quellenfilter und lies die übrigen Treffer.",
  params: [
    select("distance", "Höchstens", ["8 km", "5 km", "3 km"]),
    select("workshop", "Tätigkeit", ["Alle", "Werkstatt"]),
    select("checked", "Quellen", ["Alle", "Bestätigte Angebote"]),
  ],
  readouts: [
    readout("count", "Treffer", (v) => matches(v).length),
    readout(
      "offers",
      "Passende Angebote",
      (v) =>
        matches(v)
          .map((o) => o.title)
          .join(", ") || "Keine Treffer",
    ),
  ],
  goals: [
    goal(
      "near",
      "Zeige alle Angebote im Umkreis von 3 km.",
      (v) => v.distance === 2 && v.workshop === 0 && v.checked === 0,
    ),
    goal(
      "craft",
      "Finde die bestätigten Werkstätten im Umkreis von 8 km.",
      (v) => v.distance === 0 && v.workshop === 1 && v.checked === 1,
    ),
    goal(
      "one",
      "Finde genau eine bestätigte Werkstatt im Umkreis von 5 km.",
      (v) => v.distance === 1 && v.workshop === 1 && v.checked === 1 && matches(v).length === 1,
    ),
  ],
  view: {
    render: (v) => {
      const found = matches(v);
      return svg(
        606,
        177,
        "Angebote mit Entfernung und Prüfstatus",
        OFFERS.map((offer, i) => {
          const y = 9 + i * 41;
          return (
            panel(10, y, 586, 35, found.includes(offer) ? "fig-box-green" : "fig-panel") +
            label(22, y + 22, offer.title, "fig-lbl fig-strong", "start") +
            label(334, y + 22, `${offer.distance} km · ${offer.checked ? "bestätigt" : "angekündigt"}`) +
            label(581, y + 22, found.includes(offer) ? "Treffer" : "Ausgefiltert", "fig-lbl", "end")
          );
        }).join(""),
      );
    },
  },
};

const privacyData = (v: LabValues) => [
  "Kurskennung",
  ...(v.location ? ["Standort"] : []),
  ...(v.ads ? ["Nutzungsprofil"] : []),
];

export const privacyLab: LabDefinition = {
  kind: "privacy",
  title: "Lesen, entscheiden, vergleichen",
  intro:
    "Die Modell-Plattform braucht eine Kurskennung. Lies bei jeder Auswahl, wer die optionalen Daten wozu verwendet.",
  params: [
    select("location", "Standortzugriff", ["Aus", "An"]),
    select("ads", "Werbepersonalisierung", ["Aus", "An"]),
    select("page", "Datenschutzhinweis", ["Übersicht", "Zweck und Empfänger"]),
  ],
  readouts: [
    readout("data", "Geteilte Daten", (v) => privacyData(v).join(", ")),
    readout("notice", "Hinweis", (v) =>
      v.page
        ? "Kurskennung: Plattform, Kurszugang. Standort: Plattform, Suche in der Nähe. Nutzungsprofil: Werbepartner, personalisierte Werbung."
        : "Öffne „Zweck und Empfänger“ für die Details.",
    ),
  ],
  goals: [
    goal("read", "Lies nach, wer welche Daten bekommt.", (v) => v.page === 1),
    goal(
      "notice-difference",
      "Teile für die Suche nur den Standort zusätzlich.",
      (v) => v.location === 1 && v.ads === 0,
    ),
    goal(
      "compare",
      "Vergleiche, welche Daten mit beiden Freigaben hinzukommen.",
      (v) => v.location === 1 && v.ads === 1,
    ),
  ],
  view: {
    render: (v) =>
      flow(
        "Daten und Empfänger nach deinen Einstellungen",
        [
          ["Kurskennung", "An Plattform\nKurs öffnen", "teal"],
          [
            "Standort",
            v.location ? "An Plattform\nAngebote in der Nähe" : "Aus\nKeine Freigabe",
            "blue",
          ],
          [
            "Nutzungsprofil",
            v.ads ? "An Werbepartner\nAnzeigen auswählen" : "Aus\nKeine Freigabe",
            "amber",
          ],
        ],
        -1,
        false,
      ),
  },
};

const DAILY_COUNTS = [
  [6, 3, 5],
  [2, 5, 4],
  [4, 6, 2],
];
const categories = ["Technik", "Kreativ", "Soziales"];
export function topicCounts(days: number): number[] {
  return categories.map((_, topic) =>
    DAILY_COUNTS.slice(0, days).reduce((sum, day) => sum + day[topic], 0),
  );
}

export const bigDataLab: LabDefinition = {
  kind: "big-data",
  title: "Klickspuren und Auswertungen",
  intro:
    "Die wenigen Beispieldaten stehen für ein größeres Portal. Vergleiche einzelne Profile mit einer Zusammenfassung vieler Klicks.",
  params: [
    select("days", "Beobachtungszeitraum", ["1 Tag", "2 Tage", "3 Tage"]),
    select("profile", "Ansicht", ["Klickzahlen je Thema", "Ein Modellprofil"]),
  ],
  readouts: [
    readout("total", "Klicks im Zeitraum", (v) => topicCounts(v.days + 1).reduce((a, b) => a + b, 0)),
    readout("view", "Welche Aussage ist möglich?", (v) =>
      v.profile
        ? "Das Portal kann aus Klicks Interessen vermuten."
        : "Die Gruppe interessiert sich unterschiedlich stark für die Themen.",
    ),
  ],
  goals: [
    goal("two", "Sieh dir die Klickzahlen für zwei Tage an.", (v) => v.days === 1 && v.profile === 0),
    goal("three", "Sieh dir die Klickzahlen für drei Tage an.", (v) => v.days === 2 && v.profile === 0),
    goal(
      "profile",
      "Sieh dir ein einzelnes Modellprofil an und vergleiche die Aussage.",
      (v) => v.profile === 1,
    ),
  ],
  view: {
    render: (v) => {
      if (v.profile)
        return flow("Wie ein Interessenprofil entsteht", [
          ["Beobachtung", "Klicks auf\nTechnik-Angebote", "blue"],
          ["Vermutung", "Interesse an\nTechnik", "violet"],
          ["Folge", "Mehr Technik-\nEmpfehlungen", "amber"],
        ]);
      const counts = topicCounts(v.days + 1);
      return svg(
        606,
        147,
        "Balken zeigen die Zahl der Klicks je Thema",
        counts
          .map((count, i) => {
            const y = 16 + i * 41;
            return (
              label(118, y + 21, categories[i], "fig-lbl", "end") +
              panel(130, y, count * 25, 30, ["fig-box-blue", "fig-box-violet", "fig-box-teal"][i]) +
              label(150 + count * 25, y + 21, String(count), "fig-lbl fig-strong")
            );
          })
          .join(""),
      );
    },
  },
};
