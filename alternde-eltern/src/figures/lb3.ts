import { R } from "../data/rechtsstand";
import { arrow, badge, type FigureDef, FILL, glyph, hotspot, lines, person, svg, type Tone } from "./kit";

type Cell = "limited" | "no";
/** Who may act for an adult who can no longer decide; `limited` means: only as far as named. */
export const POWER_ROWS: readonly { readonly name: readonly string[]; readonly cells: readonly (readonly [Cell, string])[] }[] = [
  { name: ["Kind ohne Vollmacht"], cells: [["no", "nein"], ["no", "nein"], ["no", "nein"]] },
  { name: ["Ehepartner", "ohne Vollmacht"], cells: [["limited", "befristet"], ["no", "nein"], ["no", "nein"]] },
  { name: ["Bevollmächtigte", "Person"], cells: [["limited", "wenn genannt"], ["limited", "wenn genannt"], ["limited", "wenn genannt"]] },
  { name: ["Betreuung", "vom Gericht"], cells: [["limited", "wenn übertragen"], ["limited", "wenn übertragen"], ["limited", "wenn übertragen"]] },
];
const POWER_COLUMNS = ["Behandlung", "Konto", "Heimvertrag"] as const;
const CELL: Record<Cell, { readonly fill: string; readonly mark: string }> = {
  limited: { fill: "svg-ok-fill", mark: "✓" },
  no: { fill: "svg-warn-fill", mark: "✕" },
};

const FOLDER: readonly { readonly name: string; readonly text: string; readonly tone: Tone }[] = [
  { name: "Kontakte", text: "Angehörige, Praxen, Nachbarin", tone: "a" },
  { name: "Gesundheit", text: "Krankheiten, Allergien, Implantate", tone: "b" },
  { name: "Medikationsplan", text: "aktuell, mit Datum", tone: "c" },
  { name: "Kopien", text: "Vollmacht, Patientenverfügung", tone: "a" },
];

const SCRIPT: readonly { readonly name: string; readonly rows: readonly string[]; readonly tone: Tone }[] = [
  { name: "Angst", rows: ["„Ein Unfall!", "Eine Frau ist tot.“"], tone: "b" },
  { name: "Eile", rows: ["„Sie haben", "eine Stunde.“"], tone: "b" },
  { name: "Abschirmen", rows: ["„Reden Sie mit", "niemandem.“"], tone: "warn" },
  { name: "Geld", rows: ["„Eine Kollegin", "holt es ab.“"], tone: "warn" },
];

export const LB3_FIGURES: Readonly<Record<string, FigureDef>> = {
  "who-decides": {
    id: "who-decides",
    title: "Wer darf was, wenn jemand nicht mehr selbst entscheiden kann?",
    caption: "Ein Überblick über den Grundsatz. Solange die Person selbst entscheiden kann, gilt keine dieser Zeilen, sondern ihr eigenes Wort.",
    ariaLabel: "Vier Zeilen: Kind, Ehepartner, bevollmächtigte Person, Betreuung",
    parts: [
      { id: "child", label: "Kind", subtitle: "Ohne Vollmacht kein Vertretungsrecht", detail: "Auch das einzige Kind darf nicht von selbst unterschreiben. Das Team soll dich aber anhören, denn du weißt vielleicht, was deine Eltern gewollt hätten." },
      { id: "spouse", label: "Ehepartner", subtitle: "Nur Gesundheit und nur befristet", detail: `Eheleute und eingetragene Lebenspartner dürfen einander in Gesundheitsfragen bis zu ${R.notvertretungDauer} vertreten. Dazu gehören Verträge mit der Klinik und über eilige Reha oder Pflege. Für das Konto oder einen dauerhaften Heimvertrag reicht das nicht.` },
      { id: "proxy", label: "Bevollmächtigte Person", subtitle: "So weit, wie es in der Vollmacht steht", detail: "Die Vollmacht wirkt in den genannten Bereichen. Gefährliche Eingriffe und Maßnahmen, die die Freiheit nehmen, müssen ausdrücklich darin stehen. Für die Bank hilft eine eigene Bankvollmacht." },
      { id: "court", label: "Betreuung", subtitle: "So weit, wie das Gericht sie überträgt", detail: "Das Gericht bestellt eine geeignete Person und legt die Aufgaben fest. Wünsche der betreuten Person zählen dabei. Auch ein Kind kann die Betreuung übernehmen." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: POWER_ROWS.map((r) => `${r.name.join(" ")}: ${r.cells.map((c, i) => `${POWER_COLUMNS[i]} ${c[1]}`).join(", ")}`).join(". "), height: 322 },
        `${POWER_COLUMNS.map((c, i) => `<text x="${296 + i * 160}" y="36" text-anchor="middle" class="svg-label">${c}</text>`).join("")}
        ${POWER_ROWS.map((r, i) => {
          const y = 50 + i * 66;
          return `<g ${hotspot("who-decides", i, sel, `${r.name.join(" ")}: ${r.cells.map((c, k) => `${POWER_COLUMNS[k]} ${c[1]}`).join(", ")}`)}>
            <rect x="16" y="${y}" width="688" height="58" rx="11" class="svg-card"/>
            ${person(42, y + 47, 38, i === 0 ? "var(--muted)" : "var(--accent)")}
            ${lines(66, r.name.length > 1 ? y + 26 : y + 33, r.name, "svg-small-strong", "start", 16)}
            ${r.cells
              .map(([kind, text], k) => {
                const cx = 296 + k * 160;
                return `<rect data-cell="${kind}" x="${cx - 72}" y="${y + 9}" width="144" height="40" rx="8" class="${CELL[kind].fill}" opacity="0.2"/><text x="${cx}" y="${y + 33.5}" text-anchor="middle" class="svg-small-strong">${CELL[kind].mark} ${text}</text>`;
              })
              .join("")}
          </g>`;
        }).join("")}`,
      ),
  },
  "situation-match": {
    id: "situation-match",
    title: "Zwei Angaben müssen passen",
    caption: "Eine Patientenverfügung wirkt, wenn Situation und Behandlung zu dem passen, was gerade ansteht. Links Gerdas Text, rechts zwei Lagen.",
    ariaLabel: "Situation, Behandlung und zwei Lagen",
    parts: [
      { id: "situation", label: "Situation", subtitle: "Wann soll es gelten?", detail: "Gerda schreibt: dauerhaft bewusstlos und nach ärztlicher Einschätzung ohne Aussicht auf Erwachen. Damit ist klar, wann der Text gilt und wann nicht." },
      { id: "treatment", label: "Behandlung", subtitle: "Was soll geschehen oder nicht?", detail: "Gerda schreibt: keine künstliche Beatmung. „Keine Schläuche“ wäre zu ungenau, denn auch eine Infusion oder eine Magensonde läuft durch einen Schlauch." },
      { id: "match", label: "Beides passt", subtitle: "Der Wille wird umgesetzt", detail: "Stimmen Situation und Behandlung, ist die Verfügung bindend. Hier heißt das: Gerda wird nicht künstlich beatmet. Die bevollmächtigte Person oder die Betreuung sorgt dafür, dass sie beachtet wird." },
      { id: "miss", label: "Eines passt nicht", subtitle: "Dann wird Gerdas Wille ermittelt", detail: "Nach einer Operation ist die Bewusstlosigkeit vorübergehend. Der Text gilt dafür nicht. Nun zählen andere Wünsche und frühere Äußerungen, und der Text bleibt ein Hinweis." },
    ],
    renderSvg: (sel) => {
      const lage = (i: number, y: number, title: string, rows: readonly (readonly [string, boolean])[], result: string): string => {
        const ok = rows.every((r) => r[1]);
        return `<g ${hotspot("situation-match", i, sel, `${title}: ${result}`)}><rect x="384" y="${y}" width="320" height="136" rx="12" class="svg-card"/>
          <text x="402" y="${y + 26}" class="svg-small-strong">${title}</text>
          ${rows.map(([t, fits], k) => `<circle cx="412" cy="${y + 48 + k * 26}" r="9" fill="${fits ? FILL.ok : FILL.warn}"/><text x="412" y="${y + 52 + k * 26}" text-anchor="middle" class="svg-on-fill">${fits ? "✓" : "✕"}</text><text x="430" y="${y + 52 + k * 26}" class="svg-sub">${t}</text>`).join("")}
          <rect x="400" y="${y + 94}" width="288" height="30" rx="7" class="${ok ? "svg-ok-fill" : "svg-highlight-row"}" ${ok ? 'opacity="0.22"' : ""}/>
          <text x="544" y="${y + 113.5}" text-anchor="middle" class="svg-small-strong">${result}</text></g>`;
      };
      return svg(
        { aria: "Gerdas Verfügung nennt Situation und Behandlung. In der ersten Lage passt beides, in der zweiten passt die Situation nicht", height: 312 },
        `<rect x="16" y="14" width="310" height="284" rx="12" class="svg-card"/>
        ${glyph("book", 44, 42, "var(--accent)")}<text x="70" y="47" class="svg-label">Gerdas Verfügung</text>
        <g ${hotspot("situation-match", 0, sel, "Situation: dauerhaft bewusstlos, ohne Aussicht auf Erwachen")}><rect x="32" y="70" width="278" height="98" rx="10" class="svg-card"/>
        ${badge(54, 93, 1, "a")}<text x="74" y="97.5" class="svg-small-strong">Situation</text>${lines(46, 124, ["„Wenn ich dauerhaft bewusstlos bin", "und nicht mehr aufwachen werde …“"], "svg-tiny", "start", 18)}</g>
        <g ${hotspot("situation-match", 1, sel, "Behandlung: keine künstliche Beatmung")}><rect x="32" y="184" width="278" height="98" rx="10" class="svg-card"/>
        ${badge(54, 207, 2, "b")}<text x="74" y="211.5" class="svg-small-strong">Behandlung</text>${lines(46, 238, ["„… möchte ich nicht künstlich", "beatmet werden.“"], "svg-tiny", "start", 18)}</g>
        ${arrow(330, 118, 378, 84)}${arrow(330, 208, 378, 232)}
        ${lage(2, 14, "Seit Monaten ohne Bewusstsein", [["Situation: keine Aussicht auf Erwachen", true], ["Behandlung: künstliche Beatmung", true]], "Es gilt: nicht beatmen")}
        ${lage(3, 162, "Zwei Tage nach einer Operation", [["Situation: vorübergehend in Narkose", false], ["Behandlung: künstliche Beatmung", true]], "Gerdas Willen ermitteln")}`,
      );
    },
  },
  "folder-layers": {
    id: "folder-layers",
    title: "Was vorn liegt und was sicher bleibt",
    caption: "Vier Blätter reichen für die ersten Minuten. Originale und Zugänge liegen woanders, die Mappe sagt nur, wo.",
    ariaLabel: "Vier Blätter der Mappe und der sichere Ort",
    parts: [
      { id: "contacts", label: "Kontakte", subtitle: "Wen ruft die Klinik an?", detail: "Zwei bis drei Angehörige mit Telefonnummer, Hausarzt- und Facharztpraxen, die Nachbarin mit dem Schlüssel. Schreib dazu, wer eine Vollmacht hat." },
      { id: "health", label: "Gesundheit", subtitle: "Was muss das Team sofort wissen?", detail: "Krankheiten, Allergien, Implantate wie ein Herzschrittmacher, dazu Brille und Hörgerät. Eine Seite genügt." },
      { id: "plan", label: "Medikationsplan", subtitle: "Das wichtigste Blatt", detail: "Alle Medikamente mit Dosis und Uhrzeit, auch die ohne Rezept. Achtet auf das Datum. Nach jeder Änderung kommt der neue Plan hinein und der alte hinaus." },
      { id: "copies", label: "Kopien", subtitle: "Vollmacht und Patientenverfügung", detail: "Die Kopie zeigt sofort, dass es die Papiere gibt und wer entscheiden darf. Das Original wird später gebraucht und muss auffindbar sein." },
      { id: "safe", label: "Sicherer Ort", subtitle: "Originale und Zugänge", detail: "Originale, Liste der Konten und Passwörter gehören nicht offen in die Mappe. Notiert den Fundort und sagt ihn der Vertrauensperson." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `In der Mappe: ${FOLDER.map((f) => `${f.name}: ${f.text}`).join("; ")}. An einem sicheren Ort: Originale und Liste der Zugänge`, height: 318 },
        `<path d="M16 44a10 10 0 0 1 10 -10H128l16 18H438a10 10 0 0 1 10 10V292a10 10 0 0 1 -10 10H26a10 10 0 0 1 -10 -10Z" fill="var(--accent)" opacity="0.2"/>
        <text x="34" y="52" class="svg-small-strong">Notfallmappe</text>
        ${FOLDER.map((f, i) => {
          const y = 68 + i * 57;
          return `<g ${hotspot("folder-layers", i, sel, `${f.name}: ${f.text}`)}><rect x="32" y="${y}" width="400" height="50" rx="9" class="svg-card"/>
            ${badge(56, y + 25, i + 1, f.tone)}<text x="78" y="${y + 21}" class="svg-small-strong">${f.name}</text><text x="78" y="${y + 39}" class="svg-sub">${f.text}</text></g>`;
        }).join("")}
        ${arrow(452, 180, 486, 180, "var(--muted)", 2.4, "5 5")}
        <text x="596" y="58" text-anchor="middle" class="svg-sub">Die Mappe nennt nur den Fundort.</text>
        <g ${hotspot("folder-layers", 4, sel, "Sicherer Ort: Originale und Liste der Zugänge")}><rect x="490" y="72" width="214" height="220" rx="14" class="svg-card"/>
        ${badge(514, 98, 5, "ok")}<text x="534" y="102.5" class="svg-small-strong">Sicherer Ort</text>
        <circle cx="597" cy="164" r="34" fill="none" stroke="var(--muted)" stroke-width="5"/><path d="M597 140V188M573 164H621" stroke="var(--muted)" stroke-width="4" stroke-linecap="round"/><circle cx="597" cy="164" r="8" fill="var(--accent)"/>
        ${lines(597, 226, ["Original der Vollmacht", "Original der Verfügung", "Liste der Zugänge"], "svg-sub", "middle", 19)}</g>`,
      ),
  },
  "call-script": {
    id: "call-script",
    title: "Das Drehbuch hat an jeder Stelle einen Ausgang",
    caption: "Der Druck steigt von Satz zu Satz. Aussteigen kannst du immer, je früher, desto leichter.",
    ariaLabel: "Vier Druckmittel und der Ausstieg",
    parts: [
      { id: "fear", label: "Angst", subtitle: "Erst der Schock", detail: "Ein Unfall, eine Verhaftung, Einbrecher in der Straße. Wer erschrickt, denkt nicht mehr ruhig nach. Schon hier darfst du auflegen." },
      { id: "hurry", label: "Eile", subtitle: "Dann die Frist", detail: "Eine Stunde, zwanzig Minuten, sofort. Die Frist soll verhindern, dass du prüfst. Echte Stellen geben dir Zeit für einen Rückruf." },
      { id: "isolate", label: "Abschirmen", subtitle: "Dann die Stille", detail: "„Reden Sie mit niemandem“ und „Bleiben Sie dran“ halten Menschen fern, die den Betrug bemerken würden. Spätestens jetzt legst du auf." },
      { id: "money", label: "Geld", subtitle: "Am Ende die Forderung", detail: "Bargeld, Gold, Schmuck oder eine TAN. Echte Polizeikräfte holen keine Wertsachen ab. Übergib nichts, auch wenn jemand schon vor der Tür steht." },
      { id: "exit", label: "Dein Ausstieg", subtitle: "Auflegen, selbst wählen, melden", detail: `Leg auf. Ruf die bekannte Nummer selbst an. Übergib nichts. Melde den Anruf unter ${R.polizei}. War der Anruf echt, hast du nur eine Minute verloren.` },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `Der Druck steigt über ${SCRIPT.map((s) => s.name).join(", ")}. Von jeder Stufe führt ein Weg zum Auflegen`, height: 330 },
        `${SCRIPT.map((s, i) => {
          const x = 16 + i * 173.5;
          const y = 78 - i * 21;
          return `<g ${hotspot("call-script", i, sel, `${s.name}: ${s.rows.join(" ")}`)}><rect x="${x}" y="${y}" width="167" height="${218 - y}" rx="12" class="svg-card"/>
            <rect data-pressure="${i + 1}" x="${x + 14}" y="${y + 12}" width="139" height="${8 + i * 6}" rx="4" fill="${FILL[s.tone]}"/>
            ${badge(x + 28, y + 54 + i * 6, i + 1, s.tone)}<text x="${x + 48}" y="${y + 58.5 + i * 6}" class="svg-small-strong">${s.name}</text>
            ${lines(x + 16, y + 86 + i * 6, s.rows, "svg-tiny", "start", 18)}</g>
            ${arrow(x + 84, 222, x + 84, 246, "var(--success)", 3)}`;
        }).join("")}
        <g ${hotspot("call-script", 4, sel, "Dein Ausstieg: auflegen, bekannte Nummer selbst wählen, nichts übergeben, melden")}><rect x="16" y="250" width="687.5" height="64" rx="12" class="svg-card"/>
        ${glyph("phone", 46, 282, "var(--success)")}<text x="74" y="277" class="svg-label">Auflegen</text>
        <text x="74" y="298" class="svg-sub">bekannte Nummer selbst wählen, nichts übergeben, Verdacht unter ${R.polizei} melden</text></g>`,
      ),
  },
};
