import { STEP_ICONS } from "./figures/draw";
import type { LabKind } from "./model/types";
import {
  apprenticeWeek,
  automationShift,
  careerProfileMatch,
  fmt,
  fmtInt,
  giroMonth,
  INVESTMENTS,
  investmentMix,
  loanPlan,
  pensionBalance,
  personnelPlan,
  productTest,
  purchasingPower,
  qualitySample,
  TEST_CRITERIA,
  toolCompare,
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
const yesNo = (id: string, title: string): Control => ({
  id,
  title,
  options: [
    ["nein", "nein"],
    ["ja", "ja"],
  ],
});

/** Every lab starts from these values; none of them meets the lab's goal. */
export const LABS: Record<LabKind, LabSpec> = {
  productTest: {
    description:
      "Drei Kopfhörer haben feste Punkte (1 bis 5) in vier Kriterien. Du legst die Gewichtung fest; das Gesamturteil ist die Summe aus Punkte mal Gewicht.",
    goal: "Lege eine gültige Gewichtung fest (zusammen 100 %, jedes Kriterium mindestens 10 %), bei der Kopfhörer B allein Testsieger wird.",
    controls: [
      n("w0", "Gewicht Klang (%)", 0, 60, 5),
      n("w1", "Gewicht Akku (%)", 0, 60, 5),
      n("w2", "Gewicht Verarbeitung (%)", 0, 60, 5),
      n("w3", "Gewicht Preis (%)", 0, 60, 5),
    ],
    defaults: { w0: 40, w1: 20, w2: 20, w3: 20 },
  },
  automationShift: {
    description:
      "Ein Logistikzentrum hat 50 Stellen für einfache Tätigkeiten und 50 Fachkraftstellen. Automatisierung ersetzt einfache Tätigkeiten und schafft neue Fachkraftstellen; besetzen kann sie nur, wer weitergebildet ist.",
    goal: "Automatisiere mindestens 40 % der einfachen Tätigkeiten bei unverändert 6 neuen Fachkraftstellen je 10 wegfallende Stellen, sodass keine neue Stelle unbesetzt bleibt und höchstens 10 Personen sich neu orientieren müssen.",
    controls: [
      n("automation", "Automatisierte einfache Tätigkeiten (%)", 0, 80, 10),
      n("retrain", "Weitergebildete Betroffene (%)", 0, 100, 10),
      n("newJobs", "Neue Fachkraftstellen je 10 wegfallende", 0, 10, 1),
    ],
    defaults: { automation: 20, retrain: 0, newJobs: 6 },
  },
  profileMatch: {
    description:
      "Vergleiche ein persönliches Profil (1 bis 6 Punkte je Bereich) mit den Anforderungsprofilen von drei Ausbildungsberufen. Die Passung sinkt mit jedem Punkt Abstand um 5 %.",
    goal: "Finde ein Profil, das zu mindestens einem der drei Ausbildungsberufe eine Passung von mindestens 90 % erreicht.",
    controls: [
      n("tech", "Technik und Handwerk (1–6)", 1, 6, 1),
      n("social", "Kommunikation und Kundenkontakt (1–6)", 1, 6, 1),
      n("care", "Sorgfalt und Genauigkeit (1–6)", 1, 6, 1),
      n("logic", "Rechnen und Logik (1–6)", 1, 6, 1),
    ],
    defaults: { tech: 2, social: 2, care: 3, logic: 6 },
  },
  personnelPlan: {
    description:
      "Personalplanung für einen Monat: Aus den Auftragsstunden und den tatsächlich verfügbaren Stunden je Vollzeitkraft (160 Std. minus Ausfall) ergibt sich der Bedarf. 17 Personen sind beschäftigt; Neueinstellungen kosten Bruttolohn plus Arbeitgeberanteil.",
    goal: "Decke bei unveränderten Aufträgen (2.880 Std.), Ausfallquote (10 %), Bruttolohn (2.800 €) und Arbeitgeberanteil (21 %) den Personalbedarf, ohne dass die Personalkosten 70.000 € im Monat übersteigen.",
    controls: [
      n("orders", "Auftragsstunden im Monat", 1600, 4000, 160),
      n("absence", "Ausfall durch Urlaub und Krankheit (%)", 0, 20, 5),
      n("hires", "Neueinstellungen", 0, 8, 1),
      n("gross", "Bruttolohn je Person (Euro)", 2400, 4000, 100),
      n("employer", "Arbeitgeberanteil (%)", 15, 25, 1),
    ],
    defaults: { orders: 2880, absence: 10, hires: 0, gross: 2800, employer: 21 },
  },
  giroMonth: {
    description:
      "Ein Monat auf dem Girokonto einer Auszubildenden: Ausbildungsvergütung als Gutschrift, Miete per Dauerauftrag, Handy und Strom per Lastschrift, eine Sparrate und Kartenzahlungen. Unter null greift der Dispo mit 12 % Zinsen.",
    goal: "Spare bei unverändertem Anfangsstand (50 €), unveränderter Vergütung (1.000 €), Miete (250 €) und Lastschriften (50 €) mindestens 75 € im Monat, ohne dass das Konto ins Minus rutscht.",
    controls: [
      n("start", "Kontostand am Monatsanfang (Euro)", 0, 500, 10),
      n("income", "Gutschrift Ausbildungsvergütung (Euro)", 800, 1400, 10),
      n("rent", "Dauerauftrag Miete (Euro)", 0, 600, 10),
      n("saving", "Dauerauftrag Sparrate (Euro)", 0, 200, 25),
      n("debits", "Lastschriften Handy und Strom (Euro)", 0, 200, 5),
      n("card", "Kartenzahlungen (Euro)", 0, 1200, 10),
    ],
    defaults: { start: 50, income: 1000, rent: 250, saving: 0, debits: 50, card: 700 },
  },
  investmentMix: {
    description:
      "Verteile 100 % deiner Ersparnis auf drei Anlagen. Die Modellwerte sind angenommen: Tagesgeld 1,5 %, Festgeld 2,5 %, Aktienfonds im Schnitt 6 %, in einem schlechten Jahr aber −25 %.",
    goal: "Finde eine Aufteilung (zusammen 100 %) mit mindestens 3 % erwarteter Rendite, höchstens 5 % Verlust in einem schlechten Jahr und mindestens 20 % Tagesgeld als Notgroschen.",
    controls: [
      n("day", "Tagesgeld (%)", 0, 100, 10),
      n("fixed", "Festgeld (%)", 0, 100, 10),
      n("stock", "Aktienfonds (%)", 0, 100, 10),
    ],
    defaults: { day: 100, fixed: 0, stock: 0 },
  },
  loanCompare: {
    description:
      "Ratenkredit für einen gebrauchten Roller: Betrag, Laufzeit und effektiver Jahreszins bestimmen die Monatsrate und die Kreditkosten.",
    goal: "Finanziere unverändert 3.000 € so, dass die Monatsrate höchstens 100 € beträgt und die Kreditkosten höchstens 250 €.",
    controls: [
      n("amount", "Kreditbetrag (Euro)", 500, 6000, 500),
      n("months", "Laufzeit (Monate)", 6, 60, 6),
      {
        id: "rate",
        title: "Effektiver Jahreszins",
        options: [
          ["49", "4,9 % (Bank)"],
          ["79", "7,9 % (Onlinebank)"],
          ["129", "12,9 % (Händlerfinanzierung)"],
        ],
      },
    ],
    defaults: { amount: 3000, months: 12, rate: "129" },
  },
  pensionBalance: {
    description:
      "Umlageverfahren im Lernmodell: Die Beiträge der Beschäftigten zahlen die Renten, soweit der Bundeszuschuss sie nicht deckt. Daraus ergibt sich der nötige Beitragssatz.",
    goal: "Bringe den nötigen Beitragssatz auf höchstens 20 %, ohne die Zahl der Rentenbeziehenden (24 Mio.), die Durchschnittsrente (1.200 €) oder den Bundeszuschuss (25 %) zu ändern.",
    controls: [
      n("contributors", "Beitragszahlende (Mio.)", 26, 36, 1),
      n("pensioners", "Rentenbeziehende (Mio.)", 20, 28, 1),
      n("pension", "Durchschnittsrente (Euro)", 1000, 1500, 50),
      n("wage", "Durchschnittslohn (Euro)", 3000, 4000, 100),
      n("federal", "Bundeszuschuss (%)", 15, 35, 5),
    ],
    defaults: { contributors: 30, pensioners: 24, pension: 1200, wage: 3400, federal: 25 },
  },
  purchasingPower: {
    description:
      "Ersparnis mit Zinseszins und steigenden Preisen: Das Modell rechnet den Endbetrag in Preise von heute um und zeigt so die reale Kaufkraft.",
    goal: "Erhalte bei unverändertem Betrag (1.000 €), unveränderter Inflationsrate (3 %) und Dauer (5 Jahre) die Kaufkraft deiner Ersparnis vollständig.",
    controls: [
      n("amount", "Ersparnis (Euro)", 500, 5000, 500),
      n("interest", "Zinssatz (%)", 0, 6, 0.5),
      n("inflation", "Inflationsrate (%)", 0, 8, 0.5),
      n("years", "Dauer (Jahre)", 1, 20, 1),
    ],
    defaults: { amount: 1000, interest: 0.5, inflation: 3, years: 5 },
  },
  apprenticeWeek: {
    description:
      "Wochenplan einer Auszubildenden in einer Bäckerei: Beginn, tägliche Arbeitszeit und Arbeitstage im Betrieb; ein langer Berufsschultag zählt mit 8 Stunden. Die Pause ergibt sich aus § 11 JArbSchG.",
    goal: "Plane für eine 16‑Jährige mit langem Berufsschultag eine zulässige Woche mit genau 40 Stunden, die spätestens um 5 Uhr beginnt.",
    controls: [
      n("age", "Alter (Jahre)", 15, 17, 1),
      n("start", "Arbeitsbeginn (Uhr)", 3, 9, 0.5),
      n("daily", "Arbeitszeit je Betriebstag (Std.)", 4, 10, 0.5),
      n("days", "Arbeitstage im Betrieb", 1, 6, 1),
      yesNo("school", "Langer Berufsschultag in der Woche"),
    ],
    defaults: { age: 16, start: 4, daily: 8.5, days: 5, school: "ja" },
  },
  toolCompare: {
    description:
      "Streichen im Projekt: Rolle oder gemietetes Farbsprühgerät? Das Sprühgerät ist schneller, braucht aber Zeit zum Abkleben und Reinigen, kostet Miete und verliert Farbe durch Sprühnebel.",
    goal: "Finde bei unveränderten Leistungen (Rolle 10 m²/Std., Sprühgerät 40 m²/Std.), Miete (45 €), Farbpreis (0,60 €/m²) und Sprühverlust (30 %) eine Fläche, bei der das Sprühgerät mindestens 4 Stunden spart.",
    controls: [
      n("area", "Wandfläche (m²)", 20, 200, 20),
      n("roller", "Leistung Rolle (m² je Std.)", 6, 14, 1),
      n("spray", "Leistung Sprühgerät (m² je Std.)", 20, 60, 5),
      n("setup", "Abkleben und Reinigen (Std.)", 1, 4, 0.5),
      n("rent", "Miete Sprühgerät (Euro je Tag)", 20, 80, 5),
      n("paint", "Farbe (Euro je m²)", 0.4, 1.2, 0.1),
      n("overspray", "Sprühverlust (%)", 10, 50, 5),
    ],
    defaults: { area: 40, roller: 10, spray: 40, setup: 2, rent: 45, paint: 0.6, overspray: 30 },
  },
  qualityControl: {
    description:
      "Abfüllung von Müslipackungen: Sollwert 500 g, Toleranz ± 5 g. Eine Stichprobe von 20 Packungen zeigt, wie Einstellung und Streuung der Maschine die Ausschussquote bestimmen.",
    goal: "Stelle die Abfüllmaschine so ein, dass in der Stichprobe höchstens 5 % Ausschuss entstehen.",
    controls: [
      n("setpoint", "Eingestellte Füllmenge (g)", 490, 510, 1),
      n("spread", "Streuung der Maschine (g)", 1, 8, 0.5),
    ],
    defaults: { setpoint: 496, spread: 6 },
  },
};

const num = (v: Values, id: string) => Number(v[id]);
const yes = (v: Values, id: string) => v[id] === "ja";
const same = (v: Values, kind: LabKind, ids: string[]) =>
  ids.every((id) => String(v[id]) === String(LABS[kind].defaults[id]));
const weights = (v: Values): [number, number, number, number] => [num(v, "w0"), num(v, "w1"), num(v, "w2"), num(v, "w3")];

/** Whether the learner reached the lab's goal; tests prove each goal reachable and unmet at the start. */
export function goalReached(kind: LabKind, v: Values): boolean {
  try {
    switch (kind) {
      case "productTest": {
        const r = productTest(weights(v));
        return r.valid && r.winner === "Kopfhörer B";
      }
      case "automationShift": {
        const r = automationShift(num(v, "automation"), num(v, "retrain"), num(v, "newJobs"));
        return same(v, kind, ["newJobs"]) && num(v, "automation") >= 40 && r.vacancies === 0 && r.reorient <= 10;
      }
      case "profileMatch": {
        const m = careerProfileMatch(num(v, "tech"), num(v, "social"), num(v, "care"), num(v, "logic"));
        return (m[0]?.fitPct ?? 0) >= 90;
      }
      case "personnelPlan": {
        const r = personnelPlan(num(v, "orders"), 160, num(v, "absence"), 17, num(v, "hires"), num(v, "gross"), num(v, "employer"));
        return same(v, kind, ["orders", "absence", "gross", "employer"]) && r.covered && r.cost <= 70000;
      }
      case "giroMonth": {
        const r = giroMonth(num(v, "start"), num(v, "income"), num(v, "rent"), num(v, "saving"), num(v, "debits"), num(v, "card"));
        return same(v, kind, ["start", "income", "rent", "debits"]) && num(v, "saving") >= 75 && r.end >= 0;
      }
      case "investmentMix": {
        const r = investmentMix(num(v, "day"), num(v, "fixed"), num(v, "stock"));
        return r.sum === 100 && r.expected >= 3 && r.worst >= -5 && r.liquid >= 20;
      }
      case "loanCompare": {
        const r = loanPlan(num(v, "amount"), num(v, "months"), num(v, "rate") / 10);
        return same(v, kind, ["amount"]) && r.payment <= 100 && r.interest <= 250;
      }
      case "pensionBalance": {
        const r = pensionBalance(num(v, "contributors"), num(v, "pensioners"), num(v, "pension"), num(v, "wage"), num(v, "federal"));
        return same(v, kind, ["pensioners", "pension", "federal"]) && r.rate <= 20;
      }
      case "purchasingPower": {
        const r = purchasingPower(num(v, "amount"), num(v, "interest"), num(v, "inflation"), num(v, "years"));
        return same(v, kind, ["amount", "inflation", "years"]) && r.real >= num(v, "amount");
      }
      case "apprenticeWeek": {
        const r = apprenticeWeek(num(v, "age"), num(v, "start"), num(v, "daily"), num(v, "days"), yes(v, "school"));
        return same(v, kind, ["age", "school"]) && r.allowed && r.weekly === 40 && num(v, "start") <= 5;
      }
      case "toolCompare": {
        const r = toolCompare(num(v, "area"), num(v, "roller"), num(v, "spray"), num(v, "setup"), num(v, "rent"), num(v, "paint"), num(v, "overspray"));
        return same(v, kind, ["roller", "spray", "rent", "paint", "overspray"]) && r.hoursSaved >= 4;
      }
      case "qualityControl": {
        const r = qualitySample(num(v, "setpoint"), num(v, "spread"));
        return r.defectPct <= 5;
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
const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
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
    case "productTest": {
      const w = weights(v);
      const r = productTest(w);
      const body = `${barRows(
        r.ranking.map((p) => [p.name, p.score, p.name === r.winner ? "v-green" : "v-blue", `${fmt(p.score)} Punkte`]),
        5,
      )}${t(20, 126, `Gewichte: ${TEST_CRITERIA.map((c, i) => `${c} ${fmtInt(w[i])} %`).join(" · ")} · Summe ${fmtInt(r.sum)} %`)}`;
      return `${svg(138, `Testurteil: Sieger ${r.winner}`, body)}${table(
        ["Produkt", ...TEST_CRITERIA, "Gesamt"],
        r.ranking.map((p) => [p.name, ...p.points.map((x) => String(x)), fmt(p.score)]),
      )}<p class="result">${r.valid ? `Gültige Gewichtung. Testsieger: <strong>${esc(r.winner)}</strong>.` : `Ungültige Gewichtung: Die Gewichte müssen zusammen 100 % ergeben (jetzt ${fmtInt(r.sum)} %) und jedes mindestens 10 % betragen.`}</p>`;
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

    case "profileMatch": {
      const m = careerProfileMatch(num(v, "tech"), num(v, "social"), num(v, "care"), num(v, "logic"));
      const body = m
        .map((c, i) => {
          const y = 8 + i * 42;
          const cls = c.fitPct >= 90 ? "v-green" : c.fitPct >= 70 ? "v-gold" : "v-coral";
          return `${t(20, y + 12, `${c.name} (${c.body})`)}${bar(20, y + 18, 300, 18, "v-soft-fill")}${bar(20, y + 18, (c.fitPct / 100) * 300, 18, cls)}${t(330, y + 32, `${fmtInt(c.fitPct)} %`)}`;
        })
        .join("");
      return `${svg(136, `Profilvergleich: beste Passung ${fmtInt(m[0].fitPct)} %`, body)}${table(
        ["Ausbildungsberuf", "Anforderungen (T/K/S/R)", "Abstand", "Passung"],
        m.map((c) => [c.name, c.weights.join(" / "), `${c.distance} Punkte`, `${fmt(c.fitPct)} %`]),
      )}<p class="result">Beste Passung: <strong>${esc(m[0].name)}</strong> mit ${fmt(m[0].fitPct)} %. Das Modell ersetzt keine Entscheidung; prüfe die Anforderungen im BERUFENET und im Praktikum.</p>`;
    }

    case "personnelPlan": {
      const r = personnelPlan(num(v, "orders"), 160, num(v, "absence"), 17, num(v, "hires"), num(v, "gross"), num(v, "employer"));
      const need = finite(r.need);
      const maxP = Math.max(1, need, r.have);
      const s = 300 / maxP;
      const body = `${t(150, 27, "Bedarf", "end")}${bar(158, 10, need * s, 24, "v-orange")}${t(164 + clampW(need * s), 27, `${fmtInt(need)} Personen`)}${t(150, 61, "Vorhanden", "end")}${bar(158, 44, 17 * s, 24, "v-blue")}${bar(158 + clampW(17 * s), 44, num(v, "hires") * s, 24, "v-green")}${t(164 + Math.min(300, clampW(17 * s) + clampW(num(v, "hires") * s)), 61, `${fmtInt(r.have)} Personen`)}${t(158, 96, `Personalkosten ${fmt(r.cost)} € im Monat · je Person ${fmt(r.costPerPerson)} €`)}`;
      return `${svg(108, `Personalplanung: Bedarf ${fmtInt(need)}, vorhanden ${fmtInt(r.have)}`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Verfügbare Stunden je Person", `${fmt(r.productive)} Std.`],
          ["Personalbedarf (aufgerundet)", `${fmtInt(need)} Personen`],
          ["Beschäftigte plus Neueinstellungen", `${fmtInt(r.have)} Personen`],
          ["Kosten je Person (Brutto + Arbeitgeberanteil)", `${fmt(r.costPerPerson)} €`],
          ["Personalkosten im Monat", `${fmt(r.cost)} €`],
        ],
      )}<p class="result">${r.covered ? "Der Bedarf ist gedeckt." : `Es fehlen ${fmtInt(finite(r.gap))} Person(en).`} Der Arbeitgeberanteil ist ein angenommener Wert für Sozialversicherung und weitere Kosten.</p>`;
    }

    case "giroMonth": {
      const start = num(v, "start");
      const income = num(v, "income");
      const r = giroMonth(start, income, num(v, "rent"), num(v, "saving"), num(v, "debits"), num(v, "card"));
      const total = Math.max(1, start + income, r.outgoing);
      const s = 300 / total;
      let x = 158;
      const out = (
        [
          [num(v, "rent"), "v-purple"],
          [num(v, "saving"), "v-green"],
          [num(v, "debits"), "v-gold"],
          [num(v, "card"), "v-orange"],
        ] as Array<[number, string]>
      )
        .map(([val, cls]) => {
          const html = bar(x, 44, val * s, 24, cls);
          x += clampW(val * s);
          return html;
        })
        .join("");
      const body = `${t(150, 27, "Verfügbar", "end")}${bar(158, 10, start * s, 24, "v-teal")}${bar(158 + clampW(start * s), 10, income * s, 24, "v-blue")}${t(150, 61, "Belastungen", "end")}${out}${t(158, 96, `Kontostand am Monatsende: ${fmt(r.end)} €${r.overdrawn ? ` · Dispozinsen etwa ${fmt(r.dispoInterest)} € im Monat` : ""}`)}`;
      return `${svg(108, `Girokonto: Monatsende ${fmt(r.end)} €`, body)}${table(
        ["Buchung", "Verfahren", "Euro"],
        [
          ["Anfangsstand", "", fmt(start)],
          ["+ Ausbildungsvergütung", "Gutschrift (Überweisung)", fmt(income)],
          ["− Miete", "Dauerauftrag", fmt(num(v, "rent"))],
          ["− Sparrate", "Dauerauftrag", fmt(num(v, "saving"))],
          ["− Handy und Strom", "Lastschrift", fmt(num(v, "debits"))],
          ["− Einkäufe", "Kartenzahlung", fmt(num(v, "card"))],
          ["= Monatsende", "", fmt(r.end)],
        ],
      )}<p class="result">${r.overdrawn ? `Das Konto ist mit ${fmt(-r.end)} € im Minus; der Dispo kostet bei 12 % etwa ${fmt(r.dispoInterest)} € pro Monat.` : "Das Konto bleibt im Plus."}</p>`;
    }

    case "investmentMix": {
      const r = investmentMix(num(v, "day"), num(v, "fixed"), num(v, "stock"));
      const shares = [num(v, "day"), num(v, "fixed"), num(v, "stock")];
      const classes = ["v-teal", "v-blue", "v-purple"];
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
      const body = `${stack}${t(20, 52, "Tagesgeld (türkis) · Festgeld (blau) · Aktienfonds (lila)")}<line x1="${zero}" y1="62" x2="${zero}" y2="120" class="v-outline"/>${mark(66, r.expected, "erwartet", "v-green")}${mark(94, r.worst, "schlechtes Jahr", "v-coral")}`;
      return `${svg(128, `Anlagemix: erwartet ${fmt(r.expected)} %, schlechtes Jahr ${fmt(r.worst)} %`, body)}${table(
        ["Anlage", "Anteil", "Erwartet", "Schlechtes Jahr"],
        INVESTMENTS.map((inv, i) => [inv.name, `${fmtInt(shares[i])} %`, `${fmt(inv.expected)} %`, `${fmt(inv.worst)} %`]),
      )}<p class="result">${r.sum === 100 ? "" : `Die Anteile ergeben ${fmtInt(r.sum)} % statt 100 %. `}Erwartete Rendite ${fmt(r.expected)} %, im schlechten Jahr ${fmt(r.worst)} %, sofort verfügbar ${fmtInt(r.liquid)} %. Die Modellwerte sind angenommen, keine Prognose.</p>`;
    }

    case "loanCompare": {
      const amount = num(v, "amount");
      const months = num(v, "months");
      const rate = num(v, "rate") / 10;
      const r = loanPlan(amount, months, rate);
      const maxVal = Math.max(1, r.total);
      const s = 300 / maxVal;
      const body = `${t(150, 27, "Rückzahlung", "end")}${bar(158, 10, amount * s, 24, "v-blue")}${bar(158 + clampW(amount * s), 10, r.interest * s, 24, "v-coral")}${t(164 + Math.min(300, clampW(amount * s) + clampW(r.interest * s)), 27, `${fmt(r.total)} €`)}${t(150, 61, "Monatsrate", "end")}${bar(158, 44, (r.payment / Math.max(1, amount)) * 300 * 4, 24, r.payment <= 100 ? "v-green" : "v-orange")}${t(164 + clampW((r.payment / Math.max(1, amount)) * 300 * 4), 61, `${fmt(r.payment)} €`)}${t(158, 96, `${fmtInt(months)} Raten zu ${fmt(rate, 1)} % effektiv · Kreditkosten ${fmt(r.interest)} €`)}`;
      return `${svg(108, `Ratenkredit: Rate ${fmt(r.payment)} €, Kosten ${fmt(r.interest)} €`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Kreditbetrag", `${fmt(amount)} €`],
          ["Effektiver Jahreszins", `${fmt(rate, 1)} %`],
          ["Laufzeit", `${fmtInt(months)} Monate`],
          ["Monatsrate", `${fmt(r.payment)} €`],
          ["Rückzahlung insgesamt", `${fmt(r.total)} €`],
          ["Kreditkosten", `${fmt(r.interest)} €`],
        ],
      )}<p class="result">Eine längere Laufzeit senkt die Rate, erhöht aber die Kosten; ein niedrigerer Zins senkt beides. Prüfe immer, ob die Rate dauerhaft in dein Budget passt.</p>`;
    }

    case "pensionBalance": {
      const r = pensionBalance(num(v, "contributors"), num(v, "pensioners"), num(v, "pension"), num(v, "wage"), num(v, "federal"));
      const rate = finite(r.rate);
      const people = Math.max(1, num(v, "contributors"), num(v, "pensioners"));
      const body = `${barRows(
        [
          ["Beitragszahlende", num(v, "contributors"), "v-blue", `${fmtInt(num(v, "contributors"))} Mio.`],
          ["Rentenbeziehende", num(v, "pensioners"), "v-orange", `${fmtInt(num(v, "pensioners"))} Mio.`],
        ],
        people,
      )}${t(150, 101, "Beitragssatz", "end")}${bar(158, 84, (Math.min(30, rate) / 30) * 300, 22, rate <= 20 ? "v-green" : "v-coral")}${t(164 + clampW((Math.min(30, rate) / 30) * 300), 100, `${fmt(rate)} %`)}`;
      return `${svg(118, `Rentenversicherung im Modell: Beitragssatz ${fmt(rate)} %`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Rentenausgaben im Monat", `${fmt(r.pensions / 1000)} Mrd. €`],
          ["davon aus Beiträgen", `${fmt(r.fromContributions / 1000)} Mrd. €`],
          ["Lohnsumme der Beitragszahlenden", `${fmt(r.wageSum / 1000)} Mrd. €`],
          ["Nötiger Beitragssatz", `${fmt(rate)} %`],
          ["Beitragszahlende je Rentenbezieher", fmt(finite(r.ratio))],
        ],
      )}<p class="result">Je weniger Beitragszahlende auf eine Rentnerin oder einen Rentner kommen, desto höher muss der Beitragssatz sein. Das Modell ist stark vereinfacht; die echten Sätze nennt die Deutsche Rentenversicherung.</p>`;
    }

    case "purchasingPower": {
      const amount = num(v, "amount");
      const r = purchasingPower(amount, num(v, "interest"), num(v, "inflation"), num(v, "years"));
      const maxVal = Math.max(1, amount, r.nominal, r.real);
      const body = barRows(
        [
          ["Heute", amount, "v-blue", `${fmt(amount)} €`],
          ["Kontostand später", r.nominal, "v-teal", `${fmt(r.nominal)} €`],
          ["Kaufkraft in Preisen von heute", r.real, r.real >= amount ? "v-green" : "v-coral", `${fmt(r.real)} €`],
        ],
        maxVal,
      );
      return `${svg(118, `Kaufkraft: ${fmt(r.real)} € in Preisen von heute`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Ersparnis heute", `${fmt(amount)} €`],
          ["Kontostand nach Zinseszins", `${fmt(r.nominal)} €`],
          ["Reale Kaufkraft (Preise von heute)", `${fmt(r.real)} €`],
          [r.loss >= 0 ? "Kaufkraftverlust" : "Kaufkraftgewinn", `${fmt(Math.abs(r.loss))} €`],
        ],
      )}<p class="result">${r.real >= amount ? "Die Zinsen gleichen die Inflation mindestens aus." : "Die Preise steigen schneller als dein Guthaben: Die Kaufkraft sinkt."}</p>`;
    }

    case "apprenticeWeek": {
      const start = num(v, "start");
      const r = apprenticeWeek(num(v, "age"), start, num(v, "daily"), num(v, "days"), yes(v, "school"));
      const hx = (h: number) => r1(60 + ((Math.max(2, Math.min(22, h)) - 2) / 20) * 440);
      const day = `<rect x="${hx(r.earliest)}" y="26" width="${r1(hx(20) - hx(r.earliest))}" height="34" rx="6" class="v-soft-fill"/>${t(hx(r.earliest), 20, `${r.earliest} Uhr`, "middle")}${t(hx(20), 20, "20 Uhr", "middle")}<rect x="${hx(start)}" y="32" width="${r1(Math.max(0, hx(r.endHour) - hx(start)))}" height="22" rx="4" class="${r.checks.start && r.checks.end ? "v-teal" : "v-coral"}"/>`;
      const items: Array<[string, boolean]> = [
        ["Beginn erlaubt", r.checks.start],
        ["≤ 8 Std./Tag", r.checks.daily],
        ["≤ 40 Std./Woche", r.checks.weekly],
        ["Ende ≤ 20 Uhr", r.checks.end],
        ["Schicht ≤ 10 Std.", r.checks.shift],
        ["≤ 5 Tage", r.checks.days],
      ];
      const checks = items
        .map(([name, ok], i) => {
          const x = 20 + (i % 3) * 170;
          const y = 72 + Math.floor(i / 3) * 34;
          return `<rect x="${x}" y="${y}" width="160" height="26" rx="13" class="${ok ? "v-green-fill" : "v-coral-fill"}"/>${t(x + 80, y + 17, `${ok ? "✓" : "✗"} ${name}`, "middle")}`;
        })
        .join("");
      const body = `${day}${checks}${t(20, 160, `${fmt(r.weekly)} Std. in der Woche an ${fmtInt(r.days)} Tagen · Pause ${r.pause} Min. · Ende ${clock(r.endHour)} Uhr`)}`;
      return `${svg(172, `Ausbildungswoche: ${fmt(r.weekly)} Stunden, ${r.allowed ? "zulässig" : "nicht zulässig"}`, body)}${table(
        ["Prüfpunkt (JArbSchG)", "Wert", "Status"],
        [
          ["Arbeitsbeginn (§ 14)", `${clock(start)} Uhr`, r.checks.start ? "ok" : `frühestens ${r.earliest} Uhr`],
          ["Arbeitsende (§ 14)", `${clock(r.endHour)} Uhr`, r.checks.end ? "ok" : "nach 20 Uhr"],
          ["Arbeitszeit täglich (§ 8)", `${fmt(num(v, "daily"))} Std.`, r.checks.daily ? "ok (≤ 8)" : "zu lang"],
          ["Wochenstunden mit Berufsschule (§§ 8, 9)", `${fmt(r.weekly)} Std.`, r.checks.weekly ? "ok (≤ 40)" : "zu viele"],
          ["Pause (§ 11)", `${r.pause} Min.`, "automatisch eingeplant"],
          ["Schichtzeit (§ 12)", `${fmt(r.shift)} Std.`, r.checks.shift ? "ok (≤ 10)" : "zu lang"],
          ["Tage mit Berufsschule (§ 15)", `${fmtInt(r.days)} Tage`, r.checks.days ? "ok (≤ 5)" : "zu viele"],
        ],
      )}<p class="result">${r.allowed ? "Der Plan erfüllt die geprüften Grenzen. Zusätzlich gelten 12 Stunden Freizeit zwischen zwei Arbeitstagen (§ 13) und das Beschäftigungsverbot vor Unterricht, der vor 9 Uhr beginnt (§ 9)." : `Nicht zulässig: ${r.violations.join(" · ")}.`}</p>`;
    }

    case "toolCompare": {
      const r = toolCompare(num(v, "area"), num(v, "roller"), num(v, "spray"), num(v, "setup"), num(v, "rent"), num(v, "paint"), num(v, "overspray"));
      const hMax = Math.max(1, r.rollerHours, r.sprayHours);
      const cMax = Math.max(1, r.rollerCost, r.sprayCost);
      const hs = 130 / hMax;
      const cs = 130 / cMax;
      const col = (x: number, label: string, h: number, c: number, cls: string) =>
        `${t(x + 60, 20, label, "middle", "small")}<rect x="${x}" y="${r1(140 - h * hs)}" width="50" height="${r1(h * hs)}" rx="4" class="${cls}"/>${t(x + 25, r1(134 - h * hs), `${fmt(h)} Std.`, "middle")}<rect x="${x + 70}" y="${r1(140 - c * cs)}" width="50" height="${r1(c * cs)}" rx="4" class="v-gold"/>${t(x + 95, r1(134 - c * cs), `${fmt(c)} €`, "middle")}`;
      const body = `${col(60, "Rolle", r.rollerHours, r.rollerCost, "v-blue")}${col(320, "Sprühgerät", r.sprayHours, r.sprayCost, "v-purple")}<line x1="40" y1="140" x2="520" y2="140" class="v-outline"/>${t(270, 162, `Zeitersparnis ${fmt(r.hoursSaved)} Std. · Mehrkosten ${fmt(r.extraCost)} €`, "middle")}`;
      return `${svg(172, `Rolle ${fmt(r.rollerHours)} Std., Sprühgerät ${fmt(r.sprayHours)} Std.`, body)}${table(
        ["Verfahren", "Zeit", "Kosten"],
        [
          ["Rolle", `${fmt(r.rollerHours)} Std.`, `${fmt(r.rollerCost)} €`],
          ["Sprühgerät (mit Abkleben und Miete)", `${fmt(r.sprayHours)} Std.`, `${fmt(r.sprayCost)} €`],
        ],
      )}<p class="result">${r.hoursSaved > 0 ? `Das Sprühgerät spart ${fmt(r.hoursSaved)} Std. für ${fmt(r.extraCost)} € Mehrkosten, also ${fmt(finite(r.costPerHourSaved))} € je gesparte Stunde.` : "Bei dieser Fläche spart das Sprühgerät keine Zeit: Abkleben und Reinigen fressen den Vorteil auf."} Qualität, Sicherheit und Farbnebel gehören ebenfalls in die Bewertung.</p>`;
    }

    case "qualityControl": {
      const r = qualitySample(num(v, "setpoint"), num(v, "spread"));
      const gx = (g: number) => r1(40 + ((Math.max(480, Math.min(520, g)) - 480) / 40) * 460);
      const dots = r.values
        .map((g, i) => {
          const bad = Math.abs(g - 500) > 5;
          return `<circle cx="${gx(g)}" cy="${60 + (i % 4) * 12}" r="5" class="${bad ? "v-coral" : "v-green"}"/>`;
        })
        .join("");
      const body = `<rect x="${gx(495)}" y="40" width="${r1(gx(505) - gx(495))}" height="70" class="v-green-fill"/>${t(gx(495), 30, "495 g", "middle")}${t(gx(500), 30, "Soll 500 g", "middle")}${t(gx(505), 30, "505 g", "middle")}<line x1="${gx(500)}" y1="40" x2="${gx(500)}" y2="110" class="v-outline-thick"/>${dots}${t(40, 134, `${fmtInt(r.defects)} von 20 Packungen außerhalb der Toleranz · Ausschussquote ${fmt(r.defectPct)} % · Mittelwert ${fmt(r.mean)} g`)}`;
      return `${svg(146, `Stichprobe: Ausschussquote ${fmt(r.defectPct)} %`, body)}${table(
        ["Kennzahl", "Wert"],
        [
          ["Eingestellte Füllmenge", `${fmt(num(v, "setpoint"), 0)} g`],
          ["Mittelwert der Stichprobe", `${fmt(r.mean)} g`],
          ["Leichteste / schwerste Packung", `${fmt(Math.min(...r.values))} g / ${fmt(Math.max(...r.values))} g`],
          ["Fehlerhafte Packungen", `${fmtInt(r.defects)} von 20`],
          ["Ausschussquote", `${fmt(r.defectPct)} %`],
        ],
      )}<p class="result">Ein falscher Sollwert verschiebt alle Packungen, eine große Streuung verteilt sie breit. Unternehmen stellen die Maschine nach und warten sie, bis die Stichprobe in der Toleranz liegt.</p>`;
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
