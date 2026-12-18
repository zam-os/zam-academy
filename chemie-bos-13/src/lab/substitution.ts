import type { LabDefinition } from "../model/types";

// Positions are numbered clockwise from the substituent at C1.
// Reflecting across C1–C4 exchanges the equivalent sites on either side.
const positions = ["", "", "ortho", "meta", "para", "meta", "ortho"];
const vertices = [[150, 58], [211, 93], [211, 163], [150, 198], [89, 163], [89, 93]];

function preferred(group: number, site: number): boolean {
  return group === 0 ? positions[site] !== "meta" : positions[site] === "meta";
}

export function substitution(): LabDefinition {
  return {
    kind: "lenkung",
    title: "Wo greift das Elektrophil an?",
    intro:
      "Wähle ein Ringatom für die Zweitsubstitution. Wechsle dann bei gleicher Position die Gruppe an C1. Vergleiche die bevorzugten Stellen innerhalb jedes Rings. Das Modell sagt keine Produktanteile voraus.",
    params: [
      {
        type: "choice",
        key: "group",
        label: "Gruppe an C1",
        value: 0,
        options: [
          { label: "CH₃ · Toluol", value: 0 },
          { label: "NO₂ · Nitrobenzol", value: 1 },
        ],
      },
      {
        type: "choice",
        key: "site",
        label: "Angriff an",
        value: 3,
        options: [2, 3, 4, 5, 6].map((value) => ({ value, label: "C" + value })),
      },
    ],
    readouts: [
      { key: "position", label: "Stellung zu C1", compute: (v) => positions[v.site] },
      {
        key: "trend",
        label: "Angriff am gewählten C",
        emphasis: true,
        compute: (v) => preferred(v.group, v.site) ? "bevorzugt" : "weniger günstig",
      },
    ],
    goals: [
      {
        id: "ortho",
        text: "Finde einen bevorzugten Nachbarplatz der Methylgruppe.",
        check: (v) => v.group === 0 && positions[v.site] === "ortho",
      },
      {
        id: "para",
        text: "Wähle bei Toluol die gegenüberliegende Stelle.",
        check: (v) => v.group === 0 && v.site === 4,
      },
      {
        id: "meta",
        text: "Finde eine bevorzugte Position am Nitrobenzol.",
        check: (v) => v.group === 1 && positions[v.site] === "meta",
      },
    ],
    view: {
      render: ({ group, site }, r) => {
        const label = group ? "NO₂" : "CH₃";
        const reason = group
          ? "Die Nitrogruppe entzieht Elektronendichte. Sie destabilisiert den σ-Komplex bei ortho- und para-Angriff besonders stark."
          : "Die Methylgruppe stabilisiert den σ-Komplex beim ortho- und para-Angriff durch Elektronenschub.";
        const nodes = vertices.map(([x, y], i) => {
          const n = i + 1;
          const selected = n === site;
          const equivalent = n !== site && positions[n] === positions[site];
          return `<g transform="translate(${x} ${y})">
            ${selected || equivalent ? `<circle r="23" fill="none" stroke="currentColor" stroke-width="2" ${equivalent ? 'stroke-dasharray="4 4"' : ""}/>` : ""}
            <circle r="16" fill="${selected ? "#aa2858" : "#205c91"}"/>
            <text y="6" fill="white">${n}</text>
          </g>`;
        }).join("");
        const mirror = site === 4 ? "C4 liegt C1 gegenüber." : `C${8 - site} ist gleichwertig (gestrichelt).`;
        return `<figure>
          <svg class="lab-svg" role="img" viewBox="0 0 300 228" fill="currentColor" text-anchor="middle" font-size="17" font-weight="600"
            aria-label="${label} an C1, Angriff an C${site} in ${r.position}-Stellung, ${r.trend}.">
            <text x="150" y="21">${label}</text>
            <g stroke="currentColor" stroke-width="3" fill="none">
              <path d="M150 28V58L211 93V163L150 198L89 163V93L150 58"/>
              <circle cx="150" cy="128" r="39"/>
            </g>
            ${nodes}
            <text x="150" y="134">${r.position}</text>
          </svg>
          <figcaption aria-live="polite"><strong>C${site} · ${r.trend}.</strong> ${mirror} ${reason}</figcaption>
        </figure>`;
      },
    },
  };
}
