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

export const versuch: LabDef = {
  title: "Versuchsplan mit Variablenkontrolle",
  prompt: "Verändere Temperatur, Zuckerzugabe und Wiederholungen. Beobachte, ob aus den Einstellungen ein fairer Test wird.",
  init: () => ({ temperatur: "20", zucker: "nein", wiederholungen: 1 }),
  controls: () => [
    choice("temperatur", "Temperatur", [["20", "20 °C"], ["37", "37 °C"], ["65", "65 °C"]]),
    choice("zucker", "Zucker im Ansatz", [["nein", "ohne Zucker"], ["ja", "mit Zucker"]]),
    range("wiederholungen", "Wiederholungen", 1, 4, 1, (value) => fmtDe(value)),
  ],
  goals: (state) => [
    { text: "Teste das Enzymoptimum bei 37 °C.", met: state.temperatur === "37" },
    { text: "Nutze einen zuckerhaltigen Test und vergleiche ihn mit einem Kontrollansatz.", met: state.zucker === "ja" },
    { text: "Sichere die Messung mit mindestens drei Wiederholungen ab.", met: result(state, "wiederholungen", 1) >= 3 },
  ],
  draw: (state) => {
    const gas = state.zucker === "nein" ? 1 : state.temperatur === "37" ? 86 : state.temperatur === "20" ? 34 : 2;
    return svg("versuch", "Backhefe und Variable", "Nur Zucker, Temperatur und Wiederholung ändern sich; Hefemenge und Zeit bleiben fest.", [
      ["Gasbildung", gas, "var(--f-teal)"],
      ["Planungsqualität", (state.temperatur === "37" ? 25 : 10) + (state.zucker === "ja" ? 30 : 0) + result(state, "wiederholungen", 1) * 10, "var(--f-amber)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.temperatur} °C und ${state.zucker === "ja" ? "Zucker" : "ohne Zucker"} erzeugt das Modell ${state.zucker === "ja" && state.temperatur === "37" ? "viel" : "wenig"} Gas; ${state.wiederholungen} Wiederholung(en) erhöhen die Aussagekraft.`,
};

export const enzyme: LabDef = {
  title: "Enzymaktivität in Abhängigkeit von Außenfaktoren",
  prompt: "Verändere Temperatur, pH-Wert und Substratkonzentration. Finde Optimum, Sättigung und Denaturierung.",
  init: () => ({ temperatur: "20", ph: "5", substrat: 20 }),
  controls: () => [
    choice("temperatur", "Temperatur", [["20", "20 °C"], ["37", "37 °C"], ["70", "70 °C"]]),
    choice("ph", "pH-Wert", [["5", "pH 5"], ["7", "pH 7"], ["9", "pH 9"]]),
    range("substrat", "Substratkonzentration", 20, 100, 20, (value) => `${fmtDe(value)} %`),
  ],
  goals: (state) => {
    const substrate = result(state, "substrat", 20);
    return [
      { text: "Finde das Temperatur- und pH-Optimum.", met: state.temperatur === "37" && state.ph === "7" },
      { text: "Erreiche die Substratsättigung bei 80 % oder mehr.", met: substrate >= 80 },
      { text: "Zeige die Proteindenaturierung bei 70 °C.", met: state.temperatur === "70" },
    ];
  },
  draw: (state) => {
    const substrate = result(state, "substrat", 20);
    const temperature = state.temperatur === "37" ? 1 : state.temperatur === "20" ? 0.55 : 0.04;
    const ph = state.ph === "7" ? 1 : state.ph === "5" ? 0.62 : 0.38;
    const rate = Math.min(96, substrate * temperature * ph);
    return svg("enzyme", "Reaktionsgeschwindigkeit", `Modellrate bei ${state.temperatur} °C, pH ${state.ph} und ${substrate} % Substrat.`, [
      ["Substratbindungsrate", rate, "var(--f-green)"],
      ["Intakte aktive Zentren", state.temperatur === "70" ? 8 : ph * 85, "var(--f-blue)"],
    ]);
  },
  readout: (state) =>
    `Das Enzym erreicht bei ${state.temperatur} °C und pH ${state.ph} ${state.temperatur === "70" ? "keine hohe Aktivität, weil die Proteinstruktur zerstört wird" : state.temperatur === "37" && state.ph === "7" ? "sein Modelloptimum" : "nur eine Teilaktivität"}. Mehr Substrat kann ab Sättigung nicht weiter beschleunigen.`,
};

export const mikrobiom: LabDef = {
  title: "Biozönose des menschlichen Körpers",
  prompt: "Verändere Antibiotikaeinsatz, Hygiene und Ernährung. Beobachte empfindliche, resistente und hilfreiche Populationen.",
  init: () => ({ antibiotikum: "keines", hygiene: "punktuell", fasern: "wenig" }),
  controls: () => [
    choice("antibiotikum", "Antibiotikagebrauch", [["keines", "keines"], ["gezielt", "gezielt"], ["breit", "breit"]]),
    choice("hygiene", "Hygiene", [["punktuell", "punktuell"], ["dauernd", "Dauerdesinfektion"]]),
    choice("fasern", "Ballaststoffe", [["wenig", "wenig"], ["mehr", "mehr"]]),
  ],
  goals: (state) => [
    { text: "Erkenne den Selektionsvorteil resistenter Keime beim breiten Einsatz.", met: state.antibiotikum === "breit" },
    { text: "Stärke hilfreiche Darmbakterien mit mehr Ballaststoffen.", met: state.fasern === "mehr" },
    { text: "Beobachte die Störung durch dauerhafte aggressive Hygiene.", met: state.hygiene === "dauernd" },
  ],
  draw: (state) => {
    const helpful = state.antibiotikum === "breit" ? 22 : state.antibiotikum === "gezielt" ? 48 : 72;
    const resistant = state.antibiotikum === "breit" ? 78 : 28;
    const surface = state.hygiene === "dauernd" ? 25 : 75;
    return svg("mikrobiom", "Mikrobiom-Modell", "Relative Häufigkeiten zeigen Auswahl, nicht die absolute Krankheitswahrscheinlichkeit.", [
      ["hilfreiche Populationen", Math.min(100, helpful + (state.fasern === "mehr" ? 15 : 0)), "var(--f-green)"],
      ["resistente Varianten", resistant, "var(--f-red)"],
      ["Schutz durch Hautflora", surface + (state.fasern === "mehr" ? 3 : 0), "var(--f-blue)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.antibiotikum === "keines" ? "keinem" : state.antibiotikum === "breit" ? "breitem" : "gezieltem"} Antibiotikaeinsatz, ${state.hygiene === "dauernd" ? "dauernder Desinfektion" : "punktueller Hygiene"} und ${state.fasern} Ballaststoffen verschieben sich empfindliche, hilfreiche und resistente Anteile unterschiedlich.`,
};

export const immunisierung: LabDef = {
  title: "Aktive und passive Immunisierung",
  prompt: "Wähle Immunisierung und Zeit nach Exposition. Vergleiche Sofortschutz, eigener Abwehr und Gedächtnisbildung.",
  init: () => ({ form: "keine", tage: 1 }),
  controls: () => [
    choice("form", "Immunisierung", [["keine", "keine"], ["aktiv", "aktiv"], ["passiv", "passiv"], ["kombiniert", "kombiniert"]]),
    range("tage", "Tage seit Exposition", 1, 28, 3, (value) => `${fmtDe(value)} d`),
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
    return svg("immunisierung", "Spezifischer Antikörperschutz", `Zeitpunkt: Tag ${days}.`, [
      ["eigene Antikörper", own, "var(--f-green)"],
      ["zugeführte Antikörper", donated, "var(--f-blue)"],
      ["Gedächtnis", active ? Math.min(100, days * 8) : 0, "var(--f-amber)"],
    ]);
  },
  readout: (state) =>
    `${state.form === "keine" ? "Ohne Immunisierung entsteht kein modellierter Schutz." : state.form === "aktiv" ? "Die eigene aktive Antwort braucht Zeit und baut Gedächtnis auf." : state.form === "passiv" ? "Fertige Antikörper wirken sofort, verschwinden aber wieder." : "Kombination gibt Sofortschutz und baut zugleich eigenes Gedächtnis auf."} Tag ${state.tage} zeigt den zeitlichen Verlauf.`,
};

export const ernaehrung: LabDef = {
  title: "Nährstoffbilanz einer Mahlzeit",
  prompt: "Verändere Kohlenhydrate, Proteine und Fette. Finde eine ausgewogene Mahlzeit statt eines einseitigen Energieüberschusses.",
  init: () => ({ kohlenhydrate: 30, protein: 10, fett: 10 }),
  controls: () => [
    range("kohlenhydrate", "Kohlenhydrate", 0, 80, 10, (value) => `${fmtDe(value)} g`),
    range("protein", "Protein", 0, 60, 10, (value) => `${fmtDe(value)} g`),
    range("fett", "Fett", 0, 60, 10, (value) => `${fmtDe(value)} g`),
  ],
  goals: (state) => [
    { text: "Stelle 50 g oder mehr Kohlenhydrate als Hauptenergiequelle bereit.", met: result(state, "kohlenhydrate", 30) >= 50 },
    { text: "Plane 20 g oder mehr Protein für Baustoffbedarf.", met: result(state, "protein", 10) >= 20 },
    { text: "Erreiche mit 20–30 g Fett eine ausgewogene Fettmenge.", met: result(state, "fett", 10) >= 20 && result(state, "fett", 10) <= 30 },
  ],
  draw: (state) => {
    const carbs = result(state, "kohlenhydrate", 30);
    const protein = result(state, "protein", 10);
    const fat = result(state, "fett", 10);
    const total = carbs * 17 + protein * 17 + fat * 37;
    return svg("ernaehrung", "Modellmahlzeit", `${fmtDe(total)} kJ nach den vereinfachten Richtwerten 17 / 17 / 37 kJ je Gramm.`, [
      ["Kohlenhydrate", Math.min(100, carbs / 0.8), "var(--f-amber)"],
      ["Protein", Math.min(100, protein / 0.6), "var(--f-blue)"],
      ["Fett", Math.min(100, fat / 0.6), "var(--f-purple)"],
    ]);
  },
  readout: (state) =>
    `Die Mahlzeit enthält ${state.kohlenhydrate} g Kohlenhydrate, ${state.protein} g Protein und ${state.fett} g Fett. ${result(state, "protein", 10) >= 20 && result(state, "fett", 10) >= 20 && result(state, "fett", 10) <= 30 ? "Die Stoffvielfalt ist ausgewogener als eine reine Zuckermahlzeit." : "Mindestens eine Stoffgruppe fehlt oder ist stark einseitig."}`,
};

export const verdauung: LabDef = {
  title: "Verdauungsstationen und Enzyme",
  prompt: "Wähle einen Verdauungsraum und einen Nährstoff. Prüfe, wo Bewegung, Säure oder Enzyme zusammenwirken.",
  init: () => ({ raum: "mund", stoff: "protein" }),
  controls: () => [
    choice("raum", "Verdauungsraum", [["mund", "Mund"], ["magen", "Magen"], ["duenndarm", "Dünndarm"]]),
    choice("stoff", "Nährstoff", [["staerke", "Stärke"], ["protein", "Protein"], ["fett", "Fett"]]),
  ],
  goals: (state) => [
    { text: "Beginne die Stärkespaltung im Mund.", met: state.raum === "mund" && state.stoff === "staerke" },
    { text: "Untersuche Proteindenaturierung und Abbau im Magen.", met: state.raum === "magen" && state.stoff === "protein" },
    { text: "Spalte im Dünndarm alle Makronährstoffgruppen weiter.", met: state.raum === "duenndarm" },
  ],
  draw: (state) => {
    const room = state.raum === "mund" ? 25 : state.raum === "magen" ? 55 : 92;
    const match = (state.raum === "mund" && state.stoff === "staerke") || (state.raum === "magen" && state.stoff === "protein") || state.raum === "duenndarm";
    return svg("verdauung", "Verdauungsschritte", `${state.raum} · ${state.stoff}.`, [
      ["mechanischer Transport", state.raum === "magen" ? 75 : 58, "var(--f-amber)"],
      ["chemischer Abbau", match ? room : 22, "var(--f-green)"],
      ["Resorptionsbereitschaft", state.raum === "duenndarm" && match ? 92 : 12, "var(--f-blue)"],
    ]);
  },
  readout: (state) =>
    `${state.raum === "mund" ? "Im Mund" : state.raum === "magen" ? "Im sauren Magen" : "Im Dünndarm"} wird ${state.stoff} ${state.raum === "duenndarm" || (state.raum === "mund" && state.stoff === "staerke") || (state.raum === "magen" && state.stoff === "protein") ? "wirksam verarbeitet" : "nur begrenzt spezifisch gespalten"}. Resorption folgt erst bei kleinen Teilchen.`,
};

export const gasaustausch: LabDef = {
  title: "Diffusion an der Alveolarmembran",
  prompt: "Verändere Oberfläche, Konzentrationsgefälle und Dicke der Membran. Prüfe die drei Faktoren des Diffusionsmodells.",
  init: () => ({ flaeche: 45, gefaelle: 20, dicke: 3 }),
  controls: () => [
    range("flaeche", "Austauschfläche", 45, 100, 5, (value) => `${fmtDe(value)} %`),
    range("gefaelle", "Konzentrationsgefälle", 20, 100, 10, (value) => `${fmtDe(value)} %`),
    range("dicke", "Membrandicke", 1, 5, 1, (value) => `${fmtDe(value)} µm`),
  ],
  goals: (state) => [
    { text: "Vergrößere die Fläche auf 85 % oder mehr.", met: result(state, "flaeche", 45) >= 85 },
    { text: "Erhöhe das Konzentrationsgefälle auf 80 % oder mehr.", met: result(state, "gefaelle", 20) >= 80 },
    { text: "Verkürze die Diffusionsstrecke auf 1 µm.", met: result(state, "dicke", 3) === 1 },
  ],
  draw: (state) => {
    const rate = Math.min(
      100,
      (result(state, "flaeche", 45) *
        result(state, "gefaelle", 20)) /
        (result(state, "dicke", 3) * 100),
    );
    return svg("gasaustausch", "Alveolare Diffusion", "Nettofluss steigt mit Fläche und Gefälle, sinkt mit Strecke.", [
      ["Fläche", result(state, "flaeche", 45), "var(--f-green)"],
      ["Konzentrationsgefälle", result(state, "gefaelle", 20), "var(--f-blue)"],
      ["modellierter Nettofluss", rate, "var(--f-teal)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.flaeche} % Fläche, ${state.gefaelle} % Gefälle und ${state.dicke} µm Diffusionsstrecke ist der Nettofluss ${result(state, "dicke", 3) === 1 && result(state, "flaeche", 45) >= 85 && result(state, "gefaelle", 20) >= 80 ? "sehr günstig" : "begrenzt"}.`,
};

export const kreislauf: LabDef = {
  title: "Herzleistung und Sauerstoffversorgung",
  prompt: "Verändere Belastung, Schlagvolumen und Gefäßwiderstand. Prüfe, wie Bluttransport und Sauerstoffbereitstellung zusammenhängen.",
  init: () => ({ intensitaet: 30, volumen: 60, widerstand: 40 }),
  controls: () => [
    range("intensitaet", "Belastung", 30, 100, 10, (value) => `${fmtDe(value)} %`),
    range("volumen", "Schlagvolumen", 60, 110, 10, (value) => `${fmtDe(value)} ml`),
    range("widerstand", "Gefäßwiderstand", 20, 80, 10, (value) => `${fmtDe(value)} %`),
  ],
  goals: (state) => [
    { text: "Erhöhe die Belastung auf 80 % oder mehr.", met: result(state, "intensitaet", 30) >= 80 },
    { text: "Erreiche ein Schlagvolumen von 90 ml.", met: result(state, "volumen", 60) >= 90 },
    { text: "Vergleiche einen hohen Gefäßwiderstand von 70 %.", met: result(state, "widerstand", 40) >= 70 },
  ],
  draw: (state) => {
    const workload = result(state, "intensitaet", 30);
    const volume = result(state, "volumen", 60);
    const resistance = result(state, "widerstand", 40);
    const output = Math.min(100, (volume - 40) + workload * 0.45);
    return svg("kreislauf", "Modellierter Körperkreislauf", "Auswurf und Widerstand verändern Versorgung und Belastung des Herzens.", [
      ["Herzzeitvolumen", output, "var(--f-red)"],
      ["Gewebeversorgung", Math.max(5, output - resistance / 2), "var(--f-blue)"],
      ["Gefäßbelastung", resistance + (workload - 30) * 0.25, "var(--f-amber)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.intensitaet} % Belastung, ${state.volumen} ml Schlagvolumen und ${state.widerstand} % Gefäßwiderstand muss der Kreislauf ${result(state, "widerstand", 40) >= 70 ? "mehr Druck erzeugen und versorgt Gewebe schlechter" : "weniger Widerstand überwinden"}.`,
};

export const atp: LabDef = {
  title: "ATP-Bereitstellung bei Belastung",
  prompt: "Stelle Sauerstoffversorgung, Intensität und Zeit ein. Vergleiche direkte, aerobe und anaerobe Energiebeiträge.",
  init: () => ({ sauerstoff: "mittel", intensitaet: "mittel", dauer: 10 }),
  controls: () => [
    choice("sauerstoff", "Sauerstoffversorgung", [["gering", "gering"], ["mittel", "mittel"], ["hoch", "hoch"]]),
    choice("intensitaet", "Belastungsintensität", [["gering", "gering"], ["mittel", "mittel"], ["hoch", "hoch"]]),
    range("dauer", "Belastungsdauer", 10, 180, 10, (value) => `${fmtDe(value)} s`),
  ],
  goals: (state) => [
    { text: "Erkenne hohe aerobe Ausbeute bei hoher Sauerstoffversorgung.", met: state.sauerstoff === "hoch" && state.intensitaet !== "hoch" },
    { text: "Erzeuge hohen anaeroben Beitrag bei hoher Intensität und wenig Sauerstoff.", met: state.intensitaet === "hoch" && state.sauerstoff === "gering" },
    { text: "Vergleiche eine Belastung von drei Minuten.", met: result(state, "dauer", 10) >= 180 },
  ],
  draw: (state) => {
    const duration = result(state, "dauer", 10);
    const ramp = Math.max(0, Math.min(1, (duration - 10) / 110));
    const oxygen = state.sauerstoff === "hoch" ? 90 : state.sauerstoff === "mittel" ? 55 : 20;
    const intensity = state.intensitaet === "hoch" ? 1.15 : state.intensitaet === "mittel" ? 1 : 0.65;
    const oxygenPenalty = state.sauerstoff === "gering" ? 1.2 : state.sauerstoff === "mittel" ? 1 : 0.75;
    const aerobicRaw = oxygen * (0.18 + ramp * 0.82) * intensity;
    const anaerobicBase =
      state.intensitaet === "hoch" ? 78 : state.intensitaet === "mittel" ? 42 : 18;
    const anaerobicRaw =
      anaerobicBase *
      oxygenPenalty *
      (1 - ramp * (state.sauerstoff === "gering" ? 0.12 : 0.45));
    const directRaw = Math.max(5, 72 - duration * 0.37);
    const total = directRaw + aerobicRaw + anaerobicRaw;
    const normalize = (value: number) => (100 * value) / total;
    const direct = normalize(directRaw);
    const aerobic = normalize(aerobicRaw);
    const anaerobic = normalize(anaerobicRaw);
    return svg("atp", "Energiebeiträge der Muskelzelle", `Zeit: ${duration} s; die Dauer verschiebt den Mix von direktem Vorrat, Aerobie und Anaerobie.`, [
      ["direkter ATP-Anteil", direct, "var(--f-amber)"],
      ["aerobe Ausbeute", aerobic, "var(--f-blue)"],
      ["anaerober Beitrag", anaerobic, "var(--f-red)"],
    ]);
  },
  readout: (state) =>
    `Bei ${state.intensitaet} Intensität und ${state.sauerstoff} Sauerstoffversorgung nach ${state.dauer} s ist ${state.sauerstoff === "gering" && state.intensitaet === "hoch" ? "der anaerobe Weg relativ stark, liefert pro Glucose aber wenig ATP" : state.sauerstoff === "hoch" && state.intensitaet !== "hoch" && result(state, "dauer", 10) >= 120 ? "der aerobe Weg dominant und ergiebig" : "die Energieversorgung gemischt"}. Mit steigender Dauer sinkt der Anteil des direkten Vorrats; Aerobie nimmt zu.`,
};

export const fossilien: LabDef = {
  title: "Fossilbefunde zu Hypothesen verknüpfen",
  prompt: "Wähle Merkmalsart, Datierung und Kontext. Prüfe, wann ein einzelner Fund zur Hypothese und wann mehrere Befunde zur stärkeren Rekonstruktion werden.",
  init: () => ({ befund: "zahn", funde: 1, datierung: "unklar" }),
  controls: () => [
    choice("befund", "Merkmal", [["zahn", "Zahn"], ["becken", "Becken"], ["schädel", "Schädel"]]),
    range("funde", "unabhängige Funde", 1, 4, 1, (value) => fmtDe(value)),
    choice("datierung", "Datierung", [["unklar", "unklar"], ["schicht", "Schicht"], ["lab", "Labor + Schicht"]]),
  ],
  goals: (state) => [
    { text: "Verknüpfe einen Beckenbefund mit dem Hinweis auf zweibeinigen Gang.", met: state.befund === "becken" },
    { text: "Erhöhe die Zahl unabhängiger Funde auf drei.", met: result(state, "funde", 1) >= 3 },
    { text: "Stärke die Rekonstruktion mit Labor- und Schichtdatierung.", met: state.datierung === "lab" },
  ],
  draw: (state) => {
    const evidence = 20 + result(state, "funde", 1) * 12 + (state.datierung === "lab" ? 25 : state.datierung === "schicht" ? 12 : 0);
    return svg("fossilien", "Fossilienmodell", `${state.befund} · ${state.funde} Fund(e) · ${state.datierung}.`, [
      ["Anatomischer Hinweis", state.befund === "becken" ? 70 : 48, "var(--f-purple)"],
      ["Datierungssicherheit", state.datierung === "lab" ? 90 : state.datierung === "schicht" ? 56 : 18, "var(--f-blue)"],
      ["Stärke der Hypothese", Math.min(100, evidence), "var(--f-green)"],
    ]);
  },
  readout: (state) =>
    `${state.funde} unabhängige Fund(e) vom Typ ${state.befund} mit ${state.datierung === "unklar" ? "unklarer Datierung" : state.datierung === "schicht" ? "Schichtdatierung" : "Labor- und Schichtdatierung"} ${result(state, "funde", 1) >= 3 && state.datierung === "lab" ? "stützen eine robuste Rekonstruktion" : "reichen erst für eine vorläufige Hypothese"}.`,
};
