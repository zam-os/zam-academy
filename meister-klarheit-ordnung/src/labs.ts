import {
  type ChemAction,
  type ChemLabInput,
  type ChemResidue,
  type ChemSoil,
  type ChemSurface,
  evaluateChemGoals,
  evaluateChemSafety,
  INITIAL_CHEM_INPUT,
} from "./models/chem-safety-lab";
import {
  type ClimateLabInput,
  evaluateClimate,
  evaluateClimateGoals,
  INITIAL_CLIMATE_INPUT,
  type VentMode,
} from "./models/climate-lab";
import {
  DOC_CASES,
  type DocDuration,
  type DocFiling,
  type DocLegalBasis,
  type DocsLabInput,
  evaluateDocs,
  evaluateDocsGoals,
  INITIAL_DOCS_INPUT,
} from "./models/docs-lab";
import {
  evaluateFlowGoals,
  type FlowLabInput,
  INITIAL_FLOW_INPUT,
  simulateFlow,
} from "./models/flow-lab";
import {
  type DetergentType,
  DOSE_TABLE_ML,
  type DryingMode,
  evaluateLaundry,
  evaluateLaundryGoals,
  hardnessLabel,
  INITIAL_LAUNDRY_INPUT,
  LAUNDRY_ITEMS,
  type LaundryItemId,
  type LaundryLabInput,
  PROGRAM_CAPACITY_KG,
  type WashProgram,
  type WaterHardness,
} from "./models/laundry-lab";
import {
  type AbsenceScenario,
  evaluateMentalLoad,
  evaluateMentalLoadGoals,
  type HouseholdOwner,
  INITIAL_MENTALLOAD_INPUT,
  MENTAL_LOAD_CHAINS,
  type MentalLoadChainSpec,
  type MentalLoadLabInput,
} from "./models/mentalload-lab";
import {
  type AuthStrategy,
  type BackupStrategy,
  evaluateResilience,
  evaluateResilienceGoals,
  INITIAL_RESILIENCE_INPUT,
  type PasswordStrategy,
  type RecoveryStrategy,
  type ResilienceLabInput,
} from "./models/resilience-lab";
import {
  evaluateStain,
  evaluateStainGoals,
  INITIAL_STAIN_INPUT,
  STAIN_CASES,
  type StainFirstStep,
  type StainHeatCheck,
  type StainLabInput,
  type StainTreatment,
} from "./models/stain-lab";
import type { LabKind } from "./model/types";
import { esc, fmt } from "./workshop";

export interface AllLabStates {
  flow: FlowLabInput;
  climate: ClimateLabInput;
  chem: ChemLabInput;
  laundry: LaundryLabInput;
  stain: StainLabInput;
  docs: DocsLabInput;
  resilience: ResilienceLabInput;
  mentalload: MentalLoadLabInput;
}

export function initialLabStates(): AllLabStates {
  return {
    flow: { ...INITIAL_FLOW_INPUT },
    climate: { ...INITIAL_CLIMATE_INPUT },
    chem: { ...INITIAL_CHEM_INPUT },
    laundry: { ...INITIAL_LAUNDRY_INPUT },
    stain: { ...INITIAL_STAIN_INPUT },
    docs: { ...INITIAL_DOCS_INPUT },
    resilience: { ...INITIAL_RESILIENCE_INPUT },
    mentalload: {
      absence: INITIAL_MENTALLOAD_INPUT.absence,
      chains: {
        laundry: { ...INITIAL_MENTALLOAD_INPUT.chains.laundry },
        appointments: { ...INITIAL_MENTALLOAD_INPUT.chains.appointments },
        groceries: { ...INITIAL_MENTALLOAD_INPUT.chains.groceries },
        bills: { ...INITIAL_MENTALLOAD_INPUT.chains.bills },
      },
    },
  };
}

function renderGoals(goals: readonly { id: string; label: string; reached: boolean }[]): string {
  return `<div class="lab-goals" aria-live="polite">
    <h3>3 Labor-Ziele zum Ausprobieren</h3>
    <ul>${goals
      .map(
        (g) =>
          `<li class="${g.reached ? "goal-done" : ""}"><span class="goal-mark" aria-hidden="true">${g.reached ? "✓" : "○"}</span><span>${esc(g.label)}</span></li>`,
      )
      .join("")}</ul>
  </div>`;
}

export function renderFlowSvg(input: FlowLabInput): string {
  const res = simulateFlow(input);
  const maxVal = Math.max(12, res.peakBacklog, input.arrivalsPerDay * 2);
  const chartTop = 44;
  const chartBottom = 188;
  const chartH = chartBottom - chartTop;
  const left = 52;
  const stepX = 88;
  const barW = 46;

  const yOf = (v: number) => chartBottom - (v / maxVal) * chartH;
  const gridSteps = [0, Math.round(maxVal / 2), maxVal];

  const bars = res.days
    .map((d, i) => {
      const x = left + 16 + i * stepX;
      const peakY = yOf(d.peakBeforeReset);
      const endY = yOf(d.endOfDay);
      const peakH = Math.max(2, chartBottom - peakY);
      const endH = d.endOfDay > 0 ? Math.max(3, chartBottom - endY) : 0;
      return `<g>
        <rect x="${x}" y="${peakY.toFixed(1)}" width="${barW}" height="${peakH.toFixed(1)}" rx="5" class="svg-bar-peak"/>
        ${endH > 0 ? `<rect x="${x + 6}" y="${endY.toFixed(1)}" width="${barW - 12}" height="${endH.toFixed(1)}" rx="4" class="${d.skipped ? "svg-bar-warn" : "svg-bar-end"}"/>` : ""}
        <text x="${x + barW / 2}" y="${(peakY - 6).toFixed(1)}" text-anchor="middle" class="svg-tiny">${d.peakBeforeReset}</text>
        <text x="${x + barW / 2}" y="${chartBottom + 16}" text-anchor="middle" class="svg-tiny">${esc(d.label)}</text>
        <text x="${x + barW / 2}" y="${chartBottom + 31}" text-anchor="middle" class="svg-sub-tiny">${d.skipped ? "Ausfall" : `Ende: ${d.endOfDay}`}</text>
      </g>`;
    })
    .join("");

  const meanY = yOf(res.meanBacklog);

  return `<svg class="lab-svg" viewBox="0 0 690 236" role="img" aria-label="7-Tage-Verlauf von Tages-Spitzenbestand und Endbestand im Haushalt">
    <rect x="0" y="0" width="690" height="236" rx="12" class="svg-canvas"/>
    <line x1="52" y1="20" x2="78" y2="20" class="svg-mean-line"/>
    <text x="86" y="24" class="svg-small-strong">Ø Bestand L = ${fmt(res.meanBacklog)} Teile (gestrichelte Linie)</text>
    ${gridSteps
      .map((val) => {
        const y = yOf(val);
        return `<line x1="${left}" y1="${y.toFixed(1)}" x2="670" y2="${y.toFixed(1)}" class="svg-grid"/>
          <text x="${left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="svg-tiny">${val}</text>`;
      })
      .join("")}
    <line x1="${left}" y1="${meanY.toFixed(1)}" x2="670" y2="${meanY.toFixed(1)}" class="svg-mean-line"/>
    ${bars}
  </svg>`;
}

export function renderClimateSvg(input: ClimateLabInput): string {
  const res = evaluateClimate(input);
  const barX = 24;
  const barW = 312;
  const rhX = (pct: number) => barX + (Math.max(0, Math.min(100, pct)) / 100) * barW;
  const tempX = (t: number) => barX + ((Math.max(-5, Math.min(25, t)) + 5) / 30) * barW;
  const wallCol =
    res.moldRisk === "high"
      ? "svg-warn-fill"
      : res.moldRisk === "medium"
        ? "svg-viz-active"
        : "svg-ok-fill";

  return `<svg class="lab-svg laundry-meter-svg" viewBox="0 0 360 220" role="img" aria-label="Live-Grafik für Wandfeuchte, 80-Prozent-Schimmelgrenze und Taupunkt">
    <rect x="0" y="0" width="360" height="220" rx="12" class="svg-card"/>
    <text x="24" y="30" class="svg-card-title">Wandfeuchte &amp; Taupunkt-Abstand</text>

    <text x="24" y="58" class="svg-tiny">Wandfeuchte: ${fmt(res.wallRhPct)} % (UBA: 70–80 %)</text>
    <rect x="${barX}" y="68" width="${barW}" height="15" rx="7" class="svg-track"/>
    <rect x="${barX}" y="68" width="${Math.round((barW * res.wallRhPct) / 100)}" height="15" rx="7" class="${wallCol}"/>
    <line x1="${rhX(70).toFixed(1)}" y1="64" x2="${rhX(70).toFixed(1)}" y2="87" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="${rhX(70).toFixed(1)}" y="102" text-anchor="middle" class="svg-sub-tiny">70 %</text>
    <line x1="${rhX(80).toFixed(1)}" y1="62" x2="${rhX(80).toFixed(1)}" y2="89" stroke="currentColor" stroke-width="2"/>
    <text x="${rhX(80).toFixed(1)}" y="102" text-anchor="middle" class="svg-sub-tiny">80 %</text>

    <text x="24" y="126" class="svg-tiny">Taupunkt ${fmt(res.dewPointC)} °C vs. Wand ${fmt(res.wallTempC)} °C</text>
    <rect x="${barX}" y="136" width="${barW}" height="12" rx="6" class="svg-track"/>
    <circle cx="${tempX(res.dewPointC).toFixed(1)}" cy="142" r="6.5" class="svg-warn-fill"/>
    <circle cx="${tempX(res.wallTempC).toFixed(1)}" cy="142" r="6.5" class="${res.condensation ? "svg-warn-fill" : "svg-ok-fill"}"/>
    <text x="24" y="164" class="svg-sub-tiny">−5 °C</text>
    <text x="180" y="164" text-anchor="middle" class="svg-sub-tiny">10 °C</text>
    <text x="336" y="164" text-anchor="end" class="svg-sub-tiny">25 °C</text>

    <rect x="24" y="176" width="150" height="30" rx="7" class="${res.condensation ? "svg-warn-fill" : "svg-ok-fill"}" opacity="0.22"/>
    <text x="99" y="195" text-anchor="middle" class="svg-tiny">${res.condensation ? "✕ Kondenswasser!" : "✓ Kein Tauwasser"}</text>

    <rect x="186" y="176" width="150" height="30" rx="7" class="${wallCol}" opacity="0.22"/>
    <text x="261" y="195" text-anchor="middle" class="svg-tiny">${res.moldRisk === "high" ? "✕ Risiko ≥ 80 %" : res.moldRisk === "medium" ? "● 70–79,9 % UBA" : "✓ Sicher < 70 %"}</text>
  </svg>`;
}

export function renderChemSvg(input: ChemLabInput): string {
  const ev = evaluateChemSafety(input);
  const badgeCol = (ok: boolean) => (ok ? "svg-ok-fill" : "svg-warn-fill");
  const bannerFill = ev.severity === "ok" ? "svg-ok-fill" : "svg-warn-fill";

  return `<svg class="lab-svg laundry-meter-svg" viewBox="0 0 360 212" role="img" aria-label="Sicherheitsstatus für Giftgasgefahr, Materialschutz und Reinigungswirkung">
    <rect x="0" y="0" width="360" height="212" rx="12" class="svg-card"/>
    <text x="24" y="32" class="svg-card-title">Live-Sicherheitsprüfung</text>

    <rect x="24" y="50" width="312" height="54" rx="10" class="${bannerFill}" opacity="0.18"/>
    <text x="180" y="74" text-anchor="middle" class="svg-small-strong">${ev.severity === "critical" ? "STOPP · GIFTGASGEFAHR" : !ev.gasSafe ? "STOPP · RÜCKSTANDSVERBOT" : ev.severity === "ok" ? "SICHER & PASSEND" : "PRÜFEN / ANPASSEN"}</text>
    <text x="180" y="93" text-anchor="middle" class="svg-sub-tiny">${ev.severity === "critical" ? "Akute Giftgasgefahr (Cl₂ / Chloramine)!" : !ev.gasSafe ? "Vor Mittelwechsel erst gründlich klar spülen!" : "Keine gefährliche Misch- oder Rückstandsreaktion"}</text>

    <rect x="24" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.gasSafe)}" opacity="0.2"/>
    <text x="72" y="150" text-anchor="middle" class="svg-big-num">${ev.gasSafe ? "✓" : "✕"}</text>
    <text x="72" y="174" text-anchor="middle" class="svg-tiny">Gas-Schutz</text>

    <rect x="132" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.materialSafe)}" opacity="0.2"/>
    <text x="180" y="150" text-anchor="middle" class="svg-big-num">${ev.materialSafe ? "✓" : "✕"}</text>
    <text x="180" y="174" text-anchor="middle" class="svg-tiny">Material</text>

    <rect x="240" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.actionAppropriate)}" opacity="0.2"/>
    <text x="288" y="150" text-anchor="middle" class="svg-big-num">${ev.actionAppropriate ? "✓" : "✕"}</text>
    <text x="288" y="174" text-anchor="middle" class="svg-tiny">Zielgerecht</text>
  </svg>`;
}

export function renderLaundrySvg(input: LaundryLabInput): string {
  const ev = evaluateLaundry(input);
  const maxKg = Math.max(ev.effectiveMaxLoadKg, input.loadKg, 2);
  const loadPct = Math.min(100, Math.round((input.loadKg / maxKg) * 100));
  const capPct = Math.min(100, Math.round((ev.effectiveMaxLoadKg / maxKg) * 100));
  const doseScale = 160;
  const barX = 24;
  const barW = 312;
  const doseX = (v: number) => barX + Math.min(1, v / doseScale) * barW;

  const badgeCol = (ok: boolean) => (ok ? "svg-ok-fill" : "svg-warn-fill");

  return `<svg class="lab-svg laundry-meter-svg" viewBox="0 0 360 212" role="img" aria-label="Live-Prüfstand für Beladung, Dosierung und Trocknung">
    <rect x="0" y="0" width="360" height="212" rx="12" class="svg-card" data-card="right"/>
    <text x="24" y="32" class="svg-card-title">Live-Prüfung (Verträglichkeit &amp; Dosis)</text>

    <text x="24" y="62" class="svg-tiny">Beladung: ${fmt(input.loadKg)} kg (Ziel: ${fmt(ev.effectiveMinLoadKg)}–${fmt(ev.effectiveMaxLoadKg)} kg)</text>
    <rect x="${barX}" y="72" width="${barW}" height="15" rx="7" class="svg-track"/>
    <rect x="${barX}" y="72" width="${Math.round((barW * loadPct) / 100)}" height="15" rx="7" class="${ev.loadOk ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <line x1="${barX + Math.round((barW * capPct) / 100)}" y1="67" x2="${barX + Math.round((barW * capPct) / 100)}" y2="92" stroke="currentColor" stroke-width="2"/>

    <text x="24" y="118" class="svg-tiny">Dosierung: ${input.doseMl} ml (Ziel: ${ev.doseMinOkMl}–${ev.doseMaxOkMl} ml)</text>
    <rect x="${barX}" y="128" width="${barW}" height="15" rx="7" class="svg-track"/>
    <rect x="${doseX(ev.doseMinOkMl).toFixed(1)}" y="128" width="${Math.max(8, doseX(ev.doseMaxOkMl) - doseX(ev.doseMinOkMl)).toFixed(1)}" height="15" rx="4" class="svg-ok-fill" opacity="0.38"/>
    <circle cx="${doseX(input.doseMl).toFixed(1)}" cy="135.5" r="7.5" class="${ev.doseStatus === "ok" ? "svg-ok-fill" : "svg-warn-fill"}"/>

    <rect x="24" y="162" width="96" height="34" rx="7" class="${badgeCol(ev.compatible)}" opacity="0.22"/>
    <text x="72" y="183" text-anchor="middle" class="svg-tiny">${ev.compatible ? "✓ Waschen" : "✕ Waschen"}</text>

    <rect x="132" y="162" width="96" height="34" rx="7" class="${badgeCol(ev.doseStatus === "ok")}" opacity="0.22"/>
    <text x="180" y="183" text-anchor="middle" class="svg-tiny">${ev.doseStatus === "ok" ? "✓ Dosis" : "✕ Dosis"}</text>

    <rect x="240" y="162" width="96" height="34" rx="7" class="${badgeCol(ev.dryingOk)}" opacity="0.22"/>
    <text x="288" y="183" text-anchor="middle" class="svg-tiny">${ev.dryingOk ? "✓ Trocknen" : "✕ Trocknen"}</text>
  </svg>`;
}

export function renderStainSvg(input: StainLabInput): string {
  const ev = evaluateStain(input);
  const badgeCol = (ok: boolean) => (ok ? "svg-ok-fill" : "svg-warn-fill");

  return `<svg class="lab-svg laundry-meter-svg" viewBox="0 0 360 212" role="img" aria-label="Live-Bewertung für Faserschutz, Farbschutz und Flecklogik">
    <rect x="0" y="0" width="360" height="212" rx="12" class="svg-card"/>
    <text x="24" y="32" class="svg-card-title">Live-Risikoprüfung (${esc(ev.stainCase.stainClass)})</text>

    <rect x="24" y="50" width="312" height="54" rx="10" class="${ev.allOk ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.18"/>
    <text x="180" y="74" text-anchor="middle" class="svg-small-strong">${ev.allOk ? "FLECK SICHER BEHANDELT" : "SCHADENS- ODER FIXIERUNGSRISIKO"}</text>
    <text x="180" y="93" text-anchor="middle" class="svg-sub-tiny">${ev.stainCase.requiresProCare ? "Nicht waschbar · professionelle Textilpflege" : ev.stainCase.bleachAllowed ? "Waschbar · Sauerstoffbleiche erlaubt" : "Waschbar · Bleichverbot beachten"}</text>

    <rect x="24" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.fiberSafe)}" opacity="0.2"/>
    <text x="72" y="150" text-anchor="middle" class="svg-big-num">${ev.fiberSafe ? "✓" : "✕"}</text>
    <text x="72" y="174" text-anchor="middle" class="svg-tiny">Faserschutz</text>

    <rect x="132" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.colorSafe)}" opacity="0.2"/>
    <text x="180" y="150" text-anchor="middle" class="svg-big-num">${ev.colorSafe ? "✓" : "✕"}</text>
    <text x="180" y="174" text-anchor="middle" class="svg-tiny">Farbschutz</text>

    <rect x="240" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.stainLogicOk)}" opacity="0.2"/>
    <text x="288" y="150" text-anchor="middle" class="svg-big-num">${ev.stainLogicOk ? "✓" : "✕"}</text>
    <text x="288" y="174" text-anchor="middle" class="svg-tiny">Flecklogik</text>
  </svg>`;
}

export function renderDocsSvg(input: DocsLabInput): string {
  const ev = evaluateDocs(input);
  const badgeCol = (ok: boolean) => (ok ? "svg-ok-fill" : "svg-warn-fill");

  return `<svg class="lab-svg laundry-meter-svg" viewBox="0 0 360 212" role="img" aria-label="Live-Prüfung für Rechtsgrundlage, Aufbewahrungsfrist und Ablageort">
    <rect x="0" y="0" width="360" height="212" rx="12" class="svg-card"/>
    <text x="24" y="32" class="svg-card-title">Live-Fristenprüfung (DE)</text>

    <rect x="24" y="50" width="312" height="54" rx="10" class="${ev.allOk ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.18"/>
    <text x="180" y="74" text-anchor="middle" class="svg-small-strong">${ev.allOk ? "STIMMIG ZUGEORDNET" : "FRIST ODER ABLAGE PRÜFEN"}</text>
    <text x="180" y="93" text-anchor="middle" class="svg-sub-tiny">${ev.allOk ? "Grundlage, passende Frist und Ordner greifen zusammen" : "§ 14b UStG, BGB (§§ 195, 438, 634a) &amp; VZ als Paar trennen"}</text>

    <rect x="24" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.basisOk)}" opacity="0.2"/>
    <text x="72" y="150" text-anchor="middle" class="svg-big-num">${ev.basisOk ? "✓" : "✕"}</text>
    <text x="72" y="174" text-anchor="middle" class="svg-tiny">Grundlage</text>

    <rect x="132" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.durationOk)}" opacity="0.2"/>
    <text x="180" y="150" text-anchor="middle" class="svg-big-num">${ev.durationOk ? "✓" : "✕"}</text>
    <text x="180" y="174" text-anchor="middle" class="svg-tiny">Mindestfrist</text>

    <rect x="240" y="122" width="96" height="68" rx="8" class="${badgeCol(ev.filingOk)}" opacity="0.2"/>
    <text x="288" y="150" text-anchor="middle" class="svg-big-num">${ev.filingOk ? "✓" : "✕"}</text>
    <text x="288" y="174" text-anchor="middle" class="svg-tiny">Ablageort</text>
  </svg>`;
}

export function renderResilienceSvg(input: ResilienceLabInput): string {
  const ev = evaluateResilience(input);
  const badgeCol = (ok: boolean) => (ok ? "svg-ok-fill" : "svg-warn-fill");

  return `<svg class="lab-svg laundry-meter-svg" viewBox="0 0 360 228" role="img" aria-label="4-Szenarien-Verlustprüfung für Gerätedefekt, Ransomware, Phishing und Handy-Diebstahl">
    <rect x="0" y="0" width="360" height="228" rx="12" class="svg-card"/>
    <text x="24" y="30" class="svg-card-title">4-Szenarien-Stresstest (fiktiv)</text>

    <rect x="24" y="44" width="312" height="44" rx="9" class="${ev.allSafe ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.18"/>
    <text x="180" y="64" text-anchor="middle" class="svg-small-strong">${ev.allSafe ? "0 SINGLE POINTS OF FAILURE" : `${ev.singlePointsOfFailure} ${ev.singlePointsOfFailure === 1 ? "OFFENE AUSFALL-LÜCKE" : "OFFENE AUSFALL-LÜCKEN"}`}</text>
    <text x="180" y="80" text-anchor="middle" class="svg-sub-tiny">${ev.allSafe ? "Alle 4 fiktiven Verlustszenarien abgesichert (BSI)" : "Jede rote Kachel zeigt eine angreifbare Schwachstelle"}</text>

    <rect x="24" y="100" width="150" height="52" rx="8" class="${badgeCol(ev.hardwareSafe)}" opacity="0.2"/>
    <text x="99" y="122" text-anchor="middle" class="svg-tiny" font-weight="700">${ev.hardwareSafe ? "✓" : "✕"} SSD-Defekt</text>
    <text x="99" y="140" text-anchor="middle" class="svg-sub-tiny">${ev.hardwareSafe ? "Kopie vorhanden" : "Totalverlust"}</text>

    <rect x="186" y="100" width="150" height="52" rx="8" class="${badgeCol(ev.ransomwareSafe)}" opacity="0.2"/>
    <text x="261" y="122" text-anchor="middle" class="svg-tiny" font-weight="700">${ev.ransomwareSafe ? "✓" : "✕"} Ransomware</text>
    <text x="261" y="140" text-anchor="middle" class="svg-sub-tiny">${ev.ransomwareSafe ? "Offline-Kopie" : "Wird mitverschlüsselt"}</text>

    <rect x="24" y="162" width="150" height="52" rx="8" class="${badgeCol(ev.phishingSafe)}" opacity="0.2"/>
    <text x="99" y="184" text-anchor="middle" class="svg-tiny" font-weight="700">${ev.phishingSafe ? "✓" : "✕"} Phishing / Leak</text>
    <text x="99" y="202" text-anchor="middle" class="svg-sub-tiny">${ev.phishingSafe ? "Manager + Passkeys" : "Konto gefährdet"}</text>

    <rect x="186" y="162" width="150" height="52" rx="8" class="${badgeCol(ev.deviceLossSafe)}" opacity="0.2"/>
    <text x="261" y="184" text-anchor="middle" class="svg-tiny" font-weight="700">${ev.deviceLossSafe ? "✓" : "✕"} Handy verloren</text>
    <text x="261" y="202" text-anchor="middle" class="svg-sub-tiny">${ev.deviceLossSafe ? "Recovery getrennt" : "Aussperrung droht"}</text>
  </svg>`;
}

export function renderMentalLoadSvg(input: MentalLoadLabInput): string {
  const ev = evaluateMentalLoad(input);
  const ownerShort = (o: HouseholdOwner) => (o === "sam" ? "Sam" : o === "alex" ? "Alex" : "Beide");

  const rows = ev.diagnoses
    .map((d, idx) => {
      const a = input.chains[d.spec.id];
      const y = 66 + idx * 62;
      const statusFill =
        d.status === "uncovered"
          ? "svg-warn-fill"
          : d.status === "split" || d.status === "backup-covered"
            ? "svg-viz-active"
            : "svg-ok-fill";
      const badgeShort =
        d.status === "uncovered"
          ? "✕ Lücke"
          : d.status === "split"
            ? "● Gespalten"
            : d.status === "backup-covered"
              ? "↻ Vertretung"
              : "✓ Stabil";
      const cogLine = `Kopf (4): ${ownerShort(a.anticipate)} · ${ownerShort(a.identify)} · ${ownerShort(a.decide)} · ${ownerShort(a.monitor)}`;
      const exeLine = `Tun: ${ownerShort(a.execute)} · ${a.hasChecklist ? "✓ Liste" : "keine Liste"}`;
      return `<g>
        <rect x="14" y="${y}" width="432" height="54" rx="9" class="svg-card"/>
        <text x="26" y="${y + 21}" class="svg-card-title">${esc(d.spec.title)}</text>
        <rect x="330" y="${y + 7}" width="106" height="22" rx="6" class="${statusFill}" opacity="0.24"/>
        <text x="383" y="${y + 22}" text-anchor="middle" class="svg-tiny" font-weight="700">${badgeShort}</text>
        <text x="26" y="${y + 42}" class="svg-sub-tiny">${cogLine}  |  ${exeLine}</text>
      </g>`;
    })
    .join("");

  const absenceLabel =
    input.absence === "sam-away"
      ? "Stresstest: Sam 1 Woche unterwegs"
      : input.absence === "alex-away"
        ? "Stresstest: Alex 1 Woche unterwegs"
        : "Normalwoche (beide anwesend)";

  return `<svg class="lab-svg" viewBox="0 0 460 322" role="img" aria-label="4-Phasen-Verantwortungs- und Ausfall-Diagramm (Antizipieren, Identifizieren, Entscheiden, Überwachen und Ausführen) für Alex und Sam ohne künstlichen Stress-Score">
    <rect x="0" y="0" width="460" height="322" rx="12" class="svg-canvas"/>
    <text x="16" y="26" class="svg-card-title">4-Phasen-Check (${esc(absenceLabel)})</text>
    <text x="16" y="47" class="svg-sub-tiny">Kopfarbeit (16 Phasen): Sam ${ev.samCognitiveCount} · Alex ${ev.alexCognitiveCount} · Beide ${ev.sharedCognitiveCount} · Gespalten: ${ev.splitChainsCount} · Lücken: ${ev.uncoveredCount}</text>
    ${rows}
  </svg>`;
}

function renderLaundryLabelCard(input: LaundryLabInput): string {
  const ev = evaluateLaundry(input);
  const k = ev.item.labelSummary.decisiveKey;
  return `<div class="laundry-label-card" aria-label="Festes Pflegeetikett für ${esc(ev.item.name)}">
    <div class="laundry-label-head">
      <strong>Etikett: ${esc(ev.item.name)}</strong>
      <small>${esc(ev.item.fiber)}</small>
    </div>
    <ul class="laundry-label-rows">
      <li class="${k === "wash" ? "is-decisive" : ""}"><strong>1 · Waschen:</strong> ${esc(ev.item.labelSummary.wash)}</li>
      <li class="${k === "bleach" ? "is-decisive" : ""}"><strong>2 · Bleichen:</strong> ${esc(ev.item.labelSummary.bleach)}</li>
      <li class="${k === "dry" ? "is-decisive" : ""}"><strong>3 · Trocknen:</strong> ${esc(ev.item.labelSummary.dry)}</li>
      <li><strong>4 · Bügeln:</strong> ${esc(ev.item.labelSummary.iron)}</li>
    </ul>
  </div>`;
}

export function labHtml(kind: LabKind, states: AllLabStates = initialLabStates()): string {
  if (kind === "flow") {
    const flowState = states.flow;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 1 · FLUSS &amp; AUSFALLTAG</span></div>
      <h2 id="lab-heading">Fluss-, WIP- &amp; Ausfalltag-Simulator (Alex &amp; Sam)</h2>
      <p>Trenne <strong>Intervall T</strong>, <strong>mittlere Wartezeit W = T / 2</strong>, <strong>Bestand L</strong> und <strong>Ø Wochenzeit</strong> (inklusive Rüstzeit). Teste im Ausfalltag-Modus, wie viel Kapazitätspuffer nötig ist, damit ein verpasster Tag wieder auf 0 abgebaut wird.</p>
      <div class="lab-controls">
        <label for="flow-arrivals">Täglicher Zugang λ: <strong id="flow-arrivals-val">${flowState.arrivalsPerDay} Teile/Tag</strong>
          <input id="flow-arrivals" type="range" min="2" max="12" step="1" value="${flowState.arrivalsPerDay}" aria-valuetext="${flowState.arrivalsPerDay} Teile pro Tag" />
        </label>
        <label for="flow-interval">Rücksetz-Intervall T: <strong id="flow-interval-val">${flowState.resetIntervalDays} ${flowState.resetIntervalDays === 1 ? "Tag" : "Tage"}</strong>
          <input id="flow-interval" type="range" min="1" max="7" step="1" value="${flowState.resetIntervalDays}" aria-valuetext="${flowState.resetIntervalDays} Tage" />
        </label>
        <label for="flow-setup">Rüstzeit pro Reset: <strong id="flow-setup-val">${fmt(flowState.setupMinutes)} min</strong>
          <input id="flow-setup" type="range" min="1" max="5" step="0.5" value="${flowState.setupMinutes}" aria-valuetext="${fmt(flowState.setupMinutes)} Minuten" />
        </label>
        <label for="flow-cap">Tageskapazität c (bei Ausfalltag): <strong id="flow-cap-val">${flowState.dailyCapacity} Teile/Tag</strong>
          <input id="flow-cap" type="range" min="2" max="14" step="1" value="${flowState.dailyCapacity}" aria-valuetext="${flowState.dailyCapacity} Teile pro Tag" />
        </label>
        <label class="lab-toggle"><input id="flow-skip" type="checkbox" ${flowState.skipDay3 ? "checked" : ""} /> <span>Ausfalltag-Modus (Tag 3 übersprungen, täglicher Reset sonst)</span></label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "climate") {
    const c = states.climate;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 2A · RAUMKLIMA &amp; TAUPUNKT</span></div>
      <h2 id="lab-heading">Feuchte-, Taupunkt- &amp; Lüftungs-Simulator (Alex &amp; Sam)</h2>
      <p>Vergleiche <strong>Gar nicht lüften</strong>, <strong>Kippfenster</strong> und <strong>Stoß-/Querlüften</strong> bei Kälte und trocknender Wäsche. Beobachte, wann die Wandfeuchte den <strong>UBA-Schimmelbereich (70–80 %)</strong> oder den Taupunkt (100 % = Tauwasser) erreicht. <em>Vereinfachtes didaktisches Bauphysik-Modell mit Beispiel-Faktor f<sub>Rsi</sub> = 0,76.</em></p>
      <div class="lab-controls">
        <label for="clim-room">Raumtemperatur: <strong id="clim-room-val">${c.roomTempC} °C</strong>
          <input id="clim-room" type="range" min="16" max="22" step="1" value="${c.roomTempC}" aria-valuetext="${c.roomTempC} Grad Celsius" />
        </label>
        <label for="clim-out">Außentemperatur: <strong id="clim-out-val">${fmt(c.outdoorTempC)} °C</strong>
          <input id="clim-out" type="range" min="-5" max="15" step="5" value="${c.outdoorTempC}" aria-valuetext="${fmt(c.outdoorTempC)} Grad Celsius" />
        </label>
        <label for="clim-rh">Ausgangs-Raumfeuchte (vor Lüften): <strong id="clim-rh-val">${c.indoorRhPct} %</strong>
          <input id="clim-rh" type="range" min="40" max="80" step="5" value="${c.indoorRhPct}" aria-valuetext="${c.indoorRhPct} Prozent" />
        </label>
        <label for="clim-vent">Lüftungsart
          <select id="clim-vent">
            <option value="none" ${c.ventMode === "none" ? "selected" : ""}>Gar nicht lüften (Fenster zu)</option>
            <option value="tilt" ${c.ventMode === "tilt" ? "selected" : ""}>Dauer-Kippfenster (kühlt Laibung aus)</option>
            <option value="shock" ${c.ventMode === "shock" ? "selected" : ""}>Stoß- / Querlüften (5–10 min weit auf)</option>
          </select>
        </label>
        <label class="lab-toggle"><input id="clim-laundry" type="checkbox" ${c.laundryIndoors ? "checked" : ""} /> <span>Nasser Wäscheständer im Zimmer (UBA: 50–200 g/h · Faustwert ~1,5–2 L/Ladung)</span></label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "chem") {
    const ch = states.chem;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 2B · REINIGER- &amp; RÜCKSTANDS-PRÜFSTAND</span></div>
      <h2 id="lab-heading">Gefahrenschutz-, pH- &amp; Rückstands-Prüfstand (Alex &amp; Sam)</h2>
      <p>Prüfe vor jedem Einsatz <strong>Oberfläche</strong>, <strong>Schmutzart</strong> und den <strong>Pflicht-Check „Vorheriges Mittel / Rückstand“</strong>. Eine gefährliche Kombination kann das Ziel niemals erreichen — bei Vor- oder unbekanntem Rückstand schützt nur sofortiges Stoppen und Spülen.</p>
      <div class="lab-controls">
        <label for="chem-surface">Oberfläche
          <select id="chem-surface">
            <option value="ceramic-wc" ${ch.surface === "ceramic-wc" ? "selected" : ""}>Keramik-WC / säurefeste Spüle</option>
            <option value="marble-stone" ${ch.surface === "marble-stone" ? "selected" : ""}>Marmor / kalkhaltiger Naturstein</option>
            <option value="stainless-stove" ${ch.surface === "stainless-stove" ? "selected" : ""}>Edelstahl-Herd / Arbeitsfläche</option>
            <option value="chrome-faucet" ${ch.surface === "chrome-faucet" ? "selected" : ""}>Verchromte Bad-Armatur</option>
          </select>
        </label>
        <label for="chem-soil">Verschmutzung
          <select id="chem-soil">
            <option value="limescale" ${ch.soil === "limescale" ? "selected" : ""}>Kalkränder / Wasserflecken</option>
            <option value="grease" ${ch.soil === "grease" ? "selected" : ""}>Fett &amp; Kochspritzer</option>
            <option value="mold-stain" ${ch.soil === "mold-stain" ? "selected" : ""}>Oberflächliche Stock-/Schimmelspur</option>
            <option value="daily-dust" ${ch.soil === "daily-dust" ? "selected" : ""}>Normaler Alltagsstaub</option>
          </select>
        </label>
        <label for="chem-residue">Vorheriges Mittel / Rückstand (Pflicht-Check!)
          <select id="chem-residue">
            <option value="none" ${ch.previousResidue === "none" ? "selected" : ""}>Kein Rückstand (saubere Fläche, frisches Tuch)</option>
            <option value="acid-descaler" ${ch.previousResidue === "acid-descaler" ? "selected" : ""}>Saurer Entkalker / WC-Reiniger im Becken</option>
            <option value="chlorine-bleach" ${ch.previousResidue === "chlorine-bleach" ? "selected" : ""}>Chlorreiniger / Natriumhypochlorit-Rest</option>
            <option value="ammonia-cleaner" ${ch.previousResidue === "ammonia-cleaner" ? "selected" : ""}>Ammoniak- / Salmiak-Reiniger-Rest</option>
            <option value="unknown" ${ch.previousResidue === "unknown" ? "selected" : ""}>Unbekannter Rückstand (benutzter Schwamm / Becken)</option>
          </select>
        </label>
        <label for="chem-action">Geplante Maßnahme / Mittel
          <select id="chem-action">
            <option value="stop-rinse" ${ch.plannedAction === "stop-rinse" ? "selected" : ""}>STOPP — erst gründlich klar spülen &amp; Tuch wechseln</option>
            <option value="neutral" ${ch.plannedAction === "neutral" ? "selected" : ""}>Milder Allzweck- / Neutralreiniger + Mikrofasertuch</option>
            <option value="citric-acid" ${ch.plannedAction === "citric-acid" ? "selected" : ""}>Saurer Sanitärreiniger (Zitronensäure)</option>
            <option value="alkaline-degreaser" ${ch.plannedAction === "alkaline-degreaser" ? "selected" : ""}>Handspülmittel / milder Fettlöser</option>
            <option value="ammonia-glass" ${ch.plannedAction === "ammonia-glass" ? "selected" : ""}>Ammoniakhaltiger Glas-/Fettlöser (Salmiak)</option>
            <option value="chlorine" ${ch.plannedAction === "chlorine" ? "selected" : ""}>Chlorreiniger (Natriumhypochlorit)</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "stain") {
    const st = states.stain;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 4 · 12-FÄLLE-FLECKEN-TRIAGE</span></div>
      <h2 id="lab-heading">Flecken- &amp; Formstabilitäts-Triage (Alex &amp; Sam)</h2>
      <p>Wähle einen der <strong>12 Alltagsfälle</strong> (inklusive Kontrastpaaren mit identischem Fleck auf unterschiedlichem Etikett), lies zuerst Wasch- und Bleichgrenze und stelle Sofort-Schritt, Mittel und Hitzekontrolle sicher ein.</p>
      <div class="lab-controls">
        <label for="stain-case" class="lab-span-full">Alltagsfall (12 Fälle inkl. Kontrastpaare)
          <select id="stain-case">${STAIN_CASES.map((c) => `<option value="${c.id}" ${c.id === st.caseId ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select>
        </label>
        <label for="stain-step">1. Sofort-Maßnahme
          <select id="stain-step">
            <option value="cold-rinse" ${st.firstStep === "cold-rinse" ? "selected" : ""}>Sofort KALT abtupfen / ausspülen</option>
            <option value="hot-rinse" ${st.firstStep === "hot-rinse" ? "selected" : ""}>Sofort HEISS (60 °C) ausspülen</option>
            <option value="surfactant-pre" ${st.firstStep === "surfactant-pre" ? "selected" : ""}>Sanft mit geeignetem Tensid/Spezialmittel eintupfen</option>
            <option value="rub-hard" ${st.firstStep === "rub-hard" ? "selected" : ""}>Kräftig ausreiben / schrubben</option>
            <option value="dry-pro" ${st.firstStep === "dry-pro" ? "selected" : ""}>Nur TROCKEN abtupfen → Textilreinigung</option>
          </select>
        </label>
        <label for="stain-treat">2. Waschmittel / Behandlung
          <select id="stain-treat">
            <option value="oxygen-bleach" ${st.treatment === "oxygen-bleach" ? "selected" : ""}>Vollwaschpulver / Sauerstoffbleiche</option>
            <option value="color-mild" ${st.treatment === "color-mild" ? "selected" : ""}>Colorwaschmittel (ohne Bleiche)</option>
            <option value="wool-approved" ${st.treatment === "wool-approved" ? "selected" : ""}>Ausdrückliches Woll-/Seidenwaschmittel</option>
            <option value="none-pro" ${st.treatment === "none-pro" ? "selected" : ""}>Keine Haus-Nasswäsche (Profi-Pflege)</option>
          </select>
        </label>
        <label for="stain-heat" class="lab-span-full">3. Trocknen / Übergabe &amp; Hitzekontrolle
          <select id="stain-heat">
            <option value="check-before-dry" ${st.heatCheck === "check-before-dry" ? "selected" : ""}>Nach dem Waschen im nassen Zustand Fleck prüfen, dann passend trocknen</option>
            <option value="pro-handoff" ${st.heatCheck === "pro-handoff" ? "selected" : ""}>Trocken &amp; ohne Hitze an die Textilreinigung übergeben (Fleckart nennen)</option>
            <option value="tumble-hot" ${st.heatCheck === "tumble-hot" ? "selected" : ""}>Direkt ungeprüft heiß in den Trockner / bügeln</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "docs") {
    const d = states.docs;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 5A · DOKUMENTEN- &amp; FRISTEN-TRIAGE</span></div>
      <h2 id="lab-heading">Fristen- &amp; Ablage-Prüfstand für Deutschland (Alex &amp; Sam)</h2>
      <p>Wähle eines von <strong>10 fiktiven Dokumenten</strong> aus dem Haushalt von Alex &amp; Sam und ordne <strong>Rechtsgrundlage</strong> (§ 14b UStG, §§ 195/199/438/634a BGB, Verbraucherzentrale), <strong>passende Mindestfrist</strong> (als stimmiges Paar!) und <strong>Ablageort</strong> zu (Orientierung im Lernpaket, keine individuelle Rechts- oder Steuerberatung).</p>
      <div class="lab-controls">
        <label for="docs-case" class="lab-span-full">Fiktives Dokument (10 Fälle inkl. Kontrastpaare)
          <select id="docs-case">${DOC_CASES.map((c) => `<option value="${c.id}" ${c.id === d.caseId ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select>
        </label>
        <label for="docs-basis">1. Rechtsgrundlage / Kategorie
          <select id="docs-basis">
            <option value="ustg-pflicht" ${d.basis === "ustg-pflicht" ? "selected" : ""}>Gesetzliche Pflicht (§ 14b UStG · Privat / Grundstück)</option>
            <option value="bgb-frist" ${d.basis === "bgb-frist" ? "selected" : ""}>Zivilrechtliche Verjährung / Gewährleistung (§§ 195, 199, 438, 634a BGB)</option>
            <option value="vz-empfehlung" ${d.basis === "vz-empfehlung" ? "selected" : ""}>Praxisempfehlung der Verbraucherzentrale</option>
            <option value="lebensdokument" ${d.basis === "lebensdokument" ? "selected" : ""}>Dauerhaftes Lebens- oder Vorsorgedokument</option>
            <option value="keine-frist" ${d.basis === "keine-frist" ? "selected" : ""}>Keine Rechtswirkung / Werbepost</option>
          </select>
        </label>
        <label for="docs-duration">2. Mindest-Aufbewahrungsdauer
          <select id="docs-duration">
            <option value="sofort" ${d.duration === "sofort" ? "selected" : ""}>Sofort aussortieren (0 Jahre)</option>
            <option value="2-jahre" ${d.duration === "2-jahre" ? "selected" : ""}>Mindestens 2 Jahre</option>
            <option value="3-jahre" ${d.duration === "3-jahre" ? "selected" : ""}>Mindestens 3 Jahre (ab Jahresende § 199 BGB / nach Auszug)</option>
            <option value="5-jahre" ${d.duration === "5-jahre" ? "selected" : ""}>Mindestens 5 Jahre (Bauwerk § 634a / § 438 BGB)</option>
            <option value="6-jahre" ${d.duration === "6-jahre" ? "selected" : ""}>Mindestens 6 Jahre (selbst nutzende Eigentümer · VZ)</option>
            <option value="dauerhaft" ${d.duration === "dauerhaft" ? "selected" : ""}>Dauerhaft / Besitzdauer aufbewahren</option>
          </select>
        </label>
        <label for="docs-filing" class="lab-span-full">3. Ablageort / Umgang
          <select id="docs-filing">
            <option value="jahresordner" ${d.filing === "jahresordner" ? "selected" : ""}>Laufender Jahres- &amp; Fristenordner (nach Ablauf schreddern)</option>
            <option value="garantie-objekt" ${d.filing === "garantie-objekt" ? "selected" : ""}>Garantie- &amp; Objektmappe (Hausrat / Bauwerk)</option>
            <option value="lebensordner" ${d.filing === "lebensordner" ? "selected" : ""}>Dauerhafter Lebensordner (Originale &amp; Rente)</option>
            <option value="vorsorgemappe" ${d.filing === "vorsorgemappe" ? "selected" : ""}>Separate, auffindbare Vorsorgemappe (geplanter Pfad „Alternde Eltern“)</option>
            <option value="papierkorb" ${d.filing === "papierkorb" ? "selected" : ""}>Direkt am Briefkasten ins Altpapier</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "resilience") {
    const r = states.resilience;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 5B · FIKTIVER GERÄTESICHERUNGS- &amp; VERLUST-CHECK</span></div>
      <h2 id="lab-heading">Resilienz- &amp; Single-Point-of-Failure-Prüfstand (Alex &amp; Sam)</h2>
      <p>Prüfe am <strong>fiktiven Gerätesetup von Alex &amp; Sam</strong> (keine Eingabe eigener Passwörter oder privater Sicherheitslücken!), ob Daten und Konten gegen SSD-Defekt, Ransomware, Echtzeit-Phishing (BSI-2FA-Bewertung) und Smartphone-Verlust abgesichert sind.</p>
      <div class="lab-controls">
        <label for="res-backup">1. Datensicherung (Backup-Konzept)
          <select id="res-backup">
            <option value="none" ${r.backup === "none" ? "selected" : ""}>Kein Backup (Daten nur auf dem Laptop)</option>
            <option value="local-usb-attached" ${r.backup === "local-usb-attached" ? "selected" : ""}>USB-Festplatte dauerhaft am Laptop angesteckt</option>
            <option value="cloud-sync-only" ${r.backup === "cloud-sync-only" ? "selected" : ""}>Nur automatische Cloud-Synchronisation</option>
            <option value="3-2-1-offline" ${r.backup === "3-2-1-offline" ? "selected" : ""}>3-2-1 inkl. abgesteckter, räumlich getrennter Offline-Kopie</option>
          </select>
        </label>
        <label for="res-pw">2. Passwort-Strategie
          <select id="res-pw">
            <option value="reuse" ${r.passwords === "reuse" ? "selected" : ""}>Dasselbe Lieblingspasswort bei mehreren Konten</option>
            <option value="weak-list" ${r.passwords === "weak-list" ? "selected" : ""}>Kurze Muster-Passwörter mit Zahl am Ende</option>
            <option value="manager-unique" ${r.passwords === "manager-unique" ? "selected" : ""}>Passwortmanager mit langen, einmaligen Passwörtern (BSI)</option>
          </select>
        </label>
        <label for="res-auth">3. Anmeldung &amp; Zweiter Faktor (BSI-2FA-Bewertung)
          <select id="res-auth">
            <option value="password-only" ${r.auth === "password-only" ? "selected" : ""}>Nur Passwort ohne zweiten Faktor</option>
            <option value="sms-2fa" ${r.auth === "sms-2fa" ? "selected" : ""}>SMS-TAN (nicht echtzeit-phishingresistent · BSI)</option>
            <option value="totp-app" ${r.auth === "totp-app" ? "selected" : ""}>Authenticator-App / TOTP (gut bei Leak, nicht gegen Echtzeit-Phishing · BSI)</option>
            <option value="passkeys" ${r.auth === "passkeys" ? "selected" : ""}>Passkeys / FIDO2 (phishingresistent gegen Echtzeit-Phishing · BSI)</option>
          </select>
        </label>
        <label for="res-rec">4. Wiederherstellung bei Smartphone-Verlust
          <select id="res-rec">
            <option value="none" ${r.recovery === "none" ? "selected" : ""}>Keine Notfallcodes / kein Backup hinterlegt</option>
            <option value="same-device" ${r.recovery === "same-device" ? "selected" : ""}>Notfallcodes als Screenshot auf demselben Smartphone</option>
            <option value="separate-offline" ${r.recovery === "separate-offline" ? "selected" : ""}>Getrennt gesichert (2. FIDO2-Stick / Backup laut BSI + Offline-Codes)</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "mentalload") {
    const ml = states.mentalload;
    const ownerOpts = (cur: HouseholdOwner) => `
      <option value="sam" ${cur === "sam" ? "selected" : ""}>Sam</option>
      <option value="alex" ${cur === "alex" ? "selected" : ""}>Alex</option>
      <option value="shared" ${cur === "shared" ? "selected" : ""}>Gemeinsam</option>
    `;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 6 · 4-PHASEN-VERANTWORTUNGS- &amp; AUSFALL-DIAGRAMM</span></div>
      <h2 id="lab-heading">Mental-Load- &amp; Vertretungs-Prüfstand (Beispielhaushalt Alex &amp; Sam)</h2>
      <p>Im Ausgangsfall teilen Alex &amp; Sam die sichtbare Ausführung 50/50 — doch alle vier unsichtbaren Kopfarbeits-Phasen nach Daminger (2019) (<strong>Antizipieren, Identifizieren, Entscheiden, Überwachen</strong>) liegen geballt bei Sam. Schalte den <strong>Ausfall-Stresstest</strong> ein (prüft alle 4 Phasen <em>und</em> die Ausführung) und baue geschlossene, vertretungsfähige Ketten — ganz ohne künstlichen Stress-Score.</p>
      <div class="lab-controls">
        <label for="ml-absence" class="lab-span-full">Ausfall-Stresstest (Vertretungsszenario)
          <select id="ml-absence">
            <option value="none" ${ml.absence === "none" ? "selected" : ""}>Normalwoche (Alex &amp; Sam beide anwesend)</option>
            <option value="sam-away" ${ml.absence === "sam-away" ? "selected" : ""}>Stresstest: Sam ist 1 Woche unterwegs</option>
            <option value="alex-away" ${ml.absence === "alex-away" ? "selected" : ""}>Stresstest: Alex ist 1 Woche unterwegs</option>
          </select>
        </label>
      </div>
      <div class="ml-chain-grid">${MENTAL_LOAD_CHAINS.map((spec) => {
        const a = ml.chains[spec.id];
        return `<fieldset class="ml-chain-card">
          <legend>${esc(spec.title)}</legend>
          <div class="ml-chain-status-row"><span class="ml-chain-badge" id="ml-${spec.id}-badge">Status</span></div>
          <p class="small">${esc(spec.cognitiveExample)}</p>
          <div class="ml-chain-fields">
            <label for="ml-${spec.id}-ant">1 · Antizipieren
              <select id="ml-${spec.id}-ant" data-ml-chain="${spec.id}" data-ml-field="anticipate">${ownerOpts(a.anticipate)}</select>
            </label>
            <label for="ml-${spec.id}-id">2 · Identifizieren
              <select id="ml-${spec.id}-id" data-ml-chain="${spec.id}" data-ml-field="identify">${ownerOpts(a.identify)}</select>
            </label>
            <label for="ml-${spec.id}-dec">3 · Entscheiden
              <select id="ml-${spec.id}-dec" data-ml-chain="${spec.id}" data-ml-field="decide">${ownerOpts(a.decide)}</select>
            </label>
            <label for="ml-${spec.id}-mon">4 · Überwachen
              <select id="ml-${spec.id}-mon" data-ml-chain="${spec.id}" data-ml-field="monitor">${ownerOpts(a.monitor)}</select>
            </label>
            <label for="ml-${spec.id}-exe" class="ml-exec-field">Ausführen (sichtbar)
              <select id="ml-${spec.id}-exe" data-ml-chain="${spec.id}" data-ml-field="execute">${ownerOpts(a.execute)}</select>
            </label>
          </div>
          <label class="lab-toggle"><input id="ml-${spec.id}-chk" type="checkbox" data-ml-chain="${spec.id}" data-ml-field="hasChecklist" ${a.hasChecklist ? "checked" : ""} /> <span>Kurze Übergabe-Checkliste sichtbar hinterlegt</span></label>
        </fieldset>`;
      }).join("")}</div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  const laundryState = states.laundry;
  return `<section class="panel lab" aria-labelledby="lab-heading">
    <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 3 · ETIKETT, DOSIERUNG &amp; TROCKNEN</span></div>
    <h2 id="lab-heading">Pflegeetikett-, Programm- &amp; Dosier-Prüfstand (Alex &amp; Sam)</h2>
    <p>Wähle einen festen Wäscheposten aus dem Haushalt von Alex &amp; Sam, lies die hervorgehobene Einschränkung im Etikett und stelle Programm, Temperatur, Waschmittel, Beladung, Dosierung und Trocknung widerspruchsfrei ein.</p>
    <div class="lab-controls">
      <label for="laundry-item">Wäscheposten (festes Etikett)
        <select id="laundry-item">${LAUNDRY_ITEMS.map((item) => `<option value="${item.id}" ${item.id === laundryState.itemId ? "selected" : ""}>${esc(item.name)}</option>`).join("")}</select>
      </label>
      <label for="laundry-program">Waschprogramm (Kapazität im 7-kg-Gerät)
        <select id="laundry-program">
          <option value="normal" ${laundryState.program === "normal" ? "selected" : ""}>Normal / Baumwolle (max. ${fmt(PROGRAM_CAPACITY_KG.normal)} kg)</option>
          <option value="gentle" ${laundryState.program === "gentle" ? "selected" : ""}>Pflegeleicht · 1/2 (max. ${fmt(PROGRAM_CAPACITY_KG.gentle)} kg)</option>
          <option value="wool" ${laundryState.program === "wool" ? "selected" : ""}>Wolle · ~1/5 (max. ${fmt(PROGRAM_CAPACITY_KG.wool)} kg)</option>
        </select>
      </label>
      <label for="laundry-temp">Temperatur
        <select id="laundry-temp">
          <option value="20" ${laundryState.tempC === 20 ? "selected" : ""}>20 °C</option>
          <option value="30" ${laundryState.tempC === 30 ? "selected" : ""}>30 °C</option>
          <option value="40" ${laundryState.tempC === 40 ? "selected" : ""}>40 °C</option>
          <option value="60" ${laundryState.tempC === 60 ? "selected" : ""}>60 °C</option>
        </select>
      </label>
      <label for="laundry-detergent">Waschmitteltyp
        <select id="laundry-detergent">
          <option value="universal" ${laundryState.detergent === "universal" ? "selected" : ""}>Vollwaschpulver (mit Bleiche)</option>
          <option value="color" ${laundryState.detergent === "color" ? "selected" : ""}>Colorwaschmittel (ohne Bleiche)</option>
          <option value="delicate-generic" ${laundryState.detergent === "delicate-generic" ? "selected" : ""}>Feinwaschmittel (ohne Wollfreigabe)</option>
          <option value="wool-approved" ${laundryState.detergent === "wool-approved" ? "selected" : ""}>Wollwaschmittel (für Wolle &amp; Seide)</option>
        </select>
      </label>
      <label for="laundry-hardness">Wasserhärte am Wohnort
        <select id="laundry-hardness">
          <option value="soft" ${laundryState.hardness === "soft" ? "selected" : ""}>weich (&lt; 8,4 °dH)</option>
          <option value="medium" ${laundryState.hardness === "medium" ? "selected" : ""}>mittel (8,4–14 °dH)</option>
          <option value="hard" ${laundryState.hardness === "hard" ? "selected" : ""}>hart (&gt; 14 °dH)</option>
        </select>
      </label>
      <label for="laundry-drying">Trocknungsart
        <select id="laundry-drying">
          <option value="line" ${laundryState.drying === "line" ? "selected" : ""}>Leine / Bügel (Lufttrocknen)</option>
          <option value="flat" ${laundryState.drying === "flat" ? "selected" : ""}>Liegend auf Handtuch trocknen</option>
          <option value="tumble-low" ${laundryState.drying === "tumble-low" ? "selected" : ""}>Trockner · Schontrocknen (1 Punkt)</option>
          <option value="tumble-normal" ${laundryState.drying === "tumble-normal" ? "selected" : ""}>Trockner · Normal (2 Punkte)</option>
        </select>
      </label>
      <label for="laundry-load">Tatsächliche Beladung: <strong id="laundry-load-val">${fmt(laundryState.loadKg)} kg</strong>
        <input id="laundry-load" type="range" min="1" max="7" step="0.5" value="${laundryState.loadKg}" aria-valuetext="${fmt(laundryState.loadKg)} Kilogramm" />
      </label>
      <label for="laundry-dose">Dosierung: <strong id="laundry-dose-val">${laundryState.doseMl} ml</strong>
        <input id="laundry-dose" type="range" min="20" max="150" step="5" value="${laundryState.doseMl}" aria-valuetext="${laundryState.doseMl} Milliliter" />
      </label>
      <label class="lab-toggle"><input id="laundry-softener" type="checkbox" ${laundryState.softener ? "checked" : ""} /> <span>Weichspüler zusätzlich einfüllen</span></label>
    </div>
    <details class="dose-table-details"><summary>Beispiel-Dosiertabelle anzeigen (Basis 4–5 kg · ≤ 2,5 kg: × 0,65 · ≥ 6 kg: + 20 ml)</summary>
      <div class="table-scroll">
        <table>
          <thead><tr><th scope="col">Wasserhärte</th><th scope="col">Normal verschmutzt</th><th scope="col">Stark verschmutzt / Hygiene</th></tr></thead>
          <tbody>
            <tr><td>Weich</td><td>${DOSE_TABLE_ML.soft.normal} ml</td><td>${DOSE_TABLE_ML.soft.heavy} ml</td></tr>
            <tr><td>Mittel</td><td>${DOSE_TABLE_ML.medium.normal} ml</td><td>${DOSE_TABLE_ML.medium.heavy} ml</td></tr>
            <tr><td>Hart</td><td>${DOSE_TABLE_ML.hard.normal} ml</td><td>${DOSE_TABLE_ML.hard.heavy} ml</td></tr>
          </tbody>
        </table>
      </div>
      <p class="small">Hinweis: Dies sind Beispielwerte für den Prüfstand — im Alltag gilt stets die Dosiertabelle auf deiner eigenen Waschmittelpackung.</p>
    </details>
    <div id="lab-output" aria-live="polite"></div>
  </section>`;
}

export function bindLab(kind: LabKind, root: HTMLElement, states: AllLabStates): void {
  const out = root.querySelector<HTMLElement>("#lab-output");
  if (!out) return;

  const syncSlider = (el: HTMLInputElement) => {
    el.style.setProperty("--attr-min", el.min || "0");
    el.style.setProperty("--attr-max", el.max || "100");
    el.style.setProperty("--control-value", el.value);
  };

  if (kind === "flow") {
    const arrivals = root.querySelector<HTMLInputElement>("#flow-arrivals")!;
    const interval = root.querySelector<HTMLInputElement>("#flow-interval")!;
    const setup = root.querySelector<HTMLInputElement>("#flow-setup")!;
    const cap = root.querySelector<HTMLInputElement>("#flow-cap")!;
    const skip = root.querySelector<HTMLInputElement>("#flow-skip")!;
    const inputs = [arrivals, interval, setup, cap];

    const render = () => {
      inputs.forEach(syncSlider);
      const state: FlowLabInput = {
        arrivalsPerDay: Number(arrivals.value),
        resetIntervalDays: Number(interval.value),
        skipDay3: skip.checked,
        dailyCapacity: Number(cap.value),
        setupMinutes: Number(setup.value),
        minutesPerItem: 1,
      };
      states.flow = state;
      interval.disabled = state.skipDay3;
      cap.disabled = !state.skipDay3;

      root.querySelector("#flow-arrivals-val")!.textContent = `${state.arrivalsPerDay} Teile/Tag`;
      arrivals.setAttribute("aria-valuetext", `${state.arrivalsPerDay} Teile pro Tag`);
      root.querySelector("#flow-interval-val")!.textContent = `${state.resetIntervalDays} ${state.resetIntervalDays === 1 ? "Tag" : "Tage"}`;
      interval.setAttribute("aria-valuetext", `${state.resetIntervalDays} Tage`);
      root.querySelector("#flow-setup-val")!.textContent = `${fmt(state.setupMinutes)} min`;
      setup.setAttribute("aria-valuetext", `${fmt(state.setupMinutes)} Minuten`);
      root.querySelector("#flow-cap-val")!.textContent = `${state.dailyCapacity} Teile/Tag`;
      cap.setAttribute("aria-valuetext", `${state.dailyCapacity} Teile pro Tag`);

      const res = simulateFlow(state);
      const goals = evaluateFlowGoals(state);
      const weeklyTitle = res.isStationaryWeekly
        ? "Ø Wochenzeit (Langzeitmittel)"
        : "Aktive 7-Tage-Zeit";
      const resetUnit = res.resetsPerWeek === 1 ? "Reset" : "Resets";
      const weeklySub = res.isStationaryWeekly
        ? `${fmt(res.resetsPerWeek)} ${resetUnit}/Wo. · ${fmt(res.weeklySetupMinutes)} min Rüstzeit`
        : `${res.resetsPerWeek} ${resetUnit} in 7 d · ${fmt(res.weeklySetupMinutes)} min Rüstzeit`;
      out.innerHTML = `${renderFlowSvg(state)}
        <div class="lab-metrics">
          <div><span>Mittlere Wartezeit W</span><strong>${fmt(res.meanWaitDays)} d</strong></div>
          <div><span>Mittlerer Bestand L</span><strong>${fmt(res.meanBacklog)} Teile</strong></div>
          <div><span>Spitzenbestand L<sub>max</sub></span><strong>${res.peakBacklog} Teile</strong></div>
          <div><span>${weeklyTitle}</span><strong>${fmt(res.weeklyActiveMinutes)} min</strong><small>(${weeklySub})</small></div>
        </div>
        <p class="small">${esc(res.batchingNote)}</p>
        ${renderGoals(goals)}`;
    };

    inputs.forEach((el) => el.addEventListener("input", render));
    skip.addEventListener("change", render);
    render();
    return;
  }

  if (kind === "climate") {
    const roomEl = root.querySelector<HTMLInputElement>("#clim-room")!;
    const outEl = root.querySelector<HTMLInputElement>("#clim-out")!;
    const rhEl = root.querySelector<HTMLInputElement>("#clim-rh")!;
    const ventEl = root.querySelector<HTMLSelectElement>("#clim-vent")!;
    const laundryEl = root.querySelector<HTMLInputElement>("#clim-laundry")!;
    const sliders = [roomEl, outEl, rhEl];

    const render = () => {
      sliders.forEach(syncSlider);
      const state: ClimateLabInput = {
        roomTempC: Number(roomEl.value),
        outdoorTempC: Number(outEl.value),
        indoorRhPct: Number(rhEl.value),
        laundryIndoors: laundryEl.checked,
        ventMode: ventEl.value as VentMode,
      };
      states.climate = state;

      root.querySelector("#clim-room-val")!.textContent = `${state.roomTempC} °C`;
      roomEl.setAttribute("aria-valuetext", `${state.roomTempC} Grad Celsius`);
      root.querySelector("#clim-out-val")!.textContent = `${fmt(state.outdoorTempC)} °C`;
      outEl.setAttribute("aria-valuetext", `${fmt(state.outdoorTempC)} Grad Celsius`);
      root.querySelector("#clim-rh-val")!.textContent = `${state.indoorRhPct} %`;
      rhEl.setAttribute("aria-valuetext", `${state.indoorRhPct} Prozent`);

      const res = evaluateClimate(state);
      const goals = evaluateClimateGoals(state);
      out.innerHTML = `<div class="laundry-board">
          <div class="laundry-label-card">
            <div class="laundry-label-head">
              <strong>Raumklima-Diagnose (Alex &amp; Sam)</strong>
              <small>Vereinfachtes Modell · Magnus-Formel &amp; UBA-Zone 70–80 %</small>
            </div>
            <ul class="laundry-label-rows">
              <li><strong>Effektive Raumfeuchte:</strong> ${res.effectiveRhPct} % (Ziel: 40–55 %)</li>
              <li><strong>Taupunkt der Raumluft:</strong> ${fmt(res.dewPointC)} °C</li>
              <li><strong>Kalte Außenwand / Laibung:</strong> ${fmt(res.wallTempC)} °C</li>
              <li class="${res.moldRisk === "high" ? "is-decisive" : ""}"><strong>Wand-Oberflächenfeuchte:</strong> ${fmt(res.wallRhPct)} %</li>
            </ul>
          </div>
          ${renderClimateSvg(state)}
        </div>
        <p class="${res.moldRisk === "low" ? "lab-ok" : "lab-decisive"}"><strong>${esc(res.summary)}</strong></p>
        <p class="small">${esc(res.advice)}</p>
        ${renderGoals(goals)}`;
    };

    sliders.forEach((el) => el.addEventListener("input", render));
    ventEl.addEventListener("change", render);
    laundryEl.addEventListener("change", render);
    render();
    return;
  }

  if (kind === "chem") {
    const surfEl = root.querySelector<HTMLSelectElement>("#chem-surface")!;
    const soilEl = root.querySelector<HTMLSelectElement>("#chem-soil")!;
    const resEl = root.querySelector<HTMLSelectElement>("#chem-residue")!;
    const actEl = root.querySelector<HTMLSelectElement>("#chem-action")!;

    const render = () => {
      const state: ChemLabInput = {
        surface: surfEl.value as ChemSurface,
        soil: soilEl.value as ChemSoil,
        previousResidue: resEl.value as ChemResidue,
        plannedAction: actEl.value as ChemAction,
      };
      states.chem = state;
      const ev = evaluateChemSafety(state);
      const goals = evaluateChemGoals(state);

      out.innerHTML = `<div class="laundry-board">
          <div class="laundry-label-card">
            <div class="laundry-label-head">
              <strong>Prüf-Ergebnis: ${esc(ev.headline)}</strong>
              <small>Sicherheitsregel: Ein Gefahrengemisch besteht das Ziel niemals.</small>
            </div>
            <ul class="laundry-label-rows">
              <li class="${!ev.gasSafe ? "is-decisive" : ""}"><strong>Gas- &amp; Rückstandsschutz:</strong> ${ev.severity === "critical" ? "STOPP — Akute Giftgasgefahr!" : !ev.gasSafe ? "STOPP — Erst klar spülen!" : "Sicher"}</li>
              <li class="${!ev.materialSafe ? "is-decisive" : ""}"><strong>Materialschutz:</strong> ${ev.materialSafe ? "Verträglich" : "Oberflächenschaden!"}</li>
              <li><strong>Fachliche Passung:</strong> ${ev.actionAppropriate ? "Passend zum Fall" : "Noch nicht optimal"}</li>
              <li><strong>Notfallkette:</strong> Sofort hinaus (nicht zurück!) · Tür zu · Auge sofort spülen · 112 / GIZ</li>
            </ul>
          </div>
          ${renderChemSvg(state)}
        </div>
        ${
          ev.issues.length
            ? `<ul class="lab-issues">${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
            : `<p class="lab-ok">${esc(ev.headline)}</p>`
        }
        ${ev.notes.length ? `<p class="small">${ev.notes.map((n) => esc(n)).join(" ")}</p>` : ""}
        ${renderGoals(goals)}`;
    };

    [surfEl, soilEl, resEl, actEl].forEach((el) => el.addEventListener("change", render));
    render();
    return;
  }

  if (kind === "stain") {
    const caseEl = root.querySelector<HTMLSelectElement>("#stain-case")!;
    const stepEl = root.querySelector<HTMLSelectElement>("#stain-step")!;
    const treatEl = root.querySelector<HTMLSelectElement>("#stain-treat")!;
    const heatEl = root.querySelector<HTMLSelectElement>("#stain-heat")!;

    const render = () => {
      const state: StainLabInput = {
        caseId: caseEl.value,
        firstStep: stepEl.value as StainFirstStep,
        treatment: treatEl.value as StainTreatment,
        heatCheck: heatEl.value as StainHeatCheck,
      };
      states.stain = state;
      const ev = evaluateStain(state);
      const goals = evaluateStainGoals(state);
      const c = ev.stainCase;

      out.innerHTML = `<div class="laundry-board">
          <div class="laundry-label-card">
            <div class="laundry-label-head">
              <strong>${esc(c.title)}</strong>
              <small>Fleckklasse: ${esc(c.stainClass)} · Textil: ${esc(c.garment)}</small>
            </div>
            <ul class="laundry-label-rows">
              <li class="${c.requiresProCare ? "is-decisive" : ""}"><strong>Waschen:</strong> ${esc(c.labelWash)}</li>
              <li class="${!c.requiresProCare && !c.bleachAllowed ? "is-decisive" : ""}"><strong>Bleichen:</strong> ${esc(c.labelBleach)}</li>
              <li><strong>Trocknen:</strong> ${esc(c.labelDry)}</li>
            </ul>
          </div>
          ${renderStainSvg(state)}
        </div>
        <p class="lab-decisive"><strong>Merksatz zum Fall:</strong> ${esc(c.decisiveRule)}</p>
        ${
          ev.issues.length
            ? `<ul class="lab-issues">${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
            : `<p class="lab-ok">Alle drei Schritte (Sofort-Maßnahme, Mittel und Hitzekontrolle) schützen Faser und Farbe sicher.</p>`
        }
        ${ev.notes.length ? `<p class="small">${ev.notes.map((n) => esc(n)).join(" ")}</p>` : ""}
        ${renderGoals(goals)}`;
    };

    [caseEl, stepEl, treatEl, heatEl].forEach((el) => el.addEventListener("change", render));
    render();
    return;
  }

  if (kind === "docs") {
    const caseEl = root.querySelector<HTMLSelectElement>("#docs-case")!;
    const basisEl = root.querySelector<HTMLSelectElement>("#docs-basis")!;
    const durEl = root.querySelector<HTMLSelectElement>("#docs-duration")!;
    const filEl = root.querySelector<HTMLSelectElement>("#docs-filing")!;

    const render = () => {
      const state: DocsLabInput = {
        caseId: caseEl.value,
        basis: basisEl.value as DocLegalBasis,
        duration: durEl.value as DocDuration,
        filing: filEl.value as DocFiling,
      };
      states.docs = state;
      const ev = evaluateDocs(state);
      const goals = evaluateDocsGoals(state);
      const c = ev.docCase;

      out.innerHTML = `<div class="laundry-board">
          <div class="laundry-label-card">
            <div class="laundry-label-head">
              <strong>${esc(c.title)}</strong>
              <small>${esc(c.roleContext)}</small>
            </div>
            <ul class="laundry-label-rows">
              <li><strong>Dokument:</strong> ${esc(c.summary)}</li>
              <li class="${!ev.basisOk ? "is-decisive" : ""}"><strong>Grundlage:</strong> ${ev.basisOk ? "Korrekt getrennt" : "Noch nicht passend"}</li>
              <li class="${!ev.durationOk ? "is-decisive" : ""}"><strong>Mindestfrist:</strong> ${ev.durationOk ? "Frist eingehalten" : "Frist prüfen"}</li>
              <li class="${!ev.filingOk ? "is-decisive" : ""}"><strong>Ablageort:</strong> ${ev.filingOk ? "Passender Ordner" : "Ablage prüfen"}</li>
            </ul>
          </div>
          ${renderDocsSvg(state)}
        </div>
        <p class="lab-decisive"><strong>Rechts- &amp; Praxisregel:</strong> ${esc(c.ruleNote)}</p>
        ${
          ev.issues.length
            ? `<ul class="lab-issues">${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
            : `<p class="lab-ok">Rechtsgrundlage, Mindestfrist und Ablageort sind vollständig stimmig gewählt.</p>`
        }
        ${ev.notes.length ? `<p class="small">${ev.notes.map((n) => esc(n)).join(" ")}</p>` : ""}
        ${renderGoals(goals)}`;
    };

    [caseEl, basisEl, durEl, filEl].forEach((el) => el.addEventListener("change", render));
    render();
    return;
  }

  if (kind === "resilience") {
    const bEl = root.querySelector<HTMLSelectElement>("#res-backup")!;
    const pEl = root.querySelector<HTMLSelectElement>("#res-pw")!;
    const aEl = root.querySelector<HTMLSelectElement>("#res-auth")!;
    const rEl = root.querySelector<HTMLSelectElement>("#res-rec")!;

    const render = () => {
      const state: ResilienceLabInput = {
        backup: bEl.value as BackupStrategy,
        passwords: pEl.value as PasswordStrategy,
        auth: aEl.value as AuthStrategy,
        recovery: rEl.value as RecoveryStrategy,
      };
      states.resilience = state;
      const ev = evaluateResilience(state);
      const goals = evaluateResilienceGoals(state);

      out.innerHTML = `<div class="laundry-board">
          <div class="laundry-label-card">
            <div class="laundry-label-head">
              <strong>Fiktiver Haushalts-Check (Alex &amp; Sam)</strong>
              <small>BSI-Verbraucherschutz · 3-2-1-Praxis &amp; Passkeys</small>
            </div>
            <ul class="laundry-label-rows">
              <li class="${!ev.hardwareSafe ? "is-decisive" : ""}"><strong>SSD-Defekt (Hardware):</strong> ${ev.hardwareSafe ? "Kopie vorhanden" : "Totalverlust droht"}</li>
              <li class="${!ev.ransomwareSafe ? "is-decisive" : ""}"><strong>Ransomware / Sync-Löschung:</strong> ${ev.ransomwareSafe ? "Offline-Kopie schützt" : "Keine vom Netz getrennte Kopie"}</li>
              <li class="${!ev.phishingSafe ? "is-decisive" : ""}"><strong>Echtzeit-Phishing / Leak:</strong> ${ev.phishingSafe ? "Manager + Passkeys (BSI)" : "Konto gegen Echtzeit-Phishing/Leak angreifbar"}</li>
              <li class="${!ev.deviceLossSafe ? "is-decisive" : ""}"><strong>Handy-Verlust:</strong> ${ev.deviceLossSafe ? "Getrennt gesichert" : "Kontosperre droht"}</li>
            </ul>
          </div>
          ${renderResilienceSvg(state)}
        </div>
        ${
          ev.issues.length
            ? `<ul class="lab-issues">${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
            : `<p class="lab-ok">Alle vier Verlustszenarien im fiktiven Setup sind ohne Single Point of Failure abgesichert.</p>`
        }
        ${ev.notes.length ? `<p class="small">${ev.notes.map((n) => esc(n)).join(" ")}</p>` : ""}
        ${renderGoals(goals)}`;
    };

    [bEl, pEl, aEl, rEl].forEach((el) => el.addEventListener("change", render));
    render();
    return;
  }

  if (kind === "mentalload") {
    const absEl = root.querySelector<HTMLSelectElement>("#ml-absence")!;
    const controls = root.querySelectorAll<HTMLSelectElement | HTMLInputElement>("[data-ml-chain]");

    const render = () => {
      const chains = {
        laundry: { ...states.mentalload.chains.laundry },
        appointments: { ...states.mentalload.chains.appointments },
        groceries: { ...states.mentalload.chains.groceries },
        bills: { ...states.mentalload.chains.bills },
      };
      controls.forEach((ctrl) => {
        const cid = ctrl.dataset.mlChain as MentalLoadChainSpec["id"];
        const field = ctrl.dataset.mlField as
          | "anticipate"
          | "identify"
          | "decide"
          | "monitor"
          | "execute"
          | "hasChecklist";
        if (field === "hasChecklist") {
          chains[cid] = { ...chains[cid], hasChecklist: (ctrl as HTMLInputElement).checked };
        } else {
          chains[cid] = { ...chains[cid], [field]: ctrl.value as HouseholdOwner };
        }
      });
      const state: MentalLoadLabInput = {
        absence: absEl.value as AbsenceScenario,
        chains,
      };
      states.mentalload = state;
      const ev = evaluateMentalLoad(state);
      const goals = evaluateMentalLoadGoals(state);

      for (const d of ev.diagnoses) {
        const badge = root.querySelector<HTMLElement>(`#ml-${d.spec.id}-badge`);
        if (badge) {
          badge.textContent = d.statusLabel;
          badge.className = `ml-chain-badge is-${d.status}`;
        }
      }

      const gapIssues = ev.diagnoses
        .filter((d) => d.uncoveredInAbsence && d.uncoveredReason)
        .map((d) => `${d.spec.title}: ${d.uncoveredReason}`);
      const backupNotes = ev.diagnoses
        .filter((d) => d.backupCoveredInAbsence && d.uncoveredReason)
        .map((d) => `${d.spec.title}: ${d.uncoveredReason}`);

      out.innerHTML = `${renderMentalLoadSvg(state)}
        <p class="${ev.uncoveredCount === 0 && ev.splitChainsCount === 0 ? "lab-ok" : "lab-decisive"}"><strong>${esc(ev.summary)}</strong></p>
        ${
          gapIssues.length
            ? `<ul class="lab-issues">${gapIssues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
            : ""
        }
        ${
          backupNotes.length
            ? `<p class="small"><strong>Aktive Vertretung per Checkliste:</strong> ${backupNotes.map((m) => esc(m)).join(" · ")}</p>`
            : ""
        }
        ${ev.notes.length ? `<p class="small">${ev.notes.map((n) => esc(n)).join(" ")}</p>` : ""}
        ${renderGoals(goals)}`;
    };

    absEl.addEventListener("change", render);
    controls.forEach((el) => el.addEventListener("change", render));
    render();
    return;
  }

  // Laundry lab (Hauptlabor 3)
  const itemEl = root.querySelector<HTMLSelectElement>("#laundry-item")!;
  const progEl = root.querySelector<HTMLSelectElement>("#laundry-program")!;
  const tempEl = root.querySelector<HTMLSelectElement>("#laundry-temp")!;
  const detEl = root.querySelector<HTMLSelectElement>("#laundry-detergent")!;
  const hardEl = root.querySelector<HTMLSelectElement>("#laundry-hardness")!;
  const dryEl = root.querySelector<HTMLSelectElement>("#laundry-drying")!;
  const loadEl = root.querySelector<HTMLInputElement>("#laundry-load")!;
  const doseEl = root.querySelector<HTMLInputElement>("#laundry-dose")!;
  const softEl = root.querySelector<HTMLInputElement>("#laundry-softener")!;

  const render = () => {
    syncSlider(loadEl);
    syncSlider(doseEl);
    const state: LaundryLabInput = {
      itemId: itemEl.value as LaundryItemId,
      program: progEl.value as WashProgram,
      tempC: Number(tempEl.value) as 20 | 30 | 40 | 60,
      detergent: detEl.value as DetergentType,
      softener: softEl.checked,
      hardness: hardEl.value as WaterHardness,
      loadKg: Number(loadEl.value),
      doseMl: Number(doseEl.value),
      drying: dryEl.value as DryingMode,
    };
    states.laundry = state;

    root.querySelector("#laundry-load-val")!.textContent = `${fmt(state.loadKg)} kg`;
    loadEl.setAttribute("aria-valuetext", `${fmt(state.loadKg)} Kilogramm`);
    root.querySelector("#laundry-dose-val")!.textContent = `${state.doseMl} ml`;
    doseEl.setAttribute("aria-valuetext", `${state.doseMl} Milliliter`);

    const ev = evaluateLaundry(state);
    const goals = evaluateLaundryGoals(state);
    out.innerHTML = `<div class="laundry-board">
        ${renderLaundryLabelCard(state)}
        ${renderLaundrySvg(state)}
      </div>
      <p class="lab-decisive"><strong>${esc(ev.item.labelSummary.decisiveNote)}</strong></p>
      ${
        ev.issues.length
          ? `<ul class="lab-issues">${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
          : `<p class="lab-ok">Programm, Temperatur, Waschmittel, Beladung und Trocknung passen widerspruchsfrei zum Etikett (Wasserhärte: ${esc(hardnessLabel(state.hardness))}).</p>`
      }
      <p class="small">${ev.notes.map((n) => esc(n)).join(" ")}</p>
      ${renderGoals(goals)}`;
  };

  [itemEl, progEl, tempEl, detEl, hardEl, dryEl].forEach((el) => el.addEventListener("change", render));
  [loadEl, doseEl].forEach((el) => el.addEventListener("input", render));
  softEl.addEventListener("change", render);
  render();
}
