import { topic } from "./topic";
import { numberField, numeric } from "./helpers";
import { fmt } from "../exercises/format";
import { badge, chain, lines, node, table, wrapLines } from "../lab/draw";
import { ganttLab, stuecklisteLab } from "../lab/labs-business";
import { euro } from "../lab/shop";
import { line, rect, text } from "../lab/svg";

/*
 * Lernbereiche „ERP-Systeme – Finanzbuchhaltung“ (W LB 14, T LB 12),
 * „ERP-Systeme – Material- und Produktionswirtschaft“ (W LB 15, T LB 13) and
 * „IT-Projekt“ (W LB 16, T LB 14). The app explains and trains; the work in a
 * real IUS and the project itself stay in class.
 */

function verdict(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

/** The modules of an IUS around one shared database. */
function ius(active: string[], tone = "lab-fill-ok"): string {
  const mods: Array<[string, number, number]> = [["Vertrieb", 30, 20], ["Einkauf", 370, 20], ["Lager", 30, 130], ["Produktion", 370, 130], ["Finanzbuchhaltung", 200, 200]];
  let svg = `<ellipse cx="260" cy="110" rx="70" ry="32" class="lab-fill-c lab-cell" />` + text(260, 106, "gemeinsame", "lab-text-small", "middle") + text(260, 121, "Datenbank", "lab-text-small", "middle");
  mods.forEach(([name, x, y]) => {
    svg += line(x + 60, y + 18, 260, 110, "lab-thin");
    svg += node(x, y, 120, 36, name, active.includes(name) ? tone : "lab-fill-a");
  });
  return svg;
}

// ─── IUS und integrierte Datenhaltung ────────────────────────────────────

export const erpGrundlagen = topic({
  id: "erp-grundlagen",
  title: "Integrierte Unternehmenssoftware",
  subtitle: "Geschäftsprozesse, Module, Mandant und Stammdaten",
  why: "Fast jedes Unternehmen arbeitet mit einer ERP-Software. Wer ihre Logik versteht, findet sich in jedem System schnell zurecht.",
  workshop: "Werkstatt: Ein Kunde in der IUS",
  paragraphs: [
    "Ein <strong>Geschäftsprozess</strong> ist eine Folge von Tätigkeiten, die für einen Kunden oder das Unternehmen einen Wert schafft, z. B. von der Bestellung bis zum Zahlungseingang. Eine <strong>Integrierte Unternehmenssoftware (IUS)</strong>, auch ERP-System (Enterprise Resource Planning), unterstützt alle Prozesse mit <strong>Modulen</strong> wie Vertrieb, Einkauf, Lager, Produktion und Finanzbuchhaltung, die auf <strong>eine gemeinsame Datenbank</strong> zugreifen.",
    "Der betriebswirtschaftliche Nutzen der <strong>integrierten Datenhaltung</strong>: Jede Information wird nur einmal erfasst und steht sofort allen Abteilungen zur Verfügung. Das vermeidet Redundanz und Widersprüche, spart Doppelarbeit, liefert aktuelle Auswertungen und erzeugt Buchungen automatisch aus den Vorgängen. Dem stehen Kosten für Lizenzen, Einführung und Schulung und eine Abhängigkeit vom Anbieter gegenüber.",
    "Ein <strong>Mandant</strong> ist eine in sich abgeschlossene Einheit im System, z. B. ein Unternehmen oder ein Übungsunternehmen. <strong>Stammdaten</strong> ändern sich selten und werden immer wieder verwendet: Kunden (in der Buchhaltung <strong>Debitoren</strong>), Lieferanten (<strong>Kreditoren</strong>), Artikel, Konten. <strong>Bewegungsdaten</strong> entstehen bei jedem Vorgang: Aufträge, Lieferungen, Rechnungen, Zahlungen. Vor dem ersten Vorgang müssen die nötigen Stammdaten angelegt sein.",
  ],
  example:
    "<p>Die Möbel Huber GmbH legt den neuen Kunden „Hotel Seeblick“ einmal als Debitor an (Name, Anschrift, Zahlungsbedingungen). Vertrieb, Lager und Finanzbuchhaltung greifen auf denselben Datensatz zu: Der Kundenauftrag, der Lieferschein und die Ausgangsrechnung tragen ohne erneute Eingabe dieselbe Anschrift.</p>",
  rule:
    "Eine IUS verbindet alle Module über eine gemeinsame Datenbank: einmal erfassen, überall nutzen. Stammdaten (Debitoren, Kreditoren, Artikel) werden vor den Bewegungsdaten (Aufträge, Rechnungen) angelegt.",
  terms: [
    ["IUS / ERP-System", "Integrierte Unternehmenssoftware mit Modulen auf einer gemeinsamen Datenbank."],
    ["Debitor und Kreditor", "Debitor: Kunde (schuldet uns); Kreditor: Lieferant (wir schulden ihm)."],
    ["Stamm- und Bewegungsdaten", "dauerhaft genutzte Grunddaten · Daten einzelner Vorgänge."],
  ],
  quiz: [
    "Welcher Datensatz ist ein Stammdatum?",
    "die Anschrift eines Lieferanten",
    "die Rechnung vom 3. März",
    "der Zahlungseingang von heute",
    "Die Anschrift wird immer wieder verwendet und ändert sich selten; Rechnung und Zahlung sind Bewegungsdaten.",
  ],
  stations: [
    {
      goal: "Der Kunde Hotel Seeblick zieht um. Sorge dafür, dass alle Abteilungen die neue Anschrift nutzen.",
      options: ["In jedem Modul getrennt ändern", "Einmal im Debitorenstammsatz ändern", "Nur in der Buchhaltung ändern"],
      outcomes: [
        "Doppelarbeit und Gefahr von Widersprüchen.",
        "Richtig: Die gemeinsame Datenbank liefert allen Modulen die neue Anschrift.",
        "Lieferscheine gingen weiter an die alte Anschrift.",
      ],
      success: 1,
      draw: (choice) => ius(choice === 1 ? ["Vertrieb", "Einkauf", "Lager", "Produktion", "Finanzbuchhaltung"] : choice === 0 ? ["Vertrieb", "Lager"] : ["Finanzbuchhaltung"], choice === 1 ? "lab-fill-ok" : "lab-fill-b") +
        verdict(250, ["Mehrfacherfassung.", "Integrierte Datenhaltung.", "Andere Module veraltet."][choice], choice === 1),
    },
    {
      goal: "Lege den Holzlieferanten Forst Maier richtig an.",
      options: ["als Debitor", "als Kreditor", "als Artikel"],
      outcomes: [
        "Debitoren sind Kunden, die uns etwas schulden.",
        "Richtig: Lieferanten sind Kreditoren; wir schulden ihnen den Rechnungsbetrag.",
        "Artikel sind Waren, keine Geschäftspartner.",
      ],
      success: 1,
      draw: (choice) =>
        table(16, 10, ["Debitoren", "Kreditoren", "Artikel"][choice], ["Nr.", "Name", "Zahlungsziel"], [[["D-1002", "K-7004", "A-3301"][choice], "Forst Maier", "30 Tage"]], { widths: [80, 160, 120], mark: choice === 1 ? [[0, 1]] : [], bad: choice === 1 ? [] : [[0, 1]] }) +
        verdict(90, ["Kunde statt Lieferant.", "Lieferant = Kreditor.", "Geschäftspartner ist kein Artikel."][choice], choice === 1),
    },
    {
      goal: "Ordne „Ausgangsrechnung 4711 vom 3. März“ richtig ein.",
      options: ["Stammdatum", "Bewegungsdatum", "Mandant"],
      outcomes: [
        "Stammdaten werden immer wieder verwendet; diese Rechnung gehört zu genau einem Vorgang.",
        "Richtig: Eine Rechnung entsteht bei einem einzelnen Geschäftsfall.",
        "Ein Mandant ist eine ganze Unternehmenseinheit.",
      ],
      success: 1,
      draw: (choice) =>
        node(16, 20, 230, 70, "Stammdaten", choice === 0 ? "lab-fill-b" : "lab-fill-a", "Debitoren, Kreditoren, Artikel") +
        node(270, 20, 230, 70, "Bewegungsdaten", choice === 1 ? "lab-fill-ok" : "lab-fill-a", "Aufträge, Rechnungen, Zahlungen") +
        node(140, 110, 240, 40, "Mandant: Möbel Huber GmbH", choice === 2 ? "lab-fill-b" : "lab-fill-c") +
        verdict(170, ["Falsche Kategorie.", "Bewegungsdatum.", "Falsche Ebene."][choice], choice === 1),
    },
  ],
  guided: [
    ["Was kennzeichnet eine integrierte Unternehmenssoftware?", "Alle Module arbeiten mit einer gemeinsamen Datenbank.", "Jede Abteilung hat eine eigene Tabellenkalkulation.", "Sie besteht nur aus der Buchhaltung.", "Integration heißt: einmal erfassen, überall nutzen.", "Was teilen sich die Module?"],
    ["Wie heißt ein Kunde in der Finanzbuchhaltung?", "Debitor", "Kreditor", "Mandant", "Debitoren schulden dem Unternehmen Geld.", "Wer schuldet wem?"],
    ["Was ist ein Mandant in einer IUS?", "eine in sich abgeschlossene Unternehmenseinheit im System", "ein Benutzerkonto", "ein Artikel", "Jeder Mandant hat eigene Stamm- und Bewegungsdaten.", "Firma im System …"],
    ["Was muss angelegt sein, bevor ein Kundenauftrag erfasst wird?", "die Stammdaten von Kunde und Artikel", "die Zahlung", "die Mahnung", "Bewegungsdaten bauen auf Stammdaten auf.", "Worauf verweist ein Auftrag?"],
  ],
  transfer: [
    ["Ein Betrieb führt Kunden in drei verschiedenen Programmen. Welcher Nutzen spricht für eine IUS?", "keine Mehrfacherfassung, keine widersprüchlichen Kundendaten", "mehr Bildschirme", "weniger Datenschutz", "Integrierte Datenhaltung vermeidet Redundanz und Inkonsistenz.", "Denke an die Anomalien aus der Datenbanklehre."],
    ["Welcher Nachteil einer IUS-Einführung muss bewertet werden?", "hohe Kosten für Lizenzen, Anpassung und Schulung", "Daten stehen sofort allen Modulen zur Verfügung", "automatische Buchungen", "Nutzen und Kosten gehören in eine Bewertung.", "Was kostet die Einführung?"],
    ["Ein Mitarbeiter legt einen bestehenden Kunden versehentlich ein zweites Mal an. Was droht?", "Offene Posten und Umsätze verteilen sich auf zwei Debitoren.", "Nichts, die IUS erkennt es immer.", "Der Kunde bekommt einen Rabatt.", "Doppelte Stammdaten erzeugen Fehler in allen Modulen.", "Wo landen künftige Rechnungen?"],
    ["Welcher Geschäftsprozess beginnt mit dem Kundenauftrag und endet mit dem Zahlungseingang?", "der Absatz- oder Vertriebsprozess", "der Beschaffungsprozess", "der Personalprozess", "Vom Auftrag über Lieferung und Rechnung bis zur Zahlung.", "Wer kauft hier bei wem?"],
  ],
});

// ─── Geschäftsfälle in der Finanzbuchhaltung ─────────────────────────────

function buchung(soll: string[], haben: string[], ok: boolean): string {
  return table(16, 10, "Buchungssatz (automatisch erzeugt)", ["Soll", "Haben"], soll.map((s, i) => [s, haben[i] ?? ""]), { widths: [244, 244], mark: ok ? [[0, 0]] : [], bad: ok ? [] : [[0, 0]] });
}

export const erpFibu = topic({
  id: "erp-fibu",
  title: "Geschäftsfälle mit der IUS bearbeiten",
  subtitle: "Eingangs- und Ausgangsrechnungen, Zahlungen, offene Posten",
  why: "In einer IUS bucht man selten von Hand: Die Software erzeugt die Buchungen aus den Vorgängen. Wer versteht, was sie bucht, erkennt Fehler und wertet richtig aus.",
  workshop: "Werkstatt: Was bucht die IUS?",
  paragraphs: [
    "Erfasst man in der IUS eine <strong>Eingangsrechnung</strong> eines Kreditors, bucht das System automatisch: Aufwand (z. B. 6000 AWR für Rohstoffe) und 2600 Vorsteuer im Soll an 4400 Verbindlichkeiten im Haben. Bei einer <strong>Ausgangsrechnung</strong> an einen Debitor: 2400 Forderungen an 5000 Umsatzerlöse und 4800 Umsatzsteuer. Ein <strong>Zahlungseingang</strong> bucht 2800 Bank an 2400 Forderungen, ein Zahlungsausgang 4400 Verbindlichkeiten an 2800 Bank.",
    "Die <strong>Offene-Posten-Liste</strong> zeigt alle unbezahlten Rechnungen je Debitor oder Kreditor mit Fälligkeit. Daraus folgen Mahnungen an säumige Kunden und Zahlungsvorschläge für eigene Rechnungen. Saldenlisten und Auswertungen wie Umsatz je Kunde entstehen ohne zusätzliche Erfassung.",
    "Abgeschlossene Geschäftsfälle <strong>wertet</strong> man aus, indem man Belege, Buchungen und offene Posten vergleicht: Stimmt der Betrag? Ist die Rechnung ausgeglichen? Wurde Skonto genutzt? Die eigentliche Arbeit in einer IUS findet im Unterricht in einem Übungsmandanten statt; hier geht es um die Logik dahinter.",
  ],
  example:
    "<p>Eingangsrechnung von Forst Maier über Holz: netto 2 000,00 €, USt 19 % 380,00 €, brutto 2 380,00 €. Die IUS bucht: 6000 AWR 2 000,00 € und 2600 VORST 380,00 € an 4400 VE 2 380,00 €. Der Posten steht offen, bis die Zahlung gebucht ist: 4400 VE an 2800 BK 2 380,00 €.</p>",
  rule:
    "Eingangsrechnung: Aufwand + Vorsteuer an Verbindlichkeiten. Ausgangsrechnung: Forderungen an Umsatzerlöse + Umsatzsteuer. Zahlungen gleichen die offenen Posten aus.",
  terms: [
    ["Offener Posten", "Rechnung, die noch nicht (vollständig) bezahlt ist."],
    ["Vorsteuer und Umsatzsteuer", "Vorsteuer: in Eingangsrechnungen bezahlt; Umsatzsteuer: in Ausgangsrechnungen berechnet."],
    ["Automatische Buchung", "Die IUS erzeugt den Buchungssatz aus dem erfassten Vorgang."],
  ],
  quiz: [
    "Die IUS erfasst eine Ausgangsrechnung über 1 190 € brutto. Welches Konto steht im Soll?",
    "2400 Forderungen",
    "4400 Verbindlichkeiten",
    "2600 Vorsteuer",
    "Der Kunde schuldet uns den Betrag: Forderung im Soll, Umsatzerlöse und Umsatzsteuer im Haben.",
  ],
  stations: [
    {
      goal: "Welchen Buchungssatz erzeugt die IUS für eine Eingangsrechnung über Rohstoffe, netto 1 000 €?",
      options: ["6000 AWR 1 000 und 2600 VORST 190 an 4400 VE 1 190", "4400 VE 1 190 an 6000 AWR 1 000 und 2600 VORST 190", "2400 FO 1 190 an 5000 UEFE 1 000 und 4800 UST 190"],
      outcomes: [
        "Richtig: Aufwand und Vorsteuer im Soll, die Schuld beim Lieferanten im Haben.",
        "Soll und Haben vertauscht.",
        "Das ist eine Ausgangsrechnung an einen Kunden.",
      ],
      success: 0,
      draw: (choice) => [
        buchung(["6000 AWR 1 000,00 €", "2600 VORST 190,00 €"], ["4400 VE 1 190,00 €"], true),
        buchung(["4400 VE 1 190,00 €"], ["6000 AWR 1 000,00 €", "2600 VORST 190,00 €"], false),
        buchung(["2400 FO 1 190,00 €"], ["5000 UEFE 1 000,00 €", "4800 UST 190,00 €"], false),
      ][choice] + verdict(110, ["Korrekte Eingangsrechnung.", "Soll und Haben vertauscht.", "Falscher Geschäftsfall."][choice], choice === 0),
    },
    {
      goal: "Der Kunde Hotel Seeblick überweist 2 975 € für Rechnung 4711. Was bucht die IUS?",
      options: ["2800 BK an 2400 FO", "2400 FO an 2800 BK", "2800 BK an 5000 UEFE"],
      outcomes: [
        "Richtig: Das Bankguthaben steigt, die Forderung ist ausgeglichen.",
        "Vertauscht: Die Forderung würde größer.",
        "Der Umsatz wurde schon mit der Rechnung gebucht; doppelt gebucht wäre er zu hoch.",
      ],
      success: 0,
      draw: (choice) => buchung([["2800 BK 2 975,00 €", "2400 FO 2 975,00 €", "2800 BK 2 975,00 €"][choice]], [["2400 FO 2 975,00 €", "2800 BK 2 975,00 €", "5000 UEFE 2 975,00 €"][choice]], choice === 0) +
        table(16, 80, "Offene Posten Hotel Seeblick", ["Rechnung", "Betrag", "Status"], [["4711", "2 975,00 €", choice === 0 ? "ausgeglichen" : "offen"]], { widths: [120, 120, 120], mark: choice === 0 ? [[0, 2]] : [], bad: choice === 0 ? [] : [[0, 2]] }) +
        verdict(150, ["Posten ausgeglichen.", "Posten falsch.", "Umsatz doppelt."][choice], choice === 0),
    },
    {
      goal: "Werte die Offene-Posten-Liste aus: Wer bekommt heute (15. Mai) eine Mahnung?",
      options: ["Rechnung 4720, fällig am 30. Mai", "Rechnung 4703, fällig am 2. Mai, unbezahlt", "Rechnung 4690, bezahlt am 28. April"],
      outcomes: [
        "Noch nicht fällig.",
        "Richtig: fällig und unbezahlt.",
        "Bereits bezahlt; der Posten ist ausgeglichen.",
      ],
      success: 1,
      draw: (choice) =>
        table(16, 10, "Offene-Posten-Liste Debitoren, Stand 15. Mai", ["Rechnung", "Kunde", "fällig am", "Status"], [["4690", "Café Rot", "28. April", "bezahlt"], ["4703", "Hotel Seeblick", "2. Mai", "offen"], ["4720", "Pension Sonne", "30. Mai", "offen"]],
          { widths: [80, 140, 110, 100], hit: [[2, 1, 0][choice]], bad: [[1, 2]] }) +
        verdict(110, ["Noch nicht fällig.", "Mahnung berechtigt.", "Bereits bezahlt."][choice], choice === 1),
    },
  ],
  numeric: [
    numeric("fibu", (rng, level) => {
      if (level === 1) {
        const netto = rng.pick([800, 1200, 2500, 4000]);
        const vorsteuer = Math.round(netto * 19) / 100;
        return {
          prompt: `Eine Eingangsrechnung über Rohstoffe lautet auf ${fmt(netto, 0)} € netto. Welchen Betrag bucht die IUS auf 4400 Verbindlichkeiten?`,
          given: [`netto: ${fmt(netto, 0)} €`, "USt-Satz: 19 %"],
          formulaHint: "Verbindlichkeit = Bruttobetrag = Netto + 19 % Vorsteuer.",
          fields: [numberField("4400 VE =", netto + vorsteuer, "€", 2, [{ value: netto, hint: "Der Lieferant bekommt den Bruttobetrag; die Vorsteuer gehört dazu." }])],
          steps: [`Vorsteuer: ${fmt(netto, 0)} · 0,19 = ${euro(vorsteuer)} €`, `brutto: ${fmt(netto, 0)} + ${euro(vorsteuer)}`, `<strong>${euro(netto + vorsteuer)} €</strong>`],
        };
      }
      const rechnungen = [rng.pick([1190, 2380, 595]), rng.pick([714, 1428, 3570]), rng.pick([476, 952, 1785])];
      const bezahlt = rng.int(0, 2);
      const offen = rechnungen.reduce((a, b) => a + b, 0) - rechnungen[bezahlt];
      return {
        prompt: `Ein Debitor hat drei Ausgangsrechnungen über ${rechnungen.map((r) => `${fmt(r, 0)} €`).join(", ")}. Die IUS bucht einen Zahlungseingang, der genau die Rechnung über ${fmt(rechnungen[bezahlt], 0)} € ausgleicht. Wie hoch ist die Summe der offenen Posten danach?`,
        given: [],
        fields: [numberField("offen =", offen, "€", 2, [{ value: rechnungen.reduce((a, b) => a + b, 0), hint: "Der Zahlungseingang gleicht eine Rechnung aus; sie ist nicht mehr offen." }])],
        steps: [`Summe aller Rechnungen: ${fmt(rechnungen.reduce((a, b) => a + b, 0), 0)} €`, `minus ausgeglichene Rechnung ${fmt(rechnungen[bezahlt], 0)} €`, `<strong>${euro(offen)} €</strong>`],
      };
    }),
  ],
  guided: [
    ["Welches Konto steht bei einer Eingangsrechnung im Haben?", "4400 Verbindlichkeiten", "2400 Forderungen", "2800 Bank", "Die Schuld beim Lieferanten steigt.", "Wem schulden wir Geld?"],
    ["Was zeigt die Offene-Posten-Liste?", "alle noch nicht bezahlten Rechnungen", "alle Artikel im Lager", "alle Mitarbeiter", "Offene Posten sind unbezahlte Rechnungen.", "Was ist noch offen?"],
    ["Welches Konto wird bei einem Zahlungseingang des Kunden im Haben gebucht?", "2400 Forderungen", "2800 Bank", "5000 Umsatzerlöse", "Die Forderung erlischt; die Bank steht im Soll.", "Was verringert sich?"],
    ["Warum muss man in der IUS den Buchungssatz für eine Rechnung meist nicht selbst eingeben?", "Die IUS erzeugt ihn automatisch aus dem erfassten Vorgang.", "Weil Rechnungen nicht gebucht werden.", "Weil die Bank bucht.", "Integration: Vorgang erfassen, Buchung folgt.", "Woraus entsteht die Buchung?"],
  ],
  transfer: [
    ["In der OP-Liste steht eine Rechnung, obwohl der Kunde laut Kontoauszug bezahlt hat. Was ist die wahrscheinlichste Ursache?", "Der Zahlungseingang wurde nicht der Rechnung zugeordnet.", "Der Kunde hat zu viel bezahlt.", "Die Rechnung war eine Gutschrift.", "Ohne Zuordnung bleibt der Posten offen.", "Was verbindet Zahlung und Rechnung?"],
    ["Ein Betrieb will wissen, wie viel Umsatzsteuer er im Mai abführen muss. Woher kommen die Daten in einer IUS?", "aus den automatisch gebuchten Ausgangs- und Eingangsrechnungen des Monats", "aus einer separaten Liste der Buchhaltung", "aus der Lagerverwaltung", "Die Buchungen liegen bereits vor; Auswertung genügt.", "Was bucht die IUS bei jeder Rechnung mit?"],
    ["Eine Ausgangsrechnung wurde dem falschen Debitor zugeordnet. Welche Folge hat das?", "Der falsche Kunde wird gemahnt, der richtige nicht.", "keine, Debitoren sind austauschbar", "Die Umsatzsteuer verschwindet.", "Bewegungsdaten hängen an Stammdaten.", "Wem wird die Forderung zugerechnet?"],
    ["Warum legt man Debitoren mit Zahlungsbedingungen (z. B. 30 Tage netto) an?", "Damit die IUS Fälligkeiten berechnet und Mahnungen vorschlägt.", "Damit die Rechnung schöner aussieht.", "Das ist nur für Lieferanten nötig.", "Stammdaten steuern die automatischen Abläufe.", "Woher kennt die IUS die Fälligkeit?"],
  ],
});

// ─── Beschaffung, Produktion, Absatz ─────────────────────────────────────

export const erpProzesse = topic({
  id: "erp-prozesse",
  title: "Beschaffung, Produktion und Absatz in der IUS",
  subtitle: "Geschäftsprozesse verknüpfen und Daten anpassen",
  why: "Ein Kundenauftrag löst in der IUS eine Kette aus: Bedarf, Bestellung, Produktion, Lieferung, Rechnung. Wer die Kette kennt, versteht, warum ein Fehler am Anfang überall wirkt.",
  workshop: "Werkstatt: Prozessketten in der IUS",
  paragraphs: [
    "Der <strong>Beschaffungsprozess</strong>: Bedarf ermitteln → Bestellung beim Kreditor → Wareneingang (Lagerbestand steigt) → Rechnungsprüfung (Bestellung, Lieferschein und Rechnung stimmen überein) → Eingangsrechnung buchen → Zahlung. Der <strong>Absatzprozess</strong>: Anfrage → Angebot → Kundenauftrag → Lieferung (Lagerbestand sinkt) → Ausgangsrechnung → Zahlungseingang. Der <strong>Produktionsprozess</strong>: Produktionsauftrag → Materialentnahme → Fertigung auf Maschinen und Arbeitsplätzen (Ressourcen) → Fertigmeldung (Fertigerzeugnisse ins Lager).",
    "In der IUS sind die Prozesse <strong>verknüpft</strong>: Ein Kundenauftrag prüft den Lagerbestand; fehlt Ware, entsteht ein Produktions- oder Bestellvorschlag. Jeder Schritt erzeugt Daten für die Finanzbuchhaltung: Wareneingang und Eingangsrechnung, Lieferung und Ausgangsrechnung, Zahlungen. Material- und Finanzdaten passen dadurch immer zusammen.",
    "Damit das funktioniert, implementiert man im Mandanten die nötigen Daten: Artikel mit Einkaufs- und Verkaufspreisen, Lagerorte, <strong>Meldebestand</strong> und Mindestbestand, Stücklisten, Maschinen und Arbeitspläne. Der Meldebestand löst rechtzeitig eine Bestellung aus: Meldebestand = Tagesverbrauch · Lieferzeit in Tagen + Mindestbestand.",
  ],
  example:
    "<p>Ein Hotel bestellt 10 Stühle, im Lager sind 4. Die IUS reserviert die 4 und erzeugt einen Produktionsauftrag über 6 Stühle. Dafür braucht sie Holz: Der Bestand sinkt unter den Meldebestand von 20 · 5 + 30 = 130 Brettern, also schlägt sie eine Bestellung beim Kreditor Forst Maier vor.</p>",
  rule:
    "Beschaffung: Bestellung → Wareneingang → Rechnungsprüfung → Zahlung. Absatz: Auftrag → Lieferung → Rechnung → Zahlungseingang. Die IUS verknüpft sie über Lager, Produktion und Finanzbuchhaltung. Meldebestand = Tagesverbrauch · Lieferzeit + Mindestbestand.",
  terms: [
    ["Rechnungsprüfung", "Vergleich von Bestellung, Lieferschein (Wareneingang) und Rechnung."],
    ["Meldebestand", "Tagesverbrauch · Lieferzeit + Mindestbestand; löst eine Bestellung aus."],
    ["Produktionsauftrag", "Auftrag, eine Menge eines Erzeugnisses mit Material und Ressourcen zu fertigen."],
  ],
  quiz: [
    "Ein Kundenauftrag über 10 Stühle trifft ein, im Lager sind 4. Was schlägt die IUS vor?",
    "einen Produktionsauftrag über 6 Stühle",
    "einen Produktionsauftrag über 10 Stühle",
    "keine Aktion, weil Stühle im Lager sind",
    "Die IUS verrechnet den Lagerbestand: 10 − 4 = 6 müssen gefertigt werden.",
  ],
  stations: [
    {
      goal: "Bringe den Beschaffungsprozess in die richtige Reihenfolge.",
      options: ["Zahlung → Bestellung → Wareneingang → Rechnungsprüfung", "Bestellung → Wareneingang → Rechnungsprüfung → Zahlung", "Wareneingang → Zahlung → Bestellung → Rechnungsprüfung"],
      outcomes: [
        "Bezahlt wird erst nach geprüfter Lieferung und Rechnung.",
        "Richtig: Erst bestellen, dann Ware annehmen, Rechnung prüfen, zahlen.",
        "Ware kommt nicht vor der Bestellung.",
      ],
      success: 1,
      draw: (choice) =>
        chain(16, 30, [["Zahlung", "Bestellung", "Wareneingang", "Rechnungsprüfung"], ["Bestellung", "Wareneingang", "Rechnungsprüfung", "Zahlung"], ["Wareneingang", "Zahlung", "Bestellung", "Rechnungsprüfung"]][choice], -1, 488, choice === 1 ? 3 : -1) +
        lines(16, 110, ["FiBu: Eingangsrechnung und Zahlung werden automatisch gebucht."]) +
        verdict(140, ["Zahlung vor Prüfung.", "Richtige Prozesskette.", "Ware ohne Bestellung."][choice], choice === 1),
    },
    {
      goal: "Was vergleicht die Rechnungsprüfung?",
      options: ["Bestellung, Wareneingang und Rechnung", "nur Rechnung und Kontoauszug", "Angebot und Werbeprospekt"],
      outcomes: [
        "Richtig: Menge, Preis und Artikel müssen in allen drei Belegen übereinstimmen.",
        "So bliebe unbemerkt, wenn weniger geliefert als berechnet wurde.",
        "Diese Belege sind nicht verbindlich.",
      ],
      success: 0,
      draw: (choice) =>
        table(16, 10, "Rechnungsprüfung Bretter Fichte", ["Beleg", "Menge", "Preis je Stück"], [["Bestellung", "200", "4,50 €"], ["Wareneingang", "180", "–"], ["Rechnung", "200", "4,50 €"]], { widths: [160, 90, 130], bad: choice === 0 ? [[1, 1], [2, 1]] : [] }) +
        verdict(110, ["Abweichung gefunden: 20 Bretter zu viel berechnet.", "Abweichung bleibt unbemerkt.", "Abweichung bleibt unbemerkt."][choice], choice === 0),
    },
    {
      goal: "Holz: Tagesverbrauch 20 Bretter, Lieferzeit 5 Tage, Mindestbestand 30. Wähle den Meldebestand.",
      options: ["30 Bretter", "100 Bretter", "130 Bretter"],
      outcomes: [
        "Dann ist der Mindestbestand aufgebraucht, bevor die Lieferung kommt.",
        "Der Mindestbestand für Störungen fehlt.",
        "Richtig: 20 · 5 + 30 = 130.",
      ],
      success: 2,
      draw: (choice) => {
        const melde = [30, 100, 130][choice];
        let svg = rect(40, 20, 440, 160, "lab-plot-bg");
        const y = (b: number) => 180 - (b / 300) * 160;
        const pts: string[] = [];
        for (let t = 0; t <= 14; t++) pts.push(`${(40 + (t / 14) * 440).toFixed(1)},${y(Math.max(0, 280 - 20 * t)).toFixed(1)}`);
        svg += `<polyline points="${pts.join(" ")}" class="lab-curve" />`;
        svg += line(40, y(melde), 480, y(melde), "lab-dashed") + text(484, y(melde) + 4, `Meldebestand ${melde}`, "lab-text-small", "end");
        svg += line(40, y(30), 480, y(30), "lab-bad-stroke") + text(484, y(30) - 4, "Mindestbestand 30", "lab-text-small", "end");
        const bestelltag = (280 - melde) / 20;
        const ankunft = 280 - 20 * (bestelltag + 5);
        svg += text(40, 200, `Bestellung an Tag ${fmt(bestelltag, 1)}, ${ankunft >= 0 ? `Ware kommt bei Bestand ${fmt(ankunft, 0)}` : `Lager ${fmt(-ankunft / 20, 1)} Tage leer, bevor die Ware kommt`}`, `lab-text-small ${ankunft >= 30 ? "lab-text-ok" : "lab-text-bad"}`);
        return svg + verdict(214, ["Lieferlücke: Mindestbestand unterschritten.", "Mindestbestand angegriffen.", "Ware kommt, wenn genau der Mindestbestand erreicht ist."][choice], choice === 2);
      },
    },
  ],
  numeric: [
    numeric("meldebestand", (rng, level) => {
      const verbrauch = rng.pick([10, 15, 20, 25, 40]);
      const lieferzeit = rng.int(3, 8);
      const mindest = rng.pick([20, 30, 50, 60]);
      const melde = verbrauch * lieferzeit + mindest;
      if (level === 1) {
        return {
          prompt: "Berechne den Meldebestand.",
          given: [`Tagesverbrauch: ${verbrauch} Stück`, `Lieferzeit: ${lieferzeit} Tage`, `Mindestbestand: ${mindest} Stück`],
          formulaHint: "Meldebestand = Tagesverbrauch · Lieferzeit + Mindestbestand.",
          fields: [numberField("Meldebestand =", melde, "Stück", 0, [{ value: verbrauch * lieferzeit, hint: "Der Mindestbestand als Sicherheit kommt noch dazu." }])],
          steps: [`${verbrauch} · ${lieferzeit} = ${verbrauch * lieferzeit}`, `+ ${mindest}`, `<strong>${melde} Stück</strong>`],
        };
      }
      const bestand = melde + verbrauch * rng.int(2, 6);
      const tage = (bestand - melde) / verbrauch;
      return {
        prompt: `Im Lager einer Möbelfabrik liegen ${bestand} Scharniere. Täglich werden ${verbrauch} verbraucht, die Lieferzeit beträgt ${lieferzeit} Tage, der Mindestbestand ${mindest}. Nach wie vielen Tagen schlägt die IUS die Bestellung vor?`,
        given: [],
        fields: [numberField("Tage =", tage, "", 0, [{ value: (bestand - mindest) / verbrauch, hint: "Bestellt wird beim Meldebestand, nicht erst beim Mindestbestand." }])],
        steps: [`Meldebestand: ${verbrauch} · ${lieferzeit} + ${mindest} = ${melde}`, `(${bestand} − ${melde}) : ${verbrauch}`, `<strong>${tage} Tage</strong>`],
      };
    }),
  ],
  guided: [
    ["Was passiert in der IUS beim Wareneingang?", "Der Lagerbestand des Artikels steigt.", "Die Rechnung wird bezahlt.", "Der Kunde wird gemahnt.", "Wareneingang bucht die Menge ins Lager.", "Was kommt ins Haus?"],
    ["Womit endet der Absatzprozess?", "mit dem Zahlungseingang des Kunden", "mit der Bestellung beim Lieferanten", "mit dem Wareneingang", "Auftrag, Lieferung, Rechnung, Zahlung.", "Wann ist der Verkauf abgeschlossen?"],
    ["Welche Daten braucht ein Produktionsauftrag?", "Stückliste, Arbeitsplan und verfügbare Maschinen", "nur die Kundenanschrift", "nur den Verkaufspreis", "Was gefertigt wird und womit.", "Woraus und womit wird gefertigt?"],
    ["Wann schlägt die IUS eine Bestellung vor?", "wenn der Lagerbestand den Meldebestand erreicht", "jeden Montag", "wenn der Lagerbestand 0 ist", "So kommt die Ware, bevor der Mindestbestand angegriffen wird.", "Wozu dient der Meldebestand?"],
  ],
  transfer: [
    ["Eine Fabrik ändert ihren Lieferanten; die Lieferzeit steigt von 4 auf 7 Tage. Was muss im Mandanten angepasst werden?", "der Meldebestand des Artikels", "die Kundenanschrift", "der Umsatzsteuersatz", "Längere Lieferzeit heißt früher bestellen.", "Welche Größe hängt von der Lieferzeit ab?"],
    ["Der Lieferschein nennt 180 Bretter, die Rechnung 200. Was tut die Rechnungsprüfung?", "die Rechnung beanstanden und nur 180 Bretter bezahlen", "200 bezahlen, weil die Rechnung zählt", "die Bestellung löschen", "Bezahlt wird, was bestellt und geliefert wurde.", "Welche Belege stimmen nicht überein?"],
    ["Warum stimmen in einer IUS Lagerwert und Buchhaltung ohne Zusatzarbeit überein?", "Jede Lagerbewegung erzeugt automatisch die passenden Daten für die Finanzbuchhaltung.", "Weil die Buchhaltung das Lager zählt.", "Das stimmt nie überein.", "Verknüpfung der Module über eine Datenbank.", "Wo werden die Daten erfasst?"],
    ["Ein Kunde ändert seinen Auftrag von 10 auf 15 Stühle. Was passt die IUS an?", "Produktionsauftrag und Materialbedarf werden neu berechnet.", "nur die Rechnung", "nichts", "Änderungen wirken über die Prozesskette.", "Welche Schritte hängen von der Auftragsmenge ab?"],
  ],
});

// ─── Stücklisten und Produktionsaufträge ─────────────────────────────────

export const stueckliste = topic({
  id: "stueckliste",
  title: "Stücklisten und Produktionsaufträge",
  subtitle: "Bruttobedarf, Nettobedarf und Ressourcen",
  why: "Ohne richtige Stückliste fehlen am Montag die Speichen oder es liegen 2 000 zu viel im Lager. Bedarfsermittlung ist der Kern der Produktionsplanung.",
  workshop: "Werkstatt: Bedarf aus der Stückliste",
  paragraphs: [
    "Eine <strong>Stückliste</strong> beschreibt, aus welchen Teilen und Baugruppen ein Erzeugnis in welcher Menge besteht. Die <strong>Strukturstückliste</strong> zeigt die Ebenen (Fahrrad → Laufrad → Speiche), die <strong>Mengenübersichtsstückliste</strong> fasst je Teil die Gesamtmenge für ein Erzeugnis zusammen (64 Speichen je Fahrrad).",
    "Der <strong>Bruttobedarf</strong> ist Produktionsmenge mal Menge je Einheit. Der <strong>Nettobedarf</strong> ist Bruttobedarf minus verfügbarer Lagerbestand, aber nie kleiner als 0. Bei mehreren Ebenen rechnet man von oben nach unten: Erst den Nettobedarf an Baugruppen, daraus den Bedarf an deren Teilen.",
    "Ein <strong>Produktionsauftrag</strong> in der IUS verbindet Erzeugnis, Menge, Stückliste und <strong>Ressourcen</strong> (Maschinen, Arbeitsplätze, Personal) mit einem Arbeitsplan. Die Fertigungszeit ist Rüstzeit plus Menge mal Stückzeit. Nach der Fertigmeldung bucht die IUS Materialverbrauch und Lagerzugang; abgeschlossene Aufträge wertet man nach Mengen, Zeiten und Kosten aus.",
  ],
  example:
    "<p>Auftrag: 30 Fahrräder. Laufräder brutto: 30 · 2 = 60. Im Lager 10 fertige Laufräder: netto 50. Speichen brutto: 50 · 32 = 1 600; im Lager 400: netto 1 200 Speichen bestellen. Fertigung der Laufräder auf der Einspeichmaschine: Rüstzeit 30 min + 50 · 12 min = 630 min.</p>",
  rule:
    "Bruttobedarf = Produktionsmenge · Menge je Einheit; Nettobedarf = Bruttobedarf − Lagerbestand (mindestens 0). Mehrstufig von oben nach unten rechnen. Fertigungszeit = Rüstzeit + Menge · Stückzeit.",
  terms: [
    ["Strukturstückliste", "zeigt den Aufbau eines Erzeugnisses über alle Ebenen."],
    ["Brutto- und Nettobedarf", "Bedarf aus der Stückliste · Bedarf nach Abzug des Lagerbestands."],
    ["Ressourcen", "Maschinen, Arbeitsplätze und Personal, die ein Produktionsauftrag belegt."],
  ],
  quiz: [
    "Für 40 Tische braucht man je 4 Beine; im Lager sind 60 Beine. Wie hoch ist der Nettobedarf an Beinen?",
    "100",
    "160",
    "60",
    "Brutto 40 · 4 = 160, minus 60 im Lager ergibt 100.",
  ],
  lab: stuecklisteLab(),
  numeric: [
    numeric("bedarf", (rng, level) => {
      if (level === 1) {
        const menge = rng.pick([20, 25, 40, 50]);
        const je = rng.pick([4, 6, 8]);
        const lager = rng.pick([30, 50, 80]);
        const netto = Math.max(0, menge * je - lager);
        return {
          prompt: `Ein Regal braucht ${je} Böden. Geplant sind ${menge} Regale; im Lager liegen ${lager} Böden. Wie hoch ist der Nettobedarf an Böden?`,
          given: [`Produktionsmenge: ${menge}`, `je Regal: ${je} Böden`, `Lager: ${lager} Böden`],
          formulaHint: "Bruttobedarf = Menge · Menge je Einheit; Nettobedarf = Brutto − Lager.",
          fields: [numberField("Nettobedarf =", netto, "Böden", 0, [{ value: menge * je, hint: "Das ist der Bruttobedarf; der Lagerbestand wird noch abgezogen." }])],
          steps: [`brutto: ${menge} · ${je} = ${menge * je}`, `− ${lager}`, `<strong>${netto} Böden</strong>`],
        };
      }
      const raeder = rng.pick([20, 30, 40]);
      const lagerLR = rng.pick([10, 20]);
      const lagerSp = rng.pick([200, 400, 600]);
      const lrNetto = Math.max(0, 2 * raeder - lagerLR);
      const sp = Math.max(0, 32 * lrNetto - lagerSp);
      return {
        prompt: `Ein Fahrrad hat 2 Laufräder, ein Laufrad 32 Speichen. Für ${raeder} Fahrräder liegen ${lagerLR} fertige Laufräder und ${lagerSp} Speichen im Lager. Wie viele Speichen müssen bestellt werden?`,
        given: [],
        fields: [numberField("Speichen =", sp, "", 0, [
          { value: 64 * raeder - lagerSp, hint: "Die fertigen Laufräder im Lager brauchen keine Speichen mehr; erst den Laufrad-Nettobedarf bilden." },
          { value: 32 * lrNetto, hint: "Die Speichen im Lager werden noch abgezogen." },
        ])],
        steps: [`Laufräder netto: ${2 * raeder} − ${lagerLR} = ${lrNetto}`, `Speichen brutto: ${lrNetto} · 32 = ${32 * lrNetto}`, `<strong>${32 * lrNetto} − ${lagerSp} = ${sp} Speichen</strong>`],
      };
    }),
  ],
  guided: [
    ["Was zeigt eine Strukturstückliste?", "den Aufbau eines Erzeugnisses über alle Ebenen", "die Preise aller Artikel", "die Kunden eines Produkts", "Erzeugnis, Baugruppen und Teile mit Mengen.", "Woraus besteht das Produkt?"],
    ["Wie berechnet man den Bruttobedarf?", "Produktionsmenge · Menge je Einheit", "Lagerbestand − Produktionsmenge", "Preis · Menge", "Die Stückliste liefert die Menge je Einheit.", "Wie viel braucht man ohne Lager?"],
    ["Wie viele Speichen braucht ein Fahrrad mit 2 Laufrädern zu je 32 Speichen?", "64", "32", "34", "Mengenübersicht: 2 · 32.", "Wie viele Laufräder hat ein Fahrrad?"],
    ["Was ist eine Ressource im Produktionsauftrag?", "eine Maschine oder ein Arbeitsplatz, der die Fertigung ausführt", "ein Kunde", "eine Rechnung", "Ressourcen werden für die Fertigungszeit belegt.", "Womit wird gefertigt?"],
  ],
  transfer: [
    ["Der Nettobedarf ergibt rechnerisch −20. Was bedeutet das?", "Das Lager reicht, der Nettobedarf ist 0; 20 Teile bleiben übrig.", "Man muss 20 Teile verkaufen.", "Die Stückliste ist falsch.", "Nettobedarf ist nie negativ.", "Muss etwas beschafft werden?"],
    ["Rüstzeit 45 min, Stückzeit 6 min. Wie lange dauert ein Auftrag über 50 Stück?", "345 min", "300 min", "2 250 min", "45 + 50 · 6 = 345.", "Die Rüstzeit fällt einmal an."],
    ["Warum rechnet man bei mehrstufigen Stücklisten von oben nach unten?", "Der Bedarf an Teilen hängt vom Nettobedarf der Baugruppen ab.", "Weil die Software es so sortiert.", "Die Reihenfolge ist egal.", "Fertige Baugruppen im Lager senken den Teilebedarf.", "Wovon hängt der Speichenbedarf ab?"],
    ["Eine Firma erhöht die Losgröße von 20 auf 100 Stück. Wie wirkt sich das auf die Rüstzeit je Stück aus?", "Sie sinkt, weil sich die einmalige Rüstzeit auf mehr Stück verteilt.", "Sie steigt.", "Sie bleibt gleich.", "Rüstzeit je Stück = Rüstzeit : Losgröße.", "Wie oft wird gerüstet?"],
  ],
});

// ─── Projektmanagement ───────────────────────────────────────────────────

export const projektmanagement = topic({
  id: "projektmanagement",
  title: "Ein IT-Projekt organisieren",
  subtitle: "Projektphasen, Ziele, Lastenheft, Pflichtenheft und Gantt-Diagramm",
  why: "Die meisten IT-Lösungen entstehen in Projekten. Klare Ziele, Dokumente und ein realistischer Zeitplan entscheiden über Erfolg oder Verzug.",
  workshop: "Werkstatt: Ein Gantt-Diagramm planen",
  paragraphs: [
    "Ein <strong>Projekt</strong> ist ein einmaliges, zeitlich begrenztes Vorhaben mit einem klaren Ziel, begrenzten Mitteln und einem Team. Es durchläuft <strong>Projektphasen</strong>: Definition (Problem erfassen, Ziele formulieren, Team bilden, Rollen wie Projektleitung verteilen), Planung (Arbeitspakete, Zeitplan, Ressourcen), Durchführung (umsetzen, steuern, dokumentieren) und Abschluss (präsentieren, reflektieren). Ziele formuliert man <strong>SMART</strong>: spezifisch, messbar, attraktiv, realistisch, terminiert.",
    "Das <strong>Lastenheft</strong> beschreibt die Anforderungen des Auftraggebers: <em>was</em> und <em>wofür</em>. Das <strong>Pflichtenheft</strong> beschreibt, <em>wie</em> und <em>womit</em> der Auftragnehmer sie umsetzt. Beide dienen später als Maßstab für die Abnahme.",
    "Das <strong>Gantt-Diagramm</strong> zeigt Vorgänge als Balken auf einer Zeitachse, mit Abhängigkeiten und <strong>Meilensteinen</strong>. Vorgänge, die parallel laufen können, verkürzen das Projekt. Der <strong>kritische Pfad</strong> ist die Kette von Vorgängen ohne Puffer: Verzögert sich einer davon, verschiebt sich das Projektende. Andere Vorgänge haben <strong>Puffer</strong>.",
  ],
  example:
    "<p>Projekt „Vereinsdatenbank“: A Anforderungen und Lastenheft (2 Wochen), B Datenmodell und Pflichtenheft (2), dann parallel C Programmierung (5) und D Handbuch (2), danach E Test und Präsentation (1). Dauer: 2 + 2 + 5 + 1 = 10 Wochen. Kritischer Pfad: A → B → C → E; das Handbuch hat 3 Wochen Puffer.</p>",
  rule:
    "Projekte: Definition, Planung, Durchführung, Abschluss. Lastenheft = Was und wofür (Auftraggeber), Pflichtenheft = Wie und womit (Auftragnehmer). Die Projektdauer bestimmt der kritische Pfad; Vorgänge abseits davon haben Puffer.",
  terms: [
    ["Lastenheft und Pflichtenheft", "Anforderungen des Auftraggebers · Umsetzungsplan des Auftragnehmers."],
    ["Gantt-Diagramm", "Vorgänge als Balken auf einer Zeitachse mit Abhängigkeiten und Meilensteinen."],
    ["Kritischer Pfad", "Kette ohne Puffer; sie bestimmt die Projektdauer."],
  ],
  quiz: [
    "Wer schreibt das Pflichtenheft?",
    "der Auftragnehmer, der beschreibt, wie er die Anforderungen umsetzt",
    "der Auftraggeber, der seine Wünsche notiert",
    "die Endnutzer nach der Abnahme",
    "Das Lastenheft stammt vom Auftraggeber, das Pflichtenheft vom Auftragnehmer.",
  ],
  lab: ganttLab(),
  numeric: [
    numeric("projektdauer", (rng, level) => {
      const a = rng.int(1, 3);
      const b = rng.int(1, 4);
      const c = rng.int(2, 6);
      const d = rng.int(1, 5);
      const dauer = a + b + Math.max(c, d) + 1;
      if (level === 1) {
        return {
          prompt: "Wie lange dauert das Projekt mindestens?",
          given: [`A: ${a} Wochen`, `B: ${b} Wochen, nach A`, `C: ${c} Wochen und D: ${d} Wochen, beide nach B, parallel`, "E: 1 Woche, nach C und D"],
          formulaHint: "Parallele Vorgänge: Es zählt der längere. Dauer = A + B + max(C, D) + E.",
          fields: [numberField("Dauer =", dauer, "Wochen", 0, [{ value: a + b + c + d + 1, hint: "C und D laufen parallel; addiere nur den längeren." }])],
          steps: [`max(${c}, ${d}) = ${Math.max(c, d)}`, `${a} + ${b} + ${Math.max(c, d)} + 1`, `<strong>${dauer} Wochen</strong>`],
        };
      }
      const puffer = Math.abs(c - d) || 0;
      return {
        prompt: `Ein Schülerprojekt: Nach dem Datenmodell laufen Programmierung (${c} Wochen) und Plakatgestaltung (${d} Wochen) parallel; danach folgt die Präsentation. Wie viele Wochen Puffer hat der kürzere der beiden Vorgänge?`,
        given: [],
        fields: [numberField("Puffer =", puffer, "Wochen", 0, [{ value: Math.max(c, d), hint: "Puffer ist der Unterschied zum längeren parallelen Vorgang." }])],
        steps: [`längerer Vorgang: ${Math.max(c, d)} Wochen`, `${Math.max(c, d)} − ${Math.min(c, d)}`, `<strong>${puffer} Wochen</strong>`],
      };
    }),
  ],
  guided: [
    ["Was beschreibt das Lastenheft?", "die Anforderungen des Auftraggebers", "den Programmcode", "die Lösung des Auftragnehmers", "Was soll das System leisten und wofür?", "Wer stellt die Anforderungen?"],
    ["Wofür steht das T in SMART?", "terminiert", "technisch", "teamfähig", "Ein Ziel braucht einen Termin.", "Bis wann?"],
    ["Was zeigt ein Balken im Gantt-Diagramm?", "Beginn und Dauer eines Vorgangs", "die Kosten eines Vorgangs", "die Zahl der Mitarbeitenden", "Die Länge entspricht der Dauer.", "Was steht auf der Zeitachse?"],
    ["Was passiert, wenn sich ein Vorgang auf dem kritischen Pfad um eine Woche verzögert?", "Das Projektende verschiebt sich um eine Woche.", "Nichts, er hat Puffer.", "Das Projekt wird schneller.", "Auf dem kritischen Pfad gibt es keinen Puffer.", "Hat er Puffer?"],
  ],
  transfer: [
    ["Welches Ziel ist SMART formuliert?", "„Bis 15. März läuft die Vereinsdatenbank mit Mitgliederverwaltung und Beitragsliste auf dem Vereinsrechner.“", "„Wir machen eine gute Datenbank.“", "„Die Datenbank soll irgendwann fertig sein.“", "Spezifisch, messbar, realistisch und terminiert.", "Kann man prüfen, ob es erreicht ist?"],
    ["Ein Team merkt in Woche 3, dass die Programmierung zwei Wochen länger dauert. C liegt auf dem kritischen Pfad. Was ist eine sinnvolle Steuerungsmaßnahme?", "Umfang mit dem Auftraggeber priorisieren oder Personal aus Vorgängen mit Puffer verlagern", "nichts tun und hoffen", "das Handbuch streichen, obwohl es Puffer hat und nichts ändert", "Steuern heißt Ressourcen und Umfang anpassen.", "Wo gibt es Spielraum?"],
    ["Wozu dient ein Meilenstein?", "Er markiert ein überprüfbares Zwischenergebnis zu einem Termin.", "Er verlängert das Projekt.", "Er ersetzt das Pflichtenheft.", "Meilensteine machen den Fortschritt sichtbar.", "Was prüft man an einem Meilenstein?"],
    ["Was sollte eine Projektgruppe bei der Teambildung klären?", "Rollen, Zuständigkeiten und wie Absprachen getroffen werden", "nur den Gruppennamen", "nichts, das ergibt sich", "Klare Rollen vermeiden Doppelarbeit und Lücken.", "Wer macht was?"],
  ],
});

// ─── Vorgehensmodelle und Abschluss ──────────────────────────────────────

function modell(choice: number): string {
  if (choice === 0) {
    return ["Analyse", "Entwurf", "Implementierung", "Test", "Betrieb"].map((p, i) => node(16 + i * 66, 16 + i * 30, 120, 28, p, "lab-fill-a")).join("");
  }
  if (choice === 1) {
    const left = ["Anforderungen", "Systementwurf", "Komponentenentwurf"];
    const right = ["Abnahmetest", "Systemtest", "Komponententest"];
    return left.map((p, i) => node(16 + i * 40, 16 + i * 44, 150, 30, p, "lab-fill-a")).join("") +
      right.map((p, i) => node(354 - i * 40, 16 + i * 44, 150, 30, p, "lab-fill-ok")).join("") +
      node(185, 150, 150, 30, "Implementierung", "lab-fill-c") +
      left.map((_, i) => line(166 + i * 40, 31 + i * 44, 354 - i * 40, 31 + i * 44, "lab-dashed")).join("");
  }
  return node(16, 20, 488, 34, "Product Backlog (priorisiert)", "lab-fill-a") +
    node(16, 74, 140, 50, "Sprint Planning", "lab-fill-c") + node(176, 74, 168, 50, "Sprint 1–4 Wochen", "lab-fill-ok", "Daily Scrum täglich") + node(364, 74, 140, 50, "Review + Retro", "lab-fill-c") +
    text(260, 150, "↺ nächster Sprint mit dem nächsten Inkrement", "lab-text-small", "middle");
}

export const vorgehensmodelle = topic({
  id: "vorgehensmodelle",
  title: "Vorgehensmodelle und Projektabschluss",
  subtitle: "Wasserfall, V-Modell, Spirale, Scrum; präsentieren und reflektieren",
  why: "Ob ein Projekt Schritt für Schritt oder in kurzen Runden arbeitet, hängt davon ab, wie sicher die Anforderungen sind. Die Wahl des Modells entscheidet mit über den Erfolg.",
  workshop: "Werkstatt: Das passende Vorgehensmodell",
  paragraphs: [
    "Beim <strong>Wasserfallmodell</strong> folgen Analyse, Entwurf, Implementierung, Test und Betrieb streng nacheinander; jede Phase endet mit einem Dokument. Es passt, wenn die Anforderungen von Anfang an feststehen. Das <strong>V-Modell</strong> stellt jeder Entwurfsstufe eine Teststufe gegenüber: Die Anforderungen werden im Abnahmetest geprüft, der Systementwurf im Systemtest, der Komponentenentwurf im Komponententest.",
    "<strong>Iterative</strong> Modelle wiederholen die Schritte in Runden. Das <strong>Spiralmodell</strong> beginnt jede Runde mit einer Risikoanalyse und baut Prototypen. <strong>Scrum</strong> ist ein agiles Rahmenwerk: Der Product Owner priorisiert das Product Backlog, das Entwicklungsteam liefert in <strong>Sprints</strong> von einer bis vier Wochen ein nutzbares Inkrement, der Scrum Master beseitigt Hindernisse. Feste Termine sind Sprint Planning, das tägliche <strong>Daily Scrum</strong>, das <strong>Sprint Review</strong> (Ergebnis präsentieren, Rückmeldung einholen) und die <strong>Retrospektive</strong> (Zusammenarbeit reflektieren).",
    "Jede Iteration wird <strong>dokumentiert und evaluiert</strong>: Was ist erreicht, was nicht, was ändern wir? Am Ende präsentiert das Team die Ergebnisse adressatengerecht und reflektiert die Bearbeitung kritisch, aber wertschätzend: konkrete Beobachtungen statt Schuldzuweisungen, Stärken und Verbesserungen benennen.",
  ],
  example:
    "<p>Eine Schule lässt eine App für Vertretungspläne entwickeln; welche Funktionen am wichtigsten sind, zeigt sich erst im Gebrauch. Das Team arbeitet mit Scrum in zweiwöchigen Sprints: Nach Sprint 1 können Lehrkräfte den Plan ansehen, im Review wünschen sie Push-Nachrichten, die im nächsten Sprint folgen. In der Retrospektive vereinbart das Team, Aufgaben kleiner zu schneiden.</p>",
  rule:
    "Feste Anforderungen: Wasserfall oder V-Modell (jede Entwurfsstufe hat ihre Teststufe). Unklare oder wechselnde Anforderungen: iterativ, z. B. Spirale oder Scrum mit Sprints, Review und Retrospektive. Jede Iteration wird dokumentiert und ausgewertet.",
  terms: [
    ["Wasserfallmodell", "Phasen streng nacheinander, jede mit Dokument als Ergebnis."],
    ["V-Modell", "Entwurfsstufen und Teststufen stehen sich gegenüber."],
    ["Scrum", "agil: Sprints, Product Backlog, Daily Scrum, Review, Retrospektive."],
  ],
  quiz: [
    "In welchem Scrum-Termin reflektiert das Team seine Zusammenarbeit?",
    "in der Retrospektive",
    "im Sprint Review",
    "im Daily Scrum",
    "Das Review betrachtet das Produkt mit den Beteiligten; die Retrospektive die Arbeitsweise des Teams.",
  ],
  stations: [
    {
      goal: "Ein Kunde weiß noch nicht genau, welche Funktionen seine App braucht. Wähle das Vorgehensmodell.",
      options: ["Wasserfallmodell", "V-Modell", "Scrum"],
      outcomes: [
        "Ungeeignet: Änderungen nach der Analyse sind teuer.",
        "Ungeeignet: Auch hier stehen die Anforderungen am Anfang fest.",
        "Richtig: Kurze Sprints liefern früh Ergebnisse und nehmen neue Wünsche auf.",
      ],
      success: 2,
      draw: (choice) => modell(choice) + verdict(200, ["Starr bei wechselnden Anforderungen.", "Starr bei wechselnden Anforderungen.", "Iterativ und anpassungsfähig."][choice], choice === 2),
    },
    {
      goal: "Ein Sprint ist vorbei. Das Team will besser zusammenarbeiten. Welcher Termin?",
      options: ["Sprint Review", "Retrospektive", "Daily Scrum"],
      outcomes: [
        "Im Review geht es um das Produkt und die Rückmeldung der Nutzer.",
        "Richtig: Die Retrospektive reflektiert Arbeitsweise und Zusammenarbeit.",
        "Das Daily Scrum stimmt nur den Tag ab, 15 Minuten.",
      ],
      success: 1,
      draw: (choice) => modell(2) + rect([364, 364, 176][choice], 74, [140, 140, 168][choice], 50, "lab-select", 'rx="8"') +
        verdict(200, ["Produkt statt Zusammenarbeit.", "Reflexion der Zusammenarbeit.", "Tagesabstimmung."][choice], choice === 1),
    },
    {
      goal: "Welche Teststufe prüft im V-Modell die Anforderungen des Auftraggebers?",
      options: ["Komponententest", "Systemtest", "Abnahmetest"],
      outcomes: [
        "Er prüft einzelne Bausteine gegen den Komponentenentwurf.",
        "Er prüft das Gesamtsystem gegen den Systementwurf.",
        "Richtig: Der Auftraggeber prüft das System gegen seine Anforderungen.",
      ],
      success: 2,
      draw: (choice) => modell(1) + rect([274, 314, 354][choice], [104, 60, 16][choice], 150, 30, "lab-select", 'rx="8"') +
        verdict(200, ["Falsche Ebene.", "Falsche Ebene.", "Anforderungen ↔ Abnahmetest."][choice], choice === 2),
    },
  ],
  numeric: [
    numeric("sprints", (rng, level) => {
      const backlog = rng.int(8, 20) * 10;
      const tempo = rng.pick([15, 20, 25, 30]);
      const sprints = Math.ceil(backlog / tempo);
      if (level === 1) {
        return {
          prompt: "Wie viele Sprints braucht das Team mindestens für das ganze Product Backlog?",
          given: [`Product Backlog: ${backlog} Punkte`, `Team schafft ${tempo} Punkte je Sprint`],
          formulaHint: "Backlog : Punkte je Sprint, auf ganze Sprints aufrunden.",
          fields: [numberField("Sprints =", sprints, "", 0, [{ value: Math.floor(backlog / tempo), hint: "Ein angefangener Sprint zählt ganz; aufrunden." }].filter((s) => s.value !== sprints))],
          steps: [`${backlog} : ${tempo} = ${fmt(backlog / tempo, 2)}`, "aufrunden", `<strong>${sprints} Sprints</strong>`],
        };
      }
      const laenge = rng.pick([2, 3]);
      return {
        prompt: `Ein Scrum-Team schafft ${tempo} Punkte je Sprint, ein Sprint dauert ${laenge} Wochen. Das Backlog umfasst ${backlog} Punkte. Nach wie vielen Wochen ist es frühestens abgearbeitet?`,
        given: [],
        fields: [numberField("Wochen =", sprints * laenge, "", 0, [{ value: sprints, hint: "Das ist die Zahl der Sprints; jeder dauert mehrere Wochen." }])],
        steps: [`Sprints: ${backlog} : ${tempo} aufgerundet = ${sprints}`, `${sprints} · ${laenge} Wochen`, `<strong>${sprints * laenge} Wochen</strong>`],
      };
    }),
  ],
  guided: [
    ["Welches Modell arbeitet die Phasen streng nacheinander ab?", "das Wasserfallmodell", "Scrum", "das Spiralmodell", "Jede Phase endet, bevor die nächste beginnt.", "Wasser fließt nur in eine Richtung."],
    ["Wie lange dauert ein Sprint in Scrum?", "eine bis vier Wochen", "ein Tag", "ein Jahr", "Kurze, feste Zeitfenster.", "Kurz und fest …"],
    ["Wer priorisiert in Scrum das Product Backlog?", "der Product Owner", "der Scrum Master", "der Auftraggeber im Abnahmetest", "Der Product Owner vertritt die Wünsche der Nutzer.", "Wer ist für das Produkt verantwortlich?"],
    ["Womit beginnt im Spiralmodell jede Runde?", "mit Zielen und einer Risikoanalyse", "mit dem Abnahmetest", "mit dem Betrieb", "Risiken werden in jeder Runde neu bewertet.", "Was unterscheidet die Spirale?"],
  ],
  transfer: [
    ["Ein Steuergerät für Bremsen muss vorab genau spezifiziert und lückenlos getestet werden. Welches Modell passt?", "das V-Modell", "Scrum ohne Dokumentation", "gar keins", "Feste Anforderungen und Teststufen zu jeder Entwurfsstufe.", "Wie sicher sind die Anforderungen?"],
    ["Welche Rückmeldung in einer Retrospektive ist kritisch, aber wertschätzend?", "„Die Datenbank war pünktlich fertig. Die Abstimmung zur Oberfläche kam zu spät; nächstes Mal stimmen wir sie im Daily Scrum ab.“", "„Ihr habt alles falsch gemacht.“", "„War schon okay.“", "Konkret, Stärken und Verbesserung, Vereinbarung.", "Was kann das Team daraus ändern?"],
    ["Ein Team präsentiert sein Projekt vor der Schulleitung. Was ist adressatengerecht?", "Nutzen, Ergebnis und Vorführung statt Code-Details", "jede Codezeile erklären", "nur die Probleme aufzählen", "Die Zielgruppe bestimmt Inhalt und Tiefe.", "Was interessiert die Schulleitung?"],
    ["Warum dokumentiert ein Team jede Iteration?", "um Fortschritt, Entscheidungen und Erkenntnisse nachvollziehbar zu machen und zu evaluieren", "weil die Lehrkraft es verlangt", "Dokumentation ist bei agilen Methoden verboten", "Dokumentieren und evaluieren gehört zur iterativen Vorgehensweise.", "Wie lernt das Team aus einer Iteration?"],
  ],
});
