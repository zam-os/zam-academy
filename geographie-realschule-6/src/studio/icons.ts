// 25 unique pure-vector SVG icons (viewBox="-54 -54 108 108", zero <text>)
// for all 25 Grade 6 European Geography passport stamps and map stops.

export const ICONS: Record<string, string> = {
	// LB 1: Europa
	"europa-natur":
		'<circle r="34" fill="#e6f2fa" stroke="#1f5f96" stroke-width="5"/><path d="M0-30L8-4 0 4-8-4Z" fill="#c23a2b"/><path d="M0 30L8 4 0-4-8 4Z" fill="#1f5f96"/><path d="M-30 0L-4-8 4 0-4 8Z" fill="#89a8c4"/><path d="M30 0L4-8-4 0 4 8Z" fill="#89a8c4"/><circle r="5" fill="#fffdf6" stroke="#1f5f96" stroke-width="3"/>',
	"europa-staaten":
		'<rect x="-34" y="-24" width="68" height="48" rx="7" fill="#1f5f96" stroke="#143d63" stroke-width="3"/><g fill="#f7c948"><circle cx="0" cy="-14" r="3"/><circle cx="10" cy="-10" r="3"/><circle cx="14" cy="0" r="3"/><circle cx="10" cy="10" r="3"/><circle cx="0" cy="14" r="3"/><circle cx="-10" cy="10" r="3"/><circle cx="-14" cy="0" r="3"/><circle cx="-10" cy="-10" r="3"/></g>',
	"europa-alltag":
		'<circle r="32" fill="#f7d560" stroke="#9e6d12" stroke-width="4"/><circle r="22" fill="#dce4ec" stroke="#9e6d12" stroke-width="2.5"/><path d="M12-10A14 14 0 1 0 12 10M-16-4H6M-16 4H4" fill="none" stroke="#1f5f96" stroke-width="4.5" stroke-linecap="round"/>',
	"europa-laenderprojekt":
		'<rect x="-32" y="-24" width="64" height="50" rx="6" fill="#d9a45b" stroke="#8a5a1c" stroke-width="4"/><path d="M-32-12H-6L0-24H32V-12H-32Z" fill="#ecc47e"/><rect x="-20" y="-4" width="40" height="22" rx="3" fill="#fffdf6"/><path d="M-14 4H14M-14 11H6" stroke="#1f5f96" stroke-width="3.5" stroke-linecap="round"/>',

	// LB 2: Wetter & Klima
	"wetter-messen":
		'<path d="M-18-30H18L14 28H-14Z" fill="#e6f4fb" stroke="#12707a" stroke-width="4" stroke-linejoin="round"/><path d="M-15 2H15L14 28H-14Z" fill="#4aa3d6"/><path d="M-6-16H6M-6-4H6M-6 8H6M-6 20H6" stroke="#12707a" stroke-width="3" stroke-linecap="round"/>',
	"wetter-vorhersage":
		'<circle r="32" fill="#17384d" stroke="#12707a" stroke-width="4"/><circle r="22" fill="none" stroke="#53c2cc" stroke-width="2.5"/><circle r="11" fill="none" stroke="#53c2cc" stroke-width="2.5"/><path d="M0 0L22-18" stroke="#ffe07a" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="10" r="5" fill="#53c2cc"/><circle cx="-12" cy="-8" r="4" fill="#ffe07a"/>',
	klimadiagramm:
		'<rect x="-34" y="-28" width="68" height="56" rx="7" fill="#fffdf6" stroke="#12707a" stroke-width="4"/><path d="M-24 20V-18M-24 20H26" stroke="#222b3a" stroke-width="3.5" stroke-linecap="round"/><rect x="-17" y="4" width="9" height="15" fill="#4aa3d6"/><rect x="-4" y="-4" width="9" height="23" fill="#4aa3d6"/><rect x="9" y="8" width="9" height="11" fill="#4aa3d6"/><path d="M-18 6Q0-20 20-2" fill="none" stroke="#c23a2b" stroke-width="4.5" stroke-linecap="round"/>',
	klimaraeume:
		'<path d="M0 32C-4 14 0-6 0-22" stroke="#6d4726" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M0-28C22-22 26 2 0 18C-26 2-22-22 0-28Z" fill="#2e7d45" stroke="#1d542d" stroke-width="3.5"/><path d="M0-22V14M0-8L12-14M0 0L-12-6M0 8L10 2" stroke="#a8e0b0" stroke-width="2.5" stroke-linecap="round"/>',
	hochwasser:
		'<path d="M-36 10Q-18-4 0 10T36 10V30H-36Z" fill="#4aa3d6"/><path d="M-36 22Q-18 12 0 22T36 22" fill="none" stroke="#fffdf6" stroke-width="3.5" stroke-linecap="round"/><path d="M-28 8C-24-12-6-16 8-6" fill="#6ab56e" stroke="#2c7040" stroke-width="3"/><circle cx="-12" cy="-16" r="10" fill="#4a9a52"/>',

	// LB 3: Landwirtschaft & Nahrungsmittel
	"landwirtschaft-standort":
		'<path d="M0 32V-28" stroke="#9e6d12" stroke-width="4.5" stroke-linecap="round"/><g fill="#f0c044" stroke="#9e6d12" stroke-width="2"><ellipse cx="-10" cy="-18" rx="9" ry="5" transform="rotate(-35 -10 -18)"/><ellipse cx="10" cy="-18" rx="9" ry="5" transform="rotate(35 10 -18)"/><ellipse cx="-11" cy="-4" rx="10" ry="5.5" transform="rotate(-35 -11 -4)"/><ellipse cx="11" cy="-4" rx="10" ry="5.5" transform="rotate(35 11 -4)"/><ellipse cx="-10" cy="10" rx="9" ry="5" transform="rotate(-35 -10 10)"/><ellipse cx="10" cy="10" rx="9" ry="5" transform="rotate(35 10 10)"/></g>',
	"boden-wasser":
		'<path d="M-34 4L28-14L34 10L-28 28Z" fill="#8f5d32" stroke="#5c391c" stroke-width="4" stroke-linejoin="round"/><path d="M-30 2L26-14" stroke="#3f964e" stroke-width="7" stroke-linecap="round"/><path d="M-12-30C-12-22-18-18-18-14A6 6 0 0 0-6-14C-6-18-12-22-12-30Z" fill="#3a8fd0"/>',
	lebensmittel:
		'<path d="M-30-4H30L24 26H-24Z" fill="#d99a54" stroke="#8a5620" stroke-width="4" stroke-linejoin="round"/><path d="M-18-4C-18-24 18-24 18-4" fill="none" stroke="#8a5620" stroke-width="5" stroke-linecap="round"/><circle cx="-10" cy="-8" r="9" fill="#d94632"/><circle cx="10" cy="-10" r="8" fill="#5da844"/>',
	"meer-fisch":
		'<path d="M-30 0C-12-22 14-20 26-4L38-16V16L26 4C14 20-12 22-30 0Z" fill="#3a89c4" stroke="#1b4d78" stroke-width="4" stroke-linejoin="round"/><circle cx="-14" cy="-4" r="3.5" fill="#fffdf6"/><path d="M-24 24L24-24M-6 28L30-8" stroke="#c9b48a" stroke-width="2.5" stroke-dasharray="5 5"/>',

	// LB 4: Verkehr & Industrie
	verkehrswege:
		'<path d="M-36 10H36L28 26H-28Z" fill="#2c4e70" stroke="#1a324a" stroke-width="3.5" stroke-linejoin="round"/><rect x="-24" y="-8" width="16" height="16" fill="#d94b34" stroke="#8c2918" stroke-width="2.5"/><rect x="-6" y="-8" width="16" height="16" fill="#f0b63a" stroke="#9e6d12" stroke-width="2.5"/><rect x="12" y="-14" width="12" height="22" fill="#e8eef4" stroke="#5c6c7c" stroke-width="2.5"/>',
	brenner:
		'<path d="M-36 28L-4-28L36 28Z" fill="#828e9c" stroke="#4f5a66" stroke-width="3.5" stroke-linejoin="round"/><path d="M-16 28V8A16 16 0 0 1 16 8V28Z" fill="#263140"/><path d="M-8 28L-4 10M8 28L4 10M-10 22H10M-8 15H8" stroke="#f0c044" stroke-width="3" stroke-linecap="round"/>',
	"verkehr-zaehlen":
		'<rect x="-28" y="-26" width="56" height="58" rx="7" fill="#fffdf6" stroke="#8a5a2b" stroke-width="4"/><rect x="-12" y="-34" width="24" height="12" rx="4" fill="#6b7a8a"/><rect x="-18" y="4" width="10" height="20" fill="#c23a2b"/><rect x="-5" y="-6" width="10" height="30" fill="#2f6db5"/><rect x="8" y="12" width="10" height="12" fill="#2c7d42"/>',
	industrie:
		'<circle r="22" fill="#cfd8e3" stroke="#47586b" stroke-width="5"/><circle r="9" fill="#fffdf6" stroke="#47586b" stroke-width="4"/><g fill="#47586b"><rect x="-5" y="-33" width="10" height="11" rx="2"/><rect x="-5" y="22" width="10" height="11" rx="2"/><rect x="-33" y="-5" width="11" height="10" rx="2"/><rect x="22" y="-5" width="11" height="10" rx="2"/><rect x="-5" y="-33" width="10" height="11" rx="2" transform="rotate(45)"/><rect x="-5" y="22" width="10" height="11" rx="2" transform="rotate(45)"/><rect x="-5" y="-33" width="10" height="11" rx="2" transform="rotate(-45)"/><rect x="-5" y="22" width="10" height="11" rx="2" transform="rotate(-45)"/></g>',

	// LB 5: Energie
	energiequellen:
		'<path d="M-3 34L-1-6H1L3 34Z" fill="#6b7a8a"/><path d="M0-6L-5-34 5-34Z" fill="#eef5fa" stroke="#1f5f96" stroke-width="2.5"/><path d="M0-6L-5-34 5-34Z" fill="#eef5fa" stroke="#1f5f96" stroke-width="2.5" transform="rotate(120 0 -6)"/><path d="M0-6L-5-34 5-34Z" fill="#eef5fa" stroke="#1f5f96" stroke-width="2.5" transform="rotate(240 0 -6)"/><circle cy="-6" r="5" fill="#1f5f96"/>',
	nordlink:
		'<path d="M-34 12Q-17-2 0 12T34 12" fill="none" stroke="#3a89c4" stroke-width="5" stroke-linecap="round"/><path d="M-32-10C-12-26 12 6 32-10" fill="none" stroke="#f0a824" stroke-width="7" stroke-linecap="round"/><circle cx="-32" cy="-10" r="6" fill="#1f5f96"/><circle cx="32" cy="-10" r="6" fill="#2c7d42"/>',
	"energie-vor-ort":
		'<path d="M-18-8A18 18 0 1 1 18-8C18 4 10 8 10 16H-10C-10 8-18 4-18-8Z" fill="#ffe07a" stroke="#9e6d12" stroke-width="4" stroke-linejoin="round"/><rect x="-9" y="16" width="18" height="12" rx="3" fill="#b8c4d0" stroke="#5a6875" stroke-width="3"/><path d="M-4 6L2-6H-4L4-16" fill="none" stroke="#c23a2b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',

	// LB 6: Tourismus
	tourismusraeume:
		'<path d="M-36-22L36-10" stroke="#3a4a5c" stroke-width="4" stroke-linecap="round"/><path d="M0-16V-2" stroke="#3a4a5c" stroke-width="4"/><rect x="-20" y="-2" width="40" height="28" rx="7" fill="#c23a2b" stroke="#7d2016" stroke-width="3.5"/><rect x="-13" y="4" width="11" height="11" rx="2" fill="#e6f4fb"/><rect x="2" y="4" width="11" height="11" rx="2" fill="#e6f4fb"/>',
	"tourismus-folgen":
		'<g stroke="#2a7ec4" stroke-width="4.5" stroke-linecap="round"><path d="M0-30V30M-26-15L26 15M-26 15L26-15"/><path d="M-7-23L0-17 7-23M-7 23L0 17 7 23M-22-6L-15-9-19-16M22 6L15 9 19 16"/></g><circle r="6" fill="#d9eefc" stroke="#2a7ec4" stroke-width="3"/>',
	reiseplanung:
		'<path d="M-34-16H34V-4A6 6 0 0 0 34 8V20H-34V8A6 6 0 0 0-34-4Z" fill="#fce8b2" stroke="#8c5a17" stroke-width="4" stroke-linejoin="round"/><path d="M6-16V20" stroke="#8c5a17" stroke-width="3" stroke-dasharray="5 5"/><path d="M-24-4H-2M-24 6H-6" stroke="#1f5f96" stroke-width="4" stroke-linecap="round"/>',

	// LB 7: Aktuelle geographische Fragestellung
	"aktuelles-quellen":
		'<circle cx="-6" cy="-6" r="22" fill="#e6f4fb" stroke="#4a4b9c" stroke-width="5"/><path d="M10 10L28 28" stroke="#4a4b9c" stroke-width="8" stroke-linecap="round"/><path d="M-16-6C-10-14 0-12 4-4S-4 8-12 4Z" fill="#6ab56e"/>',
	"aktuelles-urteil":
		'<path d="M0-26V28M-20 28H20M-26-14H26" stroke="#4a4b9c" stroke-width="5" stroke-linecap="round"/><path d="M-26-14L-34 4H-18ZM26-14L18 4H34Z" fill="#f0c044" stroke="#8a5200" stroke-width="3" stroke-linejoin="round"/>',
};
