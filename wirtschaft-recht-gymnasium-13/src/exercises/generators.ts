import { euro, fmt, money } from "../format";
import {
  currentAccount,
  defaultInterest,
  rateOfChange,
  realRate,
  reducedPrice,
  tariffMarket,
} from "../model/calculations";
import type { Exercise, Level, PracticeKind } from "../model/types";
import type { Rng } from "./rng";

const field = (label: string, value: number, unit: string) => ({ label, answer: money(value), unit });
const eu = (n: number) => `${fmt(n)} €`;
/** An amount with cents, for example "1.234,50 €". */
const ec = (n: number) => `${euro(n)} €`;
const pc = (n: number) => `${fmt(n)} %`;

type Generator = (rng: Rng, level: Level) => Exercise;

const generators: Record<PracticeKind, Generator> = {
  verzugszinsen: (rng, level) => {
    const base = rng.int(10, 40) / 10;
    const days = rng.int(20, 120);
    if (level === 1) {
      const amount = rng.int(8, 40) * 100;
      const rate = base + 5;
      const interest = defaultInterest(amount, base, 5, days);
      return {
        prompt: `Eine Verbraucherin zahlt eine Rechnung über ${eu(amount)} ${days} Tage zu spät; sie ist so lange in Verzug. Angenommener Basiszinssatz: ${pc(base)}. Berechne den Verzugszinssatz und die Verzugszinsen (Jahr mit 365 Tagen).`,
        fields: [field("Verzugszinssatz", rate, "%"), field("Verzugszinsen", interest, "€")],
        hint: "Ist ein Verbraucher beteiligt, gilt der Basiszinssatz plus fünf Prozentpunkte (§ 288 Abs. 1 BGB). Zinsen = Betrag · Zinssatz : 100 · Tage : 365.",
        solution: `Zinssatz: ${pc(base)} + 5 Prozentpunkte = ${pc(rate)}. Zinsen: ${eu(amount)} · ${fmt(rate)} : 100 · ${days} : 365 ≈ ${ec(interest)}.`,
      };
    }
    const amount = rng.int(20, 120) * 250;
    const rate = base + 9;
    const interest = defaultInterest(amount, base, 9, days);
    return {
      prompt: `Ein Großhändler liefert einem Hotel Möbel für ${eu(amount)}. Das Hotel zahlt erst ${days} Tage nach Eintritt des Verzugs. Angenommener Basiszinssatz: ${pc(base)}. Berechne die Verzugszinsen und den Gesamtbetrag, den der Händler einschließlich der gesetzlichen Pauschale verlangen kann.`,
      fields: [field("Verzugszinsen", interest, "€"), field("Gesamtforderung", amount + interest + 40, "€")],
      hint: "Ohne Verbraucher gelten bei Entgeltforderungen neun Prozentpunkte über dem Basiszinssatz und zusätzlich eine Pauschale von 40 € (§ 288 Abs. 2 und 5 BGB).",
      solution: `Zinssatz ${pc(rate)}. Zinsen: ${eu(amount)} · ${fmt(rate)} : 100 · ${days} : 365 ≈ ${ec(interest)}. Gesamt: ${eu(amount)} + ${ec(interest)} + 40 € = ${ec(amount + interest + 40)}.`,
    };
  },
  minderung: (rng, level) => {
    if (level === 1) {
      const worth = rng.int(8, 40) * 50;
      const price = worth - rng.int(0, 4) * 25;
      const actual = worth - rng.int(2, 8) * 25;
      const reduced = reducedPrice(price, worth, actual);
      return {
        prompt: `Ein Käufer zahlt ${eu(price)} für ein E-Bike-Zubehörset. Ohne Mangel wäre es ${eu(worth)} wert, mit dem Mangel nur ${eu(actual)}. Die Nacherfüllung ist gescheitert. Berechne den geminderten Kaufpreis und den Betrag, den der Verkäufer erstatten muss.`,
        fields: [field("Geminderter Kaufpreis", reduced, "€"), field("Erstattung", price - reduced, "€")],
        hint: "Geminderter Preis = Kaufpreis · wirklicher Wert : Wert ohne Mangel (§ 441 Abs. 3 BGB).",
        solution: `${eu(price)} · ${eu(actual)} : ${eu(worth)} ≈ ${ec(reduced)}. Erstattung: ${eu(price)} − ${ec(reduced)} = ${ec(price - reduced)}.`,
      };
    }
    const price = rng.int(20, 80) * 25;
    let share = rng.int(2, 12);
    if (share === 5) share = 6;
    const repair = (price * share) / 100;
    const reduced = reducedPrice(price, price, price - repair);
    return {
      prompt: `Ein Sofa kostet ${eu(price)}, sein Wert entspricht dem Preis. Ein Polsterfehler lässt sich für ${ec(repair)} beheben; zwei Reparaturversuche des Händlers sind gescheitert. Der Wert mit Mangel wird auf Preis minus Reparaturkosten geschätzt. Berechne den geminderten Preis und den Anteil der Reparaturkosten am Kaufpreis.`,
      fields: [field("Geminderter Kaufpreis", reduced, "€"), field("Reparaturkosten in % des Kaufpreises", share, "%")],
      hint: "Rechne zuerst den Wert mit Mangel aus. Für die Erheblichkeit vergleicht die Rechtsprechung die Beseitigungskosten mit dem Kaufpreis; als Richtwert gelten 5 %.",
      solution: `Wert mit Mangel: ${eu(price)} − ${ec(repair)} = ${ec(price - repair)}; geminderter Preis ${ec(reduced)}. Anteil: ${ec(repair)} : ${eu(price)} · 100 = ${pc(share)}. ${share > 5 ? "Über dem Richtwert: Der Mangel ist in der Regel erheblich, ein Rücktritt kommt in Betracht." : "Unter dem Richtwert: Der Mangel ist in der Regel unerheblich; es bleibt die Minderung."}`,
    };
  },
  tagessatz: (rng, level) => {
    if (level === 1) {
      const rate = rng.int(30, 150);
      const income = rate * 30;
      const units = rng.int(2, 24) * 5;
      return {
        prompt: `Ein Gericht verhängt ${units} Tagessätze. Der Angeklagte hat ein monatliches Nettoeinkommen von ${eu(income)}. Berechne die Höhe eines Tagessatzes und die Geldstrafe.`,
        fields: [field("Tagessatz", rate, "€"), field("Geldstrafe", units * rate, "€")],
        hint: "In der Regel ist der Tagessatz das Nettoeinkommen eines Tages: Monatseinkommen : 30 (§ 40 Abs. 2 StGB).",
        solution: `Tagessatz: ${eu(income)} : 30 = ${eu(rate)}. Geldstrafe: ${units} · ${eu(rate)} = ${eu(units * rate)}.`,
      };
    }
    const units = rng.int(2, 36) * 10;
    const low = rng.int(20, 60);
    const high = low + rng.int(30, 150);
    return {
      prompt: `Zwei Personen begehen gemeinsam dieselbe Tat mit gleicher Schuld und erhalten je ${units} Tagessätze. Person A verdient netto ${eu(low * 30)} im Monat, Person B ${eu(high * 30)}. Berechne beide Geldstrafen und die Ersatzfreiheitsstrafe, falls A nicht zahlt.`,
      fields: [
        field("Geldstrafe A", units * low, "€"),
        field("Geldstrafe B", units * high, "€"),
        field("Ersatzfreiheitsstrafe A", units / 2, "Tage"),
      ],
      hint: "Die Zahl der Tagessätze bleibt gleich, die Höhe folgt dem Einkommen. Zwei Tagessätze entsprechen einem Tag Ersatzfreiheitsstrafe (§ 43 StGB).",
      solution: `A: ${units} · ${eu(low)} = ${eu(units * low)}. B: ${units} · ${eu(high)} = ${eu(units * high)}. Ersatzfreiheitsstrafe: ${units} : 2 = ${fmt(units / 2)} Tage.`,
    };
  },
  inflation: (rng, level) => {
    if (level === 1) {
      const before = rng.int(1000, 1300) / 10;
      const after = Math.round(before * (1 + rng.int(5, 60) / 1000) * 10) / 10;
      const rate = rateOfChange(before, after);
      return {
        prompt: `Der Verbraucherpreisindex steigt binnen eines Jahres von ${fmt(before)} auf ${fmt(after)}. Berechne die Inflationsrate und den Preis eines Warenkorbs, der vorher 500 € kostete.`,
        fields: [field("Inflationsrate", rate, "%"), field("Neuer Preis des Warenkorbs", (500 * after) / before, "€")],
        hint: "Inflationsrate = (neuer Index − alter Index) : alter Index · 100. Der Warenkorb verteuert sich um denselben Prozentsatz.",
        solution: `(${fmt(after)} − ${fmt(before)}) : ${fmt(before)} · 100 ≈ ${pc(money(rate))}. Neuer Preis: 500 € · ${fmt(after)} : ${fmt(before)} ≈ ${ec((500 * after) / before)}.`,
      };
    }
    const wage = rng.int(10, 60) / 10;
    let inflation = rng.int(10, 70) / 10;
    if (Math.abs(inflation - wage) < 0.2) inflation += 0.5;
    const salary = rng.int(20, 40) * 100;
    const real = realRate(wage, inflation);
    return {
      prompt: `Eine Beschäftigte verdient ${eu(salary)} netto im Monat. Ihr Lohn steigt um ${pc(wage)}, die Preise steigen um ${pc(inflation)}. Berechne die genaue Veränderung des Reallohns und die Kaufkraft des neuen Lohns in Preisen des Vorjahres.`,
      fields: [field("Reallohnänderung", real, "%"), field("Kaufkraft des neuen Lohns", (salary * (1 + wage / 100)) / (1 + inflation / 100), "€")],
      hint: "Reallohnänderung = (1 + Lohnänderung) : (1 + Inflationsrate) − 1. Teile den neuen Lohn durch (1 + Inflationsrate).",
      solution: `Neuer Lohn: ${ec(salary * (1 + wage / 100))}. In Vorjahrespreisen: ${ec((salary * (1 + wage / 100)) / (1 + inflation / 100))}. Reallohn: ${fmt(1 + wage / 100)} : ${fmt(1 + inflation / 100)} − 1 ≈ ${pc(money(real))}; ${real < 0 ? "die Kaufkraft sinkt trotz Lohnerhöhung." : "die Kaufkraft steigt."}`,
    };
  },
  realzins: (rng, level) => {
    if (level === 1) {
      const saving = rng.int(4, 40) * 500;
      const nominal = rng.int(4, 16) / 4;
      const inflation = rng.int(4, 24) / 4;
      return {
        prompt: `Du legst ${eu(saving)} für ein Jahr zu ${pc(nominal)} an. Die Inflationsrate beträgt ${pc(inflation)}. Berechne den Realzins näherungsweise und die Kaufkraft deines Guthabens nach einem Jahr in heutigen Preisen.`,
        fields: [field("Realzins (Näherung)", nominal - inflation, "%"), field("Kaufkraft nach einem Jahr", (saving * (1 + nominal / 100)) / (1 + inflation / 100), "€")],
        hint: "Näherung: Nominalzins − Inflationsrate. Kaufkraft: Guthaben · (1 + Nominalzins) : (1 + Inflationsrate).",
        solution: `Realzins ≈ ${pc(nominal)} − ${pc(inflation)} = ${pc(nominal - inflation)}. Guthaben ${ec(saving * (1 + nominal / 100))}, in heutigen Preisen ${ec((saving * (1 + nominal / 100)) / (1 + inflation / 100))}.`,
      };
    }
    const target = rng.int(1, 4) / 2;
    const inflation = rng.int(10, 60) / 10;
    const loan = rng.int(2, 8) / 2 + 1;
    const required = ((1 + target / 100) * (1 + inflation / 100) - 1) * 100;
    return {
      prompt: `Eine Stiftung will real ${pc(target)} Zinsen erzielen; erwartet wird eine Inflationsrate von ${pc(inflation)}. Ein Unternehmen hat einen Kredit zu ${pc(loan)} Nominalzins. Berechne den genau erforderlichen Nominalzins der Stiftung und den genauen Realzins des Kredits.`,
      fields: [field("Erforderlicher Nominalzins", required, "%"), field("Realzins des Kredits", realRate(loan, inflation), "%")],
      hint: "Genau gilt (1 + Nominalzins) = (1 + Realzins) · (1 + Inflationsrate). Stelle die Formel jeweils um.",
      solution: `Nominalzins: ${fmt(1 + target / 100)} · ${fmt(1 + inflation / 100)} − 1 ≈ ${pc(money(required))}. Kredit: ${fmt(1 + loan / 100)} : ${fmt(1 + inflation / 100)} − 1 ≈ ${pc(money(realRate(loan, inflation)))}${realRate(loan, inflation) < 0 ? "; real verringert sich die Schuld." : "."}`,
    };
  },
  leistungsbilanz: (rng, level) => {
    const exports = rng.int(30, 50) * 5;
    const imports = rng.int(24, 46) * 5;
    const services = -rng.int(2, 30);
    const primary = rng.int(-10, 30);
    const secondary = -rng.int(3, 20);
    const goods = exports - imports;
    const balance = currentAccount(goods, services, primary, secondary);
    const setup = `Modellland in Mrd. €: Warenexporte ${exports}, Warenimporte ${imports}, Saldo der Dienstleistungen ${fmt(services)}, Saldo der Primäreinkommen ${fmt(primary)}, Saldo der Sekundäreinkommen ${fmt(secondary)}.`;
    if (level === 1) {
      return {
        prompt: `${setup} Berechne den Saldo des Warenhandels und den Leistungsbilanzsaldo.`,
        fields: [field("Saldo des Warenhandels", goods, "Mrd. €"), field("Leistungsbilanzsaldo", balance, "Mrd. €")],
        hint: "Warenhandel = Exporte − Importe. Addiere danach alle vier Teilsalden mit ihren Vorzeichen.",
        solution: `Warenhandel: ${exports} − ${imports} = ${fmt(goods)} Mrd. €. Leistungsbilanz: ${fmt(goods)} + (${fmt(services)}) + (${fmt(primary)}) + (${fmt(secondary)}) = ${fmt(balance)} Mrd. €.`,
      };
    }
    const gdp = rng.int(10, 30) * 50;
    const travel = rng.int(2, 10);
    const interest = rng.int(1, 8);
    const after = balance - travel - interest;
    return {
      prompt: `${setup} Das BIP beträgt ${gdp} Mrd. €. Im Folgejahr steigen die Reiseausgaben ins Ausland um ${travel} Mrd. € und die Zinszahlungen an ausländische Gläubiger um ${interest} Mrd. €; alles andere bleibt gleich. Berechne den ursprünglichen Saldo in % des BIP und den neuen Leistungsbilanzsaldo.`,
      fields: [field("Saldo in % des BIP", (100 * balance) / gdp, "%"), field("Neuer Leistungsbilanzsaldo", after, "Mrd. €")],
      hint: "Reiseausgaben verschlechtern die Dienstleistungsbilanz, Zinszahlungen die Primäreinkommen.",
      solution: `Ursprünglich ${fmt(balance)} Mrd. € = ${pc(money((100 * balance) / gdp))} des BIP. Neu: ${fmt(balance)} − ${travel} − ${interest} = ${fmt(after)} Mrd. €.`,
    };
  },
  wechselkurs: (rng, level) => {
    if (level === 1) {
      const price = rng.int(4, 60) * 50;
      const before = rng.int(100, 115) / 100;
      const after = before + rng.int(3, 15) / 100;
      return {
        prompt: `Ein Hersteller verkauft eine Werkzeugmaschine für ${eu(price)} in die USA. Der Kurs steigt von 1 € = ${fmt(before)} US-$ auf 1 € = ${fmt(after)} US-$. Berechne den Preis in US-Dollar vorher und nachher.`,
        fields: [field("Preis vorher", price * before, "US-$"), field("Preis nachher", price * after, "US-$")],
        hint: "Bei Mengennotierung gilt: Preis in US-$ = Preis in € · Kurs.",
        solution: `Vorher: ${eu(price)} · ${fmt(before)} = ${fmt(money(price * before))} US-$. Nachher: ${eu(price)} · ${fmt(after)} = ${fmt(money(price * after))} US-$. Die Aufwertung verteuert das Produkt in den USA.`,
      };
    }
    const dollars = rng.int(50, 120);
    const before = rng.int(105, 125) / 100;
    const after = before - rng.int(5, 20) / 100;
    const change = rateOfChange(dollars / before, dollars / after);
    return {
      prompt: `Ein Barrel Rohöl kostet unverändert ${dollars} US-$. Der Euro wertet von 1 € = ${fmt(before)} US-$ auf 1 € = ${fmt(after)} US-$ ab. Berechne den neuen Preis in Euro und die prozentuale Veränderung des Europreises.`,
      fields: [field("Neuer Preis", dollars / after, "€"), field("Veränderung", change, "%")],
      hint: "Preis in € = Preis in US-$ : Kurs. Vergleiche danach alten und neuen Europreis.",
      solution: `Vorher: ${dollars} : ${fmt(before)} ≈ ${ec(dollars / before)}. Nachher: ${dollars} : ${fmt(after)} ≈ ${ec(dollars / after)}. Veränderung ≈ ${pc(money(change))}: Die Abwertung verteuert Importe und kann importierte Inflation auslösen.`,
    };
  },
  zoll: (rng, level) => {
    if (level === 1) {
      const dollars = rng.int(10, 80) * 10;
      const rate = rng.int(100, 125) / 100;
      const duty = rng.int(2, 25);
      const value = dollars / rate;
      return {
        prompt: `Ein Händler importiert Sportschuhe im Wert von ${dollars} US-$ je Karton. Kurs: 1 € = ${fmt(rate)} US-$. Auf den Warenwert in Euro wird ein Zoll von ${pc(duty)} erhoben. Berechne den Warenwert in Euro und den Preis je Karton einschließlich Zoll.`,
        fields: [field("Warenwert", value, "€"), field("Preis mit Zoll", value * (1 + duty / 100), "€")],
        hint: "Rechne zuerst in Euro um (Betrag in US-$ : Kurs), dann schlage den Zoll prozentual auf.",
        solution: `${dollars} : ${fmt(rate)} ≈ ${ec(value)}. Mit Zoll: ${ec(value)} · ${fmt(1 + duty / 100)} ≈ ${ec(value * (1 + duty / 100))}.`,
      };
    }
    const b = rng.int(4, 8);
    const d = rng.int(2, 6);
    const a = rng.int(15, 25) * 10;
    const autarky = a / (b + d);
    const world = rng.int(Math.max(1, Math.floor(autarky * 0.3)), Math.floor(autarky * 0.6));
    const tariff = rng.int(1, Math.max(1, Math.floor((autarky - world) * 0.6)));
    const market = tariffMarket(a, b, 0, d, world, tariff);
    return {
      prompt: `Inlandsnachfrage: ${a} − ${b} · Preis, Inlandsangebot: ${d} · Preis (Mengen in Tsd. Stück, Preise in €). Der Weltmarktpreis beträgt ${eu(world)}, der Staat erhebt einen Zoll von ${eu(tariff)} je Stück. Berechne die Importe und die Zolleinnahmen.`,
      fields: [field("Importe", market.imports, "Tsd. Stück"), field("Zolleinnahmen", market.revenue, "Tsd. €")],
      hint: "Der Inlandspreis ist Weltmarktpreis plus Zoll. Importe = Nachfrage − Inlandsangebot bei diesem Preis; Zolleinnahmen = Zoll · Importe.",
      solution: `Inlandspreis: ${eu(world + tariff)}. Nachfrage ${fmt(market.demand)}, Angebot ${fmt(market.supply)}, Importe ${fmt(market.imports)} Tsd. Stück. Einnahmen: ${eu(tariff)} · ${fmt(market.imports)} = ${fmt(market.revenue)} Tsd. €.`,
    };
  },
};

export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  return generators[kind](rng, level);
}
