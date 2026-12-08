import type { Exercise, Level, PracticeKind } from "../model/types";
import {
  andlerBestellmenge,
  bestellkostenTabelle,
  bilanzsummeNach,
  ekEntwicklung,
  einstandspreis,
  elastizitaet,
  guvUkv,
  kalkulatorischeKosten,
  kostenabweichung,
  kurzfristigeErfolgsrechnung,
  lagerkennzahlen,
  marktgleichgewicht,
  maschinenstundensatz,
  money,
  nutzwert,
  opportunitaetskosten,
  preisgrenze,
  renten,
  roundTo,
  rueckwaertsKalkulation,
  ustBetraege,
  vorwaertsKalkulation,
  zahllast,
  zuschlagssatz,
  type Bilanzart,
} from "../wirtschaft";
import { fmt } from "../wirtschaft";
import type { Rng } from "./rng";

export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  const task: Exercise = { prompt: "", hint: "", fields: [], solution: "" };
  const field = (label: string, answer: number, unit = "Euro") =>
    task.fields.push({ label, answer, unit });
  const pct = (value: number) => String(value).replace("-", "−");
  const n = rng.int(10, 90) * 100; // 1000..9000, ein glatter Geldbetrag

  switch (kind) {
    case "bezug": {
      const liste = n,
        rabatt = rng.int(5, 20),
        skonto = rng.int(1, 3),
        bezug = rng.int(1, 10) * 50;
      if (level === 1) {
        const r = einstandspreis(liste, rabatt, skonto, bezug);
        task.prompt = `Eine Maschine hat einen Listeneinkaufspreis von ${fmt(liste)} Euro. Der Lieferant gewährt ${rabatt} Prozent Rabatt und ${skonto} Prozent Skonto; die Bezugskosten betragen ${fmt(bezug)} Euro. Berechne den Zieleinkaufspreis und den Einstandspreis.`;
        task.hint = "Rabatt vom Listenpreis abziehen, Skonto vom Zieleinkaufspreis, Bezugskosten addieren.";
        field("Zieleinkaufspreis", r.zieleinkauf);
        field("Einstandspreis", r.einstand);
      } else {
        const rabattB = rng.int(5, 20),
          skontoB = rng.int(1, 3),
          bezugB = rng.int(1, 10) * 50;
        const rA = einstandspreis(liste, rabatt, skonto, bezug);
        const rB = einstandspreis(liste, rabattB, skontoB, bezugB);
        task.prompt = `Zwei Lieferanten bieten dieselbe Maschine zum Listenpreis ${fmt(liste)} Euro an. Lieferant A: ${rabatt} Prozent Rabatt, ${skonto} Prozent Skonto, ${fmt(bezug)} Euro Bezugskosten. Lieferant B: ${rabattB} Prozent Rabatt, ${skontoB} Prozent Skonto, ${fmt(bezugB)} Euro Bezugskosten. Berechne beide Einstandspreise und die Differenz (A minus B).`;
        task.hint = "Je Lieferant die einfache Bezugskalkulation rechnen, dann die Einstandspreise vergleichen.";
        field("Einstandspreis A", rA.einstand);
        field("Einstandspreis B", rB.einstand);
        field("Differenz A minus B", money(rA.einstand - rB.einstand));
      }
      break;
    }
    case "bestellmenge": {
      const jahresbedarf = rng.int(10, 100) * 100,
        bestellkosten = rng.int(20, 100),
        einstand = rng.int(5, 50),
        lagerhaltungssatz = rng.int(10, 25);
      if (level === 1) {
        const optimal = andlerBestellmenge(jahresbedarf, bestellkosten, einstand, lagerhaltungssatz);
        task.prompt = `Ein Werkstoff wird mit einem Jahresbedarf von ${jahresbedarf} Stück beschafft. Je Bestellung fallen ${fmt(bestellkosten)} Euro Bestellkosten an, der Einstandspreis beträgt ${fmt(einstand)} Euro je Stück, der Lagerhaltungssatz ${lagerhaltungssatz} Prozent. Berechne die optimale Bestellmenge nach der Andler-Formel.`;
        task.hint = "Optimale Bestellmenge = Wurzel aus (200 · Jahresbedarf · Bestellkosten) / (Einstandspreis · Lagerhaltungssatz).";
        field("Optimale Bestellmenge", optimal, "Stück");
      } else {
        const menge = rng.int(2, 10) * 100;
        const [row] = bestellkostenTabelle(jahresbedarf, bestellkosten, einstand, lagerhaltungssatz, [menge]);
        task.prompt = `Jahresbedarf ${jahresbedarf} Stück, Bestellkosten ${fmt(bestellkosten)} Euro je Bestellung, Einstandspreis ${fmt(einstand)} Euro je Stück, Lagerhaltungssatz ${lagerhaltungssatz} Prozent. Der Betrieb bestellt jeweils ${menge} Stück. Berechne die Bestellkosten, die Lagerhaltungskosten und die Gesamtkosten dieses Jahres.`;
        task.hint = "Bestellkosten = (Jahresbedarf / Bestellmenge) · Bestellkosten je Bestellung; Lagerkosten = (Bestellmenge / 2) · Einstandspreis · Lagerhaltungssatz.";
        field("Bestellkosten", row.bestellkosten);
        field("Lagerhaltungskosten", row.lagerkosten);
        field("Gesamtkosten", row.gesamt);
      }
      break;
    }
    case "nutzwert": {
      const gewichte = [40, 35, 25];
      const punkteA = [rng.int(4, 10), rng.int(4, 10), rng.int(4, 10)];
      if (level === 1) {
        const wert = nutzwert(punkteA, gewichte);
        task.prompt = `Ein Lieferant wird mit einem Scoring-Modell bewertet. Kriterien und Gewichte: Preis 40 Prozent, Qualität 35 Prozent, Lieferzeit 25 Prozent. Der Lieferant erhält die Punkte ${punkteA[0]}, ${punkteA[1]} und ${punkteA[2]} (je 0 bis 10). Berechne seinen Nutzwert.`;
        task.hint = "Nutzwert = Summe aus (Punkte · Gewicht in Prozent) / 100.";
        field("Nutzwert", wert, "Punkte");
      } else {
        const punkteB = [rng.int(4, 10), rng.int(4, 10), rng.int(4, 10)];
        const a = nutzwert(punkteA, gewichte),
          b = nutzwert(punkteB, gewichte);
        task.prompt = `Zwei Lieferanten werden mit den Gewichten Preis 40, Qualität 35, Lieferzeit 25 Prozent bewertet. Lieferant A: Punkte ${punkteA.join(", ")}. Lieferant B: Punkte ${punkteB.join(", ")}. Berechne beide Nutzwerte und die Differenz (A minus B).`;
        task.hint = "Je Lieferant die gewichtete Punktesumme bilden, dann vergleichen.";
        field("Nutzwert A", a, "Punkte");
        field("Nutzwert B", b, "Punkte");
        field("Differenz A minus B", roundTo(a - b, 2), "Punkte");
      }
      break;
    }
    case "lager": {
      const anfang = rng.int(10, 100) * 1000,
        ende = rng.int(10, 100) * 1000,
        verbrauch = rng.int(50, 300) * 1000;
      if (level === 1) {
        const r = lagerkennzahlen(anfang, ende, verbrauch);
        task.prompt = `Der Lagerbestand eines Werkstoffs betrug am Jahresanfang ${fmt(anfang)} Euro und am Jahresende ${fmt(ende)} Euro. Der Jahresverbrauch liegt bei ${fmt(verbrauch)} Euro. Berechne den durchschnittlichen Lagerbestand, die Lagerumschlagshäufigkeit und die durchschnittliche Lagerdauer (360 Tage).`;
        task.hint = "Durchschnitt = (Anfang + Ende) / 2; Umschlag = Verbrauch / Durchschnitt; Lagerdauer = 360 / Umschlag.";
        field("Durchschnittlicher Lagerbestand", r.durchschnitt);
        field("Lagerumschlagshäufigkeit", r.umschlag, "mal");
        field("Durchschnittliche Lagerdauer", r.lagerdauer, "Tage");
      } else {
        const ende2 = rng.int(5, 50) * 1000;
        const r1 = lagerkennzahlen(anfang, ende, verbrauch),
          r2 = lagerkennzahlen(anfang, ende2, verbrauch);
        task.prompt = `Jahresverbrauch ${fmt(verbrauch)} Euro. Vorher: Anfangsbestand ${fmt(anfang)}, Endbestand ${fmt(ende)} Euro. Nach einer Bestandssenkung: Endbestand ${fmt(ende2)} Euro (Anfang unverändert). Berechne die durchschnittliche Lagerdauer vorher und nachher.`;
        task.hint = "Je Bestand den Durchschnitt und die Lagerdauer (360 / Umschlag) berechnen.";
        field("Lagerdauer vorher", r1.lagerdauer, "Tage");
        field("Lagerdauer nachher", r2.lagerdauer, "Tage");
      }
      break;
    }
    case "bilanz": {
      const aktiv = n * 100,
        ek = rng.int(2, 5) * 10000,
        rueckstellungen = rng.int(1, 3) * 10000;
      if (level === 1) {
        const verb = money(aktiv - ek - rueckstellungen);
        task.prompt = `Die Aktiva einer Aktiengesellschaft betragen ${fmt(aktiv)} Euro. Das Eigenkapital liegt bei ${fmt(ek)} Euro, die Rückstellungen bei ${fmt(rueckstellungen)} Euro. Berechne die Verbindlichkeiten.`;
        task.hint = "Aktiva = Eigenkapital + Rückstellungen + Verbindlichkeiten (Bilanzgleichung).";
        field("Verbindlichkeiten", verb);
      } else {
        const av = rng.int(2, 9) * 100000,
          uv = rng.int(2, 9) * 100000,
          verb = rng.int(1, 3) * 100000;
        const summe = money(av + uv);
        const ek2 = money(summe - verb);
        task.prompt = `Anlagevermögen ${fmt(av)} Euro, Umlaufvermögen ${fmt(uv)} Euro, Verbindlichkeiten ${fmt(verb)} Euro. Berechne die Bilanzsumme und das Eigenkapital (Rückstellungen sind hier null).`;
        task.hint = "Bilanzsumme = Anlagevermögen + Umlaufvermögen; Eigenkapital = Bilanzsumme − Verbindlichkeiten.";
        field("Bilanzsumme", summe);
        field("Eigenkapital", ek2);
      }
      break;
    }
    case "bilanzart": {
      const summe = n * 100,
        betrag = rng.int(1, 9) * 1000;
      const arten: Bilanzart[] = ["aktivtausch", "passivtausch", "minderung", "mehrung"];
      const namen: Record<Bilanzart, string> = {
        aktivtausch: "Aktivtausch",
        passivtausch: "Passivtausch",
        minderung: "Aktiv-Passiv-Minderung",
        mehrung: "Aktiv-Passiv-Mehrung",
      };
      const art = arten[rng.int(0, 3)];
      if (level === 1) {
        const neu = bilanzsummeNach(art, betrag, summe);
        task.prompt = `Eine Bilanzsumme von ${fmt(summe)} Euro verändert sich durch einen ${namen[art]} über ${fmt(betrag)} Euro. Berechne die neue Bilanzsumme.`;
        task.hint = "Aktiv- und Passivtausch lassen die Bilanzsumme gleich; Minderung verkürzt, Mehrung verlängert sie.";
        field("Neue Bilanzsumme", neu);
      } else {
        const art2 = arten[rng.int(0, 3)];
        const betrag2 = rng.int(1, 5) * 1000;
        const erste = bilanzsummeNach(art, betrag, summe);
        const zweite = bilanzsummeNach(art2, betrag2, erste);
        task.prompt = `Bilanzsumme ${fmt(summe)} Euro. Zuerst ein ${namen[art]} über ${fmt(betrag)} Euro, danach ein ${namen[art2]} über ${fmt(betrag2)} Euro. Berechne die Bilanzsumme nach dem ersten und nach dem zweiten Vorgang.`;
        task.hint = "Jeden Vorgang einzeln auf die Bilanzsumme anwenden.";
        field("Nach dem ersten Vorgang", erste);
        field("Nach dem zweiten Vorgang", zweite);
      }
      break;
    }
    case "erfolg": {
      const ertrag = rng.int(20, 40) * 10000,
        aufwand = rng.int(3, 15) * 10000;
      if (level === 1) {
        const gewinn = money(ertrag - aufwand);
        task.prompt = `Ein Unternehmen erzielt Erträge von ${fmt(ertrag)} Euro und hat Aufwendungen von ${fmt(aufwand)} Euro. Berechne den Jahresüberschuss (bei negativem Wert einen Jahresfehlbetrag).`;
        task.hint = "Jahresüberschuss = Erträge − Aufwendungen.";
        field("Jahresüberschuss", gewinn);
      } else {
        const gewinn = money(ertrag - aufwand);
        const vorgang = rng.int(0, 2); // 0 neutral, 1 Aufwand, 2 Ertrag
        const betrag = rng.int(1, 9) * 10000;
        const aenderung = vorgang === 0 ? 0 : vorgang === 1 ? -betrag : betrag;
        const beschreibung =
          vorgang === 0
            ? `eine erfolgsneutrale Umbuchung über ${fmt(betrag)} Euro`
            : vorgang === 1
              ? `ein zusätzlicher Aufwand von ${fmt(betrag)} Euro`
              : `ein zusätzlicher Ertrag von ${fmt(betrag)} Euro`;
        task.prompt = `Der Gewinn betrage ${fmt(gewinn)} Euro. Hinzu kommt ${beschreibung}. Berechne die Gewinnveränderung und den neuen Gewinn.`;
        task.hint = "Nur erfolgswirksame Vorgänge ändern den Gewinn; erfolgsneutrale lassen ihn gleich.";
        field("Gewinnveränderung", money(aenderung));
        field("Neuer Gewinn", money(gewinn + aenderung));
      }
      break;
    }
    case "guv": {
      const umsatz = rng.int(80, 200) * 10000,
        herstellung = rng.int(30, 60) * 10000,
        vertrieb = rng.int(1, 5) * 10000,
        verwaltung = rng.int(1, 5) * 10000,
        sonstEr = rng.int(0, 3) * 10000,
        sonstAuf = rng.int(0, 3) * 10000,
        finanz = rng.int(-2, 2) * 10000,
        steuern = rng.int(0, 4) * 10000;
      const p = {
        umsatzerloese: umsatz,
        herstellungskosten: herstellung,
        vertriebskosten: vertrieb,
        verwaltungskosten: verwaltung,
        sonstigeErtraege: sonstEr,
        sonstigeAufwendungen: sonstAuf,
        finanzergebnis: finanz,
        steuern,
      };
      if (level === 1) {
        const r = guvUkv(p);
        task.prompt = `Eine AG hat Umsatzerlöse von ${fmt(umsatz)} Euro, Herstellungskosten ${fmt(herstellung)}, Vertriebskosten ${fmt(vertrieb)}, Verwaltungskosten ${fmt(verwaltung)}, sonstige betriebliche Erträge ${fmt(sonstEr)}, sonstige betriebliche Aufwendungen ${fmt(sonstAuf)}, ein Finanzergebnis von ${fmt(finanz)} und Steuern von ${fmt(steuern)} Euro. Berechne Bruttoergebnis, Betriebsergebnis und Jahresüberschuss im Umsatzkostenverfahren.`;
        task.hint = "Umsatz − Herstellung = Bruttoergebnis; − Vertrieb − Verwaltung + sonstige Erträge − sonstige Aufwendungen = Betriebsergebnis; + Finanzergebnis − Steuern = Jahresüberschuss.";
        field("Bruttoergebnis vom Umsatz", r.brutto);
        field("Betriebsergebnis", r.betrieb);
        field("Jahresüberschuss", r.jahresueberschuss);
      } else {
        const r1 = guvUkv(p);
        const p2 = { ...p, umsatzerloese: umsatz + rng.int(1, 10) * 100000 };
        const r2 = guvUkv(p2);
        task.prompt = `Jahr 1: Umsatzerlöse ${fmt(umsatz)} Euro bei unveränderten Kosten (Herstellung ${fmt(herstellung)}, Vertrieb ${fmt(vertrieb)}, Verwaltung ${fmt(verwaltung)}, sonstige Erträge ${fmt(sonstEr)}, sonstige Aufwendungen ${fmt(sonstAuf)}, Finanzergebnis ${fmt(finanz)}, Steuern ${fmt(steuern)}). Im Jahr 2 steigen die Umsatzerlöse auf ${fmt(p2.umsatzerloese)} Euro, alles andere bleibt gleich. Berechne den Jahresüberschuss beider Jahre und die Veränderung.`;
        task.hint = "Je Jahr das Umsatzkostenverfahren rechnen; nur die Umsatzerlöse ändern sich.";
        field("Jahresüberschuss Jahr 1", r1.jahresueberschuss);
        field("Jahresüberschuss Jahr 2", r2.jahresueberschuss);
        field("Veränderung", money(r2.jahresueberschuss - r1.jahresueberschuss));
      }
      break;
    }
    case "ek": {
      const anfang = n * 10,
        ueberschuss = rng.int(-5, 20) * 10000,
        ausschuettung = rng.int(0, 8) * 10000;
      if (level === 1) {
        const ende = ekEntwicklung(anfang, ueberschuss, ausschuettung);
        task.prompt = `Das Eigenkapital einer AG beträgt am Jahresanfang ${fmt(anfang)} Euro. Der Jahresüberschuss liegt bei ${fmt(ueberschuss)} Euro, die Ausschüttung an die Aktionäre bei ${fmt(ausschuettung)} Euro. Berechne das Eigenkapital am Jahresende.`;
        task.hint = "Endkapital = Anfangskapital + Jahresüberschuss − Ausschüttung.";
        field("Eigenkapital am Jahresende", ende);
      } else {
        const ende = ekEntwicklung(anfang, ueberschuss, ausschuettung);
        task.prompt = `Das Eigenkapital stieg von ${fmt(anfang)} Euro auf ${fmt(ende)} Euro. Die Ausschüttung betrug ${fmt(ausschuettung)} Euro. Berechne den Jahresüberschuss.`;
        task.hint = "Jahresüberschuss = Endkapital − Anfangskapital + Ausschüttung.";
        field("Jahresüberschuss", money(ende - anfang + ausschuettung));
      }
      break;
    }
    case "ust": {
      const netto = n,
        satz = rng.int(0, 1) === 0 ? 19 : 7;
      if (level === 1) {
        const r = ustBetraege(netto, satz);
        task.prompt = `Ein Warenwert (netto) von ${fmt(netto)} Euro wird mit ${satz} Prozent Umsatzsteuer versteuert. Berechne die Umsatzsteuer und den Rechnungsbetrag (brutto).`;
        task.hint = "Umsatzsteuer = Warenwert · Steuersatz; Rechnungsbetrag = Warenwert + Umsatzsteuer.";
        field("Umsatzsteuer", r.ust);
        field("Rechnungsbetrag", r.brutto);
      } else {
        const ausgang = money(n * 0.19 * 3),
          vorsteuer = money(n * 0.19);
        const last = zahllast(ausgang, vorsteuer);
        task.prompt = `Ein Unternehmen hat im Quartal Umsatzsteuer von ${fmt(ausgang)} Euro eingenommen und Vorsteuer von ${fmt(vorsteuer)} Euro gezahlt. Berechne die Zahllast (bei negativem Wert einen Vorsteuerüberhang).`;
        task.hint = "Zahllast = Umsatzsteuer − abziehbare Vorsteuer.";
        field("Zahllast", last);
      }
      break;
    }
    case "kalkkosten": {
      const wbw = n * 10,
        nutzungsdauer = rng.int(3, 10),
        zinssatz = rng.int(3, 8);
      if (level === 1) {
        const r = kalkulatorischeKosten(wbw, nutzungsdauer, zinssatz);
        task.prompt = `Eine Maschine hat einen Wiederbeschaffungswert von ${fmt(wbw)} Euro, eine Nutzungsdauer von ${nutzungsdauer} Jahren und einen kalkulatorischen Zinssatz von ${zinssatz} Prozent. Berechne die kalkulatorische Abschreibung (linear) und die kalkulatorischen Zinsen (auf das Durchschnittskapital).`;
        task.hint = "Kalkulatorische Abschreibung = Wiederbeschaffungswert / Nutzungsdauer; kalkulatorische Zinsen = (Wiederbeschaffungswert / 2) · Zinssatz.";
        field("Kalkulatorische Abschreibung", r.kalkAfa);
        field("Kalkulatorische Zinsen", r.kalkZinsen);
      } else {
        const anschaffung = money(wbw * 0.8);
        const r = kalkulatorischeKosten(wbw, nutzungsdauer, zinssatz);
        const buchAfa = money(anschaffung / nutzungsdauer);
        task.prompt = `Anschaffungskosten ${fmt(anschaffung)} Euro, Wiederbeschaffungswert ${fmt(wbw)} Euro, Nutzungsdauer ${nutzungsdauer} Jahre. Die buchmäßige Abschreibung erfolgt linear von den Anschaffungskosten, die kalkulatorische vom Wiederbeschaffungswert. Berechne die kalkulatorische Abschreibung und die Anderskosten (Differenz zur buchmäßigen Abschreibung).`;
        task.hint = "Anderskosten entstehen, wenn die kalkulatorische Abschreibung von der buchmäßigen abweicht.";
        field("Kalkulatorische Abschreibung", r.kalkAfa);
        field("Anderskosten (Differenz)", money(r.kalkAfa - buchAfa));
      }
      break;
    }
    case "kostenarten": {
      const mek = n,
        fek = rng.int(5, 40) * 1000,
        mgk = rng.int(2, 20) * 1000,
        fgk = rng.int(2, 20) * 1000,
        vwGk = rng.int(1, 10) * 1000,
        vtGk = rng.int(1, 10) * 1000,
        sekf = rng.int(0, 5) * 1000,
        sekv = rng.int(0, 5) * 1000;
      if (level === 1) {
        const einzel = money(mek + fek),
          gemein = money(mgk + fgk + vwGk + vtGk),
          sonder = money(sekf + sekv);
        task.prompt = `Materialeinzelkosten ${fmt(mek)}, Fertigungseinzelkosten ${fmt(fek)}, Materialgemeinkosten ${fmt(mgk)}, Fertigungsgemeinkosten ${fmt(fgk)}, Verwaltungsgemeinkosten ${fmt(vwGk)}, Vertriebsgemeinkosten ${fmt(vtGk)}, Sondereinzelkosten der Fertigung ${fmt(sekf)}, Sondereinzelkosten des Vertriebs ${fmt(sekv)} Euro. Berechne die Summe der Einzelkosten, der Gemeinkosten und der Sondereinzelkosten.`;
        task.hint = "Einzelkosten sind dem Kostenträger direkt zurechenbar; Gemeinkosten nur mittelbar; Sondereinzelkosten sind gesondert zurechenbar.";
        field("Einzelkosten", einzel);
        field("Gemeinkosten", gemein);
        field("Sondereinzelkosten", sonder);
      } else {
        const herstell = money(mek + mgk + fek + fgk + sekf);
        const selbst = money(herstell + vwGk + vtGk + sekv);
        task.prompt = `Materialeinzelkosten ${fmt(mek)} plus Materialgemeinkosten ${fmt(mgk)}, Fertigungseinzelkosten ${fmt(fek)} plus Fertigungsgemeinkosten ${fmt(fgk)}, Sondereinzelkosten der Fertigung ${fmt(sekf)}; dazu Verwaltungsgemeinkosten ${fmt(vwGk)}, Vertriebsgemeinkosten ${fmt(vtGk)} und Sondereinzelkosten des Vertriebs ${fmt(sekv)} Euro. Berechne die Herstellkosten und die Selbstkosten.`;
        task.hint = "Herstellkosten = Material- und Fertigungskosten plus Sondereinzelkosten der Fertigung; Selbstkosten = Herstellkosten + Verwaltung + Vertrieb + Sondereinzelkosten des Vertriebs.";
        field("Herstellkosten", herstell);
        field("Selbstkosten", selbst);
      }
      break;
    }
    case "bab": {
      const mgk = rng.int(2, 20) * 10000,
        mek = rng.int(5, 40) * 10000,
        fgk = rng.int(2, 20) * 10000,
        fek = rng.int(5, 40) * 10000;
      if (level === 1) {
        const mgkSatz = zuschlagssatz(mgk, mek),
          fgkSatz = zuschlagssatz(fgk, fek);
        task.prompt = `Im Betriebsabrechnungsbogen betragen die Materialgemeinkosten ${fmt(mgk)} Euro bei Materialeinzelkosten von ${fmt(mek)} Euro, die Fertigungsgemeinkosten ${fmt(fgk)} Euro bei Fertigungseinzelkosten von ${fmt(fek)} Euro. Berechne beide Gemeinkostenzuschlagssätze.`;
        task.hint = "Zuschlagssatz = Gemeinkosten / Bezugsgröße · 100.";
        field("Materialgemeinkostenzuschlag", mgkSatz, "%");
        field("Fertigungsgemeinkostenzuschlag", fgkSatz, "%");
      } else {
        const gesamt = rng.int(5, 30) * 10000;
        const schluessel = [rng.int(1, 5), rng.int(1, 5), rng.int(1, 5)];
        const summe = schluessel.reduce((s, x) => s + x, 0);
        const anteile = schluessel.map((s) => money((gesamt * s) / summe));
        task.prompt = `Ein Gemeinkostenbetrag von ${fmt(gesamt)} Euro wird nach dem Schlüssel ${schluessel.join(" : ")} auf drei Kostenstellen verteilt. Berechne den Anteil jeder Kostenstelle.`;
        task.hint = "Je Kostenstelle: Gesamtbetrag · eigener Schlüsselanteil / Summe der Schlüssel.";
        field("Anteil Kostenstelle 1", anteile[0]);
        field("Anteil Kostenstelle 2", anteile[1]);
        field("Anteil Kostenstelle 3", anteile[2]);
      }
      break;
    }
    case "maschine": {
      const laufstunden = rng.int(5, 20) * 100;
      if (level === 1) {
        const kosten = [
          rng.int(2, 10) * 1000,
          rng.int(1, 5) * 1000,
          rng.int(1, 5) * 1000,
          rng.int(1, 5) * 1000,
          rng.int(1, 5) * 1000,
          rng.int(0, 3) * 1000,
        ];
        const summe = money(kosten.reduce((s, k) => s + k, 0));
        const satz = maschinenstundensatz(kosten, laufstunden);
        task.prompt = `Die jährlichen Maschinenkosten betragen: kalkulatorische Abschreibung ${fmt(kosten[0])}, kalkulatorische Zinsen ${fmt(kosten[1])}, Raumkosten ${fmt(kosten[2])}, Energiekosten ${fmt(kosten[3])}, Instandhaltung ${fmt(kosten[4])}, sonstige fixe Kosten ${fmt(kosten[5])} Euro. Die Maschine läuft ${laufstunden} Stunden im Jahr. Berechne die Maschinenkosten je Jahr und den Maschinenstundensatz.`;
        task.hint = "Maschinenstundensatz = Summe der Maschinenkosten / Maschinenlaufstunden.";
        field("Maschinenkosten je Jahr", summe);
        field("Maschinenstundensatz", satz);
      } else {
        const wbw = n * 10,
          nd = rng.int(3, 10),
          zins = rng.int(3, 8);
        const kalk = kalkulatorischeKosten(wbw, nd, zins);
        const weitere = [rng.int(1, 5) * 1000, rng.int(1, 5) * 1000, rng.int(1, 5) * 1000];
        const kosten = [kalk.kalkAfa, kalk.kalkZinsen, ...weitere];
        const satz = maschinenstundensatz(kosten, laufstunden);
        task.prompt = `Wiederbeschaffungswert ${fmt(wbw)} Euro, Nutzungsdauer ${nd} Jahre, kalkulatorischer Zinssatz ${zins} Prozent. Dazu Raumkosten ${fmt(weitere[0])}, Energiekosten ${fmt(weitere[1])}, Instandhaltung ${fmt(weitere[2])} Euro. Laufzeit ${laufstunden} Stunden. Berechne die kalkulatorische Abschreibung, die kalkulatorischen Zinsen und den Maschinenstundensatz.`;
        task.hint = "Kalkulatorische Abschreibung und Zinsen berechnen, mit den übrigen Kosten summieren und durch die Laufstunden teilen.";
        field("Kalkulatorische Abschreibung", kalk.kalkAfa);
        field("Kalkulatorische Zinsen", kalk.kalkZinsen);
        field("Maschinenstundensatz", satz);
      }
      break;
    }
    case "abweichung": {
      const soll = rng.int(5, 40) * 10000,
        ist = soll + rng.int(-5, 8) * 10000;
      if (level === 1) {
        const r = kostenabweichung(ist, soll);
        task.prompt = `Die mit Vorkalkulationssätzen verrechneten Gemeinkosten betragen ${fmt(soll)} Euro, tatsächlich sind ${fmt(ist)} Euro angefallen. Berechne die Abweichung (Ist minus Soll) in Euro und in Prozent.`;
        task.hint = "Abweichung = Ist − Soll; Prozent = Abweichung / Soll · 100.";
        field("Abweichung", r.abweichung);
        field("Abweichung in Prozent", r.prozent, "%");
      } else {
        const satz = rng.int(10, 60),
          basis = rng.int(5, 40) * 10000;
        const verrechnet = money((basis * satz) / 100);
        const r = kostenabweichung(ist, verrechnet);
        task.prompt = `Ein Gemeinkostenzuschlagssatz von ${satz} Prozent wird auf eine Bezugsgröße von ${fmt(basis)} Euro angewandt. Tatsächlich fallen ${fmt(ist)} Euro Gemeinkosten an. Berechne die verrechneten Sollgemeinkosten und die Abweichung (Ist minus Soll).`;
        task.hint = "Sollgemeinkosten = Bezugsgröße · Zuschlagssatz; dann Ist − Soll.";
        field("Sollgemeinkosten", verrechnet);
        field("Abweichung", r.abweichung);
      }
      break;
    }
    case "ker": {
      const umsatz = rng.int(80, 200) * 10000,
        bestand = rng.int(-5, 8) * 10000,
        kosten = rng.int(40, 90) * 10000;
      if (level === 1) {
        const r = kurzfristigeErfolgsrechnung({ umsatzerloese: umsatz, bestandsveraenderung: bestand, gesamtkosten: kosten });
        task.prompt = `Umsatzerlöse ${fmt(umsatz)} Euro, Bestandsveränderung an fertigen Erzeugnissen ${fmt(bestand)} Euro, Gesamtkosten ${fmt(kosten)} Euro. Berechne die Gesamtleistung und das Betriebsergebnis der kurzfristigen Erfolgsrechnung.`;
        task.hint = "Gesamtleistung = Umsatzerlöse + Bestandsveränderung; Betriebsergebnis = Gesamtleistung − Gesamtkosten.";
        field("Gesamtleistung", r.gesamtleistung);
        field("Betriebsergebnis", r.betriebsergebnis);
      } else {
        const normal = rng.int(40, 90) * 10000,
          istKosten = normal + rng.int(-4, 6) * 10000;
        const leistung = money(umsatz + bestand);
        const vor = money(leistung - normal),
          tats = money(leistung - istKosten);
        task.prompt = `Gesamtleistung ${fmt(leistung)} Euro. Die Kostenträgerzeitrechnung rechnet einmal mit Normalkosten von ${fmt(normal)} Euro (vorkalkuliert) und einmal mit Istkosten von ${fmt(istKosten)} Euro (tatsächlich). Berechne beide Betriebsergebnisse und die Differenz (tatsächlich minus vorkalkuliert).`;
        task.hint = "Betriebsergebnis = Gesamtleistung − Kosten; einmal mit Normal-, einmal mit Istkosten.";
        field("Betriebsergebnis vorkalkuliert", vor);
        field("Betriebsergebnis tatsächlich", tats);
        field("Differenz", money(tats - vor));
      }
      break;
    }
    case "kalkulation": {
      const mek = rng.int(5, 40) * 100,
        fek = rng.int(5, 30) * 100,
        mgkSatz = rng.int(10, 40),
        fgkSatz = rng.int(20, 80),
        vwGkSatz = rng.int(5, 20),
        vtGkSatz = rng.int(5, 15),
        sekf = rng.int(0, 5) * 100,
        sekv = rng.int(0, 5) * 100,
        gewinnSatz = rng.int(10, 30),
        skontoSatz = rng.int(1, 3),
        rabattSatz = rng.int(5, 15);
      const k = { mek, mgkSatz, fek, fgkSatz, sekf, vwGkSatz, vtGkSatz, sekv, gewinnSatz, skontoSatz, rabattSatz };
      if (level === 1) {
        const r = vorwaertsKalkulation(k);
        task.prompt = `Kalkuliere den Angebotspreis je Stück (Vorwärtskalkulation): Materialeinzelkosten ${fmt(mek)}, Materialgemeinkostenzuschlag ${mgkSatz} Prozent, Fertigungseinzelkosten ${fmt(fek)}, Fertigungsgemeinkostenzuschlag ${fgkSatz} Prozent, Sondereinzelkosten der Fertigung ${fmt(sekf)}, Verwaltungsgemeinkostenzuschlag ${vwGkSatz} Prozent, Vertriebsgemeinkostenzuschlag ${vtGkSatz} Prozent, Sondereinzelkosten des Vertriebs ${fmt(sekv)}, Gewinnzuschlag ${gewinnSatz} Prozent, Kundenskonto ${skontoSatz} Prozent, Kundenrabatt ${rabattSatz} Prozent. Berechne die Selbstkosten und den Listenverkaufspreis.`;
        task.hint = "Material- und Fertigungskosten plus Sondereinzelkosten der Fertigung = Herstellkosten; plus Verwaltung, Vertrieb, Sondereinzelkosten des Vertriebs = Selbstkosten; plus Gewinn = Barverkaufspreis; Skonto und Rabatt sind im Hundert.";
        field("Selbstkosten", r.selbstkosten);
        field("Listenverkaufspreis", r.listenverkaufspreis);
      } else {
        const vor = vorwaertsKalkulation(k);
        const liste = vor.listenverkaufspreis;
        const ohneMek = { mgkSatz, fek, fgkSatz, sekf, vwGkSatz, vtGkSatz, sekv, gewinnSatz, skontoSatz, rabattSatz };
        const r = rueckwaertsKalkulation(liste, ohneMek);
        task.prompt = `Der Listenverkaufspreis eines Erzeugnisses beträgt ${fmt(liste)} Euro. Materialgemeinkostenzuschlag ${mgkSatz} Prozent, Fertigungseinzelkosten ${fmt(fek)}, Fertigungsgemeinkostenzuschlag ${fgkSatz} Prozent, Sondereinzelkosten der Fertigung ${fmt(sekf)}, Verwaltungsgemeinkostenzuschlag ${vwGkSatz} Prozent, Vertriebsgemeinkostenzuschlag ${vtGkSatz} Prozent, Sondereinzelkosten des Vertriebs ${fmt(sekv)}, Gewinnzuschlag ${gewinnSatz} Prozent, Kundenskonto ${skontoSatz} Prozent, Kundenrabatt ${rabattSatz} Prozent. Berechne die Materialeinzelkosten (Rückwärtskalkulation).`;
        task.hint = "Vom Listenpreis Rabatt und Skonto im Hundert zurückrechnen, dann Gewinn, Verwaltung, Vertrieb und Fertigung abziehen und durch den Materialgemeinkostenzuschlag teilen.";
        field("Materialeinzelkosten", r.materialeinzelkosten);
      }
      break;
    }
    case "opportunitaet": {
      const vorteile = [rng.int(20, 90), rng.int(20, 90), rng.int(20, 90)];
      const gewaehlt = rng.int(0, 2);
      if (level === 1) {
        const opp = opportunitaetskosten(vorteile, gewaehlt);
        task.prompt = `Du kannst eine knappe Ressource für eine von drei Alternativen nutzen. Der jeweilige Vorteil (in Euro): A ${vorteile[0]}, B ${vorteile[1]}, C ${vorteile[2]}. Du wählst Alternative ${"ABC"[gewaehlt]}. Berechne die Opportunitätskosten dieser Wahl.`;
        task.hint = "Opportunitätskosten = der beste entgangene Vorteil der nicht gewählten Alternativen.";
        field("Opportunitätskosten", opp);
      } else {
        const kosten = [rng.int(5, 40), rng.int(5, 40), rng.int(5, 40)];
        const netto = vorteile.map((v, i) => money(v - kosten[i]));
        const opp = opportunitaetskosten(netto, gewaehlt);
        task.prompt = `Drei Alternativen mit Vorteil und Kosten (in Euro): A Vorteil ${vorteile[0]}, Kosten ${kosten[0]}; B Vorteil ${vorteile[1]}, Kosten ${kosten[1]}; C Vorteil ${vorteile[2]}, Kosten ${kosten[2]}. Du wählst ${"ABC"[gewaehlt]}. Berechne den Nettovorteil deiner Wahl und die Opportunitätskosten (besten entgangenen Nettovorteil).`;
        task.hint = "Nettovorteil = Vorteil − Kosten; Opportunitätskosten = bester Nettovorteil der anderen Alternativen.";
        field("Nettovorteil der Wahl", netto[gewaehlt]);
        field("Opportunitätskosten", opp);
      }
      break;
    }
    case "nachfrage": {
      const mengePct = rng.int(-20, 20),
        preisPct = rng.int(1, 15) * (rng.int(0, 1) === 0 ? 1 : -1);
      if (level === 1) {
        const e = elastizitaet(mengePct, preisPct);
        task.prompt = `Der Preis eines Gutes ändert sich um ${pct(preisPct)} Prozent, die nachgefragte Menge ändert sich um ${pct(mengePct)} Prozent. Berechne die Preiselastizität der Nachfrage.`;
        task.hint = "Preiselastizität = Prozentänderung der Menge / Prozentänderung des Preises.";
        field("Preiselastizität", e, "Koeffizient");
      } else {
        const einkommenPct = rng.int(1, 20);
        const mengePct2 = rng.int(-15, 25);
        const e = elastizitaet(mengePct2, einkommenPct);
        task.prompt = `Das Einkommen der Haushalte steigt um ${pct(einkommenPct)} Prozent, die nachgefragte Menge eines Gutes ändert sich um ${pct(mengePct2)} Prozent. Berechne die Einkommenselastizität.`;
        task.hint = "Einkommenselastizität = Prozentänderung der Menge / Prozentänderung des Einkommens; positiv = superior, negativ = inferior.";
        field("Einkommenselastizität", e, "Koeffizient");
      }
      break;
    }
    case "angebot": {
      const mengePct = rng.int(1, 30),
        preisPct = rng.int(1, 15);
      if (level === 1) {
        const e = elastizitaet(mengePct, preisPct);
        task.prompt = `Der Preis eines Gutes steigt um ${preisPct} Prozent, die angebotene Menge steigt um ${mengePct} Prozent. Berechne die Preiselastizität des Angebots.`;
        task.hint = "Angebotselastizität = Prozentänderung der Menge / Prozentänderung des Preises.";
        field("Angebotselastizität", e, "Koeffizient");
      } else {
        const mengeB = rng.int(1, 30);
        const eA = elastizitaet(mengePct, preisPct),
          eB = elastizitaet(mengeB, preisPct);
        task.prompt = `Bei einer Preissteigerung von ${preisPct} Prozent bietet Gut A ${mengePct} Prozent mehr an, Gut B ${mengeB} Prozent mehr. Berechne die Angebotselastizität beider Güter.`;
        task.hint = "Je Gut die Prozentänderung der Menge durch die Prozentänderung des Preises teilen.";
        field("Elastizität Gut A", eA, "Koeffizient");
        field("Elastizität Gut B", eB, "Koeffizient");
      }
      break;
    }
    case "gleichgewicht": {
      const a = rng.int(100, 200),
        b = rng.int(1, 3),
        c = rng.int(10, 40),
        d = rng.int(2, 5);
      if (level === 1) {
        const r = marktgleichgewicht(a, b, c, d);
        task.prompt = `Auf einem vollkommenen Markt gilt die Nachfrage Qd = ${a} − ${b}·P und das Angebot Qs = −${c} + ${d}·P (P in Euro, Q in Stück). Berechne den Gleichgewichtspreis und die Gleichgewichtsmenge.`;
        task.hint = "Gleichgewicht: Qd = Qs, also P* = (a + c) / (b + d); Q* = a − b·P*.";
        field("Gleichgewichtspreis", r.preis);
        field("Gleichgewichtsmenge", r.menge, "Stück");
      } else {
        const delta = rng.int(10, 50);
        const r2 = marktgleichgewicht(a + delta, b, c, d);
        task.prompt = `Nachfrage Qd = ${a} − ${b}·P, Angebot Qs = −${c} + ${d}·P. Die Nachfrage steigt dauerhaft: die neue Nachfragefunktion lautet Qd = ${a + delta} − ${b}·P. Berechne den neuen Gleichgewichtspreis und die neue Gleichgewichtsmenge.`;
        task.hint = "Mit der neuen Nachfragefunktion erneut P* = (a + c) / (b + d) und Q* = a − b·P* rechnen.";
        field("Neuer Gleichgewichtspreis", r2.preis);
        field("Neue Gleichgewichtsmenge", r2.menge, "Stück");
      }
      break;
    }
    case "rente": {
      const a = rng.int(120, 200),
        b = rng.int(1, 3),
        c = rng.int(10, 40),
        d = rng.int(2, 4);
      if (level === 1) {
        const r = renten(a, b, c, d);
        task.prompt = `Nachfrage Qd = ${a} − ${b}·P, Angebot Qs = −${c} + ${d}·P. Berechne die Konsumentenrente und die Produzentenrente im Gleichgewicht.`;
        task.hint = "Konsumentenrente = ½ · Q* · (höchster Zahlungsbereitschaftspreis − P*); Produzentenrente = ½ · Q* · (P* − niedrigster Anbieterpreis).";
        field("Konsumentenrente", r.konsumentenrente);
        field("Produzentenrente", r.produzentenrente);
      } else {
        const delta = rng.int(10, 40);
        const r1 = renten(a, b, c, d),
          r2 = renten(a + delta, b, c, d);
        const w1 = roundTo(r1.konsumentenrente + r1.produzentenrente, 2),
          w2 = roundTo(r2.konsumentenrente + r2.produzentenrente, 2);
        task.prompt = `Nachfrage Qd = ${a} − ${b}·P, Angebot Qs = −${c} + ${d}·P. Die Gesamtwohlfahrt ist die Summe aus Konsumenten- und Produzentenrente. Berechne die Gesamtwohlfahrt vor und nach einer Nachfragesteigerung auf Qd = ${a + delta} − ${b}·P.`;
        task.hint = "Je Markt die Renten berechnen und addieren.";
        field("Gesamtwohlfahrt vorher", w1);
        field("Gesamtwohlfahrt nachher", w2);
      }
      break;
    }
    case "eingriff": {
      const a = rng.int(120, 200),
        b = rng.int(1, 3),
        c = rng.int(10, 40),
        d = rng.int(2, 4);
      const eq = marktgleichgewicht(a, b, c, d);
      if (level === 1) {
        const hoechst = roundTo(eq.preis * 0.7, 2);
        const r = preisgrenze(a, b, c, d, hoechst);
        task.prompt = `Nachfrage Qd = ${a} − ${b}·P, Angebot Qs = −${c} + ${d}·P. Der Staat setzt einen Höchstpreis von ${fmt(hoechst)} Euro fest. Berechne die nachgefragte Menge, die angebotene Menge und den entstehenden Mangel.`;
        task.hint = "Mengen bei Höchstpreis in beide Funktionen einsetzen; Mangel = Nachfrage − Angebot.";
        field("Nachgefragte Menge", r.nachfrage, "Stück");
        field("Angebotene Menge", r.angebot, "Stück");
        field("Mangel", r.differenz, "Stück");
      } else {
        const mindest = roundTo(eq.preis * 1.3, 2);
        const r = preisgrenze(a, b, c, d, mindest);
        task.prompt = `Nachfrage Qd = ${a} − ${b}·P, Angebot Qs = −${c} + ${d}·P. Der Staat setzt einen Mindestpreis von ${fmt(mindest)} Euro fest. Berechne den Gleichgewichtspreis (ohne Eingriff) und den entstehenden Überschuss.`;
        task.hint = "Gleichgewichtspreis P* = (a + c) / (b + d); Überschuss = Angebot − Nachfrage beim Mindestpreis.";
        field("Gleichgewichtspreis", eq.preis);
        field("Überschuss", r.differenz, "Stück");
      }
      break;
    }
  }
  const numeric = task.fields
    .map((f) => `${f.label}: ${fmt(f.answer, f.unit === "Koeffizient" ? 3 : 2)} ${f.unit}.`)
    .join(" ");
  task.solution = `${numeric} ${task.hint}`.trim();
  return task;
}
