import { arrow, badge, type FigureDef, FILL, glyph, type GlyphName, hotspot, lines, person, svg, type Tone } from "./kit";

/** Who does what for Gerda: whole tasks with a name on them, and the ones nobody has taken yet. */
export const BOARD: readonly { readonly name: string; readonly place: string; readonly tone: Tone; readonly tasks: readonly (readonly [string, string])[] }[] = [
  { name: "Alex", place: "vor Ort", tone: "a", tasks: [["Abendessen und", "ins Bett helfen"], ["Mit Gerda reden:", "Was ist dir wichtig?"]] },
  { name: "Sam", place: "vor Ort", tone: "c", tasks: [["Einkaufen", "am Samstag"], ["Fahrten zur", "Augenarztpraxis"]] },
  { name: "Bruder", place: "300 km entfernt", tone: "b", tasks: [["Rechnungen", "und Anträge"], ["Anruf jeden", "Abend um sieben"]] },
  { name: "Dienste", place: "von außen", tone: "ok", tasks: [["Pflegedienst:", "waschen, anziehen"], ["Tagespflege:", "Dienstag, Freitag"]] },
];

const STAIRS: readonly { readonly name: string; readonly rows: readonly [string, string]; readonly exit: readonly [string, string]; readonly tone: Tone }[] = [
  { name: "Angespannt", rows: ["müde und", "gereizt"], exit: ["Pause einplanen,", "jemanden anrufen"], tone: "ok" },
  { name: "Laut", rows: ["Die Stimme kippt,", "Worte werden hart."], exit: ["Aufhören. Das", "Waschen kann warten."], tone: "a" },
  { name: "Grob", rows: ["Der Griff wird fest,", "„Gleich knallt es.“"], exit: ["Abstand nehmen,", "Hilfe dazuholen"], tone: "b" },
  { name: "Passiert", rows: ["Jemand ist verletzt,", "am Körper oder innen."], exit: ["Versorgen und", "heute noch erzählen"], tone: "warn" },
];
const STEP_BASE = 218;
export const stepTop = (i: number): number => 150 - i * 44;

const SIGNS: readonly { readonly name: string; readonly what: string; readonly way: readonly [string, string]; readonly icon: GlyphName; readonly tone: Tone }[] = [
  { name: "Hausarztpraxis und Pflegedienst", what: "Behandlung, Pflege, Verordnungen", way: ["Anruf in der Praxis,", "nachts Bereitschaftsdienst"], icon: "phone", tone: "a" },
  { name: "SAPV-Team", what: "Schmerzen, Atemnot und Angst lindern", way: ["kommt nach Hause oder ins", "Heim, ärztlich verordnet"], icon: "heart", tone: "warn" },
  { name: "Ambulanter Hospizdienst", what: "da sein, zuhören, Zeit schenken", way: ["geschulte Ehrenamtliche,", "in der Regel kostenlos"], icon: "people", tone: "c" },
  { name: "Stationäres Hospiz", what: "ein Haus für die letzte Zeit", way: ["früh anfragen, denn ein Platz", "ist nicht immer sofort frei"], icon: "tree", tone: "ok" },
];

export const LB6_FIGURES: Readonly<Record<string, FigureDef>> = {
  "task-board": {
    id: "task-board",
    title: "Jede Aufgabe hat einen Namen",
    caption: "Ein Beispiel für Gerda. Auf jeder Karte steht eine ganze Aufgabe. Was unten liegt, trägt am Ende meist Alex.",
    ariaLabel: "Aufgabentafel mit vier Spalten und einer Ablage",
    parts: [
      { id: "alex", label: "Alex", subtitle: "Vor Ort, aber nicht für alles", detail: "Alex hilft beim Abendessen und beim Zubettgehen und fragt Gerda, was jetzt wichtig ist. Was dazukommt, wandert auf die Tafel und nicht still in Alex’ Kalender." },
      { id: "sam", label: "Sam", subtitle: "Auch Partner brauchen klare Aufgaben", detail: "Sam kauft am Samstag ein und fährt Gerda zur Augenarztpraxis. Wird es zu viel, sprechen beide darüber, bevor Schlaf und Zeit mit den Kindern verschwinden." },
      { id: "brother", label: "Bruder", subtitle: "Aus der Ferne eine ganze Aufgabe", detail: "Rechnungen und Anträge gehen mit Fotos der Post und einer Vollmacht von Gerda. Der Anruf jeden Abend um sieben hält Kontakt und entlastet Alex." },
      { id: "services", label: "Dienste", subtitle: "Fremde Hände für feste Zeiten", detail: "Der Pflegedienst hilft morgens beim Waschen und Anziehen, dienstags und freitags ist Gerda in der Tagespflege. Einen Teil davon bezahlt bei einem Pflegegrad die Pflegekasse. Die Suche nach einem Dienst ist selbst eine Aufgabe und braucht einen Namen." },
      { id: "open", label: "Noch offen", subtitle: "Was niemand aufgeschrieben hat", detail: "Wer vertritt Alex im Urlaub, wer macht den nächsten Termin aus, wer denkt an alles? Das sieht niemand. Schreibt es auf, dann könnt ihr es verteilen." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `${BOARD.map((c) => `${c.name}, ${c.place}: ${c.tasks.map((t) => t.join(" ")).join("; ")}`).join(". ")}. Noch offen: Vertretung im Urlaub, an alles denken`, height: 336 },
        `${BOARD.map((c, i) => {
          const x = 16 + i * 174;
          return `<g ${hotspot("task-board", i, sel, `${c.name}, ${c.place}: ${c.tasks.map((t) => t.join(" ")).join("; ")}`)}><rect x="${x}" y="16" width="166" height="212" rx="12" class="svg-card"/>
            ${i === 3 ? glyph("people", x + 28, 44, FILL[c.tone]) : person(x + 28, 62, 34, FILL[c.tone])}
            <text x="${x + 52}" y="42" class="svg-label">${c.name}</text><text x="${x + 52}" y="59" class="svg-sub-tiny">${c.place}</text>
            ${c.tasks
              .map((t, k) => {
                const y = 76 + k * 74;
                return `<g data-task="${c.name}"><rect x="${x + 12}" y="${y}" width="142" height="64" rx="8" fill="${FILL[c.tone]}" opacity="0.16"/><rect x="${x + 12}" y="${y}" width="6" height="64" rx="3" fill="${FILL[c.tone]}"/>${lines(x + 28, y + 28, t, "svg-tiny", "start", 17)}</g>`;
              })
              .join("")}</g>`;
        }).join("")}
        <g ${hotspot("task-board", 4, sel, "Noch offen: Vertretung im Urlaub, an alles denken")}><rect x="16" y="240" width="688" height="80" rx="12" class="svg-card"/>
          <text x="32" y="268" class="svg-label">Noch offen</text><text x="32" y="288" class="svg-sub">Wer übernimmt das?</text>
          ${[["Vertretung, wenn", "Alex Urlaub hat"], ["An alles denken", "und alle erinnern"], ["Den nächsten", "Termin ausmachen"]]
            .map((t, k) => `<rect x="${190 + k * 171}" y="252" width="160" height="56" rx="8" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.6" stroke-dasharray="5 4"/>${lines(204 + k * 171, 276, t, "svg-tiny", "start", 17)}`)
            .join("")}</g>`,
      ),
  },
  "escalation-steps": {
    id: "escalation-steps",
    title: "Auf jeder Stufe gibt es einen Ausgang",
    caption: "Die Treppe zeigt, wie eine Lage kippen kann. Je früher du abbiegst, desto leichter ist der Weg. Auch oben gibt es noch einen Ausgang.",
    ariaLabel: "Vier Stufen mit je einem Ausgang",
    parts: [
      { id: "tense", label: "Angespannt", subtitle: "Der beste Moment für Hilfe", detail: "Du schläfst schlecht, alles nervt, du freust dich auf nichts mehr. Sag es jemandem und plan die nächste freie Zeit fest ein, bevor du sie dringend brauchst." },
      { id: "loud", label: "Laut", subtitle: "Unterbrich, was du tust", detail: "Leg den Waschlappen weg und sprich leiser als vorher. Nichts an der Körperpflege ist so eilig, dass es jetzt sein muss." },
      { id: "rough", label: "Grob", subtitle: "Abstand schützt beide", detail: "Kann die Person sicher allein sein, geh aus dem Zimmer und atme langsam. Kann sie das nicht, tritt zurück und ruf jemanden dazu." },
      { id: "happened", label: "Passiert", subtitle: "Nicht kleinreden, sondern ändern", detail: "Sieh nach, ob jemand verletzt ist, und hol bei Bedarf ärztliche Hilfe. Entschuldige dich, erzähl es noch heute einem Menschen und lass dir bei dieser Aufgabe helfen." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: STAIRS.map((s, i) => `Stufe ${i + 1}, ${s.name}: ${s.rows.join(" ").trim()} Ausgang: ${s.exit.join(" ")}`).join(". "), height: 344 },
        STAIRS.map((s, i) => {
          const x = 16 + i * 174;
          const top = stepTop(i);
          const mid = x + 83;
          return `<g ${hotspot("escalation-steps", i, sel, `Stufe ${i + 1}, ${s.name}. Ausgang: ${s.exit.join(" ")}`)}>
            <rect data-step-height="${STEP_BASE - top}" x="${x}" y="${top}" width="166" height="${STEP_BASE - top}" rx="10" class="svg-card"/><rect x="${x + 2}" y="${top + 2}" width="162" height="6" rx="3" fill="${FILL[s.tone]}"/>
            ${badge(x + 22, top + 28, i + 1, s.tone)}<text x="${x + 42}" y="${top + 32.5}" class="svg-label">${s.name}</text>
            ${i === 0 ? `<text x="${x + 42}" y="${top + 48}" class="svg-tiny">müde und gereizt</text>` : lines(x + 14, top + 60, s.rows, "svg-tiny", "start", 17)}
            ${arrow(mid, STEP_BASE + 4, mid, STEP_BASE + 32, "var(--success)", 3)}
            <rect x="${x}" y="254" width="166" height="74" rx="10" class="svg-card"/><rect x="${x}" y="254" width="166" height="74" rx="10" class="svg-ok-fill" opacity="0.14"/>
            <text x="${mid}" y="275" text-anchor="middle" class="svg-small-strong">Ausgang</text>${lines(mid, 295, s.exit, "svg-tiny", "middle", 17)}</g>`;
        }).join(""),
      ),
  },
  "care-signpost": {
    id: "care-signpost",
    title: "Wer am Lebensende hilft",
    caption: "Die ersten drei Hilfen ergänzen sich: Sie kommen alle zu Hilde nach Hause.",
    ariaLabel: "Wegweiser mit vier Schildern",
    parts: [
      { id: "practice", label: "Praxis und Pflegedienst", subtitle: "Die Grundlage für alles Weitere", detail: "Hier beginnt ihr. Die Praxis behandelt Beschwerden, verordnet weitere Hilfe und bespricht mit euch, wen ihr nachts anruft." },
      { id: "sapv", label: "SAPV-Team", subtitle: "Wenn Beschwerden schwer zu lindern sind", detail: "SAPV steht für spezialisierte ambulante Palliativversorgung. Ärztliche und pflegerische Fachkräfte arbeiten mit eurer Praxis zusammen. Ihr könnt sie Tag und Nacht anrufen." },
      { id: "volunteers", label: "Hospizdienst", subtitle: "Zeit und ein offenes Ohr", detail: "Geschulte Ehrenamtliche besuchen Hilde zu Hause, im Heim oder im Krankenhaus. Sie pflegen nicht. Auch Renate findet dort ein offenes Ohr." },
      { id: "hospice", label: "Stationäres Hospiz", subtitle: "Wenn es zu Hause nicht mehr geht", detail: "Ein Haus, in dem Menschen in ihrer letzten Zeit gepflegt, behandelt und begleitet werden. Fragt an, bevor es eilt, und klärt mit der Praxis, was für die Aufnahme nötig ist." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: SIGNS.map((s) => `${s.name}: ${s.what}, ${s.way.join(" ")}`).join(". "), height: 352 },
        `<rect x="353" y="14" width="14" height="318" rx="5" fill="var(--muted)" opacity="0.55"/><path d="M300 336H420" stroke="var(--muted)" stroke-width="4" stroke-linecap="round"/>
        ${SIGNS.map((s, i) => {
          const y = 24 + i * 76;
          const left = i % 2 === 0;
          const board = left ? `M28 ${y + 31}L54 ${y}H380V${y + 62}H54Z` : `M692 ${y + 31}L666 ${y}H340V${y + 62}H666Z`;
          const tx = left ? 104 : 396;
          return `<g ${hotspot("care-signpost", i, sel, `${s.name}: ${s.what}`)}><path d="${board}" class="svg-card" stroke-linejoin="round"/><path d="${board}" fill="${FILL[s.tone]}" opacity="0.13"/>
            ${glyph(s.icon, left ? 74 : 366, y + 31, FILL[s.tone])}<text x="${tx}" y="${y + 27}" class="svg-label">${s.name}</text><text x="${tx}" y="${y + 47}" class="svg-tiny">${s.what}</text>
            ${lines(left ? 402 : 318, y + 27, s.way, "svg-sub", left ? "start" : "end", 18)}</g>`;
        }).join("")}`,
      ),
  },
};
