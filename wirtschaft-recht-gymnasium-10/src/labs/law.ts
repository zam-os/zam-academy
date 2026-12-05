import { type LabDef, type LabState, mapRange, step, svg } from "./engine";

const flow = (...steps: string[]) => `<div class="flow">${steps.join("")}</div>`;

/* ------------------------------------------------------------------ */
/* Ein Steinwurf, zwei Prüfungen: Zivilrecht und Strafrecht.           */

type Civil = { liable: boolean; title: string; text: string };
type Criminal = { kind: "kind" | "unreif" | "jugend" | "heran" | "erwachsen"; title: string; text: string };

function civil(s: LabState): Civil {
  if (s.alter < 7)
    return { liable: false, title: "Nicht deliktsfähig", text: "Wer noch nicht sieben Jahre alt ist, ist für einen Schaden nicht verantwortlich (§ 828 Abs. 1 BGB)." };
  if (s.alter < 18)
    return s.einsicht === 0
      ? { liable: true, title: "Haftet auf Schadensersatz", text: "Zwischen 7 und 17 Jahren haftet, wer die nötige Einsicht in seine Verantwortung hatte (§ 828 Abs. 3 BGB). Er muss den Schaden nach § 823 Abs. 1 BGB ersetzen." }
      : { liable: false, title: "Haftet nicht selbst", text: "Ohne die nötige Einsicht ist der Minderjährige nicht verantwortlich (§ 828 Abs. 3 BGB). Zu prüfen bleibt, ob die Eltern ihre Aufsichtspflicht verletzt haben (§ 832 BGB)." };
  return { liable: true, title: "Haftet auf Schadensersatz", text: "Volljährige sind für vorsätzlich oder fahrlässig verursachte Schäden voll verantwortlich (§ 823 Abs. 1 BGB)." };
}

function criminal(s: LabState): Criminal {
  if (s.alter < 14) return { kind: "kind", title: "Schuldunfähig", text: "Wer bei der Tat noch nicht 14 Jahre alt ist, ist schuldunfähig (§ 19 StGB). Es gibt kein Strafverfahren; das Jugendamt kann Hilfen anbieten." };
  if (s.alter < 18)
    return s.einsicht === 0
      ? { kind: "jugend", title: "Jugendstrafrecht", text: "Jugendliche von 14 bis 17 Jahren sind strafrechtlich verantwortlich, wenn sie reif genug sind, das Unrecht einzusehen und danach zu handeln (§ 3 JGG). Das Jugendgericht entscheidet nach dem Erziehungsgedanken." }
      : { kind: "unreif", title: "Nicht strafrechtlich verantwortlich", text: "Fehlt einem Jugendlichen die nötige Reife, ist er nicht strafrechtlich verantwortlich. Der Richter kann aber Maßnahmen zur Erziehung anordnen (§ 3 JGG)." };
  if (s.alter < 21)
    return { kind: "heran", title: "Heranwachsender", text: "Mit 18 bis 20 Jahren prüft das Gericht, ob es Jugend- oder Erwachsenenstrafrecht anwendet, etwa wenn der Täter in seiner Entwicklung noch einem Jugendlichen gleichstand (§ 105 JGG)." };
  return { kind: "erwachsen", title: "Allgemeines Strafrecht", text: "Ab 21 Jahren gilt das allgemeine Strafrecht. Für Sachbeschädigung droht Freiheitsstrafe bis zu zwei Jahren oder Geldstrafe (§ 303 StGB)." };
}

export const VERANTWORTUNG: LabDef = {
  kind: "verantwortung",
  title: "Ein Steinwurf, zwei Prüfungen",
  intro:
    "Jemand wirft absichtlich einen Stein durch die Fensterscheibe eines Nachbarn. Stelle das Alter zur Zeit der Tat ein und ob die Person ihr Unrecht und ihre Verantwortung erkennen konnte. Das Modell prüft Schadensersatz und Strafe getrennt.",
  sliders: [{ key: "alter", label: "Alter zur Zeit der Tat", min: 5, max: 22, step: 1, unit: "Jahre", value: 16 }],
  selects: [
    {
      key: "einsicht",
      label: "Einsicht und Reife",
      options: [
        { value: 0, label: "konnte Unrecht und Verantwortung erkennen" },
        { value: 1, label: "konnte das noch nicht erkennen" },
      ],
      value: 1,
    },
  ],
  goals: [
    { id: "kind", text: "Stelle ein Alter ein, bei dem weder Schadensersatz noch Strafe in Betracht kommen.", test: (s) => s.alter < 7 },
    { id: "nur-zivil", text: "Zeige einen Fall, in dem die Person Schadensersatz leisten muss, aber noch nicht strafmündig ist.", test: (s) => s.alter >= 7 && s.alter < 14 && s.einsicht === 0 },
    { id: "jugendstrafrecht", text: "Zeige einen Fall, in dem das Jugendstrafrecht greift.", test: (s) => criminal(s).kind === "jugend" },
    { id: "heranwachsend", text: "Finde das Alter, in dem das Gericht zwischen Jugend- und Erwachsenenstrafrecht wählt.", test: (s) => criminal(s).kind === "heran" },
  ],
  witness: {
    kind: { alter: 6, einsicht: 1 },
    "nur-zivil": { alter: 12, einsicht: 0 },
    jugendstrafrecht: { alter: 15, einsicht: 0 },
    heranwachsend: { alter: 19, einsicht: 1 },
  },
  view(s) {
    const c = civil(s);
    const k = criminal(s);
    const x = (a: number) => mapRange(a, [5, 23], [20, 460]);
    const zone = (from: number, to: number, y: number, cls: string, label: string) =>
      `<rect class="${cls}" x="${x(from)}" y="${y}" width="${x(to) - x(from)}" height="26" rx="4"/><text class="lab-text" x="${x(from) + 4}" y="${y + 17}" style="font-size:11px">${label}</text>`;
    const ruler = svg(
      "Altersgrenzen im Zivil- und im Strafrecht",
      `<text class="lab-text lab-text-strong" x="20" y="14">Zivilrecht · Schadensersatz</text>
       ${zone(5, 7, 20, "lab-zone-no", "unter 7")}${zone(7, 18, 20, "lab-zone-maybe", "7 bis 17: Einsicht entscheidet *")}${zone(18, 23, 20, "lab-zone-yes", "ab 18")}
       <text class="lab-text lab-text-strong" x="20" y="70">Strafrecht</text>
       ${zone(5, 14, 76, "lab-zone-no", "unter 14: schuldunfähig")}${zone(14, 18, 76, "lab-zone-maybe", "14 bis 17")}${zone(18, 21, 76, "lab-zone-maybe2", "18 bis 20")}${zone(21, 23, 76, "lab-zone-yes", "ab 21")}
       <line class="lab-marker" x1="${x(s.alter + 0.5)}" y1="12" x2="${x(s.alter + 0.5)}" y2="112"/>
       <text class="lab-text lab-text-strong" x="${Math.min(410, x(s.alter + 0.5) + 4)}" y="126">${s.alter} J.</text>
       <text class="lab-text lab-text-muted" x="20" y="148">* Bei Unfällen mit Kraftfahrzeugen oder Bahnen erst ab 10 Jahren, außer bei Vorsatz</text>`,
      470,
      156,
    );
    return {
      figure:
        ruler +
        flow(
          step("ok", "Tat", "Absichtlicher Steinwurf: Die Scheibe des Nachbarn geht zu Bruch."),
          step(c.liable ? "ok" : "no", `Zivilrecht: ${c.title}`, c.text),
          step(k.kind === "jugend" || k.kind === "heran" || k.kind === "erwachsen" ? "ok" : "no", `Strafrecht: ${k.title}`, k.text),
        ),
      readouts: [
        ["Alter", `${s.alter} Jahre`],
        ["Schadensersatz", c.liable ? "ja" : "nein"],
        ["Strafrecht", k.title],
      ],
      note: "Das Modell zeigt Regelfälle zu einer einzigen Tat. Der Steinwurf ist kein Unfall mit einem Kraftfahrzeug oder einer Bahn, deshalb gilt die besondere Grenze von zehn Jahren hier nicht. Ob die Eltern wegen verletzter Aufsichtspflicht haften und ob eine Haftpflichtversicherung zahlt, wird gesondert geprüft. Schuldunfähigkeit wegen einer schweren seelischen Störung bleibt ausgeklammert.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Diebstahl nach § 242 StGB: check every element, then guilt.          */

const choose = (key: string, label: string, value: number, ...labels: string[]) => ({
  key,
  label,
  value,
  options: labels.map((text, index) => ({ value: index, label: text })),
});

export function theft(s: LabState) {
  const fremd = s.sache === 1;
  const wegnahme = s.wegnahme === 1;
  const zueignung = s.absicht === 1;
  const tatbestand = fremd && wegnahme && zueignung;
  const schuld = s.alter === 1;
  return { fremd, wegnahme, zueignung, tatbestand, schuld, strafbar: tatbestand && schuld };
}

export const TATBESTAND: LabDef = {
  kind: "tatbestand",
  title: "Tatbestand prüfen: Diebstahl?",
  intro:
    "In der Pause verschwindet ein Handy. Stelle den Sachverhalt ein und prüfe Merkmal für Merkmal, ob ein Diebstahl nach § 242 StGB vorliegt und ob die Person strafrechtlich verantwortlich ist.",
  sliders: [],
  selects: [
    choose("sache", "Um welches Handy geht es?", 0, "das eigene Handy", "das Handy einer Mitschülerin"),
    choose("wegnahme", "Was passiert?", 0, "das Handy bleibt, wo es ist", "es wird ohne Erlaubnis an sich genommen"),
    choose("absicht", "Was hat die Person vor?", 0, "kurz eine Nachricht schreiben und sofort zurücklegen", "es behalten oder verkaufen"),
    choose("alter", "Alter und Reife", 1, "13 Jahre", "15 Jahre, reif genug, das Unrecht einzusehen"),
  ],
  goals: [
    {
      id: "diebstahl",
      text: "Stelle einen Fall ein, in dem ein strafbarer Diebstahl vorliegt.",
      test: (s) => theft(s).strafbar,
    },
    {
      id: "gebrauch",
      text: "Nimm ein fremdes Handy weg, ohne dass der Tatbestand erfüllt ist.",
      test: (s) => theft(s).fremd && theft(s).wegnahme && !theft(s).zueignung,
    },
    {
      id: "kind",
      text: "Zeige einen Fall, in dem der Tatbestand erfüllt ist, die Person aber nicht bestraft wird.",
      test: (s) => theft(s).tatbestand && !theft(s).schuld,
    },
  ],
  witness: {
    diebstahl: { sache: 1, wegnahme: 1, absicht: 1, alter: 1 },
    gebrauch: { sache: 1, wegnahme: 1, absicht: 0, alter: 1 },
    kind: { sache: 1, wegnahme: 1, absicht: 1, alter: 0 },
  },
  view(s) {
    const t = theft(s);
    const mark = (ok: boolean, reached: boolean) => (!reached ? "skip" : ok ? "ok" : "no");
    const figure = flow(
      step(mark(t.fremd, true), "Fremde bewegliche Sache", t.fremd ? "Das Handy gehört einer anderen Person und lässt sich bewegen." : "Das eigene Handy ist nicht fremd."),
      step(mark(t.wegnahme, t.fremd), "Wegnahme", t.wegnahme ? "Fremder Gewahrsam wird gebrochen, neuer begründet." : "Das Handy bleibt beim Eigentümer."),
      step(mark(t.zueignung, t.fremd && t.wegnahme), "Absicht rechtswidriger Zueignung", t.zueignung ? "Die Person will das Handy wie eine Eigentümerin behalten oder verwerten." : "Wer nur kurz benutzt und sofort zurückgibt, will sich nichts zueignen."),
      step(mark(t.schuld, t.tatbestand), "Schuld", t.schuld ? "Mit 15 und ausreichender Reife ist die Person nach Jugendstrafrecht verantwortlich." : "Mit 13 ist die Person schuldunfähig (§ 19 StGB)."),
    );
    return {
      figure,
      readouts: [
        ["Tatbestand § 242", t.tatbestand ? "erfüllt" : "nicht erfüllt"],
        ["Ergebnis", t.strafbar ? "strafbarer Diebstahl" : t.tatbestand ? "keine Strafe" : "kein Diebstahl"],
      ],
      note: t.strafbar
        ? "Alle Merkmale liegen vor, die Tat ist rechtswidrig und schuldhaft. Das Jugendgericht entscheidet nach dem JGG über die Folgen."
        : t.tatbestand
          ? "Der Tatbestand ist erfüllt, aber Kinder unter 14 werden nicht bestraft. Für den Schaden kann das Kind trotzdem zivilrechtlich haften, wenn es die nötige Einsicht hatte."
          : "Fehlt ein Merkmal, ist der Tatbestand nicht erfüllt; die weitere Prüfung entfällt. Ein Verhalten kann trotzdem unfair sein oder andere Regeln verletzen.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Jugendgerichtsgesetz: who falls under it, and how it reacts.         */

const AGES = [13, 16, 19, 23];

/** Tat 2 is a typical Jugendverfehlung: a dare out of youthful high spirits. */
const JUVENILE_LAPSE = 2;

/**
 * `jgg`: the case is decided under the JGG. `responsible`: the person can be
 * punished. A 14- to 17-year-old without the maturity of § 3 JGG stays under
 * the JGG but is not responsible: the juvenile judge may order the same
 * measures as a family court (§ 3 Satz 2 JGG).
 */
export function juvenileLaw(s: LabState) {
  const age = AGES[s.alter];
  if (age < 14)
    return { jgg: false, responsible: false, law: "Keine Strafe", text: "Kinder unter 14 sind schuldunfähig. Das Jugendamt kann Hilfen zur Erziehung anbieten." };
  if (age < 18)
    return s.entwicklung === 0
      ? { jgg: true, responsible: true, law: "Jugendgerichtsgesetz", text: "Jugendliche mit ausreichender Reife sind verantwortlich; es gilt das JGG (§ 3 Satz 1 JGG)." }
      : { jgg: true, responsible: false, law: "Jugendgerichtsgesetz, ohne Strafe", text: "Fehlt die Reife, das Unrecht einzusehen, ist der Jugendliche nicht strafrechtlich verantwortlich. Der Jugendrichter kann aber dieselben Erziehungsmaßnahmen anordnen wie das Familiengericht (§ 3 Satz 2 JGG)." };
  if (age < 21) {
    if (s.entwicklung === 1)
      return { jgg: true, responsible: true, law: "Jugendgerichtsgesetz", text: "Der Heranwachsende stand in seiner Entwicklung noch einem Jugendlichen gleich; das Gericht wendet Jugendstrafrecht an (§ 105 Abs. 1 Nr. 1 JGG)." };
    return s.tat === JUVENILE_LAPSE
      ? { jgg: true, responsible: true, law: "Jugendgerichtsgesetz", text: "Der Heranwachsende ist altersgemäß entwickelt, aber die Tat ist eine typische Jugendverfehlung; das Gericht wendet Jugendstrafrecht an (§ 105 Abs. 1 Nr. 2 JGG)." }
      : { jgg: false, responsible: true, law: "Allgemeines Strafrecht", text: "Für einen altersgemäß entwickelten Heranwachsenden gilt das allgemeine Strafrecht, außer die Tat ist eine typische Jugendverfehlung (§ 105 JGG)." };
  }
  return { jgg: false, responsible: true, law: "Allgemeines Strafrecht", text: "Ab 21 Jahren gilt das allgemeine Strafrecht mit Geld- oder Freiheitsstrafe." };
}

export const JGG: LabDef = {
  kind: "jgg",
  title: "Wer fällt unter das Jugendstrafrecht?",
  intro:
    "Stelle Alter, Entwicklungsstand und Tat ein. Das Modell zeigt, welches Recht gilt und welche Reaktionen des JGG in Betracht kommen. Die Entscheidung im Einzelfall trifft das Gericht.",
  sliders: [],
  selects: [
    choose("alter", "Alter zur Zeit der Tat", 3, "13 Jahre", "16 Jahre", "19 Jahre", "23 Jahre"),
    choose("entwicklung", "Entwicklungsstand", 0, "altersgemäß entwickelt", "in der Entwicklung deutlich zurück"),
    choose(
      "tat",
      "Tat",
      0,
      "erster Ladendiebstahl, 30 €, Schaden ersetzt",
      "wiederholte Körperverletzungen an Mitschülern",
      "Mutprobe: nachts mit Freunden ein Ortsschild abgeschraubt",
    ),
  ],
  goals: [
    {
      id: "jugendlicher",
      text: "Zeige einen Jugendlichen, für den das JGG gilt.",
      test: (s) => AGES[s.alter] === 16 && juvenileLaw(s).jgg && juvenileLaw(s).responsible,
    },
    {
      id: "heranwachsender",
      text: "Zeige einen Heranwachsenden, auf den das Gericht Jugendstrafrecht anwendet.",
      test: (s) => AGES[s.alter] === 19 && juvenileLaw(s).jgg,
    },
    {
      id: "jugendstrafe",
      text: "Stelle einen Fall ein, in dem nach dem JGG sogar eine Jugendstrafe in Betracht kommt.",
      test: (s) => juvenileLaw(s).jgg && juvenileLaw(s).responsible && s.tat === 1,
    },
  ],
  witness: {
    jugendlicher: { alter: 1, entwicklung: 0, tat: 0 },
    heranwachsender: { alter: 2, entwicklung: 1, tat: 0 },
    jugendstrafe: { alter: 1, entwicklung: 0, tat: 1 },
  },
  view(s) {
    const j = juvenileLaw(s);
    const punishable = j.jgg && j.responsible;
    const reactions = !j.jgg
      ? j.responsible
        ? "Geld- oder Freiheitsstrafe nach dem StGB"
        : "keine Strafe"
      : !j.responsible
        ? "keine Strafe; Erziehungsmaßnahmen wie beim Familiengericht"
        : s.tat === 1
          ? "Jugendarrest bis zu vier Wochen oder Jugendstrafe, oft zur Bewährung"
          : "Absehen von der Verfolgung, Weisung oder Auflage";
    const ladder = [
      ["Absehen von Verfolgung", 0],
      ["Weisungen", 0],
      ["Zuchtmittel", 1],
      ["Jugendstrafe", 1],
    ] as const;
    const rungs = ladder
      .map(([name, level], i) => {
        const on = punishable && (s.tat === 1 ? level === 1 : level === 0);
        return `<rect class="${on ? "lab-zone-maybe" : "lab-zone-maybe2"}" x="${20 + i * 110}" y="${110 - i * 24}" width="100" height="${40 + i * 24}" rx="6" opacity="${on ? 1 : 0.45}"/><text class="lab-text${on ? " lab-text-strong" : " lab-text-muted"}" x="${70 + i * 110}" y="${142}" text-anchor="middle" style="font-size:11px">${name}</text>`;
      })
      .join("");
    const ruler = svg(
      "Stufenleiter der Reaktionen nach dem JGG",
      `${rungs}<text class="lab-text lab-text-strong" x="20" y="30">${j.law}</text><text class="lab-text lab-text-muted" x="20" y="50">${AGES[s.alter]} Jahre · ${s.entwicklung === 0 ? "altersgemäß" : "entwicklungsverzögert"}</text>`,
      460,
      170,
    );
    return {
      figure:
        ruler +
        flow(
          step(j.jgg ? "ok" : "no", j.law, j.text),
          step(punishable ? "ok" : "skip", "Mögliche Reaktion", reactions.charAt(0).toUpperCase() + reactions.slice(1) + "."),
          step(j.jgg ? "ok" : "skip", "Jugendgerichtshilfe", j.jgg ? "Das Jugendamt bringt Persönlichkeit und Umfeld ins Verfahren ein und schlägt Maßnahmen vor." : "Nicht beteiligt, weil kein Jugendstrafverfahren stattfindet."),
        ),
      readouts: [
        ["Alter", `${AGES[s.alter]} Jahre`],
        ["Recht", j.law],
        ["Reaktion", reactions],
      ],
      note: punishable
        ? "Das JGG soll vor allem erneuten Straftaten entgegenwirken. Je schwerer und häufiger die Taten, desto eingreifender die Reaktion; die Jugendstrafe ist das letzte Mittel."
        : j.jgg
          ? "Der Jugendliche wird nicht bestraft. Das Verfahren bleibt beim Jugendgericht, das erzieherisch reagieren kann."
          : AGES[s.alter] < 14
            ? "Kinder unter 14 werden nicht bestraft; zuständig ist das Jugendamt."
            : "Hier gilt das allgemeine Strafrecht wie für Erwachsene.",
    };
  },
};
