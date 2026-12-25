// Pictures of the seventh stop, London: the British Isles, three sights by the
// Thames, North America, a radio report, and Mia's postcard.
import { figure } from "../people";
import { BLUE, GREEN, INK, label, line, PURPLE, RED } from "./ink";
import { CITY, isles, nation, NATION_COLOURS } from "./map";
import { at, type Picture, when } from "./picture";
import {
	arrow,
	bunny,
	catSitting,
	cloud,
	crow,
	dog,
	indoor,
	outdoor,
	radio,
	sun,
	table,
	text,
	thought,
	tree,
	waves,
} from "./props";

const sea = `<path d="M0 0H800V400H0Z" fill="#8fcbe0"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"><path d="M40 90q9-10 18 0t18 0M690 250q9-10 18 0t18 0M60 372q9-10 18 0t18 0M612 52q9-10 18 0t18 0"/></g>`;

/* ---------- the British Isles ---------- */
const PALE = "#e6dfcb";
const pale = { england: PALE, scotland: PALE, wales: PALE, northern: PALE, ireland: PALE };
const [MX, MY] = [250, 6];
const onMap = (city: keyof typeof CITY): [number, number] => [
	Math.round(CITY[city][0] + MX),
	Math.round(CITY[city][1] + MY),
];
/** Where the five capitals lie in the pictures with the map. */
export const CAPITALS = {
	london: onMap("London"),
	edinburgh: onMap("Edinburgh"),
	cardiff: onMap("Cardiff"),
	belfast: onMap("Belfast"),
	dublin: onMap("Dublin"),
};
const pinAt = ([x, y]: [number, number]): string =>
	`<circle cx="${x}" cy="${y}" r="13" fill="#fff"/><circle cx="${x}" cy="${y}" r="9" fill="${RED}"/>`;
const title = (look: string, value: string, colour: string): string =>
	when(look, `<rect x="16" y="20" width="224" height="98" rx="12" fill="${colour}"/>${value.split("|").map((part, i) => at(128, 48 + i * 42, text(part, 40, "#fff"))).join("")}`, "drop-in");
const city = (name: string, [x, y]: [number, number], lx: number, ly: number): string =>
	`<path d="M${lx} ${ly}L${x} ${y}" stroke="${INK}" stroke-width="4"/>${label(lx, ly, name, "#fffdf6", INK, 38)}`;
export const islands: Picture = {
	label:
		"Landkarte der Britischen Inseln: Je nach Auswahl leuchten Great Britain, das United Kingdom, die Insel Ireland oder die Republic of Ireland; am Ende stehen fünf Hauptstädte dabei",
	art: `${sea}${at(MX, MY, `${isles(pale)}${when("1 2 cities", `${nation("england")}${nation("scotland")}${nation("wales")}`)}${when("2 3 cities", nation("northern"))}${when("3 4 cities", nation("ireland"))}`)}
	${title("1", "Great|Britain", "#2b5fa8")}${title("2", "United|Kingdom", "#7a3f98")}${title("3", "Ireland,|the island", "#1f6f52")}${title("4", "Republic|of Ireland", "#1f6f52")}
	${when("cities", `${city("London", CAPITALS.london, 676, 330)}${city("Edinburgh", CAPITALS.edinburgh, 620, 96)}${city("Cardiff", CAPITALS.cardiff, 204, 356)}${city("Belfast", CAPITALS.belfast, 140, 150)}${city("Dublin", CAPITALS.dublin, 140, 262)}`, "drop-in")}
	${Object.values(CAPITALS).map(pinAt).join("")}`,
};
export const capitalsMap: Picture = {
	label:
		"Landkarte der Britischen Inseln in fünf Farben mit fünf roten Punkten für die Hauptstädte; die Namen der Länder stehen daneben",
	art: `${sea}${at(MX, MY, isles(NATION_COLOURS))}${label(640, 214, "England", NATION_COLOURS.england, INK, 38)}${label(576, 60, "Scotland", NATION_COLOURS.scotland, INK, 38)}${label(226, 356, "Wales", NATION_COLOURS.wales, INK, 38)}${arrow(286, 346, 400, 312, INK, 5)}${label(186, 100, "Northern Ireland", NATION_COLOURS.northern, INK, 38)}${arrow(258, 136, 342, 180, INK, 5)}${label(116, 246, "Ireland", NATION_COLOURS.ireland, INK, 38)}
	${Object.values(CAPITALS).map(pinAt).join("")}`,
};

/* ---------- along the Thames ---------- */
export const SIGHTS = {
	palace: [160, 196],
	ben: [386, 150],
	tower: [650, 214],
	river: [270, 352],
} as const;
const palace = `<path d="M24 268V176H296V268Z" fill="#e9e1cd"/><path d="M116 268V160H204V268Z" fill="#f3ecda"/><path d="M108 160L160 130 212 160Z" fill="#dcd2b8"/><path d="M24 176H296V168H24Z" fill="#cfc4a6"/>${[40, 66, 92, 218, 244, 270].map((x) => `<path d="M${x} 188h12v24h-12ZM${x} 226h12v28h-12Z" fill="#6f7d8c"/>`).join("")}${[126, 150, 174].map((x) => `<path d="M${x} 176h16v28h-16Z" fill="#6f7d8c"/>`).join("")}<path d="M148 268V222H172V268Z" fill="#4a4152"/><path d="M160 130V74" stroke="#6b5b48" stroke-width="5"/><g class="flutter"><path d="M162 76H212V104H162Z" fill="#2b4f9e"/><path d="M162 76L212 104M212 76L162 104" stroke="#fff" stroke-width="7"/><path d="M187 76V104M162 90H212" stroke="#fff" stroke-width="10"/><path d="M187 76V104M162 90H212" stroke="#c9372c" stroke-width="5"/></g>`;
const boat = `<path d="M-70-24H76L56 0H-54Z" fill="#fff"/><path d="M-48-44H44V-24H-48Z" fill="#d2352a"/><path d="M-38-39h14v10h-14ZM-14-39H0v10h-14ZM10-39h14v10H10Z" fill="#d5ecf3"/>`;
const sight = (id: keyof typeof SIGHTS, value: string, x: number, y: number): string =>
	when(id, label(x, y, value, "#fffdf6", INK, 36), "drop-in");
export const thames: Picture = {
	label:
		"London an der Themse, von links: Buckingham Palace mit Fahne etwas abseits vom Fluss, der Uhrturm Big Ben, der Tower of London mit einem Raben. Die Abstände sind verkürzt.",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b9cfa9", "#a7bd92")}${at(560, 60, cloud(), 0.9)}${palace}
	${at(56, 298, tree("#6ba35c", 0.5))}${at(254, 300, tree("#5d9c4e", 0.56))}${at(200, 302, tree("#7cbb66", 0.42))}
	<g transform="translate(290 0)"><path d="M64 300V84H128V300Z" fill="#d9b36c"/><path d="M58 84H134V66H58Z" fill="#b98f48"/><path d="M66 66L96 6 126 66Z" fill="#5a6a72"/><circle cx="96" cy="112" r="24" fill="#fffdf6" stroke="#7a5a24" stroke-width="5"/><path d="M96 112V96M96 112L108 118" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M80 150V288M96 150V288M112 150V288" stroke="#b98f48" stroke-width="5"/><path d="M128 250H226V300H128Z" fill="#d9b36c"/><path d="M128 250V236L136 250 148 236 160 250 172 236 184 250 196 236 208 250 226 236V256H128Z" fill="#b98f48"/><path d="M140 264h12v24h-12ZM164 264h12v24h-12ZM188 264h12v24h-12Z" fill="#7a5a24"/></g>
	<g transform="translate(188 0)"><path d="M372 306V252H552V306Z" fill="#c9bfa8"/><path d="M372 252v-14h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v14h20V262H372Z" fill="#c9bfa8"/><path d="M414 306V160H510V306Z" fill="#e6dec9"/><path d="M406 160V130H430V160ZM494 160V130H518V160Z" fill="#e6dec9"/><path d="M402 132L418 104 434 132ZM490 132L506 104 522 132Z" fill="#6f8a8f"/><path d="M430 190h16v26h-16ZM478 190h16v26h-16ZM430 236h16v26h-16ZM478 236h16v26h-16Z" fill="#7a705c"/></g>${at(762, 302, crow(), 0.5)}
	<path d="M0 306Q100 294 200 306T400 306 600 306 800 306V400H0Z" fill="#5f9fc0"/><g class="drift" fill="none" stroke="#d5edf5" stroke-width="5" stroke-linecap="round"><path d="M50 330q22-9 44 0t44 0M390 336q22-9 44 0t44 0M640 368q22-9 44 0t44 0"/></g><g class="sway">${at(500, 380, boat)}</g>
	${sight("palace", "Buckingham Palace", 196, 36)}${sight("ben", "Big Ben", 510, 170)}${sight("tower", "Tower of London", 620, 70)}${sight("river", "River Thames", 220, 356)}`,
};

/* ---------- North America ---------- */
const LAND = {
	canada:
		"M307.7 172.0L309.6 185.0L323.5 202.5L325.3 205.4L344.0 209.2L362.8 212.2L386.6 214.7L410.4 215.9L434.3 215.8L457.2 214.4L460.3 216.5L473.1 218.3L485.0 219.1L490.3 215.8L510.2 225.9L517.1 229.3L523.8 233.6L528.0 251.4L526.7 259.9L537.3 255.7L546.5 248.4L544.7 243.9L556.2 234.7L562.9 225.0L578.4 219.6L581.3 210.0L580.7 204.2L583.3 197.2L590.0 197.9L600.2 211.8L604.0 207.5L610.4 202.0L607.4 216.5L614.3 217.8L626.7 195.8L626.4 184.3L622.6 193.4L606.9 195.7L599.4 185.1L599.3 178.1L584.1 186.5L577.5 202.9L585.8 178.1L592.1 169.2L613.1 158.9L623.8 140.2L616.2 127.3L594.7 123.9L579.2 111.7L561.1 96.6L560.6 109.4L547.4 113.2L540.1 99.7L524.4 94.3L508.7 98.5L515.0 116.3L524.3 133.5L521.2 157.2L525.8 182.1L512.0 173.4L506.7 156.9L484.1 155.1L462.6 150.4L452.4 137.5L453.4 120.6L463.8 100.5L474.5 90.7L475.2 76.6L486.4 67.0L483.3 54.4L471.9 59.6L467.0 67.5L456.3 58.8L446.0 46.9L441.0 57.1L445.0 68.3L426.3 72.8L404.3 71.0L382.5 67.5L371.6 57.6L357.3 51.8L346.6 45.6L327.3 46.3L308.4 36.4L292.1 72.2L280.6 97.3L287.8 109.6L298.2 109.6L302.3 121.0L309.5 143.8L307.2 151.3ZM625.4 174.9L621.8 150.5L625.0 140.5L631.0 150.7L647.7 152.7L655.4 166.7L643.1 171.4ZM551.6 80.2L543.3 70.3L548.4 49.7L524.8 43.7L494.8 29.9L479.6 27.2L458.8 35.8L473.6 52.5L494.0 47.5L512.8 55.7L518.6 72.3L508.3 84.7L531.8 88.5ZM378.2 54.6L389.1 64.9L410.8 64.5L423.0 57.9L414.4 40.0L400.4 39.3L379.6 36.8ZM356.8 35.7L362.3 43.6L381.5 34.0L365.2 24.8ZM424.2 38.8L435.8 47.1L436.4 33.5ZM441.1 41.0L455.4 31.4L444.4 31.6ZM305.0 186.1L316.0 193.3L321.8 209.5L311.8 200.4ZM292.5 154.7L297.8 156.5L295.5 170.7ZM454.1 22.9L479.5 16.0L452.8 13.9ZM406.7 26.7L386.1 21.8L404.7 18.3ZM476.3 82.2L497.6 91.5L486.9 99.4L475.2 95.0ZM480.3 9.1L505.7 -20.6L481.9 -18.9L450.1 -4.2L456.9 8.1ZM417.4 18.8L435.3 18.3L430.6 25.7Z",
	alaska:
		"M308.4 36.4L296.6 26.2L287.5 18.1L273.8 4.1L252.6 0.5L237.8 1.4L239.3 14.5L240.1 21.4L221.7 12.4L225.4 26.2L234.8 33.7L212.3 39.3L205.5 47.3L206.7 64.1L216.3 74.1L214.6 83.3L194.8 86.1L177.4 84.3L207.6 89.7L227.9 88.6L235.8 79.9L249.9 75.2L240.6 84.7L255.9 87.4L269.3 94.5L283.0 104.2L289.1 116.8L292.6 129.8L296.1 144.3L302.9 150.8L307.2 151.3L309.5 143.8L302.3 121.0L298.2 109.6L287.8 109.6L280.6 97.3L292.1 72.2L308.4 36.4ZM224.2 90.7L233.3 92.0L225.4 96.2Z",
	lower:
		"M325.3 205.4L344.0 209.2L362.8 212.2L386.6 214.7L410.4 215.9L434.3 215.8L457.2 214.4L460.3 216.5L473.1 218.3L485.0 219.1L490.3 215.8L510.2 225.9L517.1 229.3L523.8 233.6L528.0 251.4L526.7 259.9L537.3 255.7L546.5 248.4L544.7 243.9L556.2 234.7L562.9 225.0L578.4 219.6L581.3 210.0L580.7 204.2L583.3 197.2L590.0 197.9L600.2 211.8L587.6 230.7L589.4 238.5L595.2 241.4L578.1 257.0L579.6 264.9L574.5 274.9L575.6 287.9L581.9 299.9L572.1 313.6L557.1 334.0L557.4 345.9L573.1 369.8L573.9 383.9L563.1 380.3L552.8 363.0L542.0 353.5L532.8 357.0L516.2 356.1L508.7 366.8L494.8 366.4L475.3 367.8L458.6 382.3L459.6 396.9L444.2 387.7L430.4 368.8L419.3 374.3L408.3 368.8L397.9 352.9L387.1 353.9L369.2 354.2L347.2 341.5L332.2 340.1L326.2 327.2L313.8 320.8L307.9 297.0L303.4 280.5L302.9 270.6L307.0 251.9L315.0 227.5L316.5 209.0L324.8 211.8L325.3 205.4Z",
	mexico:
		"M459.6 396.9L444.2 387.7L430.4 368.8L419.3 374.3L408.3 368.8L397.9 352.9L387.1 353.9L369.2 354.2L347.2 341.5L332.2 340.1L336.5 358.1L343.6 378.6L357.0 398.0L370.5 418.3L363.5 394.8L354.1 374.5L346.2 349.3L358.2 367.2L375.7 395.8L398.8 419.8L402.5 438.7L435.0 460.3L473.7 472.2L488.6 467.2L505.3 477.0L521.5 480.6L534.3 462.5L535.9 428.5L513.6 426.9L505.4 448.3L479.5 450.4L459.6 430.3Z",
	hawaii:
		"M55.1 329.1L59.6 338.4L51.6 338.4L53.1 332.2ZM53.9 322.0L57.7 325.4L54.4 325.0ZM48.0 311.4L50.1 314.7L47.3 313.7ZM42.0 301.5L43.9 303.8L41.8 304.1Z",
	lakes:
		"M474.7 231.0L485.5 219.0L490.3 212.6L501.2 210.7L510.6 225.0L498.1 229.1L484.6 229.7ZM502.3 264.8L498.0 249.4L503.1 233.8L510.5 232.4L506.3 245.4L509.0 259.5ZM512.9 231.1L529.9 226.3L537.2 234.3L531.4 247.3L527.5 251.6L519.9 236.9ZM526.5 261.6L536.5 252.6L546.5 248.4L535.0 262.1ZM541.8 245.5L555.7 234.9L558.6 239.0L545.4 244.5ZM368.3 116.7L395.0 108.6L375.7 117.8ZM350.3 80.8L368.0 77.2L364.4 87.5ZM438.6 203.7L441.8 179.0L443.6 178.9L449.7 203.0Z",
} as const;
const CANADA = "#e9a9a0";
const USA = "#f3cf6b";
const ALASKA = "#a5d08a";
const HAWAII = "#c3a6de";
const continent = (lit: (id: string, colour: string) => string, stroke = 1.6): string =>
	`<g stroke="#fff" stroke-width="${stroke}" stroke-linejoin="round"><path d="${LAND.mexico}" fill="#d5cfbd"/>${lit("canada", CANADA)}${lit("lower", USA)}${lit("alaska", ALASKA)}</g><path d="${LAND.lakes}" fill="#8fcbe0"/>`;
const shape = (id: string, colour: string): string => `<path d="${LAND[id as keyof typeof LAND]}" fill="${colour}"/>`;
/** The four parts of the map that a child can tap. */
export const REGIONS = {
	alaska: [264, 45],
	canada: [392, 144],
	lower: [437, 292],
	hawaii: [50, 320],
} as const;
const seaPlain = '<path d="M0 0H800V400H0Z" fill="#8fcbe0"/>';
const hawaii = (colour: string): string =>
	`<path d="${LAND.hawaii}" fill="${colour}" stroke="${colour}" stroke-width="4"/>`;
const lady = `<path d="M-26 0V-20H26V0Z" fill="#b9ae98"/><path d="M-16-20C-20-60-14-84-10-96H12C16-80 20-54 17-20Z" fill="#6fb3a0"/><path d="M10-90L26-126" stroke="#6fb3a0" stroke-width="9" stroke-linecap="round"/><path d="M20-126H36L32-138H24Z" fill="#6b5b48"/><path d="M28-158q11 12 0 20-11-8 0-20Z" fill="#ffb52e"/><circle cy="-106" r="12" fill="#6fb3a0"/><path d="M-14-112L-20-124M-7-117L-10-131M0-118V-133M7-117L10-131M14-112L20-124" stroke="#4f9482" stroke-width="4" stroke-linecap="round"/>`;
const whiteHouse = `<path d="M-60 0V-52H60V0Z" fill="#fff" stroke="#c3cbd4" stroke-width="3"/><path d="M-28-52L0-74 28-52Z" fill="#fff" stroke="#c3cbd4" stroke-width="3"/><path d="M-22 0V-50M-8 0V-50M8 0V-50M22 0V-50" stroke="#c3cbd4" stroke-width="6"/><path d="M-50-40h12v16h-12ZM38-40h12v16H38Z" fill="#7a8794"/><path d="M0-74V-100" stroke="#6b5b48" stroke-width="3"/><path d="M0-100H26V-84H0Z" fill="#c9372c"/><path d="M0-96H26M0-90H26" stroke="#fff" stroke-width="2.600"/><path d="M0-100H11V-91H0Z" fill="#2b4f9e"/>`;
const parliament = `<path d="M-56 0V-40H56V0Z" fill="#c8b48e"/><path d="M-10-40V-92H10V-40Z" fill="#d8c69f"/><path d="M-13-92L0-122 13-92Z" fill="#5f8f7a"/><path d="M-62-40L-50-58H-22L-14-40ZM62-40L50-58H22L14-40Z" fill="#5f8f7a"/><circle cy="-78" r="7" fill="#fff"/><path d="M-46-28h10v18h-10ZM-28-28h10v18h-10ZM18-28h10v18H18ZM36-28h10v18H36Z" fill="#5d6673"/>`;
const pinned = (x: number, y: number, art: string): string => `<circle cx="${x}" cy="${y}" r="9" fill="${RED}" stroke="#fff" stroke-width="4"/>${at(x, y - 8, art)}`;
const east = `${seaPlain}<g transform="translate(-2097.8 -891.4) scale(4.5)">${continent(shape, 0.5)}</g>${pinned(446, 347, whiteHouse)}${pinned(500, 262, lady)}${pinned(409, 114, parliament)}`;
export const northAmerica: Picture = {
	label:
		"Landkarte von Nordamerika: Kanada, die 48 zusammenhängenden Staaten der USA, Alaska im Nordwesten und Hawaii im Pazifik werden beim Antippen farbig",
	art: `${when("!cities", `${seaPlain}${continent((id, colour) => `${shape(id, "#e6dfcb")}${when(id, shape(id, colour))}`)}${when("!hawaii", hawaii("#e6dfcb"))}${when("hawaii", hawaii(HAWAII))}<circle cx="50" cy="320" r="36" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 7"/>
	${when("alaska", label(110, 74, "Alaska", "#fffdf6", INK, 42), "drop-in")}${when("canada", label(400, 150, "Canada", "#fffdf6", INK, 42), "drop-in")}${when("lower", label(440, 290, "Lower 48", "#fffdf6", INK, 42), "drop-in")}${when("hawaii", label(120, 372, "Hawaii", "#fffdf6", INK, 42), "drop-in")}`)}
	${when("cities", `${east}${label(120, 214, "USA", USA, INK, 44)}${label(110, 36, "Canada", CANADA, INK, 44)}${label(220, 333, "Washington, D.C.", "#fffdf6", INK, 38)}${at(640, 232, `<rect x="-104" y="-46" width="208" height="92" rx="10" fill="#fffdf6" stroke="#c9b99a" stroke-width="4"/>${at(0, -20, text("New York", 38, INK))}${at(0, 22, text("City", 38, INK))}`)}${label(258, 104, "Ottawa", "#fffdf6", INK, 38)}`, "drop-in")}`,
};
export const eastCoast: Picture = {
	label:
		"Der Osten von Nordamerika vergrößert: das Parlament mit Uhrturm in Kanada, die Freiheitsstatue an der Küste, das Weiße Haus weiter südlich",
	art: `${east}${label(120, 214, "USA", USA, INK, 44)}${label(110, 36, "Canada", CANADA, INK, 44)}`,
};
/** Where the three buildings stand in the enlarged east. */
export const EAST_SPOTS = {
	washington: [446, 307],
	newyork: [500, 222],
	ottawa: [409, 74],
} as const;

/* ---------- a report on the radio ---------- */
export const onAir: Picture = {
	label:
		"Ein rotes Radio und eine große Gedankenblase: Erst stehen darin ein Fragezeichen, dann Haustiere, dann ein Kaninchen, das weiß wird und schließlich mit der fröhlichen Mia im Garten sitzt",
	art: `${indoor("#dfe9e2", "#b98a5e", "#8a6038")}${at(150, 392, table(270, "#c98a55", 116))}${at(150, 276, radio(true), 1.4)}${at(262, 210, waves())}
	${at(540, 190, thought(470, 330, -236, 40, `${when("0", text("?", 190, PURPLE))}${when("1", `${at(-130, 80, catSitting(), 0.9)}${at(-6, 84, dog(), 0.86)}<ellipse cx="128" cy="50" rx="66" ry="52" fill="#cfe2f2"/>${at(124, 80, bunny, 1.1)}${at(0, -112, text("pets", 60, INK))}`, "drop-in")}${when("2", `<g filter="none">${at(0, 90, `<g opacity=".999">${bunny.replace(/fill="[^"]*"/g, 'fill="#9aa2b1"').replace(/stroke="[^"]*"/g, 'stroke="#9aa2b1"')}</g>`, 2.6)}</g>`, "drop-in")}${when("3", `<ellipse cy="60" rx="180" ry="66" fill="#cfe2f2"/>${at(0, 90, bunny, 2.6)}`, "drop-in")}${when("4", `<path d="M-186 116Q-190 20-90 34 0 6 100 30 194 24 186 116Q100 136 0 132T-186 116Z" fill="#8fc476"/>${at(-130, 70, tree("#5d9c4e", 0.9))}${at(-20, 104, bunny, 1.7)}${at(116, 112, figure("mia", { mood: "sing", left: [-44, -84, -70, -72] }), 0.98)}`, "drop-in")}`))}`,
};

/* ---------- Mia's postcard ---------- */
export const LINES = {
	dear: [548, 72],
	place: [548, 136],
	weather: [548, 200],
	see: [548, 264],
	bye: [548, 336],
} as const;
const miniTower = `<path d="M-14 0V-120H14V0Z" fill="#d9b36c"/><path d="M-18-120L0-160 18-120Z" fill="#5a6a72"/><circle cy="-100" r="10" fill="#fffdf6" stroke="#7a5a24" stroke-width="3"/><path d="M0-100V-107M0-100L5-98" stroke="${INK}" stroke-width="2.600"/><path d="M14 0V-36H84V0Z" fill="#d9b36c"/><path d="M26-28h8v18h-8ZM44-28h8v18h-8ZM62-28h8v18h-8Z" fill="#7a5a24"/>`;
const ring = (id: keyof typeof LINES): string =>
	when(id, `<rect x="${LINES[id][0] - 224}" y="${LINES[id][1] - 32}" width="456" height="62" rx="12" fill="#ffe59a"/>`);
export const londonCard: Picture = {
	label:
		"Mias Postkarte aus London: links die Themse mit Uhrturm und Mia bei Sonne, rechts fünf Zeilen Text von der Anrede bis zum Gruß",
	art: `<rect width="800" height="400" fill="#c9a878"/><rect x="14" y="16" width="772" height="368" rx="10" fill="#fffdf6"/><path d="M26 28H306V372H26Z" fill="#a9d8ee"/>${sun(256, 80, 24)}${at(88, 262, miniTower, 1.16)}<path d="M26 256Q160 246 306 258V310H26Z" fill="#5f9fc0"/><g class="drift" fill="none" stroke="#d5edf5" stroke-width="4" stroke-linecap="round"><path d="M44 282q12-7 24 0t24 0M240 290q12-7 24 0t24 0"/></g><path d="M26 306H306V372H26Z" fill="#c9bfa8"/>${at(172, 366, figure("mia", { mood: "happy", left: [-46, -132, -62, -168] }), 0.92)}${at(264, 366, bunny, 0.7)}
	${ring("dear")}${ring("place")}${ring("weather")}${ring("see")}${ring("bye")}
	${line("Dear Sam,", 334, 86, PURPLE, 40)}${line("I am in London.", 334, 150, GREEN, 40)}${line("The weather is fine.", 334, 214, INK, 40)}${line("I can see the Thames.", 334, 278, BLUE, 40)}${line("See you soon, Mia", 334, 350, RED, 40)}`,
};
const lion = `<path d="M-86-6C-128-10-134-54-116-74" fill="none" stroke="#d99a3f" stroke-width="11" stroke-linecap="round"/><circle cx="-114" cy="-78" r="13" fill="#8a4b22"/><path d="M-92 0V-54Q-88-92-30-90H34V0H12V-34H-60V0Z" fill="#e6ac4f"/><path d="M-92-10h24V2h-24ZM10-10h26V2H10Z" fill="#d99a3f"/><g class="breathe"><path d="M46-164C88-172 112-138 104-108 108-74 76-52 46-56 14-52-10-78-4-108-12-140 12-170 46-164Z" fill="#9c5526"/><circle cx="52" cy="-108" r="36" fill="#f0bd66"/><circle cx="26" cy="-140" r="11" fill="#e6ac4f"/><circle cx="78" cy="-140" r="11" fill="#e6ac4f"/><circle cx="40" cy="-114" r="5" fill="#33303c"/><circle cx="66" cy="-114" r="5" fill="#33303c"/><path d="M45-102H61L53-92Z" fill="#7a3b22"/><path d="M53-92Q46-82 38-86M53-92Q60-82 68-86" fill="none" stroke="#7a3b22" stroke-width="4" stroke-linecap="round"/></g>`;
export const lionStory: Picture = {
	label:
		"Im Zoo: links ein großer Löwe auf einem Felsen, rechts Mia, die ganz still schaut; dazwischen ein Graben mit Wasser",
	art: `${outdoor("#bfe3f2", "#fbf5de", "#b9dba0", "#d9c08a")}${sun(90, 70, 24)}<path d="M20 392Q40 270 190 262 350 262 380 392Z" fill="#a99b86"/><path d="M400 400Q430 330 500 336 560 330 580 400Z" fill="#6fb1cf"/>${at(214, 274, lion, 1.5)}
	<path d="M590 300H800M590 340H800M612 288V400M672 288V400M732 288V400M790 288V400" stroke="#7a5a3a" stroke-width="9" stroke-linecap="round"/>${at(690, 396, figure("mia", { mood: "think", left: [-30, -108, -12, -146] }), 1.14)}${at(500, 60, `<rect x="-86" y="-30" width="172" height="62" rx="9" fill="#2f8f5b"/>${text("ZOO", 50, "#fff")}`)}`,
};
