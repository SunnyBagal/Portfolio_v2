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
<svg viewBox="0 0 340 368" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Photo placeholder">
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
  <rect x="58" y="300" width="224" height="40" rx="6" fill="#141416" opacity=".85"/>
  <text x="170" y="318" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="11" fill="${C.lime}">PLACEHOLDER</text>
  <text x="170" y="332" text-anchor="middle" font-family="Archivo" font-size="10" fill="#ddd">drop your photo at public/sunny.jpg</text>
</svg>`;

/** Duotone, halftoned single covers. */
export function coverArt(kind: 'inbox' | 'hound' | 'wave', hue: 'pink' | 'lime' | 'cyan') {
  const bg = C[hue];
  const dark = hue === 'lime' ? '#5b6b07' : hue === 'pink' ? '#5c0634' : '#0b4d60';
  const id = `ht-${kind}`;
  const halftone = `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.6" fill="${dark}" opacity=".55"/></pattern>`;
  let shapes = '';
  if (kind === 'inbox') {
    // A tower of unopened envelopes.
    shapes = Array.from({ length: 9 }, (_, i) => {
      const y = 200 - i * 20;
      const x = 52 + (i % 3) * 8 - (i % 2) * 6;
      const r = (i % 2 ? 4 : -3) + i * 0.5;
      return `<g transform="rotate(${r} ${x + 70} ${y + 22})"><rect x="${x}" y="${y}" width="140" height="44" fill="${dark}" opacity=".85"/><path d="M${x} ${y}l70 26 70-26" fill="none" stroke="${bg}" stroke-width="3"/></g>`;
    }).join('') + `<text x="236" y="44" text-anchor="end" font-family="Bakbak One" font-size="30" fill="${dark}">100+</text>`;
  } else if (kind === 'hound') {
    // A nose on a trail of nodes.
    shapes = `<path d="M30 210c50-10 60-60 110-60s60 40 110 30" fill="none" stroke="${dark}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
      ${[[40, 208], [100, 160], [160, 152], [215, 178]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${dark}"/>`).join('')}
      <circle cx="128" cy="96" r="44" fill="${dark}"/><circle cx="128" cy="96" r="14" fill="${bg}"/>
      <text x="236" y="52" text-anchor="end" font-family="Bakbak One" font-size="40" fill="${dark}">DAY 5</text>`;
  } else {
    // A long voice note collapsing into one line of text.
    shapes = Array.from({ length: 26 }, (_, i) => {
      const hgt = 10 + Math.abs(Math.sin(i * 1.7) * 70) + (i % 4) * 6;
      return `<rect x="${24 + i * 8}" y="${110 - hgt / 2}" width="5" height="${hgt}" rx="2.5" fill="${dark}"/>`;
    }).join('') + `<rect x="24" y="176" width="208" height="34" rx="17" fill="${dark}"/><text x="128" y="198" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="12" fill="${bg}">Keep talking. Send the text.</text><text x="236" y="44" text-anchor="end" font-family="Bakbak One" font-size="20" fill="${dark}">4:00 → 1 LINE</text>`;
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
