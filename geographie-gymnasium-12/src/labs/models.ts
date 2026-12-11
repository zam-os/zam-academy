import type { LabDef, LabState } from "./core";
import { choice, num, range, readout, str } from "./core";
import { fmtDe } from "../figures/draw";
import { esc } from "../workshop";

interface Metric {
  label: string;
  value: number;
  max: number;
  unit?: string;
}
function bars(values: Metric[]): string {
  return `<div class="lab-bars">${values.map(({ label, value, max, unit = "%" }) =>
    `<div class="lab-metric"><span>${esc(label)}</span><meter min="0" max="${max}" value="${value}" aria-label="${esc(label)}"></meter><output>${fmtDe(value, Number.isInteger(value) ? 0 : 1)} ${esc(unit)}</output></div>`
  ).join("")}</div>`;
}

type Scenario = [id: string, label: string, goal: string, explanation: string, metrics: Metric[]];
function scenarios(
  id: LabDef["id"], title: string, intro: string, note: string,
  initial: Scenario, cases: [Scenario, Scenario, Scenario],
): LabDef {
  const options = [initial, ...cases];
  const state = (scenario: Scenario): LabState => ({ scenario: scenario[0] });
  const goal = ([key, , text]: Scenario) => ({ text, reached: (s: LabState) => s.scenario === key });
  return {
    id, title, intro, note,
    initial: () => state(initial),
    goals: [goal(cases[0]), goal(cases[1]), goal(cases[2])],
    witnesses: [state(cases[0]), state(cases[1]), state(cases[2])],
    render(s) {
      const current = options.find(([key]) => key === s.scenario) ?? initial;
      return choice("scenario", "Vergleichsfall", current[0], options.map(([key, label]) => [key, label])) +
        bars(current[4]) + readout(esc(current[3]));
    },
  };
}

export const kartenebenen: LabDef = {
  id: "kartenebenen", title: "Drei Kartenebenen einer Flussaue",
  intro: "Schalte die Ebenen derselben Modellkarte um und vergleiche, welche Aussage sie stützen.",
  initial: () => ({ layer: "outline" }),
  goals: [
    { text: "Lies die Tiefenlinie im Relief.", reached: (s) => s.layer === "relief" },
    { text: "Finde die Gebäude am Talrand in der Nutzungsebene.", reached: (s) => s.layer === "use" },
    { text: "Vergleiche Nutzung und mögliche Überschwemmung.", reached: (s) => s.layer === "flood" },
  ],
  witnesses: [{ layer: "relief" }, { layer: "use" }, { layer: "flood" }],
  note: "Die Überlagerung ist ein schematisches Geoinformationsmodell. Für einen realen Ort brauchst du u. a. amtliche Gefahrenkarten und konkrete Adressen.",
  render(s) {
    const layer = str(s, "layer");
    const notes: Record<string, string> = {
      outline: "Der blaue Fluss markiert die Talachse. Ergänze eine Ebene.",
      relief: "Die Höhenlinien umschließen höhere Lagen links und rechts. Die Talmitte bleibt tief.",
      use: "Die orangefarbenen Gebäude liegen beidseits der Talmitte. Der Bau weiter rechts liegt höher.",
      flood: "Das blaue Band zeigt eine mögliche Überflutung, die mehrere Gebäude berührt. Prüfe für reale Orte das verwendete Hochwasserszenario.",
    };
    return choice("layer", "Sichtbare Kartenebene", layer, [["outline","Grundkarte"],["relief","Relief"],["use","Nutzung"],["flood","Überlagerung"]]) +
      `<svg class="figure-svg" viewBox="0 0 480 185" role="img" aria-label="${esc(notes[layer])}">
        <rect width="480" height="185" fill="var(--accent-soft)"/>
        ${layer === "relief" ? '<g fill="none" stroke="var(--accent)" stroke-width="2"><path d="M25 0Q153 83 21 185M70 0Q180 80 66 185M417 0Q340 97 430 185M458 0Q382 88 471 185"/><text x="26" y="158" fill="var(--ink)" stroke="none">180 m</text><text x="365" y="151" fill="var(--ink)" stroke="none">160 m</text></g>' : ""}
        ${layer === "flood" ? '<path d="M206 0Q330 58 256 120T225 185" fill="none" stroke="#52b7dc" stroke-opacity=".6" stroke-width="92"/>' : ""}
        <path d="M206 0Q330 58 256 120T225 185" fill="none" stroke="#2186af" stroke-width="12"/>
        ${layer === "use" || layer === "flood" ? '<g fill="#e58e36" stroke="#753708" stroke-width="2"><rect x="215" y="52" width="32" height="18"/><rect x="264" y="104" width="38" height="18"/><rect x="358" y="47" width="38" height="18"/></g>' : ""}
      </svg>` + readout(esc(notes[layer]));
  },
};

export const klimavergleich: LabDef = {
  id: "klimavergleich", title: "Monatswerte im Klimadiagramm",
  intro: "Verschiebe Niederschlag und Temperatur und prüfe das Walter-Lieth-Kriterium.",
  initial: () => ({ rain: 45, temp: 20 }),
  goals: [
    { text: "Erzeuge einen ariden Monat mit über 20 °C.", reached: (s) => num(s,"rain") < 2*num(s,"temp") && num(s,"temp") > 20 },
    { text: "Erzeuge einen kühlen, feuchten Monat mit höchstens 10 °C.", reached: (s) => num(s,"rain") > 2*num(s,"temp") && num(s,"temp") <= 10 },
    { text: "Stelle genau die Schwelle ein.", reached: (s) => num(s,"rain") === 2*num(s,"temp") },
  ],
  witnesses: [{ rain: 20, temp: 25 }, { rain: 35, temp: 9 }, { rain: 40, temp: 20 }],
  note: "Das Kriterium ist eine Annäherung. Es berücksichtigt zum Beispiel Bodenspeicherung und Wind nicht eigens.",
  render(s) {
    const rain = num(s,"rain");
    const temp = num(s,"temp");
    const threshold = 2*temp;
    return range("rain","Monatsniederschlag",rain,0,120,1,`${rain} mm`) +
      range("temp","Monatsmittel der Temperatur",temp,1,35,1,`${temp} °C`) +
      bars([{ label:"Niederschlag", value:rain, max:120,unit:"mm" },{ label:"Vergleichswert 2 · T", value:threshold,max:120,unit:"mm" }]) +
      readout(rain < threshold ? "Der Monat ist arid." : rain === threshold ? "Die beiden Werte sind am Schwellenwert gleich groß." : "Der Niederschlag liegt oberhalb der Ariditätsschwelle.");
  },
};

function reflection(id: "albedo" | "eisalbedo", ice: boolean): LabDef {
  return {
    id,
    title: ice ? "Was offenes Wasser mit der Albedo macht" : "Sonnenstrahlung auf zwei Oberflächen",
    intro: ice ? "Verändere die Eisbedeckung und vergleiche die reflektierte und absorbierte Strahlung." : "Verändere den Anteil heller Oberfläche bei gleicher einfallender Sonnenstrahlung.",
    initial: () => ({ cover: 50 }),
    goals: [
      { text: "Sorge dafür, dass mindestens 50 % der Strahlung reflektiert werden.", reached: (s) => reflected(num(s,"cover")) >= 50 },
      { text: "Sorge dafür, dass mindestens 80 % der Strahlung aufgenommen werden.", reached: (s) => reflected(num(s,"cover")) <= 20 },
      { text: "Stelle exakt 35 % Reflexion ein.", reached: (s) => reflected(num(s,"cover")) === 35 },
    ],
    witnesses: [{ cover: 80 }, { cover: 20 }, { cover: 48 }],
    note: "Modellwerte für zwei idealisierte Flächen. Wolken, Jahreszeit, Sonnenstand und die langwellige Strahlung sind hier ausgeblendet.",
    render(s) {
      const cover = num(s,"cover");
      const bounce = reflected(cover);
      return range("cover",ice ? "Eisbedeckung" : "Anteil heller Oberfläche",cover,0,100,1,`${cover} %`) +
        `<svg class="figure-svg" viewBox="0 0 480 60" role="img" aria-label="${cover} Prozent helle Fläche"><rect width="480" height="60" fill="#287999"/><rect width="${cover*4.8}" height="60" fill="#cfeafa"/></svg>` +
        bars([{ label:"Reflektiert",value:bounce,max:100 },{ label:"Absorbiert",value:100-bounce,max:100 }]) +
        readout(`Von 100 einfallenden Energieeinheiten werden ${bounce} reflektiert. ${100-bounce} werden aufgenommen.`);
    },
  };
}
const reflected = (brightCover: number) => Math.round(6 + .6*brightCover);
export const albedo = reflection("albedo",false);
export const eisalbedo = reflection("eisalbedo",true);

export const monsun = scenarios("monsun","Monsun und Relief",
  "Vergleiche Windrichtung, Feuchtenachschub und Hebung in drei Fällen.",
  "Die Balken sind relative Modellwerte. Die tatsächliche Regenverteilung hängt auch von Wetterlage, Gelände und Ort ab.",
  ["transition","Übergang","", "In der Übergangszeit verschiebt sich die Zone stärkster Hebung.",[]],
  [
    ["summer","Sommer: Luv","Finde hohen Feuchtenachschub und kräftige Hebung.","Sommerliche Südwestströmung nimmt über dem Meer Feuchte auf. Am Luvhang wird sie gehoben.",[{label:"Feuchtenachschub",value:85,max:100},{label:"Hebung",value:90,max:100}]],
    ["lee","Sommer: Lee","Vergleiche die Bedingungen auf der Leeseite.","Im Lee ist die aufsteigende Bewegung schwächer. Luft kann beim Absinken trockener werden.",[{label:"Feuchtenachschub",value:40,max:100},{label:"Hebung",value:15,max:100}]],
    ["winter","Winter","Finde die Saison mit schwachem Feuchtenachschub vom Meer.","Im Winter überwiegt hier trockenere kontinentale Anströmung.",[{label:"Feuchtenachschub",value:16,max:100},{label:"Hebung",value:20,max:100}]],
  ]);

export const enso: LabDef = {
  id:"enso",title:"Pazifik im Schnitt",
  intro:"Wähle die Stärke der Passate. Die helle Linie trennt die warme Deckschicht vom kühleren Tiefenwasser.",
  initial: () => ({ wind:"wechsel" }),
  goals: [
    { text:"Stelle das Normalmuster mit flacherer Thermokline im Osten ein.", reached:(s)=>s.wind==="normal" },
    { text:"Erzeuge schwächere Passate und schwächeren Kaltwasserauftrieb vor Peru.", reached:(s)=>s.wind==="schwach" },
    { text:"Verstärke das normale Gefälle als La-Niña-Muster.", reached:(s)=>s.wind==="stark" },
  ],
  witnesses:[{wind:"normal"},{wind:"schwach"},{wind:"stark"}],
  note:"Schematischer Schnitt durch den äquatorialen Pazifik. Das Modell zeigt keine Messwerte und keinen Verlauf in Echtzeit.",
  render(s) {
    const wind=str(s,"wind");
    const depths: Record<string,[number,number,string]> = {
      wechsel:[120,94,"Übergangszustand mit mäßiger Neigung."],
      normal:[133,77,"Im Osten liegt die Thermokline näher an der Oberfläche als im Westen."],
      schwach:[110,107,"Im Osten reicht die warme Deckschicht tiefer. Weniger kaltes Wasser erreicht die Oberfläche."],
      stark:[149,57,"Das Temperaturgefälle und der kalte Auftrieb im Osten sind stärker ausgeprägt."],
    };
    const [west,east,note]=depths[wind];
    return choice("wind","Passate",wind,[["wechsel","Übergang"],["normal","Normal"],["schwach","Schwächer"],["stark","Stärker"]]) +
      `<svg class="figure-svg" viewBox="0 0 480 202" role="img" aria-label="${esc(note)}"><rect width="480" height="202" fill="#22668d"/><path d="M0 39H480V${east}L0 ${west}Z" fill="#e49353"/><path d="M0 ${west}L480 ${east}" stroke="#fff4dd" stroke-width="3"/><g fill="#fff" font-size="15" font-weight="700"><text x="13" y="23">Westpazifik</text><text x="466" y="23" text-anchor="end">Ostpazifik · Peru</text><text x="18" y="73">warmes Oberflächenwasser</text><text x="18" y="181">kühleres Tiefenwasser</text></g></svg>` + readout(esc(note));
  },
};

export const erosion: LabDef = {
  id:"erosion",title:"Bodendeckung und Oberflächenabfluss",
  intro:"Verändere den Bewuchs und ergänze bei Bedarf Steinlinien quer zum Gefälle.",
  initial:()=>({cover:50,retention:"nein"}),
  goals:[
    {text:"Halte mit dichter Bodenbedeckung mindestens 75 von 100 Einheiten zurück.",reached:(s)=>num(s,"cover")>=70&&infiltration(s)>=75},
    {text:"Lass auf fast kahlem Boden über 65 Einheiten abfließen.",reached:(s)=>num(s,"cover")<=20&&infiltration(s)<35},
    {text:"Halte bei weniger als der Hälfte Bewuchs mit Steinlinien mindestens 55 Einheiten zurück.",reached:(s)=>num(s,"cover")<50&&s.retention==="ja"&&infiltration(s)>=55},
  ],
  witnesses:[{cover:100,retention:"nein"},{cover:10,retention:"nein"},{cover:40,retention:"ja"}],
  note:"Illustrative Wasserbilanz. Eine Geländeprüfung braucht Daten zum Boden, zur Regenintensität, zum Gefälle und zur Wirksamkeit der Barrieren.",
  render(s) {
    const cover=num(s,"cover");
    const retained=infiltration(s);
    return range("cover","Bodenbedeckung",cover,0,100,5,`${cover} %`) +
      choice("retention","Steinlinien",str(s,"retention"),[["nein","Ohne"],["ja","Quer zum Gefälle"]]) +
      bars([{label:"Rückhalt und Versickerung",value:retained,max:100},{label:"Oberflächenabfluss",value:100-retained,max:100}]) +
      readout(`${100-retained} von 100 Einheiten fließen oberflächlich ab.`);
  },
};
function infiltration(s: LabState): number {
  return Math.min(95,Math.round(20+.6*num(s,"cover")+(s.retention==="ja"?15:0)));
}

export const wasserbilanz: LabDef = {
  id:"wasserbilanz",title:"Gesamtentnahme beim Bewässern",
  intro:"Kombiniere Flächenzahl und Bedarf pro Fläche. Vergleiche die Entnahme mit der verfügbaren Wassermenge.",
  initial:()=>({area:2,water:65}),
  goals:[
    {text:"Unterschreite das Angebot von 150 Einheiten mit drei Flächen.",reached:(s)=>num(s,"area")===3&&demand(s)<150},
    {text:"Überschreite das Angebot trotz eines Bedarfs von höchstens 50 Einheiten je Fläche.",reached:(s)=>num(s,"water")<=50&&demand(s)>150},
    {text:"Schöpfe das Angebot von 150 Einheiten genau aus.",reached:(s)=>demand(s)===150},
  ],
  witnesses:[{area:3,water:40},{area:4,water:45},{area:3,water:50}],
  note:"Alle Werte sind erfunden. Das feste Angebot im Modell berücksichtigt keine jahreszeitliche Schwankung und setzt voraus, dass ökologische Mindestmengen bereits abgezogen sind.",
  render(s) {
    const area=num(s,"area");
    const water=num(s,"water");
    const total=demand(s);
    const difference=150-total;
    return range("area","Bewässerte Flächen",area,1,5,1,String(area)) +
      range("water","Bedarf je Fläche",water,35,90,5,`${water} Einheiten`) +
      bars([{label:"Entnahme",value:total,max:450,unit:"Einh."},{label:"Angebot",value:150,max:450,unit:"Einh."}]) +
      readout(difference<0?`Die Entnahme liegt ${-difference} Einheiten über dem Angebot.`:`Es bleiben ${difference} Einheiten verfügbar.`);
  },
};
const demand=(s:LabState)=>num(s,"area")*num(s,"water");

export const hochwasserwelle: LabDef = {
  id:"hochwasserwelle",title:"Wie Rückhalt die Hochwasserwelle verändert",
  intro:"Vergleiche ein ungebremstes Tal, eine Aue und wirksame Rückhaltung. Die gestrichelte Linie markiert eine angenommene Überflutungsschwelle.",
  initial:()=>({storage:"keine"}),
  goals:[
    {text:"Verzögere den Abflussscheitel mit einer Aue.",reached:(s)=>s.storage==="aue"},
    {text:"Senke die Spitze zusätzlich mit einem Rückhalteraum.",reached:(s)=>s.storage==="rueckhalt"},
    {text:"Untersuche ein Ereignis, das den Rückhalt überlastet.",reached:(s)=>s.storage==="extrem"},
  ],
  witnesses:[{storage:"aue"},{storage:"rueckhalt"},{storage:"extrem"}],
  note:"Die Kurven illustrieren einen Wirkungsmechanismus mit fiktiven Daten. Tatsächlicher Rückhalt hängt von Ereignis, Anfangszustand, Lage und Rückhaltevolumen ab.",
  render(s) {
    const option=str(s,"storage");
    const peaks:Record<string,[number,number,string]>={
      keine:[192,55,"Der Scheitel ist früh und liegt über der angenommenen Überflutungsschwelle."],
      aue:[230,88,"Die Aue lässt einen Teil des Wassers vorübergehend ausufern. Die Spitze wird später und flacher."],
      rueckhalt:[270,111,"Weiterer Rückhalt senkt den Scheitel im Modell unter die angenommene Schwelle."],
      extrem:[235,35,"Der Rückhalteraum läuft voll. Der Scheitel überschreitet die Schwelle deutlich."],
    };
    const [timing,height,note]=peaks[option];
    return choice("storage","Fall",option,[["keine","Ohne Rückhalt"],["aue","Mit Aue"],["rueckhalt","Zusätzlich Rückhalteraum"],["extrem","Stärkeres Ereignis"]]) +
      `<svg class="figure-svg" viewBox="0 0 480 200" role="img" aria-label="${esc(note)}"><path d="M49 24V165H455" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M49 99H455" stroke="var(--ink)" stroke-dasharray="6 4"/><path d="M49 154C${timing-75} 154 ${timing-50} ${height} ${timing} ${height}S${timing+105} 148 455 154V165H49Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="3"/><g fill="var(--ink)" font-size="15"><text x="54" y="22">Abfluss</text><text x="447" y="190" text-anchor="end">Zeit</text><text x="448" y="91" text-anchor="end">Schwelle</text></g></svg>` + readout(esc(note));
  },
};

export const hangrisiko = scenarios("hangrisiko","Gefährdung an einem alpinen Hang",
  "Vergleiche eine Prozessbahn mit den Bereichen, die Menschen nutzen.",
  "Die relativen Werte zeigen fiktive Vergleiche desselben Hangs. Sie eignen sich nicht für eine Einschätzung im Gelände.",
  ["neutral","Ausgangslage","","Lockerer Schutt liegt am Hang. Veränderungen der Wasserzufuhr oder der Nutzung ändern die Gefährdung.",[]],
  [
    ["nass","Starkregen","Steigere die Gefahrenstufe durch Vernässung.","Wasser mobilisiert lockeres Material. Ein Weg in der Rinne bleibt exponiert.",[{label:"Gefahrenstufe",value:85,max:100},{label:"Exposition",value:60,max:100}]],
    ["sperre","Wegsperre","Senke die Exposition bei weiterhin hoher Gefahr.","Die Sperre ändert den Prozess kaum, hält Menschen aber aus der Rinne.",[{label:"Gefahrenstufe",value:85,max:100},{label:"Exposition",value:10,max:100}]],
    ["netz","Auffangnetz","Vergleiche technischen Schutz mit der Wegsperre.","Ein geeignetes Netz hält modellhaft einen Teil des Steinschlags zurück; Überlastung bleibt möglich.",[{label:"Gefahrenstufe am Weg",value:40,max:100},{label:"Exposition",value:60,max:100}]],
  ]);

export const kuestenrisiko = scenarios("kuestenrisiko","Schutz an einer Tsunamiküste",
  "Vergleiche einen Deich, eine Evakuierung und ein Ereignis oberhalb der Bauwerksgrenze.",
  "Die Kennzahlen sind fiktiv. Die Auswahl von Maßnahmen im realen Küstenraum braucht Fachanalysen und zuständige Behörden.",
  ["neutral","Ohne Zusatzmaßnahme","","Tiefer Siedlungsraum liegt im möglichen Überschwemmungsgebiet.",[]],
  [
    ["deich","Bemessungsereignis","Sieh, wie der Deich bei seinem Bemessungsereignis wirkt.","Im Modell hält das Bauwerk einen Großteil des Wassers zurück.",[{label:"Überflutung",value:25,max:100},{label:"Personen im Gebiet",value:85,max:100}]],
    ["gross","Größere Welle","Überschreite die angenommene Bauwerksgrenze.","Die größere Welle überströmt das Bauwerk.",[{label:"Überflutung",value:85,max:100},{label:"Personen im Gebiet",value:85,max:100}]],
    ["route","Evakuierung","Verringere die Zahl exponierter Personen bei gleich starker Überflutung.","Frühzeitige Evakuierung entfernt viele Menschen aus dem Überflutungsbereich.",[{label:"Überflutung",value:85,max:100},{label:"Personen im Gebiet",value:15,max:100}]],
  ]);

export const sturmrisiko = scenarios("sturmrisiko","Ein Sturm, unterschiedliche Küstenrisiken",
  "Wechsle die Standortmerkmale, ohne die angenommene Windstärke zu ändern.",
  "Die Balken sind relative Modellwerte. Operative Vorhersagen kombinieren mehrere unabhängige Warnprodukte; dies ist eine Übung.",
  ["neutral","Nur Zugbahn","","Die Bahn des Zentrums allein reicht für die Standortbewertung nicht aus.",[]],
  [
    ["muendung","Flache Flussmündung","Finde hohe Überflutungsgefahr trotz gleicher Windstärke.","An der Mündung können sich Sturmflut und Rückstau überlagern.",[{label:"Wind",value:68,max:100},{label:"Überflutungsgefahr",value:90,max:100}]],
    ["hoch","Höhenrücken","Senke die Überflutungsgefahr ohne Änderung der Windstärke.","Die höher gelegene Gemeinde ist für direkte Sturmflut weniger exponiert.",[{label:"Wind",value:68,max:100},{label:"Überflutungsgefahr",value:15,max:100}]],
    ["regen","Tiefe Senke im Inland","Vergleiche Regenhochwasser abseits der Küste.","Intensiver Regen kann in der Senke auch ohne Sturmflut eine Überschwemmung auslösen.",[{label:"Wind",value:68,max:100},{label:"Überflutungsgefahr",value:72,max:100}]],
  ]);
