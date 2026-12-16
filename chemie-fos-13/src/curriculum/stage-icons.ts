/** Clean 32×32 geometric inline SVG icons for each Lernbereich (stages 1–5). */
export const STAGE_ICONS = {
  arbeiten:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4h8M14 4v7l-7 13a2 2 0 0 0 1.8 3h14.4A2 2 0 0 0 25 24l-7-13V4"/><path d="M9.5 19h13"/></svg>',
  atombau:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(35 16 16)"/><ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-35 16 16)"/><circle cx="16" cy="16" r="2.6" fill="currentColor"/></svg>',
  analytik:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="13" y="3" width="6" height="17" rx="1"/><path d="M16 20v6M10 28h12M13 8h4M13 13h4"/></svg>',
  bindung:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="16" r="5"/><circle cx="23" cy="16" r="5"/><path d="M14 14h4M14 18h4"/></svg>',
  kohlenwasserstoffe:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="16,4 26,10 26,22 16,28 6,22 6,10"/><circle cx="16" cy="16" r="5.5"/></svg>',
  kinetik:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 26h24M6 26c2-12 7-18 20-19"/><circle cx="14" cy="14" r="2.2" fill="currentColor"/></svg>',
  gleichgewicht:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h22l-4-4M27 20H5l4 4"/></svg>',
  elektrochemie:
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="21" height="14" rx="2"/><path d="M25 13h3v6h-3M16 12l-4 5h4l-2 4"/></svg>',
} as const;
