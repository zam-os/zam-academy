// The sentence train. The engine pulls to the left, so the first wagon is the
// beginning of the sentence. Wagons are page elements: they stay readable on
// a phone, wrap onto a second track and can be dragged or moved by key.
import { esc } from "../../practice";
import type { Signal } from "../engine";
import type { Role } from "../types";

export const engineSvg = `<svg class="engine" viewBox="0 0 130 104" aria-hidden="true"><g class="smoke" fill="#fff"><circle cx="34" cy="18" r="8"/><circle cx="46" cy="10" r="10"/><circle cx="62" cy="14" r="7"/></g><path d="M26 34h16v20H26Z" fill="#33415c"/><path d="M22 28h24v9H22Z" fill="#4c5a78"/><rect x="10" y="50" width="78" height="32" rx="12" fill="#d2423a"/><path d="M74 26h44v56H74Z" fill="#b5322c"/><path d="M68 18h56v11H68Z" fill="#33415c"/><rect x="84" y="36" width="24" height="20" rx="3" fill="#bfe1e8"/><path d="M58 50v32" stroke="#f0c64a" stroke-width="5"/><circle cx="13" cy="62" r="6" fill="#ffe28a"/><path d="M0 94L12 78h10v16Z" fill="#33415c"/><g class="wheels" fill="#2b2f3f" stroke="#f0c64a" stroke-width="4"><circle cx="34" cy="88" r="12"/><circle cx="66" cy="88" r="12"/><circle cx="102" cy="88" r="12"/></g></svg>`;

const wheels = '<span class="wagon-wheels" aria-hidden="true"><i></i><i></i></span>';

export function wagonHtml(options: {
	id: string;
	role: Role;
	text: string;
	first: boolean;
	selected: boolean;
}): string {
	return `<button type="button" class="wagon" data-role="${options.role}" data-wagon="${options.id}" data-move="${options.id}" aria-pressed="${options.selected}"><span class="wagon-body">${esc(options.text)}</span>${wheels}</button>`;
}

export function signalSvg(signal: Signal): string {
	const on = (light: string) => (light === (signal === "go" ? "go" : signal === "odd" || signal === "question" ? "wait" : "stop") ? "on" : "");
	return `<svg class="signal" viewBox="0 0 60 130" aria-hidden="true"><path d="M30 78V128" stroke="#5b6478" stroke-width="8"/><rect x="8" y="2" width="44" height="86" rx="16" fill="#2b2f3f"/><circle class="lamp stop ${on("stop")}" cx="30" cy="20" r="11"/><circle class="lamp wait ${on("wait")}" cx="30" cy="45" r="11"/><circle class="lamp go ${on("go")}" cx="30" cy="70" r="11"/></svg>`;
}
export { wheels };
