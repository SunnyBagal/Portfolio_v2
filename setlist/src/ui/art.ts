// Generated artwork. The original site uses photos and Behance shots; these stand in
// with drawings of the actual projects so nothing here is borrowed imagery.

const C = {
  lime: '#d9f73f',
  pink: '#ec1e8c',
  red: '#e3232b',
  cyan: '#35c5ec',
  green: '#46f080',
  orange: '#efa12f',
  paper: '#e8e5de',
  ink: '#141416',
};

/** Shown in the hero polaroid until public/sunny.jpg exists. */
export const photoPlaceholder = `
<svg viewBox="0 0 340 368" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Photo">
  <defs>
    <linearGradient id="pp-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcdcd6"/><stop offset="1" stop-color="#a9a9a2"/></linearGradient>
    <linearGradient id="pp-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2c31"/><stop offset="1" stop-color="#16171a"/></linearGradient>
  </defs>
  <rect width="340" height="368" fill="url(#pp-bg)"/>
  <rect x="0" y="0" width="340" height="40" fill="#c9c9c2"/>
  <g opacity=".9">
    <rect x="22" y="70" width="110" height="130" fill="#f4f4f0" stroke="#bbb"/>
    <text x="34" y="96" font-family="Bakbak One" font-size="16" fill="#333">WS · SYNC</text>
    <rect x="34" y="108" width="26" height="22" fill="${C.lime}"/><rect x="66" y="108" width="26" height="22" fill="${C.pink}"/>
    <rect x="34" y="138" width="26" height="22" fill="${C.cyan}"/><rect x="66" y="138" width="26" height="22" fill="${C.orange}"/>
    <rect x="98" y="138" width="26" height="22" fill="${C.lime}"/>
    <rect x="230" y="64" width="28" height="24" fill="${C.pink}" transform="rotate(-6 244 76)"/>
    <rect x="266" y="70" width="28" height="24" fill="${C.lime}" transform="rotate(5 280 82)"/>
  </g>
  <circle cx="186" cy="150" r="56" fill="#24252a"/>
  <path d="M70 368c4-92 52-138 116-138s112 46 116 138Z" fill="url(#pp-body)"/>
  <path d="M150 238l36 52 36-52" fill="none" stroke="#e8e5de" stroke-width="10"/>
</svg>`;

/** Duotone, halftoned single covers. */
export function coverArt(kind: 'hound' | 'plan' | 'replay', hue: 'pink' | 'lime' | 'cyan') {
  const bg = C[hue];
  const dark = hue === 'lime' ? '#5b6b07' : hue === 'pink' ? '#5c0634' : '#0b4d60';
  const id = `ht-${kind}`;
  const halftone = `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.6" fill="${dark}" opacity=".55"/></pattern>`;
  const big = (text: string, size: number, y: number) => `<text x="236" y="${y}" text-anchor="end" font-family="Bakbak One" font-size="${size}" fill="${dark}">${text}</text>`;
  let shapes = '';
  if (kind === 'hound') {
    // A nose on a trail of nodes.
    shapes = `<path d="M30 210c50-10 60-60 110-60s60 40 110 30" fill="none" stroke="${dark}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
      ${[[40, 208], [100, 160], [160, 152], [215, 178]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${dark}"/>`).join('')}
      <circle cx="128" cy="104" r="42" fill="${dark}"/><circle cx="128" cy="104" r="13" fill="${bg}"/>${big('4 / 20', 40, 46)}`;
  } else if (kind === 'plan') {
    // A query plan: the planner took the left branch and struck out the index on the right.
    const node = (x: number, y: number, w: number, text: string) =>
      `<rect x="${x}" y="${y}" width="${w}" height="32" rx="5" fill="${dark}"/><text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="13" fill="${bg}">${text}</text>`;
    shapes = `<path d="M128 122v22M66 172v-14h124v14M128 144v14" fill="none" stroke="${dark}" stroke-width="5"/>
      ${node(92, 92, 72, 'Limit')}${node(22, 172, 88, 'Seq Scan')}${node(142, 172, 96, 'HNSW index')}
      <path d="M136 210 244 166" stroke="${bg}" stroke-width="11"/><path d="M136 210 244 166" stroke="${dark}" stroke-width="5"/>${big('SEQ SCAN', 38, 72)}`;
  } else {
    // A timeline scrubber, its playhead stuck halfway.
    shapes = `${Array.from({ length: 11 }, (_, i) => `<rect x="${26 + i * 20}" y="${i % 5 ? 188 : 180}" width="4" height="${i % 5 ? 12 : 20}" fill="${dark}"/>`).join('')}
      <rect x="24" y="152" width="208" height="14" rx="7" fill="${dark}" opacity=".45"/><rect x="24" y="152" width="104" height="14" rx="7" fill="${dark}"/>
      <rect x="125" y="104" width="6" height="104" fill="${dark}"/><path d="M106 88h44v22l-22 20-22-20Z" fill="${dark}"/><rect x="119" y="95" width="6" height="18" fill="${bg}"/><rect x="131" y="95" width="6" height="18" fill="${bg}"/>${big('REPLAY', 40, 68)}`;
  }
  return `<svg viewBox="0 0 256 256" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${halftone}</defs><rect width="256" height="256" fill="${bg}"/><rect width="256" height="256" fill="url(#${id})"/>${shapes}</svg>`;
}

/** Concentric rings for an open record's front cover. */
export function recordFront(fg: string) {
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${fg}" stroke-opacity=".55" stroke-width="3"><circle cx="122" cy="96" r="70"/><circle cx="122" cy="96" r="52"/></g><circle cx="122" cy="96" r="34" fill="${fg}" fill-opacity=".45"/></svg>`;
}

export function sprayCan(color: string, rainbow = false) {
  const body = rainbow
    ? `<linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.pink}"/><stop offset=".33" stop-color="${C.orange}"/><stop offset=".66" stop-color="${C.lime}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>`
    : '';
  const fill = rainbow ? 'url(#rb)' : color;
  return `<svg viewBox="0 0 26 40" aria-hidden="true"><defs>${body}<linearGradient id="shine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>
    <rect x="10" y="1" width="6" height="5" rx="1.5" fill="#d8d8d8"/><path d="M6 9c0-3 3-4 7-4s7 1 7 4Z" fill="#bfbfbf"/>
    <rect x="4" y="9" width="18" height="30" rx="4" fill="${fill}"/><rect x="4" y="9" width="18" height="30" rx="4" fill="url(#shine)"/>
    <rect x="4" y="15" width="18" height="2" fill="#000" opacity=".2"/></svg>`;
}

export const tonearm = `
<svg viewBox="0 0 70 200" aria-hidden="true">
  <circle cx="35" cy="18" r="16" fill="#2a2b31" stroke="#3c3d44" stroke-width="2"/>
  <circle cx="35" cy="18" r="8" fill="#cfcfd4"/>
  <path d="M35 22 L35 130 L22 168" fill="none" stroke="#c9c9ce" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="8" y="160" width="22" height="30" rx="3" fill="${C.red}" transform="rotate(30 19 175)"/>
</svg>`;
