import { LIMITS, type ModuleKey, R, WEIGHTED } from "../data/rechtsstand";
import { badge, type FigureDef, FILL, glyph, hotspot, lines, svg, type Tone } from "./kit";

/** One colour per module, the same in the picture of the day and in the calculator; green and red stay free for verdicts. */
export const MODULE_FILL: Readonly<Record<ModuleKey, string>> = {
  selfCare: "var(--viz-a)",
  illness: "var(--viz-b)",
  mind: "var(--viz-c)",
  behaviour: "var(--viz-c)",
  daily: "var(--gold)",
  mobility: "var(--muted)",
};

/** Hilde's day: when someone helps, and in which module of the assessment it belongs. Hours run from 6 to 30 (6 the next morning). */
export const CARE_DAY: readonly {
  readonly module: ModuleKey;
  readonly name: readonly string[];
  readonly marks: readonly (readonly [number, string])[];
}[] = [
  { module: "selfCare", name: ["Selbstversorgung"], marks: [[9, "waschen, anziehen"], [19.5, "ausziehen"]] },
  { module: "illness", name: ["Umgang mit", "der Krankheit"], marks: [[8.5, "Tabletten"], [18, "Tabletten"]] },
  { module: "mind", name: ["Verstehen und", "Verhalten"], marks: [[15, "Tag vergessen"]] },
  { module: "daily", name: ["Alltag und", "Kontakte"], marks: [[11, "Tag planen"], [16.5, "Besuch"]] },
  { module: "mobility", name: ["Mobilität"], marks: [[8, "aufstehen"], [21.5, "hinlegen"]] },
];
export const DAY_FROM = 6;
export const DAY_X0 = 160;
export const DAY_PX = 16;
export const dayX = (hour: number): number => DAY_X0 + (hour - DAY_FROM) * DAY_PX;

const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;
interface Brick {
  readonly day: number;
  readonly from: number;
  readonly rows: number;
}
/** Bricks of the week by part; the empty cells are Ayşe's. Rows: morning, midday, evening. */
export const WEEK_BRICKS: readonly { readonly name: string; readonly cells: readonly Brick[]; readonly tone: Tone }[] = [
  { name: "Pflegedienst", cells: [{ day: 0, from: 0, rows: 1 }, { day: 2, from: 0, rows: 1 }, { day: 4, from: 0, rows: 1 }], tone: "a" },
  { name: "Tagespflege", cells: [{ day: 1, from: 0, rows: 2 }, { day: 3, from: 0, rows: 2 }], tone: "b" },
  { name: "Alltagshilfe", cells: [{ day: 4, from: 1, rows: 1 }], tone: "c" },
  { name: "Toni", cells: [{ day: 6, from: 1, rows: 2 }], tone: "ok" },
];

/** Months on the axis of the leave timeline; ten working days are two calendar weeks. */
export const monthX = (months: number): number => 32 + months * 27;
export const LEAVES: readonly { readonly name: string; readonly months: number; readonly rule: string; readonly tone: Tone }[] = [
  { name: "Kurze Auszeit im Akutfall", months: 0.46, rule: "jeder Betrieb, nur nahe Angehörige", tone: "warn" },
  { name: "Pflegezeit", months: 6, rule: `Betriebe mit ${R.pflegezeitAb}`, tone: "a" },
  { name: "Familienpflegezeit", months: 24, rule: `Betriebe mit ${R.familienpflegezeitAb}`, tone: "b" },
  { name: "Beiträge für die Rente", months: 24, rule: `ab Pflegegrad 2, höchstens ${LIMITS.pensionMaxWork} Stunden Arbeit je Woche`, tone: "ok" },
];

const PATH: readonly { readonly when: string; readonly name: string; readonly rows: readonly string[]; readonly tone: Tone }[] = [
  { when: "Vorher", name: "Packen", rows: ["Medikationsplan,", "Brille, Hörgerät,", "Uhr, Foto,", "Kopien"], tone: "a" },
  { when: "Tag 1", name: "Ansagen", rows: ["Früheres Delir,", "Schlafmittel,", "Sozialdienst", "anfragen"], tone: "b" },
  { when: "Nach der OP", name: "Besuchen", rows: ["Kurz und oft,", "Hörgerät an,", "Tag nennen,", "Trinken klären"], tone: "c" },
  { when: "Vor der Entlassung", name: "Planen", rows: ["Pflegegrad,", "Hilfsmittel,", "wer hilft", "zu Hause?"], tone: "a" },
  { when: "Zu Hause", name: "Prüfen", rows: ["Alter und neuer", "Medikationsplan,", "Termin in", "der Praxis"], tone: "ok" },
];

export const LB4_FIGURES: Readonly<Record<string, FigureDef>> = {
  "care-day": {
    id: "care-day",
    title: "Hildes Tag und was davon zählt",
    caption: "Jeder Punkt ist eine Hilfe durch andere. Rechts steht, wie stark der Bereich in die Rechnung eingeht.",
    ariaLabel: "Fünf Zeilen: wann Hilde Hilfe braucht und wie stark der Bereich zählt",
    parts: [
      { id: "self", label: "Selbstversorgung", subtitle: "Waschen, Anziehen, Essen, Toilette", detail: "Dieser Bereich zählt am meisten. Schreib jede Handlung einzeln auf: Rücken waschen, Strümpfe anziehen, Knöpfe schließen." },
      { id: "illness", label: "Krankheit", subtitle: "Tabletten, Verbände, Arztbesuche", detail: "Auch kleine Handgriffe zählen, wenn Hilde sie nicht allein schafft: Tabletten bereitlegen, Blutdruck messen, zur Praxis begleiten." },
      { id: "mind", label: "Verstehen und Verhalten", subtitle: "Von beiden zählt nur der höhere Wert", detail: "Zum Verstehen gehört, ob Hilde Tag und Ort weiß und Gesprächen folgen kann. Zum Verhalten gehören Unruhe, Angst oder Abwehr." },
      { id: "daily", label: "Alltag und Kontakte", subtitle: "Den Tag gestalten, Menschen treffen", detail: "Kann Hilde den Tag planen, sich beschäftigen und Besuch verabreden? Oder muss immer jemand den Anstoß geben?" },
      { id: "move", label: "Mobilität", subtitle: "Aufstehen, gehen, Treppen steigen", detail: "Gemeint ist die Bewegung in der Wohnung. Wer mit einem Rollator allein zurechtkommt, gilt hier als selbständig." },
    ],
    renderSvg: (sel) => {
      const hours = [6, 12, 18, 24, 30];
      return svg(
        { aria: CARE_DAY.map((r) => `${r.name.join(" ")}: Hilfe bei ${r.marks.map((m) => m[1]).join(", ")}, Gewicht ${WEIGHTED[r.module][4]} %`).join(". "), height: 336 },
        `${hours.map((h) => `<text x="${dayX(h)}" y="30" text-anchor="middle" class="svg-sub">${h > 24 ? h - 24 : h === 24 ? 0 : h} Uhr</text>`).join("")}
        <text x="622" y="30" text-anchor="middle" class="svg-small-strong">zählt mit</text>
        ${CARE_DAY.map((r, i) => {
          const y = 42 + i * 57;
          const w = WEIGHTED[r.module][4];
          return `<g ${hotspot("care-day", i, sel, `${r.name.join(" ")}: Gewicht ${w} %`)}><rect x="16" y="${y}" width="688" height="51" rx="10" class="svg-card"/>
            ${lines(28, r.name.length > 1 ? y + 23 : y + 30, r.name, "svg-small-strong", "start", 16)}
            ${hours.map((h) => `<line x1="${dayX(h)}" y1="${y + 6}" x2="${dayX(h)}" y2="${y + 27}" class="svg-grid"/>`).join("")}
            ${r.marks.map(([h, t]) => `<circle data-hour="${h}" cx="${dayX(h)}" cy="${y + 17}" r="7" fill="${MODULE_FILL[r.module]}"/><text x="${dayX(h)}" y="${y + 40}" text-anchor="middle" class="svg-tiny">${t}</text>`).join("")}
            <rect data-weight="${w}" x="568" y="${y + 17}" width="${(w * 2).toFixed(0)}" height="17" rx="4" fill="${MODULE_FILL[r.module]}"/>
            <text x="${568 + w * 2 + 8}" y="${y + 30}" class="svg-small-strong">${w} %</text></g>`;
        }).join("")}`,
      );
    },
  },
  "week-bricks": {
    id: "week-bricks",
    title: "Mehmets Woche aus Bausteinen",
    caption: "Ein Beispiel bei Pflegegrad 3. Alle leeren Felder übernimmt Ayşe.",
    ariaLabel: "Wochenplan mit fünf Bausteinen",
    parts: [
      { id: "service", label: "Pflegedienst", subtitle: "Das Pflegegeld wird anteilig weniger", detail: `Eine Fachkraft hilft morgens beim Duschen. Bezahlt wird das aus dem Betrag für den Pflegedienst, bei Pflegegrad 3 bis zu ${R.dienst3} im Monat.` },
      { id: "daycare", label: "Tagespflege", subtitle: "Kommt dazu, ohne Kürzung", detail: `Mehmet wird abgeholt und zurückgebracht. Dafür gibt es bei Pflegegrad 3 bis zu ${R.tag3} im Monat zusätzlich. Das Essen zahlt ihr meist selbst.` },
      { id: "helper", label: "Alltagshilfe", subtitle: "Bezahlt aus dem Entlastungsbetrag", detail: "Eine anerkannte Begleitung geht mit Mehmet spazieren oder hilft im Haushalt. Ihr bezahlt die Rechnung und reicht sie bei der Pflegekasse ein." },
      { id: "family", label: "Toni", subtitle: "Familie, bezahlt aus dem Pflegegeld", detail: "Toni übernimmt den Sonntag, wenn der Schichtplan es zulässt. Das Pflegegeld gehört Mehmet. Mehmet kann es an Ayşe und Toni weitergeben." },
      { id: "backup", label: "Vertretung", subtitle: "Für Urlaub und Krankheit", detail: `Fällt Ayşe aus, kommt eine Ersatzpflege nach Hause, auch stundenweise, oder Mehmet geht in Kurzzeitpflege. Dafür gibt es bis zu ${R.vertretung}.` },
    ],
    renderSvg: (sel) => {
      const x0 = 104;
      const cx = (d: number): number => x0 + d * 86;
      const cy = (r: number): number => 44 + r * 60;
      return svg(
        { aria: `${WEEK_BRICKS.map((b) => `${b.name}: ${b.cells.map((c) => DAYS[c.day]).join(", ")}`).join("; ")}. Vertretung bei Urlaub und Krankheit. Sonst pflegt Ayşe`, height: 306 },
        `${DAYS.map((d, i) => `<text x="${cx(i) + 41}" y="32" text-anchor="middle" class="svg-label">${d}</text>`).join("")}
        ${["morgens", "mittags", "abends"].map((t, r) => `<text x="20" y="${cy(r) + 32}" class="svg-small-strong">${t}</text>`).join("")}
        ${DAYS.map((_, d) =>
          [0, 1, 2]
            .filter((r) => !WEEK_BRICKS.some((b) => b.cells.some((c) => c.day === d && r >= c.from && r < c.from + c.rows)))
            .map((r) => `<rect x="${cx(d)}" y="${cy(r)}" width="82" height="56" rx="8" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/><text x="${cx(d) + 41}" y="${cy(r) + 32}" text-anchor="middle" class="svg-sub">Ayşe</text>`)
            .join(""),
        ).join("")}
        ${WEEK_BRICKS.map(
          (b, i) => `<g ${hotspot("week-bricks", i, sel, `${b.name}: ${b.cells.map((c) => DAYS[c.day]).join(", ")}`)}>${b.cells
            .map((c) => {
              const h = c.rows * 60 - 4;
              return `<rect x="${cx(c.day)}" y="${cy(c.from)}" width="82" height="${h}" rx="8" class="svg-card"/><rect x="${cx(c.day) + 3}" y="${cy(c.from) + 3}" width="76" height="${h - 6}" rx="6" fill="${FILL[b.tone]}" opacity="0.24"/><text x="${cx(c.day) + 41}" y="${cy(c.from) + h / 2 + 4}" text-anchor="middle" class="svg-tiny">${b.name}</text>`;
            })
            .join("")}</g>`,
        ).join("")}
        <g ${hotspot("week-bricks", 4, sel, "Vertretung bei Urlaub und Krankheit")}><rect x="16" y="236" width="688" height="54" rx="10" class="svg-card"/>
          ${glyph("sun", 46, 263, "var(--warn)")}<text x="76" y="259" class="svg-small-strong">Vertretung, wenn Ayşe Urlaub hat oder krank ist</text>
          <text x="76" y="277" class="svg-sub">Ersatzpflege zu Hause oder Kurzzeitpflege in einer Einrichtung</text></g>`,
      );
    },
  },
  "leave-timeline": {
    id: "leave-timeline",
    title: "Kurz, mittel, lang: Zeit für die Pflege",
    caption: `Die Balken sind maßstäblich über ${R.familienpflegezeitDauer} gezeichnet. Pflegezeit und Familienpflegezeit zusammen dauern höchstens so lange. Alle drei Freistellungen gibt es nur für nahe Angehörige.`,
    ariaLabel: `Zeitstrahl über ${R.familienpflegezeitDauer} mit vier Zeilen`,
    parts: [
      { id: "acute", label: "Kurze Auszeit", subtitle: "Bescheid geben und sofort fehlen dürfen", detail: `Bis zu ${R.akutTage}, um die Pflege zu organisieren. Das gilt für nahe Angehörige, auch im kleinsten Betrieb. Zahlt der Betrieb nicht weiter, hilft das Pflegeunterstützungsgeld.` },
      { id: "care", label: "Pflegezeit", subtitle: "Ganz oder teilweise aussteigen", detail: `Bis zu ${R.pflegezeitDauer}. Du kündigst sie mindestens ${R.pflegezeitVorlauf} vorher in Textform an und weist die Pflegebedürftigkeit nach. In kleineren Betrieben braucht es eine Vereinbarung.` },
      { id: "family", label: "Familienpflegezeit", subtitle: "In Teilzeit weiterarbeiten", detail: `Bis zu ${R.familienpflegezeitDauer} mit mindestens ${R.familienpflegezeitStunden} Arbeit in der Woche. Die Ankündigung braucht mindestens ${R.familienpflegezeitVorlauf} Vorlauf und den Nachweis der Pflegebedürftigkeit.` },
      { id: "pension", label: "Rentenbeiträge", subtitle: "Solange die Bedingungen stimmen", detail: `Wenigstens ${R.rentePflege} Pflege an mindestens ${R.renteTageDativ} in der Woche, dazu höchstens ${R.renteErwerb} Erwerbsarbeit. Die Beiträge zahlt die Pflegekasse. Eine feste Dauer gibt es nicht.` },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `Kurze Auszeit bis zu ${R.akutTage}, Pflegezeit bis zu ${R.pflegezeitDauer}, Familienpflegezeit bis zu ${R.familienpflegezeitDauer}, Rentenbeiträge ohne feste Dauer`, height: 322 },
        `${LEAVES.map((l, i) => {
          const y = 16 + i * 67;
          const w = l.months * 27;
          return `<g ${hotspot("leave-timeline", i, sel, `${l.name}: ${l.rule}`)}><rect x="16" y="${y}" width="688" height="60" rx="11" class="svg-card"/>
            ${badge(40, y + 20, i + 1, l.tone)}<text x="60" y="${y + 24.5}" class="svg-small-strong">${l.name}</text>
            <text x="688" y="${y + 24.5}" text-anchor="end" class="svg-sub">${l.rule}</text>
            <rect x="${monthX(0)}" y="${y + 38}" width="${24 * 27}" height="12" rx="4" class="svg-track"/>
            <rect data-months="${l.months}" x="${monthX(0)}" y="${y + 38}" width="${w.toFixed(1)}" height="12" rx="4" fill="${FILL[l.tone]}"/>
            ${i === 3 ? `<path d="M${monthX(24)} ${y + 34}L${monthX(24) + 14} ${y + 44}L${monthX(24)} ${y + 54}Z" fill="${FILL[l.tone]}"/>` : ""}</g>`;
        }).join("")}
        ${[0, 6, 12, 18, 24].map((m) => `<line x1="${monthX(m)}" y1="286" x2="${monthX(m)}" y2="293" stroke="var(--muted)" stroke-width="1.5"/><text x="${m === 0 ? 24 : m === 24 ? 696 : monthX(m)}" y="309" text-anchor="${m === 0 ? "start" : m === 24 ? "end" : "middle"}" class="svg-sub">${m === 0 ? "Beginn" : `${m} Monate`}</text>`).join("")}`,
      ),
  },
  "discharge-path": {
    id: "discharge-path",
    title: "Fünf Stationen von der Tasche bis nach Hause",
    caption: "Die Entlassung beginnt nicht am letzten Tag. Wer früh fragt, hat mehr Auswahl.",
    ariaLabel: "Fünf Stationen vor, während und nach dem Krankenhaus",
    parts: [
      { id: "pack", label: "Packen", subtitle: "Bevor es losgeht", detail: "Der Medikationsplan muss vollständig sein, auch mit Schlafmitteln und Mitteln ohne Rezept. Batterien für das Hörgerät nicht vergessen." },
      { id: "tell", label: "Ansagen", subtitle: "Beim Aufnahmegespräch", detail: "Hatte Gerda schon einmal ein Delir? Gibt es eine Demenz, eine Vollmacht, eine Patientenverfügung? Fragt gleich nach dem Sozialdienst." },
      { id: "visit", label: "Besuchen", subtitle: "Kurz und oft, höchstens zu zweit", detail: "Vertraute Menschen geben Halt. Fragt das Team, wann Gerda aufstehen und was Gerda trinken darf. Wirkt Gerda plötzlich verwirrt oder ungewohnt still, sagt ihr es sofort dem Personal." },
      { id: "plan", label: "Planen", subtitle: "So früh wie möglich, nicht erst am letzten Tag", detail: "Pflegegrad beantragen, sobald länger Hilfe nötig scheint, Hilfsmittel verordnen lassen, Pflegedienst suchen. Reicht die Zeit nicht, fragt nach Kurzzeit- oder Übergangspflege." },
      { id: "check", label: "Prüfen", subtitle: "Die ersten Tage zu Hause", detail: "Vergleicht die Medikationspläne und fragt bei Unterschieden nach. Klärt, wer in der ersten Nacht da ist und wann der Termin in der Praxis ist." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: PATH.map((p) => `${p.when}, ${p.name}: ${p.rows.join(" ")}`).join(". "), height: 244 },
        `<line x1="82" y1="42" x2="638" y2="42" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>
        ${PATH.map((p, i) => {
          const x = 16 + i * 138.8;
          const mid = x + 66.5;
          return `<g ${hotspot("discharge-path", i, sel, `${p.when}, ${p.name}: ${p.rows.join(" ")}`)}><rect x="${x}" y="66" width="133" height="162" rx="12" class="svg-card"/>
            ${badge(mid, 42, i + 1, p.tone)}
            <text x="${mid}" y="92" text-anchor="middle" class="svg-sub">${p.when}</text><text x="${mid}" y="114" text-anchor="middle" class="svg-label">${p.name}</text>
            <line x1="${x + 14}" y1="126" x2="${x + 119}" y2="126" class="svg-grid"/>
            ${lines(x + 14, 150, p.rows, "svg-tiny", "start", 20)}</g>`;
        }).join("")}`,
      ),
  },
};
