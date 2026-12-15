import {
  anschaffungskosten,
  bewertungHgb,
  bipRealUndWachstum,
  bipVerwendung,
  breakevenAnalyse,
  devisenmarktGleichgewicht,
  ergebnisverwendungAG,
  fmt,
  geldschoepfung,
  kostenBeiMenge,
  kritischeAuslastung,
  lineareAbschreibung,
  lorenzUndGini,
  makeOrBuy,
  mehrstufigerDB,
  money,
  nutzwert,
  personalPortfolioFeld,
  preisniveauUndInflation,
  roundTo,
  statischeInvestition,
  tilgungsplanAnnuitaet,
  verhaltensgitterStil,
  wechselkursWirkung,
  zusatzauftragPruefen,
} from "./wirtschaft";
import type { LabKind } from "./model/types";
import { esc } from "./workshop";
import { stepIconSvg } from "./icons";

export interface LabGoal {
  id: string;
  label: string;
}

export interface LabEvaluation {
  svg: string;
  html: string;
  reachedGoals: string[];
}

export type LabValues = Record<string, number | string>;

export const LAB_DEFAULTS: Record<LabKind, LabValues> = {
  anschaffung: { kaufpreis: 100000, rabatt: 10, skonto: 2, nebenkosten: 14300, nd: 8, monate: 12 },
  bewertung: { art: "finanz-av", ak: 80000, buchwert: 65000, stichtag: 65000, dauerhaft: "ja" },
  ergebnisverwendung: { jue: 400000, gk: 1000000, gesAlt: 60000, vorstand: 25, div: 1.5, aktien: 100000 },
  kostenfunktion: { kf: 40000, kv: 25, menge: 1000 },
  breakeven: { preis: 60, kv: 35, kf: 50000, menge: 1600 },
  preisuntergrenze: { kv: 30, kf: 45000, normal: 1500, kapazitaet: 2000, zMenge: 400, zPreis: 30, zFix: 0 },
  makeorbuy: { kf: 36000, kv: 24, fremd: 42, bedarf: 2000 },
  nutzwert: { g1: 40, g2: 35, g3: 25, a1: 8, a2: 6, a3: 6, b1: 6, b2: 8, b3: 7 },
  mehrstufigdb: { m1: 1000, p1: 80, kv1: 50, f1: 12000, m2: 800, p2: 60, kv2: 45, f2: 10000, bereich: 8000, unternehmen: 10000 },
  investition: { a0: 120000, rest: 20000, nd: 5, zins: 6, fix: 8000, kv: 15, menge: 2000, preis: 36 },
  investvergleich: { fixA: 32000, kvA: 18, fixB: 56000, kvB: 12, menge: 4000 },
  annuitaet: { kredit: 100000, zins: 5, annuitaet: 24000 },
  portfolio: { leistung: 5, potenzial: 5 },
  verhaltensgitter: { sach: 5, mensch: 5 },
  bip: { c: 1900, g: 800, i: 750, x: 1600, m: 1550, index: 104, vorjahr: 3350 },
  lorenz: { q1: 10, q2: 15, q3: 20, q4: 25, q5: 30 },
  geldschoepfung: { einzahlung: 1000, mr: 10 },
  inflation: { basis: 1000, vorjahr: 1040, aktuell: 1065, nomzins: 3 },
  devisenmarkt: { a: 220, b: 100, c: 10, d: 100, exportEur: 10000, importUsd: 11500 },
};

export const LAB_GOALS: Record<LabKind, [LabGoal, LabGoal, LabGoal]> = {
  anschaffung: [
    { id: "ak-unter-95", label: "Senke die Anschaffungskosten unter 95.000 Euro." },
    { id: "afa-unter-10", label: "Drücke die zeitanteilige AfA unter 10.000 Euro." },
    { id: "skonto-sparen", label: "Erhöhe den Skonto-Abzug auf mindestens 2.500 Euro." },
  ],
  bewertung: [
    { id: "aufholung", label: "Löse bei Finanzanlagen eine Wertaufholung bis auf die AK (80.000 Euro) aus." },
    { id: "abwertung-uv", label: "Prüfe das strenge Niederstwertprinzip im Umlaufvermögen mit einer Abwertung." },
    { id: "voruebergehend-av", label: "Zeige beim abnutzbaren AV das Abschreibungsverbot bei vorübergehender Wertminderung." },
  ],
  ergebnisverwendung: [
    { id: "ges-voll", label: "Fülle die gesetzliche Rücklage so weit, dass keine Pflichteinstellung mehr anfällt." },
    { id: "hohe-div", label: "Erhöhe die Dividendenausschüttung auf mindestens 250.000 Euro." },
    { id: "ek-schonen", label: "Halte das Eigenkapital nach vollständiger Verwendung über 1.450.000 Euro." },
  ],
  kostenfunktion: [
    { id: "degression", label: "Senke die gesamten Stückkosten unter 45 Euro durch höhere Auslastung." },
    { id: "stueckfix-klein", label: "Drücke die fixen Stückkosten unter 15 Euro." },
    { id: "var-ueber-fix", label: "Erreiche, dass die variablen Gesamtkosten die Fixkosten übersteigen." },
  ],
  breakeven: [
    { id: "gewinnzone", label: "Erreiche die Gewinnzone (Gewinn > 0 Euro)." },
    { id: "bep-senken", label: "Senke die Gewinnschwellenmenge unter 1.500 Stück." },
    { id: "sicherheit-30", label: "Erreiche mindestens 30 Prozent Sicherheitsabstand." },
  ],
  preisuntergrenze: [
    { id: "zusatz-gewinn", label: "Erziele mit dem Zusatzauftrag einen Erfolgszuwachs von mindestens 4.000 Euro." },
    { id: "kapazitaet-eng", label: "Überschreite mit der Zusatzmenge die freie Kapazität." },
    { id: "unter-pug", label: "Setze Zusatzfixkosten so an, dass der Angebotspreis unter PUG_kurz fällt." },
  ],
  makeorbuy: [
    { id: "eigen-vorteil", label: "Erreiche einen Kostenvorteil der Eigenfertigung von mindestens 9.000 Euro." },
    { id: "fremd-vorteil", label: "Stelle eine Bedarfsmenge ein, bei der Fremdbezug günstiger ist." },
    { id: "krit-senken", label: "Senke die kritische Menge unter 1.500 Stück." },
  ],
  nutzwert: [
    { id: "eigen-siegt", label: "Lasse Eigenfertigung (A) vor Fremdbezug (B) gewinnen." },
    { id: "esg-stark", label: "Gewichte ESG-Kriterien mit mindestens 40 Prozent (Summe 100 Prozent)." },
    { id: "abstand-1", label: "Erziele mindestens 1,00 Punkt Vorsprung für eine Alternative." },
  ],
  mehrstufigdb: [
    { id: "db2-negativ", label: "Erzeuge für Produkt 2 einen negativen DB II (Eliminationssignal)." },
    { id: "be-hoch", label: "Steigere das Betriebsergebnis auf mindestens 25.000 Euro." },
    { id: "verlust", label: "Führe das Gesamtunternehmen in einen Betriebsverlust (< 0 Euro)." },
  ],
  investition: [
    { id: "rendite-30", label: "Steigere die Rentabilität auf mindestens 30 Prozent." },
    { id: "amort-unter-2", label: "Verkürze die Amortisationsdauer unter 2,00 Jahre." },
    { id: "stueckkosten-unter-30", label: "Senke die Stückkosten unter 30 Euro." },
  ],
  investvergleich: [
    { id: "anlage-a", label: "Finde eine Auslastung, bei der Anlage A um mindestens 6.000 Euro günstiger ist." },
    { id: "anlage-b", label: "Finde eine Auslastung, bei der Anlage B um mindestens 6.000 Euro günstiger ist." },
    { id: "krit-unter-3000", label: "Verschiebe die kritische Menge unter 3.000 Stück." },
  ],
  annuitaet: [
    { id: "schnell-tilgen", label: "Tilge das Darlehen vollständig innerhalb von höchstens 4 Jahren." },
    { id: "zins-hoch", label: "Erhöhe die Zinsen im 1. Jahr auf mindestens 8.000 Euro." },
    { id: "tilgung-verdoppelt", label: "Erreiche im 1. Jahr mindestens 25.000 Euro Tilgung." },
  ],
  portfolio: [
    { id: "star", label: "Finde das Feld ‚Stars‘ (Normstrategie: Ausbauen)." },
    { id: "fragezeichen", label: "Finde das Feld ‚Fragezeichen‘ (Normstrategie: Aufbauen)." },
    { id: "arbeitspferd", label: "Finde das Feld ‚Arbeitspferde‘ (Normstrategie: Ernten)." },
  ],
  verhaltensgitter: [
    { id: "team", label: "Stelle Teammanagement (9/9) ein." },
    { id: "autoritaer", label: "Stelle Befehl-Gehorsam-Management (9/1) ein." },
    { id: "glace", label: "Stelle Glacéhandschuh-Management (1/9) ein." },
  ],
  bip: [
    { id: "rezession", label: "Erzeuge ein negatives reales BIP-Wachstum (Rezession)." },
    { id: "defizit", label: "Erzeuge einen negativen Außenbeitrag (Importüberschuss)." },
    { id: "wachstum-3", label: "Erreiche ein reales Wirtschaftswachstum von mindestens 3 Prozent." },
  ],
  lorenz: [
    { id: "gleichheit", label: "Stelle völlige Gleichverteilung (Gini = 0,000) her." },
    { id: "ungleich-hoch", label: "Erhöhe den Gini-Koeffizienten über 0,400." },
    { id: "q1-stark", label: "Hebe das unterste Quintil auf mindestens 15 Prozent Einkommensanteil." },
  ],
  geldschoepfung: [
    { id: "mult-20", label: "Erhöhe den Geldschöpfungsmultiplikator auf mindestens 20." },
    { id: "mr-bremsen", label: "Bremse die maximale Giralgeldmenge durch höhere Mindestreserve unter 5.000 Euro." },
    { id: "hoch-gesamt", label: "Erreiche eine maximale Giralgeldmenge von mindestens 40.000 Euro." },
  ],
  inflation: [
    { id: "deflation", label: "Erzeuge eine Deflation (Inflationsrate < 0 Prozent)." },
    { id: "realzins-neg", label: "Erzeuge einen negativen Realzins (Sparer verlieren Kaufkraft)." },
    { id: "stabil-2", label: "Bringe die Inflationsrate genau in den Zielbereich zwischen 1,5 und 2,0 Prozent." },
  ],
  devisenmarkt: [
    { id: "aufwertung", label: "Löse eine Euro-Aufwertung über 1,250 USD/Euro aus." },
    { id: "abwertung", label: "Löse eine Euro-Abwertung unter 1,000 USD/Euro aus." },
    { id: "import-billig", label: "Senke den Euro-Importpreis der US-Ware unter 9.000 Euro." },
  ],
};

const input = (id: string, title: string, value: number, min: number, max: number) =>
  `<label>${title}<input id="lab-${id}" type="number" value="${value}" min="${min}" max="${max}" step="any"></label>`;
const select = (id: string, title: string, options: Array<[string, string]>, current: string) =>
  `<label>${title}<select id="lab-${id}">${options.map(([v, t]) => `<option value="${v}" ${v === current ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
const table = (titles: string[], rows: (number | string)[][]) =>
  `<div class="table-scroll"><table><thead><tr>${titles.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((x) => `<td>${typeof x === "number" ? fmt(x) : esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

/** Simple proportional horizontal bar chart SVG for labs. */
function barSvg(
  aria: string,
  bars: Array<{ label: string; value: number; display: string; accent?: boolean; negative?: boolean }>,
): string {
  const maxVal = Math.max(...bars.map((b) => Math.abs(b.value)), 1);
  const h = 24 + bars.length * 40;
  return `<svg class="lab-svg" viewBox="0 0 640 ${h}" role="img" aria-label="${esc(aria)}">
    <rect x="0" y="0" width="640" height="${h}" rx="9" fill="var(--surface)" stroke="var(--line)"/>
    ${bars
      .map((b, i) => {
        const y = 16 + i * 40;
        const w = Math.max(4, Math.round((Math.abs(b.value) / maxVal) * 290));
        const fill = b.negative ? "var(--danger)" : b.accent ? "var(--stage-accent)" : "var(--accent)";
        return `<text x="16" y="${y + 16}" font-size="11.5" font-weight="650" fill="var(--green)">${esc(b.label)}</text>
          <rect x="215" y="${y + 4}" width="290" height="18" rx="4" fill="var(--bar-track)"/>
          <rect x="215" y="${y + 4}" width="${w}" height="18" rx="4" fill="${fill}" fill-opacity="${b.accent ? "0.85" : "0.58"}"/>
          <text x="624" y="${y + 17}" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">${esc(b.display)}</text>`;
      })
      .join("")}
  </svg>`;
}

/** Two-line coordinate intersection SVG for Break-even, Make-or-Buy, Investitionsvergleich, Kostenfunktion. */
function twoLineSvg(params: {
  aria: string;
  xMax: number;
  yMax: number;
  xLabel: string;
  yLabel: string;
  line1: { label: string; y0: number; yEnd: number; color: string };
  line2?: { label: string; y0: number; yEnd: number; color: string };
  markerX?: number;
  markerY?: number;
  markerLabel?: string;
  currentX?: number;
  currentLabel?: string;
}): string {
  const { aria, xMax, yMax, xLabel, yLabel, line1, line2, markerX, markerY, markerLabel, currentX, currentLabel } = params;
  const x0 = 64;
  const x1 = 590;
  const y0 = 186;
  const y1 = 26;
  const px = (x: number) => x0 + (Math.max(0, Math.min(xMax, x)) / Math.max(xMax, 1e-6)) * (x1 - x0);
  const py = (y: number) => y0 - (Math.max(0, Math.min(yMax, y)) / Math.max(yMax, 1e-6)) * (y0 - y1);

  return `<svg class="lab-svg" viewBox="0 0 640 226" role="img" aria-label="${esc(aria)}">
    <rect x="0" y="0" width="640" height="226" rx="9" fill="var(--surface)" stroke="var(--line)"/>
    <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--muted)" stroke-width="1.4"/>
    <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="var(--muted)" stroke-width="1.4"/>
    <text x="${x1}" y="206" text-anchor="end" font-size="10.5" fill="var(--muted)">${esc(xLabel)}</text>
    <text x="${x0 + 4}" y="19" font-size="10.5" fill="var(--muted)">${esc(yLabel)}</text>
    <line x1="${px(0)}" y1="${py(line1.y0)}" x2="${px(xMax)}" y2="${py(line1.yEnd)}" stroke="${line1.color}" stroke-width="2.5"/>
    <text x="${x1 - 4}" y="${Math.max(36, py(line1.yEnd) - 8)}" text-anchor="end" font-size="10.5" font-weight="700" fill="${line1.color}" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(line1.label)}</text>
    ${
      line2
        ? `<line x1="${px(0)}" y1="${py(line2.y0)}" x2="${px(xMax)}" y2="${py(line2.yEnd)}" stroke="${line2.color}" stroke-width="2.5"/>
           <text x="${x1 - 4}" y="${Math.min(180, py(line2.yEnd) + 16)}" text-anchor="end" font-size="10.5" font-weight="700" fill="${line2.color}" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(line2.label)}</text>`
        : ""
    }
    ${
      currentX !== undefined && currentX >= 0 && currentX <= xMax
        ? `<line x1="${px(currentX)}" y1="${y1}" x2="${px(currentX)}" y2="${y0}" stroke="var(--focus)" stroke-dasharray="4 3" stroke-width="1.6"/>
           <text x="${Math.min(x1 - 90, Math.max(x0 + 4, px(currentX) + 6))}" y="${y1 + 14}" font-size="10" font-weight="700" fill="var(--focus)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(currentLabel ?? "")}</text>`
        : ""
    }
    ${
      markerX !== undefined && markerY !== undefined && markerX >= 0 && markerX <= xMax && markerY >= 0 && markerY <= yMax
        ? `<line x1="${px(markerX)}" y1="${py(markerY)}" x2="${px(markerX)}" y2="${y0}" stroke="var(--stage-accent)" stroke-dasharray="3 3" stroke-width="1.3"/>
           <circle cx="${px(markerX)}" cy="${py(markerY)}" r="5" fill="var(--stage-accent)" stroke="var(--surface)" stroke-width="1.5"/>
           <text x="${Math.min(x1 - 120, Math.max(x0 + 8, px(markerX) + 8))}" y="${Math.max(40, py(markerY) - 14)}" font-size="10.5" font-weight="700" fill="var(--green)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(markerLabel ?? "")}</text>`
        : ""
    }
  </svg>`;
}

export function evaluateLab(kind: LabKind, v: LabValues): LabEvaluation {
  const n = (k: string) => Number(v[k]);
  const s = (k: string) => String(v[k] ?? "");
  const reached: string[] = [];

  switch (kind) {
    case "anschaffung": {
      const r = anschaffungskosten(n("kaufpreis"), n("rabatt"), n("skonto"), n("nebenkosten"));
      const afa = lineareAbschreibung(r.ak, n("nd"), n("monate"));
      if (r.ak < 95000) reached.push("ak-unter-95");
      if (afa.zeitanteiligeAfa < 10000) reached.push("afa-unter-10");
      if (r.skonto >= 2500) reached.push("skonto-sparen");
      const svg = barSvg("Anschaffungskosten und Abschreibung", [
        { label: "Barpreis (netto)", value: r.barpreis, display: `${fmt(r.barpreis)} €` },
        { label: "Anschaffungsnebenkosten", value: r.nebenkosten, display: `+ ${fmt(r.nebenkosten)} €` },
        { label: "Anschaffungskosten (AK)", value: r.ak, display: `${fmt(r.ak)} €`, accent: true },
        { label: `Zeitanteilige AfA (${n("monate")} Mon.)`, value: afa.zeitanteiligeAfa, display: `− ${fmt(afa.zeitanteiligeAfa)} €`, negative: true },
      ]);
      const html = table(
        ["Position", "Betrag (Euro)"],
        [
          ["Kaufpreis netto", r.zielpreis + r.rabatt],
          [`− Rabatt (${fmt(n("rabatt"), 1)} %)`, -r.rabatt],
          ["= Zieleinkaufspreis", r.zielpreis],
          [`− Skonto (${fmt(n("skonto"), 1)} %)`, -r.skonto],
          ["= Barpreis", r.barpreis],
          ["+ Anschaffungsnebenkosten", r.nebenkosten],
          ["= Anschaffungskosten (AK)", r.ak],
          ["Zeitanteilige lineare AfA", afa.zeitanteiligeAfa],
          ["Buchwert am Jahresende", afa.buchwertEnde],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "bewertung": {
      const art = s("art") as "abnutzbar-av" | "finanz-av" | "umlauf";
      const dauerhaft = s("dauerhaft") === "ja";
      const r = bewertungHgb(art, n("ak"), n("buchwert"), n("stichtag"), dauerhaft);
      if (art === "finanz-av" && r.bilanzansatz === n("ak") && r.erfolgswirkung > 0) reached.push("aufholung");
      if (art === "umlauf" && r.erfolgswirkung < 0) reached.push("abwertung-uv");
      if (art === "abnutzbar-av" && !dauerhaft && n("stichtag") < n("buchwert") && r.erfolgswirkung === 0)
        reached.push("voruebergehend-av");
      const svg = barSvg("HGB-Bewertung im Vergleich", [
        { label: "Anschaffungskosten (Obergrenze)", value: n("ak"), display: `${fmt(n("ak"))} €` },
        { label: "Buchwert vor Stichtag", value: n("buchwert"), display: `${fmt(n("buchwert"))} €` },
        { label: "Stichtagswert / Marktpreis", value: n("stichtag"), display: `${fmt(n("stichtag"))} €` },
        { label: "Bilanzansatz nach HGB", value: r.bilanzansatz, display: `${fmt(r.bilanzansatz)} €`, accent: true },
      ]);
      const html =
        `<p><strong>${esc(r.regel)}</strong></p>` +
        table(
          ["Größe", "Wert"],
          [
            ["Bilanzansatz nach HGB", `${fmt(r.bilanzansatz)} €`],
            ["Erfolgswirkung (Zuschreibung + / Abschreibung −)", `${fmt(r.erfolgswirkung)} €`],
          ],
        );
      return { svg, html, reachedGoals: reached };
    }
    case "ergebnisverwendung": {
      const r = ergebnisverwendungAG({
        jahresueberschuss: n("jue"),
        verlustvortrag: 0,
        gewinnvortragAlt: 0,
        grundkapital: n("gk"),
        kapitalruecklage: 20000,
        gesetzlicheRuecklageAlt: n("gesAlt"),
        andereRuecklagenAlt: 50000,
        vorstandQuoteProzent: n("vorstand"),
        dividendeJeAktie: n("div"),
        aktienAnzahl: n("aktien"),
      });
      if (r.einstellungGesetzlich === 0) reached.push("ges-voll");
      if (r.ausschuettung >= 250000) reached.push("hohe-div");
      if (r.ekNachVollstaendiger > 1450000) reached.push("ek-schonen");
      const svg = barSvg("Verwendung des Jahresüberschusses", [
        { label: "Gesetzliche Rücklage (§ 150)", value: r.einstellungGesetzlich, display: `${fmt(r.einstellungGesetzlich)} €` },
        { label: "Andere Gewinnrücklagen (§ 58)", value: r.einstellungAndere, display: `${fmt(r.einstellungAndere)} €` },
        { label: "Dividendenausschüttung", value: r.ausschuettung, display: `${fmt(r.ausschuettung)} €`, accent: true },
        { label: "Neuer Gewinnvortrag", value: r.gewinnvortragNeu, display: `${fmt(r.gewinnvortragNeu)} €` },
      ]);
      const html = table(
        ["Position", "Betrag (Euro)"],
        [
          ["Einstellung in gesetzliche Rücklage", r.einstellungGesetzlich],
          ["Einstellung in andere Gewinnrücklagen", r.einstellungAndere],
          ["Bilanzgewinn", r.bilanzgewinn],
          ["Dividendenausschüttung", r.ausschuettung],
          ["Gewinnvortrag auf neue Rechnung", r.gewinnvortragNeu],
          ["Eigenkapital vor / nach teilweiser Verwendung", r.ekVorVerwendung],
          ["Eigenkapital nach vollständiger Verwendung", r.ekNachVollstaendiger],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "kostenfunktion": {
      const kf = n("kf");
      const kv = n("kv");
      const m = n("menge");
      const r = kostenBeiMenge(kf, kv, m);
      if (r.stueckGesamt < 45) reached.push("degression");
      if (r.stueckFix < 15) reached.push("stueckfix-klein");
      if (r.variableGesamt > kf) reached.push("var-ueber-fix");
      const xMax = Math.max(m * 1.4, 3000);
      const yMax = Math.max((kf + kv * xMax) * 1.1, 10000);
      const svg = twoLineSvg({
        aria: "Gesamtkosten und Fixkosten",
        xMax,
        yMax,
        xLabel: "Menge x (Stück)",
        yLabel: "Kosten (Euro)",
        line1: { label: "K(x) = Kf + kv·x", y0: kf, yEnd: kf + kv * xMax, color: "var(--stage-accent)" },
        line2: { label: "Fixkosten Kf", y0: kf, yEnd: kf, color: "var(--muted)" },
        currentX: m,
        currentLabel: `x = ${fmt(m, 0)}`,
      });
      const html = table(
        ["Kenngröße", "Wert"],
        [
          ["Fixkosten gesamt (Kf)", `${fmt(kf)} €`],
          ["Variable Kosten gesamt (Kv)", `${fmt(r.variableGesamt)} €`],
          ["Gesamtkosten K(x)", `${fmt(r.gesamt)} €`],
          ["Fixe Stückkosten (kf)", `${fmt(r.stueckFix)} €/Stück`],
          ["Gesamte Stückkosten (k)", `${fmt(r.stueckGesamt)} €/Stück`],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "breakeven": {
      const p = n("preis");
      const kv = n("kv");
      const kf = n("kf");
      const m = n("menge");
      const r = breakevenAnalyse(p, kv, kf, m);
      if (r.ergebnis > 0) reached.push("gewinnzone");
      if (r.bepMenge < 1500) reached.push("bep-senken");
      if (r.sicherheitsabstand >= 30) reached.push("sicherheit-30");
      const xMax = Math.max(r.bepMenge * 1.7, m * 1.25, 100);
      const yMax = Math.max(p * xMax, kf + kv * xMax) * 1.08;
      const svg = twoLineSvg({
        aria: "Break-even-Diagramm mit Erlös- und Gesamtkostenfunktion",
        xMax,
        yMax,
        xLabel: "Absatzmenge x (Stück)",
        yLabel: "Euro",
        line1: { label: "Erlös E(x)", y0: 0, yEnd: p * xMax, color: "var(--accent)" },
        line2: { label: "Kosten K(x)", y0: kf, yEnd: kf + kv * xMax, color: "var(--stage-accent)" },
        markerX: r.bepMenge,
        markerY: r.bepUmsatz,
        markerLabel: `BEP: ${fmt(r.bepMenge, 0)} Stk.`,
        currentX: m,
        currentLabel: `Aktuell: ${fmt(m, 0)} Stk.`,
      });
      const html = table(
        ["Kenngröße", "Wert"],
        [
          ["Stückdeckungsbeitrag (db = p − kv)", `${fmt(r.dbStueck)} €/Stück`],
          ["Gewinnschwellenmenge (x_BEP)", `${fmt(r.bepMenge)} Stück`],
          ["Gewinnschwellenumsatz (U_BEP)", `${fmt(r.bepUmsatz)} €`],
          ["Gesamtdeckungsbeitrag bei aktueller Menge", `${fmt(r.gesamtDb)} €`],
          ["Betriebsergebnis G(x)", `${fmt(r.ergebnis)} €`],
          ["Sicherheitsabstand", `${fmt(r.sicherheitsabstand)} %`],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "preisuntergrenze": {
      const r = zusatzauftragPruefen(n("kv"), n("kf"), n("normal"), n("kapazitaet"), n("zMenge"), n("zPreis"), n("zFix"));
      if (r.annehmen && r.ergebnisAenderung >= 4000) reached.push("zusatz-gewinn");
      if (!r.kapazitaetReicht) reached.push("kapazitaet-eng");
      if (n("zFix") > 0 && n("zPreis") < r.kurzfristigePug) reached.push("unter-pug");
      const svg = barSvg("Preisuntergrenzen und Zusatzangebot im Vergleich", [
        { label: "Kurzfristige PUG", value: r.kurzfristigePug, display: `${fmt(r.kurzfristigePug)} €/Stk.` },
        { label: "Angebotspreis Zusatzauftrag", value: n("zPreis"), display: `${fmt(n("zPreis"))} €/Stk.`, accent: true, negative: n("zPreis") < r.kurzfristigePug },
        { label: "Langfristige PUG (Vollkosten)", value: r.langfristigePug, display: `${fmt(r.langfristigePug)} €/Stk.` },
      ]);
      const html =
        `<p><strong>Empfehlung: ${r.annehmen ? "Rechnerisch annehmen" : "Rechnerisch ablehnen"}</strong> (freie Kapazität: ${fmt(r.freieKapazitaet, 0)} Stück).</p>` +
        table(
          ["Kenngröße", "Wert"],
          [
            ["Kurzfristige Preisuntergrenze", `${fmt(r.kurzfristigePug)} €/Stück`],
            ["Langfristige Preisuntergrenze", `${fmt(r.langfristigePug)} €/Stück`],
            ["Ergebnisänderung durch Zusatzauftrag", `${fmt(r.ergebnisAenderung)} €`],
          ],
        );
      return { svg, html, reachedGoals: reached };
    }
    case "makeorbuy": {
      const kf = n("kf");
      const kv = n("kv");
      const pF = n("fremd");
      const bedarf = n("bedarf");
      const r = makeOrBuy(kf, kv, pF, bedarf);
      if (r.vorteilEigen >= 9000) reached.push("eigen-vorteil");
      if (r.empfehlung === "Fremdbezug") reached.push("fremd-vorteil");
      if (r.kritischeMenge < 1500) reached.push("krit-senken");
      const xMax = Math.max(r.kritischeMenge * 1.7, bedarf * 1.25, 100);
      const yMax = Math.max(pF * xMax, kf + kv * xMax) * 1.08;
      const svg = twoLineSvg({
        aria: "Make-or-Buy Gesamtkostenvergleich",
        xMax,
        yMax,
        xLabel: "Jahresbedarf x (Stück)",
        yLabel: "Gesamtkosten (Euro)",
        line1: { label: "Eigenfertigung", y0: kf, yEnd: kf + kv * xMax, color: "var(--stage-accent)" },
        line2: { label: "Fremdbezug", y0: 0, yEnd: pF * xMax, color: "var(--accent)" },
        markerX: r.kritischeMenge,
        markerY: pF * r.kritischeMenge,
        markerLabel: `x_krit: ${fmt(r.kritischeMenge, 0)} Stk.`,
        currentX: bedarf,
        currentLabel: `Bedarf: ${fmt(bedarf, 0)}`,
      });
      const html = table(
        ["Kenngröße", "Wert"],
        [
          ["Kritische Menge (x_krit)", `${fmt(r.kritischeMenge)} Stück`],
          ["Gesamtkosten Eigenfertigung", `${fmt(r.kostenEigen)} €`],
          ["Gesamtkosten Fremdbezug", `${fmt(r.kostenFremd)} €`],
          ["Kostenvorteil Eigenfertigung (+ günstiger / − teurer)", `${fmt(r.vorteilEigen)} €`],
          ["Rechnerische Empfehlung", r.empfehlung],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "nutzwert": {
      const g = [n("g1"), n("g2"), n("g3")];
      const nwA = nutzwert([n("a1"), n("a2"), n("a3")], g);
      const nwB = nutzwert([n("b1"), n("b2"), n("b3")], g);
      if (nwA > nwB) reached.push("eigen-siegt");
      if (g[2] >= 40) reached.push("esg-stark");
      if (Math.abs(nwA - nwB) >= 1) reached.push("abstand-1");
      const svg = barSvg("Nutzwertvergleich Eigenfertigung vs. Fremdbezug", [
        { label: "Eigenfertigung (A)", value: nwA, display: `${fmt(nwA)} Punkte`, accent: nwA >= nwB },
        { label: "Fremdbezug (B)", value: nwB, display: `${fmt(nwB)} Punkte`, accent: nwB > nwA },
      ]);
      const html = table(
        ["Alternative", "Kosten", "Qualität/Lieferung", "ESG/ESRS", "Gesamtnutzwert"],
        [
          ["Eigenfertigung (A)", roundTo((n("a1") * g[0]) / 100, 2), roundTo((n("a2") * g[1]) / 100, 2), roundTo((n("a3") * g[2]) / 100, 2), nwA],
          ["Fremdbezug (B)", roundTo((n("b1") * g[0]) / 100, 2), roundTo((n("b2") * g[1]) / 100, 2), roundTo((n("b3") * g[2]) / 100, 2), nwB],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "mehrstufigdb": {
      const r = mehrstufigerDB(
        [
          { name: "Produkt 1", menge: n("m1"), preis: n("p1"), kv: n("kv1"), erzFix: n("f1") },
          { name: "Produkt 2", menge: n("m2"), preis: n("p2"), kv: n("kv2"), erzFix: n("f2") },
        ],
        n("bereich"),
        n("unternehmen"),
      );
      if (r.zeilen[1].db2 < 0) reached.push("db2-negativ");
      if (r.betriebsergebnis >= 25000) reached.push("be-hoch");
      if (r.betriebsergebnis < 0) reached.push("verlust");
      const svg = barSvg("Stufen der mehrstufigen Deckungsbeitragsrechnung", [
        { label: "DB I (Gesamt)", value: r.summeDb1, display: `${fmt(r.summeDb1)} €` },
        { label: "DB II (nach Erzeugnisfixkosten)", value: r.summeDb2, display: `${fmt(r.summeDb2)} €`, negative: r.summeDb2 < 0 },
        { label: "DB III (nach Bereichsfixkosten)", value: r.db3, display: `${fmt(r.db3)} €`, negative: r.db3 < 0 },
        { label: "Betriebsergebnis", value: r.betriebsergebnis, display: `${fmt(r.betriebsergebnis)} €`, accent: true, negative: r.betriebsergebnis < 0 },
      ]);
      const html = table(
        ["Position", "Produkt 1 (€)", "Produkt 2 (€)", "Gesamt (€)"],
        [
          ["Umsatzerlöse", r.zeilen[0].umsatz, r.zeilen[1].umsatz, money(r.zeilen[0].umsatz + r.zeilen[1].umsatz)],
          ["− Variable Kosten", -r.zeilen[0].variable, -r.zeilen[1].variable, -money(r.zeilen[0].variable + r.zeilen[1].variable)],
          ["= Deckungsbeitrag I", r.zeilen[0].db1, r.zeilen[1].db1, r.summeDb1],
          ["− Erzeugnisfixkosten", -r.zeilen[0].erzFix, -r.zeilen[1].erzFix, -money(r.zeilen[0].erzFix + r.zeilen[1].erzFix)],
          ["= Deckungsbeitrag II", r.zeilen[0].db2, r.zeilen[1].db2, r.summeDb2],
          ["− Bereichsfixkosten → DB III", "—", "—", r.db3],
          ["− Unternehmensfixkosten → Betriebsergebnis", "—", "—", r.betriebsergebnis],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "investition": {
      const r = statischeInvestition({
        anschaffung: n("a0"),
        restwert: n("rest"),
        nutzungsdauer: n("nd"),
        zinssatz: n("zins"),
        sonstigeFix: n("fix"),
        kvStueck: n("kv"),
        menge: n("menge"),
        stueckpreis: n("preis"),
      });
      if (r.rentabilitaet >= 30) reached.push("rendite-30");
      if (r.amortisation < 2) reached.push("amort-unter-2");
      if (r.stueckkosten < 30) reached.push("stueckkosten-unter-30");
      const svg = barSvg("Erlöse, Gesamtkosten und Jahresgewinn der Investition", [
        { label: "Jahreserlöse", value: r.erloese, display: `${fmt(r.erloese)} €` },
        { label: "Gesamtkosten/Jahr", value: r.gesamtkosten, display: `${fmt(r.gesamtkosten)} €` },
        { label: "Jahresgewinn", value: r.gewinn, display: `${fmt(r.gewinn)} €`, accent: true, negative: r.gewinn < 0 },
        { label: "Ø gebundenes Kapital", value: r.durchschnittKapital, display: `${fmt(r.durchschnittKapital)} €` },
      ]);
      const html = table(
        ["Verfahren / Kennzahl", "Wert"],
        [
          ["Kalkulatorische Abschreibung (AfA)", `${fmt(r.afa)} €/Jahr`],
          ["Kalkulatorische Zinsen", `${fmt(r.zinsen)} €/Jahr`],
          ["Gesamtkosten / Stückkosten", `${fmt(r.gesamtkosten)} € (${fmt(r.stueckkosten)} €/Stk.)`],
          ["Jahresgewinn", `${fmt(r.gewinn)} €/Jahr`],
          ["Rentabilität ((Gewinn + Zinsen) / Ø Kapital)", `${fmt(r.rentabilitaet)} %`],
          ["Amortisationsdauer", Number.isFinite(r.amortisation) ? `${fmt(r.amortisation)} Jahre` : "keine Amortisation"],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "investvergleich": {
      const fixA = n("fixA"), kvA = n("kvA"), fixB = n("fixB"), kvB = n("kvB"), m = n("menge");
      const xKrit = kritischeAuslastung(fixA, kvA, fixB, kvB);
      const kA = money(fixA + kvA * m);
      const kB = money(fixB + kvB * m);
      if (kB - kA >= 6000) reached.push("anlage-a");
      if (kA - kB >= 6000) reached.push("anlage-b");
      if (xKrit < 3000) reached.push("krit-unter-3000");
      const xMax = Math.max(xKrit * 1.7, m * 1.25, 100);
      const yMax = Math.max(fixA + kvA * xMax, fixB + kvB * xMax) * 1.08;
      const svg = twoLineSvg({
        aria: "Gesamtkostenvergleich zweier Investitionsanlagen",
        xMax,
        yMax,
        xLabel: "Auslastung x (Stück/Jahr)",
        yLabel: "Gesamtkosten (Euro)",
        line1: { label: "Anlage A", y0: fixA, yEnd: fixA + kvA * xMax, color: "var(--accent)" },
        line2: { label: "Anlage B", y0: fixB, yEnd: fixB + kvB * xMax, color: "var(--stage-accent)" },
        markerX: xKrit,
        markerY: fixA + kvA * xKrit,
        markerLabel: `x_krit: ${fmt(xKrit, 0)} Stk.`,
        currentX: m,
        currentLabel: `Plan: ${fmt(m, 0)}`,
      });
      const html = table(
        ["Kenngröße", "Wert"],
        [
          ["Kritische Auslastungsmenge (x_krit)", `${fmt(xKrit)} Stück/Jahr`],
          ["Jahreskosten Anlage A", `${fmt(kA)} €`],
          ["Jahreskosten Anlage B", `${fmt(kB)} €`],
          ["Kostenvorteil", kA === kB ? "Gleichstand" : kA < kB ? `Anlage A spart ${fmt(kB - kA)} €` : `Anlage B spart ${fmt(kA - kB)} €`],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "annuitaet": {
      const plan = tilgungsplanAnnuitaet(n("kredit"), n("zins"), n("annuitaet"), 8);
      const voll = plan.length <= 4 && plan[plan.length - 1].restschuldEnde <= 0.01;
      if (voll) reached.push("schnell-tilgen");
      if (plan[0].zinsen >= 8000) reached.push("zins-hoch");
      if (plan[0].tilgung >= 25000) reached.push("tilgung-verdoppelt");
      const maxRate = Math.max(...plan.map((z) => z.rate), 1);
      const bars = plan.slice(0, 6);
      const svg = `<svg class="lab-svg" viewBox="0 0 640 212" role="img" aria-label="Zins- und Tilgungsanteil im Annuitätendarlehen">
        <rect x="0" y="0" width="640" height="212" rx="9" fill="var(--surface)" stroke="var(--line)"/>
        <text x="18" y="22" font-size="11" font-weight="700" fill="var(--green)">Gestapelte Jahresrate: Zinsanteil (unten) + Tilgungsanteil (oben)</text>
        ${bars
          .map((z, i) => {
            const x = 44 + i * 94;
            const hGes = Math.round((z.rate / maxRate) * 124);
            const hZins = Math.round((z.zinsen / maxRate) * 124);
            const hTilg = Math.max(0, hGes - hZins);
            return `<rect x="${x}" y="${164 - hGes}" width="54" height="${hTilg}" rx="3" fill="var(--stage-accent)" fill-opacity="0.82"/>
              <rect x="${x}" y="${164 - hZins}" width="54" height="${hZins}" rx="2" fill="var(--focus)" fill-opacity="0.72"/>
              <text x="${x + 27}" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Jahr ${z.jahr}</text>
              <text x="${x + 27}" y="198" text-anchor="middle" font-size="9.5" fill="var(--muted)">T: ${fmt(z.tilgung, 0)} €</text>`;
          })
          .join("")}
      </svg>`;
      const html = table(
        ["Jahr", "Restschuld Anfang (€)", "Zinsen (€)", "Tilgung (€)", "Annuität (€)", "Restschuld Ende (€)"],
        plan.map((z) => [String(z.jahr), z.restschuldAnfang, z.zinsen, z.tilgung, z.rate, z.restschuldEnde]),
      );
      return { svg, html, reachedGoals: reached };
    }
    case "portfolio": {
      const l = n("leistung");
      const pot = n("potenzial");
      const r = personalPortfolioFeld(l, pot);
      if (r.normstrategie === "Ausbauen") reached.push("star");
      if (r.normstrategie === "Aufbauen") reached.push("fragezeichen");
      if (r.normstrategie === "Ernten") reached.push("arbeitspferd");
      const cx = 110 + ((l - 1) / 9) * 340;
      const cy = 178 - ((pot - 1) / 9) * 140;
      const svg = `<svg class="lab-svg" viewBox="0 0 640 214" role="img" aria-label="Personalportfolio Leistung gegen Potenzial">
        <rect x="0" y="0" width="640" height="214" rx="9" fill="var(--surface)" stroke="var(--line)"/>
        <rect x="110" y="38" width="170" height="70" fill="var(--stage-accent)" fill-opacity="0.10" stroke="var(--line)"/>
        <rect x="280" y="38" width="170" height="70" fill="var(--stage-accent)" fill-opacity="0.24" stroke="var(--line)"/>
        <rect x="110" y="108" width="170" height="70" fill="var(--soft)" stroke="var(--line)"/>
        <rect x="280" y="108" width="170" height="70" fill="var(--accent)" fill-opacity="0.14" stroke="var(--line)"/>
        <text x="195" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">Fragezeichen · Aufbauen</text>
        <text x="365" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">Stars · Ausbauen</text>
        <text x="195" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Defizitkräfte · Abbauen</text>
        <text x="365" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">Arbeitspferde · Ernten</text>
        <text x="280" y="198" text-anchor="middle" font-size="10.5" fill="var(--muted)">Aktuelle Leistung (1–10) →</text>
        <text x="24" y="112" font-size="10.5" fill="var(--muted)">Potenzial ↑</text>
        <circle cx="${cx}" cy="${cy}" r="8" fill="var(--stage-accent)" stroke="var(--surface)" stroke-width="2"/>
        <text x="470" y="80" font-size="12" font-weight="700" fill="var(--green)">${esc(r.gruppe)}</text>
        <text x="470" y="104" font-size="11.5" font-weight="700" fill="var(--stage-accent)">Strategie: ${esc(r.normstrategie)}</text>
        <text x="470" y="128" font-size="10.5" fill="var(--muted)">Leistung ${fmt(l, 1)} · Potenzial ${fmt(pot, 1)}</text>
      </svg>`;
      const html = `<p><strong>${esc(r.gruppe)} → Normstrategie „${esc(r.normstrategie)}“:</strong> ${esc(r.massnahme)}</p>`;
      return { svg, html, reachedGoals: reached };
    }
    case "verhaltensgitter": {
      const sach = n("sach");
      const mensch = n("mensch");
      const r = verhaltensgitterStil(sach, mensch);
      if (r.code === "9/9") reached.push("team");
      if (r.code === "9/1") reached.push("autoritaer");
      if (r.code === "1/9") reached.push("glace");
      const cx = 110 + ((sach - 1) / 8) * 300;
      const cy = 176 - ((mensch - 1) / 8) * 136;
      const svg = `<svg class="lab-svg" viewBox="0 0 640 214" role="img" aria-label="Verhaltensgitter nach Blake und Mouton">
        <rect x="0" y="0" width="640" height="214" rx="9" fill="var(--surface)" stroke="var(--line)"/>
        <rect x="110" y="40" width="300" height="136" fill="var(--soft)" stroke="var(--line)"/>
        <line x1="210" y1="40" x2="210" y2="176" stroke="var(--line)" stroke-dasharray="3 3"/>
        <line x1="310" y1="40" x2="310" y2="176" stroke="var(--line)" stroke-dasharray="3 3"/>
        <line x1="110" y1="85" x2="410" y2="85" stroke="var(--line)" stroke-dasharray="3 3"/>
        <line x1="110" y1="131" x2="410" y2="131" stroke="var(--line)" stroke-dasharray="3 3"/>
        <text x="118" y="56" font-size="10" font-weight="700" fill="var(--muted)">1/9 Glacéhandschuh</text>
        <text x="402" y="56" text-anchor="end" font-size="10" font-weight="700" fill="var(--stage-accent)">9/9 Team</text>
        <text x="260" y="96" text-anchor="middle" font-size="10" fill="var(--muted)">5/5 Kompromiss</text>
        <text x="118" y="168" font-size="10" fill="var(--muted)">1/1 Überleben</text>
        <text x="402" y="168" text-anchor="end" font-size="10" fill="var(--muted)">9/1 Befehl-Gehorsam</text>
        <text x="260" y="198" text-anchor="middle" font-size="10.5" fill="var(--muted)">Sachorientierung (1–9) →</text>
        <text x="18" y="112" font-size="10.5" fill="var(--muted)">Mensch ↑</text>
        <circle cx="${cx}" cy="${cy}" r="8" fill="var(--stage-accent)" stroke="var(--surface)" stroke-width="2"/>
        <text x="430" y="72" font-size="13" font-weight="800" fill="var(--stage-accent)">Stil ${esc(r.code)}</text>
        <text x="430" y="94" font-size="11.5" font-weight="700" fill="var(--green)">${esc(r.stil.split(" (")[0])}</text>
        <text x="430" y="112" font-size="10.5" fill="var(--muted)">${esc(r.stil.includes("(") ? `(${r.stil.split("(")[1]}` : "")}</text>
        <text x="430" y="136" font-size="10.5" fill="var(--muted)">Sach: ${fmt(sach, 0)} · Mensch: ${fmt(mensch, 0)}</text>
      </svg>`;
      const html = `<p><strong>${esc(r.code)} · ${esc(r.stil)}:</strong> ${esc(r.bewertung)}</p>`;
      return { svg, html, reachedGoals: reached };
    }
    case "bip": {
      const verw = bipVerwendung(n("c"), n("g"), n("i"), n("x"), n("m"));
      const real = bipRealUndWachstum(verw.bip, n("index"), n("vorjahr"));
      if (real.wachstumsrate < 0) reached.push("rezession");
      if (verw.aussenbeitrag < 0) reached.push("defizit");
      if (real.wachstumsrate >= 3) reached.push("wachstum-3");
      const svg = barSvg("BIP nach Verwendungsrechnung und realer Vergleich (Mrd. Euro)", [
        { label: "Privater Konsum (C)", value: n("c"), display: `${fmt(n("c"))} Mrd. €` },
        { label: "Staat (G) + Investitionen (I)", value: n("g") + n("i"), display: `${fmt(n("g") + n("i"))} Mrd. €` },
        { label: "Außenbeitrag (X − M)", value: verw.aussenbeitrag, display: `${fmt(verw.aussenbeitrag)} Mrd. €`, negative: verw.aussenbeitrag < 0 },
        { label: "BIP nominal / real", value: real.bipReal, display: `${fmt(verw.bip)} / ${fmt(real.bipReal)} Mrd. €`, accent: true },
      ]);
      const html = table(
        ["Volkswirtschaftliche Größe", "Wert"],
        [
          ["Nominales BIP (C + G + I + X − M)", `${fmt(verw.bip)} Mrd. €`],
          ["Außenbeitrag (X − M)", `${fmt(verw.aussenbeitrag)} Mrd. €`],
          ["Reales BIP (preisbereinigt)", `${fmt(real.bipReal)} Mrd. €`],
          ["Reale Wachstumsrate zum Vorjahr", `${fmt(real.wachstumsrate)} %`],
          ["Exportquote (X / BIP)", `${fmt(verw.exportquote)} %`],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "lorenz": {
      const qs = [n("q1"), n("q2"), n("q3"), n("q4"), n("q5")];
      const r = lorenzUndGini(qs);
      const sum = qs.reduce((a, b) => a + b, 0);
      const minAnteil = (Math.min(...qs) / sum) * 100;
      if (r.gini === 0) reached.push("gleichheit");
      if (r.gini > 0.4) reached.push("ungleich-hoch");
      if (minAnteil >= 15) reached.push("q1-stark");
      const x0 = 70, y0 = 180, size = 148;
      const pts = r.punkte
        .map((pt) => `${(x0 + (pt.popAnteil / 100) * size * 1.9).toFixed(1)},${(y0 - (pt.einkAnteil / 100) * size).toFixed(1)}`)
        .join(" ");
      const poly = `${x0},${y0} ${pts} ${x0 + size * 1.9},${y0 - size}`;
      const svg = `<svg class="lab-svg" viewBox="0 0 640 212" role="img" aria-label="Lorenz-Kurve und Gini-Koeffizient">
        <rect x="0" y="0" width="640" height="212" rx="9" fill="var(--surface)" stroke="var(--line)"/>
        <line x1="${x0}" y1="${y0}" x2="${x0 + size * 1.9}" y2="${y0}" stroke="var(--muted)" stroke-width="1.4"/>
        <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - size}" stroke="var(--muted)" stroke-width="1.4"/>
        <line x1="${x0}" y1="${y0}" x2="${x0 + size * 1.9}" y2="${y0 - size}" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.5"/>
        <polygon points="${poly}" fill="var(--stage-accent)" fill-opacity="0.22"/>
        <polyline points="${pts}" fill="none" stroke="var(--stage-accent)" stroke-width="2.6"/>
        <text x="${x0 + size * 1.9}" y="198" text-anchor="end" font-size="10.5" fill="var(--muted)">Kum. Haushalte (%)</text>
        <text x="${x0 + 4}" y="25" font-size="10.5" fill="var(--muted)">Kum. Einkommen (%)</text>
        <text x="392" y="76" font-size="13" font-weight="800" fill="var(--stage-accent)">Gini = ${fmt(r.gini, 3)}</text>
        <text x="392" y="102" font-size="11" fill="var(--ink)">Unterstes Quintil: ${fmt(minAnteil, 1)} %</text>
        <text x="392" y="124" font-size="11" fill="var(--ink)">Oberstes Quintil: ${fmt((Math.max(...qs) / sum) * 100, 1)} %</text>
        <text x="392" y="150" font-size="10.5" fill="var(--muted)">0,000 = Gleichheit · 0,800 = Max. (5 Quintile)</text>
      </svg>`;
      const html = table(
        ["Kum. Haushaltsanteil (%)", "Kum. Einkommensanteil (%)"],
        r.punkte.slice(1).map((pt) => [pt.popAnteil, pt.einkAnteil]),
      );
      return { svg, html, reachedGoals: reached };
    }
    case "geldschoepfung": {
      const r = geldschoepfung(n("einzahlung"), n("mr"), 5);
      if (r.multiplikator >= 20) reached.push("mult-20");
      if (r.maxGesamtGiralgeld < 5000) reached.push("mr-bremsen");
      if (r.maxGesamtGiralgeld >= 40000) reached.push("hoch-gesamt");
      const svg = barSvg("Kreditschöpfung je Runde (Euro)", [
        ...r.schritte.slice(0, 4).map((st) => ({
          label: `Runde ${st.runde}: neuer Kredit`,
          value: st.neuerKredit,
          display: `${fmt(st.neuerKredit)} €`,
        })),
        { label: "Max. Giralgeld gesamt", value: r.maxGesamtGiralgeld, display: `${fmt(r.maxGesamtGiralgeld)} €`, accent: true },
      ]);
      const html = table(
        ["Kenngröße", "Wert"],
        [
          ["Geldschöpfungsmultiplikator (m = 1 / r)", fmt(r.multiplikator)],
          ["Mindestreserve Runde 1", `${fmt(r.ersteMindestreserve)} €`],
          ["Überschussreserve Runde 1", `${fmt(r.ersteUeberschuss)} €`],
          ["Max. zusätzliches Buchgeld (Kredite)", `${fmt(r.maxZusaetzlichesBuchgeld)} €`],
          ["Max. gesamtes Giralgeld", `${fmt(r.maxGesamtGiralgeld)} €`],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "inflation": {
      const r = preisniveauUndInflation(n("basis"), n("vorjahr"), n("aktuell"), n("nomzins"));
      if (r.inflationsrate < 0) reached.push("deflation");
      if (r.realzinsNaeherung < 0) reached.push("realzins-neg");
      if (r.inflationsrate >= 1.5 && r.inflationsrate <= 2.0) reached.push("stabil-2");
      const svg = barSvg("Warenkorb-Index und reale Kaufkraft", [
        { label: "VPI Vorjahr (Basis = 100)", value: r.vpiVorjahr, display: fmt(r.vpiVorjahr) },
        { label: "VPI Aktuell", value: r.vpiAktuell, display: fmt(r.vpiAktuell), accent: true },
        { label: "Kaufkraft von 1.000 € nach 1 Jahr", value: r.kaufkraft1000, display: `${fmt(r.kaufkraft1000)} €`, negative: r.kaufkraft1000 < 1000 },
      ]);
      const html = table(
        ["Kenngröße", "Wert"],
        [
          ["VPI Vorjahr / VPI Aktuell", `${fmt(r.vpiVorjahr)} / ${fmt(r.vpiAktuell)}`],
          ["Inflationsrate (π)", `${fmt(r.inflationsrate)} %`],
          ["Realzins-Näherung (i_nom − π)", `${fmt(r.realzinsNaeherung)} %`],
          ["Reale Kaufkraft von 1.000 €", `${fmt(r.kaufkraft1000)} €`],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "devisenmarkt": {
      const gg = devisenmarktGleichgewicht(n("a"), n("b"), n("c"), n("d"));
      const w = wechselkursWirkung(1.15, gg.kurs, n("exportEur"), n("importUsd"));
      if (gg.kurs > 1.25) reached.push("aufwertung");
      if (gg.kurs < 1.0) reached.push("abwertung");
      if (w.importEuroNeu < 9000) reached.push("import-billig");
      const eMax = Math.max(gg.kurs * 1.7, 2.0);
      const qMax = Math.max(n("a"), -n("c") + n("d") * eMax) * 1.08;
      const svg = twoLineSvg({
        aria: "Devisenmarkt für Euro gegen US-Dollar",
        xMax: qMax,
        yMax: eMax,
        xLabel: "Euro-Menge (Mrd. €)",
        yLabel: "Wechselkurs (USD/€)",
        line1: { label: "Nachfrage (Exporte)", y0: n("a") / n("b"), yEnd: Math.max(0, (n("a") - qMax) / n("b")), color: "var(--accent)" },
        line2: { label: "Angebot (Importe)", y0: n("c") / n("d"), yEnd: (qMax + n("c")) / n("d"), color: "var(--stage-accent)" },
        markerX: gg.menge,
        markerY: gg.kurs,
        markerLabel: `e* = ${fmt(gg.kurs, 3)} USD/€`,
      });
      const html =
        `<p><strong>Gegenüber Referenzkurs 1,150 USD/€: ${esc(w.richtung)} (${fmt(w.aenderungProzent)} %).</strong></p>` +
        table(
          ["Kenngröße", "Wert"],
          [
            ["Gleichgewichtskurs e* (USD/Euro)", `${fmt(gg.kurs, 3)} USD/€`],
            ["Gleichgewichtsmenge Q*", `${fmt(gg.menge)} Mrd. €`],
            ["Exportpreis in USD (vorher → neu)", `${fmt(w.exportUsdAlt)} $ → ${fmt(w.exportUsdNeu)} $`],
            ["Importpreis in Euro (vorher → neu)", `${fmt(w.importEuroAlt)} € → ${fmt(w.importEuroNeu)} €`],
          ],
        );
      return { svg, html, reachedGoals: reached };
    }
  }
}

export function labHtml(kind: LabKind, reachedSaved: string[] = []): string {
  const d = LAB_DEFAULTS[kind];
  const n = (k: string) => Number(d[k]);
  const s = (k: string) => String(d[k]);
  let controls = "";
  let description = "";

  switch (kind) {
    case "anschaffung":
      controls =
        input("kaufpreis", "Kaufpreis netto (Euro)", n("kaufpreis"), 1000, 10000000) +
        input("rabatt", "Rabatt (%)", n("rabatt"), 0, 80) +
        input("skonto", "Skonto (%)", n("skonto"), 0, 20) +
        input("nebenkosten", "Anschaffungsnebenkosten (Euro)", n("nebenkosten"), 0, 500000) +
        input("nd", "Nutzungsdauer (Jahre)", n("nd"), 1, 50) +
        input("monate", "Nutzungsmonate im 1. Jahr", n("monate"), 1, 12);
      description =
        "Ermittle Anschaffungskosten nach § 255 Abs. 1 HGB und die zeitanteilige lineare Abschreibung. Beobachte, wie Rabatt, Skonto und Nebenkosten die Bilanzbasis verschieben.";
      break;
    case "bewertung":
      controls =
        select(
          "art",
          "Bilanzposition",
          [
            ["abnutzbar-av", "Abnutzbares Sach-AV (Maschine)"],
            ["finanz-av", "Finanzanlagen (Wertpapiere AV)"],
            ["umlauf", "Umlaufvermögen (RHB-Stoffe)"],
          ],
          s("art"),
        ) +
        input("ak", "Anschaffungskosten (Euro)", n("ak"), 1000, 10000000) +
        input("buchwert", "Buchwert vor Stichtag (Euro)", n("buchwert"), 1000, 10000000) +
        input("stichtag", "Stichtagswert / Marktpreis (Euro)", n("stichtag"), 0, 10000000) +
        select(
          "dauerhaft",
          "Wertminderung dauerhaft?",
          [
            ["ja", "Ja (voraussichtlich dauerhaft)"],
            ["nein", "Nein (nur vorübergehend)"],
          ],
          s("dauerhaft"),
        );
      description =
        "Prüfe gemildertes und strenges Niederstwertprinzip sowie das Wertaufholungsgebot (§ 253 HGB). Vergleiche, wann abgewertet oder zugeschrieben wird.";
      break;
    case "ergebnisverwendung":
      controls =
        input("jue", "Jahresüberschuss (Euro)", n("jue"), 0, 100000000) +
        input("gk", "Grundkapital (Euro)", n("gk"), 50000, 100000000) +
        input("gesAlt", "Gesetzliche Rücklage alt (Euro)", n("gesAlt"), 0, 50000000) +
        input("vorstand", "Vorstand-Einstellung andere RL (0–50 %)", n("vorstand"), 0, 50) +
        input("div", "Dividende je Aktie (Euro)", n("div"), 0, 100) +
        input("aktien", "Anzahl Aktien", n("aktien"), 1000, 10000000);
      description =
        "Verteile den Jahresüberschuss einer AG nach §§ 58, 150 AktG (Kapitalrücklage 20.000 Euro, andere RL alt 50.000 Euro) und verfolge das Eigenkapital vor, nach teilweiser und nach vollständiger Verwendung.";
      break;
    case "kostenfunktion":
      controls =
        input("kf", "Fixkosten Kf (Euro)", n("kf"), 0, 10000000) +
        input("kv", "Variable Stückkosten kv (Euro)", n("kv"), 0, 10000) +
        input("menge", "Beschäftigungsmenge x (Stück)", n("menge"), 1, 100000);
      description =
        "Untersuche die Gesamtkostenfunktion K(x) = Kf + kv · x und die Fixkostendegression je Stück bei steigender Auslastung.";
      break;
    case "breakeven":
      controls =
        input("preis", "Verkaufspreis p (Euro)", n("preis"), 1, 10000) +
        input("kv", "Variable Stückkosten kv (Euro)", n("kv"), 0, 9999) +
        input("kf", "Fixkosten Kf (Euro)", n("kf"), 0, 10000000) +
        input("menge", "Aktuelle Absatzmenge x (Stück)", n("menge"), 0, 100000);
      description =
        "Simuliere Erlös- und Gesamtkostenfunktion im Einproduktunternehmen. Verschiebe Preis, kv, Fixkosten und Menge rund um die Gewinnschwelle.";
      break;
    case "preisuntergrenze":
      controls =
        input("kv", "Variable Stückkosten kv (Euro)", n("kv"), 0, 5000) +
        input("kf", "Fixkosten normal Kf (Euro)", n("kf"), 0, 10000000) +
        input("normal", "Normalmenge (Stück)", n("normal"), 1, 100000) +
        input("kapazitaet", "Kapazitätsgrenze (Stück)", n("kapazitaet"), 1, 200000) +
        input("zMenge", "Zusatzauftrag Menge (Stück)", n("zMenge"), 1, 100000) +
        input("zPreis", "Zusatzauftrag Preis (Euro)", n("zPreis"), 0, 5000) +
        input("zFix", "Zusatzfixkosten (Euro)", n("zFix"), 0, 1000000);
      description =
        "Prüfe Kapazität, kurzfristige und langfristige Preisuntergrenze sowie die Ergebnisänderung durch einen Zusatzauftrag.";
      break;
    case "makeorbuy":
      controls =
        input("kf", "Fixkosten Eigenfertigung Kf (Euro)", n("kf"), 1, 10000000) +
        input("kv", "Variable Stückkosten Eigenfertigung kv (Euro)", n("kv"), 0, 5000) +
        input("fremd", "Fremdbezugspreis je Stück (Euro)", n("fremd"), 1, 10000) +
        input("bedarf", "Jahresbedarf (Stück)", n("bedarf"), 1, 100000);
      description =
        "Vergleiche Eigenfertigung und Fremdbezug grafisch in der Gesamtbetrachtung und finde die kritische Menge.";
      break;
    case "nutzwert":
      controls =
        input("g1", "Gewicht Kosten (%)", n("g1"), 0, 100) +
        input("g2", "Gewicht Qualität/Lieferung (%)", n("g2"), 0, 100) +
        input("g3", "Gewicht ESG/ESRS (%)", n("g3"), 0, 100) +
        input("a1", "Eigenfertigung A: Kosten (0–10)", n("a1"), 0, 10) +
        input("a2", "Eigenfertigung A: Qualität (0–10)", n("a2"), 0, 10) +
        input("a3", "Eigenfertigung A: ESG (0–10)", n("a3"), 0, 10) +
        input("b1", "Fremdbezug B: Kosten (0–10)", n("b1"), 0, 10) +
        input("b2", "Fremdbezug B: Qualität (0–10)", n("b2"), 0, 10) +
        input("b3", "Fremdbezug B: ESG (0–10)", n("b3"), 0, 10);
      description =
        "Gewichte wirtschaftliche, qualitative und ESG-Kriterien (Summe 100 Prozent) und prüfe, wie sich die Rangfolge zwischen Eigenfertigung und Fremdbezug verändert.";
      break;
    case "mehrstufigdb":
      controls =
        input("m1", "Produkt 1: Menge", n("m1"), 0, 100000) +
        input("p1", "Produkt 1: Preis (€)", n("p1"), 0, 5000) +
        input("kv1", "Produkt 1: kv (€)", n("kv1"), 0, 5000) +
        input("f1", "Produkt 1: Erzeugnisfixkosten (€)", n("f1"), 0, 500000) +
        input("m2", "Produkt 2: Menge", n("m2"), 0, 100000) +
        input("p2", "Produkt 2: Preis (€)", n("p2"), 0, 5000) +
        input("kv2", "Produkt 2: kv (€)", n("kv2"), 0, 5000) +
        input("f2", "Produkt 2: Erzeugnisfixkosten (€)", n("f2"), 0, 500000) +
        input("bereich", "Bereichsfixkosten (€)", n("bereich"), 0, 500000) +
        input("unternehmen", "Unternehmensfixkosten (€)", n("unternehmen"), 0, 500000);
      description =
        "Verfolge DB I, DB II, DB III und Betriebsergebnis. Erkenne, wann ein Produkt trotz positivem DB I seine Erzeugnisfixkosten nicht mehr deckt.";
      break;
    case "investition":
      controls =
        input("a0", "Anschaffungskosten A₀ (Euro)", n("a0"), 1000, 10000000) +
        input("rest", "Restwert R (Euro)", n("rest"), 0, 10000000) +
        input("nd", "Nutzungsdauer n (Jahre)", n("nd"), 1, 40) +
        input("zins", "Kalk. Zinssatz (%)", n("zins"), 0, 30) +
        input("fix", "Sonstige Fixkosten/Jahr (Euro)", n("fix"), 0, 1000000) +
        input("kv", "Variable Stückkosten (Euro)", n("kv"), 0, 5000) +
        input("menge", "Auslastung (Stück/Jahr)", n("menge"), 1, 100000) +
        input("preis", "Verkaufspreis (Euro/Stück)", n("preis"), 1, 10000);
      description =
        "Berechne alle vier statischen Investitionskennzahlen (Kosten, Gewinn, Rentabilität vor Zinsen, Amortisationsdauer) im Zusammenhang.";
      break;
    case "investvergleich":
      controls =
        input("fixA", "Anlage A: Fixkosten/Jahr (Euro)", n("fixA"), 0, 10000000) +
        input("kvA", "Anlage A: kv (Euro/Stück)", n("kvA"), 0, 5000) +
        input("fixB", "Anlage B: Fixkosten/Jahr (Euro)", n("fixB"), 0, 10000000) +
        input("kvB", "Anlage B: kv (Euro/Stück)", n("kvB"), 0, 5000) +
        input("menge", "Geplante Auslastung (Stück/Jahr)", n("menge"), 1, 100000);
      description =
        "Vergleiche zwei Investitionsanlagen in der Gesamtbetrachtung: Wo schneiden sich die Kostenkurven, und welche Anlage ist bei deiner Planmenge günstiger?";
      break;
    case "annuitaet":
      controls =
        input("kredit", "Darlehensbetrag (Euro)", n("kredit"), 1000, 10000000) +
        input("zins", "Zinssatz (% p. a.)", n("zins"), 0.5, 25) +
        input("annuitaet", "Jährliche Annuität (Euro)", n("annuitaet"), 500, 5000000);
      description =
        "Beobachte beim Annuitätendarlehen, wie bei gleichbleibender Jahresrate der Zinsanteil sinkt und der Tilgungsanteil jedes Jahr steigt.";
      break;
    case "portfolio":
      controls =
        input("leistung", "Aktuelle Leistung (1 bis 10)", n("leistung"), 1, 10) +
        input("potenzial", "Entwicklungspotenzial (1 bis 10)", n("potenzial"), 1, 10);
      description =
        "Ordne eine Mitarbeiterin oder einen Mitarbeiter im Personalportfolio nach Leistung und Potenzial ein und leite die passende Normstrategie ab.";
      break;
    case "verhaltensgitter":
      controls =
        input("sach", "Sachorientierung (1 bis 9)", n("sach"), 1, 9) +
        input("mensch", "Mitarbeiterorientierung (1 bis 9)", n("mensch"), 1, 9);
      description =
        "Erkunde das zweidimensionale Verhaltensgitter nach Blake und Mouton und vergleiche die fünf typischen Führungsstile.";
      break;
    case "bip":
      controls =
        input("c", "Privater Konsum C (Mrd. €)", n("c"), 0, 10000) +
        input("g", "Staatskonsum G (Mrd. €)", n("g"), 0, 10000) +
        input("i", "Investitionen I (Mrd. €)", n("i"), 0, 10000) +
        input("x", "Exporte X (Mrd. €)", n("x"), 0, 10000) +
        input("m", "Importe M (Mrd. €)", n("m"), 0, 10000) +
        input("index", "Preisindex (Basis = 100)", n("index"), 50, 200) +
        input("vorjahr", "Reales BIP Vorjahr (Mrd. €)", n("vorjahr"), 100, 10000);
      description =
        "Berechne das nominale BIP nach der Verwendungsrechnung, bereinige es um Preissteigerungen zum realen BIP und prüfe die Wachstumsrate.";
      break;
    case "lorenz":
      controls =
        input("q1", "1. Quintil (ärmste 20 %)", n("q1"), 0, 1000) +
        input("q2", "2. Quintil", n("q2"), 0, 1000) +
        input("q3", "3. Quintil", n("q3"), 0, 1000) +
        input("q4", "4. Quintil", n("q4"), 0, 1000) +
        input("q5", "5. Quintil (reichste 20 %)", n("q5"), 0, 1000);
      description =
        "Verändere die Einkommen der fünf Haushaltsquintile und beobachte live, wie sich die Lorenz-Kurve wölbt und der Gini-Koeffizient ändert.";
      break;
    case "geldschoepfung":
      controls =
        input("einzahlung", "Bareinzahlung Runde 1 (Euro)", n("einzahlung"), 100, 1000000) +
        input("mr", "Mindestreservesatz r (%)", n("mr"), 1, 100);
      description =
        "Simuliere die multiple Buchgeldschöpfung der Geschäftsbanken über mehrere Runden und prüfe die Bremswirkung des Mindestreservesatzes.";
      break;
    case "inflation":
      controls =
        input("basis", "Warenkorb Basisjahr (Euro)", n("basis"), 100, 100000) +
        input("vorjahr", "Warenkorb Vorjahr (Euro)", n("vorjahr"), 100, 100000) +
        input("aktuell", "Warenkorb aktuell (Euro)", n("aktuell"), 100, 100000) +
        input("nomzins", "Nominalzins Sparanlage (%)", n("nomzins"), -5, 25);
      description =
        "Berechne VPI, Inflationsrate, Realzins und den Kaufkraftverlust von 1.000 Euro im Warenkorb-Modell.";
      break;
    case "devisenmarkt":
      controls =
        input("a", "Euro-Nachfrage a (Qd = a − b·e)", n("a"), 50, 1000) +
        input("b", "Steigung Nachfrage b", n("b"), 10, 500) +
        input("c", "Euro-Angebot c (Qs = −c + d·e)", n("c"), 0, 500) +
        input("d", "Steigung Angebot d", n("d"), 10, 500) +
        input("exportEur", "Exportware Preis (Euro)", n("exportEur"), 100, 1000000) +
        input("importUsd", "Importware Preis (USD)", n("importUsd"), 100, 1000000);
      description =
        "Verändere Devisennachfrage (Exporte) und Devisenangebot (Importe) und beobachte Gleichgewichtskurs sowie die Preiswirkung für Exporteure und Importeure.";
      break;
  }

  const goals = LAB_GOALS[kind];
  return `<section class="panel lab" id="lab-panel">
    <div class="eyebrow">${stepIconSvg("lab")} Interaktives Labor · Was ändert sich, wenn …?</div>
    <h2>Zusammenhänge live ausprobieren</h2>
    <p>${description}</p>
    <div class="lab-goals" id="lab-goals" aria-label="Entdeckerziele im Labor">
      ${goals
        .map(
          (g) =>
            `<span class="goal-chip${reachedSaved.includes(g.id) ? " is-done" : ""}" data-goal-id="${esc(g.id)}">${reachedSaved.includes(g.id) ? "✓" : "○"} ${esc(g.label)}</span>`,
        )
        .join("")}
    </div>
    <form id="lab-form"><div class="controls">${controls}</div><button type="submit" class="quiet">Modell aktualisieren</button></form>
    <div id="lab-result" aria-live="polite"></div>
  </section>`;
}

export function bindLab(
  kind: LabKind,
  savedGoals: string[],
  onGoalsUpdate: (nextGoals: string[]) => void,
) {
  const form = document.querySelector<HTMLFormElement>("#lab-form");
  const out = document.querySelector<HTMLElement>("#lab-result");
  if (!form || !out) return;
  const reachedSet = new Set(savedGoals);

  const readValues = (): LabValues => {
    const outVals: LabValues = {};
    for (const key of Object.keys(LAB_DEFAULTS[kind])) {
      const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`#lab-${key}`);
      if (!el) continue;
      outVals[key] = el.tagName === "SELECT" ? el.value : Number(el.value);
    }
    return outVals;
  };

  const render = () => {
    if (!form.reportValidity()) return;
    try {
      const res = evaluateLab(kind, readValues());
      out.innerHTML = `<div class="lab-visual">${res.svg}</div><div class="lab-readout">${res.html}</div>`;
      let changed = false;
      for (const g of res.reachedGoals) {
        if (!reachedSet.has(g)) {
          reachedSet.add(g);
          changed = true;
        }
      }
      if (changed) onGoalsUpdate([...reachedSet]);
      document.querySelectorAll<HTMLElement>("#lab-goals [data-goal-id]").forEach((chip) => {
        const gid = chip.dataset.goalId ?? "";
        const done = reachedSet.has(gid);
        chip.classList.toggle("is-done", done);
        const goal = LAB_GOALS[kind].find((x) => x.id === gid);
        if (goal) chip.textContent = `${done ? "✓" : "○"} ${goal.label}`;
      });
    } catch (err) {
      out.innerHTML = `<p class="feedback">${esc(err instanceof Error ? err.message : "Eingaben prüfen.")}</p>`;
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
  });
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  render();
}
