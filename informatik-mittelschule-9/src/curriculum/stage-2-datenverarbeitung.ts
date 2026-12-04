import type { ExerciseGenerator, Stage } from "../model/types";
import { fmt, round } from "../exercises/format";
import { chartLab, functionSheetLab, modelSheetLab, wennLab } from "../lab/spreadsheet-labs";
import { cases, cc, choiceField, explain, lesson, numberField, textField } from "./helpers";

const id = "stage-2-datenverarbeitung";

const fnRule =
  "Jede Formel beginnt mit „=“. Funktionen wie SUMME, PRODUKT, QUOTIENT und RUNDEN verknüpfen Zellbezüge, sodass sich Ergebnisse automatisch aktualisieren.";
const modelRule =
  "Zellbezüge mit $ (z. B. $C$1) bleiben beim Kopieren fest. Relative Häufigkeiten teilen durch die Gesamtzahl, WURZEL löst Quadrat- und Pythagoras-Aufgaben.";
const wennRule =
  "=WENN(Prüfung; Dann-Wert; Sonst-Wert) prüft eine Bedingung und gibt bei WAHR den Dann-Wert, bei FALSCH den Sonst-Wert aus. Texte stehen in Anführungszeichen.";
const chartRule =
  "Säulen und Balken vergleichen Einzelwerte, Kreis- und Streifendiagramme zeigen Anteile an 100 %, Liniendiagramme (M9) zeigen zeitliche Verläufe.";

// ─── Generators Etappe 2 ────────────────────────────────────────────────────

const writeFormula: ExerciseGenerator = {
  id: "formel-schreiben",
  make(rng, level) {
    if (level === 1) {
      const mode = rng.int(0, 1);
      if (mode === 0) {
        const col = rng.pick(["B", "C", "D"]);
        const endRow = rng.int(5, 8);
        const target = `=SUMME(${col}2:${col}${endRow})`;
        return {
          prompt: `Schreibe die Formel mit einer vordefinierten Funktion, die alle Zahlen im Bereich von <code>${col}2</code> bis <code>${col}${endRow}</code> addiert.`,
          given: [`Zellbereich: <code>${col}2:${col}${endRow}</code>`],
          formulaHint: "Beginne mit „=“, nutze den Funktionsnamen SUMME und den Doppelpunkt für den Bereich.",
          fields: [
            textField("Formel", [target], `z. B. =SUMME(B2:B5)`, {
              slips: [
                {
                  value: `SUMME(${col}2:${col}${endRow})`,
                  hint: "Vergiss das Gleichheitszeichen „=“ am Anfang nicht.",
                },
                {
                  value: `=SUMME(${col}2;${col}${endRow})`,
                  hint: "Ein Semikolon addiert nur die erste und letzte Zelle – für den ganzen Bereich brauchst du einen Doppelpunkt (:).",
                },
              ],
            }),
          ],
          steps: [
            "Jede Formel beginnt mit <code>=</code>.",
            `Der Bereich von ${col}2 bis ${col}${endRow} wird mit Doppelpunkt als <code>${col}2:${col}${endRow}</code> geschrieben.`,
            `<strong>${target}</strong>`,
          ],
        };
      }
      const row = rng.int(2, 6);
      const target = `=PRODUKT(B${row};C${row})`;
      return {
        prompt: `In <code>B${row}</code> steht die Stückzahl, in <code>C${row}</code> der Einzelpreis. Schreibe die Formel mit der Funktion <code>PRODUKT</code>.`,
        given: [`Menge in <code>B${row}</code>`, `Einzelpreis in <code>C${row}</code>`],
        formulaHint: "Trenne die beiden Zelladressen in =PRODUKT(...) durch ein Semikolon (;).",
        fields: [
          textField("Formel", [target, `=PRODUKT(C${row};B${row})`, `=PRODUKT(B${row}:C${row})`], "z. B. =PRODUKT(B2; C2)", {
            slips: [
              {
                value: `PRODUKT(B${row};C${row})`,
                hint: "Vergiss das Gleichheitszeichen „=“ am Anfang nicht.",
              },
              {
                value: `=PRODUKT(B${row},C${row})`,
                hint: "In deutschsprachigen Tabellenprogrammen trennt das Semikolon (;), nicht das Komma.",
              },
            ],
          }),
        ],
        steps: [
          "Setze ein <code>=</code> vor den Funktionsnamen <code>PRODUKT</code>.",
          `Verknüpfe <code>B${row}</code> und <code>C${row}</code> mit einem Semikolon: <strong>${target}</strong>.`,
        ],
      };
    }

    const mode = rng.int(0, 1);
    if (mode === 0) {
      const row = rng.int(2, 5);
      const target = `=QUOTIENT(B${row};C${row})`;
      return {
        prompt: `In <code>B${row}</code> stehen die vorrätigen Äpfel, in <code>C${row}</code> die Äpfel je Tüte. Welche Formel berechnet die Anzahl voller Tüten ohne Rest (ganzzahliger Anteil)?`,
        given: [`Zähler in <code>B${row}</code>`, `Nenner in <code>C${row}</code>`],
        fields: [
          textField("Formel", [target], "z. B. =QUOTIENT(B2; C2)", {
            slips: [
              {
                value: `=B${row}/C${row}`,
                hint: "Eine einfache Division mit / liefert Nachkommastellen; für den ganzzahligen Anteil nutze QUOTIENT.",
              },
              {
                value: `QUOTIENT(B${row};C${row})`,
                hint: "Vergiss das Gleichheitszeichen „=“ am Anfang nicht.",
              },
            ],
          }),
        ],
        steps: [
          "Für den ganzzahligen Anteil einer Division gibt es die Funktion <code>QUOTIENT(Zähler; Nenner)</code>.",
          `Setze die beiden Zellbezüge ein: <strong>${target}</strong>.`,
        ],
      };
    }
    const row = rng.int(2, 6);
    const places = rng.pick([1, 2]);
    const target = `=RUNDEN(D${row}/E${row};${places})`;
    return {
      prompt: `Der Gesamtbetrag in <code>D${row}</code> soll durch die Personenzahl in <code>E${row}</code> geteilt und mit einer Funktion auf ${places} ${places === 1 ? "Nachkommastelle" : "Nachkommastellen"} gerundet werden. Schreibe die passende Formel.`,
      given: [`Gesamtbetrag in <code>D${row}</code>`, `Personen in <code>E${row}</code>`, `Nachkommastellen: ${places}`],
      fields: [
        textField("Formel", [target], `z. B. =RUNDEN(D2/E2; ${places})`, {
          slips: [
            {
              value: `=D${row}/E${row}`,
              hint: "Nutze zusätzlich die Funktion RUNDEN(...; Stellen).",
            },
            {
              value: `RUNDEN(D${row}/E${row};${places})`,
              hint: "Jede Formel beginnt mit „=“.",
            },
          ],
        }),
      ],
      steps: [
        `Die Division lautet <code>D${row}/E${row}</code>.`,
        `Umschließe sie mit <code>RUNDEN(...; ${places})</code>: <strong>${target}</strong>.`,
      ],
    };
  },
};

const evaluateFunction: ExerciseGenerator = {
  id: "funktions-rechnen",
  make(rng, level) {
    if (level === 1) {
      const divisor = rng.pick([4, 5, 6]);
      const full = rng.int(4, 8);
      const rem = rng.int(1, divisor - 1);
      const dividend = full * divisor + rem;
      const slips: Array<{ value: number; hint: string }> = [];
      if (rem !== full) {
        slips.push({
          value: rem,
          hint: "Das ist der Rest – gefragt ist, wie oft der Nenner ganz hineinpasst.",
        });
      }
      slips.push({
        value: round(dividend / divisor, 2),
        hint: "QUOTIENT liefert nur den ganzzahligen Anteil ohne Nachkommastellen.",
      });
      return {
        prompt: `Berechne das Ergebnis der Tabellenfunktion <code>=QUOTIENT(${dividend}; ${divisor})</code>.`,
        given: [`Zähler = ${dividend}`, `Nenner = ${divisor}`],
        formulaHint: "QUOTIENT gibt nur den ganzzahligen Anteil der Division zurück und schneidet den Rest ab.",
        fields: [
          numberField("Ergebnis", full, "", 0, {
            tolerance: 0,
            slips,
          }),
        ],
        steps: [
          `${dividend} : ${divisor} = ${full} Rest ${rem}.`,
          `<code>QUOTIENT</code> liefert nur den ganzzahligen Anteil: <strong>${full}</strong>.`,
        ],
      };
    }

    const a = rng.int(3, 8);
    const b = rng.pick([2, 2.5, 3]);
    const fix = rng.pick([14, 17, 20]);
    const total = round(a * b + fix, 2);
    const perTeam = round(total / 3, 2);
    return {
      prompt:
        "In einer Einkaufstabelle steht in <code>D2</code> die Formel <code>=PRODUKT(B2; C2)</code>, in <code>D3</code> der feste Betrag und in <code>D4</code> die Formel <code>=RUNDEN(SUMME(D2:D3)/3; 2)</code>. Berechne das Ergebnis in <code>D4</code>.",
      given: [
        `<code>B2 = ${a}</code>`,
        `<code>C2 = ${fmt(b, 2)} €</code>`,
        `<code>D3 = ${fmt(fix, 2)} €</code>`,
      ],
      fields: [
        numberField("Wert in D4", perTeam, "€", 2, {
          slips: [
            {
              value: total,
              hint: "Du hast die Summe berechnet – teile noch durch 3 und runde auf 2 Stellen.",
            },
          ],
        }),
      ],
      steps: [
        `Zuerst <code>D2</code>: ${a} · ${fmt(b, 2)} € = ${fmt(a * b, 2)} €.`,
        `Dann <code>SUMME(D2:D3)</code>: ${fmt(a * b, 2)} € + ${fmt(fix, 2)} € = ${fmt(total, 2)} €.`,
        `Durch 3 geteilt und auf 2 Nachkommastellen gerundet: <strong>${fmt(perTeam, 2)} €</strong>.`,
      ],
    };
  },
};

const percentAndFreq: ExerciseGenerator = {
  id: "prozent-haeufigkeit",
  make(rng, level) {
    const total = rng.pick([20, 25, 40, 50]);
    const step = total === 20 ? 2 : total === 25 ? 3 : total === 40 ? 4 : 5;
    const count = step * rng.int(2, Math.floor((total - step) / step));
    const pct = round((count / total) * 100, 1);

    if (level === 1) {
      return {
        prompt:
          "Eine Tabelle wertet eine Klassenumfrage aus. Berechne die relative Häufigkeit von Option A in Prozent (<code>=B2/$B$5</code> als Prozentzahl).",
        given: [
          `Stimmen für Option A (<code>B2</code>): ${count}`,
          `Gesamtstimmen (<code>B5</code>): ${total}`,
        ],
        formulaHint: "Teile die Stimmenzahl von A durch die Gesamtstimmen und multipliziere mit 100 %.",
        fields: [
          numberField("Relative Häufigkeit", pct, "%", 1, {
            slips: [
              {
                value: round(count / total, 2),
                hint: "Das ist der Dezimalwert – gib hier den Prozentwert (mal 100) an.",
              },
            ],
          }),
        ],
        steps: [
          `Teile ${count} durch ${total}: ${fmt(count / total, 2)}.`,
          `Als Prozentwert: ${fmt(count / total, 2)} · 100 % = <strong>${fmt(pct, 1)} %</strong>.`,
        ],
      };
    }

    const basePrice = rng.pick([40, 60, 80, 100, 120]);
    const discount = rng.pick([10, 15, 20, 25]);
    const finalPrice = round(basePrice * (1 - discount / 100), 2);
    const saved = round((basePrice * discount) / 100, 2);
    return {
      prompt:
        "In einer Preisliste steht der Grundpreis in <code>B2</code> und der feste Rabattsatz im <strong>Prozentformat</strong> in <code>C1</code> (intern als Dezimalzahl gespeichert). Berechne den Endpreis und wähle die Formel, die sich ohne Fehler in die Zeilen darunter kopieren lässt.",
      given: [
        `Grundpreis (<code>B2</code>): ${basePrice} €`,
        `Rabattsatz (<code>C1</code>, Prozentformat): ${discount} % (Zellwert ${fmt(discount / 100, 2)})`,
      ],
      fields: [
        numberField("Endpreis", finalPrice, "€", 2, {
          slips: [
            {
              value: saved,
              hint: `${fmt(saved, 2)} € ist der Rabattbetrag – ziehe ihn vom Grundpreis ${basePrice} € ab.`,
            },
          ],
        }),
        choiceField(rng, "Kopierfeste Formel in D2", "=B2*(1-$C$1)", [
          "=B2*(1-C1)",
          "=$B$2*(1-C1)",
        ]),
      ],
      steps: [
        `Im Prozentformat speichert <code>C1</code> den Wert ${fmt(discount / 100, 2)}: Rabatt = ${basePrice} € · ${fmt(discount / 100, 2)} = ${fmt(saved, 2)} € → Endpreis = ${basePrice} € − ${fmt(saved, 2)} € = ${fmt(finalPrice, 2)} €.`,
        "Nur der gemeinsame Rabattsatz in <code>C1</code> wird absolut fixiert (<code>$C$1</code>), während <code>B2</code> zeilenweise mitwandert.",
        `<strong>${fmt(finalPrice, 2)} € · =B2*(1-$C$1)</strong>.`,
      ],
    };
  },
};

const geometrySqrt: ExerciseGenerator = {
  id: "geometrie-wurzel",
  make(rng, level) {
    if (level === 1) {
      const side = rng.int(4, 12);
      const area = side * side;
      return {
        prompt:
          "In Zelle <code>A2</code> steht der Flächeninhalt eines Quadrats. Berechne das Ergebnis von <code>=WURZEL(A2)</code> (die Seitenlänge).",
        given: [`Flächeninhalt in <code>A2</code>: ${area} cm²`],
        formulaHint: "Suche die positive Zahl, die mit sich selbst multipliziert den Flächeninhalt ergibt.",
        fields: [
          numberField("Seitenlänge", side, "cm", 0, {
            tolerance: 0,
            slips: [
              {
                value: area / 2,
                hint: "WURZEL halbiert die Zahl nicht, sondern sucht die Zahl mit a · a = A.",
              },
            ],
          }),
        ],
        steps: [
          `Da ${side} · ${side} = ${area}, ist die Quadratwurzel aus ${area} gleich ${side}.`,
          `<strong>${side} cm</strong>`,
        ],
      };
    }

    const [a, b, c] = rng.pick([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [9, 12, 15],
      [8, 15, 17],
    ]);
    return {
      prompt:
        "In einer Geometrie-Tabelle stehen die Seitenlängen eines Rechtecks in <code>B2</code> und <code>C2</code>. Berechne die Länge der Diagonale mit dem Satz des Pythagoras und wähle die passende Tabellenformel.",
      given: [`Seite a in <code>B2</code>: ${a} cm`, `Seite b in <code>C2</code>: ${b} cm`],
      fields: [
        numberField("Diagonale d", c, "cm", 0, {
          tolerance: 0,
          slips: [
            { value: a + b, hint: "Addiere die Quadrate unter der Wurzel, nicht einfach a + b." },
            { value: a * a + b * b, hint: "Ziehe am Ende noch die Wurzel aus a² + b²." },
          ],
        }),
        choiceField(rng, "Passende Formel in D2", "=WURZEL(B2^2+C2^2)", [
          "=WURZEL(B2+C2)",
          "=SUMME(B2;C2)^2",
        ]),
      ],
      steps: [
        `Berechne a² + b² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}.`,
        `Die Wurzel aus ${a * a + b * b} ist ${c}.`,
        `<strong>${c} cm · =WURZEL(B2^2+C2^2)</strong>.`,
      ],
    };
  },
};

const evaluateWenn: ExerciseGenerator = {
  id: "wenn-auswerten",
  make(rng, level) {
    if (level === 1) {
      const limit = rng.pick([10, 12, 15, 20]);
      const val = limit + rng.pick([-3, -1, 0, 2, 4]);
      const pass = val >= limit;
      return {
        prompt: `Welche Ausgabe erscheint in Zelle <code>C2</code> für die Formel <code>=WENN(B2>=${limit}; "bestanden"; "üben")</code>?`,
        given: [`Zelle <code>B2</code> = ${val}`],
        formulaHint: `Prüfe zuerst, ob ${val} größer oder gleich ${limit} ist (WAHR → Dann-Wert, FALSCH → Sonst-Wert).`,
        fields: [
          choiceField(rng, "Ausgabe in C2", pass ? "bestanden" : "üben", [
            pass ? "üben" : "bestanden",
            "WAHR",
          ]),
        ],
        steps: [
          `Prüfung: ${val} ≥ ${limit} ist <strong>${pass ? "WAHR" : "FALSCH"}</strong>.`,
          `Deshalb wird der ${pass ? "Dann-Wert" : "Sonst-Wert"} ausgegeben: <strong>${pass ? "bestanden" : "üben"}</strong>.`,
        ],
      };
    }

    const limit = rng.pick([40, 50, 60]);
    const val = rng.pick([limit - 10, limit, limit + 10, limit + 20]);
    const pass = val >= limit;
    const out = pass ? round(val * 0.9, 2) : val;
    return {
      prompt: `Ein Onlineshop berechnet den Zahlbetrag in <code>C2</code> mit <code>=WENN(B2>=${limit}; B2*0,9; B2)</code>. Berechne das genaue Ergebnis für den Warenwert in <code>B2</code>.`,
      given: [`Warenwert in <code>B2</code>: ${val} €`],
      fields: [
        numberField("Wert in C2", out, "€", 2, {
          slips: [
            {
              value: pass ? val : round(val * 0.9, 2),
              hint: pass
                ? `Bei ${val} € ist ${val} ≥ ${limit} WAHR – hier gilt der Dann-Wert B2*0,9.`
                : `Bei ${val} € ist ${val} ≥ ${limit} FALSCH – es gibt keinen Rabatt.`,
            },
          ],
        }),
      ],
      steps: [
        `Prüfung: ${val} ≥ ${limit} ist ${pass ? "WAHR" : "FALSCH"}.`,
        pass
          ? `Dann-Wert: ${val} € · 0,9 = <strong>${fmt(out, 2)} €</strong>.`
          : `Sonst-Wert: unverändert <strong>${fmt(out, 2)} €</strong>.`,
      ],
    };
  },
};

const chartAngles: ExerciseGenerator = {
  id: "anteil-winkel-streifen",
  make(rng, level) {
    if (level === 1) {
      const pct = rng.pick([10, 15, 20, 25, 30, 35, 40, 45, 50]);
      const deg = (pct * 360) / 100;
      return {
        prompt:
          "Du möchtest einen Prozentanteil maßstäblich in einem Kreisdiagramm darstellen. Berechne den passenden Mittelpunktswinkel in Grad.",
        given: [`Anteil: ${pct} %`, "Vollkreis = 360°"],
        formulaHint: "1 % entspricht 3,6°. Multipliziere den Prozentwert mit 3,6°.",
        fields: [
          numberField("Mittelpunktswinkel", deg, "°", 0, {
            tolerance: 0,
            slips: [
              {
                value: pct,
                hint: "Der Vollkreis hat 360°, nicht 100°. Multipliziere den Prozentwert mit 3,6.",
              },
            ],
          }),
        ],
        steps: [
          `Rechne ${pct} · 3,6° (oder ${pct}/100 · 360°).`,
          `<strong>${deg}°</strong>`,
        ],
      };
    }

    const total = rng.pick([20, 40, 50]);
    const unit = total === 20 ? 1 : total === 40 ? 2 : 5;
    const count = unit * rng.int(2, Math.floor((total * 0.6) / unit));
    const pct = round((count / total) * 100, 1);
    const deg = round((count / total) * 360, 1);
    return {
      prompt:
        "In einer Umfrage nennen mehrere Jugendliche das Fahrrad als Schulweg. Bestimme die relative Häufigkeit in Prozent und den genauen Mittelpunktswinkel für das Kreisdiagramm.",
      given: [`Antworten „Fahrrad“: ${count}`, `Befragte gesamt: ${total}`],
      fields: [
        numberField("Relative Häufigkeit", pct, "%", 1),
        numberField("Kreiswinkel", deg, "°", 1, {
          slips: [
            {
              value: pct,
              hint: "Multipliziere die relative Häufigkeit noch mit 360°, um den Winkel zu erhalten.",
            },
          ],
        }),
      ],
      steps: [
        `Relative Häufigkeit: ${count} : ${total} = ${fmt(count / total, 2)} = ${fmt(pct, 1)} %.`,
        `Kreiswinkel: ${fmt(count / total, 2)} · 360° = <strong>${fmt(deg, 1)}°</strong>.`,
      ],
    };
  },
};

// ─── 4 Lektionen Etappe 2 ───────────────────────────────────────────────────

const lessons = [
  lesson(id, "2", 1, {
    id: "ms9-tabellen-funktionen",
    title: "Funktionen in der Tabellenkalkulation",
    subtitle: "SUMME, PRODUKT, QUOTIENT, RUNDEN und Zellverknüpfungen sicher anwenden",
    why: "Mit vordefinierten Funktionen rechnet deine Tabelle in Sekunden neu, sobald sich ein Preis oder eine Menge ändert.",
    figureId: "fig-tabellen-funktionen",
    html: explain(
      [
        "Als Wiederholung aus Klasse 8 kennst du Zellen (z. B. <code>B2</code>), Zeilen, Spalten und Grundrechenarten mit Formeln. In Klasse 9 nutzt du zusätzlich <strong>vordefinierte Funktionen</strong>. Jede Formel beginnt mit einem Gleichheitszeichen (<code>=</code>), gefolgt vom Funktionsnamen und Klammern für die Argumente.",
        "<code>=SUMME(D2:D4)</code> addiert alle Zellen eines Bereichs (der Doppelpunkt steht für „bis“). <code>=PRODUKT(B2; C2)</code> multipliziert die genannten Zellen (das Semikolon trennt einzelne Argumente). <code>=QUOTIENT(17; 5)</code> liefert den <strong>ganzzahligen Anteil</strong> einer Division (hier 3, ohne Rest). <code>=RUNDEN(D5/3; 2)</code> rundet ein Ergebnis auf die angegebene Zahl von Nachkommastellen.",
      ],
      "Für das Klassenfest stehen 4 Brezeln in <code>B2</code> und 2,00 € in <code>C2</code>. Mit <code>=PRODUKT(B2; C2)</code> berechnet <code>D2</code> den Preis 8,00 €. Zusammen mit 15,00 € (<code>D3</code>) und 15,00 € (<code>D4</code>) ergibt <code>=SUMME(D2:D4)</code> in <code>D5</code> genau 38,00 €. In <code>D6</code> liefert <code>=RUNDEN(D5/3; 2)</code> den gerundeten Betrag 12,67 € je Team.",
      fnRule,
    ),
    rule: fnRule,
    terms: [
      ["SUMME(Bereich)", "Addiert alle Zahlen im Zellbereich.", "Beispiel: =SUMME(D2:D4)."],
      ["PRODUKT(a; b)", "Multipliziert die angegebenen Werte/Zellen.", "Beispiel: =PRODUKT(B2; C2)."],
      ["QUOTIENT(a; b)", "Ganzzahliger Anteil von a geteilt durch b.", "Beispiel: =QUOTIENT(38; 10) ergibt 3."],
      ["RUNDEN(Zahl; Stellen)", "Rundet auf die gewünschte Stellenzahl.", "Beispiel: =RUNDEN(38/3; 2) ergibt 12,67."],
    ],
    quiz: [
      "Welches Ergebnis liefert =QUOTIENT(23; 5) in einer Tabellenkalkulation?",
      "4",
      "4,6",
      "3",
      "QUOTIENT liefert nur den ganzzahligen Anteil der Division: 5 passt genau viermal ganz in 23 (Rest 3 entfällt).",
    ],
    lab: functionSheetLab,
    exercises: [writeFormula, evaluateFunction],
  }),

  lesson(id, "2", 2, {
    id: "ms9-prozent-haeufigkeit-geometrie",
    title: "Prozent, relative Häufigkeit und Geometrie",
    subtitle: "Zellverknüpfungen mit Prozentrechnung, relativer Häufigkeit und WURZEL",
    why: "Rabatte, Umfragen und Flächenberechnungen wiederholen sich ständig – ein Rechenblatt löst alle Fälle mit derselben Formel.",
    figureId: "fig-prozent-geometrie",
    html: explain(
      [
        "In der <strong>Prozentrechnung</strong> steht ein gemeinsamer Prozentsatz (z. B. 25 % Rabatt) oft einmal oben in einer Zelle wie <code>C1</code>. Ist <code>C1</code> als <strong>Prozent</strong> formatiert, speichert die Tabellenkalkulation intern den Dezimalwert <code>0,25</code> (zeigt aber <code>25 %</code> an). Damit sich der Bezug beim Kopieren der Formel nicht verschiebt, machst du ihn mit Dollarzeichen <strong>absolut</strong>: <code>=B2*(1-$C$1)</code> liefert den Endpreis und <code>=B2*$C$1</code> den Rabattbetrag. Steht in <code>C1</code> stattdessen die nackte Zahl <code>25</code> ohne Prozentformat, teilst du in der Formel durch 100: <code>=B2*(1-$C$1/100)</code>.",
        "Für die <strong>relative Häufigkeit</strong> einer Umfrage teilst du die Anzahl einer Antwort durch die Gesamtzahl aller Stimmen: <code>=B2/$B$5</code>. Formatiert als Prozent ergibt die Summe aller relativen Häufigkeiten genau 100 %. Für <strong>geometrische Berechnungen</strong> nutzt du neben Multiplikationen die Funktion <strong><code>WURZEL</code></strong> – etwa <code>=WURZEL(A2)</code> für die Seite eines Quadrats oder <code>=WURZEL(B2^2+C2^2)</code> für die Diagonale eines Rechtecks.",
      ],
      "Bei 80 € Grundpreis (<code>B2</code>) und 25 % Rabatt im Prozentformat (<code>$C$1</code> speichert <code>0,25</code>) ergibt <code>=B2*(1-$C$1)</code> = 80 · (1 − 0,25) den Endpreis 60,00 € (Rabatt <code>=B2*$C$1</code> = 20,00 €). Bei einem Rechteck mit 3 cm und 4 cm liefert <code>=WURZEL(B2^2+C2^2)</code> die exakte Diagonale 5 cm.",
      modelRule,
    ),
    rule: modelRule,
    terms: [
      ["Absoluter Bezug ($C$1)", "Bleibt beim Kopieren einer Formel fest.", "Im Prozentformat speichert 25 % intern 0,25 (für =B2*(1-$C$1))."],
      ["Relative Häufigkeit", "Anteil einer Gruppe an der Gesamtzahl.", "Formel: =B2/$B$5 (Summe aller Anteile = 100 %)."],
      ["WURZEL(Zahl)", "Berechnet die Quadratwurzel.", "Zum Beispiel Seitenlänge =WURZEL(A2) oder Diagonale."],
    ],
    quiz: [
      "Du schreibst in C2 die Formel =B2/$B$5 für die relative Häufigkeit und kopierst sie nach C3. Was steht in C3?",
      "=B3/$B$5",
      "=B3/$B$6",
      "=B2/$B$5",
      "Der relative Bezug B2 passt sich zu B3 an, während der absolute Bezug $B$5 auf der Gesamtsumme bleibt.",
    ],
    lab: modelSheetLab,
    exercises: [percentAndFreq, geometrySqrt],
  }),

  lesson(id, "2", 3, {
    id: "ms9-wenn-funktion",
    title: "Entscheidungen mit der WENN-Funktion",
    subtitle: "Bedingungen prüfen, Werte vergleichen und Ergebnisse automatisch ausgeben",
    why: "Versandkostenfrei ab 50 €, bestanden ab 12 Punkten oder Rabatt ab einer Mindestmenge – überall stecken Wenn-Dann-Regeln.",
    figureId: "fig-wenn-funktion",
    html: explain(
      [
        "Mit der Funktion <strong><code>WENN</code></strong> trifft deine Tabelle automatisch Fallunterscheidungen. Sie hat immer drei durch Semikola getrennte Teile: <code>=WENN(Prüfung; Dann-Wert; Sonst-Wert)</code>.",
        "Die <strong>Prüfung</strong> vergleicht zwei Werte (z. B. <code>B2>=50</code>) und liefert entweder <strong>WAHR</strong> oder <strong>FALSCH</strong>. Bei WAHR erscheint der Dann-Wert, bei FALSCH der Sonst-Wert. Achte genau auf die Grenze: „ab 50 €“ bedeutet <code>>=50</code> (50 gehört dazu), während <code>>50</code> erst ab 50,01 € gilt. Textausgaben wie <code>\"bestanden\"</code> stehen immer in Anführungszeichen.",
      ],
      "In <code>C2</code> steht <code>=WENN(B2>=50; 0; 4,90)</code>. Bei einem Einkauf von 50 € in <code>B2</code> ist <code>50 >= 50</code> wahr, also betragen die Versandkosten 0,00 €. Bei 48 € ist die Prüfung falsch und es werden 4,90 € angezeigt.",
      wennRule,
    ),
    rule: wennRule,
    terms: [
      ["=WENN(P; D; S)", "Zweiseitige Entscheidung in einer Tabellenzelle.", "P = Prüfung, D = Dann-Wert (WAHR), S = Sonst-Wert (FALSCH)."],
      ["Grenzwert (> vs. >=)", "Bestimmt, ob der Grenzwert selbst noch zählt.", "„Mindestens 12“ heißt >=12, nicht >12."],
      ["Text in WENN", "Wörter müssen in Anführungszeichen stehen.", "Beispiel: \"bestanden\" statt bestanden."],
    ],
    quiz: [
      "Ab einschließlich 12 Punkten ist ein Test bestanden. Welche Formel in C2 setzt das fehlerfrei um?",
      "=WENN(B2>=12; \"bestanden\"; \"üben\")",
      "=WENN(B2>12; \"bestanden\"; \"üben\")",
      "=WENN(B2>=12; \"üben\"; \"bestanden\")",
      "„Ab einschließlich 12“ braucht >=12, und bei WAHR muss zuerst der Dann-Wert \"bestanden\" stehen.",
    ],
    lab: wennLab,
    exercises: [
      evaluateWenn,
      cases(
        "wenn-pruefen-bauen",
        [
          cc(
            "Welche drei Teile stehen in der richtigen Reihenfolge in einer WENN-Funktion?",
            "Prüfung ; Dann-Wert ; Sonst-Wert",
            ["Dann-Wert ; Prüfung ; Sonst-Wert", "Sonst-Wert ; Dann-Wert ; Prüfung"],
            "Zuerst wird geprüft, dann folgt der Wert für WAHR und zuletzt der Wert für FALSCH.",
            "Lies den Satz laut: WENN (Prüfung), DANN (...), SONST (...).",
          ),
          cc(
            "In einer WENN-Funktion soll das Wort „Gratis“ ausgegeben werden. Wie schreibst du es in der Formel?",
            "In Anführungszeichen: \"Gratis\"",
            ["Ohne Anführungszeichen mit Gleichheitszeichen: =Gratis", "In runden Klammern: (Gratis)"],
            "Texte innerhalb einer Formel werden durch Anführungszeichen von Zellnamen und Funktionen unterschieden.",
            "Wie kennzeichnet die Tabellenkalkulation Text in Formeln?",
          ),
          cc(
            "Welcher Vergleichsoperator prüft in einer WENN-Funktion „höchstens 15“ (15 gehört noch dazu)?",
            "<=15",
            ["<15", ">=15"],
            "„Höchstens 15“ schließt die Grenze 15 mit ein, also kleiner oder gleich (<=15).",
            "Überlege, ob die Zahl 15 selbst die Bedingung erfüllen soll.",
          ),
          cc(
            "Welches Trennzeichen trennt in einer deutschen Tabellenkalkulation die drei Teile innerhalb von WENN(...)?",
            "Das Semikolon (;)",
            ["Der Doppelpunkt (:)", "Das Dollarzeichen ($)"],
            "Argumente einer Funktion werden mit Semikolon getrennt; der Doppelpunkt kennzeichnet Zellbereiche.",
            "Vergleiche =WENN(B2>=50; 0; 4,90) Zeichen für Zeichen.",
          ),
        ],
        [
          cc(
            "Ab 20 € gibt es ein Geschenk. In der Tabelle steht =WENN(B2>20; \"Ja\"; \"Nein\"). Bei genau 20 € erscheint „Nein“. Wo liegt der Fehler?",
            "Der Operator > schließt 20 aus; richtig ist >=20.",
            [
              "Die Anführungszeichen bei \"Ja\" müssen gelöscht werden.",
              "Die Funktion müsste SUMME statt WENN heißen.",
            ],
            "Genau am Grenzwert 20 ist 20 > 20 falsch, aber 20 >= 20 wahr.",
            "Prüfe das Vergleichszeichen direkt am Grenzwert 20.",
          ),
          cc(
            "Die Formel =WENN(B2<10; \"ok\"; \"nachbestellen\") soll warnen, wenn weniger als 10 Stück im Lager sind. Warum zeigt sie bei 3 Stück fälschlich „ok“ an?",
            "Dann-Wert und Sonst-Wert wurden vertauscht.",
            [
              "Die Zahl 3 ist größer als 10.",
              "WENN darf nur mit Zahlen, nicht mit Text arbeiten.",
            ],
            "Wenn B2 < 10 wahr ist, muss der Dann-Wert „nachbestellen“ lauten, nicht „ok“.",
            "Prüfe, welcher Text bei WAHR (weniger als 10 Stück) erscheinen soll.",
          ),
          cc(
            "In C2 steht =WENN(B2>=12; bestanden; \"üben\") und die Tabellenkalkulation meldet #NAME?. Was ist die Ursache?",
            "Bei bestanden fehlen die Anführungszeichen (\"bestanden\").",
            [
              "Die Zahl 12 müsste in Anführungszeichen stehen.",
              "WENN darf keinen Vergleichsoperator >= enthalten.",
            ],
            "Ohne Anführungszeichen sucht das Programm nach einem unbekannten Zellnamen oder Funktionsnamen.",
            "Vergleiche die Schreibweise von bestanden und \"üben\".",
          ),
          cc(
            "Bei genau 40 € Warenwert (B2) soll ein Rabatt von 10 % über =WENN(B2>=40; B2*0,9; B2) greifen. Wie ändert sich das Ergebnis, wenn jemand B2*0,1 statt B2*0,9 schreibt?",
            "Die Zelle zeigt nur den Rabattbetrag (4 €) statt des Endpreises (36 €).",
            [
              "Die Zelle zeigt weiterhin 36 € Endpreis.",
              "Die Prüfung B2>=40 wird dadurch FALSCH.",
            ],
            "10 % Rabatt bedeuten 90 % Restpreis (· 0,9); · 0,1 berechnet lediglich die Ersparnis.",
            "Rechne 40 · 0,1 und vergleiche es mit dem gewünschten Endpreis.",
          ),
        ],
      ),
    ],
  }),

  lesson(id, "2", 4, {
    id: "ms9-diagramme-waehlen",
    title: "Daten als Diagramm darstellen",
    subtitle: "Säulen-, Balken-, Streifen-, Linien- und Kreisdiagramm treffend wählen",
    why: "Ein passendes Diagramm macht Muster sofort sichtbar – ein unpassender Typ oder eine abgeschnittene Achse führt in die Irre.",
    figureId: "fig-diagramme",
    html: explain(
      [
        "Zahlenreihen lassen sich in Schaubildern schneller erfassen als in langen Tabellen. Welcher Diagrammtyp passt, hängt von der Art deiner Daten ab:",
        "<strong>Säulendiagramme</strong> (senkrecht) und <strong>Balkendiagramme</strong> (waagerecht) vergleichen einzelne Größen direkt nebeneinander; Balken eignen sich besonders bei langen Kategorienamen. <strong>Kreis-</strong> und <strong>Streifendiagramme</strong> zeigen <strong>Anteile an einem Ganzen</strong> (die Summe beträgt immer 100 %; im Kreis entspricht 1 % genau 3,6°). <strong>Liniendiagramme</strong> (M9) stellen <strong>zeitliche Verläufe</strong> dar, etwa Temperaturen über Tage oder Verkäufe über Monate.",
      ],
      "Die Schulwege einer Klasse ergeben zusammen 100 % (z. B. 50 % Fahrrad, 20 % Zu Fuß, 20 % Bus, 10 % Bahn) → Kreisdiagramm (Fahrrad = 180°) oder Streifendiagramm. Die Tagestemperaturen von Montag bis Freitag bilden einen Verlauf → Liniendiagramm. Vier Projekträume mit langen Namen vergleicht ein Balkendiagramm übersichtlich.",
      chartRule,
    ),
    rule: chartRule,
    terms: [
      ["Säulen- / Balkendiagramm", "Direkter Vergleich einzelner Werte.", "Balken (waagerecht) bieten Platz für lange Beschriftungen."],
      ["Kreis- / Streifendiagramm", "Anteile an einem Ganzen (Summe = 100 %).", "Kreiswinkel α = Anteil · 360° (z. B. 25 % = 90°)."],
      ["Liniendiagramm (M9)", "Entwicklung über die Zeit.", "Macht Steigen, Fallen und Trends sichtbar."],
    ],
    quiz: [
      "Für welchen Datensatz ist ein Kreisdiagramm ungeeignet?",
      "Mehrfachauswahl „Welche Sportarten magst du?“ (Summe der Antworten: 145 %)",
      "Aufteilung des Klassenbudgets auf vier Ausgabenposten (Summe: 100 %)",
      "Wahl des Ausflugsziels mit genau einer Stimme pro Person (Summe: 100 %)",
      "Ein Kreisdiagramm stellt Anteile eines Ganzen dar und setzt voraus, dass sich alle Teile zu genau 100 % ergänzen.",
    ],
    lab: chartLab,
    exercises: [
      chartAngles,
      cases(
        "diagramm-auswahl",
        [
          cc(
            "Du willst zeigen, wie sich die Durchschnittstemperatur von Januar bis Dezember verändert hat (M9).",
            "Liniendiagramm",
            ["Kreisdiagramm", "Streifendiagramm"],
            "Monate bilden eine zeitliche Reihenfolge, deren Verlauf eine Linie am klarsten zeigt.",
            "Welcher Diagrammtyp passt zu einer zeitlichen Entwicklung?",
          ),
          cc(
            "Sechs sehr lange Namen von Ausbildungsberufen sollen mit ihren Bewerberzahlen verglichen werden.",
            "Balkendiagramm (waagerecht)",
            ["Kreisdiagramm ohne Beschriftung", "Liniendiagramm"],
            "Bei waagerechten Balken lassen sich lange Namen links sauber und lesbar anordnen.",
            "Wo haben lange Beschriftungen am meisten Platz?",
          ),
          cc(
            "Eine Klassenumfrage hat genau eine Antwort pro Person (Summe der Anteile = 100 %). Welcher Diagrammtyp zeigt die Anteile am Ganzen direkt?",
            "Kreis- oder Streifendiagramm",
            ["Nur eine unsortierte Textliste", "Liniendiagramm"],
            "Kreis- und Streifendiagramme stellen Teile eines Ganzen (100 %) maßstäblich dar.",
            "Achte auf das Stichwort „Anteile am Ganzen (100 %)“.",
          ),
          cc(
            "Vier Klassen (9a, 9b, 9c, 9d) haben unterschiedliche Punktzahlen beim Sportfest erreicht. Welcher Typ vergleicht die vier Werte klar nebeneinander?",
            "Säulendiagramm",
            ["Kreisdiagramm", "Liniendiagramm"],
            "Kurze Kategorienamen mit direkten Größenvergleichen passen ideal in ein Säulendiagramm.",
            "Kurze Namen und direkter Höhenvergleich sprechen für senkrechte Balken.",
          ),
        ],
        [
          cc(
            "Ein Säulendiagramm zeigt zwei Werte (92 und 96), aber die senkrechte Achse beginnt erst bei 90 statt bei 0. Welche Wirkung entsteht?",
            "Der kleine Unterschied wirkt optisch stark übertrieben (die zweite Säule ist dreimal so hoch).",
            [
              "Die beiden Säulen verschwinden vollständig.",
              "Das Diagramm wird dadurch besonders genau und unmissverständlich.",
            ],
            "Eine abgeschnittene y-Achse verzerrt die Längenverhältnisse der Säulen.",
            "Vergleiche die sichtbare Säulenhöhe (2 zu 6) mit dem echten Verhältnis (92 zu 96).",
          ),
          cc(
            "Jemand verbindet die Besucherzahlen von „Holz-Technik“, „Foto-Labor“ und „Medien-Studio“ mit einer Linie. Warum ist das ungünstig?",
            "Die Räume haben keine zeitliche Reihenfolge; eine Linie täuscht Zwischenwerte und einen Trend vor.",
            [
              "Weil Besucherzahlen grundsätzlich nicht in Diagrammen gezeigt werden dürfen.",
              "Weil Linien nur für Prozentzahlen erlaubt sind.",
            ],
            "Zwischen zwei verschiedenen Räumen gibt es keinen zeitlichen Übergang.",
            "Prüfe, ob die x-Achse eine echte zeitliche Folge hat.",
          ),
          cc(
            "Bei einer Umfrage „Welche Hobbys hast du?“ durften mehrere Antworten angekreuzt werden; die Summe beträgt 165 %. Warum scheidet ein Kreisdiagramm aus?",
            "Ein Kreisdiagramm erfordert Teile eines Ganzen mit exakt 100 % Summe.",
            [
              "Ein Kreisdiagramm kann höchstens zwei Farben darstellen.",
              "Prozentzahlen über 50 % lassen sich im Kreis nicht zeichnen.",
            ],
            "Überlappende Mehrfachnennungen ergeben kein 100-%-Ganzes; besser eignet sich ein Balken- oder Säulendiagramm.",
            "Prüfe, ob sich die Anteile auf genau 100 % ergänzen.",
          ),
          cc(
            "Ein 10 cm langer 100-%-Streifen stellt vier Ausgabenposten dar. Ein Posten hat 35 % Anteil. Wie lang muss sein Abschnitt gezeichnet werden?",
            "3,5 cm",
            ["35 cm", "0,35 cm"],
            "Auf einem 10-cm-Streifen entspricht 1 % genau 0,1 cm, also sind 35 % genau 3,5 cm.",
            "Berechne 35 % von 10 cm.",
          ),
        ],
      ),
    ],
  }),
];

export const STAGE_DATENVERARBEITUNG: Stage = {
  id,
  stageNumber: 2,
  title: "Datenverarbeitung",
  subtitle: "Tabellenkalkulations-Funktionen, Rechenmodelle, WENN und Diagrammtypen",
  icon: "data",
  accent: "amber",
  badgeTitle: "Datenprofi",
  lehrplanLabel: "R9 und M9 · Inf9 LB 2",
  module: "2",
  lessons,
};
