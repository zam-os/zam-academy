import { coefficient, fmt, frac, MINUS, sqrtHtml } from "../exercises/format";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, intField, numberField } from "./helpers";
import { choice, range } from "./lab-params";
import type { LessonDraft } from "./make";
import { heronSequence, isSquare, sqrtBounds, sqrtParts } from "./math";

const R = sqrtHtml;
/** A root as plain text for choice options, which are escaped. */
const P = (r: string | number) => (/^[0-9a-z]+$/.test(String(r)) ? `√${r}` : `√(${r})`);
const near = (slips: Array<{ value: number; hint: string }>, answer: number) =>
  slips.filter((s) => Math.abs(s.value - answer) > 1e-3);
const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let f = 2; f * f <= n; f++) if (n % f === 0) return false;
  return true;
};

// ─── Labore LB 1 ────────────────────────────────────────────────────────────

export const labSqrtSquare: LabDefinition = {
  kind: "sqrt-square",
  title: "Labor: Quadrat und Seitenlänge",
  intro:
    "Ziehe die Ecke des Quadrats. Der Flächeninhalt a ist der Radikand, die Seitenlänge ist √a. Liegt a zwischen zwei Quadratzahlen, liegt √a zwischen den zugehörigen natürlichen Zahlen.",
  params: [range("a", "Flächeninhalt a", 1, 100, 20, 1, "cm²")],
  readouts: [
    { key: "root", label: "Seitenlänge √a", unit: "cm", digits: 3, emphasis: true, compute: (v) => Math.sqrt(v.a) },
    { key: "low", label: "untere Nachbarzahl", digits: 0, compute: (v) => sqrtBounds(v.a)[0] },
    { key: "square", label: "Quadratzahl?", compute: (v) => (isSquare(v.a) ? "ja" : "nein") },
  ],
  goals: [
    { id: "quadrat50", text: "Stelle eine Quadratzahl größer als 50 ein.", check: (v) => isSquare(v.a) && v.a > 50 },
    { id: "naeher7", text: "Wähle a so, dass √a zwischen 6 und 7 liegt, aber näher an 7 als an 6.", check: (v) => Math.sqrt(v.a) > 6.5 && v.a < 49 },
    { id: "achtfuenf", text: "Stelle a so ein, dass √a auf eine Nachkommastelle gerundet 8,5 ergibt.", check: (v) => Math.round(Math.sqrt(v.a) * 10) === 85 },
  ],
};

export const labAbsRoot: LabDefinition = {
  kind: "abs-root",
  title: "Labor: √((x − c)²) ist ein Betrag",
  intro:
    "Der grüne Graph zeigt y = √((x − c)²), der gestrichelte y = x − c. Ziehe den Punkt auf der x-Achse und verschiebe c. Wo sind beide Werte gleich, wo nicht?",
  params: [
    range("c", "Verschiebung c", -2, 2, 0, 1),
    range("x", "Stelle x", -5, 5, 2, 0.5),
  ],
  readouts: [
    { key: "root", label: "√((x − c)²)", digits: 2, emphasis: true, compute: (v) => Math.abs(v.x - v.c) },
    { key: "lin", label: "x − c", digits: 2, compute: (v) => v.x - v.c },
  ],
  goals: [
    { id: "minusdrei", text: "Bei c = 0: Finde ein x < 0 mit √(x²) = 3.", check: (v) => v.c === 0 && v.x === -3 },
    { id: "null", text: "Stelle c = 2 ein und finde die Stelle, an der √((x − 2)²) = 0 gilt.", check: (v) => v.c === 2 && v.x === 2 },
    { id: "ungleich", text: "Bei c = −1: Finde eine Stelle, an der √((x + 1)²) und x + 1 verschieden sind.", check: (v) => v.c === -1 && v.x < -1 },
  ],
};

export const labProofSquares: LabDefinition = {
  kind: "proof-squares",
  title: "Labor: Gibt es p und q mit p² = 2 · q²?",
  intro:
    "Wäre √2 = p/q, müsste p² genau doppelt so groß wie q² sein. Suche mit den Schiebereglern: Du kommst sehr nahe heran, triffst aber nie genau.",
  params: [
    range("p", "Zähler p", 1, 30, 4, 1),
    range("q", "Nenner q", 1, 20, 3, 1),
  ],
  readouts: [
    { key: "diff", label: "p² − 2q²", digits: 0, emphasis: true, compute: (v) => v.p * v.p - 2 * v.q * v.q },
    { key: "sq", label: "(p/q)²", digits: 4, compute: (v) => (v.p / v.q) ** 2 },
  ],
  goals: [
    { id: "nahe", text: "Finde einen Bruch p/q mit |(p/q)² − 2| < 0,01.", check: (v) => Math.abs((v.p / v.q) ** 2 - 2) < 0.01 },
    { id: "plus1", text: "Finde p und q mit p² − 2q² = 1.", check: (v) => v.p * v.p - 2 * v.q * v.q === 1 },
    { id: "minus1", text: "Finde p und q mit p² − 2q² = −1.", check: (v) => v.p * v.p - 2 * v.q * v.q === -1 },
  ],
};

const heronValue = (v: Record<string, number>) => heronSequence(v.a, v.x0, v.n)[v.n];

export const labHeron: LabDefinition = {
  kind: "heron-iteration",
  title: "Labor: Heron-Verfahren",
  intro:
    "Ein Rechteck mit Flächeninhalt a hat die Seiten xₙ und a/xₙ. Der Mittelwert beider Seiten ist der nächste Wert xₙ₊₁. Ziehe den Schrittzähler und beobachte, wie aus dem Rechteck ein Quadrat wird.",
  params: [
    range("a", "Radikand a", 2, 50, 10, 1),
    range("x0", "Startwert x₀", 1, 10, 1, 1),
    range("n", "Schritte n", 0, 4, 0, 1),
  ],
  readouts: [
    { key: "xn", label: "xₙ", digits: 6, emphasis: true, compute: heronValue },
    { key: "err", label: "|xₙ − √a|", digits: 6, compute: (v) => Math.abs(heronValue(v) - Math.sqrt(v.a)) },
  ],
  goals: [
    { id: "zehn", text: "Bringe bei a = 10 die Abweichung |xₙ − √10| unter 0,001.", check: (v) => v.a === 10 && Math.abs(heronValue(v) - Math.sqrt(10)) < 0.001 },
    { id: "dreissig", text: "Starte bei a = 30 mit x₀ = 10: Nach wie vielen Schritten zeigt xₙ auf zwei Nachkommastellen 5,48? Stelle diesen Schritt ein.", check: (v) => v.a === 30 && v.x0 === 10 && Math.round(heronValue(v) * 100) === 548 },
    { id: "stillstand", text: "Wähle eine Quadratzahl a und als Startwert genau √a: Ab Schritt 1 bleibt der Wert stehen.", check: (v) => v.x0 * v.x0 === v.a && v.n >= 1 },
  ],
};

export const labRootProduct: LabDefinition = {
  kind: "root-product",
  title: "Labor: Rechteck mit Seiten √a und √b",
  intro:
    "Ziehe die Ecke des Rechtecks. Sein Flächeninhalt ist √a · √b = √(a · b). Im Quotienten-Modus vergleichst du √a : √b mit √(a : b).",
  params: [
    choice("mode", "Rechenart", 0, [
      { value: 0, label: "Produkt √a · √b" },
      { value: 1, label: "Quotient √a : √b" },
    ]),
    range("a", "Radikand a", 1, 20, 3, 1),
    range("b", "Radikand b", 1, 20, 5, 1),
  ],
  readouts: [
    { key: "val", label: "Ergebnis", digits: 4, emphasis: true, compute: (v) => (v.mode === 0 ? Math.sqrt(v.a * v.b) : Math.sqrt(v.a / v.b)) },
    { key: "rad", label: "neuer Radikand", digits: 3, compute: (v) => (v.mode === 0 ? v.a * v.b : v.a / v.b) },
  ],
  goals: [
    { id: "natuerlich", text: "Produkt: Wähle zwei Nicht-Quadratzahlen a und b, deren Produkt √a · √b eine natürliche Zahl ist.", check: (v) => v.mode === 0 && !isSquare(v.a) && !isSquare(v.b) && isSquare(v.a * v.b) },
    { id: "drei", text: "Quotient: Erzeuge das Ergebnis 3 mit einem Radikanden a > 9.", check: (v) => v.mode === 1 && v.a > 9 && v.a === 9 * v.b },
    { id: "zehn", text: "Produkt: Erreiche √a · √b = 10.", check: (v) => v.mode === 0 && v.a * v.b === 100 },
  ],
};

export const labPartialRoot: LabDefinition = {
  kind: "partial-root",
  title: "Labor: Die größte Quadratzahl abspalten",
  intro:
    "Ziehe n auf der Skala. Das Labor zerlegt n = k² · m mit der größten Quadratzahl k² und zeigt √n = k · √m.",
  params: [range("n", "Radikand n", 2, 200, 20, 1)],
  readouts: [
    { key: "k", label: "Faktor k vor der Wurzel", digits: 0, emphasis: true, compute: (v) => sqrtParts(v.n).outside },
    { key: "m", label: "Restradikand m", digits: 0, compute: (v) => sqrtParts(v.n).inside },
    { key: "dec", label: "√n", digits: 4, compute: (v) => Math.sqrt(v.n) },
  ],
  goals: [
    { id: "sechs", text: "Finde ein n zwischen 100 und 200, das sich als 6 · √m mit m > 1 schreiben lässt.", check: (v) => v.n > 100 && sqrtParts(v.n).outside === 6 && sqrtParts(v.n).inside > 1 },
    { id: "nichts", text: "Finde ein n > 100, das keine Primzahl ist und bei dem trotzdem nichts radiziert werden kann.", check: (v) => v.n > 100 && !isPrime(v.n) && sqrtParts(v.n).outside === 1 },
    { id: "fuenfwurzeldrei", text: "Stelle n so ein, dass √n = 5 · √3 herauskommt.", check: (v) => v.n === 75 },
  ],
};

export const labRootSum: LabDefinition = {
  kind: "root-sum",
  title: "Labor: Das Quadrat über √a + √b",
  intro:
    "Das große Quadrat hat die Seite √a + √b. Es besteht aus den Quadraten a und b und zwei Rechtecken mit je √(a · b). Darum ist (√a + √b)² = a + b + 2√(ab) und nicht a + b.",
  params: [
    range("a", "Radikand a", 1, 16, 2, 1),
    range("b", "Radikand b", 1, 16, 3, 1),
  ],
  readouts: [
    { key: "square", label: "(√a + √b)²", digits: 3, emphasis: true, compute: (v) => (Math.sqrt(v.a) + Math.sqrt(v.b)) ** 2 },
    { key: "mixed", label: "Mischterm 2√(ab)", digits: 3, compute: (v) => 2 * Math.sqrt(v.a * v.b) },
  ],
  goals: [
    { id: "ganz", text: "Finde Nicht-Quadratzahlen a ≠ b, bei denen (√a + √b)² eine natürliche Zahl ist.", check: (v) => v.a !== v.b && !isSquare(v.a) && !isSquare(v.b) && isSquare(v.a * v.b) },
    { id: "zwoelf", text: "Mache den Mischterm 2√(ab) genau 12.", check: (v) => v.a * v.b === 36 },
    { id: "fuenf", text: "Erreiche (√a + √b)² = 25 mit a ≠ b.", check: (v) => v.a !== v.b && Math.abs(Math.sqrt(v.a) + Math.sqrt(v.b) - 5) < 1e-9 },
  ],
};

export const labRationalize: LabDefinition = {
  kind: "rationalize",
  title: "Labor: Mit √b erweitern",
  intro:
    "Der Bruch a/√b wird mit √b erweitert: a/√b = a · √b / b. Der Wert bleibt gleich, aber im Nenner steht jetzt die rationale Zahl b.",
  params: [
    range("a", "Zähler a", 1, 12, 1, 1),
    range("b", "Radikand b", 2, 12, 2, 1),
  ],
  readouts: [
    { key: "val", label: "Wert a/√b", digits: 4, emphasis: true, compute: (v) => v.a / Math.sqrt(v.b) },
    { key: "coef", label: "Faktor a/b vor √b", digits: 3, compute: (v) => v.a / v.b },
  ],
  goals: [
    { id: "zweiwurzeldrei", text: "Erzeuge das Ergebnis 2 · √3.", check: (v) => Math.abs(v.a / Math.sqrt(v.b) - 2 * Math.sqrt(3)) < 1e-9 },
    { id: "drei", text: "Wähle für b eine Quadratzahl größer als 1 und erreiche a/√b = 3.", check: (v) => isSquare(v.b) && Math.abs(v.a / Math.sqrt(v.b) - 3) < 1e-9 },
    { id: "gleich", text: "Finde einen Bruch, bei dem nach dem Erweitern genau √b übrig bleibt.", check: (v) => v.a === v.b },
  ],
};

// ─── Aufgaben LB 1 ──────────────────────────────────────────────────────────

const exRootValue: ExerciseGenerator = {
  id: "qw-wurzel-wert",
  make(rng, level) {
    if (level === 1) {
      const k = rng.int(11, 25);
      const a = k * k;
      return task(
        1,
        `Berechne ohne Taschenrechner ${R(a)}.`,
        "",
        [intField(`${R(a)} =`, k, [
          { value: a / 2, hint: "Die Wurzel ist nicht die Hälfte des Radikanden: Gesucht ist die Zahl, deren Quadrat den Radikanden ergibt." },
          { value: -k, hint: "Die Quadratwurzel ist nie negativ." },
        ])],
        `${R("a")} ist die nicht negative Zahl, deren Quadrat a ergibt. Probiere Quadratzahlen in der Nähe.`,
        `${fmt(k, 0)}² = ${fmt(a, 0)}, und ${fmt(k, 0)} ist nicht negativ.`,
        `Also ist ${R(a)} = <strong>${fmt(k, 0)}</strong>.`,
        { a, k },
      );
    }
    const k = rng.pick([12, 13, 14, 15, 16, 17, 18, 19, 21, 23, 25]) / 10;
    const a = Number((k * k).toFixed(4));
    return task(
      2,
      "",
      `Ein quadratisches Blumenbeet hat den Flächeninhalt ${fmt(a, 4)} m². Wie lang ist eine Seite des Beets?`,
      [numberField("Seitenlänge s =", k, "m", 1, {
        slips: [
          { value: a / 4, hint: "Der Flächeninhalt geteilt durch 4 ergibt nicht die Seite; gesucht ist s mit s² = A." },
          { value: a / 2, hint: "Halbieren ist kein Wurzelziehen: Prüfe dein Ergebnis durch Quadrieren." },
        ],
      })],
      "",
      `Für ein Quadrat gilt A = s², also s = ${R("A")}.`,
      `s = ${R(fmt(a, 4))} = ${fmt(k, 1)}, denn ${fmt(k, 1)}² = ${fmt(a, 4)}. Die Seite ist <strong>${fmt(k, 1)} m</strong> lang.`,
      { a, k },
    );
  },
};

const exRootEstimate: ExerciseGenerator = {
  id: "qw-naeherung",
  make(rng, level) {
    let a = rng.int(level === 1 ? 20 : 120, level === 1 ? 140 : 380);
    while (isSquare(a)) a += 1;
    const [lo, hi] = sqrtBounds(a);
    if (level === 1) {
      return task(
        1,
        `Zwischen welchen zwei aufeinanderfolgenden natürlichen Zahlen liegt ${R(a)}?`,
        "",
        [
          intField("untere Zahl", lo, [{ value: hi, hint: "Die untere Zahl hat ein Quadrat, das kleiner ist als der Radikand." }]),
          intField("obere Zahl", hi),
        ],
        `Suche die Quadratzahlen direkt unter und über ${fmt(a, 0)}.`,
        `${fmt(lo, 0)}² = ${fmt(lo * lo, 0)} < ${fmt(a, 0)} < ${fmt(hi * hi, 0)} = ${fmt(hi, 0)}².`,
        `Also gilt <strong>${fmt(lo, 0)} < ${R(a)} < ${fmt(hi, 0)}</strong>.`,
        { a, lo, hi },
      );
    }
    const s = Math.sqrt(a);
    return task(
      2,
      "",
      `Ein quadratischer Bauplatz hat ${fmt(a, 0)} m². Zwischen welchen ganzen Meterzahlen liegt seine Seitenlänge? Gib die Seitenlänge außerdem auf eine Nachkommastelle gerundet an.`,
      [
        intField("Seite liegt über (m)", lo, [{ value: hi, hint: "Die untere Grenze ist die größere natürliche Zahl, deren Quadrat noch unter dem Flächeninhalt liegt." }]),
        numberField("Seitenlänge ≈", s, "m", 1),
      ],
      "",
      `${fmt(lo, 0)}² = ${fmt(lo * lo, 0)} und ${fmt(hi, 0)}² = ${fmt(hi * hi, 0)}: Die Seite liegt zwischen ${fmt(lo, 0)} m und ${fmt(hi, 0)} m.`,
      `Genauer: ${R(a)} ≈ ${fmt(s, 3)}, gerundet <strong>${fmt(s, 1)} m</strong> (zwischen ${fmt(lo, 0)} m und ${fmt(hi, 0)} m).`,
      { a, lo, hi },
    );
  },
};

const exAbsValue: ExerciseGenerator = {
  id: "qw-betrag-wert",
  make(rng, level) {
    if (level === 1) {
      const k = rng.int(3, 15);
      return task(
        1,
        `Berechne ${R(`(${MINUS}${k})²`)}.`,
        "",
        [intField("Ergebnis", k, [{ value: -k, hint: "Eine Quadratwurzel ist nie negativ: √(a²) = |a|." }])],
        `Rechne zuerst das Quadrat unter der Wurzel aus: (${MINUS}${k})² = ${k * k}.`,
        `${R(`(${MINUS}${k})²`)} = ${R(k * k)}.`,
        `${R(k * k)} = <strong>${k}</strong> = |${MINUS}${k}|.`,
        { k },
      );
    }
    const a = rng.int(1, 6);
    const b = a + rng.int(2, 7);
    const d = b - a;
    return task(
      2,
      "",
      `Lisa behauptet: „${R("(a − b)²")} = a − b gilt immer.“ Prüfe die Behauptung für a = ${a} und b = ${b}: Berechne beide Seiten und entscheide.`,
      [
        intField(`${R("(a − b)²")} =`, d, [{ value: -d, hint: "Unter der Wurzel steht ein Quadrat, das Ergebnis ist also nicht negativ." }]),
        intField("a − b =", -d),
        choiceField("Gilt Lisas Aussage für alle a, b?", ["Nein, richtig ist √((a − b)²) = |a − b|.", "Ja, Wurzel und Quadrat heben sich immer auf."], 0),
      ],
      "",
      `${R(`(${a} ${MINUS} ${b})²`)} = ${R(`(${MINUS}${d})²`)} = ${R(d * d)} = ${d}, aber a − b = ${MINUS}${d}.`,
      `Die Seiten sind verschieden: <strong>${R("(a − b)²")} = |a − b|</strong>, Lisas Aussage stimmt nur für a ≥ b.`,
      { a, b },
    );
  },
};

const exAbsTerm: ExerciseGenerator = {
  id: "qw-betrag-term",
  make(rng, level) {
    if (level === 1) {
      const k = rng.int(2, 9);
      const x = -rng.int(1, 6);
      return task(
        1,
        `Vereinfache ${R(`${k * k}x²`)} so, dass der Term für alle x stimmt, und berechne seinen Wert für x = ${MINUS}${-x}.`,
        "",
        [
          choiceField("Vereinfachter Term", [`${k}|x|`, `${k}x`, `${k * k}|x|`], 0),
          intField("Wert für x =", k * -x, [{ value: k * x, hint: "Für negative x ist √(x²) = −x, also positiv." }]),
        ],
        `${R("a² · b²")} = |a · b|: Ziehe aus ${k * k} und x² einzeln die Wurzel.`,
        `${R(`${k * k}x²`)} = ${R(`(${k}x)²`)} = |${k}x| = ${k}|x|.`,
        `Für x = ${MINUS}${-x}: ${k} · |${MINUS}${-x}| = <strong>${k * -x}</strong>.`,
        { k, x },
      );
    }
    const c = rng.int(2, 7);
    const x = rng.int(-3, c - 1);
    const val = Math.abs(x - c);
    return task(
      2,
      "",
      `Vereinfache ${R(`x² − ${2 * c}x + ${c * c}`)} mithilfe einer binomischen Formel und berechne den Wert für x = ${fmt(x, 0)}.`,
      [
        choiceField("Vereinfachter Term", [`|x − ${c}|`, `x − ${c}`, `x + ${c}`], 0),
        intField("Wert", val, [{ value: x - c, hint: "Der Wurzelwert kann nicht negativ sein: Setze in den Betrag ein." }]),
      ],
      "",
      `x² − ${2 * c}x + ${c * c} = (x − ${c})², also ${R(`(x − ${c})²`)} = |x − ${c}|.`,
      `Für x = ${fmt(x, 0)}: |${fmt(x, 0)} − ${c}| = |${fmt(x - c, 0)}| = <strong>${val}</strong>.`,
      { c, x },
    );
  },
};

const exNumberSets: ExerciseGenerator = {
  id: "qw-zahlbereich",
  make(rng, level) {
    if (level === 1) {
      const cases: Array<[string, boolean, string]> = [
        [R(rng.pick([2, 3, 5, 6, 7, 8, 10, 11, 12])), false, "Der Radikand ist keine Quadratzahl, also ist die Wurzel irrational."],
        [R(rng.pick([36, 49, 64, 81, 121, 144])), true, "Der Radikand ist eine Quadratzahl, die Wurzel ist eine natürliche Zahl."],
        ["0,3̅ (Periode 3)", true, "Periodische Dezimalbrüche sind Brüche: 0,3̅ = 1/3."],
        ["π", false, "π ist nicht periodisch und kein Bruch; π ist irrational."],
        [R(frac(rng.pick([9, 25, 49]), rng.pick([4, 16, 64]))), true, "Zähler und Nenner sind Quadratzahlen, die Wurzel ist ein Bruch."],
      ];
      const [num, rational, why] = rng.pick(cases);
      return task(
        1,
        `Ist die Zahl ${num} rational oder irrational?`,
        "",
        [choiceField("Die Zahl ist …", rational ? ["rational", "irrational"] : ["irrational", "rational"], 0)],
        "Rational sind alle Brüche, also auch abbrechende und periodische Dezimalbrüche.",
        why,
        `Die Zahl ist <strong>${rational ? "rational" : "irrational"}</strong>.`,
        { rational: rational ? 1 : 0 },
      );
    }
    const cases: Array<[string, number, string]> = [
      [`${MINUS}${R(rng.pick([16, 25, 36]))}`, 1, "Das Ergebnis ist eine negative ganze Zahl."],
      [R(rng.pick(["2,25", "6,25", "0,36"])), 2, "Das Ergebnis ist ein abbrechender Dezimalbruch."],
      [R(rng.pick([12, 18, 20, 27])), 3, "Der Radikand ist keine Quadratzahl, die Zahl ist irrational."],
      [R(rng.pick([81, 100, 169])), 0, "Das Ergebnis ist eine natürliche Zahl."],
    ];
    const [num, idx, why] = rng.pick(cases);
    const sets = ["ℕ", "ℤ", "ℚ", "ℝ"];
    const options = [sets[idx], ...sets.filter((_, i) => i !== idx)];
    return task(
      2,
      "",
      `Gib den kleinsten der Zahlbereiche ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ an, der die Zahl ${num} enthält.`,
      [choiceField("Kleinster Zahlbereich", options, 0)],
      "",
      why,
      `Der kleinste Zahlbereich ist <strong>${sets[idx]}</strong>.`,
      { idx },
    );
  },
};

const exProofStep: ExerciseGenerator = {
  id: "qw-beweis-schritt",
  make(rng, level) {
    if (level === 1) {
      const step = rng.int(0, 2);
      const questions = [
        ["Im Beweis wird angenommen: √2 = p/q, vollständig gekürzt. Was folgt durch Quadrieren und Umformen?", ["p² = 2q²", "p = 2q", "p² = q²"]],
        ["Aus p² = 2q² folgt, dass p² gerade ist. Was folgt daraus für p?", ["p ist gerade, denn das Quadrat einer ungeraden Zahl ist ungerade.", "p ist ungerade.", "p ist durch 4 teilbar."]],
        ["Am Ende zeigt sich: p und q sind beide gerade. Warum ist das ein Widerspruch?", ["Der Bruch p/q war als vollständig gekürzt angenommen.", "Gerade Zahlen haben keine Wurzel.", "q darf nie gerade sein."]],
      ] as const;
      const [q, opts] = questions[step];
      return task(
        1,
        q,
        "",
        [choiceField("Antwort", [...opts], 0)],
        "Indirekter Beweis: Annahme des Gegenteils, dann folgerichtig schließen, bis ein Widerspruch entsteht.",
        "Jeder Schritt folgt aus dem vorigen; der Widerspruch widerlegt die Annahme.",
        `Richtig ist: <strong>${opts[0]}</strong>`,
        { step },
      );
    }
    const n = rng.pick([3, 5, 7]);
    const ask = rng.int(0, 1);
    const q =
      ask === 0
        ? `Übertrage den Beweis auf √${n}: Aus der Annahme √${n} = p/q (vollständig gekürzt) folgt p² = ${n}q². Was schließt du daraus über p?`
        : `Im Beweis für √${n} erhält man p = ${n}r und daraus ${n * n}r² = ${n}q². Was folgt für q?`;
    const opts =
      ask === 0
        ? [`p² ist durch ${n} teilbar, also auch p, weil ${n} eine Primzahl ist.`, "p ist gerade.", `p ist nicht durch ${n} teilbar.`]
        : [`q² = ${n}r², also ist auch q durch ${n} teilbar: Widerspruch zum Kürzen.`, "q ist eine Quadratzahl.", "q = r, also ist der Bruch kürzbar."];
    return task(
      2,
      "",
      q,
      [choiceField("Schluss", opts, 0)],
      "",
      `Für die Primzahl ${n} gilt: Teilt ${n} ein Quadrat, so teilt ${n} schon die Zahl selbst.`,
      `<strong>${opts[0]}</strong>`,
      { n, ask },
    );
  },
};

const exHeronStep: ExerciseGenerator = {
  id: "qw-heron-schritt",
  make(rng, level) {
    let a = rng.int(level === 1 ? 5 : 20, level === 1 ? 30 : 90);
    while (isSquare(a)) a += 1;
    const x0 = sqrtBounds(a)[level === 1 ? 0 : 1];
    const seq = heronSequence(a, x0, 2);
    if (level === 1) {
      return task(
        1,
        `Berechne mit dem Heron-Verfahren für a = ${a} und den Startwert x₀ = ${x0} den Wert x₁ (vier Nachkommastellen).`,
        "",
        [numberField("x₁ =", seq[1], "", 4, {
          tolerance: 1e-5,
          slips: near([
            { value: x0 + a / x0, hint: "Vergiss nicht, durch 2 zu teilen: x₁ ist der Mittelwert von x₀ und a/x₀." },
            { value: a / x0, hint: "a/x₀ ist nur die zweite Rechteckseite; x₁ ist der Mittelwert beider Seiten." },
          ], seq[1]),
        })],
        `x₁ = (x₀ + a/x₀) : 2`,
        `x₁ = (${x0} + ${a}/${x0}) : 2 = (${x0} + ${fmt(a / x0, 4)}) : 2.`,
        `x₁ = <strong>${fmt(seq[1], 4)}</strong>.`,
        { a, x0 },
      );
    }
    return task(
      2,
      "",
      `Ein Programm nähert ${R(a)} mit dem Heron-Verfahren an und startet mit x₀ = ${x0}. Welchen Wert liefert es nach zwei Schritten (x₂, vier Nachkommastellen)?`,
      [numberField("x₂ =", seq[2], "", 4, {
        tolerance: 1e-5,
        slips: near([{ value: seq[1], hint: "Das ist erst x₁. Setze x₁ noch einmal in die Formel ein." }], seq[2]),
      })],
      "",
      `x₁ = (${x0} + ${a}/${x0}) : 2 = ${fmt(seq[1], 4)}.`,
      `x₂ = (${fmt(seq[1], 4)} + ${a}/${fmt(seq[1], 4)}) : 2 = <strong>${fmt(seq[2], 4)}</strong> (zum Vergleich: ${R(a)} ≈ ${fmt(Math.sqrt(a), 4)}).`,
      { a, x0 },
    );
  },
};

const exHeronSheet: ExerciseGenerator = {
  id: "qw-heron-tabelle",
  make(rng, level) {
    let a = rng.int(3, 60);
    while (isSquare(a)) a += 1;
    const x0 = rng.int(1, 4);
    const seq = heronSequence(a, x0, 3);
    if (level === 1) {
      return task(
        1,
        `In einer Tabellenkalkulation steht in B1 der Radikand ${a} und in A2 der Startwert ${x0}. Welche Formel gehört in A3, damit man sie für die weiteren Heron-Schritte nach unten ziehen kann? Welcher Wert erscheint in A3?`,
        "",
        [
          choiceField("Formel in A3", ["=(A2+$B$1/A2)/2", "=(A2+B1/A2)/2", "=A2+$B$1/A2/2"], 0),
          numberField("Wert in A3 =", seq[1], "", 4, { tolerance: 1e-5 }),
        ],
        "Der Radikand steht fest in B1 (absoluter Bezug), der vorige Wert wandert mit (relativer Bezug).",
        `A3 berechnet (${x0} + ${a}/${x0}) : 2.`,
        `Formel <strong>=(A2+$B$1/A2)/2</strong>, Wert <strong>${fmt(seq[1], 4)}</strong>.`,
        { a, x0 },
      );
    }
    return task(
      2,
      "",
      `In B1 steht ${a}, in A2 der Startwert ${x0}. Die Formel =(A2+$B$1/A2)/2 in A3 wird bis A5 nach unten gezogen. Welcher Wert steht in A5 (vier Nachkommastellen), und warum braucht der Bezug auf B1 die $-Zeichen?`,
      [
        numberField("Wert in A5 =", seq[3], "", 4, {
          tolerance: 1e-5,
          slips: near([{ value: seq[2], hint: "A4 enthält x₂; in A5 steht erst x₃." }], seq[3]),
        }),
        choiceField("Grund für $B$1", ["Beim Herunterziehen bliebe sonst der Radikand nicht in B1 stehen, der Bezug würde verrutschen.", "Ohne $ würde das Programm auf ganze Zahlen runden.", "Die $-Zeichen machen das Ergebnis genauer."], 0),
      ],
      "",
      `A3 = x₁ = ${fmt(seq[1], 4)}, A4 = x₂ = ${fmt(seq[2], 4)}.`,
      `A5 = x₃ = <strong>${fmt(seq[3], 4)}</strong>; der absolute Bezug hält den Radikanden fest.`,
      { a, x0 },
    );
  },
};

const productPairs: Array<[number, number]> = [
  [2, 8], [2, 18], [3, 12], [3, 27], [5, 20], [2, 32], [6, 24], [5, 45], [7, 28], [3, 48], [2, 50], [6, 54],
];

const exProduct: ExerciseGenerator = {
  id: "qw-produkt",
  make(rng, level) {
    const [a, b] = rng.pick(productPairs);
    const p = Math.sqrt(a * b);
    return task(
      level,
      `Berechne ohne Taschenrechner ${R(a)} · ${R(b)}.`,
      `Ein Rechteck hat die Seitenlängen ${R(a)} cm und ${R(b)} cm. Berechne seinen Flächeninhalt exakt.`,
      [numberField(level === 1 ? "Ergebnis" : "A =", p, level === 1 ? "" : "cm²", 0, {
        slips: [
          { value: a * b, hint: "Nach dem Zusammenfassen musst du aus dem Produkt der Radikanden noch die Wurzel ziehen." },
          { value: Math.sqrt(a + b), hint: "√a · √b = √(a · b): Die Radikanden werden multipliziert, nicht addiert." },
        ],
      })],
      `${R("a")} · ${R("b")} = ${R("a · b")} für a, b ≥ 0.`,
      `${R(a)} · ${R(b)} = ${R(`${a} · ${b}`)} = ${R(a * b)}.`,
      `${R(a * b)} = <strong>${fmt(p, 0)}${level === 1 ? "" : " cm²"}</strong>.`,
      { a, b },
    );
  },
};

const exQuotient: ExerciseGenerator = {
  id: "qw-quotient",
  make(rng, level) {
    if (level === 1) {
      const q = rng.int(2, 9);
      const b = rng.pick([2, 3, 5, 6, 7]);
      const a = q * q * b;
      return task(
        1,
        `Berechne ohne Taschenrechner ${R(a)} : ${R(b)}.`,
        "",
        [intField("Ergebnis", q, [{ value: q * q, hint: "Aus dem Quotienten der Radikanden musst du noch die Wurzel ziehen." }])],
        `${R("a")} : ${R("b")} = ${R("a : b")} für a ≥ 0 und b > 0.`,
        `${R(a)} : ${R(b)} = ${R(`${a} : ${b}`)} = ${R(q * q)}.`,
        `Ergebnis: <strong>${q}</strong>.`,
        { a, b },
      );
    }
    const k = rng.int(2, 6);
    const m = rng.pick([2, 3, 5]);
    const x = rng.int(2, 6);
    return task(
      2,
      "",
      `Vereinfache für x > 0 den Term ${R(`${k * k * m}x³`)} : ${R(`${m}x`)} und berechne den Wert für x = ${x}.`,
      [
        choiceField("Vereinfachter Term", [`${k}x`, `${k * k}x`, `${k}x²`], 0),
        intField("Wert", k * x, [{ value: k * k * x, hint: "Vergiss nicht, aus k² die Wurzel zu ziehen." }]),
      ],
      "",
      `${R(`${k * k * m}x³`)} : ${R(`${m}x`)} = ${R(`${k * k}x²`)} = ${k}x, weil x > 0.`,
      `Für x = ${x}: <strong>${k * x}</strong> (Term ${k}x).`,
      { k, m, x },
    );
  },
};

const partialRadicands = [8, 12, 18, 20, 24, 27, 28, 32, 45, 48, 50, 54, 63, 72, 75, 80, 98, 108, 125, 147, 162, 175, 200];

const exPartialNumber: ExerciseGenerator = {
  id: "qw-radizieren-zahl",
  make(rng, level) {
    const n = rng.pick(partialRadicands);
    const { outside: k, inside: m } = sqrtParts(n);
    if (level === 1) {
      return task(
        1,
        `Radiziere teilweise: Schreibe ${R(n)} in der Form k · ${R("m")} mit möglichst kleinem m.`,
        "",
        [
          intField("k =", k),
          intField("m =", m, near([{ value: n / 4, hint: "Spalte die größte Quadratzahl ab, nicht nur 4." }], m)),
        ],
        `Zerlege ${n} in die größte Quadratzahl mal einen Rest: ${n} = k² · m.`,
        `${n} = ${k * k} · ${m}, also ${R(n)} = ${R(k * k)} · ${R(m)}.`,
        `${R(n)} = <strong>${k} · ${R(m)}</strong>.`,
        { n, k, m },
      );
    }
    return task(
      2,
      "",
      `Der Taschenrechner zeigt für ${R(n)} die Ausgabe ${k}${R(m)}. Welche Quadratzahl hat er abgespalten? Prüfe außerdem mit dem Dezimalwert (zwei Nachkommastellen).`,
      [
        intField("abgespaltene Quadratzahl", k * k, [{ value: k, hint: "Gefragt ist die Quadratzahl k², nicht k." }]),
        numberField(`${k}${R(m)} ≈`, Math.sqrt(n), "", 2),
      ],
      "",
      `${n} = ${k * k} · ${m}, und ${R(k * k)} = ${k}.`,
      `Quadratzahl <strong>${k * k}</strong>; ${k} · ${R(m)} ≈ <strong>${fmt(Math.sqrt(n), 2)}</strong> = ${R(n)}.`,
      { n, k, m },
    );
  },
};

const exPartialVariable: ExerciseGenerator = {
  id: "qw-radizieren-variable",
  make(rng, level) {
    if (level === 1) {
      const k = rng.int(2, 5);
      const m = rng.pick([2, 3, 5]);
      const x = -rng.int(1, 4);
      const val = k * -x * Math.sqrt(m);
      return task(
        1,
        `Radiziere teilweise: ${R(`${k * k * m}x²`)} für beliebige x. Berechne den Wert für x = ${MINUS}${-x} (zwei Nachkommastellen).`,
        "",
        [
          choiceField("Ergebnis", [`${k}|x|${P(m)}`, `${k}x${P(m)}`, `${k * k}|x|${P(m)}`], 0),
          numberField("Wert ≈", val, "", 2, { slips: [{ value: -val, hint: "Für negative x ist √(x²) = |x| positiv." }] }),
        ],
        `${R(`${k * k * m}x²`)} = ${R(`${k * k}`)} · ${R("x²")} · ${R(m)}, und ${R("x²")} = |x|.`,
        `${R(`${k * k * m}x²`)} = ${k}|x|${R(m)}.`,
        `Für x = ${MINUS}${-x}: ${k} · ${-x} · ${R(m)} ≈ <strong>${fmt(val, 2)}</strong>.`,
        { k, m, x },
      );
    }
    const k = rng.int(2, 5);
    const s = rng.int(2, 4);
    const x = s * s;
    return task(
      2,
      "",
      `Vereinfache ${R(`${k * k}x³`)} für x ≥ 0 durch teilweises Radizieren und berechne den Wert für x = ${x}.`,
      [
        choiceField("Ergebnis", [`${k}x${P("x")}`, `${k}x²${P("x")}`, `${k * k}x${P("x")}`], 0),
        intField("Wert", k * x * s, [{ value: k * k * x * s, hint: `Aus ${k * k} wird beim Radizieren ${k}.` }]),
      ],
      "",
      `${R(`${k * k}x³`)} = ${R(`${k * k}x² · x`)} = ${k}x${R("x")} (für x ≥ 0 ist kein Betrag nötig).`,
      `Für x = ${x}: ${k} · ${x} · ${s} = <strong>${k * x * s}</strong>.`,
      { k, x },
    );
  },
};

const exCombine: ExerciseGenerator = {
  id: "qw-zusammenfassen",
  make(rng, level) {
    const m = rng.pick([2, 3, 5, 6, 7]);
    if (level === 1) {
      const p = rng.int(2, 9);
      const q = rng.int(1, 8);
      const r = rng.int(1, p + q - 1);
      const c = p + q - r;
      return task(
        1,
        `Fasse zusammen: ${p}${R(m)} + ${coefficient(q, 0)}${R(m)} − ${coefficient(r, 0)}${R(m)} = ? · ${R(m)}`,
        "",
        [intField(`Faktor vor ${R(m)}`, c, [{ value: p + q + r, hint: "Der letzte Summand wird subtrahiert." }])],
        `Gleichartige Wurzeln fasst man wie gleichartige Terme zusammen: Distributivgesetz.`,
        `(${p} + ${q} − ${r}) · ${R(m)}.`,
        `= <strong>${coefficient(c, 0)}${R(m)}</strong>.`,
        { p, q, r, m },
      );
    }
    const [k1, k2, k3] = [rng.int(1, 3), rng.int(2, 4), rng.int(3, 5)];
    const c = k1 + k2 + k3;
    return task(
      2,
      "",
      `Ein Zaun besteht aus drei geraden Stücken der Längen ${R(k1 * k1 * m)} m, ${R(k2 * k2 * m)} m und ${R(k3 * k3 * m)} m. Gib die Gesamtlänge exakt als Vielfaches von ${R(m)} an und runde sie auf zwei Nachkommastellen.`,
      [
        intField(`Faktor vor ${R(m)}`, c),
        numberField("Gesamtlänge ≈", c * Math.sqrt(m), "m", 2),
      ],
      "",
      `${[k1, k2, k3].filter((k) => k > 1).map((k) => `${R(k * k * m)} = ${k}${R(m)}`).join(", ")}${k1 === 1 ? `; ${R(m)} bleibt` : ""}.`,
      `Gesamtlänge ${c}${R(m)} m ≈ <strong>${fmt(c * Math.sqrt(m), 2)} m</strong>.`,
      { k1, k2, k3, m },
    );
  },
};

const exBinomialRoot: ExerciseGenerator = {
  id: "qw-binom-wurzel",
  make(rng, level) {
    const [a, b] = rng.pick(productPairs.filter(([p, q]) => p + q < 70));
    const mixed = 2 * Math.sqrt(a * b);
    if (level === 1) {
      return task(
        1,
        `Berechne mit der ersten binomischen Formel (${R(a)} + ${R(b)})².`,
        "",
        [intField("Ergebnis", a + b + mixed, [{ value: a + b, hint: "Der Mischterm 2 · √a · √b fehlt: (u + v)² = u² + 2uv + v²." }])],
        `(u + v)² = u² + 2uv + v² mit u = ${R(a)} und v = ${R(b)}.`,
        `= ${a} + 2 · ${R(a * b)} + ${b} = ${a} + ${fmt(mixed, 0)} + ${b}.`,
        `= <strong>${fmt(a + b + mixed, 0)}</strong>.`,
        { a, b },
      );
    }
    return task(
      2,
      "",
      `Tim rechnet (${R(b)} − ${R(a)})² = ${b} − ${a} = ${b - a}. Berechne den richtigen Wert und benenne Tims Fehler.`,
      [
        intField("Richtiger Wert", a + b - mixed, [{ value: b - a, hint: "Das ist Tims Ergebnis. Nutze die zweite binomische Formel." }]),
        choiceField("Tims Fehler", ["Er hat die zweite binomische Formel nicht verwendet: Mischterm und Plus fehlen.", "Er hätte die Radikanden multiplizieren müssen.", "Er hat richtig gerechnet."], 0),
      ],
      "",
      `(u − v)² = u² − 2uv + v²: ${b} − 2 · ${R(a * b)} + ${a} = ${b} − ${fmt(mixed, 0)} + ${a}.`,
      `Richtig ist <strong>${fmt(a + b - mixed, 0)}</strong>; Tim hat die binomische Formel vergessen.`,
      { a, b },
    );
  },
};

const exRationalSimple: ExerciseGenerator = {
  id: "qw-nenner-einfach",
  make(rng, level) {
    const b = rng.pick([2, 3, 5, 6, 7, 10]);
    const k = rng.int(2, 7);
    const a = k * b;
    return task(
      level,
      `Mache den Nenner rational und vereinfache: ${frac(a, R(b))} = ? · ${R(b)}`,
      `Der Taschenrechner zeigt für ${frac(a, R(b))} die Ausgabe ${k}${R(b)}. Rechne nach, indem du mit ${R(b)} erweiterst, und gib den Dezimalwert auf zwei Nachkommastellen an.`,
      [
        intField(`Faktor vor ${R(b)}`, k, [{ value: a, hint: "Nach dem Erweitern steht b im Nenner: Kürze noch." }]),
        numberField("Dezimalwert ≈", k * Math.sqrt(b), "", 2),
      ],
      `Erweitere mit ${R(b)}: ${frac("a", R("b"))} = ${frac(`a · ${R("b")}`, "b")}.`,
      `${frac(a, R(b))} = ${frac(`${a} · ${R(b)}`, b)} = ${k}${R(b)}.`,
      `Ergebnis <strong>${k}${R(b)}</strong> ≈ <strong>${fmt(k * Math.sqrt(b), 2)}</strong>.`,
      { a, b, k },
    );
  },
};

const exRationalBinomial: ExerciseGenerator = {
  id: "qw-nenner-binom",
  make(rng, level) {
    if (level === 1) {
      const q = rng.pick([2, 3, 5, 6, 7]);
      const p = q + 1;
      return task(
        1,
        `Mache den Nenner von ${frac(1, `${R(p)} − ${R(q)}`)} rational. Mit welchem Term erweiterst du, welche Zahl steht danach im Nenner, und welcher Wert ergibt sich (zwei Nachkommastellen)?`,
        "",
        [
          choiceField("Erweitern mit", [`${P(p)} + ${P(q)}`, `${P(p)} − ${P(q)}`, `${P(p)}`], 0),
          intField("neuer Nenner", p - q, [{ value: p + q, hint: "(√p − √q)(√p + √q) = p − q nach der dritten binomischen Formel." }]),
          numberField("Wert ≈", Math.sqrt(p) + Math.sqrt(q), "", 2),
        ],
        "Dritte binomische Formel: (u − v)(u + v) = u² − v².",
        `${frac(`${R(p)} + ${R(q)}`, `${p} − ${q}`)} = ${R(p)} + ${R(q)}.`,
        `Nenner <strong>${p - q}</strong>, Wert ≈ <strong>${fmt(Math.sqrt(p) + Math.sqrt(q), 2)}</strong>.`,
        { p, q },
      );
    }
    const q = rng.pick([2, 3, 5]);
    const p = q + rng.pick([2, 4, 6]);
    const c = p - q;
    return task(
      2,
      "",
      `Bringe ${frac(c, `${R(p)} + ${R(q)}`)} auf eine Form ohne Wurzel im Nenner und gib den Wert auf zwei Nachkommastellen an.`,
      [
        choiceField("Ergebnis", [`${P(p)} − ${P(q)}`, `${P(p)} + ${P(q)}`, `${c}(${P(p)} − ${P(q)})`], 0),
        numberField("Wert ≈", Math.sqrt(p) - Math.sqrt(q), "", 2),
      ],
      "",
      `Mit ${R(p)} − ${R(q)} erweitern: Nenner (${R(p)} + ${R(q)})(${R(p)} − ${R(q)}) = ${p} − ${q} = ${c}.`,
      `${frac(`${c}(${R(p)} − ${R(q)})`, c)} = <strong>${R(p)} − ${R(q)}</strong> ≈ <strong>${fmt(Math.sqrt(p) - Math.sqrt(q), 2)}</strong>.`,
      { p, q },
    );
  },
};

// ─── Lektionen LB 1 ─────────────────────────────────────────────────────────

export const STAGE_1_DRAFTS: LessonDraft[] = [
  {
    id: "qw-1-definition",
    section: "1",
    title: "Die Quadratwurzel: Definition und Näherung",
    subtitle: "Was √a bedeutet, und wie du √a im Kopf eingrenzt",
    whyItMatters: "Ob Seitenlänge eines Quadrats oder Lösung von x² = 30: Immer wieder brauchst du die Zahl, deren Quadrat gegeben ist.",
    explanationHtml: `<p>Für eine Zahl a ≥ 0 ist die <strong>Quadratwurzel</strong> ${R("a")} die <strong>nicht negative</strong> Zahl, deren Quadrat a ergibt. Die Zahl a unter dem Wurzelzeichen heißt <strong>Radikand</strong>.</p>
<p>So ist ${R(49)} = 7, denn 7² = 49 und 7 ≥ 0. Auch (−7)² = 49, aber −7 ist negativ und darum nicht die Wurzel. Aus negativen Zahlen kann man keine Quadratwurzel ziehen, denn kein Quadrat ist negativ.</p>
<p>Liegt der Radikand zwischen zwei Quadratzahlen, liegt die Wurzel zwischen den zugehörigen natürlichen Zahlen. So grenzt du Wurzeln im Kopf ein.</p>
<div class="example"><strong>Beispiele:</strong> ${R(144)} = 12; ${R("0,25")} = 0,5; ${R(frac(9, 16))} = ${frac(3, 4)}.<br>Grobe Näherung: 49 &lt; 50 &lt; 64, also 7 &lt; ${R(50)} &lt; 8. Da 50 sehr nah an 49 liegt, ist ${R(50)} nur wenig größer als 7 (genauer ≈ 7,07).</div>
<div class="merke"><strong>Merke:</strong> ${R("a")} ≥ 0 und (${R("a")})² = a für jedes a ≥ 0. Zum Abschätzen suchst du die Quadratzahlen direkt unter und über dem Radikanden.</div>`,
    formulas: [
      { name: "Quadratwurzel", html: `${R("a")} = b ⇔ b² = a und b ≥ 0`, quantities: "a ≥ 0 Radikand" },
      { name: "Abschätzen", html: `k² ≤ a &lt; (k + 1)² ⇒ k ≤ ${R("a")} &lt; k + 1`, quantities: "k natürliche Zahl" },
    ],
    quiz: Q(
      "Welche Zahl ist √0,09?",
      "0,3",
      "0,03",
      "0,045",
      "0,3² = 0,09. Die Hälfte (0,045) ist kein Wurzelwert, und 0,03² = 0,0009.",
    ),
    lab: labSqrtSquare,
    exercises: [exRootValue, exRootEstimate],
    celebrationMessage: "Du weißt, was eine Quadratwurzel ist, und grenzt sie sicher ein.",
  },
  {
    id: "qw-2-betrag",
    section: "1",
    title: "Wurzel aus einem Quadrat: der Betrag",
    subtitle: "Warum √(x²) = |x| gilt und nicht immer x",
    whyItMatters: "Wer bei √(x²) einfach x schreibt, erhält für negative x ein negatives Ergebnis, obwohl eine Wurzel nie negativ ist.",
    explanationHtml: `<p>Für jede Zahl a gilt <strong>${R("a²")} = |a|</strong>. Der Betrag |a| ist der Abstand von a zur Null und damit nie negativ: |5| = 5 und |−5| = 5.</p>
<p>Vollständig radizierbare Terme vereinfachst du, indem du sie als Quadrat schreibst. Kann der Term unter dem Quadrat negativ werden, steht im Ergebnis ein Betrag. Ist er sicher nicht negativ, entfällt der Betrag.</p>
<div class="example"><strong>Beispiele:</strong> ${R("(−5)²")} = ${R(25)} = 5 = |−5|.<br>${R("9x²")} = ${R("(3x)²")} = 3|x|.<br>${R("x² − 6x + 9")} = ${R("(x − 3)²")} = |x − 3|; für x = 1 ergibt sich |−2| = 2.<br>${R("x⁴")} = ${R("(x²)²")} = x², ohne Betrag, weil x² ≥ 0.</div>
<div class="merke"><strong>Merke:</strong> ${R("a²")} = |a|. Den Betrag darfst du nur weglassen, wenn der Term unter dem Quadrat sicher nicht negativ ist.</div>`,
    formulas: [
      { name: "Wurzel aus einem Quadrat", html: `${R("a²")} = |a|`, quantities: "für jede reelle Zahl a" },
      { name: "Betrag", html: "|a| = a für a ≥ 0, |a| = −a für a &lt; 0", quantities: "Abstand von a zur Null" },
    ],
    quiz: Q(
      "Welcher Term ist für alle x gleich √(16x²)?",
      "4|x|",
      "4x",
      "±4x",
      "√(16x²) = √((4x)²) = |4x| = 4|x|. Für x = −1 ergibt sich 4, nicht −4.",
    ),
    lab: labAbsRoot,
    exercises: [exAbsValue, exAbsTerm],
    celebrationMessage: "Du setzt beim Radizieren von Quadraten den Betrag richtig.",
  },
  {
    id: "qw-3-irrational",
    section: "1",
    title: "√2 ist irrational: indirekter Beweis",
    subtitle: "Annahme, Widerspruch und die Erweiterung zu den reellen Zahlen",
    whyItMatters: "Beweise machen Mathematik sicher: Kein noch so genaues Ausprobieren zeigt, dass √2 kein Bruch ist. Erst der Beweis tut es.",
    explanationHtml: `<p>Beim <strong>indirekten Beweis</strong> nimmt man an, das Gegenteil der Behauptung sei wahr, und schließt folgerichtig weiter, bis ein <strong>Widerspruch</strong> entsteht. Dann war die Annahme falsch, und die Behauptung gilt.</p>
<p><strong>Behauptung:</strong> ${R(2)} ist keine rationale Zahl.<br><strong>Annahme:</strong> ${R(2)} = ${frac("p", "q")} mit natürlichen Zahlen p und q, und der Bruch ist vollständig gekürzt.<br>Quadrieren ergibt 2 = ${frac("p²", "q²")}, also p² = 2q². Damit ist p² gerade, also auch p, denn das Quadrat einer ungeraden Zahl ist ungerade. Mit p = 2r folgt 4r² = 2q², also q² = 2r². Dann ist auch q gerade. p und q sind beide durch 2 teilbar: <strong>Widerspruch</strong> zur Annahme, der Bruch sei vollständig gekürzt.</p>
<p>Brüche sind abbrechende oder periodische Dezimalbrüche. Zahlen wie ${R(2)}, ${R(3)} oder π haben unendlich viele Nachkommastellen ohne Periode: Sie sind <strong>irrational</strong>. Die rationalen und die irrationalen Zahlen bilden zusammen die <strong>reellen Zahlen</strong> ℝ. Erst in ℝ hat jede Strecke eine Maßzahl, etwa die Diagonale eines Quadrats mit Seitenlänge 1. Nach der Überlieferung erschütterte diese Entdeckung schon die Schule der Pythagoreer im antiken Griechenland, die glaubte, alles lasse sich durch Verhältnisse ganzer Zahlen ausdrücken.</p>
<div class="example"><strong>Beispiel:</strong> ${frac(17, 12)} ist ein sehr guter Näherungsbruch: (${frac(17, 12)})² = ${frac(289, 144)} ≈ 2,007. Aber 289 ≠ 288 = 2 · 144. Der Beweis zeigt, dass kein Bruch jemals genau trifft.</div>
<div class="merke"><strong>Merke:</strong> Indirekter Beweis: Annahme des Gegenteils, folgerichtige Schlüsse, Widerspruch. Die Wurzel einer natürlichen Zahl ist entweder natürlich oder irrational. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.</div>`,
    formulas: [
      { name: "Zahlbereiche", html: "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ", quantities: "ℝ: rationale und irrationale Zahlen" },
      { name: "Kern des Beweises", html: `${R(2)} = ${frac("p", "q")} ⇒ p² = 2q²`, quantities: "p, q natürlich, Bruch vollständig gekürzt" },
    ],
    quiz: Q(
      "Womit beginnt der indirekte Beweis, dass √2 irrational ist?",
      "Mit der Annahme, √2 sei ein vollständig gekürzter Bruch p/q.",
      "Mit der Berechnung von √2 auf zehn Nachkommastellen.",
      "Mit der Annahme, √2 sei eine natürliche Zahl.",
      "Man nimmt das Gegenteil der Behauptung an (√2 ist rational) und leitet daraus einen Widerspruch her.",
    ),
    lab: labProofSquares,
    exercises: [exNumberSets, exProofStep],
    celebrationMessage: "Du kannst den indirekten Beweis für √2 nachvollziehen und erklären.",
  },
  {
    id: "qw-4-heron",
    section: "1",
    title: "Das Heron-Verfahren",
    subtitle: "Ein Algorithmus, der Schritt für Schritt √a annähert",
    whyItMatters: "Taschenrechner und Computer brauchen ein Rechenverfahren für Wurzeln. Das Heron-Verfahren ist eines der ältesten und schnellsten.",
    explanationHtml: `<p>Gesucht ist ${R("a")}, also die Seite eines Quadrats mit Flächeninhalt a. Man startet mit einem Rechteck mit Flächeninhalt a und einer Seite x₀; die andere Seite ist dann a/x₀. Als neue Seite nimmt man den <strong>Mittelwert</strong> beider Seiten. Das neue Rechteck ist schon fast ein Quadrat.</p>
<p class="formula-line">x<sub>n+1</sub> = (x<sub>n</sub> + ${frac("a", "x<sub>n</sub>")}) : 2</p>
<p>Das Verfahren ist <strong>iterativ</strong>: Jeder Schritt verwendet das Ergebnis des vorigen Schritts. In einer Tabellenkalkulation steht der Radikand zum Beispiel in B1, der Startwert in A2 und in A3 die Formel <code>=(A2+$B$1/A2)/2</code>, die man nach unten zieht.</p>
<div class="example"><strong>Beispiel:</strong> a = 10, x₀ = 3.<br>x₁ = (3 + 10/3) : 2 ≈ 3,1667<br>x₂ = (3,1667 + 10/3,1667) : 2 ≈ 3,16228<br>${R(10)} ≈ 3,16228: Schon nach zwei Schritten stimmen fünf Nachkommastellen.</div>
<div class="merke"><strong>Merke:</strong> Heron-Verfahren: Mittelwert aus x<sub>n</sub> und a/x<sub>n</sub> bilden und wiederholen. Die Zahl der richtigen Stellen wächst sehr schnell.</div>`,
    formulas: [
      { name: "Heron-Verfahren", html: `x<sub>n+1</sub> = (x<sub>n</sub> + ${frac("a", "x<sub>n</sub>")}) : 2`, quantities: "a Radikand, x₀ Startwert" },
      { name: "Tabellenformel", html: "<code>=(A2+$B$1/A2)/2</code>", quantities: "B1 Radikand (absolut), A2 voriger Wert (relativ)" },
    ],
    quiz: Q(
      "Für a = 20 und x₀ = 4: Welcher Wert ist x₁?",
      "4,5",
      "9",
      "5",
      "x₁ = (4 + 20/4) : 2 = (4 + 5) : 2 = 4,5. Ohne das Halbieren käme 9 heraus, 5 ist nur a/x₀.",
    ),
    lab: labHeron,
    exercises: [exHeronStep, exHeronSheet],
    celebrationMessage: "Du nähert Wurzeln mit dem Heron-Verfahren an und kannst es programmieren.",
  },
  {
    id: "qw-5-produkt-quotient",
    section: "1",
    title: "Produkte und Quotienten von Wurzeln",
    subtitle: "√a · √b = √(a · b) und √a : √b = √(a : b)",
    whyItMatters: "Mit diesen Regeln wird aus √2 · √18 ohne Taschenrechner die Zahl 6.",
    explanationHtml: `<p>Die bekannten Rechengesetze gelten auch für reelle Zahlen. Für a, b ≥ 0 gilt:</p>
<ul><li><strong>Produkt:</strong> ${R("a")} · ${R("b")} = ${R("a · b")}</li><li><strong>Quotient:</strong> ${R("a")} : ${R("b")} = ${R("a : b")} (b &gt; 0)</li></ul>
<p>Begründung: (${R("a")} · ${R("b")})² = (${R("a")})² · (${R("b")})² = a · b, und ${R("a")} · ${R("b")} ist nicht negativ. Für Summen gilt keine solche Regel: ${R("9 + 16")} = ${R(25)} = 5, aber ${R(9)} + ${R(16)} = 7.</p>
<div class="example"><strong>Beispiele:</strong> ${R(2)} · ${R(18)} = ${R(36)} = 6.<br>${R(75)} : ${R(3)} = ${R(25)} = 5.<br>${R("50x³")} : ${R("2x")} = ${R("25x²")} = 5x für x &gt; 0.</div>
<div class="merke"><strong>Merke:</strong> Bei Produkten und Quotienten darfst du die Radikanden unter einer Wurzel zusammenfassen, bei Summen und Differenzen nicht.</div>`,
    formulas: [
      { name: "Produkt von Wurzeln", html: `${R("a")} · ${R("b")} = ${R("a · b")}`, quantities: "a, b ≥ 0" },
      { name: "Quotient von Wurzeln", html: `${R("a")} : ${R("b")} = ${R("a : b")}`, quantities: "a ≥ 0, b > 0" },
    ],
    quiz: Q(
      "Was ergibt √8 · √2?",
      "4",
      "√10",
      "16",
      "√8 · √2 = √16 = 4. Die Radikanden werden multipliziert, nicht addiert, und aus 16 wird noch die Wurzel gezogen.",
    ),
    lab: labRootProduct,
    exercises: [exProduct, exQuotient],
    celebrationMessage: "Du multiplizierst und dividierst Wurzeln sicher.",
  },
  {
    id: "qw-6-teilweise-radizieren",
    section: "1",
    title: "Teilweise radizieren",
    subtitle: "√50 = 5√2: die größte Quadratzahl abspalten",
    whyItMatters: "Der Taschenrechner zeigt für √50 die Ausgabe 5√2. Mit teilweisem Radizieren verstehst du, woher sie kommt.",
    explanationHtml: `<p>Enthält der Radikand eine Quadratzahl als Faktor, kannst du sie abspalten: <strong>${R("k² · m")} = k · ${R("m")}</strong> für k ≥ 0. Am einfachsten ist es, gleich die <strong>größte</strong> Quadratzahl zu nehmen.</p>
<p>Mit Variablen gilt ${R("x² · m")} = |x| · ${R("m")}. Steht x mit ungeradem Exponenten unter der Wurzel, muss x ≥ 0 sein, damit der Term definiert ist; dann ist kein Betrag nötig.</p>
<div class="example"><strong>Beispiele:</strong> ${R(50)} = ${R("25 · 2")} = 5${R(2)}.<br>${R(72)} = ${R("36 · 2")} = 6${R(2)} (mit 4 · 18 wärst du noch nicht fertig).<br>${R("12a²")} = 2|a|${R(3)}.<br>${R("8x³")} = ${R("4x² · 2x")} = 2x${R("2x")} für x ≥ 0.</div>
<div class="merke"><strong>Merke:</strong> Größte Quadratzahl als Faktor abspalten und einzeln radizieren. Bei geraden Exponenten von Variablen auf den Betrag achten.</div>`,
    formulas: [
      { name: "Teilweise radizieren", html: `${R("k² · m")} = k · ${R("m")}`, quantities: "k ≥ 0, m ≥ 0" },
      { name: "Mit Variable", html: `${R("x² · m")} = |x| · ${R("m")}`, quantities: "x beliebig, m ≥ 0" },
    ],
    quiz: Q(
      "Wie lautet √72, wenn du die größte Quadratzahl abspaltest?",
      "6√2",
      "2√18",
      "8√3",
      "72 = 36 · 2, also √72 = 6√2. Mit 4 · 18 bleibt in 2√18 noch eine Quadratzahl unter der Wurzel, und 8√3 = √192.",
    ),
    lab: labPartialRoot,
    exercises: [exPartialNumber, exPartialVariable],
    celebrationMessage: "Du radizierst Zahlen und Terme mit Variablen teilweise.",
  },
  {
    id: "qw-7-summe-potenz",
    section: "1",
    title: "Summen, Differenzen und Potenzen von Wurzeltermen",
    subtitle: "Gleichartige Wurzeln zusammenfassen und binomische Formeln nutzen",
    whyItMatters: "In Längen- und Flächenberechnungen stehen oft Summen von Wurzeln. Wer sie zusammenfasst, rechnet exakt statt mit Rundungsfehlern.",
    explanationHtml: `<p>Wurzeln mit <strong>gleichem Radikanden</strong> fasst du nach dem Distributivgesetz zusammen: 3${R(2)} + 5${R(2)} = (3 + 5)${R(2)} = 8${R(2)}. Oft musst du vorher teilweise radizieren: ${R(8)} + ${R(18)} = 2${R(2)} + 3${R(2)} = 5${R(2)}. Verschiedene Radikanden wie in ${R(2)} + ${R(3)} lassen sich nicht zusammenfassen.</p>
<p>Bei <strong>Potenzen</strong> von Wurzeltermen helfen (${R("a")})² = a und die binomischen Formeln:</p>
<ul><li>(2${R(3)})² = 4 · 3 = 12</li><li>(${R(3)} + ${R(2)})² = 3 + 2${R(6)} + 2 = 5 + 2${R(6)}</li><li>(${R(7)} − ${R(2)})(${R(7)} + ${R(2)}) = 7 − 2 = 5</li></ul>
<div class="example"><strong>Fehleranalyse:</strong> „(${R(5)} + ${R(3)})² = 5 + 3 = 8“ ist falsch. Nach der ersten binomischen Formel fehlt der Mischterm: richtig ist 5 + 2${R(15)} + 3 = 8 + 2${R(15)}.</div>
<div class="merke"><strong>Merke:</strong> Nur gleiche Radikanden zusammenfassen (Distributivgesetz). Bei Quadraten von Summen den Mischterm der binomischen Formel nicht vergessen.</div>`,
    formulas: [
      { name: "Zusammenfassen", html: `p${R("m")} + q${R("m")} = (p + q)${R("m")}`, quantities: "gleicher Radikand m" },
      { name: "Binomische Formel", html: `(${R("a")} + ${R("b")})² = a + 2${R("ab")} + b`, quantities: "a, b ≥ 0" },
    ],
    quiz: Q(
      "Was ergibt (√5 + √3) · (√5 − √3)?",
      "2",
      "8",
      "√2",
      "Dritte binomische Formel: (√5)² − (√3)² = 5 − 3 = 2.",
    ),
    lab: labRootSum,
    exercises: [exCombine, exBinomialRoot],
    celebrationMessage: "Du fasst Wurzelterme zusammen und rechnest mit binomischen Formeln.",
  },
  {
    id: "qw-8-nenner-rational",
    section: "1",
    title: "Nenner rational machen",
    subtitle: "Brüche mit Wurzeln im Nenner geschickt erweitern",
    whyItMatters: "Ohne Wurzel im Nenner lassen sich Terme leichter vergleichen und zusammenfassen, und du verstehst die Ausgaben des Taschenrechners.",
    explanationHtml: `<p>Steht im Nenner eine Wurzel, erweiterst du den Bruch so, dass sie verschwindet. Der Wert des Bruchs ändert sich dabei nicht.</p>
<ul><li>Nenner ${R("b")}: mit ${R("b")} erweitern, denn ${R("b")} · ${R("b")} = b.</li><li>Nenner ${R("p")} − ${R("q")}: mit ${R("p")} + ${R("q")} erweitern, denn nach der dritten binomischen Formel ist (${R("p")} − ${R("q")})(${R("p")} + ${R("q")}) = p − q.</li></ul>
<div class="example"><strong>Beispiele:</strong> ${frac(6, R(3))} = ${frac(`6${R(3)}`, 3)} = 2${R(3)}; so zeigt es auch der Taschenrechner.<br>${frac(1, `${R(5)} − ${R(2)}`)} = ${frac(`${R(5)} + ${R(2)}`, "5 − 2")} = ${frac(`${R(5)} + ${R(2)}`, 3)}.</div>
<div class="merke"><strong>Merke:</strong> Erweitern, nicht quadrieren: Wer Zähler und Nenner quadriert, ändert den Wert des Bruchs.</div>`,
    formulas: [
      { name: "Einfache Wurzel im Nenner", html: `${frac("a", R("b"))} = ${frac(`a${R("b")}`, "b")}`, quantities: "b > 0" },
      { name: "Differenz im Nenner", html: `${frac(1, `${R("p")} − ${R("q")}`)} = ${frac(`${R("p")} + ${R("q")}`, "p − q")}`, quantities: "p ≠ q, p, q ≥ 0" },
    ],
    quiz: Q(
      "Wie machst du den Nenner von 5/√5 rational?",
      "Mit √5 erweitern: 5√5/5 = √5",
      "Mit 5 erweitern: 25/(5√5)",
      "Zähler und Nenner quadrieren: 25/5 = 5",
      "Erweitern mit √5 lässt den Wert gleich und macht den Nenner zu 5. Quadrieren verändert den Wert: 5/√5 ≈ 2,24, nicht 5.",
    ),
    lab: labRationalize,
    exercises: [exRationalSimple, exRationalBinomial],
    celebrationMessage: "Du machst Nenner rational und erklärst die Ausgaben des Taschenrechners.",
  },
];
