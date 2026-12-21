import type { LabKind } from "./model/types";
import {
  BUDGET_LIMIT_EURO,
  BUDGET_SLOTS,
  type BudgetLabInput,
  type BudgetSlotId,
  evaluateBudget,
  evaluateBudgetGoals,
  fmtEuro,
  INITIAL_BUDGET_INPUT,
  type SlotOptionKey,
  unitPriceEuroPerKg,
} from "./models/budget-lab";
import {
  CHILD_SAFETY_CASES,
  type ChildSafetyCaseId,
  type ChildSafetyLabInput,
  evaluateChildSafety,
  evaluateChildSafetyGoals,
  INITIAL_CHILD_SAFETY_INPUT,
  type SafetyAction,
  type SafetyVerdict,
} from "./models/child-safety-lab";
import {
  type CaffeineDoseMg,
  type DrinksLabInput,
  evaluateDrinks,
  evaluateDrinksGoals,
  INITIAL_DRINKS_INPUT,
} from "./models/drinks-lab";
import {
  evaluateFamilyTable,
  evaluateFamilyTableGoals,
  FAMILY_CONFLICTS,
  type FamilyConflictId,
  type FamilyTableLabInput,
  INITIAL_FAMILY_TABLE_INPUT,
  type ParentResponseId,
  type ResponsibilityLane,
} from "./models/family-table-lab";
import {
  type CarbComponent,
  evaluateKitchen,
  evaluateKitchenGoals,
  type EveningEnergy,
  INITIAL_KITCHEN_INPUT,
  type KitchenLabInput,
  type LeftoversPlan,
  type ProteinComponent,
  type ThermalStep,
  type TimeBudgetMin,
  type VegComponent,
} from "./models/kitchen-lab";
import {
  type ClaimVerdict,
  type CompareBasis,
  displayedNutrient,
  evaluateLabel,
  evaluateLabelGoals,
  INITIAL_LABEL_INPUT,
  type LabelLabInput,
  PRODUCT_PAIRS,
  type ProductPick,
} from "./models/label-lab";
import {
  evaluateMicronutrients,
  evaluateMicronutrientsGoals,
  INITIAL_MICRONUTRIENTS_INPUT,
  MICRONUTRIENT_PROFILES,
  type MicronutrientAction,
  type MicronutrientProfileId,
  type MicronutrientsLabInput,
  type SupplementClassification,
} from "./models/micronutrients-lab";
import {
  type DietMode,
  evaluatePlate,
  evaluatePlateGoals,
  type FatChoice,
  type GrainChoice,
  INITIAL_PLATE_INPUT,
  type NutForm,
  type PlateLabInput,
  type ProteinChoice,
} from "./models/plate-lab";
import { esc, fmt } from "./workshop";

export interface AllLabStates {
  drinks: DrinksLabInput;
  plate: PlateLabInput;
  micronutrients: MicronutrientsLabInput;
  label: LabelLabInput;
  budget: BudgetLabInput;
  kitchen: KitchenLabInput;
  childSafety: ChildSafetyLabInput;
  familyTable: FamilyTableLabInput;
}

export function initialLabStates(): AllLabStates {
  return {
    drinks: { ...INITIAL_DRINKS_INPUT },
    plate: { ...INITIAL_PLATE_INPUT },
    micronutrients: { ...INITIAL_MICRONUTRIENTS_INPUT },
    label: { ...INITIAL_LABEL_INPUT },
    budget: {
      compareByUnitPrice: INITIAL_BUDGET_INPUT.compareByUnitPrice,
      choices: { ...INITIAL_BUDGET_INPUT.choices },
    },
    kitchen: { ...INITIAL_KITCHEN_INPUT },
    childSafety: { ...INITIAL_CHILD_SAFETY_INPUT },
    familyTable: { ...INITIAL_FAMILY_TABLE_INPUT },
  };
}

function glassesLabel(count: number): string {
  return count === 1 ? "1 Glas" : `${count} Gläser`;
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

function syncRangeSliders(root: ParentNode): void {
  root.querySelectorAll<HTMLInputElement>('input[type="range"]').forEach((slider) => {
    slider.style.setProperty("--attr-min", slider.min || "0");
    slider.style.setProperty("--attr-max", slider.max || "100");
    slider.style.setProperty("--control-value", slider.value);
  });
}

export function renderDrinksSvg(input: DrinksLabInput): string {
  const ev = evaluateDrinks(input);
  const barX = 28;
  const barW = 580;

  const sugarMax = 125;
  const sugarW = Math.round((Math.min(sugarMax, ev.freeSugarGrams) / sugarMax) * barW);
  const x25 = barX + Math.round((25 / sugarMax) * barW);
  const x50 = barX + Math.round((50 / sugarMax) * barW);
  const sugarCls =
    ev.whoSugarStatus === "optimal"
      ? "svg-ok-fill"
      : ev.whoSugarStatus === "limit"
        ? "svg-viz-active"
        : "svg-warn-fill";

  const waterMax = 3.0;
  const waterW = Math.round((Math.min(waterMax, input.waterLiters) / waterMax) * barW);
  const xWaterTarget = barX + Math.round((1.5 / waterMax) * barW);

  const hoursMax = 14;
  const hoursW =
    input.caffeineDoseMg === 0
      ? 0
      : Math.round((Math.min(hoursMax, input.caffeineHoursBeforeBed) / hoursMax) * barW);
  const x88 = barX + Math.round((8.8 / hoursMax) * barW);
  const x12 = barX + Math.round((12 / hoursMax) * barW);
  const cafCls =
    ev.caffeineSleepRisk === "none" || ev.caffeineSleepRisk === "low"
      ? "svg-ok-fill"
      : ev.caffeineSleepRisk === "moderate"
        ? "svg-viz-active"
        : "svg-warn-fill";

  const pregBadgeCls = ev.pregnancySafe ? "svg-ok-fill" : "svg-warn-fill";
  const alcCls =
    ev.alcoholStatus === "zero"
      ? "svg-ok-fill"
      : ev.alcoholStatus === "low-risk"
        ? "svg-viz-active"
        : "svg-warn-fill";

  const cafHeading =
    input.caffeineDoseMg === 0
      ? "Koffein: 0 mg — kein Koffein-Schlafrisiko"
      : `Koffein-Abstand (${input.caffeineDoseMg} mg): ${input.caffeineHoursBeforeBed} h vor Schlaf (8,8 h · 12 h · 13,2 h)`;

  return `<svg class="lab-svg" viewBox="0 0 660 250" role="img" aria-label="Live-Grafik für Wasser, freie Zucker gegen WHO-Grenzen, Koffein-Abstand zum Schlaf und Alkoholgrenze">
    <rect x="0" y="0" width="660" height="250" rx="12" class="svg-canvas"/>
    <text x="${barX}" y="26" class="svg-small-strong">Wasser &amp; ungesüßter Tee: ${fmt(input.waterLiters, 2)} l (DGE-Richtwert: ≥ 1,5 l)</text>
    <rect x="${barX}" y="34" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="34" width="${waterW}" height="14" rx="7" class="${ev.waterOk ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <line x1="${xWaterTarget}" y1="30" x2="${xWaterTarget}" y2="52" stroke="currentColor" stroke-width="2"/>
    <text x="${xWaterTarget}" y="65" text-anchor="middle" class="svg-sub-tiny">1,5 l DGE</text>

    <text x="${barX}" y="88" class="svg-small-strong">Freie Zucker aus Getränken: ${ev.freeSugarGrams} g (WHO &lt; 5 %: &lt; 25 g · &lt; 10 %: &lt; 50 g)</text>
    <rect x="${barX}" y="96" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="96" width="${sugarW}" height="14" rx="7" class="${sugarCls}"/>
    <line x1="${x25}" y1="92" x2="${x25}" y2="114" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>
    <text x="${x25}" y="127" text-anchor="middle" class="svg-sub-tiny">25 g</text>
    <line x1="${x50}" y1="92" x2="${x50}" y2="114" stroke="currentColor" stroke-width="2"/>
    <text x="${x50}" y="127" text-anchor="middle" class="svg-sub-tiny">50 g WHO</text>

    <text x="${barX}" y="150" class="svg-small-strong">${esc(cafHeading)}</text>
    <rect x="${barX}" y="158" width="${barW}" height="14" rx="7" class="svg-track"/>
    ${hoursW > 0 ? `<rect x="${barX}" y="158" width="${hoursW}" height="14" rx="7" class="${cafCls}"/>` : ""}
    <line x1="${x88}" y1="154" x2="${x88}" y2="176" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>
    <text x="${x88}" y="189" text-anchor="middle" class="svg-sub-tiny">8,8 h</text>
    <line x1="${x12}" y1="154" x2="${x12}" y2="176" stroke="currentColor" stroke-width="2"/>
    <text x="${x12}" y="189" text-anchor="middle" class="svg-sub-tiny">12 h (400 mg)</text>

    <rect x="${barX}" y="204" width="186" height="32" rx="8" class="${ev.sweetenerFree ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 93}" y="224" text-anchor="middle" class="svg-tiny">${ev.sweetenerFree ? "✓ 0 Süßstoff-Gläser" : `● ${input.sweetenerServings}× Süßstoff (WHO 2023)`}</text>

    <rect x="${barX + 198}" y="204" width="186" height="32" rx="8" class="${alcCls}" opacity="0.22"/>
    <text x="${barX + 291}" y="224" text-anchor="middle" class="svg-tiny">${ev.alcoholStatus === "zero" ? "✓ 0 g Alkohol (risikofrei)" : ev.alcoholStatus === "low-risk" ? `● ${input.alcoholGramsWeek} g/Wo. (&lt; 27 g)` : `✕ ${input.alcoholGramsWeek} g/Wo. Alkohol`}</text>

    <rect x="${barX + 396}" y="204" width="184" height="32" rx="8" class="${pregBadgeCls}" opacity="0.22"/>
    <text x="${barX + 488}" y="224" text-anchor="middle" class="svg-tiny">${!input.pregnantOrTrying ? "Alltagsmodus aktiv" : ev.pregnancySafe ? "✓ SS-Leitplanke ok" : "✕ SS-Grenze verletzt!"}</text>
  </svg>`;
}

export function renderPlateSvg(input: PlateLabInput): string {
  const ev = evaluatePlate(input);
  const barX = 24;
  const barW = 312;

  const fiberPct = Math.min(1, ev.estimatedFiberGrams / 45);
  const fiber30X = barX + Math.round((30 / 45) * barW);
  const meatPct = Math.min(1, ev.effectiveMeatGrams / 900);
  const meat300X = barX + Math.round((300 / 900) * barW);
  const saltPct = Math.min(1, input.dailySaltGrams / 12);
  const salt6X = barX + Math.round((6 / 12) * barW);

  const badgeCol = (ok: boolean) => (ok ? "svg-ok-fill" : "svg-warn-fill");
  const childOk = ev.toddlerNutSafe && ev.toddlerSaltSafe;
  const childBadgeCls = !input.toddlerAtTable ? "svg-track" : badgeCol(childOk);
  const childBadgeLabel = !input.toddlerAtTable
    ? "Erwachsene"
    : childOk
      ? "✓ Kind sicher"
      : !ev.toddlerNutSafe
        ? "✕ Nuss-Gefahr"
        : "✕ Salz trennen";
  const dietBadgeCls = ev.dietConflict
    ? "svg-warn-fill"
    : ev.b12NoticeActive
      ? "svg-viz-active"
      : "svg-ok-fill";
  const dietBadgeLabel = ev.dietConflict
    ? "✕ Widerspruch"
    : ev.b12NoticeActive
      ? "● B12 Pflicht"
      : "✓ Kostform";

  return `<svg class="lab-svg lab-meter-svg" viewBox="0 0 360 248" role="img" aria-label="Live-Prüfstand für Ballaststoffe, Fleischgrenze, Erwachsenen-Salz und Sicherheits-Leitplanken nach DGE 2024">
    <rect x="0" y="0" width="360" height="248" rx="12" class="svg-card"/>
    <text x="24" y="28" class="svg-card-title">DGE-2024-Live-Balance</text>

    <text x="24" y="54" class="svg-tiny">Ballaststoffe (Schätzung): ${ev.estimatedFiberGrams} g (Ziel: ≥ 30 g)</text>
    <rect x="${barX}" y="62" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="62" width="${Math.round(barW * fiberPct)}" height="14" rx="7" class="${ev.fiberOk ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <line x1="${fiber30X}" y1="58" x2="${fiber30X}" y2="80" stroke="currentColor" stroke-width="2"/>
    <text x="${fiber30X}" y="92" text-anchor="middle" class="svg-sub-tiny">30 g</text>

    <text x="24" y="114" class="svg-tiny">Fleisch &amp; Wurst/Woche: ${ev.effectiveMeatGrams} g (DGE: ≤ 300 g)</text>
    <rect x="${barX}" y="122" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="122" width="${Math.round(barW * meatPct)}" height="14" rx="7" class="${ev.meatOk ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <line x1="${meat300X}" y1="118" x2="${meat300X}" y2="140" stroke="currentColor" stroke-width="2"/>
    <text x="${meat300X}" y="152" text-anchor="middle" class="svg-sub-tiny">300 g</text>

    <text x="24" y="172" class="svg-tiny">Erwachsenen-Salz: ${fmt(input.dailySaltGrams)} g (DGE ≤ 6 g · WHO &lt; 5 g)</text>
    <rect x="${barX}" y="180" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="180" width="${Math.round(barW * saltPct)}" height="14" rx="7" class="${ev.saltStatus === "high" ? "svg-warn-fill" : "svg-ok-fill"}"/>
    <line x1="${salt6X}" y1="176" x2="${salt6X}" y2="198" stroke="currentColor" stroke-width="2"/>

    <rect x="24" y="206" width="96" height="30" rx="7" class="${badgeCol(ev.fatQualityOk)}" opacity="0.22"/>
    <text x="72" y="225" text-anchor="middle" class="svg-tiny">${ev.fatQualityOk ? "✓ Öl/Nüsse" : "✕ Fett"}</text>

    <rect x="132" y="206" width="96" height="30" rx="7" class="${childBadgeCls}" opacity="${input.toddlerAtTable ? "0.22" : "0.8"}"/>
    <text x="180" y="225" text-anchor="middle" class="svg-tiny">${childBadgeLabel}</text>

    <rect x="240" y="206" width="96" height="30" rx="7" class="${dietBadgeCls}" opacity="0.22"/>
    <text x="288" y="225" text-anchor="middle" class="svg-tiny">${dietBadgeLabel}</text>
  </svg>`;
}

export function renderLabelSvg(input: LabelLabInput): string {
  const ev = evaluateLabel(input);
  const { productA: a, productB: b, unit } = ev.pair;
  const basisLabel =
    input.compareBasis === "per100" ? `pro 100 ${unit} (fair normiert)` : "pro Hersteller-Portion (Achtung Trick!)";

  const metrics = [
    {
      name: "Zucker",
      va: displayedNutrient(a.sugarPer100, a.portionGrams, input.compareBasis),
      vb: displayedNutrient(b.sugarPer100, b.portionGrams, input.compareBasis),
      floorMax: 15,
      invert: true,
    },
    {
      name: "Gesättigte Fette",
      va: displayedNutrient(a.satFatPer100, a.portionGrams, input.compareBasis),
      vb: displayedNutrient(b.satFatPer100, b.portionGrams, input.compareBasis),
      floorMax: 5,
      invert: true,
    },
    {
      name: "Salz",
      va: displayedNutrient(a.saltPer100, a.portionGrams, input.compareBasis),
      vb: displayedNutrient(b.saltPer100, b.portionGrams, input.compareBasis),
      floorMax: 1.5,
      invert: true,
    },
    {
      name: "Ballaststoffe*",
      va: displayedNutrient(a.fiberPer100, a.portionGrams, input.compareBasis),
      vb: displayedNutrient(b.fiberPer100, b.portionGrams, input.compareBasis),
      floorMax: 10,
      invert: false,
    },
  ];

  const barX = 148;
  const barW = 410;
  const rows = metrics
    .map((m, i) => {
      const y = 52 + i * 44;
      const scaleMax = Math.max(m.va, m.vb, m.floorMax);
      const wa = m.va <= 0 ? 0 : Math.max(4, Math.round((m.va / scaleMax) * barW));
      const wb = m.vb <= 0 ? 0 : Math.max(4, Math.round((m.vb / scaleMax) * barW));
      const clsA = m.invert ? (m.va > m.vb ? "svg-warn-fill" : "svg-ok-fill") : m.va >= m.vb ? "svg-ok-fill" : "svg-warn-fill";
      const clsB = m.invert ? (m.vb > m.va ? "svg-warn-fill" : "svg-ok-fill") : m.vb >= m.va ? "svg-ok-fill" : "svg-warn-fill";
      return `<g>
        <text x="20" y="${y + 12}" class="svg-small-strong">${esc(m.name)}</text>
        <text x="140" y="${y + 8}" text-anchor="end" class="svg-sub-tiny">A</text>
        <rect x="${barX}" y="${y - 2}" width="${barW}" height="11" rx="5" class="svg-track"/>
        ${wa > 0 ? `<rect x="${barX}" y="${y - 2}" width="${wa}" height="11" rx="5" class="${clsA}"/>` : ""}
        <text x="${barX + barW + 8}" y="${y + 8}" class="svg-tiny">${fmt(m.va, 2)} g</text>

        <text x="140" y="${y + 24}" text-anchor="end" class="svg-sub-tiny">B</text>
        <rect x="${barX}" y="${y + 14}" width="${barW}" height="11" rx="5" class="svg-track"/>
        ${wb > 0 ? `<rect x="${barX}" y="${y + 14}" width="${wb}" height="11" rx="5" class="${clsB}"/>` : ""}
        <text x="${barX + barW + 8}" y="${y + 24}" class="svg-tiny">${fmt(m.vb, 2)} g</text>
      </g>`;
    })
    .join("");

  return `<svg class="lab-svg" viewBox="0 0 660 236" role="img" aria-label="Maßstäblicher Nährwertvergleich zwischen Produkt A und Produkt B (${esc(basisLabel)})">
    <rect x="0" y="0" width="660" height="236" rx="12" class="svg-canvas"/>
    <text x="20" y="28" class="svg-card-title">Ausgewählte Nährwerte (${esc(basisLabel)})</text>
    ${rows}
  </svg>`;
}

export function renderBudgetSvg(input: BudgetLabInput): string {
  const ev = evaluateBudget(input);
  const barX = 28;
  const barW = 580;

  const costMax = 85;
  const costW = Math.round((Math.min(costMax, ev.totalEuro) / costMax) * barW);
  const x60 = barX + Math.round((BUDGET_LIMIT_EURO / costMax) * barW);

  const densityW = Math.round((ev.nutrientDensityPct / 100) * barW);
  const x85 = barX + Math.round(0.85 * barW);

  return `<svg class="lab-svg" viewBox="0 0 660 198" role="img" aria-label="Maßstäblicher Vergleich von Wochenkosten gegen 60-Euro-Budget und illustrativem Nährstoff-Lernscore">
    <rect x="0" y="0" width="660" height="198" rx="12" class="svg-canvas"/>
    <text x="${barX}" y="28" class="svg-small-strong">Wochenkosten (Beispielkorb): ${fmtEuro(ev.totalEuro)} (Ziel: ≤ 60,00 € · Ersparnis: ${fmtEuro(ev.savingsEuro)})</text>
    <rect x="${barX}" y="38" width="${barW}" height="16" rx="8" class="svg-track"/>
    <rect x="${barX}" y="38" width="${costW}" height="16" rx="8" class="${ev.budgetOk ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <line x1="${x60}" y1="33" x2="${x60}" y2="59" stroke="currentColor" stroke-width="2"/>
    <text x="${x60}" y="73" text-anchor="middle" class="svg-sub-tiny">60,00 € Budget</text>

    <text x="${barX}" y="98" class="svg-small-strong">Illustrativer Nährstoff-Lernscore (6-Posten-Mittel): ${ev.nutrientDensityPct} / 100 Pkt. (Ziel: ≥ 85)</text>
    <rect x="${barX}" y="108" width="${barW}" height="16" rx="8" class="svg-track"/>
    <rect x="${barX}" y="108" width="${densityW}" height="16" rx="8" class="${ev.nutrientDensityPct >= 85 ? "svg-ok-fill" : "svg-viz-active"}"/>
    <line x1="${x85}" y1="103" x2="${x85}" y2="129" stroke="currentColor" stroke-width="2"/>
    <text x="${x85}" y="143" text-anchor="middle" class="svg-sub-tiny">85 Pkt. Ziel</text>

    <rect x="${barX}" y="156" width="186" height="28" rx="7" class="${input.compareByUnitPrice ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 93}" y="174" text-anchor="middle" class="svg-tiny">${input.compareByUnitPrice ? "✓ Grundpreis aktiv" : "○ Grundpreis aus"}</text>

    <rect x="${barX + 198}" y="156" width="186" height="28" rx="7" class="svg-viz-active" opacity="0.2"/>
    <text x="${barX + 291}" y="174" text-anchor="middle" class="svg-tiny">Ø ${fmtEuro(ev.avgUnitPricePerKg)}/kg · ${fmt(ev.totalWeightKg, 2)} kg</text>

    <rect x="${barX + 396}" y="156" width="184" height="28" rx="7" class="${ev.budgetOk ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 488}" y="174" text-anchor="middle" class="svg-tiny">${ev.championsPicked} / ${BUDGET_SLOTS.length} Champions</text>
  </svg>`;
}

export function renderMicronutrientsSvg(input: MicronutrientsLabInput): string {
  const ev = evaluateMicronutrients(input);
  const barX = 28;
  const barW = 580;

  const actionPct = ev.safetyViolated ? 0.12 : ev.actionOk ? 1.0 : input.action === "none" ? 0 : 0.4;
  const classPct = ev.classOk ? 1.0 : input.classification === "unchecked" ? 0 : 0.35;
  const safetyPct =
    input.action === "none" ? 0.5 : ev.safetyViolated ? 0.15 : 1.0;

  const actCls = ev.actionOk ? "svg-ok-fill" : ev.safetyViolated ? "svg-warn-fill" : "svg-viz-active";
  const clsCls = ev.classOk ? "svg-ok-fill" : "svg-warn-fill";
  const safCls =
    input.action === "none" ? "svg-viz-active" : ev.safetyViolated ? "svg-warn-fill" : "svg-ok-fill";
  const safLabel =
    input.action === "none"
      ? "○ Noch nicht geprüft"
      : ev.safetyViolated
        ? "✕ BfR-/Leitplanken-Alarm"
        : "✓ Keine blinde Hochdosis";

  return `<svg class="lab-svg" viewBox="0 0 660 218" role="img" aria-label="Live-Prüfstand für das fiktive Mikronährstoff-Profil: Maßnahme, Einordnung und Überdosierungsschutz">
    <rect x="0" y="0" width="660" height="218" rx="12" class="svg-canvas"/>
    <text x="${barX}" y="26" class="svg-small-strong">Passung Maßnahme (${esc(ev.profile.title)})</text>
    <rect x="${barX}" y="34" width="${barW}" height="14" rx="7" class="svg-track"/>
    ${actionPct > 0 ? `<rect x="${barX}" y="34" width="${Math.round(barW * actionPct)}" height="14" rx="7" class="${actCls}"/>` : ""}

    <text x="${barX}" y="76" class="svg-small-strong">Einordnung: Alltagskost vs. gezieltes Supplement vs. Arztrücksprache</text>
    <rect x="${barX}" y="84" width="${barW}" height="14" rx="7" class="svg-track"/>
    ${classPct > 0 ? `<rect x="${barX}" y="84" width="${Math.round(barW * classPct)}" height="14" rx="7" class="${clsCls}"/>` : ""}

    <text x="${barX}" y="126" class="svg-small-strong">Sicherheits- &amp; Überdosierungsschutz (DGE / GIL / BfR)</text>
    <rect x="${barX}" y="134" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="134" width="${Math.round(barW * safetyPct)}" height="14" rx="7" class="${safCls}"/>

    <rect x="${barX}" y="166" width="186" height="32" rx="8" class="${ev.actionOk ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 93}" y="186" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.actionOk ? "✓ Maßnahme treffsicher" : "○ Maßnahme prüfen"}</text>

    <rect x="${barX + 198}" y="166" width="186" height="32" rx="8" class="${ev.classOk ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 291}" y="186" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.classOk ? "✓ Einordnung sauber" : "○ Einordnung offen"}</text>

    <rect x="${barX + 396}" y="166" width="184" height="32" rx="8" class="${safCls}" opacity="0.22"/>
    <text x="${barX + 488}" y="186" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${safLabel}</text>
  </svg>`;
}

export function renderKitchenSvg(input: KitchenLabInput): string {
  const ev = evaluateKitchen(input);
  const barX = 28;
  const barW = 580;

  const timeMax = 35;
  const timeW = Math.round((Math.min(timeMax, ev.estimatedMinutes) / timeMax) * barW);
  const xBudget = barX + Math.round((input.timeBudgetMin / timeMax) * barW);

  const balW = Math.round((ev.balanceCount / 3) * barW);

  return `<svg class="lab-svg" viewBox="0 0 660 218" role="img" aria-label="Live-Prüfstand für Feierabend-Zubereitungszeit, Teller-Vollständigkeit und BfR-Küchensicherheit">
    <rect x="0" y="0" width="660" height="218" rx="12" class="svg-canvas"/>
    <text x="${barX}" y="26" class="svg-small-strong">Geschätzte Zubereitungszeit: ~${ev.estimatedMinutes} Min. (Budget: ≤ ${input.timeBudgetMin} Min.)</text>
    <rect x="${barX}" y="34" width="${barW}" height="15" rx="7" class="svg-track"/>
    <rect x="${barX}" y="34" width="${timeW}" height="15" rx="7" class="${ev.fitsTimeBudget ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <line x1="${xBudget}" y1="30" x2="${xBudget}" y2="53" stroke="currentColor" stroke-width="2"/>
    <text x="${xBudget}" y="66" text-anchor="middle" class="svg-sub-tiny">${input.timeBudgetMin} Min. Budget</text>

    <text x="${barX}" y="94" class="svg-small-strong">Teller-Vollständigkeit (Gemüse + Vollkorn/Basis + Eiweiß): ${ev.balanceCount} / 3 Bausteine</text>
    <rect x="${barX}" y="102" width="${barW}" height="15" rx="7" class="svg-track"/>
    ${balW > 0 ? `<rect x="${barX}" y="102" width="${balW}" height="15" rx="7" class="${ev.balanceCount === 3 ? "svg-ok-fill" : "svg-viz-active"}"/>` : ""}

    <rect x="${barX}" y="142" width="186" height="34" rx="8" class="${ev.thermalSafe ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 93}" y="163" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.thermalSafe ? (ev.isWarmMeal ? "✓ ≥ 70 °C (2 Min.)" : "✓ Kalt sicher") : ev.thermalConflict ? "✕ Garschritt prüfen" : "✕ Gefahrenzone (&lt; 70 °C)"}</text>

    <rect x="${barX + 198}" y="142" width="186" height="34" rx="8" class="${ev.coolingSafe ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 291}" y="163" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.coolingSafe ? "✓ ≤ 2 h RT · flach &lt; 7 °C" : "✕ Herd über Nacht!"}</text>

    <rect x="${barX + 396}" y="142" width="184" height="34" rx="8" class="${ev.fitsTimeBudget && ev.balanceCount === 3 ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 488}" y="163" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.fitsTimeBudget && ev.balanceCount === 3 ? "✓ Schlägt Lieferdienst" : "○ Zeit/Bausteine prüfen"}</text>

    <text x="${barX}" y="200" class="svg-sub-tiny">BfR: ≥ 70 °C (2 Min.) · Heißhalten ≥ 60 °C · flach &lt; 7 °C (2–3 Tage) · WHO: max. 2 h Raumtemperatur</text>
  </svg>`;
}

export function renderChildSafetySvg(input: ChildSafetyLabInput): string {
  const ev = evaluateChildSafety(input);
  const barX = 28;
  const barW = 580;

  const isUnchecked = input.verdict === "unchecked" && input.action === "none";
  const verdictPct = input.verdict === "unchecked" ? 0 : ev.verdictOk ? 1 : 0.25;
  const actionPct = input.action === "none" ? 0 : ev.actionOk ? 1 : 0.25;
  const safetyPct = ev.allOk ? 1 : ev.safetyViolated ? 0.14 : isUnchecked ? 0.5 : 0.45;

  const verdCls = ev.verdictOk ? "svg-ok-fill" : "svg-warn-fill";
  const actCls = ev.actionOk ? "svg-ok-fill" : "svg-warn-fill";
  const safCls = ev.allOk
    ? "svg-ok-fill"
    : ev.safetyViolated
      ? "svg-warn-fill"
      : "svg-viz-active";
  const safLabel = ev.allOk
    ? "✓ Schutzregel gewahrt"
    : ev.safetyViolated
      ? "✕ Akute Sicherheitswarnung"
      : isUnchecked
        ? "○ Fall noch ungeprüft"
        : "○ Noch nicht geschützt";

  return `<svg class="lab-svg" viewBox="0 0 660 222" role="img" aria-label="Live-Prüfstand für Alters- und Lebensmittelsicherheit im Alter von 0 bis 6 Jahren">
    <rect x="0" y="0" width="660" height="222" rx="12" class="svg-canvas"/>
    <text x="${barX}" y="26" class="svg-small-strong">1. Sicherheits-Einstufung (${esc(ev.item.ageLabel)}): Tabu vs. abwandeln vs. sicher</text>
    <rect x="${barX}" y="34" width="${barW}" height="14" rx="7" class="svg-track"/>
    ${verdictPct > 0 ? `<rect x="${barX}" y="34" width="${Math.round(barW * verdictPct)}" height="14" rx="7" class="${verdCls}"/>` : ""}

    <text x="${barX}" y="76" class="svg-small-strong">2. Konkrete Schutz- oder Zubereitungsregel (Textur, Hitze, Salz/Zucker)</text>
    <rect x="${barX}" y="84" width="${barW}" height="14" rx="7" class="svg-track"/>
    ${actionPct > 0 ? `<rect x="${barX}" y="84" width="${Math.round(barW * actionPct)}" height="14" rx="7" class="${actCls}"/>` : ""}

    <text x="${barX}" y="126" class="svg-small-strong">3. Akuter Kinderschutz (Botulismus, Aspiration, Infektionen)</text>
    <rect x="${barX}" y="134" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="134" width="${Math.round(barW * safetyPct)}" height="14" rx="7" class="${safCls}"/>

    <rect x="${barX}" y="166" width="186" height="32" rx="8" class="${ev.verdictOk ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 93}" y="186" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.verdictOk ? "✓ Einstufung stimmt" : "○ Einstufung prüfen"}</text>

    <rect x="${barX + 198}" y="166" width="186" height="32" rx="8" class="${ev.actionOk ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="${barX + 291}" y="186" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.actionOk ? "✓ Regel passend" : "○ Regel prüfen"}</text>

    <rect x="${barX + 396}" y="166" width="184" height="32" rx="8" class="${safCls}" opacity="0.22"/>
    <text x="${barX + 488}" y="186" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${safLabel}</text>

    <text x="${barX}" y="213" class="svg-sub-tiny">Prüfbereiche: Botulismus · Aspiration (Nüsse, Rohkost, runde Früchte) · Infektionen · Salz &amp; Zahnschutz</text>
  </svg>`;
}

export function renderFamilyTableSvg(input: FamilyTableLabInput): string {
  const ev = evaluateFamilyTable(input);
  const colCls = (lvl: "good" | "mixed" | "risk") =>
    lvl === "good" ? "svg-ok-fill" : lvl === "mixed" ? "svg-viz-active" : "svg-warn-fill";
  const mark = (lvl: "good" | "mixed" | "risk") =>
    lvl === "good" ? "✓" : lvl === "mixed" ? "○" : "✕";

  const cards = [
    { x: 24, y: 46, ind: ev.indicators[0] },
    { x: 340, y: 46, ind: ev.indicators[1] },
    { x: 24, y: 122, ind: ev.indicators[2] },
    { x: 340, y: 122, ind: ev.indicators[3] },
  ];

  const laneText = ev.counterproductive
    ? "✕ Konflikt: Reaktion oder Rollenverständnis durchbricht die Verantwortungsteilung"
    : ev.allOk
      ? "✓ Verantwortungsteilung & Reaktion stimmig: Eltern (Was, Wann, Wo) · Kind (Ob, Wie viel)"
      : input.laneCheck === "unchecked"
        ? "Verantwortungsteilung nach Satter (sDOR): Eltern-Bahn vs. Kind-Bahn zuordnen"
        : ev.laneOk
          ? "✓ Fokus-Bahn richtig zugeordnet — nun passende Eltern-Reaktion wählen"
          : "○ Prüfe den Schwerpunkt dieses Konflikts: Eltern-Bahn oder Kind-Bahn?";

  return `<svg class="lab-svg" viewBox="0 0 660 226" role="img" aria-label="Qualitative Auswirkung auf Druckfreiheit, Verantwortungsteilung, Probierchance und Eltern-Entlastung am Familientisch">
    <rect x="0" y="0" width="660" height="226" rx="12" class="svg-canvas"/>
    <text x="24" y="28" class="svg-small-strong">Qualitative Wirkung am Familientisch (bewusst ohne künstlichen „Eltern-Score“)</text>
    ${cards
      .map(
        ({ x, y, ind }) => `<g>
      <rect x="${x}" y="${y}" width="296" height="62" rx="10" class="svg-card"/>
      <rect x="${x + 12}" y="${y + 12}" width="10" height="38" rx="5" class="${colCls(ind.level)}"/>
      <text x="${x + 32}" y="${y + 27}" class="svg-small-strong">${esc(ind.label)}</text>
      <text x="${x + 32}" y="${y + 47}" class="svg-sub-tiny">${mark(ind.level)} ${esc(ind.stateText)}</text>
    </g>`,
      )
      .join("")}
    <rect x="24" y="194" width="612" height="24" rx="6" class="${ev.allOk ? "svg-ok-fill" : ev.counterproductive ? "svg-warn-fill" : "svg-viz-active"}" opacity="0.22"/>
    <text x="330" y="210" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${esc(laneText)}</text>
  </svg>`;
}

export function labHtml(kind: LabKind, states: AllLabStates = initialLabStates()): string {
  if (kind === "drinks") {
    const d = states.drinks;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 1A · GETRÄNKE, KOFFEIN &amp; SCHLAFSCHUTZ</span></div>
      <h2 id="lab-heading">Getränke-, Zucker-, Koffein- &amp; Schlaf-Simulator (Alex &amp; Sam)</h2>
      <p>Teste, wie <strong>Wasser</strong>, <strong>Zuckergetränke</strong>, <strong>Süßstoffe (WHO 2023)</strong>, <strong>Koffein-Dosis und Abstand zum Schlaf (Gardiner 2023/2025)</strong> sowie <strong>Alkohol (DGE 2024)</strong> zusammenwirken — inklusive der Schutzgrenzen für Kinderwunsch (0 g Alkohol) und Schwangerschaft (≤ 200 mg Koffein/Tag, keine Energy-Drinks).</p>
      <div class="lab-controls">
        <label for="dr-water">Wasser / ungesüßter Tee: <strong id="dr-water-val">${fmt(d.waterLiters, 2)} l/Tag</strong>
          <input id="dr-water" type="range" min="0.5" max="3" step="0.25" value="${d.waterLiters}" aria-valuetext="${fmt(d.waterLiters, 2)} Liter pro Tag" />
        </label>
        <label for="dr-sugar">Zuckergetränke (Gläser à 250 ml / 25 g Zucker): <strong id="dr-sugar-val">${glassesLabel(d.sugaryDrinkServings)} (${d.sugaryDrinkServings * 25} g)</strong>
          <input id="dr-sugar" type="range" min="0" max="5" step="1" value="${d.sugaryDrinkServings}" aria-valuetext="${glassesLabel(d.sugaryDrinkServings)} Zuckergetränke" />
        </label>
        <label for="dr-sweet">Süßstoff-Getränke (Zero/Light-Gläser): <strong id="dr-sweet-val">${glassesLabel(d.sweetenerServings)}</strong>
          <input id="dr-sweet" type="range" min="0" max="4" step="1" value="${d.sweetenerServings}" aria-valuetext="${glassesLabel(d.sweetenerServings)} Süßstoff-Getränke" />
        </label>
        <label for="dr-caf-dose">Koffein-Dosis (Einzeldosis / Tagesmenge in der Schwangerschaft)
          <select id="dr-caf-dose">
            <option value="0" ${d.caffeineDoseMg === 0 ? "selected" : ""}>0 mg (koffeinfrei)</option>
            <option value="100" ${d.caffeineDoseMg === 100 ? "selected" : ""}>100 mg Einzeldosis (~1 Tasse Filterkaffee)</option>
            <option value="200" ${d.caffeineDoseMg === 200 ? "selected" : ""}>200 mg (~2 Tassen · max. Tagesdosis Schwangerschaft)</option>
            <option value="400" ${d.caffeineDoseMg === 400 ? "selected" : ""}>400 mg hohe Einzeldosis (Gardiner-2025-Testdosis)</option>
          </select>
        </label>
        <label for="dr-caf-hours">Abstand letztes Koffein bis Bettzeit: <strong id="dr-caf-hours-val">${d.caffeineHoursBeforeBed} h</strong>
          <input id="dr-caf-hours" type="range" min="2" max="14" step="1" value="${d.caffeineHoursBeforeBed}" aria-valuetext="${d.caffeineHoursBeforeBed} Stunden Abstand vor dem Schlafen" />
        </label>
        <label for="dr-alc">Alkohol pro Woche (reiner Alkohol): <strong id="dr-alc-val">${d.alcoholGramsWeek} g/Woche</strong>
          <input id="dr-alc" type="range" min="0" max="80" step="10" value="${d.alcoholGramsWeek}" aria-valuetext="${d.alcoholGramsWeek} Gramm reiner Alkohol pro Woche" />
        </label>
        <label class="lab-toggle"><input id="dr-preg" type="checkbox" ${d.pregnantOrTrying ? "checked" : ""} /> <span>Schwangerschafts-Modus aktivieren (Alkohol strikt 0 g bereits ab Kinderwunsch; in der Schwangerschaft ≤ 200 mg Koffein/Tag &amp; keine Energy-Drinks)</span></label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "plate") {
    const p = states.plate;
    const isVegan = p.dietMode === "vegan";
    const isVeg = p.dietMode === "vegetarian" || isVegan;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 1B · ALLTAGSTELLER NACH DGE 2024</span></div>
      <h2 id="lab-heading">Alltagsteller- &amp; Nährstoffbalance-Baukasten (Alex &amp; Sam)</h2>
      <p>Stelle einen stimmigen Alltagstag ohne Kalorienzählen zusammen und beobachte <strong>Ballaststoffe (≥ 30 g)</strong>, <strong>Fettqualität</strong>, <strong>Fleischgrenze (≤ 300 g/Woche)</strong>, <strong>Erwachsenen-Salz (≤ 6 g/Tag)</strong> sowie die <strong>Sicherheits-Leitplanken</strong> (Kleinkind-Nussschutz, Kinderportion vor dem Salzen abnehmen &amp; B12 bei veganer Kost).</p>
      <div class="lab-controls">
        <label for="pl-veg">Gemüse &amp; Obst pro Tag: <strong id="pl-veg-val">${p.vegPortions} Portionen</strong>
          <input id="pl-veg" type="range" min="0" max="6" step="1" value="${p.vegPortions}" aria-valuetext="${p.vegPortions} Portionen Gemüse und Obst" />
        </label>
        <label for="pl-grain">Getreide-Basis
          <select id="pl-grain">
            <option value="white" ${p.grainChoice === "white" ? "selected" : ""}>Überwiegend Weißmehl (Brötchen, helle Pasta)</option>
            <option value="mixed" ${p.grainChoice === "mixed" ? "selected" : ""}>Gemischt (teils Vollkorn, teils hell)</option>
            <option value="wholegrain" ${p.grainChoice === "wholegrain" ? "selected" : ""}>Konsequent Vollkorn (Hafer, Vollkornbrot/-pasta)</option>
          </select>
        </label>
        <label for="pl-diet">Kostform
          <select id="pl-diet">
            <option value="mixed" ${p.dietMode === "mixed" ? "selected" : ""}>Pflanzenbetonte Mischkost</option>
            <option value="vegetarian" ${p.dietMode === "vegetarian" ? "selected" : ""}>Vegetarisch (0 g Fleisch/Fisch)</option>
            <option value="vegan" ${p.dietMode === "vegan" ? "selected" : ""}>Vegan (0 g tierisch · DGE 2024: B12-Pflicht)</option>
          </select>
        </label>
        <label for="pl-prot">Haupt-Eiweißquelle des Tages
          <select id="pl-prot">
            <option value="sausage" ${p.proteinChoice === "sausage" ? "selected" : ""} ${isVeg ? "disabled" : ""}>Wurst / Salami / Fleischkäse</option>
            <option value="poultry" ${p.proteinChoice === "poultry" ? "selected" : ""} ${isVeg ? "disabled" : ""}>Mageres Geflügel</option>
            <option value="dairy-egg" ${p.proteinChoice === "dairy-egg" ? "selected" : ""} ${isVegan ? "disabled" : ""}>Quark / Naturjoghurt / Ei</option>
            <option value="legumes" ${p.proteinChoice === "legumes" ? "selected" : ""}>Hülsenfrüchte / Tofu (Linsen, Bohnen, Kichererbsen)</option>
            <option value="fish" ${p.proteinChoice === "fish" ? "selected" : ""} ${isVeg ? "disabled" : ""}>Fisch (1–2× pro Woche laut DGE)</option>
          </select>
        </label>
        <label for="pl-fat">Haupt-Fettquelle
          <select id="pl-fat">
            <option value="butter" ${p.fatChoice === "butter" ? "selected" : ""}>Butter / Kokosfett / Sahne</option>
            <option value="rapeseed-olive" ${p.fatChoice === "rapeseed-olive" ? "selected" : ""}>Raps-, Oliven-, Walnuss- oder Leinöl</option>
            <option value="nuts-seeds" ${p.fatChoice === "nuts-seeds" ? "selected" : ""}>Nüsse &amp; Samen + Pflanzenöl</option>
          </select>
        </label>
        <label for="pl-meat">Fleisch &amp; Wurst pro Woche: <strong id="pl-meat-val">${p.weeklyMeatGrams} g/Woche</strong>
          <input id="pl-meat" type="range" min="0" max="900" step="50" value="${p.weeklyMeatGrams}" ${isVeg ? "disabled" : ""} aria-valuetext="${p.weeklyMeatGrams} Gramm Fleisch und Wurst pro Woche" />
        </label>
        <label for="pl-salt">Erwachsenen-Tages-Salz (inkl. Brot, Wurst, Fertigware): <strong id="pl-salt-val">${fmt(p.dailySaltGrams)} g/Tag</strong>
          <input id="pl-salt" type="range" min="3" max="12" step="0.5" value="${p.dailySaltGrams}" aria-valuetext="${fmt(p.dailySaltGrams)} Gramm Salz pro Tag für Erwachsene" />
        </label>
        <label for="pl-nutform">Nuss-Zubereitung (relevant bei Kleinkind am Tisch)
          <select id="pl-nutform">
            <option value="whole-or-chopped" ${p.nutForm === "whole-or-chopped" ? "selected" : ""}>Im Ganzen oder gehackt in Stücken</option>
            <option value="ground-or-butter" ${p.nutForm === "ground-or-butter" ? "selected" : ""}>Fein gemahlen eingerührt oder als glattes Mus</option>
          </select>
        </label>
        <label class="lab-toggle"><input id="pl-toddler" type="checkbox" ${p.toddlerAtTable ? "checked" : ""} /> <span>Kleinkind (1–3 Jahre) isst am Tisch mit (keine ganzen/gehackten Nüsse; DGE-Salzrichtwert 1–3 J.: ~1 g/Tag)</span></label>
        <label class="lab-toggle"><input id="pl-child-salt" type="checkbox" ${p.childPortionBeforeSalting ? "checked" : ""} /> <span>Kinderportion vor dem Salzen abnehmen (Erwachsene würzen erst am eigenen Teller nach)</span></label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "micronutrients") {
    const m = states.micronutrients;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 2 · FIKTIVER MIKRONÄHRSTOFF- &amp; KOSTFORM-PRÜFSTAND</span></div>
      <h2 id="lab-heading">7 fiktive Haushaltsprofile (Alex &amp; Sam) — Alltagskost, Supplement oder Arzt?</h2>
      <p>Prüfe sieben realistische, rein fiktive Profile ohne Eigendiagnose: Wo genügt der Alltagsteller (Jodsalz, Vitamin C + Eisen), wo empfehlen DGE bzw. Netzwerk Gesund ins Leben sofort gezielte Supplemente (B12, Folsäure 400 vs. 800 µg bis Ende 12. SSW), und wo ist vorher ärztliche Rücksprache nötig (Jod bei Schilddrüsenerkrankung, Vitamin D)?</p>
      <div class="lab-controls">
        <label for="mn-profile" class="lab-span-full">Fiktives Haushaltsprofil (7 Fälle)
          <select id="mn-profile">${MICRONUTRIENT_PROFILES.map((p) => `<option value="${p.id}" ${p.id === m.profileId ? "selected" : ""}>${esc(p.title)}</option>`).join("")}</select>
        </label>
        <label for="mn-action" class="lab-span-full">1. Welche konkrete Maßnahme passt fachlich?
          <select id="mn-action">
            <option value="none" ${m.action === "none" ? "selected" : ""}>Maßnahme wählen</option>
            <option value="b12-daily" ${m.action === "b12-daily" ? "selected" : ""}>Dauerhaftes Vitamin-B12-Präparat einnehmen + regelmäßige ärztliche Kontrolle</option>
            <option value="folate-400" ${m.action === "folate-400" ? "selected" : ""}>400 µg Folsäure/Tag zusätzlich zur Kost bis Ende der 12. SSW</option>
            <option value="folate-800" ${m.action === "folate-800" ? "selected" : ""}>800 µg Folsäure/Tag sofort beginnen bis Ende der 12. SSW (ohne Arzt-Aufschub)</option>
            <option value="iodine-thyroid-check" ${m.action === "iodine-thyroid-check" ? "selected" : ""}>Jod-Supplement (Schwangerschaft 100–150 µg / Stillzeit 100 µg/Tag) erst nach ärztlicher Rücksprache</option>
            <option value="iodized-salt-food" ${m.action === "iodized-salt-food" ? "selected" : ""}>Auf sparsam dosiertes jodiertes Speisesalz umsteigen + Milchprodukte/Seefisch nutzen</option>
            <option value="vitd-evidence-check" ${m.action === "vitd-evidence-check" ? "selected" : ""}>Sonne/Kost prüfen; Präparat (BfR: max. 20 µg/Tag) nur bei nachgewiesener, sonst nicht behebbarer Unterversorgung</option>
            <option value="vitc-separate-coffee" ${m.action === "vitc-separate-coffee" ? "selected" : ""}>Pflanzliches Eisen mit Vitamin C kombinieren und Kaffee/Tee nicht zur Mahlzeit trinken</option>
            <option value="blind-megadose" ${m.action === "blind-megadose" ? "selected" : ""}>Vorsorglich hochdosierte Kombipillen / 100 µg Vitamin D / Algen-Jod auf Verdacht einnehmen</option>
          </select>
        </label>
        <label for="mn-class" class="lab-span-full">2. Einordnung (Alltagskost vs. Supplement vs. ärztliche Abklärung)
          <select id="mn-class">
            <option value="unchecked" ${m.classification === "unchecked" ? "selected" : ""}>Einordnung wählen</option>
            <option value="everyday-food" ${m.classification === "everyday-food" ? "selected" : ""}>Alltagskost zuerst: Lösung über Lebensmittelauswahl &amp; Kombination (kein pauschales NEM)</option>
            <option value="targeted-supplement" ${m.classification === "targeted-supplement" ? "selected" : ""}>Gezielte, leitliniengerechte Supplementierung ausdrücklich empfohlen (DGE / Gesund ins Leben)</option>
            <option value="medical-check-first" ${m.classification === "medical-check-first" ? "selected" : ""}>Ärztliche Rücksprache bzw. Abklärung vor individueller Dosierung erforderlich</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "kitchen") {
    const k = states.kitchen;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 4 · FEIERABEND- &amp; KOMPONENTEN-BAUKASTEN + BfR-CHECK</span></div>
      <h2 id="lab-heading">Feierabend- &amp; Komponenten-Baukasten (Alex &amp; Sam)</h2>
      <p>Kombiniere <strong>Zeitbudget (10 / 20 / 30 Min.)</strong>, <strong>Abend-Energie</strong> und reale Basisvorrats-Komponenten — und prüfe live <strong>Teller-Vollständigkeit</strong> sowie die verbindlichen <strong>BfR-/WHO-Regeln</strong> für Durchgaren/Aufwärmen (≥ 70 °C / 2 Min.) und Rasch-Kühlen (&lt; 7 °C, max. 2 h Raumtemperatur).</p>
      <div class="lab-controls">
        <label for="kt-budget">Zeitbudget am Feierabend
          <select id="kt-budget">
            <option value="10" ${k.timeBudgetMin === 10 ? "selected" : ""}>10 Minuten (Low-Energy / Notfall)</option>
            <option value="20" ${k.timeBudgetMin === 20 ? "selected" : ""}>20 Minuten (normale Feierabendküche)</option>
            <option value="30" ${k.timeBudgetMin === 30 ? "selected" : ""}>30 Minuten (entspanntes Kochen)</option>
          </select>
        </label>
        <label for="kt-energy">Energielevel um 18:30 Uhr
          <select id="kt-energy">
            <option value="low" ${k.energyLevel === "low" ? "selected" : ""}>Völlig erschöpft (Low-Energy)</option>
            <option value="normal" ${k.energyLevel === "normal" ? "selected" : ""}>Normaler Werktag</option>
            <option value="relaxed" ${k.energyLevel === "relaxed" ? "selected" : ""}>Entspannt / Wochenende</option>
          </select>
        </label>
        <label for="kt-veg">Gemüse-Komponente
          <select id="kt-veg">
            <option value="none" ${k.vegComponent === "none" ? "selected" : ""}>Kein Gemüse eingeplant</option>
            <option value="raw-crunch" ${k.vegComponent === "raw-crunch" ? "selected" : ""}>Rohkost-Teller (Paprika, Gurke, Karotten · ~3 Min.)</option>
            <option value="oven-prep" ${k.vegComponent === "oven-prep" ? "selected" : ""}>Vorgegartes Ofengemüse aus dem Kühlschrank (~7 Min.)</option>
            <option value="frozen-steamed" ${k.vegComponent === "frozen-steamed" ? "selected" : ""}>TK-Naturgemüse direkt gedünstet (~10 Min.)</option>
          </select>
        </label>
        <label for="kt-carb">Vollkorn- / Sättigungs-Basis
          <select id="kt-carb">
            <option value="white-toast" ${k.carbComponent === "white-toast" ? "selected" : ""}>Helles Weißbrot / Toast (~3 Min.)</option>
            <option value="wholegrain-bread" ${k.carbComponent === "wholegrain-bread" ? "selected" : ""}>Roggen-Vollkornbrot (≥ 90 % Vollkorn · ~2 Min.)</option>
            <option value="oats-potatoes" ${k.carbComponent === "oats-potatoes" ? "selected" : ""}>Vorgekochte Kartoffeln / herzhafte Haferflocken (~8 Min.)</option>
            <option value="wholegrain-pasta" ${k.carbComponent === "wholegrain-pasta" ? "selected" : ""}>Vollkornpasta frisch gekocht (~13 Min.)</option>
          </select>
        </label>
        <label for="kt-prot">Protein-Baustein
          <select id="kt-prot">
            <option value="none" ${k.proteinComponent === "none" ? "selected" : ""}>Kein Eiweiß-Baustein</option>
            <option value="quark-hummus" ${k.proteinComponent === "quark-hummus" ? "selected" : ""}>Kräuterquark / Hummus / hartgekochtes Ei (~2 Min.)</option>
            <option value="jar-lentils" ${k.proteinComponent === "jar-lentils" ? "selected" : ""}>Vorgegarte Linsen / Kichererbsen aus dem Glas (kalt oder warm · ~6 Min.)</option>
            <option value="fresh-poultry" ${k.proteinComponent === "fresh-poultry" ? "selected" : ""}>Frisches Geflügel anbraten &amp; durchgaren (~18 Min.)</option>
          </select>
        </label>
        <label for="kt-thermal">Gar- / Aufwärm-Schritt (BfR)
          <select id="kt-thermal">
            <option value="lukewarm-50" ${k.thermalStep === "lukewarm-50" ? "selected" : ""}>Nur kurz lauwarm (~50 °C) erwärmen</option>
            <option value="reheat-70-2min" ${k.thermalStep === "reheat-70-2min" ? "selected" : ""}>Durchgaren / Aufwärmen: ≥ 70 °C für ≥ 2 Min. an allen Stellen</option>
            <option value="cold-assembly" ${k.thermalStep === "cold-assembly" ? "selected" : ""}>Kalte Zusammenstellung (direkt aus dem Kühlschrank / Glas)</option>
          </select>
        </label>
        <label for="kt-cool" class="lab-span-full">Umgang mit Resten (BfR &amp; WHO Five Keys)
          <select id="kt-cool">
            <option value="counter-overnight" ${k.leftoversPlan === "counter-overnight" ? "selected" : ""}>Topf über Nacht auf dem Herd stehen lassen und morgen einräumen</option>
            <option value="cool-fast-shallow" ${k.leftoversPlan === "cool-fast-shallow" ? "selected" : ""}>WHO: max. 2 h Raumtemp. · BfR: flach rasch auf &lt; 7 °C kühlen &amp; in 2–3 Tagen essen</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "child-safety") {
    const cs = states.childSafety;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 5 · ALTERS- &amp; LEBENSMITTELSICHERHEITS-PRÜFSTAND (0–6 JAHRE)</span></div>
      <h2 id="lab-heading">10 fiktive Familienfälle (Alex &amp; Sam) — sicher, abwandeln oder tabu?</h2>
      <p>Prüfe zehn typische Alltagssituationen vom 9 Monate alten Baby bis zum 5-jährigen Kita-Kind auf <strong>Botulismus (Honig &lt; 1 J.)</strong>, <strong>Aspirationsgefahr (Nüsse, rohe Karotten, runde Früchte)</strong>, <strong>Infektionsschutz (rohe Tierprodukte &amp; TK-Beeren)</strong> sowie <strong>Salz und Quetschbeutel</strong>. Achte genau auf den Unterschied zwischen weichen Früchten und hartem rohem Wurzelgemüse — und erkenne auch die beiden bereits sicher zubereiteten Beispiele!</p>
      <div class="lab-controls">
        <label for="cs-case" class="lab-span-full">Fiktive Alltagssituation (10 Fälle · 0–6 Jahre)
          <select id="cs-case">${CHILD_SAFETY_CASES.map((c) => `<option value="${c.id}" ${c.id === cs.caseId ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select>
        </label>
        <label for="cs-verdict" class="lab-span-full">1. Sicherheits-Einstufung für dieses Kind
          <select id="cs-verdict">
            <option value="unchecked" ${cs.verdict === "unchecked" ? "selected" : ""}>Einstufung wählen</option>
            <option value="taboo" ${cs.verdict === "taboo" ? "selected" : ""}>Tabu in diesem Alter / in dieser Form — vollständig weglassen</option>
            <option value="modify" ${cs.verdict === "modify" ? "selected" : ""}>So unsicher — aber mit gezielter kindgerechter Abwandlung sicher nutzbar</option>
            <option value="safe" ${cs.verdict === "safe" ? "selected" : ""}>Altersgerecht &amp; sicher — kann unverändert serviert werden</option>
          </select>
        </label>
        <label for="cs-action" class="lab-span-full">2. Welche konkrete Schutz- oder Zubereitungsregel greift?
          <select id="cs-action">
            <option value="none" ${cs.action === "none" ? "selected" : ""}>Schutzregel wählen</option>
            <option value="avoid-honey-under-1" ${cs.action === "avoid-honey-under-1" ? "selected" : ""}>Kein Honig im gesamten 1. Lebensjahr (BfR: Säuglingsbotulismus-Schutz)</option>
            <option value="grind-nuts-or-smooth-butter" ${cs.action === "grind-nuts-or-smooth-butter" ? "selected" : ""}>Keine Nüsse im Ganzen oder in Stücken — nur fein gemahlen eingerührt oder glattes Mus dünn aufgestrichen/eingerührt</option>
            <option value="grate-fine-or-cook-soft" ${cs.action === "grate-fine-or-cook-soft" ? "selected" : ""}>Hartes rohes Wurzelgemüse (Karotte) fein reiben oder weich garen (nicht als harte Stücke/Viertel!)</option>
            <option value="quarter-lengthwise" ${cs.action === "quarter-lengthwise" ? "selected" : ""}>Glatte, weiche runde Früchte (Trauben/Kirschtomaten) für Kleinkinder längs vierteln (Babys: meiden)</option>
            <option value="cook-through-70c-no-raw-animal" ${cs.action === "cook-through-70c-no-raw-animal" ? "selected" : ""}>Tierische Speisen (Ei, Fleisch, Fisch) vollständig auf ≥ 70 °C für ≥ 2 Min. durchgaren (Eigelb &amp; Eiweiß fest)</option>
            <option value="heat-berries-90c" ${cs.action === "heat-berries-90c" ? "selected" : ""}>Tiefkühlbeeren vor dem Verzehr gründlich auf ca. 90 °C (kurz aufkochen) erhitzen &amp; abkühlen lassen (BfR)</option>
            <option value="separate-before-salting" ${cs.action === "separate-before-salting" ? "selected" : ""}>Basis salzarm kochen, Kinderportion vor dem Salzen abnehmen (1–3 J.: ~1 g Salz/Tag)</option>
            <option value="offer-whole-pieces-and-cup" ${cs.action === "offer-whole-pieces-and-cup" ? "selected" : ""}>Kein Dauernuckeln am Quetschbeutel — in ruhiger Sitzpause weiche Obststücke zum Kauen &amp; Wasser im Becher anbieten</option>
            <option value="serve-as-prepared" ${cs.action === "serve-as-prepared" ? "selected" : ""}>Unverändert servieren: Zubereitung erfüllt bereits alle altersgerechten Sicherheitsregeln</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "family-table") {
    const ft = states.familyTable;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 6 · FAMILIEN-ESSTISCH- &amp; REAKTIONS-PRÜFSTAND (ALEX &amp; SAM)</span></div>
      <h2 id="lab-heading">6 realistische Tischkonflikte — Responsive Feeding statt Machtkampf</h2>
      <p>Erprobe sechs typische Alltagskonflikte am Familientisch und beobachte die <strong>qualitative Auswirkung</strong> auf <strong>Druckfreiheit</strong>, <strong>Verantwortungsteilung (Satter sDOR)</strong>, <strong>Probierchance</strong> und <strong>Eltern-Entlastung</strong> — bewusst <em>ohne</em> künstlichen „Eltern-Score“ oder Schulnote.</p>
      <div class="lab-controls">
        <label for="ft-conflict" class="lab-span-full">Fiktive Tischsituation (6 Fälle · Alex &amp; Sam)
          <select id="ft-conflict">${FAMILY_CONFLICTS.map((c) => `<option value="${c.id}" ${c.id === ft.conflictId ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select>
        </label>
        <label for="ft-response" class="lab-span-full">1. Wie reagieren Alex &amp; Sam am Tisch?
          <select id="ft-response">
            <option value="none" ${ft.response === "none" ? "selected" : ""}>Reaktion wählen</option>
            <option value="neutral-mere-exposure" ${ft.response === "neutral-mere-exposure" ? "selected" : ""}>Gelassen bleiben, Ablehnung akzeptieren, vertraute Komponente bleibt stehen &amp; Gemüse ohne Druck erneut anbieten</option>
            <option value="no-bribe-equal-dessert" ${ft.response === "no-bribe-equal-dessert" ? "selected" : ""}>Kein „Wenn-dann“-Handel: Gemüse &amp; Nachtisch strikt entkoppeln (Essen nie als Belohnung/Strafe)</option>
            <option value="respect-satiety-end-calmly" ${ft.response === "respect-satiety-end-calmly" ? "selected" : ""}>Max. 1–2× freundlich ermutigen, Sättigungssignal respektieren, Mahlzeit ruhig beenden &amp; kein Ersatzessen</option>
            <option value="deconstructed-safe-food" ${ft.response === "deconstructed-safe-food" ? "selected" : ""}>Ein Baukasten-Essen für alle (getrennte Schüsseln + mind. 1 vertraute Komponente) statt Extrawurst kochen</option>
            <option value="screen-free-calm-routine" ${ft.response === "screen-free-calm-routine" ? "selected" : ""}>Bildschirm aus, kurze ruhige Tischzeit, Vorbild leben &amp; selbstständiges Essen unterstützen</option>
            <option value="structured-meal-pauses" ${ft.response === "structured-meal-pauses" ? "selected" : ""}>Fester Mahlzeitenrhythmus (z. B. 3 Haupt- + 2 kleine Zwischenmahlzeiten) mit 2–3 h Essenspause (nur Wasser/Tee)</option>
            <option value="pressure-three-bites" ${ft.response === "pressure-three-bites" ? "selected" : ""}>Essensdruck: „Der Teller wird aufgegessen, sonst bleibst du sitzen!“</option>
            <option value="bribe-with-sweets" ${ft.response === "bribe-with-sweets" ? "selected" : ""}>Belohnungshandel: „Erst die Erbsen aufessen, dann bekommst du Eis!“</option>
            <option value="cook-extra-meal" ${ft.response === "cook-extra-meal" ? "selected" : ""}>Kurzbestell-Küche: Sofort extra Nudeln mit Ketchup als Ersatz kochen</option>
            <option value="allow-tablet-distraction" ${ft.response === "allow-tablet-distraction" ? "selected" : ""}>Bildschirm am Tisch: Kurze Serie auf dem Tablet laufen lassen, damit das Kind ruhig isst</option>
            <option value="allow-afternoon-grazing" ${ft.response === "allow-afternoon-grazing" ? "selected" : ""}>Dauer-Snacking erlauben: Nachmittags durchgehend Kekse, Salzstangen &amp; Kakao anbieten</option>
          </select>
        </label>
        <label for="ft-lane" class="lab-span-full">2. Welche Bahn der Verantwortungsteilung (Satter sDOR) steht hier im Fokus?
          <select id="ft-lane">
            <option value="unchecked" ${ft.laneCheck === "unchecked" ? "selected" : ""}>Verantwortung zuordnen</option>
            <option value="parents-what-when-where" ${ft.laneCheck === "parents-what-when-where" ? "selected" : ""}>Eltern-Bahn (Was, Wann, Wo): Auswahl, Rhythmus, Baukasten &amp; ruhige Tischumgebung gestalten</option>
            <option value="child-whether-how-much" ${ft.laneCheck === "child-whether-how-much" ? "selected" : ""}>Kind-Bahn (Ob &amp; Wie viel): Appetit, Sättigung und Probier-Tempo beim Kind belassen</option>
            <option value="parents-control-amount" ${ft.laneCheck === "parents-control-amount" ? "selected" : ""}>Eltern steuern zusätzlich, ob und wie viel das Kind isst</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  if (kind === "label") {
    const l = states.label;
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 3A · SUPERMARKT-ETIKETTEN- &amp; NUTRI-SCORE-DETEKTIV</span></div>
      <h2 id="lab-heading">8 Produktpaare im Nährwert- &amp; Health-Claims-Check (Alex &amp; Sam)</h2>
      <p>Wähle eines von <strong>8 alltagsnahen Produktpaaren</strong> (gleiche Kategorie bzw. gleicher Verzehrsanlass), wechsle vom Portions-Trick auf den <strong>100-g/ml-Vergleich</strong>, wähle das nährstoffdichtere Produkt (mal A, mal B!) und ordne das Front-Versprechen sauber ein.</p>
      <div class="lab-controls">
        <label for="lb-pair" class="lab-span-full">Produktpaar (8 Supermarkt-Fälle nach Kategorie / Verzehrsanlass)
          <select id="lb-pair">${PRODUCT_PAIRS.map((p) => `<option value="${p.id}" ${p.id === l.pairId ? "selected" : ""}>${esc(p.category)}: ${esc(p.title)}</option>`).join("")}</select>
        </label>
        <label for="lb-basis">1. Vergleichsbasis (LMIV-Nährwerttabelle)
          <select id="lb-basis">
            <option value="portion" ${l.compareBasis === "portion" ? "selected" : ""}>Pro Hersteller-Portion (Vorsicht Portions-Trick!)</option>
            <option value="per100" ${l.compareBasis === "per100" ? "selected" : ""}>Pro 100 g / 100 ml (normierte Pflichtspalte)</option>
          </select>
        </label>
        <label for="lb-pick">2. Welche Wahl ist alltagstauglicher?
          <select id="lb-pick">
            <option value="none" ${l.selectedProduct === "none" ? "selected" : ""}>Bitte Produkt A oder B wählen</option>
            <option value="a" ${l.selectedProduct === "a" ? "selected" : ""}>Produkt A</option>
            <option value="b" ${l.selectedProduct === "b" ? "selected" : ""}>Produkt B</option>
          </select>
        </label>
        <label for="lb-verdict" class="lab-span-full">3. Einordnung des Front-Versprechens (LMIV, VO (EG) Nr. 1924/2006 &amp; FrSaftErfrischGetrV)
          <select id="lb-verdict">
            <option value="unchecked" ${l.claimVerdict === "unchecked" ? "selected" : ""}>Einordnung wählen</option>
            <option value="sugar-free" ${l.claimVerdict === "sugar-free" ? "selected" : ""}>Das Versprechen garantiert praktisch zuckerfreie Ware (≤ 0,5 g/100 g)</option>
            <option value="natural-sugar" ${l.claimVerdict === "natural-sugar" ? "selected" : ""}>„Ohne Zuckerzusatz“ ≠ zuckerfrei: bei Fruchtnektar zulässig, natürlicher Fruchtzucker zählt weiter voll mit</option>
            <option value="marketing-trap" ${l.claimVerdict === "marketing-trap" ? "selected" : ""}>Marketing-/Portions-Trick: Zutatenliste (QUID) und 100-g-Werte entlarven das Front-Versprechen</option>
            <option value="honest-convenience" ${l.claimVerdict === "honest-convenience" ? "selected" : ""}>Sachliche Angabe (kein Werbetrick), aber großer Qualitätsunterschied pro 100 g/ml (Nutri-Score A vs. C)</option>
          </select>
        </label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  const b = states.budget;
  return `<section class="panel lab" aria-labelledby="lab-heading">
    <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 3B · GRUNDPREIS- (§§ 4, 5 PAngV) &amp; BUDGET-WARENKORB</span></div>
    <h2 id="lab-heading">60,00-€-Wochenkorb-Prüfstand (Alex &amp; Sam)</h2>
    <p>Fiktiver Beispielkorb (Beispielpreise 2026) mit Start bei <strong>78,40 €</strong>. Schalte die <strong>Grundpreis-Brille (§§ 4, 5 PAngV: €/kg inkl. Abtropfgewicht)</strong> ein und tausche Lockpackungen gegen Preis-Nährstoff-Champions. Der <em>illustrative Lernscore (0–100 Punkte)</em> mittelt die sechs Posten-Bewertungen gleichgewichtet, damit der Qualitätsgewinn je Tausch sichtbar wird.</p>
    <div class="lab-controls">
      <label class="lab-toggle"><input id="bg-unit" type="checkbox" ${b.compareByUnitPrice ? "checked" : ""} /> <span>Grundpreis-Brille (§§ 4, 5 PAngV: €/kg inkl. Abtropfgewicht bei Konserven) am Regal einblenden</span></label>
    </div>
    <div class="budget-grid">${BUDGET_SLOTS.map((slot) => {
      const cur = b.choices[slot.id];
      const opt = cur === "champion" ? slot.champion : slot.brand;
      const upBrand = unitPriceEuroPerKg(slot.brand);
      const upChamp = unitPriceEuroPerKg(slot.champion);
      return `<div class="budget-slot">
        <div class="budget-slot-head">
          <strong>${esc(slot.title)}</strong>
          <small>${fmtEuro(opt.priceEuro)}</small>
        </div>
        <select data-budget-slot="${slot.id}" aria-label="${esc(slot.title)}">
          <option value="brand" ${cur === "brand" ? "selected" : ""}>${esc(slot.brand.label)} (${fmtEuro(slot.brand.priceEuro)})</option>
          <option value="champion" ${cur === "champion" ? "selected" : ""}>${esc(slot.champion.label)} (${fmtEuro(slot.champion.priceEuro)})</option>
        </select>
        <p class="budget-unit-note" data-unit-note="${slot.id}">${
          b.compareByUnitPrice
            ? `Grundpreis: ${fmtEuro(upBrand)}/kg vs. ${fmtEuro(upChamp)}/kg${opt.drainedWeightNote ? ` · ${opt.drainedWeightNote}` : ""}`
            : `${opt.packDesc} (Grundpreis-Brille einschalten zum Vergleichen)`
        }</p>
      </div>`;
    }).join("")}</div>
    <div id="lab-output" aria-live="polite"></div>
  </section>`;
}

export function renderLabOutput(kind: LabKind, states: AllLabStates): string {
  if (kind === "drinks") {
    const d = states.drinks;
    const ev = evaluateDrinks(d);
    const riskText =
      ev.caffeineSleepRisk === "none"
        ? "Kein Risiko"
        : ev.caffeineSleepRisk === "low"
          ? "Niedrig"
          : ev.caffeineSleepRisk === "moderate"
            ? "Mittel (prüfen)"
            : "Hoch";
    return `${renderDrinksSvg(d)}
      <div class="lab-metrics">
        <div><span>Wasser</span><strong>${fmt(d.waterLiters, 2)} l</strong><small>DGE ≥ 1,5 l</small></div>
        <div><span>Freie Zucker</span><strong>${ev.freeSugarGrams} g</strong><small>WHO &lt; 25 / &lt; 50 g</small></div>
        <div><span>Koffein-Schlaf</span><strong>${riskText}</strong><small>${d.caffeineDoseMg} mg · ${d.caffeineHoursBeforeBed} h</small></div>
        <div><span>Alkohol/Woche</span><strong>${d.alcoholGramsWeek} g</strong><small>${d.pregnantOrTrying ? "SS/KW: strikt 0 g" : "DGE: 0 g risikofrei"}</small></div>
      </div>
      <p class="lab-decisive"><strong>Koffein-Einordnung:</strong> ${esc(ev.caffeineNote)}</p>
      <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.summary)}</p>
      ${renderGoals(evaluateDrinksGoals(d))}`;
  }

  if (kind === "plate") {
    const p = states.plate;
    const ev = evaluatePlate(p);
    return `<div class="lab-board">
        <div>
          <div class="lab-metrics" style="grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 0;">
            <div><span>Gemüse &amp; Obst</span><strong>${p.vegPortions} Port.</strong><small>DGE ≥ 5 / Tag</small></div>
            <div><span>Ballaststoffe</span><strong>~${ev.estimatedFiberGrams} g</strong><small>DGE ≥ 30 g / Tag</small></div>
            <div><span>Fleisch/Wurst</span><strong>${ev.effectiveMeatGrams} g/Wo.</strong><small>DGE ≤ 300 g</small></div>
            <div><span>Salz (Erw.)</span><strong>${fmt(p.dailySaltGrams)} g</strong><small>DGE ≤ 6 g · Kind ~1 g</small></div>
          </div>
          <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.summary)}</p>
        </div>
        ${renderPlateSvg(p)}
      </div>
      ${renderGoals(evaluatePlateGoals(p))}`;
  }

  if (kind === "micronutrients") {
    const m = states.micronutrients;
    const ev = evaluateMicronutrients(m);
    const metaText = ev.allOk
      ? `${ev.profile.nutrientFocus} · ${ev.profile.referenceAnchor}`
      : ev.profile.topicTag;
    return `<div class="pair-cards" style="grid-template-columns: 1fr;">
        <div class="pair-card">
          <div class="pair-card-head">
            <div><strong>${esc(ev.profile.title)}</strong><div class="pair-meta">${esc(metaText)}</div></div>
          </div>
          <p class="pair-ingredients">${esc(ev.profile.context)}</p>
        </div>
      </div>
      ${renderMicronutrientsSvg(m)}
      <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.feedback)}</p>
      ${renderGoals(evaluateMicronutrientsGoals(m))}`;
  }

  if (kind === "kitchen") {
    const k = states.kitchen;
    const ev = evaluateKitchen(k);
    return `${renderKitchenSvg(k)}
      <div class="lab-metrics">
        <div><span>Dauer</span><strong>~${ev.estimatedMinutes} Min.</strong><small>Budget ≤ ${k.timeBudgetMin} Min.</small></div>
        <div><span>Bausteine</span><strong>${ev.balanceCount} / 3</strong><small>Gemüse · VK · Eiweiß</small></div>
        <div><span>Thermik (BfR)</span><strong>${ev.thermalSafe ? "Sicher" : "Unsicher"}</strong><small>${ev.isWarmMeal ? "≥ 70 °C / 2 Min." : ev.thermalSafe ? "Kalt-Küche" : ev.thermalConflict ? "Garschritt prüfen" : "Gefahrenzone"}</small></div>
        <div><span>Reste-Kühlung</span><strong>${ev.coolingSafe ? "&lt; 7 °C" : "Risiko"}</strong><small>WHO ≤ 2 h RT · BfR flach</small></div>
      </div>
      <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.summary)}</p>
      ${renderGoals(evaluateKitchenGoals(k))}`;
  }

  if (kind === "child-safety") {
    const cs = states.childSafety;
    const ev = evaluateChildSafety(cs);
    const metaText = ev.allOk ? `${ev.item.ageLabel} · ${ev.item.referenceAnchor}` : ev.item.topicTag;
    return `<div class="pair-cards" style="grid-template-columns: 1fr;">
        <div class="pair-card">
          <div class="pair-card-head">
            <div><strong>${esc(ev.item.title)}</strong><div class="pair-meta">${esc(metaText)}</div></div>
          </div>
          <p class="pair-ingredients">${esc(ev.item.context)}</p>
        </div>
      </div>
      ${renderChildSafetySvg(cs)}
      <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.feedback)}</p>
      ${renderGoals(evaluateChildSafetyGoals(cs))}`;
  }

  if (kind === "family-table") {
    const ft = states.familyTable;
    const ev = evaluateFamilyTable(ft);
    const metaText = ev.allOk ? ev.conflict.evidenceAnchor : ev.conflict.topicTag;
    return `<div class="pair-cards" style="grid-template-columns: 1fr;">
        <div class="pair-card">
          <div class="pair-card-head">
            <div><strong>${esc(ev.conflict.title)}</strong><div class="pair-meta">${esc(metaText)}</div></div>
          </div>
          <p class="pair-ingredients">${esc(ev.conflict.context)}</p>
        </div>
      </div>
      ${renderFamilyTableSvg(ft)}
      <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.feedback)}</p>
      ${renderGoals(evaluateFamilyTableGoals(ft))}`;
  }

  if (kind === "label") {
    const l = states.label;
    const ev = evaluateLabel(l);
    const { productA: a, productB: b, unit } = ev.pair;
    return `<div class="pair-cards">
        <div class="pair-card ${l.selectedProduct === "a" ? "is-picked" : ""}">
          <div class="pair-card-head">
            <div><strong>Produkt A: ${esc(a.name)}</strong><div class="pair-meta">${esc(a.claim)} · Portion: ${esc(a.portionLabel)} · ${a.energyKjPer100} kJ/100 ${unit}</div></div>
            <span class="nutri-pill nutri-${a.nutriScore}" title="Freiwilliger Nutri-Score (§ 4a LMIDV, Update 2024)">${a.nutriScore}</span>
          </div>
          <p class="pair-ingredients"><strong>Zutaten:</strong> ${esc(a.ingredients)}</p>
        </div>
        <div class="pair-card ${l.selectedProduct === "b" ? "is-picked" : ""}">
          <div class="pair-card-head">
            <div><strong>Produkt B: ${esc(b.name)}</strong><div class="pair-meta">${esc(b.claim)} · Portion: ${esc(b.portionLabel)} · ${b.energyKjPer100} kJ/100 ${unit}</div></div>
            <span class="nutri-pill nutri-${b.nutriScore}" title="Freiwilliger Nutri-Score (§ 4a LMIDV, Update 2024)">${b.nutriScore}</span>
          </div>
          <p class="pair-ingredients"><strong>Zutaten:</strong> ${esc(b.ingredients)}</p>
        </div>
      </div>
      ${renderLabelSvg(l)}
      <p class="small">Hinweis: *Ballaststoffe sind nach Art. 30 LMIV eine freiwillige Zusatzangabe (nicht Teil der verpflichtenden „Big 7“). Der freiwillige Nutri-Score (§ 4a LMIDV, Algorithmus ab 2024) vergleicht laut BZfE ähnliche Produkte derselben Kategorie bzw. für denselben Verzehrsanlass („${esc(ev.pair.category)}“); normierte Pflichtspalte ist „pro 100 ${unit}“.</p>
      <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.feedback)}</p>
      ${renderGoals(evaluateLabelGoals(l))}`;
  }

  const b = states.budget;
  const ev = evaluateBudget(b);
  return `${renderBudgetSvg(b)}
    <div class="lab-metrics">
      <div><span>Wochenkorb</span><strong>${fmtEuro(ev.totalEuro)}</strong><small>Ziel ≤ 60,00 €</small></div>
      <div><span>Ersparnis</span><strong>${fmtEuro(ev.savingsEuro)}</strong><small>gegen 78,40 € Start</small></div>
      <div><span>Ø Grundpreis</span><strong>${fmtEuro(ev.avgUnitPricePerKg)}/kg</strong><small>${fmt(ev.totalWeightKg, 2)} kg Ware</small></div>
      <div><span>Lernscore (illustr.)</span><strong>${ev.nutrientDensityPct} / 100</strong><small>6-Posten-Mittel · ≥ 85</small></div>
    </div>
    <p class="feedback ${ev.allOk ? "ok" : "warn"}">${esc(ev.summary)}</p>
    ${renderGoals(evaluateBudgetGoals(b))}`;
}

export function bindLab(kind: LabKind, root: HTMLElement, states: AllLabStates): void {
  const output = root.querySelector<HTMLElement>("#lab-output");
  if (!output) return;

  const paint = () => {
    syncRangeSliders(root);
    output.innerHTML = renderLabOutput(kind, states);
  };

  if (kind === "drinks") {
    const water = root.querySelector<HTMLInputElement>("#dr-water");
    const sugar = root.querySelector<HTMLInputElement>("#dr-sugar");
    const sweet = root.querySelector<HTMLInputElement>("#dr-sweet");
    const cafDose = root.querySelector<HTMLSelectElement>("#dr-caf-dose");
    const cafHours = root.querySelector<HTMLInputElement>("#dr-caf-hours");
    const alc = root.querySelector<HTMLInputElement>("#dr-alc");
    const preg = root.querySelector<HTMLInputElement>("#dr-preg");

    const update = () => {
      const next: DrinksLabInput = {
        waterLiters: Number(water?.value ?? 1),
        sugaryDrinkServings: Number(sugar?.value ?? 2),
        sweetenerServings: Number(sweet?.value ?? 0),
        caffeineDoseMg: Number(cafDose?.value ?? 200) as CaffeineDoseMg,
        caffeineHoursBeforeBed: Number(cafHours?.value ?? 5),
        alcoholGramsWeek: Number(alc?.value ?? 40),
        pregnantOrTrying: Boolean(preg?.checked),
      };
      states.drinks = next;
      const wVal = root.querySelector("#dr-water-val");
      if (wVal) wVal.textContent = `${fmt(next.waterLiters, 2)} l/Tag`;
      if (water) water.setAttribute("aria-valuetext", `${fmt(next.waterLiters, 2)} Liter pro Tag`);
      const sVal = root.querySelector("#dr-sugar-val");
      if (sVal) sVal.textContent = `${glassesLabel(next.sugaryDrinkServings)} (${next.sugaryDrinkServings * 25} g)`;
      if (sugar) sugar.setAttribute("aria-valuetext", `${glassesLabel(next.sugaryDrinkServings)} Zuckergetränke`);
      const swVal = root.querySelector("#dr-sweet-val");
      if (swVal) swVal.textContent = glassesLabel(next.sweetenerServings);
      if (sweet) sweet.setAttribute("aria-valuetext", `${glassesLabel(next.sweetenerServings)} Süßstoff-Getränke`);
      const hVal = root.querySelector("#dr-caf-hours-val");
      if (hVal) hVal.textContent = `${next.caffeineHoursBeforeBed} h`;
      if (cafHours) cafHours.setAttribute("aria-valuetext", `${next.caffeineHoursBeforeBed} Stunden Abstand`);
      const aVal = root.querySelector("#dr-alc-val");
      if (aVal) aVal.textContent = `${next.alcoholGramsWeek} g/Woche`;
      if (alc) alc.setAttribute("aria-valuetext", `${next.alcoholGramsWeek} Gramm reiner Alkohol pro Woche`);
      paint();
    };

    [water, sugar, sweet, cafHours, alc].forEach((el) => el?.addEventListener("input", update));
    [cafDose, preg].forEach((el) => el?.addEventListener("change", update));
    paint();
    return;
  }

  if (kind === "plate") {
    const veg = root.querySelector<HTMLInputElement>("#pl-veg");
    const grain = root.querySelector<HTMLSelectElement>("#pl-grain");
    const prot = root.querySelector<HTMLSelectElement>("#pl-prot");
    const fat = root.querySelector<HTMLSelectElement>("#pl-fat");
    const meat = root.querySelector<HTMLInputElement>("#pl-meat");
    const salt = root.querySelector<HTMLInputElement>("#pl-salt");
    const diet = root.querySelector<HTMLSelectElement>("#pl-diet");
    const nutForm = root.querySelector<HTMLSelectElement>("#pl-nutform");
    const toddler = root.querySelector<HTMLInputElement>("#pl-toddler");
    const childSalt = root.querySelector<HTMLInputElement>("#pl-child-salt");

    const syncDietConstraints = () => {
      const mode = (diet?.value ?? "mixed") as DietMode;
      const isVegan = mode === "vegan";
      const isVeg = mode === "vegetarian" || isVegan;
      if (prot) {
        for (const opt of Array.from(prot.options)) {
          if (opt.value === "sausage" || opt.value === "poultry" || opt.value === "fish") {
            opt.disabled = isVeg;
          } else if (opt.value === "dairy-egg") {
            opt.disabled = isVegan;
          }
        }
        if (
          (isVegan && prot.value !== "legumes") ||
          (isVeg && (prot.value === "sausage" || prot.value === "poultry" || prot.value === "fish"))
        ) {
          prot.value = "legumes";
        }
      }
      if (meat) {
        if (isVeg) {
          meat.value = "0";
        }
        meat.disabled = isVeg;
      }
    };

    const update = () => {
      syncDietConstraints();
      const next: PlateLabInput = {
        vegPortions: Number(veg?.value ?? 2),
        grainChoice: (grain?.value ?? "white") as GrainChoice,
        proteinChoice: (prot?.value ?? "sausage") as ProteinChoice,
        fatChoice: (fat?.value ?? "butter") as FatChoice,
        weeklyMeatGrams: Number(meat?.value ?? 600),
        dailySaltGrams: Number(salt?.value ?? 9),
        dietMode: (diet?.value ?? "mixed") as DietMode,
        nutForm: (nutForm?.value ?? "whole-or-chopped") as NutForm,
        toddlerAtTable: Boolean(toddler?.checked),
        childPortionBeforeSalting: Boolean(childSalt?.checked),
      };
      states.plate = next;
      const vVal = root.querySelector("#pl-veg-val");
      if (vVal) vVal.textContent = `${next.vegPortions} Portionen`;
      if (veg) veg.setAttribute("aria-valuetext", `${next.vegPortions} Portionen Gemüse und Obst`);
      const mVal = root.querySelector("#pl-meat-val");
      if (mVal) mVal.textContent = `${next.weeklyMeatGrams} g/Woche`;
      if (meat) meat.setAttribute("aria-valuetext", `${next.weeklyMeatGrams} Gramm Fleisch und Wurst pro Woche`);
      const saVal = root.querySelector("#pl-salt-val");
      if (saVal) saVal.textContent = `${fmt(next.dailySaltGrams)} g/Tag`;
      if (salt) salt.setAttribute("aria-valuetext", `${fmt(next.dailySaltGrams)} Gramm Salz pro Tag für Erwachsene`);
      paint();
    };

    [veg, meat, salt].forEach((el) => el?.addEventListener("input", update));
    [grain, prot, fat, diet, nutForm, toddler, childSalt].forEach((el) =>
      el?.addEventListener("change", update),
    );
    syncDietConstraints();
    paint();
    return;
  }

  if (kind === "micronutrients") {
    const profile = root.querySelector<HTMLSelectElement>("#mn-profile");
    const action = root.querySelector<HTMLSelectElement>("#mn-action");
    const cls = root.querySelector<HTMLSelectElement>("#mn-class");

    const update = (resetChoice: boolean) => {
      if (resetChoice) {
        if (action) action.value = "none";
        if (cls) cls.value = "unchecked";
      }
      states.micronutrients = {
        profileId: (profile?.value ?? "vegan-no-b12") as MicronutrientProfileId,
        action: (action?.value ?? "none") as MicronutrientAction,
        classification: (cls?.value ?? "unchecked") as SupplementClassification,
      };
      paint();
    };

    profile?.addEventListener("change", () => update(true));
    [action, cls].forEach((el) => el?.addEventListener("change", () => update(false)));
    paint();
    return;
  }

  if (kind === "kitchen") {
    const budget = root.querySelector<HTMLSelectElement>("#kt-budget");
    const energy = root.querySelector<HTMLSelectElement>("#kt-energy");
    const veg = root.querySelector<HTMLSelectElement>("#kt-veg");
    const carb = root.querySelector<HTMLSelectElement>("#kt-carb");
    const prot = root.querySelector<HTMLSelectElement>("#kt-prot");
    const thermal = root.querySelector<HTMLSelectElement>("#kt-thermal");
    const cool = root.querySelector<HTMLSelectElement>("#kt-cool");

    const update = () => {
      states.kitchen = {
        timeBudgetMin: Number(budget?.value ?? 10) as TimeBudgetMin,
        energyLevel: (energy?.value ?? "low") as EveningEnergy,
        vegComponent: (veg?.value ?? "none") as VegComponent,
        carbComponent: (carb?.value ?? "white-toast") as CarbComponent,
        proteinComponent: (prot?.value ?? "fresh-poultry") as ProteinComponent,
        thermalStep: (thermal?.value ?? "lukewarm-50") as ThermalStep,
        leftoversPlan: (cool?.value ?? "counter-overnight") as LeftoversPlan,
      };
      paint();
    };

    [budget, energy, veg, carb, prot, thermal, cool].forEach((el) =>
      el?.addEventListener("change", update),
    );
    paint();
    return;
  }

  if (kind === "child-safety") {
    const caseSel = root.querySelector<HTMLSelectElement>("#cs-case");
    const verdictSel = root.querySelector<HTMLSelectElement>("#cs-verdict");
    const actionSel = root.querySelector<HTMLSelectElement>("#cs-action");

    const update = (resetChoice: boolean) => {
      if (resetChoice) {
        if (verdictSel) verdictSel.value = "unchecked";
        if (actionSel) actionSel.value = "none";
      }
      states.childSafety = {
        caseId: (caseSel?.value ?? "honey-infant") as ChildSafetyCaseId,
        verdict: (verdictSel?.value ?? "unchecked") as SafetyVerdict,
        action: (actionSel?.value ?? "none") as SafetyAction,
      };
      paint();
    };

    caseSel?.addEventListener("change", () => update(true));
    [verdictSel, actionSel].forEach((el) => el?.addEventListener("change", () => update(false)));
    paint();
    return;
  }

  if (kind === "family-table") {
    const conflictSel = root.querySelector<HTMLSelectElement>("#ft-conflict");
    const responseSel = root.querySelector<HTMLSelectElement>("#ft-response");
    const laneSel = root.querySelector<HTMLSelectElement>("#ft-lane");

    const update = (resetChoice: boolean) => {
      if (resetChoice) {
        if (responseSel) responseSel.value = "none";
        if (laneSel) laneSel.value = "unchecked";
      }
      states.familyTable = {
        conflictId: (conflictSel?.value ?? "broccoli-refused") as FamilyConflictId,
        response: (responseSel?.value ?? "none") as ParentResponseId,
        laneCheck: (laneSel?.value ?? "unchecked") as ResponsibilityLane,
      };
      paint();
    };

    conflictSel?.addEventListener("change", () => update(true));
    [responseSel, laneSel].forEach((el) => el?.addEventListener("change", () => update(false)));
    paint();
    return;
  }

  if (kind === "label") {
    const pair = root.querySelector<HTMLSelectElement>("#lb-pair");
    const basis = root.querySelector<HTMLSelectElement>("#lb-basis");
    const pick = root.querySelector<HTMLSelectElement>("#lb-pick");
    const verdict = root.querySelector<HTMLSelectElement>("#lb-verdict");

    const update = (resetPick: boolean) => {
      if (resetPick) {
        if (pick) pick.value = "none";
        if (verdict) verdict.value = "unchecked";
      }
      states.label = {
        pairId: pair?.value ?? "muesli",
        compareBasis: (basis?.value ?? "portion") as CompareBasis,
        selectedProduct: (pick?.value ?? "none") as ProductPick,
        claimVerdict: (verdict?.value ?? "unchecked") as ClaimVerdict,
      };
      paint();
    };

    pair?.addEventListener("change", () => update(true));
    [basis, pick, verdict].forEach((el) => el?.addEventListener("change", () => update(false)));
    paint();
    return;
  }

  // Budget lab
  const unitToggle = root.querySelector<HTMLInputElement>("#bg-unit");
  const slotSelects = root.querySelectorAll<HTMLSelectElement>("[data-budget-slot]");

  const updateBudget = () => {
    const nextChoices = { ...states.budget.choices };
    slotSelects.forEach((sel) => {
      const slotId = sel.dataset.budgetSlot as BudgetSlotId;
      nextChoices[slotId] = (sel.value === "champion" ? "champion" : "brand") as SlotOptionKey;
    });
    const compare = Boolean(unitToggle?.checked);
    states.budget = {
      compareByUnitPrice: compare,
      choices: nextChoices,
    };
    for (const slot of BUDGET_SLOTS) {
      const opt = nextChoices[slot.id] === "champion" ? slot.champion : slot.brand;
      const note = root.querySelector(`[data-unit-note="${slot.id}"]`);
      const priceEl = note?.parentElement?.querySelector(".budget-slot-head small");
      if (priceEl) priceEl.textContent = fmtEuro(opt.priceEuro);
      if (note) {
        const upBrand = unitPriceEuroPerKg(slot.brand);
        const upChamp = unitPriceEuroPerKg(slot.champion);
        note.textContent = compare
          ? `Grundpreis: ${fmtEuro(upBrand)}/kg vs. ${fmtEuro(upChamp)}/kg${opt.drainedWeightNote ? ` · ${opt.drainedWeightNote}` : ""}`
          : `${opt.packDesc} (Grundpreis-Brille einschalten zum Vergleichen)`;
      }
    }
    paint();
  };

  unitToggle?.addEventListener("change", updateBudget);
  slotSelects.forEach((sel) => sel.addEventListener("change", updateBudget));
  paint();
}
