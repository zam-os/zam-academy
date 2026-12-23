import { arrow, badge, type FigureDef, hotspot, lines, svg } from "./kit";

/** People without major disability after three to six months, of 100 treated (emberson-2014). */
const TIME_ROWS = [
  { when: "bis 3 Stunden", drug: 33, control: 23 },
  { when: "3 bis 4,5 Stunden", drug: 35, control: 30 },
  { when: "später", drug: 33, control: 31 },
] as const;
const PERSON_PX = 4.6;

const TRAINING = [
  { name: "Ausdauer", value: 3.5, sure: true },
  { name: "Kraft, dynamisch", value: 1.8, sure: true },
  { name: "Halteübungen", value: 10.9, sure: false },
] as const;
const PRESSURE_DROP = [
  { name: "Schlaganfälle", value: 27 },
  { name: "schwere Ereignisse", value: 20 },
  { name: "Todesfälle", value: 13 },
] as const;
const YEARS = [
  { name: "mit 25 bis 34", value: 10 },
  { name: "mit 35 bis 44", value: 9 },
  { name: "mit 45 bis 54", value: 6 },
] as const;
const HELP = [
  { name: "Vareniclin", value: 8 },
  { name: "Nikotin-E-Zigarette", value: 8 },
  { name: "Nikotinpflaster", value: 2 },
] as const;

const de = (v: number): string => String(v).replace(".", ",");

const NAME_W = 118;
/** Horizontal bars with one scale per card; an unsure value is drawn as an outline. */
function barCard(
  x: number,
  y: number,
  title: string,
  sub: string,
  rows: readonly { readonly name: string; readonly value: number; readonly sure?: boolean }[],
  px: number,
  fill: string,
  unit: string,
  kind: string,
): string {
  return `<rect x="${x}" y="${y}" width="336" height="150" rx="12" class="svg-card"/>
    <text x="${x + 16}" y="${y + 24}" class="svg-small-strong">${title}</text>
    <text x="${x + 16}" y="${y + 41}" class="svg-sub-tiny">${sub}</text>
    ${rows
      .map((r, i) => {
        const by = y + 52 + i * 24;
        return `<text x="${x + 16}" y="${by + 13}" class="svg-tiny">${r.name}</text>
      <rect data-value="${r.value}" x="${x + 16 + NAME_W}" y="${by}" width="${(r.value * px).toFixed(1)}" height="17" rx="3" fill="${fill}" ${r.sure === false ? `fill-opacity="0.25" stroke="${fill}" stroke-width="2" stroke-dasharray="4 3"` : ""}/>
      <text x="${(x + 16 + NAME_W + r.value * px + 7).toFixed(1)}" y="${by + 13}" class="svg-small-strong">${de(r.value)}${unit}</text>`;
      })
      .join("")}
    <text x="${x + 16}" y="${y + 139}" class="svg-sub-tiny">${kind}</text>`;
}

const HOOKS: readonly { readonly name: string; readonly rows: readonly string[]; readonly icon: string }[] = [
  {
    name: "Gesicht (Face)",
    rows: ["Bitte lächeln.", "Hängt ein", "Mundwinkel?"],
    icon: '<circle r="25"/><path d="M-9 -7h.1M9 -7h.1" stroke-width="5"/><path d="M-12 8Q-3 14 3 10Q9 9 12 17"/>',
  },
  {
    name: "Arme (Arms)",
    rows: ["Beide nach vorn", "strecken. Sinkt", "einer ab?"],
    icon: '<circle cy="-16" r="9"/><path d="M0 -7V25M0 0L-25 -4M0 0L23 20"/>',
  },
  {
    name: "Sprache (Speech)",
    rows: ["Einen Satz", "nachsprechen.", "Verwaschen?"],
    icon: '<path d="M-25 -20H25V12H-4L-14 24V12H-25Z"/><path d="M-15 -4q5 -8 10 0t10 0t10 0"/>',
  },
];

/** Ten thousand people as one strip, so the absolute difference keeps its true size. */
const STRIP_PX = 0.03;

export const LB6_FIGURES: Readonly<Record<string, FigureDef>> = {
  "first-minutes": {
    id: "first-minutes",
    title: "Schlaganfall erkennen, Herzstillstand behandeln",
    caption: "Oben die drei Prüfungen des FAST-Tests, in der Mitte der Grund für die Eile, unten die Reihenfolge, wenn jemand nicht reagiert.",
    ariaLabel: "Drei Prüfungen, die Zeit und die Reihenfolge bei Herzstillstand",
    parts: [
      {
        id: "face",
        label: "Gesicht",
        subtitle: "Lächeln lassen",
        detail: "Verzieht sich nur eine Seite oder hängt ein Mundwinkel, rufst du sofort die 112. Face, Arms, Speech, Time: Die vier englischen Wörter geben dem Test den Namen.",
      },
      {
        id: "arms",
        label: "Arme",
        subtitle: "Beide Arme nach vorn, Handflächen nach oben",
        detail: "Kann die Person einen Arm nicht heben, sinkt er ab oder dreht er sich, rufst du sofort die 112. Ein einziges auffälliges Zeichen genügt.",
      },
      {
        id: "speech",
        label: "Sprache",
        subtitle: "Einen einfachen Satz nachsprechen",
        detail: "Klingt er verwaschen, fehlen Wörter oder versteht dich die Person nicht, rufst du sofort die 112.",
      },
      {
        id: "time",
        label: "Zeit",
        subtitle: "Früh behandelt hilft mehr",
        detail: "Von 100 Menschen waren später 33 statt 23 ohne wesentliche Behinderung, wenn das Medikament in den ersten drei Stunden kam. Nach viereinhalb Stunden war der Unterschied in diesen Versuchen nicht mehr gesichert. Merk dir deshalb die Uhrzeit, zu der es angefangen hat. Die 112 rufst du aber auch viele Stunden später und wenn jemand mit den Zeichen aufwacht.",
      },
      {
        id: "arrest",
        label: "Herzstillstand",
        subtitle: "Prüfen, rufen, drücken",
        detail: "Reagiert jemand nicht, rufst du die 112 und stellst das Telefon laut. Dann beurteilst du mit Hilfe der Leitstelle die Atmung. Ist sie nicht normal oder bist du unsicher, drückst du fest und schnell in der Mitte der Brust, bis Hilfe da ist.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `FAST-Test: ${HOOKS.map((h) => `${h.name}: ${h.rows.join(" ")}`).join(" ")} Ohne wesentliche Behinderung von 100: ${TIME_ROWS.map((r) => `${r.when} ${r.drug} statt ${r.control}`).join(", ")}. Bei Herzstillstand: prüfen, rufen, drücken`, height: 410 },
        `${HOOKS.map((h, i) => {
          const x = 18 + i * 231;
          return `<g ${hotspot("first-minutes", i, sel, `${h.name}: ${h.rows.join(" ")}`)}><rect x="${x}" y="14" width="222" height="110" rx="12" class="svg-card"/>
          <g transform="translate(${x + 46} 76)" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${h.icon}</g>
          <text x="${x + 92}" y="44" class="svg-small-strong">${h.name}</text>${lines(x + 92, 66, h.rows, "svg-sub")}</g>`;
        }).join("")}
        <g ${hotspot("first-minutes", 3, sel, `Zeit: ${TIME_ROWS.map((r) => `${r.when} ${r.drug} statt ${r.control} von 100`).join(", ")}`)}><rect x="18" y="134" width="684" height="166" rx="12" class="svg-card"/>
        <text x="34" y="158" class="svg-small-strong">Zeit (Time): so viele von 100 waren später ohne wesentliche Behinderung</text>
        <rect x="504" y="168" width="12" height="12" rx="3" fill="var(--accent)"/><text x="522" y="178" class="svg-sub-tiny">mit Medikament</text>
        <rect x="610" y="168" width="12" height="12" rx="3" fill="var(--muted)"/><text x="628" y="178" class="svg-sub-tiny">ohne</text>
        ${TIME_ROWS.map((r, i) => {
          const y = 174 + i * 40;
          return `<text x="34" y="${y + 19}" class="svg-tiny">${r.when}</text>
          <rect data-people="${r.drug}" x="150" y="${y}" width="${(r.drug * PERSON_PX).toFixed(1)}" height="14" rx="3" fill="var(--accent)" ${i === 2 ? 'opacity="0.55"' : ""}/><text x="${(156 + r.drug * PERSON_PX).toFixed(1)}" y="${y + 11}" class="svg-small-strong">${r.drug}</text>
          <rect data-people="${r.control}" x="150" y="${y + 16}" width="${(r.control * PERSON_PX).toFixed(1)}" height="14" rx="3" fill="var(--muted)" ${i === 2 ? 'opacity="0.55"' : ""}/><text x="${(156 + r.control * PERSON_PX).toFixed(1)}" y="${y + 27}" class="svg-small-strong">${r.control}</text>
          ${i === 2 ? `<text x="352" y="${y + 19}" class="svg-sub-tiny">Unterschied nicht gesichert</text>` : ""}`;
        }).join("")}</g>
        <g ${hotspot("first-minutes", 4, sel, "Herzstillstand: prüfen, rufen, drücken")}><rect x="18" y="310" width="684" height="88" rx="12" class="svg-card"/>
        <text x="34" y="332" class="svg-small-strong">Reagiert jemand nicht:</text>
        ${[
          ["Prüfen", "ansprechen, rütteln"],
          ["Rufen", "112, Telefon laut, Atmung beurteilen"],
          ["Drücken", "Mitte der Brust, nicht aufhören"],
        ]
          .map(([name, text], i) => {
            const x = [34, 196, 452][i]!;
            return `${badge(x + 12, 362, i + 1, "warn")}<text x="${x + 32}" y="359" class="svg-small-strong">${name}</text><text x="${x + 32}" y="377" class="svg-sub-tiny">${text}</text>`;
          })
          .join("")}
        ${arrow(162, 362, 186, 362, "var(--ink)", 2.4)}${arrow(420, 362, 444, 362, "var(--ink)", 2.4)}</g>`,
      ),
  },
  "heart-levers": {
    id: "heart-levers",
    title: "Vier große Hebel und wie gut sie belegt sind",
    caption: "Jede Karte hat ihren eigenen Maßstab, denn die Zahlen messen Verschiedenes. Gestrichelt heißt: nur wenige kleine Studien.",
    ariaLabel: "Training, niedriger Blutdruck, Rauchstopp und Hilfen beim Rauchstopp",
    parts: [
      {
        id: "training",
        label: "Training",
        subtitle: "Senkt den oberen Blutdruckwert etwas",
        detail: "Ausdauertraining senkte ihn im Schnitt um 3,5 mmHg, dynamisches Krafttraining um 1,8. Halteübungen kamen auf 10,9, geprüft wurden sie aber nur in wenigen kleinen Studien.",
      },
      {
        id: "pressure",
        label: "Blutdruck",
        subtitle: "10 mmHg weniger machen viel aus",
        detail: "In 123 Behandlungsstudien gab es für jeweils 10 mmHg weniger rund 27 % weniger Schlaganfälle, 20 % weniger schwere Herz-Kreislauf-Ereignisse und 13 % weniger Todesfälle. Das sind relative Zahlen. Wie viel es dir bringt, hängt von deinem eigenen Risiko ab.",
      },
      {
        id: "years",
        label: "Rauchstopp",
        subtitle: "Je früher, desto mehr Jahre",
        detail: "Verglichen wurde mit Menschen, die weiterrauchten. Wer zwischen 25 und 34 aufhörte, lebte rund zehn Jahre länger. Zwischen 45 und 54 waren es noch sechs Jahre. Das sind Beobachtungen, aber sehr große Unterschiede.",
      },
      {
        id: "help",
        label: "Hilfen",
        subtitle: "So viele mehr von 100 werden rauchfrei",
        detail: "Mit Vareniclin oder einer Nikotin-E-Zigarette sind es etwa 8 mehr von 100, mit einem Pflaster allein etwa 2 mehr. E-Zigaretten sind nicht harmlos. Am besten sind die Chancen, wenn Beratung dazukommt.",
      },
    ],
    renderSvg: (sel) => {
      const cards = [
        barCard(18, 14, "Training", "oberer Blutdruckwert sinkt um mmHg", TRAINING, 14, "var(--viz-a)", "", "in Experimenten geprüft, gestrichelt: wenige Studien"),
        barCard(366, 14, "Niedrigerer Blutdruck", "je 10 mmHg weniger: so viel seltener, relativ", PRESSURE_DROP, 5.6, "var(--viz-c)", " %", "in Experimenten geprüft"),
        barCard(18, 176, "Rauchstopp", "gewonnene Lebensjahre, je nach Alter beim Aufhören", YEARS, 13, "var(--success)", " Jahre", "in Daten beobachtet"),
        barCard(366, 176, "Hilfen beim Rauchstopp", "zusätzlich rauchfrei von 100", HELP, 18, "var(--viz-b)", " mehr", "in Experimenten geprüft"),
      ];
      const names = ["Training", "Niedrigerer Blutdruck", "Rauchstopp", "Hilfen beim Rauchstopp"];
      const text = (rows: readonly { readonly name: string; readonly value: number }[]): string => rows.map((r) => `${r.name} ${de(r.value)}`).join(", ");
      return svg(
        { aria: `Training senkt den oberen Wert in mmHg: ${text(TRAINING)}. Je 10 mmHg weniger in Prozent: ${text(PRESSURE_DROP)}. Gewonnene Jahre beim Rauchstopp: ${text(YEARS)}. Zusätzlich rauchfrei von 100: ${text(HELP)}`, height: 340 },
        cards.map((c, i) => `<g ${hotspot("heart-levers", i, sel, names[i]!)}>${c}</g>`).join(""),
      );
    },
  },
  "risk-translation": {
    id: "risk-translation",
    title: "Dieselbe Studie, zwei Zahlen, und was sonst noch zählt",
    caption: "Oben derselbe Unterschied, einmal relativ und einmal absolut. Unten zwei Nachteile am Beispiel der Mammographie.",
    ariaLabel: "Relative Zahl, absolute Zahl, falscher Alarm und Überdiagnose",
    parts: [
      {
        id: "relative",
        label: "Relativ",
        subtitle: "„18 % weniger Darmkrebs“",
        detail: "98 ist 18 % weniger als 120. Das stimmt, verrät aber nicht, wie häufig Darmkrebs überhaupt ist. Der Balken sieht deshalb groß aus.",
      },
      {
        id: "absolute",
        label: "Absolut",
        subtitle: "98 statt 120 von 10 000",
        detail: "In zehn Jahren erkrankten von 10 000 Eingeladenen 22 weniger. Im Streifen für alle 10 000 Menschen ist der Unterschied kaum zu sehen. Für die 22 ist er trotzdem wichtig.",
      },
      {
        id: "alarm",
        label: "Falscher Alarm",
        subtitle: "24 von 30 auffälligen Befunden",
        detail: "Von 1 000 Frauen in einer Runde Mammographie werden etwa 30 noch einmal eingeladen. Bei 24 von ihnen stellt sich heraus, dass kein Krebs da ist.",
      },
      {
        id: "overdiagnosis",
        label: "Überdiagnose",
        subtitle: "Ein Krebs, der nie gestört hätte",
        detail: "Gehen 1 000 Frauen 25 Jahre lang hin, bekommen 74 eine Brustkrebsdiagnose. Ohne Mammographie wären es 59 bis 63. Der Unterschied von 11 bis 15 sind Überdiagnosen. Bei der einzelnen Frau weiß niemand, ob sie dazugehört.",
      },
    ],
    renderSvg: (sel) => {
      const strip = (y: number, ill: number, name: string): string =>
        `<text x="382" y="${y - 6}" class="svg-tiny">${name}: ${ill} von 10 000</text>
        <rect x="382" y="${y}" width="${10000 * STRIP_PX}" height="16" rx="2" class="svg-track"/><rect data-ill="${ill}" x="382" y="${y}" width="${(ill * STRIP_PX).toFixed(2)}" height="16" fill="var(--warn)"/>`;
      const bar = (y: number, name: string, share: number, fill: string, label: string): string =>
        `<text x="34" y="${y - 6}" class="svg-tiny">${name}</text><rect data-relative="${share}" x="34" y="${y}" width="${(share * 2.3).toFixed(1)}" height="16" rx="3" fill="${fill}"/><text x="${(41 + share * 2.3).toFixed(1)}" y="${y + 13}" class="svg-small-strong">${label}</text>`;
      return svg(
        { aria: "Relativ: 18 Prozent weniger Darmkrebs. Absolut: 98 statt 120 von 10 000 Menschen. Falscher Alarm: 24 von 30 auffälligen Mammographien. Überdiagnose: 74 statt 59 bis 63 Diagnosen von 1 000 Frauen", height: 340 },
        `<g ${hotspot("risk-translation", 0, sel, "Relativ: 18 Prozent weniger Darmkrebs")}><rect x="18" y="14" width="336" height="150" rx="12" class="svg-card"/>
        <text x="34" y="38" class="svg-small-strong">Relativ: „18 % weniger Darmkrebs“</text>
        ${bar(72, "ohne Einladung", 100, "var(--muted)", "Vergleich")}${bar(120, "mit Einladung", 82, "var(--accent)", "18 % weniger")}</g>
        <g ${hotspot("risk-translation", 1, sel, "Absolut: 98 statt 120 von 10 000")}><rect x="366" y="14" width="336" height="150" rx="12" class="svg-card"/>
        <text x="382" y="38" class="svg-small-strong">Absolut: 22 von 10 000 weniger</text>
        ${strip(72, 120, "ohne Einladung")}${strip(120, 98, "mit Einladung")}</g>
        <g ${hotspot("risk-translation", 2, sel, "Falscher Alarm: 24 von 30 auffälligen Befunden sind kein Krebs")}><rect x="18" y="176" width="336" height="150" rx="12" class="svg-card"/>
        <text x="34" y="200" class="svg-small-strong">30 von 1 000 Frauen: auffälliger Befund</text>
        ${Array.from({ length: 30 }, (_, i) => `<circle data-alarm="${i < 24}" cx="${44 + (i % 15) * 20}" cy="${226 + Math.floor(i / 15) * 22}" r="7.5" fill="${i < 24 ? "var(--gold)" : "var(--warn)"}"/>`).join("")}
        <circle cx="41" cy="280" r="6" fill="var(--gold)"/><text x="54" y="284" class="svg-tiny">24: kein Krebs, falscher Alarm</text>
        <circle cx="41" cy="304" r="6" fill="var(--warn)"/><text x="54" y="308" class="svg-tiny">6: Krebs</text></g>
        <g ${hotspot("risk-translation", 3, sel, "Überdiagnose: 74 statt 59 bis 63 Diagnosen von 1 000 Frauen")}><rect x="366" y="176" width="336" height="150" rx="12" class="svg-card"/>
        <text x="382" y="200" class="svg-small-strong">Brustkrebsdiagnosen von 1 000 Frauen</text>
        <text x="382" y="224" class="svg-tiny">ohne Mammographie: 59 bis 63</text>
        <rect data-diagnoses="59" x="382" y="230" width="${59 * 3.6}" height="16" rx="2" fill="var(--muted)"/><rect x="${382 + 59 * 3.6}" y="230" width="${(4 * 3.6).toFixed(1)}" height="16" fill="var(--muted)" opacity="0.45"/>
        <text x="382" y="270" class="svg-tiny">mit Mammographie: 74</text>
        <rect data-diagnoses="74" x="382" y="276" width="${(74 * 3.6).toFixed(1)}" height="16" rx="2" fill="var(--muted)"/><rect x="${(382 + 63 * 3.6).toFixed(1)}" y="276" width="${(11 * 3.6).toFixed(1)}" height="16" fill="var(--gold)"/>
        <text x="382" y="313" class="svg-sub-tiny">Farbiges Ende: mindestens 11 Überdiagnosen, vielleicht 15.</text></g>`,
      );
    },
  },
};
