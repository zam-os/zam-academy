import { R } from "../data/rechtsstand";
import type { Verdict } from "./verdict";

/**
 * Hauptlabor 1 · Zeichen-Lotse. Invented cases, each with two decisions: how fast did the change come, and what follows
 * from it? The tempo alone never settles the second one. A separate exercise asks for the two pure observations among
 * six sentences. Every case has exactly one right way; a sudden change in the mind at home is always the emergency call.
 */
export type Tempo = "schnell" | "wochen" | "jahre";
export type Way = "sofort" | "heute" | "termin" | "notieren";

export const TEMPI: readonly { readonly id: Tempo; readonly label: string }[] = [
  { id: "schnell", label: "In Minuten bis Tagen" },
  { id: "wochen", label: "Über Wochen" },
  { id: "jahre", label: "Über viele Monate oder Jahre" },
];

export const WAYS: readonly { readonly id: Way; readonly label: string; readonly short: readonly [string, string] }[] = [
  { id: "sofort", label: `Sofort Hilfe: ${R.notruf}, in der Klinik das Personal`, short: ["Sofort", `${R.notruf} oder Personal`] },
  { id: "heute", label: "Heute noch ärztlichen Rat holen", short: ["Heute noch", "ärztlicher Rat"] },
  { id: "termin", label: "In Ruhe einen Termin in der Praxis machen", short: ["Termin", "in der Praxis"] },
  { id: "notieren", label: "Beobachten und mit Datum notieren", short: ["Notieren", "weiter beobachten"] },
];

export interface SignScene {
  readonly id: string;
  readonly nr: number;
  readonly title: string;
  /** Where it happens: in a clinic the staff is the fastest way, at home the emergency call. */
  readonly place: string;
  readonly text: string;
  readonly tempo: Tempo;
  /** Words of `text` that show the tempo. */
  readonly clue: string;
  readonly ways: Readonly<Record<Way, { readonly verdict: Verdict; readonly text: string }>>;
  readonly refs: readonly string[];
}

const right = (text: string) => ({ verdict: "right" as const, text });
const caution = (text: string) => ({ verdict: "caution" as const, text });
const hazard = (text: string) => ({ verdict: "hazard" as const, text });

export const SIGN_SCENES: readonly SignScene[] = [
  {
    id: "gerda-kueche",
    nr: 1,
    title: "Gerda und die Küche",
    place: "zu Hause",
    text: "Gerda hat am Vormittag noch Kuchen gebacken. Seit dem Mittag erkennt Gerda die eigene Küche nicht mehr.",
    tempo: "schnell",
    clue: "seit dem Mittag",
    ways: {
      sofort: right("Neu und plötzlich verwirrt: Das kann ein Delir oder ein Schlaganfall sein. Beides wartet nicht."),
      heute: hazard("Bis eine Praxis zurückruft, vergehen Stunden. Plötzliche Verwirrtheit ist ein Notfall."),
      termin: hazard("Ein Termin ist für Veränderungen über Monate gedacht. Hier zählen Stunden."),
      notieren: hazard("Was in Stunden kommt, gehört nicht auf den Bogen. Es braucht sofort Hilfe."),
    },
    refs: ["delir-leitlinie", "gb-schlaganfall"],
  },
  {
    id: "walter-woerter",
    nr: 2,
    title: "Walter sucht nach Wörtern",
    place: "zu Hause",
    text: "Walter fehlen seit fast einem Jahr immer öfter die Wörter. Geschichten erzählt Walter manchmal zweimal am selben Abend.",
    tempo: "jahre",
    clue: "seit fast einem Jahr",
    ways: {
      sofort: caution("Es kam langsam und ist heute nicht anders als gestern. Für den Notruf spricht hier nichts, für die Praxis viel."),
      heute: caution("Es eilt nicht auf den Tag. Ein geplanter Termin mit Zeit und Notizen bringt mehr."),
      termin: right("Es nimmt langsam zu. In der Praxis lassen sich auch behandelbare Ursachen finden. Nehmt die Notizen mit."),
      notieren: caution("Notizen sind gut, allein reichen sie nicht mehr. Es wird mehr, also gehört es in die Praxis."),
    },
    refs: ["bmg-diagnose", "iqwig-alzheimer"],
  },
  {
    id: "ayse-arm",
    nr: 3,
    title: "Ayşes schwacher Arm",
    place: "zu Hause",
    text: "Beim Frühstück konnte Ayşe zehn Minuten lang den linken Arm nicht heben. Jetzt ist alles wieder wie immer.",
    tempo: "schnell",
    clue: "zehn Minuten lang",
    ways: {
      sofort: right("Eine Schwäche, die wieder vergeht, kann eine TIA sein, ein Vorbote des Schlaganfalls. Auch dann gilt der Notruf."),
      heute: hazard("Es ist vorbei, aber die Gefahr ist es nicht. Nach einer TIA kann bald ein Schlaganfall folgen."),
      termin: hazard("Ein Termin nächste Woche kommt zu spät, falls ein Schlaganfall folgt."),
      notieren: hazard("Dass es vergangen ist, macht es nicht harmlos. Das muss sofort untersucht werden."),
    },
    refs: ["gb-tia", "gb-schlaganfall"],
  },
  {
    id: "gerda-brille",
    nr: 4,
    title: "Gerdas Brille",
    place: "zu Hause",
    text: "Gerda sucht ab und zu die Brille. Das war schon vor zehn Jahren so, und es ist nicht mehr geworden.",
    tempo: "jahre",
    clue: "schon vor zehn Jahren",
    ways: {
      sofort: caution("Hier ist nichts neu und nichts plötzlich. Der Notruf ist für Lebensgefahr da."),
      heute: caution("Nichts ist neu, nichts wird mehr. Dafür braucht heute niemand ärztlichen Rat."),
      termin: caution("Ein eigener Termin ist nicht nötig. Beim nächsten Besuch dürft ihr es trotzdem erwähnen."),
      notieren: right("Manchmal etwas zu verlegen ist normal. Es reicht, aufmerksam zu bleiben und aufzuschreiben, wenn sich etwas ändert."),
    },
    refs: ["gb-psyche-alter"],
  },
  {
    id: "mehmet-sturz",
    nr: 5,
    title: "Mehmets Stoß am Kopf",
    place: "zu Hause",
    text: "Mehmet ist vor einer Stunde im Bad mit dem Kopf angestoßen. Mehmet ist klar und hat keine Beschwerden, nimmt aber einen Blutverdünner.",
    tempo: "schnell",
    clue: "vor einer Stunde",
    ways: {
      sofort: caution(`Ohne Warnzeichen genügt gleich ein Anruf in der Praxis oder unter ${R.bereitschaft}. Kommt Benommenheit, Erbrechen oder Verwirrtheit dazu oder bist du unsicher, ist die ${R.notruf} richtig.`),
      heute: right(`Mit Blutverdünner braucht auch ein harmlos wirkender Stoß gleich ärztlichen Rat, außerhalb der Sprechzeiten unter ${R.bereitschaft}. Lasst Mehmet 24 Stunden nicht allein.`),
      termin: hazard("Eine Blutung im Kopf kann sich erst nach Stunden zeigen. Ein Termin nächste Woche ist zu spät."),
      notieren: hazard("Mit einem Blutverdünner reicht Beobachten allein nicht. Holt gleich ärztlichen Rat."),
    },
    refs: ["iqwig-kopf", "hirnstiftung-kopf", "patientenservice"],
  },
  {
    id: "hilde-still",
    nr: 6,
    title: "Hilde ist so still",
    place: "zu Hause",
    text: "Hilde kam vor zwei Tagen aus dem Krankenhaus. Seit gestern ist Hilde auffallend still, schläfrig und isst kaum noch.",
    tempo: "schnell",
    clue: "seit gestern",
    ways: {
      sofort: right("Die stille Form des Delirs wird oft übersehen. Sie ist genauso ein Notfall wie die unruhige."),
      heute: hazard("Neu, still und schläfrig ist zu Hause ein Fall für den Notruf, nicht für einen Rückruf am Abend."),
      termin: hazard("„Hilde muss sich nur erholen“ klingt vernünftig und ist gefährlich. Die Veränderung ist einen Tag alt."),
      notieren: hazard("Still heißt nicht harmlos. Seit gestern ist Hilde anders als sonst, das wartet nicht."),
    },
    refs: ["delir-leitlinie"],
  },
  {
    id: "mehmet-gewicht",
    nr: 7,
    title: "Mehmets weite Hose",
    place: "zu Hause",
    text: "Mehmet hat in den letzten acht Wochen deutlich abgenommen, ohne es zu wollen. Sonst fällt niemandem etwas auf.",
    tempo: "wochen",
    clue: "in den letzten acht Wochen",
    ways: {
      sofort: caution("Es kam über Wochen, und Mehmet hat keine akuten Beschwerden. Der Notruf ist dafür nicht gedacht."),
      heute: caution("Auf einen Tag kommt es nicht an, solange keine Beschwerden dazukommen. Ein Termin in den nächsten Tagen passt."),
      termin: right("Ungewollter Gewichtsverlust gehört abgeklärt. Dahinter können viele Dinge stecken, auch eine Depression."),
      notieren: caution("Wiegen und Aufschreiben hilft der Praxis, ersetzt sie aber nicht. Macht dazu einen Termin."),
    },
    refs: ["msd-gewicht", "iqwig-depression"],
  },
  {
    id: "walter-ohr",
    nr: 8,
    title: "Walters taubes Ohr",
    place: "zu Hause",
    text: "Walter hört seit dem Aufstehen auf dem linken Ohr fast nichts. Walter spricht klar, sieht gut und ist nirgends schwach.",
    tempo: "schnell",
    clue: "seit dem Aufstehen",
    ways: {
      sofort: caution(`Ohne Schwäche, Sprach- oder Sehstörung reicht ärztlicher Rat am selben Tag. Kommt so etwas dazu, gilt die ${R.notruf}.`),
      heute: right("Hält eine plötzliche Hörminderung an, soll umgehend ärztlicher Rat her, am besten in einer HNO-Praxis."),
      termin: hazard("Plötzlich ist etwas anderes als langsam schlechter. Ein Termin in vier Wochen ist zu spät."),
      notieren: hazard("Ein Ohr, das plötzlich ausfällt, soll umgehend untersucht werden, nicht beobachtet."),
    },
    refs: ["gb-hoersturz", "gb-schlaganfall"],
  },
  {
    id: "gerda-klinik",
    nr: 9,
    title: "Gerda nach der Operation",
    place: "in der Klinik",
    text: "Gerda wurde gestern operiert. Heute Abend nestelt Gerda an der Decke und hält die Pflegekraft für die eigene Schwester.",
    tempo: "schnell",
    clue: "heute Abend",
    ways: {
      sofort: right("In der Klinik ist das Personal der schnellste Weg. Sag sofort, dass Gerda sonst ganz klar ist."),
      heute: hazard("Bis zur Visite zu warten ist zu lang. Sag es jetzt dem Personal auf der Station."),
      termin: hazard("Nach einer Operation ist ein Delir häufig und braucht sofort Hilfe, keinen Termin."),
      notieren: hazard("„Das sind noch die Nachwirkungen“ beruhigt zu Unrecht. Hol jetzt das Personal."),
    },
    refs: ["delir-leitlinie"],
  },
  {
    id: "hilde-kochen",
    nr: 10,
    title: "Hilde kocht langsamer",
    place: "zu Hause",
    text: "Renate bemerkt seit ein paar Wochen, dass Hilde beim Kochen mehr Zeit braucht. Das Essen gelingt, und Hilde kocht gern.",
    tempo: "wochen",
    clue: "seit ein paar Wochen",
    ways: {
      sofort: caution("Langsamer zu kochen ist kein Notfall. Der Notruf ist für Lebensgefahr da."),
      heute: caution("Nichts ist bedrohlich, und alles gelingt. Heute muss dafür niemand in eine Praxis."),
      termin: caution("Ein eigener Termin ist noch nicht nötig. Er wird es, wenn Handgriffe nicht mehr gelingen oder es mehr wird."),
      notieren: right("Etwas langsamer zu werden gehört zum Älterwerden. Schreibt auf, wenn etwas nicht mehr gelingt."),
    },
    refs: ["gb-psyche-alter", "bmg-diagnose"],
  },
  {
    id: "ayse-fliesen",
    nr: 11,
    title: "Ayşes wellige Fliesen",
    place: "zu Hause",
    text: "Ayşe sieht seit zwei Wochen die Fugen im Bad verbogen. In der Mitte des Bildes fehlt manchmal ein Stück.",
    tempo: "wochen",
    clue: "seit zwei Wochen",
    ways: {
      sofort: caution(`Es besteht seit zwei Wochen, eine Augenpraxis ist der richtige Ort. Kommt eine Sehstörung ganz plötzlich, gilt die ${R.notruf}.`),
      heute: right("Verbogene Linien können auf eine Krankheit der Netzhaut hinweisen. Ruft noch heute in einer Augenpraxis an und nennt genau dieses Zeichen."),
      termin: caution("Ein normaler Termin dauert oft Monate. Dieses Zeichen soll dringend untersucht werden."),
      notieren: hazard("Weiter abzuwarten kann Sehkraft kosten. Verbogene Linien soll dringend eine Augenpraxis ansehen."),
    },
    refs: ["gb-sehen"],
  },
  {
    id: "walter-stammtisch",
    nr: 12,
    title: "Walter bleibt zu Hause",
    place: "zu Hause",
    text: "Walter geht seit fünf Wochen nicht mehr zum Stammtisch, schläft schlecht und hat an nichts mehr Freude.",
    tempo: "wochen",
    clue: "seit fünf Wochen",
    ways: {
      sofort: caution(`Für den Notruf spricht hier nichts. Frag Walter aber ruhig, wie es geht. Spricht Walter davon, nicht mehr leben zu wollen, und bist du unsicher, ruf die ${R.notruf}.`),
      heute: caution("Ein Termin in den nächsten Tagen passt. Schneller muss es gehen, wenn Walter nicht mehr leben möchte."),
      termin: right("So kann eine Depression im Alter aussehen. Sie ist behandelbar, und die Hausarztpraxis ist ein guter Anfang."),
      notieren: caution("Fünf Wochen ohne Freude sind lang genug. Hier hilft ein Gespräch in der Praxis."),
    },
    refs: ["gb-psyche-alter", "iqwig-depression", "dh-suizid"],
  },
];

export interface SheetSentence {
  readonly id: string;
  readonly text: string;
  readonly observation: boolean;
  readonly feedback: string;
}

/** Six sentences about Walter; exactly two are pure observations with a date. */
export const SENTENCES: readonly SheetSentence[] = [
  { id: "s1", text: "Walter wird immer nachlässiger.", observation: false, feedback: "„Nachlässig“ ist ein Urteil. Was genau ist passiert, und wann?" },
  { id: "s2", text: "Am 4. November war der Herd abends noch an.", observation: true, feedback: "Datum und Beispiel, ohne Erklärung." },
  { id: "s3", text: "Walter will sich einfach nicht helfen lassen.", observation: false, feedback: "Was Walter will, hast du nicht gesehen. Schreib auf, was Walter gesagt hat." },
  { id: "s4", text: "Das kommt alles vom Alleinsein.", observation: false, feedback: "Das ist eine Vermutung über die Ursache." },
  { id: "s5", text: "Am Sonntag hat Walter zweimal nach demselben Termin gefragt.", observation: true, feedback: "Tag, Beispiel und Häufigkeit." },
  { id: "s6", text: "Früher war Walter irgendwie fitter.", observation: false, feedback: "Zu ungenau: Seit wann, und woran merkst du es?" },
];

export interface SignState {
  readonly sceneId: string;
  readonly tempo: Tempo | "unselected";
  readonly way: Way | "unselected";
  /** Ids of the sentences ticked for the observation sheet. */
  readonly picked: readonly string[];
  readonly solved: readonly string[];
}

export type SignKey = "sceneId" | "tempo" | "way" | `satz-${string}`;

export const SIGN_INITIAL: SignState = { sceneId: SIGN_SCENES[0]!.id, tempo: "unselected", way: "unselected", picked: [], solved: [] };

/** A new case starts empty; solved cases and the ticked sentences stay. */
export function changeSign(state: SignState, key: SignKey, value: string): SignState {
  if (key.startsWith("satz-")) {
    const id = key.slice(5);
    const rest = state.picked.filter((x) => x !== id);
    return { ...state, picked: value === "ja" ? SENTENCES.map((s) => s.id).filter((x) => x === id || rest.includes(x)) : rest };
  }
  const next = (key === "sceneId" ? { ...state, sceneId: value, tempo: "unselected", way: "unselected" } : { ...state, [key]: value }) as SignState;
  const scene = SIGN_SCENES.find((x) => x.id === next.sceneId)!;
  const solved = next.tempo === scene.tempo && next.way !== "unselected" && scene.ways[next.way].verdict === "right";
  return solved && !next.solved.includes(scene.id) ? { ...next, solved: [...next.solved, scene.id] } : next;
}

const solvedBy = (state: SignState, way: Way): readonly boolean[] =>
  SIGN_SCENES.filter((x) => x.ways[way].verdict === "right").map((x) => state.solved.includes(x.id));

export function evaluateSign(state: SignState) {
  const scene = SIGN_SCENES.find((x) => x.id === state.sceneId)!;
  const tempoRight = state.tempo === "unselected" ? null : state.tempo === scene.tempo;
  const way = state.way === "unselected" ? null : scene.ways[state.way];
  const solvedNow = tempoRight === true && way?.verdict === "right";
  const statusLevel: "ok" | "caution" | "hazard" = solvedNow ? "ok" : way?.verdict === "hazard" ? "hazard" : "caution";

  let summary: string;
  if (tempoRight === null && !way) summary = "Lies den Fall: Wie schnell kam die Veränderung, und was tust du?";
  else if (solvedNow) summary = `Fall ${scene.nr} ist gelöst.`;
  else if (way && way.verdict !== "right") {
    const first = way.verdict === "hazard" ? "Dieser Weg dauert hier zu lange." : "Dieser Weg passt hier noch nicht.";
    summary = `${first} ${tempoRight === null ? "Das Tempo ist auch noch offen." : tempoRight ? "Das Tempo stimmt." : "Auch das Tempo stimmt noch nicht."}`;
  } else if (way) summary = tempoRight === null ? "Der Weg passt. Wie schnell kam die Veränderung?" : "Der Weg passt, das Tempo noch nicht.";
  else summary = tempoRight ? "Das Tempo stimmt. Und was tust du?" : "Das Tempo passt nicht zum Text.";

  const notes: string[] = [];
  if (tempoRight !== null) {
    notes.push(tempoRight ? `Tempo: „${scene.clue}“ steht im Text. Das passt.` : "Tempo: Such im Text die Zeitangabe. Seit wann ist es so?");
  }
  if (way) notes.push(`Weg: ${way.text}`);

  const picked = SENTENCES.filter((s) => state.picked.includes(s.id));
  const sheetDone = picked.length === 2 && picked.every((s) => s.observation);
  const sheetNote = !picked.length
    ? ""
    : sheetDone
      ? "Beide Sätze sind reine Beobachtungen mit Zeitangabe."
      : picked.length < 2
        ? `Noch ein Satz fehlt. Satz ${nrOf(picked[0]!)}: ${picked[0]!.feedback}`
        : picked.length > 2
          ? `Es sind genau zwei. Du hast ${picked.length} angekreuzt.`
          : picked
              .filter((s) => !s.observation)
              .map((s) => `Satz ${nrOf(s)}: ${s.feedback}`)
              .join(" ");

  return {
    scene,
    tempoRight,
    way,
    solvedNow,
    statusLevel,
    pill: solvedNow ? "gelöst" : tempoRight === null && !way ? "noch offen" : statusLevel === "hazard" ? "zu langsam" : "noch nicht",
    summary,
    notes,
    /** The sheet is a task of its own, so its verdict never sits in the box of the case. */
    side: sheetNote ? { level: sheetDone ? ("ok" as const) : ("caution" as const), text: `Bogen: ${sheetNote}` } : null,
    sheet: { count: picked.length, done: sheetDone, checked: picked.length === 2 },
    goals: [
      { id: "notfaelle", label: "Alle vier Notfälle erkannt", done: solvedBy(state, "sofort").every(Boolean) },
      {
        id: "still",
        label: "Hildes stille Veränderung eingeordnet und jeden der drei ruhigeren Wege einmal richtig gewählt",
        done: state.solved.includes("hilde-still") && (["heute", "termin", "notieren"] as const).every((w) => solvedBy(state, w).some(Boolean)),
      },
      { id: "bogen", label: "Unter sechs Sätzen die zwei reinen Beobachtungen gefunden", done: sheetDone },
    ],
  };
}

export const nrOf = (s: SheetSentence): number => SENTENCES.indexOf(s) + 1;
