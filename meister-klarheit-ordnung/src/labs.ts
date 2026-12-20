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
    <!-- Dedicated non-overlapping top header strip for legend & mean line -->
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

/**
 * Compact, high-legibility SVG meters for Hauptlabor 3.
 * Paired beside the readable HTML care-label card in `.laundry-board` so mobile
 * (390 px) stacks cleanly with crisp typography instead of shrinking text to 5 px.
 */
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

export function labHtml(
  kind: LabKind,
  flowState: FlowLabInput = INITIAL_FLOW_INPUT,
  laundryState: LaundryLabInput = INITIAL_LAUNDRY_INPUT,
): string {
  if (kind === "flow") {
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

export function bindLab(
  kind: LabKind,
  root: HTMLElement,
  onFlowChange?: (next: FlowLabInput) => void,
  onLaundryChange?: (next: LaundryLabInput) => void,
): void {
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
      onFlowChange?.(state);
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
    onLaundryChange?.(state);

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
