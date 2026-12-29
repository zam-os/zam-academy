// Twelve pure-SVG collectible modules for Informatik 6 Gymnasium (NT6 2.1–2.3).
// Zero <text> elements so they scale crisply from 40 px up to full cards.

export interface ModuleInfo {
  name: string;
  art: string;
}

const BASE =
  '<rect x="6" y="64" width="88" height="22" rx="8" fill="#1e293b"/><circle cx="22" cy="75" r="4.5" fill="#7ce0d6"/><circle cx="40" cy="75" r="4.5" fill="#f5c16c"/><circle cx="58" cy="75" r="4.5" fill="#b9b6ff"/><rect x="70" y="71" width="16" height="8" rx="4" fill="#22c55e"/>';

export const MODULES: Record<string, ModuleInfo> = {
  "inf6-darstellungsformen": {
    name: "Info-Prisma",
    art: `${BASE}<rect x="18" y="12" width="64" height="46" rx="8" fill="#fffdf8" stroke="#0f6d66" stroke-width="4"/><polyline points="26,48 40,34 52,40 72,22" fill="none" stroke="#0f6d66" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="72" cy="22" r="5" fill="#d97706"/>`,
  },
  "inf6-objekte-attribute-punktnotation": {
    name: "Punkt-Stecker",
    art: `${BASE}<rect x="12" y="16" width="32" height="40" rx="7" fill="#d8f2ef" stroke="#0f6d66" stroke-width="4"/><circle cx="51" cy="36" r="5.5" fill="#d97706"/><rect x="58" y="16" width="30" height="40" rx="7" fill="#fffdf8" stroke="#1e293b" stroke-width="4"/><line x1="65" y1="29" x2="81" y2="29" stroke="#0f6d66" stroke-width="4" stroke-linecap="round"/><line x1="65" y1="42" x2="77" y2="42" stroke="#475569" stroke-width="4" stroke-linecap="round"/>`,
  },
  "inf6-klassen-diagramme": {
    name: "Bauplan-Matrize",
    art: `${BASE}<rect x="10" y="14" width="32" height="44" rx="6" fill="#0f6d66"/><rect x="14" y="26" width="24" height="28" rx="3" fill="#fffdf8"/><line x1="42" y1="36" x2="58" y2="36" stroke="#1e293b" stroke-width="4"/><polygon points="58,36 51,30 51,42" fill="#1e293b"/><rect x="58" y="14" width="32" height="44" rx="6" fill="#4338ca"/><rect x="62" y="26" width="24" height="28" rx="3" fill="#fffdf8"/>`,
  },
  "inf6-vektor-pixelgrafik": {
    name: "Zoom-Lupe",
    art: `${BASE}<circle cx="44" cy="34" r="24" fill="#fffdf8" stroke="#0f6d66" stroke-width="5"/><rect x="26" y="22" width="9" height="9" fill="#d97706"/><rect x="35" y="31" width="9" height="9" fill="#d97706"/><rect x="26" y="40" width="9" height="9" fill="#f59e0b"/><polygon points="48,46 62,22 62,46" fill="#0f6d66"/><line x1="62" y1="50" x2="80" y2="62" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>`,
  },
  "inf6-vektorgrafik-ebenen": {
    name: "Ebenen-Stapel",
    art: `${BASE}<polygon points="50,10 86,24 50,38 14,24" fill="#d8f2ef" stroke="#0f6d66" stroke-width="3.5"/><polygon points="50,24 86,38 50,52 14,38" fill="#fef3c7" stroke="#b45309" stroke-width="3.5"/><circle cx="50" cy="24" r="7" fill="#0f6d66"/>`,
  },
  "inf6-textdokumente": {
    name: "Absatz-Lineal",
    art: `${BASE}<rect x="18" y="10" width="64" height="50" rx="7" fill="#fffdf8" stroke="#0f6d66" stroke-width="4"/><line x1="28" y1="22" x2="72" y2="22" stroke="#0f6d66" stroke-width="5" stroke-linecap="round"/><line x1="36" y1="34" x2="72" y2="34" stroke="#334155" stroke-width="4" stroke-linecap="round"/><rect x="28" y="42" width="44" height="12" rx="2" fill="#d8f2ef" stroke="#0f6d66" stroke-width="2.5"/><line x1="50" y1="42" x2="50" y2="54" stroke="#0f6d66" stroke-width="2.5"/>`,
  },
  "inf6-multimediadokumente": {
    name: "Folien-Projektor",
    art: `${BASE}<rect x="14" y="12" width="72" height="46" rx="8" fill="#fffdf8" stroke="#0f6d66" stroke-width="4"/><polygon points="36,24 36,46 56,35" fill="#0f6d66"/><path d="M64 26Q74 35 64 44" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/><path d="M71 21Q84 35 71 49" fill="none" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  "inf6-praesentation-qualitaet": {
    name: "Beamer-Prüfstand",
    art: `${BASE}<rect x="14" y="12" width="72" height="46" rx="8" fill="#fef3c7" stroke="#9a5204" stroke-width="4"/><line x1="24" y1="24" x2="52" y2="24" stroke="#9a5204" stroke-width="5" stroke-linecap="round"/><line x1="24" y1="36" x2="48" y2="36" stroke="#334155" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="38" r="13" fill="#15803d"/><polyline points="63,38 68,43 78,32" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "inf6-urheberrecht-quellen": {
    name: "Quellen-Siegel",
    art: `${BASE}<circle cx="50" cy="35" r="24" fill="#fef3c7" stroke="#9a5204" stroke-width="4.5"/><circle cx="50" cy="35" r="14" fill="none" stroke="#9a5204" stroke-width="4.5" stroke-dasharray="62 18" stroke-dashoffset="-9"/><circle cx="74" cy="20" r="10" fill="#15803d"/><polyline points="69,20 73,24 80,16" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "inf6-baumstrukturen": {
    name: "Baum-Kompass",
    art: `${BASE}<line x1="50" y1="20" x2="28" y2="48" stroke="#4338ca" stroke-width="4.5"/><line x1="50" y1="20" x2="72" y2="48" stroke="#4338ca" stroke-width="4.5"/><circle cx="50" cy="18" r="9" fill="#d97706" stroke="#1e293b" stroke-width="3"/><circle cx="28" cy="48" r="9" fill="#15803d" stroke="#1e293b" stroke-width="3"/><circle cx="72" cy="48" r="9" fill="#15803d" stroke="#1e293b" stroke-width="3"/>`,
  },
  "inf6-dateisystem-oop": {
    name: "Ordner-Schleife",
    art: `${BASE}<path d="M16 24H40L46 30H82V56H16Z" fill="#e0e7ff" stroke="#4338ca" stroke-width="4" stroke-linejoin="round"/><path d="M36 22C36 8 66 8 66 22" fill="none" stroke="#15803d" stroke-width="4.5" stroke-linecap="round"/><polygon points="66,26 59,17 73,17" fill="#15803d"/><rect x="34" y="38" width="32" height="10" rx="3" fill="#4338ca"/>`,
  },
  "inf6-pfade-dateizugriff": {
    name: "Pfad-Weiche",
    art: `${BASE}<rect x="14" y="14" width="72" height="44" rx="8" fill="#e0e7ff" stroke="#4338ca" stroke-width="4"/><polyline points="24,44 40,26 56,44 74,26" fill="none" stroke="#4338ca" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="44" r="5" fill="#d97706"/><circle cx="74" cy="26" r="5.5" fill="#15803d"/>`,
  },
};

const ORDER = Object.keys(MODULES);

export const planNumber = (id: string): number => Math.max(1, ORDER.indexOf(id) + 1);

export const moduleName = (id: string): string =>
  MODULES[id]?.name ?? "Werkstatt-Modul";

export const moduleArt = (id: string): string =>
  MODULES[id]?.art ?? BASE;

export const moduleIcon = (id: string): string =>
  `<svg class="module-icon" viewBox="0 0 100 92" aria-hidden="true">${moduleArt(id)}</svg>`;
