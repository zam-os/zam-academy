import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { compoundInterest, sumLoopTrace } from "./computing";
import { arrow, cardBox, hBar, line, open, rect, text, umlClassBox, wrapText } from "./svg";

// ─── Lab 8 · Struktogramm und PAP (Analyse & Darstellung) ───────────────────

export const labAnalyseDarstellung: LabDefinition = {
  kind: "se-analyse-darstellung",
  title: "Struktogramm- und PAP-Umschalter",
  intro: "Wähle ein Anwendungsproblem (Zinseszins, quadratische Gleichung oder Bewegung) und vergleiche PAP-Flussdiagramm und Nassi-Shneiderman-Struktogramm.",
  params: [
    {
      type: "choice",
      key: "problem",
      label: "Anwendungsproblem",
      value: 0,
      options: [
        { value: 0, label: "Zinseszins (Zählerschleife)" },
        { value: 1, label: "Quadratische Gleichung (Mehrfachverzweigung)" },
        { value: 2, label: "Gleichmäßige Bewegung s = v · t" },
      ],
    },
    {
      type: "choice",
      key: "form",
      label: "Darstellungsform",
      value: 0,
      options: [
        { value: 0, label: "Programmablaufplan (PAP)" },
        { value: 1, label: "Struktogramm (Nassi-Shneiderman)" },
      ],
    },
    { type: "range", key: "eingabe", label: "Testparameter (Jahre / Diskriminante / Zeit s)", unit: "", min: 1, max: 6, step: 1, value: 3 },
  ],
  readouts: [
    {
      key: "ergebnis",
      label: "Ergebnis des Durchlaufs",
      emphasis: true,
      compute: (v) => {
        if (v.problem === 0) return `1.000 € bei 5 % nach ${v.eingabe} Jahren = ${fmt(compoundInterest(1000, 5, v.eingabe), 2)} €`;
        if (v.problem === 1) {
          const d = v.eingabe - 3; // ranges −2..+3
          return d > 0 ? `D = ${d} > 0 → 2 reelle Lösungen` : d === 0 ? "D = 0 → genau 1 Lösung" : `D = −${Math.abs(d)} < 0 → keine reelle Lösung`;
        }
        return `v = 12 m/s, t = ${v.eingabe} s → Weg s = ${12 * v.eingabe} m`;
      },
    },
    {
      key: "struktur",
      label: "Zentrale Kontrollstruktur",
      compute: (v) => (v.problem === 0 ? "Zählergesteuerte Schleife" : v.problem === 1 ? "Zwei-/Mehrfachverzweigung" : "Sequenz (EVA)"),
    },
  ],
  goals: [
    {
      id: "struktogramm",
      text: "Schalte die Darstellung auf das Struktogramm um",
      check: (v) => v.form === 1,
    },
    {
      id: "quadratisch",
      text: "Analysiere die quadratische Gleichung mit Diskriminante D > 0 (Parameter ≥ 4)",
      check: (v) => v.problem === 1 && v.eingabe >= 4,
    },
    {
      id: "zins-5",
      text: "Berechne den Zinseszins im Modell für mindestens 5 Jahre",
      check: (v) => v.problem === 0 && v.eingabe >= 5,
    },
  ],
  witnesses: {
    struktogramm: { problem: 0, form: 1, eingabe: 3 },
    quadratisch: { problem: 1, form: 0, eingabe: 4 },
    "zins-5": { problem: 0, form: 0, eingabe: 5 },
  },
  view: {
    render(v) {
      let out = open("Vergleich von Programmablaufplan (PAP) und Struktogramm");
      const titles = ["Zinseszins (K₀ = 1.000 €, p = 5 %)", "Quadratische Gleichung (D = b² − 4ac)", "Bewegungsvorgang (s = v · t)"];
      out += text(20, 24, `${v.form === 0 ? "PAP" : "Struktogramm"}: ${titles[v.problem]}`, "lab-text-small lab-text-strong");

      if (v.form === 0) {
        // PAP boxes
        if (v.problem === 0) {
          out += rect(130, 34, 180, 30, "lab-fill-ok", 'rx="15"');
          out += text(220, 53, "Start / Eingabe", "lab-text-small lab-text-strong", "middle");
          out += arrow(220, 64, 220, 84, "lab-axis");
          out += rect(100, 84, 240, 32, "lab-fill-a", 'rx="4"');
          out += text(220, 104, "K ← 1000; Jahr ← 1", "lab-text-small lab-code", "middle");
          out += arrow(220, 116, 220, 148, "lab-axis");
          out += `<polygon points="220,148 308,178 220,208 132,178" class="lab-fill-c" />`;
          out += text(220, 182, `Jahr ≤ ${v.eingabe}?`, "lab-text-small lab-text-strong", "middle");
          // Loop body ("ja") + DIN 66001 return arrow back to loop entry
          out += line(308, 178, 418, 178, "lab-axis");
          out += text(360, 170, "ja", "lab-text-small lab-text-strong", "middle");
          out += arrow(418, 178, 418, 204, "lab-axis");
          out += rect(352, 204, 132, 46, "lab-fill-a", 'rx="4"');
          out += text(418, 223, "K ← K · 1,05", "lab-text-small lab-code", "middle");
          out += text(418, 239, "Jahr ← Jahr + 1", "lab-text-small lab-code", "middle");
          out += line(484, 227, 504, 227, "lab-axis");
          out += line(504, 227, 504, 132, "lab-axis");
          out += arrow(504, 132, 222, 132, "lab-axis");
          out += text(500, 125, "Rücksprung", "lab-text-small", "end");
          // Exit ("nein")
          out += arrow(220, 208, 220, 266, "lab-axis");
          out += text(204, 238, "nein", "lab-text-small lab-text-strong", "end");
          out += rect(90, 266, 260, 38, "lab-fill-ok", 'rx="16"');
          out += text(220, 289, `Ausgabe: ${fmt(compoundInterest(1000, 5, v.eingabe), 2)} €`, "lab-text-small lab-text-strong", "middle");
        } else if (v.problem === 1) {
          out += rect(170, 36, 180, 32, "lab-fill-ok", 'rx="16"');
          out += text(260, 56, "Start / Eingabe", "lab-text-small lab-text-strong", "middle");
          out += arrow(260, 68, 260, 92, "lab-axis");
          const d = v.eingabe - 3;
          out += rect(140, 92, 240, 36, "lab-fill-a", 'rx="4"');
          out += text(260, 114, `D ← b² − 4·a·c  (hier D = ${d < 0 ? "−" + Math.abs(d) : d})`, "lab-text-small lab-code", "middle");
          out += arrow(260, 128, 260, 148, "lab-axis");
          out += `<polygon points="260,148 355,178 260,208 165,178" class="lab-fill-c" />`;
          out += text(260, 182, "D > 0 ?", "lab-text-small lab-text-strong", "middle");
          out += arrow(165, 178, 95, 178, "lab-axis");
          out += arrow(95, 178, 95, 224, "lab-axis");
          out += rect(20, 224, 150, 44, d > 0 ? "lab-fill-ok" : "lab-fill-a", 'rx="6"');
          out += text(95, 250, "ja: 2 Lösungen", "lab-text-small lab-text-strong", "middle");
          out += arrow(355, 178, 425, 178, "lab-axis");
          out += arrow(425, 178, 425, 224, "lab-axis");
          out += rect(330, 224, 174, 48, d <= 0 ? "lab-fill-ok" : "lab-fill-a", 'rx="6"');
          out += text(417, 244, "nein: D ≤ 0", "lab-text-small lab-text-strong", "middle");
          out += text(417, 262, "D = 0 → 1 Lsg., D < 0 → 0 Lsg.", "lab-text-small", "middle");
        } else {
          out += rect(170, 36, 180, 32, "lab-fill-ok", 'rx="16"');
          out += text(260, 56, "Start / Eingabe", "lab-text-small lab-text-strong", "middle");
          out += arrow(260, 68, 260, 92, "lab-axis");
          out += rect(130, 92, 260, 40, "lab-fill-a", 'rx="4"');
          out += text(260, 116, `Eingabe: v = 12 m/s, t = ${v.eingabe} s`, "lab-text-small lab-code", "middle");
          out += arrow(260, 132, 260, 164, "lab-axis");
          out += rect(130, 164, 260, 40, "lab-fill-c", 'rx="4"');
          out += text(260, 188, `Verarbeitung: s ← v · t = ${12 * v.eingabe} m`, "lab-text-small lab-code", "middle");
          out += arrow(260, 204, 260, 238, "lab-axis");
          out += rect(130, 238, 260, 40, "lab-fill-ok", 'rx="16"');
          out += text(260, 262, `Ausgabe: Strecke s = ${12 * v.eingabe} m`, "lab-text-small lab-text-strong", "middle");
        }
      } else {
        // Nassi-Shneiderman structogram
        out += rect(36, 40, 448, 268, "lab-fill-a", 'rx="4"');
        out += rect(36, 40, 448, 42, "lab-fill-a");
        out += text(50, 66, v.problem === 0 ? "K ← 1000;  p ← 5" : v.problem === 1 ? "Eingabe a, b, c;  D ← b² − 4·a·c" : `Eingabe v ← 12;  t ← ${v.eingabe}`, "lab-text-small lab-code");
        if (v.problem === 0) {
          out += rect(36, 82, 448, 148, "lab-fill-c");
          out += text(50, 106, `Zähle Jahr von 1 bis ${v.eingabe}:`, "lab-text-small lab-text-strong");
          out += rect(74, 120, 410, 110, "lab-fill-a");
          out += text(90, 158, "K ← K · (1 + p / 100)", "lab-text-small lab-code");
          out += text(90, 184, "(wird je Schleifendurchlauf genau einmal ausgeführt)", "lab-text-small");
        } else if (v.problem === 1) {
          const d = v.eingabe - 3;
          out += rect(36, 82, 448, 56, "lab-fill-c");
          out += line(36, 82, 260, 138, "lab-axis");
          out += line(484, 82, 260, 138, "lab-axis");
          out += text(260, 106, `D > 0 ? (D = ${d < 0 ? "−" + Math.abs(d) : d})`, "lab-text-small lab-text-strong", "middle");
          out += text(86, 130, "wahr", "lab-text-small", "middle");
          out += text(434, 130, "falsch", "lab-text-small", "middle");
          out += rect(36, 138, 224, 92, d > 0 ? "lab-fill-ok" : "lab-fill-a");
          out += text(148, 186, "2 reelle Lösungen", "lab-text-small lab-text-strong", "middle");
          out += rect(260, 138, 224, 92, d <= 0 ? "lab-fill-ok" : "lab-fill-a");
          out += text(372, 178, "falls D = 0: 1 Lösung", "lab-text-small", "middle");
          out += text(372, 198, "sonst: keine reelle Lsg.", "lab-text-small", "middle");
        } else {
          out += rect(36, 82, 448, 148, "lab-fill-c");
          out += text(50, 148, `s ← v · t  =  12 · ${v.eingabe}  =  ${12 * v.eingabe} m`, "lab-text-small lab-code");
        }
        out += rect(36, 230, 448, 78, "lab-fill-ok");
        out += text(50, 272, v.problem === 0 ? `Ausgabe: Endkapital nach ${v.eingabe} Jahren = ${fmt(compoundInterest(1000, 5, v.eingabe), 2)} €` : v.problem === 1 ? "Ausgabe: Lösungsmenge" : `Ausgabe: Strecke s = ${12 * v.eingabe} m`, "lab-text-small lab-text-strong");
      }
      return out + "</svg>";
    },
  },
};

// ─── Lab 9 · Datentypen, Variablen und Grundfunktionen ──────────────────────

export const labDatentypen: LabDefinition = {
  kind: "se-datentypen",
  title: "Speicherzellen- und Datentyp-Labor",
  intro: "Probiere ganzzahlige Division, Gleitkommazahlen, Zeichenketten und Wahrheitswerte aus und beobachte die Wirkung von Datentypen auf das Ergebnis.",
  params: [
    {
      type: "choice",
      key: "typ",
      label: "Datentyp der Variable erg",
      value: 0,
      options: [
        { value: 0, label: "int (Ganzzahl-Division 7 // 2)" },
        { value: 1, label: "float / double (Gleitkommazahl 7 / 2)" },
        { value: 2, label: "String (Zeichenkette \"7\" + \"2\")" },
        { value: 3, label: "boolean (Vergleich a > b)" },
      ],
    },
    { type: "range", key: "a", label: "Eingabe a", unit: "", min: 1, max: 12, step: 1, value: 7 },
    { type: "range", key: "b", label: "Eingabe b", unit: "", min: 1, max: 6, step: 1, value: 2 },
  ],
  readouts: [
    {
      key: "wert",
      label: "Gespeicherter Wert in erg",
      emphasis: true,
      compute: (v) => {
        if (v.typ === 0) return `${Math.trunc(v.a / v.b)} (Rest ${v.a % v.b})`;
        if (v.typ === 1) return fmt(v.a / v.b, 2);
        if (v.typ === 2) return `"${v.a}${v.b}" (Verkettung!)`;
        return v.a > v.b ? "true (wahr)" : "false (falsch)";
      },
    },
    {
      key: "op",
      label: "Ausgewerteter Ausdruck",
      compute: (v) => (v.typ === 0 ? "a div b (ganzzahlig)" : v.typ === 1 ? "a / b (reell)" : v.typ === 2 ? `str(a) + str(b)` : "a > b"),
    },
  ],
  goals: [
    {
      id: "float-div",
      text: "Wähle float/double und berechne eine nicht-ganzzahlige Division (z. B. 7 / 2 = 3,5)",
      check: (v) => v.typ === 1 && v.a % v.b !== 0,
    },
    {
      id: "string-concat",
      text: "Erzeuge eine Zeichenketten-Verkettung mit Datentyp String",
      check: (v) => v.typ === 2,
    },
    {
      id: "bool-false",
      text: "Erzeuge mit Datentyp boolean das Ergebnis false (a ≤ b)",
      check: (v) => v.typ === 3 && v.a <= v.b,
    },
  ],
  witnesses: {
    "float-div": { typ: 1, a: 7, b: 2 },
    "string-concat": { typ: 2, a: 7, b: 2 },
    "bool-false": { typ: 3, a: 2, b: 4 },
  },
  view: {
    render(v) {
      const typeNames = ["int (Ganzzahl)", "float / double", "String (Text)", "boolean (Wahrheitswert)"];
      const exprs = [`${v.a} div ${v.b}`, `${v.a} / ${v.b}`, `"${v.a}" + "${v.b}"`, `${v.a} > ${v.b}`];
      const results = [
        `${Math.trunc(v.a / v.b)}  (Nachkommastellen abgeschnitten!)`,
        `${fmt(v.a / v.b, 2)}  (Quotient auf 2 Nachkommastellen)`,
        `"${v.a}${v.b}"  (Texte werden aneinandergehängt)`,
        `${v.a > v.b ? "true" : "false"}  (Ergebnis eines Vergleichs)`,
      ];
      let out = open("Speicherzellen für Variablen a, b und erg je nach Datentyp");
      out += cardBox(18, 16, 142, 92, "Variable a (int)", [`Wert: ${v.a}`, "Speicher: Ganzzahl"], "lab-fill-a");
      out += cardBox(189, 16, 142, 92, "Variable b (int)", [`Wert: ${v.b}`, "Speicher: Ganzzahl"], "lab-fill-a");
      out += cardBox(360, 16, 142, 92, "Operation", [exprs[v.typ], `Typ: ${typeNames[v.typ].split(" ")[0]}`], "lab-fill-c");

      out += arrow(89, 108, 220, 152, "lab-axis");
      out += arrow(260, 108, 260, 152, "lab-axis");
      out += arrow(431, 108, 300, 152, "lab-axis");

      out += cardBox(36, 154, 448, 156, `Zielvariable erg : ${typeNames[v.typ]}`, [
        `Zuweisung:  erg = ${exprs[v.typ]}`,
        `Speicherinhalt:  ${results[v.typ]}`,
        v.typ === 0
          ? `Modulo-Rest: ${v.a} mod ${v.b} = ${v.a % v.b}`
          : v.typ === 2
            ? "Achtung: '+' addiert Zahlen, aber verkettet Zeichenketten."
            : v.typ === 3
              ? "Wahrheitswerte steuern Verzweigungen und Schleifen."
              : "Gleitkommazahlen für Messwerte (Geld exakt als Cent/Festkomma).",
      ], "lab-fill-ok");
      return out + "</svg>";
    },
  },
};

// ─── Lab 10 · Verzweigungen und Schleifen (Tracer) ──────────────────────────

export const labVerzweigungenSchleifen: LabDefinition = {
  kind: "se-verzweigungen-schleifen",
  title: "Schleifen- und Zustandstabellen-Tracer",
  intro: "Stelle Startwert, Endwert und Schrittweite einer Zählerschleife ein und verfolge jeden Durchlauf in der Zustandstabelle (Schreibtischtest).",
  params: [
    { type: "range", key: "start", label: "Startwert i", unit: "", min: 1, max: 5, step: 1, value: 1 },
    { type: "range", key: "ende", label: "Endwert n", unit: "", min: 4, max: 10, step: 1, value: 5 },
    { type: "range", key: "schritt", label: "Schrittweite", unit: "", min: 1, max: 3, step: 1, value: 1 },
  ],
  readouts: [
    {
      key: "summe",
      label: "Endwert summe",
      emphasis: true,
      compute: (v) => sumLoopTrace(v.start, v.ende, v.schritt).sum,
    },
    {
      key: "durchlaeufe",
      label: "Anzahl Durchläufe",
      compute: (v) => `${sumLoopTrace(v.start, v.ende, v.schritt).iterations} Durchläufe`,
    },
  ],
  goals: [
    {
      id: "gerade-schritt2",
      text: "Summiere alle geraden Zahlen von 2 bis 10 (Start 2, Ende 10, Schritt 2 → Summe 30)",
      check: (v) => v.start === 2 && v.ende === 10 && v.schritt === 2,
    },
    {
      id: "schritt-3",
      text: "Wähle Schrittweite 3 mit mindestens 3 Durchläufen",
      check: (v) => v.schritt === 3 && sumLoopTrace(v.start, v.ende, v.schritt).iterations >= 3,
    },
    {
      id: "summe-mind-45",
      text: "Erreiche eine Gesamtsumme von mindestens 45",
      check: (v) => sumLoopTrace(v.start, v.ende, v.schritt).sum >= 45,
    },
  ],
  witnesses: {
    "gerade-schritt2": { start: 2, ende: 10, schritt: 2 },
    "schritt-3": { start: 1, ende: 9, schritt: 3 },
    "summe-mind-45": { start: 1, ende: 10, schritt: 1 },
  },
  view: {
    render(v) {
      const trace = sumLoopTrace(v.start, v.ende, v.schritt);
      let out = open("Schreibtischtest einer Zählerschleife mit Zustandstabelle und Balken");
      out += cardBox(16, 12, 488, 66, "Schleifencode (Zählerschleife)", [
        `summe = 0;  for (i = ${v.start}; i <= ${v.ende}; i = i + ${v.schritt}) { summe = summe + i; }`,
        `Ergebnis: ${trace.iterations} Durchläufe → summe = ${trace.sum}`,
      ], "lab-fill-c");

      // Trace table
      out += rect(16, 90, 488, 174, "lab-fill-a", 'rx="10"');
      const cols = [28, 118, 210, 326];
      ["Durchlauf", "i", "i ≤ n ?", "summe neu"].forEach((h, i) => {
        out += text(cols[i], 112, h, "lab-text-small lab-text-strong");
      });
      out += line(24, 120, 496, 120, "lab-axis");
      let running = 0;
      const shown = trace.values.slice(0, 5);
      shown.forEach((val, idx) => {
        running += val;
        const y = 140 + idx * 24;
        out += text(cols[0], y, `#${idx + 1}`, "lab-text-small lab-code");
        out += text(cols[1], y, String(val), "lab-text-small lab-code");
        out += text(cols[2], y, "wahr", "lab-text-small");
        out += text(cols[3], y, String(running), "lab-text-small lab-text-strong lab-code");
      });
      if (trace.values.length > 5) {
        out += text(28, 256, `… insgesamt ${trace.values.length} Durchläufe bis i = ${trace.values[trace.values.length - 1]}, Endsumme = ${trace.sum}`, "lab-text-small");
      } else {
        out += text(28, 256, `Abbruch bei i = ${trace.values.length ? trace.values[trace.values.length - 1] + v.schritt : v.start} > ${v.ende}`, "lab-text-small");
      }

      out += hBar(16, 294, 488, 20, trace.sum / 55, "Verhältnis zur Maximalsumme (1..10 = 55)", `${trace.sum} / 55`, "lab-fill-ok");
      return out + "</svg>";
    },
  },
};

// ─── Lab 11 · Dokumentation und Testfälle ───────────────────────────────────

export const labDokuTests: LabDefinition = {
  kind: "se-doku-tests",
  title: "Testfall- und Grenzwert-Prüfer (Rabatt-Funktion)",
  intro: "Teste eine Rabattfunktion (ab 100 € Einkaufswert gibt es 10 % Rabatt, negative Beträge sind ungültig) systematisch mit Normal-, Grenz- und Fehlerfällen.",
  params: [
    {
      type: "choice",
      key: "fall",
      label: "Testfall auswählen",
      value: 0,
      options: [
        { value: 0, label: "Normalfall ohne Rabatt (50 €)" },
        { value: 1, label: "Grenzwert genau an der Schwelle (100 €)" },
        { value: 2, label: "Normalfall mit Rabatt (200 €)" },
        { value: 3, label: "Fehlerfall / ungültige Eingabe (−20 €)" },
      ],
    },
    {
      type: "choice",
      key: "code",
      label: "Implementierungsvariante",
      value: 0,
      options: [
        { value: 0, label: "Fehlerhaft: if (betrag > 100) [Grenzwert-Bug]" },
        { value: 1, label: "Korrekt: if (betrag < 0) Fehler; else if (betrag >= 100)" },
      ],
    },
  ],
  readouts: [
    {
      key: "teststatus",
      label: "Testergebnis",
      emphasis: true,
      compute: (v) => {
        if (v.code === 1) return "BESTANDEN: Ist-Ausgabe stimmt mit Soll-Ausgabe überein.";
        if (v.fall === 1) return "FEHLGESCHLAGEN: Bei 100 € fehlt der Rabatt (> statt ≥)!";
        if (v.fall === 3) return "FEHLGESCHLAGEN: Negativer Betrag wurde nicht abgefangen!";
        return "Scheinbar bestanden – aber Grenz- und Fehlerfälle noch ungeprüft!";
      },
    },
    {
      key: "abdeckung",
      label: "Testklasse",
      compute: (v) => ["Normalfall (kein Rabatt)", "Grenzwert (exakt 100 €)", "Normalfall (mit Rabatt)", "Fehlerfall (< 0 €)"][v.fall],
    },
  ],
  goals: [
    {
      id: "grenzwert-bug",
      text: "Entdecke den Grenzwertfehler bei 100 € in der fehlerhaften Variante",
      check: (v) => v.code === 0 && v.fall === 1,
    },
    {
      id: "fehlerfall-bug",
      text: "Prüfe den Fehlerfall (−20 €) in der fehlerhaften Variante",
      check: (v) => v.code === 0 && v.fall === 3,
    },
    {
      id: "korrekt-verifiziert",
      text: "Wechsle auf die korrigierte Implementierung und prüfe den Grenzwert 100 €",
      check: (v) => v.code === 1 && v.fall === 1,
    },
  ],
  witnesses: {
    "grenzwert-bug": { fall: 1, code: 0 },
    "fehlerfall-bug": { fall: 3, code: 0 },
    "korrekt-verifiziert": { fall: 1, code: 1 },
  },
  view: {
    render(v) {
      const inputs = ["50 €", "100 €", "200 €", "−20 €"];
      const expected = ["50,00 €", "90,00 €", "180,00 €", "Fehlermeldung"];
      const actualBug = ["50,00 €", "100,00 € (FALSCH!)", "180,00 €", "−20,00 € (FALSCH!)"];
      const actualOk = ["50,00 €", "90,00 € (OK)", "180,00 €", "Fehlermeldung (OK)"];
      const passed = v.code === 1 || v.fall === 0 || v.fall === 2;

      let out = open("Testfall-Prüfung mit Soll-Ist-Vergleich für Normal-, Grenz- und Fehlerfälle");
      out += cardBox(16, 12, 488, 78, "Dokumentierter Programmtext",
        v.code === 0
          ? ["// Ungeprüfte Fassung ohne Grenz- und Negativprüfung", "if (betrag > 100) return betrag * 0.90;  // Bug bei 100!", "return betrag;"]
          : ["// Berechnet Endpreis ab 100 € inkl. 10 % Rabatt; lehnt betrag < 0 ab", "if (betrag < 0) return 'Ungültiger Betrag';", "return betrag >= 100 ? betrag * 0.90 : betrag;"],
        v.code === 1 ? "lab-fill-ok" : "lab-fill-c",
      );

      out += rect(16, 104, 488, 152, "lab-fill-a", 'rx="10"');
      out += text(28, 126, "Testprotokoll (Soll-Ist-Vergleich)", "lab-text-small lab-text-strong");
      const cols = [28, 124, 214, 330];
      ["Eingabe", "Testklasse", "Soll-Wert", "Ist-Wert"].forEach((h, i) => {
        out += text(cols[i], 148, h, "lab-text-small lab-text-strong");
      });
      out += line(24, 156, 496, 156, "lab-axis");
      const classes = ["Normal", "Grenzwert", "Normal", "Fehlerfall"];
      for (let i = 0; i < 4; i++) {
        const y = 178 + i * 22;
        const sel = i === v.fall;
        if (sel) out += rect(22, y - 15, 476, 20, passed ? "lab-fill-ok" : "lab-fill-c", 'rx="4"');
        out += text(cols[0], y, inputs[i], sel ? "lab-text-small lab-text-strong lab-code" : "lab-text-small lab-code");
        out += text(cols[1], y, classes[i], "lab-text-small");
        out += text(cols[2], y, expected[i], "lab-text-small");
        out += text(cols[3], y, v.code === 0 ? actualBug[i] : actualOk[i], sel ? "lab-text-small lab-text-strong" : "lab-text-small");
      }

      const passCount = v.code === 1 ? 4 : 2;
      out += hBar(16, 286, 488, 22, passCount / 4, "Bestandene Testfälle", `${passCount} von 4 bestanden`, passCount === 4 ? "lab-fill-ok" : "lab-fill-c");
      return out + "</svg>";
    },
  },
};

// ─── Lab 12 · Prozedurale Programmierung (Funktionen & Scope) ───────────────

export const labProzeduralScope: LabDefinition = {
  kind: "proz-funktionen-scope",
  title: "Funktionszerlegung und Gültigkeitsbereich (Scope)",
  intro: "Verfolge, wie ein Hauptprogramm ein komplexes Problem in Funktionen zerlegt und worin sich lokale Parameter von globalen Variablen unterscheiden.",
  params: [
    {
      type: "choice",
      key: "modus",
      label: "Datenübergabe",
      value: 0,
      options: [
        { value: 0, label: "Globaler Zugriff (Seiteneffekt-Gefahr)" },
        { value: 1, label: "Lokale Parameter + Rückgabewert (sauber gekapselt)" },
      ],
    },
    { type: "range", key: "netto", label: "Nettobetrag (Parameter)", unit: "€", min: 50, max: 400, step: 50, value: 200 },
    { type: "range", key: "rabatt", label: "Rabatt", unit: "%", min: 0, max: 20, step: 5, value: 10 },
  ],
  readouts: [
    {
      key: "brutto",
      label: "Rückgabewert gesamtBrutto()",
      emphasis: true,
      compute: (v) => {
        const nachRabatt = v.netto * (1 - v.rabatt / 100);
        const brutto = Math.round(nachRabatt * 1.19 * 100) / 100;
        return `${fmt(brutto, 2)} €`;
      },
    },
    {
      key: "scope",
      label: "Gültigkeitsbereich",
      compute: (v) => (v.modus === 1 ? "Lokale Variablen leben nur im Funktionsaufruf – keine Seiteneffekte." : "Globale Variable 'preis' wird von mehreren Stellen überschrieben!"),
    },
  ],
  goals: [
    {
      id: "lokal-sauber",
      text: "Wechsle auf lokale Parameter und Rückgabewerte ohne globale Seiteneffekte",
      check: (v) => v.modus === 1,
    },
    {
      id: "rabatt-20",
      text: "Teste die Funktionskette mit 20 % Rabatt und lokalem Scope",
      check: (v) => v.modus === 1 && v.rabatt === 20,
    },
    {
      id: "netto-350",
      text: "Berechne den Endpreis für mindestens 350 € Nettobetrag",
      check: (v) => v.netto >= 350,
    },
  ],
  witnesses: {
    "lokal-sauber": { modus: 1, netto: 200, rabatt: 10 },
    "rabatt-20": { modus: 1, netto: 200, rabatt: 20 },
    "netto-350": { modus: 1, netto: 350, rabatt: 10 },
  },
  view: {
    render(v) {
      const nachRabatt = Math.round(v.netto * (1 - v.rabatt / 100) * 100) / 100;
      const brutto = Math.round(nachRabatt * 1.19 * 100) / 100;
      let out = open("Prozedurale Zerlegung in Teilfunktionen mit lokalem vs. globalem Scope");

      // Main caller
      out += cardBox(16, 14, 488, 62, "Hauptprogramm: main()", [
        v.modus === 1
          ? `zw = rabattPreis(${v.netto}, ${v.rabatt});  endpreis = mitUst(zw, 19);  // Ergebnis: ${fmt(brutto, 2)} €`
          : `GLOBAL preis = ${v.netto};  wendeRabattAn();  addiereUst();  // überschreibt GLOBAL preis!`,
      ], "lab-fill-a");

      out += arrow(138, 76, 138, 110, "lab-axis");
      out += arrow(382, 76, 382, 110, "lab-axis");

      out += cardBox(16, 112, 234, 118, "Funktion 1: rabattPreis(n, r)", [
        v.modus === 1 ? `Lokal: n = ${v.netto}, r = ${v.rabatt}` : "Ändert GLOBAL preis direkt",
        `Rechnet: ${v.netto} · (1 − ${fmt(v.rabatt / 100, 2)})`,
        `Rückgabe: ${fmt(nachRabatt, 2)} €`,
        v.modus === 1 ? "Nach Return: n, r freigegeben" : "Gefahr: schwer testbar!",
      ], v.modus === 1 ? "lab-fill-ok" : "lab-fill-c");

      out += cardBox(270, 112, 234, 118, "Funktion 2: mitUst(wert, satz)", [
        v.modus === 1 ? `Lokal: wert = ${fmt(nachRabatt, 2)}, satz = 19` : "Liest GLOBAL preis",
        `Rechnet: ${fmt(nachRabatt, 2)} · 1,19`,
        `Rückgabe: ${fmt(brutto, 2)} €`,
        v.modus === 1 ? "Einzeln prüfbar & wiederverwendbar" : "Abhängig von Aufrufreihenfolge!",
      ], v.modus === 1 ? "lab-fill-ok" : "lab-fill-c");

      const scopeLines =
        v.modus === 1
          ? [
              ...wrapText("Lokale Variablen gelten nur in ihrer Funktion → klare Schnittstelle (Parameter → Rückgabe).", 64),
              ...wrapText("Teilprobleme lassen sich unabhängig testen und zusammensetzen.", 64),
            ]
          : [
              ...wrapText("Globale Variablen sind überall änderbar → versteckte Abhängigkeiten.", 64),
              ...wrapText("Tipp: Parameter/lokale Variablen nutzen; global nur für Konstanten.", 64),
            ];
      out += cardBox(16, 244, 488, 86, "Gültigkeitsbereich (Scope) im Vergleich", scopeLines, v.modus === 1 ? "lab-fill-ok" : "lab-fill-c");
      return out + "</svg>";
    },
  },
};

// ─── Lab 13 · OOP: Klassen, Objekte und Kapselung ───────────────────────────

export const labOopKlassenObjekte: LabDefinition = {
  kind: "oop-klassen-objekte",
  title: "Objekt-, Klassen- und Kapselungs-Inspektor",
  intro: "Erzeuge und verändere zwei Objekte der Klasse Tank über öffentliche Methoden und prüfe, wie Kapselung ungültige Zustände (z. B. Überfüllen) verhindert.",
  params: [
    {
      type: "choice",
      key: "objekt",
      label: "Aktives Objekt (Instanz)",
      value: 0,
      options: [
        { value: 0, label: "tankA : Tank (Fassungsvermögen 60 L)" },
        { value: 1, label: "tankB : Tank (Fassungsvermögen 40 L)" },
      ],
    },
    { type: "range", key: "tankenA", label: "tankA.tanken(liter)", unit: "L", min: 0, max: 80, step: 10, value: 20 },
    { type: "range", key: "tankenB", label: "tankB.tanken(liter)", unit: "L", min: 0, max: 60, step: 10, value: 10 },
    {
      type: "choice",
      key: "kapselung",
      label: "Zugriffsschutz auf Attribute",
      value: 0,
      options: [
        { value: 0, label: "public (direkte Zuweisung ohne Prüfung)" },
        { value: 1, label: "private + Methode tanken() prüft Limit" },
      ],
    },
  ],
  readouts: [
    {
      key: "zustand",
      label: "Zustand des gewählten Objekts",
      emphasis: true,
      compute: (v) => {
        const cap = v.objekt === 0 ? 60 : 40;
        const req = v.objekt === 0 ? v.tankenA : v.tankenB;
        const actual = v.kapselung === 1 ? Math.min(cap, req) : req;
        const overflow = actual > cap;
        return `${v.objekt === 0 ? "tankA" : "tankB"}.inhalt = ${actual} L / ${cap} L${overflow ? " (ÜBERLAUF!)" : " (gültig)"}`;
      },
    },
    {
      key: "schutz",
      label: "Kapselung",
      compute: (v) => (v.kapselung === 1 ? "private Attributwerte bleiben immer im gültigen Bereich 0..kapazitaet." : "Ungeschützt: direkter Schreibzugriff erlaubt unmögliche Werte!"),
    },
  ],
  goals: [
    {
      id: "ueberlauf-ohne-kapselung",
      text: "Erzeuge ohne Kapselung (public) einen ungültigen Überlauf bei tankA (> 60 L)",
      check: (v) => v.kapselung === 0 && v.tankenA > 60,
    },
    {
      id: "kapselung-schuetzt",
      text: "Aktiviere private-Kapselung und prüfe bei tankA (mindestens 70 L), wie auf 60 L begrenzt wird",
      check: (v) => v.kapselung === 1 && v.objekt === 0 && v.tankenA >= 70,
    },
    {
      id: "zweites-objekt",
      text: "Inspiziere das zweite unabhängige Objekt tankB mit mindestens 30 L",
      check: (v) => v.objekt === 1 && v.tankenB >= 30,
    },
  ],
  witnesses: {
    "ueberlauf-ohne-kapselung": { objekt: 0, tankenA: 70, tankenB: 10, kapselung: 0 },
    "kapselung-schuetzt": { objekt: 0, tankenA: 70, tankenB: 10, kapselung: 1 },
    "zweites-objekt": { objekt: 1, tankenA: 20, tankenB: 30, kapselung: 0 },
  },
  view: {
    render(v) {
      const capA = 60;
      const capB = 40;
      const valA = v.kapselung === 1 ? Math.min(capA, v.tankenA) : v.tankenA;
      const valB = v.kapselung === 1 ? Math.min(capB, v.tankenB) : v.tankenB;
      const vis = v.kapselung === 1 ? "-" : "+";

      let out = open("UML-Klassendiagramm Tank und zwei unabhängige Objektinstanzen tankA und tankB");
      out += umlClassBox(18, 18, 224, "Tank (Klasse / Bauplan)", [
        `${vis} kapazitaet : int`,
        `${vis} inhalt : int`,
      ], [
        "+ Tank(kapazitaet : int)",
        "+ tanken(liter : int) : void",
        "+ getInhalt() : int",
      ], "lab-fill-a");

      out += arrow(242, 74, 278, 74, "lab-axis");
      out += arrow(242, 126, 278, 212, "lab-axis");

      // Object A
      const errA = valA > capA;
      out += rect(280, 18, 222, 126, errA ? "lab-fill-c" : v.objekt === 0 ? "lab-fill-ok" : "lab-fill-a", 'rx="8"');
      out += text(292, 38, "tankA : Tank (Objekt 1)", "lab-text-small lab-text-strong");
      out += text(292, 58, `kapazitaet = 60 L · inhalt = ${valA} L`, "lab-text-small lab-code");
      out += hBar(292, 92, 198, 18, Math.min(1, valA / capA), "Füllstand tankA", errA ? `${valA} L > 60 L!` : `${Math.round((valA / capA) * 100)} %`, errA ? "lab-fill-c" : "lab-fill-ok");

      // Object B
      const errB = valB > capB;
      out += rect(280, 162, 222, 126, errB ? "lab-fill-c" : v.objekt === 1 ? "lab-fill-ok" : "lab-fill-a", 'rx="8"');
      out += text(292, 182, "tankB : Tank (Objekt 2)", "lab-text-small lab-text-strong");
      out += text(292, 202, `kapazitaet = 40 L · inhalt = ${valB} L`, "lab-text-small lab-code");
      out += hBar(292, 236, 198, 18, Math.min(1, valB / capB), "Füllstand tankB", errB ? `${valB} L > 40 L!` : `${Math.round((valB / capB) * 100)} %`, errB ? "lab-fill-c" : "lab-fill-ok");

      out += text(18, 318, v.kapselung === 1 ? "Kapselung (- private): Nur Methoden ändern inhalt und wahren Invarianten." : "Ohne Kapselung (+ public): Fremder Code setzt ungültige Werte wie 70 L!", "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Lab 14 · OOP: Implementierung und Vererbung ────────────────────────────

export const labOopVererbung: LabDefinition = {
  kind: "oop-vererbung",
  title: "Vererbungs- und Spezialisierungs-Labor",
  intro: "Leite von der Basisklasse Konto eine spezialisierte Unterklasse ab und beobachte, welche Attribute und Methoden geerbt und welche ergänzt werden.",
  params: [
    {
      type: "choice",
      key: "unterklasse",
      label: "Abgeleitete Klasse (Spezialisierung)",
      value: 0,
      options: [
        { value: 0, label: "Nur Basisklasse Konto betrachten" },
        { value: 1, label: "Girokonto extends Konto (+ Dispo)" },
        { value: 2, label: "Sparkonto extends Konto (+ Zinssatz)" },
      ],
    },
    { type: "range", key: "betrag", label: "Test-Auszahlung / Zinsberechnung", unit: "€", min: 100, max: 700, step: 100, value: 300 },
  ],
  readouts: [
    {
      key: "test",
      label: "Objekt-Test (Startstand 500 €)",
      emphasis: true,
      compute: (v) => {
        if (v.unterklasse === 0) return v.betrag <= 500 ? `Konto.abheben(${v.betrag}) → neuer Stand ${500 - v.betrag} €` : `Konto.abheben(${v.betrag}) abgelehnt (kein Dispo)`;
        if (v.unterklasse === 1) {
          const rest = 500 - v.betrag;
          return rest >= -200 ? `Girokonto (Dispo 200 €): Stand ${rest < 0 ? "−" + Math.abs(rest) : rest} € (erlaubt)` : "Dispolimit überschritten!";
        }
        return `Sparkonto (3 % Zins auf ${v.betrag} €): +${fmt(v.betrag * 0.03, 2)} € Zinsen/Jahr`;
      },
    },
    {
      key: "merkmale",
      label: "Geerbte + neue Merkmale",
      compute: (v) => (v.unterklasse === 0 ? "Basis: kontostand, einzahlen(), abheben()" : v.unterklasse === 1 ? "Geerbt + dispoLimit + überschriebenes abheben()" : "Geerbt + zinssatz + zinsenGutschreiben()"),
    },
  ],
  goals: [
    {
      id: "giro-dispo",
      text: "Wähle Girokonto und teste eine Abhebung von 600 € innerhalb des 200-€-Dispos",
      check: (v) => v.unterklasse === 1 && v.betrag === 600,
    },
    {
      id: "sparkonto",
      text: "Leite Sparkonto ab und prüfe die zusätzliche Zinsmethode",
      check: (v) => v.unterklasse === 2,
    },
    {
      id: "basis-ablehnung",
      text: "Prüfe bei der Basisklasse Konto die Ablehnung bei 700 € Abhebung (Startstand 500 €)",
      check: (v) => v.unterklasse === 0 && v.betrag === 700,
    },
  ],
  witnesses: {
    "giro-dispo": { unterklasse: 1, betrag: 600 },
    sparkonto: { unterklasse: 2, betrag: 300 },
    "basis-ablehnung": { unterklasse: 0, betrag: 700 },
  },
  view: {
    render(v) {
      let out = open("UML-Vererbungshierarchie mit Basisklasse Konto und abgeleiteten Klassen Girokonto und Sparkonto");
      out += umlClassBox(140, 14, 240, "Konto (Basisklasse)", [
        "# kontostand : double = 500",
        "- inhaber : String",
      ], [
        "+ einzahlen(betrag) : void",
        "+ abheben(betrag) : boolean",
      ], v.unterklasse === 0 ? "lab-fill-ok" : "lab-fill-a");

      // UML generalization tree with hollow triangle touching base class bottom (y = 124)
      out += `<polygon points="260,124 251,138 269,138" fill="none" class="lab-axis" stroke-width="2" />`;
      out += line(260, 138, 260, 152, "lab-axis");
      out += line(134, 152, 386, 152, "lab-axis");
      out += line(134, 152, 134, 168, "lab-axis");
      out += line(386, 152, 386, 168, "lab-axis");

      out += umlClassBox(18, 168, 232, "Girokonto (abgeleitet)", [
        "- dispoLimit : double = 200",
        "(geerbt: kontostand, inhaber)",
      ], [
        "+ abheben(betrag) : boolean",
        "  (erlaubt bis −200 €)",
      ], v.unterklasse === 1 ? "lab-fill-ok" : "lab-fill-a");

      out += umlClassBox(270, 168, 232, "Sparkonto (abgeleitet)", [
        "- zinssatz : double = 0.03",
        "(geerbt: kontostand, inhaber)",
      ], [
        "+ zinsenGutschreiben() : void",
        "(geerbt: einzahlen, abheben)",
      ], v.unterklasse === 2 ? "lab-fill-ok" : "lab-fill-a");

      const msg =
        v.unterklasse === 0
          ? `Test Basisklasse (Stand 500 €): abheben(${v.betrag}) → ${v.betrag <= 500 ? `OK, Rest ${500 - v.betrag} €` : "abgelehnt"}`
          : v.unterklasse === 1
            ? `Test Girokonto (Dispo 200 €): abheben(${v.betrag}) → ${500 - v.betrag >= -200 ? `OK, Stand ${500 - v.betrag < 0 ? "−" + Math.abs(500 - v.betrag) : 500 - v.betrag} €` : "Limit überschritten"}`
            : `Test Sparkonto (3 %): Zinsen auf ${v.betrag} € = +${fmt(v.betrag * 0.03, 2)} €`;
      out += rect(18, 294, 484, 34, "lab-fill-c", 'rx="8"');
      out += text(260, 315, msg, "lab-text-small lab-text-strong", "middle");
      return out + "</svg>";
    },
  },
};
