/** Original overview artwork for the three scales used in the curriculum. */
export function heroPanorama() {
  return `<svg class="biology-panorama" viewBox="0 0 640 390" role="img" aria-labelledby="panorama-title">
    <title id="panorama-title">Drei Ebenen der Biologie: ein Seeufer, ein Blatt und ein DNA-Doppelstrang</title>
    <defs>
      <linearGradient id="lake-water" x2="0" y2="1">
        <stop stop-color="#65b7b4"/><stop offset="1" stop-color="#285572"/>
      </linearGradient>
      <linearGradient id="leaf" x2="1" y2="1">
        <stop stop-color="#e4ed8a"/><stop offset="1" stop-color="#78b56a"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="632" height="382" rx="32" fill="#163a45"/>
    <path d="M4 227Q85 198 139 224T275 221T412 224T636 209V352Q636 386 603 386H37Q4 386 4 352Z" fill="url(#lake-water)"/>
    <path d="M4 245Q67 225 126 237L209 293L172 386H37Q4 386 4 352Z" fill="#719966"/>
    <path d="M4 282Q88 270 146 293L191 321L166 386H37Q4 386 4 352Z" fill="#476e55"/>
    <path d="M230 265q90 -13 177 -3m-137 25q70 -12 165 -7m-123 33q95 -10 180 -7m-253 34q91 7 162 0" fill="none" stroke="#a1d6cb" stroke-width="3" opacity=".6" stroke-linecap="round"/>
    <g fill="none" stroke="#e0e696" stroke-width="7" stroke-linecap="round">
      <path d="M69 282q-6 -54 -26 -81m41 82q3 -67 24 -104m-17 102q19 -51 53 -66m-83 68q-19 -37 -39 -40"/>
    </g>
    <g transform="translate(201 49)">
      <path d="M5 145Q20 9 154 2q20 107 -77 148q-33 11 -72 -5Z" fill="url(#leaf)"/>
      <path d="M-16 165Q38 105 130 25M27 120L23 77m26 20 61 5M63 84l6-44m18 24 39-2" stroke="#2d6c55" stroke-width="5" stroke-linecap="round" fill="none"/>
      <text x="77" y="178" text-anchor="middle">Blatt</text>
    </g>
    <g transform="translate(465 27)" fill="none" stroke-linecap="round">
      <path d="M0 10C117 69 -26 99 74 157S101 226 3 265" stroke="#e7b6dc" stroke-width="8"/>
      <path d="M92 10C-25 69 118 99 18 157S-9 226 89 265" stroke="#a4dace" stroke-width="8"/>
      <path d="M18 21h56m-31 16h6M30 98h31m-45 19h58m-55 33h55m-50 67h45m-46 36h48" stroke="#f6e8ac" stroke-width="4" opacity=".8"/>
      <text x="46" y="311" text-anchor="middle">DNA</text>
    </g>
    <text x="55" y="340">Seeufer</text>
  </svg>`;
}
