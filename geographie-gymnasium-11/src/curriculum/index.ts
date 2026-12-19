import type { Lesson, Source, Stage } from "../model/types";
import lb1 from "./lessons-lb1.json";
import lb2 from "./lessons-lb2.json";
import lb3 from "./lessons-lb3.json";
import lb4 from "./lessons-lb4.json";
import lb5 from "./lessons-lb5.json";
import lb6 from "./lessons-lb6.json";

export const LESSONS = [
  ...lb1,
  ...lb2,
  ...lb3,
  ...lb4,
  ...lb5,
  ...lb6,
] as Lesson[];

export const CORE_LESSONS = LESSONS;

export const STAGES: Stage[] = [
  { lb: 1, title: "Geographische Arbeitstechniken", shortTitle: "Methoden und Raumdaten", icon: "⌖" },
  { lb: 2, title: "Einblick in die Globalisierung", shortTitle: "Einblick in die Globalisierung", icon: "⊕" },
  { lb: 3, title: "Die USA im Spannungsfeld globaler Einflüsse", shortTitle: "USA im globalen Spannungsfeld", icon: "▲" },
  { lb: 4, title: "Russland – Raum als Potenzial und Herausforderung", shortTitle: "Russland: Potenzial & Raum", icon: "△" },
  { lb: 5, title: "China – Global Player mit nationaler und globaler Agenda", shortTitle: "China als Global Player", icon: "◈" },
  { lb: 6, title: "Australien und Ozeanien zwischen Vulnerabilität und Nachhaltigkeit", shortTitle: "Australien und Ozeanien", icon: "✿" },
];

export const CURRICULUM_URL =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/geographie";

export const SOURCES: Source[] = [
  { id: "lehrplan", label: "LehrplanPLUS · Geographie 11 Gymnasium", url: CURRICULUM_URL },
  { id: "natural-earth", label: "Natural Earth · Public-Domain-Vektorkarten", url: "https://github.com/nvkelso/natural-earth-vector" },
  { id: "bayernatlas", label: "BayernAtlas · Digitale Karten Bayerns", url: "https://atlas.bayern.de/" },
  { id: "copernicus", label: "Copernicus Data Space · Satellitenbilder (Englisch)", url: "https://dataspace.copernicus.eu/" },
  { id: "destatis-aussenhandel", label: "Statistisches Bundesamt · Außenhandel", url: "https://www.destatis.de/DE/Themen/Wirtschaft/Aussenhandel/_inhalt.html" },
  { id: "destatis-bevoelkerung", label: "Statistisches Bundesamt · Bevölkerung", url: "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/_inhalt.html" },
  { id: "bpb-globalisierung", label: "bpb · Thema Globalisierung", url: "https://www.bpb.de/themen/wirtschaft/globalisierung/" },
  { id: "bpb-zahlen-globalisierung", label: "bpb · Zahlen und Fakten: Globalisierung", url: "https://www.bpb.de/kurz-knapp/zahlen-und-fakten/globalisierung/" },
  { id: "bpb-usa", label: "bpb · Thema USA", url: "https://www.bpb.de/themen/nordamerika/usa/" },
  { id: "bpb-russland", label: "bpb · Thema Russland", url: "https://www.bpb.de/themen/europa/russland/" },
  { id: "bpb-china", label: "bpb · Thema China", url: "https://www.bpb.de/themen/asien/china/" },
  { id: "bpb-migration", label: "bpb · Thema Migration und Integration", url: "https://www.bpb.de/themen/migration-integration/" },
  { id: "bpb-digitalisierung", label: "bpb · Thema Digitalisierung", url: "https://www.bpb.de/themen/digitalisierung/" },
  { id: "bmz-lieferketten", label: "BMZ · Lieferketten und Wertschöpfungsketten", url: "https://www.bmz.de/de/themen/lieferketten" },
  { id: "bmz-agenda2030", label: "BMZ · Agenda 2030 für nachhaltige Entwicklung", url: "https://www.bmz.de/de/agenda-2030" },
  { id: "wto", label: "World Trade Organization (Englisch)", url: "https://www.wto.org/" },
  { id: "census-usa", label: "U.S. Census Bureau (Englisch)", url: "https://www.census.gov/" },
  { id: "usgs-hazards", label: "USGS · Earthquake Hazards Program (Englisch)", url: "https://earthquake.usgs.gov/" },
  { id: "nasa-climate", label: "NASA Science · Climate Change (Englisch)", url: "https://science.nasa.gov/climate-change/" },
  { id: "uba-energie", label: "Umweltbundesamt · Energieversorgung", url: "https://www.umweltbundesamt.de/themen/klima-energie/energieversorgung" },
  { id: "uba-wasser", label: "Umweltbundesamt · Thema Wasser", url: "https://www.umweltbundesamt.de/themen/wasser" },
  { id: "uba-tourismus", label: "Umweltbundesamt · Nachhaltiger Tourismus", url: "https://www.umweltbundesamt.de/themen/wirtschaft-konsum/nachhaltiger-tourismus" },
  { id: "lfu-wasser", label: "LfU Bayern · Wasser und Hochwasserschutz", url: "https://www.lfu.bayern.de/wasser/index.htm" },
  { id: "dwd-klima", label: "Deutscher Wetterdienst · Klimawandel", url: "https://www.dwd.de/DE/klimaumwelt/klimawandel/klimawandel_node.html" },
  { id: "unesco-welterbe", label: "Deutsche UNESCO-Kommission · Welterbe", url: "https://www.unesco.de/welterbe" },
  { id: "nasa-earth", label: "NASA Earth Observatory · Satellitenbilder (Englisch)", url: "https://earthobservatory.nasa.gov/" },
  { id: "aa-australien", label: "Auswärtiges Amt · Australien", url: "https://www.auswaertiges-amt.de/de/service/laender/australien-node" },
  { id: "aa-fidschi", label: "Auswärtiges Amt · Fidschi", url: "https://www.auswaertiges-amt.de/de/service/laender/fidschi-node" },
  { id: "ijfd", label: "Internationaler Jugendfreiwilligendienst (IJFD)", url: "https://www.ijfd-info.de/" },
];

export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
