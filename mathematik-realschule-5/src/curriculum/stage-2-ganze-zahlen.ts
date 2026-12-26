import { fmt, paren } from "../exercises/format";
import { intTermSteps } from "../lab/data";
import { numberField as num, choiceField as pick } from "./helpers";
import {
  keep,
  lab,
  range as r,
  choice as c,
  output as o,
  makeLesson,
  makeStage,
  task,
} from "./builders";

const n0 = (value: number) => fmt(value, 0);
const p0 = (value: number) => paren(value, 0);
const L = (step: number, content: Parameters<typeof makeLesson>[3]) =>
  makeLesson(2, step, null, content);

const negativeZahlen = L(1, {
  id: "gz-1-negative-zahlen",
  title: "2.1 Warum negative Zahlen?",
  subtitle: "Temperatur, Kontostand und Stockwerke",
  whyItMatters:
    "3 − 5 hat in den natürlichen Zahlen keine Lösung. Trotzdem kann es morgens 3 °C haben und abends 5 Grad kälter sein.",
  explanationHtml: `<p>Mit natürlichen Zahlen kannst du nicht jede Subtraktion ausführen: 3 − 5 geht nicht. Darum <strong>erweitern</strong> wir den Zahlenbereich um die <strong>negativen Zahlen</strong> −1, −2, −3, … Zusammen mit der 0 und den positiven Zahlen ergeben sie die <strong>ganzen Zahlen</strong> ℤ = {…; −2; −1; 0; 1; 2; …}.</p><p>Negative Zahlen beschreiben alles, was unter einem Nullpunkt liegt: Temperaturen unter 0 °C, Schulden auf dem Konto, Stockwerke unter dem Erdgeschoss, Orte unter dem Meeresspiegel, die Tordifferenz einer Mannschaft.</p><div class="example">Morgens 3 °C, bis zum Abend 5 Grad kälter: 3 − 5 = −2. Abends sind es −2 °C. Wer 20 € auf dem Konto hat und 50 € abhebt, steht bei −30 €.</div><div class="merke"><strong>Merke:</strong> Ganze Zahlen reichen in beide Richtungen ohne Ende. Die 0 selbst ist weder positiv noch negativ.</div>`,
  formulas: [
    { name: "Ganze Zahlen", html: "ℤ = {…; −2; −1; 0; 1; 2; …}", quantities: "ℕ ist ein Teil davon." },
  ],
  quiz: {
    question: "Warum reichen die natürlichen Zahlen nicht aus?",
    options: [
      "Weil zum Beispiel 3 − 5 keine natürliche Zahl ergibt.",
      "Weil es nur endlich viele natürliche Zahlen gibt.",
      "Weil man natürliche Zahlen nicht addieren kann.",
    ],
    correctIndex: 0,
    explanation: "Das Ergebnis −2 liegt außerhalb von ℕ. Mit den ganzen Zahlen geht jede Subtraktion auf.",
  },
  lab: lab(
    "thermometer",
    "Unter der Null",
    "Wähle eine Situation und ziehe den Wert. Du siehst, wann die Zahl negativ wird.",
    [c("ctx", "Situation", ["Temperatur", "Kontostand", "Stockwerk"]), r("t", "Wert", -20, 30, 5)],
    [
      o("art", "Art der Zahl", (v) => (v.t < 0 ? "negativ" : v.t > 0 ? "positiv" : "weder noch")),
      o("satz", "Bedeutung", (v) => {
        if (v.ctx === 0) return v.t < 0 ? `${-v.t} Grad unter dem Gefrierpunkt` : `${v.t} Grad über dem Gefrierpunkt`;
        if (v.ctx === 1) return v.t < 0 ? `${-v.t} € Schulden` : `${v.t} € Guthaben`;
        return v.t < 0 ? `${-v.t}. Untergeschoss` : v.t === 0 ? "Erdgeschoss" : `${v.t}. Obergeschoss`;
      }),
    ],
    [
      { id: "frost", text: "Stelle starken Frost ein: −12 °C.", check: (v) => v.ctx === 0 && v.t === -12 },
      { id: "schulden", text: "Stelle 20 € Schulden ein.", check: (v) => v.ctx === 1 && v.t === -20 },
      { id: "keller", text: "Fahre mit dem Aufzug in das 3. Untergeschoss.", check: (v) => v.ctx === 2 && v.t === -3 },
    ],
  ),
  exercises: [
    {
      id: "temperatur",
      make: (rng, level) => {
        if (level === 2) {
          // Asks for the change between two states on both sides of 0.
          const deep = rng.int(2, 12), high = rng.int(2, 9), warmer = rng.pick([true, false]);
          const change = deep + high;
          return task(
            level,
            "",
            warmer
              ? `In der Nacht waren es −${deep} °C, am Mittag sind es ${high} °C. Um wie viel Grad ist es wärmer geworden?`
              : `Am Mittag waren es ${high} °C, in der Nacht sind es −${deep} °C. Um wie viel Grad ist es kälter geworden?`,
            [num("Unterschied:", change, "Grad", 0, { slips: [{ value: Math.abs(deep - high), hint: "Zwischen den beiden Temperaturen liegt die 0. Gehe erst bis zur 0 und dann weiter." }] })],
            "Zeichne ein Thermometer mit beiden Temperaturen. Wie viele Grad sind es bis zur 0, und wie viele danach?",
            `Von −${deep} °C bis 0 °C sind es ${deep} Grad, von 0 °C bis ${high} °C sind es ${high} Grad. ${deep} + ${high} = ${change}.`,
            `Es ist um ${change} Grad ${warmer ? "wärmer" : "kälter"} geworden.`,
            { deep, high },
          );
        }
        const start = rng.int(1, 9), drop = start + rng.int(1, 9);
        const end = start - drop;
        return task(
          level,
          `Am Morgen zeigt das Thermometer ${start} °C. Bis zum Abend wird es ${drop} Grad kälter. Wie warm ist es dann?`,
          "",
          [num("Temperatur:", end, "°C", 0, { slips: [{ value: -end, hint: "Das Ergebnis liegt unter null. Vergiss das Minuszeichen nicht." }] })],
          `Rechne ${start} − ${drop}.`,
          `Bis 0 °C ${start === 1 ? "ist es" : "sind es"} ${start} Grad. Dann ${drop - start === 1 ? "fehlt" : "fehlen"} noch ${drop - start} Grad.`,
          `Es sind ${n0(end)} °C.`,
          { start, drop },
        );
      },
    },
    {
      id: "situation",
      make: (rng, level) => {
        const amount = rng.int(5, 90);
        const items = [
          [`${amount} € Schulden`, -amount],
          [`${amount} € Guthaben`, amount],
          [`${amount} m unter dem Meeresspiegel`, -amount],
          [`${amount} m über dem Meeresspiegel`, amount],
        ] as const;
        const [label, value] = rng.pick(items);
        if (level === 1)
          return task(
            level,
            `Schreibe „${label}“ als ganze Zahl.`,
            "",
            [num("Zahl:", value, "", 0, { slips: [{ value: -value, hint: "Prüfe das Vorzeichen: Liegt der Wert über oder unter der Null?" }] })],
            "Unter der Null: negativ. Über der Null: positiv.",
            `„${label}“ liegt ${value < 0 ? "unter" : "über"} dem Nullpunkt.`,
            `Die Zahl ist ${n0(value)}.`,
            { value },
          );
        const pay = amount + rng.int(5, 60);
        return task(
          level,
          "",
          `Auf dem Konto von Lena sind ${amount} €. Sie bezahlt ein Rad für ${pay} €. Wie sieht der Kontostand danach aus?`,
          [num("Kontostand:", amount - pay, "€", 0, { slips: [{ value: pay - amount, hint: "Dann hätte Lena Guthaben. Sie hat aber mehr ausgegeben, als da war." }] })],
          "Mehr ausgegeben als da war: negativer Kontostand.",
          `${amount} − ${pay} = ${n0(amount - pay)}.`,
          `Der Kontostand ist ${n0(amount - pay)} €.`,
          { amount, pay },
        );
      },
    },
  ],
});

const begriffe = L(2, {
  id: "gz-2-begriffe",
  title: "2.2 Vorzeichen, Gegenzahl und Betrag",
  subtitle: "Die Fachbegriffe der ganzen Zahlen",
  whyItMatters:
    "Diese Begriffe brauchst du für alle Rechenregeln der nächsten Lektionen.",
  explanationHtml: `<p>Das <strong>Vorzeichen</strong> sagt, auf welcher Seite der Null eine Zahl liegt: + oder −. <strong>Positive ganze Zahlen</strong> sind 1, 2, 3, …; <strong>negative ganze Zahlen</strong> sind −1, −2, −3, … Das Plus lässt man meist weg.</p><p>Die <strong>Gegenzahl</strong> hat denselben Abstand zur Null, liegt aber auf der anderen Seite: Die Gegenzahl von 7 ist −7, die von −7 ist 7. Der <strong>Betrag</strong> ist der Abstand zur Null. Er ist nie negativ und wird mit senkrechten Strichen geschrieben.</p><div class="example">|−7| = 7 und |7| = 7. Die Gegenzahl von −12 ist 12. Die Gegenzahl von 0 ist 0, und |0| = 0.</div><div class="merke"><strong>Merke:</strong> Gegenzahl: Vorzeichen wechseln. Betrag: Abstand zur Null, also ohne Minus.</div>`,
  formulas: [
    { name: "Betrag", html: "|−7| = 7, |7| = 7", quantities: "Abstand zur Null, nie negativ" },
    { name: "Gegenzahl", html: "−(−7) = 7", quantities: "Gleicher Abstand, andere Seite" },
  ],
  quiz: {
    question: "Was ist die Gegenzahl von −9?",
    options: ["9", "−9", "0"],
    correctIndex: 0,
    explanation: "Die Gegenzahl liegt auf der anderen Seite der Null im gleichen Abstand. Das ist 9.",
  },
  lab: lab(
    "opposite",
    "Spiegelbild an der Null",
    "Ziehe die Zahl auf der Geraden. Der Bogen zeigt den Betrag, der orange Punkt die Gegenzahl.",
    [r("z", "Zahl", -20, 20, 5)],
    [
      o("vorzeichen", "Vorzeichen", (v) => (v.z > 0 ? "plus" : v.z < 0 ? "minus" : "keines")),
      o("gegenzahl", "Gegenzahl", (v) => n0(-v.z)),
      o("betrag", "Betrag", (v) => Math.abs(v.z)),
    ],
    [
      { id: "minus-sieben", text: "Stelle −7 ein: Betrag 7, Gegenzahl 7.", check: (v) => v.z === -7 },
      { id: "null", text: "Stelle die Zahl ein, die ihre eigene Gegenzahl ist.", check: (v) => v.z === 0 },
      { id: "zwoelf", text: "Stelle die positive Zahl ein, deren Gegenzahl −12 ist.", check: (v) => v.z === 12 },
    ],
  ),
  exercises: [
    {
      id: "gegenzahl-betrag",
      make: (rng, level) => {
        if (level === 2) {
          const limit = rng.int(4, 30), side = limit - 1;
          return task(
            level,
            "",
            `Wie viele ganze Zahlen haben einen Betrag, der kleiner als ${limit} ist?`,
            [num("Anzahl:", 2 * side + 1, "", 0, { slips: [{ value: side, hint: "Auch negative Zahlen und die Null haben einen Betrag." }, { value: 2 * side, hint: "Die Null gehört auch dazu. Ihr Betrag ist 0." }, { value: 2 * limit + 1, hint: `Der Betrag soll kleiner als ${limit} sein. Die Zahlen ${limit} und −${limit} gehören also nicht dazu.` }] })],
            "Zeichne eine Zahlengerade. Welche Zahlen liegen nah genug an der Null?",
            `Es sind alle Zahlen von −${side} bis ${side}: ${side} negative, ${side} positive und die Null.`,
            `Es sind ${2 * side + 1} Zahlen.`,
            { limit },
          );
        }
        const z = rng.sign() * rng.int(3, 30);
        return task(
          level,
          `Gib zu ${n0(z)} die Gegenzahl und den Betrag an.`,
          "",
          [num("Gegenzahl:", -z, "", 0), num("Betrag:", Math.abs(z), "", 0)],
          "Gegenzahl: Vorzeichen wechseln. Betrag: Abstand zur Null.",
          `Die andere Seite der Null: ${n0(-z)}. Abstand zur Null: ${Math.abs(z)}.`,
          `Gegenzahl ${n0(-z)}, Betrag ${Math.abs(z)}`,
          { z },
        );
      },
    },
    {
      id: "wahr-falsch",
      make: (rng, level) => {
        const z = rng.int(2, 25);
        const items = [
          [`|−${z}| = ${z}`, true, `−${z} ist ${z} Schritte von der Null entfernt.`],
          [`|−${z}| = −${z}`, false, `Der Betrag ist ein Abstand: |−${z}| = ${z}.`],
          [`Die Gegenzahl von −${z} ist ${z}.`, true, "Beide liegen gleich weit von der Null, auf verschiedenen Seiten."],
          ["Der Betrag einer Zahl kann negativ sein.", false, "Der Betrag ist ein Abstand, und Abstände sind nie negativ."],
          ["Die Null hat kein Vorzeichen.", true, "Die Null liegt weder rechts noch links von sich selbst."],
          ["Jede ganze Zahl ist entweder positiv oder negativ.", false, "Die 0 ist eine ganze Zahl, aber weder positiv noch negativ."],
        ] as const;
        const [claim, truth, why] = rng.pick(items);
        if (level === 1)
          return task(
            level,
            `Stimmt diese Aussage über ganze Zahlen? ${claim}`,
            "",
            [pick("Die Aussage ist …", ["wahr", "falsch"], truth ? 0 : 1)],
            "Betrag: Abstand zur Null. Gegenzahl: anderes Vorzeichen.",
            why,
            truth ? "Wahr." : "Falsch.",
            { z },
          );
        const b = rng.int(3, 18);
        return task(
          level,
          "",
          `Wie viele ganze Zahlen haben den Betrag ${b}? Wie weit liegen sie auf der Zahlengeraden auseinander?`,
          [num("Anzahl:", 2, "", 0), num("Abstand:", 2 * b, "", 0, { slips: [{ value: b, hint: "Das ist der Abstand zur Null. Die beiden Zahlen liegen auf verschiedenen Seiten." }] })],
          "Eine liegt links, eine rechts der Null.",
          `${b} und −${b} haben beide den Betrag ${b}. Ihr Abstand ist ${b} + ${b}.`,
          `2 Zahlen, Abstand ${2 * b}`,
          { b },
        );
      },
    },
  ],
});

const zahlengerade = L(3, {
  id: "gz-3-zahlengerade",
  title: "2.3 Die Zahlengerade",
  subtitle: "Ablesen, vergleichen und passend einteilen",
  whyItMatters:
    "Auf der Zahlengeraden wird dir schnell klar, warum −10 kleiner ist als −2, obwohl die 10 größer aussieht.",
  explanationHtml: `<p>Die <strong>Zahlengerade</strong> verlängert den Zahlenstrahl nach links. Rechts von der Null stehen die positiven, links die negativen Zahlen. Auch hier gilt: Weiter rechts bedeutet größer.</p><p>Darum ist bei negativen Zahlen die mit dem größeren Betrag die <strong>kleinere</strong>: −10 &lt; −2. Jede negative Zahl ist kleiner als jede positive. Wie beim Zahlenstrahl klärst du zuerst den Wert eines Teilstrichs und wählst eine <strong>Skalierung</strong>, auf die alle Zahlen passen.</p><div class="example">Ordne −40, 15, −5 und 0: Die Reihenfolge ist −40 &lt; −5 &lt; 0 &lt; 15. Passend ist eine Einteilung mit 5 pro Strich.</div><div class="merke"><strong>Merke:</strong> Rechts ist immer größer. Bei negativen Zahlen gilt: je größer der Betrag, desto kleiner die Zahl.</div>`,
  formulas: [
    { name: "Vergleich", html: "−10 &lt; −2 &lt; 0 &lt; 3", quantities: "Von links nach rechts wird es größer." },
  ],
  quiz: {
    question: "Was ist richtig?",
    options: ["−8 < −3", "−8 > −3", "−3 < −8"],
    correctIndex: 0,
    explanation: "−8 liegt links von −3 und ist daher die kleinere Zahl.",
  },
  lab: lab(
    "integer-line",
    "Zwei Punkte vergleichen",
    "Wähle die Einteilung und ziehe beide Punkte. Unten steht das richtige Vergleichszeichen.",
    [c("scale", "Ein Teilstrich", ["1", "5", "10", "100"]), r("a", "Strich von a", -10, 10, -3), r("b", "Strich von b", -10, 10, 2)],
    [
      o("a", "a", (v) => n0(v.a * [1, 5, 10, 100][v.scale])),
      o("b", "b", (v) => n0(v.b * [1, 5, 10, 100][v.scale])),
      o("abstand", "Abstand", (v) => n0(Math.abs(v.a - v.b) * [1, 5, 10, 100][v.scale])),
    ],
    [
      { id: "beide-negativ", text: "Zeige −40 < −10 mit der Einteilung 10.", check: (v) => v.scale === 2 && v.a === -4 && v.b === -1 },
      { id: "hundert", text: "Zeige −300 < 200 mit der Einteilung 100.", check: (v) => v.scale === 3 && v.a === -3 && v.b === 2 },
      { id: "gleich", text: "Lege beide Punkte auf −25.", check: (v) => v.scale === 1 && v.a === -5 && v.b === -5 },
    ],
  ),
  exercises: [
    {
      id: "ablesen",
      make: (rng, level) => {
        if (level === 2) {
          const step = rng.pick([5, 10, 20, 25, 50]);
          const left = rng.int(2, 5), right = rng.int(2, 5), sections = left + right;
          const from = -left * step, to = right * step;
          // Never the Null itself: that stroke would need no calculation.
          const k = rng.pick(Array.from({ length: sections - 1 }, (_, i) => i + 1).filter((n) => n > 1 && n !== left));
          const value = from + k * step;
          return task(
            level,
            "",
            `Auf einer Zahlengeraden stehen nur die Zahlen ${n0(from)} und ${n0(to)}. Dazwischen sind ${sections - 1} Teilstriche in gleichen Abständen. Welche Zahl gehört an den ${k}. Teilstrich rechts von ${n0(from)}?`,
            [num("Zahl:", value, "", 0, { slips: [{ value: -value, hint: "Prüfe die Seite: Liegt dein Teilstrich links oder rechts von der Null?" }, { value: k * step, hint: `Du startest nicht bei 0, sondern bei ${n0(from)}. Zähle von dort nach rechts.` }] })],
            "Zeichne eine Skizze. Wie groß ist der Abstand der beiden Zahlen, und wie viele Abschnitte hat er?",
            `Von ${n0(from)} bis ${n0(to)} sind es ${sections * step}. Ein Abschnitt: ${sections * step} : ${sections} = ${step}. Dann ist ${n0(from)} + ${k} · ${step} = ${n0(value)}.`,
            `Am ${k}. Teilstrich steht ${n0(value)}.`,
            { from, to },
          );
        }
        const step = rng.pick([1, 2, 5]);
        const k = rng.sign() * rng.int(1, 9);
        const value = k * step;
        const strokes = `${Math.abs(k)} ${Math.abs(k) === 1 ? "Strich" : "Striche"}`;
        return task(
          level,
          `Auf einer Zahlengeraden bedeutet ein Teilstrich ${step}. Ein Punkt liegt ${strokes} ${k < 0 ? "links" : "rechts"} von der Null. Welche Zahl ist das?`,
          "",
          [num("Zahl:", value, "", 0, { slips: [{ value: -value, hint: "Prüfe die Seite: Liegt der Punkt links oder rechts der Null?" }, { value: k, hint: "Du hast nur die Striche gezählt. Multipliziere noch mit dem Wert eines Strichs." }] })],
          "Anzahl der Striche · Wert eines Strichs, Vorzeichen nach der Seite.",
          `${Math.abs(k)} · ${step} = ${Math.abs(value)}, ${k < 0 ? "negativ" : "positiv"}.`,
          `Die Zahl ist ${n0(value)}.`,
          { step, k },
        );
      },
    },
    {
      id: "vergleichen",
      make: (rng, level) => {
        const scale = level === 1 ? 1 : 100;
        const a = -rng.int(2, 12) * scale, b = -rng.int(13, 30) * scale, d = rng.int(1, 9) * scale;
        const smallest = Math.min(a, b, d);
        if (level === 1) {
          const [x, y] = rng.shuffle([a, b]);
          const sign = x < y ? 0 : 1;
          return task(
            level,
            `Welches Zeichen gehört zwischen ${n0(x)} und ${n0(y)}?`,
            "",
            [pick(`${n0(x)} … ${n0(y)}`, ["<", ">", "="], sign)],
            "Die weiter rechts liegende Zahl ist größer.",
            `${n0(Math.min(x, y))} liegt weiter links als ${n0(Math.max(x, y))}.`,
            `${n0(x)} ${sign === 0 ? "<" : ">"} ${n0(y)}`,
            { x, y },
          );
        }
        const heights = rng.shuffle([a, b, d]);
        return task(
          level,
          "",
          `An drei Messpunkten im Meer und an Land werden die Höhen ${heights.map(n0).join(" m, ")} m gemessen. Welcher Messpunkt liegt am tiefsten, und wie groß ist der Abstand zum höchsten?`,
          [num("Tiefster Punkt:", smallest, "m", 0, { slips: [{ value: a, hint: "Bei negativen Zahlen ist die mit dem größeren Betrag die kleinere." }] }), num("Abstand:", d - b, "m", 0)],
          "Am weitesten links liegt der tiefste Punkt.",
          `Von ${n0(b)} bis 0 sind es ${n0(-b)} m, dann noch ${n0(d)} m.`,
          `Tiefster Punkt ${n0(b)} m, Abstand ${n0(d - b)} m`,
          { a, b, d },
        );
      },
    },
  ],
});

const addSub = L(4, {
  id: "gz-4-addieren-subtrahieren",
  title: "2.4 Ganze Zahlen addieren und subtrahieren",
  subtitle: "Pfeile auf der Zahlengeraden, Vorzeichenregeln",
  whyItMatters:
    "Kontostände und Temperaturen ändern sich ständig. Mit diesen Regeln rechnest du sicher, auch über die Null hinweg.",
  explanationHtml: `<p>Stell dir die Rechnung als Bewegung vor. <strong>Plus eine positive Zahl:</strong> nach rechts. <strong>Minus eine positive Zahl:</strong> nach links. Eine negative Zahl dreht die Richtung um: <strong>Eine negative Zahl zu subtrahieren ist dasselbe, wie ihre Gegenzahl zu addieren.</strong></p><p>Gleiche Vorzeichen: Beträge addieren, Vorzeichen behalten. Verschiedene Vorzeichen: Beträge subtrahieren, das Vorzeichen der Zahl mit dem größeren Betrag bleibt. Zwei Rechenzeichen schreibst du nicht direkt hintereinander, sondern setzt eine Klammer.</p><div class="example">(−5) + 8 = 3. Und 3 − 7 = −4. Und (−4) − (−6) = (−4) + 6 = 2. Und (−5) + (−3) = −8.</div><div class="merke"><strong>Merke:</strong> + (−3) wirkt wie − 3, und − (−3) wirkt wie + 3.</div>`,
  formulas: [
    { name: "Negative Zahl addieren", html: "a + (−b) = a − b", quantities: "Plus und Minus zusammen wirken wie Minus." },
    { name: "Negative Zahl subtrahieren", html: "a − (−b) = a + b", quantities: "Zweimal Minus wirkt wie Plus." },
  ],
  quiz: {
    question: "Was ergibt 4 − (−3)?",
    options: ["7", "1", "−7"],
    correctIndex: 0,
    explanation: "Die Gegenzahl von −3 ist 3, also 4 + 3 = 7.",
  },
  lab: lab(
    "int-add",
    "Pfeil auf der Zahlengeraden",
    "Stelle Startzahl, Rechenart und zweite Zahl ein. Der Pfeil zeigt, in welche Richtung es geht.",
    [r("a", "Startzahl", -15, 15, 2), c("op", "Rechenart", ["plus", "minus"]), r("b", "Zweite Zahl", -15, 15, 3)],
    [
      o("rechnung", "Rechnung", (v) => `${p0(v.a)} ${v.op === 0 ? "+" : "−"} ${p0(v.b)}`),
      o("ergebnis", "Ergebnis", (v) => n0(v.op === 0 ? v.a + v.b : v.a - v.b)),
    ],
    [
      { id: "ueber-null", text: "Rechne (−5) + 8. Der Pfeil geht über die Null.", check: (v) => v.a === -5 && v.op === 0 && v.b === 8 },
      { id: "unter-null", text: "Rechne 3 − 7. Das Ergebnis ist negativ.", check: (v) => v.a === 3 && v.op === 1 && v.b === 7 },
      { id: "minus-minus", text: "Rechne (−4) − (−6). Der Pfeil zeigt nach rechts.", check: (v) => v.a === -4 && v.op === 1 && v.b === -6 },
    ],
  ),
  exercises: [
    {
      id: "plus-minus",
      make: (rng, level) => {
        if (level === 2) {
          // Never both positive: that would be a task from primary school.
          const [one, two] = rng.pick([[-1, 1], [1, -1], [-1, -1]] as const);
          const start = one * rng.int(5, 60), missing = two * rng.int(5, 60);
          const adds = rng.int(0, 1) === 0;
          const end = adds ? start + missing : start - missing;
          const sign = adds ? "+" : "−";
          return task(
            level,
            "",
            `Welche Zahl gehört an die Stelle des Fragezeichens? ${keep(`${n0(start)} ${sign} ? = ${n0(end)}`)}`,
            [num("Fragezeichen:", missing, "", 0, { slips: [{ value: -missing, hint: "Der Betrag stimmt. Setze deine Zahl ein und prüfe das Vorzeichen." }] })],
            `Geh auf der Zahlengeraden von ${n0(start)} nach ${n0(end)}. Wie weit ist es, und in welche Richtung?`,
            `Von ${n0(start)} bis ${n0(end)} sind es ${Math.abs(missing)} nach ${end > start ? "rechts" : "links"}. Probe: ${n0(start)} ${sign} ${p0(missing)} = ${n0(end)}.`,
            `Die Zahl ist ${n0(missing)}.`,
            { start, end },
          );
        }
        const a = rng.sign() * rng.int(3, 20), b = rng.sign() * rng.int(3, 20);
        const plus = rng.int(0, 1) === 0;
        const value = plus ? a + b : a - b;
        const shown = `${p0(a)} ${plus ? "+" : "−"} ${p0(b)}`;
        return task(
          level,
          `Berechne die Aufgabe im Kopf oder schriftlich: ${shown}.`,
          "",
          [num("Ergebnis:", value, "", 0, { slips: [{ value: plus ? a - b : a + b, hint: "Schau auf die beiden Zeichen vor der zweiten Zahl. Geht es nach rechts oder nach links?" }, { value: -value, hint: "Der Betrag stimmt, das Vorzeichen nicht." }] })],
          b < 0 ? (plus ? "+ (−b) wirkt wie − b." : "− (−b) wirkt wie + b.") : `Auf der Zahlengeraden gehst du nach ${plus ? "rechts" : "links"}.`,
          `Schreibe: ${n0(a)} ${(plus ? b : -b) < 0 ? "−" : "+"} ${Math.abs(b)}.`,
          `${shown} = ${n0(value)}`,
          { a, b },
        );
      },
    },
    {
      id: "konto",
      make: (rng, level) => {
        if (level === 2) {
          // The bookings are told forwards, the child walks them back.
          const deposit = rng.int(10, 60), debit = deposit + rng.int(10, 60), end = -rng.int(5, 70);
          const between = end + debit, start = between - deposit;
          return task(
            level,
            "",
            `Auf ein Konto werden ${deposit} € eingezahlt, danach werden ${debit} € abgebucht. Jetzt steht es bei ${n0(end)} €. Wie hoch war der Kontostand am Anfang?`,
            [num("Kontostand:", start, "€", 0, { slips: [{ value: end + deposit - debit, hint: "Du hast vom Ende aus weitergerechnet. Gehe zurück: Mache jede Buchung rückgängig." }, { value: between, hint: "So viel war es vor der Abbuchung. Mache auch noch die Einzahlung rückgängig." }] })],
            "Beginne beim Ende und gehe rückwärts. Die letzte Buchung machst du zuerst rückgängig.",
            `Vor der Abbuchung: ${n0(end)} + ${debit} = ${n0(between)}. Vor der Einzahlung: ${n0(between)} − ${deposit} = ${n0(start)}. Probe: ${n0(start)} + ${deposit} − ${debit} = ${n0(end)}.`,
            `Am Anfang waren es ${n0(start)} €.`,
            { deposit, debit, end },
          );
        }
        const start = rng.sign() * rng.int(20, 90), deposit = rng.int(10, 80);
        const value = start + deposit;
        return task(
          level,
          `Ein Konto steht bei ${n0(start)} €. Es werden ${deposit} € eingezahlt. Wie lautet der neue Kontostand?`,
          "",
          [num("Kontostand:", value, "€", 0)],
          "Einzahlung: plus. Abbuchung: minus.",
          `${n0(start)} + ${deposit} = ${n0(value)}.`,
          `Der Kontostand ist ${n0(value)} €.`,
          { start, deposit },
        );
      },
    },
  ],
});

const multDiv = L(5, {
  id: "gz-5-multiplizieren-dividieren",
  title: "2.5 Ganze Zahlen multiplizieren und dividieren",
  subtitle: "Gleiche Vorzeichen, verschiedene Vorzeichen",
  whyItMatters:
    "Für Mal und Geteilt gibt es eine einzige kurze Regel. Sie gilt immer, auch später bei den Brüchen.",
  explanationHtml: `<p>Rechne zuerst mit den Beträgen und bestimme dann das Vorzeichen: <strong>Gleiche Vorzeichen ergeben Plus, verschiedene Vorzeichen ergeben Minus.</strong> Das gilt für Multiplikation und Division.</p><p>Warum ist Minus mal Minus Plus? Schau auf die Reihe: (−3) · 2 = −6, (−3) · 1 = −3, (−3) · 0 = 0. Das Ergebnis wird jedes Mal um 3 größer. Also geht es weiter: (−3) · (−1) = 3. Und 0 geteilt durch eine Zahl ist 0, aber durch 0 darfst du nie teilen.</p><div class="example">(−3) · (−4) = 12. Und (−6) · 7 = −42. Und (−24) : 6 = −4. Und (−24) : (−6) = 4.</div><div class="merke"><strong>Merke:</strong> Gleich: plus. Verschieden: minus. Der Rest ist wie bei den natürlichen Zahlen.</div>`,
  formulas: [
    { name: "Vorzeichenregel", html: "(+) · (+) = +, (−) · (−) = +, (+) · (−) = −, (−) · (+) = −", quantities: "Gilt genauso für die Division" },
  ],
  quiz: {
    question: "Was ergibt (−5) · (−6)?",
    options: ["30", "−30", "−11"],
    correctIndex: 0,
    explanation: "Gleiche Vorzeichen ergeben Plus: 5 · 6 = 30.",
  },
  lab: lab(
    "int-mult",
    "Vorzeichentabelle",
    "Stelle zwei Zahlen und die Rechenart ein. Bei der Division wird a · b durch b geteilt, damit es aufgeht.",
    [c("op", "Rechenart", ["mal", "geteilt"]), r("a", "a", -12, 12, 3), r("b", "b", -12, 12, 2)],
    [
      o("rechnung", "Rechnung", (v) => (v.op === 0 ? `${p0(v.a)} · ${p0(v.b)}` : `${p0(v.a * v.b)} : ${p0(v.b)}`)),
      o("ergebnis", "Ergebnis", (v) => (v.op === 0 ? n0(v.a * v.b) : v.b === 0 ? "nicht erlaubt" : n0(v.a))),
    ],
    [
      { id: "minus-mal-minus", text: "Rechne (−3) · (−4).", check: (v) => v.op === 0 && v.a === -3 && v.b === -4 },
      { id: "geteilt", text: "Rechne (−24) : 6.", check: (v) => v.op === 1 && v.a === -4 && v.b === 6 },
      { id: "verschieden", text: "Rechne (−6) · 7.", check: (v) => v.op === 0 && v.a === -6 && v.b === 7 },
    ],
  ),
  exercises: [
    {
      id: "produkt",
      make: (rng, level) => {
        if (level === 2) {
          // Two numbers from their product and sum; at least one is negative, the sum is not 0.
          const one = rng.int(2, 9), two = rng.pick([2, 3, 4, 5, 6, 7, 8, 9].filter((n) => n !== one));
          const [a, b] = rng.pick([[-one, two], [-one, -two]] as const);
          const low = Math.min(a, b), high = Math.max(a, b), product = a * b, sum = a + b;
          const pairs = Array.from({ length: Math.floor(Math.sqrt(one * two)) }, (_, i) => i + 1).filter((n) => (one * two) % n === 0).map((n) => `${n} · ${(one * two) / n}`);
          const list = pairs.length === 1 ? pairs[0] : `${pairs.slice(0, -1).join(", ")} oder ${pairs.at(-1)}`;
          const signs = "Addiere deine beiden Zahlen zur Probe. Stimmt auch das Vorzeichen der Summe?";
          return task(
            level,
            "",
            `Zwei ganze Zahlen haben das Produkt ${n0(product)} und die Summe ${n0(sum)}. Welche Zahlen sind es?`,
            [
              num("Kleinere Zahl:", low, "", 0, { slips: [{ value: -high, hint: signs }] }),
              num("Größere Zahl:", high, "", 0, { slips: [{ value: -low, hint: signs }] }),
            ],
            "Was verrät dir das Vorzeichen des Produkts? Suche dann Zahlenpaare mit diesem Produkt und prüfe die Summe.",
            `${product < 0 ? "Das Produkt ist negativ, also haben die Zahlen verschiedene Vorzeichen." : "Das Produkt ist positiv und die Summe negativ, also sind beide Zahlen negativ."} ${n0(Math.abs(product))} ist ${list}. Die Summe passt nur bei ${n0(low)} und ${n0(high)}: ${p0(low)} + ${p0(high)} = ${n0(sum)}.`,
            `Die Zahlen sind ${n0(low)} und ${n0(high)}.`,
            { product, sum },
          );
        }
        const a = rng.sign() * rng.int(2, 12), b = rng.sign() * rng.int(2, 12);
        const value = a * b;
        return task(
          level,
          `Multipliziere die beiden ganzen Zahlen: ${p0(a)} · ${p0(b)}.`,
          "",
          [num("Ergebnis:", value, "", 0, { slips: [{ value: -value, hint: "Der Betrag stimmt. Prüfe die Vorzeichen: Gleiche ergeben Plus, verschiedene Minus." }] })],
          "Gleiche Vorzeichen: plus. Verschiedene Vorzeichen: minus.",
          `${Math.abs(a)} · ${Math.abs(b)} = ${Math.abs(value)}.`,
          `Das Ergebnis ist ${n0(value)}.`,
          { a, b },
        );
      },
    },
    {
      id: "quotient",
      make: (rng, level) => {
        const q = rng.sign() * rng.int(2, 15), b = rng.sign() * rng.int(2, 12);
        const a = q * b;
        if (level === 1)
          return task(
            level,
            `Dividiere die beiden ganzen Zahlen: ${p0(a)} : ${p0(b)}.`,
            "",
            [num("Ergebnis:", q, "", 0, { slips: [{ value: -q, hint: "Prüfe das Vorzeichen." }] })],
            "Beträge teilen, dann das Vorzeichen bestimmen.",
            `${Math.abs(a)} : ${Math.abs(b)} = ${Math.abs(q)}.`,
            `Das Ergebnis ist ${n0(q)}.`,
            { a, b },
          );
        const first = rng.int(0, 1) === 0;
        // At least one minus sign.
        const divisor = q > 0 ? -Math.abs(b) : b, all = q * divisor;
        const missing = first ? all : divisor;
        return task(
          level,
          "",
          `Welche Zahl gehört an die Stelle des Fragezeichens? ${keep(`${first ? `? : ${p0(divisor)}` : `${n0(all)} : ?`} = ${n0(q)}`)}`,
          [num("Fragezeichen:", missing, "", 0, { slips: [{ value: -missing, hint: "Der Betrag stimmt. Setze deine Zahl ein und prüfe das Vorzeichen." }] })],
          first ? "Rechne rückwärts: Dividieren machst du mit Multiplizieren rückgängig." : `Mit welcher Zahl musst du ${n0(q)} multiplizieren, damit ${n0(all)} herauskommt?`,
          `${p0(q)} · ${p0(divisor)} = ${n0(all)}, also ist ${n0(all)} : ${p0(divisor)} = ${n0(q)}.`,
          `Die Zahl ist ${n0(missing)}.`,
          { all, divisor },
        );
      },
    },
  ],
});

const verbindungen = L(6, {
  id: "gz-6-verbindungen",
  title: "2.6 Alle Rechenarten verbinden",
  subtitle: "Rechenregeln, Rechengesetze und Alltagsaufgaben",
  whyItMatters:
    "Jetzt kommt alles zusammen. Die Regeln aus den natürlichen Zahlen gelten unverändert auch hier.",
  explanationHtml: `<p>Auch bei ganzen Zahlen gilt: <strong>Klammer vor Potenz vor Punkt vor Strich</strong>, sonst von links nach rechts. Die Rechengesetze helfen zusätzlich beim <strong>vorteilhaften Rechnen</strong>: Vertausche die Summanden so, dass sich Zahlen und ihre Gegenzahlen aufheben.</p><p>Eine Differenz kannst du als Summe schreiben: a − b = a + (−b). Dann darfst du wieder vertauschen. Bei Alltagsaufgaben übersetzt du die Geschichte zuerst in eine Rechnung.</p><div class="example">(−5) + 3 · (−2) = (−5) + (−6) = −11. Vorteilhaft: 17 + (−38) + (−17) = 17 + (−17) + (−38) = 0 + (−38) = −38. Mit Distributivgesetz: (−7) · 12 + (−7) · 8 = (−7) · 20 = −140.</div><div class="merke"><strong>Merke:</strong> Erst die Reihenfolge klären, dann für jede Rechnung das Vorzeichen bestimmen.</div>`,
  formulas: [
    { name: "Differenz als Summe", html: "a − b = a + (−b)", quantities: "Dann gelten Vertauschen und Verbinden." },
    { name: "Reihenfolge", html: "( ) → Potenz → · und : → + und −", quantities: "Wie bei den natürlichen Zahlen" },
  ],
  quiz: {
    question: "Was ergibt (−2) + 3 · (−4)?",
    options: ["−14", "4", "−20"],
    correctIndex: 0,
    explanation: "Punkt vor Strich: 3 · (−4) = −12. Dann (−2) + (−12) = −14.",
  },
  lab: lab(
    "int-mixed",
    "Schritte mit ganzen Zahlen",
    "Wähle einen Term und drei Zahlen. Die Zeilen zeigen die Rechnung in der richtigen Reihenfolge.",
    [c("term", "Term", ["a + b · d", "(a + b) · d", "a − b · d"]), r("a", "a", -20, 20, 2), r("b", "b", -9, 9, 1), r("d", "d", -9, 9, 1)],
    [o("wert", "Wert", (v) => n0(intTermSteps(v.term, v.a, v.b, v.d).value))],
    [
      { id: "erste", text: "Rechne (−5) + 3 · (−2).", check: (v) => v.term === 0 && v.a === -5 && v.b === 3 && v.d === -2 },
      { id: "klammer", text: "Rechne ((−4) + 1) · (−3).", check: (v) => v.term === 1 && v.a === -4 && v.b === 1 && v.d === -3 },
      { id: "minus", text: "Rechne (−2) − (−3) · (−4).", check: (v) => v.term === 2 && v.a === -2 && v.b === -3 && v.d === -4 },
    ],
  ),
  exercises: [
    {
      id: "gemischt",
      make: (rng, level) => {
        const a = rng.sign() * rng.int(2, 15), b = rng.sign() * rng.int(2, 9), d = rng.sign() * rng.int(2, 9);
        if (level === 2) {
          // The factor is missing: undo the sum first, then the product.
          const end = a + b * d;
          return task(
            level,
            "",
            `Welche Zahl gehört an die Stelle des Fragezeichens? ${keep(`${n0(a)} + ? · ${p0(d)} = ${n0(end)}`)}`,
            [num("Fragezeichen:", b, "", 0, { slips: [
              { value: b * d, hint: `So groß muss „? · ${p0(d)}“ sein. Welche Zahl gehört dann an die Stelle des Fragezeichens?` },
              { value: -b, hint: "Der Betrag stimmt. Setze deine Zahl zur Probe ein und achte auf die Vorzeichen." },
              ...(end % d === 0 ? [{ value: end / d - a, hint: "Du hast von links nach rechts gerechnet. Punkt geht vor Strich." }] : []),
            ] })],
            `Decke „? · ${p0(d)}“ mit der Hand ab. Was muss darunter stehen, damit die Rechnung stimmt?`,
            `„? · ${p0(d)}“ muss ${n0(end)} − ${p0(a)} = ${n0(b * d)} sein. ${n0(b * d)} : ${p0(d)} = ${n0(b)}. Probe: ${n0(a)} + ${p0(b)} · ${p0(d)} = ${n0(a)} + ${p0(b * d)} = ${n0(end)}.`,
            `Die Zahl ist ${n0(b)}.`,
            { a, d, end },
          );
        }
        const t = intTermSteps(0, a, b, d);
        return task(
          level,
          `Berechne in der richtigen Reihenfolge: ${t.text}.`,
          "",
          [num("Wert:", t.value, "", 0, { slips: [{ value: (a + b) * d, hint: "Punkt geht vor Strich." }] })],
          "Klammer, Punkt, Strich",
          `${t.text} = ${t.steps.join(" = ")}.`,
          `Der Wert ist ${n0(t.value)}.`,
          { a, b, d },
        );
      },
    },
    {
      id: "vorteilhaft-alltag",
      make: (rng, level) => {
        const a = rng.int(11, 49), b = rng.int(11, 49);
        if (level === 1) {
          const value = -b;
          return task(
            level,
            `Rechne vorteilhaft: ${a} + ${p0(-b)} + ${p0(-a)}.`,
            "",
            [num("Wert:", value, "", 0)],
            "Eine Zahl und ihre Gegenzahl ergeben zusammen 0.",
            `${a} + ${p0(-a)} = 0. Übrig bleibt ${p0(-b)}.`,
            `Der Wert ist ${n0(value)}.`,
            { a, b },
          );
        }
        const games = rng.int(3, 6), wins = rng.int(2, 3), lose = rng.int(2, 4);
        const points = wins * 3 - lose * 2 * games;
        return task(
          level,
          "",
          `In einem Spiel gibt es für jedes richtige Rätsel 3 Punkte. In jeder der ${games} Runden gibt es außerdem ${lose} Strafen mit je ${p0(-2)} Punkten. Du löst ${wins} Rätsel. Wie viele Punkte hast du am Ende?`,
          [num("Punkte:", points, "", 0)],
          "Rätselpunkte plus Strafpunkte aller Runden.",
          `${wins} · 3 + ${games} · ${lose} · ${p0(-2)} = ${wins * 3} + ${p0(-lose * 2 * games)}.`,
          `Du hast ${n0(points)} Punkte.`,
          { games, wins, lose },
        );
      },
    },
  ],
});

export const STAGE_GANZ = makeStage(
  2,
  "Zahlen unter der Null, Betrag, Vorzeichenregeln und gemischte Rechnungen",
  "#dc2626",
  "🌡️",
  [negativeZahlen, begriffe, zahlengerade, addSub, multDiv, verbindungen],
);
