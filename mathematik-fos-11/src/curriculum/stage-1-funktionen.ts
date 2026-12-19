import {
  factorForm,
  fmt,
  linear,
  paren,
  point,
  quadratic,
  round,
  sum,
  term,
  vertexForm,
} from "../exercises/format";
import {
  bogenhoehe,
  commonPoints,
  fitTerm,
  lineOf,
  lagebeziehung,
  loesungsmenge,
  quadraticRoots,
  relationHits,
  relationHitsAndValues,
  shapeOf,
} from "../lab/views-funktionen";
import type { ExerciseTask, Lesson, Stage } from "../model/types";
import { choiceField, numberField } from "./helpers";

const STAGE_ID = "stage-1-funktionen";
const LEHRPLAN = "M11 LB 1 (T) · M11 LB 1 (NT)";

/** Die Wurzeln einer quadratischen Funktion, mit Abstand und Lage sortiert. */
function rootsOf(a: number, b: number, c: number): number[] {
  return quadraticRoots(a, b, c);
}

/** Der Term einer quadratischen Funktion mit eingesetztem x-Wert. */
function quadraticAt(a: number, b: number, c: number, x: number): string {
  const parts: string[] = [];
  if (a !== 0) parts.push(`${fmt(a)} · ${paren(x)}²`);
  if (b !== 0) parts.push(`${b < 0 ? "+" : "+"} ${fmt(Math.abs(b))} · ${paren(x)}`);
  parts.push(`${c < 0 ? "−" : "+"} ${fmt(Math.abs(c))}`);
  return parts.join(" ");
}

/** Der Term einer linearen Funktion mit eingesetztem x-Wert. */
function linearAt(m: number, t: number, x: number): string {
  const parts: string[] = [];
  if (m !== 0) parts.push(`${fmt(m)} · ${paren(x)}`);
  parts.push(`${t < 0 ? "−" : "+"} ${fmt(Math.abs(t))}`);
  return parts.join(" ");
}

/**
 * Die spitzen Klammern eines Textes als HTML-Entities: main.ts escapt die
 * Auswahloptionen der Aufgaben, die Lösungsschritte sind rohes HTML.
 */
function alsEntities(text: string): string {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ─── f1: Der Funktionsbegriff ───────────────────────────────────────────────

const f1: Lesson = {
  id: "f1-funktionsbegriff",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Funktionen als eindeutige Zuordnungen",
  subtitle: "Definitionsmenge, Wertemenge und Graph",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Der Funktionsbegriff, eindeutige Zuordnung, Definitions- und Wertemenge`,
  whyItMatters:
    "Fast jedes Modell in Technik, Wirtschaft und Pflege rechnet damit, dass einer Eingabe genau ein Ergebnis zugeordnet ist: ein Fertigungsauftrag, ein Messwert, ein Zustand. Erst wenn diese Eindeutigkeit feststeht, kann man rechnen, Graphen zeichnen und Ergebnisse prüfen.",
  explanationHtml: `
    <p>Eine <strong>Funktion</strong> ordnet jedem Element x aus einer Menge <strong>𝔻</strong> (Definitionsmenge) <strong>genau einen</strong> Wert f(x) aus einer Menge <strong>𝕎</strong> (Wertemenge) zu. Man schreibt f: 𝔻 → 𝕎, x ↦ f(x).</p>
    <ul>
      <li>Die <strong>Definitionsmenge 𝔻</strong> legt fest, welche Zahlen du einsetzen darfst. Die maximale Definitionsmenge ist oft 𝔻 = ℝ; eingeschränkt wird sie, wenn die Aufgabe das verlangt, etwa auf 0 ≤ x ≤ 10.</li>
      <li>Die <strong>Wertemenge 𝕎</strong> enthält alle Werte, die f(x) annehmen kann.</li>
      <li>Der <strong>Graph</strong> ist die Menge aller Punkte (x | f(x)) mit x ∈ 𝔻. Er ist die senkrechte Spiegelung der Zuordnung: x steht waagerecht, y = f(x) senkrecht.</li>
    </ul>
    <p><strong>Eindeutig</strong> heißt: Jede senkrechte Gerade trifft den Graphen höchstens einmal. <strong>Nicht eindeutig</strong> ist eine Zuordnung, wenn ein x zwei Werte hätte. Bei der Gleichung x² = 4 gehören zum Beispiel zu x = 2 und zu x = −2 beide die Zahl 4: Umgekehrt hat die Zahl 4 zwei x-Werte, die Zuordnung "Quadrat → Wurzel" ist also nicht eindeutig und damit keine Funktion.</p>
    <div class="example">Der Kreis x² + y² = 9 ist <strong>kein</strong> Graph einer Funktion: Die senkrechte Gerade bei x = 1 trifft ihn in den zwei Punkten (1 | 2,83) und (1 | −2,83). Der obere Halbkreis dagegen schon, denn dort gehört zu jedem x genau ein y-Wert. Beschränkt man beim Kreis die Definitionsmenge zusätzlich, kann man aus einem Bereich eine Funktion machen.</div>
    <div class="merke"><strong>Merke:</strong> "Genau ein" ist das ganze Gesetz der Funktion. Teste jede senkrechte Gerade: Trifft sie den Graphen zweimal, ist die Zuordnung nicht eindeutig und damit keine Funktion.</div>
  `,
  formulas: [
    {
      name: "Funktion",
      html: "f: 𝔻 → 𝕎, x ↦ f(x)",
      quantities: "𝔻 Definitionsmenge, 𝕎 Wertemenge, f(x) Funktionswert",
    },
    {
      name: "Graph",
      html: "G<sub>f</sub> = {(x | y) | y = f(x) mit x ∈ 𝔻}",
      quantities: "Menge aller Punkte (x | f(x))",
    },
    {
      name: "Eindeutigkeit",
      html: "x ↦ y ist eindeutig ⇔ zu jedem x ∈ 𝔻 gehört genau ein y",
      quantities: "die senkrechte Testgerade trifft den Graphen höchstens einmal",
    },
  ],
  quiz: {
    question: "Was macht eine Zuordnung zu einer Funktion?",
    options: [
      "Zu jedem x ∈ 𝔻 gehört genau ein Wert f(x).",
      "Zu jedem x ∈ 𝔻 gehören beliebig viele Werte.",
      "Jede senkrechte Gerade trifft den Graphen genau einmal.",
      "Zu jedem x ∈ 𝔻 gehört kein Wert.",
    ],
    correctIndex: 0,
    explanation:
      "Genau ein Wert je x ist das Gesetz der Funktion. Die dritte Aussage ist zu streng: Die senkrechte Gerade bei x = 3 trifft den Graphen y = x² nicht, weil 3 nicht zu 𝔻 gehört.",
  },
  lab: {
    kind: "mapping",
    title: "Labor: Die Testgerade",
    intro:
      "Die senkrechte Testgerade läuft über den Graphen und zeigt, wie viele Werte die Zuordnung an der Stelle x liefert. Wähle die Kurve, beschränke die Definitionsmenge und beobachte, wann die Zuordnung eindeutig ist.",
    params: [
      {
        type: "choice",
        key: "form",
        label: "Kurve",
        options: ["Gerade", "Parabel", "Kreis", "Halbkreis", "Betragsfunktion"].map((label, index) => ({
          value: index,
          label,
        })),
        value: 0,
      },
      {
        type: "range",
        key: "xTest",
        label: "Testgerade bei x =",
        unit: "",
        min: -6,
        max: 6,
        step: 0.5,
        value: 2,
        digits: 1,
      },
      {
        type: "range",
        key: "xMin",
        label: "linkes Ende der Definitionsmenge",
        unit: "",
        min: -6,
        max: 6,
        step: 0.5,
        value: -6,
        digits: 1,
      },
      {
        type: "range",
        key: "xMax",
        label: "rechtes Ende der Definitionsmenge",
        unit: "",
        min: -6,
        max: 6,
        step: 0.5,
        value: 6,
        digits: 1,
      },
    ],
    readouts: [
      {
        key: "treffer",
        label: "Treffer der Testgeraden",
        emphasis: true,
        compute: (v) => relationHits(v.form, v.xTest, v.xMin, v.xMax),
      },
      {
        key: "wert",
        label: "Funktionswert an der Testgeraden",
        compute: (v) => {
          const ys = relationHitsAndValues(v.form, v.xTest, v.xMin, v.xMax);
          if (ys.length === 1) return fmt(ys[0], 2);
          if (ys.length === 0) return "kein Funktionswert";
          return `zwei Werte: ${fmt(ys[0], 2)} und ${fmt(ys[1], 2)}`;
        },
      },
      {
        key: "menge",
        label: "Definitionsmenge",
        compute: (v) => `𝔻 = [${fmt(v.xMin, 1)}; ${fmt(v.xMax, 1)}]`,
      },
      {
        key: "eindeutig",
        label: "Eindeutig?",
        compute: (v) =>
          relationHits(v.form, v.xTest, v.xMin, v.xMax) <= 1
            ? "ja: höchstens ein Wert je x"
            : "nein: zwei Werte je x",
      },
    ],
    goals: [
      {
        id: "zweimal",
        text: "Wähle den Kreis und stelle die Testgerade so, dass sie den Graphen zweimal trifft.",
        check: (v) => v.form === 2 && relationHits(v.form, v.xTest, v.xMin, v.xMax) === 2,
      },
      {
        id: "eindeutig",
        text: "Wähle den Halbkreis: Jetzt gehört zu jedem x genau ein Wert.",
        check: (v) => v.form === 3 && relationHits(v.form, v.xTest, v.xMin, v.xMax) === 1,
      },
      {
        id: "ausserhalb",
        text:
          "Beschränke die Definitionsmenge der Geraden auf [−2; 4] und stelle die Testgerade auf x = 5: Dort gibt es keinen Funktionswert.",
        check: (v) =>
          v.form === 0 &&
          v.xMin === -2 &&
          v.xMax === 4 &&
          v.xTest === 5 &&
          relationHits(v.form, v.xTest, v.xMin, v.xMax) === 0,
      },
    ],
  },
  exercises: [
    {
      id: "wert",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([-2, -1, 1, 2]);
          const b = rng.int(-4, 4);
          const c = rng.int(-5, 5);
          const x1 = rng.pick([-3, -2, -1, 1, 2, 3]);
          const w1 = a * x1 * x1 + b * x1 + c;
          const f = quadratic(a, b, c);
          return {
            prompt: `Die Funktion f ist durch f(x) = ${f} auf 𝔻 = ℝ gegeben. Berechne f(0) und f(${fmt(x1)}).`,
            given: [`f(x) = ${f}`, "𝔻 = ℝ"],
            formulaHint:
              "f(x) = ax² + bx + c: setze die Zahl für x ein und rechne. Bei x = 0 fallen ax² und bx weg, es bleibt c.",
            fields: [
              numberField("f(0) =", c, "", 2),
              numberField(`f(${fmt(x1)}) =`, w1, "", 2),
            ],
            steps: [
              `Für x = ${fmt(x1)}: f(${fmt(x1)}) = ${quadraticAt(a, b, c, x1)} = ${fmt(w1)}.`,
              `Für x = 0 bleibt nur die Konstante: f(0) = ${fmt(c)}.`,
              `<strong>f(0) = ${fmt(c)} und f(${fmt(x1)}) = ${fmt(w1)}</strong>`,
            ],
            meta: { a, b, c, x1 },
          };
        }
        const grund = rng.pick([35, 45, 60]);
        const jeStunde = rng.pick([28, 32, 45]);
        const stunden = rng.int(5, 12);
        const kosten = grund + jeStunde * stunden;
        return {
          prompt: `Ein Handwerksbetrieb berechnet ${fmt(grund, 0)} € Grundgebühr und ${fmt(jeStunde, 0)} € je Stunde. Die Zuordnung "Stunden auf Arbeitszeit → Kosten in Euro" ist eine Funktion. Berechne die Kosten bei ${stunden} Stunden und nenne die Grundgebühr.`,
          given: [`Grundgebühr: ${fmt(grund, 0)} €`, `Kosten je Stunde: ${fmt(jeStunde, 0)} €`],
          fields: [
            choiceField("Ist die Zuordnung eine Funktion?", ["ja", "nein"], 0),
            numberField(`Kosten bei ${stunden} Stunden:`, kosten, "€", 0),
            numberField("Grundgebühr:", grund, "€", 0),
          ],
          steps: [
            "Zu jeder Stundenzahl gehört genau eine Summe aus Grundgebühr und Stundenpreis, die Zuordnung ist also eindeutig.",
            `Rechnung: ${fmt(grund, 0)} € + ${fmt(jeStunde, 0)} € · ${stunden} = ${fmt(kosten, 0)} €.`,
            `<strong>Ja, eine Funktion; bei ${stunden} Stunden entstehen ${fmt(kosten, 0)} €, die Grundgebühr beträgt ${fmt(grund, 0)} €.</strong>`,
          ],
          meta: { grund, jeStunde, stunden },
        };
      },
    },
    {
      id: "eindeutig",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const funktionen = ["y = 2x + 1", "y = x² − 3", "y = 3x − 2", "y = −x + 4"];
          const keineFunktionen = ["x² + y² = 25", "y = ±x", "x = y²", "y² = x − 1"];
          const richtig = rng.pick(funktionen);
          const falsch = rng.shuffle(keineFunktionen).slice(0, 3);
          const alle = rng.shuffle([richtig, ...falsch]);
          const index = alle.indexOf(richtig);
          const labels = alle.map((_, i) => `(${i + 1})`);
          return {
            prompt:
              "Eine der vier Kurven ist der Graph einer Funktion. Wähle sie aus und gib an, wie viele Punkte die senkrechte Gerade bei x = 2 den Kreis x² + y² = 25 trifft.",
            given: alle.map((text, i) => `(${i + 1}) ${text}`),
            formulaHint:
              "Teste jede senkrechte Gerade: Sie darf den Graphen höchstens einmal treffen. Beim Kreis, bei y = ±x und bei x = y² gehören zu einem x-Wert zwei y-Werte.",
            fields: [
              choiceField("Graph einer Funktion", labels, index),
              numberField("Treffer bei x = 2:", 2, "", 0),
            ],
            steps: [
              `${richtig} liefert zu jedem x genau einen y-Wert, ist also der Graph einer Funktion.`,
              "Die übrigen drei Kurven gehören zu manchen x-Werten zwei y-Werte, sind also keine Funktionen.",
              "Die senkrechte Gerade bei x = 2 trifft den Kreis x² + y² = 25 in (2 | √21) und (2 | −√21), also in zwei Punkten.",
              `<strong>Graph einer Funktion ist ${labels[index]}; die Gerade trifft den Kreis zweimal.</strong>`,
            ],
            meta: {},
          };
        }
        return {
          prompt:
            "In einer Ligatabelle stehen die Spieler mit ihrer Torzahl. Zwei Spieler haben je 3 Tore erzielt. Ist die Zuordnung „Torzahl → Spieler“ eine Funktion, und wie viele Spieler dürfen höchstens dieselbe Torzahl haben, damit diese Zuordnung eindeutig wird?",
          given: ["zwei Spieler mit je 3 Toren", "alle übrigen Spieler haben verschiedene Torzahlen"],
          fields: [
            choiceField("Ist die Zuordnung eine Funktion?", ["ja", "nein"], 1),
            numberField("Höchstens viele Spieler mit derselben Torzahl:", 1, "", 0),
          ],
          steps: [
            "Der Torzahl 3 gehören zwei Spieler zu, die Zuordnung ist also nicht eindeutig und damit keine Funktion.",
            "Eindeutig wird sie, wenn zu jeder Torzahl höchstens ein Spieler gehört.",
            "<strong>Nein, das ist keine Funktion; höchstens ein Spieler darf dieselbe Torzahl haben.</strong>",
          ],
          meta: {},
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du erkennst am Graphen, ob eine Zuordnung eindeutig ist, und begrenzst die Definitionsmenge so, dass daraus eine Funktion wird.",
};

// ─── f2: Lineare Funktionen ─────────────────────────────────────────────────

const f2: Lesson = {
  id: "f2-linear",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Lineare Funktionen und Geraden",
  subtitle: "Steigung, Achsenabschnitt, Nullstelle",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Lineare Funktionen, Steigung, Achsenabschnitt, Geraden in Normal- und Scheitelpunktsform`,
  whyItMatters:
    "Steigung und Achsenabschnitt einer Geraden sind die Zahlen, die in Technik und Wirtschaft alles entscheiden: Wie viele Meter Höhenunterschied schafft eine Straße auf einem Kilometer, ab welchem Absatz zahlt eine Maschine ihre Grundlast.",
  explanationHtml: `
    <p>Eine <strong>lineare Funktion</strong> hat die Form <strong>y = mx + t</strong>. Ihr Graph ist eine Gerade.</p>
    <ul>
      <li><strong>m</strong> ist die <strong>Steigung</strong>: Gehst du 1 nach rechts, so steigt die Gerade um m nach oben. Die Steigung ist der Quotient aus der Änderung der Ordinaten und der Änderung der Abszissen: m = (y₂ − y₁) : (x₂ − x₁).</li>
      <li><strong>t</strong> ist der <strong>y-Achsenabschnitt</strong>: Für x = 0 bleibt y = t. Die Gerade schneidet die y-Achse im Punkt (0 | t).</li>
      <li>Die <strong>Nullstelle</strong> x₀ ist der Schnittpunkt mit der x-Achse. Aus 0 = mx + t folgt x₀ = −t : m (nur für m ≠ 0).</li>
    </ul>
    <p>Zwei Geraden heißen <strong>parallel</strong>, wenn sie dieselbe Steigung haben. <strong>Senkrecht</strong> aufeinander stehen sie, wenn das Produkt ihrer Steigungen −1 ist: m₁ · m₂ = −1, also zu m = 2 gehört m = −0,5.</p>
    <p><strong>Definitionsmenge:</strong> Für eine lineare Funktion auf ganz 𝔻 = ℝ gibt es keine Einschränkung. Beschränkt die Aufgabe 𝔻, etwa auf 0 ≤ x ≤ 10, dann liegen nur die Punkte des Geradenstücks zwischen 0 und 10 auf dem Graphen; Nullstellen und Schnittpunkte außerhalb dieser Strecke zählen dann nicht.</p>
    <div class="example">Die Gerade durch (−2 | 3) und (4 | −1) hat die Steigung m = (−1 − 3) : (4 − (−2)) = −4 : 6 = −2/3 und den Achsenabschnitt t = 3 − (−2/3) · (−2) = 5/3. Ihre Nullstelle liegt bei x₀ = −(5/3) : (−2/3) = 2,5.</div>
    <div class="merke"><strong>Merke:</strong> Zwei Punkte bestimmen eine Gerade eindeutig. Steigung = Höhenunterschied : Wegunterschied, senkrechte Geraden haben das Produkt −1.</div>
  `,
  formulas: [
    {
      name: "Lineare Funktion",
      html: "y = mx + t",
      quantities: "m Steigung, t y-Achsenabschnitt, Graph: Gerade",
    },
    {
      name: "Steigung aus zwei Punkten",
      html: "m = (y₂ − y₁) : (x₂ − x₁)",
      quantities: "Ordinatendifferenz geteilt durch Abszissendifferenz",
    },
    {
      name: "Senkrechte Geraden",
      html: "m₁ · m₂ = −1",
      quantities: "zu m = 2 gehört m = −0,5",
    },
    {
      name: "Nullstelle",
      html: "0 = mx + t ⇒ x₀ = −t : m",
      quantities: "nur für m ≠ 0, bei m = 0 gibt es keine Nullstelle",
    },
  ],
  quiz: {
    question: "Welche Gerade steht senkrecht auf der Geraden y = 2x + 1?",
    options: [
      "y = −0,5x + 3",
      "y = 0,5x + 3",
      "y = −2x + 3",
      "y = 2x − 3",
    ],
    correctIndex: 0,
    explanation:
      "Senkrechte Geraden haben das Produkt der Steigungen −1. Aus 2 · m₂ = −1 folgt m₂ = −0,5; der Achsenabschnitt kann frei gewählt sein.",
  },
  lab: {
    kind: "line-params",
    title: "Labor: Geraden aus zwei Punkten",
    intro:
      "Ziehe die Punkte A und B: Die Gerade wandert mit. Steigung, y-Achsenabschnitt und Nullstelle stehen im Feld daneben; das Steigungsdreieck zeigt, wie die Zahlen entstehen.",
    params: [
      { type: "range", key: "xA", label: "Punkt A: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: -2, digits: 1 },
      { type: "range", key: "yA", label: "Punkt A: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: -1, digits: 1 },
      { type: "range", key: "xB", label: "Punkt B: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "yB", label: "Punkt B: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 2, digits: 1 },
    ],
    readouts: [
      {
        key: "m",
        label: "Steigung m",
        emphasis: true,
        compute: (v) => {
          const line = lineOf(v.xA, v.yA, v.xB, v.yB);
          return line ? fmt(line.m, 2) : "nicht bestimmt";
        },
      },
      {
        key: "t",
        label: "y-Achsenabschnitt t",
        compute: (v) => {
          const line = lineOf(v.xA, v.yA, v.xB, v.yB);
          return line ? fmt(line.t, 2) : "nicht bestimmt";
        },
      },
      {
        key: "nullstelle",
        label: "Nullstelle x₀",
        compute: (v) => {
          const line = lineOf(v.xA, v.yA, v.xB, v.yB);
          if (!line) return "nicht bestimmt";
          if (line.m === 0) return "keine (m = 0)";
          return fmt(-line.t / line.m, 2);
        },
      },
      {
        key: "gleichung",
        label: "Gleichung der Geraden",
        compute: (v) => {
          const line = lineOf(v.xA, v.yA, v.xB, v.yB);
          return line ? `y = ${linear(line.m, line.t)}` : "keine Gerade";
        },
      },
    ],
    goals: [
      {
        id: "durch-zwei-punkte",
        text: "Die Gerade soll durch (−2 | 3) und (4 | −1) gehen.",
        check: (v) => {
          const line = lineOf(v.xA, v.yA, v.xB, v.yB);
          if (!line) return false;
          return (
            Math.abs(line.m * -2 + line.t - 3) < 1e-9 && Math.abs(line.m * 4 + line.t + 1) < 1e-9
          );
        },
      },
      {
        id: "senkrecht",
        text: "Die Gerade soll senkrecht auf y = 2x + 1 stehen, also die Steigung −0,5 haben.",
        check: (v) => {
          const line = lineOf(v.xA, v.yA, v.xB, v.yB);
          return line ? Math.abs(line.m + 0.5) < 1e-9 : false;
        },
      },
      {
        id: "nullstelle",
        text: "Die Gerade soll die x-Achse bei x₀ = 4 schneiden.",
        check: (v) => {
          const line = lineOf(v.xA, v.yA, v.xB, v.yB);
          if (!line || line.m === 0) return false;
          return Math.abs(-line.t / line.m - 4) < 1e-9;
        },
      },
    ],
  },
  exercises: [
    {
      id: "steigung",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const m = rng.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]);
          const t = rng.int(-4, 4);
          const x1 = rng.int(-4, 0);
          const x2 = x1 + rng.pick([2, 3, 4]);
          const y1 = m * x1 + t;
          const y2 = m * x2 + t;
          return {
            prompt: `Die Gerade g geht durch die Punkte P(${fmt(x1)} | ${fmt(y1)}) und Q(${fmt(x2)} | ${fmt(y2)}). Bestimme ihre Steigung m und ihren y-Achsenabschnitt t.`,
            given: [`P(${fmt(x1)} | ${fmt(y1)})`, `Q(${fmt(x2)} | ${fmt(y2)})`],
            formulaHint:
              "m = (y₂ − y₁) : (x₂ − x₁); danach t = y₁ − m · x₁. Steigt die Gerade, ist m positiv.",
            fields: [
              numberField("m =", m, "", 2, {
                slips: [{ value: -m, hint: "Vorzeichen: Geht die Gerade nach rechts abwärts, ist die Steigung negativ." }],
              }),
              numberField("t =", t, "", 2, {
                slips: [{ value: -t, hint: "Der y-Achsenabschnitt ist der Funktionswert bei x = 0, das Vorzeichen bleibt, wie es die Gerade vorgibt." }],
              }),
            ],
            steps: [
              `Steigung: m = (${paren(y2)} − ${paren(y1)}) : (${paren(x2)} − ${paren(x1)}) = ${fmt(y2 - y1)} : ${fmt(x2 - x1)} = ${fmt(m)}.`,
              `Achsenabschnitt: t = ${fmt(y1)} − ${paren(m)} · ${paren(x1)} = ${fmt(t)}.`,
              `<strong>m = ${fmt(m)} und t = ${fmt(t)}</strong>`,
            ],
            meta: { m, t, x1, x2 },
          };
        }
        const run = rng.pick([40, 60, 80, 120]);
        const rise = rng.pick([10, 15, 20, 30]);
        const start = rng.pick([5, 10, 15, 20]);
        const m = rise / run;
        return {
          prompt: `Eine Straße beginnt ${start} m über dem Talgrund und steigt auf ${run} m Wegstrecke um ${rise} m an. Die Höhe über dem Talgrund ist eine lineare Funktion der Wegstrecke. Bestimme die Steigung m und den y-Achsenabschnitt t.`,
          given: [
            `Höhe am Anfang: ${start} m`,
            `Wegstrecke: ${run} m`,
            `Höhenunterschied: ${rise} m`,
          ],
          formulaHint:
            "m = Höhenunterschied : Wegstrecke; t ist die Höhe bei x = 0, also am Startpunkt.",
          fields: [
            numberField("m =", m, "", 2),
            numberField("t =", start, "m", 0),
          ],
          steps: [
            `Steigung: m = ${fmt(rise, 0)} m : ${fmt(run, 0)} m = ${fmt(m, 2)}.`,
            `Achsenabschnitt: Die Höhe am Startpunkt ist ${fmt(start, 0)} m, also t = ${fmt(start, 0)}.`,
            `<strong>m = ${fmt(m, 2)} und t = ${fmt(start, 0)} m</strong>`,
          ],
          meta: { run, rise, start },
        };
      },
    },
    {
      id: "gerade",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const m = rng.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]);
          const t = rng.int(-4, 4);
          const x1 = rng.int(-3, 2);
          const wert = m * x1 + t;
          const nullstelle = -t / m;
          return {
            prompt: `Die Gerade g hat die Gleichung y = ${linear(m, t)}. Wo schneidet sie die x-Achse, und welchen Funktionswert hat sie an der Stelle x = ${fmt(x1)}?`,
            given: [`g: y = ${linear(m, t)}`],
            formulaHint:
              "Nullstelle: 0 = mx + t ⇒ x₀ = −t : m. Funktionswert: setze x in y = mx + t ein.",
            fields: [
              numberField("x₀ =", round(nullstelle, 2), "", 2),
              numberField(`f(${fmt(x1)}) =`, wert, "", 2),
            ],
            steps: [
              `Nullstelle: x₀ = −t : m = ${paren(-t)} : ${fmt(m)} = ${fmt(nullstelle, 2)}.`,
              `Funktionswert: f(${fmt(x1)}) = ${linearAt(m, t, x1)} = ${fmt(wert)}.`,
              `<strong>x₀ = ${fmt(nullstelle, 2)} und f(${fmt(x1)}) = ${fmt(wert)}</strong>`,
            ],
            meta: { m, t, x1 },
          };
        }
        const m2 = rng.pick([-0.5, -2, 2, 0.5]);
        const t2 = rng.int(-6, 6);
        const m1 = -1 / m2;
        const nullstelle = -t2 / m2;
        return {
          prompt: `Die Gerade g₁ hat die Steigung ${fmt(m1, 2)}. Die Gerade g₂ steht senkrecht auf g₁ und schneidet die y-Achse bei ${fmt(t2, 0)}. Gib die Steigung von g₂, ihren y-Achsenabschnitt und ihre Nullstelle an.`,
          given: [`g₁: Steigung m₁ = ${fmt(m1, 2)}`, `g₂: y-Achsenabschnitt ${fmt(t2, 0)}`],
          formulaHint:
            "Senkrechte Geraden: m₁ · m₂ = −1, also m₂ = −1 : m₁. Nullstelle: x₀ = −t : m.",
          fields: [
            numberField("m₂ =", m2, "", 2),
            numberField("t₂ =", t2, "", 0),
            numberField("x₀ =", round(nullstelle, 2), "", 2),
          ],
          steps: [
            `Senkrecht: m₂ = −1 : ${fmt(m1, 2)} = ${fmt(m2, 2)}.`,
            `Nullstelle von g₂: x₀ = −t₂ : m₂ = ${fmt(-t2, 0)} : ${fmt(m2, 2)} = ${fmt(nullstelle, 2)}.`,
            `<strong>m₂ = ${fmt(m2, 2)}, t₂ = ${fmt(t2, 0)}, x₀ = ${fmt(nullstelle, 2)}</strong>`,
          ],
          meta: { m1, m2, t2 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du liest Steigung und Achsenabschnitt aus zwei Punkten und erkennst senkrechte Geraden an ihrem Produkt −1.",
};

// ─── f3: Quadratische Funktionen ────────────────────────────────────────────

/** Die Formen einer Parabel in der Reihenfolge der Auswahlfelder. */
const FORMEN = [
  "nach oben geöffnet, gestreckt",
  "nach oben geöffnet, gestaucht",
  "nach unten geöffnet, gestreckt",
  "nach unten geöffnet, gestaucht",
];

const f3: Lesson = {
  id: "f3-quadratisch",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Quadratische Funktionen und Parabeln",
  subtitle: "Scheitelpunktsform, allgemeine Form, Öffnung und Form",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Quadratische Funktionen, Scheitelpunktsform und allgemeine Form, die Bedeutung der Parameter`,
  whyItMatters:
    "Brückenbögen, Wasserstrahlen und Wurfbahnen sind Parabeln. Wer Scheitelpunkt, Öffnung und Form sicher liest, erkennt ohne Wertetabelle, wo der höchste Punkt liegt und wie breit der Bogen wird.",
  explanationHtml: `
    <p>Eine Funktion mit der Gleichung <strong>y = ax² + bx + c</strong> (a ≠ 0) heißt <strong>quadratische Funktion</strong>; ihr Graph ist eine <strong>Parabel</strong>. Die einfachste ist die Normalparabel y = x² mit dem Scheitelpunkt S(0 | 0), symmetrisch zur y-Achse.</p>
    <p>In der <strong>Scheitelpunktsform y = a(x − x<sub>S</sub>)² + y<sub>S</sub></strong> liest du die Parameter direkt ab:</p>
    <ul>
      <li><strong>x<sub>S</sub> und y<sub>S</sub>:</strong> Der Scheitelpunkt ist S(x<sub>S</sub> | y<sub>S</sub>), die Symmetrieachse die Gerade x = x<sub>S</sub>. Die Parabel ist um x<sub>S</sub> nach rechts und um y<sub>S</sub> nach oben verschoben. Achtung: (x + 2)² = (x − (−2))², also ist x<sub>S</sub> = −2.</li>
      <li><strong>a:</strong> a &gt; 0 heißt nach oben geöffnet, a &lt; 0 nach unten (an der x-Achse gespiegelt). |a| &gt; 1 heißt gestreckt (schmaler als die Normalparabel), |a| &lt; 1 gestaucht (breiter), |a| = 1 so weit wie die Normalparabel. Vom Scheitel aus geht es 1 nach rechts und a nach oben.</li>
    </ul>
    <p>In der <strong>allgemeinen Form y = ax² + bx + c</strong> bedeutet a dasselbe. <strong>c</strong> ist der y-Achsenabschnitt: Für x = 0 bleibt y = c, die Parabel schneidet die y-Achse in (0 | c). b allein hat keine einfache Bedeutung, zusammen mit a legt b aber den Scheitelpunkt fest: x<sub>S</sub> = −b : (2a).</p>
    <p>Die <strong>quadratische Ergänzung</strong> führt von der allgemeinen Form zur Scheitelpunktsform: klammere a aus, ergänze das Quadrat der halben Zahl vor x, wende die binomische Formel an und löse die Klammer auf.</p>
    <p><strong>Wertemenge und Definitionsmenge:</strong> 𝔻 = ℝ, wenn nichts anderes verlangt ist. Bei a &gt; 0 ist der Scheitelpunkt der tiefste Punkt, also 𝕎 = {y | y ≥ y<sub>S</sub>}; bei a &lt; 0 ist er der höchste Punkt, also 𝕎 = {y | y ≤ y<sub>S</sub>}. Ist 𝔻 eingeschränkt, prüfst du zusätzlich die Funktionswerte an den Rändern.</p>
    <div class="example">y = −2(x − 3)² + 1 hat den Scheitelpunkt S(3 | 1), ist nach unten geöffnet und gestreckt. Ausmultipliziert: y = −2(x² − 6x + 9) + 1 = −2x² + 12x − 17, der y-Achsenabschnitt ist also −17.</div>
    <div class="merke"><strong>Merke:</strong> y = a(x − x<sub>S</sub>)² + y<sub>S</sub> ⇒ S(x<sub>S</sub> | y<sub>S</sub>). Das Vorzeichen von a bestimmt die Öffnung, der Betrag von a die Form, und c ist immer der y-Achsenabschnitt.</div>
  `,
  formulas: [
    {
      name: "Scheitelpunktsform",
      html: "y = a(x − x<sub>S</sub>)² + y<sub>S</sub>",
      quantities: "S(x_S | y_S) Scheitelpunkt, Symmetrieachse x = x_S",
    },
    {
      name: "Allgemeine Form",
      html: "y = ax² + bx + c (a ≠ 0)",
      quantities: "a Öffnung und Form, (0 | c) Schnittpunkt mit der y-Achse",
    },
    {
      name: "Formfaktor a",
      html: "a &gt; 0 nach oben, a &lt; 0 nach unten; |a| &gt; 1 gestreckt, |a| &lt; 1 gestaucht",
      quantities: "vom Scheitel 1 nach rechts, a nach oben",
    },
    {
      name: "Quadratische Ergänzung",
      html: "x² + px = (x + p : 2)² − (p : 2)²",
      quantities: "binomische Formel rückwärts",
    },
  ],
  quiz: {
    question: "Was gibt x<sub>S</sub> in der Scheitelpunktsform y = a(x − x<sub>S</sub>)² + y<sub>S</sub> an?",
    options: [
      "Die x-Koordinate des Scheitelpunkts.",
      "Die Öffnung der Parabel.",
      "Den y-Achsenabschnitt.",
      "Den Abstand des Scheitelpunkts vom Ursprung.",
    ],
    correctIndex: 0,
    explanation:
      "Der Scheitelpunkt ist S(x_S | y_S). a beschreibt Öffnung und Form, c den y-Achsenabschnitt; y_S ist die Höhe des Scheitelpunkts.",
  },
  lab: {
    kind: "parabola-forms",
    title: "Labor: Parabeln formen",
    intro:
      "Ziehe den Scheitelpunkt S und den orangen Formpunkt: Von S aus geht es 1 nach rechts und a nach oben. Gestrichelt siehst du die Normalparabel y = x² zum Vergleich.",
    params: [
      { type: "range", key: "a", label: "Formfaktor a", unit: "", min: -3, max: 3, step: 0.1, value: 1, digits: 2 },
      { type: "range", key: "xs", label: "Scheitelpunkt: x-Koordinate", unit: "", min: -5, max: 5, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "ys", label: "Scheitelpunkt: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 0, digits: 1 },
    ],
    readouts: [
      {
        key: "scheitelform",
        label: "Scheitelpunktsform",
        emphasis: true,
        compute: (v) =>
          v.a === 0 ? "a = 0: keine Parabel" : `y = ${vertexForm(v.a, v.xs, v.ys)}`,
      },
      {
        key: "allgemein",
        label: "allgemeine Form",
        compute: (v) => `y = ${quadratic(v.a, -2 * v.a * v.xs, v.a * v.xs * v.xs + v.ys)}`,
      },
      {
        key: "scheitel",
        label: "Scheitelpunkt",
        compute: (v) => (v.a === 0 ? "keiner" : `S${point(v.xs, v.ys)}`),
      },
      {
        key: "form",
        label: "Öffnung und Form",
        compute: (v) => shapeOf(v.a),
      },
      {
        key: "achse",
        label: "Symmetrieachse",
        compute: (v) => (v.a === 0 ? "keine" : `x = ${fmt(v.xs, 1)}`),
      },
    ],
    goals: [
      {
        id: "unten",
        text: "Erzeuge eine nach unten geöffnete, gestreckte Parabel.",
        check: (v) => v.a < -1,
      },
      {
        id: "scheitel",
        text: "Verschiebe den Scheitelpunkt nach S(2 | −1).",
        check: (v) => v.xs === 2 && v.ys === -1,
      },
      {
        id: "y-achse",
        text:
          "Die Parabel mit dem Scheitelpunkt S(1 | 3) soll die y-Achse im Punkt (0 | 5) schneiden.",
        check: (v) =>
          v.xs === 1 && v.ys === 3 && Math.abs(v.a * v.xs * v.xs + v.ys - 5) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "scheitel",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([0.5, 2, -0.5, -2]);
          const xs = rng.int(-4, 4);
          const ys = rng.int(-4, 4);
          const c = a * xs * xs + ys;
          const index = a > 0 ? (Math.abs(a) > 1 ? 0 : 1) : Math.abs(a) > 1 ? 2 : 3;
          return {
            prompt: `Die Parabel p hat die Gleichung y = ${vertexForm(a, xs, ys)}. Gib die Koordinaten ihres Scheitelpunkts an und beschreibe ihre Öffnung und Form.`,
            given: [`p: y = ${vertexForm(a, xs, ys)}`],
            formulaHint:
              "y = a(x − x_S)² + y_S: der Scheitelpunkt ist S(x_S | y_S). a &gt; 0 nach oben, a &lt; 0 nach unten; |a| &gt; 1 gestreckt, |a| &lt; 1 gestaucht.",
            fields: [
              numberField("x<sub>S</sub> =", xs, "", 2, {
                slips: [{ value: -xs, hint: "In der Klammer steht (x − x_S): Bei (x + 2)² ist x_S = −2." }],
              }),
              numberField("y<sub>S</sub> =", ys, "", 2),
              choiceField("Öffnung und Form", FORMEN, index),
            ],
            steps: [
              `Aus der Klammer: x<sub>S</sub> = ${fmt(xs)}, aus dem Summanden: y<sub>S</sub> = ${fmt(ys)}.`,
              `a = ${fmt(a)}: ${a > 0 ? "nach oben geöffnet" : "nach unten geöffnet"}, ${Math.abs(a) > 1 ? "|a| &gt; 1, also gestreckt" : "|a| &lt; 1, also gestaucht"}.`,
              `<strong>S(${fmt(xs)} | ${fmt(ys)}), ${FORMEN[index]}</strong>`,
            ],
            meta: { a, xs, ys, c },
          };
        }
        const a = rng.pick([1, -1, 2, -2]);
        const xs = rng.pick([-2, -1, 0, 1, 2]);
        const ys = rng.int(-3, 3);
        const b = -2 * a * xs;
        const c = a * xs * xs + ys;
        const p = b / a;
        const q = p / 2;
        const shift = xs > 0 ? `− ${fmt(xs)}` : xs < 0 ? `+ ${fmt(-xs)}` : "";
        return {
          prompt: `Bringe die Gleichung y = ${quadratic(a, b, c)} mit quadratischer Ergänzung in die Scheitelpunktsform und gib den Scheitelpunkt an.`,
          given: [`y = ${quadratic(a, b, c)}`],
          formulaHint:
            "a ausklammern, das Quadrat der halben Zahl vor x ergänzen, binomische Formel anwenden, Klammer auflösen.",
          fields: [
            numberField("x<sub>S</sub> =", xs, "", 2),
            numberField("y<sub>S</sub> =", ys, "", 2),
          ],
          steps: [
            `a ausklammern: y = ${fmt(a)}[x²${term(p, "x", false)}]${term(c, "", false)}`,
            `Ergänzen: (${fmt(p)} : 2)² = ${fmt(q * q)}, also y = ${fmt(a)}[x²${term(p, "x", false)} + ${fmt(q * q)} − ${fmt(q * q)}]${term(c, "", false)}`,
            `Binomische Formel: y = ${fmt(a)}[(x ${shift})² − ${fmt(q * q)}]${term(c, "", false)}`,
            `Klammer auflösen: y = ${vertexForm(a, xs, ys)}`,
            `<strong>Scheitelpunkt S(${fmt(xs)} | ${fmt(ys)})</strong>`,
          ],
          meta: { a, b, c, xs, ys },
        };
      },
    },
    {
      id: "formen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([1, -1, 2, -2, 0.5]);
          const xs = rng.int(-4, 4);
          const ys = rng.int(-4, 4);
          const b = -2 * a * xs;
          const c = a * xs * xs + ys;
          return {
            prompt: `Schreibe die Parabelgleichung y = ${vertexForm(a, xs, ys)} in der allgemeinen Form y = ax² + bx + c und gib die drei Zahlen a, b und c an.`,
            given: [`y = ${vertexForm(a, xs, ys)}`],
            formulaHint:
              "Mit der binomischen Formel (x − x_S)² = x² − 2·x_S·x + x_S² ausmultiplizieren und zusammenfassen.",
            fields: [
              numberField("a =", a, "", 2),
              numberField("b =", b, "", 2),
              numberField("c =", c, "", 2),
            ],
            steps: [
              `(x ${xs > 0 ? "− " + fmt(xs) : xs < 0 ? "+ " + fmt(-xs) : ""})² = ${sum([[1, "x²"], [-2 * xs, "x"], [xs * xs, ""]])}`,
              `Ausmultiplizieren: y = ${quadratic(a, b, c)}`,
              `<strong>a = ${fmt(a)}, b = ${fmt(b)}, c = ${fmt(c)}</strong>`,
            ],
            meta: { a, b, c, xs, ys },
          };
        }
        const a = rng.pick([-0.25, -0.2, -0.5]);
        const k = rng.pick([2, 3, 4]);
        const xs = rng.pick([10, 12, 15, 18, 20]);
        const ys = round(-a * k * k, 2);
        const hoehe = round(a + ys, 2);
        return {
          prompt: `Ein Brückenbogen hat die Scheitelpunktsform y = ${vertexForm(a, xs, ys)}. Gib die beiden Nullstellen an, die Höhe an der Stelle x = ${fmt(xs + 1, 0)} und die Form des Bogens.`,
          given: [`y = ${vertexForm(a, xs, ys)}`, "x in m, y in m"],
          formulaHint:
            "Nullstellen: y = 0 setzen. Form: |a| &gt; 1 gestreckt, |a| &lt; 1 gestaucht.",
          fields: [
            numberField("linke Nullstelle:", xs - k, "", 0),
            numberField("rechte Nullstelle:", xs + k, "", 0),
            numberField(`Höhe bei x = ${fmt(xs + 1, 0)}:`, hoehe, "m", 2),
            choiceField("Form des Bogens", ["gestreckt", "gestaucht", "so weit wie die Normalparabel"], 1),
          ],
          anyOrder: [0, 1],
          steps: [
            `Nullstellen: ${fmt(a)}(x ${xs > 0 ? "− " + fmt(xs) : "+ " + fmt(-xs)})² = ${fmt(-ys)} ⇒ x = ${fmt(xs)} ± ${fmt(k)}.`,
            `Höhe bei x = ${fmt(xs + 1, 0)}: y = ${fmt(a)} · 1 + ${fmt(ys)} = ${fmt(hoehe)} m.`,
            `|a| = ${fmt(Math.abs(a), 2)} &lt; 1, der Bogen ist gestaucht.`,
            `<strong>Nullstellen ${fmt(xs - k)} m und ${fmt(xs + k)} m, Höhe ${fmt(hoehe)} m, gestaucht</strong>`,
          ],
          meta: { a, xs, ys, k },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du wechselst zwischen Scheitelpunktsform und allgemeiner Form und liest Öffnung, Form und Scheitelpunkt sicher ab.",
};

// ─── f4: Nullstellen ────────────────────────────────────────────────────────

const f4: Lesson = {
  id: "f4-nullstellen",
  stageId: STAGE_ID,
  stepNumber: 4,
  title: "Nullstellen linearer und quadratischer Funktionen",
  subtitle: "Ausklammern, Lösungsformel, Diskriminante",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Nullstellen linearer und quadratischer Funktionen, Lösungsverfahren, Diskriminante, beschränkte Definitionsmenge`,
  whyItMatters:
    "Eine Nullstelle ist der Ort, an dem etwas gleich null ist: der Schnittpunkt mit der x-Achse, der Zeitpunkt, an dem eine Maschine steht, der Punkt, an dem ein Gewinn genau die Kosten ausgleicht.",
  explanationHtml: `
    <p>Eine <strong>Nullstelle</strong> ist eine Zahl x₀ ∈ 𝔻, für die f(x₀) = 0 gilt. Der Graph trifft dort die x-Achse.</p>
    <p><strong>Lineare Funktionen:</strong> Aus 0 = mx + t folgt x₀ = −t : m. Für m = 0 gibt es keine Nullstelle, außer die ganze Gerade ist die x-Achse.</p>
    <p><strong>Quadratische Funktionen:</strong> Es gibt zwei Verfahren.</p>
    <ul>
      <li><strong>Ausklammern:</strong> Wenn die Gleichung ohne Brüche dasteht und die Zahlen passen, zerlegst du sie in Faktoren. x² − 5x + 6 = (x − 2)(x − 3) liefert die Nullstellen x₁ = 2 und x₂ = 3. Prüfe immer durch Einsetzen.</li>
      <li><strong>Lösungsformel:</strong> Für y = ax² + bx + c mit a ≠ 0 gilt x₁ = (−b − √(b² − 4ac)) : (2a) und x₂ = (−b + √(b² − 4ac)) : (2a).</li>
    </ul>
    <p>Die <strong>Diskriminante D = b² − 4ac</strong> entscheidet, wie viele Lösungen es gibt: D &gt; 0 bedeutet zwei Nullstellen, D = 0 genau eine (eine doppelte Nullstelle, der Graph berührt die x-Achse), D &lt; 0 keine.</p>
    <p><strong>Definitionsmenge beachten:</strong> Ist 𝔻 eingeschränkt, etwa auf 0 ≤ x ≤ 10, dann zählt eine Nullstelle außerhalb dieses Intervalls nicht. Bei y = x² − 9 auf 𝔻 = [0; 10] ist nur x₀ = 3 eine Nullstelle der eingeschränkten Funktion, x = −3 liegt außerhalb von 𝔻.</p>
    <div class="example">Für y = x² − 5x + 6 gilt D = 25 − 24 = 1 &gt; 0, also gibt es zwei Nullstellen: x₁ = (5 − 1) : 2 = 2 und x₂ = (5 + 1) : 2 = 3. Das Ausklammern liefert dasselbe Ergebnis: (x − 2)(x − 3) = 0.</div>
    <div class="merke"><strong>Merke:</strong> D &gt; 0 zwei Nullstellen, D = 0 eine, D &lt; 0 keine. Bei eingeschränkter Definitionsmenge zählt nur, was in 𝔻 liegt.</div>
  `,
  formulas: [
    {
      name: "Ausklammern",
      html: "x² − 5x + 6 = (x − 2)(x − 3)",
      quantities: "Produktform, wenn die Zahlen passen",
    },
    {
      name: "Lösungsformel",
      html: "x₁ = (−b − √(b² − 4ac)) : (2a), x₂ = (−b + √(b² − 4ac)) : (2a)",
      quantities: "für a ≠ 0",
    },
    {
      name: "Diskriminante",
      html: "D = b² − 4ac",
      quantities: "D > 0: zwei Nullstellen, D = 0: eine, D < 0: keine",
    },
    {
      name: "Nullstelle einer linearen Funktion",
      html: "0 = mx + t ⇒ x₀ = −t : m",
      quantities: "nur für m ≠ 0",
    },
  ],
  quiz: {
    question: "Wovon hängt die Anzahl der Nullstellen einer quadratischen Funktion ab?",
    options: [
      "vom Vorzeichen der Diskriminante D = b² − 4ac",
      "vom Vorzeichen der Konstante c",
      "vom Betrag des linearen Koeffizienten b",
      "vom Vorzeichen von a allein",
    ],
    correctIndex: 0,
    explanation:
      "Die Lösungsformel enthält die Wurzel aus D. Ist D negativ, gibt es keine reelle Lösung, ist D = 0, genau eine.",
  },
  lab: {
    kind: "roots",
    title: "Labor: Nullstellen und Diskriminante",
    intro:
      "Die Parabel und ihre Nullstellen. Verschiebe den Punkt auf der y-Achse: Mit c ändert sich die Lage der Nullstellen, und die Diskriminante verrät, wie viele es gibt.",
    params: [
      { type: "range", key: "a", label: "a in y = ax² + bx + c", unit: "", min: -3, max: 3, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "b", label: "b in y = ax² + bx + c", unit: "", min: -8, max: 8, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "c", label: "c in y = ax² + bx + c", unit: "", min: -8, max: 8, step: 0.5, value: -3, digits: 1 },
    ],
    readouts: [
      {
        key: "d",
        label: "Diskriminante D",
        emphasis: true,
        compute: (v) => fmt(v.b * v.b - 4 * v.a * v.c, 2),
      },
      {
        key: "anzahl",
        label: "Anzahl der Nullstellen",
        compute: (v) => {
          if (v.a === 0) return v.b === 0 ? "unendlich viele" : "eine";
          const D = v.b * v.b - 4 * v.a * v.c;
          return D > 0 ? "zwei" : D === 0 ? "eine" : "keine";
        },
      },
      {
        key: "nullstellen",
        label: "Nullstellen",
        compute: (v) => {
          const roots = rootsOf(v.a, v.b, v.c);
          if (roots.length === 0) return "keine";
          return roots.map((x, index) => `x${index === 0 ? "₁" : "₂"} = ${fmt(x, 2)}`).join(", ");
        },
      },
      {
        key: "achse",
        label: "y-Achsenabschnitt",
        compute: (v) => `(0 | ${fmt(v.c, 2)})`,
      },
    ],
    goals: [
      {
        id: "eine",
        text: "Stelle die Parabel so ein, dass sie genau eine Nullstelle hat.",
        check: (v) => {
          const roots = rootsOf(v.a, v.b, v.c);
          return v.a !== 0 && roots.length === 1;
        },
      },
      {
        id: "abstand",
        text: "Die beiden Nullstellen sollen genau 3 Einheiten auseinanderliegen.",
        check: (v) => {
          const roots = rootsOf(v.a, v.b, v.c);
          if (roots.length !== 2) return false;
          return Math.abs(roots[1] - roots[0] - 3) < 1e-9;
        },
      },
      {
        id: "keine",
        text: "Stelle die Parabel so ein, dass sie keine Nullstelle hat.",
        check: (v) => {
          const roots = rootsOf(v.a, v.b, v.c);
          return v.a !== 0 && roots.length === 0;
        },
      },
    ],
  },
  exercises: [
    {
      id: "wurzeln",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const r1 = rng.int(-6, 2);
          const r2 = r1 + rng.int(1, 5);
          const b = -(r1 + r2);
          const c = r1 * r2;
          return {
            prompt: `Bestimme die beiden Nullstellen der Funktion f mit der Gleichung y = ${quadratic(1, b, c)}.`,
            given: [`f(x) = ${quadratic(1, b, c)}`],
            formulaHint:
              "Klammere aus: x² + bx + c = (x − x₁)(x − x₂). Ausmultiplizieren und vergleichen, oder die Nullstellen einsetzen und prüfen.",
            fields: [
              numberField("x₁ =", r1, "", 0),
              numberField("x₂ =", r2, "", 0),
            ],
            anyOrder: [0, 1],
            steps: [
              `Ausmultipliziert: ${factorForm(1, r1, r2)} = ${quadratic(1, b, c)}.`,
              `Ein Produkt ist genau dann null, wenn ein Faktor null ist: x = ${fmt(r1)} oder x = ${fmt(r2)}.`,
              `<strong>x₁ = ${fmt(r1)} und x₂ = ${fmt(r2)}</strong>`,
            ],
            meta: { r1, r2, b, c },
          };
        }
        // D wird gezielt gewählt: positiv und keine Quadratzahl, also nicht ausklammerbar.
        const a = rng.pick([1, -1]);
        const b = rng.pick([-8, -6, -4, -2, 0, 2, 4, 6, 8]);
        const D = rng.pick([8, 12, 20, 28]);
        const c = (b * b - D) / (4 * a);
        const roots = rootsOf(a, b, c);
        const x1 = round(roots[0], 2);
        const x2 = round(roots[1], 2);
        return {
          prompt: `Die Funktion f mit der Gleichung y = ${quadratic(a, b, c)} lässt sich nicht ausklammern. Bestimme die Diskriminante, die Anzahl der Nullstellen und die kleinere Nullstelle.`,
          given: [`f(x) = ${quadratic(a, b, c)}`],
          formulaHint:
            "D = b² − 4ac; D &gt; 0: zwei Nullstellen, D = 0: eine, D &lt; 0: keine. Dann x = (−b ± √D) : (2a).",
          fields: [
            numberField("D =", D, "", 2),
            choiceField("Anzahl der Nullstellen", ["keine", "eine", "zwei"], 2),
            numberField("kleinere Nullstelle:", x1, "", 2),
          ],
          steps: [
            `D = ${paren(b)}² − 4 · ${fmt(a)} · ${fmt(c)} = ${fmt(b * b)} − ${paren(4 * a * c)} = ${fmt(D)}.`,
            `D ist größer als null, es gibt also zwei Nullstellen.`,
            `x = (${paren(-b)} ± √${fmt(D)}) : (2 · ${fmt(a)}) ≈ ${fmt(x1)} und ${fmt(x2)}.`,
            `<strong>D = ${fmt(D)}, zwei Nullstellen, kleinere Nullstelle x₁ = ${fmt(x1)}</strong>`,
          ],
          meta: { a, b, c, D },
        };
      },
    },
    {
      id: "diskriminante",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([1, -1, 2]);
          const b = rng.int(-8, 8);
          const c = rng.int(-8, 8);
          const D = b * b - 4 * a * c;
          const anzahl = D > 0 ? 2 : D === 0 ? 1 : 0;
          const wort = anzahl === 2 ? "zwei" : anzahl === 1 ? "eine" : "keine";
          return {
            prompt: `Bestimme die Diskriminante der Funktion y = ${quadratic(a, b, c)} und gib an, wie viele Nullstellen sie hat.`,
            given: [`y = ${quadratic(a, b, c)}`],
            formulaHint: "D = b² − 4ac. D &gt; 0: zwei Nullstellen, D = 0: eine, D &lt; 0: keine.",
            fields: [
              numberField("D =", D, "", 2),
              choiceField("Anzahl der Nullstellen", ["keine", "eine", "zwei"], anzahl),
            ],
            steps: [
              `D = ${fmt(b)}² − 4 · ${fmt(a)} · ${fmt(c)} = ${fmt(b * b)} − ${paren(4 * a * c)} = ${fmt(D)}.`,
              `D ist ${D > 0 ? "größer" : D === 0 ? "gleich" : "kleiner"} als null.`,
              `<strong>D = ${fmt(D)}, die Funktion hat ${wort} Nullstelle${anzahl === 2 ? "n" : ""}</strong>`,
            ],
            meta: { a, b, c, D },
          };
        }
        const n = rng.pick([3, 4, 5]);
        const k = n * n;
        return {
          prompt: `Die Parabel y = x² − ${fmt(2 * n, 0)}x + k berührt die x-Achse genau einmal. Bestimme k und die x-Koordinate des Scheitelpunkts.`,
          given: [`y = x² − ${fmt(2 * n, 0)}x + k`],
          formulaHint:
            "Genau eine Nullstelle heißt D = 0. Mit D = b² − 4ac und x_S = −b : (2a) bekommst du beide gesuchten Zahlen.",
          fields: [
            numberField("k =", k, "", 0),
            numberField("x<sub>S</sub> =", n, "", 0),
          ],
          steps: [
            `D = ${fmt(2 * n, 0)}² − 4 · 1 · k = ${fmt(4 * n * n)} − 4k = 0.`,
            `Daraus folgt 4k = ${fmt(4 * n * n, 0)}, also k = ${fmt(k, 0)}.`,
            `Der Scheitelpunkt liegt bei x_S = −b : (2a) = ${fmt(2 * n, 0)} : 2 = ${fmt(n, 0)}.`,
            `<strong>k = ${fmt(k, 0)} und x<sub>S</sub> = ${fmt(n, 0)}</strong>`,
          ],
          meta: { n, k },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du findest Nullstellen mit Ausklammern und Lösungsformel und entscheidest über die Anzahl allein an der Diskriminante.",
};

// ─── f5: Vorzeichenverhalten ────────────────────────────────────────────────

/** Die Ungleichungen des Lernbereichs in der Reihenfolge der Auswahlfelder. */
const UNGLEICHUNGEN = ["f(x) > 0", "f(x) ≥ 0", "f(x) < 0", "f(x) ≤ 0"];

const f5: Lesson = {
  id: "f5-vorzeichen",
  stageId: STAGE_ID,
  stepNumber: 5,
  title: "Vorzeichenverhalten und Ungleichungen",
  subtitle: "Vorzeichentabelle, Lösungsmenge, Vorzeichenwechsel",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Vorzeichenverhalten der Funktionswerte in der Umgebung der Nullstellen, Ungleichungen, beschränkte Definitionsmenge`,
  whyItMatters:
    "Oft ist nicht der Funktionswert gefragt, sondern die Menge aller Stellen, an denen eine Bedingung gilt: Wo ist der Gewinn positiv, wo ist die Maschine im sicheren Bereich, wo ist der Boden höher als zwei Meter.",
  explanationHtml: `
    <p>Das <strong>Vorzeichenverhalten</strong> sagt, wo der Graph oberhalb, auf oder unterhalb der x-Achse liegt. Es wird in einer <strong>Vorzeichentabelle</strong> festgehalten: Man teilt die x-Achse an den Nullstellen in Abschnitte und notiert in jedem Abschnitt das Vorzeichen des Funktionswerts.</p>
    <ul>
      <li><strong>Eine einfache Nullstelle:</strong> Der Graph schneidet die x-Achse, das Vorzeichen wechselt.</li>
      <li><strong>Eine doppelte Nullstelle:</strong> Der Graph berührt die x-Achse nur, das Vorzeichen wechselt nicht. Die Tangente ist dort die x-Achse.</li>
      <li>Die Richtung des Wechsels hängt am Vorzeichen von a: Bei a &gt; 0 ist der Graph außerhalb der Nullstellen positiv und dazwischen negativ, bei a &lt; 0 ist es umgekehrt.</li>
    </ul>
    <p>Mit der Vorzeichentabelle löst du <strong>Ungleichungen</strong>: Die Lösungsmenge L = {x ∈ 𝔻 | f(x) &gt; 0} besteht genau aus den Abschnitten, in denen das Vorzeichen passt. Bei f(x) ≥ 0 gehören die Nullstellen dazu, bei f(x) &gt; 0 nicht.</p>
    <p><strong>Achtung Definitionsmenge:</strong> Lösungen, die nicht in 𝔻 liegen, sind keine Lösungen. Für y = x² − 4 auf 𝔻 = [0; 3] ist f(x) &gt; 0 nur für 2 &lt; x ≤ 3, denn x = −2 liegt außerhalb.</p>
    <div class="example">Für f(x) = x² − 5x + 6 liegen die Nullstellen bei 2 und 3. Weil a = 1 &gt; 0, gilt: f(x) &gt; 0 für x &lt; 2 und für x &gt; 3, f(x) &lt; 0 für 2 &lt; x &lt; 3. Also L = (−∞; 2) ∪ (3; +∞).</div>
    <div class="merke"><strong>Merke:</strong> Vorzeichentabelle zuerst, dann die Ungleichung. Bei einer doppelten Nullstelle gibt es keinen Vorzeichenwechsel, bei einer einfachen genau einen.</div>
  `,
  formulas: [
    {
      name: "Vorzeichenregel",
      html: "a &gt; 0: außerhalb der Nullstellen positiv, zwischen ihnen negativ",
      quantities: "bei a < 0 ist es umgekehrt",
    },
    {
      name: "Vorzeichenwechsel",
      html: "einfache Nullstelle: Wechsel; doppelte Nullstelle: kein Wechsel",
      quantities: "bei doppelter Nullstelle berührt der Graph die x-Achse",
    },
    {
      name: "Lösungsmenge",
      html: "L = {x ∈ 𝔻 | f(x) &gt; 0}",
      quantities: "nur Werte aus 𝔻 gehören zur Lösungsmenge",
    },
  ],
  quiz: {
    question: "Wie oft wechselt der Graph bei einer doppelten Nullstelle das Vorzeichen?",
    options: [
      "Gar nicht: der Graph berührt die x-Achse nur.",
      "Einmal.",
      "Zweimal.",
      "Das hängt allein von der Definitionsmenge ab.",
    ],
    correctIndex: 0,
    explanation:
      "Bei einer doppelten Nullstelle berührt der Graph die x-Achse, ohne sie zu schneiden. Er bleibt auf derselben Seite, das Vorzeichen wechselt also nicht.",
  },
  lab: {
    kind: "sign-chart",
    title: "Labor: Vorzeichentabelle",
    intro:
      "Die Parabel mit ihren Nullstellen und die Vorzeichentabelle darunter. Wähle die Ungleichung: Die Lösungsmenge ändert sich sofort mit.",
    params: [
      { type: "range", key: "a", label: "Formfaktor a", unit: "", min: -2, max: 2, step: 0.25, value: 1, digits: 2 },
      { type: "range", key: "xs", label: "Scheitelpunkt: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "ys", label: "Scheitelpunkt: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: -1, digits: 1 },
      {
        type: "choice",
        key: "ungleichung",
        label: "Ungleichung",
        options: UNGLEICHUNGEN.map((label, index) => ({ value: index, label })),
        value: 0,
      },
    ],
    readouts: [
      {
        key: "nullstellen",
        label: "Nullstellen",
        emphasis: true,
        compute: (v) => {
          const roots = rootsOf(v.a, -2 * v.a * v.xs, v.a * v.xs * v.xs + v.ys);
          if (roots.length === 0) return "keine";
          return roots.map((x, index) => `x${index === 0 ? "₁" : "₂"} = ${fmt(x, 2)}`).join(", ");
        },
      },
      {
        key: "verlauf",
        label: "Vorzeichen von links nach rechts",
        compute: (v) => {
          const roots = rootsOf(v.a, -2 * v.a * v.xs, v.a * v.xs * v.xs + v.ys);
          const zeichen = (wert: number) => (wert > 0 ? "+" : wert < 0 ? "−" : "0");
          const a = Math.sign(v.a) || 1;
          if (roots.length === 2) return `${zeichen(-a)} | ${zeichen(a)} | ${zeichen(-a)}`;
          if (roots.length === 1) return `${zeichen(-a)} | ${zeichen(a)}`;
          return zeichen(a);
        },
      },
      {
        key: "loesung",
        label: "Lösungsmenge",
        compute: (v) => loesungsmenge(v.a, v.xs, v.ys, v.ungleichung),
      },
      {
        key: "wertemenge",
        label: "Wertemenge",
        compute: (v) =>
          v.a === 0
            ? "alle reellen Zahlen"
            : `𝕎 = {y | y ${v.a > 0 ? "≥" : "≤"} ${fmt(v.ys, 1)}}`,
      },
    ],
    goals: [
      {
        id: "nullstellen",
        text: "Die Parabel soll die Nullstellen −1 und 3 haben.",
        check: (v) => {
          const roots = rootsOf(v.a, -2 * v.a * v.xs, v.a * v.xs * v.xs + v.ys);
          if (roots.length !== 2) return false;
          return Math.abs(roots[0] + 1) < 1e-9 && Math.abs(roots[1] - 3) < 1e-9;
        },
      },
      {
        id: "doppelte",
        text:
          "Zeige eine doppelte Nullstelle: Der Scheitelpunkt liegt genau auf der x-Achse, das Vorzeichen wechselt nicht.",
        check: (v) => v.a !== 0 && Math.abs(v.ys) < 1e-9,
      },
      {
        id: "unten",
        text:
          "Die Parabel ist nach unten geöffnet und schneidet die x-Achse zweimal: f(x) > 0 gilt dann nur zwischen den Nullstellen.",
        check: (v) => v.a < 0 && v.ys > 0,
      },
    ],
  },
  exercises: [
    {
      id: "ungleichung",
      make: (rng, level): ExerciseTask => {
        const r1 = rng.int(-5, 1);
        const r2 = r1 + rng.int(2, 5);
        if (level === 1) {
          const richtig = `x < ${fmt(r1, 0)} oder x > ${fmt(r2, 0)}`;
          const falsch = [
            `${fmt(r1, 0)} ≤ x ≤ ${fmt(r2, 0)}`,
            `x ≤ ${fmt(r1, 0)} oder x ≥ ${fmt(r2, 0)}`,
            `${fmt(r1, 0)} < x < ${fmt(r2, 0)}`,
          ];
          const alle = rng.shuffle([richtig, ...falsch]);
          const index = alle.indexOf(richtig);
          return {
            prompt: `Löse die Ungleichung f(x) &gt; 0 für die Funktion f mit der Gleichung y = ${factorForm(1, r1, r2)}. Nenne außerdem die beiden Nullstellen.`,
            given: [`f(x) = ${factorForm(1, r1, r2)}`],
            formulaHint:
              "Vorzeichentabelle: Zwischen den Nullstellen ist das Produkt negativ, außerhalb positiv. Die Nullstellen selbst gehören nicht zu f(x) &gt; 0.",
            fields: [
              choiceField("Lösungsmenge", alle, index),
              numberField("x₁ =", r1, "", 0),
              numberField("x₂ =", r2, "", 0),
            ],
            anyOrder: [1, 2],
            steps: [
              `Nullstellen: x = ${fmt(r1, 0)} und x = ${fmt(r2, 0)}.`,
              "Zwischen den Nullstellen haben die beiden Faktoren verschiedene Vorzeichen, das Produkt ist negativ; außerhalb ist es positiv.",
              `<strong>L = {x | x &lt; ${fmt(r1, 0)} oder x &gt; ${fmt(r2, 0)}}; x₁ = ${fmt(r1, 0)}, x₂ = ${fmt(r2, 0)}</strong>`,
            ],
            meta: { r1, r2 },
          };
        }
        const a = rng.pick([-1, 1, 2, -2]);
        const b = -a * (r1 + r2);
        const c = a * r1 * r2;
        const richtig = a > 0 ? `${fmt(r1, 0)} < x < ${fmt(r2, 0)}` : `x < ${fmt(r1, 0)} oder x > ${fmt(r2, 0)}`;
        // Die falschen Antworten nennen das andere Vorzeichen, sonst stünde die
        // richtige Antwort zweimal unter den Auswahlfeldern.
        const falsch =
          a > 0
            ? [
                `x < ${fmt(r1, 0)} oder x > ${fmt(r2, 0)}`,
                `${fmt(r1, 0)} ≤ x ≤ ${fmt(r2, 0)}`,
                `x ≤ ${fmt(r1, 0)} oder x ≥ ${fmt(r2, 0)}`,
              ]
            : [
                `${fmt(r1, 0)} < x < ${fmt(r2, 0)}`,
                `${fmt(r1, 0)} ≤ x ≤ ${fmt(r2, 0)}`,
                `x ≤ ${fmt(r1, 0)} oder x ≥ ${fmt(r2, 0)}`,
              ];
        const alle = rng.shuffle([richtig, ...falsch]);
        const index = alle.indexOf(richtig);
        return {
          prompt: `Bestimme die Lösungsmenge der Ungleichung f(x) &lt; 0 für die Funktion f mit der Gleichung y = ${quadratic(a, b, c)}. Gib auch die beiden Nullstellen an.`,
          given: [`f(x) = ${quadratic(a, b, c)}`],
          formulaHint:
            "Nullstellen ausklammern, dann Vorzeichentabelle: zwischen den Nullstellen ist der Graph negativ, wenn a &gt; 0, sonst positiv.",
          fields: [
            choiceField("Lösungsmenge", alle, index),
            numberField("x₁ =", r1, "", 0),
            numberField("x₂ =", r2, "", 0),
          ],
          anyOrder: [1, 2],
          steps: [
            `Ausgeklammert: f(x) = ${factorForm(a, r1, r2)}.`,
            `a = ${fmt(a)} ist ${a > 0 ? "positiv" : "negativ"}, also ist der Graph ${a > 0 ? "zwischen" : "außerhalb"} der Nullstellen negativ.`,
            `<strong>L = {x | ${alsEntities(richtig)}}; x₁ = ${fmt(r1, 0)}, x₂ = ${fmt(r2, 0)}</strong>`,
          ],
          meta: { a, b, c, r1, r2 },
        };
      },
    },
    {
      id: "vorzeichen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([1, -1, 2, -2]);
          const r1 = rng.int(-5, 0);
          const r2 = r1 + rng.int(2, 5);
          const xs = (r1 + r2) / 2;
          const ys = -a * ((r2 - r1) / 2) ** 2;
          const b = -2 * a * xs;
          const c = a * xs * xs + ys;
          const zwischen = `${fmt(r1, 0)} < x < ${fmt(r2, 0)}`;
          const falsch = [
            `x < ${fmt(r1, 0)} oder x > ${fmt(r2, 0)}`,
            `${fmt(r1, 0)} ≤ x ≤ ${fmt(r2, 0)}`,
            `x ≤ ${fmt(r1, 0)} oder x ≥ ${fmt(r2, 0)}`,
          ];
          const alle = rng.shuffle([zwischen, ...falsch]);
          const index = alle.indexOf(zwischen);
          return {
            prompt: `Die Parabel y = ${quadratic(a, b, c)} schneidet die x-Achse in zwei Punkten. Nenne die beiden Nullstellen und gib an, für welche x der Funktionswert negativ ist.`,
            given: [`y = ${quadratic(a, b, c)}`],
            formulaHint:
              "Nullstellen ausklammern. Zwischen den Nullstellen ist das Vorzeichen negativ, wenn a &gt; 0, außerhalb.",
            fields: [
              numberField("x₁ =", r1, "", 0),
              numberField("x₂ =", r2, "", 0),
              choiceField("f(x) &lt; 0 gilt für", alle, index),
            ],
            anyOrder: [0, 1],
            steps: [
              `Ausgeklammert: f(x) = ${factorForm(a, r1, r2)}.`,
              `a = ${fmt(a)}: ${a > 0 ? "zwischen den Nullstellen ist f negativ" : "außerhalb der Nullstellen ist f negativ"}.`,
              `<strong>x₁ = ${fmt(r1, 0)}, x₂ = ${fmt(r2, 0)}; f(x) &lt; 0 gilt für ${alsEntities(zwischen)}</strong>`,
            ],
            meta: { a, b, c, r1, r2 },
          };
        }
        const a = rng.pick([-1, -2]);
        const xs = rng.int(-3, 3);
        const k = rng.pick([2, 3, 4]);
        const ys = -a * k * k;
        const r1 = xs - k;
        const r2 = xs + k;
        const b = -2 * a * xs;
        const c = a * xs * xs + ys;
        const zwischen = `${fmt(r1, 0)} < x < ${fmt(r2, 0)}`;
        const falsch = [
          `x < ${fmt(r1, 0)} oder x > ${fmt(r2, 0)}`,
          `${fmt(r1, 0)} ≤ x ≤ ${fmt(r2, 0)}`,
          `x ≤ ${fmt(r1, 0)} oder x ≥ ${fmt(r2, 0)}`,
        ];
        const alle = rng.shuffle([zwischen, ...falsch]);
        const index = alle.indexOf(zwischen);
        return {
          prompt: `Die Parabel y = ${quadratic(a, b, c)} ist nach unten geöffnet. Wie oft wechselt ihr Graph das Vorzeichen, wie hoch liegt der Scheitelpunkt und für welche x ist der Funktionswert positiv?`,
          given: [`y = ${quadratic(a, b, c)}`],
          formulaHint:
            "Zwei einfache Nullstellen bedeuten zwei Vorzeichenwechsel. Der Scheitelpunkt liegt bei x_S = −b : (2a), die Höhe ist der größte Funktionswert.",
          fields: [
            choiceField("Vorzeichenwechsel", ["gar nicht", "einmal", "zweimal"], 2),
            numberField("Höhe des Scheitelpunkts:", ys, "", 2),
            choiceField("f(x) &gt; 0 gilt für", alle, index),
          ],
          steps: [
            `Ausgeklammert: f(x) = ${factorForm(a, r1, r2)}.`,
            `Zwei einfache Nullstellen: der Graph wechselt zweimal das Vorzeichen. Der Scheitelpunkt ist der höchste Punkt, seine Höhe ist ${fmt(ys)}.`,
            `<strong>Zweimal Wechsel, Scheitelhöhe ${fmt(ys)}, f(x) &gt; 0 gilt für ${alsEntities(zwischen)}</strong>`,
          ],
          meta: { a, b, c, r1, r2, ys },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du liest das Vorzeichenverhalten am Graphen ab und löst damit Ungleichungen, ohne eine Wertetabelle zu rechnen.",
};

// ─── f6: Funktionsterm aufstellen ───────────────────────────────────────────

const f6: Lesson = {
  id: "f6-term",
  stageId: STAGE_ID,
  stepNumber: 6,
  title: "Funktionsterme aufstellen",
  subtitle: "Aus Punkten, Scheitel und Nullstellen den Term gewinnen",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Funktionsterm aus Informationen über die Funktion oder ihren Graphen aufstellen, Wechsel der Darstellungsformen`,
  whyItMatters:
    "Wer aus einer Messreihe, einer Skizze oder technischer Vorgaben eine Gleichung baut, kann rechnen, wo vorher nur Tabellen standen: Materialbedarf, Reichweite, zulässige Drehzahlen.",
  explanationHtml: `
    <p>Ein <strong>Funktionsterm</strong> beschreibt eine Funktion in einer Form. Je nachdem, was du über die Funktion weißt, wählst du die passende Form.</p>
    <ul>
      <li><strong>Punkt und Steigung:</strong> Aus P(x<sub>P</sub> | y<sub>P</sub>) und m folgt y = m · (x − x<sub>P</sub>) + y<sub>P</sub>. Für den y-Achsenabschnitt t = y<sub>P</sub> − m · x<sub>P</sub>.</li>
      <li><strong>Zwei Punkte:</strong> m = (y₂ − y₁) : (x₂ − x₁), danach t = y₁ − m · x₁. Zwei Punkte mit verschiedener x-Koordinate bestimmen eine Gerade eindeutig.</li>
      <li><strong>Scheitelpunkt und ein weiterer Punkt:</strong> In y = a(x − x<sub>S</sub>)² + y<sub>S</sub> ist a = (y<sub>P</sub> − y<sub>S</sub>) : (x<sub>P</sub> − x<sub>S</sub>)².</li>
      <li><strong>Nullstellen und ein weiterer Punkt:</strong> Die Nullstellen x₁ und x₂ liefern die Produktform y = a · (x − x₁)(x − x₂); mit dem Punkt P bestimmt sich a = y<sub>P</sub> : ((x<sub>P</sub> − x₁) · (x<sub>P</sub> − x₂)).</li>
    </ul>
    <p>Der so gefundene Term lässt sich anschließend in die andere Form umrechnen: ausmultiplizieren (Scheitelpunktsform → allgemeine Form) oder die quadratische Ergänzung (allgemeine Form → Scheitelpunktsform).</p>
    <p><strong>Achtung:</strong> Liegt der Punkt auf der Symmetrieachse (x<sub>P</sub> = x<sub>S</sub>) oder auf einer Nullstelle, sind die Angaben nicht eindeutig: Es gibt dann viele passende Parabeln, aber nicht eindeutig eine.</p>
    <div class="example">Scheitelpunkt S(1 | −2) und Punkt P(3 | 2): a = (2 − (−2)) : (3 − 1)² = 4 : 4 = 1, also y = (x − 1)² − 2 = x² − 2x − 1. Kontrolle: f(3) = 9 − 6 − 1 = 2 ✓.</div>
    <div class="merke"><strong>Merke:</strong> Erst die passende Form wählen, dann die eine fehlende Zahl bestimmen. Immer eine Probe machen: Der eingesetzte Punkt muss den Funktionswert liefern.</div>
  `,
  formulas: [
    {
      name: "Punkt und Steigung",
      html: "y = m · (x − x<sub>P</sub>) + y<sub>P</sub>",
      quantities: "Steigung m, Punkt P(x_P | y_P)",
    },
    {
      name: "Zwei Punkte",
      html: "m = (y₂ − y₁) : (x₂ − x₁), t = y₁ − m · x₁",
      quantities: "Gerade durch zwei gegebene Punkte",
    },
    {
      name: "Scheitel und Punkt",
      html: "a = (y<sub>P</sub> − y<sub>S</sub>) : (x<sub>P</sub> − x<sub>S</sub>)²",
      quantities: "für y = a(x − x_S)² + y_S",
    },
    {
      name: "Nullstellen und Punkt",
      html: "y = a · (x − x₁)(x − x₂), a = y<sub>P</sub> : ((x<sub>P</sub> − x₁) · (x<sub>P</sub> − x₂))",
      quantities: "für eine Parabel mit den Nullstellen x₁ und x₂",
    },
  ],
  quiz: {
    question:
      "Wie bestimmst du a, wenn du den Scheitelpunkt und einen weiteren Punkt einer Parabel kennst?",
    options: [
      "a = (y<sub>P</sub> − y<sub>S</sub>) : (x<sub>P</sub> − x<sub>S</sub>)²",
      "a = y<sub>S</sub> : x<sub>S</sub>",
      "a = (x<sub>P</sub> − x<sub>S</sub>) : (y<sub>P</sub> − y<sub>S</sub>)",
      "a = y<sub>P</sub> − y<sub>S</sub>",
    ],
    correctIndex: 0,
    explanation:
      "In der Scheitelpunktsform ist f(x_S) = y_S und f(x_P) = a · (x_P − x_S)² + y_S. Nach Auflösen von a bekommst du die gesuchte Zahl.",
  },
  lab: {
    kind: "term-fit",
    title: "Labor: Der passende Term",
    intro:
      "Stelle die Angaben ein, die zu deiner Aufgabe passen: Scheitel und Punkt, zwei Nullstellen und Punkt oder Punkt und Steigung. Das Labor rechnet daraus den Term und beide Formen.",
    params: [
      {
        type: "choice",
        key: "mode",
        label: "Angaben",
        options: ["Scheitel und Punkt", "zwei Nullstellen und Punkt", "Punkt und Steigung"].map(
          (label, index) => ({ value: index, label }),
        ),
        value: 0,
      },
      { type: "range", key: "xs", label: "x-Koordinate der ersten Angabe", unit: "", min: -5, max: 5, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "ys", label: "y-Koordinate der ersten Angabe", unit: "", min: -4, max: 4, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "x1", label: "Punkt P: x-Koordinate", unit: "", min: -6, max: 6, step: 1, value: 2, digits: 0 },
      { type: "range", key: "y1", label: "Punkt P: y-Koordinate", unit: "", min: -6, max: 6, step: 1, value: 3, digits: 0 },
      { type: "range", key: "m", label: "Steigung m", unit: "", min: -4, max: 4, step: 0.5, value: 2, digits: 1 },
    ],
    readouts: [
      {
        key: "term",
        label: "Funktionsterm",
        emphasis: true,
        compute: (v) => {
          const fit = fitTerm(v);
          return fit ? `y = ${quadratic(fit.a, fit.b, fit.c)}` : "Angaben reichen nicht";
        },
      },
      {
        key: "scheitelform",
        label: "Scheitelpunktsform",
        compute: (v) => {
          const fit = fitTerm(v);
          if (!fit) return "–";
          if (v.mode === 2) return `y = ${fmt(fit.b, 2)}x ${fit.c >= 0 ? "+" : "−"} ${fmt(Math.abs(fit.c), 2)}`;
          return `y = ${vertexForm(fit.a, fit.vertex.x, fit.vertex.y)}`;
        },
      },
      {
        key: "kennwerte",
        label: "Scheitelpunkt oder Nullstellen",
        compute: (v) => {
          const fit = fitTerm(v);
          if (!fit) return "–";
          if (v.mode === 2) return fit.roots.length ? `x₀ = ${fmt(fit.roots[0], 2)}` : "keine Nullstelle";
          return `S${point(fit.vertex.x, fit.vertex.y)}`;
        },
      },
      {
        key: "probe",
        label: "Probe mit Punkt P",
        compute: (v) => {
          const fit = fitTerm(v);
          if (!fit) return "–";
          const wert = fit.a * v.x1 * v.x1 + fit.b * v.x1 + fit.c;
          return `f(${fmt(v.x1, 0)}) = ${fmt(wert, 2)} ${Math.abs(wert - v.y1) < 1e-9 ? "stimmt" : "stimmt nicht"}`;
        },
      },
    ],
    goals: [
      {
        id: "scheitelpunkt",
        text: "Die Parabel hat den Scheitelpunkt S(1 | −2) und geht durch (3 | 2).",
        check: (v) => {
          if (v.mode !== 0) return false;
          const fit = fitTerm(v);
          return fit ? Math.abs(fit.a - 1) < 1e-9 : false;
        },
      },
      {
        id: "nullstellen",
        text: "Die Parabel hat die Nullstellen −1 und 3 und geht durch (1 | 4).",
        check: (v) => {
          if (v.mode !== 1) return false;
          const fit = fitTerm(v);
          return fit ? Math.abs(fit.a + 1) < 1e-9 : false;
        },
      },
      {
        id: "steigung",
        text: "Die Gerade geht durch (2 | 5) und hat die Steigung 1,5.",
        check: (v) => {
          if (v.mode !== 2) return false;
          const fit = fitTerm(v);
          return fit ? Math.abs(fit.b - 1.5) < 1e-9 && Math.abs(fit.c - 2) < 1e-9 : false;
        },
      },
    ],
  },
  exercises: [
    {
      id: "term",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const m = rng.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]);
          const xP = rng.int(-4, 3);
          const yP = rng.int(-5, 5);
          const t = yP - m * xP;
          return {
            prompt: `Die Gerade geht durch den Punkt P(${fmt(xP, 0)} | ${fmt(yP, 0)}) und hat die Steigung m = ${fmt(m, 2)}. Bestimme ihre Steigung m und ihren y-Achsenabschnitt t.`,
            given: [`P(${fmt(xP, 0)} | ${fmt(yP, 0)})`, `m = ${fmt(m, 2)}`],
            formulaHint:
              "y = m · (x − x_P) + y_P; für x = 0 bleibt t = y_P − m · x_P.",
            fields: [
              numberField("m =", m, "", 2),
              numberField("t =", t, "", 2),
            ],
            steps: [
              `t = y_P − m · x_P = ${fmt(yP)} − ${paren(m)} · ${paren(xP)} = ${fmt(t)}.`,
              `Die Gerade hat damit die Gleichung y = ${linear(m, t)}.`,
              `<strong>m = ${fmt(m)} und t = ${fmt(t)}</strong>`,
            ],
            meta: { m, xP, yP, t },
          };
        }
        const x1 = rng.int(-5, 1);
        const y1 = rng.int(-5, 5);
        const x2 = x1 + rng.int(2, 5);
        const m = rng.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]);
        const y2 = m * x2 + y1 - m * x1;
        const t = y1 - m * x1;
        return {
          prompt: `Die Gerade g geht durch P(${fmt(x1, 0)} | ${fmt(y1, 0)}) und Q(${fmt(x2, 0)} | ${fmt(y2, 0)}). Bestimme die Steigung m und den y-Achsenabschnitt t dieser Geraden.`,
          given: [`P(${fmt(x1, 0)} | ${fmt(y1, 0)})`, `Q(${fmt(x2, 0)} | ${fmt(y2, 0)})`],
          formulaHint:
            "m = (y₂ − y₁) : (x₂ − x₁); danach t = y₁ − m · x₁. Probe: der Punkt P muss die Gleichung erfüllen.",
          fields: [
            numberField("m =", m, "", 2),
            numberField("t =", t, "", 2),
          ],
          steps: [
            `m = (${paren(y2)} − ${paren(y1)}) : (${paren(x2)} − ${paren(x1)}) = ${fmt(y2 - y1)} : ${fmt(x2 - x1)} = ${fmt(m)}.`,
            `t = ${fmt(y1)} − ${paren(m)} · ${paren(x1)} = ${fmt(t)}.`,
            `Probe: ${paren(m)} · ${paren(x1)} + ${paren(t)} = ${fmt(m * x1 + t)} = y_P ✓.`,
            `<strong>m = ${fmt(m)} und t = ${fmt(t)}</strong>`,
          ],
          meta: { m, t, x1, y1, x2, y2 },
        };
      },
    },
    {
      id: "scheitel",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const xs = rng.int(-3, 3);
          const ys = rng.int(-3, 3);
          const xP = xs + rng.pick([1, 2, 3]) * rng.sign();
          const a = rng.pick([1, -1, 2, -2]);
          const yP = a * (xP - xs) ** 2 + ys;
          const c = a * xs * xs + ys;
          return {
            prompt: `Die Parabel hat den Scheitelpunkt S(${fmt(xs, 0)} | ${fmt(ys, 0)}) und geht durch P(${fmt(xP, 0)} | ${fmt(yP, 0)}). Bestimme den Formfaktor a und den y-Achsenabschnitt c.`,
            given: [`S(${fmt(xs, 0)} | ${fmt(ys, 0)})`, `P(${fmt(xP, 0)} | ${fmt(yP, 0)})`],
            formulaHint:
              "a = (y_P − y_S) : (x_P − x_S)²; danach c = a · x_S² + y_S.",
            fields: [
              numberField("a =", a, "", 2),
              numberField("c =", c, "", 2),
            ],
            steps: [
              `a = (${paren(yP)} − ${paren(ys)}) : (${paren(xP)} − ${paren(xs)})² = ${fmt(yP - ys)} : ${fmt((xP - xs) ** 2)} = ${fmt(a)}.`,
              `c = ${fmt(a)} · ${fmt(xs)}² + ${paren(ys)} = ${fmt(c)}.`,
              `<strong>a = ${fmt(a)} und c = ${fmt(c)}</strong>`,
            ],
            meta: { a, xs, ys, xP, yP, c },
          };
        }
        const r1 = rng.int(-5, 0);
        const r2 = r1 + rng.int(2, 5);
        const xP = r2 + rng.int(1, 2);
        const a = rng.pick([1, -1, 2, -2]);
        const yP = a * (xP - r1) * (xP - r2);
        const b = -a * (r1 + r2);
        const c = a * r1 * r2;
        return {
          prompt: `Die Parabel hat die Nullstellen ${fmt(r1, 0)} und ${fmt(r2, 0)} und geht durch P(${fmt(xP, 0)} | ${fmt(yP, 0)}). Bestimme die drei Zahlen a, b und c der allgemeinen Form.`,
          given: [`Nullstellen: ${fmt(r1, 0)} und ${fmt(r2, 0)}`, `P(${fmt(xP, 0)} | ${fmt(yP, 0)})`],
          formulaHint:
            "Aus den Nullstellen folgt die Produktform y = a · (x − x₁)(x − x₂); mit dem Punkt bestimmst du a und Multiplizierst aus.",
          fields: [
            numberField("a =", a, "", 2),
            numberField("b =", b, "", 2),
            numberField("c =", c, "", 2),
          ],
          steps: [
            `Produktform: y = a · ${factorForm(1, r1, r2)}.`,
            `a = ${fmt(yP)} : ((${paren(xP)} − ${paren(r1)}) · (${paren(xP)} − ${paren(r2)})) = ${fmt(a)}.`,
            `Ausmultiplizieren: y = ${quadratic(a, b, c)}.`,
            `<strong>a = ${fmt(a)}, b = ${fmt(b)}, c = ${fmt(c)}</strong>`,
          ],
          meta: { a, b, c, r1, r2, xP, yP },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du stellst aus Punkten, Scheitel und Nullstellen den passenden Term auf und rechnest ihn in die andere Form um.",
};

// ─── f7: Schnittpunkte und Parameter ────────────────────────────────────────

const f7: Lesson = {
  id: "f7-schnitt-parameter",
  stageId: STAGE_ID,
  stepNumber: 7,
  title: "Schnittpunkte und besondere Lagebeziehungen",
  subtitle: "Gerade und Parabel, Tangentenpunkt, Parameter",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Schnittpunkte von Graphen, besondere Lagebeziehungen, Bestimmung von Parametern aus vorgegebenen Eigenschaften`,
  whyItMatters:
    "Zwei Angebote, eine Maschine und eine Bremse: Der Moment, in dem sich zwei Kurven treffen, entscheidet im Sachkontext, welche Variante günstiger, sicherer oder schneller ist.",
  explanationHtml: `
    <p>Zwei Graphen <strong>schneiden sich</strong>, wenn sie einen gemeinsamen Punkt haben. Für eine Gerade y = mx + t und eine Parabel y = ax² + bx + c setzt du die Gleichungen gleich:</p>
    <p>mx + t = ax² + bx + c ⇒ ax² + (b − m)x + (c − t) = 0. Diese quadratische Gleichung liefert die x-Werte der Schnittpunkte; den y-Wert bekommst du durch Einsetzen in eine der beiden Gleichungen.</p>
    <ul>
      <li><strong>Zwei gemeinsame Punkte:</strong> Die Graphen schneiden sich. Die Diskriminante der Schnittgleichung ist größer als null.</li>
      <li><strong>Ein gemeinsamer Punkt:</strong> Die Graphen berühren sich, die Gerade ist eine Tangente an die Parabel. Die Diskriminante ist null.</li>
      <li><strong>Kein gemeinsamer Punkt:</strong> Die Diskriminante ist negativ. Zwei Geraden ohne gemeinsamen Punkt sind parallel.</li>
    </ul>
    <p><strong>Parallel</strong> heißen zwei Geraden, wenn ihre Steigungen gleich sind. <strong>Identisch</strong> sind sie, wenn auch die y-Achsenabschnitte gleich sind.</p>
    <p><strong>Parameteraufgaben:</strong> Hängt eine Gerade an einem Parameter t, so suchst du den Wert, bei dem eine bestimmte Lagebeziehung entsteht. Für "genau ein gemeinsamer Punkt" setzt du die Diskriminante der Schnittgleichung gleich null.</p>
    <div class="example">Gerade y = 2x − 1 und Parabel y = x²: x² − 2x + 1 = 0, also D = 4 − 4 = 0. Die Gerade berührt die Parabel im Punkt (1 | 1).</div>
    <div class="merke"><strong>Merke:</strong> Für gemeinsame Punkte die Gleichungen gleichsetzen. Ein gemeinsamer Punkt heißt D = 0, zwei heißen D &gt; 0, keine heißen D &lt; 0.</div>
  `,
  formulas: [
    {
      name: "Schnittgleichung",
      html: "mx + t = ax² + bx + c ⇒ ax² + (b − m)x + (c − t) = 0",
      quantities: "die Nullstellen der Gleichung sind die x-Werte der Schnittpunkte",
    },
    {
      name: "Berührpunkt",
      html: "D = (b − m)² − 4a(c − t) = 0",
      quantities: "genau ein gemeinsamer Punkt, die Gerade ist Tangente",
    },
    {
      name: "Parallel und identisch",
      html: "parallel: m₁ = m₂; identisch: m₁ = m₂ und t₁ = t₂",
      quantities: "Lagebeziehung zweier Geraden",
    },
  ],
  quiz: {
    question: "Wann berührt eine Gerade eine Parabel in genau einem Punkt?",
    options: [
      "Wenn die Diskriminante der Schnittgleichung gleich null ist.",
      "Wenn beide Graphen dieselbe Steigung haben.",
      "Wenn die Gerade durch den Scheitelpunkt der Parabel geht.",
      "Wenn der y-Achsenabschnitt beider Graphen gleich ist.",
    ],
    correctIndex: 0,
    explanation:
      "Ein gemeinsamer Punkt heißt, dass die Schnittgleichung genau eine Lösung hat, also D = 0. Dann ist die Gerade Tangente an die Parabel.",
  },
  lab: {
    kind: "intersections",
    title: "Labor: Gerade und Parabel",
    intro:
      "Die Parabel und die Gerade. Verschiebe den Scheitelpunkt und den y-Achsenabschnitt der Geraden: Common points ändern sich, bis die beiden Graphen sich nur noch berühren.",
    params: [
      { type: "range", key: "a", label: "Formfaktor a der Parabel", unit: "", min: -2, max: 2, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "xs", label: "Scheitelpunkt: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "ys", label: "Scheitelpunkt: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "m", label: "Steigung m der Geraden", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "t", label: "y-Achsenabschnitt t der Geraden", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
    ],
    readouts: [
      {
        key: "anzahl",
        label: "Gemeinsame Punkte",
        emphasis: true,
        compute: (v) => commonPoints(v.a, v.xs, v.ys, v.m, v.t).length,
      },
      {
        key: "punkte",
        label: "Koordinaten",
        compute: (v) => {
          const points = commonPoints(v.a, v.xs, v.ys, v.m, v.t);
          if (points.length === 0) return "kein gemeinsamer Punkt";
          return points
            .map((p, index) => `P${index === 0 ? "₁" : "₂"}${point(p.x, p.y)}`)
            .join(", ");
        },
      },
      {
        key: "lage",
        label: "Lagebeziehung",
        compute: (v) => lagebeziehung(commonPoints(v.a, v.xs, v.ys, v.m, v.t).length),
      },
      {
        key: "gleichungen",
        label: "Gleichungen",
        compute: (v) =>
          `Parabel: y = ${quadratic(v.a, -2 * v.a * v.xs, v.a * v.xs * v.xs + v.ys)}; Gerade: y = ${linear(v.m, v.t)}`,
      },
    ],
    goals: [
      {
        id: "beruehrt",
        text: "Die Gerade soll die Parabel in genau einem Punkt berühren.",
        check: (v) => commonPoints(v.a, v.xs, v.ys, v.m, v.t).length === 1,
      },
      {
        id: "keiner",
        text: "Die Gerade und die Parabel sollen keinen gemeinsamen Punkt haben.",
        check: (v) => commonPoints(v.a, v.xs, v.ys, v.m, v.t).length === 0,
      },
      {
        id: "punkt",
        text: "Ein gemeinsamer Punkt soll genau bei (2 | 4) liegen.",
        check: (v) =>
          commonPoints(v.a, v.xs, v.ys, v.m, v.t).some(
            (p) => Math.abs(p.x - 2) < 1e-9 && Math.abs(p.y - 4) < 1e-9,
          ),
      },
    ],
  },
  exercises: [
    {
      id: "schnitt",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const r1 = rng.int(-3, 2);
          const r2 = r1 + rng.int(1, 4);
          const m = r1 + r2;
          const t = -r1 * r2 - 4;
          return {
            prompt: `Die Gerade y = ${linear(m, t)} und die Parabel y = x² − 4 schneiden sich in zwei Punkten. Bestimme die Anzahl der gemeinsamen Punkte und ihre x-Koordinaten.`,
            given: [`Gerade: y = ${linear(m, t)}`, "Parabel: y = x² − 4"],
            formulaHint:
              "Gleichungen gleichsetzen: x² − mx − (4 + t) = 0. Die Lösungen sind die x-Werte der Schnittpunkte.",
            fields: [
              choiceField("Anzahl der gemeinsamen Punkte", ["keinen", "einen", "zwei"], 2),
              numberField("x₁ =", r1, "", 0),
              numberField("x₂ =", r2, "", 0),
            ],
            anyOrder: [1, 2],
            steps: [
              `Gleichsetzen: x² − 4 = ${linear(m, t)} ⇒ ${quadratic(1, -m, -4 - t)} = 0.`,
              `Ausklammern: ${factorForm(1, r1, r2)} = 0, also x₁ = ${fmt(r1, 0)} und x₂ = ${fmt(r2, 0)}.`,
              `<strong>Zwei gemeinsame Punkte mit x₁ = ${fmt(r1, 0)} und x₂ = ${fmt(r2, 0)}</strong>`,
            ],
            meta: { r1, r2, m, t },
          };
        }
        const grund = rng.pick([60, 80, 120, 150]);
        const stundensatz = rng.pick([4, 5, 8, 10]);
        const festpreis = rng.pick([240, 320, 400]);
        const stunden = round((festpreis - grund) / stundensatz, 2);
        const grenze = Math.floor(stunden) + 1;
        const zahlen = rng.shuffle([grenze, grenze + 1, grenze + 2, grenze + 3]);
        return {
          prompt: `Gerät A kostet ${fmt(grund, 0)} € Grundpreis und ${fmt(stundensatz, 0)} € je Stunde. Gerät B kostet einmalig ${fmt(festpreis, 0)} €. Bei wie vielen Stunden kosten beide gleich viel, und ab wie vielen ganzen Stunden ist Gerät B günstiger?`,
          given: [
            `Gerät A: ${fmt(grund, 0)} € + ${fmt(stundensatz, 0)} € je Stunde`,
            `Gerät B: ${fmt(festpreis, 0)} € einmalig`,
          ],
          formulaHint:
            "Beide Kosten als Gerade auffassen und die Gleichungen gleichsetzen: gesucht ist der Schnittpunkt der beiden Geraden.",
          fields: [
            numberField("Gleichstand bei wie vielen Stunden:", stunden, "h", 2),
            choiceField(
              "Ab wie vielen ganzen Stunden ist B günstiger?",
              zahlen.map((z) => String(z)),
              zahlen.indexOf(grenze),
            ),
          ],
          steps: [
            `Kosten A: K_A(h) = ${fmt(grund, 0)} € + ${fmt(stundensatz, 0)} € · h, Kosten B: ${fmt(festpreis, 0)} €.`,
            `Gleichsetzen: ${fmt(grund, 0)} + ${fmt(stundensatz, 0)} · h = ${fmt(festpreis, 0)} ⇒ h = ${fmt(festpreis - grund, 0)} : ${fmt(stundensatz, 0)} = ${fmt(stunden, 2)}.`,
            `Bei ${fmt(stunden, 2)} Stunden sind beide gleich teuer, von da an ist Gerät B günstiger.`,
            `<strong>Gleichstand bei ${fmt(stunden, 2)} Stunden; B ist ab ${grenze} ganzen Stunden günstiger</strong>`,
          ],
          meta: { grund, stundensatz, festpreis, stunden },
        };
      },
    },
    {
      id: "parameter",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const m = rng.pick([2, 4, 6, -2, -4]);
          const t = -(m * m) / 4;
          return {
            prompt: `Die Gerade y = ${fmt(m, 0)}x + t soll die Parabel y = x² in genau einem Punkt berühren. Bestimme t.`,
            given: ["Gerade: y = " + fmt(m, 0) + "x + t", "Parabel: y = x²"],
            formulaHint:
              "Gleichsetzen: x² − mx − t = 0. Genau eine Lösung heißt D = 0, also m² + 4t = 0.",
            fields: [numberField("t =", t, "", 0)],
            steps: [
              `x² = ${fmt(m, 0)}x + t ⇒ ${quadratic(1, -m, -t)} = 0.`,
              `D = (${fmt(m, 0)})² + 4 · ${paren(t)} = ${fmt(m * m)} + ${paren(4 * t)} = 0.`,
              `Daraus folgt t = −${fmt(m * m, 0)} : 4 = ${fmt(t, 0)}.`,
              `<strong>t = ${fmt(t, 0)}</strong>`,
            ],
            meta: { m, t },
          };
        }
        const m1 = rng.pick([-2, -1.5, 2, 3]);
        const xP = rng.int(-3, 3);
        const yP = rng.int(-5, 5);
        const t = yP - m1 * xP;
        return {
          prompt: `Die Gerade g soll parallel zur Geraden y = ${linear(m1, 0)} verlaufen und durch den Punkt P(${fmt(xP, 0)} | ${fmt(yP, 0)}) gehen. Bestimme die Steigung m und den y-Achsenabschnitt t von g.`,
          given: [`g₁: y = ${linear(m1, 0)}`, `P(${fmt(xP, 0)} | ${fmt(yP, 0)})`],
          formulaHint:
            "Parallel heißt gleiche Steigung: m = m₁. Mit dem Punkt gilt y_P = m · x_P + t, also t = y_P − m · x_P.",
          fields: [
            numberField("m =", m1, "", 2),
            numberField("t =", t, "", 2),
          ],
          steps: [
            `Parallel zu y = ${linear(m1, 0)} heißt m = ${fmt(m1, 2)}.`,
            `t = y_P − m · x_P = ${fmt(yP)} − ${paren(m1)} · ${paren(xP)} = ${fmt(t)}.`,
            `Probe: ${paren(m1)} · ${paren(xP)} + ${paren(t)} = ${fmt(m1 * xP + t)} = y_P ✓.`,
            `<strong>m = ${fmt(m1, 2)} und t = ${fmt(t, 2)}</strong>`,
          ],
          meta: { m1, xP, yP, t },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du findest Schnittpunkte durch Gleichsetzen und bestimmst Parameter so, dass die gewünschte Lagebeziehung entsteht.",
};

// ─── f8: Sachkontexte ───────────────────────────────────────────────────────

const f8: Lesson = {
  id: "f8-sachkontext",
  stageId: STAGE_ID,
  stepNumber: 8,
  title: "Funktionen im Sachkontext",
  subtitle: "Bogen, Strahl, Kosten: modellieren, prüfen, deuten",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Sachkontexte durch lineare und quadratische Funktionen beschreiben, Eigenschaften ermitteln und Ergebnisse im Sachkontext prüfen`,
  whyItMatters:
    "In der Abschlussprüfung kommt die Funktion selten allein vor: Es geht um eine Brücke, einen Wasserstrahl, eine Kostenrechnung. Entscheidend ist, dass das Ergebnis im Sachkontext Sinn ergibt.",
  explanationHtml: `
    <p>Eine Funktion im Sachkontext braucht drei Dinge: die <strong>unabhängige Variable</strong> mit ihrer Einheit, die <strong>abhängige Variable</strong> mit ihrer Einheit und die <strong>Zahlenwerte</strong> aus der Aufgabe.</p>
    <ul>
      <li><strong>Linear</strong> wird der Zusammenhang, wenn er gleichmäßig zunimmt: Kosten je Stück, Weg je Zeit, Füllstand je Minute.</li>
      <li><strong>Quadratisch</strong> wird er, wenn der Zuwachs selbst zunimmt: eine Flugbahn, ein Wasserstrahl, ein Brückenbogen, eine Erlöskurve.</li>
    </ul>
    <p>Nach dem Aufstellen der Gleichung prüfst du drei Dinge:</p>
    <ul>
      <li><strong>Plausibilität:</strong> Eine negative Höhe oder eine negative Stückzahl ist im Sachkontext unmöglich. Werte außerhalb des Definitionsbereichs, etwa jenseits der Brücke, haben keine Bedeutung.</li>
      <li><strong>Einheiten:</strong> Jede Größe braucht ihre Einheit. Wenn x in Metern und y in Metern steht, ist x² in m² und der Formfaktor a hat die Einheit 1 : m.</li>
      <li><strong>Probe:</strong> Setzt du einen Wert aus der Aufgabenstellung ein, muss der berechnete Funktionswert zur Angabe passen.</li>
    </ul>
    <p><strong>Beispiele:</strong> Ein Brückenbogen über die Länge L mit der Höhe h in der Mitte folgt y = h · 4x(L − x) : L²; die Nullstellen liegen bei 0 und L. Ein Wasserstrahl mit der Reichweite L folgt y = a · x · (L − x); die größte Höhe erreicht er in der Mitte, also bei x = L : 2.</p>
    <div class="example">Ein Brückenbogen ist 40 m lang und in der Mitte 8 m hoch: y = 8 · 4x(40 − x) : 1600. An der Stelle x = 10 m ist der Bogen 8 · 4 · 10 · 30 : 1600 = 6 m hoch. Der Bogen endet bei x = 40 m auf Höhe 0; für x &gt; 40 m gibt es keinen Bogen mehr.</div>
    <div class="merke"><strong>Merke:</strong> Erst die Situation in eine Gleichung übersetzen, dann die gesuchte Größe bestimmen, zuletzt das Ergebnis im Sachkontext prüfen: passt die Einheit und ist der Wert möglich?</div>
  `,
  formulas: [
    {
      name: "Brückenbogen",
      html: "y = h · 4x(L − x) : L²",
      quantities: "L Spannweite in m, h Bogenhöhe in der Mitte in m",
    },
    {
      name: "Wasserstrahl",
      html: "y = a · x · (L − x)",
      quantities: "L Reichweite in m, a Formfaktor in 1 : m",
    },
    {
      name: "Kostenfunktion",
      html: "K(x) = k · x + g",
      quantities: "k Stückpreis, g Grundkosten, x Stückzahl",
    },
  ],
  quiz: {
    question: "Woran erkennst du im Sachkontext, dass eine lineare Funktion nicht zum Problem passt?",
    options: [
      "Wenn die Größe zunächst langsam und dann immer schneller wächst.",
      "Wenn die Einheit der Größe in Kilogramm angegeben wird.",
      "Wenn die gegebenen Werte nicht ganzzahlig sind.",
      "Wenn das Diagramm eine Gerade zeigen soll.",
    ],
    correctIndex: 0,
    explanation:
      "Eine lineare Funktion wächst gleichmäßig, der Zuwachs pro Schritt ist immer gleich. Wächst die Größe erst langsam und dann schneller, braucht es eine quadratische Funktion.",
  },
  lab: {
    kind: "context-model",
    title: "Labor: Der Brückenbogen",
    intro:
      "Der Bogen über der Straße: Spannweite und Bogenhöhe bestimmen seine Form. Verschiebe die Marke auf der Brücke und lies die Höhe an dieser Stelle ab.",
    params: [
      { type: "range", key: "spanne", label: "Spannweite L", unit: "m", min: 10, max: 60, step: 2, value: 40, digits: 0 },
      { type: "range", key: "hoehe", label: "Bogenhöhe h in der Mitte", unit: "m", min: 2, max: 16, step: 0.5, value: 10, digits: 1 },
      { type: "range", key: "x", label: "Stelle x auf der Brücke", unit: "m", min: 0, max: 60, step: 1, value: 20, digits: 0 },
    ],
    readouts: [
      {
        key: "bogen",
        label: "Höhe an der Stelle x",
        emphasis: true,
        compute: (v) => {
          const wert = bogenhoehe(v.spanne, v.hoehe, v.x);
          return wert === null ? "außerhalb der Brücke" : fmt(wert, 2);
        },
      },
      {
        key: "scheitel",
        label: "Höhe in der Mitte",
        compute: (v) => fmt(v.hoehe, 2),
      },
      {
        key: "stelle",
        label: "Lage der höchsten Stelle",
        compute: (v) => `x = ${fmt(v.spanne / 2, 1)} m`,
      },
      {
        key: "weite",
        label: "Spannweite",
        compute: (v) => `${fmt(v.spanne, 0)} m`,
      },
    ],
    goals: [
      {
        id: "mitte",
        text: "Die Brücke soll 40 m lang sein und in der Mitte 12 m hoch.",
        check: (v) => v.spanne === 40 && v.hoehe === 12,
      },
      {
        id: "stelle",
        text: "Die Brücke ist 30 m lang; an der Stelle x = 20 m soll der Bogen 4 m hoch sein.",
        check: (v) => {
          const wert = bogenhoehe(v.spanne, v.hoehe, v.x);
          return wert !== null && Math.abs(wert - 4) < 1e-9;
        },
      },
      {
        id: "ausserhalb",
        text:
          "Die Brücke ist 30 m lang und 6 m hoch. Stelle die Marke auf x = 45 m: Dort gibt es keinen Bogen mehr.",
        check: (v) => v.spanne === 30 && v.hoehe === 6 && v.x === 45 && v.x > v.spanne,
      },
    ],
  },
  exercises: [
    {
      id: "wasserstrahl",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([-0.25, -0.5, -0.1, -0.05]);
          const r = rng.pick([8, 6, 12, 16, 20]);
          const hoehe = round(-a * r * r / 4, 2);
          const b = -a * r;
          return {
            prompt: `Der Wasserstrahl eines Springbrunnens folgt der Parabel y = ${quadratic(a, b, 0)}. x und y sind in Metern gemessen. Wie hoch steigt der Strahl, und wie weit tritt er aus der Düse?`,
            given: [`y = ${quadratic(a, b, 0)}`, "x in m, y in m"],
            formulaHint:
              "Der Scheitelpunkt liegt bei x_S = −b : (2a), dort ist die größte Höhe. Die Nullstellen zeigen, wo der Strahl endet.",
            fields: [
              numberField("größte Höhe:", hoehe, "m", 2),
              numberField("Reichweite:", r, "m", 0),
            ],
            steps: [
              `Scheitelpunkt: x_S = ${fmt(-b, 0)} : (2 · ${fmt(a, 2)}) = ${fmt(-b / (2 * a), 0)}.`,
              `Höhe dort: y = ${fmt(a)} · ${fmt(r / 2, 0)}² + ${fmt(b)} · ${fmt(r / 2, 0)} = ${fmt(hoehe)} m.`,
              `Nullstellen: x = 0 und x = ${fmt(r, 0)}, der Strahl tritt also ${fmt(r, 0)} m weit aus.`,
              `<strong>Größte Höhe ${fmt(hoehe)} m, Reichweite ${fmt(r, 0)} m</strong>`,
            ],
            meta: { a, b, r, hoehe },
          };
        }
        const r = rng.pick([8, 12, 16, 20]);
        const hoehe = rng.pick([3, 4, 4.5, 6]);
        const a = round((4 * hoehe) / (r * r), 4);
        return {
          prompt: `Ein Springbrunnen soll den Strahl ${fmt(r, 0)} m weit und ${fmt(hoehe, 2)} m hoch werfen. Der Strahl folgt der Parabel y = a · x · (L − x) mit L = ${fmt(r, 0)} m. Bestimme den Formfaktor a.`,
          given: [`Reichweite L = ${fmt(r, 0)} m`, `größte Höhe ${fmt(hoehe, 2)} m`],
          formulaHint:
            "Die größte Höhe liegt in der Mitte bei x = L : 2. Setze diesen Wert ein und löse nach a auf.",
          fields: [numberField("a =", a, "", 4)],
          steps: [
            `Die größte Höhe liegt bei x = ${fmt(r, 0)} : 2 = ${fmt(r / 2, 0)} m.`,
            `y = ${fmt(a, 4)} · ${fmt(r / 2, 0)} · (${fmt(r, 0)} − ${fmt(r / 2, 0)}) = ${fmt(a, 4)} · ${fmt((r / 2) * (r / 2), 0)} = ${fmt(hoehe, 2)}.`,
            `a = ${fmt(hoehe, 2)} : ${fmt((r / 2) * (r / 2), 0)} = ${fmt(a, 4)}.`,
            `<strong>a = ${fmt(a, 4)} (in 1 : m)</strong>`,
          ],
          meta: { r, hoehe, a },
        };
      },
    },
    {
      id: "kosten",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const grund = rng.pick([400, 600]);
          const jeStunde = rng.pick([15, 20, 25, 30]);
          const fest = rng.pick([1000, 1200, 1600]);
          const stunden = round((fest - grund) / jeStunde, 2);
          const grenze = Math.floor(stunden) + 1;
          const zahlen = rng.shuffle([grenze, grenze + 1, grenze + 2, grenze + 3]);
          return {
            prompt: `Eine Maschine kostet ${fmt(grund, 0)} € Grundpreis und ${fmt(jeStunde, 0)} € je Stunde. Eine Zweitmaschine kostet einmalig ${fmt(fest, 0)} € und läuft ohne Stundenkosten. Bei wie vielen Stunden kosten beide gleich viel, und ab wie vielen ganzen Stunden ist die Zweitmaschine günstiger?`,
            given: [
              `Maschine 1: ${fmt(grund, 0)} € + ${fmt(jeStunde, 0)} € je Stunde`,
              `Maschine 2: ${fmt(fest, 0)} € einmalig`,
            ],
            formulaHint:
              "Beide Kosten als lineare Funktion auffassen und gleichsetzen; gesucht ist die Stundenzahl, ab der die zweite Maschine billiger ist.",
            fields: [
              numberField("Gleichstand bei wie vielen Stunden:", stunden, "h", 2),
              choiceField(
                "Ab wie vielen ganzen Stunden ist Maschine 2 günstiger?",
                zahlen.map((z) => String(z)),
                zahlen.indexOf(grenze),
              ),
            ],
            steps: [
              `Gleichsetzen: ${fmt(grund, 0)} + ${fmt(jeStunde, 0)} · h = ${fmt(fest, 0)} ⇒ h = ${fmt(fest - grund, 0)} : ${fmt(jeStunde, 0)} = ${fmt(stunden, 2)}.`,
              `Bei ${fmt(stunden, 2)} Stunden sind beide gleich teuer, von da an ist Maschine 2 günstiger.`,
              `<strong>Gleichstand bei ${fmt(stunden, 2)} Stunden; Maschine 2 ist ab ${grenze} ganzen Stunden günstiger</strong>`,
            ],
            meta: { grund, jeStunde, fest, stunden },
          };
        }
        const r1 = rng.pick([1, 2, 3]);
        const r2 = r1 + 2;
        const k = rng.pick([2, 4, 6]);
        const p = r1 + r2 + k;
        const q = r1 * r2;
        const intervalle = [
          `x < ${fmt(r1, 0)}`,
          `${fmt(r1, 0)} < x < ${fmt(r2, 0)}`,
          `x > ${fmt(r2, 0)}`,
        ];
        return {
          prompt: `Der Erlös einer Ware folgt E(x) = −x² + ${fmt(p, 0)}x − ${fmt(q, 0)} Euro, die Kosten sind K(x) = ${fmt(k, 0)}x Euro. Für wie viele Stück ist der Erlös größer als die Kosten, und für welche x gilt das?`,
          given: [`E(x) = −x² + ${fmt(p, 0)}x − ${fmt(q, 0)}`, `K(x) = ${fmt(k, 0)}x`],
          fields: [
            numberField("für wie viele Stück:", r1 + 1, "Stück", 0),
            choiceField("Erlös größer als Kosten für", intervalle, 1),
          ],
          steps: [
            `Gewinn: E(x) − K(x) = −x² + ${fmt(p - k, 0)}x − ${fmt(q, 0)} = 0.`,
            `Ausklammern: (x − ${fmt(r1, 0)})(x − ${fmt(r2, 0)}) = 0, also ist der Gewinn zwischen ${fmt(r1, 0)} und ${fmt(r2, 0)} positiv.`,
            `Dazwischen liegt genau die Stückzahl ${fmt(r1 + 1, 0)}.`,
            `<strong>Bei ${fmt(r1 + 1, 0)} Stück ist der Erlös größer als die Kosten</strong>`,
          ],
          meta: { r1, r2, k, p, q },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du übersetzt eine Situation in eine Gleichung, prüfst das Ergebnis im Sachkontext und deutest es richtig.",
};

// ─── Der Lernbereich ─────────────────────────────────────────────────────────

export const STAGE_FUNKTIONEN: Stage = {
  id: STAGE_ID,
  stageNumber: 1,
  title: "Lineare und quadratische Funktionen",
  subtitle: "Funktionsbegriff, Geraden, Parabeln, Nullstellen, Terme, Sachkontexte",
  icon: "📈",
  accent: "#2563eb",
  badgeTitle: "Funktions-Profi",
  lehrplanLabel: "LB 1 (T) · LB 1 (NT)",
  lessons: [f1, f2, f3, f4, f5, f6, f7, f8],
};
