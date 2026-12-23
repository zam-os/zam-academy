/**
 * Shared logic of the two case guides (Hauptlabor 1b and 2a): invented cases, each with two decisions. Every answer has
 * its own feedback for the case on screen, and a case is solved only when both decisions fit.
 */
export type Verdict = "right" | "caution" | "hazard";

export interface GuideFeedback {
  readonly verdict: Verdict;
  readonly text: string;
}

export interface FollowUp extends GuideFeedback {
  readonly id: string;
  readonly label: string;
}

export interface GuideCase<FirstId extends string = string> {
  readonly id: string;
  readonly nr: number;
  /** Shown in the case list and in the picture. */
  readonly title: string;
  readonly text: string;
  /** The same text for the picture, broken into lines of at most 30 characters. */
  readonly lines: readonly string[];
  readonly first: Readonly<Record<FirstId, GuideFeedback>>;
  readonly followUps: readonly [FollowUp, FollowUp, FollowUp];
  readonly refs: readonly string[];
}

export interface GuideDef<FirstId extends string = string> {
  /** The two questions, used as legends and in the picture. */
  readonly questions: readonly [string, string];
  /** Short labels in front of the feedback of the two decisions. */
  readonly noteLabels: readonly [string, string];
  /** Shown while nothing is chosen. */
  readonly start: string;
  /** Names the first decision in a verdict, e.g. "Die Sofortmaßnahme". */
  readonly firstName: string;
  readonly options: readonly { readonly id: FirstId; readonly label: string; readonly short: string }[];
  readonly cases: readonly GuideCase<FirstId>[];
  readonly goals: readonly { readonly id: string; readonly label: string; readonly caseIds: readonly string[] }[];
}

export interface GuideState {
  readonly caseId: string;
  readonly first: string;
  readonly followUp: string;
  /** Cases solved so far, kept when the learner moves on. */
  readonly solved: readonly string[];
}

export type GuideKey = "caseId" | "first" | "followUp";

export const right = (text: string): GuideFeedback => ({ verdict: "right", text });
export const caution = (text: string): GuideFeedback => ({ verdict: "caution", text });
export const hazard = (text: string): GuideFeedback => ({ verdict: "hazard", text });

export const guideInitial = (def: GuideDef): GuideState => ({
  caseId: def.cases[0]!.id,
  first: "unselected",
  followUp: "unselected",
  solved: [],
});

export function isSolved(def: GuideDef, caseId: string, first: string, followUp: string): boolean {
  const scene = def.cases.find((x) => x.id === caseId)!;
  return scene.first[first]?.verdict === "right" && scene.followUps.find((f) => f.id === followUp)?.verdict === "right";
}

/** A new case starts empty; solved cases stay solved. */
export function changeGuide(def: GuideDef, state: GuideState, key: GuideKey, value: string): GuideState {
  const next: GuideState =
    key === "caseId" ? { ...state, caseId: value, first: "unselected", followUp: "unselected" } : { ...state, [key]: value };
  return isSolved(def, next.caseId, next.first, next.followUp) && !next.solved.includes(next.caseId)
    ? { ...next, solved: [...next.solved, next.caseId] }
    : next;
}

export function evaluateGuide(def: GuideDef, state: GuideState) {
  const scene = def.cases.find((x) => x.id === state.caseId)!;
  const first = scene.first[state.first];
  const followUp = scene.followUps.find((f) => f.id === state.followUp);
  const solvedNow = isSolved(def, state.caseId, state.first, state.followUp);
  const verdicts = [first?.verdict, followUp?.verdict];
  const statusLevel: "ok" | "caution" | "hazard" = solvedNow ? "ok" : verdicts.includes("hazard") ? "hazard" : "caution";

  let summary: string;
  if (!first && !followUp) summary = def.start;
  else if (solvedNow) summary = `Fall ${scene.nr} ist gelöst.`;
  else if (followUp?.verdict === "hazard" && first?.verdict !== "hazard") {
    // The pill says "gefährlich", so the sentence names the step that is.
    const about = !first ? "Die erste Frage ist auch noch offen." : first.verdict === "right" ? "Die erste Entscheidung stimmt." : `${def.firstName} trifft es noch nicht.`;
    summary = `Der Folgeschritt ist gefährlich. ${about}`;
  } else if (first && first.verdict !== "right") {
    summary = `${def.firstName} ${first.verdict === "hazard" ? "passt hier nicht." : "trifft es noch nicht."}`;
  } else if (followUp && followUp.verdict !== "right") {
    summary = first ? "Die erste Entscheidung stimmt, die zweite noch nicht." : "Dieser Folgeschritt passt nicht. Die erste Frage ist auch noch offen.";
  } else {
    summary = first ? `Die erste Entscheidung stimmt. ${def.questions[1]}` : `Der Folgeschritt passt. ${def.questions[0]}`;
  }

  const notes: string[] = [];
  if (first) notes.push(`${def.noteLabels[0]}: ${first.text}`);
  if (followUp) notes.push(`${def.noteLabels[1]}: ${followUp.text}`);

  return {
    scene,
    first,
    followUp,
    solvedNow,
    statusLevel,
    pill: solvedNow ? "gelöst" : !first && !followUp ? "noch offen" : statusLevel === "hazard" ? "gefährlich" : "noch nicht",
    summary,
    notes,
    goals: def.goals.map((g) => ({ id: g.id, label: g.label, done: g.caseIds.every((id) => state.solved.includes(id)) })),
  };
}

export type GuideEvaluation = ReturnType<typeof evaluateGuide>;
