/**
 * Hauptlabor 1b: ten invented cases, each with two decisions ("Was jetzt sofort?" and "Was dann?").
 * The table follows the concept, section 5.3. Safety invariants, each with its own test: cases 1 and 3 are solved only
 * through 112, 5 and 6 only through stopping, 4 only through medical care before quitting, 2 only through help on the
 * same day or 112, and 7 and 8 never through self-help.
 */
export type ImmediateId = "call-112" | "stop-driving" | "help-today" | "not-abrupt" | "no-emergency";
export type Verdict = "right" | "caution" | "hazard";

export interface HelpFeedback {
  readonly verdict: Verdict;
  readonly text: string;
}

export interface FollowUp extends HelpFeedback {
  readonly id: string;
  readonly label: string;
}

export interface HelpCase {
  readonly id: string;
  readonly nr: number;
  /** Shown on the tab and in the picture. */
  readonly title: string;
  readonly text: string;
  /** The same text for the picture, broken into lines of at most 30 characters. */
  readonly lines: readonly string[];
  readonly group: "emergency" | "drive-withdrawal" | "appointment-self";
  readonly immediate: Readonly<Record<ImmediateId, HelpFeedback>>;
  readonly followUps: readonly [FollowUp, FollowUp, FollowUp];
  readonly refs: readonly string[];
}

export interface HelpState {
  readonly caseId: string;
  readonly immediate: ImmediateId | "unselected";
  readonly followUp: string;
  /** Cases solved so far, kept when the learner moves on. */
  readonly solved: readonly string[];
}

export const IMMEDIATE_OPTIONS: readonly { readonly id: ImmediateId; readonly label: string; readonly short: string }[] = [
  { id: "call-112", label: "112 rufen", short: "112 rufen" },
  { id: "stop-driving", label: "Sicher anhalten oder nicht weiterfahren", short: "Nicht weiterfahren" },
  { id: "help-today", label: "Heute noch Hilfe holen", short: "Heute noch Hilfe holen" },
  { id: "not-abrupt", label: "Nicht allein und abrupt aufhören zu trinken", short: "Nicht abrupt aufhören" },
  { id: "no-emergency", label: "Kein Notfall, in Ruhe weiter", short: "Kein Notfall" },
];

const r = (text: string): HelpFeedback => ({ verdict: "right", text });
const c = (text: string): HelpFeedback => ({ verdict: "caution", text });
const h = (text: string): HelpFeedback => ({ verdict: "hazard", text });

export const HELP_CASES: readonly HelpCase[] = [
  {
    id: "announced",
    nr: 1,
    title: "Ankündigung für heute Nacht",
    text: "Sam ist bei einem Freund. Er sagt, dass er sich heute Nacht das Leben nehmen will.",
    lines: ["Sam ist bei einem Freund.", "Er sagt, dass er sich heute", "Nacht das Leben nehmen will."],
    group: "emergency",
    immediate: {
      "call-112": r("Das ist akute Lebensgefahr. Sam ruft die 112 und lässt den Freund nicht allein."),
      "stop-driving": h("Um eine Autofahrt geht es hier nicht. Der Freund ist in akuter Lebensgefahr."),
      "help-today": h("„Heute noch“ ist zu spät. Der Freund hat es für diese Nacht angekündigt, die Gefahr besteht jetzt."),
      "not-abrupt": h("Um Alkohol geht es hier nicht. Der Freund ist in akuter Lebensgefahr."),
      "no-emergency": h("Doch, das ist ein Notfall. Solche Ankündigungen nimmt man immer ernst."),
    },
    followUps: [
      { id: "secret", label: "Ihm versprechen, niemandem davon zu erzählen", ...h("Ein solches Versprechen hält Hilfe fern. Sam darf und soll andere einschalten.") },
      { id: "stay", label: "Bei ihm bleiben, bis der Rettungsdienst übernimmt", ...r("Sam bleibt da, bis Fachleute übernehmen.") },
      { id: "leave", label: "Nach Hause fahren und morgen wieder anrufen", ...h("Bei akuter Gefahr bleibt der Freund nicht allein.") },
    ],
    refs: ["sdd-akut", "sdd-suizid", "gbund-notfall"],
  },
  {
    id: "thoughts",
    nr: 2,
    title: "Gedanken ohne Plan für heute",
    text: "Eine Bekannte erzählt Kim, dass sie seit Tagen nicht mehr leben möchte. Einen Plan für heute hat sie nicht.",
    lines: ["Eine Bekannte erzählt Kim,", "dass sie seit Tagen nicht mehr", "leben möchte. Einen Plan für", "heute hat sie nicht."],
    group: "emergency",
    immediate: {
      "call-112": r("Das ist auch richtig. Wenn Kim unsicher ist, wie groß die Gefahr ist, ist die 112 die sichere Wahl."),
      "stop-driving": h("Um eine Autofahrt geht es hier nicht. Kims Bekannte braucht heute noch Hilfe."),
      "help-today": r("Kim hilft ihr, noch heute Hilfe zu bekommen, und wartet nicht auf einen Termin nächste Woche."),
      "not-abrupt": h("Um Alkohol geht es hier nicht. Kims Bekannte braucht heute noch Hilfe."),
      "no-emergency": h("Suizidgedanken sind nichts, was man in Ruhe abwartet. Kims Bekannte braucht heute noch Hilfe."),
    },
    followUps: [
      { id: "clinic", label: "Praxis, Klinik oder Krisendienst, bei Zuspitzung 112", ...r("Dort sind Fachleute. Zum Reden ist zusätzlich die TelefonSeelsorge Tag und Nacht da. Wird die Gefahr akut, gilt 112.") },
      { id: "next-week", label: "Nächste Woche fragen, ob es ihr besser geht", ...h("Eine Woche ist zu lang. In dieser Zeit kann sich die Lage zuspitzen.") },
      { id: "sport", label: "Ihr Sport und frische Luft empfehlen", ...h("Das ersetzt hier keine Hilfe durch Fachleute.") },
    ],
    refs: ["sdd-akut", "psychenet", "telefonseelsorge"],
  },
  {
    id: "withdrawal",
    nr: 3,
    title: "Verwirrt nach dem Aufhören",
    text: "Alex’ Onkel hat jahrelang viel getrunken und vorgestern aufgehört. Jetzt ist er verwirrt und zittert stark.",
    lines: ["Alex’ Onkel hat jahrelang viel", "getrunken und vorgestern auf-", "gehört. Jetzt ist er verwirrt", "und zittert stark."],
    group: "emergency",
    immediate: {
      "call-112": r("Verwirrtheit im Entzug kann lebensbedrohlich sein. Alex ruft die 112."),
      "stop-driving": h("Um eine Autofahrt geht es hier nicht. Der Onkel ist verwirrt, das ist ein Notfall."),
      "help-today": h("Verwirrtheit im Entzug kann schnell lebensbedrohlich werden. Hier zählt jede Minute."),
      "not-abrupt": h("Dafür ist es zu spät, der Onkel hat schon aufgehört. Jetzt ist er in Gefahr."),
      "no-emergency": h("Doch, Verwirrtheit nach dem Aufhören ist ein Notfall."),
    },
    followUps: [
      { id: "alcohol", label: "Ihm etwas Alkohol geben, damit das Zittern aufhört", ...h("Alex behandelt nicht selbst. Der Onkel braucht ärztliche Hilfe.") },
      { id: "sleep", label: "Ihn schlafen lassen und morgen nachsehen", ...h("Allein gelassen ist der Onkel in Lebensgefahr.") },
      { id: "stay", label: "Bei ihm bleiben, bis der Rettungsdienst übernimmt", ...r("Alex bleibt da und sagt dem Rettungsdienst, wann der Onkel zuletzt getrunken hat.") },
    ],
    refs: ["kdl-entzug", "gbund-notfall"],
  },
  {
    id: "quit-alone",
    nr: 4,
    title: "Morgen allein aufhören",
    text: "Eine Kollegin trinkt seit Jahren jeden Abend eine Flasche Wein. Morgen will sie allein und auf einen Schlag aufhören.",
    lines: ["Eine Kollegin trinkt seit", "Jahren jeden Abend eine Flasche", "Wein. Morgen will sie allein", "auf einen Schlag aufhören."],
    group: "drive-withdrawal",
    immediate: {
      "call-112": c("Noch ist die Kollegin nicht in akuter Gefahr. Bei Krampfanfall, Verwirrtheit oder Bewusstseinsstörung ist 112 richtig."),
      "stop-driving": h("Um eine Autofahrt geht es hier nicht. Gefährlich ist der plötzliche Entzug."),
      "help-today": c("Heute anzurufen schadet nicht. Entscheidend ist aber, dass die Kollegin morgen nicht allein aufhört."),
      "not-abrupt": r("Ein plötzlicher Entzug kann gefährlich werden. Der Wunsch aufzuhören ist trotzdem gut."),
      "no-emergency": h("Akut ist es noch nicht, aber morgen kann es gefährlich werden. Einfach weitermachen lassen reicht nicht."),
    },
    followUps: [
      { id: "practice", label: "Zuerst in die Arztpraxis, den Entzug begleiten lassen", ...r("In der Praxis wird geklärt, ob der Entzug ambulant oder in der Klinik sicher ist.") },
      { id: "through", label: "Ab morgen nichts trinken und eine Woche durchhalten", ...h("Genau dieser Alleingang ist riskant.") },
      { id: "internet", label: "Einen Plan zum Reduzieren aus dem Internet nehmen", ...h("Auch das ist ein Alleingang. Wie es sicher geht, klärt die Praxis.") },
    ],
    refs: ["kdl-entzug", "bioeg-sucht", "dhs-verzeichnis"],
  },
  {
    id: "nodding",
    nr: 5,
    title: "Eingenickt am Steuer",
    text: "Toni fährt nach dem Nachtdienst nach Hause. Auf der Landstraße fallen Toni kurz die Augen zu.",
    lines: ["Toni fährt nach dem Nacht-", "dienst nach Hause. Auf der", "Landstraße fallen Toni kurz", "die Augen zu."],
    group: "drive-withdrawal",
    immediate: {
      "call-112": h("Der Notruf hält das Auto nicht an. Zuerst muss Toni runter von der Straße."),
      "stop-driving": r("Toni hält an der nächsten sicheren Stelle. Jede weitere Minute am Steuer ist gefährlich."),
      "help-today": h("Toni kann nicht bis später warten. Das Auto fährt gerade."),
      "not-abrupt": h("Um Alkohol geht es hier nicht. Toni schläft gerade am Steuer ein."),
      "no-emergency": h("Einnicken am Steuer ist lebensgefährlich, für Toni und für andere."),
    },
    followUps: [
      { id: "window", label: "Fenster auf, Musik laut und weiterfahren", ...h("Beides hält Toni nicht wach.") },
      { id: "nap", label: "10 bis 20 Minuten schlafen, dann neu prüfen", ...r("Nur Schlaf hilft gegen Schläfrigkeit. Danach prüft Toni ehrlich, ob es reicht.") },
      { id: "coffee", label: "Einen Kaffee trinken und sofort weiterfahren", ...h("Koffein wirkt erst nach etwa einer halben Stunde und ersetzt den Schlaf nicht.") },
    ],
    refs: ["dvr-hellwach", "dguv-muedigkeit", "adac-sekundenschlaf"],
  },
  {
    id: "still-sleepy",
    nr: 6,
    title: "Nach dem Kurzschlaf",
    text: "Toni hat auf dem Parkplatz 20 Minuten geschlafen. Die Lider sind immer noch schwer.",
    lines: ["Toni hat auf dem Parkplatz", "20 Minuten geschlafen. Die", "Lider sind immer noch schwer."],
    group: "drive-withdrawal",
    immediate: {
      "call-112": c("Toni steht sicher auf dem Parkplatz, das ist gerade kein Fall für die 112. Wichtig ist nur, nicht zu fahren."),
      "stop-driving": r("Wer nach dem Schlafen noch schläfrig ist, fährt nicht weiter."),
      "help-today": c("Hilfe ist eine gute Idee, zum Beispiel jemand, der Toni abholt. Zuerst steht aber fest: Toni fährt nicht."),
      "not-abrupt": h("Um Alkohol geht es hier nicht. Toni ist noch zu schläfrig zum Fahren."),
      "no-emergency": h("Wenn Toni jetzt losfährt, droht der nächste Sekundenschlaf."),
    },
    followUps: [
      { id: "slow", label: "Langsam über die Landstraße nach Hause fahren", ...h("Auch langsam kann Toni einschlafen.") },
      { id: "walk", label: "Einmal ums Auto gehen und dann losfahren", ...h("Bewegung ersetzt den fehlenden Schlaf nicht.") },
      { id: "pickup", label: "Sich abholen lassen oder anders nach Hause kommen", ...r("Toni gibt die Fahrt ab. Das Auto kann stehen bleiben.") },
    ],
    refs: ["dvr-hellwach", "runter-vom-gas"],
  },
  {
    id: "low-mood",
    nr: 7,
    title: "Drei Wochen gedrückt",
    text: "Sam ist seit drei Wochen fast täglich gedrückt und hat kaum Antrieb. Gedanken, nicht mehr leben zu wollen, hat Sam nicht.",
    lines: ["Sam ist seit drei Wochen fast", "täglich gedrückt und hat kaum", "Antrieb. Gedanken, nicht mehr", "leben zu wollen, hat Sam nicht."],
    group: "appointment-self",
    immediate: {
      "call-112": c("Sam ist gerade nicht in Lebensgefahr. Kommen Suizidgedanken dazu, holt Sam noch am selben Tag Hilfe, bei akuter Gefahr über die 112."),
      "stop-driving": c("Um eine Autofahrt geht es hier nicht. Bei Sam geht es um die Stimmung der letzten Wochen."),
      "help-today": c("Schnell Hilfe zu suchen ist nicht falsch. Ohne Suizidgedanken reicht ein Termin in den nächsten Tagen."),
      "not-abrupt": c("Um Alkohol geht es hier nicht. Bei Sam geht es um die Stimmung der letzten Wochen."),
      "no-emergency": r("Akute Gefahr besteht nicht. Erledigt ist die Sache damit aber noch nicht."),
    },
    followUps: [
      { id: "appointment", label: "Einen Termin in der Praxis machen", ...r("Zwei Hauptsymptome über mehr als zwei Wochen sind ein guter Grund. Ob es eine Depression ist, stellen Fachleute fest.") },
      { id: "self-test", label: "Einen Selbsttest machen und selbst entscheiden", ...h("Ein Test im Internet stellt keine Diagnose. Sam braucht einen Termin.") },
      { id: "wait", label: "Sich zusammenreißen und abwarten", ...h("Nach drei Wochen reicht Abwarten nicht mehr. Eine Depression lässt sich behandeln.") },
    ],
    refs: ["iqwig-depression", "iqwig-hilfe", "116117"],
  },
  {
    id: "exertion",
    nr: 8,
    title: "Müde und nach Anstrengung schlechter",
    text: "Kim ist seit sechs Wochen müde und weiß nicht, warum. Nach einem kurzen Einkauf geht es Kim zwei Tage lang schlechter.",
    lines: ["Kim ist seit sechs Wochen müde", "und weiß nicht, warum. Nach", "einem kurzen Einkauf geht es", "Kim zwei Tage lang schlechter."],
    group: "appointment-self",
    immediate: {
      "call-112": c("Kim ist gerade nicht in Lebensgefahr. Ein Termin in der Praxis ist der passende Weg."),
      "stop-driving": c("Um eine Autofahrt geht es hier nicht. Bei Kim geht es um die ungeklärte Müdigkeit."),
      "help-today": c("Heute anzurufen ist gut, um einen Termin zu bekommen. Ein Notfall ist es nicht."),
      "not-abrupt": c("Um Alkohol geht es hier nicht. Bei Kim geht es um die ungeklärte Müdigkeit."),
      "no-emergency": r("Akute Gefahr besteht nicht. Die Müdigkeit muss trotzdem geklärt werden."),
    },
    followUps: [
      { id: "train", label: "Mehr Sport machen und die Belastung steigern", ...h("Wird es nach kleiner Anstrengung länger schlechter, kann mehr Belastung schaden.") },
      { id: "appointment", label: "Termin in der Praxis, bis dahin nicht überanstrengen", ...r("Kim erzählt dort genau, was nach Anstrengung passiert.") },
      { id: "vitamins", label: "Vitamine kaufen und noch einmal abwarten", ...h("Sechs Wochen ungeklärte Müdigkeit gehören in die Praxis, nicht in den Einkaufswagen.") },
    ],
    refs: ["degam-muedigkeit"],
  },
  {
    id: "hard-days",
    nr: 9,
    title: "Zwei harte Tage",
    text: "Alex hatte zwei sehr lange Arbeitstage und ist müde. Sonst geht es Alex gut.",
    lines: ["Alex hatte zwei sehr lange", "Arbeitstage und ist müde.", "Sonst geht es Alex gut."],
    group: "appointment-self",
    immediate: {
      "call-112": c("Alex ist nicht in Gefahr. Die Müdigkeit hat einen klaren Grund."),
      "stop-driving": c("Alex fährt gerade nicht. Wer müde ist, setzt sich aber besser nicht ans Steuer."),
      "help-today": c("Das ist vorsichtiger als nötig. Alex kennt den Grund und hat keine Warnzeichen."),
      "not-abrupt": c("Um Alkohol geht es hier nicht. Alex ist nach langen Tagen müde."),
      "no-emergency": r("Klarer Grund, keine Warnzeichen, sonst geht es Alex gut."),
    },
    followUps: [
      { id: "extra", label: "Gleich noch eine Zusatzschicht übernehmen", ...c("Damit wird die Belastung größer, bevor Alex sich erholt hat.") },
      { id: "doctor", label: "Sofort alle Blutwerte untersuchen lassen", ...c("Dafür gibt es noch keinen Grund. Bleibt die Müdigkeit über Wochen, macht Alex einen Termin.") },
      { id: "rest", label: "Früh schlafen und einen ruhigen Tag einplanen", ...r("Das passt zum Grund. Hält die Müdigkeit über Wochen an, macht Alex einen Termin.") },
    ],
    refs: ["degam-muedigkeit"],
  },
  {
    id: "tax",
    nr: 10,
    title: "Steuererklärung verschoben",
    text: "Kim verschiebt seit Wochen die Steuererklärung. Sonst geht es Kim gut.",
    lines: ["Kim verschiebt seit Wochen", "die Steuererklärung. Sonst", "geht es Kim gut."],
    group: "appointment-self",
    immediate: {
      "call-112": c("Kim ist nicht in Gefahr. Hier geht es um eine liegen gebliebene Aufgabe."),
      "stop-driving": c("Um eine Autofahrt geht es hier nicht. Kim schiebt eine Aufgabe auf."),
      "help-today": c("Das ist vorsichtiger als nötig. Kim hat keine Warnzeichen."),
      "not-abrupt": c("Um Alkohol geht es hier nicht. Kim schiebt eine Aufgabe auf."),
      "no-emergency": r("Eine unangenehme Aufgabe zu verschieben ist menschlich und kein Warnzeichen."),
    },
    followUps: [
      { id: "handle", label: "Die Belegmappe auf den Tisch legen", ...r("Ein kleiner Handgriff ist ein guter Anfang. Mehr dazu lernst du in Lernbereich 2.") },
      { id: "motivation", label: "Warten, bis die Motivation von allein kommt", ...c("Darauf kann Kim lange warten. Ein kleiner Handgriff geht auch ohne Motivation.") },
      { id: "label", label: "Sich selbst eine Störung zuschreiben", ...c("Eine einzelne verschobene Aufgabe ist kein Hinweis auf eine Krankheit, und Diagnosen stellen Fachleute.") },
    ],
    refs: ["sirois-pychyl-2013"],
  },
];

export const HELP_INITIAL: HelpState = { caseId: "announced", immediate: "unselected", followUp: "unselected", solved: [] };

export const HELP_GOALS: readonly { readonly id: string; readonly label: string; readonly group: HelpCase["group"] }[] = [
  { id: "hg-emergency", label: "Akute Not: Löse die Fälle 1 bis 3.", group: "emergency" },
  { id: "hg-drive", label: "Entzug und Fahrt: Löse die Fälle 4 bis 6.", group: "drive-withdrawal" },
  { id: "hg-appointment", label: "Termin oder Selbsthilfe: Löse die Fälle 7 bis 10.", group: "appointment-self" },
];

export function isSolved(caseId: string, immediate: string, followUp: string): boolean {
  const scene = HELP_CASES.find((x) => x.id === caseId)!;
  return (
    scene.immediate[immediate as ImmediateId]?.verdict === "right" &&
    scene.followUps.find((f) => f.id === followUp)?.verdict === "right"
  );
}

/** A new case starts empty; solved cases stay solved. */
export function changeHelp(state: HelpState, key: "caseId" | "immediate" | "followUp", value: string): HelpState {
  const next: HelpState =
    key === "caseId"
      ? { ...state, caseId: value, immediate: "unselected", followUp: "unselected" }
      : ({ ...state, [key]: value } as HelpState);
  return isSolved(next.caseId, next.immediate, next.followUp) && !next.solved.includes(next.caseId)
    ? { ...next, solved: [...next.solved, next.caseId] }
    : next;
}

export function evaluateHelp(state: HelpState) {
  const scene = HELP_CASES.find((x) => x.id === state.caseId)!;
  const immediate = state.immediate === "unselected" ? undefined : scene.immediate[state.immediate];
  const followUp = scene.followUps.find((f) => f.id === state.followUp);
  const solvedNow = isSolved(state.caseId, state.immediate, state.followUp);
  const verdicts = [immediate?.verdict, followUp?.verdict];
  const statusLevel: "ok" | "caution" | "hazard" = solvedNow ? "ok" : verdicts.includes("hazard") ? "hazard" : "caution";

  let summary: string;
  if (!immediate && !followUp) summary = "Entscheide zuerst: Was muss jetzt sofort passieren?";
  else if (solvedNow) summary = `Fall ${scene.nr} ist gelöst.`;
  else if (immediate && immediate.verdict !== "right") {
    summary = immediate.verdict === "hazard" ? "Die Sofortmaßnahme passt hier nicht." : "Die Sofortmaßnahme trifft es noch nicht.";
  } else if (followUp && followUp.verdict !== "right") {
    summary = immediate ? "Der erste Schritt stimmt, der zweite noch nicht." : "Dieser Folgeschritt passt nicht. Wähle auch die Sofortmaßnahme.";
  } else summary = immediate ? "Der erste Schritt stimmt. Was kommt dann?" : "Der Folgeschritt passt. Was muss vorher sofort passieren?";

  const notes: string[] = [];
  if (immediate) notes.push(`Jetzt sofort: ${immediate.text}`);
  if (followUp) notes.push(`Danach: ${followUp.text}`);

  return {
    scene,
    immediate,
    followUp,
    solvedNow,
    statusLevel,
    pill: solvedNow ? "gelöst" : !immediate && !followUp ? "noch offen" : statusLevel === "hazard" ? "gefährlich" : "noch nicht",
    summary,
    notes,
    goals: HELP_GOALS.map((g) => ({
      id: g.id,
      label: g.label,
      done: HELP_CASES.filter((x) => x.group === g.group).every((x) => state.solved.includes(x.id)),
    })),
  };
}

export type HelpEvaluation = ReturnType<typeof evaluateHelp>;
