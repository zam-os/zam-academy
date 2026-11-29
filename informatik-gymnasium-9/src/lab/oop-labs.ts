import type { LabDefinition, LabValues } from "../model/types";
import { arrow, line, open, polygon, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 3: class and object cards, a class declared in
 * Java, value assignment as a change of state, method calls with passed and
 * returned values, a loop as a Struktogramm, a foreign algorithm to analyse
 * and modify, a generalisation hierarchy and overriding.
 */

/** A UML-style card: name, attributes, methods; each line may carry its own class. */
function card(
  x: number,
  y: number,
  w: number,
  title: string,
  attributes: Array<[string, string]>,
  methods: Array<[string, string]>,
  fill = "lab-fill-c",
): string {
  const lineHeight = 18;
  const h = 30 + Math.max(1, attributes.length) * lineHeight + 8 + Math.max(1, methods.length) * lineHeight + 8;
  let out = rect(x, y, w, h, fill, 'rx="6"');
  out += text(x + w / 2, y + 20, title, "lab-text lab-text-strong", "middle");
  out += line(x, y + 28, x + w, y + 28, "lab-axis");
  attributes.forEach(([content, cls], i) => {
    out += text(x + 8, y + 44 + i * lineHeight, content, cls);
  });
  const split = y + 30 + Math.max(1, attributes.length) * lineHeight + 4;
  out += line(x, split, x + w, split, "lab-axis");
  methods.forEach(([content, cls], i) => {
    out += text(x + 8, split + 16 + i * lineHeight, content, cls);
  });
  return out;
}

/** Hollow triangle arrow head of a generalisation, pointing at (x, y) from below. */
function inheritArrow(x1: number, y1: number, x2: number, y2: number): string {
  const head = 12;
  return (
    line(x1, y1, x2, y2 + head, "lab-axis") +
    polygon(
      [
        { x: x2, y: y2 },
        { x: x2 - 8, y: y2 + head },
        { x: x2 + 8, y: y2 + head },
      ],
      "lab-panel",
    )
  );
}

// ─── 9 · Objekte analysieren, Klassen bilden ──────────────────────────────

export const CARD_CATEGORIES = ["Klassenname", "Attribut", "Attributwert", "Methode"] as const;

export const CARD_ITEMS: Array<{ label: string; answer: number }> = [
  { label: "FAHRRAD", answer: 0 },
  { label: "farbe", answer: 1 },
  { label: "anzahlGaenge", answer: 1 },
  { label: "\"rot\"", answer: 2 },
  { label: "21", answer: 2 },
  { label: "bremsen()", answer: 3 },
  { label: "klingeln()", answer: 3 },
];

export function classCardLab(): LabDefinition {
  const key = (i: number) => `c${i}`;
  const right = (v: LabValues, i: number) => v[key(i)] === CARD_ITEMS[i].answer + 1;
  const allOf = (v: LabValues, category: number) =>
    CARD_ITEMS.every((item, i) => item.answer !== category || right(v, i));
  return {
    kind: "klassenkarte",
    title: "Vom Fahrrad zur Klasse",
    intro:
      "Mias Fahrrad ist rot, hat 21 Gänge, kann bremsen und klingeln. Ordne jeden Baustein zu: Die Klassenkarte und die Objektkarte füllen sich.",
    params: CARD_ITEMS.map((item, i) => ({
      key: key(i),
      type: "choice" as const,
      label: `Baustein ${item.label}`,
      options: [{ value: 0, label: "– zuordnen –" }, ...CARD_CATEGORIES.map((label, c) => ({ value: c + 1, label }))],
      value: 0,
    })),
    readouts: [
      {
        key: "stand",
        label: "Richtig zugeordnet",
        emphasis: true,
        compute: (v) => `${CARD_ITEMS.filter((_, i) => right(v, i)).length} von ${CARD_ITEMS.length}`,
      },
      {
        key: "hinweis",
        label: "Hinweis",
        compute: (v) => {
          const wrong = CARD_ITEMS.findIndex((_, i) => v[key(i)] !== 0 && !right(v, i));
          if (wrong < 0) return "Bisher alles stimmig.";
          const item = CARD_ITEMS[wrong];
          return [
            `${item.label} benennt die ganze Art von Objekten.`,
            `${item.label} ist eine Eigenschaft, die jedes Fahrrad hat.`,
            `${item.label} ist ein konkreter Wert dieses einen Fahrrads.`,
            `${item.label} ist eine Fähigkeit; Methoden tragen Klammern.`,
          ][item.answer];
        },
      },
    ],
    goals: [
      { id: "attribute", text: "Ordne beide Attribute richtig zu.", check: (v) => allOf(v, 1) },
      { id: "methoden", text: "Ordne beide Methoden und den Klassennamen richtig zu.", check: (v) => allOf(v, 3) && allOf(v, 0) },
      { id: "alles", text: "Ordne alle sieben Bausteine richtig zu.", check: (v) => CARD_ITEMS.every((_, i) => right(v, i)) },
    ],
    witnesses: Object.fromEntries(
      ["attribute", "methoden", "alles"].map((goal) => [
        goal,
        Object.fromEntries(CARD_ITEMS.map((item, i) => [key(i), item.answer + 1])),
      ]),
    ),
    view: {
      render(v) {
        let svg = open("Klassenkarte FAHRRAD und Objektkarte miasRad mit den zugeordneten Bausteinen.");
        const placed = (category: number) =>
          CARD_ITEMS.map((item, i) => ({ item, i })).filter(({ i }) => v[key(i)] === category + 1);
        const cls = (i: number) => (right(v, i) ? "lab-text-small lab-code" : "lab-text-small lab-text-bad");
        const className = placed(0)[0];
        svg += card(
          24,
          30,
          200,
          className ? className.item.label : "?",
          placed(1).map(({ item, i }) => [item.label, cls(i)]),
          placed(3).map(({ item, i }) => [item.label, cls(i)]),
        );
        svg += text(124, 22, "Klassenkarte", "lab-text-small", "middle");
        const attrs = placed(1);
        const values = placed(2);
        const rows: Array<[string, string]> = attrs.map(({ item }, n) => [
          `${item.label} = ${values[n] ? values[n].item.label : "?"}`,
          values[n] && right(v, values[n].i) ? "lab-text-small lab-code" : "lab-text-small lab-text-muted",
        ]);
        svg += rect(290, 30, 206, 40 + Math.max(1, rows.length) * 20, "lab-fill-a", 'rx="6"');
        svg += text(393, 50, `miasRad : ${className ? className.item.label : "?"}`, "lab-text lab-text-strong", "middle");
        svg += line(290, 58, 496, 58, "lab-axis");
        rows.forEach(([content, c], n) => {
          svg += text(300, 78 + n * 20, content, c);
        });
        svg += text(393, 22, "Objektkarte", "lab-text-small", "middle");
        svg += arrow(290, 100, 230, 100, "lab-dashed", 1.4);
        svg += text(260, 120, "ist Instanz von", "lab-text-small", "middle");
        const open_ = CARD_ITEMS.filter((_, i) => v[key(i)] === 0).map((item) => item.label);
        svg += text(24, 300, open_.length ? `Noch offen: ${open_.join("  ")}` : "Alle Bausteine zugeordnet.", "lab-text-small");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 10 · Eine Klasse deklarieren ─────────────────────────────────────────

export const JAVA_TYPES = ["int", "double", "boolean", "char", "String"] as const;

export const DECLARED: Array<{ key: string; name: string; example: string; type: number }> = [
  { key: "tName", name: "name", example: "\"Lena\"", type: 5 },
  { key: "tPunkte", name: "punkte", example: "120", type: 1 },
  { key: "tSchnitt", name: "schnitt", example: "2,5, in Java mit Punkt geschrieben", type: 2 },
  { key: "tAktiv", name: "aktiv", example: "true", type: 3 },
];

export function declarationLab(): LabDefinition {
  const typeRight = (v: LabValues, k: string) => DECLARED.find((d) => d.key === k)?.type === v[k];
  const all = (v: LabValues) => DECLARED.every((d) => v[d.key] === d.type);
  return {
    kind: "deklaration",
    title: "Die Klasse SPIELER in Java",
    intro:
      "Wähle für jedes Attribut einen Datentyp und entscheide, ob ein Konstruktor die Startwerte setzt. Der Code rechts zeigt sofort, ob die Werte zum Typ passen.",
    params: [
      ...DECLARED.map((d) => ({
        key: d.key,
        type: "choice" as const,
        label: `Datentyp von ${d.name} (Wert z. B. ${d.example})`,
        options: JAVA_TYPES.map((label, index) => ({ value: index + 1, label })),
        value: 5,
      })),
      {
        key: "konstruktor",
        type: "choice",
        label: "Konstruktor",
        options: [
          { value: 1, label: "keiner" },
          { value: 2, label: "Spieler(String n) setzt Startwerte" },
        ],
        value: 1,
      },
    ],
    readouts: [
      {
        key: "pruefung",
        label: "Prüfung",
        emphasis: true,
        compute: (v) => {
          const wrong = DECLARED.filter((d) => !typeRight(v, d.key)).map((d) => d.name);
          return wrong.length ? `Typ passt nicht bei: ${wrong.join(", ")}` : "Alle Datentypen passen.";
        },
      },
      {
        key: "objekt",
        label: "new Spieler(\"Lena\")",
        compute: (v) =>
          v.konstruktor === 2 ? "name = \"Lena\", punkte = 0, aktiv = true" : "nicht möglich: Es gibt keinen solchen Konstruktor.",
      },
    ],
    goals: [
      {
        id: "text-zahl",
        text: "Wähle passende Datentypen für name und punkte.",
        check: (v) => typeRight(v, "tName") && typeRight(v, "tPunkte"),
      },
      { id: "typen", text: "Wähle für alle vier Attribute den passenden Datentyp.", check: all },
      {
        id: "konstruktor",
        text: "Ergänze den Konstruktor, damit new Spieler(\"Lena\") ein Objekt mit Startwerten erzeugt.",
        check: (v) => all(v) && v.konstruktor === 2,
      },
    ],
    view: {
      render(v) {
        let svg = open("Java-Quelltext der Klasse Spieler mit Attributen, Konstruktor und Methode.");
        svg += rect(14, 10, 492, 316, "lab-panel", 'rx="8"');
        const lines: Array<[string, string]> = [["public class Spieler {", "lab-text-small lab-code lab-text-strong"]];
        for (const d of DECLARED) {
          const ok = typeRight(v, d.key);
          lines.push([`    private ${JAVA_TYPES[v[d.key] - 1]} ${d.name};${ok ? "" : "   ✗ Typ passt nicht"}`, ok ? "lab-text-small lab-code" : "lab-text-small lab-code lab-text-bad"]);
        }
        lines.push(["", "lab-text-small"]);
        if (v.konstruktor === 2) {
          lines.push(["    public Spieler(String n) {", "lab-text-small lab-code lab-text-a"]);
          lines.push(["        name = n;", "lab-text-small lab-code"]);
          lines.push(["        punkte = 0;", "lab-text-small lab-code"]);
          lines.push(["        aktiv = true;", "lab-text-small lab-code"]);
          lines.push(["    }", "lab-text-small lab-code lab-text-a"]);
        } else {
          lines.push(["    // kein Konstruktor", "lab-text-small lab-code lab-text-muted"]);
        }
        lines.push(["", "lab-text-small"]);
        lines.push(["    public void punkteErhoehen(int p) {", "lab-text-small lab-code"]);
        lines.push(["        punkte = punkte + p;", "lab-text-small lab-code"]);
        lines.push(["    }", "lab-text-small lab-code"]);
        lines.push(["}", "lab-text-small lab-code lab-text-strong"]);
        lines.forEach(([content, cls], i) => {
          svg += text(28, 32 + i * 19, content, cls);
        });
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 11 · Wertzuweisung und Zustand ───────────────────────────────────────

export function accountLab(): LabDefinition {
  const deposit = (v: LabValues): LabValues => ({ ...v, stand: v.stand + v.betrag, last: 1, abgelehnt: 0 });
  const withdraw = (v: LabValues): LabValues =>
    v.betrag > v.stand
      ? { ...v, last: 3, abgelehnt: 1, versucht: 1 }
      : { ...v, stand: v.stand - v.betrag, last: 2, abgelehnt: 0 };
  const statement = (v: LabValues) =>
    v.last === 1
      ? `kontostand = kontostand + betrag;`
      : v.last === 2
        ? `kontostand = kontostand - betrag;`
        : v.last === 3
          ? "betrag > kontostand: keine Zuweisung"
          : "noch keine Methode aufgerufen";
  return {
    kind: "konto",
    title: "Das Objekt meinKonto : KONTO",
    intro:
      "Rufe die Methoden einzahlen und abheben mit einem Übergabewert auf. Jede Wertzuweisung ändert das Attribut kontostand und damit den Zustand des Objekts.",
    params: [
      { key: "betrag", type: "range", label: "Übergabewert für betrag", unit: "€", min: 10, max: 100, step: 10, value: 30 },
      { key: "stand", type: "state", value: 20 },
      { key: "last", type: "state", value: 0 },
      { key: "abgelehnt", type: "state", value: 0 },
      { key: "versucht", type: "state", value: 0 },
    ],
    actions: [
      { id: "einzahlen", label: "meinKonto.einzahlen(betrag)", apply: deposit },
      { id: "abheben", label: "meinKonto.abheben(betrag)", apply: withdraw },
      { id: "neu", label: "Objekt neu erzeugen", apply: (v) => ({ ...v, stand: 20, last: 0, abgelehnt: 0, versucht: 0 }) },
    ],
    readouts: [
      { key: "zustand", label: "Zustand: kontostand", emphasis: true, compute: (v) => `${v.stand} €` },
      { key: "anweisung", label: "Zuletzt ausgeführt", compute: statement },
    ],
    goals: [
      { id: "hundert", text: "Bringe den Kontostand auf genau 100 €.", check: (v) => v.stand === 100 },
      { id: "abgelehnt", text: "Versuche, mehr abzuheben, als auf dem Konto ist.", check: (v) => v.versucht === 1 },
      { id: "null", text: "Hebe so ab, dass der Kontostand danach genau 0 € beträgt.", check: (v) => v.stand === 0 && v.last === 2 },
    ],
    witnesses: {
      hundert: { betrag: 80, stand: 100, last: 1, abgelehnt: 0, versucht: 0 },
      abgelehnt: { betrag: 30, stand: 20, last: 3, abgelehnt: 1, versucht: 1 },
      null: { betrag: 20, stand: 0, last: 2, abgelehnt: 0, versucht: 0 },
    },
    view: {
      render(v) {
        let svg = open("Objektkarte meinKonto mit dem aktuellen Kontostand und der zuletzt ausgeführten Wertzuweisung.");
        svg += rect(24, 24, 210, 92, "lab-fill-a", 'rx="8"');
        svg += text(129, 46, "meinKonto : KONTO", "lab-text lab-text-strong", "middle");
        svg += line(24, 56, 234, 56, "lab-axis");
        svg += text(36, 80, `inhaber = "Mia"`, "lab-text-small lab-code");
        svg += text(36, 102, `kontostand = ${v.stand}`, "lab-text lab-code lab-text-strong");
        // Bar of the balance
        const max = 400;
        const h = Math.min(1, v.stand / max) * 190;
        svg += rect(290, 40, 60, 190, "lab-shape", 'rx="6"');
        svg += rect(290, 230 - h, 60, h, v.stand === 0 ? "lab-fill-b" : "lab-fill-ok", 'rx="6"');
        svg += text(320, 252, `${v.stand} €`, "lab-text lab-text-strong", "middle");
        svg += text(320, 30, "Zustand", "lab-text-small", "middle");
        // Method with variable kinds
        svg += rect(24, 140, 240, 120, "lab-panel", 'rx="8"');
        svg += text(36, 162, "void abheben(int betrag) {", "lab-text-small lab-code");
        svg += text(36, 182, "  if (betrag <= kontostand) {", "lab-text-small lab-code");
        svg += text(36, 202, "    kontostand = kontostand - betrag;", "lab-text-small lab-code");
        svg += text(36, 222, "  }", "lab-text-small lab-code");
        svg += text(36, 242, "}", "lab-text-small lab-code");
        svg += text(380, 100, "betrag: Parameter", "lab-text-small lab-text-a");
        svg += text(380, 120, `Übergabewert ${v.betrag}`, "lab-text-small");
        svg += text(380, 150, "kontostand: Attribut", "lab-text-small lab-text-c");
        svg += rect(24, 280, 472, 40, v.last === 3 ? "lab-fill-b" : "lab-fill-c", 'rx="8"');
        svg += text(36, 305, statement(v), "lab-text-small lab-code");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 12 · Methoden definieren und aufrufen ────────────────────────────────

export const CALLS = ["getPreis()", "setPreis(wert)", "preisMitRabatt(wert)"] as const;

/** preisMitRabatt as Java computes it with int: the discount is cut to a whole number. */
export function discounted(price: number, percent: number): number {
  return price - Math.trunc((price * percent) / 100);
}

export function methodLab(): LabDefinition {
  const call = (v: LabValues): LabValues => {
    if (v.methode === 1) return { ...v, letzte: 1, rueckgabe: v.preis };
    if (v.methode === 2) return { ...v, letzte: 2, preis: v.wert, rueckgabe: -1 };
    return { ...v, letzte: 3, rueckgabe: discounted(v.preis, v.wert) };
  };
  const callText = (v: LabValues) =>
    v.methode === 1 ? "artikel.getPreis()" : v.methode === 2 ? `artikel.setPreis(${v.wert})` : `artikel.preisMitRabatt(${v.wert})`;
  return {
    kind: "methodenaufruf",
    title: "Methoden der Klasse ARTIKEL aufrufen",
    intro:
      "Wähle eine Methode und einen Übergabewert und führe den Aufruf aus. Verfolge, wie der Übergabewert in den Parameter fließt und was zurückkommt.",
    params: [
      {
        key: "methode",
        type: "choice",
        label: "Methode",
        options: CALLS.map((label, index) => ({ value: index + 1, label })),
        value: 1,
      },
      { key: "wert", type: "range", label: "Übergabewert wert", unit: "", min: 0, max: 100, step: 5, value: 20 },
      { key: "preis", type: "state", value: 50 },
      { key: "letzte", type: "state", value: 0 },
      { key: "rueckgabe", type: "state", value: -1 },
    ],
    actions: [{ id: "aufrufen", label: "Aufruf ausführen", apply: call }],
    readouts: [
      { key: "aufruf", label: "Methodenaufruf", compute: callText },
      { key: "preis", label: "Attribut preis", emphasis: true, compute: (v) => `${v.preis}` },
      {
        key: "rueckgabe",
        label: "Rückgabewert",
        compute: (v) => (v.letzte === 0 ? "noch kein Aufruf" : v.letzte === 2 ? "keiner (void)" : String(v.rueckgabe)),
      },
    ],
    goals: [
      { id: "get", text: "Lies den Preis mit der get-Methode aus.", check: (v) => v.letzte === 1 },
      { id: "set", text: "Setze den Preis mit der set-Methode auf 80.", check: (v) => v.preis === 80 },
      {
        id: "rabatt",
        text: "Lass dir bei einem Preis von 80 den Preis mit 25 % Rabatt zurückgeben.",
        check: (v) => v.letzte === 3 && v.preis === 80 && v.rueckgabe === 60,
      },
    ],
    witnesses: {
      get: { methode: 1, wert: 20, preis: 50, letzte: 1, rueckgabe: 50 },
      set: { methode: 2, wert: 80, preis: 80, letzte: 2, rueckgabe: -1 },
      rabatt: { methode: 3, wert: 25, preis: 80, letzte: 3, rueckgabe: 60 },
    },
    view: {
      render(v) {
        let svg = open("Methodendefinition mit Kopf und Rumpf; ein Pfeil zeigt den Übergabewert, ein zweiter den Rückgabewert.");
        const defs: Array<[string, string[]]> = [
          ["int getPreis()", ["return preis;"]],
          ["void setPreis(int neuerPreis)", ["preis = neuerPreis;"]],
          ["int preisMitRabatt(int prozent)", ["int rabatt = preis * prozent / 100;", "return preis - rabatt;"]],
        ];
        const [head, body] = defs[v.methode - 1];
        svg += text(24, 26, "Methodendefinition", "lab-text-small lab-text-strong");
        svg += rect(24, 34, 300, 28, "lab-fill-a", 'rx="6"');
        svg += text(34, 53, `${head} {`, "lab-text-small lab-code");
        svg += text(330, 53, "← Methodenkopf", "lab-text-small lab-text-a");
        svg += rect(24, 62, 300, 22 + body.length * 20, "lab-fill-c", 'rx="6"');
        body.forEach((b, i) => {
          svg += text(46, 80 + i * 20, b, "lab-text-small lab-code");
        });
        svg += text(330, 80, "← Methodenrumpf", "lab-text-small lab-text-c");
        svg += text(34, 104 + body.length * 20, "}", "lab-text-small lab-code");
        svg += text(24, 170, "Methodenaufruf", "lab-text-small lab-text-strong");
        svg += rect(24, 178, 300, 30, "lab-panel", 'rx="6"');
        svg += text(34, 198, callText(v), "lab-text-small lab-code");
        if (v.methode !== 1) {
          svg += arrow(150, 178, 150, 64, "lab-axis", 1.6);
          svg += text(160, 150, `Übergabewert ${v.wert} → Parameter`, "lab-text-small");
        }
        svg += rect(360, 150, 140, 70, "lab-fill-ok", 'rx="8"');
        svg += text(430, 172, "artikel : ARTIKEL", "lab-text-small lab-text-strong", "middle");
        svg += text(430, 198, `preis = ${v.preis}`, "lab-text lab-code", "middle");
        const back =
          v.letzte === 0 ? "noch kein Aufruf" : v.letzte === 2 ? "Rückgabe: keine (void)" : `Rückgabewert: ${v.rueckgabe}`;
        svg += rect(24, 240, 476, 40, v.letzte === 0 ? "lab-shape" : "lab-fill-b", 'rx="8"');
        svg += text(36, 265, back, "lab-text lab-text-strong");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 13 · Kontrollstrukturen: Struktogramm einer Schleife ─────────────────

export function savingsRun(start: number, rate: number, goal: number): { months: number; end: number } {
  let balance = start;
  let months = 0;
  while (balance < goal) {
    balance = balance + rate;
    months = months + 1;
  }
  return { months, end: balance };
}

export function loopLab(): LabDefinition {
  const run = (v: LabValues) => savingsRun(v.start, v.rate, v.ziel);
  return {
    kind: "struktogramm",
    title: "Sparziel als Struktogramm",
    intro:
      "Lena spart jeden Monat denselben Betrag, bis ihr Sparziel erreicht ist. Stelle Startguthaben, Rate und Ziel ein und verfolge die Wiederholung im Struktogramm.",
    params: [
      { key: "start", type: "range", label: "Startguthaben", unit: "€", min: 0, max: 100, step: 10, value: 10 },
      { key: "rate", type: "range", label: "Rate pro Monat", unit: "€", min: 5, max: 50, step: 5, value: 25 },
      { key: "ziel", type: "range", label: "Sparziel", unit: "€", min: 100, max: 300, step: 20, value: 200 },
    ],
    readouts: [
      { key: "monate", label: "Durchläufe (Monate)", emphasis: true, compute: (v) => run(v).months },
      { key: "ende", label: "Guthaben am Ende", unit: "€", compute: (v) => run(v).end },
    ],
    goals: [
      { id: "zehn", text: "Stelle die Werte so ein, dass die Wiederholung genau 10-mal durchlaufen wird.", check: (v) => run(v).months === 10 },
      { id: "null", text: "Erreiche, dass der Schleifenrumpf kein einziges Mal ausgeführt wird.", check: (v) => run(v).months === 0 },
      {
        id: "genau",
        text: "Erreiche, dass das Guthaben nach mindestens einem Durchlauf genau auf dem Ziel landet.",
        check: (v) => run(v).months > 0 && run(v).end === v.ziel,
      },
    ],
    view: {
      render(v) {
        const { months, end } = run(v);
        let svg = open("Struktogramm: Zuweisungen, dann eine Wiederholung mit Bedingung, dann die Ausgabe.");
        const x = 24;
        const w = 300;
        svg += rect(x, 20, w, 30, "lab-fill-a");
        svg += text(x + 8, 40, `guthaben = ${v.start}`, "lab-text-small lab-code");
        svg += rect(x, 50, w, 30, "lab-fill-a");
        svg += text(x + 8, 70, "monate = 0", "lab-text-small lab-code");
        svg += rect(x, 80, w, 120, "lab-fill-c");
        svg += text(x + 8, 100, `wiederhole solange guthaben < ${v.ziel}`, "lab-text-small lab-code lab-text-strong");
        svg += rect(x + 30, 110, w - 30, 40, "lab-panel");
        svg += text(x + 38, 135, `guthaben = guthaben + ${v.rate}`, "lab-text-small lab-code");
        svg += rect(x + 30, 150, w - 30, 40, "lab-panel");
        svg += text(x + 38, 175, "monate = monate + 1", "lab-text-small lab-code");
        svg += rect(x, 200, w, 30, "lab-fill-ok");
        svg += text(x + 8, 220, "gib monate aus", "lab-text-small lab-code");
        // Trace of the first passes
        svg += text(350, 34, "Ablauf", "lab-text-small lab-text-strong");
        const shown = Math.min(months, 9);
        let balance = v.start;
        svg += text(350, 54, `vorher: ${balance} €`, "lab-text-small");
        for (let i = 1; i <= shown; i++) {
          balance += v.rate;
          svg += text(350, 54 + i * 20, `${i}. Durchlauf: ${balance} €`, "lab-text-small");
        }
        if (months > shown) svg += text(350, 54 + (shown + 1) * 20, `… bis ${months}. Durchlauf: ${end} €`, "lab-text-small");
        svg += rect(24, 250, 472, 50, months === 0 ? "lab-fill-b" : "lab-fill-ok", 'rx="8"');
        svg += text(
          36,
          280,
          months === 0
            ? `Bedingung ${v.start} < ${v.ziel} ist sofort falsch: kein Durchlauf.`
            : `${months} Durchläufe, Endguthaben ${end} € (Ziel ${v.ziel} €)`,
          "lab-text lab-text-strong",
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 14 · Einen fremden Algorithmus analysieren und ändern ────────────────

/** Counts i in [start, n] (or [start, n) when strict) that divide n. */
export function divisorCount(n: number, start: number, strict: boolean): number {
  let count = 0;
  for (let i = start; strict ? i < n : i <= n; i++) if (n % i === 0) count++;
  return count;
}

export function analyseLab(): LabDefinition {
  const run = (v: LabValues) => divisorCount(v.n, v.startI, v.bedingung === 2);
  const found = (v: LabValues) => {
    const out: number[] = [];
    for (let i = v.startI; v.bedingung === 2 ? i < v.n : i <= v.n; i++) if (v.n % i === 0) out.push(i);
    return out;
  };
  return {
    kind: "algorithmus-analyse",
    title: "Was berechnet dieser Algorithmus?",
    intro:
      "Ein Mitschüler hat die Methode zaehle(n) geschrieben. Probiere Eingaben aus, deute das Ergebnis und ändere dann Startwert und Bedingung.",
    params: [
      { key: "n", type: "range", label: "Eingabe n", unit: "", min: 2, max: 30, step: 1, value: 8 },
      {
        key: "startI",
        type: "choice",
        label: "Startwert von i",
        options: [
          { value: 1, label: "i = 1" },
          { value: 2, label: "i = 2" },
        ],
        value: 1,
      },
      {
        key: "bedingung",
        type: "choice",
        label: "Bedingung der Wiederholung",
        options: [
          { value: 1, label: "i <= n" },
          { value: 2, label: "i < n" },
        ],
        value: 1,
      },
    ],
    readouts: [
      { key: "rueckgabe", label: "Rückgabewert", emphasis: true, compute: run },
      { key: "treffer", label: "Gezählte i", compute: (v) => found(v).join(", ") || "keine" },
    ],
    goals: [
      {
        id: "zwei",
        text: "Finde mit dem ursprünglichen Algorithmus (i = 1, i <= n) eine Eingabe mit Rückgabewert 2. Was haben diese Zahlen gemeinsam?",
        check: (v) => v.startI === 1 && v.bedingung === 1 && run(v) === 2,
      },
      {
        id: "sechs",
        text: "Finde mit dem ursprünglichen Algorithmus eine Eingabe mit Rückgabewert 6.",
        check: (v) => v.startI === 1 && v.bedingung === 1 && run(v) === 6,
      },
      {
        id: "geaendert",
        text: "Ändere den Algorithmus so, dass er für die Primzahl 13 den Wert 0 zurückgibt.",
        check: (v) => v.n === 13 && run(v) === 0,
      },
    ],
    view: {
      render(v) {
        let svg = open("Quelltext der Methode zaehle mit den geänderten Stellen und den gezählten Werten von i.");
        svg += rect(14, 10, 300, 200, "lab-panel", 'rx="8"');
        const code: Array<[string, string]> = [
          ["int zaehle(int n) {", "lab-text-small lab-code"],
          ["  int anzahl = 0;", "lab-text-small lab-code"],
          [`  int i = ${v.startI};`, v.startI === 1 ? "lab-text-small lab-code" : "lab-text-small lab-code lab-text-b"],
          [`  while (${v.bedingung === 1 ? "i <= n" : "i < n"}) {`, v.bedingung === 1 ? "lab-text-small lab-code" : "lab-text-small lab-code lab-text-b"],
          ["    if (n % i == 0) {", "lab-text-small lab-code"],
          ["      anzahl = anzahl + 1;", "lab-text-small lab-code"],
          ["    }", "lab-text-small lab-code"],
          ["    i = i + 1;", "lab-text-small lab-code"],
          ["  }", "lab-text-small lab-code"],
          ["  return anzahl;", "lab-text-small lab-code"],
        ];
        code.forEach(([content, cls], i) => {
          svg += text(24, 30 + i * 18, content, cls);
        });
        svg += text(330, 30, "% liefert den Rest", "lab-text-small");
        svg += text(330, 48, "der Division.", "lab-text-small");
        // Number strip 1..n
        const cell = Math.min(15, 472 / v.n);
        const hits = new Set(found(v));
        for (let i = 1; i <= v.n; i++) {
          const x = 24 + (i - 1) * cell;
          const tested = i >= v.startI && (v.bedingung === 2 ? i < v.n : i <= v.n);
          svg += rect(x, 236, cell - 1, 30, hits.has(i) ? "lab-fill-ok" : tested ? "lab-cell" : "lab-shape");
          if (cell >= 15 || i % 2 === 1) svg += text(x + cell / 2, 282, String(i), "lab-text-tick", "middle");
        }
        svg += text(24, 228, `Geprüfte i von ${v.startI} bis ${v.bedingung === 2 ? v.n - 1 : v.n}, grün: n % i == 0`, "lab-text-small");
        svg += text(24, 310, `zaehle(${v.n}) liefert ${run(v)}`, "lab-text lab-text-strong");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 15 · Generalisierung modellieren ─────────────────────────────────────

export const HIERARCHY_CLASSES = ["FAHRZEUG (Oberklasse)", "FAHRRAD", "AUTO"] as const;

export const MEMBERS_TO_PLACE: Array<{ label: string; answer: number }> = [
  { label: "geschwindigkeit", answer: 0 },
  { label: "farbe", answer: 0 },
  { label: "bremsen()", answer: 0 },
  { label: "anzahlGaenge", answer: 1 },
  { label: "klingeln()", answer: 1 },
  { label: "tankinhalt", answer: 2 },
  { label: "tanken()", answer: 2 },
];

export function hierarchyLab(): LabDefinition {
  const key = (i: number) => `m${i}`;
  const right = (v: LabValues, i: number) => v[key(i)] === MEMBERS_TO_PLACE[i].answer + 1;
  const group = (v: LabValues, cls: number[]) =>
    MEMBERS_TO_PLACE.every((m, i) => !cls.includes(m.answer) || right(v, i));
  const solved = Object.fromEntries(MEMBERS_TO_PLACE.map((m, i) => [key(i), m.answer + 1]));
  return {
    kind: "generalisierung",
    title: "Gemeinsames nach oben",
    intro:
      "Fahrräder und Autos sind Fahrzeuge. Was alle Fahrzeuge haben, gehört in die Oberklasse; Besonderes in die passende Unterklasse.",
    params: MEMBERS_TO_PLACE.map((m, i) => ({
      key: key(i),
      type: "choice" as const,
      label: m.label,
      options: [{ value: 0, label: "– einordnen –" }, ...HIERARCHY_CLASSES.map((label, c) => ({ value: c + 1, label }))],
      value: 0,
    })),
    readouts: [
      {
        key: "stand",
        label: "Richtig eingeordnet",
        emphasis: true,
        compute: (v) => `${MEMBERS_TO_PLACE.filter((_, i) => right(v, i)).length} von ${MEMBERS_TO_PLACE.length}`,
      },
      {
        key: "erbt",
        label: "Ein FAHRRAD-Objekt hat",
        compute: (v) => {
          const own = MEMBERS_TO_PLACE.filter((_, i) => v[key(i)] === 1 || v[key(i)] === 2).map((m) => m.label);
          return own.length ? own.join(", ") : "noch nichts";
        },
      },
    ],
    goals: [
      { id: "oben", text: "Ordne alles, was jedes Fahrzeug hat, der Oberklasse zu.", check: (v) => group(v, [0]) },
      { id: "unten", text: "Ordne die Besonderheiten von Fahrrad und Auto ihrer Unterklasse zu.", check: (v) => group(v, [1, 2]) },
      { id: "alles", text: "Vervollständige die ganze Hierarchie.", check: (v) => group(v, [0, 1, 2]) },
    ],
    witnesses: { oben: solved, unten: solved, alles: solved },
    view: {
      render(v) {
        let svg = open("Klassendiagramm: Oberklasse FAHRZEUG oben, die Unterklassen FAHRRAD und AUTO zeigen mit Generalisierungspfeilen auf sie.");
        const placed = (c: number): Array<[string, string]> =>
          MEMBERS_TO_PLACE.map((m, i) => ({ m, i }))
            .filter(({ i }) => v[key(i)] === c + 1)
            .map(({ m, i }) => [m.label, right(v, i) ? "lab-text-small lab-code" : "lab-text-small lab-text-bad"]);
        const split = (c: number) => {
          const all = placed(c);
          return {
            attrs: all.filter(([label]) => !label.endsWith(")")),
            methods: all.filter(([label]) => label.endsWith(")")),
          };
        };
        const top = split(0);
        svg += card(170, 12, 180, "FAHRZEUG", top.attrs, top.methods, "lab-fill-a");
        const bike = split(1);
        svg += card(30, 196, 170, "FAHRRAD", bike.attrs, bike.methods, "lab-fill-c");
        const car = split(2);
        svg += card(320, 196, 170, "AUTO", car.attrs, car.methods, "lab-fill-b");
        const topBottom = 12 + 30 + Math.max(1, top.attrs.length) * 18 + 8 + Math.max(1, top.methods.length) * 18 + 8;
        svg += inheritArrow(115, 196, 230, topBottom);
        svg += inheritArrow(405, 196, 290, topBottom);
        svg += text(260, 186, "ist ein", "lab-text-small", "middle");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 16 · Vererbung und Überschreiben ─────────────────────────────────────

export const ANIMALS = ["Tier", "Hund", "Katze"] as const;
/** The name each created object gets from its constructor. */
const ANIMAL_NAMES = ["Kiwi", "Bello", "Minka"];

/** What the call prints, and which class's method ran. */
export function dispatch(v: LabValues): { output: string; ranIn: string } {
  const type = ANIMALS[v.typ - 1];
  if (v.methode === 2) return { output: `"${ANIMAL_NAMES[v.typ - 1]}"`, ranIn: "Tier" };
  if (type === "Hund" && v.hundEigen === 2) return { output: `"Wuff"`, ranIn: "Hund" };
  if (type === "Katze" && v.katzeEigen === 2) return { output: `"Miau"`, ranIn: "Katze" };
  return { output: `"..."`, ranIn: "Tier" };
}

export function overrideLab(): LabDefinition {
  return {
    kind: "ueberschreiben",
    title: "Welche Methode läuft?",
    intro:
      "Hund und Katze erben von Tier. Entscheide, ob eine Unterklasse gibLaut() überschreibt, erzeuge ein Objekt und rufe eine Methode auf.",
    params: [
      {
        key: "typ",
        type: "choice",
        label: "Objekt erzeugen",
        options: ANIMALS.map((label, index) => ({ value: index + 1, label: `new ${label}(…)` })),
        value: 1,
      },
      {
        key: "methode",
        type: "choice",
        label: "Aufruf",
        options: [
          { value: 1, label: "gibLaut()" },
          { value: 2, label: "getName()" },
        ],
        value: 1,
      },
      {
        key: "hundEigen",
        type: "choice",
        label: "Hund überschreibt gibLaut()",
        options: [
          { value: 1, label: "nein" },
          { value: 2, label: "ja: return \"Wuff\";" },
        ],
        value: 1,
      },
      {
        key: "katzeEigen",
        type: "choice",
        label: "Katze überschreibt gibLaut()",
        options: [
          { value: 1, label: "nein" },
          { value: 2, label: "ja: return \"Miau\";" },
        ],
        value: 1,
      },
    ],
    readouts: [
      { key: "ausgabe", label: "Rückgabewert", emphasis: true, compute: (v) => dispatch(v).output },
      { key: "klasse", label: "Ausgeführt wurde die Methode der Klasse", compute: (v) => dispatch(v).ranIn },
    ],
    goals: [
      {
        id: "geerbt",
        text: "Rufe bei einem Hund eine Methode auf, die er nur geerbt hat.",
        check: (v) => v.typ === 2 && v.methode === 2,
      },
      {
        id: "wuff",
        text: "Lass einen Hund mit seiner eigenen Methode „Wuff“ zurückgeben.",
        check: (v) => v.typ === 2 && v.methode === 1 && v.hundEigen === 2,
      },
      {
        id: "katze",
        text: "Zeige: Überschreibt Katze gibLaut() nicht, läuft bei einer Katze die Methode von Tier.",
        check: (v) => v.typ === 3 && v.methode === 1 && v.katzeEigen === 1,
      },
    ],
    view: {
      render(v) {
        const result = dispatch(v);
        let svg = open("Klassendiagramm Tier mit den Unterklassen Hund und Katze; die ausgeführte Methode ist hervorgehoben.");
        const hl = (cls: string) => (result.ranIn === cls ? "lab-text-small lab-code lab-text-ok" : "lab-text-small lab-code");
        svg += card(
          170,
          12,
          180,
          "TIER",
          [["name", "lab-text-small lab-code"]],
          [
            ["getName()", v.methode === 2 ? hl("Tier") : "lab-text-small lab-code"],
            ["gibLaut()", v.methode === 1 ? hl("Tier") : "lab-text-small lab-code"],
          ],
          "lab-fill-a",
        );
        svg += card(
          30,
          176,
          170,
          "HUND",
          [],
          v.hundEigen === 2 ? [["gibLaut()  überschreibt", v.methode === 1 ? hl("Hund") : "lab-text-small lab-code"]] : [],
          v.typ === 2 ? "lab-fill-ok" : "lab-fill-c",
        );
        svg += card(
          320,
          176,
          170,
          "KATZE",
          [],
          v.katzeEigen === 2 ? [["gibLaut()  überschreibt", v.methode === 1 ? hl("Katze") : "lab-text-small lab-code"]] : [],
          v.typ === 3 ? "lab-fill-ok" : "lab-fill-c",
        );
        svg += inheritArrow(115, 176, 230, 112);
        svg += inheritArrow(405, 176, 290, 112);
        const typ = ANIMALS[v.typ - 1];
        svg += rect(24, 280, 472, 44, "lab-panel", 'rx="8"');
        svg += text(
          36,
          307,
          `${typ.toLowerCase()}.${v.methode === 1 ? "gibLaut()" : "getName()"} → ${result.output} (Methode aus ${result.ranIn})`,
          "lab-text lab-code",
        );
        return `${svg}</svg>`;
      },
    },
  };
}
