import { arrow, label, labels, P, panel, svg } from "../figures/draw";
import { choice, fmtDe, range, type LabDef } from "./core";

export const protein: LabDef = {
  title: "Aminosäureabfolge, Faltung & Enzymfunktion",
  prompt: "Verändere eine Aminosäureposition und die Temperatur und prüfe die Passform des aktiven Zentrums.",
  init: () => ({ pos3: "unpolar", temp: 20 }),
  controls: () => [
    choice("pos3", "Aminosäure an Position 3 (Bindungstasche)", [
      ["unpolar", "Unpolar (Ausgangsform)"],
      ["polar", "Polar (Austausch)"],
      ["geladen", "Geladen (Austausch)"],
    ]),
    range("temp", "Temperatur", 20, 50, 15, (v) => `${fmtDe(v)} °C`),
  ],
  goals: (s) => [
    { text: "Beobachte die gestörte Faltung durch den Austausch gegen eine polare Aminosäure.", met: s.pos3 === "polar" && Number(s.temp) === 35 },
    { text: "Finde den Funktionsverlust bei 50 °C (Denaturierung durch Hitze).", met: Number(s.temp) === 50 },
    { text: "Stelle bei 35 °C mit geladener Aminosäure die veränderte Raumform fest.", met: s.pos3 === "geladen" && Number(s.temp) === 35 },
  ],
  draw: (s) => {
    const t = Number(s.temp);
    const denatured = t >= 48;
    const intact = s.pos3 === "unpolar" && !denatured;
    const path = denatured
      ? "M110 130 Q180 75 240 135 T340 120"
      : intact
        ? "M110 110 C110 60 210 60 210 110 L210 140 C245 140 245 100 280 100 L280 155 L110 155 Z"
        : "M110 110 C120 65 205 70 215 118 L240 148 L295 112 L278 162 L110 158 Z";
    return svg(
      640,
      215,
      `Proteinfaltung: ${intact ? "passgenaues aktives Zentrum" : denatured ? "denaturiert" : "verformte Tasche"}`,
      `${panel(6, 6, 628, 203)}
       ${label(28, 34, `Temperatur: ${fmtDe(t)} °C · Aminosäure 3: ${s.pos3}`, "lbl small strong", "start")}
       <path d="${path}" fill="${intact ? P.green : denatured ? P.red : P.amber}" fill-opacity="0.22" stroke="${intact ? P.green : denatured ? P.red : P.amber}" stroke-width="3"/>
       <circle cx="246" cy="${intact ? 116 : 92}" r="14" fill="${P.blue}" fill-opacity="0.7"/>
       ${label(380, 96, intact ? "Schlüssel passt ins aktive Zentrum" : denatured ? "Raumstruktur durch Hitze zerstört!" : "Andere Seitenrest-Anziehung → verformte Tasche", "lbl small strong", "start")}
       ${label(380, 134, intact ? "Reaktion läuft schnell ab" : "Enzymaktivität stark verringert", "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    if (Number(s.temp) >= 48)
      return `Bei ${fmtDe(Number(s.temp))} °C zerbricht die räumliche Faltung durch Wärmebewegung (Denaturierung) – das Protein arbeitet nicht mehr.`;
    if (s.pos3 !== "unpolar")
      return `Der Austausch gegen eine ${s.pos3 === "polar" ? "polare" : "geladene"} Aminosäure verändert die Faltungskräfte: Die Bindungstasche passt nicht mehr genau.`;
    return `Mit der ursprünglichen Aminosäuresequenz bei ${fmtDe(Number(s.temp))} °C faltet sich die Kette stabil zur aktiven Enzymform.`;
  },
};

const DNA_SEQS: Record<string, string> = {
  ATGCCA: "ATGCCA",
  AATTCG: "AATTCG",
  GGCCAT: "GGCCAT",
};
const COMP: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };

export const dna: LabDef = {
  title: "DNA-Basenpaarung und Prozentanteile",
  prompt: "Wähle eine Basenfolge auf dem Leitstrang und prüfe komplementären Gegenstrang sowie Basenanteile.",
  init: () => ({ seq: "ATGCCA", mode: "falsch" }),
  controls: () => [
    choice("seq", "Basensequenz (6 Basen)", [
      ["ATGCCA", "A–T–G–C–C–A"],
      ["AATTCG", "A–A–T–T–C–G"],
      ["GGCCAT", "G–G–C–C–A–T"],
    ]),
    choice("mode", "Paarungsregel am Gegenstrang", [
      ["falsch", "Ungeprüft (gleiche Basen)"],
      ["richtig", "Komplementär (A–T, G–C)"],
    ]),
  ],
  goals: (s) => [
    { text: "Ergänze A–T–G–C–C–A komplementär und prüfe, dass in der Doppelhelix alle vier Basen je 25 % erreichen.", met: s.seq === "ATGCCA" && s.mode === "richtig" },
    { text: "Untersuche die A–T-reiche Sequenz A–A–T–T–C–G mit komplementärem Gegenstrang (je 33 % A und T).", met: s.seq === "AATTCG" && s.mode === "richtig" },
    { text: "Prüfe bei der G–C-reichen Sequenz G–G–C–C–A–T, dass im Doppelstrang Anteil G = Anteil C (je 33 %) gilt.", met: s.seq === "GGCCAT" && s.mode === "richtig" },
  ],
  draw: (s) => {
    const top = DNA_SEQS[String(s.seq)] ?? "ATGCCA";
    const bot = top
      .split("")
      .map((b) => (s.mode === "richtig" ? COMP[b] : b))
      .join("");
    const all = top + bot;
    const count = (ch: string) => all.split("").filter((c) => c === ch).length;
    const pairs: Array<[string, number, string]> = [
      ["A", count("A"), P.green],
      ["T", count("T"), P.red],
      ["G", count("G"), P.blue],
      ["C", count("C"), P.purple],
    ];
    return svg(
      640,
      225,
      `DNA-Modell ${top} mit Gegenstrang ${bot}`,
      `${panel(6, 6, 628, 213)}
       <line x1="40" y1="54" x2="380" y2="54" stroke="${P.amber}" stroke-width="4"/>
       <line x1="40" y1="118" x2="380" y2="118" stroke="${P.amber}" stroke-width="4"/>
       ${top
         .split("")
         .map((b, i) => {
           const x = 66 + i * 54;
           const b2 = bot[i];
           const ok = COMP[b] === b2;
           return `<rect x="${x - 14}" y="58" width="28" height="22" rx="4" fill="var(--surface)" stroke="${P.line}"/>
             ${label(x, 74, b, "lbl small strong")}
             <line x1="${x}" y1="80" x2="${x}" y2="92" stroke="${ok ? P.green : P.red}" stroke-width="2.5"/>
             <rect x="${x - 14}" y="92" width="28" height="22" rx="4" fill="var(--surface)" stroke="${ok ? P.green : P.red}"/>
             ${label(x, 108, b2, "lbl small strong")}`;
         })
         .join("")}
       ${pairs
         .map(([b, n, col], i) => {
           const y = 148 + i * 16;
           return `${label(420, y + 8, `${b}: ${fmtDe(Math.round((n / 12) * 100))} %`, "lbl tiny strong", "start")}
             <rect x="490" y="${y}" width="120" height="10" rx="4" fill="var(--soft)"/>
             <rect x="490" y="${y}" width="${Math.round((n / 12) * 120)}" height="10" rx="4" fill="${col}"/>`;
         })
         .join("")}
       ${label(40, 172, s.mode === "richtig" ? "A = T und G = C stimmen paarweise überein." : "Fehler: Gleiche Basen passen räumlich nicht zusammen!", "lbl small", "start")}`,
    );
  },
  readout: (s) => {
    const top = DNA_SEQS[String(s.seq)] ?? "ATGCCA";
    const bot = top
      .split("")
      .map((b) => (s.mode === "richtig" ? COMP[b] : b))
      .join("");
    const first = top[0];
    if (s.mode !== "richtig")
      return `Nicht komplementär (${top} gegen ${bot}): Gleiche Basen wie ${first}–${first} passen räumlich nicht zueinander – erst A–T und G–C halten den Strangdurchmesser gleich.`;
    return `Komplementäre DNA-Stränge: ${top} und ${bot}. Damit gilt in jeder intakten Doppelhelix exakt Anteil A = Anteil T sowie Anteil G = Anteil C.`;
  },
};

export const genwirkkette: LabDef = {
  title: "Genwirkkette: Vom Gen zum Blütenfarbstoff",
  prompt: "Schalte Gen 1 und Gen 2 einzeln an oder ab und beobachte Enzymbildung, Zwischenstoff und Blütenfarbe.",
  init: () => ({ g1: "aus", g2: "aus" }),
  controls: () => [
    choice("g1", "Gen 1 (für Enzym 1)", [
      ["aus", "Defekt"],
      ["ein", "Aktiv"],
    ]),
    choice("g2", "Gen 2 (für Enzym 2)", [
      ["aus", "Defekt"],
      ["ein", "Aktiv"],
    ]),
  ],
  goals: (s) => [
    { text: "Stelle beide Gene auf aktiv, um den roten Blütenfarbstoff zu bilden.", met: s.g1 === "ein" && s.g2 === "ein" },
    { text: "Erzeuge einen Stau des gelben Zwischenstoffs (Gen 1 aktiv, Gen 2 defekt).", met: s.g1 === "ein" && s.g2 === "aus" },
    { text: "Prüfe den Ausfall ganz am Anfang (Gen 1 defekt, Gen 2 aktiv).", met: s.g1 === "aus" && s.g2 === "ein" },
  ],
  draw: (s) => {
    const e1 = s.g1 === "ein";
    const e2 = s.g2 === "ein";
    const petalCol = !e1 ? "var(--surface)" : e2 ? P.red : P.amber;
    return svg(
      640,
      215,
      `Genwirkkette: Enzym 1 ${e1 ? "aktiv" : "defekt"}, Enzym 2 ${e2 ? "aktiv" : "defekt"}`,
      `${panel(6, 6, 628, 203)}
       <rect x="24" y="64" width="110" height="54" rx="10" fill="var(--surface)" stroke="${P.line}" stroke-width="1.8"/>
       ${labels(79, 88, "Vorstufe A\n(farblos)", "lbl tiny strong", "middle", 16)}
       ${arrow(138, 90, 178, 90)}
       ${label(158, 76, e1 ? "E1 ✓" : "E1 ✕", "lbl tiny strong")}
       <rect x="182" y="64" width="118" height="54" rx="10" fill="${e1 && !e2 ? P.amber : "var(--surface)"}" fill-opacity="${e1 && !e2 ? 0.25 : 1}" stroke="${e1 ? P.amber : P.line}" stroke-width="1.8"/>
       ${labels(241, 88, e1 ? "Stoff B\n(gelb)" : "Stoff B\nfehlt", "lbl tiny strong", "middle", 16)}
       ${arrow(304, 90, 344, 90)}
       ${label(324, 76, e2 ? "E2 ✓" : "E2 ✕", "lbl tiny strong")}
       <rect x="348" y="64" width="118" height="54" rx="10" fill="${e1 && e2 ? P.red : "var(--surface)"}" fill-opacity="${e1 && e2 ? 0.25 : 1}" stroke="${e1 && e2 ? P.red : P.line}" stroke-width="1.8"/>
       ${labels(407, 88, e1 && e2 ? "Farbstoff C\n(rot)" : "kein\nFarbstoff C", "lbl tiny strong", "middle", 16)}
       <circle cx="556" cy="92" r="40" fill="${petalCol}" fill-opacity="${!e1 ? 1 : 0.75}" stroke="${P.ink}" stroke-width="2"/>
       ${label(556, 152, !e1 ? "Blüte weiß" : e2 ? "Blüte rot" : "Blüte gelb", "lbl small strong")}
       ${label(24, 176, e1 ? (e2 ? "Beide Enzyme aktiv: Endprodukt C entsteht." : "Enzym 2 fehlt → Zwischenstoff B staut sich gelb.") : "Enzym 1 fehlt → Vorstufe A bleibt farblos, selbst wenn Gen 2 intakt ist.", "lbl small", "start")}`,
    );
  },
  readout: (s) => {
    if (s.g1 === "ein" && s.g2 === "ein")
      return "Beide Gene liefern aktive Enzyme über mRNA und Ribosom: A wird zu B und weiter zum roten Endfarbstoff C umgesetzt.";
    if (s.g1 === "ein")
      return "Gen 2 ist defekt: Vorstufe A wird noch zu B umgewandelt, danach reichert sich gelber Zwischenstoff B an.";
    return "Gen 1 ist defekt: Schon der erste Schritt fehlt – deshalb entsteht selbst bei aktivem Gen 2 kein roter Farbstoff.";
  },
};

const MITOSE_PHASES = [
  { key: "inter", label: "Interphase", note: "DNA wird durch Replikation verdoppelt: 4 Ein- zu 4 Zwei-Chromatid-Chromosomen.", chromatids: 8 },
  { key: "meta", label: "Pro-/Metaphase", note: "Verdichtete Zwei-Chromatid-Chromosomen ordnen sich in der Zellmitte an.", chromatids: 8 },
  { key: "ana", label: "Anaphase", note: "Spindelfasern trennen Schwesterchromatiden und ziehen je 4 zu jedem Pol.", chromatids: 8 },
  { key: "telo", label: "Telophase & Teilung", note: "Zwei genetisch identische Tochterzellen mit je 4 Ein-Chromatid-Chromosomen.", chromatids: 4 },
];

export const mitose: LabDef = {
  title: "Zellzyklus und Mitose schrittweise verfolgen",
  prompt: "Durchlaufe Interphase, Metaphase, Anaphase und Zellteilung an einer Modellzelle mit 4 Chromosomen (2n = 4).",
  init: () => ({ step: 0 }),
  controls: () => [
    range("step", "Phase im Zellzyklus", 0, 3, 1, (v) => MITOSE_PHASES[v].label),
  ],
  goals: (s) => [
    { text: "Verdichte und ordne die Chromosomen in der Zellmitte (Metaphase).", met: Number(s.step) === 1 },
    { text: "Trenne die Schwesterchromatiden zu den Zellpolen (Anaphase).", met: Number(s.step) === 2 },
    { text: "Erhalte zwei identische Tochterzellen mit Ein-Chromatid-Chromosomen.", met: Number(s.step) === 3 },
  ],
  draw: (s) => {
    const idx = Number(s.step);
    const phase = MITOSE_PHASES[idx];
    let cellMarkup = "";
    if (idx === 0) {
      cellMarkup = `<circle cx="190" cy="112" r="68" fill="var(--surface)" stroke="${P.teal}" stroke-width="2.5"/>
        <circle cx="190" cy="112" r="36" fill="${P.purple}" fill-opacity="0.14" stroke="${P.purple}" stroke-width="2"/>
        ${label(190, 116, "4 × (X)", "lbl small strong")}`;
    } else if (idx === 1) {
      cellMarkup = `<ellipse cx="190" cy="112" rx="84" ry="64" fill="var(--surface)" stroke="${P.purple}" stroke-width="2.5"/>
        ${[76, 98, 122, 144].map((y) => `<line x1="178" y1="${y}" x2="202" y2="${y}" stroke="${P.amber}" stroke-width="5"/>`).join("")}
        ${label(190, 198, "Äquatorialebene", "lbl tiny strong")}`;
    } else if (idx === 2) {
      cellMarkup = `<ellipse cx="190" cy="112" rx="94" ry="64" fill="var(--surface)" stroke="${P.amber}" stroke-width="2.5"/>
        ${[80, 100, 120, 140].map((y) => `<line x1="138" y1="${y}" x2="152" y2="${y}" stroke="${P.purple}" stroke-width="4"/><line x1="228" y1="${y}" x2="242" y2="${y}" stroke="${P.purple}" stroke-width="4"/>`).join("")}
        ${arrow(176, 112, 158, 112)}${arrow(204, 112, 222, 112)}`;
    } else {
      cellMarkup = `<circle cx="142" cy="112" r="46" fill="${P.green}" fill-opacity="0.15" stroke="${P.green}" stroke-width="2.5"/>
        <circle cx="246" cy="112" r="46" fill="${P.green}" fill-opacity="0.15" stroke="${P.green}" stroke-width="2.5"/>
        ${label(142, 116, "4 (I)", "lbl small strong")}
        ${label(246, 116, "4 (I)", "lbl small strong")}`;
    }
    return svg(
      640,
      220,
      `${phase.label}: ${phase.note}`,
      `${panel(6, 6, 628, 208)}
       ${cellMarkup}
       ${label(330, 62, phase.label, "lbl strong", "start")}
       ${labels(330, 96, phase.note, "lbl small", "start", 20)}
       ${label(330, 166, `Chromatiden je Zelle: ${fmtDe(phase.chromatids)}`, "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    const p = MITOSE_PHASES[Number(s.step)];
    return `${p.label}: ${p.note}`;
  },
};

export const meiose: LabDef = {
  title: "Meiose: Zufällige Verteilung homologer Chromosomen",
  prompt: "Vertausche die Orientierung der zwei Chromosomenpaare in Meiose I und zähle die entstehenden Keimzelltypen.",
  init: () => ({ pair1: "rot-blau", pair2: "rot-blau", stage: "ausgang" }),
  controls: () => [
    choice("stage", "Meiose-Schritt", [
      ["ausgang", "Vor Teilung"],
      ["meiose1", "Nach Meiose I"],
      ["meiose2", "Nach Meiose II (Keimzellen)"],
    ]),
    choice("pair1", "Ausrichtung Paar 1 (groß)", [
      ["rot-blau", "Mutter links / Vater rechts"],
      ["blau-rot", "Vater links / Mutter rechts"],
    ]),
    choice("pair2", "Ausrichtung Paar 2 (klein)", [
      ["rot-blau", "Mutter links / Vater rechts"],
      ["blau-rot", "Vater links / Mutter rechts"],
    ]),
  ],
  goals: (s) => [
    { text: "Erzeuge in Meiose II den Typ (Mutter-groß + Mutter-klein / Vater-groß + Vater-klein).", met: s.stage === "meiose2" && s.pair1 === "rot-blau" && s.pair2 === "rot-blau" },
    { text: "Kombiniere Paar 1 und Paar 2 überkreuz neu zu (Mutter-groß + Vater-klein).", met: s.stage === "meiose2" && s.pair1 === "rot-blau" && s.pair2 === "blau-rot" },
    { text: "Prüfe den Zwischenstand nach Meiose I (halbe Chromosomenzahl, 2-Chromatid).", met: s.stage === "meiose1" },
  ],
  draw: (s) => {
    const p1L = s.pair1 === "rot-blau" ? P.red : P.blue;
    const p1R = s.pair1 === "rot-blau" ? P.blue : P.red;
    const p2L = s.pair2 === "rot-blau" ? P.red : P.blue;
    const p2R = s.pair2 === "rot-blau" ? P.blue : P.red;
    return svg(
      640,
      215,
      `Meiose-Modell Schritt ${s.stage}`,
      `${panel(6, 6, 628, 203)}
       ${label(24, 32, `Ausgangszelle 2n = 4 → ${s.stage === "ausgang" ? "Paarung in der Mitte" : s.stage === "meiose1" ? "2 haploide Zellen (noch 2-Chromatid)" : "4 haploide Keimzellen (n = 2)"}`, "lbl small strong", "start")}
       ${s.stage === "ausgang"
         ? `<circle cx="190" cy="116" r="64" fill="var(--surface)" stroke="${P.purple}" stroke-width="2.2"/>
            <line x1="168" y1="84" x2="168" y2="124" stroke="${p1L}" stroke-width="5"/><line x1="212" y1="84" x2="212" y2="124" stroke="${p1R}" stroke-width="5"/>
            <line x1="168" y1="134" x2="168" y2="160" stroke="${p2L}" stroke-width="5"/><line x1="212" y1="134" x2="212" y2="160" stroke="${p2R}" stroke-width="5"/>`
         : s.stage === "meiose1"
           ? `<circle cx="120" cy="116" r="44" fill="var(--surface)" stroke="${P.amber}" stroke-width="2.2"/>
              <line x1="108" y1="90" x2="108" y2="130" stroke="${p1L}" stroke-width="5"/><line x1="132" y1="100" x2="132" y2="128" stroke="${p2L}" stroke-width="5"/>
              <circle cx="250" cy="116" r="44" fill="var(--surface)" stroke="${P.amber}" stroke-width="2.2"/>
              <line x1="238" y1="90" x2="238" y2="130" stroke="${p1R}" stroke-width="5"/><line x1="262" y1="100" x2="262" y2="128" stroke="${p2R}" stroke-width="5"/>`
           : `${[68, 140, 224, 296].map((x, idx) => `<circle cx="${x}" cy="116" r="28" fill="${P.sky}" stroke="${P.blue}" stroke-width="1.8"/><line x1="${x - 8}" y1="96" x2="${x - 8}" y2="130" stroke="${idx < 2 ? p1L : p1R}" stroke-width="4"/><line x1="${x + 8}" y1="106" x2="${x + 8}" y2="130" stroke="${idx < 2 ? p2L : p2R}" stroke-width="4"/>`).join("")}`}
       ${labels(360, 88, `Links verteilt: ${s.pair1 === "rot-blau" ? "Mutter" : "Vater"} (1) + ${s.pair2 === "rot-blau" ? "Mutter" : "Vater"} (2)\nRechts verteilt: ${s.pair1 === "rot-blau" ? "Vater" : "Mutter"} (1) + ${s.pair2 === "rot-blau" ? "Vater" : "Mutter"} (2)\n\nBei 2 Paaren: 2 · 2 = 4 Keimzell-Varianten`, "lbl small", "start", 20)}`,
    );
  },
  readout: (s) =>
    `Bei ${s.stage === "meiose2" ? "beendeter Meiose" : s.stage === "meiose1" ? "Meiose I" : "Anordnung der Paare"} ergibt diese Ausrichtung neue Kombinationen aus mütterlichen und väterlichen Chromosomen.`,
};

export const karyogramm: LabDef = {
  title: "Karyogramm & Meiosefehler prüfen",
  prompt: "Simuliere eine reguläre Meiose oder eine Fehlverteilung von Chromosom 21 bei XX oder XY.",
  init: () => ({ meiosis: "normal", sex: "XX" }),
  controls: () => [
    choice("meiosis", "Verteilung von Chromosom 21", [
      ["normal", "Fehlerfrei (1 + 1)"],
      ["fehler", "Fehlverteilung in Meiose (2 + 1)"],
    ]),
    choice("sex", "Geschlechtschromosomen", [
      ["XX", "XX"],
      ["XY", "XY"],
    ]),
  ],
  goals: (s) => [
    { text: "Erzeuge das Karyogramm einer weiblichen Trisomie 21 (47, XX, +21).", met: s.meiosis === "fehler" && s.sex === "XX" },
    { text: "Erzeuge das Karyogramm einer männlichen Trisomie 21 (47, XY, +21).", met: s.meiosis === "fehler" && s.sex === "XY" },
    { text: "Vergleiche dies mit einem unauffälligen männlichen Karyogramm (46, XY).", met: s.meiosis === "normal" && s.sex === "XY" },
  ],
  draw: (s) => {
    const tri = s.meiosis === "fehler";
    const total = tri ? 47 : 46;
    const formula = `${fmtDe(total)}, ${s.sex}${tri ? ", +21" : ""}`;
    return svg(
      640,
      210,
      `Karyogramm ${formula}`,
      `${panel(6, 6, 628, 198)}
       ${label(28, 34, `Befundformel: ${formula} (${fmtDe(total)} Chromosomen)`, "lbl small strong", "start")}
       <rect x="40" y="64" width="160" height="114" rx="10" fill="var(--surface)" stroke="${P.teal}" stroke-width="1.8"/>
       ${label(120, 88, "Paare 1–20 & 22", "lbl small strong")}
       ${labels(120, 122, "42 Autosomen\n(je paarweise)", "lbl tiny muted", "middle", 16)}
       <rect x="220" y="64" width="170" height="114" rx="10" fill="var(--surface)" stroke="${tri ? P.red : P.teal}" stroke-width="2.2"/>
       ${label(305, 88, "Position 21", "lbl small strong")}
       <rect x="275" y="106" width="12" height="36" rx="5" fill="${P.amber}"/>
       <rect x="298" y="106" width="12" height="36" rx="5" fill="${P.amber}"/>
       ${tri ? `<rect x="321" y="106" width="12" height="36" rx="5" fill="${P.red}"/>` : ""}
       ${label(305, 162, tri ? "3 Kopien (Trisomie 21)" : "2 Kopien (regulär)", "lbl tiny strong")}
       <rect x="410" y="64" width="190" height="114" rx="10" fill="var(--surface)" stroke="${P.purple}" stroke-width="1.8"/>
       ${label(505, 88, `Gonosomen: ${s.sex}`, "lbl small strong")}
       <rect x="480" y="102" width="12" height="44" rx="5" fill="${P.purple}"/>
       <rect x="514" y="${s.sex === "XX" ? 102 : 120}" width="12" height="${s.sex === "XX" ? 44 : 26}" rx="5" fill="${s.sex === "XX" ? P.purple : P.blue}"/>
       ${label(505, 162, s.sex === "XX" ? "weiblich" : "männlich", "lbl tiny")}`,
    );
  },
  readout: (s) =>
    s.meiosis === "fehler"
      ? `47, ${s.sex}, +21: 45 Autosomen und 2 Gonosomen – durch ein Nicht-Trennen in der Meiose liegt Chromosom 21 dreimal vor. Das verändert phänotypische Merkmale, ist aber sachlich von konkret behandelbaren Begleiterkrankungen zu unterscheiden.`
      : `46, ${s.sex}: Regulärer doppelter Chromosomensatz aus 44 Autosomen und 2 Gonosomen.`,
};

const PLASMID_STEPS = [
  { key: "isolieren", label: "1 · Isolieren", note: "Menschliches Insulingen und ringförmiges Bakterienplasmid liegen getrennt vor." },
  { key: "schneiden", label: "2 · Schneiden & Einbauen", note: "Restriktionsenzyme öffnen das Plasmid; Ligase baut die Fremd-DNA fest ein." },
  { key: "selektieren", label: "3 · Einschleusen & Auswahl", note: "Bakterien nehmen das Plasmid auf und werden über das Markergen selektiert." },
  { key: "fermenter", label: "4 · Fermenter & Reinigung", note: "Transgene Bakterien bilden im geschlossenen Bioreaktor reines Humaninsulin." },
];

export const plasmid: LabDef = {
  title: "Fremd-DNA in ein Bakterienplasmid einbauen",
  prompt: "Führe die vier Arbeitsschritte durch, bis veränderte Bakterien im geschlossenen Bioreaktor Insulin bilden.",
  init: () => ({ step: 0 }),
  controls: () => [
    range("step", "Arbeitsschritt", 0, 3, 1, (v) => PLASMID_STEPS[v].label),
  ],
  goals: (s) => [
    { text: "Schneide das Plasmid und füge die Fremd-DNA ein.", met: Number(s.step) === 1 },
    { text: "Schleuse das veränderte Plasmid ein und selektiere erfolgreiche Bakterien.", met: Number(s.step) === 2 },
    { text: "Gewinne im geschlossenen Fermenter Humaninsulin.", met: Number(s.step) === 3 },
  ],
  draw: (s) => {
    const idx = Number(s.step);
    const st = PLASMID_STEPS[idx];
    return svg(
      640,
      210,
      st.label,
      `${panel(6, 6, 628, 198)}
       ${idx === 0
         ? `<circle cx="120" cy="108" r="42" fill="none" stroke="${P.blue}" stroke-width="5"/><line x1="210" y1="108" x2="290" y2="108" stroke="${P.red}" stroke-width="6"/>`
         : idx === 1
           ? `<circle cx="170" cy="108" r="46" fill="none" stroke="${P.blue}" stroke-width="5"/><path d="M138 74 A46 46 0 0 1 202 74" fill="none" stroke="${P.red}" stroke-width="7"/>`
           : idx === 2
             ? `<rect x="84" y="64" width="180" height="88" rx="44" fill="${P.sky}" stroke="${P.teal}" stroke-width="2.5"/><circle cx="174" cy="108" r="24" fill="none" stroke="${P.blue}" stroke-width="4"/><path d="M156 90 A24 24 0 0 1 192 90" fill="none" stroke="${P.red}" stroke-width="5"/>`
             : `<rect x="104" y="48" width="140" height="120" rx="14" fill="${P.green}" fill-opacity="0.18" stroke="${P.green}" stroke-width="2.5"/>${label(174, 104, "Bioreaktor", "lbl small strong")}${label(174, 126, "→ Insulin", "lbl small strong")}`}
       ${label(324, 72, st.label, "lbl strong", "start")}
       ${labels(324, 108, st.note, "lbl small", "start", 20)}`,
    );
  },
  readout: (s) => PLASMID_STEPS[Number(s.step)].note,
};
