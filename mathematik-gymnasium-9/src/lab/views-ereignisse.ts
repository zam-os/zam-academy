import { fmt } from "../exercises/format";
import { addValid, VENN_TERMS, vennSet } from "../curriculum/stage-3-ereignisse";
import { fourFieldTotals, unionProb } from "../curriculum/math";
import { circle, handle, infoBox, open, rect, text, type LabView } from "./svg";
import { rail, railHandle, title } from "./view-helpers";

/** Lab views for Stage 3: Wahrscheinlichkeit verknüpfter Ereignisse. */

const venn: LabView = {
  render(v) {
    const marked = vennSet(v.term, v.k);
    const inA = (n: number) => n % 2 === 0;
    const inB = (n: number) => n > v.k;
    let out = open("Mengendiagramm mit den Ereignissen A und B");
    out += title(`Ω = {1; …; 6}, A: gerade, B: größer als ${fmt(v.k, 0)}`);
    out += rect(24, 44, 330, 210, "lab-cell", 'rx="12"');
    out += text(36, 66, "Ω", "lab-text-big");
    out += circle(150, 150, 80, "lab-fill-a lab-side-a");
    out += circle(230, 150, 80, "lab-fill-b lab-side-b");
    out += text(110, 82, "A", "lab-text-a", "middle");
    out += text(270, 82, "B", "lab-text-b", "middle");
    const spots: Record<string, Array<[number, number]>> = {
      a: [[112, 130], [112, 170], [92, 150]],
      ab: [[190, 128], [190, 172], [190, 150]],
      b: [[268, 130], [268, 170], [288, 150]],
      none: [[52, 230], [330, 230], [52, 96]],
    };
    const used: Record<string, number> = { a: 0, ab: 0, b: 0, none: 0 };
    for (let n = 1; n <= 6; n++) {
      const zone = inA(n) && inB(n) ? "ab" : inA(n) ? "a" : inB(n) ? "b" : "none";
      const [x, y] = spots[zone][used[zone]++];
      const on = marked.includes(n);
      out += circle(x, y - 5, 13, on ? "lab-point-ok" : "lab-open");
      out += text(x, y, String(n), on ? "lab-text-big" : "lab-text", "middle");
    }
    out += infoBox(505, 80, [
      [VENN_TERMS[v.term], "lab-text-big"],
      [`= {${marked.join("; ")}}`, "lab-text-ok"],
      [`${marked.length} von 6 Ergebnissen`, "lab-text-small"],
    ], "end");
    out += rail("k", "Grenze k", v.k, 1, 5, 300);
    return out + "</svg>";
  },
  handles: { k: railHandle("k", 1, 5) },
};

const BAR = { x0: 300, y0: 290, s: 10, w: 40, gap: 52 };
const BAR_KEYS = ["ab", "anb", "nab", "nanb"] as const;

const fourField: LabView = {
  render(v) {
    const t = { ab: v.ab, aNotB: v.anb, notAB: v.nab, notANotB: v.nanb };
    const s = fourFieldTotals(t);
    let out = open("Vierfeldertafel mit verschiebbaren Balken");
    out += title(`Vierfeldertafel mit n = ${fmt(s.n, 0)}`);
    const cells = [
      ["", "B", "B̄", "Σ"],
      ["A", fmt(t.ab, 0), fmt(t.aNotB, 0), fmt(s.a, 0)],
      ["Ā", fmt(t.notAB, 0), fmt(t.notANotB, 0), fmt(s.notA, 0)],
      ["Σ", fmt(s.b, 0), fmt(s.notB, 0), fmt(s.n, 0)],
    ];
    cells.forEach((row, i) =>
      row.forEach((c, j) => {
        out += rect(20 + j * 62, 46 + i * 36, 62, 36, i === 0 || j === 0 ? "lab-cell-sum" : i === 3 || j === 3 ? "lab-cell" : "lab-fill-a lab-cell");
        out += text(51 + j * 62, 70 + i * 36, c, i === 0 || j === 0 ? "lab-text-a" : "lab-text", "middle");
      }),
    );
    out += text(20, 214, `P(A) = ${fmt(s.a / s.n, 3)}   P(A ∩ B) = ${fmt(t.ab / s.n, 3)}`, "lab-text-small");
    out += text(20, 238, `P(A ∪ B) = ${fmt(s.union / s.n, 3)}   P(Ā ∩ B̄) = ${fmt(t.notANotB / s.n, 3)}`, "lab-text-small");
    const labels = ["A∩B", "A∩B̄", "Ā∩B", "Ā∩B̄"];
    BAR_KEYS.forEach((key, i) => {
      const x = BAR.x0 + i * BAR.gap;
      const h = v[key] * BAR.s;
      out += rect(x, BAR.y0 - h, BAR.w, h, i === 0 ? "lab-bar-ok" : "lab-bar-a");
      out += text(x + BAR.w / 2, BAR.y0 + 20, labels[i], "lab-text-small", "middle");
      out += handle(key, x + BAR.w / 2, BAR.y0 - h, `Feld ${labels[i]}`);
    });
    return out + "</svg>";
  },
  handles: Object.fromEntries(
    BAR_KEYS.map((key) => [key, { y: key, drag: (p: { x: number; y: number }) => ({ [key]: (BAR.y0 - p.y) / BAR.s }) }]),
  ),
};

const additionRule: LabView = {
  render(v) {
    const ok = addValid(v);
    const pu = unionProb(v.pa, v.pb, v.pab);
    let out = open("Additionssatz am Mengendiagramm");
    out += title(ok ? `P(A ∪ B) = ${fmt(v.pa, 2)} + ${fmt(v.pb, 2)} − ${fmt(v.pab, 2)} = ${fmt(pu, 2)}` : "Diese Kombination ist nicht möglich");
    const w = 300;
    const x0 = 40;
    out += rect(x0, 50, w, 40, "lab-cell");
    out += rect(x0, 50, v.pa * w, 40, "lab-fill-a lab-side-a");
    const bStart = x0 + (v.pa - v.pab) * w;
    out += rect(bStart, 104, v.pb * w, 40, "lab-fill-b lab-side-b");
    out += rect(x0, 104, w, 40, "lab-ghost");
    out += text(x0 - 6, 76, "A", "lab-text-a", "end");
    out += text(x0 - 6, 130, "B", "lab-text-b", "end");
    if (v.pab > 0) out += rect(bStart, 50, v.pab * w, 94, "lab-fill-ok lab-side-ok");
    out += text(x0, 162, "Ω = 1", "lab-text-small");
    out += infoBox(505, 80, [
      [ok ? `P(A ∪ B) = ${fmt(pu, 2)}` : "P(A ∩ B) zu groß", ok ? "lab-text-big" : "lab-text-bad"],
      [ok ? `P(keines) = ${fmt(1 - pu, 2)}` : "oder P(A) + P(B) − P(A ∩ B) > 1", "lab-text"],
      [v.pab === 0 ? "unvereinbar" : "Schnitt doppelt gezählt", "lab-text-small"],
    ], "end");
    out += rail("pa", "P(A)", v.pa, 0, 1, 200, 2);
    out += rail("pb", "P(B)", v.pb, 0, 1, 254, 2);
    out += rail("pab", "P(A ∩ B)", v.pab, 0, 1, 308, 2);
    return out + "</svg>";
  },
  handles: { pa: railHandle("pa", 0, 1), pb: railHandle("pb", 0, 1), pab: railHandle("pab", 0, 1) },
};

export const VIEWS_EREIGNISSE: Record<string, LabView> = {
  "venn-regions": venn,
  "four-field": fourField,
  "addition-rule": additionRule,
};
