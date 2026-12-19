import type { LabDefinition, LabValues } from "../model/types";
import { fmt } from "../exercises/format";
import { clamp, handle, infoBox, line, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 5 (Bautechnik): which tasks belong to which
 * Gewerk, how the Gewerke follow each other on the site, how the U-value of
 * a wall arises from its layers and how a heat load is estimated.
 */

/** A number the way the German texts of this package write it. */
function z(value: number, digits = 2): string {
  return fmt(value, digits).replace(".", " ");
}

/** Splits a sentence into lines that fit the drawing. */
function wrap(content: string, max = 46): string[] {
  const out: string[] = [];
  let current = "";
  for (const word of content.split(" ")) {
    if (current && `${current} ${word}`.length > max) {
      out.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) out.push(current);
  return out;
}

// ─── 1 · Gewerke zuordnen ────────────────────────────────────────────────

interface GewerkInfo {
  name: string;
  bereich: string;
  anforderungen: string[];
}

/** Die Hauptgewerke und ihre Anforderungsprofile (Richtwerte für die Schule). */
const GEWERKE: Record<number, GewerkInfo> = {
  1: {
    name: "Rohbau",
    bereich: "Tragwerk und Bausubstanz",
    anforderungen: [
      "Tragfähigkeit, Wandstärken und Betonqualität nach Statik",
      "Gerüst, Kran und Schwertransport auf die Baustelle",
      "Frost- und Wetterfenster beim Betonieren und Vermörteln",
      "Aushärte- und Trocknungszeiten des Rohbaus",
    ],
  },
  2: {
    name: "Innenausbau",
    bereich: "Ausbau der Räume",
    anforderungen: [
      "Trockener und ebener Untergrund aus dem Rohbau",
      "Raumklima und Austrocknung vor dem Finish",
      "Öffnungen, Anschlagmaße und Toleranzen zu den technischen Gewerken",
      "Terminfolge: erst Technik und Estrich, dann Oberflächen",
    ],
  },
  3: {
    name: "Technische Gewerke",
    bereich: "Technik im Gebäude",
    anforderungen: [
      "Abgestimmte Leitungswege und Öffnungen in Wänden und Decken",
      "Anschlüsse an Hülle, Verteilung und Geräte",
      "Einbautoleranzen und Schutz der Leitungen im Rohbau",
      "Abstimmung mit dem Ausbau, Einregulierung und Inbetriebnahme",
    ],
  },
};

const GEWERK_OPTIONEN = [
  { value: 1, label: "Rohbau" },
  { value: 2, label: "Innenausbau" },
  { value: 3, label: "Technische Gewerke" },
];

interface BaustellenAufgabe {
  kurz: string;
  text: string;
  gewerk: number;
  hinweis: string;
}

/** Typische Aufgaben der Bautechnik und das Gewerk, das sie ausführt. */
const AUFGABEN: BaustellenAufgabe[] = [
  {
    kurz: "Bodenplatte",
    text: "Fundament und Bodenplatte herstellen",
    gewerk: 1,
    hinweis:
      "Fundament und Bodenplatte sind Bausubstanz und tragen das ganze Gebäude: das ist Rohbau.",
  },
  {
    kurz: "Putzarbeiten",
    text: "Putz aufbringen und Oberflächen herrichten",
    gewerk: 2,
    hinweis:
      "Der Putz gehört zum Ausbau der Räume und beginnt erst, wenn der Rohbau trocken ist.",
  },
  {
    kurz: "Heizungsleitungen",
    text: "Heizungs- und Wasserleitungen montieren",
    gewerk: 3,
    hinweis:
      "Heizung und Sanitär zählen zu den technischen Gewerken und laufen parallel zum Ausbau.",
  },
  {
    kurz: "Wandpfeiler",
    text: "Wandpfeiler, Wände und Decken herstellen",
    gewerk: 1,
    hinweis:
      "Wände und Decken sind Teil des Tragwerks; sie entstehen im Rohbau.",
  },
  {
    kurz: "Elektroverteilung",
    text: "Elektroverteilung einbauen und Leitungen verlegen",
    gewerk: 3,
    hinweis:
      "Elektro ist ein technisches Gewerk: Leitungswege werden schon im Rohbau geplant.",
  },
  {
    kurz: "Fenster und Türen",
    text: "Fenster und Türen einsetzen",
    gewerk: 2,
    hinweis:
      "Fenster und Türen gehören zum Innenausbau, auch wenn sie schon früh eingebaut werden.",
  },
];

const AUFGABE_OPTIONEN = AUFGABEN.map((aufgabe, index) => ({
  value: index + 1,
  label: aufgabe.text,
}));

/** Die Rückmeldung der Werkstatt: erst nach dem Prüfen gibt es eine Antwort. */
export function gewerkRueckmeldung(v: LabValues): string {
  const aufgabe = AUFGABEN[v.aufgabe - 1];
  if (v.geprueft !== 1) return "Wähle Aufgabe und Gewerk und prüfe dann deine Zuordnung.";
  if (v.gewerk === aufgabe.gewerk) return `Richtig: ${aufgabe.hinweis}`;
  return "Noch nicht: Vergleiche die Aufgabe mit dem Anforderungsprofil des gewählten Gewerks.";
}

/** Die Punkte: ein richtiges Gewerk mit geprüfter Zuordnung gibt einen Punkt. */
export function gewerkPunkte(v: LabValues): number {
  const aufgabe = AUFGABEN[v.aufgabe - 1];
  return v.geprueft === 1 && v.gewerk === aufgabe.gewerk ? 1 : 0;
}

export function gewerkeLab(): LabDefinition {
  return {
    kind: "bau-gewerke",
    title: "Gewerke und Anforderungsprofile",
    intro:
      "Ordne eine Aufgabe aus der Bautechnik dem passenden Gewerk zu: Rohbau, Innenausbau oder technische Gewerke. Prüfe danach das Anforderungsprofil.",
    params: [
      { key: "aufgabe", type: "choice", label: "Aufgabe", options: AUFGABE_OPTIONEN, value: 2 },
      { key: "gewerk", type: "choice", label: "Gewerk", options: GEWERK_OPTIONEN, value: 1 },
      { key: "geprueft", type: "state", value: 0, resetOnChange: true },
    ],
    readouts: [
      { key: "aufgabe", label: "Aufgabe", compute: (v) => AUFGABEN[v.aufgabe - 1].text },
      { key: "gewerk", label: "Gewerk", compute: (v) => GEWERKE[v.gewerk].name },
      {
        key: "bereich",
        label: "Tätigkeitsbereich",
        compute: (v) => GEWERKE[v.gewerk].bereich,
      },
      {
        key: "rueckmeldung",
        label: "Rückmeldung",
        emphasis: true,
        compute: (v) => gewerkRueckmeldung(v),
      },
    ],
    goals: [
      {
        id: "rohbau",
        text: "Ordne die Herstellung von Fundament und Bodenplatte dem Gewerk Rohbau zu.",
        check: (v) => v.aufgabe === 1 && v.gewerk === 1 && v.geprueft === 1,
      },
      {
        id: "technik",
        text: "Ordne die Montage der Heizungs- und Wasserleitungen den technischen Gewerken zu.",
        check: (v) => v.aufgabe === 3 && v.gewerk === 3 && v.geprueft === 1,
      },
      {
        id: "innenausbau",
        text: "Ordne das Aufbringen des Putzes dem Gewerk Innenausbau zu.",
        check: (v) => v.aufgabe === 2 && v.gewerk === 2 && v.geprueft === 1,
      },
    ],
    actions: [{ id: "pruefen", label: "Zuordnung prüfen", apply: () => ({ geprueft: 1 }) }],
    witnesses: {
      rohbau: { aufgabe: 1, gewerk: 1, geprueft: 1 },
      innenausbau: { aufgabe: 2, gewerk: 2, geprueft: 1 },
      technik: { aufgabe: 3, gewerk: 3, geprueft: 1 },
    },
    view: {
      render(v) {
        const aufgabe = AUFGABEN[v.aufgabe - 1];
        let svg = open(
          "Zuordnung einer Aufgabe aus der Bautechnik zu einem Gewerk mit Anforderungsprofil",
        );
        svg += text(20, 24, `Aufgabe: ${aufgabe.text}`, "lab-text lab-text-strong");
        GEWERK_OPTIONEN.forEach((option, index) => {
          const x = 15 + index * 168;
          const chosen = option.value === v.gewerk;
          svg += rect(x, 42, 160, 64, chosen ? "lab-fill-a" : "lab-shape", 'rx="6"');
          svg += text(
            x + 80,
            66,
            GEWERKE[option.value].name,
            chosen ? "lab-text-small lab-text-strong" : "lab-text-small",
            "middle",
          );
          svg += text(
            x + 80,
            86,
            GEWERKE[option.value].bereich,
            "lab-text-small",
            "middle",
          );
        });
        svg += text(
          20,
          122,
          `Deine Zuordnung: ${aufgabe.kurz} → ${GEWERKE[v.gewerk].name}`,
          "lab-text-small",
        );
        svg += text(
          20,
          144,
          `Anforderungsprofil „${GEWERKE[v.gewerk].name}" (Richtwerte)`,
          "lab-text lab-text-strong",
        );
        const profil = GEWERKE[v.gewerk].anforderungen
          .map((zeile) => `• ${zeile}`)
          .flatMap((zeile) => wrap(zeile, 76));
        svg += infoBox(
          20,
          166,
          profil.map((line) => [line, "lab-text-small"] as [string, string]),
        );
        svg += infoBox(
          20,
          258,
          wrap(gewerkRueckmeldung(v), 76).map((line) => [line, "lab-text-small"] as [string, string]),
        );
        svg += infoBox(
          20,
          310,
          [
            ["Schnittstellen entstehen, wo ein Gewerk die Anforderungen eines anderen trifft.", "lab-text-small"],
          ],
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 2 · Bauablaufplan ───────────────────────────────────────────────────

/** Feste Zeiten im Bauablaufplan: Baustelleneinrichtung und Bauübergabe. */
const EINRICHTUNG = 5;
const UEBERGABE = 3;

interface GewerkZeit {
  name: string;
  start: number;
  ende: number;
  kritisch: boolean;
}

/** Die Zeiten, an denen jedes Gewerk beginnt und endet. */
export function gewerkZeiten(v: LabValues): GewerkZeit[] {
  const dachEnde = EINRICHTUNG + v.rohbau + v.dach;
  const fassadeEnde = dachEnde + v.fassade;
  const ausbauEnde = dachEnde + v.ausbau;
  const technikStart = Math.max(fassadeEnde, ausbauEnde);
  const technikEnde = technikStart + v.technik;
  const lang = Math.max(v.fassade, v.ausbau);
  return [
    { name: "Einrichtung", start: 0, ende: EINRICHTUNG, kritisch: true },
    { name: "Rohbau", start: EINRICHTUNG, ende: EINRICHTUNG + v.rohbau, kritisch: true },
    { name: "Dach", start: EINRICHTUNG + v.rohbau, ende: dachEnde, kritisch: true },
    { name: "Fassade", start: dachEnde, ende: fassadeEnde, kritisch: v.fassade === lang },
    { name: "Innenausbau", start: dachEnde, ende: ausbauEnde, kritisch: v.ausbau === lang },
    { name: "Technische Gewerke", start: technikStart, ende: technikEnde, kritisch: true },
    { name: "Bauübergabe", start: technikEnde, ende: technikEnde + UEBERGABE, kritisch: true },
  ];
}

/** Gesamtbauzeit: Nur der längere der beiden parallelen Zweige zählt. */
export function bauzeit(v: LabValues): number {
  return EINRICHTUNG + v.rohbau + v.dach + Math.max(v.fassade, v.ausbau) + v.technik + UEBERGABE;
}

/** Die Pufferzeit des kürzeren parallelen Zweigs. */
export function pufferzeit(v: LabValues): number {
  return Math.abs(v.fassade - v.ausbau);
}

/** Der kritische Pfad: die längste Kette durch die Gewerke. */
export function kritischerPfad(v: LabValues): string {
  if (v.fassade > v.ausbau) return "Einrichtung → Rohbau → Dach → Fassade → Technik → Übergabe";
  if (v.ausbau > v.fassade) return "Einrichtung → Rohbau → Dach → Innenausbau → Technik → Übergabe";
  return "Einrichtung → Rohbau → Dach → Fassade und Ausbau → Technik → Übergabe";
}

export function ablaufplanLab(): LabDefinition {
  return {
    kind: "bau-ablaufplan",
    title: "Bauablaufplan und kritischer Pfad",
    intro:
      "Plane die Gewerke eines kleinen Bauprojekts: Nach dem Dach laufen Fassade und Innenausbau parallel. Beobachte, wie Bauzeit, kritischer Pfad und Pufferzeit reagieren.",
    params: [
      { key: "rohbau", type: "range", label: "Rohbau", unit: "Tage", min: 10, max: 40, step: 1, value: 20 },
      { key: "dach", type: "range", label: "Dach", unit: "Tage", min: 4, max: 20, step: 1, value: 8 },
      { key: "fassade", type: "range", label: "Fassade", unit: "Tage", min: 5, max: 25, step: 1, value: 15 },
      { key: "ausbau", type: "range", label: "Innenausbau", unit: "Tage", min: 8, max: 30, step: 1, value: 12 },
      { key: "technik", type: "range", label: "Technische Gewerke", unit: "Tage", min: 5, max: 25, step: 1, value: 10 },
    ],
    readouts: [
      { key: "bauzeit", label: "Gesamtbauzeit", unit: "Tage", digits: 0, compute: (v) => bauzeit(v) },
      { key: "puffer", label: "Pufferzeit", unit: "Tage", digits: 0, emphasis: true, compute: (v) => pufferzeit(v) },
      { key: "pfad", label: "Kritischer Pfad", compute: (v) => kritischerPfad(v) },
    ],
    goals: [
      {
        id: "kritischer-pfad",
        text: "Bringe den Innenausbau auf den kritischen Pfad: Er muss länger dauern als die Fassade.",
        check: (v) => v.ausbau > v.fassade,
      },
      {
        id: "puffer",
        text: "Erzeuge eine Pufferzeit von mindestens 5 Tagen im parallelen Zweig.",
        check: (v) => pufferzeit(v) >= 5,
      },
      {
        id: "kurz",
        text: "Bringe die Gesamtbauzeit auf höchstens 58 Tage.",
        check: (v) => bauzeit(v) <= 58,
      },
    ],
    witnesses: {
      "kritischer-pfad": { fassade: 8, ausbau: 14 },
      puffer: { fassade: 8, ausbau: 14 },
      kurz: { fassade: 12, ausbau: 12 },
    },
    view: {
      render(v) {
        const skala = 350 / 130;
        const x = (tage: number) => 150 + tage * skala;
        const zeilen = gewerkZeiten(v);
        let svg = open(
          "Bauablaufplan als Balkenplan mit kritischem Pfad, Pufferzeit und Gesamtbauzeit",
        );
        svg += text(20, 20, "Bauablaufplan: Tage ab Baustart", "lab-text lab-text-strong");
        svg += line(150, 42, 500, 42, "lab-axis");
        [0, 30, 60, 90, 120].forEach((tage) => {
          svg += line(x(tage), 38, x(tage), 46, "lab-axis");
          svg += text(x(tage), 34, String(tage), "lab-text-tick", "middle");
        });
        const dachEnde = EINRICHTUNG + v.rohbau + v.dach;
        const kurzEnde = Math.min(dachEnde + v.fassade, dachEnde + v.ausbau);
        const langEnde = Math.max(dachEnde + v.fassade, dachEnde + v.ausbau);
        const reihe = v.fassade > v.ausbau ? 4 : 3;
        // Der Puffer liegt hinter dem kürzeren Zweig und wird vor den Zeilen gezeichnet,
        // damit Balken und Tageszahlen darüber liegen.
        if (langEnde > kurzEnde) {
          svg += rect(x(kurzEnde), 54 + reihe * 27, x(langEnde) - x(kurzEnde), 16, "lab-dashed", 'rx="3"');
        }
        zeilen.forEach((zeile, index) => {
          const y = 54 + index * 27;
          const breite = Math.max(2, x(zeile.ende) - x(zeile.start));
          svg += text(20, y + 12, zeile.name, "lab-text-small");
          svg += rect(
            x(zeile.start),
            y,
            breite,
            16,
            zeile.kritisch ? "lab-fill-a" : "lab-fill-b",
            'rx="3"',
          );
          svg += text(x(zeile.ende) + 5, y + 12, String(zeile.ende - zeile.start), "lab-text-small");
        });
        if (langEnde > kurzEnde && x(langEnde) - x(kurzEnde) > 90) {
          svg += text(
            (x(kurzEnde) + x(langEnde)) / 2,
            54 + reihe * 27 + 12,
            "Puffer",
            "lab-text-small",
            "middle",
          );
        }
        svg += text(
          20,
          258,
          `Gesamtbauzeit: ${bauzeit(v)} Tage · Pufferzeit: ${pufferzeit(v)} Tage`,
          "lab-text lab-text-strong",
        );
        wrap(kritischerPfad(v), 52).forEach((zeile, index) => {
          svg += text(20, 280 + index * 18, zeile, "lab-text-small");
        });
        svg += text(
          20,
          322,
          "Nur Gewerke auf dem kritischen Pfad verschieben den Fertigstellungstermin.",
          "lab-text-small",
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 3 · U-Wert ───────────────────────────────────────────────────────────

/** Die Wärmeübergangswiderstände (Richtwerte für senkrechte Flächen). */
const R_SI = 0.13;
const R_SE = 0.04;

/** Der Wandaufbau beginnt hier; 8 Pixel entsprechen 1 cm Schichtdicke. */
const WAND_X0 = 20;
const PX_PRO_CM = 8;

interface Schicht {
  name: string;
  dickeCm: number;
  lambda: number;
  variabel?: boolean;
}

interface Wandaufbau {
  name: string;
  schichten: Schicht[];
  hinweis: string;
}

/** Typische Wandaufbauten mit Richtwerten für Wärmeleitfähigkeit. */
const WANDAUFBAUTEN: Wandaufbau[] = [
  {
    name: "Außenwand mit Dämmung",
    schichten: [
      { name: "Außenputz", dickeCm: 1.5, lambda: 1.0 },
      { name: "Mauerwerk", dickeCm: 24, lambda: 0.35 },
      { name: "Mineralwolle", dickeCm: 16, lambda: 0.04, variabel: true },
    ],
    hinweis:
      "Mehr Dämmstärke senkt den U-Wert: Der Anteil der Dämmung am Gesamtwiderstand wächst mit d/λ.",
  },
  {
    name: "Außenwand ohne Dämmung",
    schichten: [
      { name: "Außenputz", dickeCm: 1.5, lambda: 1.0 },
      { name: "Mauerwerk", dickeCm: 24, lambda: 0.35 },
    ],
    hinweis:
      "Ohne Dämmung tragen nur Putz, Mauerwerk und die beiden Übergangswiderstände den Wärmeschutz.",
  },
  {
    name: "Holzfaser-Außenwand",
    schichten: [
      { name: "Außenputz", dickeCm: 1.5, lambda: 1.0 },
      { name: "Holzfaserdämmung", dickeCm: 16, lambda: 0.045, variabel: true },
      { name: "Sperrholz", dickeCm: 2, lambda: 0.13 },
    ],
    hinweis:
      "Holzfaser dämmt gut, kostet aber mehr je Quadratmeter. Maßgeblich ist der Anteil d/λ am Gesamtwiderstand.",
  },
];

/** Der Wandaufbau, den die Wahl im Labor zeigt. */
export function wandaufbau(v: LabValues): Wandaufbau {
  return WANDAUFBAUTEN[v.aufbau - 1];
}

/** Die Schichten mit der eingestellten Dämmstärke. */
export function schichten(v: LabValues): Schicht[] {
  return wandaufbau(v).schichten.map((schicht) =>
    schicht.variabel ? { ...schicht, dickeCm: v.dicke } : schicht,
  );
}

/** Der Wärmedurchgangswiderstand einer Schicht: R = d/λ. */
export function schichtR(schicht: Schicht): number {
  return schicht.dickeCm / 100 / schicht.lambda;
}

/** Der gesamte Wärmedurchgangswiderstand: Rsi + Σ d/λ + Rse. */
export function gesamtR(v: LabValues): number {
  return R_SI + R_SE + schichten(v).reduce((summe, schicht) => summe + schichtR(schicht), 0);
}

/** Der U-Wert: U = 1/R. */
export function uWert(v: LabValues): number {
  return 1 / gesamtR(v);
}

/** Der Richtwert für Außenwände, auf den der U-Wert geprüft wird. */
export const U_ANFORDERUNG = 0.24;

/** Wo die Dämmschicht im Bild beginnt: alles davor liegt links davon. */
function daemmungStartX(v: LabValues): number {
  let x = WAND_X0;
  for (const schicht of wandaufbau(v).schichten) {
    if (schicht.variabel) break;
    x += PX_PRO_CM * schicht.dickeCm;
  }
  return x;
}

export function uWertLab(): LabDefinition {
  return {
    kind: "bau-u-wert",
    title: "U-Wert einer Außenwand",
    intro:
      "Stelle einen Wandaufbau aus Schichten zusammen und berechne daraus den U-Wert. Ziehe den Punkt in der Dämmschicht, um ihre Stärke zu ändern.",
    params: [
      {
        key: "aufbau",
        type: "choice",
        label: "Wandaufbau",
        options: WANDAUFBAUTEN.map((wand, index) => ({ value: index + 1, label: wand.name })),
        value: 1,
      },
      {
        key: "dicke",
        type: "range",
        label: "Dämmstoffdicke",
        unit: "cm",
        min: 4,
        max: 30,
        step: 1,
        value: 8,
        digits: 0,
        showIf: (v) => wandaufbau(v).schichten.some((schicht) => schicht.variabel),
      },
    ],
    readouts: [
      {
        key: "r",
        label: "Wärmedurchgangswiderstand R",
        unit: "m²·K/W",
        digits: 2,
        compute: (v) => gesamtR(v),
      },
      {
        key: "u",
        label: "U-Wert",
        unit: "W/(m²·K)",
        digits: 2,
        emphasis: true,
        compute: (v) => uWert(v),
      },
      {
        key: "anforderung",
        label: "Richtwert Außenwand",
        compute: (v) =>
          uWert(v) <= U_ANFORDERUNG
            ? `erfüllt (U ≤ ${z(U_ANFORDERUNG, 2)} W/(m²·K))`
            : `nicht erfüllt (U ≤ ${z(U_ANFORDERUNG, 2)} W/(m²·K))`,
      },
      {
        key: "verlust",
        label: "Wärmeverlust bei 100 m² und 30 K",
        unit: "W",
        digits: 0,
        compute: (v) => Math.round(uWert(v) * 100 * 30),
      },
    ],
    goals: [
      {
        id: "anforderung",
        text: "Senke den U-Wert der Außenwand mit Dämmung auf höchstens 0,24 W/(m²·K).",
        check: (v) => v.aufbau === 1 && uWert(v) <= U_ANFORDERUNG,
      },
      {
        id: "ohne-daemmung",
        text: "Zeige, dass die Außenwand ohne Dämmung den Richtwert deutlich verfehlt.",
        check: (v) => v.aufbau === 2 && uWert(v) >= 1,
      },
      {
        id: "holzfaser",
        text: "Bringe die Holzfaser-Außenwand auf höchstens 0,26 W/(m²·K).",
        check: (v) => v.aufbau === 3 && uWert(v) <= 0.26,
      },
    ],
    witnesses: {
      anforderung: { aufbau: 1, dicke: 14 },
      "ohne-daemmung": { aufbau: 2, dicke: 8 },
      holzfaser: { aufbau: 3, dicke: 16 },
    },
    view: {
      render(v) {
        const liste = schichten(v);
        let svg = open(
          "Wandaufbau mit Schichten, Wärmedurchgangswiderstand und U-Wert",
        );
        svg += text(20, 22, `Wandaufbau: ${wandaufbau(v).name}`, "lab-text lab-text-strong");
        const bandY = 40;
        const bandH = 56;
        let x = WAND_X0;
        liste.forEach((schicht) => {
          const breite = PX_PRO_CM * schicht.dickeCm;
          svg += rect(
            x,
            bandY,
            breite,
            bandH,
            schicht.variabel ? "lab-fill-a" : "lab-fill-b",
            'rx="3"',
          );
          if (schicht.variabel) {
            svg += handle(
              "daemmung",
              x + breite / 2,
              bandY + bandH / 2,
              "Dämmstoffdicke ändern",
            );
          }
          if (breite > 62) {
            svg += text(x + breite / 2, bandY + bandH / 2 + 4, schicht.name, "lab-text-small", "middle");
          }
          x += breite;
        });
        svg += line(WAND_X0, bandY - 6, WAND_X0, bandY + bandH + 6, "lab-axis");
        svg += line(x, bandY - 6, x, bandY + bandH + 6, "lab-axis");
        svg += text(WAND_X0, bandY + bandH + 20, "außen (Rse)", "lab-text-small");
        svg += text(x, bandY + bandH + 20, "innen (Rsi)", "lab-text-small", "end");
        svg += text(20, 138, "Schichten (Richtwerte)", "lab-text lab-text-strong");
        liste.forEach((schicht, index) => {
          svg += text(
            20,
            158 + index * 18,
            `${schicht.name} · ${z(schicht.dickeCm, 1)} cm · λ = ${z(schicht.lambda, 2)} W/(m·K) · R = ${z(schichtR(schicht), 2)} m²·K/W`,
            "lab-text-small",
          );
        });
        svg += text(20, 224, `R gesamt = ${z(gesamtR(v), 2)} m²·K/W`, "lab-text lab-text-strong");
        svg += text(20, 246, `U-Wert = ${z(uWert(v), 2)} W/(m²·K)`, "lab-text-big");
        svg += text(
          20,
          268,
          `Richtwert Außenwand: U ≤ ${z(U_ANFORDERUNG, 2)} W/(m²·K)`,
          "lab-text-small",
        );
        svg += text(
          20,
          288,
          uWert(v) <= U_ANFORDERUNG
            ? "Der U-Wert erfüllt den Richtwert."
            : "Der U-Wert verfehlt den Richtwert.",
          "lab-text lab-text-strong",
        );
        wrap(wandaufbau(v).hinweis, 58).forEach((zeile, index) => {
          svg += text(20, 310 + index * 17, zeile, "lab-text-small");
        });
        return `${svg}</svg>`;
      },
      handles: {
        daemmung: {
          x: "dicke",
          drag: (p, values) => ({
            dicke: clamp(Math.round((p.x - daemmungStartX(values)) / PX_PRO_CM), 4, 30),
          }),
        },
      },
    },
  };
}

// ─── 4 · Heizlast und Nachhaltigkeit ─────────────────────────────────────

interface RaumTyp {
  name: string;
  kennwert: number;
}

interface AnlageTyp {
  name: string;
  faktor: number;
}

/** Kennwerte der Heizlast je Raumtyp (Richtwerte der Schule). */
const RAUMTYPEN: RaumTyp[] = [
  { name: "Wohnen", kennwert: 60 },
  { name: "Küche", kennwert: 120 },
  { name: "Schlafen", kennwert: 45 },
  { name: "Bad", kennwert: 100 },
];

/** Die Anlagen: Wirkungsgrad beziehungsweise Leistungszahl bestimmen den Energieeinsatz. */
const ANLAGEN: AnlageTyp[] = [
  { name: "Heizkessel, η = 0,90", faktor: 1 / 0.9 },
  { name: "Wärmepumpe, LZ = 3,3", faktor: 1 / 3.3 },
  { name: "Pelletkessel, η = 0,85", faktor: 1 / 0.85 },
];

/** Die Heizlast: Kennwert mal Fläche. */
export function heizlast(v: LabValues): number {
  return RAUMTYPEN[v.raum - 1].kennwert * v.flaeche;
}

/** Die Auslegungsleistung mit dem Zuschlag. */
export function auslegung(v: LabValues): number {
  return heizlast(v) * v.faktor;
}

/** Der Energieeinsatz der gewählten Anlage. */
export function energieeinsatz(v: LabValues): number {
  return auslegung(v) * ANLAGEN[v.system - 1].faktor;
}

/** Das Urteil zur gewählten Anlagenleistung. */
export function anlageUrteil(v: LabValues): string {
  const bedarf = auslegung(v);
  const anlage = v.anlage * 1000;
  if (anlage < bedarf) {
    return `zu klein: ${z(v.anlage, 1)} kW für ${z(bedarf / 1000, 2)} kW Bedarf`;
  }
  if (anlage > bedarf * 2) {
    return `überdimensioniert: ${z(v.anlage, 1)} kW für ${z(bedarf / 1000, 2)} kW Bedarf`;
  }
  return `passend: ${z(v.anlage, 1)} kW für ${z(bedarf / 1000, 2)} kW Bedarf`;
}

export function heizlastLab(): LabDefinition {
  return {
    kind: "bau-heizlast",
    title: "Heizlast und Energieeinsatz",
    intro:
      "Berechne die Heizlast eines Raums aus Fläche und Kennwert, vergleiche sie mit der Anlagenleistung und prüfe, wie das Wärmeerzeugungssystem den Energieeinsatz verändert.",
    params: [
      {
        key: "raum",
        type: "choice",
        label: "Raumtyp",
        options: RAUMTYPEN.map((typ, index) => ({
          value: index + 1,
          label: `${typ.name} (Kennwert ${typ.kennwert} W/m²)`,
        })),
        value: 1,
      },
      { key: "flaeche", type: "range", label: "Fläche", unit: "m²", min: 5, max: 60, step: 1, value: 18 },
      {
        key: "faktor",
        type: "range",
        label: "Auslegungszuschlag",
        unit: "",
        min: 1,
        max: 1.4,
        step: 0.1,
        value: 1,
        digits: 1,
      },
      {
        key: "system",
        type: "choice",
        label: "Wärmeerzeugung",
        options: ANLAGEN.map((anlage, index) => ({ value: index + 1, label: anlage.name })),
        value: 1,
      },
      { key: "anlage", type: "range", label: "Anlagenleistung", unit: "kW", min: 2, max: 30, step: 1, value: 6 },
    ],
    readouts: [
      { key: "heizlast", label: "Heizlast", unit: "kW", digits: 2, compute: (v) => heizlast(v) / 1000 },
      {
        key: "auslegung",
        label: "Auslegungsleistung",
        unit: "kW",
        digits: 2,
        compute: (v) => auslegung(v) / 1000,
      },
      {
        key: "energie",
        label: "Energieeinsatz",
        unit: "kW",
        digits: 2,
        emphasis: true,
        compute: (v) => energieeinsatz(v) / 1000,
      },
      { key: "urteil", label: "Anlagenleistung", compute: (v) => anlageUrteil(v) },
    ],
    goals: [
      {
        id: "wohnraum",
        text: "Berechne die Heizlast eines Wohnraums mit 24 m² Fläche (Kennwert 60 W/m²): 1,44 kW.",
        check: (v) => v.raum === 1 && v.flaeche === 24 && heizlast(v) === 1440,
      },
      {
        id: "bad",
        text: "Zeige, dass ein Bad mit 12 m² Fläche eine Heizlast über 1 kW braucht.",
        check: (v) => v.raum === 4 && v.flaeche === 12 && heizlast(v) > 1000,
      },
      {
        id: "waermepumpe",
        text: "Zeige, dass die Wärmepumpe den Energieeinsatz gegenüber dem Heizkessel um mehr als zwei Drittel senkt.",
        check: (v) => v.system === 2 && energieeinsatz(v) <= 0.35 * auslegung(v),
      },
    ],
    witnesses: {
      wohnraum: { raum: 1, flaeche: 24, faktor: 1, system: 1, anlage: 6 },
      bad: { raum: 4, flaeche: 12, faktor: 1, system: 1, anlage: 6 },
      waermepumpe: { raum: 1, flaeche: 24, faktor: 1, system: 2, anlage: 6 },
    },
    view: {
      render(v) {
        const werte = [
          { name: "Heizlast", wert: heizlast(v) },
          { name: "Auslegung", wert: auslegung(v) },
          { name: "Energie", wert: energieeinsatz(v) },
        ];
        const max = Math.max(...werte.map((balken) => balken.wert), 1);
        let svg = open(
          "Heizlast, Auslegungsleistung und Energieeinsatz eines Raums als Balkenvergleich",
        );
        svg += text(
          20,
          22,
          `${RAUMTYPEN[v.raum - 1].name} · ${v.flaeche} m² · Kennwert ${RAUMTYPEN[v.raum - 1].kennwert} W/m²`,
          "lab-text lab-text-strong",
        );
        werte.forEach((balken, index) => {
          const y = 34 + index * 30;
          const breite = (280 * balken.wert) / max;
          svg += text(20, y + 13, balken.name, "lab-text-small");
          svg += rect(170, y, breite, 18, index === 2 ? "lab-fill-a" : "lab-fill-b", 'rx="3"');
          svg += text(500, y + 13, `${z(balken.wert / 1000, 2)} kW`, "lab-text-small", "end");
        });
        svg += text(20, 142, `Anlagenleistung: ${anlageUrteil(v)}`, "lab-text lab-text-strong");
        const einsparung = Math.round(
          (1 - ANLAGEN[v.system - 1].faktor / ANLAGEN[0].faktor) * 100,
        );
        const vergleich =
          einsparung >= 0
            ? `Gegenüber dem Heizkessel spart das System ${einsparung} % des Energieeinsatzes.`
            : `Gegenüber dem Heizkessel braucht das System ${Math.abs(einsparung)} % mehr Energie.`;
        svg += infoBox(
          20,
          176,
          [
            ...wrap(
              `Energieeinsatz mit ${ANLAGEN[v.system - 1].name}: ${z(energieeinsatz(v) / 1000, 2)} kW für ${z(auslegung(v) / 1000, 2)} kW Wärme.`,
              70,
            ),
            ...wrap(vergleich, 70),
          ].map((line) => [line, "lab-text-small"] as [string, string]),
        );
        svg += infoBox(
          20,
          250,
          [
            ...wrap(
              "Maßnahmen wirken an verschiedenen Stellen: Dämmung und Fenster senken die Heizlast, die Wärmepumpe den Energieeinsatz.",
              70,
            ),
            ...wrap(
              "Kennwerte sind Richtwerte der Schule; für den Nachweis zählt der Gebäudekennwert.",
              70,
            ),
          ].map((line) => [line, "lab-text-small"] as [string, string]),
        );
        return `${svg}</svg>`;
      },
    },
  };
}
