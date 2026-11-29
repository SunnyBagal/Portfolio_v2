// The music for Trajectory, Portfolio, Education and Stories: one piece per section and one
// per disc, 23 in all. No two share a genre, an instrument or a drum, so nothing in
// these sections can be mistaken for anything else in them. How to read the patterns is at
// the top of ui/synth.ts.

import type { Piece } from './ui/synth';

const major = [0, 2, 4, 5, 7, 9, 11];
const minor = [0, 2, 3, 5, 7, 8, 10];
const dorian = [0, 2, 3, 5, 7, 9, 10];
const mixolydian = [0, 2, 4, 5, 7, 9, 10];
const phrygian = [0, 1, 3, 5, 7, 8, 10];
const lydian = [0, 2, 4, 6, 7, 9, 11];
const harmonic = [0, 2, 3, 5, 7, 8, 11];
const doubleHarmonic = [0, 1, 4, 5, 7, 8, 11];
const pentatonic = [0, 2, 4, 7, 9];
const wholeTone = [0, 2, 4, 6, 8, 10];
const inSen = [0, 1, 5, 7, 10];
const pelog = [0, 1, 3, 7, 8];

/** Background pieces, by section id. */
export const sectionPieces = {
  // The deck before anything is on it: a tight funk break and a wah clavinet.
  trajectory: {
    title: 'Side A Warm-Up',
    style: 'Funk break',
    bpm: 104,
    steps: 4,
    bar: 16,
    scale: dorian,
    root: 40,
    swing: 0.12,
    gain: 0.46,
    parts: [
      { v: 'funkKick', p: 'X..x..x...x.....|X..x......x..x..' },
      { v: 'funkSnare', p: '....X..o.o..X..o|....X..o.o..X.oo' },
      { v: 'funkHat', p: 'x.x.xxx.x.x.x.xx' },
      { v: 'scratch', p: '................|............x.x.', on: '0011' },
      { v: 'slap', oct: -1, p: '0! . . 0 . 7 . . 6 . 4 . . 3 . 4 | 0! . . 0 . 7 . . . . 2 . 3 . 6 .' },
      { v: 'clav', p: '. . 7+9 . 7 . . 9! . 7+11 . . 7 . 6 . | . . 7+9 . 7 . 10! . . 9 . 7 . 6 . 4', filter: ['bandpass', 1300, 2.4], sweep: [1.73, 800], gain: 2, on: '0111' },
    ],
  },
  // Brick wall at night: icy square-wave grime at 140.
  portfolio: {
    title: 'Brick by Brick',
    style: 'Grime',
    bpm: 140,
    steps: 4,
    bar: 16,
    scale: phrygian,
    root: 42,
    room: 0.9,
    gain: 0.84,
    parts: [
      { v: 'grimeKick', p: 'X.....x...x.....|X.....x......x..' },
      { v: 'grimeClap', p: '........X.......', room: 0.25 },
      { v: 'tick', p: '..x...x...x...xx|..x...x.xxx...x.' },
      { v: 'grimeBass', oct: -1, gain: 0.6, p: '0! _ _ . . . 0 _ 1 _ . . . . 0 . | 0! _ _ . . . -2 _ _ . . 1 _ . 0 .' },
      { v: 'icy', oct: 1, p: '0 . . 0 . . 1! . . . 0 . 4 . . . | 0 . . 0 . . 5! . . . 4 . 1 . . .', room: 0.5, gain: 1.5, on: '0111' },
      { v: 'icy', oct: 2, p: '. . 4 . . . . . 5 . . . 4 . 5 .', room: 0.7, gain: 1.2, pan: 0.4 },
    ],
  },
  // A crate nobody has opened for years: dub reggae, one drop, everything in echo.
  education: {
    title: 'Diggin’ in the Crates',
    style: 'Dub reggae',
    bpm: 72,
    steps: 4,
    bar: 16,
    scale: minor,
    root: 45,
    prog: [0, 0, 3, 0],
    swing: 0.2,
    room: 1.6,
    echo: [0.75, 0.6],
    gain: 0.50,
    parts: [
      { v: 'oneDrop', p: '........X.......' },
      { v: 'rimshot', p: '........x.......|........x.....x.', echo: 0.35 },
      { v: 'sub', oct: -1, follow: true, p: '0! _ . 0 . . 2 _ . . 4 _ 2 . 0 . | . . . 0 _ . 2 _ 4 _ . . 3 . 2 .' },
      { v: 'skank', oct: 1, follow: true, p: '. . . . 0+2+4 . . . . . . . 0+2+4 . . .', echo: 0.5 },
      { v: 'bubble', follow: true, p: '. . 0+2+4 . . . 0+2+4 . . . 0+2+4 . . . 0+2+4 .', gain: 0.8 },
      { v: 'siren', oct: 2, p: '4 _ _ _ . . . . . . . . . . . .', echo: 0.9, room: 0.4, on: '00010000' },
    ],
  },
  // Someone telling you a story: a wound-up music box, alone, in three.
  stories: {
    title: 'Liner Notes',
    style: 'Music box',
    bpm: 92,
    steps: 2,
    bar: 6,
    scale: major,
    root: 63,
    prog: [0, 5, 3, 4],
    room: 1.2,
    gain: 1.30,
    parts: [
      { v: 'musicbox', oct: 1, p: '4 . 7 . 6 . | 4 . . . 2 . | 5 . 4 . 3 . | 4 . . . . . | 4 . 7 . 8 . | 9 . 7 . 5 . | 3 . 4 . 1 . | 0 . . . . .', room: 0.3 },
      { v: 'musicbox', follow: true, p: '0 . 2 4 2 .', gain: 0.5, room: 0.3 },
      { v: 'winder', p: 'oooooo', gain: 0.35 },
    ],
  },
} satisfies Record<string, Piece>;

/** Trajectory: the six tracks on the turntable, by side. */
export const trackPieces = {
  // Leading a team: a drumline and a brass section, in step.
  A1: {
    title: 'Technical Head',
    style: 'Marching band',
    bpm: 116,
    steps: 4,
    bar: 16,
    scale: major,
    root: 46,
    prog: [0, 3, 4, 0],
    room: 1,
    gain: 0.62,
    parts: [
      { v: 'marchBass', p: 'X.......X.......|X.......X...x...' },
      { v: 'fieldSnare', p: 'X.ooX.ooX.ooXooo|X.ooXoooX.xxXxxx' },
      { v: 'crash', p: 'X...............|................|................|................', gain: 0.8 },
      { v: 'tuba', oct: -1, follow: true, p: '0! _ . . . . . . 4 _ . . . . . .', room: 0.2 },
      { v: 'brass', oct: 1, p: '0+2+4! _ _ . 0+2+4 . 0+2+4 . 2+4+7! _ _ _ . . 2 . | 3+5+7! _ _ . 3+5 . 5+7 . 5+7+10! _ _ _ . . . . | 4+6+8! _ _ . 4 . 6 . 8+11! _ _ _ 6+8 _ 4+6 _ | 2+4+7! _ _ _ _ _ . . 4 . 4 . 7! _ _ .', room: 0.3 },
    ],
  },
  // A whiteboard is pixels: a quick, bright chiptune.
  A2: {
    title: 'Line by Line',
    style: 'Chiptune',
    bpm: 164,
    steps: 4,
    bar: 16,
    scale: major,
    root: 52,
    prog: [0, 4, 5, 3],
    gain: 0.72,
    parts: [
      { v: 'nesKick', p: 'X.......x.......' },
      { v: 'nesNoise', p: '....x..o....x.oo' },
      { v: 'nes', oct: -1, follow: true, p: '0 . 0 . 7 . 0 . 0 . 0 . 7 . 4 .' },
      { v: 'pulse', oct: 1, follow: true, p: '0 2 4 7 0 2 4 7 0 2 4 7 4 2 4 7', gate: 0.6, gain: 0.55, crush: 8, pan: -0.4 },
      { v: 'pulse', oct: 2, p: '4 _ . 7 _ . 6 _ 4 _ . . 2 . 4 . | 1 _ . 4 _ . 6 _ 8 _ . . 6 . 4 . | 5 _ . 7 _ . 9 _ 7 _ . . 5 . 4 . | 3 _ . 5 _ . 4 _ 2 _ 1 _ 2 . . .', pan: 0.3, on: '00001111' },
    ],
  },
  // Memory and retrieval: voices in a stone room, no beat at all.
  B1: {
    title: 'Back of My Mind',
    style: 'A cappella choir',
    bpm: 54,
    steps: 1,
    bar: 4,
    scale: lydian,
    root: 49,
    room: 4.5,
    gain: 1.33,
    parts: [
      { v: 'choir', p: '0+4+9 _ _ _ | 1+5+8 _ _ _ | -2+2+7 _ _ _ | -3+4+8 _ _ _', room: 0.6, roll: 0.09 },
      { v: 'choir', oct: -1, p: '0 _ _ _ _ _ _ _ | -2 _ _ _ -3 _ _ _', room: 0.5 },
      { v: 'choir', oct: 1, p: '. . . . . . 4 _ | 6 _ _ _ . . 5 _ | 3 _ 4 _ _ _ . .', gain: 0.6, room: 0.9 },
    ],
  },
  // A hound on a trail: bluegrass banjo, going like the clappers.
  B2: {
    title: 'On the Scent',
    style: 'Bluegrass',
    bpm: 126,
    steps: 4,
    bar: 16,
    scale: mixolydian,
    root: 55,
    prog: [0, 0, 3, 0, 0, 0, 4, 0],
    gain: 0.51,
    parts: [
      { v: 'doublebass', oct: -2, follow: true, p: '0! . . . . . . . 4 . . . . . . .' },
      { v: 'chop', p: '....x.......x...' },
      { v: 'banjo', follow: true, p: '0 2 7 4 2 7 0 4 2 7 4 0 2 4 7 4 | 0 2b 2 4 7 4 2 0 4 7 4 2 0 -1 0 2', pan: -0.15 },
      { v: 'banjo', oct: 1, follow: true, p: '4 . . 5 . 4 . . 2 . . 0 . . . . | 2 . . 2b 0 . . . -1 . 0 . . . . .', gain: 0.8, pan: 0.3, on: '00001111' },
    ],
  },
  // Compression artifacts: glitch in five, over a scale with no home note.
  B3: {
    title: 'Lossy',
    style: 'Glitch',
    bpm: 88,
    steps: 4,
    bar: 20,
    scale: wholeTone,
    root: 48,
    room: 2.2,
    echo: [0.375, 0.45],
    gain: 2.43,
    parts: [
      { v: 'thud', p: 'X.........x.....x...|X......x............', crush: 12, gain: 0.55 },
      { v: 'glitch', p: 'x.x...x.xxx...x.....xx.', pan: -0.6, chance: 0.75, echo: 0.2 },
      { v: 'glitch', p: '...x.....x.xx', pan: 0.6, chance: 0.6, gain: 0.7 },
      { v: 'static', p: '.....x.......x..o.....x', chance: 0.8, pan: 0.2, gain: 0.35 },
      { v: 'blip', oct: 2, p: '0 . . 3 . . 5 . 1 . . . 4 . . 2 .', chance: 0.7, crush: 10, echo: 0.5, room: 0.3 },
      { v: 'blip', oct: 1, p: '2 . . . . 0 . . . . 4 . .', chance: 0.6, room: 0.5, pan: -0.4 },
    ],
  },
  // The application sprint: drum and bass, with the inbox pinging over it.
  B4: {
    title: 'Inbox Zero',
    style: 'Drum and bass',
    bpm: 174,
    steps: 4,
    bar: 16,
    scale: minor,
    root: 40,
    room: 1.4,
    echo: [1.5, 0.4],
    gain: 0.64,
    parts: [
      { v: 'dnbKick', p: 'X.........X.....|X.........X...x.' },
      { v: 'dnbSnare', p: '....X..o.o..X..o|....X..o.oo.X...' },
      { v: 'dnbHat', p: 'x.x.x.x.x.xxx.x.' },
      { v: 'reese', oct: -1, p: '0 _ _ _ _ _ _ _ _ _ _ _ . . . . | 5 _ _ _ _ _ _ _ 4 _ _ _ 2 _ . .', filter: ['lowpass', 700, 3], sweep: [0.36, 420], on: '0011' },
      { v: 'deep', oct: -1, p: '0 _ _ _ _ _ _ _ . . . . . . . .', on: '1100', gain: 0.7 },
      { v: 'ping', oct: 3, p: '4 . . 0 . . . . . . . . . . . . | . . . . . . . . 4 . . 2 . . . .', echo: 0.5, room: 0.4 },
    ],
  },
} satisfies Record<string, Piece>;

/** Portfolio: the three polaroids, by project id. */
export const projectPieces = {
  // Two people drawing on one canvas: marimbas a step out of phase, drifting.
  linea: {
    title: 'Shared Canvas',
    style: 'Minimalist marimbas',
    bpm: 132,
    steps: 3,
    bar: 12,
    scale: pentatonic,
    root: 50,
    room: 0.8,
    gain: 0.85,
    parts: [
      { v: 'marimba', oct: 1, p: '0 2 4 . 3 5 . 4 2 3 . 1', pan: -0.55, room: 0.2 },
      { v: 'marimba', oct: 1, p: '0 2 4 . 3 5 . 4 2 3 1', pan: 0.55, room: 0.2 },
      { v: 'marimba', p: '0 . . . . . 2 . . | 1 . . . . . 3 . .', gain: 0.9 },
      { v: 'marimba', oct: 2, p: '4 . . . . . . 3 . . . . . .', gain: 0.5, room: 0.4, on: '00111' },
    ],
  },
  // Reaching for something half remembered: a theremin over a slow waltz of strings.
  recall: {
    title: 'Hybrid Search',
    style: 'Theremin waltz',
    bpm: 94,
    steps: 2,
    bar: 6,
    scale: harmonic,
    root: 53,
    prog: [0, 3, 4, 0],
    room: 2.6,
    gain: 0.43,
    parts: [
      { v: 'harp', oct: -1, follow: true, p: '0 . . . . .', room: 0.2, gain: 1.2 },
      { v: 'strings', follow: true, p: '. . 0+2+4 _ 0+2+4 _', trem: [11, 0.5], room: 0.4 },
      { v: 'theremin', oct: 1, p: '4 _ _ _ _ _ | 5 _ _ _ 7 _ | 6 _ _ _ 4 _ | 2 _ _ _ _ _ | 4 _ _ _ _ _ | 7 _ _ 8 9 _ | 8 _ _ _ 6 _ | 7 _ _ _ _ _', room: 0.5 },
    ],
  },
  // Reviewing code like an interrogation: spy-movie surf guitar.
  tracehound: {
    title: 'Pull Request',
    style: 'Surf guitar',
    bpm: 156,
    steps: 4,
    bar: 16,
    scale: doubleHarmonic,
    root: 52,
    room: 1.5,
    gain: 0.22,
    parts: [
      { v: 'surfKick', p: 'X.......X.x.....' },
      { v: 'surfSnare', p: '....X.......X...|....X.x.....X...' },
      { v: 'surfRide', p: 'x.x.x.x.x.x.x.x.' },
      { v: 'twang', oct: -1, p: '0! . 0 . 0 . 0 . 1 . 1 . 2 . 1 . | 0! . 0 . 0 . 0 . -1 . -1 . -2 . -1 .', gate: 1, drive: 2, room: 0.2 },
      { v: 'twang', p: '7! 7 7 7 8 8 8 8 9 9 9 9 8 8 8 8 | 7! 7 7 7 6 6 6 6 5 5 4 4 5 5 6 6', gate: 1, trem: [9, 0.35], room: 0.7, drive: 1.5, on: '00110011' },
      { v: 'twang', p: '4! . . . 2 . . . 1 . . . 0 . . . | 1! . . . 2 . . . 4 . . . . . . .', trem: [9, 0.35], room: 0.7, on: '11000000' },
    ],
  },
} satisfies Record<string, Piece>;

/** Education: the seven records in the crate, by spine. */
export const recordPieces = {
  // Graduation: a pipe organ processional in a very large building.
  '2026': {
    title: 'Cap & Gown',
    style: 'Pipe organ',
    bpm: 76,
    steps: 2,
    bar: 8,
    scale: major,
    root: 48,
    room: 3.6,
    gain: 0.42,
    parts: [
      { v: 'organ', p: '0+4+7 _ 1+4+8 _ 2+4+9 _ 4+7+11 _ | 3+7+10 _ 5+7+9 _ 4+6+8 _ _ _ | 5+7+9 _ 4+7+9 _ 3+5+8 _ 2+4+7 _ | 1+3+8 _ 4+6+8 _ 0+4+7 _ _ _', room: 0.3, gate: 0.97 },
      { v: 'organ', oct: 1, p: '7 6 7 8 9 8 9 11 | 10 9 8 7 8 _ _ . | 9 8 7 8 9 _ 7 _ | 8 7 6 8 7 _ _ _', room: 0.4, gain: 0.7, on: '00001111' },
      { v: 'pedal', oct: -1, p: '0 _ _ _ 2 _ 0 _ | 3 _ 5 _ 4 _ _ _ | 5 _ 2 _ 3 _ 0 _ | 1 _ 4 _ 0 _ _ _', room: 0.2 },
    ],
  },
  // A team of four locked together: piano, bass, congas and clave. Salsa.
  LEAD: {
    title: 'Team of Four',
    style: 'Salsa montuno',
    bpm: 98,
    steps: 4,
    bar: 16,
    scale: mixolydian,
    root: 48,
    prog: [0, 3, 4, 3],
    room: 0.5,
    gain: 0.53,
    parts: [
      { v: 'clave', p: 'x..x..x...x.x...' },
      { v: 'conga', p: '......xx......xx', pan: 0.3 },
      { v: 'congaSlap', p: '....x.......x...|....x..o....x..o', pan: 0.3 },
      { v: 'cowbell', p: 'x...x...x...x...', on: '00001111', pan: -0.3 },
      { v: 'babybass', oct: -1, follow: true, p: '. . . . . . 4 _ _ _ _ _ 7 _ _ _', gain: 1.1 },
      { v: 'piano', oct: 1, follow: true, p: '0+7! . 2 . 4+11 . 2 0+7 . 4 . 2+9! . 4 0+7 . | . 2 4+11! . 2 . 0+7 . 4 2+9 . 4 . 0+7! . 2', room: 0.15 },
    ],
  },
  // Messages flying both ways on an open socket: an acid line that never stops talking.
  WS: {
    title: 'Handshake',
    style: 'Acid house',
    bpm: 128,
    steps: 4,
    bar: 16,
    scale: phrygian,
    root: 45,
    room: 0.8,
    echo: [0.75, 0.35],
    gain: 0.26,
    parts: [
      { v: 'kick909', p: 'X...X...X...X...' },
      { v: 'clap909', p: '....x.......x...', on: '0011', room: 0.2 },
      { v: 'openHat', p: '..x...x...x...x.', on: '0111' },
      { v: 'acid', p: '0! 0 7! . 0 1 . 7 0! . 3 0 . 7! 6 0 | 0! . 7 0 1! . 0 7 . 10! 0 . 3 0 7! 1', drive: 4, filter: ['lowpass', 2600, 1], sweep: [0.11, 1600], echo: 0.15, gain: 0.8 },
    ],
  },
  // Looking for the right chunk: koto and shakuhachi, mostly silence.
  RAG: {
    title: 'Top-k',
    style: 'Koto and shakuhachi',
    bpm: 50,
    steps: 2,
    bar: 8,
    scale: inSen,
    root: 50,
    room: 1.1,
    gain: 0.79,
    parts: [
      { v: 'koto', oct: 1, p: '0 . 1 3 . 5 4 3 | . . 5 6 . 5 4 . | 0 . 1 . 3 1 0 . | 3 . 2 1 . . 0 .', room: 0.15 },
      { v: 'koto', p: '0+3 . . . . . . . | . . . . . . 2 . | 0 . . . . . . . | . . . . 1 . . .', room: 0.15, roll: 0.07 },
      { v: 'shakuhachi', oct: 1, p: '. . . . . . . . | 5 _ _ _ _ 4 _ . | . . . . 3 _ _ _ | 2 _ 3 _ _ _ . .', room: 0.3, gain: 0.55, on: '0110' },
    ],
  },
  // An agent stuck in a repair loop: machine-shop metal in a drop tuning.
  AGENT: {
    title: 'Repair Loop',
    style: 'Industrial metal',
    bpm: 152,
    steps: 4,
    bar: 16,
    scale: phrygian,
    root: 37,
    room: 0.7,
    gain: 0.23,
    parts: [
      { v: 'steamKick', p: 'X.xX..x.X.xX..x.|X.xX..x.XxxX.xxx', drive: 2 },
      { v: 'anvil', p: '....X.......X...|....X.x.....X.xx', room: 0.4, gain: 1.8 },
      { v: 'piston', p: '..x.....x.....x.', pan: -0.4 },
      { v: 'chug', oct: -1, p: '0! . 0 0! . . 0 . 0! . 0 1! _ . 0 . | 0! . 0 0! . . 0 . 3! _ _ 1 _ _ 0 .', drive: 14, filter: ['highpass', 130, 0.7], pan: -0.35 },
      { v: 'chug', p: '0! . 0 0! . . 0 . 0! . 0 1! _ . 0 . | 0! . 0 0! . . 0 . 3! _ _ 1 _ _ 0 .', drive: 14, filter: ['highpass', 180, 0.7], pan: 0.35, on: '0111', gain: 0.8 },
    ],
  },
  // Latent space: bronze bars interlocking around a slow gong.
  ML: {
    title: 'Latent Space',
    style: 'Gamelan',
    bpm: 66,
    steps: 4,
    bar: 16,
    scale: pelog,
    root: 49,
    room: 3,
    gain: 1.23,
    parts: [
      { v: 'gong', oct: -1, p: '0 . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . .', room: 0.4 },
      { v: 'gamelan', p: '0 . . . 2 . . . 1 . . . 3 . . . | 4 . . . 2 . . . 3 . . . 1 . . .', room: 0.3 },
      { v: 'gamelan', oct: 1, p: '0 . 1 . 2 . 1 . 3 . 1 . 2 . 4 .', gain: 0.45, pan: -0.5, room: 0.3, on: '0111' },
      { v: 'gamelan', oct: 1, p: '. 2 . 3 . 2 . 4 . 3 . 2 . 3 . 5', gain: 0.4, pan: 0.5, room: 0.3, on: '0011' },
      { v: 'ching', p: '........x.......', gain: 0.5, room: 0.4 },
    ],
  },
  // Maps and coordinates, out on the road: a jig on tin whistle and bodhrán.
  GEO: {
    title: 'Lat / Long',
    style: 'Irish jig',
    bpm: 118,
    steps: 3,
    bar: 6,
    scale: dorian,
    root: 62,
    room: 0.9,
    gain: 0.61,
    parts: [
      { v: 'bodhran', p: 'X.oxoo|X.oxox' },
      { v: 'whistle', oct: 1, p: '0 2 4 4 2 4 | 5 4 2 4 _ 2 | 0 2 4 7 6 4 | 5 4 2 1 _ . | 0 2 4 4 2 4 | 5 6 7 8 7 6 | 7 6 4 5 4 2 | 1 2 1 0 _ .', gate: 0.8, room: 0.3 },
      { v: 'bouzouki', oct: -1, p: '0 . . 4 . . | 0 . . 4 . . | -1 . . 3 . . | -1 . . 1 . .', gain: 0.5, on: '0000000011111111' },
    ],
  },
} satisfies Record<string, Piece>;

/** Stories: the three singles, by slug. */
export const singlePieces = {
  // Arguing with the query planner: a tango, all tension and no resolution.
  recall: {
    title: 'Seq Scan',
    style: 'Tango',
    bpm: 120,
    steps: 4,
    bar: 16,
    scale: harmonic,
    root: 57,
    prog: [0, 0, 3, 4],
    room: 0.9,
    gain: 1.14,
    parts: [
      { v: 'pizz', oct: -2, follow: true, p: '0! . . . 4 . . . 0! . . . 4 . 5 .', gain: 1.6 },
      { v: 'pizz', follow: true, p: '. . . . 2+4 . . . . . . . 2+4 . . .', gain: 0.6 },
      { v: 'bandoneon', p: '4! _ _ . 5 . 4 . 2! _ . . 1 _ . . | 2! . 4 . 7! _ _ _ _ . 6 . 5 . 4 . | 5! _ _ . 6 . 5 . 3! _ . . 2 _ . . | 1! . 2 . 4! _ _ _ 3 . 2 . 1 _ _ .', room: 0.2 },
      { v: 'bandoneon', oct: -1, follow: true, p: '0+2+4! . . . . . 0+2+4 . 0+2+4! . . . . . . .', gate: 0.6, gain: 0.6 },
    ],
  },
  // Bad news, then the blind test: taiko, low brass and strings in seven.
  tracehound: {
    title: 'Blind Test',
    style: 'Cinematic taiko',
    bpm: 126,
    steps: 4,
    bar: 14,
    scale: minor,
    root: 50,
    prog: [0, 0, 5, 6],
    room: 2.4,
    gain: 0.51,
    parts: [
      { v: 'taiko', p: 'X.....x...X...|X.....x...X.xx', room: 0.4 },
      { v: 'shime', p: 'x.oox.oox.oox.', on: '0011', room: 0.2 },
      { v: 'rimTaiko', p: '....x.......x.', on: '00001111', room: 0.3 },
      { v: 'spiccato', follow: true, p: '0! 0 2 0 4 0! 2 0 4 0 7! 4 2 4', room: 0.25 },
      { v: 'horns', oct: -1, follow: true, p: '0+4+7 _ _ _ _ _ _ _ _ _ _ _ _ _', room: 0.5, on: '00001111' },
    ],
  },
  // Round and round the same log: bhangra, dhol and tumbi.
  linea: {
    title: 'Replay',
    style: 'Bhangra',
    bpm: 104,
    steps: 6,
    bar: 24,
    scale: mixolydian,
    root: 49,
    room: 0.6,
    gain: 0.54,
    parts: [
      { v: 'dholLow', p: 'X.....x..X........x.....' },
      { v: 'dholHigh', p: 'x..x.xx..x.xx..x.xx..x.x' },
      { v: 'tanpura', oct: -1, p: '0 . . . . . . . . . . . 4 . . . . . 7 . . . . .', gain: 0.8, roll: 0.02 },
      { v: 'tumbi', oct: 2, p: '0! . . 0 . 0 2 . . 0 . . 3! . . 2 . 0 -1 . . 0 . . | 0! . . 0 . 0 4 . . 3 . . 2! . . 3 . 2 0 . . 0 . .', room: 0.15 },
    ],
  },
} satisfies Record<string, Piece>;
