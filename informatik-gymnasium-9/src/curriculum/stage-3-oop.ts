import {
  accountLab,
  analyseLab,
  classCardLab,
  declarationLab,
  divisorCount,
  hierarchyLab,
  loopLab,
  methodLab,
  overrideLab,
} from "../lab/oop-labs";
import type { ExerciseGenerator, Stage } from "../model/types";
import { cases, cc, choiceField, code, explain, lesson, numberField, task, textField, withSlips } from "./helpers";

const id = "oop";
const module = "3";

// ─── Generators ───────────────────────────────────────────────────────────

const BUILDING_BLOCKS = ["Klasse", "Objekt", "Attribut", "Attributwert", "Methode"] as const;

interface ModelScene {
  sentence: string;
  parts: [string, string, string, string, string];
}

const SCENES_GUIDED: ModelScene[] = [
  { sentence: "Das Familienauto mit dem Kennzeichen „FS-AB 12“ kann hupen.", parts: ["AUTO", "familienauto", "kennzeichen", "\"FS-AB 12\"", "hupen()"] },
  { sentence: "Lena ist 14 Jahre alt und kann andere begrüßen.", parts: ["PERSON", "lena", "alter", "14", "begruessen()"] },
  { sentence: "Der Bus der Linie 690 hat 45 Sitzplätze und kann anhalten.", parts: ["BUS", "bus690", "sitzplaetze", "45", "anhalten()"] },
];

const SCENES_TRANSFER: ModelScene[] = [
  { sentence: "Ayşes Smartphone hat 80 % Akkustand und kann aufgeladen werden.", parts: ["SMARTPHONE", "handyAyse", "akkustand", "80", "aufladen()"] },
  { sentence: "Die Schreibtischlampe im Zimmer leuchtet auf Stufe 3 und lässt sich dimmen.", parts: ["LAMPE", "schreibtischlampe", "helligkeit", "3", "dimmen()"] },
  { sentence: "Der Rucksack von Jonas wiegt 6 kg und kann geöffnet werden.", parts: ["RUCKSACK", "rucksackJonas", "gewicht", "6", "oeffnen()"] },
];

const buildingBlocks: ExerciseGenerator = {
  id: "modellbausteine",
  make(rng, level) {
    const scene = rng.pick(level === 1 ? SCENES_GUIDED : SCENES_TRANSFER);
    const index = rng.int(0, 4);
    const item = scene.parts[index];
    const answer = BUILDING_BLOCKS[index];
    const [cls, obj, attr, value, method] = scene.parts;
    return task({
      prompt:
        level === 1
          ? `„${scene.sentence}“ Im Modell gibt es ${code(cls)}, ${code(obj)}, ${code(attr)}, ${code(value)} und ${code(method)}. Was ist ${code(item)}?`
          : `Modelliere objektorientiert: „${scene.sentence}“ Welcher Modellbaustein wird ${code(item)}?`,
      hint: "Klasse: Bauplan in Großbuchstaben. Objekt: das einzelne Ding. Attribut: Eigenschaft. Attributwert: konkreter Wert. Methode: Fähigkeit mit Klammern.",
      steps: [
        `${cls} ist der Bauplan, ${obj} das einzelne Objekt.`,
        `${attr} ist eine Eigenschaft mit dem Wert ${value}, ${method} eine Fähigkeit.`,
      ],
      result: `${item}: ${answer}`,
      fields: [choiceField(rng, "Modellbaustein", answer, BUILDING_BLOCKS.filter((b) => b !== answer))],
    });
  },
};

const attributeOrMethod = cases(
  "attribut-methode",
  [
    cc(
      "Ein Fahrrad kann klingeln. Wie bildest du das im Modell ab?",
      "Als Methode klingeln()",
      ["Als Attribut klingel", "Als eigene Klasse KLINGELN"],
      "Fähigkeiten werden zu Methoden.",
      "Ist es eine Eigenschaft oder etwas, das das Objekt tun kann?",
    ),
    cc(
      "Was unterscheidet eine Klassenkarte von einer Objektkarte?",
      "Die Objektkarte zeigt konkrete Attributwerte eines Objekts.",
      ["Die Klassenkarte zeigt konkrete Attributwerte.", "Die Objektkarte enthält keine Attribute."],
      "Die Klasse ist der Bauplan ohne Werte, das Objekt hat für jedes Attribut einen Wert.",
      "Wo stehen Werte wie 21 oder \"rot\"?",
    ),
    cc(
      "Wie schreibt man den Namen einer Klasse in der Klassenkarte?",
      "In Großbuchstaben, z. B. FAHRRAD",
      ["Mit Klammern, z. B. fahrrad()", "Mit Doppelpunkt, z. B. rad : fahrrad"],
      "Großbuchstaben kennzeichnen den Klassennamen, Klammern die Methoden.",
      "Vergleiche mit der Schreibweise der Methoden.",
    ),
  ],
  [
    cc(
      "Für eine Fahrradverleih-Software modellierst du die Klasse FAHRRAD. Welches Attribut gehört hinein?",
      "rahmennummer, weil der Verleih jedes Rad eindeutig erkennen muss",
      ["lieblingsfarbeDerBesitzerin, weil sie das Rad schöner macht", "anzahlDerSonnentage, weil man bei Sonne mehr fährt"],
      "Beim Abstrahieren übernimmst du nur, was für die Aufgabe wichtig ist.",
      "Was braucht der Verleih wirklich?",
    ),
    cc(
      "In einer Klasse sollen die Objekte lena und jonas stehen. Welche Klasse passt am besten?",
      "SCHUELER",
      ["LENA", "ALTER"],
      "Eine Klasse fasst gleichartige Objekte zusammen. Lena und Jonas sind beide Schüler.",
      "Suche den gemeinsamen Bauplan beider Objekte.",
    ),
    cc(
      "Zwei Objekte der Klasse LAMPE haben unterschiedliche Helligkeiten. Was folgt daraus?",
      "Sie haben dasselbe Attribut helligkeit mit verschiedenen Attributwerten.",
      ["Sie gehören zu verschiedenen Klassen.", "helligkeit ist bei ihnen eine Methode."],
      "Objekte einer Klasse haben dieselben Attribute, aber jeweils eigene Werte.",
      "Unterscheide Attribut und Attributwert.",
    ),
  ],
);

const JAVA_TYPE_NAMES = ["int", "double", "boolean", "char", "String"];

const LITERALS: Array<[string, number]> = [
  ["42", 0],
  ["3.5", 1],
  ["true", 2],
  ["'x'", 3],
  ["\"Hallo\"", 4],
  ["0", 0],
  ["false", 2],
  ["\"9b\"", 4],
];

const DESCRIPTIONS: Array<[string, number, string]> = [
  ["die Anzahl der Tore in einem Spiel", 0, "Tore zählt man in ganzen Zahlen."],
  ["die Durchschnittsnote mit Nachkommastellen", 1, "Mit Nachkommastellen braucht man eine Gleitkommazahl."],
  ["ob das Licht an ist", 2, "Es gibt nur an oder aus, also true oder false."],
  ["den Anfangsbuchstaben eines Vornamens", 3, "Ein einzelnes Zeichen hat den Datentyp char."],
  ["den Spitznamen einer Spielerin", 4, "Ein Name ist eine Zeichenkette."],
  ["die Körpergröße in Metern", 1, "Die Größe hat Nachkommastellen."],
  ["die Postleitzahl, mit der nie gerechnet wird", 4, "Postleitzahlen haben führende Nullen und werden nicht berechnet."],
];

const javaType: ExerciseGenerator = {
  id: "java-datentyp",
  make(rng, level) {
    if (level === 1) {
      const [literal, type] = rng.pick(LITERALS);
      const answer = JAVA_TYPE_NAMES[type];
      return task({
        prompt: `Welchen Datentyp braucht eine Variable in Java, die den Wert ${code(literal)} speichert?`,
        hint: "int: ganze Zahl, double: Gleitkommazahl mit Punkt, boolean: true/false, char: ein Zeichen in '…', String: Text in \"…\".",
        steps: [`Der Wert ${literal} ist ${["eine ganze Zahl", "eine Gleitkommazahl", "ein Wahrheitswert", "ein einzelnes Zeichen", "eine Zeichenkette"][type]}.`],
        result: answer,
        fields: [choiceField(rng, "Datentyp", answer, JAVA_TYPE_NAMES.filter((t) => t !== answer))],
      });
    }
    const [description, type, why] = rng.pick(DESCRIPTIONS);
    const answer = JAVA_TYPE_NAMES[type];
    return task({
      prompt: `Eine Klasse soll ${description} als Attribut speichern. Welcher Java-Datentyp ist sinnvoll?`,
      hint: "Überlege, welche Werte vorkommen und ob damit gerechnet wird.",
      steps: [why],
      result: answer,
      fields: [choiceField(rng, "Datentyp", answer, JAVA_TYPE_NAMES.filter((t) => t !== answer))],
    });
  },
};

const ATTRIBUTE_TASKS: Array<[string, string, string]> = [
  ["punkte", "int", "ganze Zahlen"],
  ["name", "String", "Text"],
  ["aktiv", "boolean", "die Werte true oder false"],
  ["gewicht", "double", "Gleitkommazahlen"],
  ["kuerzel", "char", "ein einzelnes Zeichen"],
];

function declarationSpellings(type: string, name: string): string[] {
  return [`private ${type} ${name};`, `${type} ${name};`, `private ${type} ${name}`, `${type} ${name}`];
}

const declare: ExerciseGenerator = {
  id: "deklarieren",
  make(rng, level) {
    if (level === 1) {
      const [name, type, words] = rng.pick(ATTRIBUTE_TASKS);
      const answers = declarationSpellings(type, name);
      return task({
        prompt: `Deklariere in Java ein Attribut ${code(name)} für ${words}.`,
        hint: "Aufbau: private Datentyp name; zum Beispiel private int alter;",
        steps: [`Datentyp für ${words}: ${type}`, `Deklaration: private ${type} ${name};`],
        result: answers[0],
        fields: [
          textField("Deklaration", answers, "private … …;", [
            [`private ${name} ${type};`, "Zuerst steht der Datentyp, dann der Name."],
          ]),
        ],
      });
    }
    const [klasse, param] = rng.pick([
      ["Spieler", "n"],
      ["Fahrrad", "nummer"],
      ["Konto", "inhaber"],
      ["Lampe", "ort"],
    ]);
    const answers = [
      `public ${klasse}(String ${param})`,
      `${klasse}(String ${param})`,
      `public ${klasse}(String ${param}) {`,
      `${klasse}(String ${param}) {`,
    ];
    return task({
      prompt: `Die Klasse ${klasse} soll einen Konstruktor bekommen, der beim Erzeugen mit new einen Text übernimmt. Der Parameter soll ${code(param)} heißen. Schreibe den Kopf des Konstruktors.`,
      hint: "Ein Konstruktor heißt wie die Klasse und hat keinen Rückgabetyp, auch nicht void.",
      steps: [`Name des Konstruktors: ${klasse}`, `Parameter: String ${param}`],
      result: answers[0],
      fields: [
        textField("Konstruktorkopf", answers, "public …(…)", [
          [`public void ${klasse}(String ${param})`, "Ein Konstruktor hat keinen Rückgabetyp, auch nicht void."],
          [`public ${klasse.toLowerCase()}(String ${param})`, "Der Konstruktor heißt genau wie die Klasse, mit großem Anfangsbuchstaben."],
        ]),
      ],
    });
  },
};

const traceState: ExerciseGenerator = {
  id: "zustand-verfolgen",
  make(rng, level) {
    if (level === 1) {
      const start = rng.int(2, 9);
      const add = rng.int(2, 9);
      const factor = rng.int(2, 4);
      const minus = rng.int(1, 5);
      const answer = (start + add) * factor - minus;
      return task({
        prompt: `Welchen Wert hat das Attribut punkte nach diesen Anweisungen?`,
        given: [
          code(`punkte = ${start};`),
          code(`punkte = punkte + ${add};`),
          code(`punkte = punkte * ${factor};`),
          code(`punkte = punkte - ${minus};`),
        ],
        hint: "Geh Zeile für Zeile vor. Rechts steht immer der aktuelle, also zuletzt zugewiesene Wert.",
        steps: [`${start} + ${add} = ${start + add}`, `${start + add} · ${factor} = ${(start + add) * factor}`, `${(start + add) * factor} − ${minus} = ${answer}`],
        result: `punkte = ${answer}`,
        fields: [
          withSlips(
            numberField("punkte =", answer),
            [start + add * factor - minus, "Jede Zeile rechnet mit dem Ergebnis der vorherigen Zeile weiter."],
            [start, "Der Startwert wird durch die folgenden Wertzuweisungen überschrieben."],
          ),
        ],
      });
    }
    const start = rng.pick([20, 30, 50]);
    const deposit = rng.pick([10, 20, 40]);
    const first = rng.pick([30, 60, 90]);
    const second = rng.pick([10, 20, 30]);
    let balance = start + deposit;
    const firstOk = first <= balance;
    if (firstOk) balance -= first;
    const secondOk = second <= balance;
    if (secondOk) balance -= second;
    const naive = start + deposit - first - second;
    return task({
      prompt: `Das Objekt meinKonto hat anfangs kontostand = ${start}. Die Methode abheben(int betrag) führt kontostand = kontostand - betrag; nur aus, wenn betrag <= kontostand ist. Welchen Zustand hat meinKonto nach diesen Aufrufen?`,
      given: [
        code(`meinKonto.einzahlen(${deposit});`),
        code(`meinKonto.abheben(${first});`),
        code(`meinKonto.abheben(${second});`),
      ],
      hint: "Prüfe vor jeder Abhebung die Bedingung mit dem aktuellen Kontostand.",
      steps: [
        `Nach einzahlen(${deposit}): ${start + deposit}`,
        firstOk ? `abheben(${first}) wird ausgeführt.` : `abheben(${first}): ${first} > ${start + deposit}, keine Zuweisung.`,
        secondOk ? `abheben(${second}) wird ausgeführt: ${balance}.` : `abheben(${second}): nicht genug Guthaben, keine Zuweisung.`,
      ],
      result: `kontostand = ${balance}`,
      fields: [
        withSlips(numberField("kontostand =", balance, "€"), [
          naive,
          "Die Methode prüft vor jeder Abhebung, ob genug Geld da ist. Eine abgelehnte Abhebung ändert den Zustand nicht.",
        ]),
      ],
    });
  },
};

const variableKinds = cases(
  "variablenarten",
  [
    cc(
      "In void einzahlen(int betrag) ist betrag …",
      "ein Parameter",
      ["ein Attribut", "eine lokale Variable"],
      "Variablen im Methodenkopf sind Parameter. Sie bekommen beim Aufruf den Übergabewert.",
      "Wo steht die Variable?",
    ),
    cc(
      "Was bedeutet die Zeile x = x + 1; in Java?",
      "Der Wert von x wird um 1 erhöht.",
      ["Java prüft, ob x gleich x + 1 ist.", "Die Zeile ist falsch, weil die Gleichung nie stimmt."],
      "„=“ ist eine Wertzuweisung: rechts rechnen, links speichern.",
      "Das Gleichheitszeichen ist hier ein Befehl.",
    ),
    cc(
      "Welche Variable behält ihren Wert auch nach dem Ende einer Methode?",
      "Ein Attribut des Objekts",
      ["Ein Parameter der Methode", "Eine lokale Variable der Methode"],
      "Attribute gehören zum Objekt. Parameter und lokale Variablen existieren nur während der Methode.",
      "Welche Variable gehört zum Objekt?",
    ),
  ],
  [
    cc(
      "In einer Methode steht int rabatt = preis * 10 / 100;. Was ist rabatt?",
      "Eine lokale Variable",
      ["Ein Attribut", "Ein Parameter"],
      "Sie wird im Methodenrumpf deklariert und verschwindet, wenn die Methode endet.",
      "Wo wird rabatt deklariert?",
    ),
    cc(
      "Der Aufruf lampe.setHelligkeit(7) ändert das Attribut helligkeit von 3 auf 7. Wie beschreibst du das?",
      "Der Zustand des Objekts lampe hat sich geändert.",
      ["Die Klasse LAMPE hat sich geändert.", "Es wurde ein neues Objekt erzeugt."],
      "Der Zustand ist die Menge der Attributwerte. Die Klasse als Bauplan bleibt gleich.",
      "Was ändert eine Wertzuweisung an ein Attribut?",
    ),
    cc(
      "Beim Aufruf konto.einzahlen(30) ist 30 …",
      "der Übergabewert für den Parameter betrag",
      ["der neue Kontostand", "der Rückgabewert der Methode"],
      "Der Übergabewert wird beim Aufruf dem Parameter zugewiesen.",
      "Was steht beim Aufruf in den Klammern?",
    ),
  ],
);

const METHOD_TEMPLATES: Array<{ head: string; body: string; call: (a: number, b: number) => string; value: (a: number, b: number) => number }> = [
  { head: "int flaeche(int a, int b)", body: "return a * b;", call: (a, b) => `r.flaeche(${a}, ${b})`, value: (a, b) => a * b },
  { head: "int umfang(int a, int b)", body: "return 2 * (a + b);", call: (a, b) => `r.umfang(${a}, ${b})`, value: (a, b) => 2 * (a + b) },
  { head: "int groessere(int a, int b)", body: "if (a > b) { return a; } return b;", call: (a, b) => `m.groessere(${a}, ${b})`, value: (a, b) => Math.max(a, b) },
];

const returnValue: ExerciseGenerator = {
  id: "rueckgabewert",
  make(rng, level) {
    if (level === 1) {
      const template = rng.pick(METHOD_TEMPLATES);
      const a = rng.int(2, 12);
      const b = rng.int(2, 12);
      const answer = template.value(a, b);
      return task({
        prompt: `Gegeben ist die Methode ${code(`${template.head} { ${template.body} }`)}. Welchen Rückgabewert liefert der Aufruf ${code(template.call(a, b))}?`,
        hint: "Setze die Übergabewerte der Reihe nach in die Parameter ein und führe den Rumpf aus.",
        steps: [`a = ${a}, b = ${b}`, `${template.body} liefert ${answer}.`],
        result: `Rückgabewert = ${answer}`,
        fields: [withSlips(numberField("Rückgabewert =", answer), [a + b, "Lies im Rumpf nach, was mit a und b berechnet wird."])],
      });
    }
    const price = rng.pick([12, 15, 18, 24, 35]);
    const amount = rng.int(4, 15);
    const sum = price * amount;
    const answer = amount >= 10 ? sum - Math.trunc(sum / 10) : sum;
    return task({
      prompt: `Ein Objekt artikel hat das Attribut preis = ${price}. Die Methode lautet ${code(
        "int gesamtpreis(int menge) { int summe = preis * menge; if (menge >= 10) { summe = summe - summe / 10; } return summe; }",
      )} Welchen Rückgabewert liefert ${code(`artikel.gesamtpreis(${amount})`)}? Beachte: Bei int schneidet / die Nachkommastellen ab.`,
      hint: "Verfolge die lokale Variable summe Schritt für Schritt.",
      steps: [
        `summe = ${price} · ${amount} = ${sum}`,
        amount >= 10 ? `${amount} >= 10: summe = ${sum} − ${Math.trunc(sum / 10)} = ${answer}` : `${amount} < 10: keine Änderung`,
      ],
      result: `Rückgabewert = ${answer}`,
      fields: [
        withSlips(
          numberField("Rückgabewert =", answer),
          [amount >= 10 ? sum : sum - Math.trunc(sum / 10), "Prüfe die Bedingung menge >= 10 mit dem Übergabewert."],
          [sum / 10, "Das ist nur der Abzug, zurückgegeben wird summe."],
        ),
      ],
    });
  },
};

const methodTerms = cases(
  "methoden-begriffe",
  [
    cc(
      "Welche Zeile ist ein Methodenkopf?",
      "public int getPreis()",
      ["return preis;", "artikel.getPreis();"],
      "Der Kopf nennt Rückgabetyp, Namen und Parameter. return gehört in den Rumpf, die dritte Zeile ist ein Aufruf.",
      "Der Kopf beginnt eine Methodendefinition.",
    ),
    cc(
      "Was gibt eine Methode mit dem Rückgabetyp void zurück?",
      "Keinen Wert",
      ["Immer die Zahl 0", "Den Wert des ersten Parameters"],
      "void bedeutet: Die Methode erledigt etwas, liefert aber keinen Rückgabewert.",
      "void heißt übersetzt „leer“.",
    ),
    cc(
      "Wozu dient eine set-Methode wie setPreis(int neuerPreis)?",
      "Sie setzt den Wert des Attributs preis.",
      ["Sie gibt den Wert von preis zurück.", "Sie erzeugt ein neues Objekt."],
      "set-Methoden setzen, get-Methoden geben Attributwerte.",
      "Achte auf das Wort set.",
    ),
  ],
  [
    cc(
      "Eine Methode ist in der Klasse definiert, wird aber nirgends aufgerufen. Was passiert beim Programmlauf?",
      "Ihr Rumpf wird nie ausgeführt.",
      ["Sie läuft einmal beim Start automatisch.", "Sie läuft bei jedem Objekt sofort beim Erzeugen."],
      "Die Definition beschreibt nur. Erst ein Aufruf führt den Rumpf aus. Automatisch läuft nur der Konstruktor bei new.",
      "Unterscheide Definition und Aufruf.",
    ),
    cc(
      "Die Klasse WARENKORB berechnet den Gesamtpreis und braucht dazu die Preise ihrer Artikel. Wie kommt sie an sie heran?",
      "Sie ruft bei jedem Artikel die Methode getPreis() auf.",
      ["Sie liest die Preise aus dem Methodenkopf ab.", "Sie überschreibt das Attribut preis jedes Artikels."],
      "Methoden anderer Klassen werden über ein Objekt aufgerufen, ihr Rückgabewert wird weiterverwendet.",
      "Nutze die Standardmethoden der anderen Klasse.",
    ),
    cc(
      "Der Aufruf artikel.preisMitRabatt(25) liefert 60, das Attribut preis bleibt 80. Warum?",
      "Die Methode gibt einen Wert zurück, weist aber preis nichts zu.",
      ["Rückgabewerte werden immer verworfen.", "Der Übergabewert 25 wurde nicht übernommen."],
      "Nur eine Wertzuweisung an das Attribut ändert den Zustand.",
      "Sucht im Rumpf eine Zuweisung an preis.",
    ),
  ],
);

const countLoop: ExerciseGenerator = {
  id: "schleife-zaehlen",
  make(rng, level) {
    if (level === 1) {
      const start = rng.int(0, 10);
      const step = rng.int(2, 9);
      const times = rng.int(3, 8);
      const answer = start + step * times;
      return task({
        prompt: `Welchen Wert hat x am Ende?`,
        given: [code(`x = ${start}`), code(`wiederhole ${times}-mal:`), code(`    x = x + ${step}`)],
        hint: "Bei einer Wiederholung mit fester Anzahl läuft der Rumpf genau so oft wie angegeben.",
        steps: [`${times} Durchläufe, jeweils + ${step}`, `${start} + ${times} · ${step} = ${answer}`],
        result: `x = ${answer}`,
        fields: [
          withSlips(
            numberField("x =", answer),
            [start + step * (times - 1), "Zähle die Durchläufe noch einmal: Der Rumpf läuft genau so oft, wie angegeben."],
            [step * times, "Der Startwert von x zählt mit."],
          ),
        ],
      });
    }
    const start = rng.pick([0, 15, 30]);
    const rate = rng.pick([15, 20, 25, 40]);
    const goal = rng.pick([120, 150, 200, 250]);
    let balance = start;
    let months = 0;
    while (balance < goal) {
      balance += rate;
      months += 1;
    }
    return task({
      prompt: `Ein Sparplan läuft so ab. Welche Zahl gibt der Algorithmus aus?`,
      given: [
        code(`guthaben = ${start}; monate = 0`),
        code(`wiederhole solange guthaben < ${goal}:`),
        code(`    guthaben = guthaben + ${rate}`),
        code("    monate = monate + 1"),
        code("gib monate aus"),
      ],
      hint: "Prüfe die Bedingung vor jedem Durchlauf. Höre auf, sobald sie falsch ist.",
      steps: [`Nach ${months - 1} Durchläufen: ${start + rate * (months - 1)} < ${goal}, also weiter.`, `Nach ${months} Durchläufen: ${balance}, Bedingung falsch.`],
      result: `Ausgabe: ${months}`,
      fields: [
        withSlips(
          numberField("Ausgabe =", months),
          [Math.floor((goal - start) / rate), "Vorsicht beim letzten Durchlauf: Die Schleife läuft weiter, solange das Ziel noch nicht erreicht ist."],
        ),
      ],
    });
  },
};

const structureChoice = cases(
  "kontrollstruktur",
  [
    cc(
      "Ein Roboter soll genau fünfmal einen Schritt nach vorn gehen. Welche Kontrollstruktur passt?",
      "Wiederholung mit fester Anzahl",
      ["Bedingte Anweisung", "Wiederholung mit Bedingung, die nie falsch wird"],
      "Die Anzahl steht vorher fest.",
      "Ist die Zahl der Durchläufe vorher bekannt?",
    ),
    cc(
      "Wann wird bei „wiederhole solange Bedingung“ die Bedingung geprüft?",
      "Vor jedem Durchlauf",
      ["Nur einmal am Anfang", "Nur nach dem letzten Durchlauf"],
      "Ist sie vor einem Durchlauf falsch, endet die Wiederholung.",
      "Denke an den Fall, dass die Bedingung schon anfangs falsch ist.",
    ),
    cc(
      "Wie stellt ein Struktogramm eine bedingte Anweisung dar?",
      "Als Block mit Dreieck und zwei Spalten für wahr und falsch",
      ["Als Rechteck, das den Schleifenrumpf umschließt", "Als Pfeil zurück zum Anfang"],
      "Jede Spalte enthält die Anweisungen eines Zweigs.",
      "Eine Bedingung teilt den Ablauf in zwei Fälle.",
    ),
  ],
  [
    cc(
      "Eine Ampelsteuerung soll Grün anzeigen, wenn ein Fahrzeug wartet, und sonst Rot. Welche Struktur beschreibt das?",
      "Bedingte Anweisung mit wenn … dann … sonst",
      ["Wiederholung mit fester Anzahl", "Reine Sequenz ohne Bedingung"],
      "Es gibt zwei Fälle, und genau einer wird ausgeführt.",
      "Wie viele Fälle gibt es?",
    ),
    cc(
      "In einer Schleife „solange zahl > 0: ausgabe(zahl)“ wird zahl nie verändert. Was passiert bei zahl = 3?",
      "Die Schleife endet nie.",
      ["Sie läuft genau dreimal.", "Sie läuft keinmal."],
      "Der Rumpf ändert die Bedingung nie. Sie bleibt wahr, es entsteht eine Endlosschleife.",
      "Was müsste sich im Rumpf ändern, damit die Bedingung falsch wird?",
    ),
    cc(
      "Ein Spiel würfelt so lange, bis eine Sechs fällt. Welche Wiederholung passt?",
      "Wiederholung mit Bedingung, weil die Zahl der Würfe vorher unbekannt ist",
      ["Wiederholung mit fester Anzahl sechs", "Gar keine Wiederholung, sondern eine Sequenz"],
      "Wie oft gewürfelt wird, entscheidet erst der Ablauf.",
      "Ist die Anzahl vorher bekannt?",
    ),
  ],
);

const traceAlgorithm: ExerciseGenerator = {
  id: "algorithmus-verfolgen",
  make(rng, level) {
    if (level === 1) {
      const n = rng.pick([6, 8, 9, 10, 12, 15, 16, 18, 20, 21]);
      const answer = divisorCount(n, 1, false);
      const divisors: number[] = [];
      for (let i = 1; i <= n; i++) if (n % i === 0) divisors.push(i);
      return task({
        prompt: `Die Methode zaehle(n) zählt mit i von 1 bis n alle i, für die ${code("n % i == 0")} gilt. Welchen Wert liefert ${code(`zaehle(${n})`)}?`,
        hint: "n % i == 0 bedeutet: i teilt n ohne Rest. Gehe alle i von 1 bis n durch.",
        steps: [`Ohne Rest teilen ${n}: ${divisors.join(", ")}`, `Das sind ${answer} Werte.`],
        result: `zaehle(${n}) = ${answer}`,
        fields: [withSlips(numberField("Rückgabewert =", answer), [answer - 2, "Auch i = 1 und i = n werden gezählt."])],
      });
    }
    const base = rng.int(2, 4);
    const exponent = rng.int(2, 5);
    const answer = base ** exponent;
    return task({
      prompt: `Du findest in einem fremden Programm diese Methode. Welchen Wert liefert ${code(`rechne(${base}, ${exponent})`)}, und was berechnet sie allgemein?`,
      given: [
        code("int rechne(int b, int k) {"),
        code("    int ergebnis = 1; int i = 1;"),
        code("    while (i <= k) { ergebnis = ergebnis * b; i = i + 1; }"),
        code("    return ergebnis;"),
        code("}"),
      ],
      hint: "Lege eine Ablauftabelle mit den Spalten i und ergebnis an.",
      steps: [`Der Rumpf läuft ${exponent}-mal und multipliziert jedes Mal mit ${base}.`, `ergebnis = ${base}^${exponent} = ${answer}`],
      result: `${answer}; die Methode berechnet die Potenz b hoch k`,
      fields: [
        withSlips(
          numberField("Rückgabewert =", answer),
          [base * exponent, "Der Rumpf multipliziert ergebnis jedes Mal mit b. Verfolge ergebnis in der Ablauftabelle."],
          [base ** (exponent - 1), "Zähle die Durchläufe: i läuft von 1 bis einschließlich k."],
        ),
        choiceField(rng, "Die Methode berechnet", "die Potenz b hoch k", ["das Produkt b · k", "die Summe b + k"]),
      ],
    });
  },
};

const interpretAlgorithm = cases(
  "algorithmus-deuten",
  [
    cc(
      "Wozu dient eine Ablauftabelle?",
      "Sie hält nach jedem Schritt die Werte aller Variablen fest.",
      ["Sie übersetzt den Algorithmus in eine andere Sprache.", "Sie zeigt nur das Endergebnis."],
      "So siehst du genau, wann sich welcher Wert ändert.",
      "Denke an das Verfolgen von Hand.",
    ),
    cc(
      "Was liefert 17 % 5 in Java?",
      "2",
      ["3", "0"],
      "17 = 3 · 5 + 2, der Rest ist 2.",
      "% liefert den Rest der ganzzahligen Division.",
    ),
    cc(
      "Wie prüfst du deine Deutung eines fremden Algorithmus am besten?",
      "Mit weiteren Eingaben, besonders mit Grenzfällen",
      ["Mit genau derselben Eingabe noch einmal", "Indem du den Code kürzer schreibst"],
      "Eine Deutung muss für viele verschiedene Eingaben passen.",
      "Wie findest du einen Fall, in dem die Deutung nicht stimmt?",
    ),
  ],
  [
    cc(
      "In zaehle(n) wird die Bedingung von i <= n zu i < n geändert. Wie ändert sich das Ergebnis für jedes n?",
      "Es wird um 1 kleiner, weil n selbst nicht mehr gezählt wird.",
      ["Es bleibt gleich.", "Es wird doppelt so groß."],
      "n teilt sich immer selbst. Mit i < n fällt genau dieser Teiler weg.",
      "Welcher Wert von i wird nicht mehr geprüft?",
    ),
    cc(
      "Ein fremdes Programm gibt für alle getesteten Eingaben das Richtige aus. Was kannst du sicher sagen?",
      "Es arbeitet für die getesteten Eingaben richtig, für andere ist das noch offen.",
      ["Es arbeitet für alle Eingaben richtig.", "Es enthält sicher einen Fehler."],
      "Tests zeigen Fehler, beweisen aber nicht deren Abwesenheit. Bewerte Ergebnisse kritisch.",
      "Was wurde wirklich überprüft?",
    ),
    cc(
      "Du sollst zaehle(n) so ändern, dass für Primzahlen 0 herauskommt. Was musst du ändern?",
      "i bei 2 starten lassen und nur bis i < n zählen",
      ["Nur den Rückgabewert um 2 verringern", "Die Wiederholung ganz entfernen"],
      "Dann zählt die Methode nur die Teiler außer 1 und n. Eine Primzahl wird nur von 1 und sich selbst geteilt, deshalb liefert sie 0.",
      "Welche Teiler hat jede Zahl?",
    ),
  ],
);

interface Hierarchy {
  top: string;
  subs: [string, string];
  items: Array<[string, number]>;
}

const HIERARCHIES_GUIDED: Hierarchy[] = [
  {
    top: "MEDIUM",
    subs: ["BUCH", "DVD"],
    items: [
      ["titel", 0],
      ["ausleihen()", 0],
      ["seitenzahl", 1],
      ["laufzeit", 2],
    ],
  },
  {
    top: "FAHRZEUG",
    subs: ["FAHRRAD", "AUTO"],
    items: [
      ["geschwindigkeit", 0],
      ["bremsen()", 0],
      ["klingeln()", 1],
      ["tanken()", 2],
    ],
  },
];

const HIERARCHIES_TRANSFER: Hierarchy[] = [
  {
    top: "PERSON",
    subs: ["SCHUELER", "LEHRKRAFT"],
    items: [
      ["name", 0],
      ["geburtsdatum", 0],
      ["jahrgangsstufe", 1],
      ["unterrichtsfaecher", 2],
    ],
  },
  {
    top: "KONTO",
    subs: ["SPARKONTO", "GIROKONTO"],
    items: [
      ["kontostand", 0],
      ["einzahlen()", 0],
      ["zinssatz", 1],
      ["ueberweisen()", 2],
    ],
  },
  {
    top: "GERAET",
    subs: ["DRUCKER", "BEAMER"],
    items: [
      ["seriennummer", 0],
      ["einschalten()", 0],
      ["papiervorrat", 1],
      ["projizieren()", 2],
    ],
  },
];

const placeInHierarchy: ExerciseGenerator = {
  id: "hierarchie-einordnen",
  make(rng, level) {
    const h = rng.pick(level === 1 ? HIERARCHIES_GUIDED : HIERARCHIES_TRANSFER);
    const [item, place] = rng.pick(h.items);
    const classes = [h.top, ...h.subs];
    const answer = classes[place];
    return task({
      prompt:
        level === 1
          ? `${h.subs[0]} und ${h.subs[1]} sind Unterklassen von ${h.top}. In welche Klasse gehört ${code(item)}?`
          : `Du modellierst eine Hierarchie mit der Oberklasse ${h.top} und den Unterklassen ${h.subs[0]} und ${h.subs[1]}. Wohin gehört ${code(item)}, damit nichts doppelt steht und keine Klasse Unpassendes erbt?`,
      hint: "Was alle Unterklassen haben, gehört in die Oberklasse. Was nur eine hat, gehört in diese Unterklasse.",
      steps: [
        place === 0 ? `${item} haben ${h.subs[0]} und ${h.subs[1]} gemeinsam.` : `${item} hat nur ${answer}.`,
        place === 0 ? "Gemeinsames steht in der Oberklasse und wird vererbt." : "Besonderes steht in der Unterklasse.",
      ],
      result: `${item} gehört in ${answer}.`,
      fields: [choiceField(rng, "Klasse", answer, classes.filter((c) => c !== answer))],
    });
  },
};

const isA = cases(
  "ist-ein",
  [
    cc(
      "Welche Klasse ist in der Beziehung „Ein Hund ist ein Tier“ die Oberklasse?",
      "TIER",
      ["HUND", "Beide gleichrangig"],
      "Die Oberklasse ist die allgemeinere Klasse.",
      "Welche Klasse ist allgemeiner?",
    ),
    cc(
      "Wie zeigt ein Klassendiagramm eine Generalisierung?",
      "Pfeil mit nicht ausgefüllter Dreiecksspitze von der Unter- zur Oberklasse",
      ["Einfache Linie ohne Spitze", "Pfeil von der Ober- zur Unterklasse mit ausgefüllter Spitze"],
      "Die Spitze zeigt auf die allgemeinere Klasse.",
      "Wohin zeigt die Spitze?",
    ),
    cc(
      "Muss man geerbte Attribute in der Unterklasse noch einmal aufschreiben?",
      "Nein, die Unterklasse hat sie durch Vererbung automatisch.",
      ["Ja, sonst fehlen sie den Objekten.", "Nur die Methoden, nicht die Attribute."],
      "Geerbtes wird nur in der Oberklasse aufgeschrieben.",
      "Was bedeutet erben?",
    ),
  ],
  [
    cc(
      "Jemand schlägt vor: RAD als Oberklasse von FAHRRAD. Warum ist das keine Generalisierung?",
      "Ein Fahrrad ist kein Rad, es hat Räder.",
      ["Weil RAD kürzer geschrieben wird.", "Weil Oberklassen keine Attribute haben dürfen."],
      "Generalisierung braucht eine „ist ein“-Beziehung. „hat ein“ ist eine andere Beziehung.",
      "Bilde den Satz „Ein Fahrrad ist ein …“.",
    ),
    cc(
      "In FAHRZEUG steht das Attribut tankinhalt. Was ist daran problematisch?",
      "Auch FAHRRAD würde tankinhalt erben, obwohl es keinen Tank hat.",
      ["Nichts, Attribute dürfen überall stehen.", "Attribute dürfen nur in Unterklassen stehen."],
      "In die Oberklasse gehört nur, was wirklich alle Unterklassen haben.",
      "Was erben alle Unterklassen?",
    ),
    cc(
      "SCHUELER und LEHRKRAFT haben beide name und geburtsdatum. Was ist eine gute Modellierung?",
      "Eine Oberklasse PERSON mit name und geburtsdatum",
      ["name und geburtsdatum in beiden Klassen wiederholen", "LEHRKRAFT als Unterklasse von SCHUELER"],
      "Generalisierung fasst Gemeinsames einmal zusammen. Eine Lehrkraft ist kein Schüler.",
      "Wo sollte Gemeinsames einmal stehen?",
    ),
  ],
);

const whichMethod: ExerciseGenerator = {
  id: "welche-methode",
  make(rng, level) {
    if (level === 1) {
      const [top, sub, topOut, subOut] = rng.pick([
        ["Fahrzeug", "Fahrrad", "\"Ich fahre.\"", "\"Ich trete in die Pedale.\""],
        ["Tier", "Vogel", "\"...\"", "\"Piep\""],
        ["Medium", "Hoerbuch", "\"Ich bin ein Medium.\"", "\"Ich werde vorgelesen.\""],
      ]);
      const overrides = rng.int(0, 1) === 1;
      const answer = overrides ? subOut : topOut;
      return task({
        prompt: `${sub} extends ${top}. ${top} definiert ${code("String beschreibe()")} mit Rückgabe ${code(topOut)}. ${sub} ${overrides ? `überschreibt beschreibe() mit Rückgabe ${code(subOut)}` : "überschreibt beschreibe() nicht"}. Was liefert ein Aufruf von beschreibe() bei einem Objekt der Klasse ${sub}?`,
        hint: "Gesucht wird zuerst in der Klasse des Objekts, dann in der Oberklasse.",
        steps: [overrides ? `${sub} hat eine eigene Version.` : `${sub} hat keine eigene Version und erbt die von ${top}.`],
        result: answer,
        fields: [choiceField(rng, "Rückgabe", answer, [overrides ? topOut : subOut, "Fehlermeldung: Methode unbekannt"])],
      });
    }
    const answer = "\"Hund\"";
    const variant = rng.int(1, 2);
    const own = variant === 1;
    const result = own ? "\"Welpe\"" : answer;
    return task({
      prompt: `Drei Klassen: Welpe extends Hund, Hund extends Tier. Tier definiert ${code("String art()")} mit Rückgabe ${code("\"Tier\"")}, Hund überschreibt art() mit Rückgabe ${code("\"Hund\"")}. ${own ? `Welpe überschreibt art() ebenfalls, mit Rückgabe ${code("\"Welpe\"")}.` : "Welpe überschreibt art() nicht."} Was liefert ${code("new Welpe().art()")}?`,
      hint: "Gehe die Hierarchie vom Objekt aus nach oben, bis du eine Definition von art() findest.",
      steps: [own ? "Welpe hat eine eigene Version." : "Welpe hat keine eigene Version; die nächste steht in Hund.", "Diese Version wird ausgeführt."],
      result,
      fields: [choiceField(rng, "Rückgabe", result, ["\"Tier\"", own ? "\"Hund\"" : "\"Welpe\""])],
    });
  },
};

const subclassHead: ExerciseGenerator = {
  id: "klassenkopf",
  make(rng, level) {
    if (level === 1) {
      const [sub, top] = rng.pick([
        ["Lehrkraft", "Person"],
        ["Sparkonto", "Konto"],
        ["Fahrrad", "Fahrzeug"],
        ["Katze", "Tier"],
      ]);
      const answers = [`public class ${sub} extends ${top}`, `class ${sub} extends ${top}`, `public class ${sub} extends ${top} {`, `class ${sub} extends ${top} {`];
      return task({
        prompt: `Schreibe in Java den Klassenkopf: Die Klasse ${sub} erbt von ${top}.`,
        hint: "Aufbau: public class Unterklasse extends Oberklasse",
        steps: [`Unterklasse ${sub}, Oberklasse ${top}`],
        result: answers[0],
        fields: [
          textField("Klassenkopf", answers, "public class … extends …", [
            [`public class ${top} extends ${sub}`, "Hinter extends steht die Oberklasse, von der geerbt wird."],
          ]),
        ],
      });
    }
    const [sub, param] = rng.pick([
      ["Hund", "n"],
      ["Sparkonto", "inhaber"],
      ["Lehrkraft", "name"],
    ]);
    const answers = [`super(${param});`, `super(${param})`];
    return task({
      prompt: `Der Konstruktor ${code(`public ${sub}(String ${param})`)} soll den Konstruktor der Oberklasse aufrufen und ihm ${code(param)} weitergeben, damit auch die geerbten Attribute ihren Startwert bekommen. Welche Anweisung steht als erste im Rumpf?`,
      hint: "Den Konstruktor der Oberklasse ruft man mit einem eigenen Schlüsselwort auf.",
      steps: ["Schlüsselwort super", `Übergabewert ${param}`],
      result: answers[0],
      fields: [
        textField("Anweisung", answers, "…(…);", [
          [`${sub}(${param});`, "Der Konstruktor der Oberklasse wird mit super aufgerufen, nicht mit dem eigenen Namen."],
        ]),
      ],
    });
  },
};

// ─── Stage ────────────────────────────────────────────────────────────────

const classRule =
  "Objekte mit gleichen Attributen und Methoden gehören zu einer Klasse. Die Klassenkarte zeigt Name, Attribute und Methoden, die Objektkarte die Attributwerte eines einzelnen Objekts.";
const declareRule =
  "Eine Klasse wird mit ihren Attributen (Datentyp und Name) und Methoden deklariert. Der Konstruktor heißt wie die Klasse und setzt beim Erzeugen mit new die Startwerte.";
const assignRule =
  "Bei einer Wertzuweisung wird zuerst die rechte Seite berechnet und das Ergebnis dann der Variablen links zugewiesen. Ändert sich ein Attributwert, ändert sich der Zustand des Objekts.";
const methodRule =
  "Die Methodendefinition aus Kopf und Rumpf beschreibt eine Fähigkeit, der Methodenaufruf führt sie aus. Übergabewerte fließen in die Parameter, return liefert den Rückgabewert.";
const controlRule =
  "Algorithmen bestehen aus Sequenz, bedingter Anweisung und Wiederholung. Bei „wiederhole solange“ wird die Bedingung vor jedem Durchlauf geprüft.";
const analyseRule =
  "Analysiere einen Algorithmus mit einer Ablauftabelle, deute seinen Zweck an mehreren Eingaben und teste nach jeder Änderung erneut.";
const hierarchyRule =
  "Gemeinsames steht in der Oberklasse, Besonderes in der Unterklasse. Die Unterklasse erbt alle Attribute und Methoden der Oberklasse, zwischen ihnen gilt „ist ein“.";
const inheritRule =
  "Mit extends erbt eine Unterklasse alle Attribute und Methoden der Oberklasse. Definiert sie eine Methode mit gleichem Kopf neu, überschreibt sie diese: Für ihre Objekte läuft dann die neue Version.";

export const STAGE_OOP: Stage = {
  id,
  module,
  stageNumber: 3,
  icon: "🧩",
  accent: "#7c3aed",
  title: "Objektorientiert modellieren und programmieren",
  subtitle: "Klassen bauen, Methoden schreiben, Algorithmen verstehen, Vererbung nutzen",
  badgeTitle: "Objektprofi",
  lehrplanLabel: "Inf9 LB 3 · ca. 26 Std.",
  lessons: [
    lesson(id, module, 1, {
      id: "inf9-klassen-modellieren",
      title: "Objekte analysieren, Klassen bilden",
      subtitle: "Attribute, Methoden und ihre grafische Darstellung",
      why: "Bevor du programmierst, klärst du, welche Objekte vorkommen und was sie haben und können.",
      html: explain(
        [
          "Objektorientiertes Modellieren beginnt mit genauem Hinsehen: Welche Gegenstände oder Personen kommen vor? Jedes davon ist ein <strong>Objekt</strong>. Seine Eigenschaften heißen <strong>Attribute</strong>, etwa farbe oder anzahlGaenge eines Fahrrads. Ihre konkreten Werte heißen <strong>Attributwerte</strong>, etwa \"rot\" oder 21. Seine Fähigkeiten heißen <strong>Methoden</strong>, etwa bremsen() oder klingeln().",
          "Objekte mit denselben Attributen und Methoden fasst du zu einer <strong>Klasse</strong> zusammen. Die Klasse ist der Bauplan, die Objekte sind ihre Exemplare. Dabei <strong>abstrahierst</strong> du: Du nimmst nur auf, was für die Aufgabe wichtig ist. Für eine Fahrradverleih-Software zählt die Rahmennummer, die Lieblingsfarbe der Besitzerin dagegen nicht.",
          "Grafisch stellst du eine Klasse als <strong>Klassenkarte</strong> dar: oben der Klassenname in Großbuchstaben, darunter die Attribute, ganz unten die Methoden mit Klammern. Ein einzelnes Objekt zeigst du als <strong>Objektkarte</strong> mit Objektname und Klasse, etwa miasRad : FAHRRAD, und mit den Attributwerten. Diese Diagramme sind die Grundlage für die spätere Implementierung.",
        ],
        "<p>Fahrräder im Verleih: Klasse FAHRRAD mit den Attributen rahmennummer, farbe und anzahlGaenge sowie den Methoden ausleihen() und zurueckgeben(). Die Objektkarte rad7 : FAHRRAD zeigt rahmennummer = \"WAW207\", farbe = \"rot\" und anzahlGaenge = 21.</p>",
        classRule,
      ),
      rule: classRule,
      terms: [
        ["Objekt", "Konkretes Exemplar mit eigenen Attributwerten", "z. B. miasRad : FAHRRAD"],
        ["Klasse", "Bauplan für gleichartige Objekte", "Name in Großbuchstaben, z. B. FAHRRAD"],
        ["Attribut und Methode", "Eigenschaft wie <code>farbe</code>, Fähigkeit wie <code>bremsen()</code>", "Methoden schreibt man mit Klammern."],
      ],
      quiz: [
        "Was ist in der Aussage „Mias Fahrrad ist rot“ der Wert \"rot\"?",
        "Ein Attributwert des Objekts miasRad",
        "Ein Attribut der Klasse FAHRRAD",
        "Eine Methode des Objekts miasRad",
        "Das Attribut heißt farbe. \"rot\" ist sein konkreter Wert bei diesem einen Objekt.",
      ],
      lab: classCardLab(),
      exercises: [buildingBlocks, attributeOrMethod],
    }),
    lesson(id, module, 2, {
      id: "inf9-klasse-deklarieren",
      title: "Eine Klasse in Java deklarieren",
      subtitle: "Attribute mit Datentyp, Methoden und Konstruktor",
      why: "Erst wenn die Klasse im Quelltext steht, kann der Computer Objekte nach diesem Bauplan erzeugen.",
      html: explain(
        [
          "In einer objektorientierten Programmiersprache <strong>deklarierst</strong> du eine Klasse mit ihrem Namen und einem Block in geschweiften Klammern. Darin stehen die Attribute mit ihrem <strong>Datentyp</strong> und die Methoden. Die Beispiele hier verwenden Java. Dort schreibt man Klassennamen mit großem Anfangsbuchstaben, etwa Spieler.",
          "Wichtige Datentypen sind int für ganze Zahlen, double für Gleitkommazahlen (in Java mit Punkt statt Komma geschrieben), boolean für die Wahrheitswerte true und false, char für ein einzelnes Zeichen wie 'A' und String für Zeichenketten wie \"Lena\". Ein Attribut deklarierst du mit Datentyp und Name, zum Beispiel private int punkte;. Das Wort private legt fest, dass nur die eigene Klasse direkt auf das Attribut zugreift.",
          "Der <strong>Konstruktor</strong> ist eine spezielle Methode mit demselben Namen wie die Klasse und ohne Rückgabetyp. Er wird beim Erzeugen eines Objekts mit new aufgerufen und setzt die Startwerte der Attribute. new Spieler(\"Lena\") erzeugt also ein Objekt, dessen Attribut name den Wert \"Lena\" bekommt.",
        ],
        "<pre><code>public class Spieler {\n  private String name;\n  private int punkte;\n\n  public Spieler(String n) {\n    name = n;\n    punkte = 0;\n  }\n}</code></pre><p>Spieler s = new Spieler(\"Lena\"); erzeugt ein Objekt mit name = \"Lena\" und punkte = 0.</p>",
        declareRule,
      ),
      rule: declareRule,
      terms: [
        ["Datentypen in Java", "<code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>, <code>String</code>", "Ganze Zahl, Gleitkommazahl, Wahrheitswert, Zeichen, Zeichenkette"],
        ["Attributdeklaration", "<code>private int punkte;</code>", "Datentyp, Name, Strichpunkt"],
        ["Konstruktor", "<code>public Spieler(String n) { … }</code>", "Spezielle Methode, läuft bei <code>new</code>."],
      ],
      quiz: [
        "Welcher Datentyp passt in Java zu einem Attribut, das nur true oder false speichert?",
        "boolean",
        "String",
        "int",
        "boolean ist der Datentyp für Wahrheitswerte. Als String wäre \"true\" nur Text.",
      ],
      lab: declarationLab(),
      exercises: [javaType, declare],
    }),
    lesson(id, module, 3, {
      id: "inf9-wertzuweisung",
      title: "Wertzuweisung und Zustand",
      subtitle: "Variablen, Parameter, lokale Variablen und Attribute",
      why: "Programme verändern Daten. Jede Wertzuweisung ändert einen Wert, und du musst vorhersagen können, welchen.",
      html: explain(
        [
          "Eine <strong>Variable</strong> ist ein benannter Speicherplatz für einen Wert eines bestimmten Datentyps. Mit einer <strong>Wertzuweisung</strong> bekommt sie einen neuen Wert: punkte = punkte + 5;. Rechts vom Gleichheitszeichen wird zuerst gerechnet, dann wird das Ergebnis links gespeichert. Das „=“ ist also kein Vergleich, sondern ein Befehl.",
          "Es gibt drei Arten von Variablen. <strong>Attribute</strong> gehören zum Objekt und behalten ihren Wert, solange das Objekt existiert. <strong>Parameter</strong> stehen im Methodenkopf. Beim Aufruf bekommen sie den <strong>Übergabewert</strong>. <strong>Lokale Variablen</strong> werden im Methodenrumpf deklariert und verschwinden, wenn die Methode endet.",
          "Die Attributwerte eines Objekts zu einem Zeitpunkt bilden seinen <strong>Zustand</strong>. Ändert eine Methode mit einer Wertzuweisung ein Attribut, ändert sich der Zustand des Objekts. In Objektkarten vorher und nachher kannst du das festhalten.",
        ],
        "<p>Die Methode einzahlen(int betrag) enthält kontostand = kontostand + betrag;. Hat meinKonto den Zustand kontostand = 20, bewirkt der Aufruf meinKonto.einzahlen(30): Der Parameter betrag bekommt den Übergabewert 30, rechts wird 20 + 30 = 50 berechnet, und das Attribut kontostand bekommt den Wert 50. Der Zustand des Objekts hat sich geändert.</p>",
        assignRule,
      ),
      rule: assignRule,
      terms: [
        ["Wertzuweisung", "<code>kontostand = kontostand + betrag;</code>", "Rechts rechnen, links speichern."],
        ["Parameter und Übergabewert", "Kopf <code>einzahlen(int betrag)</code>, Aufruf <code>einzahlen(30)</code>", "Der Parameter bekommt beim Aufruf den Übergabewert."],
        ["Lokale Variable", "Im Methodenrumpf deklariert", "Existiert nur, solange die Methode läuft."],
        ["Zustand", "Alle Attributwerte eines Objekts zu einem Zeitpunkt", "Wertzuweisungen an Attribute ändern ihn."],
      ],
      quiz: [
        "x hat den Wert 4. Welchen Wert hat x nach der Anweisung x = x * 3 + 1;?",
        "13",
        "4",
        "16",
        "Rechts wird mit dem alten Wert gerechnet: 4 · 3 + 1 = 13. Dieses Ergebnis wird x zugewiesen.",
      ],
      lab: accountLab(),
      exercises: [traceState, variableKinds],
    }),
    lesson(id, module, 4, {
      id: "inf9-methoden",
      title: "Methoden definieren und aufrufen",
      subtitle: "Methodenkopf, Methodenrumpf, Übergabe- und Rückgabewert",
      why: "Methoden sind die Fähigkeiten deiner Objekte. Wer Definition und Aufruf auseinanderhält, kann auch fremde Klassen sicher benutzen.",
      html: explain(
        [
          "Eine <strong>Methodendefinition</strong> besteht aus dem <strong>Methodenkopf</strong> und dem <strong>Methodenrumpf</strong>. Der Kopf nennt den Rückgabetyp, den Namen und in Klammern die Parameter, etwa int preisMitRabatt(int prozent). Der Rumpf in geschweiften Klammern enthält die Anweisungen. Die Definition beschreibt nur, was die Methode tut. Ausgeführt wird sie erst durch einen <strong>Methodenaufruf</strong> wie artikel.preisMitRabatt(25).",
          "Beim Aufruf bekommt jeder Parameter seinen Übergabewert. Liefert die Methode ein Ergebnis, gibt sie es mit return als <strong>Rückgabewert</strong> an die Aufrufstelle zurück. Methoden ohne Rückgabewert haben den Rückgabetyp void.",
          "Für den Zugriff auf Attribute gibt es <strong>Standardmethoden</strong>: Eine get-Methode wie getPreis() gibt einen Attributwert zurück, eine set-Methode wie setPreis(int neuerPreis) setzt ihn. Eine Methode kann auch Methoden anderer Objekte aufrufen, etwa wenn ein Warenkorb bei jedem Artikel getPreis() aufruft und die Preise addiert.",
        ],
        "<p>int preisMitRabatt(int prozent) { int rabatt = preis * prozent / 100; return preis - rabatt; }. Hat artikel den Preis 80, liefert der Aufruf artikel.preisMitRabatt(25): prozent bekommt 25, die lokale Variable rabatt wird 80 · 25 / 100 = 20, der Rückgabewert ist 60. Das Attribut preis bleibt 80, denn es gibt keine Zuweisung an preis.</p>",
        methodRule,
      ),
      rule: methodRule,
      terms: [
        ["Methodenkopf", "<code>int preisMitRabatt(int prozent)</code>", "Rückgabetyp, Name, Parameter"],
        ["Methodenrumpf", "Anweisungen in <code>{ … }</code>", "Läuft bei jedem Aufruf."],
        ["Rückgabewert", "<code>return preis - rabatt;</code>", "Bei <code>void</code> gibt es keinen."],
        ["get- und set-Methode", "<code>getPreis()</code>, <code>setPreis(int neuerPreis)</code>", "Geben bzw. setzen einen Attributwert."],
      ],
      quiz: [
        "Welche Zeile ist ein Methodenaufruf?",
        "konto.einzahlen(50);",
        "void einzahlen(int betrag) {",
        "kontostand = kontostand + betrag;",
        "Beim Aufruf stehen Objektname, Punkt, Methodenname und Übergabewert. Die zweite Zeile ist ein Methodenkopf, die dritte eine Wertzuweisung im Rumpf.",
      ],
      lab: methodLab(),
      exercises: [returnValue, methodTerms],
    }),
    lesson(id, module, 5, {
      id: "inf9-kontrollstrukturen",
      title: "Algorithmen mit Kontrollstrukturen",
      subtitle: "Sequenz, bedingte Anweisung und Wiederholung im Struktogramm",
      why: "Mit nur drei Kontrollstrukturen lässt sich jeder Ablauf beschreiben, vom Sparplan bis zum Spielzug.",
      html: explain(
        [
          "Ein <strong>Algorithmus</strong> ist eine eindeutige, ausführbare Folge von Anweisungen, die ein Problem in endlich vielen Schritten löst. Er wird aus drei <strong>Strukturelementen</strong> aufgebaut: der <strong>Sequenz</strong> (Anweisungen nacheinander), der <strong>bedingten Anweisung</strong> (wenn … dann … sonst) und der <strong>Wiederholung</strong>, entweder mit fester Anzahl oder mit Bedingung (solange …).",
          "Grafisch stellst du Algorithmen zum Beispiel als <strong>Struktogramm</strong> dar: Jede Anweisung ist ein Rechteck. Eine bedingte Anweisung ist ein Block mit Dreieck und zwei Spalten für wahr und falsch. Eine Wiederholung ist ein Block, der den Schleifenrumpf umschließt. Textuell beschreibst du einen Algorithmus in <strong>Pseudocode</strong>, der sich an einer Programmiersprache orientiert, aber nicht an deren genaue Schreibweise gebunden ist.",
          "Bei einer Wiederholung mit Bedingung wird die Bedingung vor jedem Durchlauf geprüft. Ist sie schon am Anfang falsch, läuft der Rumpf kein einziges Mal. Ändert der Rumpf die Bedingung nie, endet die Wiederholung nie. In Java entsprechen sich: wenn … sonst und if … else, solange und while, wiederhole n-mal und for.",
        ],
        "<p>Sparplan in Pseudocode: guthaben = 10; monate = 0; wiederhole solange guthaben &lt; 200: guthaben = guthaben + 25; monate = monate + 1. Gib monate aus. Die Bedingung wird vor jedem Durchlauf geprüft. Nach 7 Durchläufen sind es 185 €, also geht es weiter. Nach 8 Durchläufen sind es 210 €, die Bedingung ist falsch, ausgegeben wird 8.</p>",
        controlRule,
      ),
      rule: controlRule,
      terms: [
        ["Sequenz", "Anweisungen nacheinander", "Die Reihenfolge ist wichtig."],
        ["Bedingte Anweisung", "<code>if (Bedingung) { … } else { … }</code>", "Genau ein Zweig wird ausgeführt."],
        ["Wiederholung", "<code>while (Bedingung) { … }</code>, <code>for</code> mit fester Anzahl", "Der Rumpf läuft, solange die Bedingung wahr ist."],
        ["Struktogramm und Pseudocode", "Grafische und textuelle Darstellung", "Beide sind unabhängig von einer Programmiersprache."],
      ],
      quiz: [
        "x = 50; wiederhole solange x < 40: x = x + 5. Wie oft wird der Rumpf ausgeführt?",
        "Keinmal",
        "Einmal",
        "Unendlich oft",
        "Die Bedingung 50 < 40 ist schon vor dem ersten Durchlauf falsch.",
      ],
      lab: loopLab(),
      exercises: [countLoop, structureChoice],
    }),
    lesson(id, module, 6, {
      id: "inf9-algorithmen-analysieren",
      title: "Fremde Algorithmen analysieren und ändern",
      subtitle: "Ablauf verfolgen, Zweck deuten, gezielt anpassen",
      why: "Oft arbeitest du mit Programmen anderer. Du musst verstehen, was sie tun, bevor du sie änderst oder ihnen vertraust.",
      html: explain(
        [
          "Um einen fremden Algorithmus zu <strong>analysieren</strong>, führst du ihn von Hand mit einer konkreten Eingabe aus. In einer <strong>Ablauftabelle</strong> hältst du nach jedem Schritt die Werte aller Variablen fest. So siehst du genau, wann sich welcher Wert ändert.",
          "Aus mehreren Testläufen <strong>interpretierst</strong> du den Zweck: Was haben die Ausgaben gemeinsam? Ein Algorithmus, der für 2, 3, 5 und 7 den Wert 2 liefert, für 8 dagegen 4, zählt zum Beispiel die Teiler einer Zahl. Prüfe deine Deutung an weiteren Eingaben, besonders an Grenzfällen.",
          "Erst wenn du den Algorithmus verstanden hast, <strong>modifizierst</strong> du ihn gezielt: Startwerte, Bedingungen oder einzelne Anweisungen. Teste nach jeder Änderung erneut. Wer fremde Programme so prüft, kann sie flexibel einsetzen und ihre Ergebnisse kritisch bewerten, statt ihnen blind zu vertrauen.",
        ],
        "<p>Ablauftabelle für zaehle(6) mit i = 1 und der Bedingung i &lt;= n: Bei i = 1, 2, 3 und 6 ist 6 % i == 0, die Variable anzahl steigt jeweils um 1. Rückgabewert 4. Startet i bei 2 und lautet die Bedingung i &lt; n, werden nur 2 und 3 gezählt: Rückgabewert 2.</p>",
        analyseRule,
      ),
      rule: analyseRule,
      terms: [
        ["Ablauftabelle", "Werte aller Variablen nach jedem Schritt", "Macht den Ablauf nachvollziehbar."],
        ["Rest-Operator", "<code>n % i</code>", "Rest der ganzzahligen Division; 0 heißt: i teilt n."],
        ["Modifizieren", "Startwert, Bedingung oder Anweisung gezielt ändern", "Danach erneut testen."],
      ],
      quiz: [
        "Ein Algorithmus liefert für 2, 3, 5 und 13 den Wert 2, für 4 den Wert 3 und für 12 den Wert 6. Was berechnet er wahrscheinlich?",
        "Die Anzahl der Teiler",
        "Die Hälfte der Zahl",
        "Die Quersumme der Zahl",
        "Primzahlen haben genau zwei Teiler, 4 hat die Teiler 1, 2 und 4, und 12 hat sechs Teiler.",
      ],
      lab: analyseLab(),
      exercises: [traceAlgorithm, interpretAlgorithm],
    }),
    lesson(id, module, 7, {
      id: "inf9-generalisierung",
      title: "Generalisierung und Spezialisierung",
      subtitle: "Klassenhierarchien im Klassendiagramm",
      why: "Gemeinsamkeiten einmal zu modellieren statt mehrfach spart Arbeit und vermeidet Widersprüche.",
      html: explain(
        [
          "Haben mehrere Klassen gemeinsame Attribute und Methoden, fasst du diese in einer <strong>Oberklasse</strong> zusammen. Das nennt man <strong>Generalisierung</strong>. Umgekehrt ist eine <strong>Unterklasse</strong> eine <strong>Spezialisierung</strong>: Sie hat alles, was die Oberklasse hat, und zusätzlich eigene Attribute und Methoden.",
          "Zwischen Unter- und Oberklasse besteht eine „ist ein“-Beziehung: Ein Fahrrad ist ein Fahrzeug, ein Auto ist ein Fahrzeug. Im Klassendiagramm zeigt ein Pfeil mit nicht ausgefüllter Dreiecksspitze von der Unterklasse zur Oberklasse. Die geerbten Attribute und Methoden werden in der Unterklasse nicht noch einmal aufgeschrieben.",
          "Prüfe eine Hierarchie mit zwei Fragen: Gilt die „ist ein“-Aussage für jedes Objekt der Unterklasse? Steht in der Oberklasse nur, was wirklich alle Unterklassen haben? Ein Fahrrad hat keinen Tank, also gehört tankinhalt nicht in FAHRZEUG.",
        ],
        "<p>FAHRZEUG hat geschwindigkeit, farbe und bremsen(). FAHRRAD erbt davon und ergänzt anzahlGaenge und klingeln(). AUTO erbt ebenfalls und ergänzt tankinhalt und tanken(). Ein Objekt der Klasse AUTO hat damit die Attribute geschwindigkeit, farbe und tankinhalt.</p>",
        hierarchyRule,
      ),
      rule: hierarchyRule,
      terms: [
        ["Generalisierung", "Gemeinsames in einer Oberklasse zusammenfassen", "Es gilt die „ist ein“-Beziehung."],
        ["Spezialisierung", "Unterklasse ergänzt eigene Attribute und Methoden", "z. B. FAHRRAD mit <code>klingeln()</code>"],
        ["Ober- und Unterklasse", "Pfeil mit offener Dreiecksspitze zur Oberklasse", "Geerbtes wird nicht wiederholt."],
      ],
      quiz: [
        "Welche Aussage begründet, dass KATZE eine Unterklasse von TIER sein kann?",
        "Jede Katze ist ein Tier.",
        "Jedes Tier ist eine Katze.",
        "Katzen und Tiere haben verschiedene Attribute.",
        "Die „ist ein“-Beziehung muss für jedes Objekt der Unterklasse gelten.",
      ],
      lab: hierarchyLab(),
      exercises: [placeInHierarchy, isA],
    }),
    lesson(id, module, 8, {
      id: "inf9-vererbung",
      title: "Vererbung implementieren und Methoden überschreiben",
      subtitle: "extends, geerbte und überschriebene Methoden",
      why: "Mit Vererbung schreibst du gemeinsamen Code nur einmal und passt nur das Besondere an.",
      html: explain(
        [
          "In Java gibst du die Oberklasse im Klassenkopf mit <strong>extends</strong> an: public class Hund extends Tier. Die Unterklasse <strong>erbt</strong> alle Attribute und Methoden von Tier. Ein Hund-Objekt kann deshalb getName() aufrufen, obwohl diese Methode nur in Tier definiert ist.",
          "Eine Unterklasse kann eine geerbte Methode <strong>überschreiben</strong>: Sie definiert eine Methode mit demselben Kopf neu. Ruft man die Methode bei einem Objekt der Unterklasse auf, wird die neue Version ausgeführt. Fehlt eine eigene Version, läuft die Methode der Oberklasse.",
          "Im Konstruktor der Unterklasse rufst du mit super(…) den Konstruktor der Oberklasse auf, damit auch die geerbten Attribute ihre Startwerte bekommen. Welche Methode bei einem Aufruf läuft, entscheidet die Klasse des Objekts: Gesucht wird zuerst in seiner eigenen Klasse, dann in der Oberklasse.",
        ],
        "<pre><code>public class Tier {\n  private String name;\n  public Tier(String n) { name = n; }\n  public String getName() { return name; }\n  public String gibLaut() { return \"...\"; }\n}\npublic class Hund extends Tier {\n  public Hund(String n) { super(n); }\n  public String gibLaut() { return \"Wuff\"; }\n}</code></pre><p>new Hund(\"Bello\").gibLaut() liefert \"Wuff\", getName() liefert das geerbte \"Bello\".</p>",
        inheritRule,
      ),
      rule: inheritRule,
      terms: [
        ["extends", "<code>public class Hund extends Tier</code>", "Hund erbt von Tier."],
        ["Überschreiben", "Gleicher Methodenkopf, neuer Rumpf in der Unterklasse", "Für Objekte der Unterklasse läuft die neue Version."],
        ["super", "<code>super(n);</code>", "Ruft den Konstruktor der Oberklasse auf."],
      ],
      quiz: [
        "Katze extends Tier überschreibt gibLaut() nicht. Was liefert new Katze(\"Minka\").gibLaut()?",
        "Das Ergebnis der Methode gibLaut() aus Tier",
        "Eine Fehlermeldung, weil Katze die Methode nicht kennt",
        "Nichts, weil die Methode in Katze fehlt",
        "Katze erbt gibLaut() von Tier. Ohne eigene Version wird die geerbte ausgeführt.",
      ],
      lab: overrideLab(),
      exercises: [whichMethod, subclassHead],
    }),
  ],
};
