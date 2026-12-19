import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t8-kombinatorik";
const tracks = ["T"] as const;

const spec = {
  id: "t19-kombinatorik",
  title: "Kombinatorik",
  subtitle: "Möglichkeiten systematisch zählen",
  whyItMatters:
    "Ob Passwortlänge, Lottoschein oder Sitzordnung: Kombinatorische Formeln zeigen, wie sicher ein System ist und wie viele günstige Fälle es gibt.",
  explanation:
    "Kombinatorische Aufgaben unterscheiden sich in zwei Fragen: Wird die Reihenfolge beachtet, und dürfen Elemente wiederholt werden? Beim allgemeinen Zählprinzip (Produktregel) hat man für jeden Schritt eine Anzahl von Möglichkeiten; die Gesamtzahl ist das Produkt der Anzahlen. Eine Permutation ordnet alle n verschiedenen Elemente in einer Reihenfolge an; es gibt n! Möglichkeiten. Eine Variation ohne Wiederholung wählt k verschiedene Elemente aus n Elementen in geordneter Reihenfolge aus; die Anzahl ist n·(n − 1)·…·(n − k + 1) = n!/(n − k)!. Eine Variation mit Wiederholung lässt Wiederholungen zu und beachtet die Reihenfolge; es gibt n^k Möglichkeiten. Eine Kombination ohne Wiederholung wählt k Elemente aus n Elementen aus, ohne die Reihenfolge zu beachten; die Anzahl ist der Binomialkoeffizient (n über k) = n!/(k!·(n − k)!). Bei Laplace-Experimenten erhält man Wahrscheinlichkeiten, indem man die Anzahl der günstigen Möglichkeiten durch die Gesamtzahl teilt. Daraus leitet man Handlungsempfehlungen ab: Ein Passwort aus 8 Zeichen mit 26 Buchstaben und 10 Ziffern hat 36⁸ ≈ 2,8·10¹² Möglichkeiten, während ein kurzes Passwort mit 4 Ziffern nur 10⁴ = 10.000 hat. Beim Lotto 6 aus 49 gibt es (49 über 6) = 13.983.816 Tippreihen; die Wahrscheinlichkeit für sechs Richtige ist also 1/13.983.816.",
  example:
    "Aus 10 Personen sollen 3 für ein Team ausgewählt werden. Die Reihenfolge spielt keine Rolle, und jede Person wird höchstens einmal gewählt: Anzahl = (10 über 3) = 10!/(3!·7!) = 120. Würden die drei Personen dagegen die Plätze 1, 2 und 3 einer Warteliste besetzen, wäre die Reihenfolge wichtig: 10·9·8 = 720 = 10!/7!. Für einen vierstelligen Zahlencode mit Ziffern 0 bis 9 und Wiederholung gibt es 10⁴ = 10.000 Codes; die Wahrscheinlichkeit, einen zufällig gewählten Code zu treffen, ist 1/10.000. Soll ein Passwort aus 8 Zeichen mit 26 Kleinbuchstaben und 10 Ziffern bestehen und Wiederholung erlaubt sein, gibt es 36⁸ Möglichkeiten; ohne Wiederholung wären es 36·35·…·29 = 36!/28!.",
  rule:
    "Zuerst prüfen: Reihenfolge wichtig? Wiederholung erlaubt? Alle Elemente? Dann Permutation n!, Variation ohne Wiederholung n!/(n − k)!, Variation mit Wiederholung n^k oder Kombination (n über k) wählen.",
  formulas: [
    { name: "Allgemeines Zählprinzip", html: "Anzahl = m₁ · m₂ · … · mₖ", quantities: "Produkt der Möglichkeiten je Schritt" },
    { name: "Permutation", html: "n!", quantities: "alle n Elemente in geordneter Reihenfolge" },
    { name: "Variation ohne Wiederholung", html: "V(n, k) = n!/(n − k)!", quantities: "k verschiedene Elemente aus n, Reihenfolge beachtet" },
    { name: "Variation mit Wiederholung", html: "n^k", quantities: "k Stellen aus n Möglichkeiten, Wiederholung erlaubt" },
    { name: "Kombination ohne Wiederholung", html: "C(n, k) = (n über k) = n!/(k!·(n − k)!)", quantities: "k Elemente aus n, Reihenfolge ohne Bedeutung" },
  ],
  quiz: {
    question: "Wie viele Möglichkeiten gibt es, 4 verschiedene Personen auf 4 Stühle zu setzen?",
    options: [
      "24, denn jede Reihenfolge ist eine Permutation von 4 Elementen: 4! = 24.",
      "4, denn jede Person hat genau einen Platz.",
      "16, denn man multipliziert 4 mit 4.",
      "6, denn man wählt 2 aus 4 aus.",
    ] as [string, string, string, string],
    explanation:
      "Die Reihenfolge ist wichtig und alle 4 Personen werden verwendet: Es gibt 4! = 4·3·2·1 = 24 Permutationen.",
  },
  lab: {
    kind: "count-lab" as const,
    intro:
      "Verändere n und k. Die Balken vergleichen Permutationen, Variationen und Kombinationen; beobachte, wie stark die Reihenfolge die Anzahl der Möglichkeiten verändert.",
  },
  exerciseFocus: 0,
};

export const STAGE_T8: Stage = {
  id: STAGE_ID,
  stageNumber: 8,
  track: "T",
  title: "Kombinatorik",
  subtitle: "Zählprinzip, Permutationen, Variationen und Kombinationen",
  icon: "🔢",
  accent: "#4f8a5b",
  badgeTitle: "Möglichkeiten zählen",
  lehrplanLabel: "M13 LB 8 (T) · ca. 6 Std.",
  lessons: [defineLesson({ stageId: STAGE_ID, stepNumber: 1 }, { ...spec, tracks: [...tracks], lehrplan: `M13 LB 8 (T): ${spec.title}` })],
};
