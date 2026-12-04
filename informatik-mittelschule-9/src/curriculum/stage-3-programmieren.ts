import type { ExerciseGenerator, Stage } from "../model/types";
import { evaGuessLab, gameDebugLab, objectArenaLab, submethodLab } from "../lab/programming-labs";
import { cases, cc, choiceField, explain, lesson, numberField } from "./helpers";

const id = "stage-3-programmieren";

const objRule =
  "Objekte besitzen Attribute (ihren Zustand) und Methoden (ihre Aktionen). Sequenz, Alternative, Wiederholung und Schachtelung steuern den Ablauf.";
const evaRule =
  "Nach dem EVA-Prinzip speichern Variablen Eingaben unter einem Bezeichner mit passendem Datentyp. Eine Zuweisung (←) schreibt rechts das neue Ergebnis nach links.";
const subRule =
  "Teilmethoden zerlegen Programme in klare, wiederverwendbare Bausteine. Eine Änderung an einer Regel erfolgt nur noch an einer zentralen Stelle.";
const optRule =
  "Ein vollständiger Testplan prüft Normalfälle, Grenzwerte, Fehleingaben und Neustarts. Nach jeder Korrektur werden auch frühere Tests wiederholt.";

// ─── Generators Etappe 3 ────────────────────────────────────────────────────

const traceObjectState: ExerciseGenerator = {
  id: "objekt-spur",
  make(rng, level) {
    if (level === 1) {
      const startX = rng.int(0, 3);
      const loops = rng.int(2, 5);
      const step = rng.pick([1, 2]);
      const endX = startX + loops * step;
      return {
        prompt:
          "Verfolge die Schleife für das Objekt <code>drohne</code>. Welche x-Position hat <code>drohne</code> nach der Ausführung?",
        given: [
          `Startzustand: <code>drohne.x = ${startX}</code>`,
          `<code>Wiederhole ${loops}×: drohne.fliegeRechts(${step})</code>`,
        ],
        formulaHint: `Jeder Durchlauf erhöht x um ${step}. Addiere ${loops} · ${step} zum Startwert.`,
        fields: [
          numberField("Endposition x", endX, "", 0, {
            tolerance: 0,
            slips: [
              {
                value: startX + step,
                hint: `Der Aufruf steht in einer Schleife und läuft ${loops}-mal, nicht nur einmal.`,
              },
            ],
          }),
        ],
        steps: [
          `In ${loops} Durchläufen bewegt sich <code>drohne</code> um ${loops} · ${step} = ${loops * step} Felder.`,
          `${startX} + ${loops * step} = <strong>${endX}</strong>.`,
        ],
      };
    }

    const loops = rng.int(4, 6);
    // Start x=0, each loop: x += 1; if (x % 2 === 0) sterne += 1; drohneB stays at x=2
    const endX = loops;
    const stars = Math.floor(loops / 2);
    return {
      prompt:
        "Zwei Objekte sind erzeugt: <code>drohneA</code> startet bei <code>x = 0, sterne = 0</code> und <code>drohneB</code> bei <code>x = 2, sterne = 0</code>. Bestimme nach der geschachtelten Schleife die gesammelten Sterne von <code>drohneA</code> und die x-Position von <code>drohneB</code>.",
      given: [
        `<code>Wiederhole ${loops}×:</code>`,
        "<code>&nbsp;&nbsp;drohneA.fliegeRechts(1)</code>",
        "<code>&nbsp;&nbsp;Wenn drohneA.x gerade: drohneA.sammle()</code>",
      ],
      fields: [
        numberField("drohneA.sterne", stars, "", 0, {
          tolerance: 0,
          slips: [
            {
              value: loops,
              hint: "drohneA.sammle() läuft nur bei gerader x-Position (2, 4, ...), nicht in jedem Durchlauf.",
            },
          ],
        }),
        numberField("drohneB.x", 2, "", 0, {
          tolerance: 0,
          slips: [
            {
              value: 2 + loops,
              hint: "Alle Methodenaufrufe richten sich nur an drohneA – drohneB bleibt unverändert.",
            },
          ],
        }),
      ],
      steps: [
        `<code>drohneA</code> erreicht die Felder 1 bis ${endX}. Davon sind ${stars} Felder gerade → <code>drohneA.sterne = ${stars}</code>.`,
        "<code>drohneB</code> wird nicht aufgerufen, also bleibt <code>drohneB.x = 2</code>.",
        `<strong>drohneA.sterne = ${stars} · drohneB.x = 2</strong>.`,
      ],
    };
  },
};

const traceVariables: ExerciseGenerator = {
  id: "variablen-zuweisung",
  make(rng, level) {
    if (level === 1) {
      const a = rng.int(2, 6);
      const b = rng.int(1, 5);
      const end = (a + b) * 2;
      return {
        prompt:
          "Verfolge die drei Wertzuweisungen der Reihe nach. Welcher Wert steht am Ende in der Ganzzahl-Variable <code>punkte</code>?",
        given: [
          `<code>punkte ← ${a}</code>`,
          `<code>punkte ← punkte + ${b}</code>`,
          "<code>punkte ← punkte · 2</code>",
        ],
        formulaHint: "Berechne Zeile für Zeile: erst die Addition speichern, dann das Zwischenergebnis verdoppeln.",
        fields: [
          numberField("punkte", end, "", 0, {
            tolerance: 0,
            slips: [
              {
                value: a + b,
                hint: "Vergiss die dritte Zeile (Verdoppeln) nicht.",
              },
              {
                value: a + b * 2,
                hint: "Nach Zeile 2 enthält punkte bereits die Summe – in Zeile 3 wird diese gesamte Summe verdoppelt.",
              },
            ],
          }),
        ],
        steps: [
          `Nach Zeile 2: <code>punkte</code> = ${a} + ${b} = ${a + b}.`,
          `Nach Zeile 3: <code>punkte</code> = ${a + b} · 2 = <strong>${end}</strong>.`,
        ],
      };
    }

    const secret = rng.int(8, 16);
    const tipp = secret + rng.pick([-3, -2, 0, 2, 4]);
    const startPoints = 10;
    const newPoints = tipp === secret ? startPoints + 5 : startPoints - 2;
    const msg = tipp < secret ? "Zu klein" : tipp > secret ? "Zu groß" : "Treffer";
    const wrongMsgs = ["Zu klein", "Zu groß", "Treffer"].filter((m) => m !== msg);
    return {
      prompt:
        "Im Zahlenratespiel gibt die Spielerin einen Tipp ein. Bei Treffer gibt es +5 Punkte, sonst werden 2 Punkte abgezogen. Bestimme den neuen Punktestand und die Textausgabe <code>hinweis</code>.",
      given: [
        `<code>geheim ← ${secret}</code> · <code>punkte ← ${startPoints}</code>`,
        `Eingabe: <code>tipp ← ${tipp}</code>`,
      ],
      fields: [
        numberField("Neuer Punktestand", newPoints, "", 0, { tolerance: 0 }),
        choiceField(rng, "Ausgabe hinweis (Text)", msg, wrongMsgs),
      ],
      steps: [
        `Vergleiche <code>tipp</code> (${tipp}) mit <code>geheim</code> (${secret}) → <code>hinweis = „${msg}“</code>.`,
        tipp === secret
          ? `Treffer: ${startPoints} + 5 = <strong>${newPoints} Punkte · „${msg}“</strong>.`
          : `Kein Treffer: ${startPoints} − 2 = <strong>${newPoints} Punkte · „${msg}“</strong>.`,
      ],
    };
  },
};

const countSubmethodCalls: ExerciseGenerator = {
  id: "aufrufe-zaehlen",
  make(rng, level) {
    if (level === 1) {
      const rounds = rng.int(3, 6);
      const pts = rng.pick([2, 3, 5]);
      const total = rounds * pts;
      return {
        prompt:
          "Die Hauptmethode <code>spielStarten()</code> ruft in einer Schleife die Teilmethode <code>punkteAktualisieren()</code> auf. Wie viele Punkte stehen am Ende im Speicher?",
        given: [
          "Startwert: <code>punkte ← 0</code>",
          `<code>spielStarten(): Wiederhole ${rounds}×: punkteAktualisieren()</code>`,
          `<code>punkteAktualisieren(): punkte ← punkte + ${pts}</code>`,
        ],
        formulaHint: `Die Teilmethode läuft ${rounds}-mal und addiert jedes Mal ${pts}.`,
        fields: [
          numberField("Endstand punkte", total, "", 0, {
            tolerance: 0,
            slips: [
              {
                value: pts,
                hint: `punkteAktualisieren() wird ${rounds}-mal aufgerufen, nicht nur einmal.`,
              },
            ],
          }),
        ],
        steps: [
          `${rounds} Aufrufe mit je +${pts} Punkten: ${rounds} · ${pts} = <strong>${total}</strong>.`,
        ],
      };
    }

    const matches = rng.int(2, 4);
    const turns = rng.int(3, 5);
    const bonus = rng.pick([5, 10]);
    const totalCalls = matches * turns;
    const totalPoints = bonus + totalCalls * 2;
    return {
      prompt:
        "Vor dem Spiel setzt <code>startVorbereiten()</code> einen Startbonus. Danach ruft <code>spielStarten()</code> in jedem Durchgang die Teilmethode <code>rundeSpielen()</code> auf, die ihrerseits mehrfach <code>zugAusfuehren()</code> (+2 Punkte) aufruft. Bestimme die Gesamtzahl der Aufrufe von <code>zugAusfuehren()</code> und den Endstand.",
      given: [
        `<code>startVorbereiten(): punkte ← ${bonus}</code> (1× am Anfang)`,
        `<code>spielStarten(): Wiederhole ${matches}×: rundeSpielen()</code>`,
        `<code>rundeSpielen(): Wiederhole ${turns}×: zugAusfuehren()</code>`,
        "<code>zugAusfuehren(): punkte ← punkte + 2</code>",
      ],
      fields: [
        numberField("Aufrufe von zugAusfuehren()", totalCalls, "", 0, {
          tolerance: 0,
          slips: [
            {
              value: matches + turns,
              hint: "Die Schleifen sind geschachtelt: Multipliziere die Durchläufe, statt sie zu addieren.",
            },
          ],
        }),
        numberField("Endstand punkte", totalPoints, "", 0, {
          tolerance: 0,
          slips: [
            {
              value: totalCalls * 2,
              hint: `Denke auch an den Startbonus von ${bonus} Punkten aus startVorbereiten().`,
            },
          ],
        }),
      ],
      steps: [
        `<code>zugAusfuehren()</code> läuft ${matches} · ${turns} = ${totalCalls}-mal.`,
        `Punkte: ${bonus} + ${totalCalls} · 2 = ${bonus} + ${totalCalls * 2} = <strong>${totalPoints}</strong>.`,
      ],
    };
  },
};

const diagnoseGameTest: ExerciseGenerator = {
  id: "testfall-diagnose",
  make(rng, level) {
    const limit = rng.pick([5, 8, 10, 12]);
    if (level === 1) {
      const right = `${limit - 1}, ${limit} und ${limit + 1} Punkte`;
      const wrong1 = `Nur ${limit + 2}, ${limit + 5} und ${limit + 10} Punkte`;
      const wrong2 = `Nur 0, 1 und 2 Punkte`;
      return {
        prompt: `Ein Spiel soll ab mindestens ${limit} Punkten „Gewonnen“ melden. Welche Dreiergruppe von Testfällen prüft die Grenze am zuverlässigsten?`,
        given: [`Gewinnregel: ab ${limit} Punkten („mindestens ${limit}“)`],
        formulaHint: "Teste immer knapp unter der Grenze, genau auf der Grenze und knapp über der Grenze.",
        fields: [choiceField(rng, "Bester Grenztest", right, [wrong1, wrong2])],
        steps: [
          `Knapp darunter (${limit - 1}) muss „Weiter“ liefern, genau darauf (${limit}) und darüber (${limit + 1}) „Gewonnen“.`,
          `<strong>${right}</strong>`,
        ],
      };
    }

    const start = rng.int(2, limit - 2);
    const gain = limit - start;
    return {
      prompt: `Im Mini-Spiel gewinnst du ab mindestens ${limit} Punkten. Im Code steht versehentlich <code>Wenn punkte > ${limit}</code>. Ein Testlauf startet mit ${start} Punkten und addiert ${gain} Punkte. Berechne den neuen Wert von <code>punkte</code> und wähle die passende Fehlerdiagnose.`,
      given: [
        `Startwert: <code>punkte ← ${start}</code>`,
        `Zuwachs: <code>punkte ← punkte + ${gain}</code>`,
        `Fehlerhafte Prüfung: <code>punkte > ${limit}</code>`,
      ],
      fields: [
        numberField("Wert von punkte", limit, "", 0, { tolerance: 0 }),
        choiceField(
          rng,
          "Beobachtung und Korrektur",
          `Ist „Weiter“ statt Soll „Gewonnen“ → auf punkte ≥ ${limit} korrigieren`,
          [
            `Ist „Gewonnen“ entspricht Soll → kein Fehler im Code`,
            `Ist „Weiter“ → punkte einfach fest auf ${limit + 1} überschreiben`,
          ],
        ),
      ],
      steps: [
        `${start} + ${gain} = ${limit}.`,
        `Bei ${limit} ist <code>${limit} > ${limit}</code> falsch, daher erscheint „Weiter“ statt „Gewonnen“.`,
        `<strong>punkte = ${limit} · Bedingung auf punkte ≥ ${limit} korrigieren.</strong>`,
      ],
    };
  },
};

// ─── 4 Lektionen Etappe 3 ───────────────────────────────────────────────────

const lessons = [
  lesson(id, "3", 1, {
    id: "ms9-objekte-bausteine",
    title: "Objekte mit Bausteinen steuern",
    subtitle: "Objekte erzeugen, Attribute ändern und algorithmische Grundbausteine kombinieren",
    why: "Spiele und Simulationen bestehen aus Objekten wie Spielfiguren oder Drohnen, die auf Hindernisse und Ziele reagieren.",
    figureId: "fig-objekte-bausteine",
    html: explain(
      [
        "In der <strong>objektorientierten Arbeitsweise</strong> modellierst du Dinge deiner Anwendung als <strong>Objekte</strong> – etwa eine Drohne oder eine Spielfigur. Jedes Objekt hat eigene <strong>Attribute</strong> (z. B. Position <code>x</code>, <code>y</code> und <code>sterne</code>) und <strong>Methoden</strong> (z. B. <code>drohne.fliegeRechts()</code> oder <code>drohne.sammle()</code>), die seinen Zustand verändern.",
        "Um komplexere Abläufe umzusetzen, kombinierst du die algorithmischen Grundbausteine: <strong>Sequenz</strong> (Anweisungen nacheinander), <strong>Bedingung und Alternative</strong> (Wenn/Sonst), <strong>Wiederholung</strong> (Schleife) sowie deren <strong>Schachtelung</strong> (z. B. eine Prüfung innerhalb einer Schleife). Im Struktogramm zeigen die Rahmen genau, welche Anweisungen zu welchem Block gehören.",
      ],
      "Die Drohne startet auf Feld (0 | 0). In einer Schleife mit 4 Durchläufen prüft sie bei jedem Schritt zuerst auf ein Hindernis (Alternative) und danach auf einen Stern (geschachtelte Bedingung). So weicht sie dem Hindernis bei (2 | 0) auf (2 | 1) aus, sammelt beide Sterne ein und erreicht das Ziel (4 | 1).",
      objRule,
    ),
    rule: objRule,
    terms: [
      ["Objekt & Zustand", "Konkretes Element mit aktuellen Attributwerten.", "Beispiel: drohne auf (2 | 1) mit 1 Stern."],
      ["Methodenaufruf", "Objektname.Methode() ändert genau dieses Objekt.", "Beispiel: drohne.sammle()."],
      ["Schachtelung", "Ein Steuerbaustein liegt innerhalb eines anderen.", "Beispiel: Alternative innerhalb einer Wiederholung."],
    ],
    quiz: [
      "Wann prüft ein Programm eine Bedingung in jedem Schleifendurchlauf neu?",
      "Wenn die Bedingung innerhalb des Schleifenblocks geschachtelt ist.",
      "Wenn die Bedingung erst unterhalb des Schleifenblocks steht.",
      "Wenn die Bedingung vor dem Erzeugen des Objekts steht.",
      "Nur eingerückte bzw. im Rahmen liegende Blöcke gehören zur Schleife und laufen bei jedem Durchlauf mit.",
    ],
    lab: objectArenaLab,
    exercises: [
      traceObjectState,
      cases(
        "strukturen-verstehen",
        [
          cc(
            "In einem Spiel soll eine Figur nur dann springen, wenn ein Hindernis vor ihr liegt – sonst läuft sie weiter. Welcher Baustein passt?",
            "Zweiseitige Alternative (Wenn – Dann – Sonst)",
            ["Reine Sequenz ohne Prüfung", "Nur eine neue Variable ohne Bedingung"],
            "Je nach Wahrheitswert der Bedingung läuft genau einer von zwei Zweigen.",
            "Wie viele mögliche Wege gibt es bei der Prüfung?",
          ),
          cc(
            "Im Code gibt es zwei Spielfiguren spieler1 und spieler2. Der Aufruf spieler2.heile() wird ausgeführt. Was passiert?",
            "Nur der Zustand von spieler2 ändert sich.",
            ["Beide Spielfiguren werden automatisch geheilt.", "Nur spieler1 ändert sich."],
            "Der Objektname vor dem Punkt bestimmt eindeutig das Zielobjekt.",
            "Lies den Bezeichner vor dem Punkt.",
          ),
          cc(
            "Ein Objekt drohne soll genau 6-mal nacheinander denselben Schritt ausführen. Welcher algorithmische Grundbaustein passt am besten?",
            "Eine gezählte Wiederholung (Schleife mit 6 Durchläufen)",
            ["Eine einseitige Alternative ohne Schleife", "Sechs verschiedene Variablennamen"],
            "Wiederholte Abläufe mit fester Anzahl formulierst du kompakt als gezählte Schleife.",
            "Wie oft soll dieselbe Anweisung laufen?",
          ),
          cc(
            "Was bilden die aktuellen Werte von x, y und sterne eines Drohnen-Objekts zusammen?",
            "Den aktuellen Zustand des Objekts",
            ["Die IP-Adresse des Computers", "Die Anzahl der Teilmethoden"],
            "Die aktuellen Attributwerte beschreiben zu jedem Zeitpunkt den Zustand des Objekts.",
            "Wie heißt die Gesamtheit aller aktuellen Attributwerte?",
          ),
        ],
        [
          cc(
            "Eine Drohne soll 5 Felder fliegen und unterwegs jeden Stern aufsammeln. Nach der Ausführung hat sie nur den Stern auf dem allerletzten Feld. Was ist am wahrscheinlichsten falsch?",
            "Die Stern-Prüfung steht nach der Schleife statt innerhalb der Schleife.",
            [
              "Die Drohne wurde vor der Schleife erzeugt.",
              "Die Schleife hätte gar keine Anweisung enthalten dürfen.",
            ],
            "Steht die Prüfung unterhalb der Schleife, wird nur das Endfeld geprüft.",
            "Wo im Struktogramm müsste die Prüfung stehen?",
          ),
          cc(
            "Welche Kombination aus Bausteinen beschreibt „Wiederhole solange Energie > 0: falls Hindernis, weiche aus, sonst fliege vor“?",
            "Eine bedingte Wiederholung mit eingeschachtelter zweiseitiger Alternative",
            [
              "Zwei unabhängige Sequenzen ohne Bedingung",
              "Eine einseitige Alternative ohne Wiederholung",
            ],
            "Die äußere Struktur ist eine bedingte Schleife, innen liegt eine Wenn/Sonst-Entscheidung.",
            "Bestimme erst die äußere, dann die innere Struktur.",
          ),
          cc(
            "In einem Programm rufst du erst drohne.fliegeRechts() auf und erzeugst das Objekt drohne erst drei Zeilen später. Warum schlägt das fehl?",
            "Ein Objekt muss zuerst erzeugt sein, bevor Methoden auf ihm aufgerufen werden können.",
            [
              "Methoden dürfen niemals runde Klammern haben.",
              "Drohnen können sich nicht nach rechts bewegen.",
            ],
            "In einer Sequenz zählt die Reihenfolge: erst Erzeugen, dann Methoden aufrufen.",
            "Prüfe, ob das Objekt im Moment des Aufrufs schon existiert.",
          ),
          cc(
            "Ein Hindernis liegt bei (2 | 0). Die Drohne fliegt ohne Alternative in einer Schleife 4-mal nach rechts und stoppt mit einer Kollision. Wie behebst du den Ablauf?",
            "Innerhalb der Schleife vor dem Vorwärtsflug eine Alternative zum Ausweichen einschachteln.",
            [
              "Die Schleife einfach auf 10 Durchläufe erhöhen.",
              "Die Methode sammle() vor die Schleife verschieben.",
            ],
            "Eine eingeschachtelte Alternative prüft bei jedem Schritt, ob ein Hindernis vor der Drohne liegt.",
            "Überlege, vor welcher Bewegung die Hindernisprüfung stehen muss.",
          ),
        ],
      ),
    ],
  }),

  lesson(id, "3", 2, {
    id: "ms9-variablen-ein-ausgabe",
    title: "Ein- und Ausgabe mit Variablen",
    subtitle: "Bezeichner, Datentypen, Wertzuweisung und EVA-Prinzip in Anwendungen",
    why: "Jedes interaktive Spiel nimmt Eingaben an, speichert Zwischenstände in Variablen und gibt klare Rückmeldungen aus.",
    figureId: "fig-eva-variablen",
    html: explain(
      [
        "Anwendungen zur Ein- und Ausgabe folgen dem <strong>EVA-Prinzip</strong>: <strong>Eingabe</strong> (Nutzereingabe einlesen), <strong>Verarbeitung</strong> (rechnen, vergleichen, speichern) und <strong>Ausgabe</strong> (Ergebnis verständlich anzeigen).",
        "Damit ein Programm Daten zwischenspeichern kann, nutzt es <strong>Variablen</strong>. Jede Variable hat einen aussagekräftigen <strong>Bezeichner</strong> (ohne Leerzeichen, nicht mit Ziffer beginnend, z. B. <code>versuche</code>), einen <strong>Datentyp</strong> (<strong>Ganzzahl</strong> wie <code>12</code>, <strong>Dezimalzahl</strong> wie <code>2,5</code>, <strong>Text</strong> wie <code>\"Treffer!\"</code> oder <strong>Wahrheitswert</strong> wie <code>wahr</code>/<code>falsch</code>) und einen aktuellen Wert. Eine <strong>Wertzuweisung</strong> wie <code>versuche ← versuche + 1</code> liest zuerst rechts den alten Wert, addiert 1 und speichert links das Ergebnis.",
      ],
      "Im Zahlenratespiel speichert <code>tipp ← eingabe()</code> die Ganzzahl 8. Da die Geheimzahl 12 ist, erhöht <code>versuche ← versuche + 1</code> den Zähler auf 1, <code>gefunden</code> bleibt <code>falsch</code> (Wahrheitswert) und <code>hinweis</code> erhält den Text <code>\"Zu klein\"</code>.",
      evaRule,
    ),
    rule: evaRule,
    terms: [
      ["EVA-Prinzip", "Eingabe → Verarbeitung → Ausgabe.", "Grundstruktur interaktiver Anwendungen und Spiele."],
      ["Bezeichner & Datentyp", "Name der Variable und Art ihrer Werte.", "Ganzzahl, Dezimalzahl, Text oder Wahrheitswert."],
      ["Wertzuweisung (←)", "Speichert den rechts berechneten Wert links.", "Beispiel: versuche ← versuche + 1."],
    ],
    quiz: [
      "Welcher Datentyp passt zur Variable gefunden, die nur wahr oder falsch speichern soll?",
      "Wahrheitswert",
      "Ganzzahl",
      "Text",
      "Wahrheitswerte (Boolean) kennen genau die beiden Zustände wahr und falsch.",
    ],
    lab: evaGuessLab,
    exercises: [
      traceVariables,
      cases(
        "datentypen-bezeichner",
        [
          cc(
            "Welcher Variablen-Bezeichner ist sprechend und formal sauber gewählt?",
            "gesamtPunkte",
            ["1runde", "meine punkte!"],
            "Bezeichner beginnen mit einem Buchstaben, enthalten keine Leer- oder Sonderzeichen und erklären den Inhalt.",
            "Prüfe Anfangszeichen, Leerzeichen und Aussagekraft.",
          ),
          cc(
            "In einer Variable steht der Wert \"Hallo Welt\". Welcher Datentyp liegt vor?",
            "Text",
            ["Ganzzahl", "Wahrheitswert"],
            "Zeichenfolgen in Anführungszeichen gehören zum Datentyp Text.",
            "Achte auf die Buchstaben und Anführungszeichen.",
          ),
          cc(
            "Du speicherst den Durchschnittspreis 3,75 € in einer Variable preis. Welcher Datentyp passt?",
            "Dezimalzahl",
            ["Wahrheitswert", "Ganzzahl"],
            "Werte mit Nachkommastellen benötigen eine Dezimalzahl.",
            "Hat der Wert Nachkommastellen?",
          ),
          cc(
            "Zu welchem Schritt des EVA-Prinzips gehört das Anzeigen der Meldung \"Treffer!\" auf dem Bildschirm?",
            "Ausgabe (A)",
            ["Eingabe (E)", "Nur dem Variablentyp Ganzzahl"],
            "Das sichtbare Zurückmelden an die nutzende Person ist die Ausgabe (A).",
            "Ordne Eingabe, Verarbeitung und Ausgabe zu.",
          ),
        ],
        [
          cc(
            "Ein Programm liest zwei Eingaben versehentlich als Text („5“ und „3“) statt als Ganzzahlen ein und verbindet sie mit +. Welches unerwartete Ergebnis entsteht häufig?",
            "Der Text „53“ statt der Zahl 8",
            ["Die Zahl 15", "Der Wahrheitswert falsch"],
            "Bei Texten hängt + die Zeichenketten aneinander; für mathematisches Rechnen brauchst du einen Zahlentyp.",
            "Überlege, was + bei Text im Unterschied zu Zahlen tut.",
          ),
          cc(
            "Warum ist die Anweisung versuche ← versuche + 1 in der Informatik sinnvoll, obwohl sie als mathematische Gleichung falsch wäre?",
            "Der Pfeil ist eine Wertzuweisung: Erst wird rechts der alte Wert plus 1 berechnet, dann links neu gespeichert.",
            [
              "Weil 0 und 1 im Computer gleich groß sind.",
              "Weil Variablen ihren Wert niemals ändern können.",
            ],
            "Eine Wertzuweisung beschreibt einen zeitlichen Schritt im Speicher, keine dauerhafte Gleichheit.",
            "Trenne mathematische Gleichheit (=) von der Wertzuweisung (←).",
          ),
          cc(
            "In einem Programm stehen die drei Variablen x1, x2 und x3 ohne Kommentar statt tipp, versuche und gefunden. Welcher Nachteil entsteht beim Weiterentwickeln?",
            "Der Zweck der Variablen ist nicht mehr erkennbar, wodurch Verwechslungen und Fehler viel wahrscheinlicher werden.",
            [
              "Der Computer weigert sich, kurze Namen auszuführen.",
              "Zahlen können nicht mehr addiert werden.",
            ],
            "Aussagekräftige Bezeichner machen den Ablauf für dich und dein Team sofort lesbar.",
            "Vergleiche Lesbarkeit und Fehlersuche bei x1 gegen versuche.",
          ),
          cc(
            "In einem Zahlenratespiel setzt du gefunden ← (tipp = 12). Welchen Datentyp und Wert hat gefunden, wenn tipp gleich 9 ist?",
            "Datentyp Wahrheitswert mit dem Wert falsch",
            [
              "Datentyp Ganzzahl mit dem Wert 12",
              "Datentyp Text mit dem Wert \"9\"",
            ],
            "Ein Vergleich liefert immer einen Wahrheitswert (wahr oder falsch); da 9 ≠ 12, ergibt sich falsch.",
            "Prüfe das Ergebnis des Vergleichs 9 = 12.",
          ),
        ],
      ),
    ],
  }),

  lesson(id, "3", 3, {
    id: "ms9-teilmethoden-strukturieren",
    title: "Programme mit Teilmethoden strukturieren",
    subtitle: "Große Abläufe in klare, wiederverwendbare Teilmethoden zerlegen",
    why: "Sobald ein Spiel länger wird, verlierst du in einem einzigen riesigen Codeblock schnell den Überblick – Teilmethoden schaffen Ordnung.",
    figureId: "fig-teilmethoden",
    html: explain(
      [
        "Wenn du ein eigenes kleines Spiel entwickelst, tauchen bestimmte Teilaufgaben mehrfach auf – zum Beispiel eine Eingabe prüfen, den Punktestand aktualisieren oder den Spielstand ausgeben. Statt denselben Code mehrfach zu kopieren, lagerst du jede Teilaufgabe in eine eigene <strong>Teilmethode</strong> mit sprechendem Namen aus (z. B. <code>punkteAktualisieren()</code> und <code>anzeigeZeigen()</code>).",
        "Die <strong>Hauptmethode</strong> (z. B. <code>spielStarten()</code>) ruft diese Teilmethoden an der passenden Stelle auf. Sobald eine Teilmethode abgearbeitet ist, kehrt die Ausführung genau dorthin zurück und setzt die nächste Zeile fort. Der größte Vorteil beim Optimieren: Ändert sich eine Spielregel (etwa +2 Bonuspunkte statt +1), passt du den Code nur an <strong>einer einzigen Stelle</strong> an.",
      ],
      "In 3 Spielrunden bräuchte kopierter Code 3 getrennte Stellen für eine neue Bonusregel. Mit der Teilmethode <code>punkteAktualisieren()</code> änderst du <code>punkte ← punkte + 2</code> genau einmal – alle 3 Runden liefern zusammen 6 Punkte.",
      subRule,
    ),
    rule: subRule,
    terms: [
      ["Teilmethode", "Benannter Unterablauf für genau eine Teilaufgabe.", "Beispiel: punkteAktualisieren()."],
      ["Methodenaufruf & Rückkehr", "Ablauf springt in die Teilmethode und kehrt danach zurück.", "Die Hauptmethode bleibt kurz und lesbar."],
      ["Wartbarkeit", "Regeln an einer zentralen Stelle ändern statt mehrfach kopiert.", "Verhindert vergessene Stellen beim Verbessern."],
    ],
    quiz: [
      "Welcher wichtige Vorteil entsteht, wenn du wiederholte Spielschritte in eine Teilmethode auslagerst?",
      "Du musst eine Regeländerung oder Fehlerkorrektur nur noch an einer einzigen Stelle vornehmen.",
      "Das Programm braucht dann keine Variablen mehr.",
      "Die Teilmethode darf im ganzen Programm höchstens einmal aufgerufen werden.",
      "Zentrale Teilmethoden vermeiden kopierten Code, verbessern die Lesbarkeit und machen Änderungen sicherer.",
    ],
    lab: submethodLab,
    exercises: [
      countSubmethodCalls,
      cases(
        "teilmethoden-entwurf",
        [
          cc(
            "Für ein Quizspiel möchtest du den Ablauf sinnvoll in Teilmethoden aufteilen. Welche Aufteilung ist am klarsten?",
            "frageStellen(), antwortPruefen(), punkteAktualisieren(), ergebnisAusgeben()",
            [
              "allesInEinemBlock()",
              "methode1(), methode2(), methode3() ohne Beschreibung",
            ],
            "Jede Teilmethode hat genau eine erkennbare Aufgabe und einen sprechenden Namen.",
            "Woran erkennst du sofort, was eine Teilmethode tut?",
          ),
          cc(
            "Was passiert, sobald die letzte Anweisung einer aufgerufenen Teilmethode ausgeführt wurde?",
            "Das Programm kehrt zur Aufrufstelle in der Hauptmethode zurück und macht dort weiter.",
            [
              "Das gesamte Programm bricht sofort ab.",
              "Alle Variablen werden automatisch gelöscht.",
            ],
            "Nach dem Ende der Teilmethode läuft die nächste Zeile nach dem Aufruf.",
            "Verfolge den Rücksprung im Aufruf-Tracer.",
          ),
          cc(
            "Welche Rolle übernimmt die Hauptmethode spielStarten(), wenn das Programm gut mit Teilmethoden strukturiert ist?",
            "Sie steuert den Überblick und ruft die passenden Teilmethoden in klarer Reihenfolge auf.",
            [
              "Sie ersetzt alle Variablen im gesamten Programm.",
              "Sie verhindert, dass Teilmethoden mehr als einmal laufen.",
            ],
            "Die Hauptmethode liest sich wie ein kurzes Inhaltsverzeichnis des Spielablaufs.",
            "Vergleiche die Länge der Hauptmethode mit und ohne Teilmethoden.",
          ),
          cc(
            "Du möchtest die Bonuspunkte von +1 auf +2 erhöhen. Wo änderst du den Code, wenn alle Runden die Teilmethode punkteAktualisieren() nutzen?",
            "Genau einmal innerhalb der Teilmethode punkteAktualisieren()",
            [
              "In jeder Spielrunde einzeln erneut",
              "Gar nicht – Teilmethoden lassen sich nicht ändern",
            ],
            "Durch die zentrale Teilmethode wirkt die eine Änderung automatisch für alle Aufrufe.",
            "Zähle, wie oft die Punkte-Regel im Code steht.",
          ),
        ],
        [
          cc(
            "In einem Spiel ohne Teilmethoden wurde die Punkteberechnung an 4 Stellen hineinkopiert. Bei der Korrektur eines Rechenfehlers wird nur an 3 Stellen geändert. Welches Risiko entsteht?",
            "In einer Spielsituation bleibt der alte Fehler bestehen (widersprüchliches Verhalten).",
            [
              "Das Spiel wird dadurch schneller.",
              "Die 3 geänderten Stellen korrigieren die 4. Stelle automatisch mit.",
            ],
            "Kopierter Code führt leicht zu übersehenen Fehlerstellen; eine gemeinsame Teilmethode verhindert das.",
            "Vergleiche 4 Kopien mit 1 zentralen Teilmethode.",
          ),
          cc(
            "Eine Schülerin schreibt eine Teilmethode pruefeUndZeigeUndSpeichereUndStarteNeu() mit 60 Zeilen. Wie lässt sich dieser Entwurf verbessern?",
            "In mehrere kleine Teilmethoden mit je genau einer klaren Teilaufgabe zerlegen.",
            [
              "Den Namen noch länger machen und alle Kommentare streichen.",
              "Die Teilmethode viermal kopieren.",
            ],
            "Eine gute Teilmethode bleibt überschaubar und erfüllt genau eine klar benannte Aufgabe.",
            "Prüfe das Prinzip: 1 Teilmethode = 1 Aufgabe.",
          ),
          cc(
            "In einem Zweierprojekt baut Person A das Punktesystem und Person B die Bildschirmanzeige. Warum erleichtern klar benannte Teilmethoden die Zusammenarbeit?",
            "Beide können unabhängig an ihren eigenen Teilmethoden arbeiten und sie über feste Aufrufnamen verbinden.",
            [
              "Weil du dann nur noch eine einzige globale Zeile schreiben darfst.",
              "Weil Fehler im Code dann überhaupt nicht mehr auftreten können.",
            ],
            "Abgegrenzte Teilmethoden schaffen klare Schnittstellen zwischen Programmteilen.",
            "Überlege, wie zwei Personen gleichzeitig am selben Projekt arbeiten.",
          ),
          cc(
            "Die Hauptmethode ruft in einer Schleife (3 Durchläufe) rundeSpielen() auf, und darin wird jeweils zweimal anzeigeZeigen() aufgerufen. Warum ist das übersichtlicher als 6 Kopien des Anzeigecodes?",
            "Die Anzeige steht nur einmal zentral; Layout-Verbesserungen erscheinen sofort an allen 6 Stellen ohne Kopierfehler.",
            [
              "Weil kopierter Code in keiner Programmiersprache erlaubt ist.",
              "Weil anzeigeZeigen() dadurch insgesamt nur einmal ausgeführt wird.",
            ],
            "Die Teilmethode wird 6-mal ausgeführt, aber nur an einer Stelle gepflegt.",
            "Trenne die Anzahl der Ausführungen von der Anzahl der Code-Stellen.",
          ),
        ],
      ),
    ],
  }),

  lesson(id, "3", 4, {
    id: "ms9-spiel-testen-optimieren",
    title: "Eigene Anwendung testen und optimieren",
    subtitle: "Systematische Testfälle, Fehlersuche und Verbesserungen im Spielprojekt",
    why: "Ein Spiel wirkt erst dann richtig fertig, wenn auch knifflige Grenzfälle, Tippfehler und zweite Spielrunden sauber funktionieren.",
    figureId: "fig-testen-optimieren",
    html: explain(
      [
        "Nach dem ersten Implementieren einer Anwendung beginnt das systematische <strong>Testen und Optimieren</strong>. Dabei reicht es nicht, nur ein einzelnes Wunschbeispiel auszuprobieren. Ein guter <strong>Testplan</strong> legt vorab Eingaben und erwartete <strong>Soll-Ergebnisse</strong> fest für: <strong>Normalfälle</strong>, <strong>Grenzwerte</strong> (knapp unter, genau auf und knapp über der Grenze), <strong>Fehleingaben</strong> (z. B. negative Zahlen oder falsche Texte) sowie einen <strong>Neustart</strong>.",
        "Weicht das beobachtete <strong>Ist-Ergebnis</strong> vom Soll-Ergebnis ab, suchst du die Ursache im Ablauf (<strong>Debuggen</strong>), korrigierst sie und führst anschließend <strong>alle bisherigen Tests erneut aus (Regressionstest)</strong>. So stellst du sicher, dass deine Korrektur keinen neuen Fehler eingebaut hat. Zur Optimierung gehören außerdem verständliche Eingabehinweise und saubere Teilmethoden.",
      ],
      "Im „Punkte-Quiz“ deckt die Testsuite drei Fehler auf: Bei genau 3 Punkten scheitert <code>punkte > 3</code> (Korrektur: <code>punkte ≥ 3</code>), eine Fehleingabe <code>−2</code> wird ohne Prüfung addiert (Korrektur: Eingabeprüfung) und beim Neustart stehen noch 4 alte Punkte im Speicher (Korrektur: <code>punkte ← 0</code> in <code>spielZuruecksetzen()</code>).",
      optRule,
    ),
    rule: optRule,
    terms: [
      ["Testfall (Soll vs. Ist)", "Konkrete Eingabe mit vorab erwartetem Ergebnis.", "Vergleicht beobachtetes Ist mit geplantem Soll."],
      ["Fehleingabe prüfen", "Ungültige Werte gezielt abfangen.", "Zum Beispiel negative Punktzahlen oder Zahlen außerhalb 1..20."],
      ["Regressionstest", "Alle alten Tests nach einer Korrektur wiederholen.", "Prüft, ob bereits funktionierende Teile intakt bleiben."],
    ],
    quiz: [
      "Warum wiederholst du nach dem Beheben eines Fehlers auch die Testfälle, die vorher schon funktioniert haben?",
      "Um sicherzustellen, dass die Änderung keinen neuen Fehler an einer anderen Stelle erzeugt hat.",
      "Weil Programme beim zweiten Ausführen immer andere Zufallsnamen für Variablen wählen.",
      "Weil ein Testfall nach einer Korrektur automatisch gelöscht wird.",
      "Ein Regressionstest prüft, ob sowohl der behobene Fehler als auch alle bisherigen Funktionen korrekt arbeiten.",
    ],
    lab: gameDebugLab,
    exercises: [
      diagnoseGameTest,
      cases(
        "optimieren-projekt",
        [
          cc(
            "Ein Spiel verlangt eine Zahl zwischen 1 und 10. Welche Eingabe prüft gezielt das Verhalten bei einer Fehleingabe?",
            "−2 oder 25",
            ["5", "7"],
            "Werte außerhalb des erlaubten Bereichs testen, ob die Anwendung ungültige Eingaben sauber abfängt.",
            "Welche Zahl liegt außerhalb von 1 bis 10?",
          ),
          cc(
            "In der ersten Runde läuft das Spiel richtig, aber nach Klick auf „Neu starten“ beginnt Runde 2 mit den alten Punkten aus Runde 1. Was fehlt?",
            "Das Zurücksetzen der Variablen (z. B. punkte ← 0) beim Spielstart",
            [
              "Ein neuer Name für die Bildschirmfarbe",
              "Das Löschen aller Testfälle",
            ],
            "Beim Neustart müssen alle Spielvariablen wieder sauber auf ihre Startwerte gesetzt werden.",
            "Welche Variable behält hier ihren alten Wert?",
          ),
          cc(
            "Was vergleichst du in jedem Testfall eines Testplans miteinander?",
            "Das vorab erwartete Soll-Ergebnis mit dem beobachteten Ist-Ergebnis",
            [
              "Zwei verschiedene Computermodelle ohne Eingabe",
              "Nur die Anzahl der Leerzeichen im Namen der Datei",
            ],
            "Erst der Soll-Ist-Vergleich zeigt eindeutig, ob ein Test bestanden oder fehlgeschlagen ist.",
            "Welche zwei Ergebnisse stehen in jeder Zeile eines Testplans?",
          ),
          cc(
            "Wie heißt das systematische Suchen und Beheben einer Fehlerursache im Code?",
            "Debuggen",
            ["Kopieren", "Formatieren"],
            "Beim Debuggen verfolgst du Bedingungen und Variablenwerte Schritt für Schritt bis zur Ursache.",
            "Schau in die Fachbegriffe dieser Lektion.",
          ),
        ],
        [
          cc(
            "Nach der Korrektur der Eingabeprüfung funktioniert Test 2 (Fehleingabe −2), aber du testest Test 1 und Test 3 nicht noch einmal. Welches Risiko entsteht?",
            "Ein neuer Nebeneffekt in der Gewinnbedingung oder beim Neustart könnte unentdeckt bleiben.",
            [
              "Keine Gefahr, eine Änderung kann niemals andere Programmteile beeinflussen.",
              "Die Anwendung startet ohne Wiederholung gar nicht mehr.",
            ],
            "Änderungen an Bedingungen oder Variablen wirken oft auf mehrere Abläufe – deshalb prüfst du die ganze Testsuite.",
            "Denke an den Zweck des Regressionstests.",
          ),
          cc(
            "Zwei Spiele liefern beide richtige Ergebnisse. Spiel A zeigt nur „Falsch“, Spiel B meldet „Bitte gib eine ganze Zahl von 1 bis 20 ein“ und gliedert den Code in drei klare Teilmethoden. Was macht Spiel B besser optimiert?",
            "Bessere Benutzerführung bei Eingaben und besser wartbare Code-Struktur",
            [
              "Spiel B braucht keine Bedingungen mehr.",
              "Spiel A ist besser, weil kürzere Fehlermeldungen immer verständlicher sind.",
            ],
            "Optimieren umfasst sowohl Verständlichkeit für Nutzerinnen und Nutzer als auch saubere Struktur im Code.",
            "Betrachte Bedienung und Codequalität gemeinsam.",
          ),
          cc(
            "Ein Mitschüler testet sein Zahlenratespiel nur einmal mit der Zahl 12 (genau die Geheimzahl) und erklärt es für fertig. Welche drei Testarten fehlen im Testplan?",
            "Grenzwerte (z. B. 1 und 20), Fehleingaben (z. B. −1 oder 99) sowie ein vollständiger Neustart",
            [
              "Keine – ein einziger Treffer beweist, dass jeder Code fehlerfrei ist.",
              "Nur das Ändern der Schriftfarbe im Editor",
            ],
            "Ein belastbarer Testplan prüft neben Normalfällen immer Grenzwerte, Fehleingaben und Neustarts.",
            "Prüfe, welche Fälle in einem vollständigen Testplan stehen müssen.",
          ),
          cc(
            "In einem Quiz erscheint bei 0 Punkten korrekt „Weiter“, bei 4 Punkten korrekt „Gewonnen“, aber bei genau 3 Punkten (Gewinngrenze ab 3) fälschlich „Weiter“. Welche Zeile ist am ehesten schuld?",
            "Eine zu strenge Bedingung punkte > 3 statt punkte ≥ 3",
            [
              "Die Initialisierung punkte ← 0 am Spielstart",
              "Die Ausgabe „Bitte Zahl eingeben“",
            ],
            "Bei genau 3 Punkten ist 3 > 3 falsch, während 3 ≥ 3 wahr ergibt.",
            "Untersuche das Verhalten genau auf der Grenze 3.",
          ),
        ],
      ),
    ],
  }),
];

export const STAGE_PROGRAMMIERUNG: Stage = {
  id,
  stageNumber: 3,
  title: "Programmieren",
  subtitle: "Objekte, Ein- und Ausgabe mit Variablen, Teilmethoden und Spielprojekte optimieren",
  icon: "code",
  accent: "violet",
  badgeTitle: "Code-Architekt",
  lehrplanLabel: "R9 und M9 · Inf9 LB 3",
  module: "3",
  lessons,
};
