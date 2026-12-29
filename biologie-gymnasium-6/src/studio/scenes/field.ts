import { esc } from "../../practice";
import { at, when } from "./picture";
import { ART } from "./specimens";

export interface Panel {
	art: string;
	label: string;
	caption: string;
	ask: string;
	text: string;
	detail: string;
}
export const xOf = (i: number) => 140 + 260 * i;
export const fields = (panels: Panel[]) => {
	// A lens opens a second drawing, e.g. a tadpole inside spawn or a root
	// emerging from a seed. Both drawings are available without animation.
	const art = panels
		.map(({ art, detail }, i) => {
			const bg = ["#cde9e2", "#ffebbc", "#dce7fa"][i];
			const looks = String(i + 1);
			if (!ART[art] || !ART[detail])
				throw new Error("Missing drawing: " + art + "/" + detail);
			return at(
				xOf(i),
				200,
				`<rect x="-123" y="-183" width="246" height="366" rx="28" fill="${bg}"/>
 <circle r="106" cy="-44" fill="#ffffff" opacity=".58"/>
 <ellipse cy="45" rx="68" ry="8" fill="#355256" opacity=".12"/>` +
					at(0, -46, ART[art], 2.08) +
					when("!" + looks, at(0, 115, ART.glass, 0.81)) +
					when(
						looks,
						`<path d="M-65 61Q-65 116-89 116M-82 104L-94 116-82 128" transform="translate(-124 0) scale(-1 1)" fill="none" stroke="#326050" stroke-width="7" stroke-linecap="round"/><circle cy="114" cx="30" r="63" stroke="#23614d" stroke-width="6" fill="#fffdf5"/>` +
							at(30, 114, ART[detail], 1.22),
					),
			);
		})
		.join("");
	return {
		label: esc(
			"Von links nach rechts: " + panels.map((p) => p.label).join(", "),
		),
		art: `<rect width="800" height="400" fill="#244e4c"/>${art}`,
	};
};
