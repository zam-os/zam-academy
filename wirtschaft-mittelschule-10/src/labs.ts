import { STEP_ICONS } from "./figures/draw";
import type { LabKind } from "./model/types";
import {
  aktienMix,
  automationShift,
  fmt,
  fmtInt,
  locationCompare,
  LOCATION_CRITERIA,
  startupPlan,
  STOCK_ASSETS,
  STOCK_COURSE,
  stockCourse,
} from "./wib";
import { esc } from "./workshop";

type Values = Record<string, number | string>;
interface Control {
  id: string;
  title: string;
  min?: number;
  max?: number;
  step?: number;
  options?: Array<[string, string]>;
}
interface LabSpec {
  description: string;
  goal: string;
  controls: Control[];
  defaults: Values;
}

const n = (id: string, title: string, min: number, max: number, step = 1): Control => ({
  id,
  title,
  min,
  max,
  step,
});

/** Every lab starts from these values; none of them meets the lab's goal. */
export const LABS: Record<LabKind, LabSpec> = {
  startupPlan: {
    description:
      "Gründung im Lernmodell: Fixkosten je Monat, Preis und variable Kosten je Stück bestimmen den Deckungsbeitrag und den Break-even. Der Gewinn ist Menge mal Deckungsbeitrag minus Fixkosten.",
    goal: "Erreiche bei unveränderten Fixkosten (2.000 € im Monat) und variablen Kosten (9 € je Stück) einen Monatsgewinn von mindestens 500 €, mit einem Preis von höchstens 14 € und höchstens 500 verkauften Stück im Monat.",
    controls: [
      n("fixed", "Fixkosten im Monat (Euro)", 500, 5000, 250),
      n("price", "Preis je Stück (Euro)", 5, 20, 1),
      n("variable", "Variable Kosten je Stück (Euro)", 1, 15, 1),
      n("quantity", "Verkaufte Stück im Monat", 0, 800, 50),
    ],
    defaults: { fixed: 2000, price: 12, variable: 9, quantity: 300 },
  },
  locationCompare: {
    description:
      "Zwei Standorte haben feste Punkte (1 bis 5) in vier Kriterien. Du legst die Gewichtung fest; der Nutzwert ist die Summe aus Punkte mal Gewicht. Harte Faktoren: Verkehr, Fachkräfte, Flächenkosten; weich: Freizeit und Image.",
    goal: "Lege eine gültige Gewichtung fest (zusammen 100 %, jedes Kriterium mindestens 10 %), bei der Standort B (Land) allein gewinnt.",
    controls: [
      n("w0", "Gewicht Verkehrsanbindung (%)", 0, 60, 5),
      n("w1", "Gewicht Fachkräfteangebot (%)", 0, 60, 5),
      n("w2", "Gewicht Flächenkosten (%)", 0, 60, 5),
      n("w3", "Gewicht Freizeit und Image (%)", 0, 60, 5),
    ],
    defaults: { w0: 40, w1: 30, w2: 20, w3: 10 },
  },
  stockCourse: {
    description:
      "Langfristiges Beobachten einer Modellaktie: Der Zehnjahres-Kursverlauf ist erfunden. Wähle Kauf- und Verkaufszeitpunkt und die jährliche Dividende; die Gesamtrendite umfasst Kursgewinn und Dividenden.",
    goal: "Finde einen Kauf- und einen Verkaufszeitpunkt mit mindestens 5 Jahren Haltedauer und einer Gesamtrendite von mindestens 30 % (Kursgewinn plus Dividenden).",
    controls: [
      n("buy", "Kauf im Jahr", 1, 9, 1),
      n("sell", "Verkauf im Jahr", 2, 10, 1),
      n("dividend", "Dividende je Aktie und Jahr (Euro)", 0, 3, 0.5),
    ],
    defaults: { buy: 1, sell: 2, dividend: 1.5 },
  },
  aktienMix: {
    description:
      "Verteile 100 % deiner Ersparnis auf drei Anlagen. Die Modellwerte sind angenommen, keine Prognose: Einzelaktie erwartet 8 %, schlechtes Jahr −35 %; Aktienfonds 6 % / −20 %; Tagesgeld 2 % / +2 %.",
    goal: "Finde eine Aufteilung (zusammen 100 %) mit mindestens 4,5 % erwarteter Rendite, höchstens 13 % Verlust im schlechten Jahr, mindestens 30 % Aktienfonds und mindestens 20 % Tagesgeld als Notgroschen.",
    controls: [
      n("single", "Einzelaktie (%)", 0, 100, 5),
      n("fund", "Aktienfonds (%)", 0, 100, 5),
      n("day", "Tagesgeld (%)", 0, 100, 5),
    ],
    defaults: { single: 100, fund: 0, day: 0 },
  },
  automationShift: {
    description:
      "Ein Logistikzentrum hat 50 Stellen für einfache Tätigkeiten und 50 Fachkraftstellen. Automatisierung ersetzt einfache Tätigkeiten und schafft neue Fachkraftstellen; besetzen kann sie nur, wer weitergebildet ist. (Wiederholung aus WiB 9.)",
    goal: "Automatisiere mindestens 40 % der einfachen Tätigkeiten bei unverändert 6 neuen Fachkraftstellen je 10 wegfallende Stellen, sodass keine neue Stelle unbesetzt bleibt und höchstens 10 Personen sich neu orientieren müssen.",
    controls: [
      n("automation", "Automatisierte einfache Tätigkeiten (%)", 0, 80, 10),
      n("retrain", "Weitergebildete Betroffene (%)", 0, 100, 10),
      n("newJobs", "Neue Fachkraftstellen je 10 wegfallende", 0, 10, 1),
    ],
    defaults: { automation: 20, retrain: 0, newJobs: 6 },
  },
};

const num = (v: Values, id: string) => Number(v[id]);
const same = (v: Values, kind: LabKind, ids: string[]) =>
  ids.every((id) => String(v[id]) === String(LABS[kind].defaults[id]));
const weights = (v: Values): [number, number, number, number] => [num(v, "w0"), num(v, "w1"), num(v, "w2"), num(v, "w3")];

/** Whether the learner reached the lab's goal; tests prove each goal reachable and unmet at the start. */
export function goalReached(kind: LabKind, v: Values): boolean {
  try {
    switch (kind) {
      case "startupPlan": {
        const r = startupPlan(num(v, "fixed"), num(v, "price"), num(v, "variable"), num(v, "quantity"));
        return same(v, kind, ["fixed", "variable"]) && num(v, "price") <= 14 && num(v, "quantity") <= 500 && r.profit >= 500;
      }
      case "locationCompare": {
        const r = locationCompare(weights(v));
        return r.valid && r.winner === "Standort B (Land)";
      }
      case "stockCourse": {
        const buy = num(v, "buy");
        const sell = num(v, "sell");
        if (sell <= buy) return false;
        const r = stockCourse(buy, sell, num(v, "dividend"));
        return r.years >= 5 && r.totalReturnPct >= 30;
      }
      case "aktienMix": {
        const r = aktienMix(num(v, "single"), num(v, "fund"), num(v, "day"));
        return r.sum === 100 && r.expected >= 4.5 && r.worst >= -13 && num(v, "fund") >= 30 && num(v, "day") >= 20;
      }
      case "automationShift": {
        const r = automationShift(num(v, "automation"), num(v, "retrain"), num(v, "newJobs"));
        return same(v, kind, ["newJobs"]) && num(v, "automation") >= 40 && r.vacancies === 0 && r.reorient <= 10;
      }
    }
  } catch {
    return false;
  }
}

const table = (titles: string[], rows: (number | string)[][]) =>
  `<div class="table-scroll"><table><thead><tr>${titles.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((x) => `<td>${typeof x === "number" ? fmt(x) : esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

function controlHtml(c: Control, value: number | string) {
  if (c.options)
    return `<label>${esc(c.title)}<select id="lab-${c.id}">${c.options.map(([v, t]) => `<option value="${v}" ${v === value ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
  return `<label>${esc(c.title)}<input id="lab-${c.id}" type="number" inputmode="decimal" value="${value}" min="${c.min}" max="${c.max}" step="${c.step}"></label>`;
}

export function labHtml(kind: LabKind): string {
  const spec = LABS[kind];
  return `<section class="panel lab"><div class="eyebrow">${STEP_ICONS.lab}<span>Was ändert sich, wenn …?</span></div><h2>Zusammenhänge ausprobieren</h2><p>${esc(spec.description)}</p><p class="goal" id="lab-goal"><span aria-hidden="true">○</span> Ziel: ${esc(spec.goal)}</p><form id="lab-form"><div class="controls">${spec.controls.map((c) => controlHtml(c, spec.defaults[c.id])).join("")}</div><div class="actions"><button type="submit">Modell aktualisieren</button><button type="button" id="lab-reset" class="quiet">Startwerte</button></div></form><div id="lab-result" aria-live="polite"></div></section>`;
}

const r1 = (val: number) => Math.round(val * 10) / 10;
const clampW = (val: number) => Math.max(0, Math.min(300, r1(val)));
const t = (x: number, y: number, text: string, anchor: "start" | "middle" | "end" = "start", cls = "micro") =>
  `<text class="visual-label ${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(text)}</text>`;
const bar = (x: number, y: number, w: number, h: number, cls: string) =>
  `<rect x="${r1(x)}" y="${y}" width="${clampW(w)}" height="${h}" rx="4" class="${cls}"/>`;
const svg = (h: number, label: string, body: string) =>
  `<svg class="chart lab-svg" viewBox="0 0 540 ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const finite = (x: number, fallback = 0) => (Number.isFinite(x) ? x : fallback);

/** Horizontal bars with a label at the left and the value at the right end of the bar. */
function barRows(rows: Array<[string, number, string, string]>, maxVal: number, top = 10) {
  const s = 300 / Math.max(1, maxVal);
  return rows
    .map(([label, value, cls, text], i) => {
      const y = top + i * 34;
      const w = clampW(Math.max(0, value) * s);
      return `${t(150, y + 17, label, "end")}${bar(158, y, w, 22, cls)}${t(164 + w, y + 16, text)}`;
    })
    .join("");
}

export function renderResult(kind: LabKind, v: Values): string {
  switch (kind) {
    case "startupPlan": {
      const fixed = num(v, "fixed");
      const price = num(v, "price");
      const variable = num(v, "variable");
      const quantity = num(v, "quantity");
      const r = startupPlan(fixed, price, variable, quantity);
      const maxVal = Math.max(1, r.revenue, r.totalCost);
      const s = 300 / maxVal;
      const be = finite(r.breakEvenUnits);
      const body = `${t(150, 27, "Einnahmen", "end")}${bar(158, 10, r.revenue * s, 24, "v-blue")}${t(164 + clampW(r.revenue * s), 27, `${fmt(r.revenue)} €`)}${t(150, 61, "Kosten", "end")}${bar(158, 44, fixed * s, 24, "v-orange")}${bar(158 + clampW(fixed * s), 44, quantity * variable * s, 24, "v-gold")}${t(164 + Math.min(300, clampW(fixed * s) + clampW(quantity * variable * s)), 61, `${fmt(r.totalCost)} €`)}${t(158, 96, `Deckungsbeitrag ${fmt(r.contribution)} € · Break-even ${fmtInt(be)} Stück · Gewinn ${fmt(r.profit)} €`)}`;
      return `${svg(108, `Gründung: Gewinn ${fmt(r.profit)} €, Break-even ${fmtInt(be)} Stück`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Deckungsbeitrag je Stück", `${fmt(r.contribution)} €`],
          ["Break-even (aufgerundet)", `${fmtInt(be)} Stück`],
          ["Einnahmen", `${fmt(r.revenue)} €`],
          ["Kosten (fix + variabel)", `${fmt(r.totalCost)} €`],
          ["Gewinn vor Steuern", `${fmt(r.profit)} €`],
        ],
      )}<p class="result">${r.profitable ? `Bei ${fmtInt(quantity)} Stück ist die Gründung profitabel.` : `Bei ${fmtInt(quantity)} Stück macht der Betrieb Verlust; erst ab ${fmtInt(be)} Stück sind die Kosten gedeckt.`} Orange: Fixkosten · Gold: variable Kosten.</p>`;
    }

    case "locationCompare": {
      const w = weights(v);
      const r = locationCompare(w);
      const body = `${barRows(
        r.ranking.map((p) => [p.name, p.score, p.name === r.winner ? "v-green" : "v-blue", `${fmt(p.score)} Punkte`]),
        5,
      )}${t(20, 126, `Gewichte: ${LOCATION_CRITERIA.map((c, i) => `${c} ${fmtInt(w[i])} %`).join(" · ")} · Summe ${fmtInt(r.sum)} %`)}`;
      return `${svg(138, `Standortvergleich: Sieger ${r.winner}`, body)}${table(
        ["Standort", ...LOCATION_CRITERIA, "Nutzwert"],
        r.ranking.map((p) => [p.name, ...p.points.map((x) => String(x)), fmt(p.score)]),
      )}<p class="result">${r.valid ? `Gültige Gewichtung. Bester Standort: <strong>${esc(r.winner)}</strong>.` : `Ungültige Gewichtung: Die Gewichte müssen zusammen 100 % ergeben (jetzt ${fmtInt(r.sum)} %) und jedes mindestens 10 % betragen.`}</p>`;
    }

    case "stockCourse": {
      const buy = num(v, "buy");
      const sell = num(v, "sell");
      const dividend = num(v, "dividend");
      const r = stockCourse(buy, sell, dividend);
      const px = (year: number) => r1(40 + ((year - 1) / 9) * 460);
      const minP = Math.min(...STOCK_COURSE);
      const maxP = Math.max(...STOCK_COURSE);
      const py = (price: number) => r1(120 - ((price - minP) / Math.max(1, maxP - minP)) * 90);
      const points = STOCK_COURSE.map((p, i) => `${px(i + 1)},${py(p)}`).join(" ");
      const valid = sell > buy;
      const marks = valid
        ? `<circle cx="${px(buy)}" cy="${py(r.buyPrice)}" r="6" class="v-blue"/><circle cx="${px(sell)}" cy="${py(r.sellPrice)}" r="6" class="v-green"/>${t(px(buy), py(r.buyPrice) - 10, `Kauf ${fmtInt(r.buyPrice)} €`, "middle")}${t(px(sell), py(r.sellPrice) + 16, `Verkauf ${fmtInt(r.sellPrice)} €`, "middle")}`
        : "";
      const body = `<polyline points="${points}" class="v-outline-thick" fill="none"/>${STOCK_COURSE.map((p, i) => `<circle cx="${px(i + 1)}" cy="${py(p)}" r="3" class="v-muted-fill"/>${t(px(i + 1), 150, `${i + 1}`, "middle")}`).join("")}${marks}${t(40, 168, valid ? `Haltedauer ${fmtInt(r.years)} Jahre · Kurs ${fmt(r.priceChangePct)} % · Dividenden ${fmt(r.dividends)} € · Gesamtrendite ${fmt(r.totalReturnPct)} %` : "Der Verkaufszeitpunkt muss nach dem Kauf liegen.")}`;
      return `${svg(176, `Kursverlauf: Gesamtrendite ${fmt(r.totalReturnPct)} %`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Kaufkurs", `${fmt(r.buyPrice)} €`],
          ["Verkaufskurs", `${fmt(r.sellPrice)} €`],
          ["Kursgewinn", `${fmt(r.priceGain)} € (${fmt(r.priceChangePct)} %)`],
          ["Dividenden über die Haltedauer", `${fmt(r.dividends)} €`],
          ["Gesamtrendite", `${fmt(r.totalReturnPct)} %`],
        ],
      )}<p class="result">${valid ? (r.totalReturnPct >= 0 ? "Langfristig zeigt der Modellkurs einen Gewinn aus Kurs und Dividende." : "Auch über Jahre kann ein Verlust bleiben – das Risiko trägt der Anleger.") : "Wähle einen Verkaufszeitpunkt nach dem Kauf."} Die Kurse sind erfunden, keine echten Börsendaten.</p>`;
    }

    case "aktienMix": {
      const r = aktienMix(num(v, "single"), num(v, "fund"), num(v, "day"));
      const shares = [num(v, "single"), num(v, "fund"), num(v, "day")];
      const classes = ["v-purple", "v-blue", "v-teal"];
      let x = 20;
      const stack = shares
        .map((p, i) => {
          const w = Math.max(0, Math.min(500, (p / 100) * 500));
          const html = `<rect x="${r1(x)}" y="10" width="${r1(Math.min(w, Math.max(0, 520 - x)))}" height="26" rx="3" class="${classes[i]}"/>`;
          x += w;
          return html;
        })
        .join("");
      const zero = 270;
      const sc = 8;
      const mark = (y: number, val: number, label: string, cls: string) => {
        const w = Math.max(-240, Math.min(240, val * sc));
        return `${bar(w >= 0 ? zero : zero + w, y, Math.abs(w), 20, cls)}${t(w >= 0 ? zero + Math.min(240, w) + 6 : zero + w - 6, y + 15, `${label} ${fmt(val)} %`, w >= 0 ? "start" : "end")}`;
      };
      const body = `${stack}${t(20, 52, "Einzelaktie (lila) · Aktienfonds (blau) · Tagesgeld (türkis)")}<line x1="${zero}" y1="62" x2="${zero}" y2="120" class="v-outline"/>${mark(66, r.expected, "erwartet", "v-green")}${mark(94, r.worst, "schlechtes Jahr", "v-coral")}`;
      return `${svg(128, `Anlagemix: erwartet ${fmt(r.expected)} %, schlechtes Jahr ${fmt(r.worst)} %`, body)}${table(
        ["Anlage", "Anteil", "Erwartet", "Schlechtes Jahr"],
        STOCK_ASSETS.map((inv, i) => [inv.name, `${fmtInt(shares[i])} %`, `${fmt(inv.expected)} %`, `${fmt(inv.worst)} %`]),
      )}<p class="result">${r.sum === 100 ? "" : `Die Anteile ergeben ${fmtInt(r.sum)} % statt 100 %. `}Erwartete Rendite ${fmt(r.expected)} %, im schlechten Jahr ${fmt(r.worst)} %, sofort verfügbar ${fmtInt(r.liquid)} %. Die Modellwerte sind angenommen, keine Prognose.</p>`;
    }

    case "automationShift": {
      const r = automationShift(num(v, "automation"), num(v, "retrain"), num(v, "newJobs"));
      const unit = 3;
      const row = (y: number, label: string, parts: Array<[number, string]>) => {
        let x = 160;
        const blocks = parts
          .map(([count, cls]) => {
            const out = `<rect x="${x}" y="${y}" width="${r1(count * unit)}" height="22" rx="3" class="${cls}"/>`;
            x += r1(count * unit);
            return out;
          })
          .join("");
        return `${t(150, y + 16, label, "end")}${blocks}`;
      };
      const body = `${row(10, "Vorher", [
        [50, "v-orange"],
        [50, "v-blue"],
      ])}${row(44, "Nachher", [
        [r.simpleAfter, "v-orange"],
        [50, "v-blue"],
        [r.filledInternally, "v-green"],
        [r.vacancies, "v-coral"],
      ])}${t(160, 90, `${fmtInt(r.removed)} Stellen fallen weg · ${fmtInt(r.newSkilled)} neue Fachkraftstellen · ${fmtInt(r.vacancies)} unbesetzt`)}${t(160, 110, `${fmtInt(r.reorient)} Personen müssen sich neu orientieren · Fachkraftanteil ${fmt(r.skilledShare)} %`)}`;
      return `${svg(122, `Automatisierung: ${fmtInt(r.removed)} Stellen fallen weg, ${fmtInt(r.newSkilled)} entstehen neu`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Wegfallende einfache Stellen", `${fmtInt(r.removed)}`],
          ["Neue Fachkraftstellen", `${fmtInt(r.newSkilled)}`],
          ["Weitergebildete Betroffene", `${fmtInt(r.retrained)}`],
          ["Intern besetzt", `${fmtInt(r.filledInternally)}`],
          ["Unbesetzte neue Stellen", `${fmtInt(r.vacancies)}`],
          ["Müssen sich neu orientieren", `${fmtInt(r.reorient)}`],
        ],
      )}<p class="result">Orange: einfache Tätigkeiten · Blau: bisherige Fachkräfte · Grün: neue Stellen, intern besetzt · Rot: neue Stellen ohne passend qualifizierte Bewerber. Weiterbildung entscheidet, ob Betroffene die neuen Aufgaben übernehmen können.</p>`;
    }
  }
}

export function bindLab(kind: LabKind, onGoal: () => void) {
  const form = document.querySelector<HTMLFormElement>("#lab-form");
  const out = document.querySelector<HTMLElement>("#lab-result");
  const goal = document.querySelector<HTMLElement>("#lab-goal");
  if (!form || !out || !goal) return;
  const spec = LABS[kind];
  const read = (): Values =>
    Object.fromEntries(
      spec.controls.map((c) => {
        const raw =
          document.querySelector<HTMLInputElement | HTMLSelectElement>(`#lab-${c.id}`)?.value ?? "";
        return [c.id, c.options ? raw : Number(raw)];
      }),
    );
  const render = () => {
    if (!form.reportValidity()) return;
    const values = read();
    try {
      out.innerHTML = renderResult(kind, values);
    } catch (error) {
      out.textContent = error instanceof Error ? error.message : "Eingaben prüfen.";
    }
    const reached = goalReached(kind, values);
    goal.classList.toggle("done", reached);
    goal.innerHTML = `<span aria-hidden="true">${reached ? "✓" : "○"}</span> ${reached ? "Ziel erreicht: " : "Ziel: "}${esc(spec.goal)}`;
    if (reached) onGoal();
  };
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
  });
  document.querySelector("#lab-reset")?.addEventListener("click", () => {
    for (const c of spec.controls) {
      const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`#lab-${c.id}`);
      if (el) el.value = String(spec.defaults[c.id]);
    }
    render();
  });
  render();
}
