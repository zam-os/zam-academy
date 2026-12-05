import type { Exercise, Level, PracticeKind } from "../model/types";
import {
  accountYearCost,
  apprenticeWeek,
  budgetDeviation,
  changePct,
  commuteHours,
  compoundInterest,
  dayInterest,
  employerCost,
  fmt,
  fmtInt,
  interestMargin,
  MINIJOB_LIMIT,
  minijobLimit,
  money,
  paintJob,
  personnelPlan,
  projectSchedule,
  sectorShares,
  simpleInterest,
  supplyDemandRatio,
  unemploymentBenefit,
  unemploymentRate,
  weightedScore,
} from "../wib";
import type { Rng } from "./rng";

const pick = <T,>(rng: Rng, items: readonly T[]): T => items[rng.int(0, items.length - 1)];
const weeksText = (n: number): string => `${n} ${n === 1 ? "Woche" : "Wochen"}`;
/** Gewicht als Dezimalzahl mit so vielen Stellen wie nötig: 30 % → 0,3; 25 % → 0,25. */
const weightText = (pct: number): string => fmt(pct / 100, pct % 10 === 0 ? 1 : 2);
/** Länge oder Zahl mit höchstens einer Nachkommastelle, ohne überflüssige Null: 4 → „4“, 3,5 → „3,5“. */
const dec = (x: number): string => (Number.isInteger(x) ? fmtInt(x) : fmt(x, 1));
const pctText = (x: number): string => (Number.isInteger(x) ? fmtInt(x) : fmt(x, 1));
const clockText = (h: number): string => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

/**
 * Level 1 is guided (values and a hint for one step); level 2 is a transfer task in the style
 * of the Abschlussprüfung with an extra step. Every answer is rounded to cents or is an integer.
 */
export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  switch (kind) {
    case "renovationCost": {
      const length = pick(rng, [3, 3.5, 4, 4.5, 5]);
      const width = pick(rng, [2.5, 3, 3.5, 4]);
      const height = pick(rng, [2.4, 2.5, 2.6]);
      const openings = pick(rng, [3, 3.5, 4, 4.5]);
      const coverage = pick(rng, [7, 8, 10]);
      const bucket = pick(rng, [2.5, 5]);
      const price = bucket === 5 ? pick(rng, [29.9, 34.9, 39.9]) : pick(rng, [17.9, 19.9, 22.9]);
      const r = paintJob(length, width, height, openings, 2, coverage, bucket, price);
      if (level === 1)
        return {
          prompt: `Ein Zimmer ist ${dec(length)} m lang, ${dec(width)} m breit und ${dec(height)} m hoch. Fenster und Tür haben zusammen ${dec(openings)} m². Berechne die Wandfläche und die Farbmenge für zwei Anstriche, wenn 1 Liter Farbe für ${coverage} m² reicht.`,
          hint: "Wandfläche = 2 · (Länge + Breite) · Höhe − Fenster und Tür. Liter = Wandfläche · 2 : Ergiebigkeit.",
          fields: [
            { label: "Wandfläche", answer: r.wallArea, unit: "m²" },
            { label: "Farbmenge", answer: r.litres, unit: "Liter" },
          ],
          solution: `Wandfläche = 2 · (${dec(length)} m + ${dec(width)} m) · ${dec(height)} m − ${dec(openings)} m² = ${fmt(r.wallArea)} m² · Farbmenge = ${fmt(r.wallArea)} · 2 : ${coverage} = ${fmt(r.litres)} Liter.`,
        };
      return {
        prompt: `Für das Projekt Wohnen streicht ihr ein Zimmer von ${dec(length)} m mal ${dec(width)} m mit ${dec(height)} m Raumhöhe zweimal; Fenster und Tür nehmen ${dec(openings)} m² ein. 1 Liter Farbe reicht für ${coverage} m², die Farbe gibt es nur in ${dec(bucket)}‑Liter‑Eimern zu ${fmt(price)} €. Wie viele Eimer kauft ihr, und was kostet die Farbe?`,
        hint: "Erst Fläche und Liter berechnen. Eimer = Liter : Eimergröße, immer auf ganze Eimer aufrunden.",
        fields: [
          { label: "Eimer", answer: r.buckets, unit: "Eimer" },
          { label: "Farbkosten", answer: r.cost, unit: "€" },
        ],
        solution: `Wandfläche = ${fmt(r.wallArea)} m² · Liter = ${fmt(r.wallArea)} · 2 : ${coverage} = ${fmt(r.litres)} · ${fmt(r.litres)} : ${dec(bucket)} = ${fmt(r.litres / bucket)}, aufgerundet ${r.buckets} Eimer · Kosten = ${r.buckets} · ${fmt(price)} € = ${fmt(r.cost)} €.`,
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

    case "productTest": {
      const a = [rng.int(2, 5), rng.int(2, 5), rng.int(2, 5), rng.int(1, 5)];
      const b = [rng.int(2, 5), rng.int(2, 5), rng.int(2, 5), rng.int(1, 5)];
      const w = pick(rng, [
        [40, 20, 20, 20],
        [30, 30, 20, 20],
        [25, 25, 25, 25],
        [20, 30, 10, 40],
        [35, 15, 25, 25],
      ]);
      const sa = weightedScore(a, w);
      const sb = weightedScore(b, w);
      const desc = `Klang ${w[0]} %, Akku ${w[1]} %, Verarbeitung ${w[2]} %, Preis ${w[3]} %`;
      if (level === 1)
        return {
          prompt: `Zwei Bluetooth-Lautsprecher werden mit Punkten von 1 bis 5 bewertet. Gewichtung: ${desc}. Lautsprecher A: ${a.join(", ")} Punkte; Lautsprecher B: ${b.join(", ")} Punkte. Berechne die Gesamtpunkte beider Lautsprecher.`,
          hint: "Gesamtpunkte = Summe aus Punkte · Gewicht als Dezimalzahl, zum Beispiel 20 % = 0,2.",
          fields: [
            { label: "Gesamtpunkte A", answer: sa, unit: "Punkte" },
            { label: "Gesamtpunkte B", answer: sb, unit: "Punkte" },
          ],
          solution: `A: ${a.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sa)} Punkte · B: ${b.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sb)} Punkte.`,
        };
      const missing = w[3];
      return {
        prompt: `Ein Testbericht nennt für eine Lieferdienst-App die Gewichte Wartezeit ${w[0]} %, Freundlichkeit ${w[1]} % und Bestellvorgang ${w[2]} %; das Gewicht für den Preis ist unleserlich. Die App erhielt ${a.join(", ")} Punkte (in dieser Reihenfolge, Preis zuletzt). Berechne das fehlende Gewicht und die Gesamtpunkte.`,
        hint: "Alle Gewichte ergeben zusammen 100 %. Danach Punkte · Gewicht addieren.",
        fields: [
          { label: "Gewicht Preis", answer: missing, unit: "%" },
          { label: "Gesamtpunkte", answer: sa, unit: "Punkte" },
        ],
        solution: `Gewicht Preis = 100 % − ${w[0]} % − ${w[1]} % − ${w[2]} % = ${missing} % · Gesamtpunkte = ${a.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sa)} Punkte.`,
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

    case "commuteTime": {
      const minutes = pick(rng, [20, 25, 30, 35, 40, 45, 50, 55, 65]);
      const days = pick(rng, [4, 5]);
      const weekly = commuteHours(minutes, days);
      if (level === 1)
        return {
          prompt: `Für deinen Ausbildungsplatz pendelst du ${minutes} Minuten pro Strecke an ${days} Tagen in der Woche. Berechne die Fahrzeit pro Woche in Minuten und in Stunden.`,
          hint: "Pro Tag fährst du hin und zurück: 2 · Minuten. Stunden = Minuten : 60.",
          fields: [
            { label: "Fahrzeit pro Woche", answer: 2 * minutes * days, unit: "Min." },
            { label: "Fahrzeit pro Woche", answer: weekly, unit: "Std." },
          ],
          solution: `2 · ${minutes} Min. · ${days} = ${2 * minutes * days} Min. · ${2 * minutes * days} : 60 = ${fmt(weekly)} Std.`,
        };
      const weeks = pick(rng, [42, 44, 45, 46]);
      const yearly = money(weekly * weeks);
      return {
        prompt: `Ein Azubi pendelt ${minutes} Minuten pro Strecke an ${days} Tagen pro Woche. Nach Abzug von Urlaub und Berufsschulblöcken fährt er in ${weeks} Wochen im Jahr. Wie viele Stunden ist er pro Woche und pro Jahr unterwegs, und wie viele volle 8‑Stunden-Arbeitstage entspricht das im Jahr?`,
        hint: "Wochenzeit = 2 · Minuten · Tage : 60. Jahreszeit = Wochenzeit · Wochen. Volle Arbeitstage = Jahresstunden : 8, abrunden.",
        fields: [
          { label: "Fahrzeit pro Woche", answer: weekly, unit: "Std." },
          { label: "Fahrzeit pro Jahr", answer: yearly, unit: "Std." },
          { label: "Volle Arbeitstage", answer: Math.floor(yearly / 8), unit: "Tage" },
        ],
        solution: `Woche: 2 · ${minutes} · ${days} : 60 = ${fmt(weekly)} Std. · Jahr: ${fmt(weekly)} · ${weeks} = ${fmt(yearly)} Std. · ${fmt(yearly)} : 8 = ${fmt(yearly / 8)}, also ${Math.floor(yearly / 8)} volle Arbeitstage.`,
      };
    }

    case "minijobLimit": {
      const wage = pick(rng, [13.9, 14.2, 14.5, 15, 15.5, 16, 16.8]);
      const maxHours = Math.floor(money(MINIJOB_LIMIT / wage));
      const earn = money(maxHours * wage);
      if (level === 1)
        return {
          prompt: `Die Minijob-Grenze liegt bei ${fmtInt(MINIJOB_LIMIT)} € im Monat. Ein Minijob wird mit ${fmt(wage)} € pro Stunde bezahlt. Wie viele volle Stunden darfst du im Monat höchstens arbeiten, und wie viel verdienst du dann?`,
          hint: "Stunden = Grenze : Stundenlohn, auf volle Stunden abrunden. Verdienst = Stunden · Stundenlohn.",
          fields: [
            { label: "Höchstens volle Stunden", answer: maxHours, unit: "Std." },
            { label: "Verdienst", answer: earn, unit: "€" },
          ],
          solution: `${fmtInt(MINIJOB_LIMIT)} : ${fmt(wage)} = ${fmt(MINIJOB_LIMIT / wage)}, abgerundet ${maxHours} Std. · ${maxHours} · ${fmt(wage)} € = ${fmt(earn)} €.`,
        };
      const futureWage = pick(rng, [14.6, 15, 15.5, 16]);
      const limit = minijobLimit(futureWage);
      const limitRaw = money((futureWage * 130) / 3);
      return {
        prompt: `Die Minijob-Grenze ist an den Mindestlohn gekoppelt: Mindestlohn · 130 : 3, aufgerundet auf volle Euro (§ 8 Abs. 1a SGB IV). Angenommen, der Mindestlohn steigt auf ${fmt(futureWage)} €. Berechne die neue Grenze und um wie viel Euro sie gegenüber ${fmtInt(MINIJOB_LIMIT)} € steigt.`,
        hint: "Erst Mindestlohn · 130 : 3 rechnen, dann auf den nächsten vollen Euro aufrunden.",
        fields: [
          { label: "Neue Minijob-Grenze", answer: limit, unit: "€" },
          { label: "Anstieg", answer: limit - MINIJOB_LIMIT, unit: "€" },
        ],
        solution: `${fmt(futureWage)} € · 130 : 3 = ${fmt(limitRaw)} €, aufgerundet ${fmtInt(limit)} € · Anstieg = ${fmtInt(limit)} € − ${fmtInt(MINIJOB_LIMIT)} € = ${fmtInt(limit - MINIJOB_LIMIT)} €.`,
      };
    }

    case "unemploymentRate": {
      const unemployed = pick(rng, [900, 1200, 1500, 1800, 2250, 2700]);
      const employed = pick(rng, [24000, 28800, 32000, 36000, 42750]);
      const rate = unemploymentRate(unemployed, employed);
      if (level === 1)
        return {
          prompt: `In einem Landkreis sind ${fmtInt(unemployed)} Menschen arbeitslos und ${fmtInt(employed)} erwerbstätig. Berechne die Zahl der Erwerbspersonen und die vereinfachte Arbeitslosenquote.`,
          hint: "Erwerbspersonen = Erwerbstätige + Arbeitslose. Quote = Arbeitslose : Erwerbspersonen · 100 %.",
          fields: [
            { label: "Erwerbspersonen", answer: unemployed + employed, unit: "Personen" },
            { label: "Arbeitslosenquote", answer: rate, unit: "%" },
          ],
          solution: `Erwerbspersonen = ${fmtInt(employed)} + ${fmtInt(unemployed)} = ${fmtInt(unemployed + employed)} · Quote = ${fmtInt(unemployed)} : ${fmtInt(unemployed + employed)} · 100 % = ${fmt(rate)} %.`,
        };
      const lost = pick(rng, [300, 450, 600, 750]);
      const after = unemploymentRate(unemployed + lost, employed - lost);
      return {
        prompt: `Im Landkreis sind ${fmtInt(unemployed)} Menschen arbeitslos und ${fmtInt(employed)} erwerbstätig. Ein Werk schließt, ${fmtInt(lost)} Beschäftigte werden arbeitslos. Berechne die Arbeitslosenquote vorher und nachher und die Veränderung in Prozentpunkten.`,
        hint: "Die Zahl der Erwerbspersonen bleibt gleich; Arbeitslose steigen, Erwerbstätige sinken um dieselbe Zahl.",
        fields: [
          { label: "Quote vorher", answer: rate, unit: "%" },
          { label: "Quote nachher", answer: after, unit: "%" },
          { label: "Veränderung", answer: money(after - rate), unit: "Prozentpunkte" },
        ],
        solution: `Erwerbspersonen = ${fmtInt(unemployed + employed)} · vorher ${fmtInt(unemployed)} : ${fmtInt(unemployed + employed)} · 100 % = ${fmt(rate)} % · nachher ${fmtInt(unemployed + lost)} : ${fmtInt(unemployed + employed)} · 100 % = ${fmt(after)} % · Veränderung = ${fmt(money(after - rate))} Prozentpunkte.`,
      };
    }

    case "careerDecision": {
      const w = pick(rng, [
        [40, 30, 20, 10],
        [50, 20, 20, 10],
        [30, 30, 30, 10],
        [35, 25, 25, 15],
        [40, 20, 25, 15],
      ]);
      const a = [rng.int(2, 5), rng.int(2, 5), rng.int(1, 5), rng.int(1, 5)];
      const b = [rng.int(2, 5), rng.int(2, 5), rng.int(1, 5), rng.int(1, 5)];
      const sa = weightedScore(a, w);
      const sb = weightedScore(b, w);
      const desc = `Interesse ${w[0]} %, Passung ${w[1]} %, Plätze in der Nähe ${w[2]} %, Verdienst ${w[3]} %`;
      if (level === 1)
        return {
          prompt: `Du vergleichst zwei Ausbildungsberufe mit den Gewichten ${desc}. Beruf A erhält ${a.join(", ")} Punkte, Beruf B ${b.join(", ")} Punkte. Berechne beide Nutzwerte.`,
          hint: "Nutzwert = Summe aus Punkte · Gewicht als Dezimalzahl, zum Beispiel 40 % = 0,4.",
          fields: [
            { label: "Nutzwert A", answer: sa, unit: "Punkte" },
            { label: "Nutzwert B", answer: sb, unit: "Punkte" },
          ],
          solution: `A: ${a.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sa)} Punkte · B: ${b.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sb)} Punkte.`,
        };
      return {
        prompt: `Tarik hat seine Berufsentscheidung dokumentiert: Gewichte ${desc}. Kfz-Mechatroniker: ${a.join(", ")} Punkte; Fachkraft für Lagerlogistik: ${b.join(", ")} Punkte. Berechne den Nutzwert der Lagerlogistik und den Abstand zwischen beiden Nutzwerten.`,
        hint: "Berechne beide Nutzwerte. Abstand = höherer Nutzwert − niedrigerer Nutzwert.",
        fields: [
          { label: "Nutzwert Lagerlogistik", answer: sb, unit: "Punkte" },
          { label: "Abstand", answer: money(Math.abs(sa - sb)), unit: "Punkte" },
        ],
        solution: `Mechatroniker: ${a.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sa)} Punkte · Lagerlogistik: ${b.map((p, i) => `${p} · ${weightText(w[i])}`).join(" + ")} = ${fmt(sb)} Punkte · Abstand = ${fmt(money(Math.abs(sa - sb)))} Punkte · ${sa === sb ? "Gleichstand: Plan B und Bauchgefühl entscheiden." : sa > sb ? "Mechatroniker liegt vorn, Lagerlogistik wird Plan B." : "Lagerlogistik liegt vorn."}`,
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

    case "budgetControl": {
      const plan = pick(rng, [2000, 2500, 4000, 5000, 8000, 12000]);
      const pctChange = pick(rng, [-12, -8, -5, 4, 6, 9, 15]);
      const actual = money((plan * (100 + pctChange)) / 100);
      const r = budgetDeviation(plan, actual);
      if (level === 1)
        return {
          prompt: `Ein Betrieb hat für das Quartal Materialkosten von ${fmtInt(plan)} € geplant. Tatsächlich angefallen sind ${fmt(actual)} €. Berechne die Abweichung in Euro und in Prozent.`,
          hint: "Abweichung = Ist − Soll. Prozent = Abweichung : Soll · 100. Ein Minus bedeutet: unter Plan.",
          fields: [
            { label: "Abweichung", answer: r.deviation, unit: "€" },
            { label: "Abweichung", answer: r.pct, unit: "%" },
          ],
          solution: `Abweichung = ${fmt(actual)} € − ${fmtInt(plan)} € = ${fmt(r.deviation)} € · ${fmt(r.deviation)} : ${fmtInt(plan)} · 100 = ${fmt(r.pct)} %.`,
        };
      const plans = [plan, pick(rng, [1200, 1500, 1800]), pick(rng, [600, 800, 900])];
      const actuals = [actual, money(plans[1] * pick(rng, [0.9, 1.1, 1.2])), money(plans[2] * pick(rng, [0.95, 1.05, 1.25]))];
      const sp = plans.reduce((s, x) => s + x, 0);
      const si = money(actuals.reduce((s, x) => s + x, 0));
      const total = budgetDeviation(sp, si);
      return {
        prompt: `Soll-Ist-Vergleich einer Schreinerei für ein Quartal: Material geplant ${fmtInt(plans[0])} €, tatsächlich ${fmt(actuals[0])} €; Energie geplant ${fmtInt(plans[1])} €, tatsächlich ${fmt(actuals[1])} €; Werkzeuge geplant ${fmtInt(plans[2])} €, tatsächlich ${fmt(actuals[2])} €. Berechne die gesamte Abweichung in Euro und in Prozent des Gesamtplans.`,
        hint: "Erst alle Soll-Werte und alle Ist-Werte addieren, dann Ist − Soll und durch das Soll teilen.",
        fields: [
          { label: "Gesamtabweichung", answer: total.deviation, unit: "€" },
          { label: "Gesamtabweichung", answer: total.pct, unit: "%" },
        ],
        solution: `Soll = ${fmtInt(sp)} € · Ist = ${fmt(si)} € · Abweichung = ${fmt(total.deviation)} € · ${fmt(total.deviation)} : ${fmtInt(sp)} · 100 = ${fmt(total.pct)} %.`,
      };
    }

    case "personnelCost": {
      const gross = pick(rng, [2400, 2600, 2800, 3000, 3200, 3500]);
      const employer = pick(rng, [20, 21, 22]);
      const cost = employerCost(gross, employer);
      if (level === 1) {
        const people = rng.int(3, 12);
        return {
          prompt: `Eine Fachkraft verdient ${fmtInt(gross)} € brutto im Monat. Der Arbeitgeber zahlt angenommen ${employer} % zusätzlich für seinen Anteil an der Sozialversicherung und weitere Kosten. Berechne die Personalkosten je Person und für ${people} Personen.`,
          hint: "Kosten je Person = Brutto · (1 + Arbeitgeberanteil : 100).",
          fields: [
            { label: "Kosten je Person", answer: cost, unit: "€" },
            { label: `Kosten für ${people} Personen`, answer: money(cost * people), unit: "€" },
          ],
          solution: `${fmtInt(gross)} € · ${fmt(1 + employer / 100)} = ${fmt(cost)} € · ${people} · ${fmt(cost)} € = ${fmt(money(cost * people))} €.`,
        };
      }
      const productive = pick(rng, [128, 136, 144]);
      const absence = money(100 - (productive / 160) * 100);
      const need = rng.int(12, 26);
      const orders = need * productive - pick(rng, [0, 20, 40, 60]);
      const staff = need - rng.int(1, 4);
      const r = personnelPlan(orders, 160, absence, staff, 0, gross, employer);
      return {
        prompt: `Ein Betrieb hat im Monat Aufträge für ${fmtInt(orders)} Arbeitsstunden. Eine Vollzeitkraft hat 160 Stunden, davon fallen ${fmt(absence, 0)} % durch Urlaub und Krankheit aus. Beschäftigt sind ${staff} Personen. Wie viele Personen braucht der Betrieb, und wie viele muss er einstellen?`,
        hint: "Verfügbare Stunden = 160 · (1 − Ausfall : 100). Bedarf = Auftragsstunden : verfügbare Stunden, aufrunden. Einstellen = Bedarf − Beschäftigte.",
        fields: [
          { label: "Personalbedarf", answer: r.need, unit: "Personen" },
          { label: "Neueinstellungen", answer: r.gap, unit: "Personen" },
        ],
        solution: `Verfügbar = 160 · ${fmt(r.productive / 160)} = ${fmt(r.productive)} Std. · ${fmtInt(orders)} : ${fmt(r.productive)} = ${fmt(orders / r.productive)}, aufgerundet ${r.need} Personen · einstellen = ${r.need} − ${staff} = ${r.gap} Personen.`,
      };
    }

    case "interestMargin": {
      const deposits = pick(rng, [2000000, 4000000, 5000000, 8000000, 10000000]);
      const depositRate = pick(rng, [0.5, 1, 1.5, 2]);
      const loans = money(deposits * pick(rng, [0.6, 0.75, 0.8]));
      const loanRate = pick(rng, [4, 5, 6, 7]);
      const r = interestMargin(deposits, depositRate, loans, loanRate);
      if (level === 1)
        return {
          prompt: `Eine Bank zahlt auf ${fmtInt(deposits)} € Einlagen ${pctText(depositRate)} % Zinsen im Jahr und verleiht ${fmtInt(loans)} € als Kredite zu ${loanRate} %. Berechne Zinsausgaben, Zinseinnahmen und Zinsüberschuss.`,
          hint: "Zinsen = Betrag · Zinssatz : 100. Zinsüberschuss = Zinseinnahmen − Zinsausgaben.",
          fields: [
            { label: "Zinsausgaben", answer: r.paid, unit: "€" },
            { label: "Zinseinnahmen", answer: r.received, unit: "€" },
            { label: "Zinsüberschuss", answer: r.margin, unit: "€" },
          ],
          solution: `Ausgaben = ${fmtInt(deposits)} · ${pctText(depositRate)} : 100 = ${fmt(r.paid)} € · Einnahmen = ${fmtInt(loans)} · ${loanRate} : 100 = ${fmt(r.received)} € · Überschuss = ${fmt(r.margin)} €.`,
        };
      const costs = pick(rng, [100000, 150000, 200000, 250000]);
      const needed = money(((costs + r.paid) * 100) / loanRate);
      return {
        prompt: `Eine Genossenschaftsbank zahlt ihren Sparern ${pctText(depositRate)} % auf ${fmtInt(deposits)} € Einlagen. Für Personal, Filialen und IT braucht sie im Jahr ${fmtInt(costs)} €. Welche Zinsausgaben hat sie, und wie viel Euro muss sie zu ${loanRate} % verleihen, damit Zinseinnahmen Zinsausgaben und Kosten genau decken?`,
        hint: "Nötige Zinseinnahmen = Zinsausgaben + Kosten. Kreditsumme = nötige Zinseinnahmen · 100 : Kreditzins.",
        fields: [
          { label: "Zinsausgaben", answer: r.paid, unit: "€" },
          { label: "Nötige Kreditsumme", answer: needed, unit: "€" },
        ],
        solution: `Zinsausgaben = ${fmtInt(deposits)} · ${pctText(depositRate)} : 100 = ${fmt(r.paid)} € · nötige Einnahmen = ${fmt(r.paid)} € + ${fmtInt(costs)} € = ${fmt(money(r.paid + costs))} € · Kreditsumme = ${fmt(money(r.paid + costs))} · 100 : ${loanRate} = ${fmt(needed)} €.`,
      };
    }

    case "accountBalance": {
      const start = pick(rng, [35, 60, 85, 120, 150]);
      const income = pick(rng, [920, 980, 1050, 1120]);
      const rent = pick(rng, [250, 280, 320, 350]);
      const phone = pick(rng, [15, 20, 25, 30]);
      const saving = pick(rng, [25, 50, 75]);
      const card = pick(rng, [480, 560, 610, 690]);
      const end = money(start + income - rent - phone - saving - card);
      if (level === 1)
        return {
          prompt: `Dein Konto steht am Monatsanfang bei ${fmtInt(start)} €. Gutgeschrieben wird die Ausbildungsvergütung von ${fmtInt(income)} €. Abgebucht werden ${fmtInt(rent)} € Miete (Dauerauftrag), ${fmtInt(phone)} € Handy (Lastschrift), ${fmtInt(saving)} € Sparrate (Dauerauftrag) und ${fmtInt(card)} € Kartenzahlungen. Berechne die Summe der Belastungen und den Kontostand am Monatsende.`,
          hint: "Neuer Kontostand = alter Stand + Gutschriften − Belastungen.",
          fields: [
            { label: "Belastungen", answer: rent + phone + saving + card, unit: "€" },
            { label: "Kontostand am Monatsende", answer: end, unit: "€" },
          ],
          solution: `Belastungen = ${fmtInt(rent)} + ${fmtInt(phone)} + ${fmtInt(saving)} + ${fmtInt(card)} = ${fmtInt(rent + phone + saving + card)} € · Kontostand = ${fmtInt(start)} € + ${fmtInt(income)} € − ${fmtInt(rent + phone + saving + card)} € = ${fmt(end)} €.`,
        };
      const overdraft = pick(rng, [120, 180, 240, 300, 450]);
      const rate = pick(rng, [9, 10, 11, 12, 13]);
      const days = pick(rng, [9, 12, 15, 18, 20, 24]);
      const z = dayInterest(overdraft, rate, days);
      return {
        prompt: `Nach dem Kauf eines Laptops steht Leonies Girokonto mit ${fmtInt(overdraft)} € im Minus. Der Dispozins beträgt ${rate} % im Jahr; nach ${days} Tagen kommt die nächste Gutschrift. Berechne die Dispozinsen nach der kaufmännischen Zinsformel (360 Zinstage) und die Zinsen, die bei derselben Überziehung ein ganzes Jahr lang anfielen.`,
        hint: "Z = K · p · t : (100 · 360). Für ein Jahr: Z = K · p : 100.",
        fields: [
          { label: "Dispozinsen", answer: z, unit: "€" },
          { label: "Zinsen für ein Jahr", answer: money((overdraft * rate) / 100), unit: "€" },
        ],
        solution: `Z = ${fmtInt(overdraft)} · ${rate} · ${days} : 36.000 = ${fmt(z)} € · ein Jahr: ${fmtInt(overdraft)} · ${rate} : 100 = ${fmt(money((overdraft * rate) / 100))} €.`,
      };
    }

    case "savingsInterest": {
      const capital = pick(rng, [500, 800, 1000, 1500, 2000, 2500, 3000]);
      const rate = pick(rng, [1.5, 2, 2.5, 3, 3.5]);
      if (level === 1) {
        const months = pick(rng, [3, 6, 9, 12]);
        const z = simpleInterest(capital, rate, months);
        return {
          prompt: `Du legst ${fmtInt(capital)} € zu ${pctText(rate)} % Jahreszins auf ein Tagesgeldkonto und lässt das Geld ${months} Monate liegen. Berechne die Jahreszinsen und die Zinsen für ${months} Monate.`,
          hint: "Jahreszinsen = K · p : 100. Für Monate: Jahreszinsen · Monate : 12.",
          fields: [
            { label: "Jahreszinsen", answer: simpleInterest(capital, rate), unit: "€" },
            { label: `Zinsen für ${months} Monate`, answer: z, unit: "€" },
          ],
          solution: `Jahreszinsen = ${fmtInt(capital)} · ${pctText(rate)} : 100 = ${fmt(simpleInterest(capital, rate))} € · ${fmt(simpleInterest(capital, rate))} · ${months} : 12 = ${fmt(z)} €.`,
        };
      }
      const years = pick(rng, [2, 3]);
      const r = compoundInterest(capital, rate, years);
      return {
        prompt: `Sena legt ${fmtInt(capital)} € als Festgeld für ${years} Jahre zu ${pctText(rate)} % an. Die Zinsen werden jedes Jahr gutgeschrieben und mitverzinst. Berechne das Guthaben am Ende und die Zinsen insgesamt.`,
        hint: "Jedes Jahr: neues Guthaben = altes Guthaben + altes Guthaben · p : 100, auf Cent gerundet.",
        fields: [
          { label: "Guthaben am Ende", answer: r.final, unit: "€" },
          { label: "Zinsen insgesamt", answer: r.interest, unit: "€" },
        ],
        solution: `${r.balances.map((b, i) => `nach Jahr ${i + 1}: ${fmt(b)} €`).join(" · ")} · Zinsen = ${fmt(r.final)} € − ${fmtInt(capital)} € = ${fmt(r.interest)} €.`,
      };
    }

    case "creditCost": {
      const amount = pick(rng, [1200, 1800, 2400, 3000, 3600]);
      const months = pick(rng, [12, 18, 24, 36]);
      const surcharge = pick(rng, [1.04, 1.06, 1.08, 1.12]);
      const payment = money((amount * surcharge) / months + pick(rng, [0.13, 0.27, 0.41]));
      const total = money(payment * months);
      if (level === 1)
        return {
          prompt: `Ein Ratenkredit über ${fmtInt(amount)} € wird in ${months} Monatsraten zu je ${fmt(payment)} € zurückgezahlt. Berechne den Rückzahlungsbetrag und die Kreditkosten.`,
          hint: "Rückzahlung = Rate · Anzahl der Raten. Kreditkosten = Rückzahlung − Kreditbetrag.",
          fields: [
            { label: "Rückzahlung", answer: total, unit: "€" },
            { label: "Kreditkosten", answer: money(total - amount), unit: "€" },
          ],
          solution: `Rückzahlung = ${fmt(payment)} € · ${months} = ${fmt(total)} € · Kosten = ${fmt(total)} € − ${fmtInt(amount)} € = ${fmt(money(total - amount))} €.`,
        };
      const months2 = months + pick(rng, [12, 24]);
      const payment2 = money((amount * (surcharge + 0.05)) / months2 + 0.19);
      const total2 = money(payment2 * months2);
      const costA = money(total - amount);
      const costB = money(total2 - amount);
      return {
        prompt: `Für einen gebrauchten Roller brauchst du ${fmtInt(amount)} €. Angebot A: ${months} Raten zu ${fmt(payment)} €. Angebot B: ${months2} Raten zu nur ${fmt(payment2)} €. Berechne die Kreditkosten beider Angebote und wie viel du mit dem günstigeren Angebot sparst.`,
        hint: "Kosten = Rate · Anzahl − Kreditbetrag. Eine niedrige Rate heißt nicht niedrige Kosten.",
        fields: [
          { label: "Kosten A", answer: costA, unit: "€" },
          { label: "Kosten B", answer: costB, unit: "€" },
          { label: "Ersparnis", answer: money(Math.abs(costB - costA)), unit: "€" },
        ],
        solution: `A: ${fmt(payment)} € · ${months} − ${fmtInt(amount)} € = ${fmt(costA)} € · B: ${fmt(payment2)} € · ${months2} − ${fmtInt(amount)} € = ${fmt(costB)} € · Ersparnis = ${fmt(money(Math.abs(costB - costA)))} € mit Angebot ${costA <= costB ? "A" : "B"}.`,
      };
    }

    case "unemploymentBenefit": {
      const base = pick(rng, [1200, 1380, 1450, 1500, 1620, 1800, 1950]);
      const child = rng.int(0, 1) === 1;
      const alg = unemploymentBenefit(base, child);
      if (level === 1)
        return {
          prompt: `Das Leistungsentgelt (pauschaliertes Nettoentgelt) eines Lagerarbeiters beträgt ${fmtInt(base)} € im Monat. Er hat ${child ? "ein Kind" : "keine Kinder"}. Berechne sein Arbeitslosengeld und den Betrag, der ihm gegenüber dem Leistungsentgelt fehlt.`,
          hint: "Arbeitslosengeld = 60 % des Leistungsentgelts, mit Kind 67 % (§ 149 SGB III).",
          fields: [
            { label: "Arbeitslosengeld", answer: alg, unit: "€" },
            { label: "Fehlbetrag", answer: money(base - alg), unit: "€" },
          ],
          solution: `${fmtInt(base)} € · ${child ? "0,67" : "0,6"} = ${fmt(alg)} € · Fehlbetrag = ${fmtInt(base)} € − ${fmt(alg)} € = ${fmt(money(base - alg))} €.`,
        };
      const months = pick(rng, [3, 4, 6]);
      const withChild = unemploymentBenefit(base, true);
      const without = unemploymentBenefit(base, false);
      return {
        prompt: `Zwei Kolleginnen haben dasselbe Leistungsentgelt von ${fmtInt(base)} € und werden arbeitslos. Frau Berger hat ein Kind, Frau Kraus nicht. Berechne das monatliche Arbeitslosengeld beider und wie viel Frau Berger in ${months} Monaten mehr erhält.`,
        hint: "Mit Kind 67 %, ohne Kind 60 % des Leistungsentgelts. Unterschied pro Monat · Anzahl der Monate.",
        fields: [
          { label: "Frau Berger (mit Kind)", answer: withChild, unit: "€" },
          { label: "Frau Kraus (ohne Kind)", answer: without, unit: "€" },
          { label: `Mehr in ${months} Monaten`, answer: money((withChild - without) * months), unit: "€" },
        ],
        solution: `Berger: ${fmtInt(base)} € · 0,67 = ${fmt(withChild)} € · Kraus: ${fmtInt(base)} € · 0,6 = ${fmt(without)} € · Unterschied ${fmt(money(withChild - without))} € · ${months} = ${fmt(money((withChild - without) * months))} €.`,
      };
    }

    case "socialContributions": {
      const gross = pick(rng, [900, 1000, 1100, 1200, 2400, 2800, 3200]);
      const rv = pick(rng, [18.6, 19, 19.4]);
      if (level === 1) {
        const share = money((gross * rv) / 2 / 100);
        return {
          prompt: `Im Lernmodell beträgt der Beitragssatz zur Rentenversicherung ${fmt(rv, 1)} %; Beschäftigte und Arbeitgeber zahlen je die Hälfte. Berechne für ${fmtInt(gross)} € Bruttolohn den Anteil der Beschäftigten und den gesamten Beitrag.`,
          hint: "Anteil der Beschäftigten = Brutto · (Beitragssatz : 2) : 100.",
          fields: [
            { label: "Anteil der Beschäftigten", answer: share, unit: "€" },
            { label: "Gesamter Beitrag", answer: money(share * 2), unit: "€" },
          ],
          solution: `${fmt(rv, 1)} % : 2 = ${fmt(rv / 2)} % · ${fmtInt(gross)} € · ${fmt(rv / 2)} : 100 = ${fmt(share)} € · gesamt ${fmt(money(share * 2))} €.`,
        };
      }
      const kv = pick(rng, [16.4, 17, 17.5]);
      const pv = pick(rng, [3.6, 4]);
      const av = pick(rng, [2.6, 3]);
      const totalRate = money(kv + pv + rv + av);
      const employee = money((gross * totalRate) / 2 / 100);
      return {
        prompt: `Angenommene Beitragssätze: Krankenversicherung ${fmt(kv, 1)} %, Pflegeversicherung ${fmt(pv, 1)} %, Rentenversicherung ${fmt(rv, 1)} %, Arbeitslosenversicherung ${fmt(av, 1)} %; vereinfacht zahlen Beschäftigte und Arbeitgeber je die Hälfte. Berechne den Gesamtbeitragssatz und den Anteil der Beschäftigten bei ${fmtInt(gross)} € Bruttolohn.`,
        hint: "Sätze addieren. Anteil der Beschäftigten = Brutto · Gesamtsatz : 2 : 100. Die Unfallversicherung zahlt der Arbeitgeber allein.",
        fields: [
          { label: "Gesamtbeitragssatz", answer: totalRate, unit: "%" },
          { label: "Anteil der Beschäftigten", answer: employee, unit: "€" },
        ],
        solution: `${fmt(kv, 1)} + ${fmt(pv, 1)} + ${fmt(rv, 1)} + ${fmt(av, 1)} = ${fmt(totalRate)} % · ${fmtInt(gross)} € · ${fmt(totalRate)} : 2 : 100 = ${fmt(employee)} €.`,
      };
    }

    case "growthRate": {
      const old = pick(rng, [3200, 3500, 3800, 4000, 4200]);
      const pct = pick(rng, [-2, -1, 0.5, 1, 1.5, 2, 2.5, 3]);
      const neu = money((old * (100 + pct)) / 100);
      const g = changePct(old, neu);
      if (level === 1)
        return {
          prompt: `Im Lernmodell steigt oder sinkt das Bruttoinlandsprodukt eines Landes von ${fmtInt(old)} Milliarden € auf ${fmt(neu, 1)} Milliarden €. Berechne die Veränderung in Milliarden Euro und die Wachstumsrate.`,
          hint: "Veränderung = BIP neu − BIP alt. Wachstumsrate = Veränderung : BIP alt · 100 %.",
          fields: [
            { label: "Veränderung", answer: money(neu - old), unit: "Mrd. €" },
            { label: "Wachstumsrate", answer: g, unit: "%" },
          ],
          solution: `${fmt(neu, 1)} − ${fmtInt(old)} = ${fmt(money(neu - old), 1)} Mrd. € · ${fmt(money(neu - old), 1)} : ${fmtInt(old)} · 100 % = ${fmt(g)} %.`,
        };
      const pct2 = pick(rng, [1, 1.5, 2, 2.5]);
      const third = money((neu * (100 + pct2)) / 100);
      return {
        prompt: `Ein Land hat im ersten Jahr ein BIP von ${fmtInt(old)} Milliarden €. Im zweiten Jahr ändert es sich um ${fmt(pct, 1)} %, im dritten wächst es um ${fmt(pct2, 1)} % gegenüber dem zweiten Jahr. Berechne das BIP im zweiten und dritten Jahr (in Milliarden Euro) und die Veränderung vom ersten zum dritten Jahr in Prozent.`,
        hint: "BIP neu = BIP alt · (100 + Rate) : 100. Veränderung über zwei Jahre = (BIP Jahr 3 − BIP Jahr 1) : BIP Jahr 1 · 100.",
        fields: [
          { label: "BIP im zweiten Jahr", answer: neu, unit: "Mrd. €" },
          { label: "BIP im dritten Jahr", answer: third, unit: "Mrd. €" },
          { label: "Veränderung insgesamt", answer: changePct(old, third), unit: "%" },
        ],
        solution: `Jahr 2: ${fmtInt(old)} · ${fmt((100 + pct) / 100, 3)} = ${fmt(neu)} Mrd. € · Jahr 3: ${fmt(neu)} · ${fmt((100 + pct2) / 100, 3)} = ${fmt(third)} Mrd. € · (${fmt(third)} − ${fmtInt(old)}) : ${fmtInt(old)} · 100 % = ${fmt(changePct(old, third))} %.`,
      };
    }

    case "inflationRate": {
      const vpiOld = pick(rng, [110, 115, 118, 120, 125]);
      const pct = pick(rng, [1.5, 2, 2.5, 3, 4, 5]);
      const vpiNew = money((vpiOld * (100 + pct)) / 100);
      if (level === 1)
        return {
          prompt: `Der Verbraucherpreisindex steigt von ${fmt(vpiOld, 1)} auf ${fmt(vpiNew)} Punkte. Berechne die Veränderung in Punkten und die Inflationsrate.`,
          hint: "Veränderung = VPI neu − VPI alt. Inflationsrate = Veränderung : VPI alt · 100 %.",
          fields: [
            { label: "Veränderung", answer: money(vpiNew - vpiOld), unit: "Punkte" },
            { label: "Inflationsrate", answer: changePct(vpiOld, vpiNew), unit: "%" },
          ],
          solution: `${fmt(vpiNew)} − ${fmt(vpiOld, 1)} = ${fmt(money(vpiNew - vpiOld))} Punkte · ${fmt(money(vpiNew - vpiOld))} : ${fmt(vpiOld, 1)} · 100 % = ${fmt(changePct(vpiOld, vpiNew))} %.`,
        };
      const basket = pick(rng, [60, 80, 120, 150, 200]);
      const newPrice = money((basket * (100 + pct)) / 100);
      const realValue = money((100 * 100) / (100 + pct));
      return {
        prompt: `Ein Wocheneinkauf kostet heute ${fmtInt(basket)} €. Die Inflationsrate beträgt ${fmt(pct, 1)} %. Was kostet derselbe Einkauf in einem Jahr, und wie viel sind 100 € Erspartes ohne Zinsen dann noch in Preisen von heute wert?`,
        hint: "Neuer Preis = Preis · (100 + Rate) : 100. Kaufkraft von 100 € = 100 € · 100 : (100 + Rate).",
        fields: [
          { label: "Preis in einem Jahr", answer: newPrice, unit: "€" },
          { label: "Kaufkraft von 100 €", answer: realValue, unit: "€" },
        ],
        solution: `${fmtInt(basket)} € · ${fmt((100 + pct) / 100, 3)} = ${fmt(newPrice)} € · 100 € · 100 : ${fmt(100 + pct, 1)} = ${fmt(realValue)} €.`,
      };
    }

    case "trainingPayTotal": {
      const y1 = pick(rng, [820, 880, 920, 950, 1000, 1050]);
      if (level === 1) {
        const y2 = y1 + pick(rng, [60, 80, 100]);
        const y3 = y2 + pick(rng, [60, 80, 100]);
        const total = 12 * (y1 + y2 + y3);
        return {
          prompt: `Laut Ausbildungsvertrag erhältst du im ersten Jahr ${fmtInt(y1)} €, im zweiten ${fmtInt(y2)} € und im dritten ${fmtInt(y3)} € im Monat. Berechne die Vergütung im dritten Ausbildungsjahr und in der gesamten dreijährigen Ausbildung.`,
          hint: "Jahresvergütung = Monatsbetrag · 12. Gesamt = Summe der drei Jahre.",
          fields: [
            { label: "Drittes Jahr", answer: 12 * y3, unit: "€" },
            { label: "Gesamte Ausbildung", answer: total, unit: "€" },
          ],
          solution: `3. Jahr: ${fmtInt(y3)} € · 12 = ${fmtInt(12 * y3)} € · gesamt: 12 · (${fmtInt(y1)} + ${fmtInt(y2)} + ${fmtInt(y3)}) € = ${fmtInt(total)} €.`,
        };
      }
      const min2 = money(y1 * 1.18);
      const min3 = money(y1 * 1.35);
      return {
        prompt: `Eine Mindestvergütung steigt nach § 17 BBiG im zweiten Ausbildungsjahr um 18 % und im dritten um 35 %, jeweils gegenüber dem ersten Jahr. Angenommen, die Mindestvergütung im ersten Jahr beträgt ${fmtInt(y1)} €. Berechne die Mindestvergütung im zweiten und im dritten Jahr.`,
        hint: "Zweites Jahr = erstes Jahr · 1,18. Drittes Jahr = erstes Jahr · 1,35.",
        fields: [
          { label: "Zweites Jahr", answer: min2, unit: "€" },
          { label: "Drittes Jahr", answer: min3, unit: "€" },
        ],
        solution: `${fmtInt(y1)} € · 1,18 = ${fmt(min2)} € · ${fmtInt(y1)} € · 1,35 = ${fmt(min3)} €.`,
      };
    }

    case "apprenticeHours": {
      const start = pick(rng, [6, 6.5, 7, 7.5, 8]);
      const work = pick(rng, [7, 7.5, 8]);
      const pause = work > 6 ? 1 : 0.5;
      const end = start + work + pause;
      const days = pick(rng, [3, 4]);
      const r = apprenticeWeek(17, start, work, days, true);
      if (level === 1)
        return {
          prompt: `Ein 17‑jähriger Azubi arbeitet an ${days} Tagen von ${clockText(start)} Uhr bis ${clockText(end)} Uhr mit 60 Minuten Pause. Einmal pro Woche hat er einen langen Berufsschultag, der mit 8 Stunden zählt. Berechne die tägliche Arbeitszeit im Betrieb und die Wochenarbeitszeit.`,
          hint: "Arbeitszeit = Ende − Beginn − Pause. Woche = Tage · Arbeitszeit + 8 Std. Berufsschule.",
          fields: [
            { label: "Arbeitszeit je Betriebstag", answer: work, unit: "Std." },
            { label: "Wochenarbeitszeit", answer: r.weekly, unit: "Std." },
          ],
          solution: `${clockText(end)} − ${clockText(start)} = ${fmt(work + pause, 1)} Std. − 1 Std. Pause = ${fmt(work, 1)} Std. · Woche: ${days} · ${fmt(work, 1)} + 8 = ${fmt(r.weekly)} Std.`,
        };
      const age = pick(rng, [15, 16, 17]);
      const vacation = age < 16 ? 30 : age < 17 ? 27 : 25;
      const rest = money(40 - r.weekly);
      return {
        prompt: `Eine Azubi ist am 1. Januar ${age} Jahre alt. Sie arbeitet an ${days} Tagen je ${fmt(work, 1)} Stunden im Betrieb und hat einmal pro Woche einen langen Berufsschultag. Wie viele Werktage Urlaub stehen ihr nach § 19 JArbSchG zu, wie viele Stunden arbeitet sie pro Woche einschließlich Berufsschule, und wie viele Stunden bleiben bis zur Grenze von 40 Stunden?`,
        hint: "Urlaub: unter 16 Jahren 30, unter 17 Jahren 27, unter 18 Jahren 25 Werktage. Berufsschultag = 8 Std.",
        fields: [
          { label: "Urlaub", answer: vacation, unit: "Werktage" },
          { label: "Wochenstunden", answer: r.weekly, unit: "Std." },
          { label: "Bis 40 Std.", answer: rest, unit: "Std." },
        ],
        solution: `Alter ${age} am 1. Januar → ${vacation} Werktage · ${days} · ${fmt(work, 1)} + 8 = ${fmt(r.weekly)} Std. · 40 − ${fmt(r.weekly)} = ${fmt(rest)} Std.`,
      };
    }

    case "accountFees": {
      const monthly = pick(rng, [2.5, 3.5, 4.9, 5.9, 6.95]);
      const perBooking = pick(rng, [0.1, 0.15, 0.2, 0.25]);
      const bookings = pick(rng, [20, 25, 30, 40]);
      const card = pick(rng, [0, 6, 10, 12, 15]);
      const cost = accountYearCost(monthly, perBooking, bookings, card);
      if (level === 1)
        return {
          prompt: `Ein Girokonto kostet ${fmt(monthly)} € im Monat, jede beleglose Buchung ${fmt(perBooking)} €, die Debitkarte ${fmtInt(card)} € im Jahr. Du hast etwa ${bookings} Buchungen im Monat. Berechne die Buchungskosten im Jahr und die gesamten Jahreskosten.`,
          hint: "Buchungskosten = Buchungen · Preis · 12. Jahreskosten = Grundpreis · 12 + Buchungskosten + Karte.",
          fields: [
            { label: "Buchungskosten im Jahr", answer: money(12 * bookings * perBooking), unit: "€" },
            { label: "Jahreskosten", answer: cost, unit: "€" },
          ],
          solution: `Buchungen: ${bookings} · ${fmt(perBooking)} € · 12 = ${fmt(money(12 * bookings * perBooking))} € · Jahreskosten = ${fmt(monthly)} € · 12 + ${fmt(money(12 * bookings * perBooking))} € + ${fmtInt(card)} € = ${fmt(cost)} €.`,
        };
      const flat = pick(rng, [6.9, 7.9, 8.5, 9.9]);
      const flatCost = money(12 * flat);
      return {
        prompt: `Ab 18 endet Bens kostenloses Jugendkonto. Konto A kostet ${fmt(monthly)} € im Monat plus ${fmt(perBooking)} € je Buchung und ${fmtInt(card)} € für die Karte im Jahr. Konto B kostet pauschal ${fmt(flat)} € im Monat mit allen Buchungen und Karte. Ben hat ${bookings} Buchungen im Monat. Berechne die Jahreskosten beider Konten und die Ersparnis mit dem günstigeren.`,
        hint: "Konto A: Grundpreis · 12 + Buchungen · Preis · 12 + Karte. Konto B: Pauschale · 12.",
        fields: [
          { label: "Konto A", answer: cost, unit: "€" },
          { label: "Konto B", answer: flatCost, unit: "€" },
          { label: "Ersparnis", answer: money(Math.abs(cost - flatCost)), unit: "€" },
        ],
        solution: `A: ${fmt(monthly)} · 12 + ${bookings} · ${fmt(perBooking)} · 12 + ${fmtInt(card)} = ${fmt(cost)} € · B: ${fmt(flat)} · 12 = ${fmt(flatCost)} € · Ersparnis ${fmt(money(Math.abs(cost - flatCost)))} € mit Konto ${cost <= flatCost ? "A" : "B"}.`,
      };
    }

    case "rentOrBuy": {
      const price = pick(rng, [149, 180, 240, 299, 349, 420]);
      const rent = pick(rng, [18, 25, 30, 35, 45]);
      const days = rng.int(2, 9);
      const breakEven = Math.ceil(money(price / rent));
      if (level === 1)
        return {
          prompt: `Ein Gerät für das Projekt kostet ${fmtInt(price)} € beim Kauf oder ${fmtInt(rent)} € Miete pro Tag. Ihr braucht es ${days} Tage. Berechne die Mietkosten und ab wie vielen Tagen der Kauf günstiger oder gleich teuer wäre (aufgerundet).`,
          hint: "Mietkosten = Miete pro Tag · Tage. Grenze = Kaufpreis : Miete pro Tag, auf ganze Tage aufrunden.",
          fields: [
            { label: "Mietkosten", answer: days * rent, unit: "€" },
            { label: "Kauf lohnt ab", answer: breakEven, unit: "Tage" },
          ],
          solution: `Miete = ${days} · ${fmtInt(rent)} € = ${fmtInt(days * rent)} € · Grenze = ${fmtInt(price)} : ${fmtInt(rent)} = ${fmt(price / rent)}, aufgerundet ${breakEven} Tage.`,
        };
      const resale = Math.round((price * pick(rng, [30, 40, 50])) / 100);
      const net = price - resale;
      const be2 = Math.ceil(money(net / rent));
      return {
        prompt: `Die Schule überlegt, ein Farbsprühgerät für ${fmtInt(price)} € zu kaufen und nach dem Projekt für ${fmtInt(resale)} € gebraucht weiterzuverkaufen. Mieten kostet ${fmtInt(rent)} € pro Tag. Berechne die tatsächlichen Kosten des Kaufs und ab wie vielen Nutzungstagen der Kauf mit Weiterverkauf günstiger oder gleich teuer ist (aufgerundet).`,
        hint: "Tatsächliche Kosten = Kaufpreis − Verkaufserlös. Grenze = tatsächliche Kosten : Miete pro Tag, aufrunden.",
        fields: [
          { label: "Kosten des Kaufs", answer: net, unit: "€" },
          { label: "Kauf lohnt ab", answer: be2, unit: "Tage" },
        ],
        solution: `${fmtInt(price)} € − ${fmtInt(resale)} € = ${fmtInt(net)} € · ${fmtInt(net)} : ${fmtInt(rent)} = ${fmt(net / rent)}, aufgerundet ${be2} Tage.`,
      };
    }

    case "qualitySample": {
      if (level === 1) {
        const checked = pick(rng, [20, 25, 40, 50, 80, 200]);
        const defects = rng.int(1, Math.max(2, Math.round(checked / 8)));
        return {
          prompt: `Bei einer Qualitätskontrolle werden ${checked} Teile geprüft, ${defects} davon liegen außerhalb der Toleranz. Berechne die Ausschussquote und die Zahl der guten Teile.`,
          hint: "Ausschussquote = fehlerhafte Teile : geprüfte Teile · 100 %.",
          fields: [
            { label: "Ausschussquote", answer: money((defects / checked) * 100), unit: "%" },
            { label: "Gute Teile", answer: checked - defects, unit: "Stück" },
          ],
          solution: `${defects} : ${checked} · 100 % = ${fmt(money((defects / checked) * 100))} % · gute Teile = ${checked} − ${defects} = ${checked - defects} Stück.`,
        };
      }
      const target = pick(rng, [250, 500, 750, 1000]);
      const tol = pick(rng, [3, 4, 5]);
      const offsets = Array.from({ length: 10 }, () => rng.int(-(tol + 3), tol + 3));
      const weights = offsets.map((o) => target + o);
      const defects = offsets.filter((o) => Math.abs(o) > tol).length;
      return {
        prompt: `Sollgewicht ${target} g, Toleranz ± ${tol} g. Eine Stichprobe von 10 Packungen wiegt: ${weights.map((x) => `${x} g`).join("; ")}. Wie viele Packungen sind fehlerhaft, und wie hoch ist die Ausschussquote?`,
        hint: `Fehlerhaft ist jede Packung unter ${target - tol} g oder über ${target + tol} g. Quote = fehlerhaft : 10 · 100 %.`,
        fields: [
          { label: "Fehlerhafte Packungen", answer: defects, unit: "Stück" },
          { label: "Ausschussquote", answer: defects * 10, unit: "%" },
        ],
        solution: `Erlaubt sind ${target - tol} g bis ${target + tol} g · außerhalb: ${weights.filter((x) => Math.abs(x - target) > tol).map((x) => `${x} g`).join(", ") || "keine"} · ${defects} : 10 · 100 % = ${defects * 10} %.`,
      };
    }
  }
}
