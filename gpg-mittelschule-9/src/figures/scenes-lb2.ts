/** Interactive explorer diagrams for Lernbereich 2 (Zeit und Wandel). */
import { arrow, label, labels, panel, part, svg } from "./draw";

export function erinnerungskulturAchse(): string {
  const steps: Array<[string, string, string, string, string]> = [
    [
      "mai-1945",
      "8. Mai 1945: Kriegsende & Befreiung",
      "Bedingungslose Kapitulation der Wehrmacht: Rettung der KZ-Überlebenden und Ende der NS-Gewaltherrschaft, für viele Deutsche zugleich als Niederlage erlebt.",
      "box-amber",
      "8. Mai 1945\nEnde von Krieg &\nNS-Terror",
    ],
    [
      "mai-1950",
      "1950er: Schweigen & Wiederaufbau",
      "Im Westen überwog oft die Rede vom „Zusammenbruch“; eigene Schuldfragen wurden in vielen Familien verdrängt. In der DDR verordnete die SED ein einseitiges Siegerbild.",
      "box-red",
      "Nachkriegsjahre\nVerdrängung &\nkalte Deutungen",
    ],
    [
      "mai-1985",
      "8. Mai 1985: Weizsäcker-Rede",
      "Bundespräsident Richard von Weizsäcker würdigte den 8. Mai im Bundestag klar als „Tag der Befreiung“ vom menschenverachtenden NS-System.",
      "box-blue",
      "8. Mai 1985\n„Tag der Befreiung“\n(Weizsäcker)",
    ],
    [
      "mai-heute",
      "Heute: Reflektierte Erinnerungskultur",
      "Gedenkstätten, Archive und Jugendprojekte halten Erinnerung wach, um Menschenwürde, Vielfalt und Demokratie gegen neue Ausgrenzung zu schützen.",
      "box-green",
      "Gegenwart\nErinnern für\nMenschenrechte",
    ],
  ];
  const cards = steps
    .map(([id, title, info, cls, short], i) => {
      const x = 16 + i * 194;
      const conn = i < steps.length - 1 ? arrow(x + 178, 128, x + 194, 128, "arrow") : "";
      return (
        part(
          id,
          title,
          info,
          `${panel(x, 42, 176, 172, cls)}${labels(x + 88, 102, short, "lbl small strong", "middle", 20)}`,
        ) + conn
      );
    })
    .join("");
  return svg(
    800,
    244,
    "Zeitleiste zur Bedeutung des 8. Mai 1945 von der Kapitulation über Nachkriegsschweigen und die Rede von 1985 bis zur heutigen Erinnerungskultur",
    `${label(400, 26, "Vom „Zusammenbruch“ zur reflektierten Erinnerungskultur (1945 bis heute)", "lbl strong")}${cards}`,
  );
}

export function glasnostPerestroikaSchema(): string {
  const body = `
  ${part(
    "udssr-krise",
    "Ausgangslage UdSSR (bis 1985)",
    "Wirtschaftliche Stagnation, Versorgungsengpässe, veraltete Technik und der teure Rüstungswettlauf überlasteten die Sowjetunion.",
    `${panel(20, 20, 220, 236, "box-red")}${labels(130, 68, "Krise der UdSSR\n\n• Planwirtschaft\n  stagniert\n• Hohe Rüstungskosten\n• Unmut im Alltag", "lbl small", "middle", 22)}`,
  )}
  ${arrow(244, 92, 286, 76, "arrow")}
  ${arrow(244, 184, 286, 200, "arrow")}
  ${part(
    "udssr-glasnost",
    "Glasnost (Offenheit)",
    "Mehr Presse- und Meinungsfreiheit: Medien und Bürgerinnen durften erstmals offen über Fehler, Umweltschäden und Geschichte diskutieren.",
    `${panel(290, 20, 235, 110, "box-blue")}${labels(407, 54, "Glasnost (Offenheit)\nMehr Pressefreiheit &\noffene Kritik", "lbl small strong", "middle", 20)}`,
  )}
  ${part(
    "udssr-perestroika",
    "Perestroika (Umgestaltung)",
    "Wirtschafts- und Verwaltungsreformen sowie Abrüstungsverträge sollten die Sowjetunion modernisieren und Kosten senken.",
    `${panel(290, 146, 235, 110, "box-purple")}${labels(407, 180, "Perestroika (Umgestaltung)\nWirtschaftsreform &\nAbrüstung", "lbl small strong", "middle", 20)}`,
  )}
  ${arrow(529, 138, 566, 138, "arrow")}
  ${part(
    "udssr-ddr-folge",
    "Folge für Osteuropa & DDR",
    "Gorbatschow verzichtete auf militärische Einmischung (Ende der Breschnew-Doktrin). Obwohl die SED Reformen abwehrte, stärkte dies DDR-Bürgerrechtler.",
    `${panel(570, 20, 210, 236, "box-green")}${labels(675, 68, "Signal für die DDR\n\n• Keine sowjetischen\n  Panzer gegen Demos\n• SED zensiert „Sputnik“\n• Mut für Protest 1989", "lbl small", "middle", 22)}`,
  )}
  `;
  return svg(
    800,
    276,
    "Wirkungsschema von der Krise der Sowjetunion über Gorbatschows Reformen Glasnost und Perestroika bis zum Wegfall militärischer Einmischung in der DDR",
    body,
  );
}

export function einheitZeitstrahl(): string {
  const milestones: Array<[string, string, string, string, string]> = [
    [
      "e-demos",
      "Herbst 1989: Montagsdemos",
      "Hunderttausende demonstrieren friedlich in Leipzig, Dresden und Ost-Berlin („Wir sind das Volk“, „Keine Gewalt“).",
      "box-amber",
      "Herbst 1989\nMontagsdemos\n(gewaltlos)",
    ],
    [
      "e-mauer",
      "9. November 1989: Mauerfall",
      "Überraschende Öffnung der Berliner Mauer – Millionen Menschen begegnen sich frei in Ost und West.",
      "box-blue",
      "9. Nov. 1989\nFall der\nBerliner Mauer",
    ],
    [
      "e-wahl",
      "18. März 1990: Freie Wahl",
      "Erste freie, geheime Volkskammerwahl in der DDR; klare Mehrheit für rasche Wiedervereinigung und D-Mark.",
      "box-purple",
      "18. März 1990\nErste freie\nVolkskammerwahl",
    ],
    [
      "e-einheit",
      "12. Sept. & 3. Okt. 1990",
      "Zwei-plus-Vier-Vertrag sichert volle Souveränität mit den Siegermächten; am 3. Oktober 1990 tritt die DDR der Bundesrepublik bei.",
      "box-green",
      "3. Okt. 1990\nDeutsche Einheit\n(2+4-Vertrag)",
    ],
  ];
  const cards = milestones
    .map(([id, title, info, cls, short], i) => {
      const x = 16 + i * 194;
      const conn = i < milestones.length - 1 ? arrow(x + 178, 128, x + 194, 128, "arrow") : "";
      return (
        part(
          id,
          title,
          info,
          `${panel(x, 44, 176, 168, cls)}${labels(x + 88, 102, short, "lbl small strong", "middle", 21)}`,
        ) + conn
      );
    })
    .join("");
  return svg(
    800,
    240,
    "Zeitstrahl der Friedlichen Revolution und Deutschen Einheit: Montagsdemos 1989, Mauerfall 9. November 1989, freie Wahl 18. März 1990 und Einheit am 3. Oktober 1990",
    `${label(400, 26, "Zwölf Monate, die Deutschland veränderten (1989–1990)", "lbl strong")}${cards}`,
  );
}

export function gesellschaftWandelPhasen(): string {
  const phases: Array<[string, string, string, string, string]> = [
    [
      "gw-1945",
      "Ab 1945: Flucht & Vertreibung",
      "Über zwölf Millionen Flüchtlinge und Vertriebene aus den Ostgebieten fanden in den Besatzungszonen und späteren beiden deutschen Staaten Aufnahme.",
      "box-amber",
      "Ab 1945/1949\nVertriebene &\nWiederaufbau",
    ],
    [
      "gw-1955",
      "1955–1973: Arbeitsanwerbung",
      "„Gastarbeiter“ u. a. aus Italien, Griechenland, Spanien und der Türkei halfen im Wirtschaftswunder; viele blieben mit ihren Familien dauerhaft.",
      "box-blue",
      "1955–1973\nAnwerbeabkommen\n& Familiennachzug",
    ],
    [
      "gw-1990",
      "Um 1990: Spätaussiedler & Wende",
      "Nach dem Zerfall der UdSSR zogen Millionen Spätaussiedler zu; hinzu kamen Bürgerkriegsflüchtlinge aus Ex-Jugoslawien.",
      "box-purple",
      "Ab 1990\nSpätaussiedler &\nEinheit",
    ],
    [
      "gw-heute",
      "Heute: Vielfalt & Alterung",
      "Schutzsuchende aus aktuellen Krisenregionen, Fachkräftezuwanderung, veränderte Arbeitswelt und höhere Lebenserwartung prägen die Gesellschaft.",
      "box-green",
      "Gegenwart\nIntegration &\nDemographie",
    ],
  ];
  const cards = phases
    .map(([id, title, info, cls, short], i) => {
      const x = 16 + i * 194;
      const conn = i < phases.length - 1 ? arrow(x + 178, 128, x + 194, 128, "arrow") : "";
      return (
        part(
          id,
          title,
          info,
          `${panel(x, 44, 176, 168, cls)}${labels(x + 88, 102, short, "lbl small strong", "middle", 21)}`,
        ) + conn
      );
    })
    .join("");
  return svg(
    800,
    240,
    "Vier Phasen gesellschaftlicher Veränderung in der Bundesrepublik seit 1949: Nachkriegsvertriebene, Anwerbeabkommen ab 1955, Spätaussiedler um 1990 sowie Vielfalt und Alterung heute",
    `${label(400, 26, "Wie sich die Gesellschaft in Deutschland seit 1949 verändert hat", "lbl strong")}${cards}`,
  );
}

export function alterspyramideFormen(): string {
  // Draw genuine horizontal symmetric age-bar silhouettes for Klassische Pyramide vs Urnenform
  const bandsPyramide = [18, 30, 44, 60, 76, 92, 108]; // top(old) -> bottom(young)
  const bandsUrne = [46, 68, 86, 84, 64, 52, 46]; // narrow base, wide middle/upper
  const drawTree = (cx: number, widths: number[], clsL: string, clsR: string) =>
    widths
      .map((w, idx) => {
        const y = 78 + idx * 24;
        return `<rect class="${clsL}" x="${cx - w}" y="${y}" width="${w}" height="18" rx="3"/><rect class="${clsR}" x="${cx + 4}" y="${y}" width="${w}" height="18" rx="3"/>`;
      })
      .join("");
  const ageLabels = ["80+", "65–79", "50–64", "35–49", "20–34", "10–19", "0–9"]
    .map((age, idx) => label(400, 91 + idx * 24, age, "lbl tiny muted"))
    .join("");
  const body = `
  ${part(
    "form-pyramide",
    "Klassische Pyramidenform (z. B. um 1900 / wachsende Bevölkerung)",
    "Viele Kinder bilden eine breite Basis; wegen geringerer Lebenserwartung wird die Grafik nach oben rasch schmal.",
    `${panel(20, 20, 340, 260, "panel-bg")}${label(190, 46, "Pyramidenform (junge Bevölkerung)", "lbl small strong")}${drawTree(188, bandsPyramide, "box-green", "box-blue")}${label(190, 264, "Viele Kinder · wenige Hochbetagte", "lbl tiny")}`,
  )}
  ${ageLabels}
  ${part(
    "form-urne",
    "Urnen- / Pilzform (Deutschland heute / alternde Bevölkerung)",
    "Weniger Geburten verschmälern die untere Basis, während Babyboomer und hohe Lebenserwartung obere Jahrgänge verbreitern.",
    `${panel(440, 20, 340, 260, "panel-bg")}${label(610, 46, "Urnenform (alternde Bevölkerung)", "lbl small strong")}${drawTree(608, bandsUrne, "box-amber", "box-purple")}${label(610, 264, "Schmale Basis · viele Ältere", "lbl tiny")}`,
  )}
  `;
  return svg(
    800,
    300,
    "Schematischer Vergleich einer klassischen Alterspyramide mit breiter Kinderbasis links und einer Urnenform mit schmaler Basis und vielen Älteren rechts",
    body,
  );
}

export function elfterSeptemberFolgenkette(): string {
  const steps: Array<[string, string, string, string, string]> = [
    [
      "s11-hintergrund",
      "Hintergrund: Radikalisierung",
      "Im Umfeld des Afghanistankriegs ab 1979 entstand Al-Qaida um Osama bin Laden mit starkem Feindbild gegen die USA und westliche Demokratien.",
      "box-amber",
      "Hintergründe\nRadikalisierung &\nAl-Qaida",
    ],
    [
      "s11-anschlag",
      "11. September 2001: Anschläge",
      "19 Attentäter entführen vier Linienflugzeuge und steuern sie in das World Trade Center und das Pentagon; fast 3 000 Menschen sterben.",
      "box-red",
      "11. Sept. 2001\nAnschläge in\nNY & Washington",
    ],
    [
      "s11-nato",
      "Reaktion: NATO-Bündnisfall",
      "Erstmals ruft die NATO Artikel 5 aus; es folgt der internationale Einsatz in Afghanistan (ISAF) gegen Taliban und Al-Qaida.",
      "box-blue",
      "Reaktion\nNATO Art. 5 &\nAfghanistan",
    ],
    [
      "s11-heute",
      "Globale Langzeitfolgen",
      "Strengere Flughafensicherheit und neue Überwachungsgesetze weltweit; der Abzug 2021 zeigt Grenzen militärischer Eingriffe.",
      "box-purple",
      "Langzeitfolgen\nSicherheit &\nneue Konflikte",
    ],
  ];
  const cards = steps
    .map(([id, title, info, cls, short], i) => {
      const x = 16 + i * 194;
      const conn = i < steps.length - 1 ? arrow(x + 178, 128, x + 194, 128, "arrow") : "";
      return (
        part(
          id,
          title,
          info,
          `${panel(x, 44, 176, 168, cls)}${labels(x + 88, 102, short, "lbl small strong", "middle", 21)}`,
        ) + conn
      );
    })
    .join("");
  return svg(
    800,
    240,
    "Ursachen- und Folgenkette zum 11. September 2001: Radikalisierung, Anschläge, NATO-Bündnisfall und langfristige Sicherheitsfolgen",
    `${label(400, 26, "Der 11. September 2001: Ursachen, Ereignis und globale Folgen", "lbl strong")}${cards}`,
  );
}

export function freiheitSicherheitWaage(): string {
  const body = `
  <line x1="400" y1="68" x2="400" y2="232" stroke="var(--f-ink)" stroke-width="5" stroke-linecap="round"/>
  <rect x="330" y="230" width="140" height="16" rx="6" fill="var(--f-stone)"/>
  <line x1="170" y1="90" x2="630" y2="90" stroke="var(--f-ink)" stroke-width="4" stroke-linecap="round"/>
  <circle cx="400" cy="90" r="8" fill="var(--accent)"/>
  ${part(
    "waage-sicherheit",
    "Staatliche Sicherheit & Schutzpflicht",
    "Polizeiliche Ermittlungen, internationale Fahndung (Europol), Kontrolle an Grenzen und im Notfall Militäreinsätze schützen Menschenleben.",
    `${panel(30, 114, 280, 104, "box-blue")}${labels(170, 146, "Schutz vor Terror (Sicherheit)\nPolizei · Europol · Abwehr\nUrsachenbekämpfung", "lbl small strong", "middle", 20)}<line x1="170" y1="90" x2="170" y2="114" stroke="var(--f-ink)" stroke-width="2"/>`,
  )}
  ${part(
    "waage-freiheit",
    "Freiheitsrechte & Rechtsstaat",
    "Briefgeheimnis, Datenschutz, Unschuldsvermutung und unabhängige Gerichte verhindern willkürliche Massenüberwachung in einer Demokratie.",
    `${panel(490, 114, 280, 104, "box-green")}${labels(630, 146, "Grundrechte wahren (Freiheit)\nPrivatsphäre · Richtervorbehalt\nVerhältnismäßigkeit", "lbl small strong", "middle", 20)}<line x1="630" y1="90" x2="630" y2="114" stroke="var(--f-ink)" stroke-width="2"/>`,
  )}
  ${part(
    "waage-praevention",
    "Basis: Prävention & gesellschaftlicher Zusammenhalt",
    "Bildung, Aussteigerprogramme und faire Chancen entziehen Extremismus langfristig den Boden, ohne Freiheiten zu beschneiden.",
    `${panel(200, 254, 400, 42, "box-amber")}${label(400, 280, "Tragendes Fundament: Prävention, Bildung & Rechtsstaat", "lbl small strong")}`,
  )}
  `;
  return svg(
    800,
    310,
    "Waage zwischen staatlicher Sicherheitsvorsorge (Polizei, Abwehr) und dem Schutz demokratischer Freiheitsrechte auf dem Fundament von Prävention",
    `${label(400, 34, "Demokratische Sicherheitspolitik braucht Gleichgewicht", "lbl strong")}${body}`,
  );
}
