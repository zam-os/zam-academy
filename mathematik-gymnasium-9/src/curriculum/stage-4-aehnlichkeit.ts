import { coefficient, fmt, frac, term } from "../exercises/format";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, numberField } from "./helpers";
import { choice, range } from "./lab-params";
import type { LessonDraft } from "./make";
import { similarBySides, sinD } from "./math";

const EPS = 1e-9;

/** Side lengths a, b, c of a triangle with base c and base angles α and β (for drawing and checks). */
export function triangleSides(c: number, alpha: number, beta: number): number[] | null {
  const gamma = 180 - alpha - beta;
  if (gamma < 5 - EPS) return null;
  const a = (c * sinD(alpha)) / sinD(gamma);
  const b = (c * sinD(beta)) / sinD(gamma);
  return [a, b, c];
}

export const TRI1 = { c: 4, alpha: 40, beta: 60 };

export function treeSight(v: Record<string, number>): number {
  return (v.s * (v.d1 + v.d2)) / v.d1;
}

// ─── Labore LB 4 ────────────────────────────────────────────────────────────

export const labSimilarRectangles: LabDefinition = {
  kind: "similar-rectangles",
  title: "Labor: Ähnliche Rechtecke",
  intro:
    "Das blaue Rechteck ist 3 cm breit und 2 cm hoch. Ziehe die Ecke des grünen Rechtecks. Ähnlich sind beide nur, wenn alle Seiten mit demselben Faktor k gestreckt sind; das Rechteck darf dabei auch gedreht liegen.",
  params: [
    range("w", "Breite", 1, 9, 5, 0.5, "cm"),
    range("h", "Höhe", 1, 9, 4, 0.5, "cm"),
  ],
  readouts: [
    { key: "kw", label: "Breite : 3", digits: 3, compute: (v) => v.w / 3 },
    { key: "kh", label: "Höhe : 2", digits: 3, compute: (v) => v.h / 2 },
    { key: "sim", label: "ähnlich?", emphasis: true, compute: (v) => (Math.abs(v.w / v.h - 1.5) < EPS ? "ja, gleiche Lage" : Math.abs(v.h / v.w - 1.5) < EPS ? "ja, gedreht" : "nein") },
  ],
  goals: [
    { id: "k25", text: "Erzeuge ein ähnliches Rechteck in gleicher Lage mit k = 2,5.", check: (v) => v.w === 7.5 && v.h === 5 },
    { id: "kleiner", text: "Erzeuge ein ähnliches, aber kleineres Rechteck in gleicher Lage.", check: (v) => Math.abs(v.w / v.h - 1.5) < EPS && v.w < 3 },
    { id: "gedreht", text: "Erzeuge ein ähnliches Rechteck, das hochkant liegt.", check: (v) => Math.abs(v.h / v.w - 1.5) < EPS },
  ],
};

export const labSimilarTriangles: LabDefinition = {
  kind: "similar-triangles",
  title: "Labor: Ähnliche Dreiecke",
  intro:
    "Das linke Dreieck hat die Winkel 40°, 60° und 80°. Ziehe die Spitze des rechten Dreiecks und verändere seine Grundseite. Stimmen zwei Winkel überein, stimmt auch der dritte, und die Dreiecke sind ähnlich.",
  params: [
    range("alpha", "Winkel α₂", 20, 100, 50, 5, "°"),
    range("beta", "Winkel β₂", 20, 100, 50, 5, "°"),
    range("c", "Grundseite c₂", 2, 8, 4, 1, "cm"),
  ],
  readouts: [
    { key: "gamma", label: "Winkel γ₂", unit: "°", digits: 0, compute: (v) => 180 - v.alpha - v.beta },
    { key: "sim", label: "ähnlich?", emphasis: true, compute: (v) => (similarTo1(v) ? `ja, k = ${fmt(similarityFactor(v), 2)}` : "nein") },
  ],
  goals: [
    { id: "aehnlich", text: "Mache das rechte Dreieck ähnlich zum linken.", check: (v) => similarTo1(v) },
    { id: "doppelt", text: "Erzeuge ein ähnliches Dreieck mit dem Ähnlichkeitsfaktor k = 2.", check: (v) => similarTo1(v) && Math.abs(similarityFactor(v) - 2) < 1e-6 },
    { id: "gespiegelt", text: "Vertausche die beiden Grundwinkel: α₂ = 60° und β₂ = 40°.", check: (v) => v.alpha === 60 && v.beta === 40 },
  ],
};

function similarTo1(v: Record<string, number>): boolean {
  const s2 = triangleSides(v.c, v.alpha, v.beta);
  const s1 = triangleSides(TRI1.c, TRI1.alpha, TRI1.beta)!;
  return s2 !== null && similarBySides(s1, s2);
}

function similarityFactor(v: Record<string, number>): number {
  const s2 = triangleSides(v.c, v.alpha, v.beta);
  const s1 = triangleSides(TRI1.c, TRI1.alpha, TRI1.beta)!;
  return s2 ? Math.max(...s2) / Math.max(...s1) : 0;
}

export const labRayTheorem: LabDefinition = {
  kind: "ray-theorem",
  title: "Labor: Der Strahlensatz",
  intro:
    "Zwei Strahlen von Z werden von parallelen Geraden geschnitten. Ziehe A und A′. Die Verhältnisse ZA′ : ZA und A′B′ : AB bleiben immer gleich, in der V-Figur wie in der X-Figur.",
  params: [
    choice("mode", "Figur", 0, [
      { value: 0, label: "V-Figur" },
      { value: 1, label: "X-Figur" },
    ]),
    range("za", "ZA", 1, 6, 3, 0.5),
    range("za2", "ZA′", 2, 10, 5, 0.5),
    range("phi", "Winkel bei Z", 20, 45, 30, 5, "°"),
  ],
  readouts: [
    { key: "ratio", label: "ZA′ : ZA", digits: 3, emphasis: true, compute: (v) => v.za2 / v.za },
    { key: "par", label: "A′B′ : AB", digits: 3, compute: (v) => v.za2 / v.za },
  ],
  goals: [
    { id: "zwei", text: "Stelle in der V-Figur ZA′ : ZA = 2 ein.", check: (v) => v.mode === 0 && v.za2 === 2 * v.za },
    { id: "drei", text: "Mache A′B′ dreimal so lang wie AB.", check: (v) => v.za2 === 3 * v.za },
    { id: "xgleich", text: "Schalte auf die X-Figur und mache beide Dreiecke gleich groß.", check: (v) => v.mode === 1 && v.za2 === v.za },
  ],
};

export const labTreeHeight: LabDefinition = {
  kind: "tree-height",
  title: "Labor: Baumhöhe anpeilen",
  intro:
    "Der Baum ist 9 m hoch. Du peilst vom Boden aus über die Spitze eines Stabs. Ziehe deinen Standort und die Stabspitze: Erst wenn die Peillinie genau die Baumspitze trifft, liefert der Strahlensatz die Baumhöhe.",
  params: [
    range("s", "Stablänge s", 1, 3, 2, 0.5, "m"),
    range("d1", "Abstand Auge–Stab", 0.5, 6, 3, 0.5, "m"),
    range("d2", "Abstand Stab–Baum", 4, 16, 10, 1, "m"),
  ],
  readouts: [
    { key: "y", label: "Peilhöhe am Baum", unit: "m", digits: 2, emphasis: true, compute: treeSight },
  ],
  goals: [
    { id: "treffen", text: "Triff mit der Peillinie genau die Baumspitze.", check: (v) => Math.abs(treeSight(v) - 9) < 1e-9 },
    { id: "zwoelf", text: "Triff die Spitze mit einem 3 m langen Stab, der 12 m vor dem Baum steht.", check: (v) => v.s === 3 && v.d2 === 12 && Math.abs(treeSight(v) - 9) < 1e-9 },
    { id: "kurz", text: "Triff die Spitze mit dem kürzesten Stab (1 m).", check: (v) => v.s === 1 && Math.abs(treeSight(v) - 9) < 1e-9 },
  ],
};

export const labScale: LabDefinition = {
  kind: "scale-cube",
  title: "Labor: Längen, Flächen und Volumen beim Vergrößern",
  intro:
    "Ziehe die Ecke des Quadrats. Mit dem Faktor k werden alle Längen k-mal, alle Flächen k²-mal und alle Volumen k³-mal so groß. Das Labor zeigt das Einheitsquadrat und den Einheitswürfel daneben.",
  params: [range("k", "Faktor k", 0.5, 3, 1, 0.5)],
  readouts: [
    { key: "k2", label: "Flächenfaktor k²", digits: 3, compute: (v) => v.k ** 2 },
    { key: "k3", label: "Volumenfaktor k³", digits: 3, emphasis: true, compute: (v) => v.k ** 3 },
  ],
  goals: [
    { id: "flaeche", text: "Finde den Faktor, bei dem der Flächeninhalt 6,25-mal so groß wird.", check: (v) => v.k === 2.5 },
    { id: "achtel", text: "Wähle k so, dass das Volumen nur noch ein Achtel beträgt.", check: (v) => v.k === 0.5 },
    { id: "zwanzig", text: "Erreiche einen Volumenfaktor über 20, aber einen Flächenfaktor unter 10.", check: (v) => v.k ** 3 > 20 && v.k ** 2 < 10 },
  ],
};

// ─── Aufgaben LB 4 ──────────────────────────────────────────────────────────

const exFactor: ExerciseGenerator = {
  id: "ae-streckfaktor",
  make(rng, level) {
    if (level === 1) {
      const a = rng.int(2, 8);
      const b = rng.int(3, 12);
      const k = rng.pick([1.5, 2, 2.5, 3, 0.5]);
      return task(
        1,
        `Ein Rechteck mit den Seiten ${a} cm und ${b} cm wird maßstäblich vergrößert oder verkleinert. Die Seite ${a} cm wird dabei ${fmt(a * k, 2)} cm lang. Bestimme den Faktor k und die neue Länge der anderen Seite.`,
        "",
        [numberField("k =", k, "", 2), numberField("neue Seite", b * k, "cm", 2, { slips: [{ value: b + (a * k - a), hint: "Ähnlich heißt: Alle Seiten werden mit demselben Faktor multipliziert, nicht um dieselbe Länge verlängert." }] })],
        "Ähnlichkeitsfaktor k = Bildlänge : Originallänge.",
        `k = ${fmt(a * k, 2)} : ${a} = ${fmt(k, 2)}.`,
        `k = <strong>${fmt(k, 2)}</strong>, neue Seite ${b} cm · ${fmt(k, 2)} = <strong>${fmt(b * k, 2)} cm</strong>.`,
        { a, b, k },
      );
    }
    const w = rng.pick([9, 10, 13, 15]);
    const h = rng.pick([13, 15, 18]);
    const W = w * rng.pick([4, 5, 6]);
    const k = W / w;
    const limit = rng.pick([60, 80, 100]);
    const fits = h * k <= limit;
    return task(
      2,
      "",
      `Ein Foto im Format ${w} cm × ${h} cm soll maßstäblich auf ein Poster gedruckt werden, das ${W} cm breit ist (die Breite ${w} cm wird zu ${W} cm). Wie hoch wird das Poster, und passt es an eine Wand, auf der ${limit} cm Höhe frei sind?`,
      [
        numberField("Höhe", h * k, "cm", 1, { slips: [{ value: h + W - w, hint: "Maßstäblich heißt: Die Höhe wird mit demselben Faktor gestreckt wie die Breite." }] }),
        choiceField("Passt es?", fits ? ["ja", "nein"] : ["nein", "ja"], 0),
      ],
      "",
      `k = ${W} : ${w} = ${fmt(k, 2)}; Höhe ${h} cm · ${fmt(k, 2)} = ${fmt(h * k, 1)} cm.`,
      `Das Poster wird <strong>${fmt(h * k, 1)} cm</strong> hoch und passt <strong>${fits ? "" : "nicht "}</strong>auf ${limit} cm.`,
      { w, h, W, limit },
    );
  },
};

const exSimilarCheck: ExerciseGenerator = {
  id: "ae-aehnlich-pruefen",
  make(rng, level) {
    if (level === 1) {
      const a = rng.int(2, 6);
      const b = a + rng.int(1, 4);
      const k = rng.pick([1.5, 2, 3]);
      const similar = rng.int(0, 1) === 1;
      const a2 = a * k;
      const b2 = similar ? b * k : b * k + rng.pick([1, 2]);
      return task(
        1,
        `Sind die Rechtecke R₁ (${a} cm × ${b} cm) und R₂ (${fmt(a2, 1)} cm × ${fmt(b2, 1)} cm) ähnlich? Berechne dazu das Verhältnis der langen Seiten.`,
        "",
        [
          numberField("lange Seite R₂ : lange Seite R₁ =", b2 / b, "", 2),
          choiceField("ähnlich?", similar ? ["ja, beide Seiten mit demselben Faktor", "nein"] : ["nein, die Faktoren sind verschieden", "ja"], 0),
        ],
        "Ähnlich sind die Rechtecke, wenn kurze und lange Seite mit demselben Faktor gestreckt sind.",
        `Kurze Seiten: ${fmt(a2, 1)} : ${a} = ${fmt(k, 2)}; lange Seiten: ${fmt(b2, 1)} : ${b} = ${fmt(b2 / b, 2)}.`,
        `Verhältnis <strong>${fmt(b2 / b, 2)}</strong>: <strong>${similar ? "ähnlich" : "nicht ähnlich"}</strong>.`,
        { a, b, k, similar: similar ? 1 : 0 },
      );
    }
    const w = rng.pick([30, 40, 50]);
    const h = w + rng.pick([10, 20]);
    const f = rng.pick([4, 5, 6]);
    const inner = (w - 2 * f) / (h - 2 * f);
    return task(
      2,
      "",
      `Ein Bilderrahmen ist außen ${w} cm × ${h} cm groß; die Leiste ist überall ${f} cm breit. Ist das innere Rechteck ähnlich zum äußeren? Berechne das Seitenverhältnis kurz : lang des inneren Rechtecks.`,
      [
        numberField("kurz : lang innen =", inner, "", 3),
        choiceField("ähnlich?", ["nein, das Seitenverhältnis ändert sich", "ja, die Leiste ist überall gleich breit"], 0),
      ],
      "",
      `Innen: ${w - 2 * f} cm × ${h - 2 * f} cm; außen ${w} : ${h} = ${fmt(w / h, 3)}, innen ${w - 2 * f} : ${h - 2 * f} = ${fmt(inner, 3)}.`,
      `Innen <strong>${fmt(inner, 3)}</strong> ≠ ${fmt(w / h, 3)}: <strong>nicht ähnlich</strong>. Gleich breite Leisten verändern das Seitenverhältnis.`,
      { w, h, f },
    );
  },
};

const exTriangleAngles: ExerciseGenerator = {
  id: "ae-dreieck-winkel",
  make(rng, level) {
    if (level === 1) {
      const a1 = rng.pick([30, 35, 40, 45, 50, 55]);
      const b1 = rng.pick([60, 65, 70, 75]);
      const g1 = 180 - a1 - b1;
      const similar = rng.int(0, 1) === 1;
      const second: [number, number] = similar ? [b1, g1] : [b1 + 5, g1];
      return task(
        1,
        `Dreieck D₁ hat die Winkel ${a1}° und ${b1}°, Dreieck D₂ die Winkel ${second[0]}° und ${second[1]}°. Berechne den dritten Winkel von D₂ und entscheide, ob die Dreiecke ähnlich sind.`,
        "",
        [
          numberField("dritter Winkel von D₂", 180 - second[0] - second[1], "°", 0),
          choiceField("ähnlich?", similar ? ["ja, alle drei Winkel stimmen überein", "nein"] : ["nein, die Winkel stimmen nicht überein", "ja"], 0),
        ],
        "Winkelsumme 180°; stimmen zwei Winkel überein, sind die Dreiecke ähnlich.",
        `D₁: dritter Winkel ${g1}°; D₂: 180° − ${second[0]}° − ${second[1]}° = ${180 - second[0] - second[1]}°.`,
        `Dritter Winkel <strong>${180 - second[0] - second[1]}°</strong>: <strong>${similar ? "ähnlich" : "nicht ähnlich"}</strong>.`,
        { a1, b1, similar: similar ? 1 : 0 },
      );
    }
    const s = rng.pick([1.5, 1.6, 1.8, 2]);
    const l1 = rng.pick([1.2, 2, 2.4, 3]);
    const l2 = rng.pick([8, 10, 12, 15, 18]);
    const H = (s * l2) / l1;
    return task(
      2,
      "",
      `Ein ${fmt(s, 1)} m großer Mensch wirft einen ${fmt(l1, 1)} m langen Schatten. Ein Baum wirft zur selben Zeit einen ${l2} m langen Schatten. Begründe, warum die beiden Schattendreiecke ähnlich sind, und berechne die Höhe des Baums.`,
      [
        numberField("Baumhöhe", H, "m", 2, { slips: [{ value: (l1 * l2) / s, hint: "Höhe : Schatten ist bei beiden gleich, also H = s · l₂ : l₁." }] }),
        choiceField("Begründung", ["Beide Dreiecke haben einen rechten Winkel und denselben Sonnenwinkel.", "Beide Schatten sind gleich lang.", "Mensch und Baum sind gleich hoch."], 0),
      ],
      "",
      `Gleicher Einfallswinkel der Sonne und rechter Winkel am Boden: zwei gleiche Winkel, die Dreiecke sind ähnlich. H : ${l2} = ${fmt(s, 1)} : ${fmt(l1, 1)}.`,
      `H = ${fmt(s, 1)} · ${l2} : ${fmt(l1, 1)} = <strong>${fmt(H, 2)} m</strong>.`,
      { s, l1, l2 },
    );
  },
};

const TRIPLES = [
  [3, 4, 5],
  [4, 5, 6],
  [5, 6, 8],
  [2, 3, 4],
  [6, 7, 9],
];

const exTriangleSides: ExerciseGenerator = {
  id: "ae-dreieck-seiten",
  make(rng, level) {
    const t = rng.pick(TRIPLES);
    const k = rng.pick([1.5, 2, 2.5, 3]);
    if (level === 1) {
      const similar = rng.int(0, 1) === 1;
      const t2 = t.map((x) => x * k);
      if (!similar) t2[1] += 1;
      return task(
        1,
        `Dreieck D₁ hat die Seiten ${t.join(" cm, ")} cm, Dreieck D₂ die Seiten ${t2.map((x) => fmt(x, 1)).join(" cm, ")} cm. Berechne das Verhältnis der längsten Seiten und prüfe, ob die Dreiecke ähnlich sind.`,
        "",
        [
          numberField("längste Seite D₂ : D₁ =", t2[2] / t[2], "", 2),
          choiceField("ähnlich?", similar ? ["ja, alle Seitenverhältnisse sind gleich", "nein"] : ["nein, nicht alle Seitenverhältnisse sind gleich", "ja"], 0),
        ],
        "Ähnlich sind die Dreiecke, wenn alle drei Seitenverhältnisse übereinstimmen (der Größe nach sortiert).",
        `Verhältnisse: ${t2.map((x, i) => fmt(x / t[i], 2)).join("; ")}.`,
        `Längste Seiten: <strong>${fmt(t2[2] / t[2], 2)}</strong>; <strong>${similar ? "ähnlich" : "nicht ähnlich"}</strong>.`,
        { k, similar: similar ? 1 : 0 },
      );
    }
    const short = t[0] * k;
    return task(
      2,
      "",
      `Ein Dreieck mit den Seiten ${t.join(" cm, ")} cm wird maßstäblich vergrößert; die kürzeste Seite des Bilddreiecks ist ${fmt(short, 1)} cm lang. Wie lang ist die längste Seite, und welchen Umfang hat das Bilddreieck?`,
      [numberField("längste Seite", t[2] * k, "cm", 2), numberField("Umfang", (t[0] + t[1] + t[2]) * k, "cm", 2, { slips: [{ value: t[0] + t[1] + t[2] + short - t[0], hint: "Auch der Umfang wird mit k multipliziert." }] })],
      "",
      `k = ${fmt(short, 1)} : ${t[0]} = ${fmt(k, 2)}.`,
      `Längste Seite ${t[2]} · ${fmt(k, 2)} = <strong>${fmt(t[2] * k, 2)} cm</strong>, Umfang <strong>${fmt((t[0] + t[1] + t[2]) * k, 2)} cm</strong>.`,
      { k },
    );
  },
};

const exRayV: ExerciseGenerator = {
  id: "ae-strahlensatz-v",
  make(rng, level) {
    const za = rng.pick([2, 3, 4, 5, 6]);
    const aa = rng.pick([1, 2, 3, 4, 5]);
    const za2 = za + aa;
    if (level === 1) {
      const ab = rng.pick([2, 3, 4, 5, 6, 7]);
      return task(
        1,
        `In der V-Figur gilt AB ∥ A′B′, ZA = ${za} cm, ZA′ = ${za2} cm und AB = ${ab} cm. Berechne A′B′.`,
        "",
        [numberField("A′B′ =", (ab * za2) / za, "cm", 2, { slips: [{ value: (ab * aa) / za, hint: "Im Verhältnis steht die ganze Strecke ZA′, nicht nur AA′." }] })],
        `${frac("A′B′", "AB")} = ${frac("ZA′", "ZA")}`,
        `${frac("A′B′", ab)} = ${frac(za2, za)}.`,
        `A′B′ = ${ab} · ${za2} : ${za} = <strong>${fmt((ab * za2) / za, 2)} cm</strong>.`,
        { za, za2, ab },
      );
    }
    const zb = rng.pick([3, 4, 5, 6, 7.5]);
    const zb2 = (zb * za2) / za;
    return task(
      2,
      "",
      `Zwei Strahlen mit Anfangspunkt Z werden von den Parallelen AB und A′B′ geschnitten. Gemessen wurden ZA = ${za} m, AA′ = ${aa} m und ZB = ${fmt(zb, 1)} m. Berechne ZB′ und BB′.`,
      [
        numberField("ZB′ =", zb2, "m", 2, { slips: [{ value: (zb * aa) / za, hint: "Das ist BB′. Für ZB′ brauchst du ZA′ = ZA + AA′." }] }),
        numberField("BB′ =", zb2 - zb, "m", 2),
      ],
      "",
      `ZA′ = ${za} + ${aa} = ${za2}; ${frac("ZB′", fmt(zb, 1))} = ${frac(za2, za)}.`,
      `ZB′ = <strong>${fmt(zb2, 2)} m</strong>, BB′ = <strong>${fmt(zb2 - zb, 2)} m</strong>.`,
      { za, aa, zb },
    );
  },
};

const exRayX: ExerciseGenerator = {
  id: "ae-strahlensatz-x",
  make(rng, level) {
    const za = rng.pick([2, 3, 4, 5]);
    const za2 = rng.pick([3, 4, 6, 7, 8]);
    const ab = rng.pick([2, 3, 4, 5]);
    if (level === 1) {
      return task(
        1,
        `In der X-Figur schneiden sich AA′ und BB′ in Z, und es gilt AB ∥ A′B′. Bekannt sind ZA = ${za} cm, ZA′ = ${za2} cm und AB = ${ab} cm. Berechne A′B′.`,
        "",
        [numberField("A′B′ =", (ab * za2) / za, "cm", 2, { slips: [{ value: (ab * za) / za2, hint: "Das Verhältnis ist vertauscht: A′B′ gehört zu ZA′." }] })],
        `Auch in der X-Figur gilt ${frac("A′B′", "AB")} = ${frac("ZA′", "ZA")}.`,
        `${frac("A′B′", ab)} = ${frac(za2, za)}.`,
        `A′B′ = <strong>${fmt((ab * za2) / za, 2)} cm</strong>.`,
        { za, za2, ab },
      );
    }
    const ab2 = (ab * za2) / za;
    return task(
      2,
      "",
      `Zwei Geraden schneiden sich in Z. Die Parallelen AB = ${ab} m und A′B′ = ${fmt(ab2, 2)} m liegen auf verschiedenen Seiten von Z; ZA = ${za} m. Berechne ZA′ und die ganze Strecke AA′.`,
      [numberField("ZA′ =", za2, "m", 2), numberField("AA′ =", za + za2, "m", 2, { slips: [{ value: za2 - za, hint: "In der X-Figur liegt Z zwischen A und A′: AA′ = ZA + ZA′." }] })],
      "",
      `${frac("ZA′", za)} = ${frac(fmt(ab2, 2), ab)} ⇒ ZA′ = ${za} · ${fmt(ab2, 2)} : ${ab} = ${fmt(za2, 2)}.`,
      `ZA′ = <strong>${fmt(za2, 2)} m</strong>, AA′ = ${za} + ${fmt(za2, 2)} = <strong>${fmt(za + za2, 2)} m</strong>.`,
      { za, za2, ab },
    );
  },
};

const exHeight: ExerciseGenerator = {
  id: "ae-sachaufgabe-hoehe",
  make(rng, level) {
    if (level === 1) {
      const s = rng.pick([1, 1.5, 2]);
      const d1 = rng.pick([1, 1.5, 2, 2.5]);
      const d2 = rng.pick([6, 8, 10, 12]);
      const H = (s * (d1 + d2)) / d1;
      return task(
        1,
        `Lena peilt vom Boden aus über die Spitze eines ${fmt(s, 1)} m langen Stabs, der ${fmt(d1, 1)} m von ihr entfernt steht, genau die Spitze eines Turms an. Der Turm steht ${d2} m hinter dem Stab. Wie hoch ist der Turm?`,
        "",
        [numberField("Turmhöhe", H, "m", 2, { slips: [{ value: (s * d2) / d1, hint: "Zum Turm gehört der ganze Abstand Auge–Turm d₁ + d₂." }] })],
        `${frac("H", "s")} = ${frac("d₁ + d₂", "d₁")} (Strahlensatz, Z am Auge)`,
        `${frac("H", fmt(s, 1))} = ${frac(fmt(d1 + d2, 1), fmt(d1, 1))}.`,
        `H = ${fmt(s, 1)} · ${fmt(d1 + d2, 1)} : ${fmt(d1, 1)} = <strong>${fmt(H, 2)} m</strong>.`,
        { s, d1, d2 },
      );
    }
    const e = rng.pick([1.5, 1.6]);
    const s = rng.pick([2, 2.5, 3]);
    const d1 = rng.pick([1, 2, 2.5]);
    const d2 = rng.pick([10, 12, 15, 20]);
    const H = e + ((s - e) * (d1 + d2)) / d1;
    return task(
      2,
      "",
      `Ein Förster peilt mit Augenhöhe ${fmt(e, 1)} m über die Spitze eines ${fmt(s, 1)} m hohen Stabs die Spitze eines Baums an. Der Stab steht ${fmt(d1, 1)} m vor ihm, der Baum ${d2} m hinter dem Stab. Wie hoch ist der Baum? Zeichne dazu eine waagrechte Hilfslinie in Augenhöhe.`,
      [numberField("Baumhöhe", H, "m", 2, { slips: [{ value: (s * (d1 + d2)) / d1, hint: "Die Peillinie beginnt in Augenhöhe: Rechne mit s − Augenhöhe und addiere die Augenhöhe am Ende." }] })],
      "",
      `Über der Hilfslinie: x : ${fmt(s - e, 1)} = ${fmt(d1 + d2, 1)} : ${fmt(d1, 1)} ⇒ x = ${fmt(((s - e) * (d1 + d2)) / d1, 2)} m.`,
      `Baumhöhe = ${fmt(e, 1)} m + ${fmt(((s - e) * (d1 + d2)) / d1, 2)} m = <strong>${fmt(H, 2)} m</strong>.`,
      { e, s, d1, d2 },
    );
  },
};

const exRayEquation: ExerciseGenerator = {
  id: "ae-bruchgleichung",
  make(rng, level) {
    if (level === 1) {
      const p = rng.pick([1, 2, 3]);
      const q = p + rng.pick([1, 2, 3]);
      const d = rng.pick([4, 6, 8, 10, 12]);
      const x = (p * d) / (q - p);
      return task(
        1,
        `Beim Strahlensatz entsteht die Gleichung ${frac("x", `x + ${d}`)} = ${frac(p, q)}. Löse sie (x > 0).`,
        "",
        [numberField("x =", x, "", 2)],
        "Mit beiden Nennern multiplizieren (Überkreuzmultiplikation), dann nach x auflösen.",
        `${q}x = ${p === 1 ? `x + ${d}` : `${p} · (x + ${d})`} ⇒ ${q}x${term(-p, "x", false, 0)} = ${p * d} ⇒ ${coefficient(q - p, 0)}x = ${p * d}.`,
        `x = <strong>${fmt(x, 2)}</strong>.`,
        { p, q, d },
      );
    }
    const a = rng.pick([12, 15, 18, 20]);
    const b = a + rng.pick([6, 9, 10, 12]);
    const c = rng.pick([10, 12, 15]);
    const x = (a * c) / (b - a);
    return task(
      2,
      "",
      `Um die Breite x eines Flusses zu bestimmen, zielt man von zwei Punkten am Ufer auf einen Baum Z am anderen Ufer. Die beiden Peillinien sind am Ufer ${a} m voneinander entfernt, ${c} m weiter landeinwärts (parallel zum Ufer) ${b} m. Stelle die Gleichung x : (x + ${c}) = ${a} : ${b} auf und berechne die Flussbreite.`,
      [numberField("Flussbreite x =", x, "m", 1, { slips: [{ value: (a * c) / b, hint: "x steht auf beiden Seiten: Multipliziere aus und sammle die x-Terme." }] })],
      "",
      `${b}x = ${a} · (x + ${c}) ⇒ ${b - a}x = ${a * c}.`,
      `x = ${a * c} : ${b - a} ≈ <strong>${fmt(x, 1)} m</strong>.`,
      { a, b, c },
    );
  },
};

const exScaleFactor: ExerciseGenerator = {
  id: "ae-faktor",
  make(rng, level) {
    if (level === 1) {
      const k = rng.pick([2, 3, 0.5, 1.5]);
      const A = rng.pick([6, 8, 12, 20]);
      const V = rng.pick([8, 10, 27, 40]);
      return task(
        1,
        `Ein Körper mit der Oberfläche ${A} cm² und dem Volumen ${V} cm³ wird mit dem Faktor k = ${fmt(k, 1)} maßstäblich verändert. Berechne die neue Oberfläche und das neue Volumen.`,
        "",
        [
          numberField("neue Oberfläche", A * k * k, "cm²", 2, { slips: [{ value: A * k, hint: "Flächen ändern sich mit k², nicht mit k." }] }),
          numberField("neues Volumen", V * k ** 3, "cm³", 3, { slips: [{ value: V * k * k, hint: "Volumen ändern sich mit k³." }] }),
        ],
        "Längen · k, Flächen · k², Volumen · k³.",
        `k² = ${fmt(k * k, 2)}, k³ = ${fmt(k ** 3, 3)}.`,
        `Oberfläche <strong>${fmt(A * k * k, 2)} cm²</strong>, Volumen <strong>${fmt(V * k ** 3, 3)} cm³</strong>.`,
        { k, A, V },
      );
    }
    const k = rng.pick([2, 3, 4]);
    return task(
      2,
      "",
      `Bei einer maßstäblichen Vergrößerung wird der Flächeninhalt jeder Seitenfläche ${k * k}-mal so groß. Um welchen Faktor werden die Kanten länger, und wie verändert sich das Volumen?`,
      [numberField("Längenfaktor k =", k, "", 0, { slips: [{ value: k * k, hint: "Gesucht ist k mit k² = Flächenfaktor." }] }), numberField("Volumenfaktor", k ** 3, "", 0, { slips: [{ value: k ** 4, hint: "Volumenfaktor ist k³, nicht (k²)²." }] })],
      "",
      `k² = ${k * k} ⇒ k = ${k}.`,
      `Längenfaktor <strong>${k}</strong>, das Volumen wird <strong>${k ** 3}</strong>-mal so groß.`,
      { k },
    );
  },
};

const exScaleContext: ExerciseGenerator = {
  id: "ae-sachsituation",
  make(rng, level) {
    if (level === 1) {
      const d1 = rng.pick([24, 26, 28, 30]);
      const d2 = d1 + rng.pick([6, 8, 10, 12]);
      const f = (d2 / d1) ** 2;
      return task(
        1,
        `Eine runde Pizza hat ${d1} cm Durchmesser, eine größere ${d2} cm. Wie viel mal so viel Fläche hat die größere Pizza?`,
        "",
        [numberField("Flächenfaktor", f, "", 2, { slips: [{ value: d2 / d1, hint: "Das ist nur der Längenfaktor; die Fläche wächst mit k²." }] })],
        "Alle Kreise sind ähnlich: Flächenfaktor = (Längenfaktor)².",
        `k = ${d2} : ${d1} = ${fmt(d2 / d1, 3)}.`,
        `Flächenfaktor k² ≈ <strong>${fmt(f, 2)}</strong>.`,
        { d1, d2 },
      );
    }
    const m = rng.pick([1200, 2400, 3600, 4800]);
    const n = rng.pick([4, 5, 8]);
    return task(
      2,
      "",
      `Eine massive Bronzestatue wiegt ${fmt(m, 0)} kg. Ein Modell aus demselben Material wird im Maßstab 1 : ${n} hergestellt. Wie schwer ist das Modell, und welcher Anteil der Oberfläche muss bei ihm poliert werden?`,
      [
        numberField("Masse des Modells", m / n ** 3, "kg", 2, { slips: [{ value: m / n, hint: "Die Masse hängt am Volumen und ändert sich mit k³." }, { value: m / (n * n), hint: "Das wäre der Flächenfaktor; für die Masse gilt k³." }] }),
        numberField("Anteil der Oberfläche", 1 / (n * n), "", 4),
      ],
      "",
      `k = 1/${n}; Volumen und Masse · k³ = 1/${n ** 3}, Oberfläche · k² = 1/${n * n}.`,
      `Modell <strong>${fmt(m / n ** 3, 2)} kg</strong>, Oberfläche <strong>${fmt(1 / (n * n), 4)}</strong> der Originaloberfläche.`,
      { m, n },
    );
  },
};

// ─── Lektionen LB 4 ─────────────────────────────────────────────────────────

export const STAGE_4_DRAFTS: LessonDraft[] = [
  {
    id: "ae-1-aehnlichkeit",
    section: "4",
    title: "Ähnliche Figuren",
    subtitle: "Maßstäblich vergrößern und verkleinern: der Ähnlichkeitsfaktor k",
    whyItMatters: "Fotos, Landkarten, Modelle und Baupläne sind ähnliche Abbilder der Wirklichkeit. Mit dem Faktor k rechnest du zwischen beiden hin und her.",
    explanationHtml: `<p>Zwei Figuren heißen <strong>ähnlich</strong>, wenn die eine durch maßstäbliches Vergrößern oder Verkleinern aus der anderen hervorgeht, gegebenenfalls zusätzlich verschoben, gedreht oder gespiegelt. Dann gilt:</p>
<ul><li>Alle Längen werden mit demselben <strong>Ähnlichkeitsfaktor k</strong> multipliziert (k &gt; 1: Vergrößerung, k &lt; 1: Verkleinerung).</li><li>Alle einander entsprechenden Winkel sind gleich groß.</li></ul>
<p>Gleiche Winkel allein reichen bei Vierecken nicht: Jedes Rechteck hat vier rechte Winkel, aber nicht alle Rechtecke sind ähnlich. Alle Quadrate und alle Kreise sind dagegen zueinander ähnlich.</p>
<div class="example"><strong>Beispiel:</strong> Ein Rechteck 3 cm × 2 cm und ein Rechteck 7,5 cm × 5 cm sind ähnlich: 7,5 : 3 = 2,5 und 5 : 2 = 2,5, also k = 2,5.<br>Ein Rechteck 4 cm × 3 cm ist nicht ähnlich zu 3 cm × 2 cm: 4 : 3 ≈ 1,33, aber 3 : 2 = 1,5.</div>
<div class="merke"><strong>Merke:</strong> Ähnlich heißt: gleiche Form, eventuell andere Größe. Alle Seiten im gleichen Verhältnis k, alle Winkel gleich.</div>`,
    formulas: [
      { name: "Ähnlichkeitsfaktor", html: "k = Bildlänge : Originallänge", quantities: "für alle einander entsprechenden Strecken gleich" },
    ],
    quiz: Q(
      "Ein Rechteck 4 cm × 6 cm wird maßstäblich vergrößert; die kurze Seite ist jetzt 10 cm lang. Wie lang ist die lange Seite?",
      "15 cm",
      "12 cm",
      "24 cm",
      "k = 10 : 4 = 2,5, also 6 cm · 2,5 = 15 cm. Wer nur 6 cm addiert, erhält 12 cm, das ist kein maßstäbliches Vergrößern.",
    ),
    lab: labSimilarRectangles,
    exercises: [exFactor, exSimilarCheck],
    celebrationMessage: "Du erkennst ähnliche Figuren und rechnest mit dem Ähnlichkeitsfaktor.",
  },
  {
    id: "ae-2-dreiecke",
    section: "4",
    title: "Ähnliche Dreiecke erkennen",
    subtitle: "Zwei gleiche Winkel oder drei gleiche Seitenverhältnisse genügen",
    whyItMatters: "Bei Dreiecken kannst du Ähnlichkeit schon an den Winkeln erkennen. Darauf beruhen Schattenmessung, Vermessung und der Strahlensatz.",
    explanationHtml: `<p>Für Dreiecke gibt es einfache Prüfregeln. Zwei Dreiecke sind <strong>ähnlich</strong>, wenn</p>
<ul><li>sie in <strong>zwei Winkeln</strong> übereinstimmen; wegen der Winkelsumme 180° stimmt dann auch der dritte Winkel, oder</li><li>die drei <strong>Seitenverhältnisse</strong> übereinstimmen, wenn man die Seiten jeweils der Größe nach ordnet.</li></ul>
<div class="example"><strong>Beispiele:</strong> D₁ hat die Winkel 40° und 60°, also auch 80°. D₂ hat die Winkel 60° und 80°, also auch 40°. Die Dreiecke sind ähnlich.<br>Die Seiten 3 cm, 4 cm, 5 cm und 6 cm, 8 cm, 10 cm stehen alle im Verhältnis 2: ähnlich mit k = 2.<br>Ein Mensch (1,8 m) wirft 2,4 m Schatten, ein Baum zur selben Zeit 16 m: Beide Dreiecke haben einen rechten Winkel und denselben Sonnenwinkel, also ist der Baum 1,8 · 16 : 2,4 = 12 m hoch.</div>
<div class="merke"><strong>Merke:</strong> Dreiecke sind ähnlich, wenn zwei Winkel übereinstimmen oder alle Seitenverhältnisse gleich sind.</div>`,
    formulas: [
      { name: "Ähnlichkeit über Winkel", html: "α₁ = α₂ und β₁ = β₂ ⇒ ähnlich", quantities: "zwei Winkel genügen" },
      { name: "Ähnlichkeit über Seiten", html: "a₂ : a₁ = b₂ : b₁ = c₂ : c₁ = k", quantities: "der Größe nach geordnete Seiten" },
    ],
    quiz: Q(
      "Dreieck 1 hat die Winkel 50° und 70°, Dreieck 2 die Winkel 70° und 60°. Sind die Dreiecke ähnlich?",
      "Ja, beide haben die Winkel 50°, 60° und 70°.",
      "Nein, die angegebenen Winkel sind verschieden.",
      "Das lässt sich nur mit den Seitenlängen entscheiden.",
      "Der dritte Winkel ist bei Dreieck 1 60°, bei Dreieck 2 50°. Beide stimmen in allen Winkeln überein.",
    ),
    lab: labSimilarTriangles,
    exercises: [exTriangleAngles, exTriangleSides],
    celebrationMessage: "Du prüfst Dreiecke sicher auf Ähnlichkeit.",
  },
  {
    id: "ae-3-strahlensatz",
    section: "4",
    title: "Der Strahlensatz",
    subtitle: "Verhältnisse an Strahlen und Parallelen in V-Figur und X-Figur",
    whyItMatters: "Mit dem Strahlensatz berechnest du Strecken, die du nicht messen kannst, aus Strecken, die du messen kannst.",
    explanationHtml: `<p>Werden zwei Strahlen mit gemeinsamem Anfangspunkt Z von zwei <strong>parallelen</strong> Geraden geschnitten (Schnittpunkte A, B und A′, B′), so sind die Dreiecke ZAB und ZA′B′ ähnlich. Daraus folgen die <strong>Strahlensätze</strong>:</p>
<ul><li>${frac("ZA′", "ZA")} = ${frac("ZB′", "ZB")}: Abschnitte auf den Strahlen stehen im gleichen Verhältnis.</li><li>${frac("A′B′", "AB")} = ${frac("ZA′", "ZA")}: Die Parallelenabschnitte stehen im gleichen Verhältnis wie die zugehörigen Strahlenabschnitte ab Z.</li></ul>
<p>Das gilt auch in der <strong>X-Figur</strong>, in der sich zwei Geraden in Z schneiden und die Parallelen auf verschiedenen Seiten von Z liegen. Achtung: Bei den Parallelen musst du immer mit Strecken ab Z rechnen, nicht mit AA′.</p>
<div class="example"><strong>Beispiel:</strong> ZA = 3 cm, AA′ = 2 cm, AB = 4 cm.<br>ZA′ = 3 cm + 2 cm = 5 cm; ${frac("A′B′", 4)} = ${frac(5, 3)} ⇒ A′B′ = 4 · 5 : 3 ≈ 6,67 cm.</div>
<div class="merke"><strong>Merke:</strong> Parallele Geraden schneiden von Z aus ähnliche Dreiecke ab. Stelle ein Verhältnis auf, in dem jede Strecke ab Z gemessen ist.</div>`,
    formulas: [
      { name: "Erster Strahlensatz", html: `${frac("ZA′", "ZA")} = ${frac("ZB′", "ZB")}`, quantities: "AB ∥ A′B′" },
      { name: "Zweiter Strahlensatz", html: `${frac("A′B′", "AB")} = ${frac("ZA′", "ZA")}`, quantities: "Strecken ab Z" },
    ],
    quiz: Q(
      "In einer V-Figur gilt AB ∥ A′B′, ZA = 4 cm, ZA′ = 6 cm und AB = 5 cm. Wie lang ist A′B′?",
      "7,5 cm",
      "7 cm",
      "3,33 cm",
      "A′B′ = 5 cm · 6 : 4 = 7,5 cm. Wer nur 2 cm addiert, rechnet nicht mit Verhältnissen; 3,33 cm entsteht durch das vertauschte Verhältnis.",
    ),
    lab: labRayTheorem,
    exercises: [exRayV, exRayX],
    celebrationMessage: "Du wendest den Strahlensatz in V-Figur und X-Figur an.",
  },
  {
    id: "ae-4-anwenden",
    section: "4",
    title: "Den Strahlensatz in Sachsituationen anwenden",
    subtitle: "Höhen und Entfernungen messen, die man nicht erreicht",
    whyItMatters: "Baumhöhen, Flussbreiten und Turmhöhen bestimmt man im Gelände mit dem Strahlensatz, oft über eine Bruchgleichung.",
    explanationHtml: `<p>In Sachaufgaben musst du zuerst die Strahlensatzfigur finden: Wo ist Z? Welche Strecken sind parallel? Häufig hilft eine Skizze mit einer Hilfslinie.</p>
<p>Steht die gesuchte Größe auf beiden Seiten des Verhältnisses, entsteht eine <strong>Bruchgleichung</strong>. Du löst sie wie in Jahrgangsstufe 8: mit den Nennern multiplizieren, ausmultiplizieren und nach x auflösen.</p>
<div class="example"><strong>Beispiel 1 (Peilen):</strong> Ein 2 m langer Stab steht 3 m vor dem Beobachter (Auge am Boden), der Baum 8 m hinter dem Stab. ${frac("H", 2)} = ${frac("3 + 8", 3)} ⇒ H = 2 · 11 : 3 ≈ 7,33 m.<br><strong>Beispiel 2 (Bruchgleichung):</strong> ${frac("x", "x + 12")} = ${frac("1,5", 4)} ⇒ 4x = 1,5x + 18 ⇒ 2,5x = 18 ⇒ x = 7,2.</div>
<div class="merke"><strong>Merke:</strong> Skizze, Z und Parallelen markieren, Verhältnis aufstellen, Gleichung lösen und das Ergebnis auf Plausibilität prüfen.</div>`,
    formulas: [
      { name: "Peilen", html: `${frac("H", "s")} = ${frac("d₁ + d₂", "d₁")}`, quantities: "s Stablänge, d₁ Abstand zum Stab, d₂ Stab bis Objekt" },
    ],
    quiz: Q(
      "Ein 1,5 m langer Stab wirft einen 2 m langen Schatten, ein Turm zur selben Zeit einen 30 m langen. Wie hoch ist der Turm?",
      "22,5 m",
      "40 m",
      "28,5 m",
      "H : 30 = 1,5 : 2 ⇒ H = 22,5 m. Mit dem vertauschten Verhältnis käme 40 m heraus.",
    ),
    lab: labTreeHeight,
    exercises: [exHeight, exRayEquation],
    celebrationMessage: "Du löst Messaufgaben im Gelände mit dem Strahlensatz.",
  },
  {
    id: "ae-5-flaeche-volumen",
    section: "4",
    title: "Flächeninhalt und Volumen beim Vergrößern",
    subtitle: "Längen mal k, Flächen mal k², Volumen mal k³",
    whyItMatters: "Ein doppelt so großes Modell braucht viermal so viel Farbe und achtmal so viel Material. Wer das übersieht, verschätzt sich gewaltig.",
    explanationHtml: `<p>Wird eine Figur oder ein Körper mit dem Faktor k maßstäblich vergrößert oder verkleinert, so gilt:</p>
<ul><li>Jede <strong>Länge</strong> wird k-mal so groß.</li><li>Jeder <strong>Flächeninhalt</strong> wird k²-mal so groß, denn eine Fläche hat zwei Ausdehnungen.</li><li>Jedes <strong>Volumen</strong> wird k³-mal so groß, denn ein Körper hat drei Ausdehnungen.</li></ul>
<div class="example"><strong>Beispiel:</strong> Ein Würfel mit 2 cm Kantenlänge wird auf 6 cm vergrößert, also k = 3.<br>Oberfläche: 6 · 2² = 24 cm² wird zu 6 · 6² = 216 cm², das ist 9 = 3² mal so viel.<br>Volumen: 2³ = 8 cm³ wird zu 6³ = 216 cm³, das ist 27 = 3³ mal so viel.<br>Ein Modellauto im Maßstab 1 : 10 hat nur ${frac(1, 100)} der Lackfläche und ${frac(1, "1000")} des Volumens.</div>
<div class="merke"><strong>Merke:</strong> Länge · k, Fläche · k², Volumen · k³. Aus einem Flächenfaktor erhältst du k durch Wurzelziehen.</div>`,
    formulas: [
      { name: "Flächen", html: "A′ = k² · A", quantities: "k Längenfaktor" },
      { name: "Volumen", html: "V′ = k³ · V", quantities: "k Längenfaktor" },
    ],
    quiz: Q(
      "Ein Würfel wird mit dem Faktor k = 2 vergrößert. Wie ändert sich sein Volumen?",
      "Es wird 8-mal so groß.",
      "Es wird doppelt so groß.",
      "Es wird 4-mal so groß.",
      "Jede der drei Kanten verdoppelt sich: 2 · 2 · 2 = 8. Viermal so groß wird die Oberfläche.",
    ),
    lab: labScale,
    exercises: [exScaleFactor, exScaleContext],
    celebrationMessage: "Du weißt, wie sich Flächen und Volumen beim Vergrößern ändern.",
  },
];
