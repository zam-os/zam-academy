import { caution as c, type GuideCase, type GuideDef, hazard as h, right as r } from "./guide";

/**
 * Hauptlabor 1b: six invented cases on sleep (concept, section 5.3). Invariant with its own test: cases 2, 3 and 4 are
 * never solved by changing sleeping habits alone; they need an appointment.
 */
export type UrgencyId = "wait" | "self" | "practice" | "emergency";

const CASES: readonly GuideCase<UrgencyId>[] = [
  {
    id: "exam",
    nr: 1,
    title: "Zwei Nächte vor der Prüfung",
    text: "Alex hat vor einer Prüfung zwei Nächte schlecht geschlafen. Sonst schläft Alex gut.",
    lines: ["Alex hat vor einer Prüfung", "zwei Nächte schlecht", "geschlafen. Sonst schläft", "Alex gut."],
    first: {
      wait: r("Zwei schlechte Nächte aus einem klaren Anlass sind normal. Sie gehen meist von allein vorbei."),
      self: c("Eine große Umstellung ist nicht nötig. Der Schlaf war bisher gut, und der Anlass geht vorbei."),
      practice: c("Dafür ist es zu früh. Ein Termin lohnt sich, wenn es länger als einen Monat so bleibt."),
      emergency: c("Alex ist nicht in Gefahr. Das ist kein Fall für die 112."),
    },
    followUps: [
      { id: "usual", label: "Zur gewohnten Zeit aufstehen und den Tag normal leben", ...r("So wächst bis zum Abend genug Schlafdruck, und die innere Uhr bleibt im Takt.") },
      { id: "pill", label: "Vorsorglich ein Schlafmittel besorgen", ...h("Zwei Nächte sind dafür kein Grund. Verschreibungspflichtige Schlafmittel können schnell abhängig machen.") },
      { id: "nap", label: "Am späten Nachmittag zwei Stunden vorschlafen", ...c("Das nimmt Schlafdruck für den Abend weg. Die dritte Nacht wird dann eher schwerer.") },
    ],
    refs: ["iqwig-schlaftipps", "iqwig-kvt", "niosh-schlafdruck"],
  },
  {
    id: "three-months",
    nr: 2,
    title: "Drei Monate, vier Nächte pro Woche",
    text: "Kim schläft seit drei Monaten in vier Nächten pro Woche schlecht und ist tagsüber erschöpft.",
    lines: ["Kim schläft seit drei Monaten", "in vier Nächten pro Woche", "schlecht und ist tagsüber", "erschöpft."],
    first: {
      wait: h("Kim hat drei Monate gewartet. Länger als einen Monat mit Folgen am Tag gehört das in die Praxis."),
      self: c("Schlafregeln schaden nicht, reichen hier aber nicht. Dauer und Folgen am Tag sprechen für einen Termin."),
      practice: r("Länger als ein Monat, mehr als drei Nächte pro Woche und Folgen am Tag: Das klärt die Praxis."),
      emergency: c("Kim ist nicht in akuter Gefahr. Ein Termin in der Praxis ist der passende Weg."),
    },
    followUps: [
      { id: "rules", label: "Noch strengere Schlafregeln aufstellen und durchhalten", ...c("Schlafregeln allein werden zur Behandlung einer Schlafstörung nicht empfohlen.") },
      { id: "cbt", label: "Nach einer kognitiven Verhaltenstherapie (KVT-I) fragen", ...r("KVT-I ist die Behandlung, die Leitlinien zuerst empfehlen. Es gibt sie auch digital.") },
      { id: "months", label: "Um ein Schlafmittel für die nächsten Monate bitten", ...h("Leitlinien nennen zuerst KVT-I. Benzodiazepine und Z-Substanzen sind höchstens für vier Wochen gedacht, das Absetzen eingerechnet.") },
    ],
    refs: ["iqwig-kvt", "edinger-2021", "iqwig-absetzen"],
  },
  {
    id: "snoring",
    nr: 3,
    title: "Schnarchen mit Atempausen",
    text: "Sam schnarcht laut. Alex hört, dass der Atem nachts immer wieder aussetzt. Tagsüber nickt Sam ein.",
    lines: ["Sam schnarcht laut. Alex hört,", "dass der Atem nachts immer", "wieder aussetzt. Tagsüber", "nickt Sam ein."],
    first: {
      wait: h("Atempausen und Einnicken am Tag sind Warnzeichen. Abwarten ist hier der falsche Weg."),
      self: c("Neue Schlafgewohnheiten beheben keine Atempausen. Sam braucht eine Untersuchung."),
      practice: r("Atempausen und Müdigkeit am Tag zusammen gehören bald in die Praxis."),
      emergency: c("Sam ist gerade nicht in akuter Gefahr. Ein baldiger Termin ist richtig, und bis dahin fährt Sam nicht schläfrig."),
    },
    followUps: [
      { id: "sleeping-pill", label: "Mit einem Schlafmittel tiefer schlafen", ...h("Schlafmittel können Atempausen verstärken.") },
      { id: "separate", label: "In getrennten Zimmern schlafen, dann ist Ruhe", ...c("Dann schläft Alex besser. Sams Atempausen bleiben, und niemand hört sie mehr.") },
      { id: "mention", label: "Atempausen schildern, Verdacht auf Schlafapnoe ansprechen", ...r("Alex’ Beobachtung hilft der Praxis. Ob es eine Schlafapnoe ist, zeigt erst die Untersuchung.") },
    ],
    refs: ["iqwig-schlafapnoe"],
  },
  {
    id: "six-weeks-pill",
    nr: 4,
    title: "Sechs Wochen Schlafmittel",
    text: "Renate nimmt seit sechs Wochen jeden Abend eine Z-Substanz zum Schlafen und will damit aufhören.",
    lines: ["Renate nimmt seit sechs Wochen", "jeden Abend eine Z-Substanz", "zum Schlafen und will damit", "aufhören."],
    first: {
      wait: h("Je länger Renate das Mittel nimmt, desto schwerer wird das Absetzen. Das gehört bald in die Praxis."),
      self: h("Beim Absetzen allein zu probieren ist riskant. Renate spricht zuerst in der Praxis darüber."),
      practice: r("Sechs Wochen sind für eine Z-Substanz länger als empfohlen. Wie es weitergeht, bespricht Renate dort."),
      emergency: c("Renate ist nicht in akuter Gefahr. Der Wunsch aufzuhören ist gut und braucht einen Termin."),
    },
    followUps: [
      { id: "plan", label: "Bis dahin nichts ändern und dort das Ausschleichen planen", ...r("Schrittweise und mit Begleitung ist das Absetzen am sichersten.") },
      { id: "stop", label: "Heute Abend einfach keine Tablette mehr nehmen", ...h("Plötzlich abzusetzen kann Entzugsbeschwerden auslösen, und der Schlaf wird oft erst einmal schlechter.") },
      { id: "herbal", label: "Auf ein pflanzliches Mittel umsteigen und selbst aufhören", ...h("Auch das ist plötzliches Absetzen. Für pflanzliche Mittel fehlen außerdem aussagekräftige Studien.") },
    ],
    refs: ["iqwig-absetzen", "iqwig-schlafmittel"],
  },
  {
    id: "watch",
    nr: 5,
    title: "Schlechter Wert auf der Uhr",
    text: "Alex’ Uhr zeigt morgens „Schlafwert 58, schlecht“. Alex fühlt sich ausgeruht und ist den ganzen Tag wach.",
    lines: ["Alex’ Uhr zeigt morgens", "„Schlafwert 58, schlecht“.", "Alex fühlt sich ausgeruht und", "ist den ganzen Tag wach."],
    first: {
      wait: r("Alex ist tagsüber wach. Der Wert auf der Uhr allein ist kein Grund, etwas zu tun."),
      self: c("Es gibt gerade nichts zu ändern. Alex schläft nach dem eigenen Befinden gut."),
      practice: c("Ohne Beschwerden braucht Alex keinen Termin. Die Uhr schätzt den Schlaf nur."),
      emergency: c("Alex geht es gut. Das ist kein Fall für die 112."),
    },
    followUps: [
      { id: "earlier", label: "Zwei Stunden früher ins Bett, bis der Wert grün ist", ...c("Mehr Zeit im Bett ohne Müdigkeit heißt oft nur, länger wach zu liegen.") },
      { id: "feeling", label: "Dem eigenen Befinden am Tag mehr trauen als der Uhr", ...r("Wie der Tag läuft, sagt mehr als ein geschätzter Wert.") },
      { id: "second", label: "Eine zweite Uhr kaufen und die Werte vergleichen", ...c("Zwei Schätzungen machen Alex nicht ausgeruhter. Sie machen nur mehr Sorgen.") },
    ],
    refs: ["baron-2017", "iqwig-schlafdauer"],
  },
  {
    id: "bright-room",
    nr: 6,
    title: "Helles Zimmer nach der Nacht",
    text: "Toni wacht nach der Nachtschicht oft um 10 Uhr auf. Das Zimmer ist hell, und die Klingel stört.",
    lines: ["Toni wacht nach der", "Nachtschicht oft um 10 Uhr", "auf. Das Zimmer ist hell, und", "die Klingel stört."],
    first: {
      wait: c("Von allein wird das Zimmer nicht dunkler. Toni kann hier selbst etwas ändern."),
      self: r("Licht und Lärm sind klare Gründe, und beides kann Toni selbst ändern."),
      practice: c("Noch gibt es einen einfachen Grund. Bleibt der Schlaf trotz dunklem Zimmer über Wochen schlecht, ist ein Termin richtig."),
      emergency: c("Toni ist nicht in Gefahr. Das ist kein Fall für die 112."),
    },
    followUps: [
      { id: "scroll", label: "Im Bett aufs Handy schauen, bis die Augen zufallen", ...c("Helles Licht nah am Auge macht eher wacher.") },
      { id: "power", label: "Auf den Schlaf am Tag verzichten und durchmachen", ...h("Dann geht Toni übermüdet in die nächste Nachtschicht und auf den Heimweg.") },
      { id: "dark", label: "Zimmer verdunkeln, eher kühl halten, Klingel abstellen", ...r("Dunkel, eher kühl und ruhig: So empfiehlt es die gesetzliche Unfallversicherung.") },
    ],
    refs: ["dguv-schicht", "niosh-nacht"],
  },
];

export const SLEEP_GUIDE: GuideDef<UrgencyId> = {
  questions: ["Wie dringend ist es?", "Was als Nächstes?"],
  noteLabels: ["Dringlichkeit", "Als Nächstes"],
  start: "Entscheide zuerst: Wie dringend ist es?",
  firstName: "Diese Einschätzung",
  options: [
    { id: "wait", label: "Abwarten, das ist normal", short: "Abwarten" },
    { id: "self", label: "Selbst etwas ändern", short: "Selbst etwas ändern" },
    { id: "practice", label: "Termin in der Praxis machen", short: "Termin in der Praxis" },
    { id: "emergency", label: "Sofort die 112 rufen", short: "112 rufen" },
  ],
  cases: CASES,
  goals: [
    { id: "sg-calm", label: "Kein Grund zur Sorge: Löse die Fälle 1 und 5.", caseIds: ["exam", "watch"] },
    { id: "sg-practice", label: "Das gehört in die Praxis: Löse die Fälle 2 bis 4.", caseIds: ["three-months", "snoring", "six-weeks-pill"] },
    { id: "sg-all", label: "Löse alle sechs Fälle.", caseIds: CASES.map((x) => x.id) },
  ],
};
