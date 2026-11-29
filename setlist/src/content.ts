// All copy for the Setlist portfolio lives here. Lines still to be written are TODO comments,
// so nothing unfinished reaches the page.

import { projectPieces, recordPieces, sectionPieces, singlePieces, trackPieces } from './tunes';
import type { Piece } from './ui/synth';

export interface Link {
  readonly href: string;
  readonly text: string;
}
export interface Strong {
  readonly strong: string;
}
export type Inline = string | Link | Strong;
/** A paragraph or fact: plain text, or a run of inline pieces. */
export type Rich = string | readonly Inline[];

const link = (href: string, text: string): Link => ({ href, text });
const b = (strong: string): Strong => ({ strong });

/**
 * A tune played by the generative jazz band in ui/music.ts: the preview, about, skills and
 * contact sections. Everything else plays a piece from tunes.ts.
 * changes: bars separated by "|", one or two chords per bar (two split the bar in half).
 * Chord qualities: maj7 maj9 maj7#11 69 m7 m9 m11 m6 m7b5 9 13 7b9 7#9 7alt sus.
 */
export interface Tune {
  readonly title: string;
  readonly bpm: number;
  readonly feel: 'swing' | 'boombap' | 'bossa' | 'ballad' | 'ambient';
  readonly lead: 'vibes' | 'horn' | 'flute' | 'keys';
  readonly changes: string;
  /** How busy the melody is, 0..1. */
  readonly density?: number;
  /** Low-pass cutoff in Hz: lower is dustier. */
  readonly tone?: number;
  /** Vinyl crackle, 0..1. */
  readonly crackle?: number;
}

export type Hue = 'lime' | 'pink' | 'red' | 'cyan' | 'green' | 'orange' | 'paper' | 'ink' | 'navy';

export const person = {
  name: 'Sunny Bagal',
  handle: 'Sunny',
  email: 'sunnybagal.1110@gmail.com',
  github: 'https://github.com/SunnyBagal',
  githubLabel: 'github.com/SunnyBagal',
  location: 'Navi Mumbai',
  /** In public/. Set showResume to false to hide both Resume buttons; delete the file too to take it offline. */
  resume: '/Sunny_Bagal_Resume.pdf',
  showResume: true,
};

/** Each section's background tune, matched to what the section is about. */
export const sectionTunes: { [id: string]: Tune | Piece } = {
  // Bright, head-nodding welcome: major key, boom-bap pocket, vibes on top.
  preview: { title: 'Hey Yo (Intro)', bpm: 90, feel: 'boombap', lead: 'vibes', changes: 'Fmaj9 | E7#9 | Am9 | Gm9 C13', density: 0.45, tone: 6000 },
  // Going one level down: a deep modal minor vamp that slips a half step and back.
  about: { title: 'The Layer Below', bpm: 78, feel: 'swing', lead: 'keys', changes: 'Dm9 | Dm9 | Ebmaj7#11 | Dm9', density: 0.3, tone: 4200 },
  // Playful stickers: bouncy bossa, bright major, flute.
  skills: { title: 'Stick ’Em Up', bpm: 104, feel: 'bossa', lead: 'flute', changes: 'Gmaj9 | Am9 D13 | Bm7 E7b9 | Am9 D13', density: 0.55, tone: 6500 },
  // Closing the set: warm, open, inviting.
  contact: { title: 'Next Set', bpm: 80, feel: 'swing', lead: 'horn', changes: 'D69 | Bm9 | Em9 | A13', density: 0.4, tone: 5000 },
  // These four, and every disc in them, have their own genre: see tunes.ts.
  ...sectionPieces,
};

export const nav = [
  { id: 'preview', label: 'The Preview' },
  { id: 'trajectory', label: 'Trajectory' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'stories', label: 'Stories' },
  { id: 'contact', label: 'Contact' },
] as const;

export interface HeroSticker {
  readonly text: string;
  readonly hue: Hue;
  readonly font: 'marker' | 'display' | 'mono';
  readonly x: string;
  readonly y: string;
  readonly r: number;
  readonly wideOnly?: boolean;
  readonly href?: string;
  /** Placed against the polaroid instead of the whole hero, so it follows it on small screens. */
  readonly onPolaroid?: boolean;
}

/** Spare text for the first lime sticker. */
export const ALT_STICKER_TEXT = 'I BENCHMARK MY OWN WORK, BLIND';

export const hero = {
  greeting: 'HELLO',
  callMe: 'my name is',
  title: ['Backend engineer', 'who goes', 'one level down'] as const,
  tags: ['Raw WebSockets', 'pgvector', 'BullMQ', 'Drizzle', 'AI code review'],
  intro:
    '2026 Computer Engineering grad, NMIMS Navi Mumbai. I reach for the layer under the abstraction: raw ws over Socket.IO, my own RAG over LangChain, raw Canvas 2D over a drawing library. Most recently I built TraceHound, an AI PR reviewer, tested it blind against Greptile and CodeRabbit on 20 real bugs, and published the result, loss included. If your problem lives one level down, let’s build it.',
  story: { text: 'Read the TraceHound story', href: '#story-tracehound' },
  /** Drop a photo at public/sunny.jpg and it replaces the stand-in art. */
  photo: '/sunny.jpg',
  stickers: [
    { text: 'SUNNY', hue: 'paper', font: 'marker', x: '-2%', y: '6%', r: -6 },
    { text: 'LOST 12–4 TO GREPTILE.\nPUBLISHED IT.', hue: 'lime', font: 'display', x: '43%', y: '3%', r: -5, wideOnly: true, href: '#story-tracehound' },
    { text: 'OPEN TO SDE-1 ROLES', hue: 'cyan', font: 'display', x: '60%', y: '5%', r: 3, onPolaroid: true },
    { text: 'NAVI MUMBAI → ANYWHERE', hue: 'pink', font: 'display', x: '-10%', y: '72%', r: -9, onPolaroid: true },
    { text: 'SET LOCAL enable_seqscan = off', hue: 'red', font: 'mono', x: '46%', y: '36%', r: 4, wideOnly: true },
  ] as HeroSticker[],
  stats: [
    { value: 3, suffix: '', label: 'Apps live in production', hue: 'red' },
    { value: 4, suffix: '', label: 'Engineers led at InteleCorp', hue: 'orange' },
    { value: 29, suffix: '', label: 'PRs in my blind code-review benchmark', hue: 'green' },
    { value: 238, suffix: '', label: 'of 4,094 · HackerRank Orchestrate', hue: 'cyan' },
  ] as { value: number; suffix: string; label: string; hue: Hue }[],
  tape: [
    'TraceHound',
    'AI code review',
    'Blind benchmarks',
    'Raw WebSockets',
    'Op-log undo',
    'Hybrid retrieval',
    'pgvector',
    'BullMQ',
    'Geospatial',
    'Canvas 2D',
    'Drizzle',
  ],
};

export const about = {
  heading: 'From the idea to',
  script: 'the layer below',
  columns: [
    [
      'Backend engineer graduating in 2026 from NMIMS Navi Mumbai. As Technical Head at InteleCorp Software India I led ',
      b('4 engineers for 4 months'),
      ' building GeoGrid, a geospatial lead-generation platform.',
    ],
    [
      'On my own I built a collaborative whiteboard on raw WebSockets and Canvas 2D, a RAG link organizer with hybrid retrieval, a repo-graph repair agent that became a PR reviewer, and ML image compression research. ',
      b('I like knowing what the library is doing for me.'),
    ],
  ] as Rich[],
  pills: [
    'Raw WebSockets',
    'Canvas 2D',
    'Custom RAG pipelines',
    'Hybrid retrieval',
    'Drizzle',
    'Leading small teams',
  ],
  note: {
    title: 'Open to backend roles in Bangalore',
    body: 'Graduating 2026. Based in Navi Mumbai and happy to relocate to Bangalore.',
    cta: 'Let’s talk',
  },
};

export interface Track {
  readonly side: string;
  readonly name: string;
  readonly role: string;
  readonly when: Rich;
  readonly cardTitle: string;
  readonly cardMeta: string;
  readonly bullets: readonly Rich[];
  readonly tune: Piece;
}

export const trajectory = {
  intro: [
    'Every project, every team and every dead end added something to the way I think. Some tracks were hits. Others left lessons. ',
    b('Press play on my story.'),
  ] as Rich,
  bpm: 90,
  tracks: [
    {
      side: 'A1',
      name: 'InteleCorp Software India',
      role: 'Technical Head (internship)',
      when: '4 months',
      tune: trackPieces.A1,
      cardTitle: 'Technical Head',
      cardMeta: 'InteleCorp Software India · Internship · 4 months',
      bullets: [
        ['Led a team of ', b('4 engineers'), ' for ', b('4 months'), '.'],
        ['Built ', b('GeoGrid'), ', a geospatial lead-generation platform.'],
        // TODO: 'Lesson: …' the lesson you took from leading the team
      ],
    },
    {
      side: 'A2',
      name: 'Linea',
      role: 'Collaborative whiteboard',
      when: 'Live',
      tune: trackPieces.A2,
      cardTitle: 'Linea',
      cardMeta: 'Side project · Live',
      bullets: [
        ['A collaborative whiteboard on ', b('raw WebSockets'), ' and ', b('Canvas 2D'), '.'],
        'No Socket.IO and no canvas library: the sync and the drawing are both written by hand.',
        ['Live at ', link('https://linea.sunnybagal.com', 'linea.sunnybagal.com')],
      ],
    },
    {
      side: 'B1',
      name: 'Recall',
      role: 'RAG link organizer',
      when: 'Live',
      tune: trackPieces.B1,
      cardTitle: 'Recall',
      cardMeta: 'Side project · Live',
      bullets: [
        ['A link organizer built on ', b('RAG with hybrid retrieval'), '.'],
        'Custom retrieval pipeline, no LangChain.',
        ['Live at ', link('https://recall.sunnybagal.com', 'recall.sunnybagal.com')],
      ],
    },
    {
      side: 'B2',
      name: 'TraceHound',
      role: 'AI pull-request reviewer',
      when: 'Live',
      tune: trackPieces.B2,
      cardTitle: 'TraceHound',
      cardMeta: 'Side project · Live',
      bullets: [
        ['Started as a ', b('repo graph plus repair agent'), '.'],
        ['On ', b('day 5'), ' I found CodeRabbit and Greptile already covered most of it.'],
        ['Kept going. On ', b('day 8'), ' I pivoted it into an AI PR reviewer, then ', b('tested it blind against both'), ' and published the result, loss included.'],
      ],
    },
    {
      side: 'B3',
      name: 'NeuralCompress',
      role: 'ML image compression research',
      when: 'Research',
      tune: trackPieces.B3,
      cardTitle: 'NeuralCompress',
      cardMeta: 'Research',
      bullets: [
        ['Research into ', b('machine-learned image compression'), '.'],
        // TODO: 'Result: …' what the research found
      ],
    },
    {
      side: 'B4',
      name: 'The Gmail tracker',
      role: 'Tool built out of a job hunt',
      when: '2–3 weeks',
      tune: trackPieces.B4,
      cardTitle: 'The Gmail tracker',
      cardMeta: 'Side project · Job hunt',
      bullets: [
        ['Sent ', b('100–130 applications in 2–3 weeks'), ' with no tracker.'],
        ['Around ', b('30 rejections'), ' later, I built a tracker from my Gmail.'],
        // TODO: 'Lesson: …' the lesson from the application sprint
      ],
    },
  ] as Track[],
};

export interface Project {
  readonly id: 'linea' | 'recall' | 'tracehound';
  readonly kicker: string;
  readonly overlay: string;
  readonly title: string;
  readonly meta: string;
  readonly href: string;
  readonly frame: Hue;
  readonly tilt: number;
  readonly tune: Piece;
}

export const portfolio = {
  intro: [
    'From hand-rolled sync over WebSockets to retrieval without a framework. ',
    b('The library is the medium. Understanding it is the goal.'),
  ] as Rich,
  projects: [
    {
      id: 'linea',
      kicker: 'Raw ws · Canvas 2D',
      tune: projectPieces.linea,
      overlay: 'Whiteboard',
      title: 'Linea',
      meta: 'Live · linea.sunnybagal.com',
      href: 'https://linea.sunnybagal.com',
      frame: 'lime',
      tilt: -3,
    },
    {
      id: 'recall',
      kicker: 'RAG · Hybrid retrieval',
      tune: projectPieces.recall,
      overlay: 'Link Organizer',
      title: 'Recall',
      meta: 'Live · recall.sunnybagal.com',
      href: 'https://recall.sunnybagal.com',
      frame: 'ink',
      tilt: 2,
    },
    {
      id: 'tracehound',
      kicker: 'AI code review · Blind benchmark',
      tune: projectPieces.tracehound,
      overlay: 'PR Reviewer',
      title: 'TraceHound',
      meta: 'Live · tracehound-tau.vercel.app',
      href: 'https://tracehound-tau.vercel.app',
      frame: 'orange',
      tilt: -1.5,
    },
  ] as Project[],
  allLabel: 'See everything on GitHub',
  /** The logo strip: places and projects, set as wordmarks. */
  marks: ['NMIMS', 'InteleCorp', 'GeoGrid', 'Linea', 'Recall', 'TraceHound', 'NeuralCompress'],
};

export interface Sticker {
  readonly text: string;
  readonly hue: Hue;
  readonly shape: 'rect' | 'pill' | 'circle';
  readonly font: 'display' | 'marker';
  /** Position in % of the board, rotation in degrees. Anything that would hang off the edge is pulled back in. */
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly w?: number;
}

export const skills = {
  intro: 'Every sticker is a skill. Drag them, rearrange them, stick them wherever you like.',
  reset: 'Re-stick',
  stickers: [
    { text: 'Backend engineering', hue: 'lime', shape: 'rect', font: 'display', x: 0.8, y: 6.3, r: -6 },
    { text: 'TypeScript', hue: 'cyan', shape: 'rect', font: 'display', x: 20.1, y: 8, r: -4 },
    { text: 'Node.js', hue: 'green', shape: 'pill', font: 'display', x: 32, y: 5.3, r: 5 },
    { text: 'Raw WebSockets', hue: 'cyan', shape: 'pill', font: 'display', x: 41.6, y: 8.7, r: 5 },
    { text: 'PostgreSQL', hue: 'paper', shape: 'rect', font: 'display', x: 58, y: 7, r: 3 },
    { text: 'Redis', hue: 'red', shape: 'pill', font: 'display', x: 70.6, y: 4.8, r: -6 },
    { text: 'Hybrid retrieval', hue: 'pink', shape: 'circle', font: 'display', x: 78.5, y: 2.3, r: 0 },
    { text: 'BullMQ', hue: 'orange', shape: 'pill', font: 'display', x: 89.3, y: 5.8, r: 6 },
    { text: 'pgvector', hue: 'lime', shape: 'pill', font: 'display', x: 0.8, y: 23.6, r: -3 },
    { text: '• Going one level down', hue: 'paper', shape: 'rect', font: 'marker', x: 13.7, y: 20.1, r: 8, w: 230 },
    { text: 'Python', hue: 'orange', shape: 'rect', font: 'display', x: 37.1, y: 24.3, r: 4 },
    { text: 'SQL', hue: 'pink', shape: 'circle', font: 'display', x: 48.5, y: 17.4, r: -5 },
    { text: 'Canvas 2D', hue: 'green', shape: 'rect', font: 'display', x: 61.3, y: 20.4, r: -3 },
    { text: 'JavaScript', hue: 'lime', shape: 'rect', font: 'display', x: 74.8, y: 23.1, r: 3 },
    { text: 'Express', hue: 'paper', shape: 'pill', font: 'display', x: 88.9, y: 21.4, r: -4 },
    { text: 'Drizzle ORM', hue: 'red', shape: 'pill', font: 'display', x: 0.8, y: 39.2, r: 4 },
    { text: 'Bun', hue: 'pink', shape: 'pill', font: 'display', x: 13.3, y: 36.5, r: 7 },
    { text: 'REST APIs', hue: 'cyan', shape: 'rect', font: 'display', x: 19.5, y: 39.9, r: -3 },
    { text: '• Custom RAG', hue: 'orange', shape: 'rect', font: 'marker', x: 29.8, y: 38.2, r: -9 },
    { text: 'SSE', hue: 'green', shape: 'pill', font: 'display', x: 45.2, y: 36, r: -7 },
    { text: 'OAuth 2.0', hue: 'red', shape: 'rect', font: 'display', x: 51.1, y: 38.7, r: 4 },
    { text: 'Real-time sync', hue: 'cyan', shape: 'circle', font: 'display', x: 61.5, y: 31.9, r: 0 },
    { text: 'Full-text search', hue: 'green', shape: 'rect', font: 'display', x: 71.7, y: 37.5, r: -4 },
    { text: 'MongoDB', hue: 'lime', shape: 'pill', font: 'display', x: 87.9, y: 39.2, r: 5 },
    { text: 'Geospatial platforms', hue: 'paper', shape: 'rect', font: 'display', x: 0.8, y: 55.5, r: -2 },
    { text: '• Embeddings', hue: 'paper', shape: 'rect', font: 'marker', x: 24, y: 53.8, r: -5 },
    { text: 'LLM APIs', hue: 'pink', shape: 'pill', font: 'display', x: 41.5, y: 51.6, r: 4 },
    { text: 'Leading small teams', hue: 'lime', shape: 'pill', font: 'display', x: 54.2, y: 54.3, r: 10 },
    { text: 'Docker', hue: 'cyan', shape: 'pill', font: 'display', x: 76.3, y: 52.6, r: -5 },
    { text: 'AWS', hue: 'orange', shape: 'circle', font: 'display', x: 88.1, y: 48, r: 4 },
    { text: '• Repo graphs', hue: 'pink', shape: 'rect', font: 'marker', x: 0.8, y: 67.7, r: -4, w: 220 },
    { text: 'GitHub Actions', hue: 'paper', shape: 'rect', font: 'display', x: 21.2, y: 71.1, r: 3 },
    { text: 'ML image compression', hue: 'lime', shape: 'circle', font: 'display', x: 36.3, y: 64.2, r: 0 },
    { text: 'Linux', hue: 'green', shape: 'pill', font: 'display', x: 47.1, y: 67.2, r: -6 },
    { text: 'Code review agents', hue: 'red', shape: 'rect', font: 'display', x: 55.2, y: 69.9, r: -5 },
    { text: 'Vitest', hue: 'lime', shape: 'pill', font: 'display', x: 73.9, y: 68.2, r: 6 },
    { text: 'Shipping anyway', hue: 'green', shape: 'pill', font: 'display', x: 82.5, y: 68.7, r: 3 },
    { text: '• Load testing', hue: 'cyan', shape: 'rect', font: 'marker', x: 0.8, y: 83.3, r: 4 },
    { text: '• Building my own tools', hue: 'cyan', shape: 'rect', font: 'marker', x: 16.6, y: 85.8, r: -6, w: 240 },
    { text: 'React', hue: 'cyan', shape: 'circle', font: 'display', x: 38.6, y: 79, r: -3 },
    { text: 'Lower-level tools', hue: 'green', shape: 'rect', font: 'display', x: 49, y: 82.8, r: 3 },
    { text: 'Next.js', hue: 'paper', shape: 'pill', font: 'display', x: 66.7, y: 85.5, r: 5 },
    { text: 'Benchmarks', hue: 'pink', shape: 'pill', font: 'display', x: 75.7, y: 83.8, r: -4 },
    { text: 'Tailwind', hue: 'pink', shape: 'rect', font: 'display', x: 88.5, y: 84.3, r: -4 },
  ] as Sticker[],
};

export type Pattern = 'solid' | 'stripes' | 'bars' | 'rings' | 'dots' | 'checks';

export interface CrateRecord {
  readonly spine: string;
  readonly year: string;
  readonly title: string;
  readonly where: string;
  readonly body: Rich;
  readonly hue: Hue;
  readonly ink: Hue;
  readonly pattern: Pattern;
  readonly tune: Piece;
}

export const education = {
  dig: 'Diggin’ in the crates.',
  intro: [
    ' Every record holds something I learned. One came with a degree. The rest I taught myself by building, and a few reminded me that ',
    b('sometimes you have to go down a level to move forward.'),
  ] as Rich,
  label: 'Sunny · Records',
  records: [
    {
      spine: '2026',
      year: '2026',
      tune: recordPieces['2026'],
      title: 'B.Tech, Computer Engineering',
      where: 'NMIMS Navi Mumbai',
      body: 'Bachelor of Technology in Computer Engineering. GPA 7.38 / 10 (2.95 / 4.0).',
      hue: 'lime',
      ink: 'ink',
      pattern: 'rings',
    },
    {
      spine: 'LEAD',
      year: 'Internship',
      tune: recordPieces.LEAD,
      title: 'Leading four engineers',
      where: 'InteleCorp Software India',
      // TODO: add what leading taught you
      body: 'Four months as Technical Head, building GeoGrid with a team of four.',
      hue: 'pink',
      ink: 'ink',
      pattern: 'stripes',
    },
    {
      spine: 'WS',
      year: 'Self-taught',
      tune: recordPieces.WS,
      title: 'Raw WebSockets & Canvas 2D',
      where: 'Linea',
      body: 'Real-time collaboration written against the bare ws library and the Canvas 2D API, with no framework doing the sync or the drawing.',
      hue: 'cyan',
      ink: 'ink',
      pattern: 'solid',
    },
    {
      spine: 'RAG',
      year: 'Self-taught',
      tune: recordPieces.RAG,
      title: 'Retrieval without a framework',
      where: 'Recall',
      body: 'A RAG pipeline with hybrid retrieval, written from scratch without LangChain.',
      hue: 'red',
      ink: 'paper',
      pattern: 'bars',
    },
    {
      spine: 'AGENT',
      year: 'Self-taught',
      tune: recordPieces.AGENT,
      title: 'Repo graphs & review agents',
      where: 'TraceHound',
      body: 'A repo graph and repair agent, later turned into a PR reviewer scored on a public code-review benchmark.',
      hue: 'paper',
      ink: 'red',
      pattern: 'solid',
    },
    {
      spine: 'ML',
      year: 'Research',
      tune: recordPieces.ML,
      title: 'ML image compression',
      where: 'NeuralCompress',
      // TODO: add what you studied or found
      body: 'Research into machine-learned image compression.',
      hue: 'green',
      ink: 'ink',
      pattern: 'dots',
    },
    {
      spine: 'GEO',
      year: 'Internship',
      tune: recordPieces.GEO,
      title: 'Geospatial lead generation',
      where: 'GeoGrid',
      body: 'A geospatial lead-generation platform, built during the InteleCorp internship.',
      hue: 'orange',
      ink: 'ink',
      pattern: 'checks',
    },
  ] as CrateRecord[],
};

export interface Single {
  /** Opens at #story-<slug>. */
  readonly slug: string;
  readonly side: string;
  readonly cover: 'pink' | 'lime' | 'cyan';
  readonly art: 'hound' | 'plan' | 'replay';
  readonly meta: string;
  readonly title: string;
  readonly blurb: Rich;
  readonly tags: readonly string[];
  readonly notes: readonly string[];
  readonly links: readonly Link[];
  readonly tune: Piece;
}

export const stories = {
  intro: 'Three times the plan broke. Side A.',
  read: 'Read liner notes',
  more: 'More on GitHub',
  singles: [
    {
      slug: 'tracehound',
      side: 'Side A · 1',
      cover: 'lime',
      art: 'hound',
      meta: 'Story · TraceHound',
      tune: singlePieces.tracehound,
      title: 'I lost 12–4 to Greptile. Then I published the scoreboard.',
      blurb: '29 fresh PRs, 20 real bugs, one blind run. My AI reviewer caught 4. Greptile caught 12.',
      tags: ['tracehound', 'benchmarks', 'ai-code-review'],
      notes: [
        'Five days into building an AI pull-request reviewer, I found out CodeRabbit and Greptile had already shipped the idea. I kept going, and on day 8 I pivoted to the one thing I could still do better than a pitch deck: measure honestly.',
        'I built TraceHound by orchestrating coding agents rather than typing it myself. That’s exactly why I needed a judge that didn’t trust them.',
        'The test: 29 fresh TypeScript PRs from Medusa, Payload, Twenty and BullMQ. 20 had a real bug that a later merged fix repaired. One 72-hour window, one run, every catch checked by hand, blind to which tool wrote the comment.',
        'Result: Greptile 12/20, CodeRabbit 10/20, TraceHound 4/20. TraceHound was by far the quietest: 2 comments on the 9 bug-free PRs vs 13 and 15. But low noise only counts once you catch bugs.',
        'What I took away: the repo graph I built first showed no measurable lift, and the final reviewer didn’t use it at all. Cost was never the constraint (~$0.06 per PR). Agents can build a product; only a blind benchmark tells you if it’s any good.',
        'Greptile’s CEO followed me after I posted the result.',
      ],
      links: [
        link('https://github.com/SunnyBagal/TraceHound/blob/main/docs/bench/ts-heldout.md', 'Benchmark write-up'),
        link('https://github.com/SunnyBagal/TraceHound', 'Repo'),
        // TODO: link to the X post
      ],
    },
    {
      slug: 'recall',
      side: 'Side A · 2',
      cover: 'pink',
      art: 'plan',
      meta: 'Story · Recall',
      tune: singlePieces.recall,
      title: 'Postgres had my index and refused to use it.',
      blurb: 'The planner kept choosing a sequential scan over my vector index. One line fixed it, until it didn’t.',
      tags: ['recall', 'postgres', 'pgvector'],
      notes: [
        'Recall is my RAG link organizer: pgvector + full-text hybrid search, a BullMQ ingestion pipeline, and streamed answers with citations.',
        'Vector search was slow, and EXPLAIN showed why: at ~10k rows the planner’s cost model underestimated the HNSW index and picked a sequential scan.',
        'I forced it with SET LOCAL enable_seqscan = off, scoped to the transaction so it can’t leak into other queries on a pooled connection.',
        'Then I moved keyword search from ILIKE to tsvector/GIN. When I re-benchmarked, one override wasn’t enough anymore: bitmap scans and sorts had to be switched off too.',
        'Lesson: a planner hint is a claim about today’s data. Mine had to be re-checked twice.',
        // TODO: numbers, once speed and recall@10 have been re-measured together
      ],
      links: [link('https://recall.sunnybagal.com', 'Live'), link('https://github.com/SunnyBagal/Recall', 'Repo')],
    },
    {
      slug: 'linea',
      side: 'Side A · 3',
      cover: 'cyan',
      art: 'replay',
      meta: 'Story · Linea',
      tune: singlePieces.linea,
      title: 'I built a time machine. It trapped my users.',
      blurb: 'Linea’s time-travel replay worked every time I tried it. The first people I shared it with got stuck inside it.',
      tags: ['linea', 'realtime', 'websockets'],
      notes: [
        'Linea is a multiplayer whiteboard built on an append-only op log. Every stroke gets a per-room sequence number, undo is just another op (the inverse) sent like any other, and time travel is replaying a prefix of the log.',
        'Hydration started out quadratic. Folding the log once made it linear.',
        'I shared it, and people liked it. Then they hit the bug I never had: enter time travel, canvas clicks do nothing, and the only way out is a menu. They also asked for live cursors with names and editable shapes, things I hadn’t thought to build.',
        'Lesson: I’d tested the feature; they tested the way out of it.',
      ],
      links: [link('https://linea.sunnybagal.com', 'Live'), link('https://github.com/SunnyBagal/Linea', 'Repo')],
    },
  ] as Single[],
  sideB: {
    heading: 'Side B',
    rows: [
      {
        label: 'Story · GeoGrid',
        title: 'The Google Maps key never came.',
        blurb: 'Led a 4-engineer intern team building geospatial lead-gen on OpenStreetMap, with recursive grid subdivision to get past per-query result caps.',
      },
      {
        label: 'Story · Job hunt',
        title: '100+ applications, no tracker.',
        blurb: 'I applied first and organised later, so I built a tracker from my own Gmail: company, role, portal, reply, status.',
      },
      { label: 'Story · HackerRank Orchestrate', title: '24 hours, solo, AI agents.', blurb: 'Finished 238th of 4,094.' },
    ],
  },
};

export const contact = {
  lines: [
    [
      { t: 'Build ', script: false },
      { t: 'the', script: true },
    ],
    [
      { t: 'next set', script: true },
      { t: '?', script: false },
    ],
  ],
  body: [
    'A backend problem nobody has managed to crack? A system that needs someone to go one level down? A team in Bangalore that needs another engineer? ',
    b('Let’s talk.'),
  ] as Rich,
  copy: 'Copy email',
  copied: 'Copied!',
  wall: {
    hint: 'Leave your tag here',
    download: 'Take your tag',
  },
};

export const footer = {
  blurb: 'Backend engineering that goes one level down. From the abstraction to the layer below.',
  setlist: 'Setlist',
  talk: 'Let’s talk',
  copyright: `© ${new Date().getFullYear()} Sunny Bagal · Navi Mumbai`,
  top: 'Back to top',
};
