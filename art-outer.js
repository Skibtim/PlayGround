// MUSE — верхние слои (9 фасонов) и обувь (9 фасонов).
import { CX, n, pt, W, legW, armD, armX, curve, poly, GOLD } from './art-core.js';
import { tubeD, holeD, openTubeD, sleeveLayer } from './art-shape.js';

export function drawOuter(c, look, ctx) {
  // У раздельного комплекта верхний слой красится в акцент c, у платья — во второй цвет b.
  const a = look.dress ? look.b : look.c;
  const ac = look.dress ? look.c : '#ffffff';
  const pcol = look.dress ? look.c : look.b;
  const pat = look.pat;
  const sW = c.body.sW, wW = c.body.wW, hW = c.body.hW;
  let s = '';
  const F = (d, fill, rule = 'evenodd') => { s += `<path d="${d}" fill="${fill}" fill-rule="${rule}"/>`; };
  const P = (d, color = pcol) => { s += ctx.pat(d, pat, color, true); };
  const edge = (d, col = '#000', op = .26) => { s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2" opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`; };

  switch (look.outer) {
    case 'bomber': {
      s += sleeveLayer(c, 'long', a, { cuff: ac });
      const hem = openTubeD(c, 253, 267, 6, 20, 22);
      F(hem, ac);
      const d = openTubeD(c, 181, 262, 5, 16, 21);
      F(d, a);
      edge(`M${CX - 16} 181 L${CX - 21} 260M${CX + 16} 181 L${CX + 21} 260`);
      edge(`M${CX + 18} 188 L${CX + 22} 252`, ac, .9);
      s += `<path d="M${CX - 17} 181 Q${CX - 26} 192 ${CX - 30} 204 L${CX - 21} 208 Q${CX - 14} 196 ${CX - 9} 184 Z" fill="${a}" stroke="${ac}" stroke-width="1.8"/>`;
      s += `<path d="M${CX + 17} 181 Q${CX + 26} 192 ${CX + 30} 204 L${CX + 21} 208 Q${CX + 14} 196 ${CX + 9} 184 Z" fill="${a}" stroke="${ac}" stroke-width="1.8"/>`;
      s += `<path d="M${CX - 38} 196 C${CX - 44} 225 ${CX - 38} 250 ${CX - 34} 259" fill="none" stroke="#fff" stroke-width="2.6" opacity=".2" stroke-linecap="round"/>`;
      break;
    }
    case 'blazer': {
      s += sleeveLayer(c, 'long', a);
      const d = openTubeD(c, 184, 326, 4, 12, 18);
      F(d, a); P(d);
      edge(`M${CX - 12} 184 L${CX - 18} 324M${CX + 12} 184 L${CX + 18} 324`);
      for (const sg of [-1, 1]) {
        const lap = poly([[CX + sg * 13, 183], [CX + sg * 34, 190], [CX + sg * 22, 240], [CX + sg * 5, 256], [CX + sg * 7, 226]]);
        s += `<path d="${lap}" fill="${a}" stroke="#000" stroke-opacity=".24" stroke-width="1.5"/>`;
        s += `<path d="M${CX + sg * 30} 193 L${CX + sg * 20} 234 L${CX + sg * 8} 249" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".9"/>`;
      }
      for (const y of [268, 288, 306]) s += `<circle cx="${CX + 10}" cy="${y}" r="3.2" fill="${ac}" stroke="#000" stroke-opacity=".25" stroke-width="0.9"/>`;
      s += `<path d="M${CX - 8} 274 L${CX - 8} 322" stroke="#fff" stroke-width="2" opacity=".16"/>`;
      break;
    }
    case 'cardigan': {
      s += sleeveLayer(c, 'long', a);
      const d = openTubeD(c, 181, 257, 5, 15, 19);
      F(d, a); P(d);
      edge(`M${CX - 15} 181 L${CX - 19} 256M${CX + 15} 181 L${CX + 19} 256`);
      s += `<path d="M${CX - 16} 246 L${CX - 19} 255M${CX - 8} 246 L${CX - 10} 256M${CX} 246 L${CX} 256M${CX + 8} 246 L${CX + 10} 256M${CX + 16} 246 L${CX + 19} 255" stroke="#000" stroke-width="1.3" opacity=".16"/>`;
      for (const y of [206, 224, 242]) s += `<circle cx="${CX - 15}" cy="${y}" r="2.4" fill="${ac}"/>`;
      break;
    }
    case 'puffer': {
      s += sleeveLayer(c, 'long', a);
      const d = openTubeD(c, 179, 261, 8, 18, 24);
      F(d, a); P(d);
      edge(`M${CX - 18} 179 L${CX - 24} 260M${CX + 18} 179 L${CX + 24} 260`);
      for (const y of [194, 212, 230, 247]) s += `<path d="M${n(CX - W(c, y) - 8)} ${y} Q${CX - 24} ${y + 5} ${CX - 20} ${y + 1}M${n(CX + W(c, y) + 8)} ${y} Q${CX + 24} ${y + 5} ${CX + 20} ${y + 1}" fill="none" stroke="#000" stroke-width="1.4" opacity=".25"/>`;
      for (const y of [214, 240, 266, 292, 316]) for (const sg of [-1, 1]) s += `<path d="M${n(CX + sg * (armX(c, y) - 9))} ${y} L${n(CX + sg * (armX(c, y) + 9))} ${y}" stroke="#000" stroke-width="1.5" opacity=".25"/>`;
      for (const sg of [-1, 1]) s += `<path d="M${CX + sg * 10} 177 Q${CX + sg * 24} 160 ${CX + sg * 36} 178 L${CX + sg * 34} 198 Q${CX + sg * 20} 190 ${CX + sg * 10} 190 Z" fill="${a}" stroke="${ac}" stroke-width="2"/>`;
      s += `<path d="M${CX - 42} 194 C${CX - 50} 220 ${CX - 42} 244 ${CX - 38} 252" fill="none" stroke="#fff" stroke-width="3.5" opacity=".25" stroke-linecap="round"/>`;
      break;
    }
    case 'shrug': {
      s += sleeveLayer(c, 'long', a);
      const d = openTubeD(c, 180, 199, 4.5, 12, 14);
      F(d, a); P(d);
      edge(`M${CX - 12} 180 L${CX - 14} 198M${CX + 12} 180 L${CX + 14} 198`);
      s += `<path d="M${CX - 44} 188 Q${CX} 198 ${CX + 44} 188" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".85"/>`;
      break;
    }
    case 'parka': {
      s += sleeveLayer(c, 'long', a);
      const d = openTubeD(c, 180, 508, 8, 22, 34);
      F(d, a); P(d);
      edge(`M${CX - 22} 180 L${CX - 34} 506M${CX + 22} 180 L${CX + 34} 506`);
      for (const sg of [-1, 1]) {
        s += `<rect x="${n(CX + sg * (W(c, 436) + 5) - 10)}" y="414" width="20" height="26" rx="3" fill="#000" opacity=".18" stroke="${ac}" stroke-width="1.6"/>`;
        s += `<path d="M${n(CX + sg * 16)} 190 L${n(CX + sg * 19)} 270" stroke="${ac}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${CX + sg * 19}" cy="273" r="3.2" fill="${ac}"/>`;
      }
      // Меховой капюшон
      const fur = [[-52, 192, 14], [-42, 178, 15], [-30, 170, 14], [-19, 182, 11], [-42, 208, 12], [52, 192, 14], [42, 178, 15], [30, 170, 14], [19, 182, 11], [42, 208, 12]];
      for (const [dx, y, r] of fur) s += `<circle cx="${CX + dx}" cy="${y}" r="${r}" fill="#efe2d0" stroke="#c9b79f" stroke-width="1.2"/>`;
      s += `<path d="M${CX - 30} 167 Q${CX} 158 ${CX + 30} 167" fill="none" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/>`;
      break;
    }
    case 'cape': {
      const outer = `M${CX - sW - 8} 185 Q${CX} 171 ${CX + sW + 8} 185 L${n(CX + hW + 21)} 315 Q${CX} 334 ${n(CX - hW - 21)} 315 Z`;
      const gap = poly([[CX - 14, 177], [CX + 14, 177], [CX, 252]]);
      const d = holeD(outer, [gap]);
      F(d, a); P(d);
      edge(`M${CX - 14} 180 L${CX} 252 L${CX + 14} 180`, ac, .9);
      s += `<path d="M${n(CX - hW - 20)} 314 Q${CX} 333 ${n(CX + hW + 20)} 314" fill="none" stroke="${ac}" stroke-width="2.6" opacity=".8"/>`;
      s += `<path d="M${CX - 36} 202 C${CX - 48} 240 ${CX - 56} 280 ${CX - 62} 312M${CX + 36} 202 C${CX + 48} 240 ${CX + 56} 280 ${CX + 62} 312" fill="none" stroke="#fff" stroke-width="3" opacity=".18" stroke-linecap="round"/>`;
      for (const sg of [-1, 1]) s += `<path d="M${CX + sg * 14} 184 Q${CX + sg * 30} 170 ${CX + sg * 42} 186 L${CX + sg * 30} 204 Q${CX + sg * 20} 194 ${CX + sg * 10} 190 Z" fill="${a}" stroke="${ac}" stroke-width="2"/>`;
      break;
    }
    case 'kimono': {
      // Широкие рукава
      for (const sg of [-1, 1]) {
        const wing = poly([[CX + sg * (sW + 2), 184], [CX + sg * (sW + 39), 262], [CX + sg * (sW + 35), 388], [CX + sg * 36, 332], [CX + sg * (wW + 13), 276]]);
        s += `<path d="${wing}" fill="${a}"/>`;
        s += `<path d="M${CX + sg * (sW + 38)} 264 L${CX + sg * (sW + 34)} 384 L${CX + sg * 38} 332" fill="none" stroke="${ac}" stroke-width="2.4" opacity=".85"/>`;
      }
      const gapPts = [[CX - 27, 180], [CX + 27, 180], [CX + 11, 286], [CX + 26, 404], [CX - 26, 404], [CX - 11, 286]];
      const d = holeD(tubeD(c, 184, 402, { pad1: 6, pad2: 6 }), [poly(gapPts)]);
      F(d, a); P(d);
      edge(`M${CX - 27} 180 L${CX - 11} 286 L${CX - 26} 402M${CX + 27} 180 L${CX + 11} 286 L${CX + 26} 402`, ac, .9);
      s += `<path d="${tubeD(c, 276, 296, { pad1: 8, pad2: 8 })}" fill="${ac}"/>`;
      s += `<rect x="${CX - 12}" y="274" width="24" height="24" rx="5" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="1.5"/><circle cx="${CX}" cy="286" r="4.5" fill="${GOLD}"/>`;
      s += `<path d="M${CX - 4} 296 Q${CX - 14} 318 ${CX - 20} 330M${CX + 4} 296 Q${CX + 14} 318 ${CX + 20} 330" fill="none" stroke="${ac}" stroke-width="5" stroke-linecap="round"/>`;
      break;
    }
    case 'meshRobe': {
      const d = openTubeD(c, 184, 472, 7, 16, 23);
      s += `<g opacity=".3">${sleeveLayer(c, 'long', a, { width: 21 })}<path d="${d}" fill="${a}" fill-rule="evenodd"/></g>`;
      P(d);
      edge(`M${CX - 16} 184 L${CX - 23} 470M${CX + 16} 184 L${CX + 23} 470`, a, .85);
      s += `<path d="M${n(CX - W(c, 468) - 8)} 466 Q${CX} 476 ${n(CX + W(c, 468) + 8)} 466" fill="none" stroke="${a}" stroke-width="2.5" opacity=".85"/>`;
      s += `<path d="M${CX - 30} 206 C${CX - 42} 280 ${CX - 40} 380 ${CX - 48} 456M${CX + 30} 206 C${CX + 42} 280 ${CX + 40} 380 ${CX + 48} 456" fill="none" stroke="#fff" stroke-width="2.4" opacity=".22" stroke-linecap="round"/>`;
      break;
    }
    default: break;
  }
  return s;
}

// ---------- ОБУВЬ ----------
function legQuad(c, sg, y1, y2, outerPad = 2) {
  const ox1 = legW(c, y1) + outerPad, ix1 = 38 - legW(c, y1) - outerPad + 1;
  const ox2 = legW(c, y2) + outerPad, ix2 = 38 - legW(c, y2) - outerPad + 1;
  return poly([[CX + sg * ix1, y1], [CX + sg * ox1, y1], [CX + sg * ox2, y2], [CX + sg * ix2, y2]]);
}

export function drawShoes(c, type, color, ctx, look, opts = {}) {
  const SK = ctx.skin, ac = look.c;
  let s = '';
  for (const sg of [-1, 1]) {
    const x = CX + sg * 19;
    const foot = `M${n(x - sg * 8)} 583 C${n(x - sg * 10)} 591 ${n(x - sg * 17)} 599 ${n(x - sg * 23)} 603 C${n(x - sg * 17)} 608 ${n(x + sg)} 609 ${n(x + sg * 9)} 603 C${n(x + sg * 10)} 595 ${n(x + sg * 8)} 588 ${n(x + sg * 6)} 582 Z`;
    switch (type) {
      case 'heels':
        s += `<path d="M${n(x - sg * 5)} 602 L${n(x - sg * 7)} 617" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>`;
        s += `<path d="${foot}" fill="${color}"/>`;
        s += `<path d="M${n(x - sg * 7)} 585 Q${n(x)} 593 ${n(x + sg * 6)} 584" fill="none" stroke="#fff" stroke-width="1.8" opacity=".3"/>`;
        s += `<path d="M${n(x - sg * 18)} 603 L${n(x + sg * 7)} 604" stroke="${ac}" stroke-width="1.8" opacity=".85" stroke-linecap="round"/>`;
        break;
      case 'mules':
        s += `<path d="M${n(x - sg * 5)} 602 L${n(x - sg * 7)} 616" stroke="${color}" stroke-width="3.4" stroke-linecap="round"/>`;
        s += `<path d="${foot}" fill="${SK}"/>`;
        s += `<path d="M${n(x - sg * 8)} 583 L${n(x - sg * 1)} 584 L${n(x - sg * 3)} 596 L${n(x - sg * 11)} 592 Z" fill="${color}"/>`;
        s += `<path d="M${n(x + sg * 2)} 596 L${n(x + sg * 17)} 600 L${n(x + sg * 21)} 604 L${n(x + sg * 8)} 606 Z" fill="${color}"/>`;
        break;
      case 'platform':
        s += `<path d="M${n(x - sg * 10)} 601 L${n(x + sg * 25)} 602 L${n(x + sg * 24)} 615 L${n(x - sg * 9)} 613 Z" fill="${ac}" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/>`;
        s += `<path d="M${n(x - sg * 12)} 592 L${n(x - sg * 2)} 590 L${n(x - sg * 2)} 614 L${n(x - sg * 11)} 614 Z" fill="${ac}" stroke="#000" stroke-opacity=".22" stroke-width="1.2"/>`;
        s += `<path d="${foot}" fill="${color}"/>`;
        s += `<path d="M${n(x - sg * 11)} 592 Q${n(x)} 598 ${n(x + sg * 8)} 591M${n(x + sg * 10)} 600 L${n(x + sg * 22)} 604" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/>`;
        s += `<path d="M${n(x - sg * 8)} 604 L${n(x + sg * 23)} 606" stroke="#fff" stroke-width="1.8" opacity=".35"/>`;
        break;
      case 'sneakers':
        s += `<path d="M${n(x - sg * 9)} 572 L${n(x + sg * 5)} 572 C${n(x + sg * 8)} 582 ${n(x + sg * 13)} 588 ${n(x + sg * 23)} 592 C${n(x + sg * 27)} 596 ${n(x + sg * 26)} 603 ${n(x + sg * 18)} 604 L${n(x - sg * 11)} 604 C${n(x - sg * 14)} 596 ${n(x - sg * 13)} 580 ${n(x - sg * 9)} 572 Z" fill="${color}"/>`;
        s += `<path d="M${n(x - sg * 13)} 597 L${n(x + sg * 27)} 598 L${n(x + sg * 26)} 610 L${n(x - sg * 13)} 610 Z" fill="${ac}" stroke="#000" stroke-opacity=".2" stroke-width="1.2"/>`;
        s += `<path d="M${n(x - sg * 5)} 580 L${n(x + sg * 5)} 585M${n(x - sg * 6)} 586 L${n(x + sg * 4)} 590M${n(x - sg * 7)} 592 L${n(x + sg * 2)} 594" stroke="#fff" stroke-width="2" opacity=".65" stroke-linecap="round"/>`;
        break;
      case 'ankleBoots':
        s += `<path d="${legQuad(c, sg, 546, 588, 2.2)}" fill="${color}"/>`;
        s += `<path d="M${n(CX + sg * (38 - legW(c, 550) - 1))} 549 L${n(CX + sg * (legW(c, 550) + 3))} 549" stroke="${ac}" stroke-width="2.4" opacity=".85"/>`;
        s += `<path d="${foot}" fill="${color}"/>`;
        s += `<path d="M${n(x - sg * 9)} 592 L${n(x + sg * 8)} 594" stroke="${ac}" stroke-width="2.6" stroke-linecap="round"/>`;
        s += `<path d="M${n(x - sg * 7)} 602 L${n(x - sg * 7)} 615" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
        break;
      case 'boots':
        s += `<path d="${legQuad(c, sg, 462, 586, 2.6)}" fill="${color}"/>`;
        s += `<path d="M${n(CX + sg * (38 - legW(c, 468) - 2))} 465 L${n(CX + sg * (legW(c, 468) + 4))} 465" stroke="${ac}" stroke-width="2.8" opacity=".9"/>`;
        s += `<path d="M${n(x - sg * 8)} 470 C${n(x - sg * 5)} 520 ${n(x - sg * 6)} 560 ${n(x - sg * 7)} 592" fill="none" stroke="#fff" stroke-width="2.4" opacity=".22" stroke-linecap="round"/>`;
        s += `<path d="${foot}" fill="${color}"/>`;
        s += `<path d="M${n(x - sg * 10)} 592 L${n(x + sg * 9)} 594" stroke="${ac}" stroke-width="2.8" stroke-linecap="round"/>`;
        s += `<path d="M${n(x - sg * 6)} 602 L${n(x - sg * 7)} 616" stroke="${color}" stroke-width="5.5" stroke-linecap="round"/>`;
        break;
      case 'sandals':
        s += `<path d="${foot}" fill="${SK}"/>`;
        s += `<path d="M${n(x - sg * 5)} 602 L${n(x - sg * 6)} 614" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/>`;
        s += `<path d="M${n(x - sg * 9)} 588 Q${n(x)} 594 ${n(x + sg * 8)} 588M${n(x + sg * 3)} 595 L${n(x + sg * 19)} 600M${n(x - sg * 8)} 581 Q${n(x)} 585 ${n(x + sg * 8)} 581" fill="none" stroke="${color}" stroke-width="3.4" stroke-linecap="round"/>`;
        break;
      case 'gladiator':
        s += `<path d="${foot}" fill="${SK}"/>`;
        for (const y of [476, 504, 532, 558, 580]) {
          const ox = legW(c, y) + 1.5, ix = 38 - legW(c, y) - 0.5;
          s += `<path d="M${n(CX + sg * ix)} ${y} L${n(CX + sg * ox)} ${y - 2}" stroke="${color}" stroke-width="3.8" stroke-linecap="round"/>`;
        }
        s += `<path d="M${n(CX + sg * 19)} 468 L${n(CX + sg * 19)} 584" stroke="${color}" stroke-width="3.2"/>`;
        s += `<path d="M${n(x - sg * 8)} 586 Q${n(x)} 592 ${n(x + sg * 8)} 586M${n(x)} 588 L${n(x + sg * 18)} 600M${n(x - sg * 5)} 602 L${n(x - sg * 6)} 615" fill="none" stroke="${color}" stroke-width="3.8" stroke-linecap="round"/>`;
        break;
      case 'flats':
      default:
        s += `<path d="${foot}" fill="${color}"/>`;
        s += `<path d="M${n(x - sg * 10)} 602 L${n(x - sg * 11)} 609 L${n(x - sg * 2)} 609 L${n(x - sg * 2)} 602 Z" fill="${color}"/>`;
        s += `<path d="M${n(x - sg * 8)} 585 Q${n(x)} 592 ${n(x + sg * 6)} 584" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/>`;
        s += `<path d="M${n(x + sg * 1)} 591 L${n(x + sg * 11)} 596" stroke="${ac}" stroke-width="2.6" stroke-linecap="round"/>`;
        break;
    }
  }
  return s;
}
