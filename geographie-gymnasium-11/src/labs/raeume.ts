import { fmtDe } from "../figures/draw";
import {
  agePyramidSvg,
  continentalClimateSvg,
  damConflictSvg,
  oceaniaVulnerabilitySvg,
  ogallalaSoilSvg,
  travelSustainabilitySvg,
  usaCrossSectionSvg,
} from "../figures/models";
import { choice, num, range, readout, str, type LabDef } from "./core";

export const usaReliefKlima: LabDef = {
  id: "usa-relief-klima",
  title: "US-Reliefbarrieren und Luftmassen steuern",
  intro: "Verändere die Gebirgshöhe im Westen und schalte zwischen Westwind-Steigungsregen und Nord-Süd-Luftmassenaustausch um.",
  note: "Didaktisches Kausalprofil entlang 40° N (ohne West-Ost-Querriegel wie die europäischen Alpen).",
  initial: () => ({ reliefScale: 60, airMode: "westwind" }),
  goals: [
    { text: "Erzeuge bei starker Gebirgshöhe (≥ 90 %) einen Luv-Niederschlag von ≥ 1450 mm an der Pazifikseite.", reached: (s) => num(s, "reliefScale") >= 90 },
    { text: "Senke den Niederschlag im Regenschatten (Großes Becken) auf unter 260 mm.", reached: (s) => 750 - num(s, "reliefScale") * 5.2 < 260 },
    { text: "Schalte auf den meridionalen Nord-Süd-Austausch zwischen Kanada und Golfküste um.", reached: (s) => str(s, "airMode") === "meridional" },
  ],
  witnesses: [
    { reliefScale: 90, airMode: "westwind" },
    { reliefScale: 100, airMode: "westwind" },
    { reliefScale: 60, airMode: "meridional" },
  ],
  render: (s) => {
    const scale = num(s, "reliefScale");
    const airMode = str(s, "airMode") as "westwind" | "meridional";
    const westRain = Math.round(500 + scale * 11);
    const leeRain = Math.round(750 - scale * 5.2);
    const plainsRain = Math.round(620 - scale * 2.1);
    const eastRain = 1150;
    return (
      choice("airMode", "Luftmassen-Fokus", airMode, [
        ["westwind", "Westwind (Luv & Lee im Westen)"],
        ["meridional", "Nord-Süd-Korridor (Arktis vs. Golf)"],
      ]) +
      range("reliefScale", "Höhe der Westkordilleren", scale, 20, 100, 10, `${fmtDe(scale, 0)} %`) +
      usaCrossSectionSvg(westRain, leeRain, plainsRain, eastRain, airMode) +
      readout(
        `Pazifik-Luv: <strong>${fmtDe(westRain, 0)} mm</strong> · Großes Becken (Lee): <strong>${fmtDe(leeRain, 0)} mm</strong> · Great Plains: <strong>${fmtDe(plainsRain, 0)} mm</strong>`,
        leeRain < 260 ? "warn" : "",
      )
    );
  },
};

export const agrobusinessWasser: LabDef = {
  id: "agrobusiness-wasser",
  title: "Ogallala-Grundwasser und Bodenerosion steuern",
  intro: "Vergleiche Hochdrucksprinkler und Monokultur mit sparsamer Tropftechnik und Fruchtwechsel in den Great Plains.",
  note: "Natürliche Neubildung des Ogallala-Aquifers im Modell: 20 mm/Jahr.",
  initial: () => ({ technik: "hochdruck", intensitaet: 80, frucht: "mono" }),
  goals: [
    {
      text: "Begrenze das Grundwasserdefizit auf höchstens 20 mm/Jahr (Bilanz ≥ −20 mm).",
      reached: (s) => 20 - Math.round((str(s, "technik") === "hochdruck" ? 1.0 : 0.48) * num(s, "intensitaet")) >= -20,
    },
    {
      text: "Erreiche eine ausgeglichene oder positive Grundwasserbilanz (Entnahme ≤ 20 mm).",
      reached: (s) => Math.round((str(s, "technik") === "hochdruck" ? 1.0 : 0.48) * num(s, "intensitaet")) <= 20,
    },
    {
      text: "Senke den Erosionsdruck durch Fruchtwechsel unter 25 Punkte.",
      reached: (s) => Math.round(num(s, "intensitaet") * 0.65 * (str(s, "frucht") === "wechsel" ? 0.5 : 1.0)) < 25,
    },
  ],
  witnesses: [
    { technik: "tropf", intensitaet: 80, frucht: "mono" },
    { technik: "tropf", intensitaet: 40, frucht: "mono" },
    { technik: "hochdruck", intensitaet: 60, frucht: "wechsel" },
  ],
  render: (s) => {
    const technik = str(s, "technik") as "hochdruck" | "tropf";
    const intensitaet = num(s, "intensitaet");
    const frucht = str(s, "frucht") as "mono" | "wechsel";
    const neubildung = 20;
    const entnahme = Math.round((technik === "hochdruck" ? 1.0 : 0.48) * intensitaet);
    const bilanz = neubildung - entnahme;
    const erosion = Math.round(intensitaet * 0.65 * (frucht === "wechsel" ? 0.5 : 1.0));
    return (
      choice("technik", "Bewässerungstechnik", technik, [
        ["hochdruck", "Hochdruck-Sprinkler"],
        ["tropf", "Niederdruck-Tropfbewässerung"],
      ]) +
      choice("frucht", "Anbauform", frucht, [
        ["mono", "Mais-Monokultur"],
        ["wechsel", "Vielfältige Fruchtfolge + Direktsaat"],
      ]) +
      range("intensitaet", "Anbau- & Beregnungsintensität", intensitaet, 40, 120, 10, `${fmtDe(intensitaet, 0)} %`) +
      ogallalaSoilSvg(entnahme, neubildung, erosion, technik === "tropf" ? "Tropftechnik" : "Hochdruck") +
      readout(
        `Grundwasser-Bilanz: <strong>${bilanz > 0 ? `+${fmtDe(bilanz, 0)}` : fmtDe(bilanz, 0)} mm/Jahr</strong> · Erosionsdruck: <strong>${fmtDe(erosion, 0)} Pkt.</strong>`,
        bilanz >= 0 && erosion < 25 ? "good" : bilanz < -30 ? "warn" : "",
      )
    );
  },
};

export const kontinentalklimaLabor: LabDef = {
  id: "kontinentalklima-labor",
  title: "Kontinentalität von Westeuropa nach Ostsibirien messen",
  intro: "Verschiebe die Entfernung vom Atlantik und die Sommerwärme und beobachte Amplitude, Winterkälte und Agrargrenze.",
  note: "Vereinfachter Ost-West-Gradient; reale Gebirge und lokale Kältebecken können Werte weiter verschärfen.",
  initial: () => ({ distKm: 1700, summerWarmth: 18 }),
  goals: [
    {
      text: "Erreiche in Ostsibirien (≥ 5200 km) eine Jahresamplitude von mindestens 52 K.",
      reached: (s) => {
        const d = num(s, "distKm");
        const janEast = Math.round(6 - (d / 6200) * 45);
        return d >= 5200 && num(s, "summerWarmth") - janEast >= 52;
      },
    },
    {
      text: "Senke das Januarmittel im Osten unter −34 °C.",
      reached: (s) => Math.round(6 - (num(s, "distKm") / 6200) * 45) < -34,
    },
    {
      text: "Stelle ein gemäßigteres Übergangsklima des westlichen Agrardreiecks ein (≤ 1200 km und Sommer ≥ 20 °C).",
      reached: (s) => num(s, "distKm") <= 1200 && num(s, "summerWarmth") >= 20,
    },
  ],
  witnesses: [
    { distKm: 5200, summerWarmth: 21 },
    { distKm: 6200, summerWarmth: 19 },
    { distKm: 1200, summerWarmth: 20 },
  ],
  render: (s) => {
    const dist = num(s, "distKm");
    const summer = num(s, "summerWarmth");
    const janEast = Math.round(6 - (dist / 6200) * 45);
    const amp = summer - janEast;
    const eastLabel =
      dist <= 1200
        ? "Messstation\n(Übergang)"
        : dist <= 3200
          ? "Messstation\n(Westsibirien)"
          : dist <= 4700
            ? "Messstation\n(Mittelsibirien)"
            : "Messstation\n(Ostsibirien)";
    const zone =
      janEast < -28
        ? "Extrem kontinentale Taiga / Permafrost"
        : dist <= 2200
          ? "Westliches Agrardreieck / Übergangsklima"
          : "Kontinentales Binnenland";
    return (
      range("distKm", "Entfernung vom Atlantik", dist, 200, 6200, 500, `${fmtDe(dist, 0)} km`) +
      range("summerWarmth", "Julimittel an der Messstation", summer, 14, 24, 1, `${fmtDe(summer, 0)} °C`) +
      continentalClimateSvg(6, -8, janEast, 17, 19, summer, eastLabel) +
      readout(
        `Messstation (${fmtDe(dist, 0)} km) Januar: <strong>${fmtDe(janEast, 0)} °C</strong> · Jahresamplitude: <strong>${fmtDe(amp, 0)} K</strong> · Zone: ${zone}`,
        janEast < -34 ? "warn" : "",
      )
    );
  },
};

function computePyramidCohorts(tfr: number, shiftYears: number): {
  male: number[];
  female: number[];
  youthPct: number;
  seniorPct: number;
} {
  // Base raw weights across 8 bands (0-9 .. 70+)
  const fertilityFactor = Math.max(0.35, tfr / 2.1);
  const shift = shiftYears / 40; // 0..1
  const rawBase = [
    12.5 * fertilityFactor * (1 - 0.35 * shift),
    11.5 * Math.pow(fertilityFactor, 0.75) * (1 - 0.22 * shift),
    10.5 * (1 - 0.1 * shift),
    10.5 + 3.2 * shift,
    9.2 + 4.5 * shift,
    7.4 + 5.8 * shift,
    5.0 + 7.5 * shift,
    2.6 + 7.2 * shift,
  ];
  const total = rawBase.reduce((a, b) => a + b, 0);
  const pct = rawBase.map((v) => (v / total) * 100);
  const male = pct.map((v, i) => Number((v * (i < 3 ? 0.518 : i === 7 ? 0.44 : 0.505)).toFixed(1)));
  const female = pct.map((v, i) => Number((v - male[i]).toFixed(1)));
  const youthPct = Number((pct[0] + pct[1]).toFixed(1));
  const seniorPct = Number((pct[6] + pct[7]).toFixed(1));
  return { male, female, youthPct, seniorPct };
}

export const bevoelkerungspyramide: LabDef = {
  id: "bevoelkerungspyramide",
  title: "Bevölkerungspyramide: Geburtenrate & Alterung simulieren",
  intro: "Steuere die Geburtenrate je Frau und das Fortschreiten über Jahrzehnte – sieh zu, wie aus einer Dreieckspyramide eine alternde Urne entsteht.",
  note: "Didaktisches Kohortenmodell mit leichtem Jungenüberschuss in jüngeren Jahrgängen und höherer Lebenserwartung bei Frauen.",
  initial: () => ({ tfr: 2.2, shiftYears: 10 }),
  goals: [
    {
      text: "Bilde eine breite Wachstumsbasis ab (Geburtenrate ≥ 3,2 und geringe Alterung ≤ 10 Jahre).",
      reached: (s) => num(s, "tfr") >= 3.2 && num(s, "shiftYears") <= 10,
    },
    {
      text: "Schnüre die Jugendbasis (unter 20 Jahre) unter 16 % ein.",
      reached: (s) => computePyramidCohorts(num(s, "tfr"), num(s, "shiftYears")).youthPct < 16,
    },
    {
      text: "Erzeuge starke Überalterung mit über 25 % Anteil der ab 60-Jährigen.",
      reached: (s) => computePyramidCohorts(num(s, "tfr"), num(s, "shiftYears")).seniorPct > 25,
    },
  ],
  witnesses: [
    { tfr: 3.4, shiftYears: 0 },
    { tfr: 1.2, shiftYears: 30 },
    { tfr: 1.2, shiftYears: 40 },
  ],
  render: (s) => {
    const tfr = num(s, "tfr");
    const shift = num(s, "shiftYears");
    const c = computePyramidCohorts(tfr, shift);
    return (
      range("tfr", "Geburtenrate", tfr, 1.0, 3.6, 0.2, `${fmtDe(tfr, 1)} Kinder/Frau`) +
      range("shiftYears", "Alterungs-Horizont", shift, 0, 40, 10, `+${fmtDe(shift, 0)} Jahre`) +
      agePyramidSvg(
        `Modell-Bevölkerungspyramide (Geburtenrate ${fmtDe(tfr, 1)} · Horizont +${fmtDe(shift, 0)} J.)`,
        c.male,
        c.female,
        `Jugendanteil (< 20 J.): ${fmtDe(c.youthPct, 1)} % · Seniorenanteil (60+ J.): ${fmtDe(c.seniorPct, 1)} %`,
      ) +
      readout(
        `Unter 20 Jahre: <strong>${fmtDe(c.youthPct, 1)} %</strong> · Ab 60 Jahre: <strong>${fmtDe(c.seniorPct, 1)} %</strong>`,
        c.seniorPct > 25 ? "warn" : "",
      )
    );
  },
};

export const wasserbauAbwaegung: LabDef = {
  id: "wasserbau-abwaegung",
  title: "Wasserbau zwischen Schutz, Umsiedlung und Ökologie abwägen",
  intro: "Vergleiche Stauseehöhe, Fernwassertransfer und natürliche Überflutungspolder (wie im Donau-Rückblick Passau).",
  note: "Das Modell bildet Schutzgewinn und Zielkonflikte schematisch auf einer 0-%-bis-100-%-Skala ab.",
  initial: () => ({ stau: 50, transfer: "kein", polder: 20 }),
  goals: [
    {
      text: "Erreiche mindestens 80 % Hochwasserschutz vor allem mit maximalem Staudamm (Stauziel ≥ 80 %).",
      reached: (s) => Math.min(100, Math.round(num(s, "stau") * 0.55 + num(s, "polder") * 0.45)) >= 80 && num(s, "stau") >= 80,
    },
    {
      text: "Schalte vollen Ferntransfer hinzu und beobachte hohe Sozial- und Ökolasten (beide ≥ 65 %).",
      reached: (s) => {
        const stau = num(s, "stau");
        const polder = num(s, "polder");
        const tr = str(s, "transfer") === "hoch";
        const soc = Math.max(0, Math.min(100, Math.round(stau * 0.72 + (tr ? 20 : 0) - polder * 0.1)));
        const eco = Math.max(0, Math.min(100, Math.round(stau * 0.65 + (tr ? 24 : 0) - polder * 0.2)));
        return tr && soc >= 65 && eco >= 65;
      },
    },
    {
      text: "Schaffe im ‚Passau-Ansatz‘ soliden Schutz (≥ 60 %) über große Flutpolder (≥ 60 %) bei geringer Umsiedlungslast (≤ 35 %).",
      reached: (s) => {
        const stau = num(s, "stau");
        const polder = num(s, "polder");
        const tr = str(s, "transfer") === "hoch";
        const flood = Math.min(100, Math.round(stau * 0.55 + polder * 0.45));
        const soc = Math.max(0, Math.min(100, Math.round(stau * 0.72 + (tr ? 20 : 0) - polder * 0.1)));
        return flood >= 60 && polder >= 60 && soc <= 35;
      },
    },
  ],
  witnesses: [
    { stau: 90, transfer: "kein", polder: 70 },
    { stau: 80, transfer: "hoch", polder: 10 },
    { stau: 50, transfer: "kein", polder: 80 },
  ],
  render: (s) => {
    const stau = num(s, "stau");
    const transfer = str(s, "transfer") as "kein" | "hoch";
    const polder = num(s, "polder");
    const flood = Math.min(100, Math.round(stau * 0.55 + polder * 0.45));
    const soc = Math.max(0, Math.min(100, Math.round(stau * 0.72 + (transfer === "hoch" ? 20 : 0) - polder * 0.1)));
    const eco = Math.max(0, Math.min(100, Math.round(stau * 0.65 + (transfer === "hoch" ? 24 : 0) - polder * 0.2)));
    return (
      choice("transfer", "Großer Wassertransfer in den Norden", transfer, [
        ["kein", "Kein Ferntransfer"],
        ["hoch", "Süd-Nord-Transfer voll ausgebaut"],
      ]) +
      range("stau", "Staudamm-Ausbau & Stauziel", stau, 20, 100, 10, `${fmtDe(stau, 0)} %`) +
      range("polder", "Natürliche Auen & Polder (Retention)", polder, 0, 80, 10, `${fmtDe(polder, 0)} %`) +
      damConflictSvg(flood, soc, eco, stau) +
      readout(
        `Flutschutz: <strong>${fmtDe(flood, 0)} %</strong> · Soziale Last: <strong>${fmtDe(soc, 0)} %</strong> · Ökolast: <strong>${fmtDe(eco, 0)} %</strong>`,
        flood >= 60 && soc <= 35 ? "good" : soc >= 65 ? "warn" : "",
      )
    );
  },
};

function computeOceaniaRisk(hazard: number, schutz: number): number {
  return Math.max(10, Math.min(100, Math.round(25 + hazard * 1.05 - schutz * 0.35)));
}

export const vulnerabilitaetOzeanien: LabDef = {
  id: "vulnerabilitaet-ozeanien",
  title: "Vulnerabilität in Atollstaaten und Australien testen",
  intro: "Untersuche, wie Meeresspiegelanstieg oder extreme Dürre mit Küstenschutz und traditioneller Feuerpflege zusammenwirken.",
  note: "Atolle liegen meist nur 1–3 m über dem Meeresspiegel; ihre Süßwasserlinse reagiert extrem empfindlich auf Salzeintrag.",
  initial: () => ({ mode: "atoll", hazard: 30, schutz: 20 }),
  goals: [
    {
      text: "Löse beim Atoll eine kritische Versalzung aus (Meeresspiegel ≥ 60 cm, Vulnerabilität ≥ 80 %).",
      reached: (s) => str(s, "mode") === "atoll" && num(s, "hazard") >= 60 && computeOceaniaRisk(num(s, "hazard"), num(s, "schutz")) >= 80,
    },
    {
      text: "Dämpfe die Atoll-Vulnerabilität bei mindestens 40 cm Anstieg durch starken Küstenschutz (≥ 70 %) auf unter 45 % – beachte, dass das Restrisiko hoch bleibt.",
      reached: (s) => str(s, "mode") === "atoll" && num(s, "hazard") >= 40 && num(s, "schutz") >= 70 && computeOceaniaRisk(num(s, "hazard"), num(s, "schutz")) < 45,
    },
    {
      text: "Wechsle nach Australien und simuliere hohe Dürre- und Brandgefahr (≥ 60 Pkt.).",
      reached: (s) => str(s, "mode") === "australien" && num(s, "hazard") >= 60,
    },
  ],
  witnesses: [
    { mode: "atoll", hazard: 70, schutz: 10 },
    { mode: "atoll", hazard: 40, schutz: 70 },
    { mode: "australien", hazard: 70, schutz: 20 },
  ],
  render: (s) => {
    const mode = str(s, "mode") as "atoll" | "australien";
    const hazard = num(s, "hazard");
    const schutz = num(s, "schutz");
    const riskIdx = computeOceaniaRisk(hazard, schutz);
    return (
      choice("mode", "Raumbeispiel wählen", mode, [
        ["atoll", "Atollstaat (Meeresspiegel)"],
        ["australien", "Australien (Dürre & Buschbrand)"],
      ]) +
      range("hazard", mode === "atoll" ? "Meeresspiegelanstieg" : "Dürre- & Hitzeintensität", hazard, 10, 80, 10, mode === "atoll" ? `+${fmtDe(hazard, 0)} cm` : `${fmtDe(hazard, 0)} Pkt.`) +
      range("schutz", mode === "atoll" ? "Mangroven & Wassertanks" : "Cultural Burning & Löschschutz", schutz, 0, 80, 10, `${fmtDe(schutz, 0)} %`) +
      oceaniaVulnerabilitySvg(mode, hazard, schutz, riskIdx) +
      readout(
        `Aktuelle Vulnerabilität: <strong>${fmtDe(riskIdx, 0)} %</strong> · Anpassungsschutz: <strong>${fmtDe(schutz, 0)} %</strong>`,
        riskIdx >= 80 ? "warn" : schutz >= 70 && riskIdx < 45 ? "good" : "",
      )
    );
  },
};

export const reiseNachhaltigkeit: LabDef = {
  id: "reise-nachhaltigkeit",
  title: "Ferntourismus & Reiseformen junger Erwachsener bewerten",
  intro: "Vergleiche Kurztrip, Work and Travel und ein europäisches Freiwilligenjahr bei Flugemissionen und lokaler Wertschöpfung.",
  note: "Rechenmodell: Hin- und Rückflug nach Ozeanien ca. 4800 kg CO₂e vs. Bahnanreise in Europa ca. 180 kg CO₂e.",
  initial: () => ({ form: "kurzurlaub", weeks: 4, lokal: 30 }),
  goals: [
    {
      text: "Drücke bei Work and Travel durch ≥ 36 Wochen Dauer die Emission pro Woche auf unter 180 kg CO₂e.",
      reached: (s) => {
        const w = num(s, "weeks");
        const loc = num(s, "lokal");
        const flight = str(s, "form") === "europafij" ? 180 : 4800;
        const perWeek = Math.round((flight + w * (loc >= 60 ? 22 : 35)) / w);
        return str(s, "form") === "worktravel" && w >= 36 && perWeek < 180;
      },
    },
    {
      text: "Steigere die lokale Wertschöpfung vor Ort auf mindestens 70 %.",
      reached: (s) => {
        const loc = num(s, "lokal");
        const share = str(s, "form") === "kurzurlaub" ? Math.round(loc * 0.6) : loc;
        return share >= 70;
      },
    },
    {
      text: "Wähle ein europäisches Freiwilligenjahr (Bahnanreise) unter 45 kg CO₂e pro Woche.",
      reached: (s) => {
        const w = num(s, "weeks");
        const loc = num(s, "lokal");
        const flight = str(s, "form") === "europafij" ? 180 : 4800;
        const perWeek = Math.round((flight + w * (loc >= 60 ? 22 : 35)) / w);
        return str(s, "form") === "europafij" && perWeek < 45;
      },
    },
  ],
  witnesses: [
    { form: "worktravel", weeks: 36, lokal: 60 },
    { form: "worktravel", weeks: 24, lokal: 80 },
    { form: "europafij", weeks: 40, lokal: 70 },
  ],
  render: (s) => {
    const form = str(s, "form") as "kurzurlaub" | "worktravel" | "europafij";
    const weeks = num(s, "weeks");
    const lokal = num(s, "lokal");
    const flight = form === "europafij" ? 180 : 4800;
    const perWeek = Math.round((flight + weeks * (lokal >= 60 ? 22 : 35)) / weeks);
    const localShare = form === "kurzurlaub" ? Math.round(lokal * 0.6) : lokal;
    const labelMode =
      form === "kurzurlaub"
        ? "Fern-Resorturlaub"
        : form === "worktravel"
          ? "Work & Travel (Ozeanien)"
          : "Freiwilligenjahr (Europa/Bahn)";
    return (
      choice("form", "Reiseform", form, [
        ["kurzurlaub", "Resort-Fernurlaub"],
        ["worktravel", "Work & Travel (Ozeanien)"],
        ["europafij", "Freiwilligenjahr (Europa)"],
      ]) +
      range("weeks", "Aufenthaltsdauer", weeks, 2, 48, 2, `${fmtDe(weeks, 0)} Wochen`) +
      range("lokal", "Anteil lokaler Gastbetriebe", lokal, 10, 90, 10, `${fmtDe(lokal, 0)} %`) +
      travelSustainabilitySvg(labelMode, perWeek, localShare) +
      readout(
        `Wochenemission: <strong>${fmtDe(perWeek, 0)} kg CO₂e/Woche</strong> · Lokale Wertschöpfung: <strong>${fmtDe(localShare, 0)} %</strong>`,
        perWeek < 45 && localShare >= 70 ? "good" : perWeek > 800 ? "warn" : "",
      )
    );
  },
};
