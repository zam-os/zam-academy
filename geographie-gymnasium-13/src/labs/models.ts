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

type Axis = [label: string, unit: string, min: number, max: number, initial: number];
type Goal = [text: string, test: (x: number, y: number) => boolean, x: number, y: number];

/** Two controllable inputs. Each goal includes an example students can reach with the sliders. */
function experiment(
  id: LabDef["id"], title: string, intro: string, note: string,
  x: Axis, y: Axis, goals: [Goal, Goal, Goal],
  draw: (a: number, b: number) => string,
): LabDef {
  const control = (key: string, value: number, [label, unit, min, max]: Axis) =>
    range(key, label, value, min, max, 1, `${fmtDe(value, 0)} ${unit}`);
  const goal = ([text, test]: Goal) => ({
    text, reached: (s: LabState) => test(num(s, "x"), num(s, "y")),
  });
  const state = ([, , x, y]: Goal) => ({ x, y });
  return {
    id, title, intro, note,
    initial: () => ({ x: x[4], y: y[4] }),
    goals: [goal(goals[0]), goal(goals[1]), goal(goals[2])],
    witnesses: [state(goals[0]), state(goals[1]), state(goals[2])],
    render(s) {
      const a = num(s, "x"), b = num(s, "y");
      return control("x", a, x) + control("y", b, y) + draw(a, b);
    },
  };
}

/** Split a fixed total into labelled parts. The text remains available without colour. */
function split(a: string, b: string, x: number, y: number, unit: string, precision = 0): string {
  return `<div class="split-bar" aria-hidden="true"><span style="width:${100*x/(x+y)}%"></span></div>` +
    readout(`${a}: ${fmtDe(x, precision)} ${unit} · ${b}: ${fmtDe(y, precision)} ${unit}`);
}

export const mittelwert = experiment(
  "mittelwert", "Wen vertritt der Mittelwert?", "Im Zentrum haben 90 % Zugang zum Netz. Verändere die Bevölkerungsanteile und den Zugang am Rand.",
  "Modellregion aus zwei Teilräumen. Das Merkmal ist hier ein Zugang pro Person.",
  ["Anteil der Bevölkerung im Zentrum", "%", 10, 90, 50], ["Zugang am Rand", "%", 10, 100, 50],
  [
    ["Erreiche bei gleichen Einwohnerzahlen 60 % im Mittel.", (x,y) => x === 50 && y === 30, 50,30],
    ["Erreiche über 80 % insgesamt bei weniger als 40 % am Rand.", (x,y) => 90*x+y*(100-x)>8000 && y<40, 90,20],
    ["Gleiche die Zugangsquoten an.", (_,y) => y===90, 60,90],
  ],
  (x,y) => bars([{label:"Zentrum",value:90,max:100},{label:"Rand",value:y,max:100},
    {label:"Gesamt",value:(90*x+y*(100-x))/100,max:100}]) +
    readout(`Abstand der Teilräume: ${Math.abs(90-y)} Prozentpunkte.`),
);

export const puffer = experiment(
  "puffer", "Wie lange reicht das Lager?", "Ein Werk verbraucht täglich zehn Bauteile. Während einer Hafensperre kommen keine nach.",
  "Der Bedarf ist konstant. Nach der Sperre liefern die Schiffe sofort wieder planmäßig.",
  ["Lagerbestand", "Stück", 10, 120, 45], ["Sperre", "Tage", 1, 12, 6],
  [
    ["Decke genau vier Tage ohne Rest.", (x,y) => x===40 && y===4,40,4],
    ["Lass bei zehn Tagen mindestens 50 Teile fehlen.", (x,y) => y===10 && x<=50,40,10],
    ["Überbrücke eine Woche mit mindestens 20 Teilen Reserve.", (x,y) => y===7 && x>=90,100,7],
  ],
  (x,y) => bars([{label:"Lager",value:x,max:120,unit:"Stück"},{label:"Bedarf",value:y*10,max:120,unit:"Stück"}]) +
    readout(x>=10*y ? `Restbestand: ${x-10*y} Stück.` : `Fehlmenge: ${10*y-x} Stück.`),
);

export const reise = experiment(
  "reise", "Wohin fließt der Reisepreis?", "Von 1 000 € gehen zuerst Transport und Vermittlung ab. Die Betriebe vor Ort importieren einen Teil ihrer Leistungen.",
  "Vereinfachte erste Verteilungsrunde. Löhne, Gewinne und Umweltkosten sind getrennt zu untersuchen.",
  ["Externe Buchung und Anreise", "€", 100, 800, 400], ["Importanteil am Rest", "%", 0, 90, 40],
  [
    ["Halte ohne Importe genau 700 € vor Ort.", (x,y) => x===300 && y===0,300,0],
    ["Lass mit 50 % Importanteil genau 300 € vor Ort.", (x,y) => x===400 && y===50,400,50],
    ["Halte trotz Importen mindestens 800 € vor Ort.", (x,y) => y>0 && (1000-x)*(100-y)>=80000,100,10],
  ],
  (x,y) => {
    const local = (1000-x)*(100-y)/100;
    return split("Vor Ort", "Außerhalb", local, 1000-local, "€", 2);
  },
);

export const vorrat = experiment(
  "vorrat", "Reichweite einer Reserve", "Schätze, wie lange eine Reserve bei gleichbleibender Förderung rechnerisch reicht.",
  "Modellwerte ohne Neufunde, Preisänderungen oder technische Fortschritte. Keine Vorhersage eines Enddatums.",
  ["Reserve", "Mio. t", 20, 200, 120], ["Jahresförderung", "Mio. t", 2, 20, 8],
  [
    ["Erreiche bei 120 Mio. t genau 20 Jahre.", (x,y) => x===120 && y===6,120,6],
    ["Verdopple die 20 Jahre bei gleicher Reserve.", (x,y) => x===120 && y===3,120,3],
    ["Unterschreite trotz großer Reserve ab 150 Mio. t zehn Jahre.", (x,y) => x>=150 && x<10*y,160,20],
  ],
  (x, y) => {
    const years = x / y;
    const unit = years === 1 ? "Jahr" : "Jahre";
    const value = fmtDe(years, Number.isInteger(years) ? 0 : 1);
    const prefix = (10 * x) % y === 0 ? "" : "rund ";
    return bars([{ label: "Reichweite", value: years, max: 100, unit }]) +
      readout(`${x} geteilt durch ${y} ergibt ${prefix}${value} ${unit}.`);
  },
);

export const last = experiment(
  "last", "Wind, Sonne und die Stromlücke", "In einer Stunde werden 80 MWh gebraucht. Wie viel müssen andere Quellen oder Speicher liefern?",
  "Modell einer Stunde ohne Netzverluste. Ein Überschuss steht erst nach Speicherung auch später bereit.",
  ["Windstrom", "MWh", 0, 100, 30], ["Solarstrom", "MWh", 0, 80, 20],
  [
    ["Decke den Bedarf genau mit beiden Quellen zusammen.", (x,y) => x+y===80 && x*y>0,50,30],
    ["Erzeuge einen Überschuss von mindestens 40 MWh.", (x,y) => x+y>=120,80,40],
    ["Erzeuge nachts eine Lücke von 60 MWh.", (x,y) => y===0 && x===20,20,0],
  ],
  (x,y) => bars([{label:"Wind und Sonne",value:x+y,max:180,unit:"MWh"},{label:"Bedarf",value:80,max:180,unit:"MWh"}]) +
    readout(`Restbedarf: ${fmtDe(80-x-y,0)} MWh. Negative Werte bedeuten Überschuss.`),
);

export const ladezeit = experiment(
  "ladezeit", "Ladespitzen im Busdepot", "Jeder Bus bezieht 60 kWh. Verteile den gesamten Bedarf gleichmäßig über das Zeitfenster.",
  "Mittlere Ladeleistung ohne Verluste. Einzelne Leistungsspitzen und Abfahrtszeiten können enger begrenzen.",
  ["Busse", "Stück", 1, 30, 10], ["Zeitfenster", "h", 1, 10, 3],
  [
    ["Lade 20 Busse mit höchstens 150 kW im Mittel.", (x,y) => x===20 && y>=8,20,8],
    ["Überschreite mit zehn Bussen 500 kW.", (x,y) => x===10 && y===1,10,1],
    ["Nutze mit 30 Bussen genau 300 kW.", (x,y) => x===30 && y===6,30,6],
  ],
  (x,y) => bars([{label:"Mittlere Leistung",value:60*x/y,max:1800,unit:"kW"}]) + readout(`Energiebedarf: ${fmtDe(60*x, 0)} kWh.`),
);

export const saldo = experiment(
  "saldo", "Wachstum trotz Sterbeüberschuss?", "Addiere natürliche Bilanz und Wanderungssaldo einer Gemeinde für ein Jahr.",
  "Beide Angaben sind absolute Personenzahlen. Die Altersstruktur bleibt offen.",
  ["Geburten minus Sterbefälle", "Personen", -100, 100, -30], ["Zuzüge minus Fortzüge", "Personen", -100, 100, 10],
  [
    ["Gleiche einen Sterbeüberschuss durch Zuzug aus.", (x,y) => x<0 && x+y===0,-30,30],
    ["Erzeuge Wachstum trotz Abwanderungsverlust.", (x,y) => y<0 && x+y>0,50,-10],
    ["Erzeuge einen Rückgang durch beide Bilanzen.", (x,y) => x<0 && y<0,-30,-20],
  ],
  (x,y) => signed("Natürliche Bilanz", "Wanderung", x,y),
);

function signed(a: string, b: string, x: number, y: number): string {
  const rows = [[a,x],[b,y],["Gesamt",x+y]] as const;
  return `<div class="balance">${rows.map(([name,value]) =>
    `<div>${name}<span><i style="left:${50+Math.min(0,value)/4}%;width:${Math.abs(value)/4}%;background:${value<0?"#db7249":"var(--accent)"}"></i></span><output>${fmtDe(value,0)}</output></div>`
  ).join("")}</div>` + readout("Links der Mitte liegen Verluste, rechts Gewinne in Personen.");
}

export const szenario = experiment(
  "szenario", "Zehn Jahre weiterdenken", "Ein Modellkreis startet mit 10 000 Personen. Pro Jahr sterben 80 Menschen mehr, als geboren werden.",
  "Lineares Szenario mit konstanten absoluten Salden. Eine Kohortenrechnung würde Alterung und veränderte Geburtenzahlen einbeziehen.",
  ["Jährlicher Wanderungssaldo", "Personen", -50, 150, 40], ["Zeitraum", "Jahre", 1, 10, 5],
  [
    ["Halte den Bestand zehn Jahre konstant.", (x,y) => y===10 && x===80,80,10],
    ["Erreiche nach zehn Jahren mindestens 10 500 Personen.", (x,y) => y===10 && x>=130,140,10],
    ["Unterschreite nach acht Jahren 9 200 Personen.", (x,y) => y===8 && x< -20,-30,8],
  ],
  (x,y) => bars([{label:"Start",value:10000,max:11000,unit:"Pers."},{label:"Szenario",value:10000+(x-80)*y,max:11000,unit:"Pers."}]) +
    readout(`Veränderung über den Zeitraum: ${fmtDe((x-80)*y,0)} Personen.`),
);

export const stadt = experiment(
  "stadt", "Kernstadt und Umland", "Vergleiche, wie sich beide Teile einer Stadtregion im selben Jahr verändern.",
  "Bestandsänderungen allein belegen keine Umzüge. Prüfe dafür die Wanderungsverflechtung und die natürliche Bilanz.",
  ["Kernstadt", "Personen", -100, 100, 30], ["Umland", "Personen", -100, 100, 20],
  [
    ["Lass nur das Umland wachsen, die Region insgesamt bleibt stabil.", (x,y) => y>0 && x+y===0,-50,50],
    ["Lass die Kernstadt wachsen und die Region schrumpfen.", (x,y) => x>0 && x+y<0,40,-80],
    ["Erreiche in beiden Teilräumen Verluste.", (x,y) => x<0 && y<0,-20,-60],
  ],
  (x,y) => signed("Kernstadt", "Umland", x,y),
);

export const regen = experiment(
  "regen", "Ein Platz nimmt Regen auf", "Auf 1 000 m² fällt an jedem Quadratmeter dieselbe Regenmenge. Offene Flächen halten im Modell den ganzen Niederschlag zurück.",
  "Ein Millimeter auf einem Quadratmeter entspricht einem Liter. Bei gesättigtem Boden fließt auch auf offenen Flächen Wasser ab.",
  ["Versiegelter Anteil", "%", 0, 100, 70], ["Regen", "mm", 5, 60, 30],
  [
    ["Begrenze bei 30 mm den Abfluss auf höchstens 9 m³.", (x,y) => y===30 && x<=30,30,30],
    ["Teile bei 40 mm das Wasser gleichmäßig auf.", (x,y) => y===40 && x===50,50,40],
    ["Erzeuge mindestens 50 m³ Abfluss.", (x,y) => x*y>=5000,90,60],
  ],
  (x,y) => split("Abfluss", "Rückhalt", x*y*10, (100-x)*y*10, "l") +
    readout(`Abfluss in Kubikmetern: ${fmtDe(x*y/100,2)} m³.`),
);
