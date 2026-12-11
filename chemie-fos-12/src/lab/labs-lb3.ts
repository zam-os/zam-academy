import { CHEMIE_LB3 } from "../chemistry/model-lb3";
import { fmt } from "../exercises/format";
import type { Experiment } from "./experiment";
import type { LabDefinition, LabValues } from "../model/types";
import { choice, goal, range, read, state } from "./kit";
import {
  arrow,
  circle,
  clipped,
  infoBox,
  line,
  open,
  path,
  Plot,
  polyline,
  rect,
  text,
  textWidth,
  wrapToWidth,
} from "./svg";

const {
  konzentrationPeroxid,
  mittlereGeschwindigkeit,
  tangentenGeschwindigkeit,
  gleichgewicht,
  phWert,
  pohWert,
  oxoniumKonzentration,
  hydroxidKonzentration,
  saeurekonstante,
  basenkonstante,
  pufferPh,
  geschwindigkeitsVerhaeltnis,
  wirksamerAnteil,
  wissenschaftlich,
} = CHEMIE_LB3;

/** Labore der Lernbereichs-Datei; die Datei wird von src/lab/definitions.ts eingebunden. */
export const LABS: Record<string, LabDefinition> = {};

/** Modellversuche mit Vorhersage und Auswertung. */
export const EXPERIMENTS: Record<string, Experiment> = {};

// ─── 1. Reaktionsgeschwindigkeit aus dem Diagramm ───────────────────────

/** Die Zeitfenster, zwischen denen der Lernende ablesen kann. */
const ZEITFENSTER = [
  { t1: 0, t2: 40 },
  { t1: 40, t2: 80 },
  { t1: 80, t2: 120 },
  { t1: 0, t2: 120 },
];

const fensterOf = (v: LabValues) => ZEITFENSTER[v.intervall] ?? ZEITFENSTER[0];
const cVon = (t: number) => konzentrationPeroxid(t);
const mittlereVon = (v: LabValues) => {
  const f = fensterOf(v);
  return mittlereGeschwindigkeit(cVon(f.t1), cVon(f.t2), f.t1, f.t2);
};
const tangentenVon = (v: LabValues) => tangentenGeschwindigkeit(fensterOf(v).t1);

/** Toleranz der Ablesung: die Werte des Modells sind genau, die Ablesung nicht. */
const GENAU = 0.00015;

export const geschwindigkeitLab: LabDefinition = {
  kind: "geschwindigkeit",
  title: "Reaktionsgeschwindigkeit aus dem Zeit-Konzentrations-Diagramm",
  intro:
    "Der Zerfall von Wasserstoffperoxid (2 H₂O₂ → 2 H₂O + O₂) wird über die Zeit verfolgt. Wähle ein Zeitfenster, lies die Konzentration an beiden Rändern ab und stelle deine mittlere Geschwindigkeit Δc/Δt ein.",
  params: [
    choice(
      "intervall",
      "Zeitfenster",
      ZEITFENSTER.map((f) => `${f.t1} s bis ${f.t2} s`),
    ),
    {
      type: "range",
      key: "v",
      label: "Meine mittlere Geschwindigkeit v̄",
      unit: "mol/(L·s)",
      min: 0,
      max: 0.005,
      step: 0.0001,
      value: 0,
      digits: 4,
    },
    state("geprueft", 0),
  ],
  readouts: [
    read("c1", "c(H₂O₂) am Anfang t₁", (v) => cVon(fensterOf(v).t1), "mol/L", 3),
    read("c2", "c(H₂O₂) am Ende t₂", (v) => cVon(fensterOf(v).t2), "mol/L", 3),
    read("dt", "Zeitfenster Δt", (v) => fensterOf(v).t2 - fensterOf(v).t1, "s", 0),
    read("tangente", "Tangentensteigung am Fensteranfang", (v) => tangentenVon(v), "mol/(L·s)", 5),
    read(
      "auswertung",
      "Auswertung",
      (v) => {
        if (!v.geprueft) return "Rechnung prüfen.";
        const treffer = Math.abs(v.v - mittlereVon(v)) <= GENAU;
        return treffer
          ? `Richtig: v̄ = ${fmt(mittlereVon(v), 5)} mol/(L·s).`
          : `Noch nicht: ${fmt(v.v, 5)} mol/(L·s). Rechne Δc/Δt neu.`;
      },
    ),
  ],
  goals: [
    goal(
      "g-0-40",
      "Berechne die mittlere Geschwindigkeit von 0 s bis 40 s",
      (v) => v.intervall === 0 && v.geprueft === 1 && Math.abs(v.v - 0.0018) <= GENAU,
    ),
    goal(
      "g-40-80",
      "Berechne die mittlere Geschwindigkeit von 40 s bis 80 s",
      (v) => v.intervall === 1 && v.geprueft === 1 && Math.abs(v.v - 0.0014) <= GENAU,
    ),
    goal(
      "g-80-120",
      "Berechne die mittlere Geschwindigkeit von 80 s bis 120 s",
      (v) => v.intervall === 2 && v.geprueft === 1 && Math.abs(v.v - 0.001) <= GENAU,
    ),
  ],
  actions: [
    {
      id: "pruefen",
      label: "Rechnung prüfen",
      apply: (v) => ({ ...v, geprueft: 1 }),
    },
  ],
  view: {
    render: (v) => {
      const f = fensterOf(v);
      const plot = new Plot(0, 200, 0, 0.2, { x: 46, y: 26, w: 428, h: 196 });
      const c1 = cVon(f.t1);
      const c2 = cVon(f.t2);
      const steigung = tangentenGeschwindigkeit(f.t1);
      const ta = Math.max(0, f.t1 - 25);
      const tb = Math.min(200, f.t1 + 25);
      let out = open("Konzentration von Wasserstoffperoxid über der Zeit");
      out += plot.clip("clip-geschwindigkeit");
      out += plot.grid(40, 40, "t / s", "", 0.05, 0.05);
      out += clipped("clip-geschwindigkeit", plot.graph((x) => konzentrationPeroxid(x), "lab-curve", 240));
      out += rect(plot.X(f.t1), plot.box.y, plot.X(f.t2) - plot.X(f.t1), plot.box.h, "lab-fill-a", 'opacity="0.13"');
      out += line(plot.X(ta), plot.Y(c1 + steigung * (f.t1 - ta)), plot.X(tb), plot.Y(c1 - steigung * (tb - f.t1)), "lab-side-c");
      out += line(plot.X(f.t1), plot.Y(c1), plot.X(f.t2), plot.Y(c2), "lab-side-b");
      out += circle(plot.X(f.t1), plot.Y(c1), 5, "lab-fill-b-strong");
      out += circle(plot.X(f.t2), plot.Y(c2), 5, "lab-fill-b-strong");
      out += text(plot.X(f.t1), plot.Y(c1) - 12, `c₁ = ${fmt(c1, 3)}`, "lab-text-small", "middle");
      out += text(plot.X(f.t2), plot.Y(c2) - 12, `c₂ = ${fmt(c2, 3)}`, "lab-text-small", "middle");
      // Die y-Achsenbeschriftung steht oben im Kasten, rechts von der Kurve, damit die
      // Kurve sie nicht kreuzt und die Punktbeschriftung am Anfang frei bleibt.
      out += text(plot.box.x + 60, plot.box.y + 12, "c / (mol/L)", "lab-text-axis");
      // Die drei Textblöcke unter dem Diagramm: umbrechen und von unten her
      // aufstehend setzen, damit jede Zeile in der Zeichnung bleibt.
      const bloecke: string[][] = [
        wrapToWidth(`Δc = ${fmt(c1 - c2, 3)} mol/L · Δt = ${f.t2 - f.t1} s`, 480, "lab-text-small"),
        wrapToWidth(
          "orange Linie: Tangente am Fensteranfang · violette Linie: Sekante (mittlere Geschwindigkeit)",
          480,
          "lab-text-small",
        ),
        wrapToWidth(
          `Punkte: (t₁ = ${f.t1} s, c₁ = ${fmt(c1, 3)} mol/L) und (t₂ = ${f.t2} s, c₂ = ${fmt(c2, 3)} mol/L)`,
          480,
          "lab-text-small",
        ),
      ];
      const untereZeilen: Array<[number, string]> = [];
      let zeilenY = 334;
      for (let b = bloecke.length - 1; b >= 0; b -= 1) {
        const block = bloecke[b];
        for (let i = block.length - 1; i >= 0; i -= 1) {
          untereZeilen.push([zeilenY, block[i]]);
          zeilenY -= 17;
        }
        zeilenY -= 6;
      }
      for (const [y, inhalt] of untereZeilen.reverse()) {
        out += text(260, y, inhalt, "lab-text-small", "middle");
      }
      return out + "</svg>";
    },
  },
};

// ─── 2. Reaktionsbedingungen im Teilchenmodell ───────────────────────────

/** Konzentrationen des Edukts in mol/L. */
const KONZENTRATIONEN = [0.05, 0.1, 0.2];

/** Oberfläche des festen Edukts mit ihrem Anteil an wirksamen Zusammenstößen. */
const OBERFLAECHEN = [
  { label: "großes Stück (kleine Fläche)", faktor: 0.7, breite: 64 },
  { label: "mittleres Stück", faktor: 1, breite: 90 },
  { label: "feines Pulver (große Fläche)", faktor: 1.4, breite: 126 },
];

/** Stoffmengenverbrauch bei 0,10 mol/L, 20 °C und mittlerer Oberfläche in mmol/s. */
const BASISVERBRAUCH = 0.5;

const konzVon = (v: LabValues) => KONZENTRATIONEN[v.konz] ?? KONZENTRATIONEN[1];
const flaecheVon = (v: LabValues) => OBERFLAECHEN[v.flaeche] ?? OBERFLAECHEN[1];
const tempFaktorVon = (v: LabValues) => 2 ** ((v.temp - 20) / 10);
const verbrauchVon = (v: LabValues) =>
  BASISVERBRAUCH * (konzVon(v) / 0.1) * tempFaktorVon(v) * flaecheVon(v).faktor;

export const kollisionenLab: LabDefinition = {
  kind: "kollisionen",
  title: "Teilchenmodell: Warum läuft eine Reaktion schneller?",
  intro:
    "Nur wenn zwei Teilchen richtig treffen und genug Energie haben, entstehen Produkte. Verändere Temperatur, Eduktkonzentration und die Oberfläche des Feststoffes und beobachte die Zahl der wirksamen Zusammenstöße.",
  params: [
    range("temp", "Temperatur", 20, 80, 20, 10, "°C"),
    choice(
      "konz",
      "Eduktkonzentration",
      KONZENTRATIONEN.map((k) => `${fmt(k, 2)} mol/L`),
      1,
    ),
    choice("flaeche", "Zustand des festen Edukts", OBERFLAECHEN.map((o) => o.label), 1),
  ],
  readouts: [
    read("konz", "Eduktkonzentration c", (v) => konzVon(v), "mol/L", 2),
    read("tempfaktor", "Wirksamkeitsfaktor der Temperatur", (v) => tempFaktorVon(v), "×", 2),
    read("flaeche", "Faktor der Oberfläche", (v) => flaecheVon(v).faktor, "×", 2),
    read(
      "verbrauch",
      "Stoffmengenverbrauch pro Sekunde",
      (v) => verbrauchVon(v),
      "mmol/s",
      2,
    ),
    read(
      "verhaeltnis",
      "Verhältnis zur Geschwindigkeit am Start",
      (v) => verbrauchVon(v) / BASISVERBRAUCH,
      "×",
      2,
    ),
  ],
  goals: [
    goal(
      "g-temperatur",
      "Erhöhe die Temperatur auf 30 °C: die Geschwindigkeit verdoppelt sich",
      (v) => v.temp === 30 && Math.abs(verbrauchVon(v) - 1) <= 0.05,
    ),
    goal(
      "g-konzentration",
      "Verdopple die Eduktkonzentration auf 0,20 mol/L",
      (v) => v.konz === 2 && v.temp === 20 && v.flaeche === 1 && Math.abs(verbrauchVon(v) - 1) <= 0.05,
    ),
    goal(
      "g-oberflaeche",
      "Wähle das feine Pulver: die große Oberfläche beschleunigt die Reaktion",
      (v) => v.flaeche === 2 && v.temp === 20 && v.konz === 1 && Math.abs(verbrauchVon(v) - 0.7) <= 0.05,
    ),
  ],
  view: {
    render: (v) => {
      const anzahl = Math.round(8 + konzVon(v) * 60);
      const breite = flaecheVon(v).breite;
      const tempo = 6 + (v.temp - 20) * 0.22;
      let out = open("Teilchenmodell der Reaktion");
      out += rect(24, 40, 276, 226, "lab-box", 'rx="16"');
      out += rect(24, 236, breite, 28, "lab-fill-a-strong", 'rx="6"');
      out += text(24 + breite / 2, 284, "festes Edukt", "lab-text-small", "middle");
      for (let i = 0; i < anzahl; i += 1) {
        const spalte = i % 5;
        const zeile = Math.floor(i / 5);
        const x = 52 + spalte * 48 + (zeile % 2) * 10;
        const y = 64 + zeile * 32;
        out += circle(x, y, 7, "lab-fill-b-strong");
        out += line(x + 8, y, x + 8 + tempo, y - tempo * 0.5, "lab-side-b");
      }
      out += text(162, 56, `${anzahl} Eduktteilchen im Gefäß`, "lab-text-small", "middle");
      out += infoBox(508, 76, [
        [`Temperatur: ${v.temp} °C`, "lab-text-small"],
        [`Faktor Temp.: ${fmt(tempFaktorVon(v), 2)} ×`, "lab-text-small"],
        [`Faktor Fläche: ${fmt(flaecheVon(v).faktor, 2)} ×`, "lab-text-small"],
        [`Verbrauch: ${fmt(verbrauchVon(v), 2)} mmol/s`, "lab-text-big"],
      ], "end");
      out += rect(330, 176, 160, 16, "lab-bar-ghost", 'rx="8"');
      out += rect(330, 176, Math.min(160, 32 * verbrauchVon(v)), 16, "lab-bar-ok", 'rx="8"');
      out += text(410, 214, "wirksame Zusammenstöße", "lab-text-small", "middle");
      out += text(260, 316, "Längere Pfeile: höhere Temperatur. Mehr Teilchen: höhere Konzentration.", "lab-text-small", "middle");
      out += text(260, 336, "Mehr Fläche am Feststoff: mehr wirksame Treffer.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── 3. Katalysator ───────────────────────────────────────────────────────

/** Aktivierungsenergie ohne Katalysator in kJ/mol. */
const EA_MIN = 30;
const EA_MAX = 90;

export const katalysatorLab: LabDefinition = {
  kind: "katalysator",
  title: "Katalysator: ein Weg mit kleinerer Aktivierungsenergie",
  intro:
    "Der Katalysator öffnet einen zweiten Reaktionsweg mit kleinerer Aktivierungsenergie. Beobachte das Energiediagramm mit und ohne Katalysator und prüfe, wie stark sich die Geschwindigkeit dadurch ändert.",
  params: [
    {
      type: "range",
      key: "ea",
      label: "Aktivierungsenergie ohne Katalysator",
      unit: "kJ/mol",
      min: EA_MIN,
      max: EA_MAX,
      step: 10,
      value: 60,
      digits: 0,
    },
    range("temp", "Temperatur", 20, 100, 20, 10, "°C"),
    choice("kat", "Katalysator", ["ohne Katalysator", "mit Katalysator"], 0),
  ],
  readouts: [
    read("eaOhne", "Aktivierungsenergie ohne Katalysator", (v) => v.ea, "kJ/mol", 0),
    read("eaMit", "Aktivierungsenergie mit Katalysator", (v) => v.ea / 2, "kJ/mol", 0),
    read(
      "faktor",
      "Geschwindigkeitsverhältnis mit/ohne Katalysator",
      (v) =>
        v.kat === 1
          ? `${wissenschaftlich(geschwindigkeitsVerhaeltnis((v.ea / 2) * 1000, v.temp, v.ea * 1000, v.temp))} mal so schnell`
          : "ohne Katalysator: 1,0 · 10⁰ mal so schnell",
    ),
    read(
      "anteil",
      "Anteil wirksamer Zusammenstöße ohne Katalysator",
      (v) => wissenschaftlich(wirksamerAnteil(v.ea * 1000, v.temp)),
    ),
    read(
      "bestand",
      "Katalysator nach der Reaktion",
      () => "unverändert vorliegend: er wirkt als Reaktionspartner, wird aber nicht verbraucht",
    ),
  ],
  goals: [
    goal(
      "g-aktivieren",
      "Aktiviere den Katalysator: die Aktivierungsenergie sinkt von 60 kJ/mol auf 30 kJ/mol",
      (v) => v.kat === 1 && v.ea === 60,
    ),
    goal(
      "g-energie",
      "Senke die Aktivierungsenergie ohne Katalysator auf 40 kJ/mol",
      (v) => v.kat === 0 && v.ea === 40,
    ),
    goal(
      "g-faktor",
      "Bei 80 °C wirkt der Katalysator: die Reaktion ist mehr als 1000-mal so schnell",
      (v) =>
        v.kat === 1 &&
        v.temp === 80 &&
        geschwindigkeitsVerhaeltnis((v.ea / 2) * 1000, v.temp, v.ea * 1000, v.temp) >= 1000,
    ),
  ],
  view: {
    render: (v) => {
      const plot = new Plot(0, 1, -40, 120, { x: 46, y: 20, w: 370, h: 190 });
      const eaOhne = v.ea;
      const eaMit = v.ea / 2;
      const faktor =
        v.kat === 1
          ? geschwindigkeitsVerhaeltnis(eaMit * 1000, v.temp, eaOhne * 1000, v.temp)
          : 1;
      let out = open("Energiediagramm mit und ohne Katalysator");
      out += plot.clip("clip-katalysator");
      out += plot.grid(0.25, 1, "", "E / (kJ/mol)", 20, 1);
      out += line(plot.X(0), plot.Y(0), plot.X(0.25), plot.Y(0), "lab-side-b");
      out += line(plot.X(0.75), plot.Y(-30), plot.X(1), plot.Y(-30), "lab-side-b");
      out += polyline(
        [
          { x: plot.X(0.25), y: plot.Y(0) },
          { x: plot.X(0.5), y: plot.Y(eaOhne) },
          { x: plot.X(0.75), y: plot.Y(-30) },
        ],
        "lab-curve",
      );
      out += polyline(
        [
          { x: plot.X(0.25), y: plot.Y(0) },
          { x: plot.X(0.5), y: plot.Y(eaMit) },
          { x: plot.X(0.75), y: plot.Y(-30) },
        ],
        "lab-curve-2",
      );
      out += line(plot.X(0.42), plot.Y(0), plot.X(0.42), plot.Y(eaOhne), "lab-side-c");
      out += line(plot.X(0.58), plot.Y(0), plot.X(0.58), plot.Y(eaMit), "lab-side-b");
      out += text(plot.X(0.42), plot.Y(eaOhne) - 8, `ohne: ${fmt(eaOhne, 0)} kJ/mol`, "lab-text-small", "middle");
      out += text(plot.X(0.58), plot.Y(eaMit) - 8, `mit: ${fmt(eaMit, 0)} kJ/mol`, "lab-text-small", "middle");
      out += text(plot.X(0.12), plot.Y(0) - 8, "Edukte", "lab-text-small", "middle");
      out += text(plot.X(0.88), plot.Y(-30) - 8, "Produkte", "lab-text-small", "middle");
      // Die x-Achsenbeschriftung steht unten im Kasten, wo keine Kurve verläuft.
      out += text(plot.box.x + plot.box.w / 2, plot.box.y + plot.box.h - 6, "Reaktionskoordinate", "lab-text-axis", "middle");
      out += infoBox(
        40,
        240,
        [
          [`Temperatur: ${v.temp} °C`, "lab-text-small"],
          [`Aktivierungsenergie: ${fmt(eaOhne, 0)} kJ/mol ohne, ${fmt(eaMit, 0)} kJ/mol mit Katalysator`, "lab-text-small"],
          [
            v.kat === 1 ? `mit Katalysator: ${wissenschaftlich(faktor)} mal so schnell` : "Katalysator ist nicht im Einsatz",
            "lab-text-big",
          ],
        ],
        "start",
        460,
      );
      out += text(260, 334, "Höhere Temperatur senkt die wirksame Energiebarriere ebenfalls.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── 4. Chemisches Gleichgewicht ─────────────────────────────────────────

const STOERUNGEN = [
  "keine Störung",
  "Produkt C wird zugegeben",
  "Edukt A wird entzogen",
];

export const gleichgewichtLab: LabDefinition = {
  kind: "gleichgewicht",
  title: "Gleichgewicht auf der Teilchenebene",
  intro:
    "Im Modell reagieren A und B zu C und D und zurück. Verfolge die Teilchenzahlen über die Zeit und störe das Gleichgewicht, um zu sehen, wie es sich neu einstellt.",
  params: [
    range("t", "Zeitpunkt", 0, 120, 0, 10, "s"),
    choice("stoerung", "Störung des Gleichgewichts", STOERUNGEN),
  ],
  readouts: [
    read("nA", "Teilchenzahl A (Edukt)", (v) => gleichgewicht(v.stoerung, v.t).nA, "Teilchen", 1),
    read("nC", "Teilchenzahl C (Produkt)", (v) => gleichgewicht(v.stoerung, v.t).nC, "Teilchen", 1),
    read("hin", "Hinreaktion: Umsatz pro Sekunde", (v) => gleichgewicht(v.stoerung, v.t).hin, "Teilchen/s", 3),
    read("rueck", "Rückreaktion: Umsatz pro Sekunde", (v) => gleichgewicht(v.stoerung, v.t).rueck, "Teilchen/s", 3),
    read(
      "lage",
      "Gleichgewicht",
      (v) => {
        const z = gleichgewicht(v.stoerung, v.t);
        return Math.abs(z.hin - z.rueck) < 0.01
          ? "ja: Hin- und Rückreaktion laufen gleich schnell"
          : "nein: die Zusammensetzung ändert sich noch";
      },
    ),
  ],
  goals: [
    goal(
      "g-ruhe",
      "Erreiche das Gleichgewicht: die Teilchenzahlen ändern sich nicht mehr",
      (v) => v.stoerung === 0 && v.t === 120,
    ),
    goal(
      "g-dynamik",
      "Erkenne die Dynamik: am Ende laufen Hin- und Rückreaktion gleich schnell",
      (v) => {
        const z = gleichgewicht(v.stoerung, v.t);
        return v.stoerung === 0 && v.t >= 60 && Math.abs(z.hin - z.rueck) < 0.01;
      },
    ),
    goal(
      "g-stoerung",
      "Entziehe Edukt A: das Gleichgewicht verschiebt sich zu den Edukten (weniger C-Teilchen als ohne Störung)",
      (v) =>
        v.stoerung === 2 &&
        v.t === 120 &&
        gleichgewicht(v.stoerung, v.t).nC < gleichgewicht(0, v.t).nC,
    ),
  ],
  view: {
    render: (v) => {
      const z = gleichgewicht(v.stoerung, v.t);
      let out = open("Teilchenbild des Gleichgewichts");
      out += rect(24, 44, 276, 232, "lab-box", 'rx="16"');
      const platz = [
        ...Array.from({ length: Math.round(z.nA) }, () => "A"),
        ...Array.from({ length: Math.round(z.nB) }, () => "B"),
        ...Array.from({ length: Math.round(z.nC) }, () => "C"),
        ...Array.from({ length: Math.round(z.nD) }, () => "D"),
      ];
      platz.forEach((art, i) => {
        // Acht Spalten: auch bei 50 Teilchen bleiben alle Reihen im Kasten.
        const spalte = i % 8;
        const zeile = Math.floor(i / 8);
        const x = 40 + spalte * 32;
        const y = 62 + zeile * 24;
        const klasse =
          art === "A"
            ? "lab-fill-a-strong"
            : art === "B"
              ? "lab-fill-b-strong"
              : art === "C"
                ? "lab-fill-c"
                : "lab-fill-ok";
        out += circle(x, y, 9, klasse) + text(x, y + 4, art, "lab-atom-label", "middle");
      });
      out += arrow(100, 238, 180, 238, "lab-side-a");
      out += text(88, 242, "Hin", "lab-text-small", "end");
      out += arrow(180, 262, 100, 262, "lab-side-b");
      out += text(192, 266, "Rück", "lab-text-small", "start");
      const ruhe = Math.abs(z.hin - z.rueck) < 0.01;
      out += infoBox(
        508,
        76,
        [
          [`A: ${fmt(z.nA, 1)} Teilchen`, "lab-text-small"],
          [`C: ${fmt(z.nC, 1)} Teilchen`, "lab-text-small"],
          [`Hin: ${fmt(z.hin, 3)} Teilchen/s`, "lab-text-small"],
          [`Rück: ${fmt(z.rueck, 3)} Teilchen/s`, "lab-text-small"],
        ],
        "end",
      );
      // Der Zustand steht unter dem Panel: die fette Zeile passt dort hinein.
      out += text(
        508,
        168,
        ruhe ? "Gleichgewicht erreicht" : "noch keine Ruhe",
        ruhe ? "lab-text-ok" : "lab-text-bad",
        "end",
      );
      out += text(260, 318, `Störung: ${STOERUNGEN[v.stoerung]} · t = ${v.t} s`, "lab-text-small", "middle");
      out += text(260, 336, "Im Gleichgewicht bleiben die Zahlen stehen, obwohl beide Reaktionen weiterlaufen.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── 8. pH-Rechner ────────────────────────────────────────────────────────

/** Die vier Stoffe des Rechners. */
const PH_STOFFE = [
  { name: "Salzsäure (stark)", art: "starkeSaeure", pks: 0, pkb: 0 },
  { name: "Essigsäure (schwach)", art: "schwacheSaeure", pks: 4.76, pkb: 0 },
  { name: "Natronlauge (stark)", art: "starkeBase", pks: 0, pkb: 0 },
  { name: "Ammoniakwasser (schwach)", art: "schwacheBase", pks: 0, pkb: 4.75 },
];

const stoffVon = (v: LabValues) => PH_STOFFE[v.stoff] ?? PH_STOFFE[0];

/**
 * Charakter der Lösung: Neutral ist nur der pH-Wert 7. In der Nähe davon ist
 * die Lösung schwach sauer oder schwach basisch.
 */
const charakterVon = (p: number): string => {
  if (Math.abs(p - 7) < 0.05) return "neutral";
  if (p < 7) return p > 6.5 ? "schwach sauer" : "sauer";
  return p < 7.5 ? "schwach basisch" : "basisch";
};

/** Oxonium- und Hydroxidkonzentration des gewählten Stoffes in mol/L. */
const phZustand = (v: LabValues) => {
  const stoff = stoffVon(v);
  const c = v.c;
  if (stoff.art === "starkeSaeure") return { ox: c, oh: CHEMIE_LB3.ionenprodukt() / c };
  if (stoff.art === "starkeBase") return { ox: CHEMIE_LB3.ionenprodukt() / c, oh: c };
  if (stoff.art === "schwacheSaeure") {
    const ox = oxoniumKonzentration(c, saeurekonstante(stoff.pks));
    return { ox, oh: CHEMIE_LB3.ionenprodukt() / ox };
  }
  const oh = hydroxidKonzentration(c, basenkonstante(stoff.pkb));
  return { ox: CHEMIE_LB3.ionenprodukt() / oh, oh };
};

export const phRechnerLab: LabDefinition = {
  kind: "ph-rechner",
  title: "pH-Rechner für starke und schwache Säuren und Basen",
  intro:
    "Starke Säuren und Basen zerfallen vollständig, schwache nur teilweise. Der Rechner vergleicht beide Fälle und zeigt dir pH- und pOH-Wert.",
  params: [
    choice("stoff", "Säure oder Base", PH_STOFFE.map((s) => s.name)),
    {
      type: "range",
      key: "c",
      label: "Konzentration c",
      unit: "mol/L",
      min: 0.001,
      max: 1,
      step: 0.001,
      value: 0.1,
      digits: 3,
    },
  ],
  readouts: [
    read("c", "Konzentration c", (v) => v.c, "mol/L", 3),
    read("ox", "Oxoniumkonzentration c(H₃O⁺)", (v) => `${wissenschaftlich(phZustand(v).ox, 2)} mol/L`, "", 2),
    read("oh", "Hydroxidkonzentration c(OH⁻)", (v) => `${wissenschaftlich(phZustand(v).oh, 2)} mol/L`, "", 2),
    read("ph", "pH-Wert", (v) => phWert(phZustand(v).ox), "", 2),
    read("poh", "pOH-Wert", (v) => pohWert(phZustand(v).oh), "", 2),
    read(
      "charakter",
      "Charakter der Lösung",
      (v) => charakterVon(phWert(phZustand(v).ox)),
    ),
  ],
  goals: [
    goal(
      "g-starke-saeure",
      "Berechne den pH-Wert von 0,010 mol/L Salzsäure (pH 2)",
      (v) => v.stoff === 0 && Math.abs(phWert(phZustand(v).ox) - 2) <= 0.05,
    ),
    goal(
      "g-starke-base",
      "Berechne den pH-Wert von 0,0010 mol/L Natronlauge (pH 11)",
      (v) => v.stoff === 2 && Math.abs(phWert(phZustand(v).ox) - 11) <= 0.05,
    ),
    goal(
      "g-schwache-saeure",
      "Berechne den pH-Wert von 0,010 mol/L Essigsäure (pH 3,39)",
      (v) => v.stoff === 1 && Math.abs(phWert(phZustand(v).ox) - 3.39) <= 0.1,
    ),
  ],
  view: {
    render: (v) => {
      const z = phZustand(v);
      const p = phWert(z.ox);
      const x = 46 + (432 * p) / 14;
      let out = open(`pH-Skala für ${stoffVon(v).name}`);
      out += rect(40, 250, 440, 18, "lab-box", 'rx="9"');
      for (let i = 0; i <= 14; i += 1) {
        const xi = 46 + (432 * i) / 14;
        out += line(xi, 250, xi, 268, "lab-guide");
        out += text(xi, 286, String(i), "lab-text-tick", "middle");
      }
      out += circle(x, 259, 11, "lab-fill-a-strong");
      out += line(x, 150, x, 246, "lab-side-a");
      // Die pH-Beschriftung folgt dem Marker, bleibt aber immer in der Zeichnung
      // und liegt unter dem Panel.
      const pHText = `pH = ${fmt(p, 2)}`;
      const pHBreite = textWidth(pHText, "lab-text-big");
      const pHAnker = x + pHBreite / 2 > 508 ? "end" : x - pHBreite / 2 < 12 ? "start" : "middle";
      const pHX = pHAnker === "end" ? Math.min(x, 512) : pHAnker === "start" ? Math.max(x, 12) : x;
      out += text(pHX, 142, pHText, "lab-text-big", pHAnker);
      out += text(46, 306, "sauer", "lab-text-small", "start");
      out += text(260, 306, "neutral", "lab-text-small", "middle");
      out += text(478, 306, "basisch", "lab-text-small", "end");
      out += path("M40 24 L40 124 L140 124 L140 54 Z", "lab-glass");
      out += rect(42, 54, 96, 68, p < 7 ? "lab-sol-yellow" : "lab-sol-blue", 'opacity="0.5"');
      out += infoBox(
        508,
        52,
        [
          [`c = ${fmt(v.c, 3)} mol/L`, "lab-text-small"],
          [`c(H₃O⁺) = ${wissenschaftlich(z.ox, 2)} mol/L`, "lab-text-small"],
          [`c(OH⁻) = ${wissenschaftlich(z.oh, 2)} mol/L`, "lab-text-small"],
          [`pOH = ${fmt(pohWert(z.oh), 2)}`, "lab-text-small"],
        ],
        "end",
      );
      out += text(260, 326, "Starke Säuren und Basen: alle Teilchen reagieren. Schwache: nur ein Teil.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── 9. Puffersysteme ─────────────────────────────────────────────────────

const ZUGABEN = ["keine Zugabe", "2 mmol Salzsäure", "2 mmol Natronlauge"];

/** Stoffmengen des Puffers nach der Zugabe in mmol. */
const pufferMengen = (v: LabValues) => ({
  saeure: v.zugabe === 1 ? v.säure + 2 : v.zugabe === 2 ? v.säure - 2 : v.säure,
  base: v.zugabe === 1 ? v.base - 2 : v.zugabe === 2 ? v.base + 2 : v.base,
});

export const pufferLab: LabDefinition = {
  kind: "puffer",
  title: "Puffer: Säure und Base im Gleichgewicht",
  intro:
    "Ein Puffer enthält eine schwache Säure und ihre korrespondierende Base. Er fängt kleine Zugaben von Säure oder Base ab, weil beide Seiten reagieren können.",
  params: [
    range("säure", "Stoffmenge der Säure (HA)", 3, 20, 8, 1, "mmol"),
    range("base", "Stoffmenge der Base (A⁻)", 3, 20, 12, 1, "mmol"),
    choice("zugabe", "Zugabe", ZUGABEN),
  ],
  readouts: [
    read("säure", "Stoffmenge Säure HA nach der Zugabe", (v) => pufferMengen(v).saeure, "mmol", 1),
    read("base", "Stoffmenge Base A⁻ nach der Zugabe", (v) => pufferMengen(v).base, "mmol", 1),
    read(
      "ph",
      "pH-Wert des Puffers",
      (v) => {
        const m = pufferMengen(v);
        return pufferPh(4.76, m.saeure, m.base);
      },
      "",
      2,
    ),
    read(
      "aenderung",
      "pH-Änderung durch die Zugabe",
      (v) => {
        const m = pufferMengen(v);
        return pufferPh(4.76, m.saeure, m.base) - pufferPh(4.76, v.säure, v.base);
      },
      "",
      2,
    ),
    read(
      "wirkung",
      "Pufferwirkung",
      (v) => {
        const m = pufferMengen(v);
        const aenderung = Math.abs(
          pufferPh(4.76, m.saeure, m.base) - pufferPh(4.76, v.säure, v.base),
        );
        if (v.zugabe === 0) return "ohne Zugabe: der pH-Wert folgt allein dem Verhältnis der Stoffmengen";
        return aenderung < 0.3
          ? "die Zugabe wird abgefangen: der pH-Wert bleibt fast gleich"
          : "die Zugabe überwiegt: der pH-Wert verschiebt sich deutlich";
      },
    ),
  ],
  goals: [
    goal(
      "g-puffer",
      "Stelle einen Puffer mit gleichen Stoffmengen ein: pH = 4,76",
      (v) =>
        v.säure === 10 &&
        v.base === 10 &&
        v.zugabe === 0 &&
        Math.abs(pufferPh(4.76, v.säure, v.base) - 4.76) <= 0.05,
    ),
    goal(
      "g-saeure",
      "Füge 2 mmol Salzsäure hinzu: der pH-Wert sinkt nur auf etwa 4,6",
      (v) => {
        const m = pufferMengen(v);
        return (
          v.säure === 10 &&
          v.base === 10 &&
          v.zugabe === 1 &&
          Math.abs(pufferPh(4.76, m.saeure, m.base) - 4.58) <= 0.05
        );
      },
    ),
    goal(
      "g-base",
      "Füge 2 mmol Natronlauge hinzu: der pH-Wert steigt nur auf etwa 4,9",
      (v) => {
        const m = pufferMengen(v);
        return (
          v.säure === 10 &&
          v.base === 10 &&
          v.zugabe === 2 &&
          Math.abs(pufferPh(4.76, m.saeure, m.base) - 4.94) <= 0.05
        );
      },
    ),
  ],
  view: {
    render: (v) => {
      const m = pufferMengen(v);
      const ph = pufferPh(4.76, m.saeure, m.base);
      const x = 46 + (432 * ph) / 14;
      let out = open("Puffer und pH-Wert");
      out += rect(40, 96, 440, 18, "lab-box", 'rx="9"');
      for (let i = 0; i <= 14; i += 1) {
        const xi = 46 + (432 * i) / 14;
        out += line(xi, 96, xi, 114, "lab-guide");
      }
      out += circle(x, 105, 11, "lab-fill-a-strong");
      out += text(x, 84, `pH = ${fmt(ph, 2)}`, "lab-text-big", "middle");
      out += rect(20, 152, 140, 96, "lab-box", 'rx="12"');
      out += text(90, 176, "Säure (HA)", "lab-text-small", "middle");
      out += text(90, 200, `${fmt(m.saeure, 0)} mmol`, "lab-text", "middle");
      out += rect(180, 152, 140, 96, "lab-box", 'rx="12"');
      out += text(250, 176, "Base (A⁻)", "lab-text-small", "middle");
      out += text(250, 200, `${fmt(m.base, 0)} mmol`, "lab-text", "middle");
      out += arrow(162, 200, 178, 200, "lab-side-a");
      out += text(90, 232, "HA + H₂O ⇌ H₃O⁺ + A⁻", "lab-text-small", "middle");
      out += infoBox(508, 170, [
        [`Zugabe: ${ZUGABEN[v.zugabe]}`, "lab-text-small"],
        [`pH vor der Zugabe: ${fmt(pufferPh(4.76, v.säure, v.base), 2)}`, "lab-text-small"],
        [`pH jetzt: ${fmt(ph, 2)}`, "lab-text-big"],
        [`Änderung: ${fmt(ph - pufferPh(4.76, v.säure, v.base), 2)}`, "lab-text-small"],
      ], "end");
      out += text(260, 300, "Die Säure bindet zugesetzte Base, die Base bindet zugesetzte Säure.", "lab-text-small", "middle");
      out += text(260, 318, "10 mmol Säure und 10 mmol Base ergeben zum Vergleich pH 4,76.", "lab-text-small", "middle");
      out += text(260, 336, "Je größer die Stoffmenge beider Seiten, desto kleiner die pH-Änderung.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

LABS.geschwindigkeit = geschwindigkeitLab;
LABS.kollisionen = kollisionenLab;
LABS.katalysator = katalysatorLab;
LABS.gleichgewicht = gleichgewichtLab;
LABS["ph-rechner"] = phRechnerLab;
LABS.puffer = pufferLab;
