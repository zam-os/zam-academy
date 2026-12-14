/**
 * Registry and DOM wiring for all 48 interactive lesson figures (ExplorerFigures)
 * plus the Lernpfad hero panorama and Nachschlagen overview diagram.
 */
import { esc } from "../workshop";
import type { ExplorerFigureOutput, ExplorerPart } from "./draw";
import {
  aussenpolitikMittel, bmzInstrumente, bundeswehrRecht, friedensbegriffeSpektrum, herausforderungenNetz, hybridSpektrum, konfliktzyklusKurve, kriegsformenMatrix, resilienzSchichten, ruestungsexportWaage, terrorNarrativ, zivilKonfliktbearbeitung,
} from "./scenes-lb1";
import {
  art7Verfahren, bewusstseinMassnahmen, einigungZeitstrahl, euAlltag, euOrganigramm, euReformvorschlaege, euWerte, europaeisierungWaage, gaspStruktur, gesetzgebungsverfahren, kopenhagenerKriterien, lobbyAkteure, szenarioTrichter, trilogAblauf,
} from "./scenes-lb2";
import {
  aufklaererVergleich, ideologienDreieck, nutzbarmachungWaage, prognoseVsUtopie, utopieMerkmale,
} from "./scenes-lb3";
import {
  digitalDemokratieDiktatur, freiheitsSicherung, herrschaftsDimensionen, indexKriterien, normRealitaet, personalisierungWaage, projektBausteine, reformPruefung, regimeKontinuum, semipraesidentiellFrankreich, systemSchaubild, systemwahlWaage, wandelReaktionen,
} from "./scenes-lb4";
import {
  chancenHemmnisse, innenAussen, staatsfunktionen, stateBuildingHaus,
} from "./scenes-lb5";

export { gesamtUebersicht, heroPanorama } from "./scenes-overview";

export interface Figure {
  caption: string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

export const FIGURES: Record<string, Figure> = {
  friedensbegriffeSpektrum: {
    caption:
      "Klicke die drei Zonen an: vom negativen über den prozesshaften zum positiven Frieden.",
    render: friedensbegriffeSpektrum,
  },
  kriegsformenMatrix: {
    caption:
      "Vergleiche zwischenstaatliche Kriege, Bürgerkriege, asymmetrische und hybride Kriegführung.",
    render: kriegsformenMatrix,
  },
  herausforderungenNetz: {
    caption:
      "Verfolge die Wirkungskette von Klimawandel über Staatszerfall und Terrorismus bis zur Flucht – und die Antwort des umfassenden Sicherheitsbegriffs.",
    render: herausforderungenNetz,
  },
  aussenpolitikMittel: {
    caption:
      "Stelle die Mittel deutscher Außenpolitik den Einflussfaktoren gegenüber, die ihre Wahl bestimmen.",
    render: aussenpolitikMittel,
  },
  terrorNarrativ: {
    caption:
      "Klicke die Stufen an, über die terroristische Narrative wirken, und erkunde, wo Gegenstrategien ansetzen.",
    render: terrorNarrativ,
  },
  hybridSpektrum: {
    caption:
      "Erkunde die Einstufung hybrider Maßnahmen von der Auffälligkeit über die Bedrohung bis zur Kriegsschwelle.",
    render: hybridSpektrum,
  },
  resilienzSchichten: {
    caption:
      "Klicke die Schichten integrierter Sicherheit an: Lagebild, staatliche und gesellschaftliche Resilienz, Rüstungskontrolle.",
    render: resilienzSchichten,
  },
  bundeswehrRecht: {
    caption:
      "Vergleiche die Rechtsgrundlagen für Verteidigung, Auslandseinsätze, Eilfälle und Katastrophenhilfe.",
    render: bundeswehrRecht,
  },
  ruestungsexportWaage: {
    caption:
      "Wäge die Ziele ab, zwischen denen jede Entscheidung über Waffenlieferungen steht.",
    render: ruestungsexportWaage,
  },
  zivilKonfliktbearbeitung: {
    caption:
      "Erkunde vier Methoden ziviler Konfliktbearbeitung und ihre Wirkung.",
    render: zivilKonfliktbearbeitung,
  },
  bmzInstrumente: {
    caption:
      "Klicke die Elemente der deutschen Entwicklungszusammenarbeit an – von der KfW bis zum Zivilen Friedensdienst.",
    render: bmzInstrumente,
  },
  konfliktzyklusKurve: {
    caption:
      "Gehe den Konfliktzyklus im Uhrzeigersinn durch und ordne die Instrumente den Phasen zu.",
    render: konfliktzyklusKurve,
  },
  einigungZeitstrahl: {
    caption:
      "Klicke die Stationen der europäischen Einigung von 1950 bis 2009 an.",
    render: einigungZeitstrahl,
  },
  euAlltag: {
    caption:
      "Erkunde, wo die EU deinen Alltag prägt und wie das Eurobarometer Meinungen misst.",
    render: euAlltag,
  },
  euWerte: {
    caption:
      "Klicke die Schichten an: von der Präambel über Art. 2 EUV und die Grundrechtecharta bis zu den Folgen für Mitgliedschaft.",
    render: euWerte,
  },
  art7Verfahren: {
    caption:
      "Verfolge die Instrumente der EU gegen Wertverstöße vom Dialog bis zu EuGH und Rechtsstaatsmechanismus.",
    render: art7Verfahren,
  },
  euOrganigramm: {
    caption:
      "Klicke die vier Organe an und verfolge, wie Leitlinien, Vorschläge und Gesetze entstehen.",
    render: euOrganigramm,
  },
  gesetzgebungsverfahren: {
    caption:
      "Gehe die Schritte des ordentlichen Gesetzgebungsverfahrens mit doppelter Mehrheit im Rat durch.",
    render: gesetzgebungsverfahren,
  },
  trilogAblauf: {
    caption:
      "Erkunde die Rollen von Parlament, Kommission und Rat im Trilog.",
    render: trilogAblauf,
  },
  europaeisierungWaage: {
    caption:
      "Stelle Chancen und Probleme der Europäisierung des Rechts gegenüber.",
    render: europaeisierungWaage,
  },
  lobbyAkteure: {
    caption:
      "Vergleiche Unternehmen, Verbände, NGOs und das Transparenzregister.",
    render: lobbyAkteure,
  },
  gaspStruktur: {
    caption:
      "Klicke Hoher Vertreter, Einstimmigkeit, GSVP und Nachbarschaftspolitik an.",
    render: gaspStruktur,
  },
  euReformvorschlaege: {
    caption:
      "Prüfe vier Vorschläge zur Demokratisierung der EU.",
    render: euReformvorschlaege,
  },
  kopenhagenerKriterien: {
    caption:
      "Erkunde die Voraussetzungen eines EU-Beitritts – beim Kandidaten und bei der EU selbst.",
    render: kopenhagenerKriterien,
  },
  szenarioTrichter: {
    caption:
      "Klicke die Elemente des Szenariotrichters an: Gegenwart, Extremszenarien, Trend und Störereignis.",
    render: szenarioTrichter,
  },
  bewusstseinMassnahmen: {
    caption:
      "Erkunde drei Wege zu europäischem Bewusstsein: Begegnung, Erleben und Mitreden.",
    render: bewusstseinMassnahmen,
  },
  ideologienDreieck: {
    caption:
      "Klicke die Ecken an: Liberalismus, Konservatismus und Sozialismus – und das Grundgesetz als Ausgleich.",
    render: ideologienDreieck,
  },
  aufklaererVergleich: {
    caption:
      "Vergleiche Locke, Montesquieu und Rousseau und ihre Spuren im Grundgesetz.",
    render: aufklaererVergleich,
  },
  utopieMerkmale: {
    caption:
      "Erkunde das Spektrum von der Utopie über den Gegenwartsbezug zur Dystopie.",
    render: utopieMerkmale,
  },
  prognoseVsUtopie: {
    caption:
      "Stelle Utopien und Dystopien wissenschaftlichen Prognosen gegenüber.",
    render: prognoseVsUtopie,
  },
  nutzbarmachungWaage: {
    caption:
      "Prüfe Möglichkeiten, Grenzen und den demokratischen Maßstab für eigene Utopien.",
    render: nutzbarmachungWaage,
  },
  indexKriterien: {
    caption:
      "Vergleiche Freedom House, BTI und die Grenzen solcher Indizes.",
    render: indexKriterien,
  },
  herrschaftsDimensionen: {
    caption:
      "Klicke die sechs Dimensionen von Herrschaft an und vergleiche Demokratie und Diktatur.",
    render: herrschaftsDimensionen,
  },
  normRealitaet: {
    caption:
      "Stelle Verfassungsnorm und Verfassungsrealität in Diktatur und Demokratie gegenüber.",
    render: normRealitaet,
  },
  systemSchaubild: {
    caption:
      "Vergleiche die Legitimationsketten Deutschlands und der USA.",
    render: systemSchaubild,
  },
  semipraesidentiellFrankreich: {
    caption:
      "Erkunde Präsident, Premierminister und Kohabitation in Frankreich.",
    render: semipraesidentiellFrankreich,
  },
  systemwahlWaage: {
    caption:
      "Wäge Chancen und Risiken beider Regierungssysteme für eine junge Demokratie ab.",
    render: systemwahlWaage,
  },
  personalisierungWaage: {
    caption:
      "Stelle Chancen und Gefahren von Personalisierung und Präsidentialisierung gegenüber.",
    render: personalisierungWaage,
  },
  regimeKontinuum: {
    caption:
      "Ordne Mischformen zwischen liberaler Demokratie und geschlossener Autokratie ein.",
    render: regimeKontinuum,
  },
  freiheitsSicherung: {
    caption:
      "Klicke die Schichten an, die Freiheit in der Demokratie sichern.",
    render: freiheitsSicherung,
  },
  projektBausteine: {
    caption:
      "Erkunde vier Bausteine für ein Schulprojekt gegen antidemokratische Einstellungen.",
    render: projektBausteine,
  },
  wandelReaktionen: {
    caption:
      "Verfolge, wie gesellschaftlicher Wandel zu politischen Reaktionen führte.",
    render: wandelReaktionen,
  },
  reformPruefung: {
    caption:
      "Prüfe vier Reformvorschläge für das politische System der Bundesrepublik.",
    render: reformPruefung,
  },
  digitalDemokratieDiktatur: {
    caption:
      "Vergleiche Chancen und Gefahren der Digitalisierung in Demokratie und Diktatur.",
    render: digitalDemokratieDiktatur,
  },
  staatsfunktionen: {
    caption:
      "Klicke die drei Kernfunktionen des Staates und ihre Ausfälle bei fragiler Staatlichkeit an.",
    render: staatsfunktionen,
  },
  stateBuildingHaus: {
    caption:
      "Erkunde Voraussetzungen und Ziele von State Building als Fundament der Demokratisierung.",
    render: stateBuildingHaus,
  },
  innenAussen: {
    caption:
      "Klicke die innere Demokratisierung und die vier Ebenen äußerer Förderung an.",
    render: innenAussen,
  },
  chancenHemmnisse: {
    caption:
      "Stelle Chancen und Hemmnisse der Demokratieförderung gegenüber.",
    render: chancenHemmnisse,
  },
};

function partPanel(parts: ExplorerPart[], activeIndex: number): string {
  const safeIndex = Math.max(0, Math.min(parts.length - 1, activeIndex));
  const active = parts[safeIndex];
  return `<div class="exp-panel" data-exp-panel><div class="exp-tabs" role="tablist" aria-label="Bildelemente erkunden">${parts
    .map(
      (part, i) =>
        `<button type="button" class="exp-btn" data-part="${i}" role="tab" aria-selected="${i === safeIndex}" aria-pressed="${i === safeIndex}">${esc(part.label)}</button>`,
    )
    .join("")}</div><p class="exp-detail" role="status">${esc(active.detail)}</p></div>`;
}

export function renderFigure(id: string, activeIndex = 0): string {
  const figure = FIGURES[id];
  if (!figure) return "";
  const rendered = figure.render(activeIndex);
  return `<figure class="lesson-figure" data-fig="${esc(id)}">${rendered.svg}${partPanel(rendered.parts, activeIndex)}<figcaption>${esc(figure.caption)}</figcaption></figure>`;
}

export function bindFigures(
  container: HTMLElement,
  selections: Map<string, number>,
): void {
  container.querySelectorAll<HTMLElement>("[data-fig]").forEach((figEl) => {
    const id = figEl.dataset.fig!;
    const select = (index: number) => {
      selections.set(id, index);
      const next = renderFigure(id, index);
      const wrap = document.createElement("div");
      wrap.innerHTML = next;
      const replacement = wrap.firstElementChild as HTMLElement;
      figEl.replaceWith(replacement);
      bindFigures(replacement.parentElement ?? container, selections);
      replacement
        .querySelector<HTMLElement>(`.exp-btn[data-part="${index}"]`)
        ?.focus({ preventScroll: true });
    };
    figEl.querySelectorAll<HTMLElement>("[data-part]").forEach((el) => {
      el.addEventListener("click", () => {
        select(Number(el.dataset.part));
      });
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select(Number(el.dataset.part));
        }
      });
    });
  });
}
