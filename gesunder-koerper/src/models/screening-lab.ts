/**
 * Hauptlabor 6: which offers of the statutory health insurance stand open for four invented persons, and how large
 * benefit and harm of one of them are. Safety invariants of the concept, each with its own test: the compass never
 * says "du musst", leaving an offer out after reading the numbers counts like taking part, and every age limit in the
 * app comes from the one table below, with its source and the day it was checked.
 */
export type Sex = "f" | "m";

export interface Offer {
  readonly id: string;
  readonly name: string;
  readonly group: "Check-up" | "Früherkennung" | "Impfung";
  /** Empty: for everyone. */
  readonly sex?: Sex;
  readonly from: number;
  /** Last year of age with this offer; without it there is no upper limit. */
  readonly to?: number;
  readonly smoker?: boolean;
  readonly rhythm: string;
  readonly ref: string;
}

export const OFFERS_CHECKED = "23.12.2026";
export const AGE_MIN = 18;
export const AGE_MAX = 85;

/** The only place with age limits (concept, section 5.3). Checked against the linked pages on OFFERS_CHECKED. */
export const OFFERS: readonly Offer[] = [
  { id: "check-once", name: "Check-up, einmal", group: "Check-up", from: 18, to: 34, rhythm: "einmal", ref: "gba-check-up" },
  { id: "check-regular", name: "Check-up", group: "Check-up", from: 35, rhythm: "alle drei Jahre", ref: "gba-check-up" },
  { id: "aorta", name: "Bauchschlagader", group: "Check-up", sex: "m", from: 65, rhythm: "einmal, Ultraschall", ref: "gba-check-up" },
  { id: "cervix-pap", name: "Gebärmutterhals", group: "Früherkennung", sex: "f", from: 20, to: 34, rhythm: "jährlich, Abstrich", ref: "gba-zervix" },
  { id: "cervix-co", name: "Gebärmutterhals", group: "Früherkennung", sex: "f", from: 35, rhythm: "alle drei Jahre, plus HPV-Test", ref: "gba-zervix" },
  { id: "skin", name: "Hautkrebs", group: "Früherkennung", from: 35, rhythm: "alle zwei Jahre", ref: "kid-hautkrebs" },
  { id: "prostate", name: "Prostata abtasten", group: "Früherkennung", sex: "m", from: 45, rhythm: "jährlich, Fachleute raten ab", ref: "kid-prostata" },
  { id: "bowel", name: "Darm", group: "Früherkennung", from: 50, rhythm: "Stuhltest oder Spiegelung", ref: "gba-darm-frauen" },
  { id: "breast-touch", name: "Brust abtasten", group: "Früherkennung", sex: "f", from: 30, rhythm: "jährlich", ref: "gbund-krebsfrueherkennung" },
  { id: "breast", name: "Mammographie", group: "Früherkennung", sex: "f", from: 50, to: 75, rhythm: "alle zwei Jahre", ref: "gbund-krebsfrueherkennung" },
  { id: "lung", name: "Lunge", group: "Früherkennung", from: 50, to: 75, smoker: true, rhythm: "jährlich, CT", ref: "gba-lunge" },
  { id: "td", name: "Tetanus, Diphtherie", group: "Impfung", from: 18, rhythm: "alle zehn Jahre", ref: "rki-impfkalender" },
  { id: "flu", name: "Grippe", group: "Impfung", from: 60, rhythm: "jährlich", ref: "rki-impfkalender" },
  { id: "pneumo", name: "Pneumokokken", group: "Impfung", from: 60, rhythm: "Standardimpfung", ref: "rki-impfkalender" },
  { id: "zoster", name: "Gürtelrose", group: "Impfung", from: 60, rhythm: "zwei Dosen", ref: "rki-impfkalender" },
  { id: "rsv", name: "RSV", group: "Impfung", from: 75, rhythm: "einmal", ref: "rki-impfkalender" },
  { id: "covid", name: "COVID-19", group: "Impfung", from: 75, rhythm: "jährlich", ref: "rki-epid-28-2026" },
];

export type ViewId = "benefit" | "harm";

export interface Reading {
  readonly question: string;
  readonly options: readonly [ReadingOption, ReadingOption, ReadingOption];
  /** Coloured dots in the field of 10 000, drawn in this order. */
  readonly dots: readonly { readonly count: number; readonly tone: "ok" | "maybe" | "stay" | "harm"; readonly label: string }[];
  readonly caption: string;
  /** Where these numbers rest on other people or another period than the basis of the person. */
  readonly basis?: string;
}

export interface ReadingOption {
  readonly id: string;
  readonly label: string;
  readonly right: boolean;
  readonly text: string;
}

export interface CompassPerson {
  readonly id: string;
  readonly nr: number;
  readonly label: string;
  readonly text: string;
  readonly sex: Sex;
  readonly age: number;
  readonly smoker: boolean;
  /** Three offers to choose from; which of them is open follows from OFFERS. */
  readonly choices: readonly [string, string, string];
  /** The offer whose numbers are shown. */
  readonly offerId: string;
  readonly examName: string;
  readonly basis: string;
  readonly benefit: Reading;
  readonly harm: Reading;
  readonly refs: readonly string[];
}

const o = (id: string, label: string, right: boolean, text: string): ReadingOption => ({ id, label, right, text });

export const COMPASS_PERSONS: readonly CompassPerson[] = [
  {
    id: "woman29",
    nr: 1,
    label: "Frau, 29",
    text: "Eine Frau, 29 Jahre, nicht gegen HPV geimpft, ohne Beschwerden.",
    sex: "f",
    age: 29,
    smoker: false,
    choices: ["skin", "cervix-pap", "breast"],
    offerId: "cervix-pap",
    examName: "Abstrich vom Gebärmutterhals",
    basis: "Hochrechnung für 10 000 Frauen ohne HPV-Impfung, die mit 20 bis 30 Jahren anfangen und ihr Leben lang regelmäßig hingehen.",
    benefit: {
      question: "Wie viele von 10 000 Frauen bewahrt die Früherkennung vor dem Tod durch Gebärmutterhalskrebs?",
      options: [
        o("few", "weniger als 10", false, "So viele sterben trotz Früherkennung noch daran."),
        o("right", "mehr als 110", true, "Ohne Früherkennung sterben 120, mit ihr weniger als 10."),
        o("cuts", "etwa 1 100", false, "So viele Eingriffe gibt es mindestens. Sie gehören zu den Nachteilen."),
      ],
      dots: [
        { count: 110, tone: "ok", label: "110: durch Früherkennung nicht gestorben" },
        { count: 10, tone: "stay", label: "höchstens 10: trotz Früherkennung gestorben" },
      ],
      caption: "Todesfälle durch Gebärmutterhalskrebs, ein Leben lang",
    },
    harm: {
      question: "Wie viele von 10 000 Frauen werden im Lauf des Lebens am Gebärmutterhals operiert?",
      options: [
        o("small", "110 bis 120", false, "Das wären die Zahlen für 1 000 Frauen. Das Feld zeigt 10 000."),
        o("few", "weniger als 10", false, "So viele sterben trotz Früherkennung an diesem Krebs."),
        o("right", "1 100 bis 1 200", true, "Ein Teil dieser Eingriffe wäre nicht nötig gewesen. Welcher, lässt sich vorher nicht sagen."),
      ],
      dots: [
        { count: 1100, tone: "harm", label: "1 100: Eingriff am Gebärmutterhals" },
        { count: 100, tone: "maybe", label: "bis zu 100 weitere" },
      ],
      caption: "Eingriffe am Gebärmutterhals (Konisation), ein Teil davon unnötig",
    },
    refs: ["gba-zervix", "gba-zervix-20"],
  },
  {
    id: "man47",
    nr: 2,
    label: "Mann, 47",
    text: "Ein Mann, 47 Jahre, Nichtraucher, ohne Beschwerden.",
    sex: "m",
    age: 47,
    smoker: false,
    choices: ["bowel", "aorta", "check-regular"],
    offerId: "check-regular",
    examName: "Check-up",
    basis: "Elf Studien mit 233 298 Erwachsenen. Verglichen wurden allgemeine Check-ups mit keinem Angebot. Umgerechnet auf 10 000 Personen.",
    benefit: {
      question: "Um wie viele Todesfälle unterscheiden sich 10 000 Personen mit und ohne Check-ups?",
      options: [
        o("right", "um keinen", true, "In beiden Gruppen starben etwa 920 von 10 000, ein Unterschied war nicht zu erkennen. Der Termin kann trotzdem sinnvoll sein, etwa zum Blutdruckmessen."),
        o("all", "um etwa 920", false, "920 starben mit Check-ups und etwa so viele auch ohne. Ein Unterschied war nicht zu erkennen."),
        o("half", "um etwa 460", false, "Das wäre die Hälfte. Das Feld zeigt aber keinen einzigen vermiedenen Todesfall."),
      ],
      dots: [{ count: 920, tone: "stay", label: "etwa 920: gestorben, mit und ohne Check-ups" }],
      caption: "Todesfälle während der Studien, alle Ursachen",
    },
    harm: {
      question: "Was sagt das leere Feld über die Nachteile?",
      options: [
        o("none", "Check-ups haben keine Nachteile.", false, "Leer heißt hier: nicht gut gezählt. Unnötige Tests und Behandlungen sind möglich."),
        o("right", "Es gibt dazu keine verlässliche Zahl.", true, "Die Studien haben Nachteile kaum gezählt. Unnötige Tests und Behandlungen sind möglich."),
        o("all", "Alle 10 000 haben einen Nachteil.", false, "Dann wären alle Punkte gefärbt."),
      ],
      dots: [],
      caption: "Unnötige Tests und Behandlungen: keine verlässliche Zahl",
    },
    refs: ["gba-check-up", "krogsboll-2019"],
  },
  {
    id: "woman52",
    nr: 3,
    label: "Frau, 52",
    text: "Eine Frau, 52 Jahre, hat nie geraucht und ist ohne Beschwerden.",
    sex: "f",
    age: 52,
    smoker: false,
    choices: ["breast", "zoster", "lung"],
    offerId: "breast",
    examName: "Mammographie",
    basis: "Schätzung für 10 000 Frauen, die 25 Jahre lang regelmäßig zur Mammographie gehen.",
    benefit: {
      question: "Wie viele von 10 000 Frauen bewahrt die Mammographie vor dem Tod durch Brustkrebs?",
      options: [
        o("without", "240", false, "So viele sterben ohne Mammographie an Brustkrebs."),
        o("with", "160 bis 210", false, "So viele sterben trotz Mammographie an Brustkrebs."),
        o("right", "30 bis 80", true, "Ohne Mammographie sterben 240, mit ihr 160 bis 210."),
      ],
      dots: [
        { count: 30, tone: "ok", label: "30: dank Mammographie nicht gestorben" },
        { count: 50, tone: "maybe", label: "vielleicht bis zu 50 weitere" },
        { count: 160, tone: "stay", label: "mindestens 160: trotzdem gestorben" },
      ],
      caption: "Todesfälle durch Brustkrebs in 25 Jahren",
    },
    harm: {
      question: "Wie viele von 10 000 Frauen bekommen eine Überdiagnose?",
      options: [
        o("right", "110 bis 150", true, "Sie werden wegen eines Krebses behandelt, der ihnen nie Beschwerden gemacht hätte."),
        o("small", "11 bis 15", false, "Das sind die Zahlen für 1 000 Frauen. Das Feld zeigt 10 000."),
        o("benefit", "30 bis 80", false, "Das ist der Nutzen. Hier geht es um den Nachteil."),
      ],
      dots: [
        { count: 110, tone: "harm", label: "110: Überdiagnose" },
        { count: 40, tone: "maybe", label: "vielleicht bis zu 40 weitere" },
      ],
      caption: "Überdiagnosen in 25 Jahren",
    },
    refs: ["gbund-krebsfrueherkennung", "gba-mammographie"],
  },
  {
    id: "man66",
    nr: 4,
    label: "Mann, 66, hat lange geraucht",
    text: "Ein Mann, 66 Jahre, hat 40 Jahre lang geraucht, zusammen 30 Packungsjahre, und vor drei Jahren aufgehört. Er hat keine Beschwerden.",
    sex: "m",
    age: 66,
    smoker: true,
    choices: ["rsv", "lung", "breast"],
    offerId: "lung",
    examName: "Niedrigdosis-CT der Lunge",
    basis: "Schätzung für 10 000 Männer von 50 bis 75, die stark rauchen oder geraucht haben und zehn Jahre lang regelmäßig hingehen.",
    benefit: {
      question: "Wie viele von 10 000 Männern bewahrt die Untersuchung vor dem Tod durch Lungenkrebs?",
      options: [
        o("with", "230", false, "So viele sterben trotz der Untersuchung an Lungenkrebs."),
        o("without", "290", false, "So viele sterben ohne die Untersuchung an Lungenkrebs."),
        o("right", "60", true, "Ohne Untersuchung sterben 290, mit ihr 230."),
      ],
      dots: [
        { count: 60, tone: "ok", label: "60: dank Früherkennung nicht gestorben" },
        { count: 230, tone: "stay", label: "230: trotzdem gestorben" },
      ],
      caption: "Todesfälle durch Lungenkrebs in zehn Jahren",
    },
    harm: {
      question: "Wie viele von 10 000 haben schon beim ersten CT einen auffälligen Befund, obwohl kein Lungenkrebs da ist?",
      options: [
        o("biopsy", "etwa 140", false, "So vielen wird Gewebe entnommen, obwohl kein Krebs da ist. Auffällig ist der Befund viel öfter."),
        o("right", "etwa 2 080", true, "Bei 1 940 gibt eine zweite Untersuchung Entwarnung, meist wieder ein CT. Bei 140 wird dafür Gewebe entnommen. Das kann bei jedem weiteren Termin wieder passieren."),
        o("over", "etwa 70", false, "So viele bekommen in zehn Jahren eine Überdiagnose. Hier geht es um falschen Alarm."),
      ],
      dots: [
        { count: 1940, tone: "maybe", label: "1 940: auffällig, nach zweiter Untersuchung Entwarnung" },
        { count: 140, tone: "harm", label: "140: Gewebe entnommen, kein Krebs" },
      ],
      caption: "Falscher Alarm beim ersten CT der Lunge",
      basis: "Schätzung für 10 000 Menschen, die stark rauchen oder geraucht haben, beim ersten Termin. Dazu kommen bei regelmäßiger Teilnahme in zehn Jahren etwa 70 Überdiagnosen.",
    },
    refs: ["gba-lunge"],
  },
];

export const offerById = (id: string): Offer => OFFERS.find((x) => x.id === id)!;

/** Is there any person of this sex and with this smoking history for whom the offer exists at all? */
export const concerns = (offer: Offer, p: CompassPerson): boolean => (!offer.sex || offer.sex === p.sex) && (!offer.smoker || p.smoker);

export const isOpen = (offer: Offer, p: CompassPerson): boolean =>
  concerns(offer, p) && p.age >= offer.from && p.age <= (offer.to ?? Infinity);

const ageText = (offer: Offer): string =>
  `${offer.sex === "f" ? "für Frauen " : offer.sex === "m" ? "für Männer " : ""}${offer.to ? `von ${offer.from} bis ${offer.to}` : `ab ${offer.from}`}`;

/** Longer names for the first question; the picture uses the short ones. */
const CHOICE_NAMES: Readonly<Record<string, string>> = {
  "check-regular": "Check-up in der Hausarztpraxis",
  aorta: "Ultraschall der Bauchschlagader",
  "cervix-pap": "Abstrich vom Gebärmutterhals",
  skin: "Früherkennung von Hautkrebs",
  bowel: "Früherkennung von Darmkrebs",
  breast: "Mammographie",
  lung: "CT der Lunge nach langem, starkem Rauchen",
  zoster: "Impfung gegen Gürtelrose",
  rsv: "Impfung gegen RSV",
};

export const choiceOptions = (p: CompassPerson): readonly { readonly id: string; readonly label: string }[] =>
  p.choices.map((id) => ({ id, label: CHOICE_NAMES[id]! }));

function offerFeedback(offer: Offer, p: CompassPerson): string {
  if (isOpen(offer, p)) return `${CHOICE_NAMES[offer.id]}: ${ageText(offer)}, ${offer.rhythm}. Das passt, die Person ist ${p.age}.`;
  if (offer.sex && offer.sex !== p.sex) return `Dieses Angebot gibt es ${ageText(offer)}.`;
  if (offer.smoker && !p.smoker) return "Dieses Angebot gibt es nur für Menschen, die lange stark geraucht haben.";
  return `Dieses Angebot gibt es ${ageText(offer)}. Die Person ist ${p.age}.`;
}

export type DecisionId = "join" | "skip" | "later";

/** All three are valid. Feedback says what follows from the choice, never that it is wrong. */
export const DECISIONS: readonly { readonly id: DecisionId; readonly label: string; readonly text: string }[] = [
  {
    id: "join",
    label: "Teilnehmen",
    text: "Das passt, wenn der Nutzen für dich schwerer wiegt. Ist ein Befund auffällig, frag nach, wie oft er sich als harmlos herausstellt.",
  },
  {
    id: "skip",
    label: "Es nach Beratung lassen",
    text: "Das ist genauso gültig, wenn für dich die Nachteile schwerer wiegen. Du kannst es später anders entscheiden. Neue Beschwerden lässt du trotzdem bald untersuchen.",
  },
  {
    id: "later",
    label: "Noch offenlassen und nachfragen",
    text: "Auch das geht. Schreib deine Fragen auf und nimm sie mit in die Praxis.",
  },
];

export interface CompassState {
  readonly personId: string;
  readonly offer: string;
  readonly view: ViewId;
  readonly benefit: string;
  readonly harm: string;
  readonly decision: string;
  /** Persons whose open offer was found, persons with both numbers read, and decisions made after reading. */
  readonly found: readonly string[];
  readonly read: readonly string[];
  readonly decided: readonly string[];
}

export type CompassKey = "personId" | "offer" | "view" | "benefit" | "harm" | "decision";

const EMPTY = { offer: "", view: "benefit", benefit: "", harm: "", decision: "" } as const;

export const COMPASS_INITIAL: CompassState = { personId: "woman29", ...EMPTY, found: [], read: [], decided: [] };

const personOf = (state: CompassState): CompassPerson => COMPASS_PERSONS.find((p) => p.id === state.personId)!;
const pick = (reading: Reading, id: string): ReadingOption | undefined => reading.options.find((x) => x.id === id);
const add = (list: readonly string[], id: string, when: boolean): readonly string[] => (when && !list.includes(id) ? [...list, id] : list);

const readsBoth = (state: CompassState): boolean => {
  const p = personOf(state);
  return Boolean(pick(p.benefit, state.benefit)?.right && pick(p.harm, state.harm)?.right);
};

export function changeCompass(state: CompassState, key: CompassKey, value: string): CompassState {
  const next: CompassState = key === "personId" ? { ...state, ...EMPTY, personId: value } : ({ ...state, [key]: value } as CompassState);
  const p = personOf(next);
  const readBoth = readsBoth(next);
  return {
    ...next,
    // First the numbers, then the decision: one made before the second number was right is asked again.
    decision: readBoth && key !== "decision" && !readsBoth(state) ? "" : next.decision,
    found: add(next.found, p.id, next.offer !== "" && isOpen(offerById(next.offer), p)),
    read: add(next.read, p.id, readBoth),
    decided: add(next.decided, `${p.id}:${next.decision}`, key === "decision" && readBoth && next.decision !== ""),
  };
}

export function evaluateCompass(state: CompassState) {
  const person = personOf(state);
  const offer = state.offer ? offerById(state.offer) : undefined;
  const offerRight = offer ? isOpen(offer, person) : false;
  const benefit = pick(person.benefit, state.benefit);
  const harm = pick(person.harm, state.harm);
  const readBoth = readsBoth(state);
  const decision = DECISIONS.find((d) => d.id === state.decision);
  const informed = readBoth && decision !== undefined;
  const wrong = (offer !== undefined && !offerRight) || benefit?.right === false || harm?.right === false;
  const done = offerRight && informed;
  const statusLevel: "ok" | "caution" = done ? "ok" : "caution";

  let summary: string;
  if (!offer && !benefit && !harm && !decision) summary = "Beginne mit Frage 1: Welches Angebot steht dieser Person offen?";
  else if (offer && !concerns(offer, person))
    summary = "Dieses Angebot steht der Person nicht offen. Das Alter allein reicht nicht: Schau links in der Zeile, für wen es gilt.";
  else if (offer && !offerRight) summary = "Dieses Angebot steht der Person nicht offen. Schau im Bild, welche Balken die Alterslinie kreuzen.";
  else if (benefit?.right === false) summary = "Die Zahl zum Nutzen stimmt noch nicht. Stell das Feld auf „Nutzen“ und lies die Legende.";
  else if (harm?.right === false) summary = "Die Angabe zu den Nachteilen stimmt noch nicht. Stell das Feld auf „Nachteile“ und lies die Legende.";
  else if (!offer) summary = "Frage 1 ist noch offen: Welches Angebot steht dieser Person offen?";
  else if (done) summary = "Eine informierte Entscheidung: erst die Zahlen, dann die eigene Abwägung.";
  else if (decision) summary = "So darf man entscheiden. Informiert ist die Entscheidung, wenn du vorher Nutzen und Nachteile abgelesen hast.";
  else if (readBoth) summary = "Beide Zahlen stimmen. Jetzt kommt die Entscheidung, und jede ist erlaubt.";
  else if (benefit) summary = "Der Nutzen stimmt. Stell das Feld jetzt auf „Nachteile“.";
  else if (harm) summary = "Die Nachteile stimmen. Stell das Feld jetzt auf „Nutzen“.";
  else summary = `Richtig. Lies jetzt im Punktefeld Nutzen und Nachteile ab: ${person.examName}.`;

  const notes: string[] = [];
  if (offer) notes.push(`Angebot: ${offerFeedback(offer, person)}`);
  if (benefit) notes.push(`Nutzen: ${benefit.text}`);
  if (harm) notes.push(`Nachteile: ${harm.text}`);
  if (decision) notes.push(`Entscheidung: ${decision.text}`);

  return {
    person,
    offer,
    offerRight,
    /** The numbers name the open offer, so they stay hidden until the first question is answered. */
    unlocked: offerRight || state.found.includes(person.id),
    /** Offers that stand open now; shown only after the first answer, so the picture does not give it away. */
    open: OFFERS.filter((x) => isOpen(x, person)),
    reading: state.view === "harm" ? person.harm : person.benefit,
    benefit,
    harm,
    readBoth,
    informed: done,
    statusLevel,
    pill: done ? "informiert entschieden" : !offer && !benefit && !harm && !decision ? "noch offen" : wrong ? "noch nicht" : readBoth ? "Zahlen gelesen" : "auf dem Weg",
    summary,
    notes,
    goals: [
      { id: "sc-open", label: "Finde für alle vier Personen ein Angebot, das ihnen offensteht.", done: COMPASS_PERSONS.every((p) => state.found.includes(p.id)) },
      { id: "sc-read", label: "Lies für zwei Personen Nutzen und Nachteile richtig ab.", done: state.read.length >= 2 },
      {
        id: "sc-decide",
        label: "Entscheide für eine Person nach dem Ablesen einmal dafür und einmal dagegen.",
        done: COMPASS_PERSONS.some((p) => state.decided.includes(`${p.id}:join`) && state.decided.includes(`${p.id}:skip`)),
      },
    ],
  };
}
