// Builds the README's SVG cards in both themes: node scripts/build-cards.mjs
// Design: the Hegab design system (tokens from abdelrahman-hegab.com, src/styles/tokens.css).
// Numbers: copied from the portfolio's src/app/content.ts (Spare's Metabase, cv/metrics.sql). Change them there first.

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
mkdirSync(OUT, { recursive: true });

// ---------- content (mirror of the portfolio's content.ts)

const RECEIPT = {
  lines: [
    { label: 'Transactions', value: '11.4M' },
    { label: 'Sales', value: '9.9M', sub: true },
    { label: 'Card top-ups', value: '1.19M', sub: true },
    { label: 'Cash top-ups', value: '227K', sub: true },
    { label: 'Returns', value: '101K', sub: true },
    { label: 'Users', value: '138K' },
    { label: 'Merchants', value: '254' },
    { label: 'Countries', value: '10' },
    { label: 'Devices printing this', value: '1,700+' },
    { label: 'My commits', value: '1,377' },
  ],
  through: 'Data through 12 Nov 2026',
};

const COMMITS = {
  total: '1,377',
  repos: 13,
  areas: [
    { name: 'Bundles, menus and stock', n: 223 },
    { name: 'Payments and refunds', n: 183 },
    { name: 'Receipt printing', n: 108 },
    { name: 'Financial reporting', n: 104 },
    { name: 'Observability', n: 86 },
    { name: 'Accessibility', n: 35 },
    { name: 'Infrastructure and data', n: 25 },
  ],
  rest: 613,
};

const STACK = ['TypeScript', 'Angular', 'Ionic', 'React', 'Node.js', 'MySQL', 'PostgreSQL', 'Redis', 'OpenTelemetry', 'Electron'];

const SPANS = [
  { name: 'Spare Payments', role: 'Full-stack software engineer', from: [2024, 3], to: null },
  { name: 'Alfan', role: 'Frontend engineer · UAE, remote', from: [2023, 1], to: [2024, 4] },
  { name: 'TensorGraph.io', role: 'Software engineer · part-time', from: [2021, 8], to: [2023, 1] },
];
const NOW = [2026, 12];

// ---------- tokens

const THEMES = {
  dark: {
    bg: '#050608', surface: '#15171A', surface2: '#1C1E21', hairline: '#1E2024', border: '#2A2D31', borderStrong: '#5A6067',
    ink: '#F2F2F3', ink2: '#9AA0A6', ink3: '#8A9097', fill: '#F2F2F3',
    signal: '#F2A13C', signalSoft: 'rgba(242,161,60,0.14)', signalLine: 'rgba(242,161,60,0.40)',
  },
  light: {
    bg: '#F5F6F7', surface: '#FFFFFF', surface2: '#ECEEF0', hairline: '#E3E6E9', border: '#D3D7DB', borderStrong: '#868C93',
    ink: '#0B0C0E', ink2: '#4C5258', ink3: '#5F656C', fill: '#0B0C0E',
    signal: '#A4500C', signalSoft: 'rgba(164,80,12,0.10)', signalLine: 'rgba(164,80,12,0.35)',
  },
};
// Thermal paper and the printer head look the same in both themes, as on the site.
const PAPER = { paper: '#f6f6f2', ink: '#1c1c1a', muted: '#6b6b66', sub: '#55554f', rule: '#9a9a94', headHi: '#4b5159', headLo: '#32363c', slot: '#0d0e10' };

const SANS = `'Mona Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
const MONO = `'JetBrains Mono', ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`;
const W = 880;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const monoW = (s, size) => s.length * size * 0.6; // monospace advance

function svg(h, title, t, body, extraCss = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" role="img" aria-labelledby="t">
<title id="t">${esc(title)}</title>
<style>
  .sans { font-family: ${SANS}; }
  .mono { font-family: ${MONO}; }
  .kicker { font: 500 12px ${MONO}; letter-spacing: .22em; fill: ${t.ink2}; }
  .label { font: 500 11px ${MONO}; letter-spacing: .08em; fill: ${t.ink3}; }
  .rise { animation: rise .7s cubic-bezier(.2,.8,.2,1) both; }
  @keyframes rise { from { opacity: 0; transform: translateY(8px); } }
  ${extraCss}
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>
<rect x=".5" y=".5" width="${W - 1}" height="${h - 1}" rx="28" fill="${t.bg}" stroke="${t.hairline}"/>
${body}
</svg>
`;
}

// ---------- hero

function hero(t) {
  const h = 340;
  let chips = '';
  let x = 56;
  let y = 264;
  STACK.forEach((s, i) => {
    const w = Math.round(monoW(s, 12) + 28);
    if (x + w > W - 56) { x = 56; y += 40; }
    chips += `<g class="rise" style="animation-delay:${(0.45 + i * 0.05).toFixed(2)}s"><rect x="${x + 0.5}" y="${y + 0.5}" width="${w}" height="30" rx="15" fill="none" stroke="${t.border}"/><text x="${x + w / 2 + 0.5}" y="${y + 20}" text-anchor="middle" class="mono" font-size="12" font-weight="500" fill="${t.ink2}">${esc(s)}</text></g>`;
    x += w + 8;
  });
  const body = `
<text x="56" y="72" class="kicker">FULL-STACK SOFTWARE ENGINEER · CAIRO</text>
<text x="56" y="158" class="sans rise" font-size="68" font-weight="800" letter-spacing="-1.6" fill="${t.ink}">Abdelrahman <tspan fill="${t.ink3}">Hegab</tspan></text>
<text x="56" y="206" class="sans rise" style="animation-delay:.15s" font-size="20" letter-spacing="-.2" fill="${t.ink2}">I build what happens after a student taps a Spare wristband to pay:</text>
<text x="56" y="234" class="sans rise" style="animation-delay:.2s" font-size="20" letter-spacing="-.2" fill="${t.ink2}">payments, refunds, POS apps, receipt printing and observability.</text>
${chips}`;
  return svg(Math.max(h, y + 78), 'Abdelrahman Hegab, full-stack software engineer in Cairo', t, body);
}

// ---------- receipt

function receipt(t) {
  const pw = 344; // paper width
  const px = W - 64 - pw;
  const lh = 22;
  const fs = 13;
  let y = 110; // first baseline inside the paper
  let rows = '';
  const line = (l, r, o = {}) => {
    const x0 = px + 24 + (o.sub ? 16 : 0);
    const color = o.sub ? PAPER.sub : PAPER.ink;
    rows += `<text x="${x0}" y="${y}" class="mono" font-size="${o.size || fs}" font-weight="${o.bold ? 700 : 500}" fill="${color}">${esc(o.sub ? l : l.toUpperCase())}</text>`;
    rows += `<text x="${px + pw - 24}" y="${y}" text-anchor="end" class="mono" font-size="${o.size || fs}" font-weight="${o.sub ? 500 : 700}" fill="${color}">${esc(r)}</text>`;
    y += lh;
  };
  const rule = () => {
    y += 2;
    rows += `<line x1="${px + 24}" y1="${y - 12}" x2="${px + pw - 24}" y2="${y - 12}" stroke="${PAPER.rule}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    y += 12;
  };
  const center = (s, o = {}) => {
    rows += `<text x="${px + pw / 2}" y="${y}" text-anchor="middle" class="mono" font-size="${o.size || fs}" font-weight="${o.w || 600}" letter-spacing="${o.ls || '.18em'}" fill="${o.fill || PAPER.ink}">${esc(s)}</text>`;
    y += o.lh || lh;
  };

  center('SPARE PAYMENTS');
  center('Since March 2024', { w: 500, ls: '.04em', fill: PAPER.muted });
  rule();
  RECEIPT.lines.forEach((l) => line(l.label, l.value, { sub: l.sub }));
  rule();
  line('Engineer', 'A. Hegab', { size: 15, bold: true });
  y += 8;
  center('*** APPROVED ***', { w: 700, ls: '.14em' });
  center(RECEIPT.through, { size: 11, w: 500, ls: '.02em', fill: PAPER.muted });
  // barcode
  const bx = px + 52;
  const bw = pw - 104;
  let bars = '';
  const pattern = [2, 2, 1, 3, 3, 1, 1, 2, 2, 1, 3, 2];
  for (let i = 0, x = 0, k = 0; x < bw; k++) {
    const wbar = pattern[k % pattern.length];
    if (i % 2 === 0) bars += `<rect x="${bx + x}" y="${y - 4}" width="${wbar}" height="38" fill="${PAPER.ink}"/>`;
    x += wbar + (k % 3 === 0 ? 2 : 1);
    i++;
  }
  rows += bars;
  y += 50;

  const top = 74; // paper top, tucked under the head
  const bottom = y;
  // zigzag edges, 10px teeth
  const z = 10;
  let d = `M${px} ${top}`;
  for (let x = px; x < px + pw; x += 2 * z) d += ` L${x + z} ${top - z} L${Math.min(x + 2 * z, px + pw)} ${top}`;
  d += ` L${px + pw} ${bottom}`;
  for (let x = px + pw; x > px; x -= 2 * z) d += ` L${x - z} ${bottom + z} L${Math.max(x - 2 * z, px)} ${bottom}`;
  d += ' Z';
  const h = bottom + z + 48;

  const head = `
<defs>
  <linearGradient id="head" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAPER.headHi}"/><stop offset="1" stop-color="${PAPER.headLo}"/></linearGradient>
  <filter id="drop" x="-20%" y="-10%" width="140%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="15" flood-color="#000" flood-opacity=".35"/></filter>
  <clipPath id="print"><rect class="feed" x="${px - 20}" y="${top - 20}" width="${pw + 40}" height="${h}"/></clipPath>
</defs>`;
  const paper = `<g clip-path="url(#print)"><g class="paper"><path d="${d}" fill="${PAPER.paper}" filter="url(#drop)"/>${rows}</g></g>`;
  const slot = `<rect x="${px - 14}" y="44" width="${pw + 28}" height="34" rx="12" fill="url(#head)"/><rect x="${px + 2}" y="67" width="${pw - 4}" height="4" rx="2" fill="${PAPER.slot}"/>`;

  const left = `
<text x="56" y="96" class="kicker">SPARE PAYMENTS · SINCE MARCH 2024</text>
<text x="56" y="158" class="sans" font-size="40" font-weight="700" letter-spacing="-.8" fill="${t.ink}">What I’ve worked on,</text>
<text x="56" y="204" class="sans" font-size="40" font-weight="700" letter-spacing="-.8" fill="${t.ink3}">in numbers</text>
${[
  'I helped build the payment system that',
  `has handled ${RECEIPT.lines[0].value} transactions since I joined,`,
  'and the receipt printing on its 1,700+',
  'devices. These are Spare’s own numbers.',
]
  .map((s, i) => `<text x="56" y="${262 + i * 28}" class="sans" font-size="18" fill="${t.ink2}">${esc(s)}</text>`)
  .join('\n')}
<g>
${[
  ['138K', 'users'],
  ['254', 'merchants'],
  ['10', 'countries'],
].map(([v, l], i) => `<text x="${56 + i * 128}" y="${430}" class="sans" font-size="34" font-weight="700" letter-spacing="-.6" fill="${t.ink}">${v}</text><text x="${56 + i * 128}" y="${456}" class="label">${l.toUpperCase()}</text>`).join('\n')}
</g>`;
  const css = `.paper { animation: feed 1.6s cubic-bezier(.2,.8,.2,1) .2s both; }
  @keyframes feed { from { transform: translateY(-${bottom - top + 20}px); } }`;
  return svg(h, `A Spare Payments receipt: ${RECEIPT.lines.map((l) => `${l.label} ${l.value}`).join(', ')}. ${RECEIPT.through}.`, t, left + head + paper + slot, css);
}

// ---------- commits

function commits(t) {
  const max = Math.max(...COMMITS.areas.map((a) => a.n));
  const x0 = 300;
  const barMax = W - 56 - 64 - x0;
  let y = 200;
  let rows = '';
  COMMITS.areas.forEach((a, i) => {
    const w = Math.max(4, Math.round((a.n / max) * barMax));
    rows += `<line x1="56" y1="${y - 26}" x2="${W - 56}" y2="${y - 26}" stroke="${t.hairline}"/>`;
    rows += `<text x="56" y="${y}" class="sans" font-size="16" font-weight="600" letter-spacing="-.2" fill="${t.ink}">${esc(a.name)}</text>`;
    rows += `<rect class="bar" style="animation-delay:${(0.2 + i * 0.12).toFixed(2)}s" x="${x0}" y="${y - 13}" width="${w}" height="12" rx="6" fill="${t.fill}"/>`;
    rows += `<text x="${W - 56}" y="${y}" text-anchor="end" class="mono" font-size="15" font-weight="600" fill="${t.ink}">${a.n}</text>`;
    y += 44;
  });
  rows += `<line x1="56" y1="${y - 26}" x2="${W - 56}" y2="${y - 26}" stroke="${t.hairline}"/>`;
  rows += `<text x="56" y="${y}" class="sans" font-size="16" font-weight="600" letter-spacing="-.2" fill="${t.ink3}">Everything else</text>`;
  rows += `<text x="${W - 56}" y="${y}" text-anchor="end" class="mono" font-size="15" font-weight="600" fill="${t.ink3}">${COMMITS.rest}</text>`;
  rows += `<line x1="56" y1="${y + 18}" x2="${W - 56}" y2="${y + 18}" stroke="${t.hairline}"/>`;
  const h = y + 64;
  const body = `
<text x="56" y="72" class="kicker">GIT LOG --AUTHOR=ME</text>
<text x="56" y="124" class="sans" font-size="40" font-weight="700" letter-spacing="-.8" fill="${t.ink}">${COMMITS.total} commits, <tspan fill="${t.ink3}">by area</tspan></text>
<text x="${W - 56}" y="124" text-anchor="end" class="label">${COMMITS.repos} REPOSITORIES</text>
${rows}`;
  const css = `.bar { animation: grow .7s cubic-bezier(.2,.8,.2,1) both; transform-box: fill-box; transform-origin: left; }
  @keyframes grow { from { transform: scaleX(0); } }`;
  return svg(h, `${COMMITS.total} commits across ${COMMITS.repos} of Spare’s repositories: ${COMMITS.areas.map((a) => `${a.name} ${a.n}`).join(', ')}, everything else ${COMMITS.rest}.`, t, body, css);
}

// ---------- career

function career(t) {
  const m = ([y, mo]) => y * 12 + (mo - 1);
  const start = 2021 * 12;
  const end = 2027 * 12;
  const x0 = 320;
  const x1 = W - 56;
  const X = (v) => x0 + ((v - start) / (end - start)) * (x1 - x0);
  const first = m(SPANS[SPANS.length - 1].from);
  const years = Math.floor((m(NOW) - first) / 12);

  let axis = '';
  for (let yr = 2021; yr <= 2026; yr++) {
    axis += `<line x1="${X(yr * 12)}" y1="148" x2="${X(yr * 12)}" y2="${148 + SPANS.length * 64 + 8}" stroke="${t.hairline}"/>`;
    axis += `<text x="${X(yr * 12) + 6}" y="160" class="label">${yr}</text>`;
  }
  let rows = '';
  SPANS.forEach((s, i) => {
    const y = 176 + i * 64;
    const live = !s.to;
    const a = X(m(s.from));
    const b = X(m(s.to || NOW));
    rows += `<rect x="56.5" y="${y + 0.5}" width="${W - 113}" height="52" rx="16" fill="${t.surface}" stroke="${t.hairline}"/>`;
    rows += `<text x="76" y="${y + 23}" class="sans" font-size="16" font-weight="600" letter-spacing="-.2" fill="${t.ink}">${esc(s.name)}</text>`;
    rows += `<text x="76" y="${y + 41}" class="sans" font-size="13" fill="${t.ink2}">${esc(s.role)}</text>`;
    rows += `<rect class="bar" style="animation-delay:${(0.2 + i * 0.15).toFixed(2)}s" x="${a}" y="${y + 20}" width="${b - a}" height="12" rx="6" fill="${live ? t.signal : t.fill}"/>`;
    if (live) rows += `<circle class="pulse" cx="${b}" cy="${y + 26}" r="9" fill="${t.signalSoft}" stroke="${t.signalLine}"/>`;
  });
  const h = 176 + SPANS.length * 64 + 56;
  const body = `
<text x="56" y="72" class="kicker">CAREER · SINCE ${SPANS[SPANS.length - 1].from[0]}</text>
<text x="56" y="124" class="sans" font-size="40" font-weight="700" letter-spacing="-.8" fill="${t.ink}">${years} years <tspan fill="${t.ink3}">of work</tspan></text>
${axis}
${rows}
<text x="56" y="${h - 30}" class="label">GERMAN UNIVERSITY IN CAIRO · B.E. COMPUTER SCIENCE AND ENGINEERING · 2018 — 2023</text>`;
  const css = `.bar { animation: grow .9s cubic-bezier(.2,.8,.2,1) both; transform-box: fill-box; transform-origin: left; }
  @keyframes grow { from { transform: scaleX(0); } }
  .pulse { animation: pulse 1.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  @keyframes pulse { 50% { opacity: .3; transform: scale(.6); } }`;
  return svg(h, `Career: ${SPANS.map((s) => `${s.name}, ${s.role}, ${s.from.join('-')} to ${s.to ? s.to.join('-') : 'now'}`).join('; ')}.`, t, body, css);
}

for (const [name, t] of Object.entries(THEMES)) {
  writeFileSync(join(OUT, `hero-${name}.svg`), hero(t));
  writeFileSync(join(OUT, `receipt-${name}.svg`), receipt(t));
  writeFileSync(join(OUT, `commits-${name}.svg`), commits(t));
  writeFileSync(join(OUT, `career-${name}.svg`), career(t));
}
console.log('wrote', OUT);
