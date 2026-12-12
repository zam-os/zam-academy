/**
 * Labs for B12 LB 1 and LB 2: experiment design, genetic code and
 * mutations, gene expression, HIV, antibiotics, gene regulation, PCR,
 * cell cycle, meiosis and CRISPR/Cas. Every draw/readout/goal function is
 * pure so that tests can drive all settings.
 */
import { P } from "../figures/draw";
import { choice, fmtDe, range, type LabDef, type LabState } from "./core";
import { COLORS, labSvg, num, tx } from "./frame";

const base = (letter: string) =>
  ({ A: COLORS.a, T: COLORS.t, U: COLORS.u, G: COLORS.g, C: COLORS.c })[letter] ?? P.stone;

/* ------------------------------------------------------------------ versuch */

const COLONIES: Record<number, number> = { 0: 120, 30: 86, 60: 41, 90: 12 };

const dish = (x: number, y: number, count: number, label: string, seed: number) => {
  const dots = Array.from({ length: Math.min(40, Math.round(count / 3)) }, (_, i) => {
    const a = ((i * 137.5 + seed * 31) * Math.PI) / 180;
    const r = 6 + ((i * 7 + seed) % 26);
    return `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r * 0.82).toFixed(1)}" r="2.6" fill="${P.amber}"/>`;
  }).join("");
  return `<ellipse cx="${x}" cy="${y}" rx="38" ry="32" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>${dots}${tx(x, y + 50, label)}`;
};

export const versuch: LabDef = {
  title: "UV-Licht und Hefewachstum: ein fairer Versuch",
  prompt:
    "Plane den Versuch: Füge einen Kontrollansatz hinzu, variiere die Bestrahlungsdauer und lege die Zahl der Wiederholungen fest.",
  init: () => ({ kontrolle: "nein", dauer: 30, wdh: 1 }),
  controls: () => [
    choice("kontrolle", "Kontrollansatz ohne UV", [
      ["nein", "fehlt"],
      ["ja", "vorhanden"],
    ]),
    range("dauer", "Bestrahlungsdauer", 0, 90, 30, (v) => `${fmtDe(v)} s`),
    range("wdh", "Platten je Ansatz", 1, 4, 1, (v) => fmtDe(v)),
  ],
  goals: (s) => [
    { text: "Ergänze einen Kontrollansatz ohne UV-Licht.", met: s.kontrolle === "ja" },
    { text: "Zeige den Effekt einer langen Bestrahlung von 90 s.", met: num(s, "dauer", 30) === 90 },
    { text: "Sichere jedes Ergebnis mit mindestens drei Platten ab.", met: num(s, "wdh", 1) >= 3 },
  ],
  draw: (s) => {
    const dauer = num(s, "dauer", 30);
    const wdh = num(s, "wdh", 1);
    const colonies = COLONIES[dauer] ?? 86;
    const control = s.kontrolle === "ja";
    const plates = Array.from({ length: wdh }, (_, i) => dish(250 + (i % 2) * 88, 58 + Math.floor(i / 2) * 102, colonies, `UV ${dauer} s`, i + 3)).join("");
    const scene = `
      <g transform="translate(150 6)"><path d="M0 0h60l-8 22h-44z" fill="${P.purple}" fill-opacity=".35" stroke="${P.purple}" stroke-width="2"/>
      ${[0, 1, 2].map((i) => `<path class="lab-flow" d="M${14 + i * 16} 24l-${4 + i * 3} 40" stroke="${P.purple}" stroke-width="3" fill="none"/>`).join("")}
      ${tx(30, -6, "UV-Lampe", "lbl tiny strong")}</g>
      ${control ? dish(70, 112, 120, "Kontrolle", 1) : `<g opacity=".55">${tx(70, 112, "keine Kontrolle", "lbl small muted")}</g>`}
      ${plates}`;
    const quality = (control ? 40 : 0) + wdh * 15;
    return labSvg("versuch", "Koloniezahl im Versuchsplan", `Mittelwert je Platte: ${colonies} Kolonien bei ${dauer} s Bestrahlung (Modelldaten).`, scene, [
      ["Kolonien im Vergleich zur unbestrahlten Hefe", (colonies / 120) * 100, P.amber],
      ["Aussagekraft des Versuchsplans", quality, P.teal],
    ]);
  },
  readout: (s) => {
    const dauer = num(s, "dauer", 30);
    const control = s.kontrolle === "ja";
    const wdh = num(s, "wdh", 1);
    return `Bei ${dauer} s Bestrahlung wachsen im Mittel ${COLONIES[dauer] ?? 86} Kolonien. ${control ? "Der Kontrollansatz zeigt, wie viele Kolonien ohne UV wachsen" : "Ohne Kontrollansatz fehlt der Vergleich ohne UV"}; ${wdh >= 3 ? "mit mehreren Platten lassen sich Zufallsschwankungen erkennen" : "eine oder zwei Platten lassen Zufallsschwankungen unerkannt"}.`;
  },
};

/* --------------------------------------------------------------------- code */

const MUTANTS: Record<string, { rna: string; protein: string[]; mark: number; label: string }> = {
  keine: { rna: "AUGUUUGGCUGGAAAUAA", protein: ["Met", "Phe", "Gly", "Trp", "Lys", "Stopp"], mark: -1, label: "Ausgangssequenz" },
  stumm: { rna: "AUGUUCGGCUGGAAAUAA", protein: ["Met", "Phe", "Gly", "Trp", "Lys", "Stopp"], mark: 5, label: "stumme Mutation" },
  fehlsinn: { rna: "AUGUUUAGCUGGAAAUAA", protein: ["Met", "Phe", "Ser", "Trp", "Lys", "Stopp"], mark: 6, label: "Fehlsinnmutation" },
  nonsense: { rna: "AUGUUUGGCUGAAAAUAA", protein: ["Met", "Phe", "Gly", "Stopp"], mark: 11, label: "Nonsense-Mutation" },
  deletion: { rna: "AUGUUGGCUGGAAAUAA", protein: ["Met", "Leu", "Ala", "Gly", "Asn", "…"], mark: 3, label: "Deletion (Rasterverschiebung)" },
  insertion: { rna: "AUGUUUAGGCUGGAAAUAA", protein: ["Met", "Phe", "Arg", "Leu", "Glu", "Ile", "…"], mark: 6, label: "Insertion (Rasterverschiebung)" },
};
const ORIGINAL = MUTANTS.keine.protein.slice(0, 5);

export function mutantProtein(kind: string): string[] {
  return (MUTANTS[kind] ?? MUTANTS.keine).protein;
}

export const code: LabDef = {
  title: "Mutationen und genetischer Code",
  prompt:
    "Wähle eine Mutation der mRNA 5′-AUG UUU GGC UGG AAA UAA-3′ und lies das neue Protein mit dem genetischen Code ab.",
  init: () => ({ mutation: "keine" }),
  controls: () => [
    choice("mutation", "Mutation", [
      ["keine", "keine"],
      ["stumm", "U → C im Codon 2"],
      ["fehlsinn", "G → A im Codon 3"],
      ["nonsense", "G → A im Codon 4"],
      ["deletion", "U fehlt im Codon 2"],
      ["insertion", "A eingeschoben"],
    ]),
  ],
  goals: (s) => [
    { text: "Finde eine Mutation, die das Protein nicht verändert.", met: s.mutation === "stumm" },
    { text: "Beende die Translation vorzeitig durch ein Stoppcodon.", met: s.mutation === "nonsense" },
    { text: "Verschiebe das Leseraster durch Verlust oder Einschub einer Base.", met: s.mutation === "deletion" || s.mutation === "insertion" },
  ],
  draw: (s) => {
    const m = MUTANTS[String(s.mutation)] ?? MUTANTS.keine;
    const letters = m.rna.split("");
    const shown = letters.slice(0, 18);
    const rna = shown
      .map((letter, i) => {
        const x = 8 + i * 23;
        const codon = Math.floor(i / 3);
        const hit = i === m.mark;
        return `<rect x="${x}" y="${18}" width="21" height="28" rx="5" fill="${base(letter)}" fill-opacity="${hit ? 0.9 : 0.25}" stroke="${codon % 2 ? P.line : base(letter)}" stroke-width="${hit ? 3 : 1.2}"/>${tx(x + 10.5, 37, letter, hit ? "lbl small strong on-dark" : "lbl small strong")}`;
      })
      .join("");
    const brackets = Array.from({ length: 6 }, (_, c) => `<path d="M${10 + c * 69} 52v6h65v-6" fill="none" stroke="${P.line}" stroke-width="1.5"/>`).join("");
    const protein = m.protein
      .map((aa, i) => {
        const x = 30 + i * 62;
        const same = aa === ORIGINAL[i];
        const color = aa === "Stopp" ? P.red : aa === "…" ? P.stone : same ? P.green : P.amber;
        return `${i > 0 ? `<line x1="${x - 44}" y1="128" x2="${x - 18}" y2="128" stroke="${P.line}" stroke-width="3"/>` : ""}<circle cx="${x}" cy="128" r="22" fill="${color}" fill-opacity=".22" stroke="${color}" stroke-width="2.5"/>${tx(x, 133, aa, "lbl small strong")}`;
      })
      .join("");
    const scene = `${tx(0, 8, "mRNA 5′ → 3′", "lbl tiny strong", "start")}${rna}${brackets}
      ${tx(0, 92, "Polypeptid", "lbl tiny strong", "start")}${protein}
      ${tx(215, 190, m.label, "lbl small strong")}`;
    const identical = ORIGINAL.filter((aa, i) => m.protein[i] === aa).length;
    const length = m.protein.includes("…") ? 100 : ((m.protein.length - 1) / 5) * 100;
    return labSvg("code", "Vom Codon zur Aminosäure", "Grün: wie im Ausgangsprotein · gelb: veränderte Aminosäure · rot: Stopp", scene, [
      ["Aminosäuren wie im Ausgangsprotein", (identical / 5) * 100, P.green],
      ["Länge bis zum Stoppcodon", length, P.blue],
    ]);
  },
  readout: (s) => {
    const m = MUTANTS[String(s.mutation)] ?? MUTANTS.keine;
    const effects: Record<string, string> = {
      keine: "Die mRNA codiert Met–Phe–Gly–Trp–Lys; UAA beendet die Translation.",
      stumm: "UUC codiert wie UUU Phenylalanin: Die Mutation ist stumm, das Protein bleibt gleich.",
      fehlsinn: "AGC codiert Serin statt Glycin: Eine Aminosäure ist ausgetauscht.",
      nonsense: "UGA ist ein Stoppcodon: Das Protein bricht nach drei Aminosäuren ab.",
      deletion: "Nach dem fehlenden U verschiebt sich das Leseraster; ab Codon 2 entstehen andere Aminosäuren, das ursprüngliche Stoppcodon liegt nicht mehr im Raster.",
      insertion: "Das eingeschobene A verschiebt das Leseraster; ab Codon 3 ändern sich alle Aminosäuren.",
    };
    return `${m.label}: ${effects[String(s.mutation)] ?? effects.keine}`;
  },
};

/* -------------------------------------------------------------- translation */

const STEPS = ["DNA im Zellkern", "Transkription", "Prozessierung", "Export", "Translation"];

export const translation: LabDef = {
  title: "Vom Gen zum Protein in der eukaryotischen Zelle",
  prompt: "Schiebe den Regler Schritt für Schritt durch die Proteinbiosynthese und beobachte Ort und Molekül.",
  init: () => ({ schritt: 0 }),
  controls: () => [range("schritt", "Schritt", 0, 4, 1, (v) => STEPS[v] ?? "")],
  goals: (s) => {
    const step = num(s, "schritt", 0);
    return [
      { text: "Bilde durch Transkription eine prä-mRNA mit Introns.", met: step >= 1 },
      { text: "Entferne die Introns durch Spleißen.", met: step >= 2 },
      { text: "Bilde am Ribosom ein Polypeptid.", met: step >= 4 },
    ];
  },
  draw: (s) => {
    const step = num(s, "schritt", 0);
    const exon = (x: number, w: number, c: string) => `<rect x="${x}" width="${w}" height="12" rx="4" fill="${c}"/>`;
    const intron = (x: number, w: number) => `<rect x="${x}" width="${w}" height="12" rx="4" fill="${P.stone}" fill-opacity=".55"/>`;
    const preMrna = `${exon(0, 36, P.blue)}${intron(36, 28)}${exon(64, 36, P.teal)}${intron(100, 28)}${exon(128, 36, P.green)}`;
    const mature = `<circle cx="-6" cy="6" r="6" fill="${P.amber}"/>${exon(0, 36, P.blue)}${exon(36, 36, P.teal)}${exon(72, 36, P.green)}<path d="M108 6h26" stroke="${P.amber}" stroke-width="5" stroke-dasharray="3 3"/>`;
    const dna = `<g transform="translate(36 52)"><path d="M0 0h170M0 14h170" stroke="${P.ink}" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${8 + i * 14}" y1="0" x2="${8 + i * 14}" y2="14" stroke="${P.line}" stroke-width="2"/>`).join("")}${tx(85, -8, "Gen: Promotor · Exons · Introns", "lbl tiny strong")}</g>`;
    const nucleus = `<ellipse cx="122" cy="102" rx="118" ry="92" fill="${P.purple}" fill-opacity=".08" stroke="${P.purple}" stroke-width="2.5" stroke-dasharray="10 5"/>${tx(40, 24, "Zellkern", "lbl tiny strong muted", "start")}<rect x="232" y="90" width="16" height="24" rx="4" fill="var(--surface)" stroke="${P.purple}" stroke-width="2"/>${tx(240, 132, "Kernpore", "lbl tiny")}`;
    const rnaInNucleus =
      step === 1
        ? `<g transform="translate(40 96)">${preMrna}${tx(82, 32, "prä-mRNA", "lbl tiny strong")}</g>`
        : step === 2
          ? `<g transform="translate(52 96)">${mature}${tx(64, 32, "reife mRNA mit Kappe und Poly-A", "lbl tiny strong")}</g><g transform="translate(70 140)" opacity=".7">${intron(0, 28)}${intron(40, 28)}${tx(34, 30, "herausgeschnittene Introns", "lbl tiny")}</g>`
          : "";
    const cytoplasm =
      step === 3
        ? `<g transform="translate(262 96)">${mature}${tx(64, 32, "mRNA im Cytoplasma", "lbl tiny strong")}</g>`
        : step >= 4
          ? `<g transform="translate(262 108)">${mature}<ellipse cx="54" cy="-6" rx="30" ry="22" fill="${P.amber}" fill-opacity=".25" stroke="${P.amber}" stroke-width="2.5"/>${tx(54, -28, "Ribosom", "lbl tiny strong")}${Array.from({ length: 5 }, (_, i) => `<circle class="lab-particle delay-${(i % 3) + 1}" cx="${70 + i * 18}" cy="${-40 - (i % 2) * 12}" r="7" fill="${[P.red, P.green, P.blue, P.purple, P.teal][i]}"/>`).join("")}${tx(110, 52, "Polypeptid", "lbl tiny strong")}</g>`
          : "";
    const scene = `${nucleus}${dna}${rnaInNucleus}${cytoplasm}${tx(330, 196, `Schritt ${step + 1}: ${STEPS[step]}`, "lbl small strong")}`;
    return labSvg("translation", "Proteinbiosynthese", "Exons farbig, Introns grau; Kappe und Poly-A-Schwanz orange.", scene, [
      ["Fortschritt der Genexpression", step * 25, P.blue],
      ["Introns in der RNA", step === 1 ? 100 : 0, P.stone],
    ]);
  },
  readout: (s) => {
    const texts = [
      "Das Gen liegt als DNA im Zellkern; noch ist keine RNA gebildet.",
      "Die RNA-Polymerase hat die prä-mRNA gebildet; sie enthält Exons und Introns.",
      "Kappe und Poly-A-Schwanz wurden angefügt, die Introns herausgespleißt.",
      "Die reife mRNA hat den Kern durch eine Kernpore verlassen.",
      "Das Ribosom liest die Codons; tRNAs liefern Aminosäuren, das Polypeptid wächst.",
    ];
    return texts[num(s, "schritt", 0)] ?? texts[0];
  },
};

/* ---------------------------------------------------------------------- hiv */

const HIV_STEPS = ["Bindung und Fusion", "Reverse Transkription", "Integration", "Transkription", "Translation und Reifung", "Knospung"];
const HIV_BLOCK: Record<string, number[]> = {
  keiner: [],
  eintritt: [0],
  rt: [1],
  integrase: [2],
  protease: [4],
  kombination: [1, 2],
};

export const hiv: LabDef = {
  title: "Angriffspunkte im Vermehrungszyklus von HIV",
  prompt: "Wähle eine Therapie und beobachte, welcher Schritt des Zyklus blockiert wird und wie sich Vermehrung und Resistenzrisiko ändern.",
  init: () => ({ wirkstoff: "keiner" }),
  controls: () => [
    choice("wirkstoff", "Therapie", [
      ["keiner", "keine"],
      ["eintritt", "Korezeptor-Blocker"],
      ["rt", "RT-Hemmer"],
      ["integrase", "Integrasehemmer"],
      ["protease", "Proteasehemmer"],
      ["kombination", "Kombination"],
    ]),
  ],
  goals: (s) => [
    { text: "Verhindere das Umschreiben der Virus-RNA in DNA.", met: s.wirkstoff === "rt" || s.wirkstoff === "kombination" },
    { text: "Lass nur unreife, nicht infektiöse Viren entstehen.", met: s.wirkstoff === "protease" },
    { text: "Senke das Resistenzrisiko durch eine Kombinationstherapie.", met: s.wirkstoff === "kombination" },
  ],
  draw: (s) => {
    const blocked = HIV_BLOCK[String(s.wirkstoff)] ?? [];
    const steps = HIV_STEPS.map((step, i) => {
      const x = 22 + (i % 3) * 140;
      const y = 22 + Math.floor(i / 3) * 96;
      const off = blocked.includes(i);
      return `<g transform="translate(${x} ${y})"><rect width="124" height="64" rx="12" fill="${off ? P.red : P.blue}" fill-opacity="${off ? 0.18 : 0.12}" stroke="${off ? P.red : P.blue}" stroke-width="2"/>${tx(62, 22, `${i + 1}`, "lbl small strong")}${tx(62, 44, step)}${off ? `<path d="M10 10l104 44M114 10L10 54" stroke="${P.red}" stroke-width="4" opacity=".75"/>` : ""}</g>${i < 5 && i !== 2 ? `<path class="lab-flow" d="M${x + 126} ${y + 32}h12" stroke="${P.line}" stroke-width="3"/>` : ""}`;
    }).join("");
    const virusCount = blocked.length ? (blocked.includes(4) ? 3 : 0) : 6;
    const viruses = Array.from({ length: virusCount }, (_, i) => `<circle class="lab-particle delay-${(i % 3) + 1}" cx="${330 + (i % 3) * 30}" cy="${196 - Math.floor(i / 3) * 16}" r="6" fill="${blocked.includes(4) ? P.stone : P.red}"/>`).join("");
    const scene = `${steps}<path d="M432 54c10 30-4 64-20 76" fill="none" stroke="${P.line}" stroke-width="2"/>${viruses}${tx(10, 196, blocked.length ? "blockierter Schritt rot" : "Zyklus läuft ungehindert", "lbl tiny strong", "start")}`;
    const replication = blocked.length === 0 ? 100 : s.wirkstoff === "kombination" ? 3 : 15;
    const resistance = blocked.length === 0 ? 0 : s.wirkstoff === "kombination" ? 8 : 70;
    return labSvg("hiv", "Therapie gegen HIV", "Modellwerte: Wirkung im Labor nach einigen Wochen Behandlung.", scene, [
      ["Virusvermehrung im Vergleich zu ohne Therapie", replication, P.red],
      ["Risiko resistenter Varianten", resistance, P.amber],
    ]);
  },
  readout: (s) => {
    const texts: Record<string, string> = {
      keiner: "Ohne Therapie durchläuft das Virus alle sechs Schritte, die Zahl der T-Helferzellen sinkt langsam.",
      eintritt: "Der Korezeptor-Blocker verhindert die Fusion mit der Zelle; Varianten mit anderem Korezeptor bleiben jedoch infektiös.",
      rt: "Der RT-Hemmer stoppt das Umschreiben der RNA in DNA; einzeln gegeben werden aber schnell resistente Varianten selektiert.",
      integrase: "Der Integrasehemmer verhindert den Einbau des Provirus ins Wirtsgenom.",
      protease: "Der Proteasehemmer lässt Vorläuferproteine ungeschnitten; es entstehen unreife, nicht infektiöse Viren.",
      kombination: "Zwei Angriffspunkte gleichzeitig: Ein Virus müsste gegen beide Wirkstoffe zugleich resistent sein, das Risiko sinkt stark.",
    };
    return texts[String(s.wirkstoff)] ?? texts.keiner;
  },
};

/* ------------------------------------------------------------------ ribosom */

export const ribosom: LabDef = {
  title: "Antibiotika und die Proteinbiosynthese",
  prompt: "Kombiniere Antibiotikum und Zelltyp. Prüfe, wo der Wirkstoff angreift und welche Zelle betroffen ist.",
  init: () => ({ antibiotikum: "keines", zelle: "bakterium" }),
  controls: () => [
    choice("antibiotikum", "Antibiotikum", [
      ["keines", "keines"],
      ["tetracyclin", "Tetracyclin"],
      ["erythromycin", "Erythromycin"],
      ["rifampicin", "Rifampicin"],
    ]),
    choice("zelle", "Zelle", [
      ["bakterium", "Bakterium (70S)"],
      ["mensch", "menschliche Zelle (80S)"],
    ]),
  ],
  goals: (s) => [
    { text: "Hemme im Bakterium die kleine 30S-Untereinheit.", met: s.antibiotikum === "tetracyclin" && s.zelle === "bakterium" },
    { text: "Hemme im Bakterium die Transkription.", met: s.antibiotikum === "rifampicin" && s.zelle === "bakterium" },
    { text: "Zeige, dass eine menschliche Zelle kaum betroffen ist.", met: s.antibiotikum !== "keines" && s.zelle === "mensch" },
  ],
  draw: (s) => {
    const bact = s.zelle === "bakterium";
    const ab = String(s.antibiotikum);
    const hit = bact && ab !== "keines";
    const small = bact ? "30S" : "40S";
    const large = bact ? "50S" : "60S";
    const smallHit = hit && ab === "tetracyclin";
    const largeHit = hit && ab === "erythromycin";
    const polyHit = hit && ab === "rifampicin";
    const cell = bact
      ? `<rect x="6" y="20" width="420" height="170" rx="70" fill="${P.green}" fill-opacity=".07" stroke="${P.green}" stroke-width="2.5"/>${tx(30, 44, "Bakterium: kein Zellkern", "lbl tiny strong", "start")}`
      : `<rect x="6" y="20" width="420" height="170" rx="24" fill="${P.blue}" fill-opacity=".06" stroke="${P.blue}" stroke-width="2.5"/><ellipse cx="80" cy="110" rx="56" ry="48" fill="${P.purple}" fill-opacity=".1" stroke="${P.purple}" stroke-width="2"/>${tx(80, 114, "Zellkern", "lbl tiny strong")}`;
    const polymerase = `<g transform="translate(${bact ? 60 : 50} ${bact ? 110 : 96})"><ellipse rx="28" ry="18" fill="${polyHit ? P.red : P.teal}" fill-opacity=".25" stroke="${polyHit ? P.red : P.teal}" stroke-width="2.5"/>${tx(0, 4, "RNA-Pol.", "lbl tiny strong")}${polyHit ? `<path d="M-22-14l44 28M22-14l-44 28" stroke="${P.red}" stroke-width="3"/>` : ""}</g>`;
    const ribo = `<g transform="translate(270 110)">
      <path d="M-40 40h220" stroke="${P.purple}" stroke-width="4"/>${tx(190, 44, "mRNA", "lbl tiny", "start")}
      <ellipse cx="60" cy="20" rx="58" ry="26" fill="${smallHit ? P.red : P.amber}" fill-opacity=".3" stroke="${smallHit ? P.red : P.amber}" stroke-width="2.5"/>${tx(60, 24, small, "lbl small strong")}
      <ellipse cx="60" cy="-28" rx="70" ry="34" fill="${largeHit ? P.red : P.amber}" fill-opacity=".2" stroke="${largeHit ? P.red : P.amber}" stroke-width="2.5"/>${tx(60, -24, large, "lbl small strong")}
      ${hit && !polyHit ? `<circle class="lab-particle" cx="${smallHit ? 104 : 116}" cy="${smallHit ? 8 : -46}" r="8" fill="${P.red}"/>` : ""}
      ${!hit ? Array.from({ length: 4 }, (_, i) => `<circle class="lab-particle delay-${(i % 3) + 1}" cx="${130 + i * 16}" cy="${-60 - (i % 2) * 10}" r="6" fill="${P.green}"/>`).join("") : ""}
    </g>`;
    const scene = `${cell}${polymerase}${ribo}`;
    const synthesis = hit ? 8 : 100;
    return labSvg("ribosom", bact ? "Bakterienzelle mit 70S-Ribosomen" : "Menschliche Zelle mit 80S-Ribosomen", "Rot markiert: Angriffsort des gewählten Antibiotikums.", scene, [
      ["Proteinsynthese der Zelle", synthesis, P.green],
      ["Wirkung des Antibiotikums", hit ? 92 : ab === "keines" ? 0 : 6, P.red],
    ]);
  },
  readout: (s) => {
    const ab = String(s.antibiotikum);
    if (ab === "keines") return "Ohne Antibiotikum bilden beide Zelltypen ungestört Proteine.";
    if (s.zelle === "mensch")
      return "Die Zielstruktur fehlt im Cytoplasma menschlicher Zellen: Sie haben 80S-Ribosomen und eine andere RNA-Polymerase, daher wirkt der Stoff kaum. Nur Mitochondrien mit bakterienähnlichen Ribosomen können betroffen sein.";
    const texts: Record<string, string> = {
      tetracyclin: "Tetracyclin bindet an die 30S-Untereinheit und blockiert die Bindung der tRNA: Die Translation stoppt.",
      erythromycin: "Erythromycin bindet an die 50S-Untereinheit und blockiert den Austrittskanal der wachsenden Peptidkette.",
      rifampicin: "Rifampicin hemmt die bakterielle RNA-Polymerase: Es entsteht keine mRNA mehr.",
    };
    return texts[ab] ?? "";
  },
};

/* --------------------------------------------------------------- regulation */

export function expressionLevel(state: LabState): number {
  if (state.methyl === "ja") return 2;
  const act = state.aktivator === "gebunden";
  const rep = state.repressor === "gebunden";
  return Math.max(0, Math.min(100, 20 + (act ? 80 : 0) - (rep ? 15 + (act ? 50 : 0) : 0)));
}

export const regulation: LabDef = {
  title: "Transkriptionsfaktoren, Enhancer und Silencer",
  prompt: "Binde einen Aktivator an den Enhancer, einen Repressor an den Silencer oder methyliere den Promotor. Beobachte die Transkription.",
  init: () => ({ aktivator: "fehlt", repressor: "fehlt", methyl: "nein" }),
  controls: () => [
    choice("aktivator", "Aktivator am Enhancer", [
      ["fehlt", "fehlt"],
      ["gebunden", "gebunden"],
    ]),
    choice("repressor", "Repressor am Silencer", [
      ["fehlt", "fehlt"],
      ["gebunden", "gebunden"],
    ]),
    choice("methyl", "Promotor methyliert", [
      ["nein", "nein"],
      ["ja", "ja"],
    ]),
  ],
  goals: (s) => [
    { text: "Erreiche die höchste Transkriptionsrate.", met: expressionLevel(s) === 100 },
    { text: "Senke die Transkription mit einem Repressor am Silencer.", met: s.repressor === "gebunden" && s.methyl === "nein" },
    { text: "Lege das Gen epigenetisch still.", met: s.methyl === "ja" },
  ],
  draw: (s) => {
    const level = expressionLevel(s);
    const act = s.aktivator === "gebunden";
    const rep = s.repressor === "gebunden";
    const methyl = s.methyl === "ja";
    const loop = act ? `<path d="M40 150C40 40 200 40 214 140" fill="none" stroke="${P.ink}" stroke-width="3" stroke-dasharray="6 4"/>` : "";
    const scene = `
      <path d="M0 150h430" stroke="${P.ink}" stroke-width="5"/>${loop}
      <rect x="20" y="140" width="56" height="20" rx="5" fill="${P.green}" fill-opacity=".3" stroke="${P.green}" stroke-width="2"/>${tx(48, 182, "Enhancer")}
      <rect x="100" y="140" width="56" height="20" rx="5" fill="${P.red}" fill-opacity=".25" stroke="${P.red}" stroke-width="2"/>${tx(128, 182, "Silencer")}
      <rect x="190" y="140" width="56" height="20" rx="5" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="2"/>${tx(218, 182, "Promotor")}
      <rect x="260" y="140" width="160" height="20" rx="5" fill="${P.blue}" fill-opacity=".25" stroke="${P.blue}" stroke-width="2"/>${tx(340, 182, "Gen")}
      ${act ? `<circle cx="48" cy="128" r="14" fill="${P.green}"/>${tx(48, 112, "Aktivator", "lbl tiny strong")}` : ""}
      ${rep ? `<rect x="114" y="112" width="28" height="26" rx="6" fill="${P.red}"/>${tx(128, 104, "Repressor", "lbl tiny strong")}` : ""}
      ${methyl ? [196, 212, 228, 240].map((x) => `<line x1="${x}" y1="140" x2="${x}" y2="122" stroke="${P.ink}" stroke-width="2"/><circle cx="${x}" cy="118" r="5" fill="${P.ink}"/>`).join("") + tx(218, 104, "Methylgruppen", "lbl tiny strong") : `<ellipse cx="236" cy="128" rx="30" ry="14" fill="${P.teal}" fill-opacity="${level > 20 ? 0.45 : 0.18}" stroke="${P.teal}" stroke-width="2"/>${tx(236, 132, "RNA-Pol.", "lbl tiny strong")}`}
      ${Array.from({ length: Math.round(level / 20) }, (_, i) => `<path class="lab-flow delay-${(i % 3) + 1}" d="M${280 + i * 26} 132c10-30 -6-60 12-${70 + (i % 2) * 14}" fill="none" stroke="${P.purple}" stroke-width="3"/>`).join("")}
      ${tx(340, 24, `mRNA: ${level >= 80 ? "viel" : level >= 15 ? "wenig" : "kaum"}`, "lbl small strong")}`;
    return labSvg("regulation", "Genaktivität eines eukaryotischen Gens", "Modell: Grundaktivität 20 %, Aktivator verstärkt, Repressor und Methylierung hemmen.", scene, [
      ["Transkriptionsrate", level, P.purple],
    ]);
  },
  readout: (s) => {
    const level = expressionLevel(s);
    if (s.methyl === "ja") return "Der methylierte Promotor bindet keine Transkriptionsfaktoren mehr: Das Gen ist stillgelegt, gleichgültig welche Faktoren vorhanden sind.";
    return `Die Transkriptionsrate liegt bei ${fmtDe(level)} %. ${s.aktivator === "gebunden" ? "Der Aktivator am Enhancer faltet die DNA zur Schleife und stabilisiert den Initiationskomplex. " : ""}${s.repressor === "gebunden" ? "Der Repressor am Silencer hemmt die Bindung der RNA-Polymerase." : ""}`.trim();
  },
};

/* ---------------------------------------------------------------------- pcr */

const PCR_TEMP: Record<string, number> = { denaturierung: 95, anlagerung: 55, elongation: 72 };

export function pcrCopies(state: LabState): number {
  return state.primer === "ja" ? 2 ** num(state, "zyklen", 0) : 1;
}

export const pcr: LabDef = {
  title: "Polymerase-Kettenreaktion",
  prompt: "Wähle den Teilschritt eines Zyklus, die Zahl der Zyklen und ob Primer zugegeben sind.",
  init: () => ({ schritt: "anlagerung", zyklen: 0, primer: "ja" }),
  controls: () => [
    choice("schritt", "Teilschritt im Zyklus", [
      ["denaturierung", "Denaturierung 95 °C"],
      ["anlagerung", "Primeranlagerung 55 °C"],
      ["elongation", "Elongation 72 °C"],
    ]),
    range("zyklen", "Zyklen", 0, 30, 5, (v) => fmtDe(v)),
    choice("primer", "Primer im Ansatz", [
      ["ja", "vorhanden"],
      ["nein", "fehlen"],
    ]),
  ],
  goals: (s) => [
    { text: "Trenne die DNA-Stränge durch Erhitzen.", met: s.schritt === "denaturierung" },
    { text: "Zeige, dass ohne Primer nichts vervielfältigt wird.", met: s.primer === "nein" && num(s, "zyklen", 0) >= 10 },
    { text: "Erzeuge mehr als eine Million Kopien.", met: pcrCopies(s) > 1_000_000 },
  ],
  draw: (s) => {
    const step = String(s.schritt);
    const copies = pcrCopies(s);
    const profile = `<polyline points="10,40 60,40 70,112 120,112 130,84 180,84 190,40 240,40 250,112 300,112 310,84 360,84" fill="none" stroke="${P.line}" stroke-width="3"/>
      ${[["denaturierung", 35, 40], ["anlagerung", 95, 112], ["elongation", 155, 84]].map(([key, x, y]) => `<circle cx="${x}" cy="${y}" r="${key === step ? 10 : 5}" fill="${key === step ? P.red : P.stone}"/>`).join("")}
      ${tx(35, 28, "95 °C")}${tx(95, 132, "55 °C")}${tx(155, 74, "72 °C")}`;
    const strands =
      step === "denaturierung"
        ? `<path d="M0 0h150" stroke="${P.blue}" stroke-width="5"/><path d="M0 26h150" stroke="${P.red}" stroke-width="5"/>${tx(75, 48, "Einzelstränge")}`
        : step === "anlagerung"
          ? `<path d="M0 0h150" stroke="${P.blue}" stroke-width="5"/><path d="M0 26h150" stroke="${P.red}" stroke-width="5"/>${s.primer === "ja" ? `<path d="M120 8h30" stroke="${P.green}" stroke-width="6"/><path d="M0 18h30" stroke="${P.green}" stroke-width="6"/>${tx(75, 48, "Primer binden")}` : tx(75, 48, "keine Primer")}`
          : `<path d="M0 0h150" stroke="${P.blue}" stroke-width="5"/><path d="M0 26h150" stroke="${P.red}" stroke-width="5"/>${s.primer === "ja" ? `<path class="lab-flow" d="M150 8H20" stroke="${P.green}" stroke-width="6"/><path class="lab-flow" d="M0 18h130" stroke="${P.green}" stroke-width="6"/>${tx(75, 48, "Taq verlängert")}` : tx(75, 48, "kein Startpunkt")}`;
    const scene = `${profile}<g transform="translate(260 140)">${strands}</g>${tx(10, 168, `Zyklen: ${num(s, "zyklen", 0)}`, "lbl small strong", "start")}${tx(10, 190, `Kopien: ${copies >= 1_000_000 ? `${fmtDe(copies / 1_000_000, 1)} Mio.` : fmtDe(copies)}`, "lbl small strong", "start")}`;
    return labSvg("pcr", "Temperaturprofil und Vervielfältigung", "Theoretische Verdopplung je Zyklus aus einem Ausgangsmolekül.", scene, [
      ["Kopien (logarithmisch, 2³⁰ = voll)", (Math.log2(copies) / 30) * 100, P.green],
      ["Temperatur (100 °C = voll)", PCR_TEMP[step] ?? 55, P.red],
    ]);
  },
  readout: (s) => {
    const copies = pcrCopies(s);
    const step: Record<string, string> = {
      denaturierung: "Bei 95 °C lösen sich die Wasserstoffbrücken, die Stränge trennen sich.",
      anlagerung: "Bei etwa 55 °C lagern sich die Primer an die Enden des Zielabschnitts an.",
      elongation: "Bei 72 °C verlängert die hitzestabile Taq-Polymerase die Primer.",
    };
    return `${step[String(s.schritt)] ?? ""} ${s.primer === "ja" ? `Nach ${num(s, "zyklen", 0)} Zyklen liegen theoretisch ${fmtDe(copies)} Kopien vor.` : "Ohne Primer fehlt das freie 3′-Ende: Die Polymerase kann nicht beginnen, es entstehen keine Kopien."}`;
  },
};

/* --------------------------------------------------------------- zellzyklus */

const PHASES = ["G1", "S", "G2", "Prophase", "Metaphase", "Anaphase", "Telophase"];
const DNA_CONTENT: Record<string, number> = { G1: 50, S: 75, G2: 100, Prophase: 100, Metaphase: 100, Anaphase: 100, Telophase: 100 };

const chromosome = (x: number, y: number, color: string, twoChromatids: boolean, condensed: boolean, angle = 0) => {
  const len = condensed ? 26 : 40;
  const w = condensed ? 7 : 3;
  const arms = twoChromatids
    ? `<line x1="-4" y1="${-len / 2}" x2="-2" y2="${len / 2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><line x1="4" y1="${-len / 2}" x2="2" y2="${len / 2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><circle r="3" fill="${P.ink}"/>`
    : `<line x1="0" y1="${-len / 2}" x2="0" y2="${len / 2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${angle})">${condensed ? arms : `<path d="M0 ${-len / 2}q8 ${len / 4} 0 ${len / 2}t0 ${len / 2}" fill="none" stroke="${color}" stroke-width="2.5"/>${twoChromatids ? `<path d="M5 ${-len / 2}q8 ${len / 4} 0 ${len / 2}t0 ${len / 2}" fill="none" stroke="${color}" stroke-width="2.5"/>` : ""}`}</g>`;
};

export const zellzyklus: LabDef = {
  title: "Zellzyklus einer Zelle mit 2n = 4",
  prompt: "Wähle eine Phase und beobachte Chromosomen, Chromatiden und DNA-Gehalt.",
  init: () => ({ phase: "G1" }),
  controls: () => [choice("phase", "Phase", PHASES.map((p) => [p, p]))],
  goals: (s) => [
    { text: "Verdopple die DNA in der Synthesephase.", met: s.phase === "S" },
    { text: "Ordne die Chromosomen in der Äquatorialebene an.", met: s.phase === "Metaphase" },
    { text: "Trenne die Schwesterchromatiden.", met: s.phase === "Anaphase" },
  ],
  draw: (s) => {
    const phase = String(s.phase);
    const colors = [P.blue, P.red, P.blue, P.red];
    const sizes = [1, 1, 0.7, 0.7];
    const cx = 150;
    let body = "";
    if (phase === "G1" || phase === "S" || phase === "G2") {
      const two = phase !== "G1";
      body = `<ellipse cx="${cx}" cy="105" rx="70" ry="58" fill="${P.purple}" fill-opacity=".08" stroke="${P.purple}" stroke-width="2"/>${colors.map((c, i) => chromosome(cx - 36 + i * 24, 105 + (i % 2) * 12, c, two && (phase === "G2" || i < 2), false)).join("")}`;
    } else if (phase === "Prophase") {
      body = colors.map((c, i) => `<g transform="scale(1)">${chromosome(cx - 40 + i * 26, 95 + (i % 2) * 22, c, true, true, i * 25)}</g>`).join("") + `<circle cx="${cx - 90}" cy="105" r="6" fill="${P.amber}"/><circle cx="${cx + 90}" cy="105" r="6" fill="${P.amber}"/>`;
    } else if (phase === "Metaphase") {
      body = `<line x1="${cx}" y1="30" x2="${cx}" y2="180" stroke="${P.line}" stroke-dasharray="5 5"/>${colors.map((c, i) => chromosome(cx, 52 + i * 34, c, true, true, 90 * sizes[i])).join("")}${[0, 1, 2, 3].map((i) => `<path d="M${cx - 90} 105L${cx - 8} ${52 + i * 34}M${cx + 90} 105L${cx + 8} ${52 + i * 34}" stroke="${P.amber}" stroke-width="1.2" opacity=".7"/>`).join("")}`;
    } else if (phase === "Anaphase") {
      body = colors.map((c, i) => `${chromosome(cx - 50, 52 + i * 34, c, false, true, 90)}${chromosome(cx + 50, 52 + i * 34, c, false, true, 90)}`).join("") + `<path class="lab-flow" d="M${cx - 20} 105h-30M${cx + 20} 105h30" stroke="${P.amber}" stroke-width="3"/>`;
    } else {
      body = [cx - 70, cx + 70].map((x) => `<ellipse cx="${x}" cy="105" rx="56" ry="50" fill="${P.purple}" fill-opacity=".08" stroke="${P.purple}" stroke-width="2"/>${colors.map((c, i) => chromosome(x - 24 + i * 16, 105, c, false, false)).join("")}`).join("") + `<line x1="${cx}" y1="40" x2="${cx}" y2="170" stroke="${P.ink}" stroke-width="2"/>`;
    }
    const ring = PHASES.map((p, i) => {
      const a = (i / PHASES.length) * Math.PI * 2 - Math.PI / 2;
      const x = 360 + Math.cos(a) * 52;
      const y = 105 + Math.sin(a) * 52;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p === phase ? 15 : 10}" fill="${p === phase ? P.green : "var(--surface)"}" stroke="${P.green}" stroke-width="2"/>${tx(Number(x.toFixed(1)), Number((y + 4).toFixed(1)), p.slice(0, 2), p === phase ? "lbl tiny strong on-dark" : "lbl tiny")}`;
    }).join("");
    const scene = `${body}${ring}${tx(360, 196, phase, "lbl small strong")}`;
    const condensed = ["Prophase", "Metaphase", "Anaphase"].includes(phase) ? 100 : phase === "Telophase" ? 30 : 10;
    return labSvg("zellzyklus", "Chromosomen im Zellzyklus", "Blau: väterliche, rot: mütterliche Chromosomen; zwei Größen = zwei homologe Paare.", scene, [
      ["DNA-Menge je Zelle (G2 = 100 %)", phase === "Telophase" ? 50 : DNA_CONTENT[phase] ?? 50, P.blue],
      ["Kondensation der Chromosomen", condensed, P.purple],
    ]);
  },
  readout: (s) => {
    const texts: Record<string, string> = {
      G1: "G1: Die Zelle wächst; vier Chromosomen aus je einem Chromatid liegen entspiralisiert vor.",
      S: "S-Phase: Die DNA wird repliziert; jedes Chromosom erhält ein zweites, identisches Chromatid.",
      G2: "G2: Vier Zwei-Chromatid-Chromosomen; die Zelle bereitet die Teilung vor.",
      Prophase: "Prophase: Die Chromosomen verdichten sich, der Spindelapparat entsteht, die Kernhülle zerfällt.",
      Metaphase: "Metaphase: Alle Chromosomen liegen in der Äquatorialebene, Spindelfasern setzen an den Centromeren an.",
      Anaphase: "Anaphase: Die Schwesterchromatiden werden getrennt und zu den Polen gezogen.",
      Telophase: "Telophase und Cytokinese: Zwei Tochterzellen mit je vier Ein-Chromatid-Chromosomen entstehen.",
    };
    return texts[String(s.phase)] ?? texts.G1;
  },
};

/* ------------------------------------------------------------------- meiose */

export function gametes(state: LabState): Array<{ count: number; mixed: boolean }> {
  const crossing = state.crossing === "ja";
  const nd = String(state.fehler);
  if (nd === "meiose1") return [{ count: 2, mixed: crossing }, { count: 2, mixed: crossing }, { count: 0, mixed: false }, { count: 0, mixed: false }];
  if (nd === "meiose2") return [{ count: 2, mixed: crossing }, { count: 0, mixed: false }, { count: 1, mixed: crossing }, { count: 1, mixed: false }];
  return [{ count: 1, mixed: false }, { count: 1, mixed: crossing }, { count: 1, mixed: crossing }, { count: 1, mixed: false }];
}

export const meiose: LabDef = {
  title: "Meiose eines homologen Chromosomenpaares",
  prompt: "Schalte Crossing-over ein und lass in Meiose I oder II eine Non-Disjunction geschehen. Vergleiche die vier Keimzellen.",
  init: () => ({ crossing: "nein", fehler: "keiner" }),
  controls: () => [
    choice("crossing", "Crossing-over", [
      ["nein", "nein"],
      ["ja", "ja"],
    ]),
    choice("fehler", "Non-Disjunction", [
      ["keiner", "keine"],
      ["meiose1", "in Meiose I"],
      ["meiose2", "in Meiose II"],
    ]),
  ],
  goals: (s) => [
    { text: "Erzeuge Keimzellen mit neu kombinierten Chromatiden.", met: s.crossing === "ja" },
    { text: "Lass alle vier Keimzellen eine falsche Chromosomenzahl erhalten.", met: s.fehler === "meiose1" },
    { text: "Erzeuge zwei normale und zwei fehlerhafte Keimzellen.", met: s.fehler === "meiose2" },
  ],
  draw: (s) => {
    const crossing = s.crossing === "ja";
    const pair = `<g transform="translate(60 100)">
      <line x1="-10" y1="-40" x2="-10" y2="40" stroke="${P.blue}" stroke-width="7" stroke-linecap="round"/>
      <line x1="0" y1="-40" x2="0" y2="${crossing ? 5 : 40}" stroke="${P.blue}" stroke-width="7" stroke-linecap="round"/>${crossing ? `<line x1="0" y1="5" x2="0" y2="40" stroke="${P.red}" stroke-width="7" stroke-linecap="round"/>` : ""}
      <line x1="14" y1="-40" x2="14" y2="${crossing ? 5 : 40}" stroke="${P.red}" stroke-width="7" stroke-linecap="round"/>${crossing ? `<line x1="14" y1="5" x2="14" y2="40" stroke="${P.blue}" stroke-width="7" stroke-linecap="round"/>` : ""}
      <line x1="24" y1="-40" x2="24" y2="40" stroke="${P.red}" stroke-width="7" stroke-linecap="round"/>
      ${tx(7, -54, "homologes Paar", "lbl tiny strong")}${tx(7, 66, crossing ? "Crossing-over" : "ohne Austausch", "lbl tiny")}</g>`;
    const cells = gametes(s)
      .map((g, i) => {
        const x = 200 + (i % 2) * 120;
        const y = 50 + Math.floor(i / 2) * 100;
        const normal = g.count === 1;
        const chroms = Array.from({ length: g.count }, (_, k) => {
          const color = (i + k) % 2 ? P.red : P.blue;
          const other = color === P.blue ? P.red : P.blue;
          return `<line x1="${x - 8 + k * 16}" y1="${y - 22}" x2="${x - 8 + k * 16}" y2="${g.mixed && k === 0 ? y + 2 : y + 22}" stroke="${color}" stroke-width="7" stroke-linecap="round"/>${g.mixed && k === 0 ? `<line x1="${x - 8 + k * 16}" y1="${y + 2}" x2="${x - 8 + k * 16}" y2="${y + 22}" stroke="${other}" stroke-width="7" stroke-linecap="round"/>` : ""}`;
        }).join("");
        return `<circle cx="${x}" cy="${y}" r="38" fill="${normal ? P.green : P.red}" fill-opacity=".1" stroke="${normal ? P.green : P.red}" stroke-width="2.5"/>${chroms}${tx(x, y + 52, normal ? "n (normal)" : g.count === 2 ? "n + 1" : "n − 1", "lbl tiny strong")}`;
      })
      .join("");
    const scene = `${pair}<path class="lab-flow" d="M110 100h50" stroke="${P.line}" stroke-width="3"/>${cells}`;
    const list = gametes(s);
    const normalShare = (list.filter((g) => g.count === 1).length / 4) * 100;
    const recombinant = (list.filter((g) => g.mixed && g.count > 0).length / 4) * 100;
    return labSvg("meiose", "Keimzellen nach Meiose I und II", "Blau: väterliches, rot: mütterliches Chromosom eines Paares.", scene, [
      ["Keimzellen mit normaler Chromosomenzahl", normalShare, P.green],
      ["Keimzellen mit rekombiniertem Chromatid", recombinant, P.purple],
    ]);
  },
  readout: (s) => {
    const nd = String(s.fehler);
    const co = s.crossing === "ja" ? " Durch Crossing-over tragen zwei Chromatiden Abschnitte beider Eltern." : "";
    if (nd === "meiose1") return `Non-Disjunction in Meiose I: Die Homologen bleiben zusammen, zwei Keimzellen erhalten beide, zwei keines. Nach Befruchtung entstehen Trisomie oder Monosomie.${co}`;
    if (nd === "meiose2") return `Non-Disjunction in Meiose II: In einer Tochterzelle bleiben die Schwesterchromatiden zusammen; zwei Keimzellen sind normal, eine hat ein Chromosom zu viel, eine keines.${co}`;
    return `Normale Meiose: Jede der vier Keimzellen erhält genau ein Chromosom des Paares (n).${co}`;
  },
};

/* ------------------------------------------------------------------- crispr */

export function crisprCut(state: LabState): number {
  if (state.pam !== "vorhanden") return 0;
  if (state.leitrna === "passend") return 95;
  if (state.leitrna === "fehlbase") return 30;
  return 0;
}

export const crispr: LabDef = {
  title: "CRISPR/Cas9 an einer Zielsequenz",
  prompt: "Wähle die Leit-RNA, prüfe die PAM und lege den Reparaturweg fest. Wann schneidet Cas9, und was wird aus dem Gen?",
  init: () => ({ leitrna: "fremd", pam: "fehlt", reparatur: "nhej" }),
  controls: () => [
    choice("leitrna", "Leit-RNA", [
      ["fremd", "andere Sequenz"],
      ["fehlbase", "eine Base falsch"],
      ["passend", "komplementär"],
    ]),
    choice("pam", "PAM neben dem Ziel", [
      ["fehlt", "fehlt"],
      ["vorhanden", "vorhanden (NGG)"],
    ]),
    choice("reparatur", "Reparatur", [
      ["nhej", "Endverknüpfung"],
      ["hdr", "mit DNA-Vorlage"],
    ]),
  ],
  goals: (s) => [
    { text: "Lass Cas9 die Zielsequenz zuverlässig schneiden.", met: crisprCut(s) >= 90 },
    { text: "Schalte das Gen durch fehlerhafte Endverknüpfung aus.", met: crisprCut(s) >= 90 && s.reparatur === "nhej" },
    { text: "Korrigiere das Gen mithilfe einer Vorlage.", met: crisprCut(s) >= 90 && s.reparatur === "hdr" },
  ],
  draw: (s) => {
    const cut = crisprCut(s);
    const guide = String(s.leitrna);
    const target = "GACCTGAAGTCCGATCTGCA".split("");
    const dna = target
      .map((b, i) => `<rect x="${20 + i * 17}" y="120" width="16" height="22" rx="3" fill="${base(b)}" fill-opacity=".3"/>${tx(28 + i * 17, 136, b, "lbl tiny strong")}`)
      .join("");
    const pam = s.pam === "vorhanden" ? ["A", "G", "G"] : ["A", "T", "C"];
    const pamBoxes = pam.map((b, i) => `<rect x="${360 + i * 17}" y="120" width="16" height="22" rx="3" fill="${s.pam === "vorhanden" ? P.red : P.stone}" fill-opacity=".35"/>${tx(368 + i * 17, 136, b, "lbl tiny strong")}`).join("");
    const guideColor = guide === "passend" ? P.green : guide === "fehlbase" ? P.amber : P.stone;
    const guideStrand = `<path d="M20 106h${target.length * 17}" stroke="${guideColor}" stroke-width="6" stroke-linecap="round"/>${guide === "fehlbase" ? `<circle cx="${28 + 9 * 17}" cy="106" r="7" fill="${P.red}"/>` : ""}${tx(190, 98, guide === "passend" ? "Leit-RNA passt" : guide === "fehlbase" ? "Leit-RNA mit Fehlbase" : "fremde Leit-RNA", "lbl tiny strong")}`;
    const cas = `<ellipse cx="220" cy="118" rx="210" ry="56" fill="${P.purple}" fill-opacity=".07" stroke="${P.purple}" stroke-width="2" stroke-dasharray="8 6"/>${tx(40, 70, "Cas9", "lbl small strong", "start")}`;
    const cutMark = cut > 0 ? `<path d="M${20 + 17 * 17} 150v-56" stroke="${P.red}" stroke-width="3" stroke-dasharray="4 3"/>${tx(20 + 17 * 17, 168, "Schnitt", "lbl tiny strong")}` : "";
    const outcome = cut >= 90 ? (s.reparatur === "hdr" ? "gezielte Korrektur nach Vorlage" : "kleine Insertion oder Deletion: Gen aus") : cut > 0 ? "selten geschnitten: unsicher" : "kein Schnitt";
    const scene = `${cas}${guideStrand}${dna}${pamBoxes}${tx(385, 160, "PAM", "lbl tiny strong")}${cutMark}${tx(215, 196, outcome, "lbl small strong")}`;
    const knock = cut >= 90 && s.reparatur === "nhej" ? 85 : 0;
    const fix = cut >= 90 && s.reparatur === "hdr" ? 40 : 0;
    return labSvg("crispr", "Zielerkennung und Reparatur", "Modellwerte: Anteil der Zellen nach einem Behandlungsdurchgang.", scene, [
      ["Schnitt an der Zielstelle", cut, P.red],
      ["Zellen mit ausgeschaltetem Gen", knock, P.amber],
      ["Zellen mit korrigiertem Gen", fix, P.green],
    ]);
  },
  readout: (s) => {
    const cut = crisprCut(s);
    if (s.pam !== "vorhanden") return "Ohne PAM neben der Zielsequenz bindet Cas9 nicht schneidend: Die DNA bleibt intakt.";
    if (cut === 0) return "Die Leit-RNA ist nicht komplementär zur Zielsequenz; Cas9 wird nicht an diese Stelle geführt.";
    if (cut < 90) return "Mit einer falschen Base paart die Leit-RNA nur unvollständig; Cas9 schneidet selten. Ähnliche Stellen im Genom bergen Off-Target-Risiken.";
    return s.reparatur === "hdr"
      ? "Cas9 schneidet beide Stränge; mit einer DNA-Vorlage repariert ein Teil der Zellen homologiegerichtet und übernimmt die gewünschte Sequenz."
      : "Cas9 schneidet beide Stränge; die Zelle verknüpft die Enden direkt, oft mit kleinen Insertionen oder Deletionen. Das Leseraster verschiebt sich, das Gen ist ausgeschaltet.";
  },
};
