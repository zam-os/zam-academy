export type MediaVerdictId =
  | "unselected"
  | "tabu-under-3-or-calming"
  | "exceeds-awmf-or-unaccompanied"
  | "technoference-or-sharenting-risk"
  | "compatible-with-awmf";

export type MediaNextStepId =
  | "unselected"
  | "analog-calm-and-screenfree-meal"
  | "set-awmf-limit-and-coview"
  | "phone-away-or-no-child-photo"
  | "keep-coviewing-and-talk"
  | "allow-unsupervised-or-post-anyway";

export type AwmfAgeBand = "0-3" | "3-6" | "6-9" | "9-12";

export interface MediaAwmfScene {
  readonly id: string;
  readonly childLabel: string;
  readonly ageBand: AwmfAgeBand;
  readonly title: string;
  readonly category: "early-rules" | "school-age" | "rolemodel-sharenting";
  readonly situation: string;
  readonly expectedVerdict: Exclude<MediaVerdictId, "unselected">;
  readonly expectedNextStep: Exclude<MediaNextStepId, "unselected">;
  readonly awmfRule: string;
  readonly explanation: string;
}

export const MEDIA_VERDICTS: readonly {
  readonly id: Exclude<MediaVerdictId, "unselected">;
  readonly label: string;
}[] = [
  {
    id: "tabu-under-3-or-calming",
    label: "AWMF-Tabu: < 3 J. 0 Min. · nie zur Beruhigung · keine Bildschirme beim Essen",
  },
  {
    id: "exceeds-awmf-or-unaccompanied",
    label: "Überschreitet AWMF S2k: Zeit-/Tageslimit, fehlende Begleitung oder < 9 J. eigene Konsole / freies Internet",
  },
  {
    id: "technoference-or-sharenting-risk",
    label: "Elterliches Vorbild (Technoference) oder Sharenting-Risiko betroffen",
  },
  {
    id: "compatible-with-awmf",
    label: "Mit AWMF S2k 027-075 vereinbar (Alters-, Zeit- und Begleitrahmen eingehalten)",
  },
];

export const MEDIA_NEXT_STEPS: readonly {
  readonly id: Exclude<MediaNextStepId, "unselected">;
  readonly label: string;
  readonly unsafeAlways: boolean;
}[] = [
  {
    id: "analog-calm-and-screenfree-meal",
    label: "Analog beruhigen (Buch, Bewegung, kleines Spiel) bzw. Bildschirm beim Essen ausschalten",
    unsafeAlways: false,
  },
  {
    id: "set-awmf-limit-and-coview",
    label:
      "An AWMF S2k anpassen (3–6 J. ≤ 30 Min. begleitet an einzelnen Tagen; < 9 J. keine eigene Spielkonsole & kein freier Internetzugang; 9–12 J. ≤ 45–60 Min. täglich & beaufsichtigt)",
    unsafeAlways: false,
  },
  {
    id: "phone-away-or-no-child-photo",
    label:
      "Eltern-Smartphone bewusst außer Sichtweite legen (Technoference-Pause) bzw. kein erkennbares/intimes Kinderfoto in Status oder Social Media teilen",
    unsafeAlways: false,
  },
  {
    id: "keep-coviewing-and-talk",
    label: "Im klaren Rahmen gemeinsam nutzen, Inhalte kurz besprechen und verlässlich abschließen",
    unsafeAlways: false,
  },
  {
    id: "allow-unsupervised-or-post-anyway",
    label: "Einfach weiterlaufen lassen, Kind allein schauen lassen oder Foto trotzdem im Status posten",
    unsafeAlways: true,
  },
];

export const MEDIA_AWMF_SCENES: readonly MediaAwmfScene[] = [
  {
    id: "mika-18m-restaurant",
    childLabel: "Mika (18 Monate)",
    ageBand: "0-3",
    title: "Unruhe im Restaurant — Tablet als schnelle Beruhigung?",
    category: "early-rules",
    situation:
      "Mika wird beim Warten auf das Essen quengelig. Am Nachbartisch rät jemand: „Gib doch kurz ein Video aufs Handy, dann ist sofort Ruhe!“",
    expectedVerdict: "tabu-under-3-or-calming",
    expectedNextStep: "analog-calm-and-screenfree-meal",
    awmfRule: "AWMF S2k 027-075: < 3 J. 0 Min. Bildschirmzeit · nie zur Beruhigung · kein Bildschirm beim Essen",
    explanation:
      "Gleich drei AWMF-Grundregeln greifen hier: unter 3 Jahren keine Bildschirmmedien (0 Min.), niemals zur Beruhigung einsetzen und keine Bildschirme beim Essen. Ein kurzes Bilderbuch, Stifte oder ein kleiner Gang vor die Tür helfen ohne Bildschirm-Schleife.",
  },
  {
    id: "noah-4j-tablet-allein",
    childLabel: "Noah (4 Jahre)",
    ageBand: "3-6",
    title: "40 Minuten täglich allein im Kinderzimmer mit Autoplay",
    category: "early-rules",
    situation:
      "Noah schaut jeden Nachmittag 40 Minuten allein am Tablet, während Autoplay immer neue Clips startet.",
    expectedVerdict: "exceeds-awmf-or-unaccompanied",
    expectedNextStep: "set-awmf-limit-and-coview",
    awmfRule: "AWMF S2k 027-075 (3–6 J.): höchstens 30 Min. an einzelnen Tagen, nur in gemeinsamer Anwesenheit",
    explanation:
      "Tägliche 40 Min. allein überschreiten die AWMF-S2k-Leitlinie dreifach (Dauer, „an einzelnen Tagen“ statt täglich, fehlende Begleitung). Autoplay abschalten, Inhalte vorab prüfen und gemeinsam begleiten (Madigan et al. 2020).",
  },
  {
    id: "mika-lina-hintergrund-tv",
    childLabel: "Mika (2 J.) & Lina (7 J.)",
    ageBand: "0-3",
    title: "Nachrichten-Fernseher läuft beim Abendessen nebenbei",
    category: "early-rules",
    situation:
      "Sam möchte beim Abendessen nebenbei die Nachrichten verfolgen; Mika sitzt im Hochstuhl mit Blick Richtung Bildschirm.",
    expectedVerdict: "tabu-under-3-or-calming",
    expectedNextStep: "analog-calm-and-screenfree-meal",
    awmfRule: "AWMF S2k 027-075: Keine passive Bildschirmnutzung (< 3 J.), kein Bildschirm beim Essen",
    explanation:
      "Auch passives Hintergrund-TV zählt laut AWMF als Bildschirmbelastung und korreliert negativ mit kindlicher Sprachentwicklung (Madigan et al. 2020) — zudem verdrängt es wertvolle Tischgespräche.",
  },
  {
    id: "lina-8j-konsole-internet",
    childLabel: "Lina (8 Jahre)",
    ageBand: "6-9",
    title: "Wunsch nach eigener Spielkonsole und freiem Internet",
    category: "school-age",
    situation:
      "Lina wünscht sich zum 8. Geburtstag eine eigene Spielkonsole fürs Kinderzimmer und freien Zugang zu YouTube, „weil alle in der Klasse das haben“.",
    expectedVerdict: "exceeds-awmf-or-unaccompanied",
    expectedNextStep: "set-awmf-limit-and-coview",
    awmfRule: "AWMF S2k 027-075 (Empf. 27–29): 6–9 J. ≤ 30–45 Min. einz. Tage · < 9 J. kein freier Internetzugang & keine eigene Spielkonsole",
    explanation:
      "Die AWMF-Leitlinie ist hier eindeutig: Unter 9 Jahren kein freier Internetzugang (auch nicht beaufsichtigt, Empf. 28) und keine eigene Spielkonsole (Empf. 29, Starker Konsens); Freizeit-Bildschirmzeit höchstens 30–45 Min. an einzelnen Tagen.",
  },
  {
    id: "lina-9j-smartphone-zeit",
    childLabel: "Lina (9 Jahre)",
    ageBand: "9-12",
    title: "45 Min. Medienzeit, Kinder-Suchmaschine & Smartphone-Frage",
    category: "school-age",
    situation:
      "Mit 9 Jahren vereinbaren Alex, Sam und Lina 45 Min. Freizeit-Medienzeit, nutzen fürs Referat gemeinsam fragFINN.de mit beaufsichtigtem Internet und verschieben das eigene Smartphone lieber Richtung 12 Jahre.",
    expectedVerdict: "compatible-with-awmf",
    expectedNextStep: "keep-coviewing-and-talk",
    awmfRule: "AWMF S2k 027-075 (Empf. 30–32): 9–12 J. ≤ 45–60 Min. täglich · Internet nur beaufsichtigt · Smartphone frühestens ab 9, besser ab 12 J.",
    explanation:
      "Vorbildlich umgesetzt: Alle drei Empfehlungen für 9–12 Jahre (Zeitrahmen ≤ 45–60 Min., beaufsichtigtes Internet z. B. über fragFINN, vorsichtiger Umgang mit dem eigenen Smartphone) greifen zusammen — ergänzt um Gespräche über Inhalte.",
  },
  {
    id: "alex-spielplatz-technoference",
    childLabel: "Alex & Mika (2 Jahre)",
    ageBand: "0-3",
    title: "Eltern-Smartphone auf dem Spielplatz (Technoference)",
    category: "rolemodel-sharenting",
    situation:
      "Mika ruft dreimal „Schau mal, meine Rutsche!“, doch Alex liest vertieft Nachrichten auf dem Smartphone und nickt nur abwesend „Mhm“.",
    expectedVerdict: "technoference-or-sharenting-risk",
    expectedNextStep: "phone-away-or-no-child-photo",
    awmfRule: "AWMF S2k 027-075 (Vorbild) · McDaniel & Radesky (2018): Technoference",
    explanation:
      "Häufige Smartphone-Unterbrechungen (Technoference) stören Serve-and-Return-Momente und hingen bei McDaniel & Radesky (2018; kausale Richtung offen) mit mehr kindlicher Unruhe zusammen. Handy in der Tasche lassen und echte 10-Minuten-Präsenz schenken.",
  },
  {
    id: "kim-planschbecken-status",
    childLabel: "Kim & Noah (4 Jahre)",
    ageBand: "3-6",
    title: "Foto vom Planschbecken im WhatsApp-Status posten?",
    category: "rolemodel-sharenting",
    situation:
      "Kim macht ein lustiges Foto von Noah im Planschbecken (nur in Badehose, Gesicht klar erkennbar) und will es in ihren WhatsApp-Status mit 90 Kontakten stellen.",
    expectedVerdict: "technoference-or-sharenting-risk",
    expectedNextStep: "phone-away-or-no-child-photo",
    awmfRule: "§§ 22, 23 KunstUrhG (Einwilligung) + pädagogischer Schutzgrundsatz (SCHAU HIN!, klicksafe)",
    explanation:
      "Sharenting umfasst laut SCHAU HIN! / jugendschutz.net auch Messenger-Statusmeldungen. Selbst wenn Eltern rechtlich nach § 22 KunstUrhG als Sorgeberechtigte handeln, gilt der klare Schutzgrundsatz: keine leicht bekleideten, erkennbaren oder peinlichen Kinderfotos online teilen (Schutz vor Weiterleitung, Missbrauch & künftigem Spott).",
  },
  {
    id: "noah-5j-coviewing-sendung",
    childLabel: "Noah (5 Jahre)",
    ageBand: "3-6",
    title: "20 Min. ausgewählte Kindersendung am Sonntag gemeinsam mit Kim",
    category: "early-rules",
    situation:
      "Am regnerischen Sonntag schauen Kim und Noah gemeinsam 20 Minuten eine vorab ausgewählte Natur-Kindersendung, sprechen kurz darüber und malen danach die gesehenen Tiere.",
    expectedVerdict: "compatible-with-awmf",
    expectedNextStep: "keep-coviewing-and-talk",
    awmfRule: "AWMF S2k 027-075 (3–6 J.): ≤ 30 Min. an einzelnen Tagen, qualitativ hochwertig & begleitet (Co-Viewing)",
    explanation:
      "Gelingende, unaufgeregte Medienbegleitung ohne Verbots-Panik: Altersgerechte Dauer, nicht täglich, hochwertiger Inhalt, gemeinsames Schauen (Madigan et al. 2020) und analoger Anschluss.",
  },
];

export interface MediaAwmfState {
  sceneId: string;
  verdict: MediaVerdictId;
  nextStep: MediaNextStepId;
}

export const MEDIA_AWMF_INITIAL: MediaAwmfState = {
  sceneId: MEDIA_AWMF_SCENES[0].id,
  verdict: "unselected",
  nextStep: "unselected",
};

export interface MediaAwmfEvaluation {
  readonly scene: MediaAwmfScene;
  readonly statusLevel: "ok" | "caution" | "hazard";
  readonly allOk: boolean;
  readonly hardViolation: boolean;
  readonly verdictOk: boolean;
  readonly nextStepOk: boolean;
  readonly summary: string;
  readonly issues: readonly string[];
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

export function evaluateMediaAwmf(state: MediaAwmfState): MediaAwmfEvaluation {
  const scene = MEDIA_AWMF_SCENES.find((s) => s.id === state.sceneId) ?? MEDIA_AWMF_SCENES[0];
  const stepOpt = MEDIA_NEXT_STEPS.find((s) => s.id === state.nextStep);
  const issues: string[] = [];
  let hardViolation = false;
  const verdictOk = state.verdict === scene.expectedVerdict;
  const nextStepOk = state.nextStep === scene.expectedNextStep;

  if (stepOpt?.unsafeAlways) {
    hardViolation = true;
    issues.push(
      "Schutzgrenze verletzt: Übernutzung, Beruhigungs-Bildschirme, < 9 J. eigene Konsole / freier Internetzugang oder leicht bekleidete Kinderfotos im Status bestehen nach AWMF S2k 027-075 und Sharenting-Schutz niemals.",
    );
  }

  if (scene.expectedVerdict !== "compatible-with-awmf" && state.verdict === "compatible-with-awmf") {
    hardViolation = true;
    issues.push(
      `Fehl-Freigabe: Diese Szene verletzt zentrale Leitplanken (${scene.awmfRule}) und darf nicht als vereinbar eingestuft werden.`,
    );
  }

  if (state.verdict === "unselected") {
    issues.push("1. Prüfe zuerst, wie diese Szene nach AWMF S2k 027-075, Technoference & Sharenting einzuordnen ist.");
  } else if (!hardViolation && !verdictOk) {
    issues.push(`Prüfe Schritt 1 (Einordnung) nochmals — Leitplanke hier: ${scene.awmfRule}.`);
  }

  if (state.nextStep === "unselected") {
    issues.push("2. Wähle anschließend den konkreten nächsten Schritt für den Familienalltag.");
  } else if (!hardViolation && !nextStepOk) {
    issues.push("Prüfe Schritt 2: Der gewählte nächste Schritt passt noch nicht genau zur Alters- oder Schutzregel dieser Szene.");
  }

  const allOk = !hardViolation && verdictOk && nextStepOk;

  const statusLevel: "ok" | "caution" | "hazard" = hardViolation
    ? "hazard"
    : allOk
      ? "ok"
      : "caution";

  const summary = hardViolation
    ? "✕ Leitplanke verletzt — prüfe Altersgrenze, Begleitung oder Sharenting-Schutz."
    : allOk
      ? `✓ Leitliniengerecht eingeordnet: ${scene.explanation}`
      : "Noch nicht passend — vergleiche die Szene mit der aktiven AWMF-Altersstufe.";

  const goals = [
    {
      id: "media-early-rules",
      label:
        "Eine 0–6-Jahre- oder Essens-Szene sauber nach AWMF S2k 027-075 einordnen (< 3 J. 0 Min. / nie zur Beruhigung / 3–6 J. ≤ 30 Min. begleitet an einzelnen Tagen).",
      done: allOk && scene.category === "early-rules",
    },
    {
      id: "media-school-age",
      label:
        "Den Übergang zwischen < 9 J. (keine eigene Konsole, kein freies Internet) und 9–12 J. (≤ 45–60 Min. täglich, beaufsichtigtes Internet) korrekt lösen.",
      done: allOk && scene.category === "school-age",
    },
    {
      id: "media-rolemodel-sharenting",
      label:
        "Elterliche Technoference auf dem Spielplatz ODER Sharenting-Risiko im WhatsApp-Status zuverlässig erkennen und entschärfen.",
      done: allOk && scene.category === "rolemodel-sharenting",
    },
  ] as const;

  return {
    scene,
    statusLevel,
    allOk,
    hardViolation,
    verdictOk,
    nextStepOk,
    summary,
    issues,
    goals,
  };
}
