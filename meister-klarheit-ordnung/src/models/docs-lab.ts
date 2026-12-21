import type { LabGoalStatus } from "./flow-lab";

export type DocLegalBasis =
  | "ustg-pflicht"
  | "bgb-frist"
  | "vz-empfehlung"
  | "lebensdokument"
  | "keine-frist";

export type DocDuration = "sofort" | "2-jahre" | "3-jahre" | "5-jahre" | "6-jahre" | "dauerhaft";

export type DocFiling =
  | "jahresordner"
  | "garantie-objekt"
  | "lebensordner"
  | "vorsorgemappe"
  | "papierkorb";

export interface DocCaseSpec {
  readonly id: string;
  readonly title: string;
  readonly roleContext: string;
  readonly summary: string;
  readonly allowedBases: readonly DocLegalBasis[];
  readonly allowedDurations: readonly DocDuration[];
  readonly allowedFilings: readonly DocFiling[];
  readonly ruleNote: string;
}

/**
 * 10 fictional documents from the Alex & Sam household contrasting
 * statutory retention (§ 14b UStG), civil limitation/warranty (§§ 195, 438 BGB),
 * Verbraucherzentrale recommendations, permanent records, and the boundary
 * to the care/power-of-attorney binder ("alternde-eltern").
 */
export const DOC_CASES: readonly DocCaseSpec[] = [
  {
    id: "handwerker-mieter",
    title: "1 · Handwerkerrechnung Bad-Reparatur (Privatperson / Mieter)",
    roleContext: "Alex & Sam privat (Leistung am Grundstück/Wohnung)",
    summary: "Steuerpflichtige Handwerkerrechnung über 420 € für den Austausch einer Armatur.",
    allowedBases: ["ustg-pflicht"],
    allowedDurations: ["2-jahre"],
    allowedFilings: ["jahresordner", "garantie-objekt"],
    ruleNote:
      "§ 14b Abs. 1 Satz 5 UStG verpflichtet Privatpersonen bei Leistungen im Zusammenhang mit einem Grundstück zu 2 Jahren Aufbewahrung ab Schluss des Kalenderjahres der Rechnungsstellung.",
  },
  {
    id: "handwerker-eigentuemer",
    title: "2 · Handwerkerrechnung Heizungswartung (Kontrastfall: Eigentümer / Vermieter)",
    roleContext: "Fiktiver Kontrastfall: Eigentümerin / privater Vermieter",
    summary: "Rechnung über eine größere Instandsetzung an einer vermieteten Eigentumswohnung.",
    allowedBases: ["vz-empfehlung"],
    allowedDurations: ["6-jahre"],
    allowedFilings: ["garantie-objekt", "jahresordner"],
    ruleNote:
      "Über die 2-jährige gesetzliche UStG-Pflicht hinaus empfiehlt die Verbraucherzentrale Eigentümerinnen und privaten Vermietern, Handwerker- und Dienstleistungsrechnungen 6 Jahre aufzubewahren.",
  },
  {
    id: "kassenbon-laptop",
    title: "3 · Kaufbeleg & Rechnung für neues Arbeits-Notebook",
    roleContext: "Kaufvertrag privat (Verbrauchsgüterkauf)",
    summary: "Rechnung über 980 € mit Seriennummer und Kaufdatum für Gewährleistung und Hausrat.",
    allowedBases: ["bgb-frist", "vz-empfehlung"],
    allowedDurations: ["2-jahre"],
    allowedFilings: ["garantie-objekt"],
    ruleNote:
      "Mängelansprüche im Kaufrecht verjähren regelmäßig nach 2 Jahren ab Ablieferung (§ 438 Abs. 1 Nr. 3 BGB); für hochwertige Hausrat-Gegenstände empfiehlt die VZ den Beleg auch länger als Wertnachweis.",
  },
  {
    id: "dach-bauwerk",
    title: "4 · Rechnung für Dach-Abdichtung an einem Bauwerk (Kontrastfall: 5 Jahre)",
    roleContext: "Arbeiten / Baumaterial für ein Bauwerk",
    summary: "Abnahmeprotokoll und Rechnung für die komplette Erneuerung der Dachabdichtung.",
    allowedBases: ["bgb-frist"],
    allowedDurations: ["5-jahre", "6-jahre"],
    allowedFilings: ["garantie-objekt"],
    ruleNote:
      "Bei Bauwerken beträgt die Verjährungsfrist für Mängelansprüche 5 Jahre (§ 438 Abs. 1 Nr. 2 BGB; für Eigentümer empfiehlt die VZ bei Handwerkerrechnungen sogar 6 Jahre).",
  },
  {
    id: "kontoauszuege-privat",
    title: "5 · Private Kontoauszüge & Überweisungsbelege (Miete, Strom)",
    roleContext: "Laufender Privathaushalt Alex & Sam",
    summary: "Digitale oder gedruckte Kontoauszüge als Zahlungsnachweis für wiederkehrende Kosten.",
    allowedBases: ["vz-empfehlung", "bgb-frist"],
    allowedDurations: ["3-jahre"],
    allowedFilings: ["jahresordner"],
    ruleNote:
      "Die Verbraucherzentrale empfiehlt für private Kontoauszüge mindestens 3 Jahre analog zur regelmäßigen Verjährungsfrist (§ 195 BGB).",
  },
  {
    id: "mietvertrag-auszug",
    title: "6 · Alter Mietvertrag, Übergabeprotokoll & Kautionsnachweis (nach Auszug)",
    roleContext: "Beendetes Mietverhältnis",
    summary: "Mietvertrag, Auszugsprotokoll und letzte Nebenkostenabrechnung der früheren Wohnung.",
    allowedBases: ["vz-empfehlung", "bgb-frist"],
    allowedDurations: ["3-jahre"],
    allowedFilings: ["jahresordner", "garantie-objekt"],
    ruleNote:
      "Mietverträge, Übergabeprotokolle, Nebenkostenabrechnungen und Kautionsnachweise laut Verbraucherzentrale noch 3 Jahre nach Mietende bzw. Auszug aufbewahren.",
  },
  {
    id: "geburtsurkunde-zeugnis",
    title: "7 · Geburtsurkunde, Heiratsurkunde & Abschlusszeugnisse",
    roleContext: "Personenstands- und Qualifikationsdokumente",
    summary: "Amtliche Originale für Behörden, Bewerbungen und Familienangelegenheiten.",
    allowedBases: ["lebensdokument"],
    allowedDurations: ["dauerhaft"],
    allowedFilings: ["lebensordner"],
    ruleNote:
      "Urkunden, Zeugnisse und Sozialversicherungs-/Rentenunterlagen gehören dauerhaft (lebenslang) gut geschützt in den zentralen Lebensordner (Verbraucherzentrale).",
  },
  {
    id: "renten-nachweise",
    title: "8 · Jährliche Lohnsteuerbescheinigungen & Rentenversicherungs-Nachweise",
    roleContext: "Altersvorsorge & Rentenklärung",
    summary: "Meldungen zur Sozialversicherung und Jahres-Lohnsteuerbescheinigungen.",
    allowedBases: ["lebensdokument", "vz-empfehlung"],
    allowedDurations: ["dauerhaft"],
    allowedFilings: ["lebensordner"],
    ruleNote:
      "Jährliche Lohnsteuerbescheinigungen und Renten-/Sozialversicherungsnachweise laut Verbraucherzentrale dauerhaft bzw. mindestens bis zum Renteneintritt aufbewahren.",
  },
  {
    id: "werbeflyer-katalog",
    title: "9 · Möbelkatalog, Supermarkt-Prospekt & abgelaufener Gutschein",
    roleContext: "Unerwünschte Briefkasten-Post",
    summary: "Ungefragte Werbepost ohne Vertrag, Rechnung oder Frist.",
    allowedBases: ["keine-frist"],
    allowedDurations: ["sofort"],
    allowedFilings: ["papierkorb"],
    ruleNote:
      "Ohne Vertrag, Rechnung oder Rechtswirkung direkt an der Tür bzw. am Posteingang ins Altpapier — so wächst erst gar kein Papierstapel.",
  },
  {
    id: "vorsorgevollmacht-eltern",
    title: "10 · Vorsorgevollmacht & Patientenverfügung (Abgrenzung zur Vorsorgemappe)",
    roleContext: "Notfall- & Vertretungsdokumente (Brücke zu „Alternde Eltern“)",
    summary: "Unterzeichnete Vorsorgevollmacht und Patientenverfügung für medizinische/rechtliche Notfälle.",
    allowedBases: ["lebensdokument"],
    allowedDurations: ["dauerhaft"],
    allowedFilings: ["vorsorgemappe"],
    ruleNote:
      "Dauerhaft aufbewahren, aber klar getrennt vom Alltags-Jahresordner in einer für Vertrauenspersonen auffindbaren Vorsorgemappe ablegen (Vertiefung im Lernpfad „Alternde Eltern“).",
  },
];

export interface DocsLabInput {
  readonly caseId: string;
  readonly basis: DocLegalBasis;
  readonly duration: DocDuration;
  readonly filing: DocFiling;
}

export interface DocsLabResult {
  readonly docCase: DocCaseSpec;
  readonly basisOk: boolean;
  readonly durationOk: boolean;
  readonly filingOk: boolean;
  readonly allOk: boolean;
  readonly issues: readonly string[];
  readonly notes: readonly string[];
}

export const INITIAL_DOCS_INPUT: DocsLabInput = {
  caseId: "handwerker-mieter",
  basis: "keine-frist",
  duration: "sofort",
  filing: "papierkorb",
};

export function findDocCase(id: string): DocCaseSpec {
  return DOC_CASES.find((c) => c.id === id) ?? DOC_CASES[0];
}

export function evaluateDocs(input: DocsLabInput): DocsLabResult {
  const c = findDocCase(input.caseId);
  const issues: string[] = [];
  const notes: string[] = [];

  const basisOk = c.allowedBases.includes(input.basis);
  const durationOk = c.allowedDurations.includes(input.duration);
  const filingOk = c.allowedFilings.includes(input.filing);

  if (!basisOk) {
    if (c.id === "handwerker-mieter") {
      issues.push(
        "Falsch eingeordnet: Bei Handwerkerleistungen am Grundstück besteht für Privatpersonen eine echte gesetzliche Pflicht nach § 14b Abs. 1 Satz 5 UStG (keine bloße Empfehlung).",
      );
    } else if (c.id === "handwerker-eigentuemer") {
      issues.push(
        "Für Eigentümer und private Vermieter geht die 6-Jahres-Frist über § 14b UStG (2 Jahre) hinaus — sie ist eine wichtige Praxisempfehlung der Verbraucherzentrale.",
      );
    } else if (c.allowedBases.includes("lebensdokument")) {
      issues.push(
        "Dieses Dokument ist ein dauerhaft wichtiges Lebens- bzw. Vorsorgedokument — keine kurzfristige Verjährungs- oder Werbepost.",
      );
    } else if (c.allowedBases.includes("keine-frist")) {
      issues.push(
        "Werbepost und alte Kataloge haben weder gesetzliche Pflicht noch Verjährungsfrist — sofort aussortieren!",
      );
    } else {
      issues.push(
        "Trenne sauber zwischen gesetzlicher Pflicht (§ 14b UStG), zivilrechtlicher Verjährung/Gewährleistung (§§ 195, 438 BGB) und Verbraucherzentrale-Empfehlung.",
      );
    }
  }

  if (!durationOk) {
    if (input.duration === "sofort" && !c.allowedDurations.includes("sofort")) {
      issues.push(
        "Vorsicht — nicht sofort wegwerfen! Dieses Dokument trägt eine konkrete Aufbewahrungspflicht, Gewährleistungs- oder Nachweisfrist.",
      );
    } else if (c.id === "handwerker-mieter") {
      issues.push(
        "Nach § 14b UStG beträgt die gesetzliche Mindestfrist für Privatpersonen genau 2 Jahre (ab Schluss des Kalenderjahres der Rechnungsstellung).",
      );
    } else if (c.id === "handwerker-eigentuemer") {
      issues.push(
        "Für Eigentümer und private Vermieter empfiehlt die Verbraucherzentrale bei Handwerkerrechnungen 6 Jahre (nicht nur 2 Jahre).",
      );
    } else if (c.id === "dach-bauwerk") {
      issues.push(
        "Bei Bauwerken beträgt die zivilrechtliche Mängelverjährung 5 Jahre (§ 438 Abs. 1 Nr. 2 BGB; Eigentümer-Empfehlung der VZ: 6 Jahre) — 2 Jahre wären zu kurz!",
      );
    } else if (c.allowedDurations.includes("dauerhaft")) {
      issues.push(
        "Urkunden, Rentennachweise und Vorsorgedokumente werden dauerhaft (lebenslang) aufbewahrt — eine befristete Vernichtung nach 2–6 Jahren riskiert unersetzliche Nachweise.",
      );
    } else if (c.allowedDurations.includes("3-jahre")) {
      issues.push(
        "Orientierung an der regelmäßigen Verjährungsfrist (§ 195 BGB) bzw. VZ-Empfehlung: mindestens 3 Jahre aufbewahren.",
      );
    } else if (c.allowedDurations.includes("2-jahre")) {
      issues.push(
        "Für reguläre Kauf-Mängelansprüche (§ 438 Abs. 1 Nr. 3 BGB) gilt die 2-Jahres-Mindestfrist ab Ablieferung.",
      );
    } else {
      issues.push("Werbepost braucht keine Aufbewahrungsfrist — sofort entsorgen.");
    }
  }

  if (!filingOk) {
    if (input.filing === "papierkorb" && !c.allowedFilings.includes("papierkorb")) {
      issues.push(
        "Wichtige Belege und Urkunden gehören keinesfalls in den Papierkorb — sondern geordnet in den passenden Ordner.",
      );
    } else if (c.id === "vorsorgevollmacht-eltern") {
      issues.push(
        "Abgrenzung beachten: Vorsorgevollmacht und Patientenverfügung gehören separat und auffindbar in die Vorsorgemappe (Thema „Alternde Eltern“), nicht versteckt im Alltagsordner.",
      );
    } else if (c.allowedFilings.includes("lebensordner")) {
      issues.push(
        "Originale wie Urkunden, Zeugnisse und Rentennachweise gehören sicher in den dauerhaften Lebensordner (getrennt von befristeten Jahresbelegen).",
      );
    } else if (c.allowedFilings.includes("garantie-objekt") && !c.allowedFilings.includes("jahresordner")) {
      issues.push(
        "Kauf-, Garantie- und Bauwerksbelege am besten gebündelt in der Garantie-/Objektmappe ablegen, damit sie bei Reklamation oder Hausrat-Schaden sofort griffbereit sind.",
      );
    } else if (c.allowedFilings.includes("papierkorb")) {
      issues.push(
        "Unverbindliche Werbung gehört direkt ins Altpapier (bei persönlichen Daten auf Schreiben zuvor schreddern) — nicht in den Ordner.",
      );
    } else {
      issues.push(
        "Ordne das Dokument dem passenden Ablageort zu: befristete Zahlungsbelege in den Jahresordner, Garantie-/Objektunterlagen in die Objektmappe, Urkunden in den Lebensordner.",
      );
    }
  }

  const allOk = basisOk && durationOk && filingOk;
  if (allOk) {
    notes.push("Sauber eingeordnet: Rechtsgrundlage, Mindestfrist und Ablageort passen exakt zusammen.");
  }

  return {
    docCase: c,
    basisOk,
    durationOk,
    filingOk,
    allOk,
    issues,
    notes,
  };
}

export function evaluateDocsGoals(input: DocsLabInput): readonly LabGoalStatus[] {
  const ev = evaluateDocs(input);
  return [
    {
      id: "ustg-private-duty",
      label:
        "Gesetzliche Pflicht erkennen: Fall 1 (Handwerkerrechnung Privatperson) sauber als §-14b-UStG-Pflicht mit 2 Jahren Frist einordnen.",
      reached:
        input.caseId === "handwerker-mieter" &&
        input.basis === "ustg-pflicht" &&
        input.duration === "2-jahre" &&
        ev.allOk,
    },
    {
      id: "owner-vs-private-contrast",
      label:
        "Kontrastfall Eigentümer/Bauwerk lösen: Fall 2 (Eigentümer/Vermieter, 6 Jahre VZ) oder Fall 4 (Bauwerk, 5 Jahre § 438 BGB) vollständig korrekt ablegen.",
      reached:
        (input.caseId === "handwerker-eigentuemer" || input.caseId === "dach-bauwerk") &&
        ev.allOk,
    },
    {
      id: "separate-vorsorgemappe",
      label:
        "Vorsorgemappe sauber abgrenzen: Fall 10 (Vorsorgevollmacht & Patientenverfügung) dauerhaft und getrennt in der Vorsorgemappe verorten.",
      reached:
        input.caseId === "vorsorgevollmacht-eltern" &&
        input.duration === "dauerhaft" &&
        input.filing === "vorsorgemappe" &&
        ev.allOk,
    },
  ];
}
