// LB 1 (Lebensraum Erde): Europe & Türkiye, Tourism, Central & South America,
// and Natural Hazards (Passau & Peru). Offline Natural Earth 1:110m outlines.
import maps from "../../figures/maps.json";
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { cloud, outdoor, sun, text, tree } from "./props";

const person = (who: Who, x: number, y: number, scale = 1, pose?: Pose): string =>
	at(x, y, figure(who, pose), scale);

/* ---------- 1.1 Vom Atlantik zum Bosporus ---------- */
export const europeRoute: Picture = {
	label: "Europakarte mit Portugal am Atlantik, Deutschland zwischen Nordsee, Ostsee und Alpen sowie der Türkei am Bosporus",
	art: `<rect width="800" height="400" fill="#b7daf0"/>
	<g transform="translate(76 6) scale(0.90)">
		<path d="${maps.europa.land}" fill="#efe3c6" stroke="#b9a882" stroke-width="1.4"/>
		<path d="${maps.europa.PRT}" fill="#2f5fa8" opacity=".32" stroke="#2f5fa8" stroke-width="1.5"/>
		<path d="${maps.europa.DEU}" fill="#2c7040" opacity=".32" stroke="#2c7040" stroke-width="1.5"/>
		<path d="${maps.europa.TUR}" fill="#b8332a" opacity=".32" stroke="#b8332a" stroke-width="1.5"/>
		${when("prt", `<path d="${maps.europa.PRT}" fill="#2f5fa8" stroke="#fffdf6" stroke-width="2.5"/>`)}
		${when("deu", `<path d="${maps.europa.DEU}" fill="#2c7040" stroke="#fffdf6" stroke-width="2.5"/>`)}
		${when("tur", `<path d="${maps.europa.TUR}" fill="#b8332a" stroke="#fffdf6" stroke-width="2.5"/>`)}
		<path d="M93 328Q220 206 345 140T586 290" fill="none" stroke="#8a5200" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
		<circle cx="93" cy="328" r="9" fill="#2f5fa8" stroke="#fff" stroke-width="3"/>
		<circle cx="345" cy="140" r="9" fill="#2c7040" stroke="#fff" stroke-width="3"/>
		<circle cx="586" cy="290" r="9" fill="#b8332a" stroke="#fff" stroke-width="3"/>
	</g>
	${at(742, 46, `<rect x="-32" y="-26" width="64" height="52" rx="10" fill="#fffdf6" stroke="#cfc3a8" stroke-width="3"/>${text("N ↑", 36, INK)}`)}
	${when("0", label(380, 356, "Von West nach Ost", "#fffdf6", INK, 38))}
	${when("prt", `<path d="M159 330L159 304" stroke="${INK}" stroke-width="3.5"/>${label(164, 356, "Portugal · Atlantik", "#fffdf6", BLUE, 36)}`)}
	${when("deu", `<path d="M386 70L386 130" stroke="${INK}" stroke-width="3.5"/>${label(386, 44, "Deutschland", "#fffdf6", GREEN, 36)}`)}
	${when("tur", `<path d="M626 330L603 268" stroke="${INK}" stroke-width="3.5"/>${label(626, 356, "Türkei · Bosporus", "#fffdf6", RED, 36)}`)}`,
};

const ferry = (x: number, y: number, hull: string): string =>
	at(
		x,
		y,
		`<path d="M-76 0H76L60 28H-60Z" fill="${hull}"/><rect x="-48" y="-26" width="96" height="26" rx="4" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/><rect x="-34" y="-18" width="22" height="12" fill="#8fc7e4"/><rect x="12" y="-18" width="22" height="12" fill="#8fc7e4"/><rect x="-12" y="-44" width="20" height="18" fill="${RED}"/>`,
	);

export const ferriesCompare: Picture = {
	label: "Links eine Fähre auf der breiten Tejomündung bei Lissabon, rechts eine Fähre auf dem Bosporus zwischen Europa und Asien in Istanbul",
	art: `<path d="M0 0H396V400H0Z" fill="#cfe6f4"/><path d="M404 0H800V400H404Z" fill="#d9eaf4"/>
	<path d="M0 246H396V400H0Z" fill="#4f9fd0"/><path d="M404 246H800V400H404Z" fill="#3a86b8"/>
	<path d="M0 246H134V186H0Z" fill="#e6cfa0"/><path d="M22 186V146H64V186ZM72 186V154H116V186Z" fill="#f5e6cc"/><path d="M18 146L43 130 68 146ZM68 154L94 138 120 154Z" fill="#c85a3a"/>
	<path d="M404 246H510V182H404ZM690 246H800V182H690Z" fill="#e6cfa0"/><path d="M424 182V146H478V182Z" fill="#f5e6cc"/><path d="M712 182V146H768V182Z" fill="#f5e6cc"/><path d="M740 146A22 20 0 0 1 784 146Z" fill="#b89f78"/>
	${ferry(236, 286, "#2f5fa8")}${ferry(600, 286, "#b8332a")}
	${label(198, 44, "Lissabon · Tejo", "#fffdf6", BLUE, 36)}${label(602, 44, "Istanbul · Bosporus", "#fffdf6", RED, 36)}
	${label(504, 356, "Europa", "#fffdf6", INK, 36)}${label(714, 356, "Asien", "#fffdf6", BROWN, 36)}`,
};

/* ---------- 1.2 Tourismus: Alpen und Mittelmeer ---------- */
export const tourismCompare: Picture = {
	label: "Links ein Skidorf in den Alpen mit Lift, Piste und Straße, rechts ein Badeort am Mittelmeer mit Hotel, Pool und Strand",
	art: `<path d="M0 0H396V400H0Z" fill="#b8dcf0"/><path d="M404 0H800V400H404Z" fill="#a8d8f2"/>${sun(736, 48, 22)}
	<path d="M0 240L110 92 220 210 310 118 396 240V400H0Z" fill="#dce7ee"/><path d="M110 92L166 240H264L110 92Z" fill="#fffdf6"/>
	<path d="M48 254L340 132" stroke="#4a5568" stroke-width="5"/><rect x="172" y="180" width="38" height="28" rx="6" fill="#c23a2b"/><path d="M191 180V192" stroke="#4a5568" stroke-width="4"/>
	<path d="M0 318H396V400H0Z" fill="#8abf68"/><path d="M0 356H396V390H0Z" fill="#707882"/>
	<path d="M404 260H800V400H404Z" fill="#f0d79c"/><path d="M404 334H800V400H404Z" fill="#3f8fce"/>
	<rect x="444" y="146" width="136" height="122" rx="6" fill="#fffdf6" stroke="#c9b48a" stroke-width="4"/><rect x="462" y="168" width="24" height="22" fill="#8fc7e4"/><rect x="500" y="168" width="24" height="22" fill="#8fc7e4"/><rect x="538" y="168" width="24" height="22" fill="#8fc7e4"/>
	<rect x="614" y="218" width="134" height="44" rx="12" fill="#4aa4dc" stroke="#fffdf6" stroke-width="4"/>
	${when("0", `${label(194, 44, "Alpen · Winter", "#fffdf6", BLUE, 36)}${label(606, 44, "Küste · Sommer", "#fffdf6", BROWN, 36)}`)}
	${when("1", `${at(60, 294, tree("#5a7a42", 0.55))}<rect x="256" y="264" width="36" height="26" rx="5" fill="#5b6472"/><path d="M292 276L348 256M292 282L348 282" stroke="#fffdf6" stroke-width="5" stroke-dasharray="6 6"/>${at(682, 166, '<path d="M0-28Q-22 10 0 24Q22 10 0-28Z" fill="#2f6db5"/>')}${label(400, 44, "Ökologisch: Wald & Wasser", "#fffdf6", GREEN, 36)}`)}
	${when("2", `${person("host", 514, 344, 0.72)}${at(220, 326, '<circle r="24" fill="#e0a92e" stroke="#9a6c14" stroke-width="4"/>')}${at(220, 328, text("€", 36, "#5c3d00"))}${at(640, 326, '<circle r="24" fill="#e0a92e" stroke="#9a6c14" stroke-width="4"/>')}${at(640, 328, text("€", 36, "#5c3d00"))}${label(400, 44, "Ökonomisch: Jobs & Umsatz", "#fffdf6", BROWN, 36)}`)}
	${when("3", `<rect x="44" y="346" width="76" height="30" rx="8" fill="#c23a2b"/><rect x="140" y="346" width="76" height="30" rx="8" fill="#2f5fa8"/><rect x="236" y="346" width="76" height="30" rx="8" fill="#8a5a2b"/>${person("neighbor", 620, 348, 0.74, { mood: "worried" })}${label(400, 44, "Sozial: Stau & Wohnraum", "#fffdf6", RED, 36)}`)}
	${when("4", `<rect x="94" y="330" width="168" height="48" rx="10" fill="#2c7040"/><rect x="112" y="340" width="32" height="18" fill="#dceef8"/><rect x="154" y="340" width="32" height="18" fill="#dceef8"/><rect x="196" y="340" width="46" height="18" fill="#dceef8"/><circle cx="132" cy="382" r="11" fill="#2a2430"/><circle cx="226" cy="382" r="11" fill="#2a2430"/>${person("samira", 326, 386, 0.68)}${label(400, 44, "Idee: Shuttlebus abwägen", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- 1.3 Mittel- und Südamerika & Kolonialisierung ---------- */
export const americasMap: Picture = {
	label: "Karte von Mittel- und Südamerika mit schmaler Landbrücke bei Panama, Anden am Pazifik und Amazonas bis zum Atlantik",
	art: `<rect width="800" height="400" fill="#b7daf0"/>
	<g transform="translate(176 4) scale(0.64)">
		<path d="${maps.amerika.land}" fill="#efe3c6" stroke="#b9a882" stroke-width="1.6"/>
		<path d="M204 79L212 82 231 83 244 94 252 113 261 120 271 129 288 124 302 131" fill="none" stroke="#8a5200" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
		<path d="M332 135L312 175 300 214 317 250 348 283 370 318 375 366 360 425 348 486 341 546 365 586" fill="none" stroke="#b8332a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
		<path d="M346 295L345 273 337 248 334 224 347 217 360 222 389 219 415 213 446 215 475 206 503 193" fill="none" stroke="#2f5fa8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
		${when("bruecke", '<path d="M204 79L212 82 231 83 244 94 252 113 261 120 271 129 288 124 302 131" fill="none" stroke="#8a5200" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>')}
		${when("anden", '<path d="M332 135L312 175 300 214 317 250 348 283 370 318 375 366 360 425 348 486 341 546 365 586" fill="none" stroke="#b8332a" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>')}
		${when("amazonas", '<path d="M346 295L345 273 337 248 334 224 347 217 360 222 389 219 415 213 446 215 475 206 503 193" fill="none" stroke="#2f5fa8" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>')}
	</g>
	${at(742, 46, `<rect x="-32" y="-26" width="64" height="52" rx="10" fill="#fffdf6" stroke="#cfc3a8" stroke-width="3"/>${text("N ↑", 36, INK)}`)}
	${when("0", `${label(144, 210, "Pazifik", "#fffdf6", BLUE, 36)}${label(664, 286, "Atlantik", "#fffdf6", BLUE, 36)}`)}
	${when("bruecke", `<path d="M236 66L336 66" stroke="${INK}" stroke-width="3.5"/>${label(138, 66, "Landbrücke", "#fffdf6", BROWN, 36)}`)}
	${when("anden", `<path d="M240 284L384 224" stroke="${INK}" stroke-width="3.5"/>${label(146, 294, "Anden · Pazifik", "#fffdf6", RED, 36)}`)}
	${when("amazonas", `<path d="M556 170L478 142" stroke="${INK}" stroke-width="3.5"/>${label(650, 174, "Amazonas", "#fffdf6", BLUE, 36)}`)}`,
};

export const colonialViews: Picture = {
	label: "Links ein spanisches Schiff mit Silberbarren und Kreuz, rechts Anden-Terrassen mit Kartoffeln und ein Bewohner der Anden",
	art: `<path d="M0 0H396V400H0Z" fill="#cfe4f4"/><path d="M0 280H396V400H0Z" fill="#3f8fce"/>
	<path d="M90 296H296L266 340H120Z" fill="#8a522a"/><path d="M194 296V134" stroke="#5c3318" stroke-width="8"/>
	<path d="M190 144H276L260 250H190Z" fill="#fffdf6" stroke="#c9b48a" stroke-width="4"/><path d="M230 166V228M204 196H256" stroke="#b8332a" stroke-width="10"/>
	<rect x="40" y="250" width="52" height="26" rx="4" fill="#c9ced6" stroke="#6c7584" stroke-width="3"/>
	<path d="M404 0H800V400H404Z" fill="#d8ecd8"/><path d="M404 340L520 140 660 240 740 154 800 260V400H404Z" fill="#8d7858"/>
	<path d="M430 330H640M460 284H618M488 238H592" stroke="#5a944a" stroke-width="12" stroke-linecap="round"/>
	${person("inka", 696, 386, 0.98)}
	${label(198, 44, "Ziele Spaniens", "#fffdf6", RED, 38)}${label(602, 44, "Menschen vor Ort", "#fffdf6", GREEN, 38)}`,
};

/* ---------- 1.4 Naturgefahren: Passau und Peru ---------- */
export const hazardScene: Picture = {
	label: "Vergleich von Hochwasser in Passau und Erdbeben an der Plattengrenze in Peru mit jeweils passenden Schutzmaßnahmen",
	art: `${when("0", `<rect width="800" height="400" fill="#d4e8c4"/><path d="M0 130Q240 150 400 206T800 218V270Q560 260 400 248T0 184Z" fill="#3f8fce"/><path d="M0 320Q200 286 400 232" fill="none" stroke="#2f6db5" stroke-width="46"/><path d="M290 0Q340 110 400 206" fill="none" stroke="#5aa9d6" stroke-width="24"/><path d="M430 226L520 186 600 218V244H430Z" fill="#e6cfa0" stroke="#8a7254" stroke-width="4"/>${label(400, 44, "Passau: drei Flüsse", "#fffdf6", BLUE, 38)}${label(116, 114, "Donau", "#fffdf6", BLUE, 36)}${label(116, 344, "Inn", "#fffdf6", BLUE, 36)}${label(392, 114, "Ilz", "#fffdf6", BLUE, 36)}`)}
	${when("1", `${outdoor("#8eaec4", "#c9d9e4", "#7da064", "#5c7a48")}${at(240, 88, cloud("#6e7e8f"), 1.3)}${at(540, 92, cloud("#6e7e8f"), 1.3)}<g stroke="#2f6db5" stroke-width="6" stroke-linecap="round"><path d="M180 144l-14 44M236 144l-14 44M292 144l-14 44M490 144l-14 44M546 144l-14 44M602 144l-14 44"/></g><path d="M0 300H800V400H0Z" fill="#3f8fce"/><path d="M40 344q32-14 64 0t64 0 64 0M480 352q32-14 64 0t64 0 64 0" stroke="#cdeaf8" stroke-width="6" fill="none"/>${label(400, 44, "Dauerregen → Hochwasser", "#fffdf6", RED, 38)}`)}
	${when("2", `<path d="M0 0H396V400H0Z" fill="#d4ebcf"/><path d="M404 0H800V400H404Z" fill="#e6dfd2"/><path d="M0 280H396V400H0Z" fill="#4f9fd0"/><path d="M0 240H396V284H0Z" fill="#7fb35f"/><path d="M404 300H800V400H404Z" fill="#3f8fce"/><rect x="470" y="216" width="12" height="106" fill="#6b7682"/><rect x="520" y="164" width="190" height="140" rx="6" fill="#fffdf6" stroke="#8a7254" stroke-width="4"/><path d="M506 164L615 110 724 164Z" fill="#c2523a"/>${label(196, 44, "Freie Aue: Platz", "#fffdf6", GREEN, 36)}${label(604, 44, "Schutzwand", "#fffdf6", BLUE, 36)}`)}
	${when("3", `<rect width="800" height="400" fill="#cfe6f4"/><path d="M0 200H380V400H0Z" fill="#3f8fce"/><path d="M0 276H360L520 398H0Z" fill="#6b7c92"/><path d="M356 266L450 156 544 196 636 130 800 220V400H520Z" fill="#b48a5c"/><path d="M230 326H350L420 364" fill="none" stroke="#ffd24a" stroke-width="10" stroke-linecap="round"/><path d="M384 226L410 198L394 238L422 222" fill="none" stroke="#b8332a" stroke-width="8" stroke-linecap="round"/>${label(400, 44, "Peru: Erdplatten stoßen", "#fffdf6", RED, 38)}${label(150, 354, "Nazca-Platte", "#fffdf6", BLUE, 36)}${label(646, 354, "Südamerika", "#fffdf6", BROWN, 36)}`)}
	${when("4", `${outdoor("#b8dcf0", "#f3efe0", "#b89f78", "#9a7e54")}<rect x="112" y="150" width="210" height="176" rx="8" fill="#fffdf6" stroke="#2c7040" stroke-width="6"/><path d="M120 158L314 318M314 158L120 318" stroke="#2c7040" stroke-width="7" opacity=".7"/><path d="M510 160L790 326H510Z" fill="#8f7454"/><circle cx="630" cy="284" r="18" fill="#6e5a44"/><circle cx="672" cy="304" r="14" fill="#6e5a44"/><circle cx="586" cy="306" r="16" fill="#6e5a44"/>${label(218, 44, "Stabil gebaut", "#fffdf6", GREEN, 36)}${label(630, 44, "Steilhang: Rutsch", "#fffdf6", RED, 36)}`)}`,
};
