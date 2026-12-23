import { arrow, type FigureDef, FILL, hotspot, lines, svg, type Tone } from "./kit";

/** Share of people without back pain who show the finding, in percent (brinjikji-2015, table 2). */
const FINDINGS = [
  { age: 20, worn: 37, bulge: 30 },
  { age: 40, worn: 68, bulge: 50 },
  { age: 60, worn: 88, bulge: 69 },
  { age: 80, worn: 96, bulge: 84 },
] as const;
const SHARE_PX = 1.9;
const SHARE_BASE = 246;

/** The lamp looks the same in both colour schemes, so these two do not follow the theme. */
const LAMP_YELLOW = "#e3ae12";
const LAMP_HOUSING = "#323949";

const LIGHTS: readonly { readonly title: string; readonly rows: readonly string[]; readonly tone: Tone }[] = [
  {
    title: "Rot: sofort ins Krankenhaus, sonst 112",
    rows: ["Taubheit am Genital, am Gesäß oder um den After", "Blase oder Darm plötzlich gestört, ein Bein neu schwach oder gelähmt"],
    tone: "warn",
  },
  {
    title: "Gelb: schnell ärztlich abklären",
    rows: ["Fieber, Schüttelfrost, Gewichtsverlust, früherer Krebs, Sturz oder Unfall", "Schmerz bis in den Fuß, der dort kribbelt oder sich taub anfühlt"],
    tone: "b",
  },
  {
    title: "Grün: aktiv bleiben und beobachten",
    rows: ["Schmerz ohne solche Zeichen, auch nach ungewohnter Arbeit", "wird es nach Wochen nicht besser: Termin in der Praxis"],
    tone: "ok",
  },
];

const STEPS: readonly { readonly name: string; readonly text: string; readonly icon: string }[] = [
  { name: "Vermeiden", text: "Muss das bewegt werden?", icon: '<rect x="-12" y="-4" width="24" height="18" rx="2"/><path d="M-17 17L17 -14"/>' },
  { name: "Rollen", text: "Sackkarre, Lifter, Rollbrett", icon: '<path d="M-14 -16L-6 12H14"/><rect x="-5" y="-9" width="17" height="17" rx="2"/><circle cx="-6" cy="14" r="4"/>' },
  { name: "Teilen", text: "Kleine Kisten oder zu zweit", icon: '<rect x="-16" y="-4" width="14" height="14" rx="2"/><rect x="3" y="-4" width="14" height="14" rx="2"/><path d="M0 -14V14" stroke-dasharray="3 4"/>' },
  { name: "Nah heran", text: "Halber Abstand, halbes Lastmoment", icon: '<path d="M-14 -15V15M-10 2H-2M-6 -3L-11 2L-6 7"/><rect x="0" y="-6" width="16" height="16" rx="2"/>' },
  { name: "Ausführen", text: "Fester Stand, langsam, nicht verdrehen", icon: '<circle cx="0" cy="-13" r="4.5"/><path d="M0 -8V4M0 4L-8 16M0 4L8 16M-12 -2H12"/>' },
];

/** One invented hour at the screen, in minutes; the bar is drawn to scale. */
const HOUR: readonly { readonly name: string; readonly task: string; readonly minutes: number; readonly tone: Tone }[] = [
  { name: "Aufrecht sitzen", task: "tippen", minutes: 25, tone: "a" },
  { name: "Stehen", task: "telefonieren", minutes: 10, tone: "c" },
  { name: "Gehen", task: "Drucker", minutes: 5, tone: "ok" },
  { name: "Zurücklehnen", task: "lesen", minutes: 20, tone: "b" },
];
const MINUTE_PX = 11.4;
const HOUR_X0 = 18;

/** Knee from the side: two bone ends with cartilage between them; `gap` shows loaded and unloaded cartilage. */
function knee(x: number, gap: number, title: string, sub: string, out: boolean): string {
  const c = "var(--viz-c)";
  const flow = out
    ? arrow(x - 40, 206, x - 62, 206, c) + arrow(x + 40, 206, x + 62, 206, c)
    : arrow(x - 62, 206, x - 40, 206, c) + arrow(x + 62, 206, x + 40, 206, c);
  const load = out ? arrow(x, 140, x, 162, "var(--ink)", 3) : "";
  return `<path d="M${x - 15} ${172 - gap}V${166 - gap}h30v6q18 8 15 24q-30 12 -60 0q-3 -16 15 -24Z" fill="var(--muted)" opacity="0.55"/>
    <path d="M${x - 30} ${204 + gap}q30 10 60 0v14q-6 8 -15 10v8h-30v-8q-9 -2 -15 -10Z" fill="var(--muted)" opacity="0.55"/>
    <path data-cartilage="${gap}" d="M${x - 30} ${196 - gap}q30 12 60 0v${8 + 2 * gap}q-30 10 -60 0Z" fill="${c}"/>${flow}${load}
    <text x="${x + 78}" y="196" class="svg-small-strong">${title}</text><text x="${x + 78}" y="213" class="svg-sub-tiny">${sub}</text>`;
}

export const LB4_FIGURES: Readonly<Record<string, FigureDef>> = {
  "disc-findings": {
    id: "disc-findings",
    title: "Auffällige Bandscheiben, keine Schmerzen",
    caption: "So viele Menschen ohne Rückenschmerzen zeigen im Bild diese Veränderungen. Die Balken sind maßstäblich.",
    ariaLabel: "Anteil beschwerdefreier Menschen mit Bandscheibenbefunden im Alter von 20, 40, 60 und 80 Jahren",
    parts: [
      {
        id: "20",
        label: "Mit 20",
        subtitle: "Schon jeder Dritte",
        detail: "37 % haben mindestens eine abgenutzte Bandscheibe, 30 % eine vorgewölbte. Alle untersuchten Personen hatten keine Schmerzen.",
      },
      {
        id: "40",
        label: "Mit 40",
        subtitle: "Zwei von drei",
        detail: "68 % haben eine abgenutzte, die Hälfte hat eine vorgewölbte Bandscheibe. Der Befund allein erklärt in diesem Alter also wenig.",
      },
      {
        id: "60",
        label: "Mit 60",
        subtitle: "Fast neun von zehn",
        detail: "88 % haben eine abgenutzte, 69 % eine vorgewölbte Bandscheibe. Ein Bild ohne Befund wäre jetzt die Ausnahme.",
      },
      {
        id: "80",
        label: "Mit 80",
        subtitle: "Fast alle",
        detail: "96 % haben eine abgenutzte, 84 % eine vorgewölbte Bandscheibe, und ihnen tut der Rücken nicht weh. Das gehört meist zum Älterwerden.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `Balkenpaare nach Alter: ${FINDINGS.map((f) => `mit ${f.age} Jahren ${f.worn} Prozent abgenutzt, ${f.bulge} Prozent vorgewölbt`).join("; ")}`, height: 304 },
        `<rect x="24" y="16" width="14" height="14" rx="3" fill="var(--viz-a)"/><text x="46" y="28" class="svg-tiny">abgenutzte Bandscheibe</text>
        <rect x="204" y="16" width="14" height="14" rx="3" fill="var(--viz-b)"/><text x="226" y="28" class="svg-tiny">vorgewölbte Bandscheibe</text>
        ${FINDINGS.map((f, i) => {
          const x = 24 + i * 170;
          const bar = (dx: number, v: number, fill: string): string =>
            `<rect data-share="${v}" x="${x + dx}" y="${(SHARE_BASE - v * SHARE_PX).toFixed(1)}" width="50" height="${(v * SHARE_PX).toFixed(1)}" rx="4" fill="${fill}"/><text x="${x + dx + 25}" y="${(SHARE_BASE - v * SHARE_PX - 6).toFixed(1)}" text-anchor="middle" class="svg-small-strong">${v} %</text>`;
          return `<g ${hotspot("disc-findings", i, sel, `Mit ${f.age} Jahren: ${f.worn} Prozent abgenutzt, ${f.bulge} Prozent vorgewölbt`)}><rect x="${x}" y="42" width="162" height="248" rx="12" class="svg-card"/>
          ${bar(24, f.worn, "var(--viz-a)")}${bar(88, f.bulge, "var(--viz-b)")}
          <line x1="${x + 14}" y1="${SHARE_BASE}" x2="${x + 148}" y2="${SHARE_BASE}" stroke="var(--muted)" stroke-width="1.5"/>
          <text x="${x + 81}" y="272" text-anchor="middle" class="svg-small-strong">mit ${f.age} Jahren</text></g>`;
        }).join("")}`,
      ),
  },
  "back-traffic-light": {
    id: "back-traffic-light",
    title: "Die Ampel für Rückenschmerz",
    caption: "Lies von oben. Passt etwas zu Rot oder Gelb, gilt diese Farbe, auch wenn der Schmerz selbst gar nicht so stark ist.",
    ariaLabel: "Ampel mit drei Farben: sofort ins Krankenhaus, schnell abklären, aktiv bleiben",
    parts: [
      {
        id: "red",
        label: "Rot",
        subtitle: "Sofort ins Krankenhaus, Tag und Nacht",
        detail:
          "Taubheit am Genital, am Gesäß oder um den After, eine Blase, die du nicht mehr spürst, Stuhl, den du nicht halten kannst, oder ein Bein, das neu deutlich schwach oder gelähmt ist. Kommst du nicht sofort hin, ruf die 112. Warte nicht bis zum nächsten Morgen.",
      },
      {
        id: "yellow",
        label: "Gelb",
        subtitle: "Schnell in die Praxis",
        detail:
          "Fieber, Schüttelfrost oder Nachtschweiß, ungeklärter Gewichtsverlust, eine frühere Krebserkrankung, ein Sturz oder Unfall vor dem Schmerz, mit Osteoporose auch ein kleiner. Ebenso Schmerz, der bis in den Fuß zieht und dort kribbelt oder sich taub anfühlt, bei starken Beschwerden sofort. Außerhalb der Sprechzeiten hilft die 116 117.",
      },
      {
        id: "green",
        label: "Grün",
        subtitle: "Der weitaus häufigste Fall",
        detail:
          "Bleib in Bewegung und heb ein paar Tage nichts Schweres. Lässt der Schmerz nach einigen Wochen nicht nach oder wird er stärker, machst du einen Termin.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Ampel mit Rot oben, Gelb in der Mitte und Grün unten, daneben die Zeichen", height: 294 },
        `<rect x="22" y="14" width="86" height="266" rx="22" fill="${LAMP_HOUSING}"/>
        ${LIGHTS.map((l, i) => {
          const y = 14 + i * 90;
          return `<g ${hotspot("back-traffic-light", i, sel, `${l.title}. ${l.rows.join(", ")}`)}><rect x="122" y="${y}" width="584" height="84" rx="12" class="svg-card"/>
          <circle cx="65" cy="${y + 42}" r="31" fill="${l.tone === "b" ? LAMP_YELLOW : FILL[l.tone]}" opacity="${i === sel ? 1 : 0.42}"/>
          <text x="140" y="${y + 27}" class="svg-label">${l.title}</text>${lines(140, y + 49, l.rows, "svg-tiny", "start", 18)}</g>`;
        }).join("")}`,
      ),
  },
  "lifting-order": {
    id: "lifting-order",
    title: "Fünf Fragen vor dem Heben",
    caption: "Fang oben an. Jede Stufe nimmt Last weg, bevor es überhaupt um die Technik geht.",
    ariaLabel: "Fünf Schritte in der Reihenfolge Vermeiden, Rollen, Teilen, Nah heran, Ausführen",
    parts: [
      {
        id: "avoid",
        label: "Vermeiden",
        subtitle: "Muss das überhaupt gehoben werden?",
        detail:
          "Lass liefern, sortier aus, stell schwere Dinge gleich auf Hüfthöhe. Im Beruf ist das Pflicht des Arbeitgebers: Gefährliches Heben von Hand muss er zuerst vermeiden (§ 2 LasthandhabV).",
      },
      {
        id: "roll",
        label: "Rollen",
        subtitle: "Räder tragen das Gewicht",
        detail: "Sackkarre, Rollbrett, Einkaufswagen, in der Pflege der Lifter. Räum vorher den Weg frei.",
      },
      {
        id: "share",
        label: "Teilen",
        subtitle: "Weniger auf einmal",
        detail: "Zwei kleine Kisten statt einer großen, oder ihr tragt zu zweit. Mehr Gänge kosten Zeit, dafür zieht jede Last schwächer.",
      },
      {
        id: "near",
        label: "Nah heran",
        subtitle: "Der Abstand zählt so viel wie das Gewicht",
        detail: "Tritt dicht an die Last oder zieh sie erst zu dir. Halber Abstand bedeutet halbes Lastmoment am unteren Rücken.",
      },
      {
        id: "move",
        label: "Ausführen",
        subtitle: "Ruhig und ohne Verdrehen",
        detail:
          "Fester Stand, langsam anheben, die Last am Körper halten, mit den Füßen drehen. Dass eine bestimmte Rückenhaltung vor Schmerzen bewahrt, ist nicht belegt.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Fünf Zeilen untereinander, von Vermeiden bis Ausführen", height: 330 },
        STEPS.map((s, i) => {
          const y = 14 + i * 62;
          return `<g ${hotspot("lifting-order", i, sel, `Schritt ${i + 1}: ${s.name}. ${s.text}`)}><rect x="${14 + i * 24}" y="${y}" width="${692 - i * 24}" height="54" rx="12" class="svg-card"/>
          <circle cx="${44 + i * 24}" cy="${y + 27}" r="14" fill="var(--accent)"/><text x="${44 + i * 24}" y="${y + 31.5}" text-anchor="middle" class="svg-badge-num" style="fill:var(--accent-contrast)">${i + 1}</text>
          <g transform="translate(${92 + i * 24} ${y + 27})" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${s.icon}</g>
          <text x="${126 + i * 24}" y="${y + 32}" class="svg-label">${s.name}</text>
          <text x="${244 + i * 24}" y="${y + 32}" class="svg-tiny">${s.text}</text></g>`;
        }).join(""),
      ),
  },
  "posture-switch": {
    id: "posture-switch",
    title: "Der Wechsel zählt",
    caption: "Oben eine erfundene Stunde am Schreibtisch, maßstäblich. Unten ein Kniegelenk: Auch Knorpel lebt vom Wechsel.",
    ariaLabel: "Eine Stunde mit vier Haltungen und ein Kniegelenk bei Last und Entlastung",
    parts: [
      {
        id: "upright",
        label: "Aufrecht sitzen",
        subtitle: "25 Minuten tippen",
        detail: "Bequem und mit den Füßen am Boden. Länger als nötig muss es nicht sein, denn die eine richtige Haltung gibt es nicht.",
      },
      {
        id: "stand",
        label: "Stehen",
        subtitle: "10 Minuten telefonieren",
        detail: "Telefonieren geht auch ohne Steh-Sitz-Tisch im Stehen. Den ganzen Tag zu stehen, ist wieder nur eine starre Haltung.",
      },
      {
        id: "walk",
        label: "Gehen",
        subtitle: "5 Minuten zum Drucker und zum Wasser",
        detail: "Stell weg, was du oft brauchst, dann stehst du von allein auf. Der Arbeitgeber muss dafür sorgen, dass Bildschirmarbeit unterbrochen wird.",
      },
      {
        id: "lean",
        label: "Zurücklehnen",
        subtitle: "20 Minuten lesen",
        detail: "Auch das ist eine gute Haltung. Die Lehne trägt den Oberkörper, Nacken und Schultern können loslassen.",
      },
      {
        id: "knee",
        label: "Knie bewegen",
        subtitle: "Last und Entlastung versorgen den Knorpel",
        detail:
          "Unter Last gibt Knorpel Flüssigkeit ab wie ein Schwamm, bei Entlastung nimmt er wieder welche auf, mit Nährstoffen. Deshalb tut Bewegung auch einem Knie mit Arthrose gut. Ist es geschwollen und entzündet, fragst du vorher in der Praxis.",
      },
    ],
    renderSvg: (sel) => {
      let at = 0;
      return svg(
        { aria: "Leiste über 60 Minuten: 25 aufrecht sitzen, 10 stehen, 5 gehen, 20 zurücklehnen. Darunter Knorpel unter Last und bei Entlastung", height: 262 },
        `${HOUR.map((h, i) => {
          const x = HOUR_X0 + at * MINUTE_PX;
          const w = h.minutes * MINUTE_PX;
          at += h.minutes;
          const narrow = h.minutes <= 5;
          return `<g ${hotspot("posture-switch", i, sel, `${h.name}, ${h.minutes} Minuten, ${h.task}`)}><rect x="${x.toFixed(1)}" y="16" width="${(w - 4).toFixed(1)}" height="98" rx="10" class="svg-card"/>
          <rect data-minutes="${h.minutes}" x="${x.toFixed(1)}" y="16" width="${(w - 4).toFixed(1)}" height="40" rx="10" fill="${FILL[h.tone]}"/>
          <text x="${(x + w / 2 - 2).toFixed(1)}" y="41" text-anchor="middle" class="svg-on-fill">${h.minutes}${narrow ? "" : " min"}</text>
          <text x="${(x + w / 2 - 2).toFixed(1)}" y="80" text-anchor="middle" class="svg-small-strong">${h.name}</text>
          <text x="${(x + w / 2 - 2).toFixed(1)}" y="98" text-anchor="middle" class="svg-sub-tiny">${h.task}</text></g>`;
        }).join("")}
        <g ${hotspot("posture-switch", 4, sel, "Knie: Knorpel unter Last und bei Entlastung")}><rect x="18" y="128" width="684" height="120" rx="12" class="svg-card"/>
        ${knee(108, 0, "Last", "gibt Flüssigkeit ab", true)}${knee(436, 4, "Entlastung", "nimmt Nährstoffe auf", false)}</g>`,
      );
    },
  },
};
