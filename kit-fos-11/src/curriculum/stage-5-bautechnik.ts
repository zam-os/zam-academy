import { ablaufplanLab, gewerkeLab, heizlastLab, uWertLab } from "../lab/labs-5-bautechnik";
import type { ExerciseGenerator, ExerciseTask, Stage } from "../model/types";
import { fmt } from "../exercises/format";
import { cases, cc, explain, lesson, task, textField, numberField, withSlips } from "./helpers";

const id = "bautechnik";
const module = "5";

/** A number the way the German texts of this package write it: no thousands point. */
function zahl(value: number, digits = 2): string {
  return fmt(value, digits).replace(".", " ");
}

interface TextFall {
  prompt: string;
  answers: string[];
  placeholder: string;
  hint: string;
  why: string;
  result: string;
  slips: Array<[string, string]>;
}

/** A task that asks for a term: Level 1 guides, Level 2 transfers. */
function textCases(id: string, guided: TextFall[], transfer: TextFall[]): ExerciseGenerator {
  return {
    id,
    make(rng, level): ExerciseTask {
      const item = rng.pick(level === 1 ? guided : transfer);
      return task({
        prompt: level === 1 ? `${item.prompt} Notiere den Fachbegriff.` : item.prompt,
        hint: item.hint,
        steps: [item.why],
        result: item.result,
        fields: [textField("Fachbegriff", item.answers, item.placeholder, item.slips)],
      });
    },
  };
}

// ─── Generators ───────────────────────────────────────────────────────────

const gewerkZuordnen = cases(
  "gewerk-zuordnen",
  [
    cc(
      "Welches Gewerk stellt Fundament und Bodenplatte her?",
      "Rohbau",
      ["Innenausbau", "Technische Gewerke"],
      "Fundament und Bodenplatte sind Bausubstanz und tragen das ganze Gebäude.",
      "Frage dich, ob die Aufgabe das Tragwerk oder die Technik betrifft.",
    ),
    cc(
      "Welches Gewerk verlegt die Heizungsleitungen?",
      "Technische Gewerke",
      ["Rohbau", "Innenausbau"],
      "Heizung und Sanitär zählen zu den technischen Gewerken.",
      "Welches Gewerk arbeitet mit Leitungen, Anschlüssen und Geräten?",
    ),
    cc(
      "Welches Gewerk bringt den Putz auf?",
      "Innenausbau",
      ["Rohbau", "Technische Gewerke"],
      "Der Putz ist Ausbauarbeit und setzt einen trockenen Rohbau voraus.",
      "Putz gestaltet die Oberfläche des Raums.",
    ),
  ],
  [
    cc(
      "Eine Fachfirma setzt Fenster und Türen ein. Welches Gewerk führt den Auftrag aus?",
      "Innenausbau",
      ["Rohbau", "Technische Gewerke"],
      "Fenster und Türen gehören zum Innenausbau.",
      "Auch wenn der Einbau früh erfolgt: Es geht um den Ausbau des Raums.",
    ),
    cc(
      "Ein Auftrag betrifft das Verlegen von Elektroleitungen in Wand und Decke. Welches Gewerk führt ihn aus?",
      "Technische Gewerke",
      ["Rohbau", "Innenausbau"],
      "Elektroleitungen gehören zu den technischen Gewerken.",
      "Welches Gewerk plant die Leitungswege schon im Rohbau?",
    ),
    cc(
      "Ein Auftrag betrifft das Herstellen von Wänden und Decken aus Mauerwerk. Welches Gewerk führt ihn aus?",
      "Rohbau",
      ["Innenausbau", "Technische Gewerke"],
      "Wände und Decken sind Tragwerk, also Rohbau.",
      "Geht es um die tragende Konstruktion?",
    ),
  ],
);

const gewerkBegriff = textCases(
  "gewerk-begriff",
  [
    {
      prompt:
        "Ein Bauunternehmen fasst alle Tätigkeiten, die es an einem Bauwerk erbringt, in fachliche Tätigkeitsbereiche zusammen. Wie nennt man einen solchen Tätigkeitsbereich?",
      answers: ["Gewerk", "Gewerke", "das Gewerk"],
      placeholder: "z. B. Gewerk",
      hint: "Der Begriff ist die Abkürzung für den Handwerksberuf.",
      why: "Ein fachlicher Tätigkeitsbereich mit eigener Qualifikation und eigenem Anforderungsprofil heißt Gewerk.",
      result: "Gewerk",
      slips: [
        [
          "Bauteil",
          "Ein Bauteil ist ein Bauteil des Bauwerks, zum Beispiel ein Wandpfeiler, keine Tätigkeitsgruppe.",
        ],
        [
          "Bauteilgruppe",
          "Eine Bauteilgruppe fasst Bauteile zusammen, keine Tätigkeiten mit gemeinsamem Anforderungsprofil.",
        ],
      ],
    },
    {
      prompt:
        "Welches Fachwort bezeichnet die Gesamtheit der Anforderungen, die ein Gewerk an seine Umgebung stellt, zum Beispiel Tragfähigkeit, Termine und Toleranzen?",
      answers: ["Anforderungsprofil", "Anforderungsprofile", "das Anforderungsprofil"],
      placeholder: "z. B. Anforderungsprofil",
      hint: "Es ist die Summe aller Ansprüche eines Gewerks an seine Umgebung.",
      why: "Die Summe der Anforderungen eines Gewerks an Baustoffe, Personal, Termine und Toleranzen ist sein Anforderungsprofil.",
      result: "Anforderungsprofil",
      slips: [
        [
          "Leistungsverzeichnis",
          "Das Leistungsverzeichnis beschreibt die erbrachten Leistungen, nicht die Anforderungen.",
        ],
        [
          "Bauablaufplan",
          "Der Bauablaufplan zeigt die Abfolge der Gewerke, nicht deren Anforderungen.",
        ],
      ],
    },
    {
      prompt:
        "Wie heißt die Stelle, an der die Anforderungen zweier Gewerke aufeinandertreffen, zum Beispiel die Leitungswege in einer Decke?",
      answers: ["Schnittstelle", "Schnittstellen", "die Schnittstelle"],
      placeholder: "z. B. Schnittstelle",
      hint: "Zwei Gewerke treffen dort aneinander.",
      why: "An der Schnittstelle müssen die Gewerke ihre Anforderungen miteinander vereinbaren.",
      result: "Schnittstelle",
      slips: [
        [
          "Trennfuge",
          "Eine Trennfuge ist ein Bauteil, keine Vereinbarung zwischen zwei Gewerken.",
        ],
        [
          "Bauteilkante",
          "Die Kante eines Bauteils ist kein Abstimmungsort zwischen zwei Gewerken.",
        ],
      ],
    },
  ],
  [
    {
      prompt:
        "Welches Verzeichnis beschreibt die Leistungen eines Bauunternehmens einzeln, mit Art und Umfang?",
      answers: ["Leistungsverzeichnis", "das Leistungsverzeichnis"],
      placeholder: "z. B. Leistungsverzeichnis",
      hint: "Es ist die Grundlage der Vergabe.",
      why: "Das Leistungsverzeichnis beschreibt jede Leistung einzeln nach Art und Umfang; danach wird das Gewerk zugeordnet.",
      result: "Leistungsverzeichnis",
      slips: [
        [
          "Anforderungsprofil",
          "Das Anforderungsprofil beschreibt, was ein Gewerk braucht, nicht was es erbringt.",
        ],
        [
          "Bauablaufplan",
          "Der Bauablaufplan ordnet die Leistungen der Zeit zu, er beschreibt sie nicht.",
        ],
      ],
    },
    {
      prompt:
        "Welcher Fachbegriff bezeichnet die Fuge in einem Bauwerk, die Bewegung aufnehmen soll, damit keine Risse entstehen?",
      answers: ["Dehnfuge", "Bewegungsfuge", "die Dehnfuge"],
      placeholder: "z. B. Dehnfuge",
      hint: "Sie muss Temperaturänderungen aufnehmen können.",
      why: "Eine Dehnfuge (Bewegungsfuge) nimmt die Bewegung des Bauwerks auf und verhindert Risse.",
      result: "Dehnfuge",
      slips: [
        [
          "Stoßfuge",
          "Eine Stoßfuge ist die Verbindung zweier Bauteile, sie nimmt keine Bewegung auf.",
        ],
        [
          "Kopfplatte",
          "Die Kopfplatte ist ein Bauteil am Stützenkopf, keine Fuge.",
        ],
      ],
    },
    {
      prompt:
        "Wie heißt die Fläche auf der Baustelle, auf der Material gelagert wird, bevor es eingebaut wird?",
      answers: ["Lagerfläche", "Baustellenlager", "Bauhof", "die Lagerfläche"],
      placeholder: "z. B. Lagerfläche",
      hint: "Dort liegt der Vorrat, der zur richtigen Zeit verbraucht wird.",
      why: "Die Lagerfläche (das Baustellenlager) ist die Vorratsfläche der Baustelle; ihre Größe bestimmt die Logistik.",
      result: "Lagerfläche",
      slips: [
        [
          "Arbeitsfläche",
          "Auf der Arbeitsfläche wird gebaut, gelagert wird auf der Lagerfläche.",
        ],
        [
          "Montagefläche",
          "Die Montagefläche ist der Ort des Einbaus, nicht des Lagerns.",
        ],
      ],
    },
  ],
);

const baulogistikZustaendig = cases(
  "baulogistik-zustaendig",
  [
    cc(
      "Welches Gewerk liegt auf dem kritischen Pfad, wenn der Innenausbau 15 Tage und die Fassade 12 Tage dauern?",
      "Der Innenausbau",
      ["Die Fassade", "Beide Zweige sind kritisch"],
      "Auf dem kritischen Pfad liegt der längere der beiden parallelen Zweige.",
      "Vergleiche, welcher Zweig länger dauert.",
    ),
    cc(
      "Was bezeichnet die Pufferzeit eines Gewerks?",
      "Die Differenz zwischen dem frühestmöglichen und dem spätesten Termin",
      ["Die Verzögerung, die der Bauherr hinnehmen muss", "Die Zeit, die für die Abnahme bleibt"],
      "Die Pufferzeit ist die Spanne zwischen frühestem und spätestem Termin.",
      "Wie viel Zeit kann das Gewerk schieben, ohne den Termin zu gefährden?",
    ),
    cc(
      "Welche Angabe braucht ein Gewerk, damit die Gewerke miteinander abgestimmt werden können?",
      "Termine und Schnittstellen zu den Nachbargewerken",
      ["Nur die eigene Dauer", "Der Name des Bauleiters"],
      "Ohne Schnittstellen und Termine entstehen Konflikte auf der Baustelle.",
      "Was muss der Nachbar wissen, bevor er anfängt?",
    ),
  ],
  [
    cc(
      "Der Innenausbau gerät 4 Tage in Verzug. Er hat noch 6 Tage Puffer, die Fassade liegt auf dem kritischen Pfad. Was passiert mit dem Fertigstellungstermin?",
      "Der Termin bleibt, weil der Puffer den Verzug auffängt",
      ["Der Termin verschiebt sich um 4 Tage", "Der Termin verschiebt sich um 6 Tage"],
      "Der Innenausbau liegt nicht auf dem kritischen Pfad; sein Puffer von 6 Tagen fängt die 4 Tage auf.",
      "Liegt das betroffene Gewerk auf dem kritischen Pfad?",
    ),
    cc(
      "Ein Gewerk auf dem kritischen Pfad verzögert sich um 3 Tage. Wie ändert sich die Bauzeit?",
      "Sie verlängert sich um 3 Tage",
      ["Sie bleibt gleich, weil genug Puffer da ist", "Sie verkürzt sich um 3 Tage"],
      "Nur Verzögerungen auf dem kritischen Pfad verschieben den Termin.",
      "Was passiert mit einem Gewerk ohne Puffer?",
    ),
    cc(
      "Welches Planungsmittel zeigt die Abhängigkeiten zwischen Gewerken und ihren Schnittstellen?",
      "Der Netzplan mit Knoten und Pfeilen",
      ["Die Stückliste des Rohbaus", "Der Energieausweis"],
      "Der Netzplan stellt Vorgänger und Nachfolger als Knoten und Pfeile dar.",
      "Welche Darstellung zeigt, was nach was kommt?",
    ),
  ],
);

const bauzeitBerechnen: ExerciseGenerator = {
  id: "bauzeit-berechnen",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const einrichtung = 5;
      const rohbau = 20;
      const dach = 8;
      const technik = 10;
      const uebergabe = 3;
      const [fassade, ausbau] = rng.pick([
        [15, 12],
        [15, 10],
        [12, 12],
        [12, 14],
      ]);
      const dachEnde = einrichtung + rohbau + dach;
      const zweig = Math.max(fassade, ausbau);
      const dauer = dachEnde + zweig + technik + uebergabe;
      return task({
        prompt: `Baustelleneinrichtung ${einrichtung} Tage, Rohbau ${rohbau} Tage, Dach ${dach} Tage. Danach laufen Fassade (${fassade} Tage) und Innenausbau (${ausbau} Tage) parallel, danach die technischen Gewerke (${technik} Tage) und die Bauübergabe (${uebergabe} Tage). Wie lange dauert die Baustelle insgesamt?`,
        given: [
          `Baustelleneinrichtung: ${einrichtung} Tage`,
          `Rohbau: ${rohbau} Tage`,
          `Dach: ${dach} Tage`,
          `Fassade: ${fassade} Tage, Innenausbau: ${ausbau} Tage (parallel)`,
          `Technische Gewerke: ${technik} Tage`,
          `Bauübergabe: ${uebergabe} Tage`,
        ],
        hint: "Fassade und Innenausbau starten beide nach dem Dach: Es zählt nur der längere der beiden Zweige.",
        steps: [
          `Einrichtung ${einrichtung} Tage und Rohbau ${rohbau} Tage: nach ${einrichtung + rohbau} Tagen beginnt der Dachbau.`,
          `Dach ${dach} Tage: das Dach ist nach ${dachEnde} Tagen fertig.`,
          `Fassade (${fassade} Tage) und Innenausbau (${ausbau} Tage) laufen parallel; der längere Zweig (${zweig} Tage) endet nach ${dachEnde + zweig} Tagen.`,
          `Technische Gewerke ${technik} Tage: Ende nach ${dachEnde + zweig + technik} Tagen.`,
          `Bauübergabe ${uebergabe} Tage: die Baustelle ist nach ${dauer} Tagen fertig.`,
        ],
        result: `Gesamtbauzeit = ${zahl(dauer, 0)} Tage`,
        fields: [
          withSlips(
            numberField("Gesamtbauzeit =", dauer, "Tage", 0),
            [
              dauer + Math.min(fassade, ausbau),
              "Fassade und Innenausbau wurden addiert statt parallel gerechnet.",
            ],
            [dauer - einrichtung, "Die Baustelleneinrichtung fehlt in deiner Rechnung."],
            [dauer + rohbau, "Der Rohbau wurde doppelt gerechnet."],
          ),
        ],
      });
    }
    const puffer = 7;
    return {
      prompt:
        "Ein Rohbau dauert 24 Tage, das Dach 10 Tage. Danach laufen Fassade (18 Tage) und Innenausbau (11 Tage) parallel, anschließend die technischen Gewerke (12 Tage). Baustelleneinrichtung (6 Tage) und Bauübergabe (4 Tage) sind fest eingeplant. Wie viele Tage Puffer hat der kürzere Zweig?",
      given: [
        "Rohbau: 24 Tage, Dach: 10 Tage",
        "Fassade: 18 Tage, Innenausbau: 11 Tage (parallel)",
        "Technische Gewerke: 12 Tage",
        "Baustelleneinrichtung: 6 Tage, Bauübergabe: 4 Tage",
      ],
      fields: [
        withSlips(
          numberField("Pufferzeit =", puffer, "Tage", 0),
          [29, "Du hast die beiden Zweige addiert statt ihre Differenz zu bilden."],
          [3.5, "Du hast die Differenz halbiert."],
        ),
      ],
      steps: [
        "Beide Zweige starten nach dem Dach, sie laufen also parallel.",
        "Die Fassade dauert 18 Tage, der Innenausbau 11 Tage.",
        "Der längere Zweig (18 Tage) liegt auf dem kritischen Pfad.",
        "Puffer = 18 − 11 = 7 Tage.",
      ],
    };
  },
};

const uWertBerechnen: ExerciseGenerator = {
  id: "u-wert-berechnen",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const dicke = rng.pick([8, 12, 16, 20]);
      const rPutz = 0.015 / 1.0;
      const rMauer = 0.24 / 0.35;
      const rDaemm = dicke / 100 / 0.04;
      const rGesamt = 0.13 + rPutz + rMauer + rDaemm + 0.04;
      const u = 1 / rGesamt;
      const antwort = Math.round(u * 100) / 100;
      const ohneDaemmung = Math.round((1 / (0.13 + 0.04 + rPutz + rMauer)) * 100) / 100;
      const ohneMauer = Math.round((1 / (0.13 + 0.04 + rPutz + rDaemm)) * 100) / 100;
      const cmStattM = Math.round((1 / (0.13 + 0.04 + rPutz + rMauer + dicke / 0.04)) * 10000) / 10000;
      return task({
        prompt: `Eine Außenwand besteht aus 1,5 cm Außenputz (λ = 1,0 W/(m·K)), 24 cm Mauerwerk (λ = 0,35 W/(m·K)) und ${dicke} cm Mineralwolledämmung (λ = 0,04 W/(m·K)). Die Wärmeübergangswiderstände betragen Rsi = 0,13 m²·K/W und Rse = 0,04 m²·K/W. Berechne den U-Wert der Außenwand.`,
        given: [
          "Außenputz: 1,5 cm, λ = 1,0 W/(m·K)",
          "Mauerwerk: 24 cm, λ = 0,35 W/(m·K)",
          `Mineralwolle: ${dicke} cm, λ = 0,04 W/(m·K)`,
          "Rsi = 0,13 m²·K/W und Rse = 0,04 m²·K/W",
        ],
        hint: "U = 1 / (R<sub>si</sub> + Σ d<sub>i</sub>/λ<sub>i</sub> + R<sub>se</sub>) — bilde zuerst jeden Schichtwiderstand d/λ.",
        steps: [
          "R Putz = 0,015 m ÷ 1,0 W/(m·K) = 0,015 m²·K/W",
          "R Mauerwerk = 0,24 m ÷ 0,35 W/(m·K) = 0,686 m²·K/W",
          `R Dämmung = ${zahl(dicke / 100, 2)} m ÷ 0,04 W/(m·K) = ${zahl(rDaemm, 2)} m²·K/W`,
          `R gesamt = 0,13 + 0,015 + 0,686 + ${zahl(rDaemm, 2)} + 0,04 = ${zahl(rGesamt, 2)} m²·K/W`,
          `U = 1 ÷ ${zahl(rGesamt, 2)} = ${zahl(u, 3)} W/(m²·K)`,
        ],
        result: `U = ${zahl(antwort, 2)} W/(m²·K)`,
        fields: [
          withSlips(
            { ...numberField("U-Wert =", antwort, "W/(m²·K)", 2), absTolerance: 0.015 },
            [ohneDaemmung, "Du hast die Dämmschicht vergessen."],
            [ohneMauer, "Du hast das Mauerwerk vergessen."],
            [cmStattM, "Du hast die Dicke in Zentimetern statt in Metern eingesetzt."],
          ),
        ],
      });
    }
    const rGips = 0.01 / 0.6;
    const rMauer = 0.115 / 0.35;
    const rGesamt = 0.13 + rGips + rMauer + 0.13;
    const u = 1 / rGesamt;
    const antwort = Math.round(u * 100) / 100;
    const ohneUebergang = Math.round((1 / (rGips + rMauer)) * 100) / 100;
    const mitAussen = Math.round((1 / (0.13 + rGips + rMauer + 0.04)) * 100) / 100;
    const malStattGeteilt =
      Math.round((1 / (0.26 + 0.01 * 0.6 + 0.115 * 0.35)) * 100) / 100;
    const cmStattM = Math.round((1 / (0.26 + rGips + 11.5 / 0.35)) * 10000) / 10000;
    return {
      prompt:
        "Eine Innenwand besteht aus 1,0 cm Gipsputz (λ = 0,6 W/(m·K)) und 11,5 cm Mauerwerk (λ = 0,35 W/(m·K)). Beide Seiten grenzen an Raumluft, dort gilt jeweils Rsi = 0,13 m²·K/W. Bestimme den U-Wert dieser Innenwand und gib ihn auf zwei Nachkommastellen an.",
      given: [
        "Gipsputz: 1,0 cm, λ = 0,6 W/(m·K)",
        "Mauerwerk: 11,5 cm, λ = 0,35 W/(m·K)",
        "Beide Seiten: Rsi = 0,13 m²·K/W",
      ],
      fields: [
        withSlips(
          { ...numberField("U-Wert =", antwort, "W/(m²·K)", 2), absTolerance: 0.015 },
          [ohneUebergang, "Du hast die Wärmeübergangswiderstände vergessen."],
          [mitAussen, "Du hast außen Rse = 0,04 angesetzt. Eine Innenwand grenzt auf beiden Seiten an Raumluft."],
          [malStattGeteilt, "Du hast d mit λ multipliziert statt zu teilen."],
          [cmStattM, "Du hast die Dicke in Zentimetern statt in Metern eingesetzt."],
        ),
      ],
      steps: [
        "R Gipsputz = 0,01 m ÷ 0,6 W/(m·K) = 0,0167 m²·K/W",
        "R Mauerwerk = 0,115 m ÷ 0,35 W/(m·K) = 0,3286 m²·K/W",
        `R gesamt = 0,13 + 0,0167 + 0,3286 + 0,13 = ${zahl(rGesamt, 4)} m²·K/W`,
        `U = 1 ÷ ${zahl(rGesamt, 4)} = ${zahl(u, 3)} W/(m²·K)`,
      ],
    };
  },
};

const waermeschutzMassnahme = cases(
  "waermeschutz-massnahme",
  [
    cc(
      "Welche Schicht verbessert den U-Wert einer Außenwand am stärksten?",
      "Eine dickere Dämmschicht mit kleiner Wärmeleitfähigkeit",
      ["Ein dickerer Außenputz", "Eine dunklere Außenfarbe"],
      "Die Dämmschicht bringt viel Wärmedurchgangswiderstand d/λ und senkt den U-Wert wirksam.",
      "Welche Schicht liefert den größten Anteil am Widerstand?",
    ),
    cc(
      "Welche Größe beschreibt, wie viel Wärme ein Bauteil je Quadratmeter und Kelvin verliert?",
      "Der U-Wert",
      ["Die Wärmeleitfähigkeit λ", "Die Wärmekapazität"],
      "Der U-Wert ist der Wärmedurchgangskoeffizient des ganzen Bauteils.",
      "Der Kehrwert des Gesamtwiderstands ist gesucht.",
    ),
    cc(
      "Wie wirkt sich eine verdoppelte Dämmstärke auf den U-Wert aus?",
      "Der U-Wert sinkt, aber nicht auf die Hälfte",
      ["Der U-Wert sinkt genau auf die Hälfte", "Der U-Wert bleibt gleich"],
      "Nur der Dämmanteil des Widerstands verdoppelt sich; der U-Wert ist der Kehrwert der Summe.",
      "Der U-Wert ist der Kehrwert einer Summe.",
    ),
  ],
  [
    cc(
      "Ein Bauteil hat den U-Wert 1,15 W/(m²·K). Was bedeutet diese Zahl?",
      "Je Quadratmeter und Kelvin gehen 1,15 W verloren",
      ["Das Bauteil hält 1,15 W Wärme", "Das Bauteil ist 1,15 cm dick"],
      "Der U-Wert ist der Verlust je Quadratmeter Bauteilfläche und Kelvin Temperaturunterschied.",
      "Welche Einheit hat der U-Wert?",
    ),
    cc(
      "Welche Maßnahme wirkt direkt auf den Wärmeverlust durch die Außenwand?",
      "Die Dämmstärke erhöhen",
      ["Die Raumtemperatur senken", "Die Heizkörper größer wählen"],
      "Die Dämmstärke vergrößert den Widerstand der Außenwand und senkt damit den Verlust.",
      "Was verändert den Widerstand der Wand?",
    ),
    cc(
      "Welchen Einfluss hat eine bessere Wärmedämmung auf den Heizenergiebedarf eines Hauses?",
      "Der Heizenergiebedarf sinkt",
      ["Der Heizenergiebedarf steigt", "Der Heizenergiebedarf bleibt gleich"],
      "Weniger Transmissionsverlust bedeutet weniger Wärme, die zugeheizt werden muss.",
      "Was passiert mit dem Verlust durch die Hülle?",
    ),
  ],
);

const heizlastBerechnen: ExerciseGenerator = {
  id: "heizlast-berechnen",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const fall = rng.pick([
        { artikel: "Ein", raum: "Wohnraum", kennwert: 60, flaeche: 24 },
        { artikel: "Ein", raum: "Wohnraum", kennwert: 60, flaeche: 30 },
        { artikel: "Ein", raum: "Schlafzimmer", kennwert: 45, flaeche: 18 },
        { artikel: "Eine", raum: "Küche", kennwert: 120, flaeche: 12 },
      ]);
      const q = fall.kennwert * fall.flaeche;
      const addiert = fall.flaeche + fall.kennwert;
      const geteilt = Math.round((fall.kennwert / fall.flaeche) * 100) / 100;
      const mitZuschlag = Math.round(q * 1.2);
      return task({
        prompt: `${fall.artikel} ${fall.raum} mit ${fall.flaeche} m² Fläche hat den Kennwert ${fall.kennwert} W/m². Berechne die Heizlast des Raums in Watt.`,
        given: [`Kennwert: ${fall.kennwert} W/m²`, `Fläche: ${fall.flaeche} m²`],
        hint: "Heizlast = Kennwert · Fläche",
        steps: [
          `${fall.kennwert} W/m² · ${fall.flaeche} m² = ${zahl(q, 0)} W`,
          "Der Kennwert fasst die Verluste des Raums bereits zusammen, deshalb genügt die Multiplikation.",
        ],
        result: `Heizlast = ${zahl(q, 0)} W`,
        fields: [
          withSlips(
            numberField("Heizlast =", q, "W", 0),
            [addiert, "Du hast Fläche und Kennwert addiert statt multipliziert."],
            [geteilt, "Du hast durch die Fläche geteilt statt multipliziert."],
            [mitZuschlag, "Du hast den Auslegungszuschlag schon eingerechnet."],
          ),
        ],
      });
    }
    const q = 2010;
    return {
      prompt:
        "Ein Bad mit 12 m² Fläche (Kennwert 100 W/m²) und ein Schlafzimmer mit 18 m² Fläche (Kennwert 45 W/m²) werden über dieselbe Heizung versorgt. Berechne die gemeinsame Heizlast in Watt.",
      given: ["Bad: 12 m², Kennwert 100 W/m²", "Schlafzimmer: 18 m², Kennwert 45 W/m²"],
      fields: [
        withSlips(
          numberField("Heizlast =", q, "W", 0),
          [1200, "Du hast nur das Bad gerechnet."],
          [810, "Du hast nur das Schlafzimmer gerechnet."],
          [4350, "Du hast Flächen und Kennwerte zusammengefasst und dann multipliziert."],
        ),
      ],
      steps: [
        "Bad: 100 W/m² · 12 m² = 1200 W",
        "Schlafzimmer: 45 W/m² · 18 m² = 810 W",
        "Gemeinsame Heizlast = 1200 W + 810 W = 2010 W",
      ],
    };
  },
};

const nachhaltigkeitMassnahme = cases(
  "nachhaltigkeit-massnahme",
  [
    cc(
      "Welche Maßnahme senkt die Heizlast eines Gebäudes am stärksten?",
      "Die Wärmedämmung der Außenwand verbessern",
      ["Die Heizungsanlage größer dimensionieren", "Die Raumtemperatur niedriger einstellen"],
      "Die Dämmung senkt die Wärmeverluste durch die Hülle und damit die Heizlast selbst.",
      "Was senkt den Wärmeverlust durch die Bauteile?",
    ),
    cc(
      "Was beschreibt die Leistungszahl (LZ) einer Wärmepumpe?",
      "Wie viel Wärme sie je W eingesetzter Energie liefert",
      ["Wie viel Energie sie je W Wärme liefert", "Wie warm ihre Rückluft wird"],
      "Die Leistungszahl ist der Quotient aus gelieferter Wärme und eingesetzter Energie.",
      "Die LZ ist ein Quotient aus zwei Energiemengen.",
    ),
    cc(
      "Was ist eine Wärmebrücke?",
      "Eine Stelle mit erhöhtem Wärmeverlust, zum Beispiel ein Balkonanschluss",
      ["Eine Stelle, an der die Heizung zu warm wird", "Eine Leitung, die zu lang verlegt wurde"],
      "An einer Wärmebrücke fließt mehr Wärme durch das Bauteil als durch die Fläche daneben.",
      "Wonach suchst du: mehr Wärmeverlust an einer Stelle oder weniger?",
    ),
  ],
  [
    cc(
      "Ein Gebäude hat eine hohe Heizlast. Was ist der erste sinnvolle Schritt?",
      "Den Wärmebedarf senken, zum Beispiel mit Dämmung und besseren Fenstern",
      ["Die Anlage größer wählen", "Den Heizkörper durch einen größeren ersetzen"],
      "Der Bedarf wird zuerst am Gebäude verringert; eine größere Anlage verbraucht nur mehr Energie.",
      "Greift die Maßnahme am Bedarf oder nur am Erzeuger?",
    ),
    cc(
      "Warum ist eine gute Luftdichtheit der Gebäudehülle wichtig?",
      "Sie verringert den unkontrollierten Luftwechsel und damit den Lüftungswärmeverlust",
      ["Sie erhöht die Wärmeleitfähigkeit der Wände", "Sie senkt den U-Wert der Außenwand direkt"],
      "Undichte Gebäude verlieren Wärme mit der Luft; eine dichte Hülle senkt diesen Verlust.",
      "Welcher Verlust hängt an der Luft, die durch das Gebäude strömt?",
    ),
    cc(
      "Welche Baupraxis ist nachhaltig?",
      "Material wiederverwenden und regional beschaffen",
      ["Jedes Jahr neue Baustoffe einbauen", "Den Bauüberhang per Lastwagen entsorgen"],
      "Wiederverwendung und kurze Wege schonen Ressourcen und vermeiden Abfall.",
      "Was wird dabei weder verbraucht noch erzeugt?",
    ),
  ],
);

// ─── Lektionen ────────────────────────────────────────────────────────────

const gewerke = lesson(
  id,
  module,
  1,
  {
    id: "kit11-gewerke",
    title: "Gewerke und Anforderungsprofile",
    subtitle: "Aufgabenbereiche den Hauptgewerken Rohbau, Innenausbau und Technik zuordnen",
    why: "Auf einer Baustelle arbeiten viele Fachbetriebe nebeneinander. Wer die Gewerke und ihre Anforderungsprofile kennt, plant Termine und Schnittstellen sicher.",
    html: explain(
      [
        "Die Bautechnik umfasst die Bauwerksplanung, die Bauausführung und die Instandhaltung von Bauwerken. Ihre zentrale Denkweise ist das Gewerk: ein fachlicher Tätigkeitsbereich, der eine klar abgegrenzte Aufgabe an einem Bauwerk erbringt. Die Betriebe des Bauhandwerks sind nach Gewerken gegliedert, und jedes Gewerk hat ein eigenes Anforderungsprofil.",
        "Drei Hauptgewerke prägen ein Hochbau-Objekt. Der Rohbau stellt die Bausubstanz: Fundament, Bodenplatte, Wände, Decken und Dach. Sein Anforderungsprofil besteht aus Tragfähigkeit, Materialqualität, Gerüst, Schwertransport und einem Wetterfenster, in dem Betonieren und Vermörteln möglich ist.",
        "Der Innenausbau gestaltet die Räume: Putz und Trockenbau, Bodenbeläge, Türen, Treppen und Malerarbeiten. Sein Anforderungsprofil verlangt einen trockenen, ebenen Untergrund aus dem Rohbau, ein geregeltes Raumklima und die Abstimmung mit den technischen Gewerken, die vorher ihre Leitungen verlegt haben.",
        "Die technischen Gewerke bringen die Technik ins Gebäude: Elektro, Sanitär, Heizung, Lüftung und Aufzüge. Ihr Anforderungsprofil besteht aus abgestimmten Leitungswegen, Öffnungen in Wänden und Decken, Anschlüssen an der Hülle und Einbautoleranzen. An der Schnittstelle zweier Gewerke entstehen die typischen Konflikte auf der Baustelle.",
      ],
      "Die Aufgabe „Fundament und Bodenplatte herstellen“ gehört zum Rohbau: Sie ist Bausubstanz und folgt den Anforderungen an Tragfähigkeit und Betonstärke. Die Aufgabe „Elektroverteilung einbauen und Leitungen verlegen“ gehört zu den technischen Gewerken, weil sie Leitungswege und Anschlüsse betrifft. Die Aufgabe „Putz aufbringen“ gehört zum Innenausbau, weil sie die Oberfläche des Raums gestaltet und einen trockenen Rohbau voraussetzt.",
      "Ein Gewerk bündelt Tätigkeiten mit einem gemeinsamen Anforderungsprofil; an der Schnittstelle zweier Gewerke treffen deren Anforderungen aufeinander.",
    ),
    rule: "Ein Gewerk bündelt Tätigkeiten mit einem gemeinsamen Anforderungsprofil; an der Schnittstelle zweier Gewerke treffen deren Anforderungen aufeinander.",
    terms: [
      [
        "Gewerk",
        "Ein fachlicher Tätigkeitsbereich der Bautechnik mit eigener Qualifikation und eigenem Anforderungsprofil.",
        "Beispiele: Rohbau, Innenausbau, technische Gewerke.",
      ],
      [
        "Anforderungsprofil",
        "Die Gesamtheit der Anforderungen eines Gewerks an Baustoffe, Personal, Termine und Toleranzen.",
        "Beispiel: Tragfähigkeit, Wetterfenster, Trocknungszeiten.",
      ],
      [
        "Schnittstelle",
        "Die Stelle, an der die Anforderungen zweier Gewerke aufeinandertreffen und vereinbart werden.",
        "Beispiel: Leitungswege in Decken des Rohbaus.",
      ],
      [
        "Bauleistung",
        "Eine erbringende Bauleistung, im Leistungsverzeichnis nach Art und Umfang beschrieben.",
        "Sie wird genau einem Gewerk zugeordnet.",
      ],
    ],
    quiz: [
      "Welchem Gewerk gehört das Herstellen von Fundament und Bodenplatte zu?",
      "Rohbau",
      "Innenausbau",
      "Technische Gewerke",
      "Fundament und Bodenplatte sind Bausubstanz: Sie bilden das Tragwerk und sind damit Aufgabe des Rohbaus.",
    ],
    lab: gewerkeLab(),
    exercises: [gewerkZuordnen, gewerkBegriff],
  },
);

const baulogistik = lesson(
  id,
  module,
  2,
  {
    id: "kit11-baulogistik",
    title: "Baulogistik und Bauablaufplan",
    subtitle: "Abfolge, Abhängigkeiten, kritischer Pfad und Pufferzeiten der Gewerke",
    why: "Ein Bauwerk entsteht in einer festen Reihenfolge. Wer Abhängigkeiten und den kritischen Pfad kennt, erkennt früh, welcher Verzug den Fertigstellungstermin gefährdet.",
    html: explain(
      [
        "Baulogistik beschreibt die Grundprinzipien der Baustelle: Der Materialfluss bringt Baustoffe zum richtigen Ort zur richtigen Zeit, der Informationsfluss bringt Pläne, Termine und Entscheidungen zu den Beteiligten, der Personalfluss verteilt die Kapazität der Fachbetriebe. Der Bauablaufplan macht diese Grundprinzipien sichtbar.",
        "Der Bauablaufplan zeigt für jedes Gewerk die Dauer, den frühestmöglichen Beginn und den spätesten Termin. Zwischen den Gewerken bestehen Abhängigkeiten: Der Innenausbau kann erst nach dem Dach beginnen, die technischen Gewerke erst nach den Öffnungen im Rohbau. Die wichtigsten Schnittstellen sind Öffnungen in Wänden und Decken, Leitungswege und die Toleranzen zwischen Rohbau und Ausbau.",
        "Der kritische Pfad ist die längste Kette von abhängigen Gewerken. Nur sie bestimmt die Bauzeit: Ein Verzug auf dem kritischen Pfad verschiebt den Fertigstellungstermin Tag für Tag, ein Verzug außerhalb dieses Pfads wird vom Puffer aufgefangen.",
        "Die Pufferzeit ist die Differenz zwischen dem frühesten und dem spätesten Termin eines Gewerks. Parallel laufende Gewerke erzeugen Puffer: Läuft die Fassade 15 Tage und der Innenausbau 12 Tage, kann der Ausbau 3 Tage verzögert werden, ohne dass die Bauübergabe leidet. Puffer ist Wert, den man bewusst nutzt oder mit Gewinn verkleinert.",
      ],
      "Baustelleneinrichtung 5 Tage, Rohbau 20 Tage, Dach 8 Tage: Nach 33 Tagen ist das Dach fertig. Danach laufen Fassade (15 Tage) und Innenausbau (12 Tage) parallel, der Innenausbau hat also 3 Tage Puffer. Es folgen die technischen Gewerke (10 Tage) und die Bauübergabe (3 Tage): Die Gesamtbauzeit beträgt 5 + 20 + 8 + 15 + 10 + 3 = 61 Tage, und die Fassade liegt auf dem kritischen Pfad.",
      "Nur die Gewerke auf dem kritischen Pfad verschieben die Bauzeit; alles andere fängt der Puffer auf.",
    ),
    rule: "Nur die Gewerke auf dem kritischen Pfad verschieben die Bauzeit; alles andere fängt der Puffer auf.",
    terms: [
      [
        "Bauablaufplan",
        "Die Planung von Abfolge und Abhängigkeiten der Gewerke mit Dauern, Terminen und Pufferzeiten.",
        "Er ist das Werkzeug der Baulogistik.",
      ],
      [
        "Abhängigkeit",
        "Die Regel, dass ein Gewerk erst beginnen kann, wenn sein Vorgänger fertig ist.",
        "Beispiel: Innenausbau nach dem Dach.",
      ],
      [
        "Kritischer Pfad",
        "Die längste Kette abhängiger Gewerke; sie allein bestimmt die Bauzeit.",
        "Verzug auf ihm verschiebt den Termin.",
      ],
      [
        "Pufferzeit",
        "Die Differenz zwischen frühestem und spätestem Termin eines Gewerks.",
        "Sie fängt Verzögerungen auf.",
      ],
    ],
    quiz: [
      "Welche Änderung verkürzt die Gesamtbauzeit eines Bauprojekts?",
      "Die Dauer eines Gewerks auf dem kritischen Pfad verkürzen",
      "Die Dauer eines Gewerks mit großem Puffer verkürzen",
      "Den Bauablaufplan genauer zeichnen",
      "Nur die Dauer auf dem kritischen Pfad geht in die Bauzeit ein; Verkürzungen außerhalb des Pfads verbrauchen nur Puffer.",
    ],
    lab: ablaufplanLab(),
    exercises: [baulogistikZustaendig, bauzeitBerechnen],
  },
);

const uWert = lesson(
  id,
  module,
  3,
  {
    id: "kit11-u-wert",
    title: "U-Wert und Wärmeschutz der Bauteile",
    subtitle: "Bauphysik: Wärmeleitung, Schichtaufbauten und Wärmedurchgang",
    why: "Ob ein Gebäude Energie spart, entscheidet sich an wenigen Zentimetern Dämmung. Der U-Wert macht diesen Zusammenhang rechenbar.",
    html: explain(
      [
        "Wärme fließt von der warmen zur kalten Seite eines Bauteils. Wie viel Wärme verloren geht, hängt vom Aufbau ab: von der Dicke jeder Schicht und ihrer Wärmeleitfähigkeit λ. Der Wärmedurchgangskoeffizient U, früher k-Wert, fasst das zusammen. U gibt an, wie viele Watt je Quadratmeter Bauteilfläche bei einem Kelvin Temperaturunterschied verloren gehen.",
        "Der Rechenweg führt über den Wärmedurchgangswiderstand. Für jede Schicht gilt R = d/λ, wobei d die Schichtdicke in Metern und λ die Wärmeleitfähigkeit in W/(m·K) ist. Der Gesamtwiderstand addiert die Schichten und die beiden Wärmeübergangswiderstände: R = R<sub>si</sub> + Σ d<sub>i</sub>/λ<sub>i</sub> + R<sub>se</sub>. Der U-Wert ist der Kehrwert: U = 1/R.",
        "Die Tabellenwerke liefern die Zahlen: Wärmeleitfähigkeiten der Baustoffe und die Wärmeübergangswiderstände. Für senkrechte Flächen gelten als Richtwerte R<sub>si</sub> = 0,13 m²·K/W innen und R<sub>se</sub> = 0,04 m²·K/W außen. Eine Innenwand grenzt auf beiden Seiten an Raumluft: Dort gilt zweimal R<sub>si</sub>. Als Richtwert für Außenwände wird ein U-Wert von höchstens 0,24 W/(m²·K) gefordert; Innenwände brauchen keine Dämmung.",
        "Der entscheidende Punkt: Der U-Wert ist nicht die Summe, sondern der Kehrwert einer Summe. Deshalb bringt mehr Dämmung nur begrenzt: Wird die Dämmschicht verdoppelt, verdoppelt sich ihr Anteil am Widerstand, der U-Wert sinkt aber nicht auf die Hälfte. Entscheidend ist, welcher Anteil des Bauteils den Wärmestrom bremst.",
      ],
      "Eine Außenwand aus 1,5 cm Außenputz (λ = 1,0 W/(m·K)), 24 cm Mauerwerk (λ = 0,35 W/(m·K)) und 16 cm Mineralwolle (λ = 0,04 W/(m·K)) hat die Schichtwiderstände 0,015, 0,686 und 4,000 m²·K/W. Mit den Übergangswiderständen ergibt sich R = 0,13 + 0,015 + 0,686 + 4,000 + 0,04 = 4,87 m²·K/W, also U = 1/4,87 ≈ 0,21 W/(m²·K). Der U-Wert erfüllt damit den Richtwert für Außenwände.",
      "U = 1 / (R<sub>si</sub> + Σ d<sub>i</sub>/λ<sub>i</sub> + R<sub>se</sub>): Der U-Wert ist der Kehrwert des gesamten Wärmedurchgangswiderstands.",
    ),
    rule: "U = 1 / (R<sub>si</sub> + Σ d<sub>i</sub>/λ<sub>i</sub> + R<sub>se</sub>): Der U-Wert ist der Kehrwert des gesamten Wärmedurchgangswiderstands.",
    terms: [
      [
        "U-Wert",
        "Der Wärmedurchgangskoeffizient: Watt je Quadratmeter und Kelvin, die ein Bauteil verliert.",
        "Je kleiner U, desto besser der Wärmeschutz.",
      ],
      [
        "Wärmedurchgangswiderstand R",
        "Der Widerstand einer Schicht gegen Wärme: R = d/λ.",
        "Einheit: m²·K/W.",
      ],
      [
        "Wärmeleitfähigkeit λ",
        "Kenngröße des Baustoffs: wie gut er Wärme leitet.",
        "Kleine λ bedeutet gute Dämmwirkung.",
      ],
      [
        "Wärmeübergangswiderstand",
        "Der Widerstand zwischen Bauteil und Luft innen (R<sub>si</sub>) und außen (R<sub>se</sub>).",
        "Richtwerte: 0,13 und 0,04 m²·K/W.",
      ],
    ],
    quiz: [
      "Welche Schicht verbessert den U-Wert einer Außenwand am stärksten?",
      "Eine dickere Dämmschicht mit kleiner Wärmeleitfähigkeit",
      "Ein dickerer Außenputz",
      "Eine dunklere Außenfarbe",
      "Nur die Dämmschicht bringt viel Wärmedurchgangswiderstand d/λ und senkt damit den U-Wert wirksam.",
    ],
    lab: uWertLab(),
    exercises: [uWertBerechnen, waermeschutzMassnahme],
  },
);

const heizlastNachhaltigkeit = lesson(
  id,
  module,
  4,
  {
    id: "kit11-heizlast-nachhaltigkeit",
    title: "Heizlast, Energieeffizienz und Nachhaltigkeit",
    subtitle: "Vereinfachte Heizlastberechnung und wirksame Maßnahmen am Gebäude",
    why: "Jede Heizung wird für eine berechnete Last ausgelegt. Wer die Last schätzt und die Maßnahmen kennt, plant Energie einsparend und nachhaltig.",
    html: explain(
      [
        "Der Wärmeverlust eines Gebäudes setzt sich aus Transmission (durch die Hülle) und Lüftung (durch den Luftwechsel) zusammen. Die Heizlast ist die vereinfachte Berechnung dieses Verlusts; sie ist die Grundlage für die Auslegung der Heizungsanlage und für den Wirtschaftlichkeitsvergleich.",
        "Für eine erste Abschätzung arbeitet man mit Kennwerten: Je Quadratmeter Raumfläche wird ein Kennwert in W/m² angesetzt, der die typischen Verluste eines Raums zusammenfasst. Die Heizlast ist dann Kennwert mal Fläche. Ein Auslegungszuschlag deckt Ungenauigkeiten und den Unterschied zwischen Rechenwert und tatsächlichem Bedarf ab.",
        "Der Energieeinsatz hängt zusätzlich am Wärmeerzeuger: Ein Heizkessel mit dem Wirkungsgrad η braucht für 1 W Wärme rund 1/η W Energie, eine Wärmepumpe mit der Leistungszahl LZ liefert rund LZ W Wärme je W Strom. Dieselbe Heizlast lässt sich also mit sehr unterschiedlichem Energieeinsatz decken.",
        "Nachhaltige Baupraktiken wirken an verschiedenen Stellen: bessere Dämmung und Fenster senken die Heizlast, eine Wärmepumpe oder Solarthermie senken den Energieeinsatz, dichte Bauteile senken den Lüftungsverlust, und regionale, wiederverwendbare Baustoffe schonen Ressourcen. Jede Maßnahme sollte an der Stelle greifen, an der der größte Anteil des Verlusts entsteht.",
      ],
      "Ein Wohnraum mit 24 m² Fläche hat den Kennwert 60 W/m²: Seine Heizlast beträgt 60 W/m² · 24 m² = 1440 W. Mit dem Auslegungszuschlag 1,2 sind 1728 W Anlagenleistung nötig. Ein Heizkessel mit η = 0,90 liefert diese 1728 W aber nur mit rund 1920 W Energieeinsatz, eine Wärmepumpe mit der Leistungszahl 3,3 dagegen mit rund 524 W. Der Energieeinsatz sinkt also um etwa 73 %, während die Heizlast gleich bleibt.",
      "Maßnahmen wirken an verschiedenen Stellen: Dämmung und Fenster senken die Heizlast, die Wärmepumpe senkt den Energieeinsatz.",
    ),
    rule: "Maßnahmen wirken an verschiedenen Stellen: Dämmung und Fenster senken die Heizlast, die Wärmepumpe senkt den Energieeinsatz.",
    terms: [
      [
        "Heizlast",
        "Der Wärmeverlust eines Gebäudes, vereinfacht als Kennwert mal Fläche.",
        "Sie ist die Grundlage der Anlagenauslegung.",
      ],
      [
        "Kennwert",
        "Ein Richtwert je Quadratmeter für die Verluste eines Raums, zum Beispiel 60 W/m² für Wohnen.",
        "Kennwerte sind Richtwerte, kein Nachweis.",
      ],
      [
        "Auslegungszuschlag",
        "Der Zuschlag auf die berechnete Heizlast für Ungenauigkeiten und Auslegung.",
        "Er beträgt in der Praxis etwa 10 bis 30 %.",
      ],
      [
        "Leistungszahl LZ",
        "Der Quotient aus gelieferter Wärme und eingesetzter Energie einer Wärmepumpe.",
        "LZ = 3,3 bedeutet 3,3 W Wärme je W Strom.",
      ],
    ],
    quiz: [
      "Welche Maßnahme senkt den Energieeinsatz einer Heizungsanlage am stärksten, ohne die Heizlast des Gebäudes zu verändern?",
      "Der Einsatz einer Wärmepumpe",
      "Ein hellerer Innenanstrich",
      "Ein größerer Heizkörper",
      "Die Wärmepumpe liefert dieselbe Wärme mit weniger eingesetzter Energie; Anstrich und Heizkörpergröße ändern den Energieeinsatz nicht.",
    ],
    lab: heizlastLab(),
    exercises: [heizlastBerechnen, nachhaltigkeitMassnahme],
  },
);

export const STAGE_BAUTECHNIK: Stage = {
  id: "bautechnik",
  stageNumber: 5,
  title: "Bautechnik",
  subtitle: "Gewerke, Baulogistik und bauphysikalische Berechnungen",
  icon: "🏗️",
  accent: "emerald",
  badgeTitle: "Bauprojekte planen und Energieeffizienz beurteilen",
  lehrplanLabel: "KIT11 LB 5 (optional) · ca. 12 Std.",
  module: "5",
  lessons: [gewerke, baulogistik, uWert, heizlastNachhaltigkeit],
};
