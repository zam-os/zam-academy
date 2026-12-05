import { euro, fmt } from "../format";
import { type LabDef, type LabState, svg } from "./engine";

const options = (labels: string[]) => labels.map((label, value) => ({ value, label }));

/* ------------------------------------------------------------------ */
/* Ultimatumspiel: Homo Oeconomicus against a fairness-minded person.   */

/** In the model a real person rejects offers below 3 €, as many do in experiments. */
export const accepts = (s: LabState) => (s.gegenueber === 0 ? s.angebot >= 1 : s.angebot >= 3);

export const ULTIMATUM: LabDef = {
  kind: "ultimatum",
  title: "Ultimatumspiel: 10 € teilen",
  intro:
    "Du bist Person A und teilst 10 €. Person B nimmt an, dann wird geteilt, oder lehnt ab, dann bekommen beide nichts. Wähle, wer B ist: ein Homo Oeconomicus oder ein Mensch, der wie viele in Experimenten unfaire Angebote unter 3 € ablehnt.",
  sliders: [{ key: "angebot", label: "Dein Angebot an B", min: 0, max: 10, step: 1, unit: "€", value: 5 }],
  selects: [{ key: "gegenueber", label: "Person B ist", options: options(["Homo Oeconomicus", "ein realer Mensch"]), value: 0 }],
  goals: [
    {
      id: "minimum",
      text: "Hole gegen einen Homo Oeconomicus so viel wie möglich für dich heraus.",
      test: (s) => s.gegenueber === 0 && s.angebot === 1,
    },
    {
      id: "abgelehnt",
      text: "Mache einem realen Menschen ein Angebot, das er ablehnt.",
      test: (s) => s.gegenueber === 1 && !accepts(s),
    },
    {
      id: "fair",
      text: "Mache einem realen Menschen ein Angebot von 4 oder 5 €, wie es in Experimenten häufig vorkommt.",
      test: (s) => s.gegenueber === 1 && s.angebot >= 4 && s.angebot <= 5,
    },
  ],
  witness: {
    minimum: { angebot: 1, gegenueber: 0 },
    abgelehnt: { angebot: 2, gegenueber: 1 },
    fair: { angebot: 4, gegenueber: 1 },
  },
  view(s) {
    const ok = accepts(s);
    const a = ok ? 10 - s.angebot : 0;
    const b = ok ? s.angebot : 0;
    const coins = (count: number, x: number, cls: string) =>
      Array.from({ length: count }, (_, i) => `<circle class="${cls}" cx="${x + (i % 5) * 26}" cy="${190 - Math.floor(i / 5) * 26}" r="11"/>`).join("");
    const body = `<rect class="lab-zone-maybe" x="20" y="40" width="200" height="190" rx="12"/>
      <rect class="lab-zone-maybe2" x="250" y="40" width="200" height="190" rx="12"/>
      <text class="lab-text lab-text-strong" x="120" y="64" text-anchor="middle">Person A (du)</text>
      <text class="lab-text lab-text-strong" x="350" y="64" text-anchor="middle">Person B</text>
      ${coins(a, 68, "lab-dot-demand")}${coins(b, 298, "lab-dot-supply")}
      <text class="lab-text lab-text-strong" x="120" y="254" text-anchor="middle">${euro(a)} €</text>
      <text class="lab-text lab-text-strong" x="350" y="254" text-anchor="middle">${euro(b)} €</text>
      <text class="lab-text${ok ? "" : " lab-text-leak"}" x="235" y="24" text-anchor="middle">${ok ? "B nimmt an" : "B lehnt ab: Beide gehen leer aus"}</text>`;
    return {
      figure: svg("Aufteilung von 10 € zwischen Person A und Person B", body, 470, 270),
      readouts: [
        ["Angebot", `${fmt(s.angebot)} €`],
        ["Entscheidung von B", ok ? "nimmt an" : "lehnt ab"],
        ["Du erhältst", `${euro(a)} €`],
      ],
      note:
        s.gegenueber === 0
          ? "Der Homo Oeconomicus nimmt jeden Betrag über 0 € an, weil wenig Geld mehr ist als keins. Gegen ihn ist ein Angebot von 1 € für A am besten."
          : ok
            ? "Ein faires Angebot wird angenommen. In Experimenten bieten viele 4 bis 5 €, vermutlich aus Fairness und weil sie eine Ablehnung fürchten."
            : "Der reale Mensch verzichtet lieber auf Geld, als ein unfaires Angebot anzunehmen. Er bestraft Unfairness, auch wenn es ihn selbst etwas kostet.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Nudge: active choice against a default, with an exit of k steps.    */

/** Model shares in percent: half of the staff wants to take part; each step needed to leave the default keeps more people in it. */
export const participation = (s: LabState) => (s.regel === 0 ? 50 - 6 * s.aufwand : 70 + 5 * s.aufwand);

export const NUDGE: LabDef = {
  kind: "nudge",
  title: "Nudge-Labor: Betriebsrente mit oder ohne Voreinstellung",
  intro:
    "Eine Firma bietet 100 Beschäftigten eine freiwillige Betriebsrente an. Im Modell möchte die Hälfte eigentlich vorsorgen. Wähle die Voreinstellung und wie viele Schritte ein Wechsel kostet. Die Zahlen sind Modellwerte.",
  sliders: [{ key: "aufwand", label: "Schritte, um von der Voreinstellung abzuweichen", min: 1, max: 5, step: 1, unit: "", value: 2 }],
  selects: [
    { key: "regel", label: "Voreinstellung", options: options(["aktive Anmeldung (Opt-in)", "automatische Anmeldung (Opt-out)"]), value: 0 },
    { key: "info", label: "Information", options: options(["keine", "klarer Brief mit Ausstiegsformular"]), value: 0 },
  ],
  goals: [
    {
      id: "opt-in-niedrig",
      text: "Zeige, wie Hürden bei der aktiven Anmeldung die Teilnahme unter 30 % drücken.",
      test: (s) => s.regel === 0 && participation(s) < 30,
    },
    {
      id: "default-wirkt",
      text: "Erreiche mit einer Voreinstellung mindestens 80 % Teilnahme.",
      test: (s) => s.regel === 1 && participation(s) >= 80,
    },
    {
      id: "wahlfreiheit",
      text: "Gestalte einen Nudge, der die Wahl frei lässt: Opt-out, Ausstieg mit einem Schritt und offene Information.",
      test: (s) => s.regel === 1 && s.aufwand === 1 && s.info === 1,
    },
  ],
  witness: {
    "opt-in-niedrig": { regel: 0, aufwand: 4, info: 0 },
    "default-wirkt": { regel: 1, aufwand: 2, info: 0 },
    wahlfreiheit: { regel: 1, aufwand: 1, info: 1 },
  },
  view(s) {
    const share = participation(s);
    const people = Array.from({ length: 100 }, (_, i) => {
      const x = 30 + (i % 20) * 21;
      const y = 40 + Math.floor(i / 20) * 34;
      return `<circle class="lab-person ${i < share ? "lab-person-1" : "lab-person-all"}" cx="${x}" cy="${y}" r="8"/>`;
    }).join("");
    const free = s.aufwand <= 2 && s.info === 1;
    const body = `${people}<text class="lab-text lab-text-strong" x="30" y="16">${share} von 100 Beschäftigten sorgen vor</text>`;
    return {
      figure: svg("100 Beschäftigte, die Teilnehmenden farbig markiert", body, 460, 210),
      readouts: [
        ["Teilnahme", `${share} %`],
        ["Voreinstellung", s.regel === 0 ? "nicht dabei" : "dabei"],
        ["Wahlfreiheit", free ? "offen und leicht" : "erschwert oder verdeckt"],
      ],
      note:
        s.regel === 0
          ? "Bei aktiver Anmeldung bleiben viele, die eigentlich vorsorgen wollen, aus Trägheit draußen. Jeder zusätzliche Schritt verstärkt das."
          : free
            ? "Die Voreinstellung lenkt zur Vorsorge, der Ausstieg bleibt offen und einfach: Das ist libertärer Paternalismus."
            : "Die Voreinstellung wirkt stark. Je schwerer und verdeckter der Ausstieg, desto eher wird aus dem Nudge eine Bevormundung.",
    };
  },
};
