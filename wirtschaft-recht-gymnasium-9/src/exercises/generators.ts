import { fmt } from "../format";
import type { Exercise, Level, NumericField, PracticeKind } from "../model/types";
import type { Rng } from "./rng";

const euros = (label: string, answer: number): NumericField => ({ label, answer, unit: "€" });
const percent = (label: string, answer: number): NumericField => ({ label, answer, unit: "%" });

export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  switch (kind) {
    case "preis": {
      const quantity = rng.int(3, 10) * 5;
      const fixedShare = rng.int(2, 6);
      const fixed = fixedShare * quantity;
      const material = rng.int(6, 12);
      const cost = fixedShare + material;
      if (level === 1)
        return {
          prompt: `Rechne bei ${fmt(fixed)} € Fixkosten, ${quantity} Aufträgen und ${material} € Material je Auftrag.`,
          hint: "Verteile die Fixkosten und addiere das Material.",
          fields: [euros("Stückkosten", cost), euros("Gesamtkosten", cost * quantity)],
          solution: `${fmt(fixed)} € : ${quantity} = ${fixedShare} € Fixkosten je Auftrag. Mit Material sind es ${cost} € je Auftrag und insgesamt ${fmt(cost * quantity)} €.`,
        };
      const extra = rng.int(2, 9);
      const price = material + extra;
      return {
        prompt: `Der Reparaturpreis beträgt ${price} €, das Material je Auftrag kostet ${material} €. Pro Woche fallen ${fmt(fixed)} € Fixkosten an. Bestimme das Ergebnis bei ${quantity} Aufträgen und die kleinste kostendeckende Auftragszahl.`,
        hint: "Bestimme, was je Auftrag nach dem Material übrig bleibt. Runde die benötigte Anzahl auf ganze Aufträge auf.",
        fields: [
          euros("Ergebnis", quantity * extra - fixed),
          {
            label: "Kleinste kostendeckende Anzahl",
            answer: Math.ceil(fixed / extra),
            unit: "Aufträge",
          },
        ],
        solution: `Je Auftrag bleiben ${extra} €. Das Ergebnis nach Fixkosten beträgt ${quantity} · ${extra} € − ${fmt(fixed)} € = ${fmt(quantity * extra - fixed)} €. Für Kostendeckung brauchst du aufgerundet ${Math.ceil(fixed / extra)} Aufträge.`,
      };
    }
    case "kapital": {
      const tools = rng.int(10, 20) * 40;
      const stock = rng.int(3, 6) * 20;
      const reserve = rng.int(4, 8) * 20;
      const need = tools + stock + reserve;
      const gap = rng.int(5, 14) * 20;
      const equity = need - gap;
      if (level === 1)
        return {
          prompt: `Werkzeug ${fmt(tools)} €, Vorrat ${stock} €, Reserve ${reserve} €, eigene Mittel ${fmt(equity)} €. Berechne Bedarf und Lücke.`,
          hint: "Bedarfspositionen addieren. Davon die eigenen Mittel abziehen.",
          fields: [euros("Kapitalbedarf", need), euros("Finanzierungslücke", gap)],
          solution: `Die drei Positionen ergeben ${fmt(need)} €. Abzüglich ${fmt(equity)} € fehlen ${gap} €.`,
        };
      const limit = gap - rng.int(1, 4) * 20;
      return {
        prompt: `Die Werkstatt hat ${fmt(equity)} € eigene Mittel und bekommt höchstens ${limit} € Kredit. Für Vorräte und die Reserve sind ${stock + reserve} € fest verplant. Wie viel darf Werkzeug höchstens kosten? Wie viel müsst ihr gegenüber dem ursprünglichen Werkzeugangebot von ${tools} € sparen?`,
        hint: "Stelle zuerst die verfügbaren Mittel der festen Verwendung gegenüber.",
        fields: [
          euros("Höchstpreis Werkzeug", equity + limit - stock - reserve),
          euros("Nötige Ersparnis", gap - limit),
        ],
        solution: `Eigene Mittel und Kredit ergeben ${fmt(equity + limit)} €. Nach Vorräten und Reserve bleiben ${equity + limit - stock - reserve} € für Werkzeug. Die Abweichung vom Angebot beträgt ${gap - limit} €.`,
      };
    }
    case "bilanz": {
      const assets = rng.int(10, 22) * 40;
      const stock = rng.int(2, 7) * 20;
      const bank = rng.int(4, 10) * 40;
      const total = assets + stock + bank;
      const debt = rng.int(6, 12) * 40;
      if (level === 1)
        return {
          prompt: `Werkzeug ${assets} €, Vorräte ${stock} €, Bank ${bank} €, Verbindlichkeiten ${debt} €. Bestimme Bilanzsumme und Eigenkapital.`,
          hint: "Die Aktivposten bestimmen die Summe. Fremdkapital abziehen.",
          fields: [euros("Bilanzsumme", total), euros("Eigenkapital", total - debt)],
          solution: `Die Aktivposten ergeben zusammen ${fmt(total)} €. Eigenkapital = ${fmt(total)} € − ${debt} € = ${fmt(total - debt)} €.`,
        };
      const repayment = rng.int(2, 6) * 20;
      return {
        prompt: `Aktiva: Werkzeug ${assets} €, Vorräte ${stock} €, Bank ${bank} €. Offene Verbindlichkeiten: ${debt} €. Jetzt bezahlt die Werkstatt ${repayment} € davon mit Bankguthaben. Bestimme die neue Bilanzsumme und die verbleibenden Verbindlichkeiten.`,
        hint: "Verfolge die Änderung auf beiden Bilanzseiten.",
        fields: [
          euros("Neue Bilanzsumme", total - repayment),
          euros("Verbleibende Verbindlichkeiten", debt - repayment),
        ],
        solution: `Bank und Verbindlichkeiten sinken je um ${repayment} €. Neue Bilanzsumme: ${fmt(total - repayment)} €. Schulden: ${debt - repayment} €.`,
      };
    }
    case "guv": {
      const revenue = rng.int(15, 30) * 40;
      const materials = rng.int(8, 15) * 20;
      const staff = rng.int(12, 19) * 30;
      const depreciation = rng.int(2, 7) * 20;
      const costs = materials + staff + depreciation;
      if (level === 1)
        return {
          prompt: `Umsatzerlöse ${fmt(revenue)} €, Materialaufwand ${materials} €, Personalaufwand ${staff} €, Abschreibung ${depreciation} €. Ermittle Aufwand und Gewinn oder Verlust mit Vorzeichen.`,
          hint: "Addiere die Aufwendungen und ziehe sie vom Ertrag ab.",
          fields: [euros("Aufwand", costs), euros("Ergebnis", revenue - costs)],
          solution: `Der Aufwand beträgt ${fmt(costs)} €. Ergebnis = ${fmt(revenue)} € − ${fmt(costs)} € = ${fmt(revenue - costs)} €.`,
        };
      const investment = rng.int(4, 10) * 20;
      const equity = rng.int(15, 30) * 40;
      const profit = revenue - costs;
      return {
        prompt: `Das Eigenkapital zu Jahresbeginn beträgt ${fmt(equity)} €. Nach einer Einlage von ${investment} € und dem Jahresabschluss sind es ${fmt(equity + investment + profit)} €. Es gab keine Entnahmen. Die Firma hatte ${fmt(revenue)} € Umsatz, keine anderen Erträge. Ermittle Ergebnis und Gesamtaufwand.`,
        hint: "Ziehe von der Eigenkapitaländerung die erfolgsneutrale Einlage ab.",
        fields: [euros("Jahresergebnis", profit), euros("Gesamtaufwand", costs)],
        solution: `Die Eigenkapitaländerung abzüglich ${investment} € Einlage ergibt ${fmt(profit)} € Ergebnis. Der Gesamtaufwand ergibt sich aus dem Umsatz minus Ergebnis und beträgt ${fmt(costs)} €.`,
      };
    }
    case "kennzahlen": {
      const start = rng.int(8, 15) * 100;
      const profit = rng.int(4, 13) * 20;
      const end = start + profit;
      const total = end + rng.int(6, 12) * 100;
      const revenue = rng.int(14, 30) * 100;
      const average = (start + end) / 2;
      if (level === 1)
        return {
          prompt: `Eigenkapital am Anfang ${fmt(start)} €, am Ende ${fmt(end)} €, Gesamtkapital am Ende ${fmt(total)} €, Jahresgewinn ${profit} €, Umsatz ${fmt(revenue)} €. Berechne die drei Kennzahlen auf zwei Dezimalstellen.`,
          hint: "Die Nenner sind Gesamtkapital, mittleres Eigenkapital und Umsatz.",
          fields: [
            percent("Eigenkapitalquote", (end / total) * 100),
            percent("Eigenkapitalrentabilität", (profit / average) * 100),
            percent("Umsatzrentabilität", (profit / revenue) * 100),
          ],
          solution: `Durchschnittliches Eigenkapital: ${fmt(average)} €. Eigenkapitalquote ${fmt((end / total) * 100)} %, Eigenkapitalrentabilität ${fmt((profit / average) * 100)} %, Umsatzrentabilität ${fmt((profit / revenue) * 100)} %.`,
        };
      const rate = rng.int(3, 12);
      const target = (revenue * rate) / 100;
      const maxCosts = revenue - target;
      return {
        prompt: `Die Werkstatt erwartet ${fmt(revenue)} € Umsatz. Ihr Ziel sind mindestens ${rate} % Umsatzrentabilität. Weitere Erträge fallen weg. Welcher Gewinn ist mindestens nötig? Wie hoch darf der Aufwand sein?`,
        hint: "Stelle Umsatzrentabilität = Gewinn : Umsatz · 100 nach dem Gewinn um.",
        fields: [euros("Mindestgewinn", target), euros("Höchster Aufwand", maxCosts)],
        solution: `${rate} % von ${fmt(revenue)} € ergibt ${fmt(target)} € Mindestgewinn. Umsatz minus Mindestgewinn ergibt ${fmt(maxCosts)} € höchstens tragbaren Aufwand.`,
      };
    }
  }
}
