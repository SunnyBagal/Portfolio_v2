// The sequencer behind the tunes in src/tunes.ts. Where the jazz band (music.ts) is one
// group playing different songs, this has no house sound: each piece names its own
// instruments, scale, meter, effects and room. Everything is synthesized.
//
// Patterns are strings, one token per step, looping at their own length:
//   pitched  "0 . 2+4 _ 7!"   scale degrees; "." rest, "_" hold, "+" chord, "!" accent,
//                             "#"/"b" after a degree bends it a semitone
//   drums    "X..x..o."       accent, normal, soft, rest
// "|" is ignored and just marks bars.

type Wave = OscillatorType;

/** A pitched instrument. Every field but env is optional. */
interface Patch {
  /** attack s, decay s, sustain 0..1, release s. Sustain 0 rings out whatever the note length. */
  readonly env: readonly [number, number, number, number];
  /** Oscillators: type, ratio to the note, level, decay multiplier, detune in cents. */
  readonly osc?: readonly (readonly [Wave, number, number, number?, number?])[];
  /** Low-pass: cutoff in Hz at the start, at the end, sweep time, Q. */
  readonly lp?: readonly [number, number, number, number];
  /** FM on every oscillator: modulator ratio, index, index decay in s. */
  readonly fm?: readonly [number, number, number];
  /** Vibrato: rate, depth in cents, fade-in. */
  readonly vib?: readonly [number, number, number];
  /** Breath, bow or hammer noise: level, filter ratio to the note, Q, decay (0 = whole note). */
  readonly noise?: readonly [number, number, number, number];
  /** Vowel: Hz, Q, gain. */
  readonly formants?: readonly (readonly [number, number, number])[];
  /** Slide in from the previous note, in s. */
  readonly glide?: number;
  /** Plucked string instead of oscillators: ring in s, brightness 0..1, pick position 0..1. */
  readonly string?: readonly [number, number, number];
  readonly level: number;
}

interface Drum {
  /** Type, start Hz, end Hz, sweep s, decay s, level. */
  readonly tone?: readonly [Wave, number, number, number, number, number];
  /** Filter, Hz, Q, decay s, level, attack s. */
  readonly noise?: readonly [BiquadFilterType, number, number, number, number, number?];
  /** Inharmonic partials in Hz, decay s, level. */
  readonly metal?: readonly [readonly number[], number, number];
  /** Extra noise hits after the first, for claps and flams: spacing s, count. */
  readonly flam?: readonly [number, number];
}

const PATCHES = {
  // Struck
  marimba: { env: [0.002, 0.32, 0, 0.05], osc: [['sine', 1, 1], ['sine', 3.93, 0.28, 0.3], ['sine', 9.2, 0.08, 0.12]], level: 0.3 },
  musicbox: { env: [0.001, 1.5, 0, 0.1], osc: [['sine', 1, 0.8], ['sine', 2.98, 0.22, 0.5], ['sine', 6.1, 0.2, 0.22], ['sine', 11.3, 0.08, 0.08]], level: 0.2 },
  gamelan: { env: [0.002, 1.9, 0, 0.2], osc: [['sine', 1, 0.7], ['sine', 1.009, 0.6], ['sine', 2.76, 0.4, 0.6], ['sine', 5.4, 0.22, 0.25], ['sine', 8.93, 0.1, 0.12]], level: 0.16 },
  gong: { env: [0.02, 6, 0, 0.4], osc: [['sine', 1, 1], ['sine', 1.012, 0.8], ['sine', 1.52, 0.45, 0.7], ['sine', 2.43, 0.3, 0.5], ['sine', 3.21, 0.16, 0.3]], level: 0.3 },
  piano: { env: [0.002, 0.8, 0, 0.1], osc: [['triangle', 1, 0.8], ['sawtooth', 1, 0.22, 0.4, 4], ['sine', 2, 0.4, 0.6], ['sine', 4.02, 0.2, 0.3]], lp: [5200, 1400, 0.3, 0.5], noise: [0.25, 6, 0.8, 0.02], level: 0.16 },
  ping: { env: [0.001, 0.5, 0, 0.05], osc: [['sine', 1, 1], ['sine', 1.5, 0.35, 0.5]], fm: [7, 1.6, 0.06], level: 0.16 },
  blip: { env: [0.001, 0.07, 0, 0.02], osc: [['sine', 1, 1]], fm: [1.41, 6, 0.05], level: 0.24 },
  // Plucked
  twang: { env: [0.001, 1.2, 0, 0.1], string: [1.3, 0.85, 0.12], level: 0.5 },
  banjo: { env: [0.001, 0.4, 0, 0.05], string: [0.5, 1, 0.07], level: 0.5 },
  tumbi: { env: [0.001, 0.24, 0, 0.04], string: [0.35, 1, 0.03], level: 0.6 },
  koto: { env: [0.001, 2, 0, 0.1], string: [2.2, 0.55, 0.3], level: 0.6 },
  clav: { env: [0.001, 0.22, 0.2, 0.02], string: [0.7, 0.95, 0.2], level: 0.5 },
  slap: { env: [0.001, 0.4, 0.4, 0.03], string: [0.9, 0.7, 0.08], level: 0.75 },
  doublebass: { env: [0.003, 0.45, 0, 0.05], string: [0.8, 0.12, 0.4], level: 0.9 },
  pizz: { env: [0.002, 0.2, 0, 0.04], osc: [['triangle', 1, 1], ['sawtooth', 1, 0.2]], lp: [2200, 400, 0.1, 1], level: 0.34 },
  babybass: { env: [0.006, 0.5, 0.25, 0.04], osc: [['sine', 1, 1], ['triangle', 2, 0.16, 0.3]], level: 0.5 },
  harp: { env: [0.003, 1.4, 0, 0.1], string: [1.8, 0.3, 0.5], level: 0.7 },
  bouzouki: { env: [0.001, 0.9, 0, 0.06], string: [1, 0.9, 0.16], osc: [['sine', 2, 0.05]], level: 0.35 },
  tanpura: { env: [0.02, 2.8, 0, 0.2], string: [3, 0.97, 0.02], level: 0.22 },
  skank: { env: [0.001, 0.07, 0, 0.02], string: [0.25, 0.75, 0.25], level: 0.7 },
  // Bowed, blown, sung
  spiccato: { env: [0.008, 0.11, 0, 0.04], osc: [['sawtooth', 1, 0.5, 1, -7], ['sawtooth', 1, 0.5, 1, 8]], lp: [3800, 900, 0.1, 0.7], noise: [0.2, 3, 0.8, 0.03], level: 0.22 },
  strings: { env: [0.35, 0.3, 0.8, 0.5], osc: [['sawtooth', 1, 0.4, 1, -9], ['sawtooth', 1, 0.4, 1, 7], ['sawtooth', 1, 0.3, 1, 0]], lp: [1500, 1900, 0.5, 0.4], vib: [5.4, 9, 0.2], level: 0.07 },
  theremin: { env: [0.12, 0.1, 0.95, 0.18], osc: [['sine', 1, 1], ['sine', 2, 0.22], ['sine', 3, 0.06]], vib: [6.1, 34, 0.25], glide: 0.17, level: 0.2 },
  bandoneon: { env: [0.035, 0.1, 0.85, 0.05], osc: [['square', 1, 0.4, 1, -5], ['square', 2, 0.22, 1, 5], ['sawtooth', 1, 0.2]], lp: [4600, 3600, 0.2, 0.8], level: 0.1 },
  brass: { env: [0.035, 0.12, 0.75, 0.07], osc: [['sawtooth', 1, 0.6, 1, -4], ['sawtooth', 1, 0.5, 1, 5]], lp: [700, 3600, 0.07, 1], level: 0.13 },
  tuba: { env: [0.03, 0.12, 0.6, 0.06], osc: [['sawtooth', 1, 0.6], ['sine', 1, 0.7]], lp: [300, 650, 0.06, 0.8], level: 0.32 },
  horns: { env: [0.18, 0.3, 0.8, 0.3], osc: [['sawtooth', 1, 0.5, 1, -6], ['sawtooth', 1, 0.5, 1, 6], ['sawtooth', 0.5, 0.4]], lp: [220, 1100, 0.6, 0.8], level: 0.16 },
  whistle: { env: [0.025, 0.05, 0.9, 0.04], osc: [['sine', 1, 1], ['sine', 2, 0.35], ['sine', 3, 0.12]], vib: [5.5, 12, 0.15], noise: [0.14, 2, 3, 0], level: 0.15 },
  shakuhachi: { env: [0.16, 0.2, 0.8, 0.35], osc: [['sine', 1, 0.8], ['triangle', 1, 0.2], ['sine', 2, 0.1]], vib: [4.2, 40, 0.7], noise: [0.9, 1.02, 7, 0], glide: 0.11, level: 0.17 },
  choir: { env: [1.1, 0.5, 0.9, 1.8], osc: [['sawtooth', 1, 0.5, 1, -11], ['sawtooth', 1, 0.5, 1, 9], ['sawtooth', 1, 0.4, 1, 2]], formants: [[640, 8, 1], [1080, 10, 0.6], [2650, 12, 0.22]], vib: [4.9, 16, 0.8], level: 0.32 },
  organ: { env: [0.05, 0.05, 1, 0.16], osc: [['sine', 1, 0.6], ['sine', 2, 0.5], ['sine', 3, 0.16], ['sine', 4, 0.36], ['sine', 6, 0.12], ['sine', 8, 0.18], ['sine', 0.5, 0.4]], noise: [0.12, 4, 2, 0.05], level: 0.085 },
  pedal: { env: [0.07, 0.05, 1, 0.2], osc: [['sine', 1, 1], ['sine', 2, 0.4], ['triangle', 0.5, 0.7]], level: 0.2 },
  bubble: { env: [0.004, 0.05, 0.5, 0.02], osc: [['sine', 1, 0.7], ['sine', 3, 0.35], ['sine', 2, 0.2]], level: 0.1 },
  // Electronic
  grimeBass: { env: [0.004, 0.12, 0.75, 0.04], osc: [['square', 1, 0.6], ['sine', 1, 0.5]], lp: [900, 260, 0.14, 4], glide: 0.03, level: 0.36 },
  icy: { env: [0.002, 0.16, 0, 0.03], osc: [['square', 1, 0.5], ['square', 2.01, 0.35, 0.5], ['square', 1.5, 0.2, 0.7]], lp: [5200, 700, 0.14, 3], level: 0.15 },
  pulse: { env: [0.001, 0.05, 0.6, 0.01], osc: [['square', 1, 1]], level: 0.07 },
  nes: { env: [0.001, 0.02, 0.9, 0.01], osc: [['triangle', 1, 1]], level: 0.32 },
  reese: { env: [0.02, 0.1, 0.9, 0.08], osc: [['sawtooth', 1, 0.5, 1, -22], ['sawtooth', 1, 0.5, 1, 21], ['sine', 0.5, 0.5]], lp: [340, 620, 0.6, 2.5], level: 0.28 },
  acid: { env: [0.002, 0.18, 0.25, 0.03], osc: [['sawtooth', 1, 1]], lp: [2600, 260, 0.16, 15], glide: 0.035, level: 0.22 },
  sub: { env: [0.012, 0.15, 0.75, 0.09], osc: [['sine', 1, 1], ['triangle', 1, 0.2]], level: 0.5 },
  deep: { env: [0.02, 0.05, 1, 0.1], osc: [['triangle', 1, 1]], lp: [160, 120, 0.2, 1], level: 0.5 },
  siren: { env: [0.01, 0.1, 0.9, 0.05], osc: [['square', 1, 0.5], ['sine', 1, 0.5]], lp: [1700, 1700, 0.1, 1], vib: [7, 260, 0.01], level: 0.07 },
  chug: { env: [0.002, 0.13, 0.35, 0.02], osc: [['sawtooth', 1, 0.5, 1, -6], ['sawtooth', 1, 0.5, 1, 6], ['sawtooth', 1.498, 0.4]], lp: [2400, 700, 0.12, 0.9], level: 0.3 },
} as const satisfies Record<string, Patch>;

const DRUMS = {
  grimeKick: { tone: ['sine', 190, 42, 0.07, 0.3, 0.8], noise: ['highpass', 4000, 0.7, 0.01, 0.2] },
  grimeClap: { noise: ['bandpass', 1300, 1.6, 0.16, 0.5], flam: [0.012, 3] },
  tick: { noise: ['highpass', 9000, 1, 0.03, 0.12] },
  surfKick: { tone: ['sine', 130, 60, 0.05, 0.14, 0.6] },
  surfSnare: { tone: ['triangle', 250, 190, 0.04, 0.08, 0.25], noise: ['bandpass', 3400, 0.6, 0.12, 0.4] },
  surfRide: { noise: ['highpass', 6200, 0.8, 0.14, 0.09] },
  winder: { noise: ['bandpass', 5200, 12, 0.018, 0.22] },
  taiko: { tone: ['sine', 105, 52, 0.12, 0.75, 0.95], noise: ['lowpass', 700, 0.6, 0.09, 0.6] },
  shime: { tone: ['triangle', 420, 330, 0.03, 0.12, 0.35], noise: ['bandpass', 1900, 1.2, 0.05, 0.3] },
  rimTaiko: { noise: ['bandpass', 1500, 7, 0.05, 0.7] },
  dholLow: { tone: ['sine', 165, 72, 0.16, 0.34, 0.9], noise: ['lowpass', 900, 0.6, 0.03, 0.35] },
  dholHigh: { tone: ['triangle', 520, 470, 0.02, 0.05, 0.3], noise: ['bandpass', 3000, 1.6, 0.05, 0.5] },
  funkKick: { tone: ['sine', 120, 55, 0.04, 0.16, 0.75], noise: ['lowpass', 2500, 0.7, 0.015, 0.4] },
  funkSnare: { tone: ['triangle', 230, 170, 0.05, 0.12, 0.35], noise: ['highpass', 1500, 0.6, 0.16, 0.42] },
  funkHat: { noise: ['highpass', 8200, 0.9, 0.045, 0.13] },
  scratch: { noise: ['bandpass', 1400, 4, 0.11, 0.5, 0.05] },
  fieldSnare: { tone: ['triangle', 330, 290, 0.02, 0.05, 0.16], noise: ['highpass', 2600, 0.8, 0.075, 0.34] },
  marchBass: { tone: ['sine', 88, 58, 0.08, 0.4, 0.85], noise: ['lowpass', 500, 0.6, 0.06, 0.4] },
  crash: { noise: ['highpass', 4200, 0.5, 1.1, 0.22], metal: [[3120, 4370, 5810, 7230], 0.9, 0.02] },
  nesNoise: { noise: ['highpass', 3000, 0.5, 0.06, 0.2] },
  nesKick: { tone: ['square', 210, 45, 0.06, 0.09, 0.3] },
  chop: { noise: ['bandpass', 2300, 2.2, 0.045, 0.6] },
  glitch: { tone: ['square', 2900, 400, 0.012, 0.018, 0.2] },
  static: { noise: ['bandpass', 7200, 14, 0.07, 1.1] },
  thud: { tone: ['sine', 70, 34, 0.1, 0.45, 0.8] },
  dnbKick: { tone: ['sine', 170, 52, 0.045, 0.17, 0.85] },
  dnbSnare: { tone: ['triangle', 290, 200, 0.03, 0.11, 0.45], noise: ['highpass', 2300, 0.7, 0.13, 0.5] },
  dnbHat: { noise: ['highpass', 7600, 1.2, 0.03, 0.15] },
  oneDrop: { tone: ['sine', 105, 48, 0.06, 0.28, 0.85] },
  rimshot: { noise: ['bandpass', 1750, 9, 0.06, 1.1] },
  clave: { tone: ['sine', 2450, 2440, 0.02, 0.06, 0.2] },
  conga: { tone: ['sine', 245, 205, 0.03, 0.2, 0.42], noise: ['bandpass', 1100, 1.2, 0.02, 0.2] },
  congaSlap: { tone: ['triangle', 390, 340, 0.02, 0.07, 0.25], noise: ['bandpass', 2100, 1.4, 0.05, 0.4] },
  cowbell: { metal: [[562, 845], 0.16, 0.07] },
  kick909: { tone: ['sine', 235, 47, 0.06, 0.3, 0.9], noise: ['highpass', 5000, 0.7, 0.008, 0.2] },
  clap909: { noise: ['bandpass', 1050, 1.1, 0.2, 0.45], flam: [0.01, 3] },
  openHat: { noise: ['highpass', 8600, 0.8, 0.17, 0.16] },
  anvil: { metal: [[643, 1021, 1733, 2687, 3911], 0.34, 0.09], noise: ['highpass', 3500, 0.7, 0.03, 0.35] },
  steamKick: { tone: ['triangle', 150, 41, 0.08, 0.22, 0.95], noise: ['lowpass', 3000, 0.7, 0.03, 0.5] },
  piston: { noise: ['bandpass', 900, 0.8, 0.22, 0.5, 0.09] },
  bodhran: { tone: ['sine', 125, 92, 0.07, 0.2, 0.55], noise: ['lowpass', 1200, 0.6, 0.03, 0.2] },
  ching: { metal: [[2210, 3310, 5020], 0.4, 0.035] },
} as const satisfies Record<string, Drum>;

export interface Part {
  /** An instrument or a drum. */
  readonly v: keyof typeof PATCHES | keyof typeof DRUMS;
  readonly p: string;
  readonly gain?: number;
  /** Octaves above the piece's root. */
  readonly oct?: number;
  /** Moves with the piece's chord progression. */
  readonly follow?: boolean;
  readonly pan?: number;
  /** Which bars it plays, one digit each, looping: "0011" enters halfway. */
  readonly on?: string;
  /** Fraction of the written length that sounds. */
  readonly gate?: number;
  /** How likely each note is to play. */
  readonly chance?: number;
  /** Seconds between the notes of a chord. */
  readonly roll?: number;
  readonly drive?: number;
  /** Bit-crush to this many levels. */
  readonly crush?: number;
  readonly filter?: readonly [BiquadFilterType, number, number];
  /** Sweeps the filter: rate in Hz, depth in Hz. */
  readonly sweep?: readonly [number, number];
  /** Rate in Hz, depth 0..1. */
  readonly trem?: readonly [number, number];
  /** Sends to the piece's room and echo. */
  readonly room?: number;
  readonly echo?: number;
}

export interface Piece {
  readonly title: string;
  readonly style: string;
  readonly bpm: number;
  /** Steps per beat and steps per bar. */
  readonly steps: number;
  readonly bar: number;
  /** Semitones above the root. */
  readonly scale: readonly number[];
  /** MIDI note of degree 0. */
  readonly root: number;
  /** Scale degrees to shift "follow" parts by, one per bar. */
  readonly prog?: readonly number[];
  /** Delays every other step by this fraction. */
  readonly swing?: number;
  /** Reverb length in s. */
  readonly room?: number;
  /** Echo time in beats, and feedback. */
  readonly echo?: readonly [number, number];
  /** Loudness trim, so every piece sits at the same level. */
  readonly gain: number;
  readonly parts: readonly Part[];
}

export interface PieceSong {
  readonly id: string;
  readonly title: string;
  readonly piece: Piece;
}

interface Note {
  readonly degrees: readonly { d: number; bend: number }[];
  readonly accent: number;
  /** In steps. */
  readonly len: number;
}

function parsePitched(p: string): (Note | null)[] {
  const tokens = p.replace(/\|/g, ' ').trim().split(/\s+/);
  return tokens.map((tok, i) => {
    if (tok === '.' || tok === '_') return null;
    let len = 1;
    while (len < tokens.length && tokens[(i + len) % tokens.length] === '_') len++;
    const degrees = tok
      .replace('!', '')
      .split('+')
      .map((s) => {
        const m = /^(-?\d+)([#b]?)$/.exec(s);
        if (!m) throw new Error(`Bad note "${tok}" in "${p}"`);
        return { d: Number(m[1]), bend: m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0 };
      });
    return { degrees, accent: tok.includes('!') ? 1.4 : 1, len };
  });
}

const HIT: Record<string, number> = { X: 1.25, x: 0.85, o: 0.4 };
function parseDrums(p: string): number[] {
  return [...p.replace(/[\s|]/g, '')].map((c) => {
    if (c !== '.' && !HIT[c]) throw new Error(`Bad hit "${c}" in "${p}"`);
    return HIT[c] ?? 0;
  });
}

const midiHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** One playing piece: its mixer, its effects and where it has got to. */
class Performance {
  readonly bus: GainNode;
  private readonly tracks: { part: Part; input: AudioNode; notes?: (Note | null)[]; hits?: number[]; last?: number }[];
  private readonly nodes: OscillatorNode[] = [];
  private step = 0;

  constructor(
    private readonly ctx: BaseAudioContext,
    destination: AudioNode,
    private readonly noise: AudioBuffer,
    private readonly strings: Map<string, AudioBuffer>,
    rooms: Map<number, AudioBuffer>,
    readonly song: PieceSong,
    private readonly start: number,
  ) {
    const { piece } = song;
    this.bus = ctx.createGain();
    this.bus.gain.setValueAtTime(0, ctx.currentTime);
    this.bus.gain.setTargetAtTime(piece.gain, start - 0.04, 0.04);
    this.bus.connect(destination);

    let room: AudioNode | undefined;
    if (piece.room) {
      const conv = ctx.createConvolver();
      let ir = rooms.get(piece.room);
      if (!ir) rooms.set(piece.room, (ir = impulse(ctx, piece.room)));
      conv.buffer = ir;
      conv.connect(this.bus);
      room = conv;
    }
    let echo: AudioNode | undefined;
    if (piece.echo) {
      const delay = ctx.createDelay(4);
      delay.delayTime.value = Math.min(4, (piece.echo[0] * 60) / piece.bpm);
      const fb = ctx.createGain();
      fb.gain.value = piece.echo[1];
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2400;
      delay.connect(lp).connect(fb).connect(delay);
      lp.connect(this.bus);
      if (room) lp.connect(room);
      echo = delay;
    }

    this.tracks = piece.parts.map((part) => {
      const input = this.channel(part, room, echo);
      return part.v in DRUMS ? { part, input, hits: parseDrums(part.p) } : { part, input, notes: parsePitched(part.p) };
    });
  }

  private lfo(rate: number, depth: number, target: AudioParam) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.frequency.value = rate;
    g.gain.value = depth;
    o.connect(g).connect(target);
    o.start(this.start);
    this.nodes.push(o);
  }

  private channel(part: Part, room?: AudioNode, echo?: AudioNode) {
    const { ctx } = this;
    const input = ctx.createGain();
    let tail: AudioNode = input;
    const then = (n: AudioNode) => (tail = tail.connect(n));
    if (part.drive || part.crush) {
      const shaper = ctx.createWaveShaper();
      shaper.curve = curve(part.drive ?? 0, part.crush ?? 0);
      then(shaper);
    }
    if (part.filter) {
      const f = ctx.createBiquadFilter();
      [f.type, f.frequency.value, f.Q.value] = part.filter;
      if (part.sweep) this.lfo(part.sweep[0], part.sweep[1], f.frequency);
      then(f);
    }
    if (part.trem) {
      const g = ctx.createGain();
      g.gain.value = 1 - part.trem[1] / 2;
      this.lfo(part.trem[0], part.trem[1] / 2, g.gain);
      then(g);
    }
    const out = ctx.createGain();
    out.gain.value = part.gain ?? 1;
    then(out);
    if (part.pan) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = part.pan;
      then(pan);
    }
    tail.connect(this.bus);
    const send = (level: number | undefined, to?: AudioNode) => {
      if (!level || !to) return;
      const g = ctx.createGain();
      g.gain.value = level;
      tail.connect(g).connect(to);
    };
    send(part.room, room);
    send(part.echo, echo);
    return input;
  }

  /** Schedules every step that starts before `until`. */
  run(until: number) {
    const { piece } = this.song;
    const stepLen = 60 / piece.bpm / piece.steps;
    for (; this.start + this.step * stepLen < until; this.step++) {
      const s = this.step;
      const bar = Math.floor(s / piece.bar);
      const t = this.start + s * stepLen + (s % 2 ? stepLen * (piece.swing ?? 0) : 0);
      for (const track of this.tracks) {
        const { part } = track;
        if (part.on && part.on[bar % part.on.length] === '0') continue;
        if (part.chance !== undefined && Math.random() > part.chance) continue;
        if (track.hits) {
          const hit = track.hits[s % track.hits.length]!;
          if (hit) this.drum(DRUMS[part.v as keyof typeof DRUMS], t, hit, track.input);
          continue;
        }
        const note = track.notes![s % track.notes!.length];
        if (!note) continue;
        const shift = part.follow && piece.prog ? piece.prog[bar % piece.prog.length]! : 0;
        const n = piece.scale.length;
        note.degrees.forEach(({ d, bend }, i) => {
          const deg = d + shift;
          const oct = Math.floor(deg / n);
          const f = midiHz(piece.root + 12 * ((part.oct ?? 0) + oct) + piece.scale[deg - oct * n]! + bend);
          const len = note.len * stepLen * (part.gate ?? 0.92);
          this.pitched(part.v as keyof typeof PATCHES, t + i * (part.roll ?? 0), f, len, note.accent, track.input, part.gate !== undefined, track.last);
          if (i === 0) track.last = f;
        });
      }
    }
  }

  /** Fades out, then unplugs so its tails and effects stop costing anything. */
  stop(t: number) {
    this.bus.gain.cancelScheduledValues(t);
    this.bus.gain.setTargetAtTime(0, t, 0.1);
    for (const n of this.nodes) n.stop(t + 1);
    setTimeout(() => this.bus.disconnect(), 1000);
  }

  private pitched(name: keyof typeof PATCHES, t: number, f: number, len: number, accent: number, out: AudioNode, damp: boolean, from?: number) {
    const { ctx } = this;
    const patch: Patch = PATCHES[name];
    const [a, d, s, r] = patch.env;
    const level = patch.level * accent;
    const amp = ctx.createGain();
    // Struck and plucked notes ring for their decay; held ones last as long as written.
    // A part with a gate damps them too, so fast lines don't blur.
    const body = s ? Math.max(len, a) : damp ? Math.min(Math.max(len, a + 0.02), a + d) : a + d;
    const end = t + body + r * (s ? 4 : 1);
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(level, t + a);
    if (s) {
      amp.gain.setTargetAtTime(level * s, t + a, d / 3);
      amp.gain.setTargetAtTime(0, t + body, r / 2);
    } else if (patch.string) {
      amp.gain.setValueAtTime(level, t + Math.max(a, body - 0.05));
      amp.gain.linearRampToValueAtTime(0, end);
    } else {
      amp.gain.exponentialRampToValueAtTime(level * Math.pow(0.001, (body - a) / d), t + body);
      amp.gain.linearRampToValueAtTime(0, end);
    }
    amp.connect(out);

    // Oscillators feed the low-pass and the vowel filters before the envelope.
    let into: AudioNode = amp;
    if (patch.lp) {
      const [from, to, time, q] = patch.lp;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.Q.value = q;
      lp.frequency.setValueAtTime(from * accent, t);
      lp.frequency.exponentialRampToValueAtTime(to, t + time);
      lp.connect(amp);
      into = lp;
    }
    if (patch.formants) {
      const mix = ctx.createGain();
      for (const [hz, q, gain] of patch.formants) {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = hz;
        bp.Q.value = q;
        const g = ctx.createGain();
        g.gain.value = gain;
        mix.connect(bp).connect(g).connect(into);
      }
      into = mix;
    }

    if (patch.string) {
      const key = `${name}:${f.toFixed(1)}`;
      let buf = this.strings.get(key);
      if (!buf) this.strings.set(key, (buf = pluck(ctx, f, patch.string)));
      const src = ctx.createBufferSource();
      src.buffer = buf;
      // The string is a whole number of samples long, plus its damping filter's delay; this
      // pulls it back to pitch.
      src.playbackRate.value = (f * (Math.round(ctx.sampleRate / f) + damping(patch.string[1]))) / ctx.sampleRate;
      src.connect(into);
      src.start(t);
      src.stop(end + 0.02);
    }

    let vib: GainNode | undefined;
    if (patch.vib) {
      const o = ctx.createOscillator();
      vib = ctx.createGain();
      o.frequency.value = patch.vib[0];
      vib.gain.setValueAtTime(0, t);
      vib.gain.linearRampToValueAtTime(patch.vib[1], t + Math.max(0.01, Math.min(patch.vib[2], body)));
      o.connect(vib);
      o.start(t);
      o.stop(end);
    }
    let fm: GainNode | undefined;
    if (patch.fm) {
      const [ratio, index, decay] = patch.fm;
      const o = ctx.createOscillator();
      fm = ctx.createGain();
      o.frequency.value = f * ratio;
      fm.gain.setValueAtTime(f * ratio * index, t);
      fm.gain.exponentialRampToValueAtTime(f * 0.01, t + decay);
      o.connect(fm);
      o.start(t);
      o.stop(end);
    }
    for (const [type, ratio, gain, mult = 1, cents = 0] of patch.osc ?? []) {
      const o = ctx.createOscillator();
      o.type = type;
      o.detune.value = cents;
      if (patch.glide && from) {
        o.frequency.setValueAtTime(from * ratio, t);
        o.frequency.exponentialRampToValueAtTime(f * ratio, t + patch.glide);
      } else o.frequency.value = f * ratio;
      const g = ctx.createGain();
      g.gain.setValueAtTime(gain, t);
      if (mult < 1) g.gain.exponentialRampToValueAtTime(gain * 0.001, t + a + d * mult);
      vib?.connect(o.detune);
      fm?.connect(o.frequency);
      o.connect(g).connect(into);
      o.start(t);
      o.stop(end);
    }
    if (patch.noise) {
      const [gain, ratio, q, decay] = patch.noise;
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = Math.min(12000, f * ratio);
      bp.Q.value = q;
      const g = ctx.createGain();
      g.gain.setValueAtTime(gain, t);
      if (decay) g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      src.connect(bp).connect(g).connect(amp);
      src.start(t, Math.random() * 0.5);
      src.stop(decay ? t + decay + 0.01 : end);
    }
  }

  private drum(drum: Drum, t: number, hit: number, out: AudioNode) {
    const { ctx } = this;
    const decayGain = (at: number, level: number, decay: number, attack = 0.001) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(level * hit, at + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
      g.connect(out);
      return g;
    };
    if (drum.tone) {
      const [type, f0, f1, sweep, decay, level] = drum.tone;
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + sweep);
      o.connect(decayGain(t, level, decay));
      o.start(t);
      o.stop(t + decay + 0.02);
    }
    if (drum.metal) {
      const [partials, decay, level] = drum.metal;
      const g = decayGain(t, level, decay);
      for (const hz of partials) {
        const o = ctx.createOscillator();
        o.type = 'square';
        o.frequency.value = hz;
        o.connect(g);
        o.start(t);
        o.stop(t + decay + 0.02);
      }
    }
    if (drum.noise) {
      const [type, hz, q, decay, level, attack = 0.001] = drum.noise;
      const [gap, count] = drum.flam ?? [0, 1];
      for (let i = 0; i < count; i++) {
        const last = i === count - 1;
        const at = t + i * gap;
        const src = ctx.createBufferSource();
        src.buffer = this.noise;
        const f = ctx.createBiquadFilter();
        f.type = type;
        f.frequency.value = hz;
        f.Q.value = q;
        src.connect(f).connect(decayGain(at, level, last ? decay : gap, attack));
        src.start(at, Math.random() * 0.4, (last ? decay : gap) + attack + 0.02);
      }
    }
  }
}

/** How much of the previous sample a string's low-pass mixes in. */
const damping = (bright: number) => 0.5 - bright * 0.42;

/** Karplus-Strong: a burst of noise going round a string that dulls it a little each lap. */
function pluck(ctx: BaseAudioContext, f: number, [ring, bright, pick]: readonly [number, number, number]) {
  const period = Math.round(ctx.sampleRate / f);
  const len = Math.ceil(ctx.sampleRate * (ring + 0.2));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const y = buf.getChannelData(0);
  const burst = new Float32Array(period);
  let low = 0;
  for (let i = 0; i < period; i++) {
    low += (Math.random() * 2 - 1 - low) * (0.08 + bright * 0.92);
    burst[i] = low;
  }
  const tap = Math.max(1, Math.floor(period * pick));
  let peak = 1e-6;
  for (let i = 0; i < period; i++) {
    y[i] = burst[i]! - burst[(i + tap) % period]! * 0.8;
    peak = Math.max(peak, Math.abs(y[i]!));
  }
  for (let i = 0; i < period; i++) y[i]! /= peak;
  const mix = damping(bright);
  const loss = Math.pow(0.001, 1 / (ring * f));
  for (let i = period; i < len; i++) y[i] = loss * (y[i - period]! * (1 - mix) + y[Math.max(0, i - period - 1)]! * mix);
  return buf;
}

function impulse(ctx: BaseAudioContext, seconds: number) {
  const len = Math.ceil(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buf.getChannelData(c);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(0.001, i / len);
  }
  return buf;
}

function curve(drive: number, crush: number) {
  const out = new Float32Array(2049);
  for (let i = 0; i < out.length; i++) {
    let x = i / 1024 - 1;
    if (drive) x = Math.tanh(x * drive) / Math.tanh(drive);
    if (crush) x = Math.round(x * crush) / crush;
    out[i] = x;
  }
  return out;
}

/** Plays one piece at a time, crossfading between them. */
export class Synth {
  private readonly out: AudioNode;
  private readonly strings = new Map<string, AudioBuffer>();
  private readonly rooms = new Map<number, AudioBuffer>();
  private current?: Performance;
  private timer = 0;

  constructor(
    private readonly ctx: BaseAudioContext,
    destination: AudioNode,
    private readonly noise: AudioBuffer,
  ) {
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -10;
    limiter.ratio.value = 8;
    limiter.attack.value = 0.004;
    limiter.release.value = 0.16;
    // Attacks quicker than the limiter are rounded off rather than clipped.
    const ceiling = ctx.createWaveShaper();
    const shape = new Float32Array(2049);
    for (let i = 0; i < shape.length; i++) shape[i] = Math.tanh((i / 1024 - 1) * 1.25);
    ceiling.curve = shape;
    limiter.connect(ceiling).connect(destination);
    this.out = limiter;
  }

  /** `fresh` is false when something else is still fading out and this should wait its turn. */
  play(song: PieceSong, fresh = true) {
    if (this.current?.song.id === song.id) return;
    const t = this.ctx.currentTime;
    const start = t + (this.current || !fresh ? 0.35 : 0.08);
    this.current?.stop(t);
    this.current = new Performance(this.ctx, this.out, this.noise, this.strings, this.rooms, song, start);
    if (!this.timer) this.timer = window.setInterval(() => this.schedule(), 25);
  }

  stop() {
    this.current?.stop(this.ctx.currentTime);
    this.current = undefined;
    clearInterval(this.timer);
    this.timer = 0;
  }

  private schedule() {
    this.current?.run(this.ctx.currentTime + 0.15);
  }
}
