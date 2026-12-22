export type SleepAgeProfileId = "mika-5m" | "mika-8m" | "mika-2j" | "noah-4j" | "lina-8j";
export type InitialPlacement = "supine" | "side" | "prone";
export type RollResponse = "leave-if-rolls-both-ways" | "flip-back-every-minute" | "add-wedges-to-block";
export type SleepPlace =
  | "own-crib-parent-room"
  | "parent-bed-no-risk"
  | "parent-bed-risk"
  | "sofa-armchair";
export type BeddingSetup = "sleep-sack-clear" | "loose-blanket-pillow" | "bumper-plush";
export type EveningRoutine = "calm-screenfree-3-step" | "screens-till-bed" | "chaotic-late";

export interface SleepAgeProfile {
  readonly id: SleepAgeProfileId;
  readonly label: string;
  readonly isInfant: boolean;
  readonly rollsBothWays: boolean;
  readonly aasmMinH: number;
  readonly aasmMaxH: number;
  readonly aasmBandLabel: string;
  readonly developmentalHint: string;
}

export interface SleepSidsState {
  ageProfileId: SleepAgeProfileId;
  initialPlacement: InitialPlacement;
  rollResponse: RollResponse;
  sleepPlace: SleepPlace;
  bedding: BeddingSetup;
  roomTempC: number;
  wearingHat: boolean;
  smokeFree: boolean;
  pacifierOffered: boolean;
  plannedSleepHours: number;
  eveningRoutine: EveningRoutine;
}

export interface SleepSidsEvaluation {
  readonly profile: SleepAgeProfile;
  readonly hazards: readonly string[];
  readonly cautions: readonly string[];
  readonly positives: readonly string[];
  readonly sleepInAasmRange: boolean;
  readonly tempInSafeRange: boolean;
  readonly allOk: boolean;
  readonly statusLevel: "ok" | "caution" | "hazard";
  readonly statusText: string;
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

export const SLEEP_AGE_PROFILES: readonly SleepAgeProfile[] = [
  {
    id: "mika-5m",
    label: "Mika · 5 Monate (dreht sich noch nicht sicher zurück)",
    isInfant: true,
    rollsBothWays: false,
    aasmMinH: 12,
    aasmMaxH: 16,
    aasmBandLabel: "AASM 4–12 Mon.: 12–16 h (inkl. Tagschlaf)",
    developmentalHint:
      "Im 1. Lebensjahr gelten alle SIDS-Schutzregeln uneingeschränkt: Einschlaf-Ablage immer auf dem Rücken, fester Untergrund im eigenen Bett im Elternzimmer, Schlafsack, BIÖG-Richtwert 18 °C, kein Mützchen, rauchfrei. Solange sich das Baby noch nicht sicher in beide Richtungen dreht: wenn es im Schlaf auf den Bauch rollt, sanft wieder auf den Rücken drehen (BIÖG) — niemals Keile oder Kissen verwenden.",
  },
  {
    id: "mika-8m",
    label: "Mika · 8 Monate (dreht sich sicher in beide Richtungen)",
    isInfant: true,
    rollsBothWays: true,
    aasmMinH: 12,
    aasmMaxH: 16,
    aasmBandLabel: "AASM 4–12 Mon.: 12–16 h (inkl. Tagschlaf)",
    developmentalHint:
      "Nach AAP (Moon et al. 2022) wird das Baby weiterhin zum Einschlafen immer auf den Rücken gelegt. Dreht es sich sicher von Rücken auf Bauch und zurück, darf es in seiner selbst erreichten Position bleiben — niemals mit Kissen oder Keilen fixieren!",
  },
  {
    id: "mika-2j",
    label: "Mika · 2 Jahre (Kleinkind)",
    isInfant: false,
    rollsBothWays: true,
    aasmMinH: 11,
    aasmMaxH: 14,
    aasmBandLabel: "AASM 1–2 Jahre: 11–14 h (inkl. Tagschlaf)",
    developmentalHint:
      "Ab dem 2. Lebensjahr treten verlässliche, ruhige Abendroutinen (Mindell et al. 2015) und eine rauch- sowie bildschirmfreie Umgebung in den Mittelpunkt.",
  },
  {
    id: "noah-4j",
    label: "Noah · 4 Jahre (Kita-Alter)",
    isInfant: false,
    rollsBothWays: true,
    aasmMinH: 10,
    aasmMaxH: 13,
    aasmBandLabel: "AASM 3–5 Jahre: 10–13 h (inkl. Tagschlaf)",
    developmentalHint:
      "Im Kita-Alter sinkt oft der Mittagsschlaf; ein berechenbares 3-Schritte-Abendritual mit Vorlesen senkt Einschlafkonflikte deutlich.",
  },
  {
    id: "lina-8j",
    label: "Lina · 8 Jahre (Grundschule)",
    isInfant: false,
    rollsBothWays: true,
    aasmMinH: 9,
    aasmMaxH: 12,
    aasmBandLabel: "AASM 6–12 Jahre: 9–12 h pro Nacht",
    developmentalHint:
      "Schulkinder brauchen nach wie vor 9–12 Stunden Schlaf für Gedächtnis, Stimmung und Impulskontrolle; Bildschirme gehören mindestens 60 Minuten vor dem Schlafen aus (AWMF S2k 027-075).",
  },
];

export const SLEEP_SIDS_INITIAL: SleepSidsState = {
  ageProfileId: "mika-5m",
  initialPlacement: "side",
  rollResponse: "add-wedges-to-block",
  sleepPlace: "own-crib-parent-room",
  bedding: "loose-blanket-pillow",
  roomTempC: 22,
  wearingHat: true,
  smokeFree: true,
  pacifierOffered: false,
  plannedSleepHours: 9.5,
  eveningRoutine: "screens-till-bed",
};

export function evaluateSleepSids(state: SleepSidsState): SleepSidsEvaluation {
  const profile =
    SLEEP_AGE_PROFILES.find((p) => p.id === state.ageProfileId) ?? SLEEP_AGE_PROFILES[0];
  const hazards: string[] = [];
  const cautions: string[] = [];
  const positives: string[] = [];

  if (!state.smokeFree) {
    hazards.push(
      profile.isInfant
        ? "Rauchbelastung ist einer der stärksten vermeidbaren SIDS-Risikofaktoren — Wohnung und Schlafumgebung müssen konsequent rauchfrei sein (BIÖG / AAP)."
        : "Passivrauch schädigt kindliche Atemwege in jedem Alter — Wohnung und Schlafzimmer konsequent rauchfrei halten.",
    );
  } else {
    positives.push("Rauchfreie Schlafumgebung gewährleistet.");
  }

  const tempInSafeRange = profile.isInfant
    ? state.roomTempC >= 16 && state.roomTempC <= 18
    : state.roomTempC >= 16 && state.roomTempC <= 20;

  if (profile.isInfant) {
    // 1. Einschlaf-Ablage (ALWAYS supine in year 1, regardless of rolling ability!)
    if (state.initialPlacement === "prone") {
      hazards.push(
        "Einschlaf-Ablage Bauchlage: Babys im 1. Lebensjahr zum Einschlafen niemals auf den Bauch legen — erhöhtes SIDS-Risiko (BIÖG / AAP 2022).",
      );
    } else if (state.initialPlacement === "side") {
      hazards.push(
        "Einschlaf-Ablage Seitenlage: Instabile Seitenlage kippt leicht auf den Bauch — Babys zum Einschlafen immer auf den Rücken legen (BIÖG / AAP 2022).",
      );
    } else {
      positives.push("Einschlaf-Ablage korrekt in Rückenlage (auch bei mobilem 8-Monate-Baby).");
    }

    // 2. Reaktion auf selbstständiges Drehen (strictly separated from initial placement!)
    if (state.rollResponse === "add-wedges-to-block") {
      hazards.push(
        "Keile, Kissen oder Lagerungsrollen zum Fixieren sind gefährlich (Erstickungs- und Einklemmrisiko) — niemals verwenden (AAP Moon et al. 2022).",
      );
    } else if (profile.rollsBothWays) {
      if (state.rollResponse === "leave-if-rolls-both-ways") {
        positives.push(
          "AAP-konform bei sicherem Drehen in beide Richtungen: Auf dem Rücken hinlegen; dreht sich das Baby selbst, darf es bei freier Umgebung so liegen bleiben.",
        );
      } else {
        cautions.push(
          "Ständiges Wecken und Zurückdrehen ist nicht nötig, sobald das Baby sich sicher in beide Richtungen dreht — entscheidend bleiben Rücken-Ablage und ein freies Bett.",
        );
      }
    } else {
      positives.push(
        "Vor dem sicheren Drehen in beide Richtungen (5 Monate): Keine Keile nutzen; rollt das Baby im Schlaf auf den Bauch, sanft wieder auf den Rücken drehen (BIÖG).",
      );
    }

    // 3. Schlafplatz & Familienbett-Ausschlussregeln
    if (state.sleepPlace === "sofa-armchair") {
      hazards.push(
        "Absolutes Tabu: Niemals mit einem Baby auf Sofa, Sessel oder Wasserbett einschlafen — extrem hohes Erstickungs- und Einklemmrisiko (BIÖG / AAP).",
      );
    } else if (state.sleepPlace === "parent-bed-risk") {
      hazards.push(
        "Familienbett-Ausschlussregel verletzt: Bei Rauchen (auch in der Schwangerschaft nach AAP), Alkohol, Drogen, müde machenden Medikamenten oder starker Übermüdung darf ein Baby niemals im Elternbett schlafen (BIÖG / AAP).",
      );
    } else if (state.sleepPlace === "parent-bed-no-risk") {
      cautions.push(
        "Erhöhtes Risiko im Elternbett: Im 1. Lebensjahr empfehlen BIÖG und AAP ein eigenes Babybett mit fester Matratze im Elternschlafzimmer — diese Eingaben können Risiken im Elternbett (z. B. weiche Matratze, Erwachsenendecken, Ritzen, Frühgeburtlichkeit oder Flaschennahrung) nicht sicher ausschließen.",
      );
    } else {
      positives.push("Eigenes Babybett mit fester Matratze im Elternschlafzimmer (sicherster Standard).");
    }

    // 4. Bettinhalt
    if (state.bedding === "loose-blanket-pillow") {
      hazards.push(
        "Lose Decken und Kissen können über das Gesicht rutschen (Erstickungs- und Überwärmungsrisiko) — stattdessen passenden Babyschlafsack nutzen.",
      );
    } else if (state.bedding === "bumper-plush") {
      hazards.push(
        "Nestchen (Bettumrandungen) und große Kuscheltiere behindern die Luftzirkulation und bergen Erstickungsgefahr — Babybett frei halten.",
      );
    } else {
      positives.push("Passender Babyschlafsack auf fester Matratze ohne Kissen, Nestchen oder lose Decken.");
    }

    // 5. Raumtemperatur & Mützchen (Überwärmungsschutz)
    if (state.roomTempC >= 20) {
      hazards.push(
        `Überwärmungsrisiko (${state.roomTempC} °C): Das BIÖG nennt 18 °C als optimale Raumtemperatur fürs Baby-Schlafzimmer (kühler Schlafbereich ohne Überwärmung).`,
      );
    } else if (state.roomTempC === 19) {
      cautions.push(
        "19 °C liegt über dem BIÖG-Richtwert von 18 °C — lieber etwas kühler lüften und im Nacken prüfen (warm, nicht verschwitzt).",
      );
    } else if (state.roomTempC < 16) {
      cautions.push(
        `${state.roomTempC} °C ist deutlich kühler als der BIÖG-Richtwert von 18 °C — Schlafzimmer moderat temperieren.`,
      );
    } else {
      positives.push(
        `Raumtemperatur (${state.roomTempC} °C) liegt im kühlen Bereich am BIÖG-Richtwert 18 °C.`,
      );
    }

    if (state.wearingHat) {
      hazards.push(
        "Kein Mützchen im Bett: Babys geben überschüssige Wärme vor allem über den Kopf ab — Mützchen drinnen erhöhen das Überwärmungs- und SIDS-Risiko (BIÖG).",
      );
    } else {
      positives.push("Kopf bleibt frei (kein Mützchen im Bett — Schutz vor Überwärmung).");
    }

    // 6. Schnuller-Option (informativ, nie Pflicht)
    if (state.pacifierOffered) {
      positives.push(
        "Schnuller zum Einschlafen (optional, bei gestillten Babys erst nach etabliertem Stillen) gilt laut BIÖG/AAP als zusätzlicher Schutzfaktor.",
      );
    }
  } else {
    // 1–10 Jahre
    if (state.roomTempC > 20) {
      cautions.push(
        `${state.roomTempC} °C ist für erholsamen Kinderschlaf recht warm — ideal sind etwa 16–20 °C.`,
      );
    } else if (state.roomTempC < 16) {
      cautions.push(`${state.roomTempC} °C ist für das Kinderzimmer eher kühl (Richtwert 16–20 °C).`);
    } else {
      positives.push(`Angenehme Schlafzimmertemperatur (${state.roomTempC} °C).`);
    }
  }

  // Schlafdauer gegen AASM (Paruthi et al. 2016)
  const sleepInAasmRange =
    state.plannedSleepHours >= profile.aasmMinH && state.plannedSleepHours <= profile.aasmMaxH;
  if (!sleepInAasmRange) {
    cautions.push(
      `Geplante Schlafdauer (${String(state.plannedSleepHours).replace(".", ",")} h) liegt außerhalb der AASM-Spanne für dieses Alter (${profile.aasmMinH}–${profile.aasmMaxH} h).`,
    );
  } else {
    positives.push(
      `Schlafdauer (${String(state.plannedSleepHours).replace(".", ",")} h) liegt in der altersgerechten AASM-Spanne (${profile.aasmMinH}–${profile.aasmMaxH} h).`,
    );
  }

  // Abendroutine (Mindell 2015 & AWMF S2k)
  if (state.eveningRoutine === "screens-till-bed") {
    hazards.push(
      profile.isInfant
        ? "Bildschirme gehören bei Babys unter 3 Jahren gar nicht in den Alltag (0 Min., AWMF S2k 027-075) und stören Schlafsignale."
        : "Bildschirme direkt bis zum Einschlafen verzögern das Einschlafen und verkürzen die Schlafdauer — mindestens 60 Minuten vor dem Bett ausschalten (AWMF S2k 027-075).",
    );
  } else if (state.eveningRoutine === "chaotic-late") {
    cautions.push(
      "Stark wechselnde Abendabläufe erschweren das Herunterfahren; eine verlässliche 3-Schritte-Routine verbessert Einschlafen und Durchschlafen (Mindell et al. 2015).",
    );
  } else {
    positives.push("Verlässliche, bildschirmfreie 3-Schritte-Abendroutine aktiviert.");
  }

  const allOk = hazards.length === 0 && cautions.length === 0;
  const statusLevel: "ok" | "caution" | "hazard" =
    hazards.length > 0 ? "hazard" : cautions.length > 0 ? "caution" : "ok";

  const statusText =
    statusLevel === "ok"
      ? profile.isInfant
        ? "✓ Alle SIDS-Schutzregeln, Schlafspanne und Abendroutine sind eingehalten."
        : "✓ Altersgerechte Schlafspanne, ruhige Abendroutine und rauchfreies Schlafklima passen."
      : statusLevel === "hazard"
        ? `✕ ${hazards.length} kritische Sicherheitsregel${hazards.length === 1 ? "" : "n"} verletzt — bitte zuerst korrigieren.`
        : profile.isInfant && state.sleepPlace === "parent-bed-no-risk"
          ? `⚠ Erhöhtes Risiko im Elternbett (${cautions.length} Hinweis${cautions.length === 1 ? "" : "e"}): Ein eigenes Babybett im Elternschlafzimmer bleibt die sicherste Empfehlung.`
          : `⚠ ${cautions.length} wichtiger Hinweis${cautions.length === 1 ? "" : "e"} noch offen — bitte prüfen.`;

  const goals = [
    {
      id: "safe-crib-5m",
      label:
        "Sichere Schlafumgebung für das 5-Monate-Baby komplett ohne Warnungen und in der AASM-Schlafspanne herstellen",
      done: state.ageProfileId === "mika-5m" && allOk,
    },
    {
      id: "rolling-8m",
      label:
        "Das 8-Monate-Baby (dreht sich sicher in beide Richtungen) nach AAP 2022 ohne Fixierhilfen sicher begleiten",
      done:
        state.ageProfileId === "mika-8m" &&
        allOk &&
        state.initialPlacement === "supine" &&
        state.rollResponse === "leave-if-rolls-both-ways",
    },
    {
      id: "school-evening-8j",
      label:
        "Für das 8-jährige Grundschulkind eine AASM-passende Nachtruhe mit ruhiger, bildschirmfreier Abendroutine planen",
      done: state.ageProfileId === "lina-8j" && allOk,
    },
  ] as const;

  return {
    profile,
    hazards,
    cautions,
    positives,
    sleepInAasmRange,
    tempInSafeRange,
    allOk,
    statusLevel,
    statusText,
    goals,
  };
}
