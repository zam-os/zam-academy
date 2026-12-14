import { fmt, money } from "../format";
import {
  breakEven,
  capitalValue,
  financingBalance,
  gdp,
  percentage,
  profit,
} from "../model/calculations";
import type { Exercise, Level, PracticeKind } from "../model/types";
import type { Rng } from "./rng";

const field = (label: string, value: number, unit: string) => ({ label, answer: money(value), unit });
const eu = (n: number) => `${fmt(n)} €`;

type Generator = (rng: Rng, level: Level) => Exercise;

const generators: Record<PracticeKind, Generator> = {
  "break-even": (rng, level) => {
    const price = rng.int(28, 48);
    const variable = price - rng.int(8, 18);
    const fixed = rng.int(6, 12) * 500;
    if (level === 1) {
      const threshold = Math.ceil(breakEven(price, variable, fixed)!);
      return {
        prompt: `Ein Betrieb verkauft Trinkflaschen für je ${eu(price)}. Variable Kosten je Stück: ${eu(variable)}, Fixkosten: ${eu(fixed)}. Berechne Stückdeckungsbeitrag und kleinste kostendeckende Stückzahl.`,
        fields: [
          field("Stückdeckungsbeitrag", price - variable, "€"),
          field("Kleinste kostendeckende Menge", threshold, "Stück"),
        ],
        hint: "Teile die Fixkosten durch den Stückdeckungsbeitrag und runde die Stückzahl bei Bedarf auf.",
        solution: `${eu(price)} − ${eu(variable)} = ${eu(price - variable)} je Stück. ${eu(fixed)} : ${eu(price - variable)} ≈ ${fmt(fixed / (price - variable))} Stück. Ab ${fmt(threshold)} Stück sind die Kosten gedeckt.`,
      };
    }
    const tax = rng.int(2, 6);
    const quantity = rng.int(16, 44) * 20;
    const gain = profit(quantity, price, variable + tax, fixed);
    return {
      prompt: `Ein Werk verkauft LED-Leuchten für je ${eu(price)}, mit ${eu(variable)} variablen Stückkosten und ${eu(fixed)} Fixkosten. Neue Rücknahmepflichten erhöhen die variablen Stückkosten um ${eu(tax)}. Es sind höchstens ${fmt(quantity)} Verkäufe möglich. Berechne Absatzschwelle und größtmöglichen Gewinn.`,
      fields: [
        field("Kleinste kostendeckende Menge", Math.ceil(fixed / (price - variable - tax)), "Stück"),
        field("Maximaler Gewinn", gain, "€"),
      ],
      hint: "Addiere zuerst die Mehrkosten je Stück. Weil der neue Stückbeitrag positiv ist, steigt der Gewinn bis zur Absatzgrenze.",
      solution: `Neuer Stückbeitrag: ${eu(price - variable - tax)}. Gewinnschwelle: ${fmt(Math.ceil(fixed / (price - variable - tax)))} Stück. An der Absatzgrenze gilt ${fmt(quantity)} · ${eu(price - variable - tax)} − ${eu(fixed)} = ${eu(gain)}.`,
    };
  },
  kennzahlen: (rng, level) => {
    const sales = rng.int(30, 60) * 10000;
    const gain = rng.int(15, 40) * 1000;
    const equity = rng.int(8, 20) * 10000;
    const margin = percentage(gain, sales);
    if (level === 1) {
      return {
        prompt: `Ein Betrieb meldet ${eu(gain)} Gewinn, ${eu(sales)} Umsatz und ${eu(equity)} durchschnittliches Eigenkapital. Berechne Umsatz- und Eigenkapitalrentabilität.`,
        fields: [
          field("Umsatzrentabilität", margin, "%"),
          field("Eigenkapitalrentabilität", percentage(gain, equity), "%"),
        ],
        hint: "Teile den Gewinn jeweils durch den genannten Bezugswert. Gib das Ergebnis in Prozent an.",
        solution: `Umsatzrentabilität: ${fmt(margin)} %. Eigenkapitalrentabilität: ${fmt(percentage(gain, equity))} %. Der Gewinn ist gleich, die Bezugsgrößen unterscheiden sich.`,
      };
    }
    const oneOff = rng.int(4, 12) * 1000;
    return {
      prompt: `${eu(gain)} ausgewiesener Gewinn enthält ${eu(oneOff)} einmaligen Gewinn aus dem Verkauf einer Maschine. Der laufende Geschäftsumsatz beträgt ${eu(sales)} und enthält den Anlagenverkauf nicht. Berechne die unbereinigte und die bereinigte Umsatzrentabilität.`,
      fields: [
        field("Unbereinigte Rentabilität", margin, "%"),
        field("Bereinigte Rentabilität", percentage(gain - oneOff, sales), "%"),
      ],
      hint: "Korrigiere den Gewinn um den Einmaleffekt. Der ausdrücklich genannte Geschäftsumsatz bleibt gleich.",
      solution: `Unbereinigt: ${fmt(margin)} %. Bereinigt: ${eu(gain - oneOff)} Gewinn und damit ${fmt(percentage(gain - oneOff, sales))} %. Für Vergleiche mit anderen Jahren macht die Bereinigung den Sondereffekt sichtbar.`,
    };
  },
  investition: (rng, level) => {
    const purchase = rng.int(8, 17) * 5000;
    const cash = rng.int(14, 30) * 1000;
    if (level === 1) {
      return {
        prompt: `Eine Anlage kostet ${eu(purchase)}. Sie bringt jährlich ${eu(cash)} Netto-Rückfluss. Berechne die einfache Amortisationsdauer.`,
        fields: [field("Amortisationsdauer", purchase / cash, "Jahre")],
        hint: "Unterstelle einen konstanten Rückfluss und teile die Anschaffungsauszahlung durch den jährlichen Rückfluss.",
        solution: `${eu(purchase)} : ${eu(cash)} ≈ ${fmt(purchase / cash)} Jahre.`,
      };
    }
    const years = rng.int(5, 8);
    const lost = rng.int(3, 7) * 1000;
    const adjusted = cash - lost;
    const balance = adjusted * years - purchase;
    return {
      prompt: `Ein Betrieb plant mit ${eu(purchase)} Anschaffungsauszahlung, ${years} Jahren Nutzung ohne Restwert und ${eu(cash)} Jahresrückfluss. Bei schwächerem Absatz fallen jährlich ${eu(lost)} davon weg. Berechne die statische Amortisationsdauer und den Zahlungssaldo zum Nutzungsende im ungünstigen Fall.`,
      fields: [
        field("Rechnerische Amortisationsdauer", purchase / adjusted, "Jahre"),
        field("Saldo zum Nutzungsende", balance, "€"),
      ],
      hint: "Verringere zuerst den Netto-Rückfluss. Ziehe die Anfangsauszahlung vom gesamten Rückfluss ab.",
      solution: `Jahresrückfluss ${eu(adjusted)}, rechnerische Amortisation ${fmt(purchase / adjusted)} Jahre. Nach ${years} Jahren verbleiben ${eu(balance)}. ${balance < 0 ? "Die Anlage amortisiert sich während der Nutzung nicht." : "Die Anlage deckt ihre Anschaffungsauszahlung innerhalb der Nutzungsdauer."}`,
    };
  },
  kapitalwert: (rng, level) => {
    const purchase = rng.int(15, 24) * 1000;
    const first = rng.int(10, 15) * 1000;
    const second = rng.int(11, 16) * 1000;
    const rate = rng.int(4, 10);
    const baseline = capitalValue(purchase, rate, [first, second]);
    const setup = `Heute werden ${eu(purchase)} investiert. Am Ende von Jahr 1 kommen ${eu(first)}, am Ende von Jahr 2 ${eu(second)} zurück. Kalkulationszins: ${rate} %.`;
    if (level === 1) {
      return {
        prompt: `${setup} Berechne den Barwert der Zahlung am Ende von Jahr 2 und den Kapitalwert.`,
        fields: [
          field("Barwert Jahr 2", second / (1 + rate / 100) ** 2, "€"),
          field("Kapitalwert", baseline, "€"),
        ],
        hint: "Teile die zweite Zahlung durch den quadrierten Zinsfaktor. Runde erst das Ergebnis.",
        solution: `Barwert Jahr 2: ${eu(second / (1 + rate / 100) ** 2)}. Barwert Jahr 1: ${eu(first / (1 + rate / 100))}. Beide Barwerte zusammen abzüglich Anschaffung ergeben ${eu(baseline)}.`,
      };
    }
    const delayed = capitalValue(purchase, rate, [0, first + second]);
    return {
      prompt: `${setup} Nun wird die erste Zahlung vollständig ins zweite Jahr verschoben. Berechne neuen Kapitalwert und Verlust an Kapitalwert.`,
      fields: [
        field("Neuer Kapitalwert", delayed, "€"),
        field("Verlust an Kapitalwert", baseline - delayed, "€"),
      ],
      hint: "Vorher wird die erste Zahlung einmal abgezinst, danach zweimal. Rechne den Unterschied mit ungerundeten Zwischenwerten.",
      solution: `Ursprünglicher Kapitalwert: ${eu(baseline)}. Nach der Verschiebung: ${eu(delayed)}. Abnahme: ${eu(baseline - delayed)}.`,
    };
  },
  bip: (rng, level) => {
    const c = rng.int(16, 28) * 10;
    const i = rng.int(4, 9) * 10;
    const g = rng.int(5, 11) * 10;
    const x = rng.int(7, 14) * 10;
    const m = rng.int(6, 15) * 10;
    const setup = `Modellland in Mrd. €: Konsum ${c}, Bruttoinvestitionen ${i}, Staatskonsum ${g}, Exporte ${x}, Importe ${m}.`;
    if (level === 1) {
      return {
        prompt: `${setup} Berechne Außenbeitrag und BIP.`,
        fields: [field("Außenbeitrag", x - m, "Mrd. €"), field("BIP", gdp(c, i, g, x, m), "Mrd. €")],
        hint: "Subtrahiere die Importe von den Exporten, auch wenn dieser Saldo negativ wird.",
        solution: `Außenbeitrag: ${x} − ${m} = ${fmt(x - m)} Mrd. €. BIP: ${fmt(gdp(c, i, g, x, m))} Mrd. €.`,
      };
    }
    const more = rng.int(4, 12);
    const imported = rng.int(2, more - 1);
    return {
      prompt: `${setup} Haushalte kaufen für zusätzlich ${more} Mrd. € ein. Davon sind ${imported} Mrd. € zusätzliche Importe. Alle anderen Posten bleiben gleich. Berechne neues BIP und BIP-Änderung.`,
      fields: [
        field("Neues BIP", gdp(c + more, i, g, x, m + imported), "Mrd. €"),
        field("BIP-Änderung", more - imported, "Mrd. €"),
      ],
      hint: "Verändere gleichzeitig privaten Konsum und Importe.",
      solution: `Der Konsum steigt um ${more} Mrd. €, der Außenbeitrag fällt um ${imported} Mrd. €. Das BIP steigt um ${more - imported} Mrd. € auf ${fmt(gdp(c + more, i, g, x, m + imported))} Mrd. €.`,
    };
  },
  arbeitsmarkt: (rng, level) => {
    const people = rng.int(12, 24) * 1000;
    const unemployed = rng.int(8, 20) * 50;
    const initial = percentage(unemployed, people);
    if (level === 1) {
      return {
        prompt: `In einer Region sind ${fmt(unemployed)} von ${fmt(people)} zivilen Erwerbspersonen registriert arbeitslos. Berechne die Arbeitslosenquote.`,
        fields: [field("Arbeitslosenquote", initial, "%")],
        hint: "Teile durch alle zivilen Erwerbspersonen, einschließlich der Arbeitslosen.",
        solution: `${fmt(unemployed)} : ${fmt(people)} · 100 ≈ ${fmt(initial)} %.`,
      };
    }
    const drop = rng.int(1, 4) * 50;
    const next = percentage(unemployed - drop, people - drop);
    return {
      prompt: `Von ${fmt(people)} zivilen Erwerbspersonen sind ${fmt(unemployed)} registriert arbeitslos. ${fmt(drop)} Arbeitslose ziehen weg und fallen aus der Statistik. Berechne die neue Quote und ihre Veränderung in Prozentpunkten (neu minus alt).`,
      fields: [field("Neue Quote", next, "%"), field("Veränderung", next - initial, "Prozentpunkte")],
      hint: "Verringere Zähler und Nenner. Subtrahiere die alte Quote erst nach der Berechnung der neuen.",
      solution: `Die Quote sinkt von ${fmt(initial)} % auf ${fmt(next)} %, Die Veränderung (neu minus alt) beträgt ${fmt(next - initial)} Prozentpunkte. Zusätzliche Beschäftigung entsteht im Modell dadurch nicht.`,
    };
  },
  rente: (rng, level) => {
    const workers = rng.int(16, 23) * 20;
    const contribution = rng.int(26, 34) * 10;
    const recipients = rng.int(10, 14) * 10;
    const benefit = 1000;
    if (level === 1) {
      return {
        prompt: `Modell zur Umlagefinanzierung: ${fmt(workers)} Personen zahlen je ${eu(contribution)} ein. ${fmt(recipients)} Personen erhalten je ${eu(benefit)}. Berechne Einnahmen und Saldo.`,
        fields: [
          field("Einnahmen", workers * contribution, "€"),
          field("Saldo", financingBalance(workers, contribution, recipients, benefit), "€"),
        ],
        hint: "Einnahmen = Zahl der Beitragszahlenden mal Beitrag. Saldo = Einnahmen minus Ausgaben.",
        solution: `${eu(workers * contribution)} Einnahmen minus ${eu(recipients * benefit)} Ausgaben ergeben ${eu(financingBalance(workers, contribution, recipients, benefit))}.`,
      };
    }
    const fewer = rng.int(1, 4) * 20;
    const needed = (recipients * benefit) / (workers - fewer);
    return {
      prompt: `Modell zur Umlage: Von ${fmt(workers)} Beitragszahlenden fallen ${fmt(fewer)} weg. ${fmt(recipients)} Renten zu je ${eu(benefit)} sind weiter zu finanzieren. Es gibt keine Zuschüsse. Berechne den erforderlichen rechnerischen Beitrag je verbliebener Person.`,
      fields: [field("Erforderlicher Beitrag", needed, "€")],
      hint: "Teile die gesamten unveränderten Ausgaben durch die neue Zahl der Beitragszahlenden.",
      solution: `${eu(recipients * benefit)} : ${fmt(workers - fewer)} ≈ ${eu(needed)} je Person. Andere Stellschrauben sind hier unverändert.`,
    };
  },
};

export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  return generators[kind](rng, level);
}
