import { fmt } from "../exercises/format";
import { TRACKS, type ExerciseGenerator, type Stage } from "../model/types";
import { STAGE_ICONS } from "../ui/icons";
import { computeProjectSchedule, erpInvoiceGross, mrpNetRequirement } from "../lab/computing";
import {
  labErpFibuGeschaeftsfaelle,
  labErpFibuStammdaten,
  labErpMaproVernetzung,
  labErpMrp,
  labOoaUml,
  labProjektEvaluation,
  labProjektGantt,
  labSimulationGraphen,
  labVorgehensmodelle,
  labWirkungsplan,
} from "../lab/labs-mod-erp-proj";
import { buildLesson, cases, cc, explain, numberField } from "./helpers";

const ALL_TRACKS = [...TRACKS.W, ...TRACKS.T];
const W_ONLY_TRACKS = [...TRACKS.W];

// ─── Exercise Generators for Stages 12–16 ───────────────────────────────────

const exBegrenztesWachstum: ExerciseGenerator = {
  id: "mod-begrenzt-schritt",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let s = 1000;
    let b0 = 200;
    let kPct = 20;
    for (let i = 0; i < 8; i++) {
      s = rng.pick([500, 1000]);
      b0 = rng.pick([100, 200, 300]);
      kPct = level === 1 ? rng.pick([10, 20, 25]) : rng.pick([20, 30, 50]);
      prompt =
        level === 1
          ? `In einem Modell für begrenztes Wachstum (Kapazitätsgrenze S = ${s}, Wachstumsfaktor k = ${fmt(kPct / 100, 2)}) beträgt der Bestand zum Zeitpunkt t = 0 genau B(0) = ${b0}. Berechne den Bestand B(1) = B(0) + k · (S − B(0)).`
          : `Eine Simulation bildet die Marktsättigung für ein neues Produkt ab: Maximale Kundenzahl S = ${s}, aktueller Bestand B(0) = ${b0}, jährliche Sättigungsrate k = ${kPct} %. Welchen Bestand liefert die Simulation nach einem Schritt (t = 1)?`;
      if (prompt !== previousPrompt) break;
    }
    const delta = (kPct / 100) * (s - b0);
    const b1 = b0 + delta;
    return {
      prompt,
      given: [`Kapazitätsgrenze S = ${s}`, `Startbestand B(0) = ${b0}`, `Faktor k = ${fmt(kPct / 100, 2)}`],
      formulaHint: `B(1) = ${b0} + ${fmt(kPct / 100, 2)} · (${s} − ${b0})`,
      fields: [
        numberField("Bestand B(1) =", b1, "", 1, {
          slips: [
            { value: delta, hint: "Das ist erst der Zuwachs ΔB – addiere ihn noch zum Startbestand B(0)." },
            { value: b0 + (kPct / 100) * b0, hint: "Du hast exponentiell mit k·B(0) gerechnet statt begrenzt mit k·(S − B(0))." },
          ],
        }),
      ],
      steps: [
        `Freie Kapazität: S − B(0) = ${s} − ${b0} = ${s - b0}.`,
        `Zuwachs im ersten Schritt: ΔB = ${fmt(kPct / 100, 2)} · ${s - b0} = ${fmt(delta, 1)}.`,
        `Neuer Bestand: B(1) = ${b0} + ${fmt(delta, 1)} = <strong>${fmt(b1, 1)}</strong>.`,
      ],
    };
  },
};

const exErpFibuRechnung: ExerciseGenerator = {
  id: "erp-fibu-brutto",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let netto = 1500;
    for (let i = 0; i < 8; i++) {
      netto = rng.int(2, 9) * 250;
      prompt =
        level === 1
          ? `Im ERP-System wird eine Ausgangsrechnung über ${fmt(netto, 2)} € netto (+ 19 % USt) an einen Debitor gebucht. Welcher Betrag wird im Soll des Kontos Forderungen gebucht?`
          : `Ein Industriebetrieb erhält eine Eingangsrechnung über Rohstoffe im Nettowert von ${fmt(netto, 2)} € zuzüglich 19 % Vorsteuer. Welcher Bruttobetrag entsteht im Haben des Kreditorenkontos (Verbindlichkeiten)?`;
      if (prompt !== previousPrompt) break;
    }
    const inv = erpInvoiceGross(netto, 19);
    return {
      prompt,
      given: [`Nettobetrag = ${fmt(inv.net, 2)} €`, "Steuersatz = 19 %"],
      formulaHint: "Brutto = Netto · 1,19 (Soll-Summe = Haben-Summe).",
      fields: [
        numberField("Bruttobetrag =", inv.gross, "€", 2, {
          absTolerance: 0.02,
          slips: [
            { value: inv.vat, hint: "Das ist nur der Steuerbetrag (19 %) – gesucht ist der volle Bruttobetrag." },
          ],
        }),
      ],
      steps: [
        `Steueranteil (19 %): ${fmt(inv.net, 2)} € · 0,19 = ${fmt(inv.vat, 2)} €.`,
        `Bruttobetrag: ${fmt(inv.net, 2)} € + ${fmt(inv.vat, 2)} € = ${fmt(inv.gross, 2)} €.`,
        `Buchungswert auf Personen-/Bestandskonto: <strong>${fmt(inv.gross, 2)} €</strong>.`,
      ],
    };
  },
};

const exErpMrpRechnen: ExerciseGenerator = {
  id: "erp-mrp-netto",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let brutto = 120;
    let lager = 40;
    let offen = 20;
    let sicherheit = 15;
    for (let i = 0; i < 8; i++) {
      brutto = rng.int(5, 14) * 10;
      lager = rng.int(1, 6) * 10;
      offen = rng.int(1, 3) * 10;
      sicherheit = level === 1 ? 10 : rng.pick([15, 20, 25]);
      if (brutto + sicherheit <= lager + offen) continue;
      prompt =
        level === 1
          ? `Ein ERP-Lauf ermittelt: Bruttobedarf = ${brutto} Stk., Sicherheitsbestand = ${sicherheit} Stk., Lagerbestand = ${lager} Stk., offene Bestellungen = ${offen} Stk. Berechne den Nettobedarf.`
          : `Für einen Kundenauftrag werden ${brutto} Baugruppen benötigt; zusätzlich verlangt die Disposition ${sicherheit} Stück als Sicherheitsbestand. Auf Lager liegen ${lager} Stück, und eine bereits ausgelöste Bestellung bringt noch ${offen} Stück. Wie viele Stück muss das ERP-System neu bestellen?`;
      if (prompt !== previousPrompt) break;
    }
    const ans = mrpNetRequirement(brutto, lager, offen, sicherheit);
    return {
      prompt,
      given: [
        `Bruttobedarf: ${brutto} Stk., Sicherheitsbestand: ${sicherheit} Stk.`,
        `Lagerbestand: ${lager} Stk., offene Bestellungen: ${offen} Stk.`,
      ],
      formulaHint: "Nettobedarf = Bruttobedarf + Sicherheitsbestand − Lagerbestand − offene Bestellungen.",
      fields: [
        numberField("Nettobedarf =", ans, "Stk.", 0, {
          slips: [
            { value: Math.max(0, brutto - lager - offen), hint: "Du hast den Sicherheitsbestand vergessen zu addieren!" },
            { value: Math.max(0, brutto + sicherheit - lager), hint: "Du hast die offenen Bestellungen noch nicht abgezogen!" },
          ],
        }),
      ],
      steps: [
        `Gesamtbedarf inkl. Sicherheit: ${brutto} + ${sicherheit} = ${brutto + sicherheit} Stk.`,
        `Bereits gedeckt: ${lager} + ${offen} = ${lager + offen} Stk.`,
        `Nettobedarf: ${brutto + sicherheit} − ${lager + offen} = <strong>${ans} Stk.</strong>`,
      ],
    };
  },
};

const exGanttDauer: ExerciseGenerator = {
  id: "proj-gantt-dauer",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let a = 2;
    let e = 2;
    let b = 4;
    let f = 3;
    let t = 2;
    for (let i = 0; i < 8; i++) {
      a = rng.int(1, 3);
      e = rng.int(1, 3);
      b = rng.int(2, 6);
      f = rng.int(2, 6);
      if (b === f) f = b === 6 ? 4 : b + 1;
      t = rng.int(1, 3);
      prompt =
        level === 1
          ? `Ein IT-Projekt hat folgende Phasen: Analyse (${a} Wo.), Entwurf (${e} Wo.), danach parallel Datenbank (${b} Wo.) und Oberfläche (${f} Wo.), abschließend Test (${t} Wo.). Berechne die minimale Gesamtdauer in Wochen.`
          : `Für die Projektplanung im Gantt-Diagramm folgen aufeinander: Analyse (${a} Wo.) → Entwurf (${e} Wo.) → parallele Umsetzung (Backend ${b} Wo. und Frontend ${f} Wo.) → Abnahmetest (${t} Wo.). Bestimme die Gesamtdauer entlang des kritischen Pfads.`;
      if (prompt !== previousPrompt) break;
    }
    const sched = computeProjectSchedule(a, e, b, f, t);
    return {
      prompt,
      given: [
        `Sequenziell: Analyse ${a} Wo., Entwurf ${e} Wo., Test ${t} Wo.`,
        `Parallel: Datenbank (${b} Wo.) und Oberfläche (${f} Wo.)`,
      ],
      formulaHint: "Bei parallelen Arbeitspaketen zählt immer die längere Dauer: max(Datenbank, Oberfläche).",
      fields: [
        numberField("Gesamtdauer =", sched.totalWeeks, "Wo.", 0, {
          slips: [
            { value: a + e + b + f + t, hint: "Du hast die beiden parallelen Arbeitspakete addiert statt das Maximum zu nehmen!" },
            { value: a + e + Math.min(b, f) + t, hint: "Der Test kann erst starten, wenn BEIDE parallelen Pakete fertig sind – nimm das Maximum!" },
          ],
        }),
      ],
      steps: [
        `Parallele Phase dauert max(${b}; ${f}) = ${Math.max(b, f)} Wochen.`,
        `Kritischer Pfad: ${a} + ${e} + ${Math.max(b, f)} + ${t}.`,
        `Minimale Gesamtdauer: <strong>${sched.totalWeeks} Wochen</strong>.`,
      ],
    };
  },
};

// ─── Stages 12–16 Definitions ───────────────────────────────────────────────

export const STAGES_MOD_ERP_PROJ: Stage[] = [
  {
    id: "modellbildung",
    stageNumber: 12,
    module: "12",
    title: "Modellbildung und Simulation",
    subtitle: "Reale Systeme analysieren, Wirkungspläne erstellen, simulieren und bewerten",
    icon: STAGE_ICONS.modellbildung,
    badgeTitle: "Modellbildung",
    hours: 16,
    lbByPath: { W: "12" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 16 Std. · optional (W, IW, S, ABU, GH)",
    lessons: [
      buildLesson("modellbildung", "12", 1, {
        id: "inf12-mod-wirkungsplan-systeme",
        tracks: W_ONLY_TRACKS,
        lbByPath: { W: "12" },
        lehrplan: "Inf12 LB 12 (W, IW, S, ABU, GH · optional): Modellbildung und Simulation",
        title: "Systemanalyse, Wortmodell, Kausaldiagramm und Wirkungsplan",
        subtitle: "Reale Vorgänge aus Ökonomie, Ökologie und Technik schrittweise abstrahieren",
        why: "Bevor ein Computer komplexe Vorgänge wie Zinsentwicklung, Epidemien oder Ökosysteme simulieren kann, müssen ihre wesentlichen Wirkbeziehungen und Rückkopplungen sauber modelliert werden.",
        conceptDiagram: {
          title: "Schrittweise Konkretisierung eines Modells",
          caption: "Von der Beobachtung der Wirklichkeit über das Wortmodell bis zum Flussdiagramm.",
          layout: "flow",
          parts: [
            {
              id: "wort",
              shortLabel: "Wortmodell",
              title: "Systemanalyse & Wortmodell",
              summary: "Relevante Einflussgrößen identifizieren, Unwichtiges weglassen (Abstraktion) und kausale Zusammenhänge in klaren Wenn-dann-Sätzen formulieren.",
              example: "„Je größer das Kapital, desto höher die jährlichen Zinsen.“",
            },
            {
              id: "kausal",
              shortLabel: "Kausaldiagramm",
              title: "Wirkungsplan mit + und −",
              summary: "Gerichtete Pfeile zeigen gleichsinnige (+) und gegensinnige (−) Wirkungen und machen positive (verstärkende) oder negative (ausgleichende) Rückkopplungen sichtbar.",
              example: "Kapital →(+) Zinsen →(+) Kapital bildet eine positive Rückkopplungsschleife.",
            },
            {
              id: "fluss",
              shortLabel: "Flussdiagramm",
              title: "Zustands-, Flussgrößen & Parameter",
              summary: "Trennt Bestandsgrößen (Rechtecke, z. B. Kapital) von Änderungsraten (Flüsse) und Parametern (Zinssatz) – direkt bereit für die Modellbildungssoftware.",
              example: "Zufluss Zinsen = (p / 100) · Kapital füllt den Bestand Kapital.",
            },
          ],
        },
        html: explain(
          [
            "Ein <strong>Modell</strong> ist eine vereinfachte, zweckgerichtete Abbildung eines realen Systems aus Ökonomie (z. B. <strong>Verzinsung</strong>), Ökologie (z. B. <strong>Räuber-Beute-Modell</strong>) oder Technik (z. B. <strong>freier Fall</strong>). Du beginnst mit der <em>Systemanalyse</em> und formulierst ein <strong>Wortmodell</strong>, das die entscheidenden kausalen Zusammenhänge benennt.",
            "Im nächsten Schritt zeichnest du ein <strong>Kausaldiagramm</strong> (auch <strong>Wirkungsplan</strong>): Ein Pfeil mit <code>+</code> bedeutet eine <em>gleichsinnige</em> Wirkung (‚mehr A führt zu mehr B‘), ein Pfeil mit <code>−</code> eine <em>gegensinnige</em> Wirkung (‚mehr A führt zu weniger B‘). Bildet ein Pfeilkreis eine geschlossene Schleife, entsteht eine <strong>Rückkopplung</strong>: Eine <em>positive Rückkopplung</em> verstärkt sich selbst (exponentielles Wachstum), eine <em>negative Rückkopplung</em> wirkt ausgleichend und stabilisiert das System.",
            "Für die Umsetzung in einer Modellbildungssoftware überführst du den Wirkungsplan in ein <strong>Flussdiagramm</strong> (System Dynamics): <em>Zustandsgrößen</em> (Bestände wie Kapital oder Beutepopulation) ändern sich über <em>Flussgrößen</em> (Zu- und Abflüsse pro Zeitschritt), gesteuert durch <em>Parameter</em> (z. B. Zinssatz oder Geburtenrate).",
          ],
          "Im Wirkungsplan eines Marktes mit Sättigungsgrenze <code>S</code> gilt: <code>Bestand →(−) freie Kapazität →(+) Zuwachs →(+) Bestand</code>. Weil genau ein Minuszeichen im Kreis liegt, entsteht eine negative Rückkopplung: Das Wachstum bremst sich selbst ab.",
          "Systemanalyse → Wortmodell → Kausaldiagramm/Wirkungsplan (+ / −) → Flussdiagramm (Bestände & Flüsse). Positive Rückkopplung verstärkt, negative Rückkopplung stabilisiert.",
        ),
        rule: "Modellierungskette: Reales System → Wortmodell → Kausaldiagramm/Wirkungsplan (+/−) → Flussdiagramm (Zustands- und Flussgrößen).",
        terms: [
          ["Wirkungsplan / Kausaldiagramm", "Gerichtete Pfeile mit + (gleichsinnig) und − (gegensinnig)", "macht Rückkopplungsschleifen sichtbar"],
          ["Positive vs. negative Rückkopplung", "Selbstverstärkung vs. Selbstregulierung", "entscheidet über Wachstum, Sättigung oder Schwingung"],
          ["Flussdiagramm (Bestand/Fluss)", "Zustandsgröße + Zu-/Abflüsse + Parameter", "Brücke zur numerischen Simulation"],
        ],
        quiz: [
          "In einem geschlossenen Wirkungskreis wirken zwei Pfeile: ‚Mehr Beute führt zu mehr Räubern (+)‘ und ‚Mehr Räuber führen zu weniger Beute (−)‘. Welche Art von Rückkopplung liegt vor?",
          "Eine negative (ausgleichende) Rückkopplung, die mit Verzögerung zu Schwingungen führt",
          "Eine rein positive (unbegrenzt verstärkende) Rückkopplung",
          "Gar keine Rückkopplung, weil es nur zwei Größen sind",
          "Eine ungerade Anzahl von Minuszeichen in der Schleife ergibt eine negative, gegensteuernde Rückkopplung; im Räuber-Beute-System erzeugt die Verzögerung charakteristische Schwingungen.",
        ],
        lab: labWirkungsplan,
        exercises: [
          cases(
            "rueckkopplung-erkennen",
            [
              cc("Je mehr Menschen ein Produkt empfehlen, desto mehr neue Käufer finden es; je mehr Käufer es gibt, desto mehr Empfehlungen entstehen. Welche Rückkopplung liegt vor?", "Positive (selbstverstärkende) Rückkopplung", ["Negative (ausgleichende) Rückkopplung", "Keine kausale Verbindung"], "Beide Pfeile wirken gleichsinnig (+ und +), der Prozess schaukelt sich selbst hoch.", "Trage die Vorzeichen (+ oder −) an beide Pfeile an."),
              cc("In einem Flussdiagramm zur Kapitalverzinsung: Was ist die Zustandsgröße (Bestand) und was ist die Flussgröße (Änderungsrate)?", "Zustandsgröße: Kapital; Flussgröße: jährliche Zinsgutschrift", ["Zustandsgröße: Zinssatz; Flussgröße: Bankname", "Zustandsgröße: Zinsgutschrift; Flussgröße: Kapital"], "Zustandsgrößen lassen sich zu einem festen Zeitpunkt messen (Bestand), Flussgrößen beschreiben die Veränderung pro Zeiteinheit.", "Was ist ein Bestand zu einem Zeitpunkt und was fließt pro Jahr hinzu?"),
            ],
            [
              cc("Ein Heizungsthermostat misst die Raumtemperatur: Steigt die Temperatur über den Sollwert, sinkt die Heizleistung (−); geringere Heizleistung lässt die Temperatur wieder sinken (+). Welches Systemverhalten folgt daraus?", "Negative Rückkopplung – die Temperatur pendelt sich stabil am Sollwert ein", ["Unbegrenztes exponentielles Aufheizen", "Dauerhafter Abfall auf 0 °C"], "Negative Rückkopplung regelt Abweichungen zurück auf das Gleichgewicht.", "Multipliziere die Wirkungs-Vorzeichen im geschlossenen Kreis."),
              cc("Warum lässt du bei einem ersten Wortmodell zum freien Fall zunächst Wind, Erdkrümmung und Luftfeuchtigkeit weg?", "Bewusste Abstraktion: Du beschränkst dich auf die wesentlichen Einflussgrößen und erweiterst das Modell erst, wenn die Abweichung zu groß ist", ["Weil Computer maximal zwei Variablen verarbeiten können", "Weil Luftwiderstand in der Realität nicht existiert"], "Gute Modellierung beginnt einfach, prüft am realen System und verfeinert gezielt.", "Was bedeutet Abstraktion in der Modellbildung?"),
            ],
          ),
          cases(
            "modellstufen-zuordnen",
            [
              cc("In welcher Reihenfolge konkretisierst du ein Simulationsmodell systematisch?", "Systemanalyse → Wortmodell → Kausaldiagramm/Wirkungsplan → Flussdiagramm & Modellgleichungen", ["Modellgleichungen → Systemanalyse → Wortmodell", "Simulation → Systemanalyse → Kausaldiagramm"], "Du arbeitest dich von der verbalen Problembeschreibung schrittweise bis zur rechnerischen Form vor.", "Welcher Schritt steht ganz am Anfang jeder Modellierung?"),
              cc("Was unterscheidet einen Parameter (z. B. Zinssatz p = 5 %) von einer Zustandsgröße (z. B. Kapital K)?", "Der Parameter bleibt während eines Simulationslaufs als Stellgröße fest (oder wird variiert), während sich die Zustandsgröße in jedem Zeitschritt ändert", ["Parameter können niemals Zahlen sein", "Zustandsgrößen verändern sich während der Simulation nicht"], "Über Parameter untersuchst du verschiedene Szenarien (‚Was wäre wenn?‘).", "Welche Größe änderst du vor dem Lauf als Szenario-Einstellung?"),
            ],
            [
              cc("In einer Schule soll das Modell ‚Ausbreitung einer Grippewelle‘ entworfen werden. Welche drei Bestandskategorien bilden das klassische Grundmodell?", "Anfällige (S), Infizierte (I) und Genesene (R) mit Übergangsflüssen Ansteckung und Genesung", ["Klassenräume, Stühle und Kreide", "Nur eine einzige konstante Zahl ohne Flüsse"], "Die Aufteilung in Bestände mit Übergangsflüssen erklärt Anstieg, Höhepunkt und Abklingen der Welle.", "Welche Bestände ändern sich im Verlauf einer Ansteckungswelle?"),
              cc("Warum ist ein Kausaldiagramm allein noch nicht direkt vom Computer simulierbar?", "Weil es nur die Richtung (+ / −) zeigt, aber noch keine konkreten Zahlenwerte, Startbestände und Modellgleichungen enthält", ["Weil Kausaldiagramme nur für Biologie gelten", "Weil Computer keine Pfeile lesen können"], "Erst Flussdiagramm, Startwerte und Gleichungen machen ein Modell rechenbar.", "Was fehlt dem qualitativen Kausaldiagramm für eine numerische Rechnung?"),
            ],
          ),
        ],
      }),
      buildLesson("modellbildung", "12", 2, {
        id: "inf12-mod-simulation-bewertung",
        tracks: W_ONLY_TRACKS,
        lbByPath: { W: "12" },
        lehrplan: "Inf12 LB 12 (W, IW, S, ABU, GH · optional): Modellbildung und Simulation",
        title: "Simulation, Modelltypen und kritische Bewertung",
        subtitle: "Parameter variieren, typische Graphenverläufe deuten und Modelle an der Realität prüfen",
        why: "Jede Simulation ist nur so gut wie ihre Annahmen – wer typische Verläufe (exponentiell, begrenzt, periodisch, quadratisch) erkennt und kritisch mit der Wirklichkeit abgleicht, lässt sich von trügerischen Prognosen nicht täuschen.",
        conceptDiagram: {
          title: "Grundlegende Modelltypen & ihre Graphen",
          caption: "Schon die Form des Graphen verrät die innere Struktur des simulierten Systems.",
          layout: "cycle",
          parts: [
            {
              id: "typen",
              shortLabel: "Modelltypen",
              title: "Typische Graphenverläufe erkennen",
              summary: "Linear (konstante Änderung), exponentiell (immer steiler), begrenzt/logistisch (Sättigung bei S), quadratisch (Parabel s = ½·g·t²), periodisch (Räuber-Beute-Schwingung).",
              example: "Zinseszins wächst exponentiell; Marktsättigung flacht an S ab.",
            },
            {
              id: "sim",
              shortLabel: "Parameter variieren",
              title: "Simulation in Modellbildungssoftware",
              summary: "Durch schrittweise Berechnung (t → t + Δt) und systematische Variation einzelner Parameter lassen sich Szenarien gefahrlos durchspielen.",
              example: "Wie verändert ein Zinssatz von 4 % vs. 8 % das Kapital nach 10 Jahren?",
            },
            {
              id: "valid",
              shortLabel: "Kritisch bewerten",
              title: "Validierung am realen System",
              summary: "Simulationsergebnisse mit realen Messdaten vergleichen, Grenzen (z. B. fehlender Luftwiderstand, vereinfachte Konstanten) benennen und Modell bei Bedarf verfeinern.",
              example: "Das Fallmodell s = ½·g·t² weicht bei einem Fallschirm stark ab → Luftwiderstand ergänzen!",
            },
          ],
        },
        html: explain(
          [
            "Nach dem Übertragen deines Modells in eine <strong>Anwendungssoftware zur Modellbildung</strong> (oder Tabellenkalkulation) führst du <strong>Simulationen unter Parametervariation</strong> durch: Der Rechner bestimmt den neuen Zustand Schritt für Schritt aus dem vorherigen Zustand (numerische Simulation) – für einfache Modelle lassen sich die Werte auch mit <strong>analytischen Lösungen</strong> vergleichen (z. B. <code>K(t) = K₀ · (1 + p/100)ᵗ</code> oder <code>s(t) = ½ · g · t²</code>).",
            "Du erkennst die <strong>grundlegenden Modelltypen</strong> unmittelbar am Verlauf ihrer Graphen: <em>Exponentielles Wachstum</em> (immer steilere Kurve, z. B. Zinseszins), <em>begrenztes Wachstum</em> (flacht gegen eine Kapazitätsgrenze <code>S</code> ab), <em>quadratisches Wachstum</em> (Parabel beim freien Fall ohne Luftreibung) und <em>gekoppelte Schwingungen</em> (zeitversetzte Wellen beim <strong>Räuber-Beute-Modell</strong>).",
            "Der wichtigste Schritt ist die <strong>kritische Überprüfung und Bewertung</strong>: Vergleiche die Kurve mit der Realität! Jedes Modell vereinfacht – unbegrenztes exponentielles Wachstum bricht in realen Märkten oder Ökosystemen irgendwann ab, und beim freien Fall großer Höhen bremst der Luftwiderstand bis zur Endgeschwindigkeit. Gute Modellierer benennen diese Gültigkeitsgrenzen offen.",
          ],
          "Begrenztes Wachstum mit Kapazität <code>S = 1.000</code>, Startwert <code>B(0) = 100</code> und Rate <code>k = 0,25</code>: Nach Schritt 1 gilt <code>B(1) = 100 + 0,25 · (1.000 − 100) = 325</code>; nach Schritt 2 folgt <code>325 + 0,25 · (1.000 − 325) = 493,75</code>. Der Zuwachs wird kleiner, je näher der Bestand an 1.000 rückt.",
          "Erkenne Modelltypen am Graphen (exponentiell, begrenzt, quadratisch, oszillierend), untersuche Effekte per Parametervariation und validiere jedes Modell kritisch an den Grenzen der Realität.",
        ),
        rule: "Typische Graphen: exponentiell (steiler), begrenzt (Sättigung S), quadratisch (Parabel), Räuber-Beute (phasenverschobene Schwingung) – immer kritisch an der Realität validieren!",
        terms: [
          ["Parametervariation", "Gezieltes Verändern einer Stellgröße pro Lauf", "zeigt Empfindlichkeit (Sensitivität) des Modells"],
          ["Validierung", "Abgleich der Simulation mit realen Daten", "deckt Vereinfachungen und Gültigkeitsgrenzen auf"],
          ["Schrittweite Δt", "Zeitabstand zwischen zwei Rechenschritten", "zu großes Δt erzeugt numerische Ungenauigkeiten"],
        ],
        quiz: [
          "Im Räuber-Beute-Modell steigt die Beutepopulation stark an. Wie verhält sich die Kurve der Räuberpopulation typischerweise?",
          "Sie steigt zeitversetzt (phasenverschoben) ebenfalls an und erreicht ihr Maximum erst nach dem Beutemaximum",
          "Sie fällt sofort dauerhaft auf null",
          "Beide Kurven sind exakte Geraden ohne Schwingung",
          "Mehr Beute führt verzögert zu mehr Räubern; erst wenn die vielen Räuber die Beute dezimieren, sinkt danach auch die Räuberzahl wieder.",
        ],
        lab: labSimulationGraphen,
        exercises: [
          exBegrenztesWachstum,
          cases(
            "modell-validierung",
            [
              cc("Ein Simulationsmodell für den freien Fall liefert nach 20 Sekunden mit <code>s = ½ · 9,81 · t²</code> fast 2.000 m Fallstrecke und eine Geschwindigkeit von 196 m/s (über 700 km/h) für einen Fallschirmspringer. Wie bewertest du das Modell?", "Das Modell ist für diesen Fall zu stark vereinfacht, weil es den Luftwiderstand vernachlässigt – es muss um eine geschwindigkeitsabhängige Bremskraft erweitert werden", ["Das Modell ist exakt, weil Computer nie falsche Annahmen treffen", "Die Gravitation muss in der Simulation auf 0 gesetzt werden"], "Der Abgleich mit der Realität zeigt sofort, wo die Vereinfachung ihre Gültigkeitsgrenze überschreitet.", "Welcher reale physikalische Einfluss fehlt in s = ½·g·t²?"),
              cc("Welcher Modelltyp passt zu einer Kurve, die anfangs steil steigt, dann immer flacher wird und sich von unten einer festen Obergrenze nähert?", "Begrenztes Wachstum (Sättigungsmodell)", ["Exponentielles Wachstum", "Periodisches Räuber-Beute-Modell"], "Die abnehmende Steigung Richtung Kapazitätsgrenze S ist das Kennzeichen begrenzten Wachstums.", "Wie verläuft die Steigung bei Sättigung?"),
            ],
            [
              cc("Du willst in einer Simulation prüfen, wie stark der Zinssatz p das Endkapital beeinflusst. Wie gehst du methodisch sauber vor?", "Nur den Parameter p schrittweise variieren und Startkapital sowie Laufzeit konstant halten (Ceteris-paribus-Prinzip)", ["Alle Parameter gleichzeitig zufällig ändern", "Auf die Simulation verzichten und raten"], "Nur wenn genau ein Parameter variiert wird, lässt sich die Ursache der Ergebnisänderung eindeutig zuordnen.", "Wie isolierst du den Einfluss eines einzelnen Parameters?"),
              cc("In einer numerischen Simulation des begrenzten Wachstums wählt jemand eine riesige Zeitschrittweite Δt = 10 Jahre und erhält plötzlich Werte oberhalb der Kapazitätsgrenze S. Was ist passiert?", "Numerischer Diskretisierungsfehler durch zu großes Δt – eine kleinere Schrittweite bildet die stetige Kurve viel genauer ab", ["Die Kapazitätsgrenze S gilt für Computer nicht", "Das Modell hat sich spontan in ein exponentielles Modell verwandelt"], "Bei zu großen Zeitschritten ‚überschießt‘ die lineare Schrittnäherung die wahre Lösung.", "Welche Rolle spielt die Zeitschrittweite Δt bei numerischer Simulation?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "ooa",
    stageNumber: 13,
    module: "13",
    title: "Objektorientierte Analyse",
    subtitle: "Fachliche Anforderungen in Klassen-, Use-Case- und Aktivitätsdiagramme übersetzen",
    icon: STAGE_ICONS.ooa,
    badgeTitle: "OO-Analyse",
    hours: 8,
    lbByPath: { W: "13" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 8 Std. · optional (W, IW, S, ABU, GH)",
    lessons: [
      buildLesson("ooa", "13", 1, {
        id: "inf12-ooa-klassen-usecase",
        tracks: W_ONLY_TRACKS,
        lbByPath: { W: "13" },
        lehrplan: "Inf12 LB 13 (W, IW, S, ABU, GH · optional): Objektorientierte Analyse",
        title: "Anforderungen analysieren: Klassen-, Use-Case- und Aktivitätsdiagramm",
        subtitle: "Statische Strukturen und dynamische Abläufe mit UML-Diagrammen erfassen",
        why: "Die meisten teuren Softwarefehler entstehen durch missverstandene Anforderungen – die objektorientierte Analyse klärt mit genormten UML-Diagrammen präzise, was das System leisten muss.",
        conceptDiagram: {
          title: "Drei UML-Diagramme der Objektorientierten Analyse",
          caption: "Use-Case (Wer tut was?), Klassendiagramm (Welche Objekte?), Aktivitätsdiagramm (Welcher Ablauf?).",
          layout: "hub",
          parts: [
            {
              id: "uc",
              shortLabel: "Use-Case-Diagramm",
              title: "Anwendungsfälle & Akteure",
              summary: "Erfasst aus Benutzersicht alle Akteure außerhalb der Systemgrenze und die erwarteten Anwendungsfälle (Ovale), inkl. «include» / «extend».",
              example: "Akteur Kunde nutzt ‚Fahrrad ausleihen‘ (inkl. «include» ‚Bezahlen‘).",
            },
            {
              id: "kd",
              shortLabel: "Klassendiagramm",
              title: "Objekte, Attribute, Methoden & Assoziationen",
              summary: "Leitet aus der Fachbeschreibung Klassen, deren Merkmale und ihre Assoziationen mit Multiplizitäten (1, 0..*, 1..*) ab.",
              example: "Kunde (1) — (0..*) Ausleihe (0..*) — (1) Fahrrad.",
            },
            {
              id: "ad",
              shortLabel: "Aktivitätsdiagramm",
              title: "Dynamische Abläufe & Verzweigungen",
              summary: "Modelliert Schrittfolgen, Entscheidungen (Rauten mit Bedingungen in [Klammern]), Parallelität und Start-/Endknoten.",
              example: "QR-Code scannen → [Rad frei?] → Schloss öffnen oder Defekt melden.",
            },
          ],
        },
        html: explain(
          [
            "In der <strong>objektorientierten Analyse (OOA)</strong> untersuchst du eine fachliche Aufgabenstellung aus dem Lebens- oder Betriebsumfeld noch <em>unabhängig</em> von einer bestimmten Programmiersprache. Ziel ist ein präzises, gemeinsames Verständnis zwischen Auftraggebern und Entwicklerinnen über die Anforderungen an das Softwaresystem.",
            "Für die <strong>statische Struktur</strong> leitest du aus der Problembeschreibung Objekte, Klassen, Attribute, Methoden und ihre Beziehungen (<strong>Assoziationen</strong> mit Multiplizitäten wie <code>1</code> oder <code>0..*</code>) ab und stellst sie im <strong>UML-Klassendiagramm</strong> dar. Als Faustregel liefern Substantive häufig Klassen oder Attribute und Verben mögliche Methoden.",
            "Für die <strong>dynamischen Abläufe</strong> und Nutzerinteraktionen ergänzt du grafische Verhaltensmodelle: Das <strong>Use-Case-Diagramm</strong> zeigt Akteure außerhalb der Systemgrenze und ihre Anwendungsfälle (inkl. <code>«include»</code> für zwingende Teilfälle). Das <strong>Aktivitätsdiagramm</strong> beschreibt den zeitlich-logischen Ablauf eines Prozesses mit Aktionen, Verzweigungen (<code>[Bedingung]</code>), Start- und Endknoten.",
          ],
          "Im Fahrradverleih identifiziert die OOA zuerst den Akteur <code>Kunde</code> und die Use Cases <code>Fahrrad ausleihen</code> sowie <code>Fahrrad zurückgeben</code>. Daraus entstehen die Klassen <code>Kunde</code>, <code>Ausleihe</code> und <code>Fahrrad</code> (Assoziationen <code>1 : 0..*</code>) sowie ein Aktivitätsdiagramm für den Scan- und Prüfablauf.",
          "Die OOA verbindet statische Struktur (UML-Klassendiagramm mit Assoziationen) und dynamisches Verhalten (Use-Case- und Aktivitätsdiagramm), um Anforderungen eindeutig festzuhalten.",
        ),
        rule: "OOA mit UML: Use-Case (Akteure & Anforderungen) + Klassendiagramm (Klassen, Attribute, Methoden, Assoziationen) + Aktivitätsdiagramm (dynamischer Ablauf).",
        terms: [
          ["Use-Case-Diagramm", "Akteure (Strichmännchen), Systemgrenze, Anwendungsfälle (Ovale)", "fasst funktionale Anforderungen aus Nutzersicht zusammen"],
          ["Assoziation & Multiplizität", "Beziehung zwischen Klassen (z. B. 1 zu 0..*)", "zeigt, wie viele Objekte einander zugeordnet sind"],
          ["Aktivitätsdiagramm", "Startpunkt, Aktionen, Verzweigungsraute [Guard], Endpunkt", "modelliert dynamische Prozessabläufe"],
        ],
        quiz: [
          "Welches UML-Diagramm eignet sich am besten, um den schrittweisen Ablauf einer Online-Bestellung einschließlich Verzweigungen (z. B. Zahlung erfolgreich / abgelehnt) darzustellen?",
          "Aktivitätsdiagramm",
          "Reines Klassendiagramm ohne Methoden",
          "Tabellenkalkulation",
          "Das Aktivitätsdiagramm ist das dynamische UML-Ablaufmodell für Aktionsfolgen und Verzweigungen.",
        ],
        lab: labOoaUml,
        exercises: [
          cases(
            "ooa-uml-wahl",
            [
              cc("Du willst einem Auftraggeber auf einer einzigen Übersichtsfolie zeigen, welche Nutzergruppen (Kunde, Mitarbeiter, Admin) welche Funktionen vom neuen Buchungssystem erwarten. Welches UML-Diagramm wählst du?", "Use-Case-Diagramm (Anwendungsfalldiagramm)", ["Aktivitätsdiagramm für eine einzelne Schleife", "Netzwerktopologie-Plan"], "Use-Case-Diagramme bündeln Akteure und Anwendungsfälle klar innerhalb einer Systemgrenze.", "Welches Diagramm zeigt Akteure und Anwendungsfälle?"),
              cc("Zwischen <code>Kunde</code> und <code>Ausleihe</code> steht im Klassendiagramm an Kunde die <code>1</code> und an Ausleihe die <code>0..*</code>. Was bedeutet das fachlich?", "Jede Ausleihe gehört zu genau einem Kunden, und ein Kunde kann null, eine oder beliebig viele Ausleihen haben", ["Jeder Kunde muss mindestens 10 Ausleihen durchführen", "Eine Ausleihe gehört gleichzeitig zu beliebig vielen Kunden"], "Die Multiplizität steht jeweils an der Zielseite der Assoziation.", "Lies die Zahl am anderen Ende der Verbindungslinie."),
            ],
            [
              cc("Im Use-Case-Diagramm eines Ticketshops muss bei jedem ‚Ticket buchen‘ zwingend ‚Zahlung prüfen‘ ausgeführt werden. Welche Beziehung verbindest du zwischen beiden Use Cases?", "«include»-Pfeil von ‚Ticket buchen‘ zu ‚Zahlung prüfen‘", ["Vererbung zwischen Akteur und Datenbank", "Gar keine Verbindung, da beide unabhängig sind"], "«include» markiert einen verpflichtend eingebundenen Teil-Anwendungsfall; «extend» wäre eine optionale Erweiterung.", "Ist ‚Zahlung prüfen‘ Pflichtbestandteil oder optional?"),
              cc("In einer Fachbeschreibung steht: ‚Ein Mitglied reserviert einen Seminarraum für ein Datum; bei Überschneidung wird ein Alternativtermin vorgeschlagen.‘ Welche UML-Kombination deckt Struktur UND Ablauf vollständig ab?", "Klassendiagramm (Mitglied, Reservierung, Seminarraum mit Assoziationen) plus Aktivitätsdiagramm (Prüfung [frei?] → buchen / Alternative vorschlagen)", ["Ausschließlich ein Use-Case-Oval ohne Klassen und ohne Ablauf", "Nur ein einzelnes Attribut datum : String"], "Erst Strukturmodell und dynamisches Ablaufmodell zusammen erfassen Objekte und Geschäftslogik vollständig.", "Welche Sicht zeigt Objekte/Beziehungen und welche den Prüfablauf?"),
            ],
          ),
          cases(
            "ooa-klassen-ableiten",
            [
              cc("Warum stehen Akteure im Use-Case-Diagramm immer AUSSERHALB des Systemrechtecks?", "Weil Akteure (Menschen oder Fremdsysteme) von außen mit dem zu entwickelnden System interagieren und nicht Teil seines Codes sind", ["Weil Akteure im Rechteck keinen Platz haben", "Weil Akteure nicht am System beteiligt sind"], "Das Rechteck markiert exakt die Systemgrenze zwischen Innen (Systemfunktionen) und Außen (Umwelt/Akteure).", "Was trennt das große Rechteck im Use-Case-Diagramm?"),
              cc("Was stellt eine Raute im UML-Aktivitätsdiagramm dar?", "Eine Verzweigung (Entscheidung) oder Zusammenführung mit Bedingungen in eckigen Klammern, z. B. [frei]", ["Eine Datenbanktabelle", "Einen menschlichen Akteur"], "Rauten lenken den Kontrollfluss anhand von Wächterbedingungen (Guards).", "Welches Symbol kennen wir auch schon aus dem PAP für Entscheidungen?"),
            ],
            [
              cc("Ein Team zeichnet im Klassendiagramm eine direkte Assoziation zwischen <code>Student</code> (0..*) und <code>Pruefung</code> (0..*), muss aber zusätzlich pro Prüfungsversuch eine Note und ein Datum speichern. Wie löst du das in der OOA?", "Eine eigene Fachklasse (oder Assoziationsklasse) ‚Pruefungsversuch‘ mit Attributen note und datum zwischen Student und Pruefung einführen", ["Die Note als Liste in der Klasse Student speichern", "Auf die Speicherung des Datums verzichten"], "Merkmale, die erst aus der Kombination zweier Objekte entstehen, gehören in eine eigene Verbindungs-/Fachklasse.", "Wohin gehören Attribute, die nur für eine konkrete Paarung gelten?"),
              cc("Worin unterscheidet sich die Objektorientierte Analyse (OOA) vom späteren objektorientierten Entwurf / der Implementierung?", "Die OOA klärt sprachunabhängig die fachlichen Anforderungen (WAS soll das System leisten?), Entwurf & Code klären die technische Umsetzung (WIE in Java/C#/SQL?)", ["In der OOA schreibt man sofort fertigen Maschinencode", "Die OOA verzichtet vollständig auf Diagramme"], "Die saubere Trennung verhindert, dass technische Details die fachliche Klärung mit dem Kunden überdecken.", "Unterscheide ‚Was (fachlich)‘ und ‚Wie (technisch)‘."),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "erp-fibu",
    stageNumber: 14,
    module: "14",
    title: "ERP-Systeme – Finanzbuchhaltung",
    subtitle: "Integrierte Unternehmenssoftware, Mandant, Stammdaten und FiBu-Geschäftsfälle",
    icon: STAGE_ICONS.erpFibu,
    badgeTitle: "ERP Finanzbuchhaltung",
    hours: 8,
    lbByPath: { W: "14", T: "12" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 8 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("erp-fibu", "14", 1, {
        id: "inf12-erp-fibu-stammdaten",
        tracks: ALL_TRACKS,
        lbByPath: { W: "14", T: "12" },
        lehrplan: "Inf12 LB 14 (W, IW, S, ABU, GH · optional) · LB 12 (T · optional): ERP-Systeme – Finanzbuchhaltung",
        title: "Integrierte Unternehmenssoftware (IUS) und Stammdaten",
        subtitle: "Nutzen integrierter Datenhaltung bewerten und Debitoren, Kreditoren sowie Artikel im Mandanten anlegen",
        why: "In modernen Unternehmen verbinden ERP-Systeme Einkauf, Lager, Verkauf und Finanzbuchhaltung über eine gemeinsame Datenbasis – fehlerfreie Stammdaten sind dafür das unverzichtbare Fundament.",
        conceptDiagram: {
          title: "Grundprinzip einer Integrierten Unternehmenssoftware",
          caption: "Ein Mandant, eine zentrale Datenbank und sauber gepflegte Stammdaten für alle Module.",
          layout: "hub",
          parts: [
            {
              id: "ius",
              shortLabel: "Integrierte Datenhaltung",
              title: "Zentrale ERP-Datenbank statt Insellösungen",
              summary: "Alle Module (Einkauf, Lager, Vertrieb, FiBu) greifen in Echtzeit auf denselben Datenbestand zu – keine Mehrfacheingabe, keine Medienbrüche.",
              example: "Adressänderung im Vertrieb wirkt sofort auch auf Rechnungen der FiBu.",
            },
            {
              id: "mandant",
              shortLabel: "Mandant",
              title: "Abgeschlossener Unternehmensbereich im ERP",
              summary: "Ein Mandant trennt rechtlich und organisatorisch eigenständige Firmen (mit eigenem Kontenrahmen, Nummernkreisen und Stammdaten) sauber im selben ERP-System.",
              example: "Mandant 100 = Modellunternehmen der Klasse.",
            },
            {
              id: "stamm",
              shortLabel: "Stammdaten",
              title: "Debitoren, Kreditoren und Artikel",
              summary: "Langfristig gültige Grunddaten, die vor der Bearbeitung von Geschäftsfällen im Mandanten angelegt werden (inkl. Zahlungsbedingungen und Sachkonten-Zuordnung).",
              example: "Debitor (Kunde), Kreditor (Lieferant), Artikel (Preis, Steuersatz, Erlöskonto).",
            },
          ],
        },
        html: explain(
          [
            "Eine <strong>Integrierte Unternehmenssoftware (IUS)</strong> – meist <strong>ERP-System</strong> (Enterprise Resource Planning) genannt – bildet sämtliche betrieblichen <strong>Geschäftsprozesse</strong> (Einkauf, Lager, Produktion, Vertrieb, Finanzbuchhaltung) modular auf einer <em>einzigen gemeinsamen Datenbank</em> ab.",
            "Der betriebswirtschaftliche Nutzen dieser <strong>integrierten Datenhaltung</strong> ist enorm: Statt getrennter Insellösungen mit ständigem Abtippen und veralteten Listen (Medienbrüchen) wird jedes Datum nur einmal erfasst und steht sofort allen berechtigten Modulen aktuell zur Verfügung. Das senkt Fehlerquoten, beschleunigt Durchlaufzeiten und liefert jederzeit tagesaktuelle Kennzahlen – erfordert allerdings auch sorgfältige Pflege, Schulung und klare Berechtigungen.",
            "Innerhalb eines bestehenden <strong>Mandanten</strong> (abgegrenzte Unternehmens-Einheit im ERP) legst du vor dem Buchen zunächst die <strong>Stammdaten</strong> an: <strong>Debitoren</strong> (Kunden mit Anschrift, Zahlungsziel, Forderungskonto), <strong>Kreditoren</strong> (Lieferanten mit Bankverbindung, Skontokonditionen, Verbindlichkeitskonto) sowie <strong>Artikel</strong> (Bezeichnung, Steuersatz, Preis, Bestands- und Erlöskonto).",
          ],
          "Wird der Debitor <code>D-1040 Berger GmbH</code> mit Zahlungsziel ‚30 Tage netto‘ im Mandanten 100 angelegt, übernehmen sowohl das Vertriebsmodul (Auftrag, Rechnung) als auch die Finanzbuchhaltung (Forderungskonto 2400, Mahnwesen) diese Daten automatisch und konsistent.",
          "Ein ERP-System (IUS) vermeidet Medienbrüche durch zentrale Datenhaltung über alle Module. Saubere Stammdaten (Debitoren, Kreditoren, Artikel) im Mandanten sind Voraussetzung für jeden Geschäftsfall.",
        ),
        rule: "IUS/ERP = modulare Software mit zentraler Datenhaltung im Mandanten; Stammdaten (Debitoren = Kunden, Kreditoren = Lieferanten, Artikel) bilden die Basis aller Geschäftsprozesse.",
        terms: [
          ["IUS / ERP-System", "Integrierte Unternehmenssoftware über alle Abteilungen", "vermeidet Redundanz und Medienbrüche"],
          ["Mandant", "Organisatorisch getrennte Firma im ERP-System", "eigene Stammdaten, Konten und Belege"],
          ["Debitor vs. Kreditor", "Kunde (Forderung) vs. Lieferant (Verbindlichkeit)", "Personenkonten im Nebenbuch der FiBu"],
        ],
        quiz: [
          "Was unterscheidet einen Debitor von einem Kreditor in einem ERP-System?",
          "Ein Debitor ist ein Kunde (es entstehen Forderungen), ein Kreditor ist ein Lieferant (es entstehen Verbindlichkeiten)",
          "Ein Debitor ist ein Lagerartikel, ein Kreditor ein Softwaremodul",
          "Beide Begriffe bezeichnen ausschließlich Bankkonten",
          "Debitor = Schuldner (Kunde, der uns Geld schuldet); Kreditor = Gläubiger (Lieferant, dem wir Geld schulden).",
        ],
        lab: labErpFibuStammdaten,
        exercises: [
          cases(
            "erp-nutzen-stammdaten",
            [
              cc("In einem Betrieb ohne ERP tippt die Buchhaltung jede Verkaufsrechnung aus dem Vertriebsprogramm manuell noch einmal ab. Welches Problem beseitigt eine IUS hier direkt?", "Medienbrüche, doppelte Datenerfassung und daraus entstehende Übertragungsfehler", ["Die Notwendigkeit, Steuersätze gesetzlich zu beachten", "Die Datensicherung des Servers"], "Integrierte Datenhaltung überträgt Belegdaten direkt vom Vertriebs- ins FiBu-Modul.", "Was fällt weg, wenn Vertrieb und FiBu dieselbe Datenbank nutzen?"),
              cc("Welche Daten gehören zu den Stammdaten (und NICHT zu den Bewegungsdaten)?", "Name, Anschrift, IBAN und Zahlungsbedingungen eines Lieferanten (Kreditor)", ["Eine einzelne Ausgangsrechnung vom 14.12.2026", "Eine einmalige Lagerentnahme von 5 Stück"], "Stammdaten gelten langfristig über viele Vorgänge hinweg; Belege und Buchungen sind Bewegungsdaten.", "Unterscheide langfristige Grunddaten von einzelnen Vorgangsbelegen."),
            ],
            [
              cc("Warum ist eine sorgfältige Stammdatenpflege in einem ERP-System noch kritischer als in einer einzelnen Insellösung?", "Weil sich ein Fehler im Stammsatz (z. B. falscher Steuersatz am Artikel) sofort automatisch auf alle angeschlossenen Module und Rechnungen auswirkt", ["Weil Stammdaten im ERP nie korrigiert werden dürfen", "Weil ein ERP nur maximal 10 Stammdaten speichert"], "Hohe Integration multipliziert sowohl die Vorteile sauberer Daten als auch die Folgen falscher Stammdaten.", "Was passiert, wenn alle Module automatisch auf denselben falschen Stammsatz zugreifen?"),
              cc("Ein Konzern betreibt zwei rechtlich getrennte Tochtergesellschaften auf demselben ERP-Server. Wie werden deren Buchhaltungen und Stammdaten sauber getrennt?", "Durch zwei getrennte Mandanten im ERP-System", ["Durch Speichern aller Daten in einer einzigen ungetrennten Tabelle", "Durch Abschalten der Benutzerrechte"], "Mandantenfähigkeit trennt Datenbestände verschiedener Unternehmen sicher auf derselben ERP-Installation.", "Welcher ERP-Begriff bezeichnet eine eigenständige Firmeneinheit im System?"),
            ],
          ),
          cases(
            "erp-module-zuordnen",
            [
              cc("Welcher Stammsatz verknüpft einen Artikel im ERP-System mit der Finanzbuchhaltung?", "Die Hinterlegung von Steuersatz sowie Bestands- und Erlös-/Aufwandskonto direkt im Artikelstamm", ["Ausschließlich ein Produktfoto", "Die Farbe der Verpackung"], "Durch die Kontenfindung im Artikelstamm kann das ERP beim Verkauf oder Einkauf automatisch korrekt buchen.", "Woher weiß das ERP-System, auf welches Erlöskonto ein Artikel gebucht wird?"),
              cc("Wo werden neue Lieferanten im Mandanten einer IUS angelegt?", "Als Kreditoren-Stammsatz im Modul Einkauf / Finanzbuchhaltung", ["Als Debitoren-Stammsatz im Vertrieb", "In den Druckertreibern des Betriebssystems"], "Lieferanten sind Kreditoren (Gläubiger).", "Welche Personenkonten-Art entspricht Lieferanten?"),
            ],
            [
              cc("Bei der Einführung eines ERP-Systems klagt ein kleines Unternehmen über hohe Einführungs- und Schulungskosten. Wie bewertest du den betriebswirtschaftlichen Nutzen abgewogen?", "Kurzfristig hohe Investitions- und Anpassungskosten stehen langfristig schnelleren Prozessen, geringerer Fehlerquote und besserer Entscheidungsgrundlage gegenüber", ["ERP-Systeme lohnen sich grundsätzlich nie", "ERP-Systeme verursachen keinerlei Einführungsaufwand"], "Eine realistische Bewertung wägt Einführungsaufwand, Abhängigkeit und Prozessanpassung gegen den dauerhaften Integrationsnutzen ab.", "Betrachte sowohl Aufwand/Risiko als auch langfristigen Nutzen."),
              cc("Ein Kunde zieht um und meldet seine neue Adresse. Im ERP-System wird sie im Debitor-Stammsatz aktualisiert. Was gilt für die nächste Rechnung und Mahnung?", "Beide übernehmen sofort die neue Adresse automatisch ohne weitere Eingabe", ["Die FiBu muss die Adresse trotzdem noch in drei weiteren Dateien ändern", "Alte bereits gestellte Rechnungen werden unzulässig rückwirkend gelöscht"], "Neue Belege lesen den aktuellen Stammsatz; historische gebuchte Belege bleiben revisionssicher erhalten.", "Wie wirkt sich eine Stammdatenänderung auf neue vs. alte Belege aus?"),
            ],
          ),
        ],
      }),
      buildLesson("erp-fibu", "14", 2, {
        id: "inf12-erp-fibu-geschaeftsfaelle",
        tracks: ALL_TRACKS,
        lbByPath: { W: "14", T: "12" },
        lehrplan: "Inf12 LB 14 (W, IW, S, ABU, GH · optional) · LB 12 (T · optional): ERP-Systeme – Finanzbuchhaltung",
        title: "Geschäftsfälle in der Finanzbuchhaltung bearbeiten",
        subtitle: "Module anwenden, automatische Soll-Haben-Buchungen prüfen und Geschäftsfälle auswerten",
        why: "Im ERP-System löst jeder betriebliche Beleg – etwa eine Eingangs- oder Ausgangsrechnung – automatisch Buchungen im Haupt- und Nebenbuch aus; wer die dahinterliegende Logik versteht, erkennt Buchungsfehler sofort.",
        conceptDiagram: {
          title: "Vom Geschäftsfall zur FiBu-Auswertung im ERP",
          caption: "Beleg erfassen, automatisch ausgeglichen buchen und Offene Posten auswerten.",
          layout: "flow",
          parts: [
            {
              id: "beleg",
              shortLabel: "1. Beleg erfassen",
              title: "Eingangs- oder Ausgangsrechnung",
              summary: "Keine Buchung ohne Beleg: Debitor/Kreditor, Datum, Nettobetrag und Steuersatz werden im passenden ERP-Modul erfasst.",
              example: "Ausgangsrechnung an D-1040 über 1.000,00 € netto + 19 % USt.",
            },
            {
              id: "buchung",
              shortLabel: "2. Soll = Haben",
              title: "Automatische doppelte Buchführung",
              summary: "Das ERP bucht zeitgleich auf Personen- (Nebenbuch) und Sachkonten (Hauptbuch); die Summe im Soll ist stets exakt gleich der Summe im Haben.",
              example: "Soll: Forderungen 1.190,00 € | Haben: Umsatzerlöse 1.000,00 € + USt 190,00 €.",
            },
            {
              id: "auswertung",
              shortLabel: "3. Auswerten",
              title: "Offene Posten (OP), Journal & GuV",
              summary: "Abgeschlossene und offene Geschäftsfälle lassen sich sofort in OP-Listen, Summen- und Saldenlisten, Umsatzsteuer-Voranmeldung und GuV auswerten.",
              example: "Nach Zahlungseingang auf Bank wird der Offene Posten von D-1040 ausgeglichen.",
            },
          ],
        },
        html: explain(
          [
            "Wenn du im ERP-System einen <strong>Geschäftsfall</strong> bearbeitest – etwa den Verkauf von Waren auf Ziel (<em>Ausgangsrechnung</em>) oder den Einkauf von Rohstoffen auf Ziel (<em>Eingangsrechnung</em>) –, nutzt du die Fachmodule des Mandanten. Aus den gewählten Stammdaten (Debitor/Kreditor, Artikel, Steuersatz) erzeugt das System automatisch den vollständigen Buchungsbeleg.",
            "Dabei gilt wie in der klassischen Finanzbuchhaltung das Grundprinzip der doppelten Buchführung: <strong>Keine Buchung ohne Beleg</strong> und <strong>Summe Soll = Summe Haben</strong>. Bei einer Ausgangsrechnung über <code>1.000,00 €</code> netto (<code>19 % USt = 190,00 €</code>) bucht das ERP im Soll <code>2400 Forderungen 1.190,00 €</code> und im Haben <code>5000 Umsatzerlöse 1.000,00 €</code> sowie <code>4800 Umsatzsteuer 190,00 €</code>. Bei einer Eingangsrechnung entsprechend <code>Aufwendungen + Vorsteuer (Soll)</code> an <code>Verbindlichkeiten (Haben)</code>.",
            "Anschließend <strong>wertest</strong> du abgeschlossene und offene Geschäftsfälle direkt im System aus: Die <em>Offene-Posten-Liste (OP-Liste)</em> zeigt unbezahlte Kunden- und Lieferantenrechnungen (Basis für Mahn- und Zahlungslauf); Buchungsjournal, Summen- und Saldenliste sowie Erfolgsrechnung liefern sofort Überblick über Liquidität und Erfolg.",
          ],
          "Ausgangsrechnung über <code>2.500,00 €</code> netto (+ 19 % USt = <code>475,00 €</code>): Soll <code>Forderungen 2.975,00 €</code> = Haben <code>Umsatzerlöse 2.500,00 € + USt 475,00 € = 2.975,00 €</code>. Geht die Überweisung ein, bucht das ERP <code>Bank an Forderungen 2.975,00 €</code> und schließt den Offenen Posten.",
          "Im ERP-System löst jeder Beleg eine ausgeglichene Soll-Haben-Buchung im Neben- und Hauptbuch aus und aktualisiert Offene-Posten-Listen sowie Finanz-Auswertungen in Echtzeit.",
        ),
        rule: "Keine Buchung ohne Beleg; Soll = Haben; Ausgangsrechnung: Forderungen an Erlöse + USt; Eingangsrechnung: Aufwand + Vorsteuer an Verbindlichkeiten; Ausgleich über OP-Liste.",
        terms: [
          ["Offener Posten (OP)", "Noch unbezahlte Forderung oder Verbindlichkeit", "wird durch Zahlungseingang/-ausgang ausgeglichen"],
          ["Umsatzsteuer vs. Vorsteuer", "Steuer auf Verkäufe (Haben) vs. Einkäufe (Soll)", "werden in der USt-Voranmeldung miteinander verrechnet"],
          ["Belegprinzip", "Jeder Buchungssatz verweist auf einen eindeutigen Beleg", "gewährleistet Nachvollziehbarkeit (GoBD)"],
        ],
        quiz: [
          "Welcher Buchungssatz entsteht im ERP-System bei einer Eingangsrechnung über Rohstoffe (1.000 € netto + 190 € Vorsteuer) auf Ziel?",
          "Aufwendungen für Rohstoffe (1.000 €) und Vorsteuer (190 €) im Soll an Verbindlichkeiten (1.190 €) im Haben",
          "Verbindlichkeiten (1.190 €) im Soll an Umsatzerlöse (1.000 €) und Umsatzsteuer (190 €) im Haben",
          "Bank (1.190 €) im Soll an Forderungen (1.190 €) im Haben",
          "Beim Einkauf auf Ziel entstehen Aufwand und Vorsteuer im Soll sowie eine Verbindlichkeit gegenüber dem Kreditor im Haben (Soll = Haben = 1.190 €).",
        ],
        lab: labErpFibuGeschaeftsfaelle,
        exercises: [
          exErpFibuRechnung,
          cases(
            "erp-fibu-auswerten",
            [
              cc("Ein Kunde begleicht seine offene Rechnung über 1.190 € per Banküberweisung. Wie wird dieser Vorgang im ERP verbucht und was ändert sich in der OP-Liste?", "Bank (Soll) an Forderungen / Debitor (Haben) 1.190 €; der Offene Posten gilt als ausgeglichen", ["Umsatzerlöse werden noch einmal um 1.190 € erhöht", "Die ursprüngliche Rechnung wird gelöscht"], "Die Zahlung tauscht Forderung gegen Bankguthaben (Aktivtausch) und schließt den Offenen Posten revisionssicher.", "Was passiert mit der Forderung, wenn der Kunde bezahlt?"),
              cc("Warum darf eine bereits festgeschriebene fehlerhafte Buchung in einem ERP-System nicht einfach spurlos gelöscht werden?", "Wegen der Revisionssicherheit (GoBD): Korrekturen erfolgen nachvollziehbar über eine Stornobuchung und Neubuchung", ["Weil die Taste Entf in ERP-Programmen defekt ist", "Weil Stornobuchungen mehr Speicherplatz sparen"], "Jede Änderung im Rechnungswesen muss lückenlos prüfbar bleiben.", "Wie korrigierst du Fehler in der Buchhaltung ordnungsgemäß?"),
            ],
            [
              cc("In der OP-Liste der Debitoren stehen drei überfällige Rechnungen eines Stammkunden über insgesamt 8.400 €. Welche betriebliche Auswertung und Maßnahme unterstützt das ERP-Modul direkt?", "Automatischer Mahnvorschlag (Mahnwesen) und Prüfung des Kreditlimits vor neuen Lieferungen", ["Automatisches Löschen des Kundenstammsatzes", "Umwandlung des Debitors in einen Artikel"], "Die OP-Auswertung verbindet FiBu direkt mit Risikosteuerung und Mahnwesen.", "Welche Folgeaktion stützt sich auf überfällige Offene Posten?"),
              cc("Ein Betrieb bucht in einem Monat 4.750 € Umsatzsteuer aus Verkäufen und 2.850 € Vorsteuer aus Einkäufen. Welche Aussage für die ERP-Steuerauswertung stimmt?", "Es ergibt sich eine Umsatzsteuer-Zahllast von 1.900 € an das Finanzamt (4.750 € − 2.850 €)", ["Das Finanzamt erstattet 7.600 €", "Umsatzsteuer und Vorsteuer werden nicht verrechnet"], "Zahllast = Umsatzsteuer − Vorsteuer = 4.750 € − 2.850 € = 1.900 €.", "Bilde die Differenz aus vereinnahmter USt und gezahlter Vorsteuer."),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "erp-mapro",
    stageNumber: 15,
    module: "15",
    title: "ERP-Systeme – Material- und Produktionswirtschaft",
    subtitle: "Beschaffung, Produktion, Absatz, Stücklisten, Ressourcen und MRP-Disposition",
    icon: STAGE_ICONS.erpMapro,
    badgeTitle: "ERP Material & Produktion",
    hours: 16,
    lbByPath: { W: "15", T: "13" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 16 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("erp-mapro", "15", 1, {
        id: "inf12-erp-mapro-vernetzung",
        tracks: ALL_TRACKS,
        lbByPath: { W: "15", T: "13" },
        lehrplan: "Inf12 LB 15 (W, IW, S, ABU, GH · optional) · LB 13 (T · optional): ERP-Systeme – Material- und Produktionswirtschaft",
        title: "Wertschöpfungskette, Stücklisten und Ressourcen-Stammdaten",
        subtitle: "Beschaffung, Produktion und Absatz mit der Finanzbuchhaltung vernetzen",
        why: "Ein Produktionsbetrieb kann nur pünktlich liefern, wenn Materialbeschaffung, Fertigungskapazitäten, Versand und Finanzbuchhaltung exakt aufeinander abgestimmt sind.",
        conceptDiagram: {
          title: "Vernetzte Wertschöpfung im ERP-System",
          caption: "Stücklisten, Arbeitspläne/Ressourcen und FiBu-Konten verbinden alle drei Kernprozesse.",
          layout: "flow",
          parts: [
            {
              id: "beschaffung",
              shortLabel: "Beschaffung",
              title: "Einkauf & Wareneingang",
              summary: "Ermittelt Materialbedarf, löst Bestellungen beim Kreditor aus, bucht den Wareneingang ins Lager und stößt die Rechnungsprüfung in der FiBu an.",
              example: "Bestellung von 40 Rahmen → Wareneingang erhöht Bestand + bucht Rohstoffe.",
            },
            {
              id: "produktion",
              shortLabel: "Produktion",
              title: "Stücklisten, Maschinen & Ressourcen",
              summary: "Stücklisten (BOM) definieren alle benötigten Bauteile je Produkt; Arbeitspläne ordnen Maschinen, Arbeitsplätze und Rüst-/Fertigungszeiten zu.",
              example: "1 E-Bike = 1 Rahmen + 2 Räder + 1 Akku + 0,5 h Montagelinie M1.",
            },
            {
              id: "absatz",
              shortLabel: "Absatz & FiBu",
              title: "Kundenauftrag, Versand & Faktura",
              summary: "Der Kundenauftrag reserviert Fertigerzeugnisse, der Warenausgang bucht den Lagerabgang und die Ausgangsrechnung bucht Erlös und Forderung in der FiBu.",
              example: "Fertigmeldung → Auslieferung → Faktura → Debitor-OP in FiBu.",
            },
          ],
        },
        html: explain(
          [
            "In einem Industrie- oder Produktionsbetrieb bilden <strong>Beschaffungs-, Produktions- und Absatzwirtschaft</strong> eine eng vernetzte Wertschöpfungskette. Im ERP-System fließen sämtliche Mengenbewegungen direkt mit der <strong>Finanzbuchhaltung</strong> zusammen: Jeder Wareneingang, jede Materialentnahme für die Fertigung, jede Fertigmeldung und jeder Warenausgang aktualisiert automatisch sowohl die Lagerbestände als auch die zugehörigen Bestandskonten in der FiBu.",
            "Damit das ERP-System individuelle Fertigungsprozesse steuern kann, müssen im Mandanten neben Artikeln, Kreditoren und Debitoren spezielle Produktions-Stammdaten implementiert werden: Eine <strong>Stückliste</strong> (Bill of Materials, BOM) legt exakt fest, aus welchen Rohstoffen und Baugruppen in welcher Menge ein Erzeugnis besteht. <strong>Maschinen und Ressourcen</strong> (Arbeitsplätze mit Kapazität, Stundensatz und Bearbeitungszeit) werden in <em>Arbeitsplänen</em> den Fertigungsschritten zugeordnet.",
            "So erkennt das ERP auf Knopfdruck, wie viele Bauteile und wie viele Maschinenstunden für ein Fertigungslos benötigt werden, ob Engpässe drohen und welche Herstellkosten je Stück entstehen.",
          ],
          "Stückliste ‚E-Bike‘: <code>1 Rahmen</code>, <code>2 Laufräder</code>, <code>1 Akku</code>; Arbeitsplan: <code>0,5 h</code> auf Montagelinie M1 und <code>0,1 h</code> auf Prüfstand P2. Für ein Los von <code>40 E-Bikes</code> ermittelt das ERP automatisch <code>40 Rahmen</code>, <code>80 Laufräder</code>, <code>40 Akkus</code> sowie <code>20,0 h</code> auf M1 und <code>4,0 h</code> auf P2.",
          "Stücklisten beschreiben den Mengenaufbau eines Produkts, Arbeitspläne und Ressourcen den zeitlichen Fertigungsablauf; alle Schritte sind im ERP direkt mit der Finanzbuchhaltung vernetzt.",
        ),
        rule: "Stückliste = Teilemengen je Produkt; Ressourcen/Arbeitsplan = Maschinen & Zeiten; jede Mengenbewegung in Beschaffung, Produktion und Absatz bucht konsistent in die FiBu.",
        terms: [
          ["Stückliste (BOM)", "Strukturierte Liste aller Bauteile und Mengen je Produkt", "Grundlage für Materialbedarf und Kalkulation"],
          ["Ressource / Arbeitsplatz", "Maschine oder Personal mit Kapazität & Zeitsatz", "steuert Termin- und Kapazitätsplanung"],
          ["FiBu-Integration", "Automatische Wertbuchung bei Lager- und Belegvorgängen", "verbindet Materialwirtschaft und Rechnungswesen"],
        ],
        quiz: [
          "Welche Information liefert eine Stückliste (BOM) im ERP-System NICHT, sodass dafür zusätzlich ein Arbeitsplan mit Ressourcen benötigt wird?",
          "Auf welchen Maschinen und in welcher Bearbeitungszeit die Fertigungsschritte ablaufen",
          "Welche Bauteile in einem Fertigerzeugnis verbaut werden",
          "Wie viele Stück einer Komponente pro Endprodukt benötigt werden",
          "Die Stückliste beschreibt die Materialstruktur (Was und wie viel?), der Arbeitsplan mit Ressourcen beschreibt die Arbeitsgänge, Maschinen und Zeiten (Wie und wie lange?).",
        ],
        lab: labErpMaproVernetzung,
        exercises: [
          cases(
            "mapro-stammdaten",
            [
              cc("In der Stückliste eines Bürostuhls stehen 5 Rollen pro Stuhl. Ein Kundenauftrag bestellt 30 Stühle. Welchen Bruttobedarf an Rollen löst die Stücklistenauflösung aus?", "150 Rollen (30 · 5)", ["35 Rollen (30 + 5)", "6 Rollen (30 / 5)"], "Die Stücklistenauflösung multipliziert die Auftragsmenge mit dem Teilebedarf je Einheit.", "Multipliziere Auftragsmenge mit Bedarf je Stück."),
              cc("An welcher Stelle greift die Beschaffung direkt auf Daten der Finanzbuchhaltung zu?", "Bei der Verbuchung von Wareneingang und Lieferantenrechnung auf Rohstoff-, Vorsteuer- und Kreditorenkonto", ["Beim Auswählen der Gehäusefarbe eines Monitors", "Nur beim Jahresabschluss am 31. Dezember"], "Durch die ERP-Integration erzeugt der Einkaufsprozess unmittelbar konsistente FiBu-Buchungen.", "Welche Konten bewegt eine Lieferantenrechnung?"),
            ],
            [
              cc("Ein Betrieb ändert die Bauart seines E-Bikes und ersetzt einen Aluminium-Rahmen durch einen leichteren Carbon-Rahmen. Wo muss diese Änderung im Mandanten eingepflegt werden, damit Einkauf, Produktion und Kalkulation sofort stimmen?", "Neuen Artikel Carbon-Rahmen anlegen und die Stückliste des E-Bikes aktualisieren", ["Nur eine Notiz ans schwarze Brett im Lager hängen", "Die Kundenstammdaten aller Debitoren ändern"], "Die zentrale Stückliste steuert automatisch Materialbedarf, Fertigungsaufträge und Kostenrechnung.", "Welcher Produktions-Stammsatz verknüpft Endprodukt und Bauteile?"),
              cc("Eine Fertigungsmaschine M1 fällt wegen Wartung für 8 Stunden aus. Welcher Stammsatz bzw. welches Planungsmodul im ERP macht die Auswirkung auf Liefertermine sofort sichtbar?", "Ressourcen-/Kapazitätsplanung über die zugeordneten Arbeitspläne und offenen Fertigungsaufträge", ["Die Adressliste der Debitoren", "Das Mahnwesen der Finanzbuchhaltung"], "Da Fertigungsaufträge über Arbeitspläne auf Maschinenressourcen gebucht sind, zeigt das ERP Kapazitätsengpässe direkt an.", "Wo sind Maschinenkapazitäten und Aufträge miteinander verknüpft?"),
            ],
          ),
          cases(
            "mapro-vernetzung-fall",
            [
              cc("Welche Prozesskette beschreibt den vollständigen Durchlauf eines produzierenden Unternehmens korrekt?", "Kundenauftrag / Bedarfsplanung → Beschaffung → Produktion → Warenausgang / Absatz → Zahlungseingang (FiBu)", ["Absatz → Zahlungseingang → erst danach Stückliste erfinden", "Produktion ohne Materialbestand und ohne Aufträge"], "Beschaffung, Produktion, Absatz und Finanzbuchhaltung greifen als durchgängiger Prozess ineinander.", "In welcher logischen Folge fließt Material und Geld durch den Betrieb?"),
              cc("Was bedeutet der Begriff ‚Meldebestand‘ im Artikelstamm?", "Der Lagerbestand, bei dessen Unterschreitung rechtzeitig eine neue Bestellung ausgelöst werden muss, damit die Produktion während der Lieferzeit weiterläuft", ["Die maximale Anzahl an Mitarbeitenden im Lager", "Der Verkaufspreis abzüglich Umsatzsteuer"], "Der Meldebestand berücksichtigt Verbrauch während der Wiederbeschaffungszeit plus Sicherheitsbestand.", "Wann muss nachbestellt werden, bevor das Lager leerläuft?"),
            ],
            [
              cc("Bei der Fertigmeldung von 20 E-Bikes im ERP werden 20 Rahmen, 40 Räder und 20 Akkus als Materialentnahme gebucht und 20 E-Bikes ins Fertiglager eingebucht. Welche Wirkung hat das gleichzeitig auf Lager und FiBu?", "Rohstoffbestände sinken, Fertigerzeugnisbestand steigt, und die entsprechenden Bestandskonten in der FiBu werden wertmäßig aktualisiert", ["Alle Lagerbestände bleiben unverändert", "Es entsteht automatisch eine Mahnung an den Kunden"], "Material- und Produktionswirtschaft sind im ERP direkt wertmäßig mit der Buchhaltung gekoppelt.", "Welche Bestände nehmen ab und welcher Bestand nimmt zu?"),
              cc("Warum speichert man eine Baugruppe (z. B. ein vormontiertes Hinterrad mit Nabe und Reifen) oft als eigene mehrstufige Stückliste?", "Weil sie als eigenständige Einheit gelagert, vorgefertigt und in mehreren Endprodukten wiederverwendet werden kann", ["Weil einstufige Stücklisten maximal zwei Teile erlauben", "Weil man damit keine Artikelnummern mehr braucht"], "Mehrstufige Stücklisten bilden reale Baugruppen-Fertigung sauber ab und reduzieren Pflegeaufwand bei Varianten.", "Welchen Vorteil haben wiederverwendbare Baugruppen?"),
            ],
          ),
        ],
      }),
      buildLesson("erp-mapro", "15", 2, {
        id: "inf12-erp-mapro-geschaeftsfaelle",
        tracks: ALL_TRACKS,
        lbByPath: { W: "15", T: "13" },
        lehrplan: "Inf12 LB 15 (W, IW, S, ABU, GH · optional) · LB 13 (T · optional): ERP-Systeme – Material- und Produktionswirtschaft",
        title: "Produktionswirtschaftliche Geschäftsfälle und MRP-Disposition",
        subtitle: "Nettobedarf berechnen, Fertigungsaufträge steuern und Geschäftsfälle auswerten",
        why: "Bestellt man zu wenig Material, steht die Produktion still; bestellt man zu viel, bindet das Lager unnötig Kapital. Die MRP-Dispositionsrechnung im ERP findet exakt den richtigen Bedarf.",
        conceptDiagram: {
          title: "Ablauf eines produktionswirtschaftlichen Geschäftsfalls",
          caption: "Vom Kundenauftrag über die Nettobedarfsrechnung (MRP) bis zur Fertigmeldung und Auswertung.",
          layout: "cycle",
          parts: [
            {
              id: "mrp",
              shortLabel: "1. MRP-Rechnung",
              title: "Brutto- zu Nettobedarf berechnen",
              summary: "Aus Kundenaufträgen und Stücklisten entsteht der Bruttobedarf; zusammen mit Sicherheitsbestand abzüglich Lagerbestand und offenen Bestellungen ergibt sich der Nettobedarf.",
              example: "100 Brutto + 10 Sicherheit − 50 Lager − 20 offen = 40 Stk. Nettobedarf.",
            },
            {
              id: "fertigung",
              shortLabel: "2. Beschaffung & Fertigung",
              title: "Bestellung & Fertigungsauftrag",
              summary: "Das ERP erzeugt Bestellvorschläge für fehlendes Material und steuert den Fertigungsauftrag inkl. Materialentnahme und Rückmeldung der Ist-Zeiten.",
              example: "Bestellung von 40 Akkus → Wareneingang → Freigabe Fertigungsauftrag.",
            },
            {
              id: "kontrolle",
              shortLabel: "3. Auswertung",
              title: "Lagerbestand, Liefertreue & Nachkalkulation",
              summary: "Soll-Ist-Vergleich von Materialverbrauch, Maschinenstunden und Stückkosten zeigt, ob der Auftrag wirtschaftlich und termingerecht lief.",
              example: "Abweichung bei Montagezeit erkennen und Arbeitsplan nachschärfen.",
            },
          ],
        },
        html: explain(
          [
            "In einem produktionswirtschaftlichen <strong>Geschäftsfall</strong> löst ein Kundenauftrag (oder Absatzplan) im ERP-System die <strong>Materialbedarfsplanung (MRP)</strong> aus. Zunächst bestimmt die Stücklistenauflösung den <em>Bruttobedarf</em>. Weil oft schon Teile im Lager liegen oder bereits bestellt sind – andererseits ein <em>Sicherheitsbestand</em> gegen Lieferengpässe vorgehalten wird –, berechnet das System den echten <strong>Nettobedarf</strong>:",
            "<p><code>Nettobedarf = Bruttobedarf + Sicherheitsbestand − verfügbarer Lagerbestand − offene Bestellungen</code> (falls das Ergebnis negativ ist, beträgt der Nettobedarf <code>0</code>).</p>",
            "Ist der Nettobedarf größer als null, schlägt das ERP automatisch eine Bestellung beim Kreditor bzw. einen <strong>Fertigungsauftrag</strong> vor. Nach Wareneingang, Materialentnahme, Fertigung und Rückmeldung wertest du den abgeschlossenen Geschäftsfall aus: Stimmen Lagerbestände, wurden Termine eingehalten und liegen die tatsächlichen Ist-Kosten im Rahmen der Plankalkulation?",
          ],
          "Bruttobedarf <code>100 Stk.</code>, Sicherheitsbestand <code>10 Stk.</code>, Lagerbestand <code>50 Stk.</code>, bereits offene Bestellung <code>20 Stk.</code>: <code>100 + 10 − 50 − 20 = 40 Stk.</code> Nettobedarf. Das ERP schlägt genau 40 Stück zur Nachbestellung vor.",
          "Nettobedarf = max(0; Bruttobedarf + Sicherheitsbestand − Lagerbestand − offene Bestellungen). Nach Durchführung zeigt die Auswertung Bestands-, Termin- und Kostentreue.",
        ),
        rule: "MRP-Formel: Nettobedarf = max(0; Bruttobedarf + Sicherheitsbestand − Lagerbestand − offene Bestellungen); Geschäftsfall endet mit Auswertung von Bestand, Termin und Kosten.",
        terms: [
          ["Brutto- vs. Nettobedarf", "Gesamtbedarf laut Stückliste vs. echter Nachbestellbedarf", "berücksichtigt Lager, offene Bestellungen und Sicherheit"],
          ["Fertigungsauftrag", "ERP-Beleg zur Steuerung der Produktion", "koppelt Stückliste, Arbeitsplan, Materialentnahme und Rückmeldung"],
          ["Nachkalkulation", "Soll-Ist-Vergleich nach Abschluss des Auftrags", "prüft Wirtschaftlichkeit und verbessert künftige Planung"],
        ],
        quiz: [
          "Bruttobedarf = 80 Stk., Sicherheitsbestand = 20 Stk., Lagerbestand = 70 Stk., offene Bestellungen = 40 Stk. Wie hoch ist der Nettobedarf?",
          "0 Stk. (Deckung 110 Stk. übersteigt Gesamtbedarf 100 Stk.)",
          "30 Stk.",
          "10 Stk.",
          "Gesamtbedarf = 80 + 20 = 100 Stk.; Deckung = 70 + 40 = 110 Stk. Da bereits 10 Stk. Überschuss vorhanden sind, ist der Nettobedarf 0 Stk.",
        ],
        lab: labErpMrp,
        exercises: [
          exErpMrpRechnen,
          cases(
            "mapro-geschaeftsfall-bewerten",
            [
              cc("Warum werden ‚bereits offene Bestellungen‘ bei der Nettobedarfsrechnung abgezogen?", "Weil diese Mengen bereits auf dem Weg sind und sonst doppelt bestellt würden (unnötige Lagerkosten)", ["Weil offene Bestellungen automatisch storniert werden", "Weil Lieferanten grundsätzlich zu wenig liefern"], "Offene Bestellungen zählen zur erwarteten Deckung und verhindern Doppelbestellungen.", "Was passiert, wenn du eine schon bestellte Lieferung ignorierst?"),
              cc("Wozu dient die Rückmeldung (Ist-Menge, Ist-Zeit, Ausschuss) nach Abschluss eines Fertigungsauftrags im ERP?", "Um Lagerbestände korrekt zu buchen, Kapazitäten freizugeben und eine echte Nachkalkulation durchzuführen", ["Nur um das Display zu testen", "Um den Kundenauftrag zu löschen"], "Ohne Rückmeldung kennt das ERP weder den neuen Bestand noch den tatsächlichen Ressourcenverbrauch.", "Welche Daten braucht das System nach dem Ende der Fertigung?"),
            ],
            [
              cc("Ein Betrieb verdoppelt ohne Bedarfsanalyse den Sicherheitsbestand aller 500 Artikel. Welche wirtschaftliche Folge zeigt sich in der Auswertung?", "Die Lieferbereitschaft steigt zwar etwas, aber Lagerkosten, Platzbedarf, Kapitalbindung und Veralterungsrisiko steigen stark an", ["Die Lagerkosten sinken auf null", "Der Bruttobedarf der Kundenaufträge halbiert sich"], "Sicherheitsbestände bewegen sich immer im Zielkonflikt zwischen Lieferfähigkeit und Kapitalbindung.", "Welcher Zielkonflikt besteht bei hohen Lagerbeständen?"),
              cc("Nach der Auswertung dreier Fertigungsaufträge fällt auf, dass die Ist-Montagezeit auf Maschine M1 stets 25 % über der Planzeit liegt. Welche Maßnahme im ERP ist sinnvoll?", "Ursache in der Fertigung klären (Rüstzeit, Störung, Engpass) und ggf. die Planzeiten im Arbeitsplan realistisch anpassen, damit künftige Liefertermine stimmen", ["Die Rückmeldungen künftig abschalten", "Die Stückliste löschen"], "Die Auswertung abgeschlossener Geschäftsfälle schließt den Regelkreis zur laufenden Prozessoptimierung.", "Wie nutzt man Soll-Ist-Abweichungen konstruktiv?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "it-projekt",
    stageNumber: 16,
    module: "16",
    title: "IT-Projekt",
    subtitle: "Projektorganisation, Dokumentation, Vorgehensmodelle, Iteration und Präsentation",
    icon: STAGE_ICONS.projekt,
    badgeTitle: "IT-Projekt",
    hours: 24,
    lbByPath: { W: "16", T: "14" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 24 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("it-projekt", "16", 1, {
        id: "inf12-proj-organisation-dokumentation",
        tracks: ALL_TRACKS,
        lbByPath: { W: "16", T: "14" },
        lehrplan: "Inf12 LB 16 (W, IW, S, ABU, GH · optional) · LB 14 (T · optional): IT-Projekt",
        title: "Projektorganisation, Lasten-/Pflichtenheft und Gantt-Diagramm",
        subtitle: "Ziele präzise formulieren, Rollen im Team klären und Zeitpläne mit kritischem Pfad erstellen",
        why: "IT-Projekte scheitern selten an einer einzelnen Codezeile, sondern an unklaren Zielen, fehlenden Absprachen oder unrealistischer Zeitplanung – sauberes Projektmanagement hält Teams auf Kurs.",
        conceptDiagram: {
          title: "Drei Grundpfeiler der Projektplanung",
          caption: "Klare Organisation, präzise Hefte und ein realistisches Gantt-Diagramm.",
          layout: "flow",
          parts: [
            {
              id: "orga",
              shortLabel: "Organisation & Ziel",
              title: "Teambildung, Rollen & SMART-Ziele",
              summary: "Klare Zuständigkeiten (Projektleitung, Entwicklung, Test, Doku) und überprüfbare Ziele (Spezifisch, Messbar, Attraktiv, Realistisch, Terminiert).",
              example: "Bis 15.05. eine offline lauffähige Bestell-DB mit 3 Berichten abliefern.",
            },
            {
              id: "hefte",
              shortLabel: "Lasten/Pflichten",
              title: "WAS (Auftraggeber) vs. WIE (Auftragnehmer)",
              summary: "Das Lastenheft beschreibt die fachlichen Wünsche des Auftraggebers (WAS und WOFÜR); das Pflichtenheft beschreibt die verbindliche technische Umsetzung (WIE und WOMIT).",
              example: "Lastenheft: ‚Rechnungen drucken‘ → Pflichtenheft: ‚SQLite + Bericht mit 19 % USt‘.",
            },
            {
              id: "gantt",
              shortLabel: "Gantt-Diagramm",
              title: "Balkenplan, Parallelität & kritischer Pfad",
              summary: "Zeigt Arbeitspakete, Abhängigkeiten und Meilensteine auf einer Zeitachse; der kritische Pfad hat 0 Puffer – jede Verzögerung dort verschiebt das Projektende.",
              example: "Analyse (2 W) + Entwurf (2 W) + max(4 W; 2 W) + Test (2 W) = 10 Wochen.",
            },
          ],
        },
        html: explain(
          [
            "Ein <strong>IT-Projekt</strong> ist ein einmaliges, zeitlich begrenztes Vorhaben mit klarem Ziel und konkretem Bezug zur Ausbildungsrichtung. Zu Beginn stehen <strong>Projektorganisation</strong> (Teambildung, verbindliche Rollen, Kommunikationsregeln, Projektphasen) und eine messbare <strong>Zielformulierung</strong> (z. B. nach SMART: spezifisch, messbar, attraktiv, realistisch, terminiert).",
            "In der <strong>Projektdokumentation</strong> unterscheidest du zwei zentrale Dokumente: Das <strong>Lastenheft</strong> stammt vom Auftraggeber und beschreibt <em>WAS</em> das System leisten soll und <em>WOFÜR</em> es gebraucht wird. Das <strong>Pflichtenheft</strong> erstellt der Auftragnehmer (das Projektteam) als verbindliche Antwort: Es präzisiert <em>WIE</em> und <em>WOMIT</em> die Anforderungen technisch umgesetzt werden und dient später als Maßstab für die Abnahme.",
            "Für die Zeitplanung nutzt du ein <strong>Gantt-Diagramm</strong> (Balkenplan): Jedes Arbeitspaket liegt als maßstäblicher Balken auf der Zeitachse, Abhängigkeiten und Meilensteine sind sichtbar. Bei parallelen Arbeitspaketen bestimmt das längere Paket die Gesamtdauer. Die längste Kette ohne Zeitpuffer heißt <strong>kritischer Pfad</strong> – verzögert sich dort ein Paket um eine Woche, verschiebt sich der gesamte Abgabetermin um eine Woche.",
          ],
          "Projektplan: Analyse (2 Wo.) → Entwurf (2 Wo.) → parallel Datenbank (4 Wo.) und Oberfläche (2 Wo.) → Test (2 Wo.). Kritischer Pfad = <code>2 + 2 + max(4; 2) + 2 = 10 Wochen</code>. Die Oberfläche hat <code>4 − 2 = 2 Wochen</code> Puffer.",
          "Klare Teamrollen und SMART-Ziele strukturieren den Start; Lastenheft = WAS (Auftraggeber), Pflichtenheft = WIE (Auftragnehmer); das Gantt-Diagramm zeigt Parallelarbeit, Puffer und kritischen Pfad.",
        ),
        rule: "Lastenheft = WAS (Auftraggeber), Pflichtenheft = WIE (Auftragnehmer); Gantt-Diagramm visualisiert Dauer, Parallelität, Puffer und kritischen Pfad.",
        terms: [
          ["Lastenheft vs. Pflichtenheft", "WAS & WOFÜR (Auftraggeber) vs. WIE & WOMIT (Team)", "verbindliche Grundlage für Entwicklung und Abnahme"],
          ["Gantt-Diagramm", "Zeit-Balkenplan mit Arbeitspaketen und Meilensteinen", "macht Überschneidungen und Engpässe sichtbar"],
          ["Kritischer Pfad", "Längste Kette ohne Zeitpuffer", "bestimmt die minimale Gesamtprojektdauer"],
        ],
        quiz: [
          "Worin besteht der Unterschied zwischen Lastenheft und Pflichtenheft?",
          "Das Lastenheft beschreibt die Anforderungen des Auftraggebers (WAS), das Pflichtenheft die konkrete technische Umsetzung durch das Projektteam (WIE)",
          "Das Pflichtenheft wird immer vor dem Lastenheft vom Kunden geschrieben",
          "Beide Begriffe bezeichnen den Programmquelltext",
          "Merksatz: Der Auftraggeber legt die ‚Last‘ fest (WAS), der Auftragnehmer übernimmt die ‚Pflicht‘ zur Lösung (WIE).",
        ],
        lab: labProjektGantt,
        exercises: [
          exGanttDauer,
          cases(
            "projekt-orga-doku",
            [
              cc("Welche Formulierung gehört ins Lastenheft (Auftraggebersicht) und noch nicht ins technische Pflichtenheft?", "„Sachbearbeiterinnen müssen Kundenrechnungen innerhalb von 30 Sekunden fehlerfrei drucken können.“", ["„Die Tabelle tbl_Rechnung verwendet einen INTEGER PRIMARY KEY AUTOINCREMENT in SQLite.“", "„Alle CSS-Farben werden als Hex-Werte in styles.css hinterlegt.“"], "Das Lastenheft nennt fachliche Ziele und Rahmenbedingungen (WAS), noch keine technischen Implementierungsdetails (WIE).", "Unterscheide fachliches Ziel (WAS) von technischer Lösung (WIE)."),
              cc("Ein Arbeitspaket auf dem kritischen Pfad verzögert sich um 2 Wochen. Was passiert mit dem Projektendtermin, wenn nicht gegengesteuert wird?", "Der gesamte Endtermin verschiebt sich ebenfalls um 2 Wochen nach hinten", ["Nichts, denn der kritische Pfad hat immer mindestens 3 Wochen Puffer", "Das Projekt wird 2 Wochen früher fertig"], "Pakete auf dem kritischen Pfad besitzen eine Pufferzeit von 0.", "Wie groß ist die Pufferzeit auf dem kritischen Pfad?"),
            ],
            [
              cc("In einer Projektgruppe arbeiten vier Personen ohne klare Rollenverteilung: Zwei bauen heimlich dieselbe Tabelle, niemand testet. Welche Maßnahme der Projektorganisation behebt das sofort?", "Arbeitspakete eindeutig zuordnen, feste Verantwortlichkeiten (Rollen) vereinbaren und kurze regelmäßige Statusabgleiche einführen", ["Jede Person arbeitet ab sofort völlig ohne Absprache weiter", "Das Projekt ohne Dokumentation abgeben"], "Klare Zuständigkeiten und kurze Abstimmungen verhindern Doppelarbeit und blinde Flecken.", "Was fehlt in einem unkoordinierten Team?"),
              cc("Warum reicht das Ziel ‚Wir machen eine gute Schul-App‘ als Projektziel nicht aus?", "Es ist nicht messbar und nicht terminiert – erst konkrete Abnahmekriterien und Fristen (SMART) machen Erfolg prüfbar", ["Weil Apps in Projekten nicht erlaubt sind", "Weil Ziele mindestens 50 Seiten lang sein müssen"], "Messbare Kriterien (z. B. Funktionsumfang, Termin, Testfälle) schützen vor Missverständnissen bei der Abnahme.", "Prüfe das Ziel an den SMART-Kriterien."),
            ],
          ),
        ],
      }),
      buildLesson("it-projekt", "16", 2, {
        id: "inf12-proj-vorgehensmodelle",
        tracks: ALL_TRACKS,
        lbByPath: { W: "16", T: "14" },
        lehrplan: "Inf12 LB 16 (W, IW, S, ABU, GH · optional) · LB 14 (T · optional): IT-Projekt",
        title: "Vorgehensmodelle: Wasserfall, V-Modell, Spiralmodell und Scrum",
        subtitle: "Klassische, risikoorientierte und agile Vorgehensweisen vergleichen und begründet wählen",
        why: "Ein strenges Phasenmodell eignet sich für feste Vorgaben, scheitert aber bei unsicheren Wünschen; agile Sprints liefern schnell Feedback, brauchen aber Disziplin – die Wahl des passenden Modells entscheidet über den Projekterfolg.",
        conceptDiagram: {
          title: "Spektrum der Vorgehensmodelle",
          caption: "Von plangetrieben-sequenziell über risikoorientiert bis agil-iterativ.",
          layout: "flow",
          parts: [
            {
              id: "klassisch",
              shortLabel: "Wasserfall & V-Modell",
              title: "Plangetriebene Phasenmodelle",
              summary: "Wasserfall durchläuft Analyse → Entwurf → Code → Test nacheinander; das V-Modell ordnet jeder Entwurfsstufe direkt ihre passende Teststufe zu (Qualitätssicherung).",
              example: "Ideal bei stabilen, gesetzlich festgeschriebenen Anforderungen.",
            },
            {
              id: "spirale",
              shortLabel: "Spiralmodell",
              title: "Risikoorientierte Iterationen",
              summary: "Durchläuft wiederholt vier Quadranten (Ziele → Risikoanalyse/Prototyp → Entwicklung/Test → Planung) und senkt Risiken Schritt für Schritt.",
              example: "Sinnvoll bei großen Projekten mit hohen technischen oder wirtschaftlichen Risiken.",
            },
            {
              id: "scrum",
              shortLabel: "Scrum (agil)",
              title: "Kurze Sprints & frühes Feedback",
              summary: "Product Owner priorisiert das Backlog, das Team liefert in 1–4-wöchigen Sprints lauffähige Inkremente, reflektiert in Review & Retrospektive; Scrum Master beseitigt Hindernisse.",
              example: "Ideal bei dynamischen Anforderungen und engem Kundenkontakt.",
            },
          ],
        },
        html: explain(
          [
            "Ein <strong>Vorgehensmodell</strong> strukturiert den Ablauf eines Softwareprojekts von der Idee bis zur Auslieferung. Beim klassischen <strong>Wasserfallmodell</strong> folgen die Phasen (Analyse, Entwurf, Implementierung, Test, Betrieb) streng aufeinander – übersichtlich bei festen Anforderungen, aber unflexibel und teuer, wenn Fehler oder neue Kundenwünsche erst spät entdeckt werden.",
            "Das <strong>V-Modell</strong> erweitert den Wasserfall um systematische Qualitätssicherung: Jedem Entwicklungsast links (Anforderungen, Architektur, Komponenten) steht auf dem rechten Ast exakt die passende Teststufe gegenüber (Abnahme-, Integrations-, Modultest). Testfälle werden so schon während des Entwurfs geplant.",
            "Das <strong>Spiralmodell</strong> arbeitet iterativ und <em>risikoorientiert</em>: In jeder Windung werden Ziele bestimmt, Hauptrisiken per Prototyp geprüft, die nächste Ausbaustufe entwickelt und der Folgezyklus geplant. Noch flexibler arbeitet das agile Rahmenwerk <strong>Scrum</strong>: In kurzen, gleich langen <strong>Sprints</strong> (meist 1–4 Wochen) setzt das selbstorganisierte Team priorisierte Einträge aus dem <em>Product Backlog</em> in ein lauffähiges Zwischenprodukt um, prüft es mit dem Auftraggeber im <em>Sprint Review</em> und verbessert die Zusammenarbeit in der <em>Retrospektive</em>.",
          ],
          "Soll eine neue Web-App für eine Schülerfirma entstehen, deren genaue Oberfläche erst im Gespräch mit den Nutzern reift, passt <strong>Scrum</strong> (frühe Sprints und Feedback) deutlich besser als ein starrer Wasserfall.",
          "Wasserfall = streng sequenziell; V-Modell = Entwurfs- und Teststufen gespiegelt; Spiralmodell = iterativ mit Risikoanalyse; Scrum = agil in kurzen Sprints mit Backlog, Review und Retrospektive.",
        ),
        rule: "Wähle das Vorgehensmodell nach Stabilität und Risiko: Wasserfall/V-Modell bei stabilen Vorgaben & hoher Teststrenge; Spiralmodell bei hohen Risiken; Scrum bei dynamischen Anforderungen.",
        terms: [
          ["V-Modell", "Spiegelt Entwurfs- gegen Teststufen", "verankert Qualitätssicherung früh im Prozess"],
          ["Spiralmodell", "Iterativer Zyklus mit expliziter Risikoanalyse", "mindert Projektrisiken durch frühe Prototypen"],
          ["Scrum", "Agiles Framework: Backlog, Sprints, Daily, Review, Retro", "liefert rasch testbare Inkremente und nimmt Änderungen auf"],
        ],
        quiz: [
          "Was ist das besondere Kennzeichen des V-Modells im Vergleich zum einfachen Wasserfallmodell?",
          "Jeder Entwicklungs- bzw. Entwurfsphase auf dem linken Ast steht direkt eine korrespondierende Testphase auf dem rechten Ast gegenüber",
          "Das V-Modell verzichtet vollständig auf Softwaretests",
          "Im V-Modell gibt es keine Planungsphase",
          "Die V-Form verknüpft z. B. Anforderungen direkt mit dem Abnahmetest und Architektur mit dem Integrationstest.",
        ],
        lab: labVorgehensmodelle,
        exercises: [
          cases(
            "vorgehensmodell-waehlen",
            [
              cc("Ein Auftraggeber weiß zu Projektbeginn erst grob, wie seine neue App aussehen soll, und möchte alle zwei Wochen einen funktionierenden Zwischenstand testen und nachsteuern. Welches Modell passt am besten?", "Scrum (agil in kurzen Sprints)", ["Strenges Wasserfallmodell ohne Zwischenabnahmen", "Ganz ohne Vorgehensmodell programmieren"], "Kurze Sprints mit Sprint Review liefern genau das gewünschte frühe Feedback und erlauben Anpassungen.", "Welches Modell liefert in kurzen Zyklen lauffähige Zwischenstände?"),
              cc("In welchem Vorgehensmodell bildet die systematische Risikoanalyse mit Prototypen einen eigenen wiederkehrenden Quadranten in jedem Zyklus?", "Spiralmodell", ["Wasserfallmodell", "Reines Gantt-Diagramm"], "Das Spiralmodell nach Boehm stellt die explizite Risikobewertung in den Mittelpunkt jeder Windung.", "Welches Modell ist ausdrücklich risikoorientiert?"),
            ],
            [
              cc("Ein Team nutzt das Wasserfallmodell für ein 6-Monats-Projekt. Im 5. Monat bemerkt der Kunde beim ersten Test, dass ein Kernprozess falsch verstanden wurde. Warum ist dieses Modell hier problematisch?", "Weil der Kunde erst ganz am Ende ein lauffähiges Produkt sieht und späte Korrekturen über Analyse, Entwurf und Code hinweg sehr teuer sind", ["Weil im Wasserfallmodell keine Dokumentation geschrieben wird", "Weil das Wasserfallmodell keine Analysephase besitzt"], "Fehlendes frühes Feedback ist die größte Schwäche streng sequenzieller Modelle.", "Wann sieht der Kunde im Wasserfallmodell erstmals das laufende Produkt?"),
              cc("Welche Aufgaben haben Product Owner, Scrum Master und Entwicklerteam in Scrum?", "Product Owner priorisiert das Product Backlog (WAS), Team setzt im Sprint um (WIE), Scrum Master unterstützt den Prozess und räumt Hindernisse aus dem Weg", ["Der Scrum Master schreibt alle Programme allein und verbietet Rückfragen", "Alle drei Rollen sind identisch mit dem externen Kunden"], "Klare Rollenverteilung in Scrum trennt fachliche Priorisierung, Umsetzung und Prozessbegleitung.", "Wer verantwortet das Backlog, wer den Prozess und wer das Inkrement?"),
            ],
          ),
          cases(
            "scrum-vmodell-details",
            [
              cc("Worin unterscheiden sich ‚Sprint Review‘ und ‚Sprint Retrospektive‘ in Scrum?", "Review prüft das entstandene Produkt-Inkrement (fachliches Ergebnis); Retrospektive reflektiert die Arbeitsweise und Zusammenarbeit im Team", ["Review ist nur für Datenbanken, Retrospektive nur für Netzwerke", "Beide Meetings haben denselben Inhalt"], "Das Review verbessert das Produkt, die Retrospektive verbessert den Teamprozess.", "Trenne Produktprüfung von Prozessreflexion."),
              cc("Welcher Test im V-Modell prüft, ob die gesamte Software die im Lasten-/Pflichtenheft vereinbarten fachlichen Anforderungen des Auftraggebers erfüllt?", "Abnahmetest", ["Modultest einer einzelnen Hilfsfunktion", "Nur ein Syntaxcheck"], "Der Abnahmetest ganz oben rechts im ‚V‘ spiegelt die Anforderungsdefinition oben links.", "Welche Teststufe steht den ursprünglichen Anforderungen direkt gegenüber?"),
            ],
            [
              cc("Warum ist ‚agil arbeiten‘ mit Scrum KEIN Freibrief für ‚planlos drauflos programmieren‘?", "Weil Scrum feste Regeln, priorisierte Backlogs, klare Sprintziele, laufende Tests und verbindliche Reviews vorschreibt", ["Weil Scrum jede Kommunikation im Team verbietet", "Weil Scrum nur für 1-Personen-Projekte gilt"], "Agilität ersetzt starre Langfristpläne durch eng getaktete, transparente Planung und Überprüfung.", "Welche verbindlichen Strukturen steuern einen Sprint?"),
              cc("Für eine sicherheitskritische Steuerungssoftware mit gesetzlich fixierten, unveränderlichen Vorgaben und strenger Prüfpflicht wird ein Modell gesucht. Welches passt besonders gut?", "V-Modell (eindeutige Nachweisbarkeit zwischen jeder Spezifikation und zugehöriger Teststufe)", ["Planloses Ausprobieren ohne Testprotokolle", "Verzicht auf Lasten- und Pflichtenheft"], "Das V-Modell erzwingt lückenlose Dokumentation und nachvollziehbare Testabdeckung auf jeder Ebene.", "Welches Modell verbindet strenge Spezifikation mit mehrstufiger Verifikation?"),
            ],
          ),
        ],
      }),
      buildLesson("it-projekt", "16", 3, {
        id: "inf12-proj-evaluation-praesentation",
        tracks: ALL_TRACKS,
        lbByPath: { W: "16", T: "14" },
        lehrplan: "Inf12 LB 16 (W, IW, S, ABU, GH · optional) · LB 14 (T · optional): IT-Projekt",
        title: "Iteratives Arbeiten, Evaluation und Projektpräsentation",
        subtitle: "Bearbeitungsschritte dokumentieren, Ergebnisse evaluieren, präsentieren und wertschätzend reflektieren",
        why: "Ein starkes technisches Ergebnis überzeugt erst dann, wenn es nachvollziehbar dokumentiert, objektiv am Ziel geprüft, verständlich präsentiert und ehrlich im Team reflektiert wird.",
        conceptDiagram: {
          title: "Schlussphase und kontinuierliche Qualität im Projekt",
          caption: "Iterativ verbessern, sauber dokumentieren und souverän präsentieren & reflektieren.",
          layout: "cycle",
          parts: [
            {
              id: "iterativ",
              shortLabel: "Iterativ & dokumentiert",
              title: "Schrittweise entwickeln & protokollieren",
              summary: "Statt alles auf einmal fertigzustellen, liefert jede Iteration ein getestetes Zwischenergebnis; Entscheidungen, Probleme und Änderungen werden laufend dokumentiert.",
              example: "Iteration 1: Kern-DB → Iteration 2: Abfragen & Formulare → Iteration 3: Berichte & Tests.",
            },
            {
              id: "eval",
              shortLabel: "Evaluation (Soll/Ist)",
              title: "Systematische Bewertung am Pflichtenheft",
              summary: "Jede Anforderung wird per Testfall überprüft; erreichte Ziele und offene Punkte werden transparent dokumentiert.",
              example: "Checkliste: 11 von 12 Muss-Kriterien bestanden, 1 Punkt nachgebessert.",
            },
            {
              id: "praes",
              shortLabel: "Präsentation & Reflexion",
              title: "Ergebnisse zeigen & wertschätzend reflektieren",
              summary: "Adressatengerechte Vorstellung (Ziel, Lösung, Live-Demo, Ausblick) gefolgt von einer kritischen, aber wertschätzenden Reflexion von Produkt und Teamarbeit.",
              example: "Stärken würdigen, Engpässe sachlich analysieren, konkrete Lehren benennen.",
            },
          ],
        },
        html: explain(
          [
            "Eine <strong>iterative Vorgehensweise</strong> zerlegt die Umsetzung deines IT-Projekts in mehrere überschaubare Durchläufe (Iterationen): Schon früh existiert ein lauffähiger Kern, der in jeder Runde erweitert, getestet und gezielt verbessert wird. So deckst du technische Hürden oder Missverständnisse auf, solange noch Zeit zum Nachsteuern bleibt.",
            "Begleitend <strong>dokumentierst und evaluierst</strong> du die Bearbeitungsschritte laufend statt erst am Abend vor der Abgabe: Kurze Protokolle zu Entscheidungen, aufgetretenen Fehlern, Änderungen am Zeitplan und Testprotokolle gegen das Pflichtenheft machen den Weg nachvollziehbar und sichern die Qualität objektiv ab.",
            "Zum Abschluss <strong>präsentierst</strong> du die Projektergebnisse adressatengerecht (Problemstellung → Lösungsarchitektur → vorbereitete Live-Demo mit Backup → Fazit) und <strong>reflektierst</strong> die Bearbeitung <em>kritisch, aber wertschätzend</em>: Was hat im Team und technisch überzeugt? Wo lagen echte Risiken oder Zeitfresser? Welche konkreten Verbesserungen nimmst du fürs nächste Projekt mit?",
          ],
          "In der Projektreflexion formuliert das Team statt ‚Das Zeitmanagement war schlecht‘ konkret und wertschätzend: ‚Die Datenbankmodellierung in Iteration 1 war sehr gründlich und hat die SQL-Abfragen erleichtert. In Iteration 2 haben wir den Testaufwand um 3 Tage unterschätzt – beim nächsten Projekt planen wir dafür von Beginn an einen festen Puffer ein.‘",
          "Iteratives Arbeiten mit laufender Dokumentation und Soll-Ist-Evaluation sichert Qualität; eine klare Präsentation und eine sachlich-wertschätzende Reflexion runden jedes IT-Projekt professionell ab.",
        ),
        rule: "Iterativ entwickeln + laufend dokumentieren + am Pflichtenheft evaluieren + adressatengerecht präsentieren + kritisch-wertschätzend reflektieren.",
        terms: [
          ["Iteration", "Wiederholter Ausbau- und Prüfzyklus", "liefert früh lauffähige Zwischenstände"],
          ["Evaluation", "Systematischer Soll-Ist-Abgleich gegen Ziele/Pflichtenheft", "macht Qualität und offene Punkte objektiv sichtbar"],
          ["Wertschätzende Reflexion", "Stärken benennen, Schwächen sachlich analysieren, Lehren ziehen", "fördert Lernen statt Schuldzuweisungen"],
        ],
        quiz: [
          "Warum dokumentiert man Entscheidungen und Testergebnisse in einem IT-Projekt fortlaufend in jeder Iteration statt erst ganz am Schluss?",
          "Weil Begründungen, Fehlerursachen und Fortschritte sofort präzise erfasst werden und das Team frühzeitig nachsteuern kann",
          "Weil eine Dokumentation nach Projektende technisch nicht mehr gespeichert werden kann",
          "Um das Programm künstlich langsamer zu machen",
          "Laufende Dokumentation verhindert Gedächtnislücken, erleichtert Übergaben im Team und macht die Evaluation jederzeit nachvollziehbar.",
        ],
        lab: labProjektEvaluation,
        exercises: [
          cases(
            "projekt-evaluation",
            [
              cc("Am Ende von Iteration 2 stellt das Team fest, dass eine Zusatzfunktion (Export als PDF) den Zeitrahmen sprengen würde, während alle Pflichtfunktionen stabil laufen. Wie handelt man professionell?", "Transparent evaluieren, Pflichtfunktionen sauber abschließen und testen, die optionale Zusatzfunktion als Ausblick dokumentieren", ["Die Tests streichen, um die Zusatzfunktion halbfertig einzubauen", "Den Projektstatus geheim halten und hoffen, dass es niemand merkt"], "Priorisierung nach Pflichtenheft und ehrliche Kommunikation sichern ein verlässliches, abnahmefähiges Ergebnis.", "Was hat Vorrang: stabile Muss-Kriterien oder ungetestete Extras?"),
              cc("Welche Gliederung überzeugt in einer 10-minütigen Projektpräsentation vor Fachpublikum und Lehrkraft?", "1. Ausgangsproblem & Ziel · 2. Lösungsweg/Architektur · 3. Vorbereitete Live-Demo · 4. Evaluation & Reflexion", ["10 Minuten lang jede einzelne Codezeile wortwörtlich vorlesen", "Ohne Einführung sofort das Gantt-Diagramm in 6-Punkt-Schrift zeigen"], "Zuhörer brauchen zuerst den roten Faden (Problem und Nutzen), dann Belege (Architektur + Demo) und eine ehrliche Einordnung.", "Wie nimmst du dein Publikum strukturiert mit?"),
            ],
            [
              cc("Während einer Live-Demo in der Abschlusspräsentation fällt unerwartet das Schul-WLAN aus. Wie hat ein gut vorbereitetes Team vorgesorgt?", "Lokale Offline-Demo bzw. vorbereitete Screenshots/Video-Backup der wichtigsten Schritte als Rückfallebene bereithalten", ["Die Präsentation sofort abbrechen", "5 Minuten schweigend versuchen, den Router neu zu starten"], "Ein einfacher Offline-Plan nimmt Stress aus der Präsentation und zeigt professionelle Vorbereitung.", "Wie sicherst du eine Live-Demo gegen technische Pannen ab?"),
              cc("Welche Rückmeldung im Team-Feedback verbindet fachliche Kritik mit Wertschätzung am besten?", "„Deine SQL-Abfragen liefern exakt die gewünschten Kennzahlen. Wenn wir noch zwei kurze Kommentare zu den JOINs ergänzen, kann auch der Rest des Teams sie später leicht warten.“", ["„Dein Code ist unlesbar, das musst du komplett neu machen.“", "„Ist mir eigentlich egal, Hauptsache wir sind fertig.“"], "Konkretes Lob plus konstruktiver, auf die Sache bezogener Verbesserungsvorschlag motiviert und erhöht die Qualität.", "Woran erkennst du konstruktives und wertschätzendes Feedback?"),
            ],
          ),
          cases(
            "projekt-reflexion",
            [
              cc("Woran misst du bei der abschließenden Evaluation objektiv, ob dein IT-Projekt erfolgreich war?", "Am Soll-Ist-Abgleich gegen die im Pflichtenheft definierten Ziele, Testfälle, Zeit- und Qualitätskriterien", ["Ausschließlich an der Anzahl der verwendeten Farben", "Daran, wie viele Stunden man nachts durchgearbeitet hat"], "Objektive Kriterien aus Pflichtenheft und Testprotokoll bilden den verbindlichen Bewertungsmaßstab.", "Welches Dokument definiert die Abnahmekriterien?"),
              cc("Welchen Vorteil hat die iterative Vorgehensweise besonders in Schüler- und Praxisteams?", "Man erhält rasch erste Erfolgserlebnisse, erkennt Schnittstellenprobleme früh und hat am Ende sicher ein lauffähiges Produkt", ["Man muss gar keine Ziele mehr definieren", "Man spart sich jede Absprache im Team"], "Frühe lauffähige Stände reduzieren das Risiko, am Ende mit unfertigen Einzelteilen dazustehen.", "Welches Projektrisiko senkt iteratives Arbeiten drastisch?"),
            ],
            [
              cc("In der Abschlussreflexion sagt ein Teammitglied: ‚Es gab überhaupt keine Probleme, alles lief perfekt‘, obwohl eine Woche Verzug bei den Tests entstand. Was fehlt dieser Reflexion?", "Ehrliche, kritische Analyse der Abweichung (Soll vs. Ist) und konkrete Schlüsse, wie Testzeiten künftig realistischer geplant werden", ["Noch mehr Eigenlob", "Eine Schuldzuweisung an ein einzelnes Mitglied"], "Eine gute Reflexion beschönigt nicht, sondern leitet aus echten Erfahrungen tragfähige Verbesserungen ab.", "Was macht eine Reflexion wirklich wertvoll?"),
              cc("Nach der Präsentation stellt eine Zuhörerin eine kritische Frage zu einer nicht umgesetzten Sicherheitsfunktion. Wie reagierst du souverän?", "Die Grenze offen anerkennen, sachlich begründen (Projektumfang/Priorität) und kurz skizzieren, wie man sie im nächsten Ausbauschritt ergänzen würde", ["Behaupten, die Funktion sei eingebaut, obwohl sie fehlt", "Die Frage ignorieren"], "Fachliche Souveränität zeigt sich in Transparenz, Kenntnis der Grenzen und konstruktivem Ausblick.", "Wie gehst du professionell mit berechtigter Kritik um?"),
            ],
          ),
        ],
      }),
    ],
  },
];
