import { LIMITS, R } from "../data/rechtsstand";

/**
 * Hauptlabor 6 · Freistellungs- und Leistungsplaner. Three families, each with the size of the firm, a Pflegegrad and a
 * wish. The learner picks the blocks that fit and moves three sliders for the pension rule. Every verdict follows from
 * the facts of the family and the thresholds in `rechtsstand.ts`.
 */
export type BlockId = "akut" | "geld" | "antrag" | "vereinbarung" | "pflegezeit" | "familienzeit" | "tagespflege";

export const BLOCKS: readonly { readonly id: BlockId; readonly label: string; readonly short: readonly [string, string] }[] = [
  { id: "akut", label: "Kurze Auszeit im Akutfall", short: ["Kurze Auszeit", "im Akutfall"] },
  { id: "geld", label: "Pflegeunterstützungsgeld", short: ["Pflegeunter-", "stützungsgeld"] },
  { id: "antrag", label: "Pflegegrad beantragen", short: ["Pflegegrad", "beantragen"] },
  { id: "vereinbarung", label: "Vereinbarung im kleinen Betrieb beantragen", short: ["Vereinbarung im", "kleinen Betrieb"] },
  { id: "pflegezeit", label: `Pflegezeit ankündigen (bis zu ${R.pflegezeitDauer})`, short: ["Pflegezeit", `bis ${R.pflegezeitDauer}`] },
  { id: "familienzeit", label: `Familienpflegezeit ankündigen (Teilzeit, bis zu ${R.familienpflegezeitDauer})`, short: ["Familienpflegezeit", `bis ${R.familienpflegezeitDauer}`] },
  { id: "tagespflege", label: "Tagespflege mit der Pflegekasse abrechnen", short: ["Tagespflege", "abrechnen"] },
];

export interface FamilyFacts {
  /** People who usually work in the firm. */
  readonly staff: number;
  /** 0 while no Pflegegrad has been decided. */
  readonly grade: number;
  /** Care is needed suddenly. */
  readonly acute: boolean;
  /** How many months the person wants to work less, and whether they want to go on working part-time. */
  readonly months: number;
  readonly partTime: boolean;
}

export interface Family extends FamilyFacts {
  readonly id: string;
  readonly nr: number;
  readonly title: string;
  readonly carer: string;
  readonly text: string;
  readonly refs: readonly string[];
}

export const FAMILIES: readonly Family[] = [
  {
    id: "kim",
    nr: 1,
    title: "Kim und Walter",
    carer: "Kim",
    text: "Walter soll überraschend am Freitag aus der Klinik nach Hause und braucht plötzlich Pflege. Einen Pflegegrad hat Walter noch nicht. Kims Betrieb hat 12 Beschäftigte und zahlt bei einer Auszeit kein Gehalt weiter. Danach möchte Kim drei Monate lang aussteigen und Walter zu Hause pflegen.",
    staff: 12,
    grade: 0,
    acute: true,
    months: 3,
    partTime: false,
    refs: ["pflegezg-2", "sgb11-44a", "pflegezg-3", "sgb11-18a"],
  },
  {
    id: "alex",
    nr: 2,
    title: "Alex und Gerda",
    carer: "Alex",
    text: "Gerda hat Pflegegrad 2 und soll tagsüber nicht mehr allein sein. Alex möchte im Herbst vier Monate ganz aussteigen und Gerda zu Hause pflegen. Der Beginn steht schon fest. Alex arbeitet in einem Betrieb mit 20 Beschäftigten.",
    staff: 20,
    grade: 2,
    acute: false,
    months: 4,
    partTime: false,
    refs: ["pflegezg-3", "pflegezg-4", "fpfzg-2", "sgb11-41"],
  },
  {
    id: "toni",
    nr: 3,
    title: "Toni und Mehmet",
    carer: "Toni",
    text: "Mehmet hat Pflegegrad 3. Toni möchte ein ganzes Jahr lang weniger Schichten arbeiten und Mehmet zu Hause mitpflegen. Ganz aussteigen geht nicht, das Gehalt wird gebraucht. Die Klinik hat 900 Beschäftigte.",
    staff: 900,
    grade: 3,
    acute: false,
    months: 12,
    partTime: true,
    refs: ["fpfzg-2", "fpfzg-2a", "pflegezg-4", "sgb11-41"],
  },
];

/** Legal claims by the size of the firm: "more than 15" and "more than 25" people. */
export const hasPflegezeit = (staff: number): boolean => staff > LIMITS.pflegezeitStaff;
export const hasFamilienzeit = (staff: number): boolean => staff > LIMITS.familienpflegezeitStaff;

export interface BlockVerdict {
  readonly fits: boolean;
  readonly reason: string;
}

/** Whether a block fits the wish and the facts of a family, with the reason for either answer. */
export function judgeBlock(id: BlockId, f: FamilyFacts): BlockVerdict {
  const yes = (reason: string): BlockVerdict => ({ fits: true, reason });
  const no = (reason: string): BlockVerdict => ({ fits: false, reason });
  switch (id) {
    case "akut":
      return f.acute
        ? yes(`Bis zu ${R.akutTage} für nahe Angehörige, in jedem Betrieb. Es genügt, dass voraussichtlich ein Pflegebedarf besteht.`)
        : no("Hier kommt nichts plötzlich. Die kurze Auszeit ist für eine akut aufgetretene Lage gedacht.");
    case "geld":
      return f.acute ? yes("Es ersetzt für die kurze Auszeit einen Teil des Gehalts. Den Antrag bekommt die Pflegekasse der gepflegten Person.") : no("Dieses Geld gibt es nur für die kurze Auszeit im Akutfall.");
    case "antrag":
      return f.grade
        ? no(`Pflegegrad ${f.grade} liegt schon vor. Einen neuen Antrag braucht es erst, wenn der Hilfebedarf steigt.`)
        : yes(`Am besten noch in der Klinik über den Sozialdienst. Hängt die Versorgung davon ab, wird spätestens am ${R.eilBegutachtung} begutachtet.`);
    case "vereinbarung":
      return hasPflegezeit(f.staff)
        ? no("Nicht nötig: In einem Betrieb dieser Größe gibt es für diesen Wunsch schon einen Anspruch.")
        : yes(`Einen Anspruch gibt es hier nicht. Der Betrieb muss aber innerhalb von ${R.antwortKleinbetrieb} antworten und ein Nein begründen. Für den Beginn braucht es den Nachweis der Pflegebedürftigkeit.`);
    case "pflegezeit":
      if (!hasPflegezeit(f.staff)) return no(`Der Anspruch gilt nur in Betrieben mit ${R.pflegezeitAb}.`);
      if (f.months > LIMITS.pflegezeitMonths) return no(`Die Pflegezeit dauert höchstens ${R.pflegezeitDauer}. Für den Wunsch reicht das nicht.`);
      return yes(`Der Betrieb ist groß genug, und die Dauer passt. Ankündigen in Textform, mindestens ${R.pflegezeitVorlauf} vorher, und den Pflegegrad nachweisen.`);
    case "familienzeit":
      if (!hasFamilienzeit(f.staff)) return no(`Der Anspruch gilt nur in Betrieben mit ${R.familienpflegezeitAb}.`);
      if (!f.partTime) return no(`Ganz aussteigen geht damit nicht. Es bleiben mindestens ${R.familienpflegezeitStunden} Arbeit in der Woche.`);
      return yes(`Der Betrieb ist groß genug, und Teilzeit ist gewünscht. Ankündigen mindestens ${R.familienpflegezeitVorlauf} vorher und den Pflegegrad nachweisen.`);
    case "tagespflege":
      return f.grade >= 2 ? yes("Ab Pflegegrad 2 zahlt die Pflegekasse mit, ohne das Pflegegeld zu kürzen.") : no("Die Pflegekasse zahlt erst ab Pflegegrad 2 mit. Hier fehlt noch der Bescheid.");
  }
}

export const PENSION_REFS = ["sgb11-19", "sgb11-44", "bmg-pflegeperson"] as const;

/** The three sliders of the pension rule in § 19 and § 44 SGB XI. */
export type SliderKey = "care" | "days" | "work";
export const SLIDERS: readonly { readonly id: SliderKey; readonly label: string; readonly short: string; readonly max: number; readonly start: number; readonly rule: string }[] = [
  { id: "care", label: "Pflege in der Woche", short: "Pflege je Woche", max: 40, start: 0, rule: `mindestens ${LIMITS.pensionCareHours} Stunden` },
  { id: "days", label: "Verteilt auf Tage", short: "Verteilt auf Tage", max: 7, start: 0, rule: `mindestens ${LIMITS.pensionCareDays} Tage` },
  { id: "work", label: "Erwerbsarbeit in der Woche", short: "Arbeit je Woche", max: 40, start: 40, rule: `höchstens ${LIMITS.pensionMaxWork} Stunden` },
];
export const sliderText = (key: SliderKey, value: number): string =>
  key === "days" ? `${value} ${value === 1 ? "Tag" : "Tage"}` : `${value} ${value === 1 ? "Stunde" : "Stunden"}`;

export function pensionCheck(grade: number, care: number, days: number, work: number) {
  const met = { care: care >= LIMITS.pensionCareHours, days: days >= LIMITS.pensionCareDays, work: work <= LIMITS.pensionMaxWork };
  return { met, grade: grade >= 2, paid: grade >= 2 && met.care && met.days && met.work };
}

export interface LeaveState extends Readonly<Record<SliderKey, number>> {
  readonly familyId: string;
  readonly picked: readonly string[];
  /** Whether a slider was moved for this family; before that the pension box stays open. */
  readonly moved: boolean;
  readonly solved: readonly string[];
}
export type LeaveKey = "familyId" | SliderKey | `baustein-${BlockId}`;

const OPEN = { picked: [], moved: false, care: 0, days: 0, work: 40 } as const;
export const LEAVE_INITIAL: LeaveState = { familyId: FAMILIES[0]!.id, ...OPEN, solved: [] };

export const fittingBlocks = (f: FamilyFacts): readonly BlockId[] => BLOCKS.map((b) => b.id).filter((id) => judgeBlock(id, f).fits);

const isSolved = (family: Family, picked: readonly string[]): boolean => {
  const fitting = fittingBlocks(family);
  return picked.length === fitting.length && fitting.every((id) => picked.includes(id));
};

export function changeLeave(state: LeaveState, key: LeaveKey, value: string): LeaveState {
  let next: LeaveState;
  if (key === "familyId") next = { ...state, ...OPEN, familyId: value };
  else if (key.startsWith("baustein-")) {
    const id = key.slice(9);
    const rest = state.picked.filter((x) => x !== id);
    next = { ...state, picked: value === "ja" ? [...rest, id] : rest };
  } else next = { ...state, [key]: Number(value), moved: true };
  const family = FAMILIES.find((f) => f.id === next.familyId)!;
  return isSolved(family, next.picked) && !next.solved.includes(family.id) ? { ...next, solved: [...next.solved, family.id] } : next;
}

export function evaluateLeave(state: LeaveState) {
  const family = FAMILIES.find((f) => f.id === state.familyId)!;
  const blocks = BLOCKS.map((b) => ({ ...b, picked: state.picked.includes(b.id), ...judgeBlock(b.id, family) }));
  const picked = blocks.filter((b) => b.picked);
  const wrong = picked.filter((b) => !b.fits);
  const missing = blocks.filter((b) => b.fits && !b.picked).length;
  const solvedNow = isSolved(family, state.picked);
  const pension = pensionCheck(family.grade, state.care, state.days, state.work);

  /** The pension rule asks for few hours of work, the Familienpflegezeit for at least 15. */
  const partTimeGap = state.moved && blocks.some((b) => b.id === "familienzeit" && b.picked && b.fits) && state.work < LIMITS.minWorkHours;

  let summary: string;
  if (!picked.length) summary = `Wähl die Bausteine, die zur Lage von ${family.carer} passen.`;
  else if (solvedNow && partTimeGap) summary = "Alle passenden Bausteine sind dabei. Die Arbeitszeit reicht aber nicht für die Familienpflegezeit.";
  else if (solvedNow) summary = `Familie ${family.nr} hat einen Plan: Alle passenden Bausteine sind dabei.`;
  else if (wrong.length) summary = wrong.length === 1 ? "Ein Baustein passt hier nicht." : `${wrong.length} Bausteine passen hier nicht.`;
  else summary = missing === 1 ? "Bis hierher passt alles. Ein Baustein fehlt noch." : `Bis hierher passt alles. Es fehlen noch ${missing} Bausteine.`;

  const open = [
    ...(pension.grade ? [] : ["mindestens Pflegegrad 2"]),
    ...SLIDERS.filter((s) => !pension.met[s.id]).map((s) => (s.id === "care" ? `${s.rule} Pflege` : s.id === "days" ? `verteilt auf ${s.rule}` : `${s.rule} Arbeit`)),
  ];
  const pensionText = pension.paid
    ? partTimeGap
      ? `Rentenbeiträge: Die Bedingungen sind erfüllt. Für die Familienpflegezeit sind es aber zu wenige Arbeitsstunden, nötig sind mindestens ${R.familienpflegezeitStunden}.`
      : "Rentenbeiträge: Die Bedingungen sind erfüllt. Die Pflegekasse zahlt ein."
    : `Rentenbeiträge: noch nicht. Es fehlt: ${open.join(", ")}.`;

  const kim = family.id === "kim";
  const hasPicked = (...ids: readonly BlockId[]): boolean => ids.every((id) => state.picked.includes(id));
  return {
    family,
    blocks,
    wrong,
    solvedNow,
    pension,
    partTimeGap,
    statusLevel: (solvedNow && !partTimeGap ? "ok" : wrong.length ? "hazard" : "caution") as "ok" | "caution" | "hazard",
    pill: solvedNow && partTimeGap ? "zu wenig Arbeitszeit" : solvedNow ? "gelöst" : !picked.length ? "noch offen" : wrong.length ? "passt noch nicht" : "unterwegs",
    summary,
    notes: picked.map((b) => `${b.fits ? "Passt" : "Passt nicht"}: ${b.label}. ${b.reason}`),
    side: state.moved ? { level: (pension.paid && !partTimeGap ? "ok" : "caution") as "ok" | "caution" | "hazard", text: pensionText } : null,
    pensionState: (!state.moved ? "open" : pension.paid ? "paid" : "missing") as "open" | "paid" | "missing",
    goals: [
      { id: "akut", label: `Kims Akutlage für die ersten ${R.akutTage} organisiert (Familie 1)`, done: kim && hasPicked("akut", "geld", "antrag") && !wrong.length },
      { id: "klein", label: "In zwei kleineren Betrieben den passenden Weg gefunden (Familien 1 und 2)", done: ["kim", "alex"].every((id) => state.solved.includes(id)) },
      {
        id: "rente",
        label: "Für Toni Rentenbeiträge ausgelöst, ohne die Familienpflegezeit zu verlieren (Familie 3)",
        done: family.id === "toni" && hasPicked("familienzeit") && !wrong.length && pension.paid && !partTimeGap,
      },
    ],
  };
}
