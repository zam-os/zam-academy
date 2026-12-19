import { decimalPlaces, fmt } from "../exercises/format";
import type { LabDefinition, LabReadout } from "../model/types";
import { scale } from "../lab/reaction-view";

export const concentration = (millimoles: number, millilitres: number): number => millimoles / millilitres;
export const titreVolume = (probeMl: number, probeM: number, protons: number, titrantM: number): number =>
  (probeMl * probeM * protons) / titrantM;

const range = (key: string, label: string, min: number, max: number, step: number, value: number, unit: string) =>
  ({ type: "range" as const, key, label, min, max, step, value, unit, digits: decimalPlaces(step) });
const display = (key: string, label: string, compute: LabReadout["compute"], unit?: string, digits?: number) =>
  ({ key, label, compute, unit, digits });

const indicatorColors = [
  { max: 3, label: "rot", fill: "#ef4444" },
  { max: 6, label: "gelb bis orange", fill: "#fbbf24" },
  { max: 7, label: "grün", fill: "#4ade80" },
  { max: 10, label: "blau", fill: "#60a5fa" },
  { max: 14, label: "violett", fill: "#a78bfa" },
];

function indicatorColor(ph: number) {
  return indicatorColors.find(({ max }) => ph <= max) ?? indicatorColors[4];
}

export const indicatorLab: LabDefinition = {
  kind: "ph-skala",
  title: "Indikator und pH-Wert",
  intro: "Verschiebe den pH-Wert. Vergleiche die idealisierten Farben eines Universalindikators.",
  params: [range("ph", "pH-Wert", 0, 14, 1, 6, "")],
  readouts: [
    display("ph", "pH", (v) => v.ph),
    display("colour", "Typische Indikatorfarbe", ({ ph }) => indicatorColor(ph).label),
  ],
  goals: [
    { id: "sauer", text: "Zeige einen Messwert von pH 3 oder kleiner.", check: (v) => v.ph <= 3 },
    { id: "neutral", text: "Finde den Neutralpunkt bei Raumtemperatur.", check: (v) => v.ph === 7 },
    { id: "basisch", text: "Zeige einen Messwert von pH 11 oder größer.", check: (v) => v.ph >= 11 },
  ],
  view: {
    render: (v, r) => scale("Universalindikator", 0, 14, v.ph, `pH ${v.ph} · ${r.colour}`, ["0", "7", "14"], indicatorColor(v.ph).fill),
  },
};

export const concentrationLab: LabDefinition = {
  kind: "konzentration",
  title: "Stoffmenge und Volumen variieren",
  intro: "Verschiebe die Regler. Prüfe, wie sich c verändert, wenn nur das Endvolumen oder nur die Stoffmenge variiert.",
  params: [
    range("n", "Stoffmenge", 10, 100, 10, 20, "mmol"),
    range("volume", "Endvolumen", 100, 1000, 50, 250, "mL"),
  ],
  readouts: [display("c", "Stoffmengenkonzentration", (v) => concentration(v.n, v.volume), "mol/L", 3)],
  goals: [
    { id: "verduennen", text: "Verdopple das Startvolumen bei gleicher Stoffmenge.", check: (v) => v.n === 20 && v.volume === 500 },
    { id: "mehr-stoff", text: "Stelle bei 250 mL genau 0,2 mol/L ein.", check: (v) => v.n === 50 && v.volume === 250 },
    { id: "gleich", text: "Verdopple Stoffmenge und Volumen im Vergleich zum Start.", check: (v) => v.n === 40 && v.volume === 500 },
  ],
  view: {
    render: (_v, r) => scale("Stoffmengenkonzentration", 0, 1, Number(r.c), `c = ${fmt(Number(r.c), 3)} mol/L`, ["0", "0,25", "0,50", "0,75", "1"]),
  },
};

export const titrationLab: LabDefinition = {
  kind: "titration",
  title: "Äquivalenzpunkt einstellen",
  intro: "Gib im Modell Natronlauge zur Probe. Beobachte die Stoffmengenbilanz. Die Anzeige zeigt Teilchenmengen am Endpunkt, ohne pH-Kurve.",
  params: [
    { type: "choice", key: "volume", label: "Probenvolumen", value: 20, options: [10, 20, 25].map((value) => ({ value, label: `${value} mL` })) },
    range("dose", "Natronlauge (0,10 mol/L)", 0, 30, 0.5, 0, "mL"),
  ],
  readouts: [
    display("acid", "Oxonium-Überschuss im Modell", (v) => Math.max(0, v.volume * 0.05 - v.dose * 0.1), "mmol", 2),
    display("base", "Hydroxid-Überschuss im Modell", (v) => Math.max(0, v.dose * 0.1 - v.volume * 0.05), "mmol", 2),
    display("state", "Stoffmengenbilanz", (v) => v.dose === v.volume / 2 ? "Äquivalenzpunkt" : v.dose < v.volume / 2 ? "Vor dem Äquivalenzpunkt" : "Nach dem Äquivalenzpunkt"),
  ],
  goals: [10, 20, 25].map((volume) => ({
    id: `probe-${volume}`,
    text: `Finde den Äquivalenzpunkt für die ${volume}-mL-Probe.`,
    check: (v) => v.volume === volume && v.dose === titreVolume(volume, 0.05, 1, 0.1),
  })),
  view: {
    render: (v, r) => scale("Zugabe von Natronlauge", 0, 30, v.dose, `${fmt(v.dose, 1)} mL · ${r.state}`, ["0", "10", "20", "30 mL"]),
  },
};
