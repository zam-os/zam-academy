import { euro, fmt, money } from "../format";
import { incomeTax, marginalRate } from "../labs/order";
import type { Exercise, Level, PracticeKind } from "../model/types";
import type { Rng } from "./rng";

const pick = <T>(rng: Rng, list: readonly T[]): T => list[rng.int(0, list.length - 1)];
const e = (value: number) => euro(money(value));
const n = (value: number) => fmt(money(value));
/** "a − b" with the real minus sign, also for a negative b. */
const minus = (a: number) => (a < 0 ? `− ${n(-a)}` : `+ ${n(a)}`);

const GOODS = ["Konzertkarten", "gebrauchte Fahrräder", "Nachhilfestunden", "Sneaker", "Bio-Äpfel in Kisten"] as const;
const POLLUTERS = ["Feuerwerksbatterien", "Einweggrills", "Heizpilze für Terrassen", "Kunststoffplanen"] as const;
const IMPORTS = ["Solarmodule", "Fahrradreifen", "Stahlrohre", "Turnschuhe", "Spielkonsolen"] as const;

/** Every task family of Wirtschaft und Recht 11, on two levels: guided (1) and transfer (2). */
export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  const task: Exercise = { prompt: "", hint: "", fields: [], solution: "" };
  const field = (label: string, answer: number, unit: string) => task.fields.push({ label, answer: money(answer), unit });
  switch (kind) {
    case "markt": {
      const good = pick(rng, GOODS);
      const price = rng.int(8, 30);
      const b = rng.int(2, 6);
      // Supply starts above a minimum price (x = c · p − d with d ≥ 10), so nothing is offered for free.
      const c = Math.max(rng.int(2, 6), Math.ceil(40 / price));
      const quantity = rng.int(3, Math.min(12, Math.floor((c * price - 10) / 10))) * 10;
      const a = quantity + b * price;
      const d = c * price - quantity;
      const qd = (p: number) => a - b * p;
      const qs = (p: number) => c * p - d;
      const equations = `Nachfrage: x = ${a} − ${b} · p, Angebot: x = ${c} · p ${minus(-d)} (p in €, x in Stück)`;
      if (level === 1) {
        const prices = [price - 4, price - 2, price, price + 2, price + 4].filter((p) => qs(p) >= 0 && qd(p) >= 0);
        task.table = { head: ["Preis in €", "Nachfrage in Stück", "Angebot in Stück"], rows: prices.map((p) => [p, qd(p), qs(p)]) };
        task.prompt = `Auf einem Markt für ${good} gilt: ${equations}. Lies aus der Tabelle Gleichgewichtspreis und Gleichgewichtsmenge ab und prüfe sie mit den Gleichungen.`;
        task.hint = "Im Gleichgewicht ist die nachgefragte Menge genauso groß wie die angebotene.";
        field("Gleichgewichtspreis", price, "€");
        field("Gleichgewichtsmenge", quantity, "Stück");
        task.solution = `Bei ${price} € werden ${a} − ${b} · ${price} = ${quantity} Stück nachgefragt und ${c} · ${price} ${minus(-d)} = ${quantity} Stück angeboten. Der Markt ist geräumt.`;
      } else {
        const k = rng.int(2, Math.min(5, Math.floor((quantity - 10) / c)));
        const cap = price - k;
        task.prompt = `Auf einem Markt für ${good} gilt: ${equations}. Der Staat legt einen Höchstpreis von ${cap} € fest. Berechne den Nachfrageüberhang und die Menge, die tatsächlich verkauft wird.`;
        task.hint = "Setze den Höchstpreis in beide Gleichungen ein. Verkauft wird nur, was angeboten wird.";
        field("Nachfrageüberhang", qd(cap) - qs(cap), "Stück");
        field("Verkaufte Menge", qs(cap), "Stück");
        task.solution = `Bei ${cap} € werden ${qd(cap)} Stück nachgefragt, aber nur ${qs(cap)} Stück angeboten. Der Nachfrageüberhang beträgt ${qd(cap) - qs(cap)} Stück; verkauft werden ${qs(cap)} Stück. Der Höchstpreis liegt unter dem Gleichgewichtspreis von ${price} € und führt zu Knappheit: Der Preis kann seine Ausgleichsfunktion nicht mehr erfüllen.`;
      }
      break;
    }
    case "pigou": {
      const good = pick(rng, POLLUTERS);
      // Both lines have slope 2, so a tax t per unit lowers the quantity by exactly t.
      const q0 = rng.int(30, 60);
      const low = rng.int(5, 15) * 2;
      const high = 2 * q0 + low;
      const damage = rng.int(2, 9);
      const p0 = (q0 + low) / 2;
      const equations = `Nachfrage: x = ${high} − 2 · p, Angebot: x = 2 · p − ${low} (p in €, x in Tausend Stück)`;
      if (level === 1) {
        task.prompt = `Auf dem Markt für ${good} gilt: ${equations}. Jedes Stück verursacht ${damage} € Umweltschaden, den weder Käufer noch Hersteller tragen. Berechne die Marktmenge ohne staatlichen Eingriff und den gesamten externen Schaden.`;
        task.hint = "Setze Angebot und Nachfrage gleich und bestimme p. Den Schaden erhältst du aus Menge mal Schaden je Stück.";
        field("Marktmenge", q0, "Tsd. Stück");
        field("Externer Schaden", q0 * damage, "Tsd. €");
        task.solution = `${high} − 2 · p = 2 · p − ${low} ergibt 4 · p = ${high + low}, also p = ${e(p0)} €. Die Menge ist ${high} − 2 · ${e(p0)} = ${q0} Tausend Stück. Schaden: ${q0} · ${damage} € = ${q0 * damage} Tausend €. Diesen Schaden tragen Dritte; im Preis taucht er nicht auf.`;
      } else {
        const q1 = q0 - damage;
        const p1 = (high + low + 2 * damage) / 4;
        task.prompt = `Auf dem Markt für ${good} gilt: ${equations}. Jedes Stück verursacht ${damage} € Umweltschaden. Der Staat erhebt eine Steuer je Stück in Höhe dieses Schadens bei den Herstellern; ihr Angebot lautet dann x = 2 · (p − ${damage}) − ${low}. Berechne die neue Marktmenge und die Steuereinnahmen.`;
        task.hint = "Setze das neue Angebot mit der Nachfrage gleich. Steuereinnahmen = Steuer je Stück · neue Menge.";
        field("Neue Marktmenge", q1, "Tsd. Stück");
        field("Steuereinnahmen", damage * q1, "Tsd. €");
        task.solution = `${high} − 2 · p = 2 · p − ${2 * damage + low} ergibt p = ${e(p1)} €. Neue Menge: ${high} − 2 · ${e(p1)} = ${q1} Tausend Stück, ${damage} Tausend weniger als ohne Steuer. Einnahmen: ${damage} € · ${q1} = ${damage * q1} Tausend €. Die Steuer internalisiert den externen Effekt: Wer das Gut kauft, zahlt jetzt auch für den Schaden.`;
      }
      break;
    }
    case "steuer": {
      const tariff = "Modelltarif: Bis 12 000 € steuerfrei; jeder Euro von 12 000 € bis 30 000 € mit 15 %, von 30 000 € bis 60 000 € mit 30 %, darüber mit 42 %.";
      if (level === 1) {
        const income = rng.int(16, 58) * 1000;
        const tax = incomeTax(income);
        const zone2 = Math.min(income, 30000) - 12000;
        const zone3 = Math.max(0, income - 30000);
        task.prompt = `${tariff} Berechne für ein zu versteuerndes Einkommen von ${fmt(income)} € die Einkommensteuer und den Durchschnittssteuersatz.`;
        task.hint = "Zerlege das Einkommen in die Stufen und besteuere jeden Teil mit seinem Satz. Durchschnittssteuersatz = Steuer : Einkommen · 100.";
        field("Einkommensteuer", tax, "€");
        field("Durchschnittssteuersatz", (tax / income) * 100, "%");
        task.solution = `${fmt(zone2)} € · 15 % = ${e(zone2 * 0.15)} €${zone3 ? ` und ${fmt(zone3)} € · 30 % = ${e(zone3 * 0.3)} €` : ""}. Steuer: ${e(tax)} €. Durchschnittssteuersatz: ${e(tax)} : ${fmt(income)} · 100 ≈ ${n((tax / income) * 100)} %. Der Grenzsteuersatz beträgt ${marginalRate(income)} %.`;
      } else {
        const before = rng.int(50, 59) * 1000;
        const raise = rng.int(2, 9) * 1000;
        const after = before + raise;
        const extra = incomeTax(after) - incomeTax(before);
        task.prompt = `${tariff} Ein zu versteuerndes Einkommen steigt durch eine Beförderung von ${fmt(before)} € auf ${fmt(after)} €. Berechne die zusätzliche Einkommensteuer und wie viel vom Zuwachs nach Steuer bleibt. Beurteile die Aussage: „Wer über 60 000 € kommt, zahlt auf das ganze Einkommen 42 %.“`;
        task.hint = "Rechne die Steuer für beide Einkommen aus oder besteuere nur den Zuwachs mit den Sätzen seiner Stufen.";
        field("Zusätzliche Einkommensteuer", extra, "€");
        field("Vom Zuwachs bleiben", raise - extra, "€");
        const below = Math.max(0, Math.min(after, 60000) - before);
        const above = Math.max(0, after - 60000);
        task.solution = `Vom Zuwachs liegen ${fmt(below)} € in der 30-%-Stufe${above ? ` und ${fmt(above)} € in der 42-%-Stufe` : ""}: ${below ? `${fmt(below)} € · 30 % = ${e(below * 0.3)} €` : ""}${below && above ? " plus " : ""}${above ? `${fmt(above)} € · 42 % = ${e(above * 0.42)} €` : ""}. Zusätzliche Steuer: ${e(extra)} €, es bleiben ${e(raise - extra)} €. Die Aussage ist falsch: 42 % gelten nur für die Euro über 60 000 €; der Durchschnittssteuersatz liegt bei ${fmt(after)} € erst bei ${n((incomeTax(after) / after) * 100)} %.`;
      }
      break;
    }
    case "kreislauf": {
      const c = rng.int(18, 30) * 10;
      const i = rng.int(5, 10) * 10;
      const g = rng.int(6, 12) * 10;
      // G − T between −20 and 30 and X − M between −20 and 40 keep the saving of the households positive.
      const t = g - rng.int(-2, 3) * 10;
      if (level === 1) {
        const y = c + i + g;
        const s = y - c - t;
        task.prompt = `In einer geschlossenen Volkswirtschaft mit Staat (Angaben in Mrd. €) konsumieren die Haushalte ${c}, die Unternehmen investieren ${i}, der Staat kauft für ${g} ein und erhält ${t} an Steuern und Abgaben. Berechne das Einkommen der Haushalte und ihre Ersparnis.`;
        task.hint = "Einkommen Y = C + I + G. Ersparnis S = Y − C − T.";
        field("Einkommen", y, "Mrd. €");
        field("Ersparnis", s, "Mrd. €");
        task.solution = `Y = ${c} + ${i} + ${g} = ${y} Mrd. €. S = ${y} − ${c} − ${t} = ${s} Mrd. €. Probe: S = I + (G − T) = ${i} ${minus(g - t)} = ${s}. ${g > t ? "Ein Teil der Ersparnis finanziert das Staatsdefizit." : g < t ? "Der Staat hat einen Überschuss und gibt den Banken Geld für Investitionen zurück." : "Der Staatshaushalt ist ausgeglichen; die Ersparnis finanziert genau die Investitionen."}`;
      } else {
        const x = rng.int(6, 14) * 10;
        const m = x - rng.int(-2, 4) * 10;
        const y = c + i + g + x - m;
        const s = y - c - t;
        task.prompt = `In einer offenen Volkswirtschaft (Angaben in Mrd. €) konsumieren die Haushalte ${c}, die Unternehmen investieren ${i}, der Staat gibt ${g} aus und nimmt ${t} ein. Das Ausland kauft Waren für ${x}, das Inland importiert für ${m}. Berechne den Außenbeitrag und die Ersparnis der Haushalte. Erkläre, wofür die Ersparnis verwendet wird.`;
        task.hint = "Außenbeitrag = X − M. Y = C + I + G + (X − M), S = Y − C − T.";
        field("Außenbeitrag", x - m, "Mrd. €");
        field("Ersparnis", s, "Mrd. €");
        task.solution = `Außenbeitrag: ${x} − ${m} = ${n(x - m)} Mrd. €. Y = ${c} + ${i} + ${g} ${minus(x - m)} = ${y}. S = ${y} − ${c} − ${t} = ${n(s)} Mrd. €. Probe: S = I + (G − T) + (X − M) = ${i} ${minus(g - t)} ${minus(x - m)} = ${n(s)}. ${x > m ? "Ein Teil der Ersparnis fließt als Kredit ins Ausland." : x < m ? "Das Ausland finanziert einen Teil der Investitionen mit." : "Die Ersparnis bleibt im Inland."}`;
      }
      break;
    }
    case "bip": {
      const goods = ["Pizzen", "Haarschnitte"] as const;
      const p1 = [rng.int(8, 12), rng.int(18, 26)];
      const q1 = [rng.int(20, 40) * 10, rng.int(10, 25) * 10];
      const p2 = p1.map((p) => p + rng.int(0, 3));
      const q2 = q1.map((q) => q + rng.int(-3, 5) * 10);
      const sum = (prices: number[], quantities: number[]) => prices[0] * quantities[0] + prices[1] * quantities[1];
      const base = sum(p1, q1);
      const nominal = sum(p2, q2);
      const real = sum(p1, q2);
      task.table = {
        head: ["Gut", "Preis Jahr 1 in €", "Menge Jahr 1", "Preis Jahr 2 in €", "Menge Jahr 2"],
        rows: goods.map((good, k) => [good, p1[k], q1[k], p2[k], q2[k]]),
      };
      if (level === 1) {
        task.prompt = "Eine Modellvolkswirtschaft stellt nur zwei Güter her. Berechne das nominale BIP im Jahr 2 und das reale BIP im Jahr 2 in Preisen des Jahres 1.";
        task.hint = "Nominal: Preise und Mengen des Jahres 2. Real: Mengen des Jahres 2 mit den Preisen des Jahres 1.";
        field("Nominales BIP Jahr 2", nominal, "€");
        field("Reales BIP Jahr 2", real, "€");
        task.solution = `Nominal: ${p2[0]} · ${q2[0]} + ${p2[1]} · ${q2[1]} = ${fmt(nominal)} €. Real: ${p1[0]} · ${q2[0]} + ${p1[1]} · ${q2[1]} = ${fmt(real)} €. Der Unterschied geht allein auf Preisänderungen zurück.`;
      } else {
        const nominalGrowth = (nominal / base - 1) * 100;
        const realGrowth = (real / base - 1) * 100;
        task.prompt = "Eine Zeitung meldet: „Die Wirtschaft ist kräftig gewachsen.“ Prüfe die Meldung für diese Modellvolkswirtschaft: Berechne das nominale und das reale Wachstum vom Jahr 1 zum Jahr 2 in Prozent auf zwei Nachkommastellen.";
        task.hint = "BIP Jahr 1 = Preise und Mengen des Jahres 1. Wachstum = (neu : alt − 1) · 100. Real: Mengen des Jahres 2 zu Preisen des Jahres 1.";
        field("Nominales Wachstum", nominalGrowth, "%");
        field("Reales Wachstum", realGrowth, "%");
        task.solution = `BIP Jahr 1: ${fmt(base)} €. Nominal Jahr 2: ${fmt(nominal)} €, Wachstum ${n(nominalGrowth)} %. Real Jahr 2: ${fmt(real)} €, Wachstum ${n(realGrowth)} %. ${realGrowth < 0 ? "Real ist die Wirtschaft geschrumpft; die Meldung täuscht, weil sie Preissteigerungen mitzählt." : realGrowth < nominalGrowth ? "Ein Teil des nominalen Wachstums besteht nur aus Preissteigerungen; aussagekräftig ist das reale Wachstum." : "Die Preise sind nicht gestiegen; nominales und reales Wachstum stimmen überein."}`;
      }
      break;
    }
    case "ricardo": {
      const fast = [2, 3, 4, 5] as const;
      const slow = [6, 10, 12] as const;
      if (level === 1) {
        // Land A is faster at both goods; the ratios differ unless the draw matches by chance.
        const ax = pick(rng, fast);
        const ay = pick(rng, fast);
        let bx = pick(rng, slow);
        const by = pick(rng, [6, 10, 12, 15] as const);
        if (bx / by === ax / ay) bx = bx === 12 ? 10 : 12;
        const okA = ax / ay;
        const okB = bx / by;
        task.prompt = `Land A braucht für eine Tonne Weizen ${ax} Arbeitsstunden und für ein Fahrrad ${ay} Stunden. Land B braucht für eine Tonne Weizen ${bx} Stunden und für ein Fahrrad ${by} Stunden. Berechne für beide Länder die Opportunitätskosten einer Tonne Weizen in Fahrrädern.`;
        task.hint = "Opportunitätskosten von 1 Tonne Weizen = Stunden für Weizen : Stunden für ein Fahrrad. So viele Fahrräder könnte das Land stattdessen bauen.";
        field("Opportunitätskosten Land A", okA, "Fahrräder");
        field("Opportunitätskosten Land B", okB, "Fahrräder");
        task.solution = `Land A: ${ax} : ${ay} ≈ ${n(okA)} Fahrräder je Tonne Weizen. Land B: ${bx} : ${by} ≈ ${n(okB)} Fahrräder. ${okA < okB ? "Land A verzichtet für Weizen auf weniger Fahrräder und sollte Weizen herstellen, Land B Fahrräder" : "Land B verzichtet für Weizen auf weniger Fahrräder und sollte Weizen herstellen, Land A Fahrräder"}, obwohl Land A bei beiden Gütern schneller ist.`;
      } else {
        const ax = pick(rng, fast);
        const bx = pick(rng, slow);
        const by = pick(rng, fast);
        const ay = pick(rng, slow);
        const hours = 120;
        const autarkyX = hours / 2 / ax + hours / 2 / bx;
        const autarkyY = hours / 2 / ay + hours / 2 / by;
        task.prompt = `Land A braucht für eine Tonne Weizen ${ax} Stunden und für ein Fahrrad ${ay} Stunden, Land B für eine Tonne Weizen ${bx} Stunden und für ein Fahrrad ${by} Stunden. Jedes Land hat ${hours} Arbeitsstunden. Ohne Handel teilt jedes Land seine Zeit hälftig auf beide Güter. Mit Handel spezialisiert sich jedes Land ganz auf das Gut, bei dem es schneller ist. Um wie viel steigt die gemeinsame Produktion bei beiden Gütern?`;
        task.hint = "Ohne Handel: je 60 Stunden pro Gut und Land. Mit Spezialisierung: Land A 120 Stunden Weizen, Land B 120 Stunden Fahrräder.";
        field("Mehr Weizen", hours / ax - autarkyX, "t");
        field("Mehr Fahrräder", hours / by - autarkyY, "Stück");
        task.solution = `Ohne Handel: Weizen 60 : ${ax} + 60 : ${bx} = ${n(autarkyX)} t, Fahrräder 60 : ${ay} + 60 : ${by} = ${n(autarkyY)} Stück. Mit Spezialisierung: Weizen 120 : ${ax} = ${n(hours / ax)} t, Fahrräder 120 : ${by} = ${n(hours / by)} Stück. Zuwachs: ${n(hours / ax - autarkyX)} t Weizen und ${n(hours / by - autarkyY)} Fahrräder. Jedes Land hat einen absoluten Kostenvorteil; durch Arbeitsteilung und Tausch können beide mehr konsumieren.`;
      }
      break;
    }
    case "zoll": {
      const good = pick(rng, IMPORTS);
      const b = rng.int(1, 3);
      const c = rng.int(1, 3);
      const world = rng.int(10, 20);
      const minimum = world - rng.int(3, 6);
      const home = world + rng.int(8, 14);
      const d = c * minimum;
      const a = (b + c) * home - d;
      const qd = (p: number) => a - b * p;
      const qs = (p: number) => c * p - d;
      const equations = `Nachfrage im Inland: x = ${a} − ${b} · p, Angebot der inländischen Hersteller: x = ${c} · p − ${d} (p in €, x in Tausend Stück)`;
      if (level === 1) {
        task.prompt = `Für ${good} gilt: ${equations}. Auf dem Weltmarkt kosten sie ${world} €, und es herrscht Freihandel. Berechne die inländische Produktion und die Importe.`;
        task.hint = "Setze den Weltmarktpreis in beide Gleichungen ein. Importe = Nachfrage − inländisches Angebot.";
        field("Inländische Produktion", qs(world), "Tsd. Stück");
        field("Importe", qd(world) - qs(world), "Tsd. Stück");
        task.solution = `Bei ${world} € fragen die Käufer ${a} − ${b} · ${world} = ${qd(world)} Tausend Stück nach. Inländische Hersteller bieten ${c} · ${world} − ${d} = ${qs(world)} Tausend Stück an. Importe: ${qd(world) - qs(world)} Tausend Stück.`;
      } else {
        const t = rng.int(2, home - world - 2);
        const price = world + t;
        const imports = qd(price) - qs(price);
        task.prompt = `Für ${good} gilt: ${equations}. Der Weltmarktpreis beträgt ${world} €. Die Regierung führt einen Zoll von ${t} € je Stück ein, um heimische Arbeitsplätze zu schützen. Berechne die Importe mit Zoll und die Zolleinnahmen. Nenne eine Folge für die Käufer.`;
        task.hint = "Mit Zoll gilt im Inland der Preis Weltmarktpreis + Zoll. Zolleinnahmen = Zoll · Importe.";
        field("Importe mit Zoll", imports, "Tsd. Stück");
        field("Zolleinnahmen", t * imports, "Tsd. €");
        task.solution = `Inlandspreis: ${world} € + ${t} € = ${price} €. Nachfrage: ${qd(price)}, inländisches Angebot: ${qs(price)} Tausend Stück. Importe: ${imports} Tausend Stück (vorher ${qd(world) - qs(world)}). Zolleinnahmen: ${t} € · ${imports} = ${t * imports} Tausend €. Die Käufer zahlen ${t} € mehr je Stück und kaufen ${qd(world) - qd(price)} Tausend Stück weniger.`;
      }
      break;
    }
    case "wechselkurs": {
      const rate = rng.int(19, 27) * 0.05;
      const r = euro(rate);
      if (level === 1) {
        const dollars = rng.int(4, 40) * 5;
        const euros = rng.int(20, 200) * 50;
        task.prompt = `Der Kurs lautet 1 € = ${r} US-$. Eine Spielkonsole kostet in den USA ${fmt(dollars)} $, ein Werkzeugkoffer aus Bayern ${fmt(euros)} €. Berechne den Preis der Konsole in Euro und den Preis des Koffers in Dollar.`;
        task.hint = "Dollar in Euro: Dollarbetrag : Kurs. Euro in Dollar: Eurobetrag · Kurs.";
        field("Konsole", dollars / rate, "€");
        field("Werkzeugkoffer", euros * rate, "US-$");
        task.solution = `${fmt(dollars)} $ : ${r} ≈ ${e(dollars / rate)} €. ${fmt(euros)} € · ${r} = ${e(euros * rate)} $.`;
      } else {
        const later = rate + rng.int(1, 4) * 0.05;
        const price = rng.int(20, 80) * 1000;
        const before = money(price / rate);
        const after = money(price / later);
        task.prompt = `Ein bayerischer Hersteller hat eine Maschine für ${fmt(price)} $ an einen Kunden in den USA verkauft; gezahlt wird in drei Monaten. Bei Vertragsschluss gilt 1 € = ${r} US-$, bei Zahlung 1 € = ${euro(later)} US-$. Berechne den Erlös in Euro bei Zahlung und die Veränderung gegenüber dem Erlös bei Vertragsschluss.`;
        task.hint = "Rechne den Dollarbetrag mit beiden Kursen in Euro um. Ein Rückgang ist negativ.";
        field("Erlös bei Zahlung", after, "€");
        field("Veränderung", after - before, "€");
        task.solution = `Bei Vertragsschluss: ${fmt(price)} $ : ${r} ≈ ${e(before)} €. Bei Zahlung: ${fmt(price)} $ : ${euro(later)} ≈ ${e(after)} €. Veränderung: ${e(after - before)} €. Der Euro hat aufgewertet, der Exporteur erhält für dieselben Dollar weniger Euro. Absichern kann er sich, indem er in Euro abrechnet oder den Kurs vorab festlegt.`;
      }
      break;
    }
    case "rendite": {
      if (level === 1) {
        const buy = rng.int(20, 120);
        const dividend = rng.int(2, 12) * 0.25;
        const sell = buy + rng.int(-12, 18);
        const shares = rng.int(2, 20) * 5;
        const gain = (sell - buy + dividend) * shares;
        task.prompt = `Du kaufst ${shares} Aktien zu je ${e(buy)} €. Nach einem Jahr erhältst du eine Dividende von ${e(dividend)} € je Aktie und verkaufst zu ${e(sell)} €. Berechne deinen Gewinn oder Verlust insgesamt (ohne Gebühren und Steuern) und die Rendite in Prozent.`;
        task.hint = "Ertrag je Aktie = Verkaufskurs − Kaufkurs + Dividende. Rendite = Ertrag : Kaufkurs · 100.";
        field("Gewinn oder Verlust", gain, "€");
        field("Rendite", ((sell - buy + dividend) / buy) * 100, "%");
        task.solution = `Je Aktie: ${e(sell)} € − ${e(buy)} € + ${e(dividend)} € = ${e(sell - buy + dividend)} €. Insgesamt: ${shares} · ${e(sell - buy + dividend)} € = ${e(gain)} €. Rendite: ${e(sell - buy + dividend)} : ${e(buy)} · 100 ≈ ${n(((sell - buy + dividend) / buy) * 100)} %. ${sell < buy ? "Der Kursverlust zeigt das Risiko von Aktien." : "Ob sich das wiederholt, ist offen: Kurse schwanken."}`;
      } else {
        const coupon = pick(rng, [1, 1.5, 2, 2.5, 3, 3.5, 4] as const);
        const quote = rng.int(90, 106);
        const years = rng.int(2, 8);
        const nominal = rng.int(1, 10) * 1000;
        const yieldRate = ((coupon + (100 - quote) / years) / quote) * 100;
        task.prompt = `Eine Anleihe über ${fmt(nominal)} € Nennwert zahlt ${fmt(coupon)} % Zinsen im Jahr und wird in ${years} Jahren zu 100 % zurückgezahlt. Du kaufst sie heute zu einem Kurs von ${quote} %. Berechne die Zinsen je Jahr und die Rendite nach der Faustformel (Zinssatz plus Kursgewinn je Jahr, bezogen auf den Kaufkurs).`;
        task.hint = "Zinsen = Nennwert · Zinssatz : 100. Rendite ≈ (Zinssatz + (100 − Kaufkurs) : Laufzeit) : Kaufkurs · 100.";
        field("Zinsen je Jahr", (nominal * coupon) / 100, "€");
        field("Rendite", yieldRate, "%");
        task.solution = `Zinsen: ${fmt(nominal)} € · ${fmt(coupon)} : 100 = ${e((nominal * coupon) / 100)} €. Kursgewinn je Jahr: (100 − ${quote}) : ${years} ≈ ${n((100 - quote) / years)} Prozentpunkte. Rendite ≈ (${fmt(coupon)} ${minus((100 - quote) / years)}) : ${quote} · 100 ≈ ${n(yieldRate)} %. ${quote > 100 ? "Wer über 100 % kauft, verliert bis zur Rückzahlung Kurswert: Die Rendite liegt unter dem Zinssatz." : quote < 100 ? "Wer unter 100 % kauft, gewinnt bis zur Rückzahlung Kurswert: Die Rendite liegt über dem Zinssatz." : "Beim Kauf zu 100 % entspricht die Rendite dem Zinssatz."}`;
      }
      break;
    }
    case "spiel": {
      if (level === 1) {
        const punish = rng.int(1, 4);
        const reward = punish + rng.int(2, 5);
        const temptation = reward + rng.int(1, 4);
        const sucker = rng.int(0, punish - 1);
        task.table = {
          head: ["A \\ B", "B kooperiert", "B weicht ab"],
          rows: [
            ["A kooperiert", `${reward} | ${reward}`, `${sucker} | ${temptation}`],
            ["A weicht ab", `${temptation} | ${sucker}`, `${punish} | ${punish}`],
          ],
        };
        const pair = pick(rng, ["Zwei Tankstellen", "Zwei Mobilfunkanbieter", "Zwei Fluggesellschaften", "Zwei Supermärkte"] as const);
        task.prompt = `${pair} entscheiden gleichzeitig, ob sie den Preis halten (kooperieren) oder unterbieten (abweichen). Die Tabelle zeigt Gewinne in Mio. €, links für A, rechts für B. Bestimme den Gewinn von A im Nash-Gleichgewicht und wie viel beide zusammen mehr hätten, wenn beide kooperierten.`;
        task.hint = "Prüfe für A: Ist Abweichen besser, egal was B tut? Dann ist es eine dominante Strategie; für B gilt dasselbe.";
        field("Gewinn von A im Gleichgewicht", punish, "Mio. €");
        field("Zusammen mehr bei Kooperation", 2 * reward - 2 * punish, "Mio. €");
        task.solution = `Für A ist Abweichen besser: ${temptation} statt ${reward}, wenn B kooperiert, und ${punish} statt ${sucker}, wenn B abweicht. Abweichen ist dominant, ebenso für B. Im Nash-Gleichgewicht erhält jede Firma ${punish} Mio. €. Bei Kooperation hätten beide zusammen ${2 * reward} statt ${2 * punish} Mio. €, also ${2 * reward - 2 * punish} Mio. € mehr: ein Gefangenendilemma.`;
      } else {
        const value = rng.int(2, 8) * 2;
        const cost = value + rng.int(1, 6) * 2;
        const rivals = pick(rng, ["Lieferdienste", "Fahrradverleiher", "Bäckereiketten"] as const);
        const fight = (value - cost) / 2;
        task.table = {
          head: ["A \\ B", "B gibt nach", "B kämpft"],
          rows: [
            ["A gibt nach", `${fmt(value / 2)} | ${fmt(value / 2)}`, `0 | ${value}`],
            ["A kämpft", `${value} | 0`, `${fmt(fight)} | ${fmt(fight)}`],
          ],
        };
        task.prompt = `Zwei ${rivals} streiten um ein Viertel, das ${value} Mio. € Gewinn bringt. Kämpfen beide mit Rabatten, kostet sie das zusammen ${cost} Mio. €, und sie teilen sich den Gewinn. Gibt einer nach, bekommt der andere alles; geben beide nach, teilen sie. Bestimme die Auszahlung jedes Anbieters, wenn beide kämpfen, und wie viel ein Anbieter gewinnt, wenn er nachgibt, statt gegen einen kämpfenden Gegner ebenfalls zu kämpfen.`;
        task.hint = "Beide kämpfen: (Gewinn − Kosten) : 2 je Anbieter. Vergleiche dann 0 (nachgeben) mit dieser Auszahlung.";
        field("Auszahlung, wenn beide kämpfen", fight, "Mio. €");
        field("Vorteil durch Nachgeben gegen einen Kämpfer", -fight, "Mio. €");
        task.solution = `Kämpfen beide, erhält jeder (${value} − ${cost}) : 2 = ${n(fight)} Mio. €. Gibt ein Anbieter gegen einen Kämpfer nach, erhält er 0 statt ${n(fight)}, also ${n(-fight)} Mio. € mehr. Deshalb sind die Gleichgewichte „einer kämpft, einer gibt nach“: ein Taube-Falke-Spiel. Wer glaubhaft macht, dass er immer kämpft, setzt sich durch.`;
      }
      break;
    }
    default:
      throw new Error(`Unknown practice kind ${kind}`);
  }
  return task;
}

