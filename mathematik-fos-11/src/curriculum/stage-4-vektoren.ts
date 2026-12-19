import { fmt } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import {
  describeLage,
  describeSymmetry,
  determinant,
  gaussSchritt,
  geometryText,
  isCollinear,
  norm,
  rowText,
  scalev,
  solutionSetText,
  solveSystem,
  subv,
  type Vec,
  vec,
  vecText,
} from "../lab/views-vektoren";
import type { ExerciseTask, Lesson, Stage } from "../model/types";
import { choiceField, numberField } from "./helpers";

const STAGE_ID = "stage-4-vektoren";
const LEHRPLAN =
  "M11 LB 4 (T): Vektoren im zwei- und dreidimensionalen Anschauungsraum und lineare Gleichungssysteme";

/**
 * Etappe 4: Vektoren und lineare Gleichungssysteme.
 *
 * Lektionen (id: Laborart):
 *   v1-schraegbild: space-points
 *   v2-besondere-lagen: point-locus
 *   v3-vektoren: vector-arrow
 *   v4-ortsvektoren: vector-chain
 *   v5-linearkombination: linear-combination
 *   v6-kollinear-komplanar: collinear-coplanar
 *   v7-lgs: gauss
 *   v8-loesungsmenge: lgs-cases
 *
 * Jede Lektion nennt ihre Ausbildungsrichtungen in `tracks` und ihren
 * Lernbereich in `lehrplan`.
 */

// ─── Hilfsfunktionen ────────────────────────────────────────────────────────

/** A point of the space as the school writes it: "P(3 | −2 | 1)". */
function point3(name: string, v: Vec, digits = 0): string {
  return `${name}${vecText(v, digits)}`;
}

/** "2x + 3y = 5" as a row of a linear system. */
function systemRow(a: number, b: number, c: number): string {
  const first = a === 1 ? "x" : a === -1 ? "− x" : a < 0 ? `− ${fmt(Math.abs(a))}x` : `${fmt(a)}x`;
  const second = b === 1 ? "+ y" : b === -1 ? "− y" : b < 0 ? `− ${fmt(Math.abs(b))}y` : `+ ${fmt(b)}y`;
  return `${first} ${second} = ${fmt(c)}`;
}
/** "2x + 3y + 1z = 5" as a row of a system with three unknowns. */
function systemRow3(a: number, b: number, c: number, d: number): string {
  const paare: Array<[number, string]> = [
    [a, "x"],
    [b, "y"],
    [c, "z"],
  ];
  const teile: string[] = [];
  paare.forEach(([wert, variable], index) => {
    if (wert === 0) return;
    const zahl = Math.abs(wert) === 1 ? variable : `${fmt(Math.abs(wert))}${variable}`;
    teile.push(index === 0 ? (wert < 0 ? `− ${zahl}` : zahl) : `${wert < 0 ? "−" : "+"} ${zahl}`);
  });
  if (teile.length === 0) teile.push("0");
  return `${teile.join(" ")} = ${fmt(d)}`;
}
/** A number with its sign: "3" or "−3". */
function signed(value: number): string {
  return value < 0 ? `−${fmt(Math.abs(value))}` : fmt(value);
}

/** The sign of a coefficient inside a sum: " +" or " −". */
function signPart(value: number): string {
  return value < 0 ? " −" : " +";
}
// ─── 4.1 Punkte und Polygone im Schräglich ─────────────────────────────────

const schraegbild: Lesson = {
  id: "v1-schraegbild",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Punkte im dreidimensionalen Koordinatensystem",
  subtitle: "Schräglich, Koordinatenebenen und das Zeichnen von Punkten und Vielecken",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Punkte und Polygone im dreidimensionalen kartesischen Koordinatensystem`,
  whyItMatters:
    "In der Technik wird fast jede Bauteilzeichnung im Raum geführt: Bohrungen, Lagerstellen und Schnittflächen bekommen Koordinaten im dreidimensionalen System. Wer einen Schräglich lesen kann, versteht auch technische Zeichnungen und Maschinenpläne.",
  explanationHtml: `
    <p>Ein Punkt im dreidimensionalen Raum hat <strong>drei Koordinaten</strong>: <strong>P(x | y | z)</strong>. Die x-Achse, die y-Achse und die z-Achse stehen senkrecht aufeinander; ihren gemeinsamen Schnittpunkt nennt man den <strong>Ursprung O</strong> = P(0 | 0 | 0).</p>
    <p>Die Zeichenebene des Papiers ist die xy-Ebene. Damit man den Raum trotzdem zeichnen kann, benutzt man den <strong>Schräglich</strong>:</p>
    <ul>
      <li>Die <strong>z-Achse</strong> steht senkrecht nach oben.</li>
      <li>Die <strong>x-Achse</strong> zeigt nach rechts.</li>
      <li>Die <strong>y-Achse</strong> läuft unter 45° nach hinten und ist dabei auf die halbe Länge verkürzt.</li>
    </ul>
    <p>Die Richtungen der drei Achsen bleiben dabei richtig, die abgebildeten Längen sind verzerrt. Aus einer Koordinate liest du im Schräglich deshalb immer eine Richtung und einen Abstand ab.</p>
    <p>Die drei <strong>Koordinatenebenen</strong> sind die Ebenen, die jeweils zwei Achsen enthalten:</p>
    <ul>
      <li><strong>xy-Ebene</strong>: alle Punkte mit z = 0</li>
      <li><strong>xz-Ebene</strong>: alle Punkte mit y = 0</li>
      <li><strong>yz-Ebene</strong>: alle Punkte mit x = 0</li>
    </ul>
    <p>So konstruierst du einen Punkt: Gehe von O aus zuerst x Einheiten auf der x-Achse, dann y Einheiten parallel zur y-Achse und zuletzt z Einheiten parallel zur z-Achse. Die Punkte eines Vielecks verbindest du in der angegebenen Reihenfolge.</p>
    <div class="example">P(2 | −3 | 1): x = 2 heißt „2 Einheiten nach rechts“, y = −3 heißt „3 Einheiten nach vorn“, z = 1 heißt „1 Einheit nach oben“. P liegt also über der xy-Ebene (z = 1 &gt; 0), rechts von der yz-Ebene (x = 2 &gt; 0) und vor der xz-Ebene (y = −3 &lt; 0).</div>
    <div class="merke"><strong>Merke:</strong> Im Schräglich ist die y-Achse unter 45° nach hinten verkürzt, die z-Achse steht senkrecht. Ein Punkt liegt genau dann in einer Koordinatenebene, wenn eine seiner Koordinaten 0 ist; genau dann auf einer Achse, wenn zwei Koordinaten 0 sind.</div>
  `,
  formulas: [
    {
      name: "Koordinaten eines Punkts",
      html: "P(x | y | z)",
      quantities: "x, y, z: die drei Koordinaten von P; O = P(0 | 0 | 0)",
    },
    {
      name: "Koordinatenebenen",
      html: "xy-Ebene: z = 0 &nbsp;&nbsp; xz-Ebene: y = 0 &nbsp;&nbsp; yz-Ebene: x = 0",
      quantities: "P liegt in einer Ebene, wenn eine Koordinate 0 ist",
    },
    {
      name: "Achsen",
      html: "x-Achse: y = 0 und z = 0 &nbsp;&nbsp; y-Achse: x = 0 und z = 0 &nbsp;&nbsp; z-Achse: x = 0 und y = 0",
      quantities: "P liegt auf einer Achse, wenn zwei Koordinaten 0 sind",
    },
  ],
  quiz: {
    question: "Welche Aussage zum Schräglich eines dreidimensionalen Koordinatensystems ist richtig?",
    options: [
      "Die y-Achse läuft unter 45° nach hinten und ist auf die halbe Länge verkürzt.",
      "Die z-Achse läuft schräg in die Tiefe, damit alle drei Achsen gleich lang wirken.",
      "Im Schräglich sind auch die Winkel zwischen den Achsen verzerrt.",
      "Die y-Achse muss senkrecht nach oben zeigen, sonst stimmen die Koordinaten nicht.",
    ],
    correctIndex: 0,
    explanation:
      "Im Schräglich bleibt die z-Achse senkrecht, die x-Achse zeigt nach rechts und die y-Achse läuft unter 45° nach hinten, auf die halbe Länge verkürzt. Die Winkel zwischen den Achsen bleiben rechte Winkel; nur die abgebildeten Längen sind verzerrt.",
  },
  lab: {
    kind: "space-points",
    title: "Labor: Punkte und Vielecke im Schräglich",
    intro:
      "Ziehe den Punkt P im Schräglich. Die gestrichelten Hilfslinien zeigen, wie man seine Koordinaten abliest: erst senkrecht auf die xy-Ebene, dann auf die Achsen. Das Vieleck A B C liegt fest im Raum.",
    params: [
      { type: "range", key: "px", label: "P: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "py", label: "P: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "pz", label: "P: z-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 4, digits: 1 },
    ],
    readouts: [
      {
        key: "coords",
        label: "Koordinaten von P",
        emphasis: true,
        compute: (v) => point3("P", vec(v.px, v.py, v.pz), 1),
      },
      {
        key: "lage",
        label: "Lage von P",
        compute: (v) => describeLage(vec(v.px, v.py, v.pz)),
      },
      {
        key: "fuss",
        label: "Fußpunkt auf der xy-Ebene",
        compute: (v) => point3("P′", vec(v.px, v.py, 0), 1),
      },
    ],
    goals: [
      {
        id: "xy-ebene",
        text: "Bringe P in die xy-Ebene: dafür muss z = 0 sein.",
        check: (v) => Math.abs(v.pz) < 1e-9,
      },
      {
        id: "z-achse",
        text: "Bringe P auf die z-Achse: x und y müssen beide 0 sein.",
        check: (v) => Math.abs(v.px) < 1e-9 && Math.abs(v.py) < 1e-9,
      },
      {
        id: "fester-punkt",
        text: "Setze P auf den Punkt (1 | 2 | 3).",
        check: (v) =>
          Math.abs(v.px - 1) < 1e-9 && Math.abs(v.py - 2) < 1e-9 && Math.abs(v.pz - 3) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "koordinaten-ablesen",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const ebene = rng.int(0, 2);
          const x = rng.int(1, 5) * rng.sign();
          const y = rng.int(1, 5) * rng.sign();
          const z = rng.int(1, 5) * rng.sign();
          const [a, b, c] = ebene === 0 ? [x, y, 0] : ebene === 1 ? [x, 0, z] : [0, y, z];
          const flaeche = ["xy-Ebene", "xz-Ebene", "yz-Ebene"][ebene];
          const nullAchse = ["z", "y", "x"][ebene];
          const erst = ebene === 2 ? "y" : "x";
          const zweit = ebene === 0 ? "y" : "z";
          const wertErst = ebene === 2 ? y : x;
          const wertZweit = ebene === 0 ? y : z;
          return {
            prompt: `Ein Punkt P liegt in der ${flaeche}. Seine ${erst}-Koordinate ist ${signed(wertErst)} und seine ${zweit}-Koordinate ${signed(wertZweit)}. Gib alle drei Koordinaten von P an.`,
            given: [`P liegt in der ${flaeche}`],
            formulaHint:
              "P(x | y | z): In der xy-Ebene ist z = 0, in der xz-Ebene y = 0, in der yz-Ebene x = 0.",
            fields: [
              numberField("P: x =", a, "", 0),
              numberField("P: y =", b, "", 0),
              numberField("P: z =", c, "", 0),
            ],
            steps: [
              `In der ${flaeche} ist die ${nullAchse}-Koordinate immer 0.`,
              `Die beiden genannten Koordinaten bleiben ${signed(wertErst)} und ${signed(wertZweit)}.`,
              `<strong>P(${fmt(a)} | ${fmt(b)} | ${fmt(c)})</strong>`,
            ],
            meta: { a, b, c },
          };
        }
        const x = rng.int(1, 5);
        const y = rng.int(1, 5);
        const z = rng.int(0, 3);
        return {
          prompt: `Ein Punkt P liegt im ersten Oktanten. Sein Abstand von der yz-Ebene beträgt ${fmt(x)}, sein Abstand von der xz-Ebene ${fmt(y)} und sein Abstand von der xy-Ebene ${fmt(z)}. Gib die Koordinaten von P an.`,
          given: [
            "P liegt im ersten Oktanten, also sind alle Koordinaten nicht negativ.",
            "Der Abstand zur yz-Ebene ist der Betrag von x, zur xz-Ebene von y, zur xy-Ebene von z.",
          ],
          fields: [
            numberField("P: x =", x, "", 0),
            numberField("P: y =", y, "", 0),
            numberField("P: z =", z, "", 0),
          ],
          steps: [
            "Der Abstand zur yz-Ebene (x = 0) ist der Betrag der x-Koordinate.",
            "Im ersten Oktanten sind die Koordinaten nicht negativ.",
            `<strong>P(${fmt(x)} | ${fmt(y)} | ${fmt(z)})</strong>`,
          ],
          meta: { x, y, z },
        };
      },
    },
    {
      id: "ebene-und-spiegelung",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const ebene = rng.int(0, 2);
          const x = rng.int(1, 5) * rng.sign();
          const y = rng.int(1, 5) * rng.sign();
          const z = rng.int(1, 5) * rng.sign();
          const [a, b, c] = ebene === 0 ? [x, y, 0] : ebene === 1 ? [x, 0, z] : [0, y, z];
          const optionen = ["in der xy-Ebene", "in der xz-Ebene", "in der yz-Ebene", "im Innern des Raums"];
          return {
            prompt: `In welcher Koordinatenebene liegt der Punkt ${point3("P", vec(a, b, c))}?`,
            given: [point3("P", vec(a, b, c))],
            formulaHint: "xy-Ebene: z = 0 · xz-Ebene: y = 0 · yz-Ebene: x = 0",
            fields: [choiceField("Lage von P", optionen, ebene)],
            steps: [
              `Die Koordinaten von P sind ${fmt(a)}, ${fmt(b)} und ${fmt(c)}.`,
              `Genau eine Koordinate ist 0, und zwar die ${["z", "y", "x"][ebene]}-Koordinate.`,
              `<strong>P liegt ${optionen[ebene]}</strong>`,
            ],
            meta: { a, b, c },
          };
        }
        const x = rng.int(1, 5) * rng.sign();
        const y = rng.int(1, 5) * rng.sign();
        const z = rng.int(1, 5) * rng.sign();
        const p = vec(x, y, z);
        const ebene = rng.int(0, 3);
        const q =
          ebene === 0
            ? vec(x, y, -z)
            : ebene === 1
              ? vec(x, -y, z)
              : ebene === 2
                ? vec(-x, y, z)
                : vec(-x, -y, -z);
        const flaeche = ["xy-Ebene", "xz-Ebene", "yz-Ebene", "Ursprung"][ebene];
        return {
          prompt: `Ein Bauteil mit dem Eckpunkt ${point3("P", p)} wird an der ${flaeche} gespiegelt. Der gespiegelte Eckpunkt heißt P′. Gib die Koordinaten von P′ an.`,
          given: [point3("P", p), `Spiegelung an der ${flaeche}`],
          fields: [
            numberField("P′: x =", q.x, "", 0),
            numberField("P′: y =", q.y, "", 0),
            numberField("P′: z =", q.z, "", 0),
          ],
          steps: [
            "Bei der Spiegelung an einer Ebene wechselt nur die Koordinate senkrecht zu dieser Ebene ihr Vorzeichen.",
            ebene === 0
              ? "Gespiegelt wird an der xy-Ebene, also wechselt die z-Koordinate das Vorzeichen."
              : ebene === 1
                ? "Gespiegelt wird an der xz-Ebene, also wechselt die y-Koordinate das Vorzeichen."
                : ebene === 2
                  ? "Gespiegelt wird an der yz-Ebene, also wechselt die x-Koordinate das Vorzeichen."
                  : "Bei der Punktspiegelung am Ursprung wechseln alle drei Vorzeichen.",
            `<strong>P′(${fmt(q.x)} | ${fmt(q.y)} | ${fmt(q.z)})</strong>`,
          ],
          meta: { x, y, z, ebene },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du liest Koordinaten im Schräglich ab, erkennst die Lage eines Punkts und beherrschst die Spiegelung an den Koordinatenebenen.",
};

// ─── 4.2 und 4.3 Besondere Lagen und symmetrische Lage ──────────────────────

const besondereLagen: Lesson = {
  id: "v2-besondere-lagen",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Besondere Lagen und Spiegelungen",
  subtitle: "Achsen, Ebenen, Ursprung und die symmetrische Lage zweier Punkte",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: besondere Lage eines Punkts und symmetrische Lage zweier Punkte`,
  whyItMatters:
    "In Fertigungszeichnungen und bei Messaufgaben der Technik bedeutet „das Bauteil liegt symmetrisch zur Ebene“ oder „die Bohrung liegt auf der Achse“ genau eine ganze Baugruppe. Wer die besonderen Lagen kennt, liest solche Angaben sofort.",
  explanationHtml: `
    <p>Die <strong>besondere Lage</strong> eines Punkts erkennst du allein an seinen Koordinaten:</p>
    <ul>
      <li><strong>Genau eine Koordinate ist 0</strong> → P liegt in einer der drei Koordinatenebenen (zum Beispiel z = 0 → xy-Ebene).</li>
      <li><strong>Zwei Koordinaten sind 0</strong> → P liegt auf einer Achse (zum Beispiel y = 0 und z = 0 → x-Achse).</li>
      <li><strong>Alle drei Koordinaten sind 0</strong> → P ist der Ursprung O.</li>
      <li><strong>Keine Koordinate ist 0</strong> → P liegt im Innern des Raums, also in keiner Ebene und auf keiner Achse.</li>
    </ul>
    <p>Zwei Punkte stehen in einer <strong>symmetrischen Lage</strong> zueinander, wenn der eine Punkt das Spiegelbild des anderen ist. Gespiegelt wird an einer Koordinatenebene oder am Ursprung:</p>
    <ul>
      <li>Spiegelung an der <strong>xy-Ebene</strong>: (x | y | z) → (x | y | −z)</li>
      <li>Spiegelung an der <strong>xz-Ebene</strong>: (x | y | z) → (x | −y | z)</li>
      <li>Spiegelung an der <strong>yz-Ebene</strong>: (x | y | z) → (−x | y | z)</li>
      <li>Spiegelung am <strong>Ursprung</strong>: (x | y | z) → (−x | −y | −z)</li>
    </ul>
    <p>Merke dir das Muster: Bei einer Spiegelung <strong>an einer Ebene</strong> wechselt genau eine Koordinate ihr Vorzeichen, nämlich die Achse senkrecht zu dieser Ebene; die beiden anderen bleiben gleich. Bei der Spiegelung <strong>am Ursprung</strong> wechseln alle drei Vorzeichen.</p>
    <div class="example">P(0 | −3 | 2) liegt in der yz-Ebene, weil x = 0; er liegt auf keiner Achse, weil nur eine Koordinate 0 ist. Q(2 | 3 | −4) und Q′(−2 | 3 | 4) sind symmetrisch zueinander: Bei x und z sind die Vorzeichen verschieden, y bleibt gleich — gespiegelt wurde an der yz-Ebene.</div>
    <div class="merke"><strong>Merke:</strong> Eine Koordinate 0 heißt „in einer Ebene“, zwei Koordinaten 0 heißen „auf einer Achse“. Bei der Spiegelung an einer Ebene wechselt nur das Vorzeichen der einen Koordinaten senkrecht dazu; am Ursprung wechseln alle drei.</div>
  `,
  formulas: [
    {
      name: "Besondere Lage eines Punkts",
      html: "eine Koordinate 0 → Koordinatenebene &nbsp;&nbsp; zwei Koordinaten 0 → Achse &nbsp;&nbsp; drei Koordinaten 0 → Ursprung",
      quantities: "P(x | y | z)",
    },
    {
      name: "Spiegelung an einer Ebene",
      html: "xy: (x | y | z) → (x | y | −z) &nbsp;&nbsp; xz: (x | y | z) → (x | −y | z) &nbsp;&nbsp; yz: (x | y | z) → (−x | y | z)",
      quantities: "jeweils wechselt nur das Vorzeichen der Koordinate senkrecht zur Ebene",
    },
    {
      name: "Spiegelung am Ursprung",
      html: "(x | y | z) → (−x | −y | −z)",
      quantities: "Punktspiegelung an O",
    },
  ],
  quiz: {
    question: "Wo liegt der Punkt P(2 | 0 | −3)?",
    options: [
      "In der xz-Ebene.",
      "Auf der x-Achse.",
      "In der xy-Ebene.",
      "Auf der z-Achse.",
    ],
    correctIndex: 0,
    explanation:
      "Die y-Koordinate ist 0, also liegt P in der xz-Ebene. Auf einer Achse läge P nur, wenn zwei Koordinaten 0 wären; hier ist nur eine Koordinate 0.",
  },
  lab: {
    kind: "point-locus",
    title: "Labor: Lage und Symmetrie zweier Punkte",
    intro:
      "Ziehe die Punkte A und B im Schräglich. Das Labor meldet die besondere Lage jedes Punkts und ob die beiden zueinander symmetrisch liegen.",
    params: [
      { type: "range", key: "ax", label: "A: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "ay", label: "A: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "az", label: "A: z-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "bx", label: "B: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: -2, digits: 1 },
      { type: "range", key: "by", label: "B: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "bz", label: "B: z-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
    ],
    readouts: [
      {
        key: "lageA",
        label: "Lage von A",
        emphasis: true,
        compute: (v) => describeLage(vec(v.ax, v.ay, v.az)),
      },
      { key: "lageB", label: "Lage von B", compute: (v) => describeLage(vec(v.bx, v.by, v.bz)) },
      {
        key: "symmetrie",
        label: "A und B zueinander",
        emphasis: true,
        compute: (v) => describeSymmetry(vec(v.ax, v.ay, v.az), vec(v.bx, v.by, v.bz)),
      },
    ],
    goals: [
      {
        id: "yz-ebene",
        text: "Bringe A in die yz-Ebene: die x-Koordinate muss 0 sein.",
        check: (v) => Math.abs(v.ax) < 1e-9,
      },
      {
        id: "spiegelung-xy",
        text: "Mache B zum Spiegelbild von A an der xy-Ebene: gleiches x und y, entgegengesetztes z.",
        check: (v) =>
          Math.abs(v.bx - v.ax) < 1e-9 && Math.abs(v.by - v.ay) < 1e-9 && Math.abs(v.bz + v.az) < 1e-9,
      },
      {
        id: "z-achse",
        text: "Bringe A und B beide auf die z-Achse.",
        check: (v) =>
          Math.abs(v.ax) < 1e-9 &&
          Math.abs(v.ay) < 1e-9 &&
          Math.abs(v.bx) < 1e-9 &&
          Math.abs(v.by) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "lage-oder-spiegelung",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const x = rng.int(1, 5) * rng.sign();
          const y = rng.int(1, 5) * rng.sign();
          const z = rng.int(1, 5) * rng.sign();
          const art = rng.int(0, 3);
          const p = vec(x, y, z);
          const q =
            art === 0
              ? vec(x, y, -z)
              : art === 1
                ? vec(x, -y, z)
                : art === 2
                  ? vec(-x, y, z)
                  : vec(-x, -y, -z);
          const optionen = [
            "symmetrisch an der xy-Ebene",
            "symmetrisch an der xz-Ebene",
            "symmetrisch an der yz-Ebene",
            "symmetrisch zum Ursprung",
          ];
          return {
            prompt: `Die Punkte ${point3("P", p)} und ${point3("Q", q)} sind zueinander symmetrisch. An welcher Ebene oder an welchem Punkt wurde gespiegelt?`,
            given: [point3("P", p), point3("Q", q)],
            formulaHint:
              "Bei einer Spiegelung an einer Ebene kehrt sich genau ein Vorzeichen um, am Ursprung alle drei.",
            fields: [choiceField("Gegenseitige Lage", optionen, art)],
            steps: [
              "Vergleiche die Koordinaten von P und Q.",
              art === 0
                ? "Nur das Vorzeichen der z-Koordinate ist verschieden: gespiegelt wurde an der xy-Ebene."
                : art === 1
                  ? "Nur das Vorzeichen der y-Koordinate ist verschieden: gespiegelt wurde an der xz-Ebene."
                  : art === 2
                    ? "Nur das Vorzeichen der x-Koordinate ist verschieden: gespiegelt wurde an der yz-Ebene."
                    : "Alle drei Vorzeichen sind verschieden: gespiegelt wurde am Ursprung.",
              `<strong>${optionen[art]}</strong>`,
            ],
            meta: { x, y, z, art },
          };
        }
        const x = rng.int(1, 5) * rng.sign();
        const y = rng.int(1, 5) * rng.sign();
        const z = rng.int(1, 5) * rng.sign();
        const p = vec(x, y, z);
        const art = rng.int(0, 3);
        const q =
          art === 0
            ? vec(x, y, -z)
            : art === 1
              ? vec(x, -y, z)
              : art === 2
                ? vec(-x, y, z)
                : vec(-x, -y, -z);
        const flaeche = ["xy-Ebene", "xz-Ebene", "yz-Ebene", "Ursprung"][art];
        const ort = art === 3 ? "am Ursprung" : `an der ${flaeche}`;
        return {
          prompt: `Ein Werkstück mit dem Eckpunkt P′ hat die Koordinaten ${vecText(q)} und ist ${ort} gespiegelt worden. Gib die Koordinaten des ursprünglichen Eckpunkts P an.`,
          given: [`P′ = ${vecText(q)}`, `Spiegelung ${ort}`],
          fields: [
            numberField("P: x =", p.x, "", 0),
            numberField("P: y =", p.y, "", 0),
            numberField("P: z =", p.z, "", 0),
          ],
          steps: [
            `Die Spiegelung ${ort} ist umkehrbar: Man dreht wieder genau das Vorzeichen der einen Koordinate um.`,
            art === 0
              ? "Bei der Spiegelung an der xy-Ebene ändert sich die z-Koordinate."
              : art === 1
                ? "Bei der Spiegelung an der xz-Ebene ändert sich die y-Koordinate."
                : art === 2
                  ? "Bei der Spiegelung an der yz-Ebene ändert sich die x-Koordinate."
                  : "Bei der Punktspiegelung am Ursprung ändern sich alle drei Koordinaten.",
            `<strong>P(${fmt(p.x)} | ${fmt(p.y)} | ${fmt(p.z)})</strong>`,
          ],
          meta: { x, y, z, art },
        };
      },
    },
    {
      id: "koordinate-der-ebene",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const ebene = rng.int(0, 2);
          const a = rng.int(1, 6) * rng.sign();
          const b = rng.int(1, 6) * rng.sign();
          const c = rng.int(1, 6) * rng.sign();
          const [x, y, z] = ebene === 0 ? [a, b, 0] : ebene === 1 ? [a, 0, c] : [0, b, c];
          const flaeche = ["xy-Ebene", "xz-Ebene", "yz-Ebene"][ebene];
          const achse = ["z", "y", "x"][ebene];
          const gefragt = ebene === 0 ? rng.pick(["x", "y"]) : ebene === 1 ? rng.pick(["x", "z"]) : rng.pick(["y", "z"]);
          const wert = gefragt === "x" ? x : gefragt === "y" ? y : z;
          return {
            prompt: `Der Punkt P liegt in der ${flaeche} und hat die Koordinaten ${vecText(vec(x, y, z))}. Welche Koordinate ist in dieser Ebene zwangsläufig 0, und welchen Wert hat die ${gefragt}-Koordinate?`,
            given: [point3("P", vec(x, y, z)), `P liegt in der ${flaeche}`],
            formulaHint: "xy-Ebene: z = 0 · xz-Ebene: y = 0 · yz-Ebene: x = 0",
            fields: [
              numberField(`${achse}-Koordinate =`, 0, "", 0),
              numberField(`${gefragt}-Koordinate =`, wert, "", 0),
            ],
            steps: [
              `In der ${flaeche} ist die ${achse}-Koordinate immer 0.`,
              `Die ${gefragt}-Koordinate von P hat den Wert ${fmt(wert)}.`,
              `<strong>${achse} = 0, ${gefragt} = ${fmt(wert)}</strong>`,
            ],
            meta: { x, y, z, ebene },
          };
        }
        const a = rng.int(1, 6) * rng.sign();
        const b = rng.int(1, 6) * rng.sign();
        const c = rng.int(1, 6) * rng.sign();
        const p = vec(a, b, c);
        const q = vec(-a, b, c);
        return {
          prompt: `Zwei Fertigteile ${point3("A", p)} und ${point3("B", q)} liegen symmetrisch zueinander. An welcher Ebene oder an welchem Punkt ist A das Spiegelbild von B? Gib außerdem die Koordinaten von A an.`,
          given: [point3("A", p), point3("B", q)],
          fields: [
            choiceField("Gegenseitige Lage", [
              "symmetrisch an der xy-Ebene",
              "symmetrisch an der xz-Ebene",
              "symmetrisch an der yz-Ebene",
              "symmetrisch zum Ursprung",
            ], 2),
            numberField("A: x =", a, "", 0),
            numberField("A: y =", b, "", 0),
            numberField("A: z =", c, "", 0),
          ],
          steps: [
            "Vergleiche die Koordinaten: Nur die x-Koordinaten unterscheiden sich im Vorzeichen.",
            "Eine gespiegelte Koordinate bedeutet eine Spiegelung an der yz-Ebene.",
            `<strong>symmetrisch an der yz-Ebene, A(${fmt(a)} | ${fmt(b)} | ${fmt(c)})</strong>`,
          ],
          meta: { a, b, c },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du erkennst besondere Lagen an den Koordinaten und berechnest Spiegelbilder an Ebenen und am Ursprung.",
};

// ─── 4.4 Vektoren ───────────────────────────────────────────────────────────

const vektoren: Lesson = {
  id: "v3-vektoren",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Vektoren: Richtung, Länge und Rechnung",
  subtitle: "Vektor als Pfeilmenge, Spaltenvektor, Betrag, Gegenvektor und Addition",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Vektoren des Anschauungsraums als Spaltenvektoren mit ihren Beträgen`,
  whyItMatters:
    "Kräfte, Geschwindigkeiten und Wegstrecken sind Vektoren: Ihr Betrag und ihre Richtung bestimmen, was eine Maschine tut. Ohne Vektorrechnung kannst du weder Kräftegleichgewicht noch Bewegung im Raum beschreiben.",
  explanationHtml: `
    <p>Ein <strong>Vektor</strong> ist die Menge aller Pfeile, die <strong>gleiche Richtung, gleiche Orientierung und gleiche Länge</strong> haben. Ein einzelner gezeichneter Pfeil ist ein <strong>Repräsentant</strong> dieser Menge. Weil die Richtung und die Länge fest sind, kann man einen Vektor auch rechnen: Man schreibt ihn als <strong>Spaltenvektor</strong></p>
    <p><strong>a→ = (a₁ | a₂ | a₃)</strong></p>
    <p>Dabei ist a₁ die x-Koordinate, a₂ die y-Koordinate und a₃ die z-Koordinate des Pfeils, gerechnet vom Anfangspunkt aus.</p>
    <ul>
      <li><strong>Betrag:</strong> |a→| = √(a₁² + a₂² + a₃²). Der Betrag ist die Länge des Pfeils und nie negativ.</li>
      <li><strong>Gegenvektor:</strong> −a→ = (−a₁ | −a₂ | −a₃). Er hat dieselbe Länge, aber die entgegengesetzte Richtung.</li>
      <li><strong>Addition:</strong> a→ + b→ = (a₁ + b₁ | a₂ + b₂ | a₃ + b₃). Grafisch: Man setzt die Pfeile aneinander, die Spitze des ersten wird der Schaft des zweiten (Dreiecksregel).</li>
      <li><strong>Subtraktion:</strong> a→ − b→ = a→ + (−b→).</li>
    </ul>
    <p>Die Rechenregeln sind dieselben wie bei Zahlen: Die Vektoraddition ist kommutativ und assoziativ, und für jede Zahl r gilt r·(a→ + b→) = r·a→ + r·b→.</p>
    <div class="example">a→ = (3 | 4 | 0) und b→ = (1 | −2 | 3): |a→| = √(9 + 16 + 0) = 5 und |b→| = √(1 + 4 + 9) = √14 ≈ 3,74. Die Summe ist a→ + b→ = (4 | 2 | 3), die Differenz a→ − b→ = (2 | 6 | −3). Der Gegenvektor von a→ ist (−3 | −4 | 0).</div>
    <div class="merke"><strong>Merke:</strong> Ein Vektor ist die Menge aller Pfeile gleicher Richtung, Orientierung und Länge; der gezeichnete Pfeil ist nur sein Repräsentant. Der Betrag ist nie negativ, und |−a→| = |a→|.</div>
  `,
  formulas: [
    {
      name: "Spaltenvektor",
      html: "a→ = (a₁ | a₂ | a₃)",
      quantities: "a₁, a₂, a₃: die Koordinaten des Pfeils vom Anfangspunkt aus",
    },
    {
      name: "Betrag eines Vektors",
      html: "|a→| = √(a₁² + a₂² + a₃²)",
      quantities: "die Länge des Vektors a→",
    },
    {
      name: "Gegenvektor",
      html: "−a→ = (−a₁ | −a₂ | −a₃)",
      quantities: "gleiche Länge, entgegengesetzte Orientierung",
    },
    {
      name: "Vektoraddition",
      html: "a→ + b→ = (a₁ + b₁ | a₂ + b₂ | a₃ + b₃)",
      quantities: "Spitze des ersten Pfeils wird Schaft des zweiten",
    },
  ],
  quiz: {
    question: "Was unterscheidet einen Vektor von einem Pfeil?",
    options: [
      "Der Vektor ist die Menge aller Pfeile mit gleicher Richtung, Orientierung und Länge; der Pfeil ist nur ein Repräsentant.",
      "Der Vektor ist länger als der Pfeil, weil er die Richtung mit einschließt.",
      "Der Vektor hat keine feste Länge, nur eine feste Richtung.",
      "Der Pfeil ist nur die grafische Darstellung; der Vektor ist die Zahl seiner Länge.",
    ],
    correctIndex: 0,
    explanation:
      "Ein Vektor ist die Menge aller Pfeile, die die gleiche Richtung, die gleiche Orientierung und die gleiche Länge haben. Ein einzelner Pfeil ist ein Repräsentant dieser Menge. Der Betrag des Vektors ist die Länge jedes dieser Pfeile.",
  },
  lab: {
    kind: "vector-arrow",
    title: "Labor: Vektoren, Beträge und Summe",
    intro:
      "Ziehe die Spitzen von a→ und b→. Beide Vektoren liegen in der xy-Ebene, ihre Länge ist also maßstäblich. Angezeigt werden Beträge, Summe und Differenz.",
    params: [
      { type: "range", key: "ax", label: "a→: x-Koordinate", unit: "", min: -5, max: 5, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "ay", label: "a→: y-Koordinate", unit: "", min: -5, max: 5, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "bx", label: "b→: x-Koordinate", unit: "", min: -5, max: 5, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "by", label: "b→: y-Koordinate", unit: "", min: -5, max: 5, step: 0.5, value: 2, digits: 1 },
    ],
    readouts: [
      { key: "a", label: "Vektor a→", emphasis: true, compute: (v) => vecText(vec(v.ax, v.ay, 0), 1) },
      { key: "betragA", label: "Betrag |a→|", compute: (v) => norm(vec(v.ax, v.ay, 0)) },
      { key: "b", label: "Vektor b→", compute: (v) => vecText(vec(v.bx, v.by, 0), 1) },
      { key: "betragB", label: "Betrag |b→|", compute: (v) => norm(vec(v.bx, v.by, 0)) },
      {
        key: "summe",
        label: "Summe a→ + b→",
        emphasis: true,
        compute: (v) => vecText(vec(v.ax + v.bx, v.ay + v.by, 0), 1),
      },
      {
        key: "differenz",
        label: "Differenz a→ − b→",
        compute: (v) => vecText(vec(v.ax - v.bx, v.ay - v.by, 0), 1),
      },
    ],
    goals: [
      {
        id: "betrag5",
        text: "Erreiche den Betrag |a→| = 5.",
        check: (v) => Math.abs(norm(vec(v.ax, v.ay, 0)) - 5) < 1e-9,
      },
      {
        id: "gegenvektor",
        text: "Mache b→ zum Gegenvektor von a→.",
        check: (v) => Math.abs(v.bx + v.ax) < 1e-9 && Math.abs(v.by + v.ay) < 1e-9,
      },
      {
        id: "summe-04",
        text: "Erreiche die Summe a→ + b→ = (0 | 4).",
        check: (v) => Math.abs(v.ax + v.bx) < 1e-9 && Math.abs(v.ay + v.by - 4) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "betrag-berechnen",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const paare = [
            [3, 4],
            [6, 8],
            [5, 12],
            [9, 12],
            [8, 15],
            [12, 16],
          ];
          const [x, y] = rng.pick(paare);
          const a = vec(x * rng.sign(), y * rng.sign(), 0);
          const laenge = Math.round(Math.hypot(a.x, a.y));
          return {
            prompt:
              "Berechne den Betrag des Vektors a→. Quadriere die Koordinaten, addiere die Quadrate und ziehe die Wurzel.",
            given: [`a→ = ${vecText(a)}`],
            formulaHint: "|a→| = √(a₁² + a₂² + a₃²)",
            fields: [
              numberField("|a→| =", laenge, "", 0, {
                slips: [
                  { value: a.x * a.x + a.y * a.y, hint: "Du hast die Wurzel vergessen: Der Betrag ist die Wurzel aus der Summe der Quadrate." },
                  { value: a.x + a.y, hint: "Du hast die Koordinaten addiert. Gefragt sind die Quadrate der Koordinaten." },
                ],
              }),
            ],
            steps: [
              `Quadrate: ${fmt(Math.abs(a.x))}² = ${fmt(a.x * a.x)}, ${fmt(Math.abs(a.y))}² = ${fmt(a.y * a.y)}`,
              `Summe der Quadrate: ${fmt(a.x * a.x + a.y * a.y)}`,
              `<strong>|a→| = ${fmt(laenge)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y },
          };
        }
        const dx = rng.int(1, 6);
        const dy = rng.int(1, 6);
        const a = vec(rng.int(-3, 3), rng.int(-3, 3), 0);
        const b = vec(a.x + dx, a.y + dy, 0);
        const laenge = Math.hypot(dx, dy);
        return {
          prompt: `Ein Roboterarm bewegt sich vom Punkt A(${fmt(a.x)} | ${fmt(a.y)} | 0) zum Punkt B(${fmt(b.x)} | ${fmt(b.y)} | 0). Berechne den Verbindungsvektor AB→ und die Länge der zurückgelegten Strecke.`,
          given: [
            `A = ${vecText(a)}`,
            `B = ${vecText(b)}`,
            "Beide Punkte liegen in der xy-Ebene.",
            "Die Strecke wird in Zentimetern gemessen.",
          ],
          fields: [
            numberField("AB→: x =", dx, "", 0),
            numberField("AB→: y =", dy, "", 0),
            numberField("Länge der Strecke =", laenge, "cm", 2),
          ],
          steps: [
            "Der Verbindungsvektor ist die Differenz der Koordinaten: AB→ = OB→ − OA→.",
            `AB→ = (${fmt(dx)} | ${fmt(dy)} | 0)`,
            `Länge: √(${fmt(dx * dx)} + ${fmt(dy * dy)}) = ${fmt(laenge, 2)} cm`,
            `<strong>AB→ = (${fmt(dx)} | ${fmt(dy)} | 0), Länge ${fmt(laenge, 2)} cm</strong>`,
          ],
          meta: { dx, dy },
        };
      },
    },
    {
      id: "gegenvektor-und-summe",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const x = rng.int(1, 5) * rng.sign();
          const y = rng.int(1, 5) * rng.sign();
          const z = rng.int(1, 5) * rng.sign();
          const a = vec(x, y, z);
          return {
            prompt:
              "Der Vektor a→ hat den Gegenvektor −a→. Gib die Koordinaten des Gegenvektors an.",
            given: [`a→ = ${vecText(a)}`],
            formulaHint: "−a→ = (−a₁ | −a₂ | −a₃): alle Vorzeichen wechseln.",
            fields: [
              numberField("−a→: x =", -a.x, "", 0, {
                slips: [{ value: a.x, hint: "Das ist a→ selbst. Der Gegenvektor hat alle Vorzeichen umgekehrt." }],
              }),
              numberField("−a→: y =", -a.y, "", 0, {
                slips: [{ value: a.y, hint: "Hier fehlt das Vorzeichenwechsel: Der Gegenvektor dreht alle Vorzeichen um." }],
              }),
              numberField("−a→: z =", -a.z, "", 0),
            ],
            steps: [
              `a→ = ${vecText(a)}`,
              "Der Gegenvektor entsteht durch Vorzeichenwechsel an jeder Koordinate.",
              `<strong>−a→ = ${vecText(scalev(a, -1))}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z },
          };
        }
        const paare = [
          [3, 4],
          [6, 8],
          [5, 12],
          [8, 15],
        ];
        const [u, v] = rng.pick(paare);
        const summe = vec(u, v, 0);
        return {
          prompt: `Ein Roboter fährt zuerst ${fmt(u)} Einheiten in x-Richtung und danach ${fmt(v)} Einheiten in y-Richtung. Der Gesamtvektor der Fahrt liegt in der xy-Ebene. Gib seine Koordinaten und seinen Betrag an.`,
          given: ["Die beiden Teilwege liegen beide in der xy-Ebene."],
          fields: [
            numberField("Gesamtvektor: x =", summe.x, "", 0),
            numberField("Gesamtvektor: y =", summe.y, "", 0),
            numberField("Betrag des Gesamtvektors =", Math.round(Math.hypot(u, v)), "", 0),
          ],
          steps: [
            "Die Koordinaten des Gesamtvektors sind die Summen der Koordinaten der Teilwege.",
            `Gesamtvektor = (${fmt(u)} | ${fmt(v)} | 0)`,
            `Betrag: √(${fmt(u * u)} + ${fmt(v * v)}) = ${fmt(Math.round(Math.hypot(u, v)))}`,
            `<strong>(${fmt(u)} | ${fmt(v)} | 0), Betrag ${fmt(Math.round(Math.hypot(u, v)))}</strong>`,
          ],
          meta: { u, v },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du rechnest mit Vektoren: Betrag, Gegenvektor, Summe und Differenz sicherst du mit Koordinaten.",
};

// ─── 4.5 Ortsvektoren ───────────────────────────────────────────────────────

const ortsvektoren: Lesson = {
  id: "v4-ortsvektoren",
  stageId: STAGE_ID,
  stepNumber: 4,
  title: "Ortsvektoren und Verbindungsvektoren",
  subtitle: "Punkte im Raum, Ortsvektoren, Verbindungsvektor und Mittelpunkt",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Lage von Punkten mithilfe von Ortsvektoren`,
  whyItMatters:
    "Der Ortsvektor beschreibt, wo ein Punkt im Raum liegt, der Verbindungsvektor, wie man von einem Punkt zum anderen kommt. Maschinensteuerungen rechnen genau mit diesen beiden Größen.",
  explanationHtml: `
    <p>Den <strong>Ortsvektor</strong> <strong>OP→</strong> eines Punkts P bekommt man, indem man vom Ursprung aus auf P zeigt. Er hat genau die Koordinaten von P: Ist P = (x | y | z), so ist OP→ = (x | y | z). Damit beschreibt ein Ortsvektor die <strong>Lage eines Punkts im Raum</strong>.</p>
    <p>Der <strong>Verbindungsvektor</strong> <strong>AB→</strong> zeigt von A nach B. Man bekommt ihn als Differenz der beiden Ortsvektoren:</p>
    <p><strong>AB→ = OB→ − OA→</strong></p>
    <p>Merke dir die Regel als <strong>„Spitze minus Schaft“</strong>: Die Spitze ist B, der Schaft ist A. Also zieht man den Ortsvektor des Schafts vom Ortsvektor der Spitze ab. Achtung: AB→ und BA→ sind nicht dasselbe, sondern Gegenvektoren.</p>
    <p>Der <strong>Mittelpunkt</strong> M einer Strecke AB hat die Koordinaten, die man erhält, wenn man die Koordinaten von A und B addiert und durch 2 teilt. Der Ortsvektor OM→ ist also der Mittelpunkt der Ortsvektoren OA→ und OB→.</p>
    <p>Im Schräglich zeichnet man Repräsentanten: Den Verbindungsvektor AB→ kann man an jeden Punkt setzen, etwa an A. Länge und Richtung bleiben dabei gleich.</p>
    <div class="example">A(1 | 2 | 3) und B(4 | 6 | 8): OA→ = (1 | 2 | 3), OB→ = (4 | 6 | 8), also AB→ = OB→ − OA→ = (3 | 4 | 5). Der Mittelpunkt ist M = ((1 + 4) : 2 | (2 + 6) : 2 | (3 + 8) : 2) = (2,5 | 4 | 5,5).</div>
    <div class="merke"><strong>Merke:</strong> Der Ortsvektor OP→ hat die Koordinaten von P. Der Verbindungsvektor ist Spitze minus Schaft: AB→ = OB→ − OA→. Der Mittelpunkt einer Strecke entsteht, wenn man A und B koordinatenweise addiert und durch 2 teilt.</div>
  `,
  formulas: [
    {
      name: "Ortsvektor",
      html: "OP→ = (x | y | z) &nbsp;&nbsp; für P(x | y | z)",
      quantities: "O: Ursprung; der Ortsvektor beschreibt die Lage von P",
    },
    {
      name: "Verbindungsvektor",
      html: "AB→ = OB→ − OA→",
      quantities: "Spitze minus Schaft",
    },
    {
      name: "Mittelpunkt einer Strecke",
      html: "M = ((x<sub>A</sub> + x<sub>B</sub>) : 2 | (y<sub>A</sub> + y<sub>B</sub>) : 2 | (z<sub>A</sub> + z<sub>B</sub>) : 2)",
      quantities: "M: Mittelpunkt von AB",
    },
  ],
  quiz: {
    question: "Wie berechnet man den Verbindungsvektor AB→?",
    options: [
      "OB→ − OA→",
      "OA→ − OB→",
      "OB→ + OA→",
      "AB→ = OA→ + OB→",
    ],
    correctIndex: 0,
    explanation:
      "Der Verbindungsvektor zeigt von A nach B, also vom Schaft zum Pfeil: OB→ − OA→ (Spitze minus Schaft). OA→ − OB→ wäre der Vektor von B nach A.",
  },
  lab: {
    kind: "vector-chain",
    title: "Labor: Ortsvektoren und Verbindungsvektor",
    intro:
      "Ziehe die Punkte A und B im Schräglich. Du siehst die Ortsvektoren OA→ und OB→, den Verbindungsvektor AB→ und den Mittelpunkt M der Strecke.",
    params: [
      { type: "range", key: "ax", label: "A: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "ay", label: "A: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "az", label: "A: z-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "bx", label: "B: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: -1, digits: 1 },
      { type: "range", key: "by", label: "B: y-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "bz", label: "B: z-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
    ],
    readouts: [
      { key: "oa", label: "Ortsvektor OA→", emphasis: true, compute: (v) => vecText(vec(v.ax, v.ay, v.az), 1) },
      { key: "ob", label: "Ortsvektor OB→", compute: (v) => vecText(vec(v.bx, v.by, v.bz), 1) },
      {
        key: "ab",
        label: "Verbindungsvektor AB→",
        emphasis: true,
        compute: (v) => vecText(subv(vec(v.bx, v.by, v.bz), vec(v.ax, v.ay, v.az)), 1),
      },
      {
        key: "mitte",
        label: "Mittelpunkt M",
        compute: (v) => vecText(scalev(vec(v.ax + v.bx, v.ay + v.by, v.az + v.bz), 0.5), 1),
      },
    ],
    goals: [
      {
        id: "verbindungsvektor-3",
        text: "Erreiche den Verbindungsvektor AB→ = (3 | 0 | 0).",
        check: (v) => {
          const ab = subv(vec(v.bx, v.by, v.bz), vec(v.ax, v.ay, v.az));
          return Math.abs(ab.x - 3) < 1e-9 && Math.abs(ab.y) < 1e-9 && Math.abs(ab.z) < 1e-9;
        },
      },
      {
        id: "mittelpunkt-ursprung",
        text: "Mache den Mittelpunkt M von AB zum Ursprung.",
        check: (v) => {
          const m = scalev(vec(v.ax + v.bx, v.ay + v.by, v.az + v.bz), 0.5);
          return Math.abs(m.x) < 1e-9 && Math.abs(m.y) < 1e-9 && Math.abs(m.z) < 1e-9;
        },
      },
      {
        id: "gleiche-laenge",
        text: "Erreiche, dass OA→ und AB→ gleich lang sind.",
        check: (v) => {
          const a = vec(v.ax, v.ay, v.az);
          const ab = subv(vec(v.bx, v.by, v.bz), a);
          return Math.abs(norm(a) - norm(ab)) < 1e-9;
        },
      },
    ],
  },
  exercises: [
    {
      id: "verbindungsvektor",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const a = vec(rng.int(-4, 4), rng.int(-4, 4), rng.int(-4, 4));
          const b = vec(rng.int(-4, 4), rng.int(-4, 4), rng.int(-4, 4));
          const ab = subv(b, a);
          return {
            prompt: "Berechne den Verbindungsvektor AB→ der beiden Punkte.",
            given: [point3("A", a), point3("B", b)],
            formulaHint: "AB→ = OB→ − OA→ (Spitze minus Schaft)",
            fields: [
              numberField("AB→: x =", ab.x, "", 0),
              numberField("AB→: y =", ab.y, "", 0),
              numberField("AB→: z =", ab.z, "", 0),
            ],
            steps: [
              `OA→ = ${vecText(a)}, OB→ = ${vecText(b)}`,
              `Koordinatenweise abziehen: ${fmt(ab.x)} | ${fmt(ab.y)} | ${fmt(ab.z)}`,
              `<strong>AB→ = ${vecText(ab)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
          };
        }
        const a = vec(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
        const b = vec(rng.int(-4, 4), rng.int(-4, 4), rng.int(-3, 3));
        const ab = subv(b, a);
        const laenge = Math.hypot(ab.x, ab.y, ab.z);
        return {
          prompt: `Ein Kranarm bewegt sich vom Punkt A(${fmt(a.x)} | ${fmt(a.y)} | ${fmt(a.z)}) zum Punkt B(${fmt(b.x)} | ${fmt(b.y)} | ${fmt(b.z)}). Berechne den Wegvektor AB→ und die Länge des Weges.`,
          given: [point3("A", a), point3("B", b), "Der Weg wird in Metern gemessen."],
          fields: [
            numberField("AB→: x =", ab.x, "", 0),
            numberField("AB→: y =", ab.y, "", 0),
            numberField("AB→: z =", ab.z, "", 0),
            numberField("Länge des Weges =", laenge, "m", 2),
          ],
          steps: [
            `OA→ = ${vecText(a)}, OB→ = ${vecText(b)}`,
            `AB→ = OB→ − OA→ = ${vecText(ab)}`,
            `Länge: √(${fmt(ab.x * ab.x)} + ${fmt(ab.y * ab.y)} + ${fmt(ab.z * ab.z)}) ≈ ${fmt(laenge, 2)} m`,
            `<strong>AB→ = ${vecText(ab)}, Länge ${fmt(laenge, 2)} m</strong>`,
          ],
          meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
        };
      },
    },
    {
      id: "mittelpunkt-ortsvektor",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const a = vec(rng.int(-4, 4) * 2, rng.int(-4, 4) * 2, rng.int(-4, 4) * 2);
          const b = vec(rng.int(-4, 4) * 2, rng.int(-4, 4) * 2, rng.int(-4, 4) * 2);
          const m = scalev(vec(a.x + b.x, a.y + b.y, a.z + b.z), 0.5);
          return {
            prompt: "Berechne den Mittelpunkt M der Strecke AB.",
            given: [point3("A", a), point3("B", b)],
            formulaHint: "M = (A + B) : 2, koordinatenweise gerechnet.",
            fields: [
              numberField("M: x =", m.x, "", 0),
              numberField("M: y =", m.y, "", 0),
              numberField("M: z =", m.z, "", 0),
            ],
            steps: [
              `Koordinaten addieren: ${vecText(vec(a.x + b.x, a.y + b.y, a.z + b.z))}`,
              "Jede Summe durch 2 teilen.",
              `<strong>M = ${vecText(m)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
          };
        }
        const faktor = rng.pick([2, 3, -1, 4]);
        const a = vec(rng.int(-3, 3), rng.int(-3, 3), rng.int(-3, 3));
        const p = scalev(a, faktor);
        return {
          prompt: `Der Punkt P liegt so, dass sein Ortsvektor ${faktor === -1 ? "das Negative" : faktor === 2 ? "das Doppelte" : faktor === 3 ? "das Dreifache" : "das Vierfache"} des Ortsvektors von A ist. Berechne die Koordinaten von P.`,
          given: [point3("A", a), `OP→ = ${fmt(faktor)} · OA→`],
          fields: [
            numberField("P: x =", p.x, "", 0),
            numberField("P: y =", p.y, "", 0),
            numberField("P: z =", p.z, "", 0),
          ],
          steps: [
            `OA→ = ${vecText(a)}`,
            `OP→ = ${fmt(faktor)} · OA→ = ${vecText(scalev(a, faktor))}`,
            "Der Ortsvektor hat dieselben Koordinaten wie der Punkt selbst.",
            `<strong>P = ${vecText(p)}</strong>`,
          ],
          meta: { ax: a.x, ay: a.y, az: a.z, faktor },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du findest Ortsvektoren, Verbindungsvektoren und Mittelpunkte und weißt, warum man „Spitze minus Schaft“ merkt.",
};

// ─── 4.6 und 4.7 Linearkombinationen ───────────────────────────────────────

const linearkombination: Lesson = {
  id: "v5-linearkombination",
  stageId: STAGE_ID,
  stepNumber: 5,
  title: "Linearkombination von Vektoren",
  subtitle: "Koeffizienten bestimmen, Darstellung prüfen, Rechengesetze",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Linearkombination von Vektoren und ihre Darstellung`,
  whyItMatters:
    "Zwei Grundbewegungen eines Roboters lassen sich zu jeder gewünschten Bewegung kombinieren, wenn man die Faktoren kennt. Genau das rechnen Steuerungen und CNC-Maschinen aus.",
  explanationHtml: `
    <p>Eine <strong>Linearkombination</strong> von zwei Vektoren ist ein Vektor der Form</p>
    <p><strong>c→ = r · a→ + s · b→</strong></p>
    <p>Dabei sind r und s Zahlen (Koeffizienten). Mit drei Vektoren schreibt man entsprechend c→ = r · a→ + s · b→ + t · c→. Der Vektor c→ liegt damit in der <strong>Ebene</strong>, die von a→ und b→ aufgespannt wird (bei drei Vektoren im entsprechenden Raum).</p>
    <p>Für das Rechnen gelten die bekannten Regeln:</p>
    <ul>
      <li>r · (a→ + b→) = r · a→ + r · b→ (distributiv)</li>
      <li>(r + s) · a→ = r · a→ + s · a→</li>
      <li>r · (s · a→) = (r · s) · a→</li>
    </ul>
    <p>Ob ein gegebener Vektor c→ eine Linearkombination von a→ und b→ ist, prüfst du mit einem <strong>linearen Gleichungssystem</strong>: Der Ansatz r · a→ + s · b→ = c→ ergibt koordinatenweise</p>
    <p><strong>r · a₁ + s · b₁ = c₁ &nbsp;&nbsp; r · a₂ + s · b₂ = c₂</strong></p>
    <p>Hat dieses System eine Lösung, so sind r und s gesucht; hat es keine, ist c→ <strong>nicht</strong> darstellbar. Bei drei Vektoren kommen drei Gleichungen dazu.</p>
    <div class="example">a→ = (1 | 2 | 0), b→ = (0 | −1 | 0) und c→ = (2 | 3 | 0): Gesucht sind r und s mit r · a→ + s · b→ = c→. Der Ansatz liefert r = 2 und 2r − s = 3, also s = 1. Probe: 2 · (1 | 2 | 0) + 1 · (0 | −1 | 0) = (2 | 3 | 0) = c→.</div>
    <div class="merke"><strong>Merke:</strong> Jede Linearkombination ist eine Linearkombination von höchstens drei Vektoren. Ob ein Vektor darstellbar ist, zeigt das Gleichungssystem r · a₁ + s · b₁ = c₁: Gibt es eine Lösung, ist er darstellbar; gibt es keine, liegt er außerhalb der aufgespannten Ebene.</div>
  `,
  formulas: [
    {
      name: "Linearkombination",
      html: "c→ = r · a→ + s · b→ &nbsp;&nbsp; (r, s ∈ ℝ)",
      quantities: "r, s: Koeffizienten; a→, b→: die gegebenen Vektoren",
    },
    {
      name: "Ansatz als Gleichungssystem",
      html: "r · a₁ + s · b₁ = c₁ &nbsp;&nbsp; r · a₂ + s · b₂ = c₂ &nbsp;&nbsp; r · a₃ + s · b₃ = c₃",
      quantities: "die Gleichungen gelten koordinatenweise",
    },
    {
      name: "Rechengesetze",
      html: "r · (a→ + b→) = r · a→ + r · b→ &nbsp;&nbsp; (r + s) · a→ = r · a→ + s · a→",
      quantities: "distributiv; die Faktoren werden koordinatenweise multipliziert",
    },
  ],
  quiz: {
    question: "Woran erkennst du, dass c→ eine Linearkombination von a→ und b→ ist?",
    options: [
      "Am Gleichungssystem r · a₁ + s · b₁ = c₁: Hat es eine Lösung, ist c→ darstellbar.",
      "Daran, dass c→ senkrecht auf a→ und b→ steht.",
      "Daran, dass |c→| größer ist als |a→| + |b→|.",
      "Daran, dass a→ und b→ gleich lang sind.",
    ],
    correctIndex: 0,
    explanation:
      "Der Ansatz r · a→ + s · b→ = c→ liefert koordinatenweise ein lineares Gleichungssystem. Hat es eine Lösung, sind die Koeffizienten gefunden und c→ ist eine Linearkombination; hat es keine, ist c→ nicht darstellbar.",
  },
  lab: {
    kind: "linear-combination",
    title: "Labor: Linearkombination zweier Vektoren",
    intro:
      "Ziehe die Spitzen von a→ und b→ und stelle mit den Reglern r und s die Faktoren ein. Der resultierende Vektor r · a→ + s · b→ und das aufgespannte Parallelogramm werden gezeichnet.",
    params: [
      { type: "range", key: "ax", label: "a→: x-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "ay", label: "a→: y-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "bx", label: "b→: x-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "by", label: "b→: y-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: -1, digits: 1 },
      { type: "range", key: "r", label: "Faktor r", unit: "", min: -3, max: 3, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "s", label: "Faktor s", unit: "", min: -3, max: 3, step: 0.5, value: 1, digits: 1 },
    ],
    readouts: [
      { key: "a", label: "Vektor a→", compute: (v) => vecText(vec(v.ax, v.ay, 0), 1) },
      { key: "b", label: "Vektor b→", compute: (v) => vecText(vec(v.bx, v.by, 0), 1) },
      { key: "faktoren", label: "Faktoren r und s", compute: (v) => `r = ${fmt(v.r, 1)}, s = ${fmt(v.s, 1)}` },
      {
        key: "ergebnis",
        label: "r · a→ + s · b→",
        emphasis: true,
        compute: (v) => vecText(vec(v.r * v.ax + v.s * v.bx, v.r * v.ay + v.s * v.by, 0), 1),
      },
    ],
    goals: [
      {
        id: "zielvektor-4",
        text: "Erreiche den Ergebnisvektor (4 | 0 | 0).",
        check: (v) =>
          Math.abs(v.r * v.ax + v.s * v.bx - 4) < 1e-9 && Math.abs(v.r * v.ay + v.s * v.by) < 1e-9,
      },
      {
        id: "nullvektor",
        text: "Erreiche den Nullvektor, obwohl weder r noch s gleich 0 ist.",
        check: (v) =>
          Math.abs(v.r * v.ax + v.s * v.bx) < 1e-9 &&
          Math.abs(v.r * v.ay + v.s * v.by) < 1e-9 &&
          Math.abs(v.r) > 1e-9 &&
          Math.abs(v.s) > 1e-9,
      },
      {
        id: "y-achse",
        text: "Bringe den Ergebnisvektor auf die y-Achse: seine x-Koordinate muss 0 sein.",
        check: (v) => Math.abs(v.r * v.ax + v.s * v.bx) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "kombination-berechnen",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const a = vec(rng.int(-4, 4), rng.int(-4, 4), 0);
          const b = vec(rng.int(-4, 4), rng.int(-4, 4), 0);
          const r = rng.pick([2, -2, 1, -1, 3]);
          const s = rng.pick([2, -2, 1, -1, -3]);
          const c = vec(r * a.x + s * b.x, r * a.y + s * b.y, 0);
          return {
            prompt:
              "Berechne den Vektor r · a→ + s · b→. Multipliziere jede Koordinate mit dem zugehörigen Faktor und addiere die beiden Ergebnisse.",
            given: [
              `a→ = ${vecText(a)}`,
              `b→ = ${vecText(b)}`,
              `r = ${fmt(r)}, s = ${fmt(s)}`,
            ],
            formulaHint: "r · a→ + s · b→: r · a₁ + s · b₁ für x, r · a₂ + s · b₂ für y",
            fields: [
              numberField("x =", c.x, "", 0, {
                slips: [{ value: a.x + b.x, hint: "Die Faktoren r und s fehlen in der Rechnung." }],
              }),
              numberField("y =", c.y, "", 0, {
                slips: [{ value: a.y + b.y, hint: "Die Faktoren r und s fehlen in der Rechnung." }],
              }),
            ],
            steps: [
              `r · a→ = ${fmt(r)} · ${vecText(a)} = ${vecText(scalev(a, r))}`,
              `s · b→ = ${fmt(s)} · ${vecText(b)} = ${vecText(scalev(b, s))}`,
              `Summe: ${vecText(c)}`,
              `<strong>r · a→ + s · b→ = ${vecText(c)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, bx: b.x, by: b.y, r, s },
          };
        }
        const r = rng.pick([2, 3]);
        const s = rng.pick([-1, -2]);
        const a = vec(2, rng.int(1, 2), 0);
        const b = vec(1, -1, 0);
        const c = vec(r * a.x + s * b.x, r * a.y + s * b.y, 0);
        return {
          prompt: `Ein Roboterarm führt zwei Bewegungen aus: ${fmt(r)} · a→ und ${fmt(s)} · b→ mit a→ = ${vecText(a)} und b→ = ${vecText(b)}. Die Gesamtbewegung ist c→ = ${fmt(r)} · a→ + (${fmt(s)}) · b→. Berechne die Koordinaten von c→.`,
          given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`],
          fields: [
            numberField("c→: x =", c.x, "", 0),
            numberField("c→: y =", c.y, "", 0),
          ],
          steps: [
            `${fmt(r)} · a→ = ${vecText(scalev(a, r))}`,
            `${fmt(s)} · b→ = ${vecText(scalev(b, s))}`,
            "Gesamtbewegung ist die Summe der beiden Teilbewegungen.",
            `<strong>c→ = ${vecText(c)}</strong>`,
          ],
          meta: { ax: a.x, ay: a.y, bx: b.x, by: b.y, r, s },
        };
      },
    },
    {
      id: "koeffizienten-finden",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const p = rng.int(1, 3);
          const r = rng.int(1, 4);
          const q = rng.int(-4, 4);
          const s = r * p - q;
          const a = vec(1, p, 0);
          const b = vec(0, -1, 0);
          const c = vec(r, q, 0);
          return {
            prompt:
              "Der Vektor c→ soll als Linearkombination r · a→ + s · b→ geschrieben werden. Bestimme die beiden Koeffizienten r und s.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`, `c→ = ${vecText(c)}`],
            formulaHint: "Ansatz: r · a₁ + s · b₁ = c₁ und r · a₂ + s · b₂ = c₂ — ein Gleichungssystem.",
            fields: [
              numberField("r =", r, "", 0),
              numberField("s =", s, "", 0),
            ],
            steps: [
              `Ansatz: r · ${vecText(a)} + s · ${vecText(b)} = ${vecText(c)}`,
              `x-Koordinate: ${fmt(a.x)} · r${signPart(b.x)} ${fmt(Math.abs(b.x))} · s = ${fmt(c.x)}; y-Koordinate: ${fmt(a.y)} · r${signPart(b.y)} ${fmt(Math.abs(b.y))} · s = ${fmt(c.y)}`,
              `Daraus folgen r = ${fmt(r)} und s = ${fmt(s)}.`,
              `<strong>r = ${fmt(r)}, s = ${fmt(s)}</strong>`,
            ],
            meta: { r, s },
          };
        }
        const p = rng.int(1, 3);
        const cx = rng.int(1, 5);
        const cy = rng.int(-4, 4);
        const r = cx;
        const s = cy - r * p;
        return {
          prompt: `Der Vektor c→ = ${vecText(vec(cx, cy, 0))} soll aus r · a→ + s · b→ entstehen, wobei a→ = ${vecText(vec(1, p, 0))} und b→ = ${vecText(vec(0, 1, 0))} sind. Stelle das Gleichungssystem auf und bestimme r und s.`,
          given: [`a→ = ${vecText(vec(1, p, 0))}`, `b→ = ${vecText(vec(0, 1, 0))}`],
          fields: [
            numberField("r =", r, "", 0),
            numberField("s =", s, "", 0),
          ],
          steps: [
            `Ansatz: r · ${vecText(vec(1, p, 0))} + s · ${vecText(vec(0, 1, 0))} = ${vecText(vec(cx, cy, 0))}`,
            `x-Koordinate: 1 · r = ${fmt(cx)}; y-Koordinate: ${fmt(p)} · r${signPart(1)} 1 · s = ${fmt(cy)}`,
            `Daraus folgen r = ${fmt(r)} und s = ${fmt(s)}.`,
            `<strong>r = ${fmt(r)}, s = ${fmt(s)}</strong>`,
          ],
          meta: { r, s },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du kombinierst Vektoren mit Koeffizienten und prüfst mit einem Gleichungssystem, ob ein Vektor darstellbar ist.",
};

// ─── 4.8 Kollinear und komplanar ───────────────────────────────────────────

const lagenDerVektoren: Lesson = {
  id: "v6-kollinear-komplanar",
  stageId: STAGE_ID,
  stepNumber: 6,
  title: "Kollinear und komplanar",
  subtitle: "Gegenseitige Lage von Vektoren im Raum: kollinear, komplanar, windschief",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: gegenseitige Lage der Repräsentanten von Vektoren im Anschauungsraum`,
  whyItMatters:
    "Ob eine Maschine alle Bewegungen in einer Ebene ausführt, entscheidet über ihre Bau. Ein Roboterarm mit drei windschiefen Bewegungen braucht eine andere Kinematik als einer mit planarer Bewegung.",
  explanationHtml: `
    <p>Zwei Vektoren heißen <strong>kollinear</strong>, wenn sie auf derselben Geraden liegen: Einer ist dann ein Vielfaches des anderen, also b→ = λ · a→. Man prüft das über die Quotienten zweier Koordinaten: Ist a₂ : a₁ = b₂ : b₁ (und ebenso mit der dritten Koordinate), so sind die Vektoren kollinear. Rechnerisch ist das gleichbedeutend mit</p>
    <p><strong>a₁ · b₂ − a₂ · b₁ = 0</strong> und <strong>a₁ · b₃ − a₃ · b₁ = 0</strong></p>
    <p>Drei Vektoren heißen <strong>komplanar</strong>, wenn sie in einer gemeinsamen Ebene liegen. Der Test läuft über ein <strong>lineares Gleichungssystem</strong>: Man sucht Zahlen r, s und t, die nicht alle 0 sind, mit</p>
    <p><strong>r · a→ + s · b→ + t · c→ = 0</strong></p>
    <p>Hat dieses Gleichungssystem eine von null verschiedene Lösung, sind die drei Vektoren komplanar; hat es nur die Lösung r = s = t = 0, sind sie <strong>windschief</strong>.</p>
    <div class="example">p→ = (2 | 1 | 0) und q→ = (4 | 2 | 0): p₂ : p₁ = 1 : 2 und q₂ : q₁ = 2 : 4, die Quotienten sind gleich, also q→ = 2 · p→ — die Vektoren sind kollinear. Dagegen sind a→ = (2 | 1 | 0), b→ = (0 | 1 | 0) und c→ = (1 | 0 | 3) windschief: Das Gleichungssystem r · a→ + s · b→ + t · c→ = 0 hat nur die Lösung r = s = t = 0.</div>
    <div class="merke"><strong>Merke:</strong> Kollinear heißt: ein Vektor ist ein Vielfaches des anderen. Komplanar heißt: die drei Vektoren liegen in einer Ebene — das zeigt das homogene Gleichungssystem r · a→ + s · b→ + t · c→ = 0 mit einer von null verschiedenen Lösung. Windschief ist das Gegenbeispiel.</div>
  `,
  formulas: [
    {
      name: "Kollinearität",
      html: "a→ und b→ kollinear ⇔ b→ = λ · a→ ⇔ a₁ · b₂ − a₂ · b₁ = 0 und a₁ · b₃ − a₃ · b₁ = 0",
      quantities: "λ: der Faktor zwischen den beiden Vektoren",
    },
    {
      name: "Komplanarität",
      html: "a→, b→, c→ komplanar ⇔ r · a→ + s · b→ + t · c→ = 0 hat eine Lösung mit (r | s | t) ≠ (0 | 0 | 0)",
      quantities: "r, s, t: die gesuchten Koeffizienten",
    },
    {
      name: "Determinante der drei Vektoren",
      html: "det = a₁(b₂c₃ − b₃c₂) − a₂(b₁c₃ − b₃c₁) + a₃(b₁c₂ − b₂c₁)",
      quantities: "det = 0 ⇔ die drei Vektoren sind komplanar",
    },
  ],
  quiz: {
    question: "Wann sind zwei Vektoren a→ und b→ kollinear?",
    options: [
      "Wenn b→ das λ-Fache von a→ ist, also a₁ · b₂ − a₂ · b₁ = 0 und a₁ · b₃ − a₃ · b₁ = 0.",
      "Wenn a→ · b→ gleich 0 ist.",
      "Wenn |a→| und |b→| gleich groß sind.",
      "Wenn beide in der xy-Ebene liegen.",
    ],
    correctIndex: 0,
    explanation:
      "Kollinear heißt, dass die beiden Vektoren auf derselben Geraden liegen: Der eine ist ein Vielfaches des anderen. Die beiden Gleichungen mit den Produkten sind genau diese Bedingung, in Koordinaten ausgeschrieben.",
  },
  lab: {
    kind: "collinear-coplanar",
    title: "Labor: Lage von drei Vektoren zueinander",
    intro:
      "Ziehe die Spitzen der drei Vektoren im Schräglich. Das Labor meldet, ob a→ und b→ kollinear sind, ob alle drei in einer Ebene liegen und den Wert der Determinanten.",
    params: [
      { type: "range", key: "a1", label: "a→: x-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
      { type: "range", key: "a2", label: "a→: y-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "a3", label: "a→: z-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "b1", label: "b→: x-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "b2", label: "b→: y-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
      { type: "range", key: "b3", label: "b→: z-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "c1", label: "c→: x-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "c2", label: "c→: y-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "c3", label: "c→: z-Koordinate", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
    ],
    readouts: [
      {
        key: "kollinear",
        label: "a→ und b→ kollinear?",
        emphasis: true,
        compute: (v) => (isCollinear(vec(v.a1, v.a2, v.a3), vec(v.b1, v.b2, v.b3)) ? "ja" : "nein"),
      },
      {
        key: "komplanar",
        label: "alle drei komplanar?",
        emphasis: true,
        compute: (v) =>
          Math.abs(determinant(vec(v.a1, v.a2, v.a3), vec(v.b1, v.b2, v.b3), vec(v.c1, v.c2, v.c3))) < 1e-9
            ? "ja"
            : "nein",
      },
      {
        key: "determinante",
        label: "Determinante",
        compute: (v) => fmt(determinant(vec(v.a1, v.a2, v.a3), vec(v.b1, v.b2, v.b3), vec(v.c1, v.c2, v.c3)), 0),
      },
    ],
    goals: [
      {
        id: "kollinear-2",
        text: "Mache a→ und b→ kollinear: b→ muss das Doppelte von a→ sein.",
        check: (v) =>
          Math.abs(v.b1 - 2 * v.a1) < 1e-9 &&
          Math.abs(v.b2 - 2 * v.a2) < 1e-9 &&
          Math.abs(v.b3 - 2 * v.a3) < 1e-9,
      },
      {
        id: "komplanar",
        text: "Mache a→, b→ und c→ komplanar.",
        check: (v) =>
          Math.abs(
            determinant(vec(v.a1, v.a2, v.a3), vec(v.b1, v.b2, v.b3), vec(v.c1, v.c2, v.c3)),
          ) < 1e-9,
      },
      {
        id: "kollinear-ac",
        text: "Mache a→ und c→ kollinear.",
        check: (v) => isCollinear(vec(v.a1, v.a2, v.a3), vec(v.c1, v.c2, v.c3)),
      },
    ],
  },
  exercises: [
    {
      id: "kollinear-pruefen",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const lambda = rng.pick([2, 3, -1, -2]);
          const a = vec(rng.int(-3, 3) || 1, rng.int(-3, 3), rng.int(-2, 2));
          const b = scalev(a, lambda);
          return {
            prompt:
              "Sind die beiden Vektoren kollinear? Gib den Faktor λ an, mit dem du a→ multiplizieren musst, um b→ zu erhalten.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`],
            formulaHint: "b→ = λ · a→: Teile eine Koordinate von b→ durch die passende Koordinate von a→.",
            fields: [
              choiceField("a→ und b→ kollinear?", ["ja", "nein"], 0),
              numberField("Faktor λ =", lambda, "", 0),
            ],
            steps: [
              `Vergleiche die Koordinaten: b→ ist das ${fmt(Math.abs(lambda))}-Fache von a→${lambda < 0 ? " mit umgekehrtem Vorzeichen" : ""}.`,
              "Die Quotienten entsprechender Koordinaten sind also gleich.",
              `<strong>kollinear, λ = ${fmt(lambda)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, lambda },
          };
        }
        const fall = rng.int(0, 2);
        const a = vec(1, 2, 0);
        const b = fall === 1 ? vec(2, 4, 0) : vec(0, 1, 0);
        const c = fall === 0 ? vec(1, 0, 3) : fall === 1 ? vec(1, 3, 0) : vec(2, 3, 0);
        const komplanar = fall !== 0;
        const det = determinant(a, b, c);
        return {
          prompt: `Ein Roboter führt drei Bewegungen aus: a→ = ${vecText(a)}, b→ = ${vecText(b)} und c→ = ${vecText(c)}. Sind a→ und b→ kollinear? Liegen alle drei Bewegungen in einer Ebene? Begründe die zweite Frage mit dem Gleichungssystem r · a→ + s · b→ + t · c→ = 0.`,
          given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`, `c→ = ${vecText(c)}`],
          fields: [
            choiceField("a→ und b→ kollinear?", ["ja", "nein"], fall === 1 ? 0 : 1),
            choiceField("alle drei komplanar?", ["ja", "nein"], komplanar ? 0 : 1),
          ],
          steps: [
            fall === 1
              ? "b→ ist das Doppelte von a→, also sind die beiden Vektoren kollinear."
              : "Die Quotienten entsprechender Koordinaten sind verschieden, also sind a→ und b→ nicht kollinear.",
            komplanar
              ? `Die Determinante ist ${fmt(det)}, also liegt das Gleichungssystem r · a→ + s · b→ + t · c→ = 0 nicht nur mit der Lösung r = s = t = 0 vor: Die Vektoren sind komplanar.`
              : `Die Determinante ist ${fmt(det)} und damit nicht 0, also hat das Gleichungssystem nur die Lösung r = s = t = 0: Die Vektoren sind windschief.`,
            `<strong>${fall === 1 ? "kollinear" : "nicht kollinear"}, ${komplanar ? "komplanar" : "windschief"}</strong>`,
          ],
          meta: { fall, det },
        };
      },
    },
    {
      id: "komplanar-pruefen",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const a = vec(1, 0, 0);
          const b = vec(0, 1, 0);
          const c = vec(rng.int(-3, 3), rng.int(-3, 3), 0);
          const det = determinant(a, b, c);
          return {
            prompt:
              "Prüfe, ob die drei Vektoren in einer Ebene liegen. Berechne dazu die Determinante der drei Vektoren.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`, `c→ = ${vecText(c)}`],
            formulaHint:
              "det = a₁(b₂c₃ − b₃c₂) − a₂(b₁c₃ − b₃c₁) + a₃(b₁c₂ − b₂c₁); det = 0 ⇔ komplanar.",
            fields: [
              choiceField("komplanar?", ["ja", "nein"], 0),
              numberField("Determinante =", det, "", 0),
            ],
            steps: [
              `det = ${fmt(a.x)} · (${fmt(b.y)} · ${fmt(c.z)} − ${fmt(b.z)} · ${fmt(c.y)}) − ${fmt(a.y)} · (${fmt(b.x)} · ${fmt(c.z)} − ${fmt(b.z)} · ${fmt(c.x)}) + ${fmt(a.z)} · (${fmt(b.x)} · ${fmt(c.y)} − ${fmt(b.y)} · ${fmt(c.x)}) = ${fmt(det)}`,
              "Die Determinante ist 0, also liegen die drei Vektoren in einer Ebene.",
              `<strong>komplanar, Determinante ${fmt(det)}</strong>`,
            ],
            meta: { det },
          };
        }
        const a = vec(2, 1, 0);
        const b = vec(0, 1, 0);
        const c = vec(1, 0, 3);
        const det = determinant(a, b, c);
        return {
          prompt: `Ein Auslegerarm führt drei Bewegungen aus: a→ = ${vecText(a)}, b→ = ${vecText(b)} und c→ = ${vecText(c)}. Sind die drei Bewegungen komplanar? Begründe die Antwort mit dem Gleichungssystem r · a→ + s · b→ + t · c→ = 0.`,
          given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`, `c→ = ${vecText(c)}`],
          fields: [
            choiceField("alle drei komplanar?", ["ja", "nein"], 1),
            numberField("Determinante =", det, "", 0),
          ],
          steps: [
            `det = 2 · (1 · 3 − 0 · 0) − 1 · (0 · 3 − 0 · 1) + 0 · (0 · 0 − 1 · 1) = ${fmt(det)}`,
            "Die Determinante ist nicht 0, also hat das Gleichungssystem nur die Lösung r = s = t = 0.",
            `<strong>windschief, also nicht komplanar; Determinante ${fmt(det)}</strong>`,
          ],
          meta: { det },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du entscheidest anhand der Koordinaten, ob Vektoren kollinear oder komplanar sind, und begründest es mit dem Gleichungssystem.",
};

// ─── 4.9 Lineare Gleichungssysteme ──────────────────────────────────────────

const gleichungssysteme: Lesson = {
  id: "v7-lgs",
  stageId: STAGE_ID,
  stepNumber: 7,
  title: "Lineare Gleichungssysteme lösen",
  subtitle: "Additionsverfahren, Gauß-Verfahren, Stufenform und Lösungsmenge",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Lösungsmenge linearer Gleichungssysteme mit Gauß-Verfahren`,
  whyItMatters:
    "Zwei Messungen, zwei Unbekannte: In der Technik entstehen ständig Gleichungssysteme, etwa wenn aus zwei Messwerten die gesuchten Maße berechnet werden. Ohne saubere Lösungsmenge ist das Ergebnis unbrauchbar.",
  explanationHtml: `
    <p>Ein <strong>lineares Gleichungssystem</strong> besteht aus mehreren linearen Gleichungen mit denselben Unbekannten, zum Beispiel</p>
    <p><strong>a₁x + b₁y = c₁ &nbsp;&nbsp; a₂x + b₂y = c₂</strong></p>
    <p>Die Menge aller Lösungen nennt man die <strong>Lösungsmenge L</strong>. Es gibt genau drei mögliche Fälle:</p>
    <ul>
      <li><strong>Genau eine Lösung:</strong> Die Gleichungen sind nicht linear abhängig. Im Gauß-Verfahren entsteht eine Stufenform mit zwei Zeilen, in denen jeweils eine Unbekannte steht.</li>
      <li><strong>Unendlich viele Lösungen:</strong> Eine Gleichung ist ein Vielfaches einer anderen. In der Stufenform steht dann die Zeile 0x + 0y = 0.</li>
      <li><strong>Keine Lösung:</strong> Die Gleichungen widersprechen sich. In der Stufenform steht eine Zeile 0x + 0y = c mit c ≠ 0.</li>
    </ul>
    <p>Das <strong>Gauß-Verfahren</strong> ist das Additionsverfahren in tabellarischer Form. Drei Schritte führen zum Ziel:</p>
    <ul>
      <li><strong>Zeilenoperationen:</strong> Du subtrahierst ein Vielfaches einer Zeile von einer anderen (oder tauschst Zeilen), bis links nur noch eine Unbekannte je Zeile steht. Diese Form heißt Stufenform.</li>
      <li><strong>Von unten nach oben einsetzen:</strong> Aus der letzten Zeile folgt die eine Unbekannte, damit die nächste, bis alle bekannt sind.</li>
      <li><strong>Probe:</strong> Setze die Werte in beide Ausgangsgleichungen ein.</li>
    </ul>
    <p>Digitale Werkzeuge (Mathematiksoftware, KI-Tools) können die Stufenform rechnen. Nutze sie sachgerecht: Sie sind eine <strong>Kontrolle</strong> deiner Rechnung, nicht ihr Ersatz. Übernimm nie ein Ergebnis, das du nicht nachvollziehen kannst, und prüfe es durch Einsetzen.</p>
    <div class="example">2x + y = 5 und 3x − y = 4: Addiert man beide Gleichungen, so fallen die y-Glieder weg und man erhält 5x = 9, also x = 1,8. Aus der ersten Gleichung folgt y = 5 − 2 · 1,8 = 1,4. Probe: 3 · 1,8 − 1,4 = 4. Die Lösungsmenge ist L = {(1,8 | 1,4)}.</div>
    <div class="merke"><strong>Merke:</strong> Gauß-Verfahren: Zeilenoperationen, dann von unten nach oben einsetzen, dann Probe. Entsteht die Zeile 0 = 0, gibt es unendlich viele Lösungen; entsteht 0 = c mit c ≠ 0, gibt es keine Lösung.</div>
  `,
  formulas: [
    {
      name: "Lineares Gleichungssystem",
      html: "a₁x + b₁y = c₁ &nbsp;&nbsp; a₂x + b₂y = c₂",
      quantities: "a₁, a₂: Koeffizienten von x; b₁, b₂: von y; c₁, c₂: die rechten Seiten",
    },
    {
      name: "Additionsverfahren",
      html: "Gleichungen so umformen, dass ein Glied wegfällt; dann die verbleibende Gleichung lösen und zurücksetzen",
      quantities: "jeweils in einem Schritt eine Unbekannte eliminieren",
    },
    {
      name: "Stufenform",
      html: "a₁x + b₁y = c₁ &nbsp;&nbsp; 0x + b₂y = c₂",
      quantities: "b₂ ≠ 0 ⇔ genau eine Lösung; 0 = 0 ⇔ unendlich viele; 0 = c mit c ≠ 0 ⇔ keine Lösung",
    },
    {
      name: "Lösungsmenge",
      html: "L = {(x | y)} &nbsp;&nbsp; L = { } &nbsp;&nbsp; L = unendlich viele Lösungen",
      quantities: "die Menge aller Lösungen des Systems",
    },
  ],
  quiz: {
    question: "Was bedeutet es, wenn beim Gauß-Verfahren die Zeile 0x + 0y = 0 entsteht?",
    options: [
      "Das System hat unendlich viele Lösungen.",
      "Das System hat keine Lösung.",
      "Das System hat genau eine Lösung.",
      "Die Rechnung ist falsch.",
    ],
    correctIndex: 0,
    explanation:
      "Die Zeile 0x + 0y = 0 enthält keine Bedingung mehr. Die übrige Zeile ist dann eine Gleichung mit einer Unbekannten, und zu jedem Wert passt eine Lösung: Das System hat unendlich viele Lösungen.",
  },
  lab: {
    kind: "gauss",
    title: "Labor: Gauß-Verfahren am Gleichungssystem",
    intro:
      "Stelle die Koeffizienten des Systems mit den Reglern ein. Du siehst die Zeilenoperation, die Stufenform und die Lösungsmenge.",
    params: [
      { type: "range", key: "a1", label: "1. Gleichung: a₁", unit: "", min: -6, max: 6, step: 1, value: 2, digits: 0 },
      { type: "range", key: "b1", label: "1. Gleichung: b₁", unit: "", min: -6, max: 6, step: 1, value: 1, digits: 0 },
      { type: "range", key: "c1", label: "1. Gleichung: c₁", unit: "", min: -12, max: 12, step: 1, value: 5, digits: 0 },
      { type: "range", key: "a2", label: "2. Gleichung: a₂", unit: "", min: -6, max: 6, step: 1, value: 4, digits: 0 },
      { type: "range", key: "b2", label: "2. Gleichung: b₂", unit: "", min: -6, max: 6, step: 1, value: 2, digits: 0 },
      { type: "range", key: "c2", label: "2. Gleichung: c₂", unit: "", min: -12, max: 12, step: 1, value: 10, digits: 0 },
    ],
    readouts: [
      {
        key: "stufenform",
        label: "Stufenform",
        emphasis: true,
        compute: (v) => {
          const rows = solveSystem(
            [
              [v.a1, v.b1],
              [v.a2, v.b2],
            ],
            [v.c1, v.c2],
          ).stufenform;
          // main.ts escapes a readout, so the gap needs a real no-break space.
          return `${rowText(rows[0][0], rows[0][1], rows[0][2])} \u00a0|\u00a0 ${rowText(rows[1][0], rows[1][1], rows[1][2])}`;
        },
      },
      {
        key: "schritt",
        label: "Zeilenoperation",
        compute: (v) => gaussSchritt(v.a1, v.a2),
      },
      {
        key: "loesung",
        label: "Lösung",
        emphasis: true,
        compute: (v) => {
          const result = solveSystem(
            [
              [v.a1, v.b1],
              [v.a2, v.b2],
            ],
            [v.c1, v.c2],
          );
          if (result.kind === "einzeln") {
            return `x = ${fmt(result.x[0], 2)}, y = ${fmt(result.x[1], 2)}`;
          }
          return result.kind === "unendlich" ? "unendlich viele Lösungen" : "keine Lösung";
        },
      },
      {
        key: "loesungsmenge",
        label: "Lösungsmenge",
        compute: (v) =>
          solutionSetText(
            solveSystem(
              [
                [v.a1, v.b1],
                [v.a2, v.b2],
              ],
              [v.c1, v.c2],
            ),
            2,
          ),
      },
    ],
    goals: [
      {
        id: "eindeutig",
        text: "Erreiche genau eine Lösung: die beiden Gleichungen dürfen nicht linear abhängig sein.",
        check: (v) => Math.abs(v.a1 * v.b2 - v.a2 * v.b1) > 1e-9,
      },
      {
        id: "loesung-23",
        text: "Erreiche, dass die Lösung x = 2 und y = 3 ist.",
        check: (v) => {
          const result = solveSystem(
            [
              [v.a1, v.b1],
              [v.a2, v.b2],
            ],
            [v.c1, v.c2],
          );
          return (
            result.kind === "einzeln" &&
            Math.abs(result.x[0] - 2) < 1e-9 &&
            Math.abs(result.x[1] - 3) < 1e-9
          );
        },
      },
      {
        id: "unloesbar",
        text: "Erreiche, dass das System keine Lösung hat (in der Stufenform steht 0 = c mit c ≠ 0).",
        check: (v) => {
          const result = solveSystem(
            [
              [v.a1, v.b1],
              [v.a2, v.b2],
            ],
            [v.c1, v.c2],
          );
          return result.kind === "keine";
        },
      },
    ],
  },
  exercises: [
    {
      id: "system-loesen",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.int(-4, 4);
          const y0 = rng.int(-4, 4);
          const a1 = rng.pick([1, 2, 3, -1, -2]);
          const b1 = rng.pick([1, 2, 3, -1, -2]);
          const a2 = rng.pick([1, 2, 3, -1, -2]);
          let b2 = rng.pick([1, 2, 3, -1, -2]);
          if (a1 * b2 - a2 * b1 === 0) b2 = b2 + 1;
          const c1 = a1 * x0 + b1 * y0;
          const c2 = a2 * x0 + b2 * y0;
          return {
            prompt:
              "Löse das lineare Gleichungssystem mit zwei Unbekannten. Gib beide Werte an.",
            given: [
              `${systemRow(a1, b1, c1)}`,
              `${systemRow(a2, b2, c2)}`,
            ],
            formulaHint:
              "Additionsverfahren: Die Gleichungen so umformen, dass ein Glied wegfällt, dann die andere Unbekannte bestimmen und zurücksetzen.",
            fields: [
              numberField("x =", x0, "", 0),
              numberField("y =", y0, "", 0),
            ],
            steps: [
              `Die Gleichungen lauten: ${systemRow(a1, b1, c1)} und ${systemRow(a2, b2, c2)}`,
              `Multipliziere die erste Gleichung mit ${fmt(b2)} und die zweite mit ${fmt(b1)}: Die y-Glieder fallen dann weg.`,
              `Es bleibt ${fmt(b2 * a1 - b1 * a2)} · x = ${fmt(b2 * c1 - b1 * c2)}, also x = ${fmt(x0)}.`,
              `Eingesetzt in die erste Gleichung folgt y = ${fmt(y0)}.`,
              `<strong>x = ${fmt(x0)}, y = ${fmt(y0)}</strong>`,
            ],
            meta: { x0, y0, a1, b1, c1, a2, b2, c2 },
          };
        }
        const matrizen = [
          [
            [1, 2, 0],
            [0, 1, 1],
            [2, 0, 1],
          ],
          [
            [2, 0, 1],
            [1, 1, 0],
            [0, 2, 1],
          ],
          [
            [1, 0, 2],
            [0, 2, 1],
            [1, 1, 1],
          ],
        ];
        const m = rng.pick(matrizen);
        const x0 = rng.int(-3, 3);
        const y0 = rng.int(-3, 3);
        const z0 = rng.int(-3, 3);
        const c = m.map((row) => row[0] * x0 + row[1] * y0 + row[2] * z0);
        return {
          prompt:
            "Löse das lineare Gleichungssystem mit drei Unbekannten. Gib alle drei Werte an.",
          given: [
            `${systemRow3(m[0][0], m[0][1], m[0][2], c[0])}`,
            `${systemRow3(m[1][0], m[1][1], m[1][2], c[1])}`,
            `${systemRow3(m[2][0], m[2][1], m[2][2], c[2])}`,
          ],
          fields: [
            numberField("x =", x0, "", 0),
            numberField("y =", y0, "", 0),
            numberField("z =", z0, "", 0),
          ],
          steps: [
            "Mit Zeilenoperationen bringst du das System in die Stufenform.",
            `Von unten nach oben einsetzen liefert z = ${fmt(z0)}, daraus y = ${fmt(y0)} und zuletzt x = ${fmt(x0)}.`,
            `<strong>x = ${fmt(x0)}, y = ${fmt(y0)}, z = ${fmt(z0)}</strong>`,
          ],
          meta: { x0, y0, z0 },
        };
      },
    },
    {
      id: "loesungsfall",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const fall = rng.int(0, 2);
          const a1 = rng.int(1, 3);
          const b1 = rng.int(1, 3);
          const c1 = rng.int(1, 6);
          const a2 = fall === 0 ? rng.int(1, 3) : 2 * a1;
          let b2 = fall === 0 ? rng.int(1, 3) : 2 * b1;
          // "Genau eine Lösung" gibt es nur bei linear unabhängigen Zeilen: a₁b₂ − a₂b₁ ≠ 0.
          if (fall === 0 && a1 * b2 - a2 * b1 === 0) b2 = b2 + 1;
          const c2 = fall === 0 ? rng.int(1, 8) : fall === 1 ? 2 * c1 : 2 * c1 + 1;
          const optionen = ["genau eine Lösung", "unendlich viele Lösungen", "keine Lösung"];
          return {
            prompt:
              "Wie viele Lösungen hat das folgende lineare Gleichungssystem? Rechne die Stufenform und entscheide.",
            given: [`${systemRow(a1, b1, c1)}`, `${systemRow(a2, b2, c2)}`],
            formulaHint:
              "Stufenform: 0 = 0 heißt unendlich viele Lösungen, 0 = c mit c ≠ 0 heißt keine Lösung, sonst genau eine.",
            fields: [choiceField("Lösungsmenge", optionen, fall)],
            steps: [
              `Die Zeilenoperation liefert die Stufenform des Systems.`,
              fall === 0
                ? "Die beiden Zeilen sind nicht linear abhängig, es gibt genau eine Lösung."
                : fall === 1
                  ? "Die zweite Gleichung ist das Doppelte der ersten, es gibt unendlich viele Lösungen."
                  : "Die zweite Gleichung widerspricht der ersten, es gibt keine Lösung.",
              `<strong>${optionen[fall]}</strong>`,
            ],
            meta: { fall },
          };
        }
        const x0 = rng.int(1, 8);
        const y0 = rng.int(1, 8);
        return {
          prompt: `Ein Roboter fährt auf einer Ebene. Seine Position (x | y) erfüllt die Gleichungen x + y = ${fmt(x0 + y0)} und 2x − y = ${fmt(2 * x0 - y0)}. Berechne x und y und deute die Werte als Weg in x- und y-Richtung.`,
          given: [
            `x + y = ${fmt(x0 + y0)}`,
            `2x − y = ${fmt(2 * x0 - y0)}`,
            "x und y sind die Wege in x- und y-Richtung in Metern.",
          ],
          fields: [
            numberField("x =", x0, "m", 0),
            numberField("y =", y0, "m", 0),
          ],
          steps: [
            "Die Unbekannten x und y beschreiben die Lage des Roboters auf der Ebene.",
            "Addition der beiden Gleichungen liefert 3x, also den Weg in x-Richtung.",
            `<strong>x = ${fmt(x0)} m, y = ${fmt(y0)} m</strong>`,
          ],
          meta: { x0, y0 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du löst lineare Gleichungssysteme mit dem Gauß-Verfahren und erkennst die drei Fälle der Lösungsmenge.",
};

// ─── 4.9 und 4.10 Lösungsmenge und Sachkontext ──────────────────────────────

const loesungsmenge: Lesson = {
  id: "v8-loesungsmenge",
  stageId: STAGE_ID,
  stepNumber: 8,
  title: "Lösungsmenge und Deutung",
  subtitle: "Schnittpunkt, Gerade, leere Menge — und Gleichungssysteme im Sachkontext",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Lösungsmenge, geometrische Deutung und Darstellung von Linearkombinationen`,
  whyItMatters:
    "Dass ein Gleichungssystem keine Lösung hat, ist ein Ergebnis, kein Fehler: Die beiden Messungen widersprechen sich. In der Technik erkennt man das sofort, wenn man die Lösung geometrisch deutet.",
  explanationHtml: `
    <p>Jede lineare Gleichung in zwei Unbekannten ist eine <strong>Gerade</strong> in der Ebene: Aus a₁x + b₁y = c₁ folgt y = −(a₁ : b₁) · x + c₁ : b₁. Ein Gleichungssystem mit zwei Gleichungen fragt also, wo sich zwei Geraden schneiden.</p>
    <ul>
      <li><strong>Genau eine Lösung:</strong> Die Geraden schneiden sich in genau einem Punkt. Das ist der Schnittpunkt.</li>
      <li><strong>Unendlich viele Lösungen:</strong> Die Geraden fallen zusammen. Jeder Punkt dieser Geraden ist eine Lösung.</li>
      <li><strong>Keine Lösung:</strong> Die Geraden sind parallel und verschieden. Sie haben keinen gemeinsamen Punkt, die Lösungsmenge ist leer.</li>
    </ul>
    <p>Im <strong>Sachkontext</strong> arbeitest du in vier Schritten:</p>
    <ul>
      <li><strong>Unbekannte festlegen:</strong> Benenne, was x und y bedeuten (etwa Stückzahlen, Längen in Metern).</li>
      <li><strong>Bedingungen übersetzen:</strong> Jede Bedingung des Textes wird eine Gleichung.</li>
      <li><strong>System lösen:</strong> Gauß-Verfahren, Lösungsmenge bestimmen.</li>
      <li><strong>Deuten und prüfen:</strong> Passt die Lösung zur Aufgabe (Größenordnung, keine negativen Stückzahlen)?</li>
    </ul>
    <p>Dasselbe Muster gilt für Vektoren: Soll c→ aus r · a→ + s · b→ entstehen, so liefert der Ansatz r · a₁ + s · b₁ = c₁ ein Gleichungssystem. Seine Lösung nennt die Faktoren r und s, seine Lösungsmenge sagt, ob eine solche Kombination überhaupt möglich ist.</p>
    <div class="example">x + 2y = 5 und 2x + 4y = 12: Die zweite Gleichung ist das Doppelte der ersten, aber rechts steht 12 statt 10. Beim Subtrahieren bleibt 0 = 2 übrig, ein Widerspruch: Die Geraden sind parallel und verschieden, L = { }. Bei 2x + 4y = 10 fallen die Geraden zusammen und es gibt unendlich viele Lösungen.</div>
    <div class="merke"><strong>Merke:</strong> Ein Gleichungssystem mit zwei Geraden hat einen Schnittpunkt, eine gemeinsame Gerade oder eine leere Menge als Lösungsmenge. Im Sachkontext prüfst du zum Schluss, ob die Lösung zur Aufgabe passt.</div>
  `,
  formulas: [
    {
      name: "Gerade einer linearen Gleichung",
      html: "a₁x + b₁y = c₁ ⇔ y = −(a₁ : b₁) · x + c₁ : b₁",
      quantities: "die Lösungen der Gleichung sind die Punkte der Geraden",
    },
    {
      name: "Lösungsfälle",
      html: "genau eine Lösung (Schnittpunkt) &nbsp;&nbsp; unendlich viele Lösungen (eine Gerade) &nbsp;&nbsp; keine Lösung (leere Menge)",
      quantities: "die geometrische Deutung der Lösungsmenge",
    },
    {
      name: "Vektoren als Gleichungssystem",
      html: "r · a₁ + s · b₁ = c₁ &nbsp;&nbsp; r · a₂ + s · b₂ = c₂",
      quantities: "r, s: die gesuchten Koeffizienten der Linearkombination",
    },
    {
      name: "Schritte der Sachaufgabe",
      html: "Unbekannte festlegen → Bedingungen übersetzen → System lösen → Lösung deuten",
      quantities: "die Reihenfolge, in der eine Sachaufgabe bearbeitet wird",
    },
  ],
  quiz: {
    question: "Zwei Geraden sind parallel und verschieden. Was gilt für das zugehörige Gleichungssystem?",
    options: [
      "Es hat keine Lösung.",
      "Es hat unendlich viele Lösungen.",
      "Es hat genau eine Lösung.",
      "Es hat genau zwei Lösungen.",
    ],
    correctIndex: 0,
    explanation:
      "Parallele, verschiedene Geraden haben keinen gemeinsamen Punkt. Ihre Lösungsmenge ist leer, das Gleichungssystem hat also keine Lösung.",
  },
  lab: {
    kind: "lgs-cases",
    title: "Labor: Die drei Fälle der Lösungsmenge",
    intro:
      "Mit den Reglern t und s änderst du die zweite Gleichung tx + y = s. Beobachte, wann die beiden Geraden sich schneiden, wann sie zusammenfallen und wann sie parallel bleiben.",
    params: [
      { type: "range", key: "t", label: "Parameter t (Koeffizient von x)", unit: "", min: 0, max: 4, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "s", label: "Parameter s (rechte Seite)", unit: "", min: 0, max: 10, step: 0.5, value: 4, digits: 1 },
    ],
    readouts: [
      {
        key: "loesungsmenge",
        label: "Lösungsmenge",
        emphasis: true,
        compute: (v) =>
          solutionSetText(
            solveSystem(
              [
                [1, 2],
                [v.t, 1],
              ],
              [5, v.s],
            ),
            2,
          ),
      },
      {
        key: "geometrie",
        label: "Geometrische Deutung",
        emphasis: true,
        compute: (v) =>
          geometryText(
            solveSystem(
              [
                [1, 2],
                [v.t, 1],
              ],
              [5, v.s],
            ),
          ),
      },
      {
        key: "schnittpunkt",
        label: "Schnittpunkt",
        compute: (v) => {
          const result = solveSystem(
            [
              [1, 2],
              [v.t, 1],
            ],
            [5, v.s],
          );
          if (result.kind !== "einzeln") return "kein Schnittpunkt";
          return `S(${fmt(result.x[0], 2)} | ${fmt(result.x[1], 2)})`;
        },
      },
    ],
    goals: [
      {
        id: "leer",
        text: "Stelle die Parameter so, dass die Lösungsmenge leer ist: die Geraden sind parallel und verschieden.",
        check: (v) =>
          solveSystem(
            [
              [1, 2],
              [v.t, 1],
            ],
            [5, v.s],
          ).kind === "keine",
      },
      {
        id: "gerade",
        text: "Stelle die Parameter so, dass es unendlich viele Lösungen gibt: die Geraden fallen zusammen.",
        check: (v) =>
          solveSystem(
            [
              [1, 2],
              [v.t, 1],
            ],
            [5, v.s],
          ).kind === "unendlich",
      },
      {
        id: "schnitt-12",
        text: "Stelle das System so, dass die Lösung x = 1 und y = 2 ist.",
        check: (v) => {
          const result = solveSystem(
            [
              [1, 2],
              [v.t, 1],
            ],
            [5, v.s],
          );
          return (
            result.kind === "einzeln" &&
            Math.abs(result.x[0] - 1) < 1e-9 &&
            Math.abs(result.x[1] - 2) < 1e-9
          );
        },
      },
    ],
  },
  exercises: [
    {
      id: "sachaufgabe",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const preisA = rng.pick([10, 12, 14, 16]);
          const preisB = preisA - 4;
          const kistenA = 12;
          const kistenB = 8;
          const umsatz = preisA * kistenA + preisB * kistenB;
          return {
            prompt: `Ein Hof verkauft Äpfel und Birnen. Eine Kiste Äpfel bringt ${fmt(preisA)} Euro, eine Kiste Birnen ${fmt(preisB)} Euro. Insgesamt wurden ${fmt(kistenA + kistenB)} Kisten verkauft, der Umsatz betrug ${fmt(umsatz)} Euro. Wie viele Kisten Äpfel und wie viele Kisten Birnen wurden verkauft?`,
            given: [
              `Preis je Kiste Äpfel: ${fmt(preisA)} Euro; Preis je Kiste Birnen: ${fmt(preisB)} Euro`,
              `Insgesamt ${fmt(kistenA + kistenB)} Kisten, Umsatz ${fmt(umsatz)} Euro`,
              "x: Kisten Äpfel, y: Kisten Birnen",
            ],
            formulaHint: `Ansatz: x + y = ${fmt(kistenA + kistenB)} und ${fmt(preisA)}x + ${fmt(preisB)}y = ${fmt(umsatz)}, dann das System lösen.`,
            fields: [
              numberField("Kisten Äpfel =", kistenA, "", 0),
              numberField("Kisten Birnen =", kistenB, "", 0),
            ],
            steps: [
              "Die Menge der Kisten und der Umsatz liefern zwei Gleichungen.",
              `Aus x + y = ${fmt(kistenA + kistenB)} folgt y = ${fmt(kistenA + kistenB)} − x; eingesetzt: ${fmt(preisA)}x + ${fmt(preisB)}(${fmt(kistenA + kistenB)} − x) = ${fmt(umsatz)}.`,
              `Daraus ${fmt(preisA - preisB)}x = ${fmt(umsatz - preisB * (kistenA + kistenB))}, also x = ${fmt(kistenA)} und y = ${fmt(kistenB)}.`,
              `<strong>${fmt(kistenA)} Kisten Äpfel und ${fmt(kistenB)} Kisten Birnen</strong>`,
            ],
            meta: { kistenA, kistenB },
          };
        }
        const r = rng.pick([2, 3]);
        const s = rng.pick([-1, -2]);
        const a = vec(2, rng.int(1, 2), 0);
        const b = vec(1, -1, 0);
        const c = vec(r * a.x + s * b.x, r * a.y + s * b.y, 0);
        return {
          prompt: `Ein Roboterarm kann zwei Grundbewegungen ausführen: a→ = ${vecText(a)} und b→ = ${vecText(b)}. Die gewünschte Bewegung c→ = ${vecText(c)} soll aus r · a→ + s · b→ entstehen. Stelle das Gleichungssystem auf, löse es und deute die Faktoren r und s.`,
          given: [
            `a→ = ${vecText(a)}`,
            `b→ = ${vecText(b)}`,
            `c→ = ${vecText(c)}`,
          ],
          fields: [
            numberField("r =", r, "", 0),
            numberField("s =", s, "", 0),
          ],
          steps: [
            `Ansatz: r · ${vecText(a)} + s · ${vecText(b)} = ${vecText(c)}`,
            `x-Koordinate: ${fmt(a.x)} · r${signPart(b.x)} ${fmt(Math.abs(b.x))} · s = ${fmt(c.x)}; y-Koordinate: ${fmt(a.y)} · r${signPart(b.y)} ${fmt(Math.abs(b.y))} · s = ${fmt(c.y)}`,
            `Daraus folgen r = ${fmt(r)} und s = ${fmt(s)}.`,
            `<strong>r = ${fmt(r)}, s = ${fmt(s)}</strong>`,
          ],
          meta: { r, s },
        };
      },
    },
    {
      id: "parameter-finden",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const k = rng.pick([2, 3]);
          const m = rng.pick([4, 5, 6]);
          const t = 2 * m;
          return {
            prompt: `Das Gleichungssystem x + ${fmt(k)}y = ${fmt(m)} und 2x + ${fmt(2 * k)}y = t hat unendlich viele Lösungen. Bestimme t.`,
            given: [`x + ${fmt(k)}y = ${fmt(m)}`, `2x + ${fmt(2 * k)}y = t`],
            formulaHint:
              "Unendlich viele Lösungen gibt es, wenn die zweite Gleichung ein Vielfaches der ersten ist.",
            fields: [numberField("t =", t, "", 0)],
            steps: [
              `Die zweite Gleichung ist das Doppelte der ersten, wenn auf der rechten Seite ebenfalls das Doppelte steht.`,
              `Doppeltes von ${fmt(m)} ist ${fmt(t)}.`,
              `<strong>t = ${fmt(t)}</strong>`,
            ],
            meta: { t },
          };
        }
        const a = rng.pick([2, 3]);
        const b = rng.pick([2, 3, 4]);
        const c = rng.pick([4, 5]);
        const x0 = rng.pick([1, 2]);
        const t = (a - c) * x0 + b;
        return {
          prompt: `Die Geraden y = ${fmt(a)}x + ${fmt(b)} und y = ${fmt(c)}x + t schneiden sich in genau einem Punkt. Dieser Punkt hat die x-Koordinate ${fmt(x0)}. Bestimme t.`,
          given: [
            `g₁: y = ${fmt(a)}x + ${fmt(b)}`,
            `g₂: y = ${fmt(c)}x + t`,
            `Im Schnittpunkt gilt für beide Geraden derselbe y-Wert; die x-Koordinate ist ${fmt(x0)}`,
          ],
          fields: [numberField("t =", t, "", 0)],
          steps: [
            `Der Schnittpunkt liegt auf g₁, also ist y = ${fmt(a)} · ${fmt(x0)} + ${fmt(b)} = ${fmt(a * x0 + b)}.`,
            `Er liegt auch auf g₂, also ${fmt(c)} · ${fmt(x0)} + t = ${fmt(a * x0 + b)}.`,
            `<strong>t = ${fmt(t)}</strong>`,
          ],
          meta: { t },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du deutest Lösungsmenge geometrisch, löst Sachaufgaben mit linearen Gleichungssystemen und findest Koeffizienten von Linearkombinationen.",
};

export const STAGE_VEKTOREN: Stage = {
  id: STAGE_ID,
  stageNumber: 4,
  title: "Vektoren und lineare Gleichungssysteme",
  subtitle: "Schrägbilder, besondere Lagen, Vektoren, Linearkombinationen, Gauß-Verfahren",
  icon: "🧭",
  accent: "#ea580c",
  badgeTitle: "Vektor-Profi",
  lehrplanLabel: "LB 4 (nur Technik)",
  lessons: [
    schraegbild,
    besondereLagen,
    vektoren,
    ortsvektoren,
    linearkombination,
    lagenDerVektoren,
    gleichungssysteme,
    loesungsmenge,
  ],
};
