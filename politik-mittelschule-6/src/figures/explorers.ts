import { esc } from "../workshop";
import type { FigureDef } from "./index";
import { hotspotAttrs, renderBadge } from "./parts";
import maps from "./maps.json";

type Spot = [label: string, subtitle: string, explanation: string, drawing: string];
type Scene = {
  title: string;
  caption: string;
  layout: FigureDef["layout"];
  spots: [Spot, Spot, Spot];
};

// Natural Earth 5.1.1, 1:110m countries (public domain). North is up.
// The lines for the Andes and Amazon are schematic, not political borders.
const scenes: Record<string, Scene> = {
  europa: {
    title: "Drei Stationen in Europa",
    caption: "Norden ist oben. Wähle die farbigen Länder von West nach Ost. Der Ausschnitt zeigt auch den asiatischen Teil der Türkei.",
    layout: "compare",
    spots: [
      ["Portugal", "Atlantikküste", "Westlich von Spanien liegt Portugal. In Lissabon prägt die Mündung des Tejo die Wege der Menschen.", maps.europa.PRT],
      ["Deutschland", "Mitteleuropa", "Vom flachen Norden bis zu den Alpen im Süden ändert sich die Landschaft innerhalb eines Landes.", maps.europa.DEU],
      ["Türkei", "Am Bosporus", "Suche die Engstelle am Schwarzen Meer. Dort verbindet Istanbul den europäischen und den asiatischen Teil der Türkei.", maps.europa.TUR],
    ],
  },
  amerika: {
    title: "Landbrücke, Gebirge und Strom",
    caption: "Norden ist oben. Heutige Grenzen in Grau, Naturräume und Flusslauf vereinfacht. Wähle eine Station.",
    layout: "compare",
    spots: [
      ["Landbrücke", "Mittelamerika", "Folge dem Bogen vom Süden Mexikos über Guatemala nach Panama. Zwischen den Küsten liegt hier oft nur wenig Land.", "M204 79L212 82 231 83 244 94 252 113 261 120 271 129 288 124 302 131"],
      ["Anden", "Am Pazifik", "Die Gebirgskette durchzieht viele Staaten. Im heutigen Peru bauten die Inka an steilen Hängen Terrassen für ihre Felder.", "M332 135L312 175 300 214 317 250 348 283 370 318 375 366 360 425 348 486 341 546 365 586"],
      ["Amazonas", "Zum Atlantik", "Der Amazonas fließt vom Andengebiet durch das Tiefland nach Osten. Folge dem Fluss bis zur breiten Mündung.", "M346 295L345 273 337 248 334 224 347 217 360 222 389 219 415 213 446 215 475 206 503 193"],
    ],
  },
  tourismus: {
    title: "Zwei Urlaubsorte im Vergleich",
    caption: "Wähle einen Blickwinkel. Vergleiche dann Piste und Strand mit derselben Frage.",
    layout: "compare",
    spots: [
      ["Natur", "Wasser", "Schneekanonen brauchen Wasser im Winter, Pools oft gerade im trockenen Sommer. Wann fehlt Wasser vor Ort?", "M0 -37Q-50 24 0 34Q50 24 0 -37ZM-12 8Q-12 18 -4 20"],
      ["Wirtschaft", "Einkommen", "Ein Lift verkauft Skipässe, ein Strandlokal Essen. Was passiert mit den Einnahmen nach der Saison?", "M-45 -8H45L34 -32H-34ZM-36 -8V32H36V-8M-18 -32L-24 -8M0 -32V-8M18 -32L24 -8M-23 32V6H-5V32M8 5H25V19H8Z"],
      ["Zusammenleben", "Platz im Ort", "Stau im Tal und knapper Wohnraum am Meer verändern den Alltag. Wie können Einheimische mitentscheiden?", "M-48 0L-18 -28 12 0M-39 -8V31H4V-7M-24 31V11H-11V31M4 31H39V-33H8V-7M20 -18H28M20 -3H28M20 12H28"],
    ],
  },
  naturgefahren: {
    title: "Wie Hochwasser entsteht",
    caption: "Verfolge den Weg des Wassers bei Passau. Überlege an jeder Station, wo Schutz möglich ist.",
    layout: "flow",
    spots: [
      ["Dauerregen", "Boden wird nass", "Wenn die Poren im Boden mit Wasser gefüllt sind, kann weniger Regen versickern.", "M-34 2C-61 -1 -48 -30 -26 -23C-17 -49 22 -41 25 -23C54 -30 60 2 34 2ZM-24 13L-33 32M0 13L-9 32M24 13L15 32"],
      ["Zusammenfluss", "Pegel steigt", "Donau, Inn und Ilz führen Wasser aus verschiedenen Gebieten heran. Treffen ihre Hochwasserwellen zusammen, steigt die Gefahr.", "M-48 -8Q-10 -14 0 0T48 0M-48 2Q-10 -4 -4 10T48 14M-21 36L2 12M-12 36L10 15M4 -34L-4 -5"],
      ["Ufer", "Häuser in Gefahr", "Auf einer freien Aue hätte der Fluss mehr Platz. An bebauten Ufern drohen Wasserschäden und verschmutzte Böden.", "M-35 -7L0 -35 35 -7M-27 -12V12M27 -12V12M-8 12V-3H8V12M-48 13Q-36 4 -24 13T0 13T24 13T48 13M-48 28Q-36 19 -24 28T0 28T24 28T48 28"],
    ],
  },
  alltag: {
    title: "Vom Feld in die Backstube",
    caption: "Wähle eine Station. Wer arbeitet hier und wer bestimmt über das Ergebnis?",
    layout: "flow",
    spots: [
      ["Ernte", "Sichel", "Die Familie schneidet Halm für Halm. Bei einem Unwetter kann die mühsame Arbeit verloren sein.", "M-22 34V-32M-22 4L-38 -11M-22 -8L-10 -23M-22 18L-6 2M0 34L21 11Q-8 -4 24 -34Q54 -1 21 11"],
      ["Abgabe", "Teil der Ernte", "Dem Grundherrn steht ein Teil des Korns zu. Nur der Rest bleibt für Saat, Eigenbedarf oder Verkauf.", "M-13 -17L-23 -33H23L13 -17Q57 33 16 33H-16Q-57 33 -13 -17ZM-18 -17H18M-10 4H10V19H-10Z"],
      ["Backstube", "Lehre", "Ein Lehrling lernt den Umgang mit Teig und Ofen. Heute ergänzt die Berufsschule die Praxis.", "M-44 31V-4A44 30 0 0 1 44 -4V31ZM-27 30V8A27 23 0 0 1 27 8V30M-17 20Q0 -2 17 20Z"],
    ],
  },
  stadtspuren: {
    title: "Durch das Tor zum Markt",
    caption: "Erfundener Stadtgrundriss. Folge dem Weg von außen ins Zentrum. Welche Spuren könnten heute noch zu sehen sein?",
    layout: "grid",
    spots: [
      ["Mauer", "Stadtrand", "Der Mauerring schützte die Stadt. Heute kann sein Verlauf als Grünanlage oder Straße erkennbar sein.", "M96 155V55H621V276H96V221"],
      ["Tor", "Zugang", "Durch den Engpass kamen Händler mit ihren Waren. Heute kann ein Tor mitten in einer gewachsenen Stadt stehen.", "M70 133H121V161H70ZM70 209H121V237H70ZM97 162V210"],
      ["Markt", "Treffpunkt", "Hier hörten Menschen Nachrichten und handelten. Bis heute kommen sie auf solchen Plätzen zusammen.", "M312 118H474V231H312ZM338 140H375V165H338ZM404 140H441V165H404ZM338 184H375V209H338ZM404 184H441V209H404Z"],
    ],
  },
  wissen: {
    title: "Was gelangt über Grenzen?",
    caption: "Wähle ein Beispiel. Achte auf die Menschen, die Wissen weitergeben und verändern.",
    layout: "compare",
    spots: [
      ["Heilkunde", "Ibn Sinas Kanon", "Übersetzer machten arabischsprachige Texte in lateinischer Sprache zugänglich. So konnten Ärzte daraus lernen.", "M0 -21Q-19 -34 -44 -26V25Q-19 17 0 31Q19 17 44 25V-26Q19 -34 0 -21V31M-29 -2H-11M-20 -11V7M11 -7H31M11 5H31"],
      ["Papier", "Fasern schöpfen", "Das Wissen um die Herstellung wanderte aus China über islamisch geprägte Regionen bis nach Westeuropa.", "M-42 -24H24L42 -6V23H-42ZM24 -24V-6H42M-31 -9H6M-31 6H21M-42 33H42"],
      ["Musik", "Oud und Laute", "Händler und Musiker brachten Instrumente in andere Regionen. Instrumentenbauer passten ihre Bauform an.", "M-5 -18Q-46 -30 -44 9Q-41 42 -10 32Q8 26 9 2L38 -23 30 -32ZM-23 8L34 -28M-30 4L-17 18M26 -34L40 -20"],
    ],
  },
  seefahrt: {
    title: "Drei Hilfen auf hoher See",
    caption: "Wähle ein Hilfsmittel. Welche Frage der Mannschaft kann es beantworten?",
    layout: "compare",
    spots: [
      ["Kompass", "Welche Richtung?", "Die Magnetnadel hilft beim Kurshalten. Wo auf diesem Kurs das Schiff gerade ist, bleibt offen.", "M0 -34A34 34 0 1 1 -0.1 -34ZM-15 24L-7 -5 15 -24 7 5ZM-34 0H-26M26 0H34"],
      ["Astrolabium", "Welche Breite?", "Aus dem gemessenen Winkel der Sonne über dem Horizont und Tabellen lässt sich die geografische Breite abschätzen.", "M0 -25A30 30 0 1 1 -0.1 -25ZM0 -25V35M-30 5H30M-25 30L25 -20M0 -25A6 6 0 1 1 0.1 -25"],
      ["Segel", "Wie vorankommen?", "Durch eine passende Stellung der Segel kann ein Schiff schräg gegen den Wind fahren und den Kurs im Zickzack wechseln.", "M-44 14H44L27 31H-27ZM-5 14V-37L-33 5H-5M4 -32Q31 -19 34 5H4Z"],
    ],
  },
  reformation: {
    title: "Vom Glaubensstreit zum Friedensschluss",
    caption: "Drei Stationen in zeitlicher Folge. Die Abstände sind nicht maßstäblich.",
    layout: "flow",
    spots: [
      ["1517", "95 Thesen", "Luthers Kritik am Ablasshandel verbreitet sich im Druck. 1521 folgt sein Ausschluss aus der Kirche.", "M-30 -35H30V35H-30ZM-17 -20H17M-17 -7H17M-17 6H17M-17 19H4"],
      ["1555", "Augsburg", "Der Religionsfrieden sichert vielen Landesherren die Wahl des Bekenntnisses. Die Bevölkerung hat dieses Recht meist nicht.", "M0 -35V30M-17 31H17M-39 -19H39M-30 -19L-45 11H-15ZM30 -19L15 11H45Z"],
      ["1648", "Westfälischer Friede", "Nach dreißig Jahren Krieg endet der Kampf im Reich. Verwüstete Dörfer und Felder müssen wieder aufgebaut werden.", "M-38 -32H38V18H-38ZM-23 -17H24M-23 -4H-4M7 12A10 10 0 1 1 27 12A10 10 0 1 1 7 12M10 21L6 35 17 30 28 35 24 21"],
    ],
  },
  wohnort: {
    title: "Zwei Wege zur Schule",
    caption: "Beispiel für einen einfachen Schulweg. Vergleiche die Balken und wähle, welche Zeit du untersuchen willst.",
    layout: "compare",
    spots: [
      ["Dorf", "35 Minuten", "Der Bus braucht länger. Dafür können die Großeltern in der Nähe im Alltag helfen.", ""],
      ["Stadt", "10 Minuten", "Die Schule ist zu Fuß erreichbar. Ob die Wohnung bezahlbar ist, zeigt das Diagramm nicht.", ""],
      ["Zeitgewinn", "25 Minuten", "Ziehe 10 von 35 ab. Für Hin- und Rückweg zusammen wären das bei gleichen Fahrzeiten 50 Minuten am Tag.", ""],
    ],
  },
  gemeinde: {
    title: "Wer macht was beim Spielplatzbau?",
    caption: "Folge einem Vorschlag durch die Gemeinde. Wähle die Stationen für die jeweiligen Aufgaben.",
    layout: "flow",
    spots: [
      ["Kinder", "Idee einbringen", "Im Jugendforum erklären Kinder, welche Geräte fehlen. Ihr Vorschlag braucht noch eine Entscheidung.", "M-40 -32H40V16H0L-23 33V16H-40ZM-24 -14H24M-24 0H8"],
      ["Gemeinderat", "Geld beschließen", "Nach der Kostenprüfung berät das Gremium. Die Bürgermeisterin führt den Vorsitz und stimmt mit ab.", "M-46 -9L0 -34 46 -9ZM-34 0V22M-12 0V22M12 0V22M34 0V22M-43 31H43"],
      ["Bürgermeisterin", "Bau veranlassen", "Sie sorgt zusammen mit der Verwaltung für den Vollzug. Das Bauamt kann nun die Arbeiten organisieren.", "M-42 34L-25 -31H25L42 34M-25 -31L-8 34M25 -31L8 34M-12 -31V9H12V-31M-16 10H16"],
    ],
  },
  mitreden: {
    title: "Ein freier Weg in die Bücherei",
    caption: "Vergleiche das Problem mit zwei Standortideen im erfundenen Fall. Der Eingang soll frei bleiben.",
    layout: "compare",
    spots: [
      ["Eingang", "Weg versperrt", "Fahrräder stehen vor der Tür. Wer einen Rollstuhl benutzt, braucht einen ausreichend breiten Weg.", "M-22 34V-34H22V34M-50 16A15 15 0 1 1 -20 16A15 15 0 1 1 -50 16M20 16A15 15 0 1 1 50 16A15 15 0 1 1 20 16M-35 16L-17 -8 2 16H-35M2 16L24 -9 35 16"],
      ["Wiese", "Grünfläche fällt weg", "Hier wäre Platz für viele Räder. Für eine befestigte Fläche müsste aber ein Teil der Wiese weichen.", "M-45 31H45M-27 31L-40 8M-24 31L-17 4M23 31L35 11M0 31V-14M0 6Q-37 1 -28 -29Q3 -29 0 6M0 -6Q24 -41 37 -23Q32 0 0 -6"],
      ["Pflaster", "Kleinerer Stellplatz", "Neben dem Weg können wenige Ständer genügen. Zählt später nach, ob trotzdem Räder vor der Tür stehen.", "M-46 31H46M-39 31V-17Q-39 -32 -24 -32H-8Q7 -32 7 -17V31M-7 31V-4Q-7 -18 8 -18H24Q39 -18 39 -4V31"],
    ],
  },
};

const tones = ["a", "b", "c"];

function label(x: number, y: number, text: string) {
  return `<text class="map-label" x="${x}" y="${y}" text-anchor="middle">${esc(text)}</text>`;
}

function diagram(id: string, scene: Scene, selected: number): string {
  const europe = id === "europa";
  const map = europe || id === "amerika";
  const town = id === "stadtspuren";
  const height = europe ? 430 : map ? 610 : town ? 320 : 224;
  let backdrop = "";
  if (map) {
    const land = europe ? maps.europa.land : maps.amerika.land;
    backdrop = `<rect width="720" height="${height}" class="svg-arch-soft-a"/>
      <path d="${land}" fill="var(--viz-hill)" stroke="var(--muted)" stroke-width="1"/>
      ${label(680, 32, "N ↑")}` + (europe
      ? label(86, 155, "Atlantik") + label(217, 70, "Nordsee") + label(411, 61, "Ostsee") + label(322, 229, "Alpen") + label(358, 398, "Mittelmeer") + label(592, 260, "Schwarzes Meer") + label(157, 333, "Spanien")
      : label(167, 346, "Pazifik") + label(601, 336, "Atlantik") + label(325, 59, "Karibik") + label(449, 276, "Brasilien") + label(226, 249, "Peru") + '<path d="M253 243L300 241" stroke="var(--ink)" stroke-width="2"/><circle cx="300" cy="241" r="4" fill="var(--ink)"/>');
  } else if (town) {
    backdrop = `<path d="M0 185H720M260 0V320M522 0V320" stroke="var(--viz-ground)" stroke-width="34"/>
      <path d="M0 185H310" stroke="var(--ink)" stroke-width="3" stroke-dasharray="7 7"/>
      ${label(184, 115, "Altstadt")}`;
  } else if (scene.layout === "flow") {
    backdrop = '<path d="M224 110h32l-10 -9m10 9 -10 9M464 110h32l-10 -9m10 9 -10 9" fill="none" stroke="var(--muted)" stroke-width="4"/>';
  }
  const parts = scene.spots.map(([name, subtitle, , path], i) => {
    const tone = tones[i];
    const color = `var(--viz-${tone})`;
    const badge = (x: number, y: number) => renderBadge(x, y, i + 1, color);
    const attrs = hotspotAttrs(id, i, selected, name, `tone-${tone}`);
    const thick = i === selected ? 12 : 7;
    let body: string;
    if (id === "amerika") {
      const { x, y, labelX, target } = [
        { x: 190, y: 145, labelX: 108, target: "244 94" },
        { x: 321, y: 396, labelX: 260, target: "367 396" },
        { x: 536, y: 153, labelX: 611, target: "475 206" },
      ][i];
      body = `<path d="${path}" fill="none" stroke="${color}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${thick}"/>
        <path d="M${x} ${y}L${target}" stroke="${color}" stroke-width="2"/>
        ${badge(x, y)}${label(labelX, y + 6, name)}`;
    } else if (europe || town) {
      const [x, y] = (europe ? [[91, 273], [300, 137], [578, 328]]
        : [[387, 55], [96, 186], [393, 118]])[i];
      body = `<path d="${path}" fill="${europe ? color : "none"}" stroke="${europe ? "var(--ink)" : color}"
          stroke-linejoin="round" stroke-linecap="round" stroke-width="${europe ? (i === selected ? 3 : 1) : thick}"/>
        ${europe && i === 0 ? '<path d="M91 273V319" stroke="var(--ink)" stroke-width="2"/>' : ""}
        ${badge(x, y)}${label(x, y - 22, name)}`;
    } else if (id === "wohnort") {
      const y = 10 + 70 * i;
      const minutes = [35, 10, 25][i];
      body = `<rect x="10" y="${y}" width="700" height="62" rx="8" class="svg-zone-card"/>
        ${badge(36, y + 31)}${label(116, y + 37, name)}
        <rect x="185" y="${y + 17}" width="${minutes * 10}" height="28" rx="4" fill="${color}"/>
        ${label(615, y + 37, subtitle)}`;
    } else {
      const x = 120 + 240 * i;
      body = `<rect x="${x - 102}" y="12" width="204" height="200" rx="16" class="svg-zone-card"/>
        ${badge(x - 76, 38)}
        <circle cx="${x}" cy="77" r="55" class="svg-arch-soft-${tone}"/>
        <path transform="translate(${x} 77)" d="${path}" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        ${label(x, 161, name)}<text class="scene-sub" x="${x}" y="188" text-anchor="middle">${esc(subtitle)}</text>`;
    }
    return `<g ${attrs}>${body}</g>`;
  });
  return `<svg class="figure-svg" viewBox="0 0 720 ${height}" role="group" aria-label="${esc(scene.title)}">${backdrop}${parts.join("")}</svg>`;
}

export const explorers: Record<string, FigureDef> = Object.fromEntries(
  Object.entries(scenes).map(([id, scene]) => [id, {
    title: scene.title,
    ariaLabel: scene.title,
    caption: scene.caption,
    layout: scene.layout,
    items: scene.spots.map(([name, subtitle, detail], i) => ({
      id: `${id}-${i}`, label: `${name} · ${subtitle}`, shortLabel: name, description: "", detail,
    })),
    renderSvg: (selected: number) => diagram(id, scene, selected),
  }]),
);
