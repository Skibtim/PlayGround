// MUSE — общие геометрические примитивы одежды.
import { CX, n, pt, lerp, curve, segs, poly, W, armD, armX } from './art-core.js';

export function tubeD(c, y1, y2, o = {}) {
  const { pad1 = 1.5, pad2 = pad1, flare = 0, side = W, nSteps } = o;
  const steps = nSteps || Math.max(3, Math.ceil((y2 - y1) / 10));
  const left = [], right = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, y = lerp(y1, y2, t);
    const w = side(c, y) + lerp(pad1, pad2, t) + flare * t * t;
    left.push([CX - w, y]); right.push([CX + w, y]);
  }
  const rr = right.slice().reverse();
  return curve(left) + ` L${pt(rr[0])}` + segs(rr) + ' Z';
}

export function holeD(outer, holes) {
  return [outer, ...holes.filter(Boolean)].join(' ');
}

export function openTubeD(c, y1, y2, pad, gapTop, gapBot) {
  const outer = tubeD(c, y1, y2, { pad1: pad, pad2: pad });
  const gap = poly([[CX - gapTop, y1 - 4], [CX + gapTop, y1 - 4], [CX + gapBot, y2 + 4], [CX - gapBot, y2 + 4]]);
  return holeD(outer, [gap]);
}

export function openTubePathD(c, y1, y2, pad, gapPts) {
  return holeD(tubeD(c, y1, y2, { pad1: pad, pad2: pad }), [poly(gapPts)]);
}

export function flaredSkirtD(c, yTop, yBot, startW, hemW, bulge = 0) {
  const L = [CX - startW, yTop], R = [CX + startW, yTop];
  const bl = [CX - hemW, yBot], br = [CX + hemW, yBot];
  const left = curve([L, [CX - lerp(startW, hemW, 0.45) - bulge * 0.3, lerp(yTop, yBot, 0.45)], [CX - lerp(startW, hemW, 0.82) - bulge * 0.6, lerp(yTop, yBot, 0.82)], bl]);
  const rightPts = [br, [CX + lerp(startW, hemW, 0.82) + bulge * 0.6, lerp(yTop, yBot, 0.82)], [CX + lerp(startW, hemW, 0.45) + bulge * 0.3, lerp(yTop, yBot, 0.45)], R];
  return left + ` Q${CX} ${n(yBot + 9)} ${n(br[0])} ${n(br[1])}` + segs(rightPts) + ` Q${CX} ${n(yTop + 5)} ${n(L[0])} ${n(L[1])} Z`;
}

export function sleeveLayer(c, type, color, o = {}) {
  const width = o.width || 19;
  if (!type || type === 'none') return '';
  const s = c.body.sW;
  let out = '';
  for (const sg of [-1, 1]) {
    if (type === 'long' || type === 'wide') {
      out += `<path d="${armD(c, sg, 182, 340)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
      if (o.cuff) out += `<path d="M${n(CX + sg * (armX(c, 334) - width / 2))} 334 L${n(CX + sg * (armX(c, 334) + width / 2))} 334" stroke="${o.cuff}" stroke-width="3.5" opacity=".9"/>`;
    } else if (type === 'short') {
      out += `<path d="${armD(c, sg, 182, 252)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
    } else if (type === 'cap') {
      out += `<path d="${armD(c, sg, 182, 214)}" fill="none" stroke="${color}" stroke-width="${width + 2}" stroke-linecap="round"/>`;
      out += `<ellipse cx="${CX + sg * (s + 5)}" cy="198" rx="${width * 0.62}" ry="${width * 0.72}" fill="${color}"/>`;
    } else if (type === 'puff') {
      out += `<path d="${armD(c, sg, 186, 222)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
      out += `<ellipse cx="${CX + sg * (s + 9)}" cy="205" rx="17" ry="21" fill="${color}"/>`;
    } else if (type === 'offPuff') {
      out += `<path d="${armD(c, sg, 202, 232)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
      out += `<ellipse cx="${CX + sg * (s + 12)}" cy="211" rx="15" ry="18" fill="${color}"/>`;
    }
  }
  return out;
}
