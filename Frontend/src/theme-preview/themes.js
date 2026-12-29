export const SAMPLE = {
  collection: [
    { id: 's1', title: 'Frieren: Beyond Journey’s End', rating: 9.4, code: '01', tone: 'dusk' },
    { id: 's2', title: 'Vinland Saga', rating: 9.1, code: '02', tone: 'sea' },
    { id: 's3', title: 'Mob Psycho 100', rating: 8.8, code: '03', tone: 'violet' },
    { id: 's4', title: 'Spy × Family', rating: 8.5, code: '04', tone: 'amber' },
  ],
  featured: {
    title: 'Frieren: Beyond Journey’s End',
    rating: 9.4,
    tone: 'dusk',
    synopsis:
      'After the hero’s party defeats the Demon King, the elf mage Frieren sets out on a quiet journey to understand the fleeting lives of the people she once travelled beside.',
  },
};

export const THEMES = [
  {
    id: 'shonen',
    name: 'Shonen Print',
    concept: 'Weekly manga issue: newsprint, heavy ink rules, halftone dots and issue numbers. Built for scanning a collection like a stack of magazines.',
    fonts: 'Bebas Neue (display) · Space Grotesk (body) · IBM Plex Mono (stamps)',
    layout: 'Bold masthead with issue stamp, thick-bordered panel grid, numbered cards with offset ink shadows and a two-column detail spread.',
    signature: 'Ink Stamp — panels snap in with a crisp 6° settle and staggered halftone wipe.',
    motion: 'Crisp 180–260 ms stepped snaps, hard edges, low bounce.',
    contrast: {
      light: 'Ink/paper 17.3:1 · muted/paper 7.8:1 · button 5.5:1',
      dark: 'Ink/charcoal 17.0:1 · muted/charcoal 8.9:1 · button 6.2:1',
    },
    palette: [
      { name: 'Paper / Ink', light: 'oklch(0.97 0.012 85)', dark: 'oklch(0.17 0.012 60)' },
      { name: 'Surface', light: 'oklch(0.945 0.015 85)', dark: 'oklch(0.22 0.014 60)' },
      { name: 'Vermilion', light: 'oklch(0.54 0.21 28)', dark: 'oklch(0.68 0.19 32)' },
    ],
  },
  {
    id: 'transit',
    name: 'Neon Transit',
    concept: 'Late-night Shinkansen departure board: midnight indigo, electric cyan, station ticks and ticket-like tiles. Built for fast, precise status reading.',
    fonts: 'Space Grotesk (display & body) · JetBrains Mono (data & labels)',
    layout: 'Slim top status rail, station-sequence shelf with segmented rating meters, compact ticket cards and a split boarding-pass detail view.',
    signature: 'Light Trail — a cyan sweep crosses the rail while station ticks light up in sequence.',
    motion: 'Directional 220–380 ms slides with linear ease-out and restrained glow.',
    contrast: {
      light: 'Ink/porcelain 17.1:1 · muted/porcelain 7.2:1 · button 6.0:1',
      dark: 'Ink/midnight 16.1:1 · muted/midnight 9.7:1 · button 11.2:1',
    },
    palette: [
      { name: 'Porcelain / Midnight', light: 'oklch(0.97 0.008 250)', dark: 'oklch(0.20 0.035 265)' },
      { name: 'Surface', light: 'oklch(0.94 0.012 250)', dark: 'oklch(0.26 0.04 265)' },
      { name: 'Cyan / Magenta', light: 'oklch(0.48 0.085 220)', dark: 'oklch(0.82 0.12 205)' },
    ],
  },
  {
    id: 'fieldnotes',
    name: 'Field Notes',
    concept: 'Anime as a well-loved sketchbook: warm linen, forest-ink serif type, washi-tape tabs and soft watercolour washes. Built for lingering over a title.',
    fonts: 'Fraunces (display) · Plus Jakarta Sans (body) · IBM Plex Mono (labels)',
    layout: 'Airy handwritten header, offset postcard shelf with tape accents, generous white space and a scrapbook detail spread with rounded corners.',
    signature: 'Page Drift — cards float up on a soft spring with a slight rotation settle.',
    motion: 'Gentle 360–520 ms springy rise, low contrast, no hard snaps.',
    contrast: {
      light: 'Ink/linen 13.6:1 · muted/linen 6.0:1 · button 6.7:1',
      dark: 'Ink/moss 15.9:1 · muted/moss 9.2:1 · button 9.7:1',
    },
    palette: [
      { name: 'Linen / Moss', light: 'oklch(0.975 0.014 95)', dark: 'oklch(0.19 0.025 150)' },
      { name: 'Paper / Deep moss', light: 'oklch(0.99 0.008 95)', dark: 'oklch(0.25 0.03 150)' },
      { name: 'Forest sage', light: 'oklch(0.46 0.075 150)', dark: 'oklch(0.78 0.10 145)' },
    ],
  },
];
