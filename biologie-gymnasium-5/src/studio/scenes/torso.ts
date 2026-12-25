// The see-through body that several lessons share; its origin lies in the chest.
import { at } from "./picture";
import { indoor } from "./props";

export const room = indoor("#f6e6df", "#c5a79b", "#a98678");
export const SKIN = "#edbd9a";
export const skin = `<path d="M-84-88C-116-82-122-40-126 20L-138 170H-108L-96 20ZM84-88C116-82 122-40 126 20L138 170H108L96 20Z" fill="${SKIN}" opacity=".8"/><path d="M-18-128V-108C-24-96-60-98-84-88-102-80-100-56-96-30L-80 40C-76 80-86 120-92 190H92C86 120 76 80 80 40L96-30C100-56 102-80 84-88 60-98 24-96 18-108V-128Z" fill="#f6d5bc"/><ellipse cy="-168" rx="41" ry="50" fill="#f6d5bc"/><path d="M-41-170c-9-4-12 16-2 22M41-170c9-4 12 16 2 22" fill="#f6d5bc"/>`;
export const brain = `<path d="M-28-184C-32-210-8-216 0-208 8-216 32-210 28-184 30-168 12-162 0-168-12-162-30-168-28-184Z" fill="#e7a0b2" stroke="#b9607a" stroke-width="3"/><path d="M0-208V-170M-20-194q8 4 14-2M-22-180q8 6 16 0M20-194q-8 4-14-2M22-180q-8 6-16 0" stroke="#b9607a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
export const airway = `<path d="M0-150V-60" stroke="#7fb6cf" stroke-width="13" stroke-linecap="round"/><path d="M-6-112H6M-6-102H6M-6-92H6M-6-82H6M-6-72H6" stroke="#fff" stroke-width="3"/><path d="M0-62L-26-42M0-62L26-42" stroke="#7fb6cf" stroke-width="9" stroke-linecap="round"/>`;
export const lungArt = `<path d="M-14-60C-34-94-64-70-72-12-74 14-44 14-14 0Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="3"/><path d="M14-60C34-94 64-70 72-12 74 14 50 14 34 4 24-10 14-20 14-32Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="3"/>`;
export const twigs = `<path d="M-26-42C-36-34-42-22-46-8M-32-34C-42-36-50-32-56-24M-26-40C-28-26-28-14-28-4M26-42C36-34 42-22 46-8M32-34C42-36 50-32 56-24" fill="none" stroke="#7fb6cf" stroke-width="5" stroke-linecap="round"/>`;
export const lungs = `${lungArt}${airway}${twigs}`;
export const heartOrgan = (s = 1): string =>
	`<g transform="scale(${s})"><path d="M-12-44C-12-62-24-64-26-74M8-46C6-66 18-70 30-66M22-40C30-54 40-54 46-50" fill="none" stroke="#b8433c" stroke-width="13" stroke-linecap="round"/><path d="M-40-20C-42-50-6-54 2-38 14-54 46-46 44-14 42 20 14 44-8 54-28 38-40 10-40-20Z" fill="#d0504a"/><path d="M2-36C-6-10 0 18-8 50" fill="none" stroke="#9c302c" stroke-width="5"/><path d="M-28-22C-30-34-20-42-12-40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>`;
export const heart = at(6, -14, heartOrgan(0.46));
export const vessels = `<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M4-34C2-66 2-120-8-150M10 10C12 60 12 90 14 120L40 188M4-40C40-80 86-84 100-20L116 130" stroke="#d0504a"/><path d="M-4-34C-6-66-10-110-18-140M-2 10C-6 60-6 90-14 120L-40 188M-4-40C-40-80-86-84-100-20L-116 130" stroke="#5b7fc4"/></g>${heart}`;
export const gullet = '<path d="M0-140V20" stroke="#d98a6a" stroke-width="9" stroke-linecap="round"/><path d="M-12-142Q0-132 12-142" stroke="#b8433c" stroke-width="6" fill="none" stroke-linecap="round"/>';
export const stomach = '<path d="M-4 16C2 8 8 14 14 20 26 4 56 14 54 40 52 66 18 72-8 60-14 54-10 46-4 48 10 50 12 40 4 32-2 28-6 24-4 16Z" fill="#e79a7c" stroke="#b8603e" stroke-width="3"/>';
export const smallGut = '<path d="M-22 84H20Q30 84 30 92T20 100H-20Q-30 100-30 108T-20 116H20Q28 116 28 124T18 131H-14" fill="none" stroke="#b8603e" stroke-width="14" stroke-linecap="round"/><path d="M-22 84H20Q30 84 30 92T20 100H-20Q-30 100-30 108T-20 116H20Q28 116 28 124T18 131H-14" fill="none" stroke="#f0b295" stroke-width="9" stroke-linecap="round"/>';
export const largeGut = '<path d="M-44 132V84Q-44 70-30 70H32Q48 70 48 84V130Q48 146 28 146 6 146 4 166" fill="none" stroke="#8f5a43" stroke-width="18" stroke-linecap="round"/><path d="M-44 132V84Q-44 70-30 70H32Q48 70 48 84V130Q48 146 28 146 6 146 4 166" fill="none" stroke="#c98a6c" stroke-width="12" stroke-linecap="round" stroke-dasharray="11 5"/>';
export const gut = `${gullet}${largeGut}${smallGut}${stomach}`;
export const armLine = (d: string, w = 32): string =>
	`<path d="${d}" fill="none" stroke="${SKIN}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** An open hand at the end of such an arm, fingers to the right. */
export const palm = (x: number, y: number, turn = 0): string =>
	at(x, y, `<path d="M-6 0L14-2M12-8L36-12M14-2L40-2M12 5L36 8" stroke="${SKIN}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M0-8L10-24" stroke="${SKIN}" stroke-width="10" stroke-linecap="round"/><circle cx="4" r="16" fill="${SKIN}"/>`, 1, turn);
