import { esc } from "../workshop";
import { choice, fmtDe, range, type LabDef, type LabState } from "./core";
import { renderLabScene, type LabSceneKind } from "./scenes";

const svg = (
  scene: LabSceneKind,
  title: string,
  detail: string,
  bars: Array<[string, number, string]>,
) =>
  `<svg class="figure-svg lab-visual" viewBox="0 0 920 300" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="904" height="284" rx="18" class="panel-bg"/>
    <text x="28" y="34" class="lbl strong">${esc(title)}</text>
    <text x="28" y="56" class="lbl tiny muted">${esc(detail)}</text>
    <g class="lab-scene" data-lab-scene="${scene}" transform="translate(18 72)">${renderLabScene(scene, bars)}</g>
    <line x1="462" y1="70" x2="462" y2="280" class="guide"/>
    ${bars
      .map(([label, value, color], index) => {
        const y = 92 + index * 58;
        return `<text x="490" y="${y + 15}" class="lbl tiny">${esc(label)}</text>
          <rect x="490" y="${y + 23}" width="310" height="20" rx="10" fill="var(--soft)"/>
          <rect class="lab-value-bar" x="490" y="${y + 23}" width="${Math.max(6, Math.min(100, value) * 3.1)}" height="20" rx="10" fill="${color}"/>
          <text x="816" y="${y + 38}" class="lbl tiny strong">${fmtDe(value)} %</text>`;
      })
      .join("")}
  </svg>`;

const result = (state: LabState, key: string, fallback: number) =>
  typeof state[key] === "number" ? Number(state[key]) : fallback;

export const versuchsplan: LabDef = {
  title: "Versuchsplan mit Variablenkontrolle",
  prompt: "Verändere Temperatur, Kontrollansatz und Wiederholungen. Prüfe, wann ein Hefeversuch wirklich valide wird.",
  init: () => ({ temperatur: "20", kontrolle: "nein", wiederholungen: 1 }),
  controls: () => [
    choice("temperatur", "Temperatur", [["20", "20 °C"], ["37", "37 °C"], ["65", "65 °C"]]),
    choice("kontrolle", "Kontrollansatz ohne Zucker", [["nein", "fehlt"], ["ja", "vorhanden"]]),
    range("wiederholungen", "Parallelen (Wiederholungen)", 1, 4, 1, (v) => fmtDe(v)),
  ],
  goals: (state) => [
    { text: "Teste das Hefe-Optimum bei 37 °C.", met: state.temperatur === "37" },
    { text: "Ergänze einen Kontrollansatz ohne Zucker.", met: state.kontrolle === "ja" },
    { text: "Sichere den Versuch mit mindestens drei Wiederholungen ab.", met: result(state, "wiederholungen", 1) >= 3 },
  ],
  draw: (state) => {
    const gas = state.temperatur === "37" ? 86 : state.temperatur === "20" ? 36 : 4;
    const valid = (state.temperatur === "37" ? 30 : 15) + (state.kontrolle === "ja" ? 35 : 0) + result(state, "wiederholungen", 1) * 8;
    return svg("versuchsplan", "Hefegärung und Validität", "Hefemenge und Zeit bleiben fest; nur Temperatur, Kontrolle und Parallelen variieren.", [
      ["Gasbildung (Testansatz)", gas, "var(--f-teal)"],
      ["Planungsvalidität", Math.min(100, valid), "var(--f-amber)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.temperatur} °C bildet der Hefeansatz ${state.temperatur === "37" ? "sehr viel" : state.temperatur === "20" ? "mäßig" : "kaum"} Gas; ${state.kontrolle === "ja" ? "mit Kontrollansatz" : "ohne Kontrolle"} und ${state.wiederholungen} Wiederholung(en) ist die Aussagekraft ${state.kontrolle === "ja" && result(state, "wiederholungen", 1) >= 3 ? "hoch" : "noch begrenzt"}.`,
};

export const selektion: LabDef = {
  title: "Selektion und räumliche Trennung",
  prompt: "Verändere Untergrund, geografische Barriere und Generationszahl. Beobachte, wie sich Merkmalsanteile und Artabspaltung entwickeln.",
  init: () => ({ untergrund: "hell", barriere: "offen", generationen: 1 }),
  controls: () => [
    choice("untergrund", "Untergrund", [["hell", "hell"], ["dunkel", "dunkel"]]),
    choice("barriere", "Gebirgsbarriere", [["offen", "kein Hindernis"], ["getrennt", "getrennt"]]),
    range("generationen", "Generationen", 1, 5, 1, (v) => fmtDe(v)),
  ],
  goals: (state) => [
    { text: "Beobachte den Vorteil der dunklen Variante auf dunklem Untergrund.", met: state.untergrund === "dunkel" },
    { text: "Unterbrich den Genfluss durch eine räumliche Barriere.", met: state.barriere === "getrennt" },
    { text: "Verfolge die Entwicklung bis Generation 5.", met: result(state, "generationen", 1) >= 5 },
  ],
  draw: (state) => {
    const gen = result(state, "generationen", 1);
    const dark = state.untergrund === "dunkel" ? Math.min(92, 24 + gen * 13) : Math.max(8, 36 - gen * 5);
    const light = 100 - dark;
    const split = state.barriere === "getrennt" ? Math.min(100, gen * 18) : 8;
    return svg("selektion", "Populationswandel", `Generation ${gen} auf ${state.untergrund}em Untergrund (${state.barriere === "getrennt" ? "ohne" : "mit"} Genfluss).`, [
      ["helle Variante", light, "var(--f-amber)"],
      ["dunkle Variante", dark, "var(--f-blue)"],
      ["Abspaltungsgrad", split, "var(--f-green)"],
    ]);
  },
  readout: (state) =>
    `Nach ${state.generationen} Generation(en) auf ${state.untergrund}em Grund verschiebt sich die Häufigkeit Richtung ${state.untergrund}er Tarnung; ${state.barriere === "getrennt" ? "ohne Genfluss entwickeln sich beide Teilgruppen unabhängig weiter" : "durch Genfluss bleibt der Bestand durchmischt"}.`,
};

export const membrantransport: LabDef = {
  title: "Transportwege durch die Biomembran",
  prompt: "Wähle Transporttyp, Konzentrationsrichtung und ATP-Verfügbarkeit. Prüfe, wann passiver oder aktiver Transport stattfindet.",
  init: () => ({ modus: "passiv", gefaelle: "mit", atp: "aus" }),
  controls: () => [
    choice("modus", "Membranstruktur", [["passiv", "reine Lipide"], ["tunnel", "Tunnelprotein"], ["aktiv", "aktiver Carrier"]]),
    choice("gefaelle", "Richtung", [["mit", "mit dem Gefälle"], ["gegen", "gegen das Gefälle"]]),
    choice("atp", "ATP-Energie", [["aus", "kein ATP"], ["an", "ATP vorhanden"]]),
  ],
  goals: (state) => [
    { text: "Nutze ein Tunnelprotein für Ionen mit dem Gefälle.", met: state.modus === "tunnel" && state.gefaelle === "mit" },
    { text: "Prüfe, warum gegen das Gefälle ohne ATP nichts läuft.", met: state.gefaelle === "gegen" && state.atp === "aus" },
    { text: "Pumpe Teilchen mit einem aktiven Carrier und ATP gegen das Gefälle.", met: state.modus === "aktiv" && state.gefaelle === "gegen" && state.atp === "an" },
  ],
  draw: (state) => {
    const possible =
      (state.gefaelle === "mit" && state.modus !== "aktiv") ||
      (state.modus === "aktiv" && state.atp === "an");
    const rate = state.modus === "tunnel" && state.gefaelle === "mit" ? 88 : state.modus === "passiv" && state.gefaelle === "mit" ? 28 : state.modus === "aktiv" && state.atp === "an" ? 84 : 0;
    return svg("membrantransport", "Selektiver Membrantransport", `${state.modus} · ${state.gefaelle} Gefälle · ATP ${state.atp}.`, [
      ["Transportrate", rate, possible ? "var(--f-teal)" : "var(--f-red)"],
      ["ATP-Verbrauch", state.modus === "aktiv" && state.atp === "an" ? 82 : 0, "var(--f-purple)"],
      ["Selektivität", state.modus === "passiv" ? 25 : 94, "var(--f-blue)"],
    ]);
  },
  readout: (state) =>
    `${state.gefaelle === "mit" ? "Entlang des Gefälles" : "Gegen das Konzentrationsgefälle"} ${state.modus === "aktiv" && state.atp === "an" ? "pumpt der Carrier aktiv unter ATP-Spaltung" : state.gefaelle === "gegen" ? "findet ohne ATP kein Transport statt" : state.modus === "tunnel" ? "ermöglicht das Tunnelprotein schnellen passiven Durchtritt von Ionen" : "passieren geladene Teilchen die reine Lipiddoppelschicht kaum"}.`,
};

export const osmose: LabDef = {
  title: "Osmose, Turgor und Plasmolyse",
  prompt: "Stelle die äußere Saccharosekonzentration (Zuckerlösung) und die Einwirkzeit ein. Beobachte Turgor und Ablösung der Zellmembran.",
  init: () => ({ aussen: "8", zeit: 5 }),
  controls: () => [
    choice("aussen", "Außenlösung (Saccharose)", [["0", "0 % (hypotonisch)"], ["8", "8 % (isotonisch)"], ["20", "20 % (hypertonisch)"]]),
    range("zeit", "Einwirkzeit", 5, 30, 5, (v) => `${fmtDe(v)} min`),
  ],
  goals: (state) => [
    { text: "Erzeuge im hypotonischen Bad (0 % Saccharose) vollen Turgor.", met: state.aussen === "0" },
    { text: "Löse in 20 %-Saccharoselösung (hypertonisch) eine Plasmolyse aus.", met: state.aussen === "20" },
    { text: "Verfolge die Einstellung über mindestens 20 min.", met: result(state, "zeit", 5) >= 20 },
  ],
  draw: (state) => {
    const t = result(state, "zeit", 5) / 30;
    const turgor = state.aussen === "0" ? Math.round(62 + 34 * t) : state.aussen === "8" ? 55 : Math.max(4, Math.round(52 - 48 * t));
    const plasmo = state.aussen === "20" ? Math.round(25 + 70 * t) : 0;
    const water = state.aussen === "0" ? Math.round(80 + 16 * t) : state.aussen === "8" ? 72 : Math.round(70 - 38 * t);
    return svg("osmose", "Zwiebelhautzelle im Osmosebad", `Saccharoselösung ${state.aussen} % nach ${state.zeit} min.`, [
      ["Zellsaft-Wasseranteil", water, "var(--f-blue)"],
      ["Turgor-Innendruck", turgor, "var(--f-green)"],
      ["Plasmolysegrad", plasmo, "var(--f-red)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.aussen} % Saccharose nach ${state.zeit} min ${state.aussen === "0" ? "strömt Wasser ein und hält den Turgor hoch" : state.aussen === "8" ? "stehen Einstrom und Ausstrom im isotonischen Gleichgewicht" : "verlässt Wasser die Vakuole osmotisch und löst eine deutliche Plasmolyse aus"}.`,
};

export const bakterienwachstum: LabDef = {
  title: "Bakterienwachstum und Konjugation",
  prompt: "Lasse die Zeit laufen, schalte Konjugation dazu und teste Antibiotikum. Vergleiche empfindliche und resistente Anteile.",
  init: () => ({ zeit: 0, antibiotikum: "ohne", konjugation: "aus" }),
  controls: () => [
    range("zeit", "Inkubationszeit", 0, 6, 1, (v) => `${fmtDe(v)} h`),
    choice("konjugation", "Konjugation (Plasmidtransfer)", [["aus", "aus"], ["an", "an"]]),
    choice("antibiotikum", "Antibiotikum", [["ohne", "ohne"], ["mit", "mit Antibiotikum"]]),
  ],
  goals: (state) => [
    { text: "Beobachte ungehemmtes Wachstum über 4 h oder mehr.", met: result(state, "zeit", 0) >= 4 && state.antibiotikum === "ohne" },
    { text: "Aktiviere horizontalen Plasmidtransfer per Konjugation.", met: state.konjugation === "an" },
    { text: "Beobachte die Selektion resistenter Keime unter Antibiotikum.", met: state.antibiotikum === "mit" && state.konjugation === "an" },
  ],
  draw: (state) => {
    const t = result(state, "zeit", 0);
    const growth = Math.min(94, 10 + t * 14);
    const resShare = state.konjugation === "an" ? (state.antibiotikum === "mit" ? Math.min(92, 30 + t * 10) : Math.min(38, 12 + t * 4)) : 4;
    const sensShare = state.antibiotikum === "mit" ? Math.max(4, 30 - t * 4) : Math.max(10, growth - resShare);
    return svg("bakterienwachstum", "Kultur nach Inkubation", `${state.zeit} h · Konjugation ${state.konjugation} · ${state.antibiotikum === "mit" ? "mit" : "ohne"} Antibiotikum.`, [
      ["empfindliche Zellen", sensShare, "var(--f-teal)"],
      ["resistente Varianten", resShare, "var(--f-red)"],
      ["Gesamtdichte", Math.min(100, sensShare + resShare), "var(--f-blue)"],
    ]);
  },
  readout: (state) =>
    `Nach ${state.zeit} h ${state.antibiotikum === "mit" ? "sterben empfindliche Zellen unter dem Antibiotikum ab" : "verdoppelt sich die Kultur durch Zweiteilung"}; ${state.konjugation === "an" ? "durch Konjugation weitergegebene Resistenzplasmide verschaffen Trägern einen Selektionsvorteil" : "ohne Plasmidtransfer bleiben resistente Varianten selten"}.`,
};

export const mikrobenwachstum: LabDef = {
  title: "Biotechnologie und Konservierung steuern",
  prompt: "Stelle Temperatur, Sauerstoff und pH-Wert ein. Beobachte Gärung, Biogas und Schutz vor Verderb.",
  init: () => ({ temperatur: "4", sauerstoff: "aerob", ph: "7" }),
  controls: () => [
    choice("temperatur", "Temperatur", [["4", "4 °C"], ["38", "38 °C"], ["68", "68 °C"]]),
    choice("sauerstoff", "Sauerstoff", [["aerob", "mit O₂"], ["anaerob", "ohne O₂"]]),
    choice("ph", "pH-Wert", [["4", "pH 4 (sauer)"], ["7", "pH 7 (neutral)"]]),
  ],
  goals: (state) => [
    { text: "Führe eine mesophile Gärung oder Biogasbildung bei 38 °C ohne O₂.", met: state.temperatur === "38" && state.sauerstoff === "anaerob" },
    { text: "Nutze einen sauren pH 4 zum Konservieren.", met: state.ph === "4" },
    { text: "Zeige das Absterben mesophiler Keime bei 68 °C.", met: state.temperatur === "68" },
  ],
  draw: (state) => {
    const ferment = state.temperatur === "38" && state.sauerstoff === "anaerob" ? (state.ph === "7" ? 90 : 54) : state.temperatur === "4" ? 12 : 4;
    const spoil = state.temperatur === "38" && state.sauerstoff === "aerob" && state.ph === "7" ? 86 : state.temperatur === "4" || state.ph === "4" ? 18 : 6;
    const protect = state.ph === "4" || state.temperatur === "68" || state.temperatur === "4" ? 84 : 28;
    return svg("mikrobenwachstum", "Mikrobieller Prozess", `${state.temperatur} °C · ${state.sauerstoff} · pH ${state.ph}.`, [
      ["Gär-/Methanaktivität", ferment, "var(--f-teal)"],
      ["Fäulniskeime", spoil, "var(--f-red)"],
      ["Konservierungsschutz", protect, "var(--f-green)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.temperatur} °C, pH ${state.ph} und ${state.sauerstoff === "anaerob" ? "Sauerstoffausschluss" : "Luftzutritt"} ${state.temperatur === "68" ? "denaturieren mesophile Keime durch Hitze" : state.temperatur === "38" && state.sauerstoff === "anaerob" ? "laufen Gärung oder Methanbildung aktiv ab" : state.ph === "4" || state.temperatur === "4" ? "hemmt die Bedingung unerwünschte Fäulniskeime" : "wachsen aerobe Verderbniskeime schnell"}.`,
};

export const proteinfaltung: LabDef = {
  title: "Proteinstruktur und Denaturierung",
  prompt: "Verändere Temperatur, pH-Wert und Aminosäuresequenz. Beobachte, was mit Primärstruktur, Raumfaltung und Funktion geschieht.",
  init: () => ({ temperatur: "20", ph: "7", sequenz: "nativ" }),
  controls: () => [
    choice("temperatur", "Temperatur", [["20", "20 °C"], ["37", "37 °C"], ["75", "75 °C"]]),
    choice("ph", "pH-Wert", [["2", "pH 2"], ["7", "pH 7"], ["11", "pH 11"]]),
    choice("sequenz", "Primärstruktur", [["nativ", "korrekt"], ["fehl", "Aminosäuretausch"]]),
  ],
  goals: (state) => [
    { text: "Erreiche die volle physiologische Faltung bei 37 °C und pH 7.", met: state.temperatur === "37" && state.ph === "7" && state.sequenz === "nativ" },
    { text: "Prüfe die Säure-Denaturierung bei pH 2.", met: state.ph === "2" },
    { text: "Untersuche die Auswirkung eines Aminosäuretauschs.", met: state.sequenz === "fehl" },
  ],
  draw: (state) => {
    const primary = state.sequenz === "nativ" ? 100 : 88;
    const fold = state.temperatur === "75" || state.ph !== "7" ? 8 : state.sequenz === "fehl" ? 38 : state.temperatur === "37" ? 96 : 68;
    const func = fold >= 60 ? fold : 4;
    return svg("proteinfaltung", "Faltungszustand des Proteins", `${state.temperatur} °C · pH ${state.ph} · Primärstruktur ${state.sequenz === "nativ" ? "korrekt" : "verändert"}.`, [
      ["Erhalt der Peptidkette", primary, "var(--f-blue)"],
      ["Räumliche 3D-Faltung", fold, "var(--f-purple)"],
      ["Biologische Funktion", func, fold >= 60 ? "var(--f-green)" : "var(--f-red)"],
    ]);
  },
  readout: (state) =>
    `${state.temperatur === "75" || state.ph !== "7" ? "Die Raumstruktur (Sekundär- bis Quartärstruktur) denaturiert und legt die Funktion lahm, während die Primärstruktur erhalten bleibt." : state.sequenz === "fehl" ? "Ein Tausch einer essenziellen oder polaren Aminosäure verändert die Faltung bereits in der Tertiärstruktur." : state.temperatur === "37" ? "Bei 37 °C und pH 7 erreicht das Protein seine volle Raumform." : "Bei 20 °C bleibt die Faltung intakt, die Reaktionsrate aber mäßig."}`,
};

export const ernaehrungsbilanz: LabDef = {
  title: "Nährstoffbilanz einer Mahlzeit",
  prompt: "Verändere Kohlenhydrate, Proteine und Fette. Berechne die kJ-Bilanz und vermeide einseitige Energiezufuhr.",
  init: () => ({ kohlenhydrate: 30, protein: 10, fett: 10 }),
  controls: () => [
    range("kohlenhydrate", "Kohlenhydrate", 0, 80, 10, (v) => `${fmtDe(v)} g`),
    range("protein", "Protein", 0, 60, 10, (v) => `${fmtDe(v)} g`),
    range("fett", "Fett", 0, 60, 10, (v) => `${fmtDe(v)} g`),
  ],
  goals: (state) => [
    { text: "Stelle 50 g oder mehr Kohlenhydrate als Hauptenergiequelle bereit.", met: result(state, "kohlenhydrate", 30) >= 50 },
    { text: "Plane 20 g oder mehr Protein für essenzielle Aminosäuren ein.", met: result(state, "protein", 10) >= 20 },
    { text: "Erreiche mit 20–30 g Fett eine ausgewogene Fettmenge.", met: result(state, "fett", 10) >= 20 && result(state, "fett", 10) <= 30 },
  ],
  draw: (state) => {
    const carbs = result(state, "kohlenhydrate", 30);
    const protein = result(state, "protein", 10);
    const fat = result(state, "fett", 10);
    const total = carbs * 17 + protein * 17 + fat * 37;
    return svg("ernaehrungsbilanz", "Modellmahlzeit", `${fmtDe(total)} kJ nach 17 / 17 / 37 kJ je Gramm.`, [
      ["Kohlenhydrate", Math.min(100, carbs / 0.8), "var(--f-amber)"],
      ["Protein", Math.min(100, protein / 0.6), "var(--f-blue)"],
      ["Fett", Math.min(100, fat / 0.6), "var(--f-purple)"],
    ]);
  },
  readout: (state) =>
    `Die Mahlzeit enthält ${state.kohlenhydrate} g Kohlenhydrate, ${state.protein} g Protein und ${state.fett} g Fett. ${result(state, "protein", 10) >= 20 && result(state, "fett", 10) >= 20 && result(state, "fett", 10) <= 30 ? "Die Nährstoffgruppen sind ausgewogen kombiniert." : "Mindestens ein Baustein oder Brennwertanteil ist noch unausgewogen."}`,
};

export const zellzyklus: LabDef = {
  title: "Zellzyklus, Chromatiden und Karyogramm",
  prompt: "Durchlaufe die Zellzyklus-Phasen und prüfe die Wirkung von Colchicin auf Spindelfasern und Karyogramm.",
  init: () => ({ phase: "g1", colchicin: "aus" }),
  controls: () => [
    choice("phase", "Phase", [["g1", "G₁-Phase"], ["s", "nach S-Phase"], ["meta", "Metaphase"], ["ana", "Anaphase"]]),
    choice("colchicin", "Spindelhemmer (Colchicin)", [["aus", "aus"], ["an", "an"]]),
  ],
  goals: (state) => [
    { text: "Verdopple die DNA in der S-Phase auf 2-Chromatid-Chromosomen.", met: state.phase === "s" },
    { text: "Trenne die Schwesterchromatiden ungehindert in der Anaphase.", met: state.phase === "ana" && state.colchicin === "aus" },
    { text: "Reiche Metaphase-Chromosomen mit Colchicin fürs Karyogramm an.", met: state.phase === "meta" && state.colchicin === "an" },
  ],
  draw: (state) => {
    const dna = state.phase === "g1" ? 50 : state.phase === "ana" && state.colchicin === "aus" ? 50 : 100;
    const cond = state.phase === "meta" || state.phase === "ana" ? 94 : state.phase === "s" ? 30 : 14;
    const karyo = state.phase === "meta" ? (state.colchicin === "an" ? 96 : 62) : 12;
    return svg("zellzyklus", "Chromosomenzustand", `${String(state.phase).toUpperCase()} · Spindelhemmer ${state.colchicin}.`, [
      ["relativer DNA-Gehalt je Satz", dna, "var(--f-blue)"],
      ["Chromosomen-Kondensation", cond, "var(--f-purple)"],
      ["Eignung fürs Karyogramm", karyo, "var(--f-amber)"],
    ]);
  },
  readout: (state) =>
    `${state.phase === "g1" ? "In der G₁-Phase liegen 46 Ein-Chromatid-Chromosomen als lockeres Chromatin vor." : state.phase === "s" ? "Nach der S-Phase trägt jedes der 46 Chromosomen zwei identische Schwesterchromatiden." : state.phase === "meta" ? `In der Metaphase sind Zwei-Chromatid-Chromosomen maximal verdichtet${state.colchicin === "an" ? " und werden durch Colchicin gezielt fürs Karyogramm gestoppt." : "."}` : state.colchicin === "an" ? "Mit Colchicin fehlen die Spindelfasern – die Anaphase bleibt blockiert." : "In der Anaphase wandern 46 Ein-Chromatid-Chromosomen zu jedem Pol."}`,
};

export const replikation: LabDef = {
  title: "Meselson-Stahl-Versuch (¹⁵N / ¹⁴N)",
  prompt: "Wechsle die Generationenzahl nach Übertragung in leichtes ¹⁴N-Medium und vergleiche semikonservatives gegen konservatives Modell.",
  init: () => ({ generation: 0, mechanismus: "semikonservativ" }),
  controls: () => [
    range("generation", "Generation in ¹⁴N", 0, 3, 1, (v) => `Gen ${fmtDe(v)}`),
    choice("mechanismus", "Replikationsmodell", [["semikonservativ", "semikonservativ"], ["konservativ", "konservativ"]]),
  ],
  goals: (state) => [
    { text: "Finde in Gen 1 genau 100 % Hybridbande (semikonservativ).", met: result(state, "generation", 0) === 1 && state.mechanismus === "semikonservativ" },
    { text: "Vergleiche Generation 2 zwischen beiden Modellen.", met: result(state, "generation", 0) === 2 },
    { text: "Miss in Generation 3 den Anteil 25 % Hybrid / 75 % leicht.", met: result(state, "generation", 0) === 3 && state.mechanismus === "semikonservativ" },
  ],
  draw: (state) => {
    const gen = result(state, "generation", 0);
    let heavy = 0;
    let hybrid = 0;
    let light = 0;
    if (gen === 0) {
      heavy = 100;
    } else if (state.mechanismus === "semikonservativ") {
      hybrid = 100 / 2 ** (gen - 1);
      light = 100 - hybrid;
    } else {
      heavy = 100 / 2 ** gen;
      light = 100 - heavy;
    }
    return svg("replikation", "DNA-Dichtebanden", `Generation ${gen} im ${state.mechanismus}en Modell.`, [
      ["schwere DNA (¹⁵N/¹⁵N)", heavy, "var(--f-purple)"],
      ["Hybrid-DNA (¹⁵N/¹⁴N)", hybrid, "var(--f-amber)"],
      ["leichte DNA (¹⁴N/¹⁴N)", light, "var(--f-blue)"],
    ]);
  },
  readout: (state) =>
    `In Generation ${state.generation} (${state.mechanismus}): ${state.generation === 0 ? "100 % schwere Ausgangs-DNA." : state.mechanismus === "semikonservativ" ? "Jeder Doppelstrang behält einen alten Einzelstrang; rein schwere DNA verschwindet sofort." : "Das konservative Modell sagt bereits in Gen 1 je 50 % schwere und leichte DNA ohne Hybridbande voraus."}`,
};

export const immunantwort: LabDef = {
  title: "Aktive und passive Immunisierung",
  prompt: "Wähle Immunisierung und Tage seit Exposition. Vergleiche Sofortschutz, eigene Antikörper und Gedächtnis.",
  init: () => ({ form: "keine", tage: 1 }),
  controls: () => [
    choice("form", "Immunisierung", [["keine", "keine"], ["aktiv", "aktiv"], ["passiv", "passiv"], ["kombiniert", "kombiniert"]]),
    range("tage", "Tage seit Exposition", 1, 28, 3, (v) => `${fmtDe(v)} d`),
  ],
  goals: (state) => [
    { text: "Erzeuge mit aktiver Immunisierung eigenes Gedächtnis.", met: state.form === "aktiv" && result(state, "tage", 1) >= 10 },
    { text: "Nutze passive Antikörper für Sofortschutz.", met: state.form === "passiv" || state.form === "kombiniert" },
    { text: "Vergleiche den Schutzverlauf nach 28 Tagen.", met: result(state, "tage", 1) >= 28 },
  ],
  draw: (state) => {
    const days = result(state, "tage", 1);
    const active = state.form === "aktiv" || state.form === "kombiniert";
    const passive = state.form === "passiv" || state.form === "kombiniert";
    const own = active ? Math.min(92, days * 7) : 0;
    const donated = passive ? Math.max(8, 95 - days * 3) : 0;
    return svg("immunantwort", "Spezifischer Antikörperschutz", `Zeitpunkt: Tag ${days}.`, [
      ["eigene Antikörper", own, "var(--f-green)"],
      ["zugeführte Antikörper", donated, "var(--f-blue)"],
      ["Gedächtnis", active ? Math.min(100, days * 8) : 0, "var(--f-amber)"],
    ]);
  },
  readout: (state) =>
    `${state.form === "keine" ? "Ohne Immunisierung startet noch keine gezielte Abwehr." : state.form === "aktiv" ? "Die aktive Impfung braucht Anlaufzeit und bildet eigene Gedächtniszellen." : state.form === "passiv" ? "Fremde Antikörper wirken sofort, bauen sich aber ohne Gedächtnis ab." : "Simultanimpfung verbindet Sofortschutz mit langfristigem Gedächtnis."} Stand: Tag ${state.tage}.`,
};

export const blutgruppen: LabDef = {
  title: "AB0- und Rhesus-Transfusionstest",
  prompt: "Kombiniere Spender-Erythrocyten mit dem Empfängerblut und prüfe das Rhesus-Merkmal auf mögliche Agglutination.",
  init: () => ({ empfaenger: "A", spender: "A", rhesus: "kompatibel" }),
  controls: () => [
    choice("empfaenger", "Empfänger-Blutgruppe", [["A", "A"], ["B", "B"], ["AB", "AB"], ["0", "0"]]),
    choice("spender", "Spender-Erythrocyten", [["A", "A"], ["B", "B"], ["AB", "AB"], ["0", "0"]]),
    choice("rhesus", "Rhesus-Abgleich", [["kompatibel", "verträglich"], ["unvertraeglich", "Rh+ in Rh− (sensib.)"]]),
  ],
  goals: (state) => [
    { text: "Teste Gruppe 0 als AB0-Universalspender bei Empfänger A oder B.", met: state.spender === "0" && (state.empfaenger === "A" || state.empfaenger === "B") },
    { text: "Löse eine AB0-Agglutination durch passende Plasma-Antikörper aus.", met: (state.spender === "A" && (state.empfaenger === "B" || state.empfaenger === "0")) || (state.spender === "B" && (state.empfaenger === "A" || state.empfaenger === "0")) || (state.spender === "AB" && state.empfaenger !== "AB") },
    { text: "Prüfe das Risiko bei Rhesus-Unverträglichkeit.", met: state.rhesus === "unvertraeglich" },
  ],
  draw: (state) => {
    const ab0Clash =
      (state.spender === "A" && (state.empfaenger === "B" || state.empfaenger === "0")) ||
      (state.spender === "B" && (state.empfaenger === "A" || state.empfaenger === "0")) ||
      (state.spender === "AB" && state.empfaenger !== "AB");
    const risk = ab0Clash || state.rhesus === "unvertraeglich" ? 96 : 4;
    return svg("blutgruppen", "Kreuzprobe Erythrocytenkonzentrat", `Spender ${state.spender} → Empfänger ${state.empfaenger} · Rhesus ${state.rhesus}.`, [
      ["Verträglichkeit", 100 - risk, "var(--f-green)"],
      ["Agglutinationsrisiko", risk, "var(--f-red)"],
    ]);
  },
  readout: (state) =>
    `Spender ${state.spender} auf Empfänger ${state.empfaenger} (${state.rhesus}): ${state.spender === "AB" && state.empfaenger !== "AB" ? "AB-Erythrocyten tragen A und B und werden verklumpt." : (state.spender === "A" && (state.empfaenger === "B" || state.empfaenger === "0")) || (state.spender === "B" && (state.empfaenger === "A" || state.empfaenger === "0")) ? "Im Empfängerplasma vorhandene Antikörper verklumpen die Spenderzellen sofort." : state.rhesus === "unvertraeglich" ? "Sensibilisierte Rhesus-Antikörper greifen Rh-positive Zellen an." : "Keine Unverträglichkeit – die Transfusion ist verträglich."}`,
};

export const biostatistik: LabDef = {
  title: "Verdünnungsreihe und Biostatistik",
  prompt: "Wähle Verdünnungsstufe, Pipettiergenauigkeit und Zahl der Parallelplatten. Prüfe Zählbarkeit und Aussagekraft.",
  init: () => ({ verduennung: "2", streuung: "hoch", parallelen: 1 }),
  controls: () => [
    choice("verduennung", "Verdünnung", [["2", "10⁻²"], ["4", "10⁻⁴"], ["6", "10⁻⁶"]]),
    choice("streuung", "Pipettierstreuung", [["hoch", "hoch (± 35 %)"], ["gering", "gering (± 5 %)"]]),
    range("parallelen", "Parallelplatten", 1, 6, 1, (v) => fmtDe(v)),
  ],
  goals: (state) => [
    { text: "Triff mit 10⁻⁴ das zählbare Fenster (30–300 KBE).", met: state.verduennung === "4" },
    { text: "Reduziere die Pipettierstreuung auf gering.", met: state.streuung === "gering" },
    { text: "Sichere den Mittelwert mit mindestens drei Parallelen ab.", met: result(state, "parallelen", 1) >= 3 },
  ],
  draw: (state) => {
    const countable = state.verduennung === "4" ? 95 : state.verduennung === "2" ? 18 : 22;
    const prec = state.streuung === "gering" ? 92 : 34;
    const par = result(state, "parallelen", 1);
    const power = Math.min(100, Math.round(countable * 0.4 + prec * 0.35 + par * 5));
    const pot = state.verduennung === "2" ? "10⁻²" : state.verduennung === "4" ? "10⁻⁴" : "10⁻⁶";
    return svg("biostatistik", "Quantitative Auszählung", `Verdünnung ${pot} · Streuung ${state.streuung} · n = ${par}.`, [
      ["Zählbarkeit (30–300 KBE)", countable, "var(--f-teal)"],
      ["Messpräzision", prec, "var(--f-blue)"],
      ["Statistische Aussagekraft", power, "var(--f-green)"],
    ]);
  },
  readout: (state) => {
    const pot = state.verduennung === "2" ? "10⁻²" : state.verduennung === "4" ? "10⁻⁴" : "10⁻⁶";
    return `Bei Verdünnung ${pot} (${state.verduennung === "4" ? "gut zählbare Einzelkolonien" : state.verduennung === "2" ? "zu dichter Rasen" : "zu wenige Kolonien"}), ${state.streuung}er Streuung und ${state.parallelen} Platte(n) ist die Standardabweichung ${state.streuung === "gering" && result(state, "parallelen", 1) >= 3 ? "klein und der Mittelwert gut belastbar" : "noch unsicher"}.`;
  },
};

export const fotosynthese: LabDef = {
  title: "Außenfaktoren am Elodea-Versuch",
  prompt: "Steuere Lichtintensität, CO₂-Gehalt (NaHCO₃) und Temperatur. Entdecke Minimumgesetz und Temperaturoptimum.",
  init: () => ({ licht: 10, co2: 0, temperatur: "10" }),
  controls: () => [
    choice("licht", "Lichtintensität", [["10", "10 % (fern)"], ["50", "50 % (mittel)"], ["100", "100 % (nah)"]]),
    choice("co2", "CO₂ (NaHCO₃)", [["0", "0 % (abgekocht)"], ["50", "50 %"], ["100", "100 %"]]),
    choice("temperatur", "Temperatur", [["10", "10 °C"], ["28", "28 °C"], ["50", "50 °C"]]),
  ],
  goals: (state) => [
    { text: "Zeige hohe Sauerstoffbildung bei 100 % Licht, CO₂ ≥ 50 % und 28 °C.", met: state.licht === "100" && Number(state.co2) >= 50 && state.temperatur === "28" },
    { text: "Erkenne das Minimumgesetz bei 100 % Licht ohne CO₂.", met: state.licht === "100" && state.co2 === "0" },
    { text: "Beobachte die Hitzedenaturierung bei 50 °C.", met: state.temperatur === "50" },
  ],
  draw: (state) => {
    const l = Number(state.licht);
    const c = Number(state.co2);
    const tFactor = state.temperatur === "28" ? 1 : state.temperatur === "10" ? 0.42 : 0.05;
    const rate = Math.min(98, Math.min(l, c) * tFactor);
    return svg("fotosynthese", "Elodea Sauerstoff-Bläschenrate", `Licht ${l} % · CO₂ ${c} % · ${state.temperatur} °C.`, [
      ["Lichtangebot", l, "var(--f-amber)"],
      ["CO₂-Versorgung", c, "var(--f-blue)"],
      ["O₂-Blasenrate", rate, "var(--f-green)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.licht} % Licht, ${state.co2} % CO₂ und ${state.temperatur} °C ${state.temperatur === "50" ? "bricht die Rate durch Enzymdenaturierung ein" : state.co2 === "0" ? "begrenzt fehlendes Kohlenstoffdioxid die Fotosynthese trotz Licht" : state.licht === "100" && state.temperatur === "28" ? "arbeitet Elodea nahe am Optimum" : "bremst der knappste oder kühlste Faktor die Bläschenzahl"}.`,
};

export const absorption: LabDef = {
  title: "Fotometrie der Blattfarbstoffe",
  prompt: "Stelle die Wellenlänge am Fotometer ein und vergleiche Gesamtextrakt mit reinem Carotin. Suche Maxima und Grünlücke.",
  init: () => ({ wellenlange: "720", farbstoff: "rohextrakt" }),
  controls: () => [
    choice("wellenlange", "Wellenlänge", [["450", "450 nm (Blau)"], ["540", "540 nm (Grün)"], ["660", "660 nm (Rot)"], ["720", "720 nm (Rand)"]]),
    choice("farbstoff", "Farbstoffprobe", [["rohextrakt", "Blattextrakt"], ["carotin", "Carotin (rein)"]]),
  ],
  goals: (state) => [
    { text: "Finde das Blau-Absorptionsmaximum bei 450 nm.", met: state.wellenlange === "450" },
    { text: "Belege die Grünlücke im Blattextrakt bei 540 nm.", met: state.wellenlange === "540" && state.farbstoff === "rohextrakt" },
    { text: "Untersuche die Rot-Absorption bei 660 nm.", met: state.wellenlange === "660" },
  ],
  draw: (state) => {
    const wl = state.wellenlange;
    const isExtract = state.farbstoff === "rohextrakt";
    const abs =
      wl === "450" ? (isExtract ? 92 : 84) : wl === "540" ? 14 : wl === "660" ? (isExtract ? 86 : 6) : 3;
    const refl = 100 - abs;
    const rotWeight = wl === "660" && isExtract ? 86 : wl === "450" ? (isExtract ? 90 : 52) : 12;
    return svg("absorption", "Lichtabsorption im Fotometer", `${state.farbstoff === "rohextrakt" ? "Chlorophyll a/b + Carotinoide" : "nur Carotin"} bei ${wl} nm.`, [
      ["Lichtabsorption", abs, "var(--f-green)"],
      ["Reflexion / Durchlass", refl, "var(--f-blue)"],
      ["Antrieb Fotosynthese", rotWeight, "var(--f-amber)"],
    ]);
  },
  readout: (state) => {
    const isExtract = state.farbstoff === "rohextrakt";
    if (state.wellenlange === "540") {
      return isExtract
        ? "Bei 540 nm liegt die Grünlücke des Blattextrakts: grünes Licht wird überwiegend zurückgeworfen, deshalb erscheinen Blätter grün."
        : "Bei 540 nm nimmt reines Carotin kaum grünes Licht auf; zusammen mit dem durchgelassenen roten Bereich entsteht seine gelb-orange Farbe.";
    }
    if (state.wellenlange === "450") {
      return isExtract
        ? "Bei 450 nm absorbieren im Blattextrakt sowohl Chlorophylle als auch Carotinoide stark blaues Licht."
        : "Bei 450 nm zeigt reines Carotin sein starkes Absorptionsmaximum im blauen Lichtbereich (Chlorophyll ist in dieser Probe nicht enthalten).";
    }
    if (state.wellenlange === "660") {
      return isExtract
        ? "Bei 660 nm absorbiert Chlorophyll stark im Roten, während reines Carotin hier kaum aufnimmt."
        : "Bei 660 nm nimmt reines Carotin rotes Licht kaum auf.";
    }
    return "Bei 720 nm fällt die Absorption am langwelligen Rand fast auf null ab.";
  },
};

export const saprobien: LabDef = {
  title: "Gewässergüte und Schadstofftest",
  prompt: "Steuere organische Gewässerbelastung, Schadstoffkonzentration und Samenanzahl. Prüfe Bioindikatoren und statistische Aussagekraft.",
  init: () => ({ abwasser: "gering", schadstoff: "0", samen: 5 }),
  controls: () => [
    choice("abwasser", "Abwassereintrag", [["gering", "gering (Klasse I–II)"], ["hoch", "hoch (Klasse III–IV)"]]),
    choice("schadstoff", "Tensid-Konzentration", [["0", "0 % (Kontrolle)"], ["2", "2 % Tensid"]]),
    range("samen", "Kressesamen je Schale", 5, 30, 5, (v) => fmtDe(v)),
  ],
  goals: (state) => [
    { text: "Beobachte den Wechsel zu Tubifex bei starker Gewässerbelastung.", met: state.abwasser === "hoch" },
    { text: "Untersuche die Keimschädigung durch 2 % Tensid.", met: state.schadstoff === "2" },
    { text: "Sichere das Ergebnis statistisch mit 30 Samen ab.", met: result(state, "samen", 5) >= 30 },
  ],
  draw: (state) => {
    const qual = state.abwasser === "gering" ? 90 : 22;
    const vital = state.schadstoff === "0" ? 94 : 18;
    const stat = Math.min(100, result(state, "samen", 5) * 3.2);
    return svg("saprobien", "Umweltfaktoren & Bioindikation", `Abwasser ${state.abwasser} · ${state.schadstoff} % Tensid · n = ${state.samen} Samen.`, [
      ["Gewässergüte (O₂-Bedarf)", qual, "var(--f-blue)"],
      ["Keim-Vitalität", vital, "var(--f-green)"],
      ["Statistische Sicherheit", stat, "var(--f-amber)"],
    ]);
  },
  readout: (state) =>
    `${state.abwasser === "gering" ? "Sauerstoffliebende Steinfliegenlarven zeigen ein unbelastetes Gewässer an." : "Sauerstoffzehrung verdrängt empfindliche Arten; Schlammröhrenwürmer dominieren."} ${state.schadstoff === "2" ? "2 % Tensid schädigen Wurzelmembranen massiv" : "Die Wasserkontrolle keimt ungestört"} (Stichprobe n = ${state.samen}).`,
};
