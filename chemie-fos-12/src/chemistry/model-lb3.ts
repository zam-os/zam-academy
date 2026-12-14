/**
 * Chemie von Lernbereich 3 (Reaktionsgeschwindigkeit und chemisches
 * Gleichgewicht) an der Fachoberschule: die reinen Größen, die die Modelle
 * und die Aufgaben teilen. Jede Zahl steht genau einmal an einer Stelle,
 * damit Labor und Aufgabe nie um denselben Wert streiten.
 */
import { KW, pow10 } from "./model";

/** pH + pOH = 14 bei 25 °C (Schulniveau). */
const PH_SUMME = 14;

/** Gaskonstante in J/(mol·K) für das Modell der Aktivierungsenergie. */
const R_GAS = 8.314;

export interface SaeureEintrag {
  /** Name der Säure. */
  name: string;
  /** Formel in Unicode. */
  formel: string;
  /** pK_S-Wert; bei starken Säuren etwa −6. */
  pks: number;
  /** Starke Säure: nahezu vollständige Dissoziation. */
  stark: boolean;
  /** Alltagsprodukt, in dem die Säure wirkt. */
  produkt: string;
}

export interface BaseEintrag {
  name: string;
  formel: string;
  /** pK_B-Wert; bei starken Basen etwa −6. */
  pkb: number;
  stark: boolean;
  produkt: string;
}

/** Säuren mit ihren pK_S-Werten (gerundete Schulwerte). */
const SAEUREN: SaeureEintrag[] = [
  { name: "Salzsäure", formel: "HCl", pks: -6, stark: true, produkt: "Magensaft" },
  { name: "Schwefelsäure", formel: "H₂SO₄", pks: -3, stark: true, produkt: "Autobatterie" },
  { name: "Phosphorsäure", formel: "H₃PO₄", pks: 2.15, stark: false, produkt: "Cola, Rostentferner" },
  { name: "Methansäure", formel: "HCOOH", pks: 3.75, stark: false, produkt: "Ameisensäure" },
  { name: "Essigsäure", formel: "CH₃COOH", pks: 4.76, stark: false, produkt: "Speiseessig" },
  { name: "Kohlensäure", formel: "H₂CO₃", pks: 6.35, stark: false, produkt: "Sprudel, Brause" },
  { name: "Ammonium-Ion", formel: "NH₄⁺", pks: 9.25, stark: false, produkt: "Dünger, Stallmist" },
];

/** Basen mit ihren pK_B-Werten (gerundete Schulwerte). */
const BASEN: BaseEintrag[] = [
  { name: "Natronlauge", formel: "NaOH", pkb: -6, stark: true, produkt: "Abflussreiniger" },
  { name: "Carbonat-Ion", formel: "CO₃²⁻", pkb: 3.67, stark: false, produkt: "Soda, Kalklauge" },
  { name: "Ammoniak", formel: "NH₃", pkb: 4.75, stark: false, produkt: "Glasreiniger, Gülle" },
  { name: "Acetat-Ion", formel: "CH₃COO⁻", pkb: 9.24, stark: false, produkt: "Natriumacetat, Entkalker" },
];

/** Zustand eines Gleichgewichtsmodells A + B ⇌ C + D. */
export interface Gleichgewichtszustand {
  nA: number;
  nB: number;
  nC: number;
  nD: number;
  /** Geschwindigkeit der Hinreaktion in Teilchen pro Sekunde. */
  hin: number;
  /** Geschwindigkeit der Rückreaktion in Teilchen pro Sekunde. */
  rueck: number;
}

/**
 * Startmengen der drei Fälle: ohne Störung, Produkt zugegeben, Edukt entzogen.
 * Beide Störungen starten im Gleichgewicht des ungestörten Falls
 * (a = b = 20/3, c = d = 40/3), damit die Störung von derselben Lage aus
 * sichtbar wird. Fall 1 startet mit 10 C-Teilchen mehr: Nur so läuft nach der
 * Zugabe von Produkt C zuerst die Rückreaktion stärker. Fall 2 startet mit
 * 4 A-Teilchen weniger (a = 8/3): Im Gleichgewicht liegen nur rund 6,7
 * A-Teilchen vor, deshalb ist der Entzug kleiner als die Zugabe in Fall 1; die
 * Rückreaktion baut Produkt ab, C fällt von 13,3 auf rund 11,8 Teilchen.
 */
const GLEICHGEWICHTS_START = [
  { a: 20, b: 20, c: 0, d: 0 },
  { a: 20 / 3, b: 20 / 3, c: 70 / 3, d: 40 / 3 },
  { a: 8 / 3, b: 20 / 3, c: 40 / 3, d: 40 / 3 },
];

/** Gleichgewichtskonstante des Modells und Geschwindigkeitskonstante der Rückreaktion. */
const GLEICHGEWICHT_K = 4;
const GLEICHGEWICHT_K_RUECK = 1e-3;

const verlaufCache = new Map<number, Gleichgewichtszustand[]>();

/**
 * Rechnet den Verlauf des Gleichgewichts A + B ⇌ C + D nach dem
 * Geschwindigkeitsgesetz. Rückreaktion: v = k · c(C) · c(D); die Hinreaktion
 * ist um den Faktor K schneller, damit sich im Gleichgewicht beide
 * Geschwindigkeiten aufheben.
 */
function gleichgewichtsVerlauf(stoerung: number): Gleichgewichtszustand[] {
  const cached = verlaufCache.get(stoerung);
  if (cached) return cached;
  const start = GLEICHGEWICHTS_START[stoerung] ?? GLEICHGEWICHTS_START[0];
  const kf = GLEICHGEWICHT_K * GLEICHGEWICHT_K_RUECK;
  const kr = GLEICHGEWICHT_K_RUECK;
  const schritt = 0.5;
  const zustände: Gleichgewichtszustand[] = [];
  let a = start.a;
  let b = start.b;
  let c = start.c;
  let d = start.d;
  for (let i = 0; i <= 240; i += 1) {
    const hin = kf * a * b;
    const rueck = kr * c * d;
    zustände.push({ nA: a, nB: b, nC: c, nD: d, hin, rueck });
    const dx = (hin - rueck) * schritt;
    a = Math.max(0, a - dx);
    b = Math.max(0, b - dx);
    c = Math.max(0, c + dx);
    d = Math.max(0, d + dx);
  }
  verlaufCache.set(stoerung, zustände);
  return zustände;
}

/** K_W = 10⁻¹⁴ mol²/L² bei 25 °C (aus model.ts). */
function ionenprodukt(): number {
  return KW;
}

/** K_S aus dem pK_S-Wert. */
function saeurekonstante(pks: number): number {
  return 10 ** -pks;
}

/** K_B aus dem pK_B-Wert. */
function basenkonstante(pkb: number): number {
  return 10 ** -pkb;
}

/** pK_S des korrespondierenden Paares: pK_S + pK_B = 14. */
function pksAusPkb(pkb: number): number {
  return PH_SUMME - pkb;
}

/** K_S der korrespondierenden Säure aus K_B: K_S · K_B = K_W. */
function saeurekonstanteAusKb(kb: number): number {
  return KW / kb;
}

/**
 * Konzentration des Wasserstoffperoxids bei der Zersetzung
 * 2 H₂O₂ → 2 H₂O + O₂ in mol/L: c(t) = 0,2 mol/L · (1 − t/200 s)².
 */
function konzentrationPeroxid(t: number): number {
  const rest = Math.max(0, 1 - t / 200);
  return 0.2 * rest * rest;
}

/** Mittlere Reaktionsgeschwindigkeit Δc/Δt in mol/(L·s). */
function mittlereGeschwindigkeit(c1: number, c2: number, t1: number, t2: number): number {
  const dt = t2 - t1;
  return dt === 0 ? 0 : (c1 - c2) / dt;
}

/** Betrag der Tangentensteigung (momentane Geschwindigkeit) bei t. */
function tangentenGeschwindigkeit(t: number): number {
  return 0.002 * Math.max(0, 1 - t / 200);
}

/** Massenwirkungsgesetz: K = (Produkte) / (Edukte). */
function mwgWert(produkte: number[], edukte: number[]): number {
  const p = produkte.reduce((a, b) => a * b, 1);
  const e = edukte.reduce((a, b) => a * b, 1);
  return e === 0 ? 0 : p / e;
}

/** pH-Wert einer Lösung mit der Ionenkonzentration c in mol/L. */
function phWert(c: number): number {
  return c > 0 ? -Math.log10(c) : 0;
}

/** pOH-Wert zu einer Hydroxidkonzentration in mol/L: pOH = −lg c(OH⁻). */
function pohWert(c: number): number {
  return c > 0 ? -Math.log10(c) : 0;
}

/**
 * Oxoniumkonzentration einer schwachen Säure: x² + K_S · x − K_S · c = 0.
 */
function oxoniumKonzentration(c: number, ks: number): number {
  const disc = ks * ks + 4 * ks * c;
  return (-ks + Math.sqrt(disc)) / 2;
}

/** Hydroxidkonzentration einer schwachen Base: x² + K_B · x − K_B · c = 0. */
function hydroxidKonzentration(c: number, kb: number): number {
  return oxoniumKonzentration(c, kb);
}

/** pH-Wert einer schwachen Säure (gegeben sind c und pK_S). */
function phSchwacheSaeure(c: number, pks: number): number {
  return phWert(oxoniumKonzentration(c, saeurekonstante(pks)));
}

/** pH-Wert einer schwachen Base (gegeben sind c und pK_B). */
function phSchwacheBase(c: number, pkb: number): number {
  return phWert(KW / hydroxidKonzentration(c, basenkonstante(pkb)));
}

/**
 * Henderson-Hasselbalch: pH = pK_S + lg (n(Base) / n(Säure)).
 * Beide Stoffmengen müssen positiv sein: Ist eine Pufferseite verbraucht,
 * gibt es keinen Puffer mehr und damit auch keinen pH-Wert. Solche Fälle
 * werden abgewiesen, statt einen erfundenen Wert zu liefern.
 */
function pufferPh(pks: number, nSaeure: number, nBase: number): number {
  if (!(nSaeure > 0) || !(nBase > 0)) {
    throw new RangeError(
      `Pufferberechnung braucht auf beiden Seiten eine positive Stoffmenge: n(HA) = ${nSaeure}, n(A⁻) = ${nBase}`,
    );
  }
  return pks + Math.log10(nBase / nSaeure);
}

/**
 * Verhältnis zweier Reaktionsgeschwindigkeiten nach dem Modell der
 * Aktivierungsenergie (Arrhenius). Die Aktivierungsenergien stehen in J/mol.
 */
function geschwindigkeitsVerhaeltnis(ea1: number, t1: number, ea2: number, t2: number): number {
  const k1 = Math.exp(-ea1 / (R_GAS * (t1 + 273.15)));
  const k2 = Math.exp(-ea2 / (R_GAS * (t2 + 273.15)));
  return k1 / k2;
}

/** Anteil der Zusammenstöße, die bei der Temperatur genug Energie haben. */
function wirksamerAnteil(eaJmol: number, tempC: number): number {
  return Math.exp(-eaJmol / (R_GAS * (tempC + 273.15)));
}

/** Wissenschaftliche Schreibweise mit Dezimalkomma: 2,8 · 10⁴. */
function wissenschaftlich(wert: number, stellen = 1): string {
  if (!Number.isFinite(wert) || wert === 0) return "–";
  const exponent = Math.floor(Math.log10(Math.abs(wert)));
  const mantisse = wert / 10 ** exponent;
  return `${mantisse.toFixed(stellen).replace(".", ",")} · ${pow10(exponent)}`;
}

/** Zustand des Gleichgewichtsmodells zur Zeit t (in Sekunden). */
function gleichgewicht(stoerung: number, t: number): Gleichgewichtszustand {
  const verlauf = gleichgewichtsVerlauf(stoerung);
  const index = Math.min(verlauf.length - 1, Math.max(0, Math.round(t / 0.5)));
  return verlauf[index];
}

export const CHEMIE_LB3 = {
  PH_SUMME,
  SAEUREN,
  BASEN,
  ionenprodukt,
  /** "10⁻¹⁴" als Text. */
  ionenproduktText: (): string => pow10(-14),
  saeurekonstante,
  basenkonstante,
  pksAusPkb,
  saeurekonstanteAusKb,
  konzentrationPeroxid,
  mittlereGeschwindigkeit,
  tangentenGeschwindigkeit,
  mwgWert,
  phWert,
  pohWert,
  oxoniumKonzentration,
  hydroxidKonzentration,
  phSchwacheSaeure,
  phSchwacheBase,
  pufferPh,
  geschwindigkeitsVerhaeltnis,
  wirksamerAnteil,
  wissenschaftlich,
  gleichgewicht,
};
