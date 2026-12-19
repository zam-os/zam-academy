import type { Rng } from "./rng";
import type {
  ChoiceField,
  DifficultyLevel,
  ExerciseTask,
  NumberField,
} from "../model/types";
import { fmt } from "./format";

const number = (
  label: string,
  answer: number,
  unit = "",
  digits = 2,
): NumberField => ({
  kind: "number",
  label,
  answer,
  unit,
  digits,
});

const choice = (
  label: string,
  options: string[],
  correctIndex: number,
): ChoiceField => ({
  kind: "choice",
  label,
  options,
  correctIndex,
});

function integer(rng: Rng, min: number, max: number): number {
  return Math.floor(rng.next() * (max - min + 1)) + min;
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
      .replace(/>(?![^<]*>)/g, (match, offset, source) =>
        source.slice(0, offset).match(/<(?:strong|em|span|sub|sup|br|p|li|ul|ol|div|small|code|table|thead|tbody|tr|th|td|dl|dt|dd)\b[^>]*$/)
          ? match
          : match,
      )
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

function extremumTask(rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask {
  const r = integer(rng, 1, 4);
  const shift = variant + level;
  const x0 = shift % 2 === 0 ? r : -r;
  const y = x0 ** 3 - 3 * r * r * x0;
  const kind = x0 < 0 ? "Hochpunkt" : "Tiefpunkt";
  return finish(
    {
      prompt:
        level === 1
          ? "Bestimme Art und y-Koordinate des Extrempunkts an der gegebenen Stelle."
          : "Ein Bauteilkennwert wird auf einem Ausschnitt durch die gegebene Funktion modelliert. Entscheide, ob am berechneten Punkt ein lokales Maximum oder Minimum vorliegt.",
      given: [`f(x) = x³ − ${fmt(3 * r * r)}x`, `x₀ = ${fmt(x0)}`],
      formulaHint:
        "Prüfe f′(x₀) = 0 und entscheide mit f″ oder dem Vorzeichenwechsel.",
      fields: [
        number("y₀ =", y, "", 0),
        choice("Art", [kind, kind === "Hochpunkt" ? "Tiefpunkt" : "Hochpunkt"], 0),
      ],
      steps: [
        `f′(x) = 3x² − ${fmt(3 * r * r)}; also f′(${fmt(x0)}) = 0.`,
        `f″(${fmt(x0)}) = ${fmt(6 * x0)} und bestimmt einen ${kind}.`,
        `Damit ist E(${fmt(x0)} | <strong>${fmt(y)}</strong>) der ${kind}.`,
      ],
    },
    level,
  );
}

function absoluteTask(rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask {
  const r = integer(rng, 0, 4);
  const left = r - integer(rng, 2, 4);
  const right = r + integer(rng, 2, 5);
  const c = integer(rng, -5, 5);
  const fleft = (left - r) ** 2 + c;
  const fright = (right - r) ** 2 + c;
  const max = Math.max(fleft, fright);
  const xMax = fleft >= fright ? left : right;
  return finish(
    {
      prompt:
        level === 1
          ? "Vergleiche den inneren Extrempunkt mit beiden Randwerten."
          : "Für ein zulässiges Messintervall ist der absolute Bestwert gefragt. Begründe, warum ein Randpunkt oder der innere Punkt gewinnt.",
      given: [
        `f(x) = (x − ${fmt(r)})² ${c < 0 ? "−" : "+"} ${fmt(Math.abs(c))}`,
        `𝔻 = [${fmt(left)}; ${fmt(right)}]`,
      ],
      formulaHint:
        "Vergleiche f an den Rändern und an jeder Stelle mit f′(x) = 0.",
      fields:
        variant === 0
          ? [
              number("absoluter Tiefstwert =", c, "", 0),
              number("absoluter Höchstwert =", max, "", 0),
            ]
          : [
              number("x des Maximums =", xMax, "", 0),
              number("f(x) am Maximum =", max, "", 0),
            ],
      steps: [
        `Im Intervall liegt der Scheitel bei x = ${r} mit f(${r}) = ${c}.`,
        `An den Rändern gilt f(${left}) = ${fleft} und f(${right}) = ${fright}.`,
        `Der absolute Tiefstwert ist <strong>${c}</strong>, der Höchstwert <strong>${max}</strong> bei x = ${xMax}.`,
      ],
    },
    level,
  );
}

function rangeTask(rng: Rng, level: DifficultyLevel): ExerciseTask {
  const radius = integer(rng, 1, 5);
  const top = integer(rng, 1, 8);
  const max = top;
  const min = top - radius ** 2;
  return finish(
    {
      prompt:
        level === 1
          ? "Bestimme die Wertemenge der stetigen Funktion auf dem abgeschlossenen Intervall."
          : "In einer Messreihe dürfen nur Werte aus dem angegebenen Intervall vorkommen. Gib den mathematisch möglichen Wertebereich an.",
      given: [`f(x) = −x² + ${top}`, `𝔻 = [−${radius}; ${radius}]`],
      formulaHint: "Die Wertemenge reicht bei Stetigkeit vom kleinsten bis zum größten Kandidatenwert.",
      fields: [
        number("untere Grenze =", min, "", 0),
        number("obere Grenze =", max, "", 0),
      ],
      steps: [
        `Am Rand gilt f(±${radius}) = ${min}.`,
        `Der Scheitel hat f(0) = ${max}.`,
        `Damit ist 𝕎 = [<strong>${min}; ${max}</strong>].`,
      ],
    },
    level,
  );
}

function modelExtremumTask(rng: Rng, level: DifficultyLevel): ExerciseTask {
  const halfPerimeter = integer(rng, 5, 18);
  const optimum = halfPerimeter / 2;
  const area = optimum * optimum;
  return finish(
    {
      prompt:
        level === 1
          ? "Maximiere den Flächeninhalt des Rechtecks unter der gegebenen Umfangsbedingung."
          : "Aus einem Drahtstück soll ohne Verschnitt ein möglichst großer rechteckiger Rahmen entstehen. Bestimme Seitenlänge und Maximalfläche und prüfe die Grenzen.",
      given: [
        `2x + 2y = ${2 * halfPerimeter} m`,
        `x, y ≥ 0`,
      ],
      formulaHint:
        "Aus y = c − x entsteht A(x) = x(c − x); setze A′(x) = 0.",
      fields: [
        number("x =", optimum, "m", 2),
        number("A_max =", area, "m²", 2),
      ],
      steps: [
        `y = ${halfPerimeter} − x und A(x) = ${halfPerimeter}x − x².`,
        `A′(x) = ${halfPerimeter} − 2x, also x = ${fmt(optimum, 2)} m.`,
        `Das Maximum ist A(${fmt(optimum, 2)}) = <strong>${fmt(area, 2)} m²</strong>; an den Rändern ist A = 0.`,
      ],
    },
    level,
  );
}

function curvatureTask(rng: Rng, level: DifficultyLevel): ExerciseTask {
  const r = integer(rng, 1, 4);
  const slopeAtZero = -3 * r * r;
  return finish(
    {
      prompt:
        level === 1
          ? "Bestimme die Stelle der minimalen Änderungsrate."
          : "Eine zeitabhängige Größe wird durch die Funktion modelliert. Bestimme den Zeitpunkt, an dem ihr Zuwachs am stärksten negativ ist.",
      given: [`f(t) = t³ − ${fmt(3 * r * r)}t`],
      formulaHint: "Untersuche f′ und bestimme das Minimum von f′ mit f″.",
      fields: [
        number("t =", 0, "", 0),
        number("minimale Rate =", slopeAtZero, "", 0),
      ],
      steps: [
        `f′(t) = 3t² − ${fmt(3 * r * r)} und f″(t) = 6t.`,
        "Das Vorzeichen von f″ wechselt bei t = 0 von − nach +; f′ hat dort ein Minimum.",
        `Die minimale Änderungsrate ist f′(0) = <strong>${fmt(slopeAtZero)}</strong>.`,
      ],
    },
    level,
  );
}

function parameterTask(rng: Rng, level: DifficultyLevel): ExerciseTask {
  const lo = integer(rng, 0, 3);
  const hi = lo + integer(rng, 2, 6);
  const parameter = integer(rng, lo - 2, hi + 2);
  const point = Math.max(lo, Math.min(hi, parameter));
  const side =
    parameter < lo
      ? "linke Rand"
      : parameter > hi
        ? "rechte Rand"
        : "innere Tiefpunkt";
  return finish(
    {
      prompt:
        level === 1
          ? "Entscheide mit dem Parameter, wo das absolute Minimum der gegebenen Funktion auf dem Intervall liegt."
          : "Eine einstellbare Maschine besitzt den Parameter t. Bestimme die Stelle des geringsten Werts im zulässigen Bereich.",
      given: [
        `g_t(x) = x² − 2tx`,
        `𝔻 = [${lo}; ${hi}]`,
        `t = ${parameter}`,
      ],
      formulaHint:
        "Der Scheitel liegt bei x = t; ein Kandidat außerhalb des Intervalls wird durch den passenden Rand ersetzt.",
      fields: [
        number("x_min =", point, "", 0),
        choice("Lage", [side, "stets im rechten Rand", "unbestimmt"], 0),
      ],
      steps: [
        `g_t′(x) = 2x − 2t; der Scheitel liegt bei x = t = ${parameter}.`,
        parameter < lo || parameter > hi
          ? `Der Scheitel liegt außerhalb; deshalb gewinnt der ${parameter < lo ? `linke Rand ${lo}` : `rechte Rand ${hi}`}.`
          : `Der Scheitel liegt in 𝔻 und ist ein inneres Minimum.`,
        `Also gilt x_min = <strong>${point}</strong> (${side}).`,
      ],
    },
    level,
  );
}

function coefficientTask(rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask {
  const a = integer(rng, 1, 4);
  const b = integer(rng, -5, 5);
  const c = integer(rng, -6, 6);
  const x0 = integer(rng, 1, 3);
  const y0 = a * x0 ** 2 + b * x0 + c;
  const slope = 2 * a * x0 + b;
  return finish(
    {
      prompt:
        level === 1
          ? "Bestimme die Koeffizienten der quadratischen Funktion aus den drei Bedingungen."
          : "Aus Messpunkt und Steigung soll der vollständige Modellterm rekonstruiert werden. Kontrolliere alle Vorgaben am gefundenen Term.",
      given: [
        "f(x) = ax² + bx + c",
        `f(0) = ${c}`,
        `f(${x0}) = ${y0}`,
        `f′(${x0}) = ${slope}`,
      ],
      formulaHint:
        "Übersetze f(0), f(x₀) und f′(x₀) in drei lineare Gleichungen.",
      fields:
        variant === 0
          ? [number("a =", a, "", 0), number("b =", b, "", 0)]
          : [number("f(1) =", a + b + c, "", 0)],
      steps: [
        `c = ${c}; außerdem ${a * x0 ** 2} + ${b * x0} + ${c} = ${y0}.`,
        `Aus 2ax₀ + b = ${slope} folgt mit x₀ = ${x0}:  ${2 * a * x0} + ${b} = ${slope}.`,
        `Die Koeffizienten sind <strong>a = ${a}, b = ${b}, c = ${c}</strong>.`,
      ],
    },
    level,
  );
}

function graphRelationTask(rng: Rng, level: DifficultyLevel, variant: number): ExerciseTask {
  const a = integer(rng, 1, 3);
  const b = integer(rng, 1, 4);
  const x = variant === 0 ? 1 : -1;
  const fp = 3 * a * x * x - b;
  const fpp = 6 * a * x;
  return finish(
    {
      prompt:
        level === 1
          ? "Bestimme Vorzeichen von Steigung und Krümmung und ordne den Punkt des Graphen ein."
          : "Ein Messgerät liefert nur einen Ausschnitt der Ableitungsfunktionen. Leite daraus den lokalen Verlauf von f ab.",
      given: [
        `f(x) = ${a}x³ − ${b}x`,
        `x₀ = ${x}`,
      ],
      formulaHint: "Vorzeichen von f′ bestimmen Monotonie, Vorzeichen von f″ die Krümmung.",
      fields: [
        choice("Verlauf von f", [fp > 0 ? "steigend" : "fallend", fp > 0 ? "fallend" : "steigend"], 0),
        choice("Krümmung", [fpp > 0 ? "linksgekrümmt" : "rechtsgekrümmt", fpp > 0 ? "rechtsgekrümmt" : "linksgekrümmt"], 0),
      ],
      steps: [
        `f′(${x}) = ${fmt(fp)}, daher ist f dort ${fp > 0 ? "steigend" : "fallend"}.`,
        `f″(${x}) = ${fmt(fpp)}, daher ist f dort ${fpp > 0 ? "linksgekrümmt" : "rechtsgekrümmt"}.`,
        "Das Vorzeichen beider Ableitungswerte bestimmt die lokale Graphskizze.",
      ],
    },
    level,
  );
}

function integralRuleTask(rng: Rng, level: DifficultyLevel, lesson: string): ExerciseTask {
  const a = integer(rng, 1, 5);
  const b = integer(rng, -4, 4);
  const c = integer(rng, -5, 5);
  const x = integer(rng, 1, 4);
  if (lesson === "i1-stammfunktion-nachweis") {
    return finish(
      {
        prompt:
          level === 1
            ? "Prüfe durch Ableiten den vorgegebenen Stammfunktionsvorschlag."
            : "Ein digitales Werkzeug gibt einen Stammfunktionsterm aus. Entscheide durch exakte Ableitung, ob er zum Integranden passt.",
        given: [
          `f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${c}`,
          `F(x) = ${fmt(a / 3, 2)}x³ ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b) / 2, 2)}x² + ${c}x + 7`,
        ],
        formulaHint: "Leite F gliedweise ab und vergleiche jeden Koeffizienten.",
        fields: [
          choice("Aussage", ["F ist Stammfunktion von f.", "F ist keine Stammfunktion von f."], 0),
          number("F′(1) =", a + b + c, "", 0),
        ],
        steps: [
          `F′(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${c}.`,
          "Da F′ = f und die Konstante 7 beim Ableiten verschwindet, ist F eine Stammfunktion.",
        ],
      },
      level,
    );
  }
  if (lesson === "i2-stammfunktionen-regeln") {
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme alle Stammfunktionen des gegebenen Polynoms."
            : "Für eine Änderungsrate ist die ganze Schar der möglichen Ausgangsgrößen gesucht.",
        given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${c}`],
        formulaHint: "Erhöhe jeden Exponenten um 1 und teile durch den neuen Exponenten; ergänze C.",
        fields: [number(`Koeffizient von x³ =`, a / 3, "", 2)],
        steps: [
          `Ein Term ist F(x) = ${fmt(a / 3, 2)}x³ ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b) / 2, 2)}x² + ${c}x.`,
          "Alle Stammfunktionen unterscheiden sich nur durch die Integrationskonstante C.",
        ],
      },
      level,
    );
  }
  if (lesson === "i3-unbestimmtes-integral") {
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme die Integrationskonstante so, dass die vorgeschriebene Bedingung gilt."
            : "Eine Bestandsgröße hat die gegebene Änderungsrate und einen bekannten Anfangswert. Rekonstruiere den Bestand.",
        given: [`f′(x) = ${2 * a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`, `f(${x}) = ${c}`],
        formulaHint: "Integriere f′ und setze danach die Anfangsbedingung ein.",
        fields: [number("C =", c - a * x ** 2 - b * x, "", 0)],
        steps: [
          `f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + C.`,
          `${c} = ${a * x ** 2} ${b * x < 0 ? "−" : "+"} ${Math.abs(b * x)} + C`,
          `also <strong>C = ${fmt(c - a * x ** 2 - b * x)}</strong>.`,
        ],
      },
      level,
    );
  }
  const antiderivative = (z: number) => (a / 3) * z ** 3 + (b / 2) * z ** 2 + c * z;
  const lo = -integer(rng, 1, 2);
  const hi = integer(rng, 2, 4);
  if (lesson === "i4-bestimmtes-integral") {
    const result = antiderivative(hi) - antiderivative(lo);
    return finish(
      {
        prompt:
          level === 1
            ? "Berechne den Wert des bestimmten Integrals."
            : "Eine Rate ist für ein abgeschlossenes Zeitintervall bekannt. Bestimme die gesamte Nettoänderung.",
        given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${c}`, `[${lo}; ${hi}]`],
        formulaHint: "Bestimme F und berechne F(b) − F(a).",
        fields: [number("Integral =", result, "", 2)],
        steps: [
          `F(x) = ${fmt(a / 3, 2)}x³ ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b) / 2, 2)}x² + ${c}x.`,
          `F(${hi}) − F(${lo}) = <strong>${fmt(result, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "i5-flaechenbilanz") {
    const r = integer(rng, 1, 4);
    const area = (4 / 3) * r ** 3;
    return finish(
      {
        prompt:
          level === 1
            ? "Berechne den geometrischen Flächeninhalt, nicht nur die Flächenbilanz."
            : "Ein Profil liegt zwischen Graph und x-Achse. Bestimme die Materialfläche; Beiträge unterhalb der Achse zählen positiv.",
        given: [`f(x) = x² − ${r ** 2}`, `[−${r}; ${r}]`],
        formulaHint: "Der Graph liegt vollständig unterhalb; verwende den Betrag des Integrals.",
        fields: [number("Flächeninhalt =", area, "", 2)],
        steps: [
          `∫_${-r}^${r}(x² − ${r ** 2}) dx = −${fmt(area, 2)}.`,
          `Die Flächenbilanz ist negativ, der Flächeninhalt daher <strong>${fmt(area, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "i6-mittelwert") {
    const width = hi - lo;
    const mean = (antiderivative(hi) - antiderivative(lo)) / width;
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme den Mittelwert der gegebenen Funktion auf dem Intervall."
            : "Eine quadratische Leistungsfunktion ist über ein Zeitintervall gegeben. Berechne die mittlere Leistung.",
        given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${c}`, `[${lo}; ${hi}]`],
        formulaHint: "Teile ∫ₐᵇ f(x) dx durch die Intervalllänge b − a.",
        fields: [number("Mittelwert =", mean, "", 2)],
        steps: [
          `Die Intervalllänge ist ${width}.`,
          `m = ${fmt(antiderivative(hi) - antiderivative(lo), 2)} : ${width}`,
          `also m = <strong>${fmt(mean, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  const rate = integer(rng, 2, 7);
  const zero = integer(rng, 2, 5);
  const amount = 0.5 * rate * zero ** 2;
  return finish(
    {
      prompt:
        level === 1
          ? "Interpretiere die Rate und skizziere den Verlauf einer zugehörigen Stammfunktion."
          : "Die Zuflussrate einer Anlage fällt linear bis null. Berechne die bis dahin insgesamt zugeflossene Menge und beschreibe den Bestand.",
      given: [`v(t) = ${rate * zero} − ${rate}t`, `0 ≤ t ≤ ${zero}`],
      formulaHint: "Das Integral der Rate ist die Gesamtänderung; das Vorzeichen der Rate steuert das Monotonieverhalten von V.",
      fields: [
        number("Gesamtänderung =", amount, "", 2),
        choice("Verlauf von V", ["steigend, aber mit fallender Steigung", "fallend und konstant", "steigend mit wachsender Steigung"], 0),
      ],
      steps: [
        `v(t) ist positiv und fällt bis v(${zero}) = 0.`,
        `∫₀^${zero}(${rate * zero} − ${rate}t) dt = ${fmt(amount, 2)}.`,
        "Der Bestand wächst bis zum Ende des Intervalls mit abnehmender Steigung.",
      ],
    },
    level,
  );
}

function exponentialLessonTask(rng: Rng, level: DifficultyLevel, lesson: string, variant: number): ExerciseTask {
  const a = integer(rng, 2, 8);
  const b = [1.2, 1.5, 0.5, 0.8][integer(rng, 0, 3)];
  const t = integer(rng, 2, 7);
  if (lesson === "e1-exponentialfunktion") {
    const value = a * b ** t;
    return finish(
      {
        prompt:
          level === 1
            ? "Berechne Wert und prozentuale Änderung je Zeitschritt."
            : "Eine Population wird mit festem Wachstums- oder Zerfallsfaktor modelliert. Berechne den Wert und entscheide, ob sie zu- oder abnimmt.",
        given: [`N(t) = ${a} · ${fmt(b, 1)}^t`, `t = ${t}`],
        formulaHint: "Setze t ein; b > 1 bedeutet Zunahme, 0 < b < 1 Abnahme.",
        fields: [
          number("N(t) =", value, "", 2),
          number("Änderung je Schritt =", (b - 1) * 100, "%", 1),
        ],
        steps: [
          `N(${t}) = ${a} · ${fmt(b, 1)}^${t} = ${fmt(value, 2)}.`,
          `Wegen ${(b - 1) * 100 > 0 ? "b > 1" : "b < 1"} ändert sich die Größe um ${(b - 1) * 100 > 0 ? "+" : ""}${fmt((b - 1) * 100, 1)} Prozent.`,
        ],
      },
      level,
    );
  }
  if (lesson === "e2-eigenschaften-graph") {
    const y0 = integer(rng, -4, 4);
    const sign = variant === 0 ? 1 : -1;
    const rangeText = sign > 0 ? `(${y0}; ∞)` : `(−∞; ${y0})`;
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme Asymptote, Monotonie und Wertemenge."
            : "Ein Grenzwert schränkt einen technischen Prozess ein. Leite Richtung und Wertebereich des Modells aus der Termform ab.",
        given: [`f(x) = ${sign * a} · ${fmt(b, 1)}^x ${y0 < 0 ? "−" : "+"} ${Math.abs(y0)}`],
        formulaHint: "Der konstante Summand ist die Asymptote; das Vorzeichen des Vorfaktors legt die Seite fest.",
        fields: [
          number("Asymptote y =", y0, "", 0),
          choice("Wertemenge", [rangeText, sign > 0 ? `(−∞; ${y0})` : `(${y0}; ∞)`], 0),
        ],
        steps: [
          `Die exponentielle Potenz nähert sich 0, also ist y = ${y0} die Asymptote.`,
          `Der Graph liegt ${sign > 0 ? "oberhalb" : "unterhalb"} der Asymptote.`,
          `Damit ist 𝕎 = <strong>${rangeText}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "e3-parameter-exponential") {
    const c = (integer(rng, 1, 4) / 2) * (variant === 0 ? 1 : -1);
    const d = integer(rng, -3, 3);
    const y0 = integer(rng, -4, 5);
    return finish(
      {
        prompt:
          level === 1
            ? "Deute die Parameter am Referenzpunkt und an der Asymptote."
            : "Ein Messmodell wird in x-Richtung verschoben und skalieren. Bestimme den Punkt bei x = d sowie Wachstumsrichtung und Asymptote.",
        given: [`f(x) = ${a}e^(${fmt(c, 1)}(x − ${fmt(d)})) ${y0 < 0 ? "−" : "+"} ${Math.abs(y0)}`],
        formulaHint: "Bei x = d ist die e-Potenz 1; y₀ verschiebt den Graphen senkrecht.",
        fields: [
          number("f(d) =", a + y0, "", 0),
          number("Asymptote y =", y0, "", 0),
          choice("Richtung", [c > 0 ? "wächst nach rechts" : "fällt nach rechts", c > 0 ? "fällt nach rechts" : "wächst nach rechts"], 0),
        ],
        steps: [
          `f(${d}) = ${a} + ${y0} = ${a + y0}.`,
          `y₀ = ${y0} verschiebt senkrecht und legt y = ${y0} als Asymptote fest.`,
          `Das Vorzeichen c = ${fmt(c, 1)} bestimmt die Richtung im Exponenten.`,
        ],
      },
      level,
    );
  }
  if (lesson === "e4-darstellungsformen") {
    const base = integer(rng, 2, 5);
    const c = integer(rng, 2, 4);
    const d = integer(rng, 1, 3);
    const newBase = base ** c;
    const factor = base ** -d;
    return finish(
      {
        prompt:
          level === 1
            ? "Überführe den Term in die Form a₂ · b₂^x."
            : "Für ein Vergleichsmodell sollen zwei exponentielle Darstellungen auf dieselbe Standardform gebracht werden.",
        given: [`f(x) = ${base}^(${c}x − ${d})`],
        formulaHint: "Trenne b^(cx − d) = b^(−d) · (b^c)^x.",
        fields: [
          number("a₂ =", factor, "", 4),
          number("b₂ =", newBase, "", 0),
        ],
        steps: [
          `${base}^(${c}x − ${d}) = ${base}^(${-d}) · (${base}^${c})^x.`,
          `also a₂ = ${base}^(${-d}) = <strong>${fmt(factor, 4)}</strong> und b₂ = ${newBase}.`,
        ],
      },
      level,
    );
  }
  if (lesson === "e5-graph-auslesen") {
    const aSign = variant % 2 === 0 ? -1 : 1;
    const cSign = level === 2 ? -1 : 1;
    const y0 = integer(rng, -3, 4);
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme Vorzeichen und Asymptote aus der beschriebenen Graphlage."
            : "Zu einer gemessenen Kurve sollen die möglichen Parameterbereiche rekonstruiert werden.",
        given: [
          `Der Graph liegt ${aSign < 0 ? "unterhalb" : "oberhalb"} von y = ${y0}.`,
          `Für x → ${cSign > 0 ? "−∞" : "∞"} nähert er sich der Asymptote.`,
        ],
        formulaHint: "Das Vorzeichen von a bestimmt die Seite, das Vorzeichen von c die Annäherungsrichtung.",
        fields: [
          choice("Vorzeichen von a", [aSign < 0 ? "a < 0" : "a > 0", aSign < 0 ? "a > 0" : "a < 0"], 0),
          choice("Vorzeichen von c", [cSign < 0 ? "c < 0" : "c > 0", cSign < 0 ? "c > 0" : "c < 0"], 0),
          number("y₀ =", y0, "", 0),
        ],
        steps: [
          `Die Lage zur Asymptote liefert ${aSign < 0 ? "a < 0" : "a > 0"}.`,
          `Die Richtung der Annäherung liefert ${cSign < 0 ? "c < 0" : "c > 0"}.`,
          `Die horizontale Asymptote ist y = ${y0}.`,
        ],
      },
      level,
    );
  }
  if (lesson === "e6-exponentielle-modelle") {
    const percent = integer(rng, 2, 15);
    const factor = variant === 0 ? 1 + percent / 100 : 1 - percent / 100;
    const value = a * factor ** t;
    return finish(
      {
        prompt:
          level === 1
            ? "Stelle ein exponentielles Modell auf und berechne den Wert nach der Zeit."
            : "Eine reale Größe verändert sich in gleichen Zeitabschnitten um denselben Prozentsatz. Modellierung und Prognose sind gesucht.",
        given: [
          `Startwert ${a}`,
          `${percent} Prozent ${variant === 0 ? "Zunahme" : "Abnahme"} je Zeiteinheit`,
          `${t} Zeiteinheiten`,
        ],
        formulaHint: "Aus p Prozent Zunahme entsteht b = 1 + p/100, bei Abnahme b = 1 − p/100.",
        fields: [
          number("Faktor b =", factor, "", 2),
          number("Wert =", value, "", 2),
        ],
        steps: [
          `b = 1 ${variant === 0 ? "+" : "−"} ${fmt(percent / 100, 2)} = ${fmt(factor, 2)}.`,
          `N(${t}) = ${a} · ${fmt(factor, 2)}^${t} = <strong>${fmt(value, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "e7-logarithmus-gleichung") {
    const targetMultiple = b > 1 ? 2 + variant : 0.25 + variant * 0.1;
    const target = a * targetMultiple;
    const value = Math.log(target / a) / Math.log(b);
    return finish(
      {
        prompt:
          level === 1
            ? "Löse die Exponentialgleichung durch Logarithmieren."
            : "Eine Prognose fragt nach dem Zeitpunkt, zu dem ein vorgegebenes Soll erreicht wird. Bestimme die Zeit und prüfe ihre Plausibilität.",
        given: [`${a} · ${fmt(b, 1)}^t = ${fmt(target, 2)}`],
        formulaHint: "Isoliere die Potenz und verwende ln(q) : ln(b).",
        fields: [number("t =", value, "", 2)],
        steps: [
          `${fmt(b, 1)}^t = ${fmt(target / a, 3)}.`,
          `t = ln(${fmt(target / a, 3)}) : ln(${fmt(b, 1)})`,
          `Damit ist <strong>t ≈ ${fmt(value, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  const c = (integer(rng, 1, 4) / 2) * (variant === 0 ? 1 : -1);
  const x = integer(rng, 1, 4);
  const derivative = a * c * Math.exp(c * x);
  const lo = 0;
  const hi = x;
  const integral = (a / c) * (Math.exp(c * hi) - 1);
  return finish(
    {
      prompt:
        level === 1
          ? "Bestimme momentane Änderungsrate oder Flächenbilanz einer natürlichen Exponentialfunktion."
          : "Ein exponentielles Modell beschreibt Rate oder Bestand. Berechne die gefragte Ableitung und Gesamtänderung.",
      given: [`f(x) = ${a}e^(${fmt(c, 1)}x)`, `x = ${x}`],
      formulaHint: "(ae^(cx))′ = ac · e^(cx); ∫ae^(cx)dx = a/c · e^(cx) + C.",
      fields:
        variant === 0
          ? [number("f′(x) =", derivative, "", 2)]
          : [number(`∫₀^${x} f(x) dx =`, integral, "", 2)],
      steps: [
        `f′(x) = ${fmt(a * c, 1)}e^(${fmt(c, 1)}x).`,
        variant === 0
          ? `f′(${x}) = <strong>${fmt(derivative, 2)}</strong>.`
          : `Das Integral auf [${lo}; ${hi}] ist <strong>${fmt(integral, 2)}</strong>.`,
      ],
    },
    level,
  );
}

function compositeTask(rng: Rng, level: DifficultyLevel, lesson: string, variant: number): ExerciseTask {
  const a = integer(rng, 1, 4);
  const b = integer(rng, -4, 4);
  const c = (integer(rng, 1, 4) / 2) * (variant === 0 ? 1 : -1);
  if (lesson === "k1-e-funktion") {
    const base = integer(rng, 2, 5);
    const exponentA = integer(rng, 1, 3);
    const exponentB = integer(rng, -2, 2);
    return finish(
      {
        prompt:
          level === 1
            ? "Stelle den gegebenen Term als Exponentialfunktion mit Basis e dar."
            : "Zwei Schreibweisen sollen vergleichbar und ableitbar werden. Bestimme den Exponenten in der e-Form.",
        given: [`f(x) = ${base}^(${exponentA}x ${exponentB < 0 ? "−" : "+"} ${Math.abs(exponentB)})`],
        formulaHint: "Nutze b^u = e^(u ln b).",
        fields: [
          number("Faktor von x =", exponentA * Math.log(base), "", 3),
          number("Konstante im Exponenten =", exponentB * Math.log(base), "", 3),
        ],
        steps: [
          `f(x) = e^((${exponentA}x ${exponentB < 0 ? "−" : "+"} ${Math.abs(exponentB)}) ln ${base}).`,
          `Der x-Faktor ist ${fmt(exponentA * Math.log(base), 3)}, die Konstante ${fmt(exponentB * Math.log(base), 3)}.`,
        ],
      },
      level,
    );
  }
  if (lesson === "k2-produkt-kette") {
    const x = integer(rng, 0, 3);
    const value = (a + c * (a * x + b)) * Math.exp(c * x);
    return finish(
      {
        prompt:
          level === 1
            ? "Leite die Produktfunktion mit Produkt- und Kettenregel ab."
            : "Eine Größe wird durch einen linearen Faktor und einen exponentiellen Prozess modelliert. Bestimme die momentane Rate an der gegebenen Stelle.",
        given: [`h(x) = (${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)})e^(${fmt(c, 1)}x)`, `x₀ = ${x}`],
        formulaHint: "(uv)′ = u′v + uv′ und (e^(cx))′ = c e^(cx).",
        fields: [number("h′(x₀) =", value, "", 2)],
        steps: [
          `h′(x) = [${a} + ${fmt(c, 1)}(${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)})]e^(${fmt(c, 1)}x).`,
          `h′(${x}) = <strong>${fmt(value, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "k3-besondere-punkte") {
    const k = integer(rng, 1, 4);
    const xMax = 1 / k;
    const yMax = 1 / (k * Math.E);
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme Nullstelle und Hochpunkt der gegebenen Produktfunktion."
            : "Für ein Belastungsprofil ist das Maximum zu bestimmen; der exponentielle Faktor dämpft anschließend den Anstieg.",
        given: [`h(x) = xe^(−${k}x)`, "x ≥ 0"],
        formulaHint: "h′(x) = (1 − kx)e^(−kx); Nullstelle und Vorzeichenwechsel prüfen.",
        fields: [
          number("Nullstelle =", 0, "", 0),
          number("x_max =", xMax, "", 2),
          number("y_max =", yMax, "", 2),
        ],
        steps: [
          "e^(−kx) ist stets positiv, daher ist x = 0 die Nullstelle.",
          `h′(x) = 0 liefert x = 1/${k} = ${fmt(xMax, 2)}.`,
          `Der Wechsel von + nach − zeigt das Maximum h(x_max) = <strong>${fmt(yMax, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "k4-graph-eigenschaften") {
    const even = variant % 2 === 0;
    const fText = even ? "x²e^(−x)" : "xe^(−x²)";
    const expected = even ? "weder achsen- noch punktsymmetrisch" : "punktsymmetrisch zum Ursprung";
    return finish(
      {
        prompt:
          level === 1
            ? "Untersuche Symmetrie und Globalverlauf der Produktfunktion."
            : "Aus einem Modellterm sind Symmetrie und das Verhalten für x → ∞ zu begründen; eine reine Bildbetrachtung genügt nicht.",
        given: [`h(x) = ${fText}`],
        formulaHint: "Vergleiche h(−x) mit h(x) und nutze die Dominanz der e-Funktion.",
        fields: [
          choice("Symmetrie", [expected, even ? "achsensymmetrisch" : "achsensymmetrisch"], 0),
          number("Grenzwert für x → ∞ =", 0, "", 0),
        ],
        steps: [
          even
            ? "h(−x) = x²e^x ist weder h(x) noch −h(x)."
            : "h(−x) = −xe^(−x²) = −h(x).",
          "Der exponentielle Zerfall dominiert jede Potenz; h(x) → 0.",
        ],
      },
      level,
    );
  }
  if (lesson === "k5-stammfunktion-flaeche") {
    const H = `( ${a}x ${b - a < 0 ? "−" : "+"} ${Math.abs(b - a)} )e^x`;
    const coefficient = a;
    const constant = b;
    return finish(
      {
        prompt:
          level === 1
            ? "Weise durch Ableiten nach, dass H eine Stammfunktion ist und berechne das Integral auf [0; 1]."
            : "Ein CAS gibt eine Stammfunktion vor. Prüfe sie unabhängig und bestimme anschließend die Fläche.",
        given: [
          `h(x) = (${coefficient}x ${constant < 0 ? "−" : "+"} ${Math.abs(constant)})e^x`,
          `H(x) = ${H}`,
        ],
        formulaHint: "Leite H mit Produkt- und Kettenregel ab; dann H(1) − H(0).",
        fields: [
          choice("Nachweis", ["H′(x) = h(x)", "H′(x) ≠ h(x)"], 0),
          number("Integral =", (a + (b - a)) * Math.E - (b - a), "", 2),
        ],
        steps: [
          `H′(x) = ${a}e^x + (${a}x ${b - a < 0 ? "−" : "+"} ${Math.abs(b - a)})e^x = (${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)})e^x.`,
          `∫₀¹h(x)dx = H(1) − H(0) = <strong>${fmt(b * Math.E - (b - a), 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  const rate = integer(rng, 1, 4) / 2;
  const peak = 1 / rate;
  return finish(
    {
      prompt:
        level === 1
          ? "Untersuche das Anstiegs- und Abklingverhalten des Schadstoffmodells."
          : "Bei einem belasteten Prozess ist der Zeitpunkt der maximalen Schadstoffkonzentration zu ermitteln und im Zeitbereich zu interpretieren.",
      given: [`C(t) = ${a}t e^(−${fmt(rate, 1)}t)`, "t ≥ 0"],
      formulaHint: "C′(t) = a(1 − kt)e^(−kt).",
      fields: [
        number("t_max =", peak, "h", 2),
        number("C_max =", a * peak * Math.exp(-1), "", 2),
      ],
      steps: [
        `C′(t) = ${a}(1 − ${fmt(rate, 1)}t)e^(−${fmt(rate, 1)}t).`,
        `Die Nullstelle liegt bei t = <strong>${fmt(peak, 2)} h</strong>; danach ist C′ negativ.`,
        `C_max = ${a} · ${fmt(peak, 2)} · e⁻¹ = ${fmt(a * peak * Math.exp(-1), 2)}.`,
      ],
    },
    level,
  );
}

function spaceTask(rng: Rng, level: DifficultyLevel, lesson: string, variant: number): ExerciseTask {
  const p = [
    integer(rng, -3, 4),
    integer(rng, -3, 4),
    integer(rng, -3, 4),
  ];
  const a = [
    integer(rng, -3, 3),
    integer(rng, -3, 3),
    integer(rng, -3, 3),
  ];
  const b = [
    integer(rng, -3, 3),
    integer(rng, -3, 3),
    integer(rng, -3, 3),
  ];
  const v = [
    integer(rng, -2, 2) || 1,
    integer(rng, -2, 2),
    integer(rng, -2, 2),
  ];
  const coord = (x: number[]) => `(${x.map((n) => fmt(n)).join(" | ")})`;
  const parameter = integer(rng, 1, 3);
  if (lesson === "r1-gerade") {
    const point = p.map((n, i) => n + parameter * v[i]);
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme den Punkt einer Geraden im Raum für den gegebenen Parameter."
            : "Eine Flug- oder Bewegungsgerade ist in Parameterform gegeben. Bestimme die Position nach einer vorgegebenen Parameteränderung.",
        given: [`g: X⃗ = ${coord(p)} + t · ${coord(v)}`, `t = ${parameter}`],
        formulaHint: "Berechne jede Raumkoordinate getrennt: Stützpunkt plus t mal Richtung.",
        fields: [
          number("x =", point[0], "", 0),
          number("y =", point[1], "", 0),
          number("z =", point[2], "", 0),
        ],
        steps: [
          `X⃗ = ${coord(p)} + ${parameter} · ${coord(v)}`,
          `P<strong>${coord(point)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "r2-ebene-parameterform") {
    const r = integer(rng, -2, 2);
    const s = integer(rng, -2, 2);
    const point = p.map((n, i) => n + r * a[i] + s * b[i]);
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme einen Punkt der Ebene aus beiden Spannvektoren."
            : "Ein Bauteil liegt in einer Ebene. Bestimme aus den beiden Ebenenparametern den räumlichen Punkt.",
        given: [`E: X⃗ = ${coord(p)} + r${coord(a)} + s${coord(b)}`, `r = ${r}; s = ${s}`],
        formulaHint: "Addiere Stützpunkt, r-faches des ersten und s-faches des zweiten Spannvektors.",
        fields: [
          number("x =", point[0], "", 0),
          number("y =", point[1], "", 0),
          number("z =", point[2], "", 0),
        ],
        steps: [
          `X⃗ = ${coord(p)} + ${r}${coord(a)} + ${s}${coord(b)}`,
          `Der Ebenenpunkt ist <strong>${coord(point)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "r3-ebenenformen") {
    const normal = v.map((x) => x || (variant + 1));
    const d = normal.reduce((sum, n, i) => sum + n * p[i], 0);
    const orthogonal =
      normal.reduce((sum, n, i) => sum + n * a[i], 0) === 0;
    return finish(
      {
        prompt:
          level === 1
            ? "Stelle die Koordinatenform der Ebene aus Punkt und Normalenvektor auf."
            : "Ein Stützpunkt und die Richtung senkrecht zu einer Montagefläche sind gegeben. Formuliere die Ebenengleichung.",
        given: [`P = ${coord(p)}`, `n⃗ = ${coord(normal)}`],
        formulaHint: "Die Koordinatenform lautet n₁x + n₂y + n₃z = d; bestimme d durch Einsetzen von P.",
        fields: [number("d =", d, "", 0)],
        steps: [
          `${normal[0]}x ${normal[1] < 0 ? "−" : "+"} ${Math.abs(normal[1])}y ${normal[2] < 0 ? "−" : "+"} ${Math.abs(normal[2])}z = d`,
          `P einsetzen: d = ${normal[0]} · ${p[0]} + ${normal[1]} · ${p[1]} + ${normal[2]} · ${p[2]} = <strong>${d}</strong>.`,
          ...(orthogonal ? ["Der zusätzliche Beispielvektor ist orthogonal zum Normalenvektor."] : []),
        ],
      },
      level,
    );
  }
  if (lesson === "r4-besondere-lage-schraegbild") {
    const axis = ["x", "y", "z"][variant % 3];
    const normal = axis === "x" ? [1, 0, 0] : axis === "y" ? [0, 1, 0] : [0, 0, 1];
    const offset = integer(rng, 1, 5);
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme die besondere Lage der Ebene und ihren Achsenschnittpunkt."
            : "Aus einer technischen Ebenengleichung soll im Koordinatensystem eine besondere Lage abgelesen und im Schrägbild markiert werden.",
        given: [`E: ${axis} = ${offset}`],
        formulaHint: `${axis} = c ist parallel zur ${axis === "x" ? "yz" : axis === "y" ? "xz" : "xy"}-Ebene.`,
        fields: [
          choice("Lage", [`parallel zur ${axis === "x" ? "yz" : axis === "y" ? "xz" : "xy"}-Koordinatenebene`, "windschief zu jeder Achse"], 0),
          number(`${axis}-Achsenschnittpunkt =`, offset, "", 0),
        ],
        steps: [
          `Der Normalenvektor ${coord(normal)} ist die ${axis}-Achse.`,
          `Daher ist E parallel zur passenden Koordinatenebene und schneidet die ${axis}-Achse bei ${offset}.`,
        ],
      },
      level,
    );
  }
  if (lesson === "r5-lage-schnitt") {
    const normal = [1, 1, 1];
    const denominator =
      normal.reduce((sum, n, i) => sum + n * v[i], 0);
    const d = 2;
    const numerator = d - p[0] - p[1] - p[2];
    if (denominator === 0) v[0] += 1;
    const denom = v[0] + v[1] + v[2];
    const t = numerator / denom;
    const point = p.map((n, i) => n + t * v[i]);
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme Lagebeziehung und Durchstoßpunkt von Gerade und Ebene."
            : "Ein Laserstrahl trifft eine Ebenenfläche. Berechne den Parameter des Auftreffpunkts und dessen Raumkoordinaten.",
        given: [`g: X⃗ = ${coord(p)} + t · ${coord(v)}`, "E: x + y + z = 2"],
        formulaHint: "Setze die drei Geradenkoordinaten in die Ebenengleichung ein und löse nach t.",
        fields: [
          number("t =", t, "", 2),
          number("x =", point[0], "", 2),
          number("y =", point[1], "", 2),
          number("z =", point[2], "", 2),
        ],
        steps: [
          `Einsetzen liefert (${p[0]} + ${v[0]}t) + (${p[1]} + ${v[1]}t) + (${p[2]} + ${v[2]}t) = 2.`,
          `Damit ist t = ${fmt(t, 2)} und der Punkt <strong>${coord(point.map((n) => Number(n.toFixed(2))))}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "r6-abstand-spiegelung") {
    const height = integer(rng, 1, 8);
    const point = [p[0], p[1], height];
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme Lotfußpunkt, Abstand und Spiegelpunkt bezüglich der xy-Ebene."
            : "Ein Messpunkt soll an einer horizontalen Fläche gespiegelt werden. Berechne Projektion, Abstand und Spiegelbild.",
        given: [`P${coord(point)}`, "E: z = 0"],
        formulaHint: "Der Lotfußpunkt ändert nur z zu 0; beim Spiegeln kehrt sich das Vorzeichen von z um.",
        fields: [
          number("z des Fußpunkts =", 0, "", 0),
          number("Abstand =", height, "", 0),
          number("z des Spiegelpunkts =", -height, "", 0),
        ],
        steps: [
          `F${coord([point[0], point[1], 0])}.`,
          `d(P,E) = ${height}.`,
          `P*${coord([point[0], point[1], -height])}.`,
        ],
      },
      level,
    );
  }
  const slope = integer(rng, 1, 4);
  const x = integer(rng, -2, 3);
  const y = integer(rng, -2, 3);
  const z = integer(rng, 3, 8);
  const rampZ = slope * x;
  const verticalGap = z - rampZ;
  const normalLength = Math.hypot(slope, 1);
  const distance = Math.abs(verticalGap) / normalLength;
  const given = [`P${coord([x, y, z])}`, `Rampe E: z = ${slope === 1 ? "" : slope}x`];
  const meta = { slope, x, y, z };

  if (level === 1) {
    const t = verticalGap / (slope ** 2 + 1);
    const footX = x + slope * t;
    const footZ = z - t;
    return finish(
      {
        prompt: "Fälle das Lot von P auf die Rampenebene. Berechne die x- und z-Koordinate des Lotfußpunkts sowie den kürzesten Abstand.",
        given,
        formulaHint: "Setze die Lotgerade durch P mit Richtungsvektor (m | 0 | −1) in z = mx ein.",
        fields: [
          number("x des Lotfußpunkts =", footX, "", 3),
          number("z des Lotfußpunkts =", footZ, "", 3),
          number("Abstand =", distance, "", 3),
        ],
        steps: [
          `Die Lotgerade ist X⃗ = ${coord([x, y, z])} + t · ${coord([slope, 0, -1])}.`,
          `Setze in die Ebene ein. Aus zₚ − t = m(xₚ + mt) folgt t = (zₚ − mxₚ) : (m² + 1) ≈ ${fmt(t, 3)}.`,
          `Damit gilt F ≈ (${fmt(footX, 3)} | ${fmt(y)} | ${fmt(footZ, 3)}). Aus |t| · √(m² + 1) folgt der Abstand ≈ <strong>${fmt(distance, 3)}</strong>.`,
        ],
        meta,
      },
      level,
    );
  }

  return finish(
    {
      prompt: "Ein Abstandssensor misst parallel zur z-Achse. Gib die vorzeichenbehaftete Höhendifferenz und den kürzesten Abstand zur Ebene an. Entscheide, ob P oberhalb, unterhalb oder auf der Rampe liegt.",
      given,
      fields: [
        number("Höhendifferenz zₚ − z der Rampe =", verticalGap, "", 0),
        number("Kürzester Abstand zur Rampe =", distance, "", 3),
        choice("Lage von P", ["oberhalb", "unterhalb", "auf der Rampe"], verticalGap > 0 ? 0 : verticalGap < 0 ? 1 : 2),
      ],
      steps: [
        `Bei der vertikalen Projektion bleiben x und y gleich. Der Rampenpunkt liegt bei ${coord([x, y, rampZ])}.`,
        `Die Höhendifferenz ist ${fmt(z)} − (${fmt(rampZ)}) = ${fmt(verticalGap)}. Ihr Vorzeichen bestimmt die Lage von P.`,
        `Für den kürzesten Abstand teilst du den Betrag der Höhendifferenz durch die Länge des Normalenvektors (m | 0 | −1). So erhältst du <strong>${fmt(distance, 3)}</strong>.`,
      ],
      meta,
    },
    level,
  );
}

function bernoulliTask(rng: Rng, level: DifficultyLevel, lesson: string, variant: number): ExerciseTask {
  const n = integer(rng, 5, 12);
  const p = integer(rng, 2, 8) / 10;
  const k = integer(rng, 1, n - 1);
  if (lesson === "s1-bernoulli-experiment") {
    const good = variant === 0
      ? "Zwölf unabhängige Kontrollen mit gleichbleibender Trefferquote 0,6."
      : "Acht unabhängige Würfe; ein Treffer ist „Augenzahl 6“, daher p = 1/6.";
    return finish(
      {
        prompt:
          level === 1
            ? "Entscheide, welche Situation eine Bernoulli-Kette ist, und nenne ihre Parameter."
            : "In einer Anwendung müssen die Voraussetzungen geprüft werden, bevor eine Binomialformel benutzt wird.",
        given: [good],
        formulaHint: "Prüfe zwei Ausgänge, feste Kettenlänge, unverändertes p und Unabhängigkeit.",
        fields: [
          choice("Modell", ["Bernoulli-Kette", "kein Bernoulli-Experiment"], 0),
          number("n =", variant === 0 ? 12 : 8, "", 0),
          number("p =", variant === 0 ? 0.6 : 1 / 6, "", 2),
        ],
        steps: [
          "Alle Wiederholungen haben genau die zwei relevanten Ausgänge Treffer/Niete.",
          "Die Wiederholungen sind unabhängig und p bleibt konstant.",
          `Also liegt B(${variant === 0 ? 12 : 8}; ${variant === 0 ? "0,6" : "1/6"}) vor.`,
        ],
      },
      level,
    );
  }
  const exact = binomialAt(n, k, p);
  const restricted =
    level === 2
      ? p ** Math.ceil(n / 2) * (1 - p) ** Math.floor(n / 2) +
        (1 - p) ** Math.ceil(n / 2) * p ** Math.floor(n / 2)
      : exact;
  return finish(
    {
      prompt:
        level === 1
          ? "Berechne die Wahrscheinlichkeit für genau k Treffer."
          : "Nur zwei alternierende Treffer-/Nietenfolgen sind zugelassen. Berechne ihre gemeinsame Wahrscheinlichkeit.",
      given: [
        `n = ${n}`,
        `p = ${fmt(p, 1)}`,
        ...(level === 1 ? [`k = ${k}`] : ["Treffer und Niete wechseln sich ab."]),
      ],
      formulaHint:
        level === 1
          ? "P(X = k) = (n über k)p^k(1 − p)^(n − k)."
          : "Zähle nur die passenden Anordnungen und multipliziere dann jede Pfadwahrscheinlichkeit.",
      fields: [number("P =", restricted, "", 4)],
      steps: [
        level === 1
          ? `P(X = ${k}) = (${n} über ${k}) · ${fmt(p, 1)}^${k} · ${fmt(1 - p, 1)}^${n - k}.`
          : "Es gibt genau zwei wechselnde Folgen; ihre Wahrscheinlichkeiten werden addiert.",
        `P = <strong>${fmt(restricted, 4)}</strong>.`,
      ],
    },
    level,
  );
}

function randomVariableTask(rng: Rng, level: DifficultyLevel, lesson: string, variant: number): ExerciseTask {
  const n = integer(rng, 6, 12);
  const p = integer(rng, 2, 8) / 10;
  const k = integer(rng, 1, n - 1);
  if (lesson === "z1-zufallsgroesse") {
    const side = variant === 0 ? 1 : -1;
    return finish(
      {
        prompt:
          level === 1
            ? "Ordne den Ergebnissen eines Zufallsexperiments die Zufallswerte zu."
            : "Ein Gewinnmodell ordnet verschiedenen Ausgängen Nettogewinne zu. Bestimme den Zufallswert des beschriebenen Ereignisses.",
        given: [
          "Ein fairer Würfel wird geworfen.",
          `X = ${side > 0 ? "Augenzahl − 2" : "10 − Augenzahl"}`,
          "Ergebnis: 4",
        ],
        formulaHint: "Die Zufallsgröße ist eine eindeutige Funktion Ergebnis → Zahl.",
        fields: [number("X =", side > 0 ? 2 : 6, "", 0)],
        steps: [
          side > 0 ? "X(4) = 4 − 2 = 2." : "X(4) = 10 − 4 = 6.",
          "Der Zufallswert ist eindeutig dem Ergebnis 4 zugeordnet.",
        ],
      },
      level,
    );
  }
  if (lesson === "z2-wahrscheinlichkeitsverteilung") {
    const q = integer(rng, 2, 6) / 10;
    const probs = [(1 - q) ** 2, 2 * q * (1 - q), q ** 2];
    return finish(
      {
        prompt:
          level === 1
            ? "Ergänze die fehlende Wahrscheinlichkeit und prüfe die Verteilung."
            : "Ein diskretes Modell soll vollständig und normiert werden. Ergänze den fehlenden Stab aus der Summe 1.",
        given: [
          `P(X = 0) = ${fmt(probs[0], 2)}`,
          `P(X = 1) = ${fmt(probs[1], 2)}`,
          "P(X = 2) = ?",
        ],
        formulaHint: "Die Einzelwahrscheinlichkeiten jeder vollständigen Verteilung addieren sich zu 1.",
        fields: [number("P(X = 2) =", probs[2], "", 3)],
        steps: [
          `P(X = 2) = 1 − ${fmt(probs[0], 2)} − ${fmt(probs[1], 2)}.`,
          `Die fehlende Wahrscheinlichkeit ist <strong>${fmt(probs[2], 3)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "z3-masszahlen") {
    const mu = n * p;
    const variance = n * p * (1 - p);
    const sigma = Math.sqrt(variance);
    return finish(
      {
        prompt:
          level === 1
            ? "Berechne Erwartungswert, Varianz und Standardabweichung."
            : "Zwei Prozesse sollen über Lage und Schwankung verglichen werden. Bestimme zunächst die Kennzahlen des gegebenen Modells.",
        given: [`X ∼ B(${n}; ${fmt(p, 1)})`],
        formulaHint: "μ = np, Var(X) = np(1 − p), σ = √Var(X).",
        fields: [
          number("μ =", mu, "", 2),
          number("Var(X) =", variance, "", 2),
          number("σ =", sigma, "", 2),
        ],
        steps: [
          `μ = ${n} · ${fmt(p, 1)} = ${fmt(mu, 2)}.`,
          `Var(X) = ${n} · ${fmt(p, 1)} · ${fmt(1 - p, 1)} = ${fmt(variance, 2)}.`,
          `σ = √${fmt(variance, 2)} = <strong>${fmt(sigma, 2)}</strong>.`,
        ],
      },
      level,
    );
  }
  if (lesson === "z4-binomialverteilung") {
    const mu = n * p;
    const sigma = Math.sqrt(n * p * (1 - p));
    return finish(
      {
        prompt:
          level === 1
            ? "Prüfe das binomiale Modell und bestimme seine charakteristischen Maßzahlen."
            : "Eine Serie unabhängiger Qualitätsprüfungen soll als Binomialmodell beurteilt werden. Bestimme Mittelwert und typische Streuung.",
        given: [`${n} unabhängige Prüfungen`, `Trefferquote ${fmt(p, 1)}`],
        formulaHint: "X ist binomialverteilt; dann μ = np und σ = √(np(1 − p)).",
        fields: [
          choice("Modell", ["Binomialverteilung", "Normalverteilung"], 0),
          number("μ =", mu, "", 2),
          number("σ =", sigma, "", 2),
        ],
        steps: [
          "Gleiches p, unabhängige Wiederholungen und zwei Ausgänge rechtfertigen X ∼ B(n; p).",
          `μ = ${fmt(mu, 2)} und σ = ${fmt(sigma, 2)}.`,
        ],
      },
      level,
    );
  }
  const a = Math.max(0, k - 1);
  const b = Math.min(n, k + variant);
  const probability = binomialCdf(n, p, b) - binomialCdf(n, p, a - 1);
  const tail = 1 - binomialCdf(n, p, k - 1);
  return finish(
    {
      prompt:
        level === 1
          ? "Berechne die Wahrscheinlichkeit eines kumulierten Wertebereichs."
          : "Für eine Qualitätsentscheidung ist die Wahrscheinlichkeit eines ganzen Bereichs statt eines Einzelwerts gefragt.",
      given:
        variant === 0
          ? [`X ∼ B(${n}; ${fmt(p, 1)})`, `P(X ≥ ${k})`]
          : [`X ∼ B(${n}; ${fmt(p, 1)})`, `P(${a} ≤ X ≤ ${b})`],
      formulaHint:
        variant === 0
          ? "P(X ≥ k) = 1 − P(X ≤ k − 1)."
          : "P(a ≤ X ≤ b) = F(b) − F(a − 1).",
      fields: [number("P =", variant === 0 ? tail : probability, "", 4)],
      steps: [
        variant === 0
          ? `P(X ≥ ${k}) = 1 − F(${k - 1}) = ${fmt(tail, 4)}.`
          : `F(${b}) − F(${a - 1}) = ${fmt(probability, 4)}.`,
        "Die kumulierte Verteilung bündelt alle Stabwahrscheinlichkeiten des Bereichs.",
      ],
    },
    level,
  );
}

function hypothesisTask(rng: Rng, level: DifficultyLevel, lesson: string, variant: number): ExerciseTask {
  const n = integer(rng, 14, 24);
  const p0 = integer(rng, 3, 6) / 10;
  const p1 = Math.min(0.9, p0 + 0.2);
  const right = variant === 0;
  if (lesson === "h1-testidee") {
    return finish(
      {
        prompt:
          level === 1
            ? "Formuliere Null- und Gegenhypothese und bestimme die Testrichtung."
            : "Aus einer Behauptung über einen Bevölkerungsanteil ist der einseitige Test vollständig aufzubauen.",
        given: [
          right
            ? `Behauptung: Der Anteil ist größer als ${fmt(p0, 1)}.`
            : `Behauptung: Der Anteil ist kleiner als ${fmt(p0, 1)}.`,
          `Stichprobenumfang n = ${n}`,
        ],
        formulaHint: "Die vermutete Abweichung bestimmt H₁ und die Seite des Ablehnungsbereichs.",
        fields: [
          choice("H₀", [right ? `p ≤ ${fmt(p0, 1)}` : `p ≥ ${fmt(p0, 1)}`, right ? `p ≥ ${fmt(p0, 1)}` : `p ≤ ${fmt(p0, 1)}`], 0),
          choice("Testrichtung", [right ? "rechtsseitig" : "linksseitig", right ? "linksseitig" : "rechtsseitig"], 0),
        ],
        steps: [
          `H₁: p ${right ? ">" : "<"} ${fmt(p0, 1)}.`,
          `Auffällig ${right ? "große" : "kleine"} Trefferzahlen sprechen für H₁; der Test ist ${right ? "rechtsseitig" : "linksseitig"}.`,
        ],
      },
      level,
    );
  }
  let cutoff = n;
  for (let k = 0; k <= n; k++) {
    const risk = right ? 1 - binomialCdf(n, p0, k - 1) : binomialCdf(n, p0, k);
    if (risk <= 0.05) {
      cutoff = k;
      if (right) break;
    }
  }
  if (!right) {
    cutoff = -1;
    for (let k = 0; k <= n; k++) {
      if (binomialCdf(n, p0, k) <= 0.05) cutoff = k;
      else break;
    }
  }
  const alpha = right
    ? 1 - binomialCdf(n, p0, cutoff - 1)
    : binomialCdf(n, p0, cutoff);
  const beta = right
    ? binomialCdf(n, p1, cutoff - 1)
    : 1 - binomialCdf(n, p1, cutoff);
  if (lesson === "h2-fehlerarten") {
    return finish(
      {
        prompt:
          level === 1
            ? "Berechne Fehler erster und zweiter Art für die gegebene Entscheidungsregel."
            : "Vor einer Qualitätsentscheidung sollen beide Fehlerrisiken einer konkreten Alternative verglichen werden.",
        given: [
          `X ∼ B(${n}; p)`,
          `H₀: p ${right ? "≤" : "≥"} ${fmt(p0, 1)}, Alternative p₁ = ${fmt(p1, 1)}`,
          right ? `Ablehnung für X ≥ ${cutoff}` : `Ablehnung für X ≤ ${cutoff}`,
        ],
        formulaHint: "α berechnest du unter p₀ im Ablehnungsbereich, β unter p₁ im Annahmebereich.",
        fields: [
          number("α =", alpha, "", 4),
          number("β =", beta, "", 4),
        ],
        steps: [
          `Unter p₀ ist α = ${fmt(alpha, 4)}.`,
          `Unter p₁ ist β = ${fmt(beta, 4)}.`,
        ],
      },
      level,
    );
  }
  if (lesson === "h3-entscheidungsregel-aendern") {
    const changed = right ? cutoff + 1 : cutoff - 1;
    const changedAlpha = right
      ? 1 - binomialCdf(n, p0, changed - 1)
      : binomialCdf(n, p0, changed);
    return finish(
      {
        prompt:
          level === 1
            ? "Vergleiche das Risiko erster Art vor und nach einer strengeren Schwelle."
            : "Eine Entscheidungsregel wird verschärft. Quantifiziere die Auswirkung auf das Risiko erster Art und begründe den Trade-off.",
        given: [
          right ? `alt: X ≥ ${cutoff}` : `alt: X ≤ ${cutoff}`,
          right ? `neu: X ≥ ${changed}` : `neu: X ≤ ${changed}`,
          `p₀ = ${fmt(p0, 1)}, n = ${n}`,
        ],
        formulaHint: "Berechne Pₚ₀ im jeweiligen Ablehnungsbereich; bei weniger ablehnenden Werten sinkt α.",
        fields: [
          number("α_alt =", alpha, "", 4),
          number("α_neu =", changedAlpha, "", 4),
          choice("Richtung", ["neu ist kleiner", "neu ist größer"], changedAlpha <= alpha ? 0 : 1),
        ],
        steps: [
          `Die alte Regel besitzt α = ${fmt(alpha, 4)}.`,
          `Die strengere Regel besitzt α = ${fmt(changedAlpha, 4)}; der Ablehnungsbereich wurde verkleinert.`,
        ],
      },
      level,
    );
  }
  if (lesson === "h4-signifikanzniveau") {
    return finish(
      {
        prompt:
          level === 1
            ? "Bestimme den maximalen Ablehnungsbereich zum Signifikanzniveau 5 Prozent."
            : "Für eine vorgegebene Testgröße ist die größtmögliche Entscheidungsregel unter dem 5-Prozent-Risiko gesucht.",
        given: [`n = ${n}`, `p₀ = ${fmt(p0, 1)}`, `α_max = 0,05`],
        formulaHint:
          right
            ? "Vergrößere den rechtsseitigen Bereich {k,…,n}, bis P(X ≥ k) noch höchstens 0,05 ist."
            : "Verkleinere den linksseitigen Bereich {0,…,k}, solange P(X ≤ k) höchstens 0,05 ist.",
        fields: [
          number("kritischer Wert =", cutoff, "", 0),
          number("Risiko =", alpha, "", 4),
        ],
        steps: [
          `Für k = ${cutoff} ist das Ablehnungsrisiko ${fmt(alpha, 4)} ≤ 0,05.`,
          "Die nächstgrößere Erweiterung des Ablehnungsbereichs überschreitet 0,05.",
          `Maximaler Ablehnungsbereich: <strong>${right ? `{${cutoff}, …, ${n}}` : `{0, …, ${cutoff}}`}</strong>.`,
        ],
      },
      level,
    );
  }
  const observed = right ? cutoff + 1 : Math.max(0, cutoff - 1);
  const reject = right ? observed >= cutoff : observed <= cutoff;
  return finish(
    {
      prompt:
        level === 1
          ? "Entscheide nach der Regel und formuliere eine zulässige statistische Aussage."
          : "Interpretiere ein Stichprobenergebnis aus einer Umfrage, ohne Signifikanz mit Beweis oder praktische Relevanz zu verwechseln.",
      given: [
        `H₀: p ${right ? "≤" : "≥"} ${fmt(p0, 1)}`,
        right ? `Ablehnung für X ≥ ${cutoff}` : `Ablehnung für X ≤ ${cutoff}`,
        `beobachtet: X = ${observed}`,
      ],
      formulaHint: "Vergleiche nur mit der Regel; eine Ablehnung beweist H₁ nicht sicher.",
      fields: [
        choice("Entscheidung", [reject ? "H₀ ablehnen" : "H₀ nicht ablehnen", reject ? "H₀ beweisen" : "H₀ ablehnen"], 0),
        choice("zulässige Aussage", ["Unter der Regel liefert die Stichprobe Evidenz gegen H₀.", "H₁ ist sicher wahr."], 0),
      ],
      steps: [
        `${observed} ${reject ? "liegt" : "liegt nicht"} im Ablehnungsbereich.`,
        "Die Testentscheidung ist eine Aussage über Evidenz und die gewählte Regel, kein Beweis.",
      ],
    },
    level,
  );
}

export function lessonTask(
  lessonId: string,
  rng: Rng,
  level: DifficultyLevel,
  variant: number,
): ExerciseTask {
  if (lessonId.startsWith("d1")) return extremumTask(rng, level, variant);
  if (lessonId.startsWith("d2")) return absoluteTask(rng, level, variant);
  if (lessonId.startsWith("d3")) return rangeTask(rng, level);
  if (lessonId.startsWith("d4")) return modelExtremumTask(rng, level);
  if (lessonId.startsWith("d5")) return curvatureTask(rng, level);
  if (lessonId.startsWith("d6")) return parameterTask(rng, level);
  if (lessonId.startsWith("d7")) return coefficientTask(rng, level, variant);
  if (lessonId.startsWith("d8")) return graphRelationTask(rng, level, variant);
  if (lessonId.startsWith("i")) return integralRuleTask(rng, level, lessonId);
  if (lessonId.startsWith("e")) return exponentialLessonTask(rng, level, lessonId, variant);
  if (lessonId.startsWith("k")) return compositeTask(rng, level, lessonId, variant);
  if (lessonId.startsWith("r")) return spaceTask(rng, level, lessonId, variant);
  if (lessonId.startsWith("s")) return bernoulliTask(rng, level, lessonId, variant);
  if (lessonId.startsWith("z")) return randomVariableTask(rng, level, lessonId, variant);
  return hypothesisTask(rng, level, lessonId, variant);
}
