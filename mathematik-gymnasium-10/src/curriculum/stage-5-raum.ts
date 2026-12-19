import { fmt } from "../exercises/format";
import type { LabDefinition, LabGoal } from "../model/types";
import {
  Q,
  exercises,
  formula,
  goals,
  lesson,
  practice,
  range,
} from "./builders";
import { choiceField, exactNumber as numeric } from "./helpers";

export const coneVolume = (r: number, h: number) => (Math.PI * r * r * h) / 3;
export const coneSlant = (r: number, h: number) => Math.hypot(r, h);
export const sectorAngle = (r: number, h: number) =>
  (360 * r) / coneSlant(r, h);
export const sphereVolume = (r: number) => (4 * Math.PI * r ** 3) / 3;
export const sphereArea = (r: number) => 4 * Math.PI * r ** 2;
export const polygonArea = (r: number, sides: number) =>
  (sides * r * r * Math.sin((2 * Math.PI) / sides)) / 2;

const radii = () => range("r", "Radius in cm", 1, 8, 3);
const heights = () => range("h", "Höhe in cm", 2, 12, 4);
const geometry = (
  kind: string,
  title: string,
  intro: string,
  tasks: LabGoal[],
): LabDefinition => ({
  kind,
  title,
  intro,
  params: [range("r", "Radius / halbe Grundkante in cm", 1, 8, 3), heights()],
  readouts: [
    {
      key: "s",
      label: "Mantellinie / Seitenhöhe",
      unit: "cm",
      digits: 2,
      emphasis: true,
      compute: ({ r, h }) => coneSlant(r, h),
    },
    {
      key: "angle",
      label: "Sektorwinkel des Kegelnetzes",
      unit: "°",
      digits: 1,
      compute: ({ r, h }) => sectorAngle(r, h),
    },
  ],
  goals: tasks,
});

const rotation: LabDefinition = {
  kind: "rotation",
  title: "Ebene Figuren um eine Achse drehen",
  intro:
    "Wähle die Ausgangsfigur. Ziehe den Winkelregler, um die Drehung zu verfolgen. Die Projektion zeigt Vorder- und Rückseite der gedrehten Geraden; gestrichelte Linien markieren den vollständigen Körper.",
  params: [
    {
      type: "choice",
      key: "shape",
      label: "Rotierende Figur",
      value: 0,
      options: [
        { value: 0, label: "Rechteck → Zylinder" },
        { value: 1, label: "Rechtwinkliges Dreieck → Kegel" },
        { value: 2, label: "Halbkreisfläche → Kugel" },
      ],
    },
    range("turn", "Drehwinkel in Grad", 0, 360, 0, 5),
    radii(),
    { ...heights(), showIf: ({ shape }) => shape !== 2 },
  ],
  readouts: [
    {
      key: "shape",
      label: "Körper bei voller Drehung",
      compute: ({ shape }) => ["Zylinder", "Kegel", "Kugel"][shape],
    },
    {
      key: "turn",
      label: "Anteil einer Umdrehung",
      unit: "%",
      digits: 1,
      compute: ({ turn }) => (100 * turn) / 360,
    },
  ],
  goals: goals(
    [
      "Drehe das Rechteck einmal ganz um seine Seitenkante.",
      ({ shape, turn }) => shape === 0 && turn === 360,
    ],
    [
      "Drehe das rechtwinklige Dreieck um eine Kathete um 180°.",
      ({ shape, turn }) => shape === 1 && turn === 180,
    ],
    [
      "Drehe die Halbkreisfläche um ihren Durchmesser um 360°.",
      ({ shape, turn }) => shape === 2 && turn === 360,
    ],
  ),
};

const slices: LabDefinition = {
  kind: "slices",
  title: "Gleich hohe Schnitte vergleichen",
  intro:
    "Verschiebe die beiden Körper seitlich und ziehe die Schnittlinie nach oben. Die gelben Flächen liegen auf derselben Höhe.",
  params: [
    range("height", "Schnitthöhe in Prozent", 0, 100, 25, 5),
    range("offset", "Seitliche Verschiebung", 0, 40, 0),
    {
      type: "choice",
      key: "shape",
      label: "Körperpaar",
      value: 0,
      options: [
        { value: 0, label: "Gerades und schiefes Prisma" },
        { value: 1, label: "Zwei Pyramiden" },
      ],
    },
  ],
  readouts: [
    {
      key: "ratio",
      label: "Schnittfläche im Verhältnis zur Grundfläche",
      unit: "%",
      digits: 1,
      emphasis: true,
      compute: ({ shape, height }) =>
        100 * (shape === 0 ? 1 : (1 - height / 100) ** 2),
    },
  ],
  goals: goals(
    [
      "Verschiebe das zweite Prisma bei einem Schnitt auf halber Höhe.",
      ({ shape, height, offset }) =>
        shape === 0 && height === 50 && offset >= 15,
    ],
    [
      "Stelle eine Pyramide ein und finde ein Viertel der Grundfläche als Schnittfläche.",
      ({ shape, height }) => shape === 1 && height === 50,
    ],
    [
      "Schneide eine schiefe Pyramide an der Spitze.",
      ({ shape, height, offset }) =>
        shape === 1 && height === 100 && offset >= 15,
    ],
  ),
};

const cone: LabDefinition = {
  kind: "cone",
  title: "Vom Vieleck zum Kegel",
  intro:
    "Ziehe den Griff für die Eckenanzahl. Links ändert sich das Netz des Kegels mit r und h; rechts wächst die Grundfläche der einbeschriebenen Pyramide in den Kreis hinein.",
  params: [
    radii(),
    heights(),
    range("sides", "Ecken der einbeschriebenen Pyramide", 3, 32, 4),
  ],
  readouts: [
    {
      key: "sector",
      label: "Sektorwinkel",
      unit: "°",
      digits: 1,
      compute: ({ r, h }) => sectorAngle(r, h),
    },
    {
      key: "mantle",
      label: "Kegelmantelfläche",
      unit: "cm²",
      digits: 2,
      compute: ({ r, h }) => Math.PI * r * coneSlant(r, h),
    },
    {
      key: "v",
      label: "Kegelvolumen",
      unit: "cm³",
      digits: 2,
      emphasis: true,
      compute: ({ r, h }) => coneVolume(r, h),
    },
    {
      key: "vp",
      label: "Pyramidenvolumen",
      unit: "cm³",
      digits: 2,
      compute: ({ r, h, sides }) => (polygonArea(r, sides) * h) / 3,
    },
  ],
  goals: goals(
    [
      "Stelle r = 6 cm und h = 8 cm für eine Mantellinie von 10 cm ein.",
      ({ r, h }) => r === 6 && h === 8,
    ],
    [
      "Wähle 12 Ecken und vergleiche die Grundflächen.",
      ({ sides }) => sides === 12,
    ],
    [
      "Nähere den Kegel bei mindestens 24 Grundflächenecken und r = 4 cm an.",
      ({ sides, r }) => sides >= 24 && r === 4,
    ],
  ),
};

const sphere: LabDefinition = {
  kind: "sphere",
  title: "Kugelschnitte und Größenverhältnisse",
  intro:
    "Ziehe die Schnittebene zwischen Mitte und Pol. Die zweite Zeichnung legt einen Kreisquerschnitt in den Zylinder und zeigt den ergänzenden Kegelquerschnitt an derselben Höhe.",
  params: [
    range("r", "Kugelradius in cm", 1, 8, 3),
    range("z", "Schnitthöhe als Prozent des Radius", 0, 100, 25, 5),
  ],
  readouts: [
    {
      key: "a",
      label: "Kugelschnittfläche",
      unit: "cm²",
      digits: 2,
      emphasis: true,
      compute: ({ r, z }) => Math.PI * r * r * (1 - (z / 100) ** 2),
    },
    {
      key: "v",
      label: "Kugelvolumen",
      unit: "cm³",
      digits: 2,
      compute: ({ r }) => sphereVolume(r),
    },
    {
      key: "o",
      label: "Kugeloberfläche",
      unit: "cm²",
      digits: 2,
      compute: ({ r }) => sphereArea(r),
    },
  ],
  goals: goals(
    [
      "Schneide die Kugel in ihrer Mitte und erzeuge einen Großkreis.",
      ({ z }) => z === 0,
    ],
    ["Schiebe die Ebene bis zum oberen Pol.", ({ z }) => z === 100],
    [
      "Verdopple den Start-Radius von 3 cm und schneide auf halber Höhe zwischen Mitte und Pol.",
      ({ z, r }) => z === 50 && r === 6,
    ],
  ),
};

const prismVolume = formula(
  "Volumen eines Prismas",
  "V = G · h",
  "h ist der senkrechte Abstand der Grund- und Deckebene",
);
const tipVolume = formula(
  "Pyramiden- und Kegelvolumen",
  "V = G · h : 3",
  "G = Grundfläche; im Kreiskegel gilt G = π · r²",
);
const coneSurface = formula(
  "Gerader Kreiskegel",
  "s = √(r² + h²); M = π · r · s; O = π · r² + M",
  "r = Grundradius, h = senkrechte Höhe, s = Mantellinie",
);
const ball = formula(
  "Kugel",
  "V = 4 · π · r³ : 3; O = 4 · π · r²",
  "r ist der Radius",
);
export const SOLIDS = [
  lesson(
    "koerpernetze",
    "Pyramiden und Kegel zeichnen",
    "Schrägbilder und Netze lesen",
    "Schrägbild und Netz zeigen verschiedene Eigenschaften desselben Körpers.",
    "Zeichne für ein Schrägbild zuerst die Grundfläche. Kanten nach hinten erscheinen schräg und kürzer; verdeckte Kanten zeichnest du gestrichelt. Setze bei einem geraden Körper den Fuß der Höhe in die Mitte der Grundfläche und die Spitze senkrecht darüber. Verbinde die Spitze mit den Ecken beziehungsweise mit den seitlichen Randpunkten des Kreises. Ein Körpernetz zeigt die echten Formen: Die quadratische Pyramide hat ein Quadrat mit vier Dreiecken, der Kegel einen Kreis und einen Kreissektor mit Mantellinie als Sektorradius. Die Dreieckshöhe der geraden quadratischen Pyramide reicht von der Spitze zur Mitte einer Grundkante.",
    "Bei Grundkante 6 cm und Höhe 4 cm hat eine gerade quadratische Pyramide die Seitenhöhe 5 cm, da 3² + 4² = 5². Das Netz besteht aus einem Quadrat mit 6 cm Seitenlänge und vier Dreiecken mit 6 cm Grundseite und 5 cm Dreieckshöhe.",
    "Zeichne im Netz wahre Kantenlängen und unterscheide senkrechte Körperhöhe, Seitenhöhe und Seitenkante.",
    [
      formula(
        "Netz einer geraden quadratischen Pyramide",
        "O = G + M; M = 4 · (a · s : 2)",
        "a = Grundkante, s = Höhe der seitlichen Dreiecke",
      ),
    ],
    Q(
      "Welche Teile gehören zum Netz eines geraden Kreiskegels?",
      "Ein Kreis und ein Kreissektor",
      "Zwei Kreise und ein Rechteck",
      "Ein Kreis und ein Dreieck",
      "Der Mantel rollt zu einem Ausschnitt eines Kreises mit dem Radius s ab.",
    ),
    geometry(
      "nets",
      "Vom Schrägbild zum Netz",
      "Ziehe am Maßgriff und beobachte, welche Kanten im Schrägbild denselben Strecken im Netz entsprechen.",
      goals(
        [
          "Finde die Seitenhöhe 10 cm mit halber Grundkante 6 cm und Höhe 8 cm.",
          ({ r, h }) => r === 6 && h === 8,
        ],
        [
          "Stelle für den Kegel h = r = 5 cm ein und vergleiche das Grundmaß mit dem Sektorradius.",
          ({ r, h }) => r === 5 && h === 5,
        ],
        [
          "Zeige am Netz, wie ein höherer Körper bei unveränderter Grundkante die Seitenfläche vergrößert.",
          ({ r, h }) => r === 3 && h === 8,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const r = rng.int(2, 7),
          h = rng.int(3, 9);
        const s = coneSlant(r, h);
        return practice(
          level,
          `Eine gerade quadratische Pyramide hat Grundkante ${2 * r} cm und Höhe ${h} cm. Skizziere das Schrägbild. Berechne die Höhe eines seitlichen Dreiecks und beschrifte damit das Netz.`,
          `Für ein Pappmodell einer geraden Pyramide mit quadratischer Grundkante ${2 * r} cm und Höhe ${h} cm schneidest du vier gleiche Seitendreiecke aus. Wie viel Fläche hat die Pappe für alle vier ohne Klebelaschen?`,
          [
            numeric(
              level === 1 ? "s =" : "M =",
              level === 1 ? s : 4 * r * s,
              level === 1 ? "cm" : "cm²",
              2,
              [
                level === 1 ? Math.hypot(2 * r, h) : r * s,
                level === 1
                  ? "Die waagrechte Kathete führt nur bis zur Mitte einer Grundkante und ist halb so lang wie die Grundkante."
                  : "Das ist die Fläche eines Seitendreiecks. Das Netz hat vier davon.",
              ],
            ),
          ],
          "Die halbe Grundkante und Körperhöhe sind die Katheten. Im Netz addierst du vier Dreiecksflächen.",
          `s = √(${r}² + ${h}²) ≈ ${fmt(s)} cm.`,
          level === 1 ? fmt(s) : `${fmt(4 * r * s)} cm²`,
        );
      },
      (rng, level) => {
        const r = rng.int(2, 8),
          h = rng.int(3, 12),
          s = coneSlant(r, h);
        return practice(
          level,
          `Skizziere Schrägbild und Netz für einen geraden Kegel mit r = ${r} cm, h = ${h} cm. Welchen Radius hat der Mantelsektor?`,
          `Ein Bastelbogen für einen geraden Kegel mit r = ${r} cm, h = ${h} cm zeigt einen Mantelsektor mit Radius ${r} cm. Wie viele Zentimeter muss der Sektorradius länger sein?`,
          [
            numeric("Länge =", level === 1 ? s : s - r, "cm", 2, [
              level === 1 ? r : s,
              level === 1
                ? "Das ist der Grundkreisradius. Der Sektorradius ist die längere Mantellinie."
                : "Das ist der richtige Sektorradius. Gesucht ist seine Verlängerung gegenüber dem bisherigen Radius.",
            ]),
          ],
          "Der Sektorradius reicht von der Kegelspitze bis zum Rand des Grundkreises.",
          `Berechne die Mantellinie s = √(${r}² + ${h}²).`,
          fmt(level === 1 ? s : s - r),
        );
      },
    ),
  ),
  lesson(
    "rotationskoerper",
    "Zylinder, Kegel und Kugel als Rotationskörper",
    "Körper aus ebenen Figuren erzeugen",
    "Die Drehachse erklärt, wo Radius und Höhe eines Rotationskörpers herkommen.",
    "Ein Rechteck rotiert um eine seiner Seiten zu einem geraden Kreiszylinder. Ein rechtwinkliges Dreieck rotiert um eine Kathete zu einem geraden Kreiskegel. Bei Rotation einer Halbkreisfläche um ihren Durchmesser entsteht eine Kugel. Jeder Punkt der ebenen Figur zeichnet einen Kreis, dessen Radius sein senkrechter Abstand zur Drehachse ist. Die vollständige Fläche füllt bei der Drehung das Volumen.",
    "Ein rechtwinkliges Dreieck mit Katheten 6 cm und 8 cm dreht sich um die 8-cm-Kathete. Der Kegel hat h = 8 cm, r = 6 cm und Mantellinie 10 cm. Drehst du um die andere Kathete, vertauschen sich Höhe und Radius. Die Mantellinie bleibt gleich.",
    "Die Strecke auf der Drehachse bestimmt die Länge des Körpers, der größte Abstand zur Achse bestimmt den Radius.",
    [
      formula(
        "Drehachsen",
        "Rechteckseite → Zylinder; Kathete → Kegel; Durchmesser → Kugel",
        "Die ebene Ausgangsfigur rotiert vollständig um die genannte Achse",
      ),
    ],
    Q(
      "Welche Drehung erzeugt eine Kugel?",
      "Eine Halbkreisfläche rotiert um ihren Durchmesser.",
      "Eine Halbkreisfläche rotiert um eine Tangente.",
      "Ein Rechteck rotiert um seine Seitenkante.",
      "Der Durchmesser wird zur Kugelachse; die Randkurve erzeugt die Kugeloberfläche.",
    ),
    rotation,
    exercises(
      (rng, level) => {
        const a = rng.int(3, 7),
          b = a + rng.int(1, 4);
        return practice(
          level,
          `Ein Rechteck mit Seiten ${a} cm und ${b} cm rotiert um die längere Seite. Bestimme den Radius.`,
          `Ein Rechteck ${a} cm × ${b} cm kann um jede der beiden Seiten rotieren. Welche Achse erzeugt den Zylinder mit der größeren Grundfläche, und welchen Radius hat dieser Zylinder?`,
          level === 1
            ? [
                numeric("r =", a, "cm", 0, [
                  b,
                  "Die längere Seite liegt auf der Achse und ist daher die Höhe. Der Radius steht senkrecht zur Achse.",
                ]),
              ]
            : [
                choiceField(
                  "Drehachse",
                  ["Kürzere Seite", "Längere Seite"],
                  0,
                  {
                    "Längere Seite":
                      "Um den größeren Grundkreis zu erhalten, muss die längere Seite den Radius bilden. Sie steht dann senkrecht zur Achse.",
                  },
                ),
                numeric("r =", b, "cm", 0, [
                  a,
                  "Die kürzere Seite liegt auf der Drehachse. Der Radius ist die Länge der anderen Seite.",
                ]),
              ],
          "Die Seite auf der Achse gibt die Höhe; die senkrechte Seite gibt den Radius.",
          level === 1
            ? `Bei h = ${b} cm gilt r = ${a} cm.`
            : `Bei h = ${a} cm gilt r = ${b} cm.`,
          level === 1
            ? `${a} cm`
            : `Drehung um die kürzere Seite; Radius ${b} cm.`,
        );
      },
      (rng, level) => {
        const r = rng.int(3, 9);
        return practice(
          level,
          `Eine Halbkreisfläche mit Radius ${r} cm rotiert um ihren Durchmesser. Bestimme den Kugeldurchmesser.`,
          `Für eine Kugel mit Durchmesser ${2 * r} cm wird eine ebene Schablone mit einer geraden Drehkante gebaut. Welcher Radius und welche Form sind nötig?`,
          level === 1
            ? [
                numeric("Durchmesser =", 2 * r, "cm", 0, [
                  r,
                  "Das ist der Radius. Der Durchmesser ist doppelt so groß.",
                ]),
              ]
            : [
                numeric("Schablonenradius =", r, "cm", 0, [
                  2 * r,
                  "Die gerade Drehkante ist der Durchmesser. Halbiere ihn für den Radius.",
                ]),
                choiceField(
                  "Form",
                  ["Halbkreisfläche", "Rechteck", "Rechtwinkliges Dreieck"],
                  0,
                  {
                    Rechteck:
                      "Ein Rechteck erzeugt einen Zylinder. Die gesuchte Figur hat einen Kreisrand.",
                    "Rechtwinkliges Dreieck":
                      "Ein rechtwinkliges Dreieck erzeugt einen Kegel. Die gesuchte Figur hat einen Kreisrand.",
                  },
                ),
              ],
          "Die gerade Kante ist der Durchmesser der Halbkreisfläche.",
          `Der Durchmesser ist das Doppelte des Radius: ${2 * r} cm = 2 · ${r} cm.`,
          level === 1 ? `${2 * r} cm` : `Halbkreisfläche mit Radius ${r} cm.`,
        );
      },
    ),
  ),
  lesson(
    "prisma-und-pyramide",
    "Cavalieri, Prisma und Pyramide",
    "Volumen mit parallelen Schichten begründen",
    "Seitliches Verschieben kann die Form verändern, obwohl das Volumen gleich bleibt.",
    "Bei Cavalieri vergleichst du zwei Körper gleicher Höhe: Sind auf jeder Höhe die parallelen Schnittflächen gleich groß, sind die Volumina gleich. Ein schiefes Prisma hat dieselben Grundflächenschnitte wie das gerade Prisma, also V = G · h. Für gleich hohe Pyramiden mit gleicher Grundfläche schrumpft jeder parallele Schnitt im selben Verhältnis: Auf Höhe z ist die Länge um den Faktor 1 − z : h skaliert und die Fläche um dessen Quadrat. So haben solche Pyramiden gleiches Volumen. Ein Würfel lässt sich in sechs gleich große Pyramiden mit Würfelflächen als Grundflächen und dem Mittelpunkt als Spitze zerlegen. Für jede gilt V = G · h : 3. Strecken in Höhen- oder Grundflächenrichtung skaliert beide Volumina im gleichen Verhältnis; gleich große Schnitte übertragen die Formel auf weitere Grundformen.",
    "Zwei Prismen mit G = 24 cm² und senkrechter Höhe 9 cm haben je 216 cm³, auch wenn eines schief ist. Eine Pyramide mit derselben Grundfläche und Höhe hat 72 cm³. Auf halber Höhe beträgt ihr Schnittflächeninhalt 6 cm².",
    "Vergleiche gleich hoch liegende Schnitte und benutze in allen Volumenformeln die senkrechte Höhe.",
    [
      prismVolume,
      tipVolume,
      formula(
        "Pyramidenschnitt",
        "G(z) = G · (1 − z : h)²",
        "z ist die Höhe über der Grundfläche",
      ),
    ],
    Q(
      "Wie groß ist die Schnittfläche einer Pyramide auf halber Höhe?",
      "Ein Viertel der Grundfläche",
      "Die Hälfte der Grundfläche",
      "Ein Drittel der Grundfläche",
      "Die Seitenlängen halbieren sich; die Flächen skalieren quadratisch.",
    ),
    slices,
    exercises(
      (rng, level) => {
        const G = rng.int(8, 24),
          h = rng.int(2, 9);
        return practice(
          level,
          `Berechne das Volumen eines schiefen Prismas mit G = ${G} cm² und senkrechter Höhe ${h} cm.`,
          `Ein schiefes Prisma mit Grundfläche ${G} cm² hat das Volumen ${G * h} cm³. Damit soll eine Pyramide gleicher Grundfläche und Höhe verglichen werden. Bestimme die Höhe und das Pyramidenvolumen.`,
          level === 1
            ? [
                numeric("V =", G * h, "cm³", 2, [
                  (G * h) / 3,
                  "Der Faktor ein Drittel gehört zur Pyramide. Beim Prisma sind alle parallelen Schnitte gleich groß.",
                ]),
              ]
            : [
                numeric("h =", h, "cm", 2, [
                  h * 3,
                  "Berechne die Höhe aus dem Prismenvolumen. Dafür gilt V = G · h.",
                ]),
                numeric("V =", (G * h) / 3, "cm³", 2, [
                  G * h,
                  "Das ist das Prismenvolumen. Die Pyramide hat ein Drittel davon.",
                ]),
              ],
          "Beim Prisma gilt V = G · h, eine Pyramide mit gleichem G und h hat ein Drittel des Volumens.",
          `V<sub>Prisma</sub> = ${G} · ${h}.`,
          level === 1
            ? `${G * h} cm³`
            : `h = ${h} cm; V ≈ ${fmt((G * h) / 3)} cm³.`,
        );
      },
      (rng, level) => {
        const G = 16 * rng.int(2, 8);
        const factor = rng.pick([0.25, 0.5, 0.75]);
        return practice(
          level,
          `Eine Pyramide mit G = ${G} cm² wird bei ${fmt(factor * 100)} % ihrer Höhe parallel zur Grundfläche geschnitten. Berechne die Schnittfläche.`,
          `Bei einer Pyramide mit Grundfläche ${G} cm² misst ein paralleler Schnitt ${fmt(G * (1 - factor) ** 2)} cm². In welcher relativen Höhe über der Grundfläche liegt der Schnitt?`,
          [
            numeric(
              level === 1 ? "Fläche =" : "Höhe =",
              level === 1 ? G * (1 - factor) ** 2 : factor * 100,
              level === 1 ? "cm²" : "%",
              2,
              [
                level === 1 ? G * (1 - factor) : 100 * (1 - factor) ** 2,
                level === 1
                  ? "Die Schnittfläche ändert sich quadratisch. Quadriere den Längenfaktor, bevor du mit der Grundfläche multiplizierst."
                  : "Das ist der Flächenanteil. Ziehe die Wurzel für den Längenanteil und rechne die Höhe von der Grundfläche aus.",
              ],
              ...(level === 2
                ? [
                    [
                      100 * (1 - factor),
                      "Das ist der relative Abstand von der Spitze. Die Frage misst von der Grundfläche aus.",
                    ] as [number, string],
                  ]
                : []),
            ),
          ],
          "Der Längenfaktor ist die Wurzel des Flächenverhältnisses. Von der Spitze aus entspricht er dem Anteil an der Höhe.",
          `Für den Schnitt gilt G(z) : G = (1 − z : h)².`,
          fmt(level === 1 ? G * (1 - factor) ** 2 : factor * 100),
        );
      },
    ),
  ),
  lesson(
    "kegel",
    "Kegelmantel und Kegelvolumen",
    "Kreissektor und Pyramiden-Grenzfall",
    "Beim Planen eines Trichters brauchst du für das Material die Mantelfläche und für seine Kapazität das Volumen.",
    "Der Mantel eines geraden Kreiskegels ist ein Sektor mit Radius s. Sein Bogen muss genau auf den Randkreis der Grundfläche passen. Also gilt Bogenanteil = 2πr : 2πs = r : s. Für die Mantelfläche folgt M = (r : s) · πs² = πrs. Das Volumen ergibt sich, wenn einbeschriebene regelmäßige Vielecke den Grundkreis immer genauer füllen. Die zugehörigen Pyramiden behalten dieselbe Höhe; ihre Volumina nähern sich πr²h : 3.",
    "Bei r = 6 cm und h = 8 cm gilt s = 10 cm. Der Sektorwinkel ist 216°. Die Mantelfläche ist 60π cm², die gesamte Oberfläche 96π cm² und das Volumen 96π cm³.",
    "Der Sektorradius ist die Mantellinie. Der Kreisbogen im Netz entspricht dem Umfang des Grundkreises.",
    [
      coneSurface,
      tipVolume,
      formula(
        "Winkel des Kegelsektors",
        "α = 360° · r : s",
        "Der Sektor hat den Radius s",
      ),
    ],
    Q(
      "Was wird beim Abrollen des Kegelmantels zur Bogenlänge des Sektors?",
      "Der Umfang des Grundkreises",
      "Der Durchmesser des Grundkreises",
      "Die senkrechte Körperhöhe",
      "Der Sektorbogen wird beim Zusammenrollen mit dem Rand des Grundkreises verbunden.",
    ),
    cone,
    exercises(
      (rng, level) => {
        const r = rng.int(2, 7),
          h = rng.int(4, 10),
          s = coneSlant(r, h);
        const answer = Math.PI * r * s + (level === 1 ? 0 : Math.PI * r ** 2);
        return practice(
          level,
          `Berechne die Mantelfläche eines geraden Kreiskegels mit Radius ${r} cm und Höhe ${h} cm.`,
          `Ein Pappmodell eines geraden Kegels mit Durchmesser ${2 * r} cm und Höhe ${h} cm soll unten geschlossen sein. Wie viel Pappe wird insgesamt ohne Klebelaschen benötigt?`,
          [
            numeric(
              level === 1 ? "M =" : "O =",
              answer,
              "cm²",
              2,
              [
                answer / Math.PI,
                "In beiden Flächenformeln steht π. Multipliziere damit.",
              ],
              [
                level === 1 ? Math.PI * r * h : Math.PI * r * s,
                level === 1
                  ? "Der Mantel verwendet die schräge Mantellinie s, nicht die senkrechte Höhe."
                  : "Das ist nur die Mantelfläche. Addiere den Grundkreis, weil das Pappmodell unten geschlossen ist.",
              ],
            ),
          ],
          "Halbiere gegebenenfalls den Durchmesser, bestimme s mit Pythagoras und denke an den Grundkreis.",
          `s = √(${r}² + ${h}²); der Mantel ist π · ${r} · s.`,
          `${fmt(answer)} cm²`,
        );
      },
      (rng, level) => {
        const r = rng.int(3, 8),
          h = rng.int(4, 12);
        const answer = level === 1 ? coneVolume(r, h) : 2 * coneVolume(r, h);
        return practice(
          level,
          `Berechne das Volumen eines Kegels mit Radius ${r} cm und Höhe ${h} cm.`,
          `Ein kegelförmiges Gefäß mit Radius ${r} cm und Höhe ${h} cm wird vollständig gefüllt und in einen Zylinder derselben Grundfläche und Höhe ausgeleert. Welches Volumen ist im Zylinder noch frei?`,
          [
            numeric(
              "V =",
              answer,
              "cm³",
              2,
              [
                answer / Math.PI,
                "Die Grundfläche ist ein Kreis. Setze π · r² in die Volumenrechnung ein.",
              ],
              [
                level === 1 ? 3 * answer : coneVolume(r, h),
                level === 1
                  ? "Das ist das Zylindervolumen. Der Kegel hat ein Drittel davon."
                  : "Das ist das eingefüllte Kegelvolumen. Gesucht ist der verbleibende Platz im Zylinder.",
              ],
            ),
          ],
          "Das volle Kegelvolumen ist ein Drittel des entsprechenden Zylindervolumens.",
          `V<sub>Zylinder</sub> = π · ${r}² · ${h}; V<sub>Kegel</sub> = V<sub>Zylinder</sub> : 3.`,
          `${fmt(answer)} cm³`,
        );
      },
    ),
  ),
  lesson(
    "kugel",
    "Kugeloberfläche und Kugelvolumen",
    "Schnittvergleich und Skalierung",
    "Die Größe einer Kugel bestimmt, wie viel Material sie braucht und wie viel sie fasst.",
    "Für das Volumen vergleichst du eine Halbkugel mit dem umgebenden Zylinder der Höhe r, aus dem ein Kegel ausgespart ist. Bei Höhe z über dem Äquator hat der Kugelschnitt den Radius √(r² − z²). Der ausgesparte Kegel hat auf derselben Höhe Radius z und im Zylinder bleibt die Fläche πr² − πz². Damit hat die Halbkugel nach Cavalieri das Volumen πr³ − πr³ : 3. Für die Oberfläche stelle dir viele kleine Flächenstücke vor: Mit dem Kugelmittelpunkt als Spitze bilden sie sehr flache Grundflächen schmaler Pyramiden mit Höhe ungefähr r. In der Verfeinerung gilt V = O · r : 3. Aus V = 4πr³ : 3 folgt O = 4πr².",
    "Für r = 3 cm erhältst du V = 36π cm³ und O = 36π cm². Bei r = 6 cm vervierfacht sich die Oberfläche und verachtfacht sich das Volumen.",
    "Oberflächen wachsen mit dem Quadrat des Radiusfaktors, Volumina mit seiner dritten Potenz.",
    [
      ball,
      formula(
        "Schnittfläche der Kugel",
        "A(z) = π · (r² − z²)",
        "z ist der Abstand zur Mittelebene",
      ),
    ],
    Q(
      "Wie lautet das Volumen einer Kugel mit Radius r?",
      "Vier Drittel mal π mal r³",
      "Vier mal π mal r²",
      "Ein Drittel mal π mal r³",
      "Die beiden gleich großen Halbkugeln haben je zwei Drittel des Volumens eines Zylinders mit Radius und Höhe r.",
    ),
    sphere,
    exercises(
      (rng, level) => {
        const r = rng.int(2, 9);
        return practice(
          level,
          `Berechne das Volumen einer Kugel mit Radius ${r} cm.`,
          `Aus zwei massiven Halbkugeln mit Durchmesser ${2 * r} cm wird eine Kugel zusammengesetzt. Wie viel Material steckt insgesamt darin und wie groß ist ihre äußere Oberfläche?`,
          [
            numeric(
              "V =",
              sphereVolume(r),
              "cm³",
              2,
              [
                sphereVolume(r) / Math.PI,
                "Der Kreisfaktor π gehört zur Volumenformel der Kugel.",
              ],
              [
                sphereVolume(r) / 2,
                "Das ist das Volumen einer Halbkugel. Für die ganze Kugel brauchst du beide Hälften.",
              ],
            ),
            ...(level === 1
              ? []
              : [
                  numeric("O =", sphereArea(r), "cm²", 2, [
                    sphereArea(r) + 2 * Math.PI * r ** 2,
                    "Die beiden ebenen Klebeflächen liegen innen. Sie zählen nicht zur Außenfläche.",
                  ]),
                ]),
          ],
          "Der Durchmesser ist doppelt so groß wie der Radius. Die Fuge liegt im Inneren.",
          `V = 4 · π · ${r}³ : 3 und O = 4 · π · ${r}².`,
          level === 1
            ? `${fmt(sphereVolume(r))} cm³`
            : `${fmt(sphereVolume(r))} cm³, ${fmt(sphereArea(r))} cm².`,
        );
      },
      (rng, level) => {
        const factor = rng.pick([2, 3, 4]);
        return practice(
          level,
          `Der Radius einer Kugel wird mit ${factor} multipliziert. Mit welchem Faktor wächst die Oberfläche?`,
          `Zwei kugelförmige Behälter unterscheiden sich im Volumen um den Faktor ${factor ** 3}. Mit welchem Faktor ist ihre Oberfläche verschieden?`,
          [
            numeric(
              "Oberflächenfaktor =",
              factor ** 2,
              "",
              0,
              [
                factor,
                "Das ist der Radiusfaktor. Die Oberfläche ändert sich mit seinem Quadrat.",
              ],
              [
                factor ** 3,
                "Das ist der Volumenfaktor. Die Fläche wächst nur mit der zweiten Potenz des Radiusfaktors.",
              ],
            ),
          ],
          "Bestimme bei bekanntem Volumenfaktor zuerst den Radiusfaktor durch die dritte Wurzel.",
          `Vom Radius zur Fläche wird quadriert: ${factor}².`,
          String(factor ** 2),
        );
      },
    ),
  ),
  lesson(
    "raumprobleme",
    "Raumgeometrie in Anwendungen",
    "Querschnitte, Winkel und kombinierte Körper",
    "In einer Querschnittsskizze erkennst du, welche Strecken und Formeln zu deinem Problem passen.",
    "Zeichne bei einem geraden Kegel durch die Achse, dann siehst du ein rechtwinkliges Dreieck mit r, h und s. Der Neigungswinkel der Mantellinie gegen die Grundfläche erfüllt tan α = h : r. In einem parallelen Schnitt sind die Teildreiecke ähnlich, also wachsen Schnittkreisradius und Abstand von der Spitze proportional. Bei zusammengesetzten Körpern addierst du die Volumina der Teile; bei der Oberfläche zählen nur außen liegende Flächen. Diese Schritte bauen auf M9 (Pythagoras, Strahlensatz und Trigonometrie) auf.",
    "Ein Kegeldach mit Durchmesser 12 m und Höhe 8 m hat Mantellinie √(6² + 8²) m = 10 m. Die Dachfläche beträgt π · 6 · 10 m² = 60π m², der Neigungswinkel ist arctan(8 : 6) ≈ 53,13°. Die Schnittebene 4 m unter der Spitze hat Radius 6 · (4 : 8) m = 3 m. Dasselbe folgt im kleinen Achsdreieck aus 4 : tan α = 3.",
    "Wähle eine aussagekräftige Ebene, kennzeichne Einheiten und überprüfe das Ergebnis an der Skizze.",
    [
      coneSurface,
      formula(
        "Ähnlichkeit im Kegel",
        "r(z) : r = z : h",
        "z = Abstand des Schnitts von der Spitze entlang der Achse",
      ),
    ],
    Q(
      "In welcher Entfernung von der Spitze ist der Schnittkreisradius halb so groß wie der Grundradius?",
      "Auf halber Kegelhöhe von der Spitze aus",
      "Bei einem Viertel der Kegelhöhe",
      "Bei drei Vierteln der Kegelhöhe",
      "Die Radien sind wegen ähnlicher Teildreiecke proportional zu den Achsabständen.",
    ),
    {
      ...geometry(
        "section",
        "Achsschnitt und kleiner Kegel",
        "Ziehe den gelben Schnitt nach oben oder unten. Der obere Teilkegel und der ganze Kegel lassen sich im selben Schrägbild vergleichen.",
        goals(
          [
            "Stelle einen Schnitt auf halber Höhe ab der Spitze ein.",
            ({ z }) => z === 50,
          ],
          [
            "Erzeuge einen Schnittkreis mit Radius 2 cm bei Grundradius 8 cm.",
            ({ r, z }) => r === 8 && z === 25,
          ],
          [
            "Stelle eine Grundneigung von 45° bei r = h = 5 cm ein.",
            ({ r, h }) => r === 5 && h === 5,
          ],
        ),
      ),
      params: [
        radii(),
        heights(),
        range("z", "Abstand von der Spitze in Prozent", 0, 100, 75, 5),
      ],
      readouts: [
        {
          key: "cut",
          label: "Schnittkreisradius",
          unit: "cm",
          digits: 2,
          emphasis: true,
          compute: ({ r, z }) => (r * z) / 100,
        },
        {
          key: "angle",
          label: "Neigung zur Grundfläche",
          unit: "°",
          digits: 2,
          compute: ({ r, h }) => (Math.atan2(h, r) * 180) / Math.PI,
        },
      ],
    },
    exercises(
      (rng, level) => {
        const r = rng.int(4, 9),
          h = rng.int(4, 10);
        return practice(
          level,
          `Ein Kegel mit Radius ${r} m und Höhe ${h} m wird parallel zur Grundebene auf halber Höhe geschnitten. Bestimme den Schnittkreisradius.`,
          `Ein kegelförmiges Dach hat Durchmesser ${2 * r} m und Höhe ${h} m. Wie groß ist der Winkel zwischen seiner Mantellinie und der waagrechten Dachgrundfläche?`,
          [
            numeric(
              level === 1 ? "Radius =" : "Winkel =",
              level === 1 ? r / 2 : (Math.atan2(h, r) * 180) / Math.PI,
              level === 1 ? "m" : "°",
              2,
              [
                level === 1 ? r : (Math.atan2(h, 2 * r) * 180) / Math.PI,
                level === 1
                  ? "Das ist der volle Radius. Im halb so hohen Teilkegel halbiert er sich."
                  : "Im Achsdreieck verwendest du den Radius als Ankathete. Halbiere zuerst den Durchmesser.",
              ],
            ),
          ],
          "Im Achsschnitt findest du ähnliche Dreiecke. Für den Winkel bilden Höhe und Radius die beiden Katheten.",
          level === 1
            ? "Der Schnitt halbiert alle vom Spitzenpunkt aus gemessenen passenden Längen."
            : `tan α = ${h} : ${r}.`,
          fmt(level === 1 ? r / 2 : (Math.atan2(h, r) * 180) / Math.PI),
        );
      },
      (rng, level) => {
        const r = rng.int(3, 8),
          h = rng.int(4, 9);
        const v = Math.PI * r * r * h;
        return practice(
          level,
          `Berechne das Volumen eines Zylinders mit r = ${r} cm und h = ${h} cm.`,
          `Eine Figur besteht aus einem Zylinder mit Durchmesser ${2 * r} cm und Höhe ${h} cm und einem Kegel gleicher Grundfläche und Höhe darüber. Berechne das Gesamtvolumen.`,
          [
            numeric(
              "V =",
              level === 1 ? v : v + coneVolume(r, h),
              "cm³",
              2,
              [
                (level === 1 ? v : v + coneVolume(r, h)) / Math.PI,
                "Die gemeinsame Grundfläche ist ein Kreis. In ihrem Flächeninhalt steht π.",
              ],
              [
                level === 1 ? v / 3 : 2 * v,
                level === 1
                  ? "Ein Drittel der Rechnung ist das Kegelvolumen. Beim Zylinder gibt es diesen Faktor nicht."
                  : "Der aufgesetzte Teil ist ein Kegel. Sein Volumen ist ein Drittel des Zylindervolumens.",
              ],
            ),
          ],
          "Berechne beide Teile mit derselben Grundfläche. Der Kegel liefert ein Drittel des Zylindervolumens.",
          `Die Grundfläche ist π · ${r}²; beim Zylinder multiplizierst du mit ${h}.`,
          `${fmt(level === 1 ? v : v + coneVolume(r, h))} cm³`,
        );
      },
    ),
  ),
];
