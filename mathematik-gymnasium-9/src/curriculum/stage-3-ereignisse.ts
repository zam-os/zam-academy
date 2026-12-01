import { fmt, frac } from "../exercises/format";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, intField, numberField } from "./helpers";
import { choice, range } from "./lab-params";
import type { LessonDraft } from "./make";
import { fourFieldTotals, unionProb } from "./math";

const EPS = 1e-9;
const NB = "B̄";

/** The events of the Venn lab: A „gerade Augenzahl“, B „Augenzahl größer als k“. */
export const VENN_TERMS = ["A ∩ B", "A ∪ B", "Ā", `A ∩ ${NB}`, `Ā ∩ ${NB}`, "genau eines"];

export function vennSet(term: number, k: number): number[] {
  const omega = [1, 2, 3, 4, 5, 6];
  const A = (n: number) => n % 2 === 0;
  const B = (n: number) => n > k;
  const tests = [
    (n: number) => A(n) && B(n),
    (n: number) => A(n) || B(n),
    (n: number) => !A(n),
    (n: number) => A(n) && !B(n),
    (n: number) => !A(n) && !B(n),
    (n: number) => A(n) !== B(n),
  ];
  return omega.filter(tests[term]);
}

// ─── Labore LB 3 ────────────────────────────────────────────────────────────

export const labVenn: LabDefinition = {
  kind: "venn-regions",
  title: "Labor: Ereignisse im Mengendiagramm",
  intro:
    "Ein Würfel wird einmal geworfen. A: „gerade Augenzahl“, B: „Augenzahl größer als k“. Wähle eine Verknüpfung und ziehe k: Das Mengendiagramm färbt das Ereignis ein und zeigt seine Ergebnisse.",
  params: [
    choice("term", "Ereignis", 0, VENN_TERMS.map((label, value) => ({ value, label }))),
    range("k", "Grenze k", 1, 5, 3, 1),
  ],
  readouts: [
    { key: "set", label: "Ergebnisse", emphasis: true, compute: (v) => `{${vennSet(v.term, v.k).join("; ")}}` },
    { key: "count", label: "Anzahl", digits: 0, compute: (v) => vennSet(v.term, v.k).length },
  ],
  goals: [
    { id: "weder", text: "Markiere bei k = 3 das Ereignis „weder gerade noch größer als 3“.", check: (v) => v.term === 4 && v.k === 3 },
    { id: "eins", text: "Wähle A ∩ B und stelle k so ein, dass das Ereignis genau ein Ergebnis enthält.", check: (v) => v.term === 0 && vennSet(0, v.k).length === 1 },
    { id: "genaueines", text: "Markiere „genau eines von beiden“ und erreiche damit drei Ergebnisse.", check: (v) => v.term === 5 && vennSet(5, v.k).length === 3 },
  ],
};

const tableOf = (v: Record<string, number>) => ({ ab: v.ab, aNotB: v.anb, notAB: v.nab, notANotB: v.nanb });

export const labFourField: LabDefinition = {
  kind: "four-field",
  title: "Labor: Vierfeldertafel",
  intro:
    "Ziehe die vier Balken: Jeder steht für ein inneres Feld der Vierfeldertafel. Die Randsummen und die relativen Häufigkeiten passen sich an. Wählt man zufällig eine Person aus, sind die relativen Häufigkeiten die Wahrscheinlichkeiten.",
  params: [
    range("ab", "A ∩ B", 1, 20, 3, 1),
    range("anb", `A ∩ ${NB}`, 1, 20, 6, 1),
    range("nab", "Ā ∩ B", 1, 20, 5, 1),
    range("nanb", `Ā ∩ ${NB}`, 1, 20, 6, 1),
  ],
  readouts: [
    { key: "pa", label: "P(A)", digits: 3, emphasis: true, compute: (v) => fourFieldTotals(tableOf(v)).a / fourFieldTotals(tableOf(v)).n },
    { key: "pab", label: "P(A ∩ B)", digits: 3, compute: (v) => v.ab / fourFieldTotals(tableOf(v)).n },
    { key: "pu", label: "P(A ∪ B)", digits: 3, compute: (v) => fourFieldTotals(tableOf(v)).union / fourFieldTotals(tableOf(v)).n },
  ],
  goals: [
    { id: "beispiel", text: "Stelle die Tabelle aus dem Beispiel ein: 12, 18, 8 und 12.", check: (v) => v.ab === 12 && v.anb === 18 && v.nab === 8 && v.nanb === 12 },
    { id: "halb", text: "Erreiche P(A) = 0,5.", check: (v) => Math.abs((v.ab + v.anb) / fourFieldTotals(tableOf(v)).n - 0.5) < EPS },
    { id: "union", text: "Erreiche bei insgesamt 50 Personen P(A ∪ B) = 0,8.", check: (v) => fourFieldTotals(tableOf(v)).n === 50 && fourFieldTotals(tableOf(v)).union === 40 },
  ],
};

export const labAddition: LabDefinition = {
  kind: "addition-rule",
  title: "Labor: Der Additionssatz",
  intro:
    "Verändere P(A), P(B) und P(A ∩ B). Die Schnittfläche wird in P(A) + P(B) doppelt gezählt; der Additionssatz zieht sie einmal ab. Nicht jede Kombination ist möglich.",
  params: [
    range("pa", "P(A)", 0, 1, 0.5, 0.05),
    range("pb", "P(B)", 0, 1, 0.3, 0.05),
    range("pab", "P(A ∩ B)", 0, 1, 0.1, 0.05),
  ],
  readouts: [
    { key: "pu", label: "P(A ∪ B)", emphasis: true, compute: (v) => (addValid(v) ? fmt(unionProb(v.pa, v.pb, v.pab), 2) : "nicht möglich") },
    { key: "none", label: "P(Ā ∩ B̄)", compute: (v) => (addValid(v) ? fmt(1 - unionProb(v.pa, v.pb, v.pab), 2) : "nicht möglich") },
  ],
  goals: [
    { id: "unvereinbar", text: "Stelle unvereinbare Ereignisse ein, für die P(A ∪ B) = 0,9 gilt.", check: (v) => v.pab === 0 && Math.abs(v.pa + v.pb - 0.9) < EPS },
    { id: "sicher", text: "Erreiche P(A ∪ B) = 1 mit P(A ∩ B) = 0,2.", check: (v) => addValid(v) && Math.abs(v.pab - 0.2) < EPS && Math.abs(unionProb(v.pa, v.pb, v.pab) - 1) < EPS },
    { id: "keines", text: "Bei P(A) = 0,6 und P(B) = 0,4: Wähle P(A ∩ B) so, dass keines der Ereignisse mit Wahrscheinlichkeit 0,2 eintritt.", check: (v) => Math.abs(v.pa - 0.6) < EPS && Math.abs(v.pb - 0.4) < EPS && Math.abs(v.pab - 0.2) < EPS },
  ],
};

export function addValid(v: Record<string, number>): boolean {
  return v.pab <= Math.min(v.pa, v.pb) + EPS && v.pa + v.pb - v.pab <= 1 + EPS;
}

// ─── Aufgaben LB 3 ──────────────────────────────────────────────────────────

const setText = (xs: number[]) => `{${xs.join("; ")}}`;

const exSets: ExerciseGenerator = {
  id: "wv-mengen",
  make(rng, level) {
    if (level === 1) {
      const k = rng.int(1, 4);
      const A = [2, 4, 6];
      const B = [1, 2, 3, 4, 5, 6].filter((n) => n > k);
      const inter = A.filter((n) => B.includes(n));
      const union = [...new Set([...A, ...B])];
      return task(
        1,
        `Ein Würfel wird geworfen. A = ${setText(A)} („gerade“), B = ${setText(B)} („größer als ${k}“). Bestimme |A ∩ B| und |A ∪ B|.`,
        "",
        [intField("|A ∩ B| =", inter.length), intField("|A ∪ B| =", union.length, [{ value: A.length + B.length, hint: "Die Ergebnisse in A ∩ B dürfen nur einmal gezählt werden." }])],
        "A ∩ B: in A und in B; A ∪ B: in A oder in B (oder in beiden).",
        `A ∩ B = ${setText(inter)}, A ∪ B = ${setText(union.sort((p, q) => p - q))}.`,
        `<strong>|A ∩ B| = ${inter.length}</strong>, <strong>|A ∪ B| = ${union.length}</strong>.`,
        { k },
      );
    }
    const cases: Array<[string, string, string, string]> = [
      ["höchstens eines der beiden Ereignisse tritt ein", `Ā ∪ ${NB}`, `Ā ∩ ${NB}`, "A ∪ B"],
      ["keines der beiden Ereignisse tritt ein", `Ā ∩ ${NB}`, `Ā ∪ ${NB}`, "A ∩ B"],
      ["mindestens eines der beiden Ereignisse tritt ein", "A ∪ B", "A ∩ B", `Ā ∪ ${NB}`],
      ["nur A tritt ein, B aber nicht", `A ∩ ${NB}`, `A ∪ ${NB}`, `Ā ∩ B`],
    ];
    const [words, ok, w1, w2] = rng.pick(cases);
    return task(
      2,
      "",
      `Übersetze in die Mengenschreibweise: „${words}“.`,
      [choiceField("Ereignis", [ok, w1, w2], 0)],
      "",
      "„und“ entspricht dem Schnitt ∩, „oder“ der Vereinigung ∪, „nicht“ dem Gegenereignis; „höchstens eines“ heißt „nicht beide“.",
      `„${words}“ ist <strong>${ok}</strong>.`,
      {},
    );
  },
};

const CONTEXTS = [
  ["spielt Fußball", "spielt Tennis", "spielt Fußball, aber nicht Tennis", "spielt weder Fußball noch Tennis"],
  ["hat ein Haustier", "hat Geschwister", "hat ein Haustier, aber keine Geschwister", "hat weder ein Haustier noch Geschwister"],
  ["kommt mit dem Rad", "isst in der Mensa", "kommt mit dem Rad, isst aber nicht in der Mensa", "kommt nicht mit dem Rad und isst nicht in der Mensa"],
];

const exTranslate: ExerciseGenerator = {
  id: "wv-uebersetzen",
  make(rng, level) {
    const [a, b, onlyA, neither] = rng.pick(CONTEXTS);
    if (level === 1) {
      const cases: Array<[string, string, string, string]> = [
        [`A ∩ ${NB}`, onlyA, `${a} und ${b}`, neither],
        ["A ∪ B", `${a} oder ${b} (oder beides)`, `${a} und ${b}`, neither],
        ["A ∩ B", `${a} und ${b}`, `${a} oder ${b}`, onlyA],
      ];
      const [formal, ok, w1, w2] = rng.pick(cases);
      return task(
        1,
        `A: „Die Person ${a}“, B: „Die Person ${b}“. Was bedeutet das Ereignis ${formal} in Worten?`,
        "",
        [choiceField("Bedeutung", [`Die Person ${ok}.`, `Die Person ${w1}.`, `Die Person ${w2}.`], 0)],
        "∩: und; ∪: oder; der Strich bedeutet „nicht“.",
        `${formal} wird von links nach rechts gelesen.`,
        `<strong>Die Person ${ok}.</strong>`,
        {},
      );
    }
    const cases: Array<[string, string, string, string]> = [
      [`Eine Kundin kauft Brot (A), aber keine Milch (B).`, `A ∩ ${NB}`, "A ∩ B", `Ā ∩ B`],
      ["Ein Gast bestellt weder Vorspeise (A) noch Nachtisch (B).", `Ā ∩ ${NB}`, `Ā ∪ ${NB}`, "A ∩ B"],
      ["Ein Los gewinnt im ersten (A) oder im zweiten Spiel (B).", "A ∪ B", "A ∩ B", `A ∩ ${NB}`],
    ];
    const [sentence, ok, w1, w2] = rng.pick(cases);
    return task(
      2,
      "",
      `Gib das beschriebene Ereignis formal an: ${sentence}`,
      [choiceField("Ereignis", [ok, w1, w2], 0)],
      "",
      "Jedes „aber nicht“ und „weder … noch“ verlangt ein Gegenereignis.",
      `Formal: <strong>${ok}</strong>.`,
      {},
    );
  },
};

const exTableFill: ExerciseGenerator = {
  id: "wv-tafel-ergaenzen",
  make(rng, level) {
    const n = level === 1 ? rng.pick([40, 50, 60, 80, 100]) : rng.pick([200, 250, 400, 500]);
    const ab = Math.round(n * rng.pick([0.1, 0.15, 0.2, 0.25]));
    const a = ab + Math.round(n * rng.pick([0.1, 0.15, 0.2, 0.3]));
    const b = ab + Math.round(n * rng.pick([0.1, 0.2, 0.25]));
    const notANotB = n - a - b + ab;
    if (level === 1) {
      return task(
        1,
        `Von ${n} Schülerinnen und Schülern spielen ${a} ein Instrument (A) und ${b} sind im Sportverein (B); ${ab} tun beides. Ergänze die Vierfeldertafel: Wie viele sind nur im Sportverein, und wie viele tun keines von beidem?`,
        "",
        [intField("|Ā ∩ B| =", b - ab), intField(`|Ā ∩ ${NB}| =`, notANotB, [{ value: n - a - b, hint: "Wer beides tut, ist in a und in b gezählt: Addiere |A ∩ B| wieder." }])],
        "Zeilen- und Spaltensummen: Die inneren Felder ergeben zusammen die Randwerte.",
        `|Ā ∩ B| = ${b} − ${ab} = ${b - ab}; |Ā| = ${n} − ${a} = ${n - a}.`,
        `|Ā ∩ ${NB}| = ${n - a} − ${b - ab} = <strong>${notANotB}</strong>, nur Sportverein: <strong>${b - ab}</strong>.`,
        { n, a, b, ab },
      );
    }
    return task(
      2,
      "",
      `Bei einer Umfrage unter ${n} Personen nutzen ${a} ein Fahrrad (A), ${b} ein E-Scooter-Abo (B), ${ab} beides. Bestimme die Anzahl der Personen, die genau eines davon nutzen, und die relative Häufigkeit derer, die keines nutzen.`,
      [intField("genau eines", a + b - 2 * ab, [{ value: a + b - ab, hint: "Das ist „mindestens eines“. Wer beides nutzt, zählt nicht mit." }]), numberField("relative Häufigkeit keines =", notANotB / n, "", 3)],
      "",
      `Nur A: ${a} − ${ab} = ${a - ab}; nur B: ${b} − ${ab} = ${b - ab}; keines: ${n} − ${a} − ${b - ab} = ${notANotB}.`,
      `Genau eines: <strong>${a + b - 2 * ab}</strong>; keines: ${notANotB}/${n} = <strong>${fmt(notANotB / n, 3)}</strong>.`,
      { n, a, b, ab },
    );
  },
};

const exTableProb: ExerciseGenerator = {
  id: "wv-tafel-wahrscheinlichkeit",
  make(rng, level) {
    const t = { ab: rng.int(4, 20), aNotB: rng.int(4, 20), notAB: rng.int(4, 20), notANotB: rng.int(4, 20) };
    const s = fourFieldTotals(t);
    const table = `<table class="mini-table"><tr><th></th><th>B</th><th>${NB}</th><th>Summe</th></tr><tr><th>A</th><td>${t.ab}</td><td>${t.aNotB}</td><td>${s.a}</td></tr><tr><th>Ā</th><td>${t.notAB}</td><td>${t.notANotB}</td><td>${s.notA}</td></tr><tr><th>Summe</th><td>${s.b}</td><td>${s.notB}</td><td>${s.n}</td></tr></table>`;
    if (level === 1) {
      return task(
        1,
        `Aus der Gruppe der Vierfeldertafel wird zufällig eine Person ausgewählt. Bestimme P(A ∩ ${NB}) und P(B).`,
        "",
        [numberField(`P(A ∩ ${NB}) =`, t.aNotB / s.n, "", 3), numberField("P(B) =", s.b / s.n, "", 3, { slips: [{ value: t.ab / s.n, hint: "P(B) ist die Spaltensumme von B, nicht nur das Feld A ∩ B." }] })],
        "Wahrscheinlichkeit = Feld bzw. Randsumme geteilt durch die Gesamtzahl.",
        `P(A ∩ ${NB}) = ${frac(t.aNotB, s.n)}, P(B) = ${frac(s.b, s.n)}.`,
        `<strong>P(A ∩ ${NB}) ≈ ${fmt(t.aNotB / s.n, 3)}</strong>, <strong>P(B) ≈ ${fmt(s.b / s.n, 3)}</strong>.`,
        { ...t },
        { given: [table] },
      );
    }
    return task(
      2,
      "",
      `Die Vierfeldertafel zeigt eine Befragung. Mit welcher Wahrscheinlichkeit trifft bei einer zufällig ausgewählten Person genau eines der Merkmale A und B zu?`,
      [numberField("P(genau eines) =", (t.aNotB + t.notAB) / s.n, "", 3, { slips: [{ value: s.union / s.n, hint: "Das ist P(A ∪ B); bei „genau eines“ fehlt das Feld A ∩ B." }] })],
      "",
      `Genau eines: (A ∩ ${NB}) ∪ (Ā ∩ B), also ${t.aNotB} + ${t.notAB} = ${t.aNotB + t.notAB} Personen.`,
      `P = ${frac(t.aNotB + t.notAB, s.n)} ≈ <strong>${fmt((t.aNotB + t.notAB) / s.n, 3)}</strong>.`,
      { ...t },
      { given: [table] },
    );
  },
};

const step05 = (rng: { int: (a: number, b: number) => number }, lo: number, hi: number) => rng.int(lo, hi) / 20;

const exAddition: ExerciseGenerator = {
  id: "wv-additionssatz",
  make(rng, level) {
    const pa = step05(rng, 6, 14);
    const pb = step05(rng, 4, 10);
    const kLo = Math.max(1, Math.ceil(20 * Math.max(0, pa + pb - 1) - 1e-9));
    const kHi = Math.round(20 * Math.min(pa, pb)) - 1;
    const pi = rng.int(kLo, Math.max(kLo, kHi)) / 20;
    const pu = unionProb(pa, pb, pi);
    if (level === 1) {
      return task(
        1,
        `Es gilt P(A) = ${fmt(pa, 2)}, P(B) = ${fmt(pb, 2)} und P(A ∩ B) = ${fmt(pi, 2)}. Berechne P(A ∪ B).`,
        "",
        [numberField("P(A ∪ B) =", pu, "", 2, { slips: [{ value: pa + pb, hint: "P(A ∩ B) ist in P(A) und in P(B) enthalten und muss einmal abgezogen werden." }] })],
        "Additionssatz: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
        `P(A ∪ B) = ${fmt(pa, 2)} + ${fmt(pb, 2)} − ${fmt(pi, 2)}.`,
        `P(A ∪ B) = <strong>${fmt(pu, 2)}</strong>.`,
        { pa, pb, pi },
      );
    }
    return task(
      2,
      "",
      `${fmt(pa * 100, 0)} % der Gäste eines Cafés bestellen Kuchen (A), ${fmt(pb * 100, 0)} % Kaffee (B) und ${fmt(pu * 100, 0)} % mindestens eines davon. Mit welcher Wahrscheinlichkeit bestellt ein zufällig ausgewählter Gast beides?`,
      [numberField("P(A ∩ B) =", pi, "", 2, { slips: [{ value: pa + pb + pu - 1, hint: "Stelle den Additionssatz nach P(A ∩ B) um." }] })],
      "",
      `P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${fmt(pa, 2)} + ${fmt(pb, 2)} − ${fmt(pu, 2)}.`,
      `P(A ∩ B) = <strong>${fmt(pi, 2)}</strong>.`,
      { pa, pb, pi },
    );
  },
};

const exApply: ExerciseGenerator = {
  id: "wv-anwenden",
  make(rng, level) {
    if (level === 1) {
      const disjoint = rng.int(0, 1) === 1;
      const a = rng.int(2, 3);
      const B = disjoint ? [5, 6].slice(0, rng.int(1, 2)) : [a, 6];
      const A = [1, 2, 3].slice(0, a);
      const inter = A.filter((n) => B.includes(n));
      const pu = (A.length + B.length - inter.length) / 6;
      return task(
        1,
        `Würfelwurf: A = ${setText(A)}, B = ${setText(B)}. Sind A und B unvereinbar? Berechne P(A ∪ B).`,
        "",
        [
          choiceField("A und B sind", disjoint ? ["unvereinbar (A ∩ B = { })", "nicht unvereinbar"] : ["nicht unvereinbar", "unvereinbar (A ∩ B = { })"], 0),
          numberField("P(A ∪ B) =", pu, "", 3, { slips: [{ value: (A.length + B.length) / 6, hint: "Gemeinsame Ergebnisse nur einmal zählen." }] }),
        ],
        "Unvereinbar heißt: A ∩ B ist leer. Dann gilt P(A ∪ B) = P(A) + P(B).",
        `A ∩ B = ${setText(inter)}; P(A ∪ B) = ${A.length}/6 + ${B.length}/6${inter.length === 0 ? "" : ` − ${inter.length}/6`}.`,
        `<strong>${disjoint ? "unvereinbar" : "nicht unvereinbar"}</strong>, P(A ∪ B) = <strong>${fmt(pu, 3)}</strong>.`,
        { disjoint: disjoint ? 1 : 0 },
      );
    }
    const n = rng.pick([120, 150, 200, 240]);
    const a = Math.round(n * rng.pick([0.4, 0.45, 0.5]));
    const b = Math.round(n * rng.pick([0.3, 0.35, 0.25]));
    const ab = Math.round(n * rng.pick([0.1, 0.15]));
    const pu = (a + b - ab) / n;
    return task(
      2,
      "",
      `In einer Klassenstufe mit ${n} Personen haben ${a} einen Schülerausweis für den Bus (A), ${b} ein Abo fürs Schwimmbad (B) und ${ab} beides. Mit welcher Wahrscheinlichkeit hat eine zufällig gewählte Person mindestens eines davon, mit welcher keines?`,
      [numberField("P(A ∪ B) =", pu, "", 3), numberField(`P(Ā ∩ ${NB}) =`, 1 - pu, "", 3, { slips: [{ value: 1 - (a + b) / n, hint: "Zuerst P(A ∪ B) mit dem Additionssatz, dann das Gegenereignis." }] })],
      "",
      `P(A ∪ B) = ${frac(a, n)} + ${frac(b, n)} − ${frac(ab, n)} = ${frac(a + b - ab, n)}.`,
      `P(A ∪ B) ≈ <strong>${fmt(pu, 3)}</strong>, keines: 1 − P(A ∪ B) ≈ <strong>${fmt(1 - pu, 3)}</strong>.`,
      { n, a, b, ab },
    );
  },
};

// ─── Lektionen LB 3 ─────────────────────────────────────────────────────────

export const STAGE_3_DRAFTS: LessonDraft[] = [
  {
    id: "wv-1-verknuepfen",
    section: "3",
    title: "Ereignisse verknüpfen",
    subtitle: "Schnitt, Vereinigung und Gegenereignis in Worten und Zeichen",
    whyItMatters: "„Mindestens eines“, „beide“ oder „keines“: Erst wenn du solche Beschreibungen genau übersetzt, kannst du richtig rechnen.",
    explanationHtml: `<p>Zwei Ereignisse A und B eines Zufallsexperiments lassen sich verknüpfen:</p>
<ul><li><strong>Schnitt</strong> A ∩ B: „A und B“ treten beide ein.</li><li><strong>Vereinigung</strong> A ∪ B: „A oder B“ tritt ein, auch beide zusammen.</li><li><strong>Gegenereignis</strong> Ā: „A tritt nicht ein“.</li></ul>
<p>Im <strong>Mengendiagramm</strong> sind A und B zwei sich überlappende Kreise in der Ergebnismenge Ω. Kombinationen beschreiben auch „nur A“ (A ∩ ${NB}), „keines“ (Ā ∩ ${NB}), „genau eines“ ((A ∩ ${NB}) ∪ (Ā ∩ B)) und „höchstens eines“ (Ā ∪ ${NB}): Höchstens eines heißt „nicht beide“, also das Gegenereignis von A ∩ B.</p>
<div class="example"><strong>Beispiel:</strong> Würfelwurf mit A: „gerade“ = {2; 4; 6} und B: „größer als 3“ = {4; 5; 6}.<br>A ∩ B = {4; 6}, A ∪ B = {2; 4; 5; 6}, Ā = {1; 3; 5}, Ā ∩ ${NB} = {1; 3} („weder gerade noch größer als 3“), Ā ∪ ${NB} = {1; 2; 3; 5} („höchstens eines“: alles außer A ∩ B = {4; 6}).</div>
<div class="merke"><strong>Merke:</strong> „und“ ↔ ∩, „oder“ ↔ ∪, „nicht“ ↔ Querstrich. „Mindestens eines“ ist A ∪ B, „keines“ ist Ā ∩ ${NB}.</div>`,
    formulas: [
      { name: "Schnitt", html: "A ∩ B: A und B", quantities: "beide treten ein" },
      { name: "Vereinigung", html: "A ∪ B: A oder B", quantities: "mindestens eines tritt ein" },
      { name: "Gegenereignis", html: "Ā: nicht A", quantities: "alle Ergebnisse von Ω außerhalb von A" },
    ],
    quiz: Q(
      "Was bedeutet das Ereignis A ∪ B?",
      "A oder B tritt ein, auch beide zusammen.",
      "A und B treten beide ein.",
      "Genau eines von beiden tritt ein.",
      "Die Vereinigung enthält alle Ergebnisse, die in A, in B oder in beiden liegen.",
    ),
    lab: labVenn,
    exercises: [exSets, exTranslate],
    celebrationMessage: "Du übersetzt verknüpfte Ereignisse zwischen Worten und Zeichen.",
  },
  {
    id: "wv-2-vierfeldertafel",
    section: "3",
    title: "Die Vierfeldertafel",
    subtitle: "Absolute und relative Häufigkeiten zweier Merkmale übersichtlich ordnen",
    whyItMatters: "Ob Umfragen, medizinische Tests oder Schulstatistik: Die Vierfeldertafel zeigt auf einen Blick, wie zwei Merkmale zusammen auftreten.",
    explanationHtml: `<p>Eine <strong>Vierfeldertafel</strong> ordnet eine Gruppe nach zwei Merkmalen A und B. Die vier inneren Felder enthalten die Anzahlen für A ∩ B, A ∩ ${NB}, Ā ∩ B und Ā ∩ ${NB}; am Rand stehen die Zeilen- und Spaltensummen, unten rechts die Gesamtzahl.</p>
<p>Teilt man jedes Feld durch die Gesamtzahl, erhält man die <strong>relativen Häufigkeiten</strong>. Wird aus der Gruppe zufällig eine Person ausgewählt, sind sie die <strong>Wahrscheinlichkeiten</strong> der zugehörigen Ereignisse.</p>
<div class="example"><strong>Beispiel:</strong> 50 Jugendliche; 30 spielen ein Instrument (A), 20 sind im Sportverein (B), 12 tun beides.<br><table class="mini-table"><tr><th></th><th>B</th><th>${NB}</th><th>Summe</th></tr><tr><th>A</th><td>12</td><td>18</td><td>30</td></tr><tr><th>Ā</th><td>8</td><td>12</td><td>20</td></tr><tr><th>Summe</th><td>20</td><td>30</td><td>50</td></tr></table>Zufällig ausgewählt: P(A ∩ B) = 12/50 = 0,24; P(Ā ∩ ${NB}) = 12/50 = 0,24; P(A) = 30/50 = 0,6.</div>
<div class="merke"><strong>Merke:</strong> Innere Felder ergeben zeilen- und spaltenweise die Randwerte. Wahrscheinlichkeit = Anzahl im Feld : Gesamtzahl.</div>`,
    formulas: [
      { name: "Randsumme", html: "|A| = |A ∩ B| + |A ∩ B̄|", quantities: "ebenso für Ā, B und B̄" },
      { name: "Relative Häufigkeit als Wahrscheinlichkeit", html: `P(A ∩ B) = ${frac("|A ∩ B|", "n")}`, quantities: "n Gesamtzahl, zufällige Auswahl" },
    ],
    quiz: Q(
      "In der Zeile A einer Vierfeldertafel stehen in den inneren Feldern 12 und 18. Was steht am Rand dieser Zeile?",
      "30, die Anzahl für A",
      "6, die Differenz",
      "216, das Produkt",
      "Die Randsumme einer Zeile ist die Summe ihrer inneren Felder: 12 + 18 = 30.",
    ),
    lab: labFourField,
    exercises: [exTableFill, exTableProb],
    celebrationMessage: "Du füllst Vierfeldertafeln und deutest ihre Einträge als Wahrscheinlichkeiten.",
  },
  {
    id: "wv-3-additionssatz",
    section: "3",
    title: "Der Additionssatz",
    subtitle: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) begründen und anwenden",
    whyItMatters: "Wer bei „mindestens eines“ einfach addiert, zählt die Fälle mit beiden Merkmalen doppelt und erhält zu große Wahrscheinlichkeiten.",
    explanationHtml: `<p>In der Vierfeldertafel gilt |A ∪ B| = |A| + |B| − |A ∩ B|, denn die Personen in A ∩ B sind sowohl in |A| als auch in |B| enthalten. Teilt man durch die Gesamtzahl, ergibt sich der <strong>Additionssatz</strong>:</p>
<p class="formula-line">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</p>
<p>Sind A und B <strong>unvereinbar</strong> (A ∩ B = { }), gilt einfach P(A ∪ B) = P(A) + P(B). Für „keines von beiden“ nutzt du das Gegenereignis: P(Ā ∩ ${NB}) = 1 − P(A ∪ B).</p>
<div class="example"><strong>Beispiel:</strong> P(A) = 0,6, P(B) = 0,4, P(A ∩ B) = 0,24.<br>P(A ∪ B) = 0,6 + 0,4 − 0,24 = 0,76.<br>P(keines) = 1 − 0,76 = 0,24.</div>
<div class="merke"><strong>Merke:</strong> Den Schnitt einmal abziehen. Nur bei unvereinbaren Ereignissen darf man die Wahrscheinlichkeiten einfach addieren.</div>`,
    formulas: [
      { name: "Additionssatz", html: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", quantities: "für beliebige Ereignisse A und B" },
      { name: "Keines von beiden", html: "P(Ā ∩ B̄) = 1 − P(A ∪ B)", quantities: "Gegenereignis von A ∪ B" },
    ],
    quiz: Q(
      "Es gilt P(A) = 0,5, P(B) = 0,4 und P(A ∩ B) = 0,1. Wie groß ist P(A ∪ B)?",
      "0,8",
      "0,9",
      "1",
      "0,5 + 0,4 − 0,1 = 0,8. Wer nur addiert, zählt den Schnitt doppelt und erhält 0,9.",
    ),
    lab: labAddition,
    exercises: [exAddition, exApply],
    celebrationMessage: "Du begründest und nutzt den Additionssatz.",
  },
];
