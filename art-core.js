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
  const head = `M143 92 C143 60 159 44 180 44 C201 44 217 60 217 92 C217 111 209 128 195 141 C189 147 185 150 180 150 C175 150 171 147 165 141 C151 128 143 111 143 92 Z`;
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

// ---------- ЛИЦО (аниме) ----------
export function faceSvg(c, ctx) {
  const ex = c.face?.expr || 'smile';
  const line = '#22131f';
  const browCol = c.brow || '#2b1a30';
  let s = '';

  // Мягкие аниме-тени под подбородком и у висков
  s += `<path d="M166 141 Q180 148 194 141" fill="none" stroke="${c.skinShade}" stroke-width="2" opacity=".28" stroke-linecap="round"/>`;

  // ---------- Глаза ----------
  const eyeWhite = (cx, cy = 105) => `<path d="M${cx - 12.5} ${cy} C${cx - 12} ${cy - 11} ${cx - 5} ${cy - 15} ${cx} ${cy - 15} C${cx + 5} ${cy - 15} ${cx + 12} ${cy - 11} ${cx + 12.5} ${cy} C${cx + 10} ${cy + 10} ${cx + 5} ${cy + 14} ${cx} ${cy + 14} C${cx - 5} ${cy + 14} ${cx - 10} ${cy + 10} ${cx - 12.5} ${cy} Z" fill="#fffdfb"/>`;

  const iris = (cx, cy = 105, r = 8.8) =>
    `<circle cx="${cx}" cy="${cy + 0.4}" r="${r}" fill="${c.eyes}"/>` +
    `<path d="M${cx - r + 1.6} ${cy + r * 0.25} A${r - 1.4} ${r - 1.4} 0 0 0 ${cx + r - 1.6} ${cy + r * 0.25} Q${cx} ${cy + r * 1.1} ${cx - r + 1.6} ${cy + r * 0.25} Z" fill="#fff" opacity=".28"/>` +
    `<circle cx="${cx}" cy="${cy + 0.2}" r="${n(r * 0.34)}" fill="#1b1022"/>` +
    `<circle cx="${cx - r * 0.36}" cy="${cy - r * 0.34}" r="${n(r * 0.3)}" fill="#fff"/>` +
    `<circle cx="${cx + r * 0.38}" cy="${cy + r * 0.34}" r="${n(r * 0.15)}" fill="#fff" opacity=".9"/>`;

  const lashTop = (cx, cy = 105, lift = 0) => {
    const sg = cx > 180 ? 1 : -1;
    return `<path d="M${cx - sg * 13.5} ${cy - 3} C${cx - sg * 10} ${cy - 14 - lift} ${cx - sg * 2} ${cy - 17 - lift} ${cx + sg * 3} ${cy - 16 - lift} C${cx + sg * 9} ${cy - 14 - lift} ${cx + sg * 12.5} ${cy - 9} ${cx + sg * 13} ${cy - 4}" fill="none" stroke="${line}" stroke-width="3.5" stroke-linecap="round"/>` +
      `<path d="M${cx + sg * 13} ${cy - 5} L${cx + sg * 17.5} ${cy - 9 - lift * 0.4} L${cx + sg * 12.4} ${cy - 9}" fill="${line}"/>` +
      `<path d="M${cx - sg * 8} ${cy - 14 - lift} L${cx - sg * 9.5} ${cy - 18 - lift} M${cx - sg * 3} ${cy - 16 - lift} L${cx - sg * 3} ${cy - 20 - lift}" stroke="${line}" stroke-width="1.5" stroke-linecap="round"/>` +
      `<path d="M${cx - sg * 10} ${cy + 11} Q${cx} ${cy + 15.5} ${cx + sg * 10.5} ${cy + 10.5}" fill="none" stroke="${line}" stroke-width="1.2" opacity=".45" stroke-linecap="round"/>`;
  };

  const openEye = (cx, o = {}) => {
    const cy = 105 + (o.dy || 0);
    const sg = cx > 180 ? 1 : -1;
    const lx = o.lookX ?? 0, ly = o.lookY ?? 0;
    return eyeWhite(cx, cy) + iris(cx + lx, cy + ly, o.r || 8.8) +
      (o.sparkle ? `<path d="M${cx + lx + 1} ${cy + ly - 6} l1.4 3.2 l3.2 1.4 l-3.2 1.4 l-1.4 3.2 l-1.4 -3.2 l-3.2 -1.4 l3.2 -1.4 Z" fill="#fff"/>` : '') +
      lashTop(cx, cy) +
      (o.lid ? `<path d="M${cx - 13} ${cy - 3} Q${cx} ${cy - 10} ${cx + 13} ${cy - 3} L${cx + 13} ${cy - 16} L${cx - 13} ${cy - 16} Z" fill="${c.skin}"/>` : '');
  };

  // Полуприкрытые глаза (cool / smirk / pout)
  const halfEye = (cx, o = {}) => {
    const cy = 108 + (o.dy || 0);
    const lx = o.lookX ?? 0;
    return `<path d="M${cx - 12.5} ${cy - 1} Q${cx} ${cy - 9} ${cx + 12.5} ${cy - 1} Q${cx + 9} ${cy + 8} ${cx} ${cy + 9} Q${cx - 9} ${cy + 8} ${cx - 12.5} ${cy - 1} Z" fill="#fffdfb"/>` +
      `<circle cx="${cx + lx}" cy="${cy}" r="7.3" fill="${c.eyes}"/>` +
      `<path d="M${cx + lx - 6} ${cy + 1.5} Q${cx + lx} ${cy + 7.5} ${cx + lx + 6} ${cy + 1.5} Z" fill="#fff" opacity=".3"/>` +
      `<circle cx="${cx + lx}" cy="${cy}" r="3.1" fill="#1b1022"/>` +
      `<circle cx="${cx + lx - 2.5}" cy="${cy - 2.4}" r="2" fill="#fff"/>` +
      `<path d="M${cx - 14} ${cy - 1} Q${cx} ${cy - 10} ${cx + 14} ${cy - 1}" fill="none" stroke="${line}" stroke-width="3.5" stroke-linecap="round"/>` +
      `<path d="M${cx + (cx > 180 ? 14 : -14)} ${cy - 2} l${cx > 180 ? 4 : -4} -4" stroke="${line}" stroke-width="2.6" stroke-linecap="round"/>`;
  };

  const closedHit = (cx) =>
    `<path d="M${cx - 12} 107 Q${cx} 95 ${cx + 12} 107" fill="none" stroke="${line}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M${cx + (cx > 180 ? 12 : -12)} 107 l${cx > 180 ? 4 : -4} -3" stroke="${line}" stroke-width="2.4" stroke-linecap="round"/>`;

  const closedCalm = (cx) =>
    `<path d="M${cx - 11} 104 Q${cx} 111 ${cx + 11} 104" fill="none" stroke="${line}" stroke-width="3.1" stroke-linecap="round"/>` +
    `<path d="M${cx + (cx > 180 ? 11 : -11)} 104.5 l${cx > 180 ? 3 : -3} 2.4" stroke="${line}" stroke-width="2" stroke-linecap="round"/>`;

  // Брови
  const brow = (cx, mood = 'soft') => {
    const sg = cx > 180 ? 1 : -1;
    let d;
    if (mood === 'angry') d = `M${cx - sg * 11} ${86 + 1} Q${cx} ${88} ${cx + sg * 11} ${85}`;
    else if (mood === 'worried') d = `M${cx - sg * 11} ${89} Q${cx} ${84} ${cx + sg * 11} ${87}`;
    else if (mood === 'raised') d = `M${cx - sg * 11} ${86} Q${cx} ${80} ${cx + sg * 11} ${85}`;
    else if (mood === 'flat') d = `M${cx - sg * 11} ${86} L${cx + sg * 11} ${86}`;
    else d = `M${cx - sg * 11} ${87} Q${cx} ${82} ${cx + sg * 11} ${86}`;
    return `<path d="${d}" fill="none" stroke="${browCol}" stroke-width="2.6" stroke-linecap="round"/>`;
  };

  // Глаза и брови по выражению
  let brows = [brow(160, 'soft'), brow(200, 'soft')];
  let eyes = openEye(160) + openEye(200);
  let mouth = '';
  let extra = '';
  let blushK = 0.3;

  switch (ex) {
    case 'wink':
      eyes = openEye(160, { sparkle: true }) + closedHit(200);
      brows = [brow(160, 'soft'), brow(200, 'raised')];
      mouth = `<path d="M166 130 Q180 140 194 129" fill="none" stroke="${c.lips}" stroke-width="3" stroke-linecap="round"/><path d="M172 136 Q180 142 188 136" fill="${c.lips}" opacity=".35"/>`;
      blushK = 0.4;
      break;
    case 'grin':
      eyes = openEye(160, { sparkle: true }) + openEye(200, { sparkle: true });
      brows = [brow(160, 'raised'), brow(200, 'raised')];
      mouth = `<path d="M163 128 Q180 136 197 127 Q192 147 180 148 Q168 147 163 128 Z" fill="#4a1224" stroke="${c.lips}" stroke-width="2"/>` +
        `<path d="M167 130 Q180 136 193 129 L189 134 Q180 138 171 134 Z" fill="#fffaf7"/>` +
        `<path d="M172 143 Q180 148 188 142 Q183 138 180 141 Q177 138 172 143 Z" fill="#e2687e"/>` +
        `<path d="M174 129 L176 136 L179 130 Z" fill="#fffaf7"/>`;
      blushK = 0.45;
      break;
    case 'smile':
      eyes = openEye(160) + openEye(200);
      mouth = `<path d="M167 130 Q180 141 193 129" fill="none" stroke="${c.lips}" stroke-width="3.1" stroke-linecap="round"/>` +
        `<path d="M171 136 Q180 144 189 136" fill="${c.lips}" opacity=".32"/>` +
        `<path d="M183 136 Q185 138 184 140" fill="none" stroke="${c.lips}" stroke-width="1.2" opacity=".5" stroke-linecap="round"/>`;
      break;
    case 'shy':
      eyes = openEye(160, { lookX: 2.6, lookY: 1.6, dy: 1 }) + openEye(200, { lookX: 2.6, lookY: 1.6, dy: 1 });
      brows = [brow(160, 'worried'), brow(200, 'worried')];
      mouth = `<path d="M174 134 Q177 137 180 134 Q183 137 186 134" fill="none" stroke="${c.lips}" stroke-width="2.6" stroke-linecap="round"/>`;
      blushK = 0.75;
      extra = `<path d="M148 120 l4 -3 M152 124 l4 -3 M156 127 l4 -3 M208 120 l-4 -3 M204 124 l-4 -3 M200 127 l-4 -3" stroke="${c.blush}" stroke-width="2" opacity=".7" stroke-linecap="round"/>`;
      break;
    case 'cool':
      eyes = halfEye(160) + halfEye(200);
      brows = [brow(160, 'flat'), brow(200, 'flat')];
      mouth = `<path d="M171 134 Q180 136 190 132" fill="none" stroke="${c.lips}" stroke-width="2.8" stroke-linecap="round"/>`;
      blushK = 0.12;
      break;
    case 'smirk':
      eyes = openEye(160, { lookX: -1.2 }) + halfEye(200, { lookX: 1.5 });
      brows = [brow(160, 'flat'), brow(200, 'raised')];
      mouth = `<path d="M168 133 Q179 139 193 127" fill="none" stroke="${c.lips}" stroke-width="3" stroke-linecap="round"/><path d="M168 132 Q176 136 180 134" fill="${c.lips}" opacity=".4"/>`;
      blushK = 0.2;
      break;
    case 'pout':
      eyes = halfEye(160, { lookX: -1 }) + halfEye(200, { lookX: 1 });
      brows = [brow(160, 'worried'), brow(200, 'worried')];
      mouth = `<path d="M173 135 Q177 130 180 134 Q183 130 187 135 Q184 142 180 141 Q176 142 173 135 Z" fill="${c.lips}" opacity=".9"/>` +
        `<path d="M176 136 Q180 138 184 136" fill="none" stroke="#fff" stroke-width="1.2" opacity=".4" stroke-linecap="round"/>`;
      blushK = 0.5;
      break;
    case 'star':
      eyes = openEye(160, { sparkle: true, r: 9.3 }) + openEye(200, { sparkle: true, r: 9.3 });
      brows = [brow(160, 'raised'), brow(200, 'raised')];
      mouth = `<path d="M169 129 Q180 135 191 128 Q187 143 180 144 Q173 143 169 129 Z" fill="#4a1224" stroke="${c.lips}" stroke-width="2"/><path d="M173 132 Q180 135 187 131 L185 135 Q180 137 175 135 Z" fill="#fffaf7"/><path d="M175 139 Q180 143 185 138 Z" fill="#e2687e"/>`;
      blushK = 0.55;
      break;
    case 'tongue':
      eyes = openEye(160, { sparkle: true }) + closedHit(200);
      brows = [brow(160, 'raised'), brow(200, 'raised')];
      mouth = `<path d="M166 129 Q180 139 194 128 Q190 141 180 142 Q170 141 166 129 Z" fill="#4a1224" stroke="${c.lips}" stroke-width="2"/>` +
        `<path d="M166 129 Q180 134 194 128 L190 133 Q180 137 170 133 Z" fill="#fffaf7"/>` +
        `<path d="M177 138 Q180 136 187 140 Q189 149 183 151 Q176 152 175 145 Z" fill="#e2687e" stroke="#b73a55" stroke-width="1"/>` +
        `<path d="M180 140 L180 148" stroke="#b73a55" stroke-width="1" opacity=".6"/>`;
      blushK = 0.4;
      break;
    case 'calm':
      eyes = closedCalm(160) + closedCalm(200);
      brows = [brow(160, 'soft'), brow(200, 'soft')];
      mouth = `<path d="M170 131 Q180 139 190 131" fill="none" stroke="${c.lips}" stroke-width="2.8" stroke-linecap="round"/>`;
      blushK = 0.38;
      break;
    case 'cold':
      eyes = halfEye(160, { lookX: -1.6 }) + halfEye(200, { lookX: -1.6 });
      brows = [brow(160, 'angry'), brow(200, 'angry')];
      mouth = `<path d="M171 134 L190 134" fill="none" stroke="${c.lips}" stroke-width="2.8" stroke-linecap="round"/>`;
      blushK = 0.08;
      break;
    default:
      break;
  }
  s += brows[0] + brows[1] + eyes;

  // Румянец
  s += `<ellipse cx="153" cy="121" rx="11" ry="5.4" fill="${c.blush}" opacity="${blushK}"/><ellipse cx="207" cy="121" rx="11" ry="5.4" fill="${c.blush}" opacity="${blushK}"/>` + extra;

  // Нос — маленькая аниме-чёрточка
  s += `<path d="M179.5 119 Q181.5 120.5 179.5 122" fill="none" stroke="${c.skinShade}" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>`;
  if (c.details?.noseRing) s += `<circle cx="184" cy="121" r="2.8" fill="none" stroke="#d7dbea" stroke-width="1.5"/>`;
  if (c.details?.beautyMark) s += `<circle cx="196" cy="123" r="1.6" fill="#3a1e1c" opacity=".8"/>`;
  if (c.details?.freckles) {
    const pts = [[158, 116], [163, 119], [154, 120], [198, 116], [193, 119], [202, 120], [173, 119], [187, 119]];
    s += pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r=".95" fill="${c.skinShade}" opacity=".55"/>`).join('');
  }

  // Губы / рот
  if (mouth) s += mouth;
  else s += `<path d="M169 131 Q180 140 191 130" fill="none" stroke="${c.lips}" stroke-width="3" stroke-linecap="round"/>`;
  return s;
}

// ---------- ВОЛОСЫ (сзади, аниме) ----------
export function hairBack(c, ctx) {
  const hg = ctx.hairG, hi = c.hairHi, h2 = c.hair2;
  const hl = (d, w = 5, op = .42) => `<path d="${d}" fill="none" stroke="${hi}" stroke-width="${w}" opacity="${op}" stroke-linecap="round"/>`;
  switch (c.hairStyle) {
    case 'twintails':
      return `<path d="M128 92 C124 52 150 28 180 28 C210 28 236 52 232 92 L234 128 L126 128 Z" fill="${hg}"/>` +
        `<path d="M130 78 C92 74 70 118 76 172 C80 218 92 268 104 298 C110 314 128 312 130 292 C126 250 116 210 122 170 C126 142 138 114 152 100 Z" fill="${hg}"/>` +
        `<path d="M230 78 C268 74 290 118 284 172 C280 218 268 268 256 298 C250 314 232 312 230 292 C234 250 244 210 238 170 C234 142 222 114 208 100 Z" fill="${hg}"/>` +
        hl('M116 104 C94 138 98 202 112 262', 5, .38) + hl('M244 104 C266 138 262 202 248 262', 5, .38) +
        `<path d="M104 318 C96 348 108 372 126 378 C120 358 124 336 132 314 Z" fill="${hg}"/>` +
        `<path d="M256 318 C264 348 252 372 234 378 C240 358 236 336 228 314 Z" fill="${hg}"/>`;
    case 'himeLong':
      return `<path d="M124 92 C122 50 150 28 180 28 C210 28 238 50 236 92 L244 398 C238 424 212 436 196 420 L164 420 C148 436 122 424 116 398 Z" fill="${hg}"/>` +
        `<path d="M116 398 C112 418 118 434 130 440 C126 424 128 410 132 394 Z" fill="${hg}"/>` +
        `<path d="M244 398 C248 418 242 434 230 440 C234 424 232 410 228 394 Z" fill="${hg}"/>` +
        hl('M136 86 C130 180 130 310 136 412', 6, .3) + hl('M224 86 C230 180 230 310 224 412', 6, .3) +
        hl('M152 140 C148 230 150 330 154 408', 3.5, .25) + hl('M208 140 C212 230 210 330 206 408', 3.5, .25);
    case 'bobBuns':
      return `<g fill="${hg}"><circle cx="146" cy="36" r="25"/><circle cx="214" cy="36" r="25"/></g>` +
        `<circle cx="146" cy="36" r="25" fill="none" stroke="${h2}" stroke-width="2" opacity=".35"/><circle cx="214" cy="36" r="25" fill="none" stroke="${h2}" stroke-width="2" opacity=".35"/>` +
        `<path d="M146 28 C136 32 134 42 140 48 M214 28 C224 32 226 42 220 48" fill="none" stroke="${hi}" stroke-width="3.4" opacity=".6" stroke-linecap="round"/>` +
        `<path d="M128 94 C124 56 150 40 180 40 C210 40 236 56 232 94 L242 146 C244 166 228 176 216 162 L212 132 L148 132 L144 162 C132 176 116 166 118 146 Z" fill="${hg}"/>` +
        hl('M138 84 C128 108 128 132 124 148', 4.5, .36) + hl('M222 84 C232 108 232 132 236 148', 4.5, .36);
    case 'drillTwin':
      return `<path d="M126 90 C124 50 150 28 180 28 C210 28 236 50 234 90 L240 356 C230 372 204 372 192 356 L168 356 C156 372 130 372 120 356 Z" fill="${hg}"/>` +
        `<g fill="${hg}"><ellipse cx="116" cy="168" rx="26" ry="30"/><ellipse cx="108" cy="216" rx="24" ry="28"/><ellipse cx="112" cy="262" rx="21" ry="26"/><ellipse cx="104" cy="304" rx="17" ry="22"/><ellipse cx="108" cy="338" rx="11" ry="16"/></g>` +
        `<g fill="${hg}"><ellipse cx="244" cy="168" rx="26" ry="30"/><ellipse cx="252" cy="216" rx="24" ry="28"/><ellipse cx="248" cy="262" rx="21" ry="26"/><ellipse cx="256" cy="304" rx="17" ry="22"/><ellipse cx="252" cy="338" rx="11" ry="16"/></g>` +
        `<g fill="none" stroke="${hi}" stroke-width="3.4" opacity=".5" stroke-linecap="round"><path d="M98 160 Q116 150 132 166"/><path d="M90 210 Q108 200 126 216"/><path d="M94 256 Q110 246 128 260"/><path d="M90 298 Q104 290 118 302"/>` +
        `<path d="M262 160 Q244 150 228 166"/><path d="M270 210 Q252 200 234 216"/><path d="M266 256 Q250 246 232 260"/><path d="M270 298 Q256 290 242 302"/></g>` +
        hl('M138 80 C132 160 132 260 136 348', 5, .28) + hl('M222 80 C228 160 228 260 224 348', 5, .28);
    case 'mermaidWave':
      return `<path d="M126 92 C122 50 150 28 180 28 C210 28 238 50 234 92 C248 124 230 156 246 190 C260 222 236 250 250 286 C262 318 238 344 246 380 C250 408 226 426 208 414 C196 430 164 430 152 414 C134 426 110 408 114 380 C122 344 98 318 110 286 C124 250 100 222 114 190 C130 156 112 124 126 92 Z" fill="${hg}"/>` +
        hl('M132 120 C118 156 140 184 126 216 C112 248 138 272 124 304 C112 334 136 356 128 388', 5.5, .42) +
        hl('M228 120 C242 156 220 184 234 216 C248 248 222 272 236 304 C248 334 224 356 232 388', 5.5, .42) +
        hl('M150 60 C168 48 196 48 214 60', 6, .4);
    case 'gyaruPony':
      return `<path d="M126 94 C122 50 150 28 180 28 C210 28 236 50 232 94 L234 126 L126 126 Z" fill="${hg}"/>` +
        `<path d="M206 38 C244 20 286 48 294 96 C302 146 290 184 302 226 C312 264 288 300 270 322 C254 342 232 332 238 306 C248 268 262 232 254 194 C246 156 232 118 210 88 Z" fill="${hg}"/>` +
        `<path d="M272 336 C264 366 240 382 220 378 C236 364 244 346 250 324 Z" fill="${hg}"/>` +
        hl('M238 56 C270 76 278 122 276 166 C274 208 286 250 268 294', 6, .48) +
        hl('M196 44 C214 34 232 34 246 42', 6, .35);
    case 'straightLong':
      return `<path d="M126 92 C122 50 150 28 180 28 C210 28 238 50 234 92 L240 428 C236 448 218 452 206 440 L154 440 C142 452 124 448 120 428 Z" fill="${hg}"/>` +
        `<path d="M120 428 C114 448 124 462 138 464 C134 448 136 436 140 424 Z" fill="${hg}"/><path d="M240 428 C246 448 236 462 222 464 C226 448 224 436 220 424 Z" fill="${hg}"/>` +
        hl('M138 80 C132 180 132 330 138 436', 5.5, .34) + hl('M222 80 C228 180 228 330 222 436', 5.5, .34) +
        `<path d="M176 30 C174 12 196 8 198 24 C192 20 186 25 186 34 Z" fill="${hg}"/>`;
    case 'spikyShort':
      return `<path d="M126 80 L112 58 L134 58 L136 32 L156 46 L174 22 L190 46 L212 28 L216 54 L240 52 L228 82 L238 118 L226 140 L218 112 L142 112 L134 140 L122 118 Z" fill="${hg}"/>` +
        `<path d="M134 64 L146 48 L152 70 L166 40 L176 66 L188 44 L198 68 L214 48 L216 72 L230 64 L226 92 L136 92 Z" fill="${h2}" opacity=".55"/>` +
        hl('M150 52 L162 42 L168 60', 4, .5) + hl('M196 48 L206 42 L212 58', 4, .5);
    case 'sakuraLong':
      return `<path d="M126 92 C122 50 150 28 180 28 C210 28 238 50 234 92 C242 140 232 196 240 250 C248 304 232 358 238 404 C214 428 184 428 180 428 C176 428 146 428 122 404 C128 358 112 304 120 250 C128 196 118 140 126 92 Z" fill="${hg}"/>` +
        `<path d="M122 404 C118 424 128 440 142 446 C136 430 138 416 144 402 Z" fill="${hg}"/><path d="M238 404 C242 424 232 440 218 446 C224 430 222 416 216 402 Z" fill="${hg}"/>` +
        hl('M136 108 C130 190 138 280 132 380', 5.5, .36) + hl('M224 108 C230 190 222 280 228 380', 5.5, .36) +
        `<path d="M140 70 C154 56 170 54 180 76 C170 94 148 94 136 82 Z" fill="${hg}"/><circle cx="144" cy="76" r="6" fill="${c.accent}"/><circle cx="144" cy="76" r="2.4" fill="#fff" opacity=".7"/>`;
    case 'cyberBob':
      return `<path d="M128 92 C124 52 150 28 180 28 C210 28 236 52 232 92 L234 132 L126 132 Z" fill="${hg}"/>` +
        `<path d="M226 78 C252 96 262 146 256 196 C252 232 238 258 226 272 C218 258 226 232 230 202 C236 164 232 122 216 98 Z" fill="${hg}"/>` +
        `<path d="M134 88 L112 120 L132 122 L126 150 L148 130 Z" fill="${hg}"/>` +
        hl('M236 112 C248 142 248 190 238 238', 4, .4);
    default:
      return '';
  }
}

// ---------- ВОЛОСЫ (спереди, аниме) ----------
export function hairFront(c, ctx) {
  const hg = ctx.hairG, hi = c.hairHi, h2 = c.hair2;
  const hl = (d, w = 5, op = .45) => `<path d="${d}" fill="none" stroke="${hi}" stroke-width="${w}" opacity="${op}" stroke-linecap="round"/>`;
  switch (c.hairStyle) {
    case 'twintails':
      return `<path d="M136 96 C132 56 156 34 180 34 C204 34 228 56 224 96 C220 80 208 72 196 76 C188 86 184 96 182 104 C176 90 166 82 156 86 C148 94 142 104 138 110 Z" fill="${hg}"/>` +
        `<path d="M134 88 C128 108 128 130 134 148 C142 146 146 128 146 106 Z" fill="${hg}"/>` +
        `<path d="M226 88 C232 108 232 130 226 148 C218 146 214 128 214 106 Z" fill="${hg}"/>` +
        `<circle cx="134" cy="88" r="7" fill="${c.accent}"/><circle cx="226" cy="88" r="7" fill="${c.accent}"/>` +
        `<circle cx="134" cy="88" r="2.6" fill="#fff" opacity=".65"/><circle cx="226" cy="88" r="2.6" fill="#fff" opacity=".65"/>` +
        hl('M148 64 C160 48 180 44 198 50', 5.5, .5) + hl('M192 78 C188 88 185 96 183 102', 3, .35);
    case 'himeLong':
      return `<path d="M136 90 C134 54 156 34 180 34 C204 34 226 54 224 90 Q212 80 202 86 Q192 78 180 86 Q168 78 158 86 Q148 80 136 90 Z" fill="${hg}"/>` +
        `<path d="M136 84 C128 122 128 176 134 216 L146 214 C142 176 142 124 150 92 Z" fill="${hg}"/>` +
        `<path d="M224 84 C232 122 232 176 226 216 L214 214 C218 176 218 124 210 92 Z" fill="${hg}"/>` +
        hl('M148 66 C162 48 186 46 204 58', 5.5, .5);
    case 'bobBuns':
      return `<path d="M138 94 C136 58 156 40 182 40 C206 40 224 54 226 80 C216 68 204 66 194 70 C186 80 180 92 178 102 C172 88 160 82 151 88 C146 96 144 106 142 112 Z" fill="${hg}"/>` +
        `<path d="M138 86 C128 104 128 128 136 148 C144 142 148 118 148 100 Z" fill="${hg}"/>` +
        `<path d="M226 84 C236 104 236 128 226 148 C218 142 214 118 214 100 Z" fill="${hg}"/>` +
        `<path d="M148 34 C142 44 142 52 148 58 M212 34 C218 44 218 52 212 58" fill="none" stroke="${hi}" stroke-width="3" opacity=".55" stroke-linecap="round"/>` +
        hl('M152 62 C166 48 188 46 204 58', 5, .45);
    case 'drillTwin':
      return `<path d="M136 94 C134 56 156 34 180 34 C204 34 226 56 224 94 C218 82 212 76 204 80 C198 90 194 100 192 108 C186 94 178 86 170 90 C164 98 158 100 152 88 C146 94 142 104 138 112 Z" fill="${hg}"/>` +
        `<path d="M134 86 C124 118 124 156 132 190 L146 186 C142 154 144 122 152 96 Z" fill="${hg}"/>` +
        `<path d="M226 86 C236 118 236 156 228 190 L214 186 C218 154 216 122 208 96 Z" fill="${hg}"/>` +
        hl('M152 62 C168 46 196 48 212 66', 5, .45);
    case 'mermaidWave':
      return `<path d="M136 94 C132 58 154 34 182 34 C206 34 226 56 225 86 C216 72 200 66 184 72 C174 80 168 94 166 110 C158 102 148 104 142 116 Z" fill="${hg}"/>` +
        `<path d="M138 82 C126 112 136 140 126 168 C142 164 148 136 150 112 Z" fill="${hg}"/>` +
        `<path d="M222 80 C234 112 224 144 232 176 C216 170 210 136 208 108 Z" fill="${hg}"/>` +
        hl('M160 58 C178 42 204 46 218 62', 5.5, .48);
    case 'gyaruPony':
      return `<path d="M134 94 C132 54 156 32 184 32 C208 32 228 54 226 88 C218 72 204 64 190 68 C180 76 172 88 168 102 C162 88 152 82 144 90 C140 98 138 106 136 112 Z" fill="${hg}"/>` +
        `<path d="M140 70 C124 64 116 48 124 34 C132 46 138 52 150 54 Z" fill="${hg}"/>` +
        `<path d="M146 62 C162 46 190 42 210 54" fill="none" stroke="${hi}" stroke-width="7" opacity=".55" stroke-linecap="round"/>` +
        `<path d="M140 84 C130 106 128 132 134 156 C142 150 148 124 150 100 Z" fill="${hg}"/>` +
        `<path d="M224 84 C234 108 236 136 228 162 C220 152 216 124 214 100 Z" fill="${hg}"/>` +
        `<circle cx="216" cy="34" r="7" fill="${c.accent}"/>`;
    case 'straightLong':
      return `<path d="M137 92 C135 54 157 34 180 34 C203 34 225 54 223 92 C218 78 208 70 198 74 C190 84 184 96 180 110 C176 96 170 84 162 76 C152 72 142 80 137 92 Z" fill="${hg}"/>` +
        `<path d="M136 86 C126 124 126 184 134 236 L146 234 C140 184 142 126 152 96 Z" fill="${hg}"/>` +
        `<path d="M224 86 C234 124 234 184 226 236 L214 234 C220 184 218 126 208 96 Z" fill="${hg}"/>` +
        `<path d="M187 40 C190 20 210 16 212 32 C204 26 196 32 196 42 Z" fill="${hg}"/>` +
        hl('M150 64 C166 48 190 46 206 58', 5.5, .5) +
        `<path d="M214 70 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" fill="${c.accent}"/>`;
    case 'spikyShort':
      return `<path d="M138 98 C134 60 156 36 186 36 C212 36 230 56 226 84 C220 70 210 64 198 64 C188 70 176 84 166 98 C160 92 152 90 146 96 Z" fill="${hg}"/>` +
        `<path d="M140 92 L128 110 L144 106 L142 124 L154 108 Z" fill="${hg}"/>` +
        `<path d="M188 74 L204 84 L196 92 L212 106 L190 100 Z" fill="${h2}" opacity=".7"/>` +
        hl('M160 54 C178 42 202 46 216 62', 5.5, .55);
    case 'sakuraLong':
      return `<path d="M136 92 C134 56 156 34 184 34 C206 34 226 54 224 88 C216 72 204 68 194 74 C184 86 176 98 172 110 C166 94 158 84 150 88 C144 96 140 106 137 114 Z" fill="${hg}"/>` +
        `<path d="M136 86 C126 114 130 146 138 172 L150 168 C144 142 144 116 152 96 Z" fill="${hg}"/>` +
        `<path d="M224 84 C232 112 228 146 220 174 L208 168 C214 142 214 116 208 96 Z" fill="${hg}"/>` +
        hl('M152 62 C170 46 198 48 214 64', 5.5, .48);
    case 'cyberBob':
      return `<path d="M136 94 C134 56 156 34 180 34 C204 34 226 56 224 90 C216 74 202 68 188 74 C176 84 164 94 156 102 C150 92 142 90 136 94 Z" fill="${hg}"/>` +
        `<path d="M222 84 C234 104 234 134 224 162 C216 148 214 120 212 100 Z" fill="${hg}"/>` +
        `<path d="M178 38 C180 16 200 12 204 28 C196 22 188 26 188 40 Z" fill="${hg}"/>` +
        `<path d="M150 74 L194 66" stroke="${hi}" stroke-width="4" opacity=".6" stroke-linecap="round"/>` +
        `<circle cx="132" cy="112" r="4.5" fill="${c.accent}"/>`;
    default:
      return '';
  }
}
