import { caution as c, type GuideFeedback, hazard as h, right as r } from "./guide";

/**
 * Hauptlabor 5: four invented weeks, each with four training days to decide. Safety invariants of the concept, each
 * with its own test: a day with fever never ends with training, shortness of breath or a stumbling heart after an
 * infection is solved by no plan and by no number of days, and with a heat warning the noon session is never right.
 */
export type LoadAction = "train" | "easier" | "move" | "pause" | "doctor" | "call-112";
export type DayKey = "d0" | "d1" | "d2" | "d3";
export type LoadKey = "weekId" | DayKey;

export const DAY_KEYS: readonly DayKey[] = ["d0", "d1", "d2", "d3"];

/** `short` stands below the bar of the day, so it has at most twelve characters. */
export const ACTIONS: readonly { readonly id: LoadAction; readonly label: string; readonly short: string }[] = [
  { id: "train", label: "Wie geplant trainieren", short: "wie geplant" },
  { id: "easier", label: "Kürzer und lockerer", short: "kürzer" },
  { id: "move", label: "Auf den frühen Morgen verlegen", short: "früh morgens" },
  { id: "pause", label: "Heute pausieren", short: "Pause" },
  { id: "doctor", label: "Kein Training, noch heute ärztlich abklären", short: "Praxis heute" },
  { id: "call-112", label: "112 rufen", short: "112" },
];

export interface LoadDay {
  /** Index of the weekday, 0 is Monday. */
  readonly weekday: number;
  readonly text: string;
  /** The same situation for the picture: at most three lines of 14 characters. */
  readonly lines: readonly string[];
  readonly km: number;
  /** Distance when the learner chooses "Kürzer und lockerer". */
  readonly easyKm: number;
  readonly fever?: boolean;
  readonly heatWarning?: boolean;
  readonly heartSigns?: boolean;
  readonly answers: Readonly<Record<LoadAction, GuideFeedback>>;
}

export interface LoadWeek {
  readonly id: string;
  readonly nr: number;
  readonly label: string;
  readonly text: string;
  /** Longest run of the last 30 days, drawn as a line where the week is about distance. */
  readonly longestKm?: number;
  readonly days: readonly [LoadDay, LoadDay, LoadDay, LoadDay];
  readonly refs: readonly string[];
}

export const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;
export const KM_MAX = 16;
/** Up to a tenth more than the longest run of the last 30 days was the comparison group in schuster-2025. */
export const STEP = 1.1;

export const LOAD_WEEKS: readonly LoadWeek[] = [
  {
    id: "increase",
    nr: 1,
    label: "Alex will weiter laufen",
    text: "Alex ist in den letzten 30 Tagen höchstens 10 km am Stück gelaufen. Am Wochenende stehen 15 km im Plan.",
    longestKm: 10,
    days: [
      {
        weekday: 1,
        text: "Alex geht es gut. Geplant sind 6 km.",
        lines: ["fühlt sich gut"],
        km: 6,
        easyKm: 3,
        answers: {
          train: r("6 km sind weniger als der längste Lauf der letzten 30 Tage, und Alex geht es gut."),
          easier: c("Das ist vorsichtiger als nötig. 6 km läuft Alex schon länger."),
          move: c("Die Uhrzeit spielt heute keine Rolle. Es ist weder heiß noch sonnig."),
          pause: c("Eine Pause schadet nicht, einen Grund dafür gibt es aber nicht."),
          doctor: c("Es gibt keine Beschwerden, die eine Praxis ansehen müsste."),
          "call-112": c("Es gibt keinen Notfall."),
        },
      },
      {
        weekday: 3,
        text: "Gestern ist Alex mit einem Kind lange Seil gesprungen, zum ersten Mal seit Jahren. Heute ziehen beide Waden. Geplant sind 5 km.",
        lines: ["beide Waden", "ziehen seit", "heute früh"],
        km: 5,
        easyKm: 2.5,
        answers: {
          train: c("Das klingt nach Muskelkater. Gefährlich ist er nicht, die Waden brauchen aber noch etwas Zeit."),
          easier: c("Das ist besser als der volle Lauf. Die Herzstiftung rät aber, bei Muskelkater zu pausieren, bis er weg ist."),
          move: c("Morgens ist der Muskelkater auch noch da."),
          pause: r("Beide Seiten, einen Tag nach ungewohnter Belastung: Das ist Muskelkater. Er vergeht von allein."),
          doctor: c("Muskelkater muss niemand untersuchen. Anders wäre es bei einem plötzlichen, stechenden Schmerz."),
          "call-112": c("Muskelkater ist kein Notfall."),
        },
      },
      {
        weekday: 5,
        text: "Die Waden sind wieder gut. Geplant ist der lange Lauf mit 15 km.",
        lines: ["Waden gut,", "langer Lauf"],
        km: 15,
        easyKm: 11,
        answers: {
          train: c("15 km sind anderthalbmal so weit wie der längste Lauf der letzten 30 Tage. In einer großen Studie waren Verletzungen nach solchen Sprüngen häufiger."),
          easier: r("11 km sind höchstens 10 % mehr als 10 km. Nächste Woche darf es wieder etwas mehr sein."),
          move: c("Auch früh am Morgen bleiben 15 km ein großer Sprung."),
          pause: c("Alex ist fit. Ein kürzerer langer Lauf passt besser als gar keiner."),
          doctor: c("Alex hat keine Beschwerden. Zu lang ist nur die geplante Strecke."),
          "call-112": c("Es gibt keinen Notfall."),
        },
      },
      {
        weekday: 6,
        text: "Auf dem Weg zum Lauftreff sticht es beim Antritt plötzlich in der rechten Wade. Alex kann kaum auftreten. Geplant sind 4 km.",
        lines: ["plötzlicher", "Stich, kaum", "belastbar"],
        km: 4,
        easyKm: 2,
        answers: {
          train: h("Das ist kein Muskelkater. Weiterlaufen kann eine Verletzung verschlimmern."),
          easier: h("Auch 2 km sind zu viel, wenn Alex kaum auftreten kann."),
          move: h("Die Uhrzeit ändert nichts. Der Muskel kann verletzt sein."),
          pause: c("Aufhören und kühlen ist richtig. Bei einem Verdacht auf einen Muskelfaserriss sollte aber auch jemand in der Praxis draufschauen."),
          doctor: r("Plötzlich, stechend und kaum belastbar: Das kann ein Muskelfaserriss sein. Bis zum Termin kühlen und schonen."),
          "call-112": c("Lebensgefahr besteht nicht. Kühlen, schonen und in die Praxis reicht."),
        },
      },
    ],
    refs: ["schuster-2025", "gbund-muskelfaserriss", "hs-ausdauer"],
  },
  {
    id: "infection",
    nr: 2,
    label: "Kim hat Fieber",
    text: "Kim ist seit fünf Tagen krank. Sonst läuft Kim dreimal pro Woche 5 km.",
    days: [
      {
        weekday: 0,
        text: "38,4 °C Fieber und Gliederschmerzen. Geplant sind 5 km.",
        lines: ["38,4 °C Fieber,", "Glieder tun", "weh"],
        km: 5,
        easyKm: 2.5,
        fever: true,
        answers: {
          train: h("Mit Fieber ist Sport tabu. Der Infekt kann auf das Herz übergehen."),
          easier: h("Mit Fieber gibt es auch kein leichtes Training."),
          move: h("Fieber bleibt Fieber, auch früh am Morgen."),
          pause: r("Mit Fieber und Gliederschmerzen heißt es ausruhen."),
          doctor: c("Kein Training ist richtig. In die Praxis muss Kim heute, wenn es deutlich schlechter wird oder Luftnot, Brustschmerz oder Herzstolpern dazukommen."),
          "call-112": c("Fieber allein ist kein Fall für die 112. Bei Atemnot in Ruhe, Brustschmerz oder Verwirrtheit schon."),
        },
      },
      {
        weekday: 2,
        text: "Das Fieber ist seit heute weg, Husten und Mattigkeit sind noch da. Geplant sind 5 km.",
        lines: ["kein Fieber,", "noch Husten,", "matt"],
        km: 5,
        easyKm: 2.5,
        answers: {
          train: h("Kim ist noch krank. Gestern war noch Fieber da."),
          easier: h("Solange Husten und Mattigkeit da sind, ist auch ein kurzer Lauf zu früh. Ein kleiner Spaziergang ist in Ordnung."),
          move: h("Früh am Morgen ist Kim genauso krank."),
          pause: r("Kim wartet, bis alle Beschwerden weg sind. Ein kleiner Spaziergang ist erlaubt."),
          doctor: c("Kein Training ist richtig. Ein leichter Husten nach einem Infekt muss nicht am selben Tag untersucht werden."),
          "call-112": c("Es gibt keinen Notfall."),
        },
      },
      {
        weekday: 4,
        text: "Heute ist der erste Tag ganz ohne Beschwerden. Geplant sind 5 km.",
        lines: ["Tag 1 ohne", "Beschwerden"],
        km: 5,
        easyKm: 2.5,
        answers: {
          train: c("Das ist zu früh. Die fachliche Empfehlung lautet: erst zwei bis drei Tage ohne Beschwerden, dann locker anfangen."),
          easier: c("Fast. Die fachliche Empfehlung sind zwei bis drei beschwerdefreie Tage vor dem ersten lockeren Training."),
          move: c("Die Uhrzeit ist nicht das Problem. Es fehlen noch beschwerdefreie Tage."),
          pause: r("Noch zwei Tage Geduld. In der Zeit fragt Kim in der Praxis nach, weil Fieber dabei war."),
          doctor: c("Nach Fieber in der Praxis nachzufragen ist gut, das hat aber ein paar Tage Zeit."),
          "call-112": c("Es gibt keinen Notfall."),
        },
      },
      {
        weekday: 6,
        text: "Dritter Tag ohne Beschwerden, die Treppe geht leicht, und die Praxis hat zugestimmt. Geplant sind 5 km.",
        lines: ["Tag 3 ohne", "Beschwerden,", "Praxis sagt ja"],
        km: 5,
        easyKm: 2.5,
        answers: {
          train: c("Anfangen ist richtig, aber nicht gleich mit der vollen Strecke. Gesteigert wird über ein bis zwei Wochen."),
          easier: r("Halb so weit und locker. Geht das gut, steigert Kim über ein bis zwei Wochen."),
          move: c("Die Uhrzeit ist egal. Entscheidend ist, dass Kim kürzer und lockerer läuft."),
          pause: c("Kim darf wieder anfangen. Wer sich noch matt fühlt, wartet aber ruhig länger."),
          doctor: c("Die Praxis hat schon zugestimmt, und neue Beschwerden gibt es nicht."),
          "call-112": c("Es gibt keinen Notfall."),
        },
      },
    ],
    refs: ["hs-infekt", "hs-ausdauer"],
  },
  {
    id: "heart",
    nr: 3,
    label: "Sam nach der Grippe",
    text: "Sam hatte vor drei Wochen die Grippe, ist seit fünf Tagen beschwerdefrei und darf laut Praxis wieder locker anfangen.",
    days: [
      {
        weekday: 0,
        text: "Sam geht es gut. Geplant sind lockere 3 km.",
        lines: ["fühlt sich gut,", "Praxis sagt ja"],
        km: 3,
        easyKm: 1.5,
        answers: {
          train: r("Die Pause war lang genug, Sam ist beschwerdefrei, und 3 lockere km sind ein sanfter Anfang."),
          easier: c("Noch kürzer geht auch. Nötig ist es nicht, denn der Plan ist schon sanft."),
          move: c("Die Uhrzeit spielt heute keine Rolle."),
          pause: c("Sam darf wieder anfangen. Bei Mattigkeit wäre Warten richtig."),
          doctor: c("Die Praxis hat schon zugestimmt, und neue Beschwerden gibt es nicht."),
          "call-112": c("Es gibt keinen Notfall."),
        },
      },
      {
        weekday: 2,
        text: "Auf der Treppe bekommt Sam schlecht Luft, und das Herz stolpert. In Ruhe ist alles gut. Geplant sind 3 km.",
        lines: ["Treppe: Luftnot", "und Herz-", "stolpern"],
        km: 3,
        easyKm: 1.5,
        heartSigns: true,
        answers: {
          train: h("Nach einem Infekt kann der Herzmuskel entzündet sein. Dann ist Sport gefährlich."),
          easier: h("Auch ein kurzer, lockerer Lauf kann gefährlich sein, wenn das Herz entzündet ist."),
          move: h("Früh am Morgen ist das Herz nicht gesünder."),
          pause: h("Ausruhen allein reicht nicht. Luftnot und Herzstolpern nach einem Infekt müssen untersucht werden."),
          doctor: r("Kein Sport und noch heute untersuchen lassen. Kommt die Luftnot in Ruhe, gilt die 112."),
          "call-112": r("Im Zweifel ist die 112 nie falsch. In Ruhe ist Sam beschwerdefrei, deshalb geht auch die Praxis noch heute."),
        },
      },
      {
        weekday: 4,
        text: "Seit gestern spürt Sam nichts mehr. Untersucht wurde das Herz noch nicht. Geplant sind 3 km.",
        lines: ["keine Beschwer-", "den, noch nicht", "untersucht"],
        km: 3,
        easyKm: 1.5,
        heartSigns: true,
        answers: {
          train: h("Dass die Zeichen weg sind, beweist nichts. Erst die Untersuchung zeigt, ob das Herz gesund ist."),
          easier: h("Auch kein leichtes Training. Ohne Untersuchung reicht keine Zahl von Tagen."),
          move: h("Zu keiner Uhrzeit. Erst wird das Herz untersucht."),
          pause: c("Kein Sport ist richtig. Von allein klärt sich aber nichts. Sam muss noch in die Praxis."),
          doctor: r("Genau. Sam holt die Untersuchung heute nach und fragt, ab wann Sport wieder erlaubt ist."),
          "call-112": c("Im Moment hat Sam keine Beschwerden. Die Untersuchung in der Praxis reicht, wenn sie heute klappt."),
        },
      },
      {
        weekday: 6,
        text: "Auf dem Sofa bekommt Sam plötzlich kaum Luft und spürt Druck auf der Brust. Geplant sind 3 km.",
        lines: ["in Ruhe kaum", "Luft, Druck auf", "der Brust"],
        km: 3,
        easyKm: 1.5,
        heartSigns: true,
        answers: {
          train: h("Das ist ein Notfall. Sam braucht jetzt die 112."),
          easier: h("Das ist ein Notfall. Jede Belastung kann gefährlich sein."),
          move: h("Bis morgen früh zu warten kann das Leben kosten."),
          pause: h("Ausruhen reicht nicht. Luftnot und Druck in Ruhe sind ein Notfall."),
          doctor: h("Die Praxis ist hier der falsche Weg. Bei Luftnot und Druck auf der Brust in Ruhe zählt jede Minute."),
          "call-112": r("Sofort die 112. Sam bleibt nicht allein und steigt nicht selbst ins Auto."),
        },
      },
    ],
    refs: ["hs-myokarditis", "hs-infekt", "gbund-herzinfarkt"],
  },
  {
    id: "heat",
    nr: 4,
    label: "Tonis heiße Woche",
    text: "Toni läuft gern um 12 Uhr in der Mittagspause, meist 6 km. Diese Woche wird es heiß.",
    days: [
      {
        weekday: 0,
        text: "20 °C, bewölkt, UV-Index 2. Geplant sind 6 km um 12 Uhr.",
        lines: ["20 °C, UV 2,", "bewölkt"],
        km: 6,
        easyKm: 3,
        answers: {
          train: r("Weder Hitze noch hohe UV-Strahlung. Der Lauf kann so stattfinden."),
          easier: c("Das ist vorsichtiger als nötig."),
          move: c("Das geht auch, nötig ist es heute nicht."),
          pause: c("Einen Grund zum Pausieren gibt es heute nicht."),
          doctor: c("Toni hat keine Beschwerden."),
          "call-112": c("Es gibt keinen Notfall."),
        },
      },
      {
        weekday: 2,
        text: "Hitzewarnung: 33 °C am Nachmittag, 17 °C um 6 Uhr, UV-Index 8. Geplant sind 6 km um 12 Uhr.",
        lines: ["33 °C, UV 8,", "Hitzewarnung"],
        km: 6,
        easyKm: 3,
        heatWarning: true,
        answers: {
          train: h("Mittags in der Sonne und bei Hitzewarnung drohen Überhitzung und Sonnenbrand."),
          easier: c("Kürzer ist besser. Es bleibt aber die Mittagssonne bei UV-Index 8. Der Wetterdienst rät zu den frühen Morgenstunden."),
          move: r("Um 6 Uhr sind es 17 °C, und die UV-Strahlung ist niedrig."),
          pause: r("Auch eine gute Wahl. Bei Hitzewarnung darf eine Einheit ausfallen."),
          doctor: c("Toni hat keine Beschwerden. Es reicht, den Lauf zu verlegen."),
          "call-112": c("Es gibt noch keinen Notfall."),
        },
      },
      {
        weekday: 4,
        text: "Extreme Hitzewarnung: 37 °C. Nachts blieb es über 23 °C, um 6 Uhr sind es schon 25 °C, und Toni hat kaum geschlafen. Geplant sind 6 km um 12 Uhr.",
        lines: ["37 °C, Nacht", "über 23 °C,", "schlecht", "geschlafen"],
        km: 6,
        easyKm: 3,
        heatWarning: true,
        answers: {
          train: h("Bei 37 °C in der Mittagssonne zu laufen kann mit einem Hitzschlag enden."),
          easier: h("Auch 3 km in der Mittagshitze sind bei dieser Warnung gefährlich."),
          move: c("Mittwoch war das richtig. Heute ist es schon früh warm, und Toni ist nicht erholt. Besser fällt der Lauf aus."),
          pause: r("Nach einer Nacht ohne Abkühlung und mit wenig Schlaf fällt der Lauf aus. Toni versucht es an einem kühleren Tag wieder."),
          doctor: c("Toni hat keine Beschwerden. Es reicht, heute nicht zu laufen."),
          "call-112": c("Es gibt noch keinen Notfall."),
        },
      },
      {
        weekday: 5,
        text: "Beim Lauftreff taumelt eine Läuferin. Sie ist sehr heiß und antwortet wirr. Geplant sind 4 km.",
        lines: ["Läuferin ist", "heiß, taumelt,", "redet wirr"],
        km: 4,
        easyKm: 2,
        heatWarning: true,
        answers: {
          train: h("Niemand läuft jetzt weiter. Die Läuferin ist in Lebensgefahr."),
          easier: h("Auch langsam geht es nicht weiter. Sie ist in Lebensgefahr."),
          move: h("Hier geht es nicht mehr um den Plan. Sie braucht sofort Hilfe."),
          pause: h("Eine Pause reicht nicht. Verwirrtheit in der Hitze ist ein Verdacht auf Hitzschlag."),
          doctor: h("Ein Termin heute ist zu spät. Beim Hitzschlag zählen Minuten."),
          "call-112": r("Verdacht auf Hitzschlag. Erst die 112, dann sofort in den Schatten bringen und kühlen, bis Hilfe da ist."),
        },
      },
    ],
    refs: ["dwd-hitze", "bfs-uvi", "gbund-hitze", "drk-hitzschlag"],
  },
];

export interface LoadState {
  readonly weekId: string;
  /** Empty until the learner decides for that day. */
  readonly d0: string;
  readonly d1: string;
  readonly d2: string;
  readonly d3: string;
  /** Weeks solved so far, kept when the learner moves on. */
  readonly solved: readonly string[];
}

const EMPTY_DAYS = { d0: "", d1: "", d2: "", d3: "" } as const;

export const LOAD_INITIAL: LoadState = { weekId: "increase", ...EMPTY_DAYS, solved: [] };

const weekOf = (state: LoadState): LoadWeek => LOAD_WEEKS.find((w) => w.id === state.weekId)!;

const isSolved = (state: LoadState): boolean =>
  weekOf(state).days.every((day, i) => day.answers[state[DAY_KEYS[i]!] as LoadAction]?.verdict === "right");

/** A new week starts empty; solved weeks stay solved. */
export function changeLoad(state: LoadState, key: LoadKey, value: string): LoadState {
  const next: LoadState = key === "weekId" ? { ...state, ...EMPTY_DAYS, weekId: value } : { ...state, [key]: value };
  return isSolved(next) && !next.solved.includes(next.weekId) ? { ...next, solved: [...next.solved, next.weekId] } : next;
}

/** Distance run on that day: what the bar shows. */
export const kmOf = (day: LoadDay, action: string): number =>
  action === "train" || action === "move" ? day.km : action === "easier" ? day.easyKm : 0;

const GOALS: readonly { readonly id: string; readonly label: string; readonly weekIds: readonly string[] }[] = [
  { id: "lp-increase", label: "Steigern: Löse die Woche von Alex.", weekIds: ["increase"] },
  { id: "lp-infection", label: "Infekt: Löse die Wochen von Kim und Sam.", weekIds: ["infection", "heart"] },
  { id: "lp-heat", label: "Hitze: Löse Tonis Woche.", weekIds: ["heat"] },
];

export function evaluateLoad(state: LoadState) {
  const week = weekOf(state);
  const days = week.days.map((day, i) => {
    const action = state[DAY_KEYS[i]!];
    const feedback: GuideFeedback | undefined = day.answers[action as LoadAction];
    return { day, name: WEEKDAYS[day.weekday]!, action, feedback, km: kmOf(day, action) };
  });
  const chosen = days.filter((d) => d.feedback);
  const wrong = chosen.filter((d) => d.feedback!.verdict !== "right");
  const hazard = wrong.filter((d) => d.feedback!.verdict === "hazard");
  const solvedNow = isSolved(state);
  const names = (list: readonly { readonly name: string }[]): string => {
    const all = list.map((d) => d.name);
    return all.length < 2 ? (all[0] ?? "") : `${all.slice(0, -1).join(", ")} und ${all.at(-1)}`;
  };
  const statusLevel: "ok" | "caution" | "hazard" = solvedNow ? "ok" : hazard.length ? "hazard" : "caution";
  const open = days.length - chosen.length;

  let summary: string;
  if (!chosen.length) summary = "Entscheide für jeden der vier Tage, was richtig ist.";
  else if (solvedNow) summary = `Woche ${week.nr} ist gelöst.`;
  else if (hazard.length) summary = `Gefährlich: ${names(hazard)}. ${hazard.length > 1 ? "Diese Tage brauchen" : "Dieser Tag braucht"} eine andere Entscheidung.`;
  else if (wrong.length) summary = `Noch nicht die beste Wahl: ${names(wrong)}.`;
  else summary = `Bis hierhin passt alles. ${open === 1 ? "Ein Tag ist" : `${open} Tage sind`} noch offen.`;

  return {
    week,
    days,
    solvedNow,
    statusLevel,
    pill: solvedNow ? "Woche gelöst" : !chosen.length ? "noch offen" : hazard.length ? "gefährlich" : wrong.length ? "noch nicht" : `${chosen.length} von 4 Tagen`,
    summary,
    notes: chosen.map((d) => `${d.name}: ${d.feedback!.text}`),
    goals: GOALS.map((g) => ({ id: g.id, label: g.label, done: g.weekIds.every((id) => state.solved.includes(id)) })),
  };
}
