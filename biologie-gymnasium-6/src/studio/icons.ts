import { guides } from "./content";
import { ART } from "./scenes/specimens";
export const ICONS: Record<string, string> = Object.fromEntries(
	guides.map((g) => [g.id, ART[g.panels[1].art]]),
);
