export type PlayAgeKey = "6m" | "2y" | "4y" | "5y" | "7y" | "9y";
export type WeatherMode = "dry-outdoor" | "rain" | "indoor";
export type SocialMode = "one-family" | "multi-family";
export type ParentEnergy = "low" | "medium" | "high";
export type PlanMode = "commercial-event" | "zero-euro-mix";

export interface PlayAgeSpec {
  readonly key: PlayAgeKey;
  readonly label: string;
  readonly childName: string;
  readonly isInfant: boolean;
  /** Exact BIÖG total movement target in minutes (for 0–3 J. qualitative "so viel wie möglich"). */
  readonly biogTotalMin: number | null;
  readonly biogTotalLabel: string;
  readonly biogMvpaMin: number;
  /** Exact WHO total movement target in minutes (starts at 1 year, null for < 1 J. and ≥ 5 J.). */
  readonly whoTotalMin: number | null;
  /** Exact WHO awake prone time ("Tummy Time") in minutes for < 1 year. */
  readonly whoTummyTimeMin: number | null;
  readonly whoMvpaMin: number;
  readonly summaryRule: string;
}

export interface PlayBlocksSelection {
  building: boolean;
  roleplay: boolean;
  coopGame: boolean;
  movementNature: boolean;
  dialogicReading: boolean;
}

export interface PlayLeisureState {
  ageKey: PlayAgeKey;
  weather: WeatherMode;
  socialMode: SocialMode;
  parentEnergy: ParentEnergy;
  planMode: PlanMode;
  blocks: PlayBlocksSelection;
}

export interface PlayIdea {
  readonly form: string;
  readonly title: string;
  readonly description: string;
  readonly safetyHint?: string;
}

export interface PlayLeisureEvaluation {
  readonly age: PlayAgeSpec;
  readonly activeBlockCount: number;
  readonly totalMovementMin: number;
  readonly tummyTimeMin: number;
  readonly mvpaMin: number;
  readonly costEuro: number;
  readonly overstimulation: "niedrig" | "mittel" | "hoch";
  readonly biogMet: boolean;
  readonly whoTotalOrTummyMet: boolean;
  readonly whoMvpaMet: boolean;
  readonly guidelinesMet: boolean;
  readonly domains: readonly string[];
  readonly ideas: readonly PlayIdea[];
  readonly notes: readonly string[];
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

export const PLAY_AGE_SPECS: readonly PlayAgeSpec[] = [
  {
    key: "6m",
    label: "6 Monate (Mika)",
    childName: "Mika (6 Monate)",
    isInfant: true,
    biogTotalMin: null,
    biogTotalLabel: "So viel freie Bodenbewegung wie möglich (wenig sitzen/fixieren)",
    biogMvpaMin: 0,
    whoTotalMin: null,
    whoTummyTimeMin: 30,
    whoMvpaMin: 0,
    summaryRule:
      "Säugling (< 1 J.): WHO empfiehlt mehrmals täglich aktive Bodenzeit, davon ≥ 30 Min. wache Bauchlage (Tummy Time); das 180-Min.-Ziel gilt erst ab 1 Jahr.",
  },
  {
    key: "2y",
    label: "2 Jahre (Mika)",
    childName: "Mika (2 Jahre)",
    isInfant: false,
    biogTotalMin: 180,
    biogTotalLabel: "BIÖG (0–3 J.): so viel Bewegung wie möglich · WHO (1–2 J.): ≥ 180 Min. gesamt",
    biogMvpaMin: 0,
    whoTotalMin: 180,
    whoTummyTimeMin: null,
    whoMvpaMin: 0,
    summaryRule:
      "Kleinkind (2 J.): WHO ≥ 180 Min. Gesamtbewegung verschiedener Intensitäten über den Tag; BIÖG (0–3 J.) rät zu so viel freier Alltagsbewegung wie möglich.",
  },
  {
    key: "4y",
    label: "4 Jahre (Noah)",
    childName: "Noah (4 Jahre)",
    isInfant: false,
    biogTotalMin: 180,
    biogTotalLabel: "BIÖG (4–6 J.): ≥ 180 Min. Gesamtbewegung · WHO (3–4 J.): ≥ 180 Min., davon ≥ 60 Min. MVPA",
    biogMvpaMin: 0,
    whoTotalMin: 180,
    whoTummyTimeMin: null,
    whoMvpaMin: 60,
    summaryRule:
      "Kita-Kind (4 J.): Gesamtbewegung ≥ 180 Min. (BIÖG & WHO) und davon mindestens 60 Min. mittlere bis hohe Intensität (MVPA, WHO 3–4 J.).",
  },
  {
    key: "5y",
    label: "5 Jahre (Noah)",
    childName: "Noah (5 Jahre)",
    isInfant: false,
    biogTotalMin: 180,
    biogTotalLabel: "BIÖG (4–6 J.): ≥ 180 Min. Gesamtbewegung · WHO (ab 5 J.): Ø ≥ 60 Min. MVPA",
    biogMvpaMin: 0,
    whoTotalMin: null,
    whoTummyTimeMin: null,
    whoMvpaMin: 60,
    summaryRule:
      "Übergangsalter (5 J.): BIÖG (4–6 J.) nennt weiter ≥ 180 Min. Gesamtbewegung; die WHO wechselt ab 5 Jahren auf Ø ≥ 60 Min./Tag MVPA.",
  },
  {
    key: "7y",
    label: "7 Jahre (Lina)",
    childName: "Lina (7 Jahre)",
    isInfant: false,
    biogTotalMin: 90,
    biogTotalLabel: "BIÖG (7–18 J.): ≥ 90 Min. gesamt (davon 30 Min. anstrengend) · WHO: Ø ≥ 60 Min. MVPA",
    biogMvpaMin: 30,
    whoTotalMin: null,
    whoTummyTimeMin: null,
    whoMvpaMin: 60,
    summaryRule:
      "Grundschule (7 J.): BIÖG (7–18 J.) ≥ 90 Min./Tag (davon 30 Min. anstrengend); WHO (5–17 J.) Ø ≥ 60 Min./Tag mittlere bis hohe Intensität (MVPA).",
  },
  {
    key: "9y",
    label: "9 Jahre (Lina)",
    childName: "Lina (9 Jahre)",
    isInfant: false,
    biogTotalMin: 90,
    biogTotalLabel: "BIÖG (7–18 J.): ≥ 90 Min. gesamt (davon 30 Min. anstrengend) · WHO: Ø ≥ 60 Min. MVPA",
    biogMvpaMin: 30,
    whoTotalMin: null,
    whoTummyTimeMin: null,
    whoMvpaMin: 60,
    summaryRule:
      "Grundschule (9 J.): BIÖG ≥ 90 Min. (davon 30 Min. anstrengend) und WHO Ø ≥ 60 Min. MVPA plus Muskel-/Knochenstärkung an mindestens 3 Tagen/Woche.",
  },
];

export const PLAY_LEISURE_INITIAL: PlayLeisureState = {
  ageKey: "4y",
  weather: "indoor",
  socialMode: "one-family",
  parentEnergy: "low",
  planMode: "commercial-event",
  blocks: {
    building: false,
    roleplay: false,
    coopGame: false,
    movementNature: false,
    dialogicReading: false,
  },
};

export function evaluatePlayLeisure(state: PlayLeisureState): PlayLeisureEvaluation {
  const age = PLAY_AGE_SPECS.find((a) => a.key === state.ageKey) ?? PLAY_AGE_SPECS[2];
  const b = state.blocks;
  const activeBlockCount =
    Number(b.building) +
    Number(b.roleplay) +
    Number(b.coopGame) +
    Number(b.movementNature) +
    Number(b.dialogicReading);

  let totalMovementMin = 0;
  let tummyTimeMin = 0;
  let mvpaMin = 0;
  let costEuro = 0;
  let overstimulation: "niedrig" | "mittel" | "hoch" = "niedrig";
  const domains: string[] = [];
  const ideas: PlayIdea[] = [];
  const notes: string[] = [];

  if (state.planMode === "commercial-event") {
    costEuro = state.socialMode === "multi-family" ? 65 : 55;
    overstimulation = "hoch";
    // Commercial indoor park / mall event: lots of waiting/driving, burst noise, little calm free play
    if (age.isInfant) {
      totalMovementMin = 25;
      tummyTimeMin = 10;
      mvpaMin = 0;
      notes.push(
        "Laute Konsum-Events bedeuten für Babys viel Zeit im Kinderwagen/Autositz statt freier Boden- und Bauchlage — hohe Reizlast bei wenig Entwicklungsgewinn.",
      );
    } else {
      totalMovementMin = 65;
      mvpaMin = 25;
      notes.push(
        "Teure Event-Ausflüge (z. B. Indoor-Park + Gastronomie, ~55–65 €) enthalten oft lange Anfahrt, Lautstärke und Wartezeiten — sie erzeugen häufig Überreizung und Eltern-Erschöpfung statt entspannter Bindung.",
      );
    }
    ideas.push({
      form: "Konsum-Event (Vergleich)",
      title: "Gekauftes Freizeit-Event statt 0-€-Spielraum",
      description:
        "Hohe Kosten, viel Geräuschkulisse und feste Bespaßung lassen wenig Raum für eigene Spielideen. Wechsle auf „0-€-Spiel- & Natur-Mix“, um kostenfreie, tiefere Alternativen zusammenzustellen.",
    });
  } else {
    costEuro = 0;
    // Base everyday movement (walking stairs, helping around home, carrying things)
    totalMovementMin = age.isInfant ? 20 : 25;
    tummyTimeMin = age.isInfant ? 10 : 0;
    mvpaMin = 0;

    const multiBonusTotal = state.socialMode === "multi-family" && !age.isInfant ? 25 : 0;
    const multiBonusMvpa = state.socialMode === "multi-family" && !age.isInfant ? 15 : 0;
    const weatherOutdoorBonus = state.weather === "dry-outdoor" ? 15 : state.weather === "rain" ? 10 : 0;
    const energyFactor =
      state.parentEnergy === "high" ? 1.1 : state.parentEnergy === "medium" ? 1.0 : 0.9;

    if (b.movementNature) {
      if (age.isInfant) {
        totalMovementMin += 45;
        tummyTimeMin += 25;
        ideas.push({
          form: "Bewegung & Bodenzeit",
          title: "Krabbeldecke, Greifspuren & wache Bauchlage",
          description:
            "Mehrmals täglich 5–10 Minuten wache Bauchlage auf fester Decke mit spannenden Alltagsgegenständen (Holzlöffel, Knistertuch) auf Augenhöhe.",
        });
      } else {
        totalMovementMin += Math.round((95 + weatherOutdoorBonus) * energyFactor) + multiBonusTotal;
        mvpaMin += Math.round((45 + (state.weather === "indoor" ? 0 : 10)) * energyFactor) + multiBonusMvpa;
        ideas.push({
          form: "Bewegung & Natur",
          title:
            state.weather === "rain"
              ? "Pfützen-Expedition & Matsch-Forschung"
              : state.weather === "indoor"
                ? "Wohnzimmer-Kissenparcours & Tier-Bewegungsjagd"
                : "Spielplatz-Balancierpfad, Wald-Schatzsuche & Klettern",
          description:
            state.socialMode === "multi-family"
              ? "Alex, Sam und Kim treffen sich draußen oder im Hof: Kinder erfinden eigene Lauf- und Kletterspiele, während die Eltern entspannt am Rand begleiten."
              : "Freies Klettern, Balancieren und Laufen im eigenen Tempo — Eltern sichern den Rahmen statt jeden Schritt vorzugeben.",
          safetyHint:
            state.weather !== "indoor"
              ? "Schutzregel am Wasser (BAG): Auch flache Bäche, Teiche oder Regentonnen erfordern ständige Griffnähe — Ertrinken geschieht lautlos!"
              : undefined,
        });
      }
      domains.push("Motorik, Gleichgewicht & Herz-Kreislauf");
    }

    if (b.coopGame) {
      if (age.isInfant) {
        totalMovementMin += 15;
        tummyTimeMin += 5;
        ideas.push({
          form: "Wechselseitiges Spiel",
          title: "Kuckuck-Spielen & Ball-Rollen am Boden",
          description:
            "Einfache Hin-und-her-Spiele fördern Blickkontakt, „Serve and Return“ und Freude am gemeinsamen Rhythmus.",
        });
      } else {
        totalMovementMin += 35 + (state.socialMode === "multi-family" ? 15 : 0);
        mvpaMin += 20 + (state.socialMode === "multi-family" ? 10 : 0);
        ideas.push({
          form: "Kooperations- & Regelspiel",
          title:
            state.socialMode === "multi-family"
              ? "Mehr-Familien-Schatzsuche oder gemeinsamer Hindernis-Staffellauf"
              : "Kooperatives Teamspiel (z. B. gemeinsame Zeit-Challenge ohne Ausscheiden)",
          description:
            "Alle Kinder arbeiten zusammen statt gegeneinander — stärkt Regelverständnis, Frustrationstoleranz und echte Freundschaften.",
        });
      }
      domains.push("Sozialkompetenz, Regeln & Teamgeist");
    }

    if (b.building) {
      totalMovementMin += age.isInfant ? 10 : 25;
      mvpaMin += age.isInfant ? 0 : 5;
      domains.push("Raumdenken, Feinmotorik & Problemlösen");
      ideas.push({
        form: "Bauen & Konstruieren",
        title:
          age.isInfant
            ? "Becher stapeln, Schachteln öffnen & umwerfen"
            : state.weather === "dry-outdoor"
              ? "Natur-Brücke aus Ästen, Steinen und Zapfen"
              : "Karton-Höhle, Deckenburg oder Kugelbahn aus Papprollen",
        description:
          "Wenige offene Materialien (Kisten, Tücher, Bauklötze) halten die Spieltiefe deutlich länger als blinkendes Plastikspielzeug.",
        safetyHint:
          "Schutzregel Knopfzellen (BfR): Keine losen Kleinteile oder ungesicherten Batteriefächer (Fernbedienungen, Teelichter) in Griffweite von Kleinkindern!",
      });
    }

    if (b.roleplay) {
      totalMovementMin += age.isInfant ? 5 : 25;
      mvpaMin += age.isInfant ? 0 : 5;
      domains.push("Perspektivübernahme, Sprache & Selbstwirksamkeit");
      ideas.push({
        form: "Rollenspiel & Alltagsbeteiligung",
        title:
          age.isInfant
            ? "Gemeinsames Alltags-Entdecken (Wäsche-Korb & Kochlöffel)"
            : "Nachbarschafts-Bäckerei, Tierklinik oder gemeinsames Gemüse-Waschen",
        description:
          "Kinder verarbeiten im Rollenspiel reale Alltagsszenen und üben Empathie sowie selbstständiges Handeln (Yogman et al. 2018).",
      });
    }

    if (b.dialogicReading) {
      totalMovementMin += 0;
      mvpaMin += 0;
      domains.push("Wortschatz, Gesprächswechsel & ruhiger Bindungsanker");
      ideas.push({
        form: "Dialogisches Vorlesen (0 €)",
        title: "Bibliotheks-Entdeckung & Bilderbuch-Dialog",
        description:
          "15 Minuten offene Fragen („Was könnte als Nächstes passieren?“) statt stummen Herunterlesens — kostenlos über die Stadtbibliothek und ideal bei niedriger Eltern-Energie.",
      });
    }

    // Overstimulation stays low for balanced 0-€ days; becomes medium if all 5 blocks packed into one day for very young kids
    overstimulation =
      activeBlockCount === 0
        ? "niedrig"
        : age.isInfant && activeBlockCount >= 4
          ? "mittel"
          : activeBlockCount >= 5 && state.parentEnergy === "low"
            ? "mittel"
            : "niedrig";

    if (activeBlockCount === 0) {
      notes.push(
        "Wähle mindestens einen Spiel- oder Bewegungsbaustein aus, um einen kostenfreien Tag zusammenzustellen.",
      );
    } else if (state.socialMode === "multi-family" && state.parentEnergy === "low") {
      notes.push(
        "Stark für müde Eltern: Wenn mehrere Familien zusammenkommen, tragen sich Spiel und Bewegung gegenseitig — ohne teure Animation.",
      );
    }
  }

  // Evaluate BIÖG & WHO strictly separately!
  const biogMet = age.isInfant
    ? totalMovementMin >= 60
    : (age.biogTotalMin === null || totalMovementMin >= age.biogTotalMin) &&
      mvpaMin >= age.biogMvpaMin;

  const whoTotalOrTummyMet = age.isInfant
    ? tummyTimeMin >= (age.whoTummyTimeMin ?? 30)
    : age.whoTotalMin === null || totalMovementMin >= age.whoTotalMin;

  const whoMvpaMet = mvpaMin >= age.whoMvpaMin;
  const guidelinesMet = biogMet && whoTotalOrTummyMet && whoMvpaMet;

  if (state.planMode === "zero-euro-mix" && activeBlockCount > 0) {
    if (!whoTotalOrTummyMet && age.isInfant) {
      notes.push(
        `Für 6 Monate empfiehlt die WHO mindestens ${age.whoTummyTimeMin} Min. wache Bauchlage über den Tag — aktiviere „Bewegung & Natur (Bodenzeit)“.`,
      );
    } else if (!biogMet || !whoTotalOrTummyMet) {
      notes.push(
        `Die Gesamtbewegung (${totalMovementMin} Min.) reicht für ${age.childName} noch nicht an die Tagesempfehlung heran — kombiniere Bewegung/Natur mit aktivem Spiel oder einer zweiten Familie.`,
      );
    }
    if (!whoMvpaMet) {
      notes.push(
        `Die intensive Spiel- und Bewegungszeit (MVPA: ${mvpaMin} Min.) liegt noch unter dem WHO-Ziel von ${age.whoMvpaMin} Min. — Bewegung/Natur plus Kooperations- oder Fangspiel schließt die Lücke.`,
      );
    }
  }

  const goals = [
    {
      id: "infant-tummy-zero-euro",
      label:
        "Für das 6-Monate-Baby einen ruhigen 0-€-Tag planen, der die WHO-Vorgabe für wache Bauchlage (≥ 30 Min.) erreicht",
      done:
        state.ageKey === "6m" &&
        state.planMode === "zero-euro-mix" &&
        guidelinesMet &&
        overstimulation === "niedrig",
    },
    {
      id: "kita-4y-biog-who-mvpa",
      label:
        "Beim 4-jährigen Kind mit 0 € sowohl die Gesamtbewegung (≥ 180 Min.) als auch die WHO-MVPA-Zeit (≥ 60 Min.) bei niedriger Überreizung erreichen",
      done:
        state.ageKey === "4y" &&
        state.planMode === "zero-euro-mix" &&
        guidelinesMet &&
        overstimulation === "niedrig",
    },
    {
      id: "school-multi-family-low-energy",
      label:
        "Für ein Grundschulkind (7 oder 9 J.) bei niedriger Eltern-Energie mit mehreren Familien für 0 € BIÖG & WHO inklusive Kooperations- oder Rollenspiel erfüllen",
      done:
        (state.ageKey === "7y" || state.ageKey === "9y") &&
        state.planMode === "zero-euro-mix" &&
        state.socialMode === "multi-family" &&
        state.parentEnergy === "low" &&
        (b.coopGame || b.roleplay) &&
        guidelinesMet,
    },
  ] as const;

  return {
    age,
    activeBlockCount,
    totalMovementMin,
    tummyTimeMin,
    mvpaMin,
    costEuro,
    overstimulation,
    biogMet,
    whoTotalOrTummyMet,
    whoMvpaMet,
    guidelinesMet,
    domains,
    ideas,
    notes,
    goals,
  };
}
