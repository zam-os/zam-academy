import type { Rng } from "./rng";
import type {
  ChoiceField,
  DifficultyLevel,
  ExerciseTask,
  NumberField,
} from "../model/types";
import { fmt, shifted } from "./format";

const number = (
  label: string,
  answer: number,
  unit = "",
  digits = 2,
): NumberField => ({ kind: "number", label, answer, unit, digits });

const choice = (
  label: string,
  options: string[],
  correctIndex: number,
): ChoiceField => ({ kind: "choice", label, options, correctIndex });

function integer(rng: Rng, min: number, max: number): number {
  return Math.floor(rng.next() * (max - min + 1)) + min;
}

function addSigned(a: number, b: number, digits = 2): string {
  return `${fmt(a, digits)} ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b), digits)}`;
}

function subSigned(a: number, b: number, digits = 2): string {
  return `${fmt(a, digits)} ${b < 0 ? "+" : "−"} ${fmt(Math.abs(b), digits)}`;
}

function binomial(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let value = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    value = (value * (n - i + 1)) / i;
  }
  return value;
}

function binomialAt(n: number, k: number, p: number): number {
  return binomial(n, k) * p ** k * (1 - p) ** (n - k);
}

function binomialCdf(n: number, p: number, k: number): number {
  let sum = 0;
  for (let x = 0; x <= Math.min(n, k); x++) sum += binomialAt(n, x, p);
  return sum;
}

const finish = (
  task: Omit<ExerciseTask, "formulaHint"> & { formulaHint?: string },
  level: DifficultyLevel,
): ExerciseTask => {
  const plain = (value: string) =>
    value
      .replace(/1x(?=[²³]|(?:[^A-Za-z0-9_]|$))/g, "x")
      .replace(/\+\s+-(?=[a-zA-Z])/g, "− ")
      .replace(/\+\s+−/g, "− ")
      .replace(/−\s+−/g, "+ ")
      .replace(/-(?=\d)/g, "−");
  const clean = (value: string) =>
    plain(value)
      .replace(/<(?!\/?(?:strong|em|span|sub|sup|br|p|li|ul|ol|div|small|code|table|thead|tbody|tr|th|td|dl|dt|dd)\b)/g, "&lt;")
      .replace(/\+\s+−/g, "− ")
      .replace(/−\s+−/g, "+ ");
  const fields = task.fields.map((field) =>
    field.kind === "choice"
      ? {
          ...field,
          label: plain(field.label),
          options: field.options.map(plain),
        }
      : {
          ...field,
          label: plain(field.label),
        },
  );
  const steps = task.steps.map((step) => clean(step));
  const last = steps.length - 1;
  if (last >= 0 && !steps[last].includes("<strong>")) {
    steps[last] = `<strong>${steps[last]}</strong>`;
  }
  return {
    ...task,
    prompt: clean(task.prompt),
    given: task.given.map(clean),
    fields,
    steps,
    formulaHint: level === 1 && task.formulaHint
      ? clean(task.formulaHint)
      : undefined,
  };
};

const yesNo = (label: string, yes: boolean): ChoiceField =>
  choice(label, ["ja", "nein"], yes ? 0 : 1);

const t1 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const p = integer(rng, 1, 4);
    const y = integer(rng, 4, 16);
    const x = Math.sqrt(y) + p;
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme den Wert der Umkehrfunktion an der gegebenen Stelle."
            : "Ein Messwert entsteht durch die eingeschränkt umkehrbare Zuordnung y = (x − p)². Rechne auf den eindeutigen Ausgangswert x ≥ p zurück.",
        given: [`f(x) = (x − ${fmt(p)})² auf 𝔻 = [${fmt(p)}; ∞)`, `y = ${fmt(y)}`],
        formulaHint: "Löse y = (x − p)² mit x ≥ p auf: x = √y + p.",
        fields: [number("f⁻¹(y) =", x, "", 2)],
        steps: [
          `Ansatz y = (x − ${fmt(p)})². Wegen x ≥ ${fmt(p)} ist x − ${fmt(p)} ≥ 0.`,
          `Also x = √${fmt(y)} + ${fmt(p)} ≈ ${fmt(x, 2)}.`,
          `Damit ist f⁻¹(${fmt(y)}) = <strong>${fmt(x, 2)}</strong>.`,
        ],
        meta: { p, y, x },
      },
      level,
    );
  }
  const a = integer(rng, 2, 5);
  const b = integer(rng, -4, 4);
  const y = integer(rng, -3, 6);
  const inv = (y - b) / a;
  return finish(
    {
      prompt:
        level === 1
          ? "Prüfe die lineare Funktion und berechne den Wert der Umkehrfunktion."
          : "Ein Steuergerät rechnet mit einer linearen Kennlinie. Bestimme den Eingangswert, der zum gegebenen Ausgangswert gehört.",
      given: [`f(x) = ${fmt(a)}x ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}`, `y = ${fmt(y)}`],
      formulaHint: "Löse y = ax + b nach x auf: x = (y − b)/a.",
      fields: [number("x =", inv, "", 2)],
      steps: [
        `Setze y = ${fmt(y)} in y = ${fmt(a)}x ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))} ein.`,
        `${fmt(a)}x = ${fmt(y - b)}, also x = ${fmt(inv, 2)}.`,
        `Der gesuchte Eingangswert ist <strong>${fmt(inv, 2)}</strong>.`,
      ],
      meta: { a, b, y, inv },
    },
    level,
  );
};

const t2 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const a = integer(rng, 2, 5);
      const b = integer(rng, -4, 4);
      const y = integer(rng, -3, 6);
      const inv = (y - b) / a;
      return finish(
        {
          prompt: "Bestimme den Termwert der Umkehrfunktion an der gegebenen Stelle.",
          given: [`f(x) = ${fmt(a)}x ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}`, `x = ${fmt(y)} in f⁻¹(x)`],
          formulaHint: "Spiegle den Term: y = ax + b nach x auflösen und Variablen tauschen.",
          fields: [number("f⁻¹(x) =", inv, "", 2)],
          steps: [
            `f⁻¹(x) = (x ${b < 0 ? "+" : "−"} ${fmt(Math.abs(b))}) / ${fmt(a)}.`,
            `Einsetzen von x = ${fmt(y)} ergibt ${fmt(inv, 2)}.`,
            `Also ist f⁻¹(${fmt(y)}) = <strong>${fmt(inv, 2)}</strong>.`,
          ],
        },
        level,
      );
    }
    const a = 2;
    const b = 1;
    const c = 3;
    const y = rng.pick([1, 3, 4, 5]);
    const inv = (c * y + b) / (y - a);
    return finish(
      {
        prompt:
          "Eine gebrochenrationale Beziehung mit Zähler- und Nennergrad 1 soll umgekehrt werden. Bestimme den Wert der Umkehrfunktion.",
        given: [`f(x) = (${a}x + ${b})/(x − ${c})`, `y = ${fmt(y)}`],
        formulaHint: "Multipliziere mit dem Nenner, ordne nach x und tausche am Ende die Variablen.",
        fields: [number("f⁻¹(y) =", inv, "", 2)],
        steps: [
          `y(x − ${c}) = ${a}x + ${b} ⇒ x(y − ${a}) = ${c}y + ${b}.`,
          `Also f⁻¹(y) = (${c}y + ${b})/(y − ${a}).`,
          `Für y = ${fmt(y)} folgt <strong>${fmt(inv, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const px = integer(rng, -3, 3);
    const py = integer(rng, -4, 4);
    return finish(
      {
        prompt: "Der Punkt P liegt auf dem Graphen von f. Bestimme den gespiegelten Punkt auf dem Graphen von f⁻¹.",
        given: [`P(${fmt(px)} | ${fmt(py)})`],
        formulaHint: "Die Spiegelung an y = x vertauscht die Koordinaten.",
        fields: [number("x-Koordinate =", py, "", 0), number("y-Koordinate =", px, "", 0)],
        steps: [
          `Spiegelung an y = x: (x | y) wird zu (y | x).`,
          `Aus P(${fmt(px)} | ${fmt(py)}) wird also P′(${fmt(py)} | ${fmt(px)}).`,
          `Die Koordinaten des Bildpunkts sind <strong>${fmt(py)}</strong> und <strong>${fmt(px)}</strong>.`,
        ],
      },
      level,
    );
  }
  return finish(
    {
      prompt:
        "Bei der Umkehrfunktion einer gebrochenrationalen Funktion werden Definitions- und Wertemenge getauscht. Bestimme die neue Definitionslücke.",
      given: [`f(x) = (2x + 1)/(x − 3) mit 𝔻 = ℝ \\ {3}`],
      formulaHint: "Die waagrechte Asymptote von f wird zur Definitionslücke von f⁻¹.",
      fields: [number("ausgeschlossener Wert =", 2, "", 0)],
      steps: [
        "Für x → ±∞ strebt (2x + 1)/(x − 3) gegen 2, also hat f die Wertemenge ohne 2.",
        "Damit ist 𝔻(f⁻¹) = ℝ \\ {2}.",
        `Die neue Definitionslücke ist <strong>x = 2</strong>.`,
      ],
    },
    level,
  );
};

const t3 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const x = integer(rng, 1, 9);
      const value = 1 / (2 * Math.sqrt(x));
      return finish(
        {
          prompt: "Berechne die Steigung des Graphen der Wurzelfunktion an der Stelle x.",
          given: [`f(x) = √x`, `x = ${fmt(x)}`],
          formulaHint: "(√x)′ = 1/(2√x).",
          fields: [number("f′(x) =", value, "", 3)],
          steps: [
            `Die Ableitung der Wurzelfunktion ist 1/(2√x).`,
            `Einsetzen von x = ${fmt(x)}: 1/(2·√${fmt(x)}) ≈ ${fmt(value, 3)}.`,
            `Die Steigung ist <strong>${fmt(value, 3)}</strong>.`,
          ],
        },
        level,
      );
    }
    const x = integer(rng, 2, 6);
    const c = integer(rng, 0, 5);
    const y = x * x + c;
    const slope = 1 / (2 * x);
    return finish(
      {
        prompt:
          "Für f(x) = x² + c ist die Umkehrfunktion auf [0; ∞) gesucht. Bestimme die Steigung des Graphen von f⁻¹ im Punkt mit y = f(x₀).",
        given: [`f(x) = x² + ${fmt(c)}`, `x₀ = ${fmt(x)}`, `y = ${fmt(y)}`],
        formulaHint: "Umkehrregel: (f⁻¹)′(y) = 1/f′(x₀).",
        fields: [number("Steigung =", slope, "", 3)],
        steps: [
          `f′(x) = 2x, also f′(${fmt(x)}) = ${fmt(2 * x)}.`,
          `Mit der Umkehrregel ist (f⁻¹)′(${fmt(y)}) = 1/${fmt(2 * x)} ≈ ${fmt(slope, 3)}.`,
          `Die gesuchte Steigung ist <strong>${fmt(slope, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const x = integer(rng, 0, 4);
    const value = 1 / (1 + x * x);
    return finish(
      {
        prompt: "Berechne die Steigung des Arkustangens an der Stelle x.",
        given: [`f(x) = arctan(x)`, `x = ${fmt(x)}`],
        formulaHint: "(arctan x)′ = 1/(1 + x²).",
        fields: [number("f′(x) =", value, "", 3)],
        steps: [
          "Die Ableitung von arctan(x) ist 1/(1 + x²).",
          `Einsetzen von x = ${fmt(x)} ergibt 1/(1 + ${fmt(x * x)}) ≈ ${fmt(value, 3)}.`,
          `Die Steigung ist <strong>${fmt(value, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  const a = integer(rng, 2, 5);
  const x = integer(rng, 1, 4);
  const value = a / x;
  return finish(
    {
      prompt:
        "Eine logarithmische Kennlinie f(x) = a·ln(x) + d beschreibt eine gedämpfte Größe. Bestimme ihre momentane Änderungsrate an der Stelle x₀.",
      given: [`f(x) = ${fmt(a)}·ln(x) + 2`, `x₀ = ${fmt(x)}`],
      formulaHint: "(a·ln x)′ = a/x.",
      fields: [number("f′(x₀) =", value, "", 3)],
      steps: [
        `Die Ableitung ist f′(x) = ${fmt(a)}/x.`,
        `Einsetzen von x₀ = ${fmt(x)}: ${fmt(a)}/${fmt(x)} ≈ ${fmt(value, 3)}.`,
        `Die momentane Änderungsrate ist <strong>${fmt(value, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const t4 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const b = integer(rng, 1, 3);
  const n = level === 1 ? 2 : 4;
  const dx = b / n;
  let lower = 0;
  let upper = 0;
  for (let i = 0; i < n; i++) {
    lower += (i * dx) ** 2 * dx;
    upper += ((i + 1) * dx) ** 2 * dx;
  }
  if (variant === 0) {
    return finish(
      {
        prompt:
          level === 1
            ? "Berechne Unter- und Obersumme der Funktion auf dem Intervall mit n Teilintervallen."
            : "Ein Bauteilprofil wird durch f(x) = x² beschrieben. Schätze die Fläche mit einer feinen Zerlegung nach unten und oben ab und bestimme die Lücke zwischen beiden Summen.",
        given: [`f(x) = x²`, `Intervall [0; ${fmt(b)}]`, `n = ${fmt(n)}`],
        formulaHint: "Δx = b/n; bei x² sind die linken Randwerte die Untersumme, die rechten die Obersumme.",
        fields:
          level === 1
            ? [number("Untersumme =", lower, "", 3), number("Obersumme =", upper, "", 3)]
            : [number("Obersumme − Untersumme =", upper - lower, "", 3)],
        steps: [
          `Die Breite jedes Teilintervalls ist Δx = ${fmt(b)}/${fmt(n)} = ${fmt(dx, 3)}.`,
          `Untersumme: ${fmt(lower, 3)}; Obersumme: ${fmt(upper, 3)}.`,
          `Die Differenz beträgt <strong>${fmt(upper - lower, 3)}</strong>.`,
        ],
        meta: { b, n, lower, upper },
      },
      level,
    );
  }
  const exact = b ** 3 / 3;
  return finish(
    {
      prompt:
        level === 1
          ? "Berechne den exakten Integralwert und vergleiche ihn mit der Obersumme."
          : "Bestätige mit dem exakten Flächeninhalt, dass die Obersumme den Flächeninhalt überschätzt.",
      given: [`f(x) = x²`, `Intervall [0; ${fmt(b)}]`, `n = ${fmt(n)}`],
      formulaHint: "∫₀ᵇ x² dx = b³/3.",
      fields: [number("exakter Wert =", exact, "", 3), number("Obersumme =", upper, "", 3)],
      steps: [
        `Exakt: ∫₀^${fmt(b)} x² dx = (${fmt(b)})³/3 = ${fmt(exact, 3)}.`,
        `Die Obersumme mit n = ${fmt(n)} ist ${fmt(upper, 3)}.`,
        `Wegen ${fmt(upper, 3)} ≥ ${fmt(exact, 3)} überschätzt sie den Flächeninhalt; exakt ist <strong>${fmt(exact, 3)}</strong>.`,
      ],
      meta: { b, n, exact, upper },
    },
    level,
  );
};

const t5 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const a = integer(rng, 2, 6);
    const x = integer(rng, 1, 4);
    if (level === 1) {
      const value = (a / 3) * x ** 3;
      return finish(
        {
          prompt: "Berechne den Funktionswert der Integralfunktion an der Stelle x.",
          given: [`f(t) = ${fmt(a)}t²`, `F(x) = ∫₀ˣ f(t) dt`, `x = ${fmt(x)}`],
          formulaHint: "Integriere f(t) nach t und setze die Grenzen 0 und x ein.",
          fields: [number("F(x) =", value, "", 2)],
          steps: [
            `Eine Stammfunktion ist A(t) = ${fmt(a)}t³/3.`,
            `F(${fmt(x)}) = A(${fmt(x)}) − A(0) = ${fmt(value, 2)}.`,
            `Also ist F(${fmt(x)}) = <strong>${fmt(value, 2)}</strong>.`,
          ],
        },
        level,
      );
    }
    const slope = a * x * x;
    return finish(
      {
        prompt:
          "Ein Prozess hat die Zuflussrate f(t) = a·t². Bestimme die momentane Änderungsrate der Integralfunktion F an der Stelle x₀.",
        given: [`f(t) = ${fmt(a)}t²`, `F(x) = ∫₀ˣ f(t) dt`, `x₀ = ${fmt(x)}`],
        formulaHint: "Hauptsatz: F′(x) = f(x).",
        fields: [number("F′(x₀) =", slope, "", 2)],
        steps: [
          "Nach dem Hauptsatz gilt F′(x) = f(x).",
          `Also ist F′(${fmt(x)}) = ${fmt(a)}·(${fmt(x)})² = ${fmt(slope)}.`,
          `Die momentane Änderungsrate ist <strong>${fmt(slope)}</strong>.`,
        ],
      },
      level,
    );
  }
  const a = integer(rng, 1, 4);
  const left = -integer(rng, 1, 3);
  const right = integer(rng, 1, 3);
  const value = (a / 2) * (right ** 2 - left ** 2);
  return finish(
    {
      prompt:
        level === 1
          ? "Berechne das bestimmte Integral als Flächenbilanz."
          : "Die Integralfunktion F(x) = ∫₋₂ˣ f(t) dt soll an der Stelle x₀ ausgewertet werden. Berechne F(x₀) und begründe das Vorzeichen mit der Lage des Graphen.",
      given:
        level === 1
          ? [`f(t) = ${fmt(a)}t`, `∫ von ${fmt(left)} bis ${fmt(right)} f(t) dt`]
          : [`f(t) = ${fmt(a)}t`, `F(x) = ∫ von −2 bis x f(t) dt`, `x₀ = ${fmt(right)}`],
      formulaHint: "∫ a·t dt = a·t²/2; Grenzen einsetzen und Differenz bilden.",
      fields: [number("Wert =", level === 1 ? (a / 2) * (right ** 2 - left ** 2) : (a / 2) * (right ** 2 - 4), "", 2)],
      steps:
        level === 1
          ? [
              `Stammfunktion: A(t) = ${fmt(a)}t²/2.`,
              `A(${fmt(right)}) − A(${fmt(left)}) = ${fmt(value, 2)}.`,
              `Der Wert des Integrals ist <strong>${fmt(value, 2)}</strong>.`,
            ]
          : [
              `F(x) = [${fmt(a)}t²/2] von −2 bis x = ${fmt(a)}(x² − 4)/2.`,
              `Einsetzen von x = ${fmt(right)}: ${fmt((a / 2) * (right ** 2 - 4), 2)}.`,
              `Also ist F(${fmt(right)}) = <strong>${fmt((a / 2) * (right ** 2 - 4), 2)}</strong>.`,
            ],
    },
    level,
  );
};

const t6 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const b = integer(rng, 1, 3);
    const a = level === 1 ? 1 : integer(rng, 2, 3);
    const value = a * ((b - 1) * Math.exp(b) + 1);
    return finish(
      {
        prompt:
          level === 1
            ? "Berechne das Integral mit partieller Integration."
            : "Eine Rate wird durch a·x·e^x modelliert. Bestimme die gesamte Änderung auf dem Intervall [0; b].",
        given: [`∫ von 0 bis ${fmt(b)} über ${fmt(a)}·x·e^x dx`],
        formulaHint: "Wähle u = x und v′ = e^x; dann ist ∫ x e^x dx = (x − 1)e^x.",
        fields: [number("Wert =", value, "", 2)],
        steps: [
          `Partielle Integration: ∫ x e^x dx = (x − 1)e^x + C.`,
          `Mit den Grenzen 0 und ${fmt(b)}: ${fmt(a)}·((${fmt(b)} − 1)e^${fmt(b)} + 1) ≈ ${fmt(value, 2)}.`,
          `Das Integral hat den Wert <strong>${fmt(value, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  const b = integer(rng, 2, 4);
  const value = b * Math.log(b) - b + 1;
  return finish(
    {
      prompt:
        level === 1
          ? "Bestimme die Stammfunktion von ln(x) und berechne das Integral von 1 bis b."
          : "Eine logarithmische Rate ln(x) wird über [1; b] aufsummiert. Bestimme die Fläche unter dem Graphen.",
      given: [`∫ von 1 bis ${fmt(b)} über ln(x) dx`],
      formulaHint: "Partielle Integration mit u = ln x, v′ = 1 liefert x·ln x − x.",
      fields: [number("Wert =", value, "", 2)],
      steps: [
        "Eine Stammfunktion von ln(x) ist x·ln x − x.",
        `Einsetzen: (${fmt(b)}·ln ${fmt(b)} − ${fmt(b)}) − (0 − 1) ≈ ${fmt(value, 2)}.`,
        `Der Wert des Integrals ist <strong>${fmt(value, 2)}</strong>.`,
      ],
    },
    level,
  );
};

const t7 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const b = integer(rng, 1, 2);
      const value = Math.exp(b * b) - 1;
      return finish(
        {
          prompt: "Berechne das Integral durch Substitution.",
          given: [`∫ von 0 bis ${fmt(b)} über 2x·e^(x²) dx`],
          formulaHint: "Setze u = x², dann ist du = 2x dx.",
          fields: [number("Wert =", value, "", 2)],
          steps: [
            "Mit u = x² und du = 2x dx wird daraus ∫ e^u du = e^u.",
            `Grenzen: u(0) = 0, u(${fmt(b)}) = ${fmt(b * b)}.`,
            `Wert: e^${fmt(b * b)} − 1 <strong>≈ ${fmt(value, 2)}</strong>.`,
          ],
        },
        level,
      );
    }
    const r1 = integer(rng, 2, 4);
    const r2 = r1 + integer(rng, 1, 2);
    const A = integer(rng, 1, 3);
    const B = integer(rng, 1, 3);
    const m = A + B;
    const n = A * r2 + B * r1;
    return finish(
      {
        prompt:
          "Zerlege den gebrochenrationalen Integranden in Partialbrüche. Bestimme die Koeffizienten A und B.",
        given: [`(${fmt(m)}x − ${fmt(n)})/((x − ${fmt(r1)})(x − ${fmt(r2)}))`, `= A/(x − ${fmt(r1)}) + B/(x − ${fmt(r2)})`],
        formulaHint: "Multipliziere mit dem Nenner und setze x = r₁ bzw. x = r₂ ein.",
        fields: [number("A =", A, "", 0), number("B =", B, "", 0)],
        steps: [
          `Ansatz: ${fmt(m)}x − ${fmt(n)} = A(x − ${fmt(r2)}) + B(x − ${fmt(r1)}).`,
          `x = ${fmt(r1)} liefert A = (${fmt(m * r1 - n)})/(${fmt(r1 - r2)}) = ${fmt(A)}; x = ${fmt(r2)} liefert B = (${fmt(m * r2 - n)})/(${fmt(r2 - r1)}) = ${fmt(B)}.`,
          `Also ist A = <strong>${fmt(A)}</strong> und B = <strong>${fmt(B)}</strong>.`,
        ],
        meta: { A, B, r1, r2 },
      },
      level,
    );
  }
  if (level === 1) {
    const b = integer(rng, 2, 4);
    const a = integer(rng, 1, 3);
    const value = Math.log((b + a) / a);
    return finish(
      {
        prompt: "Berechne das Integral mit dem Logarithmus als Stammfunktion.",
        given: [`∫ von 1 bis ${fmt(b)} über 1/(x + ${fmt(a)}) dx`],
        formulaHint: "∫ 1/(x + a) dx = ln|x + a| + C.",
        fields: [number("Wert =", value, "", 3)],
        steps: [
          `Stammfunktion: ln|x + ${fmt(a)}|.`,
          `Einsetzen der Grenzen: ln(${fmt(b + a)}) − ln(${fmt(a)}) = ln(${fmt(b + a)}/${fmt(a)}).`,
          `Wert: <strong>${fmt(value, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  const b = integer(rng, 2, 4);
  const a = integer(rng, 1, 2);
  const integral = a * (1 / (1 + b) - 1 / (0 + 1)) * -1;
  return finish(
    {
      prompt:
        "Ein gebrochenrationaler Integrand mit quadratischem Nenner soll über [0; b] integriert werden. Bestimme die Fläche mithilfe der Potenzregel.",
      given: [`∫ von 0 bis ${fmt(b)} über ${fmt(a)}/(x + 1)² dx`],
      formulaHint: "∫ a/(x + 1)² dx = −a/(x + 1) + C.",
      fields: [number("Wert =", integral, "", 3)],
      steps: [
        `Stammfunktion: −${fmt(a)}/(x + 1).`,
        `Einsetzen: −${fmt(a)}/${fmt(b + 1)} − (−${fmt(a)}/1) = ${fmt(a)}·(1 − 1/${fmt(b + 1)}) ≈ ${fmt(integral, 3)}.`,
        `Die Fläche beträgt <strong>${fmt(integral, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const t8 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 1, 4);
  const B = integer(rng, 2, 8);
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Berechne das uneigentliche Integral erster Art.",
          given: [`∫ von 1 bis ∞ über ${fmt(a)}/x² dx`],
          formulaHint: "Bilde lim(B→∞) ∫₁^B a/x² dx = lim a(1 − 1/B).",
          fields: [number("Wert =", a, "", 2)],
          steps: [
            `∫₁^B ${fmt(a)}/x² dx = ${fmt(a)}·(1 − 1/B).`,
            `Für B → ∞ verschwindet 1/B, der Grenzwert ist ${fmt(a)}.`,
            `Das Integral konvergiert mit Wert <strong>${fmt(a)}</strong>.`,
          ],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Ein Flächenteil reicht bis ins Unendliche. Entscheide durch Rechnung, ob er eine endliche Maßzahl hat, und gib den Wert an.",
        given: [`∫ von 1 bis ∞ über ${fmt(a)}/x² dx`],
        formulaHint: "Bestimme eine Stammfunktion und bilde den Grenzwert B → ∞.",
        fields: [choice("Verhalten", ["konvergent", "divergent"], 0), number("Wert (bei divergent: 0) =", a, "", 2)],
        steps: [
          `Eine Stammfunktion von ${fmt(a)}/x² ist −${fmt(a)}/x.`,
          `∫₁^B = ${fmt(a)}(1 − 1/B) → ${fmt(a)} für B → ∞.`,
          `Das Integral ist konvergent mit Wert <strong>${fmt(a)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const partial = a * (1 - 1 / B);
    return finish(
      {
        prompt: "Berechne die Teilfläche eines uneigentlichen Integrals bis zur endlichen Grenze B.",
        given: [`∫ von 1 bis ${fmt(B)} über ${fmt(a)}/x² dx`],
        formulaHint: "Stammfunktion −a/x, dann Grenzen einsetzen.",
        fields: [number("Teilfläche =", partial, "", 3)],
        steps: [
          `Stammfunktion: −${fmt(a)}/x.`,
          `Einsetzen von 1 und ${fmt(B)}: ${fmt(a)}·(1 − 1/${fmt(B)}).`,
          `Die Teilfläche bis B = ${fmt(B)} ist <strong>${fmt(partial, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  const ratio = B;
  const value = a * Math.log(ratio);
  return finish(
    {
      prompt:
        "Prüfe ein uneigentliches Integral mit dem Integranden a/x. Berechne zunächst die Teilfläche bis B und entscheide dann über die Konvergenz.",
      given: [`∫ von 1 bis ∞ über ${fmt(a)}/x dx`, `Teilfläche bis B = ${fmt(B)}`],
      formulaHint: "∫ a/x dx = a·ln x; für B → ∞ wächst ln B unbeschränkt.",
      fields: [number("Teilfläche bis B =", value, "", 3), choice("Grenzwert für B → ∞", ["divergent", "konvergent"], 0)],
      steps: [
        `Stammfunktion: ${fmt(a)}·ln x.`,
        `Teilfläche bis ${fmt(B)}: ${fmt(a)}·ln ${fmt(B)} ≈ ${fmt(value, 3)}.`,
        `Da ln B über jede Schranke wächst, ist das Integral <strong>divergent</strong>.`,
      ],
    },
    level,
  );
};

const t9 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const b = integer(rng, 1, 4);
    const a = level === 1 ? 1 : integer(rng, 2, 3);
    const coeff = (a * a * b * b) / 2;
    return finish(
      {
        prompt:
          level === 1
            ? "Rotiere den Graphen um die x-Achse und bestimme das Volumen (als Vielfaches von π)."
            : "Ein Paraboloid entsteht durch Rotation von a·√x um die x-Achse. Bestimme das Volumen als Vielfaches von π.",
        given: [`f(x) = ${fmt(a)}·√x auf [0; ${fmt(b)}]`],
        formulaHint: "V = π·∫₀ᵇ (a√x)² dx = π·a²·∫₀ᵇ x dx.",
        fields: [number("V/π =", coeff, "", 2)],
        steps: [
          `(f(x))² = ${fmt(a * a)}x.`,
          `V/π = ∫₀^${fmt(b)} ${fmt(a * a)}x dx = ${fmt(a * a)}·${fmt(b)}²/2 = ${fmt(coeff, 2)}.`,
          `Also ist V = <strong>${fmt(coeff, 2)}π</strong>.`,
        ],
      },
      level,
    );
  }
  const a = integer(rng, 1, 3);
  const b = integer(rng, 1, 3);
  const coeff = (a * a * b ** 3) / 3;
  return finish(
    {
      prompt:
        level === 1
          ? "Ein Kegel entsteht durch Rotation der Geraden y = a·x um die x-Achse. Bestimme sein Volumen als Vielfaches von π."
          : "Eine Düse entsteht durch Rotation von f(x) = a·x um die x-Achse über [0; b]. Bestimme das Volumen und erläutere den Aufbau der Formel.",
      given: [`f(x) = ${fmt(a)}·x auf [0; ${fmt(b)}]`],
      formulaHint: "V = π·∫₀ᵇ (a·x)² dx.",
      fields: [number("V/π =", coeff, "", 2)],
      steps: [
        `(f(x))² = ${fmt(a * a)}x².`,
        `V/π = ${fmt(a * a)}·[x³/3]₀^${fmt(b)} = ${fmt(a * a)}·${fmt(b ** 3)}/3 = ${fmt(coeff, 2)}.`,
        `Das Volumen ist <strong>${fmt(coeff, 2)}π</strong>.`,
      ],
    },
    level,
  );
};

const t10 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const x = integer(rng, 0, 3);
    if (level === 1) {
      const value = (x + 1) * Math.exp(-x);
      return finish(
        {
          prompt: "Berechne den Funktionswert der verknüpften Funktion an der Stelle x.",
          given: [`f(x) = (x + 1)·e^(−x)`, `x = ${fmt(x)}`],
          formulaHint: "Setze x ein und berechne zuerst den Exponenten −x.",
          fields: [number("f(x) =", value, "", 3)],
          steps: [
            `Einsetzen: f(${fmt(x)}) = (${fmt(x)} + 1)·e^(${fmt(-x)}).`,
            `Das ergibt ${fmt(x + 1)}·${fmt(Math.exp(-x), 4)} ≈ ${fmt(value, 3)}.`,
            `Also ist f(${fmt(x)}) = <strong>${fmt(value, 3)}</strong>.`,
          ],
        },
        level,
      );
    }
    const slope = -x * Math.exp(-x);
    return finish(
      {
        prompt:
          "Für ein Konzentrationsmodell f(x) = (x + 1)e^(−x) wird die momentane Änderungsrate an der Stelle x₀ gebraucht. Bestimme sie.",
        given: [`f(x) = (x + 1)·e^(−x)`, `x₀ = ${fmt(x)}`],
        formulaHint: "Produktregel: f′(x) = 1·e^(−x) + (x + 1)·(−e^(−x)) = −x·e^(−x).",
        fields: [number("f′(x₀) =", slope, "", 3)],
        steps: [
          "Mit der Produkt- und Kettenregel ist f′(x) = e^(−x) − (x + 1)e^(−x) = −x·e^(−x).",
          `Einsetzen von x₀ = ${fmt(x)}: −${fmt(x)}·e^(${fmt(-x)}) ≈ ${fmt(slope, 3)}.`,
          `Die Änderungsrate ist <strong>${fmt(slope, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Bestimme den Grenzwert der verknüpften Funktion für x gegen unendlich.",
        given: [`f(x) = (2x + 1)·e^(−x)`],
        formulaHint: "Die e-Funktion mit negativem Exponenten dominiert jedes Polynom.",
        fields: [number("Grenzwert =", 0, "", 0)],
        steps: [
          "Schreibe f(x) = (2x + 1)/e^x.",
          "Für x → ∞ wächst e^x schneller als 2x + 1.",
          `Daher ist der Grenzwert <strong>0</strong>.`,
        ],
      },
      level,
    );
  }
  const b = integer(rng, 1, 3);
  const value = 2 - (b + 2) * Math.exp(-b);
  return finish(
    {
      prompt:
        "Eine Rate f(x) = (x + 1)e^(−x) soll über [0; b] integriert werden. Bestimme die Flächenbilanz.",
      given: [`f(x) = (x + 1)·e^(−x)`, `b = ${fmt(b)}`],
      formulaHint: "∫ (x + 1)e^(−x) dx = −(x + 2)e^(−x) + C.",
      fields: [number("Flächenbilanz =", value, "", 3)],
      steps: [
        "Eine Stammfunktion ist −(x + 2)e^(−x).",
        `Einsetzen: −(${fmt(b + 2)})e^(${fmt(-b)}) − (−2) = 2 − ${fmt(b + 2)}e^${fmt(-b)}.`,
        `Die Flächenbilanz ist <strong>${fmt(value, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const t11 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const k = integer(rng, 1, 4);
  const C = integer(rng, 1, 5);
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Welche Ordnung hat die Differenzialgleichung? Ordne den Typ zu.",
          given: [`y″ + ${fmt(k)}y′ − y = 0`],
          formulaHint: "Die Ordnung ist die höchste vorkommende Ableitung.",
          fields: [choice("Ordnung", ["zweite Ordnung", "erste Ordnung", "dritte Ordnung"], 0)],
          steps: [
            "In der Gleichung kommen y″ und y′ vor, aber keine höhere Ableitung.",
            "Die höchste Ableitung ist y″.",
            `Also hat die DGL <strong>zweite Ordnung</strong>.`,
          ],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Prüfe durch Einsetzen, ob die vorgegebene Funktion die Differenzialgleichung löst, und berechne y′(0).",
        given: [`DGL: y′ = ${fmt(k)}y`, `y(x) = ${fmt(C)}·e^(${fmt(k)}x)`],
        formulaHint: "Leite y ab und vergleiche mit k·y.",
        fields: [yesNo("Lösung?", true), number("y′(0) =", C * k, "", 0)],
        steps: [
          `y′(x) = ${fmt(C * k)}·e^(${fmt(k)}x) und ${fmt(k)}·y(x) = ${fmt(C * k)}·e^(${fmt(k)}x).`,
          "Beide Seiten stimmen überein, also ist y eine Lösung.",
          `y′(0) = ${fmt(C * k)} · e^0 = <strong>${fmt(C * k)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Welche Eigenschaft haben alle Lösungen der Differenzialgleichung unmittelbar?",
        given: [`y′ = −${fmt(k)}·y mit y > 0`],
        formulaHint: "Das Vorzeichen von f(y) = −k·y bestimmt die Monotonie.",
        fields: [choice("Monotonie", ["streng fallend", "streng steigend", "konstant"], 0)],
        steps: [
          "Für y > 0 ist −k·y negativ.",
          "Also ist y′ < 0 auf dem gesamten Definitionsbereich.",
          `Die Lösungen sind <strong>streng fallend</strong>.`,
        ],
      },
      level,
    );
  }
  const y0 = C;
  const t = integer(rng, 1, 3);
  const value = y0 * Math.exp(k * t);
  return finish(
    {
      prompt:
        "Für die Differenzialgleichung y′ = k·y ist eine Lösungskurve durch den Anfangsbestand y(0) = y₀ festgelegt. Berechne den Wert an der Stelle t.",
      given: [`DGL: y′ = ${fmt(k)}y`, `y(0) = ${fmt(y0)}`, `t = ${fmt(t)}`],
      formulaHint: "Die Lösung ist y(t) = y₀·e^(k·t).",
      fields: [number("y(t) =", value, "", 2)],
      steps: [
        "Die allgemeine Lösung der DGL y′ = k·y ist y(t) = C·e^(kt).",
        `Aus y(0) = ${fmt(y0)} folgt C = ${fmt(y0)}.`,
        `y(${fmt(t)}) = ${fmt(y0)}·e^${fmt(k * t)} ≈ <strong>${fmt(value, 2)}</strong>.`,
      ],
    },
    level,
  );
};

const t12 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const k = rng.pick([-2, -1, 1, 2]);
  const y0 = integer(rng, 2, 6);
  const t = integer(rng, 1, 3);
  const x0 = integer(rng, 0, 2);
  if (variant === 0) {
    if (level === 1) {
      const value = y0 * Math.exp(k * t);
      return finish(
        {
          prompt: "Löse das Anfangswertproblem y′ = k·y mit y(0) = y₀ und berechne y(t).",
          given: [`y′ = ${fmt(k)}·y`, `y(0) = ${fmt(y0)}`, `t = ${fmt(t)}`],
          formulaHint: "Trennung der Variablen liefert y(t) = C·e^(k·t), hier C = y₀.",
          fields: [number("y(t) =", value, "", 2)],
          steps: [
            `Allgemeine Lösung: y(t) = C·e^(${fmt(k)}t).`,
            `y(0) = C = ${fmt(y0)}.`,
            `y(${fmt(t)}) = ${fmt(y0)}·e^(${fmt(k * t)}) ≈ <strong>${fmt(value, 2)}</strong>.`,
          ],
        },
        level,
      );
    }
    const value = y0 * Math.exp(k * (t - x0));
    return finish(
      {
        prompt:
          "Ein Bestand folgt der DGL y′ = k·y. Aus einer Messung y(x₀) = y₀ soll der Wert zum Zeitpunkt t bestimmt werden.",
        given: [`y′ = ${fmt(k)}·y`, `y(${fmt(x0)}) = ${fmt(y0)}`, `t = ${fmt(t)}`],
        formulaHint: "y(t) = y(x₀)·e^(k·(t − x₀)).",
        fields: [number("y(t) =", value, "", 2)],
        steps: [
          `Allgemeine Lösung y(t) = C·e^(${fmt(k)}t).`,
          `Aus y(${fmt(x0)}) = ${fmt(y0)} folgt y(t) = ${fmt(y0)}·e^(${fmt(k)}(t − ${fmt(x0)})).`,
          `Für t = ${fmt(t)}: <strong>${fmt(value, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const c = integer(rng, -3, 5);
    const x = integer(rng, 1, 4);
    const value = c + x * x;
    return finish(
      {
        prompt: "Löse die Differenzialgleichung y′ = 2x mit der Anfangsbedingung.",
        given: [`y′ = 2x`, `y(0) = ${fmt(c)}`, `x = ${fmt(x)}`],
        formulaHint: "Integriere 2x zu x² + C und setze die Anfangsbedingung ein.",
        fields: [number("y(x) =", value, "", 0)],
        steps: [
          `Integration: y(x) = x² + C.`,
          `y(0) = C = ${fmt(c)}.`,
          `y(${fmt(x)}) = ${fmt(x)}² + ${fmt(c)} = <strong>${fmt(value)}</strong>.`,
        ],
      },
      level,
    );
  }
  const half = integer(rng, 2, 5);
  const time = integer(rng, 1, 3) * half;
  const start = 64;
  const value = start * 0.5 ** (time / half);
  return finish(
    {
      prompt:
        "Ein radioaktives Präparat zerfällt exponentiell. Bestimme aus Startmenge und Halbwertszeit die verbleibende Menge nach der angegebenen Zeit.",
      given: [`Anfangsmenge = ${fmt(start)} mg`, `Halbwertszeit = ${fmt(half)} Tage`, `Zeit = ${fmt(time)} Tage`],
      formulaHint: "y(t) = y₀·e^(−λt) mit λ = ln 2 / T, oder direkt y₀·(1/2)^(t/T).",
      fields: [number("verbleibende Menge =", value, "mg", 2)],
      steps: [
        `Nach ${fmt(time)} Tagen sind ${fmt(time / half)} Halbwertszeiten vergangen.`,
        `y = ${fmt(start)} · (1/2)^${fmt(time / half)} = ${fmt(value, 2)} mg.`,
        `Es verbleiben <strong>${fmt(value, 2)} mg</strong>.`,
      ],
    },
    level,
  );
};

const t13 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const a = integer(rng, 2, 5);
    const b = integer(rng, 2, 5);
    const inter = integer(rng, 1, Math.min(a, b));
    if (level === 1) {
      return finish(
        {
          prompt: "Bestimme die Anzahl der Ergebnisse im Schnitt der beiden Ereignisse mit der Siebformel.",
          given: [`|A| = ${fmt(a)}`, `|B| = ${fmt(b)}`, `|A ∪ B| = ${fmt(a + b - inter)}`],
          formulaHint: "Siebformel: |A ∩ B| = |A| + |B| − |A ∪ B|.",
          fields: [number("|A ∩ B| =", inter, "", 0)],
          steps: [`|A ∩ B| = |A| + |B| − |A ∪ B|.`, `= ${fmt(a)} + ${fmt(b)} − ${fmt(a + b - inter)} = ${fmt(inter)}.`, `Also ist |A ∩ B| = <strong>${fmt(inter)}</strong>.`],
        },
        level,
      );
    }
    const union = a + b - inter;
    return finish(
      {
        prompt:
          "In einer Umfrage werden zwei Ereignisse A und B betrachtet. Bestimme mit der Siebformel die Anzahl der Ergebnisse in A ∪ B.",
        given: [`|A| = ${fmt(a)}`, `|B| = ${fmt(b)}`, `|A ∩ B| = ${fmt(inter)}`],
        formulaHint: "|A ∪ B| = |A| + |B| − |A ∩ B|.",
        fields: [number("|A ∪ B| =", union, "", 0)],
        steps: [`|A ∪ B| = |A| + |B| − |A ∩ B|.`, `= ${fmt(a)} + ${fmt(b)} − ${fmt(inter)} = ${fmt(union)}.`, `Also ist |A ∪ B| = <strong>${fmt(union)}</strong>.`],
      },
      level,
    );
  }
  const n = integer(rng, 2, 4);
  if (level === 1) {
    const outcomes = 6 ** n;
    return finish(
      {
        prompt: "Bestimme die Mächtigkeit des Ergebnisraums beim mehrfachen Würfeln.",
        given: [`Ein fairer Würfel wird ${fmt(n)}-mal geworfen.`],
        formulaHint: "Für jede Stufe gibt es 6 Möglichkeiten; multipliziere die Anzahlen.",
        fields: [number("|Ω| =", outcomes, "", 0)],
        steps: [`Jeder der ${fmt(n)} Würfe hat 6 mögliche Ergebnisse.`, `Insgesamt: 6^${fmt(n)} = ${fmt(outcomes)}.`, `Der Ergebnisraum hat <strong>${fmt(outcomes)}</strong> Ergebnisse.`],
      },
      level,
    );
  }
  const favourable = n;
  const total = 6 ** n;
  return finish(
    {
      prompt:
        "Bei einem mehrstufigen Zufallsexperiment wird ein Ereignis durch günstige und mögliche Ergebnisse beschrieben. Bestimme die Laplace-Wahrscheinlichkeit als Dezimalzahl.",
      given: [`günstige Ergebnisse = ${fmt(favourable)}`, `mögliche Ergebnisse = ${fmt(total)}`],
      formulaHint: "P(A) = |A| / |Ω|.",
      fields: [number("P(A) =", favourable / total, "", 4)],
      steps: [`P(A) = |A|/|Ω| = ${fmt(favourable)}/${fmt(total)}.`, `Als Dezimalzahl: ${fmt(favourable / total, 4)}.`, `Also ist P(A) = <strong>${fmt(favourable / total, 4)}</strong>.`],
    },
    level,
  );
};

const t14 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const n = integer(rng, 50, 400);
      const k = integer(rng, 5, n - 5);
      return finish(
        {
          prompt: "Berechne die relative Häufigkeit eines Ereignisses.",
          given: [`absolute Häufigkeit H(A) = ${fmt(k)}`, `Versuche n = ${fmt(n)}`],
          formulaHint: "h(A) = H(A)/n.",
          fields: [number("h(A) =", k / n, "", 4)],
          steps: [`h(A) = H(A)/n = ${fmt(k)}/${fmt(n)}.`, `Ausgerechnet: ${fmt(k / n, 4)}.`, `Die relative Häufigkeit ist <strong>${fmt(k / n, 4)}</strong>.`],
        },
        level,
      );
    }
    const hA = rng.pick([0.2, 0.3, 0.4, 0.5]);
    const hB = rng.pick([0.25, 0.35, 0.45]);
    const hInt = rng.pick([0.1, 0.15, 0.2]);
    const union = Math.round((hA + hB - hInt) * 100) / 100;
    return finish(
      {
        prompt:
          "Bei einer Befragung sind die relativen Häufigkeiten zweier Ereignisse bekannt. Bestimme die relative Häufigkeit der Vereinigung.",
        given: [`h(A) = ${fmt(hA, 2)}`, `h(B) = ${fmt(hB, 2)}`, `h(A ∩ B) = ${fmt(hInt, 2)}`],
        formulaHint: "h(A ∪ B) = h(A) + h(B) − h(A ∩ B).",
        fields: [number("h(A ∪ B) =", union, "", 2)],
        steps: [`Siebformel: h(A ∪ B) = h(A) + h(B) − h(A ∩ B).`, `= ${fmt(hA, 2)} + ${fmt(hB, 2)} − ${fmt(hInt, 2)} = ${fmt(union, 2)}.`, `Die relative Häufigkeit ist <strong>${fmt(union, 2)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const h = rng.pick([0.15, 0.22, 0.37, 0.48, 0.64]);
    const complement = 1 - h;
    return finish(
      {
        prompt: "Berechne die relative Häufigkeit des Gegenereignisses.",
        given: [`h(A) = ${fmt(h, 2)}`],
        formulaHint: "h(Ā) = 1 − h(A).",
        fields: [number("h(Ā) =", complement, "", 2)],
        steps: [`Gegenereignis: h(Ā) = 1 − h(A).`, `= 1 − ${fmt(h, 2)} = ${fmt(complement, 2)}.`, `Also ist h(Ā) = <strong>${fmt(complement, 2)}</strong>.`],
      },
      level,
    );
  }
  const n = integer(rng, 200, 1000);
  const p = rng.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
  const k = Math.round(n * p);
  return finish(
    {
      prompt:
        "Aus einer großen Versuchsreihe soll die Wahrscheinlichkeit geschätzt werden. Bestimme den Schätzwert als relative Häufigkeit.",
      given: [`Versuche n = ${fmt(n)}`, `Treffer H(A) = ${fmt(k)}`],
      formulaHint: "Schätzwert P(A) ≈ h(A) = H(A)/n.",
      fields: [number("Schätzwert =", k / n, "", 4)],
      steps: [`h(A) = ${fmt(k)}/${fmt(n)} = ${fmt(k / n, 4)}.`, `Als Schätzwert für die Wahrscheinlichkeit dient h(A).`, `Also P(A) ≈ <strong>${fmt(k / n, 4)}</strong>.`],
    },
    level,
  );
};

const t15 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const r = integer(rng, 2, 5);
    const b = integer(rng, 2, 5);
    const total = r + b;
    if (level === 1) {
      const value = (r / total) * (b / (total - 1));
      return finish(
        {
          prompt: "Berechne die Wahrscheinlichkeit eines Pfades beim Ziehen ohne Zurücklegen.",
          given: [`Urne: ${fmt(r)} rote und ${fmt(b)} blaue Kugeln`, `Ziehen ohne Zurücklegen: erst rot, dann blau`],
          formulaHint: "Entlang des Pfades multiplizieren; nach der ersten Kugel bleiben n − 1 Kugeln.",
          fields: [number("P(RB) =", value, "", 4)],
          steps: [
            `P(erst rot) = ${fmt(r)}/${fmt(total)}.`,
            `Danach bleiben ${fmt(total - 1)} Kugeln, davon ${fmt(b)} blaue: P(blau | rot) = ${fmt(b)}/${fmt(total - 1)}.`,
            `P(RB) = ${fmt(r)}/${fmt(total)} · ${fmt(b)}/${fmt(total - 1)} ≈ <strong>${fmt(value, 4)}</strong>.`,
          ],
        },
        level,
      );
    }
    const exactlyOne = 2 * (r / total) * (b / (total - 1));
    return finish(
      {
        prompt:
          "Beim Ziehen ohne Zurücklegen interessiert das Ereignis „genau eine rote Kugel“. Bestimme die Wahrscheinlichkeit über beide günstigen Pfade.",
        given: [`Urne: ${fmt(r)} rote und ${fmt(b)} blaue Kugeln`, `Zwei Kugeln ohne Zurücklegen`],
        formulaHint: "Addiere die Wahrscheinlichkeiten der Pfade RB und BR.",
        fields: [number("P(genau eine rote) =", exactlyOne, "", 4)],
        steps: [
          `P(RB) = (${fmt(r)}/${fmt(total)})·(${fmt(b)}/${fmt(total - 1)}) und P(BR) = (${fmt(b)}/${fmt(total)})·(${fmt(r)}/${fmt(total - 1)}).`,
          `Beide Pfade sind gleich wahrscheinlich; Summe: 2·${fmt((r * b) / (total * (total - 1)), 4)}.`,
          `Also P = <strong>${fmt(exactlyOne, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const sides = 6;
    const good = integer(rng, 1, 3);
    return finish(
      {
        prompt: "Bestimme die Laplace-Wahrscheinlichkeit beim einmaligen Würfeln.",
        given: [`günstige Augenzahlen = ${fmt(good)}`, `mögliche Augenzahlen = 6`],
        formulaHint: "P(A) = Anzahl günstiger Ergebnisse geteilt durch 6.",
        fields: [number("P(A) =", good / sides, "", 4)],
        steps: [`|Ω| = 6 gleich wahrscheinliche Ergebnisse.`, `|A| = ${fmt(good)}.`, `P(A) = ${fmt(good)}/6 = <strong>${fmt(good / sides, 4)}</strong>.`],
      },
      level,
    );
  }
  const r = integer(rng, 2, 4);
  const b = integer(rng, 2, 4);
  const total = r + b;
  const value = (r / total) * ((r - 1) / (total - 1));
  return finish(
    {
      prompt:
        "Aus einer Urne werden zwei Kugeln ohne Zurücklegen gezogen. Bestimme die Wahrscheinlichkeit, dass beide Kugeln rot sind.",
      given: [`Urne: ${fmt(r)} rote und ${fmt(b)} blaue Kugeln`],
      formulaHint: "Produktregel: P(rot, rot) = P(rot) · P(rot | rot).",
      fields: [number("P(RR) =", value, "", 4)],
      steps: [
        `P(erste rot) = ${fmt(r)}/${fmt(total)}.`,
        `P(zweite rot | erste rot) = ${fmt(r - 1)}/${fmt(total - 1)}.`,
        `P(RR) = ${fmt(r)}/${fmt(total)} · ${fmt(r - 1)}/${fmt(total - 1)} ≈ <strong>${fmt(value, 4)}</strong>.`,
      ],
    },
    level,
  );
};

const t16 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const n11 = integer(rng, 2, 10);
    const n10 = integer(rng, 2, 12);
    const n01 = integer(rng, 2, 12);
    const n00 = integer(rng, 2, 14);
    const total = n11 + n10 + n01 + n00;
    if (level === 1) {
      const pA = (n11 + n10) / total;
      return finish(
        {
          prompt: "Bestimme aus der Vierfeldertafel die Wahrscheinlichkeit P(A).",
          given: [`A und B: ${fmt(n11)}`, `A und nicht B: ${fmt(n10)}`, `nicht A und B: ${fmt(n01)}`, `weder A noch B: ${fmt(n00)}`],
          formulaHint: "P(A) ist die Zeilensumme von A geteilt durch die Gesamtzahl.",
          fields: [number("P(A) =", pA, "", 4)],
          steps: [`Zeile A: ${fmt(n11)} + ${fmt(n10)} = ${fmt(n11 + n10)}.`, `Gesamtzahl: ${fmt(total)}.`, `P(A) = ${fmt(n11 + n10)}/${fmt(total)} ≈ <strong>${fmt(pA, 4)}</strong>.`],
        },
        level,
      );
    }
    const union = (n11 + n10 + n01) / total;
    return finish(
      {
        prompt:
          "Die Vierfeldertafel beschreibt zwei Merkmale. Bestimme die Wahrscheinlichkeit, dass mindestens eines der Ereignisse A oder B eintritt.",
        given: [`A und B: ${fmt(n11)}`, `A und nicht B: ${fmt(n10)}`, `nicht A und B: ${fmt(n01)}`, `weder A noch B: ${fmt(n00)}`],
        formulaHint: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) oder direkt die drei günstigen Felder addieren.",
        fields: [number("P(A ∪ B) =", union, "", 4)],
        steps: [
          `Günstig sind die Felder A∩B, A∩B̄ und Ā∩B: ${fmt(n11)} + ${fmt(n10)} + ${fmt(n01)} = ${fmt(n11 + n10 + n01)}.`,
          `Gesamtzahl: ${fmt(total)}.`,
          `P(A ∪ B) = ${fmt(n11 + n10 + n01)}/${fmt(total)} ≈ <strong>${fmt(union, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const n11 = integer(rng, 3, 12);
  const n10 = integer(rng, 3, 15);
  const n01 = integer(rng, 2, 12);
  if (level === 1) {
    const pA_B = n11 / (n11 + n01);
    return finish(
      {
        prompt: "Bestimme die bedingte Wahrscheinlichkeit P(A | B) aus der Vierfeldertafel.",
        given: [`A und B: ${fmt(n11)}`, `A und nicht B: ${fmt(n10)}`, `nicht A und B: ${fmt(n01)}`],
        formulaHint: "P(A | B) = H(A ∩ B)/H(B).",
        fields: [number("P(A | B) =", pA_B, "", 4)],
        steps: [
          `B hat insgesamt ${fmt(n11)} + ${fmt(n01)} = ${fmt(n11 + n01)} Fälle.`,
          `Gemeinsam mit A sind ${fmt(n11)} Fälle.`,
          `P(A | B) = ${fmt(n11)}/${fmt(n11 + n01)} ≈ <strong>${fmt(pA_B, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const n00 = integer(rng, 4, 20);
  const total = n11 + n10 + n01 + n00;
  const pB = (n11 + n01) / total;
  return finish(
    {
      prompt:
        "Aus einer vollständigen Vierfeldertafel fehlt die Wahrscheinlichkeit P(B). Bestimme sie aus den Rand- und Innenfeldern.",
      given: [`A und B: ${fmt(n11)}`, `A und nicht B: ${fmt(n10)}`, `nicht A und B: ${fmt(n01)}`, `weder A noch B: ${fmt(n00)}`],
      formulaHint: "P(B) = (H(A ∩ B) + H(Ā ∩ B))/Gesamtzahl.",
      fields: [number("P(B) =", pB, "", 4)],
      steps: [
        `Spalte B: ${fmt(n11)} + ${fmt(n01)} = ${fmt(n11 + n01)}.`,
        `Gesamtzahl: ${fmt(total)}.`,
        `P(B) = ${fmt(n11 + n01)}/${fmt(total)} ≈ <strong>${fmt(pB, 4)}</strong>.`,
      ],
    },
    level,
  );
};

const t17 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const pA = rng.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
  const pBA = rng.pick([0.2, 0.3, 0.4, 0.5, 0.7]);
  if (variant === 0) {
    const pB = rng.pick([0.3, 0.4, 0.5, 0.6]);
    const pAB = Math.round(pB * pBA * 1000) / 1000;
    const answer = pAB / pB;
    if (level === 1) {
      return finish(
        {
          prompt: "Berechne die bedingte Wahrscheinlichkeit P(A | B).",
          given: [`P(A ∩ B) = ${fmt(pAB, 3)}`, `P(B) = ${fmt(pB, 2)}`],
          formulaHint: "P(A | B) = P(A ∩ B)/P(B).",
          fields: [number("P(A | B) =", answer, "", 3)],
          steps: [`Definition: P(A | B) = P(A ∩ B)/P(B).`, `Einsetzen: ${fmt(pAB, 3)}/${fmt(pB, 2)}.`, `Ergebnis: <strong>${fmt(answer, 3)}</strong>.`],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Eine Umfrage nennt die bedingte Wahrscheinlichkeit P(B | A) und P(A). Bestimme P(A ∩ B) über die Multiplikationsregel.",
        given: [`P(A) = ${fmt(pA, 2)}`, `P(B | A) = ${fmt(pBA, 2)}`],
        formulaHint: "P(A ∩ B) = P(A)·P(B | A).",
        fields: [number("P(A ∩ B) =", pA * pBA, "", 3)],
        steps: [`Multiplikationsregel: P(A ∩ B) = P(A)·P(B | A).`, `= ${fmt(pA, 2)}·${fmt(pBA, 2)} = ${fmt(pA * pBA, 3)}.`, `Also P(A ∩ B) = <strong>${fmt(pA * pBA, 3)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const pAB = Math.round(pA * pBA * 1000) / 1000;
    const answer = pAB / pA;
    return finish(
      {
        prompt: "Vertausche nicht die Bedingung: Berechne P(B | A) aus den gegebenen Wahrscheinlichkeiten.",
        given: [`P(A) = ${fmt(pA, 2)}`, `P(A ∩ B) = ${fmt(pAB, 3)}`],
        formulaHint: "P(B | A) = P(A ∩ B)/P(A).",
        fields: [number("P(B | A) =", answer, "", 3)],
        steps: [`P(B | A) = P(A ∩ B)/P(A).`, `Einsetzen: ${fmt(pAB, 3)}/${fmt(pA, 2)}.`, `Ergebnis: <strong>${fmt(answer, 3)}</strong>.`],
      },
      level,
    );
  }
  const pBnA = rng.pick([0.1, 0.2, 0.3, 0.4]);
  const pB = pA * pBA + (1 - pA) * pBnA;
  return finish(
    {
      prompt:
        "Im Baumdiagramm sind P(A), P(B | A) und P(B | Ā) gegeben. Bestimme die Gesamtwahrscheinlichkeit P(B).",
      given: [`P(A) = ${fmt(pA, 2)}`, `P(B | A) = ${fmt(pBA, 2)}`, `P(B | Ā) = ${fmt(pBnA, 2)}`],
      formulaHint: "P(B) = P(A)·P(B | A) + P(Ā)·P(B | Ā).",
      fields: [number("P(B) =", pB, "", 3)],
      steps: [
        `P(A ∩ B) = ${fmt(pA, 2)}·${fmt(pBA, 2)} = ${fmt(pA * pBA, 3)}.`,
        `P(Ā ∩ B) = ${fmt(1 - pA, 2)}·${fmt(pBnA, 2)} = ${fmt((1 - pA) * pBnA, 3)}.`,
        `Summe: P(B) = <strong>${fmt(pB, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const t18 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const pA = rng.pick([0.2, 0.3, 0.4, 0.5]);
    const pB = rng.pick([0.2, 0.3, 0.4, 0.5]);
    const pAB = Math.round(pA * pB * 100) / 100;
    if (level === 1) {
      return finish(
        {
          prompt: "Prüfe anhand der Wahrscheinlichkeiten, ob A und B stochastisch unabhängig sind.",
          given: [`P(A) = ${fmt(pA, 2)}`, `P(B) = ${fmt(pB, 2)}`, `P(A ∩ B) = ${fmt(pAB, 2)}`],
          formulaHint: "Unabhängig heißt P(A ∩ B) = P(A)·P(B).",
          fields: [yesNo("unabhängig?", true), number("P(A)·P(B) =", pA * pB, "", 2)],
          steps: [`P(A)·P(B) = ${fmt(pA, 2)}·${fmt(pB, 2)} = ${fmt(pA * pB, 2)}.`, `Das stimmt mit P(A ∩ B) = ${fmt(pAB, 2)} überein.`, `Also sind A und B <strong>unabhängig</strong>.`],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "In einer Befragung liegt eine Vierfeldertafel vor. Prüfe rechnerisch, ob A und B unabhängig sind, und zeige es am Produkt.",
        given: [`A und B: ${fmt(12)}`, `A und nicht B: ${fmt(18)}`, `nicht A und B: ${fmt(8)}`, `weder A noch B: ${fmt(12)}`],
        formulaHint: "Prüfe n₁₁·n₀₀ = n₁₀·n₀₁ oder P(A ∩ B) = P(A)·P(B).",
        fields: [yesNo("unabhängig?", true), number("n₁₁·n₀₀ =", 144, "", 0)],
        steps: [
          "n₁₁ = 12, n₁₀ = 18, n₀₁ = 8, n₀₀ = 12.",
          "n₁₁·n₀₀ = 12·12 = 144 und n₁₀·n₀₁ = 18·8 = 144.",
          "Die Produkte stimmen überein, also sind A und B <strong>unabhängig</strong>.",
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const pA = rng.pick([0.2, 0.3, 0.4, 0.5]);
    const pB = rng.pick([0.2, 0.3, 0.4, 0.5]);
    return finish(
      {
        prompt: "A und B sind stochastisch unabhängig. Bestimme P(A ∩ B).",
        given: [`P(A) = ${fmt(pA, 2)}`, `P(B) = ${fmt(pB, 2)}`],
        formulaHint: "Bei Unabhängigkeit gilt P(A ∩ B) = P(A)·P(B).",
        fields: [number("P(A ∩ B) =", pA * pB, "", 2)],
        steps: [`Unabhängigkeit: P(A ∩ B) = P(A)·P(B).`, `= ${fmt(pA, 2)}·${fmt(pB, 2)} = ${fmt(pA * pB, 2)}.`, `Also P(A ∩ B) = <strong>${fmt(pA * pB, 2)}</strong>.`],
      },
      level,
    );
  }
  return finish(
    {
      prompt:
        "Ein Artikel vertauscht bei einer Umfrage Ereignis und Bedingung. Zwei Werte sind P(Symptom | Kontakt) = 0,8 und P(Kontakt) = 0,1, außerdem P(Symptom) = 0,2. Welche der Aussagen ist die korrekte Rechnung?",
      given: [`P(S | K) = 0,8`, `P(K) = 0,1`, `P(S) = 0,2`],
      formulaHint: "Unterscheide P(S | K) = P(S ∩ K)/P(K) von P(K | S) = P(S ∩ K)/P(S).",
      fields: [choice("Korrekt ist", ["P(K | S) = 0,8·0,1/0,2 = 0,4", "P(K | S) = 0,8", "P(S | K) = 0,2·0,1/0,8"], 0)],
      steps: [
        "P(S ∩ K) = P(S | K)·P(K) = 0,8·0,1 = 0,08.",
        "P(K | S) = P(S ∩ K)/P(S) = 0,08/0,2 = 0,4.",
        "Die Bedingung darf nicht vertauscht werden; korrekt ist <strong>P(K | S) = 0,4</strong>.",
      ],
    },
    level,
  );
};

const t19 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const n = integer(rng, 5, 8);
  const k = integer(rng, 2, 4);
  const fact = (z: number) => {
    let v = 1;
    for (let i = 2; i <= z; i++) v *= i;
    return v;
  };
  const C = fact(n) / (fact(k) * fact(n - k));
  const V = fact(n) / fact(n - k);
  if (variant === 0) {
    if (level === 1) {
      const value = fact(n);
      return finish(
        {
          prompt: "Wie viele Permutationen gibt es für n verschiedene Elemente?",
          given: [`n = ${fmt(n)}`],
          formulaHint: "Permutationen: n!.",
          fields: [number("n! =", value, "", 0)],
          steps: [`n! = ${fmt(n)}·${fmt(n - 1)}·…·1.`, `Ausgerechnet: ${fmt(value)}.`, `Es gibt <strong>${fmt(value)}</strong> Permutationen.`],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Aus einer Gruppe werden k Personen ohne Beachtung der Reihenfolge ausgewählt. Bestimme die Anzahl der Möglichkeiten.",
        given: [`n = ${fmt(n)}`, `k = ${fmt(k)}`],
        formulaHint: "Kombination ohne Wiederholung: C(n,k) = n!/(k!(n−k)!).",
        fields: [number("C(n,k) =", C, "", 0)],
        steps: [`C(${fmt(n)},${fmt(k)}) = ${fmt(n)}!/(${fmt(k)}!·${fmt(n - k)}!).`, `Gekürzt ergibt sich ${fmt(C)}.`, `Es gibt <strong>${fmt(C)}</strong> Möglichkeiten.`],
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Bestimme die Anzahl der Variationen ohne Wiederholung.",
        given: [`n = ${fmt(n)}`, `k = ${fmt(k)}`],
        formulaHint: "V(n,k) = n!/(n−k)!.",
        fields: [number("V(n,k) =", V, "", 0)],
        steps: [`V(${fmt(n)},${fmt(k)}) = ${fmt(n)}·${fmt(n - 1)}·…·${fmt(n - k + 1)}.`, `Das ergibt ${fmt(V)}.`, `Es gibt <strong>${fmt(V)}</strong> Variationen.`],
      },
      level,
    );
  }
  const ways = 10 ** k;
  const prob = 1 / ways;
  return finish(
    {
      prompt:
        "Ein Zahlencode besteht aus k Ziffern (0 bis 9), Wiederholungen sind erlaubt. Bestimme die Anzahl der Codes und die Wahrscheinlichkeit, einen bestimmten Code zu treffen.",
      given: [`k = ${fmt(k)} Stellen`, `Ziffern 0 bis 9`],
      formulaHint: "Variation mit Wiederholung: n^k; Laplace-Wahrscheinlichkeit 1/Anzahl.",
      fields: [number("Anzahl =", ways, "", 0), number("Wahrscheinlichkeit =", prob, "", 6)],
      steps: [`Jede der ${fmt(k)} Stellen hat 10 Möglichkeiten: 10^${fmt(k)} = ${fmt(ways)}.`, `Bei Gleichverteilung ist P = 1/${fmt(ways)}.`, `Also P = <strong>${fmt(prob, 6)}</strong>.`],
    },
    level,
  );
};

const t20 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const n = integer(rng, 4, 6);
  const p = rng.pick([0.2, 0.3, 0.4, 0.5]);
  const k = integer(rng, 1, n - 1);
  if (variant === 0) {
    if (level === 1) {
      const value = binomialAt(n, k, p);
      return finish(
        {
          prompt: "Bestimme die Wahrscheinlichkeit für genau k Treffer in einer Bernoulli-Kette.",
          given: [`n = ${fmt(n)}`, `p = ${fmt(p, 1)}`, `k = ${fmt(k)}`],
          formulaHint: "P(X = k) = (n über k)·p^k·(1 − p)^(n − k).",
          fields: [number("P(X = k) =", value, "", 4)],
          steps: [
            `(n über k) = (${fmt(n)} über ${fmt(k)}) = ${fmt(binomial(n, k))}.`,
            `P(X = ${fmt(k)}) = ${fmt(binomial(n, k))}·${fmt(p, 1)}^${fmt(k)}·${fmt(1 - p, 1)}^${fmt(n - k)}.`,
            `Das ergibt <strong>${fmt(value, 4)}</strong>.`,
          ],
        },
        level,
      );
    }
    const value = 1 - (1 - p) ** n;
    return finish(
      {
        prompt:
          "Bei einer Qualitätsprüfung wird mindestens ein Treffer gesucht. Bestimme die Wahrscheinlichkeit mit dem Gegenereignis.",
        given: [`n = ${fmt(n)}`, `p = ${fmt(p, 1)}`],
        formulaHint: "P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − p)^n.",
        fields: [number("P(X ≥ 1) =", value, "", 4)],
        steps: [
          `P(X = 0) = (1 − ${fmt(p, 1)})^${fmt(n)} = ${fmt((1 - p) ** n, 6)}.`,
          `P(X ≥ 1) = 1 − ${fmt((1 - p) ** n, 6)}.`,
          `Also P(X ≥ 1) = <strong>${fmt(value, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const arrangements = 2;
  if (level === 1) {
    const value = arrangements * p ** k * (1 - p) ** (n - k);
    return finish(
      {
        prompt:
          "In einer Bernoulli-Kette sind nur zwei Anordnungen mit je k Treffern und n − k Nieten zulässig. Bestimme die Wahrscheinlichkeit.",
        given: [`n = ${fmt(n)}`, `p = ${fmt(p, 1)}`, `zulässige Anordnungen = 2`, `jede mit ${fmt(k)} Treffern`],
        formulaHint: "Multipliziere die Anzahl der zulässigen Anordnungen mit p^k(1 − p)^(n − k).",
        fields: [number("P(Ereignis) =", value, "", 4)],
        steps: [
          `Einzelwahrscheinlichkeit: ${fmt(p, 1)}^${fmt(k)}·${fmt(1 - p, 1)}^${fmt(n - k)} = ${fmt(p ** k * (1 - p) ** (n - k), 6)}.`,
          `Mit 2 zulässigen Anordnungen: 2·${fmt(p ** k * (1 - p) ** (n - k), 6)}.`,
          `P(Ereignis) = <strong>${fmt(value, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const value = binomialAt(n, k, p);
  return finish(
    {
      prompt:
        "Ein Test zählt bei n unabhängigen Versuchen die Treffer. Bestimme die Wahrscheinlichkeit für genau k Treffer und den Erwartungswert.",
      given: [`n = ${fmt(n)}`, `p = ${fmt(p, 1)}`, `k = ${fmt(k)}`],
      formulaHint: "Bernoulli-Formel und μ = n·p.",
      fields: [number("P(X = k) =", value, "", 4), number("μ =", n * p, "", 2)],
      steps: [
        `P(X = ${fmt(k)}) = (${fmt(n)} über ${fmt(k)})·${fmt(p, 1)}^${fmt(k)}·${fmt(1 - p, 1)}^${fmt(n - k)} ≈ ${fmt(value, 4)}.`,
        `Erwartungswert μ = n·p = ${fmt(n)}·${fmt(p, 1)} = ${fmt(n * p, 2)}.`,
        `Ergebnisse: P = <strong>${fmt(value, 4)}</strong>, μ = <strong>${fmt(n * p, 2)}</strong>.`,
      ],
    },
    level,
  );
};

const t21 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const p1 = rng.pick([0.1, 0.2, 0.3, 0.4]);
  const p2 = rng.pick([0.2, 0.3, 0.4]);
  const p3 = Math.round((1 - p1 - p2) * 10) / 10;
  const x1 = 0;
  const x2 = integer(rng, 1, 3);
  const x3 = x2 + integer(rng, 2, 4);
  const E = x2 * p2 + x3 * p3;
  const E2 = x2 * x2 * p2 + x3 * x3 * p3;
  const Var = E2 - E * E;
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Bestimme den Erwartungswert der diskreten Zufallsgröße.",
          given: [`X = ${fmt(x1)} mit P = ${fmt(p1, 1)}`, `X = ${fmt(x2)} mit P = ${fmt(p2, 1)}`, `X = ${fmt(x3)} mit P = ${fmt(p3, 1)}`],
          formulaHint: "E(X) = Σ xᵢ·P(X = xᵢ).",
          fields: [number("E(X) =", E, "", 2)],
          steps: [
            `E(X) = ${fmt(x1)}·${fmt(p1, 1)} + ${fmt(x2)}·${fmt(p2, 1)} + ${fmt(x3)}·${fmt(p3, 1)}.`,
            `= 0 + ${fmt(x2 * p2, 2)} + ${fmt(x3 * p3, 2)} = ${fmt(E, 2)}.`,
            `Der Erwartungswert ist <strong>${fmt(E, 2)}</strong>.`,
          ],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Für eine diskrete Zufallsgröße ist die Verteilung gegeben. Bestimme die Varianz mit der Verschiebungsformel.",
        given: [`X = ${fmt(x1)} mit P = ${fmt(p1, 1)}`, `X = ${fmt(x2)} mit P = ${fmt(p2, 1)}`, `X = ${fmt(x3)} mit P = ${fmt(p3, 1)}`],
        formulaHint: "Var(X) = E(X²) − (E(X))².",
        fields: [number("Var(X) =", Var, "", 2)],
        steps: [
          `E(X) = ${fmt(E, 2)} und E(X²) = ${fmt(x2 * x2, 0)}·${fmt(p2, 1)} + ${fmt(x3 * x3, 0)}·${fmt(p3, 1)} = ${fmt(E2, 2)}.`,
          `Var(X) = ${fmt(E2, 2)} − (${fmt(E, 2)})² = ${fmt(Var, 2)}.`,
          `Die Varianz ist <strong>${fmt(Var, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const sigma = Math.sqrt(Math.max(Var, 0));
    return finish(
      {
        prompt: "Bestimme die Standardabweichung aus Varianz und Erwartungswert.",
        given: [`E(X²) = ${fmt(E2, 2)}`, `E(X) = ${fmt(E, 2)}`],
        formulaHint: "Var(X) = E(X²) − (E(X))²; σ = √Var(X).",
        fields: [number("σ =", sigma, "", 2)],
        steps: [`Var(X) = ${fmt(E2, 2)} − (${fmt(E, 2)})² = ${fmt(Var, 2)}.`, `σ = √${fmt(Var, 2)} ≈ ${fmt(sigma, 2)}.`, `Die Standardabweichung ist <strong>${fmt(sigma, 2)}</strong>.`],
      },
      level,
    );
  }
  const einsatz = Math.round((E + 0.5) * 10) / 10;
  const gewinn = E - einsatz;
  return finish(
    {
      prompt:
        "Ein Spiel mit Einsatz e zahlt die Zufallsgröße X aus. Beurteile die Fairness über den erwarteten Gewinn.",
      given: [`E(X) = ${fmt(E, 2)} Euro`, `Einsatz = ${fmt(einsatz, 2)} Euro`],
      formulaHint: "E(Gewinn) = E(X) − Einsatz; fair bei 0, günstig bei positiv, ungünstig bei negativ.",
      fields: [
        number("E(Gewinn) =", gewinn, "Euro", 2),
        choice("Beurteilung", ["ungünstig", "fair", "günstig"], 0),
      ],
      steps: [
        `E(Gewinn) = ${fmt(E, 2)} − ${fmt(einsatz, 2)} = ${fmt(gewinn, 2)} Euro.`,
        "Der erwartete Gewinn ist negativ.",
        `Das Spiel ist für den Spieler <strong>ungünstig</strong>.`,
      ],
    },
    level,
  );
};

const t22 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const n = integer(rng, 4, 8);
  const p = rng.pick([0.2, 0.3, 0.5, 0.6]);
  const k = integer(rng, 1, n - 1);
  if (variant === 0) {
    if (level === 1) {
      const value = binomialCdf(n, p, k);
      return finish(
        {
          prompt: "Bestimme die kumulierte Wahrscheinlichkeit P(X ≤ k).",
          given: [`X ~ B(${fmt(n)}; ${fmt(p, 1)})`, `k = ${fmt(k)}`],
          formulaHint: "P(X ≤ k) = Summe der Einzelwahrscheinlichkeiten von 0 bis k.",
          fields: [number("P(X ≤ k) =", value, "", 4)],
          steps: [
            `P(X ≤ ${fmt(k)}) = Σ von 0 bis ${fmt(k)} über (${fmt(n)} über i)·${fmt(p, 1)}^i·${fmt(1 - p, 1)}^(${fmt(n)}−i).`,
            `Ausgerechnet: ${fmt(value, 4)}.`,
            `Also P(X ≤ ${fmt(k)}) = <strong>${fmt(value, 4)}</strong>.`,
          ],
        },
        level,
      );
    }
    const value = 1 - binomialCdf(n, p, k - 1);
    return finish(
      {
        prompt:
          "Gesucht ist die Wahrscheinlichkeit für mindestens k Treffer. Bestimme sie über das Gegenereignis.",
        given: [`X ~ B(${fmt(n)}; ${fmt(p, 1)})`, `k = ${fmt(k)}`],
        formulaHint: "P(X ≥ k) = 1 − P(X ≤ k − 1).",
        fields: [number("P(X ≥ k) =", value, "", 4)],
        steps: [
          `Gegenereignis: P(X ≥ ${fmt(k)}) = 1 − P(X ≤ ${fmt(k - 1)}).`,
          `P(X ≤ ${fmt(k - 1)}) = ${fmt(binomialCdf(n, p, k - 1), 4)}.`,
          `Also P(X ≥ ${fmt(k)}) = <strong>${fmt(value, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const a = Math.max(0, k - 1);
  const b = Math.min(n, k + 1);
  if (level === 1) {
    const value = binomialCdf(n, p, b) - binomialCdf(n, p, a - 1);
    return finish(
      {
        prompt: "Bestimme die Wahrscheinlichkeit für einen Wertebereich P(a ≤ X ≤ b).",
        given: [`X ~ B(${fmt(n)}; ${fmt(p, 1)})`, `a = ${fmt(a)}`, `b = ${fmt(b)}`],
        formulaHint: "P(a ≤ X ≤ b) = P(X ≤ b) − P(X ≤ a − 1).",
        fields: [number("P(a ≤ X ≤ b) =", value, "", 4)],
        steps: [
          `P(X ≤ ${fmt(b)}) = ${fmt(binomialCdf(n, p, b), 4)}.`,
          a > 0 ? `P(X ≤ ${fmt(a - 1)}) = ${fmt(binomialCdf(n, p, a - 1), 4)}.` : "Für a = 0 entfällt die Subtraktion.",
          `Differenz: <strong>${fmt(value, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const mu = n * p;
  const sigma = Math.sqrt(n * p * (1 - p));
  return finish(
    {
      prompt:
        "Für eine binomialverteilte Zufallsgröße sollen Erwartungswert und Standardabweichung berechnet werden.",
      given: [`X ~ B(${fmt(n)}; ${fmt(p, 1)})`],
      formulaHint: "μ = n·p und σ = √(n·p·(1 − p)).",
      fields: [number("μ =", mu, "", 2), number("σ =", sigma, "", 3)],
      steps: [`μ = ${fmt(n)}·${fmt(p, 1)} = ${fmt(mu, 2)}.`, `σ² = ${fmt(n)}·${fmt(p, 1)}·${fmt(1 - p, 1)} = ${fmt(n * p * (1 - p), 2)}.`, `σ = √${fmt(n * p * (1 - p), 2)} ≈ <strong>${fmt(sigma, 3)}</strong>.`],
    },
    level,
  );
};

const t23 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const n = integer(rng, 8, 14);
  const p0 = rng.pick([0.3, 0.4, 0.5]);
  const p1 = Math.min(0.9, Math.round((p0 + 0.2) * 10) / 10);
  const cutoff = Math.ceil(n * p0) + 1;
  if (variant === 0) {
    if (level === 1) {
      const alpha = 1 - binomialCdf(n, p0, cutoff - 1);
      return finish(
        {
          prompt: "Berechne das Risiko erster Art für den rechtsseitigen Test.",
          given: [`n = ${fmt(n)}`, `p₀ = ${fmt(p0, 1)}`, `Ablehnungsbereich X ≥ ${fmt(cutoff)}`],
          formulaHint: "α = P_{p₀}(X ≥ k) = 1 − P_{p₀}(X ≤ k − 1).",
          fields: [number("α =", alpha, "", 4)],
          steps: [
            `α = P(X ≥ ${fmt(cutoff)}) unter p₀ = ${fmt(p0, 1)}.`,
            `= 1 − P(X ≤ ${fmt(cutoff - 1)}) = 1 − ${fmt(binomialCdf(n, p0, cutoff - 1), 4)}.`,
            `α ≈ <strong>${fmt(alpha, 4)}</strong>.`,
          ],
        },
        level,
      );
    }
    const beta = binomialCdf(n, p1, cutoff - 1);
    return finish(
      {
        prompt:
          "Unter der Alternative p₁ soll das Risiko zweiter Art bestimmt werden. Berechne β für die gegebene Entscheidungsregel.",
        given: [`n = ${fmt(n)}`, `p₀ = ${fmt(p0, 1)}`, `p₁ = ${fmt(p1, 1)}`, `Ablehnungsbereich X ≥ ${fmt(cutoff)}`],
        formulaHint: "β = P_{p₁}(X ≤ k − 1).",
        fields: [number("β =", beta, "", 4)],
        steps: [
          `Fehler zweiter Art: nicht ablehnen, also X ≤ ${fmt(cutoff - 1)}.`,
          `Unter p₁ = ${fmt(p1, 1)}: β = P(X ≤ ${fmt(cutoff - 1)}) = ${fmt(beta, 4)}.`,
          `Das Risiko zweiter Art ist <strong>${fmt(beta, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Ordne die Fehlerart der beschriebenen Situation zu.",
        given: [`H₀ ist wahr, wird aber verworfen.`],
        formulaHint: "Verwerfen einer wahren Nullhypothese ist der Fehler erster Art.",
        fields: [choice("Fehlerart", ["Fehler erster Art", "Fehler zweiter Art"], 0)],
        steps: ["H₀ ist wahr und wird dennoch abgelehnt.", "Das ist die Definition des Fehlers erster Art.", `Also liegt ein <strong>Fehler erster Art</strong> vor.`],
      },
      level,
    );
  }
  const beta = binomialCdf(n, p1, cutoff - 1);
  const power = 1 - beta;
  return finish(
    {
      prompt:
        "Bei einem Qualitätstest soll die Trennschärfe für eine konkrete Alternative berechnet werden. Bestimme 1 − β.",
      given: [`n = ${fmt(n)}`, `p₁ = ${fmt(p1, 1)}`, `Ablehnungsbereich X ≥ ${fmt(cutoff)}`],
      formulaHint: "Trennschärfe = P_{p₁}(X ≥ k) = 1 − β.",
      fields: [number("Trennschärfe =", power, "", 4)],
      steps: [
        `β = P_{p₁}(X ≤ ${fmt(cutoff - 1)}) = ${fmt(beta, 4)}.`,
        `1 − β = 1 − ${fmt(beta, 4)}.`,
        `Die Trennschärfe ist <strong>${fmt(power, 4)}</strong>.`,
      ],
    },
    level,
  );
};

const t24 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const n = integer(rng, 5, 10);
  const p0 = rng.pick([0.3, 0.4, 0.5]);
  const alpha = rng.pick([0.05, 0.1]);
  if (variant === 0) {
    if (level === 1) {
      let cutoff = n;
      for (let k = n; k >= 0; k--) {
        if (1 - binomialCdf(n, p0, k - 1) <= alpha) cutoff = k;
        else break;
      }
      return finish(
        {
          prompt:
            "Bestimme den maximalen Ablehnungsbereich für den rechtsseitigen Signifikanztest: Gesucht ist der kleinste Wert k mit P(X ≥ k) ≤ α.",
          given: [`n = ${fmt(n)}`, `p₀ = ${fmt(p0, 1)}`, `α = ${fmt(alpha, 2)}`],
          formulaHint: "Probiere k von n abwärts: P(X ≥ k) = 1 − P(X ≤ k − 1).",
          fields: [number("k =", cutoff, "", 0)],
          steps: [
            `Für k = ${fmt(cutoff)} ist P(X ≥ ${fmt(cutoff)}) = 1 − P(X ≤ ${fmt(cutoff - 1)}) = ${fmt(1 - binomialCdf(n, p0, cutoff - 1), 4)} ≤ ${fmt(alpha, 2)}.`,
            `Für k = ${fmt(cutoff - 1)} ist die Wahrscheinlichkeit ${fmt(1 - binomialCdf(n, p0, cutoff - 2), 4)} > ${fmt(alpha, 2)}.`,
            `Der maximale Ablehnungsbereich beginnt bei <strong>X ≥ ${fmt(cutoff)}</strong>.`,
          ],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Ein signifikantes Testergebnis liegt vor. Welche Interpretation ist fachlich korrekt?",
        given: [`H₀ wurde auf dem Niveau α = 0,05 abgelehnt.`],
        formulaHint: "Signifikanz bedeutet: Das Ergebnis wäre unter H₀ sehr unwahrscheinlich; sie beweist H₁ nicht.",
        fields: [choice("Deutung", ["Das Ergebnis spricht gegen H₀, beweist H₁ aber nicht.", "H₁ ist damit bewiesen.", "H₀ ist wahr.", "Die Stichprobe war fehlerhaft."], 0)],
        steps: [
          "Ein Signifikanztest kontrolliert das Risiko erster Art auf dem Niveau α.",
          "Ein signifikantes Ergebnis macht H₀ unwahrscheinlich, beweist H₁ aber nicht.",
          `Fachlich korrekt ist: <strong>Das Ergebnis spricht gegen H₀, beweist H₁ aber nicht.</strong>`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const cutoff = Math.ceil(n * p0) + 1;
    const left = binomialCdf(n, p0, cutoff - 1);
    return finish(
      {
        prompt: "Bestimme die Wahrscheinlichkeit P(X ≤ k) für den linksseitigen Test unter p₀.",
        given: [`n = ${fmt(n)}`, `p₀ = ${fmt(p0, 1)}`, `k = ${fmt(cutoff - 1)}`],
        formulaHint: "Kumuliere die Einzelwahrscheinlichkeiten von 0 bis k.",
        fields: [number("P(X ≤ k) =", left, "", 4)],
        steps: [
          `P(X ≤ ${fmt(cutoff - 1)}) = Σ von 0 bis ${fmt(cutoff - 1)} über P(X = i).`,
          `Mit n = ${fmt(n)} und p₀ = ${fmt(p0, 1)}: ${fmt(left, 4)}.`,
          `Also P(X ≤ ${fmt(cutoff - 1)}) = <strong>${fmt(left, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const cutoff = Math.ceil(n * p0) + 1;
  const alphaValue = 1 - binomialCdf(n, p0, cutoff - 1);
  return finish(
    {
      prompt:
        "Für einen rechtsseitigen Test mit Ablehnungsbereich X ≥ k soll das tatsächliche Risiko erster Art berechnet werden.",
      given: [`n = ${fmt(n)}`, `p₀ = ${fmt(p0, 1)}`, `Ablehnungsbereich X ≥ ${fmt(cutoff)}`],
      formulaHint: "α = P_{p₀}(X ≥ k) = 1 − P_{p₀}(X ≤ k − 1).",
      fields: [number("α =", alphaValue, "", 4)],
      steps: [
        `P(X ≤ ${fmt(cutoff - 1)}) = ${fmt(binomialCdf(n, p0, cutoff - 1), 4)}.`,
        `α = 1 − ${fmt(binomialCdf(n, p0, cutoff - 1), 4)} = ${fmt(alphaValue, 4)}.`,
        `Das Risiko erster Art beträgt <strong>${fmt(alphaValue, 4)}</strong>.`,
      ],
    },
    level,
  );
};

const n1 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const c = integer(rng, 2, 7);
      return finish(
        {
          prompt: "Bestimme die größtmögliche Definitionsmenge der gebrochenrationalen Funktion.",
          given: [`f(x) = (x + 1)/(x − ${fmt(c)})`],
          formulaHint: "Schließe die Nullstellen des Nenners aus.",
          fields: [number("ausgeschlossener Wert =", c, "", 0)],
          steps: [`Der Nenner x − ${fmt(c)} wird bei x = ${fmt(c)} null.`, `Also ist 𝔻 = ℝ ohne ${fmt(c)}.`, `Die Definitionslücke liegt bei <strong>x = ${fmt(c)}</strong>.`],
        },
        level,
      );
    }
    const r1 = integer(rng, 1, 3);
    const r2 = r1 + integer(rng, 2, 4);
    return finish(
      {
        prompt:
          "Eine gebrochenrationale Funktion hat einen faktorisierten Nenner. Bestimme alle Werte, die nicht zur Definitionsmenge gehören.",
        given: [`f(x) = (x + 1)/((x − ${fmt(r1)})(x − ${fmt(r2)}))`],
        formulaHint: "Setze jeden Faktor des Nenners null.",
        fields: [number("erste Nullstelle =", r1, "", 0), number("zweite Nullstelle =", r2, "", 0)],
        anyOrder: [0, 1],
        steps: [`x − ${fmt(r1)} = 0 liefert x = ${fmt(r1)}.`, `x − ${fmt(r2)} = 0 liefert x = ${fmt(r2)}.`, `𝔻 = ℝ ohne <strong>${fmt(r1)}</strong> und <strong>${fmt(r2)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const a = integer(rng, 2, 5);
    const b = integer(rng, 1, 3);
    return finish(
      {
        prompt: "Wandle den unecht gebrochenrationalen Term durch Polynomdivision in die gemischte Form um und gib den ganzrationalen Anteil an der Stelle 0 an.",
        given: [`f(x) = (${fmt(a)}x + 1)/(x + ${fmt(b)})`],
        formulaHint: "Division: (a x + 1) : (x + b) = a + Rest/(x + b).",
        fields: [number("ganzrationaler Anteil =", a, "", 0), number("Rest =", 1 - a * b, "", 0)],
        steps: [
          `${fmt(a)}x + 1 = ${fmt(a)}(x + ${fmt(b)}) + ${fmt(1 - a * b)}.`,
          `Also f(x) = ${fmt(a)} + (${fmt(1 - a * b)})/(x + ${fmt(b)}).`,
          `Ganzrationaler Anteil <strong>${fmt(a)}</strong>, Rest <strong>${fmt(1 - a * b)}</strong>.`,
        ],
      },
      level,
    );
  }
  return finish(
    {
      prompt:
        "Prüfe, ob die Funktion echt oder unecht gebrochenrational ist, und bestimme die waagrechte Asymptote für x gegen unendlich.",
      given: [`f(x) = (2x² + 1)/(x² + 2)`],
      formulaHint: "Vergleiche die Grade von Zähler und Nenner; bei gleichem Grad ist die Asymptote der Quotient der Leitkoeffizienten.",
      fields: [choice("Typ", ["unecht gebrochenrational", "echt gebrochenrational"], 0), number("Asymptote y =", 2, "", 0)],
      steps: [
        "Zählergrad und Nennergrad sind beide 2; die Funktion ist unecht gebrochenrational.",
        "Für x → ±∞ strebt f(x) gegen das Verhältnis der Leitkoeffizienten.",
        "Mit dem Nenner x² + 2 und Zähler 2x² + 1 ist die waagrechte Asymptote <strong>y = 2</strong>.",
      ],
    },
    level,
  );
};

const n2 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const baseC = integer(rng, 2, 6);
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Bestimme die stetige Fortsetzung der Funktion an der Definitionslücke.",
          given: [`f(x) = (x² − ${fmt(baseC * baseC)})/(x − ${fmt(baseC)})`],
          formulaHint: "Faktorisiere den Zähler und kürze den gemeinsamen Faktor.",
          fields: [number("Grenzwert =", 2 * baseC, "", 0)],
          steps: [`x² − ${fmt(baseC * baseC)} = (x − ${fmt(baseC)})(x + ${fmt(baseC)}).`, `Für x ≠ ${fmt(baseC)} ist f(x) = x + ${fmt(baseC)}.`, `Grenzwert und Fortsetzung: <strong>${fmt(2 * baseC)}</strong>.`],
        },
        level,
      );
    }
    const a = integer(rng, 1, 4);
    const b = integer(rng, 1, 4);
    return finish(
      {
        prompt:
          "Bestimme die waagrechte Asymptote der gebrochenrationalen Funktion für x gegen unendlich.",
        given: [`f(x) = (${fmt(a)}x² + 1)/(${fmt(b)}x² + 3)`],
        formulaHint: "Bei gleichem Grad teilt man die Leitkoeffizienten.",
        fields: [number("y =", a / b, "", 3)],
        steps: [`Zähler- und Nennergrad sind beide 2.`, `Für x → ±∞ bleibt das Verhältnis der Leitkoeffizienten: ${fmt(a)}/${fmt(b)}.`, `Asymptote: <strong>y = ${fmt(a / b, 3)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const p = integer(rng, 1, 5);
    return finish(
      {
        prompt: "Bestimme die senkrechte Asymptote der Funktion.",
        given: [`f(x) = 1/(x − ${fmt(p)}) + 2`],
        formulaHint: "Senkrechte Asymptote: Nullstelle des Nenners.",
        fields: [number("x =", p, "", 0)],
        steps: [`Der Nenner x − ${fmt(p)} wird bei x = ${fmt(p)} null.`, `Der Zähler ist dort ungleich null, also Polstelle.`, `Senkrechte Asymptote: <strong>x = ${fmt(p)}</strong>.`],
      },
      level,
    );
  }
  const a = integer(rng, 2, 5);
  const c = integer(rng, 1, 3);
  return finish(
    {
      prompt:
        "Durch Polynomdivision erhält man die schräge Asymptote einer gebrochenrationalen Funktion. Bestimme Steigung und Achsenabschnitt der Asymptote.",
      given: [`f(x) = (${fmt(a)}x² + 1)/(x + ${fmt(c)})`],
      formulaHint: "Dividiere den Zähler durch den Nenner: f(x) = mx + b + Rest/(x + c).",
      fields: [number("Steigung m =", a, "", 0), number("Achsenabschnitt b =", -a * c, "", 0)],
      steps: [
        `${fmt(a)}x² + 1 = (${fmt(a)}x − ${fmt(a * c)})(x + ${fmt(c)}) + ${fmt(a * c * c + 1)}.`,
        `Also f(x) = ${fmt(a)}x − ${fmt(a * c)} + Rest/(x + ${fmt(c)}).`,
        `Schräge Asymptote: y = ${fmt(a)}x − ${fmt(a * c)}, also <strong>m = ${fmt(a)}</strong> und <strong>b = ${fmt(-a * c)}</strong>.`,
      ],
    },
    level,
  );
};

const n3 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 1, 3);
  const b = integer(rng, 1, 4);
  const c = integer(rng, 1, 4);
  const x0 = integer(rng, 1, 4);
  if (variant === 0) {
    if (level === 1) {
      const slope = (a * c - b) / (x0 + c) ** 2;
      return finish(
        {
          prompt: "Bestimme die Steigung der gebrochenrationalen Funktion an der Stelle x₀ mit der Quotientenregel.",
          given: [`f(x) = (${fmt(a)}x + ${fmt(b)})/(x + ${fmt(c)})`, `x₀ = ${fmt(x0)}`],
          formulaHint: "f′(x) = (a·(x + c) − (a x + b)·1)/(x + c)² = (ac − b)/(x + c)².",
          fields: [number("f′(x₀) =", slope, "", 4)],
          steps: [
            `Quotientenregel: f′(x) = (${fmt(a)}·(x + ${fmt(c)}) − (${fmt(a)}x + ${fmt(b)}))/(x + ${fmt(c)})² = ${fmt(a * c - b)}/(x + ${fmt(c)})².`,
            `Einsetzen x₀ = ${fmt(x0)}: ${fmt(a * c - b)}/${fmt((x0 + c) ** 2)} ≈ ${fmt(slope, 4)}.`,
            `Die Steigung ist <strong>${fmt(slope, 4)}</strong>.`,
          ],
        },
        level,
      );
    }
    const cc = integer(rng, 1, 3);
    const value = 2 * cc;
    return finish(
      {
        prompt:
          "Für f(x) = a·x²/(x − c) wird die Stelle des inneren Tiefpunkts gesucht. Bestimme die von null verschiedene Extremstelle.",
        given: [`f(x) = ${fmt(a)}·x²/(x − ${fmt(cc)})`],
        formulaHint: "f′(x) = a·x·(x − 2c)/(x − c)²; setze den Zähler null.",
        fields: [number("x =", value, "", 0)],
        steps: [
          `Mit der Quotientenregel: f′(x) = ${fmt(a)}·(2x(x − ${fmt(cc)}) − x²)/(x − ${fmt(cc)})² = ${fmt(a)}·x(x − ${fmt(2 * cc)})/(x − ${fmt(cc)})².`,
          `Nullstellen von f′: x = 0 und x = ${fmt(2 * cc)}. Wegen des Vorzeichenwechsels ist x = ${fmt(2 * cc)} der Tiefpunkt.`,
          `Die gesuchte Stelle ist <strong>x = ${fmt(value)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const slope = (a * c - b) / (x0 + c) ** 2;
    return finish(
      {
        prompt: "Bestimme die Tangentensteigung an der Stelle x₀.",
        given: [`f(x) = (${fmt(a)}x ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))})/(x + ${fmt(c)})`, `x₀ = ${fmt(x0)}`],
        formulaHint: "f′(x) = (ac − b)/(x + c)².",
        fields: [number("m =", slope, "", 4)],
        steps: [
          `Ableitung: f′(x) = ${fmt(a * c - b)}/(x + ${fmt(c)})².`,
          `f′(${fmt(x0)}) = ${fmt(a * c - b)}/${fmt((x0 + c) ** 2)} ≈ ${fmt(slope, 4)}.`,
          `Die Tangentensteigung ist <strong>${fmt(slope, 4)}</strong>.`,
        ],
      },
      level,
    );
  }
  const p = integer(rng, 1, 4);
  const y0 = integer(rng, 1, 4);
  const xp = p + integer(rng, 1, 3);
  const k = y0 * (xp - p);
  return finish(
    {
      prompt:
        "Eine gebrochenrationale Funktion hat eine Polstelle bei x = p und die Form f(x) = k/(x − p). Bestimme k aus dem gegebenen Punkt.",
      given: [`Polstelle x = ${fmt(p)}`, `f(${fmt(xp)}) = ${fmt(y0)}`],
      formulaHint: "Setze den Punkt in f(x) = k/(x − p) ein und löse nach k auf.",
      fields: [number("k =", k, "", 0)],
      steps: [
        `Ansatz: f(x) = k/(x − ${fmt(p)}).`,
        `${fmt(y0)} = k/(${fmt(xp)} − ${fmt(p)}) = k/${fmt(xp - p)}.`,
        `Also ist k = <strong>${fmt(k)}</strong>.`,
      ],
    },
    level,
  );
};

const n4 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 1, 4);
  const b = integer(rng, 1, 4);
  const l = integer(rng, 1, 2);
  const r = l + integer(rng, 1, 3);
  if (variant === 0) {
    if (level === 1) {
      const value = a * Math.log((r + b) / (l + b));
      return finish(
        {
          prompt: "Berechne das bestimmte Integral der gebrochenrationalen Funktion.",
          given: [`∫ von ${fmt(l)} bis ${fmt(r)} über ${fmt(a)}/(x + ${fmt(b)}) dx`],
          formulaHint: "Stammfunktion a·ln|x + b|.",
          fields: [number("Wert =", value, "", 3)],
          steps: [
            `Stammfunktion: ${fmt(a)}·ln|x + ${fmt(b)}|.`,
            `Einsetzen: ${fmt(a)}·(ln(${fmt(r + b)}) − ln(${fmt(l + b)})) = ${fmt(a)}·ln(${fmt(r + b)}/${fmt(l + b)}).`,
            `Wert: <strong>${fmt(value, 3)}</strong>.`,
          ],
        },
        level,
      );
    }
    const value = a * (1 / (l + b) - 1 / (r + b));
    return finish(
      {
        prompt:
          "Eine Fläche wird von einem gebrochenrationalen Graphen und der x-Achse begrenzt. Bestimme die Fläche mit einer Stammfunktion.",
        given: [`∫ von ${fmt(l)} bis ${fmt(r)} über ${fmt(a)}/(x + ${fmt(b)})² dx`],
        formulaHint: "Stammfunktion −a/(x + b).",
        fields: [number("Fläche =", value, "", 3)],
        steps: [
          `Stammfunktion: −${fmt(a)}/(x + ${fmt(b)}).`,
          `Einsetzen der Grenzen: −${fmt(a)}/${fmt(r + b)} − (−${fmt(a)}/${fmt(l + b)}).`,
          `Fläche: <strong>${fmt(value, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const poly = a;
    const value = (poly / 2) * (r * r - l * l) + b * Math.log((r + 1) / (l + 1));
    return finish(
      {
        prompt: "Bestimme das Integral eines gemischt gebrochenrationalen Integranden.",
        given: [`∫ von ${fmt(l)} bis ${fmt(r)} über (${fmt(poly)}x + ${fmt(b)}/(x + 1)) dx`],
        formulaHint: "Integriere gliedweise: x²·poly/2 und b·ln|x + 1|.",
        fields: [number("Wert =", value, "", 3)],
        steps: [
          `Stammfunktion: ${fmt(poly)}x²/2 + ${fmt(b)}·ln|x + 1|.`,
          `Einsetzen: ${fmt(poly / 2)}·(${fmt(r * r)} − ${fmt(l * l)}) + ${fmt(b)}·ln(${fmt(r + 1)}/${fmt(l + 1)}).`,
          `Wert: <strong>${fmt(value, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  const value = Math.abs(a * (1 - 1 / (b + 1)));
  return finish(
    {
      prompt:
        "Ein Profil hat bei x = −1 eine Polstelle; auf [0; b] wird die Fläche unter dem Graphen berechnet. Bestimme den Wert.",
      given: [`∫ von 0 bis ${fmt(b)} über ${fmt(a)}/(x + 1)² dx`],
      formulaHint: "Stammfunktion −a/(x + 1).",
      fields: [number("Wert =", value, "", 3)],
      steps: [
        `Stammfunktion: −${fmt(a)}/(x + 1).`,
        `Einsetzen von 0 und ${fmt(b)}: ${fmt(a)} − ${fmt(a)}/${fmt(b + 1)}.`,
        `Wert: <strong>${fmt(value, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const n5 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const k = rng.pick([0.5, 0.8, 1, 1.2]);
      const c = rng.pick([2, 3, 4, 5]);
      const x = Math.log(c) / k;
      return finish(
        {
          prompt: "Löse die Exponentialgleichung mit dem natürlichen Logarithmus.",
          given: [`e^(${fmt(k, 1)}x) = ${fmt(c)}`],
          formulaHint: "Logarithmiere beide Seiten: k·x = ln c.",
          fields: [number("x =", x, "", 3)],
          steps: [`Beide Seiten logarithmieren: ${fmt(k, 1)}x = ln ${fmt(c)}.`, `x = ln ${fmt(c)}/${fmt(k, 1)}.`, `x ≈ <strong>${fmt(x, 3)}</strong>.`],
        },
        level,
      );
    }
    const a = rng.pick([2, 3, 4]);
    const b = rng.pick([5, 6, 8]);
    const value = Math.log(a * b);
    return finish(
      {
        prompt: "Vereinfache den Logarithmus und berechne den Zahlenwert.",
        given: [`ln(${fmt(a)}·${fmt(b)})`],
        formulaHint: "ln(a·b) = ln a + ln b.",
        fields: [number("Wert =", value, "", 3)],
        steps: [`ln(${fmt(a)}·${fmt(b)}) = ln ${fmt(a)} + ln ${fmt(b)}.`, `= ${fmt(Math.log(a), 3)} + ${fmt(Math.log(b), 3)}.`, `≈ <strong>${fmt(value, 3)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const a = rng.pick([2, 3, 4]);
    const c = rng.pick([2, 3, 5]);
    const value = -a * Math.log(c);
    return finish(
      {
        prompt: "Berechne den Logarithmus mit den Rechengesetzen.",
        given: [`ln(1/${fmt(c)}^${fmt(a)})`],
        formulaHint: "ln(a^r) = r·ln a und ln(1/x) = −ln x.",
        fields: [number("Wert =", value, "", 3)],
        steps: [`ln(${fmt(c)}^−${fmt(a)}) = −${fmt(a)}·ln ${fmt(c)}.`, `= −${fmt(a)}·${fmt(Math.log(c), 3)}.`, `≈ <strong>${fmt(value, 3)}</strong>.`],
      },
      level,
    );
  }
  const start = rng.pick([2, 3, 4]);
  const factor = rng.pick([1.2, 1.5, 2]);
  const target = start * 4;
  const t = Math.log(target / start) / Math.log(factor);
  return finish(
    {
      prompt:
        "Ein Bestand wächst pro Jahr mit dem gegebenen Faktor. Bestimme mit dem Logarithmus die Zeit bis zum Zielwert.",
      given: [`Startwert = ${fmt(start)}`, `Wachstumsfaktor pro Jahr = ${fmt(factor, 1)}`, `Zielwert = ${fmt(target)}`],
      formulaHint: "N₀·b^t = Z ⇒ t = ln(Z/N₀)/ln b.",
      fields: [number("t =", t, "Jahre", 2)],
      steps: [
        `${fmt(start)}·${fmt(factor, 1)}^t = ${fmt(target)} ⇒ ${fmt(factor, 1)}^t = ${fmt(target / start)}.`,
        `t = ln(${fmt(target / start)})/ln(${fmt(factor, 1)}).`,
        `t ≈ <strong>${fmt(t, 2)} Jahre</strong>.`,
      ],
    },
    level,
  );
};

const n6 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const b = integer(rng, 2, 4);
  const c = integer(rng, 1, 6);
  if (variant === 0) {
    if (level === 1) {
      const boundary = c / b;
      return finish(
        {
          prompt: "Bestimme die Definitionsmenge der Logarithmusfunktion (Grenze des Definitionsbereichs).",
          given: [`f(x) = ln(${fmt(b)}x − ${fmt(c)})`],
          formulaHint: "Das Argument des Logarithmus muss größer als 0 sein.",
          fields: [number("x >", boundary, "", 2)],
          steps: [`Bedingung: ${fmt(b)}x − ${fmt(c)} > 0.`, `${fmt(b)}x > ${fmt(c)} ⇒ x > ${fmt(boundary, 2)}.`, `Also 𝔻 = (<strong>${fmt(boundary, 2)}</strong>; ∞).`],
        },
        level,
      );
    }
    const a = integer(rng, 1, 3);
    const bSafe = integer(rng, 1, 2);
    const d = rng.pick([-2, -1, 1, 2]);
    const value = Math.exp(-d / a) / bSafe;
    return finish(
      {
        prompt:
          "Eine Logarithmusfunktion der Form a·ln(b·x) + d hat eine Nullstelle. Bestimme sie aus den Parametern.",
        given: [`f(x) = ${fmt(a)}·ln(${fmt(bSafe)}x) ${d < 0 ? "−" : "+"} ${fmt(Math.abs(d))}`],
        formulaHint: "Setze a·ln(b·x) + d = 0, löse nach ln(b·x) auf und exponentiere.",
        fields: [number("x =", value, "", 3)],
        steps: [
          `${fmt(a)}·ln(${fmt(bSafe)}x) = ${fmt(-d)} ⇒ ln(${fmt(bSafe)}x) = ${fmt(-d / a, 3)}.`,
          `${fmt(bSafe)}x = e^(${fmt(-d / a, 3)}) ≈ ${fmt(Math.exp(-d / a), 4)}.`,
          `Also x ≈ <strong>${fmt(value, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const a = rng.pick([2, 3]);
    const value = -a * Math.log(0.25);
    return finish(
      {
        prompt: "Bestimme das Monotonieverhalten und den Funktionswert an der Stelle x₀.",
        given: [`f(x) = −${fmt(a)}·ln(x)`, `x₀ = 0,25`],
        formulaHint: "Für a < 0 ist die ln-Funktion fallend; setze x₀ ein.",
        fields: [choice("Monotonie", ["streng fallend", "streng steigend"], 0), number("f(x₀) =", value, "", 3)],
        steps: [
          `Ableitung f′(x) = −${fmt(a)}/x ist für x > 0 negativ.`,
          `f(0,25) = −${fmt(a)}·ln(0,25) = −${fmt(a)}·(−${fmt(Math.log(4), 3)}) = ${fmt(a)}·${fmt(Math.log(4), 3)} ≈ ${fmt(value, 3)}.`,
          `Also streng fallend mit f(0,25) = <strong>${fmt(value, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  const a = integer(rng, 1, 3);
  const bSafe = integer(rng, 2, 4);
  const x0 = integer(rng, 2, 4);
  const cSafe = integer(rng, 1, Math.min(6, bSafe * x0 - 1));
  const value = a * Math.log(bSafe * x0 - cSafe) + 2;
  return finish(
    {
      prompt:
        "Eine verschobene Logarithmusfunktion beschreibt eine Pegelhöhe. Bestimme den Funktionswert an der Stelle x₀ und prüfe, ob x₀ im Definitionsbereich liegt.",
      given: [`f(x) = ${fmt(a)}·ln(${fmt(bSafe)}x − ${fmt(cSafe)}) + 2`, `x₀ = ${fmt(x0)}`],
      formulaHint: "Prüfe b·x₀ − c > 0 und setze dann ein.",
      fields: [number("f(x₀) =", value, "", 3)],
      steps: [
        `Argument: ${fmt(bSafe)}·${fmt(x0)} − ${fmt(cSafe)} = ${fmt(bSafe * x0 - cSafe)} > 0, also ist x₀ erlaubt.`,
        `f(${fmt(x0)}) = ${fmt(a)}·ln(${fmt(bSafe * x0 - cSafe)}) + 2.`,
        `≈ <strong>${fmt(value, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const n7 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 2, 5);
  const x0 = integer(rng, 1, 4);
  if (variant === 0) {
    if (level === 1) {
      const value = a / x0;
      return finish(
        {
          prompt: "Bestimme die Ableitung der Logarithmusfunktion an der Stelle x₀.",
          given: [`f(x) = ${fmt(a)}·ln(x) + 3`, `x₀ = ${fmt(x0)}`],
          formulaHint: "(ln x)′ = 1/x, also f′(x) = a/x.",
          fields: [number("f′(x₀) =", value, "", 3)],
          steps: [`f′(x) = ${fmt(a)}/x.`, `Einsetzen x₀ = ${fmt(x0)}: ${fmt(a)}/${fmt(x0)}.`, `Die Steigung ist <strong>${fmt(value, 3)}</strong>.`],
        },
        level,
      );
    }
    const c = integer(rng, 1, 4);
    const x = integer(rng, 2, 3);
    const value = (2 * x) / (x * x + c);
    return finish(
      {
        prompt:
          "Ein logarithmischer Term ist mit einer quadratischen inneren Funktion verkettet. Bestimme die Ableitung an der Stelle x₀.",
        given: [`f(x) = ln(x² + ${fmt(c)})`, `x₀ = ${fmt(x)}`],
        formulaHint: "Kettenregel: (ln(g(x)))′ = g′(x)/g(x).",
        fields: [number("f′(x₀) =", value, "", 4)],
        steps: [`g(x) = x² + ${fmt(c)}, g′(x) = 2x.`, `f′(x) = 2x/(x² + ${fmt(c)}).`, `f′(${fmt(x)}) = ${fmt(2 * x)}/${fmt(x * x + c)} ≈ <strong>${fmt(value, 4)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const value = Math.log(x0) + 1;
    return finish(
      {
        prompt: "Berechne die Ableitung des Produkts x·ln(x) an der Stelle x₀.",
        given: [`f(x) = x·ln(x)`, `x₀ = ${fmt(x0)}`],
        formulaHint: "Produktregel: (x·ln x)′ = ln x + 1.",
        fields: [number("f′(x₀) =", value, "", 3)],
        steps: ["Mit der Produktregel: f′(x) = ln x + x·(1/x) = ln x + 1.", `Einsetzen x₀ = ${fmt(x0)}: ln ${fmt(x0)} + 1.`, `≈ <strong>${fmt(value, 3)}</strong>.`],
      },
      level,
    );
  }
  const b = integer(rng, 2, 3);
  const x = integer(rng, 2, 3);
  const c = integer(rng, 1, Math.min(4, b * x - 1));
  const slope = (a * b) / (b * x - c);
  return finish(
    {
      prompt:
        "Eine logarithmische Kennlinie f(x) = a·ln(b·x − c) + d beschreibt den Zusammenhang zweier Messgrößen. Bestimme die Steigung an der Stelle x₀.",
      given: [`f(x) = ${fmt(a)}·ln(${fmt(b)}x − ${fmt(c)}) + 1`, `x₀ = ${fmt(x)}`, `b·x₀ − c = ${fmt(b * x - c)}`],
      formulaHint: "(a·ln(bx − c))′ = a·b/(bx − c).",
      fields: [number("f′(x₀) =", slope, "", 3)],
      steps: [
        `Ableitung: f′(x) = ${fmt(a * b)}/(${fmt(b)}x − ${fmt(c)}).`,
        `Einsetzen x₀ = ${fmt(x)}: ${fmt(a * b)}/${fmt(b * x - c)} ≈ ${fmt(slope, 3)}.`,
        `Die Steigung ist <strong>${fmt(slope, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const n8 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const x0 = integer(rng, 0, 3);
  if (variant === 0) {
    if (level === 1) {
      const value = (2 * x0 - x0 * x0) * Math.exp(-x0);
      return finish(
        {
          prompt: "Bestimme die Ableitung der verknüpften Funktion an der Stelle x₀.",
          given: [`f(x) = x²·e^(−x)`, `x₀ = ${fmt(x0)}`],
          formulaHint: "Produktregel: f′(x) = (2x − x²)e^(−x).",
          fields: [number("f′(x₀) =", value, "", 3)],
          steps: [`f′(x) = (2x − x²)e^(−x).`, `Einsetzen x₀ = ${fmt(x0)}: (${fmt(2 * x0 - x0 * x0)})·e^(${fmt(-x0)}).`, `≈ <strong>${fmt(value, 3)}</strong>.`],
        },
        level,
      );
    }
    const y = 4 * Math.exp(-2);
    return finish(
      {
        prompt:
          "Für f(x) = x²·e^(−x) soll die Lage des Hochpunkts bestimmt werden. Bestimme die x-Koordinate und den Funktionswert.",
        given: [`f(x) = x²·e^(−x)`],
        formulaHint: "f′(x) = x(2 − x)e^(−x); setze die Faktoren null und prüfe das Vorzeichen.",
        fields: [number("x =", 2, "", 0), number("f(x) =", y, "", 3)],
        steps: [
          "f′(x) = (2x − x²)e^(−x) = x(2 − x)e^(−x).",
          "Nullstellen von f′: x = 0 und x = 2; das Vorzeichen wechselt bei x = 2 von + nach −.",
          `Hochpunkt bei x = <strong>2</strong> mit f(2) = 4/e² ≈ <strong>${fmt(y, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const value = Math.log(x0 + 1) + 1;
    return finish(
      {
        prompt: "Bildet man die Ableitung von f(x) = (x + 1)·ln(x + 1) an der Stelle x₀? Berechne sie.",
        given: [`f(x) = (x + 1)·ln(x + 1)`, `x₀ = ${fmt(x0)}`],
        formulaHint: "Produkt- und Kettenregel: f′(x) = ln(x + 1) + 1.",
        fields: [number("f′(x₀) =", value, "", 3)],
        steps: ["Mit Produkt- und Kettenregel: f′(x) = ln(x + 1) + 1.", `Einsetzen x₀ = ${fmt(x0)}: ln(${fmt(x0 + 1)}) + 1.`, `≈ <strong>${fmt(value, 3)}</strong>.`],
      },
      level,
    );
  }
  return finish(
    {
      prompt:
        "Ein Wachstumsmodell f(x) = x²·e^(−x) soll für große x beurteilt werden. Bestimme den Grenzwert und das Verhalten für x gegen −unendlich.",
      given: [`f(x) = x²·e^(−x)`],
      formulaHint: "Für x → ∞ dominiert e^(−x) gegen 0; für x → −∞ wächst e^(−x) über jede Schranke.",
      fields: [number("Grenzwert für x → ∞ =", 0, "", 0), choice("für x → −∞", ["strebt gegen +unendlich", "strebt gegen 0", "strebt gegen −unendlich"], 0)],
      steps: [
        "Schreibe f(x) = x²/e^x; für x → ∞ wächst e^x schneller als x², also f(x) → 0.",
        "Für x → −∞ ist −x → +∞, also e^(−x) → +∞ und x² → +∞.",
        `Damit gilt <strong>Grenzwert 0</strong> für x → ∞ und <strong>+unendlich</strong> für x → −∞.`,
      ],
    },
    level,
  );
};

const n9 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const b = integer(rng, 1, 3);
    if (level === 1) {
      const value = 1 - (b + 1) * Math.exp(-b);
      return finish(
        {
          prompt: "Berechne das Integral von x·e^(−x) über [0; b].",
          given: [`∫ von 0 bis ${fmt(b)} über x·e^(−x) dx`],
          formulaHint: "Partielle Integration: ∫ x e^(−x) dx = −(x + 1)e^(−x).",
          fields: [number("Wert =", value, "", 3)],
          steps: [
            "Eine Stammfunktion ist −(x + 1)e^(−x).",
            `Einsetzen: −(${fmt(b + 1)})e^(${fmt(-b)}) + 1.`,
            `Wert: <strong>${fmt(value, 3)}</strong>.`,
          ],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Prüfe durch Ableiten, welche der Stammfunktionen zu f(x) = x·e^(−x) passt, und berechne ihren Wert an der Stelle 1.",
        given: [`f(x) = x·e^(−x)`, `Kandidat F(x) = −(x + 1)·e^(−x)`],
        formulaHint: "Leite F mit der Produktregel ab und vergleiche mit f.",
        fields: [yesNo("Passt F?", true), number("F(1) =", -2 * Math.exp(-1), "", 3)],
        steps: [
          "F′(x) = −1·e^(−x) + (x + 1)e^(−x) = x·e^(−x) = f(x).",
          "Also ist F eine Stammfunktion.",
          `F(1) = −2·e^(−1) ≈ <strong>${fmt(-2 * Math.exp(-1), 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const b = integer(rng, 2, 4);
    const value = (Math.log(b) ** 2) / 2;
    return finish(
      {
        prompt: "Berechne das Integral von ln(x)/x über [1; b] durch Substitution.",
        given: [`∫ von 1 bis ${fmt(b)} über ln(x)/x dx`],
        formulaHint: "u = ln x, du = dx/x; Stammfunktion (ln x)²/2.",
        fields: [number("Wert =", value, "", 3)],
        steps: [
          "Mit u = ln x und du = dx/x wird daraus ∫ u du = u²/2.",
          `Grenzen: u(1) = 0, u(${fmt(b)}) = ln ${fmt(b)}.`,
          `Wert: (ln ${fmt(b)})²/2 ≈ <strong>${fmt(value, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  const b = integer(rng, 2, 4);
  const value = b * Math.log(b) - b + 1;
  return finish(
    {
      prompt:
        "Bestimme die Fläche zwischen dem Graphen von ln(x) und der x-Achse über [1; b].",
      given: [`f(x) = ln(x)`, `Intervall [1; ${fmt(b)}]`],
      formulaHint: "Stammfunktion x·ln x − x.",
      fields: [number("Fläche =", value, "", 3)],
      steps: [
        "Stammfunktion: x·ln x − x.",
        `Einsetzen: (${fmt(b)}·ln ${fmt(b)} − ${fmt(b)}) − (−1).`,
        `Fläche: <strong>${fmt(value, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const n10 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 2, 5);
  const b = integer(rng, 1, 3);
  if (variant === 0) {
    if (level === 1) {
      const t = integer(rng, 1, 3);
      const value = a * t * Math.exp(-b * t);
      return finish(
        {
          prompt: "Berechne den Funktionswert des Modells an der Stelle t.",
          given: [`f(t) = ${fmt(a)}·t·e^(−${fmt(b)}t)`, `t = ${fmt(t)}`],
          formulaHint: "Setze t in den Term ein und runde sinnvoll.",
          fields: [number("f(t) =", value, "", 3)],
          steps: [`Einsetzen: f(${fmt(t)}) = ${fmt(a)}·${fmt(t)}·e^(${fmt(-b * t)}).`, `= ${fmt(a * t)}·${fmt(Math.exp(-b * t), 4)}.`, `≈ <strong>${fmt(value, 3)}</strong>.`],
        },
        level,
      );
    }
    const tmax = 1 / b;
    const fmax = a / (b * Math.E);
    return finish(
      {
        prompt:
          "Das Modell f(t) = a·t·e^(−bt) beschreibt einen Wirkstoffspiegel. Bestimme den Zeitpunkt des Maximums und den Maximalwert.",
        given: [`a = ${fmt(a)}`, `b = ${fmt(b)}`, `t ≥ 0`],
        formulaHint: "f′(t) = a(1 − bt)e^(−bt); setze die Klammer null.",
        fields: [number("t =", tmax, "", 2), number("f max =", fmax, "", 3)],
        steps: [
          `f′(t) = ${fmt(a)}(1 − ${fmt(b)}t)e^(−${fmt(b)}t).`,
          `f′(t) = 0 liefert t = 1/${fmt(b)} ≈ ${fmt(tmax, 2)}.`,
          `f(1/b) = ${fmt(a)}/(${fmt(b)}·e) ≈ <strong>${fmt(fmax, 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Bestimme den Grenzwert des Modells für t gegen unendlich.",
        given: [`f(t) = ${fmt(a)}·t·e^(−${fmt(b)}t)`],
        formulaHint: "Die Exponentialfunktion mit negativem Exponenten dominiert das lineare t.",
        fields: [number("Grenzwert =", 0, "", 0)],
        steps: [`Schreibe f(t) = ${fmt(a)}·t/e^(${fmt(b)}t).`, `Für t → ∞ wächst e^(${fmt(b)}t) schneller als t.`, `Also ist der Grenzwert <strong>0</strong>.`],
      },
      level,
    );
  }
  const t1 = 1;
  const t2 = 2;
  const ratio = 2 * Math.exp(-b);
  const value = ratio;
  return finish(
    {
      prompt:
        "Das Modell f(t) = a·t·e^(−bt) hat die Form eines Wirkstoffspiegels. Aus dem Verhältnis zweier Messwerte soll b bestimmt werden; berechne zunächst f(2)/f(1).",
      given: [`f(t) = a·t·e^(−bt)`, `b = ${fmt(b)}`],
      formulaHint: "f(2)/f(1) = (2·a·e^(−2b))/(a·e^(−b)) = 2·e^(−b).",
      fields: [number("f(2)/f(1) =", value, "", 4)],
      steps: [
        `f(${fmt(t1)}) = a·e^(−${fmt(b)}), f(${fmt(t2)}) = 2a·e^(−${fmt(2 * b)}).`,
        `Quotient: 2·e^(−${fmt(b)}).`,
        `Mit b = ${fmt(b)}: ${fmt(value, 4)} = <strong>${fmt(value, 4)}</strong>.`,
      ],
    },
    level,
  );
};

const n11 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const axis = rng.pick(["x", "y", "z"]);
      const v = integer(rng, 1, 5);
      const coord = axis === "x" ? `(${fmt(v)} | 0 | 0)` : axis === "y" ? `(0 | ${fmt(v)} | 0)` : `(0 | 0 | ${fmt(v)})`;
      return finish(
        {
          prompt: "Auf welcher Koordinatenachse liegt der Punkt?",
          given: [`P${coord}`],
          formulaHint: "Zwei Koordinaten null bedeutet: Punkt auf der Achse der dritten Koordinate.",
          fields: [choice("Achse", ["x-Achse", "y-Achse", "z-Achse"], axis === "x" ? 0 : axis === "y" ? 1 : 2)],
          steps: [`Bei P sind zwei Koordinaten null, die ${axis}-Koordinate ist ${fmt(v)}.`, `Also liegt P auf der ${axis}-Achse.`, `Richtig ist die <strong>${axis}-Achse</strong>.`],
        },
        level,
      );
    }
    const x = integer(rng, 1, 4);
    const y = integer(rng, 1, 4);
    const z = integer(rng, 1, 4);
    return finish(
      {
        prompt: "Bestimme den am Ursprung gespiegelten Punkt Q zu P.",
        given: [`P(${fmt(x)} | ${fmt(y)} | ${fmt(z)})`],
        formulaHint: "Punktsymmetrie zum Ursprung: alle drei Vorzeichen umkehren.",
        fields: [number("x =", -x, "", 0), number("y =", -y, "", 0), number("z =", -z, "", 0)],
        steps: [`Spiegelung am Ursprung: Q = (−x | −y | −z).`, `Also Q(${fmt(-x)} | ${fmt(-y)} | ${fmt(-z)}).`, `Die Koordinaten sind <strong>${fmt(-x)}, ${fmt(-y)}, ${fmt(-z)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const x = integer(rng, 1, 4);
    const y = integer(rng, 1, 4);
    const z = rng.pick([0, integer(rng, 1, 4)]);
    return finish(
      {
        prompt: "In welcher Koordinatenebene oder auf welcher Achse liegt der Punkt?",
        given: [`P(${fmt(x)} | ${fmt(y)} | ${fmt(z)})`],
        formulaHint: "Eine Null-Koordinate bedeutet Ebene, zwei Nullen bedeuten Achse.",
        fields: [choice("Lage", ["xy-Ebene", "xz-Ebene", "yz-Ebene", "Raum, keine besondere Lage"], z === 0 ? 0 : 3)],
        steps: [`x = ${fmt(x)}, y = ${fmt(y)}, z = ${fmt(z)}.`, z === 0 ? "Wegen z = 0 liegt P in der xy-Ebene." : "Alle drei Koordinaten sind ungleich null, also keine besondere Lage.", `Ergebnis: <strong>${z === 0 ? "xy-Ebene" : "keine besondere Lage"}</strong>.`],
      },
      level,
    );
  }
  const x = integer(rng, 1, 4);
  const y = integer(rng, 1, 4);
  const z = integer(rng, 1, 4);
  return finish(
    {
      prompt:
        "Ein Punkt P wird an der xy-Ebene gespiegelt. Bestimme die Koordinaten des Bildpunkts Q.",
      given: [`P(${fmt(x)} | ${fmt(y)} | ${fmt(z)})`],
      formulaHint: "Bei der Spiegelung an der xy-Ebene bleibt z unverändert? Nein: z wechselt das Vorzeichen.",
      fields: [number("x =", x, "", 0), number("y =", y, "", 0), number("z =", -z, "", 0)],
      steps: ["Spiegelung an der xy-Ebene (z = 0): nur z ändert das Vorzeichen.", `Also Q(${fmt(x)} | ${fmt(y)} | ${fmt(-z)}).`, `Die Koordinaten sind <strong>${fmt(x)}, ${fmt(y)}, ${fmt(-z)}</strong>.`],
    },
    level,
  );
};

const n12 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const x = integer(rng, 1, 5);
    const y = integer(rng, -5, 5);
    const z = integer(rng, 1, 5);
    if (level === 1) {
      const value = Math.hypot(x, y, z);
      return finish(
        {
          prompt: "Berechne den Betrag des Vektors.",
          given: [`a→ = (${fmt(x)}; ${fmt(y)}; ${fmt(z)})`],
          formulaHint: "|a→| = √(x² + y² + z²).",
          fields: [number("|a→| =", value, "", 3)],
          steps: [`|a→|² = ${fmt(x)}² + (${fmt(y)})² + ${fmt(z)}² = ${fmt(x * x + y * y + z * z)}.`, `|a→| = √${fmt(x * x + y * y + z * z)}.`, `≈ <strong>${fmt(value, 3)}</strong>.`],
        },
        level,
      );
    }
    const x2 = integer(rng, -5, 5);
    const y2 = integer(rng, -5, 5);
    const z2 = integer(rng, -5, 5);
    const value = Math.hypot(x2 - x, y2 - y, z2 - z);
    return finish(
      {
        prompt: "Bestimme den Abstand der beiden Punkte im Raum.",
        given: [`P(${fmt(x)} | ${fmt(y)} | ${fmt(z)})`, `Q(${fmt(x2)} | ${fmt(y2)} | ${fmt(z2)})`],
        formulaHint: "PQ→ = q→ − p→; Abstand = |PQ→|.",
        fields: [number("Abstand =", value, "", 3)],
        steps: [`PQ→ = (${fmt(x2 - x)}; ${fmt(y2 - y)}; ${fmt(z2 - z)}).`, `|PQ→| = √(${fmt((x2 - x) ** 2)} + ${fmt((y2 - y) ** 2)} + ${fmt((z2 - z) ** 2)}).`, `≈ <strong>${fmt(value, 3)}</strong>.`],
      },
      level,
    );
  }
  const x = integer(rng, 1, 4);
  const y = integer(rng, 0, 4);
  if (level === 1) {
    const value = Math.hypot(x, y);
    return finish(
      {
        prompt: "Berechne den Betrag des zweidimensionalen Vektors.",
        given: [`a→ = (${fmt(x)}; ${fmt(y)})`],
        formulaHint: "|a→| = √(x² + y²).",
        fields: [number("|a→| =", value, "", 3)],
        steps: [`|a→| = √(${fmt(x * x)} + ${fmt(y * y)}) = √${fmt(x * x + y * y)}.`, `≈ ${fmt(value, 3)}.`, `Also <strong>${fmt(value, 3)}</strong>.`],
      },
      level,
    );
  }
  const c = integer(rng, 1, 4);
  const target = c + integer(rng, 2, 3);
  const t = Math.sqrt(target * target - c * c);
  return finish(
    {
      prompt:
        "Ein Vektor hängt von einem Parameter t ab. Bestimme den positiven Wert von t, für den der Vektor den gegebenen Betrag hat.",
      given: [`a→(t) = (t; ${fmt(c)}; 0)`, `|a→(t)| = ${fmt(target)}`],
      formulaHint: "Quadriere die Betragsgleichung: t² + c² = L².",
      fields: [number("t =", t, "", 3)],
      steps: [`t² + ${fmt(c)}² = ${fmt(target)}².`, `t² = ${fmt(target * target - c * c)}.`, `Positiv: t = <strong>${fmt(t, 3)}</strong>.`],
    },
    level,
  );
};

const n13 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const r = integer(rng, 2, 4);
    const s = integer(rng, 1, 3);
    const x = integer(rng, 1, 4);
    const y = integer(rng, 1, 4);
    if (level === 1) {
      const value = r * x - s;
      return finish(
        {
          prompt: "Berechne eine Komponente der Linearkombination.",
          given: [`a→ = (${fmt(x)}; ${fmt(y)}; 0)`, `b→ = (1; 2; 0)`, `c→ = ${fmt(r)}·a→ − ${fmt(s)}·b→`],
          formulaHint: "Multipliziere koordinatenweise und subtrahiere dann die Vektoren.",
          fields: [number("x-Koordinate von c→ =", value, "", 0)],
          steps: [`${fmt(r)}·a→ = (${fmt(r * x)}; ${fmt(r * y)}; 0).`, `${fmt(s)}·b→ = (${fmt(s)}; ${fmt(2 * s)}; 0).`, `x-Koordinate: ${fmt(r * x)} − ${fmt(s)} = <strong>${fmt(value)}</strong>.`],
          meta: { r, s, x, y, value },
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Ein Vektor soll als Linearkombination zweier Basisvektoren dargestellt werden. Bestimme die Koeffizienten r und s.",
        given: [`c→ = (${fmt(r * x)}; ${fmt(s * y)}; 0)`, `a→ = (${fmt(x)}; 0; 0)`, `b→ = (0; ${fmt(y)}; 0)`],
        formulaHint: "Ansatz c→ = r·a→ + s·b→ liefert zwei Gleichungen.",
        fields: [number("r =", r, "", 0), number("s =", s, "", 0)],
        steps: [`r·(${fmt(x)}; 0; 0) + s·(0; ${fmt(y)}; 0) = (${fmt(r * x)}; ${fmt(s * y)}; 0).`, `Aus der x-Komponente folgt r = ${fmt(r)}, aus der y-Komponente s = ${fmt(s)}.`, `Also <strong>r = ${fmt(r)}, s = ${fmt(s)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const k = integer(rng, 2, 4);
    return finish(
      {
        prompt: "Sind die beiden Vektoren kollinear? Bestimme gegebenenfalls den Faktor.",
        given: [`a→ = (${fmt(k)}; ${fmt(2 * k)}; ${fmt(-k)})`, `b→ = (1; 2; −1)`],
        formulaHint: "Kollinear heißt: a→ = r·b→ mit einem gemeinsamen r.",
        fields: [yesNo("kollinear?", true), number("Faktor r =", k, "", 0)],
        steps: [`Vergleiche die Komponenten: ${fmt(k)}/1 = ${fmt(2 * k)}/2 = ${fmt(-k)}/(−1) = ${fmt(k)}.`, "Alle Quotienten sind gleich, also sind die Vektoren kollinear.", `Faktor: <strong>r = ${fmt(k)}</strong>.`],
      },
      level,
    );
  }
  const r = integer(rng, 1, 4);
  const s = integer(rng, 1, 4);
  const x = integer(rng, 1, 3);
  const y = integer(rng, 1, 3);
  return finish(
    {
      prompt:
        "Prüfe, ob c→ aus a→ und b→ linear kombiniert werden kann, und bestimme die Koeffizienten.",
      given: [`a→ = (${fmt(x)}; 0; 0)`, `b→ = (0; ${fmt(y)}; 0)`, `c→ = (${fmt(r * x)}; ${fmt(s * y)}; 0)`],
      formulaHint: "Setze c→ = r·a→ + s·b→ und vergleiche die Komponenten.",
      fields: [number("r =", r, "", 0), number("s =", s, "", 0)],
      steps: [`r·a→ + s·b→ = (${fmt(r * x)}; ${fmt(s * y)}; 0).`, `Vergleich mit c→ liefert r·${fmt(x)} = ${fmt(r * x)} und s·${fmt(y)} = ${fmt(s * y)}.`, `Also <strong>r = ${fmt(r)}, s = ${fmt(s)}</strong>.`],
    },
    level,
  );
};

const n14 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const x = integer(rng, 1, 4);
  const y = integer(rng, 1, 4);
  if (variant === 0) {
    const a1 = integer(rng, 1, 3);
    const a2 = integer(rng, 2, 4);
    const b1 = integer(rng, 1, 3);
    const b2 = integer(rng, 1, 3);
    const rhs1 = a1 * x + b1 * y;
    const rhs2 = a2 * x - b2 * y;
    if (level === 1) {
      return finish(
        {
          prompt: "Löse das lineare Gleichungssystem.",
          given: [`${fmt(a1)}x + ${fmt(b1)}y = ${fmt(rhs1)}`, `${fmt(a2)}x − ${fmt(b2)}y = ${fmt(rhs2)}`],
          formulaHint: "Addiere ein passendes Vielfaches der Gleichungen, um eine Variable zu eliminieren.",
          fields: [number("x =", x, "", 0), number("y =", y, "", 0)],
          steps: [
            `Eliminiere y durch geeignete Kombination der Gleichungen.`,
            `Einsetzen und Probe ergibt x = ${fmt(x)} und y = ${fmt(y)}.`,
            `Lösung: <strong>(x | y) = (${fmt(x)} | ${fmt(y)})</strong>.`,
          ],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Ein LGS mit zwei Unbekannten wird durch eine erweiterte Matrix beschrieben. Bestimme die Lösungsmenge.",
        given: [`Matrix [${fmt(a1)}, ${fmt(b1)} | ${fmt(rhs1)}]`, `[${fmt(a2)}, −${fmt(b2)} | ${fmt(rhs2)}]`],
        formulaHint: "Wende das Gauß-Verfahren an oder löse durch Einsetzen.",
        fields: [number("x =", x, "", 0), number("y =", y, "", 0)],
        steps: [
          `Die Determinante ist ${fmt(a1 * (b2 * -1) - b1 * a2)} ≠ 0, also eindeutige Lösung.`,
          `Gauß-Verfahren oder Einsetzen liefert x = ${fmt(x)}, y = ${fmt(y)}.`,
          `Lösungsmenge: <strong>(${fmt(x)} | ${fmt(y)})</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const p = integer(rng, 4, 8);
    const q = integer(rng, 2, 6);
    const total = p + q;
    const cost1 = integer(rng, 2, 4);
    const cost2 = cost1 + integer(rng, 1, 3);
    const totalCost = cost1 * p + cost2 * q;
    return finish(
      {
        prompt:
          "Ein Händler mischt zwei Sorten. Wie viele Kilogramm jeder Sorte werden benötigt?",
        given: [`Menge gesamt = ${fmt(total)} kg`, `Preis Sorte 1 = ${fmt(cost1)} Euro/kg`, `Preis Sorte 2 = ${fmt(cost2)} Euro/kg`, `Gesamtkosten = ${fmt(totalCost)} Euro`],
        formulaHint: "x + y = Gesamtmenge und cost1·x + cost2·y = Gesamtkosten.",
        fields: [number("Menge Sorte 1 =", p, "kg", 0), number("Menge Sorte 2 =", q, "kg", 0)],
        steps: [
          `Gleichungen: x + y = ${fmt(total)} und ${fmt(cost1)}x + ${fmt(cost2)}y = ${fmt(totalCost)}.`,
          `Einsetzen y = ${fmt(total)} − x liefert x = ${fmt(p)}, y = ${fmt(q)}.`,
          `Also <strong>${fmt(p)} kg</strong> und <strong>${fmt(q)} kg</strong>.`,
        ],
      },
      level,
    );
  }
  return finish(
    {
      prompt:
        "Bei einem LGS entsteht in der Stufenform eine widersprüchliche Zeile. Bestimme die Lösungsmenge und begründe sie.",
      given: [`Stufenform: [1, 2 | 3]`, `[0, 0 | 0], [0, 0 | ${fmt(4)}]`],
      formulaHint: "Eine Zeile (0 0 0 | c) mit c ≠ 0 widerspricht der Gleichung 0 = c.",
      fields: [choice("Lösungsmenge", ["leer", "eine Lösung", "unendlich viele Lösungen"], 0)],
      steps: ["Die dritte Zeile bedeutet 0 = 4.", "Das ist ein Widerspruch.", `Also ist die Lösungsmenge <strong>leer</strong>.`],
    },
    level,
  );
};

const n15 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const x = integer(rng, 1, 4);
  const y = integer(rng, -4, 4);
  const z = integer(rng, -3, 3);
  const u = integer(rng, 1, 4);
  const v = integer(rng, -4, 4);
  const w = integer(rng, -3, 3);
  if (variant === 0) {
    if (level === 1) {
      const value = x * u + y * v + z * w;
      return finish(
        {
          prompt: "Berechne das Skalarprodukt der beiden Vektoren.",
          given: [`a→ = (${fmt(x)}; ${fmt(y)}; ${fmt(z)})`, `b→ = (${fmt(u)}; ${fmt(v)}; ${fmt(w)})`],
          formulaHint: "a→·b→ = x·u + y·v + z·w.",
          fields: [number("a→ · b→ =", value, "", 0)],
          steps: [`a→·b→ = ${fmt(x)}·${fmt(u)} + (${fmt(y)})·(${fmt(v)}) + (${fmt(z)})·(${fmt(w)}).`, `= ${fmt(x * u)} + ${fmt(y * v)} + ${fmt(z * w)} = ${fmt(value)}.`, `Das Skalarprodukt ist <strong>${fmt(value)}</strong>.`],
        },
        level,
      );
    }
    const t = integer(rng, 1, 4);
    const c = x * t;
    return finish(
      {
        prompt:
          "Bestimme den Wert des Parameters t, für den die beiden Vektoren orthogonal sind.",
        given: [`a→ = (t; ${fmt(y)}; ${fmt(z)})`, `b→ = (${fmt(c)}; ${fmt(v)}; ${fmt(w)})`],
        formulaHint: "Orthogonalität: a→·b→ = t·c + y·v + z·w = 0.",
        fields: [number("t =", -((y * v + z * w) / c), "", 3)],
        steps: [`Skalarprodukt: t·${fmt(c)} + (${fmt(y * v)}) + (${fmt(z * w)}) = 0.`, `t·${fmt(c)} = ${fmt(-(y * v + z * w))}.`, `Also t = <strong>${fmt(-((y * v + z * w) / c), 3)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Beurteile die Lage der Vektoren zueinander anhand des Skalarprodukts.",
        given: [`a→ = (${fmt(x)}; ${fmt(0)}; ${fmt(0)})`, `b→ = (${fmt(0)}; ${fmt(u)}; ${fmt(0)})`],
        formulaHint: "Dot = 0 bedeutet orthogonal, dot > 0 spitz, dot < 0 stumpf.",
        fields: [choice("Lage", ["orthogonal", "parallel", "windschief"], 0)],
        steps: [`a→·b→ = ${fmt(x)}·0 + 0·${fmt(u)} + 0·0 = 0.`, "Ein Skalarprodukt 0 bedeutet Orthogonalität.", `Also sind die Vektoren <strong>orthogonal</strong>.`],
      },
      level,
    );
  }
  const target = integer(rng, 4, 7);
  const c = z;
  const t = Math.sqrt(target * target - c * c);
  return finish(
    {
      prompt:
        "Ein Vektor hängt von einem Parameter t ab. Bestimme den positiven Wert t, für den sein Betrag gleich der Vorgabe ist.",
      given: [`a→(t) = (t; 0; ${fmt(c)})`, `|a→(t)| = ${fmt(target)}`],
      formulaHint: "Betragsgleichung quadrieren: t² + c² = L².",
      fields: [number("t =", t, "", 3)],
      steps: [`t² + ${fmt(c)}² = ${fmt(target)}².`, `t² = ${fmt(target * target - c * c)}.`, `Positiv: t = <strong>${fmt(t, 3)}</strong>.`],
    },
    level,
  );
};

const n16 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const x = integer(rng, 1, 3);
  const y = integer(rng, 1, 3);
  const z = integer(rng, 0, 2);
  const u = integer(rng, 1, 3);
  const v = integer(rng, 0, 2);
  const w = integer(rng, 1, 3);
  const cx = y * w - z * v;
  const cy = z * u - x * w;
  const cz = x * v - y * u;
  const area = Math.hypot(cx, cy, cz);
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Berechne den Betrag des Kreuzprodukts und damit die Fläche des Spannparallelogramms.",
          given: [`a→ = (${fmt(x)}; ${fmt(y)}; ${fmt(z)})`, `b→ = (${fmt(u)}; ${fmt(v)}; ${fmt(w)})`],
          formulaHint: "a→ × b→ = (y·w − z·v; z·u − x·w; x·v − y·u); |a→ × b→| ist die Fläche.",
          fields: [number("Fläche =", area, "", 3)],
          steps: [`a→ × b→ = (${fmt(cx)}; ${fmt(cy)}; ${fmt(cz)}).`, `Betrag: √(${fmt(cx * cx)} + ${fmt(cy * cy)} + ${fmt(cz * cz)}).`, `Fläche ≈ <strong>${fmt(area, 3)}</strong>.`],
        },
        level,
      );
    }
    const t0 = integer(rng, 1, 3);
    const k = integer(rng, 2, 3);
    return finish(
      {
        prompt:
          "Bestimme den Wert des Parameters t, für den die beiden Vektoren kollinear sind.",
        given: [`a→(t) = (t; ${fmt(y)}; ${fmt(z)})`, `b→ = (${fmt(k * t0)}; ${fmt(k * y)}; ${fmt(k * z)})`],
        formulaHint: "Kollinear heißt a→(t) = r·b→; hier ist r = 1/k und t positiv.",
        fields: [number("t =", t0, "", 0)],
        steps: [`b→ = ${fmt(k)}·(${fmt(t0)}; ${fmt(y)}; ${fmt(z)}).`, `Damit ist a→(${fmt(t0)}) = (1/${fmt(k)})·b→.`, `Kollinear für <strong>t = ${fmt(t0)}</strong>.`],
      },
      level,
    );
  }
  if (level === 1) {
    const triangle = area / 2;
    return finish(
      {
        prompt: "Berechne den Flächeninhalt des Dreiecks, das von den beiden Vektoren aufgespannt wird.",
        given: [`a→ = (${fmt(x)}; ${fmt(y)}; ${fmt(z)})`, `b→ = (${fmt(u)}; ${fmt(v)}; ${fmt(w)})`],
        formulaHint: "A_Dreieck = ½·|a→ × b→|.",
        fields: [number("Fläche =", triangle, "", 3)],
        steps: [`a→ × b→ = (${fmt(cx)}; ${fmt(cy)}; ${fmt(cz)}) mit Betrag ${fmt(area, 3)}.`, `Dreiecksfläche = ½·${fmt(area, 3)}.`, `Also <strong>${fmt(triangle, 3)}</strong>.`],
      },
      level,
    );
  }
  const t = integer(rng, 1, 3);
  const target = 2 * t;
  return finish(
    {
      prompt:
        "Die Vektoren a→(t) = (t; 0; 0) und b→ = (0; 2; 0) spannen ein Dreieck auf. Bestimme den positiven Wert t, für den die Dreiecksfläche den Vorgabewert hat.",
      given: [`a→(t) = (t; 0; 0)`, `b→ = (0; 2; 0)`, `Fläche des Dreiecks = ${fmt(target)}`],
      formulaHint: "a→ × b→ = (0; 0; 2t); Dreiecksfläche = ½·|2t| = t.",
      fields: [number("t =", target, "", 0)],
      steps: [`a→(t) × b→ = (0; 0; ${fmt(2)}·t) = (0; 0; 2t).`, `Betrag = |2t|; halbe Fläche = |t|.`, `Für t > 0 gilt t = <strong>${fmt(target)}</strong>.`],
      meta: { t },
    },
    level,
  );
};

const n17 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 1, 3);
  const b = integer(rng, 1, 3);
  const c = integer(rng, 1, 3);
  const det = a * b * c;
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Berechne das Volumen des Spats, der von den drei Vektoren aufgespannt wird.",
          given: [`a→ = (${fmt(a)}; 0; 0)`, `b→ = (0; ${fmt(b)}; 0)`, `c→ = (0; 0; ${fmt(c)})`],
          formulaHint: "V_Spat = |(a→ × b→)·c→|; hier ein Quader mit Kantenlängen a, b, c.",
          fields: [number("Volumen =", det, "", 0)],
          steps: [`a→ × b→ = (0; 0; ${fmt(a * b)}).`, `(a→ × b→)·c→ = ${fmt(a * b)}·${fmt(c)} = ${fmt(det)}.`, `Spatvolumen: <strong>${fmt(det)}</strong>.`],
        },
        level,
      );
    }
    const k = integer(rng, 1, 4);
    return finish(
      {
        prompt:
          "Die drei Vektoren sollen komplanar sein. Bestimme den Wert des Parameters t, für den das Spatprodukt null wird.",
        given: [`a→(t) = (t; ${fmt(k)}; 0)`, `b→ = (1; 1; 0)`, `c→ = (0; ${fmt(k)}; 1)`],
        formulaHint: "Bilde b→ × c→ und setze a→(t)·(b→ × c→) = 0.",
        fields: [number("t =", k, "", 0)],
        steps: [
          `b→ × c→ = (1; 1; 0) × (0; ${fmt(k)}; 1) = (1; −1; ${fmt(k)}).`,
          `a→(t)·(b→ × c→) = t − ${fmt(k)}.`,
          `Spatprodukt null liefert <strong>t = ${fmt(k)}</strong>.`,
        ],
        meta: { k },
      },
      level,
    );
  }
  const t = integer(rng, 1, 3);
  const targetVol = 2 * t;
  if (level === 1) {
    return finish(
      {
        prompt: "Berechne das Volumen der Pyramide mit parallelogrammförmiger Grundfläche.",
        given: [`a→ = (${fmt(a)}; 0; 0)`, `b→ = (0; ${fmt(b)}; 0)`, `c→ = (0; 0; ${fmt(c)})`],
        formulaHint: "V_Pyramide = 1/3·|(a→ × b→)·c→|.",
        fields: [number("Volumen =", det / 3, "", 2)],
        steps: [`Spatprodukt: ${fmt(det)}.`, `Pyramide: ein Drittel davon, also ${fmt(det / 3, 2)}.`, `Volumen: <strong>${fmt(det / 3, 2)}</strong>.`],
      },
      level,
    );
  }
  return finish(
    {
      prompt:
        "Die Vektoren a→(t) = (t; 0; 0), b→ = (0; 1; 0) und c→ = (0; 0; 2) spannen einen Spat auf. Bestimme den positiven Wert t für das vorgegebene Spatvolumen.",
      given: [`a→(t) = (t; 0; 0)`, `b→ = (0; 1; 0)`, `c→ = (0; 0; 2)`, `Spatvolumen = ${fmt(targetVol)}`],
      formulaHint: "Spatvolumen = |t·1·2| = 2t für t > 0.",
      fields: [number("t =", targetVol / 2, "", 0)],
      steps: ["Das Spatprodukt ist t·1·2 = 2t.", `Für t > 0 gilt 2t = ${fmt(targetVol)}.`, `Also t = <strong>${fmt(targetVol / 2)}</strong>.`],
    },
    level,
  );
};

const n18 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const p = integer(rng, 1, 4);
  const d1 = integer(rng, 1, 4);
  const t = integer(rng, 1, 3);
  const x = p + t * d1;
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Bestimme die x-Koordinate des Punktes auf der Geraden zum Parameter t.",
          given: [`g: x→ = (${fmt(p)}; 0; 0) + t·(${fmt(d1)}; 0; 0)`, `t = ${fmt(t)}`],
          formulaHint: "Setze t in die Geradengleichung ein.",
          fields: [number("x =", x, "", 0)],
          steps: [`x = ${fmt(p)} + ${fmt(t)}·${fmt(d1)}.`, `= ${fmt(x)}.`, `Die x-Koordinate ist <strong>${fmt(x)}</strong>.`],
        },
        level,
      );
    }
    const u = integer(rng, 1, 3);
    const v = integer(rng, 1, 3);
    return finish(
      {
        prompt:
          "Bestimme einen Normalenvektor der Ebene aus zwei Spannvektoren.",
        given: [`u→ = (${fmt(d1)}; 0; 1)`, `v→ = (0; ${fmt(u)}; ${fmt(v)})`],
        formulaHint: "n→ = u→ × v→.",
        fields: [number("x-Komponente =", -u, "", 0), number("y-Komponente =", -v * d1, "", 0), number("z-Komponente =", d1 * u, "", 0)],
        steps: [
          `u→ × v→ = (0·${fmt(v)} − 1·${fmt(u)}; 1·0 − ${fmt(d1)}·${fmt(v)}; ${fmt(d1)}·${fmt(u)} − 0·0).`,
          `= (${fmt(-u)}; ${fmt(-v * d1)}; ${fmt(d1 * u)}).`,
          `Der Normalenvektor hat die Komponenten <strong>${fmt(-u)}, ${fmt(-v * d1)}, ${fmt(d1 * u)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const a = integer(rng, 1, 4);
    const b = integer(rng, 1, 4);
    const c = integer(rng, 1, 4);
    const x0 = integer(rng, 1, 3);
    const y0 = integer(rng, 1, 3);
    const z0 = integer(rng, 1, 3);
    const d = a * x0 + b * y0 + c * z0;
    return finish(
      {
        prompt: "Bestimme die rechte Seite d der Koordinatenform, wenn der Punkt P in der Ebene liegt.",
        given: [`E: ${fmt(a)}x + ${fmt(b)}y + ${fmt(c)}z = d`, `P(${fmt(x0)} | ${fmt(y0)} | ${fmt(z0)})`],
        formulaHint: "Setze P in die Ebenengleichung ein und löse nach d.",
        fields: [number("d =", d, "", 0)],
        steps: [`d = ${fmt(a)}·${fmt(x0)} + ${fmt(b)}·${fmt(y0)} + ${fmt(c)}·${fmt(z0)}.`, `= ${fmt(a * x0)} + ${fmt(b * y0)} + ${fmt(c * z0)} = ${fmt(d)}.`, `Also d = <strong>${fmt(d)}</strong>.`],
      },
      level,
    );
  }
  const a = integer(rng, 1, 3);
  const b = integer(rng, 1, 3);
  const c = integer(rng, 1, 3);
  const x0 = integer(rng, 1, 3);
  const y0 = integer(rng, 1, 3);
  const z0 = integer(rng, 1, 3);
  const d = a * x0 + b * y0 + c * z0;
  const on = a * (x0 + 1) + b * y0 + c * z0;
  return finish(
    {
      prompt: "Prüfe, ob der Punkt P in der Ebene liegt.",
      given: [`E: ${fmt(a)}x + ${fmt(b)}y + ${fmt(c)}z = ${fmt(d)}`, `P(${fmt(x0 + 1)} | ${fmt(y0)} | ${fmt(z0)})`],
      formulaHint: "Setze die Koordinaten von P in die linke Seite ein und vergleiche mit d.",
      fields: [yesNo("liegt P in E?", false), number("linke Seite =", on, "", 0)],
      steps: [`Linke Seite: ${fmt(a)}·${fmt(x0 + 1)} + ${fmt(b)}·${fmt(y0)} + ${fmt(c)}·${fmt(z0)} = ${fmt(on)}.`, `Wegen ${fmt(on)} ≠ ${fmt(d)} liegt P nicht in E.`, `Ergebnis: <strong>nein</strong>, linke Seite <strong>${fmt(on)}</strong>.`],
    },
    level,
  );
};

const n19 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 1, 3);
  const b = integer(rng, 1, 3);
  const c = integer(rng, 1, 3);
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Bestimme die Lage der beiden Geraden.",
          given: [`g: x→ = (0; 0; 0) + t·(1; 0; 0)`, `h: x→ = (0; 1; 0) + s·(1; 0; 0)`],
          formulaHint: "Die Richtungsvektoren sind gleich; die Aufpunkte liegen nicht auf derselben Geraden.",
          fields: [choice("Lage", ["parallel", "identisch", "schneidend", "windschief"], 0)],
          steps: ["Die Richtungsvektoren (1; 0; 0) sind kollinear.", "Der Aufpunkt (0; 1; 0) von h liegt nicht auf g.", "Also sind die Geraden <strong>parallel</strong>."],
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Bestimme den Schnittpunkt der Geraden g mit der Ebene E.",
        given: [`g: x→ = (0; 0; 0) + t·(${fmt(a)}; ${fmt(b)}; ${fmt(c)})`, `E: x + y + z = ${fmt(2 * (a + b + c))}`],
        formulaHint: "Setze die Geradenkoordinaten in die Ebenengleichung ein: (a+b+c)t = rechte Seite.",
        fields: [number("t =", 2, "", 0), number("x =", 2 * a, "", 0), number("y =", 2 * b, "", 0), number("z =", 2 * c, "", 0)],
        steps: [
          `Einsetzen in E: (${fmt(a)} + ${fmt(b)} + ${fmt(c)})t = ${fmt(2 * (a + b + c))}.`,
          `Also t = 2.`,
          `Durchstoßpunkt: <strong>(${fmt(2 * a)} | ${fmt(2 * b)} | ${fmt(2 * c)})</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    const m = integer(rng, 1, 3);
    const deg = (Math.acos(1 / Math.sqrt(1 + m * m)) * 180) / Math.PI;
    return finish(
      {
        prompt: "Bestimme den Schnittwinkel zwischen den beiden Richtungsvektoren als spitzen Winkel.",
        given: [`u→ = (1; 0; 0)`, `v→ = (1; ${fmt(m)}; 0)`],
        formulaHint: "cos φ = |u→·v→|/(|u→||v→|).",
        fields: [number("φ in Grad =", deg, "", 1)],
        steps: [
          `u→·v→ = 1, |u→| = 1, |v→| = √(${fmt(1 + m * m)}) ≈ ${fmt(Math.sqrt(1 + m * m), 4)}.`,
          `cos φ = 1/√(${fmt(1 + m * m)}) ≈ ${fmt(1 / Math.sqrt(1 + m * m), 4)}.`,
          `Also φ ≈ <strong>${fmt(deg, 1)}°</strong>.`,
        ],
      },
      level,
    );
  }
  const m = integer(rng, 1, 3);
  const deg = (Math.asin(1 / Math.sqrt(1 + m * m)) * 180) / Math.PI;
  return finish(
    {
      prompt:
        "Bestimme den Schnittwinkel zwischen der Geraden mit Richtung u→ und der Ebene mit Normalenvektor n→.",
      given: [`u→ = (1; 0; 0)`, `n→ = (1; ${fmt(m)}; 0)`],
      formulaHint: "sin φ = |u→·n→|/(|u→||n→|).",
      fields: [number("φ in Grad =", deg, "", 1)],
      steps: [
        `u→·n→ = 1, |u→| = 1, |n→| = √(${fmt(1 + m * m)}) ≈ ${fmt(Math.sqrt(1 + m * m), 4)}.`,
        `sin φ = 1/√(${fmt(1 + m * m)}) ≈ ${fmt(1 / Math.sqrt(1 + m * m), 4)}.`,
        `Also φ ≈ <strong>${fmt(deg, 1)}°</strong>.`,
      ],
    },
    level,
  );
};

const n20 = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 1, 3);
  const b = integer(rng, 1, 3);
  const c = integer(rng, 1, 3);
  const x0 = integer(rng, 1, 3);
  const y0 = integer(rng, 1, 3);
  const z0 = integer(rng, 1, 3);
  const d = a * x0 + b * y0 + c * z0 + integer(rng, 1, 4);
  if (variant === 0) {
    if (level === 1) {
      const dist = Math.abs(a * x0 + b * y0 + c * z0 - d) / Math.hypot(a, b, c);
      return finish(
        {
          prompt: "Berechne den Abstand des Punktes von der Ebene.",
          given: [`E: ${fmt(a)}x + ${fmt(b)}y + ${fmt(c)}z = ${fmt(d)}`, `P(${fmt(x0)} | ${fmt(y0)} | ${fmt(z0)})`],
          formulaHint: "d(P,E) = |a·x₀ + b·y₀ + c·z₀ − d|/|n→|.",
          fields: [number("Abstand =", dist, "", 3)],
          steps: [`n→ = (${fmt(a)}; ${fmt(b)}; ${fmt(c)}), |n→| = √${fmt(a * a + b * b + c * c)}.`, `Einsetzen: |${fmt(a * x0 + b * y0 + c * z0)} − ${fmt(d)}| = ${fmt(Math.abs(a * x0 + b * y0 + c * z0 - d))}.`, `Abstand ≈ <strong>${fmt(dist, 3)}</strong>.`],
        },
        level,
      );
    }
    const k = (a * x0 + b * y0 + c * z0 - d) / (a * a + b * b + c * c);
    const fx = x0 - k * a;
    return finish(
      {
        prompt:
          "Berechne den Lotfußpunkt des Punktes P bezüglich der Ebene E.",
        given: [`E: ${fmt(a)}x + ${fmt(b)}y + ${fmt(c)}z = ${fmt(d)}`, `P(${fmt(x0)} | ${fmt(y0)} | ${fmt(z0)})`],
        formulaHint: "F = P − ((n→·p→ − d)/|n→|²)·n→.",
        fields: [number("x =", fx, "", 3), number("y =", y0 - k * b, "", 3), number("z =", z0 - k * c, "", 3)],
        steps: [
          `n→·p→ − d = ${fmt(a * x0 + b * y0 + c * z0 - d)}, |n→|² = ${fmt(a * a + b * b + c * c)}.`,
          `F = P − ${fmt(k, 3)}·n→ = (${fmt(fx, 3)} | ${fmt(y0 - k * b, 3)} | ${fmt(z0 - k * c, 3)}).`,
          `Lotfußpunkt: <strong>(${fmt(fx, 3)} | ${fmt(y0 - k * b, 3)} | ${fmt(z0 - k * c, 3)})</strong>.`,
        ],
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Bestimme den Abstand des Punktes P von der Geraden g.",
        given: [`g: x→ = (0; 0; 0) + t·(1; 0; 0)`, `P(1 | ${fmt(b)} | ${fmt(c)})`],
        formulaHint: "Lotfußpunkt ist (1 | 0 | 0); Abstand ist der Betrag des Vektors von F nach P.",
        fields: [number("Abstand =", Math.hypot(b, c), "", 3)],
        steps: [`Der Lotfußpunkt von P auf der x-Achse ist F(1 | 0 | 0).`, `PF→ = (0; ${fmt(b)}; ${fmt(c)}).`, `Abstand = √(${fmt(b * b)} + ${fmt(c * c)}) ≈ <strong>${fmt(Math.hypot(b, c), 3)}</strong>.`],
      },
      level,
    );
  }
  const k = (a * x0 + b * y0 + c * z0 - d) / (a * a + b * b + c * c);
  const sx = x0 - 2 * k * a;
  return finish(
    {
      prompt:
        "Spiegle den Punkt P an der Ebene E. Bestimme die x-Koordinate des Spiegelpunktes S.",
      given: [`E: ${fmt(a)}x + ${fmt(b)}y + ${fmt(c)}z = ${fmt(d)}`, `P(${fmt(x0)} | ${fmt(y0)} | ${fmt(z0)})`],
      formulaHint: "S = P − 2·((n→·p→ − d)/|n→|²)·n→.",
      fields: [number("x-Koordinate von S =", sx, "", 3)],
      steps: [
        `n→·p→ − d = ${fmt(a * x0 + b * y0 + c * z0 - d)}, |n→|² = ${fmt(a * a + b * b + c * c)}.`,
        `k = (n→·p→ − d)/|n→|² = ${fmt(k, 3)}.`,
        `S = P − 2k·n→ hat die x-Koordinate <strong>${fmt(sx, 3)}</strong>.`,
      ],
    },
    level,
  );
};

const t10b = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const p = integer(rng, 1, 4);
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Bestimme die Polstelle und den y-Achsenabschnitt der schrägen Asymptote der gebrochenrationalen Funktion.",
          given: [`f(x) = x²/(x − ${fmt(p)})`],
          formulaHint: "Polynomdivision: x²/(x − p) = x + p + p²/(x − p); der Restterm verschwindet für x → ±∞.",
          fields: [number("Polstelle x =", p, "", 0), number("y-Achsenabschnitt der Asymptote =", p, "", 0)],
          steps: [
            `Der Nenner x − ${fmt(p)} ist null für x = ${fmt(p)}; dort liegt eine Polstelle.`,
            `Polynomdivision: x² : (x − ${fmt(p)}) = x + ${fmt(p)} + ${fmt(p * p)}/(x − ${fmt(p)}).`,
            `Für x → ±∞ verschwindet der Bruch; die Asymptote y = x + ${fmt(p)} hat den y-Achsenabschnitt <strong>${fmt(p)}</strong>, die Polstelle ist <strong>x = ${fmt(p)}</strong>.`,
          ],
          meta: { p },
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Ein technischer Kennlinienverlauf folgt der Zuordnung f(x) = x²/(x − p). Untersuche das Verhalten am Rand des Definitionsbereichs und bestimme die Gleichung der schrägen Asymptote.",
        given: [`Funktionsterm: f(x) = x²/(x − ${fmt(p)})`, `Definitionsbereich: 𝔻 = ℝ \\ {${fmt(p)}}`],
        formulaHint: "Führe eine Polynomdivision durch; der ganzrationale Anteil ist die schräge Asymptote.",
        fields: [number("Polstelle x =", p, "", 0), number("y-Achsenabschnitt der Asymptote =", p, "", 0)],
        steps: [
          `Die Definitionslücke x = ${fmt(p)} ist nicht hebbar, also eine Polstelle.`,
          `Division liefert f(x) = x + ${fmt(p)} + ${fmt(p * p)}/(x − ${fmt(p)}).`,
          `Damit ist die Asymptote y = x + ${fmt(p)} mit Achsenabschnitt <strong>${fmt(p)}</strong>; Polstelle <strong>x = ${fmt(p)}</strong>.`,
        ],
        meta: { p },
      },
      level,
    );
  }
  if (level === 1) {
    return finish(
      {
        prompt: "Bestimme die Koordinaten des Tiefpunkts des Graphen von f mithilfe der ersten Ableitung.",
        given: [`f(x) = x²/(x − ${fmt(p)})`],
        formulaHint: "f′(x) = x(x − 2p)/(x − p)²; setze f′(x) = 0 und prüfe den Vorzeichenwechsel.",
        fields: [number("x-Koordinate des Tiefpunkts =", 2 * p, "", 0), number("y-Koordinate des Tiefpunkts =", 4 * p, "", 0)],
        steps: [
          `Quotientenregel: f′(x) = (2x(x − ${fmt(p)}) − x²)/(x − ${fmt(p)})² = x(x − ${fmt(2 * p)})/(x − ${fmt(p)})².`,
          `f′(x) = 0 liefert x = 0 und x = ${fmt(2 * p)}.`,
          `Bei x = ${fmt(2 * p)} wechselt f′ von − nach +; mit f(${fmt(2 * p)}) = ${fmt(4 * p)} ist der Tiefpunkt <strong>T(${fmt(2 * p)} | ${fmt(4 * p)})</strong>.`,
        ],
        meta: { p, xT: 2 * p, yT: 4 * p },
      },
      level,
    );
  }
  if (rng.next() < 0.5) {
    return finish(
      {
        prompt:
          "Ein Graph der Funktionsschar f(x) = x²/(x − p) soll für eine Skizze im Hinblick auf seine Wertemenge beurteilt werden. Bestimme die Wertemenge und den Tiefpunkt.",
        given: [`Funktionsterm: f(x) = x²/(x − ${fmt(p)})`, `Polstelle bei x = ${fmt(p)}`],
        formulaHint: "Bestimme Hoch- und Tiefpunkt; die Äste nehmen die Werte außerhalb des Intervalls zwischen den Extremwerten an.",
        fields: [
          choice("Wertemenge 𝕎", [`(−∞; 0] ∪ [${fmt(4 * p)}; ∞)`, `(−∞; 0) ∪ (${fmt(4 * p)}; ∞)`, `[0; ${fmt(4 * p)}]`], 0),
          number("y-Koordinate des Tiefpunkts =", 4 * p, "", 0),
        ],
        steps: [
          `Extrema: f′(x) = x(x − ${fmt(2 * p)})/(x − ${fmt(p)})² = 0 liefert H(0 | 0) und T(${fmt(2 * p)} | ${fmt(4 * p)}).`,
          `Der linke Ast erreicht höchstens y = 0, der rechte Ast mindestens y = ${fmt(4 * p)}; dazwischen liegt kein Punkt des Graphen.`,
          `Also 𝕎 = <strong>(−∞; 0] ∪ [${fmt(4 * p)}; ∞)</strong> und der Tiefpunkt hat y = <strong>${fmt(4 * p)}</strong>.`,
        ],
        meta: { p, yT: 4 * p },
      },
      level,
    );
  }
  let s = integer(rng, 0, 3);
  let wp = integer(rng, 1, 4);
  if (s === wp) wp = (wp % 4) + 1;
  const c = integer(rng, -3, 3);
  const q = wp - s;
  const num = s === 0 ? "x³" : `${shifted(s)}³`;
  const den = `(x − ${fmt(wp)})`;
  const cTerm = c === 0 ? "" : c < 0 ? ` − ${fmt(-c)}` : ` + ${fmt(c)}`;
  return finish(
    {
      prompt:
        "Für die Kurvendiskussion einer gebrochenrationalen Funktion soll der Wendepunkt bestimmt werden. Berechne seine Koordinaten über die zweite Ableitung.",
      given: [`f(x) = ${num}/${den}${cTerm}`, `Definitionsbereich: 𝔻 = ℝ \\ {${fmt(wp)}}`],
      formulaHint: "f″(x) = 2 + 2·(p − s)³/(x − p)³; setze f″(x) = 0 und prüfe den Vorzeichenwechsel.",
      fields: [number("x-Koordinate des Wendepunkts =", s, "", 0), number("y-Koordinate des Wendepunkts =", c, "", 0)],
      steps: [
        `Mit s = ${fmt(s)} und p = ${fmt(wp)} ist f″(x) = 2 + 2·(${fmt(q)})³/(x − ${fmt(wp)})³.`,
        `f″(x) = 0 führt auf x − ${fmt(wp)} = −(${fmt(q)}) und damit x = ${fmt(s)}.`,
        `Dort wechselt f″ das Vorzeichen, und f(${fmt(s)}) = ${fmt(c)}; der Wendepunkt ist <strong>W(${fmt(s)} | ${fmt(c)})</strong>.`,
      ],
      meta: { p: wp, s, c, q },
    },
    level,
  );
};

const t13b = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const r = integer(rng, 2, 5);
  const b = integer(rng, 2, 5);
  if (variant === 0) {
    if (level === 1) {
      const total = r + b;
      const prob = (r / total) * (b / (total - 1));
      return finish(
        {
          prompt: "In einer Urne liegen rote und blaue Kugeln. Es wird zweimal ohne Zurücklegen gezogen. Bestimme die Wahrscheinlichkeit für die Reihenfolge rot, dann blau mit der Pfadregel.",
          given: [`Urne: ${fmt(r)} rote Kugeln, ${fmt(b)} blaue Kugeln`, "Ziehen ohne Zurücklegen: 2 Kugeln"],
          formulaHint: "P(rb) = P(erste rot)·P(zweite blau | erste rot) = r/(r + b) · b/(r + b − 1).",
          fields: [number("P(rb) =", prob, "", 4)],
          steps: [
            `Erster Zug rot: P(rot) = ${fmt(r)}/${fmt(total)}.`,
            `Zweiter Zug blau ohne Zurücklegen: P(blau|rot) = ${fmt(b)}/${fmt(total - 1)}.`,
            `Pfadregel: P(rb) = ${fmt(r)}/${fmt(total)} · ${fmt(b)}/${fmt(total - 1)} = <strong>${fmt(prob, 4)}</strong>.`,
          ],
          meta: { r, b, total, prob },
        },
        level,
      );
    }
    const digits = Array.from({ length: 8 }, () => integer(rng, 0, 9));
    const redCount = digits.filter((d) => d <= 5).length;
    const freq = redCount / digits.length;
    return finish(
      {
        prompt:
          "Eine Simulation verwendet Zufallsziffern: 0 bis 5 stehen für eine rote, 6 bis 9 für eine blaue Kugel. Bestimme die relative Häufigkeit der roten Kugeln in der erzeugten Ziffernfolge.",
        given: [`Zufallsziffern: ${digits.join("; ")}`, "Zuordnung: 0 bis 5 → rot, 6 bis 9 → blau"],
        formulaHint: "Zähle die Ziffern von 0 bis 5 und teile durch die Anzahl aller Ziffern.",
        fields: [number("relative Häufigkeit für rot =", freq, "", 4)],
        steps: [
          `Von den ${fmt(digits.length)} Ziffern liegen ${fmt(redCount)} zwischen 0 und 5 und stehen für rot.`,
          `h(rot) = ${fmt(redCount)}/${fmt(digits.length)}.`,
          `Also ist die relative Häufigkeit <strong>${fmt(freq, 4)}</strong>.`,
        ],
        meta: { r, b, redCount, total: digits.length, freq },
      },
      level,
    );
  }
  if (level === 1) {
    const total = r + b;
    const prob = 2 * (r / total) * (b / total);
    return finish(
      {
        prompt: "In einer Urne liegen rote und blaue Kugeln. Es wird zweimal mit Zurücklegen gezogen. Bestimme die Wahrscheinlichkeit, dass die beiden Kugeln verschiedenfarbig sind.",
        given: [`Urne: ${fmt(r)} rote Kugeln, ${fmt(b)} blaue Kugeln`, "Ziehen mit Zurücklegen: 2 Kugeln"],
        formulaHint: "P(verschiedenfarbig) = 2 · r/(r + b) · b/(r + b).",
        fields: [number("P(verschiedenfarbig) =", prob, "", 4)],
        steps: [
          `P(rot) = ${fmt(r)}/${fmt(total)} und P(blau) = ${fmt(b)}/${fmt(total)}; mit Zurücklegen bleiben die Wahrscheinlichkeiten gleich.`,
          `Zwei Reihenfolgen (rb und br): P = 2 · ${fmt(r)}/${fmt(total)} · ${fmt(b)}/${fmt(total)}.`,
          `Damit ist P(verschiedenfarbig) = <strong>${fmt(prob, 4)}</strong>.`,
        ],
        meta: { r, b, total, prob },
      },
      level,
    );
  }
  const total = r + b;
  const prob = 2 * (r / total) * (b / (total - 1));
  return finish(
    {
      prompt:
        "Aus einer Urne werden zwei Kugeln ohne Zurücklegen gezogen. Ein Versuchsprotokoll soll die Wahrscheinlichkeit dafür angeben, dass die beiden Kugeln verschiedenfarbig sind. Bestimme sie mit der Pfadregel.",
      given: [`Urne: ${fmt(r)} rote Kugeln, ${fmt(b)} blaue Kugeln`, "Ziehung: 2 Kugeln ohne Zurücklegen", "Ereignis: verschiedene Farben"],
      formulaHint: "Es gibt die Pfade rb und br; jeder Pfad wird mit der Pfadregel berechnet und die Ergebnisse werden addiert.",
      fields: [number("P(verschiedenfarbig) =", prob, "", 4)],
      steps: [
        `Pfad rb: ${fmt(r)}/${fmt(total)} · ${fmt(b)}/${fmt(total - 1)}.`,
        `Pfad br: ${fmt(b)}/${fmt(total)} · ${fmt(r)}/${fmt(total - 1)}.`,
        `Summe: 2 · ${fmt(r)}/${fmt(total)} · ${fmt(b)}/${fmt(total - 1)} = <strong>${fmt(prob, 4)}</strong>.`,
      ],
      meta: { r, b, total, prob },
    },
    level,
  );
};

const n4b = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  const a = integer(rng, 1, 5);
  if (variant === 0) {
    if (level === 1) {
      return finish(
        {
          prompt: "Berechne das uneigentliche Integral erster Art über den unbeschränkten Integrationsbereich.",
          given: [`∫ von 1 bis ∞ über ${fmt(a)}/x² dx`],
          formulaHint: "Stammfunktion −a/x; berechne lim(B→∞) ∫₁^B a/x² dx = lim a(1 − 1/B).",
          fields: [number("Wert =", a, "", 2)],
          steps: [
            `Stammfunktion: −${fmt(a)}/x.`,
            `∫₁^B ${fmt(a)}/x² dx = ${fmt(a)}·(1 − 1/B).`,
            `Für B → ∞ geht 1/B gegen 0; das Integral konvergiert mit Wert <strong>${fmt(a)}</strong>.`,
          ],
          meta: { a },
        },
        level,
      );
    }
    return finish(
      {
        prompt:
          "Ein Flächenstück zwischen dem Graphen von f(x) = a/(x + 1)² und der x-Achse reicht von x = 0 bis ins Unendliche. Bestimme seinen endlichen Flächeninhalt durch einen Grenzübergang.",
        given: [`f(x) = ${fmt(a)}/(x + 1)²`, "Integrationsbereich: x von 0 bis ∞"],
        formulaHint: "Stammfunktion −a/(x + 1); bilde lim(B→∞) der Fläche bis zur Grenze B.",
        fields: [number("Flächeninhalt =", a, "", 2)],
        steps: [
          `Stammfunktion: −${fmt(a)}/(x + 1).`,
          `∫₀^B ${fmt(a)}/(x + 1)² dx = ${fmt(a)} − ${fmt(a)}/(B + 1).`,
          `Für B → ∞ verschwindet der zweite Term; die unbegrenzte Fläche hat den Inhalt <strong>${fmt(a)}</strong>.`,
        ],
        meta: { a },
      },
      level,
    );
  }
  if (level === 1) {
    const value = 2 * a;
    return finish(
      {
        prompt: "Berechne das uneigentliche Integral zweiter Art mit einer Integrationsgrenze an der Polstelle des Integranden.",
        given: [`∫ von 0 bis 1 über ${fmt(a)}/√x dx`],
        formulaHint: "Stammfunktion 2a·√x; bilde lim(ε→0+) des Integrals von ε bis 1.",
        fields: [number("Wert =", value, "", 2)],
        steps: [
          `Stammfunktion: 2·${fmt(a)}·√x.`,
          `∫ von ε bis 1 über ${fmt(a)}/√x dx = 2·${fmt(a)}·(1 − √ε).`,
          `Für ε → 0+ konvergiert das Integral gegen <strong>${fmt(value)}</strong>.`,
        ],
        meta: { a, value },
      },
      level,
    );
  }
  return finish(
    {
      prompt:
        "Eine Fläche zwischen dem Graphen von f(x) = a/x und der x-Achse erstreckt sich von x = 1 bis ins Unendliche. Prüfe rechnerisch, ob der Flächeninhalt endlich ist.",
      given: [`f(x) = ${fmt(a)}/x`, "Integrationsbereich: x von 1 bis ∞"],
      formulaHint: "∫₁^B a/x dx = a·ln B; prüfe das Verhalten für B → ∞.",
      fields: [choice("Verhalten", ["konvergent", "divergent"], 1)],
      steps: [
        `Stammfunktion: ${fmt(a)}·ln x.`,
        `∫₁^B ${fmt(a)}/x dx = ${fmt(a)}·(ln B − ln 1) = ${fmt(a)}·ln B.`,
        `Für B → ∞ wächst ${fmt(a)}·ln B über jede Schranke; das Integral ist <strong>divergent</strong>.`,
      ],
      meta: { a },
    },
    level,
  );
};

const n4c = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    const p = integer(rng, 1, 4);
    const c = integer(rng, -3, 3);
    if (level === 1) {
      const dx = rng.pick([-3, -2, -1, 1, 2, 3]);
      const k = rng.pick([-3, -2, -1, 1, 2, 3]);
      const x0 = p + dx;
      const a = dx * k;
      const y0 = c + k;
      return finish(
        {
          prompt: "Der Graph einer gebrochenrationalen Funktion hat eine Polstelle, eine waagerechte Asymptote und geht durch den Punkt P. Bestimme den Parameter a in f(x) = a/(x − p) + c.",
          given: [
            `Polstelle x = ${fmt(p)}`,
            `waagerechte Asymptote y = ${fmt(c)}`,
            `P(${fmt(x0)} | ${fmt(y0)})`,
          ],
          formulaHint: "Setze P in f(x) = a/(x − p) + c ein und löse nach a auf: a = (y₀ − c)·(x₀ − p).",
          fields: [number("a =", a, "", 0)],
          steps: [
            `Aus der Polstelle folgt p = ${fmt(p)}, aus der Asymptote c = ${fmt(c)}.`,
            `Einsetzen von P: ${fmt(y0)} = a/(${fmt(x0)} − ${fmt(p)}) ${c < 0 ? "−" : "+"} ${fmt(Math.abs(c))}.`,
            `Also a = (${fmt(y0)} − (${fmt(c)}))·(${fmt(dx)}) = <strong>${fmt(a)}</strong>.`,
          ],
          meta: { p, c, dx, k, x0, y0, a },
        },
        level,
      );
    }
    const sign = integer(rng, -2, 2);
    const a = sign === 0 ? 1 : sign;
    const f0 = c - a / p;
    const above = a > 0;
    return finish(
      {
        prompt:
          "Für eine Skizze soll die Lage der beiden Äste gegenüber der waagerechten Asymptote beurteilt werden. Bestimme außerdem den Schnittpunkt des Graphen mit der y-Achse.",
        given: [
          `Funktionsterm: f(x) = ${fmt(a)}/(x − ${fmt(p)}) + ${fmt(c)}`,
          `Polstelle x = ${fmt(p)}`,
          `waagerechte Asymptote y = ${fmt(c)}`,
        ],
        formulaHint: "Für x größer als p ist der Nenner positiv; der Zähler a bestimmt die Lage des rechten Astes.",
        fields: [
          choice(
            "Lage der Äste",
            above
              ? ["rechter Ast über, linker Ast unter der Asymptote", "rechter Ast unter, linker Ast über der Asymptote", "beide Äste über der Asymptote", "beide Äste unter der Asymptote"]
              : ["rechter Ast unter, linker Ast über der Asymptote", "rechter Ast über, linker Ast unter der Asymptote", "beide Äste über der Asymptote", "beide Äste unter der Asymptote"],
            0,
          ),
          number("y-Achsenabschnitt =", f0, "", 3),
        ],
        steps: [
          `Für x größer als ${fmt(p)} ist x − ${fmt(p)} positiv; der Bruch hat das Vorzeichen von a = ${fmt(a)}.`,
          `Für x kleiner als ${fmt(p)} ist der Nenner negativ, also kehrt sich das Vorzeichen um; die Äste liegen auf verschiedenen Seiten der Asymptote y = ${fmt(c)}.`,
          `Einsetzen von x = 0: f(0) = ${fmt(a)}/(0 − ${fmt(p)}) + (${fmt(c)}) = ${fmt(f0, 3)}; der Graph schneidet die y-Achse bei <strong>y = ${fmt(f0, 3)}</strong>.`,
        ],
        meta: { p, c, a, f0 },
      },
      level,
    );
  }
  if (level === 1) {
    const z = integer(rng, -3, 3);
    let p = integer(rng, 1, 4);
    if (z === p) p = (p % 4) + 1;
    const num = z === 0 ? "x" : shifted(z);
    const den = shifted(p);
    return finish(
      {
        prompt: "Bestimme die Nullstelle und die Definitionslücke der gebrochenrationalen Funktion und beschreibe damit die Lage der Skizze.",
        given: [`f(x) = ${num}/${den}`],
        formulaHint: "Die Nullstelle ist die Nullstelle des Zählers, die Definitionslücke die des Nenners.",
        fields: [number("Nullstelle x =", z, "", 0), number("Definitionslücke x =", p, "", 0)],
        steps: [
          `Der Zähler ${z === 0 ? "x" : shifted(z)} wird null für x = ${fmt(z)}.`,
          `Der Nenner ${den} wird null für x = ${fmt(p)}; dort liegt die Definitionslücke.`,
          `Nullstelle <strong>x = ${fmt(z)}</strong>, Definitionslücke <strong>x = ${fmt(p)}</strong>.`,
        ],
        meta: { z, p },
      },
      level,
    );
  }
  const k = integer(rng, 2, 4);
  const a = k * k;
  return finish(
    {
      prompt:
        "Ein gebrochenrationaler Graph hat die Gleichung f(x) = x + a/x. Bestimme die Koordinaten des Tiefpunkts für x > 0 mithilfe der Ableitung.",
      given: [`f(x) = x + ${fmt(a)}/x`, "Bereich: x > 0"],
      formulaHint: "f′(x) = 1 − a/x²; setze f′(x) = 0 und löse nach x auf.",
      fields: [number("x-Koordinate des Tiefpunkts =", k, "", 0), number("y-Koordinate des Tiefpunkts =", 2 * k, "", 0)],
      steps: [
        `Ableitung: f′(x) = 1 − ${fmt(a)}/x².`,
        `f′(x) = 0 ⇒ x² = ${fmt(a)} ⇒ x = ${fmt(k)} für x > 0 (Vorzeichenwechsel von − nach +).`,
        `f(${fmt(k)}) = ${fmt(k)} + ${fmt(a)}/${fmt(k)} = ${fmt(2 * k)}; der Tiefpunkt ist <strong>T(${fmt(k)} | ${fmt(2 * k)})</strong>.`,
      ],
      meta: { k, a },
    },
    level,
  );
};

const n14b = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const a1 = integer(rng, 1, 3);
      const b1 = integer(rng, -3, 3);
      const b2 = integer(rng, 1, 3);
      const c1 = integer(rng, -3, 3);
      const c2 = integer(rng, -3, 3);
      const dependent = rng.next() < 0.4;
      const c3 = dependent ? 0 : integer(rng, 1, 3);
      const det = a1 * b2 * c3;
      return finish(
        {
          prompt: "Berechne die Determinante der drei Vektoren und entscheide, ob sie linear unabhängig sind.",
          given: [
            `a→ = (${fmt(a1)}; 0; 0)`,
            `b→ = (${fmt(b1)}; ${fmt(b2)}; 0)`,
            `c→ = (${fmt(c1)}; ${fmt(c2)}; ${fmt(c3)})`,
          ],
          formulaHint: "Bei dieser Dreiecksgestalt ist det(a→, b→, c→) = a₁·b₂·c₃.",
          fields: [
            number("Determinante =", det, "", 0),
            choice("Eigenschaft", ["linear unabhängig", "linear abhängig"], det !== 0 ? 0 : 1),
          ],
          steps: [
            "Die Matrix der Vektoren als Zeilen ist eine Dreiecksmatrix; die Determinante ist das Produkt der Diagonalelemente.",
            `det = ${fmt(a1)}·${fmt(b2)}·${fmt(c3)} = ${fmt(det)}.`,
            det !== 0
              ? `Wegen det ≠ 0 sind die Vektoren <strong>linear unabhängig</strong>.`
              : `Wegen det = 0 sind die Vektoren <strong>linear abhängig</strong>.`,
          ],
          meta: { a1, b1, b2, c1, c2, c3, det },
        },
        level,
      );
    }
    const u1 = integer(rng, 1, 3);
    const v1 = integer(rng, -3, 3);
    const v2 = integer(rng, 1, 3);
    const r = integer(rng, 1, 3);
    const s = integer(rng, 1, 3);
    const w1 = r * u1 + s * v1;
    const w2 = s * v2;
    return finish(
      {
        prompt:
          "In einem Kräfteplan wird ein Vektor als Linearkombination zweier Basisvektoren dargestellt. Bestimme die Koeffizienten r und s.",
        given: [
          `u→ = (${fmt(u1)}; 0)`,
          `v→ = (${fmt(v1)}; ${fmt(v2)})`,
          `w→ = (${fmt(w1)}; ${fmt(w2)})`,
        ],
        formulaHint: "Löse w→ = r·u→ + s·v→ komponentenweise: aus der zweiten Komponente folgt s, dann r.",
        fields: [number("r =", r, "", 0), number("s =", s, "", 0)],
        steps: [
          `Zweite Komponente: ${fmt(w2)} = s·${fmt(v2)} ⇒ s = ${fmt(s)}.`,
          `Erste Komponente: ${fmt(w1)} = r·${fmt(u1)} + ${fmt(s)}·(${fmt(v1)}) ⇒ r·${fmt(u1)} = ${fmt(r * u1)}.`,
          `Also r = <strong>${fmt(r)}</strong> und s = <strong>${fmt(s)}</strong>.`,
        ],
        meta: { u1, v1, v2, r, s, w1, w2 },
      },
      level,
    );
  }
  if (level === 1) {
    const a = integer(rng, -3, 3);
    const b = integer(rng, -3, 3);
    const c = integer(rng, -3, 3);
    const d = integer(rng, -3, 3);
    const det = a * d - b * c;
    return finish(
      {
        prompt: "Berechne die Determinante der beiden Vektoren und entscheide, ob sie eine Basis des ℝ² bilden.",
        given: [`u→ = (${fmt(a)}; ${fmt(b)})`, `v→ = (${fmt(c)}; ${fmt(d)})`],
        formulaHint: "det(u→, v→) = u₁·v₂ − u₂·v₁; det ≠ 0 bedeutet Basis des ℝ².",
        fields: [
          number("Determinante =", det, "", 0),
          choice("Basis des ℝ²?", ["ja", "nein"], det !== 0 ? 0 : 1),
        ],
        steps: [
          "Determinantenformel: det(u→, v→) = u₁·v₂ − u₂·v₁.",
          `Einsetzen: ${fmt(a * d)} − (${fmt(b * c)}) = ${fmt(det)}.`,
          det !== 0
            ? `det ≠ 0, also sind u→ und v→ linear unabhängig und bilden <strong>eine Basis des ℝ²</strong>.`
            : `det = 0, also sind u→ und v→ linear abhängig und bilden <strong>keine Basis</strong>.`,
        ],
        meta: { a, b, c, d, det },
      },
      level,
    );
  }
  const a1 = integer(rng, 1, 3);
  const b2 = rng.pick([1, 2]);
  const k = integer(rng, 1, 3);
  const c2 = b2 * k;
  const t = -a1 * k;
  return finish(
    {
      prompt:
        "Drei Vektoren im Raum sollen linear abhängig sein. Bestimme den Wert des Parameters t, sodass die Determinante der drei Vektoren null wird.",
      given: [
        `a→ = (${fmt(a1)}; 0; 1)`,
        `b→ = (0; ${fmt(b2)}; 1)`,
        `c→(t) = (t; ${fmt(c2)}; 0)`,
      ],
      formulaHint: "Berechne det(a→, b→, c→) = −a₁·c₂ − b₂·t und setze null.",
      fields: [number("t =", t, "", 0)],
      steps: [
        `Spatprodukt: det = ${fmt(a1)}·(${fmt(b2)}·0 − 1·${fmt(c2)}) − 0 + 1·(0·${fmt(c2)} − ${fmt(b2)}·t).`,
        `= −${fmt(a1 * c2)} − ${fmt(b2)}·t = 0.`,
        `Also t = <strong>${fmt(t)}</strong>.`,
      ],
      meta: { a1, b2, k, c2, t },
    },
    level,
  );
};

const n14c = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const x1 = integer(rng, -5, 5);
      const y1 = integer(rng, -5, 5);
      const x2 = integer(rng, -5, 5);
      const y2 = integer(rng, -5, 5);
      const rx = x1 + x2;
      const ry = y1 + y2;
      return finish(
        {
          prompt: "Auf einen Körper wirken zwei Teilkräfte. Berechne die resultierende Kraft durch vektorielle Addition.",
          given: [`F₁→ = (${fmt(x1)}; ${fmt(y1)}) N`, `F₂→ = (${fmt(x2)}; ${fmt(y2)}) N`],
          formulaHint: "F→ = F₁→ + F₂→: addiere die Komponenten einzeln.",
          fields: [number("x-Komponente der Resultierenden =", rx, "N", 0), number("y-Komponente der Resultierenden =", ry, "N", 0)],
          steps: [
            `x-Komponente: ${addSigned(x1, x2)} = ${fmt(rx)}.`,
            `y-Komponente: ${addSigned(y1, y2)} = ${fmt(ry)}.`,
            `Die Resultierende ist <strong>F→ = (${fmt(rx)}; ${fmt(ry)}) N</strong>.`,
          ],
          meta: { x1, y1, x2, y2, rx, ry },
        },
        level,
      );
    }
    const ax = integer(rng, 1, 7);
    const ay = integer(rng, 1, 7);
    const bx = integer(rng, 1, 7);
    const by = integer(rng, 1, 7);
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    return finish(
      {
        prompt:
          "Zwischen den Punkten A und B wird ein Seil gespannt. Bestimme den Mittelpunkt der Strecke AB mit der Vektorformel.",
        given: [`A(${fmt(ax)} | ${fmt(ay)})`, `B(${fmt(bx)} | ${fmt(by)})`],
        formulaHint: "M→ = (A→ + B→)/2: addiere die Ortsvektoren und halbiere jede Komponente.",
        fields: [number("x-Koordinate von M =", mx, "", 2), number("y-Koordinate von M =", my, "", 2)],
        steps: [
          `x_M = (${fmt(ax)} + ${fmt(bx)})/2 = ${fmt(ax + bx)}/2 = ${fmt(mx, 2)}.`,
          `y_M = (${fmt(ay)} + ${fmt(by)})/2 = ${fmt(ay + by)}/2 = ${fmt(my, 2)}.`,
          `Der Mittelpunkt ist <strong>M(${fmt(mx, 2)} | ${fmt(my, 2)})</strong>.`,
        ],
        meta: { ax, ay, bx, by, mx, my },
      },
      level,
    );
  }
  if (level === 1) {
    const ax = integer(rng, 1, 9);
    const ay = integer(rng, 1, 9);
    const bx = integer(rng, 1, 9);
    const by = integer(rng, 1, 9);
    const cx = integer(rng, 1, 9);
    const cy = integer(rng, 1, 9);
    const mx = (ax + bx + cx) / 3;
    const my = (ay + by + cy) / 3;
    return finish(
      {
        prompt: "Bestimme den Schwerpunkt des Dreiecks ABC als Mittel der drei Eckvektoren.",
        given: [`A(${fmt(ax)} | ${fmt(ay)})`, `B(${fmt(bx)} | ${fmt(by)})`, `C(${fmt(cx)} | ${fmt(cy)})`],
        formulaHint: "M→ = (A→ + B→ + C→)/3.",
        fields: [number("x-Koordinate des Schwerpunkts =", mx, "", 3), number("y-Koordinate des Schwerpunkts =", my, "", 3)],
        steps: [
          `x_M = (${fmt(ax)} + ${fmt(bx)} + ${fmt(cx)})/3 = ${fmt(ax + bx + cx)}/3 = ${fmt(mx, 3)}.`,
          `y_M = (${fmt(ay)} + ${fmt(by)} + ${fmt(cy)})/3 = ${fmt(ay + by + cy)}/3 = ${fmt(my, 3)}.`,
          `Der Schwerpunkt ist <strong>M(${fmt(mx, 3)} | ${fmt(my, 3)})</strong>.`,
        ],
        meta: { ax, ay, bx, by, cx, cy, mx, my },
      },
      level,
    );
  }
  const vx = integer(rng, -5, 5);
  const vy = integer(rng, -5, 5);
  const ux = integer(rng, -5, 5);
  const uy = integer(rng, -5, 5);
  const dx = vx - ux;
  const dy = vy - uy;
  const k = rng.pick([2, 3, -2]);
  return finish(
    {
      prompt:
        "Zwei Geschwindigkeitsvektoren werden voneinander subtrahiert; anschließend wird der Differenzvektor mit dem Faktor k skaliert. Bestimme die Komponenten beider Vektoren.",
      given: [
        `v→ = (${fmt(vx)}; ${fmt(vy)})`,
        `u→ = (${fmt(ux)}; ${fmt(uy)})`,
        `Skalierungsfaktor k = ${fmt(k)}`,
      ],
      formulaHint: "v→ − u→ wird komponentenweise gebildet; danach jede Komponente mit k multiplizieren.",
      fields: [
        number("x-Komponente von v→ − u→ =", dx, "", 0),
        number("y-Komponente von v→ − u→ =", dy, "", 0),
        number("x-Komponente von k·(v→ − u→) =", k * dx, "", 0),
        number("y-Komponente von k·(v→ − u→) =", k * dy, "", 0),
      ],
      steps: [
        `x-Komponente: ${subSigned(vx, ux)} = ${fmt(dx)}.`,
        `y-Komponente: ${subSigned(vy, uy)} = ${fmt(dy)}.`,
        `Skalieren mit k = ${fmt(k)}: k·(v→ − u→) = <strong>(${fmt(k * dx)}; ${fmt(k * dy)})</strong>.`,
      ],
      meta: { vx, vy, ux, uy, dx, dy, k },
    },
    level,
  );
};

const n20b = (rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask => {
  if (variant === 0) {
    if (level === 1) {
      const d1 = integer(rng, 1, 2);
      const d2 = integer(rng, 1, 2);
      const d3 = integer(rng, 1, 2);
      const t = integer(rng, 1, 3);
      const x0 = -t * d1;
      const y0 = integer(rng, -3, 3);
      const z0 = integer(rng, -3, 3);
      const yS = y0 + t * d2;
      const zS = z0 + t * d3;
      return finish(
        {
          prompt: "Bestimme den Spurpunkt der Geraden g in der x = 0-Ebene (yz-Ebene).",
          given: [`g: x→ = (${fmt(x0)}; ${fmt(y0)}; ${fmt(z0)}) + t·(${fmt(d1)}; ${fmt(d2)}; ${fmt(d3)})`],
          formulaHint: "Setze x = 0, löse nach t auf und setze t in die y- und z-Koordinate ein.",
          fields: [number("y =", yS, "", 0), number("z =", zS, "", 0)],
          steps: [
            `x = ${fmt(x0)} + t·${fmt(d1)} = 0 ⇒ t = ${fmt(t)}.`,
            `y = ${fmt(y0)} + ${fmt(t)}·${fmt(d2)} = ${fmt(yS)}; z = ${fmt(z0)} + ${fmt(t)}·${fmt(d3)} = ${fmt(zS)}.`,
            `Der Spurpunkt in der yz-Ebene ist <strong>S(0 | ${fmt(yS)} | ${fmt(zS)})</strong>.`,
          ],
          meta: { d1, d2, d3, t, x0, y0, z0, yS, zS },
        },
        level,
      );
    }
    const a = integer(rng, 1, 3);
    const b = integer(rng, 1, 3);
    const c = integer(rng, 1, 3);
    const d = 6 * integer(rng, 1, 3);
    const xA = d / a;
    const yA = d / b;
    const zA = d / c;
    return finish(
      {
        prompt:
          "Eine Ebene schneidet die drei Koordinatenachsen. Bestimme die Achsenschnittpunkte und damit die Nenner der Achsenabschnittsform x/a + y/b + z/c = 1.",
        given: [`Ebene: ${fmt(a)}x + ${fmt(b)}y + ${fmt(c)}z = ${fmt(d)}`],
        formulaHint: "Setze jeweils zwei Koordinaten 0 oder schreibe die Koordinatenform als x/(d/a) + y/(d/b) + z/(d/c) = 1.",
        fields: [
          number("x-Abschnitt =", xA, "", 0),
          number("y-Abschnitt =", yA, "", 0),
          number("z-Abschnitt =", zA, "", 0),
        ],
        steps: [
          `Auf der x-Achse sind y = z = 0: ${fmt(a)}x = ${fmt(d)} ⇒ x = ${fmt(xA)}.`,
          `Auf der y-Achse sind x = z = 0: ${fmt(b)}y = ${fmt(d)} ⇒ y = ${fmt(yA)}; auf der z-Achse: ${fmt(c)}z = ${fmt(d)} ⇒ z = ${fmt(zA)}.`,
          `Die Achsenabschnittsform lautet x/${fmt(xA)} + y/${fmt(yA)} + z/${fmt(zA)} = 1; die Schnittpunkte sind <strong>(${fmt(xA)} | 0 | 0), (0 | ${fmt(yA)} | 0), (0 | 0 | ${fmt(zA)})</strong>.`,
        ],
        meta: { a, b, c, d, xA, yA, zA },
      },
      level,
    );
  }
  if (level === 1) {
    const a = integer(rng, 1, 3);
    const b = integer(rng, 1, 3);
    const c = integer(rng, 1, 3);
    const d = 6 * integer(rng, 1, 3);
    const m = -a / b;
    const y0 = d / b;
    return finish(
      {
        prompt: "Bestimme Steigung und y-Achsenabschnitt der Spurgeraden der Ebene E in der x-y-Ebene.",
        given: [`E: ${fmt(a)}x + ${fmt(b)}y + ${fmt(c)}z = ${fmt(d)}`],
        formulaHint: "Setze z = 0 und löse a·x + b·y = d nach y auf.",
        fields: [number("Steigung m =", m, "", 3), number("y-Achsenabschnitt =", y0, "", 0)],
        steps: [
          `In der x-y-Ebene ist z = 0, also ${fmt(a)}x + ${fmt(b)}y = ${fmt(d)}.`,
          `Nach y aufgelöst: y = −${fmt(a)}/${fmt(b)}·x + ${fmt(y0)}.`,
          `Die Spurgerade hat die Steigung <strong>m = ${fmt(m, 3)}</strong> und den y-Achsenabschnitt <strong>${fmt(y0)}</strong>.`,
        ],
        meta: { a, b, c, d, m, y0 },
      },
      level,
    );
  }
  const d1 = integer(rng, 1, 2);
  const d2 = integer(rng, 1, 2);
  const d3 = integer(rng, 1, 2);
  const t = integer(rng, 1, 3);
  const y0 = -t * d2;
  const x0 = integer(rng, -3, 3);
  const z0 = integer(rng, -3, 3);
  const xS = x0 + t * d1;
  const zS = z0 + t * d3;
  return finish(
    {
      prompt:
        "Ein Flugkörper bewegt sich entlang einer Geraden. Bestimme den Durchstoßpunkt der Geraden durch die x-z-Ebene (y = 0).",
      given: [
        `Gerade im Raum: x→ = (${fmt(x0)}; ${fmt(y0)}; ${fmt(z0)}) + t·(${fmt(d1)}; ${fmt(d2)}; ${fmt(d3)})`,
        "Spurpunkt-Suche in der nicht vorgegebenen x-z-Ebene",
      ],
      formulaHint: "Setze y = 0, löse nach t auf und setze t in die x- und z-Koordinate ein.",
      fields: [number("x =", xS, "", 0), number("z =", zS, "", 0)],
      steps: [
        `y = ${fmt(y0)} + t·${fmt(d2)} = 0 ⇒ t = ${fmt(t)}.`,
        `x = ${fmt(x0)} + ${fmt(t)}·${fmt(d1)} = ${fmt(xS)}; z = ${fmt(z0)} + ${fmt(t)}·${fmt(d3)} = ${fmt(zS)}.`,
        `Der Durchstoßpunkt ist <strong>S(${fmt(xS)} | 0 | ${fmt(zS)})</strong>.`,
      ],
      meta: { d1, d2, d3, t, x0, y0, z0, xS, zS },
    },
    level,
  );
};

export function lessonTask(
  lessonId: string,
  rng: Rng,
  level: DifficultyLevel,
  variant: number,
): ExerciseTask {
  switch (lessonId) {
    case "t1-umkehrbarkeit": return t1(rng, level, variant);
    case "t2-umkehrfunktion-graph-term": return t2(rng, level, variant);
    case "t3-umkehrregel-wurzel-ln-arctan": return t3(rng, level, variant);
    case "t4-ober-untersumme": return t4(rng, level, variant);
    case "t5-integralfunktion-hauptsatz": return t5(rng, level, variant);
    case "t6-partielle-integration": return t6(rng, level, variant);
    case "t7-substitution-partialbruch": return t7(rng, level, variant);
    case "t8-uneigentliche-integrale": return t8(rng, level, variant);
    case "t9-rotationskoerper": return t9(rng, level, variant);
    case "t10-verknuepfte-funktionen-grenzwerte": return t10(rng, level, variant);
    case "t10b-gebrochenrational-kurvendiskussion": return t10b(rng, level, variant);
    case "t11-dgl-begriff-loesungen": return t11(rng, level, variant);
    case "t12-separation-anfangswert": return t12(rng, level, variant);
    case "t13-zufallsexperiment-ereignisse": return t13(rng, level, variant);
    case "t13b-urnenmodell-simulation": return t13b(rng, level, variant);
    case "t14-haeufigkeiten-grosse-zahlen": return t14(rng, level, variant);
    case "t15-laplace-baumdiagramm": return t15(rng, level, variant);
    case "t16-vierfeldertafel": return t16(rng, level, variant);
    case "t17-bedingte-wahrscheinlichkeit": return t17(rng, level, variant);
    case "t18-unabhaengigkeit-fehlinterpretation": return t18(rng, level, variant);
    case "t19-kombinatorik": return t19(rng, level, variant);
    case "t20-bernoulli-ketten": return t20(rng, level, variant);
    case "t21-zufallsgroesse-masszahlen": return t21(rng, level, variant);
    case "t22-binomial-kumuliert": return t22(rng, level, variant);
    case "t23-hypothesentest-fehler": return t23(rng, level, variant);
    case "t24-signifikanzniveau-interpretation": return t24(rng, level, variant);
    case "n1-gebrochenrational-grundlagen": return n1(rng, level, variant);
    case "n2-definitionsluecken-asymptoten": return n2(rng, level, variant);
    case "n3-ableitung-terme-graph": return n3(rng, level, variant);
    case "n4-stammfunktion-flaeche-anwendung": return n4(rng, level, variant);
    case "n4b-uneigentliche-integrale": return n4b(rng, level, variant);
    case "n4c-graphen-skizzieren": return n4c(rng, level, variant);
    case "n5-ln-umkehr-rechengesetze": return n5(rng, level, variant);
    case "n6-ln-eigenschaften-parameter": return n6(rng, level, variant);
    case "n7-ln-ableitung-sachkontext": return n7(rng, level, variant);
    case "n8-verknuepfte-kurvendiskussion": return n8(rng, level, variant);
    case "n9-verknuepfte-stammfunktion-flaeche": return n9(rng, level, variant);
    case "n10-verknuepfte-grenzwerte-modell": return n10(rng, level, variant);
    case "n11-punkte-schraegbild-symmetrie": return n11(rng, level, variant);
    case "n12-vektoren-betrag-ortsvektoren": return n12(rng, level, variant);
    case "n13-linearkombination-lage": return n13(rng, level, variant);
    case "n14-lgs-loesen-sachkontext": return n14(rng, level, variant);
    case "n14b-lineare-unabhaengigkeit-basis": return n14b(rng, level, variant);
    case "n14c-vektoroperationen-kraft-schwerpunkt": return n14c(rng, level, variant);
    case "n15-skalarprodukt-winkel-parameter": return n15(rng, level, variant);
    case "n16-kreuzprodukt-parameter": return n16(rng, level, variant);
    case "n17-spatprodukt-parameter": return n17(rng, level, variant);
    case "n18-geraden-ebenen-gleichungen": return n18(rng, level, variant);
    case "n19-lagebesonderheiten-schnitt": return n19(rng, level, variant);
    case "n20-lot-abstand-spiegelung-modell": return n20(rng, level, variant);
    case "n20b-spurpunkte-spurgeraden": return n20b(rng, level, variant);
    default:
      throw new Error(`No tasks for lesson ${lessonId}`);
  }
}
