import { arrow, badge, type FigureDef, FILL, glyph, hotspot, lines, person, svg } from "./kit";

/** Rest period of eleven hours from 21:30, to scale: 36 pixels are one hour. */
const REST_X0 = 36;
const REST_PX = 36;
const WAY = 0.75;
const RULES = [
  { hours: 11, text: "11 Std. · in der Regel", tone: "a" },
  { hours: 10, text: "10 Std. · etwa Pflege", tone: "b" },
  { hours: 9, text: "9 Std. · Tarifvertrag", tone: "c" },
] as const;
const RULE_PX = 18;

/** Parked thoughts: next step and time, never the whole task. */
const PARKED = [
  { title: "Angebot", when: "Montag, 9 Uhr", step: "Zahlen heraussuchen", tone: "a" },
  { title: "Elternabend", when: "Mittwoch, 12:30 Uhr", step: "andere Familie bitten", tone: "c" },
  { title: "Waschmaschine", when: "Samstag, 10 Uhr", step: "Kundendienst anrufen", tone: "b" },
] as const;

/** Evening from 20 to 1 o'clock, 38 pixels per hour, planned bedtime at 23 o'clock. */
const EVENING_PX = 38;
const PATTERNS = [
  { title: "Zeit für mich", late: 1.5, help: ["Früher am Abend", "Zeit für dich"], at: 0.5, len: 0.5, glyph: "heart", tone: "a" },
  { title: "Zeit vergessen", late: 2, help: ["Wecker stellen,", "bevor es losgeht"], at: 2.5, len: 0, glyph: "phone", tone: "b" },
  { title: "Warten auf Schlaf", late: 2, help: ["Über Wochen?", "Arztpraxis fragen"], at: null, len: 0, glyph: "moon", tone: "c" },
] as const;

const envelope = (x: number, y: number, color: string): string =>
  `<g fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"><rect x="${x}" y="${y}" width="26" height="18" rx="2"/><path d="M${x} ${y + 2}L${x + 13} ${y + 11}L${x + 26} ${y + 2}"/></g>`;

const car = (x: number, y: number, fill: string): string =>
  `<g><rect x="${x}" y="${y}" width="58" height="30" rx="9" fill="${fill}"/><rect x="${x + 36}" y="${y + 4}" width="9" height="22" rx="3" fill="var(--surface)" opacity="0.75"/><rect x="${x + 9}" y="${y + 5}" width="6" height="20" rx="2" fill="var(--surface)" opacity="0.5"/></g>`;

export const LB5_FIGURES: Readonly<Record<string, FigureDef>> = {
  "after-work-gate": {
    id: "after-work-gate",
    title: "Das Tor zwischen Arbeit und Feierabend",
    caption: "Oben, was durch das Tor darf. Unten die Ruhezeit nach einem Dienst bis 21:30 Uhr, maßstäblich gezeichnet.",
    ariaLabel: "Übergang, Nachrichten, elf Stunden Ruhezeit und Ausnahmen",
    parts: [
      {
        id: "sign",
        label: "1 · Zeichen",
        subtitle: "Ein bis zwei Handgriffe beenden den Tag",
        detail: "Offene Punkte notieren, Laptop in die Schublade, einmal um den Block. Welche Handgriffe es sind, ist egal. Hauptsache, es sind jeden Tag dieselben.",
      },
      {
        id: "messages",
        label: "2 · Nachrichten",
        subtitle: "Nur was abgesprochen dringend ist, kommt durch",
        detail: "Klärt im Team drei Dinge: Was ist dringend? Auf welchem Weg kommt es an? Wer ist zuständig? Eine Mail „nur zur Info“ wartet bis zum nächsten Arbeitstag.",
      },
      {
        id: "rest",
        label: "3 · Elf Stunden",
        subtitle: "Von 21:30 Uhr bis 8:30 Uhr",
        detail: "Der Heimweg gehört grundsätzlich zur Ruhezeit. Bei zweimal 45 Minuten bleiben neuneinhalb Stunden. Beginnt der nächste Dienst um 6 Uhr, liegen nur achteinhalb Stunden dazwischen.",
      },
      {
        id: "exceptions",
        label: "4 · Ausnahmen",
        subtitle: "Manchmal darf es kürzer sein",
        detail: "Zehn Stunden sind zum Beispiel in der Pflege möglich, neun durch einen Tarifvertrag, beides nur mit Ausgleich. Für Rufbereitschaft und Pflege gibt es weitere Regeln. Ob das bei dir gilt, weiß der Betriebsrat oder die Arbeitsschutzbehörde.",
      },
    ],
    renderSvg: (sel) => {
      const at = (hours: number): number => REST_X0 + hours * REST_PX;
      return svg(
        { aria: "Tor mit zwei Nachrichten, darunter elf Stunden Ruhezeit als Balken und drei Balken für Ausnahmen", height: 348 },
        `<g ${hotspot("after-work-gate", 0, sel, "Zeichen: notieren, Laptop weg, einmal um den Block")}>
          <rect x="16" y="16" width="222" height="146" rx="12" class="svg-card"/>${badge(40, 40, 1, "a")}${lines(60, 45, ["Den Tag beenden"], "svg-label")}
          ${glyph("book", 54, 90, "var(--viz-a)")}${arrow(78, 90, 100, 90)}${glyph("work", 126, 90, "var(--viz-a)")}${arrow(150, 90, 172, 90)}${glyph("tree", 200, 90, "var(--success)")}
          ${lines(127, 130, ["notieren, Laptop weg,", "einmal um den Block"], "svg-sub", "middle")}</g>
        <g ${hotspot("after-work-gate", 1, sel, "Nachrichten: Dringendes kommt durch, eine Information wartet")}>
          <rect x="250" y="16" width="454" height="146" rx="12" class="svg-card"/>${badge(274, 40, 2, "ok")}${lines(294, 45, ["Nachrichten am Abend"], "svg-label")}
          <path d="M470 152V84a34 34 0 0 1 68 0V152" fill="var(--success)" fill-opacity="0.14" stroke="var(--success)" stroke-width="4"/>
          ${envelope(268, 70, "var(--success)")}${lines(302, 84, ["dringend, vereinbart"], "svg-sub")}${arrow(436, 80, 586, 80, "var(--success)", 3)}
          ${envelope(268, 118, "var(--muted)")}${lines(302, 132, ["nur zur Info"], "svg-sub")}<line x1="390" y1="128" x2="452" y2="128" stroke="var(--muted)" stroke-width="3" stroke-dasharray="6 5"/>
          <path d="M456 114V142" stroke="var(--warn)" stroke-width="5" stroke-linecap="round"/>
          ${glyph("sofa", 632, 84, "var(--success)")}${lines(632, 132, ["Zuhause"], "svg-small-strong", "middle")}</g>
        <g ${hotspot("after-work-gate", 2, sel, "Elf Stunden Ruhezeit von 21:30 bis 8:30 Uhr, davon anderthalb Stunden Weg")}>
          <rect x="16" y="174" width="436" height="158" rx="12" class="svg-card"/>${badge(40, 198, 3, "a")}${lines(60, 203, ["Elf Stunden Ruhezeit"], "svg-label")}
          <rect data-rest-hours="11" x="${at(0)}" y="218" width="${11 * REST_PX}" height="34" rx="5" fill="var(--viz-a)" opacity="0.28"/>
          <rect data-way-hours="${WAY}" x="${at(0)}" y="218" width="${WAY * REST_PX}" height="34" rx="5" fill="var(--viz-b)"/>
          <rect data-way-hours="${WAY}" x="${at(11 - WAY)}" y="218" width="${WAY * REST_PX}" height="34" rx="5" fill="var(--viz-b)"/>
          ${lines(at(4.1), 240, ["bleiben 9,5 Stunden"], "svg-small-strong", "middle")}
          <line data-next-shift="8.5" x1="${at(8.5)}" y1="212" x2="${at(8.5)}" y2="288" stroke="var(--warn)" stroke-width="2.6" stroke-dasharray="5 4"/>
          ${lines(at(0), 272, ["21:30 Uhr"], "svg-tiny")}${lines(at(11), 272, ["8:30 Uhr"], "svg-tiny", "end")}
          ${lines(at(8.5), 306, ["Dienst ab 6 Uhr: nur 8,5 Stunden"], "svg-small-strong", "end")}
          <rect x="${at(0)}" y="314" width="12" height="9" rx="2" fill="var(--viz-b)"/>${lines(at(0) + 18, 323, ["Weg, je 45 Minuten"], "svg-tiny")}</g>
        <g ${hotspot("after-work-gate", 3, sel, "Ausnahmen: zehn Stunden etwa in der Pflege, neun mit Tarifvertrag, nur mit Ausgleich")}>
          <rect x="464" y="174" width="240" height="158" rx="12" class="svg-card"/>${badge(488, 198, 4, "c")}${lines(508, 203, ["Ausnahmen"], "svg-label")}
          ${RULES.map((r, i) => `<rect data-rule-hours="${r.hours}" x="482" y="${218 + i * 30}" width="${r.hours * RULE_PX}" height="24" rx="5" fill="${FILL[r.tone]}" opacity="0.24"/>${lines(490, 235 + i * 30, [r.text], "svg-tiny")}`).join("")}
          ${lines(584, 322, ["nur mit Ausgleich"], "svg-sub", "middle")}</g>`,
      );
    },
  },
  "thought-parking": {
    id: "thought-parking",
    title: "Der Gedanken-Parkplatz",
    caption: "Links kreisen drei offene Sachen im Kopf. In der Mitte hat jede einen Platz mit Handgriff und Zeitpunkt.",
    ariaLabel: "Vom vollen Kopf zum Parkplatz, dazu die Frage beim Kreisen und das Grübeln",
    parts: [
      {
        id: "head",
        label: "1 · Im Kopf",
        subtitle: "Unfertiges meldet sich",
        detail: "Offene Vorhaben stören auch bei ganz anderen Beschäftigungen. In Versuchen verschwand die Störung, sobald ein genauer Plan aufgeschrieben war.",
      },
      {
        id: "parked",
        label: "2 · Geparkt",
        subtitle: "Handgriff und Zeitpunkt",
        detail: "„Waschmaschine“ allein ist noch kein Parkplatz. Erst „Samstag, 10 Uhr, Kundendienst anrufen“ sagt dir, was als Nächstes passiert und wann.",
      },
      {
        id: "question",
        label: "3 · Frage",
        subtitle: "Kann ich heute noch etwas tun?",
        detail: "Ja: Dann tu es oder schreib den nächsten Handgriff auf. Nein: Dann bekommt die Sache einen Zeitpunkt, und du wendest dich etwas zu, das dich beansprucht.",
      },
      {
        id: "loop",
        label: "4 · Grübeln",
        subtitle: "Im Kreis, ohne nächsten Schritt",
        detail: "„Warum passiert das immer mir?“ hat keinen nächsten Schritt. Kreist es seit Wochen und kostet Schlaf oder Freude, sprich in der Hausarztpraxis darüber.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Kopf mit drei Gedanken, Parkplatz mit drei Autos, rechts eine Frage und ein Kreis", height: 340 },
        `<g ${hotspot("thought-parking", 0, sel, "Im Kopf: Angebot, Elternabend und Waschmaschine kreisen")}>
          <rect x="16" y="16" width="186" height="308" rx="12" class="svg-card"/>${badge(40, 40, 1, "warn")}${lines(60, 45, ["Im Kopf"], "svg-label")}
          <ellipse cx="109" cy="152" rx="66" ry="70" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="3 7"/>
          ${PARKED.map((p, i) => {
            const y = [84, 148, 212][i]!;
            const x = [109, 93, 116][i]!;
            const w = p.title.length * 7.4 + 22;
            return `<rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="17" fill="var(--surface)" stroke="${FILL[p.tone]}" stroke-width="2.4"/>${lines(x, y + 5, [p.title], "svg-small-strong", "middle")}`;
          }).join("")}
          <circle cx="98" cy="244" r="4" fill="var(--muted)"/><circle cx="106" cy="256" r="2.6" fill="var(--muted)"/>${person(109, 318, 54, "var(--muted)")}</g>
        ${arrow(206, 170, 226, 170, "var(--success)", 4)}
        <g ${hotspot("thought-parking", 1, sel, "Geparkt: jede Sache mit Handgriff und Zeitpunkt")}>
          <rect x="230" y="16" width="286" height="308" rx="12" class="svg-card"/>${badge(254, 40, 2, "ok")}${lines(274, 45, ["Auf dem Parkplatz"], "svg-label")}
          <rect x="244" y="60" width="90" height="250" rx="8" class="svg-track"/>
          ${[60, 143, 226, 309].map((y) => `<line x1="244" y1="${y}" x2="502" y2="${y}" stroke="var(--muted)" stroke-width="2"/>`).join("")}
          ${PARKED.map((p, i) => `${car(260, 87 + i * 83, FILL[p.tone])}${lines(346, 88 + i * 83, [p.title], "svg-small-strong")}${lines(346, 107 + i * 83, [p.when], "svg-sub")}${lines(346, 126 + i * 83, [p.step], "svg-tiny")}`).join("")}</g>
        <g ${hotspot("thought-parking", 2, sel, "Frage: Kann ich heute noch etwas tun? Ja: tun. Nein: parken.")}>
          <rect x="530" y="16" width="174" height="156" rx="12" class="svg-card"/>${badge(554, 40, 3, "a")}
          ${lines(574, 45, ["Kann ich heute"], "svg-card-title")}${lines(617, 66, ["noch etwas tun?"], "svg-card-title", "middle")}
          ${arrow(596, 80, 574, 104, "var(--success)", 3)}${arrow(638, 80, 660, 104, "var(--viz-a)", 3)}
          ${lines(572, 124, ["Ja"], "svg-small-strong", "middle")}${lines(662, 124, ["Nein"], "svg-small-strong", "middle")}${lines(572, 144, ["tun"], "svg-sub", "middle")}${lines(662, 144, ["parken"], "svg-sub", "middle")}</g>
        <g ${hotspot("thought-parking", 3, sel, "Grübeln: derselbe Satz im Kreis, kein nächster Schritt")}>
          <rect x="530" y="184" width="174" height="140" rx="12" class="svg-card"/>${badge(554, 208, 4, "b")}${lines(574, 213, ["Grübeln"], "svg-label")}
          <path d="M580 251a40 26 0 1 1 -1 18" fill="none" stroke="var(--viz-b)" stroke-width="3"/><path d="M573 256L580 243L588 255Z" fill="var(--viz-b)"/>
          ${lines(619, 264, ["Warum?"], "svg-tiny", "middle")}${lines(617, 310, ["kein nächster Schritt"], "svg-sub", "middle")}</g>`,
      ),
  },
  "late-bedtime-and-drive": {
    id: "late-bedtime-and-drive",
    title: "Drei Gründe für späte Nächte, eine Regel am Steuer",
    caption: "Oben drei Abende von 20 bis 1 Uhr. Alle wollten um 23 Uhr schlafen. Unten die Fahrt nach Hause.",
    ariaLabel: "Drei Muster beim späten Zubettgehen und die Entscheidung am Steuer",
    parts: [
      {
        id: "own-time",
        label: "1 · Zeit für mich",
        subtitle: "Der Tag gehörte den anderen",
        detail: "Ein strenger Wecker nähme dir nur weg, was du brauchst. Such dir lieber früher am Abend eine halbe Stunde, die dir gehört. Dann fällt das Aufhören leichter.",
      },
      {
        id: "lost-time",
        label: "2 · Zeit vergessen",
        subtitle: "Plötzlich ist es eins",
        detail: "Stell den Wecker fürs Aufhören, bevor du anfängst. Dazu ein Wenn-Dann-Plan: „Wenn der Wecker klingelt, putze ich die Zähne.“",
      },
      {
        id: "waiting",
        label: "3 · Warten auf Schlaf",
        subtitle: "Aufbleiben, weil das Einschlafen quält",
        detail: "Hier hilft Disziplin nicht. Schläfst du mindestens drei Nächte pro Woche schlecht, länger als einen Monat, und leidest darunter, mach einen Termin in der Hausarztpraxis.",
      },
      {
        id: "drive",
        label: "4 · Am Steuer",
        subtitle: "Fallen die Augen zu, hältst du an",
        detail: "Sofort sicher anhalten und 10 bis 20 Minuten schlafen. Noch schläfrig? Dann gibst du die Fahrt ab. Fenster, Musik oder Kaffee allein verhindern keinen Sekundenschlaf.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Drei Abende auf einer Zeitachse und eine Straße mit Parkplatz", height: 350 },
        `${PATTERNS.map((p, i) => {
          const x = 16 + i * 232;
          const x0 = x + 14;
          const at = (h: number): number => x0 + h * EVENING_PX;
          return `<g ${hotspot("late-bedtime-and-drive", i, sel, `${p.title}: ${p.help.join(" ")}`)}>
          <rect x="${x}" y="16" width="224" height="180" rx="12" class="svg-card"/>${badge(x + 24, 40, i + 1, p.tone)}${lines(x + 44, 45, [p.title], "svg-label")}
          <rect x="${at(0)}" y="66" width="${5 * EVENING_PX}" height="24" rx="4" class="svg-track"/>
          <rect data-late-hours="${p.late}" x="${at(3)}" y="66" width="${p.late * EVENING_PX}" height="24" rx="4" fill="${FILL[p.tone]}"/>
          ${p.at === null ? "" : p.len ? `<rect data-own-time="${p.len}" x="${at(p.at)}" y="66" width="${p.len * EVENING_PX}" height="24" rx="4" fill="var(--success)"/>` : `<circle cx="${at(p.at)}" cy="78" r="9" fill="var(--success)"/><path d="M${at(p.at)} 73V78H${at(p.at) + 4}" fill="none" stroke="var(--surface)" stroke-width="2"/>`}
          <line x1="${at(3)}" y1="60" x2="${at(3)}" y2="96" stroke="var(--ink)" stroke-width="2.2"/>
          ${[["20", 0, "start"], ["23 Uhr", 3, "middle"], ["1", 5, "end"]].map(([t, h, a]) => lines(at(Number(h)), 112, [String(t)], "svg-tiny", String(a))).join("")}
          <circle cx="${x + 36}" cy="153" r="22" fill="${FILL[p.tone]}" opacity="0.15"/>${glyph(p.glyph, x + 36, 153, FILL[p.tone])}
          ${lines(x + 70, 148, p.help, "svg-sub")}</g>`;
        }).join("")}
        <g ${hotspot("late-bedtime-and-drive", 3, sel, "Am Steuer: anhalten, kurz schlafen, bei Müdigkeit die Fahrt abgeben")}>
          <rect x="16" y="208" width="688" height="126" rx="12" class="svg-card"/>${badge(40, 232, 4, "warn")}${lines(60, 237, ["Die Augen fallen zu"], "svg-label")}
          <rect x="30" y="256" width="440" height="38" rx="6" class="svg-track"/><line x1="38" y1="275" x2="462" y2="275" stroke="var(--muted)" stroke-width="2.4" stroke-dasharray="14 10"/>
          ${car(52, 260, "var(--warn)")}
          <rect x="196" y="258" width="34" height="34" rx="6" fill="var(--viz-a)"/>${lines(213, 281, ["P"], "svg-on-fill", "middle")}
          <circle cx="386" cy="275" r="19" fill="var(--surface)" stroke="var(--viz-a)" stroke-width="2.4"/>${glyph("moon", 387, 276, "var(--viz-a)")}
          ${lines(213, 318, ["sicher anhalten"], "svg-small-strong", "middle")}${lines(386, 318, ["10 bis 20 Minuten schlafen"], "svg-small-strong", "middle")}
          ${arrow(474, 266, 506, 244, "var(--success)", 3)}${arrow(474, 284, 506, 300, "var(--warn)", 3)}
          ${lines(514, 242, ["wieder wach:"], "svg-small-strong")}${lines(514, 260, ["weiterfahren"], "svg-sub")}
          ${lines(514, 298, ["noch schläfrig:"], "svg-small-strong")}${lines(514, 316, ["Fahrt abgeben"], "svg-sub")}</g>`,
      ),
  },
};
