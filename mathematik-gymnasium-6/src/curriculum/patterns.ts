import type { Guided } from "./make";
import { fmt, fracText, paren, rawFrac } from "../exercises/format";
import { choiceField as pick, numberField as num } from "./helpers";
import { task } from "./builders";
import {
  boxSurface,
  boxVolume,
  convertVolume,
  interest,
  gcd,
  isTerminating,
  lcm,
  paraArea,
  roundTo,
  periodOne,
  reduce,
  trapArea,
  triArea,
} from "./math";

const count = (value: number, one: string, many: string) =>
  `${fmt(value, 0)} ${Math.abs(value) === 1 ? one : many}`;

/** Anteil von einer Menge. */
export function partOf(id: string, thing: string, _one: string, dat = thing): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.int(2, 8);
      const n = rng.int(1, d - 1);
      const groups = rng.int(3, 12);
      const whole = d * groups;
      const part = n * groups;
      const hint =
        "Teile die Menge durch den Nenner und nimm dann so viele Teile, wie der Zähler sagt.";
      const answer = part;
      return task(
        `Berechne den Anteil ${rawFrac(n, d)} von ${fmt(whole, 0)} ${dat}.`,
        [
          num("Anzahl", answer, "", 0, {
            slips: [
              {
                value: groups,
                hint: "Das ist ein einzelner Bruchteil. Multipliziere noch mit dem Zähler.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(whole, 0)} : ${fmt(d, 0)} = ${fmt(groups, 0)}. ${fmt(groups, 0)} · ${fmt(n, 0)} = ${fmt(part, 0)}.`,
        `${fmt(answer, 0)} ${thing}.`,
        { n, d, whole },
      );
    },
  };
}

/** Aus dem Bruchteil das Ganze bestimmen. */
export function findWhole(id: string, thing: string, one: string): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.int(2, 8);
      const n = rng.int(1, d - 1);
      const groups = rng.int(3, 10);
      const part = n * groups;
      const whole = d * groups;
      const hint =
        "Ein Bruchteil ist bekannt. Teile ihn durch den Zähler und vervielfache mit dem Nenner.";
      return task(
        `${fmt(part, 0)} ${thing} sind ${rawFrac(n, d)} der Menge. Wie viele ${thing} sind es insgesamt?`,
        [
          num("Ganzes", whole, "", 0, {
            slips: [
              {
                value: part * d,
                hint: "Teile zuerst durch den Zähler. Der Bruchteil besteht aus mehreren Stücken.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(part, 0)} : ${fmt(n, 0)} = ${fmt(groups, 0)}. ${fmt(groups, 0)} · ${fmt(d, 0)} = ${fmt(whole, 0)}.`,
        `Das Ganze sind ${count(whole, one, thing)}.`,
        { n, d, part },
      );
    },
  };
}

export function extendFrac(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.int(2, 6);
      const n = rng.int(1, d - 1);
      const k = rng.int(2, 6);
      const hint =
        "Zähler und Nenner werden mit derselben Zahl multipliziert. Der Wert bleibt gleich.";
      return task(
        `Erweitere ${fracText(n, d)} mit ${fmt(k, 0)}. Welchen Zähler erhältst du?`,
        [
          num("Zähler", n * k, "", 0, {
            slips: [{ value: n + k, hint: "Erweitern ist Malnehmen, nicht Addieren." }],
          }),
        ],
        hint,
        `${fmt(n, 0)} · ${fmt(k, 0)} = ${fmt(n * k, 0)}, der Nenner wird ${fmt(d * k, 0)}.`,
        `Der neue Zähler ist ${fmt(n * k, 0)}.`,
        { n, d, k },
      );
    },
  };
}

export function reduceFrac(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.int(2, 8);
      const n = rng.int(1, d - 1);
      const k = rng.int(2, 5);
      const { n: rn, d: rd } = reduce(n, d);
      const hint =
        "Teile Zähler und Nenner durch denselben Teiler, bis nur noch 1 übrig ist.";
      return task(
        `Kürze ${rawFrac(n * k, d * k)} vollständig. Gib den Nenner des gekürzten Bruchs an.`,
        [
          num("Nenner", rd, "", 0, {
            slips: [{ value: d * k, hint: "Der Bruch ist noch nicht gekürzt." }],
          }),
        ],
        hint,
        `Gemeinsamer Teiler ${fmt(k * (n / rn), 0)}. Gekürzt: ${fracText(rn, rd)}.`,
        `Der Nenner ist ${fmt(rd, 0)}.`,
        { n, d, k },
      );
    },
  };
}

export function compareFrac(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d1 = rng.int(2, 8);
      let n1 = rng.int(1, d1 - 1);
      const same = rng.int(0, 4) === 0;
      let d2 = same ? d1 * rng.int(2, 3) : rng.int(2, 9);
      let n2 = same ? n1 * (d2 / d1) : rng.int(1, Math.max(1, d2 - 1));
      if (!same && n1 * d2 === n2 * d1) n2 = n2 < d2 - 1 ? n2 + 1 : Math.max(1, n2 - 1);
      if (!same && rawFrac(n1, d1) === rawFrac(n2, d2)) n1 = n1 < d1 - 1 ? n1 + 1 : 1;
      const left = n1 / d1;
      const right = n2 / d2;
      const names = ["der linke Bruch", "der rechte Bruch", "beide sind gleich groß"];
      const index = left > right ? 0 : right > left ? 1 : 2;
      const hint =
        "Ein gemeinsamer Nenner oder das Kürzen auf denselben Bruch zeigt die Ordnung.";
      return task(
        `Welcher Bruch ist größer: ${rawFrac(n1, d1)} oder ${rawFrac(n2, d2)}?`,
        [pick("Größer ist …", names, index)],
        hint,
        `${rawFrac(n1, d1)} = ${rawFrac(n1 * d2, d1 * d2)} und ${rawFrac(n2, d2)} = ${rawFrac(n2 * d1, d1 * d2)}.`,
        names[index],
        { n1, d1, n2, d2 },
      );
    },
  };
}

export function percentName(id: string, percentages: number[]): Guided {
  return {
    id,
    make: (rng) => {
      const p = rng.pick(percentages);
      const { n, d } = reduce(p, 100);
      const hint = "Prozent heißt Hundertstel. Kürze p/100.";
      return task(
        `Schreibe ${fmt(p, 0)} % als vollständig gekürzten Bruch und gib den Nenner an.`,
        [
          num("Nenner", d, "", 0, {
            slips: [{ value: 100, hint: "100 ist der Nenner vor dem Kürzen." }],
          }),
        ],
        hint,
        `${fmt(p, 0)} % = ${rawFrac(p, 100)} = ${fracText(n, d)}.`,
        `Der Nenner ist ${fmt(d, 0)}.`,
        { p },
      );
    },
  };
}

export function orderRational(id: string): Guided {
  return {
    id,
    make: (rng) => {
      let a = rng.int(-8, 8);
      let b = rng.int(-8, 8);
      if (a === b) b = a + (a < 8 ? 1 : -1);
      if (a % 2 === 0 && b % 2 === 0) a = a < 8 ? a + 1 : a - 1;
      const larger = Math.max(a, b);
      const hint =
        "Auf der Zahlengeraden liegt die größere Zahl weiter rechts. Die größere von zwei negativen Zahlen liegt näher an 0.";
      return task(
        `Welche Zahl ist größer: ${fmt(a / 2, 1)} oder ${fmt(b / 2, 1)}?`,
        [num("größere Zahl", larger / 2, "", 1)],
        hint,
        `Weiter rechts liegt ${fmt(larger / 2, 1)}.`,
        `Die größere Zahl ist ${fmt(larger / 2, 1)}.`,
        { a, b },
      );
    },
  };
}

export function placeDigit(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const ones = rng.int(0, 9);
      const tenths = rng.int(0, 9);
      const hundredths = rng.int(1, 9);
      const value = ones + tenths / 10 + hundredths / 100;
      const hint =
        "Die erste Stelle nach dem Komma sind Zehntel, die zweite Hundertstel.";
      return task(
        `Welchen Wert hat die Ziffer an der Hundertstelstelle in der Zahl ${fmt(value, 2)}?`,
        [
          num("Wert", hundredths / 100, "", 2, {
            slips: [
              {
                value: hundredths,
                hint: "Die Ziffer steht zwei Stellen nach dem Komma, ihr Wert ist Hundertstel.",
              },
            ],
          }),
        ],
        hint,
        `Hundertstel: ${fmt(hundredths, 0)} · 0,01 = ${fmt(hundredths / 100, 2)}.`,
        `Der Wert ist ${fmt(hundredths / 100, 2)}.`,
        { ones, tenths, hundredths },
      );
    },
  };
}

export function roundDecimal(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const tick = rng.int(-29, 29);
      const toOnes = id === "dezimal-runden";
      const value = toOnes ? tick / 10 : (tick * 10 + rng.int(1, 9)) / 100;
      const answer = roundTo(value, toOnes ? 0 : 1);
      const digits = toOnes ? 0 : 1;
      const place = toOnes ? "Einer" : "Zehntel";
      const hint =
        "Sieh auf die Stelle direkt rechts von der Rundungsstelle. Ab 5 wird aufgerundet.";
      return task(
        `Runde die Dezimalzahl ${fmt(value, 2)} auf ${place}.`,
        [num("gerundet", answer, "", digits)],
        hint,
        toOnes
          ? `Die Zehntelstelle ist ${fmt(Math.abs(tick % 10), 0)}. Gerundet: ${fmt(answer, 0)}.`
          : `Die Hundertstelstelle ist ${Math.round(Math.abs(value) * 100) % 10}. Runde auf Zehntel.`,
        `Gerundet: ${fmt(answer, digits)}.`,
        { tick },
      );
    },
  };
}

export function terminating(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 15, 16, 20, 25, 40]);
      const finite = isTerminating(1, d);
      const options = ["Er bricht ab.", "Er wird periodisch."];
      const hint =
        "Kürze zuerst. Der Dezimalbruch bricht ab, wenn der Nenner nur noch 2 und 5 als Primfaktoren hat.";
      return task(
        `Bricht der Dezimalbruch von ${fracText(1, d)} ab, oder wird er periodisch?`,
        [pick("Der Dezimalbruch …", options, finite ? 0 : 1)],
        hint,
        `Der Nenner ${fmt(d, 0)} ${finite ? "hat nach dem Kürzen nur die Primfaktoren 2 und 5" : "hat noch einen anderen Primfaktor"}.`,
        options[finite ? 0 : 1],
        { d },
      );
    },
  };
}

export function fracToDec(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.pick([2, 4, 5, 8, 10, 20, 25]);
      const n = rng.int(1, d - 1);
      const answer = n / d;
      const hint = "Erweitere auf 10, 100 oder 1.000 oder teile Zähler durch Nenner.";
      return task(
        `Schreibe den Bruch ${fracText(n, d)} als Dezimalbruch.`,
        [num("Dezimalbruch", answer, "", 3)],
        hint,
        `${fracText(n, d)} = ${fmt(answer, 3)}.`,
        fmt(answer, 3),
        { n, d },
      );
    },
  };
}

export function decPeriod(id: string): Guided {
  return {
    id,
    make: (rng) => {
      // The quick check already asks for the fraction behind 0,222…
      const digit = rng.pick([1, 3, 4, 5, 6, 7, 8, 9]);
      const { n, d } = periodOne(digit);
      const hint =
        "Eine reine Periode aus einer Ziffer ist diese Ziffer geteilt durch 9. Kürze danach.";
      return task(
        `Die Zahl 0,${String(digit).repeat(3)}… mit der Periode ${digit} soll als vollständig gekürzter Bruch geschrieben werden. Welchen Nenner hat er?`,
        [
          num("Nenner", d, "", 0, {
            slips: [{ value: 9, hint: "9 ist der Nenner vor dem Kürzen." }],
          }),
        ],
        hint,
        `0,${String(digit).repeat(3)}… = ${rawFrac(digit, 9)}${d === 9 ? "" : " = " + fracText(n, d)}.`,
        `Der Nenner ist ${fmt(d, 0)}.`,
        { digit },
      );
    },
  };
}

export function addSame(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.int(2, 12);
      const n1 = rng.int(1, d - 1);
      const n2 = rng.int(1, d - 1);
      const s1 = rng.int(0, 1) === 0 ? 1 : -1;
      const s2 = rng.int(0, 1) === 0 ? 1 : -1;
      const { n, d: rd } = reduce(s1 * n1 + s2 * n2, d);
      const shown =
        s2 < 0
          ? `${rawFrac(s1 * n1, d)} − ${rawFrac(n2, d)}`
          : `${rawFrac(s1 * n1, d)} + ${rawFrac(n2, d)}`;
      const hint =
        "Gleichnamige Brüche: Zähler addieren oder subtrahieren, Nenner behalten, danach kürzen.";
      return task(
        `Berechne ${shown} und gib den Nenner des gekürzten Ergebnisses an.`,
        [num("Nenner", rd, "", 0)],
        hint,
        `Zähler ${fmt(s1 * n1 + s2 * n2, 0)}, Nenner ${fmt(d, 0)}. Gekürzt ${fracText(n, rd)}.`,
        `Der Nenner ist ${fmt(rd, 0)}.`,
        { n1, n2, d },
      );
    },
  };
}

export function addDifferent(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d1 = rng.int(2, 6);
      const d2 = rng.pick([2, 3, 4, 5, 6].filter((d) => d !== d1));
      const n1 = rng.int(1, d1 - 1) * (rng.int(0, 1) === 0 ? 1 : -1);
      const n2 = rng.int(1, d2 - 1) * (rng.int(0, 1) === 0 ? 1 : -1);
      const { n, d } = reduce(n1 * d2 + n2 * d1, d1 * d2);
      const shown =
        n2 < 0
          ? `${rawFrac(n1, d1)} − ${rawFrac(-n2, d2)}`
          : `${rawFrac(n1, d1)} + ${rawFrac(n2, d2)}`;
      const hint =
        "Mache die Brüche gleichnamig. Der Hauptnenner ist ein gemeinsames Vielfaches der Nenner.";
      return task(
        `Berechne ${shown}. Gib den Zähler des vollständig gekürzten Ergebnisses an.`,
        [
          num("Zähler", n, "", 0, {
            slips: [
              {
                value: n1 + n2,
                hint: "Zähler darf man nur addieren, wenn die Nenner gleich sind.",
              },
            ],
          }),
        ],
        hint,
        `Hauptnenner ${fmt(lcm(d1, d2), 0)}. Gekürzt ${fracText(n, d)}.`,
        `Der Zähler ist ${fmt(n, 0)}.`,
        { n1, d1, n2, d2 },
      );
    },
  };
}

export function addMixed(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const w = rng.int(1, 4);
      const d = rng.int(2, 6);
      const n = rng.int(1, d - 1);
      const w2 = rng.int(1, 3);
      const alone = w * d + n;
      const add = id === "gemischt-summe";
      const answer = add ? alone + w2 * d : alone;
      const hint =
        "Wandle die gemischte Zahl in einen unechten Bruch: Ganze mal Nenner plus Zähler.";
      return task(
        `${add ? "Addiere " + fmt(w2, 0) + " und die gemischte Zahl" : "Betrachte die gemischte Zahl"} ${w} ${rawFrac(n, d)}. Welchen Zähler hat ${add ? "die Summe" : "sie"} als Bruch mit Nenner ${d}?`,
        [
          num("Zähler", answer, "", 0, {
            slips: [
              {
                value: w + n,
                hint: "Die Ganzen müssen zuerst in Bruchteile verwandelt werden.",
              },
            ],
          }),
        ],
        hint,
        `${w} · ${d} + ${n} = ${alone}.${add ? " Dazu kommen " + w2 + " · " + d + " weitere Teile." : ""}`,
        `Der Zähler ist ${fmt(answer, 0)}.`,
        { w, n, d, w2 },
      );
    },
  };
}

export function addDecimal(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(-20, 30);
      const b = rng.int(-20, 30);
      const answer = (a + b) / 10;
      const hint =
        "Gleiche Stellen untereinander: Zehntel zu Zehnteln. Das Komma bleibt in seiner Spalte.";
      return task(
        `Berechne schriftlich die Summe ${fmt(a / 10, 1)} + ${paren(b / 10, 1)}.`,
        [
          num("Summe", answer, "", 1, {
            slips: [
              {
                value: a + b,
                hint: "Die Zahlen sind Zehntel. Das Komma darf nicht verschwinden.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(a / 10, 1)} + ${paren(b / 10, 1)} = ${fmt(answer, 1)}.`,
        fmt(answer, 1),
        { a, b },
      );
    },
  };
}

export function addSmart(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(1, 8);
      const b = 10 - a;
      const c = rng.int(-6, 6);
      const answer = (a + b + c) / 10;
      const hint =
        "Paare, die zusammen 1 ergeben, rechnest du zuerst. Die Reihenfolge der Summanden darfst du ändern.";
      return task(
        `Berechne geschickt ${fmt(a / 10, 1)} + ${paren(c / 10, 1)} + ${fmt(b / 10, 1)}.`,
        [num("Summe", answer, "", 1)],
        hint,
        `${fmt(a / 10, 1)} + ${fmt(b / 10, 1)} = 1. Dazu ${fmt(c / 10, 1)} ergibt ${fmt(answer, 1)}.`,
        fmt(answer, 1),
        { a, b, c },
      );
    },
  };
}

export function termAdd(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const x = rng.int(-5, 8);
      const y = rng.int(1, 7);
      const z = rng.int(1, 6);
      const mode = rng.int(0, 2);
      const answer = mode === 1 ? x - (y + z) : x + y - z;
      const shown =
        mode === 0
          ? `${fmt(x, 0)} + ${fmt(y, 0)} − ${fmt(z, 0)}`
          : mode === 1
            ? `${fmt(x, 0)} − (${fmt(y, 0)} + ${fmt(z, 0)})`
            : `(${fmt(x, 0)} + ${fmt(y, 0)}) − ${fmt(z, 0)}`;
      const hint =
        "Klammern zuerst. Ohne Klammern rechnest du von links nach rechts, Plus und Minus sind gleichrangig.";
      return task(
        `Berechne den Wert des Terms ${shown}.`,
        [
          num("Wert", answer, "", 0, {
            slips: [
              {
                value: x - y + z,
                hint: "Eine Klammer oder das Vorzeichen vor der Klammer ändert die Rechnung.",
              },
            ],
          }),
        ],
        hint,
        `${shown} = ${fmt(answer, 0)}.`,
        fmt(answer, 0),
        { x, y, z, mode },
      );
    },
  };
}

export function estimateSum(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(11, 89);
      const b = rng.int(11, 89);
      const answer = Math.round(a / 10) + Math.round(b / 10);
      const hint =
        "Runde jeden Summanden auf Einer und addiere die gerundeten Zahlen. Das ist der Überschlag, nicht die genaue Summe.";
      return task(
        `Gib einen Überschlag auf Einer für ${fmt(a / 10, 1)} + ${fmt(b / 10, 1)} an.`,
        [
          num("Überschlag", answer, "", 0, {
            slips: [
              {
                value: (a + b) / 10,
                hint: "Das ist die genaue Summe. Für den Überschlag rundest du zuerst.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(a / 10, 1)} wird ${fmt(Math.round(a / 10), 0)}, ${fmt(b / 10, 1)} wird ${fmt(Math.round(b / 10), 0)}. Summe ${fmt(answer, 0)}.`,
        `Der Überschlag ist ${fmt(answer, 0)}.`,
        { a, b },
      );
    },
  };
}

export function mulFrac(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d1 = rng.int(2, 6);
      const n1 = rng.int(1, d1 - 1);
      const d2 = rng.int(2, 6);
      const n2 = rng.int(1, d2 - 1);
      const { n, d } = reduce(n1 * n2, d1 * d2);
      const hint =
        "Von einem Bruch einen Anteil nehmen: Zähler mal Zähler, Nenner mal Nenner, danach kürzen.";
      return task(
        `Berechne ${rawFrac(n1, d1)} · ${rawFrac(n2, d2)} und gib den Zähler des gekürzten Produkts an.`,
        [num("Zähler", n, "", 0)],
        hint,
        `${fmt(n1, 0)} · ${fmt(n2, 0)} im Zähler, ${fmt(d1, 0)} · ${fmt(d2, 0)} im Nenner. Gekürzt ${fracText(n, d)}.`,
        `Der Zähler ist ${fmt(n, 0)}.`,
        { n1, d1, n2, d2 },
      );
    },
  };
}

export function divFrac(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d1 = rng.int(2, 6);
      const n1 = rng.int(1, d1 - 1);
      const d2 = rng.int(2, 6);
      const n2 = rng.int(1, d2 - 1);
      const { n, d } = reduce(n1 * d2, d1 * n2);
      const numerator = id === "kehrbruch-produkt";
      const hint = "Durch einen Bruch teilen heißt mit dem Kehrbruch malnehmen.";
      return task(
        `Berechne ${rawFrac(n1, d1)} : ${rawFrac(n2, d2)} und gib den ${numerator ? "Zähler" : "Nenner"} des vollständig gekürzten Quotienten an.`,
        [
          numerator
            ? num("Zähler", n, "", 0)
            : num("Nenner", d, "", 0, {
                slips: [
                  {
                    value: reduce(n1 * n2, d1 * d2).d,
                    hint: "Kehre den zweiten Bruch vor dem Multiplizieren um.",
                  },
                ],
              }),
        ],
        hint,
        `Kehrbruch ${fracText(d2, n2)}. Ergebnis ${fracText(n, d)}.`,
        `Der ${numerator ? "Zähler" : "Nenner"} ist ${numerator ? n : d}.`,
        { n1, d1, n2, d2 },
      );
    },
  };
}

export function mulDec(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 9);
      const b = rng.int(1, 9);
      const answer = (a * b) / 10;
      const hint =
        "Rechne zuerst ohne Komma und setze so viele Nachkommastellen, wie beide Faktoren zusammen haben.";
      return task(
        `Berechne das Produkt der Zahlen ${fmt(a, 0)} · ${fmt(b / 10, 1)}.`,
        [
          num("Produkt", answer, "", 1, {
            slips: [{ value: a * b, hint: "Im Produkt bleibt eine Nachkommastelle." }],
          }),
        ],
        hint,
        `${fmt(a, 0)} · ${fmt(b, 0)} = ${fmt(a * b, 0)}, eine Stelle nach dem Komma: ${fmt(answer, 1)}.`,
        fmt(answer, 1),
        { a, b },
      );
    },
  };
}

export function divDec(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const divisor = rng.int(2, 9);
      const quotient = rng.int(2, 12);
      const dividend = (quotient * divisor) / 10;
      const hint =
        "Verschiebe das Komma im Divisor und im Dividenden um gleich viele Stellen, bis der Divisor ganz ist.";
      return task(
        `Berechne den Quotienten ${fmt(dividend, 1)} : ${fmt(divisor / 10, 1)}.`,
        [
          num("Quotient", quotient, "", 0, {
            slips: [
              {
                value: dividend / divisor,
                hint: "Das Komma im Divisor muss mitwandern.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(dividend, 1)} : ${fmt(divisor / 10, 1)} = ${fmt(dividend * 10, 0)} : ${fmt(divisor, 0)} = ${fmt(quotient, 0)}.`,
        fmt(quotient, 0),
        { divisor, quotient },
      );
    },
  };
}

export function powerNat(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const base = rng.int(2, 9);
      const exp = rng.int(2, 4);
      const answer = base ** exp;
      const hint =
        "Die Basis wird genau so oft als Faktor genommen, wie der Exponent angibt.";
      return task(
        `Welchen Wert hat die Potenz ${fmt(base, 0)} hoch ${fmt(exp, 0)}?`,
        [
          num("Wert", answer, "", 0, {
            slips: [
              { value: base * exp, hint: "Hoch ist kein Malnehmen des Exponenten." },
            ],
          }),
        ],
        hint,
        Array.from({ length: exp }, () => fmt(base, 0)).join(" · ") +
          ` = ${fmt(answer, 0)}.`,
        fmt(answer, 0),
        { base, exp },
      );
    },
  };
}

export function powerNeg(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const base = rng.int(2, 9);
      const exp = rng.int(1, 4);
      const answerDen = base ** exp;
      const hint =
        "Eine Potenz mit negativem Exponenten ist 1 geteilt durch die Potenz mit positivem Exponenten.";
      return task(
        `Schreibe ${fmt(base, 0)} hoch ${fmt(-exp, 0)} als Bruch und gib den Nenner an.`,
        [
          num("Nenner", answerDen, "", 0, {
            slips: [
              {
                value: base * exp,
                hint: "Der negative Exponent macht einen Bruch, keinen negativen Wert der Basis.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(base, 0)} hoch ${fmt(-exp, 0)} = 1/${fmt(answerDen, 0)}.`,
        `Der Nenner ist ${fmt(answerDen, 0)}.`,
        { base, exp },
      );
    },
  };
}

export function mulSmart(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.pick([2, 4, 5, 8]);
      const b = rng.pick([25, 50]);
      const c = rng.int(2, 8);
      const answer = a * b * c;
      const hint =
        "Vertausche Faktoren so, dass 4 · 25 oder 2 · 50 zuerst 100 ergeben.";
      return task(
        `Berechne das Produkt geschickt: ${fmt(c, 0)} · ${fmt(a, 0)} · ${fmt(b, 0)}.`,
        [num("Produkt", answer, "", 0)],
        hint,
        `${fmt(a, 0)} · ${fmt(b, 0)} = ${fmt(a * b, 0)}. Mal ${fmt(c, 0)} ergibt ${fmt(answer, 0)}.`,
        fmt(answer, 0),
        { a, b, c },
      );
    },
  };
}

export function orderOps(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 9);
      const b = rng.int(2, 6);
      const c = rng.int(2, 8);
      const answer = a + b * c;
      const hint = "Punkt vor Strich: zuerst malnehmen, dann addieren.";
      return task(
        `Berechne den Term ${fmt(a, 0)} + ${fmt(b, 0)} · ${fmt(c, 0)} schrittweise.`,
        [
          num("Wert", answer, "", 0, {
            slips: [
              {
                value: (a + b) * c,
                hint: "Zuerst wird multipliziert, nicht die Summe.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(b, 0)} · ${fmt(c, 0)} = ${fmt(b * c, 0)}. Dazu ${fmt(a, 0)} ergibt ${fmt(answer, 0)}.`,
        fmt(answer, 0),
        { a, b, c },
      );
    },
  };
}

export function mentalTerm(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 5);
      const b = rng.int(2, 5);
      const answer = a * b - a;
      const hint =
        "Kleine Zahlen kannst du im Kopf lassen. Klammere den gemeinsamen Faktor, wenn es hilft: a · b − a = a · (b − 1).";
      return task(
        `Berechne im Kopf den Term ${fmt(a, 0)} · ${fmt(b, 0)} − ${fmt(a, 0)}.`,
        [num("Wert", answer, "", 0)],
        hint,
        `${fmt(a, 0)} · (${fmt(b, 0)} − 1) = ${fmt(a, 0)} · ${fmt(b - 1, 0)} = ${fmt(answer, 0)}.`,
        fmt(answer, 0),
        { a, b },
      );
    },
  };
}

export function distributive(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 9);
      const b = rng.int(4, 20);
      const c = rng.int(2, 9);
      const answer = a * (b + c);
      const hint =
        "a · (b + c) = a · b + a · c. Du darfst zuerst die Klammer ausrechnen.";
      return task(
        `Berechne das Produkt ${fmt(a, 0)} · (${fmt(b, 0)} + ${fmt(c, 0)}).`,
        [
          num("Wert", answer, "", 0, {
            slips: [{ value: a * b + c, hint: "Der Faktor gilt für beide Summanden." }],
          }),
        ],
        hint,
        `${fmt(a, 0)} · ${fmt(b, 0)} + ${fmt(a, 0)} · ${fmt(c, 0)} = ${fmt(a * b, 0)} + ${fmt(a * c, 0)} = ${fmt(answer, 0)}.`,
        fmt(answer, 0),
        { a, b, c },
      );
    },
  };
}

export function partOfPart(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d1 = rng.pick([2, 3, 4, 5]);
      const n1 = 1;
      const d2 = rng.pick(d1 === 2 ? [3, 5] : [2, 3, 4, 5]);
      const n2 = rng.int(1, d2 - 1);
      const { n, d } = reduce(n1 * n2, d1 * d2);
      const hint = "Ein Anteil von einem Anteil ist das Produkt der beiden Brüche.";
      return task(
        `Wie viel ist ${fracText(n1, d1)} von ${fracText(n2, d2)}? Gib den Nenner des gekürzten Bruchs an.`,
        [num("Nenner", d, "", 0)],
        hint,
        `${fracText(n1, d1)} · ${fracText(n2, d2)} = ${fracText(n, d)}.`,
        `Der Nenner ist ${fmt(d, 0)}.`,
        { d1, n2, d2 },
      );
    },
  };
}

export function wordMix(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const d = rng.pick([2, 4, 5]);
      const n = rng.int(1, d - 1);
      const p = rng.pick([10, 20, 25, 50]);
      const groups = (100 / gcd(p, 100)) * rng.int(1, 3);
      const whole = d * groups;
      const part = n * groups;
      const answer = (part * p) / 100;
      const hint =
        "Zuerst den Bruchteil der Menge, danach den Prozentsatz von diesem Zwischenergebnis.";
      return task(
        `Von ${fmt(whole, 0)} Schülerinnen und Schülern fahren ${fracText(n, d)} mit. ${fmt(p, 0)} % davon kommen zu spät. Wie viele sind das?`,
        [
          num("Anzahl", answer, "", 0, {
            slips: [
              {
                value: (whole * p) / 100,
                hint: "Der Prozentsatz bezieht sich auf den Bruchteil, nicht auf die ganze Gruppe.",
              },
            ],
          }),
        ],
        hint,
        `${fracText(n, d)} von ${fmt(whole, 0)} ist ${fmt(part, 0)}. ${fmt(p, 0)} % davon sind ${fmt(answer, 0)}.`,
        fmt(answer, 0),
        { whole, n, d, p },
      );
    },
  };
}

export function paraTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const g = rng.int(4, 18);
      const h = rng.int(3, 12);
      const side = h + rng.int(1, 4);
      const answer = paraArea(g, h);
      const hint =
        "Zum Flächeninhalt gehören Grundlinie und die senkrecht dazu gemessene Höhe, nicht die schräge Seite.";
      return task(
        `Ein Parallelogramm hat die Grundlinie ${fmt(g, 0)} cm und die zugehörige Höhe ${fmt(h, 0)} cm. Wie groß ist der Flächeninhalt?`,
        [
          num("Flächeninhalt", answer, "cm²", 0, {
            slips: [{ value: g * side, hint: "Die schräge Seite ist nicht die Höhe." }],
          }),
        ],
        hint,
        `${fmt(g, 0)} · ${fmt(h, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} ${"cm²"}.`,
        { g, h, side },
      );
    },
  };
}

export function triTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const g = rng.int(2, 9) * 2;
      const h = rng.int(3, 12);
      const answer = triArea(g, h);
      const hint =
        "Dreieck: Grundlinie mal zugehörige Höhe, danach durch 2. Ein Dreieck ist die Hälfte eines Parallelogramms.";
      return task(
        `Ein Dreieck hat die Grundseite ${fmt(g, 0)} cm und die zugehörige Höhe ${fmt(h, 0)} cm. Wie groß ist der Flächeninhalt?`,
        [
          num("Flächeninhalt", answer, "cm²", 0, {
            slips: [
              {
                value: g * h,
                hint: "Das wäre das Parallelogramm. Das Dreieck ist die Hälfte.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(g, 0)} · ${fmt(h, 0)} : 2 = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} ${"cm²"}.`,
        { g, h },
      );
    },
  };
}

export function trapTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(3, 10) * 2;
      const c = rng.int(1, a / 2 - 1) * 2;
      const h = rng.int(2, 9);
      const answer = trapArea(a, c, h);
      const hint =
        "Trapez: die beiden parallelen Seiten addieren, durch 2 teilen, mit der Höhe malnehmen.";
      return task(
        `Ein Trapez hat die parallelen Seiten ${fmt(a, 0)} cm und ${fmt(c, 0)} cm und die Höhe ${fmt(h, 0)} cm. Wie groß ist der Flächeninhalt?`,
        [
          num("Flächeninhalt", answer, "cm²", 0, {
            slips: [
              {
                value: a * c * h,
                hint: "Die parallelen Seiten werden addiert, nicht multipliziert.",
              },
            ],
          }),
        ],
        hint,
        `(${fmt(a, 0)} + ${fmt(c, 0)}) : 2 · ${fmt(h, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} ${"cm²"}.`,
        { a, c, h },
      );
    },
  };
}

export function factorOut(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 9);
      const b = rng.int(2, 8);
      const c = rng.int(2, 8);
      const hint = "Ein Faktor, der in beiden Produkten steht, lässt sich ausklammern.";
      return task(
        `Welcher gemeinsame Faktor steckt in ${fmt(a, 0)} · ${fmt(b, 0)} + ${fmt(a, 0)} · ${fmt(c, 0)}?`,
        [
          num("Faktor", a, "", 0, {
            slips: [
              {
                value: b + c,
                hint: "Das ist die Summe in der Klammer, nicht der ausgeklammerte Faktor.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(a, 0)} · (${fmt(b, 0)} + ${fmt(c, 0)}).`,
        `Der Faktor ist ${fmt(a, 0)}.`,
        { a, b, c },
      );
    },
  };
}

export function faceTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(3, 12);
      const b = rng.int(2, 9);
      const c = rng.int(2, 8);
      const answer = a * b;
      const hint =
        "Eine Begrenzungsfläche des Quaders ist ein Rechteck aus zwei Kanten. Die dritte Kante gehört zu einer anderen Fläche.";
      return task(
        `Ein Quader misst ${fmt(a, 0)} cm, ${fmt(b, 0)} cm und ${fmt(c, 0)} cm. Wie groß ist die Rechteckfläche aus den ersten beiden Kanten?`,
        [
          num("Fläche", answer, "cm²", 0, {
            slips: [
              {
                value: a * b * c,
                hint: "Das Produkt aller drei Kanten ist das Volumen, nicht eine Fläche.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(a, 0)} · ${fmt(b, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} cm².`,
        { a, b, c },
      );
    },
  };
}

export function whichLength(id: string, shape = "Parallelogramms"): Guided {
  return {
    id,
    make: (rng) => {
      let base = rng.int(6, 14);
      const height = rng.int(3, 8);
      if (base === height) base += 1;
      const slant = height + rng.int(2, 5);
      if (base === slant) base++;
      const options = [
        `${fmt(base, 0)} cm`,
        `${fmt(height, 0)} cm`,
        `${fmt(slant, 0)} cm`,
      ];
      const hint =
        "Die Höhe steht senkrecht auf der Grundlinie. Eine schräge Seite ist meist länger als die Höhe.";
      return task(
        `Zum Flächeninhalt eines ${shape} mit Grundlinie ${fmt(base, 0)} cm gehört welche Strecke als Höhe, wenn die schräge Seite ${fmt(slant, 0)} cm misst und der senkrechte Abstand ${fmt(height, 0)} cm beträgt?`,
        [pick("Die Höhe ist …", options, 1)],
        hint,
        `Senkrecht zur Grundlinie steht der Abstand ${fmt(height, 0)} cm.`,
        `Die Höhe ist ${fmt(height, 0)} cm.`,
        { base, height, slant },
      );
    },
  };
}

export function compareAreas(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const g1 = rng.int(4, 12);
      const h1 = rng.int(3, 9);
      let g2 = rng.int(4, 12);
      let h2 = rng.int(3, 9);
      let tri = triArea(g1, h1);
      let para = paraArea(g2, h2);
      if (tri === para) {
        h2 += 1;
        para = paraArea(g2, h2);
      }
      const options = ["das Dreieck", "das Parallelogramm"];
      const index = tri > para ? 0 : 1;
      const hint =
        "Rechne beide Flächeninhalte. Gleiche Grundlinie und gleiche Höhe würden das Dreieck zur Hälfte des Parallelogramms machen; hier können die Maße verschieden sein.";
      return task(
        `Ein Dreieck hat die Grundlinie ${fmt(g1, 0)} cm und die Höhe ${fmt(h1, 0)} cm. Ein Parallelogramm hat die Grundlinie ${fmt(g2, 0)} cm und die Höhe ${fmt(h2, 0)} cm. Welche Figur hat den größeren Flächeninhalt?`,
        [pick("Größer ist …", options, index)],
        hint,
        `Dreieck ${fmt(tri, 1)}, Parallelogramm ${fmt(para, 0)}.`,
        options[index] === "das Dreieck"
          ? "Das Dreieck ist größer."
          : "Das Parallelogramm ist größer.",
        { g1, h1, g2, h2 },
      );
    },
  };
}

export function surfaceTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 8);
      const b = rng.int(2, 6);
      const c = rng.int(2, 6);
      const answer = boxSurface(a, b, c);
      const hint =
        "Ein Quader hat drei Paare gleicher Rechtecke: 2 · (a·b + a·c + b·c).";
      return task(
        `Ein Quader ist ${fmt(a, 0)} cm lang, ${fmt(b, 0)} cm breit und ${fmt(c, 0)} cm hoch. Wie groß ist die Oberfläche?`,
        [
          num("Oberfläche", answer, "cm²", 0, {
            slips: [
              {
                value: boxVolume(a, b, c),
                hint: "Das ist das Volumen. Die Oberfläche zählt die Rechtecke außen.",
              },
            ],
          }),
        ],
        hint,
        `2 · (${fmt(a * b, 0)} + ${fmt(a * c, 0)} + ${fmt(b * c, 0)}) = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} cm².`,
        { a, b, c },
      );
    },
  };
}

export function volumeTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 9);
      const b = rng.int(2, 7);
      const c = rng.int(2, 6);
      const answer = boxVolume(a, b, c);
      const hint =
        "Volumen eines Quaders: Länge mal Breite mal Höhe. Die Einheit ist eine Raummaßeinheit.";
      return task(
        `Ein Quader misst ${fmt(a, 0)} cm, ${fmt(b, 0)} cm und ${fmt(c, 0)} cm. Welches Volumen hat er?`,
        [
          num("Volumen", answer, "cm³", 0, {
            slips: [
              {
                value: boxSurface(a, b, c),
                hint: "Das ist die Oberfläche, nicht der Rauminhalt.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(a, 0)} · ${fmt(b, 0)} · ${fmt(c, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} ${"cm³"}.`,
        { a, b, c },
      );
    },
  };
}

export function convertVol(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const row = rng.pick([
        {
          from: "dm3",
          to: "cm3",
          fromText: "dm³",
          toText: "cm³",
          value: rng.int(2, 9),
        },
        { from: "l", to: "ml", fromText: "l", toText: "ml", value: rng.int(2, 9) },
        { from: "m3", to: "l", fromText: "m³", toText: "l", value: rng.int(2, 6) },
        { from: "cm3", to: "ml", fromText: "cm³", toText: "ml", value: rng.int(2, 40) },
      ]);
      const answer = convertVolume(row.value, row.from, row.to);
      const hint =
        "Benachbarte Raummaßeinheiten unterscheiden sich um den Faktor 1.000. Ein Liter ist ein Kubikdezimeter, ein Milliliter ein Kubikzentimeter.";
      return task(
        `Rechne die Volumenangabe ${fmt(row.value, 0)} ${row.fromText} in ${row.toText} um.`,
        [
          num("Wert", answer, row.toText, 0, {
            slips: [
              {
                value: row.value * 100,
                hint: "Bei Flächen ist der Faktor 100. Bei Volumen ist er 1.000, außer bei l und dm³ sowie ml und cm³.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(row.value, 0)} ${row.fromText} = ${fmt(answer, 0)} ${row.toText}.`,
        `${fmt(answer, 0)} ${row.toText}.`,
        { value: row.value },
      );
    },
  };
}

export function approxVol(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 6) * 10;
      const b = rng.int(2, 5) * 10;
      const c = rng.int(2, 4) * 10;
      const answer = boxVolume(a, b, c);
      const hint =
        "Ersetze den Körper durch einen passenden Quader und rechne dessen Volumen. Das ist ein Näherungswert.";
      return task(
        `Ein Karton wird als Quader ${fmt(a, 0)} cm mal ${fmt(b, 0)} cm mal ${fmt(c, 0)} cm genähert. Welchen Näherungswert hat das Volumen?`,
        [num("Näherung", answer, "cm³", 0)],
        hint,
        `${fmt(a, 0)} · ${fmt(b, 0)} · ${fmt(c, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} cm³.`,
        { a, b, c },
      );
    },
  };
}

export function splitVol(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(5, 9);
      const b = rng.int(3, 6);
      const c = rng.int(2, 5);
      const cut = rng.int(2, a - 2);
      const left = cut * b * c;
      const right = (a - cut) * b * c;
      const answer = left + right;
      const hint =
        "Zerlege den Körper in zwei Quader, rechne beide Volumen und addiere. Zusammen ist das die ganze Länge mal Breite mal Höhe.";
      return task(
        `Ein Quader von ${fmt(a, 0)} cm mal ${fmt(b, 0)} cm mal ${fmt(c, 0)} cm wird nach ${fmt(cut, 0)} cm zerschnitten. Welches Volumen haben beide Stücke zusammen?`,
        [
          num("Volumen", answer, "cm³", 0, {
            slips: [{ value: left, hint: "Das ist nur eines der beiden Stücke." }],
          }),
        ],
        hint,
        `${fmt(left, 0)} + ${fmt(right, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} cm³.`,
        { a, b, c, cut },
      );
    },
  };
}

export function compoundVol(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(6, 10);
      const b = rng.int(5, 8);
      const h = rng.int(2, 4);
      const holeA = rng.int(2, a - 2);
      const holeB = rng.int(2, b - 2);
      const answer = (a * b - holeA * holeB) * h;
      const hint =
        "Vom großen Quader ziehst du den fehlenden Quader ab. Beide haben hier dieselbe Höhe.";
      return task(
        `Ein Quader ${fmt(a, 0)} cm mal ${fmt(b, 0)} cm mal ${fmt(h, 0)} cm hat eine quaderförmige Aussparung ${fmt(holeA, 0)} cm mal ${fmt(holeB, 0)} cm über die ganze Höhe. Welches Volumen bleibt?`,
        [
          num("Volumen", answer, "cm³", 0, {
            slips: [
              { value: a * b * h, hint: "Die Aussparung ist noch nicht abgezogen." },
            ],
          }),
        ],
        hint,
        `(${fmt(a * b, 0)} − ${fmt(holeA * holeB, 0)}) · ${fmt(h, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} cm³.`,
        { a, b, h },
      );
    },
  };
}

export function percentOf(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const p = rng.pick([5, 10, 20, 25, 50]);
      const g = rng.int(2, 16) * 20;
      const answer = (g * p) / 100;
      const hint = "Prozentwert = Grundwert mal Prozentsatz geteilt durch 100.";
      return task(
        `Welcher Prozentwert gehört zu ${fmt(p, 0)} % von ${fmt(g, 0)} €?`,
        [
          num("Prozentwert", answer, "€", 0, {
            slips: [
              {
                value: g / p,
                hint: "Teile durch 100 und nimm den Prozentsatz mal, nicht den Grundwert geteilt durch den Prozentsatz.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(g, 0)} · ${fmt(p, 0)} : 100 = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} €.`,
        { g, p },
      );
    },
  };
}

export function percentRate(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const p = rng.pick([5, 10, 20, 25, 40, 50]);
      const g = rng.int(2, 12) * 20;
      const w = (g * p) / 100;
      const hint = "Prozentsatz = Prozentwert geteilt durch Grundwert, mal 100.";
      return task(
        `${fmt(w, 0)} € von ${fmt(g, 0)} € sind wie viel Prozent?`,
        [
          num("Prozentsatz", p, "%", 0, {
            slips: [
              {
                value: w,
                hint: "Das ist der Prozentwert in Euro oder Stimmen, noch nicht der Prozentsatz.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(w, 0)} : ${fmt(g, 0)} · 100 = ${fmt(p, 0)}.`,
        `${fmt(p, 0)} %.`,
        { g, p },
      );
    },
  };
}

export function percentBase(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const p = rng.pick([10, 20, 25, 50]);
      const g = rng.int(2, 12) * 20;
      const w = (g * p) / 100;
      const hint = "Grundwert = Prozentwert geteilt durch den Prozentsatz, mal 100.";
      return task(
        `${fmt(w, 0)} € sind ${fmt(p, 0)} %. Wie groß ist der Grundwert?`,
        [
          num("Grundwert", g, "€", 0, {
            slips: [
              {
                value: w * p,
                hint: "Der Prozentsatz steht im Nenner, nicht als weiterer Faktor ohne die 100.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(w, 0)} : ${fmt(p, 0)} · 100 = ${fmt(g, 0)}.`,
        `${fmt(g, 0)} €.`,
        { g, p },
      );
    },
  };
}

export function discountTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const p = rng.pick([10, 20, 25, 50]);
      const g = rng.int(2, 16) * 20;
      const off = (g * p) / 100;
      const answer = g - off;
      const hint =
        "Zuerst den Rabatt als Prozentwert, dann vom Grundwert abziehen. Der neue Preis ist nicht der Rabatt.";
      return task(
        `Ein Preis von ${fmt(g, 0)} € wird um ${fmt(p, 0)} % gesenkt. Welcher Preis bleibt?`,
        [
          num("neuer Preis", answer, "€", 0, {
            slips: [{ value: off, hint: "Das ist der Rabatt, nicht der neue Preis." }],
          }),
        ],
        hint,
        `Rabatt ${fmt(off, 0)} €. ${fmt(g, 0)} − ${fmt(off, 0)} = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} €.`,
        { g, p },
      );
    },
  };
}

export function interestTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const p = rng.pick([1, 2, 3, 4, 5]);
      const capital = rng.int(2, 12) * 100;
      const answer = interest(capital, p);
      const hint =
        "Zinsen für ein Jahr: Kapital mal Zinssatz geteilt durch 100. Das Kapital selbst kommt nicht dazu, wenn nach den Zinsen gefragt ist.";
      return task(
        `Wie viele Euro Zinsen bringt ein Kapital von ${fmt(capital, 0)} € in einem Jahr bei ${fmt(p, 0)} %?`,
        [
          num("Zinsen", answer, "€", 0, {
            slips: [
              {
                value: capital + answer,
                hint: "Das wäre das Kapital samt Zinsen. Gefragt sind nur die Zinsen.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(capital, 0)} · ${fmt(p, 0)} : 100 = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} €.`,
        { capital, p },
      );
    },
  };
}

export function percentPoints(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const from = rng.pick([12, 20, 25, 40, 50]);
      const delta = rng.pick([5, 10, 15]);
      const to = from + delta;
      const hint =
        "Prozentpunkte sind die Differenz der beiden Prozentsätze. Der relative Zuwachs wäre diese Differenz geteilt durch den alten Satz.";
      return task(
        `Ein Anteil steigt von ${fmt(from, 0)} % auf ${fmt(to, 0)} %. Um wie viele Prozentpunkte steigt er?`,
        [
          num("Prozentpunkte", delta, "", 0, {
            slips: [
              {
                value: (delta / from) * 100,
                hint: "Das wäre die relative Änderung in Prozent, nicht die Differenz in Prozentpunkten.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(to, 0)} − ${fmt(from, 0)} = ${fmt(delta, 0)}.`,
        `${fmt(delta, 0)} Prozentpunkte.`,
        { from, to },
      );
    },
  };
}

export function everyKth(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const k = rng.int(3, 8);
      const groups = rng.int(3, 9);
      const total = k * groups;
      const hint = "„Jeder k-te“ bedeutet den Anteil 1/k. Teile die Anzahl durch k.";
      return task(
        `Von ${fmt(total, 0)} Personen wird jede ${fmt(k, 0)}. ausgelost. Wie viele Personen sind das?`,
        [
          num("Anzahl", groups, "", 0, {
            slips: [
              {
                value: total - groups,
                hint: "Gefragt ist der Anteil 1/k, nicht der Rest.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(total, 0)} : ${fmt(k, 0)} = ${fmt(groups, 0)}.`,
        fmt(groups, 0),
        { k, total },
      );
    },
  };
}

export function frequency(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const total = rng.pick([10, 20, 25, 50]);
      const countAbs = rng.int(1, total - 1);
      const answer = (countAbs / total) * 100;
      const hint =
        "Relative Häufigkeit = absolute Häufigkeit geteilt durch die Anzahl aller Daten. Als Prozentsatz mal 100.";
      return task(
        `Von ${fmt(total, 0)} Beobachtungen entfallen ${fmt(countAbs, 0)} auf eine Sorte. Wie viel Prozent sind das?`,
        [
          num("Prozent", answer, "%", 0, {
            slips: [
              {
                value: countAbs,
                hint: "Das ist die absolute Häufigkeit, nicht der Anteil in Prozent.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(countAbs, 0)} : ${fmt(total, 0)} · 100 = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} %.`,
        { total, countAbs },
      );
    },
  };
}

export function pieAngle(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const total = rng.pick([12, 18, 36]);
      const votes = rng.int(1, total - 1);
      const answer = (votes / total) * 360;
      const hint =
        "Der volle Kreis hat 360 Grad und steht für 100 %. Mittelpunktswinkel = Anteil mal 360 Grad.";
      return task(
        `${fmt(votes, 0)} von ${fmt(total, 0)} Stimmen gehören zu einer Farbe. Wie groß ist der Mittelpunktswinkel im Kreisdiagramm?`,
        [
          num("Winkel", answer, "°", 0, {
            slips: [
              {
                value: (votes / total) * 100,
                hint: "Das ist der Prozentsatz. Der Winkel entsteht aus dem Anteil mal 360 Grad.",
              },
            ],
          }),
        ],
        hint,
        `${fmt(votes, 0)} : ${fmt(total, 0)} · 360 = ${fmt(answer, 0)}.`,
        `${fmt(answer, 0)} °.`,
        { votes, total },
      );
    },
  };
}

export function meanTask(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const m = rng.int(6, 12);
      const a = m + rng.int(-2, 2);
      const b = m + rng.int(-2, 2);
      const c = m + rng.int(-2, 2);
      const d = 4 * m - a - b - c;
      const hint =
        "Arithmetisches Mittel: alle Werte addieren und durch die Anzahl teilen.";
      return task(
        `Bilde das arithmetische Mittel von ${fmt(a, 0)}, ${fmt(b, 0)}, ${fmt(c, 0)} und ${fmt(d, 0)}.`,
        [
          num("Mittel", m, "m", 0, {
            slips: [
              { value: a + b + c + d, hint: "Das ist die Summe. Teile noch durch 4." },
            ],
          }),
        ],
        hint,
        `Summe ${fmt(4 * m, 0)}. Geteilt durch 4: ${fmt(m, 0)}.`,
        `${fmt(m, 0)} m.`,
        { a, b, c, d },
      );
    },
  };
}

export function whichPlace(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const ones = rng.int(1, 9);
      let tenths = rng.int(0, 9);
      if (tenths === ones) tenths = (tenths + 1) % 10;
      let hundredths = rng.int(0, 9);
      if (hundredths === ones || hundredths === tenths) {
        hundredths =
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].find(
            (digit) => digit !== ones && digit !== tenths,
          ) ?? 0;
      }
      const digits = [ones, tenths, hundredths];
      const value = ones + tenths / 10 + hundredths / 100;
      const place = rng.int(0, 2);
      const options = ["Einer", "Zehntel", "Hundertstel"];
      const hint =
        "Die erste Stelle nach dem Komma sind die Zehntel, die zweite die Hundertstel.";
      return task(
        `An welcher Stelle steht die Ziffer ${fmt(digits[place], 0)} in der Zahl ${value.toFixed(2).replace(".", ",")}?`,
        [pick("Die Stelle ist …", options, place)],
        hint,
        `Die Ziffer ${fmt(digits[place], 0)} steht an der Stelle ${options[place]}.`,
        options[place],
        { ones, tenths, hundredths, place },
      );
    },
  };
}

export function barRead(id: string): Guided {
  return {
    id,
    make: (rng) => {
      const a = rng.int(2, 12);
      const b = rng.int(0, 12);
      const c = rng.int(0, 12);
      const hint =
        "Lies die Höhen an der Skala ab und addiere sie. Eine abgeschnittene Achse ändert die gezeichnete Höhe, nicht die Zahl.";
      return task(
        `Ein Säulendiagramm zeigt die Werte ${fmt(a, 0)}, ${fmt(b, 0)} und ${fmt(c, 0)}. Wie groß ist die Summe?`,
        [num("Summe", a + b + c, "", 0)],
        hint,
        `${fmt(a, 0)} + ${fmt(b, 0)} + ${fmt(c, 0)} = ${fmt(a + b + c, 0)}.`,
        fmt(a + b + c, 0),
        { a, b, c },
      );
    },
  };
}

/** A and B have one and two to four visible intervals above the cut. */
export function croppedBars(id: "achse-summe" | "anteil-trotz-bild"): Guided {
  return {
    id,
    make: (rng) => {
      const percent = id === "anteil-trotz-bild";
      const step = rng.int(2, 8);
      const cut = (percent ? 9 : rng.int(4, 8)) * step;
      const factor = rng.int(2, 4);
      const a = cut + step;
      const b = cut + factor * step;
      const ticks = Array.from({ length: 5 }, (_, i) => {
        const y = 138 - 30 * i;
        return `<path d="M47 ${y}H260" stroke="#607687"/><text x="38" y="${y + 6}" text-anchor="end">${cut + i * step}</text> `;
      }).join("");
      const chart = `<svg class="vote-chart" viewBox="0 0 270 172" role="img" aria-label="Stimmen für A und B. Die Achse beginnt bei ${cut}, der Abstand zwischen zwei Strichen entspricht ${step} Stimmen. A hat ${a} Stimmen, B hat ${b} Stimmen." fill="#153949">
        ${ticks}<path d="M48 18V138H260" fill="none" stroke="#153949" stroke-width="2"/>
        <rect x="76" y="108" width="56" height="30" fill="#2563a8"/>
        <rect x="176" y="${138 - 30 * factor}" width="56" height="${30 * factor}" fill="#b64523"/>
        <text x="104" y="162" text-anchor="middle">A</text>
        <text x="204" y="162" text-anchor="middle">B</text>
      </svg>`;
      const meta = { cut, a, b };
      if (percent) {
        const increase = ((b - a) * 100) / a;
        return task(
          `B wirkt viel beliebter. Wie viel Prozent mehr Stimmen hat B tatsächlich als A?${chart}`,
          [num("Zuwachs gegenüber A", increase, "%", 0)],
          "Lies die Stimmenzahlen an der Achse ab. Der Grundwert ist die gesamte Stimmenzahl von A.",
          `Die Achse beginnt bei ${cut}. B hat ${b} − ${a} = ${b - a} Stimmen mehr. Bezogen auf A ergibt das ${b - a} : ${a} · 100 = ${increase} %.`,
          `B hat ${increase} % mehr Stimmen.`,
          meta,
        );
      }
      return task(
        `Wie oft passt die sichtbare Höhe von A in die Höhe von B? Wie viele Stimmen hat B mehr als A?${chart}`,
        [num("So oft", factor, "", 0), num("Vorsprung", b - a, "Stimmen", 0)],
        "Für die sichtbaren Höhen ziehst du den Achsenanfang ab. Vergleiche dann die Stimmenzahlen.",
        `Ab ${cut} siehst du bei A nur ${a} − ${cut} = ${step} und bei B nur ${b} − ${cut} = ${b - cut}. Die Säule B ist ${factor}-mal so hoch.`,
        `B hat ${b} − ${a} = ${b - a} Stimmen mehr.`,
        meta,
      );
    },
  };
}
