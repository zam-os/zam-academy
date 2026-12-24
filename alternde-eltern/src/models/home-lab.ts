import type { RoomId } from "../figures/plan";

/**
 * Hauptlabor 7 · Zuhause-Check. First the risk, then twelve spots in Hilde's flat, then two changes Hilde refuses.
 * The falls per 100 people and year come from the Cochrane review by Clemson et al. (2023) and belong to the whole
 * programme of home visits. No spot gets an effect of its own, and picking spots never changes the bars.
 */
export const FALLS = {
  /** People at higher risk: 1 847 falls per 1 000 people and year without, 702 fewer with the home visit. */
  without: 185,
  with: 115,
  studies: 9,
  people: 1513,
  /** People not selected for their risk: no reduction; the abstract gives no rate for them, so none is drawn. */
  unselected: { studies: 6, people: 3780 },
} as const;
export const HOME_REFS = ["clemson-2023", "gb-sturz", "montero-2022", "pflege-charta"] as const;

export type Verdict = "right" | "caution" | "hazard";
export interface Choice {
  readonly id: string;
  readonly label: string;
  readonly short: string;
  readonly verdict: Verdict;
  readonly feedback: string;
}

export const RISKS: readonly Choice[] = [
  {
    id: "erhoeht",
    label: "Erhöht: Hilde ist dieses Jahr gestürzt, geht unsicher und braucht morgens Hilfe.",
    short: "erhöht",
    verdict: "right",
    feedback: "Ein Sturz im letzten Jahr und Hilfebedarf im Alltag: Für Menschen wie Hilde ist der Nutzen eines Hausbesuchs belegt.",
  },
  {
    id: "alter",
    label: "Erhöht: Mit 91 ist das Risiko immer hoch, mehr muss man nicht wissen.",
    short: "nur nach Alter",
    verdict: "caution",
    feedback: "Das Alter allein reicht nicht. In den Versuchen zählten ein Sturz im letzten Jahr, ein Klinikaufenthalt vor Kurzem oder Hilfebedarf im Alltag. Was davon trifft auf Hilde zu?",
  },
  {
    id: "gering",
    label: "Nicht erhöht: Beim Sturz im Frühjahr ist nichts gebrochen, also war es Pech.",
    short: "unterschätzt",
    verdict: "hazard",
    feedback: "Wer schon einmal gestürzt ist, stürzt eher wieder, auch wenn beim ersten Mal nichts passiert ist.",
  },
];

export interface Spot {
  readonly id: string;
  readonly nr: number;
  readonly label: string;
  readonly room: RoomId;
  /** On a way Hilde walks every day. */
  readonly daily: boolean;
  /** Position in the coordinates of the floor plan. */
  readonly at: readonly [number, number];
  /** What to ask or suggest; for a spot off the daily ways, why it can wait. */
  readonly hint: string;
}
export const SPOTS: readonly Spot[] = [
  { id: "socken", nr: 1, label: "Socken statt Hausschuhe neben dem Bett", room: "schlafen", daily: true, at: [26, 74], hint: "Frag Hilde, welche geschlossenen Hausschuhe mit fester Sohle gefallen." },
  { id: "kabel", nr: 2, label: "Lampenkabel quer vor dem Bett", room: "schlafen", daily: true, at: [90, 62], hint: "Frag Hilde, ob das Kabel an die Wand darf." },
  { id: "licht", nr: 3, label: "Kein Licht auf dem Weg zum Bad", room: "schlafen", daily: true, at: [111, 98], hint: "Schlag ein Nachtlicht vor, das von selbst angeht." },
  { id: "schwelle", nr: 4, label: "Hohe Türschwelle am Bad", room: "bad", daily: true, at: [175, 111], hint: "Frag, ob eine kleine Rampe oder ein farbiger Streifen in Ordnung wäre." },
  { id: "matte", nr: 5, label: "Matte vor der Dusche, die wegrutscht", room: "bad", daily: true, at: [208, 62], hint: "Eine Matte, die haftet, darf Hilde selbst aussuchen." },
  { id: "laeufer", nr: 6, label: "Alter Läufer im Flur, dort ist Hilde gestolpert", room: "flur", daily: true, at: [230, 134], hint: "Hilde hängt daran. Dazu gibt es unten eine eigene Frage." },
  { id: "teller", nr: 7, label: "Teller im obersten Fach, davor ein wackliger Hocker", room: "kueche", daily: true, at: [394, 40], hint: "Frag, ob die Teller für jeden Tag nach unten ziehen dürfen." },
  { id: "kante", nr: 8, label: "Hochstehende Teppichkante vor dem Sessel", room: "wohnen", daily: true, at: [113, 200], hint: "Frag, ob ihr die Kante festkleben oder den Teppich drehen dürft." },
  { id: "stapel", nr: 9, label: "Zeitungsstapel hinter der Wohnzimmertür", room: "wohnen", daily: true, at: [46, 178], hint: "Vielleicht passt ein Korb neben den Sessel." },
  { id: "leiter", nr: 10, label: "Alte Leiter im Gästezimmer", room: "gast", daily: false, at: [282, 184], hint: "Ins Gästezimmer geht Hilde seit Jahren nicht mehr." },
  { id: "kartons", nr: 11, label: "Kartons im Gästezimmer", room: "gast", daily: false, at: [296, 218], hint: "Das könnt ihr später aufräumen, wenn Hilde es möchte." },
  { id: "treppe", nr: 12, label: "Steile Kellertreppe hinter der Kellertür", room: "keller", daily: false, at: [384, 204], hint: "In den Keller geht die Nachbarin. Die Tür bleibt zu." },
];
export const SPOT_GOAL = 3;

export const RUG: readonly Choice[] = [
  { id: "heimlich", label: "Den Läufer wegbringen, während Hilde schläft.", short: "heimlich entfernt", verdict: "hazard", feedback: "Läufer: Das ist Hildes Wohnung. Heimlich räumen verletzt Hildes Recht zu entscheiden und kostet Vertrauen für alles Weitere." },
  { id: "nichts", label: "Nicht mehr darüber reden, Hilde hat Nein gesagt.", short: "Thema beendet", verdict: "caution", feedback: "Läufer: Das Nein zu achten ist richtig. Die Gefahr bleibt aber auf dem täglichen Weg. Gibt es etwas, dem Hilde zustimmen könnte?" },
  { id: "wand", label: "Fragen, ob der Läufer als Wandbehang ins Wohnzimmer darf.", short: "Hilde stimmt zu", verdict: "right", feedback: "Läufer: Hilde behält das Erinnerungsstück, und der Flur wird frei. Hilde sagt Ja." },
];
export const GRIP: readonly Choice[] = [
  { id: "montieren", label: "Den Griff anbringen lassen, Hilde wird sich daran gewöhnen.", short: "gegen Hildes Willen", verdict: "hazard", feedback: "Haltegriff: Ohne Hildes Ja wird nichts gebohrt. Ein Griff, den Hilde ablehnt, wird vielleicht gar nicht benutzt." },
  { id: "warten", label: "Erst nach dem nächsten Sturz wieder darauf kommen.", short: "aufgeschoben", verdict: "caution", feedback: "Haltegriff: Gerade jetzt lohnt sich ein zweiter Versuch. Was stört Hilde an dem Griff?" },
  { id: "zeigen", label: "Andere Griffe und einen Duschhocker zeigen, Hilde sucht aus.", short: "Hilde sucht aus", verdict: "right", feedback: "Haltegriff: Hilde hat gesagt, was stört: Es sieht aus wie im Krankenhaus. Jetzt sucht Hilde selbst etwas Passendes aus." },
];

export type HomeKey = "risk" | "rug" | "grip" | `stelle-${string}`;
export interface HomeState {
  readonly risk: string;
  readonly picked: readonly string[];
  readonly rug: string;
  readonly grip: string;
  /** A spot was tried before the risk was judged; the spot is not noted then. */
  readonly early: boolean;
}
export const HOME_INITIAL: HomeState = { risk: "", picked: [], rug: "", grip: "", early: false };

const verdictOf = (list: readonly Choice[], id: string): Choice | null => list.find((c) => c.id === id) ?? null;
const riskKnown = (state: HomeState): boolean => verdictOf(RISKS, state.risk)?.verdict === "right";

export function changeHome(state: HomeState, key: HomeKey, value: string): HomeState {
  if (key.startsWith("stelle-")) {
    // The risk comes first: without it nobody knows whether a round through the flat is worth it.
    if (!riskKnown(state)) return { ...state, early: true };
    const id = key.slice(7);
    const rest = state.picked.filter((x) => x !== id);
    return { ...state, picked: value === "ja" ? [...rest, id] : rest };
  }
  const next = { ...state, [key]: value, early: false };
  // A new, wrong answer to the first question opens the round again.
  return key === "risk" && !riskKnown(next) ? { ...next, picked: [] } : next;
}

export function evaluateHome(state: HomeState) {
  const risk = verdictOf(RISKS, state.risk);
  const known = riskKnown(state);
  const picked = SPOTS.filter((s) => state.picked.includes(s.id));
  const daily = picked.filter((s) => s.daily);
  const far = picked.filter((s) => !s.daily);
  const missing = Math.max(0, SPOT_GOAL - daily.length);
  const found = known && missing === 0 && far.length === 0;
  const rug = verdictOf(RUG, state.rug);
  const grip = verdictOf(GRIP, state.grip);

  let summary: string;
  if (!risk) summary = state.early ? "Erst das Risiko, dann die Wohnung. Die Stelle ist noch nicht vermerkt." : "Schätz zuerst Hildes Sturzrisiko ein.";
  else if (!known) {
    // A spot tried after a wrong answer: the verdict on that answer stays, and says why the spot is not noted.
    summary = `${risk.verdict === "hazard" ? "So wird Hildes Risiko unterschätzt." : "Das Ergebnis stimmt, der Grund trägt aber nicht."}${state.early ? " Die Stelle ist noch nicht vermerkt, beantworte zuerst Frage 1 neu." : ""}`;
  }
  else if (!picked.length) summary = "Hildes Risiko ist erhöht. Jetzt lohnt sich der Rundgang.";
  else if (far.length) summary = far.length === 1 ? "Eine Stelle liegt nicht auf Hildes täglichen Wegen." : `${far.length} Stellen liegen nicht auf Hildes täglichen Wegen.`;
  else if (missing) summary = missing === 1 ? "Guter Anfang. Eine Stelle fehlt noch." : `Guter Anfang. Es fehlen noch ${missing} Stellen.`;
  else summary = `${daily.length === SPOT_GOAL ? "Drei" : daily.length} Stellen auf Hildes täglichen Wegen: Damit könnt ihr anfangen.`;

  const pill = !risk ? (state.early ? "erst das Risiko" : "noch offen") : !known ? "Risiko prüfen" : far.length ? "das kann warten" : found ? "guter Rundgang" : "Rundgang läuft";
  return {
    risk,
    known,
    picked,
    daily,
    far,
    found,
    rug,
    grip,
    statusLevel: (found ? "ok" : risk?.verdict === "hazard" ? "hazard" : "caution") as "ok" | "caution" | "hazard",
    pill,
    summary,
    notes: [
      ...(risk && !known ? [risk.feedback] : []),
      ...(known && !picked.length ? [risk!.feedback] : []),
      ...far.map((s) => `Stelle ${s.nr} kann warten. ${s.hint}`),
      ...daily.map((s) => `Stelle ${s.nr}: ${s.hint}`),
    ],
    answers: [rug, grip].filter((c): c is Choice => c !== null),
    goals: [
      { id: "risiko", label: "Hildes Risiko eingeschätzt, bevor etwas verändert wird", done: known },
      { id: "wege", label: "Drei Stolperstellen auf Hildes täglichen Wegen gefunden", done: found },
      {
        id: "nein",
        label: "Ein Nein von Hilde geachtet und eine andere Lösung gefunden",
        done: [rug, grip].some((c) => c?.verdict === "right") && ![rug, grip].some((c) => c?.verdict === "hazard"),
      },
    ],
  };
}
