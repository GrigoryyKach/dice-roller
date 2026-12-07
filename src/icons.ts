// Line icons from Lucide (https://lucide.dev, ISC, see third_party/LUCIDE-LICENSE.txt), lucide-static 1.88.0.
// Original 24x24 elements, unchanged, stroke = currentColor. The comment after each entry is the Lucide name.
import type { DieType } from './rules/types';

const wrap = (d: string, extra = '') =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;

export const icons = {
  gear: wrap('<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />'),  // settings
  minimize: wrap('<path d="M5 12h14" />'),  // minus
  maximize: wrap('<rect width="18" height="18" x="3" y="3" rx="2" />'),  // square
  close: wrap('<path d="M18 6 6 18" /><path d="m6 6 12 12" />'),  // x
  panel: wrap('<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 3v18" />'),  // panel-right
  minus: wrap('<path d="M5 12h14" />'),  // minus
  plus: wrap('<path d="M5 12h14" /><path d="M12 5v14" />'),  // plus
  trash: wrap('<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />'),  // trash-2
  copy: wrap('<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />'),  // copy
  again: wrap('<path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" />'),  // repeat
  refresh: wrap('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" />'),  // refresh-cw
  reset: wrap('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />'),  // rotate-ccw
  play: wrap('<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />'),  // play
  edit: wrap('<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" />'),  // pencil
  check: wrap('<path d="M20 6 9 17l-5-5" />'),  // check
  download: wrap('<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />'),  // download
  external: wrap('<path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />'),  // external-link
  dice: wrap('<rect width="12" height="12" x="2" y="10" rx="2" ry="2" /><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" /><path d="M6 18h.01" /><path d="M10 14h.01" /><path d="M15 6h.01" /><path d="M18 9h.01" />'),  // dices
};

/** Small outline of each die for the dice tray. */
export const dieIcons: Record<DieType, string> = {
  d4: wrap('<path d="M12 3.5L21 19.5H3z"/><path d="M12 3.5v16M3 19.5l9-5 9 5" opacity=".55"/>'),
  d6: wrap('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9" opacity=".55"/>'),
  d8: wrap('<path d="M12 2.5l8 9.5-8 9.5-8-9.5z"/><path d="M4 12h16M12 2.5v19" opacity=".55"/>'),
  d10: wrap('<path d="M12 2.5l8.5 8L12 21.5l-8.5-11z"/><path d="M3.5 10.5L12 14l8.5-3.5M12 14v7.5M12 2.5v11.5" opacity=".55"/>'),
  d12: wrap('<path d="M12 3l8.5 6.2-3.2 10H6.7l-3.2-10z"/><path d="M12 8l4.3 3.1-1.6 5H9.3l-1.6-5z" opacity=".55"/>'),
  d20: wrap('<path d="M12 2.5l8.5 5v9l-8.5 5-8.5-5v-9z"/><path d="M12 7.5l4.7 8.2H7.3z" opacity=".55"/>'),
  d100: wrap('<path d="M9 3l6.5 5-2.5 8H5L2.5 8z"/><path d="M17 8.5l4.5 4-2 6.5h-6" opacity=".55"/>'),
};

/** Mark in the title bar: the d20 outline of the app icon, flat, one colour (no tile, no gradient). */
export const logo = `<svg viewBox="0 0 256 256" width="20" height="20" fill="none" stroke="currentColor" stroke-linejoin="round"><path d="M128 28l86 49v102l-86 49-86-49V77z" stroke-width="14"/><path d="M128 78l46 80H82z" stroke-width="12"/></svg>`;
