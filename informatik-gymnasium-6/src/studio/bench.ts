// The interactive workbench shared by step 3 (Werkstatt) and step 5 (Zeigen).
// Renders crisp 800×440 studio LabViews, compact controls (with tabbed editors
// for 6-case sorting labs), live readouts, lab actions, and mouse/touch/keyboard
// dragging for direct SVG grips.
import { fmt, fmtUnit } from "../exercises/format";
import { applyAction, computeReadouts, withChanges } from "../lab/engine";
import type { HandleSpec, LabParam, LabValues, Lesson, ReadoutValues } from "../model/types";
import { esc } from "../practice";
import { narrow, rich } from "./rich";
import { labView } from "./scenes/labs";

export interface BenchOptions {
  lesson: Lesson;
  values: LabValues;
  read: (values: LabValues, readouts: ReadoutValues) => string;
  changed: (values: LabValues) => void;
}

const all = <T extends Element = HTMLElement>(
  root: ParentNode,
  selector: string,
): T[] => [...root.querySelectorAll<T>(selector)];

const isLong = (param: Extract<LabParam, { type: "range" }>): boolean =>
  (param.max - param.min) / param.step >= 35;

/** Concise labels for choice controls so every workshop stays well under 120 words. */
const SHORT_OPTIONS: Record<string, Record<string, string[]>> = {
  darstellungsformen: {
    situation: ["Schulweg", "Temperatur", "Werkraum", "Blüten-Bauplan"],
    form: ["Fließtext", "Skizze", "Diagramm", "Handzeichen", "Zeichnung"],
  },
  "punktnotation-objekt": {
    farbe: ["blau", "grün", "orange"],
  },
  "diagramm-vergleich": {
    modus: ["Objektdiagramm", "Klassendiagramm"],
    richtung: ["Dokument → Textfeld", "Textfeld → Dokument"],
    details: ["Nur Namen", "Mit Attributen"],
  },
  "vektor-pixel-lupe": {
    motiv: ["Grundrissplan", "Foto (See)"],
    typ: ["Pixelgrafik", "Vektorgrafik"],
  },
  "vektor-ebenen-gruppen": {
    ebeneText: ["Hinten (verdeckt)", "Vorne (sichtbar)"],
    gruppiert: ["Einzelobjekte", "Gruppiert"],
  },
  "textdokument-hierarchie": {
    ausrichtung: ["links", "zentriert", "Blocksatz"],
    zeilenabstand: ["1,0-fach", "1,5-fach"],
    zusatz: ["Nur Absätze", "+ BILD", "+ TABELLE"],
  },
  "multimedia-modus": {
    modus: ["Bearbeiten", "Vorführen"],
    audioAktiv: ["TEXT + BILD", "+ AUDIO"],
  },
  "inf6-praesentation-qualitaet": {
    contrast: ["Hellgrau/Weiß", "Neon/Rot", "Dunkel/Creme"],
    animMode: ["Wilde Effekte", "Ruhig einzeln"],
  },
  "inf6-baumstrukturen": {
    beispiel: ["Stammbaum", "Buchgliederung"],
    markierung: ["Keine", "Wurzel", "Innere", "Blätter", "Pfad"],
  },
  "inf6-dateisystem-oop": {
    darstellung: ["Dateibaum", "Objektdiagramm", "Klassendiagramm"],
    struktur: ["Flach", "Nach Fächern", "+ Unterordner"],
    rekursion: ["Aus", "Rekursion zeigen"],
  },
  "inf6-pfade-dateizugriff": {
    ziel: ["Hausaufgabe.odt", "Logo.svg", "Versuch.pdf", "Stundenplan.pdf"],
    pfadart: ["– wählen –", "Absolut (H:)", "Relativ (Klasse6)"],
    trenner: ["Backslash \\", "Schrägstrich /"],
  },
};

const SHORT_PARAM_LABELS: Record<string, Record<string, string>> = {
  darstellungsformen: { situation: "Situation", form: "Form" },
  "punktnotation-objekt": {
    posX: "x",
    posY: "y",
    breite: "Breite",
    farbe: "Farbe",
  },
  "diagramm-vergleich": {
    modus: "Diagramm",
    richtung: "Beziehung",
    details: "Inhalt",
  },
  "vektor-pixel-lupe": { motiv: "Beispiel", typ: "Grafikart", zoom: "Zoom" },
  "vektor-ebenen-gruppen": {
    xKreis: "Kreis x",
    yKreis: "Kreis y",
    ebeneText: "Ebene Textfeld",
    gruppiert: "Gruppe",
  },
  "textdokument-hierarchie": {
    einzug: "Einzug",
    schriftPt: "Schrift",
    ausrichtung: "Ausrichtung",
    zeilenabstand: "Abstand",
    zusatz: "Layout",
  },
  "multimedia-modus": { modus: "Modus", audioAktiv: "Medien" },
  "inf6-praesentation-qualitaet": {
    words: "Wörter",
    fontSize: "Schrift",
    contrast: "Kontrast",
    animMode: "Animation",
  },
  "inf6-baumstrukturen": {
    beispiel: "Baum",
    tiefe: "Tiefe",
    markierung: "Markierung",
  },
  "inf6-dateisystem-oop": {
    darstellung: "Ansicht",
    struktur: "Ordner",
    rekursion: "Enthält",
  },
  "inf6-pfade-dateizugriff": {
    ziel: "Datei",
    pfadart: "Pfadart",
    trenner: "Trenner",
    schritt: "Tiefe",
  },
};

const URH_OPTION_SHORT = ["Offen", "Eigenes Werk", "Freie Lizenz + Quelle", "Nicht erlaubt"];

function choiceLabels(kind: string, param: LabParam): string[] | null {
  if (param.type !== "choice") return null;
  const custom = SHORT_OPTIONS[kind]?.[param.key];
  if (custom && custom.length === param.options.length) return custom;
  return param.options.map((o) => o.label);
}

function paramLabel(kind: string, param: LabParam): string {
  if (param.type === "state") return "";
  return SHORT_PARAM_LABELS[kind]?.[param.key] ?? param.label;
}

function controlHtml(kind: string, param: LabParam): string {
  if (param.type === "state") return "";
  const { key } = param;
  const label = paramLabel(kind, param);
  const words = choiceLabels(kind, param);
  if (words && param.type === "choice") {
    return `<div class="mixer-line" role="group" aria-label="${esc(label)}"><span>${rich(label)}</span>${words
      .map(
        (word, i) =>
          `<button type="button" class="word" data-pick="${key}" data-value="${param.options[i].value}">${rich(word)}</button>`,
      )
      .join("")}</div>`;
  }
  if (param.type !== "range") return "";
  const shown = isLong(param)
    ? `<span class="exact"><input type="text" inputmode="numeric" autocomplete="off" data-exact="${key}" aria-label="${esc(label)} eintippen" size="6">${param.unit ? `<span>${esc(param.unit)}</span>` : ""}</span>`
    : `<output data-output="${key}" for="slide-${key}"></output>`;
  return `<div class="slider"><label for="slide-${key}">${narrow(label)}</label>${shown}<button type="button" class="nudge" data-nudge="${key}" data-by="-1" aria-label="${esc(label)}: weniger">−</button><input type="range" id="slide-${key}" data-slide="${key}" min="${param.min}" max="${param.max}" step="${param.step}"><button type="button" class="nudge" data-nudge="${key}" data-by="1" aria-label="${esc(label)}: mehr">+</button></div>`;
}

export function stepParam(
  param: LabParam,
  value: number,
  direction: number,
): number {
  if (param.type === "range") return value + direction * param.step;
  if (param.type === "state") return value;
  const last = param.options.length - 1;
  const index = param.options.findIndex((option) => option.value === value);
  return param.options[Math.min(last, Math.max(0, index + direction))].value;
}

const arrows: Record<string, [axis: "x" | "y", direction: number]> = {
  ArrowLeft: ["x", -1],
  ArrowRight: ["x", 1],
  ArrowDown: ["y", -1],
  ArrowUp: ["y", 1],
};

export function drawBench(body: HTMLElement, options: BenchOptions): void {
  const { lesson, read } = options;
  const { lab } = lesson;
  const view = labView(lab.kind);
  const handles: Record<string, HandleSpec> = view.handles ?? {};
  const params = lab.params.filter((p) => p.type !== "state");
  let values: LabValues = { ...options.values };
  const isCaseLab = lab.kind === "inf6-urheberrecht-quellen";
  let activeIndex = 0;

  const actionsHtml = lab.actions?.length
    ? `<div class="lab-actions">${lab.actions.map((a) => `<button type="button" class="button secondary" data-action="${esc(a.id)}">${esc(a.label)}</button>`).join("")}</div>`
    : "";

  body.innerHTML = `<div class="stage-grid bench"><div class="frame" id="model"></div><div class="controls"><p class="readout" id="readout"></p><div class="control-list" id="controls"></div>${actionsHtml}</div></div>`;
  const frame = body.querySelector("#model") as HTMLElement;
  const readout = body.querySelector("#readout") as HTMLElement;
  const controls = body.querySelector("#controls") as HTMLElement;

  const draw = (fresh: boolean) => {
    const readouts = computeReadouts(lab, values);
    const svg = view.render(values, readouts);
    const focused =
      document.activeElement?.getAttribute("data-handle") ?? null;
    const keys = fresh
      ? []
      : all<SVGElement>(frame, "[data-k]").map((part) => part.dataset.k);
    if (fresh || !keys.length) {
      frame.innerHTML = svg;
    } else {
      const box = document.createElement("div");
      box.innerHTML = svg;
      const next = Object.fromEntries(
        all<SVGElement>(box, "[data-k]").map((part) => [
          part.dataset.k,
          part.innerHTML,
        ]),
      );
      for (const part of all<SVGElement>(frame, "[data-k]"))
        if (part.dataset.k && next[part.dataset.k] !== undefined)
          part.innerHTML = next[part.dataset.k];
    }
    if (focused)
      frame
        .querySelector<SVGGElement>(`[data-handle="${focused}"]`)
        ?.focus({ preventScroll: true });
    for (const el of all<SVGElement>(frame, "[data-select-case]")) {
      const idx = Number(el.dataset.selectCase);
      const select = () => {
        activeIndex = idx;
        paint(true);
      };
      el.addEventListener("click", select);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    }
    readout.innerHTML = rich(read(values, readouts));
  };

  const renderCaseControls = (): string => {
    const tabs = params
      .map((p, i) => {
        const val = values[p.key] ?? 0;
        return `<button type="button" class="word ${val > 0 ? "done-tab" : ""}" data-select-tab="${p.key}" data-tab-index="${i}" aria-pressed="${i === activeIndex}">${i + 1}${val > 0 ? " ✓" : ""}</button>`;
      })
      .join("");
    const current = params[activeIndex] ?? params[0];
    if (current.type !== "choice") return "";
    const choiceBtns = current.options
      .map(
        (opt, i) =>
          `<button type="button" class="word" data-pick="${current.key}" data-value="${opt.value}" aria-pressed="${values[current.key] === opt.value}">${rich(URH_OPTION_SHORT[i] ?? opt.label)}</button>`,
      )
      .join("");
    return `<div class="mixer-line" role="group" aria-label="Fall auswählen"><span>Fall</span>${tabs}</div><div class="mixer-line" role="group" aria-label="${esc(current.label)}"><span>${rich(current.label)}</span>${choiceBtns}</div>`;
  };

  const paint = (rebuild = false) => {
    if (rebuild) {
      const focusEl = document.activeElement as HTMLElement | null;
      const again = focusEl?.dataset.pick
        ? `[data-pick="${focusEl.dataset.pick}"][data-value="${focusEl.dataset.value}"]`
        : focusEl?.dataset.selectTab
          ? `[data-select-tab="${focusEl.dataset.selectTab}"]`
          : null;
      controls.innerHTML = isCaseLab
        ? renderCaseControls()
        : params.map((p) => controlHtml(lab.kind, p)).join("");
      bind();
      if (again)
        controls
          .querySelector<HTMLElement>(again)
          ?.focus({ preventScroll: true });
    }
    for (const button of all(controls, "[data-pick]"))
      button.setAttribute(
        "aria-pressed",
        String(
          Number(button.dataset.value) === values[button.dataset.pick ?? ""],
        ),
      );
    for (const param of params) {
      if (param.type !== "range") continue;
      const text = fmtUnit(values[param.key], param.unit, param.digits ?? 0);
      const slide = controls.querySelector<HTMLInputElement>(
        `[data-slide="${param.key}"]`,
      );
      if (slide) {
        slide.value = String(values[param.key]);
        slide.setAttribute("aria-valuetext", text);
      }
      const output = controls.querySelector(`[data-output="${param.key}"]`);
      if (output) output.textContent = text;
      const exact = controls.querySelector<HTMLInputElement>(
        `[data-exact="${param.key}"]`,
      );
      if (exact && exact !== document.activeElement)
        exact.value = fmt(values[param.key], param.digits ?? 0);
    }
  };

  const set = (changes: Partial<LabValues>) => {
    const next = withChanges(lab, values, changes);
    if (JSON.stringify(next) === JSON.stringify(values)) return;
    values = next;
    draw(false);
    paint(isCaseLab);
    options.changed(values);
  };

  for (const button of all(body, "[data-action]")) {
    button.addEventListener("click", () => {
      const next = applyAction(lab, values, button.dataset.action ?? "");
      values = next;
      draw(false);
      paint(true);
      options.changed(values);
    });
  }

  function bind(): void {
    for (const button of all(controls, "[data-select-tab]"))
      button.addEventListener("click", () => {
        activeIndex = Number(button.dataset.tabIndex ?? 0);
        paint(true);
      });
    for (const button of all(controls, "[data-pick]"))
      button.addEventListener("click", () =>
        set({ [button.dataset.pick ?? ""]: Number(button.dataset.value) }),
      );
    for (const slide of all<HTMLInputElement>(controls, "[data-slide]"))
      slide.addEventListener("input", () =>
        set({ [slide.dataset.slide ?? ""]: Number(slide.value) }),
      );
    for (const button of all(controls, "[data-nudge]"))
      button.addEventListener("click", () => {
        const param = lab.params.find((p) => p.key === button.dataset.nudge);
        if (!param) return;
        set({
          [param.key]: stepParam(
            param,
            values[param.key],
            Number(button.dataset.by),
          ),
        });
      });
    for (const field of all<HTMLInputElement>(controls, "[data-exact]")) {
      field.addEventListener("input", () => {
        const parsed = Number(field.value.trim().replace(",", "."));
        if (Number.isFinite(parsed))
          set({ [field.dataset.exact ?? ""]: parsed });
      });
      field.addEventListener("change", () => {
        const param = lab.params.find((p) => p.key === field.dataset.exact);
        if (param?.type === "range")
          field.value = fmt(values[param.key], param.digits ?? 0);
      });
    }
  }

  let held: { id: string; pointer: number } | null = null;
  const atPoint = (event: PointerEvent): DOMPoint | null => {
    const matrix = frame.querySelector("svg")?.getScreenCTM();
    return matrix
      ? new DOMPoint(event.clientX, event.clientY).matrixTransform(
          matrix.inverse(),
        )
      : null;
  };
  const nearest = (point: DOMPoint): string => {
    let best = "";
    let distance = Number.POSITIVE_INFINITY;
    for (const handle of all<SVGElement>(frame, "[data-handle]")) {
      const dot = handle.querySelector("circle");
      const away = Math.hypot(
        point.x - Number(dot?.getAttribute("cx")),
        point.y - Number(dot?.getAttribute("cy")),
      );
      if (away < distance)
        [best, distance] = [handle.dataset.handle ?? "", away];
    }
    return best;
  };
  const drag = (event: PointerEvent) => {
    const point = atPoint(event);
    if (held && point && handles[held.id]) set(handles[held.id].drag(point, values));
  };
  frame.addEventListener("pointerdown", (event) => {
    const point = atPoint(event);
    if (!point || !(event.target as Element).closest("[data-handle]")) return;
    event.preventDefault();
    held = { id: nearest(point), pointer: event.pointerId };
    frame.setPointerCapture(event.pointerId);
    frame.classList.add("dragging-point");
    frame
      .querySelector<SVGElement>(`[data-handle="${held.id}"]`)
      ?.focus({ preventScroll: true });
  });
  frame.addEventListener("pointermove", (event) => {
    if (held?.pointer === event.pointerId) drag(event);
  });
  const drop = (event: PointerEvent) => {
    if (held?.pointer !== event.pointerId) return;
    held = null;
    frame.classList.remove("dragging-point");
    if (frame.hasPointerCapture?.(event.pointerId))
      frame.releasePointerCapture(event.pointerId);
  };
  frame.addEventListener("pointerup", drop);
  frame.addEventListener("pointercancel", drop);
  frame.addEventListener("keydown", (event) => {
    const id = (event.target as Element)
      .closest("[data-handle]")
      ?.getAttribute("data-handle");
    const arrow = arrows[event.key];
    if (!id || !arrow || !handles[id]) return;
    const key = handles[id][arrow[0]];
    const param = lab.params.find((p) => p.key === key);
    if (!param) return;
    event.preventDefault();
    set({ [param.key]: stepParam(param, values[param.key], arrow[1]) });
  });

  draw(true);
  paint(true);
}
