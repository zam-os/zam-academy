import { R } from "../data/rechtsstand";
import type { Verdict } from "./verdict";

/**
 * Hauptlabor 3 · Anruf-Prüfstand. Six invented calls of five sentences, four of them fraud. The learner listens up to a
 * sentence, hangs up there and says what comes next. The curve counts the different means of pressure heard so far; it
 * is shown only after the learner has decided. Hanging up is always allowed, also in a genuine call.
 */
export type Tactic = "angst" | "eile" | "abschirmen" | "geld";

export const TACTICS: readonly { readonly id: Tactic; readonly label: string }[] = [
  { id: "angst", label: "Angst" },
  { id: "eile", label: "Eile" },
  { id: "abschirmen", label: "Abschirmen" },
  { id: "geld", label: "Geld, Schmuck, Daten" },
];

export interface CallSentence {
  readonly text: string;
  readonly tactics: readonly Tactic[];
}

export interface Call {
  readonly id: string;
  readonly nr: number;
  readonly title: string;
  readonly fraud: boolean;
  readonly sentences: readonly CallSentence[];
  /** What gives the call away, or what makes it harmless. */
  readonly sign: string;
  /** Genuine calls only: sentence from which the learner has heard everything the sign names. */
  readonly signFrom?: number;
  readonly refs: readonly string[];
}

const say = (text: string, ...tactics: readonly Tactic[]): CallSentence => ({ text, tactics });

export const CALLS: readonly Call[] = [
  {
    id: "unfall",
    nr: 1,
    title: "Das Polizeipräsidium ruft Walter an",
    fraud: true,
    sentences: [
      say("Guten Tag, spreche ich mit Walter? Hier ist das Polizeipräsidium."),
      say("Ihr Kind hat einen schweren Unfall verursacht. Eine Frau ist tot.", "angst"),
      say("Nur eine Kaution verhindert die Haft. Dafür bleibt Ihnen eine Stunde.", "eile", "geld"),
      say("Bleiben Sie am Apparat und reden Sie mit niemandem darüber.", "abschirmen"),
      say("Eine Kollegin holt gleich Bargeld und Schmuck bei Ihnen ab.", "geld"),
    ],
    sign: "Die Polizei verlangt am Telefon keine Kaution und holt kein Bargeld ab.",
    refs: ["polizei-schockanrufe", "polizei-falsche"],
  },
  {
    id: "praxis",
    nr: 2,
    title: "Die Hausarztpraxis ruft Ayşe an",
    fraud: false,
    sentences: [
      say("Hausarztpraxis, guten Tag. Es geht um Ihre Blutwerte."),
      say("Die Ärztin möchte sie gern mit Ihnen besprechen."),
      say("Passt es Ihnen morgen um zehn Uhr?"),
      say("Sie können auch in Ruhe überlegen und uns zurückrufen."),
      say("Unsere Nummer steht auf Ihrem Medikationsplan."),
    ],
    sign: "Niemand drängt, und die Praxis bietet den Rückruf selbst an.",
    signFrom: 4,
    refs: ["polizei-schockanrufe"],
  },
  {
    id: "enkel",
    nr: 3,
    title: "Eine vertraute Stimme ruft Hilde an",
    fraud: true,
    sentences: [
      say("Hallo Tante! Rate mal, wer dran ist."),
      say("Genau! Ich bin in der Nähe und schaue mir eine Wohnung an."),
      say("Die Anzahlung muss bis 14 Uhr da sein, sonst ist sie weg.", "eile"),
      say("Leihst du mir 9 000 Euro? Ein Freund holt sie bei dir ab.", "geld"),
      say("Sag Renate nichts, das soll eine Überraschung werden.", "abschirmen"),
    ],
    sign: "Wer raten lässt, bekommt den Namen von dir. Danach kommen Eile und Geld.",
    refs: ["polizei-enkeltrick"],
  },
  {
    id: "tan",
    nr: 4,
    title: "Die Sicherheitsabteilung ruft Mehmet an",
    fraud: true,
    sentences: [
      say("Guten Tag, hier ist die Sicherheitsabteilung Ihrer Bank."),
      say("Wir prüfen heute einige Buchungen auf Ihrem Konto."),
      say("Ich gleiche nur kurz Ihre Anschrift mit Ihnen ab."),
      say("In diesem Moment bucht jemand Geld ab! Wir müssen sofort handeln.", "angst", "eile"),
      say("Lesen Sie mir bitte die TAN aus Ihrer App vor.", "geld"),
    ],
    sign: "Banken fragen am Telefon grundsätzlich keine vertraulichen Daten ab. Eine TAN gibt Geld frei.",
    refs: ["polizei-phishing", "sperr-notruf"],
  },
  {
    id: "karte",
    nr: 5,
    title: "Die Bank ruft Gerda an",
    fraud: false,
    sentences: [
      say("Guten Tag, hier ist Ihre Bank. Ihre neue Karte ist da."),
      say("Der Brief kam zurück, deshalb liegt sie jetzt in der Filiale."),
      say("Eine PIN oder TAN brauche ich von Ihnen nicht."),
      say("Kommen Sie einfach in den nächsten Wochen vorbei."),
      say("Oder rufen Sie die Nummer auf Ihrem Kontoauszug an."),
    ],
    sign: "Niemand drängt oder fragt nach Daten, und der Weg führt in die Filiale oder über die bekannte Nummer.",
    signFrom: 5,
    refs: ["polizei-phishing"],
  },
  {
    id: "einbruch",
    nr: 6,
    title: "Die Kripo ruft Gerda an",
    fraud: true,
    sentences: [
      say("Kriminalpolizei, guten Abend. Es geht um Ihre Straße."),
      say("Wir haben Einbrecher gefasst. Auf ihrer Liste steht Ihr Name.", "angst"),
      say("Das bleibt geheim. Auch Ihre Bank könnte beteiligt sein.", "abschirmen"),
      say("Ein Beamter in Zivil nimmt Ihren Schmuck in Verwahrung.", "geld"),
      say("Er ist in zehn Minuten bei Ihnen. Legen Sie nicht auf.", "eile", "abschirmen"),
    ],
    sign: "Echte Polizeikräfte bewahren keine Wertsachen für dich auf.",
    refs: ["polizei-falsche"],
  },
];

export const SENTENCE_COUNT = 5;

export const AFTERWARDS: readonly { readonly id: string; readonly label: string }[] = [
  { id: "melden", label: `Selbst die bekannte Nummer anrufen und den Betrugsversuch unter ${R.polizei} melden` },
  { id: "klaeren", label: "Selbst die bekannte Nummer anrufen und das Anliegen in Ruhe klären" },
  { id: "rueckruf", label: "Die Nummer zurückrufen, die im Display stand" },
];

export const RULES: readonly { readonly id: string; readonly label: string; readonly gap: string; readonly verdict: Verdict; readonly text: string }[] = [
  {
    id: "display",
    label: "Auflegen und die Nummer im Display zurückrufen.",
    gap: "Die Nummer im Display kann gefälscht sein.",
    verdict: "hazard",
    text: "Die Nummer im Display lässt sich fälschen. Außerdem fehlt, dass du nichts übergibst.",
  },
  {
    id: "warten",
    label: "Auflegen und abwarten, ob es noch einmal klingelt.",
    gap: "Es fehlt der eigene Anruf.",
    verdict: "caution",
    text: "Auflegen ist gut. Es fehlt der eigene Anruf unter der bekannten Nummer, und beim nächsten Klingeln beginnt alles von vorn.",
  },
  {
    id: "dienstnummer",
    label: "Dienstnummer aufschreiben, dann die Forderung prüfen.",
    gap: "Es fehlt das Auflegen.",
    verdict: "hazard",
    text: "Eine Dienstnummer kann jeder erfinden. Du bleibst in der Leitung, und genau das wollen die Täter.",
  },
  {
    id: "voll",
    label: `Auflegen, bekannte Nummer selbst wählen, nichts übergeben, bei Verdacht ${R.polizei}.`,
    gap: "",
    verdict: "right",
    text: "Alle vier Teile sind da. Die Regel passt auch, wenn der Anruf echt war.",
  },
];

export interface CallState {
  readonly callId: string;
  /** Number of the sentence after which the learner hangs up; 0 before the first one. */
  readonly heard: number;
  readonly after: string;
  readonly rule: string;
  readonly solved: readonly string[];
}

export type CallKey = "callId" | "heard" | "after" | "rule";

export const CALL_INITIAL: CallState = { callId: CALLS[0]!.id, heard: 0, after: "unselected", rule: "unselected", solved: [] };

/** First sentence with a means of pressure, counted from 1; `null` in a genuine call. */
export function firstPressure(call: Call): number | null {
  const i = call.sentences.findIndex((s) => s.tactics.length);
  return i < 0 ? null : i + 1;
}

/** Different means of pressure heard up to a sentence: the height of the curve. */
export function pressureAt(call: Call, sentence: number): readonly Tactic[] {
  const heard = new Set(call.sentences.slice(0, sentence).flatMap((s) => s.tactics));
  return TACTICS.map((t) => t.id).filter((id) => heard.has(id));
}

/** In time: at the first means of pressure or one sentence later. Any point is fine in a genuine call. */
export function timing(call: Call, heard: number): "open" | "early" | "right" | "late" {
  if (heard < 1) return "open";
  const first = firstPressure(call);
  if (first === null) return "right";
  return heard < first ? "early" : heard > first + 1 ? "late" : "right";
}

const isSolved = (call: Call, state: CallState): boolean =>
  timing(call, state.heard) === "right" && state.after === (call.fraud ? "melden" : "klaeren");

/** A new call starts from the beginning; solved calls and the chosen rule stay. */
export function changeCall(state: CallState, key: CallKey, value: string): CallState {
  const next: CallState =
    key === "callId"
      ? { ...state, callId: value, heard: 0, after: "unselected" }
      : key === "heard"
        ? { ...state, heard: Number(value) }
        : { ...state, [key]: value };
  const call = CALLS.find((x) => x.id === next.callId)!;
  return isSolved(call, next) && !next.solved.includes(call.id) ? { ...next, solved: [...next.solved, call.id] } : next;
}

export const heardText = (n: number): string => (n ? `nach Satz ${n}` : "noch nichts gehört");

export function evaluateCall(state: CallState) {
  const call = CALLS.find((x) => x.id === state.callId)!;
  const when = timing(call, state.heard);
  const chosen = state.after !== "unselected";
  const rule = RULES.find((x) => x.id === state.rule);
  /** Tactics stay hidden until the learner has heard something and decided. */
  const revealed = chosen && state.heard > 0;
  const solvedNow = isSolved(call, state);
  const tactics = pressureAt(call, state.heard);
  /** Red is kept for the number in the display. Hanging up late is still hanging up. */
  const statusLevel: "ok" | "caution" | "hazard" = solvedNow ? "ok" : state.after === "rueckruf" ? "hazard" : "caution";
  const first = firstPressure(call);

  let summary: string;
  if (when === "open") summary = chosen ? "Hör zuerst zu: Stell den Regler auf den ersten Satz." : "Es klingelt. Hör Satz für Satz zu und leg auf, sobald dich jemand unter Druck setzt.";
  else if (!chosen) summary = `Aufgelegt ${heardText(state.heard)}. Und dann?`;
  else if (solvedNow) summary = `Anruf ${call.nr} ist gelöst.`;
  else if (state.after === "rueckruf") summary = "Diese Nummer kann gefälscht sein.";
  else if (when === "late") summary = "Spät aufgelegt: Der Druck war schon früher da.";
  else if (when === "early") summary = "Auflegen ist immer erlaubt. Für die Übung hör noch weiter zu.";
  else summary = call.fraud ? "Rechtzeitig aufgelegt. Der nächste Schritt ist noch nicht vollständig." : "Das war kein Betrugsversuch.";

  /** In a genuine call the sign may lie in a sentence the learner has not heard. */
  const sign = call.fraud ? call.sign : `${state.heard >= call.signFrom! ? "Für einen echten Anruf spricht" : "Später im Gespräch hättest du gemerkt"}: ${call.sign}`;
  const notes: string[] = [];
  if (revealed) {
    if (when === "early") notes.push(`Auflegen: Bis Satz ${state.heard} fiel noch kein Druckmittel. Wer unsicher ist, legt trotzdem auf.`);
    else if (when === "late") notes.push(`Auflegen: Das erste Druckmittel kam in Satz ${first}. Bis Satz ${state.heard} waren es schon ${tactics.length}.`);
    else notes.push(call.fraud ? `Auflegen: Das erste Druckmittel kam in Satz ${first}. Du hast rechtzeitig reagiert.` : "Auflegen: Auch hier in Ordnung. Ein echter Anrufer hat damit kein Problem.");
    if (state.after === "rueckruf") notes.push("Danach: Nimm die Nummer aus deinem Telefonbuch, von der Bankkarte oder vom Rezept, nie die aus dem Anruf.");
    else if (when !== "early") {
      if (state.after === "melden") {
        notes.push(call.fraud ? `Danach: Der eigene Anruf klärt die Lage, und die Polizei erfährt vom Versuch. ${sign}` : `Danach: Der eigene Anruf ist richtig. Ein Fall für die Polizei ist es nicht. ${sign}`);
      } else {
        notes.push(call.fraud ? `Danach: Der eigene Anruf ist richtig. Weil Druck im Spiel war, melde es auch unter ${R.polizei}. ${sign}` : `Danach: So klärst du das Anliegen ohne Risiko. ${sign}`);
      }
    }
  }

  const has = (fraud: boolean): boolean => CALLS.filter((c) => c.fraud === fraud).every((c) => state.solved.includes(c.id));
  return {
    call,
    when,
    revealed,
    tactics,
    solvedNow,
    rule,
    statusLevel,
    pill: solvedNow ? "gelöst" : when === "open" ? "es klingelt" : !chosen ? "aufgelegt" : statusLevel === "hazard" ? "gefährlich" : when === "late" ? "spät" : "noch nicht",
    summary,
    notes,
    /** The rule is a task of its own, so its verdict never sits in the box of the call. */
    side: rule ? { level: rule.verdict === "right" ? ("ok" as const) : rule.verdict, text: `Rückrufregel: ${rule.text}` } : null,
    goals: [
      { id: "betrug", label: "Alle vier Betrugsversuche rechtzeitig beendet und gemeldet", done: has(true) },
      { id: "echt", label: "Beide echten Anrufe geprüft, ohne sie als Betrug abzustempeln", done: has(false) },
      { id: "regel", label: "Unter vier Fassungen die vollständige Rückrufregel erkannt", done: rule?.verdict === "right" },
    ],
  };
}
