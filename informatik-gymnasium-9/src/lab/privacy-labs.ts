import type { LabDefinition, LabValues } from "../model/types";
import { caseLab } from "./case-lab";
import { arrow, circle, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 4: the ban on processing personal data unless a
 * law or consent permits it, access rights in a database several people
 * use, and what combined data reveal (data mining).
 */

// ─── 17 · Verbot mit Erlaubnisvorbehalt ───────────────────────────────────

export function permissionLab(): LabDefinition {
  return caseLab({
    kind: "erlaubnisvorbehalt",
    title: "Darf das sein? Verbot mit Erlaubnisvorbehalt",
    intro:
      "Personenbezogene Daten zu verarbeiten ist verboten, außer ein Gesetz, ein Vertrag oder eine Einwilligung erlaubt es. Ordne jeden Fall ein.",
    categories: ["erlaubt durch Einwilligung", "erlaubt durch Vertrag oder Gesetz", "nicht erlaubt"],
    cases: [
      {
        short: "Lieferadresse im Onlineshop",
        text: "Ein Onlineshop speichert deine Lieferadresse, um die bestellte Ware zu liefern.",
        answer: 1,
        why: "Ohne Adresse kann der Kaufvertrag nicht erfüllt werden.",
        hint: "Wozu braucht der Shop die Adresse?",
      },
      {
        short: "Vereinsfoto mit Zustimmung",
        text: "Ein Sportverein zeigt das Foto eines Mitglieds auf seiner Website, nachdem es ausdrücklich zugestimmt hat.",
        answer: 0,
        why: "Die freiwillige, ausdrückliche Zustimmung ist eine Einwilligung.",
        hint: "Was hat das Mitglied vorher getan?",
      },
      {
        short: "Standortdaten an Werbefirmen",
        text: "Eine Spiele-App verkauft die Standortdaten ihrer Nutzer heimlich an Werbefirmen.",
        answer: 2,
        why: "Es gibt weder Einwilligung noch Vertrag noch Gesetz, das den Verkauf erlaubt.",
        hint: "Wurde irgendjemand gefragt?",
      },
      {
        short: "Fahndung nach Gesetz",
        text: "Die Polizei fordert bei der Fahndung nach einem Straftäter Daten an, wie es ein Gesetz ausdrücklich vorsieht.",
        answer: 1,
        why: "Ein Gesetz erlaubt den Eingriff, um ein öffentliches Interesse zu schützen.",
        hint: "Worauf stützt sich die Polizei?",
      },
      {
        short: "Werbemails ohne Zustimmung",
        text: "Eine Firma schickt Werbe-E-Mails an fremde Personen, die dem nie zugestimmt haben.",
        answer: 2,
        why: "Ohne Erlaubnis bleibt es beim Verbot.",
        hint: "Gibt es eine Erlaubnis?",
      },
      {
        short: "Newsletter nach Anmeldung",
        text: "Du trägst dich auf der Website deines Lieblingsmuseums für den Newsletter ein und bestätigst die Anmeldung.",
        answer: 0,
        why: "Mit der bestätigten Anmeldung hast du eingewilligt. Du kannst die Einwilligung jederzeit widerrufen.",
        hint: "Wer hat die Anmeldung ausgelöst?",
      },
    ],
    goals: [
      { text: "Ordne die beiden Fälle mit Einwilligung richtig zu.", cases: [1, 5] },
      { text: "Ordne die Fälle mit Vertrag oder Gesetz richtig zu.", cases: [0, 3] },
      { text: "Erkenne alle unerlaubten Fälle und vervollständige die Zuordnung.", cases: [0, 1, 2, 3, 4, 5] },
    ],
  });
}

// ─── 18 · Mehrere Benutzer, eine Datenbank ────────────────────────────────

/** Splits a short text at a word boundary so the first line holds at most `max` characters. */
function twoLines(content: string, max: number): [string, string] {
  const words = content.split(" ");
  let first = "";
  while (words.length && `${first} ${words[0]}`.trim().length <= max) first = `${first} ${words.shift()}`.trim();
  return [first, words.join(" ")];
}

export const ROLES = [
  { key: "mitglied", label: "Mitglied", task: "sieht und prüft die eigenen Daten" },
  { key: "trainerin", label: "Trainerin", task: "ruft bei Trainingsausfall alle Mitglieder an" },
  { key: "kasse", label: "Kassenwart", task: "zieht die Beiträge per Lastschrift ein" },
] as const;

export const DATA = [
  { key: "telefon", label: "Telefonnummer" },
  { key: "bank", label: "Bankverbindung" },
] as const;

export const LEVELS = ["kein Zugriff", "nur eigene Daten", "alle Mitglieder"] as const;

/** What each role needs, following data minimisation. */
export const NEEDED: Record<string, number> = {
  mitglied_telefon: 2,
  mitglied_bank: 2,
  trainerin_telefon: 3,
  trainerin_bank: 1,
  kasse_telefon: 1,
  kasse_bank: 3,
};

export function rightsLab(): LabDefinition {
  const keys = Object.keys(NEEDED);
  const rowRight = (v: LabValues, role: string) => DATA.every((d) => v[`${role}_${d.key}`] === NEEDED[`${role}_${d.key}`]);
  const tooMuch = (v: LabValues) => keys.filter((k) => v[k] > NEEDED[k]).length;
  const tooLittle = (v: LabValues) => keys.filter((k) => v[k] < NEEDED[k]).length;
  return {
    kind: "zugriffsrechte",
    title: "Zugriffsrechte in der Vereinsdatenbank",
    intro:
      "Drei Personen arbeiten mit derselben Datenbank. Jede soll genau die Daten sehen, die sie für ihre Aufgabe braucht, und nicht mehr.",
    params: ROLES.flatMap((role) =>
      DATA.map((d) => ({
        key: `${role.key}_${d.key}`,
        type: "choice" as const,
        label: `${role.label}: ${d.label}`,
        options: LEVELS.map((label, index) => ({ value: index + 1, label })),
        value: 3,
      })),
    ),
    readouts: [
      { key: "zuviel", label: "Mehr Zugriff als nötig", emphasis: true, compute: (v) => `${tooMuch(v)} Rechte` },
      { key: "zuwenig", label: "Zu wenig für die Aufgabe", compute: (v) => `${tooLittle(v)} Rechte` },
    ],
    goals: [
      { id: "mitglied", text: "Stelle die Rechte des Mitglieds passend ein.", check: (v) => rowRight(v, "mitglied") },
      {
        id: "aufgaben",
        text: "Gib Trainerin und Kassenwart genau die Daten, die ihre Aufgaben verlangen.",
        check: (v) => rowRight(v, "trainerin") && rowRight(v, "kasse"),
      },
      { id: "minimal", text: "Erreiche: Niemand hat mehr oder weniger Zugriff als nötig.", check: (v) => tooMuch(v) === 0 && tooLittle(v) === 0 },
    ],
    view: {
      render(v) {
        let svg = open("Rechtematrix: Zeilen sind Rollen, Spalten Datenarten; Farben zeigen passend, zu viel oder zu wenig.");
        const x0 = 20;
        const colW = [170, 150, 150];
        svg += rect(x0, 30, colW[0], 34, "lab-shape");
        svg += text(x0 + 8, 52, "Rolle", "lab-text-small lab-text-strong");
        DATA.forEach((d, c) => {
          const x = x0 + colW[0] + c * colW[1];
          svg += rect(x, 30, colW[1], 34, "lab-shape");
          svg += text(x + 8, 52, d.label, "lab-text-small lab-text-strong");
        });
        ROLES.forEach((role, r) => {
          const y = 64 + r * 70;
          svg += rect(x0, y, colW[0], 70, "lab-panel");
          svg += text(x0 + 8, y + 24, role.label, "lab-text lab-text-strong");
          const [first, second] = twoLines(role.task, 24);
          svg += text(x0 + 8, y + 44, first, "lab-text-small");
          svg += text(x0 + 8, y + 60, second, "lab-text-small");
          DATA.forEach((d, c) => {
            const k = `${role.key}_${d.key}`;
            const x = x0 + colW[0] + c * colW[1];
            const state = v[k] === NEEDED[k] ? "lab-fill-ok" : v[k] > NEEDED[k] ? "lab-fill-b" : "lab-fill-c";
            svg += rect(x, y, colW[1], 70, state);
            svg += text(x + 8, y + 30, LEVELS[v[k] - 1], "lab-text-small");
            svg += text(
              x + 8,
              y + 52,
              v[k] === NEEDED[k] ? "✓ passt" : v[k] > NEEDED[k] ? "✗ mehr als nötig" : "✗ reicht nicht",
              v[k] === NEEDED[k] ? "lab-text-small lab-text-ok" : "lab-text-small lab-text-bad",
            );
          });
        });
        svg += text(x0, 300, "Grün: passt · Orange: mehr als nötig · Violett: reicht für die Aufgabe nicht", "lab-text-small");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 19 · Data-Mining ─────────────────────────────────────────────────────

export const SOURCES = [
  { key: "standort", label: "Standortverlauf des Handys" },
  { key: "zeiten", label: "Uhrzeiten der App-Nutzung" },
  { key: "likes", label: "Likes in sozialen Netzwerken" },
  { key: "einkauf", label: "Einkäufe mit Kundenkarte" },
] as const;

/** What a combination of switched-on sources reveals about one person. */
export function inferences(v: LabValues): string[] {
  const on = (key: string) => v[key] === 2;
  if (v.anonym === 2) return on("standort") ? ["Fahrgäste pro Haltestelle und Stunde, keine einzelne Person"] : [];
  const out: string[] = [];
  if (on("standort")) out.push("Wohnort und Schule");
  if (on("zeiten")) out.push("Schlafrhythmus");
  if (on("likes")) out.push("Interessen, politische Einstellung");
  if (on("einkauf")) out.push("Ernährung, mögliche Krankheiten");
  if (on("standort") && on("zeiten")) out.push("wann niemand zu Hause ist");
  if (on("likes") && on("einkauf")) out.push("Preise, die du gerade noch zahlen würdest");
  return out;
}

export function miningLab(): LabDefinition {
  const count = (v: LabValues) => SOURCES.filter((s) => v[s.key] === 2).length;
  return {
    kind: "data-mining",
    title: "Was verraten kombinierte Daten?",
    intro:
      "Einzelne Datenspuren wirken harmlos. Schalte Quellen zu und beobachte, welche Rückschlüsse eine automatische Analyse über eine Person ziehen kann.",
    params: [
      ...SOURCES.map((s) => ({
        key: s.key,
        type: "choice" as const,
        label: s.label,
        options: [
          { value: 1, label: "aus" },
          { value: 2, label: "wird ausgewertet" },
        ],
        value: 1,
      })),
      {
        key: "anonym",
        type: "choice",
        label: "Auswertung",
        options: [
          { value: 1, label: "personenbezogen" },
          { value: 2, label: "zusammengefasst und anonymisiert" },
        ],
        value: 1,
      },
    ],
    readouts: [
      {
        key: "rueckschluesse",
        label: "Mögliche Rückschlüsse",
        emphasis: true,
        compute: (v) => inferences(v).join("; ") || "keine",
      },
      {
        key: "bewertung",
        label: "Einschätzung",
        compute: (v) =>
          v.anonym === 2
            ? "Chance: Planung für alle, ohne Einzelne zu erkennen"
            : count(v) >= 2
              ? "Risiko: Aus Kombinationen entsteht ein genaues Profil."
              : count(v) === 1
                ? "Schon eine Quelle verrät einiges."
                : "Noch keine Daten",
      },
    ],
    goals: [
      {
        id: "zuhause",
        text: "Finde zwei Quellen, deren Kombination verrät, wann niemand zu Hause ist.",
        check: (v) => v.anonym === 1 && count(v) === 2 && v.standort === 2 && v.zeiten === 2,
      },
      {
        id: "sensibel",
        text: "Finde die einzelne Quelle, die Rückschlüsse auf politische Einstellungen erlaubt.",
        check: (v) => v.anonym === 1 && count(v) === 1 && v.likes === 2,
      },
      {
        id: "chance",
        text: "Zeige eine Chance: Ein Verkehrsverbund wertet Standortdaten nur zusammengefasst aus, um Fahrpläne zu verbessern.",
        check: (v) => v.anonym === 2 && v.standort === 2,
      },
    ],
    view: {
      render(v) {
        let svg = open("Datenquellen fließen in eine Analyse; rechts stehen die Rückschlüsse über eine Person.");
        SOURCES.forEach((s, i) => {
          const y = 30 + i * 70;
          const on = v[s.key] === 2;
          svg += rect(20, y, 170, 50, on ? "lab-fill-a" : "lab-shape", 'rx="8"');
          svg += text(30, y + 22, s.label.split(" ").slice(0, 2).join(" "), "lab-text-small lab-text-strong");
          svg += text(30, y + 40, s.label.split(" ").slice(2).join(" "), "lab-text-small");
          if (on) svg += arrow(190, y + 25, 236, 170, "lab-axis", 1.6);
        });
        svg += circle(270, 170, 34, v.anonym === 2 ? "lab-fill-ok" : "lab-fill-c");
        svg += text(270, 166, "Analyse", "lab-text-small lab-text-strong", "middle");
        svg += text(270, 182, v.anonym === 2 ? "anonym" : "pro Person", "lab-text-small", "middle");
        svg += arrow(304, 170, 320, 170, "lab-axis", 2);
        const found = inferences(v);
        svg += rect(324, 30, 182, 280, found.length ? (v.anonym === 2 ? "lab-fill-ok" : "lab-fill-b") : "lab-panel", 'rx="10"');
        svg += text(334, 52, v.anonym === 2 ? "Ergebnis" : "Profil der Person", "lab-text-small lab-text-strong");
        if (!found.length) svg += text(334, 78, "noch nichts", "lab-text-small lab-text-muted");
        found.forEach((f, i) => {
          const words = f.split(" ");
          const first = words.slice(0, 3).join(" ");
          const rest = words.slice(3).join(" ");
          svg += text(334, 78 + i * 40, `• ${first}`, "lab-text-small");
          if (rest) svg += text(344, 94 + i * 40, rest, "lab-text-small");
        });
        return `${svg}</svg>`;
      },
    },
  };
}
