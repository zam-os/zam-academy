import { fmt } from "../exercises/format";
import { TRACKS, type ExerciseGenerator, type Stage } from "../model/types";
import { STAGE_ICONS } from "../ui/icons";
import { compoundInterest, quadraticDiscriminant, sumLoopTrace } from "../lab/computing";
import {
  labAnalyseDarstellung,
  labDatentypen,
  labDokuTests,
  labOopKlassenObjekte,
  labOopVererbung,
  labProzeduralScope,
  labVerzweigungenSchleifen,
} from "../lab/labs-se";
import { buildLesson, cases, cc, explain, numberField, textField } from "./helpers";

const ALL_TRACKS = [...TRACKS.W, ...TRACKS.T];

// ─── Exercise Generators for Software Engineering, Procedural, OOP ───────────

const exZinseszinsRechnen: ExerciseGenerator = {
  id: "se-zinseszins",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let kapital = 1000;
    let p = 5;
    let jahre = 2;
    for (let i = 0; i < 8; i++) {
      kapital = rng.pick([1000, 2000, 4000]);
      p = rng.pick([2, 4, 5, 10]);
      jahre = level === 1 ? 2 : 3;
      prompt =
        level === 1
          ? `Ein Zinseszins-Struktogramm startet mit K = ${fmt(kapital, 0)} € und multipliziert in einer Schleife ${jahre}-mal mit (1 + ${p} / 100). Welches Endkapital gibt das Programm aus (kaufmännisch auf Cent gerundet)?`
          : `Ein Programm verzinst ein Startkapital von ${fmt(kapital, 0)} € über ${jahre} Jahre zu jährlich ${p} % Zinsen mit Zinseszins. Berechne das Endkapital (kaufmännisch auf Cent gerundet), gegen das dein Testfall prüft.`;
      if (prompt !== previousPrompt) break;
    }
    const answer = compoundInterest(kapital, p, jahre);
    const einfach = Math.round(kapital * (1 + (p / 100) * jahre) * 100) / 100;
    return {
      prompt,
      given: [`Startkapital K₀ = ${fmt(kapital, 0)} €`, `Zinssatz p = ${p} %`, `Laufzeit n = ${jahre} Jahre`],
      formulaHint: `Kₙ = K₀ · (1 + p/100)ⁿ = ${fmt(kapital, 0)} · ${fmt(1 + p / 100, 2)}^${jahre}`,
      fields: [
        numberField("Endkapital =", answer, "€", 2, {
          absTolerance: 0.02,
          slips: [
            { value: einfach, hint: "Du hast ohne Zinseszins (linear) gerechnet – jedes Jahr wird das neue Kapital verzinst." },
          ],
        }),
      ],
      steps: [
        `Wachstumsfaktor je Jahr: q = 1 + ${p}/100 = ${fmt(1 + p / 100, 2)}.`,
        `Nach ${jahre} Schleifendurchläufen: ${fmt(kapital, 0)} € · ${fmt(1 + p / 100, 2)}^${jahre}.`,
        `Endkapital: <strong>${fmt(answer, 2)} €</strong>.`,
      ],
    };
  },
};

const exSchleifeSumme: ExerciseGenerator = {
  id: "se-schleife-summe",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let start = 1;
    let ende = 6;
    let schritt = 1;
    for (let i = 0; i < 8; i++) {
      start = rng.int(1, 3);
      schritt = level === 1 ? 1 : 2;
      ende = start + schritt * rng.int(3, 5);
      prompt =
        level === 1
          ? `Führe den Schreibtischtest aus: <code>sum = 0; for (i = ${start}; i &lt;= ${ende}; i = i + ${schritt}) sum = sum + i;</code>. Welchen Endwert hat <code>sum</code>?`
          : `Eine Zählerschleife addiert alle Zahlen beginnend bei ${start} bis einschließlich ${ende} in Schritten von ${schritt}. Bestimme den Endwert der Summenvariable.`;
      if (prompt !== previousPrompt) break;
    }
    const trace = sumLoopTrace(start, ende, schritt);
    return {
      prompt,
      given: [`Start i = ${start}, Bedingung i ≤ ${ende}, Schrittweite = ${schritt}`],
      formulaHint: "Liste alle durchlaufenen Werte von i auf und addiere sie.",
      fields: [
        numberField("Endwert sum =", trace.sum, "", 0, {
          slips: [
            { value: trace.sum - ende, hint: "Achte auf '<=': Der Endwert wird noch mitaddiert." },
            { value: trace.iterations, hint: "Das ist die Anzahl der Durchläufe – gefragt ist die Summe." },
          ],
        }),
      ],
      steps: [
        `Durchlaufene Werte für i: ${trace.values.join(", ")} (${trace.iterations} Durchläufe).`,
        `Addition: ${trace.values.join(" + ")}.`,
        `Endwert: <strong>${trace.sum}</strong>.`,
      ],
    };
  },
};

const exDiskriminante: ExerciseGenerator = {
  id: "se-diskriminante",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let a = 1;
    let b = 4;
    let c = 3;
    for (let i = 0; i < 8; i++) {
      a = level === 1 ? 1 : rng.pick([1, 2]);
      b = rng.pick([2, 4, 6]);
      c = rng.pick([1, 2, 3, 4, 5]);
      prompt =
        level === 1
          ? `Ein Programm zur quadratischen Gleichung berechnet D = b² − 4·a·c für a = ${a}, b = ${b}, c = ${c}. Wie viele reelle Lösungen liefert die Verzweigung (0, 1 oder 2)?`
          : `Im Testfall für eine Gleichungslöser-Funktion werden a = ${a}, b = ${b} und c = ${c} übergeben. Bestimme mithilfe der Diskriminante D die erwartete Anzahl reeller Lösungen (0, 1 oder 2).`;
      if (prompt !== previousPrompt) break;
    }
    const { d, solutionCount } = quadraticDiscriminant(a, b, c);
    return {
      prompt,
      given:
        level === 1
          ? [`a = ${a}, b = ${b}, c = ${c}`, "Regel: D > 0 → 2 Lösungen, D = 0 → 1 Lösung, D < 0 → 0 Lösungen"]
          : [`a = ${a}, b = ${b}, c = ${c}`],
      formulaHint: `D = ${b}² − 4 · ${a} · ${c}`,
      fields: [
        numberField("Anzahl reeller Lösungen =", solutionCount, "", 0),
      ],
      steps: [
        `Diskriminante: D = ${b * b} − ${4 * a * c} = ${d < 0 ? "−" + Math.abs(d) : d}.`,
        d > 0 ? "D > 0 → zwei reelle Lösungen." : d === 0 ? "D = 0 → genau eine Lösung." : "D < 0 → keine reelle Lösung.",
        `Ergebnis: <strong>${solutionCount}</strong>.`,
      ],
    };
  },
};

const exDatentypDivision: ExerciseGenerator = {
  id: "se-datentyp-div",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let a = 11;
    let b = 4;
    for (let i = 0; i < 20; i++) {
      b = rng.pick([3, 4, 5]);
      a = b * rng.int(2, 5) + rng.int(1, b - 1);
      if (Math.trunc(a / b) === a % b) continue;
      prompt =
        level === 1
          ? `In einem Programm wird ganzzahlig gerechnet: <code>int q = ${a} / ${b};</code> (Ganzzahl-Division ohne Nachkommastellen). Welcher Wert steht in <code>q</code>?`
          : `Eine Funktion teilt ${a} Werkstücke gleichmäßig auf Kisten zu je ${b} Stück auf und berechnet mit dem Modulo-Operator <code>rest = ${a} % ${b}</code> die übrigen Werkstücke. Welchen Wert hat <code>rest</code>?`;
      if (prompt !== previousPrompt) break;
    }
    const answer = level === 1 ? Math.trunc(a / b) : a % b;
    return {
      prompt,
      given: [`a = ${a}, b = ${b}`],
      formulaHint: level === 1 ? "Ganzzahl-Division schneidet Nachkommastellen ab (abrunden für positive Zahlen)." : "Modulo (%) liefert den Divisionsrest.",
      fields: [
        numberField(level === 1 ? "q =" : "rest =", answer, "", 0, {
          slips: [
            { value: level === 1 ? a % b : Math.trunc(a / b), hint: "Verwechsle nicht Ganzzahl-Quotient (div) und Divisionsrest (mod)." },
          ],
        }),
      ],
      steps: [
        `${a} : ${b} = ${Math.trunc(a / b)} Rest ${a % b}.`,
        level === 1 ? `Die Ganzzahl-Division speichert nur den ganzzahligen Anteil.` : `Der Modulo-Operator liefert den Rest.`,
        `Ergebnis: <strong>${answer}</strong>.`,
      ],
    };
  },
};

const exOopGrundbegriff: ExerciseGenerator = {
  id: "oop-grundbegriff-text",
  make(rng, level, previousPrompt) {
    const bank1 = [
      { p: "Mit welchem Zugriffsmodifizierer (englisch, kleingeschrieben) kapselst du ein Attribut, sodass nur Methoden derselben Klasse direkt darauf zugreifen?", a: ["private"], h: "Im UML-Klassendiagramm entspricht das dem Bindestrich (-)." },
      { p: "Wie heißt der Bauplan in der objektorientierten Programmierung, aus dem einzelne Objekte erzeugt werden?", a: ["Klasse"], h: "Aus ihr werden konkrete Instanzen erzeugt." },
    ];
    const bank2 = [
      { p: "Wie heißt das Prinzip, Attribute vor direktem Fremdzugriff zu schützen und Änderungen nur über kontrollierte Methoden zuzulassen?", a: ["Kapselung", "Datenkapselung"], h: "Sichert gültige Objektzustände (z. B. kein negativer Tankinhalt)." },
      { p: "Wie heißt ein konkretes Exemplar einer Klasse im Arbeitsspeicher mit eigenen Attributwerten?", a: ["Objekt", "Instanz"], h: "Wird zur Laufzeit mit dem Konstruktor (z. B. new) erzeugt." },
    ];
    const pool = level === 1 ? bank1 : bank2;
    const pick = rng.pick(pool.filter((x) => x.p !== previousPrompt));
    return {
      prompt: pick.p,
      given: ["Fachbegriff aus der objektorientierten Programmierung"],
      formulaHint: pick.h,
      fields: [textField("Begriff =", pick.a, "Fachbegriff")],
      steps: [pick.h, "Gesuchter Fachbegriff:", `<strong>${pick.a[0]}</strong>`],
    };
  },
};

const exOopVererbungKeyword: ExerciseGenerator = {
  id: "oop-vererbung-text",
  make(rng, level, previousPrompt) {
    const bank1 = [
      { p: "Welches Fachwort bezeichnet das Ableiten einer spezialisierten Unterklasse von einer vorhandenen Basisklasse?", a: ["Vererbung"], h: "Im UML-Klassendiagramm dargestellt als Pfeil mit nicht ausgefüllter Dreiecksspitze." },
      { p: "Wie heißt die spezielle Methode, die beim Erzeugen eines Objekts mit new die Anfangswerte der Attribute setzt?", a: ["Konstruktor"], h: "Trägt in Java/C++ denselben Namen wie die Klasse." },
    ];
    const bank2 = [
      { p: "Welcher Zugriffsmodifizierer (englisch, kleingeschrieben, UML #) erlaubt direkten Zugriff für die eigene Klasse und abgeleitete Klassen, sperrt aber fremden Code aus?", a: ["protected"], h: "Liegt zwischen private (-) und public (+)." },
      { p: "Wie heißt die allgemeinere Oberklasse (z. B. Konto), von der Girokonto und Sparkonto gemeinsame Merkmale erben?", a: ["Basisklasse", "Oberklasse", "Superklasse"], h: "Der UML-Vererbungspfeil zeigt immer auf diese Klasse." },
    ];
    const pool = level === 1 ? bank1 : bank2;
    const pick = rng.pick(pool.filter((x) => x.p !== previousPrompt));
    return {
      prompt: pick.p,
      given: ["Fachbegriff aus Implementierung & Vererbung (OOP)"],
      formulaHint: pick.h,
      fields: [textField("Begriff =", pick.a, "Fachbegriff")],
      steps: [pick.h, "Gesuchter Fachbegriff:", `<strong>${pick.a[0]}</strong>`],
    };
  },
};

// ─── Stages 4, 9, 10 Definitions ────────────────────────────────────────────

export const STAGES_SE: Stage[] = [
  {
    id: "softwareentwicklung",
    stageNumber: 4,
    module: "4",
    title: "Grundlagen der Softwareentwicklung",
    subtitle: "Probleme modellieren, strukturiert programmieren, dokumentieren und testen",
    icon: STAGE_ICONS.software,
    badgeTitle: "Softwareentwicklung",
    hours: 24,
    lbByPath: { W: "8", T: "1" },
    compulsoryPaths: ["T"],
    lehrplanLabel: "ca. 24 Std. · Pflicht (T) · optional (W, IW, S, ABU, GH)",
    lessons: [
      buildLesson("softwareentwicklung", "4", 1, {
        id: "inf12-se-analyse-darstellung",
        tracks: ALL_TRACKS,
        lbByPath: { W: "8", T: "1" },
        lehrplan: "Inf12 LB 1 (T · Pflicht) · LB 8 (W, IW, S, ABU, GH · optional): Grundlagen der Softwareentwicklung",
        title: "Probleme analysieren: Struktogramm und PAP",
        subtitle: "Problemstellungen aus Wirtschaft, Mathematik und Technik algorithmisch modellieren",
        why: "Gute Software entsteht zuerst auf dem Papier: Wer Eingaben, Verarbeitung und Ausgaben im PAP oder Struktogramm klärt, programmiert deutlich fehlerfreier – unabhängig von der Programmiersprache.",
        conceptDiagram: {
          title: "Vom Problem zum lauffähigen Algorithmus",
          caption: "Analyse, grafische Darstellung und Umsetzung in Code bauen schrittweise aufeinander auf.",
          layout: "flow",
          parts: [
            {
              id: "eva",
              shortLabel: "Analyse (EVA)",
              title: "Problem zerlegen nach Eingabe – Verarbeitung – Ausgabe",
              summary: "Bestimme zuerst exakt, welche Eingabedaten vorliegen, welche Formel oder Fallunterscheidung gilt und welches Ergebnis erwartet wird.",
              example: "Zinseszins: Eingabe K₀, p, n → Verarbeitung K · (1 + p/100)ⁿ → Ausgabe Kₙ.",
            },
            {
              id: "pap",
              shortLabel: "PAP (Fluss)",
              title: "Programmablaufplan (DIN 66001)",
              summary: "Zeigt den Ablauf mit Symbolen: abgerundetes Rechteck (Start/Ende), Parallelogramm (Ein-/Ausgabe), Rechteck (Operation), Raute (Entscheidung).",
              example: "Raute ‚D > 0?‘ verzweigt auf 2 Lösungen oder weitere Prüfung ‚D = 0?‘.",
            },
            {
              id: "struktogramm",
              shortLabel: "Struktogramm",
              title: "Nassi-Shneiderman-Diagramm",
              summary: "Verschachtelt Blöcke ohne Sprungpfeile und erzwingt automatisch strukturierte Programmierung (Sequenz, Verzweigung, Schleife).",
              example: "Schleifenblock ‚Zähle Jahr von 1 bis n‘ umschließt ‚K ← K · 1,05‘.",
            },
          ],
        },
        html: explain(
          [
            "Bevor du Code in einer Programmiersprache wie Python, Java, C, C++ oder JavaScript schreibst, analysierst du die fachliche Problemstellung aus Wirtschaft (z. B. <strong>Zinseszins</strong>), Mathematik (z. B. <strong>quadratische Gleichungen</strong>) oder Technik (z. B. <strong>Bewegungsvorgänge</strong>). Leitfrage ist stets das <strong>EVA-Prinzip</strong>: Welche Eingaben, welche Verarbeitungsschritte und welche Ausgaben werden benötigt?",
            "Für die sprachunabhängige Modellierung nutzt du <strong>programmorientierte Darstellungen</strong>: Ein <strong>Programmablaufplan (PAP)</strong> stellt den Kontrollfluss über genormte Symbole und Pfeile dar (Start/Ende, Ein-/Ausgabe, Verarbeitung, Verzweigung als Raute). Ein <strong>Struktogramm</strong> (Nassi-Shneiderman-Diagramm) kommt völlig ohne Pfeile aus und schachtelt Sequenzen, Verzweigungen und Schleifen direkt in Blöcke.",
            "Beide Darstellungen zeigen denselben Algorithmus, aber das Struktogramm verhindert unübersichtliche Sprünge (‚Spaghetti-Code‘) bereits beim Entwurf.",
          ],
          "Bei einer quadratischen Gleichung <code>a·x² + b·x + c = 0</code> (mit <code>a ≠ 0</code>) berechnet der Algorithmus zuerst die Diskriminante <code>D = b² − 4·a·c</code>. Für <code>a = 1, b = 4, c = 3</code> ergibt sich <code>D = 16 − 12 = 4 &gt; 0</code> → die Verzweigung meldet 2 reelle Lösungen.",
          "Erst das Problem analysieren (EVA), dann sprachunabhängig im PAP oder Struktogramm modellieren – und erst danach in einer Programmiersprache implementieren.",
        ),
        rule: "Analyse (EVA) → programmorientierte Darstellung (PAP oder Struktogramm) → Implementierung in einer modernen Programmiersprache.",
        terms: [
          ["PAP", "Programmablaufplan mit Symbolen und Flusslinien", "Raute = Verzweigung, Rechteck = Verarbeitung"],
          ["Struktogramm", "Blockorientiertes Nassi-Shneiderman-Diagramm", "erzwingt strukturierte Kontrollblöcke ohne Sprünge"],
          ["Algorithmus", "Eindeutige, endliche Handlungsvorschrift", "löst eine Klasse von Problemstellungen schrittweise"],
        ],
        quiz: [
          "Welches Symbol steht im Programmablaufplan (PAP) für eine Verzweigung bzw. Bedingungsprüfung?",
          "Eine Raute (Rhombus) mit Ausgängen für wahr und falsch",
          "Ein einfaches Rechteck",
          "Ein Kreis mit Doppelrand",
          "Im PAP nach DIN 66001 markiert eine Raute jede Entscheidung (Verzweigung oder Schleifenbedingung).",
        ],
        lab: labAnalyseDarstellung,
        exercises: [
          exZinseszinsRechnen,
          exDiskriminante,
        ],
      }),
      buildLesson("softwareentwicklung", "4", 2, {
        id: "inf12-se-datentypen-operatoren",
        tracks: ALL_TRACKS,
        lbByPath: { W: "8", T: "1" },
        lehrplan: "Inf12 LB 1 (T · Pflicht) · LB 8 (W, IW, S, ABU, GH · optional): Grundlagen der Softwareentwicklung",
        title: "Datentypen, Zuweisungen und Grundfunktionen",
        subtitle: "Einfache Datentypen sicher wählen, Operationen ausführen und Ein-/Ausgaben gestalten",
        why: "Ein falscher Datentyp – etwa Ganzzahl statt Gleitkommazahl oder Text statt Zahl – verfälscht Berechnungen leise oder führt zu Laufzeitfehlern.",
        conceptDiagram: {
          title: "Einfache Datentypen im Überblick",
          caption: "Der Datentyp bestimmt Speicherbedarf, Wertebereich und erlaubte Operationen.",
          layout: "hub",
          parts: [
            {
              id: "zahlen",
              shortLabel: "int & float/double",
              title: "Ganzzahlen und Gleitkommazahlen",
              summary: "int speichert exakte ganze Zahlen (Stückzahlen, Zähler); float/double speichert Kommazahlen für Messwerte (für exakte Geldbeträge: Cent/Festkomma).",
              example: "int anzahl = 5;  double strecke = 12.50;",
            },
            {
              id: "text",
              shortLabel: "char & String",
              title: "Zeichen und Zeichenketten",
              summary: "char speichert ein einzelnes Zeichen, String eine beliebig lange Textfolge. Der Operator + verkettet Texte statt sie zu addieren.",
              example: "\"7\" + \"2\" ergibt \"72\", nicht 9!",
            },
            {
              id: "bool",
              shortLabel: "boolean",
              title: "Wahrheitswerte (true / false)",
              summary: "boolean speichert genau zwei Zustände und ist das Ergebnis von Vergleichen (<, <=, ==, !=) sowie logischen Verknüpfungen (AND, OR, NOT).",
              example: "boolean bestanden = punkte >= 50;",
            },
          ],
        },
        html: explain(
          [
            "Eine <strong>Variable</strong> ist ein benannter Speicherplatz mit einem <strong>Datentyp</strong>. Die wichtigsten einfachen Datentypen sind Ganzzahlen (<code>int</code>), Gleitkommazahlen (<code>float</code>/<code>double</code>), Einzelzeichen (<code>char</code>), Zeichenketten (<code>String</code>) und Wahrheitswerte (<code>boolean</code>).",
            "Eine <strong>Zuweisung</strong> wie <code>gesamt = menge * preis</code> wertet immer zuerst die rechte Seite aus und speichert das Ergebnis in der Variable links. Achte auf den Unterschied zwischen Zuweisung (<code>=</code> bzw. im Struktogramm <code>←</code>) und Vergleich auf Gleichheit (<code>==</code>).",
            "Bei <strong>Grundfunktionen</strong> spielen die Operationen auf dem gewählten Datentyp sowie <strong>Ein- und Ausgabe</strong> zusammen: Benutzereingaben liegen oft zunächst als Text (<code>String</code>) vor und müssen vor Rechenoperationen in eine Zahl umgewandelt (geparst) werden. Bei Ganzzahl-Division (<code>7 div 2 = 3</code>) gehen Nachkommastellen verloren; der Modulo-Operator (<code>7 mod 2 = 1</code>) liefert den Rest.",
          ],
          "Für <code>int a = 7</code> und <code>int b = 2</code> gilt: Ganzzahl-Division <code>a div b = 3</code>, Modulo <code>a mod b = 1</code>, Gleitkomma-Division <code>7.0 / 2.0</code> ergibt 3,5, Textverkettung <code>\"7\" + \"2\" = \"72\"</code> und Vergleich <code>7 &gt; 2</code> ergibt <code>true</code>.",
          "Wähle den Datentyp passend zur Fachgröße: int für Zählwerte, float/double für Mess- und Kommawerte, String für Texte und Postleitzahlen, boolean für Bedingungen.",
        ),
        rule: "Datentyp legt Wertebereich und Operationen fest: int (div/mod), float/double (Kommazahlen), String (Textverkettung), boolean (Vergleiche).",
        terms: [
          ["Zuweisung", "Variable = Ausdruck (z. B. x = x + 1)", "wertet rechts aus und überschreibt den Speicherplatz links"],
          ["Ganzzahl-Division & Modulo", "div liefert Ganzzahlteil, mod (%) den Rest", "z. B. 11 div 4 = 2 und 11 mod 4 = 3"],
          ["Typumwandlung (Parsing)", "Umwandeln von Eingabetext in int/double", "nötig, damit aus Texteingaben gerechnet werden kann"],
        ],
        quiz: [
          "Warum speicherst du eine deutsche Postleitzahl wie 01067 (Dresden) besser als String statt als int?",
          "Weil bei int die führende Null verloren geht und mit Postleitzahlen nicht gerechnet wird",
          "Weil int keine fünfstelligen Zahlen speichern kann",
          "Weil Strings weniger Speicher brauchen als ein einzelnes Bit",
          "Führende Nullen werden bei Ganzzahlen gestrichen (01067 würde zu 1067); außerdem sind Postleitzahlen Identifikatoren, keine Rechengrößen.",
        ],
        lab: labDatentypen,
        exercises: [
          exDatentypDivision,
          cases(
            "datentyp-wahl",
            [
              cc("Welcher Datentyp passt am besten, um zu speichern, ob ein Nutzer seine E-Mail-Adresse bestätigt hat?", "boolean", ["double", "char"], "Es gibt genau zwei Zustände (bestätigt / nicht bestätigt) – dafür ist boolean geschaffen.", "Wie viele mögliche Werte hat eine Ja/Nein-Aussage?"),
              cc("Ein Programm liest die Eingabe \"12\" und \"8\" als Text ein und berechnet <code>eingabe1 + eingabe2</code> ohne Typumwandlung. Was ist das Ergebnis?", "\"128\" (Zeichenketten-Verkettung)", ["20", "4"], "Auf zwei Strings wirkt + als Verkettung statt als arithmetische Addition.", "Prüfe den Datentyp der beiden Operanden."),
            ],
            [
              cc("Ein Programm berechnet den Durchschnitt dreier ganzzahliger Punktzahlen mit <code>double mittel = (p1 + p2 + p3) / 3;</code> in Java/C++. Für 4, 5, 5 gibt es 4,0 statt 4,67 aus. Warum?", "Weil (p1 + p2 + p3) und 3 beide int sind und die Ganzzahl-Division vor der Zuweisung an double stattfindet", ["Weil double keine Nachkommastellen speichern kann", "Weil die Klammern falsch gesetzt sind"], "Erst durch <code>3.0</code> (Gleitkommaliteral) oder einen Cast auf double wird reell dividiert.", "Mit welchen Datentypen wird der Ausdruck rechts vom Gleichheitszeichen ausgewertet?"),
              cc("Was bewirkt die Anweisung <code>zaehler = zaehler + 1;</code> im Speicher?", "Der alte Wert von zaehler wird gelesen, um 1 erhöht und zurück in zaehler gespeichert", ["Sie prüft mathematisch, ob zaehler gleich zaehler + 1 ist (immer falsch)", "Sie legt eine zweite Variable namens zaehler an"], "Das einfache = ist eine Zuweisung (keine mathematische Gleichung): zuerst rechte Seite berechnen, dann links speichern.", "Unterscheide Zuweisung (=) von Gleichheitsprüfung (==)."),
            ],
          ),
        ],
      }),
      buildLesson("softwareentwicklung", "4", 3, {
        id: "inf12-se-verzweigungen-schleifen",
        tracks: ALL_TRACKS,
        lbByPath: { W: "8", T: "1" },
        lehrplan: "Inf12 LB 1 (T · Pflicht) · LB 8 (W, IW, S, ABU, GH · optional): Grundlagen der Softwareentwicklung",
        title: "Verzweigungen und Schleifen implementieren",
        subtitle: "Ein-, Zwei-, Mehrfachverzweigungen sowie Zähler- und bedingungsgesteuerte Schleifen",
        why: "Erst Kontrollstrukturen machen Programme intelligent: Sie reagieren flexibel auf Eingaben und verarbeiten tausende Datensätze automatisch in Sekundenbruchteilen.",
        conceptDiagram: {
          title: "Kontrollstrukturen im Überblick",
          caption: "Jeder strukturierte Algorithmus besteht aus Sequenz, Verzweigung und Schleife.",
          layout: "flow",
          parts: [
            {
              id: "verzweigung",
              shortLabel: "Verzweigung",
              title: "Ein-, Zwei- und Mehrfachverzweigung",
              summary: "if prüft eine Bedingung, if-else wählt zwischen zwei Pfaden, else-if / switch-case unterscheidet beliebig viele Fälle.",
              example: "Notenpunkte → Sehr gut / Gut / Befriedigend / …",
            },
            {
              id: "zaehler",
              shortLabel: "Zählerschleife (for)",
              title: "Zählergesteuerte Schleife",
              summary: "Eignet sich, wenn die Anzahl der Wiederholungen vorab bekannt ist (Startwert, Abbruchbedingung, Schrittweite).",
              example: "for (int jahr = 1; jahr <= 5; jahr++) kapital *= 1.05;",
            },
            {
              id: "bedingung",
              shortLabel: "Bedingungsschleife",
              title: "Kopf- (while) vs. Fußgesteuert (do-while)",
              summary: "while prüft vor dem ersten Durchlauf (0 oder mehr Durchläufe); do-while prüft am Ende (mindestens 1 Durchlauf).",
              example: "Passworteingabe wiederholen, bis Eingabe korrekt ist (do-while).",
            },
          ],
        },
        html: explain(
          [
            "Mit <strong>Verzweigungen</strong> steuert dein Programm, welche Anweisungen unter welcher Bedingung laufen: Die <em>einseitige Verzweigung</em> (<code>if</code>) führt einen Block nur bei erfüllter Bedingung aus. Die <em>zweiseitige Verzweigung</em> (<code>if … else</code>) wählt genau einen von zwei Wegen. Die <em>Mehrfachverzweigung</em> (<code>if … else if … else</code> oder <code>switch</code>) deckt mehrere disjunkte Fälle ab.",
            "Mit <strong>Schleifen</strong> wiederholst du Anweisungen automatisch: Ist die Anzahl der Durchläufe vorher bekannt (z. B. 5 Jahre Zinseszins), wählst du eine <strong>zählergesteuerte Schleife</strong> (<code>for</code>). Hängt das Ende von einem Ereignis oder Zielwert ab (z. B. ‚so lange verzinsen, bis das Kapital verdoppelt ist‘), nutzt du eine <strong>bedingungsgesteuerte Schleife</strong>: <code>while</code> prüft <em>vor</em> dem Durchlauf (kopfgesteuert, evtl. 0 Durchläufe), <code>do … while</code> prüft <em>nach</em> dem Durchlauf (fußgesteuert, mindestens 1 Durchlauf).",
            "Achte bei jeder Schleife auf die <strong>Terminierung</strong>: Die Laufvariable muss sich im Schleifenkörper so verändern, dass die Abbruchbedingung sicher erreicht wird – sonst entsteht eine <em>Endlosschleife</em>.",
          ],
          "Schreibtischtest für <code>sum = 0; for (i = 2; i &lt;= 10; i = i + 2) sum = sum + i;</code>:<br>Durchlauf 1: <code>i = 2, sum = 2</code> · Durchlauf 2: <code>i = 4, sum = 6</code> · Durchlauf 3: <code>i = 6, sum = 12</code> · Durchlauf 4: <code>i = 8, sum = 20</code> · Durchlauf 5: <code>i = 10, sum = 30</code>. Bei <code>i = 12</code> endet die Schleife.",
          "Nutze for bei bekannter Durchlaufzahl, while bei vorab zu prüfender Bedingung (0..n-mal) und do-while, wenn der Körper mindestens einmal laufen muss (1..n-mal).",
        ),
        rule: "for = bekannte Durchlaufzahl; while = kopfgesteuert (0..n Durchläufe); do-while = fußgesteuert (1..n Durchläufe); jede Schleife muss terminieren.",
        terms: [
          ["Mehrfachverzweigung", "if / else if / else oder switch-case", "prüft mehrere Fälle in klarer Reihenfolge"],
          ["Kopf- vs. Fußgesteuert", "while (0..n) vs. do-while (1..n)", "entscheidet, ob vor oder nach dem Block geprüft wird"],
          ["Schreibtischtest", "Zustandstabelle aller Variablen je Schritt", "deckt Logik- und Off-by-one-Fehler früh auf"],
        ],
        quiz: [
          "Ein Programm soll eine PIN so lange vom Benutzer einlesen, bis sie korrekt ist (die Eingabe muss mindestens einmal erfolgen). Welche Schleife passt ideal?",
          "Fußgesteuerte Schleife (do … while)",
          "Zählerschleife mit genau 10 festen Durchläufen (for)",
          "Eine einseitige if-Verzweigung ohne Schleife",
          "Da mindestens eine Eingabe vor der Prüfung stattfinden muss und die Anzahl der Versuche vorher unbekannt ist, passt do … while optimal.",
        ],
        lab: labVerzweigungenSchleifen,
        exercises: [
          exSchleifeSumme,
          cases(
            "kontrollstruktur-wahl",
            [
              cc("Du willst berechnen, nach wie vielen Jahren sich ein Startkapital von 1.000 € bei 4 % Zinsen verdoppelt hat. Die genaue Jahreszahl kennst du vorab nicht. Welche Schleife passt?", "Kopfgesteuerte Bedingungsschleife (while kapital < 2000)", ["Einseitige Verzweigung (if)", "Zwei getrennte Sequenzen ohne Schleife"], "Da das Ende von der Bedingung kapital < 2000 abhängt, ist while die natürliche Struktur.", "Ist die Durchlaufzahl vorher bekannt oder bedingungsabhängig?"),
              cc("Was passiert in der Schleife <code>int i = 1; while (i &lt;= 5) { ausgabe(i); }</code>?", "Eine Endlosschleife, weil i nie erhöht wird und i <= 5 dauerhaft wahr bleibt", ["Die Schleife gibt die Zahlen 1 bis 5 aus und endet", "Die Schleife wird nullmal ausgeführt"], "Im Schleifenkörper fehlt i = i + 1, daher wird die Abbruchbedingung nie erreicht.", "Verändert sich die geprüfte Variable innerhalb der Schleife?"),
            ],
            [
              cc("In einer Rabattstaffel prüft jemand: <code>if (wert &gt;= 50) rabatt = 5; else if (wert &gt;= 200) rabatt = 15;</code>. Was passiert bei wert = 300?", "Es werden fälschlich nur 5 % Rabatt vergeben, weil der erste Zweig (>= 50) bereits zutrifft", ["Es werden korrekt 15 % Rabatt vergeben", "Das Programm stürzt mit einem Syntaxfehler ab"], "Bei else-if-Ketten wird der erste wahre Zweig gewählt – Schwellenwerte müssen absteigend (>= 200 zuerst) geprüft werden.", "Welcher Zweig einer else-if-Kette wird zuerst ausgewertet?"),
              cc("Worin unterscheiden sich <code>while (x &gt; 0)</code> und <code>do { … } while (x &gt; 0)</code>, wenn x zu Beginn den Wert 0 hat?", "while läuft 0-mal, do-while läuft genau 1-mal", ["Beide laufen 0-mal", "while läuft 1-mal, do-while läuft 0-mal"], "Kopfgesteuerte Schleifen prüfen vor dem Eintritt, fußgesteuerte erst am Ende des ersten Durchlaufs.", "Wann wird die Bedingung jeweils geprüft?"),
            ],
          ),
        ],
      }),
      buildLesson("softwareentwicklung", "4", 4, {
        id: "inf12-se-doku-tests",
        tracks: ALL_TRACKS,
        lbByPath: { W: "8", T: "1" },
        lehrplan: "Inf12 LB 1 (T · Pflicht) · LB 8 (W, IW, S, ABU, GH · optional): Grundlagen der Softwareentwicklung",
        title: "Programmtext dokumentieren und mit Testfällen prüfen",
        subtitle: "Lesbarer Code, gezielte Kommentare und systematische Softwaretests",
        why: "Programme werden viel häufiger gelesen und geändert als neu geschrieben – und erst systematische Testfälle (Normal-, Grenz- und Fehlerfälle) beweisen, dass ein Programm verlässlich arbeitet.",
        conceptDiagram: {
          title: "Drei Säulen verlässlicher Programme",
          caption: "Strukturierter Code, treffende Kommentare und durchdachte Testfälle gehören zusammen.",
          layout: "balance",
          parts: [
            {
              id: "stil",
              shortLabel: "Übersichtlicher Code",
              title: "Sprechende Bezeichner & Einrückung",
              summary: "Eindeutige Variablennamen (endkapital statt x1), konsistente Einrückung und Leerzeilen machen die Logik sofort lesbar.",
              example: "const double RABATT_SCHWELLE = 100.0;",
            },
            {
              id: "kommentar",
              shortLabel: "Sinnvolle Kommentare",
              title: "Zweck und Besonderheiten dokumentieren",
              summary: "Kommentare erklären das ‚Warum‘ (Annahmen, Einheiten, Schnittstellen), nicht offensichtliche Einzelzeilen wie ‚erhöhe i um 1‘.",
              example: "// Berechnet den Bruttobetrag ab 100 € inkl. 10 % Mengenrabatt",
            },
            {
              id: "tests",
              shortLabel: "Testfälle (Soll/Ist)",
              title: "Normal-, Grenz- und Fehlerfälle",
              summary: "Jeder Testfall definiert Eingabe, erwartete Soll-Ausgabe und prüft das Ist-Ergebnis gezielt auch an Grenzen (z. B. genau 100 €) und bei Fehleingaben.",
              example: "Eingabe 100 € → Soll 90,00 € (deckt > statt >= sofort auf!).",
            },
          ],
        },
        html: explain(
          [
            "Ein <strong>übersichtlicher Programmtext</strong> spart bei jeder Fehlersuche und Erweiterung Zeit: Verwende sprechende Bezeichner (<code>bruttoBetrag</code> statt <code>b2</code>), eine einheitliche Einrückung aller Blöcke und benannte Konstanten statt unerklärter ‚magischer Zahlen‘.",
            "<strong>Kommentare</strong> dokumentieren zentrale Elemente – etwa den Zweck eines Programmabschnitts, Einheiten von Eingaben oder besondere Fachregeln. Vermeide überflüssige Kommentare, die nur den Code wörtlich übersetzen.",
            "Um die Korrektheit zu prüfen, entwirfst du <strong>Testfälle</strong> mit fester Eingabe und vorher berechneter <em>Soll-Ausgabe</em>. Ein gutes Testset enthält immer drei Kategorien: <strong>Normalfälle</strong> (typische Eingaben aus jedem Zweig), <strong>Grenzfälle</strong> (exakt an Schwellenwerten wie 0 oder 100, wo <code>&gt;</code> und <code>&gt;=</code> sich unterscheiden) sowie <strong>Fehlerfälle</strong> (z. B. negative Mengen oder Division durch 0).",
          ],
          "Rabattregel: ‚Ab 100 € Einkaufswert 10 % Rabatt‘. Ein Testset mit <code>50 € → 50 €</code> (Normalfall), <code>100 € → 90 €</code> (Grenzfall), <code>200 € → 180 €</code> (Normalfall) und <code>−20 € → Fehler</code> (Fehlerfall) entlarvt einen <code>&gt;</code>-Bug sofort beim Grenzfall <code>100 €</code>.",
          "Lesbarer Code nutzt sprechende Bezeichner, klare Einrückung und zweckorientierte Kommentare. Gründliche Tests prüfen Normal-, Grenz- und Fehlerfälle gegen vorher bestimmte Soll-Werte.",
        ),
        rule: "Gute Softwaretests kombinieren Normalfälle, Grenzfälle (an Schwellenwerten) und Fehlerfälle mit klarem Soll-Ist-Vergleich; Kommentare erklären das Warum.",
        terms: [
          ["Grenzfall-Test", "Test exakt auf und neben einer Schwelle", "deckt Off-by-one-Fehler (> statt >=) zuverlässig auf"],
          ["Soll-Ist-Vergleich", "Erwartetes Ergebnis vs. Programmausgabe", "Grundprinzip jedes reproduzierbaren Softwaretests"],
          ["Wartbarkeit", "Lesbarkeit, Struktur und Dokumentation", "ermöglicht fehlerfreie Wiederverwendung und Pflege"],
        ],
        quiz: [
          "Ein Programm soll ab einschließlich 18 Jahren Zugang gewähren. Welcher Testfall deckt eine falsche Bedingung (alter > 18 statt alter >= 18) am sichersten auf?",
          "Der Grenzfall alter = 18",
          "Der Normalfall alter = 25",
          "Der Normalfall alter = 12",
          "Für 12 und 25 liefern > 18 und >= 18 identische Ergebnisse; erst der Grenzfall alter = 18 trennt die richtige von der falschen Bedingung.",
        ],
        lab: labDokuTests,
        exercises: [
          cases(
            "testfaelle-waehlen",
            [
              cc("Eine Versandkostenfunktion berechnet bis einschließlich 50 € Warenwert 4,90 € Versand, darüber 0 €. Welches Testfall-Paar prüft die Grenze am besten?", "50,00 € (Soll: 4,90 €) und 50,01 € (Soll: 0,00 €)", ["10,00 € und 20,00 €", "100,00 € und 250,00 €"], "Grenzwerte testen exakt die Übergangsstelle zwischen zwei Verzweigungen.", "Wo genau wechselt das Verhalten der Funktion?"),
              cc("Welcher Kommentar verbessert die Wiederverwendbarkeit einer Funktion wirklich?", "// Gibt den Bruttobetrag in Euro zurück; lehnt negative Beträge ab", ["// addiert 1 zu i", "// Ende der Datei"], "Gute Kommentare erklären Zweck, Einheiten und Randbedingungen statt offensichtlicher Syntax.", "Was hilft einer anderen Entwicklerin in sechs Monaten?"),
            ],
            [
              cc("Ein Programm zur Notenberechnung hat alle 5 Normalfall-Tests mit Werten zwischen 20 und 80 Punkten bestanden. Warum kann es trotzdem noch einen schweren Fehler enthalten?", "Weil Grenzfälle (0 und 100 Punkte) sowie Fehlerfälle (negative Punkte oder > 100) nicht getestet wurden", ["Weil 5 Testfälle technisch nicht gleichzeitig laufen dürfen", "Weil Kommentare noch nicht übersetzt wurden"], "Fehler verstecken sich besonders häufig an Bereichsgrenzen und bei unerwarteten Eingaben.", "Welche Testfall-Kategorien fehlen im Testprotokoll?"),
              cc("Du liest in einem fremden Programm: <code>double r = a * 0.19; double g = a + r;</code>. Wie verbesserst du Lesbarkeit und Wartbarkeit am wirksamsten?", "Sprechende Bezeichner (netto, ustSatz, umsatzsteuer, brutto) und eine benannte Konstante UST_SATZ = 0.19 verwenden", ["Alle Anweisungen ohne Leerzeichen in eine einzige Zeile schreiben", "Hinter jedes Zeichen einen Kommentar setzen"], "Sprechende Namen und Konstanten machen den Code selbsterklärend und bei Steuersatzänderungen leicht pflegbar.", "Wie vermeidest du kryptische Abkürzungen und magische Zahlen?"),
            ],
          ),
          cases(
            "testprotokoll-bewerten",
            [
              cc("Was gehört zwingend in einen vollständigen Testfall?", "Testeingabe, erwartete Soll-Ausgabe und tatsächliche Ist-Ausgabe (inkl. Befund)", ["Nur die Eingabe ohne erwartetes Ergebnis", "Nur der Name des Betriebssystems"], "Ohne vorher festgelegte Soll-Ausgabe lässt sich nicht objektiv prüfen, ob das Programm korrekt arbeitet.", "Woran erkennst du objektiv, ob ein Test bestanden ist?"),
              cc("Warum solltest du Testfälle idealerweise aus der Problembeschreibung ableiten und nicht erst aus dem eigenen fertigen Code ablesen?", "Weil sonst Denkfehler aus dem Code unbemerkt in die Testfälle übernommen werden", ["Weil der Code beim Testen sonst gelöscht wird", "Weil Programmiersprachen keine Testfälle zulassen"], "Fachliche Anforderungen liefern unabhängige Soll-Werte (Black-Box-Sicht).", "Woher stammen die verbindlichen fachlichen Soll-Ergebnisse?"),
            ],
            [
              cc("Eine Funktion berechnet die Geschwindigkeit v = s / t. Welcher Fehlerfall muss unbedingt getestet werden?", "t = 0 (Division durch null) sowie negative Zeitwerte", ["s = 100 und t = 10", "s = 50 und t = 5"], "Eine Division durch t = 0 führt ohne Abfangprüfung zum Absturz oder zu ungültigen Ergebnissen.", "Welche Eingabe ist mathematisch oder physikalisch unzulässig?"),
              cc("Nach einer Fehlerbehebung im Rabattcode bestehen die neuen Grenzwerttests. Was solltest du zusätzlich tun?", "Alle bisherigen Testfälle erneut ausführen (Regressionstest), um sicherzustellen, dass nichts anderes kaputtging", ["Die alten Testfälle sofort löschen", "Kommentare entfernen, um Speicher zu sparen"], "Wiederholtes Ausführen aller Testfälle verhindert, dass eine Korrektur an anderer Stelle neue Bugs einführt.", "Wie stellst du sicher, dass frühere Funktionen intakt bleiben?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "prozedural",
    stageNumber: 9,
    module: "9",
    title: "Prozedurale Programmierung",
    subtitle: "Komplexe Probleme in Funktionen zerlegen und Gültigkeitsbereiche beherrschen",
    icon: STAGE_ICONS.prozedural,
    badgeTitle: "Prozedural",
    hours: 8,
    lbByPath: { W: "9", T: "9" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 8 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("prozedural", "9", 1, {
        id: "inf12-proz-zerlegung-funktionen",
        tracks: ALL_TRACKS,
        lbByPath: { W: "9", T: "9" },
        lehrplan: "Inf12 LB 9 (W, IW, S, ABU, GH · optional) · LB 9 (T · optional): Prozedurale Programmierung",
        title: "Problemzerlegung, Funktionen und Scope",
        subtitle: "Teilprobleme mit Unterprogrammen lösen, lokale/globale Variablen trennen und verifizieren",
        why: "Sobald Programme über wenige Zeilen hinauswachsen, wird unstrukturierter Code unbeherrschbar. Durch Zerlegung in eigene Funktionen entstehen überschaubare, einzeln testbare Bausteine.",
        conceptDiagram: {
          title: "Prinzip der prozeduralen Programmierung",
          caption: "Top-down zerlegen, gekapselt implementieren und im Hauptprogramm zusammenführen.",
          layout: "hub",
          parts: [
            {
              id: "zerlegen",
              shortLabel: "Zerlegen (Top-down)",
              title: "Komplexes Problem in Teilprobleme teilen",
              summary: "Große Aufgaben (z. B. Rechnungsberechnung) werden in kleine, klar abgegrenzte Teilaufgaben zerlegt.",
              example: "Teilproblem 1: Rabatt berechnen · Teilproblem 2: Umsatzsteuer addieren.",
            },
            {
              id: "funktion",
              shortLabel: "Funktion & Schnittstelle",
              title: "Parameter rein, Rückgabewert raus",
              summary: "Funktionen (Routinen/Prozeduren) erhalten Eingaben als Parameter und liefern ihr Ergebnis über return zurück – mehrfach wiederverwendbar.",
              example: "double rabattPreis(double netto, double prozent) { return netto * (1 - prozent / 100); }",
            },
            {
              id: "scope",
              shortLabel: "Lokal vs. Global",
              title: "Gültigkeitsbereiche (Scope)",
              summary: "Lokale Variablen existieren nur innerhalb ihrer Funktion und verhindern unbeabsichtigte Seiteneffekte auf globale Variablen.",
              example: "Parameter netto gilt nur in rabattPreis(); draußen bleibt alles unverändert.",
            },
          ],
        },
        html: explain(
          [
            "Das <strong>Paradigma der prozeduralen Programmierung</strong> zerlegt eine komplexe Problemstellung aus Wirtschaft, Mathematik oder Technik nach dem Prinzip ‚Teile und herrsche‘ (Top-down-Entwurf) in überschaubare <strong>Teilprobleme</strong>. Jedes Teilproblem wird als eigene <strong>Funktion</strong> (auch Unterprogramm, Routine oder Prozedur) mit klarer Aufgabe umgesetzt.",
            "Eine Funktion besitzt eine eindeutige <strong>Schnittstelle</strong>: Eingabedaten werden als <em>Parameter</em> übergeben, das Ergebnis liefert sie per <code>return</code> zurück (eine Prozedur ohne Rückgabewert führt eine Aktion wie eine Ausgabe aus). Im Hauptprogramm werden die Teilfunktionen aufgerufen und zum Gesamtprogramm verknüpft; anschließend verifizierst du sowohl jede Einzelfunktion als auch das Zusammenspiel.",
            "Besonders wichtig ist der Unterschied zwischen <strong>lokalen und globalen Variablen</strong>: <em>Lokale Variablen</em> (einschließlich Funktionsparameter) sind nur innerhalb ihrer Funktion sichtbar und werden nach dem Aufruf verworfen. <em>Globale Variablen</em> sind im gesamten Programm sichtbar – verändern mehrere Funktionen ungeordnet denselben globalen Wert, entstehen schwer auffindbare Seiteneffekte. Nutze globale Bezeichner daher möglichst nur für unveränderliche Konstanten.",
          ],
          "Für 200 € Nettobetrag und 10 % Rabatt berechnet <code>rabattPreis(200, 10)</code> zuerst <code>180,00 €</code>. Danach liefert <code>mitUst(180, 19)</code> den Endpreis <code>180 · 1,19 = 214,20 €</code>. Beide Funktionen lassen sich unabhängig testen und beliebig oft wiederverwenden.",
          "Zerlege komplexe Aufgaben in klar benannte Funktionen mit Parametern und Rückgabewerten. Bevorzuge lokale Variablen, um Seiteneffekte globaler Zustände zu vermeiden.",
        ),
        rule: "Prozedurale Zerlegung: ein Teilproblem = eine Funktion mit Parametern und Rückgabewert; lokale Variablen schützen vor globalen Seiteneffekten.",
        terms: [
          ["Funktion / Prozedur", "Wiederverwendbares Unterprogramm für eine Teilaufgabe", "Funktion liefert Wert per return, Prozedur wirkt ohne Rückgabewert"],
          ["Lokale Variable", "Gilt nur innerhalb der eigenen Funktion", "keine ungewollten Nebenwirkungen nach außen"],
          ["Globale Variable", "Überall im Programm sichtbar", "hohes Seiteneffekt-Risiko; besser nur als Konstante nutzen"],
        ],
        quiz: [
          "Warum sind Parameter und lokale Variablen in Funktionen gegenüber globalen Variablen vorzuziehen?",
          "Sie vermeiden versteckte Seiteneffekte und machen jede Funktion unabhängig test- und wiederverwendbar",
          "Sie ermöglichen es, auf Bedingungen und Schleifen komplett zu verzichten",
          "Globale Variablen können keine Zahlen speichern",
          "Wenn eine Funktion nur über Parameter und Rückgabewert kommuniziert, hängt ihr Ergebnis nicht von versteckten globalen Änderungen ab.",
        ],
        lab: labProzeduralScope,
        exercises: [
          cases(
            "proz-zerlegung-faelle",
            [
              cc("Du schreibst ein Programm, das an fünf Stellen im Ablauf Netto- in Bruttopreise umrechnet. Was ist der größte Vorteil einer eigenen Funktion <code>brutto(netto)</code>?", "Die Formel steht nur einmal zentral, bleibt wartbar und kann überall fehlerfrei aufgerufen werden", ["Das Programm braucht dann keine Datentypen mehr", "Die Rechenzeit halbiert sich automatisch"], "Wiederverwendung vermeidet kopierten Code (Code-Duplikation) und senkt das Fehlerrisiko bei Änderungen.", "Was passiert bei einer Steuersatzänderung mit bzw. ohne Funktion?"),
              cc("Eine Variable <code>zwischensumme</code> wird direkt innerhalb der Funktion <code>berechneRabatt()</code> deklariert. Wo ist sie sichtbar?", "Nur innerhalb von berechneRabatt() (lokaler Gültigkeitsbereich)", ["Im gesamten Programm einschließlich main()", "Nur in anderen Funktionen, nicht in berechneRabatt()"], "Innerhalb einer Funktion angelegte Variablen sind lokal und außerhalb nicht zugreifbar.", "Wo wurde die Variable deklariert?"),
            ],
            [
              cc("In einem Programm ändern drei verschiedene Funktionen dieselbe globale Variable <code>ergebnis</code>. Nach einem Umbau liefert Funktion B plötzlich falsche Werte. Was ist die wahrscheinlichste Ursache?", "Ein Seiteneffekt durch veränderte Aufrufreihenfolge auf der globalen Variable – Abhilfe: Parameter und Rückgabewert nutzen", ["Funktionen dürfen in prozeduralen Sprachen keine Parameter erhalten", "Die CPU unterstützt nur zwei Funktionen pro Programm"], "Gemeinsamer veränderbarer globaler Zustand koppelt Funktionen unsichtbar aneinander.", "Welche Gefahr entsteht bei mehreren Schreibzugriffen auf eine globale Variable?"),
              cc("Du hast ein Problem in drei Funktionen <code>einlesen()</code>, <code>berechnen(werte)</code> und <code>ausgeben(erg)</code> zerlegt. Wie verifizierst du die korrekte Gesamtlösung zuverlässig?", "Zuerst jede Einzelfunktion (v. a. berechnen) mit Testfällen prüfen und dann das Zusammenspiel im Hauptprogramm verifizieren", ["Nur prüfen, ob das Programm ohne Syntaxfehler startet", "Alle Funktionen wieder in eine einzige lange Datei zusammenkopieren"], "Erst Modul- und Integrationstest zusammen sichern ab, dass sowohl die Teile als auch das Ganze stimmen.", "Wie prüfst du ein modular aufgebautes Programm?"),
            ],
          ),
          cases(
            "proz-parameter-return",
            [
              cc("Was ist der Unterschied zwischen einer Funktion mit <code>return</code> und einer Prozedur, die das Ergebnis nur per <code>print</code> ausgibt?", "Der Rückgabewert per return lässt sich im Hauptprogramm weiterberechnen und automatisiert testen", ["Eine Prozedur kann keine Parameter entgegennehmen", "return darf nur einmal im gesamten Programm vorkommen"], "Ein Rückgabewert trennt Berechnung von Darstellung und erlaubt den Weiterbau in anderen Berechnungen.", "Kannst du mit einer reinen Bildschirmausgabe direkt weiterrechnen?"),
              cc("Wann ist ein globaler Bezeichner in einem prozeduralen Programm dennoch sinnvoll?", "Als unveränderliche Konstante (z. B. MWST_SATZ = 0,19 oder PI)", ["Als Zwischenspeicher für alle Schleifenzähler", "Für Benutzereingaben, die ständig überschrieben werden"], "Konstanten verändern sich zur Laufzeit nicht und verursachen daher keine Seiteneffekte.", "Wann kann ein global sichtbarer Wert keine Seiteneffekte auslösen?"),
            ],
            [
              cc("Die Funktion <code>f(x)</code> erhält eine Kopie des Wertes 10 (Call by Value) und führt innen <code>x = x + 5; return x;</code> aus. Welchen Wert hat die Variable <code>a = 10</code> im Hauptprogramm nach <code>b = f(a)</code>?", "a bleibt 10 und b erhält 15", ["a wird 15 und b bleibt 10", "Sowohl a als auch b werden 25"], "Bei Wertübergabe ändert sich nur der lokale Parameter x in der Funktion; das Ergebnis kommt über return in b an.", "Unterscheide den lokalen Parameter x von der Aufrufervariable a."),
              cc("Eine 200-Zeilen-Funktion erledigt gleichzeitig Dateieinlesen, Statistikberechnung und Diagrammausgabe. Welches Qualitätsproblem entsteht nach dem prozeduralen Paradigma?", "Mangelnde Problemzerlegung: Die Funktion ist unübersichtlich, schlecht wiederverwendbar und schwer einzeln testbar", ["Zu viele kleine Funktionen verlangsamen das Lesen", "Das Programm verstößt gegen die 3. Normalform"], "Jede Funktion sollte genau eine klar benennbare Teilaufgabe übernehmen.", "Welches Grundprinzip verletzt eine ‚Alles-in-einem‘-Funktion?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "oop",
    stageNumber: 10,
    module: "10",
    title: "Objektorientierte Programmierung",
    subtitle: "Klassen, Objekte, Kapselung, UML-Klassendiagramme und Vererbung",
    icon: STAGE_ICONS.oop,
    badgeTitle: "OOP",
    hours: 16,
    lbByPath: { W: "10", T: "10" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 16 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("oop", "10", 1, {
        id: "inf12-oop-klassen-objekte",
        tracks: ALL_TRACKS,
        lbByPath: { W: "10", T: "10" },
        lehrplan: "Inf12 LB 10 (W, IW, S, ABU, GH · optional) · LB 10 (T · optional): Objektorientierte Programmierung",
        title: "Klassen, Objekte, Kapselung und Klassendiagramme",
        subtitle: "Realität mit Objekten abbilden, Zustände kapseln und UML-Klassendiagramme erstellen",
        why: "Ob Sparschwein, Tank, Kunde oder Grafikobjekt – die objektorientierte Programmierung bündelt Daten und passendes Verhalten dort, wo sie hingehören, und macht große Softwaresysteme beherrschbar.",
        conceptDiagram: {
          title: "Grundbausteine der Objektorientierung",
          caption: "Klasse, Objektinstanz und Kapselung greifen direkt ineinander.",
          layout: "flow",
          parts: [
            {
              id: "klasse",
              shortLabel: "Klasse (Bauplan)",
              title: "Klasse & UML-Klassendiagramm",
              summary: "Beschreibt als abstrakter Bauplan alle Attribute (Eigenschaften) und Methoden (Fähigkeiten) gleichartiger Objekte.",
              example: "Klasse Tank mit Attributen kapazitaet, inhalt und Methode tanken(liter).",
            },
            {
              id: "objekt",
              shortLabel: "Objekt (Instanz)",
              title: "Konkretes Objekt mit eigenem Zustand",
              summary: "Jede Instanz (z. B. tankA, tankB) entsteht über den Konstruktor (new) und besitzt eigene konkrete Attributwerte.",
              example: "tankA: kapazitaet = 60, inhalt = 20 · tankB: kapazitaet = 40, inhalt = 10.",
            },
            {
              id: "kapselung",
              shortLabel: "Kapselung (- / +)",
              title: "Datenkapselung schützt Invarianten",
              summary: "Attribute sind private (-), der Zugriff läuft über öffentliche (+) Methoden (Getter/Setter/Fachmethoden), die ungültige Werte abweisen.",
              example: "tanken(70) begrenzt inhalt sicher auf maximal 60 L.",
            },
          ],
        },
        html: explain(
          [
            "In der <strong>objektorientierten Programmierung (OOP)</strong> (z. B. mit Java, C#, C++ oder JavaScript) bildest du reale und abstrakte Gegenstände – etwa <code>Sparschwein</code>, <code>Tank</code>, <code>Kunde</code> oder Grafikobjekte – direkt als <strong>Objekte</strong> ab. Ein Objekt vereint seinen Zustand (<strong>Attribute</strong>) und sein Verhalten (<strong>Methoden</strong>) in einer Einheit.",
            "Wichtig ist die klare Abgrenzung: Eine <strong>Klasse</strong> ist der allgemeine Bauplan, ein <strong>Objekt</strong> (eine Instanz) ist ein konkretes Exemplar dieses Bauplans im Arbeitsspeicher. Aus einer einzigen Klasse <code>Tank</code> kannst du beliebig viele unabhängige Objekte (<code>tankA</code>, <code>tankB</code>) mit unterschiedlichen Füllständen erzeugen.",
            "Ein zentrales Paradigma der OOP ist die <strong>Kapselung</strong>: Attribute werden als <code>private</code> (im <strong>UML-Klassendiagramm</strong> mit <code>-</code>) vor direktem Fremdzugriff geschützt. Nur öffentliche Methoden (<code>public</code>, in UML <code>+</code>) dürfen den Zustand verändern und stellen dabei sicher, dass fachliche Regeln (z. B. Füllstand nie negativ und nie über der Kapazität) jederzeit gelten.",
          ],
          "Im UML-Klassendiagramm hat <code>Tank</code> drei Abschnitte: oben der Klassenname <code>Tank</code>, in der Mitte die Attribute <code>- kapazitaet : int</code> und <code>- inhalt : int</code>, unten die Methoden <code>+ tanken(liter : int) : void</code> und <code>+ getInhalt() : int</code>.",
          "Eine Klasse ist der Bauplan, ein Objekt eine konkrete Instanz mit eigenen Attributwerten. Kapselung schützt private Attribute (-) hinter geprüften öffentlichen Methoden (+).",
        ),
        rule: "Klasse = Bauplan, Objekt = konkrete Instanz mit Zustand (Attributen) und Verhalten (Methoden). Kapselung: Attribute private (-), Schnittstelle public (+).",
        terms: [
          ["Klasse vs. Objekt", "Bauplan vs. konkrete Instanz im Speicher", "mehrere Objekte einer Klasse haben eigene Attributwerte"],
          ["Kapselung", "private (-) Attribute, public (+) Methoden", "verhindert ungültige Objektzustände von außen"],
          ["UML-Klassendiagramm", "Dreigeteilter Kasten: Name / Attribute / Methoden", "standardisierte grafische Modellierung in der OOP"],
        ],
        quiz: [
          "Was bedeutet das Zeichen (-) vor einem Attribut im UML-Klassendiagramm?",
          "Das Attribut ist private (gekapselt) und nur innerhalb der eigenen Klasse direkt zugreifbar",
          "Das Attribut speichert ausschließlich negative Zahlen",
          "Das Attribut darf nicht in einem Konstruktor initialisiert werden",
          "In UML steht - für private, + für public und # für protected.",
        ],
        lab: labOopKlassenObjekte,
        exercises: [
          exOopGrundbegriff,
          cases(
            "oop-klasse-objekt",
            [
              cc("In einer Vereinssoftware gibt es <code>Kunde</code> sowie <code>kunde1 = new Kunde(\"Berger GmbH\")</code> und <code>kunde2 = new Kunde(\"Linde AG\")</code>. Was ist hier die Klasse und was sind die Objekte?", "Kunde ist die Klasse; kunde1 und kunde2 sind zwei Objekte (Instanzen) dieser Klasse", ["kunde1 ist die Klasse; Kunde ist das Objekt", "Alle drei sind Attribute desselben Objekts"], "Die Klasse definiert den Bauplan, new erzeugt daraus konkrete, voneinander unabhängige Objekte.", "Unterscheide Bauplan und konkrete Exemplare."),
              cc("Warum darf fremder Code bei einem <code>Sparschwein</code>-Objekt nicht direkt <code>schwein.betrag = −50</code> setzen können?", "Weil Kapselung (private) das Attribut schützt und nur Methoden wie einzahlen()/entnehmen() gültige Zustände zulassen", ["Weil Attribute in OOP grundsätzlich keinen Wert ändern dürfen", "Weil Geldbeträge nur als boolean gespeichert werden"], "Die Methode prüft die fachliche Regel (Betrag ≥ 0) an genau einer Stelle.", "Welches OOP-Paradigma verhindert ungültige Zustände?"),
            ],
            [
              cc("Du analysierst ein Bibliotheksbuch für ein UML-Klassendiagramm. Welche Zuordnung in Attribute und Methoden ist fachlich sauber?", "Attribute: - titel : String, - ausgeliehen : boolean; Methoden: + ausleihen() : boolean, + zurueckgeben() : void", ["Attribute: + ausleihen(), + lesen(); Methoden: - titel, - seitenzahl", "Attribute und Methoden werden alle ungetrennt in die Kopfzeile geschrieben"], "Eigenschaften (Zustand) sind Attribute (Substantive/Adjektive), Aktionen (Verhalten) sind Methoden (Verben).", "Trenne Zustand (Was weiß das Objekt?) von Verhalten (Was kann das Objekt?)."),
              cc("Zwei Objekte <code>t1</code> und <code>t2</code> wurden aus derselben Klasse <code>Tank</code> erzeugt. Danach wird <code>t1.tanken(25)</code> aufgerufen. Wie verändert sich <code>t2.inhalt</code>?", "Gar nicht – jedes Objekt verwaltet seine eigenen Instanzattribute unabhängig", ["t2.inhalt erhöht sich ebenfalls um 25", "t2 wird automatisch gelöscht"], "Instanzattribute gehören jeweils genau zu einem Objekt im Speicher.", "Teilen sich zwei Instanzen ihre normalen Instanzattribute?"),
            ],
          ),
        ],
      }),
      buildLesson("oop", "10", 2, {
        id: "inf12-oop-implementierung-vererbung",
        tracks: ALL_TRACKS,
        lbByPath: { W: "10", T: "10" },
        lehrplan: "Inf12 LB 10 (W, IW, S, ABU, GH · optional) · LB 10 (T · optional): Objektorientierte Programmierung",
        title: "Klassen implementieren, testen und vererben",
        subtitle: "Vom Klassendiagramm zum getesteten Code und Spezialisierung durch Vererbung",
        why: "Vererbung verhindert doppelten Code bei verwandten Fachklassen – etwa Konto, Girokonto und Sparkonto – und macht Programme leicht erweiterbar.",
        conceptDiagram: {
          title: "Vererbung: Basisklasse → abgeleitete Klasse",
          caption: "Gemeinsames wandert nach oben in die Basisklasse, Spezielles in die Unterklasse.",
          layout: "layers",
          parts: [
            {
              id: "basis",
              shortLabel: "Basisklasse (Generalisierung)",
              title: "Gemeinsame Attribute & Methoden",
              summary: "Die Basisklasse (z. B. Konto) bündelt alles, was für jede Ausprägung gilt: Kontostand, Inhaber, einzahlen(), abheben().",
              example: "Konto: # kontostand, + einzahlen(betrag), + abheben(betrag).",
            },
            {
              id: "abgeleitet",
              shortLabel: "Abgeleitete Klasse (ist-ein)",
              title: "Spezialisierung mit extends",
              summary: "Die Unterklasse erbt alle nicht-privaten Merkmale der Basisklasse und ergänzt eigene Attribute/Methoden oder überschreibt Verhalten.",
              example: "Girokonto ist ein Konto mit zusätzlichem dispoLimit und angepasstem abheben().",
            },
            {
              id: "test",
              shortLabel: "Instanziieren & Testen",
              title: "Objekte erzeugen und gezielt prüfen",
              summary: "Jede implementierte Klasse wird über konkrete Testobjekte (Normal-, Grenz-, Fehlerfälle) überprüft.",
              example: "Girokonto(500 €, Dispo 200 €): abheben(600) → −100 € (erlaubt); abheben(800) → abgelehnt.",
            },
          ],
        },
        html: explain(
          [
            "Ausgehend von einem UML-Klassendiagramm <strong>implementierst</strong> du deine Klasse direkt in einer objektorientierten Programmiersprache: Klassenkopf, gekapselte Attribute, Konstruktor (initialisiert den Startzustand) und öffentliche Methoden. Danach <strong>testest</strong> du die Klasse mit konkret instanziierten Objekten (z. B. Einzahlen, Abheben an der Grenze, unzulässige Beträge).",
            "Wenn mehrere Klassen gemeinsame Eigenschaften teilen, sich aber in Details spezialisieren (‚<strong>ist-ein</strong>‘-Beziehung: ein <code>Girokonto</code> <em>ist ein</em> <code>Konto</code>), nutzt du <strong>Vererbung</strong>: Die <em>Basisklasse</em> (Oberklasse) enthält alle gemeinsamen Merkmale; die <em>abgeleitete Klasse</em> (Unterklasse) übernimmt sie automatisch und erweitert sie um eigene Attribute und Methoden (z. B. <code>zinssatz</code> und <code>zinsenGutschreiben()</code> bei <code>Sparkonto</code>) oder passt eine Methode gezielt an (Überschreiben).",
            "Im UML-Klassendiagramm zeigt ein durchgezogener Pfeil mit <strong>nicht ausgefüllter Dreiecksspitze</strong> immer von der abgeleiteten Klasse zur Basisklasse. Mit dem Zugriffsmodifizierer <code>protected</code> (<code>#</code>) dürfen abgeleitete Klassen direkt auf ein geerbtes Attribut zugreifen, während es nach außen gekapselt bleibt.",
          ],
          "<code>Konto</code> startet mit <code>500 €</code> und lehnt <code>abheben(600)</code> ab. Die abgeleitete Klasse <code>Girokonto</code> erbt <code>kontostand</code> und <code>einzahlen()</code>, ergänzt <code>dispoLimit = 200</code> und überschreibt <code>abheben()</code>: Nun ist <code>abheben(600)</code> zulässig und führt zum Kontostand <code>−100 €</code>.",
          "Vererbung modelliert ‚ist-ein‘-Beziehungen zwischen Basisklasse und abgeleiteter Klasse. Der UML-Vererbungspfeil (leere Dreiecksspitze) zeigt stets zur Basisklasse.",
        ),
        rule: "Vererbung (‚ist-ein‘): Abgeleitete Klasse übernimmt Merkmale der Basisklasse und spezialisiert sie; UML-Pfeil mit leerer Dreiecksspitze zeigt zur Basisklasse.",
        terms: [
          ["Konstruktor", "Spezielle Methode beim Erzeugen mit new", "setzt gültige Anfangswerte aller Attribute"],
          ["Vererbung", "Basisklasse → abgeleitete Klasse (Spezialisierung)", "vermeidet doppelten Code und erleichtert Erweiterungen"],
          ["protected (#)", "Sichtbar in eigener und abgeleiteten Klassen", "bleibt gegenüber fremdem Code gekapselt"],
        ],
        quiz: [
          "In welche Richtung zeigt der UML-Vererbungspfeil (durchgezogene Linie mit leerer Dreiecksspitze) zwischen Konto und Sparkonto?",
          "Von Sparkonto (abgeleitete Klasse) zu Konto (Basisklasse)",
          "Von Konto (Basisklasse) zu Sparkonto (abgeleitete Klasse)",
          "Mit Doppelspitzen in beide Richtungen",
          "Der Generalisierungspfeil in UML zeigt immer von der spezialisierten Unterklasse hin zur allgemeineren Basisklasse.",
        ],
        lab: labOopVererbung,
        exercises: [
          cases(
            "vererbung-erkennen",
            [
              cc("Welche Beziehung ist eine echte ‚ist-ein‘-Vererbung und keine bloße ‚hat-ein‘-Zuordnung?", "Elektroauto erbt von Fahrzeug", ["Motor erbt von Auto", "Kunde erbt von Rechnung"], "Ein Elektroauto ist ein spezielles Fahrzeug; ein Auto hingegen hat einen Motor (Komposition/Assoziation).", "Prüfe den Satz: ‚Ein X ist ein spezielles Y.‘"),
              cc("<code>Sparkonto</code> erbt von <code>Konto</code>. Muss <code>einzahlen(betrag)</code> in <code>Sparkonto</code> noch einmal komplett neu programmiert werden, wenn es identisch funktioniert?", "Nein, Sparkonto erbt einzahlen() automatisch von Konto", ["Ja, jede Unterklasse muss alle Methoden der Basisklasse neu schreiben", "Nur wenn einzahlen() private ist"], "Gerade die Wiederverwendung unveränderter Basismethoden ist der Hauptnutzen der Vererbung.", "Was wird bei Vererbung automatisch weitergegeben?"),
            ],
            [
              cc("In einem Grafikprogramm gibt es <code>Kreis</code> und <code>Rechteck</code>; beide besitzen <code>x</code>, <code>y</code>, <code>farbe</code> und <code>verschieben(dx, dy)</code>, berechnen ihren Flächeninhalt aber unterschiedlich. Wie gestaltest du die Vererbung?", "Basisklasse Grafikobjekt mit x, y, farbe, verschieben(); Kreis (+ radius) und Rechteck (+ breite, hoehe) als abgeleitete Klassen mit eigener flaeche()", ["Kreis erbt von Rechteck und ignoriert breite und hoehe", "Keine Basisklasse, sondern alle Attribute doppelt in beiden Klassen"], "Gemeinsame Attribute/Methoden gehören in die Basisklasse, spezifische Merkmale in die jeweiligen Unterklassen.", "Was ist gemeinsam und was ist jeweils spezifisch?"),
              cc("Ein Entwickler testet seine neue Klasse <code>Girokonto</code> (Startstand 500 €, Dispo 200 €). Welches Testpaar prüft die überschriebene Methode <code>abheben()</code> am treffendsten?", "abheben(700) → erlaubt (Stand −200 €) und abheben(701) → abgelehnt", ["einzahlen(100) und einzahlen(200)", "abheben(10) und abheben(20)"], "Die Grenze des Dispolimits liegt bei exakt 700 € Abhebung; genau dort trennt sich korrektes von fehlerhaftem Verhalten.", "Wo liegt der exakte Grenzwert der überschriebenen Regel?"),
            ],
          ),
          exOopVererbungKeyword,
        ],
      }),
    ],
  },
];
