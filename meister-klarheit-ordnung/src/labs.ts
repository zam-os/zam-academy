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
import type { LabKind } from "./model/types";
import { esc, fmt } from "./workshop";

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
  const chartTop = 28;
  const chartBottom = 176;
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

  return `<svg class="lab-svg" viewBox="0 0 690 226" role="img" aria-label="7-Tage-Verlauf von Tages-Spitzenbestand und Endbestand im Haushalt">
    <rect x="0" y="0" width="690" height="226" rx="12" class="svg-canvas"/>
    ${gridSteps
      .map((val) => {
        const y = yOf(val);
        return `<line x1="${left}" y1="${y.toFixed(1)}" x2="670" y2="${y.toFixed(1)}" class="svg-grid"/>
          <text x="${left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="svg-tiny">${val}</text>`;
      })
      .join("")}
    <line x1="${left}" y1="${meanY.toFixed(1)}" x2="670" y2="${meanY.toFixed(1)}" class="svg-mean-line"/>
    <text x="668" y="${Math.max(18, meanY - 6).toFixed(1)}" text-anchor="end" class="svg-small-strong">Ø Bestand L = ${fmt(res.meanBacklog)} Teile</text>
    ${bars}
  </svg>`;
}

export function renderLaundrySvg(input: LaundryLabInput): string {
  const ev = evaluateLaundry(input);
  const maxKg = Math.max(ev.programCapacityKg, ev.item.maxLoadKg, input.loadKg, 2);
  const loadPct = Math.min(100, Math.round((input.loadKg / maxKg) * 100));
  const capPct = Math.min(100, Math.round((Math.min(ev.programCapacityKg, ev.item.maxLoadKg) / maxKg) * 100));
  const doseScale = 160;
  const barX = 464;
  const barW = 264;
  const doseX = (v: number) => barX + Math.min(1, v / doseScale) * barW;

  const badgeCol = (ok: boolean) => (ok ? "svg-ok-fill" : "svg-warn-fill");

  return `<svg class="lab-svg" viewBox="0 0 760 238" role="img" aria-label="Prüfstand für Textilverträglichkeit, Trommelbeladung, Dosierung und Trocknung">
    <rect x="0" y="0" width="760" height="238" rx="12" class="svg-canvas"/>
    <!-- Left: Fixed care label summary (text notation, no trademarked logos) -->
    <rect x="16" y="16" width="416" height="206" rx="10" class="svg-card" data-card="left"/>
    <text x="30" y="40" class="svg-card-title">Etikett: ${esc(ev.item.name)}</text>
    <text x="30" y="59" class="svg-sub-tiny">${esc(ev.item.fiber)}</text>
    <rect x="28" y="70" width="392" height="28" rx="6" class="${ev.item.labelSummary.decisiveKey === "wash" ? "svg-highlight-row" : "svg-row-soft"}"/>
    <text x="38" y="88" class="svg-tiny">1 · Waschen: ${esc(ev.item.labelSummary.wash)}</text>
    <rect x="28" y="104" width="392" height="28" rx="6" class="${ev.item.labelSummary.decisiveKey === "bleach" ? "svg-highlight-row" : "svg-row-soft"}"/>
    <text x="38" y="122" class="svg-tiny">2 · Bleichen: ${esc(ev.item.labelSummary.bleach)}</text>
    <rect x="28" y="138" width="392" height="28" rx="6" class="${ev.item.labelSummary.decisiveKey === "dry" ? "svg-highlight-row" : "svg-row-soft"}"/>
    <text x="38" y="156" class="svg-tiny">3 · Trocknen: ${esc(ev.item.labelSummary.dry)}</text>
    <rect x="28" y="172" width="392" height="28" rx="6" class="svg-row-soft"/>
    <text x="38" y="190" class="svg-tiny">4 · Bügeln: ${esc(ev.item.labelSummary.iron)}</text>

    <!-- Right: Drum load & dosing meters + 3 status pills -->
    <rect x="448" y="16" width="296" height="206" rx="10" class="svg-card" data-card="right"/>
    <text x="464" y="40" class="svg-card-title">Live-Prüfung (Verträglichkeit &amp; Dosis)</text>

    <text x="464" y="68" class="svg-tiny">Beladung: ${fmt(input.loadKg)} kg (Limit: ${fmt(Math.min(ev.programCapacityKg, ev.item.maxLoadKg))} kg)</text>
    <rect x="${barX}" y="76" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${barX}" y="76" width="${Math.round((barW * loadPct) / 100)}" height="14" rx="7" class="${ev.loadOk ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <line x1="${barX + Math.round((barW * capPct) / 100)}" y1="71" x2="${barX + Math.round((barW * capPct) / 100)}" y2="95" stroke="currentColor" stroke-width="2"/>

    <text x="464" y="120" class="svg-tiny">Dosierung: ${input.doseMl} ml (Ziel: ${ev.doseMinOkMl}–${ev.doseMaxOkMl} ml)</text>
    <rect x="${barX}" y="128" width="${barW}" height="14" rx="7" class="svg-track"/>
    <rect x="${doseX(ev.doseMinOkMl).toFixed(1)}" y="128" width="${Math.max(8, doseX(ev.doseMaxOkMl) - doseX(ev.doseMinOkMl)).toFixed(1)}" height="14" rx="4" class="svg-ok-fill" opacity="0.38"/>
    <circle cx="${doseX(input.doseMl).toFixed(1)}" cy="135" r="7" class="${ev.doseStatus === "ok" ? "svg-ok-fill" : "svg-warn-fill"}"/>

    <rect x="464" y="164" width="82" height="34" rx="7" class="${badgeCol(ev.compatible)}" opacity="0.22"/>
    <text x="505" y="185" text-anchor="middle" class="svg-tiny">${ev.compatible ? "✓ Waschen" : "✕ Waschen"}</text>

    <rect x="555" y="164" width="82" height="34" rx="7" class="${badgeCol(ev.doseStatus === "ok")}" opacity="0.22"/>
    <text x="596" y="185" text-anchor="middle" class="svg-tiny">${ev.doseStatus === "ok" ? "✓ Dosis" : "✕ Dosis"}</text>

    <rect x="646" y="164" width="82" height="34" rx="7" class="${badgeCol(ev.dryingOk)}" opacity="0.22"/>
    <text x="687" y="185" text-anchor="middle" class="svg-tiny">${ev.dryingOk ? "✓ Trocknen" : "✕ Trocknen"}</text>
  </svg>`;
}

export function labHtml(kind: LabKind): string {
  if (kind === "flow") {
    return `<section class="panel lab" aria-labelledby="lab-heading">
      <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 1 · FLUSS &amp; AUSFALLTAG</span></div>
      <h2 id="lab-heading">Fluss-, WIP- &amp; Ausfalltag-Simulator (Alex &amp; Sam)</h2>
      <p>Trenne <strong>Intervall T</strong>, <strong>mittlere Wartezeit W = T / 2</strong>, <strong>Bestand L</strong> und <strong>aktive Wochenminuten</strong> (inklusive Rüstzeit). Teste im Ausfalltag-Modus, wie viel Kapazitätspuffer nötig ist, damit ein verpasster Tag wieder auf 0 abgebaut wird.</p>
      <div class="lab-controls">
        <label for="flow-arrivals">Täglicher Zugang λ: <strong id="flow-arrivals-val">${INITIAL_FLOW_INPUT.arrivalsPerDay} Teile/Tag</strong>
          <input id="flow-arrivals" type="range" min="2" max="12" step="1" value="${INITIAL_FLOW_INPUT.arrivalsPerDay}" aria-valuetext="${INITIAL_FLOW_INPUT.arrivalsPerDay} Teile pro Tag" />
        </label>
        <label for="flow-interval">Rücksetz-Intervall T: <strong id="flow-interval-val">${INITIAL_FLOW_INPUT.resetIntervalDays} Tage</strong>
          <input id="flow-interval" type="range" min="1" max="7" step="1" value="${INITIAL_FLOW_INPUT.resetIntervalDays}" aria-valuetext="${INITIAL_FLOW_INPUT.resetIntervalDays} Tage" />
        </label>
        <label for="flow-setup">Rüstzeit pro Reset: <strong id="flow-setup-val">${fmt(INITIAL_FLOW_INPUT.setupMinutes)} min</strong>
          <input id="flow-setup" type="range" min="1" max="5" step="0.5" value="${INITIAL_FLOW_INPUT.setupMinutes}" aria-valuetext="${fmt(INITIAL_FLOW_INPUT.setupMinutes)} Minuten" />
        </label>
        <label for="flow-cap">Tageskapazität c (bei Ausfalltag): <strong id="flow-cap-val">${INITIAL_FLOW_INPUT.dailyCapacity} Teile/Tag</strong>
          <input id="flow-cap" type="range" min="2" max="14" step="1" value="${INITIAL_FLOW_INPUT.dailyCapacity}" aria-valuetext="${INITIAL_FLOW_INPUT.dailyCapacity} Teile pro Tag" />
        </label>
        <label class="lab-toggle"><input id="flow-skip" type="checkbox" ${INITIAL_FLOW_INPUT.skipDay3 ? "checked" : ""} /> <span>Ausfalltag-Modus (Tag 3 übersprungen, täglicher Reset sonst)</span></label>
      </div>
      <div id="lab-output" aria-live="polite"></div>
    </section>`;
  }

  return `<section class="panel lab" aria-labelledby="lab-heading">
    <div class="panel-heading"><span class="eyebrow">HAUPTLABOR 3 · ETIKETT, DOSIERUNG &amp; TROCKNEN</span></div>
    <h2 id="lab-heading">Pflegeetikett-, Programm- &amp; Dosier-Prüfstand (Alex &amp; Sam)</h2>
    <p>Wähle einen festen Wäscheposten aus dem Haushalt von Alex &amp; Sam, lies die hervorgehobene Einschränkung im Etikett und stelle Programm, Temperatur, Waschmittel, Beladung, Dosierung und Trocknung widerspruchsfrei ein.</p>
    <div class="lab-controls">
      <label for="laundry-item">Wäscheposten (festes Etikett)
        <select id="laundry-item">${LAUNDRY_ITEMS.map((item) => `<option value="${item.id}" ${item.id === INITIAL_LAUNDRY_INPUT.itemId ? "selected" : ""}>${esc(item.name)}</option>`).join("")}</select>
      </label>
      <label for="laundry-program">Waschprogramm (Kapazität)
        <select id="laundry-program">
          <option value="normal" selected>Normal / Baumwolle (max. ${fmt(PROGRAM_CAPACITY_KG.normal)} kg)</option>
          <option value="gentle">Pflegeleicht (max. ${fmt(PROGRAM_CAPACITY_KG.gentle)} kg)</option>
          <option value="wool">Wolle / Kalt-Schonprogramm (max. ${fmt(PROGRAM_CAPACITY_KG.wool)} kg)</option>
        </select>
      </label>
      <label for="laundry-temp">Temperatur
        <select id="laundry-temp">
          <option value="20">20 °C</option>
          <option value="30">30 °C</option>
          <option value="40" selected>40 °C</option>
          <option value="60">60 °C</option>
        </select>
      </label>
      <label for="laundry-detergent">Waschmitteltyp
        <select id="laundry-detergent">
          <option value="universal">Vollwaschpulver (mit Bleiche)</option>
          <option value="color">Colorwaschmittel (ohne Bleiche)</option>
          <option value="delicate-generic" selected>Feinwaschmittel (ohne Wollfreigabe)</option>
          <option value="wool-approved">Wollwaschmittel (für Wolle &amp; Seide)</option>
        </select>
      </label>
      <label for="laundry-hardness">Wasserhärte am Wohnort
        <select id="laundry-hardness">
          <option value="soft">weich (&lt; 8,4 °dH)</option>
          <option value="medium" selected>mittel (8,4–14 °dH)</option>
          <option value="hard">hart (&gt; 14 °dH)</option>
        </select>
      </label>
      <label for="laundry-drying">Trocknungsart
        <select id="laundry-drying">
          <option value="line">Leine / Bügel (Lufttrocknen)</option>
          <option value="flat">Liegend auf Handtuch trocknen</option>
          <option value="tumble-low">Trockner · Schontrocknen (1 Punkt)</option>
          <option value="tumble-normal" selected>Trockner · Normal (2 Punkte)</option>
        </select>
      </label>
      <label for="laundry-load">Tatsächliche Beladung: <strong id="laundry-load-val">${fmt(INITIAL_LAUNDRY_INPUT.loadKg)} kg</strong>
        <input id="laundry-load" type="range" min="1" max="7" step="0.5" value="${INITIAL_LAUNDRY_INPUT.loadKg}" aria-valuetext="${fmt(INITIAL_LAUNDRY_INPUT.loadKg)} Kilogramm" />
      </label>
      <label for="laundry-dose">Dosierung: <strong id="laundry-dose-val">${INITIAL_LAUNDRY_INPUT.doseMl} ml</strong>
        <input id="laundry-dose" type="range" min="20" max="150" step="5" value="${INITIAL_LAUNDRY_INPUT.doseMl}" aria-valuetext="${INITIAL_LAUNDRY_INPUT.doseMl} Milliliter" />
      </label>
      <label class="lab-toggle"><input id="laundry-softener" type="checkbox" ${INITIAL_LAUNDRY_INPUT.softener ? "checked" : ""} /> <span>Weichspüler zusätzlich einfüllen</span></label>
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
    </details>
    <div id="lab-output" aria-live="polite"></div>
  </section>`;
}

export function bindLab(kind: LabKind, root: HTMLElement): void {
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
      out.innerHTML = `${renderFlowSvg(state)}
        <div class="lab-metrics">
          <div><span>Mittlere Wartezeit W</span><strong>${fmt(res.meanWaitDays)} d</strong></div>
          <div><span>Mittlerer Bestand L</span><strong>${fmt(res.meanBacklog)} Teile</strong></div>
          <div><span>Spitzenbestand L_max</span><strong>${res.peakBacklog} Teile</strong></div>
          <div><span>Aktive Wochenzeit</span><strong>${fmt(res.weeklyActiveMinutes)} min</strong><small>(davon ${fmt(res.weeklySetupMinutes)} min Rüstzeit)</small></div>
        </div>
        <p class="small">${esc(res.batchingNote)}</p>
        ${renderGoals(goals)}`;
    };

    inputs.forEach((el) => el.addEventListener("input", render));
    skip.addEventListener("change", render);
    render();
    return;
  }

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

    root.querySelector("#laundry-load-val")!.textContent = `${fmt(state.loadKg)} kg`;
    loadEl.setAttribute("aria-valuetext", `${fmt(state.loadKg)} Kilogramm`);
    root.querySelector("#laundry-dose-val")!.textContent = `${state.doseMl} ml`;
    doseEl.setAttribute("aria-valuetext", `${state.doseMl} Milliliter`);

    const ev = evaluateLaundry(state);
    const goals = evaluateLaundryGoals(state);
    out.innerHTML = `${renderLaundrySvg(state)}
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
