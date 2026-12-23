import type { Verdict } from "./verdict";

/**
 * Hauptlabor 2 · Vorsorge-Kompass. The learner sets four switches for a case; the needle follows them live and shows
 * who may act. The order of the switches is the order of the law: the person decides, an urgent treatment does not wait,
 * then a power of attorney counts, then the emergency representation of spouses, and only then a court.
 */
export type Authority = "self" | "team" | "proxy" | "spouse" | "court";
export type SwitchId = "capable" | "urgent" | "proxy" | "spouse";
export type SwitchValue = "ja" | "nein" | "unselected";

export const SWITCHES: readonly { readonly id: SwitchId; readonly question: string; readonly short: string }[] = [
  { id: "capable", question: "Kann die Person das selbst entscheiden?", short: "Selbst entscheiden?" },
  { id: "urgent", question: "Ist eine Behandlung unaufschiebbar und niemand rechtzeitig zu fragen?", short: "Unaufschiebbar?" },
  { id: "proxy", question: "Gibt es eine Vollmacht für genau diesen Bereich?", short: "Vollmacht dafür?" },
  { id: "spouse", question: "Gibt es Ehe- oder Lebenspartner, und geht es um Gesundheit?", short: "Ehe und Gesundheit?" },
];

export const AUTHORITIES: readonly { readonly id: Authority; readonly label: string; readonly sub: string }[] = [
  { id: "self", label: "Die Person selbst", sub: "auch gegen den Rat der Kinder" },
  { id: "team", label: "Das ärztliche Team", sub: "sofort, nach mutmaßlichem Willen" },
  { id: "proxy", label: "Die bevollmächtigte Person", sub: "im genannten Bereich" },
  { id: "spouse", label: "Ehe- oder Lebenspartner", sub: "Notvertretung, befristet" },
  { id: "court", label: "Das Betreuungsgericht", sub: "bestellt jemanden, auch Kinder" },
];

export type Facts = Readonly<Record<SwitchId, "ja" | "nein">>;

/** Who may act for the given switches; `null` while a switch that matters is still open. */
export function decide(switches: Readonly<Record<SwitchId, SwitchValue>>): Authority | null {
  const { capable, urgent, proxy, spouse } = switches;
  if (capable === "ja") return "self";
  if (capable !== "nein") return null;
  if (urgent === "ja") return "team";
  if (urgent !== "nein") return null;
  if (proxy === "ja") return "proxy";
  if (proxy !== "nein") return null;
  return spouse === "ja" ? "spouse" : spouse === "nein" ? "court" : null;
}

/** Switches that are read for these facts; the later ones do not matter any more. */
export function relevantSwitches(facts: Facts): readonly SwitchId[] {
  const ids: SwitchId[] = [];
  for (const { id } of SWITCHES) {
    ids.push(id);
    if (facts[id] === "ja") break;
  }
  return ids;
}

export interface CompassFollowUp {
  readonly id: string;
  readonly label: string;
  readonly verdict: Verdict;
  readonly text: string;
}

export interface CompassCase {
  readonly id: string;
  readonly nr: number;
  readonly title: string;
  readonly text: string;
  readonly facts: Facts;
  /** What the text says about each switch that matters; shown when that switch is set wrongly. */
  readonly why: Partial<Readonly<Record<SwitchId, string>>>;
  readonly followUps: readonly [CompassFollowUp, CompassFollowUp, CompassFollowUp];
  readonly refs: readonly string[];
}

const right = (id: string, label: string, text: string): CompassFollowUp => ({ id, label, verdict: "right", text });
const wrong = (id: string, label: string, text: string): CompassFollowUp => ({ id, label, verdict: "caution", text });

export const COMPASS_CASES: readonly CompassCase[] = [
  {
    id: "walter-sofort",
    nr: 1,
    title: "Walter in der Notaufnahme",
    text: "Walter, verwitwet, kommt nach einem Schlaganfall bewusstlos in die Klinik und muss sofort behandelt werden. Eine Vollmacht gibt es nicht. Kim sitzt im Zug und ist nicht zu erreichen.",
    facts: { capable: "nein", urgent: "ja", proxy: "nein", spouse: "nein" },
    why: {
      capable: "Walter ist bewusstlos und kann gerade nichts entscheiden.",
      urgent: "Die Behandlung muss sofort beginnen, und Kim ist nicht zu erreichen.",
    },
    followUps: [
      wrong("a", "Die Behandlung muss warten, bis Kim zustimmt.", "Eine unaufschiebbare Behandlung wartet darauf nicht. Außerdem dürfte Kim ohne Vollmacht gar nicht zustimmen."),
      right("b", "Maßgeblich ist, was Walter mutmaßlich gewollt hätte.", "Das Team behandelt sofort, so wie es dem mutmaßlichen Willen entspricht. Wer Walter später vertritt, klärt sich danach."),
      wrong("c", "Ohne Unterschrift darf niemand Walter anfassen.", "Im Notfall braucht es keine Unterschrift, wenn sie nicht rechtzeitig zu bekommen ist."),
    ],
    refs: ["bgb-630d"],
  },
  {
    id: "walter-reha",
    nr: 2,
    title: "Walters Platz in der Reha",
    text: "Drei Wochen später ist Walter wach, versteht aber keine längeren Sätze. Nun geht es um einen Platz in der Reha. Walter ist verwitwet, eine Vollmacht fehlt. Kim ist das einzige Kind.",
    facts: { capable: "nein", urgent: "nein", proxy: "nein", spouse: "nein" },
    why: {
      capable: "Walter versteht keine längeren Sätze und kann diese Entscheidung gerade nicht treffen.",
      urgent: "Die Reha wird geplant. Es bleibt Zeit, eine Vertretung zu klären.",
      proxy: "Eine Vollmacht fehlt. Dass Kim das einzige Kind ist, ersetzt sie nicht.",
      spouse: "Walter ist verwitwet. Für Kinder gilt die Notvertretung nicht.",
    },
    followUps: [
      wrong("a", "Kim darf als einziges Kind schon jetzt unterschreiben.", "Kinder rücken nicht von selbst nach. Kim braucht dafür die Bestellung durch das Gericht."),
      wrong("b", "Die Klinik sucht die Betreuung aus.", "Die Klinik kann das Verfahren anregen. Auswählen und bestellen darf nur das Gericht."),
      right("c", "Kim kann dem Gericht anbieten, die Betreuung zu übernehmen.", "Das Gericht prüft, ob Kim geeignet ist, und achtet auf Walters Wünsche."),
    ],
    refs: ["bgb-1814", "bgb-1816"],
  },
  {
    id: "gerda-streit",
    nr: 3,
    title: "Streit an Gerdas Bett",
    text: "Gerda ist nach einem Unfall seit Tagen nicht ansprechbar. In den nächsten Tagen steht eine Entscheidung über die weitere Behandlung an. Alex hat eine Vollmacht für Gesundheitsfragen, der Bruder ist anderer Meinung.",
    facts: { capable: "nein", urgent: "nein", proxy: "ja", spouse: "nein" },
    why: {
      capable: "Gerda ist nicht ansprechbar.",
      urgent: "Für die Entscheidung bleiben einige Tage, und Alex ist zu erreichen.",
      proxy: "Gerda hat Alex für genau diese Fragen bevollmächtigt.",
    },
    followUps: [
      right("a", "Alex richtet sich nach Gerdas Willen, nicht nach dem eigenen.", "Es zählt, was Gerda gewollt hätte. Dazu soll sich auch der Bruder äußern können."),
      wrong("b", "Die Geschwister stimmen ab, und die Mehrheit entscheidet.", "Eine Abstimmung gibt es nicht. Gerda hat festgelegt, wer entscheidet."),
      wrong("c", "Alex darf erst handeln, wenn der Bruder zustimmt.", "Die Zustimmung des Bruders ist nicht nötig. Ihn anzuhören ist trotzdem richtig."),
    ],
    refs: ["bgb-1814", "bgb-1827", "bgb-1828"],
  },
  {
    id: "ayse-ehe",
    nr: 4,
    title: "Mehmet am Bett von Ayşe",
    text: "Ayşe ist seit gestern bewusstlos. Morgen soll eine geplante Untersuchung stattfinden, die eine Einwilligung braucht. Eine Vollmacht gibt es nicht. Ayşe und Mehmet sind verheiratet und leben zusammen.",
    facts: { capable: "nein", urgent: "nein", proxy: "nein", spouse: "ja" },
    why: {
      capable: "Ayşe ist bewusstlos.",
      urgent: "Die Untersuchung ist für morgen geplant, und Mehmet kann gefragt werden.",
      proxy: "Im Text steht, dass es keine Vollmacht gibt.",
      spouse: "Mehmet und Ayşe sind verheiratet, leben zusammen, und es geht um Gesundheit.",
    },
    followUps: [
      wrong("a", "Mehmet darf jetzt auch das Konto von Ayşe verwalten.", "Die Notvertretung gilt nur für Gesundheitsfragen, nicht für Geld."),
      right("b", "Das Recht ist befristet und gilt nur für Gesundheitsfragen.", "Danach oder für andere Bereiche braucht es eine Vollmacht oder eine Betreuung."),
      wrong("c", "Toni muss als Kind mitunterschreiben.", "Kinder haben hier keine eigene Stimme. Toni kann aber sagen, was Ayşe wollte."),
    ],
    refs: ["bgb-1358", "bmjv-notvertretung"],
  },
  {
    id: "mehmet-konto",
    nr: 5,
    title: "Mehmets Konto",
    text: "Mehmet kann nach einer schweren Krankheit nichts mehr selbst regeln. Das Sparkonto läuft nur auf Mehmets Namen und soll aufgelöst werden. Eine Vollmacht hat Mehmet nie erteilt. Ayşe und Toni wollen helfen.",
    facts: { capable: "nein", urgent: "nein", proxy: "nein", spouse: "nein" },
    why: {
      capable: "Mehmet kann nichts mehr selbst regeln.",
      urgent: "Es geht um ein Konto, nicht um eine Behandlung.",
      proxy: "Mehmet hat nie eine Vollmacht erteilt.",
      spouse: "Verheiratet sind sie, aber es geht um Geld. Dafür gilt die Notvertretung nicht.",
    },
    followUps: [
      wrong("a", "Im Notfall gilt die Notvertretung auch bei der Bank.", "Sie umfasst nur Gesundheitsfragen. Für die Bank ist sie keine Vollmacht."),
      wrong("b", "Toni darf das als Kind erledigen.", "Ohne Vollmacht oder Betreuung darf Toni nicht über das Konto verfügen."),
      right("c", "Eine Bankvollmacht hätte den Weg zum Gericht wohl erspart.", "Genügt eine Vollmacht, ist eine Betreuung nicht nötig. Am sichersten ist eine, die direkt bei der Bank erteilt wurde."),
    ],
    refs: ["bgb-1358", "bgb-1814", "vz-vollmacht"],
  },
  {
    id: "walter-eingriff",
    nr: 6,
    title: "Ein gefährlicher Eingriff",
    text: "Walter ist nicht ansprechbar. In einer Woche ist ein Eingriff möglich, an dem Walter sterben könnte. Kim hat eine Vollmacht, die solche Eingriffe ausdrücklich nennt. Kim und die Ärztin sind sich uneinig, was Walter wollte.",
    facts: { capable: "nein", urgent: "nein", proxy: "ja", spouse: "nein" },
    why: {
      capable: "Walter ist nicht ansprechbar.",
      urgent: "Bis zum Eingriff bleibt eine Woche.",
      proxy: "Die Vollmacht nennt gefährliche Eingriffe ausdrücklich.",
    },
    followUps: [
      right("a", "Das Betreuungsgericht muss zusätzlich zustimmen.", "Bei begründeter Lebensgefahr und Uneinigkeit über den Willen reicht die Vollmacht allein nicht."),
      wrong("b", "Kim entscheidet allein, dafür ist die Vollmacht da.", "Meistens ja. Bei Lebensgefahr und Streit über Walters Willen muss aber das Gericht zustimmen."),
      wrong("c", "Die Ärztin entscheidet allein, weil es gefährlich ist.", "Die Gefahr gibt der Ärztin kein Recht, für Walter zu entscheiden."),
    ],
    refs: ["bgb-1820", "bgb-1829"],
  },
  {
    id: "hilde-heim",
    nr: 7,
    title: "Hildes Heimvertrag",
    text: "Hilde kann wegen einer fortgeschrittenen Demenz keine Verträge mehr schließen. Renate, die Nichte, hat eine Vollmacht nur für Gesundheitsfragen. Nun soll in den nächsten Wochen ein Heimvertrag unterschrieben werden.",
    facts: { capable: "nein", urgent: "nein", proxy: "nein", spouse: "nein" },
    why: {
      capable: "Hilde kann keine Verträge mehr schließen.",
      urgent: "Es geht um einen Vertrag, nicht um eine Behandlung.",
      proxy: "Die Vollmacht nennt nur Gesundheitsfragen. Ein Heimvertrag gehört nicht dazu.",
      spouse: "Renate ist die Nichte, und es geht nicht um eine Behandlung.",
    },
    followUps: [
      wrong("a", "Wer für die Gesundheit zuständig ist, darf auch Verträge schließen.", "Das müsste in der Vollmacht stehen. Hier steht es nicht."),
      right("b", "Eine Vollmacht gilt nur für die Bereiche, die darin stehen.", "Deshalb lohnt es sich, beim Schreiben Wohnung, Verträge, Geld und Post mitzudenken."),
      wrong("c", "Das Heim darf für Hilde unterschreiben.", "Das Heim ist Vertragspartner und kann Hilde nicht vertreten."),
    ],
    refs: ["bgb-1814", "bgb-1820", "vz-vollmacht"],
  },
  {
    id: "gerda-wille",
    nr: 8,
    title: "Gerda bleibt in der Wohnung",
    text: "Gerda ist zweimal gestolpert und will trotzdem allein wohnen bleiben. Gerda kennt die Risiken, wägt sie ab und sagt Nein zum Heim. Alex hat eine Vollmacht und findet das falsch.",
    facts: { capable: "ja", urgent: "nein", proxy: "ja", spouse: "nein" },
    why: { capable: "Gerda kennt die Risiken und wägt sie ab. Eine Entscheidung wird nicht ungültig, weil sie anderen missfällt." },
    followUps: [
      wrong("a", "Alex darf mit der Vollmacht die Wohnung kündigen.", "Eine Vollmacht ist kein Mittel gegen Gerdas Willen. Solange Gerda selbst entscheiden kann, gilt Gerdas Nein."),
      wrong("b", "Das Gericht kann auf Wunsch der Kinder trotzdem eine Betreuung bestellen.", "Gegen den freien Willen darf keine Betreuung bestellt werden."),
      right("c", "Alex darf raten, bitten und Hilfe anbieten, mehr nicht.", "Gute Fragen sind: Was würde das Wohnen sicherer machen? Und wann wollen wir neu darüber reden?"),
    ],
    refs: ["bgb-1814"],
  },
];

export interface CompassState extends Readonly<Record<SwitchId, SwitchValue>> {
  readonly caseId: string;
  readonly followUp: string;
  readonly solved: readonly string[];
}

export type CompassKey = "caseId" | "followUp" | SwitchId;

const OPEN = { capable: "unselected", urgent: "unselected", proxy: "unselected", spouse: "unselected", followUp: "unselected" } as const;

export const COMPASS_INITIAL: CompassState = { caseId: COMPASS_CASES[0]!.id, ...OPEN, solved: [] };

/** Switches the case needs and the learner still reads: below the learner's own first "ja" none counts any more. */
function readSwitches(scene: CompassCase, state: CompassState): readonly SwitchId[] {
  const settled = SWITCHES.findIndex((s) => state[s.id] === "ja");
  return relevantSwitches(scene.facts).filter((id) => settled < 0 || SWITCHES.findIndex((s) => s.id === id) <= settled);
}

/** Switches set against the text of the case. There is never more than one: a wrong "ja" ends the reading. */
function wrongSwitches(scene: CompassCase, state: CompassState): readonly SwitchId[] {
  return readSwitches(scene, state).filter((id) => state[id] !== "unselected" && state[id] !== scene.facts[id]);
}

function isSolved(scene: CompassCase, state: CompassState): boolean {
  return (
    decide(state) === decide(scene.facts) &&
    relevantSwitches(scene.facts).every((id) => state[id] === scene.facts[id]) &&
    scene.followUps.find((f) => f.id === state.followUp)?.verdict === "right"
  );
}

/** A new case opens all switches again; solved cases stay solved. */
export function changeCompass(state: CompassState, key: CompassKey, value: string): CompassState {
  const next = (key === "caseId" ? { ...state, ...OPEN, caseId: value } : { ...state, [key]: value }) as CompassState;
  const scene = COMPASS_CASES.find((x) => x.id === next.caseId)!;
  return isSolved(scene, next) && !next.solved.includes(scene.id) ? { ...next, solved: [...next.solved, scene.id] } : next;
}

export function evaluateCompass(state: CompassState) {
  const scene = COMPASS_CASES.find((x) => x.id === state.caseId)!;
  const authority = decide(state);
  const target = decide(scene.facts)!;
  const wrongIds = wrongSwitches(scene, state);
  const followUp = scene.followUps.find((f) => f.id === state.followUp);
  const solvedNow = isSolved(scene, state);
  const needleRight = authority !== null && !wrongIds.length && authority === target;
  const untouched = !followUp && SWITCHES.every((s) => state[s.id] === "unselected");
  const name = AUTHORITIES.find((a) => a.id === authority)?.label;

  let summary: string;
  if (untouched) summary = "Stell die Weichen von oben nach unten. Die Nadel folgt dir.";
  else if (solvedNow) summary = `Lage ${scene.nr} ist gelöst.`;
  else if (wrongIds.length) summary = `Weiche ${SWITCHES.findIndex((s) => s.id === wrongIds[0]) + 1} passt nicht zum Text.`;
  else if (!authority) summary = "Bis hierher stimmt es. Stell die nächste Weiche.";
  else if (!followUp) summary = `Die Nadel stimmt: ${name}. Was gilt hier außerdem?`;
  else summary = "Die Nadel stimmt, der zweite Satz noch nicht.";
  if (!untouched && !solvedNow && !wrongIds.length && !authority && followUp) summary = "Die Nadel ist noch offen. Stell die nächste Weiche.";

  const notes: string[] = wrongIds.map((id) => `Weiche ${SWITCHES.findIndex((s) => s.id === id) + 1}: ${scene.why[id]}`);
  if (needleRight) {
    const last = relevantSwitches(scene.facts).at(-1)!;
    notes.push(`Nadel: ${scene.why[last]}`);
  }
  if (followUp) notes.push(`Außerdem: ${followUp.text}`);

  const has = (...ids: readonly string[]): boolean => ids.every((id) => state.solved.includes(id));
  return {
    scene,
    authority,
    needleRight,
    wrongIds,
    /** Switches that matter in this case and match its text. */
    rightIds: readSwitches(scene, state).filter((id) => state[id] === scene.facts[id]),
    followUp,
    solvedNow,
    statusLevel: (solvedNow ? "ok" : "caution") as "ok" | "caution" | "hazard",
    pill: solvedNow ? "gelöst" : untouched ? "noch offen" : wrongIds.length ? "Weiche prüfen" : needleRight ? "Nadel stimmt" : "unterwegs",
    summary,
    notes,
    goals: [
      { id: "kinder", label: "Gezeigt, was Kinder ohne und mit Vollmacht dürfen (Lagen 1, 2, 3 und 8)", done: has("walter-sofort", "walter-reha", "gerda-streit", "gerda-wille") },
      { id: "notvertretung", label: "Die Grenze der Notvertretung gefunden (Lagen 4 und 5)", done: has("ayse-ehe", "mehmet-konto") },
      { id: "gericht", label: "Erkannt, wann eine Vollmacht allein nicht reicht (Lagen 6 und 7)", done: has("walter-eingriff", "hilde-heim") },
    ],
  };
}
