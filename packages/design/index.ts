/** Original CleanCall symbols. Icons supplement, never replace, labels. */
export const colours = { navy: '#0E3B66', teal: '#00C2C2', sky: '#29A3E3', white: '#FFFFFF', aqua: '#00C2C2', mist: '#F4F9FC', slate: '#526879' } as const;
/** Vector adaptation of the owner's pin/drop/sparkle reference, 1 January 2027. */
export const brandLayers = [
  { d: 'M12 23C8 19.7 3 15.2 3 9.5a9 9 0 0 1 18 0C21 15.2 16 19.7 12 23Z', fill: colours.teal, stroke: 'none', strokeWidth: 0 },
  { d: 'M12 .5a9 9 0 0 1 9 9c0 3-1.2 5.3-2.6 7.3-5.4 1.2-10.3-1.7-11-5.6C7 7.6 13.5 6.7 12 .5Z', fill: colours.sky, stroke: 'none', strokeWidth: 0 },
  { d: 'M12 1C11 4.7 6.9 7.5 6.9 10.7a5.1 5.1 0 0 0 10.2 0C17.1 7.5 13 4.7 12 1Z', fill: 'none', stroke: colours.white, strokeWidth: 1.35 },
  { d: 'M12 7.1c.4 2.3 1 2.9 3 3.3-2 .4-2.6 1-3 3.3-.4-2.3-1-2.9-3-3.3 2-.4 2.6-1 3-3.3Z', fill: colours.white, stroke: 'none', strokeWidth: 0 }
] as const;
export const iconPaths = {
  brand: 'M16 6a8 8 0 1 0 1 11 M18 2l1.2 3.8L23 7l-3.8 1.2L18 12l-1.2-3.8L13 7l3.8-1.2Z M9 11l.8 2.2L12 14l-2.2.8L9 17l-.8-2.2L6 14l2.2-.8Z',
  sparkle: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z M20 2v4 M18 4h4',
  home: 'M3 11 12 3l9 8 M5 10v11h14V10 M9 21v-7h6v7 M17 3v4',
  spray: 'M6 3h9v3H6Z M10 6v4 M7 10h6l3 5v6H4v-6Z M15 4h3l2 2 M17 10h1 M20 9h1 M20 12h1 M7 15h6',
  office: 'M4 21V3h12v18 M16 10h4v11 M2 21h20 M8 7h1 M12 7h1 M8 11h1 M12 11h1 M8 15h1 M12 15h1 M8 21v-3h4v3',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15 M16 16l5 5',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 11v6 M12 7v.1',
  arrowLeft: 'M20 12H4 M10 6l-6 6 6 6',
  arrow: 'M4 12h16 M14 6l6 6-6 6',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v14H3V7a2 2 0 0 1 2-2 M7 3v4 M17 3v4 M3 11h18 M7 15h3 M14 15h3',
  profile: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
  review: 'M9 4H5v18h14V4h-4 M9 2h6v4H9Z M8 11h8 M8 15h8 M8 19h5',
  payments: 'M3 5h18v14H3Z M3 10h18 M7 15h4',
  settings: 'M4 6h16 M4 12h16 M4 18h16 M8 3v6 M16 9v6 M10 15v6',
  overview: 'M3 3h7v7H3Z M14 3h7v7h-7Z M3 14h7v7H3Z M14 14h7v7h-7Z'
} as const;
export type IconName = keyof typeof iconPaths;
