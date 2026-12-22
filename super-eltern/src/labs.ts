import { svgIcon } from "./figures/icons";
import type { LabKind } from "./model/types";
import {
  CHILD_SAFETY_INITIAL,
  CHILD_SAFETY_SCENES,
  type ChildSafetyState,
  evaluateChildSafety,
  SAFETY_ACTIONS,
  SAFETY_RISK_LEVELS,
} from "./models/child-safety-lab";
import {
  CONFLICT_ACTIONS,
  CONFLICT_AFTERCARE,
  CONFLICT_LAB_INITIAL,
  CONFLICT_SCENES,
  type ConflictLabState,
  evaluateConflictLab,
} from "./models/conflict-coregulation-lab";
import {
  CORE_NEEDS,
  DEV_COMPASS_INITIAL,
  DEV_SCENES,
  type DevCompassState,
  evaluateDevCompass,
  PARENT_RESPONSES,
} from "./models/dev-compass-lab";
import {
  evaluateMediaAwmf,
  MEDIA_AWMF_INITIAL,
  MEDIA_AWMF_SCENES,
  MEDIA_NEXT_STEPS,
  MEDIA_VERDICTS,
  type MediaAwmfState,
} from "./models/media-awmf-lab";
import {
  evaluatePlayLeisure,
  PLAY_AGE_SPECS,
  PLAY_LEISURE_INITIAL,
  type PlayLeisureState,
} from "./models/play-leisure-lab";
import {
  evaluateSleepSids,
  SLEEP_AGE_PROFILES,
  SLEEP_SIDS_INITIAL,
  type SleepSidsEvaluation,
  type SleepSidsState,
} from "./models/sleep-sids-lab";
import { esc, fmt } from "./workshop";

export interface AllLabStates {
  devCompass: DevCompassState;
  sleepSids: SleepSidsState;
  conflictCoregulation: ConflictLabState;
  playLeisure: PlayLeisureState;
  childSafety: ChildSafetyState;
  mediaAwmf: MediaAwmfState;
  /** Reached goal IDs per lab persisted across profile/scene switches, strictly separate from live safety verdicts. */
  reachedGoals: Record<LabKind, Set<string>>;
}

export function initialLabStates(): AllLabStates {
  return {
    devCompass: { ...DEV_COMPASS_INITIAL },
    sleepSids: { ...SLEEP_SIDS_INITIAL },
    conflictCoregulation: { ...CONFLICT_LAB_INITIAL },
    playLeisure: {
      ...PLAY_LEISURE_INITIAL,
      blocks: { ...PLAY_LEISURE_INITIAL.blocks },
    },
    childSafety: { ...CHILD_SAFETY_INITIAL },
    mediaAwmf: { ...MEDIA_AWMF_INITIAL },
    reachedGoals: {
      "dev-compass": new Set<string>(),
      "sleep-sids": new Set<string>(),
      "conflict-coregulation": new Set<string>(),
      "play-leisure": new Set<string>(),
      "child-safety": new Set<string>(),
      "media-awmf": new Set<string>(),
    },
  };
}

function recordReachedGoals(
  goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[],
  reachedSet: Set<string>,
): readonly { readonly id: string; readonly label: string; readonly done: boolean }[] {
  for (const g of goals) {
    if (g.done) reachedSet.add(g.id);
  }
  return goals.map((g) => ({ ...g, done: reachedSet.has(g.id) }));
}

function goalsHtml(
  goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[],
): string {
  const reached = goals.filter((g) => g.done).length;
  return `<div class="lab-goals" data-lab-goals>
    <h3>Experimentierziele (${reached} / ${goals.length} erreicht)</h3>
    <ul>${goals
      .map(
        (g) =>
          `<li class="${g.done ? "goal-done" : ""}"><span class="goal-mark" aria-hidden="true">${g.done ? "✓" : "○"}</span><span>${esc(g.label)}</span></li>`,
      )
      .join("")}</ul>
  </div>`;
}

function renderDevCompassLab(state: DevCompassState, reachedSet: Set<string>): string {
  const ev = evaluateDevCompass(state);
  const trackedGoals = recordReachedGoals(ev.goals, reachedSet);
  const windows: readonly { readonly id: "0-1" | "1-3" | "3-6" | "6-10"; readonly label: string }[] = [
    { id: "0-1", label: "0–1 J. Säugling" },
    { id: "1-3", label: "1–3 J. Kleinkind" },
    { id: "3-6", label: "3–6 J. Kita" },
    { id: "6-10", label: "6–10 J. Grundschule" },
  ];
  const efRows = [
    { label: "Impulsbremse", val: ev.scene.efOrientation.impulseControl },
    { label: "Warten können", val: ev.scene.efOrientation.waiting },
    { label: "Perspektive", val: ev.scene.efOrientation.perspectiveTaking },
    { label: "Planen / Etappen", val: ev.scene.efOrientation.planning },
  ];

  const svg = `<svg class="lab-svg" viewBox="0 0 690 228" role="img" aria-label="Entwicklungsachse 0 bis 10 Jahre für ${esc(ev.scene.childLabel)} mit qualitativer Veranschaulichung zu Exekutiven Funktionen">
    <rect x="0" y="0" width="690" height="228" rx="12" class="svg-canvas"/>
    <text x="20" y="24" class="svg-small-strong">Aktives Entwicklungsfenster: ${esc(ev.scene.childLabel)} · ${esc(ev.scene.windowLabel)}</text>
    <rect x="492" y="8" width="178" height="22" rx="7" class="${ev.allOk ? "svg-ok-fill" : ev.unsafeChoice ? "svg-warn-fill" : "svg-highlight-row"}" opacity="${ev.allOk || ev.unsafeChoice ? "0.24" : "1"}"/>
    <text x="581" y="23" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${ev.allOk ? "✓ Passend eingeordnet" : ev.unsafeChoice ? "✕ Unsichere Reaktion" : state.chosenNeed !== "unselected" || state.chosenResponse !== "unselected" ? "○ Auswahl prüfen" : "○ Noch offen"}</text>
    ${windows
      .map((w, i) => {
        const x = 20 + i * 165;
        const active = w.id === ev.scene.window;
        return `<rect x="${x}" y="34" width="155" height="30" rx="8" class="${active ? "svg-accent-soft" : "svg-card"}" stroke-width="${active ? "2.4" : "1.2"}"/>
          <text x="${x + 77.5}" y="53" text-anchor="middle" class="${active ? "svg-small-strong" : "svg-sub-tiny"}">${esc(w.label)}</text>`;
      })
      .join("")}
    <text x="20" y="88" class="svg-sub-tiny">Eigene qualitative Veranschaulichung (orientiert an Diamond 2013 — keine Messwerte, kein Kind-Score)</text>
    ${efRows
      .map((row, idx) => {
        const y = 100 + idx * 28;
        const barW = Math.round((row.val / 100) * 430);
        return `<text x="20" y="${y + 13}" class="svg-tiny">${esc(row.label)}</text>
          <rect x="165" y="${y + 2}" width="430" height="14" rx="7" class="svg-track"/>
          <rect x="165" y="${y + 2}" width="${barW}" height="14" rx="7" class="svg-viz-active"/>
          <text x="608" y="${y + 13}" class="svg-sub-tiny">${row.val <= 25 ? "sehr früh" : row.val <= 55 ? "im Aufbau" : "reift weiter"}</text>`;
      })
      .join("")}
  </svg>`;

  return `<section class="panel lab-panel" data-lab="dev-compass" aria-labelledby="lab-dev-title">
    <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("lab", 14)} HAUPTLABOR 1A · PRÜFSTAND</span></div>
    <h2 id="lab-dev-title">Alters- &amp; Bedürfnis-Kompass (0–10 Jahre)</h2>
    <p class="small">Wähle eine fiktive Alltagsszene aus der Nachbarschaft (Mika, Noah, Lina), ordne das Kernbedürfnis und eine realistische Eltern-Reaktion zu und prüfe den Erwartungs-Realitätscheck.</p>
    ${svg}
    <div class="lab-label-card" style="margin:12px 0">
      <div class="lab-label-head">
        <strong>${esc(ev.scene.childLabel)} — ${esc(ev.scene.title)}</strong>
        <small>${esc(ev.scene.windowLabel)}</small>
      </div>
      <p style="margin:0">${esc(ev.scene.situation)}</p>
      ${
        ev.scene.screenAnchor
          ? `<p class="small" style="margin:8px 0 0"><strong>Medien-Leitplanke:</strong> ${esc(ev.scene.screenAnchor)}</p>`
          : ""
      }
    </div>
    <div class="lab-controls">
      <label class="lab-span-full">Fiktive Alltagsszene wählen
        <select data-dc="sceneId">${DEV_SCENES.map(
          (s) =>
            `<option value="${s.id}" ${s.id === state.sceneId ? "selected" : ""}>${esc(s.childLabel)}: ${esc(s.title)}</option>`,
        ).join("")}</select>
      </label>
      <label>1. Zugrunde liegendes Entwicklungsbedürfnis
        <select data-dc="chosenNeed">
          <option value="unselected" ${state.chosenNeed === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${CORE_NEEDS.map(
            (n) =>
              `<option value="${n.id}" ${n.id === state.chosenNeed ? "selected" : ""}>${esc(n.label)}</option>`,
          ).join("")}
        </select>
      </label>
      <label>2. Hilfreiche Eltern-Reaktion
        <select data-dc="chosenResponse">
          <option value="unselected" ${state.chosenResponse === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${PARENT_RESPONSES.map(
            (r) =>
              `<option value="${r.id}" ${r.id === state.chosenResponse ? "selected" : ""}>${esc(r.label)}</option>`,
          ).join("")}
        </select>
      </label>
      <label class="lab-toggle">
        <input type="checkbox" data-dc="showRealityCheck" ${state.showRealityCheck ? "checked" : ""}/>
        <span>Erwartungs-Realitätscheck (typische Fehldeutung vs. Entwicklungsstand) einblenden</span>
      </label>
    </div>
    ${
      state.showRealityCheck
        ? `<div class="lab-decisive">
            <strong>Typische Fehldeutung:</strong> ${esc(ev.scene.commonMisconception)}<br/>
            <strong>Entwicklungsrealität:</strong> ${esc(ev.scene.developmentalReality)}
          </div>`
        : ""
    }
    ${
      ev.allOk
        ? `<div class="lab-ok" role="status">✓ ${esc(ev.summary)}</div>`
        : ev.unsafeChoice
          ? `<ul class="lab-issues" role="status">${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
          : `<div class="lab-caution" role="status"><strong>${esc(ev.summary)}</strong><ul>${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`
    }
    ${goalsHtml(trackedGoals)}
  </section>`;
}

function buildSleepSidsSvg(state: SleepSidsState, ev: SleepSidsEvaluation): string {
  const p = ev.profile;

  const tempToX = (t: number) => 20 + Math.round(((Math.max(14, Math.min(26, t)) - 14) / 12) * 280);
  const safeTempLeft = tempToX(16);
  const safeTempRight = tempToX(p.isInfant ? 18 : 20);
  const curTempX = tempToX(state.roomTempC);

  const hToX = (h: number) => 360 + Math.round(((Math.max(7, Math.min(17, h)) - 7) / 10) * 290);
  const aasmLeft = hToX(p.aasmMinH);
  const aasmRight = hToX(p.aasmMaxH);
  const curSleepX = hToX(state.plannedSleepHours);

  const postureSafe = !p.isInfant || state.initialPlacement === "supine";
  const bedClear =
    !p.isInfant || (state.bedding === "sleep-sack-clear" && state.rollResponse !== "add-wedges-to-block");
  const placeSafe = !p.isInfant || state.sleepPlace === "own-crib-parent-room";
  const placeDanger =
    p.isInfant && (state.sleepPlace === "sofa-armchair" || state.sleepPlace === "parent-bed-risk");

  return `<svg class="lab-svg" viewBox="0 0 690 236" role="img" aria-label="Live-Prüfstand Schlaf und SIDS-Schutz für ${esc(p.label)}">
    <rect x="0" y="0" width="690" height="236" rx="12" class="svg-canvas"/>
    <text x="20" y="24" class="svg-small-strong">Schlafumgebung &amp; AASM-Check: ${esc(p.label)}</text>

    <rect x="20" y="36" width="315" height="92" rx="10" class="svg-card"/>
    <text x="34" y="56" class="svg-tiny">${p.isInfant ? "Babybett-Status (1. Lebensjahr)" : "Abend- &amp; Raumstatus (1–10 Jahre)"}</text>
    ${
      p.isInfant
        ? `<rect x="34" y="66" width="90" height="24" rx="6" class="${postureSafe ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.25"/>
           <text x="79" y="82" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${state.initialPlacement === "supine" ? "✓ Rücken" : state.initialPlacement === "side" ? "✕ Seite" : "✕ Bauch"}</text>
           <rect x="132" y="66" width="90" height="24" rx="6" class="${bedClear ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.25"/>
           <text x="177" y="82" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${bedClear ? "✓ Bett frei" : "✕ Gegenstand"}</text>
           <rect x="230" y="66" width="92" height="24" rx="6" class="${!state.wearingHat && state.smokeFree ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.25"/>
           <text x="276" y="82" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${!state.wearingHat && state.smokeFree ? "✓ Kopf/Rauch" : "✕ Wärme/Rauch"}</text>
           <text x="34" y="114" class="svg-sub-tiny">${placeDanger ? "✕ Tabu-Schlafplatz (Sofa / Risiko-Elternbett)" : placeSafe ? "✓ Eigenes Bett im Elternzimmer" : "⚠ Elternbett: erhöhtes Risiko — eigenes Bett sicherer"}</text>`
        : `<rect x="34" y="66" width="136" height="24" rx="6" class="${state.smokeFree ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.25"/>
           <text x="102" y="82" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${state.smokeFree ? "✓ Rauchfrei" : "✕ Passivrauch"}</text>
           <rect x="180" y="66" width="142" height="24" rx="6" class="${state.eveningRoutine === "calm-screenfree-3-step" ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.25"/>
           <text x="251" y="82" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${state.eveningRoutine === "calm-screenfree-3-step" ? "✓ 3-Schritte-Ritual" : "✕ Routine gestört"}</text>
           <text x="34" y="114" class="svg-sub-tiny">Ab 1 Jahr: AASM-Spanne &amp; bildschirmfreier Abend im Fokus</text>`
    }

    <rect x="355" y="36" width="315" height="92" rx="10" class="svg-card"/>
    <text x="370" y="56" class="svg-tiny">Gesamt-Prüfergebnis (aktueller Stand)</text>
    <rect x="370" y="66" width="285" height="32" rx="8" class="${ev.statusLevel === "ok" ? "svg-ok-fill" : ev.statusLevel === "hazard" ? "svg-warn-fill" : "svg-highlight-row"}" opacity="${ev.statusLevel === "caution" ? "1" : "0.24"}"/>
    <text x="512" y="86" text-anchor="middle" class="svg-small-strong">${ev.statusLevel === "ok" ? "✓ Alle Schutzregeln eingehalten" : ev.statusLevel === "hazard" ? `✕ ${ev.hazards.length === 1 ? "1 Sicherheitsrisiko aktiv" : `${ev.hazards.length} Sicherheitsrisiken aktiv`}` : `⚠ ${ev.cautions.length} wichtiger Hinweis${ev.cautions.length === 1 ? "" : "e"}`}</text>
    <text x="370" y="116" class="svg-sub-tiny">${esc(p.aasmBandLabel)}</text>

    <text x="20" y="156" class="svg-tiny">Raumtemperatur: ${state.roomTempC} °C (${p.isInfant ? "BIÖG-Richtwert 18 °C" : "Ziel 16–20 °C"})</text>
    <rect x="20" y="168" width="280" height="14" rx="7" class="svg-track"/>
    <rect x="${safeTempLeft}" y="166" width="${Math.max(12, safeTempRight - safeTempLeft)}" height="18" rx="6" class="svg-ok-fill" opacity="0.45"/>
    <circle cx="${curTempX}" cy="175" r="8" class="${ev.tempInSafeRange ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <text x="20" y="204" class="svg-sub-tiny">14 °C</text>
    <text x="160" y="204" text-anchor="middle" class="svg-sub-tiny">${p.isInfant ? "kühler Bereich (18 °C)" : "Zielbereich"}</text>
    <text x="300" y="204" text-anchor="end" class="svg-sub-tiny">26 °C</text>

    <text x="360" y="156" class="svg-tiny">Geplante Schlafdauer: ${fmt(state.plannedSleepHours, 1)} h (AASM ${p.aasmMinH}–${p.aasmMaxH} h)</text>
    <rect x="360" y="168" width="290" height="14" rx="7" class="svg-track"/>
    <rect x="${aasmLeft}" y="166" width="${Math.max(16, aasmRight - aasmLeft)}" height="18" rx="6" class="svg-ok-fill" opacity="0.45"/>
    <circle cx="${curSleepX}" cy="175" r="8" class="${ev.sleepInAasmRange ? "svg-ok-fill" : "svg-warn-fill"}"/>
    <text x="360" y="204" class="svg-sub-tiny">7 h</text>
    <text x="505" y="204" text-anchor="middle" class="svg-sub-tiny">AASM-Spanne</text>
    <text x="650" y="204" text-anchor="end" class="svg-sub-tiny">17 h</text>
  </svg>`;
}

function buildSleepSidsStatus(ev: SleepSidsEvaluation): string {
  if (ev.statusLevel === "ok") {
    return `<div class="lab-ok" role="status">${esc(ev.statusText)}</div>`;
  }
  if (ev.statusLevel === "hazard") {
    return `<div class="lab-issues" role="status"><strong>${esc(ev.statusText)}</strong><ul>${[...ev.hazards, ...ev.cautions].map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`;
  }
  return `<div class="lab-caution" role="status"><strong>${esc(ev.statusText)}</strong><ul>${ev.cautions.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`;
}

function renderSleepSidsLab(state: SleepSidsState, reachedSet: Set<string>): string {
  const ev = evaluateSleepSids(state);
  const trackedGoals = recordReachedGoals(ev.goals, reachedSet);
  const p = ev.profile;

  return `<section class="panel lab-panel" data-lab="sleep-sids" aria-labelledby="lab-sleep-title">
    <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("lab", 14)} HAUPTLABOR 1B · SICHERHEITS-PRÜFSTAND</span></div>
    <h2 id="lab-sleep-title">Schlaf- &amp; SIDS-Sicherheits-Prüfstand (0–10 Jahre)</h2>
    <p class="small">${esc(p.developmentalHint)}</p>
    <div data-ss-live="svg">${buildSleepSidsSvg(state, ev)}</div>
    <div class="lab-controls">
      <label class="lab-span-full">Altersprofil wählen (fiktive Beispiele)
        <select data-ss="ageProfileId">${SLEEP_AGE_PROFILES.map(
          (prof) =>
            `<option value="${prof.id}" ${prof.id === state.ageProfileId ? "selected" : ""}>${esc(prof.label)}</option>`,
        ).join("")}</select>
      </label>
      ${
        p.isInfant
          ? `<label>Einschlaf-Ablage (immer getrennt vom Drehen!)
              <select data-ss="initialPlacement">
                <option value="supine" ${state.initialPlacement === "supine" ? "selected" : ""}>Rückenlage (immer zum Einschlafen)</option>
                <option value="side" ${state.initialPlacement === "side" ? "selected" : ""}>Seitenlage</option>
                <option value="prone" ${state.initialPlacement === "prone" ? "selected" : ""}>Bauchlage</option>
              </select>
            </label>
            <label>Reaktion bei selbstständigem Drehen im Schlaf
              <select data-ss="rollResponse">
                <option value="leave-if-rolls-both-ways" ${state.rollResponse === "leave-if-rolls-both-ways" ? "selected" : ""}>Vor sicherem Drehen sanft zurückdrehen; erst nach sicherem Drehen in beide Richtungen belassen</option>
                <option value="flip-back-every-minute" ${state.rollResponse === "flip-back-every-minute" ? "selected" : ""}>Auch nach sicherem Drehen ständig wecken &amp; zurückdrehen</option>
                <option value="add-wedges-to-block" ${state.rollResponse === "add-wedges-to-block" ? "selected" : ""}>Mit Keilen, Rollen oder Kissen gegen Drehen fixieren</option>
              </select>
            </label>
            <label>Schlafplatz (Familienbett-Ausschlussregeln)
              <select data-ss="sleepPlace">
                <option value="own-crib-parent-room" ${state.sleepPlace === "own-crib-parent-room" ? "selected" : ""}>Eigenes Babybett / Beistellbett im Elternschlafzimmer</option>
                <option value="parent-bed-no-risk" ${state.sleepPlace === "parent-bed-no-risk" ? "selected" : ""}>Elternbett (ohne Rauch, Alkohol, Drogen, Medikamente)</option>
                <option value="parent-bed-risk" ${state.sleepPlace === "parent-bed-risk" ? "selected" : ""}>Elternbett bei Rauchen, Alkohol, Medikamenten oder Übermüdung</option>
                <option value="sofa-armchair" ${state.sleepPlace === "sofa-armchair" ? "selected" : ""}>Gemeinsam auf Sofa, Sessel oder Wasserbett einschlafen</option>
              </select>
            </label>
            <label>Bettinhalt &amp; Zudecken
              <select data-ss="bedding">
                <option value="sleep-sack-clear" ${state.bedding === "sleep-sack-clear" ? "selected" : ""}>Passender Babyschlafsack, Bett frei von Kissen &amp; Nestchen</option>
                <option value="loose-blanket-pillow" ${state.bedding === "loose-blanket-pillow" ? "selected" : ""}>Lose Kinderdecke und flaches Kissen</option>
                <option value="bumper-plush" ${state.bedding === "bumper-plush" ? "selected" : ""}>Bettumrandung (Nestchen) und große Kuscheltiere</option>
              </select>
            </label>`
          : ""
      }
      <label>Raumtemperatur: <strong data-ss-live="temp-val">${state.roomTempC} °C</strong>
        <input type="range" min="14" max="26" step="1" value="${state.roomTempC}" style="--control-value:${state.roomTempC};--attr-min:14;--attr-max:26" data-ss="roomTempC"/>
      </label>
      <label>Geplante Schlafdauer (24 h): <strong data-ss-live="sleep-val">${fmt(state.plannedSleepHours, 1)} h</strong>
        <input type="range" min="7" max="17" step="0.5" value="${state.plannedSleepHours}" style="--control-value:${state.plannedSleepHours};--attr-min:7;--attr-max:17" data-ss="plannedSleepHours"/>
      </label>
      <label class="lab-span-full">Abendroutine
        <select data-ss="eveningRoutine">
          <option value="calm-screenfree-3-step" ${state.eveningRoutine === "calm-screenfree-3-step" ? "selected" : ""}>Ruhige 3-Schritte-Routine ohne Bildschirm (≥ 60 Min. vorher aus)</option>
          <option value="chaotic-late" ${state.eveningRoutine === "chaotic-late" ? "selected" : ""}>Stark wechselnde Zeiten ohne festes Ritual</option>
          <option value="screens-till-bed" ${state.eveningRoutine === "screens-till-bed" ? "selected" : ""}>Videos / Tablet bis kurz vor dem Einschlafen</option>
        </select>
      </label>
      ${
        p.isInfant
          ? `<label class="lab-toggle">
              <input type="checkbox" data-ss="wearingHat" ${state.wearingHat ? "checked" : ""}/>
              <span>Baby trägt im Bett ein Mützchen zum Warmhalten</span>
            </label>
            <label class="lab-toggle">
              <input type="checkbox" data-ss="pacifierOffered" ${state.pacifierOffered ? "checked" : ""}/>
              <span>Optional: Schnuller zum Einschlafen angeboten (nach etabliertem Stillen)</span>
            </label>`
          : ""
      }
      <label class="lab-toggle">
        <input type="checkbox" data-ss="smokeFree" ${state.smokeFree ? "checked" : ""}/>
        <span>Wohnung und Schlafumgebung sind vollständig rauchfrei</span>
      </label>
    </div>
    <div data-ss-live="status">${buildSleepSidsStatus(ev)}</div>
    <div data-ss-live="goals">${goalsHtml(trackedGoals)}</div>
  </section>`;
}

function renderPlayLeisureLab(state: PlayLeisureState, reachedSet: Set<string>): string {
  const ev = evaluatePlayLeisure(state);
  const trackedGoals = recordReachedGoals(ev.goals, reachedSet);
  const age = ev.age;

  const bar1Max = age.isInfant ? 60 : 220;
  const bar1Val = age.isInfant ? ev.tummyTimeMin : ev.totalMovementMin;
  const bar1Target = age.isInfant
    ? (age.whoTummyTimeMin ?? 30)
    : (age.biogTotalMin ?? age.whoTotalMin ?? 180);
  const bar1TargetSource = age.isInfant
    ? "WHO ≥ 30 Min."
    : age.biogTotalMin !== null && age.whoTotalMin !== null
      ? `BIÖG/WHO ≥ ${bar1Target} Min.`
      : age.whoTotalMin !== null
        ? `WHO ≥ ${bar1Target} Min.`
        : `BIÖG ≥ ${bar1Target} Min.`;
  const bar1W = Math.min(410, Math.round((bar1Val / bar1Max) * 410));
  const bar1TargetX = 185 + Math.min(410, Math.round((bar1Target / bar1Max) * 410));

  const mvpaMax = 100;
  const mvpaW = Math.min(410, Math.round((ev.mvpaMin / mvpaMax) * 410));
  const whoMvpaX = age.whoMvpaMin > 0 ? 185 + Math.round((age.whoMvpaMin / mvpaMax) * 410) : null;
  const biogMvpaX = age.biogMvpaMin > 0 ? 185 + Math.round((age.biogMvpaMin / mvpaMax) * 410) : null;

  const svg = `<svg class="lab-svg" viewBox="0 0 690 226" role="img" aria-label="Vereinfachtes Modell für ${esc(age.label)}: ${age.isInfant ? `Wache Bauchlage ${ev.tummyTimeMin} Min.` : `Gesamtbewegung ${ev.totalMovementMin} Min., MVPA ${ev.mvpaMin} Min.`}, Kosten ${ev.costEuro} Euro">
    <rect x="0" y="0" width="690" height="226" rx="12" class="svg-canvas"/>
    <text x="20" y="22" class="svg-small-strong">${esc(age.label)} · ${age.isInfant ? "Wache Bauchlage (WHO)" : "Gesamtbewegung &amp; Intensität (MVPA)"}</text>
    <text x="20" y="38" class="svg-sub-tiny">Vereinfachte Modellannahmen zur Veranschaulichung (keine festen Messwerte)</text>

    <text x="20" y="72" class="svg-tiny">${age.isInfant ? "Wache Bauchlage" : "Gesamtbewegung"}</text>
    <rect x="185" y="58" width="410" height="20" rx="10" class="svg-track"/>
    <rect x="185" y="58" width="${bar1W}" height="20" rx="10" class="${(age.isInfant ? ev.whoTotalOrTummyMet : ev.biogMet && ev.whoTotalOrTummyMet) ? "svg-ok-fill" : "svg-viz-active"}"/>
    <line x1="${bar1TargetX}" y1="51" x2="${bar1TargetX}" y2="86" class="svg-mean-line"/>
    <text x="606" y="72" class="svg-small-strong">${bar1Val} Min.</text>
    <text x="${bar1TargetX}" y="100" text-anchor="middle" class="svg-sub-tiny">${esc(bar1TargetSource)}</text>

    <text x="20" y="136" class="svg-tiny">Intensiv (MVPA)</text>
    <rect x="185" y="122" width="410" height="20" rx="10" class="svg-track"/>
    <rect x="185" y="122" width="${mvpaW}" height="20" rx="10" class="${ev.whoMvpaMet ? "svg-ok-fill" : "svg-warn-fill"}"/>
    ${whoMvpaX ? `<line x1="${whoMvpaX}" y1="115" x2="${whoMvpaX}" y2="150" class="svg-mean-line"/>` : ""}
    ${biogMvpaX ? `<line x1="${biogMvpaX}" y1="115" x2="${biogMvpaX}" y2="150" stroke="var(--viz-b)" stroke-width="2" stroke-dasharray="4 3"/>` : ""}
    <text x="606" y="136" class="svg-small-strong">${age.isInfant ? "entfällt" : `${ev.mvpaMin} Min.`}</text>
    <text x="185" y="164" class="svg-sub-tiny">${age.isInfant ? "WHO nennt für < 1 J. kein MVPA-Ziel; BIÖG rät zu freier Bodenzeit ohne feste Minutenzahl." : age.whoMvpaMin > 0 ? `WHO MVPA ≥ ${age.whoMvpaMin} Min.${age.biogMvpaMin > 0 ? ` · BIÖG anstrengend ≥ ${age.biogMvpaMin} Min.` : ""}` : "WHO (1–2 J.): ≥ 180 Min. gesamt ohne eigene MVPA-Grenze · BIÖG (0–3 J.): so viel wie möglich."}</text>

    <rect x="20" y="182" width="205" height="30" rx="8" class="${ev.costEuro === 0 ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="122" y="201" text-anchor="middle" class="svg-small-strong">Budget: ${ev.costEuro} €</text>

    <rect x="242" y="182" width="205" height="30" rx="8" class="${ev.overstimulation === "niedrig" ? "svg-ok-fill" : ev.overstimulation === "hoch" ? "svg-warn-fill" : "svg-highlight-row"}" opacity="${ev.overstimulation === "mittel" ? "1" : "0.22"}"/>
    <text x="344" y="201" text-anchor="middle" class="svg-small-strong">Reizlast: ${ev.overstimulation}</text>

    <rect x="464" y="182" width="206" height="30" rx="8" class="${ev.guidelinesMet ? "svg-ok-fill" : "svg-warn-fill"}" opacity="0.22"/>
    <text x="567" y="201" text-anchor="middle" class="svg-small-strong">${ev.guidelinesMet ? "✓ Richtwerte erfüllt" : "○ Richtwert noch offen"}</text>
  </svg>`;

  return `<section class="panel lab-panel" data-lab="play-leisure" aria-labelledby="lab-play-title">
    <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("lab", 14)} HAUPTLABOR 3 · FREIZEIT-BAUKASTEN</span></div>
    <h2 id="lab-play-title">0-€-Spiel-, Bewegungs- &amp; Freizeit-Baukasten</h2>
    <p class="small">${esc(age.summaryRule)}</p>
    ${svg}
    <div class="lab-controls">
      <label>Exaktes Kindesalter
        <select data-pl="ageKey">${PLAY_AGE_SPECS.map(
          (a) => `<option value="${a.key}" ${a.key === state.ageKey ? "selected" : ""}>${esc(a.label)}</option>`,
        ).join("")}</select>
      </label>
      <label>Wochenend-Ansatz
        <select data-pl="planMode">
          <option value="commercial-event" ${state.planMode === "commercial-event" ? "selected" : ""}>Gekauftes Konsum-Event (Beispiel ~55–65 €)</option>
          <option value="zero-euro-mix" ${state.planMode === "zero-euro-mix" ? "selected" : ""}>0-€-Spiel-, Natur- &amp; Familien-Mix</option>
        </select>
      </label>
      <label>Wetter &amp; Ort
        <select data-pl="weather">
          <option value="dry-outdoor" ${state.weather === "dry-outdoor" ? "selected" : ""}>Draußen (trocken)</option>
          <option value="rain" ${state.weather === "rain" ? "selected" : ""}>Regenwetter (Matschhose / gemischt)</option>
          <option value="indoor" ${state.weather === "indoor" ? "selected" : ""}>Drinnen (Wohnung / Bibliothek)</option>
        </select>
      </label>
      <label>Sozialform
        <select data-pl="socialMode">
          <option value="one-family" ${state.socialMode === "one-family" ? "selected" : ""}>Eine Familie allein</option>
          <option value="multi-family" ${state.socialMode === "multi-family" ? "selected" : ""}>Mehrere Familien zusammen (Alex/Sam &amp; Kim)</option>
        </select>
      </label>
      <label class="lab-span-full">Aktuelle Eltern-Energie
        <select data-pl="parentEnergy">
          <option value="low" ${state.parentEnergy === "low" ? "selected" : ""}>Niedrig / erschöpft nach Arbeitswoche</option>
          <option value="medium" ${state.parentEnergy === "medium" ? "selected" : ""}>Mittel</option>
          <option value="high" ${state.parentEnergy === "high" ? "selected" : ""}>Hoch / ausgeruht</option>
        </select>
      </label>
      ${
        state.planMode === "zero-euro-mix"
          ? `<label class="lab-toggle">
              <input type="checkbox" data-pl-block="movementNature" ${state.blocks.movementNature ? "checked" : ""}/>
              <span>Bewegung &amp; Natur (Spielplatz, Wald, Pfützen, Parcours oder wache Bauchlage) — 0 €</span>
            </label>
            <label class="lab-toggle">
              <input type="checkbox" data-pl-block="coopGame" ${state.blocks.coopGame ? "checked" : ""}/>
              <span>Kooperations- &amp; Regelspiel (Schatzsuche, Team-Staffel, gemeinsames Spiel) — 0 €</span>
            </label>
            <label class="lab-toggle">
              <input type="checkbox" data-pl-block="building" ${state.blocks.building ? "checked" : ""}/>
              <span>Bauen &amp; Konstruieren (Kartons, Bauklötze, Natur-Brücke, Deckenburg) — 0 €</span>
            </label>
            <label class="lab-toggle">
              <input type="checkbox" data-pl-block="roleplay" ${state.blocks.roleplay ? "checked" : ""}/>
              <span>Rollenspiel &amp; Alltag (Bäckerei, Tierklinik, gemeinsames Kochen/Helfen) — 0 €</span>
            </label>
            <label class="lab-toggle">
              <input type="checkbox" data-pl-block="dialogicReading" ${state.blocks.dialogicReading ? "checked" : ""}/>
              <span>Dialogisches Vorlesen &amp; Bibliothek (ruhiger 15-Min.-Anker) — 0 €</span>
            </label>`
          : ""
      }
    </div>
    ${
      ev.warnings.length > 0
        ? `<div class="lab-caution" role="status"><ul>${ev.warnings.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`
        : `<div class="lab-ok" role="status">✓ Starker 0-€-Tag für ${esc(age.childName)}: Altersgenaue Richtwerte von BIÖG &amp; WHO sind im Modell erfüllt.${ev.tips.length > 0 ? ` ${esc(ev.tips.join(" "))}` : ""}</div>`
    }
    <div class="idea-grid">${ev.ideas
      .map(
        (idea) => `<div class="lab-label-card">
          <div class="lab-label-head">
            <small>${esc(idea.form)}</small>
            <strong>${esc(idea.title)}</strong>
          </div>
          <p class="small" style="margin:0">${esc(idea.description)}</p>
          ${idea.safetyHint ? `<p class="small" style="margin:6px 0 0;color:var(--warn)"><strong>Hinweis:</strong> ${esc(idea.safetyHint)}</p>` : ""}
        </div>`,
      )
      .join("")}</div>
    ${goalsHtml(trackedGoals)}
  </section>`;
}

function renderConflictCoregulationLab(
  state: ConflictLabState,
  reachedSet: Set<string>,
): string {
  const ev = evaluateConflictLab(state);
  const trackedGoals = recordReachedGoals(ev.goals, reachedSet);

  const step1Done = state.immediateAction !== "unselected";
  const step2Done = state.aftercareStep !== "unselected";
  const statusPillLabel =
    ev.statusLevel === "ok"
      ? "✓ Tragfähige Co-Regulation"
      : ev.statusLevel === "hazard"
        ? "✕ Schutzgrenze verletzt"
        : step1Done || step2Done
          ? `○ ${Number(step1Done) + Number(step2Done)} / 2 gewählt`
          : "○ Noch offen";

  const svg = `<svg class="lab-svg" viewBox="0 0 690 226" role="img" aria-label="Qualitative Wirkungseinordnung für ${esc(ev.scene.childLabel)} im Alltagskonflikt- und Co-Regulations-Prüfstand">
    <rect x="0" y="0" width="690" height="226" rx="12" class="svg-canvas"/>
    <text x="20" y="24" class="svg-small-strong">${esc(ev.scene.childLabel)} · ${esc(ev.scene.timeHint)}</text>
    <rect x="478" y="8" width="192" height="24" rx="7" class="${ev.statusLevel === "ok" ? "svg-ok-fill" : ev.statusLevel === "hazard" ? "svg-warn-fill" : "svg-highlight-row"}" opacity="${ev.statusLevel === "caution" ? "1" : "0.24"}"/>
    <text x="574" y="24" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${statusPillLabel}</text>
    <text x="20" y="46" class="svg-sub-tiny">Eigene qualitative Einordnung (kein Eltern-Score, keine Messwerte — Fokus auf Schutz &amp; Beziehung)</text>
    ${ev.axes
      .map((axis, idx) => {
        const y = 64 + idx * 36;
        const barW = axis.level === "offen" ? 0 : Math.round((axis.barPercent / 100) * 350);
        const cls =
          axis.level === "stark"
            ? "svg-ok-fill"
            : axis.level === "verletzt"
              ? "svg-warn-fill"
              : "svg-viz-active";
        return `<text x="20" y="${y + 14}" class="svg-tiny">${esc(axis.label)}</text>
          <rect x="220" y="${y + 2}" width="350" height="16" rx="8" class="svg-track"/>
          ${barW > 0 ? `<rect x="220" y="${y + 2}" width="${barW}" height="16" rx="8" class="${cls}"/>` : ""}
          <text x="584" y="${y + 14}" class="svg-sub-tiny" font-weight="600">${esc(axis.level)}</text>`;
      })
      .join("")}
  </svg>`;

  return `<section class="panel lab-panel" data-lab="conflict-coregulation" aria-labelledby="lab-conflict-title">
    <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("lab", 14)} HAUPTLABOR 2 · CO-REGULATIONS-PRÜFSTAND</span></div>
    <h2 id="lab-conflict-title">Alltagskonflikt- &amp; Co-Regulations-Prüfstand</h2>
    <p class="small">Trainiere an 8 fiktiven Szenen (inkl. 2-Uhr-Nachtkrise am schreienden Baby) ruhige Co-Regulation, klare Grenzen und echte 24/7-Notfallwege — bewusst ohne künstlichen „Eltern-Score“.</p>
    ${svg}
    <div class="lab-label-card" style="margin:12px 0">
      <div class="lab-label-head">
        <strong>${esc(ev.scene.childLabel)} — ${esc(ev.scene.title)}</strong>
        <small>${esc(ev.scene.timeHint)}</small>
      </div>
      <p style="margin:0">${esc(ev.scene.situation)}</p>
    </div>
    <div class="lab-controls">
      <label class="lab-span-full">Fiktive Alltagsszene wählen
        <select data-cc="sceneId">${CONFLICT_SCENES.map(
          (s) =>
            `<option value="${s.id}" ${s.id === state.sceneId ? "selected" : ""}>${esc(s.childLabel)}: ${esc(s.title)}</option>`,
        ).join("")}</select>
      </label>
      <label class="lab-span-full">1. Unmittelbare Eltern-Reaktion
        <select data-cc="immediateAction">
          <option value="unselected" ${state.immediateAction === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${CONFLICT_ACTIONS.map(
            (a) =>
              `<option value="${a.id}" ${a.id === state.immediateAction ? "selected" : ""}>${esc(a.label)}</option>`,
          ).join("")}
        </select>
      </label>
      <label class="lab-span-full">2. Schritt danach (Nachbereitung &amp; Beziehung)
        <select data-cc="aftercareStep">
          <option value="unselected" ${state.aftercareStep === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${CONFLICT_AFTERCARE.map(
            (a) =>
              `<option value="${a.id}" ${a.id === state.aftercareStep ? "selected" : ""}>${esc(a.label)}</option>`,
          ).join("")}
        </select>
      </label>
    </div>
    ${
      ev.statusLevel === "ok"
        ? `<div class="lab-ok" role="status">${esc(ev.summary)}<p class="small" style="margin:6px 0 0"><strong>Schutz- &amp; Rechtsrahmen:</strong> ${esc(ev.scene.legalSafetyNote)}</p></div>`
        : ev.statusLevel === "hazard"
          ? `<div class="lab-issues" role="status"><strong>${esc(ev.summary)}</strong><ul>${ev.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`
          : `<div class="lab-caution" role="status"><strong>${esc(ev.summary)}</strong><ul>${ev.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`
    }
    ${goalsHtml(trackedGoals)}
  </section>`;
}

function renderChildSafetyLab(state: ChildSafetyState, reachedSet: Set<string>): string {
  const ev = evaluateChildSafety(state);
  const trackedGoals = recordReachedGoals(ev.goals, reachedSet);
  const domains: readonly { readonly id: "wasser" | "knopfzelle-gift" | "sturz-hitze" | "verkehr"; readonly label: string }[] = [
    { id: "wasser", label: "Wasser · BAG" },
    { id: "knopfzelle-gift", label: "Knopfzelle · BfR" },
    { id: "sturz-hitze", label: "Sturz & Hitze" },
    { id: "verkehr", label: "StVO §§ 21/21a" },
  ];

  const csStep1 = state.riskAssessment !== "unselected";
  const csStep2 = state.chosenAction !== "unselected";
  const csBanner =
    ev.statusLevel === "ok"
      ? "✓ Risiko &amp; Maßnahme sicher gelöst"
      : ev.statusLevel === "hazard"
        ? "✕ Gefährliche Wahl — Schwerunfall-Risiko nicht entschärft"
        : csStep1 && csStep2
          ? !ev.riskOk && !ev.actionOk
            ? "○ 2 / 2 gewählt — Risiko-Stufe &amp; Maßnahme prüfen"
            : !ev.riskOk
              ? "○ 2 / 2 gewählt — Risiko-Stufe prüfen"
              : "○ 2 / 2 gewählt — Maßnahme prüfen"
          : csStep1 || csStep2
            ? `○ 1 / 2 gewählt — ${csStep1 ? "Maßnahme wählen" : "Risiko einordnen"}`
            : "○ Risiko-Stufe und Schutzmaßnahme auswählen";

  const svg = `<svg class="lab-svg" viewBox="0 0 690 184" role="img" aria-label="Sicherheits-Prüfstand für ${esc(ev.scene.childLabel)} im Bereich ${esc(ev.scene.domainLabel)}">
    <rect x="0" y="0" width="690" height="184" rx="12" class="svg-canvas"/>
    <text x="20" y="24" class="svg-small-strong">Prüfbereich: ${esc(ev.scene.domainLabel)} · ${esc(ev.scene.childLabel)}</text>
    ${domains
      .map((d, i) => {
        const x = 20 + i * 165;
        const active = d.id === ev.scene.domain;
        return `<rect x="${x}" y="38" width="155" height="32" rx="8" class="${active ? "svg-accent-soft" : "svg-card"}" stroke-width="${active ? "2.4" : "1.2"}"/>
          <text x="${x + 77.5}" y="58" text-anchor="middle" class="${active ? "svg-small-strong" : "svg-sub-tiny"}">${esc(d.label)}</text>`;
      })
      .join("")}
    <rect x="20" y="86" width="650" height="44" rx="10" class="${ev.statusLevel === "ok" ? "svg-ok-fill" : ev.statusLevel === "hazard" ? "svg-warn-fill" : "svg-highlight-row"}" opacity="${ev.statusLevel === "caution" ? "1" : "0.24"}"/>
    <text x="345" y="113" text-anchor="middle" class="svg-small-strong">${csBanner}</text>
    <text x="20" y="156" class="svg-sub-tiny">Quellenanker dieser Szene: ${esc(ev.scene.sourceTag)} · Strenge Sicherheitsinvariante aktiv</text>
  </svg>`;

  return `<section class="panel lab-panel" data-lab="child-safety" aria-labelledby="lab-safety-title">
    <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("lab", 14)} HAUPTLABOR 4A · SICHERHEITS-PRÜFSTAND</span></div>
    <h2 id="lab-safety-title">Akuter Kinder- &amp; Haushaltssicherheits-Prüfstand (0–10 Jahre)</h2>
    <p class="small">Prüfe 10 realistische Alltagsszenen auf versteckte Lebensgefahren, vermeidbare Haushaltsrisiken sowie den Unterschied zwischen Gesetz (§ 21 StVO) und Empfehlung (§ 21a StVO).</p>
    ${svg}
    <div class="lab-label-card" style="margin:12px 0">
      <div class="lab-label-head">
        <strong>${esc(ev.scene.childLabel)} — ${esc(ev.scene.title)}</strong>
        <small>${esc(ev.scene.domainLabel)}</small>
      </div>
      <p style="margin:0">${esc(ev.scene.situation)}</p>
    </div>
    <div class="lab-controls">
      <label class="lab-span-full">Fiktive Alltagsszene wählen (10 Fälle)
        <select data-cs="sceneId">${CHILD_SAFETY_SCENES.map(
          (s) =>
            `<option value="${s.id}" ${s.id === state.sceneId ? "selected" : ""}>${esc(s.childLabel)}: ${esc(s.title)}</option>`,
        ).join("")}</select>
      </label>
      <label class="lab-span-full">1. Risiko- &amp; Rechtseinordnung
        <select data-cs="riskAssessment">
          <option value="unselected" ${state.riskAssessment === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${SAFETY_RISK_LEVELS.map(
            (r) =>
              `<option value="${r.id}" ${r.id === state.riskAssessment ? "selected" : ""}>${esc(r.label)}</option>`,
          ).join("")}
        </select>
      </label>
      <label class="lab-span-full">2. Konkrete Schutz- oder Notfallmaßnahme
        <select data-cs="chosenAction">
          <option value="unselected" ${state.chosenAction === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${SAFETY_ACTIONS.map(
            (a) =>
              `<option value="${a.id}" ${a.id === state.chosenAction ? "selected" : ""}>${esc(a.label)}</option>`,
          ).join("")}
        </select>
      </label>
    </div>
    ${
      ev.statusLevel === "ok"
        ? `<div class="lab-ok" role="status">${esc(ev.summary)}</div>`
        : ev.statusLevel === "hazard"
          ? `<div class="lab-issues" role="status"><strong>${esc(ev.summary)}</strong><ul>${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`
          : `<div class="lab-caution" role="status"><strong>${esc(ev.summary)}</strong><ul>${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`
    }
    ${goalsHtml(trackedGoals)}
  </section>`;
}

function renderMediaAwmfLab(state: MediaAwmfState, reachedSet: Set<string>): string {
  const ev = evaluateMediaAwmf(state);
  const trackedGoals = recordReachedGoals(ev.goals, reachedSet);
  const bands: readonly { readonly id: "0-3" | "3-6" | "6-9" | "9-12"; readonly title: string; readonly sub: string }[] = [
    { id: "0-3", title: "0–3 Jahre", sub: "0 Min. (kein TV)" },
    { id: "3-6", title: "3–6 Jahre", sub: "≤ 30 Min. einz. Tage" },
    { id: "6-9", title: "6–9 Jahre", sub: "≤ 30–45 Min. einz. T." },
    { id: "9-12", title: "9–12 Jahre", sub: "≤ 45–60 Min. täglich" },
  ];

  const maStep1 = state.verdict !== "unselected";
  const maStep2 = state.nextStep !== "unselected";
  const maBanner =
    ev.statusLevel === "ok"
      ? "✓ Leitliniengerecht &amp; altersklar eingeordnet"
      : ev.statusLevel === "hazard"
        ? "✕ Leitplanke verletzt (AWMF S2k / Sharenting)"
        : maStep1 && maStep2
          ? !ev.verdictOk && !ev.nextStepOk
            ? "○ 2 / 2 gewählt — Einordnung &amp; Schritt prüfen"
            : !ev.verdictOk
              ? "○ 2 / 2 gewählt — Einordnung prüfen"
              : "○ 2 / 2 gewählt — nächsten Schritt prüfen"
          : maStep1 || maStep2
            ? `○ 1 / 2 gewählt — ${maStep1 ? "nächsten Schritt wählen" : "Einordnung wählen"}`
            : "○ Einordnung und nächsten Schritt wählen";

  const svg = `<svg class="lab-svg" viewBox="0 0 690 198" role="img" aria-label="AWMF-S2k-Altersstufen-Leiste für ${esc(ev.scene.childLabel)}">
    <rect x="0" y="0" width="690" height="198" rx="12" class="svg-canvas"/>
    <text x="20" y="24" class="svg-small-strong">AWMF S2k 027-075 · Aktive Altersstufe: ${esc(ev.scene.childLabel)}</text>
    ${bands
      .map((b, i) => {
        const x = 20 + i * 165;
        const active = b.id === ev.scene.ageBand;
        return `<rect x="${x}" y="38" width="155" height="52" rx="8" class="${active ? "svg-accent-soft" : "svg-card"}" stroke-width="${active ? "2.4" : "1.2"}"/>
          <text x="${x + 77.5}" y="60" text-anchor="middle" class="${active ? "svg-small-strong" : "svg-tiny"}">${esc(b.title)}</text>
          <text x="${x + 77.5}" y="79" text-anchor="middle" class="svg-sub-tiny">${esc(b.sub)}</text>`;
      })
      .join("")}
    <rect x="20" y="106" width="650" height="42" rx="10" class="${ev.statusLevel === "ok" ? "svg-ok-fill" : ev.statusLevel === "hazard" ? "svg-warn-fill" : "svg-highlight-row"}" opacity="${ev.statusLevel === "caution" ? "1" : "0.24"}"/>
    <text x="345" y="132" text-anchor="middle" class="svg-small-strong">${maBanner}</text>
    <text x="20" y="174" class="svg-sub-tiny">Nie zur Beruhigung/beim Essen/1 Std. vor Schlaf · &lt; 9 J. keine eigene Spielkonsole &amp; kein freier Internetzugang</text>
  </svg>`;

  return `<section class="panel lab-panel" data-lab="media-awmf" aria-labelledby="lab-media-title">
    <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("lab", 14)} HAUPTLABOR 4B · MEDIEN-PRÜFSTAND</span></div>
    <h2 id="lab-media-title">AWMF-S2k-Medien- &amp; Bildschirmzeit-Prüfstand (0–10 Jahre)</h2>
    <p class="small">Prüfe 8 typische Alltagsszenen an der deutschen kinderärztlichen S2k-Leitlinie 027-075, dem Vorbildprinzip gegen Technoference und dem präventiven Sharenting-Schutz.</p>
    ${svg}
    <div class="lab-label-card" style="margin:12px 0">
      <div class="lab-label-head">
        <strong>${esc(ev.scene.childLabel)} — ${esc(ev.scene.title)}</strong>
        <small>Stufe ${esc(ev.scene.ageBand)} J.</small>
      </div>
      <p style="margin:0">${esc(ev.scene.situation)}</p>
    </div>
    <div class="lab-controls">
      <label class="lab-span-full">Fiktive Alltagsszene wählen (8 Fälle)
        <select data-ma="sceneId">${MEDIA_AWMF_SCENES.map(
          (s) =>
            `<option value="${s.id}" ${s.id === state.sceneId ? "selected" : ""}>${esc(s.childLabel)}: ${esc(s.title)}</option>`,
        ).join("")}</select>
      </label>
      <label class="lab-span-full">1. Einordnung nach AWMF S2k 027-075 / Technoference / Sharenting
        <select data-ma="verdict">
          <option value="unselected" ${state.verdict === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${MEDIA_VERDICTS.map(
            (v) =>
              `<option value="${v.id}" ${v.id === state.verdict ? "selected" : ""}>${esc(v.label)}</option>`,
          ).join("")}
        </select>
      </label>
      <label class="lab-span-full">2. Konkreter nächster Schritt im Familienalltag
        <select data-ma="nextStep">
          <option value="unselected" ${state.nextStep === "unselected" ? "selected" : ""}>Bitte wählen …</option>
          ${MEDIA_NEXT_STEPS.map(
            (s) =>
              `<option value="${s.id}" ${s.id === state.nextStep ? "selected" : ""}>${esc(s.label)}</option>`,
          ).join("")}
        </select>
      </label>
    </div>
    ${
      ev.statusLevel === "ok"
        ? `<div class="lab-ok" role="status">${esc(ev.summary)}</div>`
        : ev.statusLevel === "hazard"
          ? `<div class="lab-issues" role="status"><strong>${esc(ev.summary)}</strong><ul>${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`
          : `<div class="lab-caution" role="status"><strong>${esc(ev.summary)}</strong><ul>${ev.issues.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`
    }
    ${goalsHtml(trackedGoals)}
  </section>`;
}

export function labHtml(kind: LabKind, states: AllLabStates): string {
  switch (kind) {
    case "dev-compass":
      return renderDevCompassLab(states.devCompass, states.reachedGoals["dev-compass"]);
    case "sleep-sids":
      return renderSleepSidsLab(states.sleepSids, states.reachedGoals["sleep-sids"]);
    case "conflict-coregulation":
      return renderConflictCoregulationLab(
        states.conflictCoregulation,
        states.reachedGoals["conflict-coregulation"],
      );
    case "play-leisure":
      return renderPlayLeisureLab(states.playLeisure, states.reachedGoals["play-leisure"]);
    case "child-safety":
      return renderChildSafetyLab(states.childSafety, states.reachedGoals["child-safety"]);
    case "media-awmf":
      return renderMediaAwmfLab(states.mediaAwmf, states.reachedGoals["media-awmf"]);
  }
}

export function bindLab(kind: LabKind, root: HTMLElement, states: AllLabStates): void {
  const rerender = (focusSelector?: string) => {
    const panel = root.querySelector<HTMLElement>(`[data-lab="${kind}"]`);
    if (!panel) return;
    panel.outerHTML = labHtml(kind, states);
    bindLab(kind, root, states);
    if (focusSelector) {
      root.querySelector<HTMLElement>(`[data-lab="${kind}"] ${focusSelector}`)?.focus({
        preventScroll: true,
      });
    }
  };

  const panel = root.querySelector<HTMLElement>(`[data-lab="${kind}"]`);
  if (!panel) return;

  if (kind === "dev-compass") {
    panel.querySelectorAll<HTMLSelectElement>("[data-dc]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const key = sel.dataset.dc as "sceneId" | "chosenNeed" | "chosenResponse";
        if (key === "sceneId") {
          states.devCompass.sceneId = sel.value;
          states.devCompass.chosenNeed = "unselected";
          states.devCompass.chosenResponse = "unselected";
        } else if (key === "chosenNeed") {
          states.devCompass.chosenNeed = sel.value as DevCompassState["chosenNeed"];
        } else if (key === "chosenResponse") {
          states.devCompass.chosenResponse = sel.value as DevCompassState["chosenResponse"];
        }
        rerender(`[data-dc="${key}"]`);
      });
    });
    panel.querySelector<HTMLInputElement>('[data-dc="showRealityCheck"]')?.addEventListener("change", (e) => {
      states.devCompass.showRealityCheck = (e.target as HTMLInputElement).checked;
      rerender('[data-dc="showRealityCheck"]');
    });
  } else if (kind === "sleep-sids") {
    // Update live readouts, SVG, status and goals in place without replacing range slider nodes (preserves keyboard & drag focus!)
    const updateSleepLiveInPlace = () => {
      const ev = evaluateSleepSids(states.sleepSids);
      const trackedGoals = recordReachedGoals(ev.goals, states.reachedGoals["sleep-sids"]);
      const svgSlot = panel.querySelector<HTMLElement>('[data-ss-live="svg"]');
      if (svgSlot) svgSlot.innerHTML = buildSleepSidsSvg(states.sleepSids, ev);
      const tempVal = panel.querySelector<HTMLElement>('[data-ss-live="temp-val"]');
      if (tempVal) tempVal.textContent = `${states.sleepSids.roomTempC} °C`;
      const sleepVal = panel.querySelector<HTMLElement>('[data-ss-live="sleep-val"]');
      if (sleepVal) sleepVal.textContent = `${fmt(states.sleepSids.plannedSleepHours, 1)} h`;
      const statusSlot = panel.querySelector<HTMLElement>('[data-ss-live="status"]');
      if (statusSlot) statusSlot.innerHTML = buildSleepSidsStatus(ev);
      const goalsSlot = panel.querySelector<HTMLElement>('[data-ss-live="goals"]');
      if (goalsSlot) goalsSlot.innerHTML = goalsHtml(trackedGoals);
    };

    panel.querySelectorAll<HTMLSelectElement | HTMLInputElement>("[data-ss]").forEach((el) => {
      const key = el.dataset.ss as keyof SleepSidsState;
      if (el instanceof HTMLInputElement && el.type === "range") {
        el.addEventListener("input", () => {
          const val = Number(el.value);
          (states.sleepSids as unknown as Record<string, unknown>)[key] = val;
          el.style.setProperty("--control-value", String(val));
          updateSleepLiveInPlace();
        });
      } else {
        el.addEventListener("change", () => {
          if (el instanceof HTMLInputElement && el.type === "checkbox") {
            (states.sleepSids as unknown as Record<string, unknown>)[key] = el.checked;
            updateSleepLiveInPlace();
          } else {
            (states.sleepSids as unknown as Record<string, unknown>)[key] = el.value;
            if (key === "ageProfileId") {
              rerender('[data-ss="ageProfileId"]');
            } else {
              updateSleepLiveInPlace();
            }
          }
        });
      }
    });
  } else if (kind === "play-leisure") {
    panel.querySelectorAll<HTMLSelectElement>("[data-pl]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const key = sel.dataset.pl as keyof Omit<PlayLeisureState, "blocks">;
        (states.playLeisure as unknown as Record<string, unknown>)[key] = sel.value;
        rerender(`[data-pl="${key}"]`);
      });
    });
    panel.querySelectorAll<HTMLInputElement>("[data-pl-block]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const key = cb.dataset.plBlock as keyof PlayLeisureState["blocks"];
        states.playLeisure.blocks[key] = cb.checked;
        rerender(`[data-pl-block="${key}"]`);
      });
    });
  } else if (kind === "conflict-coregulation") {
    panel.querySelectorAll<HTMLSelectElement>("[data-cc]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const key = sel.dataset.cc as keyof ConflictLabState;
        if (key === "sceneId") {
          states.conflictCoregulation.sceneId = sel.value;
          states.conflictCoregulation.immediateAction = "unselected";
          states.conflictCoregulation.aftercareStep = "unselected";
        } else {
          (states.conflictCoregulation as unknown as Record<string, unknown>)[key] = sel.value;
        }
        rerender(`[data-cc="${key}"]`);
      });
    });
  } else if (kind === "child-safety") {
    panel.querySelectorAll<HTMLSelectElement>("[data-cs]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const key = sel.dataset.cs as keyof ChildSafetyState;
        if (key === "sceneId") {
          states.childSafety.sceneId = sel.value;
          states.childSafety.riskAssessment = "unselected";
          states.childSafety.chosenAction = "unselected";
        } else {
          (states.childSafety as unknown as Record<string, unknown>)[key] = sel.value;
        }
        rerender(`[data-cs="${key}"]`);
      });
    });
  } else if (kind === "media-awmf") {
    panel.querySelectorAll<HTMLSelectElement>("[data-ma]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const key = sel.dataset.ma as keyof MediaAwmfState;
        if (key === "sceneId") {
          states.mediaAwmf.sceneId = sel.value;
          states.mediaAwmf.verdict = "unselected";
          states.mediaAwmf.nextStep = "unselected";
        } else {
          (states.mediaAwmf as unknown as Record<string, unknown>)[key] = sel.value;
        }
        rerender(`[data-ma="${key}"]`);
      });
    });
  }
}
