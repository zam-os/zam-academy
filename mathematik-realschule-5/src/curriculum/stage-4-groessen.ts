import { fmt } from "../exercises/format";
import {
  everydayFraction,
  LADDERS_GZH,
  LADDERS_LM,
  lengthText,
  MEASURE_OBJECTS,
  MEASURE_UNITS,
  NOTATION_KINDS,
  PACK_SIZES,
  rung,
  SCALES,
  toMetres,
} from "../lab/data";
import { convert, LENGTH, MASS, TIME, VOLUME } from "../models";
import { numberField as num, choiceField as pick } from "./helpers";
import {
  lab,
  range as r,
  choice as c,
  output as o,
  makeLesson,
  makeStage,
  task,
} from "./builders";

const n0 = (value: number) => fmt(value, 0);
const L = (step: number, content: Parameters<typeof makeLesson>[3]) =>
  makeLesson(4, step, null, content);

const masszahl = L(1, {
  id: "gr-1-masszahl-schaetzen",
  title: "4.1 Maßzahl, Maßeinheit und Schätzen",
  subtitle: "Passende Einheiten wählen und Größen einschätzen",
  whyItMatters:
    "„Der Tisch ist 2 lang“ sagt nichts. Erst mit der Einheit wird daraus eine Größe, und mit etwas Gefühl erkennst du Unsinn sofort.",
  explanationHtml: `<p>Eine <strong>Größe</strong> besteht aus <strong>Maßzahl</strong> und <strong>Maßeinheit</strong>: In 75 cm ist 75 die Maßzahl und cm die Maßeinheit. Dieselbe Länge kannst du verschieden schreiben: 75 cm = 750 mm. Die Maßzahl ändert sich mit der Einheit, die Länge nicht.</p><p>Wähle die Einheit passend zur Situation: Den Weg nach Hamburg misst du in km, ein Heft in cm, eine Tablette in mg. <strong>Schätzen</strong> geht mit Vergleichsgrößen: Eine Tür ist etwa 2 m hoch, ein Daumen etwa 2 cm breit, ein Liter Wasser wiegt etwa 1 kg, eine Tafel Schokolade 100 g.</p><div class="example">Wie hoch ist ein Bus? Etwa eineinhalb Türen, also rund 3 m. Eine Angabe wie 300 m oder 30 cm kann nicht stimmen.</div><div class="merke"><strong>Merke:</strong> Größe = Maßzahl · Maßeinheit. Schätze mit Dingen, die du kennst.</div>`,
  formulas: [
    { name: "Größe", html: "75 cm = 75 · 1 cm", quantities: "75 Maßzahl, cm Maßeinheit" },
    { name: "Vergleichsgrößen", html: "Tür etwa 2 m, Daumen etwa 2 cm, 1 Liter Wasser etwa 1 kg", quantities: "Damit schätzt du." },
  ],
  quiz: {
    question: "Welche Einheit passt am besten für die Masse eines Apfels?",
    options: ["Gramm", "Tonne", "Milligramm"],
    correctIndex: 0,
    explanation: "Ein Apfel wiegt etwa 150 g. In Tonnen oder Milligramm wäre die Zahl sehr unhandlich.",
  },
  lab: lab(
    "measure-sense",
    "Größen einschätzen",
    "Wähle einen Gegenstand, eine Maßzahl und eine Einheit. Der grüne Bereich zeigt, was passt.",
    [c("object", "Gegenstand", MEASURE_OBJECTS.map((m) => m.name)), r("value", "Maßzahl", 1, 1000, 5), c("unit", "Einheit", MEASURE_UNITS, 2)],
    [
      o("groesse", "Deine Angabe", (v) => `${n0(v.value)} ${MEASURE_UNITS[v.unit]}`),
      o("urteil", "Urteil", (v) => {
        const m = toMetres(v.value, v.unit);
        const t = MEASURE_OBJECTS[v.object];
        return m >= t.low && m <= t.high ? "passt" : m > t.high ? "viel zu groß" : "viel zu klein";
      }),
    ],
    [
      { id: "stift", text: "Gib die Länge eines Bleistifts passend an.", check: (v) => v.object === 0 && toMetres(v.value, v.unit) >= 0.1 && toMetres(v.value, v.unit) <= 0.25 },
      { id: "tuer", text: "Gib die Höhe einer Tür passend an.", check: (v) => v.object === 1 && toMetres(v.value, v.unit) >= 1.8 && toMetres(v.value, v.unit) <= 2.5 },
      { id: "weg", text: "Gib den Weg von München nach Nürnberg passend an.", check: (v) => v.object === 2 && toMetres(v.value, v.unit) >= 150000 && toMetres(v.value, v.unit) <= 200000 },
    ],
  ),
  exercises: [
    {
      id: "einheit-waehlen",
      make: (rng, level) => {
        if (level === 2) {
          const form = rng.int(0, 2);
          if (form === 0) {
            const km = rng.int(2, 6), lanes = rng.int(2, 3), each = rng.pick([8, 10]), row = (km * 1000) / each;
            return task(
              level,
              "",
              `Ein Stau ist ${km} km lang. Auf ${lanes} Spuren steht ein Auto hinter dem anderen. Ein Auto braucht mit Abstand etwa ${each} m. Wie viele Autos stehen ungefähr im Stau?`,
              [num("Autos:", row * lanes, "", 0, { slips: [{ value: row, hint: `Das sind die Autos auf einer Spur. Es gibt ${lanes} Spuren.` }] })],
              "Wie viele Autos passen auf eine Spur? Rechne dafür die Kilometer in Meter um.",
              `Eine Spur: ${n0(km * 1000)} m : ${each} m = ${n0(row)}. ${lanes} Spuren: ${lanes} · ${n0(row)} = ${n0(row * lanes)}.`,
              `Es stehen etwa ${n0(row * lanes)} Autos im Stau.`,
              { km, lanes, each },
            );
          }
          if (form === 1) {
            const beats = rng.pick([70, 75, 80, 85, 90]), hour = beats * 60;
            return task(
              level,
              "",
              `Dein Herz schlägt in einer Minute etwa ${beats}-mal. Wie oft schlägt es ungefähr an einem ganzen Tag? Rechne mit ${beats}.`,
              [num("Schläge:", hour * 24, "", 0, { slips: [{ value: hour, hint: "So oft schlägt es in einer Stunde. Ein Tag hat 24 Stunden." }] })],
              "Rechne zuerst aus, wie oft es in einer Stunde schlägt. Dann nimmst du den ganzen Tag.",
              `Eine Stunde: 60 · ${beats} = ${n0(hour)}. Ein Tag: 24 · ${n0(hour)} = ${n0(hour * 24)}.`,
              `Es schlägt etwa ${n0(hour * 24)}-mal am Tag.`,
              { beats },
            );
          }
          const groups = rng.int(12, 90), children = groups * 3;
          return task(
            level,
            "",
            `Alle ${children} Kinder einer Schule fassen sich an den Händen und bilden eine lange Kette. Drei Kinder sind mit ausgestreckten Armen zusammen etwa 4 m breit. Wie lang wird die Kette ungefähr?`,
            [num("Länge:", groups * 4, "m", 0, { slips: [{ value: children * 4, hint: "Die 4 m gelten für drei Kinder zusammen, nicht für jedes einzelne." }] })],
            "Wie viele Dreiergruppen gibt es? Jede Gruppe braucht etwa 4 m.",
            `${children} : 3 = ${groups} Gruppen. ${groups} · 4 m = ${groups * 4} m.`,
            `Die Kette wird etwa ${groups * 4} m lang.`,
            { children },
          );
        }
        const items = [
          ["die Länge eines Fußballfelds", "m", ["mm", "km"]],
          ["die Dicke einer Münze", "mm", ["m", "km"]],
          ["die Masse eines Lastwagens", "t", ["g", "mg"]],
          ["die Masse einer Tafel Schokolade", "g", ["t", "mg"]],
          ["die Dauer eines Films", "min", ["s", "d"]],
          ["die Füllmenge einer Badewanne", "l", ["ml", "hl"]],
        ] as const;
        const [text, unit, others] = rng.pick(items);
        return task(
          level,
          `Welche Einheit passt am besten für ${text}?`,
          "",
          [pick("Einheit:", [unit, ...others], 0)],
          "Stelle dir die Sache vor: Die Maßzahl soll weder winzig noch riesig sein.",
          `Für ${text} ist ${unit} handlich.`,
          `Am besten passt ${unit}.`,
          {},
        );
      },
    },
    {
      id: "schaetzen",
      make: (rng, level) => {
        if (level === 2) {
          const door = rng.int(3, 5), times = rng.int(4, 9), house = door * times;
          return task(
            level,
            "",
            `Auf einem Foto ist eine Haustür ${door} cm hoch, das ganze Haus ${house} cm. Wie viele Meter ist das Haus in Wirklichkeit ungefähr hoch? Eine Tür ist etwa 2 m hoch.`,
            [num("Höhe:", 2 * times, "m", 0, { slips: [{ value: times, hint: "So oft passt die Tür übereinander. Rechne jetzt mit der echten Türhöhe." }, { value: 2 * house, hint: "Prüfe zuerst, wie oft die Tür auf dem Foto in das Haus passt." }] })],
            "Miss mit der Tür: Wie oft passt sie auf dem Foto übereinander?",
            `${house} cm : ${door} cm = ${times}. Das Haus ist ${times}-mal so hoch wie die Tür: ${times} · 2 m = ${2 * times} m.`,
            `Das Haus ist etwa ${2 * times} m hoch.`,
            { door, times },
          );
        }
        const items = [
          ["Wie hoch ist ein Klassenzimmer?", "etwa 3 m", ["etwa 30 m", "etwa 30 cm"]],
          ["Wie schwer ist ein Fahrrad?", "etwa 15 kg", ["etwa 150 kg", "etwa 15 g"]],
          ["Wie lang dauert eine Schulstunde?", "45 min", ["45 s", "45 h"]],
          ["Wie viel passt in einen Trinkbecher?", "etwa 200 ml", ["etwa 200 l", "etwa 2 ml"]],
          ["Wie lang ist ein Schulweg zu Fuß meistens?", "etwa 1 km", ["etwa 1 mm", "etwa 1.000 km"]],
        ] as const;
        const [question, right, wrong] = rng.pick(items);
        return task(
          level,
          `${question} Wähle die sinnvolle Angabe.`,
          "",
          [pick("Antwort:", [right, ...wrong], 0)],
          "Vergleiche mit Dingen, die du kennst.",
          "Die anderen Angaben passen nicht zur Wirklichkeit.",
          right,
          {},
        );
      },
    },
  ],
});

const laengeMasse = L(2, {
  id: "gr-2-laenge-masse",
  title: "4.2 Länge und Masse umrechnen",
  subtitle: "mm, cm, dm, m, km und mg, g, kg, t",
  whyItMatters:
    "Eine Tür misst 2 m oder 200 cm. Wer sicher umrechnet, kann Größen vergleichen und addieren.",
  explanationHtml: `<p><strong>Längen:</strong> 1 km = 1.000 m, 1 m = 10 dm, 1 dm = 10 cm, 1 cm = 10 mm. Also auch 1 m = 100 cm = 1.000 mm. <strong>Massen:</strong> 1 t = 1.000 kg, 1 kg = 1.000 g, 1 g = 1.000 mg.</p><p>Beim Umrechnen in eine <strong>kleinere</strong> Einheit wird die Maßzahl größer: Du multiplizierst. Beim Umrechnen in eine <strong>größere</strong> Einheit wird sie kleiner: Du dividierst. Zum Vergleichen oder Addieren rechnest du erst in die gleiche Einheit um.</p><div class="example">3 km 45 m = 3.000 m + 45 m = 3.045 m. Und 2.500 g = 2,5 kg. Und 750 g + 2 kg = 750 g + 2.000 g = 2.750 g.</div><div class="merke"><strong>Merke:</strong> Kleinere Einheit: größere Maßzahl. Länge meist Schritte mit 10, Masse immer mit 1.000.</div>`,
  formulas: [
    { name: "Längen", html: "1 km = 1.000 m, 1 m = 10 dm = 100 cm = 1.000 mm", quantities: "Zwischen m und km ist die Umrechnungszahl 1.000." },
    { name: "Massen", html: "1 t = 1.000 kg, 1 kg = 1.000 g, 1 g = 1.000 mg", quantities: "Immer die Umrechnungszahl 1.000" },
  ],
  quiz: {
    question: "Wie viele Gramm sind 3 kg?",
    options: ["3.000 g", "300 g", "30 g"],
    correctIndex: 0,
    explanation: "1 kg = 1.000 g, also 3 · 1.000 g.",
  },
  lab: lab(
    "ladder-length-mass",
    "Einheitenleiter",
    "Wähle Länge oder Masse, Maßzahl und zwei Einheiten. Die Leiter zeigt die Umrechnungszahlen.",
    [c("kind", "Größe", ["Länge", "Masse"]), r("amount", "Maßzahl", 1, 5000, 2), { ...r("from", "Von", 0, 4, 1), names: (v) => LADDERS_LM[v.kind].units }, { ...r("to", "Nach", 0, 4, 0), names: (v) => LADDERS_LM[v.kind].units }],
    [
      o("von", "Von", (v) => LADDERS_LM[v.kind].units[rung(LADDERS_LM[v.kind], v.from)]),
      o("nach", "Nach", (v) => LADDERS_LM[v.kind].units[rung(LADDERS_LM[v.kind], v.to)]),
      o("wert", "Ergebnis", (v) => fmt(convert(LADDERS_LM[v.kind], v.amount, rung(LADDERS_LM[v.kind], v.from), rung(LADDERS_LM[v.kind], v.to)), 12)),
    ],
    [
      { id: "kilometer", text: "Rechne 3 km in m um.", check: (v) => v.kind === 0 && v.amount === 3 && rung(LENGTH, v.from) === 4 && rung(LENGTH, v.to) === 3 },
      { id: "gramm", text: "Rechne 2.500 g in kg um.", check: (v) => v.kind === 1 && v.amount === 2500 && rung(MASS, v.from) === 1 && rung(MASS, v.to) === 2 },
      { id: "tonne", text: "Rechne 4 t in kg um.", check: (v) => v.kind === 1 && v.amount === 4 && rung(MASS, v.from) === 3 && rung(MASS, v.to) === 2 },
    ],
  ),
  exercises: [
    {
      id: "umrechnen",
      make: (rng, level) => {
        const mass = rng.int(0, 1) === 0;
        if (level === 2) {
          // The smaller part is larger in the second size, so the units cannot be subtracted one by one.
          const big = rng.int(6, 28), less = rng.int(2, big - 2), part = rng.int(2, 8) * 50, more = part + rng.int(2, 10) * 50;
          const all = big * 1000 + part, used = less * 1000 + more;
          const [text, name, unit, result] = mass
            ? [`Ein Lastwagen darf mit Ladung ${big} t ${part} kg wiegen. Leer wiegt er ${less} t ${more} kg. Wie viele Kilogramm darf er laden?`, "Ladung:", "kg", `Er darf ${n0(all - used)} kg laden.`]
            : [`Ein Wanderweg ist ${big} km ${part} m lang. Du bist schon ${less} km ${more} m gegangen. Wie viele Meter fehlen noch?`, "Noch:", "m", `Es fehlen noch ${n0(all - used)} m.`];
          return task(
            level,
            "",
            text,
            [num(name, all - used, unit, 0, { slips: [{ value: (big - less) * 1000 + (more - part), hint: `Rechne zuerst beide Größen ganz in ${unit} um. Dann subtrahierst du.` }] })],
            `Rechne beide Größen ganz in ${unit} um und subtrahiere dann.`,
            `${n0(all)} ${unit} − ${n0(used)} ${unit} = ${n0(all - used)} ${unit}.`,
            result,
            { all, used },
          );
        }
        const ladder = mass ? MASS : LENGTH;
        const from = rng.int(1, ladder.units.length - 1);
        const to = rng.int(Math.max(0, from - 2), from - 1);
        const amount = rng.int(2, 9);
        const value = convert(ladder, amount, from, to);
        return task(
          level,
          `Rechne in die andere Einheit um: ${amount} ${ladder.units[from]} in ${ladder.units[to]}.`,
          "",
          [num("Ergebnis:", value, ladder.units[to], 0, { slips: [{ value: convert(ladder, amount, to, from), hint: "Zur kleineren Einheit wird die Maßzahl größer." }] })],
          "Zur kleineren Einheit: multiplizieren.",
          `${[amount, ...ladder.factors.slice(to, from).reverse().map((f) => n0(f))].join(" · ")} = ${n0(value)}.`,
          `${amount} ${ladder.units[from]} = ${n0(value)} ${ladder.units[to]}`,
          { amount },
        );
      },
    },
    {
      id: "gemischt",
      make: (rng, level) => {
        if (level === 2) {
          // The kilograms alone cannot be shared equally, so converting comes first.
          const bags = rng.int(3, 6);
          const one = rng.pick(Array.from({ length: 60 }, (_, i) => 1050 + i * 50).filter((g) => (g * bags) % 1000 && Math.floor((g * bags) / 1000) % bags));
          const all = bags * one, text = `${Math.floor(all / 1000)} kg ${all % 1000} g`;
          return task(
            level,
            "",
            `${["Drei", "Vier", "Fünf", "Sechs"][bags - 3]} gleich schwere Säcke Erde wiegen zusammen ${text}. Wie viele Gramm wiegt ein Sack?`,
            [num("Ein Sack:", one, "g", 0, { slips: [{ value: all, hint: `So viel wiegen alle Säcke zusammen. Teile noch durch ${bags}.` }] })],
            "Schreibe die ganze Masse zuerst nur in Gramm. Dann verteilst du sie auf die Säcke.",
            `${text} = ${n0(all)} g. ${n0(all)} : ${bags} = ${n0(one)}.`,
            `Ein Sack wiegt ${n0(one)} g.`,
            { bags, all },
          );
        }
        // The two unused draws keep the tasks as they were.
        rng.int(1, 9);
        rng.int(1, 9);
        const km = rng.int(1, 9), m = rng.int(1, 9) * 100;
        return task(
          level,
          `Schreibe die Länge ${km} km ${m} m nur in Metern.`,
          "",
          [num("Länge:", km * 1000 + m, "m", 0, { slips: [{ value: km * 100 + m, hint: "1 km sind 1.000 m, nicht 100 m." }] })],
          "1 km = 1.000 m",
          `${km} · 1.000 m + ${m} m.`,
          `${n0(km * 1000 + m)} m`,
          { km, m },
        );
      },
    },
  ],
});

const geldZeit = L(3, {
  id: "gr-3-geld-zeit-hohlmass",
  title: "4.3 Geld, Zeit und Hohlmaße umrechnen",
  subtitle: "ct und €, s bis d, ml, l und hl",
  whyItMatters:
    "Beim Einkaufen, beim Blick auf den Busfahrplan und beim Kochen rechnest du ständig mit diesen Einheiten.",
  explanationHtml: `<p><strong>Geld:</strong> 1 € = 100 ct. <strong>Hohlmaße:</strong> 1 l = 1.000 ml, 1 hl = 100 l.</p><p><strong>Zeit:</strong> 1 d = 24 h, 1 h = 60 min, 1 min = 60 s. Hier gibt es keine Zehnerschritte! 1 h 30 min ist darum nicht 1,3 h. Dazu kommen 1 Woche = 7 Tage und 1 Jahr = 365 Tage (im Schaltjahr 366).</p><p>Eine <strong>Zeitspanne</strong> rechnest du am besten in Schritten über volle Stunden.</p><div class="example">2 h 15 min = 120 min + 15 min = 135 min. Der Zug fährt um 8:47 Uhr ab und kommt um 10:12 Uhr an: bis 9:00 Uhr sind es 13 min, bis 10:00 Uhr noch 60 min, bis 10:12 Uhr noch 12 min, zusammen 85 min = 1 h 25 min.</div><div class="merke"><strong>Merke:</strong> Geld: 100. Hohlmaß: 1.000 und 100. Zeit: 60, 60 und 24.</div>`,
  formulas: [
    { name: "Geld", html: "1 € = 100 ct", quantities: "ct Cent" },
    { name: "Zeit", html: "1 d = 24 h, 1 h = 60 min, 1 min = 60 s", quantities: "d Tag, h Stunde, min Minute, s Sekunde" },
    { name: "Hohlmaße", html: "1 hl = 100 l, 1 l = 1.000 ml", quantities: "hl Hektoliter, l Liter, ml Milliliter" },
  ],
  quiz: {
    question: "Wie viele Minuten sind 2 h 15 min?",
    options: ["135 min", "215 min", "35 min"],
    correctIndex: 0,
    explanation: "1 h = 60 min, also 2 · 60 min + 15 min = 135 min.",
  },
  lab: lab(
    "ladder-money-time",
    "Noch mehr Leitern",
    "Wähle Geld, Zeit oder Hohlmaß. Achte auf die Umrechnungszahlen bei der Zeit.",
    [c("kind", "Größe", ["Geld", "Zeit", "Hohlmaß"]), r("amount", "Maßzahl", 1, 5000, 3), { ...r("from", "Von", 0, 3, 0), names: (v) => LADDERS_GZH[v.kind].units }, { ...r("to", "Nach", 0, 3, 1), names: (v) => LADDERS_GZH[v.kind].units }],
    [
      o("von", "Von", (v) => LADDERS_GZH[v.kind].units[rung(LADDERS_GZH[v.kind], v.from)]),
      o("nach", "Nach", (v) => LADDERS_GZH[v.kind].units[rung(LADDERS_GZH[v.kind], v.to)]),
      o("wert", "Ergebnis", (v) => fmt(convert(LADDERS_GZH[v.kind], v.amount, rung(LADDERS_GZH[v.kind], v.from), rung(LADDERS_GZH[v.kind], v.to)), 8)),
    ],
    [
      { id: "stunden", text: "Rechne 2 h in min um.", check: (v) => v.kind === 1 && v.amount === 2 && rung(TIME, v.from) === 2 && rung(TIME, v.to) === 1 },
      { id: "euro", text: "Rechne 5 € in ct um.", check: (v) => v.kind === 0 && v.amount === 5 && v.from >= 1 && v.to === 0 },
      { id: "liter", text: "Rechne 2 l in ml um.", check: (v) => v.kind === 2 && v.amount === 2 && rung(VOLUME, v.from) === 1 && rung(VOLUME, v.to) === 0 },
    ],
  ),
  exercises: [
    {
      id: "zeitspanne",
      make: (rng, level) => {
        const pad = (m: number) => String(m).padStart(2, "0");
        if (level === 2) {
          const school = rng.pick([465, 470, 480, 485, 490]);
          const walk = rng.int(3, 9) * 5, ready = rng.int(6, 12) * 5;
          const leave = school - walk, up = leave - ready;
          const at = (minutes: number) => `${Math.floor(minutes / 60)}:${pad(minutes % 60)} Uhr`;
          return task(
            level,
            "",
            `Du willst um ${at(school)} in der Schule sein. Der Weg dauert ${walk} Minuten. Vorher brauchst du ${ready} Minuten zum Fertigmachen. Wann musst du aufstehen?`,
            [num("Stunde:", Math.floor(up / 60), "Uhr", 0), num("Minute:", up % 60, "", 0)],
            "Rechne rückwärts: Zieh erst den Weg ab, dann das Fertigmachen. Eine Stunde hat 60 Minuten.",
            `${at(school)} − ${walk} min = ${at(leave)}. ${at(leave)} − ${ready} min = ${at(up)}.`,
            `Du musst um ${at(up)} aufstehen.`,
            { school, walk, ready },
          );
        }
        const startH = rng.int(7, 15), startM = rng.int(1, 11) * 5;
        const len = rng.int(2, 11) * 5;
        const endTotal = startH * 60 + startM + len;
        const endH = Math.floor(endTotal / 60), endM = endTotal % 60;
        return task(
          level,
          `Ein Film beginnt um ${startH}:${pad(startM)} Uhr und endet um ${endH}:${pad(endM)} Uhr. Wie viele Minuten dauert er?`,
          "",
          [num("Dauer:", len, "min", 0, { slips: [{ value: (endH - startH) * 100 + endM - startM, hint: "Eine Stunde hat 60 Minuten, nicht 100." }] })],
          endH === startH ? "Beide Zeiten liegen in derselben Stunde: Ziehe die Minuten ab." : "Rechne in Schritten über die volle Stunde.",
          endH === startH
            ? `${endM} − ${startM} = ${len}, denn beide Zeiten liegen in derselben Stunde.`
            : `Von ${startH}:${pad(startM)} bis ${startH + 1}:00 sind es ${60 - startM} min.${endM > 0 ? ` Bis ${endH}:${pad(endM)} kommen ${endM} min dazu.` : ""}`,
          `Die Dauer ist ${len} min.`,
          { len },
        );
      },
    },
    {
      id: "geld-hohlmass",
      make: (rng, level) => {
        const euro = rng.int(2, 19), ct = rng.int(1, 19) * 5;
        if (level === 1) {
          const amount = euro * 100 + ct;
          return task(
            level,
            `Wie viele Cent sind zusammen ${euro} € ${ct} ct?`,
            "",
            [num("Betrag:", amount, "ct", 0)],
            "1 € = 100 ct",
            `${euro} · 100 ct + ${ct} ct.`,
            `${n0(amount)} ct`,
            { euro, ct },
          );
        }
        const bottle = rng.pick([250, 500, 750]);
        const liters = rng.int(3, 15);
        const count = (liters * 1000) / bottle;
        const whole = Math.floor(count);
        return task(
          level,
          "",
          `Ein Kanister enthält ${liters} l Saft. Der Saft wird in Flaschen mit je ${bottle} ml gefüllt. Wie viele volle Flaschen entstehen?`,
          [num("Flaschen:", whole, "", 0, { slips: [{ value: Math.floor(liters / bottle), hint: "Rechne erst die Liter in Milliliter um." }] })],
          "Erst in ml umrechnen, dann teilen.",
          `${liters} l = ${n0(liters * 1000)} ml. ${n0(liters * 1000)} : ${bottle} = ${whole}${count === whole ? "" : ` Rest ${(liters * 1000) % bottle}. Nur die vollen Flaschen zählen`}.`,
          `${whole} volle Flaschen`,
          { liters, bottle },
        );
      },
    },
  ],
});

const schreibweisen = L(4, {
  id: "gr-4-schreibweisen",
  title: "4.4 Kommaschreibweise und Alltagsbrüche",
  subtitle: "1,25 m, 2 ½ kg und ¾ h",
  whyItMatters:
    "Auf Preisschildern steht 2,49 €, im Rezept ½ l. Du lernst, dass das nur andere Schreibweisen für dieselbe Größe sind.",
  explanationHtml: `<p>Größenangaben kannst du verschieden schreiben. In der <strong>Kommaschreibweise</strong> steht vor dem Komma die große Einheit: 2,49 € = 2 € 49 ct. Hinter dem Komma können verschieden viele Stellen stehen: 1,5 kg, 1,25 kg und 1,250 kg sind alle richtig. Willst du aber die <strong>kleinere Einheit ablesen</strong>, brauchst du die passende Zahl von Stellen: <strong>zwei</strong> für ganze Cent und Zentimeter (1 € = 100 ct, 1 m = 100 cm), <strong>drei</strong> für ganze Gramm und Meter (1 kg = 1.000 g, 1 km = 1.000 m). Fülle dazu mit Nullen auf: 1,05 m = 1 m 5 cm, aber 1,5 m = 1,50 m = 1 m 50 cm.</p><p><strong>Alltagsbrüche</strong> sind ½, ¼ und ¾. ½ kg = 500 g, ¼ l = 250 ml, ¾ h = 45 min. Gerechnet wird mit Brüchen erst in der 6. Klasse, hier geht es nur um diese festen Schreibweisen.</p><div class="example">3,75 m = 3 m 75 cm = 375 cm = 3 ¾ m. Und 1,250 kg = 1 kg 250 g = 1 ¼ kg.</div><div class="merke"><strong>Merke:</strong> Ganze kleinere Einheiten liest du mit zwei Stellen ab, wenn die Umrechnungszahl 100 ist, und mit drei Stellen bei 1.000.</div>`,
  formulas: [
    { name: "Kommaschreibweise", html: "2,49 € = 2 € 49 ct, 1,250 kg = 1 kg 250 g", quantities: "Zum Ablesen der kleineren Einheit: zwei Stellen bei 100, drei Stellen bei 1.000" },
    { name: "Alltagsbrüche", html: "½ = die Hälfte, ¼ = ein Viertel, ¾ = drei Viertel", quantities: "½ h = 30 min, ¼ h = 15 min, ¾ h = 45 min" },
  ],
  quiz: {
    question: "Wie schreibst du 1 m 5 cm in Kommaschreibweise?",
    options: ["1,05 m", "1,5 m", "1,50 m"],
    correctIndex: 0,
    explanation: "1 m hat 100 cm. Für 5 cm stehen also zwei Stellen hinter dem Komma: 05. 1,5 m wären 1 m 50 cm.",
  },
  lab: lab(
    "notation",
    "Drei Schreibweisen",
    "Wähle die Einheit, die ganzen Stücke und den Anteil des nächsten Stücks. Alle Schreibweisen bedeuten dasselbe.",
    [c("kind", "Einheit", NOTATION_KINDS.map((k) => `${k.big} und ${k.small}`)), r("whole", "Ganze", 0, 5, 1), r("pct", "Anteil (von 100)", 0, 95, 20, 5)],
    [
      o("komma", "Mit Komma", (v) => `${(v.whole + v.pct / 100).toFixed(NOTATION_KINDS[v.kind].digits).replace(".", ",")} ${NOTATION_KINDS[v.kind].big}`),
      o("zwei", "Zwei Einheiten", (v) => {
        const k = NOTATION_KINDS[v.kind];
        return `${v.whole} ${k.big} ${n0((k.base * v.pct) / 100)} ${k.small}`;
      }),
      o("bruch", "Alltagsbruch", (v) => {
        const f = everydayFraction(v.pct);
        return f ? `${v.whole === 0 ? "" : `${v.whole} `}${f} ${NOTATION_KINDS[v.kind].big}` : "keiner";
      }),
    ],
    [
      { id: "euro", text: "Stelle 2,50 € ein. Das sind 2 ½ €.", check: (v) => v.kind === 0 && v.whole === 2 && v.pct === 50 },
      { id: "kilo", text: "Stelle 1,250 kg ein. Das sind 1 ¼ kg.", check: (v) => v.kind === 2 && v.whole === 1 && v.pct === 25 },
      { id: "meter", text: "Stelle 3,75 m ein. Das sind 3 ¾ m.", check: (v) => v.kind === 1 && v.whole === 3 && v.pct === 75 },
    ],
  ),
  exercises: [
    {
      id: "komma-kleine-einheit",
      make: (rng, level) => {
        if (level === 2) {
          // Nobody writes "6,4 €", so the bonus leaves money out.
          const kind = rng.pick(NOTATION_KINDS.slice(1)), whole = rng.int(1, 19);
          // "1,7 kg" and "1 kg 70 g" look alike: one place after the comma says nothing about the small unit.
          const tenth = rng.int(1, 9), first = (kind.base / 10) * tenth;
          const second = kind.base === 100 ? tenth : tenth * rng.pick([1, 10]);
          return task(
            level,
            "",
            `Ein Zettel nennt ${whole},${tenth} ${kind.big}, ein anderer ${whole} ${kind.big} ${second} ${kind.small}. Um wie viel ist die erste Angabe größer? Antworte in ${kind.small}.`,
            [num("Unterschied:", first - second, kind.small, 0, { slips: [{ value: 0, hint: `Die Angaben sehen nur ähnlich aus. Fülle ${whole},${tenth} zuerst mit Nullen auf.` }] })],
            `Fülle ${whole},${tenth} mit Nullen auf: ${kind.digits === 2 ? "zwei" : "drei"} Stellen nach dem Komma. Dann siehst du, wie viele ${kind.small} hinter dem Komma stehen.`,
            `${whole},${tenth} ${kind.big} = ${whole},${String(tenth).padEnd(kind.digits, "0")} ${kind.big} = ${whole} ${kind.big} ${first} ${kind.small}. ${first} ${kind.small} − ${second} ${kind.small} = ${first - second} ${kind.small}.`,
            `Sie ist um ${first - second} ${kind.small} größer.`,
            { first, second },
          );
        }
        const kind = rng.pick(NOTATION_KINDS);
        const whole = rng.int(1, 19);
        const part = kind.base === 100 ? rng.int(1, 99) : rng.int(1, 999);
        const value = whole * kind.base + part;
        const comma = (value / kind.base).toFixed(kind.digits).replace(".", ",");
        return task(
          level,
          `Wie viel sind ${comma} ${kind.big} umgerechnet in ${kind.small}?`,
          "",
          [num("Ergebnis:", value, kind.small, 0, { slips: [{ value: whole * kind.base + Number(String(part).padEnd(kind.digits, "0")), hint: "Achte auf die Nullen direkt hinter dem Komma." }] })],
          `1 ${kind.big} = ${n0(kind.base)} ${kind.small}`,
          `${comma} ${kind.big} = ${whole} ${kind.big} ${part} ${kind.small}.`,
          `${n0(value)} ${kind.small}`,
          { value },
        );
      },
    },
    {
      id: "alltagsbruch",
      make: (rng, level) => {
        const items = [
          ["½ h", 30, "min"],
          ["¼ h", 15, "min"],
          ["¾ h", 45, "min"],
          ["½ kg", 500, "g"],
          ["¼ kg", 250, "g"],
          ["¾ kg", 750, "g"],
          ["½ l", 500, "ml"],
          ["¼ l", 250, "ml"],
          ["¾ km", 750, "m"],
        ] as const;
        const [text, value, unit] = rng.pick(items);
        const base = unit === "min" ? 60 : 1000;
        const count = rng.int(2, 5);
        return task(
          level,
          `Wandle um: Wie viele ${unit} sind genau ${text}?`,
          `Du brauchst ${count}-mal ${text}. Wie viel ist das zusammen in ${unit}?`,
          [num("Ergebnis:", level === 1 ? value : count * value, unit, 0)],
          "½ ist die Hälfte, ¼ ist ein Viertel, ¾ sind drei Viertel.",
          level === 1 ? `1 ${text.slice(2)} = ${n0(base)} ${unit}. ${n0(base)} : ${text[0] === "½" ? 2 : 4}${text[0] === "¾" ? " · 3" : ""} = ${value}.` : `${text} = ${value} ${unit}, dann ${count} · ${value} ${unit}.`,
          `${n0(level === 1 ? value : count * value)} ${unit}`,
          { count },
        );
      },
    },
  ],
});

const massstab = L(5, {
  id: "gr-5-massstab",
  title: "4.5 Der Maßstab",
  subtitle: "Vergrößern und Verkleinern auf Karten und Plänen",
  whyItMatters:
    "Eine Karte passt in die Tasche, weil alles darauf gleich stark verkleinert ist. Der Maßstab sagt dir, wie stark.",
  explanationHtml: `<p>Der <strong>Maßstab</strong> vergleicht eine Länge im Bild mit der Länge in Wirklichkeit. <strong>1 : 100</strong> bedeutet: 1 cm im Bild sind 100 cm in Wirklichkeit. Das ist eine <strong>Verkleinerung</strong>. <strong>5 : 1</strong> bedeutet: 5 cm im Bild sind 1 cm in Wirklichkeit. Das ist eine <strong>Vergrößerung</strong>.</p><p><strong>Rechnen:</strong> Von der Karte in die Wirklichkeit multiplizierst du mit der Maßstabszahl, umgekehrt dividierst du. Rechne das Ergebnis in eine passende Einheit um. Zum Bestimmen des Maßstabs bringst du beide Längen in dieselbe Einheit.</p><div class="example">Karte 1 : 25.000. 4 cm auf der Karte sind 4 · 25.000 cm = 100.000 cm = 1 km. Ein 6 m langes Zimmer wird im Maßstab 1 : 100 zu 600 cm : 100 = 6 cm. Ein Foto zeigt 5 mm große Ameisen 25 mm groß: 25 : 5 = 5, also Maßstab 5 : 1.</div><div class="merke"><strong>Merke:</strong> Bild : Wirklichkeit, in gleicher Einheit. 1 : 100 heißt „hundertmal so klein“.</div>`,
  formulas: [
    { name: "Wirklichkeit", html: "Länge in Wirklichkeit = Länge im Bild · Maßstabszahl", quantities: "Bei 1 : n" },
    { name: "Bild", html: "Länge im Bild = Länge in Wirklichkeit : Maßstabszahl", quantities: "Beide Längen in derselben Einheit" },
  ],
  quiz: {
    question: "Maßstab 1 : 50. Wie lang ist eine 3 cm lange Linie in Wirklichkeit?",
    options: ["150 cm", "53 cm", "3 cm"],
    correctIndex: 0,
    explanation: "3 cm · 50 = 150 cm = 1,50 m.",
  },
  lab: lab(
    "scale",
    "Bild und Wirklichkeit",
    "Wähle den Maßstab und ziehe die Länge im Bild. Vergleiche, wie lang das in Wirklichkeit ist.",
    [c("scale", "Maßstab", SCALES.map((s) => s.label)), r("b", "Länge im Bild", 1, 20, 3, 1, "cm")],
    [
      o("real", "In Wirklichkeit", (v) => lengthText(v.b * SCALES[v.scale].factor)),
      o("art", "Art", (v) => (SCALES[v.scale].factor < 1 ? "Vergrößerung" : "Verkleinerung")),
    ],
    [
      { id: "plan", text: "Im Maßstab 1 : 100 sollen 5 cm im Bild 5 m in Wirklichkeit sein.", check: (v) => v.scale === 1 && v.b === 5 },
      { id: "karte", text: "Finde auf der Karte 1 : 25.000 die Länge für 1 km.", check: (v) => v.scale === 2 && v.b === 4 },
      { id: "lupe", text: "Stelle die Vergrößerung 5 : 1 ein, sodass 2 cm in Wirklichkeit entstehen.", check: (v) => v.scale === 3 && v.b === 10 },
    ],
  ),
  exercises: [
    {
      id: "karte-wirklichkeit",
      make: (rng, level) => {
        if (level === 1) {
          const scaleValue = rng.pick([100, 200, 500]);
          const b = rng.int(2, 12);
          const metres = (b * scaleValue) / 100;
          return task(
            level,
            `Maßstab 1 : ${n0(scaleValue)}. Eine Strecke ist im Plan ${b} cm lang. Wie lang ist sie in Wirklichkeit, in Metern?`,
            "",
            [num("Länge:", metres, "m", 0, { slips: [{ value: b * scaleValue, hint: "Das ist die Länge in Zentimetern. Rechne noch in Meter um." }] })],
            "Länge im Bild · Maßstabszahl, dann in m umrechnen",
            `${b} cm · ${n0(scaleValue)} = ${n0(b * scaleValue)} cm = ${n0(metres)} m.`,
            `${n0(metres)} m`,
            { b, scaleValue },
          );
        }
        // The same way on a second map; the larger number belongs to the smaller picture.
        const [from, to] = rng.pick([[25000, 50000], [25000, 100000], [50000, 100000], [50000, 25000], [100000, 25000], [100000, 50000]] as const);
        const times = Math.max(from, to) / Math.min(from, to), smaller = to > from;
        const short = rng.int(2, 6), b = smaller ? short * times : short, value = smaller ? short : short * times;
        return task(
          level,
          "",
          `Auf einer Wanderkarte im Maßstab 1 : ${n0(from)} ist ein Weg ${b} cm lang. Wie lang ist derselbe Weg auf einer Karte im Maßstab 1 : ${n0(to)}?`,
          [num("Länge:", value, "cm", 0, { slips: [
            ...(smaller || b % times === 0 ? [{ value: smaller ? b * times : b / times, hint: `Andersherum: Im Maßstab 1 : ${n0(to)} ist alles ${smaller ? "kleiner" : "größer"} gezeichnet als im Maßstab 1 : ${n0(from)}.` }] : []),
            { value: b, hint: "So lang ist der Weg auf der ersten Karte. Die zweite hat einen anderen Maßstab." },
          ] })],
          "Der Weg in Wirklichkeit bleibt gleich. Auf welcher Karte ist 1 cm in Wirklichkeit länger?",
          `In Wirklichkeit: ${b} cm · ${n0(from)} = ${n0(b * from)} cm. Auf der zweiten Karte: ${n0(b * from)} cm : ${n0(to)} = ${value} cm.`,
          `Der Weg ist dort ${value} cm lang.`,
          { b, from, to },
        );
      },
    },
    {
      id: "massstab-zeichnen",
      make: (rng, level) => {
        if (level === 2) {
          // The sheet is 28 cm by 20 cm. The next larger picture would not fit, sometimes only in its width.
          const factors = [50, 100, 200], index = rng.int(0, 2), unit = factors[index] / 100;
          const narrow = index > 0 && rng.pick([true, false]);
          const lengthCm = narrow ? rng.int(12, 14) : rng.int(index ? 15 : 12, 28), widthCm = narrow ? 11 : rng.int(5, 10);
          const step = unit < 1 ? 2 : 1;
          const long = Math.floor(lengthCm / step) * step * unit, wide = Math.floor(widthCm / step) * step * unit;
          const drawn = long / unit, larger = factors[index - 1];
          const name = (factor: number) => `1 : ${factor}`;
          return task(
            level,
            "",
            `Ein rechteckiger Garten ist ${long} m lang und ${wide} m breit. Du zeichnest ihn auf ein Blatt, das 28 cm lang und 20 cm breit ist. Welcher Maßstab passt und gibt das größte Bild, und wie lang wird darin die lange Seite?`,
            [
              pick("Maßstab:", factors.map(name), index),
              num("Lange Seite:", drawn, "cm", 0, { slips: [
                ...(index ? [{ value: 2 * drawn, hint: `So lang wäre die Linie im Maßstab ${name(larger)}. Dafür ist das Blatt zu klein.` }] : []),
                ...(index < 2 && drawn % 2 === 0 ? [{ value: drawn / 2, hint: "Das passt auf das Blatt. Es geht aber noch ein größeres Bild." }] : []),
              ] }),
            ],
            "Probiere die Maßstäbe der Reihe nach aus. Passen beide Seiten auf das Blatt?",
            `${index ? `Im Maßstab ${name(larger)} wäre das Bild ${2 * drawn} cm lang und ${(2 * wide) / unit} cm breit, das passt nicht. ` : ""}Im Maßstab ${name(factors[index])} sind es ${n0(long * 100)} cm : ${factors[index]} = ${drawn} cm und ${n0(wide * 100)} cm : ${factors[index]} = ${wide / unit} cm.${index < 2 ? " Das passt. Im nächsten Maßstab wird das Bild kleiner." : " Das passt."}`,
            `Maßstab ${name(factors[index])}, die lange Seite wird ${drawn} cm lang.`,
            { long, wide },
          );
        }
        const factor = rng.pick([50, 100, 200]);
        // Whole centimetres: dividing by decimals comes in grade 6.
        const lengthM = rng.int(2, 6) * 2;
        const lengthCm = (lengthM * 100) / factor;
        return task(
          level,
          `Ein Zimmer ist ${lengthM} m lang. Du zeichnest es im Maßstab 1 : ${factor}. Wie lang wird die Linie im Heft?`,
          "",
          [num("Linie:", lengthCm, "cm", 0, { slips: [{ value: lengthM, hint: "Das ist die Länge in Metern. Rechne erst in Zentimeter um und teile durch die Maßstabszahl." }] })],
          "In Zentimeter umrechnen, dann durch die Maßstabszahl teilen.",
          `${lengthM} m = ${n0(lengthM * 100)} cm. ${n0(lengthM * 100)} cm : ${factor} = ${n0(lengthCm)} cm.`,
          `${n0(lengthCm)} cm`,
          { lengthM, factor },
        );
      },
    },
    {
      id: "massstab-bestimmen",
      make: (rng, level) => {
        // A cupboard stands 1,50 m to 2,50 m tall and its height fits the scale.
        const [height, factor] = rng.pick([[160, 10], [180, 10], [200, 10], [160, 20], [180, 20], [200, 20], [220, 20], [150, 50], [200, 50], [250, 50], [200, 100]] as const);
        const b = height / factor;
        if (level === 1)
          return task(
            level,
            `Ein Schrank ist ${height} cm hoch. Im Plan ist er ${b} cm hoch. Welcher Maßstab ist das? Gib die Zahl n von 1 : n an.`,
            "",
            [num("n =", factor, "", 0)],
            "Wirklichkeit : Bild",
            `${height} : ${b} = ${factor}.`,
            `Maßstab 1 : ${factor}`,
            { b, factor },
          );
        const ant = rng.int(2, 9);
        const zoom = rng.pick([2, 3, 4, 5, 10]);
        return task(
          level,
          "",
          `Ein Käfer ist ${ant} mm lang. Im Biologiebuch ist er ${ant * zoom} mm lang abgebildet. Ist das eine Vergrößerung? Gib die Zahl n von n : 1 an.`,
          [pick("Art:", ["Vergrößerung", "Verkleinerung"], 0), num("n =", zoom, "", 0)],
          "Bild größer als Wirklichkeit: Vergrößerung.",
          `${ant * zoom} : ${ant} = ${zoom}.`,
          `Vergrößerung im Maßstab ${zoom} : 1`,
          { ant, zoom },
        );
      },
    },
  ],
});

const dreisatz = L(6, {
  id: "gr-6-dreisatz",
  title: "4.6 Der Dreisatz",
  subtitle: "Über die Einheit zur fehlenden Größe",
  whyItMatters:
    "5 Hefte kosten 4 €. Was kosten 8? Mit dem Dreisatz löst du solche Aufgaben immer mit denselben drei Schritten.",
  explanationHtml: `<p>Der <strong>Dreisatz</strong> hilft, wenn zur doppelten Menge der doppelte Preis gehört, zur dreifachen Menge der dreifache und so weiter. Du gehst in drei Sätzen vor:</p><p><strong>1. Satz:</strong> Was gegeben ist. <strong>2. Satz:</strong> Was gilt für 1 Stück? Du dividierst. <strong>3. Satz:</strong> Was gilt für die gesuchte Anzahl? Du multiplizierst. Beide Seiten bekommen die gleiche Rechnung.</p><p>Prüfe vorher: Passt der Dreisatz überhaupt? Beim Alter nicht: Wer doppelt so alt ist, ist nicht doppelt so groß.</p><div class="example">4 Hefte kosten 12 €. 1 Heft kostet 12 € : 4 = 3 €. 7 Hefte kosten 7 · 3 € = 21 €.</div><div class="merke"><strong>Merke:</strong> Erst durch die gegebene Anzahl, dann mal die gesuchte Anzahl.</div>`,
  formulas: [
    { name: "Dreisatz", html: "n Stück → Preis; 1 Stück → Preis : n; t Stück → (Preis : n) · t", quantities: "n gegebene, t gesuchte Anzahl" },
  ],
  quiz: {
    question: "6 Brötchen kosten 3 €. Was kosten 10 Brötchen?",
    options: ["5 €", "6 €", "30 €"],
    correctIndex: 0,
    explanation: "1 Brötchen kostet 3 € : 6 = 50 ct. 10 · 50 ct = 500 ct = 5 €.",
  },
  lab: lab(
    "dreisatz",
    "Drei Zeilen",
    "Stelle die gegebene Anzahl, den Stückpreis und die gesuchte Anzahl ein. Beide Seiten rechnen immer gleich.",
    [r("n", "Gegebene Anzahl", 1, 12, 2), r("p", "Preis pro Stück", 1, 20, 2, 1, "€"), r("t", "Gesuchte Anzahl", 1, 20, 3)],
    [
      o("gegeben", "Gegeben", (v) => `${v.n} Stück kosten ${v.n * v.p} €`),
      o("eins", "1 Stück", (v) => `${v.p} €`),
      o("gesucht", "Gesucht", (v) => `${v.t} Stück kosten ${v.t * v.p} €`),
    ],
    [
      { id: "beispiel", text: "Stelle das Beispiel ein: 4 Hefte kosten 12 €, gesucht sind 7 Hefte.", check: (v) => v.n === 4 && v.p === 3 && v.t === 7 },
      { id: "einheit", text: "Stelle 5 Stück für 40 € ein. Gesucht ist genau 1 Stück.", check: (v) => v.n === 5 && v.p === 8 && v.t === 1 },
      { id: "gross", text: "Finde Werte, sodass für 12 gesuchte Stück genau 180 € herauskommen.", check: (v) => v.t === 12 && v.p === 15 },
    ],
  ),
  exercises: [
    {
      id: "preis",
      make: (rng, level) => {
        if (level === 2) {
          const n = rng.int(3, 8), each = rng.int(7, 19) * 5, euro = rng.int(3, 9);
          const count = Math.floor((euro * 100) / each), rest = euro * 100 - count * each;
          return task(
            level,
            "",
            `${n} Hefte kosten zusammen ${n * each} ct. Lena hat ${euro} €. Wie viele Hefte kann sie höchstens kaufen, und wie viel Cent behält sie übrig?`,
            [num("Hefte:", count, "", 0, { slips: [{ value: count + 1, hint: `Dafür reicht das Geld nicht: ${count + 1} Hefte kosten ${n0((count + 1) * each)} ct.` }] }), num("Übrig:", rest, "ct", 0)],
            "Rechne zuerst den Preis für ein Heft aus. Schreibe dann auch Lenas Geld in Cent.",
            `1 Heft: ${n * each} ct : ${n} = ${each} ct. ${count} Hefte kosten ${n0(count * each)} ct. ${euro * 100} ct − ${n0(count * each)} ct = ${rest} ct.`,
            `Lena kann ${count} Hefte kaufen und behält ${rest} ct.`,
            { n, each, euro },
          );
        }
        const n = rng.int(2, 9), unit = rng.int(2, 9);
        const wanted = rng.int(2, 15);
        const t = wanted === n ? n + 1 : wanted;
        const total = n * unit;
        return task(
          level,
          `${n} Bücher kosten ${total} €. Was kosten ${t} Bücher?`,
          "",
          [num("Preis:", t * unit, "€", 0, { slips: [{ value: total * t, hint: `Du hast vergessen, zuerst durch ${n} zu teilen.` }] })],
          `Zuerst durch ${n}, dann mal ${t}`,
          `1 Stück: ${n0(total)} : ${n} = ${unit}. ${t} Stück: ${t} · ${unit} = ${n0(t * unit)}.`,
          `${t} Stück kosten ${n0(t * unit)} €.`,
          { n, unit, t },
        );
      },
    },
    {
      id: "strecke",
      make: (rng, level) => {
        const h = rng.int(2, 6), perHour = rng.int(2, 9) * 10, wanted = rng.int(2, 9);
        const t = wanted === h ? h + 1 : wanted;
        if (level === 1)
          return task(
            level,
            `Ein Auto fährt gleichmäßig und schafft in ${h} Stunden ${h * perHour} km. Wie weit kommt es in ${t} Stunden?`,
            "",
            [num("Strecke:", t * perHour, "km", 0)],
            "Erst eine Stunde, dann die gesuchte Zeit",
            `${h * perHour} km : ${h} = ${perHour} km. ${t} · ${perHour} km = ${t * perHour} km.`,
            `${t * perHour} km`,
            { h, perHour, t },
          );
        if (rng.int(0, 2) === 0) {
          const age = rng.int(4, 6), size = 80 + 6 * age;
          return task(
            level,
            "",
            `Mit ${age} Jahren ist Jonas ${size} cm groß. Kannst du mit dem Dreisatz ausrechnen, wie groß er mit ${2 * age} Jahren ist? Wie groß wäre das Doppelte?`,
            [pick("Dreisatz passt:", ["ja, doppeltes Alter heißt doppelte Größe", "nein, Kinder wachsen nicht gleichmäßig weiter"], 1), num("Das Doppelte:", 2 * size, "cm", 0)],
            "Der Dreisatz passt nur, wenn zum Doppelten immer das Doppelte gehört.",
            `2 · ${size} cm = ${2 * size} cm: So groß ist kein Kind mit ${2 * age} Jahren.`,
            `Nein, der Dreisatz passt nicht. Das Doppelte wäre ${2 * size} cm.`,
            { age, size },
          );
        }
        const pages = rng.int(3, 8), minutes = rng.int(2, 6), target = rng.int(10, 40);
        return task(
          level,
          "",
          `Ein Drucker druckt ${pages} Seiten in ${pages * minutes} Sekunden. Wie lange braucht er für ${target} Seiten? Passt hier der Dreisatz? Antworte in Sekunden.`,
          [pick("Dreisatz passt:", ["ja, doppelt so viele Seiten brauchen doppelt so lange", "nein, das lässt sich nicht berechnen"], 0), num("Dauer:", target * minutes, "s", 0)],
          "1 Seite zuerst, dann die gesuchte Anzahl",
          `Jede Seite dauert gleich lang, deshalb passt der Dreisatz. 1 Seite: ${pages * minutes} s : ${pages} = ${minutes} s. ${target} Seiten: ${target} · ${minutes} s.`,
          `Ja, der Dreisatz passt. Der Drucker braucht ${target * minutes} s.`,
          { pages, minutes, target },
        );
      },
    },
  ],
});

const sachaufgaben = L(7, {
  id: "gr-7-sachaufgaben",
  title: "4.7 Sachaufgaben mit Größen",
  subtitle: "Informationen aus Texten, Bildern und Tabellen nutzen",
  whyItMatters:
    "Im echten Leben stehen die Zahlen nicht fertig in einer Aufgabe. Du musst sie selbst finden, auswählen und ordnen.",
  explanationHtml: `<p>Bei Sachaufgaben aus dem Alltag musst du die <strong>wichtigen Angaben selbst heraussuchen</strong>: aus einem Text, einem Bild, einem Fahrplan oder einer Preistabelle. Manche Angaben brauchst du nicht, andere musst du dir überlegen.</p><p><strong>Mathematisch modellieren</strong> heißt: Du übersetzt die Situation in eine Rechnung, rechnest und prüfst, ob das Ergebnis zur Sache passt. Oft muss am Ende sinnvoll <strong>gerundet</strong> werden: Packungen gibt es nur ganz.</p><div class="example">25 Kinder essen je 2 Brötchen. Brötchen gibt es zu je 10 Stück. Bedarf: 25 · 2 = 50. Das sind genau 5 Packungen. Bei 26 Kindern wären es 52 Brötchen, also 6 Packungen, und 8 Brötchen bleiben übrig.</div><div class="merke"><strong>Merke:</strong> Angaben auswählen, Einheiten angleichen, rechnen, Ergebnis zur Sache prüfen. Oft wird aufgerundet.</div>`,
  formulas: [
    { name: "Vorgehen", html: "auswählen → angleichen → rechnen → prüfen", quantities: "Die Einheiten müssen zusammenpassen." },
  ],
  quiz: {
    question: "Du brauchst 34 Eier. Eier gibt es zu je 6 Stück. Wie viele Packungen kaufst du?",
    options: ["6", "5", "7"],
    correctIndex: 0,
    explanation: "34 : 6 = 5 Rest 4. Für die restlichen 4 Eier brauchst du eine weitere Packung.",
  },
  lab: lab(
    "shopping",
    "Einkauf für das Klassenfest",
    "Stelle die Zahl der Kinder, die Brötchen pro Kind und die Packungsgröße ein. Du siehst Packungen und Rest.",
    [r("k", "Kinder", 2, 30, 10), r("s", "Brötchen pro Kind", 1, 4, 1), c("pack", "Packung", PACK_SIZES.map((p) => `${p} Stück`))],
    [
      o("bedarf", "Bedarf", (v) => v.k * v.s),
      o("packungen", "Packungen", (v) => Math.ceil((v.k * v.s) / PACK_SIZES[v.pack])),
      o("rest", "Übrig", (v) => Math.ceil((v.k * v.s) / PACK_SIZES[v.pack]) * PACK_SIZES[v.pack] - v.k * v.s),
    ],
    [
      { id: "aufgehen", text: "Achterpackungen, mehr als 20 Brötchen: Es soll nichts übrig bleiben.", check: (v) => v.pack === 1 && v.k * v.s > 20 && (v.k * v.s) % 8 === 0 },
      { id: "fuenf", text: "Stelle das Beispiel ein: 25 Kinder, 2 Brötchen, Zehnerpackung.", check: (v) => v.k === 25 && v.s === 2 && v.pack === 2 },
      { id: "rest", text: "Erreiche, dass mit Zehnerpackungen genau 7 Brötchen übrig bleiben.", check: (v) => v.pack === 2 && (10 - ((v.k * v.s) % 10)) % 10 === 7 },
    ],
  ),
  exercises: [
    {
      id: "packungen",
      make: (rng, level) => {
        if (level === 2) {
          const size = rng.pick([6, 8, 10, 12]), each = rng.int(2, 3);
          const kids = rng.pick(Array.from({ length: 19 }, (_, i) => 14 + i).filter((n) => (n * each) % size));
          const need = kids * each, packs = Math.ceil(need / size), left = packs * size - need;
          return task(
            level,
            "",
            `${kids} Kinder bekommen je ${each} Müsliriegel. Riegel gibt es nur in Packungen zu ${size} Stück. Ihr kauft so wenige Packungen wie möglich. Wie viele Riegel bleiben übrig?`,
            [num("Übrig:", left, "", 0, { slips: [{ value: need % size, hint: "So viele Riegel braucht ihr noch aus der letzten Packung. Gefragt ist, was darin übrig bleibt." }, { value: packs, hint: "So viele Packungen kauft ihr. Wie viele Riegel sind darin?" }] })],
            "Wie viele Riegel braucht ihr, und wie viele sind in den gekauften Packungen? Packungen gibt es nur ganz.",
            `${kids} · ${each} = ${need} Riegel. ${need} : ${size} ergibt ${packs - 1} Rest ${need % size}, also ${packs} Packungen. ${packs} · ${size} = ${packs * size}. ${packs * size} − ${need} = ${left}.`,
            `Es ${left === 1 ? "bleibt 1 Riegel" : `bleiben ${left} Riegel`} übrig.`,
            { kids, each, size },
          );
        }
        const kids = rng.int(14, 32), each = rng.int(1, 3), size = rng.pick([6, 8, 10, 12]);
        const need = kids * each;
        const packs = Math.ceil(need / size);
        return task(
          level,
          `${kids} Kinder bekommen je ${each} Müsliriegel. Riegel gibt es in Packungen zu ${size} Stück. Wie viele Packungen braucht ihr?`,
          "",
          [num("Packungen:", packs, "", 0, { slips: need % size ? [{ value: Math.floor(need / size), hint: "Dann reichen die Riegel nicht. Hier musst du aufrunden." }] : [] })],
          "Bedarf : Packungsgröße, dann aufrunden",
          `${kids} · ${each} = ${need}. ${need} : ${size} = ${Math.floor(need / size)}${need % size ? ` Rest ${need % size}, also ${packs} Packungen` : ""}.`,
          `${packs} Packungen`,
          { kids, each, size },
        );
      },
    },
    {
      id: "tabelle",
      make: (rng, level) => {
        if (level === 2) {
          const adult = rng.int(6, 14), child = rng.int(2, 5), adults = rng.int(2, 3), kids = rng.int(3, 9);
          const total = adults * adult + kids * child;
          return task(
            level,
            "",
            `Preise im Schwimmbad: Erwachsene ${adult} €, Kinder ${child} €, Bademantel 8 €. Eine Gruppe mit ${adults} Erwachsenen zahlt zusammen ${total} € Eintritt. Wie viele Kinder sind dabei?`,
            [num("Kinder:", kids, "", 0, { slips: [{ value: kids * child, hint: `So viele Euro zahlen die Kinder zusammen. Ein Kind zahlt ${child} €.` }, { value: Math.floor(total / child), hint: "In dem Betrag steckt auch der Eintritt der Erwachsenen. Ziehe ihn vorher ab." }] })],
            "Wie viel zahlen die Erwachsenen? Der Rest ist der Eintritt der Kinder.",
            `${adults} · ${adult} = ${adults * adult}. ${total} − ${adults * adult} = ${kids * child}. ${kids * child} : ${child} = ${kids}.`,
            `Es sind ${kids} Kinder dabei.`,
            { adult, child, adults, total },
          );
        }
        const adult = rng.int(6, 14), child = rng.int(2, 5), adults = rng.int(1, 3), kids = rng.int(2, 5);
        const cost = adults * adult + kids * child;
        const grownUps = `${adults} ${adults === 1 ? "Erwachsener" : "Erwachsene"}`;
        return task(
          level,
          `Preise im Schwimmbad: Erwachsene ${adult} €, Kinder ${child} €, Parken 2 €. Wie viel zahlen ${grownUps} und ${kids} Kinder für den Eintritt? Parken zählt nicht.`,
          "",
          [num("Eintritt:", cost, "€", 0)],
          "Nimm nur die Angaben, die du wirklich brauchst.",
          `${adults} · ${adult} + ${kids} · ${child} = ${cost}.`,
          `${cost} €`,
          { adult, child },
        );
      },
    },
  ],
});

export const STAGE_GROESSEN = makeStage(
  4,
  "Maßeinheiten, Umrechnen, Maßstab, Dreisatz und Sachaufgaben",
  "#d97706",
  "⚖️",
  [masszahl, laengeMasse, geldZeit, schreibweisen, massstab, dreisatz, sachaufgaben],
);
