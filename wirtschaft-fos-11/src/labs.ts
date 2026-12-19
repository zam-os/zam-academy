import {
  andlerBestellmenge,
  bestellkostenTabelle,
  bilanzsummeNach,
  einstandspreis,
  fmt,
  guvUkv,
  kalkulatorischeKosten,
  marktgleichgewicht,
  maschinenstundensatz,
  nutzwert,
  preisgrenze,
  renten,
  roundTo,
  vorwaertsKalkulation,
  zuschlagssatz,
  type Bilanzart,
} from "./wirtschaft";
import type { LabKind } from "./model/types";
import { esc } from "./workshop";

const input = (id: string, title: string, value: number, min: number, max: number, _step = 1) =>
  `<label>${title}<input id="lab-${id}" type="number" value="${value}" min="${min}" max="${max}" step="any"></label>`;
const table = (titles: string[], rows: (number | string)[][]) =>
  `<div class="table-scroll"><table><thead><tr>${titles.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((x) => `<td>${typeof x === "number" ? fmt(x) : esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const select = (id: string, title: string, options: Array<[string, string]>) =>
  `<label>${title}<select id="lab-${id}">${options.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("")}</select></label>`;

export function labHtml(kind: LabKind): string {
  let controls = "",
    description = "";
  switch (kind) {
    case "abc":
      controls =
        input("wert1", "Wert Gut 1 (Euro)", 70000, 0, 1000000, 1000) +
        input("wert2", "Wert Gut 2 (Euro)", 25000, 0, 1000000, 1000) +
        input("wert3", "Wert Gut 3 (Euro)", 5000, 0, 1000000, 1000) +
        input("menge1", "Menge Gut 1 (Stück)", 100, 0, 100000, 10) +
        input("menge2", "Menge Gut 2 (Stück)", 300, 0, 100000, 10) +
        input("menge3", "Menge Gut 3 (Stück)", 600, 0, 100000, 10);
      description =
        "Drei Werkstoffe mit Jahresverbrauchswert und Menge. Das Labor sortiert nach Wert, bildet den kumulierten Wertanteil und ordnet die Klassen A (bis 80 Prozent), B (bis 95 Prozent) und C zu. Ändere die Werte: Wann wird ein Gut zum A-Gut, und welches Bereitstellungsprinzip folgt daraus?";
      break;
    case "bezug":
      controls =
        input("liste", "Listeneinkaufspreis (Euro)", 10000, 1, 1000000, 100) +
        input("rabatt", "Rabatt (%)", 10, 0, 90, 0.5) +
        input("skonto", "Skonto (%)", 2, 0, 90, 0.5) +
        input("bezug", "Bezugskosten (Euro)", 200, 0, 100000, 50);
      description =
        "Einfache Bezugskalkulation: Liste minus Rabatt ergibt den Zieleinkaufspreis, minus Skonto den Bareinkaufspreis, plus Bezugskosten den Einstandspreis. Ändere Rabatt und Skonto und beobachte, welche Stufe sich wie verändert.";
      break;
    case "bestellmenge":
      controls =
        input("bedarf", "Jahresbedarf (Stück)", 2000, 1, 1000000, 100) +
        input("bestellkosten", "Bestellkosten je Bestellung (Euro)", 50, 1, 10000, 5) +
        input("einstand", "Einstandspreis je Stück (Euro)", 10, 0.01, 10000, 0.5) +
        input("lagersatz", "Lagerhaltungssatz (%)", 20, 1, 100, 1) +
        input("menge", "Bestellmenge (Stück)", 300, 1, 100000, 10);
      description =
        "Bestellkosten sinken, Lagerhaltungskosten steigen mit der Bestellmenge. Das Labor zeigt die Andler-Optimummenge und die Kosten der gewählten Menge. Finde die Menge mit den geringsten Gesamtkosten.";
      break;
    case "nutzwert":
      controls =
        input("g1", "Gewicht Preis (%)", 40, 0, 100, 5) +
        input("g2", "Gewicht Qualität (%)", 35, 0, 100, 5) +
        input("g3", "Gewicht Lieferzeit (%)", 25, 0, 100, 5) +
        input("a1", "A: Punkte Preis", 8, 0, 10) +
        input("a2", "A: Punkte Qualität", 6, 0, 10) +
        input("a3", "A: Punkte Lieferzeit", 7, 0, 10) +
        input("b1", "B: Punkte Preis", 6, 0, 10) +
        input("b2", "B: Punkte Qualität", 9, 0, 10) +
        input("b3", "B: Punkte Lieferzeit", 8, 0, 10);
      description =
        "Scoring-Modell: Die Gewichte müssen zusammen 100 Prozent ergeben. Das Labor berechnet die Nutzwerte beider Lieferanten und die Rangfolge. Ändere die Gewichte und beobachte, wann der teurere, bessere Lieferant gewinnt.";
      break;
    case "bilanz":
      controls =
        input("summe", "Bilanzsumme (Euro)", 600000, 1, 100000000, 10000) +
        input("betrag", "Betrag des Vorgangs (Euro)", 30000, 1, 10000000, 1000) +
        select("art", "Art der Veränderung", [
          ["aktivtausch", "Aktivtausch"],
          ["passivtausch", "Passivtausch"],
          ["minderung", "Aktiv-Passiv-Minderung"],
          ["mehrung", "Aktiv-Passiv-Mehrung"],
        ]);
      description =
        "Die vier Bilanzveränderungsarten: Aktiv- und Passivtausch lassen die Bilanzsumme gleich, Minderung verkürzt und Mehrung verlängert sie. Wähle eine Art und beobachte die neue Bilanzsumme.";
      break;
    case "guv":
      controls =
        input("umsatz", "Umsatzerlöse (Euro)", 1000000, 0, 100000000, 10000) +
        input("herstellung", "Herstellungskosten (Euro)", 600000, 0, 100000000, 10000) +
        input("vertrieb", "Vertriebskosten (Euro)", 80000, 0, 10000000, 1000) +
        input("verwaltung", "Verwaltungskosten (Euro)", 120000, 0, 10000000, 1000) +
        input("sonster", "Sonstige Erträge (Euro)", 20000, 0, 10000000, 1000) +
        input("sonstauf", "Sonstige Aufwendungen (Euro)", 10000, 0, 10000000, 1000) +
        input("finanz", "Finanzergebnis (Euro)", -10000, -10000000, 10000000, 1000) +
        input("steuern", "Steuern (Euro)", 50000, 0, 10000000, 1000);
      description =
        "GuV im Umsatzkostenverfahren (Staffelform): Vom Umsatz über Brutto- und Betriebsergebnis zum Jahresüberschuss. Ändere eine Position und verfolge, welche Ergebnisse sich dadurch ändern.";
      break;
    case "bab":
      controls =
        input("mgk", "Materialgemeinkosten (Euro)", 20000, 0, 10000000, 1000) +
        input("mek", "Materialeinzelkosten (Euro)", 100000, 1, 10000000, 1000) +
        input("fgk", "Fertigungsgemeinkosten (Euro)", 45000, 0, 10000000, 1000) +
        input("fek", "Fertigungseinzelkosten (Euro)", 90000, 1, 10000000, 1000) +
        input("vwgk", "Verwaltungsgemeinkosten (Euro)", 15000, 0, 10000000, 1000) +
        input("vtgk", "Vertriebsgemeinkosten (Euro)", 10000, 0, 10000000, 1000) +
        input("hk", "Herstellkosten (Euro)", 200000, 1, 10000000, 1000);
      description =
        "Betriebsabrechnungsbogen: Je Kostenstelle werden die Gemeinkosten auf die Bezugsgröße bezogen. Material auf Materialeinzelkosten, Fertigung auf Fertigungseinzelkosten, Verwaltung und Vertrieb auf die Herstellkosten. Ändere die Gemeinkosten und beobachte die Zuschlagssätze.";
      break;
    case "maschine":
      controls =
        input("wbw", "Wiederbeschaffungswert (Euro)", 120000, 1, 10000000, 1000) +
        input("nd", "Nutzungsdauer (Jahre)", 8, 1, 50) +
        input("zins", "Kalkulatorischer Zinssatz (%)", 6, 0, 30, 0.5) +
        input("raum", "Raumkosten (Euro)", 2000, 0, 1000000, 100) +
        input("energie", "Energiekosten (Euro)", 3000, 0, 1000000, 100) +
        input("instand", "Instandhaltung (Euro)", 4000, 0, 1000000, 100) +
        input("sonst", "Sonstige fixe Kosten (Euro)", 1000, 0, 1000000, 100) +
        input("stunden", "Maschinenlaufstunden", 1600, 1, 100000, 50);
      description =
        "Maschinenkosten: kalkulatorische Abschreibung vom Wiederbeschaffungswert, kalkulatorische Zinsen auf das Durchschnittskapital, dazu Raum, Energie, Instandhaltung und sonstige fixe Kosten. Der Stundensatz verteilt sie auf die Laufstunden. Ändere die Auslastung und beobachte den Stundensatz.";
      break;
    case "kalkulation":
      controls =
        input("mek", "Materialeinzelkosten (Euro)", 200, 0, 100000, 10) +
        input("mgks", "Materialgemeinkostenzuschlag (%)", 20, 0, 100, 1) +
        input("fek", "Fertigungseinzelkosten (Euro)", 150, 0, 100000, 10) +
        input("fgks", "Fertigungsgemeinkostenzuschlag (%)", 40, 0, 100, 1) +
        input("sekf", "Sondereinzelkosten Fertigung (Euro)", 20, 0, 100000, 5) +
        input("vwgks", "Verwaltungsgemeinkostenzuschlag (%)", 10, 0, 100, 1) +
        input("vtgks", "Vertriebsgemeinkostenzuschlag (%)", 5, 0, 100, 1) +
        input("sekv", "Sondereinzelkosten Vertrieb (Euro)", 10, 0, 100000, 5) +
        input("gewinns", "Gewinnzuschlag (%)", 20, 0, 100, 1) +
        input("skontos", "Kundenskonto (%)", 2, 0, 90, 0.5) +
        input("rabatts", "Kundenrabatt (%)", 10, 0, 90, 0.5);
      description =
        "Vollständige Angebotskalkulation (Vorwärtskalkulation): Von den Einzelkosten über Herstell- und Selbstkosten, Bar- und Zielverkaufspreis bis zum Listenverkaufspreis. Skonto und Rabatt sind im Hundert. Ändere einen Zuschlag und verfolge die Wirkung auf den Angebotspreis.";
      break;
    case "nachfrage":
      controls =
        input("a", "Nachfrage a (Qd = a − b·P)", 100, 1, 1000, 5) +
        input("b", "Nachfrage b (Steigung)", 2, 0.1, 50, 0.5) +
        input("preis", "Preis P (Euro)", 20, 0, 500, 1);
      description =
        "Gesetz der Nachfrage: Qd = a − b·P. Das Labor zeigt die nachgefragte Menge beim gewählten Preis und eine kleine Preistabelle. Erhöhe den Preis und beobachte, wie die Menge sinkt.";
      break;
    case "markt":
      controls =
        input("a", "Nachfrage a (Qd = a − b·P)", 100, 1, 1000, 5) +
        input("b", "Nachfrage b", 2, 0.1, 50, 0.5) +
        input("c", "Angebot c (Qs = −c + d·P)", 20, 1, 1000, 5) +
        input("d", "Angebot d", 4, 0.1, 50, 0.5) +
        input("preis", "Preis P (Euro)", 20, 0, 500, 1);
      description =
        "Marktmodell: Nachfrage Qd = a − b·P, Angebot Qs = −c + d·P. Das Labor zeigt Gleichgewichtspreis und -menge, Konsumenten- und Produzentenrente sowie Mangel oder Überschuss beim gewählten Preis. Verschiebe den Preis weg vom Gleichgewicht.";
      break;
    case "polypol":
      controls =
        input("p0", "Marktpreis P0 (Euro)", 20, 0.01, 500, 1) +
        input("q0", "Menge beim Marktpreis Q0", 100, 1, 10000, 10) +
        input("delta", "Preisspielraum Δ (Euro)", 5, 0.1, 100, 0.5) +
        input("preis", "Eigener Preis P (Euro)", 22, 0, 500, 0.5);
      description =
        "Unvollkommenes Polypol: Präferenzen binden Kunden. Die individuelle Nachfrage fällt vom Marktpreis P0 (Menge Q0) bis P0 + Δ (Menge 0). Das Labor zeigt die verbleibende Menge beim eigenen Preis – den monopolistischen Preisspielraum.";
      break;
    case "preisgrenze":
      controls =
        input("a", "Nachfrage a", 100, 1, 1000, 5) +
        input("b", "Nachfrage b", 2, 0.1, 50, 0.5) +
        input("c", "Angebot c", 20, 1, 1000, 5) +
        input("d", "Angebot d", 4, 0.1, 50, 0.5) +
        input("preis", "Staatlicher Preis (Euro)", 14, 0, 500, 1);
      description =
        "Staatliche Preisgrenze: Liegt der festgesetzte Preis unter dem Gleichgewicht, entsteht ein Mangel (Höchstpreis), darüber ein Überschuss (Mindestpreis). Das Labor zeigt Nachfrage, Angebot und die Differenz beim gewählten Preis.";
      break;
  }
  return `<section class="panel lab"><div class="eyebrow">Was ändert sich, wenn …?</div><h2>Zusammenhänge ausprobieren</h2><p>${description}</p><form id="lab-form"><div class="controls">${controls}</div><button type="submit">Modell aktualisieren</button></form><div id="lab-result" aria-live="polite"></div></section>`;
}

export function bindLab(kind: LabKind) {
  const form = document.querySelector<HTMLFormElement>("#lab-form");
  const out = document.querySelector<HTMLElement>("#lab-result");
  if (!form || !out) return;
  const val = (id: string) =>
    document.querySelector<HTMLInputElement | HTMLSelectElement>(`#lab-${id}`)?.value ?? "";
  const num = (id: string) => Number(val(id));
  const render = () => {
    if (!form.reportValidity()) return;
    try {
      if (kind === "abc") {
        const werte = [num("wert1"), num("wert2"), num("wert3")];
        const mengen = [num("menge1"), num("menge2"), num("menge3")];
        if (werte.some((w) => w < 0) || mengen.some((m) => m < 0) || werte.reduce((s, w) => s + w, 0) <= 0)
          throw new Error("Werte und Mengen prüfen.");
        const gesamt = werte.reduce((s, w) => s + w, 0);
        const gesamtMenge = mengen.reduce((s, m) => s + m, 0) || 1;
        const idx = [0, 1, 2].sort((x, y) => werte[y] - werte[x]);
        let kum = 0;
        const rows = idx.map((i) => {
          const anteil = (werte[i] / gesamt) * 100;
          kum += anteil;
          const klasse = kum <= 80 ? "A" : kum <= 95 ? "B" : "C";
          const prinzip = klasse === "A" ? "eher fertigungssynchron" : "eher auf Vorrat";
          return [`Gut ${i + 1}`, werte[i], roundTo(anteil, 1), roundTo((mengen[i] / gesamtMenge) * 100, 1), klasse, prinzip];
        });
        out.innerHTML = table(["Werkstoff", "Wert (Euro)", "Wertanteil (%)", "Mengenanteil (%)", "Klasse", "Prinzip"], rows) +
          `<p>A-Güter binden viel Kapital und werden eher fertigungssynchron beschafft, C-Güter mit geringem Wertanteil eher auf Vorrat.</p>`;
      } else if (kind === "bezug") {
        const r = einstandspreis(num("liste"), num("rabatt"), num("skonto"), num("bezug"));
        out.innerHTML = table(["Stufe", "Betrag (Euro)"], [
          ["Listeneinkaufspreis", num("liste")],
          ["− Rabatt = Zieleinkaufspreis", r.zieleinkauf],
          ["− Skonto = Bareinkaufspreis", r.bareinkauf],
          ["+ Bezugskosten = Einstandspreis", r.einstand],
        ]);
      } else if (kind === "bestellmenge") {
        const optimal = andlerBestellmenge(num("bedarf"), num("bestellkosten"), num("einstand"), num("lagersatz"));
        const [row] = bestellkostenTabelle(num("bedarf"), num("bestellkosten"), num("einstand"), num("lagersatz"), [num("menge")]);
        out.innerHTML = `<p>Andler-Optimum: <strong>${fmt(optimal)} Stück</strong>. Bei ${num("menge")} Stück: Gesamtkosten <strong>${fmt(row.gesamt)} Euro</strong>.</p>` +
          table(["Bestellmenge", "Bestellkosten", "Lagerkosten", "Gesamtkosten"], [[row.menge, row.bestellkosten, row.lagerkosten, row.gesamt]]);
      } else if (kind === "nutzwert") {
        const g = [num("g1"), num("g2"), num("g3")];
        const a = nutzwert([num("a1"), num("a2"), num("a3")], g);
        const b = nutzwert([num("b1"), num("b2"), num("b3")], g);
        const rang = a === b ? "Gleichstand" : a > b ? "Lieferant A führt" : "Lieferant B führt";
        out.innerHTML = `<p>${esc(rang)}.</p>` + table(["Lieferant", "Nutzwert (Punkte)"], [["A", a], ["B", b]]);
      } else if (kind === "bilanz") {
        const neu = bilanzsummeNach(val("art") as Bilanzart, num("betrag"), num("summe"));
        const art = val("art");
        const text = art === "aktivtausch" || art === "passivtausch"
          ? "Die Bilanzsumme bleibt gleich, nur die Zusammensetzung ändert sich."
          : art === "minderung"
            ? "Aktiv- und Passivposten fallen – die Bilanz verkürzt sich."
            : "Aktiv- und Passivposten steigen – die Bilanz verlängert sich.";
        out.innerHTML = `<p>Neue Bilanzsumme: <strong>${fmt(neu)} Euro</strong>. ${text}</p>`;
      } else if (kind === "guv") {
        const r = guvUkv({
          umsatzerloese: num("umsatz"), herstellungskosten: num("herstellung"),
          vertriebskosten: num("vertrieb"), verwaltungskosten: num("verwaltung"),
          sonstigeErtraege: num("sonster"), sonstigeAufwendungen: num("sonstauf"),
          finanzergebnis: num("finanz"), steuern: num("steuern"),
        });
        out.innerHTML = table(["Stufe", "Betrag (Euro)"], [
          ["Bruttoergebnis vom Umsatz", r.brutto],
          ["Betriebsergebnis", r.betrieb],
          ["Ergebnis vor Steuern", r.vorSteuern],
          ["Jahresüberschuss / Jahresfehlbetrag", r.jahresueberschuss],
        ]);
      } else if (kind === "bab") {
        out.innerHTML = table(["Kostenstelle", "Zuschlagssatz (%)"], [
          ["Material (MGK / MEK)", zuschlagssatz(num("mgk"), num("mek"))],
          ["Fertigung (FGK / FEK)", zuschlagssatz(num("fgk"), num("fek"))],
          ["Verwaltung (VwGK / HK)", zuschlagssatz(num("vwgk"), num("hk"))],
          ["Vertrieb (VtGK / HK)", zuschlagssatz(num("vtgk"), num("hk"))],
        ]);
      } else if (kind === "maschine") {
        const kalk = kalkulatorischeKosten(num("wbw"), num("nd"), num("zins"));
        const kosten = [kalk.kalkAfa, kalk.kalkZinsen, num("raum"), num("energie"), num("instand"), num("sonst")];
        const summe = roundTo(kosten.reduce((s, k) => s + k, 0), 2);
        const satz = maschinenstundensatz(kosten, num("stunden"));
        out.innerHTML = `<p>Kalkulatorische Abschreibung ${fmt(kalk.kalkAfa)} Euro, kalkulatorische Zinsen ${fmt(kalk.kalkZinsen)} Euro, Maschinenkosten gesamt ${fmt(summe)} Euro.</p>` +
          `<p>Maschinenstundensatz: <strong>${fmt(satz)} Euro</strong>.</p>`;
      } else if (kind === "kalkulation") {
        const r = vorwaertsKalkulation({
          mek: num("mek"), mgkSatz: num("mgks"), fek: num("fek"), fgkSatz: num("fgks"),
          sekf: num("sekf"), vwGkSatz: num("vwgks"), vtGkSatz: num("vtgks"), sekv: num("sekv"),
          gewinnSatz: num("gewinns"), skontoSatz: num("skontos"), rabattSatz: num("rabatts"),
        });
        out.innerHTML = table(["Stufe", "Betrag (Euro)"], [
          ["Materialkosten", r.materialkosten],
          ["Fertigungskosten", r.fertigungskosten],
          ["Herstellkosten", r.herstellkosten],
          ["Selbstkosten", r.selbstkosten],
          ["Barverkaufspreis", r.barverkaufspreis],
          ["Zielverkaufspreis", r.zielverkaufspreis],
          ["Listenverkaufspreis (Angebotspreis)", r.listenverkaufspreis],
        ]);
      } else if (kind === "nachfrage") {
        const a = num("a"), b = num("b"), p = num("preis");
        const menge = roundTo(Math.max(0, a - b * p), 2);
        const rows = [0.5, 0.75, 1, 1.25, 1.5].map((f) => {
          const pp = roundTo(p * f, 2);
          return [pp, roundTo(Math.max(0, a - b * pp), 2)];
        });
        out.innerHTML = `<p>Bei ${fmt(p)} Euro werden <strong>${fmt(menge)} Stück</strong> nachgefragt.</p>` +
          table(["Preis (Euro)", "Nachgefragte Menge (Stück)"], rows);
      } else if (kind === "markt") {
        const a = num("a"), b = num("b"), c = num("c"), d = num("d"), p = num("preis");
        const eq = marktgleichgewicht(a, b, c, d);
        const r = renten(a, b, c, d);
        const g = preisgrenze(a, b, c, d, p);
        const lage = g.art === "mangel" ? "Mangel (Nachfrage übersteigt Angebot)" : g.art === "ueberschuss" ? "Überschuss (Angebot übersteigt Nachfrage)" : "Gleichgewicht";
        out.innerHTML = `<p>Gleichgewicht: <strong>${fmt(eq.preis)} Euro</strong> bei <strong>${fmt(eq.menge)} Stück</strong>. Beim Preis ${fmt(p)} Euro: ${esc(lage)}, Differenz ${fmt(g.differenz)} Stück.</p>` +
          table(["Kennzahl", "Wert"], [
            ["Konsumentenrente", r.konsumentenrente],
            ["Produzentenrente", r.produzentenrente],
            ["Nachfrage beim Preis", g.nachfrage],
            ["Angebot beim Preis", g.angebot],
          ]);
      } else if (kind === "polypol") {
        const p0 = num("p0"), q0 = num("q0"), delta = num("delta"), p = num("preis");
        if (delta <= 0) throw new Error("Der Preisspielraum muss positiv sein.");
        const menge = roundTo(Math.max(0, q0 * (1 - (p - p0) / delta)), 2);
        const spielraum = p <= p0 + delta;
        out.innerHTML = `<p>Beim eigenen Preis ${fmt(p)} Euro verbleiben <strong>${fmt(menge)} Stück</strong> Nachfrage. ${spielraum ? "Der Preis liegt im monopolistischen Spielraum." : "Der Preis liegt über dem Spielraum – alle Kunden wandern ab."}</p>` +
          `<p>Preisspielraum: ${fmt(p0)} bis ${fmt(roundTo(p0 + delta, 2))} Euro.</p>`;
      } else {
        const a = num("a"), b = num("b"), c = num("c"), d = num("d"), p = num("preis");
        const eq = marktgleichgewicht(a, b, c, d);
        const g = preisgrenze(a, b, c, d, p);
        const art = p < eq.preis ? "Höchstpreis (unter Gleichgewicht): Mangel" : p > eq.preis ? "Mindestpreis (über Gleichgewicht): Überschuss" : "Gleichgewichtspreis";
        out.innerHTML = `<p>Gleichgewichtspreis ${fmt(eq.preis)} Euro. ${esc(art)}.</p>` +
          table(["Kennzahl", "Wert (Stück)"], [
            ["Nachgefragte Menge", g.nachfrage],
            ["Angebotene Menge", g.angebot],
            ["Mangel / Überschuss", g.differenz],
          ]);
      }
    } catch (error) {
      out.textContent = error instanceof Error ? error.message : "Eingaben prüfen.";
    }
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
  });
  render();
}
