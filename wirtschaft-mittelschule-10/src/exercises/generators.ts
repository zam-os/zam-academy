import type { Exercise, Level, PracticeKind } from "../model/types";
import {
  budgetDeviation,
  changePct,
  contractSum,
  courtFee1,
  exportQuote,
  fmt,
  fmtInt,
  GMBH_MIN_CAPITAL,
  innovationPayoff,
  klageCost,
  LOCATION_CRITERIA,
  mahnCost,
  money,
  productivity,
  projectSchedule,
  sectorShares,
  startupPlan,
  stockTrade,
  STOCK_ASSETS,
  supplyDemandRatio,
  unitLaborCost,
  weightedScore,
} from "../wib";
import type { Rng } from "./rng";

const pick = <T,>(rng: Rng, items: readonly T[]): T => items[rng.int(0, items.length - 1)];
const weeksText = (n: number): string => `${n} ${n === 1 ? "Woche" : "Wochen"}`;
const yearsText = (n: number): string => `${n} ${n === 1 ? "Jahr" : "Jahre"}`;
/** Gewicht als Dezimalzahl mit so vielen Stellen wie nötig: 30 % → 0,3; 25 % → 0,25. */
const weightText = (pct: number): string => fmt(pct / 100, pct % 10 === 0 ? 1 : 2);

/**
 * Level 1 is guided (values and a hint for one step); level 2 is a transfer task in the style
 * of the Abschlussprüfung with an extra step. Every answer is rounded to cents or is an integer.
 */
export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  switch (kind) {
    case "projectBudget": {
      const planRev = pick(rng, [500, 600, 800]);
      const planProfit = pick(rng, [150, 200, 250]);
      const planCost = planRev - planProfit;
      if (level === 1) {
        const pctChange = pick(rng, [-12, -8, 6, 9, 15]);
        const actual = money((planCost * (100 + pctChange)) / 100);
        const r = budgetDeviation(planCost, actual);
        return {
          prompt: `Eine Schülerfirma hat für das Quartal Ausgaben von ${fmtInt(planCost)} € geplant. Tatsächlich angefallen sind ${fmt(actual)} €. Berechne die Abweichung in Euro und in Prozent.`,
          hint: "Abweichung = Ist − Soll. Prozent = Abweichung : Soll · 100. Ein Minus bedeutet: unter Plan.",
          fields: [
            { label: "Abweichung", answer: r.deviation, unit: "€" },
            { label: "Abweichung", answer: r.pct, unit: "%" },
          ],
          solution: `Abweichung = ${fmt(actual)} € − ${fmtInt(planCost)} € = ${fmt(r.deviation)} € · ${fmt(r.deviation)} : ${fmtInt(planCost)} · 100 = ${fmt(r.pct)} %.`,
        };
      }
      const actualRev = planRev + pick(rng, [40, 60, 80, -30]);
      const actualCost = planCost + pick(rng, [20, 40, -10]);
      const actualProfit = money(actualRev - actualCost);
      const dev = money(actualProfit - planProfit);
      const pct = money((dev / planProfit) * 100);
      return {
        prompt: `Die Schülerfirma plante Einnahmen von ${fmtInt(planRev)} € und Ausgaben von ${fmtInt(planCost)} €. Tatsächlich nahm sie ${fmtInt(actualRev)} € ein und gab ${fmtInt(actualCost)} € aus. Berechne den tatsächlichen Gewinn, die Abweichung vom geplanten Gewinn in Euro und in Prozent.`,
        hint: "Gewinn = Einnahmen − Ausgaben, für Plan und Ist. Abweichung = Ist-Gewinn − Plan-Gewinn; Prozent = Abweichung : Plan-Gewinn · 100.",
        fields: [
          { label: "Tatsächlicher Gewinn", answer: actualProfit, unit: "€" },
          { label: "Abweichung", answer: dev, unit: "€" },
          { label: "Abweichung", answer: pct, unit: "%" },
        ],
        solution: `Plan-Gewinn = ${fmtInt(planRev)} − ${fmtInt(planCost)} = ${fmtInt(planProfit)} € · Ist-Gewinn = ${fmtInt(actualRev)} − ${fmtInt(actualCost)} = ${fmt(actualProfit)} € · Abweichung = ${fmt(actualProfit)} − ${fmtInt(planProfit)} = ${fmt(dev)} € · ${fmt(dev)} : ${fmtInt(planProfit)} · 100 = ${fmt(pct)} %.`,
      };
    }

    case "projectSchedule": {
      const plan = rng.int(4, 8);
      const exec = rng.int(10, 18);
      const close = rng.int(2, 5);
      const buffer = pick(rng, [10, 20, 25, 30]);
      const perWeek = pick(rng, [2, 3, 4]);
      const r = projectSchedule(plan, exec, close, buffer, perWeek, 99);
      if (level === 1)
        return {
          prompt: `Ein Projekt besteht aus Planung (${plan} Std.), Durchführung (${exec} Std.) sowie Präsentation und Reflexion (${close} Std.). Du planst selbständig ${buffer} % Zeitpuffer ein. Berechne die Pufferzeit und die Gesamtzeit in Stunden.`,
          hint: "Arbeitszeit = Summe der Arbeitspakete. Puffer = Arbeitszeit · Prozentsatz : 100. Gesamtzeit = Arbeitszeit + Puffer.",
          fields: [
            { label: "Pufferzeit", answer: r.bufferHours, unit: "Std." },
            { label: "Gesamtzeit", answer: r.totalHours, unit: "Std." },
          ],
          solution: `Arbeitszeit = ${plan} + ${exec} + ${close} = ${r.workHours} Std. · Puffer = ${r.workHours} · ${buffer} % = ${fmt(r.bufferHours)} Std. · Gesamtzeit = ${fmt(r.totalHours)} Std.`,
        };
      const weeks = r.weeksNeeded + pick(rng, [0, 1, 2]);
      return {
        prompt: `Dein Leittextplan umfasst ${plan} Std. Planung, ${exec} Std. Durchführung und ${close} Std. Abschluss; dazu kommen ${buffer} % Zeitpuffer. Pro Woche stehen ${perWeek} Projektstunden zur Verfügung, die Präsentation ist in ${weeks} Wochen. Wie viele Wochen brauchst du (aufgerundet), und wie viele Wochen Reserve bleiben?`,
        hint: "Gesamtzeit = Arbeitszeit · (1 + Puffer : 100). Wochen = Gesamtzeit : Stunden pro Woche, aufrunden. Reserve = verfügbare − benötigte Wochen.",
        fields: [
          { label: "Benötigte Wochen", answer: r.weeksNeeded, unit: "Wochen" },
          { label: "Reserve", answer: weeks - r.weeksNeeded, unit: "Wochen" },
        ],
        solution: `Gesamtzeit = (${plan} + ${exec} + ${close}) Std. · ${fmt(1 + buffer / 100)} = ${fmt(r.totalHours)} Std. · ${fmt(r.totalHours)} : ${perWeek} = ${fmt(r.totalHours / perWeek)}, aufgerundet ${weeksText(r.weeksNeeded)} · Reserve = ${weeks} − ${r.weeksNeeded} = ${weeksText(weeks - r.weeksNeeded)}.`,
      };
    }

    case "portfolioUpdate": {
      const count = pick(rng, [6, 8, 9, 10, 12]);
      const minutes = pick(rng, [20, 25, 30, 40]);
      const perWeek = pick(rng, [2, 3, 4]);
      const totalHours = money((count * minutes) / 60);
      const weeks = Math.ceil(money(totalHours / perWeek));
      if (level === 1)
        return {
          prompt: `Du aktualisierst ${count} Unterlagen für dein Berufswahlportfolio und brauchst für jede ${minutes} Minuten. Pro Woche hast du ${perWeek} Stunden Zeit. Berechne die Gesamtzeit in Stunden und die Zahl der Wochen (aufgerundet).`,
          hint: "Gesamtzeit = Anzahl · Minuten : 60. Wochen = Gesamtzeit : Stunden pro Woche, aufrunden.",
          fields: [
            { label: "Gesamtzeit", answer: totalHours, unit: "Std." },
            { label: "Benötigte Wochen", answer: weeks, unit: "Wochen" },
          ],
          solution: `${count} · ${minutes} Min. = ${count * minutes} Min. = ${fmt(totalHours)} Std. · ${fmt(totalHours)} : ${perWeek} = ${fmt(totalHours / perWeek)}, aufgerundet ${weeksText(weeks)}.`,
        };
      const deadline = weeks + pick(rng, [1, 2, 3]);
      const required = Math.ceil(money(totalHours / deadline));
      return {
        prompt: `Du musst ${count} Unterlagen zu je ${minutes} Minuten aktualisieren; der Bewerbungsschluss ist in ${deadline} Wochen. Berechne die Gesamtzeit in Stunden und wie viele Stunden du mindestens pro Woche einplanen musst, um rechtzeitig fertig zu sein (aufgerundet).`,
        hint: "Gesamtzeit = Anzahl · Minuten : 60. Nötige Stunden je Woche = Gesamtzeit : Wochen, aufrunden.",
        fields: [
          { label: "Gesamtzeit", answer: totalHours, unit: "Std." },
          { label: "Stunden je Woche mindestens", answer: required, unit: "Std." },
        ],
        solution: `${count} · ${minutes} Min. = ${fmt(totalHours)} Std. · ${fmt(totalHours)} : ${deadline} = ${fmt(totalHours / deadline)}, aufgerundet ${required} Std. je Woche.`,
      };
    }

    case "schulwegDauer": {
      if (level === 1) {
        const ausbildung = pick(rng, [2, 3]);
        const fachschule = 2;
        const total = ausbildung + fachschule;
        const age = 16 + total;
        return {
          prompt: `Du planst eine ${yearsText(ausbildung)} dauernde Ausbildung und danach eine zweijährige Fachschule in Vollzeit. Wie viele Jahre dauert der Weg nach der M10 insgesamt, und wie alt bist du am Ende, wenn du mit 16 Jahren beginnst?`,
          hint: "Gesamtjahre = Dauer der Ausbildung + Dauer der Fachschule. Alter am Ende = Startalter + Gesamtjahre.",
          fields: [
            { label: "Gesamtjahre", answer: total, unit: "Jahre" },
            { label: "Alter am Ende", answer: age, unit: "Jahre" },
          ],
          solution: `${ausbildung} + ${fachschule} = ${yearsText(total)} · Alter = 16 + ${total} = ${age} Jahre.`,
        };
      }
      const studium = pick(rng, [3, 4]);
      const ausbildung = pick(rng, [2, 3]);
      const pathA = 3 + studium;
      const pathB = ausbildung + 2 + studium;
      return {
        prompt: `Vergleiche zwei Wege zum Bachelorstudium nach der M10: Weg A über die FOS (3 Jahre) plus Studium (${yearsText(studium)}); Weg B über eine Ausbildung (${yearsText(ausbildung)}), die BOS (2 Jahre) plus Studium (${yearsText(studium)}). Berechne die Dauer beider Wege und den Unterschied in Jahren.`,
        hint: "Addiere die Abschnitte jedes Weges. Unterschied = längerer Weg − kürzerer Weg.",
        fields: [
          { label: "Weg A (FOS)", answer: pathA, unit: "Jahre" },
          { label: "Weg B (Ausbildung/BOS)", answer: pathB, unit: "Jahre" },
          { label: "Unterschied", answer: pathB - pathA, unit: "Jahre" },
        ],
        solution: `Weg A: 3 + ${studium} = ${yearsText(pathA)} · Weg B: ${ausbildung} + 2 + ${studium} = ${yearsText(pathB)} · Unterschied = ${pathB} − ${pathA} = ${yearsText(pathB - pathA)}.`,
      };
    }

    case "trainingMarket": {
      const demand = pick(rng, [800, 1200, 1600, 2000, 2400, 3200]);
      const offers = money(demand * pick(rng, [0.85, 0.9, 0.95, 1.05, 1.1, 1.2]));
      const anr = supplyDemandRatio(offers, demand);
      if (level === 1)
        return {
          prompt: `In einem Agenturbezirk bieten Betriebe ${fmtInt(offers)} Ausbildungsplätze an, ${fmtInt(demand)} Jugendliche suchen einen Platz. Berechne die Angebots-Nachfrage-Relation und den Unterschied zwischen Angebot und Nachfrage.`,
          hint: "ANR = Angebote : Nachfragende · 100. Unterschied = Angebote − Nachfragende.",
          fields: [
            { label: "Angebots-Nachfrage-Relation", answer: anr, unit: "" },
            { label: "Unterschied", answer: offers - demand, unit: "Stück" },
          ],
          solution: `ANR = ${fmtInt(offers)} : ${fmtInt(demand)} · 100 = ${fmt(anr)} · Unterschied = ${fmtInt(offers)} − ${fmtInt(demand)} = ${fmtInt(offers - demand)} Plätze.`,
        };
      const msaShare = pick(rng, [30, 40, 50, 60]);
      const msaOffers = Math.round((offers * msaShare) / 100);
      const msaDemand = pick(rng, [Math.round(msaOffers * 1.25), Math.round(msaOffers * 0.8), Math.round(msaOffers * 1.5)]);
      const msaAnr = supplyDemandRatio(msaOffers, msaDemand);
      return {
        prompt: `Im Agenturbezirk gibt es ${fmtInt(offers)} Ausbildungsangebote. Bei ${msaShare} % davon erwarten die Betriebe den mittleren Schulabschluss; um diese Plätze bewerben sich ${fmtInt(msaDemand)} Jugendliche. Wie viele Plätze sind das, und wie hoch ist die Angebots-Nachfrage-Relation in diesem Teilmarkt?`,
        hint: "Plätze = Angebote · Prozentsatz : 100. ANR = Plätze : Bewerbende · 100.",
        fields: [
          { label: "Plätze mit mittlerem Abschluss", answer: msaOffers, unit: "Stück" },
          { label: "ANR im Teilmarkt", answer: msaAnr, unit: "" },
        ],
        solution: `${fmtInt(offers)} · ${msaShare} : 100 = ${fmtInt(msaOffers)} Plätze · ANR = ${fmtInt(msaOffers)} : ${fmtInt(msaDemand)} · 100 = ${fmt(msaAnr)}.`,
      };
    }

    case "startupBreakEven": {
      const fixed = pick(rng, [1000, 1200, 1500, 2000]);
      const price = pick(rng, [20, 25, 30, 40]);
      const variable = pick(rng, [5, 10, 12, 15]);
      const r = startupPlan(fixed, price, variable, 0);
      if (level === 1) {
        const quantity = pick(rng, [80, 100, 120, 150]);
        const profit = money(quantity * r.contribution - fixed);
        return {
          prompt: `Eine Gründerin hat Fixkosten von ${fmtInt(fixed)} € im Monat. Sie verkauft ein Produkt für ${fmtInt(price)} € bei variablen Kosten von ${fmtInt(variable)} € je Stück. Berechne den Deckungsbeitrag, den Break-even (aufgerundet) und den Gewinn bei ${quantity} verkauften Stück.`,
          hint: "Deckungsbeitrag = Preis − variable Kosten. Break-even = Fixkosten : Deckungsbeitrag, aufrunden. Gewinn = Menge · Deckungsbeitrag − Fixkosten.",
          fields: [
            { label: "Deckungsbeitrag", answer: r.contribution, unit: "€" },
            { label: "Break-even", answer: r.breakEvenUnits, unit: "Stück" },
            { label: `Gewinn bei ${quantity} Stück`, answer: profit, unit: "€" },
          ],
          solution: `Deckungsbeitrag = ${fmtInt(price)} − ${fmtInt(variable)} = ${fmt(r.contribution)} € · Break-even = ${fmtInt(fixed)} : ${fmt(r.contribution)} = ${fmt(fixed / r.contribution)}, aufgerundet ${r.breakEvenUnits} Stück · Gewinn = ${quantity} · ${fmt(r.contribution)} − ${fmtInt(fixed)} = ${fmt(profit)} €.`,
        };
      }
      const target = pick(rng, [300, 500, 800]);
      const needed = Math.ceil(money((fixed + target) / r.contribution));
      return {
        prompt: `Fixkosten ${fmtInt(fixed)} € im Monat, Preis ${fmtInt(price)} €, variable Kosten ${fmtInt(variable)} € je Stück. Berechne den Break-even und wie viele Stück du verkaufen musst, um einen Monatsgewinn von ${fmtInt(target)} € zu erreichen (aufgerundet).`,
        hint: "Deckungsbeitrag = Preis − variable Kosten. Break-even = Fixkosten : Deckungsbeitrag. Für Zielgewinn: (Fixkosten + Zielgewinn) : Deckungsbeitrag, aufrunden.",
        fields: [
          { label: "Break-even", answer: r.breakEvenUnits, unit: "Stück" },
          { label: `Stück für ${fmtInt(target)} € Gewinn`, answer: needed, unit: "Stück" },
        ],
        solution: `Deckungsbeitrag = ${fmt(r.contribution)} € · Break-even = ${fmtInt(fixed)} : ${fmt(r.contribution)}, aufgerundet ${r.breakEvenUnits} Stück · für ${fmtInt(target)} € Gewinn: (${fmtInt(fixed)} + ${fmtInt(target)}) : ${fmt(r.contribution)} = ${fmt((fixed + target) / r.contribution)}, aufgerundet ${needed} Stück.`,
      };
    }

    case "applicationTimeline": {
      const count = pick(rng, [6, 8, 10, 12, 15]);
      const minutes = pick(rng, [60, 75, 90, 120]);
      const perWeek = pick(rng, [2, 3, 4, 5]);
      const totalHours = money((count * minutes) / 60);
      const weeks = Math.ceil(money(totalHours / perWeek));
      if (level === 1)
        return {
          prompt: `Du schreibst ${count} Bewerbungen um einen Ausbildungsplatz und brauchst für jede ${minutes} Minuten, um das Anschreiben anzupassen. Pro Woche hast du ${perWeek} Stunden Zeit. Wie viele Stunden brauchst du insgesamt, und wie viele Wochen sind das (aufgerundet)?`,
          hint: "Gesamtzeit = Anzahl · Minuten : 60. Wochen = Gesamtzeit : Stunden pro Woche, aufrunden.",
          fields: [
            { label: "Gesamtzeit", answer: totalHours, unit: "Std." },
            { label: "Benötigte Wochen", answer: weeks, unit: "Wochen" },
          ],
          solution: `${count} · ${minutes} Min. = ${count * minutes} Min. = ${fmt(totalHours)} Std. · ${fmt(totalHours)} : ${perWeek} = ${fmt(totalHours / perWeek)}, aufgerundet ${weeksText(weeks)}.`,
        };
      const prep = pick(rng, [1, 2]);
      const deadline = weeks + prep + pick(rng, [1, 2, 3, 4]);
      const latest = deadline - prep - weeks;
      return {
        prompt: `Der Bewerbungsschluss eines großen Betriebs ist in ${deadline} Wochen. Zuerst brauchst du ${weeksText(prep)} für Lebenslauf, Zeugniskopien und Korrekturlesen. Danach schreibst du ${count} Bewerbungen zu je ${minutes} Minuten mit ${perWeek} Stunden pro Woche. Wie viele Wochen brauchst du insgesamt, und in spätestens wie vielen Wochen musst du anfangen?`,
        hint: "Bewerbungswochen = Anzahl · Minuten : 60 : Stunden pro Woche, aufrunden. Gesamt = Vorbereitung + Bewerbungswochen. Spätester Start = Frist − Gesamt.",
        fields: [
          { label: "Benötigte Wochen insgesamt", answer: prep + weeks, unit: "Wochen" },
          { label: "Spätester Start in", answer: latest, unit: "Wochen" },
        ],
        solution: `Bewerbungen: ${count} · ${minutes} Min. = ${fmt(totalHours)} Std. · ${fmt(totalHours)} : ${perWeek} = ${fmt(totalHours / perWeek)}, aufgerundet ${weeksText(weeks)} · gesamt ${prep} + ${weeks} = ${weeksText(prep + weeks)} · spätester Start = ${deadline} − ${prep + weeks} = in ${weeksText(latest)}.`,
      };
    }

    case "regionProfile": {
      const bigCount = pick(rng, [2, 3]);
      const bigEach = pick(rng, [800, 1000, 1200]);
      const midCount = pick(rng, [10, 20]);
      const midEach = pick(rng, [50, 100]);
      const smallCount = pick(rng, [200, 300]);
      const smallEach = pick(rng, [4, 5]);
      const big = bigCount * bigEach;
      const mid = midCount * midEach;
      const small = smallCount * smallEach;
      const total = big + mid + small;
      const companies = bigCount + midCount + smallCount;
      if (level === 1) {
        const share = money((big / total) * 100);
        return {
          prompt: `In einer Region arbeiten ${bigCount} Großunternehmen mit je ${fmtInt(bigEach)} Beschäftigten, ${midCount} mittlere Betriebe mit je ${fmtInt(midEach)} und ${smallCount} kleine mit je ${smallEach}. Berechne die Gesamtzahl der Beschäftigten und den Anteil der Großunternehmen in Prozent.`,
          hint: "Gesamt = Summe aus Anzahl · Beschäftigte je Gruppe. Anteil = Beschäftigte der Großunternehmen : Gesamt · 100 %.",
          fields: [
            { label: "Beschäftigte insgesamt", answer: total, unit: "Personen" },
            { label: "Anteil Großunternehmen", answer: share, unit: "%" },
          ],
          solution: `Groß ${bigCount} · ${fmtInt(bigEach)} = ${fmtInt(big)} · mittel ${midCount} · ${fmtInt(midEach)} = ${fmtInt(mid)} · klein ${smallCount} · ${smallEach} = ${fmtInt(small)} · Gesamt = ${fmtInt(total)} · Anteil Groß = ${fmtInt(big)} : ${fmtInt(total)} · 100 = ${fmt(share)} %.`,
        };
      }
      const avg = money(total / companies);
      const smallShare = money((smallCount / companies) * 100);
      return {
        prompt: `Eine Region hat ${bigCount} Großunternehmen (je ${fmtInt(bigEach)} Beschäftigte), ${midCount} mittlere (je ${fmtInt(midEach)}) und ${smallCount} kleine (je ${smallEach}). Berechne die Gesamtbeschäftigten, die durchschnittliche Beschäftigtenzahl je Unternehmen und den Anteil der kleinen Unternehmen an allen Unternehmen in Prozent.`,
        hint: "Gesamt = Summe der Beschäftigten. Durchschnitt = Gesamt : Anzahl aller Unternehmen. Anteil klein = kleine Unternehmen : alle Unternehmen · 100 %.",
        fields: [
          { label: "Beschäftigte insgesamt", answer: total, unit: "Personen" },
          { label: "Durchschnitt je Unternehmen", answer: avg, unit: "Beschäftigte" },
          { label: "Anteil kleine Unternehmen", answer: smallShare, unit: "%" },
        ],
        solution: `Gesamt = ${fmtInt(total)} Beschäftigte · Unternehmen = ${bigCount} + ${midCount} + ${smallCount} = ${companies} · Durchschnitt = ${fmtInt(total)} : ${companies} = ${fmt(avg)} · Anteil klein = ${smallCount} : ${companies} · 100 = ${fmt(smallShare)} %.`,
      };
    }

    case "locationScore": {
      const a = [rng.int(1, 5), rng.int(1, 5), rng.int(1, 5), rng.int(1, 5)];
      const b = [rng.int(1, 5), rng.int(1, 5), rng.int(1, 5), rng.int(1, 5)];
      const w = pick(rng, [
        [40, 30, 20, 10],
        [30, 30, 20, 20],
        [25, 25, 25, 25],
        [20, 30, 10, 40],
        [35, 15, 25, 25],
      ]);
      const sa = weightedScore(a, w);
      const sb = weightedScore(b, w);
      const desc = `${LOCATION_CRITERIA[0]} ${w[0]} %, ${LOCATION_CRITERIA[1]} ${w[1]} %, ${LOCATION_CRITERIA[2]} ${w[2]} %, ${LOCATION_CRITERIA[3]} ${w[3]} %`;
      if (level === 1)
        return {
          prompt: `Zwei Standorte werden mit Punkten von 1 bis 5 bewertet. Gewichtung: ${desc}. Standort A: ${a.join(", ")} Punkte; Standort B: ${b.join(", ")} Punkte (in dieser Reihenfolge). Berechne die Nutzwerte beider Standorte.`,
          hint: "Nutzwert = Summe aus Punkte · Gewicht als Dezimalzahl, zum Beispiel 20 % = 0,2.",
          fields: [
            { label: "Nutzwert A", answer: sa, unit: "Punkte" },
            { label: "Nutzwert B", answer: sb, unit: "Punkte" },
          ],
          solution: `A: ${a.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sa)} Punkte · B: ${b.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sb)} Punkte.`,
        };
      const missing = w[3];
      return {
        prompt: `Ein Standortvergleich nennt die Gewichte ${LOCATION_CRITERIA[0]} ${w[0]} %, ${LOCATION_CRITERIA[1]} ${w[1]} % und ${LOCATION_CRITERIA[2]} ${w[2]} %; das Gewicht für ${LOCATION_CRITERIA[3]} ist unleserlich. Standort A erhielt ${a.join(", ")} Punkte (in dieser Reihenfolge). Berechne das fehlende Gewicht und den Nutzwert von Standort A.`,
        hint: "Alle Gewichte ergeben zusammen 100 %. Danach Punkte · Gewicht addieren.",
        fields: [
          { label: `Gewicht ${LOCATION_CRITERIA[3]}`, answer: missing, unit: "%" },
          { label: "Nutzwert A", answer: sa, unit: "Punkte" },
        ],
        solution: `Fehlendes Gewicht = 100 % − ${w[0]} % − ${w[1]} % − ${w[2]} % = ${missing} % · Nutzwert A = ${a.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sa)} Punkte.`,
      };
    }

    case "sectorShares": {
      const p = pick(rng, [300, 450, 600, 900, 1200]);
      const s = pick(rng, [2400, 3000, 3600, 4500, 6000]);
      const t = pick(rng, [7200, 8400, 9000, 10500, 12000]);
      const r = sectorShares(p, s, t);
      if (level === 1)
        return {
          prompt: `In einem Landkreis arbeiten ${fmtInt(p)} Menschen im primären, ${fmtInt(s)} im sekundären und ${fmtInt(t)} im tertiären Sektor. Berechne die Anteile des sekundären und des tertiären Sektors.`,
          hint: "Anteil = Erwerbstätige im Sektor : alle Erwerbstätigen · 100 %.",
          fields: [
            { label: "Anteil sekundärer Sektor", answer: r.secondary, unit: "%" },
            { label: "Anteil tertiärer Sektor", answer: r.tertiary, unit: "%" },
          ],
          solution: `Alle = ${fmtInt(p)} + ${fmtInt(s)} + ${fmtInt(t)} = ${fmtInt(r.total)} · sekundär = ${fmtInt(s)} : ${fmtInt(r.total)} · 100 % = ${fmt(r.secondary)} % · tertiär = ${fmtInt(t)} : ${fmtInt(r.total)} · 100 % = ${fmt(r.tertiary)} %.`,
        };
      const moved = pick(rng, [600, 900, 1200, 1500]);
      const after = sectorShares(p, s - moved, t + moved);
      const diff = money(after.tertiary - r.tertiary);
      return {
        prompt: `In einer Region arbeiten ${fmtInt(p)} Menschen in der Landwirtschaft, ${fmtInt(s)} in Industrie und Handwerk und ${fmtInt(t)} in Dienstleistungen. Zehn Jahre später sind ${fmtInt(moved)} Stellen aus der Industrie in Dienstleistungen gewandert; die Gesamtzahl ist gleich. Berechne den Dienstleistungsanteil vorher und nachher und den Anstieg in Prozentpunkten.`,
        hint: "Die Gesamtzahl bleibt gleich; nur sekundärer und tertiärer Sektor ändern sich. Anstieg = Anteil nachher − Anteil vorher.",
        fields: [
          { label: "Anteil vorher", answer: r.tertiary, unit: "%" },
          { label: "Anteil nachher", answer: after.tertiary, unit: "%" },
          { label: "Anstieg", answer: diff, unit: "Prozentpunkte" },
        ],
        solution: `Alle = ${fmtInt(r.total)} · vorher ${fmtInt(t)} : ${fmtInt(r.total)} · 100 % = ${fmt(r.tertiary)} % · nachher ${fmtInt(t + moved)} : ${fmtInt(r.total)} · 100 % = ${fmt(after.tertiary)} % · Anstieg = ${fmt(diff)} Prozentpunkte.`,
      };
    }

    case "fundingJobs": {
      const [sumMio, costPer] = pick(rng, [
        [1, 50000],
        [2, 50000],
        [2, 40000],
        [3, 60000],
        [1, 40000],
        [3, 50000],
      ] as Array<[number, number]>);
      const jobsPer = pick(rng, [2, 3]);
      const startups = (sumMio * 1000000) / costPer;
      const jobs = startups * jobsPer;
      if (level === 1)
        return {
          prompt: `Ein Förderprogramm stellt ${sumMio} Millionen € bereit; jede geförderte Gründung kostet im Schnitt ${fmtInt(costPer)} € und schafft ${jobsPer} Arbeitsplätze. Berechne die Zahl der Gründungen und die entstehenden Arbeitsplätze.`,
          hint: "Gründungen = Fördersumme : Kosten je Gründung. Arbeitsplätze = Gründungen · Plätze je Gründung.",
          fields: [
            { label: "Gründungen", answer: startups, unit: "Gründungen" },
            { label: "Arbeitsplätze", answer: jobs, unit: "Arbeitsplätze" },
          ],
          solution: `${fmtInt(sumMio * 1000000)} : ${fmtInt(costPer)} = ${fmtInt(startups)} Gründungen · ${fmtInt(startups)} · ${jobsPer} = ${fmtInt(jobs)} Arbeitsplätze.`,
        };
      const unemployed = pick(rng, [2000, 2400, 3000]);
      const share = money((jobs / unemployed) * 100);
      return {
        prompt: `Ein Förderprogramm stellt ${sumMio} Millionen € bereit; jede Gründung kostet ${fmtInt(costPer)} € und schafft ${jobsPer} Arbeitsplätze. Im Landkreis sind ${fmtInt(unemployed)} Menschen arbeitslos. Berechne die entstehenden Arbeitsplätze und ihren Anteil an den Arbeitslosen in Prozent.`,
        hint: "Arbeitsplätze = (Fördersumme : Kosten je Gründung) · Plätze je Gründung. Anteil = Arbeitsplätze : Arbeitslose · 100 %.",
        fields: [
          { label: "Arbeitsplätze", answer: jobs, unit: "Arbeitsplätze" },
          { label: "Anteil an Arbeitslosen", answer: share, unit: "%" },
        ],
        solution: `Gründungen = ${fmtInt(sumMio * 1000000)} : ${fmtInt(costPer)} = ${fmtInt(startups)} · Arbeitsplätze = ${fmtInt(startups)} · ${jobsPer} = ${fmtInt(jobs)} · Anteil = ${fmtInt(jobs)} : ${fmtInt(unemployed)} · 100 = ${fmt(share)} %.`,
      };
    }

    case "exportShare": {
      const production = pick(rng, [40, 50, 60, 80]);
      const exports = production * pick(rng, [0.2, 0.3, 0.4, 0.5]);
      const quote = exportQuote(exports, production);
      if (level === 1) {
        const inland = money(production - exports);
        return {
          prompt: `Ein Betrieb produziert im Jahr für ${fmtInt(production)} Millionen € und exportiert davon ${fmtInt(exports)} Millionen €. Berechne die Exportquote und den Wert der Produktion, der im Inland bleibt.`,
          hint: "Exportquote = Exporte : Produktion · 100 %. Inlandsabsatz = Produktion − Exporte.",
          fields: [
            { label: "Exportquote", answer: quote, unit: "%" },
            { label: "Inlandsabsatz", answer: inland, unit: "Mio. €" },
          ],
          solution: `Exportquote = ${fmtInt(exports)} : ${fmtInt(production)} · 100 = ${fmt(quote)} % · Inland = ${fmtInt(production)} − ${fmtInt(exports)} = ${fmt(inland, 1)} Mio. €.`,
        };
      }
      const imports = pick(rng, [5, 8, 10, 12]);
      const saldo = money(exports - imports);
      return {
        prompt: `Ein Betrieb produziert für ${fmtInt(production)} Millionen €, exportiert ${fmtInt(exports)} Millionen € und importiert Vorleistungen für ${fmtInt(imports)} Millionen €. Berechne die Exportquote und den Außenhandelssaldo (Exporte minus Importe) in Millionen Euro.`,
        hint: "Exportquote = Exporte : Produktion · 100 %. Saldo = Exporte − Importe.",
        fields: [
          { label: "Exportquote", answer: quote, unit: "%" },
          { label: "Außenhandelssaldo", answer: saldo, unit: "Mio. €" },
        ],
        solution: `Exportquote = ${fmtInt(exports)} : ${fmtInt(production)} · 100 = ${fmt(quote)} % · Saldo = ${fmtInt(exports)} − ${fmtInt(imports)} = ${fmt(saldo, 1)} Mio. €.`,
      };
    }

    case "innovationPayoff": {
      const dev = pick(rng, [60000, 80000, 100000]);
      const rev = pick(rng, [30000, 40000, 50000]);
      const cost = pick(rng, [10000, 15000, 20000]);
      const r = innovationPayoff(dev, rev, cost);
      if (level === 1)
        return {
          prompt: `Eine Innovation kostet ${fmtInt(dev)} € in der Entwicklung und bringt ${fmtInt(rev)} € Mehrerlös pro Jahr bei ${fmtInt(cost)} € Mehrkosten. Berechne den jährlichen Netto-Mehrerlös und die Amortisationszeit in Jahren (aufgerundet).`,
          hint: "Netto-Mehrerlös = Mehrerlös − Mehrkosten. Amortisation = Entwicklungskosten : Netto-Mehrerlös, aufrunden.",
          fields: [
            { label: "Netto-Mehrerlös je Jahr", answer: r.netPerYear, unit: "€" },
            { label: "Amortisation", answer: r.years, unit: "Jahre" },
          ],
          solution: `Netto = ${fmtInt(rev)} − ${fmtInt(cost)} = ${fmt(r.netPerYear)} € · Amortisation = ${fmtInt(dev)} : ${fmt(r.netPerYear)} = ${fmt(dev / r.netPerYear)}, aufgerundet ${yearsText(r.years)}.`,
        };
      const fiveYear = money(5 * r.netPerYear - dev);
      return {
        prompt: `Eine Innovation kostet ${fmtInt(dev)} € und bringt ${fmtInt(rev)} € Mehrerlös pro Jahr bei ${fmtInt(cost)} € Mehrkosten. Berechne den jährlichen Netto-Mehrerlös und den Gesamtgewinn nach 5 Jahren (5 · Netto-Mehrerlös minus Entwicklungskosten).`,
        hint: "Netto-Mehrerlös = Mehrerlös − Mehrkosten. Gesamtgewinn nach 5 Jahren = 5 · Netto − Entwicklungskosten.",
        fields: [
          { label: "Netto-Mehrerlös je Jahr", answer: r.netPerYear, unit: "€" },
          { label: "Gewinn nach 5 Jahren", answer: fiveYear, unit: "€" },
        ],
        solution: `Netto = ${fmtInt(rev)} − ${fmtInt(cost)} = ${fmt(r.netPerYear)} € · nach 5 Jahren: 5 · ${fmt(r.netPerYear)} − ${fmtInt(dev)} = ${fmt(money(5 * r.netPerYear))} − ${fmtInt(dev)} = ${fmt(fiveYear)} €.`,
      };
    }

    case "capitalShares": {
      if (level === 1) {
        const capital = pick(rng, [GMBH_MIN_CAPITAL, 30000, 50000]);
        const pctA = pick(rng, [50, 60, 70, 75]);
        const shareA = money((capital * pctA) / 100);
        const shareB = money(capital - shareA);
        const pctB = money((shareB / capital) * 100);
        return {
          prompt: `Eine GmbH wird mit einem Stammkapital von ${fmtInt(capital)} € gegründet. Gesellschafter A übernimmt ${fmtInt(shareA)} €. Berechne den Geschäftsanteil von B und seinen prozentualen Anteil am Stammkapital.`,
          hint: "Anteil B = Stammkapital − Anteil A. Prozent B = Anteil B : Stammkapital · 100 %.",
          fields: [
            { label: "Geschäftsanteil B", answer: shareB, unit: "€" },
            { label: "Anteil B", answer: pctB, unit: "%" },
          ],
          solution: `B = ${fmtInt(capital)} − ${fmtInt(shareA)} = ${fmtInt(shareB)} € · Anteil B = ${fmtInt(shareB)} : ${fmtInt(capital)} · 100 = ${fmt(pctB)} %. Die Summe der Anteile ergibt das Stammkapital (§ 5 GmbHG).`,
        };
      }
      const [capital, shares] = pick(rng, [
        [50000, 50000],
        [100000, 50000],
        [100000, 100000],
        [500000, 100000],
        [500000, 500000],
      ] as Array<[number, number]>);
      const anteil = money(capital / shares);
      const kurs = pick(rng, [10, 12, 15, 20]);
      const boersenwert = money(kurs * shares);
      return {
        prompt: `Eine AG hat ein Grundkapital von ${fmtInt(capital)} €, zerlegt in ${fmtInt(shares)} Stückaktien. Der Börsenkurs beträgt ${fmtInt(kurs)} € je Aktie. Berechne den anteiligen Betrag des Grundkapitals je Aktie und den Börsenwert (Kurs mal Aktienzahl).`,
        hint: "Anteiliger Betrag = Grundkapital : Aktienzahl (mindestens 1 €, § 8 AktG). Börsenwert = Kurs · Aktienzahl.",
        fields: [
          { label: "Anteiliger Betrag je Aktie", answer: anteil, unit: "€" },
          { label: "Börsenwert", answer: boersenwert, unit: "€" },
        ],
        solution: `Anteil = ${fmtInt(capital)} : ${fmtInt(shares)} = ${fmt(anteil)} € · Börsenwert = ${fmtInt(kurs)} · ${fmtInt(shares)} = ${fmt(boersenwert)} €.`,
      };
    }

    case "stockTrade": {
      const shares = pick(rng, [20, 40, 50, 100]);
      const price = pick(rng, [25, 30, 40, 50]);
      const fee = pick(rng, [8, 10, 12]);
      const r = stockTrade(shares, price, fee, 0);
      if (level === 1)
        return {
          prompt: `Du kaufst ${shares} Aktien zu einem Kurs von ${fmtInt(price)} € und zahlst ${fmtInt(fee)} € Ordergebühr. Berechne den Kurswert und die gesamten Kaufkosten.`,
          hint: "Kurswert = Stückzahl · Kurs. Kaufkosten = Kurswert + Ordergebühr.",
          fields: [
            { label: "Kurswert", answer: r.volume, unit: "€" },
            { label: "Kaufkosten", answer: r.total, unit: "€" },
          ],
          solution: `Kurswert = ${shares} · ${fmtInt(price)} = ${fmt(r.volume)} € · Kaufkosten = ${fmt(r.volume)} + ${fmtInt(fee)} = ${fmt(r.total)} €.`,
        };
      const dividend = pick(rng, [1, 1.2, 1.5, 2]);
      const t = stockTrade(shares, price, fee, dividend);
      return {
        prompt: `Du hältst ${shares} Aktien; die AG schüttet ${fmt(dividend)} € Dividende je Aktie aus. Der Kurs beträgt ${fmtInt(price)} €. Berechne die jährliche Dividende für deinen Bestand und die Dividendenrendite.`,
        hint: "Dividende = Stückzahl · Dividende je Aktie. Dividendenrendite = Dividende je Aktie : Kurs · 100 %.",
        fields: [
          { label: "Jährliche Dividende", answer: t.dividends, unit: "€" },
          { label: "Dividendenrendite", answer: t.yieldPct, unit: "%" },
        ],
        solution: `Dividende = ${shares} · ${fmt(dividend)} = ${fmt(t.dividends)} € · Rendite = ${fmt(dividend)} : ${fmtInt(price)} · 100 = ${fmt(t.yieldPct)} %.`,
      };
    }

    case "stockRisk": {
      const [single, fund, day] = pick(rng, [
        [10, 50, 40],
        [20, 50, 30],
        [10, 40, 50],
        [30, 40, 30],
        [20, 60, 20],
      ] as Array<[number, number, number]>);
      const shares = [single, fund, day];
      const expected = money(shares.reduce((s, p, i) => s + (p * STOCK_ASSETS[i].expected) / 100, 0));
      const worst = money(shares.reduce((s, p, i) => s + (p * STOCK_ASSETS[i].worst) / 100, 0));
      if (level === 1)
        return {
          prompt: `Ein Mix besteht aus ${single} % Einzelaktie (erwartet ${STOCK_ASSETS[0].expected} %, schlechtes Jahr ${fmt(STOCK_ASSETS[0].worst, 0)} %), ${fund} % Aktienfonds (erwartet ${STOCK_ASSETS[1].expected} %, schlechtes Jahr ${fmt(STOCK_ASSETS[1].worst, 0)} %) und ${day} % Tagesgeld (erwartet ${STOCK_ASSETS[2].expected} %, schlechtes Jahr ${fmt(STOCK_ASSETS[2].worst, 0)} %). Berechne die erwartete Rendite und den Verlust im schlechten Jahr in Prozent.`,
          hint: "Erwartet = Summe aus Anteil · erwartetem Wert. Schlechtes Jahr = Summe aus Anteil · schlechtem Wert (Vorzeichen beachten).",
          fields: [
            { label: "Erwartete Rendite", answer: expected, unit: "%" },
            { label: "Schlechtes Jahr", answer: worst, unit: "%" },
          ],
          solution: `Erwartet: ${shares.map((p, i) => `${weightText(p)} · ${STOCK_ASSETS[i].expected}`).join(" + ")} = ${fmt(expected)} % · schlechtes Jahr: ${shares.map((p, i) => `${weightText(p)} · (${fmt(STOCK_ASSETS[i].worst, 0)})`).join(" + ")} = ${fmt(worst)} %.`,
        };
      const reduction = money(worst - STOCK_ASSETS[0].worst);
      return {
        prompt: `Ein Mix besteht aus ${single} % Einzelaktie, ${fund} % Aktienfonds und ${day} % Tagesgeld. Modellwerte im schlechten Jahr: Einzelaktie ${fmt(STOCK_ASSETS[0].worst, 0)} %, Aktienfonds ${fmt(STOCK_ASSETS[1].worst, 0)} %, Tagesgeld ${fmt(STOCK_ASSETS[2].worst, 0)} %. Berechne das schlechte Jahr des Mixes und um wie viele Prozentpunkte es besser ist als eine reine Einzelaktie.`,
        hint: "Schlechtes Jahr = Summe aus Anteil · schlechtem Wert. Verbesserung = schlechtes Jahr Mix − schlechtes Jahr Einzelaktie.",
        fields: [
          { label: "Schlechtes Jahr Mix", answer: worst, unit: "%" },
          { label: "Besser als Einzelaktie", answer: reduction, unit: "Prozentpunkte" },
        ],
        solution: `Mix: ${shares.map((p, i) => `${weightText(p)} · (${fmt(STOCK_ASSETS[i].worst, 0)})`).join(" + ")} = ${fmt(worst)} % · Verbesserung = ${fmt(worst)} − (${fmt(STOCK_ASSETS[0].worst, 0)}) = ${fmt(reduction)} Prozentpunkte.`,
      };
    }

    case "disputeCosts": {
      const value = pick(rng, [1000, 1500, 2000, 3000, 4000, 5000]);
      const fee = courtFee1(value);
      const klage = klageCost(value);
      const mahn = mahnCost(value);
      if (level === 1)
        return {
          prompt: `Bei einem Streitwert von ${fmtInt(value)} € beträgt die 1,0-Gebühr ${fmt(fee)} € (GKG Anlage 2). Berechne die Gerichtskosten für das Klageverfahren (3,0-fach) und für das Mahnverfahren (0,5-fach, mindestens 38 €).`,
          hint: "Klage = 3,0 · 1,0-Gebühr. Mahnverfahren = 0,5 · 1,0-Gebühr, mindestens 38 €.",
          fields: [
            { label: "Gerichtskosten Klage", answer: klage, unit: "€" },
            { label: "Gerichtskosten Mahnverfahren", answer: mahn, unit: "€" },
          ],
          solution: `Klage = 3 · ${fmt(fee)} = ${fmt(klage)} € · Mahnverfahren = 0,5 · ${fmt(fee)} = ${fmt(money(0.5 * fee))} €, mindestens 38 € → ${fmt(mahn)} €.`,
        };
      const anwalt = pick(rng, [350, 400, 450, 500]);
      const risk = money(klage + 2 * anwalt);
      const saving = money(risk - mahn);
      return {
        prompt: `Streitwert ${fmtInt(value)} €, 1,0-Gebühr ${fmt(fee)} €. Du verlierst die Klage (3,0-Gebühr). Die eigenen Anwaltskosten von angenommen ${fmtInt(anwalt)} € trägst du ohnehin, die der Gegenseite (ebenfalls ${fmtInt(anwalt)} €) musst du nach § 91 ZPO erstatten. Berechne dein gesamtes Kostenrisiko und wie viel günstiger das Mahnverfahren (0,5-Gebühr, mind. 38 €, ohne Anwalt) gewesen wäre.`,
        hint: "Kostenrisiko = Klagekosten + 2 · Anwaltskosten. Ersparnis = Kostenrisiko − Mahnverfahrenskosten.",
        fields: [
          { label: "Kostenrisiko bei Niederlage", answer: risk, unit: "€" },
          { label: "Günstiger mit Mahnverfahren", answer: saving, unit: "€" },
        ],
        solution: `Klage = 3 · ${fmt(fee)} = ${fmt(klage)} € · Risiko = ${fmt(klage)} + 2 · ${fmtInt(anwalt)} = ${fmt(risk)} € · Mahnverfahren = ${fmt(mahn)} € · Ersparnis = ${fmt(risk)} − ${fmt(mahn)} = ${fmt(saving)} €.`,
      };
    }

    case "contractSum": {
      const quantity = pick(rng, [2, 3, 4, 5]);
      const price = pick(rng, [12.5, 15, 20, 25]);
      const discount = pick(rng, [10, 20]);
      const shipping = pick(rng, [4.9, 5.9]);
      const r = contractSum(quantity, price, discount, shipping);
      if (level === 1)
        return {
          prompt: `Du kaufst ${quantity} Fahrradlampen à ${fmt(price)} € mit ${discount} % Rabatt und ${fmt(shipping)} € Versand. Berechne den Rabatt in Euro und die gesamte Vertragssumme.`,
          hint: "Zwischensumme = Menge · Preis. Rabatt = Zwischensumme · Rabatt in % : 100. Gesamt = Zwischensumme − Rabatt + Versand.",
          fields: [
            { label: "Rabatt", answer: r.discount, unit: "€" },
            { label: "Vertragssumme", answer: r.total, unit: "€" },
          ],
          solution: `Zwischensumme = ${quantity} · ${fmt(price)} = ${fmt(r.net)} € · Rabatt = ${fmt(r.net)} · ${discount} : 100 = ${fmt(r.discount)} € · Gesamt = ${fmt(r.net)} − ${fmt(r.discount)} + ${fmt(shipping)} = ${fmt(r.total)} €.`,
        };
      const priceB = pick(rng, [11, 14, 18, 22]);
      const discountB = pick(rng, [0, 5, 15]);
      let shippingB = pick(rng, [0, 3.9, 6.9]);
      let rb = contractSum(quantity, priceB, discountB, shippingB);
      // Ein Gleichstand würde ein „günstigeres Angebot“ behaupten, das es nicht gibt.
      if (rb.total === r.total) {
        shippingB = money(shippingB + 1);
        rb = contractSum(quantity, priceB, discountB, shippingB);
      }
      const saving = money(Math.abs(r.total - rb.total));
      return {
        prompt: `Für ${quantity} Fahrradlampen gibt es zwei Angebote: A à ${fmt(price)} € mit ${discount} % Rabatt und ${fmt(shipping)} € Versand; B à ${fmt(priceB)} € mit ${discountB} % Rabatt und ${fmt(shippingB)} € Versand. Berechne beide Vertragssummen und die Ersparnis mit dem günstigeren Angebot.`,
        hint: "Je Angebot: Zwischensumme = Menge · Preis, Rabatt = Zwischensumme · Prozent : 100, Gesamt = Zwischensumme − Rabatt + Versand. Ersparnis = Differenz der Summen.",
        fields: [
          { label: "Vertragssumme A", answer: r.total, unit: "€" },
          { label: "Vertragssumme B", answer: rb.total, unit: "€" },
          { label: "Ersparnis", answer: saving, unit: "€" },
        ],
        solution: `A: ${fmt(r.net)} − ${fmt(r.discount)} + ${fmt(shipping)} = ${fmt(r.total)} € · B: ${fmt(rb.net)} − ${fmt(rb.discount)} + ${fmt(shippingB)} = ${fmt(rb.total)} € · Ersparnis = ${fmt(saving)} € mit Angebot ${r.total <= rb.total ? "A" : "B"}.`,
      };
    }

    case "productivityGain": {
      const before = pick(rng, [100, 120, 150]);
      const after = before + pick(rng, [40, 50, 60, 80]);
      const hours = 8;
      const prodBefore = productivity(before, hours);
      const prodAfter = productivity(after, hours);
      const gain = changePct(prodBefore, prodAfter);
      if (level === 1)
        return {
          prompt: `Vor einer Innovation fertigt ein Betrieb ${before} Stück in ${hours} Stunden, danach ${after} Stück in ${hours} Stunden. Berechne die Produktivität (Stück je Stunde) nachher und den Zuwachs in Prozent.`,
          hint: "Produktivität = Stück : Stunden. Zuwachs in % = (neu − alt) : alt · 100 %.",
          fields: [
            { label: "Stück je Stunde nachher", answer: prodAfter, unit: "Stück/Std." },
            { label: "Zuwachs", answer: gain, unit: "%" },
          ],
          solution: `Vorher ${before} : ${hours} = ${fmt(prodBefore)} Stück/Std. · nachher ${after} : ${hours} = ${fmt(prodAfter)} Stück/Std. · Zuwachs = (${fmt(prodAfter)} − ${fmt(prodBefore)}) : ${fmt(prodBefore)} · 100 = ${fmt(gain)} %.`,
        };
      const wage = pick(rng, [15, 18, 20]);
      const costBefore = unitLaborCost(wage, prodBefore);
      const costAfter = unitLaborCost(wage, prodAfter);
      const saving = money(costBefore - costAfter);
      return {
        prompt: `Ein Betrieb fertigt vor der Innovation ${before} Stück in ${hours} Stunden, danach ${after} Stück in ${hours} Stunden. Der Stundenlohn beträgt ${fmtInt(wage)} €. Berechne die Stückkosten der Arbeit vorher und nachher und die Ersparnis je Stück.`,
        hint: "Produktivität = Stück : Stunden. Stückkosten = Stundenlohn : Stück je Stunde. Ersparnis = Stückkosten vorher − nachher.",
        fields: [
          { label: "Stückkosten vorher", answer: costBefore, unit: "€" },
          { label: "Stückkosten nachher", answer: costAfter, unit: "€" },
          { label: "Ersparnis je Stück", answer: saving, unit: "€" },
        ],
        solution: `Vorher ${fmt(prodBefore)} Stück/Std., Kosten ${fmtInt(wage)} : ${fmt(prodBefore)} = ${fmt(costBefore)} € · nachher ${fmt(prodAfter)} Stück/Std., Kosten ${fmtInt(wage)} : ${fmt(prodAfter)} = ${fmt(costAfter)} € · Ersparnis = ${fmt(costBefore)} − ${fmt(costAfter)} = ${fmt(saving)} €.`,
      };
    }
  }
}
