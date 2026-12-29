import { at, motif } from "./art";
import { figure } from "./people";

/** The scene described in the optional picture-writing model. */
export function market() {
	const cone = (flavour: string) =>
		at(
			27,
			-130,
			`<path fill="#d89748" d="M-12 0H12L0 33Z"/><circle fill="${flavour}" r="13"/>`,
		);
	const children = (["zoe", "kit"] as const)
		.map((who, i) =>
			at(
				55 + i * 68,
				237,
				figure(who, {
					right: [46, -72, 27, -105],
					holds: cone(i ? "#fff0c1" : "#ff8e9b"),
				}),
				0.64,
			),
		)
		.join("");
	const fruit = [0, 1, 2, 3]
		.map((i) => at(213 + i * 25, 288, motif("apple"), 0.33))
		.join("");
	const houses = [35, 108, 181, 429, 502, 575]
		.map((x, i) => at(x, 104, motif("house"), i % 2 ? 0.91 : 0.77))
		.join("");
	return `<svg class="scene" viewBox="0 0 640 360" role="img" aria-label="Sonniger Marktplatz vor Häusern und Kirche. Links essen zwei Kinder Eis. In der Mitte jagt ein Hund eine Taube. Rechts sitzt ein älterer Mann auf einer Bank. Vorn kauft eine Frau Äpfel am Obststand.">
 <rect width="640" height="360" fill="#94d6ef"/>${at(63, 38, motif("sun"), 0.68)}
 <path fill="#76bd85" d="M0 128Q206 38 390 99T640 89V201H0Z"/>
 ${houses}${at(253, 112, motif("tree"), 1.25)}${at(395, 115, motif("tree"), 1.1)}
 <g stroke="#343957" stroke-width="3"><path fill="#f3d9ac" d="M282 143V96L308 77H350L377 96V143Z"/><path fill="#bd5153" d="M275 98L298 73H360L384 98Z"/><path fill="#ffefca" d="M313 143V54H347V143Z"/><path fill="#3c6484" d="M307 54L330 8L353 54Z"/><path fill="#764453" d="M319 143V123A11 11 0 0 1 341 123V143Z"/><circle cx="330" cy="72" r="11" fill="white"/><path d="M330 63V72H337" fill="none"/></g>
 <path d="M0 144H640V360H0Z" fill="#f7cf9f"/>
 <path fill="#deab7f" d="M8 239q78-18 159 0q-78 20-159 0M427 252q93-20 204 0q-117 21-204 0M211 208q58-18 166 0q-69 14-166 0"/>
 ${children}
 <g stroke="#653d38" stroke-width="7" stroke-linecap="round"><path fill="#ac6236" d="M478 182H613V217H478Z"/><path d="M484 217V250M607 217V250"/></g>
 ${at(545, 259, figure("kit", { seated: true }).replaceAll("#583730", "#e9e3db").replaceAll("#c84c36", "#44679b"), 0.72)}
 <g fill="#b86d46" stroke="#573d40" stroke-width="5" stroke-linecap="round"><path d="M261 185L239 200M281 186L304 199M251 179Q222 175 232 158" fill="none"/><ellipse cx="273" cy="178" rx="26" ry="13"/></g>
 ${at(301, 164, motif("dog"), 0.57)}
 <path fill="#536981" d="M349 177L329 162L351 162Q336 136 346 134L369 158L375 155Q381 185 349 177"/><circle fill="#42516c" cx="373" cy="155" r="10"/><circle cx="375" cy="152" r="2" fill="white"/><path fill="#bc501e" d="M382 153L391 157L382 159Z"/>
 <path fill="#90512c" d="M184 247H194V305H184ZM369 247H379V305H369Z"/>
 <path fill="#cf4a4b" d="M170 256L201 222H367L394 256Z"/><path fill="#fff5c3" d="M204 256L226 222H252L241 256ZM268 256L272 222H298L304 256ZM330 256L319 222H346L368 256Z"/>
 ${at(435, 350, figure("zoe", { left: [-46, -103, -82, -82] }), 0.81)}
 ${fruit}${at(377, 280, motif("apple"), 0.32)}
 <g fill="#ffdf41" stroke="#a16b20" stroke-width="3"><path d="M310 267Q328 288 352 266Q344 301 310 267Z"/><path d="M306 278Q325 300 354 280Q340 319 306 278Z"/></g>
 <path fill="#309489" stroke="#285465" stroke-width="4" d="M171 301H395V351H171Z"/><path fill="#ffe2a0" d="M172 315H394V322H172Z"/>
 </svg>`;
}
