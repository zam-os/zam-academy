import {
  anschaffungskosten,
  bewertungHgb,
  bipRealUndWachstum,
  bipVerwendung,
  breakevenAnalyse,
  devisenmarktGleichgewicht,
  durchschnittswertVerfahren,
  einkommensquoten,
  ergebnisverwendungAG,
  fmt,
  geldschoepfung,
  kapitalerhoehungAG,
  kostenaufloesung,
  kostenvorteileRicardo,
  kritischeAuslastung,
  lineareAbschreibung,
  lorenzUndGini,
  makeOrBuy,
  mehrstufigerDB,
  money,
  nutzwert,
  preisniveauUndInflation,
  roundTo,
  statischeInvestition,
  tilgungsplanAnnuitaet,
  umverteilungEffekt,
  wechselkursWirkung,
  zusatzauftragPruefen,
} from "../wirtschaft";
import type { Exercise, Level, PracticeKind } from "../model/types";
import { BASE_PRACTICE_KINDS, makeBaseExercise, type BasePracticeKind } from "./generators-base";
import type { Rng } from "./rng";

export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  if (BASE_PRACTICE_KINDS.has(kind)) return makeBaseExercise(kind as BasePracticeKind, rng, level);
  switch (kind) {
    case "anschaffung": {
      const kaufpreis = rng.int(40, 180) * 1000;
      const rabatt = rng.int(5, 15);
      const skonto = rng.int(1, 3);
      const fracht = rng.int(15, 60) * 100;
      const montage = rng.int(20, 80) * 100;
      const r = anschaffungskosten(kaufpreis, rabatt, skonto, fracht + montage);
      if (level === 1) {
        const hint = "AK = Kaufpreis netto − Rabatt − Skonto + Anschaffungsnebenkosten (Fracht + Montage).";
        return {
          prompt: `Die Isarwerk AG kauft eine Fräsmaschine für ${fmt(kaufpreis)} Euro netto. Der Lieferant gewährt ${rabatt} Prozent Rabatt und ${skonto} Prozent Skonto. Für Fracht fallen ${fmt(fracht)} Euro netto und für die Montage ${fmt(montage)} Euro netto an. Berechne den Barpreis und die Anschaffungskosten.`,
          hint,
          fields: [
            { label: "Barpreis (netto)", answer: r.barpreis, unit: "Euro" },
            { label: "Anschaffungskosten (AK)", answer: r.ak, unit: "Euro" },
          ],
          solution: `${hint} Zieleinkaufspreis = ${fmt(r.zielpreis)} Euro, Barpreis = ${fmt(r.barpreis)} Euro, plus ${fmt(fracht + montage)} Euro Nebenkosten ergibt AK = ${fmt(r.ak)} Euro.`,
        };
      }
      const nd = rng.int(5, 10);
      const monate = rng.int(3, 10);
      const afa = lineareAbschreibung(r.ak, nd, monate);
      const hint = "AK nach § 255 Abs. 1 HGB bestimmen (ohne Umsatzsteuer), dann zeitanteilige lineare AfA = (AK / Nutzungsdauer) · (Monate / 12).";
      return {
        prompt: `Eine neue CNC-Anlage kostet ${fmt(kaufpreis)} Euro netto (zuzüglich 19 Prozent Umsatzsteuer). Es werden ${rabatt} Prozent Rabatt und ${skonto} Prozent Skonto abgezogen; Fracht (${fmt(fracht)} Euro netto) und Fundament (${fmt(montage)} Euro netto) kommen hinzu. Die Anlage wird über ${nd} Jahre linear abgeschrieben und im Anschaffungsjahr ${monate} Monate genutzt. Berechne die Anschaffungskosten und die zeitanteilige AfA im 1. Jahr.`,
        hint,
        fields: [
          { label: "Anschaffungskosten (AK)", answer: r.ak, unit: "Euro" },
          { label: "Zeitanteilige AfA (1. Jahr)", answer: afa.zeitanteiligeAfa, unit: "Euro" },
        ],
        solution: `${hint} AK = ${fmt(r.ak)} Euro; Jahres-AfA = ${fmt(afa.jahresAfa)} Euro; zeitanteilige AfA (${monate}/12) = ${fmt(afa.zeitanteiligeAfa)} Euro.`,
      };
    }

    case "bewertung": {
      if (level === 1) {
        const m1 = rng.int(10, 30) * 10;
        const p1 = rng.int(18, 30);
        const m2 = rng.int(10, 30) * 10;
        const p2 = p1 + rng.int(4, 12);
        const endMenge = Math.min(m1 + m2 - 50, rng.int(12, 25) * 10);
        const avg = (m1 * p1 + m2 * p2) / (m1 + m2);
        const markt = roundTo(avg - rng.int(1, 3), 2);
        const r = durchschnittswertVerfahren(
          [
            { menge: m1, preis: p1 },
            { menge: m2, preis: p2 },
          ],
          endMenge,
          markt,
        );
        const hint = "Gewogener Durchschnittspreis = Gesamtwert / Gesamtmenge; im Umlaufvermögen gilt das strenge Niederstwertprinzip (niedrigerer Marktpreis).";
        return {
          prompt: `Für einen Rohstoff liegen im Geschäftsjahr der Anfangsbestand (${m1} Stück zu ${fmt(p1)} Euro) und ein Zugang (${m2} Stück zu ${fmt(p2)} Euro) vor. Am Bilanzstichtag beträgt der Endbestand ${endMenge} Stück; der Marktpreis liegt bei ${fmt(markt)} Euro je Stück. Berechne den gewogenen Durchschnittspreis und den Bilanzansatz des Endbestands.`,
          hint,
          fields: [
            { label: "Gewogener Durchschnittspreis", answer: r.durchschnittspreis, unit: "Euro" },
            { label: "Bilanzansatz Endbestand", answer: r.bilanzwert, unit: "Euro" },
          ],
          solution: `${hint} Gesamtwert = ${fmt(r.gesamtWert)} Euro für ${r.gesamtMenge} Stück → Ø Preis = ${fmt(r.durchschnittspreis)} Euro. Da der Marktpreis (${fmt(markt)} Euro) niedriger ist, gilt ${endMenge} · ${fmt(markt)} = ${fmt(r.bilanzwert)} Euro.`,
        };
      }
      const ak = rng.int(60, 140) * 1000;
      const buchwert = ak - rng.int(10, 25) * 1000;
      const stichtag = ak + rng.int(5, 15) * 1000;
      const r = bewertungHgb("finanz-av", ak, buchwert, stichtag, true);
      const hint = "Wertpapiere des Anlagevermögens: Wertaufholungsgebot (§ 253 Abs. 5 HGB), Obergrenze bleiben immer die ursprünglichen Anschaffungskosten.";
      return {
        prompt: `Die Isarwerk AG hält Wertpapiere im Finanzanlagevermögen mit Anschaffungskosten von ${fmt(ak)} Euro. Nach einer dauerhaften Wertminderung im Vorjahr stehen sie mit ${fmt(buchwert)} Euro in der Bilanz. Am aktuellen Bilanzstichtag steigt der Börsenkurs auf ${fmt(stichtag)} Euro. Bestimme den neuen Bilanzansatz und die erfolgswirksame Zuschreibung.`,
        hint,
        fields: [
          { label: "Neuer Bilanzansatz", answer: r.bilanzansatz, unit: "Euro" },
          { label: "Zuschreibung (Ertrag)", answer: r.erfolgswirkung, unit: "Euro" },
        ],
        solution: `${hint} Da ${fmt(stichtag)} Euro über den AK liegt, darf höchstens bis zu den AK (${fmt(ak)} Euro) zugeschrieben werden. Zuschreibung = ${fmt(r.erfolgswirkung)} Euro.`,
      };
    }

    case "ergebnisverwendung": {
      const gk = rng.int(10, 30) * 100000;
      const jue = rng.int(20, 60) * 10000;
      const kapR = rng.int(1, 3) * 10000;
      const gesAlt = rng.int(1, 4) * 10000;
      const vorstand = rng.int(2, 5) * 10;
      const aktien = gk / 10;
      const rBase = ergebnisverwendungAG({
        jahresueberschuss: jue,
        verlustvortrag: 0,
        gewinnvortragAlt: 0,
        grundkapital: gk,
        kapitalruecklage: kapR,
        gesetzlicheRuecklageAlt: gesAlt,
        andereRuecklagenAlt: 50000,
        vorstandQuoteProzent: vorstand,
        dividendeJeAktie: 0,
        aktienAnzahl: aktien,
      });
      const maxDivJeAktie = rBase.bilanzgewinn / aktien;
      const divJeAktie =
        maxDivJeAktie >= 1
          ? Math.floor(maxDivJeAktie * 2) / 2 - 0.5
          : Math.max(0.05, Math.floor(maxDivJeAktie * 20) / 20 - 0.05);
      const r = ergebnisverwendungAG({
        jahresueberschuss: jue,
        verlustvortrag: 0,
        gewinnvortragAlt: 0,
        grundkapital: gk,
        kapitalruecklage: kapR,
        gesetzlicheRuecklageAlt: gesAlt,
        andereRuecklagenAlt: 50000,
        vorstandQuoteProzent: vorstand,
        dividendeJeAktie: divJeAktie,
        aktienAnzahl: aktien,
      });
      if (level === 1) {
        const hint = "Gesetzliche Rücklage: 5 Prozent vom JÜ (bis ges. RL + Kapital-RL = 10 Prozent des GK). Danach Vorstandsquote vom Rest in andere Gewinnrücklagen.";
        return {
          prompt: `Eine AG (Grundkapital ${fmt(gk)} Euro, Kapitalrücklage ${fmt(kapR)} Euro, gesetzliche Rücklage bisher ${fmt(gesAlt)} Euro) erzielt ${fmt(jue)} Euro Jahresüberschuss (kein Verlust- oder Gewinnvortrag). Vorstand und Aufsichtsrat stellen nach der gesetzlichen Pflichteinstellung ${vorstand} Prozent des verbleibenden Jahresüberschusses in andere Gewinnrücklagen ein. Berechne die Einstellung in die gesetzliche Rücklage und den Bilanzgewinn.`,
          hint,
          fields: [
            { label: "Einstellung gesetzliche Rücklage", answer: r.einstellungGesetzlich, unit: "Euro" },
            { label: "Bilanzgewinn", answer: r.bilanzgewinn, unit: "Euro" },
          ],
          solution: `${hint} Gesetzliche Rücklage = ${fmt(r.einstellungGesetzlich)} Euro, andere Gewinnrücklagen = ${fmt(r.einstellungAndere)} Euro, Bilanzgewinn = ${fmt(r.bilanzgewinn)} Euro.`,
        };
      }
      const hint = "Ausschüttung = Dividende je Aktie · Aktienanzahl; neuer Gewinnvortrag = Bilanzgewinn − Ausschüttung; erst die Ausschüttung senkt das Eigenkapital.";
      return {
        prompt: `Dieselbe AG-Konstellation: Grundkapital ${fmt(gk)} Euro (${fmt(aktien, 0)} Aktien), Kapitalrücklage ${fmt(kapR)} Euro, gesetzliche Rücklage ${fmt(gesAlt)} Euro, andere Gewinnrücklagen bisher 50.000,00 Euro, Jahresüberschuss ${fmt(jue)} Euro. Nach der gesetzlichen Rücklage (§ 150 AktG) fließen ${vorstand} Prozent des Rests in andere Gewinnrücklagen; die Hauptversammlung beschließt ${fmt(divJeAktie)} Euro Dividende je Aktie. Berechne den neuen Gewinnvortrag und das Eigenkapital nach vollständiger Ergebnisverwendung.`,
        hint,
        fields: [
          { label: "Neuer Gewinnvortrag", answer: r.gewinnvortragNeu, unit: "Euro" },
          { label: "Eigenkapital nach vollst. Verwendung", answer: r.ekNachVollstaendiger, unit: "Euro" },
        ],
        solution: `${hint} Bilanzgewinn = ${fmt(r.bilanzgewinn)} Euro, Ausschüttung = ${fmt(r.ausschuettung)} Euro → Gewinnvortrag neu = ${fmt(r.gewinnvortragNeu)} Euro; Eigenkapital vorher ${fmt(r.ekVorVerwendung)} Euro − ${fmt(r.ausschuettung)} Euro = ${fmt(r.ekNachVollstaendiger)} Euro.`,
      };
    }

    case "kostenaufloesung": {
      const kvTrue = rng.int(12, 45);
      const kfTrue = rng.int(20, 80) * 1000;
      const x1 = rng.int(4, 10) * 200;
      const x2 = x1 + rng.int(3, 8) * 200;
      const k1 = money(kfTrue + kvTrue * x1);
      const k2 = money(kfTrue + kvTrue * x2);
      const r = kostenaufloesung(x1, k1, x2, k2);
      if (level === 1) {
        const hint = "kv = (K₂ − K₁) / (x₂ − x₁), danach Kf = K₁ − kv · x₁.";
        return {
          prompt: `Bei einer Ausbringung von ${fmt(x1, 0)} Stück entstehen Gesamtkosten von ${fmt(k1)} Euro; bei ${fmt(x2, 0)} Stück sind es ${fmt(k2)} Euro. Zerlege die Kosten rechnerisch in variable Stückkosten (kv) und Fixkosten (Kf).`,
          hint,
          fields: [
            { label: "Variable Stückkosten (kv)", answer: r.kv, unit: "Euro" },
            { label: "Fixkosten (Kf)", answer: r.kf, unit: "Euro" },
          ],
          solution: `${hint} kv = (${fmt(k2)} − ${fmt(k1)}) / (${x2} − ${x1}) = ${fmt(r.kv)} Euro; Kf = ${fmt(k1)} − ${fmt(r.kv)} · ${x1} = ${fmt(r.kf)} Euro.`,
        };
      }
      const x3 = x2 + rng.int(2, 6) * 200;
      const k3 = money(r.kf + r.kv * x3);
      const stueckK3 = roundTo(k3 / x3, 2);
      const hint = "Zuerst kv und Kf per Differenzenquotient bestimmen, dann K(x₃) = Kf + kv · x₃ und k(x₃) = K(x₃) / x₃ berechnen.";
      return {
        prompt: `Ein Werk dokumentiert zwei Monate: ${fmt(x1, 0)} Stück bei ${fmt(k1)} Euro Gesamtkosten und ${fmt(x2, 0)} Stück bei ${fmt(k2)} Euro Gesamtkosten. Für den Folgemonat werden ${fmt(x3, 0)} Stück geplant. Berechne die geplanten Gesamtkosten und die gesamten Stückkosten bei ${fmt(x3, 0)} Stück.`,
        hint,
        fields: [
          { label: "Geplante Gesamtkosten", answer: k3, unit: "Euro" },
          { label: "Gesamte Stückkosten", answer: stueckK3, unit: "Euro" },
        ],
        solution: `${hint} kv = ${fmt(r.kv)} Euro, Kf = ${fmt(r.kf)} Euro → K(${x3}) = ${fmt(k3)} Euro; Stückkosten = ${fmt(stueckK3)} Euro.`,
      };
    }

    case "breakeven": {
      const kv = rng.int(20, 55);
      const db = rng.int(15, 40);
      const preis = kv + db;
      const bep = rng.int(8, 25) * 100;
      const kf = money(bep * db);
      const menge = bep + rng.int(2, 10) * 100;
      const r = breakevenAnalyse(preis, kv, kf, menge);
      if (level === 1) {
        const hint = "db = p − kv; Gewinnschwellenmenge x_BEP = Kf / db; Gewinnschwellenumsatz U_BEP = x_BEP · p.";
        return {
          prompt: `Ein Einproduktunternehmen verkauft ein Bauteil für ${fmt(preis)} Euro netto bei variablen Stückkosten von ${fmt(kv)} Euro und Fixkosten von ${fmt(kf)} Euro pro Monat. Berechne den Stückdeckungsbeitrag und die Gewinnschwellenmenge.`,
          hint,
          fields: [
            { label: "Stückdeckungsbeitrag (db)", answer: r.dbStueck, unit: "Euro" },
            { label: "Gewinnschwellenmenge (x_BEP)", answer: r.bepMenge, unit: "Stück" },
          ],
          solution: `${hint} db = ${fmt(preis)} − ${fmt(kv)} = ${fmt(r.dbStueck)} Euro; x_BEP = ${fmt(kf)} / ${fmt(r.dbStueck)} = ${fmt(r.bepMenge)} Stück (U_BEP = ${fmt(r.bepUmsatz)} Euro).`,
        };
      }
      const zielGewinn = rng.int(10, 40) * 1000;
      const zielMenge = roundTo((kf + zielGewinn) / db, 2);
      const hint = "Zielmenge = (Kf + Zielgewinn) / db; Sicherheitsabstand = (Istmenge − x_BEP) / Istmenge · 100.";
      return {
        prompt: `Ein Einproduktbetrieb kalkuliert mit p = ${fmt(preis)} Euro, kv = ${fmt(kv)} Euro und Kf = ${fmt(kf)} Euro. Aktuell werden ${fmt(menge, 0)} Stück abgesetzt. Berechne den prozentualen Sicherheitsabstand zur Gewinnschwelle sowie die Absatzmenge, die für einen monatlichen Zielgewinn von ${fmt(zielGewinn)} Euro nötig ist.`,
        hint,
        fields: [
          { label: "Sicherheitsabstand", answer: r.sicherheitsabstand, unit: "%" },
          { label: "Absatzmenge für Zielgewinn", answer: zielMenge, unit: "Stück" },
        ],
        solution: `${hint} x_BEP = ${fmt(r.bepMenge)} Stück → Sicherheitsabstand = ${fmt(r.sicherheitsabstand)} Prozent; Zielmenge = (${fmt(kf)} + ${fmt(zielGewinn)}) / ${fmt(db)} = ${fmt(zielMenge)} Stück.`,
      };
    }

    case "zusatzauftrag": {
      const kv = rng.int(22, 48);
      const normal = rng.int(10, 20) * 100;
      const kf = normal * rng.int(12, 24);
      const kapazitaet = normal + rng.int(5, 10) * 100;
      const zMenge = rng.int(2, 5) * 100;
      const zPreis = kv + rng.int(6, 16);
      if (level === 1) {
        const r = zusatzauftragPruefen(kv, kf, normal, kapazitaet, zMenge, zPreis, 0);
        const hint = "Ohne Zusatzfixkosten gilt PUG_kurz = kv; Erfolgsänderung = (Angebotspreis − kv) · Zusatzmenge.";
        return {
          prompt: `Die Isarwerk AG fertigt regulär ${fmt(normal, 0)} Stück bei einer Kapazität von ${fmt(kapazitaet, 0)} Stück (kv = ${fmt(kv)} Euro, Kf = ${fmt(kf)} Euro). Ein neuer Kunde fragt einen einmaligen Zusatzauftrag über ${fmt(zMenge, 0)} Stück zu ${fmt(zPreis)} Euro je Stück an (keine Zusatzfixkosten). Berechne die kurzfristige Preisuntergrenze und die Erfolgsänderung bei Annahme.`,
          hint,
          fields: [
            { label: "Kurzfristige Preisuntergrenze", answer: r.kurzfristigePug, unit: "Euro" },
            { label: "Erfolgsänderung", answer: r.ergebnisAenderung, unit: "Euro" },
          ],
          solution: `${hint} Freie Kapazität (${r.freieKapazitaet} Stück) reicht aus. PUG_kurz = ${fmt(r.kurzfristigePug)} Euro; zusätzlicher Deckungsbeitrag = (${fmt(zPreis)} − ${fmt(kv)}) · ${zMenge} = ${fmt(r.ergebnisAenderung)} Euro.`,
        };
      }
      const zFix = rng.int(10, 30) * 100;
      const r = zusatzauftragPruefen(kv, kf, normal, kapazitaet, zMenge, zPreis, zFix);
      const hint = "Mit Zusatzfixkosten: PUG_kurz = kv + Kf_zusatz / Zusatzmenge; PUG_lang (regulär) = kv + Kf / Normalmenge; ΔG = (Preis − kv) · Menge − Kf_zusatz.";
      return {
        prompt: `Ein Werk mit ${fmt(normal, 0)} Stück Normalauslastung (Kapazität ${fmt(kapazitaet, 0)} Stück, kv = ${fmt(kv)} Euro, Kf = ${fmt(kf)} Euro) erhält ein Zusatzangebot über ${fmt(zMenge, 0)} Stück zu ${fmt(zPreis)} Euro je Stück. Dafür fallen einmalige Umrüst-Fixkosten von ${fmt(zFix)} Euro an. Berechne die kurzfristige Preisuntergrenze des Zusatzauftrags und die konkrete Ergebnisänderung.`,
        hint,
        fields: [
          { label: "Kurzfristige PUG (mit Umrüstung)", answer: r.kurzfristigePug, unit: "Euro" },
          { label: "Ergebnisänderung", answer: r.ergebnisAenderung, unit: "Euro" },
        ],
        solution: `${hint} PUG_kurz = ${fmt(kv)} + ${fmt(zFix)} / ${zMenge} = ${fmt(r.kurzfristigePug)} Euro; Ergebnisänderung = ${fmt(r.ergebnisAenderung)} Euro (langfristige PUG = ${fmt(r.langfristigePug)} Euro).`,
      };
    }

    case "makeorbuy": {
      const kv = rng.int(16, 36);
      const diff = rng.int(8, 20);
      const fremd = kv + diff;
      const krit = rng.int(10, 30) * 100;
      const kf = money(krit * diff);
      const bedarf = krit + (level === 1 ? rng.int(2, 8) * 100 : -rng.int(2, 6) * 100);
      const r = makeOrBuy(kf, kv, fremd, bedarf);
      if (level === 1) {
        const hint = "Kritische Menge x_krit = Kf_Eigen / (p_Fremd − kv_Eigen); Gesamtkosten Eigen = Kf + kv · Bedarf.";
        return {
          prompt: `Ein Gehäuse kann für ${fmt(fremd)} Euro je Stück zugekauft werden. Bei Eigenfertigung fallen ${fmt(kf)} Euro Fixkosten pro Jahr und ${fmt(kv)} Euro variable Stückkosten an. Berechne die kritische Menge und die Gesamtkosten der Eigenfertigung bei einem Jahresbedarf von ${fmt(bedarf, 0)} Stück.`,
          hint,
          fields: [
            { label: "Kritische Menge (x_krit)", answer: r.kritischeMenge, unit: "Stück" },
            { label: "Gesamtkosten Eigenfertigung", answer: r.kostenEigen, unit: "Euro" },
          ],
          solution: `${hint} x_krit = ${fmt(kf)} / (${fmt(fremd)} − ${fmt(kv)}) = ${fmt(r.kritischeMenge)} Stück; K_Eigen(${bedarf}) = ${fmt(r.kostenEigen)} Euro (günstiger als Fremdbezug ${fmt(r.kostenFremd)} Euro).`,
        };
      }
      const ersparnisFremd = money(r.kostenEigen - r.kostenFremd);
      const hint = "Vergleiche K_Eigen = Kf + kv · x und K_Fremd = p_Fremd · x; bei Bedarf unter x_krit ist Fremdbezug günstiger.";
      return {
        prompt: `Für eine Baugruppe gilt: Fremdbezug ${fmt(fremd)} Euro/Stück, Eigenfertigung ${fmt(kf)} Euro Fixkosten/Jahr plus ${fmt(kv)} Euro/Stück. Der Jahresbedarf sinkt auf ${fmt(bedarf, 0)} Stück. Berechne die kritische Menge und den Kostenvorteil des Fremdbezugs (in Euro) gegenüber der Eigenfertigung.`,
        hint,
        fields: [
          { label: "Kritische Menge (x_krit)", answer: r.kritischeMenge, unit: "Stück" },
          { label: "Kostenvorteil Fremdbezug", answer: ersparnisFremd, unit: "Euro" },
        ],
        solution: `${hint} x_krit = ${fmt(r.kritischeMenge)} Stück. Da ${bedarf} < ${fmt(r.kritischeMenge, 0)}, spart der Fremdbezug ${fmt(r.kostenEigen)} − ${fmt(r.kostenFremd)} = ${fmt(ersparnisFremd)} Euro.`,
      };
    }

    case "nutzwert": {
      const g1 = rng.int(3, 5) * 10;
      const g2 = rng.int(2, 4) * 10;
      const g3 = 100 - g1 - g2;
      const a = [rng.int(5, 9), rng.int(5, 9), rng.int(4, 9)];
      const b = [rng.int(4, 9), rng.int(5, 9), rng.int(5, 9)];
      const nwA = nutzwert(a, [g1, g2, g3]);
      const nwB = nutzwert(b, [g1, g2, g3]);
      if (level === 1) {
        const hint = "Nutzwert = Summe aus (Punktzahl · Gewicht in Prozent / 100).";
        return {
          prompt: `Für eine Make-or-Buy-Entscheidung gelten die Gewichte Kosten ${g1} Prozent, Qualität/Lieferbereitschaft ${g2} Prozent und ESG-Kriterien ${g3} Prozent. Eigenfertigung (A) erhält die Punkte ${a[0]} / ${a[1]} / ${a[2]}; Fremdbezug (B) erhält ${b[0]} / ${b[1]} / ${b[2]}. Berechne beide Gesamtnutzwerte.`,
          hint,
          fields: [
            { label: "Nutzwert Eigenfertigung (A)", answer: nwA, unit: "Punkte" },
            { label: "Nutzwert Fremdbezug (B)", answer: nwB, unit: "Punkte" },
          ],
          solution: `${hint} A = ${fmt(nwA)} Punkte; B = ${fmt(nwB)} Punkte.`,
        };
      }
      const diff = roundTo(Math.abs(nwA - nwB), 2);
      const a3Neu = Math.min(10, a[2] + 2);
      const nwANeu = nutzwert([a[0], a[1], a3Neu], [g1, g2, g3]);
      const hint = "Erst beide Ausgangs-Nutzwerte berechnen, dann den neuen Nutzwert von A nach der ESG-Verbesserung.";
      return {
        prompt: `Scoring-Modell mit Gewichten Kosten ${g1} Prozent, Qualität ${g2} Prozent, ESG ${g3} Prozent: Eigenfertigung (A) erreicht ${a[0]} / ${a[1]} / ${a[2]} Punkte, Fremdbezug (B) erreicht ${b[0]} / ${b[1]} / ${b[2]} Punkte. Berechne den Punkteabstand |Nutzwert A − Nutzwert B| sowie den neuen Nutzwert von A, wenn A durch Ökostrom im Kriterium ESG auf ${a3Neu} Punkte steigt.`,
        hint,
        fields: [
          { label: "Abstand |A − B| vorher", answer: diff, unit: "Punkte" },
          { label: "Neuer Nutzwert A", answer: nwANeu, unit: "Punkte" },
        ],
        solution: `${hint} Vorher A = ${fmt(nwA)}, B = ${fmt(nwB)} (Abstand ${fmt(diff)}); nach ESG-Verbesserung steigt A auf ${fmt(nwANeu)} Punkte.`,
      };
    }

    case "mehrstufigdb": {
      const m1 = rng.int(6, 14) * 100;
      const p1 = rng.int(60, 95);
      const kv1 = p1 - rng.int(20, 35);
      const db1A = m1 * (p1 - kv1);
      const f1 = Math.min(rng.int(8, 16) * 1000, Math.max(2000, db1A - 4000));
      const m2 = rng.int(4, 10) * 100;
      const p2 = rng.int(45, 70);
      const kv2 = p2 - rng.int(10, 20);
      const f2 = level === 1 ? rng.int(5, 9) * 1000 : m2 * (p2 - kv2) + rng.int(2, 6) * 1000;
      const bereich = rng.int(4, 9) * 1000;
      const unternehmen = rng.int(6, 12) * 1000;
      const r = mehrstufigerDB(
        [
          { name: "A", menge: m1, preis: p1, kv: kv1, erzFix: f1 },
          { name: "B", menge: m2, preis: p2, kv: kv2, erzFix: f2 },
        ],
        bereich,
        unternehmen,
      );
      if (level === 1) {
        const hint = "DB I = (p − kv) · x; DB II = DB I − Erzeugnisfixkosten; Betriebsergebnis = Σ DB II − Bereichsfixkosten − Unternehmensfixkosten.";
        return {
          prompt: `Produkt A: ${m1} Stück, Preis ${fmt(p1)} Euro, kv ${fmt(kv1)} Euro, Erzeugnisfixkosten ${fmt(f1)} Euro. Produkt B: ${m2} Stück, Preis ${fmt(p2)} Euro, kv ${fmt(kv2)} Euro, Erzeugnisfixkosten ${fmt(f2)} Euro. Bereichsfixkosten betragen ${fmt(bereich)} Euro, Unternehmensfixkosten ${fmt(unternehmen)} Euro. Berechne die Summe DB II und das Betriebsergebnis.`,
          hint,
          fields: [
            { label: "Summe DB II", answer: r.summeDb2, unit: "Euro" },
            { label: "Betriebsergebnis", answer: r.betriebsergebnis, unit: "Euro" },
          ],
          solution: `${hint} DB II (A) = ${fmt(r.zeilen[0].db2)} Euro, DB II (B) = ${fmt(r.zeilen[1].db2)} Euro → Σ DB II = ${fmt(r.summeDb2)} Euro; DB III = ${fmt(r.db3)} Euro; Betriebsergebnis = ${fmt(r.betriebsergebnis)} Euro.`,
        };
      }
      const beOhneB = money(r.zeilen[0].db2 - bereich - unternehmen);
      const hint = "Bei Einstellung von Produkt B entfallen Umsatz, variable Kosten und Erzeugnisfixkosten von B; Bereichs- und Unternehmensfixkosten bleiben bestehen.";
      return {
        prompt: `Produkt A erzielt bei ${m1} Stück (p = ${fmt(p1)} Euro, kv = ${fmt(kv1)} Euro) und ${fmt(f1)} Euro Erzeugnisfixkosten einen klaren Überschuss. Produkt B (${m2} Stück, p = ${fmt(p2)} Euro, kv = ${fmt(kv2)} Euro) trägt ${fmt(f2)} Euro Erzeugnisfixkosten. Bereichsfixkosten = ${fmt(bereich)} Euro, Unternehmensfixkosten = ${fmt(unternehmen)} Euro. Berechne DB II von Produkt B und das neue Betriebsergebnis, wenn Produkt B sofort eingestellt wird.`,
        hint,
        fields: [
          { label: "DB II von Produkt B", answer: r.zeilen[1].db2, unit: "Euro" },
          { label: "Betriebsergebnis ohne Produkt B", answer: beOhneB, unit: "Euro" },
        ],
        solution: `${hint} DB II (B) = ${fmt(r.zeilen[1].db2)} Euro (negativ!). Ohne B steigt das Betriebsergebnis von ${fmt(r.betriebsergebnis)} Euro auf ${fmt(beOhneB)} Euro.`,
      };
    }

    case "investition": {
      const a0 = rng.int(8, 20) * 10000;
      const rest = rng.int(1, 3) * 10000;
      const nd = rng.int(4, 8);
      const zins = rng.int(4, 8);
      const fix = rng.int(4, 12) * 1000;
      const kv = rng.int(10, 22);
      const menge = rng.int(15, 35) * 100;
      const preis = kv + rng.int(22, 40);
      const r = statischeInvestition({
        anschaffung: a0,
        restwert: rest,
        nutzungsdauer: nd,
        zinssatz: zins,
        sonstigeFix: fix,
        kvStueck: kv,
        menge,
        stueckpreis: preis,
      });
      if (level === 1) {
        const hint = "AfA = (A₀ − R) / n; kalk. Zinsen = ((A₀ + R) / 2) · i; Gesamtkosten = AfA + Zinsen + sonstige Fixkosten + kv · Menge.";
        return {
          prompt: `Eine neue Produktionsanlage kostet ${fmt(a0)} Euro (Restwert ${fmt(rest)} Euro, Nutzungsdauer ${nd} Jahre, kalkulatorischer Zinssatz ${zins} Prozent). Sonstige Fixkosten liegen bei ${fmt(fix)} Euro/Jahr, variable Kosten bei ${fmt(kv)} Euro/Stück. Bei ${fmt(menge, 0)} Stück/Jahr und einem Verkaufspreis von ${fmt(preis)} Euro: Berechne die Jahresgesamtkosten und den Jahresgewinn.`,
          hint,
          fields: [
            { label: "Gesamtkosten pro Jahr", answer: r.gesamtkosten, unit: "Euro" },
            { label: "Jahresgewinn", answer: r.gewinn, unit: "Euro" },
          ],
          solution: `${hint} AfA = ${fmt(r.afa)} Euro, Zinsen = ${fmt(r.zinsen)} Euro → Gesamtkosten = ${fmt(r.gesamtkosten)} Euro; Erlöse = ${fmt(r.erloese)} Euro → Gewinn = ${fmt(r.gewinn)} Euro.`,
        };
      }
      const hint = "Rentabilität (vor Zinsen) = (Gewinn + kalk. Zinsen) / Ø Kapital · 100; Amortisationsdauer = (A₀ − R) / (Gewinn + AfA).";
      return {
        prompt: `Investitionsprüfung: Anschaffungskosten ${fmt(a0)} Euro, Restwert ${fmt(rest)} Euro, Nutzungsdauer ${nd} Jahre, Zinssatz ${zins} Prozent, sonstige Fixkosten ${fmt(fix)} Euro/Jahr, kv = ${fmt(kv)} Euro/Stück, Auslastung ${fmt(menge, 0)} Stück/Jahr, Preis ${fmt(preis)} Euro/Stück. Berechne die Rentabilität (Gesamtkapitalrentabilität vor Zinsen in Prozent) und die Amortisationsdauer in Jahren.`,
        hint,
        fields: [
          { label: "Rentabilität (vor Zinsen)", answer: r.rentabilitaet, unit: "%" },
          { label: "Amortisationsdauer", answer: r.amortisation, unit: "Jahre" },
        ],
        solution: `${hint} Ø Kapital = ${fmt(r.durchschnittKapital)} Euro, Gewinn = ${fmt(r.gewinn)} Euro, Zinsen = ${fmt(r.zinsen)} Euro, AfA = ${fmt(r.afa)} Euro → Rentabilität = ${fmt(r.rentabilitaet)} Prozent, Amortisation = ${fmt(r.amortisation)} Jahre.`,
      };
    }

    case "kritischemenge": {
      const kvB = rng.int(8, 16);
      const diffKv = rng.int(4, 10);
      const kvA = kvB + diffKv;
      const fixA = rng.int(20, 40) * 1000;
      const krit = rng.int(15, 45) * 100;
      const fixB = money(fixA + krit * diffKv);
      const xKrit = kritischeAuslastung(fixA, kvA, fixB, kvB);
      if (level === 1) {
        const hint = "Kritische Auslastungsmenge x_krit = (Kf_B − Kf_A) / (kv_A − kv_B).";
        return {
          prompt: `Anlage A verursacht ${fmt(fixA)} Euro Fixkosten/Jahr und ${fmt(kvA)} Euro variable Stückkosten. Anlage B verursacht ${fmt(fixB)} Euro Fixkosten/Jahr und ${fmt(kvB)} Euro variable Stückkosten. Berechne die kritische Auslastungsmenge und die gemeinsamen Jahresgesamtkosten an diesem Schnittpunkt.`,
          hint,
          fields: [
            { label: "Kritische Auslastungsmenge", answer: xKrit, unit: "Stück" },
            { label: "Jahreskosten am Schnittpunkt", answer: money(fixA + kvA * xKrit), unit: "Euro" },
          ],
          solution: `${hint} x_krit = (${fmt(fixB)} − ${fmt(fixA)}) / (${kvA} − ${kvB}) = ${fmt(xKrit)} Stück; Jahreskosten = ${fmt(money(fixA + kvA * xKrit))} Euro.`,
        };
      }
      const planMenge = krit + rng.int(5, 15) * 100;
      const kA = money(fixA + kvA * planMenge);
      const kB = money(fixB + kvB * planMenge);
      const vorteilB = money(kA - kB);
      const hint = "x_krit bestimmen und bei Planmenge x > x_krit die Differenz K_A(x) − K_B(x) berechnen.";
      return {
        prompt: `Zwei Anlagen stehen zur Wahl: Anlage A (Kf = ${fmt(fixA)} Euro, kv = ${fmt(kvA)} Euro) und Anlage B (Kf = ${fmt(fixB)} Euro, kv = ${fmt(kvB)} Euro). Die geplante Jahresauslastung beträgt ${fmt(planMenge, 0)} Stück. Berechne die kritische Auslastungsmenge und den jährlichen Kostenvorteil von Anlage B bei der Planmenge.`,
        hint,
        fields: [
          { label: "Kritische Auslastungsmenge", answer: xKrit, unit: "Stück" },
          { label: "Kostenvorteil Anlage B", answer: vorteilB, unit: "Euro" },
        ],
        solution: `${hint} x_krit = ${fmt(xKrit)} Stück. Bei ${planMenge} Stück: K_A = ${fmt(kA)} Euro, K_B = ${fmt(kB)} Euro → Anlage B spart ${fmt(vorteilB)} Euro/Jahr.`,
      };
    }

    case "finanzierung": {
      if (level === 1) {
        const kredit = rng.int(8, 25) * 10000;
        const zins = rng.int(4, 7);
        const ann = money(kredit * (zins / 100) + rng.int(12, 25) * 1000);
        const plan = tilgungsplanAnnuitaet(kredit, zins, ann, 2);
        const hint = "Zinsen = Restschuld · Zinssatz; Tilgung = Annuität − Zinsen; neue Restschuld = alte Restschuld − Tilgung.";
        return {
          prompt: `Die Isarwerk AG nimmt ein Annuitätendarlehen über ${fmt(kredit)} Euro zu ${zins} Prozent Zinsen p. a. bei einer gleichbleibenden Jahresannuität von ${fmt(ann)} Euro auf. Berechne die Tilgung im 1. Jahr und die Zinsen im 2. Jahr.`,
          hint,
          fields: [
            { label: "Tilgung im 1. Jahr", answer: plan[0].tilgung, unit: "Euro" },
            { label: "Zinsen im 2. Jahr", answer: plan[1].zinsen, unit: "Euro" },
          ],
          solution: `${hint} Jahr 1: Zinsen ${fmt(plan[0].zinsen)} Euro, Tilgung ${fmt(plan[0].tilgung)} Euro, Restschuld ${fmt(plan[0].restschuldEnde)} Euro. Jahr 2: Zinsen = ${fmt(plan[1].zinsen)} Euro.`,
        };
      }
      const verhaeltnis = rng.int(2, 5);
      const neueAktien = rng.int(2, 6) * 10000;
      const alteAktien = neueAktien * verhaeltnis;
      const ausgabe = rng.int(18, 36);
      const kursAlt = ausgabe + (verhaeltnis + 1) * rng.int(2, 5);
      const r = kapitalerhoehungAG(alteAktien, neueAktien, kursAlt, ausgabe);
      const hint = "Bezugsrecht B = (K_a − K_n) / (m/n + 1); Mischkurs K_m = K_a − B; Emissionserlös = junge Aktien · Ausgabekurs.";
      return {
        prompt: `Ordentliche Kapitalerhöhung einer AG: Bisher ${fmt(alteAktien, 0)} Aktien (Börsenkurs ${fmt(kursAlt)} Euro). Es werden ${fmt(neueAktien, 0)} junge Aktien zum Ausgabekurs von ${fmt(ausgabe)} Euro ausgegeben (Bezugsverhältnis ${verhaeltnis}:1). Berechne den rechnerischen Wert des Bezugsrechts und den Mischkurs nach der Kapitalerhöhung.`,
        hint,
        fields: [
          { label: "Rechnerischer Wert Bezugsrecht", answer: r.bezugsrecht, unit: "Euro" },
          { label: "Mischkurs", answer: r.mischkurs, unit: "Euro" },
        ],
        solution: `${hint} B = (${fmt(kursAlt)} − ${fmt(ausgabe)}) / (${verhaeltnis} + 1) = ${fmt(r.bezugsrecht)} Euro; Mischkurs = ${fmt(r.mischkurs)} Euro; Emissionserlös = ${fmt(r.emissionserloes)} Euro.`,
      };
    }

    case "bip": {
      const c = rng.int(16, 22) * 100;
      const g = rng.int(6, 9) * 100;
      const i = rng.int(6, 9) * 100;
      const x = rng.int(13, 18) * 100;
      const m = x - rng.int(5, 18) * 10;
      const verw = bipVerwendung(c, g, i, x, m);
      if (level === 1) {
        const hint = "Außenbeitrag = Exporte X − Importe M; BIP = C + G + I + (X − M).";
        return {
          prompt: `Für eine Volkswirtschaft liegen folgende Werte (in Mrd. Euro) vor: privater Konsum C = ${fmt(c)}, Staatskonsum G = ${fmt(g)}, Investitionen I = ${fmt(i)}, Exporte X = ${fmt(x)}, Importe M = ${fmt(m)}. Berechne den Außenbeitrag und das nominale Bruttoinlandsprodukt.`,
          hint,
          fields: [
            { label: "Außenbeitrag (X − M)", answer: verw.aussenbeitrag, unit: "Mrd. Euro" },
            { label: "Nominales BIP", answer: verw.bip, unit: "Mrd. Euro" },
          ],
          solution: `${hint} Außenbeitrag = ${fmt(verw.aussenbeitrag)} Mrd. Euro; nominales BIP = ${fmt(verw.bip)} Mrd. Euro.`,
        };
      }
      const index = rng.int(102, 109);
      const vorjahr = Math.round(((verw.bip / index) * 100) / (1 + rng.int(1, 4) / 100));
      const real = bipRealUndWachstum(verw.bip, index, vorjahr);
      const hint = "BIP_real = (BIP_nominal / Preisindex) · 100; reale Wachstumsrate = ((BIP_real − BIP_Vorjahr) / BIP_Vorjahr) · 100.";
      return {
        prompt: `Das nominale BIP einer Volkswirtschaft beträgt ${fmt(verw.bip)} Mrd. Euro bei einem Preisindex (BIP-Deflator) von ${index} (Basisjahr = 100). Im Vorjahr lag das reale BIP bei ${fmt(vorjahr)} Mrd. Euro. Berechne das reale BIP und die reale Wachstumsrate in Prozent.`,
        hint,
        fields: [
          { label: "Reales BIP", answer: real.bipReal, unit: "Mrd. Euro" },
          { label: "Reale Wachstumsrate", answer: real.wachstumsrate, unit: "%" },
        ],
        solution: `${hint} Reales BIP = (${fmt(verw.bip)} / ${index}) · 100 = ${fmt(real.bipReal)} Mrd. Euro; reale Wachstumsrate = ${fmt(real.wachstumsrate)} Prozent.`,
      };
    }

    case "verteilung": {
      if (level === 1) {
        const lohn = rng.int(18, 26) * 100;
        const gewinn = rng.int(7, 12) * 100;
        const r = einkommensquoten(lohn, gewinn);
        const hint = "Volkseinkommen = Arbeitnehmerentgelt + Unternehmens- und Vermögenseinkommen; Lohnquote = Arbeitnehmerentgelt / Volkseinkommen · 100.";
        return {
          prompt: `In einer Volkswirtschaft betragen die Arbeitnehmerentgelte ${fmt(lohn)} Mrd. Euro und die Unternehmens- und Vermögenseinkommen ${fmt(gewinn)} Mrd. Euro. Berechne das Volkseinkommen und die Lohnquote in Prozent.`,
          hint,
          fields: [
            { label: "Volkseinkommen", answer: r.volkseinkommen, unit: "Mrd. Euro" },
            { label: "Lohnquote", answer: r.lohnquote, unit: "%" },
          ],
          solution: `${hint} Volkseinkommen = ${fmt(r.volkseinkommen)} Mrd. Euro; Lohnquote = ${fmt(r.lohnquote)} Prozent (Gewinnquote = ${fmt(r.gewinnquote)} Prozent).`,
        };
      }
      const q1 = rng.int(5, 8);
      const q2 = q1 + rng.int(3, 5);
      const q3 = q2 + rng.int(3, 5);
      const q4 = q3 + rng.int(3, 5);
      const q5 = 100 - (q1 + q2 + q3 + q4);
      const r = lorenzUndGini([q1, q2, q3, q4, q5]);
      const hint = "Kumulierte Einkommensanteile je 20-Prozent-Quintil bilden, Trapezfläche unter der Lorenz-Kurve berechnen und Gini = 1 − 2 · Fläche bestimmen.";
      return {
        prompt: `Fünf gleich große Haushaltsquintile (je 20 Prozent der Haushalte) erhalten folgende Anteile am Gesamteinkommen: ${q1} Prozent, ${q2} Prozent, ${q3} Prozent, ${q4} Prozent und ${q5} Prozent. Berechne den kumulierten Einkommensanteil der unteren 60 Prozent der Haushalte sowie den Gini-Koeffizienten (auf drei Dezimalstellen).`,
        hint,
        fields: [
          { label: "Kum. Anteil untere 60 %", answer: r.punkte[3].einkAnteil, unit: "%" },
          { label: "Gini-Koeffizient", answer: r.gini, unit: "Koeffizient" },
        ],
        solution: `${hint} Untere 60 Prozent (3 Quintile) erhalten ${q1} + ${q2} + ${q3} = ${fmt(r.punkte[3].einkAnteil)} Prozent; Gini-Koeffizient = ${fmt(r.gini, 3)}.`,
      };
    }

    case "umverteilung": {
      const brutto = rng.int(22, 65) * 100;
      const steuer = rng.int(10, 28);
      const sozial = 20;
      const transfer = level === 1 ? rng.int(2, 6) * 100 : rng.int(0, 4) * 100;
      const r = umverteilungEffekt(brutto, steuer, sozial, transfer);
      if (level === 1) {
        const hint = "Sekundäreinkommen (Netto) = Brutto − Einkommensteuer − Sozialabgaben + staatliche Transfers.";
        return {
          prompt: `Ein Haushalt erzielt ein monatliches Bruttoeinkommen von ${fmt(brutto)} Euro. Es fallen ${steuer} Prozent Einkommensteuer und ${sozial} Prozent Sozialbeiträge an; zudem erhält der Haushalt ${fmt(transfer)} Euro staatliche Transfers (z. B. Kindergeld). Berechne die Einkommensteuer und das verfügbare Sekundäreinkommen.`,
          hint,
          fields: [
            { label: "Einkommensteuer", answer: r.steuer, unit: "Euro" },
            { label: "Sekundäreinkommen (Netto)", answer: r.netto, unit: "Euro" },
          ],
          solution: `${hint} Steuer = ${fmt(r.steuer)} Euro, Sozialbeiträge = ${fmt(r.sozial)} Euro → Netto = ${fmt(brutto)} − ${fmt(r.steuer)} − ${fmt(r.sozial)} + ${fmt(transfer)} = ${fmt(r.netto)} Euro.`,
        };
      }
      const bruttoHoch = brutto + 2500;
      const steuerHoch = Math.min(42, steuer + 12);
      const rHoch = umverteilungEffekt(bruttoHoch, steuerHoch, sozial, 0);
      const diffAbgaben = roundTo(rHoch.abgabenquote - r.abgabenquote, 2);
      const hint = "Abgabenquote = (Steuer + Sozialbeiträge) / Brutto · 100; vergleiche beide Haushalte nach Umverteilung.";
      return {
        prompt: `Zwei Haushalte im Vergleich: Haushalt A verdient ${fmt(brutto)} Euro brutto (${steuer} Prozent Steuer, ${sozial} Prozent Sozialbeiträge, ${fmt(transfer)} Euro Transfer); Haushalt B verdient ${fmt(bruttoHoch)} Euro brutto (${steuerHoch} Prozent Steuer, ${sozial} Prozent Sozialbeiträge, 0,00 Euro Transfer). Berechne das Sekundäreinkommen von Haushalt B und den Unterschied der Abgabenquoten (B minus A in Prozentpunkten).`,
        hint,
        fields: [
          { label: "Sekundäreinkommen Haushalt B", answer: rHoch.netto, unit: "Euro" },
          { label: "Unterschied Abgabenquote (B − A)", answer: diffAbgaben, unit: "%" },
        ],
        solution: `${hint} Haushalt B netto = ${fmt(rHoch.netto)} Euro (Abgabenquote ${fmt(rHoch.abgabenquote)} Prozent vs. A ${fmt(r.abgabenquote)} Prozent → Differenz ${fmt(diffAbgaben)} Prozentpunkte).`,
      };
    }

    case "geldschoepfung": {
      const einzahlung = rng.int(2, 10) * 1000;
      const mrSatz = [2, 4, 5, 10, 20][rng.int(0, 4)];
      const r = geldschoepfung(einzahlung, mrSatz, 3);
      if (level === 1) {
        const hint = "Mindestreserve = Einzahlung · r; Überschussreserve = Einzahlung − Mindestreserve; Multiplikator m = 1 / r.";
        return {
          prompt: `Ein Kunde zahlt ${fmt(einzahlung)} Euro bar auf sein Girokonto ein. Der Mindestreservesatz beträgt ${mrSatz} Prozent. Berechne die Überschussreserve in Runde 1 und die maximal mögliche zusätzliche Buchgeldschöpfung im Bankensystem (ohne Bargeldabfluss).`,
          hint,
          fields: [
            { label: "Überschussreserve Runde 1", answer: r.ersteUeberschuss, unit: "Euro" },
            { label: "Max. zusätzliches Buchgeld", answer: r.maxZusaetzlichesBuchgeld, unit: "Euro" },
          ],
          solution: `${hint} Mindestreserve = ${fmt(r.ersteMindestreserve)} Euro, Überschussreserve = ${fmt(r.ersteUeberschuss)} Euro; Multiplikator = ${fmt(r.multiplikator)} → max. zusätzliches Buchgeld = ${fmt(r.maxZusaetzlichesBuchgeld)} Euro.`,
        };
      }
      const mAlt = rng.int(10, 20) * 100;
      const v = 2;
      const y = rng.int(16, 24) * 100;
      const mNeu = money(mAlt * (1 + rng.int(4, 12) / 100));
      const pAlt = roundTo((mAlt * v) / y, 2);
      const pNeu = roundTo((mNeu * v) / y, 2);
      const hint = "Quantitätsgleichung M · v = Y · P → Preisniveau P = (M · v) / Y; vergleiche P bei konstanter Umlaufgeschwindigkeit v und Gütermenge Y.";
      return {
        prompt: `Eine Volkswirtschaft weist eine Geldmenge M = ${fmt(mAlt)} Mrd. Euro, eine Umlaufgeschwindigkeit v = ${v} und ein reales Güterangebot Y = ${fmt(y)} Mrd. Einheiten auf. Durch expansive Kreditvergabe steigt M auf ${fmt(mNeu)} Mrd. Euro, während v und Y konstant bleiben. Berechne das neue Preisniveau P sowie die maximale gesamte Giralgeldmenge aus ${fmt(einzahlung)} Euro Bareinzahlung bei ${mrSatz} Prozent Mindestreserve.`,
        hint,
        fields: [
          { label: "Neues Preisniveau P", answer: pNeu, unit: "Index" },
          { label: "Max. Giralgeldmenge gesamt", answer: r.maxGesamtGiralgeld, unit: "Euro" },
        ],
        solution: `${hint} P steigt von ${fmt(pAlt)} auf ${fmt(pNeu)}; gesamte Giralgeldmenge = ${fmt(einzahlung)} / (${mrSatz} / 100) = ${fmt(r.maxGesamtGiralgeld)} Euro.`,
      };
    }

    case "inflation": {
      const basis = 1000;
      const vorjahr = rng.int(102, 112) * 10;
      const aktuell = vorjahr + rng.int(2, 7) * 10;
      const nomzins = rng.int(1, 4);
      const r = preisniveauUndInflation(basis, vorjahr, aktuell, nomzins);
      if (level === 1) {
        const hint = "VPI = (Warenkorb_t / Warenkorb_Basis) · 100; Inflationsrate = ((VPI_aktuell − VPI_Vorjahr) / VPI_Vorjahr) · 100.";
        return {
          prompt: `Ein repräsentativer Warenkorb kostete im Basisjahr ${fmt(basis)} Euro, im Vorjahr ${fmt(vorjahr)} Euro und im aktuellen Jahr ${fmt(aktuell)} Euro. Berechne den aktuellen Verbraucherpreisindex (VPI) und die Inflationsrate gegenüber dem Vorjahr in Prozent.`,
          hint,
          fields: [
            { label: "Aktueller VPI", answer: r.vpiAktuell, unit: "Index" },
            { label: "Inflationsrate", answer: r.inflationsrate, unit: "%" },
          ],
          solution: `${hint} VPI Vorjahr = ${fmt(r.vpiVorjahr)}, VPI aktuell = ${fmt(r.vpiAktuell)} → Inflationsrate = ${fmt(r.inflationsrate)} Prozent.`,
        };
      }
      const hint = "Realzins näherungsweise = Nominalzins − Inflationsrate; reale Kaufkraft von 1.000 Euro = 1.000 / (1 + π / 100).";
      return {
        prompt: `Der Warenkorb steigt vom Vorjahr (${fmt(vorjahr)} Euro, Basisjahr ${fmt(basis)} Euro) auf aktuell ${fmt(aktuell)} Euro. Auf einem Sparkonto werden ${nomzins} Prozent Nominalzins gezahlt. Berechne die Realzins-Näherung (i_nom − π) in Prozent und die reale Kaufkraft von 1.000,00 Euro nach einem Jahr.`,
        hint,
        fields: [
          { label: "Realzins-Näherung", answer: r.realzinsNaeherung, unit: "%" },
          { label: "Reale Kaufkraft von 1.000 Euro", answer: r.kaufkraft1000, unit: "Euro" },
        ],
        solution: `${hint} Inflationsrate = ${fmt(r.inflationsrate)} Prozent → Realzins = ${fmt(r.realzinsNaeherung)} Prozent; Kaufkraft von 1.000 Euro = ${fmt(r.kaufkraft1000)} Euro.`,
      };
    }

    case "kostenvorteile": {
      const a1 = rng.int(2, 4);
      const a2 = a1 + rng.int(2, 4);
      const b1 = a1 + rng.int(3, 6);
      const b2 = a2 + rng.int(0, 2);
      const r = kostenvorteileRicardo(a1, a2, b1, b2);
      if (level === 1) {
        const hint = "Opportunitätskosten für 1 Einheit Gut 1 = Arbeitszeit Gut 1 / Arbeitszeit Gut 2 (Verzicht auf Einheiten von Gut 2).";
        return {
          prompt: `Land A benötigt ${a1} Stunden für eine Maschine und ${a2} Stunden für einen Ballen Stoff. Land B benötigt ${b1} Stunden für eine Maschine und ${b2} Stunden für einen Ballen Stoff. Berechne für beide Länder die Opportunitätskosten einer Maschine (in Einheiten Stoff).`,
          hint,
          fields: [
            { label: "Opportunitätskosten Maschine (Land A)", answer: r.oppAGut1, unit: "Einheiten" },
            { label: "Opportunitätskosten Maschine (Land B)", answer: r.oppBGut1, unit: "Einheiten" },
          ],
          solution: `${hint} Land A verzichtet auf ${a1}/${a2} = ${fmt(r.oppAGut1)} Einheiten Stoff, Land B auf ${b1}/${b2} = ${fmt(r.oppBGut1)} Einheiten Stoff → komparativer Vorteil bei Maschinen: ${r.komparativGut1}.`,
        };
      }
      const stunden = 120;
      const vorA = roundTo(stunden / 2 / a1, 2);
      const vollA = roundTo(stunden / a1, 2);
      const hint = "Opportunitätskosten für 1 Einheit Stoff = Arbeitszeit Stoff / Arbeitszeit Maschine; bei voller Spezialisierung auf Maschinen produziert Land A (Gesamtzeit / Stunden je Maschine).";
      return {
        prompt: `Arbeitsaufwand je Stück: Land A (${a1} Std. Maschine, ${a2} Std. Stoff), Land B (${b1} Std. Maschine, ${b2} Std. Stoff). Jedes Land verfügt über ${stunden} Arbeitsstunden (ohne Spezialisierung je die Hälfte für beide Güter). Berechne die Opportunitätskosten eines Ballens Stoff in Land B (in Maschinen) sowie die Maschinenmenge von Land A bei vollständiger Spezialisierung auf Maschinen.`,
        hint,
        fields: [
          { label: "Opportunitätskosten Stoff (Land B)", answer: r.oppBGut2, unit: "Einheiten" },
          { label: "Maschinen Land A (spezialisiert)", answer: vollA, unit: "Stück" },
        ],
        solution: `${hint} Land B verzichtet je Ballen Stoff auf ${b2}/${b1} = ${fmt(r.oppBGut2)} Maschinen (weniger als Land A mit ${fmt(r.oppAGut2)}); Land A fertigt voll spezialisiert ${fmt(vollA)} statt ${fmt(vorA)} Maschinen (bei halber Arbeitszeit).`,
      };
    }

    case "wechselkurs": {
      const kursAlt = roundTo(1.04 + rng.int(0, 12) * 0.01, 3);
      const kursNeu = roundTo(kursAlt + (level === 1 ? 0.1 : -0.08), 3);
      const exportEur = rng.int(10, 40) * 1000;
      const importUsd = rng.int(12, 48) * 1000;
      const w = wechselkursWirkung(kursAlt, kursNeu, exportEur, importUsd);
      if (level === 1) {
        const hint = "Mengennotierung (USD je Euro): Exportpreis in USD = Euro · Kurs; Importpreis in Euro = USD / Kurs.";
        return {
          prompt: `Der Wechselkurs steigt von ${fmt(kursAlt, 3)} USD/Euro auf ${fmt(kursNeu, 3)} USD/Euro (Euro-Aufwertung). Ein deutsches Werk exportiert eine Maschine für ${fmt(exportEur)} Euro und importiert US-Bauteile für ${fmt(importUsd)} USD. Berechne den neuen Exportpreis in USD und den neuen Importpreis in Euro.`,
          hint,
          fields: [
            { label: "Neuer Exportpreis", answer: w.exportUsdNeu, unit: "USD" },
            { label: "Neuer Importpreis", answer: w.importEuroNeu, unit: "Euro" },
          ],
          solution: `${hint} Exportpreis neu = ${fmt(exportEur)} · ${fmt(kursNeu, 3)} = ${fmt(w.exportUsdNeu)} USD (teurer für US-Kunden); Importpreis neu = ${fmt(importUsd)} / ${fmt(kursNeu, 3)} = ${fmt(w.importEuroNeu)} Euro (günstiger).`,
        };
      }
      const a = rng.int(20, 26) * 10;
      const b = 100;
      const c = rng.int(1, 5) * 10;
      const d = 100;
      const gg = devisenmarktGleichgewicht(a, b, c, d);
      const w2 = wechselkursWirkung(kursAlt, gg.kurs, exportEur, importUsd);
      const hint = "Gleichgewichtskurs aus a − b·e = −c + d·e → e* = (a + c) / (b + d); dann US-Importpreis in Euro = USD / e*.";
      return {
        prompt: `Auf dem Devisenmarkt gilt für Euro gegen US-Dollar: Nachfrage Qd = ${a} − ${b}·e, Angebot Qs = −${c} + ${d}·e (e in USD/Euro). Berechne den Gleichgewichtskurs e* (auf drei Dezimalstellen) und den Euro-Betrag für eine US-Rechnung über ${fmt(importUsd)} USD bei diesem Kurs.`,
        hint,
        fields: [
          { label: "Gleichgewichtskurs e*", answer: gg.kurs, unit: "USD/Euro" },
          { label: "US-Rechnung in Euro", answer: w2.importEuroNeu, unit: "Euro" },
        ],
        solution: `${hint} e* = (${a} + ${c}) / (${b} + ${d}) = ${fmt(gg.kurs, 3)} USD/Euro; ${fmt(importUsd)} USD / ${fmt(gg.kurs, 3)} = ${fmt(w2.importEuroNeu)} Euro.`,
      };
    }
    default:
      throw new Error(`Unbekannte Aufgabenart: ${kind}`);
  }
}
