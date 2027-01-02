// MUSE — ядро параметрического SVG-рендерера: тело, лицо, волосы.
export const CX = 180;
export const GOLD = '#f0b53d';
export const GOLD_DARK = '#a87518';
let UID = 0;

export const n = v => Math.round(v * 10) / 10;
export const pt = p => `${n(p[0])} ${n(p[1])}`;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp01 = t => Math.max(0, Math.min(1, t));

export function curve(points) {
  if (!points.length) return '';
  let d = `M${pt(points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    d += ` C${pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${pt(p2)}`;
  }
  return d;
}
export function segs(points) { return curve(points).replace(/^M[^C]*/, ''); }
export function poly(points, close = true) {
  return `M${points.map(pt).join(' L')}${close ? ' Z' : ''}`;
}

// Полуширина тела на высоте y.
export function W(c, y) {
  const b = c.body;
  const pts = [[178, b.sW], [224, b.bW], [286, b.wW], [334, b.hW], [470, b.hW * 0.9], [560, b.hW * 0.84], [640, b.hW * 0.8]];
  if (y <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    if (y <= pts[i + 1][0]) {
      const t = (y - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
      return lerp(pts[i][1], pts[i + 1][1], t);
    }
  }
  return pts[pts.length - 1][1];
}
export function legW(c, y) {
  const b = c.body;
  if (y <= 334) return W(c, y);
  if (y <= 466) return lerp(b.hW, 20.5 + b.kW, clamp01((y - 334) / 132));
  return lerp(20.5 + b.kW, 19 + b.aW, clamp01((y - 466) / 114));
}
export function skirtW(c, y) {
  const b = c.body;
  if (y <= 334) return W(c, y);
  const base = lerp(b.hW, b.hW * 0.92, clamp01((y - 334) / 180));
  return base + Math.max(0, y - 430) / 166 * 9;
}

export function makeCtx(char) {
  const uid = `${char.id}-${++UID}`;
  const ctx = {
    char, uid, defs: [], k: 0,
    skin: `url(#sk-${uid})`,
    hairG: `url(#hg-${uid})`,
    pat(d, pat, color, evenodd = true) {
      if (!pat || pat === 'none') return '';
      const key = ++ctx.k;
      const pid = `pt-${uid}-${key}`, cid = `cl-${uid}-${key}`;
      ctx.defs.push(`<pattern id="${pid}" width="${PAT_SIZES[pat]?.[0] || 20}" height="${PAT_SIZES[pat]?.[1] || 20}" patternUnits="userSpaceOnUse">${patternBody(pat, color)}</pattern>`);
      return `<clipPath id="${cid}"><path d="${d}"${evenodd ? ' clip-rule="evenodd"' : ''}/></clipPath><rect x="30" y="20" width="300" height="620" fill="url(#${pid})" clip-path="url(#${cid})" opacity=".8"/>`;
    }
  };
  return ctx;
}

const PAT_SIZES = { stripes: [24, 24], lines: [16, 16], dots: [24, 24], grid: [28, 28], checker: [28, 28], sparkle: [36, 36], celestial: [38, 38], fishnet: [19, 19], lace: [30, 30], waves: [32, 24], circuit: [34, 34] };
function patternBody(pat, col) {
  switch (pat) {
    case 'stripes': return `<rect width="24" height="4.5" fill="${col}" opacity=".55"/>`;
    case 'lines': return `<rect x="4" width="1.8" height="16" fill="${col}" opacity=".5"/>`;
    case 'dots': return `<circle cx="6" cy="6" r="2.3" fill="${col}" opacity=".68"/><circle cx="18" cy="18" r="2.3" fill="${col}" opacity=".68"/>`;
    case 'grid': return `<path d="M0 0H28M0 0V28" stroke="${col}" stroke-width="1.3" fill="none" opacity=".48"/>`;
    case 'checker': return `<rect width="14" height="14" fill="${col}" opacity=".42"/><rect x="14" y="14" width="14" height="14" fill="${col}" opacity=".42"/>`;
    case 'sparkle': return `<path d="M8 2l1.8 4.2L14 8l-4.2 1.8L8 14l-1.8-4.2L2 8l4.2-1.8zM27 20l1.4 3.2L31.6 24.5l-3.2 1.3L27 29l-1.4-3.2L22.4 24.5l3.2-1.3z" fill="${col}" opacity=".8"/>`;
    case 'celestial': return `<path d="M9 2l1.8 4.2L15 8l-4.2 1.8L9 14l-1.8-4.2L3 8l4.2-1.8zM28 21l1.3 3L32 25l-2.7 1L28 29l-1.3-3L24 25l2.7-1z" fill="${col}" opacity=".8"/><circle cx="29" cy="8" r="2.2" fill="none" stroke="${col}" stroke-width="1.2" opacity=".65"/><circle cx="10" cy="29" r="1.6" fill="${col}" opacity=".65"/>`;
    case 'fishnet': return `<path d="M0 0L19 19M19 0L0 19" stroke="${col}" stroke-width="1" fill="none" opacity=".58"/>`;
    case 'lace': return `<path d="M0 15a7.5 7.5 0 0015 0M15 15a7.5 7.5 0 0015 0" fill="none" stroke="${col}" stroke-width="1.5" opacity=".55"/><circle cx="7.5" cy="6.5" r="1.5" fill="${col}" opacity=".5"/><circle cx="22.5" cy="6.5" r="1.5" fill="${col}" opacity=".5"/>`;
    case 'waves': return `<path d="M0 12Q8 3 16 12T32 12" fill="none" stroke="${col}" stroke-width="1.8" opacity=".5"/>`;
    case 'circuit': return `<path d="M0 9H11V22H25M9 34V14H34" fill="none" stroke="${col}" stroke-width="1.4" opacity=".6"/><circle cx="11" cy="9" r="2.2" fill="${col}" opacity=".7"/><circle cx="25" cy="22" r="2.2" fill="${col}" opacity=".7"/>`;
    default: return '';
  }
}

// ---------- ТЕЛО ----------
export function bodySvg(c, ctx) {
  const b = c.body, SK = ctx.skin;
  let s = '';

  // Ноги
  for (const sg of [-1, 1]) {
    const cxK = CX + sg * 20.5, cxA = CX + sg * 19;
    const hipO = CX + sg * b.hW, hipI = CX + sg * 1.5;
    const d = `M${n(hipO)},322 C${n(hipO + sg * 3)},368 ${n(cxK + sg * (b.kW + 5))},416 ${n(cxK + sg * b.kW)},465 C${n(cxK + sg * (b.kW + 2.5))},506 ${n(cxA + sg * (b.aW + 2))},546 ${n(cxA + sg * b.aW)},582 L${n(cxA - sg * b.aW + sg * 0.5)},582 C${n(cxA - sg * (b.aW + 0.5))},546 ${n(cxK - sg * (b.kW - 0.5))},506 ${n(cxK - sg * b.kW)},465 C${n(cxK - sg * (b.kW - 1.5))},420 ${n(hipI + sg * 7)},384 ${n(hipI)},350 Z`;
    s += `<path d="${d}" fill="${SK}"/>`;
    s += `<path d="M${n(cxK + sg * (b.kW - 3))},476 Q${n(cxK + sg * (b.kW - 7))},482 ${n(cxK + sg * (b.kW - 3))},490" fill="none" stroke="${c.skinShade}" stroke-width="1.4" opacity=".35"/>`;
    s += `<path d="M${n(cxK + sg * (b.kW - 2))},372 C${n(cxK + sg * (b.kW - 1))},412 ${n(cxK + sg * (b.kW - 1))},440 ${n(cxK + sg * (b.kW - 3))},462" fill="none" stroke="${c.skinLight}" stroke-width="4" opacity=".28" stroke-linecap="round"/>`;
  }

  // Руки (полностью)
  for (const sg of [-1, 1]) {
    s += `<path d="${armD(c, sg, 184, 350)}" fill="none" stroke="${SK}" stroke-width="15" stroke-linecap="round"/>`;
    s += `<ellipse cx="${CX + sg * (b.sW + 10)}" cy="361" rx="7.2" ry="11.5" transform="rotate(${sg * -9} ${CX + sg * (b.sW + 10)} 361)" fill="${SK}"/>`;
  }

  // Торс
  const torso = `M${CX - b.sW},184 C${CX - b.sW - 5},198 ${CX - b.bW - 2},208 ${CX - b.bW},228 C${CX - b.bW - 2},248 ${CX - b.wW - 3},266 ${CX - b.wW},286 C${CX - b.wW - 1},302 ${CX - b.hW - 2},314 ${CX - b.hW},336 C${CX - b.hW + 2},345 ${CX - b.hW + 12},351 ${CX - 8},356 L${CX + 8},356 C${CX + b.hW - 12},351 ${CX + b.hW - 2},345 ${CX + b.hW},336 C${CX + b.hW + 2},314 ${CX + b.wW + 1},302 ${CX + b.wW},286 C${CX + b.wW + 3},266 ${CX + b.bW + 2},248 ${CX + b.bW},228 C${CX + b.bW + 2},208 ${CX + b.sW + 5},198 ${CX + b.sW},184 C${CX + 22},172 ${CX - 22},172 ${CX - b.sW},184 Z`;
  s += `<path d="${torso}" fill="${SK}"/>`;

  // Детали тела: ключицы, тень под грудью, пупок
  s += `<path d="M150 183 Q161 187 172 184M210 183 Q199 187 188 184" fill="none" stroke="${c.skinShade}" stroke-width="1.5" opacity=".42" stroke-linecap="round"/>`;
  s += `<path d="M162 236 Q169 241 176 238M198 236 Q191 241 184 238" fill="none" stroke="${c.skinShade}" stroke-width="1.4" opacity=".28" stroke-linecap="round"/>`;
  s += `<ellipse cx="180" cy="313" rx="1.7" ry="2.4" fill="${c.skinShade}" opacity=".55"/>`;
  s += `<path d="M${CX - b.wW - 1},270 C${CX - b.wW + 2},286 ${CX - b.hW + 2},310 ${CX - b.hW + 5},328" fill="none" stroke="${c.skinShade}" stroke-width="2" opacity=".2" stroke-linecap="round"/>`;
  s += `<path d="M${CX + b.wW + 1},270 C${CX + b.wW - 2},286 ${CX + b.hW - 2},310 ${CX + b.hW - 5},328" fill="none" stroke="${c.skinShade}" stroke-width="2" opacity=".2" stroke-linecap="round"/>`;

  // Шея
  s += `<path d="M166 132 L194 132 L197 178 Q180 189 163 178 Z" fill="${SK}"/>`;
  s += `<path d="M166 138 Q180 153 194 138 L194 149 Q180 162 166 149 Z" fill="${c.skinShade}" opacity=".34"/>`;

  // Голова и уши
  s += `<ellipse cx="141" cy="103" rx="5.5" ry="8.5" fill="${SK}"/><ellipse cx="219" cy="103" rx="5.5" ry="8.5" fill="${SK}"/>`;
  const head = `M142 94 C142 63 158 47 180 47 C202 47 218 63 218 94 C218 117 208 136 192 145 C185 149 175 149 168 145 C152 136 142 117 142 94 Z`;
  s += `<path d="${head}" fill="${SK}"/>`;
  s += `<path d="M148 118 Q153 132 168 142" fill="none" stroke="${c.skinShade}" stroke-width="2" opacity=".2" stroke-linecap="round"/>`;
  s += `<path d="M190 54 Q206 62 212 82" fill="none" stroke="#fff" stroke-width="3.5" opacity=".16" stroke-linecap="round"/>`;

  // Румянец
  s += `<ellipse cx="157" cy="117" rx="9" ry="5" fill="${c.blush}" opacity=".24"/><ellipse cx="203" cy="117" rx="9" ry="5" fill="${c.blush}" opacity=".24"/>`;
  if (c.details.freckles) {
    const pts = [[160, 111], [165, 114], [155, 114], [200, 111], [195, 114], [205, 114], [171, 113], [189, 113], [178, 112], [182, 114]];
    s += pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1" fill="${c.skinShade}" opacity=".55"/>`).join('');
  }
  if (c.details.cheekbone) {
    s += `<path d="M150 118 L160 126M210 118 L200 126" stroke="${c.skinShade}" stroke-width="2" opacity=".28" stroke-linecap="round"/>`;
  }

  s += faceSvg(c, ctx);
  return s;
}

export function armX(c, y) {
  const s = c.body.sW;
  const pts = [[184, s - 2], [206, s + 5], [236, s + 13], [262, s + 18.5], [288, s + 20.5], [316, s + 17.5], [342, s + 12], [352, s + 10]];
  if (y <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    if (y <= pts[i + 1][0]) return lerp(pts[i][1], pts[i + 1][1], (y - pts[i][0]) / (pts[i + 1][0] - pts[i][0]));
  }
  return pts[pts.length - 1][1];
}
export function armD(c, sg, y1 = 184, y2 = 350) {
  const pts = [];
  const ys = [184, 206, 236, 262, 288, 316, 342, 352];
  for (const y of ys) {
    if (y >= y1 && y <= y2) pts.push([CX + sg * armX(c, y), y]);
  }
  if (!pts.length || pts[0][1] > y1 + 1) pts.unshift([CX + sg * armX(c, y1), y1]);
  if (pts[pts.length - 1][1] < y2 - 1) pts.push([CX + sg * armX(c, y2), y2]);
  return curve(pts);
}

// ---------- ЛИЦО ----------
export function faceSvg(c, ctx) {
  const ex = c.face.expr, lip = c.lips, lipDark = c.lips;
  let s = '';
  const line = '#2a1622';
  const browCol = c.hair === '#d9d0e8' || c.hair === '#b9b4d6' ? '#867c9a' : '#2a1a20';

  // Тени для выразительных образов
  if (ex === 'bold' || ex === 'regal' || ex === 'wink') {
    s += `<path d="M151 98 Q162 89 173 97 Q162 93 151 98ZM209 98 Q198 89 187 97 Q198 93 209 98Z" fill="${ex === 'regal' ? '#f0b53d' : lip}" opacity=".5"/>`;
  }
  if (ex === 'melancholy') {
    s += `<path d="M151 98 Q162 88 173 97 Q162 100 151 98ZM209 98 Q198 88 187 97 Q198 100 209 98Z" fill="#5b2a6e" opacity=".55"/>`;
  }

  // Брови
  const brows = {
    sharp: ['M152 86 Q161 81 170 83', 'M208 82 Q199 78 190 82'],
    arched: ['M151 87 Q159 78 170 84', 'M209 87 Q201 78 190 84'],
    soft: ['M153 87 Q161 83 170 86', 'M207 87 Q199 83 190 86'],
    straight: ['M152 84 L171 84', 'M208 84 L189 84'],
    bold: ['M151 88 L171 81', 'M209 88 L189 81'],
    worried: ['M152 81 Q161 84 170 88', 'M208 81 Q199 84 190 88']
  };
  const b = brows[c.face.brow] || brows.soft;
  s += `<path d="${b[0]}" fill="none" stroke="${browCol}" stroke-width="2.9" stroke-linecap="round"/><path d="${b[1]}" fill="none" stroke="${browCol}" stroke-width="2.9" stroke-linecap="round"/>`;

  const openEye = (x, ry = 5, iris = 4.2, wing = true, lookDown = false) => {
    const y = 102 + (lookDown ? 1.5 : 0);
    const ix = x + (lookDown ? 0.4 : 0), iy = y + 0.3;
    return `<ellipse cx="${x}" cy="${y}" rx="7.4" ry="${n(ry)}" fill="#fffaf7"/>` +
      `<circle cx="${ix}" cy="${iy}" r="${iris}" fill="${c.eyes}"/>` +
      `<circle cx="${ix}" cy="${iy}" r="${n(iris * 0.52)}" fill="#1e1017"/>` +
      `<circle cx="${ix - 1.5}" cy="${iy - 1.6}" r="1.25" fill="#fff" opacity=".95"/>` +
      `<path d="M${x - 8} ${y - 1.5} Q${x} ${y - 8.5} ${x + 8} ${y - 2}${wing ? ` L${x + (x < 180 ? 10 : -10)} ${y - 4}` : ''}" fill="none" stroke="${line}" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="M${x - 5} ${y + ry - 0.5} Q${x} ${y + ry + 1.5} ${x + 5} ${y + ry - 0.5}" fill="none" stroke="${line}" stroke-width="1" opacity=".4"/>`;
  };
  const closedEye = (x, up = true) => `<path d="M${x - 8} ${up ? 103 : 100} Q${x} ${up ? 94.5 : 107} ${x + 8} ${up ? 103 : 100}" fill="none" stroke="${line}" stroke-width="2.8" stroke-linecap="round"/>` +
    `<path d="M${x + (x < 180 ? -7 : 7)} ${up ? 102.5 : 100.5} l${x < 180 ? -3 : 3} ${up ? 3 : 2}" stroke="${line}" stroke-width="1.6" stroke-linecap="round"/>`;
  const halfEye = (x, drop = 0) => `<path d="M${x - 8} ${101} Q${x} ${97 + drop} ${x + 8} ${101} Q${x} ${108 + drop} ${x - 8} ${101} Z" fill="#fffaf7"/>` +
    `<circle cx="${x}" cy="${102 + drop}" r="3.7" fill="${c.eyes}"/><circle cx="${x}" cy="${102 + drop}" r="1.9" fill="#1e1017"/><circle cx="${x - 1.3}" cy="${100.6 + drop}" r="1.1" fill="#fff"/>` +
    `<path d="M${x - 9} ${100.5 + drop * 0.3} Q${x} ${94.5 + drop} ${x + 9} ${99.5}" fill="none" stroke="${line}" stroke-width="2.8" stroke-linecap="round"/>`;

  switch (ex) {
    case 'smirk':
      s += openEye(163, 5.2, 4.2, true) + openEye(197, 4.2, 4, true);
      // Приподнятая бровь справа
      s += `<path d="M189 78 Q199 74 208 79" fill="none" stroke="${browCol}" stroke-width="2.9" stroke-linecap="round"/>`;
      break;
    case 'joy':
      s += closedEye(163) + closedEye(197);
      s += `<path d="M154 108 l-3 2M206 108 l3 2" stroke="${line}" stroke-width="1.6" stroke-linecap="round"/>`;
      break;
    case 'calm':
      s += openEye(163, 4.2, 3.8, false) + openEye(197, 4.2, 3.8, false);
      s += `<path d="M152 101 Q163 96 174 100M208 101 Q197 96 186 100" fill="none" stroke="${line}" stroke-width="1.6" opacity=".7"/>`;
      break;
    case 'dreamy':
      s += halfEye(163, 0.6) + halfEye(197, 0.6);
      s += `<path d="M150 108 l-2 2M210 108 l2 2" stroke="${line}" stroke-width="1.4" stroke-linecap="round"/>`;
      break;
    case 'bold':
      s += openEye(163, 5.4, 4.3, true) + openEye(197, 5.4, 4.3, true);
      break;
    case 'cool':
      s += openEye(163, 3.6, 3.7, false) + openEye(197, 3.6, 3.7, false);
      s += `<path d="M152 102 L173 99M208 102 L187 99" stroke="${line}" stroke-width="1.8" stroke-linecap="round"/>`;
      break;
    case 'regal':
      s += openEye(163, 4.4, 4.1, true) + openEye(197, 4.4, 4.1, true);
      s += `<path d="M153 98 Q163 93 174 97M207 98 Q197 93 186 97" fill="none" stroke="${line}" stroke-width="2" stroke-linecap="round"/>`;
      break;
    case 'wink':
      s += openEye(163, 5.2, 4.3, true) + closedEye(197);
      break;
    case 'grin':
      s += openEye(163, 5.4, 4.2, true) + openEye(197, 5.4, 4.2, true);
      break;
    case 'melancholy':
      s += halfEye(163, 1.2) + halfEye(197, 1.2);
      s += `<circle cx="163" cy="111" r="1.2" fill="${line}" opacity=".5"/>`;
      break;
    default:
      s += openEye(163) + openEye(197);
  }

  // Нос
  s += `<path d="M178 106 C176 113 175 118 180 119.5 C183 119.8 185 118 186 116" fill="none" stroke="${c.skinShade}" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>`;
  s += `<circle cx="177.5" cy="120" r="1" fill="${c.skinShade}" opacity=".6"/>`;
  if (c.details.noseRing) s += `<circle cx="186" cy="120" r="2.8" fill="none" stroke="#cfd3e8" stroke-width="1.6"/>`;
  if (c.details.beautyMark) s += `<circle cx="196" cy="121" r="1.5" fill="#3a1e1c" opacity=".8"/>`;

  // Губы
  const dark = lipDark;
  const light = '#ffffff';
  switch (c.face.lips) {
    case 'grin': case 'grinRed':
      s += `<path d="M166 125 Q180 131 194 125 Q191 140 180 140.5 Q169 140 166 125 Z" fill="#401622"/>`;
      s += `<path d="M168.5 126.5 Q180 131.5 191.5 126.5 L189.5 131 Q180 133.5 170.5 131 Z" fill="#fffaf7"/>`;
      s += `<path d="M166 125 Q180 119.5 194 125 Q180 130 166 125 Z" fill="${dark}"/>`;
      s += `<path d="M169 136 Q180 144 191 136 Q180 139.5 169 136 Z" fill="${dark}"/>`;
      s += `<path d="M175 136.5 Q180 138 185 136.5" fill="none" stroke="${light}" stroke-width="1.1" opacity=".35" stroke-linecap="round"/>`;
      break;
    case 'smirk':
      s += `<path d="M167 128 Q179 131 194 123 Q186 135 175 134.5 Q170 134 167 128 Z" fill="${dark}"/>`;
      s += `<path d="M168 127.5 Q180 126 193 123" fill="none" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/>`;
      s += `<path d="M177 131.5 Q182 132 187 129.5" fill="none" stroke="${light}" stroke-width="1.2" opacity=".3" stroke-linecap="round"/>`;
      break;
    case 'soft':
      s += `<path d="M170 127 Q180 121.5 190 127 Q180 134.5 170 127 Z" fill="${dark}"/>`;
      s += `<path d="M172 127 Q180 129 188 127" fill="none" stroke="#401622" stroke-width="1" opacity=".45"/>`;
      s += `<path d="M176 130 Q180 131.5 184 130" fill="none" stroke="${light}" stroke-width="1.2" opacity=".32" stroke-linecap="round"/>`;
      break;
    case 'neutral':
      s += `<path d="M170 126.5 Q175 124.5 180 126.5 Q185 124.5 190 126.5 Q185 131 180 131 Q175 131 170 126.5 Z" fill="${dark}"/>`;
      s += `<path d="M171 128 Q180 134 189 128 Q180 131 171 128 Z" fill="${dark}"/>`;
      break;
    case 'full': case 'pout': default:
      s += `<path d="M166 126 Q173 119.5 180 124 Q187 119.5 194 126 Q187 130 180 128.8 Q173 130 166 126 Z" fill="${dark}"/>`;
      s += `<path d="M168 127.5 Q180 132.5 192 127.5 Q188 139 180 139.5 Q172 139 168 127.5 Z" fill="${dark}"/>`;
      s += `<path d="M173 127.6 Q180 130 187 127.6" fill="none" stroke="#401622" stroke-width="1" opacity=".5"/>`;
      s += `<path d="M174.5 134.5 Q180 137.5 185.5 134.5" fill="none" stroke="${light}" stroke-width="1.5" opacity=".36" stroke-linecap="round"/>`;
  }
  return s;
}

// ---------- ВОЛОСЫ (сзади) ----------
export function hairBack(c, ctx) {
  const hg = ctx.hairG, hi = c.hairHi;
  switch (c.hairStyle) {
    case 'bob':
      return `<path d="M126 96 C122 58 148 34 180 34 C214 34 238 60 234 100 L238 140 C236 154 222 158 216 146 L216 122 L144 122 L144 146 C138 158 124 154 122 140 Z" fill="${hg}"/>` +
        `<path d="M136 54 Q160 40 190 42" fill="none" stroke="${hi}" stroke-width="4" opacity=".45" stroke-linecap="round"/>`;
    case 'afro':
      return `<g fill="${hg}"><circle cx="180" cy="76" r="66"/><circle cx="128" cy="96" r="39"/><circle cx="232" cy="96" r="39"/><circle cx="148" cy="48" r="35"/><circle cx="212" cy="48" r="35"/><circle cx="128" cy="126" r="27"/><circle cx="232" cy="126" r="27"/></g>` +
        Array.from({ length: 16 }, (_, i) => {
          const a = i * 2.399, r = 42 + (i % 4) * 9, x = 180 + Math.cos(a) * r * 1.02, y = 82 + Math.sin(a) * r * 0.9;
          return `<path d="M${n(x - 5)} ${n(y)} q5 -6 10 0M${n(x)} ${n(y - 4)} q4 5 0 9" fill="none" stroke="${i % 2 ? hi : c.hair2}" stroke-width="2.2" opacity=".55" stroke-linecap="round"/>`;
        }).join('');
    case 'hime':
      return `<path d="M128 88 C126 54 150 34 180 34 C212 34 234 56 232 90 L235 336 C229 356 210 360 198 348 L162 348 C150 360 131 356 125 336 Z" fill="${hg}"/>` +
        `<path d="M142 76 C138 160 136 250 140 338M218 76 C222 160 224 250 220 338" fill="none" stroke="${hi}" stroke-width="5" opacity=".35" stroke-linecap="round"/>` +
        `<path d="M156 60 C152 140 152 230 156 320M204 60 C208 140 208 230 204 320" fill="none" stroke="${c.hair2}" stroke-width="3" opacity=".7"/>`;
    case 'wavy':
      return `<path d="M128 94 C124 56 150 34 180 34 C212 34 238 58 233 96 C240 124 222 146 232 170 C242 196 222 220 232 248 C240 276 222 302 228 332 C214 348 196 340 190 322 L170 322 C164 340 146 348 132 332 C138 302 120 276 128 248 C138 220 118 196 128 170 C138 146 120 124 128 94 Z" fill="${hg}"/>` +
        `<path d="M137 116 C128 146 144 166 137 194 C130 222 148 244 142 270 C136 296 150 314 146 334M223 116 C232 146 216 166 223 194 C230 222 212 244 218 270 C224 296 210 314 214 334" fill="none" stroke="${hi}" stroke-width="4.5" opacity=".5" stroke-linecap="round"/>` +
        `<path d="M156 48 C170 40 190 40 202 48" fill="none" stroke="${hi}" stroke-width="6" opacity=".45" stroke-linecap="round"/>`;
    case 'waves':
      return `<path d="M126 92 C122 56 148 34 180 34 C214 34 240 58 234 94 C246 124 232 152 242 186 C252 216 232 242 236 272 C220 296 198 286 190 272 L170 272 C160 288 140 296 124 272 C128 242 108 216 118 186 C128 152 114 124 126 92 Z" fill="${hg}"/>` +
        `<path d="M134 118 C122 150 140 174 132 202 C124 230 142 250 136 274M226 118 C238 150 220 174 228 202 C236 230 218 250 224 274" fill="none" stroke="${hi}" stroke-width="5" opacity=".5" stroke-linecap="round"/>` +
        `<path d="M148 48 C166 38 194 38 212 48" fill="none" stroke="${hi}" stroke-width="6" opacity=".4" stroke-linecap="round"/>`;
    case 'victory':
      return `<path d="M126 96 C122 58 148 36 180 36 C212 36 238 58 234 96 C246 134 234 178 236 210 C226 232 206 232 198 214 L162 214 C154 232 134 232 124 210 C126 178 114 134 126 96 Z" fill="${hg}"/>` +
        `<path d="M136 162 Q128 190 138 214M224 162 Q232 190 222 214" fill="none" stroke="${hi}" stroke-width="4.5" opacity=".5" stroke-linecap="round"/>`;
    case 'pixie':
      return `<path d="M138 92 C136 56 154 38 182 36 C212 34 234 56 228 98 L221 130 C214 120 214 110 214 100 L146 100 C144 114 142 122 135 130 Z" fill="${hg}"/>` +
        `<path d="M158 56 Q188 44 214 64" fill="none" stroke="${hi}" stroke-width="5" opacity=".6" stroke-linecap="round"/>`;
    case 'braids':
      return `<circle cx="180" cy="40" r="33" fill="${hg}"/><path d="M122 88 C118 56 146 32 180 32 C214 32 242 56 238 88 L230 130 C218 138 206 132 204 120 L156 120 C154 132 142 138 130 130 Z" fill="${hg}"/>` +
        `<path d="M160 28 Q180 48 200 28M146 44 Q168 62 190 42" fill="none" stroke="${hi}" stroke-width="3.5" opacity=".5" stroke-linecap="round"/>`;
    case 'ponytail':
      return `<path d="M136 94 C134 56 156 38 180 38 C204 38 224 56 226 94 L222 118 L138 118 Z" fill="${hg}"/>` +
        `<path d="M204 42 C238 28 264 62 256 102 C250 134 248 172 234 208 C226 226 208 216 214 196 C224 162 224 126 230 100 C234 78 224 64 204 58 Z" fill="${hg}"/>` +
        `<path d="M232 64 C250 88 244 128 234 158 C228 180 224 194 224 206" fill="none" stroke="${hi}" stroke-width="5" opacity=".55" stroke-linecap="round"/>`;
    case 'goth':
      return `<path d="M126 90 C124 54 150 34 180 34 C212 34 236 56 234 90 L238 382 C230 398 206 402 194 388 L166 388 C154 402 130 398 122 382 Z" fill="${hg}"/>` +
        `<path d="M128 330 C150 342 210 342 234 330 L238 382 C230 398 206 402 194 388 L166 388 C154 402 130 398 122 382 Z" fill="${hi}" opacity=".33"/>` +
        `<path d="M142 74 C138 160 138 280 142 378M218 74 C222 160 222 280 218 378" fill="none" stroke="${hi}" stroke-width="4" opacity=".38" stroke-linecap="round"/>`;
    default:
      return '';
  }
}

// ---------- ВОЛОСЫ (спереди) ----------
export function hairFront(c, ctx) {
  const hg = ctx.hairG, hi = c.hairHi;
  switch (c.hairStyle) {
    case 'bob':
      return `<path d="M137 98 C139 60 158 42 184 42 C208 42 224 56 225 82 C212 70 195 70 180 79 C167 87 160 99 158 114 L158 136 C152 148 141 146 137 136 C133 122 134 108 137 98 Z" fill="${hg}"/>` +
        `<path d="M195 48 C212 56 223 70 225 84 C216 74 204 69 192 68 C197 60 198 54 195 48 Z" fill="${hi}" opacity=".75"/>` +
        `<path d="M223 84 C228 104 228 126 224 144 C218 134 218 112 219 92 Z" fill="${hg}"/>` +
        `<path d="M150 66 Q170 48 194 50" fill="none" stroke="${hi}" stroke-width="4" opacity=".45" stroke-linecap="round"/>`;
    case 'afro':
      return `<path d="M144 88 C146 60 162 48 180 48 C200 48 214 62 216 88 C206 73 194 67 180 67 C166 67 154 73 144 88 Z" fill="${hg}"/>` +
        `<path d="M142 90 Q134 94 136 104M218 90 Q226 94 224 104" fill="none" stroke="${c.hair}" stroke-width="3.5" stroke-linecap="round"/>` +
        `<path d="M152 66 Q166 52 186 52" fill="none" stroke="${hi}" stroke-width="4" opacity=".55" stroke-linecap="round"/>`;
    case 'hime':
      return `<path d="M134 96 C132 58 154 38 180 38 C206 38 228 58 226 96 L226 170 C220 174 214 170 212 158 L210 96 L206 88 L154 88 L150 96 L150 158 C148 170 142 174 136 170 Z" fill="${hg}"/>` +
        `<path d="M156 62 Q180 50 204 62" fill="none" stroke="${hi}" stroke-width="4.5" opacity=".5" stroke-linecap="round"/>` +
        `<path d="M147 100 L147 156M213 100 L213 156" fill="none" stroke="${hi}" stroke-width="2.5" opacity=".35"/>`;
    case 'wavy':
      return `<path d="M180 48 C160 48 142 64 138 92 C134 116 142 136 132 164 C146 160 152 140 152 120 C152 104 156 90 166 80 C172 74 178 66 180 58 Z" fill="${hg}"/>` +
        `<path d="M180 48 C200 48 218 64 222 92 C226 116 218 136 228 164 C214 160 208 140 208 120 C208 104 204 90 194 80 C188 74 182 66 180 58 Z" fill="${hg}"/>` +
        `<path d="M180 48 L180 62" stroke="${c.hair2}" stroke-width="2.5" stroke-linecap="round"/>` +
        `<circle cx="136" cy="148" r="3" fill="${GOLD}"/><circle cx="134" cy="162" r="3" fill="${GOLD}"/><circle cx="133" cy="176" r="3" fill="${GOLD}"/>` +
        `<path d="M160 62 Q168 52 178 50M200 62 Q192 52 182 50" fill="none" stroke="${hi}" stroke-width="4" opacity=".55" stroke-linecap="round"/>`;
    case 'waves':
      return `<path d="M138 94 C138 58 158 38 184 38 C208 38 224 58 225 88 C212 72 193 68 175 78 C161 86 152 100 150 118 C148 132 146 144 137 150 C131 132 133 110 138 94 Z" fill="${hg}"/>` +
        `<path d="M180 84 C166 92 158 106 156 126 C150 118 150 102 156 90 Z" fill="${hg}"/>` +
        `<path d="M168 50 Q192 42 212 62" fill="none" stroke="${hi}" stroke-width="5" opacity=".55" stroke-linecap="round"/>`;
    case 'victory':
      return `<path d="M138 96 C138 62 158 44 180 44 C202 44 222 62 222 96 C212 78 200 70 188 72 C176 68 160 74 150 88 Z" fill="${hg}"/>` +
        `<path d="M142 66 C140 42 164 31 180 46 C164 46 150 55 147 74 Z" fill="${hg}"/><path d="M218 66 C220 42 196 31 180 46 C196 46 210 55 213 74 Z" fill="${hg}"/>` +
        `<path d="M148 58 Q156 42 172 45M212 58 Q204 42 188 45" fill="none" stroke="${hi}" stroke-width="3.5" opacity=".7" stroke-linecap="round"/>` +
        `<path d="M158 84 Q168 72 180 76" fill="none" stroke="${hi}" stroke-width="4" opacity=".45" stroke-linecap="round"/>`;
    case 'pixie':
      return `<path d="M142 100 C140 62 158 38 188 36 C214 36 228 54 226 80 C222 68 214 60 202 60 C190 64 180 78 170 90 C160 100 148 102 142 100 Z" fill="${hg}"/>` +
        `<path d="M142 102 L146 118M147 104 L152 120M153 103 L158 116" stroke="${c.hair2}" stroke-width="2.2" opacity=".65" stroke-linecap="round"/>` +
        `<path d="M168 52 Q194 42 216 62" fill="none" stroke="${hi}" stroke-width="6" opacity=".65" stroke-linecap="round"/>`;
    case 'braids':
      return `<path d="M138 92 C140 56 160 40 180 40 C200 40 220 56 222 92" fill="none" stroke="${c.hair}" stroke-width="13" stroke-linecap="round"/>` +
        Array.from({ length: 10 }, (_, i) => {
          const a = Math.PI + i * Math.PI / 9, x = 180 + Math.cos(a) * 42, y = 82 + Math.sin(a) * 36;
          return `<path d="M${n(x - 4)} ${n(y + 3)} L${n(x + 4)} ${n(y - 3)}" stroke="${hi}" stroke-width="2.2" opacity=".7" stroke-linecap="round"/>`;
        }).join('') +
        `<path d="M148 108 Q152 122 149 136M212 108 Q208 122 211 136" fill="none" stroke="${c.hair}" stroke-width="5" stroke-linecap="round"/>` +
        `<circle cx="149" cy="138" r="2.6" fill="${GOLD}"/><circle cx="211" cy="138" r="2.6" fill="${GOLD}"/>`;
    case 'ponytail':
      return `<path d="M138 92 C140 58 160 42 184 42 C204 42 222 56 224 84 C214 70 198 64 180 66 C164 68 152 80 148 96 C146 108 144 116 138 122 Z" fill="${hg}"/>` +
        `<path d="M150 70 Q168 52 192 54" fill="none" stroke="${hi}" stroke-width="4.5" opacity=".5" stroke-linecap="round"/>` +
        `<circle cx="216" cy="48" r="5.5" fill="${c.accent}" stroke="#17131a" stroke-width="1.5"/>` +
        `<path d="M149 104 Q144 108 146 115M154 108 Q150 113 153 118" fill="none" stroke="${c.hair}" stroke-width="2.4" stroke-linecap="round"/>`;
    case 'goth':
      return `<path d="M134 96 C132 58 154 38 180 38 C206 38 228 58 226 96 L228 204 C220 208 212 202 210 190 L210 96 L212 86 C200 90 190 90 180 88 C170 90 160 90 148 86 L150 96 L150 190 C148 202 140 208 132 204 Z" fill="${hg}"/>` +
        `<path d="M160 64 Q180 52 200 64" fill="none" stroke="${hi}" stroke-width="4.5" opacity=".55" stroke-linecap="round"/>` +
        `<path d="M146 100 L146 190M214 100 L214 190" fill="none" stroke="${hi}" stroke-width="2.4" opacity=".3"/>` +
        `<path d="M196 92 Q206 100 210 114" fill="none" stroke="${hi}" stroke-width="3" opacity=".55" stroke-linecap="round"/>`;
    default:
      return '';
  }
}
