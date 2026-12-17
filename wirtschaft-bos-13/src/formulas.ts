import type { Plan, StageId } from "./model/types";

export interface FormulaEntry {
  term: string;
  formulas: string[];
  note: string;
  plans: Plan[];
}
const BOTH: Plan[] = ["alt", "neu"];
const e = (term: string, formulas: string[], note: string, plans: Plan[] = BOTH): FormulaEntry => ({ term, formulas, note, plans });

/** Kennzahlen und Schreibweise nach der Merkhilfe des ISB; je Zeile eine Gleichung. */
export const FORMULAS: Record<StageId, FormulaEntry[]> = {
  ja: [
    e("Bilanzstruktur", [
      "Anlagequote = Anlagevermögen · 100 % / Gesamtvermögen",
      "Umlaufquote = Umlaufvermögen · 100 % / Gesamtvermögen",
      "Eigenkapitalquote = Eigenkapital · 100 % / Gesamtkapital",
      "Fremdkapitalquote = Fremdkapital · 100 % / Gesamtkapital",
      "statischer Verschuldungsgrad = Fremdkapital · 100 % / Eigenkapital",
    ], "Vertikale Kennzahlen der Strukturbilanz."),
    e("Deckung und Working Capital", [
      "Anlagendeckungsgrad I = Eigenkapital · 100 % / Anlagevermögen",
      "Anlagendeckungsgrad II = (Eigenkapital + langfristiges Fremdkapital) · 100 % / Anlagevermögen",
      "Working Capital = Umlaufvermögen − kurzfristiges Fremdkapital",
    ], "Goldene Bilanzregel: Deckungsgrad II mindestens 100 %."),
    e("Liquidität", [
      "Liquidität 1. Grades = flüssige Mittel · 100 % / kurzfristiges Fremdkapital",
      "Liquidität 2. Grades = (flüssige Mittel + Forderungen) · 100 % / kurzfristiges Fremdkapital",
      "Liquidität 3. Grades = (flüssige Mittel + Forderungen + Vorräte) · 100 % / kurzfristiges Fremdkapital",
    ], "Faustregeln: 20 %, 100 %, 200 %."),
    e("Cashflow und Schuldentilgung", [
      "Cashflow = Jahresüberschuss + Abschreibungen (− Zuschreibungen) ± Veränderung langfristiger Rückstellungen",
      "Nettoverbindlichkeiten = Fremdkapital − Kundenanzahlungen − flüssige Mittel",
      "dynamischer Verschuldungsgrad = Nettoverbindlichkeiten / Cashflow",
    ], "Ergebnis des dynamischen Verschuldungsgrads in Jahren."),
    e("Rentabilität und ROI", [
      "Eigenkapitalrentabilität = Jahresüberschuss · 100 % / Eigenkapital (AB)",
      "Gesamtkapitalrentabilität = (Jahresüberschuss + Fremdkapitalzinsen) · 100 % / Gesamtkapital (AB)",
      "Umsatzrentabilität (Jahresüberschussbezug) = Jahresüberschuss · 100 % / Umsatzerlöse",
      "Umsatzrentabilität (Kapitalertragsbezug) = (Jahresüberschuss + Fremdkapitalzinsen) · 100 % / Umsatzerlöse",
      "Kapitalumschlag = Umsatzerlöse / Kapital (AB)",
      "ROI = Umsatzrentabilität · Kapitalumschlag",
    ], "AB = Anfangsbestand. EBIT = Ergebnis vor Zinsen und Ertragsteuern."),
    e("Leverage-Effekt", ["Eigenkapitalrentabilität = GKR + (GKR − Zinssatz) · Fremdkapital / Eigenkapital"], "Positiv, solange die Gesamtkapitalrentabilität (GKR) über dem Zinssatz liegt."),
    e("Investition", [
      "Abzinsungsfaktor für das Jahr n = 1 / (1 + Zinssatz)ⁿ",
      "Kapitalwert = −Anschaffungskosten + Summe (Überschuss · Abzinsungsfaktor)",
    ], "Vorteilhaft, wenn der Kapitalwert nicht negativ ist."),
    e("Kapazitätserweiterung", ["Kapazitätserweiterungsfaktor = 2 · Nutzungsdauer / (Nutzungsdauer + 1)"], "Wirkt auf die Periodenkapazität, nicht auf die Gesamtkapazität.", ["alt"]),
  ],
  mk: [
    e("Scoring-Modell", ["Punktwert = Summe (Gewicht · Punkte)", "relativer Marktanteil = eigener Marktanteil / Marktanteil des stärksten Konkurrenten"], "Gewichte ergeben zusammen 100 %."),
    e("Normstrategien", ["hoch und hoch: investieren und wachsen", "mittlere Lage: selektiv vorgehen", "niedrig und niedrig: abschöpfen oder desinvestieren"], "Achsen: Marktattraktivität und Wettbewerbsvorteil."),
    e("Marketing-Mix", ["Produktpolitik", "Kontrahierungspolitik", "Distributionspolitik", "Kommunikationspolitik"], "Alle vier Instrumente müssen zueinander passen."),
  ],
  pr: [
    e("Produktionsziele", ["Produktivität = Output / Input (Mengen)", "Wirtschaftlichkeit = Leistung / Kosten (Werte)", "Liefertreue = pünktliche Aufträge · 100 % / alle Aufträge"], "Preise ändern nur die Wirtschaftlichkeit.", ["neu"]),
    e("Verbrauch und Kosten", ["variable Stückkosten = Summe (Verbrauch je Stück · Faktorpreis)", "Gesamtkosten K(x) = kv · x + Kf", "Stückkosten k(x) = kv + Kf / x"], "Produktionsfunktion vom Typ B: Der Verbrauch hängt von der Intensität ab."),
    e("Zeitliche Anpassung", ["K(x) = kv · x + Kf für x bis zur Normalkapazität", "K(x) = (kv + Zuschlag) · x + (Kf − Zuschlag · Normalkapazität) darüber"], "Beide Terme haben an der Grenze denselben Wert."),
    e("Nutz- und Leerkosten", ["Nutzkosten = Fixkosten · Istmenge / Kapazität", "Leerkosten = Fixkosten − Nutzkosten"], "Remanenz: Kosten sinken beim Rückgang langsamer, als sie gestiegen sind."),
    e("Verfahrensvergleich", ["kritische Menge = (Kf neu − Kf alt) / (kv alt − kv neu)", "Gewinn G(x) = E(x) − K(x)", "Deckungsbeitrag DB(x) = E(x) − Kv(x)"], "Oberhalb der kritischen Menge lohnt sich das Verfahren mit hohen Fixkosten."),
  ],
  co: [
    e("Kunden", ["Wiederbestellungsquote = Stammkunden · 100 % / gesamte Kundenzahl", "Reklamationsquote = Reklamationen · 100 % / Aufträge", "Weiterempfehlungsquote = Weiterempfehlungen · 100 % / Befragungen"], "Messgrößen der Balanced Scorecard."),
    e("Interne Prozesse", ["Fehlerquote = Ausschuss · 100 % / Produktionsmenge", "Durchlaufzeit = Umlaufbestand / Durchsatz", "Budgeterfüllung = tatsächliche Produktionskosten · 100 % / Budgetvorgabe"], "Bei Fehlerquote und Durchlaufzeit ist weniger besser."),
    e("Mitarbeitende", ["Fluktuationsrate = Abgänge · 100 % / (Personalbestand am Anfang + Zugänge)"], "Bezugsgröße nach der Merkhilfe."),
    e("Zielkostenrechnung", ["erlaubte Kosten = Zielpreis − Zielgewinn", "Ziellücke = Prognosekosten − erlaubte Kosten", "Nutzenanteil = Summe (Funktionsgewicht · Beitrag der Komponente)", "Zielkostenindex = Nutzenanteil / Kostenanteil"], "Unter 1: zu teuer gemessen am Nutzen.", ["neu"]),
    e("Flexible Plankostenrechnung", ["Plankosten = Fixkosten + variable Stückkosten · Planbeschäftigung", "Sollkosten = Fixkosten + variable Stückkosten · Istbeschäftigung", "Plankostenverrechnungssatz = Plankosten / Planbeschäftigung", "verrechnete Plankosten = Plankostenverrechnungssatz · Istbeschäftigung"], "Auf Vollkostenbasis.", ["alt"]),
    e("Abweichungen", ["Beschäftigungsabweichung = verrechnete Plankosten − Sollkosten", "Verbrauchsabweichung = Sollkosten − Istkosten", "Gesamtabweichung = Beschäftigungsabweichung + Verbrauchsabweichung"], "Negatives Vorzeichen: ungünstig.", ["alt"]),
  ],
  pe: [
    e("Motivation", ["Herzberg: Hygienefaktoren und Motivatoren", "Locke und Latham: genaue, anspruchsvolle Ziele mit Rückmeldung", "McGregor: Theorie X und Theorie Y"], "Inhaltstheorie, Prozesstheorie, Menschenbild."),
    e("Führung", ["autoritär – kooperativ (eindimensional)", "Verhaltensgitter 1.1 bis 9.9 (zweidimensional)", "Management by Exception, by Delegation, by Objectives"], "Der passende Stil hängt von Aufgabe und Team ab."),
    e("Personalentwicklung", ["into, on, near, off, along und out of the job"], "Fachliche, methodische und soziale Kompetenz."),
  ],
  wp: [
    e("Magisches Viereck", ["Preisniveaustabilität", "hoher Beschäftigungsstand", "außenwirtschaftliches Gleichgewicht", "stetiges, angemessenes Wachstum"], "§ 1 des Stabilitätsgesetzes."),
    e("Fiskalpolitik", ["Multiplikator = 1 / (1 − c)", "Gesamtwirkung = Impuls · Multiplikator"], "c: Anteil, der in jeder Runde wieder für heimische Güter ausgegeben wird."),
    e("Staatsschulden", ["Schuldenstandsquote = Schuldenstand · 100 % / BIP", "Defizitquote = Neuverschuldung · 100 % / BIP"], "Referenzwerte der EU: 60 % und 3 %."),
  ],
  am: [
    e("Arbeitslosenquote", ["Arbeitslosenquote = registrierte Arbeitslose · 100 % / (Erwerbstätige + Arbeitslose)"], "Vereinfacht nach der Bundesagentur; die ILO-Erwerbslosenquote misst anders."),
    e("Löhne", ["Lohnstückkosten = Arbeitskosten je Stunde / Arbeitsproduktivität", "verteilungsneutraler Spielraum = Produktivitätswachstum + Preissteigerung"], "Der Spielraum ist eine Näherung."),
  ],
  sp: [
    e("Formen der Strukturpolitik", ["regional: Gemeinden, Freistaat, Bund, EU", "sektoral: Erhaltung, Anpassung, Gestaltung"], "Prüfen: Zusätzlichkeit, Dauer, Wettbewerb."),
    e("Förderkosten", ["zusätzliche Arbeitsplätze = geförderte Arbeitsplätze · (1 − Mitnahmeeffekt)"], "Mitnahmeeffekt: Der Betrieb hätte auch ohne Förderung investiert."),
  ],
  wb: [
    e("GWB", ["Kartellverbot (§ 1)", "Missbrauchsaufsicht (§ 19)", "Fusionskontrolle (§§ 35 ff.)"], "Vermutung nach § 18: 40 % (ein), 50 % (bis drei), zwei Drittel (bis fünf Unternehmen)."),
    e("UWG", ["irreführend (§§ 5, 5a)", "aggressiv (§ 4a)", "unzumutbar belästigend (§ 7)"], "Ansprüche haben unter anderem Mitbewerber und Verbände (§ 8)."),
  ],
  um: [
    e("Prinzipien", ["Verursacherprinzip", "Vorsorgeprinzip", "Gemeinlastprinzip"], "Wer trägt die Kosten, und wann wird gehandelt?"),
    e("Instrumente", ["Auflage: Verhalten fest", "Steuer: Preis fest, Menge offen", "Zertifikate: Menge fest, Preis offen"], "Kostengünstigste Vermeidung: gleiche Grenzvermeidungskosten."),
  ],
  ep: [
    e("Human Development Index", ["Gesundheitsindex = (Lebenserwartung − 20) / (85 − 20)", "Bildungsindex = (bisherige Schuljahre / 15 + erwartete Schuljahre / 18) / 2", "HDI = ³√(Gesundheitsindex · Bildungsindex · Einkommensindex)"], "Ab 0,800 sehr hohe, unter 0,550 niedrige Entwicklung."),
    e("Terms of Trade", ["Terms of Trade = Exportpreisindex · 100 / Importpreisindex"], "Unter 100: schlechteres Austauschverhältnis als im Basisjahr."),
  ],
};
