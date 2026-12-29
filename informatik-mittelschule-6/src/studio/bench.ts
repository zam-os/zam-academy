// Interactive studio lab bench: crisp 800-wide SVG drawing with draggable grips
// and concise controls beside it. Supports tabbed compact editors for multi-slot
// workshops (Datenschutz 6 cases, Sequenz 6 steps) so word counts stay low and
// everything stays visible without excessive scrolling.
import { parseNumber } from "../exercises/checker";
import { fmt, fmtUnit } from "../exercises/format";
import {
  applyAction,
  clampParam,
  computeReadouts,
  withChanges,
} from "../lab/engine";
import type { HandleSpec, LabParam, LabValues, Lesson, RangeParam } from "../model/types";
import { calm } from "../motion";
import { esc } from "../practice";
import { narrow, rich } from "./rich";
import { labView } from "./scenes/labs";
import type { StudioLesson } from "./types";

export interface BenchOptions {
  lesson: Lesson;
  values: LabValues;
  read: StudioLesson["read"];
  only?: string[];
  below?: string;
  changed: (values: LabValues) => void;
}

const all = <T extends Element = HTMLElement>(
  root: Element,
  selector: string,
): T[] => [...root.querySelectorAll<T>(selector)];

const isLong = (param: RangeParam): boolean =>
  (param.max - param.min) / param.step > 40;

/** Concise labels for studio choice controls so the bench stays compact and readable. */
const SHORT_OPTIONS: Record<string, Record<string, string[]>> = {
  "ms6-such-labor": {
    begriff: ["biber bayern", '"biber in bayern"'],
    ausschluss: ["kein Ausschluss", "-lied", "-bettwäsche -shop"],
    siteFilter: ["alle Seiten", "site:bayern.de"],
  },
  "ms6-quellen-pruefer": {
    absender: ["Anonym", "Werbung", "Fachinstitut"],
    tonfall: ["Reißerisch", "Sachlich"],
  },
  "ms6-cc-werkstatt": {
    lizenz: ["© geschützt", "CC0", "CC BY", "CC BY-SA", "CC BY-NC", "CC BY-ND"],
    nutzung: [
      "Original + Quelle",
      "Privat bearbeiten",
      "Bearbeitet teilen",
      "Kommerziell",
      "Ohne Namen",
    ],
  },
  "ms6-passwort-labor": {
    zeichensatz: ["Klein (26)", "Groß+Klein (52)", "+Ziffern (62)", "Alle 4 (80)"],
    persoenlich: ["Erratbar / doppelt", "Unerratbar & 1 Dienst"],
    schutz: ["Schutz aus", "Virenschutz & Updates"],
  },
  "ms6-backup-labor": {
    ort: ["Nur Laptop", "2. Ordner (Platte)", "+ USB-Stick", "+ Stick & Cloud"],
    ereignis: ["Normalbetrieb", "Platte defekt", "Schadsoftware", "Gelöscht"],
  },
  "ms6-bedingung-labor": {
    blick: ["Norden", "Osten", "Süden", "Westen"],
    bedingung: ["vorne frei", "vorne Hindernis", "auf Stern", "nicht am Rand"],
  },
  "ms6-alternative-labor": {
    sensor: ["vorne frei", "Stein voraus"],
    art: ["einseitig", "zweiseitig"],
    dannAktion: ["vor", "rechts", "links"],
    sonstAktion: ["links", "vor", "rechts"],
  },
  "ms6-schleife-labor": {
    schleifenArt: ["wiederhole 3-mal", "solange vorne frei"],
    koerper: ["rechts", "vor", "links · rechts"],
  },
  "ms6-schachtel-labor": {
    parcours: ["Parcours 1 (L)", "Parcours 2 (U)"],
    aussen: ["4-mal", "solange nicht ★"],
    wennFrei: ["nichts", "vor"],
    sonst: ["nichts", "links", "rechts"],
  },
  "ms6-debug-labor": {
    programm: [
      "Starr (3× vor)",
      "Umständlich (5)",
      "Falsch: Hindernis",
      "Optimiert: frei (2)",
    ],
  },
};

const SHORT_PARAM_LABELS: Record<string, Record<string, string>> = {
  "ms6-such-labor": {
    begriff: "Begriff",
    ausschluss: "Ausschluss",
    siteFilter: "Domain",
    zeitraum: "Ab Jahr",
  },
  "ms6-quellen-pruefer": {
    absender: "Absender",
    tonfall: "Tonfall",
    quellenAnzahl: "Belege",
    alterJahre: "Alter",
  },
  "ms6-cc-werkstatt": {
    lizenz: "Lizenz",
    nutzung: "Plan",
  },
  "ms6-passwort-labor": {
    laenge: "Länge",
    zeichensatz: "Zeichenarten",
    persoenlich: "Passwort-Art",
    schutz: "Geräteschutz",
  },
  "ms6-backup-labor": {
    ort: "Speicherorte",
    intervall: "Abstand",
    ereignis: "Vorfall",
  },
  "ms6-bedingung-labor": {
    x: "Spalte (0=A..4=E)",
    y: "Zeile (0=1..4=5)",
    blick: "Blick",
    bedingung: "Bedingung",
  },
  "ms6-alternative-labor": {
    sensor: "Vor Karo",
    art: "Struktur",
    dannAktion: "dann",
    sonstAktion: "sonst",
  },
  "ms6-schleife-labor": {
    hindernisZeile: "Stein Zeile A",
    schleifenArt: "Schleife",
    koerper: "Im Körper",
  },
  "ms6-schachtel-labor": {
    parcours: "Parcours",
    aussen: "Außen",
    wennFrei: "wenn frei",
    sonst: "sonst",
  },
  "ms6-debug-labor": {
    gangLaenge: "Ganglänge",
    programm: "Programm",
  },
};

const DATEN_OPTION_SHORT = ["Offen", "Privatdaten", "Sachangabe", "Verstoß"];
const SEQ_OPTION_SHORT = ["– leer", "↑ vor", "↶ links", "↷ rechts"];
const SEQ_TAB_MARK = ["·", "↑", "↶", "↷"];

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

/** One arrow-key step: the next slider position, or the next option of a choice. */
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
  const params = lab.params.filter(
    (param) => !options.only || options.only.includes(param.key),
  );
  let { values } = options;
  const isTabbed =
    (lab.kind === "ms6-daten-werkstatt" || lab.kind === "ms6-sequenz-labor") &&
    !options.only;
  let activeIndex = 0;

  const visible = (param: LabParam) => param.showIf?.(values) ?? true;
  const actionButtons = (lab.actions ?? [])
    .map(
      (a) =>
        `<button type="button" class="button secondary" data-action="${esc(a.id)}">${esc(a.label)}</button>`,
    )
    .join("");

  body.innerHTML = `<div class="split"><div class="frame model"></div><div class="do"><p class="caption" id="reading" role="status"></p><div class="mixer" id="controls"></div>${actionButtons ? `<div class="bench-actions">${actionButtons}</div>` : ""}${options.below ?? ""}</div></div>`;
  const frame = body.querySelector(".model") as HTMLElement;
  const reading = body.querySelector("#reading") as HTMLElement;
  const controls = body.querySelector("#controls") as HTMLElement;

  const bindSvgSelectors = () => {
    for (const el of all<SVGElement>(frame, "[data-select-case]")) {
      const select = () => {
        activeIndex = Number(el.dataset.selectCase ?? 0);
        paint(true);
      };
      el.addEventListener("click", select);
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select();
        }
      });
    }
    for (const el of all<SVGElement>(frame, "[data-select-slot]")) {
      const select = () => {
        activeIndex = Number(el.dataset.selectSlot ?? 0);
        paint(true);
      };
      el.addEventListener("click", select);
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select();
        }
      });
    }
  };

  const draw = (first: boolean) => {
    const readouts = computeReadouts(lab, values);
    const focused = document.activeElement
      ?.closest?.("[data-handle]")
      ?.getAttribute("data-handle");
    const before = new Set(
      all<SVGElement>(frame, "[data-k]").map((part) => part.dataset.k),
    );
    frame.innerHTML = view.render(values, readouts);
    bindSvgSelectors();
    if (!first && !calm())
      all<SVGElement>(frame, "[data-k]")
        .filter((part) => !before.has(part.dataset.k))
        .forEach((part, i) => {
          part.classList.add("born");
          part.style.animationDelay = `${Math.min(i * 22, 420)}ms`;
        });
    if (focused)
      frame
        .querySelector<SVGGElement>(`[data-handle="${focused}"]`)
        ?.focus({ preventScroll: true });
    const words = rich(read(values, readouts));
    if (reading.innerHTML !== words) reading.innerHTML = words;
  };

  let shape = "";
  const paint = (force = false) => {
    if (isTabbed) {
      const isDaten = lab.kind === "ms6-daten-werkstatt";
      const activeParam = params[activeIndex] ?? params[0];
      const nextShape = `${activeIndex}:${params.map((p) => values[p.key]).join(",")}`;
      if (force || nextShape !== shape) {
        shape = nextShape;
        const tabs = params
          .map((p, i) => {
            const val = values[p.key] ?? 0;
            const badge = isDaten
              ? val === 0
                ? ""
                : " •"
              : ` ${SEQ_TAB_MARK[val] ?? "·"}`;
            return `<button type="button" class="word tab-chip" data-select-tab="${p.key}" data-tab-index="${i}" aria-pressed="${i === activeIndex}">${isDaten ? `Fall ${i + 1}` : `${i + 1}.`}${badge}</button>`;
          })
          .join("");
        const opts =
          activeParam.type === "choice"
            ? activeParam.options
                .map((opt, idx) => {
                  const text = isDaten
                    ? (DATEN_OPTION_SHORT[idx] ?? opt.label)
                    : (SEQ_OPTION_SHORT[idx] ?? opt.label);
                  return `<button type="button" class="word" data-pick="${activeParam.key}" data-value="${opt.value}" aria-pressed="${values[activeParam.key] === opt.value}">${rich(text)}</button>`;
                })
                .join("")
            : "";
        const promptLine = isDaten
          ? `<p class="tab-case">${rich(activeParam.type === "choice" ? activeParam.label : "")}</p>`
          : `<p class="tab-case"><b>Schritt ${activeIndex + 1}</b> wählen:</p>`;
        controls.innerHTML = `<div class="mixer-line tab-row" role="group" aria-label="${isDaten ? "Fall auswählen" : "Schritt auswählen"}">${tabs}</div>${promptLine}<div class="mixer-line" role="group" aria-label="${isDaten ? "Bewertung" : "Anweisung"}">${opts}</div>`;
        bind();
      }
      return;
    }

    const now = params
      .filter(visible)
      .map((param) => param.key)
      .join(";");
    if (force || now !== shape) {
      shape = now;
      const focused = document.activeElement as HTMLElement | null;
      const again =
        focused && controls.contains(focused) && focused.dataset.pick
          ? `[data-pick="${focused.dataset.pick}"][data-value="${focused.dataset.value}"]`
          : "";
      const shown = params.filter(visible);
      controls.classList.toggle(
        "many",
        shown.filter((param) => param.type === "range").length > 3,
      );
      controls.innerHTML = shown
        .map((param) => controlHtml(lab.kind, param))
        .join("");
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
      const isYear = param.key === "zeitraum";
      const text = isYear
        ? String(values[param.key])
        : fmtUnit(values[param.key], param.unit, param.digits ?? 0);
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
        exact.value = isYear
          ? String(values[param.key])
          : fmt(values[param.key], param.digits ?? 0);
    }
  };

  const set = (changes: Partial<LabValues>) => {
    const next = withChanges(lab, values, changes);
    if (JSON.stringify(next) === JSON.stringify(values)) return;
    values = next;
    draw(false);
    paint();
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
        const param = params.find((p) => p.key === button.dataset.nudge);
        if (param)
          set({
            [param.key]: stepParam(
              param,
              values[param.key],
              Number(button.dataset.by),
            ),
          });
      });
    for (const field of all<HTMLInputElement>(controls, "[data-exact]")) {
      const param = params.find((p) => p.key === field.dataset.exact);
      if (param?.type !== "range") continue;
      field.addEventListener("input", () => {
        const typed = parseNumber(field.value.replace(/\.(?=\d{3})/g, ""));
        if (typed !== null && clampParam(param, typed) === typed)
          set({ [param.key]: typed });
      });
      field.addEventListener("focus", () => field.select());
      field.addEventListener("change", () => {
        const typed = parseNumber(field.value.replace(/\.(?=\d{3})/g, ""));
        if (typed !== null) set({ [param.key]: typed });
        field.value = fmt(values[param.key], param.digits ?? 0);
      });
    }
  }

  /* ---------- dragging grips (mouse, touch & keyboard arrows) ---------- */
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
