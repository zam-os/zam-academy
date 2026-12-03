import type { LabId } from "./model/types";
import { esc } from "./workshop";

export const fmt = (n: number, digits = 1): string => {
  const rounded = Number(n.toFixed(digits));
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  })
    .format(clean)
    .replace(/^-/, "−");
};

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

export interface LabGoal {
  id: string;
  label: string;
  met: boolean;
}

/* ---------- 1. EU-Beitrittsprüfung (M-Zug) ---------- */
export interface EuJoinState {
  democracy: number;
  economy: number;
  acquis: number;
  euReform: boolean;
}
export const EU_JOIN_DEFAULT: EuJoinState = {
  democracy: 55,
  economy: 60,
  acquis: 50,
  euReform: false,
};
export function evaluateEuJoin(s: EuJoinState) {
  const valid = [s.democracy, s.economy, s.acquis].every(
    (v) => Number.isFinite(v) && v >= 0 && v <= 100,
  );
  const overallScore = valid ? (s.democracy + s.economy + s.acquis) / 3 : 0;
  const readyPolitics = valid && s.democracy >= 85;
  const readyEconLaw = valid && s.economy >= 75 && s.acquis >= 90;
  const readyAll = readyPolitics && readyEconLaw && s.euReform;
  const statusText = !readyPolitics
    ? "Verhandlungen blockiert: Politisches Kriterium (Rechtsstaat/Pressefreiheit) unter 85 Punkten."
    : !readyEconLaw
      ? "Fortschritte sichtbar, aber Marktwirtschaft (≥ 75) oder EU-Recht (≥ 90 %) noch unvollständig."
      : !s.euReform
        ? "Kandidat bereit – aber ohne interne EU-Reform droht Entscheidungsblockade."
        : "Beitrittsreif: Kopenhagener Kriterien und EU-Aufnahmefähigkeit erfüllt.";
  const goals: LabGoal[] = [
    {
      id: "eu-politik",
      label: "Politisches Kriterium sichern: Rechtsstaat & Pressefreiheit ≥ 85 Punkte",
      met: readyPolitics,
    },
    {
      id: "eu-wirtschaft-recht",
      label: "Wirtschaft & Acquis erfüllen: Marktwirtschaft ≥ 75 und EU-Recht ≥ 90 %",
      met: readyEconLaw,
    },
    {
      id: "eu-beitrittsreif",
      label: "Vollständige Beitrittsreife inklusive EU-Entscheidungsreform erreichen",
      met: readyAll,
    },
  ];
  return { valid, overallScore, readyPolitics, readyEconLaw, readyAll, statusText, goals };
}

/* ---------- 2. Bayerns Lieferketten ---------- */
export interface SupplyChainState {
  farEastPct: number;
  bufferDays: number;
  energySolar: boolean;
}
export const SUPPLY_DEFAULT: SupplyChainState = {
  farEastPct: 90,
  bufferDays: 5,
  energySolar: false,
};
export function evaluateSupplyChain(s: SupplyChainState) {
  const valid =
    Number.isFinite(s.farEastPct) &&
    s.farEastPct >= 0 &&
    s.farEastPct <= 100 &&
    Number.isFinite(s.bufferDays) &&
    s.bufferDays >= 5 &&
    s.bufferDays <= 45;
  const euPct = valid ? 100 - s.farEastPct : 0;
  const unitCost = valid
    ? Math.round(4200 + euPct * 6 + s.bufferDays * 10 - (s.energySolar ? 260 : 0))
    : 0;
  const supplyRisk = valid
    ? Math.max(5, Math.round(s.farEastPct * 0.85 - s.bufferDays * 0.9))
    : 0;
  const co2Kg = valid
    ? Math.round(600 + s.farEastPct * 14 - (s.energySolar ? 350 : 0))
    : 0;
  const goals: LabGoal[] = [
    {
      id: "risk-low",
      label: "Ausfallrisiko der Lieferkette unter 30 % senken",
      met: valid && supplyRisk < 30,
    },
    {
      id: "co2-low",
      label: "CO₂-Fußabdruck je Baugruppe unter 1 100 kg drücken",
      met: valid && co2Kg < 1100,
    },
    {
      id: "cost-balance",
      label: "Wirtschaftlich & robust bleiben: Kosten ≤ 4 700 € bei Risiko < 35 %",
      met: valid && unitCost <= 4700 && supplyRisk < 35,
    },
  ];
  return { valid, euPct, unitCost, supplyRisk, co2Kg, goals };
}

/* ---------- 3. Globales CO₂-Budget ---------- */
export interface Co2BudgetState {
  coalShare: number;
  renewPace: number;
  forestStop: boolean;
}
export const CO2_DEFAULT: Co2BudgetState = {
  coalShare: 35,
  renewPace: 2,
  forestStop: false,
};
export function evaluateCo2Budget(s: Co2BudgetState) {
  const valid =
    Number.isFinite(s.coalShare) &&
    s.coalShare >= 0 &&
    s.coalShare <= 50 &&
    Number.isFinite(s.renewPace) &&
    s.renewPace >= 1 &&
    s.renewPace <= 10;
  const annualGt = valid
    ? Math.max(8, Math.round(18 + s.coalShare * 0.65 - s.renewPace * 1.6 - (s.forestStop ? 6 : 0)))
    : 1;
  const yearsLeft = valid ? Math.round((200 / annualGt) * 10) / 10 : 0;
  const tempPath = valid
    ? Math.max(
        1.4,
        Math.round((1.5 + s.coalShare * 0.025 - s.renewPace * 0.05 - (s.forestStop ? 0.15 : 0)) * 10) / 10,
      )
    : 0;
  const goals: LabGoal[] = [
    {
      id: "gt-15",
      label: "Jährliche Modell-Emissionen auf höchstens 15 Gt CO₂ senken",
      met: valid && annualGt <= 15,
    },
    {
      id: "years-15",
      label: "Modell-Restbudget auf mindestens 15 Jahre strecken",
      met: valid && yearsLeft >= 15,
    },
    {
      id: "paris-17",
      label: "Modell-Erwärmungspfad auf höchstens 1,7 °C begrenzen",
      met: valid && tempPath <= 1.7,
    },
  ];
  return { valid, annualGt, yearsLeft, tempPath, goals };
}

/* ---------- 4. Alterspyramide & Demographie ---------- */
export interface PyramidState {
  birthRate: number;
  lifeExp: number;
  migrationNet: number;
}
export const PYRAMID_DEFAULT: PyramidState = {
  birthRate: 1.4,
  lifeExp: 82,
  migrationNet: 50,
};
export function evaluatePyramid(s: PyramidState) {
  const valid =
    Number.isFinite(s.birthRate) &&
    s.birthRate >= 1.0 &&
    s.birthRate <= 2.8 &&
    Number.isFinite(s.lifeExp) &&
    s.lifeExp >= 70 &&
    s.lifeExp <= 90 &&
    Number.isFinite(s.migrationNet) &&
    s.migrationNet >= 0 &&
    s.migrationNet <= 500;
  const rawYoung = valid ? s.birthRate * 13 : 1;
  const rawMid = valid ? 51 + (s.migrationNet / 400) * 12 : 1;
  const rawOld = valid ? Math.max(8, (s.lifeExp - 59) * 1.1) : 1;
  const total = rawYoung + rawMid + rawOld;
  const pctYoung = (rawYoung / total) * 100;
  const pctMid = (rawMid / total) * 100;
  const pctOld = 100 - pctYoung - pctMid;
  const oldRatio = (pctOld / pctMid) * 100;
  const shapeName =
    pctYoung > pctOld + 4
      ? "Pyramidenform (wachsend)"
      : pctOld > pctYoung + 1
        ? "Urnenform (alternd)"
        : "Glockenform (ausgeglichen)";
  const goals: LabGoal[] = [
    {
      id: "mid-58",
      label: "Anteil im Erwerbsalter (20–64 Jahre) mindestens 58 % halten",
      met: valid && pctMid >= 58,
    },
    {
      id: "ratio-41",
      label: "Altenquotient unter 41 Ältere je 100 Erwerbsfähige senken",
      met: valid && oldRatio < 41,
    },
    {
      id: "shape-young",
      label: "Ausgeglichene Basis erreichen (≥ 24 % unter 20 Jahre und ≥ Anteil 65+)",
      met: valid && pctYoung >= 24 && pctYoung >= pctOld,
    },
  ];
  return { valid, pctYoung, pctMid, pctOld, oldRatio, shapeName, goals };
}

/* ---------- 5. Wirtschaftssystem-Waage (BRD vs. DDR) ---------- */
export interface SystemScaleState {
  marketShare: number;
  socialNet: number;
}
export const SYSTEM_DEFAULT: SystemScaleState = {
  marketShare: 10,
  socialNet: 50,
};
export function evaluateSystemScale(s: SystemScaleState) {
  const valid =
    Number.isFinite(s.marketShare) &&
    s.marketShare >= 0 &&
    s.marketShare <= 100 &&
    Number.isFinite(s.socialNet) &&
    s.socialNet >= 0 &&
    s.socialNet <= 100;
  const innovation = valid
    ? Math.round(20 + s.marketShare * 0.72 - Math.max(0, s.socialNet - 75) * 0.4)
    : 0;
  const socialSecurity = valid
    ? Math.round(18 + s.socialNet * 0.75 - Math.max(0, s.marketShare - 85) * 0.3)
    : 0;
  const supplyVariety = valid ? Math.round(22 + s.marketShare * 0.74) : 0;
  const regimeLabel =
    s.marketShare <= 25
      ? "Überwiegend zentrale Planwirtschaft"
      : s.socialNet >= 65 && s.marketShare >= 65
        ? "Ausgewogene Soziale Marktwirtschaft"
        : s.marketShare >= 70 && s.socialNet < 35
          ? "Ungebremste Marktwirtschaft (geringer Schutz)"
          : "Mischform im Übergang";
  const goals: LabGoal[] = [
    {
      id: "sys-innovation",
      label: "Hohe Innovationskraft & Warenvielfalt erreichen (beide ≥ 75 Punkte)",
      met: valid && innovation >= 75 && supplyVariety >= 75,
    },
    {
      id: "sys-social",
      label: "Verlässliche soziale Absicherung erreichen (≥ 70 Punkte)",
      met: valid && socialSecurity >= 70,
    },
    {
      id: "sys-balance",
      label: "Soziale Marktwirtschaft ausbalancieren (Innovation ≥ 70, Vielfalt ≥ 75, Schutz ≥ 70)",
      met: valid && innovation >= 70 && supplyVariety >= 75 && socialSecurity >= 70,
    },
  ];
  return { valid, innovation, socialSecurity, supplyVariety, regimeLabel, goals };
}

/* ---------- 6. Friedensmission & Parlamentsmandat ---------- */
export interface PeaceMissionState {
  mandate: "none" | "un" | "nato" | "eu";
  bundestag: "no" | "yes";
  missionType: "humanitarian" | "peacekeeping" | "deterrence";
  diplomacy: boolean;
}
export const PEACE_DEFAULT: PeaceMissionState = {
  mandate: "none",
  bundestag: "no",
  missionType: "peacekeeping",
  diplomacy: false,
};
export function evaluatePeaceMission(s: PeaceMissionState) {
  const isArmed = s.missionType !== "humanitarian";
  const lawful = !isArmed ? true : s.mandate !== "none";
  const parliamentOk = !isArmed ? true : s.bundestag === "yes";
  const deployed = lawful && parliamentOk;
  const statusText = !isArmed
    ? "Unbewaffnete Katastrophenhilfe zulässig (Amtshilfe bzw. Zustimmung des Empfängerstaates; kein bewaffnetes Einsatzmandat nach Parlamentsbeteiligungsgesetz nötig)."
    : !lawful
      ? "Einsatz abgelehnt: Für einen bewaffneten Auslandseinsatz fehlt ein völkerrechtliches Mandat (UN, NATO Art. 5 oder EU-Mission)."
      : !parliamentOk
        ? "Blockiert im Bundestag: Bewaffnete Auslandseinsätze erfordern nach dem Parlamentsvorbehalt vorherige Bundestagszustimmung."
        : s.diplomacy
          ? "Rechtmäßiger bewaffneter Einsatz mit begleitendem OSZE-/Verhandlungspfad zur Konfliktlösung."
          : "Bewaffneter Einsatz genehmigt – ohne politischen Dialog droht jedoch ein Dauerkonflikt.";
  const goals: LabGoal[] = [
    {
      id: "peace-law",
      label: "Für bewaffnete Mission völkerrechtliches Mandat sichern (UN, NATO oder EU)",
      met: isArmed && s.mandate !== "none",
    },
    {
      id: "peace-parl",
      label: "Parlamentsvorbehalt erfüllen: Bewaffnete Mission mit Bundestagsmandat genehmigen",
      met: isArmed && deployed,
    },
    {
      id: "peace-diplomacy",
      label: "Nachhaltigen Frieden stärken: Legale bewaffnete Mission mit aktivem Dialog verbinden",
      met: isArmed && deployed && s.diplomacy,
    },
  ];
  return { lawful, parliamentOk, deployed, statusText, goals };
}

/* ---------- 7. Migration: Push- und Pull-Dynamik ---------- */
export interface MigrationLabState {
  pushCrisis: number;
  pushEcon: number;
  aidSupport: number;
  borderControl: number;
}
export const MIGRATION_DEFAULT: MigrationLabState = {
  pushCrisis: 90,
  pushEcon: 80,
  aidSupport: 0,
  borderControl: 20,
};
export function evaluateMigration(s: MigrationLabState) {
  const valid =
    Number.isFinite(s.pushCrisis) &&
    s.pushCrisis >= 10 &&
    s.pushCrisis <= 100 &&
    Number.isFinite(s.pushEcon) &&
    s.pushEcon >= 10 &&
    s.pushEcon <= 100 &&
    Number.isFinite(s.aidSupport) &&
    s.aidSupport >= 0 &&
    s.aidSupport <= 80 &&
    Number.isFinite(s.borderControl) &&
    s.borderControl >= 0 &&
    s.borderControl <= 80;
  const effectivePush = valid
    ? Math.max(5, Math.round((s.pushCrisis * 0.55 + s.pushEcon * 0.45) * (1 - s.aidSupport * 0.008)))
    : 0;
  const forcedShare = valid
    ? Math.round((s.pushCrisis / (s.pushCrisis + s.pushEcon)) * 100)
    : 0;
  const irregularRisk = valid
    ? Math.max(5, Math.round(effectivePush * (0.4 + s.borderControl * 0.006)))
    : 0;
  const goals: LabGoal[] = [
    {
      id: "mig-push",
      label: "Effektiven Abwanderungsdruck auf höchstens 45 Punkte senken",
      met: valid && effectivePush <= 45,
    },
    {
      id: "mig-crisis",
      label: "Akute Kriegs- und Krisenursachen unter 50 Punkte reduzieren",
      met: valid && s.pushCrisis < 50,
    },
    {
      id: "mig-safe",
      label: "Risiko gefährlicher Fluchtrouten unter 20 Punkte bei starker Hilfe vor Ort (≥ 50 %)",
      met: valid && irregularRisk < 20 && s.aidSupport >= 50,
    },
  ];
  return { valid, effectivePush, forcedShare, irregularRisk, goals };
}

/* ---------- Goal checklist & SVG renderers ---------- */
function renderGoalsHtml(goals: LabGoal[]): string {
  return `<ul class="lab-goals">${goals
    .map(
      (g) =>
        `<li class="${g.met ? "met" : ""}"><span>${g.met ? "✓" : "○"}</span><span>${esc(g.label)}</span></li>`,
    )
    .join("")}</ul>`;
}

function renderEuJoinSvg(s: EuJoinState, r: ReturnType<typeof evaluateEuJoin>): string {
  const rows: Array<[string, number, number, string]> = [
    ["Rechtsstaat & Presse", s.democracy, 85, "#1559b0"],
    ["Marktwirtschaft", s.economy, 75, "#1f7340"],
    ["EU-Recht (Acquis)", s.acquis, 90, "#6a3bc4"],
  ];
  const barW = 330;
  const x0 = 175;
  const bars = rows
    .map(([lbl, val, req, col], i) => {
      const y = 36 + i * 38;
      const w = (val / 100) * barW;
      const tx = x0 + (req / 100) * barW;
      return `<text x="16" y="${y + 15}" class="lbl small">${esc(lbl)}</text>
        <rect x="${x0}" y="${y}" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
        <rect x="${x0}" y="${y}" width="${f1(w)}" height="20" rx="4" fill="${col}"/>
        <line x1="${f1(tx)}" y1="${y - 3}" x2="${f1(tx)}" y2="${y + 23}" stroke="var(--f-red)" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="${f1(x0 + barW + 10)}" y="${y + 15}" class="lbl small strong">${val} / ${req}</text>`;
    })
    .join("");
  return `<svg class="figure-svg lab-svg" viewBox="0 0 600 175" role="img" aria-label="Balkenvergleich der drei Kopenhagener Beitrittskriterien mit gestrichelten Schwellenwerten">
    <text x="16" y="20" class="lbl strong small">Prüfstand Kopenhagener Kriterien (Mittelwert: ${fmt(r.overallScore)} Punkte)</text>
    ${bars}
    <text x="16" y="158" class="lbl tiny">Rote Markierung = Mindestanforderung · EU-Reform: ${s.euReform ? "ja (aufnahmefähig)" : "nein (Blockaderisiko)"}</text>
  </svg>`;
}

function renderSupplyChainSvg(s: SupplyChainState, r: ReturnType<typeof evaluateSupplyChain>): string {
  const maxRisk = 100;
  const maxCo2 = 2000;
  const barW = 280;
  const x0 = 175;
  const wFar = (s.farEastPct / 100) * barW;
  const wEu = (r.euPct / 100) * barW;
  const wRisk = clamp((r.supplyRisk / maxRisk) * barW, 0, barW);
  const wCo2 = clamp((r.co2Kg / maxCo2) * barW, 0, barW);
  return `<svg class="figure-svg lab-svg" viewBox="0 0 600 165" role="img" aria-label="Balkengrafik zu Bezugsanteil, Lieferkettenrisiko und CO₂-Emissionen eines bayerischen Betriebs">
    <text x="16" y="26" class="lbl small">Vorprodukte-Mix</text>
    <rect x="${x0}" y="12" width="${f1(wFar)}" height="20" fill="#f09a2e"/>
    <rect x="${f1(x0 + wFar)}" y="12" width="${f1(wEu)}" height="20" fill="#2f7fd0"/>
    <text x="${f1(x0 + barW + 10)}" y="27" class="lbl tiny strong">${s.farEastPct} % Asien / ${r.euPct} % EU</text>
    <text x="16" y="64" class="lbl small">Ausfallrisiko</text>
    <rect x="${x0}" y="50" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
    <rect x="${x0}" y="50" width="${f1(wRisk)}" height="20" rx="4" fill="${r.supplyRisk < 30 ? "#1f7a3a" : "#d4483b"}"/>
    <text x="${f1(x0 + barW + 10)}" y="65" class="lbl small strong">${r.supplyRisk} %</text>
    <text x="16" y="102" class="lbl small">CO₂ je Baugruppe</text>
    <rect x="${x0}" y="88" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
    <rect x="${x0}" y="88" width="${f1(wCo2)}" height="20" rx="4" fill="${r.co2Kg < 1100 ? "#1f7a3a" : "#9a4a07"}"/>
    <text x="${f1(x0 + barW + 10)}" y="103" class="lbl small strong">${fmt(r.co2Kg, 0)} kg</text>
    <text x="16" y="144" class="lbl small strong">Stückkosten je Baugruppe: ${fmt(r.unitCost, 0)} € · Lagerpuffer: ${s.bufferDays} Tage</text>
  </svg>`;
}

function renderCo2BudgetSvg(r: ReturnType<typeof evaluateCo2Budget>): string {
  const barW = 330;
  const x0 = 175;
  const wGt = clamp((r.annualGt / 45) * barW, 0, barW);
  const wYrs = clamp((r.yearsLeft / 30) * barW, 0, barW);
  const wTemp = clamp(((r.tempPath - 1.0) / 2.0) * barW, 0, barW);
  const x15 = x0 + ((1.5 - 1.0) / 2.0) * barW;
  const x20 = x0 + ((2.0 - 1.0) / 2.0) * barW;
  return `<svg class="figure-svg lab-svg" viewBox="0 0 600 160" role="img" aria-label="Balkengrafik zu jährlichen CO₂-Emissionen, Restbudget-Jahren und Temperaturpfad">
    <text x="16" y="30" class="lbl small">Ausstoß / Jahr</text>
    <rect x="${x0}" y="16" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
    <rect x="${x0}" y="16" width="${f1(wGt)}" height="20" rx="4" fill="${r.annualGt <= 15 ? "#1f7a3a" : "#d4483b"}"/>
    <text x="${f1(x0 + barW + 10)}" y="31" class="lbl small strong">${fmt(r.annualGt, 0)} Gt</text>
    <text x="16" y="68" class="lbl small">Restbudget-Dauer</text>
    <rect x="${x0}" y="54" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
    <rect x="${x0}" y="54" width="${f1(wYrs)}" height="20" rx="4" fill="#2f7fd0"/>
    <text x="${f1(x0 + barW + 10)}" y="69" class="lbl small strong">${fmt(r.yearsLeft)} Jahre</text>
    <text x="16" y="106" class="lbl small">Erwärmung 2100</text>
    <rect x="${x0}" y="92" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
    <rect x="${x0}" y="92" width="${f1(wTemp)}" height="20" rx="4" fill="${r.tempPath <= 1.7 ? "#1f7a3a" : "#f09a2e"}"/>
    <line x1="${f1(x15)}" y1="88" x2="${f1(x15)}" y2="116" stroke="var(--f-green)" stroke-width="2"/>
    <line x1="${f1(x20)}" y1="88" x2="${f1(x20)}" y2="116" stroke="var(--f-red)" stroke-width="2"/>
    <text x="${f1(x0 + barW + 10)}" y="107" class="lbl small strong">+${fmt(r.tempPath)} °C</text>
    <text x="16" y="144" class="lbl tiny">Grüne Linie = +1,5 °C · Rote Linie = +2,0 °C (Paris-Ziel: deutlich unter 2 °C)</text>
  </svg>`;
}

function renderPyramidSvg(r: ReturnType<typeof evaluatePyramid>): string {
  const cx = 300;
  const maxHalf = 190;
  const groups: Array<[string, number, string, number]> = [
    ["65+ Jahre", r.pctOld, "#6a3bc4", 38],
    ["20–64 Jahre", r.pctMid, "#1559b0", 72],
    ["0–19 Jahre", r.pctYoung, "#1f7340", 106],
  ];
  const bars = groups
    .map(([lbl, pct, col, y]) => {
      const half = clamp((pct / 65) * maxHalf, 10, maxHalf);
      return `<text x="18" y="${y + 18}" class="lbl small">${esc(lbl)}</text>
        <rect x="${f1(cx - half)}" y="${y}" width="${f1(half * 2)}" height="24" rx="4" fill="${col}"/>
        <text x="${f1(cx + half + 10)}" y="${y + 17}" class="lbl small strong">${fmt(pct)} %</text>`;
    })
    .join("");
  return `<svg class="figure-svg lab-svg" viewBox="0 0 600 172" role="img" aria-label="Symmetrische Altersbalken für 0–19, 20–64 und 65+ Jahre sowie Altenquotient">
    <text x="18" y="22" class="lbl strong small">Struktur: ${esc(r.shapeName)}</text>
    ${bars}
    <text x="18" y="154" class="lbl small strong">Altenquotient: ${fmt(r.oldRatio)} Ältere (65+) je 100 Erwerbsfähige (20–64)</text>
  </svg>`;
}

function renderSystemScaleSvg(r: ReturnType<typeof evaluateSystemScale>): string {
  const barW = 330;
  const x0 = 175;
  const rows: Array<[string, number, string]> = [
    ["Innovationskraft", r.innovation, "#2f7fd0"],
    ["Warenvielfalt", r.supplyVariety, "#1f7340"],
    ["Soziale Sicherheit", r.socialSecurity, "#9a4a07"],
  ];
  const bars = rows
    .map(([lbl, val, col], i) => {
      const y = 38 + i * 36;
      const w = clamp((val / 100) * barW, 0, barW);
      return `<text x="16" y="${y + 15}" class="lbl small">${esc(lbl)}</text>
        <rect x="${x0}" y="${y}" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
        <rect x="${x0}" y="${y}" width="${f1(w)}" height="20" rx="4" fill="${col}"/>
        <text x="${f1(x0 + barW + 10)}" y="${y + 15}" class="lbl small strong">${val} / 100</text>`;
    })
    .join("");
  return `<svg class="figure-svg lab-svg" viewBox="0 0 600 166" role="img" aria-label="Live-Vergleich von Innovationskraft, Warenvielfalt und sozialer Sicherheit zwischen Markt und Planung">
    <text x="16" y="22" class="lbl strong small">Einordnung: ${esc(r.regimeLabel)}</text>
    ${bars}
    <text x="16" y="152" class="lbl tiny">Ziel der Sozialen Marktwirtschaft: Wettbewerb und Vielfalt mit verlässlichem Sozialschutz verbinden.</text>
  </svg>`;
}

function renderPeaceMissionSvg(s: PeaceMissionState, r: ReturnType<typeof evaluatePeaceMission>): string {
  const isArmed = s.missionType !== "humanitarian";
  const box = (x: number, y: number, w: number, h: number, title: string, sub: string, state: "pass" | "fail" | "idle") => {
    const attrs =
      state === "pass"
        ? 'class="box-green"'
        : state === "fail"
          ? 'class="box-red"'
          : 'fill="var(--soft)" stroke="var(--line)" stroke-width="2"';
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" ${attrs}/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">${esc(title)}</text><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" fill="var(--ink)" font-size="10.5">${esc(sub)}</text>`;
  };
  const lawSub = !isArmed
    ? "Amtshilfe / Zustimmung"
    : s.mandate === "none"
      ? "kein Mandat"
      : s.mandate === "un"
        ? "UN-Resolution"
        : s.mandate === "nato"
          ? "NATO Art. 5"
          : "EU-Mission";
  const parlSub = !isArmed
    ? "kein Mandat nötig"
    : s.bundestag === "yes"
      ? "Mandat erteilt"
      : "keine Mehrheit";
  return `<svg class="figure-svg lab-svg" viewBox="0 0 640 120" role="img" aria-label="Prüfpfad für Auslandseinsätze über Völkerrecht, Bundestagsmandat, Einsatzform und Verhandlungen">
    ${box(12, 26, 142, 56, "1. Völkerrecht", lawSub, r.lawful ? "pass" : "fail")}
    <path d="M154 54H174" stroke="var(--ink)" stroke-width="2.5"/>
    ${box(174, 26, 148, 56, "2. Bundestag", parlSub, !r.lawful ? "idle" : r.parliamentOk ? "pass" : "fail")}
    <path d="M322 54H342" stroke="var(--ink)" stroke-width="2.5"/>
    ${box(342, 26, 136, 56, "3. Einsatz", r.deployed ? "genehmigt" : "gestoppt", r.deployed ? "pass" : "fail")}
    <path d="M478 54H498" stroke="var(--ink)" stroke-width="2.5"/>
    ${box(498, 26, 130, 56, "4. Dialog", s.diplomacy ? "OSZE / Gespräche" : "ohne Dialog", !r.deployed ? "idle" : s.diplomacy ? "pass" : "idle")}
  </svg>`;
}

function renderMigrationSvg(s: MigrationLabState, r: ReturnType<typeof evaluateMigration>): string {
  const barW = 330;
  const x0 = 175;
  const wPush = clamp((r.effectivePush / 100) * barW, 0, barW);
  const wRisk = clamp((r.irregularRisk / 100) * barW, 0, barW);
  return `<svg class="figure-svg lab-svg" viewBox="0 0 600 148" role="img" aria-label="Live-Balken zu Abwanderungsdruck, Fluchtanteil und Risiko gefährlicher Routen">
    <text x="16" y="28" class="lbl small">Abwanderungsdruck</text>
    <rect x="${x0}" y="14" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
    <rect x="${x0}" y="14" width="${f1(wPush)}" height="20" rx="4" fill="${r.effectivePush <= 45 ? "#1f7a3a" : "#d4483b"}"/>
    <text x="${f1(x0 + barW + 10)}" y="29" class="lbl small strong">${r.effectivePush} / 100</text>
    <text x="16" y="68" class="lbl small">Gefahrenrisiko</text>
    <rect x="${x0}" y="54" width="${barW}" height="20" rx="4" fill="var(--soft)"/>
    <rect x="${x0}" y="54" width="${f1(wRisk)}" height="20" rx="4" fill="${r.irregularRisk < 20 ? "#1f7a3a" : "#f09a2e"}"/>
    <text x="${f1(x0 + barW + 10)}" y="69" class="lbl small strong">${r.irregularRisk} / 100</text>
    <text x="16" y="108" class="lbl small">Anteil akute Flucht vs. Wirtschaftsmigration: <tspan class="strong">${r.forcedShare} % Krieg/Krise</tspan></text>
    <text x="16" y="132" class="lbl tiny">Aufbau- und Friedenshilfe vor Ort: ${s.aidSupport} % · Grenzkontrolle: ${s.borderControl} %</text>
  </svg>`;
}

export function renderLab(labId: LabId): string {
  if (labId === "eu-beitritt") {
    const r = evaluateEuJoin(EU_JOIN_DEFAULT);
    return `<section class="panel lab" data-lab="eu-beitritt" aria-labelledby="lab-title"><span class="eyebrow">MODELL-LABOR</span><h2 id="lab-title">EU-Beitrittskandidaten prüfen</h2><p class="small">Vereinfachtes Prüflabor für die Kopenhagener Kriterien und die Aufnahmefähigkeit der EU.</p><div class="lab-controls">
      <label><span>Rechtsstaat &amp; Pressefreiheit: <output id="out-democracy">55 Punkte</output></span><input type="range" data-control="democracy" min="40" max="100" step="5" value="55"></label>
      <label><span>Marktwirtschaft: <output id="out-economy">60 Punkte</output></span><input type="range" data-control="economy" min="40" max="100" step="5" value="60"></label>
      <label><span>Übernahme EU-Recht (Acquis): <output id="out-acquis">50 %</output></span><input type="range" data-control="acquis" min="30" max="100" step="5" value="50"></label>
      <label class="toggle"><input type="checkbox" data-control="euReform"> EU reformiert Abstimmungsregeln (Aufnahmefähigkeit)</label>
    </div><div id="lab-output" role="status" aria-live="polite">${renderEuJoinSvg(EU_JOIN_DEFAULT, r)}<p class="small"><strong>Prüfergebnis:</strong> ${esc(r.statusText)}</p>${renderGoalsHtml(r.goals)}</div></section>`;
  }
  if (labId === "lieferkette") {
    const r = evaluateSupplyChain(SUPPLY_DEFAULT);
    return `<section class="panel lab" data-lab="lieferkette" aria-labelledby="lab-title"><span class="eyebrow">MODELL-LABOR</span><h2 id="lab-title">Bayerische Lieferkette steuern</h2><p class="small">Fiktiver Maschinenbaubetrieb in Bayern. Verändere Vorprodukte-Herkunft, Lagerpuffer und eigene Solarstrom-Versorgung.</p><div class="lab-controls">
      <label><span>Anteil Vorprodukte aus Asien: <output id="out-farEastPct">90 %</output></span><input type="range" data-control="farEastPct" min="0" max="100" step="10" value="90"></label>
      <label><span>Sicherheitslager im Werk: <output id="out-bufferDays">5 Tage</output></span><input type="range" data-control="bufferDays" min="5" max="45" step="5" value="5"></label>
      <label class="toggle"><input type="checkbox" data-control="energySolar"> Eigene Photovoltaik &amp; Effizienz im Betrieb</label>
    </div><div id="lab-output" role="status" aria-live="polite">${renderSupplyChainSvg(SUPPLY_DEFAULT, r)}${renderGoalsHtml(r.goals)}</div></section>`;
  }
  if (labId === "co2-budget") {
    const r = evaluateCo2Budget(CO2_DEFAULT);
    return `<section class="panel lab" data-lab="co2-budget" aria-labelledby="lab-title"><span class="eyebrow">MODELL-LABOR</span><h2 id="lab-title">Globales CO₂-Budget und Klimaziele</h2><p class="small">Vereinfachtes Modell des weltweiten Restbudgets (~ 200 Gt CO₂ ab Ausgangsjahr). Prüfe den Einfluss von Energie, Tempo und Waldschutz.</p><div class="lab-controls">
      <label><span>Kohleanteil an der Weltstromerzeugung: <output id="out-coalShare">35 %</output></span><input type="range" data-control="coalShare" min="0" max="50" step="5" value="35"></label>
      <label><span>Ausbautempo Erneuerbare: <output id="out-renewPace">2 Punkte/Jahr</output></span><input type="range" data-control="renewPace" min="1" max="10" step="1" value="2"></label>
      <label class="toggle"><input type="checkbox" data-control="forestStop"> Abholzung stoppen &amp; Wälder aufforsten</label>
    </div><div id="lab-output" role="status" aria-live="polite">${renderCo2BudgetSvg(r)}${renderGoalsHtml(r.goals)}</div></section>`;
  }
  if (labId === "alterspyramide") {
    const r = evaluatePyramid(PYRAMID_DEFAULT);
    return `<section class="panel lab" data-lab="alterspyramide" aria-labelledby="lab-title"><span class="eyebrow">MODELL-LABOR</span><h2 id="lab-title">Alterspyramide und Demographie testen</h2><p class="small">Vereinfachtes langfristiges Prognosemodell (Trend bei anhaltenden Werten; reale Destatis-Daten sind oben verlinkt). Beobachte, wie Geburtenrate, Lebenserwartung und Zuwanderung den Altersaufbau verschieben.</p><div class="lab-controls">
      <label><span>Kinder je Frau (Geburtenrate): <output id="out-birthRate">1,4</output></span><input type="range" data-control="birthRate" min="1.2" max="2.6" step="0.2" value="1.4"></label>
      <label><span>Lebenserwartung: <output id="out-lifeExp">82 Jahre</output></span><input type="range" data-control="lifeExp" min="70" max="88" step="2" value="82"></label>
      <label><span>Netto-Zuwanderung (Tsd./Jahr): <output id="out-migrationNet">50</output></span><input type="range" data-control="migrationNet" min="0" max="400" step="50" value="50"></label>
    </div><div id="lab-output" role="status" aria-live="polite">${renderPyramidSvg(r)}${renderGoalsHtml(r.goals)}</div></section>`;
  }
  if (labId === "systemvergleich-waage") {
    const r = evaluateSystemScale(SYSTEM_DEFAULT);
    return `<section class="panel lab" data-lab="systemvergleich-waage" aria-labelledby="lab-title"><span class="eyebrow">MODELL-LABOR</span><h2 id="lab-title">Markt und Sozialstaat ausbalancieren</h2><p class="small">Vergleiche Wirkungen zwischen zentraler Planung, ungezügeltem Markt und Sozialer Marktwirtschaft.</p><div class="lab-controls">
      <label><span>Private Marktpreisbildung: <output id="out-marketShare">10 %</output></span><input type="range" data-control="marketShare" min="0" max="100" step="10" value="10"></label>
      <label><span>Sozialstaatlicher Ausgleich: <output id="out-socialNet">50 %</output></span><input type="range" data-control="socialNet" min="0" max="100" step="10" value="50"></label>
    </div><div id="lab-output" role="status" aria-live="polite">${renderSystemScaleSvg(r)}${renderGoalsHtml(r.goals)}</div></section>`;
  }
  if (labId === "friedensmission-mandat") {
    const r = evaluatePeaceMission(PEACE_DEFAULT);
    return `<section class="panel lab" data-lab="friedensmission-mandat" aria-labelledby="lab-title"><span class="eyebrow">MODELL-LABOR</span><h2 id="lab-title">Einsatzmandat und Parlamentsvorbehalt prüfen</h2><p class="small">Untersuche, unter welchen rechtlichen und demokratischen Voraussetzungen ein Einsatz der Bundeswehr zulässig ist.</p><div class="lab-controls">
      <label><span>Völkerrechtliches Mandat</span><select data-control="mandate"><option value="none" selected>Kein Mandat</option><option value="un">UN-Sicherheitsratsmandat</option><option value="nato">NATO-Bündnisfall (Art. 5)</option><option value="eu">EU-Mission (GSVP)</option></select></label>
      <label><span>Deutscher Bundestag</span><select data-control="bundestag"><option value="no" selected>Keine Zustimmung</option><option value="yes">Zustimmung erteilt</option></select></label>
      <label><span>Einsatzart</span><select data-control="missionType"><option value="humanitarian">Katastrophenhilfe (unbewaffnet)</option><option value="peacekeeping" selected>Bewaffnete Schutzmission</option><option value="deterrence">Bündnisverteidigung</option></select></label>
      <label class="toggle"><input type="checkbox" data-control="diplomacy"> Begleitende Verhandlungen &amp; OSZE-Dialog</label>
    </div><div id="lab-output" role="status" aria-live="polite">${renderPeaceMissionSvg(PEACE_DEFAULT, r)}<p class="small"><strong>Prüfergebnis:</strong> ${esc(r.statusText)}</p>${renderGoalsHtml(r.goals)}</div></section>`;
  }
  const r = evaluateMigration(MIGRATION_DEFAULT);
  return `<section class="panel lab" data-lab="migration-push-pull" aria-labelledby="lab-title"><span class="eyebrow">MODELL-LABOR</span><h2 id="lab-title">Ursachen von Migration und Wirkung von Maßnahmen testen</h2><p class="small">Vereinfachtes Modell: Prüfe, wie stark Krisen, wirtschaftliche Not, Hilfe vor Ort und Grenzkontrollen wirken.</p><div class="lab-controls">
    <label><span>Krieg &amp; Verfolgung im Herkunftsland: <output id="out-pushCrisis">90</output></span><input type="range" data-control="pushCrisis" min="10" max="100" step="10" value="90"></label>
    <label><span>Wirtschaftliche Perspektivlosigkeit: <output id="out-pushEcon">80</output></span><input type="range" data-control="pushEcon" min="10" max="100" step="10" value="80"></label>
    <label><span>Aufbau- &amp; Friedenshilfe vor Ort: <output id="out-aidSupport">0 %</output></span><input type="range" data-control="aidSupport" min="0" max="80" step="10" value="0"></label>
    <label><span>Grenzkontrollen: <output id="out-borderControl">20 %</output></span><input type="range" data-control="borderControl" min="0" max="80" step="10" value="20"></label>
  </div><div id="lab-output" role="status" aria-live="polite">${renderMigrationSvg(MIGRATION_DEFAULT, r)}${renderGoalsHtml(r.goals)}</div></section>`;
}

export function bindLab(root: HTMLElement, labId: LabId): void {
  const lab = root.querySelector<HTMLElement>(`[data-lab="${labId}"]`);
  const out = lab?.querySelector<HTMLElement>("#lab-output");
  if (!lab || !out) return;
  const val = (name: string) =>
    lab.querySelector<HTMLInputElement | HTMLSelectElement>(`[data-control="${name}"]`);
  const update = () => {
    if (labId === "eu-beitritt") {
      const s: EuJoinState = {
        democracy: Number(val("democracy")!.value),
        economy: Number(val("economy")!.value),
        acquis: Number(val("acquis")!.value),
        euReform: (val("euReform") as HTMLInputElement).checked,
      };
      lab.querySelector("#out-democracy")!.textContent = `${s.democracy} Punkte`;
      lab.querySelector("#out-economy")!.textContent = `${s.economy} Punkte`;
      lab.querySelector("#out-acquis")!.textContent = `${s.acquis} %`;
      const r = evaluateEuJoin(s);
      out.innerHTML = `${renderEuJoinSvg(s, r)}<p class="small"><strong>Prüfergebnis:</strong> ${esc(r.statusText)}</p>${renderGoalsHtml(r.goals)}`;
    } else if (labId === "lieferkette") {
      const s: SupplyChainState = {
        farEastPct: Number(val("farEastPct")!.value),
        bufferDays: Number(val("bufferDays")!.value),
        energySolar: (val("energySolar") as HTMLInputElement).checked,
      };
      lab.querySelector("#out-farEastPct")!.textContent = `${s.farEastPct} %`;
      lab.querySelector("#out-bufferDays")!.textContent = `${s.bufferDays} Tage`;
      const r = evaluateSupplyChain(s);
      out.innerHTML = `${renderSupplyChainSvg(s, r)}${renderGoalsHtml(r.goals)}`;
    } else if (labId === "co2-budget") {
      const s: Co2BudgetState = {
        coalShare: Number(val("coalShare")!.value),
        renewPace: Number(val("renewPace")!.value),
        forestStop: (val("forestStop") as HTMLInputElement).checked,
      };
      lab.querySelector("#out-coalShare")!.textContent = `${s.coalShare} %`;
      lab.querySelector("#out-renewPace")!.textContent = `${s.renewPace} Punkte/Jahr`;
      const r = evaluateCo2Budget(s);
      out.innerHTML = `${renderCo2BudgetSvg(r)}${renderGoalsHtml(r.goals)}`;
    } else if (labId === "alterspyramide") {
      const s: PyramidState = {
        birthRate: Number(val("birthRate")!.value),
        lifeExp: Number(val("lifeExp")!.value),
        migrationNet: Number(val("migrationNet")!.value),
      };
      lab.querySelector("#out-birthRate")!.textContent = fmt(s.birthRate);
      lab.querySelector("#out-lifeExp")!.textContent = `${s.lifeExp} Jahre`;
      lab.querySelector("#out-migrationNet")!.textContent = `${s.migrationNet}`;
      const r = evaluatePyramid(s);
      out.innerHTML = `${renderPyramidSvg(r)}${renderGoalsHtml(r.goals)}`;
    } else if (labId === "systemvergleich-waage") {
      const s: SystemScaleState = {
        marketShare: Number(val("marketShare")!.value),
        socialNet: Number(val("socialNet")!.value),
      };
      lab.querySelector("#out-marketShare")!.textContent = `${s.marketShare} %`;
      lab.querySelector("#out-socialNet")!.textContent = `${s.socialNet} %`;
      const r = evaluateSystemScale(s);
      out.innerHTML = `${renderSystemScaleSvg(r)}${renderGoalsHtml(r.goals)}`;
    } else if (labId === "friedensmission-mandat") {
      const s: PeaceMissionState = {
        mandate: val("mandate")!.value as PeaceMissionState["mandate"],
        bundestag: val("bundestag")!.value as "no" | "yes",
        missionType: val("missionType")!.value as "humanitarian" | "peacekeeping" | "deterrence",
        diplomacy: (val("diplomacy") as HTMLInputElement).checked,
      };
      const r = evaluatePeaceMission(s);
      out.innerHTML = `${renderPeaceMissionSvg(s, r)}<p class="small"><strong>Prüfergebnis:</strong> ${esc(r.statusText)}</p>${renderGoalsHtml(r.goals)}`;
    } else {
      const s: MigrationLabState = {
        pushCrisis: Number(val("pushCrisis")!.value),
        pushEcon: Number(val("pushEcon")!.value),
        aidSupport: Number(val("aidSupport")!.value),
        borderControl: Number(val("borderControl")!.value),
      };
      lab.querySelector("#out-pushCrisis")!.textContent = `${s.pushCrisis}`;
      lab.querySelector("#out-pushEcon")!.textContent = `${s.pushEcon}`;
      lab.querySelector("#out-aidSupport")!.textContent = `${s.aidSupport} %`;
      lab.querySelector("#out-borderControl")!.textContent = `${s.borderControl} %`;
      const r = evaluateMigration(s);
      out.innerHTML = `${renderMigrationSvg(s, r)}${renderGoalsHtml(r.goals)}`;
    }
  };
  lab.querySelectorAll("[data-control]").forEach((el) => {
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  });
}
