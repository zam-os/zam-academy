import { label, svg } from "./draw";

type SiteState = "kies" | "pioniere" | "weiden";
type RiverState = "eng" | "aue";

function willow(x: number, y: number, size = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${size})"><path class="twig" d="M0 17v-40m0 17l-14-17m14 13l14-17"/><circle class="tree" cx="-14" cy="-19" r="12"/><circle class="tree" cx="9" cy="-25" r="16"/><circle class="tree" cx="-4" cy="-32" r="17"/></g>`;
}

function tuft(x: number, y: number): string {
  return `<path class="plants" d="M${x} ${y}q-4-15-13-18m13 18q1-26 7-27m-7 27q7-15 14-13"/>`;
}

export function successionScene(state: SiteState, flood = false): string {
  const vegetation =
    state === "kies"
      ? ""
      : [148, 197, 295, 337, 436, 486].map((x, i) => tuft(x, i % 2 === 0 ? 133 : 160)).join("");
  const woodland =
    state === "weiden"
      ? willow(253, 119, 0.9) + willow(373, 142, 1.05) + willow(538, 134, 0.85)
      : "";
  const stageName = {
    kies: "Offener Kies",
    pioniere: "Pionierpflanzen",
    weiden: "Krautige Pflanzen und junge Weiden",
  }[state];
  return svg(
    630,
    200,
    `Kiesbank am Fluss. ${stageName}.${flood ? " Hochwasser kann Teile des Bewuchses abtragen." : ""}`,
    `
    <rect class="ground" x="0" y="0" width="630" height="200"/>
    <path class="water-fill" d="M0 38Q162 29 257 56T493 50Q566 49 630 35V84Q563 116 447 95T236 97Q123 133 0 98Z"/>
    <path class="gravel" d="M36 153Q112 96 222 107Q292 116 464 102Q555 104 595 157Q482 185 327 170Q132 176 36 153Z"/>
    ${Array.from({ length: 26 }, (_, i) => `<ellipse class="pebble" cx="${95 + ((i * 73) % 454)}" cy="${118 + ((i * 13) % 49)}" rx="${3 + (i % 5)}" ry="${2 + (i % 3)}"/>`).join("")}
    ${vegetation}${woodland}
    ${flood ? '<path class="flood-zone" d="M0 21Q139 11 258 37T494 40Q568 30 630 24V142Q554 168 446 146T237 155Q102 176 0 141Z"/>' : ""}
    ${label(21, 24, flood ? "Hochwasser" : "Fluss", "start")}
    ${label(315, 188, stageName)}
  `,
  );
}

export function riverScene(state: RiverState, flood: boolean): string {
  const wide = state === "aue";
  const channel = wide ? "M-20 108Q85 37 151 102T288 113T418 93T655 114" : "M-15 104L648 107";
  const area =
    wide && flood
      ? '<path class="flood-zone" d="M-5 65Q80 4 178 51T334 53T485 48T635 71V166Q541 170 477 145T330 162T165 157T-5 150Z"/>'
      : "";
  return svg(
    630,
    227,
    `Draufsicht auf einen ${wide ? "Fluss mit verbundener Aue und Seitenarm" : "begradigten Fluss zwischen nahen Deichen"} bei ${flood ? "Hochwasser" : "normalem Wasserstand"}.`,
    `
    <rect class="ground" width="630" height="227"/>
    <path class="field-outline" d="M358 183h250v32H358Z"/><path class="field-lines" d="M376 183v32m26-32v32m26-32v32m26-32v32m26-32v32m26-32v32m26-32v32m26-32v32m26-32v32"/>
    ${area}
    ${wide ? '<path class="water minor-channel" d="M93 83Q156 23 233 51T337 89"/>' : ""}
    <path class="water main-channel" d="${channel}" stroke-width="${flood ? 44 : 26}"/>
    ${wide ? '<path class="dike" d="M-5 174Q181 215 331 170L631 175"/>' : '<path class="dike" d="M0 75l630 3M0 134l630 3"/>'}
    ${[54, 104, 155].map((x) => willow(x, 196, 0.35)).join("")}
    ${label(315, 24, wide ? "Verbundene Aue" : "Eng eingefasster Fluss")}
    ${label(506, 200, "Genutzte Wiese")}
    ${label(109, 220, "Ufergehölze")}
    ${label(495, 57, flood && wide ? "Überflutungsfläche" : wide ? "Flussraum" : "Deich")}
  `,
  );
}

export function fish(red: boolean): string {
  return svg(
    630,
    174,
    `Gleich geformte Stichlings-Attrappe mit ${red ? "roter" : "grauer"} Bauchseite.`,
    `
    <rect class="fetal" width="630" height="174"/>
    <path class="fish" d="M174 84Q217 42 320 51Q364 53 412 77L474 50L462 85L475 120L414 95Q361 118 285 120Q217 123 174 96Z"/>
    <path class="${red ? "fish-red" : "fish-gray"}" d="M184 96Q264 108 335 88Q350 108 294 119Q213 124 184 96Z"/>
    <path class="anatomy-line" d="M270 55l-6-21m34 18l-6-23m36 24l-4-17"/>
    <circle class="nucleus" cx="212" cy="78" r="7"/>
    ${label(315, 152, red ? "Attrappe mit rotem Bauch" : "Attrappe mit grauem Bauch")}
  `,
  );
}
