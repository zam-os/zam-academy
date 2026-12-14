import { lab, strip, label, flow } from "./workshop";
import { arrow, circle, line } from "./svg";

export function suffix(word: string, reset = false) {
  // q1 means a pending 'a', q2 means that the last two characters were 'ab'.
  const trace = [0];
  for (const c of word) {
    const q = trace.at(-1);
    trace.push(c === "a" ? (reset && q === 1 ? 0 : 1) : q === 1 ? 2 : 0);
  }
  return trace;
}

export function tape(word: string, increment: boolean) {
  const cells = ["□", ...word, "□"];
  let pos = 1,
    state = increment ? "Suche" : "gerade";
  const frames = [];
  while (true) {
    frames.push({ cells: [...cells], pos, state });
    if (["Ja", "Nein", "Halt"].includes(state)) return frames;
    const c = cells[pos];
    if (!increment) {
      if (c === "□") state = state === "gerade" ? "Ja" : "Nein";
      else {
        if (c === "1") state = state === "gerade" ? "ungerade" : "gerade";
        pos++;
      }
    } else if (state === "Suche") {
      if (c === "□") {
        state = "Übertrag";
        pos--;
      } else pos++;
    } else if (c === "1") {
      cells[pos--] = "0";
    } else {
      cells[pos] = "1";
      state = "Halt";
    }
  }
}

function tapeLab(increment: boolean) {
  const words = ["101", "111", "100"];
  return lab(
    increment ? "Binärzahl um eins erhöhen" : "Gerade Anzahl Einsen",
    [
      ["Band", ...words],
      ["Zeitpunkt", "Start", "Nach 2 Schritten", "Rechtes Leerzeichen", "Ende"],
    ],
    [
      [increment ? "Verfolge 101 bis zum Ergebnis 110." : "Lass 101 akzeptieren.", 0, 3],
      [increment ? "Erzeuge beim Halt eine weitere Stelle." : "Lass 111 verwerfen.", 1, 3],
      ["Halte bei 100 auf dem rechten Leerzeichen vor dessen Verarbeitung.", 2, 2],
    ],
    (w, i) => {
      const frames = tape(words[w], increment);
      const n = [0, 2, 3, frames.length - 1][i];
      const { cells, pos, state } = frames[n];
      return [
        `Schritt ${n} · Zustand ${state} · Kopf liest ${cells[pos]} · Band ${cells.join(" ")}`,
        label(260, 28, "Zustand " + state) +
          arrow(68 + 96 * pos, 45, 68 + 96 * pos, 83, "lab-axis") +
          strip(cells, 90, pos) +
          label(260, 172, "Schritt " + n + " von " + (frames.length - 1)),
      ];
    },
  );
}

export const languages = {
  sprache: lab(
    "Schließfächer A1 bis A3",
    [
      ["Aufdruck", "A", "A2", "A7", "2A"],
      ["Prüfung", "Form A + eine Ziffer", "Form und Fach vorhanden"],
    ],
    [
      ["Finde einen gültigen Aufdruck für ein vorhandenes Fach.", 1, 1],
      ["Prüfe nur die Form eines nicht vorhandenen Fachs.", 2, 0],
      ["Zeige eine falsche Reihenfolge im Formtest.", 3, 0],
    ],
    (i, mode) => {
      const code = ["A", "A2", "A7", "2A"][i];
      const ok = /^A[0-9]$/.test(code),
        exists = /^A[1-3]$/.test(code);
      const result = !ok ? "Formfehler" : !mode ? "Form stimmt" : exists ? "Vorhanden" : "Fach fehlt";
      return [
        code + " · " + result,
        flow(
          "Verzeichnis   A1   A2   A3",
          [code, ok ? "Syntax ✓" : "Syntax ✗", result],
          mode ? "Form und Bedeutung" : "Nur Zeichenfolge",
          !ok ? 0 : mode ? 2 : 1,
        ),
      ];
    },
  ),
  grammatik: lab(
    "Syntaxdiagramm und Ableitung",
    [
      ["Regel für S", "A D", "A D [D]", "A D {D}"],
      ["Wort", "A2", "A22", "A222"],
    ],
    [
      ["Leite A22 mit höchstens zwei Ziffern ab.", 1, 1],
      ["Zeige, wie die optionale Ziffer bei A222 nicht ausreicht.", 1, 2],
      ["Erzeuge A222 durch Wiederholung.", 2, 2],
    ],
    (r, w) => {
      const ok = r === 2 || w <= r;
      const out = ok ? "ableitbar" : "zu lang";
      const tree = ["A", ...Array(w + 1).fill("2")];
      return [
        `A${"2".repeat(w + 1)} ist für diese Regel ${out}. D erzeugt hier jeweils 2.`,
        label(260, 18, "Syntaxdiagramm · D steht für eine Ziffer") +
          arrow(28, 57, 90, 57, "lab-axis") +
          circle(110, 57, 18, "lab-fill-a") +
          label(110, 62, "A") +
          arrow(128, 57, 195, 57, "lab-axis") +
          circle(215, 57, 18, "lab-fill-c") +
          label(215, 62, "D") +
          arrow(233, 57, 486, 57, "lab-axis") +
          (r === 1
            ? line(275, 57, 275, 95, "lab-axis") +
              arrow(275, 95, 330, 95, "lab-axis") +
              circle(350, 95, 18, "lab-fill-c") +
              label(350, 100, "D") +
              line(368, 95, 425, 95, "lab-axis") +
              arrow(425, 95, 425, 57, "lab-axis")
            : r === 2
              ? line(270, 57, 270, 95, "lab-axis") +
                arrow(270, 95, 160, 95, "lab-axis") +
                arrow(160, 95, 160, 57, "lab-axis")
              : "") +
          label(260, 132, ok ? "S" : "Keine Ableitung") +
          (ok
            ? tree
                .map((c, i) => {
                  const x = 260 + (i - w / 2 - 0.5) * 85;
                  return (
                    line(260, 137, x, 151, "lab-axis") +
                    label(x, 168, i ? "D" : c) +
                    (i ? line(x, 171, x, 181, "lab-axis") + label(x, 194, c) : "")
                  );
                })
                .join("")
            : ""),
      ];
    },
  ),
  dea: lab(
    "Endet das Wort mit ab?",
    [
      ["Eingabe", "aab", "aba", "bb", "ab"],
      ["Übergang q1 bei a", "nach q0", "nach q1"],
    ],
    [
      ["Repariere den Übergang für aab.", 0, 1],
      ["Prüfe aba mit reparierter Tabelle.", 1, 1],
      ["Zeige, dass selbst die fehlerhafte Tabelle ab erkennt.", 3, 0],
    ],
    (i, t) => {
      const word = ["aab", "aba", "bb", "ab"][i],
        trace = suffix(word, !t);
      const out = trace.at(-1) === 2 ? "akzeptiert" : "verworfen";
      return [
        word +
          " wird " +
          out +
          ". " +
          (t ? "q1 merkt sich das letzte a." : "Zwei a hintereinander löschen die Markierung."),
        label(260, 30, "Start q0 · Ziel q2 · Eingabe " + word) +
          strip(
            trace.map((q) => "q" + q),
            65,
            trace.length - 1,
          ) +
          label(260, 143, "q0: a→q1, b→q0     q1: a→q" + t + ", b→q2     q2: a→q1, b→q0") +
          label(260, 184, out),
      ];
    },
  ),
  klammern: lab(
    "Klammerbilanz",
    [
      ["Ausdruck", "()", "(())", "())(", "(()", "((()))"],
      ["Speicher", "Tiefe bis 1", "Tiefe bis 2", "Ohne feste Grenze"],
    ],
    [
      ["Zeige einen Überlauf bei (()).", 1, 0],
      ["Erkenne eine negative Zwischenbilanz ohne Tiefenlimit.", 2, 2],
      ["Verarbeite drei geschachtelte Paare vollständig.", 4, 2],
    ],
    (w, limit) => {
      const word = ["()", "(())", "())(", "(()", "((()))"][w];
      let d = 0;
      const path = [0];
      for (const c of word) path.push((d += c === "(" ? 1 : -1));
      const bad = path.findIndex((n) => n < 0 || n > [1, 2, Infinity][limit]);
      const out =
        bad >= 0
          ? path[bad] < 0
            ? "Zu früh geschlossen"
            : "Speicher erschöpft"
          : d
            ? "Offene Klammer"
            : "Korrekt";
      return [
        word + " · " + out + ". Die Reihe zeigt die mathematische Bilanz ab dem Start.",
        label(260, 24, "Zeichen und Bilanz") +
          strip(["Start", ...word], 48, bad) +
          strip(
            path.map((n) => String(n).replace("-", "−")),
            99,
            bad,
          ) +
          label(260, 180, out),
      ];
    },
  ),
  nea: lab(
    "Zweitletztes Zeichen a",
    [
      ["Wort", "aab", "baa", "abb"],
      ["Vermutung für das a", "Stelle 1", "Stelle 2", "Stelle 3"],
    ],
    [
      ["Finde den akzeptierenden Lauf für aab.", 0, 1],
      ["Rate bei baa zu spät.", 1, 2],
      ["Zeige bei abb einen zu frühen Wechsel auf a.", 2, 0],
    ],
    (w, i) => {
      const word = ["aab", "baa", "abb"][w];
      const status =
        word[i] !== "a"
          ? "Kein Wechsel bei b"
          : i === 1
            ? "Akzeptiert"
            : i === 2
              ? "Zeichen fehlt"
              : "Zeichen übrig";
      return [
        status + ". Gesamtergebnis für " + word + (word[1] === "a" ? ": ja." : ": nein."),
        label(260, 28, "Geratene Stelle · " + (i + 1)) +
          strip([...word], 52, i) +
          label(260, 130, "Start ↻ a,b    → a →    q1    → a,b →    Ziel") +
          label(260, 176, status),
      ];
    },
  ),
  turing: tapeLab(false),
  inkrement: tapeLab(true),
};
