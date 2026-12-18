import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t8-kombinatorik";
const tracks = ["T"] as const;

const spec = {
  id: "t19-kombinatorik",
  title: "Kombinatorik",
  subtitle: "k-Tupel, Zählprinzip, Kombinationen und Buchstabenvertauschungen",
  whyItMatters:
    "Ob Passwortlänge, Teamauswahl oder Anordnung von Buchstaben: Kombinatorische Formeln zeigen, wie viele Möglichkeiten es gibt und wie sicher ein System ist.",
  explanation:
    "Kombinatorische Aufgaben beginnen mit dem allgemeinen Zählprinzip: Für jeden Schritt gibt es eine bestimmte Anzahl von Möglichkeiten, und die Gesamtzahl ist das Produkt dieser Anzahlen. Ein k-Tupel belegt k Plätze nacheinander; sind für die Plätze m₁, m₂, …, mₖ Möglichkeiten erlaubt, gibt es m₁·m₂·…·mₖ Belegungen. Sind an jedem Platz dieselben n Zeichen erlaubt und dürfen sie wiederholt werden, sind das n^k Belegungen; dürfen sie nicht wiederholt werden, sind es n·(n − 1)·…·(n − k + 1) = n!/(n − k)!. Ein Passwort aus 8 Zeichen mit 26 Buchstaben und 10 Ziffern hat deshalb 36⁸ ≈ 2,8·10¹² mögliche Belegungen, ein vierstelliger Zahlencode nur 10⁴ = 10.000. Bei einer Auswahl ohne Beachtung der Reihenfolge zählt jede Menge nur einmal: Aus n unterscheidbaren Kugeln genau k ohne Zurücklegen und ohne Beachten der Reihenfolge zu ziehen, ergibt (n über k) = n!/(k!·(n − k)!) Möglichkeiten. Vertauscht man die Buchstaben eines Wortes, entstehen so viele Anordnungen, wie es Permutationen der Buchstaben gibt: Bei n verschiedenen Buchstaben sind das n!, bei mehrfach vorkommenden Buchstaben teilt man durch die Fakultäten der Häufigkeiten. Ein Wort mit n Buchstaben, in dem die Buchstaben mit den Häufigkeiten n₁, n₂, …, n<sub>r</sub> vorkommen, lässt sich also auf n!/(n₁!·n₂!·…·n<sub>r</sub>!) Arten anordnen.",
  example:
    "Aus 10 Personen sollen 3 für ein Team ausgewählt werden. Die Reihenfolge spielt keine Rolle, und jede Person wird höchstens einmal gewählt: Anzahl = (10 über 3) = 10!/(3!·7!) = 120. Würden die drei Personen dagegen die Plätze 1, 2 und 3 einer Warteliste besetzen, wäre die Reihenfolge wichtig: 10·9·8 = 720. Für einen vierstelligen Zahlencode mit den Ziffern 0 bis 9 und Wiederholung gibt es 10⁴ = 10.000 Codes, für ein Passwort aus 8 Zeichen mit 26 Kleinbuchstaben und 10 Ziffern 36⁸ ≈ 2,8·10¹² Belegungen. Die Buchstaben des Wortes „ANNA“ lassen sich auf 4!/(2!·2!) = 6 Arten anordnen, weil die beiden A und die beiden N jeweils nicht unterscheidbar sind; das Wort „HAUS“ mit vier verschiedenen Buchstaben hat 4! = 24 Anordnungen.",
  rule:
    "Zuerst prüfen: Reihenfolge wichtig? Wiederholung erlaubt? Danach das Zählprinzip anwenden: k-Tupel mit m₁·m₂·…·mₖ, ohne Wiederholung n!/(n − k)!, Kombination (n über k) oder Buchstabenvertauschung n! geteilt durch die Fakultäten der Häufigkeiten.",
  formulas: [
    { name: "Allgemeines Zählprinzip", html: "Anzahl = m₁ · m₂ · … · mₖ", quantities: "Produkt der Möglichkeiten je Platz eines k-Tupels" },
    { name: "k-Tupel mit Wiederholung", html: "n<sup>k</sup>", quantities: "k Plätze, an jedem n Zeichen, Wiederholung erlaubt" },
    { name: "k-Tupel ohne Wiederholung", html: "n!/(n − k)!", quantities: "k verschiedene Elemente aus n, Reihenfolge beachtet" },
    { name: "Kombination ohne Wiederholung", html: "C(n, k) = (n über k) = n!/(k!·(n − k)!)", quantities: "k Elemente aus n, Reihenfolge ohne Bedeutung" },
    { name: "Buchstaben vertauschen", html: "n!/(n₁!·n₂!·…·n<sub>r</sub>!)", quantities: "n Buchstaben, davon nᵢ gleiche je Art" },
  ],
  quiz: {
    question: "Wie viele Anordnungen der Buchstaben des Wortes „ANNA“ gibt es?",
    options: [
      "6, denn 4!/(2!·2!) = 6: Die beiden A und die beiden N sind jeweils nicht unterscheidbar.",
      "24, denn es gibt 4! Anordnungen von vier Buchstaben.",
      "12, denn man teilt 4! nur durch 2!.",
      "4, denn das Wort hat vier Buchstaben.",
    ] as [string, string, string, string],
    explanation:
      "Bei vier verschiedenen Buchstaben gäbe es 4! = 24 Anordnungen. Da die beiden A und die beiden N jeweils gleich sind, teilt man durch 2!·2! und erhält 24/4 = 6.",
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
  title: "Grundlagen der Kombinatorik",
  subtitle: "Zählprinzip, k-Tupel, Kombinationen und Buchstabenvertauschungen",
  icon: "🔢",
  accent: "#4f8a5b",
  badgeTitle: "Möglichkeiten zählen",
  lehrplanLabel: "M13 LB 8 (T) · ca. 6 Std.",
  lessons: [defineLesson({ stageId: STAGE_ID, stepNumber: 1 }, { ...spec, tracks: [...tracks], lehrplan: `M13 LB 8 (T): ${spec.title}` })],
};
