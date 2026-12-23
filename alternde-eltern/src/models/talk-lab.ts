import { R } from "../data/rechtsstand";
import type { Verdict } from "./verdict";

/**
 * Hauptlabor 4 · Gesprächswerkstatt. Four talks between Kim and Walter with three sentences each. Walter's answers are
 * fixed: no sentence of the lab changes his mind, because nobody knows a sentence that persuades. What the learner
 * controls is what a sentence brings: a reason, a question, time, or pressure.
 */
export type Trait = "reason" | "question" | "time" | "pressure";
export const TRAITS: readonly { readonly id: Trait; readonly label: string }[] = [
  { id: "reason", label: "Anlass" },
  { id: "question", label: "Frage" },
  { id: "time", label: "Zeit" },
  { id: "pressure", label: "Druck" },
];

export type StepId = "s1" | "s2" | "s3";
export const STEP_IDS: readonly StepId[] = ["s1", "s2", "s3"];

export interface TalkSentence {
  readonly id: "a" | "b" | "c";
  readonly text: string;
  /** What Kim does along with the sentence. */
  readonly act?: string;
  readonly traits: readonly Trait[];
  readonly verdict: Verdict;
  readonly feedback: string;
}

export interface TalkStep {
  /** What Walter says before Kim's sentence; the first step has none. */
  readonly walter: string;
  readonly sentences: readonly [TalkSentence, TalkSentence, TalkSentence];
}

export interface Talk {
  readonly id: string;
  readonly nr: number;
  readonly title: string;
  readonly text: string;
  /** Others are in danger, so Walter's no is not the last word. */
  readonly danger: boolean;
  readonly steps: readonly [TalkStep, TalkStep, TalkStep];
  readonly refs: readonly string[];
}

const say = (id: "a" | "b" | "c", verdict: Verdict, traits: readonly Trait[], text: string, feedback: string, act?: string): TalkSentence => ({
  id,
  text,
  ...(act ? { act } : {}),
  traits,
  verdict,
  feedback,
});

/** The sentence in quotation marks, with what Kim does next to it. */
export const spoken = (s: TalkSentence): string => `„${s.text}“${s.act ? ` ${s.act}` : ""}`;

export const TALKS: readonly Talk[] = [
  {
    id: "haushalt",
    nr: 1,
    title: "Die Wäsche im Flur",
    text: "Bei Walter steht seit Wochen die Wäsche im Flur. Kim möchte vorschlagen, dass einmal in der Woche jemand hilft. Es ist Sonntag, die beiden trinken Kaffee.",
    danger: false,
    steps: [
      {
        walter: "",
        sentences: [
          say("a", "right", ["reason", "question"], "Mir ist aufgefallen, dass die Wäsche im Flur steht. Wie kommst du damit zurecht?", "Eine Beobachtung und eine offene Frage. Walter kann erzählen, was wirklich stört."),
          say("b", "hazard", ["pressure"], "Papa, so geht das hier nicht weiter. Du brauchst jemanden.", "Das ist ein Urteil und gleich die fertige Lösung. Walters Sicht kommt darin nicht vor."),
          say("c", "caution", [], "Ach, die Wäsche. Ist ja nicht schlimm, lassen wir das.", "Das macht keinen Druck. Walter erfährt aber auch nicht, dass es Kim beschäftigt."),
        ],
      },
      {
        walter: "Der Korb ist schwer und die Kellertreppe steil. Aber ich schaffe das.",
        sentences: [
          say("a", "hazard", ["pressure"], "Nächste Woche kommt jemand, das habe ich schon bestellt.", "Kim hat ohne Walter entschieden. Dann geht es bald nicht mehr um die Wäsche."),
          say("b", "right", ["question"], "Was wäre dir lieber: ein Wäschedienst, oder einmal in der Woche eine Hilfe im Haus?", "Zwei Möglichkeiten, zwischen denen Walter wirklich wählen kann."),
          say("c", "hazard", ["pressure"], "Und wenn du die Treppe hinunterfällst? Dann bin ich schuld!", "Angst und Schuld machen Druck. Die Sorge lässt sich ruhiger sagen: „Die Treppe macht mir Sorgen.“"),
        ],
      },
      {
        walter: "Eine fremde Person im Haus? Nein, das will ich nicht.",
        sentences: [
          say("a", "hazard", ["pressure"], "Dann beschwer dich aber nicht, wenn etwas passiert.", "Das bestraft das Nein. Beim nächsten Mal erzählt Walter vielleicht weniger."),
          say("b", "caution", [], "Gut. Dann frage ich dich nie wieder.", "Das Nein bleibt stehen, aber das Gespräch ist für immer zu Ende. Mach lieber einen neuen Zeitpunkt aus."),
          say("c", "right", ["question", "time"], "In Ordnung, heute nicht. Darf ich nächsten Sonntag noch einmal fragen?", "Das Nein gilt für heute, und das Thema bleibt offen."),
        ],
      },
    ],
    refs: ["pwnrw-reden", "heid-2017"],
  },
  {
    id: "vollmacht",
    nr: 2,
    title: "Eine Vollmacht für den Notfall",
    text: "Walter hat keine Vollmacht. Kim hat gelernt, dass Kinder ohne Vollmacht nicht für ihre Eltern entscheiden dürfen, und möchte darüber reden.",
    danger: false,
    steps: [
      {
        walter: "",
        sentences: [
          say("a", "hazard", ["pressure"], "Du musst nur hier unterschreiben, ist bloß Papierkram.", "Das verdeckt, worum es geht. Eine Vollmacht gibt viel Macht, und das muss Walter vorher wissen."),
          say("b", "hazard", ["pressure"], "Wenn du morgen umfällst, stehe ich dumm da.", "Der Satz macht Angst und dreht sich nur um Kim."),
          say("c", "right", ["reason", "question"], "Ohne Vollmacht darf ich im Krankenhaus nicht für dich entscheiden. Wer soll dann für dich sprechen?", "Kim sagt, worum es geht, und fragt nach Walters Wunsch. Es muss nicht Kim sein."),
        ],
      },
      {
        walter: "Willst du mir jetzt schon alles wegnehmen?",
        sentences: [
          say("a", "right", ["question"], "Nein. Du bestimmst, wofür sie gilt. Was macht dir daran Sorgen?", "Kim nimmt die Sorge ernst und fragt nach, statt sich zu verteidigen."),
          say("b", "hazard", ["pressure"], "Sei nicht so misstrauisch. Andere Eltern machen das auch.", "Der Vergleich mit anderen macht Druck, und die Sorge bleibt unbeantwortet."),
          say("c", "caution", [], "Vergiss es, war nur so eine Idee.", "Kein Druck, aber die Sorge bleibt im Raum. Und Walter weiß nicht, wie wichtig es Kim ist."),
        ],
      },
      {
        walter: "Heute unterschreibe ich nichts.",
        sentences: [
          say("a", "hazard", ["pressure"], "Dann entscheidet am Ende eben ein Gericht über dich.", "Als Antwort auf ein Nein klingt das wie eine Drohung. Die Information gehört ruhig an den Anfang."),
          say("b", "right", ["question", "time"], "Das brauchst du auch nicht. Lies es in Ruhe. Wollen wir in zwei Wochen weiterreden?", "Walter hat Zeit, und beide wissen, wann es weitergeht."),
          say("c", "hazard", ["pressure"], "Dann frage ich morgen wieder, und übermorgen auch.", "Täglich nachfragen ist Druck, auch in freundlichem Ton."),
        ],
      },
    ],
    refs: ["pwnrw-reden", "bgb-1814", "bgb-1820"],
  },
  {
    id: "auto",
    nr: 3,
    title: "Walter am Steuer",
    text: "Am Dienstag hat Walter ein Stoppschild überfahren. Heute hätte Walter beinahe eine Radfahrerin gestreift und hat es nicht bemerkt. Kim saß daneben. Jetzt sitzen beide wieder in der Küche.",
    danger: true,
    steps: [
      {
        walter: "",
        sentences: [
          say("a", "hazard", ["pressure"], "In deinem Alter gehört man nicht mehr ans Steuer.", "Das Alter allein sagt wenig. Kim hat zwei genaue Beobachtungen, die sagen viel mehr."),
          say("b", "right", ["reason", "question"], "Du hast heute die Radfahrerin nicht gesehen und am Dienstag das Stoppschild. Wie hast du das erlebt?", "Zwei Beobachtungen und eine Frage. So geht es um das Fahren, nicht um das Alter."),
          say("c", "caution", ["question"], "Ganz schön viel Verkehr hier inzwischen, oder?", "Kim weicht aus. Bei Gefahr für andere muss Walter hören, was Kim gesehen hat."),
        ],
      },
      {
        walter: "Da war nichts. Ich fahre seit sechzig Jahren.",
        sentences: [
          say("a", "hazard", ["pressure"], "Du lügst doch!", "Vielleicht hat Walter es wirklich nicht bemerkt. Genau das wäre ein Grund, es klären zu lassen."),
          say("b", "caution", [], "Na gut, dann will ich nichts gesagt haben.", "Damit bleibt alles, wie es ist, auch die Gefahr für andere."),
          say("c", "right", ["question"], "Ja, seit sechzig Jahren. Lassen wir es klären, erst in der Praxis und dann bei einer Probefahrt?", "So muss nicht Kim urteilen. Praxis und Fahrschule können das Fahren besser beurteilen."),
        ],
      },
      {
        walter: "Nein. Und morgen fahre ich wie immer zum Chor.",
        sentences: [
          say("a", "hazard", ["time"], "Gut, dann reden wir in vier Wochen noch einmal.", "Bei der Wäsche wäre das richtig. Hier sind andere in Gefahr, und vier Wochen lang würde sich nichts ändern."),
          say("b", "right", ["reason", "question"], "Es geht auch um andere. Ich rufe morgen in deiner Praxis an. Nimmst du zum Chor ein Taxi?", `Kim sagt offen, was der nächste Schritt ist und warum. Fährt Walter trotzdem weiter, kann Kim sich an die Fahrerlaubnisbehörde wenden. Bei unmittelbarer Gefahr gilt ${R.polizei}.`),
          say("c", "hazard", ["pressure"], "Wie du meinst.", "Auch etwas Heimliches ist Zwang. Walter wird getäuscht, und geklärt ist nichts. Dieser Kurs geht den offenen Weg.", "Kim steckt heimlich den Autoschlüssel ein."),
        ],
      },
    ],
    refs: ["dalzg-autofahren", "fev-46", "fev-11"],
  },
  {
    id: "umzug",
    nr: 4,
    title: "Das alte Haus",
    text: "Walter wohnt allein im alten Haus, die Treppe ist steil. Kim hätte Walter gern in der Nähe, denn vierhundert Kilometer sind weit.",
    danger: false,
    steps: [
      {
        walter: "",
        sentences: [
          say("a", "right", ["reason", "question"], "Die Treppe macht mir Sorgen, und ich wohne weit weg. Wie möchtest du in ein paar Jahren leben?", "Kim nennt den Anlass und fragt nach Walters Wunsch, bevor eine Lösung auf dem Tisch liegt."),
          say("b", "hazard", ["pressure"], "Ich habe dir bei uns schon eine Wohnung ausgesucht.", "Gut gemeint, aber schon entschieden. Walter kann nur noch Ja oder Nein sagen."),
          say("c", "hazard", ["pressure"], "Hier wohnt doch sowieso keiner mehr, den du kennst.", "Das redet Walters Leben klein. Und es stimmt vielleicht gar nicht."),
        ],
      },
      {
        walter: "Hier kenne ich jeden. Und hier liegt deine Mutter.",
        sentences: [
          say("a", "hazard", ["pressure"], "Davon kannst du dir im Notfall auch nichts kaufen.", "Walter hat gerade gesagt, was am wichtigsten ist. Der Satz wischt es weg."),
          say("b", "caution", [], "Na ja. Morgen soll das Wetter besser werden.", "Kein Druck, aber Walter hat etwas Wichtiges gesagt und bekommt darauf keine Antwort."),
          say("c", "right", ["question"], "Das verstehe ich. Was müsste sich ändern, damit du hier sicher bleiben kannst?", "Kim nimmt den Grund ernst und fragt nach dem, was zu Hause möglich ist."),
        ],
      },
      {
        walter: "Ich ziehe nicht um. Punkt.",
        sentences: [
          say("a", "hazard", ["pressure"], "Dann komme ich eben nicht mehr so oft.", "Nähe als Druckmittel verletzt und hilft niemandem."),
          say("b", "right", ["question", "time"], "Das entscheidest du. Schauen wir im Frühjahr zusammen, was das Haus sicherer macht?", "Wo Walter lebt, entscheidet Walter. Die Sicherheit bleibt trotzdem ein Thema mit Termin."),
          say("c", "hazard", ["pressure"], "Du wirst schon sehen, was du davon hast.", "Das ist eine Drohung. Danach fällt es Walter schwerer, später um Hilfe zu bitten."),
        ],
      },
    ],
    refs: ["pwnrw-reden", "pflege-charta"],
  },
];

export interface TalkState extends Readonly<Record<StepId, string>> {
  readonly talkId: string;
  readonly solved: readonly string[];
}
export type TalkKey = "talkId" | StepId;

const OPEN = { s1: "unselected", s2: "unselected", s3: "unselected" } as const;
export const TALK_INITIAL: TalkState = { talkId: TALKS[0]!.id, ...OPEN, solved: [] };

const chosen = (talk: Talk, state: TalkState): readonly (TalkSentence | undefined)[] =>
  STEP_IDS.map((id, i) => talk.steps[i]!.sentences.find((s) => s.id === state[id]));

/** A new talk starts from the beginning; finished talks stay finished. */
export function changeTalk(state: TalkState, key: TalkKey, value: string): TalkState {
  const next: TalkState = key === "talkId" ? { ...state, ...OPEN, talkId: value } : { ...state, [key]: value };
  const talk = TALKS.find((t) => t.id === next.talkId)!;
  return chosen(talk, next).every((s) => s?.verdict === "right") && !next.solved.includes(talk.id) ? { ...next, solved: [...next.solved, talk.id] } : next;
}

export function evaluateTalk(state: TalkState) {
  const talk = TALKS.find((t) => t.id === state.talkId)!;
  const sentences = chosen(talk, state);
  const said = sentences.filter((s) => s !== undefined);
  const complete = said.length === STEP_IDS.length;
  const pressure = said.filter((s) => s.traits.includes("pressure")).length;
  const cautions = said.filter((s) => s.verdict === "caution").length;
  const solvedNow = said.length === STEP_IDS.length && said.every((s) => s.verdict === "right");
  const worst = said.some((s) => s.verdict === "hazard") ? "hazard" : "caution";

  let summary: string;
  if (!said.length) summary = "Wähl für jeden Schritt einen Satz für Kim.";
  else if (solvedNow)
    summary = talk.danger
      ? `Gespräch ${talk.nr} ist geführt. Walters Nein ist hier nicht das letzte Wort, weil andere in Gefahr sind.`
      : `Gespräch ${talk.nr} ist geführt. Walter hat trotzdem Nein gesagt. Das darf Walter.`;
  else if (pressure) summary = pressure === 1 ? "Ein Satz macht Druck." : `${pressure === 2 ? "Zwei" : "Drei"} Sätze machen Druck.`;
  else if (worst === "hazard") summary = "Kein Druck, aber dieser Schluss passt hier nicht.";
  else if (cautions) summary = `Kein Druck, aber ${cautions === 1 ? "ein Satz passt" : `${cautions === 2 ? "zwei" : "drei"} Sätze passen`} noch nicht.`;
  else summary = "Bis hierher passt es. Wähl die übrigen Sätze.";

  const has = (...ids: readonly string[]): boolean => ids.every((id) => state.solved.includes(id));
  return {
    talk,
    sentences,
    complete,
    pressure,
    solvedNow,
    statusLevel: (solvedNow ? "ok" : worst) as "ok" | "caution" | "hazard",
    pill: solvedNow ? "gelöst" : !said.length ? "noch offen" : pressure ? "macht Druck" : complete ? "noch nicht rund" : "unterwegs",
    summary,
    notes: sentences.flatMap((s, i) => (s ? [`Satz ${i + 1}: ${s.feedback}`] : [])),
    goals: [
      { id: "ohne-druck", label: "Ein Gespräch von Anfang bis Ende ohne Drucksatz geführt", done: complete && pressure === 0 },
      { id: "nein", label: "Ein Nein stehen gelassen und einen neuen Zeitpunkt ausgemacht (Gespräche 1, 2 und 4)", done: has("haushalt", "vollmacht", "umzug") },
      { id: "gefahr", label: "Erkannt, wann ein Nein nicht das letzte Wort ist (Gespräch 3)", done: has("auto") },
    ],
  };
}
