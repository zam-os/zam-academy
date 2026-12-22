export type DevWindow = "0-1" | "1-3" | "3-6" | "6-10";

export type CoreNeedId =
  | "unselected"
  | "sicherheit-naehe"
  | "co-regulation"
  | "bewegung-wechsel"
  | "soziale-uebung";

export type ParentResponseId =
  | "unselected"
  | "begleiten-abholen"
  | "ruhe-grenze"
  | "kurze-pause-analog"
  | "begleiten-abwechseln"
  | "strenge-strafe"
  | "bildschirm-beruhigung";

export interface DevScene {
  readonly id: string;
  readonly childLabel: string;
  readonly window: DevWindow;
  readonly windowLabel: string;
  readonly title: string;
  readonly situation: string;
  readonly commonMisconception: string;
  readonly developmentalReality: string;
  readonly expectedNeed: Exclude<CoreNeedId, "unselected">;
  readonly expectedResponse: Exclude<
    ParentResponseId,
    "unselected" | "strenge-strafe" | "bildschirm-beruhigung"
  >;
  /** Qualitative developmental maturity orientation (0–100, never a personal child score). */
  readonly efOrientation: {
    readonly impulseControl: number;
    readonly waiting: number;
    readonly perspectiveTaking: number;
    readonly planning: number;
  };
  readonly screenPressure: boolean;
  readonly screenAnchor?: string;
}

export interface DevCompassState {
  sceneId: string;
  chosenNeed: CoreNeedId;
  chosenResponse: ParentResponseId;
  showRealityCheck: boolean;
}

export interface DevCompassEvaluation {
  readonly scene: DevScene;
  readonly needCorrect: boolean;
  readonly responseCorrect: boolean;
  readonly unsafeChoice: boolean;
  readonly allOk: boolean;
  readonly issues: readonly string[];
  readonly summary: string;
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

export const CORE_NEEDS: readonly { readonly id: Exclude<CoreNeedId, "unselected">; readonly label: string }[] = [
  { id: "sicherheit-naehe", label: "Sichere Basis, Nähe & Ernstnehmen" },
  { id: "co-regulation", label: "Emotionale Co-Regulation & klare Führung" },
  { id: "bewegung-wechsel", label: "Bewegung, kurze Pause & analoger Wechsel" },
  { id: "soziale-uebung", label: "Begleitetes soziales Üben & Mitbestimmung" },
];

export const PARENT_RESPONSES: readonly {
  readonly id: Exclude<ParentResponseId, "unselected">;
  readonly label: string;
  readonly isUnsafe?: boolean;
}[] = [
  {
    id: "begleiten-abholen",
    label: "Nähe halten, Gefühl ernst nehmen und im Tempo des Kindes begleiten",
  },
  {
    id: "ruhe-grenze",
    label: "Ruhig bleiben, Gefühl benennen und klare Grenze ohne Schimpfen halten",
  },
  {
    id: "kurze-pause-analog",
    label: "Kurze analoge Bewegungspause oder Aufgaben-Etappe anbieten (ohne Bildschirm)",
  },
  {
    id: "begleiten-abwechseln",
    label: "Fair moderieren, Alternativen/Abwechseln üben oder geschützten Rahmen verabreden",
  },
  {
    id: "strenge-strafe",
    label: "Schimpfen, drohen oder beschämen, damit das Kind sofort gehorcht",
    isUnsafe: true,
  },
  {
    id: "bildschirm-beruhigung",
    label: "Smartphone oder Video reichen, damit sofort Ruhe einkehrt",
    isUnsafe: true,
  },
];

export const DEV_SCENES: readonly DevScene[] = [
  {
    id: "mika-8m-fremdeln",
    childLabel: "Mika (8 Monate)",
    window: "0-1",
    windowLabel: "Säugling (0–1 J.)",
    title: "Plötzliches Fremdeln beim vertrauten Nachbarn",
    situation:
      "Mika (8 Monate) hat letzte Woche noch gelacht, klammert sich heute aber weinend an Alex, sobald der Nachbar die Hand ausstreckt.",
    commonMisconception:
      "„Das Baby wird verwöhnt oder unhöflich — es muss lernen, sofort auf fremde Arme zu gehen.“",
    developmentalReality:
      "Ab etwa 6–9 Monaten erkennt das Gehirn Bezugspersonen viel genauer und unterscheidet vertraut von fremd. Fremdeln ist ein Zeichen gesunder Bindungsentwicklung, kein Trotz.",
    expectedNeed: "sicherheit-naehe",
    expectedResponse: "begleiten-abholen",
    efOrientation: { impulseControl: 10, waiting: 10, perspectiveTaking: 10, planning: 5 },
    screenPressure: false,
  },
  {
    id: "mika-20m-becher",
    childLabel: "Mika (20 Monate)",
    window: "1-3",
    windowLabel: "Kleinkind (1–3 J.)",
    title: "Tränenausbruch wegen der falschen Becherfarbe",
    situation:
      "Nach einem langen Tag reicht Sam Mika (20 Monate) den grünen statt des blauen Bechers. Mika wirft sich heulend auf den Küchenboden.",
    commonMisconception:
      "„Das Kind macht das mit voller Absicht, um mich zu provozieren und seinen Willen durchzusetzen.“",
    developmentalReality:
      "Mit unter zwei Jahren stecken präfrontale Impuls- und Emotionsbremsen noch ganz am Anfang (Diamond 2013). Müdigkeit plus ein geplatztes inneres Bild überfluten das Nervensystem sofort.",
    expectedNeed: "co-regulation",
    expectedResponse: "ruhe-grenze",
    efOrientation: { impulseControl: 20, waiting: 15, perspectiveTaking: 15, planning: 15 },
    screenPressure: false,
  },
  {
    id: "mika-2j-restaurant",
    childLabel: "Mika (2 Jahre)",
    window: "1-3",
    windowLabel: "Kleinkind (1–3 J.)",
    title: "Unruhe am Restauranttisch & Smartphone-Versuchung",
    situation:
      "Nach 15 Minuten Warten aufs Essen klettert Mika (2 Jahre) unruhig vom Stuhl. Am Nachbartisch schaut ein gleichaltriges Kind lautlos Videos auf dem Handy.",
    commonMisconception:
      "„Ein kurzes Video macht das Kind ruhig — sonst stören wir das ganze Lokal.“",
    developmentalReality:
      "Kleinkinder können selten länger als wenige Minuten stillsitzen. Laut AWMF-S2k-Leitlinie 027-075 (gültig bis Juli 2028) gilt unter 3 Jahren: 0 Min. Bildschirmzeit und niemals Bildschirme zur Beruhigung.",
    expectedNeed: "bewegung-wechsel",
    expectedResponse: "kurze-pause-analog",
    efOrientation: { impulseControl: 22, waiting: 18, perspectiveTaking: 18, planning: 15 },
    screenPressure: true,
    screenAnchor:
      "AWMF S2k 027-075 (gültig bis Juli 2028): Unter 3 Jahren 0 Min. Bildschirmzeit — keine Beruhigung per Smartphone oder Tablet.",
  },
  {
    id: "noah-3j-teilen",
    childLabel: "Noah (3 Jahre)",
    window: "3-6",
    windowLabel: "Kita-Alter (3–6 J.)",
    title: "Schaufel weggenommen trotz „Wir teilen!“",
    situation:
      "Auf dem Spielplatz nimmt Noah (3 Jahre) einem anderen Kind sofort die gelbe Schaufel aus der Hand, obwohl Kim eben erst erklärt hat, wie Teilen funktioniert.",
    commonMisconception:
      "„Mit drei Jahren müsste er doch wissen, dass man teilt — er ist einfach egoistisch.“",
    developmentalReality:
      "Mit drei Jahren beginnt die Perspektivübernahme erst zu wachsen. Zwischen „Ich kenne die Regel“ und „Ich bremse meinen Impuls im Moment“ liegen noch Jahre Übung mit ruhiger Begleitung.",
    expectedNeed: "soziale-uebung",
    expectedResponse: "begleiten-abwechseln",
    efOrientation: { impulseControl: 38, waiting: 35, perspectiveTaking: 35, planning: 30 },
    screenPressure: false,
  },
  {
    id: "noah-5j-dunkelheit",
    childLabel: "Noah (5 Jahre)",
    window: "3-6",
    windowLabel: "Kita-Alter (3–6 J.)",
    title: "Plötzliche Angst im dunklen Flur",
    situation:
      "Tagsüber klettert Noah (5 Jahre) mutig aufs höchste Gerüst, abends traut er sich nach einer Drachengeschichte aber nicht allein in den dunklen Flur.",
    commonMisconception:
      "„Er stellt sich nur an, um das Schlafengehen hinauszuzögern.“",
    developmentalReality:
      "Im Kita-Alter ist die Vorstellungskraft riesig, während die Trennung von Fantasie und Wirklichkeit im Dunkeln noch unsicher bleibt. Sicherheitsanker (kurz mitgehen, kleines Nachtlicht) lösen die Angst statt sie zu verstärken.",
    expectedNeed: "sicherheit-naehe",
    expectedResponse: "begleiten-abholen",
    efOrientation: { impulseControl: 52, waiting: 48, perspectiveTaking: 55, planning: 45 },
    screenPressure: false,
  },
  {
    id: "noah-5j-medienende",
    childLabel: "Noah (5 Jahre)",
    window: "3-6",
    windowLabel: "Kita-Alter (3–6 J.)",
    title: "Protest am Ende der Kindersendung",
    situation:
      "Nach 25 Minuten begleiteter Sendung am Samstagnachmittag schaltet Kim aus. Noah (5 Jahre) schimpft laut und verlangt sofort drei weitere Folgen.",
    commonMisconception:
      "„Entweder ich gebe nach oder ich streiche als Strafe morgen den ganzen Spielplatz.“",
    developmentalReality:
      "Wechsel aus stark reizenden Bildschirm-Inhalten überfordern die junge Selbstregulation. Laut AWMF S2k 027-075 (gültig bis Juli 2028) gelten für 3–6 Jahre max. 30 Min. begleitet an einzelnen Tagen — nie als Belohnung oder Bestrafung.",
    expectedNeed: "co-regulation",
    expectedResponse: "ruhe-grenze",
    efOrientation: { impulseControl: 52, waiting: 48, perspectiveTaking: 55, planning: 45 },
    screenPressure: true,
    screenAnchor:
      "AWMF S2k 027-075 (gültig bis Juli 2028): 3–6 Jahre max. 30 Min. begleitet an einzelnen Tagen; nie zur Beruhigung, Belohnung oder Bestrafung.",
  },
  {
    id: "lina-7j-hausaufgaben",
    childLabel: "Lina (7 Jahre)",
    window: "6-10",
    windowLabel: "Grundschule (6–10 J.)",
    title: "Unruhe bei der dritten Rechenreihe",
    situation:
      "Nach sechs Stunden Schule und Hort rutscht Lina (7 Jahre) bei der dritten Rechenreihe vom Stuhl und beginnt, Radiergummis zu stapeln.",
    commonMisconception:
      "„In der Grundschule muss ein Kind doch 45 Minuten still sitzen und durchziehen — sie ist einfach faul.“",
    developmentalReality:
      "Arbeitsgedächtnis und kognitive Flexibilität reifen bis ins junge Erwachsenenalter (Diamond 2013). Nach einem langen Schultag sind die Akkus leer; 10 Minuten Bewegung plus zwei kurze Etappen wirken weit besser als Druck.",
    expectedNeed: "bewegung-wechsel",
    expectedResponse: "kurze-pause-analog",
    efOrientation: { impulseControl: 68, waiting: 66, perspectiveTaking: 72, planning: 60 },
    screenPressure: false,
  },
  {
    id: "lina-9j-medien-internet",
    childLabel: "Lina (9 Jahre)",
    window: "6-10",
    windowLabel: "Grundschule (6–10 J.)",
    title: "Wunsch nach freiem Internet im Kinderzimmer",
    situation:
      "Zwei Kinder aus der 4. Klasse haben eigene Smartphones und chatten abends. Lina (9 Jahre) möchte nun freien Internetzugang und eine eigene Konsole im Kinderzimmer.",
    commonMisconception:
      "„Wenn ich jetzt streng bleibe, grenze ich mein Kind aus — oder ich verbiete pauschal alles Digitale.“",
    developmentalReality:
      "Dazugehören ist mit 9 Jahren ein starkes soziales Bedürfnis, aber Risikoeinschätzung im Netz reift erst langsam. AWMF S2k 027-075 (gültig bis Juli 2028): 6–9 J. max. 30–45 Min. ohne freien Internetzugang/eigene Konsole; 9–12 J. max. 45–60 Min., Internet nur beaufsichtigt, eigenes Smartphone frühestens ab 9 (besser ab 12).",
    expectedNeed: "soziale-uebung",
    expectedResponse: "begleiten-abwechseln",
    efOrientation: { impulseControl: 78, waiting: 76, perspectiveTaking: 82, planning: 72 },
    screenPressure: true,
    screenAnchor:
      "AWMF S2k 027-075 (gültig bis Juli 2028): 6–9 J. max. 30–45 Min. (kein freies Internet/eigene Konsole < 9 J.); 9–12 J. max. 45–60 Min., Internet nur beaufsichtigt.",
  },
];

export const DEV_COMPASS_INITIAL: DevCompassState = {
  sceneId: "mika-20m-becher",
  chosenNeed: "unselected",
  chosenResponse: "unselected",
  showRealityCheck: false,
};

export function evaluateDevCompass(state: DevCompassState): DevCompassEvaluation {
  const scene = DEV_SCENES.find((s) => s.id === state.sceneId) ?? DEV_SCENES[0];
  const needCorrect = state.chosenNeed === scene.expectedNeed;
  const responseMeta = PARENT_RESPONSES.find((r) => r.id === state.chosenResponse);
  const unsafeChoice = Boolean(responseMeta?.isUnsafe);
  const responseCorrect = !unsafeChoice && state.chosenResponse === scene.expectedResponse;
  const allOk = needCorrect && responseCorrect && !unsafeChoice;

  const issues: string[] = [];
  if (state.chosenNeed === "unselected") {
    issues.push("Wähle zuerst das zugrunde liegende Entwicklungsbedürfnis dieser Szene.");
  } else if (!needCorrect) {
    issues.push(
      `Das gewählte Bedürfnis trifft den Kern für ${scene.childLabel} noch nicht ganz — achte auf den aktuellen Entwicklungsstand in der Grafik.`,
    );
  }

  if (state.chosenResponse === "unselected") {
    issues.push("Wähle eine konkrete Eltern-Reaktion für diese Alltagssituation.");
  } else if (state.chosenResponse === "strenge-strafe") {
    issues.push(
      "Schimpfen, Drohen oder Beschämen verschärft den Stress und widerspricht gewaltfreier Begleitung (§ 1631 Abs. 2 BGB). Es hilft dem Kind nicht beim Reifen der Selbstregulation.",
    );
  } else if (state.chosenResponse === "bildschirm-beruhigung") {
    issues.push(
      "Bildschirme zur Beruhigung oder Ablenkung sind laut AWMF-S2k-Leitlinie 027-075 (gültig bis Juli 2028) in keinem Kindesalter geeignet — besonders unter 3 Jahren gilt: 0 Min. Bildschirmzeit.",
    );
  } else if (!responseCorrect) {
    issues.push(
      "Die Reaktion ist freundlich gemeint, passt aber noch nicht punktgenau zum akuten Bedürfnis dieser Szene. Vergleiche die Handlung mit dem Entwicklungsfenster.",
    );
  }

  const summary = allOk
    ? `Passend eingeordnet für ${scene.childLabel}: Das Verhalten ist entwicklungstypisch und wird durch ruhige, altersgerechte Begleitung tragfähig aufgefangen.`
    : unsafeChoice
      ? "Achtung: Diese Reaktion untergräbt entweder die gewaltfreie Begleitung (§ 1631 Abs. 2 BGB) oder die AWMF-S2k-Medienleitlinie."
      : "Prüfe Bedürfnis und Eltern-Reaktion anhand der Entwicklungsachse (0–10 Jahre).";

  const goals = [
    {
      id: "toddler-impulse",
      label:
        "Kleinkind-Szene (1–3 J.) realistisch einordnen, hilfreich reagieren und den Erwartungs-Realitätscheck öffnen",
      done: scene.window === "1-3" && allOk && state.showRealityCheck,
    },
    {
      id: "screen-anchor",
      label:
        "Eine Alltagsszene mit Bildschirm-Druck leitlinienkonform nach AWMF S2k 027-075 (ohne Beruhigungs-Bildschirm) lösen",
      done: scene.screenPressure && allOk,
    },
    {
      id: "school-ef",
      label:
        "Eine Grundschul-Szene (6–10 J.) passend zu den noch reifenden Exekutiven Funktionen begleiten",
      done: scene.window === "6-10" && allOk,
    },
  ] as const;

  return {
    scene,
    needCorrect,
    responseCorrect,
    unsafeChoice,
    allOk,
    issues,
    summary,
    goals,
  };
}
