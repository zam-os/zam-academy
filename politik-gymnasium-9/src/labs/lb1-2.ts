import { barRow, label, labels, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export function jugendschutzCheck(
  alter: string,
  situation: string,
  begleitung: boolean,
): { status: "erlaubt" | "begleitet" | "verboten"; text: string; pct: number } {
  if (alter === "18p") {
    return {
      status: "erlaubt",
      pct: 100,
      text: "Ab 18 Jahren greifen die jugendschutzrechtlichen Abgabeverbote nicht mehr – eigene Verantwortung steht im Mittelpunkt.",
    };
  }
  if (situation === "kino") {
    if (alter === "10") {
      return begleitung
        ? {
            status: "begleitet",
            pct: 60,
            text: "Ausnahme (Parental Guidance, JuSchG): Ein Film ab 12 Jahren darf ab 6 Jahren besucht werden, wenn eine personensorgeberechtigte Person begleitet.",
          }
        : {
            status: "verboten",
            pct: 15,
            text: "Ohne sorgeberechtigte Begleitung ist der Kinobesuch eines FSK-12-Films für ein 10-jähriges Kind unzulässig.",
          };
    }
    return {
      status: "erlaubt",
      pct: 100,
      text: "Mit 14 Jahren oder älter ist die Altersgrenze FSK 12 überschritten – der Kinobesuch ist frei erlaubt.",
    };
  }
  if (situation === "spiel") {
    if (alter === "16_17") {
      return {
        status: "erlaubt",
        pct: 100,
        text: "Ab 16 Jahren ist ein Spiel mit USK-16-Freigabe gesetzlich zum Erwerb und zur Nutzung freigegeben.",
      };
    }
    return {
      status: "verboten",
      pct: 15,
      text: "Bei USK-Altersfreigaben gibt es an der Kasse keine Eltern-Ausnahme: Unter 16 Jahren darf ein USK-16-Spiel nicht abgegeben werden.",
    };
  }
  if (situation === "bier") {
    if (alter === "16_17") {
      return {
        status: "erlaubt",
        pct: 100,
        text: "§ 9 JuSchG: Bier, Wein, weinähnliche Getränke und Sekt dürfen ab 16 Jahren in der Öffentlichkeit abgegeben und konsumiert werden.",
      };
    }
    if (alter === "14_15") {
      return begleitung
        ? {
            status: "begleitet",
            pct: 60,
            text: "Ausnahme § 9 Abs. 2 JuSchG: Jugendliche ab 14 Jahren dürfen Bier oder Wein nur in Begleitung einer personensorgeberechtigten Person konsumieren.",
          }
        : {
            status: "verboten",
            pct: 15,
            text: "Ohne personensorgeberechtigte Begleitung sind Bier und Wein für 14- bis 15-Jährige in der Öffentlichkeit verboten.",
          };
    }
    return {
      status: "verboten",
      pct: 15,
      text: "Unter 14 Jahren ist der Konsum von Alkohol in der Öffentlichkeit auch mit Begleitung untersagt (§ 9 JuSchG).",
    };
  }
  const norm = situation === "tabak" ? "§ 10 JuSchG (Tabak / E-Zigarette)" : "§ 9 JuSchG (Branntwein / Spirituosen)";
  return {
    status: "verboten",
    pct: 15,
    text: `${norm}: Strikte 18er-Grenze – unter 18 Jahren ist Abgabe und öffentlicher Konsum auch in Begleitung der Eltern verboten.`,
  };
}

export const jugendInteresseLabor: LabDef = {
  title: "Jugend-Interesse-Modell",
  prompt:
    "Untersuche an einem Modell, wie Alter, politisches Gesprächsklima und Themenzuschnitt das gemessene Interesse Jugendlicher verändern.",
  init: () => ({ alter: 13, diskussion: 40, thema: "allgemein" }),
  controls: () => [
    {
      type: "range",
      key: "alter",
      label: "Altersgruppe",
      min: 13,
      max: 19,
      step: 1,
      format: (v) => `${fmtDe(v)} Jahre`,
    },
    {
      type: "range",
      key: "diskussion",
      label: "Gesprächsklima in Familie & Schule",
      min: 0,
      max: 100,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "choice",
      key: "thema",
      label: "Was in der Umfrage gefragt wird",
      options: [
        { value: "allgemein", label: "„Politik allgemein“" },
        { value: "klima_schule", label: "Konkrete Themen (Klima/Schule)" },
        { value: "partei", label: "Parteimitgliedschaft" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Erhöhe das Gesprächsklima in Familie und Schule auf mindestens 80 %.",
      met: num(s, "diskussion") >= 80,
    },
    {
      text: "Stelle die Umfragefrage von „Politik allgemein“ auf konkrete Jugendthemen (Klima/Schule) um.",
      met: str(s, "thema") === "klima_schule",
    },
    {
      text: "Prüfe den Effekt steigenden Alters (mindestens 17 Jahre).",
      met: num(s, "alter") >= 17,
    },
  ],
  draw: (s) => {
    const alter = num(s, "alter");
    const disk = num(s, "diskussion");
    const thema = str(s, "thema");
    const alterBonus = (alter - 13) * 4;
    const diskBonus = Math.round(disk * 0.35);
    const allgemein = Math.min(92, 22 + alterBonus + diskBonus);
    const konkret = Math.min(96, 44 + Math.round((alter - 13) * 2.5) + Math.round(disk * 0.25));
    const partei = Math.min(18, 2 + Math.round((alter - 13) * 1.2) + Math.round(disk * 0.06));
    const activeVal = thema === "klima_schule" ? konkret : thema === "partei" ? partei : allgemein;
    return svg(
      640,
      210,
      "Modellwerte zu Alters- und Sozialisationseinflüssen auf politisches Interesse",
      `${panel(6, 6, 628, 198, "panel-bg")}
       ${label(22, 30, `Modellbarometer (Alter ${fmtDe(alter)}, Sozialisationsimpuls ${fmtDe(disk)} %)`, "lbl small strong", "start")}
       ${barRow(22, 62, 596, allgemein / 100, thema === "allgemein" ? P.teal : P.slate, "Interesse an „Politik allgemein“", `${fmtDe(allgemein)} %`)}
       ${barRow(22, 112, 596, konkret / 100, thema === "klima_schule" ? P.green : P.slate, "Interesse an Jugendthemen (Klima/Schule)", `${fmtDe(konkret)} %`)}
       ${barRow(22, 162, 596, partei / 100, thema === "partei" ? P.amber : P.slate, "Formale Parteimitgliedschaft", `${fmtDe(partei)} %`)}
       ${label(618, 30, `Fokuswert: ${fmtDe(activeVal)} %`, "lbl tiny strong", "end")}`,
    );
  },
  readout: (s) => {
    const alter = num(s, "alter");
    const disk = num(s, "diskussion");
    const thema = str(s, "thema");
    if (thema === "partei") {
      return `Modellwerte bei ${fmtDe(alter)} Jahren: Formale Parteimitgliedschaft bleibt niedrig, selbst bei ${fmtDe(disk)} % Gesprächsklima – wer nur Parteibücher zählt, übersieht themenbezogenes Engagement.`;
    }
    if (thema === "klima_schule") {
      return `Modellwerte bei ${fmtDe(alter)} Jahren und ${fmtDe(disk)} % Gesprächsklima: Konkrete Themen aus Alltag und Zukunft erreichen Jugendliche deutlich breiter als abstrakte Politikfragen.`;
    }
    return `Modellwerte bei ${fmtDe(alter)} Jahren und ${fmtDe(disk)} % Gesprächsklima: Politisches Interesse steigt im Modell sowohl mit dem Alter als auch durch Diskussionen im Umfeld.`;
  },
};

export const konfliktMethodenLab: LabDef = {
  title: "Methoden-Simulator der Konfliktaustragung",
  prompt:
    "Teste verschiedene Methoden der politischen Konfliktaustragung und prüfe ihre demokratische Wirkung und rechtlichen Grenzen.",
  init: () => ({ methode: "online", gewaltfrei: true, loesungsvorschlag: false }),
  controls: () => [
    {
      type: "choice",
      key: "methode",
      label: "Methode wählen",
      options: [
        { value: "online", label: "Online-Petition (Plattform)" },
        { value: "demo", label: "Demonstration (Art. 8 GG)" },
        { value: "petition", label: "Formelle Petition (Art. 17 GG)" },
        { value: "dialog", label: "Bürgerdialog im Rathaus" },
      ],
    },
    {
      type: "toggle",
      key: "gewaltfrei",
      label: "Friedlich und ohne Gefährdung der Rechte Dritter",
    },
    {
      type: "toggle",
      key: "loesungsvorschlag",
      label: "Konkreten, finanzierbaren Kompromissvorschlag beifügen",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe eine friedliche Demonstration nach Art. 8 GG mit konkretem Lösungsvorschlag.",
      met: str(s, "methode") === "demo" && bool(s, "gewaltfrei") && bool(s, "loesungsvorschlag"),
    },
    {
      text: "Wähle die formelle Petition nach Art. 17 GG wegen der Pflicht zur parlamentarischen Prüfung.",
      met: str(s, "methode") === "petition" && bool(s, "gewaltfrei"),
    },
    {
      text: "Teste im Modell, wie fehlende Gewaltfreiheit bzw. Rechtsverletzung die Legitimität zerstört.",
      met: !bool(s, "gewaltfrei"),
    },
  ],
  draw: (s) => {
    const m = str(s, "methode");
    const gf = bool(s, "gewaltfrei");
    const lv = bool(s, "loesungsvorschlag");
    const scores: Record<string, { sicht: number; bind: number; aufwand: number }> = {
      online: { sicht: 68, bind: 15, aufwand: 20 },
      demo: { sicht: 92, bind: 30, aufwand: 72 },
      petition: { sicht: 42, bind: 78, aufwand: 50 },
      dialog: { sicht: 38, bind: 64, aufwand: 65 },
    };
    const sc = scores[m] ?? scores.online;
    const legit = gf ? (lv ? 94 : 74) : 10;
    const bindEff = gf ? Math.min(95, sc.bind + (lv ? 16 : 0)) : 8;
    return svg(
      640,
      216,
      "Modellvergleich von Methoden politischer Konfliktaustragung",
      `${panel(6, 6, 628, 204, "panel-bg")}
       ${label(22, 30, gf ? "Rechtsstaatlicher Rahmen eingehalten (Modellwerte)" : "Grenze überschritten: Gewalt / Gefährdung Dritter", "lbl small strong", "start")}
       ${barRow(22, 62, 596, sc.sicht / 100, P.teal, "Öffentliche Sichtbarkeit", `${fmtDe(sc.sicht)} %`)}
       ${barRow(22, 108, 596, bindEff / 100, P.blue, "Politisch-rechtliche Verbindlichkeit", `${fmtDe(bindEff)} %`)}
       ${barRow(22, 154, 596, legit / 100, gf ? P.green : P.red, "Demokratische Akzeptanz & Überzeugungskraft", `${fmtDe(legit)} %`)}`,
    );
  },
  readout: (s) => {
    const m = str(s, "methode");
    const gf = bool(s, "gewaltfrei");
    const lv = bool(s, "loesungsvorschlag");
    if (!gf) {
      return "Ohne Friedlichkeit und Rücksicht auf die Grundrechte anderer verlässt Protest den Schutzbereich von Art. 8 GG und verliert demokratische Legitimität.";
    }
    const base: Record<string, string> = {
      online: "Eine Plattform-Petition mobilisiert schnell Aufmerksamkeit, bleibt aber rechtlich unverbindlich.",
      demo: "Eine friedliche Demonstration nach Art. 8 GG schafft hohe Sichtbarkeit in der Öffentlichkeit.",
      petition: "Die formelle Petition nach Art. 17 GG zwingt den Ausschuss zur Prüfung und schriftlichen Antwort.",
      dialog: "Ein Bürgerdialog verhandelt Interessen direkt am Tisch mit Stadtverwaltung und Rat.",
    };
    return `${base[m]}${lv ? " Mit einem konkreten Lösungsvorschlag steigen Gesprächsbereitschaft und Erfolgschance deutlich." : " Ergänze einen konkreten Lösungsvorschlag, um Entscheidungsträger leichter zu überzeugen."}`;
  },
};

export const jugendschutzPruefer: LabDef = {
  title: "Jugendschutz-Prüfer (JuSchG, FSK & USK)",
  prompt:
    "Wähle Altersstufe, Alltagssituation und Begleitung durch eine personensorgeberechtigte Person, um die rechtliche Regelung zu prüfen.",
  init: () => ({ alter: "14_15", situation: "spiel", begleitung: false }),
  controls: () => [
    {
      type: "choice",
      key: "alter",
      label: "Altersstufe",
      options: [
        { value: "10", label: "10 Jahre (< 14)" },
        { value: "14_15", label: "14–15 Jahre" },
        { value: "16_17", label: "16–17 Jahre" },
        { value: "18p", label: "18+ Jahre" },
      ],
    },
    {
      type: "choice",
      key: "situation",
      label: "Situation",
      options: [
        { value: "kino", label: "Kino FSK 12" },
        { value: "spiel", label: "Kauf Game USK 16" },
        { value: "bier", label: "Bier / Wein (§ 9 JuSchG)" },
        { value: "tabak", label: "Tabak / E-Zigarette (§ 10)" },
        { value: "spirit", label: "Spirituosen (§ 9)" },
      ],
    },
    {
      type: "toggle",
      key: "begleitung",
      label: "Begleitung durch personensorgeberechtigte Person (z. B. Eltern)",
    },
  ],
  goals: (s) => [
    {
      text: "Finde die Ausnahmeregelung für 14- bis 15-Jährige bei Bier oder Wein in Begleitung Sorgeberechtigter.",
      met: str(s, "alter") === "14_15" && str(s, "situation") === "bier" && bool(s, "begleitung"),
    },
    {
      text: "Prüfe, ob elterliche Begleitung bei Tabak/E-Zigaretten (§ 10 JuSchG) unter 18 Jahren etwas ändert.",
      met:
        str(s, "situation") === "tabak" &&
        str(s, "alter") !== "18p" &&
        bool(s, "begleitung"),
    },
    {
      text: "Teste die Kino-Begleitregel (FSK 12) für ein 10-jähriges Kind mit Elternbegleitung.",
      met: str(s, "alter") === "10" && str(s, "situation") === "kino" && bool(s, "begleitung"),
    },
  ],
  draw: (s) => {
    const res = jugendschutzCheck(str(s, "alter"), str(s, "situation"), bool(s, "begleitung"));
    const color =
      res.status === "erlaubt" ? P.green : res.status === "begleitet" ? P.amber : P.red;
    const badge =
      res.status === "erlaubt"
        ? "GESETZLICH ERLAUBT"
        : res.status === "begleitet"
          ? "NUR MIT BEGLEITUNG ERLAUBT"
          : "RECHTLICH NICHT ERLAUBT";
    const alterLabel: Record<string, string> = {
      "10": "10 Jahre",
      "14_15": "14–15 Jahre",
      "16_17": "16–17 Jahre",
      "18p": "18+ Jahre",
    };
    const sitLabel: Record<string, string> = {
      kino: "Kinofilm (FSK 12)",
      spiel: "Computerspiel (USK 16)",
      bier: "Bier / Wein (§ 9 JuSchG)",
      tabak: "Tabak / E-Zigarette (§ 10 JuSchG)",
      spirit: "Branntwein / Spirituosen (§ 9 JuSchG)",
    };
    return svg(
      640,
      190,
      "Rechtliche Einschätzung im Jugendschutz",
      `${panel(6, 6, 628, 178, "panel-bg")}
       ${label(22, 32, `Fallprüfung: ${alterLabel[str(s, "alter")]} · ${sitLabel[str(s, "situation")]}`, "lbl small strong", "start")}
       <rect x="22" y="50" width="250" height="34" rx="17" fill="${color}"/>
       ${label(147, 72, badge, "lbl tiny on-dark strong")}
       ${label(292, 72, bool(s, "begleitung") ? "Begleitung: Ja (Sorgeberechtigte)" : "Begleitung: Nein (allein)", "lbl tiny muted", "start")}
       ${barRow(22, 128, 596, res.pct / 100, color, "Freigabegrad im Jugendschutzgesetz", res.status === "erlaubt" ? "100 % frei" : res.status === "begleitet" ? "Mit Eltern erlaubt" : "Gesperrt")}`,
    );
  },
  readout: (s) =>
    jugendschutzCheck(str(s, "alter"), str(s, "situation"), bool(s, "begleitung")).text,
};

export const lebenslaufVergleichLab: LabDef = {
  title: "Lebenslauf- und Wandel-Explorer",
  prompt:
    "Verändere historische Rahmenbedingungen, Bildungsdauer und Berufswechsel, um klassische und pluralisierte Lebensentwürfe zu vergleichen.",
  init: () => ({ epoche: "1995", bildungsjahre: 11, wechsel: 1 }),
  controls: () => [
    {
      type: "choice",
      key: "epoche",
      label: "Gesellschaftlicher Rahmen",
      options: [
        { value: "1965", label: "Um 1965 (Normalbiografie)" },
        { value: "1995", label: "Um 1995 (Übergang)" },
        { value: "heute", label: "Heute (Pluralisierung)" },
      ],
    },
    {
      type: "range",
      key: "bildungsjahre",
      label: "Dauer von Schule & Ausbildung",
      min: 9,
      max: 16,
      step: 1,
      format: (v) => `${fmtDe(v)} Jahre`,
    },
    {
      type: "range",
      key: "wechsel",
      label: "Berufliche Wechsel im Erwerbsleben",
      min: 0,
      max: 5,
      step: 1,
      format: (v) => `${fmtDe(v)} Wechsel`,
    },
  ],
  goals: (s) => [
    {
      text: "Bilde das klassische Muster um 1965 mit kurzer Ausbildungsdauer (höchstens 10 Jahre) nach.",
      met: str(s, "epoche") === "1965" && num(s, "bildungsjahre") <= 10,
    },
    {
      text: "Untersuche einen heutigen Lebenslauf mit langer Bildung (mind. 14 Jahre) und mind. 3 Berufswechseln.",
      met: str(s, "epoche") === "heute" && num(s, "bildungsjahre") >= 14 && num(s, "wechsel") >= 3,
    },
    {
      text: "Prüfe das Modell bei sehr hoher beruflicher Beweglichkeit (mind. 4 Wechsel).",
      met: num(s, "wechsel") >= 4,
    },
  ],
  draw: (s) => {
    const ep = str(s, "epoche");
    const bj = num(s, "bildungsjahre");
    const wx = num(s, "wechsel");
    const wahlfreiheit = Math.min(96, (ep === "heute" ? 48 : ep === "1995" ? 34 : 18) + (bj - 9) * 4 + wx * 5);
    const planbarkeit = Math.max(20, (ep === "1965" ? 86 : ep === "1995" ? 66 : 48) - wx * 6);
    const einstiegAlter = 6 + bj;
    return svg(
      640,
      210,
      "Modellvergleich zu Lebensläufen, Wahlfreiheit und Planbarkeit",
      `${panel(6, 6, 628, 198, "panel-bg")}
       ${label(22, 30, `Typischer Berufsstart im Modell: ca. ${fmtDe(einstiegAlter)} Jahre · Wechsel: ${fmtDe(wx)}`, "lbl small strong", "start")}
       ${barRow(22, 68, 596, wahlfreiheit / 100, P.teal, "Wahlfreiheit bei Beruf & Lebensform (Modellwert)", `${fmtDe(wahlfreiheit)} %`)}
       ${barRow(22, 120, 596, planbarkeit / 100, P.amber, "Geradlinige Planbarkeit über Jahrzehnte", `${fmtDe(planbarkeit)} %`)}
       ${labels(22, 166, ep === "1965" ? "Typisch: frühe Spezialisierung, fester Betrieb, frühe Familiengründung" : ep === "heute" ? "Typisch: längere Bildung, Weiterlernen, vielfältige Familienformen" : "Übergangsphase: Ausbau höherer Abschlüsse und erste Flexibilisierung", "lbl tiny muted", "start", 15)}`,
    );
  },
  readout: (s) => {
    const ep = str(s, "epoche");
    const bj = num(s, "bildungsjahre");
    const wx = num(s, "wechsel");
    return `Modell bei Rahmen „${ep}“, ${fmtDe(bj)} Bildungsjahren und ${fmtDe(wx)} Berufswechseln: Längere Bildung und mehr Optionen steigern die Wahlfreiheit, verlangen aber auch höhere Anpassungsfähigkeit gegen Unsicherheit.`;
  },
};

export const gleichheitFallLabor: LabDef = {
  title: "Gleichheits-Prüfstand (Art. 3 GG & AGG)",
  prompt:
    "Untersuche konkrete Fallbeispiele unter den Maßstäben des Gleichheitsgrundsatzes (Art. 3 GG), des AGG und der Generationengerechtigkeit.",
  init: () => ({ fall: "vereinsgeld", pruefMasstab: "willkuer", gegenmassnahme: false }),
  controls: () => [
    {
      type: "choice",
      key: "fall",
      label: "Fallbeispiel",
      options: [
        { value: "vereinsgeld", label: "Nur Jungen gefördert" },
        { value: "betrieb", label: "Absage wegen Herkunft" },
        { value: "sehhilfe", label: "Nachteilsausgleich Schule" },
        { value: "haushalt", label: "Schulden vs. Klimaschutz" },
      ],
    },
    {
      type: "choice",
      key: "pruefMasstab",
      label: "Prüfmaßstab",
      options: [
        { value: "willkuer", label: "Willkürverbot (Art. 3 Abs. 1)" },
        { value: "chancen", label: "Chancengleichheit (Art. 3 Abs. 2/3)" },
        { value: "generationen", label: "Generationengerechtigkeit" },
      ],
    },
    {
      type: "toggle",
      key: "gegenmassnahme",
      label: "Politische bzw. rechtliche Korrektur umsetzen",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe den Nachteilsausgleich bei Sehbeeinträchtigung unter dem Maßstab Chancengleichheit.",
      met: str(s, "fall") === "sehhilfe" && str(s, "pruefMasstab") === "chancen",
    },
    {
      text: "Analysiere den Haushaltsfall am Maßstab Generationengerechtigkeit mit aktivierter Korrektur.",
      met:
        str(s, "fall") === "haushalt" &&
        str(s, "pruefMasstab") === "generationen" &&
        bool(s, "gegenmassnahme"),
    },
    {
      text: "Erkenne den Verstoß bei Bewerbungsabsage wegen Herkunft und aktiviere eine rechtliche Korrektur.",
      met: str(s, "fall") === "betrieb" && bool(s, "gegenmassnahme"),
    },
  ],
  draw: (s) => {
    const fall = str(s, "fall");
    const korr = bool(s, "gegenmassnahme");
    const verfassungsKonform =
      fall === "sehhilfe" ? true : korr;
    const chancenScore = fall === "sehhilfe" ? 90 : korr ? 84 : 25;
    const rechtScore = fall === "sehhilfe" ? 95 : korr ? 90 : 20;
    const col = verfassungsKonform ? P.green : P.red;
    return svg(
      640,
      200,
      "Verfassungs- und Gerechtigkeitsbewertung im Fallbeispiel",
      `${panel(6, 6, 628, 188, "panel-bg")}
       ${label(22, 32, verfassungsKonform ? "Ergebnis: Vereinbar mit Art. 3 GG / Ausgleich wirksam" : "Ergebnis: Kritischer Verstoß oder unfaire Lastenverschiebung", "lbl small strong", "start")}
       ${barRow(22, 70, 596, rechtScore / 100, col, "Rechtliche Zulässigkeit (Art. 3 GG / AGG)", `${fmtDe(rechtScore)} %`)}
       ${barRow(22, 124, 596, chancenScore / 100, P.blue, "Tatsächliche Chancengleichheit für Betroffene", `${fmtDe(chancenScore)} %`)}`,
    );
  },
  readout: (s) => {
    const fall = str(s, "fall");
    const ms = str(s, "pruefMasstab");
    const korr = bool(s, "gegenmassnahme");
    if (fall === "sehhilfe") {
      return `Maßstab ${ms}: Vergrößerte Drucke und Zeitzuschlag sind kein unzulässiges Vorrecht, sondern stellen echte Chancengleichheit für Menschen mit Behinderung her.`;
    }
    if (fall === "betrieb") {
      return korr
        ? "Nach Art. 3 Abs. 3 GG und AGG ist Benachteiligung wegen Herkunft verboten: Anonymisierte Bewerbungen und Beschwerderechte schaffen Abhilfe."
        : "Absage allein wegen Herkunft oder Namen verstößt gegen das AGG und das Leitbild des Art. 3 Abs. 3 GG.";
    }
    if (fall === "haushalt") {
      return korr
        ? "Mit Nachhaltigkeitsprüfung, Schulsanierung und soliden Finanzen werden Lasten fairer zwischen heutigen und künftigen Generationen verteilt."
        : "Einseitige Schulden für laufende Konsumausgaben verschieben Belastungen auf junge und künftige Generationen.";
    }
    return korr
      ? "Gleichberechtigte Sportförderung für Mädchen- und Jungenteams setzt den Auftrag des Art. 3 Abs. 2 GG um."
      : "Ohne sachlichen Grund verletzt einseitige Förderung nach Geschlecht die Gleichberechtigung aus Art. 3 Abs. 2 GG.";
  },
};

export const erhebungQualitaetLab: LabDef = {
  title: "Umfrage- und Diagramm-Qualitätslabor",
  prompt:
    "Prüfe an einer fiktiven Schülerumfrage zu Rollenbildern, wie Stichprobengröße, Fragetechnik, Datenschutz und Achsenwahl die Aussagekraft verändern.",
  init: () => ({ n: 15, suggestiv: true, geburtsdatum: true, achseNull: false }),
  controls: () => [
    {
      type: "range",
      key: "n",
      label: "Stichprobengröße (Anzahl Befragte)",
      min: 10,
      max: 120,
      step: 5,
      format: (v) => `n = ${fmtDe(v)}`,
    },
    {
      type: "toggle",
      key: "suggestiv",
      label: "Suggestivfrage verwenden („Finden Sie nicht auch, dass …?“)",
    },
    {
      type: "toggle",
      key: "geburtsdatum",
      label: "Genaues Geburtsdatum & Klasse zusätzlich abfragen",
    },
    {
      type: "toggle",
      key: "achseNull",
      label: "Y-Achse im Diagramm sauber bei 0 % beginnen lassen",
    },
  ],
  goals: (s) => [
    {
      text: "Erhöhe die Stichprobe auf mindestens 60 Personen und formuliere ohne Suggestivfrage.",
      met: num(s, "n") >= 60 && !bool(s, "suggestiv"),
    },
    {
      text: "Verbessere den Datenschutz, indem du auf die Erhebung des genauen Geburtsdatums verzichtest.",
      met: !bool(s, "geburtsdatum"),
    },
    {
      text: "Stelle ein unverzerrtes Diagramm ein (Y-Achse startet bei 0 %).",
      met: bool(s, "achseNull"),
    },
  ],
  draw: (s) => {
    const n = num(s, "n");
    const sug = bool(s, "suggestiv");
    const geb = bool(s, "geburtsdatum");
    const nullAx = bool(s, "achseNull");
    const valid = sug ? 22 : Math.min(94, 42 + Math.round(n * 0.43));
    const privacy = geb ? 20 : 95;
    const chartFair = nullAx ? 95 : 25;
    // Also draw two miniature comparison bars (Group A 58 %, Group B 50 %) showing axis distortion
    const valA = 58;
    const valB = 50;
    const base = nullAx ? 0 : 45;
    const span = 100 - base;
    const barH = (val: number) => Math.max(4, ((val - base) / span) * 66);
    const hA = barH(valA);
    const hB = barH(valB);
    return svg(
      640,
      244,
      "Qualitätskennwerte und Wirkung der Y-Achse im Umfragediagramm",
      `${panel(6, 6, 628, 232, "panel-bg")}
       ${label(22, 30, `Qualitätscheck (n = ${fmtDe(n)})`, "lbl small strong", "start")}
       ${barRow(22, 62, 370, valid / 100, sug ? P.red : P.teal, "Validität & Aussagekraft", `${fmtDe(valid)} %`)}
       ${barRow(22, 114, 370, privacy / 100, geb ? P.red : P.green, "Datenschutz & Anonymität", geb ? "Gefährdet" : "Geschützt")}
       ${barRow(22, 166, 370, chartFair / 100, nullAx ? P.blue : P.amber, "Diagramm-Ehrlichkeit", nullAx ? "Null-Achse" : "Abgeschnitten")}
       <rect x="418" y="38" width="200" height="176" rx="10" fill="var(--surface)" stroke="var(--line)"/>
       ${label(518, 58, nullAx ? "Achse ab 0 % (fair)" : "Achse ab 45 % (verzerrt)", "lbl tiny strong")}
       <line x1="450" y1="158" x2="594" y2="158" stroke="var(--ink)" stroke-width="1.5"/>
       <rect x="470" y="${158 - hA}" width="40" height="${hA}" rx="4" fill="${P.teal}"/>
       <rect x="536" y="${158 - hB}" width="40" height="${hB}" rx="4" fill="${P.amber}"/>
       ${label(490, 174, "58 %", "lbl tiny strong")}
       ${label(556, 174, "50 %", "lbl tiny strong")}
       ${label(518, 198, "Wirkung von 8 %-Punkten", "lbl tiny muted")}`,
    );
  },
  readout: (s) => {
    const issues: string[] = [];
    if (bool(s, "suggestiv")) issues.push("Suggestivfragen senken die Validität");
    if (num(s, "n") < 40) issues.push("kleine Stichprobe begrenzt Verallgemeinerungen");
    if (bool(s, "geburtsdatum")) issues.push("Geburtsdatum gefährdet Anonymität");
    if (!bool(s, "achseNull")) issues.push("abgeschnittene Y-Achse übertreibt kleine Unterschiede");
    return issues.length === 0
      ? `Starke Erhebung (n = ${fmtDe(num(s, "n"))}): Neutrale Fragen, sparsamer Datenschutz und eine Null-Prozent-Achse sichern hohe Glaubwürdigkeit.`
      : `Achtung (${issues.join("; ")}). Prüfe die Regler, um Validität und Datenschutz zu verbessern.`;
  },
};
